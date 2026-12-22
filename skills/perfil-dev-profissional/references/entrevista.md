# Entrevista: perguntar antes de decidir

Use na Fase 2, **sempre**, tenha a pessoa material pronto ou não. Cada escolha (que cargo mirar, que projetos destacar, se precisa de portfólio completo, de currículo em inglês, de um projeto público novo) depende de uma resposta dela. Supor errado gera um perfil bonito para o objetivo errado.

- **Sem base nenhuma** (nunca fez currículo, LinkedIn vazio, GitHub sem nada): não há o que auditar. Faça os blocos na ordem, do 1 ao 6.
- **Com material** (currículo, LinkedIn, GitHub, portfólio): leia tudo antes e pergunte só o que o material não responde ou o que pode ter mudado. O objetivo (bloco 1), os limites (bloco 5) e, se houver portfólio, o estilo (bloco 6) se perguntam sempre, porque um perfil antigo não diz o que a pessoa quer hoje. Confirme também o que parece desatualizado em vez de corrigir por conta própria ("o LinkedIn diz que você ainda é estagiário na empresa X; ainda é?").

## Sumário
1. Como conduzir
2. Bloco 1: objetivo (decide todo o resto)
3. Bloco 2: momento atual
4. Bloco 3: projetos e provas
5. Bloco 4: stack e extras
6. Bloco 5: limites e preferências
7. Bloco 6: estilo do portfólio (sempre que houver portfólio)
8. Decisões que saem das respostas
9. Quando a pessoa não sabe responder

## 1. Como conduzir

- **Um bloco por vez**, no máximo 6 perguntas por mensagem, numeradas. Espere a resposta antes do próximo bloco.
- **Comece pelo objetivo.** Ele decide quais perguntas dos outros blocos valem a pena. Se o objetivo já veio no pedido, não pergunte de novo: confirme em meia linha e siga para as perguntas que ele abre.
- **Pule o que já foi dito** no pedido ou está no material. Pode juntar perguntas de blocos diferentes numa mensagem quando elas dependem da mesma resposta.
- **Pessoa perdida ("não sei por onde começar"):** antes das perguntas, 2 ou 3 linhas dizendo por que as respostas mudam o que vale a pena fazer. Não entregue orientação longa antes de saber o objetivo.
- **Ofereça opções** quando houver respostas típicas (use `AskUserQuestion` se existir na sessão; senão, escreva as opções dentro da pergunta), e deixe sempre a saída "outro".
- **Explique por que pergunta** quando não for óbvio ("pergunto porque, se a vaga é fora do Brasil, vale ter o currículo em inglês").
- **Não decida sozinho** algo que tem resposta pessoal (mostrar o empregador atual, foto, tornar um repositório público, publicar no LinkedIn). Pergunte.

## 2. Bloco 1: objetivo (decide todo o resto)

1. Que cargo e nível você quer agora? (estágio, júnior, pleno, sênior; back-end, front-end, mobile, dados, DevOps, QA, UX...)
2. Em que país e cidade, ou remoto?
3. Para quando? (o quanto antes, nos próximos meses, sem pressa)
4. Já tem alguma vaga ou empresa em vista?
5. Quer ficar na área em que está ou mudar de stack ou de área?

## 3. Bloco 2: momento atual

1. Onde trabalha ou estagia hoje, desde quando e o que faz no dia a dia.
2. Curso, instituição, período e previsão de formatura.
3. O que mudou desde a última vez que atualizou o perfil.
4. Números que você consegue comprovar (PRs, usuários, tempo de resposta, entregas), sem dados internos da empresa.

## 4. Bloco 3: projetos e provas

1. Os 2 ou 3 projetos que você quer destacar e o problema que cada um resolve.
2. Algum está no ar? Qual o link?
3. Os repositórios são públicos? Algum é privado ou da empresa?
4. Foi feito sozinho, com IA ou em equipe? Qual foi a sua parte?

## 5. Bloco 4: stack e extras

1. O que você usa no trabalho e o perfil não mostra (testes, Docker, nuvem, CI...).
2. Certificações e cursos, com data.
3. Inglês e outros idiomas, com nível honesto.
4. Quantas horas por semana você tem para estudar ou construir algo novo.

## 6. Bloco 5: limites e preferências

1. Algo que não pode aparecer? (nome da empresa, sistema interno, prints, um período)
2. Quer que eu edite o LinkedIn no seu navegador ou prefere receber os textos para colar?
3. Posso fazer push e publicar no seu GitHub, ou você prefere revisar antes?

## 7. Bloco 6: estilo do portfólio (sempre que houver portfólio)

Cada pessoa quer um portfólio do seu jeito. **Pergunte sempre**, mesmo quando todo o resto já está respondido, e nunca copie o visual dos modelos ou dos prints da skill por conta própria. Eles mostram o nível de acabamento esperado, não a cara que o site deve ter.

1. Que sensação o site deve passar? (sóbrio e profissional, minimalista e limpo, ousado e criativo, leve e divertido, técnico, ou outro)
2. Claro, escuro ou os dois, com botão para trocar?
3. Alguma cor que você gosta, ou uma que quer evitar?
4. Tem algum site, portfólio ou app cujo visual você admira? Mande o link ou um print.
5. O que deve chamar atenção primeiro: os projetos, você (foto e apresentação), o código, ou os números?
6. Prefere tudo numa página longa ou páginas separadas para cada projeto?

**Se a pessoa não souber:** monte 2 ou 3 direções bem diferentes entre si (um print só do topo de cada, com cor, fontes e o primeiro bloco) e deixe escolher. Use a skill `frontend-design` para criar as direções.

**Se a pessoa pedir para usar como base um portfólio que ela já viu** (inclusive o que serviu de referência para esta skill): peça o link ou o print. Use como base de estrutura e acabamento, e pergunte o que mudar. Por padrão, troque ao menos a cor de destaque e as fontes, para o site ser dela.

**Se não der para perguntar:** escolha uma direção sóbria, que combine com a área da pessoa e seja diferente dos modelos, e liste no fim as perguntas de estilo que faria.
## 8. Decisões que saem das respostas

| Se a resposta for... | Então |
|---|---|
| Primeiro estágio, sem experiência | Projetos antes de Experiência no currículo; portfólio enxuto com 2 ou 3 projetos bem feitos |
| Já empregado e procurando outro | Passos de discrição de `linkedin.md`, seção "Procurando emprego estando empregado" |
| Trabalho principal é privado (empresa) | Projeto público na stack da vaga entra no plano de evolução; repositório demonstrativo se fizer sentido (`extras.md`) |
| Vagas fora do Brasil ou empresas que pedem inglês | Currículo em inglês e portfólio com seletor PT / EN |
| Mudança de stack ou de área | Matriz de vagas da área nova; projeto na stack nova antes de mudar o título |
| Cargo que não é de programação (UX, dados, QA) | Portfólio e GitHub no formato de `vagas-alvo.md`, seção 4b |
| Pouco tempo ou pressa | Currículo e LinkedIn primeiro; portfólio e README depois |
| Não quer edição pelo navegador | Textos prontos para colar, com o limite de caracteres de cada campo |
| Mandou link ou print de um site que admira | Use como inspiração de clima, cor e organização, sem copiar o site; diga o que aproveitou |
| Quer como base um portfólio que já viu | Estrutura e acabamento dele, com a cor de destaque e as fontes trocadas, salvo se a pessoa pedir igual |

Diga ao usuário, em uma ou duas linhas, o que você decidiu e por quê, antes de construir.

## 9. Quando a pessoa não sabe responder

- **Objetivo indefinido:** mostre 2 ou 3 caminhos possíveis com o que cada um exige (a pesquisa de vagas serve para isso) e peça que escolha um para começar. O perfil pode mudar depois.
- **Não lembra datas:** sugira onde achar (contrato, histórico, data do primeiro commit). Enquanto isso, deixe de fora em vez de chutar.
- **Acha que não tem projeto bom:** pergunte de novo com exemplos (trabalho da faculdade, script que resolve algo do dia a dia, contribuição em equipe). Quase sempre aparece algo real.
- **Não sabe que estilo quer:** mostre 2 ou 3 direções em print, como diz o bloco 6, em vez de descrever em texto.
- **Não quer responder algo:** tudo bem. Siga sem aquilo e liste em "Não incluído".
