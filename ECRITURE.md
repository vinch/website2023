# Charte d'écriture

Comment s'écrivent les articles de vinch.be, pour qu'ils se ressemblent quels que soient l'année et l'outil. Les règles viennent de ce que les articles faisaient déjà le plus souvent. Pour une question qui n'est pas ici : le Larousse pour l'orthographe, et le dernier article publié pour le reste.

Les lignes marquées ⚙ sont vérifiées par `npm run articles`. `npm run articles -- --fix` corrige tout ce qui n'a qu'une bonne réponse ; un tiret long, un guillemet droit ou sans sa paire et un intertitre souligné sont seulement signalés.

## Le ton

- **« Je » et « vous ».** Vincent raconte ce qu'il a fait, vu ou pensé, et s'adresse au lecteur. Les conseils viennent de son expérience et le disent.
- **Parlé, mais tenu.** « Ça », « boulot », « truc » et un gros mot de temps en temps sont les bienvenus. Les fautes et le jargon non expliqué, non.
- **Le sujet dès les premières lignes.** Pas d'introduction qui annonce ce qu'on va dire.
- **Du concret.** Un exemple, un chiffre ou une anecdote plutôt qu'un adjectif.
- **Une opinion assumée, avec ses limites.** Dire ce qu'on ne sait pas, ce qu'on suppose, ce qui a raté.
- **Des phrases plutôt courtes**, une idée par paragraphe. Si une phrase se relit deux fois, la couper.
- **Pas de tiret long (—)** ⚙ en français : une virgule, un point ou des parenthèses. En anglais, à éviter aussi dans les nouveaux articles.
- **Rien d'inventé** : ni chiffre, ni citation, ni souvenir. Un chiffre qui n'est pas de Vincent a un lien vers sa source.

## Typographie française

| Règle | On écrit | Pas |
|---|---|---|
| Guillemets français, espaces insécables à l'intérieur ⚙ | « bonjour » | "bonjour", “bonjour” |
| Citation dans une citation | « il a dit “non” » | « il a dit « non » » |
| Espace insécable avant `:` `;` `!` `?` ⚙ | Et alors ? | Et alors? |
| Apostrophe courbe ⚙ | l’idée | l'idée |
| Points de suspension en un caractère ⚙ | on verra… | on verra... |
| Majuscules accentuées (⚙ pour les plus courantes) | À, É, Ç, États-Unis | A, E, C, Etats-Unis |
| Ligatures ⚙ | œil, cœur, œuf | oeil, coeur, oeuf |
| Pourcentages et degrés ⚙ | 80 %, 17 °C | 80%, 17°C |
| Milliers séparés, sauf les années | 5 000, 21 000 ⚙ | 5000, 21000 |
| Décimales avec une virgule | 4,50 m | 4.50 m |
| Monnaie après le nombre ⚙ | 5 000 €, 299 $ | €5000, $299 |
| Heures ⚙ | 9 h 42 | 9h42 |
| Ordinaux ⚙ | 20e siècle, 13e mois | 20ème, XXème |
| Nationalités : majuscule pour la personne seulement | un Belge, une ville belge | un belge, une ville Belge |

Dans le titre, l'espace insécable s'écrit `&nbsp;`. Ailleurs, taper une espace normale : `--fix` la remplace.

## Typographie anglaise

- Guillemets “…” ⚙, apostrophe ’ ⚙, points de suspension … ⚙.
- Pas d'espace avant `:` `;` `!` `?` ⚙, ni avant `%`.
- Milliers avec une virgule (5,000, et 21,000 ⚙), monnaie devant ($500, €1,500).
- Orthographe américaine : *color*, *favorite*, *center*.

## Mots choisis

| On écrit | Pas |
|---|---|
| startup ⚙ | start-up |
| email ⚙ | e-mail |
| le Web, un site Web ⚙ | le web |
| Internet | internet |
| cofonder, cofondateur ⚙ (en anglais : cofounder ⚙) | co-fonder, co-founder |
| Wi-Fi ⚙ | WiFi |
| connaître, coûter, goûter (orthographe classique) | connaitre, couter, gouter |
| quoi qu’il en soit ⚙ | quoiqu’il en soit |
| grand-chose ⚙ | grand chose |
| Côte à côte : coworking, side project, open source | co-working, side-project, open-source |

Les noms propres s'écrivent comme sur le site de la marque ou de la personne : GitHub, YouTube, WordPress, OpenStreetMap, three.js. Un mot anglais qui a un équivalent français courant se traduit ; un terme du métier (framework, open data, prompt) reste, sans italique.

## Mise en forme

- **Titre** : court, comme on le dirait. Une majuscule au premier mot, pas de point final.
- **`excerpt`** : une ou deux phrases qui donnent envie, sans répéter le titre. Toujours rempli.
- **Intertitres** en `##` ⚙, sans point final, dès que l'article dépasse trois ou quatre écrans. Jamais de `#` : c'est le titre.
- **Gras** pour l'idée à retenir, une fois par paragraphe au plus.
- **Italique** pour un mot étranger qu'on explique. Les titres de livres et de films vont entre guillemets, avec un lien.
- **Listes** avec `-` ⚙, ou `1.` quand l'ordre compte. Si l'élément commence par un terme en gras : `- **Terme** : la suite`.
- **Citations** de quelqu'un en `>`, avec ses mots exacts, fautes comprises si elles comptent.
- **Séparateur** : `---` seul sur sa ligne ⚙.
- **Liens** sur des mots qui disent où l'on va, pas sur « ici ».
- **Images** : un texte alternatif qui décrit ce qu'on voit, et une légende en italique qui finit par un point ⚙.

## Avant de publier

1. Relire à voix haute : ce qui accroche se réécrit.
2. Chasser les fautes que le contrôle ne voit pas : accords du participe (« les sites que j’ai cités »), `dû` et `du`, `peut-être` et `peut être`, `quant` et `quand`, `or` et `hors`, trait d'union à l'impératif (« dites-vous »).
3. Vérifier chaque nom propre, chaque chiffre et chaque lien.
4. `npm run articles -- --fix`, puis regarder l'article sur grand écran et sur téléphone.
