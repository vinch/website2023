# vinch.be

Le site de Vincent Battaglia, en [SvelteKit](https://svelte.dev/docs/kit) 3 et Svelte 5, entièrement statique.

```sh
npm install
npm run dev     # http://localhost:5173
npm run check   # types Svelte + TypeScript, et typographie des articles
npm run build   # site statique dans build/
```

## Langues et thème

Le site existe en français et en anglais, avec une seule adresse par page (`/journey`, `/blog`…). Par défaut, la langue est celle du navigateur : français si c'est sa première langue, anglais sinon. Le bouton FR/EN du header change la langue sans recharger la page et retient le choix dans un cookie `lang`.

Au build, chaque page est prérendue deux fois : en français sous son adresse, en anglais sous `/_en/…`. Ces adresses `/_en` sont internes : sur Vercel, des règles de routage (dans `vite.config.ts`) servent la version anglaise sous l'adresse publique d'après le cookie ou, à défaut, l'en-tête `Accept-Language`. Sans cet en-tête (les robots des moteurs de recherche), c'est le français. Une adresse `/en/…` tapée à la main redirige vers l'adresse sans `/en`. En local, sans ce routage, la page arrive en français puis bascule.

Seule l'interface est traduite : les textes sont à côté de leur page, dans un objet `{ fr, en }`, et les données (`src/lib/projects.ts`, `src/lib/parcours.ts`) ont chaque texte dans les deux langues. Les articles ne sont pas traduits : ils restent dans la langue où ils ont été écrits, avec une pastille FR ou EN.

Le thème clair ou sombre suit le système, sauf si le visiteur l'a changé avec le bouton du header (retenu dans le `localStorage`). Les couleurs sont dans `src/styles/tokens.css`, en `light-dark(clair, sombre)`.

## Articles

Un fichier Markdown par article dans `src/content/articles/<slug>.md`, avec un front matter dont chaque valeur est une chaîne JSON :

```md
---
title: "Titre"
date: "2026-12-06"
excerpt: "Une phrase de résumé."
image: "/articles/<slug>/cover.webp"
language: "fr"
txId: ""
---

Le texte en Markdown.
```

La façon d'écrire (ton, typographie, choix de mots) est dans [ECRITURE.md](ECRITURE.md). `npm run articles` vérifie ce qui peut l'être, et `npm run articles -- --fix` le corrige.

Les images sont dans `static/articles/<slug>/` et s'appellent par `/articles/<slug>/….webp`, dans le texte comme dans `image`. L'adresse est complétée en `https://vinch.be/…` pour les partages et le flux RSS. `image` ne sert qu'aux partages : pour la montrer dans la page, la remettre dans le texte.

Les images des anciens articles viennent d'[Arweave](https://arweave.net), où leurs originaux restent. `txId` est l'identifiant de ces articles là-bas ; il sert d'identifiant dans le flux RSS, donc on ne le change pas. Il reste vide pour les nouveaux.

## Documents partagés

Pour partager un document par son lien : déposer un fichier Markdown dans `src/content/documents/<slug>.md`. Il est en ligne sur `/doc/<slug>` après le merge, avec un bouton pour le copier, et le fichier brut est sur `/doc/<slug>.md`.

- Sa première ligne est son titre : `# Titre`. Pas de front matter, sauf pour un document en anglais : `language: "en"`, au même format que les articles.
- Aucune page du site ne liste ces documents, et ils sont fermés aux moteurs de recherche. On les lie à la main, par exemple dans un article : `[le prompt](/doc/<slug>)`. Le dépôt est public : un document y est visible aussi.
- Ils sont publiés tels quels : `npm run articles` ne les vérifie pas.
