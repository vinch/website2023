import { redirect } from "@sveltejs/kit";

// L'ancienne page « Livres » : le livre est désormais présenté avec Mangeur Perdu.
export function load() {
  redirect(301, "/");
}
