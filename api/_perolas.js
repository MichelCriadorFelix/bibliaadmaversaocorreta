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
  const r = semAcento(ref).replace(/[*_]/g, '')
    .replace(/\b(tratado|pirkei|pirke|flavio josefo)\b/g, ' ')
    .replace(/\b(antiguidades|antiquities|antiq|ant)\b\.?( (dos judeus|judaicas|of the jews))?/g, 'ant')
    .replace(/\b(guerras?|wars?)\b( (dos judeus|judaicas?|of the jews))?/g, 'guerra')
    .replace(/\b(contra a?pi[ao]o|against apion)\b/g, 'apiao')
    .replace(/(\d)\s*[:,.]\s*(?=\d)/g, '$1.')
    .replace(/(?<!\d)[.,;:()]|[.,;:()](?!\d)/g, ' ') // pontuação só vale entre números
    .replace(/\s+/g, ' ').trim();
  return `${familia}|${r}`;
}

const FONTE_RE = /\{\{([^{}|]+)\|([^{}|]+)((?:\|[^{}]*)?)\}\}/g;
const chavesDe = (t) => [...String(t).matchAll(FONTE_RE)].map((m) => chaveFonte(m[1], m[2]));
export const listarChaves = (t) => [...new Set(chavesDe(t))];

// Marca com ** ou ":" (qualquer caixa). No meio de uma frase só vale com os dois, para não cortar prosa
// como "é uma pérola de ouro para a igreja"
const MARCA = /\*\*\s*p[ée]rola de ouro\s*:?\s*(\*\*)?\s*:?|p[ée]rola de ouro\s*(\*\*)?\s*:(\s*\*\*)?/i;
function acharMarca(linha) {
  for (const m of linha.matchAll(new RegExp(MARCA, 'gi'))) {
    const noInicio = /(^\s*(>|[-*]|\d+\.)?|[.!?])\s*$/.test(linha.slice(0, m.index));
    if (noInicio || (m[0].includes('**') && m[0].includes(':'))) return m;
  }
  return null;
}

// Separa o texto em pedaços "pérola" e "resto". A pérola é a linha da marca; as linhas seguintes só entram
// se a fonte {{ }} fechar no mesmo parágrafo.
function partir(texto) {
  const linhas = String(texto).split('\n');
  const partes = [];
  const resto = (l) => partes.push({ perola: false, txt: l });
  const corta = (l) => !l.trim() || /^\s*#/.test(l) || Boolean(acharMarca(l));
  for (let i = 0; i < linhas.length; i++) {
    const m = acharMarca(linhas[i]);
    if (!m || /^\s*#/.test(linhas[i])) { resto(linhas[i]); continue; }
    const antes = linhas[i].slice(0, m.index).replace(/^\s*(>|[-*]|\d+\.)?\s*$/, '').trimEnd();
    if (antes) resto(antes);
    let bloco = linhas[i].slice(m.index);
    if (!/\}\}/.test(bloco)) {
      let j = i + 1;
      // marca sozinha na linha: o texto dela é o parágrafo seguinte
      if (!bloco.replace(MARCA, '').trim()) while (j < linhas.length && !linhas[j].trim()) j++;
      for (; j < linhas.length && !corta(linhas[j]); j++) {
        if (/\}\}/.test(linhas[j])) { bloco += '\n' + linhas.slice(i + 1, j + 1).filter((l) => l.trim()).join('\n'); i = j; break; }
      }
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

// Crases em volta de [[glossário]] ou {{fonte}} fazem a marca aparecer como código na tela
export const tirarCrases = (texto) => String(texto || '').replace(/`+[ \t]*((?:\[\[|\{\{)[^`]*?(?:\]\]|\}\}))[ \t]*`+/g, '$1');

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

// Só se confere o que aponta um trecho: Zohar devolve a parashá inteira; Mishná precisa de capítulo.mishná
// e Talmud de fólio (58b) ou capítulo.halaká
export function podeConferir(autor, ref) {
  const [familia, r] = chaveFonte(autor, ref).split('|');
  if (familia === 'zohar') return false;
  if (familia === 'mishna') return /\d+\.\d+/.test(r);
  if (familia === 'talmud' || familia === 'talmud-j') return /\d+[ab]\b|\d+\.\d+/.test(r);
  return true;
}

// Palavras que, antes da citação, deixam a frase pedindo o nome do autor
const PEDE_NOME = /(^|[\s(])(em|no|na|nos|nas|de|do|da|dos|das|por|pelo|pela|com|ao|à|o|a|os|as|segundo|conforme|consoante|historiador|ver|vide|cf\.|como (relata|registra|conta|diz|escreve|informa|narra|afirma)|relata|registra)\s*$/i;

// Citação solta no corpo, sem conferência: sai a citação inteira (fica o nome só se a frase depender dele)
function tirarCitacoes(corpo, fontes, removidas) {
  const fora = (a, r, resto) => {
    const motivo = motivoCitacao(a, r, resto, fontes);
    if (motivo) removidas.push(`${chaveFonte(a, r)}: ${motivo}`);
    return Boolean(motivo);
  };
  return corpo
    // sozinha entre parênteses: sai o parêntese inteiro
    .replace(/[ \t]*\(\s*\{\{([^{}|]+)\|([^{}|]+)((?:\|[^{}]*)?)\}\}\s*\)/g, (m, a, r, resto) => fora(a, r, resto) ? '' : m)
    .replace(FONTE_RE, (m, a, r, resto, pos, tudo) => {
      if (!fora(a, r, resto)) return m;
      const antes = tudo.slice(0, pos), depois = tudo.slice(pos + m.length);
      // é o sujeito da frase: "{{Josefo}} registra que..."
      const sujeito = /(^|[.!?:]|\bque|\be)\s*$/i.test(antes) && /^\s+\p{Ll}/u.test(depois);
      return PEDE_NOME.test(antes) || sujeito ? a.replace(/[*_]/g, '').trim() : '\u0000';
    })
    // limpa a pontuação que sobra no lugar da citação apagada
    .replace(/\(\s*\u0000\s*[;,]\s*/g, '(')
    .replace(/[ \t]*[;,—–]?[ \t]*\u0000(?=\s*[.;,:!?)])/g, '')
    .replace(/^\u0000[ \t]*/gm, '')
    .replace(/[ \t]*\u0000/g, '');
}

// Trava do trecho: o escritor copia, no 4º campo, as palavras da fonte que sustentam a frase
// ({{autor | ref | resumo | TRECHO: ...}}). O código confere que elas estão no texto daquela referência.
const MIN_PALAVRAS = 5;
const trechoDe = (resto) => (String(resto || '').match(/\|\s*TRECHO\s*:\s*([\s\S]*)$/i)?.[1] || '').trim();
// caixa, acentos, vogais do hebraico, espaços e pontuação não contam
const soPalavras = (t) => semAcento(String(t).replace(/[æÆ]/g, 'ae').replace(/[œŒ]/g, 'oe')).replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function trechoExiste(trecho, fonte) {
  const t = soPalavras(trecho);
  if (t.split(' ').length < MIN_PALAVRAS) return false;
  const f = soPalavras(fonte);
  // a segunda forma ignora números soltos de nota de rodapé que vêm no meio do texto de Josefo
  return [f, f.replace(/(^| )\d{1,3}(?= |$)/g, '')].some((x) => ` ${x} `.includes(` ${t} `));
}

function motivoCitacao(autor, ref, resto, fontes) {
  const fonte = fontes.get(chaveFonte(autor, ref));
  if (fonte === undefined) return 'fonte não conferida';
  const trecho = trechoDe(resto);
  if (!trecho) return 'sem trecho';
  if (soPalavras(trecho).split(' ').length < MIN_PALAVRAS) return 'trecho curto demais';
  return trechoExiste(trecho, fonte) ? null : 'trecho não está nessa referência';
}

// Afirmações fortes que só entram se o trecho copiado também falar delas
const NOMES = [
  [/\b(augusto|cesar|imperador)\b/, /augustus|caesar|emperor/],
  [/\b(messias|messianic[ao]s?)\b/, /messiah|christ|משיח/],
  [/\bmoises\b/, /moses|משה/],
  [/\brestaurador/, /restor/],
];

function motivoPerola(txt, fontes) {
  const citacoes = [...txt.matchAll(FONTE_RE)];
  if (!citacoes.length) return 'sem fonte';
  for (const [, a, r, resto] of citacoes) {
    const motivo = motivoCitacao(a, r, resto, fontes);
    if (motivo) return motivo;
  }
  const trechos = citacoes.map((m) => trechoDe(m[3])).join('. ');
  if (!numerosConferem(txt, trechos)) return 'número fora do trecho';
  const frase = semAcento(txt.replace(FONTE_RE, ' ').replace(/\[\[([^\]|]+)\|[^\]]*\]\]/g, '$1'));
  const ingles = soPalavras(trechos);
  return NOMES.some(([pt, en]) => pt.test(frase) && !en.test(ingles)) ? 'nome ou título fora do trecho' : null;
}

// Mantém só Pérolas com texto real conferido e trecho que bate. conferidas: [{ chave, texto }]
// Devolve o texto já sem o campo TRECHO (a tela e o formato salvo continuam {{autor | ref | resumo}}).
export function filtrarPerolasNaoConferidas(texto, conferidas = []) {
  const original = String(texto || '');
  const fontes = new Map(conferidas.map((c) => [c.chave, c.texto]));
  const removidas = [];
  const fica = [];
  let mantidas = 0;
  let corpo = [];
  const fecharCorpo = () => {
    if (corpo.length) fica.push({ perola: false, txt: tirarCitacoes(corpo.join('\n'), fontes, removidas) });
    corpo = [];
  };
  for (const p of partir(original)) {
    if (!p.perola) { corpo.push(p.txt); continue; }
    fecharCorpo();
    const motivo = motivoPerola(p.txt, fontes);
    if (motivo) removidas.push(`${listarChaves(p.txt).join(', ') || 'sem referência'}: ${motivo}`);
    else { mantidas++; fica.push(p); }
  }
  fecharCorpo();
  const saida = (removidas.length ? juntar(fica) : original).replace(/[ \t]*\|\s*TRECHO\s*:[^{}]*(?=\}\})/gi, '') // o trecho pode ter quebra de linha
    .replace(/[ \t]*\|\s*TRECHO\s*:[^\n]*?(?=\}\}|$)/gim, ''); // marca malformada não pode aparecer na tela
  return { texto: saida, removidas, mantidas };
}
