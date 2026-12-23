#!/usr/bin/env node
/* Gegenprobe zu smoke_bau23_sperre.mjs: jede Sperr-Zeile wird in einer KOPIE ausgebaut. */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/23_rendezvous.js";
const PROBE = "tests/smoke_bau23_sperre.mjs";
const FAELLE = [
  { was: "gesperrt wird trotzdem gesucht und geantwortet", trifft: "4 gesperrt wird auch nicht gesucht",
    alt: "if (!(await darfGeradeAntworten())) { fragenBeiSperre++; forgetQid(q.qid); return; }", neu: "" },
  { was: "Sperre während der Suche zählt nicht", trifft: "6a Sperre während der Suche",
    alt: "if (!(await darfGeradeAntworten())) { fragenBeiSperre++; return; }", neu: "" },
  { was: "Einschalten trotz Sperre", trifft: "7 gesperrt lässt sich",
    alt: 'if (!(await darfGeradeAntworten())) return { ok: false', neu: 'if (false) return { ok: false' },
  { was: "ein Fehler gilt als offen", trifft: "8 im Zweifel gesperrt: Fehler",
    alt: "catch (_e) { return false; }\n  }\n  var fragenBeiSperre", neu: "catch (_e) { return true; }\n  }\n  var fragenBeiSperre" },
  { was: "die vergessene Angabe fällt nicht auf", trifft: "1c ohne canAnswer steht eine Warnung",
    alt: 'global.console.warn("MODUL 23: Antworten ohne canAnswer', neu: 'void ("MODUL 23: Antworten ohne canAnswer' },
  { was: "Warnung auch mit Angabe", trifft: "2b mit canAnswer keine Warnung",
    alt: "if ((cfg.canAnswer === undefined || cfg.canAnswer === null) && global.console", neu: "if (global.console" },
  { was: "Sperre beim Unterschreiben zählt nicht", trifft: "6b Sperre beim Unterschreiben",
    alt: "if (!nochOffen) { fragenBeiSperre++; return; }", neu: "" },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-bau23s-"));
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
