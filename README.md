# vinch.be

Le site de Vincent Battaglia, en [SvelteKit](https://svelte.dev/docs/kit) 3 et Svelte 5, entièrement statique.

```sh
npm install
npm run dev     # http://localhost:5173
npm run check   # types Svelte + TypeScript
npm run build   # site statique dans build/
```

## Articles

Un fichier Markdown par article dans `src/content/articles/<slug>.md`, avec un front matter dont chaque valeur est une chaîne JSON :

```md
---
title: "Titre"
date: "2026-12-06"
excerpt: "Une phrase de résumé."
image: "ar://…"
language: "fr"
txId: ""
---

Le texte en Markdown.
```

Les liens `ar://` pointent vers [Arweave](https://arweave.net), où sont stockées les images des anciens articles.
