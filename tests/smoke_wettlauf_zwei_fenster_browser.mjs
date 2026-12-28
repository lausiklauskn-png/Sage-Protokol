// Zwei echte Browser-Fenster öffnen dieselbe Ablage gleichzeitig (Modul 01 und 02).
// RUNDEN=<n> für mehr Durchläufe.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let chromium;
try { ({ chromium } = createRequire(import.meta.url)("playwright")); }
catch { console.log("nicht lauffähig: Cannot find package 'playwright'"); process.exit(2); }
const RUNDEN = Number(process.env.RUNDEN || 10);
const dienst = createServer((q, a) => {
  const m = /^\/(01_storage|02_spore)\.js$/.exec(q.url);
  a.writeHead(200, { "content-type": m ? "text/javascript" : "text/html" });
  a.end(m ? readFileSync(resolve(wurzel, "src/modules", m[1] + ".js")) : "<!doctype html><title>Probe</title>");
}).listen(0);
const basis = "http://127.0.0.1:" + dienst.address().port + "/";
const browser = await chromium.launch();
let gut = 0; const schlecht = [];

async function arbeit({ suffix, start }) {
  window.SBKIM_DB_SUFFIX = suffix;
  for (const n of ["01_storage", "02_spore"]) await new Promise((r) => { const s = document.createElement("script"); s.src = "/" + n + ".js"; s.onload = r; document.head.append(s); });
  while (Date.now() < start) await new Promise((r) => setTimeout(r, 1));
  const S = window.SbkimStorage, K = window.SbkimSpore;
  const META = { domain: "Probe", nodeType: "hybrid", endpoint: "https://example.org/" };
  try {
    await Promise.all([K.getOrCreateIdentity(), K.generateOwnSpore(META), S.get("sbkim_keys", "main"), S.ensureStore("sbkim_a"), S.ensureStore("sbkim_b"), S.put("sbkim_doku_meta", "x", 1), K.getOwnSpore()]);
    return { ok: true };
  } catch (e) { return { fehler: e.name + ": " + e.message }; }
}
async function pruefen() {
  const S = window.SbkimStorage, K = window.SbkimSpore;
  try {
    const spore = await K.getOwnSpore(), z = { a: 1 };
    return { id: await K.getNodeId(), karte: spore.id, echt: (await K.verifyForeignSpore(spore)).valid, unterschrift: await K.verifyDetached(z, await K.signDetached(z), spore.publicKey), schluessel: (await S.all("sbkim_keys")).length };
  } catch (e) { return { fehler: e.name + ": " + e.message }; }
}
for (let i = 0; i < RUNDEN; i++) {
  const kontext = await browser.newContext();
  const seiten = [await kontext.newPage(), await kontext.newPage()];
  await Promise.all(seiten.map((s) => s.goto(basis)));
  const start = Date.now() + 250;
  const a = await Promise.all(seiten.map((s, n) => s.evaluate(arbeit, { suffix: "runde" + i, start: start + n * (i % 5) * 15 })));
  const p = await Promise.all(seiten.map((s) => s.evaluate(pruefen)));
  const stimmt = a.every((x) => x.ok) && p.every((x) => !x.fehler && x.echt && x.unterschrift && x.id === x.karte && x.schluessel === 1) && p[0].id === p[1].id;
  if (stimmt) gut++; else schlecht.push(JSON.stringify([a, p]).slice(0, 600));
  await kontext.close();
}
await browser.close(); dienst.close();
console.log((gut === RUNDEN ? "  ✓ " : "  ✗ ROT: ") + "zwei Fenster zugleich: " + gut + " von " + RUNDEN + " Runden ohne Fehler, je eine Kennung, jede Unterschrift prüfbar");
schlecht.slice(0, 3).forEach((s) => console.log("     " + s));
process.exit(gut === RUNDEN ? 0 : 1);
