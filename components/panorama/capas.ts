// Capas das séries temáticas: imagens WebP pequenas em public/art/capas.
export const CAPAS: { id: string; nome: string; palavras?: RegExp }[] = [
  // A ordem importa: os assuntos específicos vêm antes dos gerais.
  // As palavras são comparadas com o título em minúsculas e sem acentos.
  { id: 'teologia', nome: 'Livros', palavras: /teologia/ },
  { id: 'ebd', nome: 'Púlpito', palavras: /\bebd\b|escola biblica/ },
  { id: 'formosa', nome: 'Porta Formosa', palavras: /formosa|paralitico/ },
  { id: 'impossivel', nome: 'Túmulo vazio', palavras: /impossivel|milagre|ressurrei/ },
  { id: 'familia', nome: 'Cordão', palavras: /familia|casamento|\bcasal\b|\blar\b/ },
  { id: 'concilios', nome: 'Concílio', palavras: /concili/ },
  { id: 'dispensacoes', nome: 'Arcos', palavras: /dispensa/ },
  { id: 'historia', nome: 'Barco', palavras: /historia da igreja|reforma/ },
  { id: 'dons', nome: 'Velas', palavras: /\bdons\b|espirito|pentecost/ },
  { id: 'evangelho', nome: 'Cruz', palavras: /evangelho/ },
  { id: 'seara', nome: 'Seara', palavras: /missao|missoes|missiona|colheita|seara|servico|evangelismo/ },
  { id: 'pergaminho', nome: 'Pergaminho', palavras: /profec|profeta|apocalipse|antigo testamento|israel|moises/ },
  { id: 'jesus', nome: 'Coroa', palavras: /jesus|cristo|\bcruz\b|salvacao/ },
  { id: 'caminho', nome: 'Caminho', palavras: /\bvida\b|\bfe\b|discipul|santifica|oracao/ },
  { id: 'biblia', nome: 'Bíblia' },
];

export const imagemCapa = (id: string) => `/art/capas/${id}.webp`;

// Capa escolhida pelo administrador; senão, pelo assunto do título; senão, a Bíblia aberta.
export const capaDoTema = (titulo: string, escolhida?: string) => {
  if (escolhida && CAPAS.some(c => c.id === escolhida)) return escolhida;
  const t = (titulo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return CAPAS.find(c => c.palavras?.test(t))?.id ?? 'biblia';
};
