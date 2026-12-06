export const SITE_URL = "https://vinch.be";
const ARWEAVE_GATEWAY_URL = "https://arweave.net";

/** Remplace les liens `ar://` par l'adresse publique Arweave. */
export function resolveAsset(url: string): string {
  return url.replaceAll("ar://", `${ARWEAVE_GATEWAY_URL}/`);
}

/** Titre sans entités HTML, pour <title> et les métadonnées. */
export function plainTitle(title: string): string {
  return title.replace(/&nbsp;/g, " ");
}

const formatter = new Intl.DateTimeFormat("fr", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: string): string {
  return formatter.format(new Date(`${date}T00:00:00Z`));
}

const dayMonthFormatter = new Intl.DateTimeFormat("fr", {
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** « 29 novembre », pour les listes groupées par année. */
export function formatDayMonth(date: string): string {
  return dayMonthFormatter.format(new Date(`${date}T00:00:00Z`));
}

export const LANGUAGE_NAMES: Record<string, string> = { fr: "Français", en: "English" };
