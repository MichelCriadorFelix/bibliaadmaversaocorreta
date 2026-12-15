import { useState, useEffect, useRef, useCallback } from 'react';
import { fixBiblePronunciation } from '../utils/ttsHelper';
import {
    speakUtterance,
    stopSpeech,
    isSpeechSupported,
    NEURAL_TTS_VOICE_VALUE,
    formatSpeechErrorMessage,
    prefetchSpeech
} from '../utils/speechEngine';

export const useBibleAudio = (
    verses: { number: number; text: string }[],
    book: string,
    chapter: number,
    playbackRate: number,
    selectedVoice: string,
    voices: SpeechSynthesisVoice[],
    onShowToast?: (msg: string, type: 'success' | 'error' | 'info') => void
) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
    const wakeLock = useRef<any>(null);

    const isPlayingRef = useRef(isPlaying);
    isPlayingRef.current = isPlaying;

    const currentVerseIndexRef = useRef(currentVerseIndex);
    currentVerseIndexRef.current = currentVerseIndex;

    const versesRef = useRef(verses);
    versesRef.current = verses;

    const bookRef = useRef(book);
    bookRef.current = book;

    const chapterRef = useRef(chapter);
    chapterRef.current = chapter;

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
                console.error('Wake Lock Error:', err);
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

    const stop = useCallback(() => {
        stopSpeech();
        isPlayingRef.current = false;
        setIsPlaying(false);
        releaseWakeLock();
    }, [releaseWakeLock]);

    const playVerseAtIndex = useCallback((index: number, interrupt: boolean) => {
        const list = versesRef.current;
        if (!isPlayingRef.current || list.length === 0) return;

        if (index >= list.length) {
            stopSpeech();
            isPlayingRef.current = false;
            setIsPlaying(false);
            setCurrentVerseIndex(0);
            releaseWakeLock();
            return;
        }

        const safeIndex = Math.max(0, index);
        const verse = list[safeIndex];
        if (!verse) {
            stop();
            return;
        }

        // Rola para o versículo atual
        const activeVerseEl = document.getElementById(`verse-${safeIndex}`);
        if (activeVerseEl) {
            const rect = activeVerseEl.getBoundingClientRect();
            const isVisible = rect.top >= 100 && rect.bottom <= window.innerHeight;
            if (!isVisible) {
                const y = activeVerseEl.getBoundingClientRect().top + window.scrollY - 150;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }

        const rawText = safeIndex === 0
            ? `${bookRef.current} capítulo ${chapterRef.current}. ${verse.text}`
            : verse.text;

        const textToRead = fixBiblePronunciation(rawText);
        const forceNeuralAudio = selectedVoiceRef.current === NEURAL_TTS_VOICE_VALUE;
        const chosenVoice = forceNeuralAudio
            ? null
            : (voicesRef.current.find((vo) => vo.name === selectedVoiceRef.current) || null);

        speakUtterance({
            text: textToRead,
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
                if (nextIndex >= versesRef.current.length) {
                    stopSpeech();
                    isPlayingRef.current = false;
                    setIsPlaying(false);
                    setCurrentVerseIndex(0);
                    releaseWakeLock();
                } else {
                    currentVerseIndexRef.current = nextIndex;
                    setCurrentVerseIndex(nextIndex);
                    playVerseAtIndex(nextIndex, false);
                }
            },
            onError: (e) => {
                console.error('Erro no áudio', e);
                isPlayingRef.current = false;
                setIsPlaying(false);
                releaseWakeLock();
                onShowToastRef.current?.(formatSpeechErrorMessage(e), e === 'ios-tap-required' ? 'info' : 'error');
            }
        });

        const upcomingTexts: string[] = [];
        for (let offset = 1; offset <= 2; offset++) {
            const nextVerse = list[safeIndex + offset];
            if (nextVerse?.text) {
                upcomingTexts.push(fixBiblePronunciation(nextVerse.text));
            }
        }
        if (upcomingTexts.length > 0) {
            prefetchSpeech(upcomingTexts, forceNeuralAudio);
        }
    }, [releaseWakeLock, stop]);

    // Reinicia se mudar velocidade ou voz enquanto estiver tocando
    const isInitialMountRef = useRef(true);
    useEffect(() => {
        if (isInitialMountRef.current) {
            isInitialMountRef.current = false;
            return;
        }
        if (isPlayingRef.current && versesRef.current.length > 0) {
            playVerseAtIndex(currentVerseIndexRef.current, true);
        }
    }, [playbackRate, selectedVoice, playVerseAtIndex]);

    const togglePlay = useCallback(() => {
        if (!isSpeechSupported()) return;
        if (isPlayingRef.current) {
            stop();
        } else {
            if (versesRef.current.length === 0) return;
            isPlayingRef.current = true;
            setIsPlaying(true);
            requestWakeLock();
            // Chamada síncrona dentro do toque do usuário (obrigatório no iOS Safari)
            playVerseAtIndex(currentVerseIndexRef.current, false);
        }
    }, [playVerseAtIndex, requestWakeLock, stop]);

    const seekToVerse = useCallback((newIndex: number) => {
        const list = versesRef.current;
        if (list.length === 0) return;
        const clamped = Math.min(Math.max(0, newIndex), list.length - 1);
        currentVerseIndexRef.current = clamped;
        setCurrentVerseIndex(clamped);
        if (isPlayingRef.current) {
            playVerseAtIndex(clamped, true);
        }
    }, [playVerseAtIndex]);

    // Reset ao mudar de capítulo
    useEffect(() => {
        stopSpeech();
        isPlayingRef.current = false;
        currentVerseIndexRef.current = 0;
        setCurrentVerseIndex(0);
        setIsPlaying(false);
        releaseWakeLock();
    }, [book, chapter, releaseWakeLock]);

    useEffect(() => {
        return () => {
            stopSpeech();
            releaseWakeLock();
        };
    }, [releaseWakeLock]);

    return { isPlaying, togglePlay, currentVerseIndex, setCurrentVerseIndex, seekToVerse };
};
