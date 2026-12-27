import type { Lang } from "#lib/i18n.ts";

export const SITE_URL = "https://vinch.be";
const ARWEAVE_GATEWAY_URL = "https://arweave.net";

/** Remplace les liens `ar://` par l'adresse publique Arweave. */
export function resolveAsset(url: string): string {
  return url.replaceAll("ar://", `${ARWEAVE_GATEWAY_URL}/`);
}

/** L'adresse complète d'une image, pour les partages et le flux RSS : celles du site (`/articles/…`)
 *  y sont lues hors de vinch.be. */
export function absoluteAsset(url: string): string {
  const resolved = resolveAsset(url);
  return resolved.startsWith("/") ? `${SITE_URL}${resolved}` : resolved;
}

/** Titre sans entités HTML, pour <title> et les métadonnées. */
export function plainTitle(title: string): string {
  return title.replace(/&nbsp;/g, " ");
}

const toDate = (date: string) => new Date(`${date}T00:00:00Z`);

/** « 6 décembre 2026 », « December 6, 2026 ». */
export const formatDate = (date: string, lang: Lang) =>
  toDate(date).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** « 29 novembre », pour les listes groupées par année. */
export const formatDayMonth = (date: string, lang: Lang) =>
  toDate(date).toLocaleDateString(lang, { month: "long", day: "numeric", timeZone: "UTC" });
