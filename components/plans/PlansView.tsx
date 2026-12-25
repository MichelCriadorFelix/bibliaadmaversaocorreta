import React, { useState, useEffect } from 'react';
import { ChevronLeft, Play, AlertTriangle, RefreshCw, Trophy, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { READING_PLANS, BIBLE_BOOKS, generateChapterKey } from '../../constants';
import { db } from '../../services/database';
import { addDays, differenceInDays, isAfter } from 'date-fns';
import { ActivePlan, UserProgress } from '../../types';
import { ARTES_PLANOS } from './artes';

interface PlansViewProps {
    onBack: () => void;
    onNavigate: (view: string, params: any) => void;
    userProgress: UserProgress;
    onProgressUpdate: (updated: UserProgress) => void;
    onShowToast?: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function PlansView({ onBack, onNavigate, userProgress, onProgressUpdate, onShowToast }: PlansViewProps) {
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [activePlanData, setActivePlanData] = useState<ActivePlan | null>(null);
  const [expandedBook, setExpandedBook] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  // Carrega os dados do plano ativo (se houver) quando um plano é selecionado
  useEffect(() => {
    if (selectedPlan && userProgress) {
        const found = userProgress.active_plans?.find((p: ActivePlan) => p.planId === selectedPlan.id);
        setActivePlanData(found || null);
        
        // Verifica se completou automaticamente ao abrir
        if (found && !found.isCompleted) {
            checkCompletion(selectedPlan, found);
        }
    }
  }, [selectedPlan, userProgress]);

  const startPlan = async () => {
    if (!selectedPlan || !userProgress || !userProgress.id || isStarting) return;
    
    setIsStarting(true);
    try {
        const newPlanData: ActivePlan = {
            planId: selectedPlan.id,
            startDate: new Date().toISOString(),
            isCompleted: false
        };

        const currentPlans = userProgress.active_plans || [];
        // Remove versão antiga se existir (restart)
        const filteredPlans = currentPlans.filter((p: ActivePlan) => p.planId !== selectedPlan.id);
        const newPlansList = [...filteredPlans, newPlanData];
        
        // 1. ATUALIZAÇÃO LOCAL IMEDIATA (UI Responsiva)
        setActivePlanData(newPlanData);
        
        // 2. PREPARAÇÃO DE PAYLOAD SEGURO (CRÍTICO: ENVIA OBJETO COMPLETO)
        const safePayload = {
            ...userProgress, // Espalha todas as props existentes
            active_plans: newPlansList,
            user_email: userProgress.user_email, // Redundância explícita para o Upsert
            user_name: userProgress.user_name    
        };

        // 3. SALVAMENTO NO BANCO (IndexedDB + API) with Strict Error Handling
        const updatedUser = await db.entities.ReadingProgress.update(userProgress.id, safePayload);
        
        // 4. NOTIFICA O APP GLOBAL
        if (updatedUser && onProgressUpdate) {
            onProgressUpdate(updatedUser);
        } else {
            onProgressUpdate(safePayload);
        }

        if (onShowToast) onShowToast("Plano iniciado! Prazo definido.", "success");

    } catch (error: any) {
        console.error("Erro ao iniciar plano:", error);
        // Exibe a mensagem real do erro (ex: "Sem internet", "Erro 500")
        const msg = error.message || "Não foi possível iniciar o plano. Verifique sua conexão.";
        if (onShowToast) onShowToast(msg, "error");
        else alert(msg);
        
        // Reverte estado local se falhou
        setActivePlanData(null);
    } finally {
        setIsStarting(false);
    }
  };

  const restartPlan = async () => {
    if (window.confirm("Deseja realmente reiniciar este plano? O prazo será renovado.")) {
        await startPlan();
        setExpandedBook(null);
    }
  };

  const checkCompletion = async (plan: any, planData: ActivePlan) => {
    if (!userProgress.id) return;

    // Verifica se todos os capítulos de todos os livros foram lidos
    let allRead = true;
    for (const bookName of plan.books) {
        const bookMeta = BIBLE_BOOKS.find(b => b.name === bookName);
        if (!bookMeta) continue;
        for (let i = 1; i <= bookMeta.chapters; i++) {
            const key = generateChapterKey(bookName, i);
            if (!userProgress.chapters_read.includes(key)) {
                allRead = false;
                break;
            }
        }
        if (!allRead) break;
    }

    if (allRead) {
        try {
            const currentPlans = userProgress.active_plans || [];
            const updatedPlans = currentPlans.map((p: ActivePlan) => {
                if (p.planId === plan.id) return { ...p, isCompleted: true, completedDate: new Date().toISOString() };
                return p;
            });
            
            // Payload seguro também na conclusão
            const safePayload = {
                ...userProgress,
                active_plans: updatedPlans,
                user_email: userProgress.user_email
            };

            // Tenta salvar na nuvem
            const updatedUser = await db.entities.ReadingProgress.update(userProgress.id, safePayload);
            
            if (updatedUser && onProgressUpdate) {
                onProgressUpdate(updatedUser);
            }
            
            setActivePlanData({ ...planData, isCompleted: true });
            triggerConfetti();
            if (onShowToast) onShowToast("Parabéns! Plano concluído e salvo na nuvem.", "success");

        } catch (error: any) {
            console.error("Erro ao salvar conclusão:", error);
            const msg = error.message || "Erro de conexão ao salvar conclusão.";
            if (onShowToast) onShowToast(msg, "error");
        }
    }
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  // Renderiza a grade de capítulos
  const renderChapterGrid = (bookName: string) => {
    const bookMeta = BIBLE_BOOKS.find(b => b.name === bookName);
    if (!bookMeta) return null;
    const chapters = Array.from({ length: bookMeta.chapters }, (_, i) => i + 1);
    return (
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2 px-3 pb-3">
            {chapters.map(chap => {
                const isRead = userProgress?.chapters_read?.includes(generateChapterKey(bookName, chap));
                return (
                    <button
                        key={chap}
                        onClick={(e) => { e.stopPropagation(); onNavigate('reader', { book: bookName, chapter: chap }); }}
                        className={`h-12 rounded-2xl border flex items-center justify-center text-base font-bold active:scale-95 ${isRead ? 'bg-[#2C6A3D] border-[#3E8A53] text-white' : 'bg-gray-50 dark:bg-[#141212] border-gray-200 dark:border-[#33302F] text-gray-700 dark:text-[#F5F1EC]'}`}
                    >
                        {chap}
                    </button>
                );
            })}
        </div>
    );
  };

  const cabecalho = (titulo: string, voltar: () => void) => (
    <div className="sticky top-0 z-20 rounded-b-3xl text-white pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3 px-2 shadow-lg" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
        <div className="max-w-lg mx-auto flex items-center gap-1">
            <button onClick={voltar} aria-label="Voltar" className="w-11 h-11 flex items-center justify-center rounded-full active:scale-90"><ChevronLeft /></button>
            <h1 className="flex-1 font-cinzel font-extrabold text-xl text-[#EBD49A] truncate">{titulo}</h1>
        </div>
    </div>
  );
  const arte = (id: string) => <span aria-hidden="true" className="absolute inset-0 [&>svg]:w-full [&>svg]:h-full" dangerouslySetInnerHTML={{ __html: ARTES_PLANOS[id] || '' }} />;
  const ouro = { background: 'linear-gradient(135deg,#EBD49A,#C29B52)', color: '#2A1204' };
  const percentual = (plan: any) => {
    let total = 0, lidos = 0;
    plan.books.forEach((bName: string) => {
        const b = BIBLE_BOOKS.find(x => x.name === bName);
        if (!b) return;
        total += b.chapters;
        for (let i = 1; i <= b.chapters; i++) if (userProgress?.chapters_read?.includes(generateChapterKey(b.name, i))) lidos++;
    });
    return total > 0 ? (lidos / total) * 100 : 0;
  };

  if (selectedPlan) {
    // Lógica de Prazo
    let isExpired = false;
    let daysLeft = selectedPlan.estimatedDays;
    let progress = 0;
    
    if (activePlanData) {
        const start = new Date(activePlanData.startDate);
        const deadline = addDays(start, selectedPlan.estimatedDays);
        const now = new Date();
        
        // Verifica expiração (só se não estiver completo)
        if (isAfter(now, deadline) && !activePlanData.isCompleted) {
            isExpired = true;
            daysLeft = 0;
        } else {
            daysLeft = Math.max(0, differenceInDays(deadline, now));
        }

        // Calcula progresso visual simples (baseado em capítulos lidos globais vs total do plano)
        let totalPlanChapters = 0;
        let readPlanChapters = 0;
        selectedPlan.books.forEach((bName: string) => {
            const b = BIBLE_BOOKS.find(x => x.name === bName);
            if (b) {
                totalPlanChapters += b.chapters;
                for(let i=1; i<=b.chapters; i++) {
                    if (userProgress.chapters_read.includes(generateChapterKey(b.name, i))) {
                        readPlanChapters++;
                    }
                }
            }
        });
        progress = totalPlanChapters > 0 ? (readPlanChapters / totalPlanChapters) * 100 : 0;
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121111] pb-24">
            {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="relative bg-white dark:bg-[#1F1C1B] p-8 rounded-3xl shadow-2xl text-center border-2 border-[#D9B66C]">
                        <Trophy className="w-20 h-20 mx-auto text-[#D9B66C] mb-4" />
                        <h2 className="font-cinzel font-extrabold text-2xl text-[#7F170F] dark:text-[#EBD49A]">PARABÉNS!</h2>
                        <p className="text-gray-600 dark:text-gray-300">Você concluiu o plano {selectedPlan.name}!</p>
                    </div>
                </div>
            )}

            {cabecalho(selectedPlan.name, () => setSelectedPlan(null))}

            <div className="px-4 pt-3 max-w-lg mx-auto space-y-3">
                <div className="rounded-[20px] overflow-hidden border border-[#8A6A38] bg-white dark:bg-[#1F1C1B]">
                    <div className="relative h-[120px] overflow-hidden">{arte(selectedPlan.id)}</div>
                    <div className="p-3.5 space-y-3">
                        <p className="text-[13px] text-gray-600 dark:text-[#EDE3D6]">{selectedPlan.description}</p>
                        {!activePlanData ? (
                            <>
                                <p className="text-xs font-bold text-[#8B6A1F] dark:text-[#D9B66C]">{selectedPlan.estimatedDays} dias · {selectedPlan.books.length} livros</p>
                                <button onClick={startPlan} disabled={isStarting} className="w-full h-[52px] rounded-full font-bold flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95" style={ouro}>
                                    {isStarting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
                                    {isStarting ? 'Salvando na nuvem...' : 'Iniciar plano'}
                                </button>
                            </>
                        ) : (
                            <>
                                {activePlanData.isCompleted ? (
                                    <div className="h-12 rounded-2xl border border-[#3E8A53] text-green-700 dark:text-[#7FD99A] flex items-center justify-center gap-2 font-bold"><Trophy className="w-5 h-5" /> Plano concluído</div>
                                ) : isExpired ? (
                                    <div className="h-12 rounded-2xl border border-red-400 text-red-600 dark:text-[#FFB0A6] flex items-center justify-center gap-2 font-bold"><AlertTriangle className="w-5 h-5" /> Prazo expirado</div>
                                ) : (
                                    <div>
                                        <div className="flex justify-between text-xs font-bold mb-1 dark:text-white">
                                            <span>Progresso {progress.toFixed(0)}%</span>
                                            <span className="text-[#8B6A1F] dark:text-[#D9B66C]">Restam {daysLeft} dias</span>
                                        </div>
                                        <div className="h-3 rounded-full bg-gray-200 dark:bg-[#3A3535] overflow-hidden"><div className="h-full" style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#EBD49A,#C29B52)' }} /></div>
                                    </div>
                                )}
                                {(isExpired || activePlanData.isCompleted) && (
                                    <button onClick={restartPlan} className="w-full h-[52px] rounded-full font-bold flex items-center justify-center gap-2 active:scale-95" style={ouro}><RefreshCw className="w-4 h-4" /> Recomeçar plano</button>
                                )}
                            </>
                        )}
                    </div>
                </div>

                <h3 className="font-cinzel font-bold text-[15px] text-[#8B6A1F] dark:text-[#D9B66C] pt-1">Livros do plano</h3>
                {isExpired && <p className="text-center text-red-500 text-sm font-bold">Reinicie o plano para continuar marcando capítulos.</p>}
                <div className={`space-y-2 ${isExpired ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
                    {selectedPlan.books.map((b: string) => {
                        const meta = BIBLE_BOOKS.find(x => x.name === b);
                        const lidos = meta ? Array.from({ length: meta.chapters }, (_, i) => i + 1).filter(c => userProgress?.chapters_read?.includes(generateChapterKey(b, c))).length : 0;
                        return (
                            <div key={b} className="rounded-[18px] border border-gray-200 dark:border-[#33302F] bg-white dark:bg-[#1F1C1B] overflow-hidden">
                                <button type="button" aria-expanded={expandedBook === b} onClick={() => setExpandedBook(expandedBook === b ? null : b)} className="w-full min-h-[56px] px-4 flex items-center gap-2 text-left">
                                    <strong className="flex-1 font-cinzel text-[15px] text-gray-900 dark:text-white">{b}</strong>
                                    <span className="text-xs text-gray-500 dark:text-[#B9B2AC]">{lidos}/{meta?.chapters || 0}</span>
                                    {expandedBook === b ? <ChevronUp className="w-5 h-5 text-[#C5A059]" /> : <ChevronDown className="w-5 h-5 text-[#C5A059]" />}
                                </button>
                                {expandedBook === b && renderChapterGrid(b)}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
  }

  // Lista de Planos (Menu Principal)
  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121111] pb-24">
        {cabecalho('Planos de Leitura', onBack)}
        <div className="px-4 pt-3 max-w-lg mx-auto space-y-3">
            {READING_PLANS.map(plan => {
                const active = userProgress?.active_plans?.find((p: ActivePlan) => p.planId === plan.id);
                const pct = active ? (active.isCompleted ? 100 : percentual(plan)) : 0;
                return (
                    <button key={plan.id} type="button" onClick={() => setSelectedPlan(plan)} className={`relative block w-full h-[160px] rounded-[20px] overflow-hidden text-left bg-[#1F1C1B] active:scale-[0.98] transition-transform ${active ? 'border-2 border-[#EBD49A]' : 'border border-[#8A6A38]'}`}>
                        {arte(plan.id)}
                        {active && (
                            <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full" style={active.isCompleted ? { background: '#2C6A3D', color: '#fff' } : ouro}>
                                {active.isCompleted ? 'CONCLUÍDO' : `EM ANDAMENTO · ${pct.toFixed(0)}%`}
                            </span>
                        )}
                        <span className="absolute inset-x-0 bottom-0 block px-3.5 pt-8 pb-3" style={{ background: 'linear-gradient(rgba(10,6,6,0),rgba(10,6,6,.92))' }}>
                            <strong className="block font-cinzel font-extrabold text-[17px] text-[#F6E2AE]">{plan.name}</strong>
                            <span className="block text-[11px] text-[#EDE3D6] truncate">{plan.description}</span>
                            <span className="block text-[11px] font-bold text-[#FFB0A6] mt-0.5">{plan.estimatedDays} dias</span>
                        </span>
                        {active && <span className="absolute left-0 bottom-0 h-1.5 bg-[#EBD49A]" style={{ width: `${pct}%` }} />}
                    </button>
                );
            })}
        </div>
    </div>
  );
}
