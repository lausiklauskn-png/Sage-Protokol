# Bauplan: Fortschritt und Listen-Bausteine

Zustände, Handy-Zeile, Fortschrittsregel: [`../BAUREGELN.md`](../BAUREGELN.md) §§ 4, 6, 9. Proben nicht ausgeführt.

## Zweck
- Je ein Baustein für: laufende Vorgänge, Mehrfachauswahl, Aktionszeile, gesperrten Knopf.

## Aufbau
- `Fortschritt` (benannter Balken) + `HintergrundZeilen` (eine Zeile je Vorgang, Speicher `lib/hintergrund.ts`).
- `AuswahlLeiste` + `AuswahlKaestchen`; `AktionsLeiste` + `MehrMenue` + `useSchmal`.
- `sperrKnopf` / `zumOffenenSchritt`.

## Schnittstelle
- `<Fortschritt name n gesamt text kurz aktion/>` – ohne `gesamt` Streifen
- `vorgangMelden({id, name, n?, gesamt?, text?, ende?, fertig?, link?, steuern?})` · `vorgangEnde(id)`; aus Rahmen: `postMessage({typ:"fa-vorgang", …})`, nur gleiche Origin
- `<AuswahlLeiste name gesamt gewaehlt onAlle onErste aktionen hinweis zusatz/>` · Aktion `{key,label,onClick,haupt,gefahr,disabled,sperre,vorn,kurz,kurzName}`
- `<AktionsLeiste aktionen klein zusatz/>` · `art: "symbol" | "haupt" | "mehr"`
- `<button {...sperrKnopf(sperre, onClick, title)}>` · `Sperre {grund, ziel?: CSS-Auswahl | Funktion}`

## Maße/Regeln
- Balken: `role="progressbar"`, Name Pflicht, „k von n“.
- Auswahl: ein „Alle“-Haken (`mixed` bei Teilauswahl); Stufen 20/30/50 nur unter der Gesamtzahl; Aktionen erst ab 1 gewählt.
- Schmal (≤ 600 px): `symbol` als Symbolknopf mit `aria-label`, `mehr` in „⋯“, eine Zeile.
- Gesperrt: `aria-disabled` statt `disabled`; Tipp zeigt den Grund 4 s (Blase ≤ 280 px) und springt zum Ziel.
- Auswahl-Leiste klebt unten: `8px` (schmal `4px`) + `--unten-frei`.

## Fallen
- Echtes `disabled` schluckt den Tipp → nur für „läuft gerade“.
- `indeterminate` geht nur per JS (`ref`).
- `LaufZeile` darf keine zweite `progressbar`-Rolle tragen (`balkenRolle={false}`).
- Kein zweiter Hinweis („läuft …“) neben dem Balken.
- `AuswahlLeiste` ruft Hooks nach `if (!gesamt) return null` → im Nachbau Hooks vor den Ausstieg (sonst Fehler beim Wechsel 0 ↔ n möglich; nicht nachgestellt).

## Proben
- FA `tests/ui/fortschritt.test.mjs`, `auswahl-leiste.test.mjs`, `auswahl-stufen-123.test.mjs` (Gegenprobe `__auswahlStufenAlt`)
- FA `tests/ui/aktionszeilen.test.mjs` (≤ 40 px, 360/1280), `zustaende.test.mjs` (zählt stumme `disabled`)

## Fundstellen
- Meine-Familienakte @ ccf792f: `app/fortschritt.tsx`, `app/auswahl-leiste.tsx`, `app/aktions-leiste.tsx`, `app/gesperrt.ts`, `lib/hintergrund.ts`, `stapel-werkzeug/aktiv.tsx` (`LaufZeile`)
