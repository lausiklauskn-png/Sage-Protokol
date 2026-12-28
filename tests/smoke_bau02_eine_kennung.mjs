// Modul 02: je Slot genau ein Schlüssel, auch bei gleichzeitigen Aufrufen und aus
// zwei Fenstern; betroffene Geräte werden gerichtet, gesunde nie angefasst.
// Schlüssel entstehen im Lauf, alle Angaben sind erfunden.
import "fake-indexeddb/auto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lies = (n) => readFileSync(resolve(wurzel, "src/modules/" + n + ".js"), "utf8");
const Q1 = lies("01_storage"), Q2 = lies("02_spore");
let pass = 0, fail = 0;
function ok(cond, label, got) {
  if (cond) { pass++; console.log("  ✓ " + label); }
  else { fail++; console.log("  ✗ ROT: " + label + "  | got: " + got); }
}
const versuch = (f) => Promise.resolve().then(f).then((v) => ({ v }), (e) => ({ e }));
const META = { domain: "Probe", nodeType: "hybrid", endpoint: "https://example.org/", nodeName: "Erfundener Knoten",
  domainDescription: "Beschreibung", domainKeywords: ["eins", "zwei"], stammCategories: ["a"], embeddingSource: "content", embeddingVersion: 3,
  snippetVectors: [{ vec: Array.from({ length: 384 }, (_, i) => i / 384), text: "Satz" }] };

// Ein Fenster: eigene Modul-Instanzen, dieselbe Datenbank. vorSchluessel läuft vor
// dem Erzeugen eines Schlüssels, vorUpdate vor SbkimStorage.update.
function fenster(suffix, { vorSchluessel, vorUpdate } = {}) {
  const subtle = new Proxy(crypto.subtle, { get(t, k) {
    if (k === "generateKey" && vorSchluessel) return async (...a) => { await vorSchluessel(); return t.generateKey(...a); };
    return typeof t[k] === "function" ? t[k].bind(t) : t[k];
  } });
  const w = { SBKIM_DB_SUFFIX: suffix, btoa, atob, crypto: { subtle, getRandomValues: (a) => crypto.getRandomValues(a) } };
  const still = { info() {}, warn() {} };
  new Function("window", "navigator", "console", Q1)(w, {}, still);
  const geschrieben = [];
  const S = w.SbkimStorage;
  for (const n of ["put", "update"]) {
    const echt = S[n];
    if (!echt) continue;
    S[n] = async function (store, key, x) {
      if (n === "update" && vorUpdate) await vorUpdate(store, key);
      if (n === "put") { geschrieben.push(store); return echt(store, key, x); }
      return echt(store, key, (alt) => { const neu = x(alt); if (neu !== undefined) geschrieben.push(store); return neu; });
    };
  }
  new Function("window", "console", Q2)(w, still);
  return { S, K: w.SbkimSpore, geschrieben };
}
// Passt alles zusammen? Karte gültig, Karte = Kennung, Unterschrift prüfbar.
async function stimmig(K) {
  const spore = await K.getOwnSpore(), id = await K.getNodeId(), z = { frage: 1 };
  const sig = await K.signDetached(z);
  const echt = (await K.verifyForeignSpore(spore)).valid, passt = spore.id === id, unterschrift = await K.verifyDetached(z, sig, spore.publicKey);
  return { alles: echt && passt && unterschrift, wie: JSON.stringify({ echt, passt, unterschrift }), id, spore };
}

// 1 Ein Fenster, alles gleichzeitig.
{
  const { K, S } = fenster("k1");
  const r = await versuch(() => Promise.all([K.getOrCreateIdentity(), K.generateOwnSpore(META), K.getOrCreateIdentity("main"), K.generateOwnSpore(META)]));
  const ids = r.v ? new Set([r.v[0].nodeId, r.v[1].id, r.v[2].nodeId, r.v[3].id]) : new Set();
  ok(ids.size === 1, "1a gleichzeitige Aufrufe: eine Kennung", r.e ? r.e.message : ids.size);
  const st = await versuch(() => stimmig(K));
  ok(st.v && st.v.alles, "1b Karte, Schlüssel und Unterschrift passen", st.e ? st.e.message : st.v.wie);
  const neu = await stimmig(fenster("k1").K);
  ok(neu.alles && ids.has(neu.id), "1c auch nach dem Neuladen", neu.wie);
  ok((await S.all("sbkim_keys")).length === 1, "1d ein Schlüssel gespeichert");
  const zwei = await Promise.all([K.getOrCreateIdentity("zweite"), K.getOrCreateIdentity("dritte")]);
  ok(zwei[0].nodeId !== zwei[1].nodeId, "1e verschiedene Slots bekommen verschiedene Schlüssel");
}
// 2 Zwei Fenster: B legt fertig an, während A noch seinen Schlüssel erzeugt.
{
  const B = fenster("k2");
  let bId, einmal = 0;
  const A = fenster("k2", { vorSchluessel: async () => { if (!einmal++) bId = (await B.K.generateOwnSpore(META)).id; } });
  const a = await versuch(() => A.K.getOrCreateIdentity());
  ok(a.v && a.v.nodeId === bId, "2a der zuerst gespeicherte Schlüssel gilt für beide", a.e ? a.e.message : a.v.nodeId + " " + bId);
  const x = await versuch(() => stimmig(A.K)), y = await versuch(() => stimmig(B.K));
  ok(x.v && y.v && x.v.alles && y.v.alles && x.v.id === y.v.id, "2b beide Fenster passen zusammen", JSON.stringify([x.v && x.v.wie, y.v && y.v.wie]));
}
// 3 Betroffenes Gerät: Karte vom einen, gespeichert der andere Schlüssel.
async function kaputt(suffix) {
  const w = fenster(suffix), fremd = fenster(suffix + "x");
  const alteKarte = await w.K.generateOwnSpore(META);
  await fremd.K.getOrCreateIdentity();
  const schluessel = await fremd.S.get("sbkim_keys", "main");
  await w.S.put("sbkim_keys", "main", schluessel);
  await w.S.put("sbkim_siblings_main", "nachbar", { nodeId: "nachbar" });
  return { alteKarte, schluessel };
}
{
  const { alteKarte, schluessel } = await kaputt("k3");
  const w = fenster("k3");
  const st = await stimmig(w.K);
  ok(st.alles && st.id !== alteKarte.id, "3a betroffenes Gerät wird gerichtet", st.wie);
  const ohne = (o) => { const { id, publicKey, signature, createdAt, ...rest } = o; return JSON.stringify(rest); };
  ok(ohne(st.spore) === ohne(alteKarte), "3b alle Angaben der Karte bleiben", ohne(st.spore).slice(0, 120));
  ok(JSON.stringify(await w.S.get("sbkim_keys", "main")) === JSON.stringify(schluessel) && (await w.S.all("sbkim_siblings_main")).length === 1, "3c Schlüssel und Bekannte bleiben unberührt");
  const nochmal = await w.K.getOwnSpore();
  ok(nochmal.signature === st.spore.signature && w.geschrieben.filter((s) => s === "sbkim_spore").length === 1, "3d gerichtet wird genau einmal", w.geschrieben.join());
}
// 4 Gesundes Gerät: kein einziges Schreiben.
{
  const vorher = await fenster("k4").K.generateOwnSpore(META);
  const w = fenster("k4");
  for (let i = 0; i < 3; i++) await w.K.getOwnSpore();
  const nachher = await w.K.getOwnSpore();
  ok(JSON.stringify(nachher) === JSON.stringify(vorher) && w.geschrieben.length === 0, "4 gesunde Kennung wird nicht angefasst", w.geschrieben.join());
}
// 5 Unklare Lage: liegen lassen.
{
  const w0 = fenster("k5"), karte = await w0.K.generateOwnSpore(META);
  await w0.S.del("sbkim_keys", "main");
  const w = fenster("k5"), r = await w.K.getOwnSpore();
  ok(r.signature === karte.signature && w.geschrieben.length === 0 && (await w.S.all("sbkim_keys")).length === 0, "5a ohne Schlüssel: Karte bleibt, kein neuer Schlüssel", w.geschrieben.join());
  await w0.K.getOrCreateIdentity("anderer");
  await w0.S.put("sbkim_spore", "anderer", { nodeId: "x", sporeJson: { id: "x" }, signature: "" });
  const v = fenster("k5"), s = await v.K.getOwnSpore("anderer");
  ok(s.id === "x" && v.geschrieben.length === 0, "5b Karte ohne Schlüsselangabe bleibt liegen", JSON.stringify(s));
}
// 6 Während gerichtet wird, schreibt ein anderes Fenster eine richtige Karte.
{
  await kaputt("k6");
  const B = fenster("k6");
  let von_b, einmal = 0;
  const A = fenster("k6", { vorUpdate: async (store) => { if (store === "sbkim_spore" && !einmal++) von_b = await B.K.generateOwnSpore({ ...META, nodeName: "Neuer Name" }); } });
  const r = await A.K.getOwnSpore();
  ok(einmal === 1 && von_b && r.signature === von_b.signature && (await A.S.get("sbkim_spore", "main")).signature === von_b.signature, "6 die neuere Karte wird nicht überschrieben", r.nodeName);
}
// 7 Ein anderes Fenster spielt eine Sicherung mit anderem Schlüssel ein.
{
  const quelle = fenster("k7q");
  await quelle.K.generateOwnSpore(META);
  const sicherung = await quelle.K.exportBackup("erfundenes-passwort");
  const A = fenster("k7"), B = fenster("k7");
  await A.K.generateOwnSpore(META);
  await B.K.importBackup(sicherung, "erfundenes-passwort", { force: true });
  const vor = A.geschrieben.length;
  const st = await stimmig(A.K);
  ok(st.alles && st.id === (await quelle.K.getNodeId()) && A.geschrieben.length === vor, "7a das erste Fenster folgt dem neuen Schlüssel und schreibt nichts", st.wie + A.geschrieben.slice(vor));
  const karte = await A.K.generateOwnSpore(META);
  ok(karte.id === st.id, "7b auch eine neue Karte trägt ihn", karte.id);
}
// 8 Sicherung eines betroffenen Geräts.
{
  await kaputt("k8");
  const s = await versuch(() => fenster("k8").K.exportBackup("erfundenes-passwort"));
  const Z = fenster("k8z");
  await Z.K.importBackup(s.v, "erfundenes-passwort");
  const roh = await Z.S.get("sbkim_spore", "main"), id = await Z.K.getNodeId();
  ok(roh.sporeJson.id === id && roh.nodeId === id, "8 in der Sicherung passen Karte und Schlüssel", roh.sporeJson.id + " " + id);
}

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
