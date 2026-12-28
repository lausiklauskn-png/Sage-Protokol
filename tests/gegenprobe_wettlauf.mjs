/*
 * Gegenprobe zu den vier Wettlauf-Proben (Modul 01, 02, 03, 23): je Fall EIN
 * Fehler in einer Wegwerf-Kopie, gefangen nur mit der roten Zeile seiner Zusicherung.
 * Lauf: node tests/gegenprobe_wettlauf.mjs [Teil eines Namens]
 */
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, cpSync, symlinkSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const M1 = "src/modules/01_storage.js", M2 = "src/modules/02_spore.js", M3 = "src/modules/03_embedding.js", M23 = "src/modules/23_rendezvous.js";
const P1 = "tests/smoke_bau01_oeffnen_wettlauf.mjs", P2 = "tests/smoke_bau02_eine_kennung.mjs", P3 = "tests/smoke_bau03_ja_bleibt.mjs", P23 = "tests/smoke_bau23_modell_spaeter.mjs";

const FAELLE = [
  { was: "01 Wartende öffnen selbst", datei: M1, probe: P1, trifft: "1a Lesen während des Hebens", noch: [["nr >= MAX_VERSUCHE) throw err;\n      return pause(nr).then(function () { return openWithRetry", "true) throw err;\n      return pause(nr).then(function () { return openWithRetry"]],
    alt: "    dbPromise = waiting;\n", neu: "    dbPromise = null;\n" },
  { was: "01 kein zweites Öffnen", datei: M1, probe: P1, trifft: "2 anderes Fenster hebt beim Öffnen",
    alt: "if (!isVersionRace(err) || nr >= MAX_VERSUCHE) throw err;", neu: "throw err;" },
  { was: "01 fehlender Store gilt als angelegt", datei: M1, probe: P1, trifft: "3a anderes Fenster vergibt dieselbe Nummer",
    alt: "if (!newDb.objectStoreNames.contains(storeName)) {", neu: "if (false) {" },
  { was: "01 höhere Nummer ist ein Fehler", datei: M1, probe: P1, trifft: "4a anderes Fenster vergibt eine höhere Nummer",
    alt: "if (isVersionRace(err) && nr < MAX_VERSUCHE) return again();", neu: "" },
  { was: "01 gescheitertes Öffnen bleibt stehen", datei: M1, probe: P1, trifft: "5 nach einem gescheiterten Öffnen",
    alt: "    opening.then(null, function () { if (dbPromise === opening) dbPromise = null; });\n", neu: "    opening.then(null, function () {});\n" },
  { was: "01 zurück in den geteilten Topf", datei: M1, probe: P1, trifft: "6 nichts landet im geteilten Topf",
    alt: "explicitSuffix !== null ? explicitSuffix : dbNameInUse", neu: "explicitSuffix !== null ? explicitSuffix : DB_NAME_DEFAULT" },
  { was: "01 leere DB wird gelöscht", datei: M1, probe: P1, trifft: "7 der Schlüssel des schnelleren Fensters bleibt",
    alt: "          openFreshAtDbVersion(name, resolve, reject);\n        });", neu: "          (wasCreated ? deleteDb(name) : Promise.resolve()).then(function () { openFreshAtDbVersion(name, resolve, reject); }, reject);\n        });" },
  { was: "01 update in zwei Zügen", datei: M1, probe: P1, trifft: "8a zwei Fenster zählen",
    alt: "    return beginTx(storeName, \"readwrite\").then(function (h) {\n      return new Promise(function (resolve, reject) {\n        var tx", neu: "    return get(storeName, key).then(function (alt) { var n = fn(alt); return n === undefined ? alt : put(storeName, key, n).then(function () { return n; }); });\n    return beginTx(storeName, \"readwrite\").then(function (h) {\n      return new Promise(function (resolve, reject) {\n        var tx" },
  { was: "01 blockiert heißt gescheitert", datei: M1, probe: P1, trifft: "9 kurz blockiert",
    alt: "setTimeout(giveUp, BLOCKED_WARTE_MS)", neu: "giveUp()" },
  { was: "02 keine gemeinsame Zusage, kein Vorrang", datei: M2, probe: P2, trifft: "1a gleichzeitige Aufrufe", noch: [["return there ? undefined : row;", "return row;"]],
    alt: "    var running = creating.get(slotKey);", neu: "    var running = null;" },
  { was: "02 der spätere Schlüssel überschreibt", datei: M2, probe: P2, trifft: "2a der zuerst gespeicherte",
    alt: "return there ? undefined : row;", neu: "return row;" },
  { was: "02 der eigene Schlüssel gilt trotzdem", datei: M2, probe: P2, trifft: "2a der zuerst gespeicherte",
    alt: "if (!samePublicKey(kept && kept.publicKey, publicKeyJwk)) {", neu: "if (false) {" },
  { was: "02 betroffene Geräte bleiben", datei: M2, probe: P2, trifft: "3a betroffenes Gerät",
    alt: "return await matchSporeToKey(slotKey, stored.sporeJson);", neu: "return stored.sporeJson;" },
  { was: "02 Angaben gehen verloren", datei: M2, probe: P2, trifft: "3b alle Angaben",
    alt: "      delete unsigned.signature;\n", neu: "      delete unsigned.signature; delete unsigned.stammCategories;\n" },
  { was: "02 gesunde Karte wird neu geschrieben", datei: M2, probe: P2, trifft: "4 gesunde Kennung",
    alt: "      if (samePublicKey(row.publicKey, spore.publicKey)) return spore;\n", neu: "" },
  { was: "02 unklare Karte wird angefasst", datei: M2, probe: P2, trifft: "5b Karte ohne Schlüsselangabe",
    alt: "      if (!spore.publicKey || typeof spore.publicKey.x !== \"string\") return spore;\n", neu: "" },
  { was: "02 neuere Karte wird überschrieben", datei: M2, probe: P2, trifft: "6 die neuere Karte",
    alt: "return now && now.sporeJson && now.sporeJson.signature === spore.signature ? wrap : undefined;", neu: "return wrap;" },
  { was: "02 alter Schlüssel bleibt gemerkt", datei: M2, probe: P2, trifft: "7a das erste Fenster folgt",
    alt: "cached.publicKeyJwk))) identityCache.delete(slotKey);", neu: "cached.publicKeyJwk))) {}" },
  { was: "02 Sicherung ungerichtet", datei: M2, probe: P2, trifft: "8 in der Sicherung",
    alt: "    await getOwnSpore(slotKey); // eine unpassende Spore vorher richten\n", neu: "" },
  { was: "03 bestätigtes Laden wird verworfen", datei: M3, probe: P3, trifft: "1 ladeMitJa()",
    alt: "!onlyDevice && !confirmed && pipePromise", neu: "!onlyDevice && pipePromise" },
  { was: "03 reload() gilt nicht als bestätigt", datei: M3, probe: P3, trifft: "1 reload()",
    alt: "return onlyDevice ? startLoading() : loadConfirmed();", neu: "return startLoading();" },
  { was: "03 das Ja hebt die Sperre auf Dauer auf", datei: M3, probe: P3, trifft: "2 das Ja gilt für dieses Laden",
    alt: "        mayLoad = true;\n", neu: "        mayLoad = true; onlyDevice = false;\n" },
  { was: "03 unter der Sperre keine Frage", datei: M3, probe: P3, trifft: "3a nach „nur vom Gerät“",
    alt: "      if (typeof global.confirm !== \"function\" ||", neu: "      if (onlyDevice || typeof global.confirm !== \"function\" ||" },
  { was: "03 der fremde Fehler kommt durch", datei: M3, probe: P3, trifft: "4a scheitert es",
    alt: "      return waiting.then(noop, function () { return ensureLoaded(); });", neu: "      return waiting;" },
  { was: "03 nach dem Scheitern lädt es von selbst", datei: M3, probe: P3, trifft: "4a scheitert es",
    alt: "        mayLoad = false;\n        if (confirmed === mine)", neu: "        mayLoad = true;\n        if (confirmed === mine)" },
  { was: "03 reload() vergisst das Ja", datei: M3, probe: P3, trifft: "5 reload() mittendrin",
    alt: "    if (confirmed) return startLoading();\n", neu: "    mayLoad = false;\n" },
  { was: "03 nach einem Ausfall gilt das Ja nicht", datei: M3, probe: P3, trifft: "6 nach einem Ausfall",
    alt: "      outages = 0;\n      mustBeLocal = false;\n      return loadConfirmed()", neu: "      return loadConfirmed()" },
  { was: "03 jedes Laden gilt als bestätigt", datei: M3, probe: P3, trifft: "7 ein Laden ohne Ja",
    alt: "    if (opts && opts.nurVomGeraet === false) return loadConfirmed();", neu: "    if (!onlyDevice) return loadConfirmed();" },
  { was: "23 Korpus nur beim Einschalten", datei: M23, probe: P23, trifft: "2 Modell später geladen",
    alt: "            await ensureAnswerCorpus(true);", neu: "            " },
  { was: "23 jede Frage baut selbst", datei: M23, probe: P23, trifft: "4 zwei Fragen zugleich",
    alt: "    if (corpusRun && corpusRun.provider === provider) return corpusRun.promise;\n", neu: "" },
  { was: "23 der Korpus der App wird ersetzt", datei: M23, probe: P23, trifft: "5 ein von der App",
    alt: "return !!(beiAntwort && m._meta", neu: "return !!(false && m._meta" },
  { was: "23 gesperrt wird trotzdem angemeldet", datei: M23, probe: P23, trifft: "6 während des Bauens gesperrt",
    alt: "      if (beiAntwort && !(await darfGeradeAntworten())) return; // inzwischen gesperrt\n", neu: "" },
];

const kopie = mkdtempSync(join(tmpdir(), "sage-wettlauf-"));
const nur = process.argv[2] || "";
let gefangen = 0, offen = 0, zahl = 0;
try {
  for (const p of [M1, M2, M3, M23, P1, P2, P3, P23]) { mkdirSync(join(kopie, dirname(p)), { recursive: true }); cpSync(join(WURZEL, p), join(kopie, p)); }
  symlinkSync(join(WURZEL, "node_modules"), join(kopie, "node_modules"));
  const lauf = (p) => { const r = spawnSync(process.execPath, [join(kopie, p)], { encoding: "utf8", timeout: 120000 }); return { rot: r.status !== 0, aus: r.stdout + r.stderr }; };
  for (const p of [P1, P2, P3, P23]) if (lauf(p).rot) { console.log("⚠ ABBRUCH: " + p + " ist schon in der unversehrten Kopie ROT."); process.exit(2); }
  for (const f of FAELLE) {
    if (!f.was.includes(nur)) continue;
    zahl++;
    const basis = readFileSync(join(WURZEL, f.datei), "utf8");
    let text = basis, tot = false;
    for (const [alt, neu] of [[f.alt, f.neu], ...(f.noch || [])]) {
      if (text.split(alt).length !== 2) { tot = true; break; }
      text = text.replace(alt, () => neu);
    }
    if (tot) { console.log("  ⚠ TOTER ANKER: " + f.was); offen++; continue; }
    writeFileSync(join(kopie, f.datei), text, "utf8");
    const a = lauf(f.probe);
    writeFileSync(join(kopie, f.datei), basis, "utf8");
    if (a.rot && a.aus.split("\n").some((z) => z.includes("ROT") && z.includes(f.trifft))) { console.log("  ✓ gefangen: " + f.was); gefangen++; }
    else { console.log("  ✗ " + (a.rot ? "falsch gefangen: " : "blind: ") + f.was + "\n" + a.aus.slice(-1500)); offen++; }
  }
} finally { rmSync(kopie, { recursive: true, force: true }); }
console.log("\n" + gefangen + "/" + zahl + " gefangen");
process.exit(offen ? 1 : 0);
