import { createClient } from '@supabase/supabase-js';

// Ranking leve: devolve só os campos que a tela de ranking usa (sem highlights, notas etc.)
// e deixa a Vercel guardar a resposta por 20s, para não consultar o banco a cada aluno.
const FIELDS = [
  'user_email', 'user_name', 'church_unit', 'role',
  'total_chapters', 'total_ebd_read', 'total_thematic_read',
  'quiz_points', 'duel_points', 'duel_wins',
  'updated_at', 'created_at',
  'chapters_read', 'ebd_read', 'thematic_read', 'quizzes_taken',
  'ebd_attendance', 'active_plans', 'avatar', 'avatar2',
];
const TEXT_FIELDS = new Set(['user_email', 'user_name', 'church_unit', 'role', 'updated_at', 'created_at']);

export default async function handler(request, response) {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (request.method === 'OPTIONS') return response.status(200).end();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) {
      return response.status(500).json({ error: 'Erro de Configuração do Servidor (Credenciais).' });
    }
    const supabase = createClient(supabaseUrl, supabaseKey);

    const selectList = ['id', ...FIELDS.map(f => `${f}:data${TEXT_FIELDS.has(f) ? '->>' : '->'}${f}`)].join(',');

    let all = [];
    let from = 0;
    const pageSize = 1000;
    while (true) {
      const { data, error } = await supabase
        .from('adma_content')
        .select(selectList)
        .eq('collection', 'reading_progress')
        .range(from, from + pageSize - 1);
      if (error) throw error;
      if (!data || data.length === 0) break;
      all = all.concat(data);
      if (data.length < pageSize) break;
      from += pageSize;
    }

    response.setHeader('Cache-Control', 'public, s-maxage=20, stale-while-revalidate=60');
    return response.status(200).json(all);
  } catch (error) {
    console.error('[Ranking] Erro:', error);
    response.setHeader('Cache-Control', 'no-store');
    return response.status(500).json({ error: error.message || 'Erro interno do servidor.' });
  }
}
