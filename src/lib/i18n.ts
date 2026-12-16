/** Les langues du site. Une seule adresse par page (/journey), servie en français ou en anglais.
 *  Au build, chaque page est prérendue deux fois : /journey (français) et /_en/journey (anglais).
 *  Ces adresses /_en restent internes : Vercel sert l'une ou l'autre version sous l'adresse publique,
 *  d'après le cookie `lang` (le choix du visiteur) ou, à défaut, la langue du navigateur (vite.config.ts).
 *  Seule l'interface est traduite : les articles restent dans la langue où ils ont été écrits. */
export type Lang = "fr" | "en";

/** Un texte dans les deux langues. */
export type Text = Record<Lang, string>;

/** Le cookie qui retient la langue choisie avec le bouton du header. */
export const LANG_COOKIE = "lang";

export const isLang = (value: unknown): value is Lang => value === "fr" || value === "en";

/** Le premier segment des pages anglaises prérendues (voir params.ts). Pas « en » : les anciennes
 *  adresses publiques /en/… redirigent vers l'adresse sans /en, et la réécriture ne doit pas s'y prendre. */
export const EN_SEGMENT = "_en";
const EN_PREFIX = `/${EN_SEGMENT}`;

/** La langue d'une adresse prérendue, d'après son premier segment. */
export function langOf(pathname: string): Lang {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? "en" : "fr";
}

/** L'adresse publique d'une page : /_en/journey (prérendu) → /journey. */
export function unlocalize(pathname: string): string {
  return langOf(pathname) === "en" ? pathname.slice(EN_PREFIX.length) || "/" : pathname;
}

/** Le nom de chaque langue, écrit dans cette langue. */
export const LANGUAGE_NAMES: Record<string, string> = { fr: "Français", en: "English" };

/** Pour og:locale. */
export const OG_LOCALES: Record<Lang, string> = { fr: "fr_BE", en: "en_US" };

/** Un texte identique dans les deux langues (un nom propre), ou traduit. */
export type Localized = string | Text;

export const tr = (value: Localized, lang: Lang): string =>
  typeof value === "string" ? value : value[lang];
