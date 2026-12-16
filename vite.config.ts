import fs from "node:fs";
import staticAdapter from "@sveltejs/adapter-static";
import type { Adapter } from "@sveltejs/kit";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

const VERCEL_CONFIG = ".vercel/output/config.json";

// adapter-static, plus la page 404 sur Vercel : l'adaptateur y écrit un config.json
// (Build Output API) qui s'arrête au système de fichiers, et Vercel répond alors par
// sa propre 404 en texte brut. On ajoute en dernier, donc après les fichiers, deux
// règles qui servent la 404 avec un statut 404 : en anglais sous /en, en français
// ailleurs (sauf pour les fichiers de /_app).
function adapter(): Adapter {
  const base = staticAdapter();
  return {
    ...base,
    async adapt(builder) {
      await base.adapt(builder);
      if (!process.env.VERCEL || !fs.existsSync(VERCEL_CONFIG)) return;
      const config = JSON.parse(fs.readFileSync(VERCEL_CONFIG, "utf8"));
      config.routes.push(
        { src: "^/en(/.*)?$", dest: "/en/404", status: 404 },
        { src: "^/(?!_app/).*", dest: "/404", status: 404 },
      );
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
      // Les pages anglaises sont trouvées en suivant les liens ; la 404 anglaise n'a pas de lien.
      prerender: { entries: ["*", "/en/404"] },
    }),
  ],
});
