// Discipulado: progresso e respostas guardados na conta, privados.
// A tabela adma_disc só é acessível pelo servidor (chave de serviço). Não passa pelo /api/storage.
import { createClient } from '@supabase/supabase-js';
import { randomBytes, scryptSync, createHash, timingSafeEqual } from 'node:crypto';

const ADMIN_ID = '1765631348196'; // cadastro do presbítero Michel
const sha = (t) => createHash('sha256').update(String(t)).digest('hex');
const igual = (a, b) => timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
const gerarHash = (senha, sal = randomBytes(16).toString('hex')) => `${sal}:${scryptSync(senha, sal, 32).toString('hex')}`;
const confere = (senha, hash) => igual(gerarHash(senha, hash.split(':')[0]), hash);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

const limpar = (d) => ({
  feitos: [...new Set((Array.isArray(d?.feitos) ? d.feitos : []).filter((n) => Number.isInteger(n) && n >= 1 && n <= 30))],
  respostas: Object.fromEntries(Object.entries(d?.respostas || {})
    .filter(([n, t]) => +n >= 1 && +n <= 30 && typeof t === 'string')
    .map(([n, t]) => [n, t.slice(0, 4000)])),
});

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (req.method === 'GET') return res.status(200).json({ servico: !!(url && chave) });
  if (!url || !chave) return res.status(503).json({ erro: 'O servidor ainda não está configurado.' });
  try {
    const db = createClient(url, chave);
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const tab = () => db.from('adma_disc');
    const ok = (r) => { if (r.error) throw r.error; return r.data; };
    const linha = async (id) => ok(await tab().select('*').eq('user_id', id).maybeSingle());
    const gravar = async (id, campos) => ok(await tab().upsert({ user_id: id, ...campos, updated_at: new Date().toISOString() }));
    const publico = (l) => ({ dados: l?.dados || { feitos: [], respostas: {} }, batizado: l?.batizado ?? null, turma: !!l?.turma, enviar: !!l?.enviar });
    const conta = async (email) => {
      const limpo = String(email || '').trim().toLowerCase();
      if (!limpo || /[%*\\]/.test(limpo)) return null;
      const rows = ok(await db.from('adma_content').select('id, data').eq('collection', 'reading_progress')
        .ilike('data->>user_email', limpo.replace(/_/g, '\\_'))) || [];
      rows.sort((a, c) => (c.data?.chapters_read?.length || 0) - (a.data?.chapters_read?.length || 0));
      return rows[0] || null;
    };

    // ───── aluno ─────
    if (b.acao === 'situacao' || b.acao === 'entrar') {
      const c = await conta(b.email);
      if (!c) return res.status(404).json({ erro: 'Não achei o seu cadastro.' });
      const l = await linha(c.id);
      const temSenha = !!(l?.senha_hash || c.data?.password_pin);
      if (b.acao === 'situacao') return res.status(200).json({ temSenha });
      const senha = String(b.senha || '');
      const tokens = l?.tokens || [];
      const usado = tokens.length || l?.dados?.feitos?.length || Object.keys(l?.dados?.respostas || {}).length;
      // celular já logado e discipulado ainda não começado: entra direto
      if (!senha) {
        if (usado) return res.status(401).json({ erro: 'Confirme a sua senha.' });
        const novo = randomBytes(32).toString('hex');
        await gravar(c.id, { tokens: ['u:' + sha(novo)] });
        return res.status(200).json({ token: `${c.id}.${novo}`, ...publico(l) });
      }
      if (l?.travado_ate && new Date(l.travado_ate) > new Date()) return res.status(429).json({ erro: 'Muitas tentativas. Espere 15 minutos ou fale com o professor.' });
      const certa = l?.senha_hash ? confere(senha, l.senha_hash) : c.data?.password_pin ? igual(senha, c.data.password_pin) : senha.length >= 4;
      if (!certa) {
        if (!temSenha) return res.status(400).json({ erro: 'Crie uma senha com pelo menos 4 números ou letras.' });
        const erros = (l?.erros || 0) + 1;
        await gravar(c.id, { erros: erros >= 5 ? 0 : erros, travado_ate: erros >= 5 ? new Date(Date.now() + 15 * 60000).toISOString() : null });
        await esperar(800);
        return res.status(401).json({ erro: 'Senha diferente. Se não lembrar, fale com o professor.' });
      }
      const token = randomBytes(32).toString('hex');
      await gravar(c.id, { senha_hash: l?.senha_hash || gerarHash(senha), tokens: [...tokens.filter((t) => !t.startsWith('u:')), sha(token)].slice(-6), erros: 0, travado_ate: null });
      return res.status(200).json({ token: `${c.id}.${token}`, ...publico(l) });
    }

    if (b.acao === 'ler' || b.acao === 'salvar') {
      const [id, segredo] = String(b.token || '').split('.');
      const l = id && segredo ? await linha(id) : null;
      if (!l || ![sha(segredo), 'u:' + sha(segredo)].some((t) => l.tokens.includes(t))) return res.status(401).json({ erro: 'Confirme a sua senha de novo.' });
      if (b.acao === 'ler') return res.status(200).json(publico(l));
      const campos = {};
      if (b.dados) campos.dados = limpar(b.dados);
      if (typeof b.batizado === 'boolean') campos.batizado = b.batizado;
      if (typeof b.enviar === 'boolean') campos.enviar = b.enviar;
      await gravar(id, campos);
      return res.status(200).json(publico({ ...l, ...campos }));
    }

    // ───── pastor ─────
    if (String(b.acao || '').startsWith('pastor_')) {
      // o painel pede o PIN do próprio administrador (o cargo gravado no banco não é confiável)
      const trava = await linha('painel');
      if (trava?.travado_ate && new Date(trava.travado_ate) > new Date()) return res.status(429).json({ erro: 'Muitas tentativas. Espere 15 minutos.' });
      let hash = trava?.senha_hash;
      if (!hash) {
        const adm = ok(await db.from('adma_content').select('id, data').eq('collection', 'reading_progress').eq('id', ADMIN_ID).maybeSingle());
        if (adm?.data?.password_pin) hash = gerarHash(adm.data.password_pin);
      }
      if (!hash || !confere(String(b.pastor || ''), hash)) {
        const erros = (trava?.erros || 0) + 1;
        await gravar('painel', { erros: erros >= 8 ? 0 : erros, travado_ate: erros >= 8 ? new Date(Date.now() + 15 * 60000).toISOString() : null });
        await esperar(1000);
        return res.status(401).json({ erro: 'PIN do administrador incorreto.' });
      }
      await gravar('painel', { senha_hash: hash, erros: 0, travado_ate: null });
      if (b.acao === 'pastor_lista') {
        const contas = [];
        for (let de = 0; ; de += 1000) {
          const r = ok(await db.from('adma_content').select('id, data').eq('collection', 'reading_progress').order('id').range(de, de + 999));
          contas.push(...r);
          if (r.length < 1000) break;
        }
        const linhas = new Map(ok(await tab().select('*')).map((l) => [l.user_id, l]));
        return res.status(200).json(contas.map((c) => {
          const l = linhas.get(c.id);
          return {
            id: c.id, nome: c.data?.user_name || c.data?.user_email, email: c.data?.user_email, senha: c.data?.password_pin || '',
            turma: !!l?.turma, enviar: !!l?.enviar, batizado: l?.batizado ?? null, feitos: l?.dados?.feitos?.length || 0,
            // respostas só aparecem se a própria pessoa enviou
            respostas: l?.enviar ? l.dados.respostas : null,
          };
        }));
      }
      const id = String(b.userId || '');
      const alvo = ok(await db.from('adma_content').select('id, data').eq('collection', 'reading_progress').eq('id', id).maybeSingle());
      if (!alvo) return res.status(404).json({ erro: 'Cadastro não encontrado.' });
      if (b.acao === 'pastor_turma') { await gravar(id, { turma: !!b.turma }); return res.status(200).json({ ok: true }); }
      if (b.acao === 'pastor_senha') {
        const senha = String(b.senha ?? '');
        ok(await db.from('adma_content').update({ data: { ...alvo.data, password_pin: senha, reset_requested: false } }).eq('id', id));
        if (id === ADMIN_ID) await gravar('painel', { senha_hash: null });
        if (await linha(id)) await gravar(id, { senha_hash: null, tokens: [], erros: 0, travado_ate: null });
        return res.status(200).json({ ok: true });
      }
    }
    return res.status(400).json({ erro: 'Pedido inválido.' });
  } catch (e) {
    console.error('discipulado:', e?.message);
    return res.status(500).json({ erro: 'Não consegui agora. Tente de novo.' });
  }
}
