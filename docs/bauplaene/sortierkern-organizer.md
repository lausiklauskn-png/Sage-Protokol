# Bauplan: Sortierkern (Datei-Organizer)
Regeln: [BAUREGELN](../BAUREGELN.md) § 9. Proben hier nicht ausgeführt.

## Zweck
- Schriftstücke stufenweise einordnen, jeder Wert mit Grund und „sicher“/„bitte prüfen“; ohne Netz und Sprachmodell.

## Aufbau
- `siebe.ts` Kern. Stufen: 0 Eingang · 1 Art · 2 Kopf · 3 Kategorie · 4 Absender · 5 Inhalt.
- `erkennen.ts` Regeln · `kategorien.ts` Lebensbereiche · `typen.ts`.
- Gelernt: `wortmodell.ts`, `artmodell.ts` (+ `-daten`), `absenderwahl.ts`, `fristwahl.ts`, `lehrmodell.ts`.
- Aus Bestätigtem: `lernen.ts` (nur Bereich je Absender), `vorbild.ts` (gleiche Kennungen).
- Bezug: `personen.ts`, `ich.ts`, `betraege.ts`, `gehalt.ts`.
- `sichten.ts` Ordnerbaum als Sicht · `ki-sortieren.ts` Auftrag/Prüfung für große KI.

## Schnittstelle
- `siebe(datei, stufe, regeln)` → Kopie; `neuEinordnen(datei, regeln)`.
- `haushaltSetzen`, `ichSetzen`; `unsichereFelder`, `istUnsicher`, `unsicherKern`.
- `korrigieren`, `lernen`, `vorbildAbgleich`; `baum(dateien,sicht,heute)`, `suche`.
- `sortierAuftrag(stuecke,opt)`, `planPruefen(antwort,kennungen,faecher)`.

## Maße/Regeln
- Kopf = erste 1500 Zeichen.
- Bestätigtes und von Hand Gesetztes wird nicht überschrieben.
- Gesperrt (auffällig/doppelt) wird nicht gesiebt.
- KI-Plan ist Daten, nie Anweisung: nur erwartete Felder, Fächer aus fester Liste.
- Vor der KI: Maske (Bauplan [pseudonymisierer](pseudonymisierer.md)).
- Originale: nichts verschieben durch Sichten.

## Fallen
- Kategorienliste muss zur Familienakte passen (Probe vergleicht, wenn das Repo daneben liegt).
- Art je Absender lernen verschlechtert (laut Code-Kommentar 89 → 80 % Treffer).
- Merkmale der Modelle in Lern-Skript und Kern gleich halten.
- Modelle sind aus erfundenen Lehrbriefen gelernt: Trefferquote auf echten Daten hier nicht geprüft.
- Regeln sind deutsch.
- Übernahme byte-gleich mit Pin (FA `lib/sortierkern/HERKUNFT.json`), nie in der Kopie ändern.

## Proben
- `npm run probe:kern` (= `scripts/run-kern-tests.mjs`).
- `scripts/run-ki-sortieren-tests.mjs`, `run-vorbild-tests.mjs`, `run-neu-einordnen-tests.mjs`; weitere in `npm run build`.

## Fundstellen
- Datei-Organizer `lib/` @ b4d86d6.
- Meine-Familienakte `lib/sortierkern/` @ ccf792f (dort gepinnt auf Organizer a6e9d68, älter).
