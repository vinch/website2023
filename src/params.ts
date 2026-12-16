import { defineParams } from "@sveltejs/kit/params";

// Au build, la version anglaise de chaque page est prérendue sous /en (adresse interne, voir i18n.ts).
export const params = defineParams({
  lang: (param) => (param === "en" ? param : undefined),
});
