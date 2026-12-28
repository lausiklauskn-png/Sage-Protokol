#!/usr/bin/env node
/*
 * Smoke — Modul 23: eine im eigenen Netz begonnene Antwort geht nie unverschlüsselt
 * hinaus, auch wenn das Netz währenddessen wechselt. Erfundener Code, In-Memory-Relais.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { webcrypto } from "node:crypto";
import vm from "node:vm";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const code = readFileSync(resolve(wurzel, "src/modules/23_rendezvous.js"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n + (i !== undefined ? "  → " + i : "")); } };
const warte = (ms = 60) => new Promise((r) => setTimeout(r, ms));
const CODE = "ABCD-EFGH-JKLM-NPQR", ICH = "eigene-kennung-erfunden";
const enc = new TextEncoder();
const roh = await webcrypto.subtle.importKey("raw", enc.encode(CODE.replace(/-/g, "")), "PBKDF2", false, ["deriveKey"]);
const key = await webcrypto.subtle.deriveKey({ name: "PBKDF2", salt: enc.encode("sbkim-netz-schluessel-v1"), iterations: 150000, hash: "SHA-256" },
  roh, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
async function umschlag(obj, tag) {
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await webcrypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(tag) }, key, enc.encode(JSON.stringify(obj))));
  return JSON.stringify({ v: 1, iv: Buffer.from(iv).toString("base64"), ct: Buffer.from(ct).toString("base64") });
}

async function lauf(wann) {
  const gesendet = []; let lauscher = null, tag = null, R = null, n = 0;
  const wechsel = () => R.setNetwork(null);
  const w = { console: { info() {}, warn() {}, log() {}, error() {} }, setTimeout, clearTimeout, TextEncoder, TextDecoder, URL,
    crypto: webcrypto, btoa, atob };
  w.window = w; w.globalThis = w;
  vm.runInNewContext(code, w);
  R = w.SbkimRendezvous;
  R.configure({
    nodeName: "Probe", canAnswer: () => true,
    relayClient: { publish: async (e) => { gesendet.push(e); return { ok: true }; }, subscribe: (f, h) => { tag = f["#t"][0]; lauscher = h; return () => { lauscher = null; }; } },
    spore: { getOwnSpore: async () => ({ id: ICH }), getNodeId: async () => ICH,
      signDetached: async () => { if (wann === "unterschreiben" && n) await wechsel(); return "unterschrift-erfunden"; } },
    match: { queryLocal: async (t) => { if (t !== "aufwärmen" && wann === "suchen") await wechsel(); return [{ label: "Geheime-Akte.pdf", score: 0.9 }]; } },
  });
  await R.setNetwork({ code: CODE });
  const r = await R.enableAnswering();
  const hoer = lauscher;
  const content = await umschlag({ kind: "sbkim-query", qid: "q1", toNodeId: ICH, fromNodeId: "fremde-kennung", text: "Rechnung" }, tag);
  const vorher = gesendet.length; n = 1;
  if (wann === "empfangen") { hoer({ content }); await wechsel(); }
  else hoer({ content });
  await warte(150);
  const neu = gesendet.slice(vorher);
  return { r, klar: neu.filter((e) => String(e.content).includes("Geheime-Akte")).length, anzahl: neu.length, neu };
}

let a = await lauf("nie");
ok(a.r.ok && a.anzahl === 1 && a.klar === 0 && JSON.parse(a.neu[0].content).ct, "1 im eigenen Netz: eine verschlüsselte Antwort", a.anzahl + " klar " + a.klar);
for (const [nr, wann, name] of [["2", "empfangen", "beim Empfang"], ["3", "suchen", "während der Suche"], ["4", "unterschreiben", "während des Unterschreibens"]]) {
  a = await lauf(wann);
  ok(a.klar === 0 && a.anzahl === 0, nr + " Netzwechsel " + name + ": nichts geht hinaus", a.anzahl + " klar " + a.klar);
}

console.log(`\n== Ergebnis: ${pass} ok, ${fail} FAIL ==`);
process.exit(fail ? 1 : 0);
