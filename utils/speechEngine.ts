// Engine unificado e compatível com iOS Safari / WebKit, Chrome iOS, PWA, Android e Desktop
// Resolve definitivamente os bloqueios do iPhone:
// 1. Não reproduz <audio muted> durante o speechSynthesis (evita roubo de AVAudioSession no WebKit)
// 2. Sanitiza caracteres que travam o AVSpeechSynthesizer no iOS 17/18/26 (<, >, aspas curvas)
// 3. No iOS, tenta primeiro a voz padrão (ou Luciana/pt-BR local) e faz fallback cruzado caso onstart não dispare
// 4. Se o sintetizador nativo do iPhone estiver bloqueado/mudo pelo sistema, ativa automaticamente modo HD via AudioContext (/api/tts)
// 5. No modo HD (AudioContext + decodeAudioData), o desbloqueio no toque vale para todos os versículos seguintes sem NotAllowedError

export const SERVER_TTS_VOICE_VALUE = '__server_tts__';

let activeUtterance: SpeechSynthesisUtterance | null = null;
let playbackToken = 0;
let pendingSpeakTimer: ReturnType<typeof setTimeout> | null = null;
let startWatchdogTimer: ReturnType<typeof setTimeout> | null = null;
let resumeWatchdogTimer: ReturnType<typeof setInterval> | null = null;
let chainNextTimer: ReturnType<typeof setTimeout> | null = null;

// Modo Áudio Real HD (AudioContext + fallback HTMLAudioElement)
let serverAudioCtx: AudioContext | null = null;
let activeBufferSource: AudioBufferSourceNode | null = null;
let fallbackAudioEl: HTMLAudioElement | null = null;
let nativeSpeechSilentlyBlocked = false;
// iOS descarta em silêncio speak() fora de um toque até o 1º speak() feito DENTRO do toque
let speechGestureUnlocked = false;

const ttsArrayBufferCache = new Map<string, ArrayBuffer>();
const decodedAudioBufferCache = new Map<string, AudioBuffer>();
const inFlightTtsRequests = new Map<string, Promise<ArrayBuffer>>();
const MAX_TTS_CACHE = 45;

export const isIOSDevice = (): boolean => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isAppleMobile = /iPad|iPhone|iPod/.test(ua);
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return isAppleMobile || isIPadOS;
};

export const isMobileDevice = (): boolean => {
    if (typeof navigator === 'undefined') return false;
    if (isIOSDevice()) return true;
    return /Android|webOS|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || '');
};

export const hasNativeSpeechSynthesis = (): boolean => {
    return (
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined'
    );
};

export const isSpeechSupported = (): boolean => {
    return (
        hasNativeSpeechSynthesis() ||
        (typeof window !== 'undefined' && typeof Audio !== 'undefined')
    );
};

export const formatSpeechErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
        case 'ios-tap-required':
            return 'Modo compatível iPhone ativado! Toque em Ouvir novamente para iniciar o áudio.';
        case 'not-supported':
            return 'Áudio indisponível neste navegador.';
        case 'tts-fallback-failed':
        case 'fallback-audio-error':
            return 'Não foi possível iniciar o áudio. Verifique a conexão ou desative o modo silencioso do iPhone.';
        default:
            return 'Não foi possível reproduzir o áudio agora. Tente novamente.';
    }
};

const normalizeLang = (lang?: string): string =>
    (lang || '').toLowerCase().replace('_', '-').trim();

const isEloquenceRoboticVoice = (name: string): boolean => {
    const n = (name || '').toLowerCase();
    return /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/.test(n);
};

const scorePortugueseVoice = (voice: SpeechSynthesisVoice): number => {
    const lang = normalizeLang(voice.lang);
    const name = (voice.name || '').toLowerCase();
    let score = 0;

    if (lang === 'pt-br' || lang.startsWith('pt-br')) score += 100;
    else if (lang.startsWith('pt')) score += 20;

    if (voice.localService) score += 30;
    if (name.includes('google') || name.includes('neural') || name.includes('natural')) score += 25;
    if (name.includes('luciana') || name.includes('felipe') || name.includes('daniel') || name.includes('maria')) score += 45;
    if (isEloquenceRoboticVoice(name)) score -= 60;
    if (voice.default) score += 10;

    return score;
};

export const getPortugueseVoices = (): SpeechSynthesisVoice[] => {
    if (!hasNativeSpeechSynthesis()) return [];
    try {
        const all = window.speechSynthesis.getVoices() || [];
        const ptVoices = all.filter(v => normalizeLang(v.lang).startsWith('pt'));
        return [...ptVoices].sort((a, b) => scorePortugueseVoice(b) - scorePortugueseVoice(a));
    } catch {
        return [];
    }
};

const getBestIOSPortugueseVoice = (): SpeechSynthesisVoice | null => {
    const ptVoices = getPortugueseVoices();
    if (ptVoices.length === 0) return null;
    const realVoice = ptVoices.find(
        (v) => normalizeLang(v.lang).startsWith('pt-br') && !isEloquenceRoboticVoice(v.name)
    );
    return realVoice || ptVoices[0] || null;
};

export const getInitialVoiceSelection = (): string => {
    return isMobileDevice() ? SERVER_TTS_VOICE_VALUE : '';
};

// No iOS, preserva escolha explícita (incluindo __server_tts__ ou ''), sem sobrescrever para Luciana
export const resolvePreferredVoiceSelection = (
    voices: SpeechSynthesisVoice[],
    prevSelection: string,
    keyField: 'name' | 'voiceURI' = 'name'
): string => {
    if (prevSelection === SERVER_TTS_VOICE_VALUE) {
        return SERVER_TTS_VOICE_VALUE;
    }
    if (prevSelection && voices.some((v) => v[keyField] === prevSelection)) {
        return prevSelection;
    }
    if (isIOSDevice()) {
        return nativeSpeechSilentlyBlocked ? SERVER_TTS_VOICE_VALUE : '';
    }
    return voices.length > 0 ? voices[0][keyField] : '';
};

export const subscribePortugueseVoices = (
    onVoices: (voices: SpeechSynthesisVoice[]) => void
): (() => void) => {
    if (!hasNativeSpeechSynthesis()) {
        onVoices([]);
        return () => {};
    }

    const update = () => {
        onVoices(getPortugueseVoices());
    };

    update();

    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', update);
    } else {
        synth.onvoiceschanged = update;
    }

    const t1 = setTimeout(update, 200);
    const t2 = setTimeout(update, 700);
    const t3 = setTimeout(update, 1600);

    return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        if (typeof synth.removeEventListener === 'function') {
            synth.removeEventListener('voiceschanged', update);
        } else if (synth.onvoiceschanged === update) {
            synth.onvoiceschanged = null;
        }
    };
};

const setPlaybackAudioSession = () => {
    try {
        const navAny = navigator as any;
        if (navAny?.audioSession && navAny.audioSession.type !== 'playback') {
            navAny.audioSession.type = 'playback';
        }
    } catch {
        // noop
    }
};

// Chamado sincronamente dentro do toque APENAS quando vamos reproduzir áudio HD (AudioContext)
const unlockServerAudioSync = () => {
    if (typeof window === 'undefined') return;
    setPlaybackAudioSession();

    try {
        const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
            if (!serverAudioCtx || serverAudioCtx.state === 'closed') {
                serverAudioCtx = new AudioCtx();
            }
            if (serverAudioCtx.state === 'suspended') {
                serverAudioCtx.resume().catch(() => {});
            }
            const buffer = serverAudioCtx.createBuffer(1, 1, 22050);
            const source = serverAudioCtx.createBufferSource();
            source.buffer = buffer;
            source.connect(serverAudioCtx.destination);
            source.start(0);
        }
    } catch {
        // noop
    }
};

const sanitizeSpeechText = (raw: string): string => {
    return (raw || '')
        .replace(/[<>]/g, ' ')
        .replace(/[“”„]/g, '"')
        .replace(/[‘’`]/g, "'")
        .replace(/[—–]/g, ', ')
        .replace(/…/g, '...')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
};

const clearTimers = () => {
    if (pendingSpeakTimer) {
        clearTimeout(pendingSpeakTimer);
        pendingSpeakTimer = null;
    }
    if (startWatchdogTimer) {
        clearTimeout(startWatchdogTimer);
        startWatchdogTimer = null;
    }
    if (resumeWatchdogTimer) {
        clearInterval(resumeWatchdogTimer);
        resumeWatchdogTimer = null;
    }
    if (chainNextTimer) {
        clearTimeout(chainNextTimer);
        chainNextTimer = null;
    }
};

const detachUtteranceHandlers = (utter: SpeechSynthesisUtterance | null) => {
    if (!utter) return;
    utter.onstart = null;
    utter.onend = null;
    utter.onerror = null;
};

const stopServerAudioPlayback = () => {
    if (activeBufferSource) {
        try {
            activeBufferSource.onended = null;
            activeBufferSource.stop();
            activeBufferSource.disconnect();
        } catch {
            // noop
        }
        activeBufferSource = null;
    }
    if (fallbackAudioEl) {
        try {
            fallbackAudioEl.onplay = null;
            fallbackAudioEl.onended = null;
            fallbackAudioEl.onerror = null;
            fallbackAudioEl.pause();
            fallbackAudioEl.currentTime = 0;
        } catch {
            // noop
        }
    }
};

export const stopSpeech = (): void => {
    playbackToken += 1;
    clearTimers();
    detachUtteranceHandlers(activeUtterance);
    activeUtterance = null;
    try {
        if (typeof window !== 'undefined') {
            (window as any).__admaActiveUtterance = null;
        }
    } catch {
        // noop
    }
    stopServerAudioPlayback();

    if (hasNativeSpeechSynthesis()) {
        try {
            const synth = window.speechSynthesis;
            if (synth.speaking || synth.pending || synth.paused) {
                synth.cancel();
            }
        } catch {
            // noop
        }
    }
};

const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
};

const fetchServerTtsArrayBuffer = async (text: string): Promise<ArrayBuffer> => {
    const cached = ttsArrayBufferCache.get(text);
    if (cached) return cached;

    const existingPromise = inFlightTtsRequests.get(text);
    if (existingPromise) return existingPromise;

    const requestPromise = (async () => {
        const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ textoVersiculo: text.slice(0, 1500), voiceName: 'Kore' }),
        });
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        if (!data?.audio) {
            throw new Error('Áudio vazio do servidor');
        }
        const buffer = base64ToArrayBuffer(data.audio);
        if (ttsArrayBufferCache.size >= MAX_TTS_CACHE) {
            const oldestKey = ttsArrayBufferCache.keys().next().value;
            if (oldestKey) ttsArrayBufferCache.delete(oldestKey);
        }
        ttsArrayBufferCache.set(text, buffer);
        return buffer;
    })().finally(() => {
        inFlightTtsRequests.delete(text);
    });

    inFlightTtsRequests.set(text, requestPromise);
    return requestPromise;
};

const getOrDecodeAudioBuffer = async (
    ctx: AudioContext,
    cacheKey: string,
    rawArrayBuffer: ArrayBuffer
): Promise<AudioBuffer> => {
    const cachedDecoded = decodedAudioBufferCache.get(cacheKey);
    if (cachedDecoded) return cachedDecoded;

    const decoded = await ctx.decodeAudioData(rawArrayBuffer.slice(0));
    if (decodedAudioBufferCache.size >= MAX_TTS_CACHE) {
        const oldestKey = decodedAudioBufferCache.keys().next().value;
        if (oldestKey) decodedAudioBufferCache.delete(oldestKey);
    }
    decodedAudioBufferCache.set(cacheKey, decoded);
    return decoded;
};

// Time-stretch WSOLA preservando o timbre/tom natural da voz em qualquer velocidade (0.8x, 1.2x, 1.5x)
const stretchAudioBufferWSOLA = (
    ctx: AudioContext,
    sourceBuffer: AudioBuffer,
    tempo: number
): AudioBuffer => {
    const safeTempo = Math.min(2.0, Math.max(0.5, tempo || 1));
    if (Math.abs(safeTempo - 1) < 0.02) {
        return sourceBuffer;
    }

    const sampleRate = sourceBuffer.sampleRate;
    const numChannels = sourceBuffer.numberOfChannels;
    const inputLen = sourceBuffer.length;

    const winLen = Math.max(256, Math.round(sampleRate * 0.036) & ~1);
    const halfWin = winLen >> 1;
    const searchDelta = Math.max(64, Math.round(sampleRate * 0.012));

    if (inputLen <= winLen * 2) {
        return sourceBuffer;
    }

    const hann = new Float32Array(winLen);
    for (let i = 0; i < winLen; i++) {
        hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / winLen));
    }

    const refChannel = sourceBuffer.getChannelData(0);
    const maxInputStart = inputLen - winLen;
    const analysisHop = halfWin * safeTempo;

    const frameOffsets: number[] = [];
    let prevPos = 0;
    let frameIdx = 0;

    while (true) {
        const nominalPos = Math.round(frameIdx * analysisHop);
        if (nominalPos >= maxInputStart) break;

        let bestPos = Math.min(maxInputStart, Math.max(0, nominalPos));
        if (frameIdx > 0) {
            const naturalPos = Math.min(maxInputStart, prevPos + halfWin);
            const minSearch = Math.max(0, nominalPos - searchDelta);
            const maxSearch = Math.min(maxInputStart, nominalPos + searchDelta);

            let bestScore = -Infinity;
            for (let cand = minSearch; cand <= maxSearch; cand += 2) {
                let dot = 0;
                let normA = 0;
                let normB = 0;
                for (let j = 0; j < halfWin; j += 2) {
                    const a = refChannel[naturalPos + j];
                    const b = refChannel[cand + j];
                    dot += a * b;
                    normA += a * a;
                    normB += b * b;
                }
                const denom = Math.sqrt(normA * normB) + 1e-8;
                const score = dot / denom;
                if (score > bestScore) {
                    bestScore = score;
                    bestPos = cand;
                }
            }
        }

        frameOffsets.push(bestPos);
        prevPos = bestPos;
        frameIdx += 1;
    }

    if (frameOffsets.length < 2) {
        return sourceBuffer;
    }

    const outLen = (frameOffsets.length - 1) * halfWin + winLen;
    const outBuffer = ctx.createBuffer(numChannels, outLen, sampleRate);

    for (let ch = 0; ch < numChannels; ch++) {
        const inData = sourceBuffer.getChannelData(ch);
        const outData = outBuffer.getChannelData(ch);

        for (let k = 0; k < frameOffsets.length; k++) {
            const srcStart = frameOffsets[k];
            const dstStart = k * halfWin;
            for (let i = 0; i < winLen; i++) {
                outData[dstStart + i] += inData[srcStart + i] * hann[i];
            }
        }
    }

    return outBuffer;
};

export const prefetchSpeech = (texts: string[], forceServerAudio: boolean = false): void => {
    if (!forceServerAudio && !nativeSpeechSilentlyBlocked && hasNativeSpeechSynthesis()) {
        return;
    }
    for (const raw of texts) {
        const clean = sanitizeSpeechText(raw);
        if (!clean || decodedAudioBufferCache.has(clean)) continue;
        void fetchServerTtsArrayBuffer(clean)
            .then((rawBuf) => {
                if (serverAudioCtx && serverAudioCtx.state === 'running' && !decodedAudioBufferCache.has(clean)) {
                    return getOrDecodeAudioBuffer(serverAudioCtx, clean, rawBuf).catch(() => undefined);
                }
                return undefined;
            })
            .catch(() => {
                // prefetch silencioso não interrompe o áudio em andamento
            });
    }
};

const playViaServerTts = async (
    text: string,
    rate: number,
    token: number,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (errorCode: string) => void
) => {
    if (token !== playbackToken) return;
    setPlaybackAudioSession();

    try {
        const rawArrayBuffer = await fetchServerTtsArrayBuffer(text);
        if (token !== playbackToken) return;

        // Caminho principal: AudioContext (mantém permissão desbloqueada no iOS por toda a sessão após 1 toque)
        const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
            if (!serverAudioCtx || serverAudioCtx.state === 'closed') {
                serverAudioCtx = new AudioCtx();
            }
            if (serverAudioCtx.state === 'suspended') {
                try {
                    await serverAudioCtx.resume();
                } catch {
                    // noop
                }
            }

            if (serverAudioCtx.state === 'running') {
                const decoded = await getOrDecodeAudioBuffer(serverAudioCtx, text, rawArrayBuffer);
                if (token !== playbackToken) return;

                // Preserva o tom/timbre natural da voz ao acelerar/desacelerar
                const stretchedBuffer = stretchAudioBufferWSOLA(serverAudioCtx, decoded, rate);

                stopServerAudioPlayback();
                const source = serverAudioCtx.createBufferSource();
                source.buffer = stretchedBuffer;
                source.playbackRate.value = 1;
                source.connect(serverAudioCtx.destination);
                activeBufferSource = source;

                source.onended = () => {
                    if (activeBufferSource === source) {
                        activeBufferSource = null;
                    }
                    if (token !== playbackToken) return;
                    const pauseMs = Math.round(620 / Math.max(0.75, Math.min(1.5, rate || 1)));
                    if (chainNextTimer) clearTimeout(chainNextTimer);
                    chainNextTimer = setTimeout(() => {
                        chainNextTimer = null;
                        if (token !== playbackToken) return;
                        onEnd?.();
                    }, pauseMs);
                };

                onStart?.();
                source.start(0);
                return;
            }
        }

        // Fallback secundário com HTMLAudioElement novo (nunca reutiliza elemento de silêncio)
        const blob = new Blob([rawArrayBuffer], { type: 'audio/wav' });
        const blobUrl = URL.createObjectURL(blob);
        stopServerAudioPlayback();

        const audio = new Audio();
        audio.setAttribute('playsinline', 'true');
        audio.preload = 'auto';
        audio.src = blobUrl;
        audio.playbackRate = Math.min(2, Math.max(0.5, rate || 1));
        (audio as any).preservesPitch = true;
        (audio as any).webkitPreservesPitch = true;
        fallbackAudioEl = audio;

        audio.onplay = () => {
            if (token !== playbackToken) return;
            onStart?.();
        };
        audio.onended = () => {
            URL.revokeObjectURL(blobUrl);
            if (token !== playbackToken) return;
            const pauseMs = Math.round(500 / Math.max(0.75, Math.min(1.5, rate || 1)));
            if (chainNextTimer) clearTimeout(chainNextTimer);
            chainNextTimer = setTimeout(() => {
                chainNextTimer = null;
                if (token !== playbackToken) return;
                onEnd?.();
            }, pauseMs);
        };
        audio.onerror = () => {
            URL.revokeObjectURL(blobUrl);
            if (token !== playbackToken) return;
            onError?.('fallback-audio-error');
        };

        await audio.play();
    } catch (err: any) {
        if (token !== playbackToken) return;
        console.error('Fallback TTS falhou:', err);
        if (err?.name === 'NotAllowedError' || serverAudioCtx?.state === 'suspended') {
            onError?.('ios-tap-required');
        } else if (!isIOSDevice() && hasNativeSpeechSynthesis()) {
            // Em Android/Desktop, se ficar offline ou atingir cota do servidor, cai automaticamente para a voz do aparelho
            try {
                const synth = window.speechSynthesis;
                const ptVoices = getPortugueseVoices();
                const utter = new SpeechSynthesisUtterance(text);
                activeUtterance = utter;
                utter.lang = ptVoices[0]?.lang?.replace('_', '-') || 'pt-BR';
                if (ptVoices[0]) utter.voice = ptVoices[0];
                utter.rate = Math.min(2, Math.max(0.5, rate || 1));
                utter.onstart = () => {
                    if (token === playbackToken) onStart?.();
                };
                utter.onend = () => {
                    if (token !== playbackToken) return;
                    if (activeUtterance === utter) activeUtterance = null;
                    onEnd?.();
                };
                utter.onerror = (ev: any) => {
                    if (token !== playbackToken) return;
                    if (ev?.error === 'canceled' || ev?.error === 'interrupted') return;
                    onError?.('tts-fallback-failed');
                };
                synth.speak(utter);
                return;
            } catch {
                onError?.('tts-fallback-failed');
            }
        } else {
            onError?.('tts-fallback-failed');
        }
    }
};

export interface SpeakOptions {
    text: string;
    rate?: number;
    voice?: SpeechSynthesisVoice | null;
    forceServerAudio?: boolean;
    interrupt?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (errorCode: string) => void;
}

export const speakUtterance = ({
    text,
    rate = 1,
    voice = null,
    forceServerAudio = false,
    interrupt = false,
    onStart,
    onEnd,
    onError
}: SpeakOptions): boolean => {
    const cleanText = sanitizeSpeechText(text);
    if (!cleanText) {
        onEnd?.();
        return true;
    }

    const currentToken = ++playbackToken;
    clearTimers();
    detachUtteranceHandlers(activeUtterance);
    stopServerAudioPlayback();

    const shouldUseServerDirectly =
        forceServerAudio ||
        !hasNativeSpeechSynthesis() ||
        nativeSpeechSilentlyBlocked;

    if (shouldUseServerDirectly) {
        unlockServerAudioSync();
        void playViaServerTts(cleanText, rate, currentToken, onStart, onEnd, onError);
        return true;
    }

    // No caminho nativo (Web Speech), ajusta apenas audioSession sem disparar <audio muted> concorrente
    setPlaybackAudioSession();

    const synth = window.speechSynthesis;
    const isIOS = isIOSDevice();

    const startSpeaking = (
        useVoice: SpeechSynthesisVoice | null,
        didVoiceToggleRetry: boolean,
        didQueueResetRetry: boolean
    ) => {
        if (currentToken !== playbackToken) return;

        try {
            if (synth.paused) {
                synth.resume();
            }
        } catch {
            // noop
        }

        const utter = new SpeechSynthesisUtterance(cleanText);
        activeUtterance = utter;
        try {
            (window as any).__admaActiveUtterance = utter;
        } catch {
            // noop
        }

        const targetLang = useVoice?.lang ? useVoice.lang.replace('_', '-') : 'pt-BR';
        utter.lang = targetLang;
        utter.rate = Math.min(2, Math.max(0.5, rate || 1));

        if (useVoice && (!isIOS || useVoice.localService)) {
            utter.voice = useVoice;
        }

        let hasStarted = false;

        if (startWatchdogTimer) clearTimeout(startWatchdogTimer);
        startWatchdogTimer = setTimeout(() => {
            startWatchdogTimer = null;
            if (currentToken !== playbackToken || hasStarted) return;

            // 1) No iOS, alterna entre voz explícita local (ex: Luciana) e padrão do sistema (null) antes de desistir
            if (!didVoiceToggleRetry) {
                const alternateVoice = utter.voice ? null : (isIOS ? getBestIOSPortugueseVoice() : null);
                if (utter.voice || alternateVoice) {
                    detachUtteranceHandlers(utter);
                    try {
                        if (synth.speaking || synth.pending) synth.cancel();
                    } catch {
                        // noop
                    }
                    pendingSpeakTimer = setTimeout(() => {
                        pendingSpeakTimer = null;
                        startSpeaking(alternateVoice, true, didQueueResetRetry);
                    }, isIOS ? 90 : 30);
                    return;
                }
            }

            // 2) Tenta resetar a fila do synth 1x caso tenha travado
            if (isIOS && !didQueueResetRetry) {
                detachUtteranceHandlers(utter);
                try {
                    synth.cancel();
                } catch {
                    // noop
                }
                pendingSpeakTimer = setTimeout(() => {
                    pendingSpeakTimer = null;
                    startSpeaking(null, true, true);
                }, 110);
                return;
            }

            // 3) Sintetizador nativo do iOS permaneceu mudo -> chaveia definitivamente para Áudio HD (/api/tts)
            detachUtteranceHandlers(utter);
            activeUtterance = null;
            try {
                if (synth.speaking || synth.pending) synth.cancel();
            } catch {
                // noop
            }
            if (isIOS) {
                nativeSpeechSilentlyBlocked = true;
            }
            void playViaServerTts(cleanText, rate, currentToken, onStart, onEnd, onError);
        }, isIOS ? 1400 : 2000);

        utter.onstart = () => {
            if (currentToken !== playbackToken) return;
            hasStarted = true;
            if (startWatchdogTimer) {
                clearTimeout(startWatchdogTimer);
                startWatchdogTimer = null;
            }
            onStart?.();
        };

        utter.onend = () => {
            if (currentToken !== playbackToken) return;
            clearTimers();
            if (activeUtterance === utter) {
                activeUtterance = null;
            }
            chainNextTimer = setTimeout(() => {
                chainNextTimer = null;
                if (currentToken !== playbackToken) return;
                onEnd?.();
            }, isIOS ? 40 : 0);
        };

        utter.onerror = (event: any) => {
            if (currentToken !== playbackToken) return;
            const errCode = event?.error || 'unknown';
            if (errCode === 'canceled' || errCode === 'interrupted') {
                return;
            }

            if (startWatchdogTimer) {
                clearTimeout(startWatchdogTimer);
                startWatchdogTimer = null;
            }

            if (!didVoiceToggleRetry && utter.voice) {
                detachUtteranceHandlers(utter);
                pendingSpeakTimer = setTimeout(() => {
                    pendingSpeakTimer = null;
                    startSpeaking(null, true, didQueueResetRetry);
                }, isIOS ? 80 : 25);
                return;
            }

            clearTimers();
            if (activeUtterance === utter) {
                activeUtterance = null;
            }

            if (isIOS) {
                nativeSpeechSilentlyBlocked = true;
                void playViaServerTts(cleanText, rate, currentToken, onStart, onEnd, onError);
                return;
            }

            onError?.(errCode);
        };

        resumeWatchdogTimer = setInterval(() => {
            if (currentToken !== playbackToken) {
                clearTimers();
                return;
            }
            try {
                if (synth.paused) {
                    synth.resume();
                }
            } catch {
                // noop
            }
        }, 3500);

        synth.speak(utter);
    };

    const isQueueBusy = synth.speaking || synth.pending;
    const needsCancel = isQueueBusy && (interrupt || isIOS);

    if (needsCancel) {
        try {
            synth.cancel();
        } catch {
            // noop
        }
    }

    if (isIOS && !speechGestureUnlocked) {
        // O primeiro speak() TEM de ser síncrono dentro do toque; senão o iOS descarta sem erro.
        speechGestureUnlocked = true;
        startSpeaking(voice, false, false);
    } else if (needsCancel) {
        pendingSpeakTimer = setTimeout(() => {
            pendingSpeakTimer = null;
            startSpeaking(voice, false, false);
        }, isIOS ? 80 : 25);
    } else {
        startSpeaking(voice, false, false);
    }

    return true;
};

export const splitTextIntoSentences = (rawText: string, maxChunkLength: number = 220): string[] => {
    const clean = (rawText || '')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/#/g, '')
        .replace(/\r\n/g, '\n')
        .replace(/\n+/g, '. ')
        .replace(/\s+/g, ' ')
        .trim();

    if (!clean) return [];

    const initialSentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
    const result: string[] = [];

    for (const sentence of initialSentences) {
        const trimmed = sentence.trim();
        if (!trimmed) continue;

        if (trimmed.length <= maxChunkLength) {
            result.push(trimmed);
            continue;
        }

        const subParts = trimmed.split(/(?<=[,;:])\s+/);
        let buffer = '';
        for (const part of subParts) {
            if (!buffer) {
                buffer = part;
            } else if (buffer.length + 1 + part.length <= maxChunkLength) {
                buffer = `${buffer} ${part}`;
            } else {
                result.push(buffer.trim());
                buffer = part;
            }
        }
        if (buffer.trim()) {
            result.push(buffer.trim());
        }
    }

    return result;
};
