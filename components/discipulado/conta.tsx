import { feitosNaSessao } from './token';
// Conta do discipulado: guarda no servidor (privado) e mantém uma cópia no aparelho
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Lock, Loader2 } from 'lucide-react';

export interface Progresso { feitos: number[]; respostas: Record<number, string> }

export async function chamar(corpo: Record<string, unknown>) {
    const r = await fetch('/api/discipulado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.erro || 'Sem conexão. Tente de novo.'), { status: r.status });
    return j;
}

/** Ações do pastor. A senha é pedida uma vez e fica só enquanto o app estiver aberto. */
export async function pastor(acao: string, extra: Record<string, unknown> = {}) {
    let senha = sessionStorage.getItem('adma_pastor') || '';
    if (!senha) senha = window.prompt('Digite o seu PIN (administrador):') || '';
    if (!senha) return null;
    try {
        const r = await chamar({ acao, pastor: senha, ...extra });
        sessionStorage.setItem('adma_pastor', senha);
        return r;
    } catch (e) {
        sessionStorage.removeItem('adma_pastor');
        throw e;
    }
}

const lerLocal = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const gravarLocal = (k: string, v: string) => {
    try { localStorage.setItem(k, v); } catch {
        // armazenamento cheio: libera o cache de buscas e tenta de novo
        try { localStorage.removeItem('adma_search_cache'); localStorage.setItem(k, v); } catch { /* segue sem salvar */ }
    }
};

export interface ContaDisc {
    email: string;
    p: Progresso;
    gravar: (f: (a: Progresso) => Progresso) => void;
    pronto: boolean;
    carregando: boolean;
    precisaEntrar: boolean;
    batizado: boolean | null;
    turma: boolean;
    enviar: boolean;
    entrar: (senha: string) => Promise<void>;
    responderBatismo: (v: boolean) => void;
    enviarAoPastor: (v: boolean) => void;
}

export function useConta(email: string): ContaDisc {
    const kDados = `adma_disc_v1_${email}`, kToken = `adma_disc_token_${email}`, kPend = `adma_disc_pend_${email}`;
    const local = (): Progresso => { try { return { feitos: [], respostas: {}, ...JSON.parse(lerLocal(kDados) || '{}') }; } catch { return { feitos: [], respostas: {} }; } };
    const [p, setP] = useState<Progresso>(local);
    const [info, setInfo] = useState<{ batizado: boolean | null; turma: boolean; enviar: boolean }>(() => {
        try { return { batizado: null, turma: false, enviar: false, ...JSON.parse(lerLocal(kDados + '_info') || '{}') }; } catch { return { batizado: null, turma: false, enviar: false }; }
    });
    const [precisaEntrar, setPrecisa] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [vez, setVez] = useState(0);
    const fila = useRef(Promise.resolve());
    useEffect(() => { if (p.feitos.length) feitosNaSessao[email] = p.feitos; }, [email, p.feitos]);

    const mandar = useCallback((campos: Record<string, unknown>) => {
        fila.current = fila.current.then(async () => {
            const token = lerLocal(kToken);
            if (!token) return;
            try {
                await chamar({ acao: 'salvar', token, ...campos });
                if (campos.dados) gravarLocal(kPend, '');
            } catch (e: any) {
                if (campos.dados) gravarLocal(kPend, '1');
                if (e.status === 401) { gravarLocal(kToken, ''); setPrecisa(true); }
            }
        });
    }, [kToken, kPend]);

    const receber = useCallback((r: any) => {
        const meu = local();
        const nuvem: Progresso = r.dados;
        const pendente = !!lerLocal(kPend) || !r.batizado && r.batizado !== false;
        const junto: Progresso = {
            feitos: [...new Set([...nuvem.feitos, ...meu.feitos])],
            respostas: pendente ? { ...nuvem.respostas, ...meu.respostas } : { ...meu.respostas, ...nuvem.respostas },
        };
        gravarLocal(kDados, JSON.stringify(junto));
        setP(junto);
        const i = { batizado: r.batizado, turma: r.turma, enviar: r.enviar };
        gravarLocal(kDados + '_info', JSON.stringify(i));
        setInfo(i);
        if (JSON.stringify(junto) !== JSON.stringify(nuvem)) mandar({ dados: junto });
    }, [kDados, kPend, mandar]);

    useEffect(() => {
        const token = lerLocal(kToken);
        const pedido = token ? chamar({ acao: 'ler', token })
            : chamar({ acao: 'entrar', email }).then(r => { gravarLocal(kToken, r.token); return r; });
        pedido.then(receber, (e) => {
            if (e.status !== 401) return; // sem internet: segue com a cópia do aparelho
            gravarLocal(kToken, '');
            if (token) setVez(1); else setPrecisa(true);
        }).finally(() => setCarregando(false));
    }, [email, kToken, receber, vez]);

    const guardarInfo = (campos: Partial<typeof info>) => {
        setInfo(a => { const n = { ...a, ...campos }; gravarLocal(kDados + '_info', JSON.stringify(n)); return n; });
        mandar(campos);
    };

    return {
        email, p, precisaEntrar, carregando, ...info,
        pronto: !precisaEntrar && !carregando && info.batizado !== null && (!info.turma || info.enviar),
        gravar: f => setP(a => {
            const novo = f(a);
            gravarLocal(kDados, JSON.stringify(novo));
            gravarLocal(kPend, '1');
            mandar({ dados: novo });
            return novo;
        }),
        entrar: async senha => {
            const r = await chamar({ acao: 'entrar', email, senha });
            gravarLocal(kToken, r.token);
            setPrecisa(false);
            receber(r);
        },
        responderBatismo: v => guardarInfo({ batizado: v }),
        enviarAoPastor: v => guardarInfo({ enviar: v }),
    };
}

const botao = 'w-full min-h-[56px] rounded-2xl font-montserrat font-extrabold text-sm uppercase tracking-wide text-[#3a1a06] bg-gradient-to-b from-[#F6E3B0] to-[#C29B52] border border-[#8a6a2a] shadow-lg active:scale-[.98] disabled:opacity-40';
const botao2 = 'w-full min-h-[56px] rounded-2xl border-2 border-[#C29B52] font-montserrat font-bold text-sm';

/** Antes da trilha: confirmar senha, batismo e (na turma) aviso de envio */
export const Entrada: React.FC<{ conta: ContaDisc; voltar: () => void }> = ({ conta, voltar }) => {
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [indo, setIndo] = useState(false);
    const [temSenha, setTemSenha] = useState(true);

    useEffect(() => {
        if (conta.precisaEntrar) chamar({ acao: 'situacao', email: conta.email }).then(r => setTemSenha(r.temSenha), () => {});
    }, [conta.precisaEntrar, conta.email]);

    const entrar = async (e: React.FormEvent) => {
        e.preventDefault();
        setIndo(true); setErro('');
        try { await conta.entrar(senha); } catch (x: any) { setErro(x.message); }
        setIndo(false);
    };

    let titulo = '', corpo: React.ReactNode = null;
    if (conta.precisaEntrar) {
        titulo = temSenha ? 'Confirme que é você' : 'Crie uma senha';
        corpo = (
            <form onSubmit={entrar} className="space-y-3">
                <p className="font-cormorant text-xl">{temSenha ? 'Você já fez o discipulado em outro celular. Digite o seu PIN para trazer tudo para este.' : 'Ela protege o que você escrever no discipulado. Anote para não esquecer.'}</p>
                <input type="password" value={senha} onChange={e => setSenha(e.target.value)} aria-label="Senha" autoComplete="current-password" className="w-full min-h-[56px] rounded-2xl border-2 border-[#C29B52]/60 bg-white dark:bg-[#120d0a] px-4 text-lg" />
                {erro && <p role="alert" className="font-montserrat text-sm font-bold text-red-700 dark:text-red-300">{erro}</p>}
                <button type="submit" disabled={indo || !senha} className={botao}>{indo ? 'Conferindo…' : 'Entrar'}</button>
            </form>
        );
    } else if (conta.carregando) {
        corpo = <p className="flex justify-center gap-2 font-montserrat text-sm"><Loader2 className="w-5 h-5 animate-spin" /> Buscando o seu discipulado…</p>;
    } else if (conta.batizado === null) {
        titulo = 'Você já é batizado nas águas?';
        corpo = (
            <div className="space-y-3">
                <button type="button" onClick={() => conta.responderBatismo(true)} className={botao}>Sim, já sou batizado</button>
                <button type="button" onClick={() => conta.responderBatismo(false)} className={botao2}>Ainda não</button>
            </div>
        );
    } else {
        titulo = 'Turma de batismo';
        corpo = (
            <div className="space-y-3">
                <p className="font-cormorant text-xl">O professor colocou você na turma. Nesta turma, <b>as suas respostas são enviadas para ele</b>, inclusive as que você já escreveu.</p>
                <button type="button" onClick={() => conta.enviarAoPastor(true)} className={botao}>Concordo e quero continuar</button>
                <button type="button" onClick={voltar} className={botao2}>Agora não</button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto px-5 pt-6 pb-24">
            <button type="button" onClick={voltar} className="min-h-[48px] px-4 rounded-full border border-[#C29B52] font-montserrat text-sm font-bold flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Início</button>
            <div className="mt-6 rounded-3xl border border-[#C29B52]/60 bg-white/80 dark:bg-[#1b1410] p-5 shadow-md text-center">
                <span className="mx-auto mb-3 w-14 h-14 rounded-full bg-[#7F170F] border border-[#C29B52] flex items-center justify-center"><Lock className="w-7 h-7 text-[#F6E3B0]" /></span>
                <h2 className="font-cinzel font-extrabold text-2xl text-[#7F170F] dark:text-[#EBD49A] mb-3">{titulo}</h2>
                {corpo}
            </div>
        </div>
    );
};
