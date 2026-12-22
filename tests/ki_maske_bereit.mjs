// Gemeinsame Vorbedingung seit Bau 04.K: der KI-Richter läuft nur mit Maske
// (Modul 25 + Namensliste der Host-App). Namen frei erfunden.
import { readFileSync } from "node:fs";

export function kiMaskeBereit(ziel = globalThis) {
  const src = readFileSync(new URL("../src/modules/25_pseudonym.js", import.meta.url), "utf8");
  new Function("window", "globalThis", "console", src)(ziel, ziel, { info() {}, warn() {}, log() {} });
  ziel.SAGE_KI_MASKE_NAMEN = ["Zenobia Quellwasser"];
}
