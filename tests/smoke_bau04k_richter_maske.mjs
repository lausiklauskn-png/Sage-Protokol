// Bau 04.K — Maske vor dem KI-Richter. Run: node tests/smoke_bau04k_richter_maske.mjs
// Alle Daten sind erfunden. fetch wird abgefangen, es geht nichts ins Netz.
// Mit SBKIM_MATCH_DATEI=<pfad> läuft die Probe gegen eine andere Fassung von
// Modul 04 (Gegenprobe gegen den Stand ohne Maske: sie MUSS dann rot werden).

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lade = (p) => new Function("window", "globalThis", "console", readFileSync(resolve(root, p), "utf8"))(
  globalThis, globalThis, { info() {}, warn() {}, log() {} });
globalThis.window = globalThis;
new Function(readFileSync(resolve(root, "assets/pruefer-mail.js"), "utf8"))();
lade(process.env.SBKIM_MATCH_DATEI || "src/modules/04_match.js");
const M = globalThis.SbkimMatch;
lade("src/modules/25_pseudonym.js");
const P = globalThis.SbkimPseudonym;

let pass = 0, fail = 0;
const ok = (name, cond, extra) => {
  if (cond) { pass++; console.log("  ✓ " + name); }
  else { fail++; console.log("  ✗ " + name + (extra !== undefined ? "  →  " + extra : "")); }
};

let anfragen = [];
globalThis.fetch = async (url, init) => {
  anfragen.push({ url: String(url), body: (init && init.body) || "" });
  return { ok: true, status: 200, json: async () => ({
    content: [{ type: "text", text: JSON.stringify({ verdicts: [
      { passt: true, score: 0.9, sicherheit: "sicher", begruendung: "Betrifft ⟦NAME-1⟧ direkt." },
      { passt: false, score: 0.1, sicherheit: "sicher", begruendung: "Anderes Thema." },
    ] }) }],
    usage: { input_tokens: 1, output_tokens: 1 },
  }) };
};

const FRAGE = "Wo liegt der Befund von Zenobia Quellwasser?";
const KAND = () => [
  { label: "Arztbrief Zenobia Quellwasser", text: "Quellwassers Unterlagen, Rückfrage an zenobia@example.org", cosine: 0.84 },
  { label: "Gartenplan", text: "Beete im Frühjahr", cosine: 0.80 },
];
const KLARTEXT = /zenobia|quellwasser|example\.org/i;
const lauf = async (opts) => { anfragen = []; return M.hybridMatch(FRAGE, KAND(), { apiKey: "test", ...opts }); };

function frei() {
  globalThis.SbkimPseudonym = P;
  globalThis.SAGE_KI_MASKE_NAMEN = ["Zenobia Quellwasser"];
  delete globalThis.SAGE_KI_RICHTER_AUS;
}

// 1. Mit Maske: die Anfrage geht hinaus, ohne Klartext.
frei();
let r = await lauf();
ok("mit Maske geht genau eine Anfrage hinaus", anfragen.length === 1, anfragen.length);
ok("die Anfrage enthält keinen Namen und keine Mail-Adresse", anfragen.length && !KLARTEXT.test(anfragen[0].body),
  anfragen[0] && (anfragen[0].body.match(KLARTEXT) || [])[0]);
ok("die Anfrage enthält Platzhalter", anfragen.length && anfragen[0].body.includes("⟦NAME-1⟧"));
ok("Labels im Ergebnis bleiben Klartext", r.verdicts?.[0].label === "Arztbrief Zenobia Quellwasser");
ok("Platzhalter in der Begründung sind zurückgesetzt", /Zenobia|Quellwasser/.test(r.verdicts?.[0].begruendung || ""), r.verdicts?.[0].begruendung);

// 2. Ohne Maske: nichts geht hinaus.
for (const [name, stelle] of [
  ["ohne Modul 25", () => { delete globalThis.SbkimPseudonym; }],
  ["ohne Namensliste", () => { delete globalThis.SAGE_KI_MASKE_NAMEN; }],
  ["mit leerer Namensliste", () => { globalThis.SAGE_KI_MASKE_NAMEN = []; }],
  ["wenn die Namensliste wirft", () => { globalThis.SAGE_KI_MASKE_NAMEN = () => { throw new Error("x"); }; }],
  ["mit SAGE_KI_RICHTER_AUS", () => { globalThis.SAGE_KI_RICHTER_AUS = true; }],
]) {
  frei(); stelle();
  r = await lauf();
  ok(name + ": keine Anfrage, Vorfilter gilt", anfragen.length === 0 && r.available === false && /nichts gesendet/.test(r.reason || ""),
    anfragen.length + " / " + r.reason);
}

// 3. Auch die Modell-Auflösung (eigener Netz-Aufruf) bleibt aus.
frei(); delete globalThis.SbkimPseudonym;
await lauf({ provider: "gemini" });
ok("gesperrt: auch keine Modell-Liste geholt", anfragen.length === 0, anfragen.length);

// 4. Ein Name in einem zusammengesetzten Wort lässt sich nicht verdecken → nichts senden.
frei(); anfragen = [];
r = await M.hybridMatch("Quellwasserstraße", [{ label: "Plan", text: "Plan" }], { apiKey: "test" });
ok("nicht sicher verdeckbar: keine Anfrage", anfragen.length === 0 && r.available === false, anfragen.length + " / " + r.reason);

// 5. Stufe B: der App-Schalter gilt auch dort.
frei(); globalThis.SAGE_KI_RICHTER_AUS = true; anfragen = [];
const e = await M.explainMatchLLM({ fachlich: 0.8, prozess: 0.8, skalierung: 0.8, overall: 0.8, availableLanes: 2, bruecke: null }, "test");
ok("explainMatchLLM mit SAGE_KI_RICHTER_AUS: keine Anfrage", anfragen.length === 0 && e.available === false, anfragen.length);

// 6. Eine App ohne persönliche Inhalte schaltet die Maske ausdrücklich ab.
frei(); delete globalThis.SbkimPseudonym; delete globalThis.SAGE_KI_MASKE_NAMEN;
globalThis.SAGE_KI_MASKE_AUS = true;
r = await lauf();
ok("SAGE_KI_MASKE_AUS: Richter läuft ohne Modul 25 und Namensliste", M.kiRichterSperre() === null && anfragen.length === 1, anfragen.length + " / " + r.reason);
ok("SAGE_KI_MASKE_AUS: der Text geht unverändert hinaus", anfragen.length && anfragen[0].body.includes("Zenobia Quellwasser"));
for (const wert of ["true", 1, false]) {
  globalThis.SAGE_KI_MASKE_AUS = wert; anfragen = []; await lauf();
  ok("nur ein echtes true zählt: " + JSON.stringify(wert), anfragen.length === 0, anfragen.length);
}
globalThis.SAGE_KI_MASKE_AUS = true; globalThis.SAGE_KI_RICHTER_AUS = true; anfragen = []; await lauf();
ok("SAGE_KI_RICHTER_AUS gilt trotzdem", anfragen.length === 0, anfragen.length);
delete globalThis.SAGE_KI_MASKE_AUS; delete globalThis.SAGE_KI_RICHTER_AUS;

console.log(`\nSumme: ${pass} grün, ${fail} rot`);
if (fail) process.exit(1);
