// Pérolas de Ouro: conferência determinística (sem IA). Usado no servidor (gemini.js) e no revisor do app.
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Mesma obra e mesma localização = mesma chave, mesmo escritas de formas diferentes
export function chaveFonte(autor, ref) {
  const a = semAcento(autor).replace(/[*_]/g, '');
  const familia = /jose?f|josephus/.test(a) ? 'josefo'
    : /mishn/.test(a) ? 'mishna'
    : /talmud/.test(a) ? (/jerusal/.test(a) ? 'talmud-j' : 'talmud')
    : /midrash|midrax/.test(a) ? (/tan.?uma/.test(a) ? 'tanhuma' : 'midrash')
    : /filon|philo/.test(a) ? 'filon'
    : /maimon/.test(a) ? 'maimonides'
    : /zohar/.test(a) ? 'zohar' : a.trim();
  let r = semAcento(ref).replace(/[*_]/g, '')
    .replace(/\b(tratado|pirkei|pirke|flavio josefo)\b/g, ' ')
    .replace(/antiguidades( (dos judeus|judaicas))?|antiquities( of the jews)?/g, 'ant')
    .replace(/guerras?( (dos judeus|judaicas?))?|wars?( of the jews)?/g, 'guerra')
    .replace(/contra a?pi[ao]o|against apion/g, 'apiao')
    .replace(/(\d)\s*[:,.]\s*(?=\d)/g, '$1.')
    .replace(/\s+/g, ' ').replace(/^[\s,.]+|[\s,.]+$/g, '');
  return `${familia}|${r}`;
}

const FONTE_RE = /\{\{([^{}|]+)\|([^{}|]+)(?:\|[^{}]*)?\}\}/g;
const chavesDe = (t) => [...String(t).matchAll(FONTE_RE)].map((m) => chaveFonte(m[1], m[2]));
export const listarChaves = (t) => [...new Set(chavesDe(t))];

const MARCA = /(\*\*\s*)?P[ÉE]ROLA DE OURO\s*:?(\s*\*\*)?\s*:?/i;

// Separa o texto em pedaços "pérola" e "resto". A pérola vai da marca até a fonte {{ }} (ou linha em branco/título).
function partir(texto) {
  const linhas = String(texto).split('\n');
  const partes = [];
  const resto = (l) => partes.push({ perola: false, txt: l });
  for (let i = 0; i < linhas.length; i++) {
    const m = linhas[i].match(MARCA);
    if (!m || /^\s*#/.test(linhas[i])) { resto(linhas[i]); continue; }
    const antes = linhas[i].slice(0, m.index).replace(/^\s*(>|[-*]|\d+\.)?\s*$/, '').trimEnd();
    if (antes) resto(antes);
    let bloco = linhas[i].slice(m.index);
    const vazia = () => !bloco.replace(MARCA, '').trim();
    while (i + 1 < linhas.length && !/\}\}/.test(bloco)) {
      const prox = linhas[i + 1];
      if (/^\s*#/.test(prox) || MARCA.test(prox)) break;
      if (!prox.trim()) { if (!vazia()) break; i++; continue; } // marca sozinha: o texto vem depois
      bloco += '\n' + prox; i++;
    }
    partes.push({ perola: true, txt: bloco });
  }
  return partes;
}
const juntar = (partes) => partes.map((p) => p.txt).join('\n').replace(/\n{3,}/g, '\n\n').trim();

// Remove a Pérola cujas fontes já apareceram antes no texto. A primeira fica.
export function removerPerolasRepetidas(texto) {
  const original = String(texto || '');
  const vistas = new Set();
  const removidas = [];
  const fica = partir(original).filter((p) => {
    const chaves = chavesDe(p.txt);
    if (p.perola && chaves.length && chaves.every((k) => vistas.has(k))) { removidas.push(chaves.join(', ')); return false; }
    chaves.forEach((k) => vistas.add(k));
    return true;
  });
  return removidas.length ? { texto: juntar(fica), removidas } : { texto: original, removidas };
}

// Números com unidade (dias, anos, medidas) precisam estar no texto da fonte (em inglês)
const NUMEROS = { dois: 'two', duas: 'two', tres: 'three', quatro: 'four', cinco: 'five', seis: 'six', sete: 'seven', oito: 'eight', nove: 'nine', dez: 'ten', onze: 'eleven', doze: 'twelve', quinze: 'fifteen', vinte: 'twenty', trinta: 'thirty', quarenta: 'forty', cinquenta: 'fifty', sessenta: 'sixty', setenta: 'seventy', cem: 'hundred', duzentos: 'two hundred', duzentas: 'two hundred', trezentos: 'three hundred', trezentas: 'three hundred', mil: 'thousand' };
const UNIDADES = { dia: 'day', ano: 'year', mes: 'month', hora: 'hour', semana: 'week', covado: 'cubit', estadio: '(furlong|stad)', talento: 'talent', quilometro: null, km: null, metro: null };
export function numerosConferem(frase, fonte) {
  const f = semAcento(frase).replace(FONTE_RE, ' ').replace(/\[\[([^\]|]+)\|[^\]]*\]\]/g, '$1');
  const s = semAcento(fonte).replace(/-/g, ' ');
  const re = new RegExp(`\\b(\\d+|${Object.keys(NUMEROS).join('|')})\\s+(dia|ano|mes|hora|semana|covado|estadio|talento|quilometro|km|metro)(?:e?s)?\\b`, 'g');
  return [...f.matchAll(re)].every(([, n, u]) => {
    const unidade = UNIDADES[u];
    if (!unidade) return false; // conversão para medida moderna não está na fonte
    const num = NUMEROS[n] ? `(${NUMEROS[n]})` : n;
    return new RegExp(`\\b${num}\\b[^.;]{0,30}\\b${unidade}`).test(s);
  });
}

// Mantém só Pérolas cuja fonte teve o texto real conferido. conferidas: [{ chave, texto }]
export function filtrarPerolasNaoConferidas(texto, conferidas = []) {
  const original = String(texto || '');
  const fontes = new Map(conferidas.map((c) => [c.chave, c.texto]));
  const removidas = [];
  const fica = [];
  for (const p of partir(original)) {
    if (p.perola) {
      const chaves = chavesDe(p.txt);
      const ok = chaves.length && chaves.every((k) => fontes.has(k)) && numerosConferem(p.txt, chaves.map((k) => fontes.get(k)).join(' '));
      if (ok) fica.push(p); else removidas.push(chaves.join(', ') || 'sem fonte');
      continue;
    }
    // fonte solta entre parênteses no corpo do texto, sem conferência: sai só o parêntese
    const txt = p.txt.replace(/\s*\(\s*\{\{([^{}|]+)\|([^{}|]+)(?:\|[^{}]*)?\}\}\s*\)/g, (m, a, r) => {
      const k = chaveFonte(a, r);
      if (fontes.has(k)) return m;
      removidas.push(k);
      return '';
    });
    fica.push({ perola: false, txt });
  }
  return removidas.length ? { texto: juntar(fica), removidas } : { texto: original, removidas };
}
