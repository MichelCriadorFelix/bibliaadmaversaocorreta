import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Brain, Check, CheckCircle2, ChevronRight, Eye, HelpCircle, Lock, MessageCircle, PenLine, NotebookPen, Share2, Sparkles, X, Loader2 } from 'lucide-react';
import { BibleService } from '../../services/bibleService';
import { DIAS, Dia } from './dias';
import { conferir, lerReferencias, REGEX_REF } from './texto';
import { useConta, Entrada, ContaDisc } from './conta';
import { LIBERADO_ATE } from './token';

interface Props {
    onBack: () => void;
    onAbrirDia: (n: number) => void;
    dia: number;
    admin: boolean;
    email: string;
}

const SEMANAS = [
    { nome: 'Nova vida', capa: 'evangelho', de: 1, ate: 7 },
    { nome: 'Palavra e oração', capa: 'biblia', de: 8, ate: 14 },
    { nome: 'Batismo e Espírito Santo', capa: 'dons', de: 15, ate: 21 },
    { nome: 'Igreja e serviço', capa: 'seara', de: 22, ate: 28 },
    { nome: 'Esperança e próximos passos', capa: 'caminho', de: 29, ate: 30 },
];
const CADERNO = -1; // "dia" especial: abre o caderno
const semanaDe = (n: number) => SEMANAS.find(s => n >= s.de && n <= s.ate)!;
const capa = (nome: string) => `/art/capas/${nome}.webp`;

import type { Progresso } from './conta';

// ───────── versículos ─────────
async function textoDe(ref: string): Promise<{ n: number; texto: string }[]> {
    const out: { n: number; texto: string }[] = [];
    for (const t of lerReferencias(ref)) {
        const cap = await BibleService.getChapter(t.livro, t.capitulo);
        cap.verses.filter(v => v.number >= t.de && v.number <= t.ate).forEach(v => out.push({ n: v.number, texto: v.text }));
    }
    if (!out.length) throw new Error('vazio');
    return out;
}

function useVersos(ref: string | null) {
    const [estado, setEstado] = useState<{ versos?: { n: number; texto: string }[]; erro?: boolean }>({});
    const [vez, setVez] = useState(0);
    useEffect(() => {
        if (!ref) return;
        let vivo = true;
        setEstado({});
        textoDe(ref).then(versos => vivo && setEstado({ versos }), () => vivo && setEstado({ erro: true }));
        return () => { vivo = false; };
    }, [ref, vez]);
    return { ...estado, tentar: () => setVez(v => v + 1) };
}

const Versos: React.FC<{ r: ReturnType<typeof useVersos> }> = ({ r }) => {
    if (r.erro) return <button type="button" onClick={r.tentar} className="min-h-[48px] font-montserrat text-sm font-bold text-[#7F170F] dark:text-[#EBD49A] underline">Não carregou. Tocar para tentar de novo</button>;
    if (!r.versos) return <p className="flex items-center gap-2 py-3 text-sm text-[#8a6a2a]"><Loader2 className="w-4 h-4 animate-spin" /> Buscando na Bíblia…</p>;
    return <div className="space-y-2">{r.versos.map((v, i) => <p key={i} className="font-cormorant text-xl leading-relaxed"><sup className="mr-1 font-bold text-[#C29B52]">{v.n}</sup>{v.texto}</p>)}</div>;
};

const Folha: React.FC<{ refe: string; fechar: () => void }> = ({ refe, fechar }) => {
    const r = useVersos(refe);
    return (
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/60" onClick={fechar}>
            <div onClick={e => e.stopPropagation()} role="dialog" aria-label={refe} className="w-full max-w-xl max-h-[75vh] flex flex-col rounded-t-3xl border-t-2 border-[#C29B52] bg-[#FFFBF0] dark:bg-[#17110d] text-[#2b1a10] dark:text-[#f1e6d2] p-4 pb-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                    <strong className="font-cinzel text-[#7F170F] dark:text-[#EBD49A]">{refe}</strong>
                    <button type="button" onClick={fechar} className="min-h-[48px] px-4 rounded-full border border-[#C29B52] flex items-center gap-1 font-montserrat text-sm font-bold"><X className="w-4 h-4" /> Fechar</button>
                </div>
                <div className="overflow-y-auto"><Versos r={r} /></div>
            </div>
        </div>
    );
};

const ComRefs: React.FC<{ texto: string; abrir: (r: string) => void }> = ({ texto, abrir }) => (
    <>{texto.split(REGEX_REF).map((p, i) => i % 2
        ? <button key={i} type="button" onClick={() => abrir(p)} className="inline font-bold text-[#7F170F] dark:text-[#EBD49A] underline decoration-dotted underline-offset-4">{p}</button>
        : p)}</>
);

// ───────── peças visuais ─────────
const cartao = 'rounded-3xl border border-[#C29B52]/50 bg-white/80 dark:bg-[#1b1410] shadow-md p-4';
const botaoOuro = 'w-full min-h-[56px] rounded-2xl font-montserrat font-extrabold text-sm uppercase tracking-wide flex items-center justify-center gap-2 text-[#3a1a06] bg-gradient-to-b from-[#F6E3B0] to-[#C29B52] border border-[#8a6a2a] shadow-lg active:scale-[.98] disabled:opacity-40';

const Titulo: React.FC<{ icone: React.ReactNode; children: React.ReactNode }> = ({ icone, children }) => (
    <h3 className="flex items-center gap-2 mb-3 font-cinzel font-extrabold text-[#7F170F] dark:text-[#EBD49A]">
        <span className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-[#7F170F] text-[#F6E3B0] border border-[#C29B52]">{icone}</span>
        {children}
    </h3>
);

const Anel: React.FC<{ n: number }> = ({ n }) => (
    <div className="relative w-[84px] h-[84px] shrink-0">
        <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90">
            <circle cx="42" cy="42" r="36" fill="rgba(0,0,0,.45)" stroke="rgba(255,255,255,.2)" strokeWidth="7" />
            <circle cx="42" cy="42" r="36" fill="none" stroke="#F6E3B0" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(n / 30) * 226.2} 226.2`} />
        </svg>
        <span className="absolute inset-0 flex flex-col items-center justify-center text-white font-cinzel leading-none"><b className="text-2xl">{n}</b><small className="text-[10px] mt-0.5">de 30</small></span>
    </div>
);

const Cabecalho: React.FC<{ voltar: () => void; rotulo: string }> = ({ voltar, rotulo }) => (
    <button type="button" onClick={voltar} className="absolute top-3 left-3 z-10 min-h-[48px] px-4 rounded-full bg-[#2b1a10]/90 border border-[#C29B52] text-[#F6E3B0] font-montserrat text-sm font-bold flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> {rotulo}</button>
);

// ───────── trilha (lista dos 30 dias) ─────────
const Trilha: React.FC<{ p: Progresso; admin: boolean; onBack: () => void; abrir: (n: number) => void; caderno: () => void }> = ({ p, admin, onBack, abrir, caderno }) => {
    const seguinte = DIAS.find(d => !p.feitos.includes(d.n))?.n;
    const proximo = seguinte && (admin || seguinte <= LIBERADO_ATE) ? seguinte : undefined;
    const emDia = !admin && !!seguinte && seguinte > LIBERADO_ATE;
    return (
        <div className="max-w-xl mx-auto pb-24">
            <header className="relative h-[300px] overflow-hidden rounded-b-[36px] border-b-2 border-[#C29B52]">
                <img src="/art/disc.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <Cabecalho voltar={onBack} rotulo="Início" />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3 text-white">
                    <div>
                        <h1 className="font-cinzel font-extrabold text-3xl leading-tight text-[#F6E3B0] drop-shadow-lg">Discipulado<br />ADMA</h1>
                        <p className="font-cormorant italic text-lg leading-snug">30 dias nos fundamentos da nossa fé</p>
                    </div>
                    <Anel n={p.feitos.length} />
                </div>
            </header>

            <div className="px-4 pt-4 space-y-6">
                {proximo && (
                    <button type="button" onClick={() => abrir(proximo)} className={botaoOuro}>
                        {p.feitos.length ? 'Continuar' : 'Começar'} · Dia {proximo} <ArrowRight className="w-5 h-5" />
                    </button>
                )}
                {emDia && <p role="status" className={cartao + ' text-center font-cormorant text-xl'}>Você concluiu os dias liberados. Glória a Deus! Os próximos chegam em breve.</p>}
                <button type="button" onClick={caderno} className="w-full min-h-[52px] rounded-2xl border border-[#C29B52] bg-white/70 dark:bg-[#1b1410] font-montserrat text-sm font-bold flex items-center justify-center gap-2"><NotebookPen className="w-5 h-5 text-[#C29B52]" /> Meu caderno</button>
                {admin && <p className="text-center font-montserrat text-xs font-semibold text-[#7F170F] dark:text-[#EBD49A]">Modo admin: o senhor vê os 30 dias. Para a igreja estão liberados até o dia {LIBERADO_ATE}.</p>}

                {SEMANAS.map((s, i) => (
                    <section key={s.nome}>
                        <div className="relative h-28 overflow-hidden rounded-3xl border border-[#C29B52]">
                            <img src={capa(s.capa)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                            <div className="relative h-full flex flex-col justify-end p-4">
                                <small className="font-montserrat text-[11px] font-bold uppercase tracking-widest text-[#F6E3B0]">{i < 4 ? `Semana ${i + 1}` : 'Reta final'}</small>
                                <h2 className="font-cinzel font-extrabold text-lg leading-tight text-white">{s.nome}</h2>
                            </div>
                        </div>
                        <ol className="relative mt-3 space-y-2.5 before:absolute before:left-[25px] before:top-3 before:bottom-3 before:w-[3px] before:bg-[#C29B52]/40">
                            {DIAS.filter(d => d.n >= s.de && d.n <= s.ate).map(d => {
                                const feito = p.feitos.includes(d.n);
                                const livre = admin || (d.n <= LIBERADO_ATE && (feito || d.n === proximo));
                                return (
                                    <li key={d.n} className="relative">
                                        <button type="button" disabled={!livre} onClick={() => abrir(d.n)} className="w-full min-h-[64px] flex items-center gap-3 text-left active:scale-[.98] transition-transform">
                                            <span className={`relative w-[52px] h-[52px] shrink-0 rounded-full flex items-center justify-center font-cinzel font-extrabold border-2 ${feito ? 'bg-gradient-to-b from-[#F6E3B0] to-[#C29B52] border-[#8a6a2a] text-[#3a1a06]' : livre ? 'bg-[#7F170F] border-[#EBD49A] text-[#F6E3B0]' : 'bg-gray-200 dark:bg-[#241c17] border-gray-300 dark:border-[#3a2f27] text-gray-500'} ${d.n === proximo ? 'ring-4 ring-[#C29B52]/40' : ''}`}>
                                                {feito ? <Check className="w-6 h-6" strokeWidth={3} /> : livre ? d.n : <Lock className="w-5 h-5" />}
                                            </span>
                                            <span className={`flex-1 rounded-2xl border px-3 py-2 flex items-center justify-between gap-2 ${livre ? 'bg-white dark:bg-[#1b1410] border-[#C29B52]/50' : 'border-dashed border-gray-300 dark:border-[#3a2f27] opacity-60'}`}>
                                                <span>
                                                    <small className="block font-montserrat text-[10px] font-bold uppercase tracking-widest text-[#8a6a2a] dark:text-[#C29B52]">Dia {d.n}{!admin && d.n > LIBERADO_ATE ? ' · Em breve' : ''}</small>
                                                    <span className="font-cormorant font-bold text-lg leading-tight">{d.tema}</span>
                                                </span>
                                                {livre && <ChevronRight className="w-5 h-5 shrink-0 text-[#C29B52]" />}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                ))}

            </div>
        </div>
    );
};

// ───────── caderno: o que a pessoa escreveu ─────────
const Caderno: React.FC<{ p: Progresso; conta: ContaDisc; voltar: () => void; abrir: (n: number) => void }> = ({ p, conta, voltar, abrir }) => {
    const dias = DIAS.filter(d => p.respostas[d.n]);
    const [copiado, setCopiado] = useState(false);
    const guardar = async () => {
        const texto = 'Meu discipulado ADMA\n\n' + dias.map(d => `Dia ${d.n} - ${d.tema}\n${d.pense}\nMinha resposta: ${p.respostas[d.n]}`).join('\n\n');
        try {
            if (navigator.share) await navigator.share({ text: texto });
            else { await navigator.clipboard.writeText(texto); setCopiado(true); }
        } catch { /* a pessoa fechou o compartilhar */ }
    };
    return (
        <div className="max-w-xl mx-auto px-4 pt-20 pb-24 relative space-y-4">
            <Cabecalho voltar={voltar} rotulo="Trilha" />
            <h1 className="font-cinzel font-extrabold text-2xl text-[#7F170F] dark:text-[#EBD49A]">Meu caderno</h1>
            <div className={cartao}>
                <p className="font-montserrat text-sm font-bold mb-2 flex items-center gap-2"><Lock className="w-4 h-4 shrink-0 text-[#C29B52]" /> {conta.enviar ? 'O professor pode ler as suas respostas.' : 'Só você vê as suas respostas.'}</p>
                <button type="button" onClick={() => conta.enviarAoPastor(!conta.enviar)} className="w-full min-h-[48px] rounded-2xl border border-[#C29B52] font-montserrat text-sm font-bold">{conta.enviar ? 'Parar de enviar ao professor' : 'Enviar ao professor'}</button>
            </div>
            {!dias.length && <p className="font-cormorant italic text-xl">Suas respostas vão aparecer aqui, para você reler e se lembrar.</p>}
            {dias.map(d => (
                <article key={d.n} className={cartao}>
                    <small className="font-montserrat text-[10px] font-bold uppercase tracking-widest text-[#8a6a2a] dark:text-[#C29B52]">Dia {d.n} · {d.tema}</small>
                    <p className="font-cormorant italic text-lg leading-snug mt-1">{d.pense}</p>
                    <p className="font-cormorant text-xl leading-relaxed mt-2 whitespace-pre-wrap border-l-4 border-[#C29B52] pl-3">{p.respostas[d.n]}</p>
                    <button type="button" onClick={() => abrir(d.n)} className="min-h-[48px] mt-1 font-montserrat text-sm font-bold text-[#7F170F] dark:text-[#EBD49A] flex items-center gap-1">Rever este dia <ChevronRight className="w-4 h-4" /></button>
                </article>
            ))}
            {dias.length > 0 && <button type="button" onClick={guardar} className={botaoOuro}><Share2 className="w-5 h-5" /> {copiado ? 'Copiado!' : 'Guardar uma cópia'}</button>}
        </div>
    );
};

// ───────── um dia ─────────
const PASSOS = ['Aula', 'Versículos', 'Memorizar', 'Escolha', 'Pense', 'E a Bíblia?'];

const TelaDia: React.FC<{ d: Dia; admin: boolean; resposta: string; voltar: () => void; enviando: boolean; salvar: (t: string) => void; concluir: () => void; abrirDia: (n: number) => void }> = ({ d, admin, resposta, enviando, voltar, salvar, concluir, abrirDia }) => {
    const [passo, setPasso] = useState(0);
    const [folha, setFolha] = useState<string | null>(null);
    const [fim, setFim] = useState(false);
    // memorizar
    const decorar = useVersos(passo === 2 ? d.memorize : null);
    const [escondido, setEscondido] = useState(false);
    const [digitado, setDigitado] = useState('');
    const [nota, setNota] = useState<number | null>(null);
    // escolha
    const [marcada, setMarcada] = useState<number | null>(null);
    const [texto, setTexto] = useState(resposta);
    const s = semanaDe(d.n);

    useEffect(() => { window.scrollTo(0, 0); }, [passo, fim]);

    const decorou = nota !== null && nota >= 80;
    const podeSeguir = admin || [true, true, decorou || !!decorar.erro, marcada === d.certa, texto.trim().length >= 3, true][passo];
    const avancar = () => {
        if (passo === 4) salvar(texto.trim());
        if (passo < PASSOS.length - 1) return setPasso(passo + 1);
        concluir();
        setFim(true);
    };
    const conferirVerso = () => {
        const certo = (decorar.versos || []).map(v => v.texto).join(' ');
        setNota(conferir(certo, digitado));

    };

    if (fim) return (
        <div className="max-w-xl mx-auto min-h-[80vh] px-5 py-8 flex flex-col items-center justify-center text-center gap-5">
            <div className="disc-pop w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-b from-[#F6E3B0] to-[#C29B52] border-4 border-[#8a6a2a] shadow-2xl"><Check className="w-16 h-16 text-[#3a1a06]" strokeWidth={3} /></div>
            <h2 className="font-cinzel font-extrabold text-3xl text-[#7F170F] dark:text-[#EBD49A]">Dia {d.n} concluído!</h2>
            <p className="font-cormorant italic text-xl">{d.n === 30 ? 'Você completou os 30 dias. Glória a Deus!' : 'Mais um passo firme na fé.'}</p>
            {!admin && d.n === LIBERADO_ATE ? (
                <p className={cartao + ' w-full font-cormorant text-xl'}>Os próximos dias chegam em breve.</p>
            ) : d.amanha && (
                <div className={cartao + ' w-full'}>
                    <small className="font-montserrat text-[11px] font-bold uppercase tracking-widest text-[#8a6a2a] dark:text-[#C29B52]">{d.n === 30 ? 'Daqui pra frente' : 'Amanhã'}</small>
                    <p className="font-cormorant text-xl">{d.amanha}</p>
                </div>
            )}
            {admin && d.n < 30 && <button type="button" onClick={() => abrirDia(d.n + 1)} className={botaoOuro}>Ir para o dia {d.n + 1} <ArrowRight className="w-5 h-5" /></button>}
            <button type="button" onClick={voltar} className="w-full min-h-[52px] rounded-2xl border border-[#C29B52] font-montserrat font-bold text-sm">Voltar para a trilha</button>
        </div>
    );

    return (
        <div className="max-w-xl mx-auto pb-28">
            <header className="relative h-52 overflow-hidden rounded-b-[32px] border-b-2 border-[#C29B52]">
                <img src={capa(s.capa)} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <Cabecalho voltar={voltar} rotulo="Trilha" />
                <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                    <small className="font-montserrat text-[11px] font-bold uppercase tracking-widest text-[#F6E3B0]">Dia {d.n} de 30</small>
                    <h1 className="font-cinzel font-extrabold text-2xl leading-tight">{d.tema}</h1>
                </div>
            </header>

            <nav className="px-4 pt-3" aria-label="Etapas do dia">
                <div className="flex gap-1.5">
                    {PASSOS.map((nome, i) => (
                        <button key={nome} type="button" disabled={!admin && i > passo} onClick={() => setPasso(i)} aria-label={nome} aria-current={i === passo} className="flex-1 h-12 flex items-center">
                            <span className={`block w-full h-2.5 rounded-full ${i <= passo ? 'bg-gradient-to-r from-[#C29B52] to-[#EBD49A]' : 'bg-black/10 dark:bg-white/15'}`} />
                        </button>
                    ))}
                </div>
                <p className="text-center font-montserrat text-xs font-bold text-[#8a6a2a] dark:text-[#C29B52]">{passo + 1} de {PASSOS.length} · {PASSOS[passo]}</p>
            </nav>

            <main key={passo} className="disc-entra px-4 pt-3 space-y-4">
                {passo === 0 && <>
                    <button type="button" onClick={() => setFolha(d.leia)} className="w-full min-h-[64px] rounded-3xl p-4 flex items-center gap-3 text-left bg-[#7F170F] text-white border border-[#C29B52] shadow-lg">
                        <BookOpen className="w-7 h-7 shrink-0 text-[#F6E3B0]" />
                        <span className="flex-1"><small className="block font-montserrat text-[11px] font-bold uppercase tracking-widest text-[#F6E3B0]">Primeiro, leia na Bíblia</small><strong className="font-cinzel text-lg">{d.leia}</strong></span>
                        <ChevronRight className="w-6 h-6 shrink-0" />
                    </button>
                    <article className={cartao}>
                        <Titulo icone={<BookOpen className="w-5 h-5" />}>Aula</Titulo>
                        {d.aula.map((t, i) => <p key={i} className="font-cormorant text-xl leading-relaxed text-justify hyphens-auto indent-5 mb-3" lang="pt-BR"><ComRefs texto={t} abrir={setFolha} /></p>)}
                    </article>
                </>}

                {passo === 1 && d.versos.map(v => (
                    <article key={v.ref} className={cartao}>
                        <button type="button" onClick={() => setFolha(v.ref)} className="min-h-[48px] mb-2 px-4 rounded-full bg-[#7F170F] text-[#F6E3B0] border border-[#C29B52] font-cinzel font-bold flex items-center gap-2"><BookOpen className="w-4 h-4" /> {v.ref}</button>
                        <p className="font-cormorant text-xl leading-relaxed text-justify hyphens-auto" lang="pt-BR"><ComRefs texto={v.texto} abrir={setFolha} /></p>
                    </article>
                ))}

                {passo === 2 && (
                    <div className={cartao}>
                        <Titulo icone={<Brain className="w-5 h-5" />}>Guarde no coração</Titulo>
                        <p className="font-cinzel font-bold text-center mb-3">{d.memorize}</p>
                        {!escondido ? <>
                            <div className="rounded-2xl border-2 border-[#C29B52] bg-[#FFF6DC] dark:bg-[#2a2014] p-4 mb-3"><Versos r={decorar} /></div>
                            <button type="button" disabled={!decorar.versos} onClick={() => { setEscondido(true); setNota(null); }} className={botaoOuro}><PenLine className="w-5 h-5" /> Já li, quero escrever</button>
                        </> : <>
                            <label className="block font-montserrat text-sm font-bold mb-1" htmlFor="disc-verso">Escreva o versículo de memória</label>
                            <textarea id="disc-verso" rows={6} value={digitado} onChange={e => { setDigitado(e.target.value); setNota(null); }} autoCorrect="off" spellCheck={false} className="w-full rounded-2xl border-2 border-[#C29B52]/60 bg-white dark:bg-[#120d0a] p-3 font-cormorant text-xl mb-3" />
                            {nota !== null && (
                                <p role="status" className={`rounded-2xl p-3 mb-3 font-montserrat text-sm font-bold ${decorou ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200' : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'}`}>
                                    {decorou ? `Muito bem! Você acertou ${nota}%.` : `Você acertou ${nota}%. Para passar precisa de 80% ou mais. Olhe de novo e tente outra vez.`}
                                    {!decorou && admin && ' (Como administrador, o senhor pode seguir.)'}
                                </p>
                            )}
                            <button type="button" disabled={!digitado.trim()} onClick={conferirVerso} className={botaoOuro}><Check className="w-5 h-5" /> Conferir</button>
                            <button type="button" onClick={() => setEscondido(false)} className="w-full min-h-[48px] mt-2 font-montserrat text-sm font-bold flex items-center justify-center gap-2"><Eye className="w-4 h-4" /> Ver o versículo de novo</button>
                        </>}
                    </div>
                )}

                {passo === 3 && (
                    <div className={cartao}>
                        <Titulo icone={<HelpCircle className="w-5 h-5" />}>Escolha a resposta</Titulo>
                        <p className="font-cormorant font-bold text-xl mb-3">{d.pergunta}</p>
                        <div className="space-y-2.5">
                            {d.opcoes.map((o, i) => {
                                const esta = marcada === i, certa = i === d.certa;
                                return (
                                    <button key={i} type="button" onClick={() => setMarcada(i)} className={`w-full min-h-[56px] rounded-2xl border-2 p-3 text-left flex items-center gap-3 font-cormorant text-lg leading-tight ${esta ? (certa ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950' : 'border-red-600 bg-red-50 dark:bg-red-950') : 'border-[#C29B52]/50'}`}>
                                        <span className="w-8 h-8 shrink-0 rounded-full border border-[#C29B52] flex items-center justify-center font-montserrat font-bold text-sm">{esta ? (certa ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />) : 'abc'[i]}</span>
                                        {o}
                                    </button>
                                );
                            })}
                        </div>
                        {marcada !== null && <p role="status" className="mt-3 font-montserrat text-sm font-bold text-center">{marcada === d.certa ? 'Isso mesmo! 🙌' : 'Quase! Tente outra opção.'}</p>}
                    </div>
                )}

                {passo === 4 && (
                    <div className={cartao}>
                        <Titulo icone={<PenLine className="w-5 h-5" />}>Pense e responda</Titulo>
                        <p className="font-cormorant font-bold text-xl mb-3">{d.pense}</p>
                        <textarea rows={7} value={texto} onChange={e => setTexto(e.target.value)} onBlur={() => salvar(texto.trim())} aria-label="Sua resposta" placeholder="Escreva com as suas palavras…" className="w-full rounded-2xl border-2 border-[#C29B52]/60 bg-white dark:bg-[#120d0a] p-3 font-cormorant text-xl" />
                        <p className="mt-2 flex items-center gap-2 font-montserrat text-xs opacity-70"><Lock className="w-4 h-4 shrink-0" /> {enviando ? 'Sua resposta fica salva na sua conta e o professor pode ler.' : 'Sua resposta fica salva na sua conta, só para você.'}</p>
                    </div>
                )}

                {passo === 5 && <>
                    <div className="rounded-3xl p-5 bg-gradient-to-br from-[#2b1a10] to-[#7F170F] text-white border border-[#C29B52] shadow-lg">
                        <small className="flex items-center gap-2 font-montserrat text-[11px] font-bold uppercase tracking-widest text-[#F6E3B0]"><MessageCircle className="w-4 h-4" /> Ouvi dizer…</small>
                        <p className="mt-2 font-cormorant italic text-2xl leading-snug">“{d.ouvi.frase}”</p>
                    </div>
                    <div className={cartao}>
                        <Titulo icone={<Sparkles className="w-5 h-5" />}>E a Bíblia?</Titulo>
                        <p className="font-cormorant text-xl leading-relaxed text-justify hyphens-auto" lang="pt-BR"><ComRefs texto={d.ouvi.resposta} abrir={setFolha} /></p>
                    </div>
                </>}

                <button type="button" disabled={!podeSeguir} onClick={avancar} className={botaoOuro}>
                    {passo === PASSOS.length - 1 ? <><CheckCircle2 className="w-5 h-5" /> Concluir o dia</> : <>Continuar <ArrowRight className="w-5 h-5" /></>}
                </button>
                {passo > 0 && <button type="button" onClick={() => setPasso(passo - 1)} className="w-full min-h-[48px] font-montserrat text-sm font-bold">Voltar uma etapa</button>}
            </main>

            {folha && <Folha refe={folha} fechar={() => setFolha(null)} />}
        </div>
    );
};

export default function DiscipuladoView({ onBack, onAbrirDia, dia, admin, email }: Props) {
    const conta = useConta(email);
    const { p, gravar } = conta;
    const atual = useMemo(() => DIAS.find(d => d.n === dia), [dia]);
    const liberado = atual && (admin || (atual.n <= LIBERADO_ATE && (p.feitos.includes(atual.n) || atual.n === DIAS.find(d => !p.feitos.includes(d.n))?.n)));
    const voltarTrilha = () => window.history.back();

    return (
        <div className="text-[#2b1a10] dark:text-[#f1e6d2]">
            <style>{`
                @keyframes discEntra{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
                @keyframes discPop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
                .disc-entra{animation:discEntra .3s ease-out both}.disc-pop{animation:discPop .6s ease-out both}
                .perf-mode .disc-entra,.perf-mode .disc-pop{animation:none}
                @media (prefers-reduced-motion:reduce){.disc-entra,.disc-pop{animation:none}}
            `}</style>
            {!conta.pronto ? <Entrada conta={conta} voltar={onBack} />
            : atual && liberado
                ? <TelaDia
                    key={atual.n}
                    d={atual}
                    admin={admin}
                    resposta={p.respostas[atual.n] || ''}
                    enviando={conta.enviar}
                    voltar={voltarTrilha}
                    abrirDia={onAbrirDia}
                    salvar={t => gravar(a => ({ ...a, respostas: { ...a.respostas, [atual.n]: t } }))}
                    concluir={() => gravar(a => a.feitos.includes(atual.n) ? a : { ...a, feitos: [...a.feitos, atual.n] })}
                />
                : dia === CADERNO
                    ? <Caderno p={p} conta={conta} voltar={voltarTrilha} abrir={onAbrirDia} />
                    : <Trilha p={p} admin={admin} onBack={onBack} abrir={onAbrirDia} caderno={() => onAbrirDia(CADERNO)} />}
        </div>
    );
}
