// Busca de palavras na Bíblia, sem IA: procura direto nos capítulos já gravados no banco.
// A Bíblia fica na memória da função; só a primeira busca depois de um tempo parado precisa carregá-la.
import { createClient } from '@supabase/supabase-js';
import { acharTema } from './_temas.js';

const LIVROS = 'gn ex lv nm dt js jz rt 1sm 2sm 1rs 2rs 1cr 2cr ed ne et job sl pv ec ct is jr lm ez dn os jl am ob jn mq na hc sf ag zc ml mt mc lc jo at rm 1co 2co gl ef fp cl 1ts 2ts 1tm 2tm tt fm hb tg 1pe 2pe 1jo 2jo 3jo jd ap'.split(' ');
const APELIDOS = { 'jó': 'job', atos: 'at' };
const VAZIAS = new Set('a o e as os um uma de da do das dos em no na nos nas que se com por para meu minha teu tua seu sua'.split(' '));

export const limpar = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function montarIndice(linhas) {
    const capitulos = new Map();
    for (const { id, verses } of linhas) {
        const m = /^bible_acf_(.+)_(\d+)$/.exec(id || '');
        if (!m || !Array.isArray(verses)) continue;
        const sigla = APELIDOS[m[1]] || m[1];
        const ordem = LIVROS.indexOf(sigla);
        const chave = ordem * 1000 + Number(m[2]);
        // se houver o mesmo capítulo com duas siglas, vale a oficial
        if (ordem < 0 || (capitulos.has(chave) && m[1] !== sigla)) continue;
        capitulos.set(chave, { sigla, capitulo: Number(m[2]), verses });
    }
    const indice = [];
    for (const chave of [...capitulos.keys()].sort((a, b) => a - b)) {
        const { sigla, capitulo, verses } = capitulos.get(chave);
        verses.forEach((texto, i) => { if (typeof texto === 'string') indice.push({ sigla, capitulo, versiculo: i + 1, texto, limpo: ` ${limpar(texto)} ` }); });
    }
    return indice;
}

export function procurar(indice, consulta, maximo = 40) {
    const frase = limpar(consulta);
    const todas = frase.split(' ').filter(Boolean);
    const fortes = todas.filter(p => !VAZIAS.has(p));
    const palavras = fortes.length ? fortes : todas;
    if (frase.length < 2) return { total: 0, itens: [] };
    const achados = [];
    for (const v of indice) {
        let nota = 0;
        if (v.limpo.includes(` ${frase} `)) nota = 3;                                  // trecho exato
        else if (palavras.every(p => v.limpo.includes(` ${p} `))) nota = 2;            // todas as palavras
        else if (palavras.every(p => v.limpo.includes(` ${p}`))) nota = 1;             // começo das palavras
        if (nota) achados.push({ v, nota });
    }
    achados.sort((a, b) => b.nota - a.nota); // dentro da mesma nota fica a ordem da Bíblia
    return { total: achados.length, itens: achados.slice(0, maximo).map(({ v: { limpo, ...v } }) => v) };
}

// Texto de referências específicas: "sl.23.1,jo.3.16"
export function porReferencia(indice, lista) {
    return String(lista).split(',').slice(0, 20).map(r => {
        const [sigla, c, v] = r.split('.');
        const achado = indice.find(x => x.sigla === sigla && x.capitulo === Number(c) && x.versiculo === Number(v));
        if (!achado) return null;
        const { limpo, ...resto } = achado;
        return resto;
    }).filter(Boolean);
}

let memoria = null;
async function carregar() {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY
    );
    const pagina = async (de) => {
        const { data, error } = await supabase.from('adma_content').select('id:data->>id, verses:data->verses')
            .eq('collection', 'bible_chapters').order('id').range(de, de + 499);
        if (error) throw error;
        return data || [];
    };
    const partes = await Promise.all([0, 500, 1000, 1500].map(pagina));
    return montarIndice(partes.flat());
}

export default async function handler(request, response) {
    try {
        const q = String(request.query?.q || '').slice(0, 120);
        if (!memoria) memoria = carregar().catch(e => { memoria = null; throw e; });
        const indice = await memoria;
        response.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
        const refs = String(request.query?.refs || '').slice(0, 400);
        if (refs) return response.status(200).json({ itens: porReferencia(indice, refs) });
        const tema = q && acharTema(q);
        if (tema) {
            const itens = porReferencia(indice, tema.refs.join(','));
            if (itens.length) return response.status(200).json({ tema: tema.nome, total: itens.length, itens });
        }
        return response.status(200).json(q ? procurar(indice, q) : { pronto: indice.length });
    } catch (error) {
        console.error('[Busca]', error);
        return response.status(500).json({ error: 'Busca indisponível.' });
    }
}
