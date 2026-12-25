import React, { useState } from 'react';
import { ChevronLeft, BookOpen, Share2, Flame, Lightbulb, Check, X } from 'lucide-react';
import { Misterio } from './Misterio';
import { arteDaCena } from '../devotional/cenas';
import { hojeStr, personagemDoDia, lerPartida, gravarPartida, sequencia, sugestoes, Partida } from './jogo';

interface Props { onBack: () => void; onNavigate: (v: string, params?: any) => void; userId?: string; }

const OURO = 'bg-gradient-to-br from-[#EBD49A] to-[#C29B52] text-[#2A1204]';

// "João 3" / "Mateus 1:18-25" -> livro, capítulo e versículo inicial para abrir no leitor
const lugar = (ref: string) => {
    const m = ref.match(/^((?:\d )?[^\d]+?) (\d+)(?::(\d+))?/);
    return m ? { book: m[1], chapter: Number(m[2]), verse: m[3] ? Number(m[3]) : undefined } : null;
};

const QuemSouView: React.FC<Props> = ({ onBack, onNavigate, userId = '' }) => {
    const [dia] = useState(() => hojeStr());
    const alvo = personagemDoDia(dia);
    const [partida, setPartida] = useState<Partida>(() => lerPartida(userId, dia));
    const [texto, setTexto] = useState('');
    const acertou = partida.fim === 'acertou';

    const mudar = (nova: Partida) => { setPartida(nova); gravarPartida(userId, dia, nova); setTexto(''); };
    const responder = (nome: string) => {
        const palpites = [...partida.palpites, nome];
        if (nome === alvo.nome) mudar({ ...partida, palpites, fim: 'acertou' });
        else if (partida.pistas >= 5) mudar({ ...partida, palpites, fim: 'errou' });
        else mudar({ pistas: partida.pistas + 1, palpites, fim: null });
    };
    const outraPista = () => mudar(partida.pistas >= 5 ? { ...partida, fim: 'errou' } : { ...partida, pistas: partida.pistas + 1 });

    const compartilhar = async () => {
        const [, m, d] = dia.split('-');
        const resultado = acertou ? `Descobri com ${partida.pistas} ${partida.pistas === 1 ? 'pista' : 'pistas'}! ${'🟨'.repeat(partida.pistas)}${'⬛'.repeat(5 - partida.pistas)}` : 'Hoje não consegui. E você?';
        const msg = `❓ Quem sou eu? — ${d}/${m}\n${resultado}\nTente na Bíblia ADMA: ${window.location.origin}`;
        try { if (navigator.share) { await navigator.share({ text: msg }); return; } } catch { return; }
        window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
    };

    const abrirTexto = () => { const l = lugar(alvo.ref); if (l) onNavigate('reader', l); };
    const lista = sugestoes(texto, partida.palpites);
    const dias = sequencia(userId, dia);

    return (
        <div className="min-h-screen bg-background dark:bg-[#121111] pb-10">
            <header className="sticky top-0 z-20 rounded-b-3xl px-3 pt-3 pb-3 flex items-center gap-2 text-white" style={{ background: 'linear-gradient(160deg,#7F170F,#4A0C07)' }}>
                <button onClick={onBack} aria-label="Voltar" className="w-12 h-12 flex items-center justify-center rounded-full active:bg-white/10"><ChevronLeft className="w-7 h-7" /></button>
                <h1 className="font-cinzel font-bold text-xl text-[#EBD49A] flex-1">Quem sou eu?</h1>
                {dias > 0 && <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-[#EBD49A]"><Flame className="w-4 h-4" />{dias} {dias === 1 ? 'dia' : 'dias'}</span>}
            </header>

            <main className="max-w-xl mx-auto px-4 pt-4 space-y-3">
                <p className="text-center text-sm font-bold text-gray-600 dark:text-[#B4B0AE]">Nível de hoje: <span className="text-[#8C7037] dark:text-[#D9B66C]">{{ facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' }[alvo.nivel]}</span></p>
                <div className="relative overflow-hidden rounded-3xl border border-[#C5A059]/50 h-48 flex items-center justify-center" style={{ background: 'radial-gradient(circle at 50% 40%,#6B4BA8 0,#2E1C55 45%,#120A26 90%)' }}>
                    {partida.fim ? (
                        <>
                            <img src={arteDaCena(alvo.cena)} alt="" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                            <div className="absolute bottom-3 left-4 right-4">
                                <p className="text-[11px] uppercase tracking-[0.25em] text-[#EBD49A] font-bold">{acertou ? 'Você descobriu!' : 'A resposta de hoje era'}</p>
                                <h2 className="font-cinzel font-bold text-2xl text-white">{alvo.nome}</h2>
                            </div>
                        </>
                    ) : <Misterio semFundo className="h-48 w-48" />}
                </div>

                <ol className="space-y-2">
                    {alvo.pistas.slice(0, partida.fim ? 5 : partida.pistas).map((pista, i) => (
                        <li key={i} className="flex gap-3 rounded-2xl border border-gray-200 dark:border-[#33302F] bg-white dark:bg-[#1F1C1B] p-3 animate-in fade-in slide-in-from-bottom-2">
                            <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ${OURO}`}>{i + 1}</span>
                            <span className="font-cormorant text-xl leading-snug text-gray-900 dark:text-[#F1EBDD]">{pista}</span>
                        </li>
                    ))}
                </ol>

                {partida.palpites.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {partida.palpites.map(n => (
                            <span key={n} className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${n === alvo.nome ? 'bg-green-700 text-white' : 'bg-gray-200 text-gray-600 dark:bg-[#2A2625] dark:text-[#B4B0AE]'}`}>
                                {n === alvo.nome ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}{n}
                            </span>
                        ))}
                    </div>
                )}

                {!partida.fim ? (
                    <div className="space-y-2">
                        <label className="block font-bold text-sm text-gray-700 dark:text-[#D8D3D1]" htmlFor="qs-nome">Seu palpite (toque no nome)</label>
                        <input id="qs-nome" value={texto} onChange={e => setTexto(e.target.value)} autoComplete="off" placeholder="Comece a escrever o nome..."
                            className="w-full min-h-[56px] rounded-2xl border-2 border-[#C5A059]/60 bg-white dark:bg-[#1F1C1B] px-4 text-lg text-gray-900 dark:text-white outline-none focus:border-[#C5A059]" />
                        {lista.map(n => (
                            <button key={n} type="button" onClick={() => responder(n)} className="w-full min-h-[52px] rounded-2xl bg-white dark:bg-[#1F1C1B] border border-gray-200 dark:border-[#33302F] px-4 text-left text-lg font-bold text-gray-900 dark:text-white active:scale-[.98] transition-transform">{n}</button>
                        ))}
                        {texto.trim().length >= 2 && lista.length === 0 && <p className="text-sm text-gray-500 dark:text-[#B4B0AE]">Nenhum nome com essas letras.</p>}
                        <button type="button" onClick={outraPista} className="w-full min-h-[52px] rounded-2xl border border-[#C5A059]/60 flex items-center justify-center gap-2 font-bold text-[#8a6d2f] dark:text-[#D9B66C]">
                            <Lightbulb className="w-5 h-5" />{partida.pistas >= 5 ? 'Ver a resposta' : `Não sei, mostrar outra pista (${partida.pistas} de 5)`}
                        </button>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="rounded-2xl border border-[#C5A059]/40 bg-white dark:bg-[#1F1C1B] p-4">
                            <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#A8842F] dark:text-[#D9B66C]">Você sabia?</p>
                            <p className="font-cormorant text-xl leading-snug text-gray-900 dark:text-[#F1EBDD] mt-1">{alvo.saiba}</p>
                        </div>
                        <button type="button" onClick={abrirTexto} className={`w-full min-h-[56px] rounded-2xl flex items-center justify-center gap-2 font-bold ${OURO}`}><BookOpen className="w-5 h-5" />Ler na Bíblia: {alvo.ref}</button>
                        <button type="button" onClick={compartilhar} className="w-full min-h-[52px] rounded-2xl border border-[#C5A059]/60 flex items-center justify-center gap-2 font-bold text-[#8a6d2f] dark:text-[#D9B66C]"><Share2 className="w-5 h-5" />Desafiar no grupo (sem revelar)</button>
                        <p className="text-center text-sm text-gray-500 dark:text-[#B4B0AE]">Amanhã tem um novo personagem.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default QuemSouView;
