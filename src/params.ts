import { defineParams } from "@sveltejs/kit/params";
import { EN_SEGMENT } from "#lib/i18n.ts";

// Au build, la version anglaise de chaque page est prérendue sous /_en (adresse interne, voir i18n.ts).
export const params = defineParams({
  lang: (param) => (param === EN_SEGMENT ? param : undefined),
});
