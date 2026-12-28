/* Gegenprobe zu `smoke_maske_ziffern.mjs`: je Fall EIN Fehler in einer Wegwerf-Kopie. */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const M04 = "src/modules/04_match.js", M25 = "src/modules/25_pseudonym.js";
const PROBE = "tests/smoke_maske_ziffern.mjs";
const FAELLE = [
  { was: "wie vorher: mit Ziffern nicht zerlegt", trifft: "Nachname allein",
    alt: "var mitZahl = /\\d/.test(ganz);", neu: "var mitZahl = /\\d/.test(ganz); if (mitZahl) return;" },
  { was: "Zahlen allein verdeckt", trifft: "Zahlen allein bleiben stehen",
    alt: '.length >= 6) nimm(w); return; }', neu: '.length >= 1) nimm(w); return; }' },
  { was: "lange Nummer nicht verdeckt", trifft: "eingetragene Nummer bleibt verdeckt",
    alt: '.length >= 6) nimm(w); return; }', neu: '.length >= 60) nimm(w); return; }' },
  { was: "Feld-Bezeichnungen verdeckt", trifft: "Feld-Bezeichnungen bleiben stehen",
    alt: "if (MASKE_FELDWORT.test(w)) return;", neu: "" },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-mz-"));
let gefangen = 0, offen = 0;
try {
  for (const p of [M04, M25, PROBE]) { mkdirSync(join(kopie, dirname(p)), { recursive: true }); cpSync(join(WURZEL, p), join(kopie, p)); }
  const basis = readFileSync(join(kopie, M04), "utf8");
  const lauf = () => {
    try { execFileSync(process.execPath, [join(kopie, PROBE)], { stdio: "pipe", timeout: 30000 }); return { rot: false, aus: "" }; }
    catch (e) { return { rot: true, aus: String(e.stdout || "") }; }
  };
  if (lauf().rot) { console.log("⚠ ABBRUCH: die unversehrte Kopie ist schon ROT."); process.exit(2); }
  for (const f of FAELLE) {
    if (basis.split(f.alt).length !== 2) { console.log("  ⚠ TOTER ANKER: " + f.was); offen++; continue; }
    writeFileSync(join(kopie, M04), basis.replace(f.alt, () => f.neu), "utf8");
    const a = lauf();
    if (a.rot && a.aus.split("\n").some((z) => z.includes("ROT") && z.includes(f.trifft))) { console.log("  ✓ gefangen: " + f.was); gefangen++; }
    else { console.log("  ✗ " + (a.rot ? "falsch gefangen: " : "blind: ") + f.was + "\n" + a.aus); offen++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log("\n" + gefangen + "/" + FAELLE.length + " gefangen");
process.exit(offen ? 1 : 0);
