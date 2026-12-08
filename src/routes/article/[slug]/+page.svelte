<script lang="ts">
  import { LANGUAGE_NAMES, SITE_URL, formatDate, plainTitle, resolveAsset } from "#lib/format.ts";

  let { data } = $props();

  const article = $derived(data.article);
  const title = $derived(plainTitle(article.title));
  const image = $derived(resolveAsset(article.image));

  let body: HTMLElement | undefined = $state();

  // Lecteurs YouTube : l'iframe (youtube-nocookie) n'est chargée qu'au clic.
  $effect(() => {
    data.html;
    for (const el of body?.querySelectorAll<HTMLElement>(".video[data-youtube-id]") ?? []) {
      el.querySelector(".video__play")?.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${el.dataset.youtubeId}?autoplay=1`;
        iframe.title = "Vidéo YouTube";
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
  <meta property="og:url" content="{SITE_URL}/article/{article.slug}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
  <meta name="twitter:description" content={article.excerpt} />
  <meta name="twitter:image:src" content={image} />
  <meta name="twitter:title" content={title} />
</svelte:head>

<div class="container">
  <article class="article" lang={article.language}>
    <header class="article__head">
      <a class="back" href="/blog"><span aria-hidden="true">←</span> Tous les articles</a>
      <p class="meta">
        <time datetime={article.date}>{formatDate(article.date)}</time><span aria-hidden="true">·</span><span
          >{LANGUAGE_NAMES[article.language] ?? article.language}</span
        >
      </p>
      <h1>{@html article.title}</h1>
      {#if article.excerpt}
        <p class="standfirst">{article.excerpt}</p>
      {/if}
    </header>

    <div class="prose prose--first" class:prose--dropcap={data.dropCap} bind:this={body}>
      {@html data.html}
    </div>

    <footer class="article__end" lang="fr">
      <div class="author">
        <img src="/logo.svg" alt="" width="56" height="56" />
        <div>
          <span class="author__name">Vincent Battaglia</span>
          <span class="author__role"
            >Entrepreneur technique, auteur de <a href="https://mangeurperdu.com">Mangeur Perdu</a>.</span
          >
        </div>
      </div>
      <nav class="pager" aria-label="Articles voisins">
        {#if data.previous}
          <a href="/article/{data.previous.slug}"
            ><small>← Article précédent</small><span lang={data.previous.language}>{@html data.previous.title}</span></a
          >
        {/if}
        <a href="/blog"><small>Tous les articles →</small><span>{data.total} articles depuis {data.since}</span></a>
      </nav>
    </footer>
  </article>
</div>
