# Alinhamento com as vagas

Confere se o perfil responde ao que as vagas do cargo-alvo pedem. Rode na Fase 3 (diagnóstico) e sempre que o usuário perguntar "está de acordo com o que os recrutadores pedem?".

Vale para **qualquer cargo e nível**: back-end, front-end, mobile, dados, DevOps, QA, segurança, UX, do estágio ao sênior. Não existe lista pronta de requisitos: **a base é sempre uma pesquisa feita na hora**, para o cargo, o nível, a região e o momento do usuário. O exemplo da seção 5 só mostra como o resultado deve ficar.

## Sumário
1. Juntar as vagas
2. Montar a matriz de palavras-chave
3. Classificar cada item
4. Onde cada palavra-chave precisa aparecer (e 4b, cargos que não são de programação)
5. Exemplo de formato: back-end .NET (estágio e júnior)
6. Como entregar ao usuário

## 1. Juntar as vagas

- **Antes de buscar, confirme o alvo:** cargo, nível, região ou remoto, e país. Se o usuário mira duas áreas (ex.: back-end e dados), faça uma matriz para cada.
- **Quantas:** de 5 a 10 vagas reais do cargo, do nível e da região do usuário (ou remotas, se ele aceitar).
- **Onde:** LinkedIn Vagas, Gupy, Programathor, Indeed e a página de carreiras de empresas da cidade. Use `WebSearch` (modo `extended` para vagas recentes) ou o navegador.
- **O que anotar por vaga:** cargo, nível, obrigatórios e desejáveis, separados. Guarde o link para citar na resposta.
- **Sites que bloqueiam:** muitos sites de vagas recusam leitura automática (erro 403 ou 410). Não insista no mesmo site: tente a página de carreiras da própria empresa, a página individual da vaga (em vez da lista), a Gupy da empresa ou o navegador do usuário. Se só conseguiu o resumo da busca, diga isso na tabela.
- **Vagas sem data:** agregadores mostram vagas encerradas e sem data. Anote "sem data" na tabela, diga ao usuário e não trate uma vaga isolada como regra.
- **Vagas repetidas:** a mesma vaga aparece em vários sites. Conte uma vez só.

## 2. Montar a matriz de palavras-chave

Conte em quantas vagas cada item aparece e separe em três faixas:

| Faixa | Critério | Peso |
|---|---|---|
| Base | aparece em metade das vagas ou mais | precisa estar nos 4 pilares |
| Diferencial | aparece em 2 a 4 vagas | ganha pontos quando aparece com prova |
| Raro | aparece em 1 vaga | só cite se o usuário já usa |

## 3. Classificar cada item

Para cada palavra-chave, veja se o usuário **tem** e se o perfil **mostra**:

| Situação | O que fazer |
|---|---|
| Tem e mostra com prova (projeto, repositório, bullet) | Manter |
| Tem, mas não aparece ou aparece sem prova | Corrigir hoje: incluir no currículo, nas competências do LinkedIn, no portfólio |
| Tem só fora da stack-alvo (ex.: testes numa linguagem, mas a vaga pede outra) | Mostrar como transferível e sugerir um projeto na stack-alvo |
| Não tem | Vai para o plano de estudo em `evolucao.md`. **Nunca** entra no currículo |

Pergunte antes de classificar algo como "não tem". Ex.: "No estágio você escreve testes? Usa Docker? LINQ?". O material quase nunca responde isso sozinho.

## 4. Onde cada palavra-chave precisa aparecer

| Pilar | Onde |
|---|---|
| Currículo | Resumo (as 3 principais), bullets da experiência (com contexto) e Habilidades, escrita igual à da vaga ("APIs REST", não só "REST") |
| LinkedIn | Título, Sobre, competências ligadas à experiência e os 3 primeiros itens de Competências |
| GitHub | Pelo menos um repositório público **na linguagem da vaga**, com README, testes e CI |
| Portfólio | Página da tecnologia com "onde eu usei" e um projeto que a prove |

O GitHub é o pilar que mais engana: o título diz uma linguagem, mas os repositórios públicos estão todos em outra. O tech lead abre o perfil para ver código da stack da vaga. Rode `gh api repos/<u>/<repo>/languages` nos repositórios fixados e compare com a stack-alvo.

## 4b. Quando o cargo não é de programação

GitHub e portfólio mudam de forma, mas a lógica é a mesma: o pilar público precisa provar a stack da vaga.

| Área | O que prova |
|---|---|
| Dados / BI | notebooks ou dashboards públicos, SQL, um conjunto de dados real |
| DevOps / Cloud | repositório de infraestrutura como código, pipeline, diagrama de arquitetura |
| QA | repositório de testes automatizados contra um app público |
| UX / UI | estudo de caso no portfólio (problema, pesquisa, decisões), link do Figma |
| Segurança | write-ups de CTF, laboratório documentado, certificações |

## 5. Exemplo de formato: back-end .NET (estágio e júnior)

Dados de mercado de dezembro de 2026, com vagas do Brasil, não de uma pessoa. **Não reaproveite a tabela:** ela serve para mostrar o formato. Para outro cargo, ou para o mesmo cargo meses depois, pesquise de novo.

| Faixa | Itens |
|---|---|
| Base | C#, .NET / ASP.NET Core, SQL Server, APIs REST, Git, Entity Framework, orientação a objetos, Scrum ou Kanban |
| Diferencial | testes unitários (xUnit, NUnit, Moq), Docker, Azure (App Service, Functions) ou AWS, CI/CD, LINQ, Dapper, SOLID e Clean Architecture, stored procedures |
| Comum em full stack | JavaScript, Angular ou React, Bootstrap |
| Em vagas mais altas | RabbitMQ ou Kafka, Kubernetes, observabilidade |

O que os recrutadores comentam sobre perfis júnior de .NET:
- poucos projetos completos valem mais que muitos tutoriais;
- um projeto com testes, Docker, CI e deploy no ar responde metade da entrevista;
- o README do repositório precisa dizer o que é, como rodar e a arquitetura;
- as palavras-chave precisam estar escritas, porque a triagem é por busca.

## 6. Como entregar ao usuário

```markdown
### Está de acordo com as vagas?
**Resposta curta:** sim/em parte/não, em 2 linhas.

| Item | As vagas pedem | No seu perfil | Ação |
|---|---|---|---|
| Linguagem principal da vaga | base | só no currículo, sem código público | criar um repositório público nessa linguagem |

**O que corrigi agora:** ...
**O que depende de você:** ...
Fontes: links das vagas usadas.
```

Termine com o plano de `evolucao.md`, filtrado pelos itens "não tem" e "tem fora da stack".
