<script lang="ts">
  // Vue commune des pages d'erreur : la 404 prérendue (routes/[[lang]]/404) et +error.svelte.
  import { page } from "$app/state";
  import { langOf, localize } from "#lib/i18n.ts";

  type Suggestion = { href: string; title: string; language: string };

  let { status, suggestion = null }: { status: number; suggestion?: Suggestion | null } = $props();

  const notFound = $derived(status === 404);
  const lang = $derived(langOf(page.url.pathname));

  const T = $derived({
    fr: {
      title: notFound ? "Page introuvable" : `Erreur ${status}`,
      label: `Erreur ${status}`,
      suggestion: "Ce ne serait pas plutôt…",
      home: "Retour à l’accueil",
      blog: "Lire le blog",
      reload: "Recharger la page",
      caption: notFound ? "Rien à voir ici." : "Photo ratée.",
    },
    en: {
      title: notFound ? "Page not found" : `Error ${status}`,
      label: `Error ${status}`,
      suggestion: "Were you looking for…",
      home: "Back to the homepage",
      blog: "Read the blog",
      reload: "Reload the page",
      caption: notFound ? "Nothing to see here." : "Botched shot.",
    },
  });
  const t = $derived(T[lang]);
</script>

<svelte:head>
  <title>{t.title} · Vinch</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="container hero error">
  <div class="hero__text">
    <p class="label error__label">{t.label}</p>
    {#if lang === "en" && notFound}
      <h1>This page got <em>lost along the way.</em></h1>
      <p class="hero__intro">
        This address leads nowhere: the page may have moved, or it never existed. No big deal, let’s
        start again from here.
      </p>
    {:else if lang === "en"}
      <!-- Toutes les autres erreurs (500, 403, 503…) : un seul texte, valable pour chacune. -->
      <h1>Something <em>got stuck.</em></h1>
      <p class="hero__intro">
        This page couldn’t be displayed. Reloading often does the trick; otherwise, try again a little
        later.
      </p>
    {:else if notFound}
      <h1>Cette page s’est <em>perdue en route.</em></h1>
      <p class="hero__intro">
        L’adresse ne mène nulle part&nbsp;: la page a peut-être déménagé, ou elle n’a jamais existé.
        Rien de grave, on repart d’ici.
      </p>
    {:else}
      <h1>Quelque&nbsp;chose <em>a coincé.</em></h1>
      <p class="hero__intro">
        Cette page n’a pas pu s’afficher. Recharger suffit souvent&nbsp;; sinon, mieux vaut repasser
        un peu plus tard.
      </p>
    {/if}

    {#if suggestion}
      <a class="error__suggestion" href={localize(suggestion.href, lang)}>
        <small>{t.suggestion}</small>
        <span lang={suggestion.language}>{@html suggestion.title}</span>
      </a>
    {/if}

    <div class="hero__actions">
      {#if notFound}
        <a class="btn btn--ink" href={localize("/", lang)}><span aria-hidden="true">←</span> {t.home}</a>
        <a class="btn btn--outline" href={localize("/blog", lang)}>{t.blog}</a>
      {:else}
        <button class="btn btn--ink" type="button" onclick={() => location.reload()}>{t.reload}</button>
        <a class="btn btn--outline" href={localize("/", lang)}>{t.home}</a>
      {/if}
    </div>
  </div>

  <!-- Un polaroid raté, dans la veine du portrait de la home. -->
  <figure class="portrait error__polaroid" aria-hidden="true">
    {#if notFound}
      <div class="error__photo"></div>
    {:else}
      <!-- Le portrait de la home, en photo ratée : mal cadré, bougé, voilé. -->
      <div class="error__photo error__photo--broken">
        <img src="/vincent.webp" alt="" width="880" height="880" />
        <img class="error__ghost" src="/vincent.webp" alt="" width="880" height="880" />
      </div>
    {/if}
    <figcaption>{t.caption}</figcaption>
  </figure>
</section>
