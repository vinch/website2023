---
title: "Comment j’ai mis ma commune en 3D"
date: "2026-12-27"
excerpt: "Pas de Blender, pas de Google Earth. Des données publiques, un relevé laser fait par avion, et une IA qui écrit le code pendant que je regarde ce qui cloche."
image: "/articles/living-blc/ronquieres.webp"
language: "fr"
txId: ""
---

Depuis que [Living BLC](https://livingblc.be) est en ligne, on me pose toujours la même question : comment t’as fait ? Living BLC, c’est Braine-le-Comte en 3D dans le navigateur, toute la commune, avec plus de 21 000 bâtiments, les trains, les bus et même les avions qui passent.

La réponse courte tient en une phrase. Je suis parti de **données publiques**, des **scripts Python** les transforment en 3D, **three.js** affiche le résultat dans le navigateur, et c’est **Claude Code** qui a écrit le code. Je n’ai pas utilisé Blender, et aucune donnée ne vient de Google.

La réponse longue est un peu plus intéressante.

![Le plan incliné de Ronquières, sa tour et le canal, vus du ciel dans Living BLC](/articles/living-blc/ronquieres.webp) *Le plan incliné de Ronquières dans Living BLC.*

## Un prompt qui attendait son heure

L’idée vient de [Living Utrecht](https://living.aprxi.com/), qui fait la même chose pour la ville d’Utrecht. J’avais un prompt prêt depuis des semaines, [un document de près de 500 lignes](/doc/living-blc-prompt) qui décrivait ce que je voulais pour ma commune. J’avais essayé avec la version précédente de Claude et ce n’était pas incroyable.

Claude Opus 5.6 est sorti le 21 décembre. Le lendemain matin, j’ai redonné le même document dans un dépôt vide. L’historique du projet raconte la suite :

- **9 h 42** : le dépôt est vide.
- **11 h 01** : le centre-ville est là, avec le relief et les toits.
- **12 h 47** : toute la commune est là, avec les trains et les bus à l’horaire officiel.
- **18 h 47** : le site est ouvert à tout le monde.

Le prompt ne contenait pas de formule magique. Il disait où chercher les données, dans quel ordre travailler et à quoi on verrait que c’était réussi. Deux phrases ont beaucoup compté. La première : « Ne t’arrête pas après m’avoir présenté un plan. » La seconde : « Nous voulons une représentation fidèle, pas une hallucination géographique. »

## Tout était déjà là

Ce qui m’a le plus surpris, c’est tout ce qui existe en open data chez nous. Quatre sources font l’essentiel du travail :

- **Le PICC**, la carte de référence de la Wallonie. Elle donne le contour exact de chaque bâtiment, les bords de route, les rails, les haies et même les poteaux.
- **Le LiDAR**. En 2021 et 2022, un avion a balayé la région au laser. On en tire une grille avec une altitude par mètre, une fois pour le sol nu et une fois pour tout ce qui dépasse. Au-dessus de Braine, il est passé le 30 mars 2021, avant les feuilles.
- **Les photos aériennes** de la Région, pour la couleur des toits et la végétation.
- **OpenStreetMap**, pour les noms, les commerces et les sens uniques.

S’y ajoutent les horaires de la SNCB et du TEC, la carte des zones inondables, la météo et quelques autres.

![Le même endroit vu de quatre façons : photo aérienne, contours des bâtiments, relevé laser et Living BLC](/articles/living-blc/quatre-etapes.webp) *La Grand-Place, de la donnée au résultat. Sur la photo elle est en chantier, dans Living BLC elle est dessinée comme elle sera après les travaux.*

Public ne veut pas dire pratique. Le LiDAR se télécharge par province entière, soit deux fichiers de 3,7 et 4,9 Go pour le Hainaut, et le serveur ne permet pas d’en demander un morceau. Le script lit donc le fichier pendant qu’il arrive, garde le rectangle de la commune, jette le reste et raccroche dès qu’il a ce qu’il lui faut.

## Des points à la maison

C’est le cœur du projet. Pour chaque bâtiment, on a un contour au sol et un nuage de points au-dessus. Il faut en faire un toit.

1. On prend les points du laser qui tombent dans le contour.
2. On essaie des formes simples : toit plat, un pan, deux pans, croupes. On garde celle qui colle le mieux aux points.
3. Si ça ne colle pas, on coupe le bâtiment en deux et on recommence sur chaque morceau. C’est comme ça qu’une maison avec une annexe finit avec deux toits.
4. On descend les murs jusqu’au sol.

![Un bâtiment en trois étapes : les points du laser au-dessus du contour, les pans de toit ajustés, puis les murs](/articles/living-blc/un-toit.webp) *Un vrai bâtiment de la commune, avec les vrais points du laser et les pans que le calcul a trouvés.*

97 % des bâtiments ont reçu leur toit de cette façon. L’écart moyen entre un toit et ses points est de 20 cm pour la moitié d’entre eux, et sous les 44 cm pour neuf sur dix. Les cheminées et les lucarnes manquent, parce qu’un point par mètre ne suffit pas pour les voir.

## Et les monuments ?

L’hôtel de ville, la gare ou la tour de Ronquières méritaient mieux qu’un calcul automatique. Une trentaine de bâtiments sont donc faits un par un, mais toujours en code. Chacun est une suite d’instructions, écrites d’après des photos et posées sur les mesures officielles. En simplifiant un peu, ça ressemble à ça :

```python
mur(de=A, à=B, hauteur=9.3, matière=pierre, ouvertures=fenêtres)
toit(longueur=15.2, corniche=9.3, faîte=14.9, matière=ardoise)
```

Le château d’Henripont est fait de la même manière. Il n’en reste qu’une butte et un pan de mur, que le laser retrouve encore. Pour le reste, je me suis basé sur une peinture des environs de 1600, donc une bonne partie des mesures est supposée, et sa fiche le dit.

## Dans le navigateur

La ville est découpée en carrés de 500 mètres, chargés selon l’endroit où on regarde. Tout ne s’affiche pas avec le même détail : au loin, un arbre est une boule, et de près il a des branches et des feuilles.

Les briques et les fenêtres ne sont pas des images. La carte graphique les dessine par calcul, y compris le creux des fenêtres et la lumière à l’intérieur le soir. Ça évite de télécharger des façades pour 21 000 bâtiments.

Pour ce qui bouge, il y a le vrai et le faux. Les bus sont là où le TEC les annonce. Les trains suivent l’horaire et le retard du moment. Les avions sont ceux qui passent vraiment. Les voitures, les passants et les péniches sont inventés.

## Mon travail dans tout ça

Je n’ai pas passé mes journées à lire du code. J’ai regardé ma ville, et j’ai dit ce qui n’allait pas. La plupart de mes messages font deux lignes, avec une capture d’écran :

> J’ai vu des voitures passer à travers les bus.

> Tiens l’eau. En fait je me rends compte qu’il y a plein de bosses dedans. Elle devrait être plate.

> J’ai l’impression que t’essaies de faire passer les voitures en deux bandes alors que normalement y a pas moyen.

Chaque sujet a sa propre conversation et sa propre copie du projet, ce qui permet d’en faire avancer plusieurs en même temps. J’utilise [Conductor](https://conductor.build) pour ça. Quand un morceau est prêt, je regarde, puis je fusionne. Il y en a eu plus de 150 en six jours.

Le plus utile a été de **transformer chaque erreur en règle**. Un fichier du projet, relu par l’IA au début de chaque conversation, liste tout ce qu’on a appris : l’eau qui dort est plate, un train ne fait pas demi-tour sur sa voie, on n’invente jamais un bâtiment. Il fait aujourd’hui plus de 16 000 mots. Sans lui, chaque nouvelle conversation referait les mêmes bêtises.

Habiter ici a compté aussi. Une IA ne sait pas que deux voitures ne se croisent pas dans mon chemin.

## Le plus dur, c’est de savoir ce qui est vrai

Une ville en 3D un peu fausse, ça se fait très bien et personne ne le remarque. C’est justement le problème, et j’en ai eu quelques beaux exemples.

- **Une chapelle de 33 mètres.** La chapelle Saint-Hubert est minuscule, mais elle est sous les arbres et le laser avait mesuré les arbres. Elle fait 4,50 m.
- **Des arbres dans les airs.** Le laser prenait les câbles à haute tension pour des cimes. On en a retiré 589.
- **Un supermarché invisible.** L’Action de la chaussée de Bruxelles était trop récent pour les relevés. Sa hauteur a été calculée sur son ombre, dans les photos aériennes.
- **Des trains qui faisaient demi-tour.** À un aiguillage, le chemin le plus court passait par l’autre branche. Un ordinateur trouve ça normal.

D’où une règle que j’ai voulue dès le départ : **le site dit ce qu’il sait et ce qu’il suppose**. Un clic sur un bâtiment montre d’où vient sa forme, et un mode Fiabilité colorie toute la ville.

![Le centre de Braine-le-Comte colorié selon la fiabilité des toits](/articles/living-blc/fiabilite.webp) *Le mode Fiabilité. En vert, les toits reconstruits d’après le laser. En jaune, un ajustement incertain. En orange, une corniche mesurée mais un toit supposé. En rouge, une hauteur estimée.*

Le plus gros morceau inventé, ce sont les façades. Vues du ciel, elles n’existent pas, donc les fenêtres et les portes de presque toutes les maisons sont supposées. Un peu plus de 70 sont dessinées d’après de vraies photos, et les habitants peuvent envoyer celle de leur maison.

## Une ville, ça change

Chaque lundi, un robot va chercher les nouveaux horaires. Une fois par mois, il refait les commerces et les itinéraires. Si un résultat a l’air bizarre, il garde l’ancien et me prévient. Il cherche aussi les bâtiments qui existent en vrai et pas encore chez nous.

Le reste vient des gens. Un historien local a corrigé la place des tours des remparts, vieux plans à l’appui, et des habitants m’ont signalé des erreurs que je n’aurais jamais vues.

## Et si vous voulez essayer chez vous

Voilà ce que je ferais :

1. **Cherchez d’abord les données.** Il vous faut des contours de bâtiments et un relevé laser. En Wallonie, tout est sur le [Géoportail](https://geoportail.wallonie.be). Lisez aussi les licences.
2. **Commencez par votre place**, pas par toute la commune. Si vous la reconnaissez au premier coup d’œil, le reste suivra.
3. **Écrivez ce que vous voulez avant de lancer l’IA**, surtout ce qu’elle n’a pas le droit d’inventer.
4. **Vérifiez avec une deuxième source.** J’ai comparé mes hauteurs à un ancien modèle officiel qui n’a servi à rien d’autre.
5. **Notez chaque erreur comme une règle**, et montrez vite le résultat à des gens du coin.

L’IA a écrit le code, mais elle n’aurait rien pu faire sans des années de relevés publiés gratuitement par la Région, ni sans les bénévoles d’OpenStreetMap. Merci à eux, et au [Cercle d’histoire](https://www.cheblc.org/) pour les remparts.

Le résultat est sur [livingblc.be](https://livingblc.be). Si vous habitez Braine, allez voir votre maison et dites-moi ce qui cloche.

*Données des images : Service public de Wallonie, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr).*
