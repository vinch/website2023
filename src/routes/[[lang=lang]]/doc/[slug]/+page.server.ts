import { error } from "@sveltejs/kit";
import { EN_SEGMENT } from "#lib/i18n.ts";
import { getDocument, listDocumentSlugs } from "#lib/server/documents.ts";
import type { EntryGenerator, PageServerLoadEvent } from "./$types";

// Prérendu dans les deux interfaces, comme les articles. Sans cette liste, un document
// qu'aucune page ne lie ne serait pas prérendu du tout.
export function entries(): ReturnType<EntryGenerator> {
  return listDocumentSlugs().flatMap((slug) => [{ slug }, { slug, lang: EN_SEGMENT }]);
}

export function load({ params }: PageServerLoadEvent) {
  const found = getDocument(params.slug);
  if (!found) error(404, "Document introuvable");
  const { markdown: _markdown, ...document } = found;
  return { document };
}
