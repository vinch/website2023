<script lang="ts">
  import { formatDate } from "#lib/format.ts";

  let { data } = $props();

  const OG_IMAGE = "https://arweave.net/EjnAIpt6EUtJfhSavQLOjAQiv0ZCdYSfsEB-c7qHIDM";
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

<h1 class="page-title">Blog</h1>
<ul>
  {#each data.articles as article (article.slug)}
    <li>
      <span>{formatDate(article.date)}</span>
      <strong><a href="/article/{article.slug}">{@html article.title}</a></strong>
    </li>
  {/each}
</ul>

<style>
  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    row-gap: 0.5rem;
  }
  li {
    font-size: 1.2rem;
    line-height: 1.5em;
    display: flex;
    column-gap: 1rem;
    color: #999;
    font-weight: 400;
  }
  span {
    width: 13rem;
    text-align: right;
  }
  strong {
    font-weight: 400;
    flex: 1;
  }
  @media (max-width: 800px) {
    li {
      flex-direction: column;
      margin-bottom: 1rem;
    }
    span {
      width: auto;
      text-align: left;
      font-size: 1rem;
    }
  }
</style>
