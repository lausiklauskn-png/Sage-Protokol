# Bauplan: Handy-Ränder (FensterRaender, Android)

## Zweck
- Inhalt frei von Statusleiste, Handy-Tasten, Wischleiste, Aussparung, Fensterleiste, Tastatur.
- Stand: **auf main** (Workflow PDF Pro 1.0.32, noch nicht veröffentlicht).

## Aufbau
- `android/app/src/main/java/de/familyprojekt/fenster/FensterRaender.java`, byte-gleich übernehmbar.
- SHA-256 `64dca4481cfa50cc65c6c484a08bfc61fd1197e6ef81e9fcee22977ae511b2e7`
- Probe `FensterRaenderTest.java` mitnehmen.

## Schnittstelle
- In der Activity nach `super.onCreate(…)`: `FensterRaender.anInhalt(this);`
- `capacitor.config.json`: `"SystemBars": { "insetsHandling": "disable" }`.

## Maße/Regeln
- Abstand nur an **einer** Stelle: am Inhalt (`android.R.id.content`), nie am ganzen Fenster.
- Ränder genullt weiterreichen → `env(safe-area-inset-*)` = 0 in der Seite.
- Im Paket kein `viewport-fit=cover`.
- Rahmen hält den Abstand schon → `data-sicher="aussen"`, Werte 0 (`native/native.css`).
- Tastatur offen: das größere aus Tastatur und Tasten, nie die Summe.
- Web-Ränder allgemein: [BAUREGELN](../BAUREGELN.md) § 5.

## Fallen
- Mit `cover` reicht die Seite unter die Tasten (Fehler am Handy, laut Code-Kommentar ab WebView 140).
- Schwebende/geteilte Tastatur meldet 0 → unten zählen die Tasten weiter.
- Freies Fenster (Android 12/12L): Fensterleiste liegt im Fenster.
- Messfalle (laut WPP-Hauptsitzung, nicht selbst geprüft): Drei-Tasten-Leiste mit `cmd overlay enable-exclusive --category` schalten, sonst 42 statt 126 px.

## Proben (im Code gesehen, hier nicht ausgeführt)
- JVM: `FensterRaenderTest` (nur Rechnung).
- Emulator: `NativeHandyleisteTest`, `NativeFreiesFensterTest`.
- Laut WPP-Hauptsitzung gemessen: API 31, 32, 35, 36, 37 im Emulator; **nicht** Samsung/DeX, nicht am Gerät des Betreibers.

## Fundstellen
- Workflow-PDF-Pro main `6f9e518186d209ffda58ad41698882066d5462f0`:
  `android/app/src/main/java/de/familyprojekt/fenster/FensterRaender.java`, `android/app/src/test/java/de/familyprojekt/fenster/FensterRaenderTest.java`,
  `android/app/src/androidTest/java/de/familyprojekt/workflowpdf/pro/`, `capacitor.config.json`, `tools/native/prepare-web.mjs`
