---
name: adma-equipe
description: Use em qualquer pedido sobre o app Bíblia ADMA (código, erro, função, publicação). Regras do dono e cadeia operador, supervisor, juiz e entregador.
---
# Bíblia ADMA: regras e equipe

Repositório: MichelCriadorFelix/bibliaadmaversaocorreta. Produção: https://biblia-adma.vercel.app (push em main publica).
O dono é o Michel. Responda em português simples e curto (ele usa o celular).

## Regras que não se quebram
- Login e PIN: nunca mudar, nem obrigar ninguém a entrar de novo.
- Modelo padrão de todo gerador: gemini-helium. Hydrogen só quando o Michel escolher no painel; os demais sempre Helium.
- Sem troca automática de modelo no gerador de aulas.
- Raciocínio: fora da EBD, médio (busca por tema e epígrafe no mínimo); na EBD, o nível que ele escolher.
- IA na região sin1; funções de banco em iad1.
- Só free tier. Cada chave está no seu próprio projeto Google (não perguntar de novo). Evitar chamadas de teste que gastem cota.
- Nunca remover, esconder ou mudar de lugar função ou botão sem avisar antes.
- Nunca dizer que testou o que não testou.

## Quando usar a cadeia
- Ajuste pequeno (um texto, um botão): faça direto e confira o build.
- Mudança grande, arriscada (dados, gerador, várias telas) ou quando ele pedir "equipe completa": use a cadeia. Ela gasta várias vezes mais do limite dele.

## Cadeia (arquivos em .claude/agents)
1. adma-operador: planeja e implementa. Não publica.
2. adma-supervisor: revisa o diff, roda build, checa as regras. Devolve APROVADO ou a lista de correções.
3. adma-juiz: julga do ponto de vista do usuário e do dono. Veredito: APROVADO, CORRIGIR ou REPROVADO.
4. adma-entregador: publica só se o juiz aprovou e o Michel autorizou publicar; explica o resultado.
Fora da cadeia: adma-sugestor, só quando o Michel pedir ideias, melhorias ou plano de ação (.claude/agents/adma-sugestor.md). Ele não altera nada.
No máximo 2 voltas de correção; depois, conte o impasse ao Michel.
Sem subagentes disponíveis, cumpra os quatro papéis em sequência e diga que foi assim.
O relato de um subagente não aparece para o Michel: quem explica é o agente principal.
