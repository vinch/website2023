import { renderMarkdown, slugOf, splitFrontMatter } from "#lib/server/markdown.ts";

export type SharedDocument = {
  slug: string;
  title: string;
  language: string;
  /** Le fichier tel qu'il se partage, titre compris, sans front matter. */
  markdown: string;
  html: string;
};

// Les documents partagés sont des fichiers Markdown dans src/content/documents/<slug>.md.
// Leur titre est le `# ` de la première ligne. Aucune page ne les liste : on y arrive par leur lien.
const files = import.meta.glob<string>("/src/content/documents/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parse(path: string, raw: string): SharedDocument {
  const { meta, content } = splitFrontMatter(raw) ?? { meta: {}, content: raw.trim() };
  const match = content.match(/^# (.+)\n([\s\S]*)$/);
  if (!match) throw new Error(`${path} : la première ligne doit être le titre, « # Titre »`);
  return {
    slug: slugOf(path),
    title: match[1].trim(),
    language: meta.language ?? "fr",
    markdown: `${content}\n`,
    html: renderMarkdown(match[2]),
  };
}

const documents = Object.entries(files).map(([path, raw]) => parse(path, raw));

export const listDocumentSlugs = (): string[] => documents.map(({ slug }) => slug);

export const getDocument = (slug: string): SharedDocument | undefined =>
  documents.find((document) => document.slug === slug);
