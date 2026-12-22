# Bauplan: Schwebendes KI-Fenster

Maße und Regeln: [`../BAUREGELN.md`](../BAUREGELN.md). Gelesen aus dem Code, Proben nicht ausgeführt.

## Zweck
- KI-Auftrag neben der Seite bearbeiten; Seite bleibt sichtbar und bedienbar; runder ✦-Knopf öffnet, beide versetzbar.

## Aufbau
- `useVerschiebbar` (Ziehen) · `useFensterGroesse` (Stufen) · `useNahGross` · `KiKnopf`; Fenster und Knopf per Portal an `<body>`.
- Hülle `.ki-schwebt`: durchsichtig, `pointer-events:none`; nur das Fenster nimmt Tipps. `aria-modal="false"`, Schließen nur ✕ (kein Tipp daneben).
- Stufen: `klein` (Kopf + Eingabe) · `normal` · `voll`.
- Inhalt: Weg (Kopieren | Direkt, nachgeladen) · Zweck · Wunsch mit Diktat · Unterlagen (höchstens 12, je 40000 Zeichen, sonst OCR auf dem Gerät, 5 Seiten) · „Was sieht die KI?“ · Rückweg.
- Pseudonymisieren über `window.SbkimPseudonym`; fehlt es oder steht noch Klartext drin (`leck`), geht nichts hinaus.

## Schnittstelle
- `einpassen(lage, platz, fenster, {ganz, sichtbar, sichtbarLinks})`
- `useVerschiebbar(key, {ganz, sichtbar, sichtbarLinks, aus, auchAufSteuer, ref, andocken})` → `{ref, style, griff, lage, zurueck, einholen, starten, warTipp}`
- `useFensterGroesse(ref, key)` → `{stufe, setStufe, style}`
- Ergebnis zurück ins Feld: nativer `value`-Setter + `input`-Ereignis.

## Maße/Regeln
- Ziehschwelle 6 px; Doppeltipp auf den Griff = Werksplatz; gemerkt wird nur die Verschiebung, je Gerät.
- Fenster: `sichtbar:72`, `sichtbarLinks:240`, Oberkante nie außerhalb. Knopf: `ganz`, `andocken:24`.
- `resize: both` nur ab 900 px mit Maus; mind. 360×260. `klein`: `min(430px, 100vw − 24px)`.
- Knopf 46 px, `z-index` 1040 (Fenster-Hülle 1050); bei anderem offenen Dialog ausgeblendet; `bottom: 16px + --unten-frei`.

## Fallen
- Knöpfe im Kopf dürfen nicht mitziehen (Selektor `STEUER`); Klick nach einem Zug verwerfen (`warTipp`).
- Wird das Fenster größer (klein → normal): `einholen()`, sonst halb draußen.
- Gezogenes Maß vom Element räumen, wenn die Stufe nicht `normal` ist.
- `.ki-griff` braucht `touch-action:none; user-select:none`.
- Gescanntes PDF: nur pdf.js-Text, sonst gehen rohe PDF-Bytes an die KI.
- „Kopiert“ am Knopf selbst zeigen (Meldung oben lag hinter dem Fenster).

## Proben
- `tests/ui/ki-fenster-fliegend.test.mjs` (ziehen, Stufen, Größe, Merken)
- `tests/ui/griffe-131.test.mjs` (Finger/Maus, Andocken; Gegenprobe `__griffNahAlt`)
- `tests/ui/unten-frei-133.test.mjs` (Systemleiste unten)

## Fundstellen
- Meine-Familienakte @ ccf792f: `app/fliegend.tsx`, `app/ki-auftrag-dialog.tsx`, `app/globals.css` (`.ki-*`)
