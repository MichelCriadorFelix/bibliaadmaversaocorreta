import { useEffect, useRef, useState } from 'react';
import { db } from '../../services/database';

// Aula da EBD da semana: o professor define, todos abrem nela pelo início.
export type Aula = { book: string; chapter: number };
const ID = '00000000-0000-4000-8000-0000000eb0da';
const CHAVE = 'adma_aula_ebd';
const PADRAO: Aula = { book: 'Levítico', chapter: 9 };

export const lerAula = (): Aula => {
    try {
        const a = JSON.parse(localStorage.getItem(CHAVE) || 'null');
        if (a?.book && a?.chapter) return { book: a.book, chapter: Number(a.chapter) };
    } catch {}
    return PADRAO;
};
const guardar = (a: Aula) => { try { localStorage.setItem(CHAVE, JSON.stringify(a)); } catch {} };

export function useAulaEbd(
    abriuSemDestino: boolean, inicial: Aula,
    book: string, chapter: number,
    setBook: (b: string) => void, setChapter: (c: number) => void
) {
    const [aula, setAula] = useState<Aula>(inicial);
    const atual = useRef({ book, chapter });
    atual.current = { book, chapter };

    useEffect(() => {
        let vivo = true;
        db.entities.EbdAtual.list().then((r: any[]) => {
            const d = r?.find(x => x.id === ID);
            if (!vivo || !d?.book || !d?.chapter) return;
            const nova = { book: d.book, chapter: Number(d.chapter) };
            guardar(nova);
            setAula(nova);
            // Só muda a tela se a pessoa ainda não escolheu outro capítulo
            if (abriuSemDestino && atual.current.book === inicial.book && atual.current.chapter === inicial.chapter) {
                setBook(nova.book);
                setChapter(nova.chapter);
            }
        }).catch(() => {});
        return () => { vivo = false; };
    }, []);

    const definirAula = async (nova: Aula) => {
        await db.entities.EbdAtual.create({ id: ID, ...nova });
        guardar(nova);
        setAula(nova);
    };

    return { aula, definirAula };
}
