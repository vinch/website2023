<script lang="ts">
  import { SITE_URL } from "#lib/format.ts";
  import { principles, route, stops, type Country } from "#lib/parcours.ts";

  const TITLE = "Parcours · Vincent Battaglia";
  const DESCRIPTION =
    "Le parcours de Vincent Battaglia, dit Vinch : vingt-cinq ans à transformer des idées en logiciels, de Braine-le-Comte à San Francisco et Barcelone.";

  // La ligne « assiette » naît à sa première station et court ensuite jusqu'au terminus.
  const foodStart = stops.findIndex((stop) => stop.line !== "code");

  const lineName = { code: "Ligne du code", food: "Ligne de l'assiette", both: "Correspondance" };
</script>

<svelte:head>
  <title>{TITLE}</title>
  <meta name="description" content={DESCRIPTION} />
  <meta property="og:title" content={TITLE} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{SITE_URL}/parcours" />
  <meta property="og:image" content="{SITE_URL}/apple-touch-icon.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
</svelte:head>

<!-- Petits drapeaux dessinés en SVG : les emojis drapeaux ne s'affichent pas sous Windows. -->
{#snippet flag(country: Country)}
  <svg class="flag" aria-hidden="true" viewBox={country === "be" ? "0 0 15 13" : country === "us" ? "0 0 190 100" : "0 0 3 2"}>
    {#if country === "be"}
      <rect width="5" height="13" fill="#000" /><rect x="5" width="5" height="13" fill="#fae042" /><rect x="10" width="5" height="13" fill="#ed2939" />
    {:else if country === "us"}
      <rect width="190" height="100" fill="#b22234" />
      {#each [1, 3, 5, 7, 9, 11] as i (i)}<rect y={(i * 100) / 13} width="190" height={100 / 13} fill="#fff" />{/each}
      <rect width="76" height={(7 * 100) / 13} fill="#3c3b6e" />
    {:else}
      <rect width="3" height="2" fill="#aa151b" /><rect y="0.5" width="3" height="1" fill="#f1bf00" />
    {/if}
  </svg>
{/snippet}

<section class="container parcours-hero">
  <p class="label label--soft">Parcours</p>
  <h1>Vingt-cinq ans à transformer des idées <em>en logiciels qui marchent.</em></h1>
  <p class="parcours-hero__intro">
    Développeur, cofondateur, responsable produit, CTO&nbsp;: les titres ont changé, le métier
    beaucoup moins. Voici le trajet, station par station, avec un détour par l'assiette qui a pris
    plus de place que prévu.
  </p>

  <ol class="route" aria-label="Les villes où j'ai vécu">
    {#each route as stop, i (i)}
      <li class="route__stop">
        <span class="route__dot" aria-hidden="true"></span>
        <span class="route__place">{stop.place}{@render flag(stop.country)}</span>
        <span class="route__when">{stop.when}</span>
      </li>
    {/each}
  </ol>
</section>

<section class="metier">
  <div class="container metier__inner">
    <div class="section-head">
      <h2>Mon métier, en clair</h2>
      <p>Pour ceux qui se demandent ce que fait un CTO.</p>
    </div>
    <p class="metier__lead">
      Version courte&nbsp;: quand quelqu'un a une idée, je suis celui qui en fait un logiciel que des
      gens utilisent vraiment. Puis je monte l'équipe qui le fera grandir.
    </p>
    <ol class="verbs">
      <li>
        <span class="verbs__n">1</span>
        <h3>Imaginer</h3>
        <p>
          Comprendre le problème avant d'écrire une ligne de code. Choisir ce qu'on construit, et
          surtout ce qu'on ne construit pas.
        </p>
      </li>
      <li>
        <span class="verbs__n">2</span>
        <h3>Construire</h3>
        <p>
          Le code, l'architecture, les serveurs, la sécurité. De la première maquette au produit
          utilisé par des centaines de milliers de personnes.
        </p>
      </li>
      <li>
        <span class="verbs__n">3</span>
        <h3>Faire grandir</h3>
        <p>
          Au début, je code. Puis je passe à l'architecture, au recrutement et à l'organisation,
          jusqu'à ce que l'équipe tienne debout sans moi.
        </p>
      </li>
    </ol>
    <blockquote class="pullquote">
      <p>«&nbsp;Je ne fais pas de la technologie pour la technologie. Je la fais parce qu'elle m'aide à construire de bons produits.&nbsp;»</p>
      <footer>Moi, en 2017, dans <a href="/article/heroku">un article sur Ludus</a></footer>
    </blockquote>
  </div>
</section>

<section class="container trajet" id="plan">
  <div class="section-head">
    <h2>Le plan des lignes</h2>
    <ul class="legend" aria-label="Légende">
      <li><span class="legend__swatch legend__swatch--code" aria-hidden="true"></span>Le code, depuis 2001</li>
      <li><span class="legend__swatch legend__swatch--food" aria-hidden="true"></span>L'assiette, depuis 2014</li>
    </ul>
  </div>

  <ol class="stops">
    {#each stops as stop, i (i)}
      <li
        class="stop stop--{stop.line}"
        class:stop--first={i === 0}
        class:stop--last={i === stops.length - 1}
      >
        <span class="stop__year">{stop.year}</span>
        <span class="stop__track" aria-hidden="true">
          <span class="rail rail--code"></span>
          {#if foodStart !== -1 && i >= foodStart}
            <span class="rail rail--food" class:rail--start={i === foodStart}></span>
          {/if}
          <span class="dot"></span>
        </span>
        <div class="stop__body">
          <p class="label label--soft">
            {stop.place}<span class="visually-hidden"> · {lineName[stop.line]}</span>
          </p>
          <h3>{stop.title}</h3>
          {#if stop.role}<p class="stop__role">{stop.role}</p>{/if}
          <p class="stop__text">{@html stop.text}</p>
          {#if stop.clients}
            <div class="stop__clients">
              <p class="label label--soft">{stop.clients.label}</p>
              <ul>
                {#each stop.clients.names as name (name)}<li>{name}</li>{/each}
              </ul>
            </div>
          {/if}
          {#if stop.link}
            <a class="stop__link" href={stop.link.href}>{stop.link.label} <span aria-hidden="true">→</span></a>
          {/if}
        </div>
      </li>
    {/each}
  </ol>

  <p class="trajet__end">
    Le CV complet, avec tous les clients et les dates au mois près, est <a href="https://www.linkedin.com/in/vinch">sur LinkedIn</a>.
  </p>
</section>

<section class="facon" id="travailler">
  <div class="container facon__inner">
    <div class="facon__doc">
      <!-- La feuille reprend la une du PDF ; le bouton dessous porte le même lien pour le clavier. -->
      <a class="sheet" href="/work-with-me.pdf" download tabindex="-1" aria-hidden="true">
        <span class="sheet__title">Work With Me</span>
        <span class="sheet__by">Vincent Battaglia — CTO</span>
        <span class="sheet__lines"><span></span><span></span><span></span><span></span></span>
        <span class="sheet__h">What I optimize for</span>
        <span class="sheet__lines"><span></span><span></span><span></span></span>
        <span class="sheet__h">My role in the company</span>
        <span class="sheet__lines"><span></span><span></span><span></span><span></span></span>
        <span class="sheet__h">When to involve me</span>
        <span class="sheet__lines"><span></span><span></span><span></span></span>
      </a>
      <a class="btn btn--ink" href="/work-with-me.pdf" download>
        Télécharger le guide <span aria-hidden="true">↓</span>
      </a>
      <p class="facon__meta">PDF en anglais, 8 pages</p>
    </div>
    <div class="facon__body">
      <h2>Travailler avec moi</h2>
      <p class="facon__lead">
        J'ai écrit un guide pour les équipes avec qui je travaille, techniques ou non&nbsp;: ce qui
        compte pour moi, comment je décide, quand m'impliquer. En voici l'essentiel.
      </p>
      <ol class="principles">
        {#each principles as principle, i (i)}
          <li>
            <span class="principles__n">{i + 1}</span>
            <div>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
  </div>
</section>
