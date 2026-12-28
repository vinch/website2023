import type { PrerenderOption } from "@sveltejs/kit";
import { SITE_URL } from "#lib/format.ts";
import { getArticle, listArticles, renderArticle } from "#lib/server/articles.ts";

const ITEMS_NUMBER = 20;

export const prerender: PrerenderOption = true;

const cdata = (text: string) => `<![CDATA[${text.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

/** Les images et les liens du site (`/articles/…`) en adresses complètes : le flux est lu ailleurs. */
const absoluteUrls = (html: string) => html.replace(/ (src|href)="\/(?!\/)/g, ` $1="${SITE_URL}/`);

export function GET(): Response {
  const items = listArticles()
    .slice(0, ITEMS_NUMBER)
    .map((meta) => {
      const article = getArticle(meta.slug)!;
      const url = `${SITE_URL}/article/${article.slug}`;
      const pubDate = new Date(`${article.date}T00:00:00Z`).toUTCString();
      const image = article.image
        ? `\n      <media:content url="${escape(`${SITE_URL}${article.image}`)}" medium="image"/>`
        : "";
      return `    <item>
      <title>${cdata(article.title)}</title>
      <description>${cdata(absoluteUrls(renderArticle(article, { embeds: false })))}</description>
      <link>${url}</link>
      <guid isPermaLink="false">${escape(article.txId || url)}</guid>
      <dc:creator>${cdata("Vincent Battaglia")}</dc:creator>
      <pubDate>${pubDate}</pubDate>${image}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${cdata("Vinch")}</title>
    <description>${cdata("Le blog de Vincent Battaglia, aka Vinch")}</description>
    <link>${SITE_URL}</link>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Cache-Control": "max-age=3600",
      "Content-Type": "application/xml",
    },
  });
}
