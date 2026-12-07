<script lang="ts">
  import { formatDayMonth } from "#lib/format.ts";

  let { data } = $props();

  const OG_IMAGE = "https://arweave.net/EjnAIpt6EUtJfhSavQLOjAQiv0ZCdYSfsEB-c7qHIDM";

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

  const summary = $derived.by(() => {
    const first = data.articles.at(-1)?.date.slice(0, 4);
    const last = data.articles[0]?.date.slice(0, 4);
    return `${data.articles.length} articles, de ${first} à ${last}, en français et en anglais.`;
  });
</script>

<svelte:head>
  <title>Le blog de Vincent Battaglia, aka Vinch</title>
  <meta name="description" content="Tous les articles de Vincent Battaglia" />
  <meta
    property="og:description"
    content="Tous les articles de Vincent Battaglia"
  />
  <meta
    property="og:image"
    content={OG_IMAGE}
  />
  <meta property="og:title" content="Le blog de Vincent Battaglia, aka Vinch" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://vinch.be" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
  <meta
    name="twitter:description"
    content="Tous les articles de Vincent Battaglia"
  />
  <meta
    name="twitter:image:src"
    content={OG_IMAGE}
  />
  <meta
    name="twitter:title"
    content="Le blog de Vincent Battaglia, aka Vinch"
  />
</svelte:head>

<div class="container page">
  <div class="blog-head">
    <div>
      <h1>Le blog</h1>
      <p>{summary}</p>
    </div>
    <a class="btn btn--outline" href="/rss.xml"
      ><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
        ><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1.5" fill="currentColor" /></svg
      >Flux RSS</a
    >
  </div>

  {#each years as group (group.year)}
    <section class="year">
      <h2>{group.year}</h2>
      <ul class="posts">
        {#each group.articles as article (article.slug)}
          <li>
            <a class="post-link" href="/article/{article.slug}">
              <time datetime={article.date}>{formatDayMonth(article.date)}</time>
              <span class="post-link__title" lang={article.language}>{@html article.title}</span>
              <span class="post-link__lang">{article.language.toUpperCase()}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
