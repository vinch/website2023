/** Les deux lignes du plan : le métier (le code) et la nutrition (l'assiette). */
export type Line = "code" | "food" | "both";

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
  /** Article du blog écrit à l'époque, ou autre page du site. */
  link?: { href: string; label: string };
};

/** Du plus ancien au plus récent : on lit le plan de haut en bas. */
export const stops: Stop[] = [
  {
    year: "2001",
    place: "Mons",
    title: "Le début du siècle",
    role: "Études d'informatique",
    text: "J'entre à l'université pour étudier l'informatique. J'en sors diplômé en 2005, avec l'envie de faire des choses moins conventionnelles qu'un poste à vie dans une banque.",
    line: "code",
    link: { href: "/article/autre-vie", label: "Lire « L'autre vie »" },
  },
  {
    year: "2006",
    place: "Braine-le-Comte",
    title: "Indépendant, et blogueur",
    role: "Sites web pour les commerçants du coin",
    text: "Je fais des sites pour les commerçants de la région et, le 12 février 2006, je lance ce blog. Il va changer ma vie : c'est grâce à lui que je décroche presque tous les jobs qui suivent.",
    line: "code",
    link: { href: "/article/10-ans", label: "Lire « 10 ans ! »" },
  },
  {
    year: "2007",
    place: "Bruxelles",
    title: "Emakina",
    role: "Développeur web",
    text: "La première agence web du pays. Le responsable des développeurs lisait mon blog : pas d'entretien technique, mes articles faisaient office de CV.",
    line: "code",
  },
  {
    year: "2009",
    place: "Bruxelles",
    title: "One Million Dollars",
    role: "Cofondateur",
    text: "Avec trois collègues d'Emakina, on monte notre propre agence, 1MD. Un projet parallèle y devient WooRank, un outil d'analyse de sites. En 2010, on le présente à San Francisco lors de la Webmission : coup de foudre pour la ville.",
    line: "code",
  },
  {
    year: "2011",
    place: "San Francisco",
    title: "Storify",
    role: "Front-end engineer",
    text: "Xavier Damman, le cofondateur belge, m'appelle. Trois mois plus tard, je vis en Californie. On refait tout le produit en 2012, avant le rachat par Livefyre en 2013. Je n'ai jamais autant appris qu'en un an là-bas.",
    line: "code",
    link: { href: "/article/new-job-new-life", label: "Lire « New job. New life. »" },
  },
  {
    year: "2013",
    place: "San Francisco",
    title: "Instaply",
    role: "Deuxième employé, responsable produit",
    text: "Une app pour écrire aux commerces comme à des amis. Je passe côté produit : la roadmap, l'UX, Scrum, et toujours un peu de code. En trois ans et demi, l'équipe passe de 3 à presque 30 personnes, et les utilisateurs de moins de 50 à des centaines de milliers.",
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
    place: "À distance",
    title: "Ludus",
    role: "Cofondateur et CTO",
    text: "Je veux être mon propre patron. On construit un outil de présentation en ligne pour détrôner Keynote et PowerPoint, avec une toute petite équipe, entièrement à distance. Quatre mois après les débuts, on est en tête de Product Hunt.",
    line: "code",
    link: { href: "/article/heroku", label: "Lire « Why we built Ludus on Heroku »" },
  },
  {
    year: "2023",
    place: "Bruxelles",
    title: "Riva",
    role: "Équipe fondatrice",
    text: "Les deux lignes se croisent pour la première fois. Je rejoins l'équipe fondatrice de Riva, des bilans de santé centrés sur la prévention : nutrition, sport, sommeil et santé mentale.",
    line: "both",
    link: { href: "/article/riva", label: "Lire « Pourquoi Riva ? »" },
  },
  {
    year: "2024",
    place: "Belgique",
    title: "CTO, souvent à temps partiel",
    role: "Pour d'autres startups",
    text: "Je pose l'architecture, je monte l'équipe technique et je livre la première version. Et j'apprends à construire avec l'IA, qui permet de faire beaucoup plus avec des équipes beaucoup plus petites.",
    line: "code",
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
    year: "Auj.",
    place: "Hennuyères",
    title: "Mes propres projets",
    role: "Terminus, pour l'instant",
    text: "Je me consacre aux projets qui me tiennent à cœur : un livre en mars 2027, une masterclass, une salle de jeux en ligne, des vins des Abruzzes et quelques autres. Je les imagine, et je les construis.",
    line: "both",
    link: { href: "/#projets", label: "Voir les projets" },
  },
];

export type Country = "be" | "us" | "es";

/** Les grandes étapes, en tête de page. */
export const route: { place: string; when: string; country: Country }[] = [
  { place: "Hennuyères", when: "l'enfance", country: "be" },
  { place: "Bruxelles", when: "2007", country: "be" },
  { place: "San Francisco", when: "2011", country: "us" },
  { place: "Barcelone", when: "2015", country: "es" },
  { place: "Hennuyères", when: "le retour", country: "be" },
];
