import { PERSONAGENS, OUTROS_NOMES, Personagem } from './personagens';

export type Partida = { pistas: number; palpites: string[]; fim: null | 'acertou' | 'errou' };

const dois = (n: number) => String(n).padStart(2, '0');
export const hojeStr = (d = new Date()) => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
const diaNumero = (dia: string) => { const [a, m, d] = dia.split('-').map(Number); return Math.round(Date.UTC(a, m - 1, d) / 86400000); };
const INICIO = diaNumero('2026-12-25');
// Sorteio igual para todos os aparelhos: a cada dia entra um dos personagens que MENOS apareceram,
// então ninguém repete antes de todos terem saído o mesmo número de vezes.
const embaralho = (t: string) => {
    let h = 2166136261;
    for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
};
const isoDoDia = (k: number) => new Date(k * 86400000).toISOString().slice(0, 10);
const jaSorteado = new Map<string, number>();
export const personagemDoDia = (dia: string): Personagem => {
    let escolhido = jaSorteado.get(dia);
    if (escolhido === undefined) {
        const usos = PERSONAGENS.map(() => 0);
        usos[0] = 1; // 25/12/2026, o primeiro dia
        escolhido = 0;
        for (let k = INICIO + 1; k <= diaNumero(dia); k++) {
            const data = isoDoDia(k);
            const ativos = PERSONAGENS.map((p, i) => i).filter(i => !PERSONAGENS[i].desde || PERSONAGENS[i].desde! <= data);
            const menor = Math.min(...ativos.map(i => usos[i]));
            let vez = ativos.filter(i => usos[i] === menor);
            if (vez.length > 1) vez = vez.filter(i => i !== escolhido);
            escolhido = vez[embaralho(data) % vez.length];
            usos[escolhido]++;
        }
        jaSorteado.set(dia, escolhido);
    }
    return PERSONAGENS[escolhido];
};

const chave = (usuario: string) => `adma_quemsou_${usuario || 'visitante'}`;
const lerTudo = (usuario: string): Record<string, Partida> => { try { return JSON.parse(localStorage.getItem(chave(usuario)) || '{}'); } catch { return {}; } };
export const lerPartida = (usuario: string, dia: string): Partida => lerTudo(usuario)[dia] || { pistas: 1, palpites: [], fim: null };
export const gravarPartida = (usuario: string, dia: string, partida: Partida) => {
    try { localStorage.setItem(chave(usuario), JSON.stringify({ ...lerTudo(usuario), [dia]: partida })); } catch { /* sem espaço: segue só na tela */ }
};
export const sequencia = (usuario: string, dia: string) => {
    const tudo = lerTudo(usuario);
    let n = diaNumero(dia), total = 0;
    const de = (k: number) => new Date(k * 86400000).toISOString().slice(0, 10);
    if (tudo[dia]?.fim !== 'acertou') n--;
    while (tudo[de(n)]?.fim === 'acertou') { total++; n--; }
    return total;
};

export const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const TODOS = Array.from(new Set([...PERSONAGENS.map(p => p.nome), ...OUTROS_NOMES])).sort((a, b) => a.localeCompare(b, 'pt-BR'));
export const sugestoes = (texto: string, jaTentados: string[]) => {
    const t = semAcento(texto);
    if (t.length < 2) return [];
    return TODOS.filter(n => !jaTentados.includes(n) && semAcento(n).split(/[\s,]+/).some((parte, i, arr) => arr.slice(i).join(' ').startsWith(t))).slice(0, 6);
};
