<script lang="ts">
  import { SITE_URL } from "#lib/format.ts";
  import { host, projects } from "#lib/projects.ts";

  const TITLE = "Vinch, Vincent Battaglia";
  const DESCRIPTION =
    "Vincent Battaglia, dit Vinch : entrepreneur technique et créatif. Mangeur Perdu, Rehuman, Encore, Mezzaterra, Chaos Warriors.";

  const [feature, ...others] = projects;
  const number = (i: number) => `N°${i + 1}`;
</script>

<svelte:head>
  <title>{TITLE}</title>
  <meta name="description" content={DESCRIPTION} />
  <meta property="og:title" content={TITLE} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:image" content="{SITE_URL}/apple-touch-icon.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
</svelte:head>

<section class="container hero">
  <div class="hero__text">
    <h1>Entrepreneur technique et créatif. J’invente des produits <em>et je les construis.</em></h1>
    <p class="hero__intro">
      Je m'appelle Vincent Battaglia (le «&nbsp;g&nbsp;» est muet), mais ceux qui me connaissent
      m'appellent Vinch. Je fais de l'informatique depuis le début du siècle et j'ai été CTO de
      plusieurs startups. Aujourd'hui, je me consacre aux projets qui me tiennent à cœur.
    </p>
    <div class="hero__actions">
      <a class="btn btn--ink" href="#projets">Voir les projets <span aria-hidden="true">↓</span></a>
    </div>
  </div>
  <figure class="portrait">
    <img src="/vincent.webp" alt="Vincent Battaglia" width="880" height="880" />
  </figure>
</section>

<section class="projects" id="projets">
  <div class="container projects__inner">
    <div class="section-head">
      <h2>Les projets</h2>
      <p>Cinq projets, du livre au club de moto.</p>
    </div>

    <article class="feature">
      <!-- Le lien de l'image double le bouton : caché aux lecteurs d'écran et au clavier. -->
      <svelte:element
        this={feature.url ? "a" : "div"}
        class="feature__visual"
        href={feature.url}
        tabindex={feature.url ? -1 : undefined}
        aria-hidden={feature.url ? "true" : undefined}
      >
        <img
          src={feature.image.src}
          alt={feature.image.alt}
          width={feature.image.width}
          height={feature.image.height}
        />
        {#if feature.image.overlay}
          <img
            class="feature__overlay"
            src={feature.image.overlay}
            alt=""
            width={feature.image.width}
            height={feature.image.height}
          />
        {/if}
      </svelte:element>
      <div class="feature__body">
        <p class="label">{number(0)} · À la une</p>
        <h3>{feature.name}</h3>
        <p class="feature__hook">{feature.tagline}</p>
        <p class="feature__desc">{@html feature.description}</p>
        <div class="feature__actions">
          {#if feature.url}
            <a class="btn btn--ink" href={feature.url}>{host(feature.url)} <span aria-hidden="true">↗</span></a>
          {/if}
          {#if feature.tag}
            <span class="tag">{feature.tag}</span>
          {/if}
        </div>
      </div>
    </article>

    <div class="cards">
      {#each others as project, i (project.id)}
        <article class="card">
          {#snippet visual()}
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
            />
          {/snippet}
          {#if project.url}
            <!-- Doublon du lien de la carte : caché aux lecteurs d'écran et au clavier. -->
            <a class="card__frame card__frame--{project.frame}" href={project.url} tabindex="-1" aria-hidden="true">{@render visual()}</a>
          {:else}
            <div class="card__frame card__frame--{project.frame}">{@render visual()}</div>
          {/if}
          <p class="label label--soft">{number(i + 1)}</p>
          <h3>{project.name}</h3>
          <p class="card__hook">{project.tagline}</p>
          <p class="card__desc">{@html project.description}</p>
          {#if project.url}
            <a class="card__link" href={project.url}>{host(project.url)} ↗</a>
          {:else if project.status}
            <p class="card__status">{project.status}</p>
          {/if}
        </article>
      {/each}
    </div>
  </div>
</section>
