import { redirect } from "@sveltejs/kit";

// L'ancienne adresse du parcours : les adresses sont désormais en anglais.
export function load() {
  redirect(301, "/journey");
}
