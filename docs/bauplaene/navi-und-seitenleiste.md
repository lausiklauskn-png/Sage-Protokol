# Bauplan: Navi, Seitenleiste, schwebende Leisten

Maße, Ränder, z-Ebenen: [`../BAUREGELN.md`](../BAUREGELN.md) §§ 3, 5. Proben nicht ausgeführt.

## Zweck
- Oben das Häufige, Rest im Menü; am Rand ein Griff; Schwebendes erreichbar, nie unter Handy-Leisten.

## Aufbau
- Kopfleiste: `eintraege` + `abWerk`; lange drücken/ziehen Leiste ↔ Menü; überzählige Knöpfe vorn im Menü (grau); „Zurücksetzen“ erst nach Änderung.
- Seitenleiste rechts: Griff → alle auf/zu, oben, unten, zurück, Start, Seite wählen, Hilfe; Belegung als Liste.
- Sage-Module 17 (Lampen) und 23 (Netz-Knopf/Panel): ziehbar, Lage gemerkt, oben an einer Leiste einrastend.

## Schnittstelle
- `<Kopfleiste eintraege abWerk fest meldung/>` · `KopfEintrag {id, wort, knoten, nurMenue?}` · `<KopfKnopf/>`
- `<Seitenleiste seite zurStartseite zurAuswahl zurHilfe zurueck kannZurueck/>`; Ziehen über `useVerschiebbar`, `useFangzone(ref, starten, tipp)`
- Seite → Module: `--sicher-oben/-unten/-links/-rechts`, `data-sbkim-leiste`, `data-sbkim-mycel-platz`

## Maße/Regeln
- Handy ≤ 600 px: höchstens 3 Knöpfe oben; Name und Version ganz sichtbar.
- Griff 18×76 px (schmal 10×64), bei Nähe (40 px) bzw. Berühren ≈ 1,5×; Fangzone ≥ 44 px nur über Nicht-Bedienbarem; Ziehschwelle FA 6, Modul 17 5, Modul 23 4 px.
- Module: Ränder = `max(env(safe-area-inset-*), var(--safe-area-inset-*))`, `--sicher-*` hat Vorrang; `z-index` unter offene Fenster.
- Modul 23: passt es in die Breite, bleibt es waagerecht ganz drin; unten darf das Panel überstehen (56 px greifbar). Unter 560 px: Eck-Knopf 78 px höher.

## Fallen
- Umhängen im DOM verliert den Pointer-Capture → beim ersten Zugschritt neu setzen.
- Seiten-Übersetzer packt `<font>` in Knöpfe → `closest("button,…")` statt `tagName`.
- Freie Lage + `bottom:!important` aus der Eck-Regel → schirmhoher Kasten; Ecken-Merkmal entfernen.
- Gemerkte Lage beim Laden und bei `resize` neu klemmen.
- Modul 17 hängt den ersten Pfadteil an den Speicherschlüssel; Modul 23 nicht (`sbkim_rdv_ui_pos`, geteilt auf gleicher Origin).

## Varianten (nicht selbst geprüft bzw. nur gelesen)
- Rezeptbuch: fliegende Leiste links/rechts/unten, Wisch vom Rand (Code gelesen); FA-Regel „keine feste Leiste unten“ beachten.
- Angabe der zuständigen Sitzung, nicht geprüft: Werkzeugleiste in Workflow-PDF-Pro, Zweig `claude/wpp-1.0.32` @ 73da90e (`native/native-dokument.js/.css`): schwebend, an jeden Rand, einklappbar, drei Stufen (Symbol, Name, Beschreibung), Lage gemerkt; `npm run test:dokument-neu` samt `-gegenprobe`; main-Commit folgt, nicht am Gerät bestätigt. Späterer Umbau (1.0.33) hier bewusst nicht festgeschrieben.

## Proben
- FA `tests/ui/kopfleiste-einrichten.test.mjs`, `griffe-131.test.mjs`
- Sage `tests/smoke_handy_raender.mjs`, `smoke_andocken_oben.mjs`, `smoke_bau23_mycel_platz.mjs`, `smoke_bau23_uebersetzung.mjs`

## Fundstellen
- Meine-Familienakte @ ccf792f: `app/kopfleiste.tsx`, `app/seitenleiste.tsx`, `app/fliegend.tsx`, `app/ordnen.ts` (nicht gelesen), `app/globals.css`
- Sage-Protokol @ c675821: `src/modules/17_floating_widget.js`, `23_rendezvous_ui.js`
- Mein-Rezeptbuch @ e4ce0d1: `neu/app.mjs` (`flInZone`, `amRand`)
