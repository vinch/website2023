/** Les langues du site. Le français est à la racine (/parcours), l'anglais sous /en (/en/parcours).
 *  Seule l'interface est traduite : les articles restent dans la langue où ils ont été écrits. */
export type Lang = "fr" | "en";

/** Un texte dans les deux langues. */
export type Text = Record<Lang, string>;

/** La langue d'une adresse, d'après son premier segment. */
export function langOf(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** L'adresse sans le préfixe de langue : /en/parcours → /parcours. */
export function unlocalize(pathname: string): string {
  return langOf(pathname) === "en" ? pathname.slice(3) || "/" : pathname;
}

/** Une adresse interne dans la langue voulue : /parcours → /en/parcours, /#projets → /en#projets. */
export function localize(href: string, lang: Lang): string {
  if (lang === "fr" || !href.startsWith("/")) return href;
  return href === "/" || href.startsWith("/#") ? `/en${href.slice(1)}` : `/en${href}`;
}

/** Le nom de chaque langue, écrit dans cette langue. */
export const LANGUAGE_NAMES: Record<string, string> = { fr: "Français", en: "English" };

/** Pour og:locale. */
export const OG_LOCALES: Record<Lang, string> = { fr: "fr_BE", en: "en_US" };

/** Un texte identique dans les deux langues (un nom propre), ou traduit. */
export type Localized = string | Text;

export const tr = (value: Localized, lang: Lang): string =>
  typeof value === "string" ? value : value[lang];
