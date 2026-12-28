# vinch.be

Le site personnel de Vincent Battaglia : qui il est, ses projets, son parcours et ses articles depuis 2006. Pour qui veut le connaître ou travailler avec lui.
Ce qui lui ôterait sa valeur : un fait faux ou inventé sur lui ou sur un projet. Un chiffre ou une description de projet se vérifie sur le site ou dans le dépôt du projet.

Le fonctionnement (langues, thème, format des articles) est dans `README.md`.

## Ajouter ou déplacer un projet

- Tout est dans `src/lib/projects.ts`, dans l'ordre d'affichage : le premier est à la une, les autres en cartes. Les numéros se font seuls.
- L'image va dans `static/projects/`, son cadre dans `src/styles/site.css` (`card__frame--<nom>`). Le cadre est en 4:5, et en 4:3 sur téléphone : vérifier le recadrage dans les deux.
- À mettre à jour aussi dans `src/routes/[[lang=lang]]/+page.svelte` : le nombre de projets et la description pour Google, en français et en anglais.
- La grille a quatre colonnes sur grand écran, deux sur tablette : regarder si la dernière rangée reste pleine.

## Écrire ou corriger un article

- Lire `ECRITURE.md` avant : le ton, la typographie et les choix de mots des articles.
- `npm run articles -- --fix` corrige la typographie. Le reste de la charte se relit à la main, avec la liste « Avant de publier ».
- Dans un texte écrit par Vincent, corriger les fautes sans réécrire ses phrases.

## Partager un document

Un fichier `.md` dans `src/content/documents/` devient `/doc/<nom>`, listé nulle part (voir `README.md`). Ne pas le corriger ni le réécrire. Relire qu'il ne contient rien de privé : le dépôt est public.

## Langues

Interface en français et en anglais : chaque texte existe dans les deux. Commentaires, commits et PR en français.

## Commandes

- npm, pas pnpm : le dépôt a un `package-lock.json`.
- `npm run check` (types et typographie des articles) et `take-turns npm run build` : à passer avant toute PR. Pas de tests.
- `npm run dev -- --port $CONDUCTOR_PORT`

## En ligne

https://vinch.be, sur Vercel. **Un merge sur `main` met en ligne** ; chaque branche poussée a son aperçu. Le dépôt est public : rien de privé dedans.

Rules common to every project: rules/every-project.md in vinch/toolbox.
