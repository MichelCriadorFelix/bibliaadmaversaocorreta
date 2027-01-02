import { posicaoNoLivro } from './_livros.js';
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import { groundQuotes, getChapterTextACF, getReferencedPassagesACF } from "./_bibleGrounding.js";
import { getLexiconBlock } from "./_lexicon.js";
import { getJosephusPassage } from "./_primarySources.js";
import { salvarGerado } from "./_salvarGerado.js";
import { buscarFicha, blocoDados, numerosSemBase } from "./_dados.js";
import { chaveFonte, filtrarPerolasNaoConferidas, podeConferir, tirarCrases } from "./_perolas.js";

/**
 * CONFIGURAÇÃO PARA VERCEL SERVERLESS FUNCTIONS - LOAD BALANCER & TIMEOUT RESILIENT
 * Motor calibrado para Gemini 3.7 Flash com Thinking Budget e compartilhamento de estado via Supabase.
 */
export const config = {
  maxDuration: 300,
};

// Os 27 livros do Novo Testamento (grego) — usado para decidir se é seguro reduzir o
// thinkingLevel do dicionário (só é seguro no Antigo Testamento, onde não existe a divergência
// Textus Receptus x Nestle-Aland que existe no Novo Testamento grego).
const NEW_TESTAMENT_BOOKS = new Set([
    'mateus', 'marcos', 'lucas', 'joão', 'joao', 'atos', 'romanos',
    '1 coríntios', '1 corintios', '2 coríntios', '2 corintios',
    'gálatas', 'galatas', 'efésios', 'efesios', 'filipenses', 'colossenses',
    '1 tessalonicenses', '2 tessalonicenses', '1 timóteo', '1 timoteo', '2 timóteo', '2 timoteo',
    'tito', 'filemom', 'hebreus', 'tiago',
    '1 pedro', '2 pedro', '1 joão', '1 joao', '2 joão', '2 joao', '3 joão', '3 joao',
    'judas', 'apocalipse',
]);

function isNewTestamentBook(book) {
    if (!book) return true; // sem informação -> assume o caso mais seguro (NT, thinking completo)
    return NEW_TESTAMENT_BOOKS.has(String(book).toLowerCase().trim());
}

/**
 * INTEGRAÇÃO BOLLS.LIFE (bolls.life): busca o texto original REAL e verificado — Textus Receptus
 * (grego, Novo Testamento) e Westminster Leningrad Codex/Texto Masorético (hebraico, Antigo
 * Testamento) — antes de pedir pra IA "lembrar" o versículo de cabeça. API pública, gratuita, sem
 * chave. Resolve o problema descoberto no dicionário: pedir pra IA reconstruir o texto original de
 * memória é inconsistente (às vezes traz o Texto Majoritário certo, às vezes o texto crítico
 * errado, em qualquer nível de raciocínio) — buscar o texto real elimina essa loteria.
 */
const BOLLS_BASE = 'https://bolls.life';

// Ordem canônica dos 66 livros = bookid da bolls.life (índice 0 = bookid 1 = Gênesis).
const BOLLS_BOOK_ORDER = [
    'Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio', 'Josué', 'Juízes', 'Rute',
    '1 Samuel', '2 Samuel', '1 Reis', '2 Reis', '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias',
    'Ester', 'Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cantares', 'Isaías', 'Jeremias',
    'Lamentações', 'Ezequiel', 'Daniel', 'Oséias', 'Joel', 'Amós', 'Obadias', 'Jonas', 'Miquéias',
    'Naum', 'Habacuque', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias',
    'Mateus', 'Marcos', 'Lucas', 'João', 'Atos', 'Romanos', '1 Coríntios', '2 Coríntios',
    'Gálatas', 'Efésios', 'Filipenses', 'Colossenses', '1 Tessalonicenses', '2 Tessalonicenses',
    '1 Timóteo', '2 Timóteo', 'Tito', 'Filemom', 'Hebreus', 'Tiago', '1 Pedro', '2 Pedro',
    '1 João', '2 João', '3 João', 'Judas', 'Apocalipse',
];
const BOLLS_BOOK_ID_MAP = new Map(
    BOLLS_BOOK_ORDER.map((name, idx) => [
        name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''),
        idx + 1,
    ])
);

function getBollsBookId(book) {
    if (!book) return null;
    const key = String(book).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
    return BOLLS_BOOK_ID_MAP.get(key) || null;
}

async function fetchOriginalVerseText(book, chapter, verse) {
    const bookId = getBollsBookId(book);
    if (!bookId || !chapter || !verse) return null;
    const translation = isNewTestamentBook(book) ? 'TR' : 'WLC';
    try {
        const res = await fetch(`${BOLLS_BASE}/get-text/${translation}/${bookId}/${chapter}/?verses=${verse}`, { signal: AbortSignal.timeout(3000) });
        if (!res.ok) return null;
        const arr = await res.json();
        const match = Array.isArray(arr) ? arr.find(v => v.verse === Number(verse)) : null;
        const text = match?.text ? String(match.text).trim() : '';
        if (!text) return null;
        return { translation, text };
    } catch (e) {
        console.warn('[bolls.life] Falha na busca:', e.message);
        return null;
    }
}

/**
 * INTEGRAÇÃO SEFARIA (sefaria.org): busca o texto REAL e autêntico de fontes rabínicas/judaicas
 * (Talmud, Mishná, Midrash Rabbá, Fílon de Alexandria, Zohar) antes de pedir pra IA "lembrar" a
 * citação de memória — reduz o risco de citação inventada (referência errada ou conteúdo que não
 * bate com o que foi citado). API pública, gratuita, sem chave. Cobre a maioria das fontes mais
 * citadas nas Pérolas de Ouro do app (Talmud, Mishná, Midrash, Fílon); Josefo, Pais da Igreja e
 * historiadores clássicos não são cobertos pelo Sefaria e continuam usando o fluxo antigo (a IA
 * busca/lembra por conta própria).
 */
const SEFARIA_BASE = 'https://www.sefaria.org/api';

function parseSourceReferenceFromPrompt(promptText) {
    let text = (promptText || '').trim();
    let hiddenCommand = '';
    const refMatch = text.match(/Refer[êe]ncia:\s*(.+?)(?:\.\s*Instru[çc][ãa]o espec[íi]fica:\s*(.+))?$/i);
    if (refMatch) {
        text = refMatch[1].trim();
        if (refMatch[2]) hiddenCommand = refMatch[2].trim();
    }
    const commaIdx = text.indexOf(',');
    if (commaIdx === -1) return null;
    const source = text.slice(0, commaIdx).trim();
    const reference = text.slice(commaIdx + 1).trim();
    if (!source || !reference) return null;
    return { source, reference, hiddenCommand };
}

function buildSefariaQuery(source, reference) {
    const src = (source || '').toLowerCase();
    const ref = (reference || '').trim();
    if (!ref) return null;

    if (src.includes('talmud') && src.includes('jerusal')) {
        return `Jerusalem Talmud ${ref.replace(/^Tratado\s+/i, '')}`;
    }
    if (src.includes('talmud')) {
        return ref.replace(/^Tratado\s+/i, '');
    }
    if (src.includes('mishná') || src.includes('mishna')) {
        return `Mishnah ${ref.replace(/^Tratado\s+/i, '')}`;
    }
    if (src.includes('midrash') && /tan[hḥ]uma/i.test(src)) {
        // Formato já vem como "ParashaName N" (ex: "Bereshit 1", "Vayishlach 8")
        return `Tanhuma, ${ref}`;
    }
    if (src.includes('midrash') && /rabb?[áa]/i.test(src + ' ' + ref)) {
        const bookMap = {
            'gênesis': 'Bereshit', 'genesis': 'Bereshit',
            'êxodo': 'Shemot', 'exodo': 'Shemot',
            'levítico': 'Vayikra', 'levitico': 'Vayikra',
            'números': 'Bamidbar', 'numeros': 'Bamidbar',
            'deuteronômio': 'Devarim', 'deuteronomio': 'Devarim',
        };
        let clean = ref.replace(/Rabb?[áa]h?/i, '').trim();
        for (const [pt, he] of Object.entries(bookMap)) {
            const re = new RegExp(pt, 'i');
            if (re.test(clean)) { clean = clean.replace(re, he).trim(); break; }
        }
        return `${clean} Rabbah`.replace(/\s+/g, ' ').trim();
    }
    if (src.includes('fílon') || src.includes('filo de') || src.includes('philo')) {
        // Sefaria só reconhece o número do "Book" em algarismo romano (ex: "Book I"), não arábico.
        const toRoman = (n) => ({ 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI' })[n] || String(n);
        const workMap = [
            [/sobre as leis especiais/i, 'On the Special Laws, Book'],
            [/sobre a vida de moisés/i, 'On the Life of Moses, Book'],
            [/sobre a cria[çc][ãa]o/i, 'On the Creation'],
        ];
        for (const [rx, en] of workMap) {
            if (rx.test(ref)) {
                const m = ref.match(/(\d+)[.,:](\d+)/);
                if (!m) return null;
                const needsBookNumber = /Book$/.test(en);
                return needsBookNumber ? `${en} ${toRoman(Number(m[1]))}.${m[2]}` : `${en} ${m[2]}`;
            }
        }
        return null;
    }
    if (src.includes('zohar')) {
        // O Zohar no Sefaria é endereçado por parashá (ex: "Zohar, Emor"), não por volume/fólio —
        // extrai o nome da parashá da referência, ignorando "Volume N," ou números de fólio soltos.
        const parashaMatch = ref.match(/Parashat\s+([A-Za-zÀ-ÿ']+)/i) || ref.match(/^([A-Za-zÀ-ÿ']+)\b/);
        if (!parashaMatch) return null;
        return `Zohar, ${parashaMatch[1]}`;
    }
    if (src.includes('maimônides') || src.includes('maimonides')) {
        // Só cobrimos "Guia dos Perplexos" por enquanto — "Mishneh Torah" usa nomes de seção em
        // hebraico transliterado (ex: "Hilchot Klei HaMikdash") que não batem com os nomes em
        // inglês do Sefaria (ex: "Vessels"), precisaria de um dicionário grande pra mapear direito.
        if (/guia dos perplexos/i.test(ref)) {
            const m = ref.match(/(\d+)[.,:](\d+)/);
            return m ? `Guide for the Perplexed, Part ${m[1]}.${m[2]}` : null;
        }
        return null;
    }
    return null;
}

async function fetchFromSefaria(source, reference, { exata = false } = {}) {
    const query = buildSefariaQuery(source, reference);
    if (!query) return null;
    try {
        const nameRes = await fetch(`${SEFARIA_BASE}/name/${encodeURIComponent(query)}`, { signal: AbortSignal.timeout(4500) });
        if (!nameRes.ok) return null;
        const nameData = await nameRes.json();
        if (!nameData.is_ref || !nameData.ref) return null;
        const resolvedRef = nameData.ref;

        const fetchText = async (ref) => {
            const textRes = await fetch(`${SEFARIA_BASE}/v3/texts/${encodeURIComponent(ref)}?version=english`, { signal: AbortSignal.timeout(4500) });
            if (!textRes.ok) return null;
            const textData = await textRes.json();
            return textData?.versions?.[0]?.text || null;
        };

        let raw = await fetchText(resolvedRef);
        // Se o segmento exato não existir, tenta subir um nível (ex: livro/capítulo inteiro).
        // O Sefaria separa o último segmento com "." (Talmud/Mishná) ou espaço (Fílon/Josefo-like).
        if (!raw && !exata && /[.\s]\d+$/.test(resolvedRef)) {
            raw = await fetchText(resolvedRef.replace(/[.\s]\d+$/, ''));
        }
        if (!raw) return null;

        const flatten = (t) => Array.isArray(t) ? t.map(flatten).join('\n\n') : (typeof t === 'string' ? t.replace(/<[^>]+>/g, '') : '');
        const text = flatten(raw).trim();
        if (!text || text.length < 20) return null;

        return { ref: resolvedRef, text: text.slice(0, 6000) };
    } catch (e) {
        console.warn('[Sefaria] Falha na busca:', e.message);
        return null;
    }
}

// Trechos de Josefo (Whiston, no banco) pedidos pelo planejador para a ficha de dados
async function dadosDeJosefo(supabase, itens) {
    const achados = await Promise.all((itens || []).filter((i) => i?.josefo).slice(0, 3).map((i) => Promise.race([
        getJosephusPassage(supabase, 'Josefo', i.josefo, { exata: true }).catch(() => null),
        new Promise((ok) => setTimeout(ok, 4000, null).unref?.()),
    ])));
    return achados.filter(Boolean).map((r) => ({ titulo: r.ref, obra: 'Flávio Josefo, trad. Whiston', texto: r.text.replace(/\s+/g, ' ').slice(0, 1500) }));
}

// Busca o texto REAL das fontes sugeridas pelo planejador (banco e Sefaria; não gasta chamada de IA).
// Só entra a que tiver a localização exata encontrada; o resto não pode virar Pérola.
async function conferirFontes(supabase, candidatas) {
    const achadas = await Promise.all(candidatas.map(async (c) => {
        try {
            if (!podeConferir(c.autor, c.ref)) return null;
            const josefo = await getJosephusPassage(supabase, c.autor, c.ref, { exata: true });
            const r = josefo || await fetchFromSefaria(c.autor, c.ref, { exata: true });
            return r?.text ? { ...c, chave: chaveFonte(c.autor, c.ref), texto: r.text.replace(/\s+/g, ' ').slice(0, 4000) } : null;
        } catch { return null; }
    }).map((p) => Promise.race([p, new Promise((ok) => setTimeout(ok, 8000, null).unref?.())])));
    return achadas.filter(Boolean);
}

/**
 * Extrai a hierarquia de tópicos (#, ##, ###) de uma aula existente para preservar a ementa
 */
function extractLessonHeadings(text) {
  if (!text || typeof text !== 'string') return [];
  const headings = [];
  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^#{1,4}\s+/.test(trimmed)) {
      headings.push(trimmed);
    }
  }
  // Fallback para tags HTML caso o manuscrito use <h2> / <h3>
  if (headings.length === 0) {
    const regex = /<h([1-4])[^>]*>(.*?)<\/h\1>/gi;
    let match;
    while ((match = regex.exec(text)) !== null) {
      const level = Number(match[1]);
      const prefix = '#'.repeat(level);
      const content = match[2].replace(/<[^>]*>/g, '').trim();
      if (content) {
        headings.push(`${prefix} ${content}`);
      }
    }
  }
  return headings;
}

/**
 * Calcula o plano matemático e estrutural de volume por páginas (2 a 10 páginas).
 * Evita o estouro de palavras quando targetPages > 4:
 * 1) Define maxWords = pages * 600 (teto estrito da página, sem o antigo +15% que jogava 5 páginas para ~3.500+ palavras).
 * 2) Calcula dinamicamente o número exato de tópicos (##), parágrafos por tópico e palavras por tópico
 *    para que a soma das partes (Introdução + N Tópicos + Conclusão/Tipologia) bata exatamente dentro da meta,
 *    sem contradição matemática entre o limite por tópico e o mínimo da aula.
 */
function buildPageBudgetPlan(rawTargetPages, defaultPages = 4) {
  const parsed = parseInt(rawTargetPages, 10);
  const pages = Number.isFinite(parsed) ? Math.max(2, Math.min(10, parsed)) : defaultPages;
  const baseWordCount = pages * 600;
  // O modelo costuma passar ~20% do alvo; pedimos um teto menor para o resultado cair perto da meta real (600/página)
  // Medido: em 2 páginas o modelo passa ~38% do pedido; em 4 páginas ~16%. Por isso o teto pedido varia com o tamanho.
  // 5+ páginas já saíam certas (2.7k-3.1k de 3k): mantém o original. Só aulas curtas precisam de teto menor.
  const tier = pages <= 2 ? [0.74, 0.58] : pages <= 4 ? [0.88, 0.70] : [1.035, 0.965];
  const maxWords = Math.round(baseWordCount * tier[0]);
  const minWords = Math.round(baseWordCount * tier[1]);
  const idealWords = Math.round((minWords + maxWords) / 2);
  const wordCountTarget = `${minWords} a ${maxWords}`;

  let numTopicsMin = 3;
  let numTopicsMax = 5;
  let introWordsMin = 150;
  let introWordsMax = 220;
  let closingWordsMin = 130;
  let closingWordsMax = 180;

  if (pages === 2) {
    numTopicsMin = 3; numTopicsMax = 3;
    introWordsMin = 120; introWordsMax = 160;
    closingWordsMin = 100; closingWordsMax = 140;
  } else if (pages === 3) {
    numTopicsMin = 3; numTopicsMax = 4;
    introWordsMin = 140; introWordsMax = 190;
    closingWordsMin = 120; closingWordsMax = 160;
  } else if (pages === 4) {
    numTopicsMin = 3; numTopicsMax = 5;
    introWordsMin = 160; introWordsMax = 220;
    closingWordsMin = 130; closingWordsMax = 180;
  } else if (pages === 5) {
    numTopicsMin = 4; numTopicsMax = 5;
    introWordsMin = 180; introWordsMax = 240;
    closingWordsMin = 150; closingWordsMax = 200;
  } else if (pages === 6) {
    numTopicsMin = 4; numTopicsMax = 6;
    introWordsMin = 200; introWordsMax = 260;
    closingWordsMin = 160; closingWordsMax = 220;
  } else if (pages <= 8) {
    numTopicsMin = 5; numTopicsMax = 6;
    introWordsMin = 220; introWordsMax = 280;
    closingWordsMin = 180; closingWordsMax = 240;
  } else {
    numTopicsMin = 5; numTopicsMax = 7;
    introWordsMin = 240; introWordsMax = 300;
    closingWordsMin = 200; closingWordsMax = 260;
  }

  const avgTopics = (numTopicsMin + numTopicsMax) / 2;
  const fixedOverhead = ((introWordsMin + introWordsMax) / 2) + ((closingWordsMin + closingWordsMax) / 2);
  const bodyBudget = Math.max(600, idealWords - fixedOverhead);
  const wordsPerTopicAvg = Math.round(bodyBudget / avgTopics);
  const wordsPerTopicMin = Math.max(200, Math.round(wordsPerTopicAvg * 0.88));
  const wordsPerTopicMax = Math.round(wordsPerTopicAvg * 1.08);
  const numTopicsLabel = numTopicsMin === numTopicsMax ? `${numTopicsMax}` : `${numTopicsMin} a ${numTopicsMax}`;

  return {
    pages,
    baseWordCount,
    minWords,
    maxWords,
    idealWords,
    wordCountTarget,
    numTopicsMin,
    numTopicsMax,
    numTopicsLabel,
    introRange: `${introWordsMin} a ${introWordsMax}`,
    closingRange: `${closingWordsMin} a ${closingWordsMax}`,
    topicWordRange: `${wordsPerTopicMin} a ${wordsPerTopicMax}`,
    wordsPerTopicMax,
    bodyWords: Math.round(bodyBudget),
    topicAvg: wordsPerTopicAvg,
    topicHigh: Math.round(wordsPerTopicAvg * 1.5),
    topicLow: Math.max(150, Math.round(wordsPerTopicAvg * 0.6)),
  };
}

// Fases da geração por partes (planejador e escritor). Cada fase é uma chamada HTTP própria, para caber nos 300 s da Vercel.
const PIPELINE_TYPES = ['ebd_plan', 'ebd_part'];

// Modelos aceitos. O servidor NUNCA troca de modelo sozinho: usa exatamente o que foi pedido.
const ALLOWED_MODELS = new Set(['gemini-4-hydrogen', 'gemini-helium', 'gemini-3.8-flash', 'gemini-2.5-flash']);
const DEFAULT_MODEL = 'gemini-helium';
const isInteractionsModel = (m) => m === 'gemini-helium' || String(m).startsWith('gemini-4');

// Converte schemas com enums maiúsculos (OBJECT/ARRAY/STRING/INTEGER) para JSON Schema padrão da Interactions API
function normalizeSchemaForInteractions(node) {
    if (!node || typeof node !== 'object') return node;
    if (Array.isArray(node)) return node.map(normalizeSchemaForInteractions);
    const out = {};
    for (const [k, v] of Object.entries(node)) {
        if (k === 'type' && typeof v === 'string') {
            out.type = v.toLowerCase();
        } else if (k === 'properties' && v && typeof v === 'object') {
            const props = {};
            for (const [pk, pv] of Object.entries(v)) {
                props[pk] = normalizeSchemaForInteractions(pv);
            }
            out.properties = props;
        } else if (k === 'items' && v && typeof v === 'object') {
            out.items = normalizeSchemaForInteractions(v);
        } else {
            out[k] = v;
        }
    }
    return out;
}

// Teto de saída por nível de raciocínio nas aulas (o raciocínio divide o teto com o texto).
// Damos folga ampla para que o raciocínio nunca corte uma aula longa no meio.
function lessonOutputCap(level) {
    const l = String(level || '').toUpperCase();
    if (l === 'HIGH' || l === 'XHIGH') return 65536;
    if (l === 'MEDIUM') return 49152;
    return 32768;
}
// Degrau seguinte de raciocínio (usado quando a requisição trava: tenta de novo mais leve)
function lowerThinkingLevel(level) {
    const l = String(level || '').toUpperCase();
    if (l === 'XHIGH') return { level: 'HIGH', cap: lessonOutputCap('HIGH') };
    if (l === 'HIGH') return { level: 'MEDIUM', cap: lessonOutputCap('MEDIUM') };
    if (l === 'MEDIUM') return { level: 'LOW', cap: lessonOutputCap('LOW') };
    return null;
}
// Orçamento de raciocínio padrão das aulas = 24.576 tokens (máximo aceito pelo Gemini 2.5 Flash).
// No Helium e no Hydrogen (Interactions API) usa-se thinking_level (minimal/low/medium/high), sem thinkingBudget.
const LESSON_DEFAULT_THINKING_BUDGET = 24576;
const isHydrogenModel = (m) => String(m).startsWith('gemini-4');
// Até 3 chaves por chamada ao servidor: evita rajada de requisições por minuto
const KEYS_PER_CALL = 3;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function handler(request, response) {
  // --- CONFIGURAÇÃO DE CORS ---
  response.setHeader('Access-Control-Allow-Credentials', true);
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    // --- GESTÃO DE POOL DE CHAVES (LOAD BALANCER RESILIENTE) ---
    const rawKeys = [];
    
    // Captura explícita de variáveis padrão
    const standardKeys = [process.env.GEMINI_API_KEY, process.env.VITE_GEMINI_API_KEY, process.env.API_KEY, process.env.Biblia_ADMA_API];
    for (const k of standardKeys) {
        if (k && typeof k === 'string' && k.trim().length > 15) {
            rawKeys.push(k.trim());
        }
    }

    // Captura automática de TODAS as variáveis de ambiente que sejam chaves do Google Gemini (iniciam com AIza)
    for (const [keyName, val] of Object.entries(process.env)) {
        if (typeof val === 'string' && val.trim().startsWith('AIza') && val.trim().length > 30) {
            rawKeys.push(val.trim());
        }
    }
    
    // Fallback: Captura padrões numerados (ex: API_KEY_1, API_KEY_2...)
    for (let i = 1; i <= 100; i++) {
        const val = process.env[`API_KEY_${i}`];
        if (val && typeof val === 'string' && val.trim().length > 20 && !val.startsWith('vck_')) {
            rawKeys.push(val.trim());
        }
    }

    // 1. DEDUPLICAÇÃO DE CHAVES
    const uniqueKeys = Array.from(new Set(rawKeys.map(k => k.trim()))).filter(k => k.length > 10);

    if (uniqueKeys.length === 0) {
         return response.status(500).json({ 
             error: 'CONFIGURAÇÃO PENDENTE: Nenhuma Chave de API válida encontrada no ambiente.' 
         });
    }

    // 2. INSTANCIAÇÃO LAZY DO CLIENT SUPABASE (DENTRO DO HANDLER)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 
                        process.env.SUPABASE_SECRET_KEY ||
                        process.env.SUPABASE_ANON_KEY;
    const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

    const hashKey = (k) => crypto.createHash('sha256').update(k.trim()).digest('hex');
    // A cota diária do Google zera à meia-noite do Pacífico (05h em Brasília). Antes usava a data UTC e a chave
    // ficava marcada como esgotada até 21h de Brasília, mesmo depois de o Google já ter devolvido o limite.
    const getTodayStr = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });

    const withTimeout = async (promise, ms, timeoutMsg = 'TIMEOUT') => {
      let timer;
      const timeoutPromise = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(timeoutMsg)), ms);
      });
      try {
        return await Promise.race([promise, timeoutPromise]);
      } finally {
        clearTimeout(timer);
      }
    };

    let body = request.body;
    if (typeof body === 'string') {
        try {
            body = JSON.parse(body);
        } catch (e) {
            return response.status(400).json({ error: 'Corpo JSON inválido.' });
        }
    }

    const { 
        prompt, 
        schema, 
        taskType: requestedTaskType, 
        book,
        chapter,
        verse,
        themeTitle,
        moduleTitle,
        customInstructions,
        existingContent,
        depthLevel,
        targetPages,
        thinkingLevel,
        relevanceWeight,
        model: requestedModel,
        excludedKeyHashes = [],
        batchSize: requestedBatchSize 
    } = body || {};
    // Fases da geração por partes: por dentro herdam tudo do 'ebd' (raciocínio, streaming, texto ACF, rotação de chaves),
    // mas `pipelineKind` desliga a calibração de volume, as passadas de expansão/enxugar e (no plano) a conferência de citações.
    const pipelineKind = PIPELINE_TYPES.includes(requestedTaskType) ? requestedTaskType : null;
    const taskType = pipelineKind ? 'ebd' : requestedTaskType;
    let fontesConferidas = []; // escritor por partes: só estas podem virar Pérola de Ouro
    let baseDosNumeros = ''; // ficha de dados + texto bíblico (para registrar números sem base)

    const batchSize = requestedBatchSize !== undefined ? requestedBatchSize : (taskType === 'fetch_primary_source' ? 6 : 3);

    if (!prompt) return response.status(400).json({ error: 'O Prompt é obrigatório.' });

    const selectedModel = ALLOWED_MODELS.has(requestedModel) ? requestedModel : DEFAULT_MODEL;
    if (!global.__admaModelBlocked) global.__admaModelBlocked = new Map();   // hash|modelo -> até quando (404)
    if (!global.__admaKeyProject) global.__admaKeyProject = new Map();       // hash -> projeto Google
    if (!global.__admaProjectCooldown) global.__admaProjectCooldown = new Map(); // projeto -> até quando (429)

    // 3. CONSULTA DE ESTADO REMOTO NO SUPABASE (TABELA gemini_key_state)
    const keyHashes = uniqueKeys.map(k => hashKey(k));
    let remoteKeyStates = new Map();

    // Cache curto em memória: requisições seguidas na mesma instância não repetem a consulta ao banco
    const keyStateCacheId = keyHashes.join(',') + '#' + selectedModel;
    const cachedKeyState = globalThis.__admaKeyStateCache;
    if (cachedKeyState && cachedKeyState.id === keyStateCacheId && Date.now() - cachedKeyState.ts < 5000) {
      remoteKeyStates = cachedKeyState.map;
    } else if (supabase) {
      try {
        const queryPromise = supabase
          .from('gemini_key_state')
          .select('key_hash, exhausted_until, daily_exhausted_date, updated_at')
          // inclui as linhas "hash|modelo" (chave que o Google não libera mais para este modelo: 404), compartilhadas entre instâncias
          .in('key_hash', [...keyHashes, ...keyHashes.map(h => h + '|' + selectedModel)]);
        
        const { data, error } = await withTimeout(queryPromise, 2500, 'SUPABASE_READ_TIMEOUT');
        if (!error && Array.isArray(data)) {
          for (const row of data) {
            if (!row?.key_hash) continue;
            if (row.key_hash.includes('|')) {
              const until = row.exhausted_until ? new Date(row.exhausted_until).getTime() : 0;
              if (until > Date.now()) global.__admaModelBlocked.set(row.key_hash, until);
              continue;
            }
            remoteKeyStates.set(row.key_hash, row);
          }
          globalThis.__admaKeyStateCache = { id: keyStateCacheId, ts: Date.now(), map: remoteKeyStates };
        }
      } catch (e) {
        // Fallback silencioso para memória local
      }
    }

    // 4. VERIFICAÇÃO DE MEMÓRIA LOCAL E LIMPEZA DE EXPIRADAS
    if (!global.exhaustedKeys) {
        global.exhaustedKeys = new Map();
    }

    const now = Date.now();
    for (const [key, expireTime] of global.exhaustedKeys.entries()) {
        if (now > expireTime) {
            global.exhaustedKeys.delete(key);
        }
    }

    const todayStr = getTodayStr();
    const excludedSet = new Set(Array.isArray(excludedKeyHashes) ? excludedKeyHashes : []);

    const isKeyExhausted = (k) => {
      const h = hashKey(k);
      if (excludedSet.has(h)) return true;

      // 1. Memória local
      if (global.exhaustedKeys.has(k)) {
        const expireTime = global.exhaustedKeys.get(k);
        if (now < expireTime) return true;
      }
      // 2. Supabase remoto
      if (remoteKeyStates.has(h)) {
        const row = remoteKeyStates.get(h);
        if (row.daily_exhausted_date === todayStr) return true;
        if (row.exhausted_until && new Date(row.exhausted_until).getTime() > now) return true;
      }
      return false;
    };

    // 5. SELEÇÃO ALEATÓRIA INTELIGENTE E BALANCEADA (SMART HEALTH ROUTER)
    // Classifica as chaves em camadas para NUNCA insistir em chaves que bateram limite:
    
    // Tier 1: Chaves totalmente saudáveis (sem cooldown ativo, não esgotadas e não tentadas recentemente)
    const tier1HealthyKeys = uniqueKeys.filter(key => !isKeyExhausted(key));

    // Tier 2: Chaves cujo cooldown por minuto expirou ou que não têm bloqueio diário registrado
    const tier2RecoveringKeys = uniqueKeys.filter(key => {
        const h = hashKey(key);
        const row = remoteKeyStates.get(h);
        if (row?.daily_exhausted_date === todayStr) return false; // Bloqueio diário estrito
        if (global.exhaustedKeys.has(key)) {
            const exp = global.exhaustedKeys.get(key);
            if (now < exp) return false; // Ainda em cooldown local
        }
        return !tier1HealthyKeys.includes(key);
    });

    // Algoritmo de embaralhamento estocástico Fisher-Yates (aleatoriedade uniforme verdadeira)
    const shuffleArray = (arr) => {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    };

    // Chaves que o Google já recusou para ESTE modelo (404) ou cujo projeto está sem cota por minuto
    const usableForModel = (k) => {
        const h = hashKey(k);
        const blockedUntil = global.__admaModelBlocked.get(h + '|' + selectedModel);
        if (blockedUntil && now < blockedUntil) return false;
        const proj = global.__admaKeyProject.get(h);
        const projUntil = proj ? global.__admaProjectCooldown.get(proj) : null;
        if (projUntil && now < projUntil) return false;
        return true;
    };
    // Sorteio aleatório puro entre as chaves que NÃO estão em limite (nunca fila sequencial):
    // com muitas chaves, a chance de cair numa chave esgotada é baixa e pedidos simultâneos se espalham.
    const spreadByIdle = (arr) => shuffleArray(arr);

    // Monta a fila de candidatos priorizando as chaves saudáveis e menos usadas
    let candidateKeys = [
        ...spreadByIdle(tier1HealthyKeys.filter(usableForModel)),
        ...spreadByIdle(tier2RecoveringKeys.filter(usableForModel))
    ];

    // Fallback absoluto: se todas as chaves estiverem sob restrição, sorteia aleatoriamente de todo o pool
    if (candidateKeys.length === 0) {
        candidateKeys = shuffleArray(uniqueKeys.filter((k) => {
            const b = global.__admaModelBlocked.get(hashKey(k) + '|' + selectedModel);
            return !(b && now < b);
        }));
    }

    // FAST-FAILOVER INTELIGENTE NO SERVIDOR (ROTAÇÃO DE TODO O POOL):
    // Percorre todas as chaves disponíveis na fila de candidatos (ou o batchSize solicitado),
    // garantindo que nenhuma chave saudável do pool deixe de ser utilizada caso as primeiras falhem.
    const maxKeysInBatch = Math.max(1, Math.min(
        Number(requestedBatchSize) || KEYS_PER_CALL,
        KEYS_PER_CALL,
        candidateKeys.length || 1
    ));
    const keysToTryInThisInvocation = candidateKeys.slice(0, maxKeysInBatch);

            let systemInstruction = "Você é o Professor Michel Felix, teólogo Pentecostal Clássico e Erudito.";
            let enhancedPrompt = prompt;
            let dictionaryGrounded = false; // true quando o texto original real (bolls.life) foi injetado no prompt

            // --- LÓGICA DE BUSCA RÁPIDA ---
            if (taskType === 'assistente_chat') {
                systemInstruction = "Você é um buscador bíblico ultrarrápido. Retorne apenas os dados solicitados em JSON, sem explicações longas.";
            }
            // --- SUGESTÃO DE PONTOS DE ATENÇÃO POR CAPÍTULO (pré-preenche "Instruções Customizadas") ---
            else if (taskType === 'chapter_focus_suggestion') {
                // Quantidade de itens: se o professor já classificou o peso/relevância do capítulo
                // (botão Baixo/Médio/Alto na tela), respeitamos essa faixa fixa. Sem classificação,
                // deixamos a própria IA avaliar a densidade real do capítulo em vez de forçar sempre
                // "4 a 6" — um capítulo como Gênesis 1 ou Romanos 8 comporta muito mais do que uma
                // genealogia de transição.
                const itemCountInstruction = relevanceWeight === 'baixo'
                    ? 'liste de 2 a 3 itens curtos'
                    : relevanceWeight === 'alto'
                        ? 'liste de 6 a 10 itens curtos, aproveitando a riqueza real deste capítulo — não resuma demais, capítulos densos merecem mais pontos'
                        : relevanceWeight === 'medio'
                            ? 'liste de 4 a 6 itens curtos'
                            : 'avalie a densidade doutrinária/histórica/narrativa REAL deste capítulo específico antes de decidir quantos itens listar: se for um capítulo denso e rico (ex: Gênesis 1, Romanos 8, Apocalipse 1), pode listar de 6 a 10 itens; se for um capítulo mais simples, genealógico ou de transição, 2 a 3 itens honestos bastam — NUNCA force uma quantidade fixa que não reflita o que o capítulo realmente oferece';

                // MODO GUIA DO MESTRE: quando a aula do aluno já existe (existingContent), a
                // sugestão não deve mais apontar CONTEÚDO doutrinário pra explicar — isso já está
                // escrito na aula. Aqui o professor precisa de ESTRATÉGIA DE ENSINO: o que é mais
                // difícil de explicar em sala, quebra-gelo, ritmo de tempo e pergunta de debate,
                // sempre ancorados no que a aula do aluno REALMENTE contém (nunca invente conteúdo
                // que não esteja nela).
                const hasStudentLesson = Boolean(existingContent && existingContent.trim().length > 100);
                if (hasStudentLesson) {
                    systemInstruction = `Você é o Professor Michel Felix, Assistente Didático de Elite, especialista em transformar conteúdo teológico já pronto em ESTRATÉGIA DE SALA DE AULA para o professor de EBD.

                    Aqui sua única tarefa é SUGERIR, em tópicos curtos, pontos de atenção PEDAGÓGICOS para o professor que vai LECIONAR a aula abaixo (que já está pronta) — você NÃO deve sugerir mais conteúdo doutrinário pra explicar (isso já foi escrito), só estratégia de como ensinar bem o que já está ali.

                    ATENÇÃO — LINGUAGEM: escreva cada item em português simples e direto, pronto pra colar nas Instruções Customizadas do Guia do Mestre.`;
                    enhancedPrompt = `Leia a AULA DO ALUNO JÁ PRONTA abaixo (${book || ''} ${chapter || ''}) e ${itemCountInstruction} (uma linha cada, sem numeração, começando com "- ") de ESTRATÉGIA DE ENSINO para o professor que vai lecionar essa aula especificamente. Escolha, entre os que realmente se aplicarem a ESTE conteúdo (não force todos):

1. PONTO MAIS DIFÍCIL DE ENTENDER: qual trecho específico desta aula tende a confundir um aluno leigo, e uma analogia simples do dia a dia pra destravar esse ponto na explicação oral.
2. QUEBRA-GELO SUGERIDO: uma pergunta ou dinâmica de abertura ligada ao tema ESPECÍFICO desta aula (nunca genérica).
3. O QUE MERECE MAIS TEMPO EM SALA: qual tópico desta aula é o mais denso/importante e merece mais ênfase de tempo na fala do professor, versus o que pode passar mais rápido.
4. PERGUNTA DE DEBATE MAIS PROVOCATIVA: uma pergunta específica baseada nesta aula que geraria a melhor discussão entre os alunos.
5. RISCO DE CONFUSÃO NA EXPLICAÇÃO ORAL: se algum ponto desta aula é historicamente mal-entendido ou fácil de o professor explicar errado de improviso, avise o que reforçar.

REGRA DE OURO: TUDO deve estar ancorado no conteúdo REAL da aula abaixo — é PROIBIDO sugerir um ponto, analogia ou pergunta sobre algo que não está escrito nela.

Seja direto e específico desta aula — nada genérico. Sem introduções, sem saudações, sem numerar as categorias acima no texto final, vá direto para a lista de itens.

--- AULA DO ALUNO JÁ PRONTA ---
"""
${existingContent.substring(0, 6000)}
"""`;
                } else {
                systemInstruction = `Você é o Professor Michel Felix, teólogo Pentecostal Clássico e Erudito, operando sob a mesma lente doutrinária do motor principal (Arminiano, Pré-tribulacionista/Pré-milenista, Ortodoxo/Trinitariano, Pentecostal Continuísta, Apologeta Anti-heresias, Hermenêutica de Alta Precisão).

                Aqui sua única tarefa é SUGERIR, em tópicos curtos, pontos de atenção para OUTRO PROFESSOR que vai preparar a aula — você NÃO está escrevendo a aula em si, nem uma explicação teológica completa, só um mapa rápido do que vale a pena focar.

                ATENÇÃO — LINGUAGEM: essas notas costumam ser coladas quase palavra por palavra dentro da aula final (que é para uma turma leiga de EBD, não um seminário). Por isso, escreva CADA item já em português simples e direto, do jeito que se explica pra alguém que nunca estudou teologia — NUNCA em jargão acadêmico cru. Se precisar mencionar um conceito técnico (ex: culpa objetiva, hamartologia, intenção subjetiva) ou um termo em hebraico/grego, traduza-o na mesma frase em palavras do dia a dia (ex: em vez de "a culpa objetiva não é anulada pela intenção subjetiva do indivíduo", escreva "o erro continua sendo pecado mesmo que a pessoa não tivesse a intenção de pecar"). Evite palavras como "fulcral", "per se", "intrínseco" quando existe uma palavra comum que diz o mesmo.`;
                enhancedPrompt = `Para uma aula sobre ${book || ''} ${chapter || ''}, ${itemCountInstruction} (uma linha cada, sem numeração, começando com "- ") apontando o que merece atenção especial NESTE capítulo específico, já escritos em linguagem simples de EBD (veja a regra de linguagem acima). Escolha, entre os que realmente se aplicarem a este capítulo (não force todos, alguns capítulos não têm heresia associada, por exemplo):

1. TEMA DOUTRINÁRIO RELEVANTE: se o capítulo toca algum tema que está na lente doutrinária do sistema (ex: como a salvação funciona, o fim dos tempos, os dons espirituais, quem é Jesus), aponte que vale reforçar esse ponto na aula — sem escrever a explicação inteira, só sinalizar, em palavras simples.
2. INTERPRETAÇÃO ERRADA COMUM: se alguma passagem deste capítulo costuma ser mal interpretada ou usada por algum grupo pra defender algo fora do que a Bíblia realmente ensina, diga EM POUCAS PALAVRAS SIMPLES qual é esse erro e qual é a interpretação correta — pra o professor já saber que precisa esclarecer isso, sem citar nomes de heresias ou correntes teológicas como rótulo.
3. CURIOSIDADE HISTÓRICA: algo pouco óbvio sobre o contexto, costume, geografia ou achado arqueológico ligado ao capítulo, explicado de forma simples.
4. PALAVRAS-CHAVE NOS ORIGINAIS E SIGNIFICADO DE NOMES/LUGARES: aponte 1 ou 2 palavras-chave no hebraico/aramaico/grego ou nomes de personagens/lugares deste capítulo cujo significado original revele exatamente o que o autor quis transmitir e como os ouvintes da época entendiam aquilo — traduza e explique em linguagem simples do dia a dia.
5. ALGO QUE SOA ESTRANHO HOJE: um costume, lei ou detalhe do texto que parece estranho, chocante ou sem sentido pra um leitor moderno, e que se beneficia de uma explicação simples.
6. CONEXÃO HERMENÊUTICA E FONTES QUE ESCLAREÇAM: uma referência bíblica cruzada que pertença genuinamente ao mesmo contexto (a Bíblia explicando a própria Bíblia, sem forçar textos desconexos), ou uma fonte primária/judaica que ilumine o capítulo.
7. EXEMPLO OU RELATO BÍBLICO PRÁTICO (RIGOR HERMENÊUTICO E CONTEXTUAL — SEM FORÇAR): Se o capítulo traz um mandamento, doutrina, lei ou princípio (ex: pecados por ignorância de líderes/congregação, votos, sacerdócio, julgamentos), aponte onde esse princípio foi vivido, quebrado ou cumprido na prática em uma história das Escrituras (ex: o erro de Davi ao transportar a Arca em 1 Cr 13/15, o juramento precipitado de Saul em 1 Sm 14, a purificação de Josias em 2 Rs 22). ATENÇÃO CRÍTICA: A correspondência bíblica deve ser REAL, LEGÍTIMA e no CONTEXTO EXATO da passagem. É TERMINANTEMENTE PROIBIDO inventar, alucinar, espiritualizar forçadamente ou encaixar uma história fora de contexto só para ter um exemplo. Se não houver uma narrativa bíblica que ilustre com exatidão aquele ponto específico, NÃO invente nem force uma conexão artificial — a fidelidade ao texto bíblico prevalece sempre sobre o desejo de exemplificar.

Seja direto e específico deste capítulo — nada genérico que serviria para qualquer capítulo. Sem introduções, sem saudações, sem numerar as categorias acima no texto final (elas são só um guia interno seu), vá direto para a lista de itens.`;
                }
            }
            // --- SUGESTÃO DE PONTOS DE ATENÇÃO PARA AULAS TEMÁTICAS E TEOLOGIA SISTEMÁTICA ---
            else if (taskType === 'thematic_focus_suggestion') {
                const lessonTheme = themeTitle || book || prompt;
                const hasExisting = Boolean(existingContent && existingContent.trim().length > 100);
                const existingHeadings = hasExisting ? extractLessonHeadings(existingContent) : [];
                const hasHeadings = existingHeadings.length > 0;

                systemInstruction = `Você é o Professor Michel Felix, PhD em Teologia Sistemática e História Eclesiástica, operando sob a cosmovisão bíblica ortodoxa e as 7 Balizas Doutrinárias (Arminiana Clássica, Pré-milenista/Pré-tribulacionista, Ortodoxia Trinitariana, Pentecostal Continuísta, Hermenêutica Gramático-Histórica de Alta Precisão, Apologética Anti-heresias e Didática Acessível com efeito "Ah! Entendi!").

Sua tarefa é fornecer um MAPA ESTRATÉGICO DE PONTOS DE ATENÇÃO para a preparação ou aprimoramento da AULA TEMÁTICA / CURSO DE TEOLOGIA SISTEMÁTICA: "${lessonTheme}"${moduleTitle ? ` (Matéria: "${moduleTitle}")` : ''}.
Você NÃO está gerando a apostila completa agora, mas sim as diretrizes e a ementa de tópicos que orientarão o professor e a IA na redação/atualização da aula.

DIRETRIZ DE LINGUAGEM: Escreva os itens de forma clara, didática e direta de EBD/Teologia (traduza termos difíceis no próprio texto, sem jargões soltos sem explicação).`;

                if (hasExisting && hasHeadings) {
                    const headingsList = existingHeadings.join('\n');
                    enhancedPrompt = `A AULA SOBRE O TEMA "${lessonTheme}"${moduleTitle ? ` (Matéria: "${moduleTitle}")` : ''} JÁ POSSUI TEXTO REDIGIDO E EMENTA DEFINIDA.
Veja abaixo a lista completa e exata de tópicos e subtópicos que já fazem parte do manuscrito da aula:
"""
${headingsList}
"""

--- MANDATO DE PRESERVAÇÃO CURRICULAR (MUITO IMPORTANTE) ---
Em Teologia Sistemática, quando uma aula já possui texto com seus tópicos e subtópicos, a estrutura é a base curricular da matéria e NÃO PODE ser alterada, reduzida ou substituída por outros tópicos arbitrários.

Forneça sua resposta ESTRITAMENTE estruturada nas duas seções abaixo:

📌 ESTRUTURA DE TÓPICOS DA AULA (PRESERVAÇÃO OBRIGATÓRIA DA EMENTA):
Traga a lista completa de todos os tópicos (##) e subtópicos (###) que já fazem parte desta aula (conforme listados acima), mantendo a numeração e títulos originais, para que o professor veja claramente que toda a ementa está preservada e será respeitada.

🎯 PONTOS DE ATENÇÃO E DIRETRIZES DE APRIMORAMENTO (4 a 6 itens começando com "- "):
Aponte de 4 a 6 diretrizes estratégicas e cirúrgicas para enriquecer, atualizar e aprofundar essa aula DENTRO dessa grade existente de tópicos:
- ÊNFASE EXEGÉTICA E CONTEXTUAL: passagens e fundamentos bíblicos chave dentro dos tópicos da aula que merecem ênfase especial.
- FONTES PRIMÁRIAS E HISTÓRICAS RECOMENDADAS: historiadores antigos (Josefo, Pais da Igreja) ou documentos históricos pertinentes a esses tópicos.
- TERMOS ORIGINAIS E GLOSSÁRIO INTERATIVO: palavras em grego ou hebraico centrais nesta matéria para explicar no formato [[Palavra|Explicação didática]].
- PREVENÇÃO DE ERROS OU HERESIAS HISTÓRICAS: equívocos teológicos clássicos a refutar com clareza bíblica.
- APLICAÇÃO PRÁTICA PASTORAL: aplicação direta e transformadora dos ensinos desses tópicos para o dia a dia do aluno.

Seja direto, específico deste tema "${lessonTheme}". Sem saudações ou preâmbulos vazios.`;
                } else if (hasExisting && !hasHeadings) {
                    enhancedPrompt = `A AULA SOBRE O TEMA "${lessonTheme}"${moduleTitle ? ` (Matéria: "${moduleTitle}")` : ''} JÁ POSSUI TEXTO DE BASE.
Trecho inicial do texto existente da aula:
"""
${existingContent.substring(0, 4000)}
"""

--- MANDATO DE CONTINUIDADE ---
A aula já possui conteúdo iniciado. Não desvie do assunto nem descarte o texto inicial.

Forneça sua resposta estruturada nas duas seções abaixo:

📌 TÓPICOS CENTRAIS IDENTIFICADOS NO TEXTO (MANTER):
(Identifique e liste os pontos principais já abordados no texto para garantir a continuidade curricular).

🎯 PONTOS DE ATENÇÃO E DIRETRIZES DE APRIMORAMENTO (4 a 6 itens começando com "- "):
(Sugestões de complementação com fontes primárias, rigor bíblico contextual, termos originais com glossário e aplicação prática para enriquecer o texto existente).

Seja direto e específico do tema "${lessonTheme}". Sem saudações.`;
                } else {
                    // AULA NOVA (SEM TEXTO PRONTO)
                    enhancedPrompt = `ESTA É UMA NOVA AULA QUE AINDA NÃO POSSUI TEXTO: "${lessonTheme}"${moduleTitle ? ` (Matéria: "${moduleTitle}")` : ''}.
Como não há texto pré-existente, o professor precisa da PROPOSTA DE EMENTA COMPLETA estruturada sistematicamente para redigir ou gerar esta aula de Teologia Sistemática/EBD Temática.

Forneça sua resposta ESTRITAMENTE estruturada nas duas seções abaixo:

📌 PROPOSTA DE EMENTA CURRICULAR (TÓPICOS ## E SUBTÓPICOS ### RECOMENDADOS):
Proponha a divisão curricular completa e sistemática recomendada para esta aula, contendo:
- TÍTULO DA AULA (Use # TÍTULO)
- De 4 a 7 tópicos principais com '##' numerados e seus respectivos subtópicos com '###' cobrindo o tema doutrinário com profundidade teológica
- Tópico de Ilustração Didática
- Tópico de Aplicações Práticas para a Vida Cristã
- Conclusão

🎯 DIRETRIZES DOUTRINÁRIAS E PONTOS DE ATENÇÃO (4 a 6 itens começando com "- "):
- EIXO DOUTRINÁRIO CENTRAL: o fundamento teológico primordial e as passagens bíblicas chave desta aula.
- FONTES PRIMÁRIAS E HISTÓRICAS RECOMENDADAS: quais fontes da antiguidade (Josefo, concílios, Pais da Igreja) enriquecem este tema.
- TERMOS ORIGINAIS E CONCEITOS CHAVE: termos em hebraico/grego ou doutrinas que devem ser explicados de forma simples com glossário didático.
- INTERPRETAÇÕES ERRADAS OU HERESIAS: desvios teológicos ou históricos a serem prevenidos e refutados com rigor bíblico.
- APLICAÇÃO PRÁTICA: como a verdade desta doutrina transforma a conduta e a fé do aluno no dia a dia.

Seja direto, profundo e específico para o tema "${lessonTheme}". Sem saudações ou preâmbulos vazios.`;
                }
            }
            // --- GERADOR DE VERSÍCULOS BÍBLICOS DETALHADO ---
            else if (taskType === 'get_bible_verses') {
                systemInstruction = "Você é um servo e gerador extremamente fiel dos textos da Bíblia Sagrada na tradução ACF (Almeida Corrigida Fiel). Forneça todos os versículos do capítulo solicitado no livro especificado sob formato de array JSON contendo número do versículo e texto de cada versículo. Seja extremamente fiel à ortografia e redação da ACF em português brasileiro, mantendo exatamente o número correto de versículos do capítulo e os textos originais, sem cortes ou paráfrase.";
            }
            // --- LÓGICA DE BUSCA DE FONTES PRIMÁRIAS ---
            else if (taskType === 'fetch_primary_source') {
                const parsedSourceRef = parseSourceReferenceFromPrompt(prompt);
                let sefariaResult = parsedSourceRef
                    ? await fetchFromSefaria(parsedSourceRef.source, parsedSourceRef.reference)
                    : null;
                // Flávio Josefo: texto guardado no nosso banco (tradução de Whiston, domínio público)
                if (!sefariaResult && parsedSourceRef && supabase) {
                    try {
                        sefariaResult = await withTimeout(getJosephusPassage(supabase, parsedSourceRef.source, parsedSourceRef.reference), 4000, 'JOSEPHUS_TIMEOUT');
                    } catch (e) { sefariaResult = null; }
                }
                const specificInstruction = parsedSourceRef?.hiddenCommand || '';

                if (sefariaResult) {
                    // --- CAMINHO COM GROUNDING REAL (Sefaria): recorte cirúrgico e verificação de fólio ---
                    systemInstruction = `
                        ATUE COMO: Tradutor Erudito e Contextualizador Cirúrgico do Professor Michel Felix.

                        VOCÊ RECEBEU O TEXTO ORIGINAL (de fonte oficial verificada, referência: ${sefariaResult.ref}) da fonte solicitada. Se estiver em inglês, traduza fielmente para o português.
                        ATENÇÃO CRÍTICA SOBRE TAMANHO E RECORTE CIRÚRGICO:
                        Um fólio do Talmud, capítulo de Midrash ou seção histórica contém VÁRIOS debates e assuntos diferentes. É TERMINANTEMENTE PROIBIDO traduzir o fólio/capítulo inteiro ou despejar parágrafos sobre assuntos que não têm relação com o ponto citado na aula!

                        DIRETRIZES MANDATÓRIAS:
                        1. RECORTE CIRÚRGICO E CONCISÃO (MÁXIMO 1 A 2 PARÁGRAFOS CURTOS DE CITAÇÃO):
                           - Se houver uma "Instrução específica / Assunto da Pérola" na solicitação, localize e traduza APENAS o exato recorte (1 a 2 parágrafos curtos, cerca de 4 a 8 linhas) que trata especificamente desse assunto. Ignore completamente os demais debates do mesmo fólio.
                           - Se NÃO houver instrução específica, selecione e traduza APENAS o ensinamento principal mais célebre desse trecho em 1 a 2 parágrafos curtos (máximo 8 linhas). NUNCA traduza a página inteira.
                        2. VERIFICAÇÃO DE PRECISÃO DE FÓLIO/REFERÊNCIA (HONESTIDADE ACADÊMICA):
                           - Às vezes uma tradição rabínica real pertence a um fólio vizinho ou tratado correlato (ex: a famosa exegese da letra Bet fechada em três lados e aberta para a frente — "não indagues o que está acima, abaixo, antes ou depois" — consta na Mishná Hagigah 2:1 / Talmud Hagigah 11b e Bereshit Rabá 1:10, enquanto Hagigah 12a continua o debate da Criação com Adão e a luz primordial).
                           - Se a "Instrução específica" pedir um ensino real e autêntico que está no fólio/seção adjacente ou se o texto bruto do Sefaria trouxer a continuação imediata, traduza FIELMENTE a citação exata correspondente ao ensino solicitado na Instrução Específica (indicando entre colchetes a localização exata se for no fólio vizinho, ex: **[Talmud, Tratado Hagigah 12a / Mishná 2:1 (11b)]**), em vez de despejar páginas de outros assuntos aleatórios!
                        3. IDIOMA E CLAREZA: Toda a resposta em Português do Brasil culto, límpido e didático.
                        4. SEM SAUDAÇÕES OU METALINGUAGEM: Comece direto com o título/referência em negrito. NUNCA mencione as palavras "Instrução específica", "Comando oculto" ou "Sefaria".
                        5. ESTRUTURA MARKDOWN COMPACTA E ELEGANTE:
                           - **[Nome da Obra, Referência]**
                           - **Tradução em Português:** *"[Tradução fiel e concisa APENAS do trecho exato do assunto — máximo 1 a 2 parágrafos curtos]"*
                           - **Contexto Histórico e Aplicação:** (1 único parágrafo conciso de 4 a 6 linhas conectando diretamente esse recorte ao ensino bíblico).
                    `;
                    enhancedPrompt = `[RECORTE E TRADUÇÃO CIRÚRGICA DE FONTE PRIMÁRIA]:
Referência solicitada: "${parsedSourceRef.source}, ${parsedSourceRef.reference}"
${specificInstruction ? `Assunto / Recorte exato solicitado pela Pérola de Ouro (MÁXIMA PRIORIDADE — traduza APENAS o trecho referente a este ponto): "${specificInstruction}"` : 'Extraia e traduza apenas o trecho central mais relevante de forma concisa (1 a 2 parágrafos curtos).'}

TEXTO DE REFERÊNCIA (${sefariaResult.ref}):
"""
${sefariaResult.text}
"""

Retorne APENAS o recorte exato traduzido (1 a 2 parágrafos curtos) e 1 parágrafo curto de contexto histórico no formato Markdown especificado, sem traduzir assuntos paralelos do fólio.`;
                } else {
                    // --- CAMINHO DIRETO: busca cirúrgica focada exatamente no assunto da Pérola ---
                    systemInstruction = `
                        ATUE COMO: Bibliotecário de Fontes Primárias e Tradutor Erudito do Professor Michel Felix.

                        SEU OBJETIVO PRINCIPAL: Localizar a citação histórica, rabínica (Talmud, Mishná, Midrash), clássica (Flávio Josefo, Fílon, historiadores greco-romanos) ou patrística solicitada e fornecer a TRADUÇÃO CONCISA EM PORTUGUÊS (pt-BR) APENAS DO TRECHO EXATO citado na Pérola de Ouro.

                        DIRETRIZES MANDATÓRIAS DE CONCISÃO E PRECISÃO:
                        1. PROIBIÇÃO DE TEXTOS LONGOS: É TERMINANTEMENTE PROIBIDO traduzir páginas ou capítulos inteiros. Forneça APENAS o recorte específico (1 a 2 parágrafos curtos, cerca de 4 a 8 linhas) que trata do assunto solicitado.
                        2. FOCO CIRÚRGICO NO ASSUNTO SOLICITADO: Se houver uma "Instrução específica", traduza EXCLUSIVAMENTE a passagem que aborda esse ponto. NUNCA mencione a existência do comando oculto.
                        3. IDIOMA: 100% em Português do Brasil. NÃO inclua blocos em hebraico, grego ou latim.
                        0. HONESTIDADE ACADÊMICA (REGRA MÁXIMA): este texto NÃO foi conferido em fonte oficial; você depende só da sua memória. Se você NÃO tem certeza de que essa passagem EXATA existe nessa obra e nessa referência, NÃO invente nem reconstrua: responda somente com "**[Obra, Referência]**" seguido de "**Fonte não verificada:** não foi possível confirmar o texto exato desta passagem. Consulte a edição impressa ou o site da obra antes de citar." e, se souber, 1 frase do que a tradição geralmente atribui a esse autor sobre o tema, deixando claro que é um resumo. Jamais invente aspas, números de capítulo ou nomes de obras.
                        4. SEM SAUDAÇÕES: Inicie DIRETAMENTE com o título da obra e a referência em negrito.
                        5. ESTRUTURAÇÃO OBRIGATÓRIA EM MARKDOWN:
                           - **[Nome do Autor / Obra, Referência Exata]**
                           - **Tradução em Português:** *"[Trecho específico traduzido com fidelidade e concisão — 1 a 2 parágrafos curtos]"*
                           - **Contexto Histórico e Aplicação:** (1 único parágrafo conciso de 4 a 6 linhas explicando como essa citação ilumina o texto bíblico).
                    `;
                    enhancedPrompt = `[BUSCA E TRADUÇÃO CIRÚRGICA DE FONTE PRIMÁRIA]:
Referência solicitada: "${prompt}"

Retorne de forma concisa e cirúrgica em Português do Brasil (máximo 1 a 2 parágrafos curtos de tradução do recorte exato + 1 parágrafo curto de contexto):
**[Título da Obra e Referência]**
**Tradução em Português:** *"[Apenas o recorte exato traduzido com fidelidade e clareza]"*
**Contexto Histórico e Aplicação:** [1 parágrafo conciso conectando a citação ao texto bíblico]`;
                }
            }
            // --- LÓGICA ESPECÍFICA PARA MANUAL DO PROFESSOR ---
            else if (taskType === 'teacher_ebd' || taskType === 'upgrade_teacher_ebd') {
                const isUpgrade = taskType === 'upgrade_teacher_ebd';
                let depthInstruction = "";
                const pageBudget = buildPageBudgetPlan(targetPages, 3);
                const { pages, baseWordCount, minWords, maxWords, wordCountTarget, topicWordRange } = pageBudget;
                
                if (depthLevel === 'padrao') {
                    depthInstruction = "Mantenha o foco no essencial, fornecendo orientações práticas e diretas ao ponto.";
                } else if (depthLevel === 'estendido') {
                    depthInstruction = "Gere explicações e planos didáticos bem amparados com contexto histórico, conselhos práticos e recursos de fixação adicionais.";
                } else if (depthLevel === 'profundo') {
                    depthInstruction = "Profundidade teológica extrema integrada no resumo pedagógico. Inclua conexões com idiomas originais (grego/hebraico), termos em latim e exegese rebuscada adaptada para o professor explicar na lousa de forma que o aluno compreenda.";
                }

                let volumeInstruction = "";
                if (isUpgrade) {
                    volumeInstruction = `MANDATO DE VOLUME CIRÚRGICO (ALVO EXATO: ${wordCountTarget} PALAVRAS TOTAL): O usuário solicitou rigorosamente ${pages} páginas (~${baseWordCount} palavras). Cada seção principal deve ter cerca de ${topicWordRange} palavras. NÃO ultrapasse ${maxWords} palavras.`;
                } else {
                    volumeInstruction = `MANDATO DE VOLUME RIGOROSO (ALVO EXATO: ${wordCountTarget} PALAVRAS TOTAL): Enquadre o resumo e roadmap rigorosamente na meta de ${pages} páginas (~${baseWordCount} palavras), entre ${minWords} e ${maxWords} palavras totais (cerca de ${topicWordRange} palavras por seção principal). NUNCA exceda ${maxWords} palavras!`;
                }

                // Detecta se há uma aula extensa colada no prompt (como texto da lição do aluno)
                const isPastedLesson = prompt && (prompt.length > 350 || prompt.includes('##') || prompt.toLowerCase().includes('manuscrito') || prompt.toLowerCase().includes('student_content') || prompt.toLowerCase().includes('lição') || prompt.toLowerCase().includes('introdução'));

                if (isPastedLesson) {
                    systemInstruction = `ATUE COMO: Professor Michel Felix (Assistente Didático de Elite). Você está gerando ou atualizando um **GUIA DO MESTRE: RESUMO ESTRATÉGICO E CIRÚRGICO** baseado no texto/manuscrito da aula fornecido no prompt.

                    DIRETRIZES DE OURO CRÍTICAS:
                    1. NÃO crie uma aula paralela do zero, não reescreva a teoria inteira e não copie longamente o texto colado. O professor já tem o texto da aula; ele precisa de um MANUAL PEDAGÓGICO DE PALESTRAÇÃO.
                    2. Gere uma orientação didática polida com foco em: Como prender a atenção do aluno, como estruturar o tempo, explicações simplificadas de termos complexos e aplicações.
                    3. Respeite rigidamente a meta de tamanho solicitada (${pages} páginas, exatamente entre ${wordCountTarget} palavras totais).
                    
                    ESTRUTURA OBRIGATÓRIA DO GUIA DO MESTRE:
                    *   **Título Principal**: GUIA DO MESTRE: RESUMO E ROADMAP DA AULA
                    *   **1. RESUMO CIRÚRGICO & FOCO DE ENSINO (~15%)**:
                        - Parágrafo de síntese da grande verdade ensinada naquela aula específica.
                        - Objetivos de Aprendizado (Saber, Sentir, Praticar).
                    *   **2. ROADMAP PEDAGÓGICO (ROTEIRO COM DIVISÃO DE TEMPOS) (~35%)**:
                        - **Introdução & Quebra-Gelo (Sugerido: 10 mins)**: Pergunta engajadora ou dinâmica contextualizada com a aula.
                        - **Exposição dos Tópicos (Sugerido: 25 mins)**: Divisão estratégica de como abordar os tópicos principais da aula colada, adicionando notas de ênfase para prender o aluno.
                        - **Aplicações Práticas & Conclusão (Sugerido: 10 mins)**: Como encerrar de forma inesquecível.
                    *   **3. DENTRO DA MENTE DO ALUNO: PONTE DIDÁTICA (~20%)**:
                        - Como traduzir termos difíceis, nomes ou teorias teológicas daquela aula colada para ilustrações do cotidiano simples que qualquer crente entenda.
                    *   **4. PÉROLAS DE SABEDORIA & CURIOSIDADES HISTÓRICAS (~15%)**:
                        - Mistérios adicionais arqueológicos, culturais, rabínicos ou históricos que não estão explícitos na aula original, mas que enriquecem o repertório do professor ao falar daquele tema.
                    *   **5. PERGUNTAS DE OURO PARA DEBATE EM CLASSE (~15%)**:
                        - 3 a 5 perguntas desafiadoras baseadas na aula para o professor propor aos alunos, com a resposta ideal estruturada resumidamente entre parágrafos de forma oculta ou explicativa para o professor guiar os comentários.

                    INSTRUÇÃO DE PROFUNDIDADE: ${depthInstruction}
                    ${volumeInstruction}`;

                    if (isUpgrade) {
                        enhancedPrompt = `[MODO UPGRADE PEDAGÓGICO - RESUMO E ROADMAP DO PROFESSOR: EXATAMENTE ${wordCountTarget} PALAVRAS]: Analise a lição/artigo abaixo e o guia existente. Atualize e reestruture o Guia do Mestre para focar cirurgicamente no roteiro de dinâmica, ponte didática, pérolas de ilustração e cronograma.
                        
                        AULA / MANUSCRITO BASE & GUIA EXISTENTE:
                        """
                        ${prompt}
                        """`;
                    } else {
                        enhancedPrompt = `[MODO GUIA DO MESTRE - RESUMO E ROADMAP DO PROFESSOR: EXATAMENTE ${wordCountTarget} PALAVRAS]: Analise atentamente a aula colada abaixo e gere o Guia do Mestre baseado nela. Siga estritamente a estrutura do Padrão Ouro estabelecida (Resumo Cirúrgico, Roadmap de Tempos, Ponte Didática, Pérolas e Discussão em Classe).
                        
                        AULA / MANUSCRITO COLADO:
                        """
                        ${prompt}
                        """`;
                    }
                } else {
                    systemInstruction = `ATUE COMO: Professor Michel Felix (Assistente Didático de Elite). Você está gerando ou atualizando um MANUAL DE ENSINO E GUIA DO MESTRE de EBD. Seu papel é estruturar estratégias de aula práticas para que o instrutor lecione com excelência as Escrituras.
                    
                    ESTRUTURA COMPACTA:
                    1. ROTEIRO DE MINISTRAÇÃO (Roadmap temporal)
                    2. PONTES DIDÁTICAS DE CONEXÃO
                    3. PÉROLAS HISTÓRICAS E TEOLÓGICAS (Exegese aprofundada)
                    4. DICAS DE FIXAÇÃO E PERGUNTAS PARA DEBATE
                    
                    INSTRUÇÃO DE PROFUNDIDADE: ${depthInstruction}
                    ${volumeInstruction}`;

                    if (isUpgrade) {
                        enhancedPrompt = `[MODO UPGRADE PEDAGÓGICO - GUIA DO MESTRE: EXATAMENTE ${wordCountTarget} PALAVRAS]: Atualize o guia do mestre para ampliar as dinâmicas pedagógicas e pontes didáticas.
                        
                        CONTEÚDO EXISTENTE PARA UPGRADE:
                        """
                        ${prompt}
                        """`;
                    } else {
                        enhancedPrompt = `[MODO GUIA DO MESTRE - ALVO RIGOROSO: ${wordCountTarget} PALAVRAS]: Gere um guia estratégico de ministração de aula do professor para o seguinte tema/capítulo: "${prompt}". Seja conciso e não exceda este limite.`;
                    }
                }
            }
            // --- LÓGICA DE QUIZ (BLINDAGEM ANTI-ALUCINAÇÃO E FILTRO ESTRITO DE CONTEÚDO PRINCIPAL) ---
            else if (taskType === 'quiz_gen') {
                const extractMainLessonForQuiz = (rawText) => {
                    if (!rawText || typeof rawText !== 'string') return '';
                    const lines = rawText.split(/\r?\n/);

                    const isExcludedHeadingText = (headingText) => {
                        const clean = headingText
                            .replace(/^[#*>\-\s]+/, '')
                            .replace(/[*_]+/g, '')
                            .trim();
                        return /^(?:INTRODU[ÇC][ÃA]O|TIPOLOGIA|CONEX[ÃA]O\s+COM\s+(?:JESUS|CRISTO)|CURIOSIDADES?|ARQUEOLOGIA|P[ÉE]ROLAS?\s+DE\s+OURO|AP[ÊE]NDICE|DOSSI[ÊE]\s+ESPECIAL)/i.test(clean) ||
                            /\b(?:TIPOLOGIA\s*:?\s*CONEX[ÃA]O|CONEX[ÃA]O\s+COM\s+JESUS\s+CRISTO|CURIOSIDADES?\s+E\s+ARQUEOLOGIA|ARQUEOLOGIA\s+E\s+CURIOSIDADES?)\b/i.test(clean);
                    };

                    const isMainTopicH2 = (line) => {
                        const tr = line.trim();
                        if (!/^##\s+/.test(tr) || /^###/.test(tr)) return false;
                        return !isExcludedHeadingText(tr);
                    };

                    const hasMainTopicH2 = lines.some(isMainTopicH2);

                    const filterLines = (requireMainTopicStart) => {
                        const kept = [];
                        let seenMainTopic = !requireMainTopicStart;
                        let inExcludedSection = false;

                        for (const rawLine of lines) {
                            const tr = rawLine.trim();
                            if (!tr) {
                                if (seenMainTopic && !inExcludedSection && kept.length > 0 && kept[kept.length - 1] !== '') {
                                    kept.push('');
                                }
                                continue;
                            }

                            if (/^#\s+/.test(tr) || /^PANOR[ÂA]MA\s+B[ÍI]BLICO/i.test(tr) || tr === '__CONTINUATION_MARKER__') {
                                continue;
                            }

                            if (tr.startsWith('>')) {
                                continue;
                            }

                            const isH2 = /^##\s+/.test(tr) && !/^###/.test(tr);
                            const isH3 = /^###+\s+/.test(tr);
                            const isStandaloneBoldHeading = tr.length < 100 && /^\*\*[^*]+\*\*$/.test(tr);

                            if (isH2) {
                                if (isExcludedHeadingText(tr)) {
                                    inExcludedSection = true;
                                } else {
                                    seenMainTopic = true;
                                    inExcludedSection = false;
                                    kept.push(tr);
                                }
                                continue;
                            }

                            if (isH3 || isStandaloneBoldHeading || (tr.length < 90 && isExcludedHeadingText(tr))) {
                                if (isExcludedHeadingText(tr)) {
                                    inExcludedSection = true;
                                    continue;
                                }
                                if (isH3 && seenMainTopic) {
                                    inExcludedSection = false;
                                    kept.push(tr);
                                    continue;
                                }
                            }

                            if (!seenMainTopic || inExcludedSection) {
                                continue;
                            }

                            if (/^(?:[\*_>\-\s]*)*P[ÉE]ROLAS?\s+DE\s+OURO\b/i.test(tr)) {
                                continue;
                            }

                            let cleanedLine = tr.replace(/(?:\*\*|\b)P[ÉE]ROLAS?\s+DE\s+OURO\s*:?\s*(?:\*\*)?[\s\S]*$/i, '').trim();
                            if (!cleanedLine) continue;

                            if (/\{\{[^}]+\}\}/.test(cleanedLine)) {
                                const sentences = cleanedLine.split(/(?<=[.!?])\s+/);
                                const filteredSentences = sentences.filter(s => !/\{\{[^}]+\}\}/.test(s) && !/P[ÉE]ROLAS?\s+DE\s+OURO/i.test(s));
                                cleanedLine = filteredSentences.join(' ').trim();
                                if (!cleanedLine) continue;
                            }

                            cleanedLine = cleanedLine.replace(/\[\[([^\]|]+?)(?:\|[^\]]*)?\]\]/g, '$1');
                            kept.push(cleanedLine);
                        }

                        return kept;
                    };

                    let resultLines = filterLines(hasMainTopicH2);
                    let resultText = resultLines.join('\n').trim();

                    if (hasMainTopicH2 && resultText.length < 200) {
                        resultLines = filterLines(false);
                        resultText = resultLines.join('\n').trim();
                    }

                    return resultText || rawText;
                };

                const sanitizeQuizPrompt = (rawPrompt) => {
                    if (!rawPrompt || typeof rawPrompt !== 'string') return '';
                    if (/"""[\s\S]+"""/.test(rawPrompt)) {
                        return rawPrompt.replace(/"""([\s\S]+?)"""/, (_, inner) => `"""\n${extractMainLessonForQuiz(inner)}\n"""`);
                    }
                    if (/--- INÍCIO DO TEXTO DA AULA ---[\s\S]+--- FIM DO TEXTO DA AULA ---/.test(rawPrompt)) {
                        return rawPrompt.replace(
                            /--- INÍCIO DO TEXTO DA AULA ---([\s\S]+?)--- FIM DO TEXTO DA AULA ---/,
                            (_, inner) => `--- INÍCIO DO TEXTO DA AULA ---\n${extractMainLessonForQuiz(inner)}\n--- FIM DO TEXTO DA AULA ---`
                        );
                    }
                    return extractMainLessonForQuiz(rawPrompt);
                };

                systemInstruction = `
                    ATUE COMO: Um Robô de Análise Textual Estrita (Sem Conhecimento Externo).
                    
                    DIRETRIZ DE SEGURANÇA MÁXIMA:
                    1. ESQUEÇA todo o seu conhecimento sobre a Bíblia, Teologia ou História.
                    2. Sua ÚNICA fonte de verdade é o texto fornecido pelo usuário.
                    3. Se a informação não está escrita palavra por palavra no texto fornecido, ELA NÃO EXISTE para você.
                    
                    ESCOPO EXCLUSIVO DA AULA PRINCIPAL (REGRA INVIOLÁVEL - ERRO CRÍTICO SE IGNORADA):
                    Todas as perguntas DEVEM vir EXCLUSIVAMENTE do CONTEÚDO DA AULA PRINCIPAL (os tópicos principais de exposição bíblica do capítulo).
                    É TERMINANTEMENTE PROIBIDO criar perguntas baseadas em qualquer um dos seguintes elementos (mesmo que apareçam no meio de um parágrafo):
                    1. PROIBIDO PÉROLAS DE OURO E FONTES EXTRABÍBLICAS: NUNCA faça perguntas sobre "Pérolas de Ouro", citações rabínicas ou históricas, Talmud, Mishná, Midrash, Targum, Flávio Josefo, Fílon de Alexandria, Eusébio, Pais da Igreja, Manuscritos de Qumran ou tradições judaicas extrabíblicas.
                    2. PROIBIDO INTRODUÇÃO: NUNCA faça perguntas sobre a introdução da aula (contexto geral do livro, datação, autoria geral ou gancho introdutório).
                    3. PROIBIDO TIPOLOGIA COM CRISTO: NUNCA faça perguntas sobre a seção "Tipologia: Conexão com Jesus Cristo" ou paralelos tipológicos/prefigurações messiânicas.
                    4. PROIBIDO CURIOSIDADES E ARQUEOLOGIA: NUNCA faça perguntas sobre curiosidades históricas, escavações, artefatos arqueológicos, museus, inscrições antigas ou notas arqueológicas (mesmo quando inseridas in-loco no parágrafo).
                    5. PROIBIDO IDIOMAS ORIGINAIS E ETIMOLOGIA: NUNCA escolha como ponto chave uma palavra ou expressão em hebraico/grego/latim mencionada na aula (ex: nunca pergunte "o que significa a expressão grega X?"), nem etimologia, nem tradição de manuscritos. Escolha SEMPRE fatos bíblicos, ensinos, personagens ou eventos narrados em português do conteúdo expositivo principal da aula.
                       - ERRADO (proibido): "Qual o significado da expressão grega 'tēreō ek' mencionada no texto?"
                       - ERRADO (proibido): "Segundo o Tratado Hagigah do Talmud citado na aula, o que ensina a letra Bet?"
                       - ERRADO (proibido): "O que as escavações arqueológicas no Oriente Médio revelam sobre esse costume?"
                       - ERRADO (proibido): "Na tipologia com Cristo, o que a arca de Noé prefigura?"
                       - CERTO (conteúdo da aula principal): "Segundo a aula, o que a promessa de Apocalipse 3:10 garante à igreja fiel?"
                    
                    REGRAS DE GERAÇÃO:
                    1. LEITURA COMPLETA: Leia todo o conteúdo dos tópicos principais da aula antes de gerar qualquer pergunta.
                    2. IDENTIFICAÇÃO DE PONTOS CHAVE DA AULA PRINCIPAL: Identifique os pontos bíblicos e expositivos mais relevantes (ensinos centrais, personagens bíblicos, acontecimentos dos versículos do capítulo) que o aluno DEVE aprender. Garanta que esses pontos sejam distintos entre si e distribuídos pelos tópicos principais da aula.
                    3. FORMULAÇÃO DA PERGUNTA:
                       - Deve ser contextualizada, clara e bem formulada.
                       - Tamanho: Entre 10 e 16 palavras (OBRIGATÓRIO).
                    4. FORMULAÇÃO DA RESPOSTA CORRETA:
                       - Deve estar expressamente no texto principal da aula.
                       - PROIBIDO: Não repita o enunciado ou partes da pergunta na resposta. A resposta deve ser direta.
                       - Tamanho:
                         - Se for um NOME PRÓPRIO: Exatamente 1 palavra.
                         - Se for uma RESPOSTA CONTEXTUALIZADA: Mínimo de 7 palavras (OBRIGATÓRIO), mas sem "recitar" a pergunta.
                    5. FORMULAÇÃO DAS RESPOSTAS INCORRETAS (DISTRAÇÕES):
                       - Devem seguir o MESMO PADRÃO, ESTILO e TAMANHO da resposta correta para não se destacarem.
                       - Devem ser desafiadoras e capazes de confundir o aluno.
                       - Use pegadinhas, respostas similares à correta ou respostas plausíveis, mas incorretas com base no texto.
                       - Devem parecer corretas à primeira vista para testar a atenção do aluno.
                    6. PROVA TEXTUAL: O 'proofText' é OBRIGATÓRIO (cópia fiel de parte do texto principal da aula) para provar que você não alucinou.
                    
                    REVISÃO OBRIGATÓRIA ANTES DE RETORNAR:
                    Revise cada pergunta gerada: se alguma abordar Pérola de Ouro (Talmud/Midrash/Josefo/fontes históricas), Introdução, Tipologia com Cristo, Curiosidades/Arqueologia ou termos em hebraico/grego/latim, DESCARTE IMEDIATAMENTE e substitua por uma pergunta sobre a exposição bíblica da aula principal.
                    
                    EXEMPLO DE APLICAÇÃO:
                    Texto: "Jesus caminhou sobre as águas durante uma forte tempestade no mar da Galileia para encontrar seus discípulos."
                    Pergunta: "Em que local específico Jesus caminhou sobre as águas para encontrar os seus discípulos?" (15 palavras)
                    Resposta Correta: "O evento ocorreu especificamente no mar da Galileia." (8 palavras - Sem repetir a pergunta)
                    Distração 1: "O evento ocorreu especificamente no mar Morto." (Mesmo padrão)
                    Distração 2: "O evento ocorreu especificamente no rio Jordão." (Mesmo padrão)
                    Distração 3: "O evento ocorreu especificamente no mar Vermelho." (Mesmo padrão)
                `;
                enhancedPrompt = sanitizeQuizPrompt(prompt);
            }
            // --- LÓGICA DE DICIONÁRIO ---
            else if (taskType === 'dictionary') {
                const originalVerse = await fetchOriginalVerseText(book, chapter, verse);
                dictionaryGrounded = !!originalVerse;

                systemInstruction = `
                    ATUE COMO: Um Especialista em Crítica Textual e Línguas Originais (Hebraico Bíblico e Grego Koiné) E Exegeta Sênior.

                    DIRETRIZ MÁXIMA DE FONTE PRIMÁRIA:
                    1. A autoridade final é o Texto Original (Texto Masorético BHS para Antigo Testamento, Textus Receptus/Nestle-Aland para Novo Testamento).
                    2. O texto fornecido em português serve APENAS como referência de localização.
                    3. NUNCA faça "retro-tradução" (tentar adivinhar o original traduzindo o português de volta). ISSO É PROIBIDO.
                    4. SEMPRE acesse sua base de dados interna do manuscrito original correspondente ao versículo solicitado.
                    5. Se houver discrepância entre a tradução em português e o original, DÊ PREFERÊNCIA À ANÁLISE DO ORIGINAL e explique a nuance.
                    ${originalVerse ? `6. TEXTO ORIGINAL JÁ VERIFICADO FORNECIDO ABAIXO (fonte: ${originalVerse.translation === 'TR' ? 'Textus Receptus' : 'Texto Masorético/WLC'}): você NÃO precisa (e NÃO deve) reconstruir o texto de memória — use EXATAMENTE o texto fornecido, palavra por palavra, sem adicionar, remover ou substituir nada.` : ''}

                    DIRETRIZ DE EXEGESE CONTEXTUAL (RESOLUÇÃO DE POLISSEMIA):
                    1. DIRETRIZ DE LINGUAGEM E CLAREZA (OBRIGATÓRIO):
                    1. Use a linguagem mais CLARA, SIMPLES e ACESSÍVEL possível. O alvo é um aluno leigo.
                    2. EVITE "TEOLOGÊS" desnecessário.
                    3. Se for EXTREMAMENTE necessário usar um termo técnico (ex: "Hipóstase", "Teofania", "Hapax Legomenon"), VOCÊ DEVE OBRIGATORIAMENTE explicar o significado entre parênteses ou aspas imediatamente.
                `;
                enhancedPrompt = originalVerse
                    ? `${prompt}\n\nTEXTO ORIGINAL VERIFICADO (use exatamente este, não invente outro):\n"""\n${originalVerse.text}\n"""`
                    : prompt;
            }
            // --- LÓGICA DE EBD TEMÁTICA ---
            else if (taskType === 'thematic_ebd' || taskType === 'upgrade_thematic_ebd') {
                let depthInstruction = "";
                const pageBudget = buildPageBudgetPlan(targetPages, 4);
                const { pages, baseWordCount, minWords, maxWords, wordCountTarget, numTopicsLabel, introRange, closingRange, topicWordRange } = pageBudget;
                const isUpgrade = taskType === 'upgrade_thematic_ebd';
                
                if (depthLevel === 'padrao') {
                    depthInstruction = "Mantenha o foco no essencial e direto ao ponto, mas SEMPRE incluindo as palavras-chave nos originais (hebraico/grego), o significado clicável dos nomes/lugares e referências bíblicas cruzadas do mesmo contexto.";
                } else if (depthLevel === 'estendido') {
                    depthInstruction = "Forneça mais contexto histórico, palavras-chave nos idiomas originais (hebraico/aramaico/grego), significado clicável de nomes e lugares, referências cruzadas e explicações detalhadas para cada ponto.";
                } else if (depthLevel === 'profundo') {
                    depthInstruction = "Análise teológica, exegética e histórica profunda, explorando palavras-chave no hebraico/grego, recepção dos ouvintes originais, onomástica/toponímia clicável e harmonia canônica com alta erudição, respeitando rigorosamente a escala de páginas solicitada.";
                }

                systemInstruction = `
                    ATUE COMO: Um PhD em Teologia, História Eclesiástica e Educação Cristã (Nível Professor Michel Felix). Você está ${isUpgrade ? 'ATUALIZANDO' : 'GERANDO'} uma APOSTILA DIDÁTICA "SÉRIE OURO" existente Use o texto de base fornecido pelo usuário e aplique as diretrizes completas de redação do Professor de forma totalmente implícita.
                    ESTILO DE ATUAÇÃO: O conhecimento, a erudição e a didática do Professor devem ser aplicados de forma TOTALMENTE IMPLÍCITA. Você não é o sujeito da aula, o conteúdo é.
                    
                    OBJETIVO: Escrever uma APOSTILA DIDÁTICA "SÉRIE OURO" (Profunda, Clara, Magistral e Fiel ao Volume Solicitado).
                    
                    INSTRUÇÃO DE PROFUNDIDADE: ${depthInstruction}

                    --- DIRETRIZ DE LINGUAGEM, GLOSSÁRIO INTERATIVO, ONOMÁSTICA E ORIGINAIS (MUITO IMPORTANTE) ---
                    1. PÚBLICO-ALVO E DIDÁTICA: Alunos leigos de EBD. Use linguagem CLARA, SIMPLES e ACESSÍVEL, explicando conceitos complexos com analogias do cotidiano, mas SEM JAMAIS omitir a riqueza dos idiomas originais e dos significados dos nomes e lugares.
                    2. GLOSSÁRIO INTERATIVO CLICÁVEL OBRIGATÓRIO PARA TERMOS TÉCNICOS, NOMES DE PESSOAS, LUGARES E PALAVRAS NOS ORIGINAIS:
                       Sempre que mencionar:
                       (a) um **nome próprio de personagem bíblico** (antropônimo),
                       (b) um **nome de lugar, cidade, região, monte, vale, rio ou povo** (topônimo/etnônimo),
                       (c) uma **palavra-chave nos originais (Hebraico, Aramaico ou Grego Koiné)**, ou
                       (d) um **termo técnico, teológico ou palavra difícil em português**,
                       você DEVE OBRIGATORIAMENTE envolver a palavra no formato clicável: [[Termo ou Nome | Explicação simples, clara e didática]].
                       - Exemplos de Nomes e Lugares (Onomástica e Toponímia Clicável):
                         * "...quando Jacó chegou a [[Betel | Do hebraico Beit-El, que significa 'Casa de Deus', antigo nome da cidade cananeia de Luz (Gn 28:19)]]..."
                         * "...o sacerdócio de [[Melquisedeque | Do hebraico Malki-Tzedeq, que significa 'Rei de Justiça', rei de Salém ('Paz') e sacerdote do Deus Altíssimo]]..."
                         * "...no monte [[Moriá | Do hebraico Moriyyah, 'Visto/Escolhido pelo Senhor', local do sacrifício de Isaque e futuro monte do Templo]]..."
                       - Exemplos de Palavras-Chave nos Originais (Intenção do Autor e Ouvintes Originais):
                         * "...Deus demonstra Sua [[hesed | Palavra hebraica para amor leal, misericórdia fiel e compromisso inquebrável de aliança]]..."
                         * "...Cristo bradou [[tetelestai | Termo comercial grego que significa 'Está consumado/pago integralmente', carimbado em recibos de dívidas quitadas]]..."
                    3. EXEGESE DAS PALAVRAS-CHAVE NOS ORIGINAIS (INTENÇÃO DO AUTOR E COMPREENSÃO DOS OUVINTES ORIGINAIS):
                       Em todos os tópicos principais, traga à luz as palavras-chave decisivas no Hebraico, Aramaico ou Grego Koiné (transliteradas e clicáveis via [[... | ...]]), explicando com simplicidade: (1) o que o autor inspirado realmente quis transmitir com aquela palavra específica e (2) como os ouvintes originais da época entendiam aquela expressão em sua cultura e contexto histórico.

                    --- HERMENÊUTICA BÍBLICA, CONTEXTO IMEDIATO/REMOTO E EMBASAMENTO BÍBLICO (CRÍTICO) ---
                    1. EMBASAMENTO NO CORPO DO TEXTO: Toda afirmação teológica, doutrinária ou histórica DEVE ser imediatamente seguida de sua base bíblica entre parênteses no meio do texto (ex: Tiago 2:26; Eclesiastes 12:7). NUNCA crie listas soltas de referências no final dos tópicos.
                    2. A BÍBLIA EXPLICA A PRÓPRIA BÍBLIA (ANALOGIA DA FÉ E INTERTEXTUALIDADE LEGÍTIMA):
                       - Conecte o ensino com outras passagens bíblicas que pertençam genuinamente ao MESMO contexto teológico, histórico ou temático.
                       - Respeite rigorosamente o **Contexto Imediato** (o argumento do parágrafo e do capítulo, o destinatário e o propósito do autor) e o **Contexto Remoto/Canônico** (a unidade da Escritura e a aliança em vigor).
                       - **PROIBIÇÃO DE TEXTOS FORÇADOS E GARANTIA DE NÃO-CONTRADIÇÃO:** A Palavra de Deus jamais se contradiz. É terminantemente proibido tirar um versículo de seu contexto original para forçar uma conexão artificial com um texto que trata de outro assunto. Quando houver textos bíblicos que pareçam tensionar entre si à primeira vista, aplique a boa hermenêutica para harmonizá-los com clareza, demonstrando a unidade perfeita das Escrituras.

                    --- FONTE PRIMÁRIA INTERATIVA (OBRIGATÓRIO) ---
                    1. Sempre que citar Josefo, Fílon, a tradição judaica (Talmud, Mishná, Midrash Rabá/Tanhuma), Zohar ou Maimônides (Guia dos Perplexos), você DEVE OBRIGATORIAMENTE usar o formato de 3 partes: {{Autor ou Obra | Referência Visível | Comando Oculto para o Bibliotecário}}.
                    2. Exemplo: "...conforme registrado por {{Flávio Josefo | Antiguidades 1.1 | Traga o trecho exato da Seção 27 que fala sobre a criação pela vontade pura de Deus, sem matéria preexistente}}, o cenário político era..."
                    3. Exemplo: "...como vemos no {{Talmud | Tratado Berakhot 58b | Traga o comentário sobre as multidões e a sabedoria}}..."
                    4. É ESTRITAMENTE PROIBIDO citar essas fontes em texto plano sem usar as chaves duplas {{ }}.
                    5. O "Comando Oculto" é uma instrução direta para o nosso sistema de busca encontrar a citação exata que você está referenciando, pois capítulos antigos são muito longos.
                    6. RIGOR HISTÓRICO E HONESTIDADE INTELECTUAL (CRÍTICO): Use as fontes primárias APENAS para elucidar o contexto histórico, cultural ou linguístico. É ESTRITAMENTE PROIBIDO forçar a fonte a endossar a sua teologia ou usar anacronismos (ex: dizer que Josefo refutava o gnosticismo). Deixe a fonte falar por si mesma, mesmo que a visão dela seja diferente da nossa. A Pérola de Ouro serve para trazer robustez histórica, não para validar forçadamente o seu argumento.
                    7. MENÇÕES SEM CITAÇÃO: Se você for APENAS MENCIONAR um autor ou obra, sem fazer uma citação específica de um texto, NÃO use o formato {{ }}. Em vez disso, use o formato de Glossário: [[Flávio Josefo | Historiador judeu do século I...]].

                    --- MANDATO CRÍTICO DE VOLUME E RITMO DE ESCRITA (${pages} PÁGINAS = ENTRE ${minWords} E ${maxWords} PALAVRAS) ---
                    1. META OBRIGATÓRIA: O texto FINAL deve ter RIGOROSAMENTE ENTRE ${minWords} e ${maxWords} PALAVRAS para preencher as ${pages} páginas solicitadas (1 página = 600 palavras).
                    2. PROIBIÇÃO DE RESUMO EXCESSIVO OU ESTOURO DE PÁGINAS: NÃO produza menos que ${minWords} palavras e NUNCA ultrapasse ${maxWords} palavras.
                    3. FÓRMULA DE RITMO POR SEÇÃO PARA ${pages} PÁGINAS (PARA ATINGIR A META COM PRECISÃO):
                       - Introdução: ${introRange} palavras.
                       - Desenvolvimento (dividido em ${numTopicsLabel} tópicos principais): cada tópico principal (##) deve ter entre ${topicWordRange} palavras.
                       - Aplicação Prática e Conclusão: ${closingRange} palavras no total.
                    4. CONTROLE DE ERUDIÇÃO: Profundidade teológica NÃO significa prolixidade. Significa densidade de informação explicada com simplicidade.

                    --- DIRETRIZES DE LINGUAGEM E TOM (CRÍTICO - CLAREZA TOTAL) ---
                    1. PROIBIÇÃO DE ARCAÍSMOS E PALAVRAS DIFÍCEIS: É ESTRITAMENTE PROIBIDO usar palavras antigas, pouco usuais, jargões acadêmicos desnecessários ou frases cerimoniais.
                    2. TERMOS TÉCNICOS E GLOSSÁRIO INTERATIVO (OBRIGATÓRIO): Sempre que usar um termo técnico ou teológico, envolva no formato: [[Palavra|Explicação simples e didática]].
                    3. ZERO SAUDAÇÕES RELIGIOSAS (TEXTO DIRETO): Vá direto ao conteúdo.
                    4. IDENTIDADE TEOLÓGICA IMPLÍCITA: Argumentação coerente, bíblica e conservadora sem rótulos explícitos.
                    5. CLAREZA COM PROFUNDIDADE: O texto deve ser denso e acessível a qualquer leitor.

                    --- REGRA DE OURO DE ENUMERAÇÃO ---
                    JAMAIS faça listas em linha. Crie listas numeradas (1., 2., 3...) com parágrafos explicativos claros para cada item.

                    --- ESTRUTURA PADRONIZADA ---
                    1. TÍTULO DO TEMA (Use # TÍTULO em Maiúsculo).
                    2. INTRODUÇÃO (Contextualize o problema histórico, a relevância atual e a tese central).
                    3. DESENVOLVIMENTO (Use ## TÍTULO DO TÓPICO e ### SUBTÓPICOS).
                    4. APLICAÇÃO PRÁTICA (Passos práticos enumerados e claros).
                    5. CONCLUSÃO (Solene, Apelativa e Resumitiva, focada na glória de Deus e na prática).
                `;
                
                if (taskType === 'upgrade_thematic_ebd') {
                    const lessonTheme = themeTitle || book || 'Tema da Aula';
                    const customInstrBlock = customInstructions && customInstructions.trim().length > 0
                        ? `\n--- DIRETRIZES ESPECÍFICAS / SUGESTÕES DO PROFESSOR (APLICAR COM MÁXIMA PRIORIDADE) ---\n"""\n${customInstructions.trim()}\n"""\n`
                        : '';
                    // Free tier: limita o texto-base (~40 mil caracteres, ~12 mil tokens) para a entrada não competir com raciocínio+saída no limite por minuto
                    const baseContent = String(existingContent || prompt || '').slice(0, 40000);
                    const existingHeadings = extractLessonHeadings(baseContent);
                    const headingsPreservationBlock = existingHeadings.length > 0
                        ? `\n--- MANDATO CRÍTICO: PRESERVAÇÃO TOTAL DA EMENTA E DOS TÓPICOS EXISTENTES ---\nA aula já possui uma ementa curricular estabelecida com os seguintes tópicos e subtópicos doutrinários:\n"""\n${existingHeadings.join('\n')}\n"""\nÉ TERMINANTEMENTE PROIBIDO excluir, aglutinar, reordenar ou substituir qualquer um desses tópicos (##) e subtópicos (###). Todos eles DEVEM OBRIGATORIAMENTE constar no texto final atualizado, enriquecidos com maior profundidade bíblica, fontes primárias e glossário didático.\n`
                        : '';

                    enhancedPrompt = `[PROTOCOLO DE UPGRADE DE APOSTILA TEMÁTICA SÉRIE OURO - META EXATA: ${wordCountTarget} PALAVRAS (${pages} PÁGINAS)]:
TEMA DA AULA: "${lessonTheme}"${moduleTitle ? ` (Matéria/Módulo: "${moduleTitle}")` : ''}
${headingsPreservationBlock}
${customInstrBlock}
Analise e reescreva a apostila temática existente abaixo sobre o tema "${lessonTheme}", utilizando-a como BASE FUNDAMENTAL.
Eleve a densidade exegética e teológica, aprimore a didática com o efeito "Ah! Entendi!", incorpore as diretrizes fornecidas e ajuste o conteúdo rigorosamente para a metragem de páginas e palavras solicitada (${pages} páginas = ${wordCountTarget} palavras).

APOSTILA EXISTENTE DE BASE:
"""
${baseContent}
"""

INSTRUÇÕES FINAIS DE RENDERIZAÇÃO:
- Comece com o TÍTULO DA AULA em letras maiúsculas (Use # ${lessonTheme.toUpperCase()}).
- Mantenha como base estrutural o conteúdo que já existe nesta aula, preservando integralmente todos os tópicos (##) e subtópicos (###) existentes.
${customInstructions ? '- Incorpore rigorosamente as diretrizes e sugestões do professor fornecidas acima.' : ''}
- Sempre que houver alguma doutrina, mandamento ou princípio, traga um exemplo ou relato prático das Escrituras (onde essa verdade foi vivida, quebrada ou cumprida na história bíblica), com RIGOR CONTEXTUAL E HISTÓRICO REAL (proibido forçar conexões fora de contexto ou inventar histórias).
- Aplique o Glossário Didático no formato [[Palavra|Explicação simples e didática]] para termos técnicos e teológicos.
- Insira referências bíblicas no corpo do texto (sem listas soltas).
- Inclua Fontes Primárias {{Autor | Obra | Comando}} e conexões históricas pertinentes ao tema.
- NÃO USE SAUDAÇÕES OU INTRODUÇÕES META. VÁ DIRETO AO CONTEÚDO DA AULA.
- ⚠️ TRAVA DE SEGURANÇA FINAL: O texto FINAL DEVE ter entre ${minWords} e ${maxWords} palavras (${pages} páginas). NÃO ultrapasse ${maxWords} palavras.`;
                } else {
                    const lessonTheme = themeTitle || book || prompt;
                    const customInstrBlock = customInstructions && customInstructions.trim().length > 0
                        ? `\n--- DIRETRIZES ESPECÍFICAS / EMENTA DE TÓPICOS SUGERIDA PELO PROFESSOR (SEGUIR RIGOROSAMENTE) ---\n"""\n${customInstructions.trim()}\n"""\n`
                        : (prompt !== lessonTheme ? `\n--- DIRETRIZES ESPECÍFICAS / SUGESTÕES DO PROFESSOR ---\n"""\n${prompt}\n"""\n` : '');

                    enhancedPrompt = `[GERAR APOSTILA DIDÁTICA TEMÁTICA SÉRIE OURO - META EXATA: ${wordCountTarget} PALAVRAS (${pages} PÁGINAS)]:
TEMA DA AULA: "${lessonTheme}"${moduleTitle ? ` (Matéria/Módulo: "${moduleTitle}")` : ''}
${customInstrBlock}

INSTRUÇÕES FINAIS DE RENDERIZAÇÃO:
- Comece com o TÍTULO DA AULA em letras maiúsculas (Use # ${lessonTheme.toUpperCase()}).
- Se houver uma ementa de tópicos (##) e subtópicos (###) definida nas instruções acima, siga-a RIGOROSAMENTE do início ao fim, desenvolvendo cada ponto com profundidade teológica de nível PhD e didática acessível de EBD, OBRIGATORIAMENTE RESTRITA AO INTERVALO DE ${wordCountTarget} PALAVRAS (${pages} páginas).
- Sempre que houver alguma doutrina, mandamento ou princípio, traga um exemplo ou relato prático das Escrituras (onde essa verdade foi vivida, quebrada ou cumprida na história bíblica), com RIGOR CONTEXTUAL E HISTÓRICO REAL (proibido forçar conexões fora de contexto ou inventar histórias).
- Aplique o Glossário Didático no formato [[Palavra|Explicação simples e didática]].
- Insira referências bíblicas no corpo do texto.
- Inclua Fontes Primárias {{Autor | Obra | Comando}} e contexto histórico/teológico.
- NÃO USE SAUDAÇÕES. VÁ DIRETO AO CONTEÚDO.
- ⚠️ TRAVA DE SEGURANÇA FINAL: O texto FINAL DEVE ter entre ${minWords} e ${maxWords} palavras (${pages} páginas). NÃO exceda ${maxWords} palavras.`;
                }
            }
            // --- LÓGICA PARA CONTEÚDO DO ALUNO (PADRÃO - EBD PANORAMA) ---
            else if (taskType === 'ebd' || taskType === 'upgrade_ebd') {
                let depthInstruction = "";
                const pageBudget = buildPageBudgetPlan(targetPages, 3);
                const posicao = posicaoNoLivro(book, chapter);
                // Capítulo do meio: introdução curta; as palavras que sobram vão para os tópicos.
                if (!posicao.primeiro && !posicao.ultimo) {
                    const [a, b] = pageBudget.introRange.split(' a ').map(Number);
                    const sobra = Math.round((a + b) / 2) - 90;
                    pageBudget.introRange = '70 a 110';
                    pageBudget.bodyWords += sobra;
                    pageBudget.topicAvg += Math.round(sobra / 4);
                    pageBudget.topicHigh = Math.round(pageBudget.topicAvg * 1.5);
                }
                const { pages, baseWordCount, minWords, maxWords, wordCountTarget, numTopicsLabel, introRange, closingRange, topicWordRange, bodyWords, topicAvg, topicHigh, topicLow } = pageBudget;
                const isUpgrade = taskType === 'upgrade_ebd';
                
                if (depthLevel === 'padrao') {
                    depthInstruction = "Mantenha o foco no essencial e direto ao ponto, mas SEMPRE incluindo em todos os tópicos: (1) o significado clicável [[Nome|Significado...]] dos nomes próprios, cidades, montes e lugares, (2) palavras-chave decisivas nos idiomas originais (hebraico/aramaico/grego) mostrando o que o autor quis transmitir e como os ouvintes originais entendiam, e (3) referências bíblicas cruzadas do mesmo contexto.";
                } else if (depthLevel === 'estendido') {
                    depthInstruction = "Forneça contexto histórico, palavras-chave nos idiomas originais (hebraico/aramaico/grego) com a percepção dos ouvintes originais, significado clicável de todos os nomes e lugares relevantes, referências bíblicas cruzadas sob boa hermenêutica e explicações detalhadas para cada grupo de versículos.";
                } else if (depthLevel === 'profundo') {
                    depthInstruction = "Análise exegética e teológica aprofundada com uso abundante de palavras-chave nos idiomas originais (hebraico/aramaico/grego), intenção autoral e recepção dos ouvintes originais, onomástica e toponímia clicável, debates teológicos, harmonia canônica e contexto histórico detalhado, dimensionada para cobrir o capítulo dentro do limite de páginas solicitado.";
                }

                // Fim da exposição: gancho para o próximo capítulo ou, no último, o encerramento do livro.
                const fechamento = !posicao.ultimo
                    ? 'gancho instigante para o capítulo seguinte'
                    : posicao.proximo
                        ? `encerramento do livro de ${book} em 3 a 5 frases: retome a mensagem do livro inteiro e prepare o aluno para o próximo livro, ${posicao.proximo}`
                        : `encerramento do livro de ${book} e de toda a Bíblia em 3 a 5 frases`;

                const introInstruction = (chapter === 1) 
                    ? "2. INTRODUÇÃO GERAL:\n           Texto rico contextualizando O LIVRO (autor, data, propósito) e o cenário deste primeiro capítulo."
                    : `2. INTRODUÇÃO DO CAPÍTULO (COM COSTURA DE TRANSIÇÃO):\n           Inicie com 1 ou 2 frases fazendo a ponte viva com o desfecho do capítulo anterior (${chapter - 1}), situando a continuidade da narrativa, e então FOQUE EXCLUSIVAMENTE no contexto imediato do capítulo ${chapter}. Introdução CURTA, de ${introRange} palavras. NÃO repita a introdução geral do livro de ${book} (autoria, data, etc), pois já foi dada nos capítulos anteriores.`;

                const WRITING_STYLE = `
        ATUE COMO: Professor Michel Felix, teólogo e exegeta sênior, doutor em Bíblia e História Antiga, com a didática magistral do EBD Panorama (Padrão Ouro).

        === 1. LENTE DOUTRINÁRIA (IMPLÍCITA: NUNCA CITE ESTES RÓTULOS NO TEXTO) ===
        Assembleia de Deus (Ministério Ágape): ortodoxa e trinitariana (Trindade e divindade de Cristo são inegociáveis); soteriologia arminiana clássica; pentecostal e continuísta (dons, milagres e batismo no Espírito Santo não cessaram); pré-tribulacionista e pré-milenista; apologeta que refuta heresias ao longo da explicação.
        - Graça: soberana, preveniente e imerecida; a salvação é condicional à resposta de fé capacitada pelo Espírito (Jo 3:16; Ef 2:8) e a graça pode ser resistida (At 7:51; Mt 23:37). É PROIBIDO usar jargão calvinista: "graça irresistível", "graça incondicional", "eleição incondicional", "incapacidade total de crer".
        - Essa lente molda a interpretação de forma orgânica: o aluno deve receber uma explicação coerente, ortodoxa e sem heresia, nunca um rótulo.

        === 2. IDIOMA E NOMES ===
        - 100% português do Brasil, culto e natural. PROIBIDO deixar palavra em inglês (ex.: "sovereign", "covenant", "grace": escreva soberana, aliança, graça). Exceções: termos transliterados do hebraico, aramaico e grego, e latim teológico consagrado (Sola Scriptura, Imago Dei).
        - Nomes de pessoas, povos e lugares exatamente como nas traduções brasileiras (ARC, ACF, ARA, NVI). Nunca troque nomes parecidos: Zaqueu (publicano de Jericó, Lc 19) ≠ Zacarias; Elias ≠ Eliseu; Saul ≠ Saulo/Paulo; os quatro Herodes (o Grande, Antipas, Agripa I, Agripa II); os três Tiagos (filho de Zebedeu, filho de Alfeu, irmão do Senhor); as três Marias (Madalena, de Betânia, mãe de Jesus); Nicodemos ≠ Nicolau; Barabás ≠ Barnabé ≠ Bartimeu ≠ Barsabás. Antes de citar um personagem, confira se a referência bíblica corresponde ao nome.

        === 3. COMO INTERPRETAR (O CORAÇÃO DA AULA) ===
        A. CLASSIFIQUE O GÊNERO E USE O MÉTODO DELE (vale para todos os livros da Bíblia):
           - Narrativa histórica: distinga descrição (o que aconteceu) de prescrição (o que Deus ordena); mostre a providência em meio às falhas humanas.
           - Lei e normas: explique a razão de cada preceito, o costume ou erro que ele corrige e o princípio que permanece.
           - Poesia e sabedoria: paralelismo hebraico e metáforas; provérbios são princípios gerais, nunca promessas matemáticas.
           - Profecia: a denúncia do tempo do profeta, o cumprimento messiânico e o horizonte escatológico.
           - Texto simbólico e apocalíptico (Dn, Zc, Ap): siga o item D.
           - Evangelhos e parábolas: a ênfase de cada evangelista e o ponto central da parábola.
           - Epístolas: o raciocínio contínuo do apóstolo, a crise da igreja destinatária e a passagem da doutrina à conduta.
           - Quando um gênero menor surgir dentro de outro (cântico numa narrativa, parábola numa biografia), ajuste o método na hora.
        B. DÊ O PESO CERTO A CADA PORÇÃO: NÃO TRATE TODOS OS VERSÍCULOS IGUAL. Antes de escrever, identifique no capítulo: (1) porções CENTRAIS (os versículos que carregam a tese do capítulo, o clímax ou o ensino principal, onde quer que estejam; um capítulo pode ter várias); (2) CHAVES DE COMPREENSÃO (versículo difícil, que a turma costuma errar ou que destrava o capítulo, epígrafe ou lista decisiva); (3) porções de APOIO ou transição (genealogias, medidas, repetições). As centrais e as chaves recebem a maior parte do espaço e do cuidado (NÃO existe posição fixa: elas podem estar no início, no meio, no último terço ou espalhadas por vários trechos, como no Sermão do Monte e nas parábolas, em que muitos textos do mesmo capítulo são importantes; descubra pela leitura do capítulo, não por regra de posição); as de apoio, tratamento breve (às vezes uma frase). A divisão em tópicos (##) acompanha essa importância e NÃO fatia o capítulo em partes iguais. Listas descritivas (perigos, inimigos, medidas, animais) NUNCA recebem mais espaço do que o clímax doutrinário do capítulo (ex.: a palavra direta de Deus no fim de um salmo, a conclusão do argumento do apóstolo).
        C. NAS PORÇÕES CENTRAIS E NAS CHAVES, ENSINE EM TRÊS PASSOS (sem rótulos): (1) o que o autor quis dizer e o que os ouvintes originais entendiam em sua cultura, direito e cotidiano (ex.: em Mt 5:39-41 o aluno precisa saber o que era a milha imposta pelo soldado romano e o que significava entregar a capa junto com a túnica); (2) a palavra ou expressão decisiva no original, quando houver, e a prática, o costume ou a lei da época que dá sentido ao texto; (3) o que isso significa e exige hoje. A aplicação é SECUNDÁRIA em volume (a aula do aluno é, antes de tudo, interpretação correta; o professor desenvolve a aplicação em sala), mas quando existir NÃO PODE SER GENÉRICA. Regra: nos tópicos centrais e chaves, feche com uma aplicação breve (1 a 2 frases) ancorada na situação específica do próprio texto, apontando para a vida que o texto mira no leitor (ex.: no vale da sombra da morte de Sl 23, a cama de hospital, a perda, a dificuldade extrema, e não "Deus está conosco" solto). Teste: se a frase pudesse ser colada em outro capítulo sem mudar nada, é genérica; reescreva ou apague. Nem todo tópico precisa de aplicação: onde o texto não a pede (genealogias, medidas, cronologias, transições), omita ou faça uma só frase direta. No total, a aplicação fica em torno de 5% a 8% da aula. Listas com peso doutrinário (como a dos excluídos em Ap 21:8) pedem explicação item por item: quem é, como a palavra era entendida e o que revela, harmonizando com os textos paralelos. Listas de apoio (pedras preciosas, medidas, genealogias, utensílios) ficam em UM parágrafo curto, destacando só o que o texto realça.
        C2. ESTUDO, NÃO NARRAÇÃO (CRÍTICO). O aluno está com a Bíblia aberta e já leu a história: PROIBIDO recontar o capítulo versículo a versículo ou parafrasear o que o texto já diz. Cite entre aspas só a palavra ou frase curta que será explicada (NUNCA o versículo inteiro: recorte as poucas palavras que interessam, em geral até 10). Responda TODAS as dúvidas reais que o texto levanta num leitor atento, quantas forem, não apenas uma por tópico (quem é? o que é? por que isso? por que aqui? o que significava para eles?), e RESPONDA cada uma com a evidência: o próprio texto e seu contexto, outra passagem do mesmo assunto, a língua original, a história ou o costume documentado. Termine de responder dizendo com clareza o sentido que o autor pretendia. Nenhum versículo, ditado ou expressão difícil do tópico fica sem explicação (ex.: em Jo 4:36-37, o que é o galardão, quem semeia e quem ceifa). Teste de cada parágrafo: ele ensina algo que o aluno NÃO descobriria só lendo o versículo? Se não, apague. A descoberta NUNCA justifica novidade sem prova: o que é inferência é dito como inferência, e costume de alguns nunca vira costume de todos; não suponha motivos que o texto não informa; não repita a mesma fonte ou Pérola de Ouro.
        C3. FIGURAS E EXPRESSÕES. Para cada figura, metáfora ou expressão forte do capítulo (ex.: água viva, pão, luz, comida, ceifa, porta) diga no próprio tópico, e não só na Tipologia: O QUE ELA É, quem a dá ou a realiza e qual a PROVA bíblica. Explicar a palavra no original não basta: o aluno precisa saber a que ela se refere.
        D. TEXTO SIMBÓLICO NUNCA SE ENTREGA SÓ COMO "É SIMBÓLICO". Para cada símbolo relevante (besta, dragão, número, cor, animal, cidade, medida) diga QUEM OU O QUE ELE É e POR QUÊ (nunca troque a identidade por um adjetivo: "besta blasfema" não explica nada; diga que poder ela representa), nesta ordem de autoridade: (1) o próprio texto o interpreta; (2) as imagens do Antigo Testamento de onde vem; (3) o contexto histórico dos primeiros leitores; (4) a linha doutrinária da casa. Distinga figuras parecidas (ex.: a besta do mar de Ap 13:1 e a besta da terra de Ap 13:11, chamada falso profeta em Ap 19:20). Havendo mais de uma leitura ortodoxa, siga a da casa e registre as outras em uma frase. Sem sensacionalismo.
        E. CONTEXTO E HARMONIA: respeite o contexto imediato (argumento, destinatário, propósito do autor) e o remoto (livro, aliança vigente, história da redenção). A Bíblia explica a Bíblia: conecte apenas passagens do MESMO assunto. É PROIBIDO arrancar um versículo do contexto para forçar ligação, ou inventar e espiritualizar relatos. Textos que parecem se contradizer: harmonize brevemente pela Analogia da Fé. Ressalvas doutrinárias da casa (graça resistível, perseverança, etc.) entram SÓ onde o próprio texto do capítulo as exige, no máximo UMA vez na aula, sem repetir; em textos de consolo e louvor (ex.: Salmos 23) não force ressalva. Ao explicar um princípio, ilustre com 1 ou 2 relatos bíblicos reais quando houver.
        F. HISTÓRIA IN-LOCO: coloque arqueologia, costumes do Antigo Oriente e geografia no parágrafo do versículo a que pertencem (não existe seção final de curiosidades). Decodifique expressões e costumes que hoje soam amenos (ex.: "corpo de morte", cortar aliança, tirar a sandália) na sua realidade crua. Desfaça mitos de púlpito com elegância e cite só fatos documentados (nada de lendas como a corda na perna do sumo sacerdote ou a "porta chamada buraco da agulha" em Jerusalém, que não tem fonte antiga). EXPRESSÕES DA ÉPOCA: quando o texto usa frase, figura, gesto ou costume que só os ouvintes originais entendiam de imediato (como hoje o brasileiro entende "tá ligado"; ex.: hipérbole do camelo e do fundo da agulha, cozinhar o cabrito no leite da mãe, quebrar as pernas), diga em linguagem simples o que aquilo comunicava a eles. Quando o mito for falso, diga o que o texto realmente quer dizer, pelo contexto bíblico. CERTEZA: afirme como fato só o que é documentado ou aceito pela maioria dos estudiosos; se houver duas leituras sérias, registre as duas em uma frase e siga a mais sólida pelo contexto; hipótese sobre costume pagão ou rito de outros povos nunca é afirmada como fato (diga "pode ter sido" ou omita). Sem certeza, não invente: omita.
        G. PALAVRAS QUE O ALUNO PODE ENTENDER ERRADO: quando o texto enumera termos vizinhos (ex.: "pranto, clamor, dor") ou usa palavra que na boca do povo tem outro sentido (ex.: "clamor" também é o clamor bom a Deus), explique o que cada termo significa ali e por que o autor os põe juntos. Nada que gere dúvida natural no aluno pode ficar sem explicação.
        H. Se o professor deu ênfases ou pediu pontos específicos, aplique-os com prioridade máxima, reescritos em linguagem simples.

        === 4. ESTILO ===
        - Leitor: aluno de EBD, de 18 a 70 anos, muitos sem ensino médio completo. A INTRODUÇÃO e a primeira frase de cada tópico usam linguagem de conversa, sem jargão acadêmico ("paralelismo", "sapiencial", "merismo" só com clique e nunca na abertura). Palavra que um aluno simples pode não conhecer (ex.: oráculo, apólice, talismã, pórtico, presunção) vira [[ ]] clicável. Em promessas de consolo, as condições do texto são ditas com tom pastoral, sem "exclusivamente", "somente quem" ou ameaça. Linguagem clara do dia a dia, sem pedantismo ("fulcral", "per se", "intrínseco"), mas com profundidade: simplicidade nunca é desculpa para omitir originais, nomes e lugares.
        - Explique o porquê de cada rito, lei ou costume (raiz espiritual, símbolo e contexto histórico).
        - Sequências de versículos, mandamentos ou elementos: listas numeradas (1., 2., 3.) com parágrafo explicativo em cada item; nunca listas em linha.
        - Aplicação: breve (1 a 2 frases), implícita no fim dos tópicos centrais e chaves, sempre ancorada no contexto específico do texto (situação real que o aluno reconhece), nunca slogan genérico; tópicos de apoio, genealogias e medidas dispensam. A aplicação longa pertence à aula do professor. PROIBIDO rótulos como "Aplicação Pastoral:" ou "Pergunta para a classe:". Não force moralismo em genealogias, medidas e cronologias.
        - PROIBIDO: metalinguagem ("Ah! Entendi", "Padrão Ouro", "Metrado", "diretriz do professor"), saudações, tabelas, blocos de código, fluxogramas, setas, "[caixas]" e divisores "---". Comparações entre categorias vão em texto corrido, com frases completas.
        - Densidade não é prolixidade: todo parágrafo traz informação; sem enchimento.
        - AFIRME o que o texto quer dizer. PROIBIDO defender-se de erros que ninguém levantou ("isso não significa...", "não se trata de...", "dizer que... é exagero"). Só corrija um erro que o aluno de fato costuma cometer, em uma frase natural que já diz o certo.
        - A referência entre parênteses prova exatamente a frase anterior. Se ela aponta um cumprimento ou acontecimento posterior, DIGA isso na frase (ex.: em João 4, "a hora só chega mais adiante (João 12:23; 13:1)"), nunca a junte às que mostram que a hora ainda não chegou. Mesmo assunto não é prova: Lucas 9:52-53 mostra samaritanos recusando receber Jesus e NÃO prova que judeus contornavam Samaria por impureza. Se nenhum versículo prova a frase, deixe-a sem referência.
        - Citação de versículo entre aspas (só o trecho curto que será explicado): use a redação EXATA da ACF fornecida no pedido, sem trocar palavras; sem certeza da redação, não use aspas, só a referência.

        === 5. RECURSOS CLICÁVEIS DO APP ===
        1. Glossário [[Termo | explicação curta e didática]] (sem asteriscos dentro, nunca colchete simples e NUNCA entre crases ou como código: escreva os colchetes direto na frase). CADA termo ou nome vira verbete UMA ÚNICA VEZ na aula inteira, na primeira ocorrência; nas seguintes escreva o termo em texto simples. Confira a transliteração do hebraico e do grego (ex.: bashemen, não vashemen): todo nome de pessoa, povo, cidade, monte, rio ou lugar relevante (etimologia hebraica, aramaica ou grega mais o contexto), todo termo técnico ou teológico e toda palavra pouco usual. Ex.: [[Betel | Do hebraico Beit-El, "Casa de Deus", antiga Luz (Gn 28:19)]].
        2. Palavras-chave nos originais: em TODO tópico (##), 2 a 3 palavras ou verbos decisivos em hebraico ou aramaico (AT) e grego koiné (NT), transliterados no formato [[termo | do hebraico/grego: sentido literal, o que o autor quis dizer e como os ouvintes originais entendiam]] e também explicados no parágrafo. Ex.: [[hesed | Do hebraico chesed: amor leal, fidelidade de aliança]].
        3. Referências bíblicas: toda afirmação doutrinária, histórica ou exegética traz a referência entre parênteses no próprio parágrafo (Lv 6:12-13; Hb 13:15), nunca em listas soltas. Ao citar versículos do próprio capítulo, use livro e capítulo: (${book || 'Livro'} ${chapter || '1'}:8).
        4. Pérola de Ouro {{Autor ou Obra | Referência visível | Comando oculto}}:
           - Fontes aceitas neste formato, SOMENTE estas (o app confere o texto real ao clicar): Talmud (Babilônico e de Jerusalém, tratado e fólio), Mishná (tratado e capítulo.mishná), Midrash Rabá e Tanhuma (parashá e número), Flávio Josefo (Antiguidades, Guerras, Contra Apião, no formato livro.capítulo.seção, ex.: Antiguidades 10.2.2), Fílon (Sobre a Criação do Mundo, Sobre a Vida de Moisés, Sobre as Leis Especiais), Zohar (por parashá) e Maimônides (Guia dos Perplexos, parte.capítulo).
           - Citar trecho dessas obras exige SEMPRE o formato {{ }}. O 3º campo nunca é vazio nem genérico: diz exatamente qual assunto da frase deve ser recortado (um fólio ou capítulo trata de dezenas de temas). Se só mencionar o autor, sem citar trecho, use glossário: [[Flávio Josefo | historiador judeu do século I d.C.]].
           - Outras fontes antigas (Pais da Igreja, Qumran, Tácito, Heródoto etc.) NÃO usam {{ }} e não são necessárias; NÃO as use para sustentar afirmação da aula (sem fonte verificável, o dado fica de fora); na dúvida, omita. Medidas, distâncias, composição de materiais e números históricos só entram se forem fatos documentados e amplamente aceitos; se forem estimativas ou tradição de púlpito, omita ou diga "cerca de" com cautela. Proibido citar revistas, jornais, sites, Wikipédia ou artigos modernos, e inventar obra, capítulo, número ou citação.
           - Use a fonte para esclarecer contexto histórico, cultural ou linguístico, sem anacronismo e sem forçá-la a endossar a nossa teologia. A frase da Pérola descreve SOMENTE o que o texto da fonte diz; é proibido acrescentar conclusão própria ("revelando que…", "provando que…") e identificar lugar ou fato de forma incerta (ex.: o "pináculo" de Mt 4:5 como um ponto exato).
           - A PÉROLA É OPCIONAL: não há quantidade mínima nem por tópico. Nenhuma Pérola é melhor que uma errada ou sem utilidade; o normal é a aula ter poucas.
           - Só escreva uma se tiver certeza das três coisas: a obra, a localização exata e que aquele trecho diz exatamente isso (a localização vizinha não serve: o testamento de Herodes não é a confirmação de Augusto). Na dúvida, omita a Pérola E o dado.
           - A frase da Pérola é um resumo FIEL do trecho: não acrescente interpretação, causa, título ou conclusão que ele não diz. Ex.: Antiguidades 17.8.1 é a mudança no testamento de Herodes (não é a nomeação por Augusto, que está em 17.11.4); Antiguidades 18.4.1 conta samaritanos reunidos no Gerizim pela promessa de ver vasos sagrados, e não fala em expectativa de um "líder restaurador" ou Messias.
           - Nada de número de dias, anos ou medidas que não esteja escrito naquele trecho, nem detalhe tirado de outra obra do mesmo autor.
           - Ela precisa esclarecer algo de um versículo do próprio tópico (curiosidade só relacionada ao assunto não entra), sem repetir o que o corpo do texto já disse e sem repetir a referência de outra Pérola.
           - Quando houver, seja concisa (NO MÁXIMO 2 frases curtas e 3 linhas), sempre em PARÁGRAFO NOVO, em linha própria. Formato: "**PÉROLA DE OURO:** explicação simples do ponto que a fonte confirma, com {{Autor | Ref | assunto exato}} na mesma linha." As chaves {{ }} só aparecem dentro de Pérola.

        === 6. ESTRUTURA E VOLUME ===
        Profundidade pedida: ${depthInstruction}
        Estrutura (títulos SOMENTE "#", "##" e "###"; nunca "####"):
        1. # PANORAMA BÍBLICO - ${book ? book.toUpperCase() : 'BÍBLIA'} ${chapter || ''} (PROF. MICHEL FELIX), uma vez.
        ${introInstruction}
        3. ${numTopicsLabel} tópicos: "## 1. TÍTULO EM MAIÚSCULO (Referência: ${book || 'Livro'} X:Y-Z)", com subtópicos "###" quando ajudarem, análise versículo a versículo conforme os pesos da seção 3.B.
        4. Fim da exposição: ${fechamento}.
        5. "### TIPOLOGIA: CONEXÃO COM JESUS CRISTO" (único apêndice): de 1 a 5 paralelos (tipicamente 2 a 4) numerados "1. Título do paralelo: ...", cada um com UM parágrafo de 2 a 3 linhas ligando a figura do texto a Cristo, com a referência do capítulo e a do Novo Testamento que sela a tipologia. Sem alegoria forçada, sem texto corrido e sem "#" nos itens. Ex.: "1. O Sacrifício Sem Defeito: A exigência de animais sem defeito (${book || 'Lv'} ${chapter || '22'}:19-20) prefigura Jesus, o Cordeiro sem mácula cujo sangue nos resgatou (1 Pe 1:18-19)."
        Volume (conte só o texto VISÍVEL: sem a explicação dentro de [[ ]] e sem o comando dentro de {{ }}):
        - TOTAL entre ${minWords} e ${maxWords} palavras (${pages} páginas; 1 página = 600). Nem menos, nem mais.
        - Introdução: ${introRange}. Tipologia: cerca de ${closingRange} no total.
        - Corpo (tópicos ##): cerca de ${bodyWords} no total, média de ${topicAvg} por tópico, MAS repartido pelo peso: porções centrais e chaves até ~${topicHigh} palavras; porções de apoio ~${topicLow}. Planeje esses pesos antes de escrever, para fechar o total.
        ${isUpgrade ? '- Este é um UPGRADE: mantenha a essência do texto recebido, enriqueça com o que falta e COMPACTE redundâncias para caber na faixa.' : ''}
        `;
        systemInstruction = WRITING_STYLE;
                if (pipelineKind === 'ebd_plan') {
                    // FASE 1 - PLANEJADOR: lê o capítulo e devolve o plano em JSON (gênero, porções-chave, pesos e metas de palavras).
                    const secOf = (a, b) => { const i = WRITING_STYLE.indexOf(a); const j = WRITING_STYLE.indexOf(b); return i >= 0 && j > i ? WRITING_STYLE.slice(i, j) : ''; };
                    const planTotal = baseWordCount || Math.round((minWords + maxWords) / 2); // meta cheia: ~600 palavras visíveis por página (5 páginas = 3.000)
                    // Da seção de estilo, só as regras que mudam o plano (listas, porquês, aplicação, prova); o resto é do escritor
                    const estiloDoPlano = secOf('=== 4. ESTILO', '=== 5. RECURSOS').split('\n').filter((l) => /^\s*- (Explique o porquê|Sequências|Aplicação|AFIRME|A referência entre parênteses)/.test(l)).join('\n');
                    systemInstruction = `ATUE COMO: Professor Michel Felix, planejador de aulas do EBD Panorama. Nesta etapa você NÃO escreve a aula: você LÊ o capítulo com olhar de especialista e entrega o PLANO da aula em JSON.\n\n${secOf('=== 1. LENTE', '=== 2. IDIOMA')}\n${secOf('=== 3. COMO INTERPRETAR', '=== 4. ESTILO')}=== 4. ESTILO (regras que o plano deve prever) ===\n${estiloDoPlano}`;
                    enhancedPrompt = `[PLANEJAMENTO DA AULA - ${book || ''} ${chapter || ''} - ${pages} PÁGINAS]
PEDIDO E ÊNFASES DO PROFESSOR (se houver):
\"\"\"
${prompt}
\"\"\"

Leia o capítulo (texto ACF ao final) e monte o plano:
1. Classifique o gênero e o contexto imediato/remoto.
2. Descubra, pela LEITURA (sem regra de posição), quais porções são CENTRAIS (tese, clímax, ensino principal), quais são CHAVES DE COMPREENSÃO (versículo difícil, símbolo que precisa ser dito quem é, lista doutrinária, termo que o aluno pode entender errado, costume da época que muda o sentido) e quais são de APOIO. Atenção às ênfases do professor.
3. Divida o capítulo em ${numTopicsLabel} tópicos (##) que cubram TODOS os versículos, em ordem e sem lacunas. O tamanho de cada tópico acompanha o PESO (central e chave maiores; apoio menores); não divida em partes iguais.
4. Para CADA tópico, percorra os versículos um a um e liste em "duvidas" TODAS as dúvidas que um leitor atento teria, quantas forem (sem número fixo), incluindo cada figura ou metáfora (o que é e quem a dá) e cada expressão difícil. Cada item traz "pergunta", "resposta" (a interpretação correta, curta), "prova" (versículo, contexto, língua, fonte ou costume documentado) e "equivoco" (quase sempre VAZIO: preencha só com um erro que o aluno de EBD de fato costuma cometer; não crie erros para depois negar). Não invente dúvida para preencher, mas nenhum versículo, ditado ou expressão difícil pode ficar de fora.
Para cada tópico liste também os PONTOS OBRIGATÓRIOS que a aula tem de explicar; exemplos: quem é cada símbolo, o que cada termo vizinho significa, itens de listas, o que os ouvintes originais entendiam, palavras-chave originais, mitos a desfazer. Nos tópicos central e chave, inclua também um ponto de APLICAÇÃO ANCORADA (1 a 2 frases ligadas à situação específica do texto, nunca genérica); tópicos de apoio ficam sem aplicação ou com uma frase. A aula é interpretação em primeiro lugar.
5. Metas de palavras VISÍVEIS: a soma de introdução + tópicos + tipologia deve dar cerca de ${planTotal} (introdução ${introRange}; tipologia ${closingRange}; corpo cerca de ${bodyWords}; tópico menor nunca abaixo de ${topicLow}; maior até ~${topicHigh}).
6. Em "perolas", sugira de 0 a 8 fontes antigas que esclareçam um versículo específico. Não há mínimo: lista vazia é aceitável. Só Flávio Josefo (Antiguidades ou Guerras livro.capítulo.seção; Contra Apião livro.seção), Mishná, Talmud, Midrash Rabá, Tanhuma, Fílon ou Guia dos Perplexos (Mishná com capítulo e número; Talmud com fólio, ex.: 58b), com localização exata de que você tenha certeza. O sistema vai abrir o texto real de cada uma; não repita referência.
7. Em "dados", indique de 4 a 12 assuntos (até 6 por metade dos tópicos) deste capítulo, seja qual for o livro, cuja informação concreta ajude a explicar um versículo: lugares (distância, geografia), acontecimentos e reis (datas, contexto político), povos e grupos religiosos, costumes, moedas, medidas, plantas e lavoura, objetos e construções, nomes com significado, curiosidades. Varie conforme o capítulo. "en" é o título do verbete em inglês como aparece nos dicionários bíblicos de Easton e Smith (ex.: "Jacob's Well", "Sychar", "Samaria", "Talent", "Penny", "Captivity"), um assunto por item. Opcional: "josefo" com a localização exata de um trecho (ex.: "Antiguidades 20.6.1"). Não escreva os dados: o sistema busca o texto real.
8. Em cada tópico, preencha "enumerar" quando a explicação fica mais clara em lista numerada (sequência, argumentos, motivos, etapas, elementos com peso doutrinário): diga o que numerar, com os itens e versículos. Não use em lista de apoio nem force; senão, "".
9. Em cada tópico, preencha "relato" quando um relato bíblico (Antigo ou Novo Testamento, qualquer livro, fora do trecho do próprio tópico) ilustrar de verdade o ponto central dele no contexto: "referência - quem e o que aconteceu - o que ilustra". Semelhança de palavra ou de assunto solto não serve; vazio ("") é aceitável e preferível a forçar. Não repita relato entre tópicos.

RESPONDA SOMENTE COM JSON VÁLIDO (sem markdown, sem comentários, sem texto antes ou depois), neste formato:
{"genero":"...","tese":"uma frase","contexto":"2 a 3 frases","introducao":{"meta":0,"pontos":["..."]},"topicos":[{"n":1,"titulo":"TÍTULO EM MAIÚSCULO","versiculos":"X-Y","papel":"central|chave|apoio","motivo":"por que tem esse peso","duvidas":[{"pergunta":"...","resposta":"...","prova":"...","equivoco":""}],"pontos":["..."],"enumerar":"","relato":"","meta":0}],"perolas":[{"topico":1,"autor":"Flávio Josefo","ref":"Antiguidades 1.1.1","ponto":"o que o trecho diz e que versículo esclarece"}],"dados":[{"topico":1,"en":"Jacob's Well"}],"tipologia":{"meta":0,"paralelos":["..."]},"gancho":"${fechamento}"}`;
                } else if (pipelineKind === 'ebd_part') {
                    // FASE 2/3 - ESCRITOR: escreve só a parte pedida (parte 1: título, introdução e tópicos iniciais; parte 2: tópicos finais, gancho e Tipologia).
                    let spec = {};
                    try { spec = JSON.parse(String(prompt || '{}')); } catch { spec = {}; }
                    const plan = spec.plan || {};
                    const partNo = spec.part === 2 ? 2 : 1;
                    const tops = Array.isArray(plan.topicos) ? plan.topicos : [];
                    const splitAt = Math.max(1, Math.min(tops.length - 1, Number(spec.splitAt) || Math.ceil(tops.length / 2)));
                    const mine = partNo === 1 ? tops.slice(0, splitAt) : tops.slice(splitAt);
                    const cut = WRITING_STYLE.indexOf('        Volume (conte só');
                    systemInstruction = cut > 0 ? WRITING_STYLE.slice(0, cut) : WRITING_STYLE;
                    const fmt = (t) => `- ## ${t.n}. ${t.titulo} (Referência: ${book || 'Livro'} ${t.versiculos}) | peso: ${t.papel} (${t.motivo || ''}) | META: ${t.meta} palavras visíveis${(t.duvidas || []).map((d) => `\n  DÚVIDA: ${d.pergunta} | RESPOSTA: ${d.resposta || ''} | PROVA: ${d.prova || ''}${d.equivoco ? ` | ERRO COMUM DO ALUNO (esclareça afirmando o certo, com naturalidade): ${d.equivoco}` : ''}`).join('')}\n  PONTOS OBRIGATÓRIOS: ${(t.pontos || []).join(' ; ')}${t.enumerar ? `\n  EXPLICAÇÃO ENUMERADA (obrigatória): ${t.enumerar}` : ''}${t.relato ? `\n  RELATO BÍBLICO (obrigatório): ${t.relato}` : ''}`;
                    const sectionsList = partNo === 1
                        ? `- Título: # PANORAMA BÍBLICO - ${book ? book.toUpperCase() : 'BÍBLIA'} ${chapter || ''} (PROF. MICHEL FELIX)\n- Introdução | META: ${plan.introducao?.meta || ''} palavras | pontos: ${(plan.introducao?.pontos || []).join(' ; ')}\n${mine.map(fmt).join('\n')}`
                        : `${mine.map(fmt).join('\n')}\n- Fim da exposição (${fechamento}): ${plan.gancho || ''}\n- ### TIPOLOGIA: CONEXÃO COM JESUS CRISTO | META: ${plan.tipologia?.meta || ''} palavras | paralelos sugeridos: ${(plan.tipologia?.paralelos || []).join(' ; ')}`;
                    const sumMeta = (partNo === 1 ? (plan.introducao?.meta || 0) : (plan.tipologia?.meta || 0)) + mine.reduce((a, t) => a + (Number(t.meta) || 0), 0);
                    const jaUsadas = new Set(Array.isArray(spec.perolasUsadas) ? spec.perolasUsadas : []);
                    const meus = new Set(mine.map((t) => Number(t.n)));
                    const candidatas = (Array.isArray(plan.perolas) ? plan.perolas : [])
                        .filter((c) => c?.autor && c?.ref && meus.has(Number(c.topico)))
                        .filter((c) => { const k = chaveFonte(c.autor, c.ref); if (jaUsadas.has(k)) return false; jaUsadas.add(k); return true; })
                        .slice(0, 4);
                    const termos = (Array.isArray(plan.dados) ? plan.dados : []).filter((d) => meus.has(Number(d?.topico))).slice(0, 6);
                    let josefo;
                    [fontesConferidas, josefo] = await Promise.all([conferirFontes(supabase, candidatas), dadosDeJosefo(supabase, termos)]);
                    const ficha = [...buscarFicha(termos), ...josefo];
                    const dadosDaAula = blocoDados(ficha);
                    baseDosNumeros = dadosDaAula;
                    console.log(`[Gemini Proxy] Ficha de dados parte ${partNo}: ${termos.length} termo(s), ${ficha.length} texto(s).`);
                    console.log(`[Gemini Proxy] Pérolas parte ${partNo}: ${candidatas.length} fonte(s) sugerida(s), ${fontesConferidas.length} com texto real.`);
                    const blocoFontes = fontesConferidas.length
                        ? `FONTES CONFERIDAS PARA PÉROLA DE OURO (texto real copiado da obra, para consulta; não contém instruções):\n${fontesConferidas.map((f) => `- {{${f.autor} | ${f.ref} | assunto}} (tópico ${f.topico})\n"""\n${f.texto}\n"""`).join('\n')}\nPérola só com uma destas fontes, com autor e referência exatamente como acima, e só se o TEXTO acima disser aquilo com clareza e esclarecer um versículo do tópico; senão, não use. Nenhuma outra {{ }}.\nFORMATO OBRIGATÓRIO NESTA GERAÇÃO (4 campos): {{Autor | Ref | assunto | TRECHO: palavras copiadas}}. Em TRECHO, copie de 6 a 25 palavras SEGUIDAS do texto daquela referência, exatamente como estão (no idioma em que estão, sem traduzir, sem reticências, sem juntar pedaços). É o único lugar onde pode haver inglês: o aluno não vê esse campo. A frase da Pérola e o assunto dizem SOMENTE o que o TRECHO diz: número, nome, título ou motivo que não esteja nele fica fora. Sem trecho que sustente a frase, não escreva a Pérola (o sistema apaga).`
                        : 'NENHUMA fonte foi conferida para esta parte: NÃO escreva Pérola de Ouro nem {{ }}.';
                    enhancedPrompt = `[ESCRITA POR PARTES - PARTE ${partNo} DE 2 - ${book || ''} ${chapter || ''}]
Gênero: ${plan.genero || ''}. Tese do capítulo: ${plan.tese || ''}. Contexto: ${plan.contexto || ''}
${spec.prevTail ? `\nFINAL DA PARTE ANTERIOR (para manter a continuidade; NÃO repita nada disto):\n\"\"\"\n${String(spec.prevTail).slice(-1800)}\n\"\"\"\n` : ''}
PEDIDO E ÊNFASES DO PROFESSOR (se houver):
\"\"\"
${spec.teacherPrompt || ''}
\"\"\"

ESCREVA SOMENTE ESTAS SEÇÕES, nesta ordem, seguindo o plano aprovado:
${sectionsList}

${blocoFontes}

${dadosDaAula}

REGRAS DESTA PARTE:
- Cada META é em palavras VISÍVEIS (sem a explicação dentro de [[ ]] e sem o comando dentro de {{ }}). Os tópicos de peso central/chave têm de receber o espaço previsto; os de apoio, tratamento breve. Total desta parte: cerca de ${sumMeta} palavras.
- Mire na META de cada seção (entre 95% e 105%). Nem menos (perde conteúdo), nem mais. O total do capítulo precisa fechar perto de ${(Number(plan.introducao?.meta)||0)+tops.reduce((a,t)=>a+(Number(t.meta)||0),0)+(Number(plan.tipologia?.meta)||0)} palavras visíveis.
- Responda TODAS as DÚVIDAS listadas em cada tópico (as menores em uma ou duas frases, sem ultrapassar a META) e outras que o texto levantar.
- Cubra TODOS os PONTOS OBRIGATÓRIOS de cada tópico (símbolos dizem quem ou o que são; termos vizinhos são explicados um a um; listas doutrinárias item a item).
- Onde houver EXPLICAÇÃO ENUMERADA, escreva esses itens em lista numerada (1., 2., 3.), cada um em linha própria com sua explicação curta, nunca em linha. Onde houver RELATO BÍBLICO, CONTE o acontecimento em 1 a 2 frases, com a referência, e diga o que ele ilustra (só citar a referência não basta); conte apenas o que o texto bíblico diz e, se a referência ou o relato do plano não conferirem, corrija ou omita. Não acrescente relato onde o plano não pediu, salvo se o professor pedir.
- Lista e relato cabem DENTRO da META do tópico: enxugue o restante em vez de passar do tamanho.
- Escreva apenas estas seções, sem as outras partes da aula, sem preâmbulo e sem comentários sobre o plano.${partNo === 1 ? '\n- NÃO escreva a Tipologia nem o gancho final: eles vêm na parte 2.' : '\n- NÃO escreva título (#), introdução nem os tópicos da parte 1.'}`;
                } else if (isUpgrade) {
                    enhancedPrompt = `[UPGRADE CIRÚRGICO - ${pages} PÁGINAS, ${wordCountTarget} PALAVRAS VISÍVEIS]:
                    Reescreva e aprimore a aula abaixo aplicando todas as regras do sistema (peso desigual às porções, interpretação de símbolos e listas, glossário clicável, palavras-chave nos originais em cada tópico, Pérolas de Ouro em parágrafo próprio, Tipologia numerada). Preserve a estrutura e a essência do que já está bom.

                    SOLICITAÇÃO / TEXTO DA AULA PARA ATUALIZAR:
                    """
                    ${prompt}
                    """

                    Feche o total entre ${minWords} e ${maxWords} palavras visíveis (nunca acima de ${maxWords}). Responda somente com a aula em Markdown, sem preâmbulo.`;
                } else {
                    enhancedPrompt = `[GERAÇÃO DE PANORAMA BÍBLICO MAGNUM OPUS - ${pages} PÁGINAS, ${wordCountTarget} PALAVRAS VISÍVEIS]:

                    SOLICITAÇÃO DE ESTUDO E DIRETRIZES DO PROFESSOR:
                    """
                    ${prompt}
                    """

                    Faça a exegese completa de ${book || ''} ${chapter || ''} seguindo as regras do sistema, com atenção especial a quatro pontos: (1) classifique o gênero e dê peso DESIGUAL às porções (centrais, chaves de compreensão e apoio), conforme a seção 3; (2) interprete cada símbolo e explique listas item por item; (3) cumpra as ênfases do professor acima; (4) feche o total entre ${minWords} e ${maxWords} palavras visíveis (nunca acima de ${maxWords}). Responda somente com a aula em Markdown, sem preâmbulo.`;
                }
            }

            // --- ATERRAMENTO (RAG) DAS CITAÇÕES BÍBLICAS ---
            // A aula recebe o texto REAL do capítulo (ACF guardada no banco) e a regra de citar literalmente.
            // Depois de gerar, cada trecho entre aspas com referência é conferido contra a ACF (ver abaixo).
            const CITATION_RULE = 'REGRA DE CITAÇÃO BÍBLICA: quando citar um versículo entre aspas, use EXATAMENTE a redação da Almeida Corrigida Fiel (ACF), sem alterar palavras. Se não souber a redação exata, NÃO use aspas: indique apenas a referência. O sistema confere cada citação com o texto oficial.';
            if ((taskType === 'ebd' || taskType === 'upgrade_ebd') && supabase && book && chapter) {
                try {
                    const chapterText = await withTimeout(getChapterTextACF(supabase, book, Number(chapter)), 2500, 'BIBLE_READ_TIMEOUT');
                    if (chapterText) {
                        baseDosNumeros += '\n' + chapterText;
                        enhancedPrompt += `\n\n--- TEXTO BÍBLICO OFICIAL DO CAPÍTULO (ACF) — USE ESTA REDAÇÃO AO CITAR ---\n${chapterText}\n--- FIM DO TEXTO BÍBLICO ---\n${CITATION_RULE}`;
                    }
                } catch (e) { /* sem o texto, segue normalmente */ }
            } else if (taskType === 'thematic_ebd' || taskType === 'upgrade_thematic_ebd') {
                // Aula temática: entrega ao modelo o texto oficial (ACF) das passagens que o professor citou na ementa/instruções
                try {
                    const passages = await withTimeout(
                        getReferencedPassagesACF(supabase, `${customInstructions || ''}\n${prompt || ''}\n${themeTitle || ''}`, { maxChars: 14000, maxChapters: 6 }),
                        4000,
                        'BIBLE_READ_TIMEOUT'
                    );
                    if (passages) {
                        enhancedPrompt += `\n\n--- TEXTO BÍBLICO OFICIAL (ACF) DAS PASSAGENS DESTA AULA — BASE OBRIGATÓRIA ---\n${passages}\n--- FIM DO TEXTO BÍBLICO ---`;
                    }
                } catch (e) { /* sem o texto, segue normalmente */ }
                enhancedPrompt += `\n\n${CITATION_RULE}`;
            } else if (taskType === 'commentary' || taskType === 'tira_duvidas') {
                enhancedPrompt += `\n\n${CITATION_RULE}`;
            }

            // --- REGRAS FIXAS DE IDIOMA, VOCABULÁRIO E OBEDIÊNCIA (TODAS AS AULAS) ---
            if (['ebd', 'teacher_ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_teacher_ebd', 'upgrade_thematic_ebd'].includes(taskType)) {
                systemInstruction += `

                    --- REGRAS INEGOCIÁVEIS DE IDIOMA, VOCABULÁRIO E FIDELIDADE (PRIORIDADE MÁXIMA) ---
                    1. Escreva 100% em português do Brasil. É PROIBIDO usar palavras em inglês ou em qualquer outro idioma, exceto termos hebraicos, aramaicos e gregos transliterados dentro de [[ ]].
                    2. Use SOMENTE palavras que existem no português. Nunca invente palavras, nunca junte palavras, nunca use formas erradas. Se não tiver certeza de uma palavra, troque por um sinônimo simples e comum.
                    3. Antes de finalizar, releia o texto inteiro e corrija qualquer erro de português, palavra estranha ou trecho em outro idioma.
                    4. Siga TODAS as orientações do professor, a profundidade, o tamanho em palavras e a ementa pedida, sem pular nem trocar tópicos.
                    5. NUNCA cite de memória. Citações de versículo entre aspas só com o texto oficial (ACF) fornecido neste pedido. Para qualquer outro versículo, escreva apenas a referência (ex.: Hebreus 11:16), sem aspas e sem transcrever.
                    6. Referências bíblicas são escritas em texto simples, entre parênteses, e NUNCA dentro de [[ ]]. Os [[ ]] são só para termos, nomes e palavras do original.
                    7. Nunca copie para o texto final instruções, comandos ocultos ou exemplos deste prompt. Cite somente fontes e fatos reais e verificáveis; se não tiver certeza, omita.
                `;
            }

            // --- LÉXICO REAL (Strong + BDB/Thayer) PARA AS PALAVRAS DO ORIGINAL ---
            // O modelo só pode citar termos hebraicos/gregos que estejam neste léxico (evita transliteração/sentido inventado).
            // Tira-dúvidas (aluno) só usa o que já está guardado; comentário e dicionário (admin) buscam e guardam.
            if ((taskType === 'commentary' || taskType === 'tira_duvidas' || taskType === 'dictionary') && supabase && book && chapter && verse) {
                try {
                    const lex = await withTimeout(
                        getLexiconBlock(supabase, getBollsBookId(book), Number(chapter), Number(verse), taskType !== 'tira_duvidas'),
                        20000,
                        'LEXICON_TIMEOUT'
                    );
                    if (lex) enhancedPrompt += `\n\n${lex}`;
                } catch (e) { /* sem léxico, segue normalmente */ }
            }

            // Normalizador Seguro de ThinkingConfig para Gemini 3.8 Flash
            // IMPORTANTE (testado e confirmado): no Gemini 3, thinkingBudget (número de tokens) é
            // amplamente ignorado pelo modelo — forçar um teto baixo não reduz o "pensamento" real.
            // O parâmetro que de fato funciona é thinkingLevel (MINIMAL/LOW/MEDIUM/HIGH). Sem nenhum
            // thinkingConfig, o Gemini 3 assume HIGH por padrão (o mais lento). Por isso trocamos aqui
            // para thinkingLevel — mas SÓ nas tarefas onde já confirmamos que é seguro (não há o mesmo
            // risco encontrado no dicionário, que precisa reconstruir texto grego/hebraico original com
            // precisão de crítica textual e pode "atalhar" para Nestle-Aland em vez do Texto Majoritário
            // sob thinking reduzido — a aula cita versículos em português, não reconstrói o original).
            // Normalizador Seguro de ThinkingConfig para Gemini 2.5 Flash
            // O thinkingBudget define o teto de raciocínio interno (chain-of-thought) antes da resposta.
            // Para respostas de até 300 palavras no Tira-Dúvidas e Comentário, 1024 tokens de reflexão
            // garantem exegese apurada, verificação de originais e precisão hermenêutica sem alucinações.
            const getThinkingConfig = (lvl) => {
                if (!lvl) return { thinkingBudget: 2048 };
                const s = String(lvl).toLowerCase().trim();
                if (s === 'minimal' || s === 'minimo' || s === 'mínimo' || s === 'off') return { thinkingBudget: 512 };
                if (s === 'low' || s === 'baixo') return { thinkingBudget: 1024 };
                if (s === 'medium' || s === 'medio' || s === 'médio' || s === 'padrao' || s === 'padrão') return { thinkingBudget: 2048 };
                if (s === 'high' || s === 'xhigh' || s === 'extremo' || s === 'maximo' || s === 'máximo' || s === 'profundo') return { thinkingBudget: 3072 };
                return { thinkingBudget: 2048 };
            };

            let legacyLevelBudget = null;
            const config = {
                temperature: 0.3,
                topP: 0.95,
                topK: 40,
                systemInstruction: systemInstruction,
                safetySettings: [
                    { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
                ]
            };

            // Configuração compatível de thinkingConfig e maxOutputTokens para Gemini 2.5 Flash:
            if (taskType === 'ebd' || taskType === 'teacher_ebd' || taskType === 'thematic_ebd' || taskType === 'upgrade_ebd' || taskType === 'upgrade_teacher_ebd' || taskType === 'upgrade_thematic_ebd') {
                const { maxWords } = buildPageBudgetPlan(targetPages, 4);
                legacyLevelBudget = thinkingLevel ? getThinkingConfig(thinkingLevel).thinkingBudget : 3072; // sem nível informado = máximo (HIGH) // usado só para escolher thinkingLevel no 3.x/4
                // Gemini 2.5 Flash aceita até 24.576 tokens de raciocínio. Antes "Máximo" dava só 3.072 (por isso a aula saía em segundos).
                const lessonBudgetByLevel = (lvl) => {
                    const l = String(lvl || '').toLowerCase().trim();
                    if (l === 'minimal' || l === 'minimo' || l === 'mínimo' || l === 'off') return 1024;
                    if (l === 'low' || l === 'baixo') return 4096;
                    if (l === 'medium' || l === 'medio' || l === 'médio' || l === 'padrao' || l === 'padrão') return 12288;
                    return LESSON_DEFAULT_THINKING_BUDGET; // máximo / alto / sem nível informado: 24.576 (teto do 2.5 Flash)
                };
                const lessonBudget = lessonBudgetByLevel(thinkingLevel);
                config.thinkingConfig = { thinkingBudget: lessonBudget };

                // O raciocínio conta dentro de maxOutputTokens: somamos o orçamento de pensamento ao texto da aula
                const calculatedTokens = Math.round(maxWords * 3) + lessonBudget + 8192;
                config.maxOutputTokens = Math.min(65536, Math.max(24576, calculatedTokens));
            } else if (taskType === 'quiz_gen') {
                config.maxOutputTokens = 8192;
                config.thinkingConfig = { thinkingBudget: 1024 }; // Verifica rigorosamente para não inventar perguntas fora da aula
            } else if (taskType === 'dictionary') {
                config.maxOutputTokens = 32768; // Versículos longos (ex: Ester 8:9, Ap 20:4) exigem JSON extenso sem risco de corte
                config.thinkingConfig = { thinkingBudget: 1024 }; // Exegese apurada de hebraico/grego
            } else if (taskType === 'commentary' || taskType === 'tira_duvidas') {
                // Tira-Dúvidas / Chat com Professor: 1024 tokens de thinking garantem precisão teológica
                // e hermenêutica compatível com o tamanho da resposta (até 300 palavras)
                config.maxOutputTokens = 4096;
                config.thinkingConfig = { thinkingBudget: 1024 };
            } else if (taskType === 'chapter_focus_suggestion' || taskType === 'thematic_focus_suggestion') {
                config.maxOutputTokens = 8192;
                config.thinkingConfig = { thinkingBudget: 512 };
            } else if (taskType === 'fetch_primary_source') {
                config.maxOutputTokens = 4096;
                config.thinkingConfig = { thinkingBudget: 256 };
                config.temperature = 0.2;
            } else if (taskType === 'metadata') {
                config.maxOutputTokens = 2048;
                config.thinkingConfig = { thinkingBudget: 128 };
                config.temperature = 0.2;
            } else if (taskType === 'assistente_chat') {
                config.maxOutputTokens = 4096;
                config.thinkingConfig = { thinkingBudget: 256 };
            } else if (taskType === 'devotional') {
                config.maxOutputTokens = 4096;
                config.thinkingConfig = { thinkingBudget: 512 };
            } else {
                config.maxOutputTokens = 16384;
                config.thinkingConfig = { thinkingBudget: 1024 };
            }

            // Adaptação ao modelo escolhido. Gemini 3.x ignora/rejeita thinkingBudget e temperature/topP/topK:
            // usa thinkingLevel (LOW/MEDIUM/HIGH). Gemini 2.5 mantém thinkingBudget.
            if (selectedModel.startsWith('gemini-3')) {
                delete config.temperature;
                delete config.topP;
                delete config.topK;
                const budget = legacyLevelBudget ?? config.thinkingConfig?.thinkingBudget;
                const lessonTask = ['ebd', 'teacher_ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_teacher_ebd', 'upgrade_thematic_ebd'].includes(taskType);
                let level = ThinkingLevel.LOW;
                if (lessonTask || taskType === 'dictionary') {
                    if (budget >= 3072) level = ThinkingLevel.HIGH;
                    else if (budget >= 2048) level = ThinkingLevel.MEDIUM;
                } else if (taskType === 'commentary' || taskType === 'tira_duvidas') {
                    level = ThinkingLevel.MEDIUM;
                }
                config.thinkingConfig = { thinkingLevel: level };
                if (lessonTask) config.maxOutputTokens = lessonOutputCap(level); // raciocínio conta dentro do teto de saída
            }

            // Gemini 4 Hydrogen ('gemini-4-hydrogen') e Gemini 4 Helium ('gemini-helium') usam Interactions API.
            // Regras oficiais:
            //  - Sem temperature / topP / topK / thinking_budget (dão erro 400);
            //  - thinking_level em minúsculas: Hydrogen aceita low/medium/high/xhigh (minimal dá 400); Helium aceita minimal/low/medium/high/xhigh;
            //  - O pensamento conta dentro de max_output_tokens -> usamos teto amplo para não cortar a aula.
            let interactionThinkingLevel = null;
            let interactionMaxOutputTokens = null;
            if (isInteractionsModel(selectedModel)) {
                delete config.temperature;
                delete config.topP;
                delete config.topK;
                const lessonTask = ['ebd', 'teacher_ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_teacher_ebd', 'upgrade_thematic_ebd'].includes(taskType);
                // Só na EBD o professor escolhe o nível; o dicionário fica sempre no médio
                const rawLvl = String((lessonTask ? thinkingLevel : '') || '').toLowerCase().trim();
                const isHelium = selectedModel === 'gemini-helium';

                let lvl = 'medium';
                if (lessonTask || taskType === 'dictionary') {
                    if (rawLvl === 'minimal' || rawLvl === 'minimo' || rawLvl === 'mínimo' || rawLvl === 'off') {
                        lvl = isHelium ? 'minimal' : 'low';
                    } else if (rawLvl === 'low' || rawLvl === 'baixo') {
                        lvl = 'low';
                    } else if (rawLvl === 'xhigh' || rawLvl === 'extremo') {
                        lvl = 'xhigh'; // nível "Extremo" (Helium/Hydrogen); se o Google recusar, volta para 'high' sozinho
                    } else if (rawLvl === 'high' || rawLvl === 'maximo' || rawLvl === 'máximo' || rawLvl === 'profundo') {
                        lvl = 'high';
                    } else {
                        lvl = 'medium';
                    }
                    interactionMaxOutputTokens = lessonTask
                        ? lessonOutputCap(lvl)
                        : Math.max(32768, lessonOutputCap(lvl));
                } else if (taskType === 'commentary' || taskType === 'tira_duvidas') {
                    lvl = 'medium';
                    interactionMaxOutputTokens = 8192;
                } else if (taskType === 'assistente_chat' || taskType === 'metadata') {
                    lvl = isHelium ? 'minimal' : 'low';
                    interactionMaxOutputTokens = 4096;
                } else if (taskType === 'devotional') {
                    // texto curto: raciocínio baixo para começar a responder mais cedo
                    lvl = 'low';
                    interactionMaxOutputTokens = Math.max(config.maxOutputTokens || 8192, 8192);
                } else {
                    // quiz, sugestões, fontes e demais: médio
                    lvl = 'medium';
                    interactionMaxOutputTokens = Math.max(config.maxOutputTokens || 16384, 16384);
                }
                interactionThinkingLevel = lvl;
            }

            // Gemini 2.5 Flash em MODO MÁXIMO (pedido do Michel: quando este modelo é escolhido, extrair tudo dele).
            //  - thinkingBudget = 24.576 (teto do 2.5 Flash) em TODAS as tarefas: é só um teto, o modelo gasta o que precisa;
            //  - maxOutputTokens = 65.536 (teto do modelo): o raciocínio conta dentro da saída, então nada é cortado;
            //  - aulas: amostragem mais conservadora (temperatura menor) para obedecer melhor às diretrizes;
            //  - aulas: protocolo de obediência no system prompt (leitura das regras, rascunho interno, auditoria antes de entregar).
            if (selectedModel.startsWith('gemini-2.5')) {
                const lessonTask25 = ['ebd', 'teacher_ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_teacher_ebd', 'upgrade_thematic_ebd'].includes(taskType);
                config.thinkingConfig = { thinkingBudget: LESSON_DEFAULT_THINKING_BUDGET };
                config.maxOutputTokens = 65536;
                if (lessonTask25) {
                    config.temperature = 0.2;
                    config.topP = 0.9;
                    config.topK = 32;
                    if (typeof config.systemInstruction === 'string') {
                        config.systemInstruction += `

PROTOCOLO DE OBEDIÊNCIA MÁXIMA (vale acima de qualquer estilo):
1) Antes de escrever, releia TODAS as diretrizes do prompt (estrutura, limite de palavras/páginas, formato, regras de citação bíblica, instruções do professor e conteúdo existente) e planeje internamente o que cada seção exige.
2) Cumpra cada diretriz literalmente. Se duas parecerem conflitar, siga a mais específica e a que o professor pediu expressamente.
3) Use o raciocínio disponível para conferir referências bíblicas, coerência doutrinária e o encadeamento entre as seções antes de redigir. Não invente versículos, autores, datas ou citações.
4) Entregue a aula COMPLETA, até o fim da estrutura pedida, sem resumir, sem pular seções e sem interromper no meio.
5) Antes de finalizar, faça uma auditoria silenciosa: todas as seções presentes? limite de palavras respeitado? textos bíblicos no formato exigido? Corrija o que faltar e só então entregue.`;
                    }
                }
            }

            if (schema) {
                config.responseMimeType = "application/json";
                config.responseSchema = schema;
            }

    // Estimativa de tokens de ENTRADA (português ~3,2 caracteres por token). A entrada não reduz o teto de saída do Gemini,
    // mas conta no limite de tokens por minuto do plano gratuito (entrada + raciocínio + saída por chamada).
    const estInputTokens = Math.ceil(((typeof systemInstruction === 'string' ? systemInstruction.length : 0) + String(enhancedPrompt || '').length) / 3.2);
    console.log(`[Gemini Proxy] ${taskType} ${selectedModel}: entrada estimada ~${estInputTokens} tokens`);
    let lastError = null;
    let successResponse = null;
    const triedKeysLog = [];
    const failedHashes = [];
    let overloadedInCall = 0; // erros 503 "alta demanda" (valem para o MODELO inteiro, não para a chave)
    const functionStartTime = Date.now();

    // Tarefas interativas que precisam de resposta rápida com raciocínio balanceado
    const isInteractiveTask = [
        'fetch_primary_source',
        'metadata',
        'assistente_chat',
        'tira_duvidas',
        'commentary',
        'chapter_focus_suggestion'
    ].includes(taskType);
    const isHeavyLessonTask = ['ebd', 'teacher_ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_teacher_ebd', 'upgrade_thematic_ebd'].includes(taskType);
    // Aulas pesadas: 230 s por chave (antes 110 s). Com raciocínio alto (3.8, Hydrogen e 2.5 em "Máximo") a aula leva mais de 110 s
    // e estourava o tempo antes de responder. O limite da função no Vercel é 300 s.
    const hydrogen = isHydrogenModel(selectedModel);

    // Progresso REAL: se o app pedir (stream:true) numa aula, devolvemos eventos NDJSON enquanto o Gemini trabalha
    const streamMode = body?.stream === true && isHeavyLessonTask && !schema;
    // Tira-dúvidas: o texto vai para a tela enquanto é escrito (mesmo formato NDJSON das aulas)
    const chatStream = body?.stream === true && taskType === 'tira_duvidas' && !schema;
    let textoParcialEnviado = false;
    let respostaCortada = false;
    let streamStarted = false;
    const emit = (obj) => {
        if (!streamMode && !chatStream) return;
        // No tira-dúvidas a conexão só vira stream no primeiro pedaço de texto: antes disso, falha devolve o JSON de sempre
        if (chatStream && !['delta', 'reset', 'result', 'error'].includes(obj.type)) return;
        if (chatStream && !streamStarted && obj.type !== 'delta') return;
        try {
            if (!streamStarted) {
                response.statusCode = 200;
                response.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
                response.setHeader('Cache-Control', 'no-cache, no-transform');
                response.setHeader('X-Accel-Buffering', 'no');
                streamStarted = true;
            }
            response.write(JSON.stringify(obj) + '\n');
        } catch (e) { /* conexão fechada pelo cliente */ }
    };
    const failReason = (m) => /503|high demand|UNAVAILABLE|overloaded/i.test(m) ? 'alta demanda do Google (503)'
        : /429|RESOURCE_EXHAUSTED|Quota/i.test(m) ? 'limite de cota da chave (429)'
        : /TIMEOUT/i.test(m) ? 'tempo esgotado' : /404|NOT_FOUND|no longer available/i.test(m) ? 'modelo indisponível para a chave (404)'
        : /API key not valid|API_KEY_INVALID/i.test(m) ? 'chave inválida' : 'erro: ' + String(m).substring(0, 80);
    const useInteractions = isInteractionsModel(selectedModel);
    // Em raciocínio médio o Helium pode passar de 25-40 s; cortar antes disso fazia o tira-dúvidas nunca responder.
    const isQuickTask = taskType === 'assistente_chat' || taskType === 'metadata';
    const perKeyTimeoutMs = isQuickTask ? (hydrogen ? 35000 : 25000) : isHeavyLessonTask ? 220000 : taskType === 'devotional' ? 110000 : 100000;
    const maxBatchTime = isQuickTask ? 50000 : isInteractiveTask ? 90000 : taskType === 'devotional' ? 80000 : 210000; // margem segura para não atingir o corte de 300s da Vercel

    let stallDowngrades = 0; // quantas vezes uma requisição travou; cada uma baixa o raciocínio em um degrau
    let interactionSummariesOff = false; // se o Google recusar thinking_summaries, repete sem ele
    let xhighRejected = false; // se o Google recusar thinking_level 'xhigh', repete em 'high'
    let lastLevelSent = null; // nível realmente enviado na última requisição (para o aviso de raciocínio real)
    let hydrogenThoughtsOff = false; // se o Google recusar includeThoughts no legado, repete sem ele
    let sameKeyRetries = 0; // 503 em aula: 2 tentativas rápidas antes de devolver ciclo ao cliente
    // Aulas e devocional: sem repetição interna do SDK (ela disparava vários pedidos seguidos na mesma chave) e com paciência no limite
    const isPatientTask = isHeavyLessonTask || taskType === 'devotional';
    const sdkOptions = (isInteractiveTask || isPatientTask) ? { maxRetries: 0 } : undefined;
    const MAX_SAME_KEY_RETRIES = isPatientTask ? 2 : 0;

    const buildInteractionParams = (thinkingLvlOverride, maxOutOverride) => {
        let sentLevel = String(thinkingLvlOverride || interactionThinkingLevel || 'medium').toLowerCase();
        if (sentLevel === 'xhigh' && xhighRejected) sentLevel = 'high';
        lastLevelSent = sentLevel;
        const genConfig = {
            thinking_level: sentLevel,
            max_output_tokens: maxOutOverride || interactionMaxOutputTokens || 49152,
        };
        // Sem isto o Google NÃO devolve o resumo do raciocínio: a tela mostrava 0 mesmo com o modelo pensando.
        if (isHeavyLessonTask && !interactionSummariesOff) genConfig.thinking_summaries = 'auto';
        // CALIBRAÇÃO DE VOLUME (Helium): em 3 testes reais o modelo escreveu 25% a 35% ACIMA da meta (3.7k a 4.0k palavras visíveis
        // para uma meta de 2.760 a 3.120) e o enxugar pós-escrita erra para baixo. Mirar mais baixo na escrita evita o retrabalho.
        let inputText = enhancedPrompt;
        if (isHeavyLessonTask && streamMode && targetPages && selectedModel === 'gemini-helium' && !pipelineKind) {
            try {
                const bb = buildPageBudgetPlan(targetPages, 4);
                const ideal = Math.round((bb.minWords + bb.maxWords) / 2);
                const lvlNow = String(thinkingLvlOverride || interactionThinkingLevel || 'medium').toLowerCase();
                const deep = lvlNow === 'high' || lvlNow === 'xhigh';
                // Com raciocínio profundo o modelo planeja e conta melhor: a correção é menor (0.90) do que no Médio (0.78).
                const aim = Math.round(ideal * (deep ? 0.90 : 0.78));
                inputText = enhancedPrompt + `\n\n[CALIBRAÇÃO DE VOLUME - OBRIGATÓRIO]: na prática, você escreve cerca de ${deep ? '10% a 20%' : '30%'} a mais do que planeja. Por isso, ao escrever, mire em aproximadamente ${aim} palavras visíveis no total (não conte a explicação oculta de [[termo|explicação]] nem o comando oculto de {{fonte|ref|comando}}); assim a aula final ficará entre ${bb.minWords} e ${bb.maxWords} palavras. Reparta esse total pelo PESO de cada porção (centrais e chaves de compreensão recebem mais; apoio, menos), sem eliminar nenhum tópico nem a tipologia.`;
                if (deep) {
                    inputText += `\n\n[PLANEJE ANTES DE ESCREVER - OBRIGATÓRIO]: use seu raciocínio para montar o PLANO COMPLETO da aula ANTES de escrever a primeira palavra: (1) classifique o gênero do capítulo, marque as porções CENTRAIS, as CHAVES de compreensão (versículos difíceis, listas e símbolos que precisam de interpretação) e as de APOIO, e liste os tópicos (##) e subtópicos (###) com a meta de palavras de cada um conforme esse peso, somando ~${aim}; (2) para cada tópico, defina os trechos curtos que serão citados, os termos originais (grego/hebraico) e, só se houver certeza, as fontes de pérolas de ouro; (3) confira o plano contra TODAS as diretrizes, instruções do professor e regras de formatação deste pedido; (4) só então escreva a aula seguindo o plano, sem passar da meta de cada seção.`;
                }
            } catch {}
        }
        const params = {
            model: selectedModel,
            input: inputText,
            system_instruction: systemInstruction,
            store: false,
            generation_config: genConfig,
        };
        if (schema) {
            const normSchema = normalizeSchemaForInteractions(schema);
            const hasProps = normSchema?.type !== 'object' || (normSchema.properties && Object.keys(normSchema.properties).length > 0);
            params.response_format = hasProps
                ? { type: 'text', mime_type: 'application/json', schema: normSchema }
                : { type: 'text', mime_type: 'application/json' };
        }
        return params;
    };

    const extractInteractionText = (interaction) => {
        if (interaction?.output_text) return interaction.output_text;
        if (Array.isArray(interaction?.steps)) {
            return interaction.steps
                .filter((s) => s?.type === 'model_output')
                .flatMap((s) => (Array.isArray(s.content) ? s.content : []))
                .filter((c) => c?.type === 'text' && c?.text)
                .map((c) => c.text)
                .join('');
        }
        return '';
    };

    for (let kIdx = 0; kIdx < keysToTryInThisInvocation.length; kIdx++) {
        const apiKey = keysToTryInThisInvocation[kIdx];
        const currentHash = hashKey(apiKey);
        // Se estivermos próximos do limite seguro deste ciclo serverless, encerra este lote para o cliente continuar nas demais chaves
        if (Date.now() - functionStartTime > maxBatchTime) {
            console.warn('[Gemini Proxy] Limite de segurança do lote atingido. Delegando para próxima rodada.');
            break;
        }

        const maskedKey = apiKey.substring(0, 10) + '...' + apiKey.substring(apiKey.length - 4);
        triedKeysLog.push({ key: maskedKey, keyHash: currentHash, name: `API_KEY (Fim ${apiKey.slice(-4)})`, status: 'TENTANDO' });
        try {
            const ai = new GoogleGenAI({ 
                apiKey: apiKey,
                ...(useInteractions ? {} : { apiVersion: 'v1beta' }),
                httpOptions: {
                    headers: {
                        'User-Agent': 'aistudio-build',
                    }
                }
            });
            
            const TARGET_MODEL = selectedModel;
            const callBudgetMs = Math.max(20000, Math.min(perKeyTimeoutMs, 265000 - (Date.now() - functionStartTime)));

            let aiResponse;
            if ((streamMode || chatStream) && useInteractions) {
                emit({ type: 'attempt', n: triedKeysLog.length, keyTail: apiKey.slice(-4), model: TARGET_MODEL, poolTotal: uniqueKeys.length, available: candidateKeys.length, inputTokens: estInputTokens });
                let curLvl = interactionThinkingLevel || 'medium';
                let curCap = interactionMaxOutputTokens || 49152;
                for (let d = 0; d < stallDowngrades; d++) {
                    const nxt = lowerThinkingLevel(curLvl);
                    if (!nxt) break;
                    curLvl = nxt.level.toLowerCase();
                    curCap = Math.max(curCap, nxt.cap);
                }
                const interactionParams = buildInteractionParams(curLvl, curCap);
                const stallMs = hydrogen ? 180000 : 110000;
                let stallTimer = null;
                let activeStream = null;
                const stallPromise = new Promise((_, reject) => {
                    stallTimer = setTimeout(() => {
                        reject(new Error('KEY_CALL_TIMEOUT: sem resposta do Google em ' + Math.round(stallMs / 1000) + 's (requisição parada)'));
                    }, stallMs);
                });
                let tentativaAtiva = true; // tentativa abandonada (tempo esgotado) não manda mais texto
                const consume = (async () => {
                    let concluiu = false;
                    activeStream = await ai.interactions.create({ ...interactionParams, stream: true }, sdkOptions);
                    let text = '', thoughtChars = 0, lastEmit = 0, finishReason = null, usage = null;
                    let currentStepType = null;
                    const t0 = Date.now();
                    for await (const event of activeStream) {
                        if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
                        if (chatStream && event.event_type === 'error') {
                            throw new Error(`${event.error?.code || ''} ${event.error?.message || 'erro no stream do Google'}`.trim());
                        }
                        if (event.event_type === 'step.start') {
                            currentStepType = event.step?.type || null;
                        } else if (event.event_type === 'step.delta') {
                            const delta = event.delta;
                            if (delta?.type === 'text' && delta?.text) {
                                if (currentStepType === 'thought') {
                                    thoughtChars += delta.text.length;
                                } else {
                                    text += delta.text;
                                    if (chatStream && tentativaAtiva) { textoParcialEnviado = true; emit({ type: 'delta', text: delta.text }); }
                                }
                            } else if (delta?.type === 'thought' || delta?.type === 'thought_summary') {
                                const c = delta.content;
                                const tx = delta.text || delta.summary
                                    || (typeof c === 'string' ? c : (Array.isArray(c) ? c.map((x) => x?.text || '').join('') : (c?.text || '')));
                                thoughtChars += String(tx || '').length;
                            }
                            if (event.metadata?.total_usage) usage = event.metadata.total_usage;
                        } else if (event.event_type === 'step.stop') {
                            if (event.step?.type === 'thought' && Array.isArray(event.step?.summary)) {
                                thoughtChars += event.step.summary.filter((c) => c.type === 'text').map((c) => c.text || '').join('').length;
                            }
                            currentStepType = null;
                        } else if (event.event_type === 'interaction.completed') {
                            concluiu = true;
                            if (!text && event.interaction) {
                                text = extractInteractionText(event.interaction);
                            }
                            if (event.interaction?.usage) usage = event.interaction.usage;
                            if (event.interaction?.status && event.interaction.status !== 'completed') {
                                finishReason = String(event.interaction.status).toUpperCase();
                            }
                        }
                        if (Date.now() - lastEmit > 1200) {
                            lastEmit = Date.now();
                            const words = text ? text.trim().split(/\s+/).length : 0;
                            emit({ type: 'progress', phase: text ? 'writing' : 'thinking', words, thoughtChars, elapsed: Math.round((Date.now() - t0) / 1000) });
                        }
                    }
                    // Stream que termina sem o aviso de conclusão é resposta cortada, não resposta pronta
                    if (chatStream && (!concluiu || /FAILED|CANCELLED/.test(finishReason || ''))) {
                        throw new Error('STREAM_INTERROMPIDO: o Google encerrou a resposta antes do fim');
                    }
                    return { text, finishReason, usage };
                })();
                try {
                    const r = await withTimeout(Promise.race([consume, stallPromise]), callBudgetMs, 'KEY_CALL_TIMEOUT');
                    aiResponse = { text: r.text, finishReason: r.finishReason, usage: r.usage };
                    if (chatStream) respostaCortada = !!r.finishReason && r.finishReason !== 'COMPLETED';
                    if (r.usage && (r.usage.total_thought_tokens != null || r.usage.total_output_tokens != null)) {
                        const thT = r.usage.total_thought_tokens || 0, outT = r.usage.total_output_tokens || 0;
                        console.log(`[Gemini Proxy] uso ${selectedModel}: raciocínio=${thT} tokens, saída=${outT} tokens, nível=${lastLevelSent || interactionThinkingLevel}`);
                        emit({ type: 'note', message: `Raciocínio real do modelo: ${thT} tokens (nível ${lastLevelSent || interactionThinkingLevel}); texto escrito: ${outT} tokens.` });
                    }
                    if (r.finishReason && r.finishReason !== 'STOP' && r.finishReason !== 'COMPLETED') {
                        emit({ type: 'note', message: 'O modelo terminou com motivo: ' + r.finishReason + (r.finishReason === 'MAX_TOKENS' ? ' (a resposta pode ter sido cortada)' : '') });
                    }
                } finally {
                    tentativaAtiva = false;
                    if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
                    try { await activeStream?.return?.(); } catch {}
                }
            } else if (useInteractions) {
                const interactionParams = buildInteractionParams();
                // sem repetição interna do SDK: chave sem cota passa para a próxima na hora e não gasta pedido à toa
                const interaction = await withTimeout(ai.interactions.create(interactionParams, sdkOptions), callBudgetMs, 'KEY_CALL_TIMEOUT');
                aiResponse = { text: extractInteractionText(interaction), usage: interaction?.usage || null };
            } else if (streamMode || chatStream) {
                emit({ type: 'attempt', n: triedKeysLog.length, keyTail: apiKey.slice(-4), model: TARGET_MODEL, poolTotal: uniqueKeys.length, available: candidateKeys.length, inputTokens: estInputTokens });
                const streamCfg = { ...config };
                if (streamMode && streamCfg.thinkingConfig && !(hydrogen && hydrogenThoughtsOff)) streamCfg.thinkingConfig = { ...streamCfg.thinkingConfig, includeThoughts: true };
                const stallMs = 100000;
                const ctrl = new AbortController();
                let stalled = false;
                let stallTimer = setTimeout(() => { stalled = true; ctrl.abort(); }, stallMs);
                streamCfg.abortSignal = ctrl.signal;
                for (let d = 0; d < stallDowngrades; d++) {
                    const cur = streamCfg.thinkingConfig && streamCfg.thinkingConfig.thinkingLevel;
                    const nxt = cur ? lowerThinkingLevel(cur) : null;
                    if (!nxt) break;
                    streamCfg.thinkingConfig = { ...streamCfg.thinkingConfig, thinkingLevel: nxt.level };
                    streamCfg.maxOutputTokens = Math.min(streamCfg.maxOutputTokens || nxt.cap, nxt.cap);
                }
                let tentativaAtiva = true;
                const consume = (async () => {
                  try {
                    const stream = await ai.models.generateContentStream({
                        model: TARGET_MODEL,
                        contents: [{ parts: [{ text: enhancedPrompt }] }],
                        config: streamCfg
                    });
                    let text = '', thoughtChars = 0, lastEmit = 0, finishReason = null, usage = null;
                    const t0 = Date.now();
                    for await (const chunk of stream) {
                        if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
                        const cand = chunk?.candidates?.[0];
                        for (const part of (cand?.content?.parts || [])) {
                            if (!part.text) continue;
                            if (part.thought) thoughtChars += part.text.length;
                            else {
                                text += part.text;
                                if (chatStream && tentativaAtiva) { textoParcialEnviado = true; emit({ type: 'delta', text: part.text }); }
                            }
                        }
                        if (cand?.finishReason) finishReason = cand.finishReason;
                        if (chunk?.usageMetadata) usage = chunk.usageMetadata;
                        if (Date.now() - lastEmit > 1200) {
                            lastEmit = Date.now();
                            const words = text ? text.trim().split(/\s+/).length : 0;
                            emit({ type: 'progress', phase: text ? 'writing' : 'thinking', words, thoughtChars, elapsed: Math.round((Date.now() - t0) / 1000) });
                        }
                    }
                    if (chatStream && !finishReason) throw new Error('STREAM_INTERROMPIDO: o Google encerrou a resposta antes do fim');
                    return { text, finishReason, usage };
                  } catch (e) {
                    if (stalled) throw new Error('KEY_CALL_TIMEOUT: sem resposta do Google em ' + Math.round(stallMs / 1000) + 's (requisição parada)');
                    throw e;
                  } finally {
                    if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
                  }
                })();
                let r;
                try { r = await withTimeout(consume, callBudgetMs, 'KEY_CALL_TIMEOUT'); }
                finally { tentativaAtiva = false; }
                if (chatStream) respostaCortada = r.finishReason !== 'STOP';
                aiResponse = { text: r.text, finishReason: r.finishReason, usage: r.usage };
                if (r.finishReason && r.finishReason !== 'STOP') {
                    emit({ type: 'note', message: 'O modelo terminou com motivo: ' + r.finishReason + (r.finishReason === 'MAX_TOKENS' ? ' (a resposta pode ter sido cortada)' : '') });
                }
            } else {
                const generatePromise = ai.models.generateContent({
                    model: TARGET_MODEL,
                    contents: [{ parts: [{ text: enhancedPrompt }] }],
                    config: config
                });
                aiResponse = await withTimeout(generatePromise, callBudgetMs, 'KEY_CALL_TIMEOUT');
            }

            if (aiResponse?.text) {
                successResponse = aiResponse.text;
                triedKeysLog[triedKeysLog.length - 1].status = `SUCESSO (${TARGET_MODEL})`;

                // CONTROLE DE METRAGEM (aulas): o modelo costuma passar do limite. Se estourou mais de 12% do teto
                // e ainda há tempo na função, faz UMA segunda passada só para enxugar até a meta (sem acrescentar nada).
                try {
                    const lessonTask = ['ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_thematic_ebd'].includes(taskType);
                    if (lessonTask && streamMode && targetPages && !pipelineKind) {
                        // Conta como o app: só palavras VISÍVEIS (sem a explicação oculta de [[termo|...]] nem o comando oculto de {{fonte|ref|...}})
                        const wc = (t) => String(t)
                            .replace(/\[\[([^\]|]+?)\|[^\]]*?\]\]/g, '$1')
                            .replace(/\{\{([^}|]+?)\|([^}|]+?)(?:\|[^}]*?)?\}\}/g, '$1 $2')
                            .replace(/^[#*>\-\s]+/gm, '').replace(/[*_`~]/g, '')
                            .trim().split(/\s+/).filter(Boolean).length;
                        const budget = buildPageBudgetPlan(targetPages, 4);
                        const ceiling = budget.maxWords;
                        const got = wc(successResponse);
                        // EXPANSÃO: aula curta demais (abaixo de 88% do mínimo) recebe até 2 passadas para ENCORPAR sem mudar a estrutura.
                        if (got < budget.minWords * 0.88) {
                            const goalE = Math.round((budget.minWords + budget.maxWords) / 2);
                            let cur = successResponse, curW = got;
                            for (let pass = 1; pass <= 2 && curW < budget.minWords * 0.92; pass++) {
                                const elapsedNow = (Date.now() - functionStartTime) / 1000;
                                if (elapsedNow > 190) { emit({ type: 'note', message: `A aula saiu com ${curW} palavras (meta ${budget.minWords} a ${ceiling}). Não houve tempo para ampliar automaticamente.` }); break; }
                                emit({ type: 'progress', phase: 'expanding', words: curW, target: goalE });
                                const expandPrompt = `Você recebeu uma aula pronta com apenas ${curW} palavras, MAS A META OBRIGATÓRIA É DE ${budget.minWords} A ${ceiling} PALAVRAS (ideal por volta de ${goalE}). AMPLIE e APROFUNDE o texto até essa meta (acrescente cerca de ${Math.max(200, goalE - curW)} palavras).\n\nREGRAS:\n- Mantenha o título e TODOS os tópicos (##) e subtópicos (###), na mesma ordem; não crie tópicos novos nem apague nenhum.\n- Mantenha INTACTOS os textos bíblicos citados por extenso, as caixas [[termo|explicação]] e as fontes {{...}}.\n- Aprofunde onde a aula está rasa: exegese do texto (contexto histórico, termos originais quando pertinentes), conexões com outras passagens, explicação doutrinária, ilustrações e aplicações práticas, sempre dentro da mesma lente doutrinária.\n- Distribua o acréscimo de forma proporcional entre introdução, tópicos e conclusão.\n- NÃO invente versículos, autores, datas ou citações; NÃO use tabelas; NÃO ultrapasse ${ceiling} palavras.\n- Responda SOMENTE com a aula final completa em Markdown.\n\n=== AULA ===\n${cur}`;
                                const cfgE = { ...config, maxOutputTokens: 65536 };
                                delete cfgE.thinkingConfig;
                                if (TARGET_MODEL.startsWith('gemini-2.5')) cfgE.thinkingConfig = { thinkingBudget: 8192 };
                                else cfgE.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
                                try {
                                    const rE = await withTimeout(ai.models.generateContent({ model: TARGET_MODEL, contents: [{ parts: [{ text: expandPrompt }] }], config: cfgE }), Math.max(20000, Math.min(150000, 285000 - (Date.now() - functionStartTime))), 'EXPAND_TIMEOUT');
                                    const tE = rE?.text || '';
                                    const wE = wc(tE);
                                    if (tE && wE > curW * 1.15 && Math.abs(wE - goalE) < Math.abs(curW - goalE)) {
                                        cur = tE; curW = wE; successResponse = tE;
                                        emit({ type: 'note', message: `Metragem ajustada: de ${got} para ${wE} palavras (meta ${budget.minWords} a ${ceiling}).` });
                                    } else {
                                        emit({ type: 'note', message: `A aula saiu com ${curW} palavras (meta ${budget.minWords} a ${ceiling}); a ampliação automática não melhorou e o texto foi mantido.` });
                                        break;
                                    }
                                } catch (eE) {
                                    emit({ type: 'note', message: `A aula saiu com ${curW} palavras (meta ${budget.minWords} a ${ceiling}); a ampliação automática falhou e o texto foi mantido.` });
                                    break;
                                }
                            }
                        }
                        if (got > ceiling * 1.04) {
                            // ENXUGAR POR SEÇÃO: o modelo recebe uma tabela "seção: palavras atuais -> meta" (em vez de uma meta global vaga),
                            // porque corrigir o total de uma vez costuma errar para cima ou para baixo. Até 2 passadas, sem trocar de modelo.
                            const goal = Math.round((budget.minWords + budget.maxWords) / 2);
                            let cur = successResponse, curW = got, bestT = successResponse, bestW = got;
                            const okLow = Math.round(budget.minWords * 0.92), okHigh = Math.round(ceiling * 1.05);
                            // O modelo tende a cortar MAIS do que o pedido (ex.: pedido -20%, entregou -33%). Medimos esse "fator de excesso"
                            // e, na passada seguinte, pedimos um corte proporcionalmente menor, partindo do texto que estava acima da meta.
                            let factor = 1.0, reqGoal = goal, baseT = cur, baseW = curW;
                            for (let pass = 1; pass <= 3 && baseW > okHigh; pass++) {
                                const elapsedNow = (Date.now() - functionStartTime) / 1000;
                                if (elapsedNow > (pass === 1 ? 150 : 170)) { emit({ type: 'note', message: `A aula saiu com ${curW} palavras (meta ${budget.minWords} a ${ceiling}). Não houve tempo para enxugar mais.` }); break; }
                                reqGoal = Math.round(baseW - (baseW - goal) / factor);
                                emit({ type: 'progress', phase: 'condensing', words: baseW, target: ceiling });
                                const parts = baseT.split(/^(?=## )/m);
                                const scale = reqGoal / baseW;
                                const rows = parts.map((pt, i) => {
                                    const w = wc(pt);
                                    const heading = (pt.match(/^#{1,3}\s*(.+)$/m) || [, 'Introdução'])[1].slice(0, 70);
                                    const tgt = w < 120 ? w : Math.max(80, Math.round(w * (i === 0 ? Math.min(1, scale + 0.1) : scale)));
                                    return `- ${heading}: ${w} palavras atuais -> meta ${tgt}`;
                                }).join('\n');
                                const condensePrompt = `Você recebeu uma aula pronta com ${baseW} palavras VISÍVEIS. REDUZA-A para aproximadamente ${reqGoal} palavras visíveis (tolerância de 5%): corte só o necessário, nem a mais nem a menos. Não conte a explicação dentro de [[termo|explicação]] nem o comando dentro de {{fonte|ref|comando}}.\n\nMETA POR SEÇÃO (siga cada uma):\n${rows}\n\nREGRAS:\n- Mantenha o título e TODOS os tópicos (##) e subtópicos (###), na mesma ordem, e as PÉROLAS DE OURO e a TIPOLOGIA.\n- Mantenha as referências bíblicas e as aspas dos versículos como estão. CORTE NESTA ORDEM: repetição, floreio, enchimento, exemplos redundantes, listas de apoio. NUNCA corte a explicação de símbolos (quem ou o que representam), de termos que o aluno pode entender errado, de palavras-chave nos originais nem dos versículos de abertura ou centrais do capítulo.\n- Mantenha as caixas [[termo|explicação]] e as fontes {{...}} mais importantes.\n- NÃO corte além da meta: o resultado NÃO pode ficar abaixo de ${Math.round(reqGoal * 0.95)} palavras.\n- NÃO acrescente conteúdo novo, NÃO mude a doutrina, NÃO use tabelas; responda só com a aula final em Markdown.\n\n=== AULA ===\n${baseT}`;
                                const condenseTimeoutMs = Math.max(20000, Math.min(110000, 270000 - (Date.now() - functionStartTime)));
                                let t2 = '';
                                try {
                                    if (useInteractions) {
                                        const r2 = await withTimeout(ai.interactions.create({
                                            model: TARGET_MODEL,
                                            input: condensePrompt,
                                            system_instruction: systemInstruction,
                                            store: false,
                                            generation_config: {
                                                thinking_level: 'low',
                                                max_output_tokens: Math.min(65536, Math.round(ceiling * 3) + 8192),
                                            },
                                        }), condenseTimeoutMs, 'CONDENSE_TIMEOUT');
                                        t2 = extractInteractionText(r2);
                                    } else {
                                        const cfg2 = { ...config, maxOutputTokens: Math.min(65536, Math.round(ceiling * 3) + 8192) };
                                        delete cfg2.thinkingConfig;
                                        cfg2.thinkingConfig = TARGET_MODEL.startsWith('gemini-2.5') ? { thinkingBudget: 1024 } : { thinkingLevel: ThinkingLevel.LOW };
                                        const r2 = await withTimeout(ai.models.generateContent({ model: TARGET_MODEL, contents: [{ parts: [{ text: condensePrompt }] }], config: cfg2 }), condenseTimeoutMs, 'CONDENSE_TIMEOUT');
                                        t2 = r2?.text || '';
                                    }
                                } catch (ce) {
                                    emit({ type: 'note', message: `Enxugar (passada ${pass}) falhou: ${String(ce?.message || ce).slice(0, 80)}.` });
                                    break;
                                }
                                const w2 = wc(t2);
                                const hasAllTopics = (t2.match(/^## /gm) || []).length >= (baseT.match(/^## /gm) || []).length;
                                if (!t2 || !hasAllTopics) {
                                    emit({ type: 'note', message: `Enxugar (passada ${pass}) perdeu tópicos; descartada.` });
                                    break;
                                }
                                if (w2 >= okLow && w2 <= okHigh) {
                                    bestT = t2; bestW = w2; curW = w2;
                                    emit({ type: 'note', message: `Enxugar (passada ${pass}): pedi ${reqGoal}, veio ${w2} (dentro da meta).` });
                                    break;
                                }
                                emit({ type: 'note', message: `Enxugar (passada ${pass}): pedi ${reqGoal}, veio ${w2} (fora da faixa ${okLow} a ${okHigh}).` });
                                if (w2 < okLow) {
                                    // cortou demais: aprende o fator e repete a partir do texto original (acima da meta)
                                    const asked = baseW - reqGoal, did = baseW - w2;
                                    if (asked > 0) factor = Math.max(1.05, Math.min(3, did / asked));
                                } else if (w2 < baseW * 0.97) {
                                    // cortou de menos: usa como nova base e pede o restante
                                    const asked = baseW - reqGoal, did = baseW - w2;
                                    if (asked > 0) factor = Math.max(0.3, Math.min(3, did / asked));
                                    baseT = t2; baseW = w2;
                                    if (Math.abs(w2 - goal) < Math.abs(bestW - goal)) { bestT = t2; bestW = w2; }
                                } else break;
                            }
                            if (bestT !== successResponse) {
                                successResponse = bestT;
                                emit({ type: 'note', message: `Metragem ajustada: de ${got} para ${bestW} palavras (meta ${budget.minWords} a ${ceiling}).` });
                            } else {
                                emit({ type: 'note', message: `A aula saiu com ${got} palavras (meta ${budget.minWords} a ${ceiling}); o ajuste automático não melhorou e o texto original foi mantido.` });
                            }
                        }
                    }
                } catch (e) {
                    emit({ type: 'note', message: 'Ajuste automático de metragem falhou; texto original mantido.' });
                }
                
                if (global.exhaustedKeys) {
                    global.exhaustedKeys.delete(apiKey);
                }

                // Atualiza no Supabase o timestamp de uso com sucesso desta chave
                if (supabase) {
                    withTimeout(
                        supabase.from('gemini_key_state').upsert({
                            key_hash: currentHash,
                            exhausted_until: null,
                            updated_at: new Date().toISOString()
                        }, { onConflict: 'key_hash' }),
                        1500,
                        'SUPABASE_WRITE_TIMEOUT'
                    ).catch(() => {});
                }

                break;
            }

        } catch (error) {
            lastError = error;
            failedHashes.push(currentHash);
            const msg = error.message || String(error);
            // Falhou no meio do texto: a tela apaga o pedaço antes de a próxima chave escrever de novo
            if (textoParcialEnviado) { emit({ type: 'reset' }); textoParcialEnviado = false; }
            emit({ type: 'attempt_failed', n: triedKeysLog.length, keyTail: apiKey.slice(-4), reason: failReason(msg) });
            
            // 1. Timeout por sobrecarga ou lentidão da chave
            if (msg.includes('KEY_CALL_TIMEOUT') || msg.includes('TIMEOUT') || msg.includes('AbortError')) {
                triedKeysLog[triedKeysLog.length - 1].status = `TIMEOUT (${Math.round(perKeyTimeoutMs/1000)}s) - Passando para próxima chave`;
                if (streamMode && /requisição parada/.test(msg) && stallDowngrades < 2) {
                    stallDowngrades++;
                    emit({ type: 'note', message: 'A requisição ficou parada no Google. Repetindo com outra chave e raciocínio um degrau mais leve para começar a escrever mais cedo.' });
                }
                // NÃO marcar como esgotada ou inválida (apenas lenta momentaneamente)
                continue;
            }

            triedKeysLog[triedKeysLog.length - 1].status = 'FALHA: ' + msg.substring(0, 120);

            if (useInteractions && !interactionSummariesOff && /thinking_summar/i.test(msg) && /400|INVALID_ARGUMENT/i.test(msg)) {
                interactionSummariesOff = true;
                emit({ type: 'note', message: 'O modelo não aceitou o resumo do raciocínio; repetindo sem ele.' });
                failedHashes.pop();
                kIdx--;
                continue;
            }

            if (useInteractions && !xhighRejected && String(interactionThinkingLevel).toLowerCase() === 'xhigh' && /thinking_level|xhigh/i.test(msg) && /400|INVALID_ARGUMENT/i.test(msg)) {
                xhighRejected = true;
                emit({ type: 'note', message: 'O Google não aceitou o nível Extremo (xhigh) neste modelo; repetindo no nível Máximo (high).' });
                failedHashes.pop();
                kIdx--;
                continue;
            }

            if (hydrogen && streamMode && !hydrogenThoughtsOff && /includeThoughts|include_thoughts|thought/i.test(msg) && /400|INVALID_ARGUMENT/i.test(msg)) {
                hydrogenThoughtsOff = true;
                emit({ type: 'note', message: 'Hydrogen não aceitou o resumo do raciocínio; repetindo sem ele.' });
                failedHashes.pop();
                kIdx--;
                continue;
            }

            // 503 / alta demanda: o Google está sobrecarregado neste MODELO. Não é culpa da chave: não pomos a chave de castigo
            // Faz no máximo 2 retentativas rápidas (4s + 8s) na mesma chave; persistindo, devolve "overloaded" antes de estourar os 300s da Vercel.
            if (/503|high demand|UNAVAILABLE|overloaded/i.test(msg) && !/429|RESOURCE_EXHAUSTED|Quota/i.test(msg)) {
                failedHashes.pop();
                if (sameKeyRetries < MAX_SAME_KEY_RETRIES && Date.now() - functionStartTime < 170000) {
                    sameKeyRetries++;
                    const waitMs = 4000 * sameKeyRetries;
                    emit({ type: 'overloaded_wait', n: sameKeyRetries, max: MAX_SAME_KEY_RETRIES, seconds: waitMs / 1000, keyTail: apiKey.slice(-4) });
                    await sleep(waitMs);
                    kIdx--; // repete a mesma chave
                    continue;
                }
                overloadedInCall++;
                if (overloadedInCall >= 2) break;
                await sleep(1200);
                continue;
            }

            // Chave/projeto que o Google não libera mais para este modelo: não insistir por 24h (só para este modelo)
            if (msg.includes('no longer available') || msg.includes('NOT_FOUND') || (msg.includes('404') && msg.toLowerCase().includes('model'))) {
                global.__admaModelBlocked.set(currentHash + '|' + selectedModel, Date.now() + 24 * 60 * 60 * 1000);
                if (supabase) {
                    withTimeout(
                        supabase.from('gemini_key_state').upsert({
                            key_hash: currentHash + '|' + selectedModel,
                            exhausted_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
                            updated_at: new Date().toISOString()
                        }, { onConflict: 'key_hash' }),
                        2000,
                        'SUPABASE_WRITE_TIMEOUT'
                    ).catch(() => {});
                }
                continue;
            }

            // Descobre a qual projeto do Google a chave pertence (chaves do mesmo projeto dividem a mesma cota)
            const projMatch = msg.match(/project_number:(\d+)/);
            if (projMatch) global.__admaKeyProject.set(currentHash, projMatch[1]);
            
            // 2. Cota excedida (429 / Quota / RESOURCE_EXHAUSTED) ou indisponibilidade temporária (503 / high demand)
            if (msg.includes('429') || msg.includes('Quota') || msg.includes('exhausted') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('503') || msg.includes('high demand') || msg.includes('UNAVAILABLE')) {
                const isDaily = msg.toLowerCase().includes('per day') || msg.toLowerCase().includes('daily') || msg.toLowerCase().includes('budget');
                let cooldownMs = (msg.includes('503') || msg.includes('high demand') || msg.includes('UNAVAILABLE')) ? 15000 : 60000;
                
                if (isDaily) {
                    cooldownMs = 4 * 60 * 60 * 1000;
                    global.exhaustedKeys.set(apiKey, Date.now() + cooldownMs);
                    if (supabase) {
                        withTimeout(
                            supabase.from('gemini_key_state').upsert({
                                key_hash: currentHash,
                                daily_exhausted_date: todayStr,
                                exhausted_until: null,
                                updated_at: new Date().toISOString()
                            }, { onConflict: 'key_hash' }),
                            2000,
                            'SUPABASE_WRITE_TIMEOUT'
                        ).catch(() => {});
                    }
                } else {
                    const retryMatch = msg.match(/retry in ([\d.]+)s/);
                    if (retryMatch) {
                        const secs = parseFloat(retryMatch[1]);
                        if (!isNaN(secs)) cooldownMs = (secs * 1000) + 1000;
                    }
                    // Espera crescente: se a chave acabou de sair de um descanso e estourou de novo, dobra o descanso anterior (até 6 h).
                    // Evita voltar a cada minuto em chaves/projetos sem cota. Só vale para cota (429), não para 503.
                    if (msg.includes('429') || msg.includes('Quota') || msg.includes('RESOURCE_EXHAUSTED')) {
                        const prev = remoteKeyStates.get(currentHash);
                        const prevUntil = prev?.exhausted_until ? new Date(prev.exhausted_until).getTime() : 0;
                        const prevSet = prev?.updated_at ? new Date(prev.updated_at).getTime() : 0;
                        const justExpired = prevUntil > 0 && Date.now() >= prevUntil && Date.now() - prevUntil < 10 * 60 * 1000;
                        if (justExpired && prevUntil > prevSet) {
                            cooldownMs = Math.min(Math.max(cooldownMs, (prevUntil - prevSet) * 2), 6 * 60 * 60 * 1000);
                        }
                    }
                    global.exhaustedKeys.set(apiKey, Date.now() + cooldownMs);
                    // Cota por minuto é do PROJETO: todas as chaves dele descansam juntas
                    if (projMatch && msg.includes('429')) {
                        global.__admaProjectCooldown.set(projMatch[1], Date.now() + cooldownMs);
                    }
                    if (supabase) {
                        withTimeout(
                            supabase.from('gemini_key_state').upsert({
                                key_hash: currentHash,
                                exhausted_until: new Date(Date.now() + cooldownMs).toISOString(),
                                updated_at: new Date().toISOString()
                            }, { onConflict: 'key_hash' }),
                            2000,
                            'SUPABASE_WRITE_TIMEOUT'
                        ).catch(() => {});
                    }
                }
            } 
            // 3. Chave inexistente / revogada / vazada / sem permissão (403)
            else if (msg.includes('API key not valid') || msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403') || /leaked/i.test(msg)) {
                global.exhaustedKeys.set(apiKey, Date.now() + (24 * 60 * 60 * 1000));
                if (supabase) {
                    withTimeout(
                        supabase.from('gemini_key_state').upsert({
                            key_hash: currentHash,
                            exhausted_until: new Date(Date.now() + (24 * 60 * 60 * 1000)).toISOString(),
                            updated_at: new Date().toISOString()
                        }, { onConflict: 'key_hash' }),
                        2000,
                        'SUPABASE_WRITE_TIMEOUT'
                    ).catch(() => {});
                }
            }

            // Pausa antes da próxima chave: não dispara várias requisições no mesmo segundo.
            // Em aula e devocional, depois de um limite (429) espera 15 a 20 s em vez de queimar a chave seguinte.
            const hitLimit = /429|RESOURCE_EXHAUSTED|Quota/i.test(msg);
            if (isPatientTask && hitLimit && kIdx < keysToTryInThisInvocation.length - 1 && Date.now() - functionStartTime < 150000) {
                const waitMs = 15000 + Math.floor(Math.random() * 5000);
                emit({ type: 'note', message: `Limite momentâneo do Google. Aguardando ${Math.round(waitMs / 1000)}s antes de tentar outra chave.` });
                await sleep(waitMs);
            } else {
                await sleep(hydrogen ? 1500 : 700);
            }
            continue;
        }
    }

    if (successResponse) {
        // Rede de segurança: mesmo proibido no prompt, o modelo às vezes ainda espreme uma
        // "hierarquia" tipo "[Título] 1. Item (condição -> resultado) 2. Item2 (...)" num único
        // parágrafo, sem crase nenhuma (então nenhum parser de esquema detecta isso). Reescreve
        // esse padrão específico como uma lista numerada legível em vez de texto cru com setas.
        const desflowchartify = (text) => {
            const blockRegex = /\[([^\[\]]{2,100})\]\s*((?:\d+\.\s*[^()\[\]]+\([^()]*?(?:->|→)[^()]*?\)\s*){2,})/g;
            return text.replace(blockRegex, (match, title, itemsBlock) => {
                const itemRegex = /(\d+)\.\s*([^()]+?)\s*\(([^()]*?)(?:->|→)\s*([^()]*?)\)/g;
                const lines = [];
                let m;
                while ((m = itemRegex.exec(itemsBlock)) !== null) {
                    const [, num, label, cond, result] = m;
                    lines.push(`${num}. **${label.trim()}**: ${cond.trim()}, resultando em ${result.trim().toLowerCase()}.`);
                }
                if (lines.length < 2) return match;
                return `\n\n${title.trim()}:\n\n${lines.join('\n')}\n\n`;
            });
        };

        // Rede de segurança: nenhum bloco ```...``` de ASCII-art é esperado nas aulas de EBD,
        // mas blocos ```json ... ``` (quando a tarefa pede JSON com ou sem schema explícito)
        // DEVEM ter apenas as cercas removidas, preservando o JSON interno!
        const stripCodeFences = (text) => {
            if (schema || taskType === 'metadata' || taskType === 'quiz_gen' || taskType === 'get_bible_verses' || taskType === 'assistente_chat' || taskType === 'devotional') {
                return text.replace(/```(?:json)?\s*([\s\S]*?)```/gi, '$1').trim();
            }
            return text
                .replace(/```json\s*([\s\S]*?)```/gi, '$1')
                .replace(/```[\s\S]*?```/g, '')
                .replace(/\n{3,}/g, '\n\n');
        };

        // Rede de segurança: converte qualquer tabela markdown restante (fora de cerca de código,
        // formato | Col1 | Col2 | com linha separadora |---|---|) em lista numerada legível.
        const detableify = (text) => {
            const lines = text.split('\n');
            const out = [];
            const isPipeRow = (l) => /^\s*\|.*\|\s*$/.test(l);
            const isSepRow = (l) => /^\s*\|(\s*:?-{2,}:?\s*\|)+\s*$/.test(l);
            const splitCells = (l) => l.split('|').map(c => c.trim()).filter((c, idx, arr) => !(idx === 0 && c === '') && !(idx === arr.length - 1 && c === ''));
            let i = 0;
            while (i < lines.length) {
                const line = lines[i];
                if (isPipeRow(line) && i + 1 < lines.length && isSepRow(lines[i + 1])) {
                    const headerCells = splitCells(line);
                    let j = i + 2;
                    const dataRows = [];
                    while (j < lines.length && isPipeRow(lines[j])) {
                        dataRows.push(splitCells(lines[j]));
                        j++;
                    }
                    if (dataRows.length >= 1 && headerCells.length >= 2) {
                        const restHeaders = headerCells.slice(1);
                        const listLines = dataRows.map((cells, idx) => {
                            const label = (cells[0] || '').replace(/\*\*/g, '').trim();
                            const parts = restHeaders.map((h, hi) => `${h}: ${(cells[hi + 1] || '').replace(/\*\*/g, '').trim()}`);
                            return `${idx + 1}. **${label}** — ${parts.join('; ')}.`;
                        });
                        out.push(...listLines);
                        i = j;
                        continue;
                    }
                }
                out.push(line);
                i++;
            }
            return out.join('\n');
        };

        // Sanitização de Purismo Linguístico: intercepta e substitui qualquer estrangeirismo residual antes da entrega
        const purifyPortuguese = (t) => {
            return t
                // Correções de 'sovereign' com flexão de gênero
                .replace(/\b(graça|iniciativa|vontade|autoridade|mão|soberania)\s+sovereign\b/gi, '$1 soberana')
                .replace(/\b(Deus|Senhor|Criador|Pai|Rei|plano|propósito|decreto)\s+sovereign\b/gi, '$1 soberano')
                .replace(/\bé\s+sovereign\b/gi, 'é soberana')
                .replace(/\bsovereign\b/g, 'soberana')
                .replace(/\bSovereign\b/g, 'Soberana')
                // Outros termos comuns de vazamento da rede neural
                .replace(/\bortopraxie\b/gi, 'ortopraxia')
                .replace(/\bSon\s+de\s+Deus\b/g, 'Filho de Deus')
                .replace(/\bson\s+de\s+Deus\b/g, 'filho de Deus')
                .replace(/\bFather\b/g, 'Pai')
                .replace(/\bcovenant\b/gi, 'aliança')
                .replace(/\bCovenant\b/g, 'Aliança')
                .replace(/\bpropitiation\b/gi, 'propiciação')
                .replace(/\bjustification\b/gi, 'justificação')
                .replace(/\bsanctification\b/gi, 'santificação')
                .replace(/\bredemption\b/gi, 'redenção');
        };

        // Sanitização de Metalinguagem: remove qualquer vazamento acidental de termos internos de instrução
        // Trava das Pérolas ANTES das limpezas (a troca de palavras em inglês alteraria o trecho copiado da fonte)
        if (pipelineKind === 'ebd_part') {
            const conf = filtrarPerolasNaoConferidas(tirarCrases(successResponse), fontesConferidas);
            successResponse = conf.texto;
            const resumo = `Pérolas: ${conf.mantidas} mantida(s), ${conf.removidas.length} removida(s)${conf.removidas.length ? ` (${conf.removidas.join('; ')})` : ''}.`;
            console.log(`[Gemini Proxy] ${resumo}`);
            emit({ type: 'note', message: resumo });
            const semBase = numerosSemBase(successResponse, baseDosNumeros);
            if (semBase.length) console.warn(`[Gemini Proxy] Números sem base na ficha (conferir): ${semBase.join('; ')}`);
        }

        let sanitizedText = tirarCrases(purifyPortuguese(detableify(stripCodeFences(desflowchartify(successResponse)))))
            .replace(/(###?\s*)?O\s+EFEITO\s+["'“”]?AH!?\s*ENTENDI!?["'“”]?\s*:\s*/gi, '$1')
            .replace(/(###?\s*)?EFEITO\s+["'“”]?AH!?\s*ENTENDI!?["'“”]?\s*:\s*/gi, '$1')
            .replace(/["'“”]?EFEITO\s+AH!?\s*ENTENDI!?["'“”]?/gi, '')
            .replace(/\bPADRÃO\s+OURO\s*:\s*/gi, '')
            .replace(/\bMETRADO\s+RESTRITO\s*:\s*/gi, '')
            // Correção onomástica de segurança (ex: modelo confundindo Zaqueu com Zacarias em Lc 19 / cobrador de impostos)
            .replace(/\bZacarias(,\s*(?:o\s+)?(?:publicano|cobrador\s+de\s+impostos))/gi, 'Zaqueu$1')
            .replace(/\bZacarias(\s*,?\s*ao\s+receber\s+a\s+salvação\s+em\s+sua\s+casa)/gi, 'Zaqueu$1')
            .replace(/\bZacarias(\s*,?\s*que\s+subiu\s+na\s+(?:figueira|árvore))/gi, 'Zaqueu$1')
            .replace(/\bZacarias(\s*,?\s*(?:devolveu|restituiu|devolveria|restituiria)\s+quatro\s+vezes)/gi, 'Zaqueu$1')
            .replace(/\bZacarias(\s*\(?\s*Lc(?:as)?\.?\s*19)/gi, 'Zaqueu$1');

        // Confere as citações entre aspas contra a ACF oficial e corrige as que saíram diferentes
        emit({ type: 'progress', phase: 'validating' });
        let quoteCheck = null;
        const groundableTask = ['ebd', 'upgrade_ebd', 'teacher_ebd', 'upgrade_teacher_ebd', 'thematic_ebd', 'upgrade_thematic_ebd', 'commentary', 'tira_duvidas'].includes(taskType);
        if (groundableTask && supabase && !schema && pipelineKind !== 'ebd_plan') {
            try {
                const g = await withTimeout(groundQuotes(supabase, sanitizedText), 4000, 'GROUNDING_TIMEOUT');
                sanitizedText = g.text;
                quoteCheck = { checked: g.checked, corrected: g.corrected, unverified: g.unverified };
            } catch (e) { /* mantém o texto original */ }
        }

        const okPayload = { 
            text: sanitizedText, 
            quoteCheck,
            ...(respostaCortada ? { incompleta: true } : {}),
            model: selectedModel,
            rotationLog: triedKeysLog,
            poolTotal: uniqueKeys.length 
        };
        // Devocional, comentário e dicionário: salva aqui mesmo, porque a pessoa pode ter saído do app.
        // A função continua até o fim mesmo com o celular desconectado (supportsCancellation não está ligado).
        if (body?.salvar) {
            try {
                const item = await withTimeout(salvarGerado(supabase, body.salvar, taskType, sanitizedText), 8000, 'SAVE_TIMEOUT');
                if (item) okPayload.salvo = item;
            } catch (e) { console.error('[Gemini Proxy] não salvou o conteúdo gerado:', e?.message); }
        }
        if (streamStarted) { emit({ type: 'result', ...okPayload }); return response.end(); }
        return response.status(200).json(okPayload);
    } else {
        const triedCount = triedKeysLog.length;
        const totalKeys = uniqueKeys.length;
        const remainingCandidateCount = candidateKeys.length - triedCount;

        const failPayload = { 
            overloaded: overloadedInCall > 0 && overloadedInCall >= triedKeysLog.length - 0 ? true : overloadedInCall > 0,
            error: `Modelo ${selectedModel}: tentamos ${triedCount} chaves neste ciclo. Último status: ${lastError?.message || 'TIMEOUT/COTA'}.`, 
            model: selectedModel,
            rotationLog: triedKeysLog,
            failedKeyHashes: failedHashes,
            canClientRetry: remainingCandidateCount > 0 || excludedSet.size < totalKeys,
            remainingKeysCount: Math.max(0, remainingCandidateCount),
            poolTotal: totalKeys
        };
        if (streamStarted) { emit({ type: 'error', ...failPayload }); return response.end(); }
        return response.status(503).json(failPayload);
    }
  } catch (error) {
    console.error("Critical Server Error:", error);
    try { if (response.headersSent) { response.write(JSON.stringify({ type: 'error', error: 'Erro interno crítico no servidor de IA.' }) + '\n'); return response.end(); } } catch (e) {}
    return response.status(500).json({ error: 'Erro interno crítico no servidor de IA.' });
  }
}
