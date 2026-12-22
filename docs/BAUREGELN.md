# Bauregeln für neue Apps

Nachschlagewerk: was eine neue App an Maßen, Leisten, Zuständen, Worten und Bausteinen
einhalten soll. **Stand 2026-12-22.** Zusammengetragen aus den App-Repos, dort nur gelesen.

**So wird es gelesen**
- Bei **Maßen und Zuständen** gilt die Familienakte (FA). Sonst gilt die neuere Fassung.
- Jede Zeile nennt ihre Herkunft. Weicht eine App ab, steht das in § 12.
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
- **Berührfläche ≥ 24 × 24 px** (WCAG 2.2). Kleine Optik darf unsichtbar vergrößert werden (`::after`). Sonst Fangzonen nur an Griffen (≥ 44 px, und nur wo darunter nichts Bedienbares liegt).
- Abweichung nur mit Kommentar im CSS **und** Eintrag in einer Ausnahmeliste mit Grund.

*Herkunft: FA „Feste Höhen und Maße“, „Knopfmaß“; DO `KNOPFMASS.md`; WPP `native-dokument.css:169-171`; FA `tests/ui/_feste-hoehen.mjs`.*

## 2. Schrift und Farbe

- Alles wächst mit dem Schriftregler **A··A (85–150 %)**; Schriftgrößen in `rem`. Grundschrift FA: 16 px / 1.52, Arial/Helvetica.
- Stufen aus WPP: Titel Blatt 1.0625 · Name .9375 · Zeile .875 · Knopf .8125 · Zustand .75 · Nebentext .6875 rem.
- Unter Android vergrößert die Systemschrift die Schrift, nicht die Kästen: bei 100/130/150 % prüfen.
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

- Namen in allen Apps: `--sicher-oben/-unten/-links/-rechts` = `max(env(safe-area-inset-*, 0px), var(--safe-area-inset-*, 0px))`. Stylesheets lesen **nur diese Namen**.
- Eingebettet im Rahmen: `:root[data-sicher="aussen"]` setzt alle auf 0.
- **Android-Paket:** kein `viewport-fit=cover`; `FensterRaender.java` (byte-gleich mit Pin, Quelle WPP `claude/wpp-132-decor` @ 69f31f3, künftig der `main`-Stand von WPP 1.0.32) setzt den Abstand am Inhalt, nie am Fenster; `"SystemBars": {"insetsHandling": "disable"}`.
- Browser/PWA: `viewport-fit=cover` und die `--sicher-*`-Namen.
- Alles unten Fixierte liegt mindestens 8 px über der Systemleiste; am Seitenende Platz für den schwebenden Knopf.
- Nur **eine** Leiste am unteren Rand zugleich.
- Schwebendes bleibt ganz im sicheren Bereich und **unter offenen Fenstern** (Module 17/23: z-index 9990/9991, unter `dialog`/`aria-modal`), und liegt nie auf Bedienelementen.
- Netz in Arbeits-Apps: **kein** schwebendes Netz-Widget → [`BAUREGEL_MYCEL_IM_HINTERGRUND.md`](BAUREGEL_MYCEL_IM_HINTERGRUND.md).
- `style.cssText = …` löscht gesetzte Variablen — einzelne Eigenschaften setzen.

*Herkunft: BLP `assets/tokens.css:59-62`, `CLAUDE.md` „Ränder des Systems“; WPP `CLAUDE.md` „Nichts mehr unter den Handy-Tasten“; FA „Unten frei“; Sage INTERFACES „Schwebende Elemente“. Die Android-Regeln sind noch nicht veröffentlicht; gemessen im Emulator (API 31, 32, 36), nicht am Gerät, nicht in DeX.*

## 6. Zustände

- **Offener Pflicht-Schritt: rot mit „?“** („Backup?“), antippbar. Erst Erledigtes: grün mit ✓. Grau = Wahl oder Info.
- Der rote Hinweis oben und der rote Knopf am Ziel tragen **denselben Text**; ein Tipp springt hin („roter Faden“).
- Gesperrt: `aria-disabled` statt `disabled`, der Grund steht dabei, ein Tipp erklärt ihn. Echtes `disabled` nur für „läuft gerade“.
- Jeder Knopf antwortet unter 100 ms; ab rund 300 ms laufende Punkte.
- **Kein toter Knopf:** was nichts bewirkt, ist ausgeblendet oder grau mit Grund.

*Herkunft: FA „Zustände“, `app/gesperrt.ts`, `app/knopf-antwort.ts`.*

## 7. Worte, Erklärungen, Fehler

- **Auf dem Knopf steht, was der Tipp bewirkt.** Symbole zeigen den Ist-Zustand und täuschen keinen anderen vor.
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

## 9. Fortschritt und Daten

- **Nichts wartet still.** Je Vorgang genau ein benannter Balken mit „k von n“, „Abbrechen/Anhalten“; ohne Menge ein laufender Streifen. Speichern läuft still und meldet sich erst nach 1,2 s.
- Nichts Rechenintensives läuft ohne sichtbaren Fortschritt und Ausschalter. (WPP startet Texterkennung beim Öffnen eines Scans und die Sicherheitsprüfung ab Werk selbst, auf Wunsch des Betreibers.)
- Ein Original, aus dem niemand etwas herausgenommen hat, bleibt Byte für Byte. Gelöschte Seiten und Notizen dürfen nicht in der weitergegebenen Datei bleiben, sonst Warnung **vor** dem Weitergeben (WPP `docs/PDF-REIN.md`).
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
| KI-Aufrufe | nur auf Tipp; nur verdeckt (Modul 25 + Namensliste `SAGE_KI_MASKE_NAMEN`), Maske nicht geladen = nichts senden; die Maske deckt auch Tabellen und Sonderstriche, der Rückweg ist byte-gleich; Antwort ist Daten; die KI löscht und sendet nie | INTERFACES § Modul 04, Karte 04 § 04.K; PA/DO `CLAUDE.md` |
| Texterkennung | auf dem Gerät, PDF-Textebene zuerst, abbrechbar | DO `CLAUDE.md` 0.4.39 |
| Spracheingabe, Modell-Ablage | fail-soft; ein Modell-Ordner für alle Apps | [`BAUREGEL_WHISPER_ABLAGE.md`](BAUREGEL_WHISPER_ABLAGE.md) |
| Arbeitsplatz und Backup | Nutzer wählt den Speicher, nie den Ordner; Backup auf anderem Datenträger | PA/DO `CLAUDE.md` (03.12.) |
| Installieren (PWA) | `assets/installieren.js` byte-gleich, im Kopf und in den Einstellungen; als App weg | [`NETZWEIT.md`](NETZWEIT.md) § 3b |
| Service Worker | nur eigene Vorräte löschen; Cache-Nummer = `main` + 1; Seiten Netz zuerst. **Im Windows-Paket (Tauri) kein Worker** (er kann beim Neustart die Hülle verhindern, BLP #514, Lösung noch in Messung); Update von einer alten Installation mitprüfen; fehlt die Hülle, sagt die App es groß und sperrt Eingaben | NETZWEIT § 3a; SB `skripte` |
| Update in der App | Fähnchen „Update X.Y.Z“, neue Fassung = Wolken-Zeichen | WPP, DO `docs/ANDROID.md` |
| Android-Hülle | Capacitor 8, minSdk 26, target 36; vollständige `configChanges`; dauerhafte Signatur, Schlüssel nie im Repo | WPP `docs/ANDROID-GERAETE.md`, `AGENTS.md` |

## 11. Prüfen vor dem Merge

1. Maß-Probe bei **360×740 und 1280×800, je 100 % und 150 %**: Höhe, Breite, Abschneiden, Überlauf.
2. Zu jeder Probe eine **Gegenprobe** (Fehler einbauen → rot). Eine Probe, die ohne die Behebung auch grün ist, beweist nichts. Eine rote Probe erst nach gefundener Ursache wiederholen.
3. Fotos beider Größen; neue oder geänderte Oberfläche vorher zeigen.
4. Benennen, was Mock, Browser, Emulator oder Gerät war.
5. Neue Texte in allen Sprachen der App.

*Herkunft: FA „Feste Höhen und Maße“; DO `KNOPFMASS.md` „Proben“; WPP `AGENTS.md`, `docs/MERGE-REGELN.md`.*

## 12. Abweichungen und offene Punkte

| Thema | Hier gilt | Abweichend (Stand 2026-12-22) |
|---|---|---|
| Knopfhöhe | 28 / 32 | BLP 30; PBP 32 bzw. 44 (Finger); FBP 32 / 42; PA 30 / 26, rund 38 / 32; GEST 36 |
| Berührfläche | ≥ 24, „nicht 44“ | BLP, PBP, FBP: 44 px bei Finger |
| Symbolknopf | 28×28 | DO „Handy kompakt“ und CSS 32×32 |
| Handy-Schwelle | 600 px | PA 700; BLP 640; PBP 650 |
| Grundschrift | A··A, rem | PA 15 px px-basiert; WPP 15 px system-ui; DO erzwingt Android-Textzoom 100 %, PA folgt dem System |
| ⓘ anfangs | zu | PBP offen und gemerkt; GEST nutzt „?“ |
| `env()` direkt | nur `--sicher-*` | WPP 1.0.31 und PBP lesen `env()` noch selbst |
| `viewport-fit=cover` im App-Paket | verboten | PBP und der PDF-Klon in FBP haben es, ohne `FensterRaender` |
| Seitenleisten-Einträge | ≤ 32 px | FA `.seitenleiste-knoepfe` 44 px ohne Ausnahme-Eintrag |
| Symbole | Linien, keine Emojis | GEST Phosphor mit Emojis; ältere PBP-Vorgabe Emoji-Leiste |
| Installieren | Kopf und Einstellungen | family-project hinter ☰ |

**Noch nicht festgeschrieben** (in Arbeit, nicht am Gerät gesehen): WPP seitliche Werkzeugleiste (1.0.33), „Text ändern“, Scanner-Ansicht, Startbild.

**Nur für Rezeptbuch und Mixarium** gilt ihre eigene Gestaltung (GEST: Verlauf, Kartenradius 16, Kopf 52 px, Seitenleiste 150 px bis halbes Fenster).

**Nicht gelesen:** PWA-Toolpoint (privates Repo).
