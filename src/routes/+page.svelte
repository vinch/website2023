<script lang="ts">
  import { SITE_URL } from "#lib/format.ts";
  import { projects } from "#lib/projects.ts";

  const TITLE = "Vinch, les projets de Vincent Battaglia";
  const DESCRIPTION =
    "Rehuman, Mangeur Perdu, Encore, Mezzaterra et Chaos Warriors : les projets de Vincent Battaglia.";

  const host = (url: string) => new URL(url).host;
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

<section class="intro">
  <h1 class="page-title">Vinch</h1>
  <p>
    Je m'appelle Vincent Battaglia (le «&nbsp;g&nbsp;» est muet), mais ceux qui me
    connaissent m'appellent Vinch. Je fais de l'informatique depuis le début du
    siècle et j'ai été CTO de plusieurs startups. Aujourd'hui, je me consacre
    aux projets qui me tiennent à cœur.
  </p>
</section>

<section class="projects" aria-label="Projets">
  {#each projects as project, i (project.id)}
    <svelte:element
      this={project.url ? "a" : "div"}
      href={project.url}
      target={project.url ? "_blank" : undefined}
      rel={project.url ? "noopener" : undefined}
      class="card"
      class:featured={i === 0}
    >
      <div class="visual {project.fit}" style:background={project.background}>
        <img src={project.image} alt={project.imageAlt} loading={i < 3 ? "eager" : "lazy"} />
      </div>
      <div class="text">
        <h2>{project.name}</h2>
        <p class="tagline">{project.tagline}</p>
        <p class="description">{project.description}</p>
        <p class="link">
          {#if project.url}
            {host(project.url)} <span aria-hidden="true">↗</span>
          {:else}
            {project.status}
          {/if}
        </p>
      </div>
    </svelte:element>
  {/each}
</section>

<style>
  .intro p {
    max-width: 38rem;
    font-size: clamp(1.2rem, 2.2vw, 1.45rem);
    line-height: 1.55;
    margin-bottom: clamp(3.5rem, 8vw, 6rem);
  }

  .projects {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3rem);
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    color: inherit;
    text-decoration: none;
  }
  .card.featured {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 3fr 2fr;
    align-items: center;
    gap: clamp(1.5rem, 4vw, 3rem);
  }

  .visual {
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border: 1px solid var(--color-line);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .featured .visual {
    aspect-ratio: 1200 / 630;
  }
  .visual img {
    transition: transform 0.4s ease;
  }
  .visual.cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .visual.contain img {
    width: 55%;
    height: 70%;
    object-fit: contain;
  }
  .visual.icon img {
    width: 45%;
    height: auto;
    aspect-ratio: 1;
    border-radius: 22%;
  }
  a.card:hover .visual img {
    transform: scale(1.03);
  }

  h2 {
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: clamp(2rem, 3.5vw, 2.6rem);
    line-height: 1.1;
    margin-bottom: 0.5rem;
  }
  .featured h2 {
    font-size: clamp(2.4rem, 5vw, 3.6rem);
  }
  .tagline {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.25rem;
    line-height: 1.4;
    margin-bottom: 0.75rem;
  }
  .description {
    font-size: 1.05rem;
    line-height: 1.6;
    color: #333;
    margin-bottom: 1rem;
  }
  .link {
    font-size: 0.95rem;
    color: var(--color-muted);
  }
  a.card:hover .link {
    color: var(--color-link);
  }

  @media (max-width: 48rem) {
    .projects {
      grid-template-columns: 1fr;
    }
    .card.featured {
      display: flex;
    }
  }
</style>
