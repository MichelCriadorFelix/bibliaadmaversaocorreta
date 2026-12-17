import { createClient } from '@supabase/supabase-js';

// Nunca devolve a senha (password_pin) do perfil dos alunos para o navegador.
const stripSecrets = (collection, obj) => {
  if (collection === 'reading_progress' && obj && typeof obj === 'object') {
    const { password_pin, ...rest } = obj;
    return rest;
  }
  return obj;
};

export default async function handler(request, response) {
  // --- HEADERS CORS PADRÃO ---
  response.setHeader('Access-Control-Allow-Credentials', true);
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  response.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  try {
    // 1. Validação de Credenciais
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    // Tenta usar a chave de serviço (Admin) primeiro para ignorar RLS, se disponível
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 
                        process.env.SUPABASE_SECRET_KEY ||
                        process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        console.error("Storage Error: Credenciais Supabase ausentes.");
        return response.status(500).json({ error: "Erro de Configuração do Servidor (Credenciais)." });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // 2. Parse do Body com Segurança
    let body = request.body;
    if (typeof body === 'string') {
        try {
            body = JSON.parse(body);
        } catch (e) {
            return response.status(400).json({ error: 'JSON inválido no corpo da requisição.' });
        }
    }
    
    const { action, collection, id, item, criteria } = body || {};

    // 3. Ações
    if (action === 'verify_login') {
        // Confere a senha NO SERVIDOR; responde só {ok}, nunca devolve a senha.
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password ?? '');
        if (!email) return response.status(200).json({ ok: false });
        const { data: rows, error: vErr } = await supabase
            .from('adma_content')
            .select('id, data')
            .eq('collection', 'reading_progress')
            .ilike('data->>user_email', email);
        if (vErr) throw vErr;
        const list = rows || [];
        // Mesmo critério do login antigo: perfil com mais capítulos lidos primeiro
        list.sort((a, b) => ((b.data?.chapters_read?.length) || 0) - ((a.data?.chapters_read?.length) || 0));
        const user = list[0]?.data;
        if (!user) return response.status(200).json({ ok: false });
        const stored = user.password_pin;
        // Conta sem senha cadastrada continua entrando, como antes
        const ok = !stored || stored === password;
        return response.status(200).json({ ok });
    }

    if (action === 'filter') {
        console.log(`[Storage] Filtering ${collection} with criteria:`, criteria);
        
        let allData = [];
        let from = 0;
        const pageSize = 1000;
        let hasMore = true;

        while (hasMore) {
            let query = supabase.from('adma_content').select('id, data').eq('collection', collection).range(from, from + pageSize - 1);
            if (criteria) {
                Object.entries(criteria).forEach(([key, value]) => {
                    if (key === 'user_email' && typeof value === 'string') {
                        query = query.ilike(`data->>${key}`, value);
                    } else {
                        query = query.eq(`data->>${key}`, value);
                    }
                });
            }

            const { data, error } = await query;
            if (error) {
                console.error(`[Storage] Filter error for ${collection} at range ${from}-${from + pageSize - 1}:`, error);
                throw error;
            }

            if (!data || data.length === 0) {
                hasMore = false;
            } else {
                allData = allData.concat(data);
                if (data.length < pageSize) {
                    hasMore = false;
                } else {
                    from += pageSize;
                }
            }
        }

        console.log(`[Storage] Filter result for ${collection}: ${allData.length} items total`);
        // Retorna mapeado com ID para garantir integridade
        return response.status(200).json(allData.map(row => stripSecrets(collection, {...row.data, id: row.id || row.data.id})));
    }

    if (action === 'list') {
        let allData = [];
        let from = 0;
        const pageSize = 1000;
        let hasMore = true;

        while (hasMore) {
            const { data, error } = await supabase
                .from('adma_content')
                .select('id, data')
                .eq('collection', collection)
                .range(from, from + pageSize - 1);

            if (error) throw error;

            if (!data || data.length === 0) {
                hasMore = false;
            } else {
                allData = allData.concat(data);
                if (data.length < pageSize) {
                    hasMore = false;
                } else {
                    from += pageSize;
                }
            }
        }

        console.log(`[Storage] List result for ${collection}: ${allData.length} items total`);
        return response.status(200).json(allData.map(row => stripSecrets(collection, {...row.data, id: row.id})));
    }

    if (action === 'get') {
        const { data, error } = await supabase
            .from('adma_content')
            .select('id, data')
            .eq('collection', collection)
            .eq('id', String(id)) // Força string
            .maybeSingle();

        if (error) throw error;
        if (!data) return response.status(200).json(null);
        return response.status(200).json(stripSecrets(collection, { ...data.data, id: data.id }));
    }

    if (action === 'save') {
        if (!item) return response.status(400).json({ error: "Item inválido ou vazio." });
        
        // Normalização de ID: Garante que seja String para compatibilidade com coluna text ou uuid
        let finalId = item.id ? String(item.id) : null;
        
        // --- RECUPERAÇÃO DE IDENTIDADE PÓS-RESET ---
        if (collection === 'reading_progress' && item.user_email) {
            // Busca pelo e-mail para ver se o usuário já existe com OUTRO ID
            // Usamos .limit(1) em vez de .maybeSingle() para evitar erro se houver duplicatas
            const { data: existingUsers, error: searchError } = await supabase
                .from('adma_content')
                .select('id, data')
                .eq('collection', collection)
                .ilike('data->>user_email', item.user_email)
                .order('id', { ascending: false }) // Tenta pegar o mais recente ou estável
                .limit(1);

            if (!searchError && existingUsers && existingUsers.length > 0) {
                // Se achou, USA O ID DO BANCO (Ignora o ID local antigo)
                finalId = existingUsers[0].id;
                console.log(`[Storage] Usuário encontrado via e-mail. Vinculando ao ID ${finalId}`);
            }
        }

        // Se ainda não tem ID, gera um timestamp string (seguro para colunas text)
        if (!finalId) {
            finalId = Date.now().toString();
        }

        item.id = finalId; // Atualiza o objeto item com o ID definitivo

        // O navegador não recebe mais a senha; se o perfil vier sem ela, preserva a que já está no banco
        if (collection === 'reading_progress' && item.password_pin === undefined) {
            const { data: prev } = await supabase
                .from('adma_content')
                .select('data')
                .eq('id', finalId)
                .maybeSingle();
            if (prev?.data?.password_pin !== undefined) {
                item.password_pin = prev.data.password_pin;
            }
        }

        // --- OPERAÇÃO DE UPSERT ---
        const { data, error } = await supabase
            .from('adma_content')
            .upsert({ 
                id: finalId,
                collection: collection, 
                data: item
            }, { onConflict: 'id' })
            .select();

        if (error) {
            console.error("[Storage] Erro no Upsert:", error);
            // Retorna o erro exato do Postgres/Supabase para ajudar no debug
            return response.status(500).json({ 
                error: `Erro ao salvar no banco: ${error.message || error.code}`, 
                details: error 
            });
        }
        
        const savedItem = { ...(data?.[0]?.data || item) };
        savedItem.id = data?.[0]?.id || finalId;

        return response.status(200).json({ success: true, item: stripSecrets(collection, savedItem) });
    }

    if (action === 'delete') {
        const { error } = await supabase
            .from('adma_content')
            .delete()
            .eq('id', String(id));

        if (error) throw error;
        return response.status(200).json({ success: true });
    }

    return response.status(400).json({ error: 'Ação desconhecida.' });

  } catch (error) {
    console.error("[Storage] Critical Error:", error);
    return response.status(500).json({ error: error.message || "Erro interno do servidor." });
  }
}
