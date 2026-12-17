// Importa Flávio Josefo (tradução de Whiston, domínio público, Projeto Gutenberg) para o banco,
// separado por obra/livro/capítulo/seção, para conferir citações como "Antiguidades 10.2.2".
// Uso: node scripts/ingest-josephus.mjs   (precisa das variáveis do Supabase no ambiente)
import { createClient } from '@supabase/supabase-js';

const WORKS = [
  { id: 'ant', gutenberg: 2848, name: 'Antiguidades dos Judeus', hasChapters: true },
  { id: 'war', gutenberg: 2850, name: 'Guerras dos Judeus', hasChapters: true },
  { id: 'apion', gutenberg: 2849, name: 'Contra Apião', hasChapters: false },
];
const ROMAN = { I: 1, V: 5, X: 10, L: 50 };
const romanToInt = (r) => /^\d+$/.test(r) ? parseInt(r, 10) : [...r].reduce((acc, ch, i, a) => (ROMAN[ch] < (ROMAN[a[i + 1]] || 0) ? acc - ROMAN[ch] : acc + ROMAN[ch]), 0);

function parse(work, text) {
  const lines = text.replace(/\r/g, '').split('\n');
  const rows = new Map(); // key -> { book, chapter, sections }
  let book = null, chapter = work.hasChapters ? null : 0, sections = null, cur = null, lastN = 0;
  const flush = () => {
    if (cur && sections && book != null) {
      const key = `${book}_${chapter}`;
      if (!rows.has(key)) rows.set(key, { book, chapter, sections: {} });
      Object.assign(rows.get(key).sections, sections);
    }
  };
  const startChapter = () => { sections = {}; cur = null; lastN = 0; };
  for (const line of lines) {
    let m;
    if ((m = line.match(/^BOOK\s+([IVXL]+|\d+)\b\.?/))) { flush(); book = romanToInt(m[1]); if (work.hasChapters) { chapter = null; sections = null; } else { chapter = 0; startChapter(); } cur = null; continue; }
    if (work.hasChapters && (m = line.match(/^CHAPTER\s+(\d+)\b\.?/))) { flush(); chapter = parseInt(m[1], 10); startChapter(); continue; }
    if (sections == null) continue;
    if ((m = line.match(/^(\d{1,3})\.\s+(\S.*)$/)) && (parseInt(m[1], 10) === lastN + 1 || (lastN === 0 && parseInt(m[1], 10) === 1))) {
      lastN = parseInt(m[1], 10); cur = String(lastN); sections[cur] = m[2]; continue;
    }
    if (cur && line.trim() && !/^\*\*\*/.test(line)) sections[cur] += ' ' + line.trim();
  }
  flush();
  return rows;
}

const supabase = createClient(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY);
let total = 0;
for (const w of WORKS) {
  const res = await fetch(`https://www.gutenberg.org/cache/epub/${w.gutenberg}/pg${w.gutenberg}.txt`);
  const full = await res.text();
  const start = full.indexOf('*** START OF');
  const end = full.indexOf('*** END OF');
  const rows = parse(w, full.slice(start > 0 ? start : 0, end > 0 ? end : undefined));
  const batch = [...rows.values()].filter((r) => Object.keys(r.sections).length > 0).map((r) => {
    const id = `jos_${w.id}_${r.book}_${r.chapter}`;
    return { id, collection: 'josephus', data: { id, work: w.id, workName: w.name, book: r.book, chapter: r.chapter, sections: r.sections } };
  });
  for (let i = 0; i < batch.length; i += 25) {
    const { error } = await supabase.from('adma_content').upsert(batch.slice(i, i + 25), { onConflict: 'id' });
    if (error) throw error;
  }
  const books = new Set(batch.map((b) => b.data.book));
  console.log(`${w.name}: ${batch.length} capítulos/blocos, ${books.size} livros, ${batch.reduce((n, b) => n + Object.keys(b.data.sections).length, 0)} seções`);
  total += batch.length;
}
console.log('total de linhas gravadas:', total);
