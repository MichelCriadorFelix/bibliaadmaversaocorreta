import { createClient } from '@supabase/supabase-js';
import { ADMIN_ID, ehAdmin } from './_salvarGerado.js';
import { PROTEGIDAS, manterIdentidade, chaveDoConteudo, diaLiberado, conteudoValido, idFixo } from './_protecao.js';

// Nunca devolve a senha (password_pin) do perfil dos alunos para o navegador.
const stripSecrets = (collection, obj) => {
  if (collection === 'reading_progress' && obj && typeof obj === 'object') {
    const { password_pin, ...rest } = obj;
    return rest;
  }
  return obj;
};

// Avatar novo tem cerca de 500 bytes: o que não couber ou não for v2 é ignorado
const avatar2Valido = (a) => !!a && typeof a === 'object' && a.v === 2 && Buffer.byteLength(JSON.stringify(a)) <= 2048;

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
    
    const { action, collection, id, item, criteria, updates } = body || {};

    // Quem manda nas gravações é o servidor: o cargo que o app mostra não vale aqui
    const escrita = ['save', 'patch', 'delete'].includes(action);
    if (escrita && (typeof collection !== 'string' || !collection)) {
        return response.status(400).json({ error: 'Coleção inválida.' });
    }
    const admin = escrita && body.token ? await ehAdmin(supabase, body.token) : false;
    const negar = () => response.status(403).json({ error: 'Só o administrador pode alterar ou apagar o que já existe.', precisaAdmin: true });
    const linhaPorId = async (rowId) => {
        const { data, error } = await supabase.from('adma_content').select('id, collection, data').eq('id', String(rowId)).maybeSingle();
        if (error) throw error;
        return data;
    };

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
        
        const runFilter = async (useIlike) => {
            let rows = [];
            let from = 0;
            const pageSize = 1000;
            let hasMore = true;

            while (hasMore) {
                let query = supabase.from('adma_content').select('id, data').eq('collection', collection).range(from, from + pageSize - 1);
                if (criteria) {
                    Object.entries(criteria).forEach(([key, value]) => {
                        if (key === 'user_email' && typeof value === 'string') {
                            // Busca exata com e-mail em minúsculas aproveita o índice; ilike só como reserva
                            query = useIlike
                                ? query.ilike(`data->>${key}`, value)
                                : query.eq(`data->>${key}`, value.trim().toLowerCase());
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
                    rows = rows.concat(data);
                    if (data.length < pageSize) {
                        hasMore = false;
                    } else {
                        from += pageSize;
                    }
                }
            }
            return rows;
        };

        const hasEmailCriteria = !!(criteria && typeof criteria.user_email === 'string');
        let allData = await runFilter(false);
        if (allData.length === 0 && hasEmailCriteria) {
            allData = await runFilter(true);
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

    if (action === 'patch') {
        // Mescla só os campos enviados no registro que já está no banco (1 viagem em vez de ler tudo e regravar tudo no navegador)
        if (!id || !collection || !updates || typeof updates !== 'object') {
            return response.status(400).json({ error: 'patch exige id, collection e updates.' });
        }
        if (!admin && PROTEGIDAS.includes(collection)) return negar();
        const { data: prev, error: prevErr } = await supabase
            .from('adma_content')
            .select('id, data')
            .eq('collection', collection)
            .eq('id', String(id))
            .maybeSingle();
        if (prevErr) throw prevErr;
        if (!prev) return response.status(404).json({ error: 'Registro não encontrado para patch.' });

        const safeUpdates = { ...updates };
        delete safeUpdates.id;
        if (collection === 'reading_progress') delete safeUpdates.password_pin; // senha só muda por fluxo próprio
        if (collection === 'reading_progress' && 'avatar2' in safeUpdates && !avatar2Valido(safeUpdates.avatar2)) delete safeUpdates.avatar2;
        // Ninguém toma o e-mail do administrador para outro cadastro
        if (!admin && collection === 'reading_progress' && prev.id !== ADMIN_ID && 'user_email' in safeUpdates) {
            const dono = await linhaPorId(ADMIN_ID);
            const limpo = (e) => String(e || '').trim().toLowerCase();
            if (dono && limpo(safeUpdates.user_email) === limpo(dono.data?.user_email)) delete safeUpdates.user_email;
        }
        let merged = { ...(prev.data || {}), ...safeUpdates, id: prev.id };
        if (!admin && collection === 'reading_progress' && prev.id === ADMIN_ID) merged = manterIdentidade(prev.data || {}, merged);
        const { error: upErr } = await supabase
            .from('adma_content')
            .upsert({ id: prev.id, collection, data: merged }, { onConflict: 'id' });
        if (upErr) {
            return response.status(500).json({ error: `Erro ao salvar no banco: ${upErr.message || upErr.code}` });
        }
        return response.status(200).json({ success: true, item: stripSecrets(collection, merged) });
    }

    if (action === 'save') {
        if (!item) return response.status(400).json({ error: "Item inválido ou vazio." });
        
        // Normalização de ID: Garante que seja String para compatibilidade com coluna text ou uuid
        let finalId = item.id ? String(item.id) : null;
        
        // --- RECUPERAÇÃO DE IDENTIDADE PÓS-RESET ---
        if (collection === 'reading_progress' && item.user_email) {
            // Busca pelo e-mail para ver se o usuário já existe com OUTRO ID
            // Usamos .limit(1) em vez de .maybeSingle() para evitar erro se houver duplicatas
            const findByEmail = (useIlike) => {
                const q = supabase
                    .from('adma_content')
                    .select('id, data')
                    .eq('collection', collection);
                return (useIlike
                    ? q.ilike('data->>user_email', item.user_email)
                    : q.eq('data->>user_email', String(item.user_email).trim().toLowerCase()))
                    .order('id', { ascending: false }) // Tenta pegar o mais recente ou estável
                    .limit(1);
            };
            let { data: existingUsers, error: searchError } = await findByEmail(false);
            if (!searchError && (!existingUsers || existingUsers.length === 0)) {
                ({ data: existingUsers, error: searchError } = await findByEmail(true));
            }

            if (!searchError && existingUsers && existingUsers.length > 0) {
                // Se achou, USA O ID DO BANCO (Ignora o ID local antigo)
                finalId = existingUsers[0].id;
                console.log(`[Storage] Usuário encontrado via e-mail. Vinculando ao ID ${finalId}`);
            }
        }

        // O id vale para a tabela inteira: conferir o registro real, seja qual for a coleção pedida
        const atual = finalId ? await linhaPorId(finalId) : null;
        if (!admin && atual) {
            if (PROTEGIDAS.includes(atual.collection)) return negar();
            if (atual.id === ADMIN_ID && (collection !== 'reading_progress' || atual.collection !== collection)) return negar();
        }

        // --- CONTEÚDO PROTEGIDO QUE AINDA NÃO TEM ESTE ID ---
        if (PROTEGIDAS.includes(collection) && atual?.collection !== collection) {
            const chave = chaveDoConteudo(collection, item);
            if (!admin) {
                // Sem chave (ex.: anotação da aula) ou devocional de outro dia: só o administrador
                if (!chave || item.type || item.study_key || (collection === 'devotionals' && !diaLiberado(item.date))) return negar();
                if (!conteudoValido(collection, item)) return response.status(400).json({ error: 'Conteúdo incompleto.' });
            }
            if (chave && (!admin || !finalId)) {
                const { data: iguais, error: keyErr } = await supabase
                    .from('adma_content').select('id').eq('collection', collection).eq(`data->>${chave.campo}`, chave.valor);
                if (keyErr) throw keyErr;
                if (iguais?.length) {
                    if (!admin) return negar();
                    finalId = iguais[0].id;
                } else {
                    finalId = idFixo(collection, chave);
                    if (await linhaPorId(finalId)) finalId = `${finalId}_${Date.now()}`; // id ocupado por outra coleção
                }
            }
            if (!admin) {
                // insert (nunca upsert): se outro pedido chegou antes, nada é sobrescrito
                const novo = { ...item, id: finalId };
                const { error } = await supabase.from('adma_content').insert({ id: finalId, collection, data: novo });
                if (error?.code === '23505') return negar();
                if (error) return response.status(500).json({ error: `Erro ao salvar no banco: ${error.message || error.code}` });
                return response.status(200).json({ success: true, item: novo });
            }
        }

        // Se ainda não tem ID, gera um timestamp string (seguro para colunas text)
        if (!finalId) {
            finalId = Date.now().toString();
        }

        item.id = finalId; // Atualiza o objeto item com o ID definitivo
        if (collection === 'reading_progress' && 'avatar2' in item && !avatar2Valido(item.avatar2)) delete item.avatar2;

        // Senha já cadastrada nunca é trocada por aqui (só pelo painel do pastor, em /api/discipulado)
        if (collection === 'reading_progress') {
            const { data: prev, error: pinErr } = await supabase
                .from('adma_content')
                .select('data')
                .eq('id', finalId)
                .maybeSingle();
            if (pinErr) throw pinErr;
            if (prev?.data?.password_pin) {
                item.password_pin = prev.data.password_pin;
            }
            // Aparelho com o app antigo grava o perfil inteiro sem o avatar novo: não perder
            if (prev?.data?.avatar2 && !item.avatar2) {
                item.avatar2 = prev.data.avatar2;
            }
        }

        let gravar = item;
        if (!admin && collection === 'reading_progress' && finalId === ADMIN_ID && atual) {
            gravar = manterIdentidade(atual.data || {}, item);
        }

        // --- OPERAÇÃO DE UPSERT ---
        const { data, error } = await supabase
            .from('adma_content')
            .upsert({ 
                id: finalId,
                collection: collection, 
                data: gravar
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
        
        const savedItem = { ...(data?.[0]?.data || gravar) };
        savedItem.id = data?.[0]?.id || finalId;

        return response.status(200).json({ success: true, item: stripSecrets(collection, savedItem) });
    }

    if (action === 'delete') {
        if (!admin && (PROTEGIDAS.includes(collection) || (collection === 'reading_progress' && String(id) === ADMIN_ID))) return negar();
        const { error } = await supabase
            .from('adma_content')
            .delete()
            .eq('id', String(id))
            .eq('collection', collection);

        if (error) throw error;
        return response.status(200).json({ success: true });
    }

    return response.status(400).json({ error: 'Ação desconhecida.' });

  } catch (error) {
    console.error("[Storage] Critical Error:", error);
    return response.status(500).json({ error: error.message || "Erro interno do servidor." });
  }
}
