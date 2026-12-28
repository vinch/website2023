<script lang="ts">
  import { page } from "$app/state";
  import { SITE_URL } from "#lib/format.ts";
  import { tr, unlocalize } from "#lib/i18n.ts";
  import { currentLang } from "#lib/lang.svelte.ts";
  import { principles, route, stops, type Country } from "#lib/parcours.ts";

  const lang = $derived(currentLang());

  const T = {
    fr: {
      title: "Parcours · Vincent Battaglia",
      description:
        "Le parcours de Vincent Battaglia, dit Vinch : vingt ans à transformer des idées en logiciels, de Braine-le-Comte à San Francisco et Barcelone.",
      label: "Parcours",
      heading: "Vingt ans à transformer des idées <em>en logiciels qui marchent.</em>",
      intro:
        "Développeur, cofondateur, responsable produit, CTO&nbsp;: les titres ont changé, le métier pas tant que ça. Voici le trajet, station par station, avec un détour par l'assiette qui a pris plus de place que prévu.",
      cities: "Les villes où j'ai vécu",
      job: "Mon métier, en clair",
      jobIntro: "Pour ceux qui se demandent ce que fait un CTO.",
      jobLead:
        "Version courte&nbsp;: quand quelqu'un a une idée, je suis celui qui en fait un logiciel que des gens utilisent vraiment. Puis je monte l'équipe qui le fera grandir.",
      verbs: [
        {
          title: "Imaginer",
          text: "Comprendre le problème avant d'écrire une ligne de code. Choisir ce qu'on construit, et surtout ce qu'on ne construit pas.",
        },
        {
          title: "Construire",
          text: "Le code, l'architecture, les serveurs, la sécurité. De la première maquette au produit utilisé par des centaines de milliers de personnes.",
        },
        {
          title: "Faire grandir",
          text: "Au début, je code. Puis je passe à l'architecture, au recrutement et à l'organisation, jusqu'à ce que l'équipe tienne debout sans moi.",
        },
      ],
      quote:
        "«&nbsp;Je ne fais pas de la technologie pour la technologie. Je la fais parce qu'elle m'aide à construire de bons produits.&nbsp;»",
      quoteSource: 'Moi, en 2017, dans <a href="/article/heroku">un article sur Ludus</a>',
      map: "Le plan des lignes",
      legend: "Légende",
      codeLine: "Le code, depuis 2001",
      foodLine: "L'assiette, depuis 2014",
      lineName: { code: "Ligne du code", food: "Ligne de l'assiette", both: "Correspondance" },
      move: "Déménagement",
      to: "vers",
      passenger: "Passager",
      flight: "Vol",
      seat: "Siège",
      distance: "Distance",
      jetlag: "Décalage",
      boarding: "Embarquement",
      end: 'Le CV complet, avec tous les clients et les dates au mois près, est <a href="https://www.linkedin.com/in/vinch">sur LinkedIn</a>.',
      download: "Télécharger le guide",
      pdf: "PDF en anglais, 8 pages",
      work: "Travailler avec moi",
      workLead:
        "J'ai écrit un guide pour les équipes avec qui je travaille, techniques ou non&nbsp;: ce qui compte pour moi, comment je décide, quand m'impliquer. En voici l'essentiel.",
    },
    en: {
      title: "Journey · Vincent Battaglia",
      description:
        "The journey of Vincent Battaglia, aka Vinch: twenty years of turning ideas into software, from Braine-le-Comte to San Francisco and Barcelona.",
      label: "Journey",
      heading: "Twenty years of turning ideas <em>into software that works.</em>",
      intro:
        "Developer, cofounder, head of product, CTO: the titles changed, the job not so much. Here’s the trip, station by station, with a detour into food that ended up taking more room than planned.",
      cities: "The cities I’ve lived in",
      job: "My job, in plain words",
      jobIntro: "For anyone wondering what a CTO actually does.",
      jobLead:
        "Short version: when someone has an idea, I’m the one who turns it into software people actually use. Then I build the team that will make it grow.",
      verbs: [
        {
          title: "Imagine",
          text: "Understand the problem before writing a single line of code. Choose what we build, and above all what we don’t.",
        },
        {
          title: "Build",
          text: "The code, the architecture, the servers, the security. From the first mockup to a product used by hundreds of thousands of people.",
        },
        {
          title: "Grow",
          text: "At first, I code. Then I move on to architecture, hiring and organization, until the team stands on its own without me.",
        },
      ],
      quote:
        "“I don’t do technology for the sake of technology. I do technology because it helps me build great products.”",
      quoteSource: 'Me, in 2017, in <a href="/article/heroku">a post about Ludus</a>',
      map: "The line map",
      legend: "Legend",
      codeLine: "Code, since 2001",
      foodLine: "Food, since 2014",
      lineName: { code: "Code line", food: "Food line", both: "Interchange" },
      move: "Move",
      to: "to",
      passenger: "Passenger",
      flight: "Flight",
      seat: "Seat",
      distance: "Distance",
      jetlag: "Jet lag",
      boarding: "Boarding",
      end: 'The full résumé, with every client and dates down to the month, is <a href="https://www.linkedin.com/in/vinch">on LinkedIn</a>.',
      download: "Download the guide",
      pdf: "PDF, 8 pages",
      work: "Working with me",
      workLead:
        "I wrote a guide for the teams I work with, technical or not: what matters to me, how I make decisions, when to involve me. Here are the essentials.",
    },
  };
  const t = $derived(T[lang]);

  // La ligne « assiette » naît à sa première station et court ensuite jusqu'au terminus.
  const foodStart = stops.findIndex((stop) => stop.line !== "code");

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
  <p class="label label--soft">{t.label}</p>
  <h1>{@html t.heading}</h1>
  <p class="parcours-hero__intro">{@html t.intro}</p>

  <ol class="route" aria-label={t.cities}>
    {#each route as stop, i (i)}
      <li class="route__stop">
        <span class="route__dot" aria-hidden="true"></span>
        <span class="route__place">{tr(stop.place, lang)}</span>
        <span class="route__when">{@render flag(stop.country)}{stop.when}</span>
      </li>
    {/each}
  </ol>
</section>

<section class="metier">
  <div class="container metier__inner">
    <div class="section-head">
      <h2>{t.job}</h2>
      <p>{t.jobIntro}</p>
    </div>
    <p class="metier__lead">{@html t.jobLead}</p>
    <ol class="verbs">
      {#each t.verbs as verb, i (i)}
        <li>
          <span class="verbs__n">{i + 1}</span>
          <h3>{verb.title}</h3>
          <p>{verb.text}</p>
        </li>
      {/each}
    </ol>
    <blockquote class="pullquote">
      <p>{@html t.quote}</p>
      <footer>{@html t.quoteSource}</footer>
    </blockquote>
  </div>
</section>

<section class="container trajet" id="plan">
  <div class="section-head">
    <h2>{t.map}</h2>
    <ul class="legend" aria-label={t.legend}>
      <li><span class="legend__swatch legend__swatch--code" aria-hidden="true"></span>{t.codeLine}</li>
      <li><span class="legend__swatch legend__swatch--food" aria-hidden="true"></span>{t.foodLine}</li>
    </ul>
  </div>

  <ol class="stops">
    {#each stops as stop, i (i)}
      {#if stop.flight}
        {const { from, to } = $derived(stop.flight)}
        <li class="stop stop--flight">
          <span class="stop__year">{stop.flight.year}</span>
          <span class="stop__track" aria-hidden="true">
            <span class="rail rail--code"></span>
            {#if foodStart !== -1 && i > foodStart}<span class="rail rail--food"></span>{/if}
          </span>
          <!-- Une carte d'embarquement : l'avion suit l'arc à mesure qu'on fait défiler la page. -->
          <div class="pass">
            <div class="pass__main">
              <p class="label pass__ticket"><span class="visually-hidden">{t.move} · </span>{stop.flight.ticket[lang]}</p>
              <div class="pass__route">
                <p class="pass__airport">
                  <span class="pass__code">{from.code}</span>
                  <span class="pass__city">{@render flag(from.country)}{tr(from.city, lang)}</span>
                </p>
                <svg class="pass__sky" viewBox="0 0 240 64" aria-hidden="true">
                  <path class="pass__arc" d={ARC} />
                  <path class="pass__trail" d={ARC} pathLength="1" />
                  <path class="pass__plane" d={PLANE} style:offset-path="path('{ARC}')" />
                </svg>
                <span class="visually-hidden">{t.to}</span>
                <p class="pass__airport pass__airport--to">
                  <span class="pass__code">{to.code}</span>
                  <span class="pass__city">{@render flag(to.country)}{tr(to.city, lang)}</span>
                </p>
              </div>
              <dl class="pass__facts">
                <div><dt>{t.passenger}</dt><dd>V. Battaglia</dd></div>
                <div><dt>{t.flight}</dt><dd>VB{stop.flight.year}</dd></div>
                <div><dt>{t.seat}</dt><dd>{seat(stop.flight.year)}</dd></div>
                <div><dt>{t.distance}</dt><dd>{stop.flight.distance[lang]}</dd></div>
                <div><dt>{t.jetlag}</dt><dd>{tr(stop.flight.jetlag, lang)}</dd></div>
              </dl>
            </div>
            <!-- Le talon : faux billet, vrai code-barres (ou presque). -->
            <div class="pass__stub" aria-hidden="true">
              <span class="pass__stub-label">{t.boarding}</span>
              <span class="pass__stub-route">{from.code} → {to.code}</span>
              <span class="pass__barcode">
                {#each barcode(stop.flight.year + from.code + to.code) as w, b (b)}<span style:flex-grow={w}></span>{/each}
              </span>
              <span class="pass__stub-label">{t.seat} {seat(stop.flight.year)}</span>
            </div>
          </div>
        </li>
      {/if}
      <li
        class={[
          "stop",
          `stop--${stop.line}`,
          { "stop--first": i === 0, "stop--last": i === stops.length - 1 },
        ]}
      >
        <span class="stop__year">{tr(stop.year, lang)}</span>
        <span class="stop__track" aria-hidden="true">
          <span class="rail rail--code"></span>
          {#if foodStart !== -1 && i >= foodStart}
            <span class={["rail rail--food", { "rail--start": i === foodStart }]}></span>
          {/if}
          <span class="dot"></span>
        </span>
        <div class="stop__body">
          <p class="label label--soft">
            {tr(stop.place, lang)}<span class="visually-hidden"> · {t.lineName[stop.line]}</span>
          </p>
          <h3>{tr(stop.title, lang)}</h3>
          {#if stop.role}<p class="stop__role">{tr(stop.role, lang)}</p>{/if}
          <p class="stop__text">{@html stop.text[lang]}</p>
          {#if stop.clients}
            <div class="stop__clients">
              <p class="label label--soft">{tr(stop.clients.label, lang)}</p>
              <ul>
                {#each stop.clients.names as name, n (n)}<li>{tr(name, lang)}</li>{/each}
              </ul>
            </div>
          {/if}
          {#if stop.link}
            <a class="stop__link" href={stop.link.href}>{stop.link.label[lang]} <span aria-hidden="true">→</span></a>
          {/if}
        </div>
      </li>
    {/each}
  </ol>

  <p class="trajet__end">{@html t.end}</p>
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
        {t.download} <span aria-hidden="true">↓</span>
      </a>
      <p class="facon__meta">{t.pdf}</p>
    </div>
    <div class="facon__body">
      <h2>{t.work}</h2>
      <p class="facon__lead">{@html t.workLead}</p>
      <ol class="principles">
        {#each principles as principle, i (i)}
          <li>
            <span class="principles__n">{i + 1}</span>
            <div>
              <h3>{principle.title[lang]}</h3>
              <p>{principle.text[lang]}</p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
  </div>
</section>
