#!/usr/bin/env node
/* Sage-Seite: Antworten erlaubt NUR, weil ihr Bestand die öffentlichen Modulbeschreibungen sind. */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const lies = (p) => readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "..", p), "utf8");
let fail = 0;
const ok = (c, n) => { console.log((c ? "  ok   " : "  FAIL ") + n); if (!c) fail++; };
const init = lies("sbkim-init.js");
ok(/SbkimAnastomose\.configure\(\{ canAnswer/.test(init), "die Sage-Seite erlaubt das Antworten ausdrücklich");
const provider = [...init.matchAll(/prepareCorpus:\s*(\w+)/g)].map((m) => m[1]);
ok(provider.length > 0 && provider.every((p) => p === "sageEnsureSuchkorpus"), "registriert wird nur der Modul-Korpus: " + provider.join(","));
const w = {}; new Function("window", "globalThis", lies("sbkim/sage-suchkorpus.js"))(w, w);
ok(w.SAGE_SUCHKORPUS.length > 0 && w.SAGE_SUCHKORPUS.every((e) => /^modul-/.test(e.anchorId)), "der Korpus enthält nur Modulbeschreibungen");
ok(!/listenNostr\(\)/.test(init.slice(0, init.indexOf("window.sageLauschenStarten"))), "beim Öffnen wird nicht von selbst gelauscht");
console.log(fail ? `\n${fail} rot` : "\nalles grün");
process.exit(fail ? 1 : 0);
