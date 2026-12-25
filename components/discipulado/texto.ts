// Referências bíblicas e conferência do versículo decorado (sem IA)
export interface Trecho { livro: string; capitulo: number; de: number; ate: number }

const livroBib = (l: string) => (l === 'Salmo' ? 'Salmos' : l);

/** "João 3:16", "Salmo 1", "1 João 1:5 a 2:2", "Mateus 3:13-17 e 28:19", "Atos 2:38, 41; 8:36" */
export function lerReferencias(ref: string): Trecho[] {
    const out: Trecho[] = [];
    let livro = '';
    let cap = 0;
    for (const bloco of ref.split(/\s+e\s+|;\s*/)) {
        const m = bloco.match(/^\s*((?:[123]\s)?[A-Za-zÀ-ú]+)\s+(\d.*)$/);
        let resto = bloco.trim();
        if (m) { livro = livroBib(m[1]); resto = m[2]; cap = 0; }
        if (!livro) continue;
        const cruzado = resto.match(/^(\d+):(\d+)\s+a\s+(\d+):(\d+)$/);
        if (cruzado) {
            out.push({ livro, capitulo: +cruzado[1], de: +cruzado[2], ate: 176 });
            out.push({ livro, capitulo: +cruzado[3], de: 1, ate: +cruzado[4] });
            continue;
        }
        for (const parte of resto.split(/,\s*/)) {
            const v = parte.match(/^(?:(\d+):)?(\d+)(?:-(\d+))?$/);
            if (!v) continue;
            if (v[1]) cap = +v[1];
            if (!v[1] && !cap) { out.push({ livro, capitulo: +v[2], de: 1, ate: 176 }); continue; }
            out.push({ livro, capitulo: cap, de: +v[2], ate: +(v[3] || v[2]) });
        }
    }
    return out;
}

/** Acha referências no meio de um parágrafo, para virarem botão */
export const REGEX_REF = /((?:[123] )?(?:Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|Samuel|Reis|Crônicas|Esdras|Neemias|Ester|Jó|Salmos?|Provérbios|Eclesiastes|Cantares|Isaías|Jeremias|Lamentações|Ezequiel|Daniel|Oseias|Joel|Amós|Obadias|Jonas|Miqueias|Naum|Habacuque|Sofonias|Ageu|Zacarias|Malaquias|Mateus|Marcos|Lucas|João|Atos|Romanos|Coríntios|Gálatas|Efésios|Filipenses|Colossenses|Tessalonicenses|Timóteo|Tito|Filemom|Hebreus|Tiago|Pedro|Judas|Apocalipse) \d+:\d+(?:-\d+)?(?:(?:, |; )(?:\d+:)?\d+(?:-\d+)?(?![\d]* [A-ZÁ]))*)/g;

const palavras = (t: string) =>
    t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);

/** Quantas palavras do versículo a pessoa escreveu, na ordem (0 a 100) */
export function conferir(certo: string, digitado: string): number {
    const a = palavras(certo), b = palavras(digitado);
    if (!a.length) return 0;
    let ant = new Array(b.length + 1).fill(0);
    for (const p of a) {
        const atual = [0];
        for (let j = 1; j <= b.length; j++) atual[j] = p === b[j - 1] ? ant[j - 1] + 1 : Math.max(ant[j], atual[j - 1]);
        ant = atual;
    }
    return Math.round((100 * ant[b.length]) / Math.max(a.length, b.length));
}
