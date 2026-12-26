// Devocionais, comentários e dicionários: qualquer pessoa CRIA o que ainda não existe;
// trocar, editar ou apagar o que já existe exige o administrador (token criado com senha).
export const PROTEGIDAS = ['devotionals', 'commentaries', 'dictionaries'];
// No perfil do administrador, o que identifica a conta só muda com o token
const IDENTIDADE = ['user_email', 'password_pin', 'role', 'is_blocked'];

export const manterIdentidade = (antes, novo) => {
    const item = { ...antes, ...novo };
    for (const campo of IDENTIDADE) {
        if (campo in antes) item[campo] = antes[campo];
        else delete item[campo];
    }
    return item;
};

// Campo e valor que dizem "este conteúdo já existe"
export const chaveDoConteudo = (collection, item) => {
    if (collection === 'devotionals') {
        return typeof item.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.date) ? { campo: 'date', valor: item.date } : null;
    }
    const { book, chapter, verse, verse_key } = item;
    const numero = (n) => /^[1-9]\d{0,2}$/.test(String(n));
    if (typeof book !== 'string' || !book || book.length > 40 || book !== book.trim().replace(/\s+/g, ' ')) return null;
    if (!numero(chapter) || !numero(verse)) return null;
    const valor = `${book.toLowerCase().replace(/\s/g, '_')}_${chapter}_${verse}`;
    return verse_key === valor ? { campo: 'verse_key', valor } : null;
};

// Sem o administrador só o devocional de hoje (um dia de folga para quem está em outro fuso)
export const diaLiberado = (date) => {
    const dia = (d) => new Date(Date.now() + d * 86400000).toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
    return [dia(-1), dia(0), dia(1)].includes(date);
};

const texto = (v) => typeof v === 'string' && v.trim().length > 0;
export const conteudoValido = (collection, item) => {
    if (collection === 'devotionals') return texto(item.title) && texto(item.body);
    if (collection === 'commentaries') return texto(item.commentary_text);
    return Array.isArray(item.key_words) && item.key_words.length > 0;
};

const PREFIXO = { devotionals: 'devotional', commentaries: 'commentary', dictionaries: 'dictionary' };
// Mesmo id fixo de _salvarGerado.js: dois pedidos ao mesmo tempo não criam dois registros
export const idFixo = (collection, chave) => `${PREFIXO[collection]}_${chave.valor}`;
