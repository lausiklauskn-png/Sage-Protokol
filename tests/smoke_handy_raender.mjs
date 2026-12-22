/* smoke_handy_raender.mjs — Lampen-Leiste (17) und Mycel-Knopf (23) bleiben im
 * sicheren Bereich des Handys und unter offenen Fenstern. Braucht
 * playwright-core. SBKIM_MODULE=<ordner> prüft eine andere Fassung (Gegenprobe). */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ordner = process.env.SBKIM_MODULE ? resolve(process.env.SBKIM_MODULE) : resolve(wurzel, "src/modules");
let chromium;
try { ({ chromium } = await import("playwright-core")); }
catch { console.log("⊘ nicht lauffähig: playwright-core fehlt (npm install)"); process.exit(0); }

const RAND = { oben: 40, unten: 48, links: 36, rechts: 44 };
const SEITE = `<!doctype html><html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>:root{--safe-area-inset-top:${RAND.oben}px;--safe-area-inset-bottom:${RAND.unten}px;
--safe-area-inset-left:${RAND.links}px;--safe-area-inset-right:${RAND.rechts}px}</style></head><body>
<main style="height:1500px">Inhalt</main></body></html>`;

let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n + (x !== undefined ? "  →  " + x : "")); } };

const fest = process.env.CHROMIUM || "/opt/pw-browsers/chromium";
const browser = await chromium.launch(existsSync(fest) ? { executablePath: fest } : {});
for (const [lage, vp] of [["hochkant", { width: 390, height: 780 }], ["quer", { width: 780, height: 390 }]]) {
  const page = await browser.newPage({ viewport: vp });
  await page.route("http://probe.test/", (r) => r.fulfill({ contentType: "text/html", body: SEITE }));
  await page.goto("http://probe.test/");
  for (const f of ["17_floating_widget.js", "23_rendezvous_ui.js"]) {
    await page.addScriptTag({ content: readFileSync(resolve(ordner, f), "utf8") });
  }
  await page.evaluate(async () => {
    await window.SbkimWidget.init({ position: "bottom-right" });
    await window.SbkimRendezvousUI.init({ nodeName: "Probe", corner: "bl" });
  });
  const drin = (sel) => page.evaluate(([sel, R]) => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return { ok: r.left >= R.links && r.top >= R.oben && r.right <= innerWidth - R.rechts && r.bottom <= innerHeight - R.unten,
      r: [r.left, r.top, r.right, r.bottom].map(Math.round).join(",") };
  }, [sel, RAND]);
  for (const [name, sel] of [["Lampenleiste", "#sbkim-widget"], ["Mycel-Knopf", "#sbkim-rdv-btn"]]) {
    let e = await drin(sel);
    ok(`${lage}: ${name} steht beim Start im sicheren Bereich`, e.ok, e.r);
    for (const [ecke, x, y] of [["unten rechts", 9999, 9999], ["unten links", -999, 9999], ["oben links", -999, -999]]) {
      const b = await page.locator(sel).boundingBox();
      await page.mouse.move(b.x + 6, b.y + b.height / 2);
      await page.mouse.down();
      await page.mouse.move(Math.max(1, Math.min(vp.width - 1, x)), Math.max(1, Math.min(vp.height - 1, y)), { steps: 6 });
      await page.mouse.up();
      await page.waitForTimeout(30);
      e = await drin(sel);
      ok(`${lage}: ${name} nach ${ecke} gezogen bleibt drin`, e.ok, e.r);
    }
  }
  // Ein Fenster der Seite (z-index 100) über allem: beide liegen darunter.
  await page.evaluate(() => {
    const d = document.createElement("div");
    d.id = "fenster"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.style.cssText = "position:fixed;inset:0;z-index:100;background:#fff";
    document.body.appendChild(d);
  });
  await page.waitForTimeout(150);
  for (const [name, sel] of [["Lampenleiste", "#sbkim-widget"], ["Mycel-Knopf", "#sbkim-rdv-btn"]]) {
    const oben = await page.evaluate((sel) => {
      const r = document.querySelector(sel).getBoundingClientRect();
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return t && t.id;
    }, sel);
    ok(`${lage}: ${name} liegt unter dem offenen Fenster`, oben === "fenster", oben);
  }
  await page.evaluate(() => document.getElementById("fenster").remove());
  await page.waitForTimeout(150);
  const z = await page.evaluate(() => [getComputedStyle(document.querySelector("#sbkim-rdv-btn")).zIndex,
    getComputedStyle(document.querySelector("#sbkim-widget")).zIndex].join("/"));
  ok(`${lage}: nach dem Schließen wieder obenauf`, z === "9990/9990", z);
  await page.close();
}
await browser.close();
console.log(`\nSumme: ${pass} grün, ${fail} rot`);
if (fail) process.exit(1);
