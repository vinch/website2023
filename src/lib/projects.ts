import type { Text } from "#lib/i18n.ts";

export type Project = {
  id: string;
  name: string;
  tagline: Text;
  /** HTML court (liens autorisés), rendu tel quel. */
  description: Text;
  /** Adresse publique, absente tant que le projet n'est pas lancé. */
  url?: string;
  /** Mention affichée à la place du lien, par exemple « Bientôt ». */
  status?: Text;
  /** Étiquette du projet à la une, par exemple « Livre · mars 2027 ». */
  tag?: Text;
  /** `overlay` : calque transparent aux mêmes dimensions, posé au-dessus de l'image sans le fondu. */
  image: { src: string; alt: Text; width: number; height: number; overlay?: string };
  /** Cadre de la carte (`card__frame--<frame>` dans site.css). Absent pour le projet à la une. */
  frame?: "ludus" | "rehuman" | "livingblc" | "salle3d" | "encore" | "mezzaterra" | "brusfo" | "chaos";
};

/** Le premier projet est mis à la une, les suivants sont en cartes. */
export const projects: Project[] = [
  {
    id: "mangeurperdu",
    name: "Mangeur Perdu",
    tagline: {
      fr: "Bien manger ne devrait pas être compliqué.",
      en: "Eating well shouldn't be complicated.",
    },
    description: {
      fr: 'Un <a href="https://instagram.com/mangeurperdu">compte Instagram</a> suivi par plus de 40 000 personnes et un livre chez Thierry Souccar Éditions, en librairie en mars 2027.',
      en: 'An <a href="https://instagram.com/mangeurperdu">Instagram account</a> with more than 40,000 followers, and a book with Thierry Souccar Éditions, in French bookstores in March 2027.',
    },
    url: "https://mangeurperdu.com",
    tag: { fr: "Livre · mars 2027", en: "Book · March 2027" },
    image: {
      src: "/projects/mangeurperdu.webp",
      alt: {
        fr: "Un homme des cavernes perplexe dans un rayon de supermarché",
        en: "A puzzled caveman in a supermarket aisle",
      },
      width: 1200,
      height: 630,
      overlay: "/projects/mangeurperdu-questions.webp",
    },
  },
  {
    id: "livingblc",
    name: "Living BLC",
    tagline: { fr: "Braine-le-Comte en 3D, maison par maison.", en: "Braine-le-Comte in 3D, house by house." },
    description: {
      fr: "Ma commune à survoler dans le navigateur : plus de 21 000 bâtiments et le relief, tirés de données publiques, avec les trains et les bus à l'horaire officiel.",
      en: "My Belgian hometown, to fly over in the browser: more than 21,000 buildings and the terrain, drawn from public data, with trains and buses running on the official timetable.",
    },
    url: "https://livingblc.be",
    image: {
      src: "/projects/livingblc.webp",
      alt: {
        fr: "Vue 3D du centre de Braine-le-Comte autour de l'église Saint-Géry",
        en: "3D view of central Braine-le-Comte around Saint-Géry church",
      },
      width: 1200,
      height: 750,
    },
    frame: "livingblc",
  },
  {
    id: "salle3d",
    name: "Salle 3D",
    tagline: { fr: "Un village des Abruzzes, entre deux montagnes.", en: "A village in Abruzzo, between two mountains." },
    description: {
      fr: "Salle, en Italie, à survoler ou à parcourir à pied dans le navigateur : les maisons, le pont de Morandi, le château et les montagnes, reconstruits d'après des données publiques.",
      en: "Salle, in Italy, to fly over or walk through in the browser: the houses, the Morandi bridge, the castle and the mountains, rebuilt from public data.",
    },
    url: "https://salle3d.it",
    image: {
      src: "/projects/salle3d.webp",
      alt: {
        fr: "Vue 3D du pont de Morandi au-dessus des gorges, avec le village de Salle et la Majella enneigée derrière",
        en: "3D view of the Morandi bridge over the gorge, with the village of Salle and the snowy Majella behind",
      },
      width: 1200,
      height: 1200,
    },
    frame: "salle3d",
  },
  {
    id: "encore",
    name: "Encore",
    tagline: { fr: "Une salle de jeux pour toute la famille.", en: "An arcade for the whole family." },
    description: {
      fr: "Plus de cent jeux classiques dans le navigateur, sans pub ni abonnement, que je construis avec mes enfants.",
      en: "More than a hundred classic games in the browser, with no ads and no subscription, that I build with my kids.",
    },
    url: "https://encore.vg",
    image: { src: "/projects/encore.svg", alt: { fr: "Logo d'Encore", en: "Encore logo" }, width: 32, height: 32 },
    frame: "encore",
  },
  {
    id: "rehuman",
    name: "Rehuman",
    tagline: { fr: "Learn to live again.", en: "Learn to live again." },
    description: {
      fr: "Une masterclass de quarante leçons, en français et en anglais, sur la façon de vivre à l'époque des machines intelligentes.",
      en: "A forty-lesson masterclass, in English and French, on how to live in the age of intelligent machines.",
    },
    url: "https://rehuman.now",
    image: {
      src: "/projects/rehuman.webp",
      alt: {
        fr: "Le Voyageur contemplant une mer de nuages, Caspar David Friedrich",
        en: "Wanderer above the Sea of Fog, Caspar David Friedrich",
      },
      width: 1091,
      height: 1400,
    },
    frame: "rehuman",
  },
  {
    id: "ludus",
    name: "Ludus",
    tagline: {
      fr: "Comme si Figma et Google Slides avaient eu un bébé.",
      en: "As if Figma and Google Slides had a baby.",
    },
    description: {
      fr: "Un outil de présentation pour les créatifs, que j'ai cofondé en 2017. Une version de bureau open source est en préparation.",
      en: "A presentation tool for creative people, which I cofounded in 2017. An open-source desktop version is in the works.",
    },
    url: "https://ludus.one",
    image: { src: "/projects/ludus.svg", alt: { fr: "Logo de Ludus", en: "Ludus logo" }, width: 38, height: 58 },
    frame: "ludus",
  },
  {
    id: "mezzaterra",
    name: "Mezzaterra",
    tagline: { fr: "Les vins des Abruzzes, en petit comité.", en: "Wines from Abruzzo, among friends." },
    description: {
      fr: "Les vins de trois domaines familiaux des Abruzzes, importés en direct et dégustés sur invitation.",
      en: "Wines from three family estates in Abruzzo, imported directly and tasted by invitation.",
    },
    url: "https://mezzaterra.be",
    image: {
      src: "/projects/mezzaterra.webp",
      alt: { fr: "Logo de Mezzaterra", en: "Mezzaterra logo" },
      width: 1000,
      height: 1000,
    },
    frame: "mezzaterra",
  },
  {
    id: "brusfo",
    name: "BRUSFO",
    tagline: { fr: "Le vol direct qui manque.", en: "The missing direct flight." },
    description: {
      fr: "Une campagne pour obtenir un vol sans escale entre Bruxelles et San Francisco, avec l'objectif de réunir 10 000 signatures.",
      en: "A campaign for a nonstop flight between Brussels and San Francisco, aiming for 10,000 signatures.",
    },
    url: "https://brusfo.com",
    image: {
      src: "/projects/brusfo.svg",
      alt: {
        fr: "Logo de BRUSFO, une route en pointillés entre deux points",
        en: "BRUSFO logo, a dotted route between two points",
      },
      width: 280,
      height: 80,
    },
    frame: "brusfo",
  },
  {
    id: "chaoswarriors",
    name: "Chaos Warriors",
    tagline: { fr: "Un club de moto.", en: "A motorcycle club." },
    description: {
      fr: "Un club dont je suis le président et, pour l'instant, le seul membre.",
      en: "A club of which I am the president and, for now, the only member.",
    },
    url: "https://chaoswarriors.com",
    image: {
      src: "/projects/chaoswarriors.svg",
      alt: { fr: "Écusson du club Chaos Warriors", en: "Chaos Warriors club patch" },
      width: 938,
      height: 938,
    },
    frame: "chaos",
  },
];

export const host = (url: string) => new URL(url).host;
