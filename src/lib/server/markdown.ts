import { Marked } from "marked";

// Ce que les articles et les documents partagés ont en commun : lire un fichier Markdown et en faire du HTML.

/** `src/content/…/<slug>.md` → `<slug>`. */
export const slugOf = (path: string) => path.split("/").pop()!.replace(/\.md$/, "");

/** Le front matter d'un fichier et le texte qui le suit ; rien si le fichier n'en a pas. */
export function splitFrontMatter(raw: string): { meta: Record<string, string>; content: string } | undefined {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return undefined;
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    meta[line.slice(0, i).trim()] = JSON.parse(line.slice(i + 1).trim());
  }
  return { meta, content: match[2].trim() };
}

const escapeAttr = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const markdown = new Marked({
  renderer: {
    // Tous les liens s'ouvrent comme des liens externes.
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

export const renderMarkdown = (source: string): string => markdown.parse(source, { async: false });
