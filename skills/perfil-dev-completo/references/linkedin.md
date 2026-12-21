# LinkedIn

Veja o exemplo de textos em `modelos/curriculo/linkedin-exemplo.md`. Para usar o navegador do usuário, leia antes a skill `anthropic-skills:chrome-browser`.

## Antes de editar

- **Permissão:** editar o LinkedIn publica coisas em nome do usuário. Confirme o que vai mudar, a não ser que ele já tenha autorizado no pedido.
- **Avisos à rede:** antes de salvar uma experiência nova, desative "Compartilhar com a rede" se o usuário não quiser avisar os contatos.
- **Leia primeiro, seção por seção:** a página principal do perfil não mostra tudo. Leia cada página de detalhes com `get_page_text`: `/in/<u>/details/skills/`, `/experience/`, `/projects/`, `/certifications/`, `/education/`, `/languages/` e `/featured/`. Uma seção vazia não aparece no perfil, então ela passa despercebida se você ler só a página principal.
- **Leia as publicações também.** Conquistas que a pessoa publicou (certificado, curso, hackathon) muitas vezes não estão na seção certa. Cruze o que aparece nas publicações com Certificações, Projetos e o currículo.
- **O painel diz muito:** "0 ocorrência em resultados de pesquisa" quase sempre quer dizer que Competências está vazia ou fraca.

## Auditoria do que costuma faltar

| Seção | O que conferir |
|---|---|
| Competências | Vazia é o problema mais comum e o que mais pesa na busca. Adicione de 12 a 16 e ligue **cada uma** à experiência ou ao projeto onde é usada |
| Certificações | Toda certificação citada numa publicação ou no currículo. Mês e ano reais, com o emissor escolhido na lista |
| Idiomas | Os mesmos do currículo, com o nível certo |
| Em destaque | Portfólio primeiro, depois o GitHub e o projeto principal. Cada um com título limpo e 1 linha de descrição |
| Experiência | Projetos internos novos (feitos depois da última edição) e as datas iguais às do currículo e do portfólio |
| Formação | Para vaga de dev, só a faculdade e o ensino médio. Ensino fundamental sai, com o ok do usuário, porque apagar não tem volta |

## Campos e o que escrever

| Campo | Regra |
|---|---|
| Título (até 220 caracteres) | Cargo-alvo \| stack principal \| contexto. Ex.: `Analista de Dados Júnior \| SQL · Python · Power BI \| Estagiário em <empresa>`. Ofereça 3 opções |
| Sobre (o campo aceita até 2.600 caracteres; mire em 1.200 a 2.000) | Frase de abertura → o que faz hoje → as entregas principais → stack do dia a dia → projeto pessoal → foco (pule se a pessoa procura em segredo) → link do portfólio |
| Experiência | Os mesmos fatos do currículo, um pouco mais narrativos: cargo, tipo (Estágio), datas, cidade e 6 a 8 tópicos |
| Projetos | Nome, datas, descrição, competências e **mídia com link** (app e repositório). URL direta: `/in/<u>/details/projects/` |
| Competências | De 10 a 15, as 3 principais primeiro (os 3 itens "base" mais citados na pesquisa de `vagas-alvo.md`) |
| Destaque | Portfólio (link), repositório principal e README de perfil |
| Foto e capa | Foto profissional. Na capa, uma imagem escura com nome e stack ou uma foto trabalhando (pode ser gerada no estilo do portfólio) |
| URL | `linkedin.com/in/<nome>` personalizada |
| Open to Work | Recomende o modo "só recrutadores" se a pessoa estiver empregada |

## Como editar sem quebrar nada (aprendido na prática)

- **Sobre:** é um campo editável que não aceita `form_input`. Clique nele, selecione tudo e digite.
- **Caixas de texto longas** (descrição de projeto): `type` às vezes perde letras. Use `form_input` e leia de volta para conferir.
- **Nova experiência:** o formulário traz "Atualizar título do perfil" marcado e **sobrescreve o título**. Desmarque. Se escapar, restaure o título depois.
- **URL de novo projeto:** `/details/projects/edit/forms/new` deu erro. Use o botão "Adicionar projeto novo", ou `/add-edit/PROJECT/`.
- **Link num projeto:** "Adicionar conteúdo de mídia" → "Adicionar link" → cole a URL → "Adicionar". Se a prévia falhar, clique em "Tente novamente". Depois troque o título por um limpo ("Repositório demonstrativo do X no GitHub") e escreva uma descrição de 1 linha → Salvar → Salvar.
- **Competências, uma por vez:** abra `/in/<u>/skills/edit/forms/new/` e espere uns 6 segundos. Clique no campo **por coordenada**, porque a referência dele só existe depois de um `find`. Digite o nome e use `find` para pegar o botão da opção certa na lista: a primeira opção nem sempre é a certa (para "C#" a primeira foi "C++", e para ".NET" veio ".NET Framework", então digite ".NET Core"). Depois de escolher, rode `find` de novo para pegar as caixas da experiência e do projeto, marque onde a pessoa usa e Salve. Recarregue a mesma URL para a próxima. Nomes que existem na lista: Microsoft SQL Server, Entity Framework (EF) Core, API REST, Revisão de código, React.js.
- **Certificação:** `/in/<u>/edit/forms/certification/new/`. Escolha o emissor na lista. Mês e ano com `form_input` usando o **valor** da opção (mês "12", não "dezembro"). Depois de salvar, o LinkedIn oferece publicar: clique em **Ignorar**, a não ser que o usuário queira publicar.
- **Idioma:** `/in/<u>/edit/forms/language/new/`. Digite o idioma, aperte Esc para fechar a lista e use `form_input` no nível (ex.: `LanguageProficiency_NATIVE_OR_BILINGUAL`).
- **Em destaque:** `/details/featured/` → "+" → "Adicionar link". A prévia quase sempre falha na primeira vez: clique em "Tente novamente". A miniatura vem da imagem de compartilhamento (`og:image`) do site, então um site sem `og:image` fica com um quadro vazio. Para ordenar, use as setas ao lado do "+" e arraste o portfólio para cima.
- **Acrescentar um item na descrição da experiência:** clique na última linha do texto, aperte End, Enter e digite o novo item, sem quebra de linha no texto digitado.
- **Apagar** (formação, por exemplo): "Editar" → "Excluir formação acadêmica" → confirme. Só com o ok do usuário.
- **Verificar:** recarregue o perfil e confira o título e a seção editada com `get_page_text`.
- **Feche a aba** que você abriu.

## Projeto feito em equipe

Diga o que a pessoa fez, sem tomar o projeto inteiro para ela: "Desenvolvi em equipe o módulo de pagamentos do app" em vez de "Participei do app" (vago demais) ou "Desenvolvi o app" (exagero). Use o mesmo texto no currículo, no LinkedIn e no portfólio, inclusive na versão em inglês do portfólio (`src/data/en.ts`).

## Procurando emprego estando empregado

Caso comum: a pessoa quer outra vaga e o chefe não pode perceber. Entregue estes passos antes de qualquer edição:

- **Aviso geral à rede:** em *Configurações e privacidade > Visibilidade*, desligar "Compartilhar atualizações do perfil" antes de mexer em qualquer coisa. Além disso, a chave "Compartilhar com a rede" de cada experiência.
- **Título e Sobre sem sinal de procura:** nada de "em busca de oportunidades" ou "aberto a propostas". O perfil mostra o que a pessoa já faz, com as palavras das vagas, e isso basta para aparecer nas buscas.
- **Open to Work:** só "Somente recrutadores". O LinkedIn tenta esconder o aviso dos recrutadores da empresa atual, mas não garante. Confira a página de ajuda do LinkedIn na hora e diga isso ao usuário. Se o risco não valer a pena, deixe desligado.
- **Tudo de uma vez:** fazer as mudanças num dia só deixa menos movimento visível.
- **Recomendações:** pedir a ex-colegas e ex-gestores, não a quem está na empresa atual.
- **Portfólio e GitHub:** o mesmo cuidado. Nada de "procurando vaga" no README de perfil nem no portfólio.

## O que fica com o usuário

- Foto e capa.
- Open to Work.
- Pedir recomendações ao gestor ou aos colegas de equipe.

Entregue essas coisas como checklist, com o texto pronto para colar.
