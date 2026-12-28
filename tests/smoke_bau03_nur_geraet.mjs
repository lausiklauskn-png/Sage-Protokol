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
let nr = 0;
function setup(urls, failFn = () => false, vorweg = "") {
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
  src = src.replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(vorweg ? "data:text/javascript," + encodeURIComponent(vorweg + FAKE + "//" + ++nr) : FAKE_URL));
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
fetches = [];
e = await versuch(E.reload());
ok(e === null && fetches.length > 0, "nurVomGeraet:false gilt auch danach noch", e && e.message);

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

const frist = (p) => Promise.race([p, new Promise((r) => setTimeout(() => r("hängt"), 2000))]);
const code = (x) => (x && x.code) || x;
const antwort = (ok_, typ, koerper) => async (u) => { fetches.push(String(u)); return { ok: ok_, headers: { get: () => typ }, text: async () => koerper }; };

// In der App-Hülle zählt nur, was wirklich mitgeliefert ist.
delete globalThis.Worker;
globalThis.location = { href: "https://localhost/" };
delete globalThis.SBKIM_MODEL_ROOT;
for (const [was, f] of [["404", antwort(false, "text/plain", "")], ["index.html", antwort(true, "text/html", "<!doctype html>")]]) {
  E = setup([]);
  globalThis.fetch = f;
  e = await versuch(E.init(nur));
  ok(e && e.code === "modell_nicht_auf_dem_geraet" && __fx.calls.length === 0, "Hülle ohne Modell (" + was + ") → Code, kein Ladeversuch", JSON.stringify([code(e), __fx.calls.length]));
}
E = setup([]);
e = await versuch(E.init(nur));
ok(e === null && E.getModelSource() === "local" && __fx.calls.length === 1, "Hülle mit Modell lädt", JSON.stringify([e && e.message, __fx.calls]));
globalThis.location = { href: "https://example.github.io/app/" };
globalThis.SBKIM_MODEL_ROOT = ROOT;

// Die Bibliothek lädt noch, dann kommt nurVomGeraet.
let frei;
globalThis.__lib = new Promise((r) => { frei = r; });
E = setup([], () => false, "await globalThis.__lib;");
globalThis.fetch = antwort(false, "text/plain", "");
const a1 = versuch(E.init());
await new Promise((r) => setTimeout(r, 20));
const a2 = versuch(E.init(nur));
frei();
const [r1, r2] = await Promise.all([frist(a1), frist(a2)]);
await new Promise((r) => setTimeout(r, 20));
ok(__fx.calls.length === 0, "verworfenes Laden holt nach der Bibliothek nichts mehr", JSON.stringify(__fx.calls));
ok(r1 !== "hängt" && code(r2) === "modell_nicht_auf_dem_geraet", "beide Aufrufe enden, der neue mit dem Code", JSON.stringify([code(r1), code(r2)]));

// Gestellter Worker.
let antworten;
globalThis.Worker = class {
  postMessage(m) { queueMicrotask(() => antworten(this, m)); }
  terminate() {}
};
const bereit = (w, m) => w.onmessage({ data: { type: "ready", id: m.id } });
let ladungen = 0;
antworten = (w, m) => { if (++ladungen > 1) bereit(w, m); };
E = setup(HF);
const b1 = versuch(E.init());
await new Promise((r) => setTimeout(r, 20));
const b2 = versuch(E.init(nur));
const [s1, s2] = await Promise.all([frist(b1), frist(b2)]);
ok(s1 === null && s2 === null, "Worker lädt, dann nurVomGeraet: nichts hängt", JSON.stringify([code(s1), code(s2)]));

antworten = bereit;
E = setup([]);
const c1 = versuch(E.init(nur));
const c2 = versuch(E.init({ nurVomGeraet: false }));
const [t1, t2] = await Promise.all([frist(c1), frist(c2)]);
ok(code(t1) === "modell_nicht_auf_dem_geraet" && t2 === null, "nurVomGeraet:false bekommt nicht den alten Fehler", JSON.stringify([code(t1), code(t2)]));

antworten = (w, m) => m.type === "init" ? bereit(w, m) : w.onmessage({ data: { type: "error", id: m.id, error: "Rechenfehler" } });
E = setup(HF);
await versuch(E.init(nur));
store.clear();
const v = await frist(versuch(E.embedQuery("x")));
ok(v && v !== "hängt" && __fx.calls.length === 0 && fetches.length === 0, "Rechenfehler, Kopie weg: Haupt-Faden lädt nichts", JSON.stringify([v && v.message, __fx.calls, fetches]));

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
