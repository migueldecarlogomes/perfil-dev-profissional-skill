# Portfólio

O modelo completo, em produção, está em `modelos/portfolio/`; os prints estão em `exemplos/portfolio-*.png`.

## Arquitetura

- **Stack:** Next.js (App Router) + React + TypeScript + Tailwind v4.
- **Export estático:** `output: "export"`, `trailingSlash: true` e `images.unoptimized: true` no `next.config.ts`.
- **Hospedagem:** GitHub Pages, no repositório `<usuario>.github.io`. O deploy é feito por Actions, com o modelo `modelos/scripts/deploy.yml`. Em Settings > Pages, escolha "GitHub Actions" como fonte.
- **Dados separados das telas**, em `src/data/`:
  - `perfil.ts`: nome, cargo, cidade, links, resumo, experiência e as "rotas" do bloco de API do topo;
  - `projetos.ts`: o tipo `Projeto`, com os campos abaixo;
  - `stack.ts`: cada tecnologia com slug, nome, categoria, ícone e textos de "como eu uso";
  - `en.ts`: tradução natural em inglês de `perfil`, `experiencia`, `rotasApi`, `categorias`, `projetos` e `stack`, usada pelo seletor `PT | EN` sem mexer nos arquivos base;
  - `contribuicoes.json` e `github.json`: gerados por script (veja `contribuicoes-ao-vivo.md`).
- **Campos de `Projeto`:** `slug`, `nome`, `logo`, `visibilidade` ("Público" | "Privado" | "Interno"), `tipo`, `periodo`, `resumo`, `problema`, `solucao[]`, `areas?[]` (entregas de estágio em grupos), `destaquesTecnicos[]`, `stack[]`, `links[]`, `observacao` e `contribuicoes`.
- **Páginas** (todas com `generateStaticParams`):
  - `/`: hero, "o que eu faço", projetos, stack e contribuições;
  - `/projetos/` e `/projetos/[slug]/`: título com logo, ficha (Tipo / Período / Código), problema, o que construí, decisões técnicas e, na lateral, "Feito com" e "Minhas contribuições";
  - `/stack/` e `/stack/[slug]/`: "Onde eu usei" (projetos) e "Também em …";
  - `/contribuicoes/`: calendário ao vivo, barras por mês e lista por projeto.
- **Componentes:**
  - `Idioma`: contexto cliente com `useSyncExternalStore` (padrão `"pt"` no build estático, sem erro de hidratação nem `setState` em `useEffect`), salva no `localStorage`, aceita `?lang=en` / `?lang=pt` na URL e atualiza `document.documentElement.lang`;
  - `LinhaProjeto`: linha larga e clicável com logo, nome, resumo e até 6 ícones;
  - `IconeTec`;
  - `Resposta`: abas de "rotas de API" falsas que mostram JSON colorido. É o elemento de assinatura para dev back-end;
  - `Calendario`;
  - `ContribuicoesAoVivo`;
  - `Barras`;
  - `Cabecalho` (com seletor discreto `PT | EN` que troca o botão Currículo/Resume para o PDF no idioma escolhido; o nome no topo volta para `/` nas páginas internas e leva ao GitHub quando já está na home) e `Rodape`.
- **Idioma (PT padrão + EN opcional):**
  - Português é o padrão no HTML estático; páginas que exportam `metadata` ou `generateStaticParams` ficam como Server Components e delegam a renderização traduzida para um `Conteudo.tsx` cliente na mesma pasta.
  - Mantenha os `id` das seções de `/stack/` (`#back-end`, `#banco-de-dados`, `#front-end`, `#ferramentas`) sempre nos slugs originais, para não quebrar os links do README do GitHub quando o site estiver em inglês.

## Design: o estilo é da pessoa

**O visual sai do bloco 6 de `entrevista.md`, nunca dos modelos.** Os modelos e os prints da skill entregam a arquitetura (páginas, dados, componentes, seletor de idioma, calendário) e o nível de acabamento. A cara do site (cores, fontes, layout do topo, elemento de assinatura) é escolhida com a pessoa, para que cada portfólio fique diferente.

- **Sem resposta de estilo, não desenhe.** Pergunte primeiro. Se a pessoa não souber, mostre 2 ou 3 direções em print, com a skill `frontend-design`.
- **Link ou print de referência:** use como inspiração de clima, cor e organização. Não copie o site, e diga o que aproveitou de cada referência.
- **"Quero igual ao portfólio X":** só quando a pessoa pedir e mandar o link ou o print. Use a estrutura e o acabamento e troque, por padrão, a cor de destaque e as fontes. Faça idêntico só se ela pedir de novo, deixando claro que vai ficar igual.
- **Tokens no `globals.css`:** troque todos (fundos, textos, linhas, destaque) pelos da direção escolhida. Os valores que vêm nos modelos são os do perfil de referência e não devem ficar no resultado.
- **Fontes:** escolha com a direção, carregadas com `next/font/google`. Uma para títulos e outra para texto bastam; uma monoespaçada só se houver código na tela.
- **Elemento de assinatura:** o bloco `Resposta` (JSON de API) dos modelos combina com back-end. Para outro cargo ou outro estilo, crie o elemento que faz sentido para a pessoa (um gráfico para dados, um protótipo para UX, um terminal para DevOps) ou nenhum.
- **Claro e escuro:** siga a resposta. Se for "os dois", respeite `prefers-color-scheme` e ofereça o botão.
- **O que costuma dar errado, em qualquer estilo:**
  - imitar a interface de outro produto (por exemplo, fazer o site parecer o GitHub) deixa o site sem identidade;
  - uma cor de destaque forte e pouca coisa competindo com ela funciona melhor que muitas cores;
  - contraste de texto abaixo do recomendado (confira com `design:accessibility-review`).

- **Ícones de stack: logo real, nunca monograma inventado.**
  - Use skillicons.dev (tema escuro), baixados para `public/icones/`.
  - Se o skillicons não tiver o ícone, use o Devicon (MIT). Ícones sem cor própria ficam todos do mesmo jeito: sem fundo, ou com um quadrado na cor do tema escolhido.
  - Quando duas tecnologias têm o mesmo logo oficial (React e React Native usam o mesmo átomo), mantenha o logo e mude a moldura: o React Native fica com o átomo dentro de um celular.
  - Confira cada logo olhando a imagem: "ASP.NET Core", "EF Core", "SQL Server", "React Native", "Azure DevOps" e "Claude Code" já vieram errados.
- **Logos dos projetos:** tire do repositório (`public/icone-512.png`, `assets/logo*.png`, `*.svg`). Escolha a versão que funciona em fundo escuro.
  - Aparece em todo lugar onde o nome do projeto é título: lista, página do projeto, "Onde eu usei" e cartões do README.
  - Projeto sem logo ganha um monograma no estilo do site, que também vira o `icon.svg` da aba.
- **Foto:** se a pessoa quiser foto, ela fica só no hero do site e no avatar do GitHub e do LinkedIn. Nunca repita a mesma foto no banner do README.
- **Movimento:** pouco. Respeite `prefers-reduced-motion`.

## Textos

- **Hero, teste dos 10 segundos:** quem é, o que faz, qual stack e onde clicar.
- **Cada projeto:** problema, o que eu construí e decisões técnicas, com números verificados.
- **Estágio:** separe em 4 a 6 áreas, com 3 ou mais itens cada. "Só 3 entregas" parece pouco. Mostre o volume real.
- **Nenhum número fixo que envelhece** ("114 commits") no meio do texto. Números vivem no quadro de contribuições, que se atualiza.

## Verificação

1. Rode `npm run lint` e `npm run build`: todas as páginas estáticas têm que ser geradas.
2. Abra o preview em 1366px e em 375px. Confira que `document.documentElement.scrollWidth > innerWidth` dá `false` e que o console não mostra erros.
3. Depois do deploy, rode `gh run list -L 1` (tem que dar success) e abra a URL publicada.
