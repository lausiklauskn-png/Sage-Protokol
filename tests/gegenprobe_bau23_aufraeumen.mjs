#!/usr/bin/env node
/*
 * Gegenprobe zu smoke_bau23_aufraeumen_nur_eigenes.mjs: jede Schutzzeile wird in
 * einer KOPIE ausgebaut, die Probe muss dann die benannte Zeile rot melden.
 */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/23_rendezvous.js";
const PROBE = "tests/smoke_bau23_aufraeumen_nur_eigenes.mjs";
const FAELLE = [
  { was: "alle Worker werden abgemeldet", trifft: "1 nur der eigene Worker",
    alt: "if (!regs[i] || regs[i].scope !== hier) continue;", neu: "" },
  { was: "alle Vorräte werden gelöscht", trifft: "2 nur Vorräte",
    alt: "if (!praefixe.some(function (p) { return name.indexOf(p) === 0; })) continue;", neu: "" },
  { was: "ein leerer Name trifft alles", trifft: "7 ein leerer Name",
    alt: "return typeof x === \"string\" && x; });\n      var cs", neu: "return typeof x === \"string\"; });\n      var cs" },
  { was: "der Hinweis ohne Vorrats-Namen fehlt", trifft: "5 und das wird gesagt",
    alt: "result.notes.push(\"Kein eigener Vorrats-Name", neu: "void (\"Kein eigener Vorrats-Name" },
  { was: "geteilte DB wird auch ohne dbSuffix gelöscht", trifft: "8 ohne eigenes dbSuffix",
    alt: "if (deleteSharedDb && !eigenesFach) {", neu: "if (false) {" },
  { was: "die geteilte DB wird nie gelöscht", trifft: "9 mit eigenem dbSuffix",
    alt: "if (deleteSharedDb && !eigenesFach) {", neu: "if (deleteSharedDb) {" },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-bau23a-"));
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
