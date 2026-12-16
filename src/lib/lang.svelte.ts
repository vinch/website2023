import { browser, dev } from "$app/env";
import { page } from "$app/state";
import { LANG_COOKIE, isLang, langOf, type Lang } from "#lib/i18n.ts";

const ONE_YEAR = 60 * 60 * 24 * 365;

// Dans le navigateur, on part de la langue de la page servie (<html lang>) : l'hydratation
// retrouve ainsi exactement le HTML prérendu. Changer de langue ne recharge pas la page.
const served = browser ? document.documentElement.lang : "";
let current = $state<Lang>(isLang(served) ? served : "fr");

/** La langue de l'interface : celle de l'adresse prérendue (/_en/…) au build, l'état partagé dans le navigateur. */
export function currentLang(): Lang {
  return browser ? current : langOf(page.url.pathname);
}

/** Change la langue de l'interface. Le choix est retenu dans un cookie, que Vercel lit pour servir la bonne version. */
export function chooseLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax`;
  apply(lang);
}

function apply(lang: Lang) {
  current = lang;
  document.documentElement.lang = lang;
}

/** Filet de sécurité, au chargement : si la page servie n'est pas dans la langue choisie
 *  (en local, sans le routage de Vercel), on bascule. En local, sans choix enregistré,
 *  on suit aussi le navigateur ; en ligne, c'est Vercel qui s'en charge. */
export function syncLang() {
  const saved = document.cookie.match(new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=([^;]*)`))?.[1];
  const wanted = isLang(saved) ? saved : dev ? (navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en") : current;
  if (wanted !== current) apply(wanted);
}
