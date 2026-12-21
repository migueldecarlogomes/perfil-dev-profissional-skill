# Armadilhas já vividas

Problemas que aconteceram de verdade ao montar perfis com esta skill, e como evitar cada um.

## Sumário
1. README do GitHub
2. Git e Windows
3. Contribuições e deploy
4. LinkedIn
5. Imagens

## 1. README do GitHub

- **Imagem sem link.** O GitHub faz uma imagem solta abrir o próprio SVG. Toda imagem precisa de `<a href>` para o portfólio (veja `readme-perfil.md`).
- **Fundo cinza nos ícones.** Uma `<img>` com `width` e `height` ganha o fundo de espera do GitHub. Use só `width`.
- **Cache de imagens (camo).** Ao trocar uma imagem, mude `?v=N` na URL. Imagens do GitHub Pages expiram em 10 minutos, as do `raw.githubusercontent` não.
- **Conflito de merge.** Outra sessão ou o próprio usuário pode editar o repositório ao mesmo tempo.
  - Antes de commitar, rode `git pull --rebase` e leia o que veio de fora.
  - Ao resolver um conflito, confira o arquivo inteiro: um cartão de projeto já sumiu assim.
  - Depois do push, procure `<<<<<<<` no arquivo publicado.
- **Fixar repositórios** não tem API: é o usuário que faz, pelo botão "Customize your pins".

## 2. Git e Windows

- **Quebra de linha (CRLF).** `Replace` em PowerShell com texto de várias linhas falha em silêncio. Use a ferramenta Edit, ou normalize antes com `-replace "`r`n","`n"` e confira se a troca aconteceu.
- **Pastas com colchetes** (`[slug]`): use `-LiteralPath`.
- **Codificação.** Grave com `[IO.File]::WriteAllText(path, text, (New-Object Text.UTF8Encoding $false))`, sem BOM.
- **Arquivos do usuário não commitados.** Para mexer num repositório com mudanças locais, use `git worktree add` numa pasta temporária a partir de `origin/main`, em vez de trocar de branch.

## 3. Contribuições e deploy

- **Contagem dupla de commits.** Quando um repositório local também está no GitHub, coloque o nome dele em `ignorarNoGithub`.
- **Agendamento do GitHub Actions** é pausado depois de 60 dias sem commit no repositório. Avise o usuário.

## 4. LinkedIn

- O campo "Sobre" não aceita `form_input`: clique nele e digite.
- Nas caixas de texto longas e nos textos do "Em destaque", use `form_input` e confira depois. A ação `type` perde letras.
- O formulário de nova experiência marca "Atualizar título do perfil" e sobrescreve o título: desmarque, ou restaure depois.
- Link em projeto é "Adicionar conteúdo de mídia > Adicionar link". Se a prévia falhar, clique em "Tente novamente".
- **Página de competências carrega aos poucos** e mostra as mais novas primeiro. Antes de dizer que falta uma competência, role até o fim (repita até o círculo de carregamento sumir) ou procure o nome com `find`. As competências recém-adicionadas passam para o topo, então ofereça fixar as do cargo-alvo em "Principais competências", no Sobre.
- As referências (`ref_N`) mudam depois de navegar ou salvar: rode `find` de novo antes de clicar.
- **Miniatura do "Em destaque":** o LinkedIn guarda a prévia antiga do link. Envie a imagem pelo `file_upload` no campo de arquivo que aparece depois de clicar no lápis da miniatura.

## 5. Imagens

- **Miniatura ilegível.** No "Em destaque" a imagem aparece com uns 200px de largura. Use pouco texto, letras grandes e gere em 2x (`--force-device-scale-factor=2`).
- **Nada de dado de mentira em imagem.** Um calendário ou gráfico "ilustrativo" com valores inventados quebra a regra 1. Use os dados reais ou deixe de fora.
