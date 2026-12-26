import AvisoInicio from './AvisoInicio';
import { HomeArtCss, Frame, ArtPanorama, ArtCaminho, ArtDevocional, ArtOuro, ArtBotao } from './HomeArt';
import React, { useState, useEffect } from 'react';
import { Search, BookOpen, GraduationCap, ShieldCheck, Trophy, Calendar, ListChecks, Mail, Moon, Sun, X, Share, LogOut, Sparkles, Brain, FileText, Link as LinkIcon, Star, MapPin, Monitor, PlusSquare, Instagram, Zap, ZapOff, ClipboardList, ChevronRight, User, Video, RefreshCw, Settings , Plus } from 'lucide-react';
import { lerPartida, hojeStr } from '../quemsou/jogo';

// Variável global para capturar o evento de instalação fora do ciclo de vida do componente
// Isso evita perder o evento se o usuário navegar para outra tela e voltar
let globalDeferredPrompt: any = null;

if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (e) => {
        // Previne o mini-infobar padrão do Chrome no Android
        e.preventDefault();
        // Guarda o evento para ser disparado quando o usuário clicar no botão
        globalDeferredPrompt = e;
        console.log('PWA: Evento beforeinstallprompt capturado globalmente');
    });
}

import { PRACA_GIL_ATIVA, CHURCH_NAME, TOTAL_CHAPTERS, PASTOR_PRESIDENT, APP_VERSION, ChurchUnit, getChurchUnitInfo } from '../../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { AppConfig, DynamicModule } from '../../types';
import { db } from '../../services/database';
import AttendanceManager from '../admin/AttendanceManager';
import PrivacyPolicyModal from '../modals/PrivacyPolicyModal';
import UserProfileModal from '../modals/UserProfileModal';
import ArenaLobbyModal from '../modals/ArenaLobbyModal';
import { calculateUserStats, calculateTotalXP, getUserRank } from '../../services/gamificationService';

import { avatarDoUsuario } from '../avatar/dados';
const ConviteAvatar = React.lazy(() => import('../avatar/ConviteAvatar'));

interface DashboardProps {
    onNavigate: (view: string, params?: any) => void;
    isAdmin: boolean;
    onEnableAdmin: () => void;
    onOpenSearch?: () => void;
    user: any;
    userProgress: any;
    darkMode: boolean;
    toggleDarkMode: () => void;
    onShowToast: (msg: string, type: 'info' | 'success' | 'error') => void;
    onLogout: () => void;
    appConfig: AppConfig | null;
    performanceMode?: boolean;
    togglePerformanceMode?: () => void;
    fontScale?: number;
    onUpdateFontScale?: (delta: number) => void;
    onStartDuel?: (invite: any) => void;
}

export default function DashboardHome({ onNavigate, isAdmin, onEnableAdmin, onOpenSearch, user, userProgress, darkMode, toggleDarkMode, onShowToast, onLogout, appConfig, performanceMode, togglePerformanceMode, fontScale, onUpdateFontScale, onStartDuel }: DashboardProps) {
  const [clicks, setClicks] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android' | 'desktop'>('desktop');
  const [dynamicModules, setDynamicModules] = useState<DynamicModule[]>([]);
  
  // State para o Modal de Frequência, Perfil e Arena Lobby
  const [showAttendance, setShowAttendance] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showArenaLobby, setShowArenaLobby] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Unidade da Igreja ADMA (Sede ou Praça Gil)
  const userChurchUnit: ChurchUnit = userProgress?.church_unit || user?.church_unit || 'sede';
  const [activeUnitView, setActiveUnitView] = useState<ChurchUnit>(PRACA_GIL_ATIVA ? userChurchUnit : 'sede');

  useEffect(() => {
    if (PRACA_GIL_ATIVA && userProgress?.church_unit) {
      setActiveUnitView(userProgress.church_unit);
    }
  }, [userProgress?.church_unit]);

  const activeUnit = getChurchUnitInfo(activeUnitView);

  // Verificação de Permissão da Secretária (Nicole, Chelseano, Wendell ou quem tiver a role)
  const userEmailLower = (userProgress?.user_email || user?.user_email || '').toLowerCase();
  const isSecretary = userProgress?.role === 'secretary' || 
                      userProgress?.role === 'admin' ||
                      userEmailLower.includes('nicole') ||
                      userEmailLower.includes('chelseano') ||
                      userEmailLower.includes('wendell');
  const canManageAttendance = isAdmin || isSecretary;

  useEffect(() => {
    const loadModules = async () => {
        try {
            const modules = await db.entities.DynamicModules.list();
            setDynamicModules(modules);
        } catch(e) {}
    };
    loadModules();
  }, []);

  useEffect(() => {
    const checkStandalone = () => {
        const isStand = window.matchMedia('(display-mode: standalone)').matches || 
                        (window.navigator as any).standalone === true;
        let jaInstalou = false;
        try { jaInstalou = localStorage.getItem('adma_app_instalado') === '1' && !(window as any).deferredPrompt; } catch {}
        setIsStandalone(isStand || jaInstalou);
    };
    checkStandalone();

    // Depois de instalar, o botão some também no navegador
    const handleInstalled = () => {
      try { localStorage.setItem('adma_app_instalado', '1'); } catch {}
      setIsStandalone(true);
    };
    window.addEventListener('appinstalled', handleInstalled);

    // Sincroniza o estado local com o prompt global se ele já existir
    if ((window as any).deferredPrompt) {
        setDeferredPrompt((window as any).deferredPrompt);
    }

    const handleBeforeInstall = (e: any) => {
      e.preventDefault(); 
      setDeferredPrompt(e);
      (window as any).deferredPrompt = e; // Atualiza o global também
      setIsStandalone(false);
      // O navegador só oferece instalar quando o app não está instalado
      try { localStorage.removeItem('adma_app_instalado'); } catch {}
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    
    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) setPlatform('ios');
    else if (/android/.test(ua)) setPlatform('android');
    else setPlatform('desktop');

    return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
        window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    // Prioridade 1: iOS sempre mostra o tutorial (Apple não permite disparo via código)
    if (platform === 'ios') {
        setShowInstallModal(true);
        return;
    }

    // Prioridade 2: Tentar usar o prompt capturado (Android/PC)
    const promptToUse = deferredPrompt || (window as any).deferredPrompt;

    if (promptToUse) {
        try {
            promptToUse.prompt();
            const { outcome } = await promptToUse.userChoice;
            if (outcome === 'accepted') {
                setDeferredPrompt(null);
                (window as any).deferredPrompt = null;
                setIsStandalone(true);
                onShowToast('Instalação iniciada!', 'success');
            }
        } catch (err) {
            console.error('Erro ao disparar instalação:', err);
            setShowInstallModal(true); // Fallback se der erro
        }
    } else {
        // Prioridade 3: Se já está instalado, avisa
        if (isStandalone) {
            onShowToast('O App já está instalado!', 'info');
        } else {
            // Prioridade 4: Se não tem prompt e não é iOS, mostra o tutorial como último recurso
            setShowInstallModal(true);
        }
    }
  };

  const handleLogoClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);
    if (newClicks >= 5) {
        onEnableAdmin();
        setClicks(0);
    }
    setTimeout(() => setClicks(0), 3000);
  };

  const handleForceAppUpdate = async () => {
    // Sem internet, limpar o cache deixaria o app sem abrir. Testa a rede de verdade
    // (HEAD não passa pelo cache do sw.js; navigator.onLine engana no Wi-Fi sem sinal)
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const online = await fetch('/manifest.json', { method: 'HEAD', cache: 'no-store', signal: controller.signal })
      .then((r) => r.ok)
      .catch(() => false);
    clearTimeout(timer);
    if (!online) {
      onShowToast('Sem internet. Tente atualizar quando voltar o sinal.', 'info');
      return;
    }
    onShowToast('Limpando cache e abrindo a versão atual...', 'info');
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      sessionStorage.removeItem('adma_sw_reloaded_v16_0');
    } catch (e) {
      console.warn('Erro ao limpar cache:', e);
    }
    const url = new URL(window.location.href);
    url.searchParams.delete('atualizar');
    url.searchParams.delete('limpar');
    url.searchParams.set('v', String(Date.now()));
    window.location.replace(url.toString());
  };

  const features = appConfig?.features || { enableDevotional: true, enablePlans: true, enableRanking: true, enableMessages: true };

  const secondary = [
    features.enablePlans && { id: 'plans', icon: ListChecks, label: 'Planos', bg: '#2C6A3D' },
    features.enableRanking && { id: 'ranking', icon: Trophy, label: 'Ranking', bg: '#B96A28' },
    features.enableMessages && { id: 'messages', icon: Mail, label: 'Mural', bg: '#9E2752' },
  ].filter(Boolean) as { id: string; icon: typeof Mail; label: string; bg: string }[];

  // Continua de onde a pessoa parou, quando há histórico
  const openReader = () => {
    if (userProgress?.last_book && userProgress?.last_chapter) {
      onNavigate('reader', { book: userProgress.last_book, chapter: userProgress.last_chapter });
    } else {
      onNavigate('reader');
    }
  };

  const linha = 'min-h-[52px] shrink-0 rounded-[18px] border border-gray-200 bg-gray-50 dark:border-[#33302F] dark:bg-[#1F1C1B] px-4 flex items-center gap-3 text-left text-sm font-bold';
  const icone = 'w-5 h-5 shrink-0 text-[#B8902F] dark:text-[#D9B66C]';

  const progressPercent = userProgress ? Math.min(100, (userProgress.total_chapters / TOTAL_CHAPTERS) * 100) : 0;
  const readCount = userProgress?.total_chapters || 0;
  const primaryColor = appConfig?.theme?.primaryColor || '#8B0000';
  const appName = appConfig?.theme?.appName || 'Bíblia ADMA';
  
  const firstName = user?.user_name ? user.user_name.split(' ')[0] : 'Leitura';

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121111] font-montserrat">
        <style>{`
          .home-sobe>*{animation:homeSobe .35s ease-out both}
          @keyframes homeSobe{from{opacity:0;transform:translateY(14px)}}
          .home-gold::after{content:"";position:absolute;top:0;bottom:0;left:0;width:70px;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);transform:translateX(-160px) skewX(-18deg);animation:homeBrilho 5s ease-in-out 1s infinite}
          @keyframes homeBrilho{0%{transform:translateX(-160px) skewX(-18deg)}30%,100%{transform:translateX(620px) skewX(-18deg)}}
          body.perf-mode .home-sobe>*{animation:none}
          body.perf-mode .home-gold::after{display:none}
          @media (prefers-reduced-motion:reduce){.home-sobe>*{animation:none}.home-gold::after{display:none}}
        `}</style>
        {features.enableRanking && userProgress?.id && !avatarDoUsuario(userProgress) && (
            <React.Suspense fallback={null}><ConviteAvatar onCriar={() => onNavigate('avatar')} /></React.Suspense>
        )}
        <AnimatePresence>
            {showInstallModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/90" onClick={() => setShowInstallModal(false)} />
                    <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white dark:bg-[#1E1E1E] w-full max-w-sm rounded-[40px] p-8 relative z-10 shadow-2xl border border-[#C5A059]/30" >
                        <button onClick={() => setShowInstallModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-red-500 transition-colors"><X /></button>
                        <div className="text-center mb-8">
                            <div className="relative inline-block mb-4">
                                <div className="absolute inset-0 bg-[#C5A059] blur-2xl opacity-20 animate-pulse"></div>
                                <div className="relative w-20 h-20 bg-gradient-to-br from-[#8B0000] to-[#500000] rounded-3xl mx-auto flex items-center justify-center shadow-xl border border-[#C5A059]/30">
                                    <BookOpen className="w-10 h-10 text-[#F5F5DC]" />
                                </div>
                            </div>
                            <h3 className="font-cinzel font-bold text-2xl text-[#1a0f0f] dark:text-white">Instalar Bíblia ADMA</h3>
                        </div>
                        <div className="space-y-6">
                            {platform === 'ios' ? (
                                <div className="space-y-5">
                                    <div className="flex items-center gap-4 bg-gray-50 dark:bg-black/20 p-4 rounded-2xl">
                                        <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm">
                                            <Share className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <p className="text-sm font-medium dark:text-gray-200">1. No <span className="font-bold">Safari</span>, toque em <span className="font-bold">Compartilhar</span>.</p>
                                    </div>
                                    <div className="flex items-center gap-4 bg-gray-50 dark:bg-black/20 p-4 rounded-2xl">
                                        <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm">
                                            <PlusSquare className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                                        </div>
                                        <p className="text-sm font-medium dark:text-gray-200">2. Toque em <span className="font-bold">"Adicionar à Tela de Início"</span>.</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-4 bg-gray-50 dark:bg-black/20 rounded-2xl">
                                    <Monitor className="w-8 h-8 mx-auto mb-3 text-[#C5A059]" />
                                    <p className="text-sm font-medium dark:text-gray-200">{platform === 'android' ? 'No Chrome, toque nos três pontinhos (⋮) e depois em "Instalar app" ou "Adicionar à tela inicial".' : 'Clique no ícone de instalar na barra de endereços do navegador.'}</p>
                                </div>
                            )}
                        </div>
                        <button onClick={() => setShowInstallModal(false)} className="w-full mt-8 bg-[#1a0f0f] dark:bg-white dark:text-black text-white font-cinzel font-bold py-4 rounded-2xl text-sm tracking-widest shadow-lg">ENTENDI</button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
        
        {/* MODAL DE CHAMADA (SECRETARIA) */}
        {showAttendance && canManageAttendance && (
            <AttendanceManager 
                onClose={() => setShowAttendance(false)} 
                isAdmin={isAdmin}
                onShowToast={onShowToast}
            />
        )}

        <PrivacyPolicyModal 
            isOpen={showPrivacy} 
            onClose={() => setShowPrivacy(false)} 
        />

        {/* MODAL MEU PERFIL & CONQUISTAS */}
        <UserProfileModal
            isOpen={showProfile}
            onClose={() => setShowProfile(false)}
            user={user}
            userProgress={userProgress}
            onNavigateToArena={() => {
                setShowProfile(false);
                setShowArenaLobby(true);
            }}
            onShowToast={onShowToast}
            onAvatar={features.enableRanking && userProgress?.id ? () => { setShowProfile(false); onNavigate('avatar'); } : undefined}
        />

        {/* MODAL LOBBY DA ARENA DE DUELOS (USUÁRIOS ONLINE) */}
        <ArenaLobbyModal
            isOpen={showArenaLobby}
            onClose={() => setShowArenaLobby(false)}
            currentUser={userProgress || user}
            onStartDuel={(invite) => {
                setShowArenaLobby(false);
                if (onStartDuel) {
                    onStartDuel(invite);
                }
            }}
            onShowToast={onShowToast}
        />

        <header className="rounded-b-[32px] text-white px-5 pt-[calc(env(safe-area-inset-top,0px)+1rem)] pb-12" style={{ background: `linear-gradient(180deg, ${primaryColor === '#8B0000' ? '#7F170F' : primaryColor} 0%, #4A0C07 75%, #2A0805 100%)` }}>
            <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] tracking-[2px] uppercase leading-relaxed text-[#D9B8B2]">{CHURCH_NAME}</p>
                <button type="button" onClick={() => setShowSettings(true)} className="shrink-0 h-11 px-3 rounded-full border border-[#9C4A41] bg-[#7A2017] flex items-center gap-2 text-[#EBD49A] active:scale-95 transition-transform">
                    <Settings className="w-4 h-4" />
                    <span className="text-xs font-bold">Ajustes</span>
                </button>
            </div>
            <div className="flex flex-col items-center text-center gap-2 mt-3">
                <button type="button" onClick={handleLogoClick} aria-label={appName} className="w-16 h-16 rounded-[18px] border border-[#9C4A41] bg-[#6F1A12] flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-[#D9B66C]" />
                </button>
                <h1 className="font-cinzel font-extrabold text-[2.1rem] leading-tight">{appName}</h1>
                <p className="font-cormorant italic text-base text-[#D9B66C]">Prof. Michel Felix</p>
                <p className="text-[9px] tracking-[2px] uppercase text-[#C9A39D]">Presidente: {PASTOR_PRESIDENT}</p>
                {!isStandalone && (
                    <button type="button" onClick={handleInstallClick} className="mt-2 min-h-[52px] w-full max-w-xs rounded-full bg-[#EBD49A] text-[#2A1204] flex items-center justify-center gap-2 text-base font-extrabold active:scale-95 transition-transform">
                        <PlusSquare className="w-5 h-5" /> Instalar o aplicativo
                    </button>
                )}
            </div>
        </header>

        <main className="home-sobe -mt-7 px-5 pb-32 flex flex-col gap-3 max-w-xl mx-auto">
            <AvisoInicio userProgress={userProgress} email={user?.user_email || ''} isAdmin={!!isAdmin} onNavigate={onNavigate} abrirLeitor={openReader} />
            <section onClick={openReader} className="home-gold cursor-pointer relative overflow-hidden rounded-[28px] border border-[#9C7426] dark:border-[#EBD49A]/70 shadow-lg shadow-[#6F4A10]/25 p-[18px] text-[#2A1204] flex flex-col gap-2" style={{ background: 'linear-gradient(135deg,#EBD49A,#C29B52)' }}>
                <ArtOuro />
                <span className="relative text-xs font-semibold">{userProgress?.last_book ? `Continue lendo, ${firstName}` : 'Comece sua leitura'}</span>
                <strong className="relative font-cinzel font-extrabold text-[1.75rem] leading-tight">{userProgress?.last_book ? `${userProgress.last_book} ${userProgress.last_chapter}` : 'Bíblia Sagrada'}</strong>
                <button type="button" onClick={e => { e.stopPropagation(); openReader(); }} className="relative self-start min-h-[44px] rounded-full bg-[#6F140C] text-white px-5 text-sm font-bold active:scale-95 transition-transform">
                    {userProgress?.last_book ? 'Abrir capítulo ›' : 'Começar a ler ›'}
                </button>
                <button type="button" onClick={e => { e.stopPropagation(); setShowProfile(true); }} className="relative text-left pt-1">
                    <span className="block h-1.5 rounded-full bg-[#3C1900]/20"><span className="home-barra block h-1.5 rounded-full bg-[#6F140C]" style={{ width: `${progressPercent}%` }} /></span>
                    <span className="block mt-2 text-[11px] font-semibold">
                        {readCount} de {TOTAL_CHAPTERS} capítulos · {progressPercent.toFixed(0)}%{userProgress ? ` · Nível ${getUserRank(calculateTotalXP(calculateUserStats(userProgress))).currentLevel}` : ''} · Ver perfil ›
                    </span>
                </button>
            </section>

            {onOpenSearch && (
                <button type="button" onClick={onOpenSearch} className="min-h-[52px] rounded-full border border-gray-200 bg-white dark:border-[#3A3433] dark:bg-[#1C1B1B] flex items-center gap-3 px-5 text-left text-[13px] text-gray-500 dark:text-[#B4B0AE] active:scale-[.98] transition-transform">
                    <Search className="w-5 h-5 shrink-0 text-[#B8902F] dark:text-[#D9B66C]" />
                    Buscar temas, versículos e referências
                </button>
            )}

            <HomeArtCss />
            <div className="grid grid-cols-2 gap-3 text-white" style={{ gridTemplateRows: features.enableDevotional ? '232px 132px' : '232px' }}>
                <button type="button" onClick={() => onNavigate('panorama', {})} className={`${features.enableDevotional ? 'row-span-2' : ''} ha-sheen ha-d1 relative overflow-hidden rounded-3xl border border-[#B8902F] dark:border-[#C29B52] p-4 flex flex-col justify-end text-left shadow-lg shadow-[#142056]/30 active:scale-[.97] transition-transform`} style={{ background: 'linear-gradient(180deg,#0E1745 0%,#2C45B0 48%,#142056 100%)' }}>
                    <ArtPanorama /><Frame />
                    <strong className="relative font-cinzel font-extrabold text-lg leading-tight drop-shadow">EBD<br />Panorama</strong>
                    <span className="relative text-[11px] text-[#F3DFA8]">Estudos profundos</span>
                </button>
                <button type="button" onClick={() => isAdmin ? onNavigate('discipulado', { dia: 0 }) : onShowToast('Discipulado ADMA: em breve.', 'info')} className="ha-sheen ha-d2 relative overflow-hidden rounded-3xl border border-[#B8902F] dark:border-[#C29B52] p-3.5 flex flex-col justify-end text-left shadow-lg shadow-[#0B3327]/30 active:scale-[.97] transition-transform" style={{ background: '#0e0603' }}>
                    <ArtCaminho /><Frame />
                    <strong className="relative font-cinzel font-extrabold text-[15px] leading-tight drop-shadow">Discipulado<br />ADMA</strong>
                    <span className="relative text-[11px] font-semibold leading-snug text-[#F3DFA8]">Os fundamentos da nossa fé</span>
                    <span className="relative text-[11px] leading-snug mt-1 text-white/90">Para todos, em especial os novos convertidos</span>
                    </button>
                {features.enableDevotional && (
                    <button type="button" onClick={() => onNavigate('devotional')} className="ha-sheen ha-d3 relative overflow-hidden rounded-3xl border border-[#B8902F] dark:border-[#C29B52] p-3.5 flex flex-col justify-end text-left shadow-lg shadow-[#2F1050]/30 active:scale-[.97] transition-transform" style={{ background: 'linear-gradient(160deg,#3B1668,#6C2BAE 55%,#2F1050)' }}>
                        <ArtDevocional /><Frame />
                        <strong className="relative font-cinzel font-extrabold text-lg leading-tight drop-shadow">Devocional</strong>
                        <span className="relative text-[11px] text-[#F3DFA8]">Palavra diária</span>
                    </button>
                )}
            </div>

            {secondary.length > 0 && (
                <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${secondary.length}, minmax(0, 1fr))` }}>
                    {secondary.map(item => (
                        <button key={item.id} type="button" onClick={() => onNavigate(item.id)} className="relative overflow-hidden h-[138px] rounded-[22px] border border-[#B8902F] dark:border-[#C29B52] shadow-lg shadow-black/20 bg-[#1a0c08] flex flex-col items-center justify-end pb-3 active:scale-95 transition-transform">
                            <ArtBotao nome={item.id === 'plans' ? 'planos' : item.id === 'messages' ? 'mural' : 'ranking'} />
                            <strong className="relative font-cinzel font-extrabold text-sm text-[#F6E3B0] drop-shadow">{item.label}</strong>
                        </button>
                    ))}
                </div>
            )}

            <button type="button" onClick={() => onNavigate('quem_sou_eu')} className="relative overflow-hidden h-[100px] shrink-0 flex flex-col justify-center rounded-3xl border border-[#B8902F] dark:border-[#C29B52] bg-[#08041C] px-4 text-left text-white shadow-lg shadow-black/20 active:scale-[.98] transition-transform">
                <img src="/art/quem.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none" />
                <strong className="relative font-cinzel font-extrabold text-lg text-[#F6E3B0] drop-shadow">Quem sou eu?</strong>
                <span className="relative text-[12px] text-white/80 drop-shadow">{lerPartida(userProgress?.id || '', hojeStr()).fim ? '✓ Feito hoje' : 'Desafio bíblico do dia'}</span>
            </button>

            {dynamicModules.map(mod => {
                const Icon = ({ Brain, FileText, Link: LinkIcon, Star } as any)[mod.iconName] || Star;
                return (
                    <button key={mod.id} type="button" onClick={() => onNavigate(`module_${mod.id}`, { module: mod })} className="flex items-center gap-3.5 rounded-3xl border border-[#8A6A38] p-3.5 text-left text-white active:scale-[.98] transition-transform" style={{ background: 'linear-gradient(90deg,#7F170F,#3A0B07)' }}>
                        <span className="w-11 h-11 shrink-0 rounded-[14px] bg-[#D9B66C] text-[#3A0B07] flex items-center justify-center"><Icon className="w-6 h-6" /></span>
                        <span className="flex-1 min-w-0">
                            <strong className="block font-cinzel font-extrabold text-base">{mod.title}</strong>
                            <span className="block text-[11px] text-[#EBCFC9] truncate">{mod.type === 'quiz' ? 'Desafio Bíblico' : mod.description}</span>
                        </span>
                        <ChevronRight className="w-5 h-5 text-[#D9B66C]" />
                    </button>
                );
            })}

            {canManageAttendance && (
                <button type="button" onClick={() => setShowAttendance(true)} className="min-h-[52px] rounded-[20px] bg-black border border-[#4A3F28] text-[#D9B66C] font-cinzel font-extrabold text-base flex items-center justify-center gap-3 active:scale-[.98] transition-transform">
                    <ClipboardList className="w-5 h-5" /> Secretaria EBD
                </button>
            )}
            {isAdmin && (
                <button type="button" onClick={() => onNavigate('live_classroom')} className="min-h-[52px] rounded-[20px] border border-[#8A6A38] text-white font-cinzel font-extrabold text-sm flex items-center justify-center gap-3 active:scale-[.98] transition-transform" style={{ background: 'linear-gradient(90deg,#7F170F,#1a0f0f)' }}>
                    <Video className="w-5 h-5 text-[#D9B66C]" /> Sala de Aula Ao Vivo
                </button>
            )}
            {isAdmin && (
                <button type="button" onClick={() => onNavigate('admin')} className="min-h-[52px] rounded-[20px] bg-black border border-[#4A3F28] text-[#D9B66C] font-cinzel font-extrabold text-sm flex items-center justify-center gap-3 active:scale-[.98] transition-transform">
                    <ShieldCheck className="w-5 h-5" /> Painel Editor Chefe
                </button>
            )}

            <div className="flex gap-2 text-xs font-bold">
                {PRACA_GIL_ATIVA ? (<>
                {([['sede', 'Sede (Vilar)'], ['praca_gil', 'Praça Gil']] as [ChurchUnit, string][]).map(([id, nome]) => (
                    <button key={id} type="button" aria-pressed={activeUnitView === id} onClick={() => setActiveUnitView(id)} className={`flex-1 h-11 rounded-[14px] border ${activeUnitView === id ? 'border-[#8A6A38] bg-[#7F170F] dark:bg-[#3A0E09] text-white' : 'border-gray-200 bg-white text-gray-600 dark:border-[#33302F] dark:bg-[#1C1B1B] dark:text-gray-200'}`}>{nome}</button>
                ))}
                <a href={activeUnit.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${activeUnit.instagramHandle}`} className="w-11 h-11 shrink-0 rounded-[14px] border border-gray-200 bg-white dark:border-[#33302F] dark:bg-[#1C1B1B] flex items-center justify-center"><Instagram className="w-5 h-5 text-[#B8902F] dark:text-[#D9B66C]" /></a>
                <a href={activeUnit.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Localização" title={activeUnit.address} className="w-11 h-11 shrink-0 rounded-[14px] border border-gray-200 bg-white dark:border-[#33302F] dark:bg-[#1C1B1B] flex items-center justify-center"><MapPin className="w-5 h-5 text-[#B8902F] dark:text-[#D9B66C]" /></a>
                </>) : (<>
                <a href={activeUnit.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex-1 h-11 rounded-[14px] border border-gray-200 bg-white text-gray-600 dark:border-[#33302F] dark:bg-[#1C1B1B] dark:text-gray-200 flex items-center justify-center gap-2"><Instagram className="w-5 h-5 text-[#B8902F] dark:text-[#D9B66C]" /> Instagram</a>
                <a href={activeUnit.mapsUrl} target="_blank" title={activeUnit.address} rel="noopener noreferrer" className="flex-1 h-11 rounded-[14px] border border-gray-200 bg-white text-gray-600 dark:border-[#33302F] dark:bg-[#1C1B1B] dark:text-gray-200 flex items-center justify-center gap-2"><MapPin className="w-5 h-5 text-[#B8902F] dark:text-[#D9B66C]" /> Como chegar</a>
                </>)}
            </div>
        </main>

        {showSettings && (
            <div className="fixed inset-0 z-40 flex items-end justify-center">
                <div className="absolute inset-0 bg-black/70" onClick={() => setShowSettings(false)} />
                <div role="dialog" aria-label="Ajustes" className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-t-[28px] border-t-2 border-[#D9B66C] bg-white dark:bg-[#161414] p-4 pb-safe-area flex flex-col gap-2 text-[#1a0f0f] dark:text-white">
                    <div className="flex items-center justify-between">
                        <strong className="font-cinzel text-xl text-[#7F170F] dark:text-[#EBD49A]">Ajustes</strong>
                        <button type="button" onClick={() => setShowSettings(false)} aria-label="Fechar" className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-100 dark:bg-[#1F1C1B]"><X className="w-5 h-5" /></button>
                    </div>
                    {onUpdateFontScale && (
                        <div className={`${linha} justify-between`}>
                            <span>Tamanho da letra{fontScale ? ` (${fontScale}%)` : ''}</span>
                            <span className="flex gap-2">
                                <button type="button" onClick={() => onUpdateFontScale(-5)} className="w-12 h-11 rounded-xl border border-gray-300 dark:border-[#3A3433]">A-</button>
                                <button type="button" onClick={() => onUpdateFontScale(5)} className="w-12 h-11 rounded-xl border border-gray-300 dark:border-[#3A3433]">A+</button>
                            </span>
                        </div>
                    )}
                    {features.enableRanking && userProgress?.id && <button type="button" className={linha} onClick={() => { setShowSettings(false); onNavigate('avatar'); }}><Plus className={icone} /> {avatarDoUsuario(userProgress) ? 'Mudar meu avatar' : 'Criar meu avatar'}</button>}
                    <button type="button" className={linha} onClick={() => { setShowSettings(false); setShowProfile(true); }}><User className={icone} /> Meu perfil e conquistas</button>
                    <button type="button" className={linha} onClick={toggleDarkMode}>{darkMode ? <Sun className={icone} /> : <Moon className={icone} />} {darkMode ? 'Usar tela clara' : 'Usar tela escura'}</button>
                    {togglePerformanceMode && (
                        <button type="button" className={linha} onClick={togglePerformanceMode}>{performanceMode ? <Zap className={icone} /> : <ZapOff className={icone} />} Modo leve: {performanceMode ? 'ligado' : 'desligado'}</button>
                    )}
                    {!isStandalone && (
                        <button type="button" className={linha} onClick={() => { setShowSettings(false); handleInstallClick(); }}><PlusSquare className={icone} /> Instalar o aplicativo</button>
                    )}
                    <button type="button" className={linha} onClick={() => { setShowSettings(false); setShowPrivacy(true); }}><ShieldCheck className={icone} /> Privacidade e dados (LGPD)</button>
                    <button type="button" className={linha} onClick={handleForceAppUpdate}><RefreshCw className={icone} /> Atualizar versão ({APP_VERSION})</button>
                    <button type="button" className={linha} onClick={onLogout}><LogOut className={icone} /> Sair da conta</button>
                </div>
            </div>
        )}
    </div>
  );
}
