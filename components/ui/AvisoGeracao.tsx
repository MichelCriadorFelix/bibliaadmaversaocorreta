import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Alvo, useTarefas, fecharAviso, pedirAbrir } from '../../services/geracao';

const nome = (a: Alvo) => a.tipo === 'lesson'
    ? `${a.modo === 'teacher' ? 'Guia do professor' : 'Aula'} de ${a.book} ${a.chapter}`
    : a.tipo === 'thematic' ? `Aula: ${a.titulo}`
    : a.tipo === 'devotional'
    ? `Devocional de ${a.date.slice(8)}/${a.date.slice(5, 7)}`
    : `${a.tipo === 'commentary' ? 'Comentário' : 'Dicionário'} de ${a.book} ${a.chapter}:${a.verse}`;

// Aviso discreto, em qualquer tela: "Pronto, toque para ver" ou o erro
export default function AvisoGeracao({ onNavigate }: { onNavigate: (v: string, p?: any) => void }) {
    const t = useTarefas().find(x => x.avisar);
    if (!t) return null;
    const erro = t.status === 'erro';

    const abrir = () => {
        fecharAviso(t.chave);
        if (t.alvo.tipo === 'devotional') onNavigate('devotional');
        else if (t.alvo.tipo === 'lesson') onNavigate('panorama', { book: t.alvo.book, chapter: t.alvo.chapter });
        else if (t.alvo.tipo === 'thematic') onNavigate('panorama');
        else onNavigate('reader', { book: t.alvo.book, chapter: t.alvo.chapter });
        pedirAbrir(t.alvo);
    };

    return (
        <div role="status" className="fixed inset-x-3 z-[80] bottom-[calc(env(safe-area-inset-bottom,0px)+5.5rem)] max-w-md mx-auto flex items-stretch rounded-2xl border border-[#C29B52] bg-[#FDFBF7] dark:bg-[#1F1C1B] shadow-xl">
            <button onClick={abrir} className="flex-1 min-w-0 min-h-[64px] flex items-center gap-3 pl-4 pr-2 py-2 text-left active:scale-[.98]">
                {erro
                    ? <AlertCircle className="w-6 h-6 shrink-0 text-[#B91C1C] dark:text-[#ff8a80]" />
                    : <CheckCircle2 className="w-6 h-6 shrink-0 text-[#15803D] dark:text-[#6EE7A0]" />}
                <span className="min-w-0">
                    <span className="block font-montserrat font-extrabold text-sm text-[#7F170F] dark:text-[#EBD49A]">
                        {erro ? 'Não deu para gerar' : 'Pronto, toque para ver'}
                    </span>
                    <span className="block font-montserrat text-xs text-gray-700 dark:text-gray-300">
                        {nome(t.alvo)}{erro ? '. Toque para tentar de novo.' : ''}
                    </span>
                </span>
            </button>
            <button aria-label="Fechar aviso" onClick={() => fecharAviso(t.chave)} className="w-12 shrink-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <X className="w-5 h-5" />
            </button>
        </div>
    );
}
