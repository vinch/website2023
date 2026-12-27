import type { Lang } from "#lib/i18n.ts";

export const SITE_URL = "https://vinch.be";

/** Adresse complète d'une image du site (`/articles/…`), pour les partages et le flux RSS. */
export const absoluteAsset = (path: string) => `${SITE_URL}${path}`;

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
