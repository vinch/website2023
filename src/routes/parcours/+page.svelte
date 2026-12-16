<script lang="ts">
  import { SITE_URL } from "#lib/format.ts";
  import { principles, route, stops, type Country } from "#lib/parcours.ts";

  const TITLE = "Parcours · Vincent Battaglia";
  const DESCRIPTION =
    "Le parcours de Vincent Battaglia, dit Vinch : vingt ans à transformer des idées en logiciels, de Braine-le-Comte à San Francisco et Barcelone.";

  // La ligne « assiette » naît à sa première station et court ensuite jusqu'au terminus.
  const foodStart = stops.findIndex((stop) => stop.line !== "code");

  const lineName = { code: "Ligne du code", food: "Ligne de l'assiette", both: "Correspondance" };

  // L'arc du vol, et un petit avion dessiné nez à droite, centré sur l'origine pour suivre l'arc.
  const ARC = "M14 54 Q120 -14 226 54";

  // Faux billet : le siège reprend l'année (côté hublot), le code-barres est tiré de l'itinéraire.
  const seat = (year: string) => `${year.slice(2)}A`;
  function barcode(seed: string, count = 34) {
    let h = 2166136261;
    for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return Array.from({ length: count }, () => {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      return (Math.abs(h) % 4) + 1;
    });
  }
  const PLANE =
    "M13 0c0-1.4-1.3-2.2-2.8-2.2H4.5L-2.5-12h-3.6l3.4 9.8H-8.6l-2.6-3.8h-2.6l1.7 5.4v1.2l-1.7 5.4h2.6l2.6-3.8h5.9l-3.4 9.8h3.6l7-9.8h5.7c1.5 0 2.8-.8 2.8-2.2z";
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
  <h1>Vingt ans à transformer des idées <em>en logiciels qui marchent.</em></h1>
  <p class="parcours-hero__intro">
    Développeur, cofondateur, responsable produit, CTO&nbsp;: les titres ont changé, le métier
    pas tant que ça. Voici le trajet, station par station, avec un détour par l'assiette qui a pris
    plus de place que prévu.
  </p>

  <ol class="route" aria-label="Les villes où j'ai vécu">
    {#each route as stop, i (i)}
      <li class="route__stop">
        <span class="route__dot" aria-hidden="true"></span>
        <span class="route__place">{stop.place}</span>
        <span class="route__when">{@render flag(stop.country)}{stop.when}</span>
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
      {#if stop.flight}
        {@const { from, to } = stop.flight}
        <li class="stop stop--flight">
          <span class="stop__year">{stop.flight.year}</span>
          <span class="stop__track" aria-hidden="true">
            <span class="rail rail--code"></span>
            {#if foodStart !== -1 && i > foodStart}<span class="rail rail--food"></span>{/if}
          </span>
          <!-- Une carte d'embarquement : l'avion suit l'arc à mesure qu'on fait défiler la page. -->
          <div class="pass">
            <div class="pass__main">
              <p class="label pass__ticket"><span class="visually-hidden">Déménagement · </span>{stop.flight.ticket}</p>
              <div class="pass__route">
                <p class="pass__airport">
                  <span class="pass__code">{from.code}</span>
                  <span class="pass__city">{@render flag(from.country)}{from.city}</span>
                </p>
                <svg class="pass__sky" viewBox="0 0 240 64" aria-hidden="true">
                  <path class="pass__arc" d={ARC} />
                  <path class="pass__trail" d={ARC} pathLength="1" />
                  <path class="pass__plane" d={PLANE} style:offset-path="path('{ARC}')" />
                </svg>
                <span class="visually-hidden">vers</span>
                <p class="pass__airport pass__airport--to">
                  <span class="pass__code">{to.code}</span>
                  <span class="pass__city">{@render flag(to.country)}{to.city}</span>
                </p>
              </div>
              <dl class="pass__facts">
                <div><dt>Passager</dt><dd>V. Battaglia</dd></div>
                <div><dt>Vol</dt><dd>VB{stop.flight.year}</dd></div>
                <div><dt>Siège</dt><dd>{seat(stop.flight.year)}</dd></div>
                <div><dt>Distance</dt><dd>{stop.flight.distance}</dd></div>
                <div><dt>Décalage</dt><dd>{stop.flight.jetlag}</dd></div>
              </dl>
            </div>
            <!-- Le talon : faux billet, vrai code-barres (ou presque). -->
            <div class="pass__stub" aria-hidden="true">
              <span class="pass__stub-label">Embarquement</span>
              <span class="pass__stub-route">{from.code} → {to.code}</span>
              <span class="pass__barcode">
                {#each barcode(stop.flight.year + from.code + to.code) as w, b (b)}<span style:flex-grow={w}></span>{/each}
              </span>
              <span class="pass__stub-label">Siège {seat(stop.flight.year)}</span>
            </div>
          </div>
        </li>
      {/if}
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
