<script lang="ts">
  import { LANGUAGE_NAMES } from "#lib/i18n.ts";

  /** La langue d'un texte, en pastille : « FR » à l'œil, « Français » au lecteur d'écran. */
  let { language, class: extra }: { language: string; class?: string } = $props();
</script>

<span class={[extra, "lang-pill"]} title={LANGUAGE_NAMES[language]}
  ><span aria-hidden="true">{language.toUpperCase()}</span><span class="visually-hidden">{LANGUAGE_NAMES[language]}</span></span
>
