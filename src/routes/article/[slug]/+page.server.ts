import { error } from "@sveltejs/kit";
import { getArticle, listArticles, renderArticle } from "#lib/server/articles.ts";

export function entries() {
  return listArticles().map(({ slug }) => ({ slug }));
}

export function load({ params }) {
  const found = getArticle(params.slug);
  if (!found) error(404, "Article introuvable");
  const { content, ...article } = found;
  return { article, html: renderArticle(content) };
}
