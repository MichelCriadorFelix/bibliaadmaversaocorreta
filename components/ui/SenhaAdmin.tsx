import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { useSenhaPedida, enviarSenha, fecharSenha } from '../../services/senhaAdmin';

// Só aparece para o administrador, quando o servidor pede a prova de quem ele é
export default function SenhaAdmin() {
    const aberta = useSenhaPedida();
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [indo, setIndo] = useState(false);

    useEffect(() => { if (!aberta) { setSenha(''); setErro(''); setIndo(false); } }, [aberta]);
    if (!aberta) return null;

    const confirmar = async (e: React.FormEvent) => {
        e.preventDefault();
        setIndo(true); setErro('');
        try { await enviarSenha(senha); } catch (x: any) { setErro(x.message); setIndo(false); }
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60">
            <form onSubmit={confirmar} role="dialog" aria-modal="true" aria-labelledby="senha-admin-titulo" className="w-full max-w-sm max-h-full overflow-y-auto rounded-3xl border border-[#C29B52] bg-[#FDFBF7] dark:bg-[#1b1410] p-5 shadow-2xl text-center">
                <span className="mx-auto mb-3 w-14 h-14 rounded-full bg-[#7F170F] border border-[#C29B52] flex items-center justify-center"><Lock className="w-7 h-7 text-[#F6E3B0]" /></span>
                <h2 id="senha-admin-titulo" className="font-cinzel font-extrabold text-xl text-[#7F170F] dark:text-[#EBD49A] mb-2">Confirme a sua senha</h2>
                <p className="font-cormorant text-xl leading-snug text-gray-800 dark:text-gray-200 mb-4">Para trocar ou apagar o que já existe, digite a senha que você usa para entrar. É uma vez só neste aparelho.</p>
                <input type="password" value={senha} onChange={e => setSenha(e.target.value)} autoFocus aria-label="Senha" autoComplete="current-password" placeholder="Senha" className="w-full min-h-[56px] rounded-2xl border-2 border-[#C29B52]/60 bg-white dark:bg-[#120d0a] text-gray-900 dark:text-white px-4 text-lg" />
                {erro && <p role="alert" className="mt-3 font-montserrat text-sm font-bold text-red-700 dark:text-red-300">{erro}</p>}
                <button type="submit" disabled={indo || !senha} className="mt-4 w-full min-h-[56px] rounded-2xl font-montserrat font-extrabold text-sm uppercase tracking-wide text-[#3a1a06] bg-gradient-to-b from-[#F6E3B0] to-[#C29B52] border border-[#8a6a2a] shadow-lg active:scale-[.98] disabled:opacity-40">{indo ? 'Conferindo…' : 'Confirmar'}</button>
                <button type="button" onClick={() => fecharSenha(false)} className="mt-3 w-full min-h-[48px] rounded-2xl border-2 border-[#C29B52] font-montserrat font-bold text-sm text-[#7F170F] dark:text-[#EBD49A]">Agora não</button>
            </form>
        </div>
    );
}
