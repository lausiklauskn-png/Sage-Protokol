# Bauplan: Schrift passt ins Feld

Schriftregeln: [`../BAUREGELN.md`](../BAUREGELN.md) § 2. Proben nicht ausgeführt.

## Zweck
- Kacheln/Kästen einer Reihe: nichts läuft über, kein Umbruch mitten im Wort, gleiche Größe für alle.

## Aufbau
- A) Messen mit Kurzfassungen (`akPassen`): je Titel mehrere Wörter, gezeigt wird eines (`data-w`).
- B) Gemeinsame Variable (`kachelnPassen`): `--ek-schrift` sinkt, bis jedes Wort passt.
- C) Ohne JS: Container-Query (`cqi`/`@container`) an der Spalte.

## Schnittstelle
- `akPassen(reihe)` · `<AkPassen reihe schluessel/>` · `<AkTitel l={[lang, kurz, …]}/>`
- `kachelnPassen(raster)` · `KACHEL_SCHRIFT = { gross: 14, klein: 11, schritt: 0.5 }`

## Maße/Regeln
- Nie unter 11 px. Start A: 16 px (eng ≤ 480 px: 14), Zahl 24 (eng 16, Minimum 13).
- A wählt die Größe mit den wenigsten Kürzungen; danach `data-dicht`, dann `data-hoch` (nur eng).
- B: zuletzt `data-eng` (weniger Rand). Umbruch nur an Leerzeichen; jedes Wort `white-space:nowrap`.
- Neu messen: `ResizeObserver`; A zusätzlich `MutationObserver` (Kinder) und `document.fonts.ready`.

## Fallen
- Erst die Zahl setzen, sie nimmt der Bezeichnung Platz.
- A misst `scrollWidth <= clientWidth`; B misst die Wortbreite je Kachel und überspringt unsichtbare (`offsetParent`).
- Nur DOM (`style`, `data-*`) ändern, nicht React-Zustand.
- Android-`textZoom` vergrößert nur Schrift: in Proben ×1,3/1,5 nachstellen.
- An der Spalte messen, nicht am Fenster.
- `text-box: trim-both cap alphabetic` wirkt nicht auf Flex → Pille `inline-block`, `line-height:1`, ohne feste Höhe.
- Mittigkeit an der Tinte messen (Bildschirmfoto), nicht am Kasten.

## Varianten
- Rezeptbuch @ e4ce0d1 (gelesen): Detail-Spalte ≥ 420 px, `@container detail`, `hyphenate-limit-chars`; Pillen mit `text-box`. Keine JS-Passfunktion wie oben gefunden.
- Angabe der zuständigen Sitzung, Commit nicht lokal: Rezeptbuch #598 (main 2176a31): Rezeptkopf per `cqi` an der Detail-Spalte.
- Mixarium (`neu/app.css` gelesen): Titel `clamp(…cqi…)`, `hyphens:manual`, Pillen wie oben. Angabe der Sitzung (#368, 7d27ef8): unter 760 px Bild über Titel.

## Proben
- FA `tests/ui/startseite-0812.test.mjs` (1000/640/380/320 px, 5 Kästen, Gegenprobe ohne Messung)
- FA `tests/ui/eingang-kacheln.test.mjs` (2000/1280/360 px, Gegenproben)
- Rezeptbuch `tests/smoke_neu_leiste_vier.mjs`, `smoke_neu_navi.mjs`; Mixarium `tests/smoke_neu_navi_seiten.mjs`

## Fundstellen
- Meine-Familienakte @ ccf792f: `app/start-aktualisieren.tsx`, `app/eingang-kacheln.tsx`, `app/globals.css` (`.ak-*`, `.ek-*`)
- Mein-Rezeptbuch @ e4ce0d1: `neu/app.css` · Mein-Mixarium @ c45dafc: `neu/app.css`
