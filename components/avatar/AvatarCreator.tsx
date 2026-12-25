import React, { useMemo, useState } from 'react';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { avatar, PADRAO } from './motor';

type Opcao = [string, string];
type Grupo = [string, string, Opcao[], string];

const OURO = { background: 'linear-gradient(135deg,#EBD49A,#C29B52)', color: '#2A1204' };
const CORES: Opcao[] = [['#1C120C', 'Preto'], ['#3B2416', 'Castanho'], ['#8A4420', 'Ruivo'], ['#C69a4e', 'Loiro'], ['#B9B6B2', 'Grisalho'], ['#EDEAE4', 'Branco']];
const PANO: Opcao[] = [['#7F3A22', 'Terra'], ['#8B1A10', 'Vinho'], ['#1F4E8C', 'Azul'], ['#2F6B45', 'Verde'], ['#5B2C83', 'Púrpura'], ['#E9DDC0', 'Linho']];
const ADORNO: Record<string, string> = { profeta: 'Manto na cabeça', rei: 'Coroa', sacerdote: 'Mitra', levita: 'Faixa sagrada', pastor: 'Pano de pastor', filisteu: 'Penacho', juiza: 'Ramos' };

const passos = (a: any): [string, Grupo[]][] => {
    const f = a.sexo === 'f';
    const cabeca: Opcao[] = [
        ...(ADORNO[a.papel] ? [['papel', ADORNO[a.papel]] as Opcao] : []), ['nada', 'Nada'],
        ...((f ? [['veu', 'Véu'], ['lenco', 'Lenço'], ['tiara', 'Tiara']] : [...(a.papel === 'profeta' ? [] : [['capuz', 'Capuz']]), ['turbante', 'Turbante'], ['faixa', 'Faixa']]) as Opcao[]),
    ];
    return [
        ['Quem é você?', [['sexo', 'Homem ou mulher', [['m', 'Homem'], ['f', 'Mulher']], 'corpo'], ['traco', 'Traços', [['oriente', 'Oriente Médio'], ['africano', 'Africano'], ['asiatico', 'Oriental'], ['europeu', 'Europeu'], ['indigena', 'Indígena'], ['indiano', 'Indiano']], 'rosto']]],
        ['Quem você seria na Bíblia?', [['papel', 'Cada um tem a sua roupa', f
            ? [['profeta', 'Profetisa'], ['apostolo', 'Discípula'], ['rei', 'Rainha'], ['juiza', 'Juíza'], ['levita', 'Levita'], ['pastor', 'Pastora'], ['filisteu', 'Filisteia']]
            : [['profeta', 'Profeta'], ['apostolo', 'Apóstolo'], ['rei', 'Rei'], ['sacerdote', 'Sacerdote'], ['levita', 'Levita'], ['pastor', 'Pastor'], ['filisteu', 'Filisteu']], 'corpo']]],
        ['Tom de pele', [['pele', 'Pele', [['#F4CBA8', 'Clara'], ['#EBB98A', 'Rosada'], ['#DFA57A', 'Morena clara'], ['#C58760', 'Morena'], ['#98603E', 'Morena escura'], ['#6A3F29', 'Negra']], 'rosto']]],
        ['Os olhos', [['olho', 'Formato', [['amendoado', 'Amendoado'], ['redondo', 'Redondo'], ['doce', 'Grande'], ['serio', 'Marcante']], 'rosto'], ['corOlho', 'Cor', [['#2E1B0E', 'Escuro'], ['#5A3418', 'Castanho'], ['#9A6B24', 'Mel'], ['#4F7A45', 'Verde'], ['#3E6FA8', 'Azul']], 'rosto']]],
        ['O cabelo', [['cabelo', 'Estilo', f
            ? [['longo', 'Liso longo'], ['ondas', 'Ondulado'], ['cacheado', 'Cacheado'], ['black', 'Black power'], ['trancinhas', 'Trancinhas'], ['tranca', 'Trança'], ['coque', 'Coque'], ['chanel', 'Curto']]
            : [['curto', 'Curto'], ['topete', 'Topete'], ['cacheado', 'Cacheado'], ['black', 'Black power'], ['trancinhas', 'Trancinhas'], ['ondulado', 'Ondulado'], ['longo', 'Comprido'], ['careca', 'Careca']], 'rosto'], ['corCab', 'Cor do cabelo', CORES, 'rosto']]],
        f ? ['A sobrancelha', [['corSob', 'Cor da sobrancelha', CORES, 'rosto']]]
            : ['Barba e sobrancelha', [['barba', 'Barba', [['sem', 'Sem'], ['rala', 'Por fazer'], ['bigode', 'Bigode'], ['curta', 'Curta'], ['cheia', 'Cheia'], ['longa', 'Longa']], 'rosto'], ['corBar', 'Cor da barba', CORES, 'rosto'], ['corSob', 'Cor da sobrancelha', CORES, 'rosto']]],
        ['O que vai na cabeça?', [['cabeca', 'Adorno', cabeca, 'busto']]],
        ['Detalhes da roupa', [['cor', 'Cor principal', PANO, 'corpo'], ['cor2', 'Cor dos detalhes', [['#E3CDA0', 'Areia'], ['#D9B66C', 'Dourado'], ['#8B1A10', 'Vinho'], ['#1F4E8C', 'Azul'], ['#2F6B45', 'Verde'], ['#F3EFE6', 'Branco']], 'corpo'], ['extra', 'Acessório', [['nada', 'Nenhum'], ['capa', 'Capa'], ['xale', 'Xale'], ['colar', 'Colar'], ['cinto', 'Cinto de ouro'], ['bolsa', 'Bolsa']], 'corpo']]],
        ['O que vai na mão?', [['item', 'Objeto', [['cajado', 'Cajado'], ['tabuas', 'Tábuas'], ['pergaminho', 'Pergaminho'], ['harpa', 'Harpa'], ['lampada', 'Lâmpada'], ['shofar', 'Shofar'], ['espada', 'Espada'], ['nada', 'Nada']], 'corpo']]],
        ['Cenário e cumprimento', [['fundo', 'Lugar', [['deserto', 'Deserto'], ['templo', 'Templo'], ['palacio', 'Palácio'], ['mar', 'Mar Vermelho'], ['sinai', 'Monte Sinai'], ['jardim', 'Jardim'], ['noite', 'Noite']], ''], ['anim', 'Movimento', [['aceno', 'Tchau'], ['continencia', 'Continência'], ['bencao', 'Bênção'], ['pulo', 'Alegria']], 'corpo']]],
    ];
};

const vestir = (a: any) => {
    const roupa: Record<string, string> = { profeta: 'hebreu', apostolo: 'manto', rei: 'real', juiza: 'grego', sacerdote: 'sacerdote', levita: 'linho', pastor: 'pastor', filisteu: 'armadura' };
    a.estilo = roupa[a.papel];
    a.cabeca = a.papel === 'apostolo' ? 'nada' : 'papel';
    return a;
};
const sugestao = (t: string) => {
    const s = ({ oriente: ['#C58760', '#3B2416'], africano: ['#6A3F29', '#1C120C'], asiatico: ['#EBB98A', '#1C120C'], europeu: ['#F4CBA8', '#C69a4e'], indigena: ['#B57148', '#1C120C'], indiano: ['#98603E', '#1C120C'] } as Record<string, string[]>)[t];
    return { pele: s[0], corCab: s[1], corBar: s[1], corSob: s[1] };
};
// Telas de traço, pele e olhos mostram o rosto limpo, sem cabelo e barba
const limpar = (a: any) => ({ ...a, cabelo: 'careca', barba: 'sem', cabeca: 'nada', item: 'nada' });
const INICIAL = { ...PADRAO, corBar: '#3B2416', corSob: '#3B2416', barba: 'curta', cor2: '#E3CDA0', extra: 'nada', anim: 'aceno' };

export default function AvatarCreator({ atual, nome, onClose, onSave }: { atual?: any; nome: string; onClose: () => void; onSave: (config: any) => Promise<void> }) {
    const [a, setA] = useState<any>({ ...INICIAL, ...(atual || {}) });
    const [p, setP] = useState(0);
    const [fim, setFim] = useState(!!atual);
    const [salvando, setSalvando] = useState(false);

    const lista = passos(a);
    const total = lista.length;
    const passo = Math.min(p, total - 1);
    const [titulo, grupos] = lista[passo];
    const anim = a.anim || 'aceno';

    const escolher = (k: string, v: string) => {
        const n = { ...a, [k]: v };
        if (k === 'papel') vestir(n);
        if (k === 'traco') Object.assign(n, sugestao(v));
        if (k === 'sexo') {
            if (v === 'f') { n.cabelo = 'ondas'; if (n.papel === 'sacerdote') { n.papel = 'profeta'; vestir(n); } }
            else { n.cabelo = 'ondulado'; if (n.papel === 'juiza') { n.papel = 'profeta'; vestir(n); } if (['veu', 'lenco', 'tiara'].includes(n.cabeca)) n.cabeca = 'papel'; }
        }
        setA(n);
    };

    const surpresa = () => {
        const sorteio = (o: Opcao[]) => o[Math.floor(Math.random() * o.length)][0];
        const n: any = { ...a, sexo: Math.random() < .5 ? 'f' : 'm' };
        passos(n).forEach(([, gs]) => gs.forEach(([k, , o]) => { if (k !== 'sexo' && k !== 'cabeca') n[k] = sorteio(o); }));
        n.papel = sorteio(passos(n)[1][1][0][2]);
        vestir(n);
        n.corBar = n.corCab; n.corSob = n.corCab;
        setA(n); setFim(true);
    };

    const perto = [0, 2, 3, 4, 5, 6].includes(passo);
    const base = [0, 2, 3].includes(passo) ? limpar(a) : ([4, 5].includes(passo) ? { ...a, cabeca: 'nada' } : a);
    const grande = useMemo(
        () => (!fim && perto ? avatar(base, 'nada', 'perto') : avatar(a, passo === total - 1 || fim ? anim : 'nada', '')),
        [a, passo, fim],
    );
    const miniatura = (k: string, v: string, crop: string) => {
        if (k === 'anim') return avatar(a, v, 'corpo');
        const c = k === 'papel' ? vestir({ ...a, papel: v })
            : k === 'traco' ? limpar({ ...a, ...sugestao(v), traco: v })
            : ['pele', 'olho', 'corOlho'].includes(k) ? limpar({ ...a, [k]: v })
            : ['cabelo', 'corCab', 'barba', 'corBar', 'corSob'].includes(k) ? { ...a, cabeca: 'nada', [k]: v }
            : { ...a, [k]: v };
        return avatar(c, 'nada', crop);
    };
    const opcoes = useMemo(
        () => (fim ? [] : grupos.map(([k, rotulo, ops, crop]) => ({ k, rotulo, itens: ops.map(([v, n]) => ({ v, n, img: miniatura(k, v, crop) })) }))),
        [a, passo, fim],
    );

    const salvar = async () => {
        setSalvando(true);
        try { await onSave(a); } finally { setSalvando(false); }
    };

    const nomePapel = lista[1][1][0][2].find(o => o[0] === a.papel)?.[1] || '';
    const movimentos = lista[total - 1][1][1][2];
    const marcado = (sel: boolean) => sel ? 'border-2 border-[#EBD49A] bg-[#3A2410]' : 'border border-[#33302F] bg-[#1F1C1B]';

    return (
        <div role="dialog" aria-label="Meu avatar" className="fixed inset-0 z-[60] flex flex-col bg-[#121111] text-[#F3EDE4]">
            <div className="shrink-0 rounded-b-3xl pt-[calc(env(safe-area-inset-top)+0.5rem)] pb-2 px-2 flex items-center gap-1" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
                <button onClick={onClose} aria-label="Voltar" className="w-11 h-11 flex items-center justify-center rounded-full"><ChevronLeft /></button>
                <h1 className="flex-1 font-cinzel font-extrabold text-xl text-[#EBD49A]">Meu avatar</h1>
                <button onClick={surpresa} className="h-11 px-4 rounded-full border border-[#D9B66C] text-[#EBD49A] text-xs font-bold">Surpresa</button>
            </div>

            <div className="shrink-0 flex justify-center px-4 pt-2.5" style={{ height: fim ? '52vh' : '36vh' }}>
                <img alt="Seu avatar" src={grande} className="h-full w-full max-w-sm object-cover rounded-3xl border-2 border-[#8A6A38]" style={{ objectPosition: 'center 30%' }} />
            </div>

            {!fim ? (
                <>
                    <div className="shrink-0 px-4 pt-2.5 w-full max-w-md mx-auto">
                        <span className="text-[11px] text-[#B9B2AC]">Pergunta {passo + 1} de {total}</span>
                        <div className="h-1.5 rounded-full bg-[#33302F] mt-1"><div className="h-1.5 rounded-full" style={{ ...OURO, width: `${(passo + 1) * 100 / total}%` }} /></div>
                        <strong className="block font-cinzel font-extrabold text-[17px] text-[#EBD49A] mt-2">{titulo}</strong>
                    </div>
                    <div key={passo} className="flex-1 min-h-0 overflow-y-auto px-4 py-2 w-full max-w-md mx-auto space-y-2">
                        {opcoes.map(g => (
                            <div key={g.k}>
                                <span className="block text-[11px] font-bold text-[#B9B2AC] mb-1.5">{g.rotulo}</span>
                                <div className={`grid gap-2 ${g.k === 'traco' ? 'grid-cols-2' : 'grid-cols-3'}`}>
                                    {g.itens.map(o => (
                                        <button key={o.v} onClick={() => escolher(g.k, o.v)} aria-pressed={a[g.k] === o.v} className={`rounded-2xl px-1 py-1.5 flex flex-col items-center gap-1 text-[11px] font-bold ${marcado(a[g.k] === o.v)}`}>
                                            <img alt="" src={o.img} className="w-full object-contain" style={{ height: g.k === 'traco' ? 128 : 84 }} />
                                            {o.n}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="shrink-0 flex gap-2.5 px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] w-full max-w-md mx-auto">
                        <button onClick={() => setP(Math.max(0, passo - 1))} disabled={passo === 0} className="h-[52px] w-28 rounded-full border border-[#33302F] font-bold disabled:opacity-30">Voltar</button>
                        <button onClick={() => passo === total - 1 ? setFim(true) : setP(passo + 1)} className="flex-1 h-[52px] rounded-full font-bold text-[15px]" style={OURO}>{passo === total - 1 ? 'Ver meu avatar' : 'Próximo'}</button>
                    </div>
                </>
            ) : (
                <div className="flex-1 min-h-0 overflow-y-auto flex flex-col justify-center gap-3 px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] text-center w-full max-w-md mx-auto">
                    <div><strong className="block font-cinzel font-extrabold text-2xl text-[#EBD49A]">{nomePapel}</strong><span className="text-sm">{nome}</span></div>
                    <div className="grid grid-cols-4 gap-1.5">
                        {movimentos.map(([v, n]) => <button key={v} onClick={() => escolher('anim', v)} aria-pressed={anim === v} className={`h-12 rounded-2xl text-[11px] font-bold ${marcado(anim === v)}`}>{n}</button>)}
                    </div>
                    <button onClick={salvar} disabled={salvando} className="h-[52px] shrink-0 rounded-full font-bold flex items-center justify-center gap-2" style={OURO}>
                        {salvando && <Loader2 className="w-4 h-4 animate-spin" />} {salvando ? 'Salvando...' : 'Usar como meu avatar'}
                    </button>
                    <button onClick={() => { setFim(false); setP(0); }} className="h-12 shrink-0 rounded-full border border-[#33302F] font-bold">{atual ? 'Mudar meu avatar' : 'Fazer outro'}</button>
                </div>
            )}
        </div>
    );
}
