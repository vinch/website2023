<script lang="ts">
  import { page } from "$app/state";
  import ErrorView from "#lib/ErrorView.svelte";

  let { data } = $props();

  /** Distance d'édition entre deux chaînes courtes ; deux lettres inversées comptent pour une faute. */
  function distance(a: string, b: string): number {
    const d = Array.from({ length: a.length + 1 }, (_, i) =>
      Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
    );
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[a.length][b.length];
  }

  // Au prérendu, l'adresse est /404 : la suggestion n'apparaît qu'une fois la page
  // hydratée, avec l'adresse réellement demandée (/article/rs, /rss.html, /Pareto…).
  const suggestion = $derived.by(() => {
    let segment: string;
    try {
      segment = decodeURIComponent(page.url.pathname.split("/").filter(Boolean).at(-1) ?? "");
    } catch {
      return null;
    }
    segment = segment.toLowerCase().replace(/\.html?$/, "");
    if (segment.length < 3 || segment === "404") return null;

    let best: { article: (typeof data.articles)[number]; score: number } | null = null;
    for (const article of data.articles) {
      const score = distance(segment, article.slug);
      if (!best || score < best.score) best = { article, score };
    }
    // Tolère une faute de frappe par tranche de quatre caractères, au plus trois.
    if (!best || best.score > Math.min(3, Math.floor(segment.length / 4))) return null;
    const { slug, title, language } = best.article;
    return { href: `/article/${slug}`, title, language };
  });
</script>

<ErrorView status={404} {suggestion} />
