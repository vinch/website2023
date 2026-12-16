import fs from "node:fs";
import staticAdapter from "@sveltejs/adapter-static";
import type { Adapter } from "@sveltejs/kit";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { LANG_COOKIE } from "./src/lib/i18n.ts";

const VERCEL_CONFIG = ".vercel/output/config.json";

// Les pages anglaises sont prérendues sous /en, une adresse interne (voir src/lib/i18n.ts).
const EN = "/en";

// La version anglaise est servie à qui l'a choisie (cookie lang=en), ou, sans choix,
// à qui a un navigateur dans une autre langue que le français. Sans en-tête
// Accept-Language (les robots des moteurs de recherche), c'est le français.
const ENGLISH: { has?: object[]; missing?: object[] }[] = [
  { has: [{ type: "cookie", key: LANG_COOKIE, value: { eq: "en" } }] },
  {
    missing: [{ type: "cookie", key: LANG_COOKIE }],
    has: [{ type: "header", key: "accept-language", value: { re: "^\\s*(?![Ff][Rr]\\b)" } }],
  },
];

// Les adresses de pages, pas les fichiers : /_app, /fonts, /projects et les fichiers
// à la racine (/logo.svg, /rss.xml…) ne sont jamais réécrits, ni une adresse déjà
// réécrite en /en. Une adresse inconnue l'est, pour tomber sur la 404 anglaise ; une
// adresse finissant par / ne l'est qu'après la redirection de l'adaptateur vers l'adresse sans /.
const PAGE = "^/(?!_app/|fonts/|projects/|en(?:/|$)|[^/]+\\.\\w+$)(.*[^/])$";

/** Les routes Vercel du site bilingue, à placer avant celles de l'adaptateur. */
function languageRoutes(redirects: object[]) {
  return [
    // Les anciennes adresses en /en (et toute adresse tapée à la main) : une seule adresse par page.
    { src: `^${EN}(?:/(.*))?$`, status: 308, headers: { Location: "/$1" } },
    // Les redirections prérendues (/articles, /parcours…), avant la réécriture qui les cacherait.
    ...redirects,
    // Réécritures, sans changer l'adresse du visiteur ; « continue » laisse les routes
    // de l'adaptateur et le système de fichiers traiter l'adresse /en/… comme avant.
    ...ENGLISH.flatMap((condition) => [
      { src: "^/$", dest: EN, ...condition, continue: true },
      { src: PAGE, dest: `${EN}/$1`, ...condition, continue: true },
    ]),
  ];
}

// adapter-static, plus le routage Vercel. L'adaptateur y écrit un config.json (Build Output
// API) qui s'arrête au système de fichiers. On y ajoute :
// - au début, le choix de la langue (languageRoutes) ;
// - à la fin, après les fichiers, deux règles qui servent la 404 avec un statut 404
//   (sinon Vercel répond par sa propre 404 en texte brut) : en anglais pour une adresse
//   réécrite en /en, en français ailleurs (sauf pour les fichiers de /_app).
function adapter(): Adapter {
  const base = staticAdapter();
  return {
    ...base,
    async adapt(builder) {
      await base.adapt(builder);
      if (!process.env.VERCEL || !fs.existsSync(VERCEL_CONFIG)) return;
      const config = JSON.parse(fs.readFileSync(VERCEL_CONFIG, "utf8"));
      // Les redirections des load() prérendus sont en 301 ; celles de l'adaptateur (/blog/ → /blog) en 308.
      const routes: { status?: number }[] = config.routes;
      const redirects = routes.filter((route) => route.status === 301);
      config.routes = [
        ...languageRoutes(redirects),
        ...routes.filter((route) => route.status !== 301),
        { src: `^${EN}(/.*)?$`, dest: `${EN}/404`, status: 404 },
        { src: "^/(?!_app/).*", dest: "/404", status: 404 },
      ];
      fs.writeFileSync(VERCEL_CONFIG, JSON.stringify(config, null, 2));
    },
  };
}

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        // Runes partout, sauf dans les dépendances.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
      // Site entièrement statique : chaque page est prérendue au build.
      adapter: adapter(),
      // Chemins absolus vers /_app : 404.html est servie à n'importe quelle profondeur
      // (/article/x/y), où des chemins relatifs pointeraient au mauvais endroit.
      paths: { relative: false },
      // Les liens du site mènent aux pages françaises : on donne les anglaises au prérendu
      // (les articles anglais viennent de entries(), dans la route article).
      prerender: { entries: ["*", "/en", "/en/journey", "/en/blog", "/en/404"] },
    }),
  ],
});
