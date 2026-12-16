<script lang="ts">
  import { page } from "$app/state";
  import { SITE_URL, formatDayMonth } from "#lib/format.ts";
  import { LANGUAGE_NAMES, unlocalize } from "#lib/i18n.ts";
  import { currentLang } from "#lib/lang.svelte.ts";

  let { data } = $props();

  const OG_IMAGE = "https://arweave.net/EjnAIpt6EUtJfhSavQLOjAQiv0ZCdYSfsEB-c7qHIDM";

  const lang = $derived(currentLang());

  const T = {
    fr: {
      title: "Le blog de Vincent Battaglia, aka Vinch",
      description: "Tous les articles de Vincent Battaglia",
      heading: "Le blog",
      rss: "Flux RSS",
    },
    en: {
      title: "The blog of Vincent Battaglia, aka Vinch",
      description: "Every post by Vincent Battaglia, in French or English",
      heading: "The blog",
      rss: "RSS feed",
    },
  };
  const t = $derived(T[lang]);

  // Les articles arrivent du plus récent au plus ancien.
  const years = $derived.by(() => {
    const groups: { year: string; articles: typeof data.articles }[] = [];
    for (const article of data.articles) {
      const year = article.date.slice(0, 4);
      const last = groups.at(-1);
      if (last?.year === year) last.articles.push(article);
      else groups.push({ year, articles: [article] });
    }
    return groups;
  });
</script>

<svelte:head>
  <title>{t.title}</title>
  <meta name="description" content={t.description} />
  <meta property="og:description" content={t.description} />
  <meta property="og:image" content={OG_IMAGE} />
  <meta property="og:title" content={t.title} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{SITE_URL}{unlocalize(page.url.pathname)}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
  <meta name="twitter:description" content={t.description} />
  <meta name="twitter:image:src" content={OG_IMAGE} />
  <meta name="twitter:title" content={t.title} />
</svelte:head>

<div class="container page">
  <div class="blog-head">
    <h1>{t.heading}</h1>
    <a class="btn btn--outline btn--rss" href="/rss.xml"
      ><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
        ><path class="rss-wave rss-wave--1" d="M4 11a9 9 0 0 1 9 9" /><path class="rss-wave rss-wave--2" d="M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1.5" fill="currentColor" /></svg
      >{t.rss}</a
    >
  </div>

  {#each years as group (group.year)}
    <section class="year">
      <h2>{group.year}</h2>
      <ul class="posts">
        {#each group.articles as article (article.slug)}
          <li>
            <a class="post-link" href={`/article/${article.slug}`}>
              <time datetime={article.date}>{formatDayMonth(article.date, lang)}</time>
              <span class="post-link__title" lang={article.language}>{@html article.title}</span>
              <span class="post-link__lang lang-pill" title={LANGUAGE_NAMES[article.language]}
                ><span aria-hidden="true">{article.language.toUpperCase()}</span><span class="visually-hidden"
                  >{LANGUAGE_NAMES[article.language]}</span
                ></span
              >
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
