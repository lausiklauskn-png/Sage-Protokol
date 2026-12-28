#!/usr/bin/env node
/* Gegenprobe zur Antwort-Erlaubnis in Modul 05: jede Schutzzeile wird in einer KOPIE ausgebaut. */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync, symlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/05_anastomose.js";
const PROBE = "tests/smoke_query_ueber_relais.mjs";
const FAELLE = [
  { was: "ohne Angabe wird geantwortet", trifft: "ohne Angabe",
    alt: "if (!canAnswerFn) return false;", neu: "if (!canAnswerFn) return true;" },
  { was: "ohne Erlaubnis wird trotzdem gesucht", trifft: "nein: keine Antwort, keine Suche",
    alt: "if (!(await mayAnswer())) return;", neu: "" },
  { was: "Sperre während der Suche zählt nicht", trifft: "während der Suche gesperrt",
    alt: "if (!stillAllowed) return;", neu: "" },
  { was: "irgendein Wert zählt als Erlaubnis", trifft: "kein echtes true",
    alt: "return (await canAnswerFn()) === true;", neu: "return !!(await canAnswerFn());" },
  { was: "ein Fehler gilt als Erlaubnis", trifft: "Fehler: keine Antwort",
    alt: "=== true; } catch (e) { return false; }", neu: "=== true; } catch (e) { return true; }" },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-bau05e-"));
let schlecht = 0;
try {
  mkdirSync(join(kopie, "tests"), { recursive: true });
  cpSync(join(WURZEL, "src"), join(kopie, "src"), { recursive: true });
  cpSync(join(WURZEL, PROBE), join(kopie, PROBE));
  symlinkSync(join(WURZEL, "node_modules"), join(kopie, "node_modules"));
  const basis = readFileSync(join(kopie, MODUL), "utf8");
  const lauf = () => {
    try { execFileSync(process.execPath, [join(kopie, PROBE)], { stdio: "pipe", timeout: 60000 }); return ""; }
    catch (e) { return String(e.stdout || "") + String(e.stderr || ""); }
  };
  if (lauf()) { console.log("⚠ ABBRUCH: die unversehrte Kopie ist schon rot."); process.exit(2); }
  for (const f of FAELLE) {
    if (basis.split(f.alt).length !== 2) { console.log("  ⚠ TOTER ANKER: " + f.was); schlecht++; continue; }
    writeFileSync(join(kopie, MODUL), basis.replace(f.alt, () => f.neu));
    const aus = lauf();
    writeFileSync(join(kopie, MODUL), basis);
    if (aus.split("\n").some((z) => z.startsWith("✗") && z.includes(f.trifft))) console.log("  ✓ gefangen: " + f.was);
    else { console.log("  ✗ nicht gefangen: " + f.was); schlecht++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log(`\n— ${FAELLE.length - schlecht} von ${FAELLE.length} gefangen —`);
process.exit(schlecht ? 1 : 0);
