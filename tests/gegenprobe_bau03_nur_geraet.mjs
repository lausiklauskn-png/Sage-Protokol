/*
 * Gegenprobe zu `smoke_bau03_nur_geraet.mjs`: je Fall EIN Fehler in einer
 * Wegwerf-Kopie, gefangen nur mit der roten Zeile seiner Zusicherung.
 * Lauf: node tests/gegenprobe_bau03_nur_geraet.mjs
 */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const MODUL = "src/modules/03_embedding.js";
const PROBE = "tests/smoke_bau03_nur_geraet.mjs";

const FAELLE = [
  { was: "Schalter wirkungslos", trifft: "keine Anfrage, kein Ladeversuch",
    alt: "      if (deviceMode()) {\n        await loadFromDevice();", neu: "      if (false) {\n        await loadFromDevice();" },
  { was: "unvollständige Kopie zählt", trifft: "unvollständige Kopie zählt nicht",
    alt: "return MODEL_FILES.every(function (name) { return stored.indexOf(base + name) !== -1; });",
    neu: "return MODEL_FILES.some(function (name) { return stored.indexOf(base + name) !== -1; });" },
  { was: "eigene Kopie geht bei HuggingFace vor", trifft: "keine andere Kopie geht vor",
    alt: "return deviceMode() ? NO_LOCAL_PATH : LOCAL_MODEL_ROOT;", neu: "return LOCAL_MODEL_ROOT;" },
  { was: "nur die erste Kopie", trifft: "zweite Kopie vom Gerät",
    alt: "        last = err;\n", neu: "        throw err;\n" },
  { was: "laufendes Laden bleibt", trifft: "der erste Aufrufer folgt",
    alt: "if (opts.nurVomGeraet && !onlyDevice && !confirmed && pipePromise && !isReady()) {", neu: "if (false) {" },
  { was: "alte Probe fragt weiter an", trifft: "keine weitere Anfrage",
    alt: "      if (gen !== generation) return null; // verworfen: nichts mehr anfragen\n", neu: "" },
  { was: "nicht abschaltbar", trifft: "gilt auch danach noch",
    alt: "      onlyDevice = opts.nurVomGeraet;\n", neu: "      onlyDevice = onlyDevice || opts.nurVomGeraet;\n" },
  { was: "Hülle zählt ungeprüft", trifft: "Hülle ohne Modell",
    alt: "else if (SHIPPED.test(base) && await probeInTime(roots[i]))", neu: "else if (SHIPPED.test(base))" },
  { was: "verworfenes Laden lädt weiter", trifft: "nach der Bibliothek nichts mehr",
    alt: "if (mayDownload && deviceMode()) throw", neu: "if (false) throw" },
  { was: "offene Worker-Zusagen bleiben", trifft: "nichts hängt",
    alt: "        flushQueue(err);\n        rejectPending(err);\n      }\n      onlyDevice", neu: "      }\n      onlyDevice" },
  { was: "alter Fehler nach dem Aufheben", trifft: "nicht den alten Fehler",
    alt: "          var there = await startLoading().then(function () { return true; }, function () { return false; });", neu: "          var there = await startLoading().then(function () { return true; });" },
  { was: "Haupt-Faden lädt ungeprüft", trifft: "Haupt-Faden lädt nichts",
    alt: "if ((onlyDevice || cameFromDevice || mustBeLocal) && !pipe) {", neu: "if (false) {" },
  { was: "Worker ohne die Angaben", trifft: "Worker: gleiche Angaben",
    alt: "      defaultRoot: pathBesideRemote(),", neu: "      defaultRoot: LOCAL_MODEL_ROOT," },
];

const kopie = mkdtempSync(join(tmpdir(), "sage-bau03n-"));
let gefangen = 0, offen = 0;
try {
  for (const p of [MODUL, PROBE]) { mkdirSync(join(kopie, dirname(p)), { recursive: true }); cpSync(join(WURZEL, p), join(kopie, p)); }
  const basis = readFileSync(join(kopie, MODUL), "utf8");
  const lauf = () => {
    try { execFileSync(process.execPath, [join(kopie, PROBE)], { stdio: "pipe", timeout: 30000 }); return { rot: false, aus: "" }; }
    catch (e) { return { rot: true, aus: String(e.stdout || "") + String(e.stderr || "") }; }
  };
  if (lauf().rot) { console.log("⚠ ABBRUCH: die unversehrte Kopie ist schon ROT."); process.exit(2); }
  for (const f of FAELLE) {
    if (basis.split(f.alt).length !== 2) { console.log("  ⚠ TOTER ANKER: " + f.was); offen++; continue; }
    writeFileSync(join(kopie, MODUL), basis.replace(f.alt, () => f.neu), "utf8");
    const a = lauf();
    if (a.rot && a.aus.split("\n").some((z) => z.includes("ROT") && z.includes(f.trifft))) { console.log("  ✓ gefangen: " + f.was); gefangen++; }
    else { console.log("  ✗ " + (a.rot ? "falsch gefangen: " : "blind: ") + f.was + "\n" + a.aus); offen++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log("\n" + gefangen + "/" + FAELLE.length + " gefangen");
process.exit(offen ? 1 : 0);
