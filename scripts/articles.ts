// Vérifie que les articles suivent la charte (ECRITURE.md), pour ce qu'une
// machine peut vérifier sans se tromper.
//   npm run articles          liste les écarts, et échoue s'il y en a
//   npm run articles -- --fix les corrige dans les fichiers
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const DIR = new URL("../src/content/articles/", import.meta.url);
const NBSP = "\u00a0";

// Passages en anglais dans un article français, à laisser tels quels.
const AS_IS = [
  "99% bad",
  "You are 100% responsible",
  "“Eat Less, Exercise More”",
  "Are you a Tofi?",
  "Sweet poison:",
  "Yahoo! Shine",
];

// Le code, les adresses et les champs techniques ne se corrigent pas.
const PROTECTED = new RegExp(
  [
    "```[\\s\\S]*?```",
    "`[^`\\n]+`",
    "\\]\\((?:[^\\s()]|\\([^\\s()]*\\))*\\)",
    "https?://[^\\s)\\]>*”“\"]+",
    "^(?:image|txId|date|language): .*$",
    ...AS_IS.map((passage) => passage.replaceAll("?", "\\?")),
  ].join("|"),
  "gm",
);

type Rule = [pattern: RegExp, replacement: string];

// De 10 000 à 999 999 : à quatre chiffres, ce peut être une année.
const THOUSANDS = /(?<![\d.,])(\d{2,3})(\d{3})(?!\d|\.\p{L})/gu;

const COMMON: Rule[] = [
  [/(?<=[\p{L}\d\])*_\ue001])'(?=\p{L})/gu, "’"],
  [/\.\.\./g, "…"],
  [/^[*+] +/gm, "- "],
  [/^[–—]$/gm, "---"],
  [/^[ \t]+$/gm, ""],
  // Une légende se termine par une ponctuation.
  [/^(\*[^*\n]+[^.!?…*\n])\*$/gm, "$1.*"],
];

const FRENCH: Rule[] = [
  [/(\d)[ \u00a0]?(%|°C)/g, `$1${NBSP}$2`],
  [/([$€])(\d+(?:[ \u00a0]\d{3})*)/g, `$2${NBSP}$1`],
  [THOUSANDS, `$1${NBSP}$2`],
  [/\b(\d{1,2})h(\d{2})\b/g, `$1${NBSP}h${NBSP}$2`],
  [/\b(\d{1,2})h\b/g, `$1${NBSP}h`],
  [/(\d) (?=[€$])/g, `$1${NBSP}`],
  [/« /g, `«${NBSP}`],
  [/ ([:;!?»])/g, `${NBSP}$1`],
  // L'espace oubliée, sauf après une clé du front matter ou une entité HTML.
  [/(?<=[\p{L}\d\])»*_\ue001])(?<!&\w+|^\w+)(?=[:;!?]+(?:[\s»")*_]|$))/gmu, NBSP],
];

// Orthographe et mots choisis : une citation garde les siens.
const FRENCH_WORDS: Rule[] = [
  [/((?:^|[.!?…»)] |\())A (?!priori)(?=\p{Ll})/gmu, "$1À "],
  [/\bE(?=videmment|tant donné|conomie|tats-Unis)/g, "É"],
  [/oe(?=u|il)/g, "œ"],
  [/Oe(?=u|il)/g, "Œ"],
  [/(\d|\b[IVXLC]+)[eè]me\b/g, "$1e"],
  [/\bstart-up/gi, "startup"],
  [/\be-mail/g, "email"],
  [/\bco-(?=fond|écri)/g, "co"],
  [/\bweb\b/g, "Web"],
  [/\bWiFi\b/g, "Wi-Fi"],
  [/\b([Qq])uoiqu’il en soit/g, "$1uoi qu’il en soit"],
  [/\bgrand chose\b/g, "grand-chose"],
];

const ENGLISH: Rule[] = [
  [/(?<=\S)[ \u00a0]+(?=[:;!?](?:\s|$))/gm, ""],
  [THOUSANDS, "$1,$2"],
  [/\b([Cc])o-[Ff]ound/g, "$1ofound"],
];

// Comme sur le site, un article sans langue est en français.
const isFrench = (source: string) => !/^language: "en"$/m.test(source);

const apply = (text: string, rules: Rule[]) =>
  rules.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text);

/** Guillemets français ; dans une citation déjà ouverte par «, les “ ” restent. */
function frenchQuotes(text: string): string {
  let inside = false;
  return text.replace(/\n\n|[«»“”]/g, (mark) => {
    if (mark === "«") inside = true;
    else if (mark === "»" || mark === "\n\n") inside = false;
    else if (!inside) return mark === "“" ? `«${NBSP}` : `${NBSP}»`;
    return mark;
  });
}

function correct(source: string): string {
  const kept: string[] = [];
  let text = source.replace(PROTECTED, (match) => `\ue000${kept.push(match) - 1}\ue001`);

  text = apply(text, COMMON);
  if (isFrench(source)) {
    text = apply(frenchQuotes(text), FRENCH);
    text = text.replace(/^(?!>).*$/gm, (line) => apply(line, FRENCH_WORDS));
    // Le titre est affiché en HTML, et ses espaces insécables s'y écrivent &nbsp;.
    text = text.replace(/^title: .*$/m, (line) => line.replaceAll(NBSP, "&nbsp;"));
  } else {
    text = apply(text, ENGLISH);
  }
  return text.replace(/\ue000(\d+)\ue001/g, (_, index) => kept[Number(index)]);
}

/** Ce qui se signale mais demande un choix humain. */
function warnings(source: string): string[] {
  const text = source.replace(PROTECTED, "");
  const count = (mark: string) => text.split(mark).length - 1;
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
  const found: string[] = [];
  if (body.includes('"')) found.push('un guillemet droit " : écrire « » en français, “ ” en anglais');
  if (count("“") !== count("”")) found.push("un guillemet “ ou ” n’a pas sa paire");
  if (isFrench(source) && /^(?!>).*—/m.test(text)) found.push("un tiret long : préférer une virgule, un point ou des parenthèses");
  if (count("«") !== count("»")) found.push("un guillemet « ou » n’a pas sa paire");
  if (/^-{3,}$/m.test(body.replace(/\n\n-{3,}\n\n/g, "\n\n")))
    found.push("un intertitre est souligné de tirets : l’écrire avec ##");
  return found;
}

const show = (line = "") => line.trim().replaceAll(NBSP, "⍽");
const fix = process.argv.includes("--fix");
let problems = 0;

for (const file of readdirSync(DIR).filter((name) => name.endsWith(".md")).sort()) {
  const url = new URL(file, DIR);
  const source = readFileSync(url, "utf8");
  const corrected = correct(source);

  if (corrected !== source) {
    if (fix) {
      writeFileSync(url, corrected);
      console.log(`${file} : corrigé`);
    } else {
      const after = corrected.split("\n");
      source.split("\n").forEach((line, i) => {
        if (line === after[i]) return;
        problems++;
        console.log(`${file}:${i + 1}\n  - ${show(line)}\n  + ${show(after[i])}`);
      });
    }
  }
  for (const warning of warnings(corrected)) {
    problems++;
    console.log(`${file} : ${warning}`);
  }
}

if (problems) {
  console.error(`\n${problems} écart(s) avec ECRITURE.md. Pour la typographie : npm run articles -- --fix`);
  process.exit(1);
}
console.log("Articles conformes à ECRITURE.md.");
