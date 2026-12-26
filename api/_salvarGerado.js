// Grava no banco o devocional / comentário / dicionário assim que o Gemini responde,
// para não se perder quando a pessoa sai do app antes da resposta chegar.
// Regra: qualquer pessoa só CRIA o que ainda não existe (como os botões do app);
// SUBSTITUIR o que já existe exige o token do administrador. Falha ou texto incompleto nunca é gravado.
import { createHash } from 'node:crypto';

const ADMIN_ID = '1765631348196'; // mesmo cadastro usado em api/discipulado.js
const sha = (t) => createHash('sha256').update(String(t)).digest('hex');
const texto = (v, min = 1) => typeof v === 'string' && v.trim().length >= min;
const hojeSP = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });

async function ehAdmin(supabase, token) {
    const [id, segredo] = String(token || '').split('.');
    if (id !== ADMIN_ID || !segredo) return false;
    const { data } = await supabase.from('adma_disc').select('tokens, dados').eq('user_id', id).maybeSingle();
    if (!data?.tokens) return false;
    if (data.tokens.includes(sha(segredo))) return true;
    // token sem senha ("u:") só vale se o discipulado do admin já foi usado (ninguém mais consegue pegar um novo)
    return data.tokens.includes('u:' + sha(segredo)) && !!data.dados?.feitos?.length;
}

function montar(tipo, salvar, resposta) {
    if (tipo === 'commentary') {
        return texto(resposta, 200) ? { commentary_text: resposta } : null;
    }
    let j;
    try { j = JSON.parse(String(resposta).replace(/```json|```/g, '').trim()); } catch { return null; }
    if (tipo === 'devotional') {
        if (!texto(j?.title) || !texto(j.reference) || !texto(j.verse_text) || !texto(j.body, 300) || !texto(j.prayer)) return null;
        const { title, reference, verse_text, summary, body, prayer, cena } = j;
        return { title, reference, verse_text, summary, body, prayer, ...(cena ? { cena } : {}), date: salvar.date, is_published: true };
    }
    if (!texto(j?.hebrewGreekText) || !Array.isArray(j.words) || j.words.length === 0) return null;
    return { original_text: j.hebrewGreekText, transliteration: j.phoneticText || '', key_words: j.words };
}

export async function salvarGerado(supabase, salvar, taskType, resposta) {
    const tipo = salvar?.tipo;
    if (!supabase || tipo !== taskType || !['devotional', 'commentary', 'dictionary'].includes(tipo)) return null;
    if (!texto(salvar.gen_id) || salvar.gen_id.length > 80) return null;

    let colecao, campo, chave, extras = {};
    if (tipo === 'devotional') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(salvar.date || '')) return null;
        colecao = 'devotionals'; campo = 'date'; chave = salvar.date;
    } else {
        const { book, chapter, verse } = salvar;
        if (!texto(book) || book.length > 40 || !Number.isInteger(chapter) || !Number.isInteger(verse)) return null;
        colecao = tipo === 'commentary' ? 'commentaries' : 'dictionaries';
        campo = 'verse_key'; chave = `${book.toLowerCase().replace(/\s/g, '_')}_${chapter}_${verse}`;
        extras = { book, chapter, verse, verse_key: chave };
    }
    const novo = montar(tipo, salvar, resposta);
    if (!novo) return null;

    const admin = salvar.token ? await ehAdmin(supabase, salvar.token) : false;
    // Devocional de outro dia só o admin cria
    if (tipo === 'devotional' && !admin && salvar.date !== hojeSP()) return null;

    const buscar = async () => {
        const r = await supabase.from('adma_content').select('id, data').eq('collection', colecao).eq(`data->>${campo}`, chave);
        if (r.error) throw r.error;
        return r.data || [];
    };
    const dados = { ...novo, ...extras, gen_id: salvar.gen_id };

    let linhas = await buscar();
    if (linhas.length === 0) {
        const id = `${tipo}_${chave}`; // id fixo: dois pedidos ao mesmo tempo não criam dois registros
        const item = { ...dados, id };
        const r = await supabase.from('adma_content').insert({ id, collection: colecao, data: item });
        if (!r.error) return item;
        linhas = await buscar();
        if (linhas.length === 0) throw r.error;
    }
    const atual = linhas[0];
    if (!salvar.substituir) return { ...atual.data, id: atual.id }; // já existe: fica o que está
    if (!admin) return null; // sem prova de admin o servidor não mexe (o app salva como antes)
    let primeiro = null;
    for (const l of linhas) {
        const item = { ...l.data, ...dados, id: l.id };
        const r = await supabase.from('adma_content').upsert({ id: l.id, collection: colecao, data: item }, { onConflict: 'id' });
        if (r.error) throw r.error;
        primeiro = primeiro || item;
    }
    return primeiro;
}
