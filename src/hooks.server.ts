import type { Handle } from "@sveltejs/kit/hooks";
import { langOf } from "#lib/i18n.ts";

// <html lang> suit la langue de l'adresse (voir app.html).
export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", langOf(event.url.pathname)),
  });
