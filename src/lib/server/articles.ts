import { Marked } from "marked";
import { resolveAsset } from "#lib/format.ts";

export type ArticleMeta = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  excerpt: string;
  image: string;
  language: string;
  txId: string;
};

export type Article = ArticleMeta & { content: string };

// Les articles sont des fichiers Markdown dans src/content/articles/<slug>.md.
// Chaque ligne du front matter est `clé: "valeur JSON"`.
const files = import.meta.glob<string>("/src/content/articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parse(path: string, raw: string): Article {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${path} : front matter manquant`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    meta[line.slice(0, i).trim()] = JSON.parse(line.slice(i + 1).trim());
  }
  if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? "")) {
    throw new Error(`${path} : titre ou date invalide`);
  }
  return {
    slug,
    title: meta.title,
    date: meta.date,
    excerpt: meta.excerpt ?? "",
    image: meta.image ?? "",
    language: meta.language ?? "fr",
    txId: meta.txId ?? "",
    content: match[2].trim(),
  };
}

const articles: Article[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date));

export function listArticles(): ArticleMeta[] {
  return articles.map(({ content: _content, ...meta }) => meta);
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

const escapeAttr = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const markdown = new Marked({
  renderer: {
    // Tous les liens des articles s'ouvrent comme des liens externes.
    link({ href, tokens }) {
      return `<a href="${href}" rel="external">${this.parser.parseInline(tokens)}</a>`;
    },
    // Un paragraphe qui ne contient qu'une image, suivie ou non d'une légende
    // en italique, devient une figure.
    paragraph({ tokens }) {
      const parts = tokens.filter((t) => !(t.type === "text" && !t.raw.trim()));
      const [image, caption] = parts;
      if (
        image?.type === "image" &&
        (parts.length === 1 || (parts.length === 2 && caption.type === "em"))
      ) {
        const img = `<img src="${escapeAttr(image.href)}" alt="${escapeAttr(image.text)}" loading="lazy">`;
        const figcaption =
          caption && "tokens" in caption && caption.tokens
            ? `<figcaption>${this.parser.parseInline(caption.tokens)}</figcaption>`
            : "";
        return `<figure class="figure">${img}${figcaption}</figure>\n`;
      }
      return `<p>${this.parser.parseInline(tokens)}</p>\n`;
    },
  },
});

const YOUTUBE_LINE =
  /\nhttps:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)\n/g;

// Le lecteur YouTube n'est chargé qu'au clic (voir la page article).
const PLAY_LABELS: Record<string, string> = { fr: "Lire la vidéo", en: "Play the video" };
const videoHtml = (language: string) =>
  `\n<div class="video" data-youtube-id="$1"><button class="video__play" type="button" aria-label="${PLAY_LABELS[language] ?? PLAY_LABELS.fr}"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg></button></div>\n`;

/** HTML d'un article. Avec `embeds`, une ligne YouTube seule devient un lecteur intégré,
 *  dont le bouton est libellé dans la langue de l'article. */
export function renderArticle(article: Article, { embeds = true } = {}): string {
  let source = resolveAsset(article.content);
  if (embeds) source = source.replace(YOUTUBE_LINE, videoHtml(article.language));
  return markdown.parse(source, { async: false });
}
