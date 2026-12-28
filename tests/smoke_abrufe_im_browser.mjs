// Jede Seite, jeder sichtbare Knopf, jede Rückfrage mit Nein: kein Abruf fürs Sprachmodell.
// Die Bibliothek ist durch eine Attrappe ersetzt, die beim Laden eine Modell-Datei holt.
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let chromium;
try { ({ chromium } = createRequire(import.meta.url)("playwright")); }
catch { console.log("nicht lauffähig: Cannot find package 'playwright'"); process.exit(2); }
const TYP = { ".js": "text/javascript", ".mjs": "text/javascript", ".html": "text/html", ".json": "application/json", ".css": "text/css" };
const dienst = createServer((q, a) => {
  let p = resolve(wurzel, "." + decodeURIComponent(q.url.split("?")[0]));
  if (p.startsWith(wurzel) && existsSync(p) && statSync(p).isDirectory()) p = resolve(p, "index.html");
  if (!p.startsWith(wurzel) || !existsSync(p)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "content-type": TYP[extname(p)] || "application/octet-stream" }); a.end(readFileSync(p));
}).listen(0);
const basis = "http://127.0.0.1:" + dienst.address().port;
const ATTRAPPE = `export const env={};export async function pipeline(){await fetch("https://huggingface.co/modell.onnx").catch(()=>{});return async(t)=>({data:new Float32Array(t.length*384)});}`;
const MODELL = /huggingface|\.onnx|tokenizer/;
const browser = await chromium.launch();
let pass = 0, fail = 0;
for (const pfad of ["/index.html", "/such-tool/index.html", "/pinnwand/index.html", "/docs/observatorium/tools/mycelknoten.html"]) {
  const kontext = await browser.newContext({ serviceWorkers: "block" });
  const abrufe = [];
  await kontext.route((u) => !u.href.startsWith(basis), (r) => {
    const u = r.request().url();
    if (MODELL.test(u)) abrufe.push(u);
    if (u.includes("@xenova/transformers")) return r.fulfill({ contentType: "text/javascript", headers: { "access-control-allow-origin": "*" }, body: ATTRAPPE });
    return r.abort();
  });
  const seite = await kontext.newPage();
  seite.on("dialog", (d) => d.dismiss().catch(() => {}));
  await seite.goto(basis + pfad, { waitUntil: "load" });
  await seite.waitForTimeout(500);
  await seite.evaluate(() => { for (const i of document.querySelectorAll("input[type=text],input[type=search],textarea")) i.value = "Frage"; });
  let geklickt = 0;
  for (let runde = 0; runde < 2; runde++) {
    geklickt += await seite.evaluate(async () => {
      let n = 0;
      for (const b of document.querySelectorAll("button")) {
        if (b.offsetParent === null || b.disabled || /neu laden|update|🔄|zurücksetzen|löschen/i.test(b.textContent + b.title)) continue;
        try { b.click(); n++; } catch {}
        await new Promise((r) => setTimeout(r, 60));
      }
      return n;
    }).catch(() => 0);
    await seite.waitForTimeout(800);
  }
  const ok = abrufe.length === 0 && geklickt > 0;
  if (ok) pass++; else fail++;
  console.log((ok ? "  ✓ " : "  ✗ ROT: ") + pfad + " — " + geklickt + " Klicks, Modell-Abrufe: " + abrufe.length + " " + abrufe.slice(0, 2).join(" "));
  await kontext.close();
}
await browser.close(); dienst.close();
console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
