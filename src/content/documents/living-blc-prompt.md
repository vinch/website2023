# Living Braine — An open-data-powered living 3D city

## 1. Mission

Je veux construire une reproduction interactive, immersive et géographiquement fidèle de Braine-le-Comte, en Belgique, entièrement basée sur des données géographiques publiques.

L'inspiration principale est **Living Utrecht** : https://living.aprxi.com/

Prends le temps d'étudier cette application, son rendu, ses fonctionnalités, ses interactions et sa direction artistique.

L'objectif n'est pas de construire une simple carte 3D, mais une véritable représentation vivante de la ville, à mi-chemin entre Google Earth, SimCity, Cities: Skylines et un digital twin.

Je veux pouvoir survoler ma ville, reconnaître les bâtiments, retrouver les rues que je connais, observer les trains, les voitures, les piétons, voir les ombres évoluer au cours de la journée et découvrir des informations sur chaque bâtiment.

Le résultat doit provoquer un effet « wow ».

**Real geography. Real buildings. Simulated life.**

Nom de travail : **Living Braine**.

## 2. Ta mission en tant qu'agent

Tu dois agir comme une équipe complète : ingénieur en géomatique, data engineer, développeur spécialisé en rendu 3D temps réel, game engine engineer, développeur frontend senior, product designer et technical artist.

Sois extrêmement autonome. Ne te contente pas de générer un squelette de projet, une roadmap ou une démonstration utilisant de fausses données. Recherche les véritables données, comprends leurs formats, télécharge-les, transforme-les, construis le pipeline et développe l'application.

Lorsque tu rencontres un problème, cherche des solutions alternatives avant de considérer qu'il s'agit d'un blocage. Tu peux installer les dépendances nécessaires, utiliser des outils open source, écrire des scripts Python, utiliser des commandes CLI et déléguer des recherches à des sous-agents. Privilégie toujours la construction d'un prototype fonctionnel à la rédaction de documentation théorique.

## 3. Vision produit

L'application doit permettre d'explorer Braine-le-Comte comme une ville miniature vivante. Imagine une caméra flottant au-dessus de la Grand-Place au coucher du soleil.

Les bâtiments correspondent aux véritables bâtiments. Les toitures ont des formes réalistes. Les rues correspondent aux vraies rues. Les trains circulent sur les véritables voies ferrées. Les voitures suivent le réseau routier. Les arbres se trouvent, autant que possible, aux endroits où ils existent réellement.

Lorsque je clique sur un bâtiment, je peux obtenir les informations disponibles à son sujet. Lorsque je dézoome, je découvre progressivement l'ensemble de la commune, ses villages, ses campagnes et ses forêts.

L'expérience doit être contemplative, informative et ludique. Ce n'est pas un outil SIG traditionnel destiné à des experts. C'est une application que n'importe quel habitant pourrait ouvrir et immédiatement prendre plaisir à explorer.

## 4. Périmètre géographique

### Phase initiale

Commencer par une zone d'environ 2 × 2 kilomètres autour du centre-ville de Braine-le-Comte. Coordonnées indicatives : latitude 50.61, longitude 4.14. Vérifie les coordonnées exactes et détermine automatiquement une bounding box pertinente.

La première zone doit idéalement contenir la Grand-Place, l'hôtel de ville, l'église Saint-Géry, la gare, les voies ferrées, les rues commerçantes, les quartiers résidentiels environnants et des espaces verts. Utilise ces lieux comme points de contrôle de la fidélité géographique.

### Extension

Étendre progressivement la couverture à toute la commune : Braine-le-Comte, Hennuyères, Ronquières, Henripont, Petit-Roeulx-lez-Braine, Steenkerque, le bois de la Houssière, le plan incliné de Ronquières, le canal Bruxelles-Charleroi, les campagnes et infrastructures environnantes.

Prévoir un système de tuilage et de chargement progressif. Ne charge pas l'intégralité de la commune dans la mémoire du navigateur.

## 5. Principe fondamental : la réalité avant la génération

Toute donnée mesurable doit provenir, autant que possible, d'une source réelle.

Il ne faut pas inventer la position des bâtiments, leur empreinte, leur hauteur lorsqu'elle est disponible, la forme des rues, la topographie, les infrastructures, les limites des forêts, les cours d'eau et les voies ferrées.

Nous pouvons générer procéduralement les textures des façades, fenêtres, matériaux, détails architecturaux secondaires, véhicules, piétons, animaux, animations et certaines formes de toiture en dernier recours.

Il doit être possible de distinguer les données mesurées, les données inférées et les éléments simulés. Nous voulons une représentation fidèle, pas une hallucination géographique.

## 6. Sources de données à explorer

La priorité absolue est d'exploiter les données du Service public de Wallonie. Les liens ci-dessous sont des pistes à vérifier, et non une garantie de disponibilité effective ou de licence.

### 6.1. Géoportail de la Wallonie

- https://geoportail.wallonie.be/
- https://geoportail.wallonie.be/catalogue-donnees
- https://geoportail.wallonie.be/telecharger

Explore le catalogue, les métadonnées et les services géographiques. Recherche WFS, WMS, WMTS, ArcGIS REST, GeoTIFF, GeoPackage, Shapefile, CityGML, CityJSON, LAZ/LAS et téléchargements par dalle. Ne suppose pas qu'une URL d'API existe : découvre les endpoints réels et vérifie leur fonctionnement.

### 6.2. PICC

Projet Informatique de Cartographie Continue.

- https://geoportail.wallonie.be/PICC
- https://geoportail.wallonie.be/catalogue/b795de68-726c-4bdf-a62a-a42686aa5b6f.html

Recherche les empreintes des bâtiments, voiries, trottoirs, ouvrages d'art, infrastructures, hydrographie et végétation. Analyse réellement le schéma, les attributs, les géométries et leur précision. Privilégie les empreintes PICC si elles sont plus précises ou complètes que celles d'OSM.

### 6.3. Bâtiments 3D existants — LoD1

https://geoportail.wallonie.be/catalogue/e65a7ee0-622d-44de-a1e7-411f661786ff.html

La Wallonie dispose d'une représentation 3D basée sur des acquisitions de 2013-2014. Elle peut servir de premier point de départ. Vérifie sa cohérence avec les empreintes récentes et le LiDAR 2021-2022.

### 6.4. Bâtiments 3D — LoD2

Recherche activement si les nouveaux modèles CityGML LoD2 wallons sont disponibles pour Braine-le-Comte. Des communications du SPW mentionnent des travaux de reconstruction à partir du LiDAR 2021-2022. Ne considère pas leur disponibilité comme acquise. Vérifie la couverture, la date, l'accessibilité publique, la licence, le format et le niveau réel de détail. Si disponibles, utilise-les en priorité. Sinon, reconstruis progressivement les toitures à partir du LiDAR.

### 6.5. LiDAR 2021-2022

- https://geoportail.wallonie.be/lidar
- https://geoportail.wallonie.be/catalogue/ab14b035-c9b0-4c79-a2b6-36811fca96a1.html

Exploite les points réellement nécessaires à notre zone. Ne télécharge pas l'intégralité du Hainaut : les archives provinciales peuvent être gigantesques. Identifie un téléchargement par dalle ou sous-ensemble géographique. Analyse les classifications sol, bâtiments, végétation basse, moyenne et haute, et vérifie leur qualité.

### 6.6. Modèle numérique de terrain — MNT

https://geoportail.wallonie.be/catalogue/a004e570-99d6-4fe5-b83d-49b774409278.html

Résolution annoncée de 50 cm, à vérifier. Utilise le MNT pour reconstruire la topographie réelle. Le terrain ne doit pas être plat. Prévoir plusieurs résolutions pour les zones étendues.

### 6.7. Modèle numérique de surface — MNS

Recherche le MNS wallon issu du LiDAR 2021-2022. Il représente la surface supérieure du paysage, constructions et végétation comprises. Utilise-le pour reconstruire certains volumes lorsque les nuages bruts sont difficiles à exploiter.

### 6.8. Modèle numérique de hauteur — MNH

https://geoportail.wallonie.be/catalogue/c8556b0a-132b-475f-a929-d31bbd0e61f6.html

Résolution annoncée de 50 cm. Sert à calculer la hauteur des bâtiments, détecter les arbres, estimer la hauteur de la végétation, vérifier les modèles existants et identifier les incohérences.

### 6.9. Orthophotographies aériennes

- https://geoportail.wallonie.be/catalogue/5cdf9d21-918b-4c9b-9141-dd0d09a2ec31.html
- https://geoportail.wallonie.be/catalogue/0757bc5d-d918-47f4-8e70-8600c9286be5.html (piste printemps 2026)

Utilise-les pour la texture du terrain, la vérification de la géométrie, l'identification des surfaces, l'estimation des couleurs des toitures, la végétation, les parkings et les terrains agricoles. Évite les artefacts des bâtiments photographiés sous les bâtiments 3D. Prévois des modes avec et sans orthophotographies.

### 6.10. OpenStreetMap

- https://www.openstreetmap.org/
- https://overpass-turbo.eu/
- https://download.geofabrik.de/

Enrichis les données avec les noms de rues, types de routes, sens uniques, vitesses, pistes cyclables, chemins piétons, voies ferrées, gares, arrêts de bus, commerces, restaurants, écoles, églises, bâtiments publics, parkings, cours d'eau, forêts, surfaces agricoles, installations sportives et informations architecturales. Les bâtiments OSM peuvent servir de fallback. Mets en cache les requêtes Overpass et utilise des extraits locaux à plus grande échelle.

### 6.11. Autres sources potentielles

Open Data Wallonie-Bruxelles (https://www.odwb.be/), Statbel, SNCB, TEC, Infrabel (https://opendata.infrabel.be/), IGN belge, Wikidata, inventaire du patrimoine immobilier culturel, données de la commune et limites administratives officielles. Ces sources ne doivent pas retarder le premier prototype.

## 7. Phase de recherche et audit des données

Pour chaque source, documente l'organisme, l'URL officielle, l'URL effective du service ou téléchargement, le format, le système de coordonnées, la résolution, le millésime, la couverture, la licence, le volume, la possibilité de récupérer un sous-ensemble et la qualité observée.

Crée `DATA_SOURCES.md` et un registre de provenance exploitable par l'application. Ne considère une source comme opérationnelle qu'après avoir récupéré et lu un échantillon réel. Commence par quelques centaines de mètres autour de la Grand-Place.

## 8. Architecture technique

### Frontend

TypeScript, React, Vite, Three.js, React Three Fiber si utile, Tailwind CSS, Zustand ou alternative légère, WebGL2 avec WebGPU lorsque fiable. Étudie CesiumJS également : ses capacités géospatiales et de streaming peuvent être intéressantes, tandis que Three.js offre une grande liberté artistique. Choisis selon la qualité visuelle, les performances, l'intégration des données, le streaming, la liberté de création et la complexité. Documente ton choix.

### Pipeline géospatial

Python, GDAL, Rasterio, GeoPandas, Shapely, PyProj, NumPy, PDAL ou laspy, Open3D si nécessaire, outils CityGML/CityJSON et glTF. Utilise éventuellement Rust, C++ ou des bibliothèques spécialisées si avantage évident.

### Formats de sortie

GLB/glTF, 3D Tiles si nécessaire, GeoJSON pour petits ensembles, formats binaires pour géométries volumineuses, WebP/KTX2 pour textures, données de terrain compressées, Meshopt ou Draco lorsque pertinent.

### Hébergement

Application locale d'abord, puis application statique avec assets sur stockage objet/CDN. Évite backend complexe, base de données, authentification, microservices et architecture distribuée pour le MVP.

## 9. Organisation du repository

Structure indicative, à simplifier si pertinent :

```text
living-braine/
  apps/web/
  packages/
    renderer/
    geo/
    simulation/
    shared/
  pipeline/
    sources/
    terrain/
    buildings/
    roads/
    vegetation/
    textures/
    tiles/
    validation/
  cities/braine-le-comte/config.json
  data/
    raw/
    intermediate/
    processed/
  docs/
  scripts/
  tests/
  README.md
  DATA_SOURCES.md
  AGENTS.md
```

Ne versionne pas les données volumineuses. Prévois `.gitignore`, scripts reproductibles, manifests, cache local, configurations par ville, documentation des dépendances natives et reprise des pipelines interrompus. Le projet doit fonctionner sur macOS Apple Silicon. Envisage Docker ou Conda/Mamba pour les dépendances difficiles, sans rendre Docker obligatoire inutilement.

## 10. Systèmes de coordonnées et précision géographique

Sources possibles : WGS84 EPSG:4326, Belgian Lambert 72 EPSG:31370, Belgian Lambert 2008 EPSG:3812, EPSG:3035. Utilise PyProj/GDAL. Ne traite jamais des degrés comme des mètres. Choisis un système métrique cohérent, idéalement Lambert 2008 si approprié.

Pour le rendu, définis une origine locale, recentre les coordonnées, documente les axes, évite les problèmes de précision flottante et préserve la reconversion vers latitude/longitude. Vérifie les référentiels altimétriques : ne mélange pas hauteurs ellipsoïdales et altitudes nationales.

Teste l'alignement bâtiments/routes/terrain, les conversions aller-retour et l'absence de décalage entre couches.

## 11. Génération du terrain

1. Télécharger le MNT de la zone.
2. Reprojeter et découper.
3. Traiter les NoData.
4. Générer un maillage triangulé et plusieurs niveaux de détail.
5. Calculer les normales et associer les textures.
6. Exporter dans un format performant et vérifier visuellement.

Prévoir des tuiles indépendantes sans fissures aux raccords. Ne pas exagérer le relief ; une amplification optionnelle peut être proposée mais désactivée par défaut.

## 12. Génération des bâtiments

### Stratégie A — LoD2 existant

Télécharger et découper les modèles, vérifier les géométries, préserver les surfaces de toiture et identifiants, convertir vers le web et optimiser.

### Stratégie B — Reconstruction LiDAR

Étudie Roofer : https://github.com/3DBAG/roofer et https://3dbag.github.io/roofer/ . Cet outil de l'écosystème 3D BAG reconstruit les bâtiments à partir des empreintes et nuages de points. Vérifie sa compatibilité PICC, LiDAR wallon, classifications, projections, formats et environnement. Teste sur un petit quartier. Ne réimplémente pas un algorithme complexe si un outil fiable existe.

### Stratégie C — MNH/MNS

Échantillonner empreinte, terrain et hauteurs ; estimer la hauteur des murs, détecter les variations et plans de toiture ; générer un modèle adapté. Utiliser des statistiques robustes pour ignorer arbres voisins et cheminées aberrantes.

### Stratégie D — LoD1

Utiliser les volumes existants ou extruder les empreintes avec des hauteurs mesurées. Acceptable pour le prototype, les échecs de reconstruction et les bâtiments éloignés.

### Stratégie E — Procédural

En dernier recours, générer des toitures plausibles selon empreinte, typologie, hauteur, OSM et contexte. Supporter toits plats, deux/quatre versants, croupes, mono-pente et géométries complexes lorsqu'elles sont disponibles. Génération déterministe.

Chaque bâtiment doit idéalement porter une provenance : `measured_lod2`, `lidar_reconstructed`, `height_inferred`, `procedural_roof`, `lod1_fallback`. Afficher ces informations en mode debug.

## 13. Direction artistique des bâtiments

Pas de ville composée de cubes blancs ou gris. Crée une représentation crédible de l'architecture belge : maisons mitoyennes en briques, maisons individuelles, fermes, bâtiments industriels, publics et modernes.

Bibliothèque de matériaux : briques rouges, brunes et claires, pierre, enduit blanc/beige, béton, métal, ardoise, tuiles rouges/brunes, toits plats sombres.

Façades procédurales : fenêtres, portes, vitrines, étages, soubassements, variations de couleur, encadrements. Privilégie textures, shaders et instancing, plutôt que des milliers d'objets. Déterminisme et cohérence typologique ; éviter la répétition.

Échantillonne les couleurs des toitures dans les orthophotos lorsque possible, en réduisant l'influence des ombres, végétation, panneaux solaires et éléments voisins. Ne pas tout peindre en rouge.

Bâtiments remarquables : Saint-Géry, hôtel de ville, gare, bâtiments historiques, plan incliné, ouvrages d'art. Recherche d'abord des modèles réutilisables ; modélisation manuelle exceptionnelle et séparée du pipeline générique.

## 14. Routes, chemins et infrastructures

Utilise PICC et OSM pour générer de vraies surfaces : routes principales et secondaires, rues résidentielles, chemins, trottoirs, pistes cyclables, parkings, passages piétons, ronds-points, carrefours, marquages simples. Suivre le relief et éviter le z-fighting. Traiter ponts et tunnels distinctement. Construire un graphe routier conservant sens de circulation, vitesses, connexions, restrictions et types de routes.

## 15. Chemin de fer

Reconstruire voies, aiguillages si disponibles, quais, bâtiments, passages à niveau, ponts et tunnels. Les trains doivent suivre les véritables voies. Commencer par une simulation simple, puis étudier les horaires SNCB ou données temps réel disponibles légalement. Indiquer explicitement si les trains sont simulés.

## 16. Végétation

Sources par ordre de préférence : arbres individuels officiels, détection LiDAR, analyse MNH/classes de végétation, zones OSM, génération procédurale contrôlée.

Arbres de hauteurs, volumes de cime, catégories et couleurs variés ; placement déterministe. Utiliser des meshes instanciés, géométries simplifiées à moyenne distance et billboards/imposteurs au loin. Ne pas créer un objet par arbre dans les forêts. Le bois de la Houssière est un futur test de performance. Prévoir haies, pelouses, champs, prairies, jardins et espaces publics.

## 17. Eau et surfaces naturelles

Représenter ruisseaux, étangs, canaux et autres surfaces réelles. Soigner particulièrement le canal Bruxelles-Charleroi à Ronquières. Shader d'eau léger : reflets, ondulations, éclairage, coût GPU raisonnable. Différencier champs et prairies.

## 18. Simulation : rendre la ville vivante

Ne pas prioriser la simulation avant la qualité géographique.

- **Voitures** : déplacements sur graphe réel, sens de circulation, vitesses adaptées, arrêts, carrefours, distances, variété et phares. Crédibilité visuelle avant simulation scientifique.
- **Piétons** : trottoirs, zones piétonnes, gare, Grand-Place, parcs, animations simples.
- **Cyclistes** : routes et pistes appropriées.
- **Trains** : véritables voies ferrées.
- **Bus** : tracés et arrêts TEC à terme.
- **Animaux** : oiseaux, vaches, chevaux et animaux de ferme, de manière subtile et optionnelle.
- **Temporalité** : trafic matinal, activité de la gare et des commerces, calme nocturne, éclairage progressif.

Tout cela relève d'une simulation, sauf lorsqu'une source réelle permet de l'alimenter.

## 19. Soleil, éclairage et cycle jour/nuit

Calcul astronomique fiable à partir de la latitude, longitude, date et heure locale. Fuseau Europe/Brussels. Heure réelle par défaut, lever/coucher, ombres dynamiques, golden hour, lumière nocturne, éclairage des rues, fenêtres et phares.

Ajouter un contrôle manuel de l'heure pour faire défiler une journée, avec mode automatique et heure figée. Météo ultérieure : nuages, brouillard, pluie, neige, vent, visibilité. Pas dans le MVP.

## 20. Direction artistique générale

Références : Living Utrecht, Cities: Skylines, SimCity, maquettes architecturales, cartes modernes et city builders contemplatifs. Esthétique premium de ville miniature : couleurs naturelles, lumière chaleureuse, ombres douces, atmosphère légèrement cinématographique, géométries lisibles, matériaux cohérents, détails proportionnés, interface discrète, transitions fluides.

Éviter démo Three.js générique, carte plate et cubes, couleurs criardes, textures incohérentes, dashboard SaaS, menus envahissants et effets excessifs. La ville est le produit ; l'interface doit s'effacer devant elle.

## 21. Interface utilisateur

Plein écran, aucune landing page au lancement. Arriver directement au-dessus de Braine-le-Comte.

- En haut à gauche : Living Braine, date, heure, éventuellement météo.
- En haut à droite : recherche, couches, lieux remarquables, jour/nuit, simulation, réglages graphiques et crédits.
- En bas à droite : boussole, reset caméra, nord et navigation.
- En bas à gauche : attribution, statut de simulation, performances en debug.

Interface sombre, semi-transparente, légère, panneaux flottants peu envahissants.

## 22. Navigation et caméra

Rotation autour d'un point, panoramique, zoom progressif, inclinaison, déplacement libre, clavier, trackpad, transitions animées, déplacement vers une sélection et retour à la vue initiale.

Modes : orbit, bird's-eye, top-down, street level lorsque la qualité le permet, cinematic avec trajectoires prédéfinies. Deep linking : encoder la position de caméra, orientation, inclinaison, distance et heure sélectionnée dans l'URL.

## 23. Recherche et points d'intérêt

Recherche locale prétraitée : rues, bâtiments identifiés, commerces, écoles, églises, gare, quartiers et monuments. Sur sélection, déplacement de caméra, mise en évidence et informations disponibles. Labels dépendant du zoom, éviter les superpositions.

## 24. Inspection des bâtiments

Au clic, afficher un panneau élégant : nom, adresse, type, usage, année, hauteur, altitude du terrain, surface au sol, étages, toiture, identifiant, source, niveau de détail, millésime et méthode de reconstruction, uniquement lorsque disponibles. Ne rien inventer ; signaler les estimations. Contour ou mise en évidence subtile. Préserver les identifiants même si les géométries sont regroupées.

## 25. Modes de visualisation

- Living city : matériaux réalistes, vie et éclairage naturel.
- Satellite : orthophotographies.
- Architectural : maquette neutre.
- Night : ville nocturne.
- Data mode : provenance et qualité.
- Height map : couleurs selon hauteur.
- Terrain : relief sans bâtiments.
- LiDAR : nuages de points, optionnel.

Modes secondaires non indispensables pour la première livraison ; architecture extensible.

## 26. Fonctionnalités « What if? » — long terme

Explorer des scénarios : fermer une rue, ajouter piste cyclable ou arbres, piétonniser la Grand-Place, ajouter/supprimer un bâtiment fictif, observer ses ombres, modifier la circulation, créer un parc. Conserver une couche de simulation séparée ; ne jamais altérer silencieusement les données originales. Distinguer visualisation exploratoire et étude urbanistique validée. Hors MVP.

## 27. Performances

Chrome et Safari modernes sur Mac Apple Silicon. Cibles indicatives : 60 FPS en conditions normales, au moins 30 FPS pour scènes complexes, affichage rapide, détails progressifs, navigation sans freezes perceptibles.

Techniques : spatial tiling, frustum/distance culling, instancing, batching, LOD, atlases, compression glTF, workers, chargement asynchrone, simplification, limitation des draw calls, ombres intelligentes, libération GPU explicite.

Éviter un mesh par fenêtre, un objet lourd par arbre, toutes les tuiles simultanément, textures individuelles volumineuses et calculs géospatiaux dans la boucle de rendu.

Debug : FPS, frame time, draw calls, triangles, tuiles chargées, bâtiments visibles, ressources approximatives, agents simulés. Mesurer les performances réelles avant d'annoncer un objectif atteint.

## 28. Tuilage et streaming

Découper spatialement. Assets indépendants par tuile : terrain, bâtiments, routes, végétation, eau, labels, métadonnées. Résolutions : éloignée simplifiée, intermédiaire avec toitures et végétation simplifiées, proche avec détails et matériaux fins.

Manifest : limites géographiques, fichiers, versions, tailles, niveaux de détail et provenance. Une grille régulière suffit initialement, mais ne pas imposer une réécriture pour dépasser le centre-ville.

## 29. Un moteur générique, pas un projet jetable

Living Braine doit pouvoir devenir le premier projet d'une famille : Living Mons, Nivelles, Namur, Waterloo, Charleroi, Liège. Séparer configurations locales et moteur.

```json
{
  "id": "braine-le-comte",
  "name": "Braine-le-Comte",
  "country": "BE",
  "region": "Wallonia",
  "timezone": "Europe/Brussels",
  "center": { "latitude": 50.61, "longitude": 4.14 },
  "projection": "EPSG:3812",
  "dataProvider": "wallonia"
}
```

Coordonnées indicatives à vérifier. À terme :

```bash
pnpm generate-city --city braine-le-comte
pnpm generate-city --city nivelles
```

Déterminer le périmètre, identifier et télécharger les données, cacher, générer terrain, bâtiments, routes, végétation, tuiles, manifests et rendre la ville accessible. Objectif à moyen terme, pas prérequis. Ne pas développer un framework universel avant d'afficher une première ville.

## 30. Licences et provenance

Vérifier individuellement les licences SPW, orthophotographies (CC BY si applicable), OSM (ODbL), données ferroviaires, modèles externes, textures et assets. Conserver attributions et panneau de crédits. Ne pas scraper ni exploiter les modèles propriétaires Google Maps/Earth ou Apple Maps sans autorisation. Pas de service payant sans accord. Documenter les obligations distinctes pour données brutes, bases dérivées et assets générés avant publication.

## 31. Qualité et validation

Vérifications automatiques :

- Terrain : altitudes plausibles, pas de trous, raccords, alignement textures, NoData.
- Bâtiments : géométries valides, hauteurs plausibles, pas de flottement, enfouissement, inversion, duplications ; cohérence des empreintes et toits.
- Routes : alignement, connexions, altitude, ponts, pas de traversée de bâtiments par erreur.
- Simulation : véhicules sur routes, trains sur voies, piétons non flottants.

Comparer aux orthophotos, cartes officielles, photos publiques autorisées et géométries originales. Produire des captures régulières. Utiliser Playwright ou équivalent pour les interactions et des points de caméra de référence pour les comparaisons visuelles.

## 32. Roadmap

### Milestone 0 — Data discovery

Étudier Living Utrecht, auditer les sources, vérifier LoD2, identifier les services, récupérer un échantillon et tester les coordonnées. Livrable : données réelles lisibles et correctement localisées.

### Milestone 1 — First real city

Terrain, bâtiments, hauteurs mesurées si disponibles, navigation, centre-ville. Livrable : application locale reconnaissable.

### Milestone 2 — Architectural quality

Toitures, matériaux, façades procédurales, textures, éclairage, ombres. Livrable : ville ressemblant à Braine-le-Comte plutôt qu'à des cubes.

### Milestone 3 — Streets and nature

Routes, trottoirs, rails, végétation, surfaces naturelles, eau et labels. Livrable : ville intégrée à son environnement.

### Milestone 4 — Living city

Voitures, trains, piétons, cycle jour/nuit, lumière nocturne, animations. Livrable : ville vivante.

### Milestone 5 — Exploration

Recherche, inspection, POI, cinéma, liens partageables, interface finalisée. Livrable : expérience publique convaincante.

### Milestone 6 — Scale

Tuilage avancé, streaming, commune entière, optimisation GPU, pipeline générique, deuxième ville. Livrable : architecture réutilisable.

## 33. Priorités absolues

1. Fidélité géographique.
2. Prototype réellement fonctionnel.
3. Qualité des bâtiments.
4. Qualité visuelle générale.
5. Fluidité de navigation.
6. Performance.
7. Végétation et infrastructures.
8. Simulation.
9. Fonctionnalités avancées.
10. Généralisation.

Ne pas développer une interface sophistiquée avant les données, ni la circulation avant la ressemblance géographique. Une expérimentation concrète vaut mieux que des heures d'architecture théorique.

## 34. Méthode de travail

Pour chaque étape : identifier le problème, rechercher des solutions existantes, construire une expérimentation minimale, vérifier, intégrer, documenter puis poursuivre. Sous-agents possibles pour données, modèles 3D, LiDAR, terrain, Living Utrecht, performance et design. Maintenir une architecture cohérente. Tester plusieurs approches prometteuses sur de vraies données avant de choisir.

Si une intervention manuelle est requise, poursuivre les autres sources et indiquer précisément l'URL, le format et la zone. Évite de demander des décisions techniques que tu peux prendre toi-même.

## 35. Première tâche à exécuter maintenant

**Commence immédiatement.**

A. Inspecte le repository actuel et détermine s'il faut initialiser un nouveau projet.

B. Analyse Living Utrecht et identifie les techniques et fonctionnalités observables. Ne présume pas de son implémentation interne si son code source n'est pas accessible.

C. Recherche les données wallonnes réellement accessibles pour Braine-le-Comte : LoD2, PICC, LoD1, MNT, MNH, LiDAR, orthophotographies, OSM.

D. Télécharge les premières données exploitables autour de la Grand-Place, uniquement la zone nécessaire.

E. Mets en place un pipeline minimal de conversion des véritables données en géométrie 3D.

F. Crée une première application web et affiche terrain et bâtiments, avec les meilleures données réellement disponibles.

G. Lance l'application localement. Vérifie la visibilité, la caméra et les emplacements réels. Prends une capture d'écran.

H. Évalue les résultats et détermine la meilleure stratégie pour obtenir de véritables toitures détaillées.

Ne t'arrête pas après m'avoir présenté un plan. Je veux un résultat tangible, même imparfait, constituant la fondation du projet.

## 36. Definition of Done du premier prototype

- [ ] Application accessible dans mon navigateur.
- [ ] Une véritable partie de Braine-le-Comte est affichée.
- [ ] Bâtiments correspondant à des empreintes réelles.
- [ ] Hauteurs issues de données réelles lorsque disponibles.
- [ ] Terrain correctement positionné.
- [ ] Bâtiments correctement alignés.
- [ ] Rotation, zoom et déplacement opérationnels.
- [ ] Navigation fluide.
- [ ] Sources principales documentées.
- [ ] Pipeline reproductible.
- [ ] Aucun asset de démonstration présenté comme réel.
- [ ] Centre-ville reconnaissable.

Les toitures détaillées, façades sophistiquées et animations peuvent être améliorées lors des itérations suivantes.

## 37. Ambition finale

Je veux que les habitants de Braine-le-Comte découvrent le site et passent spontanément plusieurs minutes à chercher leur maison, leur école, leur rue, leur quartier ou les endroits où ils ont grandi.

Je veux qu'ils puissent envoyer un lien à leurs amis en disant : « Regarde, c'est notre ville. »

Je veux que le projet soit suffisamment beau pour être partagé sur les réseaux sociaux, suffisamment précis pour être intéressant et suffisamment performant pour être utilisé par le grand public.

Et surtout, je veux démontrer ce qu'il est désormais possible de construire en combinant des données publiques, des technologies open source et des agents IA.

**Build something beautiful.**

**Build something real.**

**Make Braine-le-Comte come alive.**
