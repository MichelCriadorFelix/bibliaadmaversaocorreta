// Último dia liberado para a igreja (o admin vê os 30). Aumentar conforme o presbítero for revisando.
export const LIBERADO_ATE = 11;

// No login o PIN já foi digitado: aproveita para ligar o discipulado, sem tela a mais
export function ligarDiscipulado(email: string, senha: string) {
    fetch('/api/discipulado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ acao: 'entrar', email, senha }) })
        .then(r => r.ok ? r.json() : null)
        .then(j => { if (j?.token) localStorage.setItem(`adma_disc_token_${email}`, j.token); })
        .catch(() => { /* o discipulado tenta de novo ao abrir */ });
}

// Dias concluídos vistos nesta sessão: vale mesmo se o aparelho não conseguir gravar
export const feitosNaSessao: Record<string, number[]> = {};

// Dias concluídos salvos no servidor (só leitura); null se não der para consultar
export async function feitosNoServidor(email: string): Promise<number[] | null> {
    try {
        const token = localStorage.getItem(`adma_disc_token_${email}`);
        if (!token) return null;
        const r = await fetch('/api/discipulado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ acao: 'ler', token }) });
        const feitos = r.ok ? (await r.json())?.dados?.feitos : null;
        return Array.isArray(feitos) ? feitos : null;
    } catch { return null; }
}
