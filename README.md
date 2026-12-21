# Anotações

Blog feito com [VitePress](https://vitepress.dev) 1.6.4 e publicado no GitHub Pages.

## Rodar localmente

```bash
npm install
npm run docs:dev
```

Abra http://localhost:5173.

## Publicar

1. Em `docs/.vitepress/config.mts`, ajuste `base`:
   - repositório `seuusuario.github.io` → `'/'`
   - qualquer outro nome → `'/nome-do-repo/'`
2. Faça push para a branch `main`.
3. No GitHub: **Settings → Pages → Source → GitHub Actions**.

A cada push na `main`, o site é gerado e publicado automaticamente.

## Áreas

O blog é dividido em áreas, cada uma com sua pasta em `docs/`:

| Área               | Pasta           |
| ------------------ | --------------- |
| TI                 | `docs/ti/`      |
| Inglês             | `docs/ingles/`  |
| Bateria            | `docs/bateria/` |
| Obras e Construção | `docs/obras/`   |

Para criar uma nova, acrescente **uma linha** em `docs/.vitepress/areas.ts`:

```ts
{ slug: 'culinaria', nome: 'Culinária', descricao: 'Receitas e técnicas.' },
```

A página da área (`/culinaria/`), o card da página inicial, o menu, a barra lateral e o
formulário de nova anotação saem dessa lista. O ícone é `docs/public/icons/<slug>.svg`; sem
ele, vale o `icons/padrao.svg`. Pelo celular: em **+ Nova**, o link *Acrescente uma linha na
lista de áreas* abre esse arquivo no editor do GitHub.

## Pelo celular

- **Nova anotação:** menu **+ Nova** (`/nova`). O formulário abre o editor do GitHub com o
  arquivo e o cabeçalho prontos; é só tocar em *Commit changes*.
- **Editar:** link *Editar esta página no GitHub* no rodapé de cada página, ou *editar* na lista de posts.
- **Excluir:** link *Excluir esta anotação no GitHub* no rodapé da anotação, ou *excluir* na lista.
  O arquivo só sai quando você confirma o commit.

Precisa estar logado no GitHub no navegador. O site republica sozinho em ~1 minuto.

## Novo post

Crie o arquivo na pasta da área, por exemplo `docs/bateria/meu-post.md`:

```md
---
title: Meu post
date: 2026-12-20
description: Resumo curto.
---

# Meu post

Conteúdo...
```

Ele aparece sozinho na página da área, na barra lateral e em "Todos os posts".
