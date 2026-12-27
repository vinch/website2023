---
title: "Éviter (un peu) le plagiat…"
date: "2010-11-29"
excerpt: "Quelques lignes de JavaScript pour accueillir ceux qui copient votre site sans réfléchir."
image: "/articles/plagiat/cover.webp"
language: "fr"
txId: "sVVsyOPyKG9LP2Gdr0akwaz-DDn50Q8svhNEExtiuRE"
---

Il y a quelques jours, [on me faisait remarquer](http://twitter.com/ThibautNinove/status/8511503065944064) que le site de [1MD](http://1md.be) avait été plagié une nouvelle fois. Allez donc jeter un œil au (nouveau ?) site de [Dual Design](http://www.dual-design.com/) pour vous faire votre propre idée. Même si tout le monde a tendance à dire que c’est « la rançon de la gloire », j’aimerais pouvoir éviter cela à l’avenir.

Le problème avec les sites XHTML/CSS/JS, c’est que tout est **facilement copiable** (surtout avec des outils comme [Firebug](http://getfirebug.com/) qui décortiquent le moindre petit organe de votre site Web). C’est moins facile en Flash d’ailleurs mais c’est un autre débat.

Voici l’objet d’une réflexion que j’avais eue avec [Benjamin](https://www.linkedin.com/in/bendc) il y a plusieurs mois, après une énième copie du site [http://deaxon.com](http://deaxon.com/) (un super site). En effet, on s’était rendu compte que les plagiaires copiaient **tout**, sans exception, sans réfléchir.

Ajoutez simplement ceci dans votre fichier JavaScript (plus ou moins n’importe où) :

```
if (window.location.host != 'deaxon.com') {
    document.body.innerHTML = '';
    alert("Hep, pauv' con, c'est pas bien de copier le travail des autres !");
}
```

Cela va effacer tout le contenu HTML du document et insulter joyeusement votre plagiaire (y a pas de raison après tout). Il faut évidemment remplacer « deaxon.com » par l’URL de votre site (sans « http:// », tapez `window.location.host` dans la console de Firebug si vous n’êtes pas sûr de vous).

Pour que ce soit moins facilement détectable, vous pouvez obfusquer ce bout de code en utilisant un des nombreux outils du genre ([celui-ci](http://www.javascriptobfuscator.com) par exemple) disponibles sur le Web.

N’hésitez pas ensuite à passer l’entièreté de votre fichier dans le [packer de Dean Edwards](http://dean.edwards.name/packer/) pour rendre tout ça illisible (NB : le but premier du packer est de réduire considérablement la taille des fichiers JavaScript, afin d’améliorer les performances).

L’insulte peut être adaptée selon vos habitudes et goûts personnels.

Ce « truc » est évidemment facile à contourner pour les plus futés, mais pourrait bloquer les plus idiots, qui abandonneront vite (j’espère).
