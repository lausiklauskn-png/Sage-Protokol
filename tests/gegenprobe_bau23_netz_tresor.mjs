#!/usr/bin/env node
/* Gegenprobe zu smoke_bau23_netz_tresor.mjs: jede Schutzzeile wird in einer KOPIE ausgebaut. */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/23_rendezvous.js";
const PROBE = "tests/smoke_bau23_netz_tresor.mjs";
const FAELLE = [
  { was: "zu gilt als „nichts gespeichert“", trifft: "2b zu ist nicht",
    alt: "if (!store && cfg.netzAblage && ablageInhalt === undefined) {", neu: "if (false) {" },
  { was: "vor dem Öffnen bleibt das Netz öffentlich", trifft: "2a vor dem Öffnen",
    alt: "if (cfg.netzAblage) ablageSperren();\n    }", neu: "}" },
  { was: "der Code landet trotz Tresor in localStorage", trifft: "3c der Code steht nur im Tresor",
    alt: "if (!store && cfg.netzAblage) {\n      if (ablageInhalt === undefined) return", neu: "if (false) {\n      if (ablageInhalt === undefined) return" },
  { was: "Sperren lässt den Code stehen", trifft: "4a sperren",
    alt: "ablageInhalt = undefined;\n    if (answerUnsub)", neu: "if (answerUnsub)" },
  { was: "Klartext geht vor dem sicheren Schreiben", trifft: "5b scheitert das Schreiben",
    alt: "if (!roh) { await a.schreiben(alt); roh = alt; umgezogen = true; }\n          st.removeItem(k);",
    neu: "st.removeItem(k);\n          if (!roh) { await a.schreiben(alt); roh = alt; umgezogen = true; }" },
  { was: "Schreibfehler wird verschluckt", trifft: "6 Schreibfehler",
    alt: "return { ok: false, reason: \"Speichern im Tresor fehlgeschlagen: \"", neu: "return { ok: true, reason: \"\"" },
  { was: "unbrauchbare Ablage fällt in den Klartext", trifft: "8 unbrauchbare Ablage",
    alt: "cfg.netzAblage = na === null ? null : (brauchbar ? na :", neu: "cfg.netzAblage = na === null || !brauchbar ? null : (brauchbar ? na :" },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-bau23t-"));
let schlecht = 0;
try {
  for (const p of [MODUL, PROBE]) { mkdirSync(join(kopie, dirname(p)), { recursive: true }); cpSync(join(WURZEL, p), join(kopie, p)); }
  const basis = readFileSync(join(kopie, MODUL), "utf8");
  const lauf = () => {
    try { execFileSync(process.execPath, [join(kopie, PROBE)], { stdio: "pipe" }); return ""; }
    catch (e) { return String(e.stdout || "") + String(e.stderr || ""); }
  };
  if (lauf()) { console.log("⚠ ABBRUCH: die unversehrte Kopie ist schon rot."); process.exit(2); }
  for (const f of FAELLE) {
    if (basis.split(f.alt).length !== 2) { console.log("  ⚠ TOTER ANKER: " + f.was); schlecht++; continue; }
    writeFileSync(join(kopie, MODUL), basis.replace(f.alt, () => f.neu));
    const aus = lauf();
    writeFileSync(join(kopie, MODUL), basis);
    if (aus.includes("FAIL " + f.trifft)) console.log("  ✓ gefangen: " + f.was);
    else { console.log("  ✗ nicht gefangen: " + f.was); schlecht++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log(`\n— ${FAELLE.length - schlecht} von ${FAELLE.length} gefangen —`);
process.exit(schlecht ? 1 : 0);
