// Modul 01: gleichzeitiges Öffnen, Heben und Lesen, auch aus zwei Fenstern.
// Die Reihenfolge ist erzwungen: „Fenster" = zweite Modul-Instanz auf derselben
// IndexedDB; ein Haken läuft unmittelbar VOR einem bestimmten open().
import "fake-indexeddb/auto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const quelle = readFileSync(resolve(wurzel, "src/modules/01_storage.js"), "utf8");
const idb = globalThis.indexedDB;
let pass = 0, fail = 0;
function ok(cond, label, got) {
  if (cond) { pass++; console.log("  ✓ " + label); }
  else { fail++; console.log("  ✗ ROT: " + label + "  | got: " + got); }
}
const kurz = (e) => (e && e.message) || String(e);
const versuch = (p) => Promise.resolve(p).then((v) => ({ v }), (e) => ({ e }));
const frist = (p, ms = 9000) => Promise.race([versuch(p), new Promise((r) => setTimeout(() => r({ e: new Error("hängt") }), ms))]);
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

function fenster({ suffix, vorOpen, zeit = (ms) => ms } = {}) {
  const w = suffix ? { SBKIM_DB_SUFFIX: suffix } : {};
  const geloescht = [];
  const eigene = {
    open(name, v) { if (vorOpen) vorOpen(name, v); return v === undefined ? idb.open(name) : idb.open(name, v); },
    deleteDatabase(name) { geloescht.push(name); return idb.deleteDatabase(name); },
  };
  new Function("window", "indexedDB", "navigator", "console", "setTimeout", quelle)(
    w, eigene, {}, { info() {}, warn() {} }, (f, ms) => setTimeout(f, zeit(ms)));
  return { S: w.SbkimStorage, geloescht };
}
function roh(name, v, upgrade, halten) {
  return new Promise((res, rej) => {
    const r = idb.open(name, v);
    r.onupgradeneeded = () => upgrade && upgrade(r.result);
    r.onsuccess = () => { if (!halten) r.result.close(); res(r.result); };
    r.onerror = () => rej(r.error);
  });
}
const stores = async (name) => { const db = await roh(name); return { v: db.version, namen: [...db.objectStoreNames] }; };

// 1 Lesen und Schreiben, während ensureStore die Version hebt.
{
  const { S } = fenster({ suffix: "w1" });
  await S.init();
  await S.put("sbkim_keys", "main", { a: 1 });
  const heben = S.ensureStore("sbkim_neu");
  await warte(10);
  const [g, p, h] = await Promise.all([frist(S.get("sbkim_keys", "main")), frist(S.put("sbkim_spore", "x", 7)), frist(heben)]);
  ok(!g.e && g.v && g.v.a === 1, "1a Lesen während des Hebens", kurz(g.e || g.v));
  ok(!p.e && (await S.get("sbkim_spore", "x")) === 7, "1b Schreiben während des Hebens", kurz(p.e));
  ok(!h.e && S._meta.dbVersion === 5, "1c der neue Store steht, eine Version höher", kurz(h.e) + " v" + S._meta.dbVersion);
}
// 2 Ein anderes Fenster hebt zwischen Nachsehen und Öffnen.
{
  await fenster({ suffix: "w2" }).S.init();
  let einmal = 0;
  const { S } = fenster({ suffix: "w2", vorOpen(name, v) { if (v === 4 && !einmal++) roh(name, 5, (db) => db.createObjectStore("sbkim_fremd")); } });
  const r = await frist(S.init());
  ok(!r.e && einmal === 1 && S._meta.dbVersion === 5, "2 anderes Fenster hebt beim Öffnen: es wird neu geöffnet", kurz(r.e) + " v" + S._meta.dbVersion);
}
// 3/4 Ein anderes Fenster vergibt dieselbe oder eine höhere Nummer.
for (const [nr, bis, was] of [["3", 5, "dieselbe Nummer"], ["4", 7, "eine höhere Nummer"]]) {
  let einmal = 0;
  const { S } = fenster({ suffix: "w" + nr, vorOpen(name, v) {
    if (v === 5 && !einmal++) roh(name, bis, (db) => db.createObjectStore("sbkim_fremd"));
  } });
  await S.init();
  const r = await frist(S.ensureStore("sbkim_eigen"));
  const da = await stores("sbkim_w" + nr);
  ok(!r.e && einmal === 1 && da.namen.includes("sbkim_eigen") && da.namen.includes("sbkim_fremd"), nr + "a anderes Fenster vergibt " + was + ": beide Stores da", kurz(r.e) + " " + JSON.stringify(da));
  const p = await frist((async () => S.put("sbkim_eigen", "k", 1))());
  ok(!p.e, nr + "b und er ist beschreibbar", kurz(p.e));
}
// 5 Ein gescheitertes Öffnen bleibt nicht stehen.
{
  let kaputt = true;
  const { S } = fenster({ suffix: "w5", vorOpen() { if (kaputt) throw new Error("gerade nicht"); } });
  const a = await frist(S.init());
  kaputt = false;
  const b = await frist(S.put("sbkim_keys", "main", 1));
  ok(a.e && !b.e, "5 nach einem gescheiterten Öffnen klappt der nächste Aufruf", kurz(b.e));
}
// 6 Nach dem Schließen durch ein anderes Fenster bleibt der gewählte Name.
{
  const { S } = fenster();
  await S.init({ dbSuffix: "w6" });
  await roh("sbkim_w6", 5, (db) => db.createObjectStore("sbkim_fremd"));
  await warte(20);
  await S.put("sbkim_keys", "main", "hier");
  const namen = (await idb.databases()).map((d) => d.name);
  ok(S._meta.dbName === "sbkim_w6" && !namen.includes("sbkim"), "6 nichts landet im geteilten Topf", S._meta.dbName + " " + namen);
}
// 7 Zwei Fenster legen die Ablage zugleich an; das langsame löscht nichts.
{
  const langsam = fenster({ suffix: "w7", zeit: (ms) => (ms === 50 ? 500 : ms) });
  const a = frist(langsam.S.init());
  await warte(100);
  const schnell = fenster({ suffix: "w7" });
  await schnell.S.init();
  await schnell.S.put("sbkim_keys", "main", "Schlüssel");
  await a;
  const da = await frist(langsam.S.get("sbkim_keys", "main"));
  ok(da.v === "Schlüssel" && langsam.geloescht.length === 0, "7 der Schlüssel des schnelleren Fensters bleibt", kurz(da.e || da.v) + " gelöscht:" + langsam.geloescht.length);
}
// 8 update: lesen und schreiben in einem Zug.
{
  const a = fenster({ suffix: "w8" }).S, b = fenster({ suffix: "w8" }).S;
  await a.init(); await b.init();
  const plus = async (S) => S.update("sbkim_doku_meta", "n", (n) => (n || 0) + 1);
  await Promise.all(Array.from({ length: 60 }, (_, i) => plus(i % 2 ? a : b)));
  ok((await a.get("sbkim_doku_meta", "n")) === 60, "8a zwei Fenster zählen gleichzeitig: nichts geht verloren", await a.get("sbkim_doku_meta", "n"));
  const alt = await a.update("sbkim_doku_meta", "n", () => undefined);
  const wirft = await versuch(a.update("sbkim_doku_meta", "n", () => { throw new Error("nein"); }));
  ok(alt === 60 && wirft.e && wirft.e.message === "nein" && (await b.get("sbkim_doku_meta", "n")) === 60, "8b undefined oder Fehler: der Wert bleibt", alt + " " + kurz(wirft.e));
}
// 9 Ein anderes Fenster braucht einen Augenblick zum Schließen.
{
  const { S } = fenster({ suffix: "w9" });
  await S.init();
  const fremd = await roh("sbkim_w9", undefined, null, true);
  setTimeout(() => fremd.close(), 400);
  const r = await frist(S.ensureStore("sbkim_neu"));
  ok(!r.e, "9 kurz blockiert ist nicht gescheitert", kurz(r.e));
}
// 10 Zwei Fenster legen gleichzeitig je sechs Stores an und lesen dabei.
{
  const a = fenster({ suffix: "w10" }).S, b = fenster({ suffix: "w10" }).S;
  const alle = [];
  for (let i = 0; i < 6; i++) for (const [S, n] of [[a, "a"], [b, "b"]]) {
    alle.push(frist(S.ensureStore("sbkim_" + n + i), 20000), frist(S.put("sbkim_keys", n + i, i), 20000), frist(S.get("sbkim_keys", n + i), 20000));
  }
  const r = (await Promise.all(alle)).filter((x) => x.e);
  const da = await stores("sbkim_w10");
  ok(r.length === 0 && [0, 1, 2, 3, 4, 5].every((i) => da.namen.includes("sbkim_a" + i) && da.namen.includes("sbkim_b" + i)), "10 Gedränge aus zwei Fenstern: kein Fehler, alle Stores da", r.map((x) => kurz(x.e)).slice(0, 3).join(" | ") + JSON.stringify(da));
  ok((await a.all("sbkim_keys")).length === 12, "10b alle Einträge da", (await a.all("sbkim_keys")).length);
}

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
