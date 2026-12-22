# Bauplan: PDF-Aufräumer (PDFs ohne Reste)

## Zweck
- Gelöschte Seiten und Inhalte stecken nicht mehr in der weitergegebenen Datei. Im Zweifel nichts wegnehmen und es sagen.
- Stand: **Fassung 7, auf main** (1.0.32, noch nicht veröffentlicht). Fassung 8 verworfen, 9 in Abnahme → nicht festschreiben.

## Aufbau
- Kern `native/pro-pdf-rein.js` (braucht nur pdf-lib, keine Texte); byte-gleich übernehmen.
- Pin `native/pro-pdf-rein-herkunft.json`, SHA-256 `e0e5edb6ad901759e575774cf828536c64844cb422e80cbc98b3ae779856fb59`.
- Hülle `native/native-pdf-rein.js`: alte Dateien beim ersten Lesen bereinigen, Vermerk, Hinweis.

## Schnittstelle
- Laden genügt: `PDFDocument.save()`/`saveAsBase64()` räumen auf; die neuere Fassung gilt.
- `WFPPdfRein.bytes(bytes, PDFLib, …)` → `{ bytes, geaendert, grund, verdacht, bericht }`; schreibt nie selbst.
- `melden`, `grundVon(bytes)`, `istSauber(bytes)`.
- Gründe: `unterschrieben`, `verschluesselt`, `unlesbar`, `gegenpruefung`, `gemeinsam`, `angehaengt`, `rest`.
- Hülle: `window.WPPPdfRein = { zurueckschreiben, hinweis, melden }`; Vermerk `d.pdfRest = { grund, zeit }`.

## Maße/Regeln
- Unveränderte Originale nie umschreiben; unterschriebene PDFs nie umschreiben.
- Nicht sicher Entfernbares melden, vor dem Weitergeben warnen.
- Aufgehobene Fassungen (`~vorOcr`, `~original`) mitprüfen, auch in der Sicherung.
- Vor Übernahme neu öffnen und je Seite vergleichen.
- Dialoge/Worte: [BAUREGELN](../BAUREGELN.md).

## Fallen
- Geteilte Ressourcen können ein Bild einer gelöschten Seite halten (`gemeinsam`).
- Angehängte Änderungen fremder Programme enthalten frühere Inhalte.
- Nach `save()` angehängte Objekte dürfen nicht auf vorher unbenutzte zeigen.
- Schon weitergegebene Dateien und Sicherungen sind nicht zurückholbar.
- Nicht am Gerät geprüft.

## Proben (im Code gesehen, hier nicht ausgeführt)
- `npm run test:pdf-rein`: `test-pdf-rein-laden`, `-faelle`, Browser-Probe und `gegenprobe-pdf-rein.mjs`.

## Fundstellen
- Workflow-PDF-Pro main `6f9e518186d209ffda58ad41698882066d5462f0`, `pro-pdf-rein.js` SHA-256 beginnt `e0e5edb6ad901759`: `docs/PDF-REIN.md`, `native/pro-pdf-rein.js`, `native/native-pdf-rein.js`
