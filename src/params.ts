import { defineParams } from "@sveltejs/kit/params";

// Le français est à la racine, l'anglais sous /en.
export const params = defineParams({
  lang: (param) => (param === "en" ? param : undefined),
});
