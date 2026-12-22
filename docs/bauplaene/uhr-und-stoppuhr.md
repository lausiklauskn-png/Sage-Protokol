# Bauplan: Uhr und Stoppuhr („Kochuhr“)

Regeln: [BAUREGELN](../BAUREGELN.md) § 4–6. Aus dem Code gelesen; Proben hier nicht ausgeführt, am Gerät nicht gemessen.

## Zweck
- Stoppuhr oder Wecker mit zwei Phasen (Zubereitung, Kochen), auch als eigenes kleines Werkzeug.

## Aufbau
- Erst geladen, wenn jemand das Uhr-Symbol antippt oder eine Uhr schon läuft.
- Bei null nur das Symbol, sonst eine Pille: links Symbol (große Uhr auf/zu), rechts Ziffern (Start/Stopp).
- Große Uhr über den ganzen Schirm, zwei Hälften; ein Tipp startet die eine und hält die andere an; ↺ mit Rückgängig.
- Zahnrad: Stoppuhr/Wecker, Weckzeiten, Aussehen, Klingelton, Lautstärke (wirkt sofort).
- Unterwegs schwebt die Pille, ziehbar, „In den Hintergrund“ / „Nach vorn“.
- APK: Plugin „Kochuhr“ (Wecker-Kanal, Bildschirm an, Meldung zur Endzeit); Windows: Fenster nach vorn; Browser: Wake Lock.

## Schnittstelle
- `VORGABE()`, `glaetten(k)` (fremde Speicherwerte fallen auf die Vorgabe)
- `gemessen(k, phase, jetzt)`, `anzeige(k, phase, jetzt)`, `aktiv(k)`, `uhrText(ms)`
- `verstaerkung(vol)` = `(vol/100)² · 0,9`; `MUSTER` (5 Töne); `tonWav(art)` für die APK
- `kochuhr(app)` hängt die Oberfläche an die App (Zustand `E.kochuhr`)

## Maße/Regeln
- **Startzeitpunkt merken, nie Ticks zählen** — läuft über Ansichtswechsel, Neuladen und zugeklappte App weiter.
- Ton braucht eine vorherige Berührung (`AudioContext` beim Start anlegen und wecken).
- Lautstärkeregler Pflicht (der Alarm ist sehr laut).
- Am Handy höchstens zwei Knopfzeilen; Knöpfe im Kopf der großen Uhr ≥ 44 px.
- „Zeit übernehmen“ schreibt in den Datensatz und lässt sich zurücknehmen.

## Fallen
- Nach einem Zug der Pille den folgenden Klick verwerfen (350 ms).
- Intervall nur laufen lassen, solange etwas läuft, klingelt oder die große Uhr offen ist.
- Der ältere Schritt-Wecker (`k-timer`) daneben zählt noch Ticks: nicht als Vorbild nehmen.

## Proben
- `tests/smoke_neu_kochuhr.mjs` (Handy/Tablet-Maße, Übernehmen, Wecker, Schweben, Kontrast ≥ 4,5, APK/Windows gestellt)
- Gegenprobe `tests/gegenprobe_kochuhr.mjs`; `test/paket-android-kochuhr.test.js`

## Fundstellen
- Mein-Rezeptbuch `main` @ d2dcc946d428684c308227f8045ec638afd5dbd6 (PWA 0.41.0): `neu/kochuhr.mjs`, `kochuhr.css`,
  `paket/android/KochuhrPlugin.java.vorlage`, `nachbessern.mjs` Schritt 13.
- Laut MR+MX-Hauptsitzung: Release v0.41.0 grün samt Android-Bau; am Gerät nicht gemessen.
