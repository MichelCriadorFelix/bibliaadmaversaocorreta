import React from 'react';
import { Plus, FolderPlus, Trash2, Edit, ChevronUp, ChevronDown, Lock, Unlock, Star, BookOpen, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { ThematicTheme, ThematicFolder, ThematicLesson } from '../../types';
import { CAPAS, capaDoTema, imagemCapa } from './capas';

interface ThematicManagerProps {
    isAdmin: boolean;
    themes: ThematicTheme[];
    activeTheme: ThematicTheme | null;
    folders: ThematicFolder[];
    lessons: ThematicLesson[];
    onNavigate: (mode: 'themes_list' | 'lessons_list' | 'lesson_content', theme?: ThematicTheme, lesson?: ThematicLesson) => void;
    onToggleStar: (theme: ThematicTheme) => void;
    onChangeCover: (theme: ThematicTheme, cover: string) => void;
    onDeleteTheme: (id: string) => void;
    onDeleteFolder: (id: string) => void;
    onDeleteLesson: (id: string) => void;
    onRenameLesson: (lesson: ThematicLesson) => void;
    onMoveLesson: (lesson: ThematicLesson, direction: 'up' | 'down') => void;
    onAddTheme: () => void;
    onAddFolder: () => void;
    onAddLesson: (folderId?: string) => void;
    newThemeTitle: string;
    setNewThemeTitle: (val: string) => void;
    newFolderTitle: string;
    setNewFolderTitle: (val: string) => void;
    newLessonTitle: string;
    setNewLessonTitle: (val: string) => void;
    userProgress: any;
}

export const ThematicManager: React.FC<ThematicManagerProps> = ({
    isAdmin,
    themes,
    activeTheme,
    folders,
    lessons,
    onNavigate,
    onToggleStar,
    onChangeCover,
    onDeleteTheme,
    onDeleteFolder,
    onDeleteLesson,
    onRenameLesson,
    onMoveLesson,
    onAddTheme,
    onAddFolder,
    onAddLesson,
    newThemeTitle,
    setNewThemeTitle,
    newFolderTitle,
    setNewFolderTitle,
    newLessonTitle,
    setNewLessonTitle,
    userProgress
}) => {
    const [expandedFolders, setExpandedFolders] = React.useState<Record<string, boolean>>({});

    const [escolhendo, setEscolhendo] = React.useState<string | null>(null);

    const toggleFolder = (folderId: string) => {
        setExpandedFolders(prev => ({ ...prev, [folderId]: !prev[folderId] }));
    };

    const campo = "flex-1 min-w-0 h-12 px-4 rounded-full bg-gray-50 dark:bg-[#100F0F] border border-gray-200 dark:border-[#33302F] text-sm dark:text-white outline-none focus:border-[#D9B66C]";
    const botaoOuro = "h-12 px-5 shrink-0 rounded-full font-bold text-[#2A1204] flex items-center justify-center active:scale-95";
    const ouro = { background: 'linear-gradient(135deg,#EBD49A,#C29B52)' };
    const caixaAdmin = "rounded-[18px] border border-dashed border-[#D9B66C] bg-white dark:bg-[#1F1C1B] p-3.5 space-y-2";
    const tituloAdmin = "font-cinzel font-bold text-sm text-[#8B6A1F] dark:text-[#D9B66C]";

    // Se não tiver tema ativo, mostra lista de temas
    if (!activeTheme) {
        return (
            <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {themes.map(theme => {
                        const isUnlocked = isAdmin || !theme.access_password || userProgress?.unlocked_themes?.[theme.id!] === theme.access_password;
                        const capa = capaDoTema(theme.title, theme.cover_style);
                        return (
                            <div key={theme.id} className="rounded-[20px] overflow-hidden border border-[#B8902F] shadow-lg">
                                <button type="button" onClick={() => onNavigate('lessons_list', theme)} className="relative block w-full h-[178px] overflow-hidden bg-[#1F1C1B] text-left active:scale-[0.98] transition-transform">
                                    <img src={imagemCapa(capa)} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                                    <span aria-hidden="true" className="absolute inset-1 rounded-[16px] border border-[#EBD49A]/35 pointer-events-none" />
                                    {theme.access_password && (
                                        <span aria-label={isUnlocked ? 'Liberado' : 'Com senha'} className="absolute top-2 right-2 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white">
                                            {isUnlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                                        </span>
                                    )}
                                    <span className="absolute inset-x-0 bottom-0 px-3.5 pt-10 pb-3 block" style={{ background: 'linear-gradient(rgba(10,6,6,0),rgba(10,6,6,.92))' }}>
                                        <strong className="block font-cinzel font-extrabold text-[17px] leading-snug text-[#F6E2AE]" style={{ textShadow: '0 2px 6px #000' }}>{theme.title}</strong>
                                        <span className="text-[11px] text-[#EDE3D6]">{new Date(theme.created_at).toLocaleDateString()} · toque para abrir</span>
                                    </span>
                                </button>
                                {isAdmin && (
                                    <div className="flex gap-2 p-2 bg-white dark:bg-[#1F1C1B] border-t border-dashed border-[#6B5630]">
                                        <button onClick={() => onToggleStar(theme)} className="flex-1 h-11 rounded-full border border-[#6B5630] text-xs font-bold dark:text-white flex items-center justify-center gap-1.5">
                                            <Star className={`w-4 h-4 ${theme.is_starred ? 'fill-current text-[#D9B66C]' : ''}`} /> {theme.is_starred ? 'Em destaque' : 'Destacar'}
                                        </button>
                                        <button onClick={() => onDeleteTheme(theme.id!)} className="flex-1 h-11 rounded-full border border-red-700/60 text-xs font-bold text-red-600 dark:text-red-400 flex items-center justify-center gap-1.5">
                                            <Trash2 className="w-4 h-4" /> Excluir
                                        </button>
                                    </div>
                                )}
                                {isAdmin && (
                                    <div className="px-2 pb-2 bg-white dark:bg-[#1F1C1B]">
                                        <button type="button" aria-expanded={escolhendo === theme.id} onClick={() => setEscolhendo(escolhendo === theme.id ? null : theme.id!)} className="w-full h-11 rounded-full border border-[#6B5630] text-xs font-bold dark:text-white flex items-center justify-center gap-1.5">
                                            <ImageIcon className="w-4 h-4" /> {escolhendo === theme.id ? 'Fechar capas' : 'Trocar capa'}
                                        </button>
                                        {escolhendo === theme.id && (
                                            <div className="grid grid-cols-3 gap-2 pt-2">
                                                {CAPAS.map(c => (
                                                    <button key={c.id} type="button" aria-pressed={capa === c.id} onClick={() => { setEscolhendo(null); onChangeCover(theme, c.id); }} className={`rounded-xl overflow-hidden border-2 ${capa === c.id ? 'border-[#D9B66C]' : 'border-transparent'}`}>
                                                        <img src={imagemCapa(c.id)} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover" />
                                                        <span className="block py-1 text-[11px] font-bold text-gray-700 dark:text-gray-200">{c.nome}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {isAdmin && (
                    <div className={caixaAdmin}>
                        <h3 className={tituloAdmin}>Nova série temática (só admin)</h3>
                        <div className="flex gap-2">
                            <input value={newThemeTitle} onChange={(e) => setNewThemeTitle(e.target.value)} placeholder="Título da série" aria-label="Título da série" className={campo} />
                            <button onClick={onAddTheme} className={botaoOuro} style={ouro}>Criar</button>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    const aulas = (lista: ThematicLesson[]) => lista.map(lesson => (
        <LessonCard
            key={lesson.id}
            lesson={lesson}
            isAdmin={isAdmin}
            onNavigate={onNavigate}
            onDelete={onDeleteLesson}
            onRename={onRenameLesson}
            onMove={onMoveLesson}
            isCompleted={userProgress?.thematic_read?.includes(lesson.id!)}
        />
    ));

    // Se tiver tema ativo, mostra lista de aulas e pastas
    return (
        <div className="space-y-3">
            <div className="rounded-[18px] p-4 text-white" style={{ background: 'linear-gradient(135deg,#7F170F,#2A0805)' }}>
                <h2 className="font-cinzel font-extrabold text-xl leading-snug text-[#F6E2AE]">{activeTheme.title}</h2>
                <button onClick={() => onNavigate('themes_list')} className="mt-3 h-11 px-5 rounded-full border border-[#D9B66C] text-xs font-bold flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Voltar às séries</button>
            </div>

            {folders.map(folder => {
                const isExpanded = expandedFolders[folder.id!];
                return (
                    <div key={folder.id} className="space-y-2">
                        <div className="flex items-center gap-2 rounded-[18px] border border-[#C5A059]/50 bg-white dark:bg-[#1F1C1B] p-2">
                            <button type="button" aria-expanded={!!isExpanded} onClick={() => toggleFolder(folder.id!)} className="flex-1 min-w-0 min-h-[44px] flex items-center gap-2 px-2 text-left">
                                <BookOpen className="w-5 h-5 shrink-0 text-[#C5A059]" />
                                <strong className="flex-1 font-cinzel text-[15px] leading-snug text-gray-900 dark:text-[#EBD49A]">{folder.title}</strong>
                                {isExpanded ? <ChevronUp className="w-5 h-5 text-[#C5A059]" /> : <ChevronDown className="w-5 h-5 text-[#C5A059]" />}
                            </button>
                            {isAdmin && (
                                <>
                                    <button aria-label="Nova aula nesta pasta" onClick={() => {
                                        const title = window.prompt("Título da Aula nesta pasta:", newLessonTitle);
                                        if (title) {
                                            setNewLessonTitle(title);
                                            onAddLesson(folder.id);
                                        }
                                    }} className="w-11 h-11 rounded-full flex items-center justify-center border border-green-700/50 text-green-600 dark:text-green-400"><Plus className="w-4 h-4" /></button>
                                    <button aria-label="Excluir pasta" onClick={() => onDeleteFolder(folder.id!)} className="w-11 h-11 rounded-full flex items-center justify-center border border-red-700/50 text-red-600 dark:text-red-400"><Trash2 className="w-4 h-4" /></button>
                                </>
                            )}
                        </div>
                        {isExpanded && <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-3">{aulas(lessons.filter(l => l.folder_id === folder.id))}</div>}
                    </div>
                );
            })}

            {lessons.filter(l => !l.folder_id).length > 0 && (
                <div className="space-y-2">
                    <h3 className="font-cinzel font-bold text-sm mt-4 text-[#8B6A1F] dark:text-[#D9B66C]">Aulas Avulsas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">{aulas(lessons.filter(l => !l.folder_id))}</div>
                </div>
            )}

            {isAdmin && (
                <>
                    <div className={caixaAdmin}>
                        <h4 className={tituloAdmin}>Nova pasta</h4>
                        <div className="flex gap-2">
                            <input value={newFolderTitle} onChange={(e) => setNewFolderTitle(e.target.value)} placeholder="Nome da pasta" aria-label="Nome da pasta" className={campo} />
                            <button aria-label="Criar pasta" onClick={onAddFolder} className={botaoOuro} style={ouro}><FolderPlus className="w-5 h-5" /></button>
                        </div>
                    </div>
                    <div className={caixaAdmin}>
                        <h4 className={tituloAdmin}>Nova aula (fora de pasta)</h4>
                        <div className="flex gap-2">
                            <input value={newLessonTitle} onChange={(e) => setNewLessonTitle(e.target.value)} placeholder="Título da aula" aria-label="Título da aula" className={campo} />
                            <button aria-label="Criar aula" onClick={() => onAddLesson()} className={botaoOuro} style={ouro}><Plus className="w-5 h-5" /></button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

const LessonCard = ({ lesson, isAdmin, onNavigate, onDelete, onRename, onMove, isCompleted }: any) => {
    const acao = "flex-1 h-11 flex items-center justify-center";
    return (
        <div className="rounded-[18px] border border-gray-200 dark:border-[#33302F] bg-white dark:bg-[#1F1C1B] overflow-hidden">
            <button type="button" onClick={() => onNavigate('lesson_content', undefined, lesson)} className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform">
                <span className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-cinzel font-extrabold text-sm ${isCompleted ? 'bg-[#2C6A3D] text-white' : 'bg-[#7F170F] text-[#F6E2AE]'}`}>{lesson.order_index}</span>
                <span className="flex-1">
                    <strong className="block text-sm leading-snug text-gray-900 dark:text-[#F5F1EC]">{lesson.title}</strong>
                    {isCompleted && <span className="text-[11px] font-bold text-green-600 dark:text-[#7FD99A]">Concluída</span>}
                </span>
            </button>
            {isAdmin && (
                <div className="flex border-t border-dashed border-[#6B5630] text-gray-600 dark:text-gray-300">
                    <button aria-label="Subir" onClick={() => onMove(lesson, 'up')} className={acao}><ChevronUp className="w-4 h-4" /></button>
                    <button aria-label="Descer" onClick={() => onMove(lesson, 'down')} className={acao}><ChevronDown className="w-4 h-4" /></button>
                    <button aria-label="Renomear" onClick={() => onRename(lesson)} className={acao}><Edit className="w-4 h-4" /></button>
                    <button aria-label="Excluir" onClick={() => onDelete(lesson.id!)} className={`${acao} text-red-600 dark:text-red-400`}><Trash2 className="w-4 h-4" /></button>
                </div>
            )}
        </div>
    );
};
