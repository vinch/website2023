export type Project = {
  id: string;
  name: string;
  tagline: string;
  /** HTML court (liens autorisés), rendu tel quel. */
  description: string;
  /** Adresse publique, absente tant que le projet n'est pas lancé. */
  url?: string;
  /** Mention affichée à la place du lien, par exemple « Bientôt ». */
  status?: string;
  /** Étiquette du projet à la une, par exemple « Livre · mars 2027 ». */
  tag?: string;
  /** `overlay` : calque transparent aux mêmes dimensions, posé au-dessus de l'image sans le fondu. */
  image: { src: string; alt: string; width: number; height: number; overlay?: string };
  /** Cadre de la carte (`card__frame--<frame>` dans site.css). Absent pour le projet à la une. */
  frame?: "rehuman" | "encore" | "mezzaterra" | "brusfo" | "chaos";
};

/** Le premier projet est mis à la une, les suivants sont en cartes. */
export const projects: Project[] = [
  {
    id: "mangeurperdu",
    name: "Mangeur Perdu",
    tagline: "Bien manger ne devrait pas être compliqué.",
    description:
      'Un <a href="https://instagram.com/mangeurperdu">compte Instagram</a> suivi par plus de 40 000 personnes et un livre chez Thierry Souccar Éditions, en librairie en mars 2027.',
    url: "https://mangeurperdu.com",
    tag: "Livre · mars 2027",
    image: {
      src: "/projects/mangeurperdu.webp",
      alt: "Un homme des cavernes perplexe dans un rayon de supermarché",
      width: 1200,
      height: 630,
      overlay: "/projects/mangeurperdu-questions.webp",
    },
  },
  {
    id: "rehuman",
    name: "Rehuman",
    tagline: "Learn to live again.",
    description:
      "Une masterclass de cinquante leçons, en français et en anglais, sur la façon de vivre à l'époque des machines intelligentes.",
    url: "https://rehuman.now",
    image: {
      src: "/projects/rehuman.webp",
      alt: "Le Voyageur contemplant une mer de nuages, Caspar David Friedrich",
      width: 1091,
      height: 1400,
    },
    frame: "rehuman",
  },
  {
    id: "encore",
    name: "Encore",
    tagline: "Une salle de jeux pour toute la famille.",
    description:
      "Plus de cent jeux classiques dans le navigateur, sans pub ni abonnement, que je construis avec mes enfants.",
    url: "https://encore.vg",
    image: { src: "/projects/encore.svg", alt: "Logo d'Encore", width: 32, height: 32 },
    frame: "encore",
  },
  {
    id: "mezzaterra",
    name: "Mezzaterra",
    tagline: "Les vins des Abruzzes, en petit comité.",
    description:
      "Les vins de trois domaines familiaux des Abruzzes, importés en direct et dégustés sur invitation.",
    url: "https://mezzaterra.be",
    image: {
      src: "/projects/mezzaterra.webp",
      alt: "Logo de Mezzaterra",
      width: 1000,
      height: 1000,
    },
    frame: "mezzaterra",
  },
  {
    id: "brusfo",
    name: "BRUSFO",
    tagline: "Le vol direct qui manque.",
    description:
      "Une campagne pour obtenir un vol sans escale entre Bruxelles et San Francisco, avec l'objectif de réunir 10 000 signatures.",
    url: "https://brusfo.com",
    image: {
      src: "/projects/brusfo.svg",
      alt: "Logo de BRUSFO, une route en pointillés entre deux points",
      width: 280,
      height: 80,
    },
    frame: "brusfo",
  },
  {
    id: "chaoswarriors",
    name: "Chaos Warriors",
    tagline: "Un club de moto.",
    description:
      "Un club dont je suis le président et, pour l'instant, le seul membre.",
    url: "https://chaoswarriors.com",
    image: {
      src: "/projects/chaoswarriors.svg",
      alt: "Écusson du club Chaos Warriors",
      width: 938,
      height: 938,
    },
    frame: "chaos",
  },
];

export const host = (url: string) => new URL(url).host;
