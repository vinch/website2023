/** Les deux lignes du plan : le métier (le code) et la nutrition (l'assiette). */
export type Line = "code" | "food" | "both";

export type Country = "be" | "us" | "es";

type Airport = { code: string; city: string; country: Country };

/** Un changement de pays : le métro ne traverse pas l'Atlantique, on prend l'avion. */
export type Flight = {
  year: string;
  from: Airport;
  to: Airport;
  /** Le genre de billet, en tête de la carte d'embarquement. */
  ticket: string;
  distance: string;
  jetlag: string;
};

const BRU: Airport = { code: "BRU", city: "Bruxelles", country: "be" };
const SFO: Airport = { code: "SFO", city: "San Francisco", country: "us" };
const BCN: Airport = { code: "BCN", city: "Barcelone", country: "es" };

export type Stop = {
  /** Année affichée en face de la station. */
  year: string;
  place: string;
  title: string;
  /** Rôle ou sous-titre, en italique. */
  role?: string;
  /** HTML court (liens autorisés), rendu tel quel. */
  text: string;
  line: Line;
  /** Clients ou utilisateurs connus (dix au plus), affichés en liste sous le texte. */
  clients?: { label: string; names: string[] };
  /** Article du blog écrit à l'époque, ou autre page du site. */
  link?: { href: string; label: string };
  /** Le vol qui précède la station, quand on change de pays pour y arriver. */
  flight?: Flight;
};

/** Du plus ancien au plus récent : on lit le plan de haut en bas. */
export const stops: Stop[] = [
  {
    year: "2001",
    place: "Mons",
    title: "Le début du siècle",
    role: "Master en informatique, UMONS",
    text: "Quatre ans d'informatique à l'université. J'en sors en 2005 avec l'envie de faire des choses moins conventionnelles qu'un poste à vie dans une banque.",
    line: "code",
    link: { href: "/article/autre-vie", label: "Lire « L'autre vie »" },
  },
  {
    year: "2006",
    place: "Braine-le-Comte",
    title: "Indépendant, et blogueur",
    role: "Des sites pour les commerçants du coin",
    text: "Je fais des sites pour les commerçants de la région et, le 12 février 2006, je lance ce blog. Il va changer ma vie : c'est grâce à lui que je décroche presque tous les jobs qui suivent.",
    line: "code",
    link: { href: "/article/10-ans", label: "Lire « 10 ans ! »" },
  },
  {
    year: "2007",
    place: "Bruxelles",
    title: "Emakina",
    role: "Front-end engineer, puis développeur Flash",
    text: "La première agence web du pays. Le responsable des développeurs lisait mon blog : pas d'entretien technique, mes articles faisaient office de CV.",
    clients: {
      label: "Clients",
      names: ["Audi", "Volkswagen", "Seat", "Pfizer", "GlaxoSmithKline", "Total", "Brussels Airlines", "Fortis", "Swift", "Wrangler"],
    },
    line: "code",
  },
  {
    year: "2009",
    place: "Bruxelles",
    title: "One Million Dollars",
    role: "Cofondateur et CTO",
    text: "Avec trois collègues d'Emakina, on monte notre propre agence, 1MD. Des sites et des applications web, de la technique au lancement : j'en suis responsable de bout en bout.",
    clients: {
      label: "Clients",
      names: ["Coca-Cola", "Nutella", "TED", "Greenpeace", "Sony Music", "Activision", "Volkswagen", "Fiat", "Axa", "Capri-Sun"],
    },
    line: "code",
  },
  {
    year: "2010",
    place: "Bruxelles",
    title: "WooRank",
    role: "Cofondateur et lead developer",
    text: "Un projet parallèle de 1MD : un outil qui analyse un site et donne des conseils pour le rendre plus visible. J'en code la première version de A à Z. On le présente à San Francisco lors de la Webmission : coup de foudre pour la ville.",
    line: "code",
  },
  {
    year: "2011",
    place: "San Francisco",
    flight: { year: "2011", from: BRU, to: SFO, ticket: "Aller simple", distance: "8 900 km", jetlag: "−9 h" },
    title: "Storify",
    role: "Product engineer",
    text: "Xavier Damman, le cofondateur belge, m'appelle. Trois mois plus tard, je vis en Californie. Je code l'interface et le serveur, et je tiens la roadmap d'un outil qui permet de raconter l'actualité à partir des réseaux sociaux. Storify sera rachetée par Livefyre, puis par Adobe.",
    clients: {
      label: "Utilisé par",
      names: ["The New York Times", "The Washington Post", "The Wall Street Journal", "The Guardian", "BBC", "CNN", "Reuters", "Maison Blanche", "Nations unies", "FC Barcelone"],
    },
    line: "code",
    link: { href: "/article/new-job-new-life", label: "Lire « New job. New life. »" },
  },
  {
    year: "2013",
    place: "San Francisco",
    title: "Instaply",
    role: "Membre fondateur, product engineer",
    text: "Le service client par SMS, pour les commerces. Je passe côté produit : la roadmap, l'UX, Scrum, et toujours du code. En trois ans et demi, l'équipe passe de 3 à presque 30 personnes, et les utilisateurs de moins de 50 à des centaines de milliers.",
    clients: {
      label: "Clients",
      names: ["Fnac", "Unibail-Rodamco", "Norauto", "Kiloutou", "Electrabel", "Clictel", "Cole Hardware"],
    },
    line: "code",
    link: { href: "/article/nouveau-defi", label: "Lire « Mon nouveau défi »" },
  },
  {
    year: "2014",
    place: "San Francisco",
    title: "98 kilos",
    role: "Le déclic",
    text: "Deux ans de burgers plus tard, mon médecin parle de diabète. J'essaie le régime cétogène, à l'opposé de tout ce qu'on m'avait appris : 15 kilos de moins en quelques mois. Je veux comprendre pourquoi, alors je lis. Une cinquantaine de livres plus tard, je n'en suis jamais sorti.",
    line: "food",
    link: { href: "/article/bonne-facon-de-manger", label: "Lire « La bonne façon de manger »" },
  },
  {
    year: "2015",
    place: "Barcelone",
    flight: { year: "2015", from: SFO, to: BCN, ticket: "Aller simple, en famille", distance: "9 600 km", jetlag: "+9 h" },
    title: "Instaply en Europe",
    role: "Ouverture de la filiale",
    text: "On ouvre un bureau à Barcelone et je déménage avec ma famille. Moins de burgers, plus de menús del día.",
    line: "code",
    link: { href: "/article/sfo-bcn", label: "Lire « SFO ✈️ BCN »" },
  },
  {
    year: "2016",
    place: "Barcelone",
    title: "Premier livre",
    role: "Un témoignage",
    text: "Mon histoire paraît dans <em>Vive l'alimentation cétogène !</em> (Leduc.s), le premier livre en français sur le sujet. Je ne suis encore qu'un témoin.",
    line: "food",
    link: { href: "/article/interview-cetogene", label: "Lire l'interview" },
  },
  {
    year: "2016",
    place: "Barcelone",
    title: "Diogeno",
    role: "Cofondateur et CEO",
    text: "Je veux être mon propre patron. Avec Diogeno, on aide des entreprises à mener leurs projets web et mobiles, du conseil jusqu'au code. En parallèle, je recrute les speakers tech du KIKK Festival à Namur.",
    line: "code",
    link: { href: "/article/next-chapter", label: "Lire « Next chapter »" },
  },
  {
    year: "2017",
    place: "Barcelone",
    title: "Ludus",
    role: "Cofondateur et CTO",
    text: "Un outil de présentation pour les créatifs, comme si Sketch et Keynote avaient eu un bébé dans le cloud. Une toute petite équipe, entièrement à distance, en tête de Product Hunt quatre mois après les débuts. L'aventure dure presque sept ans.",
    line: "code",
    link: { href: "/article/heroku", label: "Lire « Why we built Ludus on Heroku »" },
  },
  {
    year: "2019",
    place: "Bruxelles",
    flight: { year: "2018", from: BCN, to: BRU, ticket: "Retour à la maison", distance: "1 100 km", jetlag: "Aucun" },
    title: "madewithlove",
    role: "CTO en résidence",
    text: "Le Philippe Etchebest de la tech, sans les cris. Comme dans <em>Cauchemar en cuisine</em>, je débarque quelques mois dans une entreprise en difficulté : je remets de l'ordre en cuisine (la technique), je recale la carte sur ce que veulent les clients (le produit), je remotive la brigade, et je repars quand elle tourne sans moi. Fishtripr, Qualifio, La niche, puis Routinely à Amsterdam. J'anime aussi Pulse, un podcast avec des responsables produit.",
    line: "code",
  },
  {
    year: "2022",
    place: "Charleroi",
    title: "0x3 Studio",
    role: "Cofondateur et CTO",
    text: "Un studio web3, spécialisé dans Ethereum et Arweave. C'est d'ailleurs sur Arweave que sont stockées les images de ce blog.",
    line: "code",
  },
  {
    year: "2023",
    place: "Bruxelles",
    title: "Riva",
    role: "CTO",
    text: "Les deux lignes se croisent pour la première fois. Je deviens CTO de Riva, des bilans de santé centrés sur la prévention : nutrition, sport, sommeil et santé mentale.",
    line: "both",
    link: { href: "/article/riva", label: "Lire « Pourquoi Riva ? »" },
  },
  {
    year: "2025",
    place: "Instagram",
    title: "Mangeur Perdu",
    role: "Vulgarisation nutrition",
    text: "Bien manger ne devrait pas être compliqué. Je raconte ce que dix ans de lecture m'ont appris, sans jargon. Plus de 40 000 personnes suivent, et un livre arrive chez Thierry Souccar Éditions.",
    line: "food",
  },
  {
    year: "2026",
    place: "Paris",
    title: "Hexa",
    role: "CTO en résidence",
    text: "Trois mois dans un venture builder pour construire TokenX, une plateforme qui aide les entreprises à comprendre, mesurer et améliorer l'usage de l'IA dans leurs équipes. De la page blanche jusqu'au produit en production, testé avec de premiers clients.",
    line: "code",
  },
  {
    year: "Auj.",
    place: "Hennuyères",
    title: "Mes propres projets",
    role: "Terminus, pour l'instant",
    text: "Je me consacre aux projets qui me tiennent à cœur : un livre en mars 2027, une masterclass, une salle de jeux en ligne, des vins des Abruzzes et quelques autres. Je les imagine, et je les construis.",
    line: "both",
    link: { href: "/#projets", label: "Voir les projets" },
  },
];

/** Ma façon de travailler, en résumé du guide « Work With Me ». */
export const principles = [
  {
    title: "La complexité doit rapporter quelque chose",
    text: "Je cherche le chemin le plus simple qui nous fait avancer. Des fondations solides là où les erreurs coûtent cher (données, sécurité, déploiement), le strict nécessaire ailleurs.",
  },
  {
    title: "Vite, et bien fait",
    text: "Des boucles courtes, parce que tester vite aide à mieux décider. Et un produit rapide, fiable, agréable, qu'on est fiers de montrer.",
  },
  {
    title: "La confiance plutôt que le contrôle",
    text: "Je donne le contexte, les contraintes et un responsable clair, pas des instructions détaillées. Autonomie ne veut pas dire opacité : on rend son travail visible, sans théâtre.",
  },
  {
    title: "Écrit et asynchrone par défaut",
    text: "Une note courte ou une vidéo vaut souvent mieux qu'une réunion de suivi. Les réunions qui restent servent à décider, résoudre ou concevoir.",
  },
  {
    title: "Débattre, décider, avancer",
    text: "J'aime les gens qui ont un avis et me disent quand j'ai tort. Les décisions réversibles se prennent vite, les autres méritent des preuves et une trace écrite.",
  },
  {
    title: "Petites équipes, grands généralistes",
    text: "Plutôt quelques personnes solides et curieuses du produit qu'une armée. L'IA augmente leur levier, le jugement humain reste responsable du résultat.",
  },
];

/** Les grandes étapes, en tête de page. */
export const route: { place: string; when: string; country: Country }[] = [
  { place: "Hennuyères", when: "1983", country: "be" },
  { place: "Bruxelles", when: "2007", country: "be" },
  { place: "San Francisco", when: "2011", country: "us" },
  { place: "Barcelone", when: "2015", country: "es" },
  { place: "Hennuyères", when: "2018", country: "be" },
];
