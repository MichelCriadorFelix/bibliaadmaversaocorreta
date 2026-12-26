import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { carregarMotor, desenhoFigura, CORPO, INICIAL, validar } from './v2/desenho';

const CHAVE = 'adma_convite_avatar';
const MAXIMO = 3;

const PASSOS = [
    ['Escolha uma parte', 'Rosto, cabelo, roupa e outras. Ou toque em "Modelos prontos".'],
    ['Toque no que gostar', 'O boneco muda na hora. "Voltar ao menu" leva às outras partes.'],
    ['Salve', 'Toque em "Salvar", no alto da tela. Pronto!'],
];

// Convite para criar o avatar: só para quem ainda não tem, no máximo 1 vez por dia e 3 vezes
export default function ConviteAvatar({ onCriar }: { onCriar: () => void }) {
    const [aberto, setAberto] = useState(false);
    const [imagens, setImagens] = useState<string[]>([]);

    useEffect(() => {
        if (!aberto) return;
        carregarMotor().then(AV => setImagens([['profeta', 'm'], ['rei', 'f']].map(([k, sexo]) =>
            desenhoFigura(validar({ ...INICIAL, sexo, ...AV.prontos.personagem(k, sexo) }), CORPO)))).catch(() => { });
    }, [aberto]);

    useEffect(() => {
        const t = setTimeout(() => {
            try {
                const hoje = new Date().toLocaleDateString('pt-BR');
                const v = JSON.parse(localStorage.getItem(CHAVE) || '{}');
                if (v.dia === hoje || (v.vezes || 0) >= MAXIMO) return;
                localStorage.setItem(CHAVE, JSON.stringify({ dia: hoje, vezes: (v.vezes || 0) + 1 }));
                setAberto(true);
            } catch { /* sem armazenamento, não mostra para não repetir sem parar */ }
        }, 1500);
        return () => clearTimeout(t);
    }, []);

    if (!aberto) return null;
    const fechar = () => setAberto(false);

    return (
        <div role="dialog" aria-label="Criar meu avatar" className="fixed inset-0 z-50 flex items-end justify-center">
            <div className="absolute inset-0 bg-black/70" onClick={fechar} />
            <div className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-[28px] border-t-2 border-[#B8902F] bg-[#FDFBF7] dark:bg-[#1A1716] px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
                <button onClick={fechar} aria-label="Fechar" className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-full text-gray-500 dark:text-[#B9B2AC]"><X /></button>
                <div className="flex justify-center gap-3 h-32">
                    {imagens.map((src, i) => <img key={i} src={src} alt="" className="h-32 w-auto" />)}
                </div>
                <h2 className="font-cinzel font-extrabold text-[22px] text-center text-[#7F170F] dark:text-[#EBD49A] mt-1">Crie o seu avatar</h2>
                <p className="text-center text-sm text-gray-600 dark:text-[#C9BFB8]">Seu personagem bíblico aparece no ranking.</p>
                <p className="mt-2 text-center text-[15px] font-bold text-gray-900 dark:text-white">É fácil! É só tocar no que você gostar.</p>
                <ol className="mt-3 space-y-2">
                    {PASSOS.map(([titulo, texto], i) => (
                        <li key={titulo} className="flex gap-3 items-start rounded-2xl border border-gray-200 dark:border-[#33302F] bg-white dark:bg-[#1F1C1B] px-3 py-2.5">
                            <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-cinzel font-extrabold" style={{ background: 'linear-gradient(135deg,#EBD49A,#C29B52)', color: '#2A1204' }}>{i + 1}</span>
                            <span>
                                <strong className="block text-[15px] text-gray-900 dark:text-white">{titulo}</strong>
                                <span className="block text-[13px] leading-snug text-gray-600 dark:text-[#B9B2AC]">{texto}</span>
                            </span>
                        </li>
                    ))}
                </ol>
                <button onClick={() => { fechar(); onCriar(); }} className="mt-3 w-full h-[52px] rounded-full font-bold text-base text-white" style={{ background: 'linear-gradient(180deg,#8B1A10,#5A0F08)' }}>Criar meu avatar</button>
                <button onClick={fechar} className="mt-2 w-full h-12 rounded-full border border-gray-300 dark:border-[#33302F] font-bold text-gray-700 dark:text-[#E5DED6]">Agora não</button>
            </div>
        </div>
    );
}
