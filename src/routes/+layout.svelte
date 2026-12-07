<script lang="ts">
  import "../styles/tokens.css";
  import "../styles/site.css";
  import { page } from "$app/state";

  let { children } = $props();

  const links = [
    { href: "/", label: "Projets" },
    { href: "/now", label: "Now" },
    { href: "/blog", label: "Blog" },
  ];

  // Sur un article, c'est « Blog » qui est actif.
  const isCurrent = (href: string) => {
    const path = page.url.pathname;
    if (href === "/") return path === "/";
    if (href === "/blog") return path.startsWith("/blog") || path.startsWith("/article/");
    return path.startsWith(href);
  };
</script>

<svelte:head>
  <link rel="preload" href="/fonts/fraunces-var.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href="/"><img src="/logo.svg" alt="" width="40" height="40" /><span>Vinch</span></a>
    <nav class="nav" aria-label="Navigation principale">
      {#each links as link (link.href)}
        <a href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined}>{link.label}</a>
      {/each}
    </nav>
  </div>
</header>

<main>
  {@render children()}
</main>

<footer class="site-footer">
  <div class="container site-footer__inner">
    <div class="signature">
      <img src="/logo.svg" alt="" width="48" height="48" />
      <div>
        <span class="signature__name">Vincent Battaglia</span>
        <span class="signature__role">Entrepreneur technique et créatif.</span>
      </div>
    </div>
    <nav class="social" aria-label="Réseaux">
      <a href="https://instagram.com/vinchbat"
        ><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          ><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg
        >Instagram</a
      >
      <a href="https://x.com/vinchbat"
        ><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          ><path d="M4 4l16 16M20 4L4 20" /></svg
        >X</a
      >
      <a href="https://youtube.com/@vinchbat"
        ><svg aria-hidden="true" width="20" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          ><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg
        >YouTube</a
      >
      <a href="/rss.xml"
        ><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          ><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1.5" fill="currentColor" /></svg
        >RSS</a
      >
    </nav>
  </div>
</footer>
