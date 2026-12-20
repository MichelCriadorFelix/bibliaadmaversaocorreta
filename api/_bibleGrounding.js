// Aterramento (RAG) de citações bíblicas: confere o que o modelo citou entre aspas contra a ACF guardada
// no banco (coleção bible_chapters, id "bible_acf_<livro>_<capítulo>", { verses: [...] }).

const CODE_BY_NAME = {
  'genesis': 'gn', 'exodo': 'ex', 'levitico': 'lv', 'numeros': 'nm', 'deuteronomio': 'dt', 'josue': 'js', 'juizes': 'jz', 'rute': 'rt',
  '1samuel': '1sm', '2samuel': '2sm', '1reis': '1rs', '2reis': '2rs', '1cronicas': '1cr', '2cronicas': '2cr', 'esdras': 'ed',
  'neemias': 'ne', 'ester': 'et', 'jo': 'jo', 'job': 'job', 'salmos': 'sl', 'salmo': 'sl', 'proverbios': 'pv', 'eclesiastes': 'ec',
  'cantares': 'ct', 'canticos': 'ct', 'isaias': 'is', 'jeremias': 'jr', 'lamentacoes': 'lm', 'ezequiel': 'ez', 'daniel': 'dn',
  'oseias': 'os', 'joel': 'jl', 'amos': 'am', 'obadias': 'ob', 'jonas': 'jn', 'miqueias': 'mq', 'naum': 'na', 'habacuque': 'hc',
  'sofonias': 'sf', 'ageu': 'ag', 'zacarias': 'zc', 'malaquias': 'ml', 'mateus': 'mt', 'marcos': 'mc', 'lucas': 'lc', 'joao': 'jo',
  'atos': 'at', 'romanos': 'rm', '1corintios': '1co', '2corintios': '2co', 'galatas': 'gl', 'efesios': 'ef', 'filipenses': 'fp',
  'colossenses': 'cl', '1tessalonicenses': '1ts', '2tessalonicenses': '2ts', '1timoteo': '1tm', '2timoteo': '2tm', 'tito': 'tt',
  'filemom': 'fm', 'hebreus': 'hb', 'tiago': 'tg', '1pedro': '1pe', '2pedro': '2pe', '1joao': '1jo', '2joao': '2jo', '3joao': '3jo',
  'judas': 'jd', 'apocalipse': 'ap',
};
// Abreviações usadas nas aulas (as que são iguais ao código entram abaixo)
const EXTRA_ABBR = {
  'ex': 'ex', 'gn': 'gn', 'lv': 'lv', 'nm': 'nm', 'dt': 'dt', 'js': 'js', 'jz': 'jz', 'rt': 'rt', '1sm': '1sm', '2sm': '2sm', '1rs': '1rs', '2rs': '2rs',
  '1cr': '1cr', '2cr': '2cr', 'ed': 'ed', 'ne': 'ne', 'et': 'et', 'sl': 'sl', 'pv': 'pv', 'ec': 'ec', 'ct': 'ct', 'is': 'is', 'jr': 'jr', 'lm': 'lm',
  'ez': 'ez', 'dn': 'dn', 'os': 'os', 'jl': 'jl', 'am': 'am', 'ob': 'ob', 'jn': 'jn', 'mq': 'mq', 'na': 'na', 'hc': 'hc', 'sf': 'sf', 'ag': 'ag',
  'zc': 'zc', 'ml': 'ml', 'mt': 'mt', 'mc': 'mc', 'lc': 'lc', 'at': 'at', 'rm': 'rm', '1co': '1co', '2co': '2co', 'gl': 'gl', 'ef': 'ef', 'fp': 'fp',
  'cl': 'cl', '1ts': '1ts', '2ts': '2ts', '1tm': '1tm', '2tm': '2tm', 'tt': 'tt', 'fm': 'fm', 'hb': 'hb', 'tg': 'tg', '1pe': '1pe', '2pe': '2pe',
  '1jo': '1jo', '2jo': '2jo', '3jo': '3jo', 'jd': 'jd', 'ap': 'ap', 'jó': 'job', 'sal': 'sl', 'prov': 'pv', 'is.': 'is', 'mat': 'mt', 'mar': 'mc',
  'luc': 'lc', 'joa': 'jo', 'rom': 'rm', 'gal': 'gl', 'efe': 'ef', 'fil': 'fp', 'col': 'cl', 'heb': 'hb', 'tia': 'tg', 'apoc': 'ap',
};
// "Jó" (livro) e "Jo" (João) se diferenciam pelo acento antes de normalizar
const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const normBookName = (raw) => {
  const lower = String(raw).toLowerCase().replace(/[.\s]/g, '');
  if (lower === 'jó') return 'job';
  const k = stripAccents(lower);
  return CODE_BY_NAME[k] || EXTRA_ABBR[k] || EXTRA_ABBR[lower] || null;
};

const REF_RE = /((?:[123]\s?)?[A-Za-zÀ-ÿ]+\.?)\s*(\d{1,3})\s*[:,]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/;

export function parseFirstReference(str) {
  const m = String(str).replace(/\[\[|\]\]/g, '').match(REF_RE);
  if (!m) return null;
  const code = normBookName(m[1]);
  if (!code) return null;
  const chapter = parseInt(m[2], 10);
  const v1 = parseInt(m[3], 10);
  const v2 = m[4] ? parseInt(m[4], 10) : v1;
  if (!chapter || !v1 || v2 < v1 || v2 - v1 > 12) return null;
  return { code, chapter, v1, v2 };
}

const chapterId = (code, chapter) => `bible_acf_${code}_${chapter}`;

async function loadChapters(supabase, ids) {
  const map = new Map();
  if (!supabase || ids.length === 0) return map;
  const { data, error } = await supabase.from('adma_content').select('id, data').eq('collection', 'bible_chapters').in('id', ids);
  if (error || !Array.isArray(data)) return map;
  for (const row of data) {
    const verses = row?.data?.verses;
    if (Array.isArray(verses)) map.set(row.id, verses);
  }
  return map;
}

// Texto do capítulo (numerado) para colocar no prompt da aula
export async function getChapterTextACF(supabase, bookName, chapter) {
  const code = normBookName(bookName);
  if (!code || !chapter) return null;
  const map = await loadChapters(supabase, [chapterId(code, chapter)]);
  const verses = map.get(chapterId(code, chapter));
  if (!verses || verses.length === 0) return null;
  return verses.map((t, i) => `${i + 1} ${String(t).trim()}`).join('\n');
}

const norm = (s) => stripAccents(String(s).toLowerCase()).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const bigrams = (s) => { const out = new Map(); for (let i = 0; i < s.length - 1; i++) { const g = s.slice(i, i + 2); out.set(g, (out.get(g) || 0) + 1); } return out; };
const dice = (a, b) => {
  if (!a || !b) return 0;
  const A = bigrams(a), B = bigrams(b);
  let inter = 0;
  for (const [g, n] of A) inter += Math.min(n, B.get(g) || 0);
  return (2 * inter) / (Math.max(1, a.length - 1) + Math.max(1, b.length - 1));
};

// Acha, dentro do texto real, o trecho mais parecido com a citação feita pelo modelo
function bestWindow(quote, verseText) {
  const words = verseText.split(/\s+/).filter(Boolean);
  const qWordsArr = quote.split(/\s+/).filter(Boolean);
  const qWords = qWordsArr.length;
  const nq = norm(quote);
  let best = { score: 0, i: 0, size: 0 };
  for (let size = Math.max(3, qWords - 3); size <= Math.min(words.length, qWords + 6); size++) {
    for (let i = 0; i + size <= words.length; i++) {
      const sc = dice(nq, norm(words.slice(i, i + size).join(' ')));
      if (sc > best.score) best = { score: sc, i, size };
    }
  }
  if (best.size === 0) return { score: 0, text: null };

  let start = best.i;
  let end = best.i + best.size - 1;
  const qFirst = norm(qWordsArr[0]);
  const qLast = norm(qWordsArr[qWords - 1]);
  // Ajusta o início e o fim às mesmas palavras que o modelo usou, quando existirem no texto real
  for (let j = start; j <= Math.min(end, start + 3); j++) { if (norm(words[j]) === qFirst) { start = j; break; } }
  let trimmed = false;
  for (let j = end; j >= Math.max(start, end - 3); j--) { if (norm(words[j]) === qLast) { end = j; trimmed = true; break; } }
  // Se a citação terminava numa frase completa e a janela parou no meio, vai até o fim da frase
  if (!trimmed && /[.!?]$/.test(quote.trim())) {
    let j = end;
    while (j < words.length - 1 && j < end + 8 && !/[.!?;]$/.test(words[j])) j++;
    end = j;
  }
  return { score: best.score, text: words.slice(start, end + 1).join(' ') };
}

const QUOTE_THEN_REF = /([“"])([^“”"\n]{25,500})([”"])(\s*\(\s*)((?:\[\[)?[^()\n]{3,90}?(?:\]\])?)(\s*\))/g;
const REF_THEN_QUOTE = /((?:[123]\s?)?[A-ZÀ-Ú][A-Za-zÀ-ÿ]+\.?\s*\d{1,3}:\d{1,3}(?:\s*[-–]\s*\d{1,3})?\s*[:,]?\s*)([“"])([^“”"\n]{25,500})([”"])/g;

export async function groundQuotes(supabase, text) {
  const stats = { checked: 0, corrected: 0, unverified: 0 };
  if (!supabase || !text) return { text, ...stats };

  const found = [];
  let m;
  QUOTE_THEN_REF.lastIndex = 0;
  while ((m = QUOTE_THEN_REF.exec(text)) !== null) {
    const ref = parseFirstReference(m[5]);
    if (ref && !/(\.\.\.|…)/.test(m[2])) found.push({ start: m.index, end: m.index + m[0].length, kind: 1, m, ref });
  }
  REF_THEN_QUOTE.lastIndex = 0;
  while ((m = REF_THEN_QUOTE.exec(text)) !== null) {
    const ref = parseFirstReference(m[1]);
    if (ref && !/(\.\.\.|…)/.test(m[3])) found.push({ start: m.index, end: m.index + m[0].length, kind: 2, m, ref });
  }
  if (found.length === 0) return { text, ...stats };

  const ids = [...new Set(found.map((f) => chapterId(f.ref.code, f.ref.chapter)))];
  const chapters = await loadChapters(supabase, ids);

  // Substitui de trás para frente para não deslocar as posições
  found.sort((a, b) => b.start - a.start);
  let out = text;
  let lastStart = Infinity;
  for (const f of found) {
    if (f.end > lastStart) continue; // evita sobreposição entre os dois padrões
    const verses = chapters.get(chapterId(f.ref.code, f.ref.chapter));
    if (!verses) { stats.unverified++; continue; }
    const slice = verses.slice(f.ref.v1 - 1, f.ref.v2);
    if (slice.length === 0) { stats.unverified++; continue; }
    const real = slice.map((t) => String(t).trim()).join(' ');
    const quote = f.kind === 1 ? f.m[2] : f.m[3];
    stats.checked++;
    if (norm(real).includes(norm(quote))) { lastStart = f.start; continue; } // trecho fiel (inteiro ou parte)
    const best = bestWindow(quote, real);
    if (best.text && best.score >= 0.72) {
      const fixed = best.text.replace(/[\s,;:]+$/, '');
      const replacement = f.kind === 1
        ? `${f.m[1]}${fixed}${f.m[3]}${f.m[4]}${f.m[5]}${f.m[6]}`
        : `${f.m[1]}${f.m[2]}${fixed}${f.m[4]}`;
      out = out.slice(0, f.start) + replacement + out.slice(f.end);
      stats.corrected++;
      lastStart = f.start;
    } else {
      stats.unverified++;
    }
  }
  return { text: out, ...stats };
}

// Passagens citadas no pedido do professor (ementa/instruções): devolve o texto oficial da ACF para o modelo
// usar ao citar, em vez de citar de memória. Versículos soltos primeiro; capítulos inteiros ("Hebreus 11",
// "Apocalipse 21 e 22") depois, até o limite de tamanho.
export async function getReferencedPassagesACF(supabase, text, { maxChars = 26000, maxChapters = 8 } = {}) {
  const src = String(text || '').replace(/\[\[|\]\]/g, '');
  if (!src || !supabase) return null;

  const items = []; // { key, label, code, chapter, v1, v2 }  (v1 = 0 => capítulo inteiro)
  const seen = new Set();
  const add = (label, code, chapter, v1, v2) => {
    const key = `${code}|${chapter}|${v1}|${v2}`;
    if (seen.has(key)) return;
    seen.add(key);
    items.push({ key, label, code, chapter, v1, v2 });
  };

  const verseRe = new RegExp(REF_RE.source, 'g');
  let m;
  while ((m = verseRe.exec(src))) {
    const code = normBookName(m[1]);
    const chapter = parseInt(m[2], 10);
    const v1 = parseInt(m[3], 10);
    const v2 = m[4] ? parseInt(m[4], 10) : v1;
    if (!code || !chapter || !v1 || v2 < v1 || v2 - v1 > 40) continue;
    add(`${m[1].replace(/\.$/, '')} ${chapter}:${v1}${v2 !== v1 ? '-' + v2 : ''}`, code, chapter, v1, v2);
  }

  const chapRe = /((?:[123]\s?)?[A-Za-zÀ-ÿ]+\.?)\s+(\d{1,3})(?!\d|\s*[:,]\s*\d)(?:\s*(?:,|e|a|-|–)\s*(\d{1,3})(?!\d|\s*[:,]\s*\d))?/g;
  while ((m = chapRe.exec(src))) {
    const code = normBookName(m[1]);
    if (!code) continue;
    const c1 = parseInt(m[2], 10);
    if (!c1) continue;
    add(`${m[1].replace(/\.$/, '')} ${c1}`, code, c1, 0, 0);
    if (m[3]) {
      const c2 = parseInt(m[3], 10);
      if (c2 && c2 > c1 && c2 - c1 <= 2) add(`${m[1].replace(/\.$/, '')} ${c2}`, code, c2, 0, 0);
    }
  }
  if (items.length === 0) return null;

  const ids = [...new Set(items.map((i) => chapterId(i.code, i.chapter)))];
  const chapters = await loadChapters(supabase, ids);

  const parts = [];
  let total = 0;
  let wholeChapters = 0;
  for (const it of items) {
    const verses = chapters.get(chapterId(it.code, it.chapter));
    if (!verses || verses.length === 0) continue;
    const whole = it.v1 === 0;
    if (whole && wholeChapters >= maxChapters) continue;
    const slice = whole ? verses : verses.slice(it.v1 - 1, it.v2);
    if (slice.length === 0) continue;
    const startN = whole ? 1 : it.v1;
    const body = slice.map((t, i) => `${startN + i} ${String(t).trim()}`).join('\n');
    const block = `[${it.label}]\n${body}`;
    if (total + block.length > maxChars) break;
    parts.push(block);
    total += block.length;
    if (whole) wholeChapters++;
  }
  return parts.length ? parts.join('\n\n') : null;
}
