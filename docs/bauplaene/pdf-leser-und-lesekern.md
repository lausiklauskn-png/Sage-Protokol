# Bauplan: PDF-Leser und Lesekern

## Zweck
- Leser: PDF am Stück durchsehen, Wort suchen, unsichere Wörter berichtigen.
- Lesekern: Texterkennung auf dem Gerät, ohne Netz.

## Aufbau
- Leser: `stapel-werkzeug/pdf-leser.tsx` + `.css` (`PdfLeser`), ein senkrechtes Scrollband.
- Lesekern, Quelle WPP `native/lesekern/`: `seite-putzen.js` (Fassung 2), `paddle-leser.js` (Fassung 1), `modelle/`, `onnxruntime/`, `HERKUNFT.json`.
- FA-Kopie `public/lesekern/` (`PIN.json`), Anschluss `app/lesekern.ts`; WPP-Anschluss `native/native-lesekern.js`.

## Schnittstelle
- `PdfLeser({ seiten, zeichne, drehung, onDrehen, vorSeite, seitenZusatz, kopfZusatz, fuss, onWort, steuerung })`.
- `seiten`: `{ verhaeltnis, miniatur?, zeilen? }`; Lage in % der Seite.
- `WFPSeitePutzen.fensterAnbinden(window, { an, leser, paddle, auslassen, melde })` vor dem Laden von Tesseract.

## Maße/Regeln
- Gezeichnet nur nahe der Sicht (150 %); Zoom 0,25–3; Start 0,55 ab 900 px Bandbreite, sonst 1; Leinwand ≤ 2400 px.
- Gespeichertes Bild nie ändern; nur zum Lesen putzen, Kästen zurückrechnen.
- Prüfkern (versteckte Anweisungen) liest ungeputzt. Tesseract: Seitenaufteilung PSM 3.
- „Genau“ (PaddleOCR) ab Werk nur, wo schnell genug (WPP: Windows), sonst „Schnell“ mit Nachlesen. FA: überall „Schnell“ ab Werk.
- Maße der Knöpfe: [BAUREGELN](../BAUREGELN.md).

## Fallen
- Fast leere Seite wurde geputzt schwarz (behoben in Fassung 2); FA liest leere Ergebnisse einmal ungeputzt nach.
- Android-WebView: keine Isolation, ein Rechenfaden (laut `HERKUNFT.json` gemessen).
- PaddleOCR nur lateinische Schrift.
- `autoFocus` im Wortfeld verschob die Ansicht → `preventScroll`.
- Nicht festschreiben: Fassung 3 (wartet), Textkern, automatisches Geradeziehen.
- Nicht am Gerät des Betreibers bestätigt.

## Proben (im Code gesehen, hier nicht ausgeführt)
- FA: `tests/ui/pdf-leser.test.mjs`, `tests/ui/lesekern.test.mjs`; Pin: `tools/lesekern-nachziehen.mjs`.
- WPP: `npm run test:lesekern`.

## Fundstellen
- Meine-Familienakte `ccf792f`: `stapel-werkzeug/pdf-leser.tsx`, `app/lesekern.ts`, `public/lesekern/`
- Workflow-PDF-Pro `f7a3d59`, Stand vor main `73da90e` (claude/wpp-1.0.32): `native/lesekern/`, `native/native-lesekern.js`
