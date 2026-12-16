<script lang="ts">
  import "../styles/tokens.css";
  import "../styles/site.css";
  import { page } from "$app/state";
  import { afterNavigate, beforeNavigate } from "$app/navigation";
  import { SITE_URL } from "#lib/format.ts";
  import { OG_LOCALES, langOf, localize, unlocalize } from "#lib/i18n.ts";

  let { children } = $props();

  // Le défilement doux (site.css) sert aux ancres internes. Entre deux pages,
  // SvelteKit remet le scroll en haut : on coupe l'animation le temps du saut,
  // sinon la nouvelle page s'affiche en bas puis remonte.
  beforeNavigate(() => {
    document.documentElement.style.scrollBehavior = "auto";
  });
  afterNavigate(() => {
    document.documentElement.style.scrollBehavior = "";
  });

  const lang = $derived(langOf(page.url.pathname));
  const other = $derived(lang === "fr" ? "en" : "fr");
  /** L'adresse de la page, sans préfixe de langue. */
  const path = $derived(unlocalize(page.url.pathname));

  const T = {
    fr: {
      nav: "Navigation principale",
      links: { "/": "Projets", "/parcours": "Parcours", "/blog": "Blog" },
      prefs: "Langue et thème",
      switchLang: "Read in English",
      dark: "Mode sombre",
      role: "Entrepreneur technique et créatif.",
      social: "Réseaux",
    },
    en: {
      nav: "Main navigation",
      links: { "/": "Projects", "/parcours": "Journey", "/blog": "Blog" },
      prefs: "Language and theme",
      switchLang: "Lire en français",
      dark: "Dark mode",
      role: "Technical and creative entrepreneur.",
      social: "Elsewhere",
    },
  };
  const t = $derived(T[lang]);

  // Sur un article, c'est « Blog » qui est actif.
  const isCurrent = (href: string) => {
    if (href === "/") return path === "/";
    if (href === "/blog") return path.startsWith("/blog") || path.startsWith("/article/");
    return path.startsWith(href);
  };

  // Les deux versions d'une page s'annoncent l'une l'autre. Pas pour les articles, qui ont
  // une seule version de référence (voir la page article), ni pour les pages d'erreur.
  const alternates = $derived(!page.error && !page.route.id?.includes("/article/"));

  // <html lang> est posé au rendu serveur (hooks.server.ts) ; on le suit quand on change de langue sans recharger.
  $effect(() => {
    document.documentElement.lang = lang;
  });

  // Thème : <html data-theme> est posé par app.html avant le rendu, d'après le choix enregistré
  // ou le système. On le suit ici pour l'état du bouton.
  let dark = $state(false);
  $effect(() => {
    const root = document.documentElement;
    const sync = () => (dark = root.dataset.theme === "dark");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  });

  // Revenir au thème du système efface le choix : le site le suit de nouveau s'il change.
  function toggleTheme() {
    const next = dark ? "light" : "dark";
    const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    try {
      if (next === system) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
    document.documentElement.dataset.theme = next;
  }
</script>

<svelte:head>
  <link rel="preload" href="/fonts/fraunces-var.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
  <meta property="og:locale" content={OG_LOCALES[lang]} />
  {#if alternates}
    <link rel="alternate" hreflang="fr" href="{SITE_URL}{localize(path, 'fr')}" />
    <link rel="alternate" hreflang="en" href="{SITE_URL}{localize(path, 'en')}" />
    <link rel="alternate" hreflang="x-default" href="{SITE_URL}{localize(path, 'fr')}" />
  {/if}
</svelte:head>

<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href={localize("/", lang)}><img src="/logo.svg" alt="" width="40" height="40" /><span>Vinch</span></a>
    <div class="site-header__end">
      <nav class="nav" aria-label={t.nav}>
        {#each Object.entries(t.links) as [href, label] (href)}
          <a href={localize(href, lang)} aria-current={isCurrent(href) ? "page" : undefined}>{label}</a>
        {/each}
      </nav>
      <div class="prefs" role="group" aria-label={t.prefs}>
        <a
          class="pref"
          href={localize(path, other)}
          hreflang={other}
          lang={other}
          title={t.switchLang}
          aria-label={t.switchLang}
          data-sveltekit-noscroll>{other.toUpperCase()}</a
        >
        <button class="pref theme-toggle" type="button" aria-label={t.dark} title={t.dark} aria-pressed={dark} onclick={toggleTheme}>
          <svg class="theme-toggle__moon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"
            ><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg
          >
          <svg class="theme-toggle__sun" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
            ><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg
          >
        </button>
      </div>
    </div>
  </div>
</header>

<main>
  {@render children()}
</main>

<footer class="site-footer scheme-dark">
  <div class="container site-footer__inner">
    <div class="signature">
      <img src="/logo.svg" alt="" width="48" height="48" />
      <div>
        <span class="signature__name">Vincent Battaglia</span>
        <span class="signature__role">{t.role}</span>
      </div>
    </div>
    <nav class="social" aria-label={t.social}>
      <a href="https://instagram.com/vinchbat" aria-label="Instagram" title="Instagram"
        ><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          ><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg
        ></a
      >
      <a href="https://x.com/vinchbat" aria-label="X" title="X"
        ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          ><path d="M4 4l16 16M20 4L4 20" /></svg
        ></a
      >
      <a href="https://www.linkedin.com/in/vinch" aria-label="LinkedIn" title="LinkedIn"
        ><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          ><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" stroke-linecap="round" /></svg
        ></a
      >
      <a href="https://www.youtube.com/@mangeurperdu" aria-label="YouTube (Mangeur Perdu)" title="YouTube (Mangeur Perdu)"
        ><svg aria-hidden="true" width="24" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          ><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg
        ></a
      >
      <a href="/rss.xml" aria-label="RSS" title="RSS"
        ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          ><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1.5" fill="currentColor" /></svg
        ></a
      >
    </nav>
  </div>
</footer>
