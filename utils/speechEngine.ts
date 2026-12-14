// Engine unificado e compatível com iOS Safari / WebKit, Android Chrome e Desktop
// Resolve os principais bloqueios do iPhone:
// 1. Disparo síncrono de speak() dentro do toque do usuário (User Activation)
// 2. Evita chamar cancel() no mesmo tick antes de speak() quando ocioso (bug clássico do WebKit)
// 3. Prioriza vozes pt-BR locais e faz fallback automático para voz padrão do iOS caso falhe
// 4. Mantém referência viva do SpeechSynthesisUtterance contra Garbage Collector do Safari
// 5. Divide textos longos em frases curtas para evitar cortes silenciosos de ~15s no iOS

let activeUtterance: SpeechSynthesisUtterance | null = null;
let playbackToken = 0;
let pendingSpeakTimer: ReturnType<typeof setTimeout> | null = null;
let resumeWatchdogTimer: ReturnType<typeof setInterval> | null = null;

export const isSpeechSupported = (): boolean => {
    return (
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined'
    );
};

export const isIOSDevice = (): boolean => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isAppleMobile = /iPad|iPhone|iPod/.test(ua);
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return isAppleMobile || isIPadOS;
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
    if (!isSpeechSupported()) return [];
    try {
        const all = window.speechSynthesis.getVoices() || [];
        const ptVoices = all.filter(v => normalizeLang(v.lang).startsWith('pt'));
        const sorted = [...ptVoices].sort((a, b) => scorePortugueseVoice(b) - scorePortugueseVoice(a));
        return sorted;
    } catch {
        return [];
    }
};

export const subscribePortugueseVoices = (
    onVoices: (voices: SpeechSynthesisVoice[]) => void
): (() => void) => {
    if (!isSpeechSupported()) {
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

    // No iOS Safari, voiceschanged frequentemente não dispara; fazemos poucas tentativas leves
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

const clearTimers = () => {
    if (pendingSpeakTimer) {
        clearTimeout(pendingSpeakTimer);
        pendingSpeakTimer = null;
    }
    if (resumeWatchdogTimer) {
        clearInterval(resumeWatchdogTimer);
        resumeWatchdogTimer = null;
    }
};

const detachUtteranceHandlers = (utter: SpeechSynthesisUtterance | null) => {
    if (!utter) return;
    utter.onstart = null;
    utter.onend = null;
    utter.onerror = null;
};

export const stopSpeech = (): void => {
    playbackToken += 1;
    clearTimers();
    detachUtteranceHandlers(activeUtterance);
    activeUtterance = null;
    if (isSpeechSupported()) {
        try {
            window.speechSynthesis.cancel();
        } catch {
            // Ignora falhas de cancelamento em WebViews restritas
        }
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
    if (!isSpeechSupported()) {
        onError?.('not-supported');
        return false;
    }

    const cleanText = (text || '').trim();
    if (!cleanText) {
        onEnd?.();
        return true;
    }

    const synth = window.speechSynthesis;
    const currentToken = ++playbackToken;
    clearTimers();
    detachUtteranceHandlers(activeUtterance);

    const startSpeaking = (useVoice: SpeechSynthesisVoice | null, didFallbackRetry: boolean) => {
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

        // No iOS, algumas vozes remotas/não-baixadas ficam mudas ao serem forçadas em utter.voice
        if (useVoice && (!isIOSDevice() || useVoice.localService)) {
            utter.voice = useVoice;
        }

        utter.onstart = () => {
            if (currentToken !== playbackToken) return;
            onStart?.();
        };

        utter.onend = () => {
            if (currentToken !== playbackToken) return;
            clearTimers();
            if (activeUtterance === utter) {
                activeUtterance = null;
            }
            onEnd?.();
        };

        utter.onerror = (event: any) => {
            if (currentToken !== playbackToken) return;
            const errCode = event?.error || 'unknown';
            if (errCode === 'canceled' || errCode === 'interrupted') {
                return;
            }

            // Se falhou por causa do objeto de voz específico no iOS/Safari, tenta 1x com a voz padrão do sistema
            if (!didFallbackRetry && utter.voice) {
                startSpeaking(null, true);
                return;
            }

            clearTimers();
            if (activeUtterance === utter) {
                activeUtterance = null;
            }
            onError?.(errCode);
        };

        // Watchdog leve contra pausa involuntária em iOS/Chrome durante leituras médias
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

    const needsCancel = interrupt && (synth.speaking || synth.pending);

    if (needsCancel) {
        try {
            synth.cancel();
        } catch {
            // noop
        }
        // WebKit no iOS cancela a fala recém-enfileirada se speak() rodar no mesmo tick de cancel()
        const delayMs = isIOSDevice() ? 75 : 25;
        pendingSpeakTimer = setTimeout(() => {
            pendingSpeakTimer = null;
            startSpeaking(voice, false);
        }, delayMs);
    } else {
        // Chamada 100% síncrona dentro do toque do usuário para destravar o áudio no iOS Safari
        startSpeaking(voice, false);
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

        // Quebra sentenças muito longas em vírgulas/ponto-e-vírgula para não exceder limite do iOS/Chrome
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
