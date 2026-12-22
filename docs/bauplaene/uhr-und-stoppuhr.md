# Bauplan: Uhr und Stoppuhr
Regeln: [BAUREGELN](../BAUREGELN.md) § 4–6. „Angabe“ = von der MR+MX-Hauptsitzung mitgeteilt, hier nicht geprüft.

## Zweck
- Küchenwecker beim Kochen; Stoppuhr im Bau.

## Aufbau
- **Auf main (geprüft):** nur der Schritt-Wecker in der Kochansicht von Mein-Rezeptbuch.
- **Im Bau (Angabe), nicht auf main:** „Kochuhr“, Rezeptbuch 0.41.0: Stoppuhr mit zwei Phasen, große Ansicht, Wecker mit Klingel und Lautstärkeregler, schwebend, „Zeit übernehmen“.
- Mein-Mixarium @ c45dafc: keinen Wecker/keine Stoppuhr gefunden (Suche in `neu/`, `kern/`, `tests/`).

## Schnittstelle (main)
- Knopf `.k-timer` (`data-a="wecker"`, `data-min`), Anzeige `#k-zeit`, `zeitText(sek)` = m:ss.
- Zustand `K.uhr` / `K.rest`; `weckerAus()`; Dauer aus `zeitImSchritt(text)`.
- Zweiter Tipp stoppt. Ende: `piep()` (880 Hz, 0,6 s, Gain 0,15), Vibration, Meldung.
- Bildschirm bleibt an (Wake Lock), solange gekocht wird.

## Maße/Regeln (Angabe, für den Neubau)
- Zeit aus gespeichertem Startzeitpunkt rechnen, **nie Ticks zählen**.
- Ton braucht eine vorherige Berührung; in der APK Android-Wecker-Kanal.
- Lautstärkeregler Pflicht, Gain `(v/100)² · 0,9`.
- Ruhezustand nur ein Symbol; am Handy höchstens 2 Knopfzeilen.

## Fallen
- Der Stand auf main zählt Ticks (`setInterval`, `K.rest--`): nicht so übernehmen (gedrosselte Tabs: nicht gemessen).
- Blättern zum nächsten Schritt oder Verlassen der Kochansicht löscht den Wecker.
- `piep()` legt je Aufruf einen neuen AudioContext an und schluckt Fehler: Ton kann still ausbleiben.
- Zeitangabe „90–120 Minuten“ ergibt 120.

## Proben
- `tests/smoke_neu.mjs`: Wecker erscheint und läuft (nicht: Ablauf, Ton). Hier nicht ausgeführt.
- Kochuhr-Proben: nicht geprüft.

## Fundstellen
- Mein-Rezeptbuch `neu/app.mjs` (Abschnitt „Kochansicht“), `neu/app.css` (`.k-timer`), `tests/smoke_neu.mjs` @ e4ce0d1.
- Mein-Mixarium @ c45dafc (kein Fund).
