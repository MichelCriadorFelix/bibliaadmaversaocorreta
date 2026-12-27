
/**
 * SERVIÇO GEMINI AI - ADMA EDITION
 * Adaptado para comunicação segura via proxy local.
 */

// Tipos de tarefas para seleção inteligente de modelo no servidor
export type TaskType = 'commentary' | 'dictionary' | 'devotional' | 'ebd' | 'metadata' | 'general' | 'teacher_ebd' | 'quiz_gen' | 'thematic_ebd' | 'assistente_chat' | 'tira_duvidas' | 'upgrade_ebd' | 'upgrade_teacher_ebd' | 'upgrade_thematic_ebd' | 'ebd_plan' | 'ebd_part' | 'get_bible_verses' | 'chapter_focus_suggestion' | 'thematic_focus_suggestion' | 'fetch_primary_source';

export interface GenerationProgress {
  percent: number;
  message: string;
  cycle?: number;
  attempt?: number;
  totalKeys?: number;
  stage?: 'connecting' | 'querying' | 'processing' | 'saving' | 'completed' | 'error';
}

export interface GenerationContext {
  book?: string;
  chapter?: number;
  verse?: number;
  depthLevel?: string;
  targetPages?: string;
  thinkingLevel?: string;
  themeTitle?: string;
  moduleTitle?: string;
  customInstructions?: string;
  existingContent?: string;
  relevanceWeight?: 'baixo' | 'medio' | 'alto';
  model?: string;
  onTextoParcial?: (texto: string) => void; // só no tira-dúvidas
}

// --- MODELO DE IA ESCOLHIDO PELO ADMIN (nunca troca sozinho) ---
export const AI_MODELS = [
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen', desc: 'Máxima qualidade teológica e obediência às regras (EBD Panorama e Temática). Recomendado: Raciocínio Médio (em Máximo pode demorar mais para começar).' },
  { id: 'gemini-helium', label: 'Gemini 4 Helium', desc: 'Geração 4 rápido e estável no Free Tier. Excelente equilíbrio entre qualidade, velocidade e menor chance de 503.' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', desc: 'Legado estável (funciona apenas nas chaves mais antigas do pool).' },
];
const AI_MODEL_STORAGE_KEY = 'adma_ai_model';
export const DEFAULT_AI_MODEL = 'gemini-helium';
export const DEFAULT_FAST_MODEL = 'gemini-helium';

export const getPreferredAiModel = (): string => {
  try {
    const v = localStorage.getItem(AI_MODEL_STORAGE_KEY);
    if (v && AI_MODELS.some(m => m.id === v)) return v;
  } catch {}
  return DEFAULT_AI_MODEL;
};
export const setPreferredAiModel = (id: string) => {
  try { localStorage.setItem(AI_MODEL_STORAGE_KEY, id); } catch {}
};
export const getAiModelLabel = (id: string) => AI_MODELS.find(m => m.id === id)?.label || id;

// Tarefas que seguem o modelo escolhido pelo admin (as demais usam o padrão estável)
const TASKS_FOLLOWING_PREFERRED_MODEL = ['ebd_plan', 'ebd_part', 'ebd', 'teacher_ebd', 'thematic_ebd', 'upgrade_ebd', 'upgrade_teacher_ebd', 'upgrade_thematic_ebd', 'dictionary', 'devotional'];

// --- GERENCIAMENTO INTELIGENTE DE QUARENTENA DE CHAVES (LOCALSTORAGE) ---
// Evita que o aplicativo insista em chaves que acabaram de bater cota (429) em gerações anteriores
const EXHAUSTED_CACHE_KEY = 'adma_gemini_exhausted_hashes_cache_v1';

interface ExhaustedRecord {
    hash: string;
    expiresAt: number;
}

const getCachedExhaustedHashes = (): string[] => {
    try {
        const raw = localStorage.getItem(EXHAUSTED_CACHE_KEY);
        if (!raw) return [];
        const records: ExhaustedRecord[] = JSON.parse(raw);
        const now = Date.now();
        const valid = records.filter(r => r && r.expiresAt > now);
        if (valid.length !== records.length) {
            localStorage.setItem(EXHAUSTED_CACHE_KEY, JSON.stringify(valid));
        }
        return valid.map(r => r.hash);
    } catch {
        return [];
    }
};

const saveExhaustedHashesToCache = (hashes: string[], ttlMs: number = 75000) => {
    try {
        if (!hashes || !Array.isArray(hashes) || hashes.length === 0) return;
        const raw = localStorage.getItem(EXHAUSTED_CACHE_KEY);
        const existing: ExhaustedRecord[] = raw ? JSON.parse(raw) : [];
        const now = Date.now();
        const map = new Map<string, number>();
        
        for (const r of existing) {
            if (r.expiresAt > now) map.set(r.hash, r.expiresAt);
        }
        for (const h of hashes) {
            map.set(h, now + ttlMs);
        }

        const updated: ExhaustedRecord[] = Array.from(map.entries()).map(([hash, expiresAt]) => ({
            hash,
            expiresAt
        }));
        localStorage.setItem(EXHAUSTED_CACHE_KEY, JSON.stringify(updated));
    } catch {}
};

/** A resposta começou a chegar e não terminou. Guarda o trecho recebido. */
export class RespostaIncompletaError extends Error {
  constructor(public parcial: string) {
    super('Resposta interrompida antes do fim.');
  }
}

export const generateContent = async (
  prompt: string, 
  jsonSchema?: any,
  isLongOutput: boolean = false,
  taskType: TaskType = 'general',
  context?: GenerationContext,
  onProgress?: (progress: GenerationProgress) => void,
  // Segundo plano: o servidor salva sozinho; antes de repetir um pedido, confere se já foi salvo
  bg?: { salvar: object; onSalvo: (item: any) => void; recuperar: (esperarAte: number) => Promise<boolean> }
) => {
    // 1. Carrega de antemão as chaves que bateram limite recentemente (em cooldown)
    const cachedExhausted = getCachedExhaustedHashes();
    const attemptedHashes = new Set<string>(cachedExhausted);
    const allRotationLogs: any[] = [];
    
    const isInteractive = ['assistente_chat', 'tira_duvidas', 'commentary', 'fetch_primary_source', 'metadata'].includes(taskType);
    // Aulas: se o Google estiver com alta demanda (503) no modelo escolhido, o app espera e tenta de novo o MESMO modelo
    // por até ~9 minutos (antes desistia em ~40 s). Tarefas rápidas mantêm o comportamento antigo.
    // Devocional: até 5 rodadas (teto de ~6 min) antes de mostrar erro; na alta demanda espera como nas aulas.
    const isDevotional = taskType === 'devotional';
    const maxClientCycles = ['tira_duvidas', 'commentary'].includes(taskType) ? 2 : isInteractive ? 3 : isDevotional ? 5 : 40;
    const heavyDeadline = Date.now() + 9 * 60 * 1000;
    const modelForRequest = context?.model || (TASKS_FOLLOWING_PREFERRED_MODEL.includes(taskType) ? getPreferredAiModel() : DEFAULT_FAST_MODEL);
    const cycleTimeoutMs = ['assistente_chat', 'metadata'].includes(taskType) ? 55000 : isInteractive ? 200000 : taskType === 'devotional' ? 135000 : 280000;
    let lastErrorMessage = "Falha na comunicação com o Professor Virtual.";
    let overloadCycles = 0; // ciclos seguidos em que TODAS as falhas foram "alta demanda" (503)

    onProgress?.({
        percent: 6,
        message: "Sorteando chave ativa no pool inteligente de IA...",
        stage: 'connecting',
        totalKeys: 43
    });

    for (let cycle = 1; cycle <= maxClientCycles; cycle++) {
        let progressTimer: any = null;
        const pedidoEm = Date.now();
        try {
            const attemptedCount = allRotationLogs.length;
            const startPct = Math.min(8 + Math.floor((attemptedCount / 43) * 72), 32);
            
            const subjectLabel = context?.themeTitle 
                ? `tema "${context.themeTitle}"` 
                : (context?.book ? `${context.book} ${context.chapter || ''}`.trim() : 'Passagem');

            const stageMessages = [`Enviando o pedido sobre ${subjectLabel} ao ${getAiModelLabel(modelForRequest)}...`];
            let currentPct = startPct;

            onProgress?.({
                percent: currentPct,
                message: cycle > 1 
                    ? `Balanceando carga para novo lote de IA... Analisando ${subjectLabel}` 
                    : stageMessages[0],
                stage: 'querying',
                cycle,
                attempt: cycle,
                totalKeys: 43
            });

            // Progresso REAL: em aulas o servidor devolve eventos (conexão, raciocínio, palavras escritas, validação).
            // Entre eventos, só o contador de segundos decorridos é atualizado (tempo real, sem percentual inventado).
            const isLessonStream = ['ebd_plan','ebd_part','ebd','teacher_ebd','thematic_ebd','upgrade_ebd','upgrade_teacher_ebd','upgrade_thematic_ebd'].includes(taskType) && !jsonSchema && !!onProgress;
            const targetWords = Math.max(600, (parseInt(String(context?.targetPages || '5'), 10) || 5) * 600);
            const cycleStart = Date.now();
            let lastRealPct = currentPct;
            let lastRealMsg = stageMessages[0];
            if (isLessonStream) {
                progressTimer = setInterval(() => {
                    const secs = Math.round((Date.now() - cycleStart) / 1000);
                    onProgress?.({ percent: lastRealPct, message: `${lastRealMsg} (${secs}s)`, stage: 'processing', cycle, attempt: cycle, totalKeys: 43 });
                }, 1000);
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), cycleTimeoutMs);
            
            // Enviamos batchSize amplo (15 chaves por ciclo serverless) para o servidor rotacionar imediatamente entre todas as chaves disponíveis
            // Tira-dúvidas: o texto chega aos poucos
            const onTexto = taskType === 'tira_duvidas' ? context?.onTextoParcial : undefined;
            let parcial = '';

            const response = await fetch('/api/gemini', {
                method: 'POST',
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt,
                    schema: jsonSchema,
                    taskType,
                    book: context?.book,
                    chapter: context?.chapter,
                    verse: context?.verse,
                    themeTitle: context?.themeTitle,
                    moduleTitle: context?.moduleTitle,
                    customInstructions: context?.customInstructions,
                    existingContent: context?.existingContent,
                    depthLevel: context?.depthLevel,
                    targetPages: context?.targetPages,
                    thinkingLevel: context?.thinkingLevel,
                    relevanceWeight: context?.relevanceWeight,
                    stream: isLessonStream || !!onTexto,
                    model: modelForRequest,
                    excludedKeyHashes: Array.from(attemptedHashes),
                    batchSize: 3,
                    salvar: bg?.salvar
                })
            });
            // (o relógio de progresso só para depois de ler o stream inteiro)

            const contentType = response.headers.get("content-type");
            let data: any = null;
            let streamOk = false;
            if (contentType && contentType.includes("application/x-ndjson") && response.body) {
                const reader = response.body.getReader();
                const decoder = new TextDecoder();
                let buf = '';
                const modelLabel = getAiModelLabel(modelForRequest);
                const handle = (ev: any) => {
                    if (ev.type === 'delta' || ev.type === 'reset') {
                        parcial = ev.type === 'delta' ? parcial + ev.text : '';
                        onTexto?.(parcial);
                        return;
                    }
                    if (ev.type === 'attempt') {
                        lastRealMsg = `Conectado ao ${modelLabel} com a chave final ${ev.keyTail} (tentativa ${allRotationLogs.length + ev.n} no total; ${ev.available ?? '?'} de ${ev.poolTotal ?? 43} chaves disponíveis). Aguardando o raciocínio começar`;
                        lastRealPct = Math.max(lastRealPct, 10);
                    } else if (ev.type === 'attempt_failed') {
                        lastRealMsg = `Chave final ${ev.keyTail} falhou: ${ev.reason}. Sorteando outra chave do pool`;
                    } else if (ev.type === 'overloaded_wait') {
                        lastRealMsg = `Google devolveu 503 (sobrecarga momentânea) para a chave final ${ev.keyTail}. Aguardando ${ev.seconds}s e tentando a mesma chave de novo (${ev.n}/${ev.max}) antes de dar como alta demanda`;
                    } else if (ev.type === 'progress') {
                        if (ev.phase === 'thinking') {
                            const tc = ev.thoughtChars || 0;
                            lastRealPct = Math.max(lastRealPct, 10 + Math.round((tc / (tc + 20000)) * 20));
                            lastRealMsg = tc > 0 ? `${modelLabel} raciocinando (${tc.toLocaleString('pt-BR')} caracteres de raciocínio)` : `${modelLabel} raciocinando`;
                            if (String(modelForRequest).startsWith('gemini-4')) lastRealMsg += ' — o Hydrogen pensa antes de escrever; Raciocínio Médio equilibra profundidade e agilidade';
                        } else if (ev.phase === 'writing') {
                            const w = ev.words || 0;
                            lastRealPct = Math.max(lastRealPct, 30 + Math.round(Math.min(1, w / targetWords) * 58));
                            lastRealMsg = `Escrevendo: ${w.toLocaleString('pt-BR')} de ~${targetWords.toLocaleString('pt-BR')} palavras`;
                        } else if (ev.phase === 'condensing') {
                            lastRealPct = Math.max(lastRealPct, 89);
                            lastRealMsg = `Passou do limite (${(ev.words || 0).toLocaleString('pt-BR')} palavras, meta até ${(ev.target || 0).toLocaleString('pt-BR')}). Enxugando o texto até a meta`;
                        } else if (ev.phase === 'expanding') {
                            lastRealPct = Math.max(lastRealPct, 89);
                            lastRealMsg = `Ficou curta (${(ev.words || 0).toLocaleString('pt-BR')} palavras, meta ~${(ev.target || 0).toLocaleString('pt-BR')}). Ampliando e aprofundando o texto até a meta`;
                        } else if (ev.phase === 'validating') {
                            lastRealPct = 90;
                            lastRealMsg = 'Texto recebido. Conferindo citações com a Bíblia ACF oficial';
                        }
                    } else if (ev.type === 'note') {
                        lastRealMsg = ev.message;
                    } else if (ev.type === 'result') {
                        data = ev; streamOk = true;
                    } else if (ev.type === 'error') {
                        data = ev;
                    }
                    onProgress?.({ percent: lastRealPct, message: lastRealMsg, stage: 'processing', cycle, attempt: cycle, totalKeys: 43 });
                };
                try {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;
                        buf += decoder.decode(value, { stream: true });
                        let nl;
                        while ((nl = buf.indexOf('\n')) >= 0) {
                            const line = buf.slice(0, nl).trim();
                            buf = buf.slice(nl + 1);
                            if (!line) continue;
                            try { handle(JSON.parse(line)); } catch { /* linha incompleta */ }
                        }
                    }
                } catch (e) {
                    // Caiu depois de já haver texto na tela: não repete sozinho, avisa que ficou incompleta
                    if (parcial) throw new RespostaIncompletaError(parcial);
                    throw e;
                }
                if (buf.trim()) { try { handle(JSON.parse(buf.trim())); } catch {} }
                if (parcial && !streamOk) throw new RespostaIncompletaError(parcial);
                if (streamOk && data.incompleta && onTexto) throw new RespostaIncompletaError(data.text);
                if (!data) data = { error: onTexto ? 'A conexão com o servidor foi interrompida antes do fim da resposta.' : 'A conexão com o servidor foi interrompida antes do fim da aula.' };
            } else if (contentType && contentType.includes("application/json")) {
                data = await response.json();
                // Resposta cortada sem nenhum trecho antes também não pode parecer completa
                if (onTexto && data?.incompleta) throw new RespostaIncompletaError(data.text || '');
            }
            clearTimeout(timeoutId);
            if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }

            if (data?.rotationLog && Array.isArray(data.rotationLog)) {
                allRotationLogs.push(...data.rotationLog);
            }

            if (data?.failedKeyHashes && Array.isArray(data.failedKeyHashes) && data.failedKeyHashes.length > 0) {
                data.failedKeyHashes.forEach((h: string) => attemptedHashes.add(h));
                saveExhaustedHashesToCache(data.failedKeyHashes, 75000); // Salva na quarentena por 75s
            }

            if ((streamOk || response.ok) && data?.text) {
                onProgress?.({
                    percent: 88,
                    message: "Resposta recebida! Estruturando exegese e validando manuscrito...",
                    stage: 'processing',
                    cycle,
                    attempt: allRotationLogs.length,
                    totalKeys: 43
                });

                // Sucesso! Log consolidado de todas as rodadas
                console.groupCollapsed(`🔄 ⚡ [Gemini Pool 43 Chaves - SUCESSO NA RODADA #${cycle}]`);
                allRotationLogs.forEach((logEntry: any, index: number) => {
                    const isSuccess = logEntry.status?.includes('SUCESSO');
                    const style = isSuccess 
                        ? "color: #33ff33; font-weight: bold; background: #002200; padding: 2px 4px; border-radius: 4px;"
                        : "color: #ffaa00; font-style: italic; background: #221100; padding: 2px 4px; border-radius: 4px;";
                    console.log(
                        `%c[Tentativa #${index + 1}] Chave: ${logEntry.key || logEntry.name} -> Status: ${logEntry.status}`,
                        style
                    );
                });
                console.groupEnd();

                if (data.salvo) bg?.onSalvo(data.salvo);
                const text = data.text;
                if (jsonSchema) {
                    try {
                        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
                        const parsed = JSON.parse(cleanJson);
                        onProgress?.({
                            percent: 100,
                            message: "Conteúdo estruturado com sucesso!",
                            stage: 'completed'
                        });
                        return parsed;
                    } catch (e) {
                        console.error("Erro ao processar JSON da IA:", text);
                        throw new Error("Erro de formatação na resposta da IA.");
                    }
                }

                onProgress?.({
                    percent: 100,
                    message: "Manuscrito concluído com sucesso!",
                    stage: 'completed'
                });
                return text;
            }

            // Se a resposta não foi OK, registra o erro e verifica se devemos tentar o próximo lote de chaves
            lastErrorMessage = data?.error || `Erro HTTP ${response.status}`;
            console.warn(`[Gemini Router] Ciclo #${cycle} concluído sem sucesso (${data?.rotationLog?.length || 0} chaves tentadas). Buscando próximo lote do pool...`);

            if (data?.canClientRetry === false && attemptedHashes.size >= (data?.poolTotal || 43)) {
                // Se já testou todas as chaves do pool na rodada atual, limpa o filtro de tentadas para permitir nova volta se ainda restarem ciclos
                attemptedHashes.clear();
            }

            // 503 "alta demanda" vale para o MODELO inteiro, não para a chave: insistir em mais chaves só gasta cota.
            const cycleLogs: any[] = Array.isArray(data?.rotationLog) ? data.rotationLog : [];
            const allOverloaded = cycleLogs.length > 0 && cycleLogs.every((l: any) => /503|UNAVAILABLE|high demand/i.test(String(l.status || '')));
            const serverSaysOverloaded = data?.overloaded === true || allOverloaded;
            overloadCycles = serverSaysOverloaded ? overloadCycles + 1 : 0;
            if (serverSaysOverloaded) lastErrorMessage = 'O Google está com alta demanda neste modelo agora (erro 503, vale para todas as chaves)';

            if (serverSaysOverloaded && isInteractive && overloadCycles >= 2) break;
            if (!isInteractive && Date.now() > heavyDeadline) break;
            if (isDevotional && Date.now() > heavyDeadline - 5.5 * 60 * 1000) break; // não abre rodada depois de 3,5 min

            if (serverSaysOverloaded && !isInteractive) {
                // Espera crescente (10 s, 15 s, 22 s ... até 60 s) e tenta de novo o mesmo modelo, sem trocar sozinho
                const waitMs = Math.min(60000, Math.round(10000 * Math.pow(1.5, overloadCycles - 1))) + Math.floor(Math.random() * 3000);
                const label = getAiModelLabel(modelForRequest);
                const started = Date.now();
                while (Date.now() - started < waitMs) {
                    const left = Math.ceil((waitMs - (Date.now() - started)) / 1000);
                    onProgress?.({
                        percent: Math.min(30 + overloadCycles, 60),
                        message: `Google com alta demanda no ${label}. Nova tentativa em ${left}s (tentativa ${overloadCycles + 1})...`,
                        stage: 'connecting',
                        cycle,
                        attempt: cycle,
                        totalKeys: 43
                    });
                    await new Promise(r => setTimeout(r, 1000));
                }
                continue;
            }

            // Intervalo antes do próximo ciclo: espaça as requisições por minuto
            await new Promise(resolve => setTimeout(resolve, 2000));

        } catch (error: any) {
            if (progressTimer) clearInterval(progressTimer);
            if (error instanceof RespostaIncompletaError) throw error;
            console.warn(`[Gemini Router] Exceção no ciclo #${cycle}:`, error.message);
            lastErrorMessage = error.message || lastErrorMessage;
            if (error.name === 'AbortError') {
                lastErrorMessage = "Tempo de resposta excedido para este lote de chaves.";
            }
            // Sem resposta (app em segundo plano, rede caiu): o servidor pode ainda estar gerando. Espera antes de repetir.
            const semResposta = error.name === 'AbortError' || error instanceof TypeError;
            if (bg && semResposta) {
                // Falhou na hora (sem internet): o pedido nem chegou ao servidor, então o erro aparece já
                if (error instanceof TypeError && Date.now() - pedidoEm < 3000) break;
                // O devocional pode levar uns 200 s no servidor; espera o registro antes de dar como perdido, sem pedir de novo
                const limite = taskType === 'dictionary' ? 270000 : 210000;
                if (await bg.recuperar(Math.max(pedidoEm + limite, Date.now() + 20000))) return null;
                break;
            }
            if (!isInteractive && Date.now() > heavyDeadline) break;
            if (isDevotional && Date.now() > heavyDeadline - 5.5 * 60 * 1000) break; // não abre rodada depois de 3,5 min
            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }

    // Se saiu do loop sem sucesso, exibe o log completo de todas as chaves testadas
    if (allRotationLogs.length > 0) {
        console.groupCollapsed(`🔄 ❌ [Gemini API Key Router - FALHA EM ${allRotationLogs.length} CHAVES TESTADAS]`);
        allRotationLogs.forEach((logEntry: any, index: number) => {
            console.log(
                `%c[Tentativa #${index + 1}] Chave: ${logEntry.key || logEntry.name} -> Status: ${logEntry.status}`,
                "color: #ff3333; font-weight: bold; background: #220000; padding: 2px 4px; border-radius: 4px;"
            );
        });
        console.groupEnd();
    }

    throw new Error(`Falha com o modelo ${getAiModelLabel(modelForRequest)} após testar ${allRotationLogs.length} chaves: ${lastErrorMessage}. Se persistir, escolha outro modelo no painel.`);
};

export const getStoredApiKey = (): string | null => "internal_proxy";
export const setStoredApiKey = (key: string) => {}; 
export const clearStoredApiKey = () => {};

/**
 * Busca de Fontes Primárias com tolerância a falhas, rotação de chaves e retry dinâmico.
 */
export const fetchPrimarySourceText = async (
    source: string,
    reference: string,
    hiddenCommand?: string
): Promise<string> => {
    const promptText = hiddenCommand 
        ? `Referência: ${source}, ${reference}. Instrução específica: ${hiddenCommand}` 
        : `${source}, ${reference}`;

    const cachedExhausted = getCachedExhaustedHashes();
    const attemptedHashes = new Set<string>(cachedExhausted);
    let lastError = "Falha ao consultar fonte primária no momento.";
    const maxCycles = 3; // Ciclos cobrindo o pool de chaves com rotação automática

    for (let cycle = 1; cycle <= maxCycles; cycle++) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 200000); // o servidor espera até 100 s por chave

            const response = await fetch('/api/gemini', {
                method: 'POST',
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    taskType: 'fetch_primary_source',
                    prompt: promptText,
                    excludedKeyHashes: Array.from(attemptedHashes),
                    batchSize: 12
                })
            });
            clearTimeout(timeoutId);

            const contentType = response.headers.get("content-type");
            let data: any = null;
            if (contentType && contentType.includes("application/json")) {
                data = await response.json();
            }

            if (data?.failedKeyHashes && Array.isArray(data.failedKeyHashes)) {
                data.failedKeyHashes.forEach((h: string) => attemptedHashes.add(h));
                saveExhaustedHashesToCache(data.failedKeyHashes, 75000);
            }

            if (response.ok && data?.text) {
                return data.text;
            }

            lastError = data?.error || `Erro HTTP ${response.status}`;
            if (data?.canClientRetry === false) {
                break;
            }

            // Pausa breve antes do próximo ciclo
            await new Promise(r => setTimeout(r, 200));
        } catch (e: any) {
            console.warn(`[PrimarySource] Falha na tentativa #${cycle}:`, e?.message);
            lastError = e?.message || 'Falha de conexão';
            await new Promise(r => setTimeout(r, 200));
        }
    }

    throw new Error(lastError);
};

