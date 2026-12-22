// Öffentliche Demos: am Senden-Knopf steht, dass der Text unverdeckt hinausgeht.
// mycelknoten.html trägt das Modul 04 mit Masken-Sperre byte-gleich.
import { readFileSync } from "node:fs";
const lies = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
let pass = 0, fail = 0;
const ok = (n, c) => { if (c) { pass++; console.log("  ✓ " + n); } else { fail++; console.log("  ✗ " + n); } };
const SATZ = "Dein Text geht unverdeckt an Anthropic.";
for (const [seite, knopf] of [
  ["sbkim-demo/demo.html", 'onclick="sendHostText()"'],
  ["sbkim-demo/demo.html", "area.appendChild(btn);"],
  ["sbkim-demo/sbkim-network.html", 'id="n-start-btn"'],
  ["sbkim-demo/sbkim-network.html", 'onclick="createNetwork()"'],
  ["sbkim-demo/sbkim-network.html", 'onclick="joinNetwork()"'],
  ["sbkim-demo/USP_SBKIM.html", 'id="md-go"'],
  ["sbkim-demo/protocol/sbkim-node.html", 'id="match-btn"'],
  ["docs/discovery/nostr-test/frage-antwort.html", 'id="judgerun"'],
]) {
  const s = lies(seite), i = s.indexOf(knopf);
  ok(`${seite}: Hinweis direkt am Knopf ${knopf}`, i > 0 && s.slice(Math.max(0, i - 700), i).includes(SATZ));
}
ok("mycelknoten.html: Modul 04 byte-gleich zum Kanon",
  lies("docs/observatorium/tools/mycelknoten.html").includes(lies("src/modules/04_match.js").replace(/\n+$/, "")));
console.log(`\nSumme: ${pass} grün, ${fail} rot`);
if (fail) process.exit(1);
