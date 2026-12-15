import { useState, useEffect, useRef, useCallback } from 'react';
import { fixBiblePronunciation } from '../utils/ttsHelper';
import {
    speakUtterance,
    stopSpeech,
    subscribePortugueseVoices,
    resolvePreferredVoiceSelection,
    isSpeechSupported,
    NEURAL_TTS_VOICE_VALUE,
    formatSpeechErrorMessage,
    getInitialVoiceSelection,
    prefetchSpeech
} from '../utils/speechEngine';

interface GlobalSentence {
    text: string;
    pageIndex: number;
    blockIndex: number;
}

export function usePanoramaAudio(
    pages: string[],
    currentPage: number,
    onPageChange: (page: number) => void,
    onShowToast?: (msg: string, type: 'success' | 'error' | 'info') => void
) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [selectedVoice, setSelectedVoice] = useState<string>(() => getInitialVoiceSelection());
    const [playbackRate, setPlaybackRate] = useState(1);
    const [globalSentences, setGlobalSentences] = useState<GlobalSentence[]>([]);
    const [currentGlobalIndex, setCurrentGlobalIndex] = useState(0);
    const wakeLock = useRef<any>(null);

    const isPlayingRef = useRef(isPlaying);
    isPlayingRef.current = isPlaying;

    const globalSentencesRef = useRef(globalSentences);
    globalSentencesRef.current = globalSentences;

    const currentGlobalIndexRef = useRef(currentGlobalIndex);
    currentGlobalIndexRef.current = currentGlobalIndex;

    const currentPageRef = useRef(currentPage);
    currentPageRef.current = currentPage;

    const onPageChangeRef = useRef(onPageChange);
    onPageChangeRef.current = onPageChange;

    const playbackRateRef = useRef(playbackRate);
    playbackRateRef.current = playbackRate;

    const selectedVoiceRef = useRef(selectedVoice);
    selectedVoiceRef.current = selectedVoice;

    const voicesRef = useRef(voices);
    voicesRef.current = voices;

    const onShowToastRef = useRef(onShowToast);
    onShowToastRef.current = onShowToast;

    const requestWakeLock = useCallback(async () => {
        if ('wakeLock' in navigator) {
            try {
                wakeLock.current = await (navigator as any).wakeLock.request('screen');
            } catch (err) {
                console.warn('Wake Lock not available:', err);
            }
        }
    }, []);

    const releaseWakeLock = useCallback(() => {
        if (wakeLock.current) {
            try {
                Promise.resolve(wakeLock.current.release()).catch(() => {});
            } catch {
                // noop
            }
            wakeLock.current = null;
        }
    }, []);

    useEffect(() => {
        const unsubscribe = subscribePortugueseVoices((ptVoices) => {
            setVoices(ptVoices);
            setSelectedVoice((prev) => resolvePreferredVoiceSelection(ptVoices, prev, 'name'));
        });
        return () => {
            unsubscribe();
        };
    }, []);

    useEffect(() => {
        return () => {
            stopSpeech();
            releaseWakeLock();
        };
    }, [releaseWakeLock]);

    useEffect(() => {
        stopSpeech();
        setIsPlaying(false);
        releaseWakeLock();

        if (pages.length > 0) {
            const accumulatedSentences: GlobalSentence[] = [];
            pages.forEach((pageText, pageIndex) => {
                const lines = pageText.split('\n');
                lines.forEach((line, blockIndex) => {
                    const tr = line.trim();
                    if (tr.length === 0) return;
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = line.replace(/__CONTINUATION_MARKER__/g, '. ').replace(/<br>/g, '. ');
                    let clean = tempDiv.textContent || tempDiv.innerText || '';

                    // {{Autor | Referência | Comando Oculto}} -> "Autor, Referência"
                    clean = clean.replace(/\{\{(.*?)\}\}/g, (_match, inner) => {
                        const parts = inner.split('|');
                        if (parts.length >= 2) {
                            return `${parts[0].trim()}, ${parts[1].trim()}`;
                        }
                        return parts[0].trim();
                    });
                    // [[Termo | Explicação]] -> "Termo"
                    clean = clean.replace(/\[\[(.*?)\|.*?\]\]/g, (_match, term) => term.trim());

                    clean = clean.replace(/\*\*/g, '').replace(/\*/g, '').replace(/#/g, '').trim();
                    if (!clean) return;
                    const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
                    sentences.forEach((s) => {
                        if (s.trim().length > 0) {
                            accumulatedSentences.push({
                                text: s.trim(),
                                pageIndex,
                                blockIndex
                            });
                        }
                    });
                });
            });
            setGlobalSentences(accumulatedSentences);
            setCurrentGlobalIndex(0);
        } else {
            setGlobalSentences([]);
            setCurrentGlobalIndex(0);
        }
    }, [pages, releaseWakeLock]);

    const stop = useCallback(() => {
        stopSpeech();
        isPlayingRef.current = false;
        setIsPlaying(false);
        releaseWakeLock();
    }, [releaseWakeLock]);

    const playSentenceAtIndex = useCallback((index: number, interrupt: boolean) => {
        const list = globalSentencesRef.current;
        if (!isPlayingRef.current || list.length === 0) return;

        if (index >= list.length) {
            stopSpeech();
            isPlayingRef.current = false;
            setIsPlaying(false);
            setCurrentGlobalIndex(0);
            releaseWakeLock();
            return;
        }

        const safeIndex = Math.max(0, index);
        const currentSentenceObj = list[safeIndex];
        if (!currentSentenceObj) {
            stop();
            return;
        }

        if (currentSentenceObj.pageIndex !== undefined && currentSentenceObj.pageIndex !== currentPageRef.current) {
            onPageChangeRef.current(currentSentenceObj.pageIndex);
        }

        const text = fixBiblePronunciation(currentSentenceObj.text);
        const forceNeuralAudio = selectedVoiceRef.current === NEURAL_TTS_VOICE_VALUE;
        const chosenVoice = forceNeuralAudio
            ? null
            : (voicesRef.current.find((vo) => vo.name === selectedVoiceRef.current) || null);

        speakUtterance({
            text,
            rate: playbackRateRef.current,
            voice: chosenVoice,
            forceNeuralAudio,
            interrupt,
            onStatus: (status) => {
                if (status === 'downloading-model') {
                    onShowToastRef.current?.('Baixando voz neural gratuita (1ª vez, ~60 MB)... aguarde um instante.', 'info');
                }
            },
            onEnd: () => {
                if (!isPlayingRef.current) return;
                const nextIndex = safeIndex + 1;
                if (nextIndex >= globalSentencesRef.current.length) {
                    stopSpeech();
                    isPlayingRef.current = false;
                    setIsPlaying(false);
                    setCurrentGlobalIndex(0);
                    releaseWakeLock();
                } else {
                    currentGlobalIndexRef.current = nextIndex;
                    setCurrentGlobalIndex(nextIndex);
                    playSentenceAtIndex(nextIndex, false);
                }
            },
            onError: (err) => {
                console.error('Audio error', err);
                isPlayingRef.current = false;
                setIsPlaying(false);
                releaseWakeLock();
                onShowToastRef.current?.(formatSpeechErrorMessage(err), err === 'ios-tap-required' ? 'info' : 'error');
            }
        });

        const upcomingTexts: string[] = [];
        for (let offset = 1; offset <= 2; offset++) {
            const nextSentence = list[safeIndex + offset];
            if (nextSentence?.text) {
                upcomingTexts.push(fixBiblePronunciation(nextSentence.text));
            }
        }
        if (upcomingTexts.length > 0) {
            prefetchSpeech(upcomingTexts, forceNeuralAudio);
        }
    }, [releaseWakeLock, stop]);

    // Atualiza voz ou velocidade durante reprodução ativa sem perder estado
    const isInitialMountRef = useRef(true);
    useEffect(() => {
        if (isInitialMountRef.current) {
            isInitialMountRef.current = false;
            return;
        }
        if (isPlayingRef.current && globalSentencesRef.current.length > 0) {
            playSentenceAtIndex(currentGlobalIndexRef.current, true);
        }
    }, [playbackRate, selectedVoice, playSentenceAtIndex]);

    const togglePlay = useCallback(() => {
        if (!isSpeechSupported()) return;
        if (isPlayingRef.current) {
            stop();
        } else {
            if (globalSentencesRef.current.length === 0) return;
            isPlayingRef.current = true;
            setIsPlaying(true);
            requestWakeLock();
            // Chamada síncrona dentro do toque para destravar áudio no iPhone (iOS Safari)
            playSentenceAtIndex(currentGlobalIndexRef.current, false);
        }
    }, [playSentenceAtIndex, requestWakeLock, stop]);

    const seekAudio = useCallback((percentage: number) => {
        const list = globalSentencesRef.current;
        if (list.length === 0 || !isSpeechSupported()) return;
        const clampedPct = Math.min(1, Math.max(0, percentage));
        const newIndex = Math.min(Math.floor(clampedPct * list.length), list.length - 1);
        const wasPlaying = isPlayingRef.current;

        currentGlobalIndexRef.current = newIndex;
        setCurrentGlobalIndex(newIndex);
        isPlayingRef.current = true;
        setIsPlaying(true);
        requestWakeLock();

        playSentenceAtIndex(newIndex, wasPlaying);
    }, [playSentenceAtIndex, requestWakeLock]);

    return {
        isPlaying,
        voices,
        selectedVoice,
        setSelectedVoice,
        playbackRate,
        setPlaybackRate,
        currentGlobalIndex,
        globalSentences,
        togglePlay,
        stop,
        seekAudio
    };
}
