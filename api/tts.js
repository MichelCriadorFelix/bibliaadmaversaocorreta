export const config = {
  maxDuration: 15,
};

// Rota desativada: o app agora utiliza Voz Neural Gratuita local no navegador (Piper pt-BR),
// preservando 100% da cota das chaves Gemini para Exegese, EBD Panorama e Devocional.
export default async function handler(request, response) {
  response.setHeader('Access-Control-Allow-Credentials', true);
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  return response.status(410).json({
    error: 'Voz HD desativada para preservar as chaves Gemini. Atualize o aplicativo para usar a Voz Neural Gratuita.',
    disabled: true
  });
}
