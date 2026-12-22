# Bauplan: Stapel prüfen und trennen

## Zweck
- Ein Scan mit vielen Briefen → je Brief ein PDF. Schnitte sind Vorschläge, der Mensch bestätigt.

## Aufbau
- Paket `stapel-werkzeug/`: Kern `kern/`, Lese-Dienste, PDF-Leser, Oberfläche, `anschluss.ts`. Nur `react`, `lucide-react`, keine App-Namen.
- Kern ohne React und App-Zustand; pdf.js, pdf-lib, Texterkennung, Leinwand werden hineingegeben.
- Übernahme byte-gleich (`PAKET.json`, SHA-256); in Kopien nie ändern.
- `lib/stapel-kern/` gibt es bei `ccf792f` nicht; die WPP-Kopie nennt als Quelle diesen Pfad bei `880a9dd`.
- WPP-Variante: `native/native-stapel.mjs` + `native/stapel-kern/*.mjs` (nur Typen entfernt).

## Schnittstelle
- `StapelAnschluss`: `modus` (`akte` | `organizer`), `texte`, `speicher`, `ui`, `dienste`, `dateiVon`, `textVon`, `uebergeben`, `pdfLib`, `drucken`, `stand`.
- `anschlussPruefen()` nennt Fehlendes; keine stillen Ersatznamen.
- `stapelAnalysieren` → Seiten, Schnitte, weg, Teile; `stapelZerlegen` → je Teil ein PDF, Original unverändert.

## Maße/Regeln
- Trennblatt mit festem QR `FA-TRENNBLATT-1` = sicherer Schnitt (Schwelle 0,85); fremde QR zählen nicht.
- Ohne Blatt: Punkte aus dem Briefanfang, Schnitt ab 4 (`SCHNITT_AB`).
- Weg-Vorschlag: Trennblatt, leer, fast leer (dunkel < 0,006 und kaum Text), doppelt eingezogen. Beilage nur Hinweis.
- Gelesene Seiten in IndexedDB → nach Abbruch weiter.
- WPP: Ablegen erst, wenn alle Briefe bestätigt; „Zurückholen“ stellt das Original wieder her.
- Oberfläche: [BAUREGELN](../BAUREGELN.md).

## Fallen
- Zeichnen mit `intent: "display"` hängt bei Bildschirm aus → Erkennung mit `"print"`.
- Ohne Trennblatt trifft echte Post seltener.
- WPP-Kern ist ein älterer Stand als das Paket: vor Übernahme Herkunft vergleichen.
- Nicht am Gerät des Betreibers bestätigt.

## Proben (im Code gesehen, hier nicht ausgeführt)
- FA: `tests/ui/stapel-trennen.test.mjs`, `stapel-werkzeug.test.mjs`; `scripts/run-stapel-werkzeug-tests.mjs`.
- WPP: `npm run test:stapel`, Gegenprobe `tools/native/gegenprobe-stapel.mjs`.

## Fundstellen
- Meine-Familienakte `ccf792f`: `stapel-werkzeug/`, `tools/stapel-werkzeug-nachziehen.mjs`
- Workflow-PDF-Pro `f7a3d59`: `docs/STAPEL-PRUEFEN.md`, `native/stapel-kern/HERKUNFT.json`
