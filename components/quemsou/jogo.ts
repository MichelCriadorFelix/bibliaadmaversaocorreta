import { PERSONAGENS, OUTROS_NOMES, Personagem } from './personagens';

export type Partida = { pistas: number; palpites: string[]; fim: null | 'acertou' | 'errou' };

const dois = (n: number) => String(n).padStart(2, '0');
export const hojeStr = (d = new Date()) => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
const diaNumero = (dia: string) => { const [a, m, d] = dia.split('-').map(Number); return Math.round(Date.UTC(a, m - 1, d) / 86400000); };
const INICIO = diaNumero('2026-12-25');
export const personagemDoDia = (dia: string): Personagem => {
    const n = PERSONAGENS.length;
    return PERSONAGENS[(((diaNumero(dia) - INICIO) % n) + n) % n];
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
