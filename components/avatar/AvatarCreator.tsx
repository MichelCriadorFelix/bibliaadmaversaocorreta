import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Loader2, Pause, Play, RotateCcw, Shuffle, Sparkles, Undo2, ZoomIn, ZoomOut } from 'lucide-react';
import { avatar } from './motor';
import { ehV2, semAnimacao } from './dados';
import {
    carregarMotor, motor, validar, ajuste, alargar, cabelosDe, desenho, desenhoFundo, desenhoFigura,
    Caixa, CORPO, ROSTO, LISO, INICIAL, PADRAO_SEXO,
} from './v2/desenho';

type Opcao = [any, any];
// [campo, nome, opções(escolhas atuais), recorte da miniatura, é cor]
type Parte = [string, string, (c: any) => Opcao[], string, boolean?];

const OURO = { background: 'linear-gradient(135deg,#EBD49A,#C29B52)', color: '#2A1204' };

// Cada miniatura mostra de perto só o que muda
const RECORTES: Record<string, Caixa> = {
    corpo: CORPO, cab: [130, 40, 340, 400], cabelo: [110, 40, 380, 480], barba: [150, 180, 300, 340],
    olho: [180, 180, 240, 150], nariz: [220, 215, 160, 130], boca: [220, 282, 160, 112], chapeu: [120, 10, 360, 400],
    brinco: [160, 180, 280, 210], tronco: [90, 380, 420, 440], roupa: [70, 370, 460, 740], gravata: [200, 400, 200, 240],
    cinto: [180, 520, 240, 220], pernas: [150, 590, 300, 510], saia: [110, 560, 380, 540], maos: [-10, 250, 620, 720],
    pulso: [0, 470, 180, 180], efeito: [0, -30, 600, 750], cena: [-90, -20, 780, 1140],
};
// Miniatura nunca mais estreita que isto: a caixa alarga e o cenário preenche, sem faixas
const moldura = (vb: Caixa) => alargar(vb, Math.max(vb[2] / vb[3], 0.72));
const CABECAS = new Set(['cab', 'cabelo', 'barba', 'olho', 'nariz', 'boca', 'chapeu', 'brinco']);
// Nestas poses as mãos não seguram nada
const MAOS_LIVRES = ['bencao', 'atras', 'oracao', 'louvor'];
const COMPACTOS = new Set(['olho', 'nariz', 'boca', 'brinco', 'chapeu', 'barba', 'cabelo', 'cab', 'pulso', 'cinto', 'gravata']);

const cap = (k: string) => (k === 'ambar' ? 'Âmbar' : k[0].toUpperCase() + k.slice(1));
const pares = (o: any, f?: (v: any, k: string) => any): Opcao[] => Object.entries(o).map(([k, v]) => [k, f ? f(v, k) : v]);
const lista = (l: Opcao[]) => () => l;

function corClara(hex: string) {
    const h = hex.replace('#', '');
    if (h.length !== 6) return false;
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 168;
}

// Montado depois que o motor carrega
function montarCategorias(AV: any) {
    const { motor: MT, mais: MA, v3: V3, roupas: RP } = AV;
    const um = (v: any) => v[0];
    const cores = () => pares(MT.PANO, (v, k) => [MT.NOME_PANO[k], v[0]]);
    const atual = (c: any) => c.roupa in RP.ATUAIS;
    const fundos: any = { creme: 'Liso', deserto: 'Deserto', templo: 'Templo', palacio: 'Palácio', mar: 'Mar Vermelho', sinai: 'Monte Sinai', jardim: 'Jardim', noite: 'Noite', ...MA.FUNDOS_NOVOS };
    const roupas = (c: any): Opcao[] => [true, false].flatMap(hoje => MT.roupas_de(c.sexo).filter((k: string) => (k in RP.ATUAIS) === hoje).map((k: string): Opcao => [k, MT.nome_roupa(k, c.sexo)]));
    const cats: [string, Parte[]][] = [
        ['Pessoa', [
            ['sexo', 'Homem ou mulher', lista([['m', 'Homem'], ['f', 'Mulher']]), 'corpo'],
            ['idade', 'Idade', lista(pares(V3.IDADES)), 'corpo'],
            ['pele', 'Tom de pele', lista(pares(MT.NOME_PELE)), 'cab'],
            ['corpo', 'Corpo', c => pares(MA.CORPOS).filter(([k]) => c.sexo === 'm' || k !== 'musculoso'), 'corpo'],
            ['altura', 'Altura', lista(pares(MA.ALTURAS)), 'corpo'],
            ['cadeira', 'Cadeira de rodas', lista([[false, 'Sem cadeira'], [true, 'Com cadeira']]), 'corpo']]],
        ['Rosto', [
            ['rosto', 'Formato', lista(pares(MT.ROSTOS, v => v.nome)), 'cab'],
            ['olho', 'Olhos', lista(pares(MT.OLHOS, um)), 'olho'],
            ['corOlho', 'Cor dos olhos', lista(pares(MT.OLHO_COR, (_, k) => cap(k))), 'olho'],
            ['cilios', 'Cílios', lista([['sem', 'Sem'], ['curtos', 'Curtos'], ['longos', 'Longos'], ['volumosos', 'Volumosos']]), 'olho'],
            ['sobr', 'Sobrancelhas', lista(pares(MT.SOBR)), 'olho'],
            ['estrabismo', 'Estrabismo', lista(pares(V3.ESTRABISMO)), 'olho'],
            ['nariz', 'Nariz', lista(pares(MT.NARIZ)), 'nariz'],
            ['boca', 'Boca e expressão', lista(pares(MT.BOCA)), 'boca'],
            ['labios', 'Lábios', lista(pares(MT.LABIOS, um)), 'boca'],
            ['marcas', 'Marcas', lista(pares(MT.MARCAS)), 'cab']]],
        ['Cabelo', [
            ['cabelo', 'Penteado', c => pares(cabelosDe(c.sexo)), 'cabelo'],
            ['corCab', 'Cor', lista(pares(MT.CAB, (v, k) => [MT.NOME_CAB[k], v[0]])), 'cab', true],
            ['grisalho', 'Fios brancos', lista(pares(MA.GRIS, (v, k) => (k ? v : 'Sem'))), 'cabelo'],
            ['barba', 'Barba', c => (c.sexo === 'm' ? pares(MT.BARBA) : []), 'barba']]],
        ['Roupa', [
            ['roupa', 'Roupa', roupas, 'roupa'],
            ['cor', 'Cor', cores, 'roupa', true],
            ['cor2', 'Segunda cor', cores, 'roupa', true],
            ['calca', 'Calça', c => (c.sexo === 'm' && atual(c) ? pares(RP.CALCAS) : []), 'pernas'],
            ['corCalca', 'Cor da calça', c => (c.sexo === 'm' && atual(c) ? cores() : []), 'pernas', true],
            ['saia', 'Saia', c => (c.sexo === 'f' && atual(c) ? pares(RP.SAIAS) : []), 'saia'],
            ['corSaia', 'Cor da saia', c => (c.sexo === 'f' && atual(c) ? cores() : []), 'saia', true],
            ['estampa', 'Estampa', lista(pares(RP.ESTAMPAS)), 'tronco'],
            ['gravata', 'Gravata', c => (c.sexo === 'm' && atual(c) ? pares(RP.GRAVATAS) : []), 'gravata'],
            ['cinto', 'Cinto', lista(pares(RP.CINTOS)), 'cinto']]],
        ['Acessórios', [
            ['oculos', 'Óculos', lista(pares(MT.OCULOS)), 'olho'],
            ['corOculos', 'Cor da armação', c => (c.oculos ? pares(V3.COR_OCULOS, (_, k) => cap(k)) : []), 'olho'],
            ['lente', 'Lentes', c => (c.oculos ? [[false, 'Claras'], [true, 'Escuras']] : []), 'olho'],
            ['cabeca', 'Na cabeça', lista(pares(MT.CABECA)), 'chapeu'],
            ['extra', 'No corpo', lista(pares(MT.EXTRAS)), 'tronco'],
            ['brincos', 'Brincos', lista([['', 'Sem'], ['ponto', 'Ponto de luz'], ['argola', 'Argola'], ['argola_grande', 'Argola grande'], ['gota', 'Gota'], ['perola', 'Pérola'], ['cruz', 'Cruz']]), 'brinco'],
            ['argola', 'Argola no nariz', lista([['', 'Sem'], ['sim', 'Com']]), 'nariz'],
            ['pulseira', 'Pulseira', lista([['', 'Sem'], ['sim', 'Dourada'], ['couro', 'Couro'], ['relogio', 'Relógio']]), 'pulso']]],
        ['Mãos', [['item', 'O que segura', lista(pares(MT.ITENS)), 'maos']]],
        ['Pose', [['movimento', 'Movimento', lista(pares(MA.MOVIMENTOS)), 'corpo']]],
        ['Cenário', [
            ['fundo', 'Fundo', lista(pares(fundos)), 'cena'],
            ['efeito', 'Efeito', lista(pares(MA.EFEITOS, (v, k) => (k ? v : 'Sem'))), 'efeito']]],
    ];
    return { cats, fundos };
}

// ---------- miniaturas: desenha só o que aparece na tela, sempre paradas ----------
const fila: (() => void)[] = [];
let rodando = false;
function rodar() {
    if (rodando || !fila.length) return;
    rodando = true;
    requestAnimationFrame(() => setTimeout(() => {
        const t = performance.now();
        while (fila.length && performance.now() - t < 20) fila.shift()!();
        rodando = false;
        rodar();
    }));
}
function Mini({ gerar, chave, proporcao }: { gerar: () => string; chave: string; proporcao: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const [src, setSrc] = useState('');
    useEffect(() => {
        let vivo = true;
        setSrc('');
        const tarefa = () => { if (vivo) try { setSrc(gerar()); } catch { /* fica em branco */ } };
        const obs = new IntersectionObserver(es => {
            if (es.some(e => e.isIntersecting)) { obs.disconnect(); fila.push(tarefa); rodar(); }
        }, { rootMargin: '180px' });
        obs.observe(ref.current!);
        return () => { vivo = false; obs.disconnect(); const i = fila.indexOf(tarefa); if (i >= 0) fila.splice(i, 1); };
    }, [chave]);
    return (
        <div ref={ref} className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: String(proporcao), background: LISO }}>
            {!src && <div className="absolute inset-0 animate-pulse bg-[#E8D9B5]/60 dark:bg-[#332B24]/60" />}
            {src && <img alt="" src={src} className="block w-full h-full object-contain transition-opacity duration-200" />}
        </div>
    );
}

// ---------- quadro grande ----------
function quadrosIdeais() {
    if (typeof navigator === 'undefined') return 12;
    const cores = navigator.hardwareConcurrency || 8;
    const mem = (navigator as any).deviceMemory || 8;
    return cores <= 4 || mem <= 4 ? 6 : 12;
}
const QUADROS = quadrosIdeais();
const CSS = `
@keyframes av-quadro { 0% { opacity: 1 } ${(100 / QUADROS + 0.001).toFixed(3)}%, 100% { opacity: 0 } }
.av-quadro { opacity: 0; animation: av-quadro 2.0s steps(1, end) infinite; }
body.perf-mode .av-quadro { animation: none; }
@media (prefers-reduced-motion: reduce) { .av-quadro { animation: none; } }
`;

function Quadro({ cfg, perto, pausado, children }: { cfg: any; perto: boolean; pausado: boolean; children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const [proporcao, setProporcao] = useState(1.0);
    const [quadros, setQuadros] = useState<{ de: any; lista: string[] } | null>(null);
    useEffect(() => {
        const el = ref.current!;
        const medir = () => { if (el.clientHeight) setProporcao(el.clientWidth / el.clientHeight); };
        medir();
        const obs = new ResizeObserver(medir);
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    const vb = useMemo(() => {
        const base = perto ? [ROSTO[0], ROSTO[1] + ajuste(cfg), ROSTO[2], ROSTO[3]] : CORPO;
        return alargar(base, proporcao);
    }, [cfg, perto, proporcao]);
    const parado = useMemo(() => desenhoFigura(cfg, vb), [cfg, vb]);
    const fundo = useMemo(() => desenhoFundo(cfg.fundo, vb), [cfg.fundo, vb]);

    useEffect(() => {
        setQuadros(null);
        if (pausado || semAnimacao()) return;
        let vivo = true, t: any;
        const lista: string[] = [];
        const proximo = () => {
            if (!vivo) return;
            if (lista.length === QUADROS) {
                Promise.all(lista.map(s => { const i = new Image(); i.src = s; return i.decode().catch(() => { }); }))
                    .then(() => vivo && setQuadros({ de: parado, lista }));
                return;
            }
            lista.push(desenhoFigura({ ...cfg, fase: lista.length / QUADROS }, vb));
            t = setTimeout(proximo, 20);
        };
        t = setTimeout(proximo, 600);
        return () => { vivo = false; clearTimeout(t); };
    }, [parado, pausado]);
    const animando = !pausado && quadros?.de === parado ? quadros!.lista : null;

    return (
        <div
            ref={ref}
            className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl border border-[#C29B52]/70 dark:border-[#7A6232]/70 bg-[radial-gradient(ellipse_at_50%_38%,#FBF4E4_0%,#F3E8CC_68%,#E5D4AC_100%)] dark:bg-[radial-gradient(ellipse_at_50%_38%,#4A3C33_0%,#2A221D_60%,#191412_100%)] shadow-md h-[clamp(196px,31vh,280px)] md:h-[460px] lg:h-[520px]"
        >
            <img alt="" src={fundo} className="absolute inset-0 w-full h-full" />
            <img alt="Seu avatar" data-movendo={!!animando} src={parado} className="absolute inset-0 w-full h-full" style={{ visibility: animando ? 'hidden' : 'visible' }} />
            {animando?.map((s, i) => <img key={i} alt="" src={s} className="av-quadro absolute inset-0 w-full h-full" style={{ animationDelay: `${(i - QUADROS) * 2.0 / QUADROS}s` }} />)}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_rgba(42,18,4,0.16)]" />
            {children}
        </div>
    );
}

interface Props { atual?: any; antigo?: any; nome: string; onClose: () => void; onSave: (config: any) => Promise<void> }

function Criador({ atual, antigo, nome, onClose, onSave }: Props) {
    const AV = motor();
    const { motor: MT, mais: MA, roupas: RP, prontos: PR } = AV;
    const { cats, fundos } = useMemo(() => montarCategorias(AV), []);
    const roupaDeHoje = (k: any) => k in RP.ATUAIS;
    const imagemAntiga = useMemo(() => {
        if (ehV2(atual) || !antigo || typeof antigo !== 'object') return '';
        try { return avatar(antigo, 'nada', 'corpo'); } catch { return ''; }
    }, [atual, antigo]);

    const guarda = useRef<any>({ m: { ...PADRAO_SEXO.m }, f: { ...PADRAO_SEXO.f } });
    const inteiro = (c: any) => validar(c, guarda.current);
    const chaveRascunho = `adma_avatar_rascunho_${nome}`;
    const rascunho = useMemo(() => {
        try {
            const c = inteiro(JSON.parse(localStorage.getItem(chaveRascunho) || 'null'));
            MT._n = 0; MT.avatar(c); return localStorage.getItem(chaveRascunho) ? c : null;
        } catch { return null; }
    }, []);
    const apagarRascunho = () => { try { localStorage.removeItem(chaveRascunho); } catch { /* sem armazenamento */ } };
    const [cfg, setCfg] = useState<any>(() => {
        if (rascunho) return rascunho;
        if (ehV2(atual)) {
            const { v, ...salvo } = atual;
            try { const c = inteiro({ ...salvo }); MT._n = 0; MT.avatar(c); return c; } catch { /* salvo ilegível */ }
        }
        const sexo = antigo?.sexo === 'f' ? 'f' : 'm';
        return inteiro({ ...INICIAL, ...PADRAO_SEXO[sexo], sexo });
    });
    const [historico, setHistorico] = useState<any[]>([]);
    const [aba, setAba] = useState<number | 'modelos'>(0);
    const [sub, setSub] = useState(0);
    const [perto, setPerto] = useState(false);
    const [pausado, setPausado] = useState(false);
    const [salvando, setSalvando] = useState(false);
    const [confirmar, setConfirmar] = useState(false);
    const [mudou, setMudou] = useState(!!rascunho);
    const [saindo, setSaindo] = useState(false);
    const [zerando, setZerando] = useState(false);
    useEffect(() => { if (mudou) try { localStorage.setItem(chaveRascunho, JSON.stringify(cfg)); } catch { /* sem armazenamento */ } }, [cfg, mudou]);
    const rolagem = useRef<HTMLDivElement>(null);
    const subRef = useRef<HTMLDivElement>(null);
    useEffect(() => { rolagem.current?.scrollTo(0, 0); }, [aba, sub]);
    useEffect(() => { guarda.current[cfg.sexo] = { cabelo: cfg.cabelo, roupa: cfg.roupa }; }, [cfg]);

    const mudar = (novo: any, completo?: boolean) => {
        setMudou(true);
        setHistorico(h => [...h.slice(-29), cfg]);
        setCfg(inteiro(completo ? { ...novo } : { ...cfg, ...novo }));
    };
    const desfazer = () => {
        if (!historico.length) return;
        setMudou(true);
        setCfg(historico[historico.length - 1]);
        setHistorico(historico.slice(0, -1));
    };
    const valor = (k: string) => (cfg[k] !== undefined ? cfg[k] : MT.BASE[k]);

    const semEfeito = (k: string, ops: Opcao[]) => {
        if (ops.length < 2) return true;
        let a: string | undefined;
        return ops.every(([v]) => { MT._n = 0; const s = MT.avatar({ ...cfg, [k]: v }); if (a === undefined) a = s; return s === a; });
    };
    const catIdx = typeof aba === 'number' ? aba : 0;
    const validas = useMemo(() => cats[catIdx][1].filter(([k, , f]) => {
        const o = f(cfg);
        return o.length && (!['estampa', 'cinto', 'gravata', 'corSaia', 'corCalca', 'cor2', 'saia', 'calca', 'lente', 'corOculos', 'cilios'].includes(k) || !semEfeito(k, o));
    }), [cfg, catIdx]);
    const iSub = ((sub % validas.length) + validas.length) % validas.length;
    const parte = aba === 'modelos' ? null : validas[iSub];

    const selecionarCat = (alvo: number | 'modelos') => {
        setAba(alvo);
        setSub(0);
        if (typeof alvo === 'number') {
            const nomeCat = cats[alvo][0];
            setPerto(nomeCat === 'Rosto' || nomeCat === 'Cabelo');
        } else {
            setPerto(false);
        }
    };

    // ---------- caminho guiado: confirma e passa para o próximo item; dá para voltar quando quiser ----------
    const ultimo = typeof aba === 'number' && aba === cats.length - 1 && iSub === validas.length - 1;
    const avancar = () => {
        if (aba === 'modelos') selecionarCat(0);
        else if (iSub < validas.length - 1) setSub(iSub + 1);
        else if (!ultimo) selecionarCat(aba + 1);
        else pedirSalvar();
    };
    const recuar = () => {
        if (typeof aba !== 'number') return;
        if (iSub > 0) setSub(iSub - 1);
        else if (aba > 0) { selecionarCat(aba - 1); setSub(-1); } // -1 = último item da etapa anterior
    };
    const navRef = useRef<HTMLElement>(null);
    useEffect(() => {
        // deixa à vista a etapa e o item em que a pessoa está
        for (const el of [navRef.current, subRef.current]) {
            const ativo = el?.querySelector('[aria-pressed="true"]') as HTMLElement | null;
            if (el && ativo) el.scrollTo({ left: el.scrollLeft + ativo.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - ativo.offsetWidth) / 2, behavior: 'smooth' });
        }
    }, [aba, iSub]);

    const miniatura = (k: string, v: any, recorte: string) => {
        const c = validar({ ...cfg, [k]: v }, guarda.current);
        const r = RECORTES[recorte];
        if (recorte === 'cena') { const q = moldura(r); return () => desenho(k === 'fundo' ? { ...c, item: 'nada' } : c, q); }
        if (CABECAS.has(recorte)) {
            c.item = 'nada';
            if (c.movimento === 'continencia') c.movimento = 'aceno';
            if (['cabelo', 'corCab', 'grisalho'].includes(k)) c.cabeca = 'nada';
        }
        if (recorte === 'pulso' && ['atras', 'oracao', 'continencia', 'coracao_mao', 'louvor'].includes(c.movimento)) {
            c.movimento = 'aceno';
        }
        if (k === 'item' && MAOS_LIVRES.includes(c.movimento)) c.movimento = 'aceno';
        const vb = moldura(recorte === 'corpo' ? r : [r[0], r[1] + ajuste(c), r[2], r[3]]);
        if (CABECAS.has(recorte)) return () => desenho({ ...c, movimento: 'atras', fundo: 'creme' }, vb);
        return () => desenho({ ...c, fundo: 'creme' }, vb);
    };

    const Cartao = ({ rotulo, marcado, figura, acao, id, corHex }: any) => {
        if (corHex) {
            const claro = corClara(corHex);
            return (
                <button
                    type="button"
                    onClick={acao}
                    aria-pressed={marcado}
                    data-id={id}
                    className={`min-w-0 min-h-[48px] p-2 rounded-2xl border transition-all duration-150 active:scale-[0.97] flex flex-col items-center justify-center gap-1.5 ${
                        marcado
                            ? 'border-[#7F170F] dark:border-[#EBD49A] bg-[#7F170F]/[0.06] dark:bg-[#7F170F]/30 ring-2 ring-[#7F170F]/25 dark:ring-[#EBD49A]/30'
                            : 'border-[#C29B52]/35 bg-white dark:bg-[#1E1A18] hover:border-[#C29B52]'
                    }`}
                >
                    <span
                        className="relative w-10 h-10 rounded-full border border-black/15 dark:border-white/20 shadow-inner flex items-center justify-center shrink-0"
                        style={{ background: corHex }}
                    >
                        {marcado && <Check className={`w-4 h-4 ${claro ? 'text-[#2A1204]' : 'text-white'}`} strokeWidth={3} />}
                    </span>
                    <span className="text-[11px] font-semibold leading-tight text-center text-gray-800 dark:text-[#F3EDE4] line-clamp-2">{rotulo}</span>
                </button>
            );
        }
        return (
            <button
                type="button"
                onClick={acao}
                aria-pressed={marcado}
                data-id={id}
                className={`relative min-w-0 min-h-[48px] p-1.5 rounded-2xl border transition-all duration-150 active:scale-[0.97] flex flex-col items-center justify-between gap-1.5 ${
                    marcado
                        ? 'border-[#7F170F] dark:border-[#EBD49A] bg-[#7F170F]/[0.06] dark:bg-[#7F170F]/30 ring-2 ring-[#7F170F]/25 dark:ring-[#EBD49A]/30'
                        : 'border-[#C29B52]/35 bg-white dark:bg-[#1E1A18] hover:border-[#C29B52]'
                }`}
            >
                {marcado && (
                    <span className="absolute top-1.5 right-1.5 z-[1] w-5 h-5 rounded-full bg-[#7F170F] dark:bg-[#EBD49A] text-[#EBD49A] dark:text-[#2A1204] flex items-center justify-center shadow-sm">
                        <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                )}
                {figura}
                <span className={`text-xs font-semibold leading-tight text-center break-words px-0.5 ${marcado ? 'text-[#7F170F] dark:text-[#EBD49A]' : 'text-gray-800 dark:text-[#F3EDE4]'}`}>{rotulo}</span>
            </button>
        );
    };

    // ---------- modelos prontos ----------
    const zerar = { cabeca: 'nada', extra: 'nada', item: 'nada', brincos: '', ovelha: false, punho: null, estampa: 'lisa', calca: '', corCalca: '', saia: '', corSaia: '', cinto: 'auto', gravata: 'auto' };
    const blocoModelos = (titulo: string, itens: [string, string, any, string, boolean?][]) => (
        <div key={titulo} className="mb-5">
            <h2 className="font-cinzel font-extrabold text-[15px] tracking-wide text-[#7F170F] dark:text-[#EBD49A] mb-2">{titulo}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {itens.map(([id, rotulo, c, recorte, completo]) => {
                    const pronto = validar({ ...c }, guarda.current), r = RECORTES[recorte];
                    const vb = moldura(recorte === 'corpo' ? r : [r[0], r[1] + ajuste(pronto), r[2], r[3]]);
                    return <React.Fragment key={id}>{Cartao({ id, rotulo, marcado: false, acao: () => { mudar(c, completo ?? true); rolagem.current?.scrollTo(0, 0); }, figura: <Mini chave={JSON.stringify(pronto)} proporcao={vb[2] / vb[3]} gerar={() => desenho(pronto, vb)} /> })}</React.Fragment>;
                })}
            </div>
        </div>
    );
    const modelos = () => {
        const s = cfg.sexo;
        return [
            blocoModelos('Quem você seria na Bíblia?', Object.entries(PR.PERSONAGENS[s]).map(([k, v]: any) => ['p:' + k, v[0], { ...cfg, ...zerar, barba: 'sem', ...PR.personagem(k, s) }, 'corpo'])),
            blocoModelos('Traços do rosto', Object.entries(PR.TRACOS).map(([k, v]: any) => ['t:' + k, v[0], { ...cfg, ...PR.traco(k, s), grisalho: '' }, 'cabelo'])),
            blocoModelos('Outros modelos', [['pastor', 'Pastor'], ['mulher', 'Mulher'], ['jovem', 'Jovem']].map(([k, n]) => ['a:' + k, n, { ...MT.PRESETS[k] }, 'corpo'])),
        ];
    };

    // ---------- surpresa ----------
    const surpresa = () => {
        const sorte = (a: any[]) => a[Math.floor(Math.random() * a.length)];
        const talvez = (p: number, a: any[], senao: any) => (Math.random() < p ? sorte(a) : senao);
        const ch = Object.keys;
        const s = cfg.sexo, idoso = cfg.idade === 'idoso';
        const roupa = sorte(MT.roupas_de(s)), biblica = !(roupa in RP.ATUAIS);
        mudar({
            ...zerar, sexo: s, idade: cfg.idade || 'adulto', corpo: valor('corpo'), altura: valor('altura'), cadeira: valor('cadeira'),
            rosto: sorte(ch(MT.ROSTOS)), pele: sorte(ch(MT.PELE)), olho: sorte(['amendoado', 'redondo', 'grande', 'puxado', 'sereno', 'oriental', 'aberto', 'alongado', 'expressivo', 'caido']),
            corOlho: sorte(['escuro', 'castanho', 'castanho', 'avela', 'mel', 'verde', 'azul']), sobr: sorte(ch(MT.SOBR)), cilios: s === 'f' ? sorte(['curtos', 'longos']) : 'sem',
            nariz: sorte(['natural', 'fino', 'largo', 'pequeno', 'arrebitado', 'marcado', 'grego', 'delicado']), boca: sorte(['sorriso', 'largo', 'dentes', 'contente', 'meio', 'gentil']), labios: sorte(ch(MT.LABIOS)),
            cabelo: sorte(ch(cabelosDe(s))), corCab: idoso ? sorte(['grisalho', 'branco']) : sorte(['escuro', 'preto', 'castanho', 'castanho', 'ruivo', 'loiro']), grisalho: '',
            barba: s === 'm' ? talvez(0.45, ch(MT.BARBA), 'sem') : 'sem', roupa, cor: sorte(ch(MT.PANO)), cor2: sorte(ch(MT.PANO)),
            oculos: talvez(0.25, ch(MT.OCULOS).filter(Boolean), ''), lente: false,
            brincos: s === 'f' ? talvez(0.5, ['ponto', 'argola', 'argola_grande', 'gota', 'perola', 'cruz'], '') : talvez(0.12, ['ponto', 'cruz'], ''),
            cabeca: biblica ? talvez(0.35, s === 'f' ? ['veu', 'manto', 'tiara', 'lenco', 'flor'] : ['pano', 'manto', 'turbante', 'faixa'], 'nada') : talvez(0.2, s === 'f' ? ['boina', 'chapeu', 'diadema', 'flor'] : ['bone', 'chapeu', 'boina'], 'nada'),
            item: talvez(0.4, ch(MT.ITENS), 'nada'), movimento: sorte(ch(MA.MOVIMENTOS)), fundo: sorte(ch(fundos)),
            efeito: talvez(0.15, ch(MA.EFEITOS).filter(Boolean), ''), estrabismo: '', marcas: talvez(0.18, ['sardas', 'covinhas', 'pinta', 'pinta_queixo'], ''),
        }, true);
    };
    const recomecar = () => mudar({ ...INICIAL, ...PADRAO_SEXO[cfg.sexo], sexo: cfg.sexo }, true);

    const salvar = async () => {
        setConfirmar(false);
        setSalvando(true);
        setSaindo(false);
        try { await onSave({ v: 2, ...cfg }); apagarRascunho(); setMudou(false); } finally { setSalvando(false); }
    };
    const pedirSalvar = () => (imagemAntiga ? setConfirmar(true) : salvar());
    const voltar = () => (mudou ? setSaindo(true) : onClose());

    const botaoQuadro = 'absolute bottom-2 min-h-[44px] px-3 rounded-xl border border-[#C29B52]/80 bg-[#FFF8E8]/95 dark:bg-[#211D1B]/95 text-[#3A1408] dark:text-[#F3EDE4] text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform';
    const botaoSec = 'min-h-[44px] px-3 rounded-xl border border-[#C29B52]/50 bg-white dark:bg-[#1E1A18] hover:border-[#C29B52] text-gray-800 dark:text-[#F3EDE4] text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 active:scale-[0.98] transition-all';

    return (
        <>
            <Topo onClose={voltar} nome={nome}>
                <button type="button" onClick={pedirSalvar} disabled={salvando} className="min-h-[44px] px-5 rounded-full font-bold text-sm flex items-center gap-2 shrink-0 whitespace-nowrap shadow-sm active:scale-[0.97] transition-transform" style={OURO}>
                    {salvando && <Loader2 className="w-4 h-4 animate-spin" />} {salvando ? 'Salvando' : 'Salvar'}
                </button>
            </Topo>

            <div className="flex-1 min-h-0 w-full max-w-6xl mx-auto flex flex-col md:grid md:grid-cols-[330px_minmax(0,1fr)] lg:grid-cols-[390px_minmax(0,1fr)] md:gap-6 md:px-5 md:py-4">
                {/* Coluna Esquerda / Palco do Avatar */}
                <div className="shrink-0 px-3 pt-2.5 pb-1.5 md:p-0 flex flex-col gap-2.5">
                    <Quadro cfg={cfg} perto={perto} pausado={pausado}>
                        <button type="button" onClick={() => setPausado(p => !p)} aria-pressed={pausado} className={`${botaoQuadro} !bottom-auto top-2 right-2`}>
                            {pausado ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />} {pausado ? 'Animar' : 'Pausar'}
                        </button>
                        {historico.length > 0 && (
                            <button type="button" onClick={desfazer} className={`${botaoQuadro} left-2`}>
                                <Undo2 className="w-4 h-4" /> Desfazer
                            </button>
                        )}
                        <button type="button" onClick={() => setPerto(!perto)} className={`${botaoQuadro} right-2`}>
                            {perto ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />} {perto ? 'Corpo todo' : 'Ver rosto'}
                        </button>
                    </Quadro>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => selecionarCat(aba === 'modelos' ? 0 : 'modelos')}
                            aria-pressed={aba === 'modelos'}
                            className={`flex-1 ${botaoSec} ${aba === 'modelos' ? '!bg-[#7F170F] !text-[#EBD49A] !border-[#7F170F]' : ''}`}
                        >
                            <Sparkles className="w-4 h-4 shrink-0" /> Modelos prontos
                        </button>
                        <button type="button" onClick={surpresa} className={`flex-1 ${botaoSec}`}>
                            <Shuffle className="w-4 h-4 shrink-0" /> Surpreenda-me
                        </button>
                        <button type="button" onClick={() => setZerando(true)} title="Recomeçar" aria-label="Apagar tudo e começar de novo" className="min-h-[44px] min-w-[44px] rounded-xl border border-[#C29B52]/40 bg-white dark:bg-[#1E1A18] hover:border-[#7F170F] text-gray-600 dark:text-[#D5CBBF] flex items-center justify-center shrink-0 active:scale-95 transition-all">
                            <RotateCcw className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Coluna Direita / Bancada de Edição */}
                <div className="flex-1 min-h-0 flex flex-col md:rounded-3xl md:border md:border-[#C29B52]/35 md:bg-white/60 md:dark:bg-[#181514]/80 md:overflow-hidden">
                    {/* Barra de Categorias (acesso direto sem menu intermediário) */}
                    <nav ref={navRef} aria-label="Categorias" className="shrink-0 flex items-center gap-1.5 overflow-x-auto scrollbar-hide px-3 py-2 border-b border-[#C29B52]/25 bg-[#F8F2E4]/90 dark:bg-[#1B1715]">
                        {cats.map(([n], i) => {
                            const ativo = aba === i;
                            return (
                                <button
                                    key={n}
                                    type="button"
                                    aria-pressed={ativo}
                                    onClick={() => selecionarCat(i)}
                                    className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                                        ativo
                                            ? 'bg-[#7F170F] text-[#EBD49A] shadow-sm'
                                            : 'text-gray-700 dark:text-[#D8CFC4] hover:bg-[#C29B52]/15'
                                    }`}
                                >
                                    {n}
                                </button>
                            );
                        })}
                    </nav>

                    {/* Barra de Sub-partes da categoria ativa */}
                    {parte && validas.length > 1 && (
                        <div className="shrink-0 flex items-center gap-1 border-b border-[#C29B52]/20 bg-[#FDFBF7] dark:bg-[#141211] px-2 py-1.5">
                            <button
                                type="button"
                                aria-label="Parte anterior"
                                onClick={() => setSub(iSub - 1)}
                                className="hidden sm:flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-gray-600 dark:text-[#D5CBBF] hover:bg-[#C29B52]/15 shrink-0"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <div ref={subRef} className="flex-1 flex items-center gap-1.5 overflow-x-auto scrollbar-hide px-1">
                                {validas.map(([, n], i) => {
                                    const ativo = i === iSub;
                                    return (
                                        <button
                                            key={n}
                                            type="button"
                                            aria-pressed={ativo}
                                            onClick={() => setSub(i)}
                                            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                                                ativo
                                                    ? 'border-[#7F170F] dark:border-[#EBD49A] bg-[#7F170F]/10 dark:bg-[#EBD49A]/15 text-[#7F170F] dark:text-[#EBD49A] font-bold'
                                                    : 'border-transparent text-gray-600 dark:text-[#B8AEA2] hover:bg-[#C29B52]/10'
                                            }`}
                                        >
                                            {n}
                                        </button>
                                    );
                                })}
                            </div>
                            <button
                                type="button"
                                aria-label="Próxima parte"
                                onClick={() => setSub(iSub + 1)}
                                className="hidden sm:flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-gray-600 dark:text-[#D5CBBF] hover:bg-[#C29B52]/15 shrink-0"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}

                    {/* Grade de Opções */}
                    <div ref={rolagem} className="flex-1 min-h-0 overflow-y-auto px-3 py-3 md:p-4">
                        {rascunho && (
                            <Aviso>Recuperamos o avatar que você estava montando. Toque em <strong>Salvar</strong> para ficar com ele.</Aviso>
                        )}
                        {imagemAntiga && (
                            <div className="flex items-center gap-3 rounded-2xl border border-[#C29B52]/40 bg-white dark:bg-[#1F1C1B] p-2.5 mb-3">
                                <img alt="Seu avatar de hoje" src={imagemAntiga} className="h-16 w-auto shrink-0" />
                                <p className="text-xs leading-snug text-gray-700 dark:text-[#D8CFC4]">Este é o seu avatar atual. Ele continua aparecendo até você tocar em <strong>Salvar</strong>.</p>
                            </div>
                        )}

                        {aba === 'modelos' && (
                            <>
                                {modelos()}
                                <p className="mt-2 text-xs text-center text-gray-500 dark:text-[#B0A69A]">Toque em um modelo para aplicar e personalize cada detalhe nas abas acima.</p>
                            </>
                        )}

                        {parte && (() => {
                            const [k, , f, recorte, cor] = parte;
                            const r = moldura(RECORTES[recorte]);
                            const ops = f(cfg);
                            const gridClass = cor
                                ? 'grid grid-cols-4 sm:grid-cols-5 gap-2.5'
                                : ops.length === 2
                                    ? 'grid grid-cols-2 gap-2.5'
                                    : COMPACTOS.has(recorte)
                                        ? 'grid grid-cols-3 sm:grid-cols-4 gap-2.5'
                                        : 'grid grid-cols-2 sm:grid-cols-3 gap-2.5';
                            return (
                                <>
                                    {k === 'item' && MAOS_LIVRES.includes(valor('movimento')) && (
                                        <Aviso>Ao escolher um item, a pose muda para "Tchau", para a mão poder segurar.</Aviso>
                                    )}
                                    {k === 'cabelo' && (MT.COBRE.has(valor('cabeca')) || valor('cabeca') === 'elmo') && (
                                        <Aviso>O acessório na cabeça cobre o penteado. Ajuste em "Acessórios", "Na cabeça".</Aviso>
                                    )}
                                    <div className={gridClass}>
                                        {ops.map(([v, n], i, todas) => (
                                            <React.Fragment key={String(v)}>
                                                {k === 'roupa' && (i === 0 || roupaDeHoje(v) !== roupaDeHoje(todas[i - 1][0])) && (
                                                    <h2 className="col-span-2 sm:col-span-3 font-cinzel font-extrabold text-[15px] tracking-wide text-[#7F170F] dark:text-[#EBD49A] mt-2 first:mt-0">
                                                        {roupaDeHoje(v) ? 'Roupas de hoje' : 'Roupas bíblicas'}
                                                    </h2>
                                                )}
                                                {Cartao({
                                                    id: `${k}:${v}`,
                                                    marcado: valor(k) === v,
                                                    acao: () => mudar(k === 'item' && v !== 'nada' && MAOS_LIVRES.includes(valor('movimento')) ? { item: v, movimento: 'aceno' } : { [k]: v }),
                                                    rotulo: cor ? n[0] : n,
                                                    corHex: cor ? n[1] : undefined,
                                                    figura: cor ? null : <Mini chave={k + String(v) + JSON.stringify(cfg)} proporcao={r[2] / r[3]} gerar={miniatura(k, v, recorte)} />,
                                                })}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </>
                            );
                        })()}
                    </div>

                    {/* Barra do caminho guiado */}
                    <div className="shrink-0 border-t border-[#C29B52]/30 bg-[#F8F2E4] dark:bg-[#1B1715] px-3 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]">
                        {typeof aba === 'number' && (
                            <p className="mb-1 text-center text-[11px] font-semibold text-gray-600 dark:text-[#B8AEA2]">Etapa {aba + 1} de {cats.length}: {cats[aba][0]}</p>
                        )}
                        <div className="flex items-center gap-2">
                            {typeof aba === 'number' && (aba > 0 || iSub > 0) && (
                                <button type="button" onClick={recuar} className={`min-h-[48px] ${botaoSec}`}>
                                    <ChevronLeft className="w-4 h-4" /> Anterior
                                </button>
                            )}
                            <button type="button" onClick={avancar} disabled={salvando} className="flex-1 min-h-[48px] rounded-xl bg-[#7F170F] text-[#EBD49A] text-sm font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform">
                                <Check className="w-4 h-4" /> {ultimo ? 'Confirmar e salvar' : 'Confirmar e continuar'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {(saindo || zerando) && (
                <div role="alertdialog" aria-label={saindo ? 'Sair sem salvar' : 'Apagar tudo'} className="absolute inset-0 z-10 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full max-w-xs rounded-3xl border border-[#C29B52] bg-[#FDFBF7] dark:bg-[#1F1C1B] p-5 text-center shadow-2xl">
                        <strong className="block font-cinzel font-extrabold text-lg text-[#7F170F] dark:text-[#EBD49A]">{saindo ? 'Salvar antes de sair?' : 'Apagar tudo?'}</strong>
                        <p className="text-sm my-3 text-gray-700 dark:text-[#D8CFC4]">{saindo ? 'Você ainda não salvou o avatar que montou.' : 'O avatar volta para o padrão inicial.'}</p>
                        {saindo ? (
                            <>
                                <button type="button" onClick={() => { setSaindo(false); pedirSalvar(); }} className="w-full h-[50px] rounded-full font-bold text-sm" style={OURO}>Salvar meu avatar</button>
                                <button type="button" onClick={() => setSaindo(false)} className="mt-2 w-full h-11 rounded-full border border-[#C29B52] font-bold text-sm">Continuar montando</button>
                                <button type="button" onClick={() => { apagarRascunho(); onClose(); }} className="mt-3 w-full h-10 text-xs underline underline-offset-4 opacity-75">Sair sem salvar</button>
                            </>
                        ) : (
                            <>
                                <button type="button" onClick={() => setZerando(false)} className="w-full h-[50px] rounded-full font-bold text-sm" style={OURO}>Não, continuar montando</button>
                                <button type="button" onClick={() => { setZerando(false); recomecar(); rolagem.current?.scrollTo(0, 0); }} className="mt-3 w-full h-10 text-xs underline underline-offset-4 opacity-75">Sim, recomeçar</button>
                            </>
                        )}
                    </div>
                </div>
            )}
            {confirmar && (
                <div role="alertdialog" aria-label="Trocar de avatar" className="absolute inset-0 z-10 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5">
                    <div className="w-full max-w-xs rounded-3xl border border-[#C29B52] bg-[#FDFBF7] dark:bg-[#1F1C1B] p-5 text-center shadow-2xl">
                        <strong className="block font-cinzel font-extrabold text-lg text-[#7F170F] dark:text-[#EBD49A]">Trocar o seu avatar?</strong>
                        <div className="flex justify-center items-center gap-3 my-3">
                            <img alt="Avatar de hoje" src={imagemAntiga} className="h-32 w-auto" />
                            <ChevronRight className="shrink-0" />
                            <img alt="Avatar novo" src={desenho(cfg, CORPO)} className="h-32 w-auto rounded-xl" />
                        </div>
                        <button type="button" onClick={salvar} className="w-full h-[50px] rounded-full font-bold text-sm" style={OURO}>Sim, usar o novo</button>
                        <button type="button" onClick={() => setConfirmar(false)} className="mt-2 w-full h-11 rounded-full border border-[#C29B52] font-bold text-sm">Continuar montando</button>
                    </div>
                </div>
            )}
        </>
    );
}

const Aviso = ({ children }: { children: React.ReactNode }) => (
    <p className="rounded-xl border border-[#C29B52]/50 bg-white dark:bg-[#1F1C1B] p-2.5 mb-3 text-xs leading-relaxed text-gray-700 dark:text-[#D8CFC4]">{children}</p>
);

const Topo = ({ onClose, nome, children }: { onClose: () => void; nome: string; children?: React.ReactNode }) => (
    <header className="shrink-0 pt-[calc(env(safe-area-inset-top)+0.4rem)] pb-2.5 px-3 text-white shadow-sm" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
        <div className="w-full max-w-6xl mx-auto flex items-center gap-3">
            <button type="button" onClick={onClose} className="min-h-[44px] pl-1 pr-2.5 flex items-center gap-1 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0">
                <ChevronLeft className="w-5 h-5" /> Voltar
            </button>
            <div className="flex-1 min-w-0">
                <h1 className="font-cinzel font-extrabold text-base sm:text-lg leading-tight text-[#EBD49A] whitespace-nowrap truncate">Estúdio de Avatar</h1>
                <span className="block truncate text-xs text-[#F3E8CC]/90">{nome}</span>
            </div>
            {children}
        </div>
    </header>
);

export default function AvatarCreator(props: Props) {
    const [estado, setEstado] = useState<'carregando' | 'pronto' | 'erro'>(motor() ? 'pronto' : 'carregando');
    useEffect(() => {
        carregarMotor().then(() => setEstado('pronto')).catch(() => setEstado('erro'));
    }, []);
    return (
        <div role="dialog" aria-label="Estúdio de Avatar" className="fixed inset-0 z-[60] flex flex-col font-montserrat bg-[#FDFBF7] dark:bg-[#121111] text-gray-900 dark:text-[#F3EDE4]">
            <style>{CSS}</style>
            {estado === 'pronto' ? <Criador {...props} /> : (
                <>
                    <Topo onClose={props.onClose} nome={props.nome} />
                    <p className="p-6 text-center">{estado === 'erro' ? 'Não foi possível abrir o desenho. Verifique a internet, toque em "Voltar" e tente de novo.' : 'Carregando o desenho...'}</p>
                </>
            )}
        </div>
    );
}
