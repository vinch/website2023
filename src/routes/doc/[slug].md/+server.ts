import { error } from "@sveltejs/kit";
import type { PrerenderOption } from "@sveltejs/kit";
import { getDocument, listDocumentSlugs } from "#lib/server/documents.ts";
import type { EntryGenerator, RequestEvent } from "./$types";

export const prerender: PrerenderOption = true;

export function entries(): ReturnType<EntryGenerator> {
  return listDocumentSlugs().map((slug) => ({ slug }));
}

/** Le document en Markdown brut, à télécharger ou à donner à une IA. */
export function GET({ params }: RequestEvent): Response {
  const found = getDocument(params.slug);
  if (!found) error(404, "Document introuvable");
  return new Response(found.markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
