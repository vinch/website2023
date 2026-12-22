<script lang="ts">
  import { page } from "$app/state";
  import { SITE_URL } from "#lib/format.ts";
  import { unlocalize } from "#lib/i18n.ts";
  import { currentLang } from "#lib/lang.svelte.ts";
  import { host, projects } from "#lib/projects.ts";

  const lang = $derived(currentLang());

  const T = {
    fr: {
      title: "Vinch, Vincent Battaglia",
      description:
        "Vincent Battaglia, dit Vinch : entrepreneur technique et créatif. Mangeur Perdu, Ludus, Rehuman, Living BLC, Encore, Mezzaterra, Chaos Warriors.",
      portrait: "Vincent Battaglia",
      cta: "Voir les projets",
      projects: "Les projets",
      projectsIntro: "Huit projets, du livre au club de moto.",
      featured: "À la une",
    },
    en: {
      title: "Vinch, Vincent Battaglia",
      description:
        "Vincent Battaglia, aka Vinch: technical and creative entrepreneur. Mangeur Perdu, Ludus, Rehuman, Living BLC, Encore, Mezzaterra, Chaos Warriors.",
      portrait: "Vincent Battaglia",
      cta: "See the projects",
      projects: "Projects",
      projectsIntro: "Eight projects, from a book to a motorcycle club.",
      featured: "Featured",
    },
  };
  const t = $derived(T[lang]);

  const [feature, ...others] = projects;
  const number = (i: number) => `N°${i + 1}`;
</script>

<svelte:head>
  <title>{t.title}</title>
  <meta name="description" content={t.description} />
  <meta property="og:title" content={t.title} />
  <meta property="og:description" content={t.description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{SITE_URL}{unlocalize(page.url.pathname)}" />
  <meta property="og:image" content="{SITE_URL}/apple-touch-icon.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
</svelte:head>

<section class="container hero">
  <div class="hero__text">
    {#if lang === "fr"}
      <h1>Entrepreneur technique et créatif. J’invente des produits <em>et je les construis.</em></h1>
      <p class="hero__intro">
        Je m'appelle Vincent Battaglia (le «&nbsp;g&nbsp;» est muet), mais ceux qui me connaissent
        m'appellent Vinch. Je fais de l'informatique depuis le début du siècle et j'ai été CTO de
        plusieurs startups. Aujourd'hui, je me consacre aux projets qui me tiennent à cœur.
      </p>
    {:else}
      <h1>Technical and creative entrepreneur. I dream up products <em>and build them.</em></h1>
      <p class="hero__intro">
        My name is Vincent Battaglia (the “g” is silent), but people who know me call me Vinch. I’ve
        been writing software since the turn of the century and I’ve been the CTO of several
        startups. Today, I focus on the projects closest to my heart.
      </p>
    {/if}
    <div class="hero__actions">
      <a class="btn btn--ink" href="#projects">{t.cta} <span aria-hidden="true">↓</span></a>
    </div>
  </div>
  <figure class="portrait">
    <img src="/vincent.webp" alt={t.portrait} width="880" height="880" />
  </figure>
</section>

<section class="projects" id="projects">
  <div class="container projects__inner">
    <div class="section-head">
      <h2>{t.projects}</h2>
      <p>{t.projectsIntro}</p>
    </div>

    <!-- Sur l'orange, l'encre reste celle du thème clair. -->
    <article class="feature scheme-light">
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
          alt={feature.image.alt[lang]}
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
        <p class="label">{number(0)} · {t.featured}</p>
        <h3>{feature.name}</h3>
        <p class="feature__hook">{feature.tagline[lang]}</p>
        <p class="feature__desc">{@html feature.description[lang]}</p>
        <div class="feature__actions">
          {#if feature.url}
            <a class="btn btn--ink" href={feature.url}>{host(feature.url)} <span aria-hidden="true">↗</span></a>
          {/if}
          {#if feature.tag}
            <span class="tag">{feature.tag[lang]}</span>
          {/if}
        </div>
      </div>
    </article>

    <div class="cards">
      {#each others as project, i (project.id)}
        <article class="card" class:card--wide={project.wide}>
          {#snippet visual()}
            <img
              src={project.image.src}
              alt={project.image.alt[lang]}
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
          <p class="card__hook">{project.tagline[lang]}</p>
          <p class="card__desc">{@html project.description[lang]}</p>
          {#if project.url}
            <a class="card__link" href={project.url}>{host(project.url)} ↗</a>
          {:else if project.status}
            <p class="card__status">{project.status[lang]}</p>
          {/if}
        </article>
      {/each}
    </div>
  </div>
</section>
