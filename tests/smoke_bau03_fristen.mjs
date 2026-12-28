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
  "export const env={};export async function pipeline(){globalThis.__rufe=(globalThis.__rufe||0)+1;if(globalThis.__laden)await globalThis.__laden(env);const f=async function(t){if(globalThis.__haengt)return new Promise(function(){});return {data:new Float32Array(t.length*384).fill(1)};};f.dispose=function(){if(globalThis.__frei)globalThis.__frei();};return f;}");

// Welche Rolle der nächste gebaute Worker spielt, steht in rollen[].
let rollen = [], gebaut = [];
class FalscherWorker {
  constructor() { this.rolle = rollen.shift() || "gut"; this.terminated = false; this.pings = 0; gebaut.push(this); }
  send(d, ms = 0) { setTimeout(() => { if (!this.terminated && this.onmessage) this.onmessage({ data: d }); }, ms); }
  postMessage(m) {
    if (m.type === "init") return this.rolle === "laedt" ? undefined : this.send({ type: "ready", id: m.id });
    if (this.rolle === "rechnet") { // rechnet synchron: Aufträge und Pings der Reihe nach
      const frei = Math.max(Date.now(), this.frei || 0);
      if (m.type === "ping") { this.pings++; return this.send({ type: "pong", id: m.id }, frei - Date.now()); }
      this.frei = frei + m.texts.length * 8;
      return this.send({ type: "result", id: m.id, data: new Float32Array(m.texts.length * 384).fill(1), count: m.texts.length }, this.frei - Date.now());
    }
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

// ── Prüfbefunde der unabhängigen Durchsicht ─────────────────────────────────
E = await frisch(["rechnet"], true, 20);
await E.init({ timeoutMs: 20 });
const zugleich = await Promise.all([ausgang(E.embedPassageBatch(Array(16).fill("t"))), ausgang(E.embedQuery("x"))]);
ok(zugleich.every((x) => x.v) && !gebaut[0].terminated, "14 Stapel und Suche zugleich: kein falsches „tot“", zugleich.map(code).join());

const SERVER = "/models/";
let cfgAntworten = Infinity, geloescht = 0, hfRufe = 0;
const lokal = () => {
  globalThis.fetch = async (u) => {
    if (String(u).startsWith(SERVER) && cfgAntworten-- > 0) return { ok: true, headers: { get: () => "application/json" }, text: async () => '{"model_type":"bert"}' };
    throw new Error("kein Netz");
  };
};
globalThis.location = { href: "https://beispiel.test/app/" };
globalThis.caches = { open: async () => ({ keys: async () => aufDemGeraet.map((url) => ({ url })), delete: async () => { geloescht++; return true; } }) };
const SERVER_DATEI = "https://beispiel.test/models/Xenova/multilingual-e5-small/onnx/model_quantized.onnx";

async function nachAusfall() {
  lokal(); cfgAntworten = Infinity; aufDemGeraet = [SERVER_DATEI];
  const M = await frisch([], false);
  globalThis.__haengt = true; await ausgang(M.embedQuery("x")); globalThis.__haengt = false;
  return M;
}
E = await nachAusfall();
globalThis.__laden = async (env) => { if (env.allowRemoteModels) hfRufe++; else throw new Error("Modell vom Gerät nicht startbar"); };
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "modell_nicht_auf_dem_geraet" && hfRufe === 0, "15a nach Ausfall kein Ausweichen auf HuggingFace", code(a) + " hf " + hfRufe);
globalThis.__laden = null;

E = await nachAusfall();
cfgAntworten = 1;
globalThis.__laden = async (env) => { if (env.allowRemoteModels) hfRufe++; };
a = await ausgang(E.embedQuery("x"));
ok(a.v && hfRufe === 0 && E.getModelSource() === "local", "15b Netz weg zwischen den Proben: Quelle bleibt", code(a) + " " + E.getModelSource());
globalThis.__laden = null;

for (const mitWorker of [false, true]) {
  lokal(); cfgAntworten = Infinity; geloescht = 0; hfRufe = 0; globalThis.__rufe = 0;
  let fertig;
  globalThis.__laden = (env) => { if (env.allowRemoteModels) hfRufe++; return new Promise((r) => { fertig = r; }); };
  rollen = ["laedt"]; gebaut = [];
  globalThis.Worker = mitWorker ? FalscherWorker : undefined;
  delete globalThis.SbkimEmbedding;
  const src = readFileSync(resolve(wurzel, "src/modules/03_embedding.js"), "utf8")
    .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE));
  new Function("window", "globalThis", "console", src)(globalThis, globalThis, console);
  const M = globalThis.SbkimEmbedding;
  const erst = await ausgang(M.init({ loadTimeoutMs: 60, minTimeoutMs: 40, timeoutMs: 40 }));
  const wo = mitWorker ? "Worker" : "Haupt-Faden";
  ok(code(erst) === "zeitueberschreitung" && geloescht === 0 && hfRufe === 0, "16a Ladefrist (" + wo + "): nichts gelöscht, Quelle bleibt", code(erst) + " " + geloescht + " " + hfRufe);
  if (!mitWorker) {
    const zweiter = ausgang(M.embedQuery("x"));
    await warte(10); fertig();
    a = await zweiter;
    ok(a.v && globalThis.__rufe === 1, "16b ein laufendes Laden wird nicht verdoppelt", code(a) + " Rufe " + globalThis.__rufe);
  }
  globalThis.__laden = null;
}

globalThis.fetch = () => new Promise(() => {});
rollen = ["gut"]; globalThis.Worker = FalscherWorker; delete globalThis.SbkimEmbedding;
new Function("window", "globalThis", "console", readFileSync(resolve(wurzel, "src/modules/03_embedding.js"), "utf8")
  .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE)))(globalThis, globalThis, console);
a = await ausgang(globalThis.SbkimEmbedding.init({ probeTimeoutMs: 40 }));
ok(!a.offen && !a.e && globalThis.SbkimEmbedding.getModelSource() === "remote", "17 hält der Server die Anfrage: ausweichen statt offen oder gescheitert", code(a));
globalThis.fetch = async () => { throw new Error("kein Netz im Test"); };
aufDemGeraet = [HF];

E = await frisch(["stumm", "stumm", "gut"]);
await ausgang(E.embedQuery("x")); await ausgang(E.embedQuery("x"));
await ausgang(E.init());
a = await ausgang(E.embedQuery("x"));
ok(a.v, "18 ein ausdrückliches init() hebt die Sperre auf", code(a));

lokal(); cfgAntworten = Infinity;
rollen = ["laedt", "gut"]; gebaut = []; globalThis.Worker = FalscherWorker; delete globalThis.SbkimEmbedding;
new Function("window", "globalThis", "console", readFileSync(resolve(wurzel, "src/modules/03_embedding.js"), "utf8")
  .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE)))(globalThis, globalThis, console);
const N = globalThis.SbkimEmbedding;
const alterAufruf = ausgang(N.embedQuery("x"));
await warte(20);
await ausgang(N.reload());
a = await alterAufruf;
const neu = await ausgang(N.embedQuery("y"));
ok(a.v && neu.v && gebaut.length === 2 && !gebaut[1].terminated, "19 reload() während des Ladens: der neue Lauf bleibt heil", code(a) + " " + code(neu) + " " + gebaut.length);
globalThis.fetch = async () => { throw new Error("kein Netz im Test"); };

E = await frisch([], false);
globalThis.__haengt = true;
await Promise.all([ausgang(E.embedQuery("x")), ausgang(E.embedQuery("y"))]);
globalThis.__haengt = false;
a = await ausgang(E.embedQuery("z"));
ok(a.v, "20 ein Hänger mit zwei Aufrufen zählt als EIN Ausfall", code(a));

// ── Vier Grenzen aus der Nachprüfung ────────────────────────────────────────
const EIGEN = "https://eigener.test/models/";
const EIGEN_DATEI = EIGEN + "Xenova/multilingual-e5-small/onnx/model_quantized.onnx";
globalThis.SBKIM_MODEL_ROOT = EIGEN;
let netz = true;
globalThis.fetch = async (u) => {
  if (netz && String(u).startsWith(EIGEN)) return { ok: true, headers: { get: () => "application/json" }, text: async () => '{"model_type":"bert"}' };
  throw new Error("kein Netz");
};
const alles = (root) => ["config.json", "tokenizer.json", "tokenizer_config.json", "onnx/model_quantized.onnx"].map((f) => root + "Xenova/multilingual-e5-small/" + f);
aufDemGeraet = alles(EIGEN);
E = await frisch(["stumm", "gut"]);
await ausgang(E.embedQuery("x"));
netz = false;
a = await ausgang(E.embedQuery("x"));
ok(a.v && E.getModelRoot() === EIGEN, "21 ohne Netz zählt die Kopie vom eigenen Server", code(a) + " " + E.getModelRoot());
globalThis.SBKIM_MODEL_ROOT = undefined;

lokal(); cfgAntworten = Infinity; hfRufe = 0;
globalThis.location = { href: "https://beispiel.test/app/" };
aufDemGeraet = [SERVER_DATEI];
globalThis.__laden = async (env) => { if (!env.allowRemoteModels) throw new Error("Kopie kaputt"); hfRufe++; };
E = await frisch([], false);
globalThis.__haengt = true; await ausgang(E.embedQuery("x")); globalThis.__haengt = false;
const vorher = hfRufe;
globalThis.__laden = async (env) => { if (env.allowRemoteModels) hfRufe++; };
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "modell_nicht_auf_dem_geraet" && hfRufe === vorher, "22 kaputte geteilte Kopie zählt nicht als „da“", code(a) + " hf " + (hfRufe - vorher));
globalThis.__laden = null;

globalThis.location = undefined; aufDemGeraet = [HF];
globalThis.fetch = async () => { throw new Error("kein Netz im Test"); };
E = await frisch(["stumm", "gut"]);
await E.init({ probeTimeoutMs: 40 });
await ausgang(E.embedQuery("x"));
const heil = globalThis.caches;
globalThis.caches = { open: () => new Promise(() => {}) };
a = await ausgang(E.embedQuery("x"));
ok(code(a) === "modell_nicht_auf_dem_geraet", "23 antwortet caches.open nie, bleibt nichts offen", code(a));
globalThis.caches = heil;

// ── Vor jedem Ausweichen: die eigene Kopie ─────────────────────────────────
async function ersterStart(server, kopie, laden) {
  globalThis.SBKIM_MODEL_ROOT = EIGEN; globalThis.location = undefined;
  globalThis.fetch = server === "langsam" ? () => new Promise(() => {}) : async () => { throw new Error("weg"); };
  aufDemGeraet = kopie;
  let netzGeladen = 0;
  globalThis.__laden = async (env) => { if (env.allowRemoteModels) netzGeladen++; else if (laden === "kaputt") throw new Error("Kopie kaputt"); };
  rollen = []; globalThis.Worker = undefined; delete globalThis.SbkimEmbedding;
  new Function("window", "globalThis", "console", readFileSync(resolve(wurzel, "src/modules/03_embedding.js"), "utf8")
    .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE)))(globalThis, globalThis, console);
  const M = globalThis.SbkimEmbedding;
  const r = await ausgang(M.init({ probeTimeoutMs: 40 }));
  globalThis.__laden = null;
  return { r, M, netzGeladen };
}
for (const server of ["langsam", "weg"]) {
  let x = await ersterStart(server, alles(EIGEN), "heil");
  ok(!x.r.e && !x.r.offen && x.netzGeladen === 0 && x.M.getModelRoot() === EIGEN, "24 Server " + server + ", Kopie heil: nichts laden", code(x.r) + " " + x.netzGeladen);
  x = await ersterStart(server, alles(EIGEN), "kaputt");
  ok(!x.r.e && x.netzGeladen === 1, "25 Server " + server + ", Kopie kaputt: zählt nicht", code(x.r) + " " + x.netzGeladen);
  x = await ersterStart(server, alles(EIGEN).slice(1), "heil");
  ok(!x.r.e && x.netzGeladen === 1 && x.M.getModelSource() === "remote", "26 Server " + server + ", Kopie unvollständig: zählt nicht", code(x.r) + " " + x.netzGeladen);
}
globalThis.SBKIM_MODEL_ROOT = undefined; aufDemGeraet = [HF];

console.log(`\n== Ergebnis: ${pass} ok, ${fail} FAIL ==`);
process.exit(fail ? 1 : 0);
