# Brief Folgesitzung: Update-Fähnchen in alle Pro-Apps (geschrieben am Ende der Nachtsitzung 2026-12-01)

## Auftrag

Jede Pro-App (Android, wo es geht auch Windows) meldet ein neues Update selbst: rotes Fähnchen „Update X.Y.Z“ neben der Fassung,
Tipp lädt, prüft und öffnet Androids Installieren-Fenster. **Muster ist die Private Akte** (seit 0.9.1): Plugin `DoUpdatesPlugin` +
`UpdateFeed` + `Json` byte-gleich aus dem Datei-Organizer, Ziel per Meta-Daten im Manifest (`de.familyprojekt.update.basis`,
`.schluessel`, `.app`, `.datei`), Feed `https://family-projekt.de/updates/<app>/aktuell-android.json` + `.sig` (Ed25519), Ausgabe über
den signierten Release-Lauf mit `veroeffentlichen = ja` (Feed gegen den Schlüssel im Manifest geprüft, von außen nachgeladen).
Windows-Gegenstück: `DesktopUpdates` im Datei-Organizer. Vorlage für Neues: BookLedgerPro `docs/UPDATES-EIGENER-SERVER.md`.

Erst lesen: Private Akte `CLAUDE.md` § „Stand (19.11.2026 abends, 0.9.1 …)“, Datei-Organizer `CLAUDE.md` § „Update-Teil für andere Apps
einstellbar“, `docs/ANDROID.md` dort.

## Stand je App (gemessen am Ende der Nachtsitzung, aus den Repos gelesen)

> **Nachtrag 2026-12-22:** Die Tabelle zeigt den Stand vom 2026-12-02. Mein Rezeptbuch (PWA 0.22.1) und
> Mein Mixarium (10.0.0-vor61) haben den Baustein inzwischen eingebaut (laut ihrer `CLAUDE.md`,
> „Update-Fähnchen in der Android-App“); beim Rezeptbuch erscheint das Fähnchen erst mit den
> Server-Geheimnissen. Server-Stand hier nicht geprüft.

| App | Fähnchen da? | Weg heute | Was fehlt |
|---|---|---|---|
| Private Akte | ja | family-projekt.de/updates/private-akte/ | nichts (Muster) |
| Meine Familienakte | ja | family-projekt.de/updates/familienakte/ | nichts – Geheimnisse liegen in `android-production` |
| Datei-Organizer | ja (Android + Windows) | family-projekt.de/updates/datei-organizer/ | nichts |
| BookLedgerPro | ja (Android + Windows) | family-projekt.de/updates/bookledgerpro/ | nichts (`BLP_UPDATE_SIGNING_KEY`, `BLP_UPDATE_UPLOAD_KEY`) |
| Private Brain Pro | ja | **GitHub-Releases** (`UpdatePolicy.REPOSITORY`) | Umstellung auf family-projekt.de: Schlüsselpaar, Server-Ordner, 2 Geheimnisse |
| Workflow PDF Pro | ja | **GitHub-Releases** (`ProUpdatesPlugin`, api.github.com) | wie Private Brain Pro |
| Mein Rezeptbuch | nein | – | Baustein, Server-Ordner, Schlüsselpaar, 2 Geheimnisse |
| Mein Mixarium | nein | – | wie Mein Rezeptbuch |
| Familienbüro Pro | nein (PWA nur über den Service Worker) | – | wie Mein Rezeptbuch |

Entscheiden in der Sitzung (Freibrief): Private Brain Pro und Workflow PDF Pro **auf family-projekt.de umstellen** (ein Weg für alle,
kein GitHub-Zugriff aus der App) oder beim GitHub-Weg lassen – Empfehlung: umstellen, GitHub-Weg als Rückfall behalten, bis die erste
Fassung über den Server gekommen ist.

## Was Klaus vorher tun muss (je App ohne Häkchen oben: Rezeptbuch, Mixarium, Familienbüro, Private Brain Pro, Workflow PDF Pro)

1. **Schlüsselpaar** in Termux erzeugen (wie für die Private Akte am 19.11.); den geheimen Teil mit `age` sichern, den öffentlichen
   Schlüssel der Sitzung geben (er kommt ins Manifest, ist nicht geheim).
2. **Server-Ordner** `family-projekt.de/updates/<app>/` anlegen (Hetzner Webhosting).
3. **Zwei Geheimnisse** im Repo, Umgebung `android-production`:
   - `UPDATE_SIGNING_KEY` – der geheime Ed25519-Schlüssel,
   - `UPDATE_UPLOAD_KEY` – der Upload-Schlüssel für den Server-Ordner.
   (BookLedgerPro nennt sie mit Vorsilbe `BLP_`; neue Repos ohne Vorsilbe.)

Die Sitzung darf Schlüssel **nie** selbst erzeugen oder im Chat sehen.

## Zu beachten

- Eine schon installierte App übernimmt das Fähnchen erst ab der **nächsten** Fassung; die erste Fassung mit Fähnchen einmal von Hand
  installieren.
- In dieser Nachtsitzung sind signierte, **nicht veröffentlichte** Fassungen entstanden (Rezeptbuch 0.22.0, Mixarium 10.0.60,
  Familienakte 2.28.87, Private Brain Pro 1.0.62, Datei-Organizer 0.4.32, Workflow PDF Pro 1.0.21, BookLedgerPro 0.1.20,
  Familienbüro 0.1.4, Private Akte 0.9.19). Ausgeben nur mit Klaus' Wort; jede neue Fassung über diesem Stand.
- Die Release-Workflows haben jetzt einen Weg „nur signieren, nur Lauf-Anhang“ (`nur_anhang`, `veroeffentlichen=nein`, `signieren=ja`,
  `dry_run`). Der Feed-Schritt darf nur im Veröffentlichen-Zweig laufen.
- Proben je App: Feed mit Wegwerf-Schlüssel prüfen (falsche Unterschrift → abgelehnt, fremde App → abgelehnt), Fähnchen im Browser mit
  gestellter Brücke, Gradle in der CI.

## Startauftrag zum Einfügen

```
Folgesitzung Update-Fähnchen. Lies in Sage-Protokol docs/BRIEF_SITZUNG_2026-12-02_UPDATE-FAEHNCHEN-ALLE-PRO-APPS.md und arbeite ihn ab.
Muster ist die Private Akte (DoUpdates aus dem Datei-Organizer, Feed family-projekt.de/updates/<app>/). Freibrief: Repos selbst holen,
selbst entscheiden, eigene PRs mergen. Keine Schlüssel erzeugen oder ansehen; was Klaus eintragen muss, am Ende als Liste.
Nicht veröffentlichen. Sparsam mit Tokens.
```
