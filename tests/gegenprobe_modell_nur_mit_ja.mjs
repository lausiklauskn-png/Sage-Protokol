/*
 * Gegenprobe zu `smoke_modell_nur_mit_ja.mjs`: je Fall EIN Fehler in einer
 * Wegwerf-Kopie, gefangen nur mit der roten Zeile seiner Zusicherung.
 */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const M03 = "src/modules/03_embedding.js", M04 = "src/modules/04_match.js";
const PROBE = "tests/smoke_modell_nur_mit_ja.mjs";

const FAELLE = [
  { was: "queryLocal ungesperrt", datei: M04, trifft: "queryLocal (auch eingehende Fragen) lädt nichts",
    alt: "    await modellOhneDownload(embedding, \"queryLocal\");\n", neu: "" },
  { was: "Ja lädt nichts", datei: M03, trifft: "zwei Aufrufe: eine Frage",
    alt: "      deviceRun = false; // das Ja erlaubt den Download\n", neu: "      deviceRun = true;\n" },
  { was: "zweimal gefragt", datei: M03, trifft: "zwei Aufrufe: eine Frage",
    alt: "    if (asking) return asking;\n", neu: "" },
  { was: "Multi still leer", datei: M04, trifft: "queryLocalMulti: klarer Fehler",
    alt: "    await modellOhneDownload(global.SbkimEmbedding, \"queryLocalMulti\");", neu: "" },
  { was: "Richter-Korpus ungeprüft", datei: M04, trifft: "queryLocalJudged: klarer Fehler",
    alt: "    await modellOhneDownload(global.SbkimEmbedding, \"queryLocalJudged\");\n", neu: "" },
  { was: "Geräte-Prüfung lädt herunter", datei: M03, trifft: "ladeVomGeraet false, kein Abruf",
    alt: "    deviceRun = true;\n", neu: "" },
  { was: "Nein wird übergangen", datei: M03, trifft: "Nein: kein Abruf",
    alt: "!global.confirm(question || (en ? LOAD_QUESTION_EN : LOAD_QUESTION))) return false;",
    neu: "!(global.confirm(question || (en ? LOAD_QUESTION_EN : LOAD_QUESTION)) || true)) return false;" },
  { was: "Frage ohne Größe", datei: M03, trifft: "nennt die Größe",
    alt: "das Sprachmodell geladen (rund 135 MB)", neu: "das Sprachmodell geladen" },
  { was: "die Prüfung sperrt dauerhaft", datei: M03, trifft: "sperrt ein späteres init() nicht",
    alt: "then(function (there) { deviceRun = false; return there; });", neu: "then(function (there) { return there; });" },
  { was: "init() erbt den Geräte-Lauf", datei: M03, trifft: "während der Geräte-Prüfung",
    alt: "if ((lifted || deviceRun) && !onlyDevice", neu: "if (lifted && !onlyDevice" },
];

const kopie = mkdtempSync(join(tmpdir(), "sage-mja-"));
let gefangen = 0, offen = 0;
try {
  for (const p of [M03, M04, PROBE]) { mkdirSync(join(kopie, dirname(p)), { recursive: true }); cpSync(join(WURZEL, p), join(kopie, p)); }
  const lauf = () => {
    try { execFileSync(process.execPath, [join(kopie, PROBE)], { stdio: "pipe", timeout: 30000 }); return { rot: false, aus: "" }; }
    catch (e) { return { rot: true, aus: String(e.stdout || "") + String(e.stderr || "") }; }
  };
  if (lauf().rot) { console.log("⚠ ABBRUCH: die unversehrte Kopie ist schon ROT."); process.exit(2); }
  for (const f of FAELLE) {
    const basis = readFileSync(join(WURZEL, f.datei), "utf8");
    if (basis.split(f.alt).length !== 2) { console.log("  ⚠ TOTER ANKER: " + f.was); offen++; continue; }
    writeFileSync(join(kopie, f.datei), basis.replace(f.alt, () => f.neu), "utf8");
    const a = lauf();
    writeFileSync(join(kopie, f.datei), basis, "utf8");
    if (a.rot && a.aus.split("\n").some((z) => z.includes("ROT") && z.includes(f.trifft))) { console.log("  ✓ gefangen: " + f.was); gefangen++; }
    else { console.log("  ✗ " + (a.rot ? "falsch gefangen: " : "blind: ") + f.was + "\n" + a.aus); offen++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log("\n" + gefangen + "/" + FAELLE.length + " gefangen");
process.exit(offen ? 1 : 0);
