# Bauplan: Seitenleiste (Rezeptbuch / Mixarium)
Regeln: [BAUREGELN](../BAUREGELN.md) § 1, § 3. Proben hier nicht ausgeführt. „Angabe“ = MR+MX-Hauptsitzung.

## Zweck
- Seitenleiste umlegen, verbreitern, einklappen; schmal ein fliegender Griff.

## Aufbau
- MR: alles in `neu/app.mjs` + `app.css`; Lagen l/r/o/u.
- MX: `neu/navi-seite.mjs`, lädt bei Bedarf; Lagen l/r/u (kein oben).
- Kopf fest, Mitte `.rail-mitte` / `.nav-mitte` rollt selbst.

## Schnittstelle
- MR: `E.railSeite`, `E.railZu`, `E.railBreite`, `E.leiste{seite,pos}`; `railSeiteSetzen`; Aktionen `rail-seite`, `rail-lage`.
- MX: `navSeiteMit(h)` → `{druck,menueHtml,menueAuf,setzen,nachZeichnen,seite}`; `E.navSeite`.

## Maße/Regeln
- Umlegen: Langdruck 450 ms auf Leiste oder ✥; Maus am Griff sofort ab 8 px; Tipp auf ✥ = Menü.
- Breite (MR): Vorgabe 204, min 150, unter 120 klappt ein, max halbes Fenster (mit Platz für Inhalt); Doppeltipp = Vorgabe; Pfeiltasten ±16.
- Schmaler Griff (MR): Ziehen ab 6 px sofort am Rand entlang; Andocken < 24 px; Langdruck 450 ms = andere Seite.
- Nah/gefasst: Griff ≈ 1,5×; eingeklappte Leiste: Symbole 1,25×.
- Fangzone ≥ 44 px (wächst mit der Schrift), nur über Unbedienbarem.
- Randwisch: 16-px-Streifen öffnet.

## Fallen
- `stopPropagation` im Breiten-Griff, sonst startet der Langdruck.
- Fangzone über Breite/Höhe vergrößern, nicht `scale` (Angabe).
- `overscroll-behavior: contain`, sonst rollt die Seite mit.
- Nach dem Ziehen den folgenden Klick verwerfen; `touchmove` beim Zug sperren.
- Headless Touch: `dispatchTouchEvent` über CDP.

## Proben
- MR: `tests/smoke_neu_griff.mjs`, `smoke_neu_leiste_vier.mjs`, `smoke_neu_leiste_scroll.mjs`; `gegenprobe_griff.mjs`, `gegenprobe_leiste_vier.mjs`.
- MX: `tests/smoke_neu_navi_seiten.mjs`, `gegenprobe_navi_seiten.mjs`, `smoke_neu_leiste_scroll.mjs`.
- Am Gerät nicht gemessen (laut Probenkopf).

## Fundstellen
- Mein-Rezeptbuch `neu/app.mjs`, `neu/app.css` @ e4ce0d1.
- Mein-Mixarium `neu/navi-seite.mjs`, `neu/app.css` @ c45dafc.
- Commits (Angabe, flache Kopie): MR #597 a2f0650 Scroll, #598 2176a31 vier Lagen, #599 fe92755 Griff, #600 44bd474 1,25×; MX #367 aa424aa, #368 7d27ef8, #369 bc2b575.
