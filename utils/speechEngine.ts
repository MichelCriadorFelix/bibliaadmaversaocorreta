// Engine unificado e compatível com iOS Safari / WebKit, Chrome iOS, PWA, Android e Desktop
// Resolve os bloqueios de áudio no iPhone:
// 1. Configura navigator.audioSession.type = 'playback' no iOS 16.4+ (evita mudo pelo botão lateral)
// 2. Destrava AudioContext e HTMLAudioElement de fallback sincronamente dentro do toque do usuário
// 3. Não força utter.voice automaticamente no iOS (evita falha muda de vozes Eloquence/Siri no WebKit)
// 4. Watchdog de onstart (950ms): detecta silêncio sem onerror e faz fallback para voz padrão ou áudio WAV (/api/tts)
// 5. Evita chamar cancel() quando ocioso e mantém referência viva contra GC do Safari

let activeUtterance: SpeechSynthesisUtterance | null = null;
let playbackToken = 0;
let pendingSpeakTimer: ReturnType<typeof setTimeout> | null = null;
let startWatchdogTimer: ReturnType<typeof setTimeout> | null = null;
let resumeWatchdogTimer: ReturnType<typeof setInterval> | null = null;
let chainNextTimer: ReturnType<typeof setTimeout> | null = null;

// Fallback real em <audio> para quando o Web Speech do iOS está mudo/bloqueado (ex: WebViews, Chrome iOS, iOS 18+)
let fallbackAudioEl: HTMLAudioElement | null = null;
let audioUnlocked = false;
let unlockedAudioCtx: AudioContext | null = null;
let nativeSpeechSilentlyBlocked = false;
const ttsBlobUrlCache = new Map<string, string>();
const MAX_TTS_CACHE = 40;

// WAV silencioso mínimo (44 bytes + 2 amostras) para destravar HTMLAudioElement no primeiro toque do usuário no iOS
const SILENT_WAV_DATA_URI =
    'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export const isIOSDevice = (): boolean => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isAppleMobile = /iPad|iPhone|iPod/.test(ua);
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return isAppleMobile || isIPadOS;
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

const normalizeLang = (lang?: string): string =>
    (lang || '').toLowerCase().replace('_', '-').trim();

const scorePortugueseVoice = (voice: SpeechSynthesisVoice): number => {
    const lang = normalizeLang(voice.lang);
    const name = (voice.name || '').toLowerCase();
    let score = 0;

    if (lang === 'pt-br' || lang.startsWith('pt-br')) score += 100;
    else if (lang.startsWith('pt')) score += 20;

    if (voice.localService) score += 30;
    if (name.includes('google') || name.includes('neural') || name.includes('natural')) score += 25;
    if (name.includes('luciana') || name.includes('felipe') || name.includes('daniel') || name.includes('maria')) score += 20;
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

// No iOS, o padrão deve ser '' (usa voz nativa pt-BR sem forçar utter.voice, evitando mudo silencioso)
export const resolvePreferredVoiceSelection = (
    voices: SpeechSynthesisVoice[],
    prevSelection: string,
    keyField: 'name' | 'voiceURI' = 'name'
): string => {
    if (prevSelection && voices.some((v) => v[keyField] === prevSelection)) {
        return prevSelection;
    }
    if (isIOSDevice()) {
        return '';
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

// Destrava sessão de áudio no iOS (deve ser chamado sincronamente dentro do toque do usuário)
export const unlockAudioSessionSync = (): void => {
    if (typeof window === 'undefined') return;

    // 1. iOS Safari 16.4+: força canal de mídia ('playback') para não ficar mudo com a chave lateral silenciosa
    try {
        const navAny = navigator as any;
        if (navAny.audioSession && navAny.audioSession.type !== 'playback') {
            navAny.audioSession.type = 'playback';
        }
    } catch {
        // noop
    }

    // 2. Cria/destrava o HTMLAudioElement singleton dentro do gesto do usuário para fallback futuro sem NotAllowedError
    try {
        if (!fallbackAudioEl && typeof Audio !== 'undefined') {
            fallbackAudioEl = new Audio();
            fallbackAudioEl.setAttribute('playsinline', 'true');
            fallbackAudioEl.preload = 'auto';
        }
        if (fallbackAudioEl && !audioUnlocked) {
            fallbackAudioEl.muted = true;
            fallbackAudioEl.src = SILENT_WAV_DATA_URI;
            const playPromise = fallbackAudioEl.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise
                    .then(() => {
                        if (fallbackAudioEl) {
                            fallbackAudioEl.pause();
                            fallbackAudioEl.muted = false;
                        }
                        audioUnlocked = true;
                    })
                    .catch(() => {
                        if (fallbackAudioEl) fallbackAudioEl.muted = false;
                    });
            } else {
                fallbackAudioEl.muted = false;
                audioUnlocked = true;
            }
        }
    } catch {
        // noop
    }

    // 3. Desperta o Web AudioContext do Safari/WebKit
    try {
        const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
            if (!unlockedAudioCtx) {
                unlockedAudioCtx = new AudioCtx();
            }
            if (unlockedAudioCtx.state === 'suspended') {
                unlockedAudioCtx.resume().catch(() => {});
            }
            const buffer = unlockedAudioCtx.createBuffer(1, 1, 22050);
            const source = unlockedAudioCtx.createBufferSource();
            source.buffer = buffer;
            source.connect(unlockedAudioCtx.destination);
            source.start(0);
        }
    } catch {
        // noop
    }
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

const stopFallbackAudio = () => {
    if (!fallbackAudioEl) return;
    try {
        fallbackAudioEl.onplay = null;
        fallbackAudioEl.onended = null;
        fallbackAudioEl.onerror = null;
        fallbackAudioEl.pause();
        fallbackAudioEl.currentTime = 0;
    } catch {
        // noop
    }
};

export const stopSpeech = (): void => {
    playbackToken += 1;
    clearTimers();
    detachUtteranceHandlers(activeUtterance);
    activeUtterance = null;
    stopFallbackAudio();

    if (hasNativeSpeechSynthesis()) {
        try {
            const synth = window.speechSynthesis;
            if (synth.speaking || synth.pending || synth.paused) {
                synth.cancel();
            }
        } catch {
            // Ignora falhas de cancelamento em WebViews restritas
        }
    }
};

const base64WavToObjectUrl = (base64Wav: string): string => {
    const binary = atob(base64Wav);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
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

    try {
        let blobUrl = ttsBlobUrlCache.get(text);
        if (!blobUrl) {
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
            blobUrl = base64WavToObjectUrl(data.audio);
            if (ttsBlobUrlCache.size >= MAX_TTS_CACHE) {
                const oldestKey = ttsBlobUrlCache.keys().next().value;
                if (oldestKey) {
                    const oldUrl = ttsBlobUrlCache.get(oldestKey);
                    if (oldUrl) URL.revokeObjectURL(oldUrl);
                    ttsBlobUrlCache.delete(oldestKey);
                }
            }
            ttsBlobUrlCache.set(text, blobUrl);
        }

        if (token !== playbackToken) return;

        if (!fallbackAudioEl) {
            fallbackAudioEl = new Audio();
            fallbackAudioEl.setAttribute('playsinline', 'true');
        }
        stopFallbackAudio();

        fallbackAudioEl.muted = false;
        fallbackAudioEl.src = blobUrl;
        fallbackAudioEl.playbackRate = Math.min(2, Math.max(0.5, rate || 1));

        fallbackAudioEl.onplay = () => {
            if (token !== playbackToken) return;
            onStart?.();
        };
        fallbackAudioEl.onended = () => {
            if (token !== playbackToken) return;
            onEnd?.();
        };
        fallbackAudioEl.onerror = () => {
            if (token !== playbackToken) return;
            onError?.('fallback-audio-error');
        };

        await fallbackAudioEl.play();
    } catch (err: any) {
        if (token !== playbackToken) return;
        console.error('Fallback TTS falhou:', err);
        onError?.(err?.name === 'NotAllowedError' ? 'ios-autoplay-blocked' : 'tts-fallback-failed');
    }
};

export interface SpeakOptions {
    text: string;
    rate?: number;
    voice?: SpeechSynthesisVoice | null;
    interrupt?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (errorCode: string) => void;
}

export const speakUtterance = ({
    text,
    rate = 1,
    voice = null,
    interrupt = false,
    onStart,
    onEnd,
    onError
}: SpeakOptions): boolean => {
    const cleanText = (text || '').trim();
    if (!cleanText) {
        onEnd?.();
        return true;
    }

    // Sempre destrava AudioSession/AudioContext/HTMLAudioElement sincronamente durante o toque
    unlockAudioSessionSync();

    const currentToken = ++playbackToken;
    clearTimers();
    detachUtteranceHandlers(activeUtterance);
    stopFallbackAudio();

    if (!hasNativeSpeechSynthesis() || nativeSpeechSilentlyBlocked) {
        void playViaServerTts(cleanText, rate, currentToken, onStart, onEnd, onError);
        return true;
    }

    const synth = window.speechSynthesis;
    const isIOS = isIOSDevice();

    const startSpeaking = (
        useVoice: SpeechSynthesisVoice | null,
        didVoiceFallbackRetry: boolean,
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

        const targetLang = useVoice?.lang ? useVoice.lang.replace('_', '-') : 'pt-BR';
        utter.lang = targetLang;
        utter.rate = Math.min(2, Math.max(0.5, rate || 1));

        // No iOS só atribui utter.voice quando o usuário escolheu explicitamente (e se for localService)
        if (useVoice && (!isIOS || useVoice.localService)) {
            utter.voice = useVoice;
        }

        let hasStarted = false;

        // Watchdog de silêncio: no iOS Safari/Chrome iOS/WebViews, speak() pode travar mudo sem disparar onerror
        if (startWatchdogTimer) clearTimeout(startWatchdogTimer);
        startWatchdogTimer = setTimeout(() => {
            startWatchdogTimer = null;
            if (currentToken !== playbackToken || hasStarted) return;

            // 1) Se estava usando um objeto voice específico, tenta novamente com a voz padrão do sistema (lang pt-BR)
            if (!didVoiceFallbackRetry && utter.voice) {
                detachUtteranceHandlers(utter);
                try {
                    if (synth.speaking || synth.pending) synth.cancel();
                } catch {
                    // noop
                }
                pendingSpeakTimer = setTimeout(() => {
                    pendingSpeakTimer = null;
                    startSpeaking(null, true, didQueueResetRetry);
                }, isIOS ? 90 : 30);
                return;
            }

            // 2) Se ainda não começou no iOS, tenta resetar a fila do synth 1x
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

            // 3) Web Speech está completamente mudo/bloqueado neste navegador iOS -> usa áudio WAV real (/api/tts)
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
        }, isIOS ? 950 : 1800);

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
            // Pequeno respiro para o WebKit finalizar a utterance anterior antes de enfileirar a próxima frase/versículo
            chainNextTimer = setTimeout(() => {
                chainNextTimer = null;
                if (currentToken !== playbackToken) return;
                onEnd?.();
            }, isIOS ? 25 : 0);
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

            if (!didVoiceFallbackRetry && utter.voice) {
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

            // Fallback automático em áudio real caso o sintetizador do sistema falhe no iOS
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
        const delayMs = isIOS ? 80 : 25;
        pendingSpeakTimer = setTimeout(() => {
            pendingSpeakTimer = null;
            startSpeaking(voice, false, false);
        }, delayMs);
    } else {
        // Chamada 100% síncrona dentro do toque do usuário para destravar o áudio no iOS Safari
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
