import { TileArt } from './TileArt';
import { PremiumNavigator } from '../bible/PremiumNavigator';
import React, { useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronDown, GraduationCap, Lock, BookOpen, ChevronRight, Volume2, 
  Sparkles, Loader2, Book, Trash2, Edit, Save, X, CheckCircle, 
  Pause, Play, Settings, FastForward, Info, FileText, Languages, 
  History, Clock, AlertTriangle, Search, BookMarked, Quote, Plus, 
  ShieldCheck, ArrowUpCircle, BookText, Bookmark, PenTool, Layout, 
  Layers, Zap, HelpCircle, MessageSquare, ClipboardCheck, ScrollText,
  Library, Map, Compass, Gem, Anchor, History as HistoryIcon, SearchCode,
  ShieldAlert, BookCheck, FileSearch, Pen, RefreshCw, Milestone, 
  Binary, Database, Cpu, Microscope, Ruler, ClipboardList, PenLine,
  Activity, Gauge, FileDigit, AlignLeft, Scale, Terminal, Layers2, ShieldHalf,
  ChevronUp, Maximize2, Minimize2, MousePointer2, Smartphone, Monitor,
  Eye, EyeOff, Check, AlertCircle, Info as InfoIcon, Target, Cpu as CpuIcon,
  HardDrive, Database as DbIcon, Shield, Server, Box, Layers as LayersIcon,
  BookCopy, FilePlus, Share2, Clipboard, Navigation, SearchX, Globe, 
  FileCheck, ShieldIcon, UserCheck, MessageCircle, Heart, ZapOff,
  Cloud, CloudLightning, DatabaseZap, TerminalSquare, LayoutDashboard,
  Columns, Rows, Grid, List as ListIcon, Type, AlignCenter, AlignRight,
  Maximize, Minimize, VolumeX, Ghost, Coffee, BookHeart, BookmarkPlus,
  Compass as CompassIcon, Fingerprint, Key, ShieldQuestion, UserPlus,
  Settings2, Wrench, Briefcase, Award, Medal, Zap as Lightning,
  Code, Command, Terminal as Console, TerminalSquare as TerminalIcon,
  GitBranch, GitCommit, GitMerge, GitPullRequest, GitCompare,
  HardDrive as Disk, Cpu as Processor, Database as DataCenter,
  Server as CloudServer, Box as Package, Layers as Stack,
  Shield as Security, FileSearch as Audit, ClipboardCheck as Quality,
  Zap as Performance, History as Versioning, Globe as Global,
  Languages as Localization, UserCheck as Auth, Lock as Encryption,
  SearchCode as Debug, Rocket, Stars, Sun, Moon, CloudSun,
  LayoutTemplate, Sidebar, AppWindow, PanelTop, PanelRight,
  PanelBottom, PanelLeft, Columns3, Rows3, Grid3X3, StretchHorizontal,
  StretchVertical, Maximize as Fit, Minimize as Shrink, Move,
  Hand, Pointer, Mouse, Laptop, Tablet, Watch, Tv, Command as CmdIcon,
  Brain, FolderOpen, File, ArrowLeft, Star, ArrowUp, ArrowDown,
  Folder, FolderPlus, Unlock, Wand2, Video, Church
} from 'lucide-react';
import { PRACA_GIL_ATIVA, BIBLE_BOOKS, generateChapterKey, canUserReleaseSedeQuiz } from '../../constants';
import { UserProgress, ThematicTheme, ThematicLesson, BibleBook } from '../../types';
import { db } from '../../services/database';
import { lerAula, useAulaEbd } from './aulaEbd';
import { motion, AnimatePresence } from 'framer-motion';
import QuizRunner from './QuizRunner';
import { usePanoramaView } from '../../hooks/usePanoramaView';
import { useUserProgress } from '../../hooks/useUserProgress';
import { EbdContentRenderer } from './EbdContentRenderer';
import { PanoramaAdminPanel } from './PanoramaAdminPanel';
import { ThematicManager } from './ThematicManager';
import { BibleReference } from './BibleReference';
import { GlossaryTerm } from './GlossaryTerm';
import { PrimarySource } from './PrimarySource';
import { presenceService } from '../../services/presenceService';
import { NEURAL_TTS_VOICE_VALUE } from '../../utils/speechEngine';

interface PanoramaProps {
    isAdmin: boolean;
    onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
    onBack: () => void;
    onNavigate: (view: string, params?: any) => void;
    userProgress: UserProgress | null;
    userEmail?: string | null;
    onProgressUpdate: (updated: UserProgress) => void;
    initialBook?: string;
    initialChapter?: number;
}

const removeAccents = (str: string) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const getBookVariations = (b: BibleBook) => {
    const vars = new Set<string>();
    
    const addVar = (v: string) => {
        vars.add(v);
        vars.add(removeAccents(v));
    };

    addVar(b.name);
    addVar(b.abbrev);
    
    if (b.name === "Gênesis") addVar("Gn");
    if (b.name === "Êxodo") addVar("Êx");
    if (b.name === "Levítico") addVar("Lv");
    if (b.name === "Números") addVar("Nm");
    if (b.name === "Deuteronômio") addVar("Dt");
    if (b.name === "Josué") addVar("Jos");
    if (b.name === "Juízes") { addVar("Jz"); addVar("Juí"); }
    if (b.name === "Rute") addVar("Rt");
    if (b.name === "Esdras") addVar("Ed");
    if (b.name === "Neemias") { addVar("Ne"); addVar("Neem"); }
    if (b.name === "Ester") { addVar("Et"); addVar("Est"); }
    if (b.name === "Judas") addVar("Jd");
    if (b.name === "Filemom") { addVar("Fm"); addVar("Flm"); }
    if (b.name === "Obadias") addVar("Ob");
    if (b.name === "Efésios") { addVar("Ef"); addVar("Efes"); }
    if (b.name === "Filipenses") { addVar("Fp"); addVar("Fil"); }
    if (b.name === "Colossenses") { addVar("Cl"); addVar("Col"); }
    if (b.name === "Hebreus") { addVar("Hb"); addVar("Heb"); }
    if (b.name === "Tiago") { addVar("Tg"); addVar("Tia"); }
    if (b.name === "Apocalipse") { addVar("Ap"); addVar("Apoc"); }
    if (b.name === "Atos") addVar("At");
    if (b.name === "Mateus") { addVar("Mt"); addVar("Mat"); }
    if (b.name === "Marcos") { addVar("Mc"); addVar("Marc"); }
    if (b.name === "Lucas") { addVar("Lc"); addVar("Luc"); }
    if (b.name === "João") addVar("Jo");
    if (b.name === "Romanos") { addVar("Rm"); addVar("Rom"); }
    if (b.name === "Gálatas") { addVar("Gl"); addVar("Gal"); }
    if (b.name === "Tito") addVar("Tt");
    if (b.name === "Salmos") { addVar("Sl"); addVar("Sal"); addVar("Salmo"); }
    if (b.name === "Provérbios") { addVar("Pv"); addVar("Prov"); }
    if (b.name === "Eclesiastes") { addVar("Ec"); addVar("Ecl"); }
    if (b.name === "Cantares") { addVar("Ct"); addVar("Cant"); }
    if (b.name === "Isaías") { addVar("Is"); addVar("Isaias"); }
    if (b.name === "Jeremias") { addVar("Jr"); addVar("Jer"); }
    if (b.name === "Lamentações") { addVar("Lm"); addVar("Lam"); }
    if (b.name === "Ezequiel") { addVar("Ez"); addVar("Ezeq"); }
    if (b.name === "Daniel") { addVar("Dn"); addVar("Dan"); }
    if (b.name === "Oséias") addVar("Os");
    if (b.name === "Joel") addVar("Jl");
    if (b.name === "Amós") addVar("Am");
    if (b.name === "Jonas") addVar("Jn");
    if (b.name === "Miquéias") { addVar("Mq"); addVar("Miq"); }
    if (b.name === "Naum") addVar("Na");
    if (b.name === "Habacuque") { addVar("Hc"); addVar("Hab"); }
    if (b.name === "Sofonias") { addVar("Sf"); addVar("Sof"); }
    if (b.name === "Ageu") addVar("Ag");
    if (b.name === "Zacarias") { addVar("Zc"); addVar("Zac"); }
    if (b.name === "Malaquias") { addVar("Ml"); addVar("Mal"); }
    
    // Handle numbered books like "1 Samuel" or "1sm"
    const match = b.name.match(/^(\d)\s+(.*)/);
    if (match) {
        const num = match[1];
        const name = match[2];
        const roman = num === '1' ? 'I' : num === '2' ? 'II' : 'III';
        
        addVar(`${num}${name}`);
        addVar(`${num} ${name}`);
        addVar(`${roman} ${name}`);
        addVar(`${roman}${name}`);
        
        // Abbreviations with numbers
        const abbrevName = b.abbrev.replace(/^\d/, '');
        addVar(`${num} ${abbrevName}`);
        addVar(`${num}${abbrevName}`);
        addVar(`${roman} ${abbrevName}`);
        addVar(`${roman}${abbrevName}`);
    }
    return Array.from(vars);
};

const bookNamesPattern = BIBLE_BOOKS.flatMap(getBookVariations)
    .sort((a, b) => b.length - a.length) // Sort by length descending to match longest first
    .map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');

const bibleRegex = new RegExp(`(^|[\\s\\(\\["',;]+)(${bookNamesPattern}\\.?)\\s+(\\d+)(?::\\s*(\\d+(?:\\s*-\\s*\\d+(?::\\d+)?)?(?:(?:[,;]|\\s+e)\\s*(?!(?:${bookNamesPattern})\\b)(?:\\d+:\\s*)?\\d+(?:\\s*-\\s*\\d+(?::\\d+)?)?)*))?`, 'gi');

const loadingStatusMessages = [
    "Iniciando Protocolo Magnum Opus One-Shot v116.0...",
    "Conectando ao Motor Central de Teologia (Backend)...",
    "Analizando contexto exegético do capítulo bíblico...",
    "Consultando manuscritos e linguagens originais...",
    "Fracionando exegese in porções microscópicas...",
    "Redigindo apostila exaustiva (Meta: Alta Densidade)...",
    "Injetando Pérolas de Ouro via API v116...",
    "Integrando Contexto Judaico, Talmud e Midrash...",
    "Analisando documentos históricos contemporâneos...",
    "Sistematizando moedas, pesos e medidas da época...",
    "Integrando Expansão Contextual junto aos versículos...",
    "Garantindo que Tipologia seja a selagem final...",
    "Sistematizando evidências arqueológicas contemporâneas...",
    "Validando Ortodoxia com Identidade Implícita...",
    "Formatando layout para leitura fluida e premium...",
    "Processando densidade teológica final...",
    "Iniciando Protocolo de Retenção (Geração One-Shot)...",
    "Quase lá! Realizando revisão acadêmica final...",
    "A IA está verificando a integridade das Pérolas...",
    "Exegese magistral em andamento. Não interrompa...",
    "Verificando obediência total ao prompt Michel Felix...",
    "Cruzando referências em Reis, Crônicas e Profetas...",
    "Consolidando as Pérolas de Ouro por versículos...",
    "Finalizando a seção de Arqueologia e Tipologia...",
    "Sincronizando com a base de dados suprema ADMA...",
    "Acelerando commit final de retenção acadêmica...",
    "Verificando integridade de todos os versículos...",
    "Garantindo que nenhum fragmento foi omitido...",
    "A IA está refinando a linguagem magistral...",
    "Preparando a aula completa para o Aluno ADMA...",
    "ATUALIZAÇÃO v116.0: Injetando rigor documental pericial...",
    "ATUALIZAÇÃO v116.0: Sincronizando fontes (Josefo/Talmud)...",
    "ATUALIZAÇÃO v116.0: Aplicando Design Imperial Gold..."
];

export default function PanoramaView({ isAdmin, onShowToast, onBack, onNavigate, userProgress, userEmail, onProgressUpdate, initialBook, initialChapter }: PanoramaProps) {
    const [aulaGuardada] = React.useState(lerAula);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [scrolled, setScrolled] = React.useState(false);
    const [isMobile, setIsMobile] = React.useState(false);
    const [showSettings, setShowSettings] = React.useState(false);
    const [showSelector, setShowSelector] = React.useState(false);
    const [soCapitulo, setSoCapitulo] = React.useState(false);

    const {
        book, setBook,
        chapter, setChapter,
        activeTab, setActiveTab,
        currentPage, setCurrentPage,
        pages, setPages,
        fontSize, setFontSize,
        isEditing, setIsEditing,
        editValue, setEditValue,
        isSaving, setIsSaving,
        adminPanelExpanded, setAdminPanelExpanded,
        showInstructions, setShowInstructions,
        customInstructions, setCustomInstructions,
        depthLevel, setDepthLevel,
        targetPages, setTargetPages,
        thinkingLevel, setThinkingLevel,
        generationTime, setGenerationTime,
        currentStatusIndex, setCurrentStatusIndex,
        stats,
        chapterFocusSuggestion, isLoadingFocusSuggestion, regenerateFocusSuggestion,
        chapterRelevanceWeight, setChapterRelevanceWeight,
        content, setContent,
        isGenerating, setIsGenerating,
        theologicalDensity, setTheologicalDensity,
        currentStatusMessage, setCurrentStatusMessage,
        validationPhase, setValidationPhase,
        validationLog, setValidationLog,
        thematicThemes, themeFolders, themeLessons,
        loadThemes, loadLessonsAndFolders, toggleStar, changeCover,
        isPlaying, voices, selectedVoice, setSelectedVoice, playbackRate, setPlaybackRate,
        currentGlobalIndex, globalSentences, togglePlay, stopAudio, seekAudio,
        activeQuiz, quizLoading,
        activeTheme, setActiveTheme,
        activeLesson, setActiveLesson,
        activeFolder, setActiveFolder,
        thematicViewMode, setThematicViewMode,
        newThemeTitle, setNewThemeTitle,
        newFolderTitle, setNewFolderTitle,
        newLessonTitle, setNewLessonTitle,
        handleSaveEdit, handleDelete, handleGenerateThematic, handleUpgrade,
        bookDownloadStatus, setBookDownloadStatus, isCheckingDownload, handleDownloadBook,
        loadQuiz, generateQuizFromContent,
        generateEbd, finalizeGeneration,
        addTheme, deleteTheme, addFolder, deleteFolder, addLesson, deleteLesson, renameLesson, moveLesson
    } = usePanoramaView({ 
        initialBook: initialBook || aulaGuardada.book, 
        initialChapter: initialChapter || aulaGuardada.chapter, 
        userProgress, 
        userEmail,
        onProgressUpdate, 
        onShowToast, 
        isAdmin 
    });

    const { aula, definirAula } = useAulaEbd(!initialBook, aulaGuardada, book, chapter, setBook, setChapter);
    const naAula = aula.book === book && aula.chapter === chapter;

    // Sincroniza estado interno com as props do histórico (botão voltar)
    useEffect(() => {
        if (initialBook && initialBook !== book) setBook(initialBook);
        if (initialChapter && initialChapter !== chapter) setChapter(initialChapter);
    }, [initialBook, initialChapter, book, chapter, setBook, setChapter]);

    const { 
        markEbdAsRead, 
        markThematicAsRead, 
        unlockTheme 
    } = useUserProgress({ userProgress, onProgressUpdate, onShowToast });

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 35);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        let interval: any;
        if (isGenerating) {
            interval = setInterval(() => {
                setGenerationTime(prev => prev + 1);
            }, 1000);
        } else {
            setGenerationTime(0);
        }
        return () => clearInterval(interval);
    }, [isGenerating, setGenerationTime]);

    useEffect(() => {
        stopAudio();
    }, [activeTab, stopAudio]);

    const studyKey = activeTab === 'thematic' && activeLesson 
        ? `thematic_${activeLesson.id}` 
        : generateChapterKey(book, chapter);
    const isRead = activeTab === 'thematic' 
        ? (activeLesson ? userProgress?.thematic_read?.includes(activeLesson.id!) : false)
        : userProgress?.ebd_read?.includes(studyKey);
    const hasAccess = activeTab === 'student' || activeTab === 'thematic' || isAdmin;

    const parseVerseOnly = (textSegment: string, prefixKey: string): React.ReactNode[] => {
        // Detecta menções a versículos do próprio capítulo atual:
        // Ex: (v. 8), (v. 9-10), (v. 9 a 11), (vv. 5 a 7), (vv. 1-7), (versículo 8), (versículos 5 a 7)
        const vRegex = /(?:(\()?\b(vv?\.|vers[íi]culos?)\s*(\d+(?:\s*(?:-|a|,)\s*\d+)*)(\))?)/gi;
        
        const nodes: React.ReactNode[] = [];
        let lastIdx = 0;
        let match;

        const currentBookName = book || 'Gênesis';
        const currentChapterNum = parseInt(String(chapter || '1'), 10) || 1;

        while ((match = vRegex.exec(textSegment)) !== null) {
            if (match.index > lastIdx) {
                nodes.push(textSegment.substring(lastIdx, match.index));
            }

            const fullMatch = match[0];
            const rawVerses = match[3] || '';
            const normalizedVerses = rawVerses.replace(/\s*a\s*/g, '-').replace(/\s+/g, '');

            nodes.push(
                <BibleReference
                    key={`${prefixKey}-vo-${match.index}`}
                    book={currentBookName}
                    chapter={currentChapterNum}
                    verses={normalizedVerses}
                    isAdmin={isAdmin || userProgress?.role === 'admin'}
                >
                    {fullMatch}
                </BibleReference>
            );

            lastIdx = match.index + fullMatch.length;
        }

        if (lastIdx < textSegment.length) {
            nodes.push(textSegment.substring(lastIdx));
        }

        return nodes.length > 0 ? nodes : [textSegment];
    };

    const parseBibleReferences = (text: string, keyPrefix: string) => {
        const parts = text.split(bibleRegex);
        if (parts.length === 1) return parseVerseOnly(text, keyPrefix);

        const result: React.ReactNode[] = [];
        for (let i = 0; i < parts.length; i += 5) {
            if (parts[i]) result.push(...parseVerseOnly(parts[i], `${keyPrefix}-seg-${i}`));
            if (i + 4 < parts.length) {
                const prefix = parts[i + 1];
                const bookRaw = parts[i + 2];
                const chapterOrVerse = parseInt(parts[i + 3]);
                let verses = parts[i + 4];
                
                // Resolve book name
                const cleanRaw = (bookRaw || '').toLowerCase().replace(/[\s\.]/g, "");
                const normalizedRaw = cleanRaw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                
                let bookData = BIBLE_BOOKS.find(b => {
                    const variations = getBookVariations(b);
                    return variations.some(v => {
                        const cleanV = (v || '').toLowerCase().replace(/[\s\.]/g, "");
                        const normV = cleanV.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                        return cleanV === cleanRaw || normV === normalizedRaw;
                    });
                });
                
                const resolvedBook = bookData ? bookData.name : bookRaw.replace(/\.$/, '');
                const isSingleChapter = ["Judas", "Filemom", "2 João", "3 João", "Obadias"].includes(resolvedBook);

                let currentChapter = chapterOrVerse;
                
                if (!verses) {
                    if (isSingleChapter) {
                        verses = chapterOrVerse.toString();
                        currentChapter = 1;
                    } else {
                        // Just a chapter reference, don't make it clickable
                        result.push(`${prefix}${bookRaw} ${chapterOrVerse}`);
                        continue;
                    }
                }

                result.push(prefix);
                const hadExplicitVerses = !!parts[i + 4];
                const items = verses.split(/([,;]|\s+e\s+)\s*/).map(x => x.trim()).filter(Boolean);
                let activeChapter = currentChapter;

                for (let idx = 0; idx < items.length; idx++) {
                    const item = items[idx];
                    if (item === ',' || item === ';') {
                        result.push(`${item} `);
                        continue;
                    }
                    if (item === 'e') {
                        result.push(' e ');
                        continue;
                    }

                    let c = activeChapter;
                    let ve = item;
                    // Somente trata como mudança de capítulo se a string tiver um ':' e não tiver um '-' ANTES do ':' (ex: "7:1" vs "8-7:38")
                    if (item.includes(':') && (!item.includes('-') || item.indexOf(':') < item.indexOf('-'))) {
                        const [chap, versePart] = item.split(':');
                        c = parseInt(chap.trim(), 10) || activeChapter;
                        ve = (versePart || '').trim();
                        activeChapter = c;
                    } else {
                        ve = item.trim();
                    }

                    let label = item;
                    if (idx === 0) {
                        if (hadExplicitVerses) {
                            label = item.includes(':') ? `${bookRaw} ${item}` : `${bookRaw} ${currentChapter}:${item}`;
                        } else {
                            label = `${bookRaw} ${item}`;
                        }
                    }

                    result.push(
                        <BibleReference key={`${keyPrefix}-${i}-${idx}`} book={resolvedBook} chapter={c} verses={ve} isAdmin={isAdmin || userProgress?.role === 'admin'}>
                            {label}
                        </BibleReference>
                    );
                }
            }
        }
        return result;
    };

    const parseHistoricalSources = (text: string, keyPrefix: string, fallbackContext?: string): React.ReactNode[] => {
        // Regex para detectar fontes históricas e rabínicas comuns e suas referências
        // Ex: Midrash Rabbah, Levítico Rabá 20:6, Talmud (Tratado Yoma 53a), Flávio Josefo, etc.
        const sourceRegex = /(Talmud|Mishn[áa]|Midrash(?:\s+[A-Z\u00C0-\u00FF][a-z\u00C0-\u00FF]+)?|(?:Gênesis|Êxodo|Levítico|Números|Deuteronômio|Bereshit|Shemot|Vayikra|Bamidbar|Devarim)\s+Rab[áa]|Targum(?:\s+[A-Z\u00C0-\u00FF][a-z\u00C0-\u00FF]+)?|Guemer[áa]|Gemara|Fl[áa]vio\s+Josefo|Josefo|Philo\s+de\s+Alexandria|Philo|Fil[oó]n\s+de\s+Alexandria|Eus[eé]bio\s+de\s+Cesareia|Eusebio|Pais\s+da\s+Igreja|Manuscritos\s+do\s+Mar\s+Morto|Septuaginta|Vulgata)(?:\s*([\(\[][^\]\)]+[\)\]]|,\s*[^,.\n]+(?:,\s*[^,.\n]+)*|\s+\d+:\d+))?/gi;
        
        const parts: React.ReactNode[] = [];
        let lastIndex = 0;
        let match;

        while ((match = sourceRegex.exec(text)) !== null) {
            // Adiciona o texto antes do match (processando referências bíblicas nele)
            if (match.index > lastIndex) {
                parts.push(...parseBibleReferences(text.substring(lastIndex, match.index), `${keyPrefix}-pre-${match.index}`));
            }

            const fullMatch = match[0];
            const sourceName = match[1];
            const reference = match[2] ? match[2].trim().replace(/^[,\s\(\[]+|[\)\]\s]+$/g, '') : '';
            const contextHint = (fallbackContext || text).replace(/\*\*/g, '').replace(/\{\{|\}\}|\[\[|\]\]/g, ' ').trim().slice(0, 280);

            // Cria o componente interativo para a fonte histórica passando o contexto da frase para recorte cirúrgico
            parts.push(
                <PrimarySource
                    key={`${keyPrefix}-ps-${match.index}`}
                    source={sourceName}
                    reference={reference}
                    hiddenCommand={contextHint ? `Foque especificamente no ponto citado nesta frase: "${contextHint}"` : undefined}
                    isAdmin={isAdmin || userProgress?.role === 'admin'}
                >
                    {fullMatch}
                </PrimarySource>
            );

            lastIndex = match.index + fullMatch.length;
        }

        // Adiciona o restante do texto
        if (lastIndex < text.length) {
            parts.push(...parseBibleReferences(text.substring(lastIndex), `${keyPrefix}-post`));
        }

        return parts;
    };

    const parseInline = (t: string): React.ReactNode => {
        const cleanContext = t.replace(/\*\*/g, '').replace(/\{\{.*?\|.*?(\|.*?)?\}\}/g, '').replace(/\[\[(.*?)\|.*?\]\]/g, '$1').trim().slice(0, 280);
        const parts = t.split(/(\{\{[\s\S]*?\|[\s\S]*?\}\}|\[\[[\s\S]*?\|[\s\S]*?\]\]|\*\*(?!\s)(?:\[\[[\s\S]*?\]\]|\{\{[\s\S]*?\}\}|[^*])+?(?<!\s)\*\*|\*(?!\s)(?:\[\[[\s\S]*?\]\]|\{\{[\s\S]*?\}\}|[^*])+?(?<!\s)\*)/g);
        return parts.map((part, i) => {
            if (!part) return null;
            
            if (part.startsWith('{{') && part.endsWith('}}') && part.includes('|')) {
                const inner = part.slice(2, -2);
                const refParts = inner.split('|');
                const source = refParts[0]?.replace(/\*+/g, '').trim() || '';
                const reference = refParts[1]?.replace(/\*+/g, '').trim() || '';
                const explicitCommand = refParts.slice(2).join('|').trim() || '';
                const hiddenCommand = explicitCommand
                    ? (cleanContext ? `${explicitCommand}. (Contexto da aula: "${cleanContext}")` : explicitCommand)
                    : (cleanContext ? `Foque especificamente no ponto citado nesta frase: "${cleanContext}"` : '');
                
                return (
                    <PrimarySource key={`ps-${i}`} source={source} reference={reference} hiddenCommand={hiddenCommand} isAdmin={isAdmin || userProgress?.role === 'admin'}>
                        {source}, {reference}
                    </PrimarySource>
                );
            }
            if (part.startsWith('[[') && part.endsWith(']]') && part.includes('|')) {
                const inner = part.slice(2, -2);
                const [term, ...explanationParts] = inner.split('|');
                const cleanTerm = term.replace(/^\*+|\*+$/g, '').trim();
                const explanation = explanationParts.join('|').replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').trim();
                return (
                    <GlossaryTerm key={`glossary-${i}`} term={cleanTerm} explanation={explanation}>
                        {cleanTerm}
                    </GlossaryTerm>
                );
            }
            if (part.startsWith('**') && part.endsWith('**')) {
                const inner = part.slice(2, -2);
                return <strong key={i} className="text-[#8B0000] dark:text-[#ff6b6b] font-extrabold">{parseInline(inner)}</strong>;
            }
            if (part.startsWith('*') && part.endsWith('*')) {
                return <em key={i} className="text-[#C5A059] italic font-semibold">{parseInline(part.slice(1, -1))}</em>;
            }
            return parseHistoricalSources(part, `text-${i}`, cleanContext);
        });
    };

    const handleThematicNavigate = async (mode: 'themes_list' | 'lessons_list' | 'lesson_content', theme?: ThematicTheme, lesson?: ThematicLesson) => {
        if (mode === 'lessons_list' && theme?.access_password && !isAdmin) {
            const savedPass = userProgress?.unlocked_themes?.[theme.id!];
            if (savedPass !== theme.access_password) {
                const inputPass = window.prompt("Esta série é protegida. Digite a senha de acesso:");
                if (inputPass !== theme.access_password) {
                    onShowToast("Senha incorreta. Acesso negado.", "error");
                    return;
                }
                unlockTheme(theme.id!, inputPass);
            }
        }

        setThematicViewMode(mode);
        if (theme) { 
            setActiveTheme(theme); 
            loadLessonsAndFolders(theme.id!); 
            setActiveFolder(null);
        } else if (mode === 'themes_list') {
            setActiveTheme(null);
        }
        if (lesson) setActiveLesson(lesson);
        if (mode !== 'lesson_content') {
            setActiveLesson(null);
            setIsEditing(false); 
            setPages([]); 
            setCurrentPage(0);
            window.scrollTo(0,0);
        }
    };

    const handleHeaderBack = () => {
        if (activeTab === 'thematic') {
            if (thematicViewMode === 'lesson_content') {
                handleThematicNavigate('lessons_list');
            } else if (thematicViewMode === 'lessons_list') {
                handleThematicNavigate('themes_list');
            } else {
                onBack();
            }
        } else {
            onBack();
        }
    };

    const currentBookData = BIBLE_BOOKS.find(b => 
        (b.name || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === 
        (book || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    );
    const totalChapters = currentBookData?.chapters || 150;
    const chaptersList = Array.from({ length: totalChapters }, (_, i) => i + 1);

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-dark-bg transition-colors duration-500 pb-32">
            <header className="sticky top-0 z-30 rounded-b-3xl text-white pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3 px-2 shadow-lg" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
                <div className="max-w-3xl mx-auto flex items-center gap-1">
                    <button onClick={handleHeaderBack} aria-label="Voltar" className="w-11 h-11 flex items-center justify-center rounded-full active:scale-90"><ChevronLeft /></button>
                    <h1 className="flex-1 font-cinzel font-extrabold text-xl text-[#EBD49A]">Panorama</h1>
                    <button onClick={() => setShowSettings(true)} aria-label="Configurações" className="w-11 h-11 flex items-center justify-center rounded-full active:scale-90"><Settings className="w-6 h-6" /></button>
                </div>
            </header>

            {showSettings && (
                <div className="fixed inset-0 z-50 flex items-end justify-center">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setShowSettings(false)} />
                    <div role="dialog" aria-label="Configurações" className="relative w-full max-w-xl max-h-[80vh] overflow-y-auto rounded-t-[28px] border-t-2 border-[#D9B66C] bg-white dark:bg-[#161414] p-4 pb-safe-area space-y-4">
                        <div className="flex items-center justify-between">
                            <strong className="font-cinzel text-xl text-[#7F170F] dark:text-[#EBD49A]">Configurações</strong>
                            <button onClick={() => setShowSettings(false)} aria-label="Fechar" className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-100 dark:bg-[#1F1C1B] dark:text-white"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="flex items-center gap-3 dark:text-white">
                            <span className="flex-1 font-bold text-sm">Tamanho da fonte</span>
                            <button aria-label="Diminuir" onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="w-12 h-12 rounded-full bg-gray-100 dark:bg-[#2B2726] text-xl font-bold">-</button>
                            <span className="w-14 text-center font-black">{fontSize}px</span>
                            <button aria-label="Aumentar" onClick={() => setFontSize(Math.min(40, fontSize + 2))} className="w-12 h-12 rounded-full bg-gray-100 dark:bg-[#2B2726] text-xl font-bold">+</button>
                        </div>
                        <label className="block font-bold text-sm dark:text-white">Voz do narrador
                            <select value={selectedVoice} onChange={(e) => setSelectedVoice(e.target.value)} className="mt-2 w-full bg-gray-50 dark:bg-[#1F1C1B] border border-gray-200 dark:border-[#33302F] rounded-[18px] px-4 py-3 text-sm font-normal">
                                <option value="">Padrão do Sistema (Instantâneo/Offline)</option>
                                <option value={NEURAL_TTS_VOICE_VALUE}>Voz Neural Gratuita (Português BR)</option>
                                {voices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                            </select>
                        </label>
                        <div className="dark:text-white">
                            <span className="font-bold text-sm">Velocidade</span>
                            <div className="flex gap-2 mt-2">
                                {[0.8, 1, 1.2, 1.5].map(rate => (
                                    <button key={rate} onClick={() => setPlaybackRate(rate)} className={`flex-1 h-11 rounded-2xl text-xs font-bold ${playbackRate === rate ? 'bg-[#7F170F] text-white' : 'bg-gray-100 dark:bg-[#2B2726]'}`}>{rate}x</button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <main className="max-w-3xl mx-auto px-3 sm:px-4 pt-3 space-y-3">
                {activeTab !== 'thematic' && (
                    <div className="w-full rounded-[22px] p-3 pr-2.5 flex flex-wrap items-center justify-end gap-2.5 bg-white dark:bg-[#1F1C1B] border-2 border-[#D9B66C]">
                        <span className="flex-1">
                            <span className="block text-xs font-semibold text-gray-500 dark:text-[#B4B0AE]">Você está em</span>
                            <strong className="block whitespace-nowrap font-cinzel font-extrabold text-xl text-gray-900 dark:text-white">{book} {chapter}</strong>
                        </span>
                        <span className="flex gap-2.5">
                            {[
                                { so: false, nome: 'Livro' },
                                { so: true, nome: 'Capítulo' },
                            ].map(({ so, nome }) => (
                                <button key={nome} type="button" aria-label={`Trocar ${nome.toLowerCase()}`} onClick={() => { setSoCapitulo(so); setShowSelector(true); }} className="trocar-livro shrink-0 min-h-[52px] px-3 rounded-2xl font-extrabold text-sm leading-tight text-[#2A1204] active:scale-95" style={{ background: 'linear-gradient(135deg,#F6E3A8,#C9A055)' }}>
                                    Trocar<br />{nome.toLowerCase()} ▾
                                </button>
                            ))}
                        </span>
                        <style>{`.trocar-livro{animation:trocarPulso 2s ease-in-out infinite}
@keyframes trocarPulso{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(233,196,106,.7)}50%{transform:scale(1.05);box-shadow:0 0 0 9px rgba(233,196,106,0)}}
body.perf-mode .trocar-livro{animation:none}@media (prefers-reduced-motion:reduce){.trocar-livro{animation:none}}`}</style>
                    </div>
                )}

                <nav className="grid grid-cols-2 gap-2">
                    {[
                        { id: 'student', label: 'EBD Panorama' },
                        ...(isAdmin ? [{ id: 'teacher', label: 'Guia do Mestre' }] : []),
                        { id: 'quiz', label: 'Quiz' },
                        { id: 'thematic', label: 'Estudos Temáticos' }
                    ].map((tab, i, all) => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} aria-pressed={activeTab === tab.id}
                            className={`relative h-[84px] rounded-[18px] overflow-hidden text-left active:scale-[0.97] transition-transform ${all.length % 2 && i === all.length - 1 ? 'col-span-2' : ''} ${activeTab === tab.id ? 'ring-[3px] ring-inset ring-[#F1D48A]' : ''}`}>
                            <TileArt id={tab.id} />
                            <span className="absolute left-3 right-2 bottom-2 font-cinzel font-extrabold text-[13px] text-white" style={{ textShadow: '0 1px 4px #000' }}>{tab.label}</span>
                        </button>
                    ))}
                </nav>

                {activeTab !== 'thematic' && (naAula ? (
                    <p className="text-center text-sm font-bold text-[#8B6A22] dark:text-[#D9B66C]">📌 Aula da EBD desta semana</p>
                ) : (
                    <button onClick={() => onNavigate('panorama', { ...aula })} className="w-full h-12 rounded-2xl border border-[#D9B66C] text-[#7F170F] dark:text-[#EBD49A] font-bold text-sm">
                        📌 Ir para a aula da EBD: {aula.book} {aula.chapter}
                    </button>
                ))}

                {isAdmin && activeTab !== 'thematic' && !naAula && (
                    <button
                        onClick={async () => {
                            if (!window.confirm(`Definir ${book} ${chapter} como a aula da EBD para todos?`)) return;
                            try { await definirAula({ book, chapter }); onShowToast('Aula da EBD atualizada!', 'success'); }
                            catch { onShowToast('Não consegui salvar. Tente de novo.', 'error'); }
                        }}
                        className="w-full h-12 rounded-2xl border border-dashed border-[#D9B66C] text-[#8B6A22] dark:text-[#D9B66C] font-bold text-sm"
                    >
                        Definir {book} {chapter} como aula da EBD (só admin)
                    </button>
                )}

                {isAdmin && activeTab !== 'thematic' && (
                    <button onClick={() => onNavigate('live_classroom', { book, chapter })} className="w-full h-12 rounded-2xl border border-[#9C4A41] text-white font-bold text-[13px] flex items-center justify-center gap-2.5 active:scale-[0.98]" style={{ background: 'linear-gradient(90deg,#7F170F,#2A0805)' }}>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A4F]" /> Sala de Aula Ao Vivo
                        <span className="bg-[#D9B66C] text-[#2A1204] text-[10px] px-1.5 py-0.5 rounded-md">BETA</span>
                    </button>
                )}

                <div className="contents"><PremiumNavigator isOpen={showSelector} onClose={() => setShowSelector(false)} currentBook={book} userProgress={userProgress} startBook={soCapitulo ? currentBookData?.name : null}
                    onSelect={(b: string, c: number) => onNavigate('panorama', { book: b, chapter: c })} /></div>

                {/* Painel Admin */}
                {(activeTab !== 'thematic' && activeTab !== 'quiz' || (activeTab === 'thematic' && thematicViewMode === 'lesson_content')) && (
                    <PanoramaAdminPanel 
                        isAdmin={isAdmin}
                        isGenerating={isGenerating}
                        theologicalDensity={theologicalDensity}
                        validationPhase={validationPhase}
                        validationLog={validationLog}
                        customInstructions={customInstructions}
                        setCustomInstructions={setCustomInstructions}
                        depthLevel={depthLevel}
                        setDepthLevel={setDepthLevel}
                        thinkingLevel={thinkingLevel}
                        setThinkingLevel={setThinkingLevel}
                        targetPages={targetPages}
                        setTargetPages={setTargetPages}
                        showInstructions={showInstructions}
                        setShowInstructions={setShowInstructions}
                        handleGenerate={activeTab === 'thematic' ? handleGenerateThematic : () => generateEbd(book, chapter, customInstructions, theologicalDensity, activeTab as 'student' | 'teacher', depthLevel, targetPages, thinkingLevel)}
                        handleUpgrade={handleUpgrade}
                        adminPanelExpanded={adminPanelExpanded}
                        setAdminPanelExpanded={setAdminPanelExpanded}
                        isEditing={isEditing}
                        setIsEditing={setIsEditing}
                        editValue={editValue}
                        setEditValue={setEditValue}
                        handleSaveEdit={handleSaveEdit}
                        handleDelete={handleDelete}
                        generationTime={generationTime}
                        currentStatusIndex={currentStatusIndex}
                        currentStatusMessage={currentStatusMessage}
                        loadingStatusMessages={loadingStatusMessages}
                        book={book}
                        chapter={chapter}
                        chapterFocusSuggestion={chapterFocusSuggestion}
                        isLoadingFocusSuggestion={isLoadingFocusSuggestion}
                        regenerateFocusSuggestion={regenerateFocusSuggestion}
                        chapterRelevanceWeight={chapterRelevanceWeight}
                        setChapterRelevanceWeight={setChapterRelevanceWeight}
                        activeTab={activeTab}
                        thematicLessonTitle={activeLesson?.title}
                        bookDownloadStatus={bookDownloadStatus}
                        isCheckingDownload={isCheckingDownload}
                        handleDownloadBook={handleDownloadBook}
                        onNavigate={onNavigate}
                    />
                )}

                {/* Conteúdo Principal */}
                <div className="relative">
                    {activeTab === 'thematic' && thematicViewMode !== 'lesson_content' ? (
                        <ThematicManager 
                            isAdmin={isAdmin}
                            themes={thematicThemes}
                            activeTheme={activeTheme}
                            folders={themeFolders}
                            lessons={themeLessons}
                            onNavigate={handleThematicNavigate}
                            onToggleStar={toggleStar}
                            onChangeCover={changeCover}
                            onDeleteTheme={deleteTheme}
                            onDeleteFolder={(id) => deleteFolder(activeTheme!.id!, id)}
                            onDeleteLesson={(id) => deleteLesson(activeTheme!.id!, id)}
                            onRenameLesson={(lesson) => renameLesson(activeTheme!.id!, lesson)}
                            onMoveLesson={(lesson, dir) => moveLesson(activeTheme!.id!, lesson, dir)}
                            onAddTheme={() => addTheme(newThemeTitle)}
                            onAddFolder={() => addFolder(activeTheme!.id!, newFolderTitle)}
                            onAddLesson={(fid) => addLesson(activeTheme!.id!, newLessonTitle, fid)}
                            newThemeTitle={newThemeTitle}
                            setNewThemeTitle={setNewThemeTitle}
                            newFolderTitle={newFolderTitle}
                            setNewFolderTitle={setNewFolderTitle}
                            newLessonTitle={newLessonTitle}
                            setNewLessonTitle={setNewLessonTitle}
                            userProgress={userProgress}
                        />
                    ) : activeTab === 'quiz' ? (
                        <div className="bg-white dark:bg-[#1F1C1B] rounded-[18px] p-4 sm:p-8 border border-gray-100 dark:border-[#33302F] min-h-[400px]">
                            {quizLoading ? (
                                <div className="flex flex-col items-center justify-center h-64">
                                    <Loader2 className="w-12 h-12 text-[#C5A059] animate-spin mb-4" />
                                    <p className="font-cinzel font-black text-gray-400 uppercase tracking-widest">Carregando Quiz...</p>
                                </div>
                            ) : activeQuiz ? (
                                <>
                                    {(isAdmin || canUserReleaseSedeQuiz(userProgress, userEmail)) && (() => {
                                        const canReleaseSedeOnly = !isAdmin && canUserReleaseSedeQuiz(userProgress, userEmail);
                                        const isReleasedForSede = Boolean(activeQuiz.unit_releases?.sede?.released_at || activeQuiz.released_at);
                                        const isReleasedForPracaGil = Boolean(activeQuiz.unit_releases?.praca_gil?.released_at);

                                        const handleReleaseQuiz = async (targetUnit: 'sede' | 'praca_gil' | 'both') => {
                                            if (!isAdmin && targetUnit !== 'sede') {
                                                onShowToast("Você tem permissão para liberar apenas para a ADMA Sede.", "error");
                                                return;
                                            }
                                            try {
                                                const now = new Date().toISOString();
                                                const currentReleases = activeQuiz.unit_releases || {};
                                                const updatedReleases: any = { ...currentReleases };

                                                if (targetUnit === 'sede' || targetUnit === 'both') {
                                                    updatedReleases.sede = {
                                                        is_visible: true,
                                                        released_at: now,
                                                        time_limit_minutes: activeQuiz.time_limit_minutes || 20
                                                    };
                                                }

                                                if (targetUnit === 'praca_gil' || targetUnit === 'both') {
                                                    updatedReleases.praca_gil = {
                                                        is_visible: true,
                                                        released_at: now,
                                                        time_limit_minutes: activeQuiz.time_limit_minutes || 20
                                                    };
                                                }

                                                await db.entities.Quizzes.update(activeQuiz.id!, {
                                                    is_visible: true,
                                                    released_at: targetUnit === 'praca_gil' ? (activeQuiz.released_at || undefined) : now,
                                                    unit_releases: updatedReleases
                                                });

                                                presenceService.broadcastQuizRelease({
                                                    chapterKey: activeQuiz.chapter_key || generateChapterKey(book, chapter),
                                                    targetUnit,
                                                    timestamp: Date.now()
                                                });

                                                const label = targetUnit === 'sede' ? 'ADMA Sede' : targetUnit === 'praca_gil' ? 'ADMA Praça Gil' : 'Todas as Unidades';
                                                onShowToast(`Quiz liberado em tempo real para ${label}!`, 'success');
                                                await loadQuiz(book, chapter, true);
                                            } catch (e) {
                                                console.error("Erro ao liberar quiz:", e);
                                                onShowToast("Erro ao liberar quiz.", "error");
                                            }
                                        };

                                        return (
                                            <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-[#C5A059]/40 flex flex-col gap-3">
                                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
                                                    <span className="font-cinzel font-bold text-xs text-[#8B0000] dark:text-[#C5A059] flex items-center gap-1.5">
                                                        <ShieldCheck className="w-4 h-4" /> {canReleaseSedeOnly ? 'Controle de Liberação — ADMA Sede' : (PRACA_GIL_ATIVA ? 'Controle de Liberação por Congregação' : 'Controle de Liberação')}
                                                    </span>
                                                    <div className="flex items-center gap-2 text-xs">
                                                        <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                                            isReleasedForSede ? 'bg-green-600/20 text-green-700 dark:text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border border-yellow-500/30'
                                                        }`}>
                                                            Sede: {isReleasedForSede ? 'Liberado' : 'Aguardando'}
                                                        </span>
                                                        {isAdmin && PRACA_GIL_ATIVA && (
                                                            <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                                                isReleasedForPracaGil ? 'bg-green-600/20 text-green-700 dark:text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border border-yellow-500/30'
                                                            }`}>
                                                                Praça Gil: {isReleasedForPracaGil ? 'Liberado' : 'Aguardando'}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap gap-2">
                                                    <button
                                                        onClick={() => handleReleaseQuiz('sede')}
                                                        className="flex-1 min-w-[140px] py-2.5 px-3 bg-blue-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-blue-700 transition-all shadow-sm"
                                                    >
                                                        <Unlock className="w-3.5 h-3.5" /> {PRACA_GIL_ATIVA ? 'Liberar para Sede' : 'Liberar Quiz'}
                                                    </button>
                                                    {isAdmin && (
                                                        <>
                                                            {PRACA_GIL_ATIVA && (<>
                                                            <button
                                                                onClick={() => handleReleaseQuiz('praca_gil')}
                                                                className="flex-1 min-w-[140px] py-2.5 px-3 bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition-all shadow-sm"
                                                            >
                                                                <Unlock className="w-3.5 h-3.5" /> Liberar para Praça Gil
                                                            </button>
                                                            <button
                                                                onClick={() => handleReleaseQuiz('both')}
                                                                className="flex-1 min-w-[140px] py-2.5 px-3 bg-[#8B0000] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#6b0000] transition-all shadow-sm"
                                                            >
                                                                <Globe className="w-3.5 h-3.5" /> Liberar para Ambas
                                                            </button>
                                                            </>)}
                                                            <button
                                                                onClick={async () => {
                                                                    const confirm = window.confirm("Deseja re-gerar este quiz? Isso irá apagar o quiz atual e gerar um novo baseado no Panorama.");
                                                                    if (confirm) {
                                                                        await db.entities.Quizzes.delete(activeQuiz.id!);
                                                                        await generateQuizFromContent();
                                                                        await loadQuiz(book, chapter);
                                                                    }
                                                                }}
                                                                className="py-2.5 px-3 bg-gray-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-gray-800 transition-all shadow-sm"
                                                                title="Regerar perguntas do quiz com IA"
                                                            >
                                                                <Wand2 className="w-3.5 h-3.5" /> Re-gerar IA
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })()}
                                    <QuizRunner 
                                        quiz={activeQuiz} 
                                        onShowToast={onShowToast}
                                        userProgress={userProgress}
                                        onProgressUpdate={onProgressUpdate}
                                    />
                                </>
                            ) : (
                                <div className="text-center py-20">
                                    <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-6 opacity-20" />
                                    {canUserReleaseSedeQuiz(userProgress, userEmail) && !isAdmin ? (
                                        <>
                                            <h3 className="font-cinzel font-black text-2xl text-amber-600 dark:text-[#C5A059] uppercase tracking-widest">
                                                Controle de Quiz — ADMA Sede
                                            </h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-300 mt-4 max-w-md mx-auto">
                                                Nenhum quiz foi gerado/salvo ainda pelo administrador para <strong>{book} {chapter}</strong>. Assim que o administrador gerar o quiz deste capítulo, o botão <strong>Liberar para Sede</strong> aparecerá automaticamente aqui.
                                            </p>
                                            <div className="mt-6 flex flex-col items-center gap-3">
                                                <button
                                                    onClick={() => loadQuiz(book, chapter)}
                                                    className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-blue-700 transition shadow-sm"
                                                >
                                                    <RefreshCw className="w-4 h-4" /> Verificar Quiz Novamente
                                                </button>
                                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                                    Atualização automática ativa
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <h3 className="font-cinzel font-black text-2xl text-gray-400 uppercase tracking-widest">Aguardando Liberação do Quiz</h3>
                                            <p className="text-sm text-gray-500 mt-4">
                                                O professor ainda não liberou o quiz para este capítulo.
                                            </p>
                                            <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                                Sincronização ativa: destravará automaticamente assim que o professor liberar
                                            </div>
                                        </>
                                    )}
                                    
                                    {isAdmin && (
                                        <div className="mt-8 flex justify-center">
                                            <button
                                                onClick={async () => {
                                                    await generateQuizFromContent();
                                                    await loadQuiz(book, chapter);
                                                }}
                                                className="px-8 py-3 bg-[#8B0000] text-white flex items-center gap-2 rounded-xl font-bold uppercase text-sm font-cinzel hover:bg-[#6b0000] transition"
                                            >
                                                <Wand2 className="w-5 h-5" />
                                                Gerar Quiz (IA)
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#1F1C1B] rounded-[18px] p-4 sm:p-8 border border-gray-100 dark:border-[#33302F] min-h-[600px] relative">
                            {!hasAccess ? (
                                <div className="flex flex-col items-center justify-center h-full text-center py-32">
                                    <Lock className="w-24 h-24 text-[#8B0000] mb-8 opacity-20" />
                                    <h2 className="font-cinzel font-black text-3xl text-[#8B0000] uppercase tracking-widest mb-4">Acesso Restrito</h2>
                                    <p className="max-w-md text-gray-500 font-medium leading-relaxed">Este conteúdo é exclusivo para alunos matriculados ou administradores do sistema ADMA.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex justify-between items-center gap-3 mb-4">
                                        <div className="flex items-center gap-2">
                                            {activeTab === 'teacher' && (
                                                <div className="bg-[#C5A059]/10 border border-[#C5A059]/20 px-4 py-2 rounded-xl flex items-center gap-2">
                                                    <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                                                    <span className="font-cinzel font-black text-[10px] text-[#C5A059] uppercase tracking-widest">Guia do Mestre</span>
                                                </div>
                                            )}
                                            {activeTab === 'student' && (
                                                <div className="bg-[#C5A059]/10 border border-[#C5A059]/20 px-4 py-2 rounded-xl flex items-center gap-2">
                                                    <GraduationCap className="w-4 h-4 text-[#C5A059]" />
                                                    <span className="font-cinzel font-black text-[10px] text-[#C5A059] uppercase tracking-widest">EBD Panorama</span>
                                                </div>
                                            )}
                                            {activeTab === 'thematic' && thematicViewMode === 'lesson_content' && (
                                                <div className="bg-amber-100 border border-amber-200 px-4 py-2 rounded-xl flex items-center gap-2">
                                                    <Stars className="w-4 h-4 text-amber-600" />
                                                    <span className="font-cinzel font-black text-[10px] text-amber-600 uppercase tracking-widest">Estudos Temáticos</span>
                                                </div>
                                            )}
                                        </div>

                                        {activeTab === 'thematic' && (
                                            <button onClick={() => handleThematicNavigate('lessons_list')} className="px-4 h-11 rounded-full border border-[#C5A059]/60 flex items-center gap-2 text-xs font-bold dark:text-[#EBD49A]">
                                                <ArrowLeft className="w-4 h-4" /> Voltar
                                            </button>
                                        )}
                                    </div>

                            {isEditing ? (
                                <textarea
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    className="w-full h-[600px] p-8 bg-gray-50 dark:bg-dark-bg rounded-3xl border-2 border-[#8B0000]/20 focus:border-[#8B0000] outline-none font-mono text-lg leading-relaxed resize-none"
                                    placeholder="Cole ou edite o manuscrito aqui..."
                                />
                            ) : pages.length > 0 ? (
                                <EbdContentRenderer 
                                    pages={pages}
                                    currentPage={currentPage}
                                    fontSize={fontSize}
                                    isPlaying={isPlaying}
                                    currentGlobalIndex={currentGlobalIndex}
                                    globalSentences={globalSentences}
                                    parseInline={parseInline}
                                    isAdmin={isAdmin}
                                    studyKey={studyKey}
                                    view={activeTab}
                                    currentUserEmail={userProgress?.user_email}
                                    onShowToast={onShowToast}
                                />
                            ) : (
                                <div className="text-center py-40">
                                    <BookMarked className="w-24 h-24 text-gray-200 mx-auto mb-8" />
                                    <h3 className="font-cinzel font-black text-2xl text-gray-300 uppercase tracking-widest">Manuscrito Não Encontrado</h3>
                                    {isAdmin && <p className="text-xs text-[#8B0000] mt-4 font-bold uppercase tracking-widest">Admin: Use o Painel Magnum Opus acima para gerar.</p>}
                                </div>
                            )}

                            {currentPage === pages.length - 1 && pages.length > 0 && (
                                <div className="mt-24 text-center">
                                    <button 
                                        onClick={() => activeTab === 'thematic' ? (activeLesson && markThematicAsRead(activeLesson.id!, isRead)) : markEbdAsRead(studyKey, isRead)}
                                        disabled={isRead}
                                        className={`px-12 py-6 rounded-full font-cinzel font-black text-lg shadow-2xl transition-all ${isRead ? 'bg-green-600 text-white' : 'bg-[#8B0000] text-white hover:scale-105'}`}
                                    >
                                        {isRead ? 'AULA CONCLUÍDA' : 'CONCLUIR E PONTUAR'}
                                    </button>
                                </div>
                            )}
                            </>
                            )}
                        </div>
                    )}
                </div>

                {pages.length > 0 && (activeTab === 'student' || activeTab === 'teacher' || (activeTab === 'thematic' && thematicViewMode === 'lesson_content')) && (
                    <p className="text-center text-[11px] text-gray-500 dark:text-[#B9B2AC]">
                        {stats.wordCount} palavras · {stats.estimatedPages} páginas est. · <span className={isRead ? 'text-green-600 dark:text-[#7FD99A]' : ''}>● {isRead ? 'Concluído' : 'Não concluído'}</span>
                    </p>
                )}
            </main>

            {pages.length > 0 && (activeTab === 'student' || activeTab === 'teacher' || (activeTab === 'thematic' && thematicViewMode === 'lesson_content')) && (
                <div className="fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-[#181616] border-t border-[#C5A059]/30 pb-[env(safe-area-inset-bottom)]">
                    {isPlaying && globalSentences.length > 0 && (
                        <div className="h-3 bg-gray-200 dark:bg-black/60 cursor-pointer" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); seekAudio((e.clientX - r.left) / r.width); }}>
                            <div className="h-full bg-[#D9B66C] pointer-events-none" style={{ width: `${(currentGlobalIndex / globalSentences.length) * 100}%` }} />
                        </div>
                    )}
                    <div className="max-w-md mx-auto h-[62px] flex items-center justify-between px-4">
                        <button aria-label="Página anterior" onClick={() => { setCurrentPage(Math.max(0, currentPage - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} disabled={currentPage === 0} className="w-12 h-12 rounded-full border border-[#C5A059]/50 flex items-center justify-center text-[#8B6A1F] dark:text-[#D9B66C] disabled:opacity-25"><ChevronLeft /></button>
                        <button onClick={togglePlay} className="h-12 px-7 rounded-full flex items-center gap-2 font-bold text-[13px] text-[#2A1204] active:scale-95" style={{ background: 'linear-gradient(135deg,#EBD49A,#C29B52)' }}>
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />} {isPlaying ? 'Pausar' : 'Ouvir'}
                            {pages.length > 1 && <span className="font-normal opacity-80">· {currentPage + 1}/{pages.length}</span>}
                        </button>
                        <button aria-label="Próxima página" onClick={() => { setCurrentPage(Math.min(pages.length - 1, currentPage + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} disabled={currentPage >= pages.length - 1} className="w-12 h-12 rounded-full border border-[#C5A059]/50 flex items-center justify-center text-[#8B6A1F] dark:text-[#D9B66C] disabled:opacity-25"><ChevronRight /></button>
                    </div>
                </div>
            )}
        </div>
    );
}
