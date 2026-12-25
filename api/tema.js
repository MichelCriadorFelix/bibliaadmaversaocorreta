// Busca por assunto com IA, gastando o mínimo de cota: começa com UMA chave; só chama a segunda
// (e a terceira) se a anterior falhar ou passar de RESERVA_MS. Quem responder primeiro vale.
// GET /api/tema?q=frieza  (a resposta fica guardada no CDN, então o mesmo assunto sai na hora depois)
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

export const config = { maxDuration: 30 };

const LIMITE_MS = 20000;
const RESERVA_MS = 6000;
const descanso = new Map(); // chave que acabou de bater no limite -> até quando não usar

// Tira da fila as chaves que o resto do app já marcou como sem cota
async function disponiveis(lista) {
    let fora = new Set();
    try {
        const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
        const chave = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY;
        const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
        const { data } = await createClient(url, chave).from('gemini_key_state')
            .select('key_hash, exhausted_until, daily_exhausted_date')
            .abortSignal(AbortSignal.timeout(1200));
        fora = new Set((data || [])
            .filter((l) => l.daily_exhausted_date === hoje || (l.exhausted_until && new Date(l.exhausted_until) > new Date()))
            .map((l) => l.key_hash));
    } catch { /* sem o estado, segue com todas */ }
    const livres = lista.filter((k) => !(descanso.get(k) > Date.now()) && !fora.has(crypto.createHash('sha256').update(k).digest('hex')));
    return livres.length ? livres : lista;
}
const MODELOS = ['gemini-helium', 'gemini-helium', 'gemini-3.8-flash', 'gemini-helium'];

function chaves() {
    const todas = Object.entries(process.env)
        .filter(([nome, v]) => typeof v === 'string' && !v.startsWith('vck_') && (v.trim().startsWith('AIza') || /^API_KEY_\d+$/.test(nome)))
        .map(([, v]) => v.trim()).filter((v) => v.length > 30);
    const unicas = [...new Set(todas)];
    for (let i = unicas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [unicas[i], unicas[j]] = [unicas[j], unicas[i]];
    }
    return unicas;
}

async function perguntar(apiKey, modelo, pedido, signal) {
    const ai = new GoogleGenAI({ apiKey });
    let texto;
    if (modelo === 'gemini-helium') {
        const r = await ai.interactions.create({ model: modelo, input: pedido, store: false, generation_config: { thinking_level: 'minimal', max_output_tokens: 2048 } }, { signal, maxRetries: 0 });
        texto = r.output_text || (r.steps || []).filter((s) => s.type === 'model_output').flatMap((s) => s.content || []).map((c) => c.text || '').join('');
    } else {
        const r = await ai.models.generateContent({ model: modelo, contents: pedido, config: { thinkingConfig: { thinkingBudget: 128 }, maxOutputTokens: 1024, temperature: 0.2, abortSignal: signal } });
        texto = r.text;
    }
    const lista = JSON.parse(String(texto).match(/\[[\s\S]*\]/)[0]);
    const refs = lista.map((s) => String(s).match(/^(.+?)\s+(\d+)\s*[:.]\s*(\d+)/)).filter(Boolean)
        .map((m) => ({ book: m[1].trim(), chapter: Number(m[2]), verse: Number(m[3]) }));
    if (!refs.length) throw new Error('sem referências');
    return { refs, modelo };
}

export default async function handler(request, response) {
    const q = String(request.query?.q || '').replace(/["\\\n\r]/g, ' ').trim().slice(0, 80);
    if (q.length < 3) return response.status(400).json({ error: 'Informe o assunto.' });

    const inicio = Date.now();
    const controle = new AbortController();
    const pedido = `Assunto pesquisado na Bíblia: "${q}". Responda só com um array JSON de 8 referências, das mais relevantes, no formato ["Salmos 23:1"]. Nomes dos livros em português. Sem texto dos versículos.`;
    const falhas = [];
    const temporizadores = [];
    try {
        const fila = (await disponiveis(chaves())).slice(0, MODELOS.length);
        const { refs, modelo } = await new Promise((resolver, rejeitar) => {
            let proxima = 0, pendentes = 0;
            const chamar = () => {
                if (proxima >= fila.length) return;
                const i = proxima++;
                pendentes++;
                temporizadores.push(setTimeout(() => { if (proxima === i + 1) chamar(); }, RESERVA_MS));
                perguntar(fila[i], MODELOS[i], pedido, controle.signal).then(resolver, (e) => {
                    const msg = String(e?.message || e);
                    falhas.push(`${MODELOS[i]}: ${msg.slice(0, 120)}`);
                    if (/429|RESOURCE_EXHAUSTED|quota/i.test(msg)) descanso.set(fila[i], Date.now() + 60000);
                    if (/API key not valid|API_KEY_INVALID|401|403/i.test(msg)) descanso.set(fila[i], Date.now() + 86400000);
                    pendentes--;
                    if (proxima === i + 1) chamar();
                    if (!pendentes) rejeitar(new Error('nenhuma chave respondeu'));
                });
            };
            temporizadores.push(setTimeout(() => rejeitar(new Error('tempo esgotado')), LIMITE_MS));
            if (!fila.length) rejeitar(new Error('sem chaves'));
            chamar();
        });
        console.log(`[tema] "${q}" ${modelo} em ${Date.now() - inicio}ms; falhas: ${falhas.join(' | ')}`);
        response.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=2592000');
        return response.status(200).json({ refs, modelo, ms: Date.now() - inicio });
    } catch (e) {
        console.warn(`[tema] "${q}" falhou em ${Date.now() - inicio}ms: ${falhas.join(' | ')}`);
        return response.status(503).json({ error: 'A IA não respondeu agora.', falhas });
    } finally {
        temporizadores.forEach(clearTimeout);
        controle.abort();
    }
}
