// Léxico real (Strong + BDB hebraico / Thayer grego) via bolls.life, para o modelo citar palavras do original
// SEM inventar: a KJV marca cada palavra do versículo com o número de Strong, e o dicionário BDBT dá o verbete.
const BOLLS = 'https://bolls.life';

// Partículas/artigos muito comuns que só poluem o apoio ao comentário
const SKIP_HEBREW = new Set([853, 413, 834, 3588, 5921, 518, 1961, 3808, 3605, 1571, 4480, 5973, 1992, 1931, 1931]);
const SKIP_GREEK = new Set([3588, 2532, 1161, 1722, 1519, 1537, 846, 3739, 1063, 3754, 2443, 4314, 575, 1909, 1510, 2258, 3778, 3303, 5100, 3361, 3756]);

const cache = (globalThis.__admaLexCache = globalThis.__admaLexCache || new Map());

const stripHtml = (h) => String(h || '')
  .replace(/<br\s*\/?>/gi, ' ')
  .replace(/<\/(p|li|ol)>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

async function fetchJson(url, ms) {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchEntry(prefix, n) {
  const key = `${prefix}${n}`;
  if (cache.has(key)) return cache.get(key);
  try {
    const arr = await fetchJson(`${BOLLS}/dictionary-definition/BDBT/${key}/`, 8000);
    const raw = arr?.[0]?.definition || '';
    const original = (raw.match(/<(?:he|el)>(.*?)<\/(?:he|el)>/i) || [])[1] || '';
    const translit = (raw.match(/Transliteration:\s*<b>(.*?)<\/b>/i) || [])[1] || '';
    // Hebraico (BDB): depois de "BDB Definition"; grego (Thayer): depois de "Definition"
    const defStart = raw.search(/BDB Definition|Definition:/i);
    let def = stripHtml(defStart >= 0 ? raw.slice(defStart) : raw)
      .replace(/^(BDB Definition|Definition):?\s*/i, '');
    def = def.replace(/\s*(Origin|TDNT|Part\(s\) of speech|Part of speech)[\s\S]*$/i, '').trim().slice(0, 170);
    const entry = original || translit ? { key, original: stripHtml(original), translit: stripHtml(translit), def } : null;
    cache.set(key, entry);
    return entry;
  } catch {
    return null; // sem verbete: a palavra simplesmente não entra na lista
  }
}

// Monta o bloco de léxico de um versículo (bookId = número do livro na bolls.life: 1..66)
// Guarda o bloco pronto de cada versículo no banco (coleção lexicon_cache): na primeira vez busca na bolls.life
// (lenta e com limite de uso); depois é instantâneo. allowFetch=false só usa o que já está guardado.
export async function getLexiconBlock(supabase, bookId, chapter, verse, allowFetch = true) {
  if (!bookId || !chapter || !verse) return null;
  const cacheId = `lex_${bookId}_${chapter}_${verse}`;
  if (supabase) {
    try {
      const { data } = await supabase.from('adma_content').select('data').eq('collection', 'lexicon_cache').eq('id', cacheId).maybeSingle();
      if (data?.data?.block) return data.data.block;
    } catch { /* segue sem cache */ }
  }
  if (!allowFetch) return null;
  const built = await buildLexiconBlock(bookId, chapter, verse);
  if (built && built.complete && supabase) {
    try {
      await supabase.from('adma_content').upsert({ id: cacheId, collection: 'lexicon_cache', data: { id: cacheId, block: built.block } }, { onConflict: 'id' });
    } catch { /* não é crítico */ }
  }
  return built ? built.block : null;
}

async function buildLexiconBlock(bookId, chapter, verse) {
  const isNT = bookId >= 40;
  const prefix = isNT ? 'G' : 'H';
  const skip = isNT ? SKIP_GREEK : SKIP_HEBREW;
  try {
    const rows = await fetchJson(`${BOLLS}/get-text/KJV/${bookId}/${chapter}/?verses=${verse}`, 9000);
    const text = Array.isArray(rows) ? rows.find((r) => r.verse === Number(verse))?.text : null;
    if (!text) return null;

    // "took<S>3947</S>" -> { en: "took", n: 3947 }
    const pairs = [];
    const seen = new Set();
    const re = /([^<>]*?)<S>(\d+)<\/S>/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      const n = parseInt(m[2], 10);
      const en = m[1].replace(/[.,;:!?]/g, '').trim().split(/\s+/).slice(-3).join(' ');
      if (skip.has(n) || seen.has(n)) continue;
      seen.add(n);
      pairs.push({ n, en });
      if (pairs.length >= 14) break;
    }
    if (pairs.length === 0) return null;

    // No máximo 3 pedidos ao mesmo tempo (a bolls.life limita o uso)
    const entries = [];
    for (let i = 0; i < pairs.length; i += 3) {
      entries.push(...(await Promise.all(pairs.slice(i, i + 3).map((p) => fetchEntry(prefix, p.n)))));
    }
    const lines = [];
    pairs.forEach((p, i) => {
      const e = entries[i];
      if (!e) return;
      lines.push(`- [${prefix}${p.n}] ${e.original} (${e.translit}) — traduzido por "${p.en || '?'}" — ${e.def}`);
    });
    if (lines.length === 0) return null;

    const block = `--- LÉXICO OFICIAL DE APOIO (Strong + ${isNT ? 'Thayer' : 'BDB'}) — palavras do ${isNT ? 'grego' : 'hebraico'} DESTE versículo ---
${lines.join('\n')}
--- FIM DO LÉXICO ---
REGRA DOS ORIGINAIS: ao citar palavras em ${isNT ? 'grego' : 'hebraico'}, use SOMENTE termos desta lista, com a transliteração e o sentido daqui. NÃO cite nenhuma palavra original que não esteja nela, e não atribua a uma palavra um sentido que o verbete não traz. Se nenhuma palavra da lista ajudar, não cite termo original.`;
    return { block, complete: lines.length === pairs.length };
  } catch {
    return null;
  }
}
