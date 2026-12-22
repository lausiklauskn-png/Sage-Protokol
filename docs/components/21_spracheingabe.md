# Modul 21 — Spracheingabe (Speech input)

> **Status:** Code-Stub 2026-06-21 (Bau-Sitzung 21). `src/modules/21_spracheingabe.js`,
> Headless-Smoke `tests/smoke_bau21_spracheingabe.mjs` **45/45 grün**, Panel 21 in
> `tests/manual_check.html`, Skript-Load in `index.html` (KEIN Auto-Init).
> **Browser-Sichttest (Live-Mikrofon + EU-Engine) wartet auf Klaus.**
>
> Auslöser: BookLedgerPro-Rückmeldung (SIGNAL seq 15, `docs/SBKIM-SUCHE-MUSTER.md`) —
> als Sage-native Umsetzung nach dem Vertrag (Observatorium-Werkstatt Lehre 1).

## Zweck

Eine **input-agnostische Sprach-Eingabe-Schicht** für das SBKIM-Such-Werkzeug.
Sie liefert nur **Text** — die eigentliche Suche (Modul 03 Embedding + Modul 04
`queryLocal` / `hybridMatch`) bleibt unberührt. Sprechen statt tippen, mehr nicht.

## Zwei Engines (umschaltbar, kein Bundler, kein Laufzeit-CDN)

| Engine | Backend | Schlüssel | Datenschutz |
|---|---|---|---|
| **browser** | Web Speech API | keiner | Audio → Browser-Hersteller; EU-Vorbehalt offengelegt |
| **eu** | Google Cloud Speech-to-Text, EU-Endpunkt (`eu-speech.googleapis.com`) | BYOK, lokal | EU-Datenresidenz, opt-in |

## EU-Politik (per Knoten, Klaus' Festlegung 2026-06-21)

- **`"bindend"`** → nur die EU-Engine erlaubt (z.B. **BookLedgerPro**).
- **`"frei"`** (Default) → beide Engines, **EU als wählbare Option** — für
  **Sage / Mein-Mixarium / Mein-Rezeptbuch**. EU ist nicht erzwungen, aber anbietbar.

`availableEngines(euPolicy)` setzt das um: `"bindend"` → `["eu"]`, `"frei"` →
`["browser","eu"]`. Gesetzt via `SbkimSpeech.init({ euPolicy })`.

## Mehrsprachig

`SPEECH_LANGS` (Array, erweiterbar): **zwölf Sprachen seit 2026-08-12** (vorher DE / EN / RU;
Klaus 2026-08-11: *„wenn ich in Arabisch etwas hineinspreche, muss auch Arabisch als Text
herauskommen"*). Deutsch bleibt an erster Stelle. Die Liste ist ein **Angebot**: ob ein Browser eine
Sprache wirklich kann, zeigt erst der Versuch.

Die EU-Engine bekommt `alternativeLanguageCodes` — **gedeckelt auf drei** (`EU_ALT_MAX`, Befund
2026-08-12): Google Cloud Speech-to-Text nimmt höchstens drei; mit zwölf wäre jede EU-Anfrage
abgelehnt worden. Wer mehr will, übergibt `options.alternativeLanguageCodes` selbst.

**Der stille Fehlschlag** (Klaus' Sichttest 2026-08-11): Paschtu kam als „Salaam" in lateinischer
Schrift zurück, **ohne** Fehler. `scriptMismatchHint(text, code)` meldet, wenn die Schrift nicht zur
Sprache passt (ab 4 Zeichen); jeder Einbau zeigt diesen Hinweis neben `speechErrorHint`.

## Fail-soft (Pflicht)

Fehlendes Mikrofon / kein Schlüssel / Netz weg → ruhiger deutscher Hinweis
(`speechErrorHint`), **nie ein Throw**. Das Textfeld bleibt immer nutzbar.
Einziger Sync-Throw: `InvalidEuPolicyError` bei klar ungültiger `euPolicy`
(Aufrufer-Konfig-Bug).

## UX-Lehre (von BLP übernommen, „teuer gelernt")

Wer die Such-Ansicht bei jedem Ergebnis neu zeichnet, darf das Eingabefeld
**nicht** mit `value:''` neu bauen — sonst verschwindet der gesprochene Text.
Eingabe in einem State (`_query`) halten, nur beim Schließen/Öffnen zurücksetzen.
(Gilt für die komponierende Such-Ansicht, nicht für dieses Modul selbst.)

## Public surface (`window.SbkimSpeech`)

`init(config?)` · `getLanguages()` · `alternativeCodes(code)` ·
`availableEngines(euPolicy?)` · `pickEngine(euPolicy?, preferred?)` ·
`isBrowserSupported()` · `makeBrowserRecognizer(opts)` · `startRecording(options?)` ·
`recognizeEU(audio, options)` · `speechErrorHint(err)` · `scriptMismatchHint(text, code)` · `isRtl(code)` ·
`InvalidEuPolicyError` · `_meta`.

## Einordnung im Such-Werkzeug (Folge-Schritte)

Modul 21 ist **Schritt 1**. Das **SBKIM-Such-Werkzeug** (kopierbar, einbaubar in
PWA-Suchfelder + Landing-Pages) komponiert anschließend:

1. **Spracheingabe** (dieses Modul) — Eingang.
2. **Interne Suche** — Modul 03 Embedding + Modul 04 `queryLocal`.
3. **Externe KI-Suche** — Modul 04 `hybridMatch` (Richter, EU als wählbarer Provider).
4. **Knoten-Suche** — Cross-Knoten (Nachbar-Sporen als Korpus).

Die EU-Politik gilt einheitlich für Sprach-Engine **und** Richter-Provider:
bindend wo der Knoten es verlangt (BLP), sonst frei wählbar mit EU als Option.

Querverweise: [`HYBRID-MATCH-EINBAU.md`](../HYBRID-MATCH-EINBAU.md) ·
[`04_match.md`](04_match.md) · Observatorium-Werkstatt Lehre 1.

## Dritter Weg: Erkennung auf dem Gerät (Whisper) — Bauregel (Klaus 2026-11-30)

**Stand:** gebaut und gemessen in Mein Rezeptbuch (PWA 0.21.0) und Mein Mixarium (PWA 10.0.0-vor52; seit vor59 mit Ablage, Testfeld in zwei Schritten und Arbeiter, siehe Bauplan unten),
dort **im Küchen-Kern** `kern/oberflaeche/spracherkennung.mjs` (Kern 0.35.0), nicht in diesem Modul.
Die beiden neuen Apps holen ihr Mikrofon aus dem Küchen-Kern; Modul 21 dient dort nur der alten App.
**Für jede andere Pro-App mit Sprachmodul** (Familienakte, Private Brain, Privatakte, …) gilt diese
Bauregel; der Weg „geraet" kommt dort als dritte Engine neben `browser` und `eu`. Vorlage für den Code
ist die Datei im Küchen-Kern (Rechnungen ohne DOM, Laden, Aufnahme) und `neu/spracherkennung.mjs` der
beiden Apps (Gruppe, Testfeld). **Nicht zweimal bauen:** wer schon einen Lader für die Bedeutungsmodelle
hat (Modul 03, Familienakte `browser-modelle.ts`, Private Brain `pro-geraet.js`), baut daran an.

### Bauplan, Stand 2026-12-01 (am Galaxy Tab S6 bestätigt mit Mein Mixarium Pro 10.0.59)

Verbindlich für **jede** Pro-App mit Spracherkennung (APK und Windows). Quelle zum Übernehmen ist Mein Mixarium `main`; der Brief für
das Ausrollen steht in [`../BRIEF_NACHTSITZUNG_2026-12-01_SPRACHE-UND-BEDEUTUNG-ALLE-PRO-APPS.md`](../BRIEF_NACHTSITZUNG_2026-12-01_SPRACHE-UND-BEDEUTUNG-ALLE-PRO-APPS.md).

| Baustein | Datei (Mixarium) | Pflicht |
|---|---|---|
| Rechnungen, Laden, Aufnahme, Arbeiter | `kern/oberflaeche/spracherkennung.mjs` (Kern 0.36.0) | byte-gleich übernehmen; in Apps ohne Küchen-Kern über die Engine `geraet` in diesem Modul |
| Gemeinsame Ablage | `kern/oberflaeche/modellablage.mjs` | Regeln in [`../BAUREGEL_WHISPER_ABLAGE.md`](../BAUREGEL_WHISPER_ABLAGE.md) |
| Android-Plugin „ModellAblage“ | `paket/android/ModellAblagePlugin.java.vorlage` | Ordnerwahl, Lesen als Datenstrom, Schreibkanal, Prüfsumme, COOP/COEP, Erlaubnis `mikrofon` |
| Gruppe „Spracherkennung“ + Testfeld | `neu/spracherkennung.mjs` | im Aussehen der jeweiligen App |
| „Modell arbeitet“ | `denkt()` in `neu/app.mjs` + `.denkt` in `app.css` | an jedem Mikrofon-Feld und bei der Sinn-Suche |

**Was eine App damit kann:**
1. **Wahl der Erkennung:** Google (ab Werk) oder „Auf dem Gerät“ (wählbar, sobald eine Stufe da ist); je Sprache umschaltbar.
2. **Geräte-Prüfung und Vorschlag:** „Dieses Gerät: Gerätespeicher laut Browser … · passt / knapp / zu wenig“; Mittel ist „empfohlen“,
   „knapp“/„zu wenig“ steht an der Stufe; „zu wenig“ warnt vor dem Laden, sperrt nicht.
3. **Stufen laden** mit Pin und SHA-256 – vorher Blick in die gemeinsame Ablage: liegt die Stufe dort, wird sie übernommen.
4. **Gemeinsame Ablage** `KI-Modelle/Whisper-Sprachmodelle` und `KI-Modelle/Bedeutungsmodelle` (auch für die Sinn-Suche), mit Umzug.
5. **Testfeld:** Sprache, Beispielsatz, „Anderer Satz“, „Eigener Satz“; zwei Knöpfe **Google** und **Whisper**, jeder hört bis „Fertig“;
   Ergebnis-Karten mit Dauer, Trefferquote, Kerne, Platz und „nehmen“. Nur gemessene Werte.
6. **Whisper im Hintergrund** (Web Worker, Rückfall Hauptablauf); mehrere Kerne, wenn das Gerät sie zulässt (onnxruntime entscheidet).
7. **Mikrofon-Erlaubnis vorab** über das Plugin; geht die App dabei zu, macht sie nach dem Start an derselben Stelle weiter.
8. **„Modell lädt / erkennt / sucht … N s“** mit drei drehenden Punkten, ohne Neuzeichnen.

**Gemessen am Tab S6 (30.11.2026):** Google 92–93 %, 0,0–0,5 s · Mittel 60–87 %, 59–68 s, **1 Kern** (die WebView lässt nicht mehr
zu) · Umzug von Mittel und Bedeutungsmodell auf die SD-Karte bestätigt. Im Testbrowser mit Isolation: 4 Kerne, etwa doppelt so schnell.
Groß ist nirgends gemessen; es wäre genauer, aber deutlich langsamer (Encoder etwa 7-mal so schwer) und am Tab S6 „knapp“.

**Benannte Grenzen:** Windows-Ablage noch nicht gebaut · schneller am Tab S6 nur mit eigenem Rechenbaustein in der APK (nicht gebaut) ·
Whisper rechnet immer ein 30-s-Fenster · „200ml“ zusammengeschrieben wird in der Trefferquote noch nicht angeglichen · ob Modul 03 das
Bedeutungsmodell beim Lesen aus dem Ordner zusätzlich im Browser-Speicher ablegt, ist nicht gemessen.

### Stufen (fest gepinnt)

| Stufe | Modell | Download | braucht Arbeitsspeicher (Gerät) |
|---|---|---|---|
| Klein | `onnx-community/whisper-base`, int8 | 77 MB | ab 2 GB |
| Mittel (empfohlen) | `onnx-community/whisper-small`, int8 | 249 MB | ab 4 GB |
| Groß | `onnx-community/whisper-large-v3-turbo`, int8 | 1085 MB | ab 8 GB (am Tab S6 „knapp") |

- **Fester Stand je Stufe** (`revision` = Commit des Modells) steht **in der Adresse**
  (`remotePathTemplate = '{model}/resolve/<revision>/'`) — transformers.js 4.3.2 reichte `revision` nicht
  an `config.json` weiter (gemessen). So gilt der Pin auch für die kleinen Dateien.
- **SHA-256 der beiden großen Dateien** (Encoder, Decoder) wird nach dem Laden nachgerechnet; stimmt eine
  nicht, wird die Stufe gelöscht und das gesagt.
- **Quelle:** Modell direkt von Hugging Face (`huggingface.co`), Bibliothek transformers.js 4.3.2 von
  jsDelivr. *Anders als Modul 03* gibt es (noch) keinen eigenen Server davor; wer ihn will, baut ihn nach
  dem Muster von Modul 03 (eigener Server → `/models/` → Hugging Face) und behält die Pins.
- **Ablage im Browser:** Cache Storage `transformers-cache`. Apps unter derselben Adresse
  (`lausiklauskn-png.github.io`) teilen sich das: einmal geladen, von allen Apps dieser Adresse gefunden.

### Pflichten beim Erkennen

- **Ab Werk Google.** „Auf dem Gerät" ist erst wählbar, wenn eine Stufe geladen ist. Google bleibt Rückfall.
- **Stille geht nie ans Modell** (`istStille`, Schwelle `STILLE_SCHWELLE` = 0,015): gemessen erfindet Whisper auf 3 s Stille
  „und das ist ein sehr guter Punkt." ⚠ Geräusche (Bellen → „Wach!") werden **nicht** abgefangen.
- **Die eingestellte Sprache geht mit.** Gemessen: russisch gesprochen bei deutscher Oberfläche wird ins
  Deutsche **übersetzt**, nicht als Fehler gemeldet. Wer russisch diktiert, stellt Russisch ein.
- **Paschtu** (und jede Sprache in `GOOGLE_VORZUG`) bleibt von Haus aus bei Google, je Sprache umschaltbar.
- **Arbeitsspeicher:** das Modell kommt nur beim Sprechen in den Speicher und wird freigegeben, sobald die
  App in den Hintergrund geht (`freigebenImHintergrund`).
- **Android-APK:** `RECORD_AUDIO` und `MODIFY_AUDIO_SETTINGS` ins Manifest (in Rezeptbuch und Mixarium
  über `paket/android/nachbessern.mjs`, mit Probe). Ohne sie gibt es in der APK kein Mikrofon.
- **Hinweise während des Diktats ohne Neuzeichnen:** zeichnet ein Hinweis die Seite neu, schreibt das
  Diktat in ein ersetztes Feld (gemessen im Mixarium 2026-11-30).

### Geräte-Prüfung (die Maschine)

`speicherUrteil(stufe, gb)` vergleicht `navigator.deviceMemory` mit `BRAUCHT_GB` und sagt je Stufe
**passt · knapp · zu wenig**; `urteilText` macht daraus den Satz unter „Dieses Gerät". Fehlt
`deviceMemory` (Safari, manche WebViews), steht da „unbekannt" — **nicht** geraten. „Zu wenig" sperrt
nicht, sondern warnt vor dem Laden („die Erkennung kann scheitern; dann bleibt Google").
⚠ `deviceMemory` ist gerundet und gedeckelt (Chrome nennt höchstens 8); die echte Leistung zeigt erst
das Testfeld.

### Testfeld (das Sprachmodell)

In den Einstellungen, Gruppe „Spracherkennung", aufklappbar:
- **Sprache des Satzes** wählbar (alle Sprachen der App), **Beispielsatz** aus `PROBESAETZE[art]`
  (`kueche` oder `bar`, mit Mengen, Zutaten, Zeiten), **„Anderer Satz"**, **„Eigener Satz"**.
- **Nacheinander, nicht gleichzeitig** (Tab S6, 30.11.2026: unter Android hat das Mikrofon nur einer, und Google nimmt keine
  fertige Aufnahme an): zuerst die oben gewählte Erkennung, dann die andere. Den Satz spricht man zweimal; der Hinweis dazu steht
  darüber. ⚠ Die frühere Regel „einmal sprechen, alle nebeneinander“ ist damit ersetzt.
- **Trefferquote nach Vorkommen** (ein Wort des Satzes zählt, wenn es im erkannten Text vorkommt, gleich an welcher Stelle). Vorher
  Levenshtein über Wörter: zerteilte Wörter ergaben 0 % trotz fünf richtiger Wörter.
- **Jedes Mikrofon zeigt, was das Modell tut**: drei drehende Punkte, „Modell lädt …“ / „Modell erkennt …“ und die laufenden Sekunden.
- Spalten: erkannter Text · **Dauer** (Ende des Sprechens bis Text) · **Trefferquote** (Anteil der Wörter
  des Satzes, die richtig ankamen) · **Platz** (was die Stufe belegt) · „Diese Stufe nehmen".
- **Nur gemessene Werte.** Ohne Text keine Zahl (0 % wäre keine Messung); vor dem Sprechen steht „—".
- Wörter, die in den Tabellen schon anders belegt waren: Knopf „Herunterladen" (nicht „Laden"),
  Spalten „Erkennung" und „Trefferquote" (nicht „Weg", „Treffer").

### Gemessen (Testbrowser, wasm, ein Strang — **nicht am Tablet**)

| | Laden (Platte) | Trefferquote (russischer Satz, ~10 s) | Rechenzeit |
|---|---|---|---|
| Klein | 4,0 s | 55–70 % | 6–8 s |
| Mittel | 10,4 s | 85 % | 16,3 s |

Französisch beide Stufen fehlerfrei, Englisch beide richtig. **Groß ist nirgends gemessen.**
Benannte Grenzen: kein WebGPU, kein Mehrstrang (GitHub Pages ohne `crossOriginIsolated`); während Whisper
rechnet, hört niemand zu.

### Proben (in Mein Rezeptbuch / Mein Mixarium)

`test/kern-spracherkennung.test.js` (Rechnungen, 4 Sabotagen gefangen) · `tests/smoke_spracherkennung.mjs`
und `tests/smoke_neu_spracherkennung.mjs` (echtes Whisper; Mixarium misst zusätzlich den Kontrast jeder
Zeile in allen Farben) · Gegenprobe `tests/gegenprobe_neu_spracherkennung.py` (Mixarium, 11 Fälle).

### Gemeinsame Ablage für alle Pro-Apps (ausgerollt 2026-12-01)

Siehe [`../BAUREGEL_WHISPER_ABLAGE.md`](../BAUREGEL_WHISPER_ABLAGE.md).
