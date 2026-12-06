import { error } from "@sveltejs/kit";
import { getArticle, listArticles, renderArticle } from "#lib/server/articles.ts";

export function entries() {
  return listArticles().map(({ slug }) => ({ slug }));
}

export function load({ params }) {
  const found = getArticle(params.slug);
  if (!found) error(404, "Article introuvable");
  const { content, ...article } = found;

  // Les articles sont triés du plus récent au plus ancien : le précédent est le suivant de la liste.
  const all = listArticles();
  const index = all.findIndex((a) => a.slug === article.slug);
  const older = all[index + 1];

  return {
    article,
    html: renderArticle(content),
    previous: older ? { slug: older.slug, title: older.title, language: older.language } : null,
    total: all.length,
    since: all.at(-1)?.date.slice(0, 4) ?? "",
  };
}
