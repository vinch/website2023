<script lang="ts">
  import { page } from "$app/state";
  import { SITE_URL, formatDate, plainTitle, resolveAsset } from "#lib/format.ts";
  import { LANGUAGE_NAMES, langOf, localize } from "#lib/i18n.ts";

  let { data } = $props();

  // L'interface suit la langue de l'adresse, le texte reste dans celle de l'article.
  const lang = $derived(langOf(page.url.pathname));

  const T = {
    fr: {
      back: "Tous les articles",
      role: 'Entrepreneur technique, auteur de <a href="https://mangeurperdu.com">Mangeur Perdu</a>.',
      pager: "Articles voisins",
      previous: "← Article précédent",
      all: "Tous les articles →",
      count: (n: number, since: string) => `${n} articles depuis ${since}`,
      video: "Vidéo YouTube",
    },
    en: {
      back: "All posts",
      role: 'Technical entrepreneur, author of <a href="https://mangeurperdu.com">Mangeur Perdu</a>.',
      pager: "Nearby posts",
      previous: "← Previous post",
      all: "All posts →",
      count: (n: number, since: string) => `${n} posts since ${since}`,
      video: "YouTube video",
    },
  };
  const t = $derived(T[lang]);

  const article = $derived(data.article);
  const title = $derived(plainTitle(article.title));
  const image = $derived(resolveAsset(article.image));
  // Une seule version de référence pour les moteurs : celle dont l'interface parle la langue de l'article.
  const canonical = $derived(
    SITE_URL + localize(`/article/${article.slug}`, article.language === "en" ? "en" : "fr"),
  );

  let body: HTMLElement | undefined = $state();

  // Lecteurs YouTube : l'iframe (youtube-nocookie) n'est chargée qu'au clic.
  $effect(() => {
    data.html;
    for (const el of body?.querySelectorAll<HTMLElement>(".video[data-youtube-id]") ?? []) {
      el.querySelector(".video__play")?.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${el.dataset.youtubeId}?autoplay=1`;
        iframe.title = t.video;
        iframe.allow = "autoplay; encrypted-media; picture-in-picture";
        iframe.allowFullscreen = true;
        el.replaceChildren(iframe);
      });
    }
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={article.excerpt} />
  <meta property="og:description" content={article.excerpt} />
  <meta property="og:image" content={image} />
  <meta property="og:title" content={title} />
  <meta property="og:type" content="article" />
  <link rel="canonical" href={canonical} />
  <meta property="og:url" content={canonical} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
  <meta name="twitter:description" content={article.excerpt} />
  <meta name="twitter:image:src" content={image} />
  <meta name="twitter:title" content={title} />
</svelte:head>

<div class="container">
  <article class="article">
    <header class="article__head">
      <a class="back" href={localize("/blog", lang)}><span aria-hidden="true">←</span> {t.back}</a>
      <p class="meta">
        <time datetime={article.date}>{formatDate(article.date, lang)}</time>
        <span class="lang-pill" title={LANGUAGE_NAMES[article.language]}
          ><span aria-hidden="true">{article.language.toUpperCase()}</span><span class="visually-hidden"
            >{LANGUAGE_NAMES[article.language]}</span
          ></span
        >
      </p>
      <h1 lang={article.language}>{@html article.title}</h1>
      {#if article.excerpt}
        <p class="standfirst" lang={article.language}>{article.excerpt}</p>
      {/if}
    </header>

    <div class="prose prose--first" class:prose--dropcap={data.dropCap} lang={article.language} bind:this={body}>
      {@html data.html}
    </div>

    <footer class="article__end">
      <div class="author">
        <img src="/logo.svg" alt="" width="56" height="56" />
        <div>
          <span class="author__name">Vincent Battaglia</span>
          <span class="author__role">{@html t.role}</span>
        </div>
      </div>
      <nav class="pager" aria-label={t.pager}>
        {#if data.previous}
          <a href={localize(`/article/${data.previous.slug}`, lang)}
            ><small>{t.previous}</small><span lang={data.previous.language}>{@html data.previous.title}</span></a
          >
        {/if}
        <a href={localize("/blog", lang)}><small>{t.all}</small><span>{t.count(data.total, data.since)}</span></a>
      </nav>
    </footer>
  </article>
</div>
