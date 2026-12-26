#!/usr/bin/env node
/* Gegenprobe zu smoke_bau03_fristen.mjs: jede Schutzzeile wird in einer KOPIE ausgebaut. */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/03_embedding.js";
const PROBE = "tests/smoke_bau03_fristen.mjs";
const FAELLE = [
  { was: "keine Frist", trifft: "2a stummer Worker",
    alt: "        arm(id, limit);\n", neu: "" },
  { was: "ohne Ping gleich für tot erklärt", trifft: "4 nach langem Schlaf",
    alt: "if (!slot.pinging && slot.pings < MAX_PINGS) {", neu: "if (false) {" },
  { was: "Pings ohne Ende", trifft: "5 antwortet nur auf Pings",
    alt: "slot.pings < MAX_PINGS", neu: "true" },
  { was: "Stapel bekommt die Frist eines Texts", trifft: "6a Stapel",
    alt: "timeoutMs * msg.texts.length", neu: "timeoutMs" },
  { was: "nach Ausfall bleibt „bereit“", trifft: "2c danach nicht",
    alt: "    rejectPending(err);\n    resetLoaders();", neu: "    rejectPending(err);" },
  { was: "Ausfall wird still im Haupt-Faden überspielt", trifft: "3a gestorbener Worker",
    alt: "if (e && e.code) throw e;", neu: "" },
  { was: "Schleife trotz zweimal kaputt", trifft: "7a zweimal kaputt",
    alt: "if (outages >= MAX_OUTAGES) {", neu: "if (false) {" },
  { was: "unlesbare Antwort wird nicht bemerkt", trifft: "3c unlesbare Antwort",
    alt: "worker.onmessageerror = function () { if (worker === mine) workerBroke(\"Worker-Nachricht nicht lesbar\"); };", neu: "" },
  { was: "Haupt-Faden ohne Frist", trifft: "8 ohne Worker",
    alt: "timer = global.setTimeout(function () { done = true; reject(timeoutError(ms)); }, ms);", neu: "timer = null;" },
];
const kopie = mkdtempSync(join(tmpdir(), "sage-bau03f-"));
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
