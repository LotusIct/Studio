# Vibe Studio

Projeto conceitual de portfólio de Michaela Galbiati sobre estratégia, design e experiência digital. A versão amplia a apresentação original em uma experiência de estúdio criativo navegável, com identidade editorial própria, composições geométricas originais e laboratório de briefing. Não é uma agência em operação nem representa clientes, campanhas reais, resultados comerciais ou promessas de eficácia.

## Páginas e jornadas

- `#/` — apresentação.
- `#/servicos` — oito disciplinas originais, filtráveis por estratégia, design e digital, com páginas detalhadas (ex.: `#/servicos/branding`).
- `#/projetos` — dez estudos autorais derivados dos temas do projeto original, com filtro e busca. Cada um tem página própria de desafio, abordagem, entregáveis propostos e limites (ex.: `#/projetos/fragmentos`).
- `#/processo` — cinco etapas da metodologia original reinterpretadas como fluxo demonstrativo.
- `#/briefing` — objetivo, fase, disciplinas e abrangência geram entregáveis, perguntas e pontos ilustrativos de complexidade. Permite ajustar seleções, aplicar recomendação por objetivo e baixar rascunho TXT no navegador; pontos não são horas, preço nem prazo. Rotas de serviços podem pré-selecionar uma disciplina.
- `#/sobre` — autoria, contexto e limites.

O roteamento por hash permite acesso direto em hospedagem estática. O briefing é calculado localmente, sem cadastro, envio, pagamento, contratação, armazenamento permanente ou solicitação de dados pessoais. Não há mídia externa, efeitos sonoros, fontes remotas ou reprodução de obras pré-existentes. Imagens e componentes históricos permanecem no Git, mas não são carregados nesta experiência.

## Rodar e testar

React/CRA com dependências existentes.

```sh
npm ci
npm start
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

A publicação usa `build/`.

- `src/App.js`: conteúdo, navegação, composições, briefing e geração de TXT.
- `src/App.css`: design responsivo, paleta de violeta, rosa e papel natural, acessibilidade por teclado.
- `src/index.js`: ponto de entrada.
- `src/App.test.js`: testes do briefing e interação.
- `public/index.html`: metadados.
