# Bauregel: gemeinsame Ablage der Sprachmodelle (Whisper) für alle Pro-Apps

> **Stand 2026-12-01 (Nacht): in alle Pro-Apps ausgerollt, siehe Abschnitt „Ausgerollt in alle Pro-Apps“.** Zuerst gebaut in Mein Mixarium (Android-APK) und am Galaxy Tab S6 bestätigt** (Mixarium 10.0.59, Klaus 30.11.2026 23:21:
> Ordner `KI-Modelle` auf der SD-Karte gewählt, Mittel zog aus dem App-Speicher um, „Platz 249 MB“ statt 252, Erkennung läuft aus dem
> Ordner). Entschieden von Klaus
> am 2026-11-30, gebaut am 2026-12-01 (Mixarium PWA 10.0.0-vor53, Kern 0.36.0 als Vorlauf). Danach Mein Rezeptbuch und jede
> Pro-App mit Sprachmodul (Familienakte, Private Brain, Privatakte, …). **Windows ist noch nicht gebaut.**
> Bauregel der Erkennung selbst: [`components/21_spracheingabe.md`](components/21_spracheingabe.md)
> § „Dritter Weg: Erkennung auf dem Gerät".
>
> **Bausteine zum Übernehmen (byte-gleich, nicht abschreiben):** im Repo Mein-Mixarium
> `kern/oberflaeche/modellablage.mjs` (was geschieht: prüfen, holen, umziehen, LIESMICH, Mikrofon-Erlaubnis vorab; in Node prüfbar)
> und `paket/android/ModellAblagePlugin.java.vorlage` (Plugin „ModellAblage“: Ordnerwahl, Lesen unter
> `https://localhost/_modellablage/…` als Datenstrom, Schreiben über den WebMessageListener `MxAblageSchreiben` mit Binärstücken,
> SHA-256, Umbenennen; eingebaut von `paket/android/nachbessern.mjs`, braucht `androidx.webkit`). Proben:
> `tests/getraenke/modellablage.test.mjs`, `tests/smoke_neu_modellablage.mjs`.

## Warum

Jede APK ist für Android eine eigene App mit eigenem, abgeschlossenem Speicher. Ohne gemeinsame Ablage lädt
**jede** Pro-App dasselbe Modell noch einmal — bei Stufe Groß über 1 GB je App. Die PWAs im Chrome teilen
sich ihren Speicher schon (gleiche Adresse), die APKs nicht.

Klaus 2026-11-30: *„wo es abgelegt wird, holen die Apps sich das ab. Wenn ich jetzt zum Beispiel einen
Speicher im Tab S6 wähle, zum Beispiel den SD-Speicher, dann holen sich die Apps den vom SD-Speicher ab."*

## Wie

1. **Knopf „Ablage wählen"** in der Gruppe „Spracherkennung". Er öffnet die **Ordner-Auswahl von Android**
   (Storage Access Framework, `ACTION_OPEN_DOCUMENT_TREE`) — SD-Karte oder interner Speicher. Die App hält
   die Erlaubnis dauerhaft (`takePersistableUriPermission`). **Keine** Sonder-Erlaubnis wie
   `MANAGE_EXTERNAL_STORAGE`.
2. **Jede App wählt einmal denselben Ordner.** Android erlaubt das Teilen nur über diese Wahl durch den
   Menschen; eine App kann den Ordner einer anderen nicht von selbst finden.
3. Die App **lädt dorthin** (mit Pin und SHA-256 wie in Modul 21) und **liest von dort** — über einen kleinen
   Android-Baustein (Muster: das Vollbild-Plugin in `paket/android/nachbessern.mjs`), der die Dateien der
   WebView unter einer eigenen Adresse bereitstellt. **Keine Kopie** in den App-Speicher, sonst läge das
   Modell wieder doppelt da. ⚠ Nicht über die Capacitor-Brücke als base64 schicken (250 MB+).
4. Findet eine App im Ordner eine Stufe mit passender Prüfsumme, ist sie **sofort verfügbar** — kein Download.

## Name und Aufbau — überall gleich

Der Ordner gehört **keiner** App. Name, Unterordner und Notiz sind in allen Apps **wortgleich**, sonst legt
jede ihren eigenen an.

```
Whisper-Sprachmodelle/
  LIESMICH.txt
  Klein (whisper-base)/            onnx/encoder_model_int8.onnx, onnx/decoder_model_merged_int8.onnx, config.json, …
  Mittel (whisper-small)/
  Groß (whisper-large-v3-turbo)/
```

Unterordner-Inhalt = die Dateien genau so, wie sie unter `…/resolve/<revision>/` bei Hugging Face liegen.

**`LIESMICH.txt`** (Deutsch, von der ersten App angelegt, von jeder weiteren ergänzt):
- was das ist: Sprachmodelle für die Spracherkennung auf dem Gerät;
- **welche Apps den Ordner benutzen** — jede App trägt sich beim Wählen mit Namen ein;
- Größe je Stufe;
- dass man den Ordner **gefahrlos löschen** kann, wenn keine der Apps mehr installiert ist; die Apps fallen
  dann auf Google zurück oder laden neu.

## Deinstallieren und Löschen

- Android löscht beim Deinstallieren **nur** den eigenen Speicher einer App. Der gewählte Ordner **bleibt** —
  gewollt, sonst nähme das Deinstallieren einer App den anderen das Modell weg. Eine App kann beim
  Deinstallieren keinen Code mehr ausführen.
- Darum steht in der Gruppe „Spracherkennung" dauerhaft: *„Das Modell liegt in ‚Whisper-Sprachmodelle' auf
  {Ort} und bleibt beim Deinstallieren erhalten. Löschen über den Mülleimer oder die Datei-App."*
- Der **Mülleimer** an einer Stufe löscht sie auch im gemeinsamen Ordner. Steht in `LIESMICH.txt` eine
  andere App, fragt er vorher: *„Wird auch von {App} benutzt. Trotzdem löschen?"*

## Wie es gebaut ist (Mixarium, 2026-12-01)

- Geladen wird nach `<Ordner>/.laedt-<App>/`, die zwei großen Dateien werden nachgerechnet, erst dann wird umbenannt. Liegt die Stufe
  inzwischen da (eine andere App war schneller), wird der eigene Download verworfen.
- Wird „Ablage wählen“ getippt, ziehen schon geladene Stufen und das Bedeutungsmodell aus dem Speicher der App um: kopieren, prüfen,
  erst dann dort löschen.
- Das **Bedeutungsmodell** (`Xenova/multilingual-e5-small`, quantisiert, fester Stand `761b726…`) liegt in
  `Bedeutungsmodelle/Xenova/multilingual-e5-small/`. Modul 03 liest es über `SBKIM_MODEL_ROOT` von dort, ohne Änderung an Modul 03.
- Whisper liest aus dem Ordner ohne Zwischenspeicher des Browsers (`useBrowserCache` aus), damit nichts doppelt liegt.
  ⚠ Modul 03 (transformers.js 2.17.2) erlaubt das nicht von außen und legt das Bedeutungsmodell vermutlich zusätzlich in den
  Browser-Speicher. Das ist nicht gemessen.
- Die Mikrofon-Erlaubnis wird **vorher** über das Plugin geholt. Geht die App dabei zu, macht sie nach dem Start an derselben Stelle
  weiter (Brief Tab S6: „App ging nach der Erlaubnis kurz zu“).

## Am Tab S6 gemessen (30.11.2026, Mixarium 10.0.57–10.0.59)

- **Ordner wählen:** Android lässt den obersten Ordner der SD-Karte nicht wählen („Diesen Ordner verwenden“ ausgegraut). Weg: in der
  Ordnerwahl einen Ordner **`KI-Modelle`** anlegen und ihn wählen; die App legt `Whisper-Sprachmodelle/` und `Bedeutungsmodelle/`
  darin an. **Jede App wählt denselben `KI-Modelle`.**
- ⚠ **Der erste Umzug zog still nichts um:** verlangt waren 10 kleine Dateien je Stufe, transformers.js 4.3.2 legt im App-Speicher nur
  5 ab (`config.json`, `generation_config.json`, `preprocessor_config.json`, `tokenizer.json`, `tokenizer_config.json`). Jetzt zählen
  nur diese 5; fehlt eine, kommt sie über das Netz. Ein Umzug, der nichts findet, sagt es.
- **Kerne:** die WebView des Tab S6 lässt nur **einen** Kern zu (onnxruntime fällt selbst zurück; die Karte im Testfeld zeigt es).
  Mittel braucht dort 59–68 s je Satz. Im Testbrowser mit Isolation: 4 Kerne, etwa doppelt so schnell. Schneller am Tab S6 nur mit
  einem eigenen Rechenbaustein in der APK (nicht gebaut).
- **Testfeld:** zwei Knöpfe „Google“ und „Whisper“, jeder hört bis „Fertig“ (unter Android hat das Mikrofon nur einer, und Google brach
  beim Luftholen ab). Trefferquote nach Vorkommen, Zahlwörter und Einheiten angeglichen (de/en).
- Gemessen: Google 92–93 %, Mittel 60–87 % (je nach Satz und Sprechweise).

## Grenzen

- **PWA im Chrome auf Android:** keine Ordner-Wahl (File System Access gibt es dort nicht). Die PWAs behalten
  ihren eigenen Speicher, den sie unter derselben Adresse schon teilen.
- **Windows:** eigener Weg (ein gewählter Ordner im Dateisystem); gleiche Namen und gleiche `LIESMICH.txt`.
- **Prüfung bleibt Pflicht**, auch bei „nicht groß testen" (Klaus 2026-11-30): Prüfsumme beim Laden und ein
  kurzer Start je APK. Stufe Groß ist nirgends gemessen und bleibt am Tab S6 als „knapp" markiert.

## Ausgerollt in alle Pro-Apps (Nachtsitzung 2026-12-01)

Ein Kern, eine Quelle: **Mein Rezeptbuch `kern/oberflaeche/` @ `43f935b` (Kern 0.36.0)** – `sprache.mjs`, `spracherkennung.mjs`,
`modellablage.mjs`. Apps ohne Küchen-Kern tragen diese drei Dateien **byte-gleich mit Pin** (`HERKUNFT.json`) und ziehen sie mit
`tools/sprachkern-nachziehen.mjs [--pruefen]` nach (die Prüfung läuft in Bau/CI). Das Android-Plugin ist je App aus
`Mein-Mixarium/paket/android/ModellAblagePlugin.java.vorlage` @ `76326c5` erzeugt (nur das Paket ersetzt).

**Entscheidung (benannt):** Whisper kam **nicht** als Engine `geraet` in Modul 21. Die Mikrofone dieser Apps laufen nicht über
Modul 21 (ProSpeech, FamilienakteSpeech, DoSpeech, BlpSpeech, eigene Diktate); eine Engine dort hätte keine App erreicht. Gemeinsam
ist stattdessen der Kern mit Pin – dieselbe Rechnung, dieselbe Ablage, dieselben Stufen und Prüfsummen.

| App | Fassung | Ablage (APK) | Bedeutungsmodell aus `KI-Modelle/Bedeutungsmodelle` | COOP/COEP | signierte APK (Lauf-Anhang) |
|---|---|---|---|---|---|
| Mein Rezeptbuch | 0.22.0 | ja | ja (Sinn-Suche) | ja | Lauf 46532970816 |
| Mein Mixarium | 10.0.60 | ja | ja | ja | Lauf 46533506517 |
| Meine Familienakte | 2.28.87 | ja | nur ablegen; lesen erst nach Nachzug von FamilyModels aus Private Brain 1.0.62 | **nein** (Rahmen, Anmeldefenster) → 1 Kern | Lauf 46540533660 |
| Private Brain Pro | 1.0.62 | ja (Plugin im Paket `de.familyprojekt.modellablage`, per Reflexion) | ja (e5-small; base/large bleiben im App-Speicher) | nur bei „Auf dem Gerät“ | Lauf 46539844511 |
| Datei-Organizer | 0.4.32 | ja | – (keine Bedeutungssuche) | ja | Lauf 46535202384 |
| Workflow PDF Pro | 1.0.21 | ja | ja (Knopf „In die Ablage holen“) | über Service Worker vermutlich nicht → 1 Kern | Lauf 46540456017 |
| BookLedgerPro | 0.1.20 | ja | ja (Belegsuche) | ja, auf jeder eigenen Seite | Lauf 46534934782 |
| Familienbüro Pro | 0.1.4 | ja | – (keine Bedeutungssuche) | **nein** (Editor-Rahmen) → 1 Kern | Lauf 46537138168 |
| Private Akte | 0.9.19 | ja (über den Klon Private Brain Pro im Rahmen) | im Rahmen ja; die eigene Bedeutungssuche der Hülle nicht angeschlossen | **nein** (Rahmen) → 1 Kern | Lauf 46546486441 |

Familienbüro bekam dabei überhaupt erst ein Diktat: Mikrofon + Sprachmarke oben rechts in jedem Editor (Text, Tabelle, Folien),
Text an der Cursorstelle.

**Gelernt beim Ausrollen:**
- **Fast jede App ersetzt den WebViewClient selbst** (Mail-Links, eigene Abfänger). Das Plugin darf darum keinen eigenen setzen; die
  App ruft `abfangen()`/`isolieren()` aus ihrem vorhandenen Abfänger auf – und, wo ein Service Worker die Seite bedient, auch aus dem
  ServiceWorkerClient. Proben dafür: „mit `setWebViewClient` im Plugin → rot“.
- **COOP/COEP bricht eingebettete Rahmen und Anmeldefenster.** Wo die App solche hat, bleibt es aus; Whisper rechnet dann auf einem Kern
  (am Tab S6 ohnehin nur einer).
- **„Signiert, aber nicht veröffentlicht“ fehlte in fast jedem Release-Workflow** – ergänzt als Eingang `nur_anhang` / `veroeffentlichen=nein`
  / `signieren=ja` / `dry_run`: signieren, im Emulator überinstallieren, nur als Lauf-Anhang hochladen.
- **`handy/android/` stand in `.gitignore`** (Familienbüro): Vorlagen fürs frisch erzeugte Android-Projekt nie dorthin legen.
- **Maven Central drosselt** (Could not find …): einmal neu starten reichte jedes Mal.
- Der Kern hat nur Küchen- und Bar-Sätze; Büro-Apps nehmen im Testfeld die Küchensätze oder „Eigener Satz“ (offen: Büro-Sätze im Kern).

**Windows (alle Apps):** keine Ablage; Whisper liegt im Speicher der WebView wie in der PWA, die Gruppe zeigt kein „Ablage wählen“.
Ob WebView2 das Mikrofon für Whisper freigibt, ist nirgends gemessen. Nichts davon ist am Gerät gemessen.
