// Kein Modul lädt das Sprachmodell ohne Ja: bei leerem Gerät wird jeder Abruf mitgeschnitten.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
function ok(cond, label, got) {
  if (cond) { pass++; console.log("  ✓ " + label); }
  else { fail++; console.log("  ✗ ROT: " + label + "  | got: " + got); }
}
const FAKE = `
export const env={};
export async function pipeline(){
  globalThis.__abrufe.push(env.allowRemoteModels ? "download" : "lokal");
  return async (t)=>({data:new Float32Array(t.length*384).fill(1/Math.sqrt(384))});
}`;
const FAKE_URL = "data:text/javascript," + encodeURIComponent(FAKE);
globalThis.window = globalThis;
globalThis.location = { href: "https://example.github.io/app/" };
delete globalThis.Worker;

let fragen = [], antwort = false;
function setup(urls = []) {
  globalThis.__abrufe = [];
  fragen = [];
  const store = new Set(urls);
  globalThis.caches = { open: async () => ({ keys: async () => [...store].map((url) => ({ url })), delete: async () => true }) };
  globalThis.fetch = async (u) => { __abrufe.push(String(u)); return { ok: false, headers: { get: () => "" }, text: async () => "" }; };
  globalThis.confirm = (t) => { fragen.push(t); return antwort; };
  for (const [name, file] of [["SbkimEmbedding", "03_embedding"], ["SbkimMatch", "04_match"]]) {
    let src = readFileSync(resolve(root, "src/modules/" + file + ".js"), "utf8")
      .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE_URL));
    delete globalThis[name];
    new Function("window", "console", src)(globalThis, { info() {}, warn() {}, log() {}, error() {} });
  }
  return globalThis.SbkimEmbedding;
}
const versuch = (p) => p.then((v) => v, (e) => e);
const korpus = [{ label: "a", text: "a", anchorId: "a", passageVec: new Float32Array(384).fill(1 / Math.sqrt(384)) }];

let E = setup();
ok((await E.ladeVomGeraet()) === false && __abrufe.length === 0, "leeres Gerät: ladeVomGeraet false, kein Abruf", JSON.stringify(__abrufe));
let providerLief = false;
SbkimMatch.setLocalCorpus(async () => { providerLief = true; return korpus; });
let e = await versuch(SbkimMatch.queryLocal("Frage", 3));
ok(e && e.code === "modell_nicht_auf_dem_geraet" && __abrufe.length === 0 && !providerLief, "queryLocal (auch eingehende Fragen) lädt nichts", JSON.stringify([e && e.message, __abrufe, providerLief]));

antwort = false;
ok((await E.ladeMitJa()) === false && __abrufe.length === 0, "Nein: kein Abruf", JSON.stringify(__abrufe));
ok(fragen.length === 1 && /135 MB/.test(fragen[0]), "die Frage nennt die Größe", JSON.stringify(fragen));
delete globalThis.confirm;
ok((await E.ladeMitJa()) === false && __abrufe.length === 0, "ohne Möglichkeit zu fragen: nichts", JSON.stringify(__abrufe));

E = setup();
antwort = true;
ok((await versuch(E.ladeMitJa())) === true && __abrufe.includes("download") && fragen.length === 1, "Ja: wird geladen", JSON.stringify([__abrufe, fragen.length]));
ok((await versuch(E.ladeMitJa())) === true && fragen.length === 1, "danach keine zweite Frage", fragen.length);

E = setup();
await E.ladeVomGeraet();
e = await versuch(E.init());
ok(__abrufe.includes("download"), "ladeVomGeraet sperrt ein späteres init() nicht", JSON.stringify([e && e.message, __abrufe]));

E = setup();
const [a, b] = [versuch(E.ladeVomGeraet()), versuch(E.init())];
const [ra, rb] = await Promise.all([a, b]);
ok(ra === false && rb === undefined && __abrufe.includes("download"), "init() während der Geräte-Prüfung lädt trotzdem", JSON.stringify([ra, rb && rb.message, __abrufe]));

const HF = ["config.json", "tokenizer.json", "tokenizer_config.json", "onnx/model_quantized.onnx"]
  .map((f) => "https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/" + f);
E = setup(HF);
SbkimMatch.setLocalCorpus(korpus);
e = await versuch(SbkimMatch.queryLocal("Frage", 3));
ok(Array.isArray(e) && __abrufe.length === 1 && fragen.length === 0, "Kopie da: queryLocal rechnet ohne Abruf und ohne Frage", JSON.stringify([e && e.message, __abrufe]));

// Zwei Knöpfe zugleich: eine Frage, nach dem Ja wird wirklich geladen.
E = setup();
antwort = true;
const [j1, j2] = await Promise.all([versuch(E.ladeMitJa()), versuch(E.ladeMitJa())]);
ok(j1 === true && j2 === true && fragen.length === 1 && __abrufe.includes("download"), "zwei Aufrufe: eine Frage, dann wird geladen", JSON.stringify([j1 && j1.message || j1, j2 && j2.message || j2, fragen.length, __abrufe]));

for (const name of ["queryLocalMulti", "queryLocalJudged"]) {
  E = setup();
  let lief = false;
  SbkimMatch.setLocalCorpus(async () => { lief = true; return korpus; });
  e = await versuch(SbkimMatch[name](name === "queryLocalMulti" ? ["a", "b"] : "a", 3));
  ok(e && e.code === "modell_nicht_auf_dem_geraet" && !lief && __abrufe.length === 0, name + ": klarer Fehler, kein Korpus, kein Abruf", JSON.stringify([e && (e.message || e), lief, __abrufe]));
}

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
