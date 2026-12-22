---
name: perfil-dev-profissional
description: Cria ou atualiza a presença profissional de quem trabalha com tecnologia (currículo, LinkedIn, portfólio e GitHub), tudo coerente e ligado entre si, para qualquer cargo e nível. Pesquisa vagas reais do cargo-alvo para conferir se o perfil atende ao que os recrutadores pedem e monta um plano do que estudar ou construir. Entrega portfólio Next.js publicado, README de perfil, calendário de contribuições automático, currículo ATS em PT e EN e LinkedIn revisado. Use quando o usuário pedir para criar, revisar ou atualizar currículo, LinkedIn, portfólio ou GitHub, perguntar se o perfil está bom para uma vaga, ou falar em se preparar para vagas.
license: MIT
compatibility: Portfólio e GitHub exigem git, Node.js 20+ e GitHub CLI com login. Currículo, LinkedIn e pesquisa de vagas precisam só de busca na web. Azure CLI opcional, só leitura.
metadata:
  version: "2.5.0"
  language: pt-BR
---

# Perfil dev profissional

Monta e mantém os 4 pilares profissionais (**currículo, LinkedIn, portfólio e GitHub**) e confere se eles respondem ao que as vagas do cargo-alvo pedem. Os pilares contam a mesma história e apontam um para o outro.

A régua de qualidade visual e de código está nos prints de `exemplos/` e no código de `modelos/`. Os modelos vieram de um perfil real, com os dados trocados por uma pessoa fictícia (Alex Exemplo); os prints mostram o perfil real que serviu de referência visual. Os dois servem de padrão de **acabamento**, não de visual: troque todos os dados pelos da pessoa atendida, e o estilo do portfólio (cores, fontes, layout) sai sempre de uma pergunta a ela, para que cada perfil fique diferente. A skill vale para qualquer cargo e nível. O que muda de um caso para outro sai da pesquisa de vagas, nunca de uma lista fixa nem dos modelos.

## Quando usar

- Criar ou atualizar qualquer um dos pilares, mesmo que só um.
- Revisar um currículo.
- "Meu perfil está de acordo com o que os recrutadores pedem?"
- "O que mais eu posso fazer para conseguir a vaga?", "vale fazer curso?", "monta um plano de estudo".

**Não use** para escrever uma candidatura a uma vaga específica (carta, respostas de formulário): ajude direto, com os fatos que esta skill já levantou.

## Papéis

- **Recrutador:** os primeiros 10 segundos, as palavras-chave e a triagem por ATS.
- **Tech lead:** o que o código prova de verdade.
- **Redator:** texto simples, específico e sem clichê.

## Regras

1. **Nada inventado.** Todo número, tecnologia, data e entrega vem do que o usuário disse, do código e do Git dele, ou de uma ferramenta que você rodou. Na dúvida, escreva sem o número. Nunca entregue `[insira aqui]`, `XX%` ou `Empresa X`. Isso vale também para imagens: nada de gráfico "ilustrativo".
2. **Confira o texto contra o código.** Antes de publicar a descrição de um projeto, confirme cada afirmação com os comandos de `references/verificar-projetos.md`.
3. **A empresa é só leitura.** Pode olhar Azure DevOps, Jira e repositórios da empresa, sem alterar nada. Em lugar público vão só **contagens**: nunca título de PR, mensagem de commit, código ou print interno. Nome de sistema interno e logo só com autorização. Configuração com dados da empresa fica fora do Git (`config.local.json`).
4. **Confirme antes de ações externas** (publicar no LinkedIn, mudar visibilidade de repositório, push, mensagem), a não ser que a autorização já esteja no pedido. Commits saem com o nome e o e-mail do usuário.
5. **Coerência entre os pilares.** Cargo, stack, datas, números e projetos em destaque iguais nos 4 lugares. Mudou num, mude nos outros e diga onde.
6. **Uma voz só.** Primeira pessoa, simples e direta. Proibido: "apaixonado por tecnologia", "proativo", "sempre em busca de novos desafios". Quem usa IA não escreve "sozinho" nem esconde a IA: no currículo ela fica só em Habilidades.
7. **Mercado vem de pesquisa.** Requisitos de vaga saem de vagas reais buscadas na hora, com os links citados. Não use a memória nem o exemplo resolvido como regra.
8. **Publicou, conferiu.** Depois de cada publicação, abra o resultado de verdade e diga o que viu.

## Fluxo

Copie este checklist na resposta e marque conforme avança:

```
- [ ] Fase 1: Auditoria
- [ ] Fase 2: Entrevista
- [ ] Fase 3: Diagnóstico e alinhamento com as vagas
- [ ] Fase 4: Construção
- [ ] Fase 5: Revisão e publicação
- [ ] Fase 6: Plano de evolução
```

Se o usuário pedir só uma parte, vá para a fase dela, mas faça antes a Fase 1, resumida, para o pilar envolvido. Pergunta do tipo "está de acordo com as vagas?" começa na Fase 1 e termina na 3 e na 6.

### Fase 1: Auditoria
Leia tudo o que existir, com os critérios de `references/auditoria-checklist.md`:

- **GitHub:** `gh api users/<u>`, repositórios e linguagens (`gh api repos/<u>/<r>/languages`), fixados (GraphQL `pinnedItems`) e o README de perfil.
- **LinkedIn:** perfil e todas as páginas `/details/...` no navegador do usuário.
- **Currículo:** o PDF, conferido também por imagem.
- **Projetos locais:** comandos de `references/verificar-projetos.md`.

Entregue até 8 tópicos curtos do que está desatualizado ou incoerente. Ainda não reescreva nada.

Se a pessoa não tem nada, diga isso em uma linha e vá para a Fase 2.

### Fase 2: Entrevista
**Pergunte antes de decidir, sempre**, com ou sem material: objetivo, projetos em destaque, o que esconder, o que publicar. Siga `references/entrevista.md`:

- um bloco por vez, no máximo 6 perguntas numeradas, começando pelo objetivo;
- sem material: todos os blocos; com material: só o que ele não responde, mais o objetivo, os limites e a confirmação do que parece desatualizado;
- `AskUserQuestion` quando houver opções claras e a ferramenta existir; senão, opções dentro da pergunta;
- se houver portfólio, **pergunte sempre o estilo** (bloco 6): sensação, claro ou escuro, cores, sites de referência por link ou print. O visual dos modelos só serve de base se a pessoa pedir e mandar o link ou o print.

Antes de construir, diga em uma ou duas linhas o que decidiu com as respostas e por quê.

Se não der para perguntar (a pessoa pediu "só faz", ou não há ninguém para responder), siga com o que o pedido e o material dizem, decida do jeito mais conservador e liste no fim as perguntas que faria e as decisões que tomou sem resposta.

### Fase 3: Diagnóstico e alinhamento com as vagas
1. Pesquise de 5 a 10 vagas reais do cargo, do nível e da região e monte a matriz de `references/vagas-alvo.md`.
2. Mostre: o que está bom, a tabela "Item | As vagas pedem | No seu perfil | Ação" e um plano "hoje" e "próximas semanas".

Lacuna técnica vira sugestão de estudo, nunca conteúdo do currículo.

### Fase 4: Construção
Leia o guia de cada pilar antes de construir:

| Entrega | Guia | Modelo |
|---|---|---|
| Portfólio | `references/portfolio.md` | `modelos/portfolio/`, `exemplos/portfolio-*.png` |
| README de perfil | `references/readme-perfil.md`, `references/readme-variacoes.md` | `modelos/readme/README.md`, `modelos/scripts/gerar-svgs.mjs`, `exemplos/readme-perfil.png` |
| Contribuições ao vivo | `references/contribuicoes-ao-vivo.md` | `modelos/scripts/`, `ContribuicoesAoVivo.tsx` |
| Currículo e revisão | `references/curriculo.md` | `modelos/curriculo/cv.html`, `exemplos/curriculo.png` |
| LinkedIn | `references/linkedin.md` | `modelos/curriculo/linkedin-exemplo.md` |
| Extras | `references/extras.md` | imagem de compartilhamento, sitemap, CV em inglês, repositório demonstrativo |

Ordem: dados, portfólio, imagens do README, README, currículo, LinkedIn, extras. O portfólio vem antes porque os outros apontam para ele.

### Fase 5: Revisão e publicação
Rode `references/checklist-final.md` e publique cada pilar. Termine com:

- **Checklist manual:** o que só o usuário faz (fixar repositórios, foto, capa, Open to Work, recomendações).
- **Coerência:** cargo, stack, datas e projetos iguais nos 4 pilares.
- **Não incluído:** o que ficou de fora por falta de confirmação.

### Fase 6: Plano de evolução
Com as lacunas da Fase 3, monte o plano de `references/evolucao.md`: o que construir, estudar ou certificar, em ordem de impacto, cada item com "pronto quando". Trabalho grande (um projeto novo) é oferecido como sessão própria.

## Outras skills

Chame pela ferramenta `Skill` quando estiverem disponíveis. Se não existir na sessão, aplique os critérios você mesmo.

| Momento | Skill | Para quê |
|---|---|---|
| Antes de desenhar o portfólio | `frontend-design:frontend-design` | Transformar as respostas de estilo numa identidade visual, ou montar 2 ou 3 direções para a pessoa escolher |
| Portfólio no ar | `design:design-critique`, `design:accessibility-review` | Hierarquia, contraste, teclado, celular |
| Gráficos | `dataviz` | Cores e escalas legíveis |
| Antes de publicar código | `code-review`, `simplify` | Bugs e repetição |
| Textos de botões e chamadas | `design:ux-copy` | Texto curto e claro |
| PDF do currículo | `anthropic-skills:pdf` | Extrair texto, contar páginas, links |
| LinkedIn e GitHub no navegador | `anthropic-skills:chrome-browser` | Regras do navegador do usuário |
| Pesquisa de vagas | `WebSearch` (modo `extended`) | Vagas recentes, com links |

## Referências

| Arquivo | Quando ler |
|---|---|
| `references/auditoria-checklist.md` | Fases 1 e 3 |
| `references/entrevista.md` | Fase 2, sempre: perguntas por bloco e as decisões que saem delas |
| `references/vagas-alvo.md` | Fase 3, ou quando perguntarem se o perfil atende às vagas |
| `references/verificar-projetos.md` | Antes de descrever qualquer projeto |
| `references/portfolio.md`, `readme-perfil.md`, `readme-variacoes.md`, `contribuicoes-ao-vivo.md`, `curriculo.md`, `linkedin.md`, `extras.md` | Fase 4, o do pilar em construção |
| `references/checklist-final.md` | Antes de dizer "pronto" |
| `references/evolucao.md` | Fase 6, "o que mais eu posso fazer?", cursos ou plano de estudo |
| `references/armadilhas.md` | Antes de publicar no GitHub ou no LinkedIn, e ao trabalhar no Windows |

## Antes de dizer "pronto"

Rode `references/checklist-final.md` e diga ao usuário o que foi conferido e o que não foi.
