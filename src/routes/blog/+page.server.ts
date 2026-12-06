import { listArticles } from "#lib/server/articles.ts";

export function load() {
  return { articles: listArticles() };
}
