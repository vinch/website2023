import { listArticles } from "#lib/server/articles.ts";

// Prérendue en build/404.html, que l'hébergeur sert pour toute adresse inconnue.
// La liste des articles permet de suggérer le plus proche d'une adresse mal tapée.
export function load() {
  return {
    articles: listArticles().map(({ slug, title, language }) => ({ slug, title, language })),
  };
}
