import { GoogleGenAI } from "@google/genai";

export const config = {
  maxDuration: 60, 
};

export default async function handler(request, response) {
  response.setHeader('Access-Control-Allow-Credentials', true);
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  const rawKeys = [];
  if (process.env.API_KEY) rawKeys.push(process.env.API_KEY);
  if (process.env.Biblia_ADMA_API) rawKeys.push(process.env.Biblia_ADMA_API);

  for (let i = 1; i <= 50; i++) {
      const keyName = `API_KEY_${i}`;
      const val = process.env[keyName];
      if (val && val.length > 10 && !val.startsWith('vck_')) {
          rawKeys.push(val);
      }
  }

  // Deduplicação cirúrgica
  const uniqueKeys = Array.from(new Set(rawKeys.map(k => k.trim()))).filter(k => k.length > 10);

  if (uniqueKeys.length === 0) {
       return response.status(500).json({ 
           error: 'CONFIGURAÇÃO PENDENTE: Nenhuma Chave de API válida encontrada.' 
       });
  }

  // Circuito breaker de 429
  if (!global.exhaustedKeys) {
      global.exhaustedKeys = new Map();
  }

  const now = Date.now();
  for (const [key, expireTime] of global.exhaustedKeys.entries()) {
      if (now > expireTime) {
          global.exhaustedKeys.delete(key);
      }
  }

  let healthyKeys = uniqueKeys.filter(key => !global.exhaustedKeys.has(key));
  if (healthyKeys.length === 0) {
      global.exhaustedKeys.clear();
      healthyKeys = uniqueKeys;
  }

  const shuffledKeys = [...healthyKeys];
  for (let i = shuffledKeys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledKeys[i], shuffledKeys[j]] = [shuffledKeys[j], shuffledKeys[i]];
  }

  // Backup das exaustas
  const backupExhausted = uniqueKeys.filter(key => global.exhaustedKeys.has(key));
  for (let i = backupExhausted.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [backupExhausted[i], backupExhausted[j]] = [backupExhausted[j], backupExhausted[i]];
  }

  const orderedKeysToTry = [...shuffledKeys, ...backupExhausted];

  let body = request.body;
  if (typeof body === 'string') {
      try {
          body = JSON.parse(body);
      } catch (e) {
          return response.status(400).json({ error: 'Corpo JSON inválido.' });
      }
  }

  const { textoVersiculo, voiceName = 'Kore' } = body || {};
  if (!textoVersiculo) return response.status(400).json({ error: 'O texto é obrigatório.' });

  // Vozes válidas suportadas no Gemini 3.8 Flash Lite TTS: 'Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'
  const validVoices = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'];
  const voiceToUse = validVoices.includes(voiceName) ? voiceName : 'Kore';

  if (!global.ttsClientCache) {
      global.ttsClientCache = new Map();
  }

  const nowTs = Date.now();
  const skipInteractions = global.ttsInteractionsUnavailableUntil && nowTs < global.ttsInteractionsUnavailableUntil;
  const skipTts38 = global.tts38UnavailableUntil && nowTs < global.tts38UnavailableUntil;

  let lastError = null;

  for (const apiKey of orderedKeysToTry) {
      try {
          let ai = global.ttsClientCache.get(apiKey);
          if (!ai) {
            ai = new GoogleGenAI({ 
                apiKey: apiKey,
                apiVersion: 'v1beta',
                httpOptions: {
                    headers: {
                        'User-Agent': 'aistudio-build',
                    }
                }
            });
            global.ttsClientCache.set(apiKey, ai);
          }

          const cleanInput = String(textoVersiculo)
            .replace(/\*\*/g, '')
            .replace(/\*/g, '')
            .replace(/#/g, '')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 1500);

          if (!cleanInput) {
            return response.status(400).json({ error: 'O texto é obrigatório.' });
          }

          let audioBase64 = null;

          // 1) Tenta Interactions API (Gemini 3.8 Flash Lite TTS) passando estilo apenas em speech_metadata, nunca no texto
          if (!skipInteractions && !skipTts38 && typeof ai.interactions?.create === 'function') {
            try {
              const interaction = await ai.interactions.create({
                model: 'gemini-3.8-flash-lite-tts',
                input: [
                  {
                    type: 'text',
                    text: cleanInput,
                    annotations: [
                      {
                        type: 'speech_metadata',
                        style: 'Solemn, calm, reverent Brazilian Portuguese narrator'
                      }
                    ]
                  }
                ],
                response_format: { type: 'audio' },
                generation_config: {
                  speech_config: [
                    {
                      language: 'pt-BR',
                      voice: voiceToUse
                    }
                  ]
                },
                store: false
              });
              if (interaction?.output_audio?.data) {
                audioBase64 = interaction.output_audio.data;
              }
            } catch (interactionErr) {
              const errMsg = String(interactionErr?.message || '').toLowerCase();
              const isModelOrEndpointUnavailable =
                errMsg.includes('404') ||
                errMsg.includes('not found') ||
                errMsg.includes('not supported') ||
                errMsg.includes('invalid') ||
                errMsg.includes('interactions');
              if (isModelOrEndpointUnavailable) {
                global.ttsInteractionsUnavailableUntil = Date.now() + 30 * 60 * 1000;
              } else {
                throw interactionErr;
              }
            }
          }

          // 2) GenerateContent TTS: 3.8 recebe texto literal puro; 2.5 recebe diretiva curta canonica para travar sotaque pt-BR
          if (!audioBase64) {
            const baseConfig = {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: voiceToUse
                  }
                }
              }
            };

            const payload38 = {
              contents: cleanInput,
              config: baseConfig
            };

            const payload25 = {
              contents: `Say in a natural Brazilian Portuguese accent: ${cleanInput}`,
              config: baseConfig
            };

            let aiResponse;
            if (!skipTts38) {
              try {
                aiResponse = await ai.models.generateContent({
                  model: 'gemini-3.8-flash-lite-tts',
                  ...payload38
                });
              } catch (modelErr) {
                const errMsg = String(modelErr?.message || '').toLowerCase();
                if (errMsg.includes('404') || errMsg.includes('not found') || errMsg.includes('not supported') || errMsg.includes('invalid')) {
                  global.tts38UnavailableUntil = Date.now() + 30 * 60 * 1000;
                  aiResponse = await ai.models.generateContent({
                    model: 'gemini-2.5-flash-preview-tts',
                    ...payload25
                  });
                } else {
                  throw modelErr;
                }
              }
            } else {
              aiResponse = await ai.models.generateContent({
                model: 'gemini-2.5-flash-preview-tts',
                ...payload25
              });
            }

            if (aiResponse?.candidates?.[0]?.content?.parts) {
              const inlineData = aiResponse.candidates[0].content.parts.find(p => p.inlineData)?.inlineData;
              if (inlineData && inlineData.data) {
                audioBase64 = inlineData.data;
              }
            }
          }

          if (audioBase64) {
            const audioBuffer = Buffer.from(audioBase64, 'base64');
            // Se já vier um WAV completo (cabeçalho RIFF de 44 bytes), devolve direto
            if (audioBuffer.length >= 4 && audioBuffer.toString('ascii', 0, 4) === 'RIFF') {
                return response.status(200).json({ audio: audioBuffer.toString('base64') });
            }

                // Fallback: caso venha PCM raw (16-bit 24kHz mono), encapsula com cabeçalho RIFF/WAVE
                const sampleRate = 24000;
                const numChannels = 1;
                const bitsPerSample = 16;
                const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
                const blockAlign = numChannels * (bitsPerSample / 8);
                const dataSize = audioBuffer.length;

                const wavBuffer = Buffer.alloc(44 + dataSize);
                
                // RIFF chunk descriptor
                wavBuffer.write('RIFF', 0);
                wavBuffer.writeUInt32LE(36 + dataSize, 4);
                wavBuffer.write('WAVE', 8);
                
                // fmt sub-chunk
                wavBuffer.write('fmt ', 12);
                wavBuffer.writeUInt32LE(16, 16); // Subchunk1Size (16 for PCM)
                wavBuffer.writeUInt16LE(1, 20); // AudioFormat (1 for PCM)
                wavBuffer.writeUInt16LE(numChannels, 22);
                wavBuffer.writeUInt32LE(sampleRate, 24);
                wavBuffer.writeUInt32LE(byteRate, 28);
                wavBuffer.writeUInt16LE(blockAlign, 32);
                wavBuffer.writeUInt16LE(bitsPerSample, 34);
                
                // data sub-chunk
                wavBuffer.write('data', 36);
                wavBuffer.writeUInt32LE(dataSize, 40);
                
                // Write PCM data
                audioBuffer.copy(wavBuffer, 44);

                return response.status(200).json({ audio: wavBuffer.toString('base64') });
          }

          throw new Error("Não foi possível gerar fluxo de áudio.");

      } catch (error) {
          lastError = error;
          console.error("Erro na TTS: ", error);
          const msg = error?.message || '';
          if (msg.includes('429') || msg.includes('Quota') || msg.includes('exhausted')) {
              let cooldownMs = 180000;
              if (msg.toLowerCase().includes('per day') || msg.toLowerCase().includes('daily')) {
                  cooldownMs = 4 * 60 * 60 * 1000;
              }
              global.exhaustedKeys.set(apiKey, Date.now() + cooldownMs);
          } else if (msg.includes('API key not valid') || msg.includes('400')) {
              global.exhaustedKeys.set(apiKey, Date.now() + (4 * 60 * 60 * 1000));
          }
          continue; 
      }
  }

  return response.status(500).json({ error: `Falha na geração de áudio: ${lastError?.message || 'Erro desconhecido.'}` });
}
