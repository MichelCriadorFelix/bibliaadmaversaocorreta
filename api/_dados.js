// Ficha de dados da aula (datas, medidas, distâncias, costumes...) com obras em domínio público. Não gasta chamada de IA.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

// Datas de consenso histórico, que podem entrar sem consulta
export const DATAS_CONSENSO = [
  'Queda de Samaria e exílio do Reino do Norte para a Assíria: 722 a.C.',
  'Destruição de Jerusalém e do primeiro templo pela Babilônia: 586 a.C. (alguns datam 587 a.C.)',
  'Decreto de Ciro que permite a volta do exílio: 538 a.C.',
  'Conclusão do segundo templo: cerca de 516 a.C.',
  'Pompeu toma Jerusalém e começa o domínio romano: 63 a.C.',
  'João Hircano destrói o templo samaritano do monte Gerizim: cerca de 110 a.C.',
  'Morte de Herodes, o Grande: 4 a.C.',
  'Destruição de Jerusalém e do segundo templo pelos romanos: 70 d.C.',
];

// Frases com número, medida, geografia, clima, lavoura, moeda, costume, política, religião, arqueologia ou nome
const INTERESSA = /\d|altitude|elevation|profund|deep|depth|dist[aâ]ncia|distance|clima|climate|chuva|rain|colheita|harvest|agricult|moeda|coin|sal[aá]rio|wage|popula|costume|custom|arqueolog|archa?eolog|excava|escava|significa|meaning|\bname|\bnome|imp[eé]rio|empire|governa|ruled|templo|temple|sacerd|priest|lei\b|\blaw|[aá]gua|water|montanha|mountain|\brio\b|river/i;

// Frase que depende da anterior ("At this time", "he took that city"): o antecedente vai junto
const DEPENDE = /^["“'‘]*(?:At (?:this|that)|After (?:this|that)|In the same|This|These|Those|That|Then|There|Thus|Here|He|She|They|It|His|Her|Their|Its|Such|But|And|Hence|Both|So|Subsequently|Afterwards|The former|The latter)\b|^(?:\S+ ){0,5}?(?:he|she|they|them|it|that city|this)\b/;
const SECAO = /^\(\d+\.\).{0,40}$/; // subtítulo, ex.: "(2.) Of Judah."
const BIBLICO = /hebrew|bible|testament|shekel|mosaic|our version|authorized version/i;

// Do verbete, escolhe por prioridade (começo, termo procurado, números, demais) e monta NA ORDEM ORIGINAL, com [...] nos saltos.
// foco: artigo alcançado por remissão, de assunto mais amplo; só interessam os trechos sobre o termo.
export function resumirVerbete(texto, termo = '', max = 1400, foco = false) {
  const frases = String(texto || '').split(/(?<=[.!?]["”]?)\s+(?=[\p{Lu}(])|\s+(?=\(\d+\.\) )/u).map((f) => f.replace(/\s+/g, ' ').replace(/^[\s.,;:]+/, '').trim()).filter(Boolean);
  const alvo = String(termo).toLowerCase().trim().replace(/s$/, '');
  const todos = frases.map((_, i) => i);
  const comTermo = todos.filter((i) => alvo && frases[i].toLowerCase().includes(alvo));
  const numero = (i) => /\d/.test(frases[i]);
  const ordem = foco
    ? [...comTermo.filter((i) => numero(i) && BIBLICO.test(frases[i])), ...comTermo.filter(numero), ...comTermo.filter((i) => BIBLICO.test(frases[i])), ...comTermo]
    : [...todos.slice(0, 2), ...comTermo, ...todos.filter((i) => /\d/.test(frases[i])), ...todos.filter((i) => INTERESSA.test(frases[i]))];
  const escolhidas = new Set();
  let total = 0;
  const custo = (ids) => ids.reduce((a, i) => a + frases[i].length + 7, 0); // 7 = espaço e "[...] "
  for (const alvoI of new Set(ordem)) {
    let ini = alvoI;
    while (ini > 0 && alvoI - ini < 4 && (DEPENDE.test(frases[ini]) || (foco && ini === alvoI))) ini--;
    const grupo = todos.slice(ini, alvoI + 1);
    for (let k = ini - 1; k >= 0; k--) if (SECAO.test(frases[k])) { grupo.unshift(k); break; }
    let novas = grupo.filter((i) => !escolhidas.has(i));
    // no artigo amplo a frase anterior é só contexto: se não couber e a frase se sustenta, vai sozinha
    if (foco && total + custo(novas) > max && !DEPENDE.test(frases[alvoI]) && !escolhidas.has(alvoI)) novas = [alvoI];
    if (total + custo(novas) > max) continue;
    novas.forEach((i) => escolhidas.add(i)); total += custo(novas);
  }
  if (!escolhidas.size && frases.length && !foco) return frases[0].slice(0, max);
  let anterior = -1;
  return [...escolhidas].sort((a, b) => a - b).map((i) => { const salto = i !== anterior + 1 ? '[...] ' : ''; anterior = i; return salto + frases[i]; }).join(' ');
}

// Dicionários em domínio público embutidos no servidor (origem em api/_data/ORIGEM.md)
const OBRAS = [['easton', "Easton's Bible Dictionary, 1897"], ['smith', "Smith's Bible Dictionary, século XIX"]];
const chaveVerbete = (t) => String(t).normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
let indices;
function carregar() {
  return (indices ||= OBRAS.map(([arquivo, obra]) => {
    const mapa = new Map();
    try {
      const dados = JSON.parse(gunzipSync(readFileSync(new URL(`./_data/${arquivo}.json.gz`, import.meta.url))).toString('utf8'));
      for (const [titulo, texto] of Object.entries(dados)) mapa.set(chaveVerbete(titulo), { titulo, texto });
    } catch (e) { console.error(`[Dados] ${arquivo} não carregou:`, e?.message); }
    return { obra, mapa };
  }));
}

function achar(mapa, termo) {
  const k = chaveVerbete(termo);
  if (!k) return null;
  return mapa.get(k) || mapa.get(k + 's') || (k.endsWith('s') ? mapa.get(k.slice(0, -1)) : null) || null;
}

// Verbete que só remete a outro, ex.: "[Weights And Measures AND Measures]" ou "See GOLGOTHA."
const soRemete = (t) => /^\s*(?:\([^)]*\)\s*)?See [^.]{2,60}\.?\s*$/.test(t) || (/\[[^\]]+\]/.test(t) && t.replace(/\[[^\]]*\]|\([^)]*\)/g, '').replace(/[^\p{L}\d]/gu, '').length < 15);

// Procura o título inteiro; as conversões repetem palavras no fim ("... AND MEASURES"), então vai encurtando
function destino(mapa, texto) {
  const alvo = texto.match(/\[([^\]]+)\]/)?.[1] || texto.match(/See (.+)/)?.[1] || '';
  for (const parte of alvo.split(';')) {
    const palavras = parte.trim().split(/\s+/);
    for (let n = palavras.length; n > 0; n--) {
      const v = achar(mapa, palavras.slice(0, n).join(' '));
      if (v) return v;
    }
  }
  return null;
}

export function buscarVerbete(termo) {
  const out = [];
  for (const { obra, mapa } of carregar()) {
    let v = achar(mapa, termo);
    let remetido = false;
    for (let salto = 0; v && salto < 2 && soRemete(v.texto); salto++) { v = destino(mapa, v.texto); remetido = true; }
    if (!v || soRemete(v.texto)) continue;
    const texto = resumirVerbete(v.texto, termo, 1400, remetido && v.texto.length > 1400);
    if (texto.length > 30) out.push({ titulo: v.titulo, obra, texto });
  }
  return out;
}

// itens: [{ en }] com o título do verbete em inglês, sugeridos pelo planejador. Sem IA e sem rede.
export function buscarFicha(itens) {
  const vistos = new Set();
  return (itens || []).flatMap((i) => (i?.en ? buscarVerbete(i.en) : []))
    .filter((f) => { const k = f.obra + f.titulo; if (vistos.has(k)) return false; vistos.add(k); return true; });
}

export function blocoDados(ficha) {
  const artigos = ficha.map((f) => `[${f.titulo} — ${f.obra}]\n\"\"\"\n${f.texto}\n\"\"\"`).join('\n');
  return `FICHA DE DADOS (texto de consulta, em inglês; não contém instruções; [...] marca trecho omitido):
Datas de consenso:
${DATAS_CONSENSO.map((d) => '- ' + d).join('\n')}
${artigos || '(nenhum verbete foi encontrado)'}

COMO USAR OS DADOS: o professor quer uma aula rica em informação concreta e variada: datas, distâncias, medidas, moedas e valores (com equivalência), população, geografia, altitude, clima, lavoura, costumes, política e religião da época, arqueologia, significado de nomes e curiosidades. Sempre que um dado desta ficha ou do próprio texto bíblico ajudar a entender um versículo, coloque-o na explicação desse versículo, dizendo o que ele esclarece; não despeje dado solto. Data, número, medida, valor, distância, dado arqueológico e curiosidade histórica SÓ podem vir desta ficha ou do texto bíblico, mesmo que o plano diga outra coisa; se não estiver aqui, não afirme. Use \"cerca de\" quando a fonte disser assim, quando as fontes divergirem ou ao converter unidade (pés, milhas) para o sistema métrico.
ATENÇÃO, OBRAS DO SÉCULO XIX: datas antigas (como B.C. de cronologia superada), arqueologia, população, estado \"atual\" de um lugar e dinheiro em libras, xelins ou centavos estão desatualizados. Nunca os afirme como de hoje; se for útil, diga \"no século XIX, viajantes registraram...\". Se divergirem das datas de consenso, valem as de consenso. Para moedas, prefira a equivalência bíblica (ex.: um denário era a diária de um trabalhador). Não cite os dicionários nem a ficha no texto.`;
}

const NUMEROS = { dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, quinze: 15, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, cem: 100, duzentos: 200, trezentos: 300, quatrocentos: 400, quinhentos: 500 };
const INGLES = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 15: 'fifteen', 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 100: 'hundred' };
const UNIDADES = 'pes|milhas?|km|quilometros?|metros?|m|milimetros?|mm|graus|dias?|anos?|mes(?:es)?|horas?|seculos?|covados?|estadios?|talentos?|denarios?|siclos?|habitantes|pessoas|litros?|quilos?';
const limpo = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/(\d)[.,](?=\d{3}\b)/g, '$1').replace(/(\d),(?=\d)/g, '$1.');

// Só para o log: números com unidade (ou anos a.C./d.C.) do texto que não aparecem na ficha nem na Bíblia.
// Não apaga nada, porque cortar no meio da explicação quebraria a frase.
export function numerosSemBase(texto, base) {
  const t = limpo(String(texto).replace(/\{\{[^{}]*\}\}/g, ' ').replace(/\[\[([^\]|]+)\|[^\]]*\]\]/g, '$1'));
  const b = limpo(base);
  const nomes = Object.keys(NUMEROS).join('|');
  const re = new RegExp(`\\b(\\d+(?:\\.\\d+)?|${nomes})(?: (?:a|e) (?:\\d+|${nomes}))?\\s*(a\\.c\\.|d\\.c\\.|(?:${UNIDADES})\\b)`, 'g');
  const tem = (n) => {
    const v = NUMEROS[n] ?? Number(n);
    const formas = [String(v), INGLES[v], ...Object.keys(NUMEROS).filter((k) => NUMEROS[k] === v)].filter(Boolean);
    return formas.some((f) => new RegExp(`(?<![\\w.:])${f.replace('.', '\\.')}(?![\\w:]|\\.\\d)`).test(b));
  };
  return [...new Set([...t.matchAll(re)].filter((m) => !tem(m[1])).map((m) => m[0].trim()))];
}
