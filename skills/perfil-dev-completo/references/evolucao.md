# Além do perfil: plano de evolução

O perfil só mostra o que existe. Esta parte responde "o que mais eu posso fazer?". Ofereça depois do diagnóstico e de `vagas-alvo.md`.

## Sumário
1. Projeto público na stack da vaga
2. Certificação
3. Inglês
4. Presença no LinkedIn
5. Preparação para entrevista
6. Manutenção
7. Projeto pessoal para o que o trabalho não mostra
8. Cursos
9. Plano de estudo anual

Toda sugestão tem: **o que fazer**, **por que ajuda na vaga** e **como saber que terminou**. Nada daqui entra no currículo antes de existir de verdade.

## 1. Projeto público na stack da vaga (maior impacto)

Quando o trabalho principal do usuário é privado (empresa), o GitHub não prova a stack. Proponha um projeto pequeno e completo:

- **Escopo:** uma API com 3 a 5 recursos e regras de negócio reais, que dê para terminar em 2 a 4 semanas. Um domínio que o usuário conhece ajuda (ex.: o mesmo problema do projeto pessoal, reescrito na stack da vaga).
- **Nunca** copie código, regra ou nome de sistema da empresa.
- **Pronto quando tiver:**
  - [ ] README com o que é, arquitetura, como rodar e link do app;
  - [ ] testes automatizados rodando no CI;
  - [ ] `Dockerfile` ou `docker compose up` subindo tudo;
  - [ ] deploy no ar;
  - [ ] fixado no GitHub, com página no portfólio e item no currículo.

A stack do projeto sai da matriz de `vagas-alvo.md`, não de uma lista fixa. Exemplos:

| Cargo | Projeto que prova |
|---|---|
| Back-end .NET | ASP.NET Core Web API + EF Core + SQL Server, xUnit com `WebApplicationFactory`, Docker, GitHub Actions, Azure App Service |
| Front-end | app React ou Angular com testes de componente, acessibilidade conferida e deploy |
| Dados | pipeline que coleta, limpa e publica um dashboard, com o SQL no repositório |
| DevOps | infraestrutura em Terraform com pipeline que sobe um app de exemplo |

## 2. Certificação que a vaga cita

- Escolha pela matriz de `vagas-alvo.md`, não pela moda: só vale a certificação que as vagas pesquisadas citam. Exemplo: para .NET com Azure como diferencial, a AZ-900 (Azure Fundamentals) é a de entrada.
- Prefira as gratuitas ou baratas, com trilha oficial (Microsoft Learn, AWS Skill Builder, Cisco).
- Pronto quando: certificado emitido, na seção Certificações do LinkedIn e no currículo com data.

## 3. Inglês

- Muitas vagas, e quase todas as remotas para fora, pedem inglês. Nível honesto no perfil.
- Ação prática: escrever o README do projeto novo em inglês e manter o currículo em inglês atualizado.

## 4. Presença no LinkedIn

- **Recomendações:** pedir 1 ou 2 ao líder ou a colegas do estágio, dizendo o que eles podem citar.
- **Publicações:** 1 por mês sobre algo que o usuário fez ou aprendeu (um problema resolvido, o projeto novo no ar). Texto curto, com print ou link.
- **Open to Work:** só para recrutadores, se ele ainda está empregado.
- **Alertas de vaga** com o cargo e a cidade.

## 5. Preparação para entrevista

- **Histórias:** 3 entregas reais no formato situação, o que fiz, resultado (ex.: um bug em produção resolvido). Saem dos bullets do currículo.
- **Técnico:** revisar os itens "base" da matriz do cargo. Exemplo para .NET: LINQ, async/await, injeção de dependência, EF Core (migrations, tracking), SQL com JOIN e GROUP BY, HTTP e status codes, Git com rebase e resolução de conflito.
- **Projeto:** saber explicar a arquitetura do projeto público e por que cada escolha foi feita.

## 6. Manutenção

- A cada mudança de período, projeto ou cargo: currículo, LinkedIn e portfólio no mesmo dia.
- A cada 3 meses: refazer a busca de vagas e a matriz.

## 7. O que o trabalho não mostra, um projeto pessoal prova

Muita gente não usa no emprego atual o que as vagas pedem (testes, containers, nuvem, alguma técnica de banco). Isso não entra no currículo como experiência, mas pode entrar como **projeto**.

1. Pegue da matriz de `vagas-alvo.md` os itens "não tem" e "tem fora da stack".
2. Pergunte à pessoa o que ela realmente não usa. Não presuma.
3. Encaixe esses itens num projeto pessoal, de preferência o do item 1. Não crie um projeto novo para cada item.
4. Cada item precisa aparecer de um jeito que dê para mostrar numa entrevista: um endpoint, um teste, um arquivo de configuração, um trecho explicado no README.
5. Só depois de publicado entra no currículo, na seção Projetos, nunca na experiência do emprego.

Se o projeto já está sendo feito em outra sessão, mande o pedido para ela em vez de começar outro.

## 8. Cursos: como escolher e aproveitar

**Antes de comprar**
- Pergunte se a empresa ou a faculdade já oferece alguma plataforma.
- Comece pelo gratuito e oficial: a documentação e as trilhas do fabricante da tecnologia (Microsoft Learn, AWS Skill Builder, Google Cloud Skills Boost, a documentação oficial da linguagem).
- Pague só pelo que o gratuito não cobre bem, e um curso por vez.
- Confira se o conteúdo está atualizado para as versões atuais e se a ementa cobre o item da matriz.
- Não cite preço sem conferir no site na hora.

**Como aproveitar**
- Termine um curso antes de começar outro.
- Aplique no projeto pessoal, no mesmo dia, o que viu na aula.
- Pule os módulos do que a pessoa já faz no trabalho.
- Certificado de curso pesa pouco para o recrutador. Certificação oficial citada nas vagas pesa mais.

**Como sugerir:** diga em que ordem fazer, por que cada um, e para cada um deixe a pessoa escolher entre uma opção gratuita e uma paga.

## 9. Plano de estudo anual

Use quando a pessoa pedir um plano para o ano ou para os próximos meses. Monte com os dados dela, nunca com um plano pronto.

**Pergunte antes:**
1. Quantas horas por semana ela tem, de verdade, junto com o trabalho e a faculdade.
2. Quando são as férias e as semanas de prova.
3. Quanto pode gastar, ou se prefere só o gratuito.
4. Qual é a meta do ano (efetivação, primeiro emprego, mudar de área, promoção).

**Como montar:**
- **Rotina fixa semanal:** blocos curtos e repetidos, separando o tempo de projeto do tempo de estudo. Algo como 5 a 8 horas por semana cabe para quem trabalha e estuda.
- **Blocos de 2 a 3 meses**, um tema por bloco, na ordem da matriz: primeiro os itens "base" que faltam, depois os diferenciais.
- **Férias** ficam com os temas mais pesados ou com terminar o projeto.
- **Semanas de prova** sem tema novo.
- Cada bloco tem um **"pronto quando"** que dá para verificar (projeto no ar, prova feita, cobertura de testes, uma melhoria medida).
- Inglês e presença no LinkedIn correm o ano todo, em paralelo.
- O último bloco do ano é preparação para entrevista e atualização do perfil.

**Formato da entrega:**

```markdown
### Rotina fixa
| Quando | O quê | Tempo |

### <meses>: <tema>
- o que estudar e onde aplicar
- **Pronto quando:** ...

### O que comprar
| Quando | O quê | Observação |

### Como saber se está funcionando
- todo mês: ...
- a cada 3 meses: conferir o "pronto quando"; se atrasou, empurre o próximo tema em vez de acumular
```

Ofereça transformar o plano numa página com caixas de marcar, para a pessoa acompanhar o ano.

## Como entregar

Uma tabela curta, em ordem de impacto:

| Prioridade | Ação | Por que ajuda | Pronto quando |
|---|---|---|---|

Se o usuário escolher uma ação que é trabalho grande (ex.: o projeto novo), ofereça fazer numa sessão própria.
