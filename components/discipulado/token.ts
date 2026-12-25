// No login o PIN já foi digitado: aproveita para ligar o discipulado, sem tela a mais
export function ligarDiscipulado(email: string, senha: string) {
    fetch('/api/discipulado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ acao: 'entrar', email, senha }) })
        .then(r => r.ok ? r.json() : null)
        .then(j => { if (j?.token) localStorage.setItem(`adma_disc_token_${email}`, j.token); })
        .catch(() => { /* o discipulado tenta de novo ao abrir */ });
}
