# perfil-dev-profissional

Skill para agentes de IA (Claude Code, GitHub Copilot, Cursor, Codex e outros) que monta, do zero ou atualizando o que já existe, a presença profissional inteira de quem trabalha com tecnologia, para **qualquer cargo e nível**. Tudo fica ligado entre si:

- **Portfólio** em Next.js com o estilo que a pessoa escolher (o agente sempre pergunta: sensação, claro ou escuro, cores e sites de referência por link ou print), seletor **PT / EN** (incluindo troca automática do PDF do currículo), uma página por projeto e por tecnologia, publicado no GitHub Pages.
- **README de perfil do GitHub** com tipografia em SVG, botões e ícones de stack. Toda imagem leva ao portfólio.
- **Calendário de contribuições que se atualiza sozinho**, no site (ao vivo, pela API pública do GitHub) e no README (gerado de novo todo dia pelo deploy).
- **Currículo** em PDF de 1 página, compatível com ATS, também em inglês, e **revisão de currículo**.
- **LinkedIn:** título, Sobre, experiência, projetos com link, competências e Destaque.
- **Alinhamento com as vagas:** o agente pesquisa de 5 a 10 vagas reais do seu cargo, nível e região, monta uma matriz de palavras-chave e mostra o que o seu perfil já prova e o que falta.
- **Plano de evolução:** o que construir, estudar ou certificar para chegar na vaga, em ordem de impacto.
- **Extras:** imagem de compartilhamento do link, sitemap e repositório demonstrativo para projeto privado.

> **English:** an [Agent Skill](https://agentskills.io) that builds a developer's whole professional presence (portfolio site, GitHub profile README, auto-updating contribution graph, ATS-friendly resume and LinkedIn), all linked together. Instructions are in Portuguese.

Não é da tecnologia (fisioterapia, direito, administração, educação...)? Use a skill irmã [perfil-profissional](https://github.com/migueldecarlogomes/perfil-profissional-skill), que monta currículo e LinkedIn para qualquer profissão, com as regras do conselho e sem expor pacientes ou clientes.

## Resultado

O exemplo real, feito com esta skill para uma vaga de back-end .NET: [portfólio](https://migueldecarlogomes.github.io) e [perfil do GitHub](https://github.com/migueldecarlogomes).

| README de perfil | Portfólio |
|---|---|
| <img src="skills/perfil-dev-profissional/exemplos/readme-perfil.png" width="420" alt="README de perfil do GitHub feito com a skill"> | <img src="skills/perfil-dev-profissional/exemplos/portfolio-home.png" width="420" alt="Página inicial do portfólio feito com a skill"> |

## Instalar

Com o [GitHub CLI](https://cli.github.com) (2.90 ou mais novo):

```shell
gh skill install migueldecarlogomes/perfil-dev-profissional-skill perfil-dev-profissional --agent claude-code --scope user
```

Troque `claude-code` pelo seu agente (`github-copilot`, `cursor`, `codex`...). Sem o `gh`, copie a pasta `skills/perfil-dev-profissional` para a pasta de skills do seu agente, por exemplo `~/.claude/skills/`.

**No claude.ai (sem terminal):** baixe o arquivo `perfil-dev-profissional.skill` da [última versão](https://github.com/migueldecarlogomes/perfil-dev-profissional-skill/releases/latest) e envie na área de Skills das configurações do claude.ai. Ali funcionam o currículo, o LinkedIn (textos para colar), a pesquisa de vagas e o plano de evolução. Portfólio, README do GitHub e contribuições precisam de um agente com terminal, como o Claude Code.

**Requisitos:** git, Node.js 20+ e GitHub CLI (`gh auth login`). Para ler PRs do Azure DevOps, Azure CLI (opcional, só leitura). Para editar o LinkedIn, um agente com acesso ao navegador.

## Usar

Peça algo como:

- **"Quero atualizar meu perfil profissional completo"**: auditoria dos 4 pilares, entrevista, diagnóstico e construção.
- **"Meu perfil está de acordo com o que os recrutadores pedem?"**: pesquisa de vagas, comparação e plano.
- **"Cria meu portfólio"**, **"refaz meu README do GitHub"**, **"revisa meu currículo"**, **"atualiza meu LinkedIn"**: só o pilar pedido.

A skill trabalha em fases: auditoria, entrevista, diagnóstico com pesquisa de vagas, construção, revisão com publicação e plano de evolução. No fim, roda um checklist que confere links, números, PDFs, celular e dados sensíveis.

## O que tem dentro

| Pasta | Conteúdo |
|---|---|
| `SKILL.md` | O fluxo, as regras e as outras skills que ela usa em cada etapa (design, acessibilidade, revisão de código, PDF) |
| `references/` | Um guia por entrega (portfólio, README, contribuições ao vivo, currículo, LinkedIn, extras), alinhamento com as vagas, plano de evolução, armadilhas conhecidas, como conferir o código dos projetos e o checklist final |
| `modelos/` | O código real do exemplo: componentes e páginas do portfólio, scripts que geram os SVGs com fontes de verdade, deploy diário, README e currículos |
| `exemplos/` | Prints do resultado, para o agente comparar |

## Seus dados

- **Nada é inventado:** números, tecnologias e entregas vêm do que você diz e do seu código, e o agente confere antes de publicar.
- **Empresa só leitura:** repositórios e o Azure DevOps da empresa são só lidos. O que vai para lugar público são contagens, nunca título de PR, mensagem de commit ou código.
- **Configuração fora do Git:** dados como organização e e-mail ficam em `scripts/config.local.json`, que está no `.gitignore`.
- **Confirmação antes de publicar:** o agente pede antes de publicar no LinkedIn, fazer push ou mudar a visibilidade de um repositório.

## Contribuir

Veja [CONTRIBUTING.md](CONTRIBUTING.md). Não cole dados da sua empresa em issues.

## Licença

MIT. Os ícones de tecnologia vêm de [skillicons.dev](https://skillicons.dev) e do [Devicon](https://devicon.dev) (MIT).