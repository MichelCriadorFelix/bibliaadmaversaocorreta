# Como funciona o gerador de aulas (Painel de Controle Magnum Opus)

Atualizado em 20/12/2026. Tudo abaixo descreve o código atual em `main`.

## 1. Caminho de uma aula

1. Você configura o painel (`components/panorama/PanoramaAdminPanel.tsx`) e clica em **Gerar Novo** ou **Atualizar IA**.
2. `hooks/usePanoramaView.ts` (`handleGenerateThematic`, `upgradeEbd`, `upgradeThematic`) chama `generateContent()` em `services/geminiService.ts`, passando: `depthLevel`, `targetPages`, `thinkingLevel`, instruções customizadas e o tema/capítulo.
3. O modelo vem do seletor de modelo do app (guardado no navegador, chave `adma_ai_model`). O servidor nunca troca de modelo sozinho.
4. `POST /api/gemini` (`api/gemini.js`, Vercel, limite 300 s) monta o prompt, escolhe uma chave do pool e chama o Google.
5. O texto volta, passa por limpeza (tabelas, blocos de código, termos em inglês, Zaqueu/Zacarias) e pela **conferência de citações contra a Bíblia ACF** do Supabase.
6. O app grava a aula no Supabase.

## 2. Botões e o que cada um muda de verdade

| Botão | O que chega ao servidor | Efeito real |
|---|---|---|
| Profundidade Padrão / Estendido / Profundo | `depthLevel` | Troca o bloco de instruções do prompt (essencial, mais contexto, análise exaustiva com idiomas originais). Não muda o orçamento de raciocínio. |
| Nível de Raciocínio Mínimo / Baixo / Médio / Máximo | `thinkingLevel` | Ver tabela do item 3. |
| Páginas (2 a 10) | `targetPages` | `buildPageBudgetPlan` calcula o teto de palavras (páginas × 600) e o `maxOutputTokens`. O prompt manda respeitar esse teto. |
| Instruções customizadas | `customInstructions` | Entram no prompt como ordem do professor. Referências bíblicas citadas nelas (ex.: "Hebreus 11") fazem o servidor anexar o texto ACF dessas passagens. |
| Modelo (seletor) | `model` | Gemini 4 Hydrogen, 3.8 Flash ou 2.5 Flash (padrão). |

## 3. Raciocínio por modelo

O Gemini 2.5 usa **orçamento de tokens**; o 3.x e o Hydrogen usam **nível** (não aceitam orçamento).

| Botão | 2.5 Flash (orçamento) | 3.8 Flash e Hydrogen (nível) |
|---|---|---|
| Mínimo | 1.024 | LOW |
| Baixo | 4.096 | LOW |
| Médio | 12.288 | MEDIUM |
| Máximo (padrão do painel) | 24.576 | HIGH |

- O raciocínio conta dentro do limite de saída. Saída máxima: 2.5 = palavras×3 + raciocínio + 8.192 (teto 65.536); 3.x e Hydrogen = 65.536 nas aulas.
- 3.x e Hydrogen: temperature/topP/topK são removidos (dão erro 400). Hydrogen aceita low/medium/high (e xhigh no Google, não usado aqui); "minimal" dá erro, por isso o app nunca o envia.
- Tempo máximo por chave nas aulas: 230 s.

## 4. Pool de chaves e erros

- Cerca de 43 chaves. Estado em `gemini_key_state` (Supabase): descanso temporário (`exhausted_until`), cota diária (`daily_exhausted_date`) e bloqueio por modelo (linhas `hash|modelo`, 24 h, quando o Google responde 404 "modelo indisponível para esta chave").
- **429 / cota:** a chave descansa 60 s (ou o tempo que o Google informar); cota diária bloqueia a chave até o dia seguinte. A cota diária do Google zera à meia-noite do Pacífico (cerca de 05h de Brasília); o app usa essa mesma data.
- **503 / alta demanda:** vale para o MODELO inteiro, não para a chave. A chave não é punida. Em aulas o app espera (10 s, 15 s, 22 s... até 60 s) e tenta de novo o mesmo modelo por até 9 minutos, mostrando a contagem na tela.
- **Timeout:** a chave não é punida; passa para a próxima.
- **Chave inválida:** bloqueada por 24 h.

## 5. Progresso na tela (real)

Nas aulas o app pede `stream: true`. O servidor responde em linhas JSON (NDJSON) com eventos reais:

- `attempt`: conectou ao modelo com a chave N.
- `attempt_failed`: a chave falhou e o motivo (503, 429, timeout, 404...).
- `progress`: fase `thinking` (raciocinando; no 2.5 e 3.8 mostra caracteres de raciocínio) ou `writing` (palavras já escritas), e `validating`.
- `note`: aviso, por exemplo, se o modelo terminou por `MAX_TOKENS` (resposta cortada).
- `result` ou `error`: final.

A barra usa números reais: raciocínio ocupa 10 a 30%; escrita vai de 30 a 88% conforme palavras escritas ÷ palavras-alvo; validação das citações 90%; gravação 95%; concluído 100%. Entre eventos só o contador de segundos corre. No Hydrogen o Google não devolve resumo do raciocínio, então a fase de raciocínio mostra só "raciocinando" e os segundos, sem número de caracteres.

Fora das aulas (chat, sugestões, dicionário) não há stream.

## 6. Citações bíblicas

- Para aulas temáticas, o servidor lê as referências das instruções/prompt/tema e anexa o texto ACF dessas passagens como base obrigatória; capítulos inteiros ("Hebreus 11", "Apocalipse 21 e 22") entram, até 8 capítulos / 26 mil caracteres.
- O prompt proíbe citar de memória e manda referências em texto simples entre parênteses, nunca dentro de `[[ ]]`.
- Depois da geração, `groundQuotes` confere as aspas contra a ACF e corrige as diferentes.

## 7. Limitações conhecidas

- Os prompts das aulas de capítulo mandam usar muitas caixas `[[termo | explicação]]` (nomes, lugares, termos). Em aula temática isso pode exagerar; a regra nova proíbe `[[ ]]` em referências, mas o volume de glossário continua sendo decisão do prompt.
- O 503 do Google não depende do app: se o modelo estiver sobrecarregado, o app espera e tenta de novo, mas pode não conseguir.
- Limites por minuto/dia de 3.8 e Hydrogen não são publicados pelo Google.
- Em 20/12/2026 o único erro nos logs da Vercel das últimas 23 h foi um "Task timed out after 300 seconds" em `/api/gemini` (23h16 de Brasília), compatível com o código antigo, que podia somar várias chaves lentas acima do limite de 300 s.

## 8. Tokens de entrada e plano gratuito

- A entrada (instruções do motor + texto bíblico ACF + texto-base) **não reduz o teto de saída** do Gemini (saída máxima 65.536). Ela conta no limite de tokens por minuto do plano gratuito, somada ao raciocínio e à saída da mesma chamada.
- Para ficar enxuto: texto ACF anexado limitado a 14 mil caracteres (até 6 capítulos) e texto-base de upgrade limitado a 40 mil caracteres.
- O servidor registra a entrada estimada (cerca de 3,2 caracteres por token) no log da Vercel e envia o número no primeiro evento de progresso.
- Chamada típica de aula de 5 páginas no 2.5 Flash: entrada de ~10 a 20 mil tokens + até 24.576 de raciocínio + ~9 mil de texto, bem abaixo de 250 mil tokens por minuto. Esse limite é uma estimativa do plano gratuito do 2.5 Flash; os de 3.8 e Hydrogen não são publicados.

## 9. Mapa de chaves por modelo (teste de 20/12/2026, ~01h Brasília)

Endpoint de diagnóstico: `/api/probe-keys?token=...&model=<id>` (token na variável `PROBE_TOKEN` da Vercel). Testa cada chave com uma chamada mínima, grava `hash|modelo` (bloqueio 24 h) em `gemini_key_state` para o que o Google nega, e põe 6 h de descanso nas chaves sem cota.

| Grupo | Chaves (variável, final) | Situação |
|---|---|---|
| Funcionam no 2.5 Flash (10) | API_KEY_2 wWeU, 4 mry8, 5 Eies, 6 TNS0, 19 r0Ko, 21 _4SU, 36 TQF4, 37 Nu5U, 45 sXAo, Biblia_ADMA_API Kp1E | 2.5 ok. No 3.8 e no Hydrogen responderam 503 ou timeout (sobrecarga do Google). |
| Só 3.8 e Hydrogen (17) | API_KEY_23, 24, 26, 28, 29, 33, 34, 35, 38, 39, 40, 41, 42, 43, 44, 46 e 9 (ver abaixo) | 2.5 devolve 404 "modelo indisponível". 3.8/Hydrogen alcançam o modelo, mas 503/timeout na hora do teste. |
| Projeto sem cota (15) | API_KEY_3, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 31, 32 | 429 na primeira chamada em TODOS os modelos. Em descanso de 6 h no app. |
| Sem uso | API_KEY_9 Lp_g (404 nos 3 modelos), API_KEY_25 pyMn (inválida) | Trocar ou remover. |

Leitura: o 2.5 só funciona em 10 chaves. As outras 17 só servem para 3.8/Hydrogen. O 503 acontece em chaves de qualquer grupo, então é sobrecarga do modelo no Google, não problema de chave.
