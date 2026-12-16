<script lang="ts">
  // Vue commune des pages d'erreur : la 404 prérendue (routes/404) et +error.svelte.
  type Suggestion = { href: string; title: string; language: string };

  let { status, suggestion = null }: { status: number; suggestion?: Suggestion | null } = $props();

  const notFound = $derived(status === 404);
</script>

<svelte:head>
  <title>{notFound ? "Page introuvable" : `Erreur ${status}`} · Vinch</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="container hero error">
  <div class="hero__text">
    <p class="label error__label">Erreur {status}</p>
    {#if notFound}
      <h1>Cette page s’est <em>perdue en route.</em></h1>
      <p class="hero__intro">
        L’adresse ne mène nulle part&nbsp;: la page a peut-être déménagé, ou elle n’a jamais existé.
        Rien de grave, on repart d’ici.
      </p>
    {:else}
      <!-- Toutes les autres erreurs (500, 403, 503…) : un seul texte, valable pour chacune. -->
      <h1>Quelque&nbsp;chose <em>a coincé.</em></h1>
      <p class="hero__intro">
        Cette page n’a pas pu s’afficher. Recharger suffit souvent&nbsp;; sinon, mieux vaut repasser
        un peu plus tard.
      </p>
    {/if}

    {#if suggestion}
      <a class="error__suggestion" href={suggestion.href}>
        <small>Ce ne serait pas plutôt…</small>
        <span lang={suggestion.language}>{@html suggestion.title}</span>
      </a>
    {/if}

    <div class="hero__actions">
      {#if notFound}
        <a class="btn btn--ink" href="/"><span aria-hidden="true">←</span> Retour à l’accueil</a>
        <a class="btn btn--outline" href="/blog">Lire le blog</a>
      {:else}
        <button class="btn btn--ink" type="button" onclick={() => location.reload()}>Recharger la page</button>
        <a class="btn btn--outline" href="/">Retour à l’accueil</a>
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
    <figcaption>{notFound ? "Rien à voir ici." : "Photo ratée."}</figcaption>
  </figure>
</section>
