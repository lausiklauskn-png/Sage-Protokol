# Bauplan: KI-Kern (Claude mit Werkzeugen)
Regeln: [BAUREGELN](../BAUREGELN.md) § 10 (KI-Aufrufe). Proben hier nicht ausgeführt.

## Zweck
- Eine Nutzerfrage mit Werkzeug-Runden beantworten: lesen ja, ändern nur als Vorschlag.

## Aufbau
- `lauf.ts` Ablauf · `werkzeuge.ts` feste Liste + Eingabeprüfung · `kosten.ts` Preise/Grenzen · `schluessel.ts` verschlüsselte Ablage.
- Ohne Netz und DOM; die App reicht herein: **Bote** (Weg zur API), **Tor** (Maske), **Ausführer** (Lesen).
- Typen aus `@anthropic-ai/sdk`.

## Schnittstelle
- `auftragFahren(eingang)` → Ergebnis; Ende: fertig · grenze · abgebrochen · abgelehnt · runden · fehler · leck.
- `baueBitte(modell,verlauf,zuschnitt)`; `spur`, `protokollZumSpeichern`.
- `LESEND` wird ausgeführt, `VORSCHLAG` wird Karte (Tipp „Bestätigen“).
- `aktiveWerkzeuge(wahl)` kann nur kürzen.
- `kostenAusAntwort`, `grenzenLesen`, `tagesStandPlus`; `zu`/`auf` (AES-GCM-256, HKDF).

## Maße/Regeln
- `MAX_RUNDEN` 8, `MAX_TOKENS` 16000, Bilder ≤ 4, Vorschläge ≤ 5 (Post ≤ 20), Protokoll ≤ 50 ohne hinausgegangenen Text.
- Grenzen ab Werk 0,50 € je Auftrag, 5 € je Tag; Unbrauchbares fällt auf die Vorgabe.
- Kosten aus `usage` gerechnet; unbekanntes Modell = teuerster Preis, „unsicher“.
- Löschende Werkzeuge nur, wenn die eigene Frage es verlangt (`NUR_AUF_ANWEISUNG`).
- Neue Werkzeuge kommen ausgeschaltet dazu (Gruppen lesen · vorschlagen · bedarf · go).
- Modus „maske“: nichts geht hinaus, solange die Leck-Prüfung etwas findet.

## Fallen
- Bilder zur Frage gehen **unverdeckt** hinaus; Hinweis ist Sache der App.
- Preistabelle und Modell-Kennungen haben Stand 2026-11-03: vor Neubau prüfen.
- Dollar = Euro (1:1, absichtlich eher zu hoch).
- API-Schlüssel ohne entsperrtes Profil-Geheimnis nicht lesbar.
- Andere Apps ziehen byte-gleich mit Pin nach (Datei-Organizer `tools/claudekern-nachziehen.mjs`).

## Proben
- `scripts/run-claudekern-tests.mjs` (Bote/Tor/Ausführer als Attrappen).
- `tests/ui/claude-*.test.mjs` (chat, mail, post, schluessel, vorschlag, werkzeuge).
- Echter API-Lauf: nicht geprüft.

## Fundstellen
- Meine-Familienakte `lib/claudekern/`, `lib/claude-tor.ts`, `app/claude-bote.ts` @ ccf792f.
- Datei-Organizer `lib/claudetor/`, `tools/claudekern-nachziehen.mjs` @ b4d86d6.
