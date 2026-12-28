// Modul 04: ein Eintrag mit Ziffern verdeckt auch Name und Adressteile einzeln,
// aber weder Zahlen allein noch Feld-Bezeichnungen. Alle Angaben erfunden.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis;
for (const p of ["src/modules/04_match.js", "src/modules/25_pseudonym.js"]) {
  new Function("window", "globalThis", "console", readFileSync(resolve(root, p), "utf8"))(
    globalThis, globalThis, { info() {}, warn() {}, log() {} });
}
let pass = 0, fail = 0;
const ok = (cond, name, got) => {
  if (cond) { pass++; console.log("  ✓ " + name); }
  else { fail++; console.log("  ✗ ROT: " + name + "  | got: " + got); }
};
const maske = (liste, text) => {
  globalThis.SAGE_KI_MASKE_NAMEN = liste;
  try { return globalThis.SbkimMatch.kiMaske([text]).texte[0]; } catch (e) { return "FEHLER " + e.message; }
};
const eintrag = ["Zenobia Quellwasser, Lindwurmstr. 5, 12345 Nebelfurt"];
let t = maske(eintrag, "Dort steht quellwasser auf dem Zettel.");
ok(!/quellwasser|FEHLER/i.test(t), "der Nachname allein wird verdeckt", t);
t = maske(eintrag, "Zenobia wohnt in Nebelfurt, Lindwurmstr. 7.");
ok(!/Zenobia|Nebelfurt|Lindwurm|FEHLER/.test(t), "Vorname, Straße und Ort einzeln verdeckt", t);
t = maske(eintrag, "Es sind 5 Äpfel für 12345 Leute.");
ok(t === "Es sind 5 Äpfel für 12345 Leute.", "Zahlen allein bleiben stehen", t);
t = maske(["Kundennummer 4711-22", "IBAN: DE89 3704 0044"], "Die Kundennummer und die IBAN fehlen.");
ok(t === "Die Kundennummer und die IBAN fehlen.", "Feld-Bezeichnungen bleiben stehen", t);
t = maske(["Kundennummer 4711-22"], "Nummer 4711-22 liegt vor.");
ok(!/4711-22|FEHLER/.test(t), "die eingetragene Nummer bleibt verdeckt", t);
t = maske(["Quellwasser (geb. 01.02.1980)"], "Frau Quellwasser ruft an.");
ok(!/Quellwasser|FEHLER/.test(t), "Name neben einem Datum verdeckt", t);
console.log("\n" + pass + " grün, " + fail + " rot");
process.exit(fail ? 1 : 0);
