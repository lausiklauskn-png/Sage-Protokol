#!/usr/bin/env node
/*
 * Smoke — Modul 23: eine gesperrte App antwortet nicht (configure canAnswer).
 * In-Memory-Relais, erfundene Kennungen, kein Netz.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const code = readFileSync(resolve(wurzel, "src/modules/23_rendezvous.js"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log("  ok   " + n); } else { fail++; console.log("  FAIL " + n + (i ? "  → " + i : "")); } };
const warte = () => new Promise((r) => setTimeout(r, 30));

async function aufbau(canAnswer, treffer, beimUnterschreiben) {
  const gesendet = [], warnungen = []; let lauscher = null; let suchen = 0;
  const w = { console: { info() {}, warn(m) { warnungen.push(String(m)); }, log() {}, error() {} }, setTimeout, clearTimeout, TextEncoder, TextDecoder, URL };
  w.window = w; w.globalThis = w;
  vm.runInNewContext(code, w);
  const R = w.SbkimRendezvous;
  const cfg = {
    nodeName: "Probe",
    relayClient: { publish: async (e) => { gesendet.push(e); return { ok: true }; }, subscribe: (f, h) => { lauscher = h; return () => { lauscher = null; }; } },
    spore: { signDetached: async () => { if (beimUnterschreiben) beimUnterschreiben(); return "unterschrift-erfunden"; }, getOwnSpore: async () => ({ id: "eigene-kennung-erfunden" }), getNodeId: async () => "eigene-kennung-erfunden" },
    match: { queryLocal: async (t) => { if (t !== "aufwärmen") { suchen++; if (treffer) await treffer(); } return [{ label: "Erfundene Akte", score: 0.9 }]; } },
  };
  if (canAnswer !== undefined) cfg.canAnswer = canAnswer;
  R.configure(cfg);
  let n = 0;
  return {
    R, gesendet, warnt: () => warnungen.filter((m) => m.includes("canAnswer")).length, suchen: () => suchen,
    frage: async () => {
      lauscher && lauscher({ content: JSON.stringify({ kind: "sbkim-query", qid: "q" + (++n), toNodeId: "eigene-kennung-erfunden", fromNodeId: "fremde-kennung", text: "Rechnung" }) });
      await warte();
    },
    antworten: () => gesendet.filter((e) => String(e.content).includes("Erfundene Akte")).length,
  };
}

let a = await aufbau(undefined);
ok((await a.R.enableAnswering()).ok, "1a ohne canAnswer lässt sich Antworten einschalten");
await a.frage();
ok(a.antworten() === 1, "1b ohne canAnswer wird geantwortet wie bisher", a.antworten());

ok(a.warnt() === 1, "1c ohne canAnswer steht eine Warnung in der Konsole", a.warnt());

let offen = true;
a = await aufbau(() => offen);
await a.R.enableAnswering();
await a.frage();
ok(a.antworten() === 1, "2 entsperrt wird geantwortet", a.antworten());
ok(a.warnt() === 0, "2b mit canAnswer keine Warnung", a.warnt());
offen = false;
await a.frage();
ok(a.antworten() === 1, "3 gesperrt nach dem Einschalten: keine Antwort", a.antworten());
ok(a.suchen() === 1, "4 gesperrt wird auch nicht gesucht", a.suchen());
ok(a.R._meta.fragenBeiSperre === 1, "5 die Frage wird gezählt", a.R._meta.fragenBeiSperre);

offen = true;
let unterschrieben = 0;
a = await aufbau(() => offen, async () => { offen = false; }, () => { unterschrieben++; });
await a.R.enableAnswering();
unterschrieben = 0;
await a.frage();
ok(a.antworten() === 0, "6 Sperre während der Suche: nichts geht hinaus", a.antworten());
ok(unterschrieben === 0, "6a Sperre während der Suche: es wird nicht unterschrieben", unterschrieben);

offen = true;
a = await aufbau(() => offen, null, () => { offen = false; });
await a.R.enableAnswering();
await a.frage();
ok(a.antworten() === 0, "6b Sperre beim Unterschreiben: nichts geht hinaus", a.antworten());

a = await aufbau(() => false);
const r = await a.R.enableAnswering();
ok(r.ok === false && /gesperrt/i.test(r.reason), "7 gesperrt lässt sich Antworten nicht einschalten", JSON.stringify(r));

for (const [name, fn] of [["Fehler", () => { throw new Error("x"); }], ["kein true", () => "ja"], ["keine Funktion", true]]) {
  a = await aufbau(fn);
  ok((await a.R.enableAnswering()).ok === false, "8 im Zweifel gesperrt: " + name);
}

console.log(`\n== Ergebnis: ${pass} ok, ${fail} FAIL ==`);
process.exit(fail ? 1 : 0);
