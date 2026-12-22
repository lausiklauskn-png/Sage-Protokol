# Bauplan: Sicherung an einem zweiten Ort

## Zweck
- Von selbst und auf Knopf sichern: an einen gewählten Speicher und auf das Gerät. Nie fremde Dateien löschen.

## Aufbau
- `lib/zweiter-ort.ts`: reine Rechnung ohne Dateizugriff.
- `lib/backup-ordner.ts`: fester Unterordner je App.
- Dateizugriff `app/zweiter-ort.ts`; Verschlüsselung `lib/sicherung-krypto.ts`.

## Schnittstelle
- `markeBauen/markeLesen` (`Zweiter_Ort.json`: Kennung, Ziel `zweit`|`geraet`, Zeit).
- `aufraeumen(vorhanden, kennung, neu, behalten)` → zu entfernende Ordner.
- `jetztFaellig(…)`, `sicherungsAmpel(…)`, `zustandSatz(…)`, `juengsteEinrichtung(…)`, `gleicherDatentraeger(a, b)`.
- `festerBackupOrdner(speicher)`, `backupOrdnerSetzen(name)` (nur erlaubte Namen).

## Maße/Regeln
- Erst schreiben (Marke `fertig:false` → `true`), nachprüfen, dann aufräumen.
- Behalten: zweiter Ort 1, Gerät 2; nur eigene (Namensmuster + Kennung).
- Von selbst nur bei Änderung, höchstens einmal in 24 h; rot erst nach 7 Tagen; „nicht erreichbar“ bleibt ruhiger Hinweis.
- Nicht derselbe Datenträger wie die Arbeit; kein Backup im Backup.
- AES-GCM-256, PBKDF2-SHA256 600 000 Runden, Passwort ≥ 10 Zeichen, Notfallschlüssel.
- Anderer Speicher: Kennung und Schlüssel bleiben (bei verschlüsselt, Modus „sichern“).
- Zustände und Worte: [BAUREGELN](../BAUREGELN.md).

## Fallen
- Verlorene Einrichtung → neue Kennung → zwei Sicherungen: vorhandene wieder verbinden.
- Namensmuster muss zum nativen Löschbefehl passen.
- Alte Fehlschläge ohne Marke „nicht erreichbar“ standen rot → beim Lesen nachtragen.
- Fehlende Ordner-Freigabe ist kein Fehler: „bitte zulassen“.
- Nicht am Gerät des Betreibers bestätigt.

## Proben (im Code gesehen, hier nicht ausgeführt)
- `tests/ui/zweiter-ort.test.mjs`, `sicherung-verschluesselt.test.mjs`, `sicherung-einfach.test.mjs`.

## Fundstellen
- Meine-Familienakte `ccf792f`: `lib/zweiter-ort.ts`, `lib/backup-ordner.ts`, `app/zweiter-ort.ts`, `lib/sicherung-krypto.ts`
