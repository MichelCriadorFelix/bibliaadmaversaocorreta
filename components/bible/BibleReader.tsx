import { CHAVE_LEITURA } from '../dashboard/AvisoInicio';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, Settings, Type, Play, Pause, CheckCircle, ChevronRight, List, Book, ChevronDown, RefreshCw, WifiOff, Zap, Volume2, X, FastForward, Search, Trash2, Sparkles, Loader2, Clock, Lock, Bookmark, CloudUpload, AlertTriangle, Highlighter, BookOpen } from 'lucide-react';
import VersePanel from './VersePanel';
import { usePedido, atenderPedido } from '../../services/geracao';
import { PremiumNavigator } from './PremiumNavigator';
import { db } from '../../services/database';
import { BibleService } from '../../services/bibleService';
import { generateChapterKey, generateVerseKey, BIBLE_BOOKS } from '../../constants';
import { generateContent } from '../../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';
import { useBibleAudio } from '../../hooks/useBibleAudio';
import { useChapterMetadata } from '../../hooks/useChapterMetadata';
import { useUserProgress } from '../../hooks/useUserProgress';
import { subscribePortugueseVoices, resolvePreferredVoiceSelection, stopSpeech, NEURAL_TTS_VOICE_VALUE, getInitialVoiceSelection } from '../../utils/speechEngine';

// --- CATEGORIZAÇÃO DIDÁTICA DA BÍBLIA ---

// Componente Skeleton Loading Premium
const BibleSkeleton = () => (
    <div className="space-y-8 animate-pulse mt-8 px-2">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-[#C5A059]/10 rounded-lg flex-shrink-0 mt-1"></div>
                <div className="flex-1 space-y-3">
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded w-11/12"></div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded w-4/6"></div>
                </div>
            </div>
        ))}
    </div>
);

export default function BibleReader({ onBack, onNavigate, isAdmin, onShowToast, initialBook, initialChapter, initialVerse, userProgress, onProgressUpdate }: any) {
  // Data da última leitura, para o aviso da tela inicial
  useEffect(() => { try { localStorage.setItem(CHAVE_LEITURA, new Date().toDateString()); } catch {} }, []);
    const [book, setBook] = useState(initialBook || 'Gênesis');
    const [chapter, setChapter] = useState(initialChapter || 1);

    // Sincroniza estado interno com props vindas do histórico (navegação externa/voltar)
    useEffect(() => {
        if (initialBook && initialBook !== book) setBook(initialBook);
        if (initialChapter && initialChapter !== chapter) setChapter(initialChapter);
    }, [initialBook, initialChapter]);
    const [verses, setVerses] = useState<{number: number, text: string}[]>([]);
    const versesDe = useRef(''); // de qual capítulo são os versículos carregados
    
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');
    const [sourceMode, setSourceMode] = useState<'offline' | 'online' | 'cloud'>('offline');
    
    const [showSelector, setShowSelector] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [fontSize, setFontSize] = useState(20); 
    // Dica "toque num versículo": fechada no X, não volta mais neste aparelho
    const [mostrarDica, setMostrarDica] = useState(() => {
        try { return localStorage.getItem('adma_dica_versiculo') !== '1'; } catch { return true; }
    });
    const fecharDica = () => {
        setMostrarDica(false);
        try { localStorage.setItem('adma_dica_versiculo', '1'); } catch {}
    };
    const [selectedVerse, setSelectedVerse] = useState<{text: string, number: number} | null>(null);

    // Barra inferior some ao descer e volta ao subir
    const [hideBar, setHideBar] = useState(false);
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            const nearEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 40;
            if (nearEnd) setHideBar(false);
            else if (Math.abs(y - last) > 6) setHideBar(y > last && y > 40);
            last = y;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Trocar de capítulo arrastando o dedo: opcional e desligado por padrão
    const [swipeOn, setSwipeOn] = useState(() => { try { return localStorage.getItem('adma_swipe_chapter') === '1'; } catch { return false; } });
    const touch = useRef<{ x: number; y: number } | null>(null);
    const toggleSwipe = () => {
        setSwipeOn(on => {
            try { localStorage.setItem('adma_swipe_chapter', on ? '0' : '1'); } catch {}
            return !on;
        });
    };

    const chapterKey = generateChapterKey(book, chapter);
    const { metadata, isGeneratingMeta, loadMetadata, generateMetadata } = useChapterMetadata(chapterKey, book, chapter, isAdmin, onShowToast);

    const { 
        isSaving: isSavingProgress, 
        readingTimer, 
        startTimer, 
        toggleChapterRead 
    } = useUserProgress({ userProgress, onProgressUpdate, onShowToast });

    // AUDIO SYSTEM - ATUALIZADO COM PROGRESSO SEQUENCIAL
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [selectedVoice, setSelectedVoice] = useState<string>(() => getInitialVoiceSelection());
    const [playbackRate, setPlaybackRate] = useState(1);
    const { isPlaying, togglePlay, currentVerseIndex, seekToVerse } = useBibleAudio(verses, book, chapter, playbackRate, selectedVoice, voices, onShowToast);
    
    const isRead = userProgress?.chapters_read?.includes(chapterKey);
    const isLocked = !isRead && readingTimer > 0;

    useEffect(() => {
        const unsubscribe = subscribePortugueseVoices((v) => {
            setVoices(v);
            setSelectedVoice((prev) => resolvePreferredVoiceSelection(v, prev, 'name'));
        });
        return () => {
            unsubscribe();
            stopSpeech();
        };
    }, []);

    // Efeito de Reprodução Sequencial (Avança Versículos)
    // Removido: A lógica agora está no hook useBibleAudio

    // Efeito para carregar capítulo e INICIAR TIMER
    useEffect(() => {
        window.scrollTo(0, 0);

        // Tenta encontrar o nome canônico do livro (resolve problemas de acentuação vindos da busca)
        const canonicalBook = BIBLE_BOOKS.find(b => 
            b.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === 
            book.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        );
        
        if (canonicalBook && canonicalBook.name !== book) {
            setBook(canonicalBook.name);
            return;
        }

        fetchChapter();
        loadMetadata();
        startTimer(isRead);
    }, [book, chapter]); // Reinicia sempre que muda o capítulo

    useEffect(() => {
        if (!loading && initialVerse && verses.length > 0) {
            const verseIdx = verses.findIndex(v => v.number === initialVerse);
            if (verseIdx !== -1) {
                setTimeout(() => {
                    const el = document.getElementById(`verse-${verseIdx}`);
                    if (el) {
                        // O versículo pedido fica no topo (abaixo do cabeçalho) e marcado por alguns segundos
                        el.style.scrollMarginTop = '110px';
                        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        el.style.boxShadow = 'inset 0 0 0 2px #D9B66C';
                        setTimeout(() => { el.style.boxShadow = ''; }, 4000);
                    }
                }, 500);
            }
        }
    }, [loading, initialVerse, verses]);

    // Veio do aviso "Pronto, toque para ver": abre o versículo na aba certa
    const pedido = usePedido();
    const [abrirAba, setAbrirAba] = useState<{ aba: 'professor' | 'dicionario'; n: number } | null>(null);
    useEffect(() => {
        if (!pedido || (pedido.tipo !== 'commentary' && pedido.tipo !== 'dictionary')) return;
        if (pedido.book !== book || pedido.chapter !== chapter) {
            setSelectedVerse(null);
            setBook(pedido.book);
            setChapter(pedido.chapter);
            return;
        }
        if (errorMsg) { atenderPedido(); return; }
        if (loading || versesDe.current !== `${book} ${chapter}`) return;
        const v = verses.find(x => x.number === pedido.verse);
        if (v) {
            setAbrirAba({ aba: pedido.tipo === 'commentary' ? 'professor' : 'dicionario', n: pedido.n });
            setSelectedVerse(v);
        }
        atenderPedido();
    }, [pedido, book, chapter, loading, verses, errorMsg]);

    const fetchChapter = async () => {
        setLoading(true);
        setErrorMsg('');
        setVerses([]);
        setSourceMode('offline');
        
        try {
            const result = await BibleService.getChapter(book, chapter);
            versesDe.current = `${book} ${chapter}`;
            setVerses(result.verses);
            setSourceMode(result.source);
        } catch (e: any) {
            console.error(e);
            setErrorMsg("Não foi possível carregar o texto.");
        } finally {
            setLoading(false);
        }
    };

    const clearCacheAndRetry = async () => {
        await BibleService.clearCache(book, chapter);
        fetchChapter();
    };

    // Nova Lógica de Toggle Play: Simplesmente altera o estado
    // O useEffect lida com a reprodução baseada no currentVerseIndex
    // Removido: O hook useBibleAudio gerencia isso

    const toggleRead = () => toggleChapterRead(book, chapter, chapterKey, isRead);

    const handleNext = () => {
        const meta = BIBLE_BOOKS.find(b => b.name === book);
        if (!meta) return;
        
        let nextBook = book;
        let nextChapter = chapter + 1;

        if (chapter >= meta.chapters) {
            const idx = BIBLE_BOOKS.findIndex(b => b.name === book);
            if (idx < BIBLE_BOOKS.length - 1) { 
                nextBook = BIBLE_BOOKS[idx + 1].name; 
                nextChapter = 1; 
            } else {
                return; // Fim da Bíblia
            }
        }
        
        onNavigate('reader', { book: nextBook, chapter: nextChapter });
    };

    const handlePrev = () => {
        let prevBook = book;
        let prevChapter = chapter - 1;

        if (chapter <= 1) {
            const idx = BIBLE_BOOKS.findIndex(b => b.name === book);
            if (idx > 0) { 
                const prevMeta = BIBLE_BOOKS[idx - 1];
                prevBook = prevMeta.name; 
                prevChapter = prevMeta.chapters; 
            } else {
                return; // Início da Bíblia
            }
        }
        onNavigate('reader', { book: prevBook, chapter: prevChapter });
    };

    // --- OTIMIZAÇÃO DE RENDERIZAÇÃO: MEMOIZAÇÃO DA LISTA DE VERSÍCULOS ---
    const renderedVerses = useMemo(() => {
        return verses.map((v, idx) => {
            const highlight = userProgress?.highlights?.find((h: any) => h.verse_key === generateVerseKey(book, chapter, v.number));
            const isSelected = selectedVerse?.number === v.number;
            // Indica visualmente qual versículo está sendo lido
            const isReading = currentVerseIndex === idx && (isPlaying || !isPlaying); // Mostra marcador mesmo pausado se > 0

            return (
                <p
                    key={idx}
                    id={`verse-${idx}`}
                    onClick={() => setSelectedVerse(v)}
                    className={`texto-justo cursor-pointer rounded-xl px-2.5 py-1.5 transition-colors ${
                        isReading ? 'bg-[#F6EBCB] dark:bg-[#241B14] shadow-[inset_3px_0_0_#D9B66C]' : ''
                    } ${isSelected ? 'bg-[#C5A059]/30' : ''}`}
                >
                    <sup className="font-montserrat text-[11px] font-bold text-[#A8842F] dark:text-[#D9B66C] mr-1.5 select-none">{v.number}</sup>
                    <span className={`font-cormorant font-medium text-gray-900 dark:text-[#F5F1EC] rounded ${highlight ? highlight.color : ''}`} style={{ fontSize: `${fontSize + 2}px`, lineHeight: '1.6' }}>
                        {v.text}
                    </span>
                </p>
            );
        });
    }, [verses, userProgress?.highlights, selectedVerse, fontSize, book, chapter, currentVerseIndex, isPlaying]);

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121111] flex flex-col">
            <div className="sticky top-0 z-30 rounded-b-3xl text-white pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3 px-2 flex items-center gap-1 shadow-lg" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
                <button onClick={onBack} aria-label="Voltar" className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full active:scale-90"><ChevronLeft /></button>
                <button type="button" className="flex-1 min-w-0 text-left active:opacity-70" onClick={() => setShowSelector(true)}>
                    <h1 className="font-cinzel font-extrabold text-lg flex items-center gap-1.5 leading-tight"><span className="truncate">{book} {chapter}</span> <ChevronDown className="w-4 h-4 shrink-0 text-[#D9B66C]" /></h1>
                    <span className="block text-[10px] text-[#EBCFC9] font-montserrat">Almeida Corrigida · toque para trocar</span>
                </button>
                <button
                    onClick={toggleRead}
                    disabled={isLocked || isSavingProgress}
                    aria-label={isRead ? 'Capítulo lido' : 'Marcar como lido'}
                    className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center relative active:scale-90 ${isRead ? 'bg-[#1E3A24] text-[#7FD99A]' : isLocked ? 'text-white/50' : 'bg-white/10 text-white'}`}
                >
                    {isSavingProgress ? <Loader2 className="w-5 h-5 animate-spin" /> : isLocked ? (
                        <><Lock className="w-5 h-5" /><span className="absolute top-0 right-0 text-[9px] font-bold bg-[#D9B66C] text-black px-1 rounded-full">{readingTimer}</span></>
                    ) : <CheckCircle className="w-5 h-5" />}
                </button>
                <button onClick={() => setShowSettings(true)} aria-label="Texto e áudio" className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center border border-[#D9B66C]/60 text-[#EBD49A] font-cinzel font-bold text-base active:scale-90">Aa</button>
            </div>

            {showSettings && (
                <div className="fixed inset-0 z-40 flex items-end justify-center">
                <div className="absolute inset-0 bg-black/50" onClick={() => setShowSettings(false)} />
                <div role="dialog" aria-label="Texto e áudio" className="relative w-full max-w-xl max-h-[80vh] overflow-y-auto rounded-t-[28px] border-t-2 border-[#D9B66C] bg-white dark:bg-[#161414] p-4 pb-safe-area">
                    <div className="flex items-center justify-between mb-3">
                        <strong className="font-cinzel text-xl text-[#7F170F] dark:text-[#EBD49A]">Texto e áudio</strong>
                        <button type="button" onClick={() => setShowSettings(false)} aria-label="Fechar" className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-100 dark:bg-[#1F1C1B] dark:text-white"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="grid gap-4">
                        <div className="flex items-center justify-between">
                            <span className="font-bold text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2 font-montserrat"><Type className="w-4 h-4 text-[#C5A059]"/> TAMANHO</span>
                            <div className="flex items-center gap-4 bg-gray-100 dark:bg-black/30 p-1 rounded-full">
                                <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="w-10 h-10 rounded-full bg-white dark:bg-[#2A2A2A] shadow-sm flex items-center justify-center dark:text-white hover:scale-105 transition">-</button>
                                <span className="font-bold w-8 text-center dark:text-white font-cinzel">{fontSize}</span>
                                <button onClick={() => setFontSize(Math.min(32, fontSize + 2))} className="w-10 h-10 rounded-full bg-white dark:bg-[#2A2A2A] shadow-sm flex items-center justify-center dark:text-white hover:scale-105 transition">+</button>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                            <span className="font-bold text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-3 font-montserrat"><Volume2 className="w-4 h-4 text-[#C5A059]"/> ÁUDIO & VOZ</span>
                            <div className="space-y-4">
                                {/* PROGRESS BAR / TIMELINE (NOVO) */}
                                <div className="bg-gray-100 dark:bg-black/30 p-3 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-[10px] font-bold font-mono text-[#8B0000] dark:text-[#C5A059] w-8 text-right">{currentVerseIndex + 1}</span>
                                        <input 
                                            type="range" 
                                            min="0" 
                                            max={Math.max(0, verses.length - 1)} 
                                            value={currentVerseIndex} 
                                            onChange={(e) => {
                                                const newIndex = Number(e.target.value);
                                                seekToVerse(newIndex);
                                            }}
                                            className="flex-1 accent-[#8B0000] h-2 bg-gray-300 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
                                        />
                                        <span className="text-[10px] font-bold font-mono text-gray-500 w-8">{verses.length}</span>
                                    </div>
                                    <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                                        {currentVerseIndex === 0 ? "Início do Capítulo" : `Lendo Versículo ${currentVerseIndex + 1}`}
                                    </p>
                                </div>

                                <select 
                                    className="w-full p-3 text-sm border-none bg-gray-100 dark:bg-black/30 rounded-xl dark:text-white font-montserrat focus:ring-2 focus:ring-[#C5A059]"
                                    value={selectedVoice} 
                                    onChange={e => setSelectedVoice(e.target.value)}
                                >
                                    <option value="">Padrão do Sistema (Instantâneo/Offline)</option>
                                    <option value={NEURAL_TTS_VOICE_VALUE}>Voz Neural Gratuita (Português BR)</option>
                                    {voices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                                </select>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 flex items-center gap-1 uppercase tracking-wider">
                                        <FastForward className="w-3 h-3" /> Velocidade
                                    </span>
                                    <div className="flex gap-2">
                                        {[0.75, 1, 1.25, 1.5].map(rate => (
                                            <button 
                                                key={rate}
                                                onClick={() => setPlaybackRate(rate)}
                                                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${playbackRate === rate ? 'bg-[#8B0000] text-white shadow-lg shadow-red-900/30 scale-105' : 'bg-gray-100 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200'}`}
                                            >
                                                {rate}x
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="button" role="switch" aria-checked={swipeOn} onClick={toggleSwipe} className="min-h-[52px] rounded-[18px] border border-gray-200 dark:border-[#33302F] bg-gray-50 dark:bg-[#1F1C1B] px-4 py-2 flex items-center gap-3 text-left">
                            <span className="flex-1 text-sm dark:text-white"><strong className="block">Trocar capítulo arrastando o dedo</strong><span className="text-xs opacity-70">{swipeOn ? 'Ligado: pode trocar sem querer' : 'Desligado'}</span></span>
                            <span className={`w-12 h-7 rounded-full p-1 shrink-0 ${swipeOn ? 'bg-[#7F170F]' : 'bg-gray-300 dark:bg-[#4A4544]'}`}><span className={`block w-5 h-5 rounded-full bg-white transition-transform ${swipeOn ? 'translate-x-5' : ''}`} /></span>
                        </button>
                    </div>
                </div>
                </div>
            )}

            <PremiumNavigator 
                isOpen={showSelector} 
                onClose={() => setShowSelector(false)} 
                currentBook={book} 
                onSelect={(b: string, c: number) => { onNavigate('reader', { book: b, chapter: c }); setShowSelector(false); }} 
                userProgress={userProgress}
            />

            <div
                className="flex-1 pb-28"
                onTouchStart={e => { touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
                onTouchEnd={e => {
                    if (!swipeOn || !touch.current || showSelector || showSettings || selectedVerse) return;
                    const dx = e.changedTouches[0].clientX - touch.current.x;
                    const dy = e.changedTouches[0].clientY - touch.current.y;
                    touch.current = null;
                    // ignora arrasto torto (rolagem em diagonal)
                    if (Math.abs(dx) < 90 || Math.abs(dy) > Math.abs(dx) * 0.3) return;
                    if (dx < 0) handleNext(); else handlePrev();
                }}
            >
                <div className="max-w-3xl mx-auto px-3 py-5 md:p-10">
                    {loading ? (
                        <>
                            <div className="flex flex-col items-center mb-12 space-y-3">
                                <div className="h-10 w-64 bg-[#C5A059]/10 rounded-lg animate-pulse"></div>
                                <div className="h-4 w-40 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
                            </div>
                            <BibleSkeleton />
                        </>
                    ) : (
                        <div className="text-center mb-6 select-none">
                            <h1 className="font-cinzel text-3xl md:text-4xl font-extrabold text-[#7F170F] dark:text-[#EBD49A] mb-2 leading-tight">
                                {book} <span className="text-[#1a0f0f] dark:text-white">{chapter}</span>
                            </h1>

                            {isGeneratingMeta ? (
                                <div className="flex flex-col items-center text-[#C5A059] animate-pulse mt-4">
                                    <Sparkles className="w-5 h-5 mb-2" />
                                    <p className="font-cinzel text-[10px] font-bold uppercase tracking-[0.3em]">Contextualizando...</p>
                                </div>
                            ) : metadata ? (
                                <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 relative group">
                                    <h2 className="font-cinzel text-xs md:text-sm font-bold text-[#C5A059] uppercase tracking-[0.3em] mb-2 flex items-center justify-center gap-2">
                                        {metadata.title}
                                        {isAdmin && (
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); generateMetadata(); }}
                                                className="text-gray-300 hover:text-[#8B0000] transition-colors p-1"
                                                title="Regerar Epígrafe (Admin)"
                                            >
                                                <RefreshCw className="w-3 h-3" />
                                            </button>
                                        )}
                                    </h2>
                                    <p className="font-cormorant text-xl text-gray-600 dark:text-gray-400 italic leading-relaxed px-4">
                                        "{metadata.subtitle}"
                                    </p>
                                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-6 opacity-60"></div>
                                </div>
                            ) : (
                                <div className="h-8 flex justify-center">
                                    {isAdmin && (
                                        <button onClick={generateMetadata} className="text-xs text-[#C5A059] underline hover:text-[#8B0000]">
                                            Gerar Epígrafe
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {errorMsg ? (
                        <div className="text-center py-20">
                            <WifiOff className="w-16 h-16 mx-auto mb-4 text-[#8B0000] opacity-50"/>
                            <p className="text-gray-500 mb-6 font-cormorant text-lg">{errorMsg}</p>
                            <div className="flex flex-col gap-3 max-w-xs mx-auto">
                                <button onClick={fetchChapter} className="bg-[#8B0000] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-red-900/20 flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                    <RefreshCw className="w-4 h-4"/> Tentar Novamente
                                </button>
                                <button onClick={clearCacheAndRetry} className="text-red-500 px-4 py-2 rounded flex items-center justify-center gap-2 text-xs hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                                    <Trash2 className="w-3 h-3"/> Forçar Download Online
                                </button>
                            </div>
                        </div>
                    ) : !loading && (
                        <div className="selection:bg-[#C5A059]/30 mb-6">
                            {/* RENDERIZAÇÃO OTIMIZADA DOS VERSÍCULOS */}
                            {mostrarDica && (
<div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#D9B66C]/70 pl-4 pr-2 py-3 shadow-lg" style={{ background: 'linear-gradient(135deg,#7F170F,#4A0C07)' }}>
  <span className="w-9 h-9 shrink-0 rounded-full border border-[#D9B66C] flex items-center justify-center text-[#EBD49A]"><BookOpen className="w-4 h-4" /></span>
  <span className="flex-1 font-cormorant italic text-[19px] font-semibold leading-tight text-[#FBF0D9]">Toque num versículo e descubra o que ele ensina</span>
  <button type="button" onClick={fecharDica} aria-label="Fechar dica" className="w-11 h-11 shrink-0 flex items-center justify-center text-[#D9B66C] active:scale-90"><X className="w-4 h-4" /></button>
</div>
)}
{renderedVerses}
                        </div>
                    )}

                    {/* Botões de Navegação Rodapé */}
                    {!loading && !errorMsg && (
                        <>
                            {!isRead && (
                                <button
                                    onClick={toggleRead}
                                    disabled={isLocked || isSavingProgress}
                                    className={`w-full max-w-md mx-auto min-h-[52px] rounded-full font-cinzel font-extrabold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform ${isLocked ? 'bg-gray-200 dark:bg-[#1F1C1B] text-gray-500' : 'bg-[#7F170F] text-white'}`}
                                >
                                    {isSavingProgress ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                                    {isLocked ? `Aguarde ${readingTimer}s` : 'Concluir Leitura'}
                                </button>
                            )}
                            {/* Novo Botão de Estudo EBD Panorama */}
                            <div className="mt-3 flex justify-center">
                                <button 
                                    onClick={() => onNavigate && onNavigate('panorama', { book, chapter })}
                                    className="w-full max-w-md px-6 py-4 rounded-2xl bg-gradient-to-r from-[#1a0f0f] to-[#2a1f1f] dark:from-[#2a1f1f] dark:to-[#3a2f2f] border border-[#C5A059]/40 text-[#C5A059] font-cinzel font-bold text-sm hover:bg-[#C5A059]/10 flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg"
                                >
                                    <BookOpen className="w-5 h-5" />
                                    Estudar este Capítulo no Panorama
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className={`fixed bottom-0 inset-x-0 z-20 border-t border-[#C5A059]/30 bg-white dark:bg-[#181616] pb-[env(safe-area-inset-bottom)] transition-transform duration-200 ${hideBar && !isPlaying ? 'translate-y-full' : ''}`}>
                <div className="max-w-md mx-auto h-[60px] flex items-center justify-center gap-6">
                    <button onClick={handlePrev} aria-label="Capítulo anterior" className="h-12 px-3 flex items-center gap-1 text-xs font-bold text-[#8B6A1F] dark:text-[#D9B66C] active:scale-95"><ChevronLeft className="w-5 h-5" /> Anterior</button>
                    <button onClick={togglePlay} aria-label={isPlaying ? 'Pausar' : 'Ouvir'} className="w-12 h-12 rounded-full flex items-center justify-center text-[#2A1204] active:scale-95" style={{ background: 'linear-gradient(135deg,#EBD49A,#C29B52)' }}>
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button onClick={handleNext} aria-label="Próximo capítulo" className="h-12 px-3 flex items-center gap-1 text-xs font-bold text-[#8B6A1F] dark:text-[#D9B66C] active:scale-95">Próximo <ChevronRight className="w-5 h-5" /></button>
                </div>
            </div>

            {/* Modal de Versículo com Ferramentas */}
            <VersePanel 
                isOpen={!!selectedVerse} 
                onClose={() => setSelectedVerse(null)} 
                verse={selectedVerse?.text || ''} 
                verseNumber={selectedVerse?.number || 0}
                book={book}
                chapter={chapter}
                isAdmin={isAdmin}
                onShowToast={onShowToast}
                userName={userProgress?.user_name}
                userProgress={userProgress}
                onProgressUpdate={onProgressUpdate}
                abrirAba={abrirAba}
            />
        </div>
    );
}
