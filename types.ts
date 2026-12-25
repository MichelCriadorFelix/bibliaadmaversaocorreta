
export interface Verse {
  number: number;
  text: string;
}

export type SourceMode = 'offline' | 'online' | 'cloud';

export interface BibleBook {
  name: string;
  abbrev: string;
  chapters: number;
  testament: 'old' | 'new';
}

export interface ReadingPlan {
  id: string;
  name: string;
  books: string[];
  description: string;
  estimatedDays: number;
}

export interface ActivePlan {
  planId: string;
  startDate: string; // ISO Date
  isCompleted: boolean;
  completedDate?: string;
}

export interface Highlight {
  id?: string;
  verse_key: string; // ex: genesis_1_1
  color: string; // hex code ou nome da classe tailwind
  date: string;
}

export interface QuizQuestion {
    id: string;
    text: string;
    options: string[];
    correctIndex: number;
    proofText: string; // O trecho exato da aula que comprova a resposta
    chapterRef?: string; // Ex: "Gênesis 8", "Salmo 23", "Mateus 5"
}

export interface QuizUnitRelease {
    is_visible: boolean;
    released_at?: string; // Data/hora exata em que foi liberado para esta unidade
    time_limit_minutes?: number; // Tempo para fazer nesta unidade (opcional)
}

export interface Quiz {
    id?: string;
    chapter_key: string; // ex: genesis_1
    type: 'class' | 'general'; // 'class' = 5 perguntas da aula, 'general' = avaliação de 10
    title: string;
    questions: QuizQuestion[];
    is_visible: boolean; // Controle do Admin para liberar (legado / padrão Sede)
    released_at?: string; // DATA/HORA EXATA DA LIBERAÇÃO (legado / padrão Sede)
    time_limit_minutes?: number; // Tempo para fazer (opcional)
    created_at: string;
    // Liberações independentes por congregação (Sede, Praça Gil, etc.)
    unit_releases?: {
        sede?: QuizUnitRelease;
        praca_gil?: QuizUnitRelease;
        [unitKey: string]: QuizUnitRelease | undefined;
    };
}

export interface ThematicTheme {
    id?: string;
    title: string;
    description: string;
    created_at: string;
    cover_style?: string; // Capa escolhida pelo admin (id em components/panorama/capas.ts)
    is_starred?: boolean; // Prioridade (Fixar no Topo)
    access_password?: string; // NOVA TRAVA DE SEGURANÇA
}

export interface ThematicFolder {
    id?: string;
    theme_id: string;
    title: string;
    created_at: string;
    order_index: number;
}

export interface ThematicLesson {
    id?: string;
    theme_id: string;
    folder_id?: string; // VINCULO COM A PASTA (OPCIONAL)
    title: string;
    order_index: number;
    content: string; // HTML/Markdown gerado pela IA
    is_published: boolean;
}

// NOVA INTERFACE PARA FREQUÊNCIA EBD
export interface EbdAttendanceHistory {
    date: string;
    status: 'P' | 'A' | 'F';
}

export interface EbdAttendanceState {
    p: number; // Total Presenças no período
    a: number; // Total Atrasos no período
    f: number; // Total Faltas no período
    last_status: 'P' | 'A' | 'F' | null; // O que foi marcado hoje/última vez
    last_updated: string; // Data YYYY-MM-DD para validar edição no mesmo dia
    history?: EbdAttendanceHistory[]; // Histórico detalhado
}

export interface QuizAttempt {
    quiz_id: string;
    questions: QuizQuestion[]; 
    answers: (number | null)[];
    current_index: number;
    score: number;
    is_finished: boolean;
    time_left?: number; // Tempo restante em segundos
    started_at: string;
    updated_at: string;
}

export interface UserProgress {
  user_email: string;
  user_name: string;
  password_pin?: string; 
  is_blocked?: boolean; 
  reset_requested?: boolean; 
  chapters_read: string[];
  total_chapters: number;
  last_book?: string;
  last_chapter?: number;
  active_plans?: ActivePlan[];
  ebd_read: string[]; 
  total_ebd_read?: number; 
  // Novo campo para rastrear aulas temáticas lidas (IDs das lessons)
  thematic_read?: string[];
  total_thematic_read?: number;
  // NOVO CAMPO DE FREQUÊNCIA
  ebd_attendance?: EbdAttendanceState;
  // NOVO: Séries temáticas desbloqueadas (ID do tema -> Senha usada)
  unlocked_themes?: Record<string, string>;
  highlights?: Highlight[];
  quiz_points?: number; // Pontos acumulados no Quiz
  quizzes_taken?: string[]; // IDs dos quizzes já realizados
  quiz_attempts?: Record<string, QuizAttempt>; // NOVO: Rastreio de tentativas em andamento
  role?: string; // Papel do usuário (e.g., admin)
  church_unit?: 'sede' | 'praca_gil'; // Sede (Vilar dos Teles) ou Congregação (Praça Gil)
  id?: string;
  created_at?: string;
}

export interface ChapterMetadata {
  id?: string;
  chapter_key: string;
  title: string;
  subtitle: string;
}

export interface Commentary {
  id?: string;
  book: string;
  chapter: number;
  verse: number;
  verse_key: string;
  commentary_text: string;
}

export interface DictionaryWord {
  original: string;
  transliteration: string;
  portuguese: string;
  polysemy: string;
  etymology: string;
  grammar: string;
  contextual_meaning?: string; // NOVO: Sentido aplicado neste verso (Exegese)
  exegetical_note?: string; // NOVO: Nota sobre a escolha da palavra (Profundidade Teológica)
}

export interface DictionaryEntry {
  id?: string;
  verse_key: string;
  book: string;
  chapter: number;
  verse: number;
  original_text: string;
  transliteration: string;
  key_words: DictionaryWord[];
}

export interface EBDContent {
  id?: string;
  study_key: string;
  book: string;
  chapter: number;
  title: string;
  outline: string[];
  student_content: string;
  teacher_content: string;
  last_generated_part?: number;
}

export interface Devotional {
  cena?: string;
  id?: string;
  date: string;
  title: string;
  reference: string;
  verse_text: string;
  body: string;
  prayer: string;
  summary: string;
  is_published: boolean;
}

export interface PrayerRequest {
  id?: string;
  user_name: string;
  user_email: string;
  request_text: string;
  date: string; 
  prayer_count: number;
  praying_users?: string[]; // Lista de emails de quem vai orar
  category: 'saude' | 'familia' | 'espiritual' | 'financeiro' | 'outros';
  church_unit?: 'sede' | 'praca_gil';
}

export interface Announcement {
  id?: string;
  title: string;
  message: string;
  date: string;
  author: string;
  priority: 'alta' | 'normal';
  church_unit?: 'sede' | 'praca_gil' | 'geral';
}

export interface ContentReport {
  id?: string;
  type: 'commentary' | 'dictionary' | 'other';
  reference_text: string; 
  report_text: string;
  user_name?: string; 
  date: string;
  status: 'pending' | 'resolved';
}

export interface AppConfig {
    id: string; 
    theme: {
        primaryColor: string;
        secondaryColor: string;
        appName: string;
    };
    features: {
        enableRanking: boolean;
        enableDevotional: boolean;
        enablePlans: boolean;
        enableMessages: boolean;
    };
    auth: {
        requirePasswordLogin: boolean; 
        adminPassword?: string;
    };
}

export interface DynamicModule {
    id: string;
    type: 'quiz' | 'page' | 'link';
    title: string;
    description: string;
    iconName: string; 
    accessLevel: 'public' | 'admin' | 'login';
    data: any; 
}

// Added AssistenteMessage for AI Assistant functionality
export interface AssistenteMessage {
    role: 'user' | 'model';
    text: string;
    action?: {
        type: 'navigate';
        target: 'panorama' | 'reader';
        book: string;
        chapter: number;
    };
}
