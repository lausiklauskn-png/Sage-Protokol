// Modul 23: das Sprachmodell kommt erst nach dem Einschalten des Antwortens.
// Die nächste Frage bekommt dann echte Treffer. In-Memory-Relais, erfundene Kennungen.
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const code = readFileSync(resolve(wurzel, "src/modules/23_rendezvous.js"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ ROT: " + n + "  | got: " + i); } };
const warte = (ms = 30) => new Promise((r) => setTimeout(r, ms));

async function aufbau({ modell = false, canAnswer, provider, match } = {}) {
  const z = { modell, gebaut: 0, angemeldet: 0, gefragt: 0, gesucht: 0, gesendet: [] };
  let lauscher = null, korpus = null, n = 0;
  const w = { console: { info() {}, warn() {}, log() {}, error() {} }, setTimeout, clearTimeout, TextEncoder, TextDecoder, URL };
  w.window = w; w.globalThis = w;
  vm.runInNewContext(code, w);
  const R = w.SbkimRendezvous;
  z.match = {
    setLocalCorpus(k) { z.angemeldet++; korpus = k; },
    async queryLocal(t) { if (t !== "aufwärmen") z.gesucht++; return (korpus || []).map((k) => ({ label: k.label, score: 0.9 })); },
    _meta: { get localCorpusRegistered() { return korpus !== null; } },
  };
  z.R = R;
  R.configure({
    nodeName: "Probe", canAnswer: canAnswer || (() => true),
    relayClient: { publish: async (e) => { z.gesendet.push(e); return { ok: true }; }, subscribe: (f, h) => { lauscher = h; return () => { lauscher = null; }; } },
    spore: { signDetached: async () => "erfunden", getOwnSpore: async () => ({ id: "eigene" }), getNodeId: async () => "eigene" },
    embedding: { ladeVomGeraet: async () => { z.gefragt++; return z.modell; } },
    match: match ? match(z.match) : z.match,
    prepareCorpus: provider || (async () => { z.gebaut++; await warte(5); return [{ label: "Erfundene Akte" }]; }),
  });
  z.frage = () => lauscher({ content: JSON.stringify({ kind: "sbkim-query", qid: "q" + (++n), toNodeId: "eigene", fromNodeId: "fremde", text: "Rechnung" }) });
  z.treffer = () => z.gesendet.filter((e) => String(e.content).includes("sbkim-query-res")).map((e) => JSON.parse(e.content).results.map((r) => r.label).join());
  await R.enableAnswering();
  return z;
}

let a = await aufbau();
a.frage(); await warte();
ok(a.treffer().join("|") === "" && a.treffer().length === 1 && a.gebaut === 0, "1 ohne Modell: leere Antwort, nichts gebaut", JSON.stringify([a.treffer(), a.gebaut]));
a.modell = true;
a.frage(); await warte(60);
ok(a.treffer()[1] === "Erfundene Akte", "2 Modell später geladen: die nächste Frage bekommt Treffer", JSON.stringify(a.treffer()));
ok(a.R._meta.answerCorpusEnsured === true && a.gebaut === 1, "3 der Korpus steht, einmal gebaut", a.gebaut);

a = await aufbau();
a.modell = true;
a.frage(); a.frage(); await warte(80);
ok(a.gebaut === 1 && a.treffer().length === 2 && a.treffer().every((t) => t === "Erfundene Akte"), "4 zwei Fragen zugleich bauen einmal", JSON.stringify([a.gebaut, a.treffer()]));

a = await aufbau();
a.match.setLocalCorpus([{ label: "Von der App" }]);
a.modell = true;
a.frage(); await warte(60);
ok(a.treffer()[0] === "Von der App" && a.gebaut === 0, "5 ein von der App angemeldeter Korpus bleibt", JSON.stringify([a.treffer(), a.gebaut]));

let offen = true;
a = await aufbau({ canAnswer: () => offen, provider: async () => { offen = false; return [{ label: "Erfundene Akte" }]; } });
a.modell = true;
a.frage(); await warte(60);
ok(a.angemeldet === 0 && a.treffer().length === 0, "6 während des Bauens gesperrt: nichts angemeldet, nichts gesendet", JSON.stringify([a.angemeldet, a.treffer()]));

let erster = true;
a = await aufbau({ modell: true, provider: async () => { if (erster) { erster = false; throw new Error("noch nicht"); } return [{ label: "Erfundene Akte" }]; } });
a.frage(); await warte(60);
ok(a.treffer()[0] === "Erfundene Akte", "7 scheiterte das Bauen beim Einschalten, wird es neu versucht", JSON.stringify(a.treffer()));

console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
