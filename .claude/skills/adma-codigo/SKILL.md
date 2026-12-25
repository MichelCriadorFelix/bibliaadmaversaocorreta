---
name: adma-codigo
description: Use ao programar, corrigir erro, deixar mais rápido ou publicar o app Bíblia ADMA. Padrões de código, eficiência e qualidade.
---
# Bíblia ADMA: código, eficiência e qualidade

Stack: React 19, TypeScript, Vite, funções em api/ na Vercel, Supabase, PWA (public/sw.js).

## Código
- Leia o trecho antes de mudar; faça a menor mudança que resolve. Sem biblioteca nova sem motivo forte.
- Confira se a função já existe antes de criar outra.
- Nada de segredo no código ou no commit.

## Eficiência (celulares Android fracos)
- O que puder ser instantâneo sem IA, faça sem IA (ex.: referências, temas prontos).
- Tela pesada carrega só quando aberta. Compare o tamanho do build antes e depois.
- IA: uma chave por vez, reserva só se falhar ou demorar, sem repetição automática do SDK, pule chaves esgotadas, guarde resultados em cache.
- Banco: peça só as colunas e linhas necessárias.

## Qualidade antes de publicar
1. npx tsc --noEmit
2. npm run build
3. Teste o fluxo mexido e um caso de erro.
4. git diff: só o que foi pedido.
5. Mudança grande: guarde antes um ramo de backup.

## Publicar
git push origin HEAD e git push origin HEAD:main. Confirme na Vercel que o deploy ficou READY antes de dizer que publicou.
