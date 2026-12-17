import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Trophy, Medal, Crown, User, Loader2, BookOpen, GraduationCap, X, Flame, Star, Shield, RefreshCw, Brain, Swords, Users, Radio, Church, MapPin } from 'lucide-react';
import { db } from '../../services/database';
import { AnimatePresence, motion } from 'framer-motion';
import { challengeService } from '../../services/challengeService';
import { presenceService } from '../../services/presenceService';
import ArenaLobbyModal from '../modals/ArenaLobbyModal';
import { ChurchUnit, CHURCH_UNITS } from '../../constants';

export default function RankingView({ onBack, userProgress, onStartDuel, onShowToast }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'chapters' | 'ebd' | 'quiz' | 'duels'>('chapters');
  const userUnit: ChurchUnit = userProgress?.church_unit || 'sede';
  const [selectedUnit, setSelectedUnit] = useState<ChurchUnit | 'all'>(userUnit);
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

  const getPositionStyle = (index: number, isMe: boolean) => {
    let baseStyle = 'cursor-pointer transition-all border ';
    
    if (isMe) {
        baseStyle += 'ring-2 ring-[#C5A059] shadow-lg transform scale-[1.02] z-10 ';
    } else {
        baseStyle += 'hover:bg-gray-50 dark:hover:bg-gray-800 ';
    }

    switch (index) {
        case 0: return baseStyle + 'bg-gradient-to-r from-yellow-300 to-yellow-500 text-yellow-900 border-yellow-400';
        case 1: return baseStyle + 'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-900 border-gray-400';
        case 2: return baseStyle + 'bg-gradient-to-r from-orange-300 to-orange-400 text-orange-900 border-orange-400';
        default: return baseStyle + (isMe ? 'bg-[#F5F5DC] dark:bg-[#2a2a2a] border-[#C5A059]' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200');
    }
  };

  const getIcon = (index: number) => {
    switch (index) {
        case 0: return <Crown className="w-6 h-6 text-yellow-800" />;
        case 1: return <Medal className="w-6 h-6 text-gray-800" />;
        case 2: return <Medal className="w-6 h-6 text-orange-900" />;
        default: return <span className="font-cinzel font-bold text-lg w-6 text-center">{index + 1}</span>;
    }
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

  return (
    <div className="min-h-screen bg-[#F5F5DC] dark:bg-dark-bg transition-colors duration-300 pb-20">
        <AnimatePresence>
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-3 pt-[calc(env(safe-area-inset-top,0px)+0.75rem)] pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] md:p-6">
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/90" 
                        onClick={() => setSelectedUser(null)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                        className="bg-white dark:bg-[#1E1E1E] w-full max-w-sm rounded-2xl p-6 relative z-10 shadow-2xl border-2 border-[#C5A059]"
                    >
                        <button onClick={() => setSelectedUser(null)} className="absolute top-4 right-4 text-gray-500"><X /></button>
                        
                        <div className="flex flex-col items-center mb-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-[#8B0000] to-[#600018] rounded-full flex items-center justify-center mb-3 shadow-lg">
                                <span className="font-cinzel font-bold text-3xl text-white">
                                    {formatUserName(selectedUser.user_name).charAt(0)}
                                </span>
                            </div>
                            <h2 className="font-cinzel font-bold text-xl text-[#1a0f0f] dark:text-white text-center">
                                {formatUserName(selectedUser.user_name)}
                            </h2>
                            <div className="flex items-center gap-1.5 mt-1">
                                <span className="text-xs px-2.5 py-0.5 rounded-full font-cinzel font-bold bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30 flex items-center gap-1">
                                    <Church className="w-3 h-3" />
                                    {selectedUser.church_unit === 'praca_gil' ? 'ADMA Praça Gil' : 'ADMA Sede (Vilar dos Teles)'}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 mb-6">
                            <div className="bg-gray-100 dark:bg-black/30 p-2 rounded-lg text-center">
                                <BookOpen className="w-4 h-4 mx-auto text-[#8B0000] mb-1" />
                                <span className="block font-bold text-sm dark:text-white">{selectedUser.total_chapters || 0}</span>
                                <span className="text-[10px] text-gray-500">Caps</span>
                            </div>
                            <div className="bg-gray-100 dark:bg-black/30 p-2 rounded-lg text-center">
                                <GraduationCap className="w-4 h-4 mx-auto text-[#C5A059] mb-1" />
                                <span className="block font-bold text-sm dark:text-white">{(selectedUser.total_ebd_read || 0) + (selectedUser.total_thematic_read || 0)}</span>
                                <span className="text-[10px] text-gray-500">Estudos</span>
                            </div>
                            <div className="bg-gray-100 dark:bg-black/30 p-2 rounded-lg text-center">
                                <Brain className="w-4 h-4 mx-auto text-pink-600 mb-1" />
                                <span className="block font-bold text-sm dark:text-white">{selectedUser.quiz_points || 0}</span>
                                <span className="text-[10px] text-gray-500">Pts</span>
                            </div>
                        </div>

                        <h3 className="font-bold text-sm text-gray-500 uppercase mb-3 flex items-center gap-1">
                            <Medal className="w-4 h-4" /> Medalhas & Conquistas
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {getBadges(selectedUser).length > 0 ? (
                                getBadges(selectedUser).map((badge, i) => (
                                    <div key={i} className="flex items-center gap-1 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-full border border-gray-200 dark:border-gray-700">
                                        <badge.icon className={`w-3 h-3 ${badge.color}`} />
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{badge.label}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-xs text-gray-400 italic">Nenhuma medalha ainda.</p>
                            )}
                        </div>

                        {/* BOTÃO DESAFIAR PARA DUELO */}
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
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8B0000] to-[#500000] hover:from-[#a00000] hover:to-[#600000] text-white font-cinzel font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                            >
                                <Swords className="w-4 h-4 text-[#C5A059]" /> Desafiar para Duelo (1v1)
                            </button>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        {/* MODAL LOBBY DA ARENA DE DUELOS (USUÁRIOS ONLINE) */}
        <ArenaLobbyModal
            isOpen={showArenaLobby}
            onClose={() => setShowArenaLobby(false)}
            currentUser={userProgress}
            onStartDuel={(invite) => {
                setShowArenaLobby(false);
                if (onStartDuel) {
                    onStartDuel(invite);
                }
            }}
            onShowToast={onShowToast || ((msg, type) => alert(msg))}
        />

        {/* Header com Safe Area */}
        <div className="bg-[#8B0000] text-white p-4 pt-[calc(env(safe-area-inset-top)+1rem)] flex items-center justify-between sticky top-0 shadow-lg z-10">
            <div className="flex items-center gap-4">
                <button onClick={onBack}><ChevronLeft /></button>
                <h1 className="font-cinzel font-bold">Ranking Global</h1>
            </div>
            <button onClick={() => loadData(false)} disabled={loading} className="p-2 hover:bg-white/10 rounded-full transition-all active:scale-95">
                <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
            </button>
        </div>

        {/* BANNER ARENA DE DUELOS */}
        <div className="p-3.5 bg-gradient-to-r from-[#2a0505] via-[#4a0808] to-[#1a0202] text-white flex items-center justify-between border-b border-[#C5A059]/30 shadow-md">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-[#8B0000] flex items-center justify-center text-white shadow-md relative">
                    <Swords className="w-5 h-5" />
                    {onlineEmails.size > 0 && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#2a0505] animate-pulse" />
                    )}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <h4 className="font-cinzel text-xs font-black text-amber-300">Arena de Duelos (1v1)</h4>
                        {onlineEmails.size > 0 && (
                            <span className="text-[9px] bg-green-950/80 border border-green-500/40 text-green-400 font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                                {onlineEmails.size} {onlineEmails.size === 1 ? 'online' : 'online'}
                            </span>
                        )}
                    </div>
                    <p className="text-[10px] text-gray-300">
                        {onlineEmails.size > 0 
                            ? `${onlineEmails.size} irmão(s) com a Bíblia aberta agora` 
                            : 'Desafie irmãos online em tempo real'}
                    </p>
                </div>
            </div>
            <button
                onClick={() => setShowArenaLobby(true)}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#C5A059] to-amber-600 text-black font-cinzel font-black text-[11px] shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1"
            >
                <Users className="w-3.5 h-3.5" /> Entrar na Arena
            </button>
        </div>

        {/* SELETOR DE CONGREGAÇÃO: Sede (Vilar dos Teles) | Praça Gil | Geral */}
        <div className="bg-[#180a0a] border-b border-[#C5A059]/30 px-3 py-2 flex items-center justify-between gap-2 overflow-x-auto">
            <span className="text-[10px] font-cinzel font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5 shrink-0">
                <Church className="w-3.5 h-3.5 text-[#C5A059]" /> Unidade:
            </span>
            <div className="inline-flex items-center gap-1 p-0.5 bg-black/50 rounded-xl border border-white/10 shrink-0">
                <button
                    onClick={() => setSelectedUnit('sede')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-cinzel font-bold transition-all flex items-center gap-1.5 ${
                        selectedUnit === 'sede'
                            ? 'bg-[#8B0000] text-white shadow-md ring-1 ring-[#C5A059]'
                            : 'text-gray-400 hover:text-white'
                    }`}
                >
                    <span>Sede (Vilar dos Teles)</span>
                </button>
                <button
                    onClick={() => setSelectedUnit('praca_gil')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-cinzel font-bold transition-all flex items-center gap-1.5 ${
                        selectedUnit === 'praca_gil'
                            ? 'bg-[#8B0000] text-white shadow-md ring-1 ring-[#C5A059]'
                            : 'text-gray-400 hover:text-white'
                    }`}
                >
                    <span>Praça Gil</span>
                </button>
                <button
                    onClick={() => setSelectedUnit('all')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-cinzel font-bold transition-all flex items-center gap-1.5 ${
                        selectedUnit === 'all'
                            ? 'bg-[#C5A059] text-black font-black shadow-md'
                            : 'text-gray-400 hover:text-white'
                    }`}
                >
                    <span>Geral</span>
                </button>
            </div>
        </div>

        <div className="flex bg-white dark:bg-dark-card border-b border-[#C5A059]">
            <button 
                onClick={() => setActiveTab('chapters')}
                className={`flex-1 py-3 font-cinzel font-bold text-xs sm:text-sm flex flex-col justify-center items-center gap-1 transition-all ${activeTab === 'chapters' ? 'bg-[#8B0000] text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-[#8B0000]/10'}`}
            >
                <BookOpen className="w-5 h-5" /> Bíblia
            </button>
            <button 
                onClick={() => setActiveTab('ebd')}
                className={`flex-1 py-3 font-cinzel font-bold text-xs sm:text-sm flex flex-col justify-center items-center gap-1 transition-all ${activeTab === 'ebd' ? 'bg-[#C5A059] text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-[#C5A059]/10'}`}
            >
                <GraduationCap className="w-5 h-5" /> EBD
            </button>
            <button 
                onClick={() => setActiveTab('quiz')}
                className={`flex-1 py-3 font-cinzel font-bold text-xs sm:text-sm flex flex-col justify-center items-center gap-1 transition-all ${activeTab === 'quiz' ? 'bg-pink-700 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-pink-700/10'}`}
            >
                <Brain className="w-5 h-5" /> Quiz
            </button>
            <button 
                onClick={() => setActiveTab('duels')}
                className={`flex-1 py-3 font-cinzel font-bold text-xs sm:text-sm flex flex-col justify-center items-center gap-1 transition-all ${activeTab === 'duels' ? 'bg-amber-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-amber-600/10'}`}
            >
                <Swords className="w-5 h-5" /> Duelos
            </button>
        </div>

        <div className="p-4 max-w-lg mx-auto">
            {/* Banner de Identificação da Congregação e Independência do Ranking */}
            <div className="mb-4 p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-[#C5A059]/30 flex items-center justify-between gap-2 shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#8B0000] text-[#C5A059] flex items-center justify-center font-bold shrink-0">
                        <Church className="w-4 h-4" />
                    </div>
                    <div>
                        <h3 className="font-cinzel font-bold text-xs text-[#1a0f0f] dark:text-white flex items-center gap-1.5">
                            {selectedUnit === 'praca_gil' ? 'Ranking ADMA Praça Gil' : selectedUnit === 'sede' ? 'Ranking ADMA Sede' : 'Ranking Geral Ministério Ágape'}
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-[#C5A059]/20 text-[#C5A059] font-bold">
                                {filteredUsers.length} {filteredUsers.length === 1 ? 'membro' : 'membros'}
                            </span>
                        </h3>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400">
                            {selectedUnit === 'all'
                                ? 'Visualizando todos os membros de todas as congregações'
                                : 'Pontos de Bíblia, EBD e Quiz contam exclusivamente neste ranking'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Texto motivacional condicional */}
            <div className="bg-[#8B0000]/10 dark:bg-white/5 p-4 rounded-lg mb-6 text-center">
                <p className="font-cinzel font-bold text-[#8B0000] dark:text-[#ff6b6b] text-sm">
                    {activeTab === 'chapters' && '"Lâmpada para os meus pés é a tua palavra..." (Sl 119:105)'}
                    {activeTab === 'ebd' && '"Crescei na graça e no conhecimento..." (2 Pe 3:18)'}
                    {activeTab === 'quiz' && '"Examinais as Escrituras..." (Jo 5:39)'}
                    {activeTab === 'duels' && '"Combati o bom combate..." (2 Tm 4:7)'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Toque em um usuário para ver suas medalhas.
                </p>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 animate-in fade-in">
                    <Loader2 className="w-10 h-10 animate-spin text-[#8B0000] dark:text-[#ff6b6b]" />
                    <p className="mt-2 font-cinzel text-gray-500">Sincronizando Ranking...</p>
                </div>
            ) : (
                <>
                    <div className="space-y-3">
                        {paginatedUsers.map((u, idx) => {
                            const isMe = userProgress?.user_email === u.user_email;
                            const isOnline = u.user_email && onlineEmails.has(u.user_email.toLowerCase().trim());
                            const realPosition = (page * ITEMS_PER_PAGE) + idx;
                            
                            return (
                                <div 
                                    key={u.id || idx} 
                                    onClick={() => setSelectedUser(u)}
                                    className={`p-4 rounded-xl shadow-md flex items-center gap-4 ${getPositionStyle(realPosition, isMe)}`}
                                >
                                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center relative">
                                        {getIcon(realPosition)}
                                        {isOnline && (
                                            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-black" title="Online Agora" />
                                        )}
                                    </div>
                                    
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="font-cinzel font-bold truncate text-lg">
                                                {formatUserName(u.user_name)}
                                            </p>
                                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#C5A059] flex-shrink-0">
                                                {u.church_unit === 'praca_gil' ? 'Praça Gil' : 'Sede'}
                                            </span>
                                            {isMe && <span className="text-[10px] font-bold bg-[#C5A059] text-black px-1.5 rounded flex-shrink-0">VOCÊ</span>}
                                            {isOnline && !isMe && (
                                                <span className="text-[9px] font-bold bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30 px-1.5 py-0.2 rounded-full flex items-center gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Online
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs opacity-80 font-bold uppercase tracking-wider">
                                            {activeTab === 'chapters' && <><BookOpen className="w-3 h-3"/> {u.total_chapters || 0} Capítulos</>}
                                            {activeTab === 'ebd' && <><GraduationCap className="w-3 h-3"/> {(u.total_ebd_read || 0) + (u.total_thematic_read || 0)} Estudos | {(u.ebd_attendance ? (u.ebd_attendance.p * 1 + u.ebd_attendance.a * 0.5) : 0)} Freq</>}
                                            {activeTab === 'quiz' && <><Brain className="w-3 h-3"/> {u.quiz_points || 0} Pontos</>}
                                            {activeTab === 'duels' && <><Swords className="w-3 h-3"/> {u.duel_wins || 0} Vitórias | {u.duel_points || 0} XP</>}
                                        </div>
                                    </div>

                                    {realPosition === 0 && (
                                        <div className="text-xs font-bold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full animate-pulse border border-yellow-200">
                                            LÍDER
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        
                        {users.length === 0 && (
                            <div className="text-center py-10 opacity-50 dark:text-gray-400">
                                <User className="w-16 h-16 mx-auto mb-2 text-gray-300" />
                                <p>Nenhum dado registrado ainda.</p>
                                <p className="text-xs">Seja o primeiro a pontuar!</p>
                            </div>
                        )}
                    </div>

                    {/* CONTROLES DE PAGINAÇÃO */}
                    {totalPages > 1 && (
                        <div className="flex justify-between items-center mt-8 pt-4 border-t border-[#C5A059]/20 px-2">
                            <button 
                                disabled={page === 0} 
                                onClick={() => { setPage(p => Math.max(0, p - 1)); window.scrollTo({top: 0, behavior: 'smooth'}); }}
                                className="flex items-center gap-1 text-sm font-bold text-[#8B0000] dark:text-[#ff6b6b] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#8B0000]/10 px-3 py-2 rounded-lg transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" /> Anterior
                            </button>
                            
                            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                                Pág {page + 1} de {totalPages}
                            </span>

                            <button 
                                disabled={page >= totalPages - 1} 
                                onClick={() => { setPage(p => Math.min(totalPages - 1, p + 1)); window.scrollTo({top: 0, behavior: 'smooth'}); }}
                                className="flex items-center gap-1 text-sm font-bold text-[#8B0000] dark:text-[#ff6b6b] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#8B0000]/10 px-3 py-2 rounded-lg transition-colors"
                            >
                                Próximo <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    </div>
  );
}
