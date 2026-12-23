#!/usr/bin/env node
/*
 * Smoke — Modul 23 „Aufräumen": nur der eigene Service Worker, nur eigene Vorräte.
 * Nachbar-Vorräte und fremde Worker bleiben (BAUREGELN § 5a). Alle Namen erfunden.
 * Aufruf: node tests/smoke_bau23_aufraeumen_nur_eigenes.mjs · Exit 0 = grün.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const code = readFileSync(resolve(wurzel, "src/modules/23_rendezvous.js"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n); } };

async function lauf(praefix, fach) {
  const weg = { sw: [], cache: [], db: [] };
  const reg = (scope) => ({ scope, unregister: async () => { weg.sw.push(scope); return true; } });
  const fenster = {
    URL, console, setTimeout, clearTimeout,
    indexedDB: { deleteDatabase: (n) => { weg.db.push(n); const q = {}; setTimeout(() => q.onsuccess && q.onsuccess(), 0); return q; } },
    location: { href: "https://beispiel.test/eins/index.html" },
    navigator: { serviceWorker: { getRegistrations: async () => [
      reg("https://beispiel.test/eins/"), reg("https://beispiel.test/zwei/"), reg("https://beispiel.test/")] } },
    caches: { keys: async () => ["eins-v1", "eins-modell", "zwei-v1", "drei-v4"],
      delete: async (k) => { weg.cache.push(k); return true; } },
  };
  if (praefix !== undefined) fenster.SBKIM_VORRAT_PRAEFIX = praefix;
  fenster.window = fenster; fenster.globalThis = fenster;
  vm.runInNewContext(code, fenster);
  const r = await fenster.SbkimRendezvous.cleanupSharedOrigin(fach ? { dbSuffix: fach } : {});
  return { r, weg };
}

const a = await lauf("eins-");
ok(a.weg.sw.join() === "https://beispiel.test/eins/", "1 nur der eigene Worker wird abgemeldet");
ok(a.weg.cache.join() === "eins-v1,eins-modell", "2 nur Vorräte mit eigenem Namensanfang");
ok(a.r.swUnregistered === 1 && a.r.cachesDeleted === 2, "3 die Zählung stimmt");
const b = await lauf(undefined);
ok(b.weg.cache.length === 0, "4 ohne Vorrats-Namen wird kein Vorrat gelöscht");
ok(b.r.notes.some((n) => n.includes("SBKIM_VORRAT_PRAEFIX")), "5 und das wird gesagt");
const c = await lauf(["eins-", "drei-"]);
ok(c.weg.cache.join() === "eins-v1,eins-modell,drei-v4", "6 auch eine Liste gilt");
const d = await lauf([""]);
ok(d.weg.cache.length === 0, "7 ein leerer Name trifft nicht alles");

ok(a.weg.db.length === 0 && a.r.dbKept === true && a.r.dbDeleted === false, "8 ohne eigenes dbSuffix bleibt die geteilte DB");
const e = await lauf("eins-", "eins");
ok(e.weg.db.join() === "sbkim" && e.r.dbDeleted === true, "9 mit eigenem dbSuffix wird der Alt-Topf geleert");

console.log(`\n== Ergebnis: ${pass} ok, ${fail} FAIL ==`);
process.exit(fail ? 1 : 0);
