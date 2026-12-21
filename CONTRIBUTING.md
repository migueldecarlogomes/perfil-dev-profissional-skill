# Contribuir

- Siga a especificação [Agent Skills](https://agentskills.io/specification): `SKILL.md` curto, detalhes em `references/`, modelos em `modelos/`.
- Requisitos de vaga saem de pesquisa feita na hora, nunca de uma lista fixa no `SKILL.md` ou nos modelos.
- Não envie dados reais: nomes, e-mails, tokens, dados de empresa ou `config.local.json`. Nos modelos, use a pessoa fictícia Alex Exemplo.
- Os modelos de código precisam continuar rodando: confira com `node --check` nos scripts e `npm run build` no portfólio.

Antes de abrir o PR:

```shell
gh skill publish --dry-run
```
