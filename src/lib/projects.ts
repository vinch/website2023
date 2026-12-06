export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Adresse publique, absente tant que le projet n'est pas lancé. */
  url?: string;
  /** Mention affichée à la place du lien, par exemple « Bientôt ». */
  status?: string;
  image: string;
  imageAlt: string;
  /**
   * `cover` : l'image remplit le cadre ; `contain` : un logo centré sur la couleur de fond ;
   * `icon` : une icône d'application, aux coins arrondis.
   */
  fit: "cover" | "contain" | "icon";
  background: string;
};

export const projects: Project[] = [
  {
    id: "mangeurperdu",
    name: "Mangeur Perdu",
    tagline: "Bien manger ne devrait pas être compliqué.",
    description:
      "Un compte Instagram suivi par plus de 44 000 personnes et un livre chez Thierry Souccar Éditions, en librairie en mars 2027.",
    url: "https://mangeurperdu.com",
    image: "/projects/mangeurperdu.jpg",
    imageAlt: "Un homme préhistorique perdu dans un rayon de supermarché",
    fit: "cover",
    background: "#d99a3c",
  },
  {
    id: "rehuman",
    name: "Rehuman",
    tagline: "Learn to live again.",
    description:
      "Une masterclass de cinquante leçons, en français et en anglais, sur la façon de vivre à l'époque des machines intelligentes.",
    status: "Bientôt",
    image: "/projects/rehuman.jpg",
    imageAlt:
      "Caspar David Friedrich, Le Voyageur contemplant une mer de nuages",
    fit: "cover",
    background: "#0d0c0b",
  },
  {
    id: "encore",
    name: "Encore",
    tagline: "Une salle de jeux pour toute la famille.",
    description:
      "Plus de cent jeux classiques dans le navigateur, sans pub ni abonnement, que je construis avec mes enfants.",
    url: "https://encore.vg",
    image: "/projects/encore.svg",
    imageAlt: "Le logo d'Encore",
    fit: "icon",
    background: "#0d0e14",
  },
  {
    id: "mezzaterra",
    name: "Mezzaterra",
    tagline: "Les vins des Abruzzes, en petit comité.",
    description:
      "Les vins de trois domaines familiaux des Abruzzes, importés en direct et dégustés sur invitation.",
    url: "https://mezzaterra.be",
    image: "/projects/mezzaterra.png",
    imageAlt: "Le logo de Mezzaterra",
    fit: "cover",
    background: "#e8e5de",
  },
  {
    id: "chaoswarriors",
    name: "Chaos Warriors",
    tagline: "Un club de moto.",
    description:
      "Un club dont je suis le président et, pour l'instant, le seul membre.",
    url: "https://chaoswarriorsmc.com",
    image: "/projects/chaoswarriors.png",
    imageAlt: "Le logo de Chaos Warriors",
    fit: "contain",
    background: "#ffffff",
  },
];
