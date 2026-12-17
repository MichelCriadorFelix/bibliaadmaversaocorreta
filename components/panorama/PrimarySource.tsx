import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, X, Loader2, AlertCircle, RefreshCw, Copy, Check } from 'lucide-react';
import { db } from '../../services/database';
import { getAdminCheck } from '../../services/adminCheck';
import { fetchPrimarySourceText } from '../../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface PrimarySourceProps {
    source: string;
    reference: string;
    hiddenCommand?: string;
    isAdmin?: boolean;
    children: React.ReactNode;
}

export const PrimarySource: React.FC<PrimarySourceProps> = ({ source, reference, hiddenCommand, isAdmin, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [content, setContent] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [shiftX, setShiftX] = useState(0);
    const [localIsAdmin, setLocalIsAdmin] = useState(false);
    const [copied, setCopied] = useState(false);
    
    const popoverRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        let alive = true;
        const checkAdminFallback = async () => {
            try {
                const saved = localStorage.getItem('adma_user');
                if (saved) {
                    const u = JSON.parse(saved);
                    if (u?.user_email) {
                        // Uma única consulta por e-mail para TODAS as Pérolas da página (antes: uma por Pérola, ao mesmo tempo)
                        const isAdminPromise = getAdminCheck(u.user_email);
                        if (await isAdminPromise && alive) setLocalIsAdmin(true);
                    }
                }
            } catch (e) {
                console.error("Error verifying admin fallback in PrimarySource", e);
            }
        };
        checkAdminFallback();
        return () => { alive = false; };
    }, []);

    const finalIsAdmin = !!(isAdmin || localIsAdmin);

    const normalizeKey = (str: string) => 
        (str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]/g, '_')
            .replace(/_+/g, '_')
            .replace(/^_|_$/g, '');

    const sourceIdBase = `${normalizeKey(source)}_${normalizeKey(reference)}`;
    const hashCode = (s: string) => s.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0);
    const sourceId = hiddenCommand ? `${sourceIdBase}_${Math.abs(hashCode(hiddenCommand))}` : sourceIdBase;

    const fetchSource = async (forceRegenerate = false) => {
        setIsLoading(true);
        setError(null);
        try {
            if (!forceRegenerate) {
                // 1. Tentar buscar no banco de dados / cache local (Universal via Supabase / IndexedDB)
                try {
                    const existing = await db.entities.PrimarySources.get(sourceId);
                    if (existing && existing.text) {
                        const trimmed = existing.text.trim();
                        // Validação de qualidade: descarta cache corrompido, incompleto (< 50 caracteres),
                        // sem tradução em português, ou despejos antigos gigantes (> 1300 caracteres)
                        // que traduziam o fólio inteiro em vez do recorte cirúrgico da Pérola.
                        const hasLatinLetters = /[a-zA-ZÀ-ÿ]/.test(trimmed);
                        const isTooShort = trimmed.length < 50;
                        const isOversizedDump = trimmed.length > 1300;
                        if (hasLatinLetters && !isTooShort && !isOversizedDump) {
                            setContent(existing.text);
                            setIsLoading(false);
                            return;
                        }
                    }
                } catch (cacheErr) {
                    console.warn('[PrimarySource] Falha ao ler cache, prosseguindo com IA:', cacheErr);
                }
            }

            // 2. Se não existir ou forçar a regeneração, buscar via serviço resiliente do Gemini
            const text = await fetchPrimarySourceText(source, reference, hiddenCommand);
            
            if (text && text.trim().length > 0) {
                setContent(text);
                // 3. Salvar no banco para que se torne "Universal"
                try {
                    await db.entities.PrimarySources.save({
                        id: sourceId,
                        source,
                        reference,
                        text,
                        timestamp: Date.now()
                    });
                } catch (saveErr) {
                    console.warn('[PrimarySource] Erro ao persistir no cache universal:', saveErr);
                }
            } else {
                throw new Error('Texto não encontrado');
            }
        } catch (err: any) {
            console.error('Error fetching primary source:', err);
            setError('Não foi possível carregar o texto original desta fonte no momento.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen && !content && !isLoading) {
            fetchSource();
        }
    }, [isOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node) &&
                buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    // Calculate shift to prevent overflow
    useEffect(() => {
        if (isOpen && buttonRef.current && popoverRef.current) {
            const buttonRect = buttonRef.current.getBoundingClientRect();
            const popoverWidth = popoverRef.current.offsetWidth;
            const viewportWidth = window.innerWidth;

            const defaultCenter = buttonRect.left + buttonRect.width / 2;
            const leftEdge = defaultCenter - popoverWidth / 2;
            const rightEdge = defaultCenter + popoverWidth / 2;

            let shift = 0;
            if (leftEdge < 16) {
                shift = 16 - leftEdge;
            } else if (rightEdge > viewportWidth - 16) {
                shift = (viewportWidth - 16) - rightEdge;
            }
            setShiftX(shift);
        } else {
            setShiftX(0);
        }
    }, [isOpen, content, isLoading, error]);

    return (
        <span className="relative inline-block">
            <button 
                ref={buttonRef}
                onClick={() => setIsOpen(true)}
                className="text-[#D4AF37] dark:text-[#FFD700] font-bold border-b-2 border-dotted border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors rounded px-1 italic cursor-pointer"
                title={`Ver texto de ${source}`}
            >
                {children}
            </button>

            {isOpen && (
                <div 
                    ref={popoverRef}
                    className="absolute z-50 bottom-full left-1/2 mb-2 w-72 md:w-96 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-[#D4AF37]/30 p-4 animate-in fade-in slide-in-from-bottom-2"
                    style={{ transform: `translateX(calc(-50% + ${shiftX}px))` }}
                >
                    <div className="flex justify-between items-start mb-3 border-b border-gray-100 dark:border-gray-800 pb-2">
                        <div className="flex items-center gap-2 text-[#D4AF37] font-cinzel font-bold">
                            <BookOpen className="w-4 h-4" />
                            <span className="text-xs uppercase tracking-wider">Fonte Primária</span>
                            <button 
                                onClick={() => fetchSource(true)}
                                disabled={isLoading}
                                title="Regerar Fonte Primária (Ignorar Cache)"
                                className="ml-1.5 text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#FFD700] transition-colors disabled:opacity-50 cursor-pointer p-0.5 rounded"
                            >
                                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#D4AF37]' : ''}`} />
                            </button>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    
                    <div className="max-h-80 overflow-y-auto no-scrollbar">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-8 gap-3">
                                <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
                                <div className="text-xs text-gray-500 font-inter animate-pulse">Buscando texto original...</div>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center py-4 gap-3 text-center">
                                <AlertCircle className="w-6 h-6 text-red-500" />
                                <div className="text-sm text-gray-600 dark:text-gray-400 font-inter italic">{error}</div>
                                <button 
                                    onClick={() => fetchSource(true)}
                                    disabled={isLoading}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#D4AF37] dark:text-[#FFD700] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-lg transition-colors cursor-pointer"
                                >
                                    <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                                    Tentar novamente
                                </button>
                            </div>
                        ) : (
                            <div className="prose prose-sm dark:prose-invert max-w-none font-inter text-gray-800 dark:text-gray-200 leading-relaxed">
                                <ReactMarkdown>{content || ''}</ReactMarkdown>
                                <div className="mt-4 pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[11px] text-gray-400 italic">
                                    <button 
                                        onClick={() => {
                                            if (content) {
                                                navigator.clipboard.writeText(`${source} - ${reference}\n\n${content}`);
                                                setCopied(true);
                                                setTimeout(() => setCopied(false), 2000);
                                            }
                                        }}
                                        className="not-italic inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#B89628] font-medium transition-colors cursor-pointer"
                                        title="Copiar texto da fonte"
                                    >
                                        {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                                        <span>{copied ? 'Copiado!' : 'Copiar citação'}</span>
                                    </button>
                                    <span>Tradução e Contexto por Prof. Michel Felix (IA)</span>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* Seta do balão */}
                    <div 
                        className="absolute top-full left-1/2 -mt-[1px] border-8 border-transparent border-t-white dark:border-t-gray-900"
                        style={{ transform: `translateX(calc(-50% - ${shiftX}px))` }}
                    ></div>
                </div>
            )}
        </span>
    );
};
