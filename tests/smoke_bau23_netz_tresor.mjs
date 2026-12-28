#!/usr/bin/env node
/*
 * Smoke — Modul 23: Netz-Code im Tresor der App (configure netzAblage).
 * Erfundene Codes, In-Memory-Tresor, kein Netz.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { webcrypto } from "node:crypto";
import vm from "node:vm";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const code = readFileSync(resolve(wurzel, "src/modules/23_rendezvous.js"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n + (i ? "  → " + i : "")); } };
const CODE = "ABCD-EFGH-JKLM-NPQR";
const EINST = { relay: "wss://relais.beispiel.test", code: CODE, name: "Probenetz" };
const KEY = "sbkim_netz_probe";

function speicher(anfang = {}) {
  const d = new Map(Object.entries(anfang));
  return { d, getItem: (k) => (d.has(k) ? d.get(k) : null), setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k) };
}
function tresor() {
  const t = { offen: true, wert: null, schreibFehler: false };
  t.api = {
    lesen: async () => { if (!t.offen) throw new Error("gesperrt"); return t.wert; },
    schreiben: async (v) => { if (!t.offen || t.schreibFehler) throw new Error("gesperrt"); t.wert = v; },
    entfernen: async () => { t.wert = null; },
  };
  return t;
}
function laden(ls) {
  const w = { console: { info() {}, warn() {}, log() {}, error() {} }, setTimeout, clearTimeout, TextEncoder, TextDecoder, URL,
    crypto: webcrypto, btoa, atob, localStorage: ls };
  w.window = w; w.globalThis = w;
  vm.runInNewContext(code, w);
  w.SbkimRendezvous.configure({ dbSuffix: "probe", relayClient: { configure: () => ({ ok: true }), publish: async () => ({ ok: true }), subscribe: () => () => {} } });
  return w.SbkimRendezvous;
}
const lage = (R) => R._meta.network;

let ls = speicher(), R = laden(ls);
ok(R.openNetworkStore() === null, "1a ohne netzAblage: kein Tresor im Spiel");
ok(R.saveNetwork(EINST).ok && ls.d.has(KEY), "1b ohne netzAblage wird gespeichert wie bisher");

let t = tresor(); ls = speicher(); R = laden(ls);
R.configure({ netzAblage: t.api });
ok(lage(R) === "ungueltig", "2a vor dem Öffnen ist das Netz zu, nicht öffentlich", lage(R));
const zu = R.readNetwork();
ok(zu.present === true && zu.ok === false, "2b zu ist nicht „nichts gespeichert“", JSON.stringify(zu));
ok(R.saveNetwork(EINST).ok === false, "2c zu: nichts wird gespeichert");
await R.openNetworkStore();
ok(lage(R) === "oeffentlich", "3a leerer Tresor: öffentliches Netz", lage(R));
const sv = R.saveNetwork(EINST);
ok(sv.ok && ((await sv.written) || {}).ok === true, "3b in den Tresor geschrieben");
ok(String(t.wert).includes(CODE) && ![...ls.d.values()].some((v) => v.includes("ABCD")), "3c der Code steht nur im Tresor, nicht in localStorage");
ok(R.loadNetwork() && R.loadNetwork().code === CODE, "3d wieder lesbar");
await R.applyNetwork(R.loadNetwork());
ok(lage(R) === "eigen", "3e eigenes Netz steht", lage(R));
R.closeNetworkStore();
ok(lage(R) === "ungueltig" && R.loadNetwork() === null, "4a sperren: Netz zu, Code weg aus dem Speicher des Moduls", lage(R));
t.offen = false;
const g = await R.openNetworkStore();
ok(g.ok === false && lage(R) === "ungueltig", "4b gesperrter Tresor bleibt zu", JSON.stringify(g));
t.offen = true;
await R.openNetworkStore();
ok(lage(R) === "eigen", "4c entsperren stellt das eigene Netz wieder her", lage(R));

t = tresor(); ls = speicher({ [KEY]: JSON.stringify(EINST) }); R = laden(ls);
R.configure({ netzAblage: t.api });
const m = await R.openNetworkStore();
ok(m.migrated === true && String(t.wert).includes(CODE) && !ls.d.has(KEY), "5a alter Klartext zieht in den Tresor um");
t = tresor(); t.schreibFehler = true; ls = speicher({ [KEY]: JSON.stringify(EINST) }); R = laden(ls);
R.configure({ netzAblage: t.api });
await R.openNetworkStore();
ok(ls.d.has(KEY) && lage(R) === "eigen", "5b scheitert das Schreiben, bleibt der Klartext liegen (nichts geht verloren)");

t = tresor(); ls = speicher(); R = laden(ls);
R.configure({ netzAblage: t.api });
await R.openNetworkStore();
t.schreibFehler = true;
const f = R.saveNetwork(EINST);
ok((await f.written).ok === false && R.loadNetwork() === null, "6 Schreibfehler wird gemeldet und nicht vorgetäuscht");
t.schreibFehler = false;
await R.saveNetwork(EINST).written;
R.clearNetwork();
await new Promise((r) => setTimeout(r, 10));
ok(t.wert === null && R.loadNetwork() === null, "7 Entfernen leert den Tresor");

R = laden(speicher({ [KEY]: JSON.stringify(EINST) }));
R.configure({ netzAblage: { lesen: async () => null } });
await R.openNetworkStore();
ok(lage(R) === "ungueltig", "8 unbrauchbare Ablage sperrt", lage(R));

console.log(`\n== Ergebnis: ${pass} ok, ${fail} FAIL ==`);
process.exit(fail ? 1 : 0);
