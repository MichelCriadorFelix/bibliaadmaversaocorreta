import React, { useState, useEffect } from 'react';
import { X, ChevronLeft } from 'lucide-react';
import { BIBLE_BOOKS, generateChapterKey } from '../../constants';

// --- CATEGORIZAÇÃO DIDÁTICA DA BÍBLIA ---
const BIBLE_CATEGORIES = [
    {
        id: 'ot_law',
        name: 'Pentateuco (Lei)',
        color: 'text-blue-600 dark:text-blue-400',
        books: ['Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio']
    },
    {
        id: 'ot_history',
        name: 'Históricos (AT)',
        color: 'text-green-600 dark:text-green-400',
        books: ['Josué', 'Juízes', 'Rute', '1 Samuel', '2 Samuel', '1 Reis', '2 Reis', '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias', 'Ester']
    },
    {
        id: 'ot_poetry',
        name: 'Poéticos & Sabedoria',
        color: 'text-purple-600 dark:text-purple-400',
        books: ['Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cantares']
    },
    {
        id: 'ot_prophets',
        name: 'Profetas',
        color: 'text-orange-600 dark:text-orange-400',
        books: ['Isaías', 'Jeremias', 'Lamentações', 'Ezequiel', 'Daniel', 'Oséias', 'Joel', 'Amós', 'Obadias', 'Jonas', 'Miquéias', 'Naum', 'Habacuque', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias']
    },
    {
        id: 'nt_gospels',
        name: 'Evangelhos & Atos',
        color: 'text-red-600 dark:text-red-400',
        books: ['Mateus', 'Marcos', 'Lucas', 'João', 'Atos']
    },
    {
        id: 'nt_paul',
        name: 'Cartas de Paulo',
        color: 'text-indigo-600 dark:text-indigo-400',
        books: ['Romanos', '1 Coríntios', '2 Coríntios', 'Gálatas', 'Efésios', 'Filipenses', 'Colossenses', '1 Tessalonicenses', '2 Tessalonicenses', '1 Timóteo', '2 Timóteo', 'Tito', 'Filemom']
    },
    {
        id: 'nt_general',
        name: 'Cartas Gerais & Revelação',
        color: 'text-teal-600 dark:text-teal-400',
        books: ['Hebreus', 'Tiago', '1 Pedro', '2 Pedro', '1 João', '2 João', '3 João', 'Judas', 'Apocalipse']
    }
];

// Cor do "couro" de cada grupo de livros
const COURO: Record<string, [string, string]> = {
    ot_law: ['#27477A', '#132444'], ot_history: ['#2C5B3E', '#14301F'], ot_poetry: ['#7A5A1E', '#43300D'], ot_prophets: ['#7C3E1B', '#45200C'],
    nt_gospels: ['#8A1F16', '#4A0C07'], nt_paul: ['#50306F', '#2A1740'], nt_general: ['#1D5A62', '#0C3036'],
};
const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '');
const OURO = 'linear-gradient(135deg,#EBD49A,#C29B52)';

export const PremiumNavigator = ({ isOpen, onClose, currentBook, onSelect, userProgress, startBook }: any) => {
    const [testament, setTestament] = useState<'old' | 'new'>('old');
    const [chosen, setChosen] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (isOpen) {
            setTestament(BIBLE_BOOKS.find(b => b.name === currentBook)?.testament === 'new' ? 'new' : 'old');
            setChosen(startBook || null);
            setSearchTerm('');
        }
    }, [isOpen, currentBook, startBook]);

    if (!isOpen) return null;

    const q = semAcento(searchTerm);
    // Com busca, procura na Bíblia toda; sem busca, mostra o testamento escolhido
    const groups = BIBLE_CATEGORIES
        .filter(cat => q || (cat.id.startsWith('ot_') ? 'old' : 'new') === testament)
        .map(cat => ({ ...cat, books: cat.books.filter(b => !q || semAcento(b).includes(q)) }))
        .filter(cat => cat.books.length > 0);
    const data = BIBLE_BOOKS.find(b => b.name === chosen);

    return (
        <div role="dialog" aria-label="Escolher livro e capítulo" className="fixed inset-0 z-50 flex flex-col bg-[#FDFBF7] dark:bg-[#121111]">
            <div className="shrink-0 rounded-b-3xl text-white px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3" style={{ background: 'linear-gradient(180deg,#7F170F,#4A0C07)' }}>
                <div className="flex items-center gap-2 max-w-xl mx-auto">
                    <strong className="flex-1 font-cinzel font-extrabold text-xl text-[#EBD49A]">{chosen || 'Escolha o livro'}</strong>
                    <button type="button" onClick={onClose} aria-label="Fechar" className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10"><X className="w-6 h-6" /></button>
                </div>
                {!chosen && (
                    <div className="max-w-xl mx-auto">
                        <input aria-label="Buscar livro" placeholder="Buscar livro pelo nome" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full h-12 mt-2 rounded-full px-5 bg-[#3A0B07] border border-[#9C4A41] text-white placeholder-white/60 text-[15px] font-semibold" />
                        <div className="flex gap-2 mt-2">
                            {([['old', 'Antigo Testamento'], ['new', 'Novo Testamento']] as const).map(([id, nome]) => (
                                <button key={id} type="button" aria-pressed={testament === id} onClick={() => { setTestament(id); setSearchTerm(''); }} className="flex-1 h-[52px] rounded-full border border-[#D9B66C] font-bold text-sm" style={testament === id && !q ? { background: OURO, color: '#2A1204' } : undefined}>{nome}</button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div key={chosen || 'livros'} className="flex-1 overflow-y-auto px-4 pb-10">
                <div className="max-w-xl mx-auto">
                    {!chosen ? (
                        <>
                            {groups.map(cat => (
                                <section key={cat.id}>
                                    <h3 className={`font-cinzel font-bold text-sm mt-5 mb-2.5 ${cat.color}`}>{cat.name}</h3>
                                    <div className="grid grid-cols-3 gap-x-2.5 gap-y-3">
                                        {cat.books.map(name => (
                                            <button key={name} type="button" onClick={() => setChosen(name)} aria-label={name} className="relative h-[104px] rounded-r-xl rounded-l-[5px] overflow-hidden text-left shadow-lg active:scale-95 transition-transform" style={{ background: `linear-gradient(150deg,${COURO[cat.id][0]},${COURO[cat.id][1]})`, outline: name === currentBook ? '3px solid #D9B66C' : 'none' }}>
                                                <span className="absolute left-0 inset-y-0 w-[11px]" style={{ background: 'linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.15) 65%,rgba(255,255,255,.12))' }} />
                                                <span className="absolute left-4 right-1.5 inset-y-1.5 border border-[#C9A45C] rounded-r-lg rounded-l-[3px]" />
                                                <span className="absolute left-4 right-1.5 top-4 font-cinzel font-extrabold text-2xl text-[#F1DCA4]" style={{ paddingLeft: 4 }}>{BIBLE_BOOKS.find(b => b.name === name)?.abbrev.replace(/^(\d?)(.)/, (_, n, l) => n + l.toUpperCase())}</span>
                                                <span className="absolute left-[19px] right-2 bottom-3 text-[11px] leading-tight font-semibold text-[#FBF3E2] break-words">{name}</span>
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            ))}
                            {groups.length === 0 && <p className="text-center py-10 text-gray-500">Livro não encontrado</p>}
                        </>
                    ) : (
                        <>
                            <button type="button" onClick={() => setChosen(null)} className="w-full h-[52px] mt-4 rounded-full border border-[#D9B66C] bg-white dark:bg-[#1F1C1B] font-bold text-[15px] text-[#7F170F] dark:text-[#EBD49A] flex items-center justify-center gap-1"><ChevronLeft className="w-5 h-5" /> Voltar aos livros</button>
                            <p className="text-center my-3 font-semibold text-[15px] text-gray-800 dark:text-white">Toque no capítulo</p>
                            <div className="grid grid-cols-4 gap-2.5">
                                {Array.from({ length: data?.chapters || 0 }, (_, i) => i + 1).map(chap => {
                                    const isRead = userProgress?.chapters_read?.includes(generateChapterKey(chosen, chap));
                                    return (
                                        <button key={chap} type="button" onClick={() => { onSelect(chosen, chap); onClose(); }} className={`h-[60px] rounded-[18px] border font-cinzel font-extrabold text-xl active:scale-95 transition-transform ${isRead ? 'bg-[#2C6A3D] border-[#3E8A53] text-white' : 'bg-white dark:bg-[#1F1C1B] border-gray-200 dark:border-[#33302F] text-gray-800 dark:text-[#F5F1EC]'}`}>{chap}</button>
                                    );
                                })}
                            </div>
                            <p className="text-center mt-4 text-xs text-gray-500">Em verde: capítulos que você já leu.</p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
