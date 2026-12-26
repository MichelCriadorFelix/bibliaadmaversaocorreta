import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, LayoutGrid, Loader2, RotateCcw, Shuffle, Sparkles, Undo2, ZoomIn, ZoomOut } from 'lucide-react';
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
const CARTAO = 'rounded-2xl border-2 font-bold active:scale-[0.98] transition-transform';
const NORMAL = 'bg-white dark:bg-[#1F1C1B] border-[#C29B52]/50 text-gray-900 dark:text-[#F3EDE4]';
const MARCADO = 'bg-[#7F170F] border-[#EBD49A] text-[#EBD49A] ring-2 ring-[#7F170F]';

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

const cap = (k: string) => (k === 'ambar' ? 'Âmbar' : k[0].toUpperCase() + k.slice(1));
const pares = (o: any, f?: (v: any, k: string) => any): Opcao[] => Object.entries(o).map(([k, v]) => [k, f ? f(v, k) : v]);
const lista = (l: Opcao[]) => () => l;

// Montado depois que o motor carrega
function montarCategorias(AV: any) {
    const { motor: MT, mais: MA, v3: V3, roupas: RP } = AV;
    const um = (v: any) => v[0];
    const cores = () => pares(MT.PANO, (v, k) => [MT.NOME_PANO[k], v[0]]);
    const atual = (c: any) => c.roupa in RP.ATUAIS;
    const fundos: any = { creme: 'Liso', deserto: 'Deserto', templo: 'Templo', palacio: 'Palácio', mar: 'Mar Vermelho', sinai: 'Monte Sinai', jardim: 'Jardim', noite: 'Noite', ...MA.FUNDOS_NOVOS };
    // Uma lista só (as de hoje primeiro, depois as bíblicas): escolher numa lista não troca a escolha de outra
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
            ['brincos', 'Brincos', lista([['', 'Sem'], ['argola', 'Argola'], ['gota', 'Gota'], ['perola', 'Pérola']]), 'brinco'],
            ['argola', 'Argola no nariz', lista([['', 'Sem'], ['sim', 'Com']]), 'nariz'],
            ['pulseira', 'Pulseira', lista([['', 'Sem'], ['sim', 'Com']]), 'pulso']]],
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
    const ref = useRef<HTMLImageElement>(null);
    const [src, setSrc] = useState('');
    useEffect(() => {
        let vivo = true;
        const tarefa = () => { if (vivo) try { setSrc(gerar()); } catch { /* fica em branco */ } };
        const obs = new IntersectionObserver(es => {
            if (es.some(e => e.isIntersecting)) { obs.disconnect(); fila.push(tarefa); rodar(); }
        }, { rootMargin: '150px' });
        obs.observe(ref.current!);
        return () => { vivo = false; obs.disconnect(); const i = fila.indexOf(tarefa); if (i >= 0) fila.splice(i, 1); };
    }, [chave]);
    return <img ref={ref} alt="" src={src || undefined} className="block w-full rounded-xl object-contain" style={{ aspectRatio: String(proporcao), background: LISO }} />;
}

// ---------- quadro grande ----------
const QUADROS = 8;
const CSS = `
@keyframes av-quadro { 0% { opacity: 1 } 12.5%, 100% { opacity: 0 } }
.av-quadro { opacity: 0; animation: av-quadro 1.8s steps(1, end) infinite; }
body.perf-mode .av-quadro { animation: none; }
@media (prefers-reduced-motion: reduce) { .av-quadro { animation: none; } }
`;

function Quadro({ cfg, perto, children }: { cfg: any; perto: boolean; children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const [proporcao, setProporcao] = useState(1.2);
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

    // Os quadros do movimento são feitos depois que a pessoa para de tocar, um de cada vez
    useEffect(() => {
        setQuadros(null);
        if (semAnimacao()) return;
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
            t = setTimeout(proximo, 30);
        };
        t = setTimeout(proximo, 600);
        return () => { vivo = false; clearTimeout(t); };
    }, [parado]);
    const animando = quadros?.de === parado ? quadros!.lista : null;

    return (
        <div ref={ref} className="relative overflow-hidden rounded-3xl border-2 border-[#C29B52] dark:border-[#7A6232] bg-[#F3E8CC] dark:bg-[#3A302A]" style={{ height: 'clamp(150px,30vh,330px)' }}>
            <img alt="" src={fundo} className="absolute inset-0 w-full h-full" />
            <img alt="Seu avatar" data-movendo={!!animando} src={parado} className="absolute inset-0 w-full h-full" style={{ visibility: animando ? 'hidden' : 'visible' }} />
            {animando?.map((s, i) => <img key={i} alt="" src={s} className="av-quadro absolute inset-0 w-full h-full" style={{ animationDelay: `${(i - QUADROS) * 1.8 / QUADROS}s` }} />)}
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
    // Rascunho: se sair sem querer (até pelo voltar do celular), o que foi montado não se perde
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
            try { const c = inteiro({ ...salvo }); MT._n = 0; MT.avatar(c); return c; } catch { /* salvo ilegível: começa do padrão */ }
        }
        const sexo = antigo?.sexo === 'f' ? 'f' : 'm';
        return inteiro({ ...INICIAL, ...PADRAO_SEXO[sexo], sexo });
    });
    const [historico, setHistorico] = useState<any[]>([]);
    const [tela, setTela] = useState<'menu' | 'partes' | 'modelos'>('menu');
    const [cat, setCat] = useState(0);
    const [sub, setSub] = useState(0);
    const [aberto, setAberto] = useState(false);
    const [perto, setPerto] = useState(false);
    const [salvando, setSalvando] = useState(false);
    const [confirmar, setConfirmar] = useState(false);
    const [mudou, setMudou] = useState(!!rascunho);
    const [saindo, setSaindo] = useState(false);
    const [zerando, setZerando] = useState(false);
    useEffect(() => { if (mudou) try { localStorage.setItem(chaveRascunho, JSON.stringify(cfg)); } catch { /* sem armazenamento */ } }, [cfg, mudou]);
    const rolagem = useRef<HTMLDivElement>(null);
    useEffect(() => { rolagem.current?.scrollTo(0, 0); }, [tela, cat, sub, aberto]);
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

    // Campo que não muda nada no desenho atual não é oferecido
    const semEfeito = (k: string, ops: Opcao[]) => {
        if (ops.length < 2) return true;
        let a: string | undefined;
        return ops.every(([v]) => { MT._n = 0; const s = MT.avatar({ ...cfg, [k]: v }); if (a === undefined) a = s; return s === a; });
    };
    const validas = useMemo(() => cats[cat][1].filter(([k, , f]) => {
        const o = f(cfg);
        return o.length && (!['estampa', 'cinto', 'gravata', 'corSaia', 'corCalca', 'cor2', 'saia', 'calca', 'lente', 'corOculos', 'cilios'].includes(k) || !semEfeito(k, o));
    }), [cfg, cat]);
    const iSub = ((sub % validas.length) + validas.length) % validas.length;

    const miniatura = (k: string, v: any, recorte: string) => {
        const c = validar({ ...cfg, [k]: v }, guarda.current);
        const r = RECORTES[recorte];
        if (recorte === 'cena') { const q = moldura(r); return () => desenho(k === 'fundo' ? { ...c, item: 'nada' } : c, q); }
        if (CABECAS.has(recorte)) {
            c.item = 'nada';
            if (c.movimento === 'continencia') c.movimento = 'aceno';
            if (['cabelo', 'corCab', 'grisalho'].includes(k)) c.cabeca = 'nada';
        }
        const vb = moldura(recorte === 'corpo' ? r : [r[0], r[1] + ajuste(c), r[2], r[3]]);
        return () => desenho({ ...c, fundo: 'creme' }, vb);
    };

    const Cartao = ({ rotulo, marcado, figura, acao, id }: any) => (
        <button type="button" onClick={acao} aria-pressed={marcado} data-id={id} className={`${CARTAO} ${marcado ? MARCADO : NORMAL} min-w-0 min-h-[48px] p-1.5 flex flex-col items-center justify-center gap-1.5 text-sm leading-tight break-words`}>
            {figura}
            <span>{rotulo}</span>
        </button>
    );

    // ---------- modelos prontos ----------
    const zerar = { cabeca: 'nada', extra: 'nada', item: 'nada', brincos: '', ovelha: false, punho: null, estampa: 'lisa', calca: '', corCalca: '', saia: '', corSaia: '', cinto: 'auto', gravata: 'auto' };
    const blocoModelos = (titulo: string, itens: [string, string, any, string, boolean?][]) => (
        <div key={titulo}>
            <h2 className="font-cinzel font-extrabold text-[17px] text-[#7F170F] dark:text-[#EBD49A] mt-2 mb-2">{titulo}</h2>
            <div className="grid grid-cols-2 gap-2">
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
            rosto: sorte(ch(MT.ROSTOS)), pele: sorte(ch(MT.PELE)), olho: sorte(['amendoado', 'redondo', 'grande', 'puxado', 'sereno', 'oriental', 'aberto', 'alongado']),
            corOlho: sorte(['escuro', 'castanho', 'castanho', 'mel', 'verde', 'azul']), sobr: sorte(ch(MT.SOBR)), cilios: s === 'f' ? sorte(['curtos', 'longos']) : 'sem',
            nariz: sorte(['natural', 'fino', 'largo', 'pequeno', 'arrebitado', 'marcado']), boca: sorte(['sorriso', 'largo', 'dentes', 'contente', 'meio']), labios: sorte(ch(MT.LABIOS)),
            cabelo: sorte(ch(cabelosDe(s))), corCab: idoso ? sorte(['grisalho', 'branco']) : sorte(['escuro', 'preto', 'castanho', 'castanho', 'ruivo', 'loiro']), grisalho: '',
            barba: s === 'm' ? talvez(0.45, ch(MT.BARBA), 'sem') : 'sem', roupa, cor: sorte(ch(MT.PANO)), cor2: sorte(ch(MT.PANO)),
            oculos: talvez(0.25, ch(MT.OCULOS).filter(Boolean), ''), lente: false,
            brincos: s === 'f' ? talvez(0.5, ['argola', 'gota', 'perola'], '') : '',
            cabeca: biblica ? talvez(0.35, s === 'f' ? ['veu', 'manto', 'tiara', 'lenco', 'flor'] : ['pano', 'manto', 'turbante', 'faixa'], 'nada') : 'nada',
            item: talvez(0.4, ch(MT.ITENS), 'nada'), movimento: sorte(ch(MA.MOVIMENTOS)), fundo: sorte(ch(fundos)),
            efeito: talvez(0.15, ch(MA.EFEITOS).filter(Boolean), ''), estrabismo: '', marcas: talvez(0.15, ['sardas', 'covinhas', 'pinta'], ''),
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
    const irMenu = () => { setTela('menu'); setPerto(false); setAberto(false); };

    const parte = tela === 'partes' ? validas[iSub] : null;
    const botaoQuadro = 'absolute bottom-1.5 min-h-[48px] min-w-[48px] px-3 rounded-2xl border-2 border-[#C29B52] bg-[#FFF8E8]/95 dark:bg-[#211D1B]/95 text-[#3A1408] dark:text-[#F3EDE4] text-[13px] font-bold flex items-center gap-1.5';
    const linha = `${CARTAO} ${NORMAL} min-h-[56px] px-2 flex items-center justify-center gap-2 text-sm leading-tight`;

    return (
        <>
            <Topo onClose={voltar} nome={nome}>
                <button type="button" onClick={pedirSalvar} disabled={salvando} className="min-h-[48px] px-5 rounded-full font-bold flex items-center gap-2" style={OURO}>
                    {salvando && <Loader2 className="w-4 h-4 animate-spin" />} {salvando ? 'Salvando' : 'Salvar'}
                </button>
            </Topo>
            <div className="shrink-0 w-full max-w-md mx-auto px-3 pt-2">
                <Quadro cfg={cfg} perto={perto}>
                    {historico.length > 0 && <button type="button" onClick={desfazer} className={`${botaoQuadro} left-1.5`}><Undo2 className="w-4 h-4" /> Desfazer</button>}
                    <button type="button" onClick={() => setPerto(!perto)} className={`${botaoQuadro} right-1.5`}>
                        {perto ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />} {perto ? 'Corpo todo' : 'Ver rosto'}
                    </button>
                </Quadro>
            </div>

            {parte && (
                <div className="shrink-0 w-full max-w-md mx-auto px-3 pt-2 grid grid-cols-[52px_minmax(0,1fr)_52px] gap-2">
                    <button type="button" aria-label="Parte anterior" disabled={validas.length < 2} onClick={() => { setSub(iSub - 1); setAberto(false); }} className={linha}><ChevronLeft /></button>
                    <button type="button" aria-expanded={aberto} onClick={() => setAberto(!aberto)} className={linha}>
                        <span className="text-center">{parte[1]}<small className="block text-xs font-medium opacity-80">{cats[cat][0]} {iSub + 1} de {validas.length}</small></span>
                        {validas.length > 1 && <ChevronDown className="w-4 h-4 shrink-0" />}
                    </button>
                    <button type="button" aria-label="Próxima parte" disabled={validas.length < 2} onClick={() => { setSub(iSub + 1); setAberto(false); }} className={linha}><ChevronRight /></button>
                </div>
            )}

            <div ref={rolagem} className="flex-1 min-h-0 overflow-y-auto">
                <div className="w-full max-w-md mx-auto px-3 py-2 pb-4">
                    {tela === 'menu' && (
                        <>
                            {rascunho && <Aviso>Recuperamos o avatar que você estava montando. Toque em <strong>Salvar meu avatar</strong> para ficar com ele.</Aviso>}
                            {imagemAntiga && (
                                <div className="flex items-center gap-3 rounded-2xl border-2 border-[#C29B52]/50 bg-white dark:bg-[#1F1C1B] p-2 mb-2">
                                    <img alt="Seu avatar de hoje" src={imagemAntiga} className="h-20 w-auto shrink-0" />
                                    <p className="text-[13px] leading-snug">Este é o seu avatar de hoje. Ele continua aparecendo até você tocar em <strong>Salvar</strong>.</p>
                                </div>
                            )}
                            <div className="grid grid-cols-2 gap-2">
                                <button type="button" onClick={() => setTela('modelos')} className={linha}><Sparkles className="w-5 h-5 shrink-0" /> Modelos prontos</button>
                                <button type="button" onClick={surpresa} className={linha}><Shuffle className="w-5 h-5 shrink-0" /> Surpreenda-me</button>
                            </div>
                            <p className="mt-3 mb-2 text-[13px] text-center">Toque em uma parte para mudar.</p>
                            <nav aria-label="Categorias" className="grid grid-cols-2 gap-2">
                                {cats.map(([n], i) => (
                                    <button key={n} type="button" onClick={() => { setCat(i); setSub(0); setAberto(false); setTela('partes'); setPerto(n === 'Rosto' || n === 'Cabelo'); }} className={`${linha} !min-h-[60px] !text-[17px]`}>{n}</button>
                                ))}
                            </nav>
                            <button type="button" onClick={pedirSalvar} disabled={salvando} className="w-full mt-3 min-h-[60px] rounded-full font-bold text-[17px] flex items-center justify-center gap-2" style={OURO}>
                                {salvando && <Loader2 className="w-4 h-4 animate-spin" />} {salvando ? 'Salvando' : 'Salvar meu avatar'}
                            </button>
                            <button type="button" onClick={() => setZerando(true)} className="mx-auto mt-10 min-h-[48px] px-4 flex items-center gap-1.5 text-[13px] underline underline-offset-4 opacity-70"><RotateCcw className="w-3.5 h-3.5" /> Apagar tudo e começar de novo</button>
                        </>
                    )}
                    {tela === 'modelos' && <>{modelos()}<p className="mt-3 text-[13px] text-center">Toque em um modelo. Depois dá para trocar qualquer parte.</p></>}
                    {parte && aberto && (
                        <div className="grid grid-cols-2 gap-2">
                            {validas.map(([, n], i) => <button key={n} type="button" aria-pressed={i === iSub} onClick={() => { setSub(i); setAberto(false); }} className={`${CARTAO} ${i === iSub ? MARCADO : NORMAL} min-h-[52px] px-2 text-sm`}>{n}</button>)}
                        </div>
                    )}
                    {parte && !aberto && (() => {
                        const [k, , f, recorte, cor] = parte;
                        const r = moldura(RECORTES[recorte]);
                        return (
                            <>
                                {k === 'item' && ['bencao', 'atras'].includes(valor('movimento')) && <Aviso>Na pose atual as mãos ficam sem objeto. Mude em "Pose" para ver.</Aviso>}
                                {k === 'cabelo' && (MT.COBRE.has(valor('cabeca')) || valor('cabeca') === 'elmo') && <Aviso>O pano na cabeça esconde o cabelo. Mude em "Acessórios", "Na cabeça".</Aviso>}
                                <div className="grid grid-cols-2 gap-2">
                                    {f(cfg).map(([v, n], i, todas) => (
                                        <React.Fragment key={String(v)}>
                                            {k === 'roupa' && (i === 0 || roupaDeHoje(v) !== roupaDeHoje(todas[i - 1][0])) && (
                                                <h2 className="col-span-2 font-cinzel font-extrabold text-[17px] text-[#7F170F] dark:text-[#EBD49A] mt-2">{roupaDeHoje(v) ? 'Roupas de hoje' : 'Roupas bíblicas'}</h2>
                                            )}
                                            {Cartao({
                                                id: `${k}:${v}`, marcado: valor(k) === v, acao: () => mudar({ [k]: v }), rotulo: cor ? n[0] : n,
                                                figura: cor
                                                    ? <i className="block w-full h-14 rounded-xl border-2 border-[#35190F]" style={{ background: n[1] }} />
                                                    : <Mini chave={k + String(v) + JSON.stringify(cfg)} proporcao={r[2] / r[3]} gerar={miniatura(k, v, recorte)} />,
                                            })}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </>
                        );
                    })()}
                </div>
            </div>

            {tela !== 'menu' && (
                <div className="shrink-0 border-t-2 border-[#C29B52] px-3 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]">
                    <button type="button" onClick={irMenu} className="w-full max-w-md mx-auto h-14 rounded-full font-bold text-base flex items-center justify-center gap-2 bg-[#7F170F] text-[#EBD49A] border-2 border-[#EBD49A]">
                        <LayoutGrid className="w-5 h-5" /> Voltar ao menu
                    </button>
                </div>
            )}

            {(saindo || zerando) && (
                <div role="alertdialog" aria-label={saindo ? 'Sair sem salvar' : 'Apagar tudo'} className="absolute inset-0 z-10 bg-black/70 flex items-center justify-center p-5">
                    <div className="w-full max-w-xs rounded-3xl border-2 border-[#C29B52] bg-[#FDFBF7] dark:bg-[#1F1C1B] p-4 text-center">
                        <strong className="block font-cinzel font-extrabold text-lg text-[#7F170F] dark:text-[#EBD49A]">{saindo ? 'Salvar antes de sair?' : 'Apagar tudo?'}</strong>
                        <p className="text-sm my-3">{saindo ? 'Você ainda não salvou o avatar que montou.' : 'O boneco volta para o começo.'}</p>
                        {saindo ? (
                            <>
                                <button type="button" onClick={() => { setSaindo(false); pedirSalvar(); }} className="w-full h-[52px] rounded-full font-bold" style={OURO}>Salvar meu avatar</button>
                                <button type="button" onClick={() => setSaindo(false)} className="mt-2 w-full h-12 rounded-full border-2 border-[#C29B52] font-bold">Continuar montando</button>
                                <button type="button" onClick={() => { apagarRascunho(); onClose(); }} className="mt-3 w-full h-12 text-sm underline underline-offset-4 opacity-70">Sair sem salvar</button>
                            </>
                        ) : (
                            <>
                                <button type="button" onClick={() => setZerando(false)} className="w-full h-[52px] rounded-full font-bold" style={OURO}>Não, continuar montando</button>
                                <button type="button" onClick={() => { setZerando(false); recomecar(); rolagem.current?.scrollTo(0, 0); }} className="mt-3 w-full h-12 text-sm underline underline-offset-4 opacity-70">Sim, apagar tudo</button>
                            </>
                        )}
                    </div>
                </div>
            )}
            {confirmar && (
                <div role="alertdialog" aria-label="Trocar de avatar" className="absolute inset-0 z-10 bg-black/70 flex items-center justify-center p-5">
                    <div className="w-full max-w-xs rounded-3xl border-2 border-[#C29B52] bg-[#FDFBF7] dark:bg-[#1F1C1B] p-4 text-center">
                        <strong className="block font-cinzel font-extrabold text-lg text-[#7F170F] dark:text-[#EBD49A]">Trocar o seu avatar?</strong>
                        <div className="flex justify-center items-center gap-3 my-3">
                            <img alt="Avatar de hoje" src={imagemAntiga} className="h-32 w-auto" />
                            <ChevronRight className="shrink-0" />
                            <img alt="Avatar novo" src={desenho(cfg, CORPO)} className="h-32 w-auto rounded-xl" />
                        </div>
                        <button type="button" onClick={salvar} className="w-full h-[52px] rounded-full font-bold" style={OURO}>Sim, usar o novo</button>
                        <button type="button" onClick={() => setConfirmar(false)} className="mt-2 w-full h-12 rounded-full border-2 border-[#C29B52] font-bold">Continuar montando</button>
                    </div>
                </div>
            )}
        </>
    );
}

const Aviso = ({ children }: { children: React.ReactNode }) => (
    <p className="rounded-2xl border-2 border-[#C29B52] bg-white dark:bg-[#1F1C1B] p-3 mb-2 text-sm">{children}</p>
);

const Topo = ({ onClose, nome, children }: { onClose: () => void; nome: string; children?: React.ReactNode }) => (
    <div className="shrink-0 rounded-b-3xl pt-[calc(env(safe-area-inset-top)+0.5rem)] pb-2 px-2 text-white" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
        <div className="w-full max-w-md mx-auto flex items-center gap-2">
            <button type="button" onClick={onClose} className="min-h-[48px] pl-1 pr-2 flex items-center rounded-full text-sm font-bold"><ChevronLeft /> Voltar</button>
            <div className="flex-1 min-w-0">
                <h1 className="font-cinzel font-extrabold text-lg leading-tight text-[#EBD49A]">Meu avatar</h1>
                <span className="block truncate text-xs text-[#F3E8CC]">{nome}</span>
            </div>
            {children}
        </div>
    </div>
);

export default function AvatarCreator(props: Props) {
    const [estado, setEstado] = useState<'carregando' | 'pronto' | 'erro'>(motor() ? 'pronto' : 'carregando');
    useEffect(() => {
        carregarMotor().then(() => setEstado('pronto')).catch(() => setEstado('erro'));
    }, []);
    return (
        <div role="dialog" aria-label="Meu avatar" className="fixed inset-0 z-[60] flex flex-col font-montserrat bg-[#FDFBF7] dark:bg-[#121111] text-gray-900 dark:text-[#F3EDE4]">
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
