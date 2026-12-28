# Bauregeln für neue Apps

Nachschlagewerk: was eine neue App an Maßen, Leisten, Zuständen, Worten und Bausteinen
einhalten soll. **Stand 2026-12-22.** Zusammengetragen aus den App-Repos, dort nur gelesen.

**So wird es gelesen**
- Die Regeln der Familienakte (FA, 2026-12-14, „gilt für alle Apps“) sind die Vorgabe. Sonst gilt die neuere Fassung.
- Jede Zeile nennt ihre Herkunft. Weicht eine App ab, steht sie in § 12 als **anzugleichen** – keine zweite gültige Regel.
- Werte sind aus Quelltext und Dokumenten gelesen, **nicht am Gerät nachgemessen**.
- Farben, Logo, Gruppennamen und Ordnernamen bleiben je App eigen.
- Ändert sich eine Regel in der Quelle, wird sie hier mit Datum nachgezogen.

**Kürzel:** FA = Meine-Familienakte `CLAUDE.md` / `app/globals.css` · DO = Datei-Organizer `docs/KNOPFMASS.md`, `CLAUDE.md` ·
PA = Private-Akte · WPP = Workflow-PDF-Pro (Zweig `claude/wpp-1.0.31` @ 7d1b555) · BLP = BookLedgerPro · PBP = Privat-Brain-Pro ·
FBP = Familienbuero-Pro · GEST = Mein-Rezeptbuch `docs/GESTALTUNG.html` · SB = family-project `.claude/skills/seiten-bauregeln/`.

---

## 1. Maße (verbindlich seit 2026-12-14)

Alle Werte in `rem`, **einzige Quelle sind Variablen in `:root`**; nie eine Höhe als Zahl in eine Regel schreiben.

| Was | Variable | rem | bei 100 % |
|---|---|---|---|
| Knopf (jeder, jede Breite) | `--knopf-hoehe` | 1.75 | 28 px |
| Hauptknopf, **höchstens einer je Ansicht** | `--knopf-hoehe-haupt` | 2 | 32 px |
| Knopf-Polster | `--knopf-pad` | 0 .625 | 0 10 px |
| Knopf-Schrift | `--knopf-schrift` | .8125 | 13 px |
| Symbol im Knopf | `--knopf-symbol` | 1 | 16 px |
| Lücke zwischen Knöpfen | `--knopf-luecke` | .375 | 6 px |
| Feld / Auswahl einzeilig | `--feld-hoehe` | 1.75 | 28 px |
| Suchfeld (ein Rahmen, Eingabe ohne eigenen) | `--such-hoehe` | 2 | 32 px |
| Chip: Höhe / Schrift | `--chip-hoehe` / `--chip-schrift` | 1.375 / .75 | 22 / 12 px |
| Listenzeile ein- / zweizeilig | `--zeile-hoehe` / `--zeile-hoehe-2` | 2.25 / 3.25 | 36 / 52 px |
| Polster in Karten | `--karte-pad` | .625 | 10 px |
| Abstand zwischen Karten | `--karte-luecke` | .5 | höchstens 8 px |

- In Listen und Leisten ist nichts höher als 32 px.
- Knopf: so breit wie sein Inhalt, nie volle Breite, `nowrap`, Gewicht ≤ 600, Rand 1 px, Radius 8 px, keine Knopfschatten. Ausgenommen sind schwebende Teile (Leiste, ✦-Knopf, Knopf mit Leuchte).
- Symbolknopf 28 × 28 px. Feldschrift .875rem.
- Kein `min-height`, das nur Leerraum erzeugt. Gewonnener Platz rückt auf.
- Listenkarte: Name und **eine** Unterzeile; alles Weitere hinter ⓘ oder Auge.
- **Berührfläche: sichtbar ≥ 24 × 24 px** (WCAG 2.2). Die Fingerfläche kommt **nur über unsichtbaren Abstand** (`::after`), nie über die sichtbare Höhe; 44 px höchstens als unsichtbare Trefferfläche. Sonst Fangzonen nur an Griffen (≥ 44 px, und nur wo darunter nichts Bedienbares liegt).
- Abweichung nur mit Kommentar im CSS **und** Eintrag in einer Ausnahmeliste mit Grund.

*Herkunft: FA „Feste Höhen und Maße“, „Knopfmaß“; DO `KNOPFMASS.md`; WPP `native-dokument.css:169-171`; FA `tests/ui/_feste-hoehen.mjs`.*

## 2. Schrift und Farbe

- Alles wächst mit dem Schriftregler **A··A (85–150 %)**; Schriftgrößen in `rem`. Grundschrift FA: 16 px / 1.52, Arial/Helvetica.
- Stufen aus WPP: Titel Blatt 1.0625 · Name .9375 · Zeile .875 · Knopf .8125 · Zustand .75 · Nebentext .6875 rem.
- Die App folgt **ihrem eigenen A··A**; der Android-Textzoom darf nicht zusätzlich wirken (er vergrößert Schrift, nicht Kästen). Bei 100/130/150 % prüfen.
- Kontrast ≥ 4,5 (große Schrift 3), Deckkraft mitrechnen, je Farbthema prüfen.
- Primärfarbe nur für den **einen** nächsten Schritt, Zerstörendes in Warnfarbe.
- Liniensymbole, keine Emojis; jeder Symbolknopf hat `aria-label` und `title`.
- Ein Wort, das nicht passt: erst kürzerer Text, dann „…“; nie mitten im Wort umbrechen.

*Herkunft: FA `globals.css`, „Feste Höhen und Maße“; WPP `native-dokument.css`, `native-einstellungen.css`; SB `layout` Teil 2; BLP „Pro-Umbau 4“.*

## 3. Kopf, Navigation, Leisten

- **Kopf = eine Zeile** (Logo 34 px, Name mit kleiner Fassung, Symbolknöpfe, Überlaufmenü). Über dem Inhalt höchstens zwei Reihen.
- Kopf + Suche + Pfad ≤ 18 % der Höhe bei 1280×800, ≤ 20 % bei 360×740.
- Kopf klebt oben und rechnet `--sicher-oben` ein (§ 5).
- Navigation ab 901 px: Seitenleiste links, 56 px (nur Symbole, ab Werk) oder 224 px mit Text, gemerkt. Darunter Menüknopf bzw. Griff am Rand. **Keine feste Leiste unten.**
- Seitenleiste am Rand (schmal): Griff bei Berührung größer, ab 6 px ziehbar, dockt < 24 px am Werksplatz an; schließt nach Tipp, Tipp daneben, Esc; rollt in sich.
- Zurück und Pfad in einer Zeile (12 px); am Handy nur Zurück und letzter Teil.
- Fuß: eine flache Zeile (rund 40 px).
- App im Rahmen einer anderen App: **nur eine** Kopfzeile, kein eigener Service Worker, unten Platz für den Knopf der Hülle.
- Handy-Schwelle **600 px**. Geprüft wird bei 360 und 1280; keine Seite läuft seitlich (auch nicht bei 320).
- Höhe < 420 px (quer): eine schmale Kopfzeile, Leiste nur Symbole.

*Herkunft: FA „Erste Bildschirmseite“, „B13“, 2.28.121; WPP `CLAUDE.md` „Dokumentansicht“, `native-dokument.css:364-385`; DO „Kopf im Rahmen“, 0.4.47.*

## 4. Handy kompakt (≤ 600 px)

- Alle Aktionen einer Karte in **einer** Zeile (≤ 40 px).
- Bekannte Handlungen (Teilen, Löschen, Zurück, Drucken, Kopieren, Schließen …) nur als Symbol; **ein** Hauptknopf mit Wort; kein Knopf breiter als 33 %.
- Seltenes unter „⋯ Mehr“; die Kernhandlung nie ins Menü.
- Knopfreihen höchstens zwei je Gruppe; keine Karte höher als 40 % des Bildschirms (Listen ausgenommen).
- Die Startansicht zeigt möglichst alles ohne Scrollen.
- Listen mit Haken: **ein** Alle-Haken oben (Teilauswahl „gemischt“), Auswahl-Leiste in einer Zeile, höchstens eine Hauptaktion.

*Herkunft: FA „Handy kompakt“, „Alle-Haken“; DO `KNOPFMASS.md`.*

## 5. Ränder, Unten, Schwebendes

**Handy-Ränder im Android-Paket (freigegeben 2026-12-22)**
- `FensterRaender.java` aus Workflow-PDF-Pro, byte-gleich mit Pin; Stand WPP `main` @ 6f9e518 (1.0.32), SHA-256 `64dca4481cfa50cc65c6c484a08bfc61fd1197e6ef81e9fcee22977ae511b2e7`.
- `capacitor.config.json`: `"SystemBars": {"insetsHandling": "disable"}`; **kein** `viewport-fit=cover` im Paket. `env(safe-area-inset-*)` ist dort 0.

- Namen in allen Apps: `--sicher-oben/-unten/-links/-rechts` = `max(env(safe-area-inset-*, 0px), var(--safe-area-inset-*, 0px))`. Stylesheets lesen **nur diese Namen**.
- Eingebettet im Rahmen: `:root[data-sicher="aussen"]` setzt alle auf 0.
- `FensterRaender` setzt den Abstand am Inhalt, nie am Fenster; die Tastatur ersetzt den unteren Rand.
- Browser/PWA: `viewport-fit=cover` und die `--sicher-*`-Namen.
- Alles unten Fixierte liegt mindestens 8 px über der Systemleiste; am Seitenende Platz für den schwebenden Knopf.
- Nur **eine** Leiste am unteren Rand zugleich.
- Schwebendes bleibt ganz im sicheren Bereich und **unter offenen Fenstern** (Module 17/23: z-index 9990/9991, unter `dialog`/`aria-modal`), und liegt nie auf Bedienelementen.
- Netz in Arbeits-Apps: **kein** schwebendes Netz-Widget → [`BAUREGEL_MYCEL_IM_HINTERGRUND.md`](BAUREGEL_MYCEL_IM_HINTERGRUND.md).
- `style.cssText = …` löscht gesetzte Variablen — einzelne Eigenschaften setzen.

*Herkunft: BLP `assets/tokens.css:59-62`, `CLAUDE.md` „Ränder des Systems“; WPP `CLAUDE.md` „Nichts mehr unter den Handy-Tasten“; FA „Unten frei“; Sage INTERFACES „Schwebende Elemente“. Die Android-Regeln sind mit WPP 1.0.32 veröffentlicht (laut WPP-Hauptsitzung); gemessen im Emulator (API 31, 32, 36), nicht am Gerät, nicht in DeX.*

### 5a. „Neu laden“ und Aufräumen: nur das Eigene (2026-12-22)

Die Web-Apps unter `lausiklauskn-png.github.io` teilen sich **einen** Ursprung. `caches` und `getRegistrations()` gehören dem Ursprung, nicht dem Pfad.

- Vorräte nur mit **eigenem Namensanfang** löschen, nie `caches.keys()` ungefiltert.
- Nur den **eigenen** Service Worker abmelden: `getRegistration()`, nie alle aus `getRegistrations()` (höchstens mit Vergleich `scope === new URL('./', location.href).href`).
- Gilt auch für `activate` im Service Worker: `k.startsWith(VORRAT_PRAEFIX) && k !== CACHE_VERSION`, nicht nur `k !== CACHE_VERSION`.
- Ebenso `localStorage.clear()`: es leert die Einstellungen aller Apps des Ursprungs. Nur eigene Schlüssel entfernen.
- Ausnahme ist nur ein Werkzeug, dessen benannter Zweck das Aufräumen aller Apps ist (`tools/speicher.html`).

Vorbilder: Modul 22 `hardReloadApp` (Präfixliste), Sage `index.html` und `sbkim-demo/aktualisieren.js`. Stand der Apps: [`BEFUND_NEU_LADEN_2026-12-22.md`](BEFUND_NEU_LADEN_2026-12-22.md).

**Netz und Inhalte:** [`BAUREGEL_NETZ_UND_INHALTE.md`](BAUREGEL_NETZ_UND_INHALTE.md).

## 6. Zustände

- **Offener Pflicht-Schritt: rot mit „?“** („Backup?“), antippbar. Erst Erledigtes: grün mit ✓. Grau = Wahl oder Info.
- Der rote Hinweis oben und der rote Knopf am Ziel tragen **denselben Text**; ein Tipp springt hin („roter Faden“).
- Gesperrt: `aria-disabled` statt `disabled`, der Grund steht dabei, ein Tipp erklärt ihn. Echtes `disabled` nur für „läuft gerade“.
- Jeder Knopf antwortet unter 100 ms; ab rund 300 ms laufende Punkte.
- **Kein toter Knopf:** was nichts bewirkt, ist ausgeblendet oder grau mit Grund.

*Herkunft: FA „Zustände“, `app/gesperrt.ts`, `app/knopf-antwort.ts`.*

## 7. Worte, Erklärungen, Fehler

- **Auf dem Knopf steht, was passiert** (was der Tipp bewirkt, nicht der Ist-Zustand). Symbole zeigen den Ist-Zustand und täuschen keinen anderen vor.
- Wenig Text. Erklärungen nur hinter **ⓘ**, anfangs zu, je Kasten eines; Warnungen und Zustände bleiben sichtbar.
- ⓘ 22 px, Tippfläche unsichtbar vergrößert; Blase ≤ 300 px breit, scrollt, schließt bei Tipp daneben und Esc.
- Kurzhinweise nur beim Verweilen mit Maus oder Stift, kein langer Druck.
- Fehlermeldung: was, warum, was tun; sie bleibt dort stehen, wo sie entsteht; dieselbe nur einmal.
- Ehrlich: „nicht geprüft“ heißt so; was Daten abgibt oder Geld kostet, wird benannt.
- Keine Personennamen in sichtbaren Texten, Beispieldaten sind erfunden.

*Herkunft: FA „Auf dem Knopf steht“, `app/kurzhinweise.ts`; WPP `AGENTS.md` 4–5; BLP „Pro-Umbau 10“; FBP „Feste Regeln“.*

## 8. Dialoge und Einstellungen

- Ein Dialog ist nie höher als der freie Platz; Kopf (und Fuß) fest, nur der Inhalt rollt. Höchstbreite rund 40–44 rem.
- ≤ 600 px: ganzer Schirm (`100dvh`), Fuß unten.
- Unterseiten: Kopf ‹ · Titel · ×; Android-Zurück = ‹; keine Kästen im Kasten.
- **Einstellungen = eine Liste**, je Zeile 36 px: Symbol · Titel · Zustand; jede Einstellung an genau einem Ort.
- Zurück (Geste, Taste, Maus) geht einen Schritt in der App.

*Herkunft: FA CSS Dialog-Block; WPP „Einstellungen im neuen Design“, „Unterblätter“; PA 0.9.59, `ANPASSUNGEN` A11.*

**Rechtliches (2026-12-23, Entscheid des Betreibers laut HS5):** Impressum, Datenschutz, Haftungsausschluss und Lizenz stehen in Apps nur in den Einstellungen, ohne Fußzeile. Eine App, die eine andere in ihrem Fenster einbettet, muss deren Fußzeile abschalten können. Hinweise zur Sache (z. B. „Offenes Brett: andere können mitlesen“) sind davon nicht erfasst und bleiben sichtbar.

## 9. Fortschritt und Daten

- **Nichts wartet still.** Je Vorgang genau ein benannter Balken mit „k von n“, „Abbrechen/Anhalten“; ohne Menge ein laufender Streifen. Speichern läuft still und meldet sich erst nach 1,2 s.
- Nichts Rechenintensives läuft ohne sichtbaren Fortschritt und Ausschalter. (WPP startet Texterkennung beim Öffnen eines Scans und die Sicherheitsprüfung ab Werk selbst, auf Wunsch des Betreibers.)
- **Originale werden nie umgeschrieben; gereinigt wird nur beim Weitergeben.** Ein Original, aus dem niemand etwas herausgenommen hat, bleibt Byte für Byte. Gelöschte Seiten und Notizen dürfen nicht in der weitergegebenen Datei bleiben, sonst Warnung **vor** dem Weitergeben (WPP `docs/PDF-REIN.md`).
- **Eingegebenes geht nie still verloren:** sofort als Entwurf sichern, × fragt nach.
- Massen-Änderungen mit Vorschau (alt → neu) und „Rückgängig“. Rückfrage nur vor Unwiderruflichem.
- Beim Hinzufügen nie still ersetzen (gleicher Name → „Name (2)“); Einspielen ergänzt nur.
- Fehlendes Speicherziel nie still durch ein anderes ersetzen.

*Herkunft: FA „Fortschritt“, 2.28.135/136; DO 0.4.50–0.4.52; WPP „Speichern läuft still“, „Dokument-Datensätze“.*

## 10. Bausteine (Module)

| Baustein | Regel in Kürze | Wo es ausführlich steht |
|---|---|---|
| Netz-Module, Ladereihenfolge | DB-Suffix in den `<head>`, 05b fest einbinden | [`PFLICHT_MODULE.md`](PFLICHT_MODULE.md) |
| Fremde Bausteine | byte-gleich mit Pin, nie in der Kopie ändern | WPP `docs/UEBERNAHME-ANDERE-APPS.md`, `tools/kanon-verteilen.mjs` |
| KI-Aufrufe | nur auf Tipp; nur verdeckt (Modul 25 + Namensliste `SAGE_KI_MASKE_NAMEN`), Maske nicht geladen = nichts senden; die Maske deckt auch Tabellen und Sonderstriche, der **Rückweg der Maske ist byte-gleich** (Platzhalter zurück in Klartext ohne Änderung am Rest); Antwort ist Daten; die KI löscht und sendet nie | INTERFACES § Modul 04, Karte 04 § 04.K; PA/DO `CLAUDE.md` |
| Texterkennung | auf dem Gerät, PDF-Textebene zuerst, abbrechbar | DO `CLAUDE.md` 0.4.39 |
| Spracheingabe, Modell-Ablage | fail-soft; ein Modell-Ordner für alle Apps | [`BAUREGEL_WHISPER_ABLAGE.md`](BAUREGEL_WHISPER_ABLAGE.md) |
| Arbeitsplatz und Backup | Nutzer wählt den Speicher, nie den Ordner; Backup auf anderem Datenträger | PA/DO `CLAUDE.md` (03.12.) |
| Installieren (PWA) | `assets/installieren.js` byte-gleich, im Kopf und in den Einstellungen; als App weg | [`NETZWEIT.md`](NETZWEIT.md) § 3b |
| Service Worker | nur eigene Vorräte löschen; Cache-Nummer = `main` + 1; Seiten Netz zuerst. **Im Windows-Paket (Tauri) kein Worker** (er kann beim Neustart die Hülle verhindern, BLP #514, Lösung noch in Messung); Update von einer alten Installation mitprüfen; fehlt die Hülle, sagt die App es groß und sperrt Eingaben | NETZWEIT § 3a; SB `skripte` |
| Update in der App | Fähnchen „Update X.Y.Z“, neue Fassung = Wolken-Zeichen | WPP, DO `docs/ANDROID.md` |
| Android-Hülle | Capacitor 8, minSdk 26, target 36; vollständige `configChanges`; dauerhafte Signatur, Schlüssel nie im Repo | WPP `docs/ANDROID-GERAETE.md`, `AGENTS.md` |

## 10a. Bewährte gemeinsame Funktionen

**Gleiche Funktion in allen Apps, nicht zwingend gleiches Design** (Betreiber, 2026-12-22). Zusammengetragen aus
Angaben der Hauptsitzungen und den Repos; hier nicht nachgemessen.

| Funktion | Bewährte Regel | Quelle |
|---|---|---|
| Texterkennung | Seiten putzen, dann „Schnell“ (Tesseract) oder „Genau“ (PaddleOCR), ein gemeinsamer Lesekern | WPP `native/lesekern/`, `CLAUDE.md` „Seiten putzen“, „Genau/Schnell“ |
| Stapel prüfen | trennen, Vorschläge, ablegen erst wenn alle bestätigt; Original bleibt | WPP `docs/STAPEL-PRUEFEN.md` (Kern aus der FA) |
| Prüfung auf versteckte Anweisungen | Prüfliste vor dem Senden und beim Öffnen | Auslieferung-Pruefer `pruefer-mail.js`, `pruefer-anhang.js` |
| KI-Maske | Rückweg byte-gleich; Unsichtbares nur zur Erkennung; KI nur mit Maske oder ausdrücklich „offen“ | FA `lib/maske.ts`, `lib/claude-tor.ts`, `CLAUDE.md` „Maske“ |
| Originale | nie umschreiben, Änderungen als neue verknüpfte Fassung; gereinigt wird nur beim Weitergeben | WPP `docs/PDF-REIN.md`, `native/pro-pdf-rein.js` |
| Ein Arbeitsplatz, zwei Fragen | Nutzer wählt nur den Speicher; fester Tresor- und Sicherungsordner je App; Freigaben erst zurückgeben, wenn nichts sie nutzt | WPP `docs/TRESORORDNER.md`; FA `lib/backup-ordner.ts`, `Freigaben.java` |
| Sprache | Spracherkennung auf dem Gerät (Whisper) neben der des Geräts; eine Ablage `KI-Modelle` für alle Apps | [`BAUREGEL_WHISPER_ABLAGE.md`](BAUREGEL_WHISPER_ABLAGE.md); Mein-Rezeptbuch `kern/oberflaeche/spracherkennung.mjs`, `diktat.mjs`, `paket/android/SprachePlugin.java.vorlage`, `ModellAblagePlugin.java.vorlage` |
| Bedeutungssuche | Kosinus nur als Rangfolge, Schwelle aus Messung; nichts still wegwerfen, der Rest steht unter „Weniger passend“ | [`BAUREGEL_BEDEUTUNGSSUCHE.md`](BAUREGEL_BEDEUTUNGSSUCHE.md); Mein-Rezeptbuch `kern/suche/bedeutung.mjs`, `tools/sinn-messen.mjs`; [`LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md`](LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md) |
| Seitenleiste | verschiebbar (Langdruck/✥), ziehbar, rollt selbst, gemerkt | Mein-Rezeptbuch `neu/app.mjs`; Mein-Mixarium `neu/navi-seite.mjs`; Griff nach der FA; siehe § 12 |
| Tresor-Ordner | eine Ablage für alle Apps, Sicherheitskopien | Mein-Rezeptbuch `kern/oberflaeche/tresorordner.mjs`, `TresorOrdnerPlugin.java.vorlage` |
| Dateien in APK/Windows | ehrlich speichern, teilen, „Öffnen mit“; große Daten über eine Zwischendatei, nicht im Aufruf | Mein-Rezeptbuch `kern/oberflaeche/dateiausgabe.mjs`, `AppDateiPlugin.java.vorlage` |
| Drucken in der APK | in Teilen drucken | Mein-Rezeptbuch `kern/ausgabe/druck.mjs`, `DruckenPlugin.java.vorlage` |
| Update-Fähnchen | still prüfen, Fähnchen „Update X.Y.Z“ | Mein-Rezeptbuch `kern/oberflaeche/update-fahne.mjs` |
| Fortschritt | ein Balken je Vorgang | FA `app/fortschritt.tsx`, `lib/hintergrund.ts` |
| Windows-Paket | ohne Service Worker (`ohne-worker.js`) | BLP `windows/bridge/ohne-worker.js` @ 5ec6581 |
| Android-Bau | Googles Spiegel vor Maven Central, für jedes Projekt | FA `android/settings.gradle` (`gradle.beforeProject`) |
| Ältere WebViews | `build.cssTarget` setzen, kein `width<=`, `vh` vor `dvh`/`svh` | FBP `vite.config.ts` (#62) |
| Bausteine | genau eine Quelle, die anderen ziehen byte-gleich mit Pin nach | [`NETZWEIT.md`](NETZWEIT.md) § 6d |
| Nachweis | Probe erst rot auf `main`, dann Gegenprobe in einer Wegwerf-Kopie; Rückgabewert nie hinter `\| tail`; Nachweisdatei je Veröffentlichung; keine Fassung zweimal | WPP `docs/VEROEFFENTLICHUNG-*.json`, `AGENTS.md`; MR+MX |

**Baupläne je Werkzeug** (Aufbau, Schnittstelle, Fallen, Fundstellen): [`bauplaene/`](bauplaene/README.md).

## 11. Prüfen vor dem Merge

1. Maß-Probe bei **360×740 und 1280×800, je 100 % und 150 %**: Höhe, Breite, Abschneiden, Überlauf.
2. Zu jeder Probe eine **Gegenprobe** (Fehler einbauen → rot). Eine Probe, die ohne die Behebung auch grün ist, beweist nichts. Eine rote Probe erst nach gefundener Ursache wiederholen.
3. Fotos beider Größen; neue oder geänderte Oberfläche vorher zeigen.
4. Benennen, was Mock, Browser, Emulator oder Gerät war.
5. Neue Texte in allen Sprachen der App.

*Herkunft: FA „Feste Höhen und Maße“; DO `KNOPFMASS.md` „Proben“; WPP `AGENTS.md`, `docs/MERGE-REGELN.md`.*

## 12. Anzugleichen (Stand 2026-12-22)

Diese Stellen weichen von der Regel ab. Sie sind **zu ändern**, nicht nachzuahmen. Hier wurde nichts geändert.

| Regel | Anzugleichen: App und Fundstelle |
|---|---|
| Knopf 28, Hauptknopf 32 | BLP `assets/tokens.css:55` (30) · PBP `native/design-layout.css:2-3` (32/44) · FBP `public/app-tokens.css` (32/42) · PA `app.css` (30/26, rund 38/32) |
| Sichtbar ≥ 24, Fingerfläche nur unsichtbar | BLP `tokens.css:56`, PBP `design-layout.css:2`, FBP `app-tokens.css:6` (44 px bei Finger) |
| Symbolknopf 28×28 | DO `docs/KNOPFMASS.md` „Handy kompakt“ und CSS (32×32) |
| Handy-Schwelle 600 px | PA `app.css` (700) · BLP (640) · PBP (650) |
| rem und eigenes A··A | PA (px-basiert, folgt zusätzlich der Android-Schrift) |
| ⓘ anfangs zu | PBP (offen und gemerkt) |
| Nur `--sicher-*`, kein `env()` | WPP 1.0.31 `native-dokument.css:239,269`, `pro-copilot.css:7` · PBP |
| Kein `viewport-fit=cover` im Android-Paket | PBP `index.html`, FBP `familienbuero/workflow-pdf/index.html` (Umstellung läuft) |
| Listen und Leisten ≤ 32 px | FA `.seitenleiste-knoepfe` (`min-height: 44px`) |
| Dauerhafte Android-Signatur | FBP `handy/LIESMICH.md` (veraltet; es gilt FBP `CLAUDE.md`) |
| Sitzungen entscheiden selbst (18.12.); sichtbare Änderungen mit Bildern 360×740 und 1280×800 | ältere „erst auf Ja warten“-Stellen in DO und PA `CLAUDE.md` sind überholt |

**Stand 2026-12-22 (Meldung der WPP-Hauptsitzung):** Rezeptbuch und Mixarium behalten ihre eigene Gestaltung (GEST: Knopf 36 px, „?“ als Erklär-Zeichen, Phosphor-Symbole) statt der Familienakte-Maße. Grundlage ist die Regel des Betreibers „gleiche Funktionen, nicht zwingend gleiches Design“; er kann es jederzeit anders entscheiden. Knopfgröße, „?“ und Phosphor stammen aus früheren Sitzungen, eine ausdrückliche Vorgabe dazu ist nicht belegt.

Ausdrücklich für diese beiden Apps vorgegeben (laut ihrer Hauptsitzung, 2026-12-22; sie gelten dort, nicht netzweit):
- Logo im Kopf 42 px (08.12.); die Kopfhöhe 52 px ist Bestand, keine Vorgabe.
- Seitenleiste frei ziehbar (08.12.), rollt selbst, per Langdruck bzw. ✥ verschiebbar (Rezeptbuch links/rechts/oben/unten, Mixarium links/rechts/unten; 22.12.).
- Fliegende Leiste mit Griff wie in der Familienakte (Tipp öffnet, Ziehen verschiebt, bei Nähe ≈ 1,5×); Schwelle dort 1000 px statt 600 (22.12.).
- Zahlen in der Navigation neben dem Symbol, senkrecht mittig (21./22.12.).
- Merkmal-Knöpfe (vegan, laktosefrei, glutenfrei) blass, wenn aus (08.12.).
- Keine Kopfleiste im Rezeptbuch, die Suche bleibt, wo sie ist (22.12.).
- Versionsnummer im Mixarium als X.Y.Z (22.12.).
 family-project hat „Installieren“ hinter ☰.

**Noch nicht festgeschrieben** (in Arbeit, nicht am Gerät gesehen): WPP seitliche Werkzeugleiste (1.0.33), „Text ändern“, Scanner-Ansicht, Startbild.

**Nur für Rezeptbuch und Mixarium** gilt ihre eigene Gestaltung (GEST: Verlauf, Kartenradius 16, Kopf 52 px, Seitenleiste 150 px bis halbes Fenster).

**Nicht gelesen:** PWA-Toolpoint (privates Repo).
