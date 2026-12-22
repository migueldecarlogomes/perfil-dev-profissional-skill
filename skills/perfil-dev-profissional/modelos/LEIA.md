# Modelos

Estes arquivos vêm de um perfil real em produção, com os dados trocados por uma pessoa fictícia: **Alex Exemplo** (usuário `alex-exemplo`, e-mail `alex@exemplo.com`), estagiário na **Empresa Exemplo**, estudante na **Universidade Exemplo**. Os projetos (`Placar`, `PainelRH`, `CantinaApp`), os números e os links também são fictícios. O código e o acabamento são os de verdade.

Use-os como ponto de partida e **troque tudo pelos dados da pessoa atendida**: nome, usuário do GitHub (inclusive em `dados-github.mjs` e em `lib/contribuicoes.ts`), links, e-mail, projetos e números. Nada de Alex Exemplo pode sobrar no resultado.

**O visual não é para copiar.** Cores, fontes e o elemento de assinatura dos modelos são os do perfil de referência. O estilo do portfólio sai do bloco 6 de `references/entrevista.md`, com a pessoa atendida. Só use este visual como base se ela pedir e mandar o link ou o print.

| Pasta | O que tem |
|---|---|
| `portfolio/app/` | `globals.css` (tokens do tema), `layout.tsx`, `page.tsx` (home), páginas e views cliente `*-conteudo.tsx` (copie como `Conteudo.tsx` na pasta da rota) de projetos, stack e contribuições, `next.config.ts`, `package.json` |
| `portfolio/components/` | `Idioma` (seletor PT/EN), `LinhaProjeto`, `IconeTec`, `Resposta` (bloco de API), `Calendario`, `ContribuicoesAoVivo`, `Barras`, `Cabecalho`, `Rodape` |
| `portfolio/lib/` | `contribuicoes.ts` (semanas do calendário, juntar fontes, resumo ao vivo) |
| `portfolio/data/` | `perfil.ts`, `projetos.ts`, `stack.ts`, `en.ts` (tradução em inglês): o formato dos dados |
| `scripts/` | Gerador de SVGs com fontes de verdade, contribuições (GitHub + Git local + Azure), `deploy.yml` com execução diária, `config.exemplo.json` |
| `readme/README.md` | README de perfil completo |
| `curriculo/` | `cv.html` (vira PDF de 1 página) e os textos do LinkedIn |

Os prints do resultado estão em `../exemplos/`. Compare o seu resultado com eles antes de entregar.
