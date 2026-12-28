# Übergabe 2026-12-28 — KI-Richter-Maske, Modul 03, Netz und Inhalte

Sitzung von HS5 gestartet, 2026-12-22 bis 2026-12-28. Forschungseinträge: Kimhub `forschung/` (#484, auf main).

## Auf main
KI-Richter nur verdeckt; Bauregeln für neue Apps; Masken-Feld in Pinnwand (#1231) und Kimboard (#166);
Maske abschaltbar für Apps ohne Persönliches (#1227); Modul 03 Fristen und „nur vom Gerät“ (#1226, #1228, #1233);
keine Klartext-Antwort nach Netzwechsel (#1232); Modul 05 nur mit Erlaubnis (#1230).

## Stand am Ende (alles gemergt, auf Klaus' Ja)

Kimboard #166 und #167; Sage #1222, #1223, #1224, #1234 (Nachprüfungs-Punkte 1–5 behoben), #1235.

## Offen
- #1234 wurde **nach dem Nachbessern nicht noch einmal unabhängig geprüft**. Vor dem Verteilen nachprüfen (HS-WPP).
- Browser-Probe `tests/smoke_abrufe_im_browser.mjs`: aussagekräftig nur für die Pinnwand (mit „Ja“ schlägt sie nur dort an).
- Apps, die das Modell bisher beim ersten Suchen still luden, müssen `ladeMitJa()` oder `init()` rufen.
- Antworten an andere Knoten ohne Modell: Modul 05 liefert weiter eine leere Liste ohne Hinweis.
- Apps mit Tresor müssen `netzAblage` anschließen.
- Größenangabe: Oberflächen nennen rund 135 MB (Modell 118 MB plus Tokenizer).
- Maske: kein Antippen „darf stehen bleiben“. Nichts am Gerät getestet.
- Drei Gegenproben schon länger nicht sauber: `gegenprobe_mycel_platz`, `gegenprobe_netz_ui`, `gegenprobe_sage_beschreibung`.

## Fund aus BookLedgerPro, noch nicht bearbeitet (an HS-WPP übergeben)
- Modul 01: `ensureStore` schließt kurz die Datenbank; ein gleichzeitiges get/put öffnet mit der alten Nummer und scheitert.
- Modul 02: `getOrCreateIdentity` prüft erst und legt dann an; zwei gleichzeitige Aufrufe erzeugen zwei Schlüssel.
  Visitenkarte und gespeicherter Schlüssel passen dann nicht zusammen, Antworten werden still verworfen.
- Gewünscht: eigener Entwurf mit Probe in erzwungener Reihenfolge und Gegenprobe, vor dem Merge unabhängig prüfen.
  Umgehung in BookLedgerPro: `sbkim/sbkim-init.js` (56d2331).

## Brief für die nächste Sitzung

```
Du bist eine Sitzung in Sage-Protokol. Lies CLAUDE.md und
docs/sessions/archiv/2026-12-28_ki-richter-maske-und-modell.md.
Von origin/main abzweigen. Offen: unabhängige Nachprüfung von #1234 vor dem
Verteilen, Gerätetest des Masken-Felds, drei unsaubere Gegenproben.
Abstimmung mit HS-WPP (session_01PwFFS4hchjtc4RawoVT8K5).
```
