#!/usr/bin/env node
/*
 * Smoke — Modul 03: Fristen und Ausfall des Rechenteils. Falscher Worker und
 * falsches Modell, kurze Fristen, kein Netz.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n + (i !== undefined ? "  → " + i : "")); } };
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const FAKE = "data:text/javascript," + encodeURIComponent(
  "export const env={};export async function pipeline(){const f=async function(t){if(globalThis.__haengt)return new Promise(function(){});return {data:new Float32Array(t.length*384).fill(1)};};f.dispose=function(){if(globalThis.__frei)globalThis.__frei();};return f;}");

// Welche Rolle der nächste gebaute Worker spielt, steht in rollen[].
let rollen = [], gebaut = [];
class FalscherWorker {
  constructor() { this.rolle = rollen.shift() || "gut"; this.terminated = false; this.pings = 0; gebaut.push(this); }
  send(d, ms = 0) { setTimeout(() => { if (!this.terminated && this.onmessage) this.onmessage({ data: d }); }, ms); }
  postMessage(m) {
    if (m.type === "init") return this.send({ type: "ready", id: m.id });
    if (m.type === "ping") { this.pings++; if (this.rolle !== "stumm") this.send({ type: "pong", id: m.id }); return; }
    const antwort = { type: "result", id: m.id, data: new Float32Array(m.texts.length * 384).fill(1), count: m.texts.length };
    if (this.rolle === "gut") this.send(antwort);
    if (this.rolle === "standby") { this.send(antwort, 180); setTimeout(() => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 150), 5); } // Seite steht 150 ms
    if (this.rolle === "schlief") this.send(antwort, 90);      // Antwort erst nach abgelaufener Frist, Ping geht
    if (this.rolle === "langsam") this.send(antwort, 90);      // Stapel: 4 × 40 ms Frist reichen
    if (this.rolle === "stirbt") setTimeout(() => this.onerror && this.onerror(), 5);
    if (this.rolle === "unlesbar") setTimeout(() => this.onmessageerror && this.onmessageerror(), 5);
    // "stumm" und "haengt": keine Antwort
  }
  terminate() { this.terminated = true; }
}

globalThis.window = globalThis;
globalThis.Blob = globalThis.Blob || class {};
URL.createObjectURL = () => "blob:falsch";
globalThis.fetch = async () => { throw new Error("kein Netz im Test"); };
console.info = () => {}; console.warn = () => {};
const HF = "https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/onnx/model_quantized.onnx";
let aufDemGeraet = [HF];
globalThis.caches = { open: async () => ({ keys: async () => aufDemGeraet.map((url) => ({ url })), delete: async () => true }) };

function frisch(neueRollen, mitWorker = true, minMs = 1) {
  rollen = neueRollen.slice(); gebaut = [];
  globalThis.Worker = mitWorker ? FalscherWorker : undefined;
  delete globalThis.SbkimEmbedding;
  const src = readFileSync(resolve(wurzel, "src/modules/03_embedding.js"), "utf8")
    .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE));
  new Function("window", "globalThis", "console", src)(globalThis, globalThis, console);
  const E = globalThis.SbkimEmbedding;
  return E.init({ timeoutMs: 40, minTimeoutMs: minMs, loadTimeoutMs: 200, pingMs: 30 }).then(() => E);
}
// Ergebnis oder Fehler — nie länger als 2 s warten.
const ausgang = (p) => Promise.race([p.then((v) => ({ v }), (e) => ({ e })), warte(2000).then(() => ({ offen: true }))]);
const code = (a) => a.offen ? "OFFEN" : a.e ? a.e.code : "ergebnis";

let E = await frisch(["gut"]);
let a = await ausgang(E.embedQuery("x"));
ok(a.v && a.v.length === 384, "1 gesunder Worker rechnet", code(a));

E = await frisch(["stumm", "gut"]);
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "zeitueberschreitung", "2a stummer Worker: Fehler statt offener Zusage", code(a));
ok(gebaut[0].pings === 1 && gebaut[0].terminated, "2b erst gepingt, dann beendet", gebaut[0].pings + " " + gebaut[0].terminated);
ok(E.isReady() === false, "2c danach nicht „bereit“", E.isReady());
a = await ausgang(E.embedQuery("x"));
ok(a.v && gebaut.length === 2, "2d der nächste Aufruf lädt frisch und rechnet", code(a) + " " + gebaut.length);

E = await frisch(["stirbt", "gut"]);
a = await ausgang(E.embedPassage("x"));
ok(code(a) === "rechenteil_ausgefallen" && E.isReady() === false, "3a gestorbener Worker: Fehler, nicht bereit", code(a));
a = await ausgang(E.embedPassage("x"));
ok(a.v && gebaut.length === 2, "3b danach frisch geladen", code(a));
E = await frisch(["unlesbar"]);
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "rechenteil_ausgefallen", "3c unlesbare Antwort: Fehler", code(a));

E = await frisch(["schlief"]);
a = await ausgang(E.embedQuery("x"));
ok(a.v && !gebaut[0].terminated && gebaut[0].pings >= 1, "4 nach langem Schlaf: Ping, weiterwarten, Ergebnis", code(a));

E = await frisch(["haengt"]);
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "zeitueberschreitung" && gebaut[0].pings === 2, "5 antwortet nur auf Pings: endet trotzdem", code(a) + " " + gebaut[0].pings);

E = await frisch(["langsam"]);
a = await ausgang(E.embedQueryBatch(["a", "b", "c", "d"]));
ok(a.v && a.v.length === 4 && gebaut[0].pings === 0, "6a Stapel: Frist je Text", code(a));
E = await frisch(["stumm"]);
const beide = await Promise.all([ausgang(E.embedPassageBatch(["a", "b"])), ausgang(E.embedQuery("c"))]);
ok(beide.every((x) => code(x) === "zeitueberschreitung"), "6b alle offenen Zusagen bekommen den Fehler", beide.map(code).join());

E = await frisch(["stumm", "stumm", "gut"]);
await ausgang(E.embedQuery("x")); await ausgang(E.embedQuery("x"));
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "rechenteil_ausgefallen" && gebaut.length === 2, "7a zweimal kaputt: sofort abgelehnt, keine Schleife", code(a) + " " + gebaut.length);
await E.reload();
a = await ausgang(E.embedQuery("x"));
ok(a.v && gebaut.length === 3, "7b reload() versucht es neu", code(a));

globalThis.__haengt = false;
E = await frisch([], false);
globalThis.__haengt = true;
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "zeitueberschreitung" && E.isReady() === false, "8 ohne Worker gilt die Frist auch", code(a));
globalThis.__haengt = false;

const info = (await frisch(["gut"])).getModelInfo();
ok(info.id === "Xenova/multilingual-e5-small" && info.dim === 384 && info.revision === null && info.checksum === null && info.runsIn === "worker", "9 Modellkennung, Unbekanntes bleibt null", JSON.stringify(info));

E = await frisch(["standby"], true, 100);
a = await ausgang(E.embedQuery("x"));
ok(a.v && gebaut[0].pings === 0, "10 Standby zählt nicht als Wartezeit", code(a) + " pings " + gebaut[0].pings);

E = await frisch(["langsam"], true, 150);
a = await ausgang(E.embedQuery("x"));
ok(a.v && gebaut[0].pings === 0, "11 Mindestfrist gilt", code(a) + " pings " + gebaut[0].pings);

aufDemGeraet = [];
E = await frisch(["stumm", "gut"]);
await ausgang(E.embedQuery("x"));
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "modell_nicht_auf_dem_geraet" && gebaut.length === 1, "12a ohne Modell auf dem Gerät kein Neuladen", code(a) + " " + gebaut.length);
await ausgang(E.reload());
a = await ausgang(E.embedQuery("x"));
ok(a.v && gebaut.length === 2, "12b nach Rückfrage (reload) wird geladen", code(a));
aufDemGeraet = [HF];

let frei = 0;
globalThis.__frei = () => { frei++; };
E = await frisch([], false);
globalThis.__haengt = true;
await ausgang(E.embedQuery("x"));
globalThis.__haengt = false;
ok(frei === 1, "13 das alte Modell im Haupt-Faden wird freigegeben", frei);

console.log(`\n== Ergebnis: ${pass} ok, ${fail} FAIL ==`);
process.exit(fail ? 1 : 0);
