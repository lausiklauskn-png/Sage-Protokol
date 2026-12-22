# Bauplan: Pseudonymisierer
Regeln: [BAUREGELN](../BAUREGELN.md) § 10 (KI-Aufrufe), § 10a (KI-Maske). Proben hier nicht ausgeführt.

## Zweck
- Persönliches vor einer KI durch `⟦TYP-n⟧` ersetzen, Antwort nur auf dem Gerät zurückführen.
- **Welche wann:**
  - Modul 25: beliebige App ohne Build, Grundsorten; Namen nur aus mitgegebener Liste.
  - FA `maske.ts` + `claude-tor.ts`: deutsche Unterlagen und KI-Anschluss (Akte-Profil, Firmen lesbar, Rückweg geprüft).
  - PseudoDoc `lib/pseudo`: ganzer Auftrag aus mehreren Dateien (Ordner, AUFTRAG.md, Bilder schwärzen, Office/PDF bereinigen).

## Aufbau
- Modul 25 (Gen. 2): eine Datei, `window.SbkimPseudonym`; Sorten SCHLUESSEL, MAIL, IBAN (Prüfziffer), BETRAG, RECHNUNG, TELEFON, DATUM.
- FA-Maske: Schicht **über** Modul 25 (Prüfziffer-Nummern, Kennzeichen, ICD, Namensregeln, Marke); ohne Netz/DOM/Speicher.
- PseudoDoc: nutzt byte-gleiche Kopie der FA-Maske + Modul 25; dazu `auftrag`, `rueckweg`, `bereinigen`, `flaechen`, `pakete`, `zeichen`.

## Schnittstelle
- M25: `pseudonymize(text,{values,types,customPatterns,map})`, `find`, `suggestNames` (nur Vorschlag), `rehydrate`, `findLeak`.
- FA: `maskieren(p,text,profil,map,wahl)` → `{text,map,funde,leck,…}`; `zurueckfuehren`; `profilAusAkte`.
- Tor: `claudeTor(p,profil,frei)` → `{verdecken,zurueck,pruefen}`; `anweisungPruefer(liste)`.
- PseudoDoc: `auftragMaskieren` (2 Durchgänge), `freiVerdecken`, `auftragText`, `kiDateien`, `antwortenZurueck`, `rueckwegPruefen`, `officeBereinigen`.

## Maße/Regeln
- `leck` gesetzt → nicht senden. Zuordnung verlässt das Gerät nie.
- Gleicher Wert → gleicher Platzhalter (auch über Dateien).
- FA: Daten und Beträge bleiben lesbar. Modul 25 verdeckt beide ab Werk.
- Ohne Prüfliste oder bei Fehler darin: `UNGEPRUEFT` → nichts hinaus.

## Fallen
- Fremde Unterlage kann Marke/Platzhalter enthalten: nur `eigenerDurchlauf` überspringt; fremde `⟦⟧` werden entschärft.
- Freier Text im Auftrag nur über `freiVerdecken` (sonst wirft `auftragText`).
- PseudoDoc-Maske ist auf älteren FA-Stand gepinnt (9331a50, `bausteine.json`), nicht ccf792f.
- Gen.-3-Bauplan existiert, in Sage **nicht gebaut**.
- Straßensuche `strassenSuchen` (FA PR #471): in ccf792f **nicht vorhanden** (Suche über Baum und flache Historie). Stand des PR nicht geprüft.
- Bekannte Grenze M25: Adressen ohne Muster werden nicht erkannt.

## Proben
- Sage: `tests/smoke_bau25_pseudonym.mjs`, `gegenprobe_bau25_pseudonym.mjs`.
- FA: `scripts/run-maske-tests.mjs`, `run-maske-wege-tests.mjs`, `run-maske-profil-tests.mjs`; `tests/ui/maske-*.test.mjs`.
- PseudoDoc: `npm run probe:kern`, `npm run probe:ui`.

## Fundstellen
- Sage-Protokol `src/modules/25_pseudonym.js`, `docs/components/25_pseudonym-gen3-bauplan.md` (Arbeitsstand).
- Meine-Familienakte `lib/maske.ts`, `lib/claude-tor.ts` @ ccf792f.
- PseudoDoc `lib/pseudo/`, `bausteine.json` @ 6ecb441.
