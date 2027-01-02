// Fontes primárias guardadas no banco (hoje: Flávio Josefo, tradução de Whiston, domínio público).
// Coleção "josephus": id "jos_<obra>_<livro>_<capítulo>", { sections: { "1": "...", "2": "..." } }
const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

// exata: só devolve se achar a seção pedida (usado para conferir Pérolas antes de escrever)
export async function getJosephusPassage(supabase, source, reference, { exata = false } = {}) {
  if (!supabase || !/jose?f|josephus/i.test(stripAccents(String(source)))) return null;
  const ref = stripAccents(String(reference).toLowerCase());
  let work = null;
  if (/antigu|antiq|\bant\b/.test(ref)) work = 'ant';
  else if (/guerra|wars|bell/.test(ref)) work = 'war';
  else if (/apia|apion/.test(ref)) work = 'apion';
  if (!work) return null;

  const nums = ref.match(/(\d+)\s*[.:,]\s*(\d+)(?:\s*[.:,]\s*(\d+))?/);
  if (!nums) return null;
  const book = parseInt(nums[1], 10);
  const chapter = work === 'apion' ? 0 : parseInt(nums[2], 10);
  const section = work === 'apion' ? parseInt(nums[2], 10) : (nums[3] ? parseInt(nums[3], 10) : null);

  const id = `jos_${work}_${book}_${chapter}`;
  const { data } = await supabase.from('adma_content').select('data').eq('collection', 'josephus').eq('id', id).maybeSingle();
  const row = data?.data;
  if (!row?.sections) return null;

  const names = { ant: 'Antiguidades dos Judeus', war: 'Guerras dos Judeus', apion: 'Contra Apião' };
  const label = work === 'apion' ? `${names[work]} ${book}.${section}` : `${names[work]} ${book}.${chapter}${section ? '.' + section : ''}`;
  if (exata) return section && row.sections[String(section)] ? { ref: label, text: row.sections[String(section)] } : null;
  if (section && row.sections[String(section)]) {
    const next = row.sections[String(section + 1)];
    const text = row.sections[String(section)] + (next ? `\n\n[seção seguinte, ${section + 1}]: ${next}` : '');
    return { ref: label, text: text.slice(0, 6000) };
  }
  // Sem a seção exata: devolve o capítulo (limitado), para o modelo recortar o trecho certo
  const whole = Object.entries(row.sections).map(([n, t]) => `[${n}] ${t}`).join('\n\n');
  return { ref: label + ' (capítulo inteiro, seção não localizada)', text: whole.slice(0, 9000) };
}
