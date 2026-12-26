// O servidor só deixa trocar ou apagar conteúdo com o token do administrador (criado com senha).
// Quando ele recusa, a caixinha de senha abre uma vez; o token fica guardado no aparelho.
import { useSyncExternalStore } from 'react';

export const ADMIN_ID = '1765631348196'; // mesmo cadastro de api/discipulado.js

export const emailDoAparelho = (): string => {
    try { return JSON.parse(localStorage.getItem('adma_user') || 'null')?.user_email || ''; } catch { return ''; }
};
// Mesmo token do discipulado: o criado com senha vale para os dois
export const tokenDoAparelho = (): string => {
    try { return localStorage.getItem(`adma_disc_token_${emailDoAparelho()}`) || ''; } catch { return ''; }
};

let pedido: Promise<boolean> | null = null;
let responder: ((ok: boolean) => void) | null = null;
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach(f => f());

// Várias recusas ao mesmo tempo abrem uma caixa só
export const pedirSenha = (): Promise<boolean> => {
    if (!pedido) {
        pedido = new Promise(resolve => { responder = resolve; });
        avisar();
    }
    return pedido;
};

export const fecharSenha = (ok = false) => {
    responder?.(ok);
    pedido = null;
    responder = null;
    avisar();
};

export const useSenhaPedida = () => useSyncExternalStore(
    f => { ouvintes.add(f); return () => { ouvintes.delete(f); }; },
    () => !!pedido
);

export const enviarSenha = async (senha: string): Promise<void> => {
    const email = emailDoAparelho();
    const r = await fetch('/api/discipulado', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ acao: 'entrar', email, senha })
    }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (!r?.ok || !j?.token) throw new Error(j?.erro || 'Sem conexão. Tente de novo.');
    localStorage.setItem(`adma_disc_token_${email}`, j.token);
    fecharSenha(true);
};
