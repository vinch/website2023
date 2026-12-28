<script lang="ts">
  import LangPill from "#lib/LangPill.svelte";
  import { SITE_URL } from "#lib/format.ts";
  import { currentLang } from "#lib/lang.svelte.ts";

  let { data } = $props();

  // L'interface suit la langue du visiteur, le texte reste dans celle du document.
  const lang = $derived(currentLang());

  const T = {
    fr: {
      label: "Document",
      description: "Un document partagé par Vincent Battaglia",
      copy: "Copier en Markdown",
      copied: "Copié",
      file: "Fichier .md",
    },
    en: {
      label: "Document",
      description: "A document shared by Vincent Battaglia",
      copy: "Copy as Markdown",
      copied: "Copied",
      file: ".md file",
    },
  };
  const t = $derived(T[lang]);

  const document = $derived(data.document);
  const file = $derived(`/doc/${document.slug}.md`);

  let copied = $state(false);

  async function fetchFile(): Promise<Blob> {
    const response = await fetch(file);
    if (!response.ok) throw new Error(`${file} : ${response.status}`);
    return new Blob([await response.text()], { type: "text/plain" });
  }

  // Le texte est promis au presse-papiers, pas attendu avant : Safari refuse une copie
  // qui ne part pas directement du clic. Si la copie échoue, on ouvre le fichier.
  async function copy() {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": fetchFile() })]);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      location.href = file;
    }
  }
</script>

<svelte:head>
  <title>{document.title}</title>
  <!-- Seuls ceux qui ont le lien arrivent ici : pas de moteur de recherche (pour le fichier .md, voir vite.config.ts). -->
  <meta name="robots" content="noindex, nofollow" />
  <meta name="description" content={t.description} />
  <meta property="og:description" content={t.description} />
  <meta property="og:image" content="{SITE_URL}/blog.webp" />
  <meta property="og:title" content={document.title} />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="{SITE_URL}/doc/{document.slug}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:creator" content="@vinchbat" />
</svelte:head>

<div class="container">
  <article class="article">
    <header class="article__head">
      <p class="meta">
        <span>{t.label}</span>
        <LangPill language={document.language} />
      </p>
      <h1 lang={document.language}>{document.title}</h1>
      <div class="doc-actions">
        <button class="btn btn--outline" type="button" onclick={copy}><span aria-live="polite">{copied ? t.copied : t.copy}</span></button>
        <a class="btn btn--outline" href={file} rel="external">{t.file}</a>
      </div>
    </header>

    <div class="prose prose--first" lang={document.language}>
      {@html document.html}
    </div>
  </article>
</div>
