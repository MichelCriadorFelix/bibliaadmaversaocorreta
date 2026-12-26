// Ponte entre o app e o motor novo (motor-avatar.js, gerado; não editar à mão).
// O motor só é baixado quando existe um avatar novo para desenhar.

export type Caixa = number[]; // [x, y, largura, altura] no sistema do boneco

export const CORPO: Caixa = [-30, -90, 660, 1210];
export const BUSTO: Caixa = [80, 0, 440, 440];
export const ROSTO: Caixa = [120, 40, 360, 420];
export const LISO = '#F3E8CC';

let pronto: any = null;
let carga: Promise<any> | null = null;

export function carregarMotor(): Promise<any> {
    if (!carga) {
        carga = import('./motor-avatar.js')
            .then(() => (pronto = (self as any).AV))
            .catch((e) => { carga = null; throw e; });
    }
    return carga;
}
export const motor = () => pronto;

const uri = (svg: string) => 'data:image/svg+xml,' + encodeURIComponent(svg);
const svg = (vb: Caixa, dentro: string) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}">${dentro}</svg>`;

// ---------- estado sempre válido ----------
export const PADRAO_SEXO: any = { m: { cabelo: 'curto', roupa: 'polo' }, f: { cabelo: 'ondas', roupa: 'blusa_saia' } };
export const INICIAL: any = {
    sexo: 'm', rosto: 'oval', pele: 'morena', cabelo: 'curto', corCab: 'castanho', boca: 'sorriso',
    roupa: 'polo', cor: 'azul', cor2: 'cinza', item: 'nada', fundo: 'creme', corpo: 'medio',
};
export const cabelosDe = (s: string) => (s === 'f' ? pronto.motor.CABELOS_F : pronto.motor.CABELOS_M);

// Mulher: sem barba, sem calça e sem "musculoso". `guarda` lembra o cabelo e a roupa de cada sexo.
export function validar(c: any, guarda: any = PADRAO_SEXO) {
    // Dado salvo que o motor não entende é descartado (volta ao padrão do desenho).
    // "punho" é a única cor em #rrggbb; as demais são o nome de uma cor da paleta.
    if (c.punho != null && !/^#[0-9a-f]{6}$/i.test(c.punho)) delete c.punho;
    for (const k of ['corSob', 'corBar']) if (c[k] != null && !Object.prototype.hasOwnProperty.call(pronto.motor.CAB, c[k])) delete c[k];
    for (const k of ['corCabeca', 'corGravata']) if (c[k] && !Object.prototype.hasOwnProperty.call(pronto.motor.PANO, c[k])) delete c[k];
    if (c.fase != null && !(typeof c.fase === 'number' && c.fase >= 0 && c.fase <= 1)) delete c.fase;
    const s = c.sexo === 'f' ? 'f' : 'm';
    c.sexo = s;
    if (!(c.cabelo in cabelosDe(s))) c.cabelo = guarda[s].cabelo;
    if (!pronto.motor.roupas_de(s).includes(c.roupa)) c.roupa = guarda[s].roupa;
    if (s === 'f') {
        c.barba = 'sem'; c.calca = ''; c.corCalca = '';
        if (c.corpo === 'musculoso') c.corpo = 'forte';
    } else {
        c.saia = ''; c.corSaia = ''; c.cilios = c.cilios || 'sem';
    }
    return c;
}

// ---------- desenho ----------
// Quanto a cabeça sobe ou desce conforme altura, cadeira, pulo e idade
export function ajuste(c: any) {
    const k = ({ baixo: 0.84, alto: 1.1 } as any)[c.altura] || 1;
    const sobe = c.cadeira ? 660 * (k - 1) * 0.5 - 92 : 660 * (k - 1);
    return (c.movimento === 'alegria' ? -46 : 0) - sobe + (c.idade === 'jovem' && !c.cadeira ? 65 : 0) + (c.idade === 'idoso' ? 12 : 0);
}

const figura = (c: any) => { pronto.motor._n = 0; return pronto.motor.figura({ ...c, fundo: 'creme' }); };

// Cenário sozinho. Espelhado dos dois lados para cobrir qualquer largura, sem faixas.
function cenario(k: string) {
    if (!k || k === 'creme') return '';
    const novo = k in pronto.mais.FUNDOS_NOVOS;
    const arte = novo ? pronto.mais.fundo_novo(k) : pronto.motor.fundo_app(k);
    const [e, d] = novo ? [-200, 800] : [-372, 972];
    return `<clipPath id="cf"><rect x="${e}" y="-600" width="${d - e + 1}" height="2400"/></clipPath>` +
        `<g id="cen" clip-path="url(#cf)">${arte}</g>` +
        `<use href="#cen" transform="translate(${2 * e + 1.5} 0) scale(-1 1)"/><use href="#cen" transform="translate(${2 * d - 1.5} 0) scale(-1 1)"/>`;
}

// Alarga a caixa para ter a mesma proporção do quadro
export function alargar(vb: Caixa, proporcao: number): Caixa {
    const w = Math.max(vb[2], Math.round(vb[3] * proporcao));
    return [vb[0] - (w - vb[2]) / 2, vb[1], w, vb[3]];
}

export const desenhoFundo = (k: string, vb: Caixa) => uri(svg(vb, cenario(k)));
export const desenhoFigura = (c: any, vb: Caixa) => uri(svg(vb, figura(c)));
export function desenho(c: any, vb: Caixa) {
    const liso = !c.fundo || c.fundo === 'creme' ? `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${LISO}"/>` : cenario(c.fundo);
    return uri(svg(vb, liso + figura(c)));
}

// Pódio: 4 quadros do movimento num SVG só, trocados por CSS (sem piscar os olhos)
const FASES = [0, 0.25, 0.44, 0.75];
function figuraAnimada(c: any, vb: Caixa) {
    pronto.motor._n = 0;
    const quadros = FASES.map((fase, i) => `<g class="q" style="animation-delay:${(i - FASES.length) * 0.3}s">${pronto.motor.figura({ ...c, fase, fundo: 'creme' })}</g>`).join('');
    const css = '.q{opacity:0;animation:q 1.2s steps(1,end) infinite}@keyframes q{0%{opacity:1}25%,100%{opacity:0}}' +
        '@media (prefers-reduced-motion:reduce){.q{animation:none}.q:first-of-type{opacity:1}}';
    return uri(svg(vb, `<style>${css}</style>${quadros}`));
}

// ---------- avatar salvo (ranking, perfil): guarda o que já desenhou ----------
const guardados = new Map<string, string>();
export function desenhoSalvo(config: any, tipo: 'busto' | 'corpo', movimento?: string, animado?: boolean) {
    const chave = tipo + (movimento || '') + (animado ? 'a' : '') + JSON.stringify(config);
    let r = guardados.get(chave);
    if (!r) {
        const c = validar({ ...config, ...(movimento ? { movimento } : {}) });
        const dy = ajuste(c);
        r = tipo === 'busto' ? desenho(c, [BUSTO[0], BUSTO[1] + dy, BUSTO[2], BUSTO[3]]) : (animado ? figuraAnimada : desenhoFigura)(c, [0, -110, 600, 1230]);
        if (guardados.size > 80) guardados.clear();
        guardados.set(chave, r);
    }
    return r;
}
