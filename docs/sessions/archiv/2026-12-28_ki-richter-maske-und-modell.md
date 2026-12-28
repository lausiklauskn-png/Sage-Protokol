# Übergabe 2026-12-28 — KI-Richter-Maske, Modul 03, Netz und Inhalte

Sitzung von HS5 gestartet, 2026-12-22 bis 2026-12-28. Forschungseinträge: Kimhub `forschung/` (PR #484).

## Auf main
KI-Richter nur verdeckt; Bauregeln für neue Apps; Masken-Feld in Pinnwand (#1231) und Kimboard (#166);
Maske abschaltbar für Apps ohne Persönliches (#1227); Modul 03 Fristen und „nur vom Gerät“ (#1226, #1228, #1233);
keine Klartext-Antwort nach Netzwechsel (#1232); Modul 05 nur mit Erlaubnis (#1230).

## Offen
- **#1235** (Entwurf): Masken-Eintrag mit Ziffern verdeckte den Nachnamen allein nicht. **Auf main besteht die Lücke noch.**
  Kimboard trägt dieselbe Fassung von Modul 04.
- **#1234** (Entwurf, nicht frei laut Nachprüfung durch HS-WPP, noch nicht bearbeitet):
  1. „Mit dem Knotennetz verbinden“: `sbkim-init.js` ruft direkt `init()`.
  2. Derselbe Knopf: `sbkim-bundle/sbkim-connect.js`, ebenso `sbkim-bundle-voll`.
  3. Such-Widget, nur Internet angehakt: `computeQueryVec` läuft ohne Frage.
  4. `queryLocalJudged` baut den Korpus vor der Prüfung (Modul 04).
  5. `ladeMitJa`: `deviceRun` ist beim `init()` nach dem Ja noch gesetzt, es lädt nichts; zwei Aufrufe fragen zweimal.
  - Dazu: `queryLocalMulti` liefert still `[]`; Antworten an andere Knoten (05, 23, 15) brauchen eine sichtbare Zeile;
    Größenangabe auf rund 118 MB prüfen; `docs/discovery/nostr-test` und `mycelknoten.html` tragen altes Modul 03.
  - Gewünschte Probe: jede Seite, jeder Knopf, Rückfragen mit Nein, jeder Abruf mitgeschnitten
    (Vorbild BookLedgerPro `tests/smoke_abrufe.mjs`).
- Entwürfe **#1222** (Rechtliches in den Einstellungen), **#1223** (Netz-Code im Tresor, ruht), **#1224** (Konflikt).
- Maske: kein Antippen „darf stehen bleiben“.
- Nichts am Gerät getestet.
- Drei Gegenproben schon auf main nicht sauber: `gegenprobe_mycel_platz`, `gegenprobe_netz_ui`, `gegenprobe_sage_beschreibung`.

## Brief für die nächste Sitzung

```
Du bist eine Sitzung in Sage-Protokol. Lies CLAUDE.md und
docs/sessions/archiv/2026-12-28_ki-richter-maske-und-modell.md.
Von origin/main abzweigen. Offen, in dieser Reihenfolge:
1. sage-protokol #1235 (Masken-Liste, Ziffern): nach Prüfung mergen, Kimboard modules/04 nachziehen.
2. #1234 (kein Download ohne Ja): HS-WPP hat „nicht frei“ gemeldet, Punkte im Protokoll.
3. Entwürfe #1222, #1223, #1224 entscheiden.
Vor Merges Klaus fragen. Abstimmung mit HS-WPP (session_01PwFFS4hchjtc4RawoVT8K5).
```
