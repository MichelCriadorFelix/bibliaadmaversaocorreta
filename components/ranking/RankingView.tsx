import React, { useState, useEffect, Suspense } from 'react';

const AvatarCreator = React.lazy(() => import('../avatar/AvatarCreator'));
import { ChevronLeft, ChevronRight, Trophy, Crown, User, Loader2, BookOpen, GraduationCap, X, Flame, Star, Shield, RefreshCw, Brain, Swords, Users, Radio, MapPin } from 'lucide-react';
import { db } from '../../services/database';
import { challengeService } from '../../services/challengeService';
import { presenceService } from '../../services/presenceService';
import { AvatarImg, AvatarCorpo } from '../avatar/AvatarImg';
import { avatarDoUsuario } from '../avatar/dados';
import ArenaLobbyModal from '../modals/ArenaLobbyModal';
import { PRACA_GIL_ATIVA, ChurchUnit, CHURCH_UNITS } from '../../constants';

export default function RankingView({ onBack, userProgress, onStartDuel, onShowToast, onProgressUpdate, abrirAvatar }: any) {
  const [showAvatar, setShowAvatar] = useState(!!abrirAvatar);
  const [meuAvatar, setMeuAvatar] = useState<any>(avatarDoUsuario(userProgress));
  useEffect(() => { const a = avatarDoUsuario(userProgress); if (a) setMeuAvatar(a); }, [userProgress?.avatar, userProgress?.avatar2]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'chapters' | 'ebd' | 'quiz' | 'duels'>('chapters');
  const userUnit: ChurchUnit = userProgress?.church_unit || 'sede';
  const [selectedUnit, setSelectedUnit] = useState<ChurchUnit | 'all'>(PRACA_GIL_ATIVA ? userUnit : 'all');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showArenaLobby, setShowArenaLobby] = useState(false);
  const [onlineEmails, setOnlineEmails] = useState<Set<string>>(new Set());
  
  // OTIMIZAÇÃO: Paginação para reduzir DOM
  const [page, setPage] = useState(0);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    // Escuta presença em tempo real via Supabase Realtime
    const unsubscribe = presenceService.subscribeToUsers((onlineList) => {
      const emailSet = new Set<string>();
      onlineList.forEach(u => {
        if (u.email) emailSet.add(u.email.toLowerCase().trim());
      });
      setOnlineEmails(emailSet);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    loadData();
    // Vários avisos de ranking seguidos viram uma só atualização (espera 2s)
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const unsubscribeRanking = presenceService.subscribeToRankingUpdate(() => {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => loadData(true), 2000);
    });
    // O aviso em tempo real atualiza na hora; o intervalo é só segurança
    const interval = setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return;
        loadData(true); 
    }, 60000); 

    return () => {
        unsubscribeRanking();
        clearInterval(interval);
        if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [activeTab]);

  // Reseta página ao trocar de aba ou congregação
  useEffect(() => {
      setPage(0);
  }, [activeTab, selectedUnit]);

  const loadData = async (silent = false) => {
    if (!silent) setLoading(true);
    
    try {
        // Endpoint leve do ranking (só os campos usados, com cache); se falhar, usa o caminho antigo
        let rawData: any[] | null = null;
        try {
            const res = await fetch('/api/ranking');
            if (res.ok) {
                const json = await res.json();
                if (Array.isArray(json)) rawData = json;
            }
        } catch {
            // cai no caminho antigo abaixo
        }
        if (!rawData) rawData = await db.entities.ReadingProgress.list();
        
        const usersMap = new Map<string, any>();

        if (rawData && Array.isArray(rawData)) {
            rawData.forEach((u: any) => {
                if (!u.user_email) return;
                
                const email = u.user_email.toLowerCase().trim();
                const existing = usersMap.get(email);
                
                if (!existing) {
                    const profile = { ...u };
                    profile.church_unit = profile.church_unit || 'sede';
                    profile.total_chapters = profile.chapters_read ? profile.chapters_read.length : (profile.total_chapters || 0);
                    profile.total_ebd_read = profile.ebd_read ? profile.ebd_read.length : (profile.total_ebd_read || 0);
                    profile.total_thematic_read = profile.thematic_read ? profile.thematic_read.length : (profile.total_thematic_read || 0);
                    usersMap.set(email, profile);
                } else {
                    // Merge logic: take the best of each category
                    const merged = { ...existing };
                    merged.church_unit = u.church_unit || existing.church_unit || 'sede';
                    
                    // Chapters: Merge arrays to combine progress from different sources
                    const chaptersSet = new Set([
                        ...(existing.chapters_read || []),
                        ...(u.chapters_read || [])
                    ]);
                    merged.chapters_read = Array.from(chaptersSet);
                    merged.total_chapters = merged.chapters_read.length;
                    
                    // EBD: Merge arrays
                    const ebdSet = new Set([
                        ...(existing.ebd_read || []),
                        ...(u.ebd_read || [])
                    ]);
                    merged.ebd_read = Array.from(ebdSet);
                    merged.total_ebd_read = merged.ebd_read.length;
                    
                    if (u.ebd_attendance && u.ebd_attendance.history) {
                        merged.ebd_attendance = u.ebd_attendance;
                    } else if (!merged.ebd_attendance && existing.ebd_attendance) {
                        merged.ebd_attendance = existing.ebd_attendance;
                    }

                    // Thematic: Merge arrays
                    const thematicSet = new Set([
                        ...(existing.thematic_read || []),
                        ...(u.thematic_read || [])
                    ]);
                    merged.thematic_read = Array.from(thematicSet);
                    merged.total_thematic_read = merged.thematic_read.length;
                    
                    // Quiz: Take the highest points
                    merged.quiz_points = Math.max(existing.quiz_points || 0, u.quiz_points || 0);
                    
                    // Duels
                    merged.duel_points = Math.max(existing.duel_points || 0, u.duel_points || 0);
                    merged.duel_wins = Math.max(existing.duel_wins || 0, u.duel_wins || 0);
                    
                    // Merge quizzes_taken list
                    const takenSet = new Set([
                        ...(existing.quizzes_taken || []),
                        ...(u.quizzes_taken || [])
                    ]);
                    merged.quizzes_taken = Array.from(takenSet);
                    
                    merged.avatar = u.avatar || existing.avatar;
                    merged.avatar2 = u.avatar2 || existing.avatar2;

                    // Keep the most recent name
                    const dateExisting = new Date(existing.updated_at || existing.created_at || 0).getTime();
                    const dateNew = new Date(u.updated_at || u.created_at || 0).getTime();
                    if (dateNew > dateExisting) {
                        merged.user_name = u.user_name;
                    }
                    
                    usersMap.set(email, merged);
                }
            });
        }

        if (userProgress && userProgress.user_email) {
            const myEmail = userProgress.user_email.toLowerCase().trim();
            const existing = usersMap.get(myEmail);
            
            if (!existing) {
                const myProfile = { ...userProgress };
                myProfile.church_unit = myProfile.church_unit || 'sede';
                usersMap.set(myEmail, myProfile);
            } else {
                // Merge local progress with cloud data to ensure the UI shows the latest
                const merged = { ...existing };
                merged.church_unit = userProgress.church_unit || existing.church_unit || 'sede';
                
                // Chapters
                const chaptersSet = new Set([
                    ...(existing.chapters_read || []),
                    ...(userProgress.chapters_read || [])
                ]);
                merged.chapters_read = Array.from(chaptersSet);
                merged.total_chapters = merged.chapters_read.length;
                
                // EBD
                const ebdSet = new Set([
                    ...(existing.ebd_read || []),
                    ...(userProgress.ebd_read || [])
                ]);
                merged.ebd_read = Array.from(ebdSet);
                merged.total_ebd_read = merged.ebd_read.length;

                if (userProgress.ebd_attendance && userProgress.ebd_attendance.history) {
                    merged.ebd_attendance = userProgress.ebd_attendance;
                } else if (!merged.ebd_attendance && existing.ebd_attendance) {
                    merged.ebd_attendance = existing.ebd_attendance;
                }

                // Thematic
                const thematicSet = new Set([
                    ...(existing.thematic_read || []),
                    ...(userProgress.thematic_read || [])
                ]);
                merged.thematic_read = Array.from(thematicSet);
                merged.total_thematic_read = merged.thematic_read.length;
                
                // Quiz
                merged.quiz_points = Math.max(existing.quiz_points || 0, userProgress.quiz_points || 0);
                
                // Duels
                merged.duel_points = Math.max(existing.duel_points || 0, userProgress.duel_points || 0);
                merged.duel_wins = Math.max(existing.duel_wins || 0, userProgress.duel_wins || 0);
                
                const takenSet = new Set([
                    ...(existing.quizzes_taken || []),
                    ...(userProgress.quizzes_taken || [])
                ]);
                merged.quizzes_taken = Array.from(takenSet);
                
                merged.avatar = userProgress.avatar || existing.avatar;
                merged.avatar2 = userProgress.avatar2 || existing.avatar2;
                usersMap.set(myEmail, merged);
            }
        }

        const uniqueUsers = Array.from(usersMap.values());

        const sorted = uniqueUsers.sort((a, b) => {
            if (activeTab === 'chapters') {
                const capsA = a.total_chapters || 0;
                const capsB = b.total_chapters || 0;
                if (capsB !== capsA) return capsB - capsA; 
                return (a.user_name || "").localeCompare(b.user_name || ""); 
            } else if (activeTab === 'ebd') {
                const getEbdPoints = (u: any) => {
                    const readPts = (u.total_ebd_read || 0) + (u.total_thematic_read || 0);
                    const att = u.ebd_attendance || { p: 0, a: 0 };
                    const attPts = (att.p * 1) + (att.a * 0.5);
                    return readPts + attPts;
                };
                const ebdsA = getEbdPoints(a);
                const ebdsB = getEbdPoints(b);
                if (ebdsB !== ebdsA) return ebdsB - ebdsA;
                return (a.user_name || "").localeCompare(b.user_name || "");
            } else if (activeTab === 'quiz') {
                // Quiz
                const ptsA = a.quiz_points || 0;
                const ptsB = b.quiz_points || 0;
                if (ptsB !== ptsA) return ptsB - ptsA;
                return (a.user_name || "").localeCompare(b.user_name || "");
            } else {
                // Duels
                const ptsA = a.duel_points || 0;
                const ptsB = b.duel_points || 0;
                if (ptsB !== ptsA) return ptsB - ptsA;
                return (a.user_name || "").localeCompare(b.user_name || "");
            }
        });

        setUsers(sorted);

    } catch(e) {
        console.error("Erro ranking:", e);
        if (!silent) setUsers([]);
    } finally {
        if (!silent) setLoading(false);
    }
  };

  const formatUserName = (rawName: string) => {
    if (!rawName) return "Anônimo";
    if (rawName.includes('@')) {
        const prefix = rawName.split('@')[0];
        return prefix.split('.').map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()).join(' ');
    }
    return rawName;
  };

  const getBadges = (u: any) => {
      const badges = [];
      const caps = u.total_chapters || 0;
      const ebds = (u.total_ebd_read || 0) + (u.total_thematic_read || 0);
      const quizPts = u.quiz_points || 0;

      if (caps >= 50) badges.push({ icon: BookOpen, label: "Leitor de Gênesis", color: "text-blue-500" });
      if (caps >= 300) badges.push({ icon: Star, label: "Devoto da Palavra", color: "text-yellow-500" });
      if (caps >= 1189) badges.push({ icon: Crown, label: "Bíblia Completa", color: "text-purple-500" });
      
      if (ebds >= 1) badges.push({ icon: GraduationCap, label: "Estudante EBD", color: "text-green-500" });
      if (ebds >= 10) badges.push({ icon: Shield, label: "Teólogo Jr", color: "text-red-500" });

      if (quizPts >= 50) badges.push({ icon: Brain, label: "Mestre da Lei", color: "text-pink-500" });

      if (u.active_plans?.some((p: any) => p.isCompleted)) {
          badges.push({ icon: Trophy, label: "Finalizador de Planos", color: "text-orange-500" });
      }

      return badges;
  };

  // Filtro de Congregação (Sede, Praça Gil ou Geral)
  const filteredUsers = users.filter(u => {
      if (selectedUnit === 'all') return true;
      const unit = u.church_unit || 'sede';
      return unit === selectedUnit;
  });

  // Cálculo da Paginação
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / ITEMS_PER_PAGE));
  const paginatedUsers = filteredUsers.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  const posicao = (u: any) => activeTab === 'chapters' ? `${u.total_chapters || 0} capítulos`
      : activeTab === 'ebd' ? `${(u.total_ebd_read || 0) + (u.total_thematic_read || 0)} estudos · ${u.ebd_attendance ? (u.ebd_attendance.p * 1 + u.ebd_attendance.a * 0.5) : 0} freq`
      : activeTab === 'quiz' ? `${u.quiz_points || 0} pontos`
      : `${u.duel_wins || 0} vitórias · ${u.duel_points || 0} XP`;
  const online = (u: any) => u.user_email && onlineEmails.has(u.user_email.toLowerCase().trim());
  const souEu = (u: any) => userProgress?.user_email === u.user_email;
  const avatarDe = (u: any) => souEu(u) ? (meuAvatar || avatarDoUsuario(u)) : avatarDoUsuario(u);
  const salvarAvatar = async (config: any) => {
      if (!userProgress?.id) return;
      try {
          // Campo novo: o avatar antigo continua guardado em "avatar"
          const salvo: any = await db.entities.ReadingProgress.update(userProgress.id, { avatar2: config });
          setMeuAvatar(config);
          onProgressUpdate?.({ ...userProgress, avatar2: config });
          setShowAvatar(false);
          if (salvo?._queued) onShowToast?.('Guardado no aparelho. Será enviado depois.', 'info');
          else onShowToast?.('Avatar salvo!', 'success');
      } catch (e) {
          onShowToast?.('Não foi possível salvar o avatar. Verifique a conexão.', 'error');
      }
  };
  const ouro = { background: 'linear-gradient(135deg,#EBD49A,#C29B52)', color: '#2A1204' };
  const inicial = (u: any) => formatUserName(u.user_name).charAt(0);

  // Pódio com os três primeiros (só na primeira página)
  const podio = page === 0 && paginatedUsers.length >= 3 ? paginatedUsers.slice(0, 3) : [];
  const lista = podio.length ? paginatedUsers.slice(3) : paginatedUsers;
  // x e y = centro do topo de cada bloco na imagem do pódio (fração da largura e da altura)
  const DEGRAUS = [
      { cor: '#F1D48A', x: .5, y: .5567, alt: .52, anim: 'pulo' },
      { cor: '#D5D9DE', x: .1883, y: .65, alt: .45, anim: 'aceno' },
      { cor: '#E0A274', x: .811, y: .7033, alt: .45, anim: 'continencia' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121111] pb-24">
        {selectedUser && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="absolute inset-0 bg-black/80" onClick={() => setSelectedUser(null)} />
                <div role="dialog" aria-label="Perfil do membro" className="relative w-full max-w-sm max-h-full overflow-y-auto rounded-3xl border-2 border-[#D9B66C] bg-white dark:bg-[#1F1C1B]">
                    <div className="h-24" style={{ background: 'linear-gradient(135deg,#3A1650,#6A2A7A)' }} />
                    <button onClick={() => setSelectedUser(null)} aria-label="Fechar" className="absolute top-2 right-2 w-11 h-11 rounded-full bg-black/50 text-white flex items-center justify-center"><X className="w-5 h-5" /></button>
                    <div className="px-4 pb-4 -mt-10 flex flex-col items-center">
                        <span className="relative w-20 h-20 rounded-full border-[3px] border-[#EBD49A] flex items-center justify-center font-cinzel font-extrabold text-3xl text-white" style={{ background: 'radial-gradient(circle at 35% 30%,#A8261B,#4A0C07)' }}>{inicial(selectedUser)}<AvatarImg config={avatarDe(selectedUser)} antigo={selectedUser.avatar} /></span>
                        <h2 className="mt-2 font-cinzel font-extrabold text-xl text-center text-gray-900 dark:text-white">{formatUserName(selectedUser.user_name)}</h2>
                        <span className="mt-1.5 text-xs font-bold px-3 py-1 rounded-full border border-[#D9B66C]/60 text-[#8B6A1F] dark:text-[#EBD49A]">{PRACA_GIL_ATIVA && selectedUser.church_unit === 'praca_gil' ? 'ADMA Praça Gil' : 'ADMA Sede (Vilar dos Teles)'}</span>
                        <div className="grid grid-cols-3 gap-2 w-full mt-3">
                            {[
                                { Icone: BookOpen, valor: selectedUser.total_chapters || 0, nome: 'Capítulos' },
                                { Icone: GraduationCap, valor: (selectedUser.total_ebd_read || 0) + (selectedUser.total_thematic_read || 0), nome: 'Estudos' },
                                { Icone: Brain, valor: selectedUser.quiz_points || 0, nome: 'Pontos' },
                            ].map(({ Icone, valor, nome }) => (
                                <div key={nome} className="rounded-2xl bg-gray-100 dark:bg-[#141212] p-2.5 text-center">
                                    <Icone className="w-5 h-5 mx-auto text-[#C5A059]" />
                                    <strong className="block font-cinzel text-lg text-gray-900 dark:text-white">{valor}</strong>
                                    <span className="text-[11px] text-gray-500">{nome}</span>
                                </div>
                            ))}
                        </div>
                        <h3 className="self-start mt-4 mb-2 font-cinzel font-bold text-sm text-[#8B6A1F] dark:text-[#D9B66C]">Medalhas e conquistas</h3>
                        <div className="self-start flex flex-wrap gap-2">
                            {getBadges(selectedUser).length > 0 ? getBadges(selectedUser).map((badge, i) => (
                                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D9B66C]/50 text-xs font-bold text-gray-800 dark:text-[#F5F1EC]">
                                    <badge.icon className={`w-3.5 h-3.5 ${badge.color}`} /> {badge.label}
                                </span>
                            )) : <p className="text-xs text-gray-400 italic">Nenhuma medalha ainda.</p>}
                        </div>
                        {userProgress && userProgress.user_email !== selectedUser.user_email && (
                            <button
                                onClick={async () => {
                                    try {
                                        await challengeService.sendInvite({
                                            senderEmail: userProgress.user_email,
                                            senderName: userProgress.user_name || 'Irmão ADMA',
                                            receiverEmail: selectedUser.user_email,
                                            receiverName: selectedUser.user_name || 'Irmão ADMA',
                                            book: 'Gênesis'
                                        });
                                        setSelectedUser(null);
                                        alert(`Convite de duelo enviado para ${selectedUser.user_name}!`);
                                    } catch(e) {
                                        alert('Erro ao enviar convite de duelo.');
                                    }
                                }}
                                className="mt-4 w-full h-12 rounded-full text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-95"
                                style={{ background: 'linear-gradient(135deg,#7F170F,#4A0C07)' }}
                            >
                                <Swords className="w-4 h-4 text-[#D9B66C]" /> Desafiar para duelo (1v1)
                            </button>
                        )}
                    </div>
                </div>
            </div>
        )}

        {showAvatar && (
            <Suspense fallback={<div className="fixed inset-0 z-[60] bg-[#121111] flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-[#D9B66C]" /></div>}>
                <AvatarCreator atual={meuAvatar} antigo={userProgress?.avatar} nome={formatUserName(userProgress?.user_name)} onClose={() => setShowAvatar(false)} onSave={salvarAvatar} />
            </Suspense>
        )}

        <ArenaLobbyModal
            isOpen={showArenaLobby}
            onClose={() => setShowArenaLobby(false)}
            currentUser={userProgress}
            onStartDuel={(invite) => {
                setShowArenaLobby(false);
                if (onStartDuel) onStartDuel(invite);
            }}
            onShowToast={onShowToast || ((msg, type) => alert(msg))}
        />

        <div className="sticky top-0 z-20 rounded-b-3xl text-white pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3 px-2 shadow-lg" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
            <div className="max-w-lg mx-auto flex items-center gap-1">
                <button onClick={onBack} aria-label="Voltar" className="w-11 h-11 flex items-center justify-center rounded-full active:scale-90"><ChevronLeft /></button>
                <h1 className="flex-1 font-cinzel font-extrabold text-xl text-[#EBD49A]">Ranking</h1>
                <button onClick={() => loadData(false)} disabled={loading} aria-label="Atualizar" className="w-11 h-11 flex items-center justify-center rounded-full active:scale-90">
                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>
        </div>

        <div className="px-4 pt-3 max-w-lg mx-auto space-y-3">
            <div className="relative min-h-[84px] rounded-[20px] overflow-hidden p-3.5 flex items-center gap-3 text-white border border-[#B8902F] bg-[#14080A]">
                <img src="/art/rank/duelo.webp" alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
                <div className="relative flex-1 min-w-0">
                    <strong className="block font-cinzel text-[15px] text-[#EBD49A]">Arena de Duelos</strong>
                    <span className="text-[11px] text-[#EDE3D6]">
                        {onlineEmails.size > 0 ? <><span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1" />{onlineEmails.size} online agora</> : 'Desafie um irmão'}
                    </span>
                </div>
                <button onClick={() => setShowArenaLobby(true)} className="relative h-11 px-5 shrink-0 rounded-full font-bold text-[13px] active:scale-95" style={ouro}>Entrar</button>
            </div>

            {userProgress?.id && (
                <button onClick={() => setShowAvatar(true)} className="w-full min-h-[56px] rounded-[20px] px-3 flex items-center gap-3 text-left bg-white dark:bg-[#1F1C1B] border border-[#C5A059]/50 active:scale-[0.98] transition-transform">
                    <span className="relative w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white" style={{ background: 'radial-gradient(circle at 35% 30%,#A8261B,#4A0C07)' }}><User className="w-5 h-5" /><AvatarImg config={meuAvatar} antigo={userProgress?.avatar} /></span>
                    <span className="flex-1 font-bold text-sm text-gray-900 dark:text-white">{meuAvatar ? 'Meu avatar' : 'Criar meu avatar bíblico'}</span>
                    <ChevronRight className="w-5 h-5 text-[#C5A059]" />
                </button>
            )}

            {PRACA_GIL_ATIVA && (
            <div className="flex gap-1.5">
                {([['sede', 'Sede'], ['praca_gil', 'Praça Gil'], ['all', 'Geral']] as const).map(([id, nome]) => (
                    <button key={id} aria-pressed={selectedUnit === id} onClick={() => setSelectedUnit(id)} className="flex-1 h-11 rounded-full border border-[#C5A059]/50 text-[13px] font-bold text-gray-700 dark:text-[#F5F1EC]" style={selectedUnit === id ? ouro : undefined}>{nome}</button>
                ))}
            </div>
            )}

            <div className="grid grid-cols-4 gap-1.5">
                {([['chapters', 'Bíblia', BookOpen], ['ebd', 'EBD', GraduationCap], ['quiz', 'Quiz', Brain], ['duels', 'Duelos', Swords]] as const).map(([id, nome, Icone]) => (
                    <button key={id} aria-pressed={activeTab === id} onClick={() => setActiveTab(id)} className={`h-[60px] rounded-[18px] flex flex-col items-center justify-center gap-1 text-xs font-bold ${activeTab === id ? 'bg-[#7F170F] text-white' : 'bg-white dark:bg-[#1F1C1B] border border-gray-200 dark:border-[#33302F] text-gray-600 dark:text-[#B9B2AC]'}`}>
                        <Icone className="w-5 h-5" /> {nome}
                    </button>
                ))}
            </div>

            <p className="text-center font-cormorant italic text-[17px] text-[#7F170F] dark:text-[#EBD49A]">
                {activeTab === 'chapters' && '"Lâmpada para os meus pés é a tua palavra..." (Sl 119:105)'}
                {activeTab === 'ebd' && '"Crescei na graça e no conhecimento..." (2 Pe 3:18)'}
                {activeTab === 'quiz' && '"Examinais as Escrituras..." (Jo 5:39)'}
                {activeTab === 'duels' && '"Combati o bom combate..." (2 Tm 4:7)'}
            </p>
            <p className="text-center text-[11px] text-gray-500">
                {filteredUsers.length} {filteredUsers.length === 1 ? 'membro' : 'membros'} · toque em um nome para ver as medalhas
            </p>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-16">
                    <Loader2 className="w-10 h-10 animate-spin text-[#7F170F] dark:text-[#D9B66C]" />
                    <p className="mt-2 text-sm text-gray-500">Sincronizando Ranking...</p>
                </div>
            ) : (
                <>
                    {podio.length > 0 && (
                        <div className="rounded-[22px] overflow-hidden border border-[#B8902F] bg-[#160A0C] shadow-lg">
                            <div className="relative w-full aspect-[12/11]">
                                <img src="/art/rank/podio.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
                                {[1, 0, 2].map(pos => {
                                    const u = podio[pos], d = DEGRAUS[pos], config = avatarDe(u);
                                    const temAvatar = config && typeof config === 'object';
                                    const inicialNoPodio = <span className="w-[64%] aspect-square mb-[2%] rounded-full border-[3px] flex items-center justify-center font-cinzel font-extrabold text-2xl text-white" style={{ borderColor: d.cor, background: 'radial-gradient(circle at 35% 30%,#A8261B,#4A0C07)' }}>{inicial(u)}</span>;
                                    return (
                                        <button key={u.user_email || pos} onClick={() => setSelectedUser(u)} aria-label={`${pos + 1}º lugar: ${formatUserName(u.user_name)}`}
                                            className="absolute w-[30%] -translate-x-1/2 flex items-end justify-center active:scale-95 transition-transform"
                                            style={{ left: `${d.x * 100}%`, top: `${(d.y - d.alt * .972) * 100}%`, height: `${d.alt * 100}%` }}>
                                            {temAvatar
                                                ? <AvatarCorpo config={config} antigo={u.avatar} anim={d.anim} reserva={inicialNoPodio} className="h-full w-auto max-w-none" />
                                                : inicialNoPodio}
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="flex px-1 pt-2 pb-2.5 text-center">
                                {[1, 0, 2].map(pos => {
                                    const u = podio[pos];
                                    return (
                                        <button key={u.user_email || pos} onClick={() => setSelectedUser(u)} className="flex-1 min-w-0 min-h-[44px] px-1">
                                            <strong className="block truncate font-cinzel text-[13px]" style={{ color: DEGRAUS[pos].cor }}>
                                                {online(u) && <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1" />}
                                                {formatUserName(u.user_name)}
                                            </strong>
                                            <span className="block truncate text-[10px] text-[#C9BFB8]">{souEu(u) ? 'VOCÊ · ' : ''}{posicao(u)}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        {lista.map((u, idx) => {
                            const lugar = page * ITEMS_PER_PAGE + idx + (podio.length ? 3 : 0) + 1;
                            return (
                                <button key={u.id || u.user_email || idx} onClick={() => setSelectedUser(u)} className={`w-full min-h-[60px] rounded-[18px] px-3 py-2 flex items-center gap-3 text-left bg-white dark:bg-[#1F1C1B] border active:scale-[0.98] transition-transform ${souEu(u) ? 'border-[#D9B66C] border-2' : 'border-gray-200 dark:border-[#33302F]'}`}>
                                    <strong className="w-7 shrink-0 text-center font-cinzel text-base text-[#8B6A1F] dark:text-[#D9B66C]">{lugar}</strong>
                                    <span className="relative w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-cinzel font-extrabold text-white" style={{ background: 'radial-gradient(circle at 35% 30%,#A8261B,#4A0C07)' }}>
                                        {inicial(u)}
                                        <AvatarImg config={avatarDe(u)} antigo={u.avatar} />
                                        {online(u) && <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-white dark:border-black" />}
                                    </span>
                                    <span className="flex-1 min-w-0">
                                        <strong className="block truncate text-sm text-gray-900 dark:text-white">{formatUserName(u.user_name)}</strong>
                                        <span className="block truncate text-[11px] text-gray-500 dark:text-[#B9B2AC]">{posicao(u)} · {u.church_unit === 'praca_gil' ? 'Praça Gil' : 'Sede'}</span>
                                    </span>
                                    {souEu(u) && <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full" style={ouro}>VOCÊ</span>}
                                </button>
                            );
                        })}
                        {filteredUsers.length === 0 && (
                            <div className="text-center py-10 text-gray-500">
                                <User className="w-14 h-14 mx-auto mb-2 opacity-40" />
                                <p>Nenhum dado registrado ainda.</p>
                                <p className="text-xs">Seja o primeiro a pontuar!</p>
                            </div>
                        )}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex justify-between items-center pt-2">
                            <button disabled={page === 0} onClick={() => { setPage(p => Math.max(0, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="h-11 px-5 rounded-full border border-[#C5A059]/50 text-sm font-bold text-[#8B6A1F] dark:text-[#D9B66C] disabled:opacity-30 flex items-center gap-1"><ChevronLeft className="w-4 h-4" /> Anterior</button>
                            <span className="text-xs font-bold text-gray-500">Página {page + 1} de {totalPages}</span>
                            <button disabled={page >= totalPages - 1} onClick={() => { setPage(p => Math.min(totalPages - 1, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="h-11 px-5 rounded-full border border-[#C5A059]/50 text-sm font-bold text-[#8B6A1F] dark:text-[#D9B66C] disabled:opacity-30 flex items-center gap-1">Próximo <ChevronRight className="w-4 h-4" /></button>
                        </div>
                    )}
                </>
            )}
        </div>
    </div>
  );
}
