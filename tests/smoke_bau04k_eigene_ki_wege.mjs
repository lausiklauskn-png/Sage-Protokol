// Bau 04.K — die KI-Wege neben hybridMatch: Pinnwand-Richter und Web-Suche des
// Such-Widgets (Modul 22). Erfundene Daten, fetch abgefangen.
// Mit SBKIM_PINNWAND=<pfad> / SBKIM_WIDGET=<pfad> gegen eine andere Fassung.

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lies = (p) => readFileSync(resolve(root, p), "utf8");
let pass = 0, fail = 0;
const ok = (name, cond, extra) => {
  if (cond) { pass++; console.log("  ✓ " + name); }
  else { fail++; console.log("  ✗ " + name + (extra !== undefined ? "  →  " + extra : "")); }
};
const still = { info() {}, warn() {}, log() {} };
const KLARTEXT = /zenobia|quellwasser/i;

function welt({ namen, aus } = {}) {
  const w = {};
  w.window = w;
  for (const f of ["src/modules/25_pseudonym.js", "src/modules/04_match.js"]) {
    new Function("window", "globalThis", "console", lies(f))(w, w, still);
  }
  if (namen) w.SAGE_KI_MASKE_NAMEN = namen;
  if (aus) w.SAGE_KI_RICHTER_AUS = true;
  return w;
}

// ---- Pinnwand: judgeView samt Sperre, aus der Seite gelesen ----
const html = lies(process.env.SBKIM_PINNWAND || "pinnwand/index.html");
const stueck = (von, bis) => {
  const i = html.indexOf(von); if (i < 0) return "";
  return html.slice(i, html.indexOf(bis, i));
};
async function pinnwand(opt, provider = "claude") {
  const w = welt(opt);
  const gesendet = [];
  const sperr = stueck("function richterSperre(", "// Schalter ausgrauen");
  const view = stueck("async function judgeView(", "// UI-Verdrahtung.");
  const prompt = stueck("function buildJudgePrompt(", "// ==== RICHTER-PRÜFUNG-ANFANG");
  const el = () => ({ style: {}, setAttribute() {}, textContent: "", className: "" });
  const antwort = { ev: { content: "Frag Zenobia Quellwasser" }, judgeBadge: el(), grund: el(), li: el() };
  const fn = new Function("window", "$", "CLOUD_PROVIDERS", "getVerdicts", "richterAuswahl", "RICHTER_AUSGESCHLOSSEN",
    sperr + prompt + view + "\nreturn judgeView;")(
    w, () => ({ value: provider }), ["claude", "gemini", "openrouter"],
    async (p) => { gesendet.push(p); return [{ i: 0, score: 0.9, grund: "nennt ⟦NAME-1⟧" }]; },
    () => ({ frageGesperrt: false, senden: [0], ausgeschlossen: [] }), "");
  let fehler = null;
  try { await fn({ qEv: { content: "Wer kennt Zenobia Quellwasser?" }, answers: [antwort], answersUl: { appendChild() {} } }); }
  catch (e) { fehler = e.message; }
  return { gesendet, fehler, grund: antwort.grund.textContent };
}

for (const anbieter of ["claude", "gemini", "openrouter"]) {
  const r = await pinnwand({ namen: ["Zenobia Quellwasser"] }, anbieter);
  ok(`Pinnwand ${anbieter}: mit Maske kein Name in der Anfrage`, r.gesendet.length === 1 && !KLARTEXT.test(r.gesendet[0]), r.fehler || r.gesendet[0]);
  const s = await pinnwand({}, anbieter);
  ok(`Pinnwand ${anbieter}: ohne Namensliste geht nichts hinaus`, s.gesendet.length === 0 && /gesperrt/.test(s.fehler || ""), s.gesendet.length);
}
ok("Pinnwand: Begründung wird lokal zurückgesetzt", /Zenobia|Quellwasser/.test((await pinnwand({ namen: ["Zenobia Quellwasser"] })).grund));
ok("Pinnwand: SAGE_KI_RICHTER_AUS sperrt", (await pinnwand({ namen: ["Zenobia Quellwasser"], aus: true })).gesendet.length === 0);

// ---- Modul 22: die automatische Web-Suche ----
async function widget(opt) {
  const w = welt(opt);
  const anfragen = [];
  w.fetch = async (url, init) => { anfragen.push(init.body); return { ok: false, status: 500 }; };
  const src = lies(process.env.SBKIM_WIDGET || "src/modules/22_such_widget.js");
  const i = src.indexOf("function autoSearch(");
  const fn = new Function("global", "optApiKey", "aiAutoSupported", "setHint", "aiContextEl", "buildAiPrompt",
    "buildClaudeRequest", "showProgress", "hideProgress", "finishProgress",
    src.slice(i, src.indexOf("function handleAutoClick(", i)) + "\nreturn autoSearch;")(
    w, "test", () => true, () => {}, { value: "für Zenobia Quellwasser" }, (q, c) => q + "\n" + c,
    (p) => ({ url: "x", headers: {}, body: p }), () => {}, () => {}, () => {});
  await fn("Adresse von Zenobia Quellwasser");
  return anfragen;
}
let a = await widget({ namen: ["Zenobia Quellwasser"] });
ok("Web-Suche: mit Maske kein Name in der Anfrage", a.length === 1 && !KLARTEXT.test(a[0]), a[0]);
ok("Web-Suche: ohne Namensliste geht nichts hinaus", (await widget({})).length === 0);
ok("Web-Suche: SAGE_KI_RICHTER_AUS sperrt", (await widget({ namen: ["Zenobia Quellwasser"], aus: true })).length === 0);

console.log(`\nSumme: ${pass} grün, ${fail} rot`);
if (fail) process.exit(1);
