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
    alt: "computeLimit(msg.texts.length)", neu: "computeLimit(1)" },
  { was: "nach Ausfall bleibt „bereit“", trifft: "2c danach nicht",
    alt: "    mustBeLocal = true;\n    resetLoaders();", neu: "    mustBeLocal = true;" },
  { was: "Ausfall wird still im Haupt-Faden überspielt", trifft: "3a gestorbener Worker",
    alt: "if (e && e.code) throw e;", neu: "" },
  { was: "Schleife trotz zweimal kaputt", trifft: "7a zweimal kaputt",
    alt: "if (outages >= MAX_OUTAGES) {", neu: "if (false) {" },
  { was: "unlesbare Antwort wird nicht bemerkt", trifft: "3c unlesbare Antwort",
    alt: "worker.onmessageerror = function () { if (worker === mine) workerBroke(\"Worker-Nachricht nicht lesbar\"); };", neu: "" },
  { was: "Haupt-Faden ohne Frist", trifft: "8 ohne Worker",
    alt: "timer = awakeTimer(ms, function () { done = true; reject(timeoutError(ms)); });", neu: "timer = null;" },
  { was: "Frist läuft nach der Uhr", trifft: "10 Standby",
    alt: "slot.timer = awakeTimer(ms, function () { expire(id); });", neu: "var h = global.setTimeout(function () { expire(id); }, ms); slot.timer = { cancel: function () { global.clearTimeout(h); } };" },
  { was: "keine Mindestfrist", trifft: "11 Mindestfrist",
    alt: "return Math.max(minTimeoutMs, timeoutMs * count);", neu: "return timeoutMs * count;" },
  { was: "Neuladen lädt ungefragt herunter", trifft: "12a ohne Modell",
    alt: "if (mustBeLocal && !(await modelOnDevice())) throw notOnDevice();", neu: "" },
  { was: "reload() darf nicht laden", trifft: "12b nach Rückfrage",
    alt: "mustBeLocal = false; // ausdrücklich", neu: "// ausdrücklich" },
  { was: "altes Modell bleibt im Speicher", trifft: "13 das alte Modell",
    alt: "Promise.resolve(pipe.dispose()).catch(noop);", neu: "noop();" },
  { was: "Aufträge laufen nicht nacheinander", trifft: "14 Stapel und Suche",
    alt: "return inTurn(function () { return computeNow(prefixed); });", neu: "return computeNow(prefixed);" },
  { was: "nach Ausfall Rückfall aufs Netz", trifft: "15a nach Ausfall",
    alt: "if (mustBeLocal) throw notOnDevice();", neu: "" },
  { was: "Quelle wird zweimal bestimmt", trifft: "15b Netz weg",
    alt: "      mine = generation;\n      try {\n        await loadModel();", neu: "      mine = generation;\n      modelSource = await detectModelSource();\n      try {\n        await loadModel();" },
  { was: "Ladefrist löscht und wechselt", trifft: "16a Ladefrist (Haupt-Faden)",
    alt: "if (err && err.code === \"zeitueberschreitung\") throw err;", neu: "" },
  { was: "laufendes Laden wird verdoppelt", trifft: "16b ein laufendes Laden",
    alt: "if (mainLoad && mainLoad.key === key) {", neu: "if (false) {" },
  { was: "Quellen-Probe ohne Frist", trifft: "17 hält der Server",
    alt: "if (await probeInTime(roots[i]))", neu: "if (await probeModelRoot(roots[i]))" },
  { was: "Kopie vom eigenen Server zählt ohne Netz nicht", trifft: "21 ohne Netz",
    alt: "if (source === \"remote\" && eigen && stored.indexOf(absoluteUrl(eigen + file)) !== -1) {", neu: "if (false) {" },
  { was: "kaputte geteilte Kopie zählt als da", trifft: "22 kaputte geteilte Kopie",
    alt: "if (skipBrowserCache) return false;", neu: "" },
  { was: "Zwischenspeicher-Frage ohne Frist", trifft: "23 antwortet caches.open",
    alt: "var stored = await withDeadline(probeTimeoutMs, async function () {\n        var cache = await global.caches.open(MODEL_CACHE_NAME);\n        return (await cache.keys()).map(function (k) { return (k && k.url) || String(k); });\n      });",
    neu: "var cache = await global.caches.open(MODEL_CACHE_NAME);\n      var stored = (await cache.keys()).map(function (k) { return (k && k.url) || String(k); });" },
  { was: "init() hebt die Sperre nicht auf", trifft: "18 ein ausdrückliches init()",
    alt: "if (outages >= MAX_OUTAGES) outages = 0;", neu: "" },
  { was: "alter Lauf macht den neuen kaputt", trifft: "19 reload()",
    alt: "        if (mine !== generation) throw e;\n", neu: "" },
  { was: "ein Hänger zählt doppelt", trifft: "20 ein Hänger",
    alt: "    flushQueue(err);\n    rejectPending(err);\n  }\n\n  function workerBroke", neu: "    rejectPending(err);\n  }\n\n  function workerBroke" },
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
