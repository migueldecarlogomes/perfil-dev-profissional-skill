# Currículo (criar e revisar)

O modelo está em `modelos/curriculo/cv.html` e o print em `exemplos/curriculo.png`.

## Formato

- **1 página** para estágio e júnior. **Uma coluna**, sem tabelas, ícones, foto ou barras de nível. Assim passa em ATS.
- **Seções, nesta ordem:**
  1. Cabeçalho: nome, cargo-alvo, cidade, telefone se o usuário quiser, e-mail, LinkedIn, GitHub, portfólio. Todos clicáveis.
  2. Resumo, com 2 a 3 linhas.
  3. Experiência.
  4. Projetos.
  5. Formação.
  6. Habilidades, com idiomas na última linha.

  Para quem nunca trabalhou, Projetos vem antes de Experiência.
- **Datas** no formato `mm/aaaa – mm/aaaa` ou `– atual`. Use o mesmo traço e os mesmos espaços em todas. Se a pessoa só deu o ano, use só o ano e pergunte os meses. Nunca invente o mês.
- **Sem dados sensíveis:** CPF, RG, estado civil, endereço completo, foto.
- **Ensino Médio sai** quando a pessoa já está numa graduação.
- **Certificações:** uma linha em Habilidades (`Certificações: CCNA: Introdução às Redes — Cisco Networking Academy (12/2026)`), com o mesmo nome e data do LinkedIn. Procure nas publicações do LinkedIn certificados que a pessoa esqueceu de pôr no currículo.
- **Projeto em equipe:** diga a parte da pessoa ("Desenvolvi em equipe o módulo de pagamentos do app..."), nem vago ("Participei do...") nem exagerado ("Desenvolvi o app").
- **Gerar o PDF** pelo Edge ou Chrome, sem janela:
  ```powershell
  & 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$pdf" "file:///$html"
  ```
  - Conte as páginas: `([regex]::Matches([IO.File]::ReadAllText($pdf),'/Type\s*/Page[^s]')).Count` tem que ser 1.
  - Se passar de 1 página, diminua as margens de `@page`, o `line-height` e o espaço dos `h2`. Não diminua o tamanho da fonte abaixo de 9,5pt.
  - Confira por imagem: `--screenshot` com `--window-size=820,1160`.
  - Se o Edge falhar sem mensagem (por exemplo, porque já está aberto), acrescente `--user-data-dir="<pasta temporária vazia>"`.
  - No Windows, pastas com caminho muito longo quebram o PowerShell, o Node e o Git. Gere o PDF numa pasta temporária de caminho curto e copie o resultado de volta.
- **Publicar:** copie o PDF para `public/<nome>-cv.pdf` no portfólio e para `assets/curriculo.pdf` no repositório de perfil. Os botões "Currículo" apontam para eles.

## Texto

- **Tópicos:** verbo de ação, depois contexto ou tecnologia, depois o resultado real.
  - 6 a 8 tópicos para a experiência principal, 3 para cada projeto.
  - Mantenha o mesmo tempo verbal: presente só no primeiro tópico do emprego atual ("Desenvolvo..."), passado nos demais ("Criei", "Implementei", "Corrigi").
- **Palavras-chave:** só as que a pessoa usa de verdade. Sempre que possível, copie os termos da vaga-alvo (tecnologias, ferramentas e práticas escritas como aparecem nas vagas pesquisadas em `vagas-alvo.md`).
- **Linguagem simples:** o usuário pediu "nada complexo". Sem "alavancar", "sinergia" ou "soluções robustas".
- **IA:** a IA fica nas Habilidades ("Claude Code (IA para produtividade)"). No texto dos projetos, o crédito é da pessoa.
  - Não escreva "sozinho".
  - Não esconda a IA se o usuário perguntar.

## Revisar um currículo (inclusive revisões feitas por outra IA)

1. **Leia o PDF de duas formas:** o texto extraído e uma imagem dele.
   - A extração do texto **perde marcadores e espaços**. Antes de aceitar "marcadores inconsistentes" ou "datas sem espaço", olhe a imagem.
   - Já aconteceu de os dois apontamentos serem falsos.
2. **Confira cada sugestão contra os fatos.** Sugestões que inventam algo não entram: um "em tempo real" que o código não tinha foi trocado pelo que existe de fato. Data de início se confirma com o usuário ou com o contrato.
3. **Aplique o que procede e explique o que não procede**, com o motivo.
4. **Formato da revisão para o usuário:**
   - veredito;
   - o que é crítico;
   - Antes → Depois;
   - checklist: 1 página, PDF com texto selecionável, sem dados sensíveis, links clicáveis, ATS, marcadores, formação, datas.
5. **Gere o PDF de novo** e confira 1 página, a imagem e os links.

## Versão em inglês

Só faça se o usuário mira vagas internacionais ou empresas que pedem currículo em inglês. Gere `cv-en.html` com o mesmo conteúdo:

- títulos: Summary, Experience, Projects, Education, Skills;
- datas `MM/YYYY – Present`;
- cargo: o nome que as vagas em inglês usam para o mesmo cargo e nível (ex.: "Software Engineering Intern", "Junior Data Analyst").

Publique como `<nome>-cv-en.pdf` e linke no portfólio.
