#!/usr/bin/env node
/* Gegenprobe zu smoke_bau23_netzwechsel.mjs: die Netz-Riegel werden in einer KOPIE ausgebaut. */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/23_rendezvous.js";
const PROBE = "tests/smoke_bau23_netzwechsel.mjs";
const VOR_PACKEN = "if (net !== netzBeimStart) return;          // vor dem Verpacken";
const VOR_SENDEN = "if (net !== netzBeimStart) return;          // unmittelbar vor dem Senden";
const START = "            if (net !== netzBeimStart) return;\n            var stand";
const FAELLE = [
  { was: "alle Netz-Riegel fehlen", trifft: "2 Netzwechsel beim Empfang", weg: [[VOR_PACKEN, ""], [VOR_SENDEN, ""], [START, "            var stand"]] },
  { was: "nur der Riegel beim Start bleibt", trifft: "4 Netzwechsel während des Unterschreibens", weg: [[VOR_PACKEN, ""], [VOR_SENDEN, ""]] },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-bau23n-"));
let schlecht = 0;
try {
  for (const p of [MODUL, PROBE]) { mkdirSync(join(kopie, dirname(p)), { recursive: true }); cpSync(join(WURZEL, p), join(kopie, p)); }
  const basis = readFileSync(join(kopie, MODUL), "utf8");
  const lauf = () => {
    try { execFileSync(process.execPath, [join(kopie, PROBE)], { stdio: "pipe", timeout: 60000 }); return ""; }
    catch (e) { return String(e.stdout || "") + String(e.stderr || ""); }
  };
  if (lauf()) { console.log("⚠ ABBRUCH: die unversehrte Kopie ist schon rot."); process.exit(2); }
  for (const f of FAELLE) {
    let kaputt = basis, tot = false;
    for (const [alt, neu] of f.weg) { if (kaputt.split(alt).length !== 2) tot = true; kaputt = kaputt.replace(alt, () => neu); }
    if (tot) { console.log("  ⚠ TOTER ANKER: " + f.was); schlecht++; continue; }
    writeFileSync(join(kopie, MODUL), kaputt);
    const aus = lauf();
    writeFileSync(join(kopie, MODUL), basis);
    if (aus.includes("FAIL " + f.trifft)) console.log("  ✓ gefangen: " + f.was);
    else { console.log("  ✗ nicht gefangen: " + f.was); schlecht++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log(`\n— ${FAELLE.length - schlecht} von ${FAELLE.length} gefangen —`);
process.exit(schlecht ? 1 : 0);
