<script lang="ts">
  import { onMount } from "svelte";
  import { SITE_URL, formatDate, plainTitle, resolveAsset } from "#lib/format.ts";

  let { data } = $props();

  const article = $derived(data.article);
  const title = $derived(plainTitle(article.title));
  const image = $derived(resolveAsset(article.image));

  onMount(() => {
    document.getElementsByTagName("main")[0].scrollTo(0, 0);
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

<article lang={article.language}>
  <h1>{@html article.title}</h1>
  <div class="date">{formatDate(article.date)}</div>
  {#if article.excerpt}
    <div class="excerpt">{article.excerpt}</div>
  {/if}
  <div class="content">
    {@html data.html}
  </div>
</article>

<style>
  article {
    max-width: 800px;
  }
  h1 {
    font-family: "IBM Plex Serif", "Georgia", "Times New Roman", Times, serif;
    font-weight: 400;
    font-size: 4rem;
    line-height: 1em;
    margin-bottom: 0.5rem;
  }
  .date {
    font-size: 1rem;
    margin-bottom: 3rem;
    color: #999;
  }
  .excerpt {
    font-size: 1.4rem;
    line-height: 1.5em;
    font-weight: 400;
    margin-bottom: 3rem;
  }
  .content {
    font-size: 1.2rem;
    line-height: 1.5em;
    font-weight: 400;
    /* margin-bottom: 5rem; */
  }
  .content :global(p) {
    margin-bottom: 1.5rem;
  }
  .content :global(p:has(> img)) {
    margin: 3rem 0;
  }
  .content :global(ul),
  .content :global(ol) {
    padding-left: 4rem;
    margin-bottom: 1.5rem;
  }
  .content :global(ul) {
    list-style-type: square;
  }
  .content :global(li) {
    margin-bottom: 0.25rem;
  }
  .content :global(img) {
    display: block;
    max-width: 100%;
    box-shadow: rgba(0, 0, 0, 0.15) 0px 20px 35px 0px,
      rgba(0, 0, 0, 0.05) 0px 5px 9px 0px;
    margin: 0 auto;
  }
  .content :global(img) + :global(em) {
    display: block;
    padding-top: 0.75rem;
    color: #999;
    font-size: 1.2rem;
    line-height: 1.5rem;
    text-align: center;
    font-family: "IBM Plex Serif", "Georgia", "Times New Roman", Times, serif;
  }

  .content :global(h2) {
    font-size: 2rem;
    line-height: 1.25em;
    margin: 3rem 0px 1.5rem;
    font-weight: 400;
    font-family: "IBM Plex Serif", "Georgia", "Times New Roman", Times, serif;
  }

  .content :global(pre) {
    background: #fee;
    display: block;
    margin-bottom: 1.5rem;
    padding: 1.5rem;
    overflow: auto;
  }

  .content :global(code) {
    background: #fee;
    font-family: "Monaco", monospace;
    font-size: 0.9em;
  }

  .content :global(blockquote) {
    margin: 2rem 0px;
    padding: 1rem 0px 1rem 3rem;
    border-left-width: 0.625rem;
    border-left-style: solid;
    border-left-color: #ddd;
    font-style: italic;
  }
  .content :global(blockquote) > :global(p:last-child) {
    margin: 0;
  }

  .content :global(div.youtube) {
    margin: 3rem auto;
    aspect-ratio: 16/9;
    box-shadow: rgba(0, 0, 0, 0.15) 0px 20px 35px 0px,
      rgba(0, 0, 0, 0.05) 0px 5px 9px 0px;
  }

  .content :global(div.youtube) > :global(iframe) {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
