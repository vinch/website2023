# vinch.be

Le site de Vincent Battaglia, en [SvelteKit](https://svelte.dev/docs/kit) 3 et Svelte 5, entièrement statique.

```sh
npm install
npm run dev     # http://localhost:5173
npm run check   # types Svelte + TypeScript
npm run build   # site statique dans build/
```

## Langues et thème

Le site existe en français (à la racine) et en anglais (sous `/en`). Seule l'interface est traduite : les textes sont à côté de leur page, dans un objet `{ fr, en }`, et les données (`src/lib/projects.ts`, `src/lib/parcours.ts`) ont chaque texte dans les deux langues. Les articles ne sont pas traduits : ils restent dans la langue où ils ont été écrits, avec une pastille FR ou EN.

Le thème clair ou sombre suit le système, sauf si le visiteur l'a changé avec le bouton du header. Les couleurs sont dans `src/styles/tokens.css`, en `light-dark(clair, sombre)`.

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
