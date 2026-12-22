# Bauplan: Kalender-Kern
Regeln: [BAUREGELN](../BAUREGELN.md). Proben hier nicht ausgeführt.

## Zweck
- Fristen/Aufgaben mit Erinnerung in Gerätekalender, Google, Microsoft oder `.ics` schreiben, Termine zurücklesen.

## Aufbau (rein, ohne Netz/DOM)
- `kalender.ts` Eintrag, Erinnerungen, Abgleich-Plan, ICS, Nutzlasten · `kalender-einlesen.ts` Rückweg.
- `-doppelte` · `-erledigt` (Merker) · `-ansicht` (Tag…Jahr, Balken, KW, 20 Farben) · `-eingabe` (ein Eingabefenster) · `-familie` (je Person) · `-konten` (öffentliche Client-IDs).
- Netz und Plugins liegen in der App (`app/`), nicht im Kern.

## Schnittstelle
- `kalenderEintrag(record,opt)`, `abgleichPlan(records,ziel)` → anlegen · aendern · entfernen · gleich.
- `icsDatei`, `googleEreignis`, `graphEreignis`, `geraetEreignis`.
- `einlesePlan(records,termine,anbieter)` → anlegen · aendern · umhaengen · archivieren · konflikt · doppelt · erledigt · eigener.

## Maße/Regeln
- Ohne Uhrzeit: 09:00 Ortszeit, 30 Minuten. Vorgabe-Erinnerung 7 und 1 Tag.
- Höchstens 5 Erinnerungen, 28 Tage; Microsoft nur eine.
- Stabile UID je Datensatz; Fingerabdruck `stand` entscheidet über Ändern.
- Hinaus: Titel, Zeit, Erinnerung; Notizen nie.
- Beide Seiten geändert → Frage. Im Kalender gelöscht → archivieren, nie löschen.
- Nur `kalenderEintragen === true`; unbestätigte erkannte Fristen nicht.

## Fallen
- Eingelesene Termine gehören dem Nutzer: nur Titel/Zeit zurückschreiben, nie löschen.
- Android-Serien teilen eine Kennung: je Folge `ID#Beginn`, sonst kommt Abgehaktes wieder.
- Ganztags: Ende beim Anbieter = Tag danach.
- Erledigtes darf durch Holen/Zusammenführen/Backup nie neu entstehen.
- Ohne Prüfung „schon hinausgeschrieben“ schreibt der Abgleich endlos.
- Eigene Einträge (`fa-…@familienakte`) beim Einlesen überspringen; Präfix je App ändern.
- Kern hängt am FA-Datenmodell und `fristen-sicher.ts`/`family-privacy.ts`: beim Übernehmen ersetzen.
- ICS-Zeilen bei 75 Oktetten falten.

## Proben
- `scripts/run-kalender-tests.mjs` (feste Zone Europe/Berlin), `-ansicht-`, `-doppelte-`, `-eingabe-`, `-einlesen-`, `-erledigt-`, `-familie-`.
- `tests/ui/kalender*.test.mjs`. Echte Anbieter-Konten: nicht geprüft.

## Fundstellen
- Meine-Familienakte `lib/kalender*.ts`, `docs/KALENDER-EINRICHTUNG.md` (Verweis aus dem Code) @ ccf792f.
