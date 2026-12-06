<script lang="ts">
  import { formatDate } from "#lib/format.ts";

  const UPDATED = "2026-12-06";
</script>

<svelte:head>
  <title>/now, ce que fait Vinch en ce moment</title>
  <meta
    name="description"
    content="Ce que Vincent Battaglia fait en ce moment : son travail, ses projets, sa vie."
  />
</svelte:head>

<h1 class="page-title">/now</h1>

<div class="prose">
  <p>
    <strong>Le jour</strong>, je suis CTO chez Hexa, un venture builder, où je
    construis TokenX : aider les équipes à devenir vraiment meilleures avec
    l'IA.
  </p>
  <p>
    <strong>Mangeur Perdu</strong>, mon livre sur la nutrition, sort en mars
    2027 chez Thierry Souccar Éditions. Une adaptation en BD est en
    préparation, et je continue à publier sur
    <a href="https://instagram.com/mangeurperdu">Instagram</a>.
  </p>
  <p>
    <strong>Rehuman</strong> : je prépare une masterclass sur la façon de vivre
    quand le travail prend moins de place.
  </p>
  <p>
    <strong>Encore</strong> : avec mes enfants, on construit une salle de jeux
    pour toute la famille sur <a href="https://encore.vg">encore.vg</a>.
  </p>
  <p>
    <strong>Mezzaterra</strong> : j'importe les vins de trois domaines familiaux
    des Abruzzes, où j'ai aussi une maison.
  </p>
  <p>
    <strong>Côté perso</strong> : deux enfants qui ont désormais l'âge de me
    trouver ringard. CrossFit quatre à cinq fois par semaine, foot en vétérans,
    vélo quand il fait beau et moto dès que je peux. Mycologue amateur en
    automne, mixologue amateur en été (margarita, pisco sour, espresso
    martini).
  </p>
</div>

<p class="updated">Dernière mise à jour le {formatDate(UPDATED)}</p>

<style>
  .updated {
    margin-top: 3rem;
    color: var(--color-muted);
    font-size: 0.9rem;
  }
</style>
