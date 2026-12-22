# Checklist final

Rode tudo antes de entregar. Marque o que passou e diga ao usuário o que não deu para conferir.

## Portfólio
- [ ] O estilo foi escolhido pela pessoa (bloco 6 da entrevista) e os tokens do `globals.css` são os dessa direção, sem nenhum valor dos modelos. Se ela pediu um portfólio existente como base, a cor de destaque e as fontes foram trocadas, salvo pedido dela.
- [ ] `npm run lint` sem erro e `npm run build` gerando todas as páginas.
- [ ] Deploy com `success` (`gh run list -L 1`) e a URL publicada abrindo.
- [ ] Em 1366px e em 375px: sem rolagem horizontal, sem erro no console e foco do teclado visível.
- [ ] Toda página de projeto mostra a logo, a ficha, os links (app e repositório) e números verificados.
- [ ] Toda tecnologia tem uma página, e "Onde eu usei" mostra as logos dos projetos.
- [ ] Calendário "Ao vivo" aparecendo depois do carregamento.
- [ ] `og:image`, `sitemap.xml` e `robots.txt` publicados.
- [ ] As revisões `design:design-critique` e `design:accessibility-review` feitas, quando a skill existir.

## README de perfil
- [ ] **Toda imagem tem link**: o número de `<img>` é igual ao de `<a href><img>` no HTML do perfil.
- [ ] Todo link vai para o portfólio, menos LinkedIn e `mailto:`, e todos os destinos dão 200.
- [ ] Nenhuma marca de conflito (`<<<<<<<`) no arquivo publicado.
- [ ] Todos os cartões de projeto estão presentes, conferidos contra a lista de projetos em destaque.
- [ ] `?v=N` aumentado nas imagens que mudaram, e o print do perfil conferido.
- [ ] A foto não aparece repetida no banner.

## Contribuições
- [ ] `node scripts/atualizar-github.mjs` bate com o total do perfil do GitHub.
- [ ] Nenhum repositório contado duas vezes (`ignorarNoGithub`).
- [ ] Nenhuma data fixa ("desde junho") em lugar nenhum.
- [ ] O `deploy.yml` tem `schedule`.

## Currículo
- [ ] O PDF tem 1 página, conferido também pela imagem.
- [ ] Todos os links clicáveis e todos os marcadores aparecendo.
- [ ] O mesmo cargo, as mesmas datas e os mesmos números do LinkedIn e do portfólio.
- [ ] O PDF publicado no portfólio e no repositório de perfil.

## LinkedIn
- [ ] O título não foi sobrescrito pelo formulário de experiência.
- [ ] As seções editadas lidas de volta com `get_page_text`.
- [ ] Todas as páginas `/details/...` lidas: nenhuma seção importante vazia (Competências, Certificações, Idiomas, Em destaque).
- [ ] Cada competência ligada à experiência ou ao projeto onde é usada.
- [ ] Certificações citadas em publicações estão na seção de certificações e no currículo.
- [ ] Projetos internos novos estão na experiência, com o mesmo texto do currículo.
- [ ] Checklist manual entregue: foto, capa, Open to Work e recomendações.

## Alinhamento com as vagas
- [ ] Matriz feita com 5 a 10 vagas reais pesquisadas agora, com os links citados na resposta.
- [ ] Os itens "base" da matriz que o usuário tem aparecem no currículo, no LinkedIn e no portfólio, escritos como nas vagas.
- [ ] Pelo menos um repositório público fixado na linguagem do cargo-alvo, ou essa lacuna está no plano de evolução.
- [ ] Nada que o usuário não tem entrou no currículo.

## Imagens
- [ ] Miniaturas do LinkedIn legíveis em tamanho pequeno e geradas em 2x.
- [ ] Nenhuma imagem com dado inventado.

## Entrevista
- [ ] Objetivo, projetos em destaque, o que esconder e o que publicar foram perguntados, não supostos.
- [ ] As decisões tomadas com as respostas foram explicadas ao usuário antes de construir.

## Dados sensíveis (sempre)
- [ ] Nenhum título de PR, mensagem de commit, código ou print interno da empresa em lugar público.
- [ ] Nenhum token, senha, `config.local.json` ou telefone em repositório público. O telefone fica só no PDF, se o usuário quiser.
- [ ] Commits com o nome e o e-mail do usuário.
