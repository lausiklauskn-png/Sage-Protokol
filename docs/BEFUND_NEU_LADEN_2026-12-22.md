# Befund: „Neu laden“ und Aufräumen über App-Grenzen (2026-12-22)

Regel: [`BAUREGELN.md`](BAUREGELN.md) § 5a. Gesucht per Textsuche in den öffentlichen Repos (Stand der
Hauptzweige am 2026-12-22); Tests, Doku und gebaute Ordner nicht durchsucht. Nichts davon ist im Browser
nachgestellt. Betroffen sind Vorräte und Service Worker, nicht die gespeicherten Dokumente.

## A. Modul 23, „Aufräumen & neu anmelden“ (Sage-Kanon)

`cleanupSharedOrigin` in `src/modules/23_rendezvous.js` meldet **alle** Service Worker ab und löscht
**alle** Vorräte. Ausgelöst vom Knopf in Modul 23 UI. Eine Kopie von Modul 23 mit dieser Stelle tragen:
Auslieferung-Pruefer, Auslieferungspruefer-Made-GPT, BookLedger-Basic, BookLedgerPro, Company-Brain,
Jasons-Tresor, Kimboard, Kimseek, Kuechenzettel, Mein-In-and-Out-Book, Mein-Mixarium, Mein-Rezeptbuch,
Mein-Tresor, Mein-Workfloh-Page, Meine-Familienakte, Muttis-Rezeptbuch, Privat-Brain-Pro,
Privat-Brain-Pro-V3, Private-Akte (Klone), Workflow-PDF, Workflow-PDF-Pro (upstream).
Ob der Knopf in jeder dieser Apps sichtbar ist, ist nicht einzeln geprüft.

## B. Eigener „Neu laden“-Knopf

| Repo | Stelle |
|---|---|
| Workflow-PDF (Hauptzweig 93a91f8) | `assets/app.js:3998-3999` — die Korrektur (#160) war dort noch nicht angekommen |
| Workflow-PDF-Pro | `upstream/workflow-pdf/assets/app.js:3691-3692` |
| Familienbuero-Pro | `familienbuero/workflow-pdf/assets/app.js:3691-3692` |
| Meine-Familienakte | `public/apps/workflow-pdf/assets/app.js:3672-3673` |
| Ordnung-auf-japanisch | `assets/app.js:826-827` |

## C. Service Worker `activate` löscht fremde Vorräte

Auslieferung-Pruefer (`sw.js:65`), Kochfreunde (`sw.js:30`), Ordnung-auf-japanisch (`sw.js:14`),
project-cleaner-pro (`sw.js:11`). Läuft bei jedem Versionswechsel dieser Apps, ohne Knopfdruck.

## D. `localStorage.clear()`

Mein-Rezeptbuch, Mein-Mixarium, Muttis-Rezeptbuch (`index.html`): nur ein Ersatzweg beim Zurücksetzen,
falls `clearAll` fehlt; `clearAll` ist vorhanden.

## In Ordnung (Beispiele)

Sage (Seite, Pinnwand, such-tool, mycel-karte, Demo) außer Modul 23; der Knopf in Modul 22 (Kimseek) meldet
nur den eigenen Worker ab.

## Offen

Private Repos sind hier nicht aufgeführt. Die Korrektur von Modul 23 ist nicht gebaut.
