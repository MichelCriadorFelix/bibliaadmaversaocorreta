import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Loader2, Sparkles, ChevronRight, History, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateContent } from '../../services/geminiService';
import { BIBLE_BOOKS } from '../../constants';

interface BibleSearchProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (view: string, params?: any) => void;
}

interface SearchResult {
    book: string;
    chapter: number;
    verse: number;
    text: string;
    relevance?: string;
}

const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\s.]/g, '');

// "joão 3 16", "Jo 3:16", "salmos 23" -> abre direto, sem buscar
const lerReferencia = (texto: string) => {
    const m = texto.trim().match(/^((?:[1-3]\s*)?\p{L}+(?: dos \p{L}+| de \p{L}+)?)\.?\s*(\d{1,3})(?:\s*[:.,\s]\s*(\d{1,3}))?$/u);
    if (!m) return null;
    const exato = (t: string) => t.toLowerCase().replace(/[\s.]/g, '');
    const livro = BIBLE_BOOKS.find(b => exato(b.name) === exato(m[1]) || exato(b.abbrev) === exato(m[1]))
        || BIBLE_BOOKS.find(b => semAcento(b.name) === semAcento(m[1]))
        || (semAcento(m[1]).length >= 3 ? BIBLE_BOOKS.find(b => semAcento(b.name).startsWith(semAcento(m[1]))) : undefined);
    const chapter = Number(m[2]);
    if (!livro || chapter < 1 || chapter > livro.chapters) return null;
    return { book: livro.name, chapter, verse: m[3] ? Number(m[3]) : undefined };
};

export default function BibleSearch({ isOpen, onClose, onNavigate }: BibleSearchProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState<string[]>([]);
    const searchCache = useRef<Record<string, SearchResult[]>>({});

    useEffect(() => {
        try {
            const saved = localStorage.getItem('adma_search_cache');
            if (saved) searchCache.current = JSON.parse(saved);
        } catch (e) {}
    }, []);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            const savedHistory = localStorage.getItem('adma_search_history');
            if (savedHistory) setHistory(JSON.parse(savedHistory));
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    const [total, setTotal] = useState(0);
    const [tema, setTema] = useState('');
    const [porIA, setPorIA] = useState(false);
    const [buscado, setBuscado] = useState('');
    const pedido = useRef(0);
    const referencia = lerReferencia(query);

    const guardarHistorico = (texto: string) => setHistory(anterior => {
        const novo = [texto, ...anterior.filter(h => h !== texto)].slice(0, 5);
        localStorage.setItem('adma_search_history', JSON.stringify(novo));
        return novo;
    });

    // Busca por palavras: direto no texto da Bíblia, sem IA
    const handleSearch = async (searchQuery: string = query) => {
        const texto = searchQuery.trim();
        if (texto.length < 2 || lerReferencia(texto)) return;
        const meu = ++pedido.current;
        setLoading(true);
        setPorIA(false);
        try {
            const r = await fetch(`/api/busca?q=${encodeURIComponent(texto.toLowerCase())}`);
            if (!r.ok) throw new Error('busca');
            const dados = await r.json();
            if (meu !== pedido.current) return;
            setResults(dados.itens.map((v: any) => ({ book: BIBLE_BOOKS.find(b => b.abbrev === v.sigla)?.name || v.sigla, chapter: v.capitulo, verse: v.versiculo, text: v.texto })));
            setTotal(dados.total);
            setTema(dados.tema || '');
            setBuscado(texto);
        } catch (error) {
            console.error("Search Error:", error);
            if (meu === pedido.current) { setResults([]); setTotal(0); setBuscado(texto); }
        } finally {
            if (meu === pedido.current) setLoading(false);
        }
    };

    // Procura sozinho enquanto a pessoa escreve
    useEffect(() => {
        if (!isOpen) return;
        if (query.trim().length < 3 || referencia) { pedido.current++; setResults([]); setBuscado(''); setLoading(false); return; }
        const t = setTimeout(() => handleSearch(query), 350);
        return () => clearTimeout(t);
    }, [query, isOpen]);

    // Deixa a Bíblia carregada no servidor assim que a janela abre
    useEffect(() => { if (isOpen) fetch('/api/busca').catch(() => {}); }, [isOpen]);

    // Busca por assunto (ex.: "ansiedade"), só quando a pessoa pede
    const buscarComIA = async () => {
        const searchQuery = query.trim();
        const cleanQuery = searchQuery.toLowerCase();
        if (cleanQuery.length < 2) return;
        const meu = ++pedido.current;
        setPorIA(true);
        setResults([]);
        setBuscado(searchQuery);
        guardarHistorico(searchQuery);
        if (searchCache.current[cleanQuery]) {
            setResults(searchCache.current[cleanQuery]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setResults([]);
        
        // A IA só indica as referências (resposta curta = rápida); o texto vem da Bíblia do app
        const prompt = `
            Assunto pesquisado na Bíblia: "${searchQuery}"
            Indique os 8 versículos mais relevantes. Não escreva o texto dos versículos.
            Use nomes exatos de livros: ${BIBLE_BOOKS.map(b => b.name).join(', ')}.
            "relevance": no máximo 6 palavras.
        `;

        try {
            const schema = {
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        book: { type: 'string' },
                        chapter: { type: 'number' },
                        verse: { type: 'number' },
                        relevance: { type: 'string' }
                    },
                    required: ['book', 'chapter', 'verse', 'relevance']
                }
            };

            const response = await generateContent(prompt, schema, false, 'assistente_chat');
            if (meu !== pedido.current) return;
            if (!Array.isArray(response)) throw new Error('resposta inválida');
            const sugeridos = response
                .map((r: any) => ({ ...r, sigla: BIBLE_BOOKS.find(b => semAcento(b.name) === semAcento(String(r.book)) && b.name === r.book)?.abbrev || BIBLE_BOOKS.find(b => semAcento(b.name) === semAcento(String(r.book)))?.abbrev }))
                .filter((r: any) => r.sigla);
            const consulta = await fetch(`/api/busca?refs=${encodeURIComponent(sugeridos.map((r: any) => `${r.sigla}.${r.chapter}.${r.verse}`).join(','))}`);
            if (!consulta.ok) throw new Error('busca');
            const { itens } = await consulta.json();
            if (meu !== pedido.current) return;
            const completos = itens.map((v: any) => {
                const s = sugeridos.find((r: any) => r.sigla === v.sigla && r.chapter === v.capitulo && r.verse === v.versiculo);
                return { book: s.book, chapter: v.capitulo, verse: v.versiculo, text: v.texto, relevance: s.relevance };
            });
            setResults(completos);
            setTotal(completos.length);
            if (completos.length) {
                searchCache.current[cleanQuery] = completos;
                localStorage.setItem('adma_search_cache', JSON.stringify(searchCache.current));
            }
        } catch (error) {
            console.error("Search Error:", error);
            if (meu === pedido.current) setPorIA(false); // deixa o botão para tentar de novo
        } finally {
            setLoading(false);
        }
    };

    const handleResultClick = (res: SearchResult) => {
        guardarHistorico(query.trim());
        onNavigate('reader', { book: res.book, chapter: res.chapter, verse: res.verse });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[calc(env(safe-area-inset-top,0px)+1.5rem)] px-4 pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)] overflow-y-auto">
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
                onClick={onClose} 
            />
            
            <motion.div 
                initial={{ scale: 0.9, y: 20, opacity: 0 }} 
                animate={{ scale: 1, y: 0, opacity: 1 }} 
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="bg-[#FDFBF7] dark:bg-[#1A1A1A] w-full max-w-2xl rounded-[32px] shadow-2xl border border-[#C5A059]/30 overflow-hidden relative z-10"
            >
                {/* Botão de Fechar Superior */}
                <button 
                    onClick={onClose}
                    className="absolute top-2 right-2 z-20 p-2 rounded-full bg-black/5 dark:bg-white/5 text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-all active:scale-90"
                    title="Fechar Janela"
                >
                    <X className="w-4 h-4" />
                </button>

                {/* Header / Input */}
                <div className="p-6 border-b border-gray-200 dark:border-white/10">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C5A059]" />
                        <input 
                            ref={inputRef}
                            type="text" 
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Palavra, trecho ou referência"
                            className="w-full bg-gray-100 dark:bg-black/40 border-2 border-transparent focus:border-[#C5A059]/50 rounded-2xl py-4 pl-12 pr-12 text-lg font-medium outline-none transition-all dark:text-white"
                        />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                            {query && (
                                <button 
                                    onClick={() => setQuery('')}
                                    className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full transition-colors"
                                    title="Limpar"
                                >
                                    <X className="w-4 h-4 text-gray-400" />
                                </button>
                            )}
                            
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
                    {referencia ? (
                        <button
                            type="button"
                            onClick={() => { guardarHistorico(query.trim()); onNavigate('reader', referencia); onClose(); }}
                            className="w-full min-h-[64px] rounded-2xl flex items-center justify-center gap-3 font-bold text-lg bg-gradient-to-br from-[#EBD49A] to-[#C29B52] text-[#2A1204]"
                        >
                            <BookOpen className="w-6 h-6" />Abrir {referencia.book} {referencia.chapter}{referencia.verse ? `:${referencia.verse}` : ''}
                        </button>
                    ) : loading && results.length === 0 ? (
                        <div className="py-20 flex flex-col items-center justify-center space-y-4">
                            <Loader2 className="w-10 h-10 text-[#C5A059] animate-spin" />
                            <p className="font-cinzel text-sm text-[#C5A059] animate-pulse">Procurando...</p>
                        </div>
                    ) : results.length > 0 ? (
                        <div className="space-y-3">
                            <p className="px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <Sparkles className="w-3 h-3 text-[#C5A059]" /> {porIA ? 'Sugestões da IA' : tema ? `Sobre ${tema.toLowerCase()}` : total > results.length ? `${total} versículos · mostrando ${results.length}` : `${total} ${total === 1 ? 'versículo' : 'versículos'}`}
                            </p>
                            {results.map((res, idx) => (
                                <motion.button
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: Math.min(idx, 6) * 0.03 }}
                                    onClick={() => handleResultClick(res)}
                                    className="w-full text-left p-5 rounded-2xl bg-white dark:bg-black/20 border border-gray-100 dark:border-white/5 hover:border-[#C5A059]/50 transition-all group"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-cinzel font-bold text-[#8B0000] dark:text-[#ff6b6b] text-sm">
                                            {res.book} {res.chapter}:{res.verse}
                                        </span>
                                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#C5A059] transition-colors" />
                                    </div>
                                    <p className="font-cormorant text-lg leading-relaxed text-gray-800 dark:text-gray-200 mb-2">
                                        "{res.text}"
                                    </p>
                                    {res.relevance && <div className="flex items-center gap-2 text-[10px] text-[#C5A059] font-bold uppercase tracking-tighter opacity-70">
                                        <Hash className="w-3 h-3" /> {res.relevance}
                                    </div>}
                                </motion.button>
                            ))}
                        </div>
                    ) : query.length === 0 ? (
                        <div className="py-10">
                            {history.length > 0 && (
                                <div className="mb-8">
                                    <p className="px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <History className="w-3 h-3" /> Pesquisas Recentes
                                    </p>
                                    <div className="flex flex-wrap gap-2 px-2">
                                        {history.map((h, i) => (
                                            <button 
                                                key={i} 
                                                onClick={() => { setQuery(h); handleSearch(h); }}
                                                className="px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 text-sm text-gray-600 dark:text-gray-300 hover:bg-[#C5A059]/10 hover:text-[#C5A059] transition-all border border-transparent hover:border-[#C5A059]/30"
                                            >
                                                {h}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            <div className="text-center space-y-4 px-10">
                                <div className="w-16 h-16 bg-[#C5A059]/10 rounded-full flex items-center justify-center mx-auto">
                                    <BookOpen className="w-8 h-8 text-[#C5A059]" />
                                </div>
                                <h4 className="font-cinzel font-bold text-gray-400">O que você deseja buscar hoje?</h4>
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    Experimente pesquisar por temas como <span className="text-[#C5A059]">"Fé"</span>, <span className="text-[#C5A059]">"Esperança"</span> ou trechos como <span className="text-[#C5A059]">"O Senhor é meu pastor"</span>.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="py-20 text-center">
                            <p className="text-gray-500 font-cinzel">{buscado ? 'Nenhum versículo com essas palavras' : 'Continue escrevendo...'}</p>
                        </div>
                    )}
                    {!referencia && !porIA && buscado && !loading && (
                        <button type="button" onClick={buscarComIA} className="mt-4 w-full min-h-[52px] rounded-2xl border border-[#C5A059]/60 text-[#8C7037] dark:text-[#D9B66C] font-bold flex items-center justify-center gap-2">
                            <Sparkles className="w-5 h-5" />Buscar por assunto com IA
                        </button>
                    )}
                </div>

                {/* Footer Tip */}
                <div className="p-4 bg-gray-50 dark:bg-black/40 border-t border-gray-200 dark:border-white/10 flex justify-between items-center">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
                        Busca na Bíblia
                    </p>
                    <button 
                        onClick={onClose}
                        className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                        <X className="w-3 h-3" /> Fechar
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
