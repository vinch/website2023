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

const markdown = new Marked({
  renderer: {
    // Tous les liens des articles s'ouvrent comme des liens externes.
    link({ href, tokens }) {
      return `<a href="${href}" rel="external">${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

const YOUTUBE_LINE =
  /\nhttps:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)\n/g;

/** HTML d'un article. Avec `embeds`, une ligne YouTube seule devient un lecteur intégré. */
export function renderArticle(content: string, { embeds = true } = {}): string {
  let source = resolveAsset(content);
  if (embeds) {
    source = source.replace(
      YOUTUBE_LINE,
      '\n<div class="youtube"><iframe src="https://www.youtube.com/embed/$1" title="YouTube" frameborder="0" allowfullscreen></iframe></div>\n',
    );
  }
  return markdown.parse(source, { async: false });
}
