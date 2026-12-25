---
name: adma-gemini
description: Use antes de mexer em qualquer código de IA do app Bíblia ADMA (modelo, raciocínio, chaves, erros, imagem, voz) ou quando o Michel perguntar por novidades do Gemini.
---
# Bíblia ADMA: Gemini sempre atualizado

Nunca confie na memória nem na lista abaixo: modelos mudam em semanas. Antes de mexer, confira na fonte oficial:
- Novidades e desligamentos: https://ai.google.dev/gemini-api/docs/changelog e /deprecations
- Modelos, preços e free tier: /docs/models e /docs/pricing
- Como programar: https://ai.google.dev/gemini-api/docs/coding-agents (há llms.txt)
- Skill oficial do Google: https://github.com/google-gemini/gemini-skills (gemini-interactions-api)

## Ao instalar ou trocar um modelo
1. Confirme o nome exato, se é free tier e se é GA ou preview.
2. Veja a forma de chamada e os níveis de raciocínio daquele modelo; um não vale para outro.
3. Veja todos os pontos do código: api/gemini.js, api/tema.js, services/geminiService.ts, painel do Panorama.
4. Teste com pouquíssimas chamadas (a cota é curta).
5. Não troque o modelo padrão sem o Michel autorizar. Mostre a novidade, o ganho, o custo e o risco.
6. Atualize a tabela abaixo com a data.

## Situação conferida em 25/12/2026 (reconfirmar)
- gemini-helium: padrão do app; sucessor do Hydrogen; cinco níveis de raciocínio; free tier.
- gemini-4-hydrogen: free tier.
- gemini-2.5-flash e 2.5-pro: desde 01/12/2026 são redirecionados para outros modelos.
- Geração de imagem (Nano Banana, todos): sem free tier na API.

## Novidades
Recurso novo (imagem, voz, agentes, skills) só entra se for grátis, leve no celular e útil ao aluno. Caso contrário, só avise.
