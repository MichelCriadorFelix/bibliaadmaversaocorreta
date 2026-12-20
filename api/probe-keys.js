import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

// Diagnóstico: testa CADA chave do pool contra CADA modelo com uma chamada mínima e registra
// no Supabase (gemini_key_state, linhas "hash|modelo") quais modelos o Google libera para cada chave.
// Protegido por token (variável PROBE_TOKEN). Nunca devolve a chave inteira, só o final.
export const config = { maxDuration: 300 };

const MODELS = ['gemini-2.5-flash', 'gemini-helium', 'gemini-4-hydrogen'];

export default async function handler(request, response) {
  const token = process.env.PROBE_TOKEN;
  if (!token || request.query?.token !== token) return response.status(401).json({ error: 'não autorizado' });

  const keys = [];
  for (const [name, val] of Object.entries(process.env)) {
    if (typeof val === 'string' && val.trim().startsWith('AIza') && val.trim().length > 30) keys.push({ name, key: val.trim() });
  }
  for (let i = 1; i <= 100; i++) {
    const v = process.env[`API_KEY_${i}`];
    if (v && v.trim().length > 20 && !v.startsWith('vck_')) keys.push({ name: `API_KEY_${i}`, key: v.trim() });
  }
  const seen = new Set();
  const uniq = keys.filter(k => (seen.has(k.key) ? false : (seen.add(k.key), true)));

  const only = request.query?.model;
  const models = only ? MODELS.filter(m => m === only) : MODELS;
  const hashKey = (k) => crypto.createHash('sha256').update(k).digest('hex');

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY;
  const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

  const withTimeout = (p, ms) => { let t; return Promise.race([p, new Promise((_, r) => { t = setTimeout(() => r(new Error('TIMEOUT')), ms); })]).finally(() => clearTimeout(t)); };

  const classify = (msg) => {
    if (/API key not valid|API_KEY_INVALID/i.test(msg)) return 'chave_invalida';
    if (/no longer available|NOT_FOUND|404/i.test(msg)) return 'modelo_indisponivel';
    if (/429|RESOURCE_EXHAUSTED|Quota/i.test(msg)) return /per ?day|daily/i.test(msg) ? 'cota_diaria' : (/PerMinute|per minute/i.test(msg) ? 'cota_minuto' : 'cota_429_outra');
    if (/503|high demand|UNAVAILABLE|overloaded/i.test(msg)) return 'sobrecarga_503';
    if (/TIMEOUT/i.test(msg)) return 'timeout';
    if (/403|PERMISSION_DENIED/i.test(msg)) return 'sem_permissao';
    return 'erro: ' + msg.substring(0, 100);
  };

  const probe = async (apiKey, model) => {
    const isLegacy25 = model.startsWith('gemini-2.5');
    const ai = new GoogleGenAI({
      apiKey,
      ...(isLegacy25 ? { apiVersion: 'v1beta' } : {}),
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
    try {
      if (isLegacy25) {
        const r = await withTimeout(ai.models.generateContent({
          model,
          contents: [{ parts: [{ text: 'Responda apenas: ok' }] }],
          config: { maxOutputTokens: 32, thinkingConfig: { thinkingBudget: 0 } }
        }), 25000);
        return { status: r?.text ? 'ok' : 'vazio', project: null };
      } else {
        const interaction = await withTimeout(ai.interactions.create({
          model,
          input: 'Responda apenas: ok',
          store: false,
          generation_config: { thinking_level: 'low', max_output_tokens: 256 }
        }), 25000);
        return { status: interaction?.output_text ? 'ok' : 'vazio', project: null };
      }
    } catch (e) {
      const msg = e?.message || String(e);
      const pm = msg.match(/project_number:(\d+)/);
      const st = classify(msg);
      const qm = (msg.match(/quotaId["':\s]+([A-Za-z0-9_\-]+)/g) || []).slice(0, 3).join(' ');
      return { status: st, project: pm ? pm[1] : null, detail: st.startsWith('cota') ? (qm || msg.substring(0, 160)) : null };
    }
  };

  const results = uniq.map(k => ({ env: k.name, tail: k.key.slice(-4), hash: hashKey(k.key), models: {}, project: null }));

  for (const model of models) {
    let idx = 0;
    const worker = async () => {
      while (idx < uniq.length) {
        const i = idx++;
        const r = await probe(uniq[i].key, model);
        results[i].models[model] = r.status;
        if (r.detail) results[i].detail = r.detail;
        if (r.project) results[i].project = r.project;
        await new Promise(res => setTimeout(res, 300));
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  }

  // Grava no Supabase: bloqueia 24 h (key|modelo) o que o Google nega; libera o que respondeu ok
  const persisted = { blocked: 0, released: 0 };
  if (supabase) {
    for (const r of results) {
      for (const model of models) {
        const st = r.models[model];
        const rowKey = r.hash + '|' + model;
        try {
          if (st === 'modelo_indisponivel') {
            await supabase.from('gemini_key_state').upsert({ key_hash: rowKey, exhausted_until: new Date(Date.now() + 24 * 3600 * 1000).toISOString(), updated_at: new Date().toISOString() }, { onConflict: 'key_hash' });
            persisted.blocked++;
          } else if (st === 'ok') {
            await supabase.from('gemini_key_state').delete().eq('key_hash', rowKey);
            persisted.released++;
          }
        } catch (e) { /* segue */ }
      }
    }
  }

  // Chaves cujo projeto está sem cota (429 já na primeira chamada, em todos os modelos testados): descanso de 6 h,
  // para o app não gastar tentativas nelas. Chave que respondeu ok em algum modelo tem o descanso removido.
  persisted.resting = 0;
  if (supabase) {
    for (const r of results) {
      const sts = models.map(m => r.models[m]);
      try {
        if (sts.every(x => /^cota_/.test(x))) {
          await supabase.from('gemini_key_state').upsert({ key_hash: r.hash, exhausted_until: new Date(Date.now() + 6 * 3600 * 1000).toISOString(), updated_at: new Date().toISOString() }, { onConflict: 'key_hash' });
          persisted.resting++;
        } else if (sts.some(x => x === 'ok')) {
          await supabase.from('gemini_key_state').upsert({ key_hash: r.hash, exhausted_until: null, updated_at: new Date().toISOString() }, { onConflict: 'key_hash' });
        }
      } catch (e) { /* segue */ }
    }
  }

  const summary = {};
  for (const m of models) {
    summary[m] = {};
    for (const r of results) summary[m][r.models[m]] = (summary[m][r.models[m]] || 0) + 1;
  }
  return response.status(200).json({
    total: results.length, summary, persisted,
    keys: results.map(r => ({ env: r.env, tail: r.tail, project: r.project, detail: r.detail || null, ...r.models }))
  });
}
