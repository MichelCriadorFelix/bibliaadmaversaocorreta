import { useState, useCallback, useRef } from 'react';
import { db } from '../services/database';
import { EBDContent } from '../types';
import { generateChapterKey } from '../constants';
import { generateContent, GenerationProgress } from '../services/geminiService';
import { iniciar, progredir, AlvoAula } from '../services/geracao';
import { listarChaves, removerPerolasRepetidas } from '../api/_perolas.js';

// Contagem de palavras VISÍVEIS (sem a explicação oculta de [[termo|...]] nem o comando oculto de {{fonte|ref|...}})
const visibleWords = (t: string) => String(t)
    .replace(/\[\[([^\]|]+?)\|[^\]]*?\]\]/g, '$1')
    .replace(/\{\{([^}|]+?)\|([^}|]+?)(?:\|[^}]*?)?\}\}/g, '$1 $2')
    .replace(/^[#*>\-\s]+/gm, '').replace(/[*_`~]/g, '')
    .trim().split(/\s+/).filter(Boolean).length;

export const isPipelineMode = () => { try { return localStorage.getItem('adma_gerador_por_partes') !== '0'; } catch { return true; } };
export const setPipelineMode = (on: boolean) => { try { localStorage.setItem('adma_gerador_por_partes', on ? '1' : '0'); } catch {} };

export function useEbdData(onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void) {
    const [content, setContent] = useState<EBDContent | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [theologicalDensity, setTheologicalDensity] = useState(0);
    const [currentStatusMessage, setCurrentStatusMessage] = useState<string>('');
    const [validationPhase, setValidationPhase] = useState<'none' | 'structural' | 'theological' | 'final' | 'retention' | 'releasing'>('none');
    const [validationLog, setValidationLog] = useState<string[]>([]);
    
    const pendingContentBuffer = useRef<EBDContent | null>(null);
    const commitLockRef = useRef<boolean>(false);

    // Só a requisição mais recente pode atualizar a tela (evita o capítulo antigo sobrescrever o atual ao trocar rápido)
    const loadSeqRef = useRef(0);

    const loadContent = useCallback(async (book: string, chapter: number) => {
        const key = generateChapterKey(book, chapter);
        const mySeq = ++loadSeqRef.current;
        try {
            let atual: any = null;
            await db.entities.PanoramaBiblico.cached({ study_key: key }, res => {
                atual = res[0] || null;
                if (mySeq === loadSeqRef.current) setContent(atual); // resposta velha: descarta
            });
            return atual;
        } catch (err) {
            if (mySeq !== loadSeqRef.current) return null;
            onShowToast("Erro ao conectar com o acervo teológico.", "error");
            return null;
        }
    }, [onShowToast]);

    const handleGenerate = useCallback((
        book: string, 
        chapter: number, 
        customInstructions: string, 
        _theologicalDensity: number, 
        activeTab: 'student' | 'teacher', 
        depthLevel: string = 'padrao', 
        targetPages: number = 5, 
        thinkingLevel: string = 'medium'
    ) => {
        const alvo: AlvoAula = { tipo: 'lesson', modo: activeTab, book, chapter };
        const conteudoNaTela = content;
        iniciar(alvo, async (genId) => {
        const setTheologicalDensity = (percent: number) => progredir(alvo, genId, { percent });
        const setCurrentStatusMessage = (msg: string) => progredir(alvo, genId, { msg });
        const addLog = (linha: string) => progredir(alvo, genId, { linha });
        setTheologicalDensity(5);
        setCurrentStatusMessage('Iniciando comunicação com pool de IA...');
        addLog("🚀 Iniciando motor Magnum Opus v116...");
        addLog(`📐 Target: ${targetPages * 600} words (${targetPages} páginas - ${activeTab === 'student' ? 'Manuscrito Aluno' : 'Guia do Mestre'})`);

            const key = generateChapterKey(book, chapter);
            const existing = (await db.entities.PanoramaBiblico.filter({ study_key: key }))[0];
            const taskType = activeTab === 'teacher' ? 'teacher_ebd' : 'ebd';
            
            let prompt = '';
            if (activeTab === 'teacher') {
                const studentText = (conteudoNaTela?.study_key === key ? conteudoNaTela?.student_content : '') || existing?.student_content || '';
                if (studentText && studentText.trim().length > 100) {
                    prompt = `LIVRO: ${book} | CAPÍTULO: ${chapter}\n\nAULA DO ALUNO (MANUSCRITO BASE):\n"""\n${studentText}\n"""`;
                    if (customInstructions) {
                        prompt += `\n\nINSTRUÇÕES ADICIONAIS DO PROFESSOR: ${customInstructions}`;
                    }
                } else {
                    prompt = customInstructions ? `${book} ${chapter}\n\nInstruções Adicionais: ${customInstructions}` : `${book} ${chapter}`;
                }
            } else {
                prompt = customInstructions ? `${book} ${chapter}\n\nInstruções Adicionais: ${customInstructions}` : `${book} ${chapter}`;
            }

            let res: any;
            if (activeTab === 'student' && isPipelineMode()) {
                // GERAÇÃO POR PARTES: planejador -> escritor 1 -> escritor 2 -> revisor (código). Sem troca automática de modelo.
                const ctx = { book, chapter, depthLevel, targetPages: targetPages.toString(), thinkingLevel };
                const stage = (from: number, to: number, label: string) => (prog: GenerationProgress) => {
                    setTheologicalDensity(Math.round(from + (to - from) * Math.min(100, prog.percent) / 100));
                    setCurrentStatusMessage(`${label}: ${prog.message}`);
                };
                const log = addLog;

                log('🧭 Fase 1/4: planejador lendo o capítulo e pesando as porções...');
                const planRaw: any = await generateContent(prompt, null, true, 'ebd_plan', ctx, stage(3, 22, 'Planejador'));
                const planStr = (typeof planRaw === 'string' ? planRaw : (planRaw?.text || '')).replace(/```(?:json)?/gi, '');
                let plan: any;
                try { plan = JSON.parse(planStr.slice(planStr.indexOf('{'), planStr.lastIndexOf('}') + 1)); } catch { plan = null; }
                if (!plan || !Array.isArray(plan.topicos) || plan.topicos.length < 2) {
                    throw new Error('O planejador não devolveu um plano válido. Tente de novo (o modelo escolhido foi mantido).');
                }
                log(`📋 Plano: ${plan.topicos.length} tópicos (${plan.topicos.map((t: any) => `${t.n}:${t.papel}:${t.meta}`).join(' | ')})`);

                const splitAt = Math.ceil(plan.topicos.length / 2);
                log('✍️ Fase 2/4: escritor, parte 1 (introdução e primeiros tópicos)...');
                const p1Raw: any = await generateContent(JSON.stringify({ plan, part: 1, splitAt, teacherPrompt: customInstructions || '' }), null, true, 'ebd_part', ctx, stage(22, 55, 'Escritor parte 1'));
                const p1 = (typeof p1Raw === 'string' ? p1Raw : (p1Raw?.text || '')).trim();
                if (p1.length < 800) throw new Error('A parte 1 saiu curta demais. Tente de novo.');

                log('✍️ Fase 3/4: escritor, parte 2 (tópicos finais, gancho e Tipologia)...');
                const p2Raw: any = await generateContent(JSON.stringify({ plan, part: 2, splitAt, prevTail: p1.slice(-1800), perolasUsadas: listarChaves(p1), teacherPrompt: customInstructions || '' }), null, true, 'ebd_part', ctx, stage(55, 90, 'Escritor parte 2'));
                const p2 = (typeof p2Raw === 'string' ? p2Raw : (p2Raw?.text || '')).trim();
                if (p2.length < 500) throw new Error('A parte 2 saiu curta demais. Tente de novo.');

                const semRepetidas = removerPerolasRepetidas(p1 + '\n\n' + p2);
                res = semRepetidas.texto;
                if (semRepetidas.removidas.length) log(`🧹 Revisor: ${semRepetidas.removidas.length} Pérola(s) repetida(s) removida(s).`);

                // Fase 4: revisor por código (conta palavras visíveis por seção e confere requisitos)
                setCurrentStatusMessage('Revisor: conferindo volume por seção e requisitos...');
                const secs = String(res).split(/(?=^#{1,3} )/m);
                const total = visibleWords(res);
                const minW = targetPages * 600 * 0.965, maxW = targetPages * 600 * 1.035;
                log(`🔎 Revisor: ${total} palavras visíveis (meta ${Math.round(minW)} a ${Math.round(maxW)}).`);
                plan.topicos.forEach((t: any) => {
                    const sec = secs.find(x => new RegExp('^##\\s*' + t.n + '\\.').test(x));
                    if (!sec) { log(`⚠️ Revisor: tópico ${t.n} não encontrado no texto.`); return; }
                    const w = visibleWords(sec);
                    if (w < t.meta * 0.75 || w > t.meta * 1.3) log(`⚠️ Revisor: tópico ${t.n} (${t.papel}) saiu com ${w} palavras, meta ${t.meta}.`);
                });
                if (total < minW || total > maxW) log(`⚠️ Revisor: total fora da faixa (${total}).`);
                if (!/###\s*TIPOLOGIA/.test(res)) log('⚠️ Revisor: Tipologia ausente.');
                if (/^\|.*\|\s*$/m.test(res)) log('⚠️ Revisor: há tabela no texto.');
            } else {
                res = await generateContent(
                    prompt, 
                    null, 
                    true, 
                    taskType, 
                    { book, chapter, depthLevel, targetPages: targetPages.toString(), thinkingLevel },
                    (prog: GenerationProgress) => {
                        setTheologicalDensity(prog.percent);
                        setCurrentStatusMessage(prog.message);
                    }
                );
            }

            if (!res || (typeof res === 'string' && res.length < 500)) {
                throw new Error("Conteúdo insuficiente retornado (Falha de Volume).");
            }

            let clean = typeof res === 'string' ? res.trim() : JSON.stringify(res);
            if (clean.startsWith('{"text":')) { try { clean = JSON.parse(clean).text; } catch(e){} }
            if (clean.startsWith('```')) clean = clean.replace(/```[a-z]*\n|```/g, '');
            
            // relê antes de gravar: outra geração pode ter salvo a outra aba enquanto esta rodava
            const atual = (await db.entities.PanoramaBiblico.filter({ study_key: key }))[0];
            const newContent: EBDContent = atual ? { ...atual } : {
                study_key: key,
                book,
                chapter,
                title: `Panorama de ${book} ${chapter}`,
                outline: [],
                student_content: '',
                teacher_content: '',
            };

            if (activeTab === 'student') {
                newContent.student_content = removerPerolasRepetidas(clean).texto;
            } else {
                newContent.teacher_content = clean;
            }
            (newContent as any).gen_id = genId;

            setCurrentStatusMessage('Gravando manuscrito no acervo bíblico...');
            setTheologicalDensity(95);

            if (atual?.id) {
                await db.entities.PanoramaBiblico.update(atual.id, newContent);
                return { ...newContent, id: atual.id };
            }
            return await db.entities.PanoramaBiblico.create(newContent as EBDContent);
        });
    }, [content]);

    const finalizeGeneration = useCallback(async (book: string, chapter: number) => {
        if (pendingContentBuffer.current && !commitLockRef.current) {
            commitLockRef.current = true;
            const key = generateChapterKey(book, chapter);
            const existing = (await db.entities.PanoramaBiblico.filter({ study_key: key }))[0] || {};
            
            try {
                if (existing.id) await db.entities.PanoramaBiblico.update(existing.id, pendingContentBuffer.current);
                else await db.entities.PanoramaBiblico.create(pendingContentBuffer.current);
                
                await loadContent(book, chapter);
                setValidationPhase('releasing');
                onShowToast('Manuscrito Pérola de Ouro v116.0 Liberado!', 'success');
                setIsGenerating(false);
            } catch (e) {
                console.error("Erro no commit final:", e);
                commitLockRef.current = false;
            }
        }
    }, [loadContent, onShowToast]);

    return {
        content,
        setContent,
        isGenerating,
        setIsGenerating,
        theologicalDensity,
        setTheologicalDensity,
        currentStatusMessage,
        setCurrentStatusMessage,
        validationPhase,
        setValidationPhase,
        validationLog,
        setValidationLog,
        loadContent,
        handleGenerate,
        finalizeGeneration
    };
}
