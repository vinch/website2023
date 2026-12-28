import { renderMarkdown, slugOf, splitFrontMatter } from "#lib/server/markdown.ts";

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
  const slug = slugOf(path);
  const parts = splitFrontMatter(raw);
  if (!parts) throw new Error(`${path} : front matter manquant`);
  const { meta, content } = parts;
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
    content,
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

const YOUTUBE_LINE =
  /\nhttps:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)\n/g;

// Le lecteur YouTube n'est chargé qu'au clic (voir la page article).
const PLAY_LABELS: Record<string, string> = { fr: "Lire la vidéo", en: "Play the video" };
const videoHtml = (language: string) =>
  `\n<div class="video" data-youtube-id="$1"><button class="video__play" type="button" aria-label="${PLAY_LABELS[language] ?? PLAY_LABELS.fr}"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg></button></div>\n`;

/** HTML d'un article. Avec `embeds`, une ligne YouTube seule devient un lecteur intégré,
 *  dont le bouton est libellé dans la langue de l'article. */
export function renderArticle(article: Article, { embeds = true } = {}): string {
  const source = embeds
    ? article.content.replace(YOUTUBE_LINE, videoHtml(article.language))
    : article.content;
  return renderMarkdown(source);
}
