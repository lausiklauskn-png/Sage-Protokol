// Modul 03: ein bestätigtes Laden wird von „nur vom Gerät“ nie verworfen, und
// ladeMitJa() fragt auch dann, wenn „nur vom Gerät“ eingestellt ist.
// Gestellte Bibliothek; das Laden wartet, bis die Probe es freigibt.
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
  const f=globalThis.__f; f.ladungen.push(env.allowRemoteModels?"download":"lokal");
  await f.tor; if(f.kaputt) throw new Error("Netz weg");
  for(const u of f.ablegen) f.store.add(u);
  return async(t)=>{ if(f.stumm) await new Promise(()=>{}); return {data:new Float32Array(t.length*384).fill(1/Math.sqrt(384))}; };
}`;
const FAKE_URL = "data:text/javascript," + encodeURIComponent(FAKE);
const HF = ["config.json", "tokenizer.json", "tokenizer_config.json", "onnx/model_quantized.onnx"]
  .map((f) => "https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/" + f);
globalThis.window = globalThis;
globalThis.location = { href: "https://example.github.io/app/" };
delete globalThis.Worker;

let f, fragen, antwort;
function setup({ zu = true, urls = [], ja = true } = {}) {
  let auf;
  f = globalThis.__f = { ladungen: [], store: new Set(urls), ablegen: HF, kaputt: false, stumm: false };
  f.tor = zu ? new Promise((r) => { auf = r; }) : Promise.resolve();
  f.auf = () => auf && auf();
  fragen = []; antwort = ja;
  globalThis.confirm = (t) => { fragen.push(t); return antwort; };
  globalThis.caches = { open: async () => ({ keys: async () => [...f.store].map((url) => ({ url })), delete: async (k) => f.store.delete(k.url) }) };
  globalThis.fetch = async () => ({ ok: false, headers: { get: () => "" }, text: async () => "" });
  const src = readFileSync(resolve(root, "src/modules/03_embedding.js"), "utf8")
    .replace('"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2"', JSON.stringify(FAKE_URL));
  delete globalThis.SbkimEmbedding;
  new Function("window", "console", src)(globalThis, { info() {}, warn() {}, log() {} });
  return globalThis.SbkimEmbedding;
}
const NUR = { nurVomGeraet: true };
const v = (p) => Promise.race([p.then((x) => ({ x }), (e) => ({ e })), new Promise((r) => setTimeout(() => r({ e: { code: "hängt" } }), 3000))]);
const c = (r) => (r.e ? r.e.code || r.e.message : r.x === undefined ? "ok" : r.x instanceof Float32Array ? "vektor" : r.x);
const bis = async (fn) => { for (let i = 0; i < 200 && !fn(); i++) await new Promise((r) => setTimeout(r, 5)); };
const kurz = () => new Promise((r) => setTimeout(r, 30));

// 1 Ja gesagt, es lädt; dann stellt etwas anderes „nur vom Gerät“ ein.
for (const [was, start] of [["ladeMitJa()", (E) => E.ladeMitJa()], ["init({nurVomGeraet:false})", (E) => E.init({ nurVomGeraet: false })], ["reload()", (E) => E.reload()]]) {
  const E = setup();
  const a = v(start(E));
  await bis(() => f.ladungen.length);
  const b = v(E.init(NUR)), g = v(E.ladeVomGeraet()), q = v(E.embedQuery("Frage"));
  await kurz(); f.auf();
  const r = (await Promise.all([a, b, g, q])).map(c);
  ok(["ok", true].includes(r[0]) && r[1] === "ok" && r[2] === true && r[3] === "vektor" && f.ladungen.length === 1,
    "1 " + was + ": das Laden läuft weiter, alle warten mit", JSON.stringify([r, f.ladungen]));
}
// 2 Danach gilt „nur vom Gerät“ wieder.
{
  const E = setup({ zu: false });
  await v(E.init(NUR));
  await v(E.ladeMitJa());
  f.store.clear(); f.ladungen.length = 0;
  const r = c(await v(E.reload()));
  ok(r === "modell_nicht_auf_dem_geraet" && f.ladungen.length === 0, "2 das Ja gilt für dieses Laden, danach gilt die Sperre wieder", JSON.stringify([r, f.ladungen]));
}
// 3 Sperre eingestellt, Gerät leer: der Knopf fragt trotzdem.
{
  let E = setup({ zu: false, ja: false });
  await v(E.init(NUR));
  const nein = c(await v(E.ladeMitJa()));
  ok(nein === false && fragen.length === 1 && /135 MB/.test(fragen[0]) && f.ladungen.length === 0, "3a nach „nur vom Gerät“ wird gefragt; Nein lädt nichts", JSON.stringify([nein, fragen.length, f.ladungen]));
  antwort = true;
  const ja = c(await v(E.ladeMitJa())), q = c(await v(E.embedQuery("Frage")));
  ok(ja === true && q === "vektor" && f.ladungen.join() === "download", "3b Ja lädt, danach wird gerechnet", JSON.stringify([ja, q, f.ladungen]));
}
// 4 Das bestätigte Laden scheitert.
{
  const E = setup();
  const a = v(E.ladeMitJa());
  await bis(() => f.ladungen.length);
  const b = v(E.init(NUR));
  await kurz(); f.kaputt = true; f.auf();
  const r = [c(await a), c(await b)];
  ok(/Netz weg/.test(r[0]) && r[1] === "modell_nicht_auf_dem_geraet", "4a scheitert es, bekommt „nur vom Gerät“ seinen Code", JSON.stringify(r));
  f.ladungen.length = 0;
  const q = c(await v(E.embedQuery("Frage"))), i = c(await v(E.init()));
  ok(q === "modell_nicht_auf_dem_geraet" && i === q && f.ladungen.length === 0, "4b danach lädt nichts von selbst", JSON.stringify([q, i, f.ladungen]));
}
// 5 reload() während eines bestätigten Ladens unter der Sperre: das Ja gilt weiter.
{
  const E = setup();
  await v(E.init(NUR));
  const a = v(E.ladeMitJa());
  await bis(() => f.ladungen.length);
  const b = v(E.reload());
  await kurz(); f.auf();
  const r = [c(await a), c(await b)];
  ok(r[0] === true && r[1] === "ok", "5 reload() mittendrin: das Ja gilt für den neuen Lauf", JSON.stringify(r));
}
// 6 Nach einem Ausfall ist die Kopie weg: das Ja lädt neu.
{
  const E = setup({ zu: false });
  await v(E.init({ timeoutMs: 20, minTimeoutMs: 20, pingMs: 20 }));
  f.stumm = true;
  const aus = c(await v(E.embedQuery("Frage")));
  f.stumm = false; f.store.clear(); f.ladungen.length = 0;
  const ja = c(await v(E.ladeMitJa()));
  ok(aus === "zeitueberschreitung" && ja === true && fragen.length === 1 && f.ladungen.length === 1, "6 nach einem Ausfall gilt das Ja auch", JSON.stringify([aus, ja, fragen.length, f.ladungen]));
}
// 7 Ohne Ja bleibt es wie vorher: ein unbestätigtes Laden wird verworfen.
{
  const E = setup();
  const a = v(E.init());
  await bis(() => f.ladungen.length);
  const b = v(E.init(NUR));
  await kurz(); f.auf();
  const r = [c(await a), c(await b)];
  ok(r[1] === "modell_nicht_auf_dem_geraet" && f.ladungen.length === 1, "7 ein Laden ohne Ja wird weiter verworfen", JSON.stringify([r, f.ladungen]));
}
// 8 Eine Prüfung auf dem Gerät läuft, dann kommt das Ja: erst die Kopie, dann das Netz.
{
  const E = setup({ zu: false, urls: HF });
  const r = (await Promise.all([v(E.ladeVomGeraet()), v(E.init({ nurVomGeraet: false }))])).map(c);
  ok(r[0] === true && r[1] === "ok" && f.ladungen.length === 1, "8 liegt die Kopie da, wird nicht doppelt geladen", JSON.stringify([r, f.ladungen]));
}

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
