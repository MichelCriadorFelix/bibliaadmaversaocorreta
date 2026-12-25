import React, { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { pastor } from '../discipulado/conta';
import { DIAS } from '../discipulado/dias';

/** Painel do pastor: quem está na turma de batismo, andamento e respostas enviadas */
export default function DiscipuladoPastor({ onShowToast }: { onShowToast: (m: string, t: 'success' | 'error' | 'info') => void }) {
    const [lista, setLista] = useState<any[] | null>(null);
    const [busca, setBusca] = useState('');
    const [aberto, setAberto] = useState('');
    const [indo, setIndo] = useState(false);

    const carregar = async () => {
        setIndo(true);
        try { const r = await pastor('pastor_lista'); if (r) setLista(r); } catch (e: any) { onShowToast(e.message, 'error'); }
        setIndo(false);
    };
    const turma = async (a: any) => {
        try {
            if (!(await pastor('pastor_turma', { userId: a.id, turma: !a.turma }))) return;
            setLista(l => l!.map(x => x.id === a.id ? { ...x, turma: !a.turma } : x));
        } catch (e: any) { onShowToast(e.message, 'error'); }
    };

    const t = busca.trim().toLowerCase();
    // sem busca: só quem já está na turma, fazendo ou que enviou
    const visiveis = (lista || []).filter(a => t ? String(a.nome).toLowerCase().includes(t) : a.turma || a.enviar || a.feitos > 0)
        .sort((a, b) => Number(b.turma) - Number(a.turma) || String(a.nome).localeCompare(String(b.nome)));

    return (
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl border border-[#C5A059]/30 overflow-hidden mt-8">
            <div className="bg-gradient-to-r from-[#8B0000] to-[#500000] p-4 text-white">
                <h2 className="font-cinzel font-bold text-lg flex items-center gap-2"><BookOpen className="w-6 h-6 text-[#C5A059]" /> Discipulado</h2>
            </div>
            <div className="p-4 space-y-3 text-gray-800 dark:text-gray-200">
                {!lista ? (
                    <button type="button" onClick={carregar} disabled={indo} className="w-full min-h-[48px] rounded-xl bg-[#8B0000] text-white font-bold text-sm disabled:opacity-50">{indo ? 'Abrindo…' : 'Abrir com a senha de administrador'}</button>
                ) : (<>
                    <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar pelo nome" aria-label="Buscar aluno" className="w-full min-h-[48px] rounded-xl border border-[#C5A059]/50 bg-transparent px-3 text-base" />
                    {!visiveis.length && <p className="text-sm opacity-70">{t ? 'Ninguém com esse nome.' : 'Ninguém na turma ainda. Busque pelo nome.'}</p>}
                    {visiveis.map(a => (
                        <div key={a.id} className="rounded-xl border border-[#C5A059]/40 p-3">
                            <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                    <p className="font-bold truncate">{a.nome}</p>
                                    <p className="text-xs opacity-70">{a.feitos} de 30 dias{a.batizado === false ? ' · não batizado' : ''}{a.turma && !a.enviar ? ' · ainda não aceitou' : ''}</p>
                                </div>
                                <button type="button" onClick={() => turma(a)} aria-pressed={a.turma} className={`shrink-0 min-h-[48px] px-3 rounded-xl text-xs font-bold border ${a.turma ? 'bg-emerald-700 border-emerald-700 text-white' : 'border-[#C5A059]'}`}>{a.turma ? '✓ Na turma' : 'Pôr na turma'}</button>
                            </div>
                            {a.respostas && Object.keys(a.respostas).length > 0 && (<>
                                <button type="button" onClick={() => setAberto(aberto === a.id ? '' : a.id)} className="min-h-[48px] text-sm font-bold text-[#8B0000] dark:text-[#EBD49A] flex items-center gap-1">Ver respostas <ChevronDown className="w-4 h-4" /></button>
                                {aberto === a.id && DIAS.filter(d => a.respostas[d.n]).map(d => (
                                    <div key={d.n} className="mb-3">
                                        <p className="text-xs font-bold uppercase opacity-70">Dia {d.n} · {d.tema}</p>
                                        <p className="text-sm italic">{d.pense}</p>
                                        <p className="text-base whitespace-pre-wrap border-l-4 border-[#C5A059] pl-2">{a.respostas[d.n]}</p>
                                    </div>
                                ))}
                            </>)}
                        </div>
                    ))}
                </>)}
            </div>
        </div>
    );
}
