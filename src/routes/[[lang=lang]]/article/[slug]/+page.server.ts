import { error } from "@sveltejs/kit";
import { EN_SEGMENT } from "#lib/i18n.ts";
import { getArticle, listArticles, renderArticle } from "#lib/server/articles.ts";
import type { EntryGenerator, PageServerLoadEvent } from "./$types";

// La lettrine occupe deux lignes : sous ~120 caractères, le premier paragraphe
// tient sur une ligne ou presque et la lettrine pend dans le vide.
const DROP_CAP_MIN_CHARS = 120;

function hasDropCap(html: string): boolean {
  const first = html.match(/^<p>([\s\S]*?)<\/p>/);
  if (!first) return false;
  const text = first[1].replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "_");
  return text.length >= DROP_CAP_MIN_CHARS;
}

// Chaque article est prérendu dans les deux interfaces : /article/x et /_en/article/x (adresse interne, voir i18n.ts).
export function entries(): ReturnType<EntryGenerator> {
  return listArticles().flatMap(({ slug }) => [{ slug }, { slug, lang: EN_SEGMENT }]);
}

export function load({ params }: PageServerLoadEvent) {
  const found = getArticle(params.slug);
  if (!found) error(404, "Article introuvable");
  const { content: _content, ...article } = found;

  // Les articles sont triés du plus récent au plus ancien : le précédent est le suivant de la liste.
  const all = listArticles();
  const index = all.findIndex((a) => a.slug === article.slug);
  const older = all[index + 1];

  const html = renderArticle(found);

  return {
    article,
    html,
    dropCap: hasDropCap(html),
    previous: older ? { slug: older.slug, title: older.title, language: older.language } : null,
    total: all.length,
    since: all.at(-1)?.date.slice(0, 4) ?? "",
  };
}
