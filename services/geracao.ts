// Gerações em segundo plano (devocional, comentário e dicionário).
// Ficam fora das telas: sair da tela não cancela, o mesmo pedido não sai duas vezes e,
// se o app for fechado, na volta ele procura no banco o que o servidor salvou.
import { useEffect, useSyncExternalStore } from 'react';
import { db } from './database';
import { generateChapterKey } from '../constants';
import { tokenDoAparelho } from './senhaAdmin';

export type AlvoAula =
    | { tipo: 'lesson'; modo: 'student' | 'teacher'; book: string; chapter: number }
    | { tipo: 'thematic'; lessonId: string; titulo: string; tema?: any };

export type Alvo =
    | AlvoAula
    | { tipo: 'devotional'; date: string }
    | { tipo: 'commentary' | 'dictionary'; book: string; chapter: number; verse: number; verse_key: string };

export interface Tarefa {
    chave: string;
    alvo: Alvo;
    genId: string;
    inicio: number;
    status: 'gerando' | 'pronto' | 'erro';
    avisar: boolean;
    erro?: string;
    item?: any;
    // andamento das aulas (porcentagem, fase e registro), para a tela mostrar ao voltar
    percent?: number;
    msg?: string;
    log?: string[];
}

export const chaveDe = (a: Alvo) => a.tipo === 'devotional' ? `devotional:${a.date}`
    : a.tipo === 'lesson' ? `lesson:${a.modo}:${a.book}:${a.chapter}`
    : a.tipo === 'thematic' ? `thematic:${a.lessonId}`
    : `${a.tipo}:${a.verse_key}`;

const GUARDADAS = 'adma_geracoes';
// Tempo máximo que o servidor leva; depois disso, pedido de antes de fechar o app é dado como perdido
// Aulas são conduzidas pelo próprio aparelho: se o app fechou, não há o que esperar
const PRAZO: Record<Alvo['tipo'], number> = { devotional: 4 * 60000, commentary: 4 * 60000, dictionary: 5 * 60000, lesson: 0, thematic: 0 };

let tarefas: Tarefa[] = [];
let pedido: (Alvo & { n: number }) | null = null;
const ouvintes = new Set<() => void>();
const vendo = new Map<string, number>();

const avisarOuvintes = () => ouvintes.forEach(f => f());
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; };
const guardar = () => {
    try {
        // andando ou terminada sem a pessoa ter visto (o celular pode matar o app em segundo plano)
        const pendentes = tarefas.filter(t => t.status === 'gerando' || t.avisar)
            .map(({ alvo, genId, inicio, status, avisar, erro }) => ({ alvo, genId, inicio, status, avisar, erro }));
        localStorage.setItem(GUARDADAS, JSON.stringify(pendentes));
    } catch { /* sem espaço: só não retoma depois de fechar */ }
};
const trocar = (chave: string, muda: Partial<Tarefa>) => {
    tarefas = tarefas.map(t => t.chave === chave ? { ...t, ...muda } : t);
    guardar();
    avisarOuvintes();
};

export const tarefaDe = (chave: string | null) => tarefas.find(t => t.chave === chave);

export const buscarSalvo = async (alvo: Alvo, genId: string): Promise<any | null> => {
    try {
        if (alvo.tipo === 'lesson' || alvo.tipo === 'thematic') {
            const aulas = alvo.tipo === 'lesson'
                ? await db.entities.PanoramaBiblico.filter({ study_key: generateChapterKey(alvo.book, alvo.chapter) })
                : await db.entities.ThematicLessons.filter({ id: alvo.lessonId });
            return (aulas || []).find((i: any) => i.gen_id === genId) || null;
        }
        const lista = alvo.tipo === 'devotional'
            ? await db.entities.Devotional.filter({ date: alvo.date })
            : await (alvo.tipo === 'commentary' ? db.entities.Commentary : db.entities.Dictionary).filter({ verse_key: alvo.verse_key });
        return (lista || []).find((i: any) => i.gen_id === genId) || null;
    } catch { return null; }
};

const terminar = (chave: string, genId: string, muda: Partial<Tarefa>) => {
    const t = tarefaDe(chave);
    if (!t || t.genId !== genId || t.status !== 'gerando') return;
    trocar(chave, { ...muda, avisar: !vendo.get(chave) });
};

// Enquanto uma aula é gerada, pede para a tela não apagar (o celular suspende o app de tela apagada)
let trava: any = null;
const telaAcesa = async () => {
    const precisa = tarefas.some(t => t.status === 'gerando' && (t.alvo.tipo === 'lesson' || t.alvo.tipo === 'thematic'));
    try {
        if (precisa && (!trava || trava.released) && document.visibilityState === 'visible') trava = await (navigator as any).wakeLock?.request('screen');
        else if (!precisa && trava) { const t = trava; trava = null; await t.release(); }
    } catch { /* aparelho sem suporte */ }
};
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', telaAcesa);

export function progredir(alvo: Alvo, genId: string, muda: { percent?: number; msg?: string; linha?: string }) {
    const chave = chaveDe(alvo);
    const t = tarefaDe(chave);
    if (!t || t.genId !== genId || t.status !== 'gerando') return;
    const { linha, ...resto } = muda;
    tarefas = tarefas.map(x => x === t ? { ...t, ...resto, ...(linha ? { log: [...(t.log || []), linha] } : {}) } : x);
    avisarOuvintes();
}

export function iniciar(alvo: Alvo, executar: (genId: string) => Promise<any>) {
    const chave = chaveDe(alvo);
    if (tarefaDe(chave)?.status === 'gerando') return;
    const genId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    tarefas = [...tarefas.filter(t => t.chave !== chave), { chave, alvo, genId, inicio: Date.now(), status: 'gerando', avisar: false }];
    guardar();
    avisarOuvintes();
    telaAcesa();
    (async () => {
        try {
            const item = await executar(genId);
            terminar(chave, genId, { status: 'pronto', item });
        } catch (e: any) {
            console.error('[geração]', chave, e);
            const salvo = await buscarSalvo(alvo, genId); // o servidor pode ter salvo mesmo com a conexão caída
            terminar(chave, genId, salvo ? { status: 'pronto', item: salvo } : { status: 'erro', erro: e?.message || 'Falha na geração' });
        }
        telaAcesa();
    })();
}

// Pedidos que estavam andando quando o app foi fechado: só consulta o banco, nunca gera de novo
const conferir = async (chave: string, genId: string) => {
    const t = tarefaDe(chave);
    if (!t || t.genId !== genId || t.status !== 'gerando') return;
    const salvo = await buscarSalvo(t.alvo, genId);
    if (salvo) return terminar(chave, genId, { status: 'pronto', item: salvo });
    const idade = Date.now() - t.inicio;
    if (idade > 30 * 60000) { tarefas = tarefas.filter(x => x.chave !== chave); guardar(); avisarOuvintes(); return; }
    if (idade > PRAZO[t.alvo.tipo] && navigator.onLine) return terminar(chave, genId, { status: 'erro', erro: 'A geração não terminou depois que o app foi fechado. Tente de novo.' });
    setTimeout(() => conferir(chave, genId), 10000);
};

try {
    const antigas = JSON.parse(localStorage.getItem(GUARDADAS) || '[]');
    for (const a of antigas) {
        const chave = chaveDe(a.alvo);
        if (a.status !== 'gerando' && Date.now() - a.inicio > 24 * 3600000) continue;
        tarefas.push({ ...a, chave });
        if (a.status === 'gerando') setTimeout(() => conferir(chave, a.genId), 1500);
    }
} catch { /* lista estragada: ignora */ }

export const useTarefas = () => useSyncExternalStore(assinar, () => tarefas);

// A tela que está mostrando este conteúdo avisa aqui, para não aparecer o aviso por cima dela
export function useTarefa(chave: string | null) {
    const lista = useTarefas();
    const tarefa = lista.find(t => t.chave === chave);
    useEffect(() => {
        if (!chave) return;
        vendo.set(chave, (vendo.get(chave) || 0) + 1);
        return () => { vendo.set(chave, (vendo.get(chave) || 1) - 1); };
    }, [chave]);
    useEffect(() => {
        if (chave && tarefa?.avisar) trocar(chave, { avisar: false });
    }, [chave, tarefa?.avisar]);
    return tarefa;
}

export const fecharAviso = (chave: string) => trocar(chave, { avisar: false });
export const esquecer = (chave: string) => { tarefas = tarefas.filter(t => t.chave !== chave); guardar(); avisarOuvintes(); };
export const esquecerTudo = () => { tarefas = []; pedido = null; guardar(); avisarOuvintes(); };

// "Toque para ver": a tela de destino lê o pedido e abre o lugar certo
export const pedirAbrir = (alvo: Alvo) => { pedido = { ...alvo, n: Date.now() }; avisarOuvintes(); };
export const atenderPedido = () => { pedido = null; avisarOuvintes(); };
export const usePedido = () => useSyncExternalStore(assinar, () => pedido);

// Opções de segundo plano para o generateContent: o servidor salva; se a conexão cair, espera o registro aparecer
export function segundoPlano(alvo: Exclude<Alvo, AlvoAula>, genId: string, substituir: boolean, admin: boolean) {
    const dados = alvo.tipo === 'devotional'
        ? { tipo: alvo.tipo, date: alvo.date }
        : { tipo: alvo.tipo, book: alvo.book, chapter: alvo.chapter, verse: alvo.verse };
    const bg = {
        salvo: null as any,
        salvar: { ...dados, gen_id: genId, substituir, ...(admin ? { token: tokenDoAparelho() } : {}) },
        onSalvo: (item: any) => { bg.salvo = item; },
        recuperar: async (esperarAte: number) => {
            do {
                const achado = await buscarSalvo(alvo, genId);
                if (achado) { bg.salvo = achado; return true; }
                await new Promise(r => setTimeout(r, 5000));
            } while (Date.now() < esperarAte);
            return false;
        },
    };
    return bg;
}

// Reserva: se o servidor não salvou, o app salva como sempre, sem criar registro repetido nem apagar antes
export async function salvarNoApp(alvo: Exclude<Alvo, AlvoAula>, dados: any, substituir: boolean): Promise<any> {
    const tabela = alvo.tipo === 'devotional' ? db.entities.Devotional : alvo.tipo === 'commentary' ? db.entities.Commentary : db.entities.Dictionary;
    const criterio = alvo.tipo === 'devotional' ? { date: alvo.date } : { verse_key: alvo.verse_key };
    const existentes: any[] = (await tabela.filter(criterio)) || [];
    if (existentes.length && !substituir) return existentes[0];
    const id = existentes[0]?.id || `${alvo.tipo}_${alvo.tipo === 'devotional' ? alvo.date : alvo.verse_key}`;
    let salvo: any;
    try {
        salvo = await tabela.create({ ...(existentes[0] || {}), ...dados, id });
    } catch (e) {
        // outra pessoa criou no mesmo instante: fica o que está no banco
        const jaTem: any[] = substituir ? [] : (await tabela.filter(criterio)) || [];
        if (jaTem.length) return jaTem[0];
        throw e;
    }
    if (alvo.tipo === 'devotional') {
        for (const repetido of existentes.slice(1)) if (repetido.id && repetido.id !== id) await tabela.delete(repetido.id);
    }
    return salvo;
}
