import type { Localized, Text } from "#lib/i18n.ts";

/** Les deux lignes du plan : le métier (le code) et la nutrition (l'assiette). */
export type Line = "code" | "food" | "both";

export type Country = "be" | "us" | "es";

type Airport = { code: string; city: Localized; country: Country };

/** Un changement de pays : le métro ne traverse pas l'Atlantique, on prend l'avion. */
export type Flight = {
  year: string;
  from: Airport;
  to: Airport;
  /** Le genre de billet, en tête de la carte d'embarquement. */
  ticket: Text;
  distance: Text;
  jetlag: Localized;
};

const BRU: Airport = { code: "BRU", city: { fr: "Bruxelles", en: "Brussels" }, country: "be" };
const SFO: Airport = { code: "SFO", city: "San Francisco", country: "us" };
const BCN: Airport = { code: "BCN", city: { fr: "Barcelone", en: "Barcelona" }, country: "es" };

const BRUXELLES: Text = { fr: "Bruxelles", en: "Brussels" };
const BARCELONE: Text = { fr: "Barcelone", en: "Barcelona" };

export type Stop = {
  /** Année affichée en face de la station. */
  year: Localized;
  place: Localized;
  title: Localized;
  /** Rôle ou sous-titre, en italique. */
  role?: Localized;
  /** HTML court (liens autorisés), rendu tel quel. */
  text: Text;
  line: Line;
  /** Clients ou utilisateurs connus (dix au plus), affichés en liste sous le texte. */
  clients?: { label: Localized; names: Localized[] };
  /** Article du blog écrit à l'époque, ou autre page du site (sans préfixe de langue). */
  link?: { href: string; label: Text };
  /** Le vol qui précède la station, quand on change de pays pour y arriver. */
  flight?: Flight;
};

const CLIENTS = "Clients";

/** Du plus ancien au plus récent : on lit le plan de haut en bas. */
export const stops: Stop[] = [
  {
    year: "2001",
    place: "Mons",
    title: { fr: "Le début du siècle", en: "The turn of the century" },
    role: { fr: "Master en informatique, UMONS", en: "Master’s in computer science, UMONS" },
    text: {
      fr: "Quatre ans d'informatique à l'université. J'en sors en 2005 avec l'envie de faire des choses moins conventionnelles qu'un poste à vie dans une banque.",
      en: "Four years of computer science at university. I graduate in 2005 wanting to do something less conventional than a job for life at a bank.",
    },
    line: "code",
    link: { href: "/article/autre-vie", label: { fr: "Lire « L'autre vie »", en: "Read “L’autre vie” (in French)" } },
  },
  {
    year: "2006",
    place: "Braine-le-Comte",
    title: { fr: "Indépendant, et blogueur", en: "Freelancer, and blogger" },
    role: { fr: "Des sites pour les commerçants du coin", en: "Websites for local shops" },
    text: {
      fr: "Je fais des sites pour les commerçants de la région et, le 12 février 2006, je lance ce blog. Il va changer ma vie : c'est grâce à lui que je décroche presque tous les jobs qui suivent.",
      en: "I build websites for local shops and, on February 12, 2006, I start this blog. It will change my life: it’s how I land almost every job that follows.",
    },
    line: "code",
    link: { href: "/article/10-ans", label: { fr: "Lire « 10 ans ! »", en: "Read “10 ans !” (in French)" } },
  },
  {
    year: "2007",
    place: BRUXELLES,
    title: "Emakina",
    role: { fr: "Front-end engineer, puis développeur Flash", en: "Front-end engineer, then Flash developer" },
    text: {
      fr: "La première agence web du pays. Le responsable des développeurs lisait mon blog : pas d'entretien technique, mes articles faisaient office de CV.",
      en: "The country’s leading web agency. The head of development read my blog: no technical interview, my posts were my résumé.",
    },
    clients: {
      label: CLIENTS,
      names: ["Audi", "Volkswagen", "Seat", "Pfizer", "GlaxoSmithKline", "Total", "Brussels Airlines", "Fortis", "Swift", "Wrangler"],
    },
    line: "code",
  },
  {
    year: "2009",
    place: BRUXELLES,
    title: "One Million Dollars",
    role: { fr: "Cofondateur et CTO", en: "Cofounder and CTO" },
    text: {
      fr: "Avec trois collègues d'Emakina, on monte notre propre agence, 1MD. Des sites et des applications web, de la technique au lancement : j'en suis responsable de bout en bout.",
      en: "With three colleagues from Emakina, we start our own agency, 1MD. Websites and web apps, from the tech to the launch: I own them end to end.",
    },
    clients: {
      label: CLIENTS,
      names: ["Coca-Cola", "Nutella", "TED", "Greenpeace", "Sony Music", "Activision", "Volkswagen", "Fiat", "Axa", "Capri-Sun"],
    },
    line: "code",
  },
  {
    year: "2010",
    place: BRUXELLES,
    title: "WooRank",
    role: { fr: "Cofondateur et lead developer", en: "Cofounder and lead developer" },
    text: {
      fr: "Un projet parallèle de 1MD : un outil qui analyse un site et donne des conseils pour le rendre plus visible. J'en code la première version de A à Z. On le présente à San Francisco lors de la Webmission : coup de foudre pour la ville.",
      en: "A side project at 1MD: a tool that analyzes a website and gives advice to make it more visible. I code the first version from A to Z. We pitch it in San Francisco during the Webmission: love at first sight with the city.",
    },
    line: "code",
  },
  {
    year: "2011",
    place: "San Francisco",
    flight: {
      year: "2011",
      from: BRU,
      to: SFO,
      ticket: { fr: "Aller simple", en: "One way" },
      distance: { fr: "8 900 km", en: "8,900 km" },
      jetlag: "−9 h",
    },
    title: "Storify",
    role: "Product engineer",
    text: {
      fr: "Xavier Damman, le cofondateur belge, m'appelle. Trois mois plus tard, je vis en Californie. Je code l'interface et le serveur, et je tiens la roadmap d'un outil qui permet de raconter l'actualité à partir des réseaux sociaux. Storify sera rachetée par Livefyre, puis par Adobe.",
      en: "Xavier Damman, the Belgian cofounder, calls me. Three months later, I live in California. I code the front end and the back end, and I own the roadmap of a tool for telling the news through social media. Storify will be acquired by Livefyre, then by Adobe.",
    },
    clients: {
      label: { fr: "Utilisé par", en: "Used by" },
      names: [
        "The New York Times",
        "The Washington Post",
        "The Wall Street Journal",
        "The Guardian",
        "BBC",
        "CNN",
        "Reuters",
        { fr: "Maison Blanche", en: "The White House" },
        { fr: "Nations unies", en: "United Nations" },
        { fr: "FC Barcelone", en: "FC Barcelona" },
      ],
    },
    line: "code",
    link: {
      href: "/article/new-job-new-life",
      label: { fr: "Lire « New job. New life. »", en: "Read “New job. New life.” (in French)" },
    },
  },
  {
    year: "2013",
    place: "San Francisco",
    title: "Instaply",
    role: { fr: "Membre fondateur, product engineer", en: "Founding member, product engineer" },
    text: {
      fr: "Le service client par SMS, pour les commerces. Je passe côté produit : la roadmap, l'UX, Scrum, et toujours du code. En trois ans et demi, l'équipe passe de 3 à presque 30 personnes, et les utilisateurs de moins de 50 à des centaines de milliers.",
      en: "Customer service over text messages, for businesses. I move to the product side: the roadmap, UX, Scrum, and still some code. In three and a half years, the team grows from 3 to almost 30 people, and the users from fewer than 50 to hundreds of thousands.",
    },
    clients: {
      label: CLIENTS,
      names: ["Fnac", "Unibail-Rodamco", "Norauto", "Kiloutou", "Electrabel", "Clictel", "Cole Hardware"],
    },
    line: "code",
    link: { href: "/article/nouveau-defi", label: { fr: "Lire « Mon nouveau défi »", en: "Read “Mon nouveau défi” (in French)" } },
  },
  {
    year: "2014",
    place: "San Francisco",
    title: "98 kilos",
    role: { fr: "Le déclic", en: "The wake-up call" },
    text: {
      fr: "Deux ans de burgers plus tard, mon médecin parle de diabète. J'essaie le régime cétogène, à l'opposé de tout ce qu'on m'avait appris : 15 kilos de moins en quelques mois. Je veux comprendre pourquoi, alors je lis. Une cinquantaine de livres plus tard, je n'en suis jamais sorti.",
      en: "Two years of burgers later, my doctor mentions diabetes. I try the ketogenic diet, the opposite of everything I had been taught: 15 kilos lighter in a few months. I want to understand why, so I read. Some fifty books later, I never stopped.",
    },
    line: "food",
    link: {
      href: "/article/bonne-facon-de-manger",
      label: { fr: "Lire « La bonne façon de manger »", en: "Read “La bonne façon de manger” (in French)" },
    },
  },
  {
    year: "2015",
    place: BARCELONE,
    flight: {
      year: "2015",
      from: SFO,
      to: BCN,
      ticket: { fr: "Aller simple, en famille", en: "One way, with the family" },
      distance: { fr: "9 600 km", en: "9,600 km" },
      jetlag: "+9 h",
    },
    title: { fr: "Instaply en Europe", en: "Instaply in Europe" },
    role: { fr: "Ouverture de la filiale", en: "Opening the European office" },
    text: {
      fr: "On ouvre un bureau à Barcelone et je déménage avec ma famille. Moins de burgers, plus de menús del día.",
      en: "We open an office in Barcelona and I move there with my family. Fewer burgers, more menús del día.",
    },
    line: "code",
    link: { href: "/article/sfo-bcn", label: { fr: "Lire « SFO ✈️ BCN »", en: "Read “SFO ✈️ BCN”" } },
  },
  {
    year: "2016",
    place: BARCELONE,
    title: { fr: "Premier livre", en: "First book" },
    role: { fr: "Un témoignage", en: "A testimony" },
    text: {
      fr: "Mon histoire paraît dans <em>Vive l'alimentation cétogène !</em> (Leduc.s), le premier livre en français sur le sujet. Je ne suis encore qu'un témoin.",
      en: "My story appears in <em>Vive l'alimentation cétogène !</em> (Leduc.s), the first book in French on the subject. I’m still just a witness.",
    },
    line: "food",
    link: { href: "/article/interview-cetogene", label: { fr: "Lire l'interview", en: "Read the interview (in French)" } },
  },
  {
    year: "2016",
    place: BARCELONE,
    title: "Diogeno",
    role: { fr: "Cofondateur et CEO", en: "Cofounder and CEO" },
    text: {
      fr: "Je veux être mon propre patron. Avec Diogeno, on aide des entreprises à mener leurs projets web et mobiles, du conseil jusqu'au code. En parallèle, je recrute les speakers tech du KIKK Festival à Namur.",
      en: "I want to be my own boss. With Diogeno, we help companies run their web and mobile projects, from advice to code. On the side, I book the tech speakers for the KIKK Festival in Namur.",
    },
    line: "code",
    link: { href: "/article/next-chapter", label: { fr: "Lire « Next chapter »", en: "Read “Next chapter”" } },
  },
  {
    year: "2017",
    place: BARCELONE,
    title: "Ludus",
    role: { fr: "Cofondateur et CTO", en: "Cofounder and CTO" },
    text: {
      fr: "Un outil de présentation pour les créatifs, comme si Sketch et Keynote avaient eu un bébé dans le cloud. Une toute petite équipe, entièrement à distance, en tête de Product Hunt quatre mois après les débuts. L'aventure continue aujourd'hui.",
      en: "A presentation tool for creative people, as if Sketch and Keynote had a baby in the cloud. A tiny, fully remote team, at the top of Product Hunt four months in. The adventure still goes on today.",
    },
    line: "code",
    link: { href: "/article/heroku", label: { fr: "Lire « Why we built Ludus on Heroku »", en: "Read “Why we built Ludus on Heroku”" } },
  },
  {
    year: "2019",
    place: "Leuven",
    flight: {
      year: "2018",
      from: BCN,
      to: BRU,
      ticket: { fr: "Retour à la maison", en: "Back home" },
      distance: { fr: "1 100 km", en: "1,100 km" },
      jetlag: { fr: "Aucun", en: "None" },
    },
    title: "madewithlove",
    role: { fr: "CTO en résidence", en: "CTO in residence" },
    text: {
      fr: "Le Philippe Etchebest de la tech, sans les cris. Comme dans <em>Cauchemar en cuisine</em>, je débarque quelques mois dans une entreprise en difficulté : je remets de l'ordre en cuisine (la technique), je recale la carte sur ce que veulent les clients (le produit), je remotive la brigade, et je repars quand elle tourne sans moi. Fishtripr, Qualifio, La niche, puis Routinely à Amsterdam. J'anime aussi Pulse, un podcast avec des responsables produit.",
      en: "The Gordon Ramsay of tech, minus the shouting. Like in <em>Kitchen Nightmares</em>, I drop into a struggling company for a few months: I clean up the kitchen (the tech), rework the menu around what customers want (the product), get the crew fired up again, and leave once it runs without me. Fishtripr, Qualifio, La niche, then Routinely in Amsterdam. I also host Pulse, a podcast with product leaders.",
    },
    line: "code",
  },
  {
    year: "2022",
    place: "Charleroi",
    title: "0x3 Studio",
    role: { fr: "Cofondateur et CTO", en: "Cofounder and CTO" },
    text: {
      fr: "Un studio web3, spécialisé dans Ethereum et Arweave. C'est d'ailleurs sur Arweave que sont stockées les images de ce blog.",
      en: "A web3 studio, focused on Ethereum and Arweave. That’s actually where the images of this blog are stored.",
    },
    line: "code",
  },
  {
    year: "2023",
    place: BRUXELLES,
    title: "Riva",
    role: "CTO",
    text: {
      fr: "Les deux lignes se croisent pour la première fois. Je deviens CTO de Riva, des bilans de santé centrés sur la prévention : nutrition, sport, sommeil et santé mentale.",
      en: "The two lines cross for the first time. I become CTO of Riva, health check-ups focused on prevention: nutrition, exercise, sleep and mental health.",
    },
    line: "both",
    link: { href: "/article/riva", label: { fr: "Lire « Pourquoi Riva ? »", en: "Read “Pourquoi Riva ?” (in French)" } },
  },
  {
    year: "2025",
    place: "Instagram",
    title: "Mangeur Perdu",
    role: { fr: "Vulgarisation nutrition", en: "Nutrition, made simple" },
    text: {
      fr: "Bien manger ne devrait pas être compliqué. Je raconte ce que dix ans de lecture m'ont appris, sans jargon. Plus de 40 000 personnes suivent, et un livre arrive chez Thierry Souccar Éditions.",
      en: "Eating well shouldn’t be complicated. I share what ten years of reading taught me, without the jargon, in French. More than 40,000 people follow along, and a book is coming out with Thierry Souccar Éditions.",
    },
    line: "food",
  },
  {
    year: "2026",
    place: "Paris",
    title: "Hexa",
    role: { fr: "CTO en résidence", en: "CTO in residence" },
    text: {
      fr: "Trois mois dans un venture builder pour construire TokenX, une plateforme qui aide les entreprises à comprendre, mesurer et améliorer l'usage de l'IA dans leurs équipes. De la page blanche jusqu'au produit en production, testé avec de premiers clients.",
      en: "Three months at a venture builder to build TokenX, a platform that helps companies understand, measure and improve how their teams use AI. From a blank page to a product in production, tested with its first customers.",
    },
    line: "code",
  },
  {
    year: { fr: "Auj.", en: "Now" },
    place: "Hennuyères",
    title: { fr: "Mes propres projets", en: "My own projects" },
    role: { fr: "Terminus, pour l'instant", en: "End of the line, for now" },
    text: {
      fr: "Je me consacre aux projets qui me tiennent à cœur : Ludus, un livre en mars 2027, une masterclass, une salle de jeux en ligne, des vins des Abruzzes et quelques autres. Je les imagine, et je les construis.",
      en: "I focus on the projects closest to my heart: Ludus, a book in March 2027, a masterclass, an online arcade, wines from Abruzzo and a few others. I dream them up, and I build them.",
    },
    line: "both",
    link: { href: "/#projects", label: { fr: "Voir les projets", en: "See the projects" } },
  },
];

/** Ma façon de travailler, en résumé du guide « Work With Me » (en anglais, d'où la version anglaise). */
export const principles: { title: Text; text: Text }[] = [
  {
    title: { fr: "La complexité doit rapporter quelque chose", en: "Complexity should buy us something" },
    text: {
      fr: "Je cherche le chemin le plus simple qui nous fait avancer. Des fondations solides là où les erreurs coûtent cher (données, sécurité, déploiement), le strict nécessaire ailleurs.",
      en: "I look for the simplest path that can carry us forward. Strong foundations where mistakes are expensive (data, security, deployment), the bare minimum elsewhere.",
    },
  },
  {
    title: { fr: "Vite, et bien fait", en: "Fast, and well made" },
    text: {
      fr: "Des boucles courtes, parce que tester vite aide à mieux décider. Et un produit rapide, fiable, agréable, qu'on est fiers de montrer.",
      en: "Short loops, because fast feedback improves decisions. And a product that is fast, reliable and pleasant to use, one we are proud to put in front of people.",
    },
  },
  {
    title: { fr: "La confiance plutôt que le contrôle", en: "Trust over control" },
    text: {
      fr: "Je donne le contexte, les contraintes et un responsable clair, pas des instructions détaillées. Autonomie ne veut pas dire opacité : on rend son travail visible, sans théâtre.",
      en: "I give context, constraints and a clear decision owner rather than detailed instructions. Autonomy doesn’t mean opacity: keep your work visible, without status theatre.",
    },
  },
  {
    title: { fr: "Écrit et asynchrone par défaut", en: "Written and async by default" },
    text: {
      fr: "Une note courte ou une vidéo vaut souvent mieux qu'une réunion de suivi. Les réunions qui restent servent à décider, résoudre ou concevoir.",
      en: "A short note or a quick video is often better than a status meeting. The meetings that remain are there to decide, solve or design.",
    },
  },
  {
    title: { fr: "Débattre, décider, avancer", en: "Debate, decide, move" },
    text: {
      fr: "J'aime les gens qui ont un avis et me disent quand j'ai tort. Les décisions réversibles se prennent vite, les autres méritent des preuves et une trace écrite.",
      en: "I like people who have a point of view and tell me when I’m wrong. Reversible decisions are made quickly; the others deserve evidence and a written record.",
    },
  },
  {
    title: { fr: "Petites équipes, grands généralistes", en: "Small teams, strong generalists" },
    text: {
      fr: "Plutôt quelques personnes solides et curieuses du produit qu'une armée. L'IA augmente leur levier, le jugement humain reste responsable du résultat.",
      en: "A few strong, product-minded people rather than an army. AI increases their leverage; human judgment remains responsible for the result.",
    },
  },
];

/** Les grandes étapes, en tête de page. */
export const route: { place: Localized; when: string; country: Country }[] = [
  { place: "Hennuyères", when: "1983", country: "be" },
  { place: BRUXELLES, when: "2007", country: "be" },
  { place: "San Francisco", when: "2011", country: "us" },
  { place: BARCELONE, when: "2015", country: "es" },
  { place: "Hennuyères", when: "2018", country: "be" },
];
