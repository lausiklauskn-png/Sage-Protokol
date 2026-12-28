// Modul 03: init({ nurVomGeraet: true }) lädt nur vom Gerät und fragt nichts an.
// Gestelltes transformers.js, fetch und Cache-API.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = "https://family-projekt.de/models/";
const MODEL = "Xenova/multilingual-e5-small";
const FILES = ["config.json", "tokenizer.json", "tokenizer_config.json", "onnx/model_quantized.onnx"];
const EIGEN = FILES.map((f) => ROOT + MODEL + "/" + f);
const HF = FILES.map((f) => "https://huggingface.co/" + MODEL + "/resolve/main/" + f);

let pass = 0, fail = 0;
function ok(cond, label, got) {
  if (cond) { pass++; console.log("  ✓ " + label); }
  else { fail++; console.log("  ✗ ROT: " + label + "  | got: " + got); }
}

const FAKE = `
export const env={};
export async function pipeline(){
  const fx=globalThis.__fx;
  const c={local:env.allowLocalModels,remote:env.allowRemoteModels,path:env.localModelPath,cache:env.useBrowserCache};
  fx.calls.push(c);
  if(fx.fail(c)) throw new Error("Can't create a session");
  return async (t)=>({data:new Float32Array(t.length*384).fill(1/Math.sqrt(384))});
}`;
const FAKE_URL = "data:text/javascript," + encodeURIComponent(FAKE);
const fakeMod = await import(FAKE_URL);

let store, fetches;
function setup(urls, failFn = () => false) {
  for (const k of Object.keys(fakeMod.env)) delete fakeMod.env[k];
  globalThis.__fx = { calls: [], fail: failFn };
  store = new Set(urls);
  globalThis.caches = { open: async () => ({
    keys: async () => [...store].map((url) => ({ url })),
    delete: async (k) => store.delete(k.url),
  }) };
  fetches = [];
  globalThis.fetch = async (u) => {
    fetches.push(String(u));
    return { ok: true, headers: { get: () => "application/json" }, text: async () => "{}" };
  };
  let src = readFileSync(resolve(repoRoot, "src/modules/03_embedding.js"), "utf8");
  src = src.replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE_URL));
  delete globalThis.SbkimEmbedding;
  new Function("window", "console", src)(globalThis, { info() {}, warn() {}, log() {} });
  return globalThis.SbkimEmbedding;
}
const versuch = (p) => p.then(() => null, (e) => e);
const nur = { nurVomGeraet: true };

globalThis.window = globalThis;
globalThis.location = { href: "https://example.github.io/app/" };
globalThis.SBKIM_MODEL_ROOT = ROOT;
delete globalThis.Worker;

let E = setup([]);
let e = await versuch(E.init(nur));
ok(e && e.code === "modell_nicht_auf_dem_geraet", "leeres Gerät → modell_nicht_auf_dem_geraet", e && e.code);
ok(fetches.length === 0 && __fx.calls.length === 0, "leeres Gerät: keine Anfrage, kein Ladeversuch", JSON.stringify([fetches, __fx.calls]));
e = await versuch(E.embedQuery("x"));
ok(e && fetches.length === 0 && __fx.calls.length === 0, "auch ein späteres embedQuery lädt nichts", JSON.stringify([e && e.message, fetches]));
e = await versuch(E.reload());
ok(e && e.code === "modell_nicht_auf_dem_geraet" && fetches.length === 0, "reload() lädt auch nicht herunter", JSON.stringify([e && e.code, fetches]));

E = setup(HF.slice(1));
e = await versuch(E.init(nur));
ok(e && e.code === "modell_nicht_auf_dem_geraet" && __fx.calls.length === 0, "unvollständige Kopie zählt nicht", e && e.code);

E = setup(HF);
e = await versuch(E.init(nur));
ok(e === null && E.getModelSource() === "remote" && fetches.length === 0, "HuggingFace-Kopie lädt ohne Anfrage", JSON.stringify([e && e.message, fetches]));
ok(__fx.calls[0] && __fx.calls[0].path === "/models/__nur-vom-geraet__/" && __fx.calls[0].cache === true, "keine andere Kopie geht vor, Speicher an", JSON.stringify(__fx.calls[0]));

E = setup(EIGEN);
e = await versuch(E.init(nur));
ok(e === null && E.getModelSource() === "local" && E.getModelRoot() === ROOT && fetches.length === 0, "eigene Kopie lädt ohne Anfrage", JSON.stringify([e && e.message, fetches]));
ok(__fx.calls[0] && __fx.calls[0].remote === false, "eigene Kopie: Ferne gesperrt", JSON.stringify(__fx.calls[0]));

E = setup([...EIGEN, ...HF], (c) => c.local === true);
e = await versuch(E.init(nur));
ok(e === null && E.getModelSource() === "remote" && __fx.calls.length === 2, "eigene Kopie startet nicht → zweite Kopie vom Gerät", JSON.stringify([e && e.message, __fx.calls]));
ok(fetches.length === 0 && store.size === 8, "dabei keine Anfrage, nichts gelöscht", store.size);

E = setup(EIGEN, () => true);
e = await versuch(E.init(nur));
ok(e && e.name === "ModelLoadError" && __fx.calls.length === 1 && fetches.length === 0 && store.size === 4, "einzige Kopie startet nicht → Fehler, kein Ausweichen", JSON.stringify([e && e.name, __fx.calls.length, fetches, store.size]));

E = setup(HF);
let lose, danach = 0;
const echt = globalThis.fetch;
globalThis.fetch = () => new Promise((r) => { lose = r; });
const erstes = versuch(E.init());
await new Promise((r) => setTimeout(r, 10));
globalThis.fetch = async (u) => { danach++; return echt(u); };
const zweites = versuch(E.init(nur));
lose({ ok: false });
e = await zweites;
const e1 = await erstes;
ok(danach === 0, "nach dem Umschalten geht keine weitere Anfrage hinaus", danach);
ok(e === null && e1 === null && E.getModelSource() === "remote" && __fx.calls.length === 1, "ein laufendes Laden wird verworfen, der erste Aufrufer folgt", JSON.stringify([e && e.message, e1 && e1.message, __fx.calls]));

E = setup([]);
await versuch(E.init(nur));
e = await versuch(E.init({ nurVomGeraet: false }));
ok(e === null && fetches.length > 0, "nurVomGeraet:false hebt die Sperre auf", e && e.message);

// Worker: bekommt dieselben Angaben mit.
const posted = [];
globalThis.Blob = class {};
URL.createObjectURL = () => "blob:x";
globalThis.Worker = class {
  postMessage(m) { posted.push(m); queueMicrotask(() => this.onmessage({ data: { type: "ready", id: m.id } })); }
  terminate() {}
};
E = setup(HF);
await versuch(E.init(nur));
ok(posted[0] && posted[0].cfg.defaultRoot === "/models/__nur-vom-geraet__/" && posted[0].cfg.skipCache === false && posted[0].cfg.source === "remote", "Worker: gleiche Angaben", JSON.stringify(posted[0] && posted[0].cfg));

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
