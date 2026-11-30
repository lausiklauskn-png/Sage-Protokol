# Brief Nachtsitzung 2026-12-01: Spracherkennung und Bedeutungssuche in alle Pro-Apps (Klaus 30.11.2026, 23:30)

## Auftrag (Klaus, sinngemäß)

> „Alles, was wir in Mein Mixarium für das Whisper-Sprachmodell und die Bedeutungssuche umgesetzt und gelernt haben, führen wir in alle
> anderen Pro-Apps ein, die Spracherkennung haben. Auch den Test, auch die automatische Erkennung dessen, was das Gerät leisten kann,
> und den Vorschlag. 1:1 übernehmen, grafisch an die Themen der jeweiligen Programme angepasst. Alle APK- und Windows-Apps sollen
> damit ausgestattet sein und aus demselben Kern die Bedeutungsmodelle und die Sprachmodelle ziehen. Morgen früh sollen alle Apps
> fertig sein. Sie müssen nicht veröffentlicht dastehen, aber updatefähig sein."

**Der Test im Mixarium ist abgeschlossen und war positiv** (am Galaxy Tab S6 bestätigt, Mixarium Pro 10.0.59, siehe
[`BAUREGEL_WHISPER_ABLAGE.md`](BAUREGEL_WHISPER_ABLAGE.md) § „Am Tab S6 gemessen“).

## Freibrief (Klaus 30.11.2026, ausdrücklich)

- **Vollkommener Freibrief.** Alle nötigen Repos selbst in die Sitzung holen (`add_repo`, `access: push`).
- **Selbstständig entscheiden, keine Nachfragen.** Jede Entscheidung wird im PR und in der CLAUDE.md der App dokumentiert.
- **Eigene PRs selbst mergen**, sobald Proben grün sind (NETZWEIT § 1). Vor dem Heben eines Zweigs auf `main` nachsehen, ob der Merge
  angekommen ist (Sage CLAUDE.md, „erst auf main nachsehen, dann Zweige heben“).
- **Merken:** Gelerntes in die CLAUDE.md der jeweiligen App und in die Bauregel in Sage schreiben, nicht nur in den Chat.
- **Mikrofon-Recht:** Klaus' Ja gilt für alle Pro-Apps mit Spracherkennung (`RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS`).
- **Nicht veröffentlichen.** Kein GitHub-Release, kein Store, kein Update-Feed. „Updatefähig“ heißt: Jede App baut eine **signierte**
  APK (bzw. ein Windows-Setup) mit **höherer Fassung und versionCode** als die installierte, die sich als Aktualisieren über die
  vorhandene installieren lässt. Gebaut als Artefakt am Lauf, wo es den Weg gibt (z. B. „Veröffentlichen“ mit `nein`).
- **Das Update-Fähnchen kommt NICHT in diese Sitzung.** Siehe Schluss.

## Was übernommen wird (Quelle: Mein Mixarium `main`, Stand 10.0.59)

| Teil | Quelle | Was es tut |
|---|---|---|
| Rechnungen, Laden, Aufnahme, Arbeiter | Mixarium `kern/oberflaeche/spracherkennung.mjs` (Kern 0.36.0, Vorlauf) | Stufen mit Pin, Speicher-Urteil, Stille, Trefferquote nach Vorkommen mit Zahlwörtern/Einheiten (de/en), Whisper im Web Worker (Rückfall Hauptablauf), Phasen „lädt/erkennt“, `rechenStand()` |
| Gemeinsame Ablage | Mixarium `kern/oberflaeche/modellablage.mjs` | `KI-Modelle/Whisper-Sprachmodelle` + `KI-Modelle/Bedeutungsmodelle`, `LIESMICH.txt` wortgleich, prüfen vor Download, `.laedt-<App>` + Umbenennen, Umzug aus dem App-Speicher (nur die 5 kleinen Dateien, die transformers.js wirklich ablegt), Mikrofon-Erlaubnis vorab mit Weitermachen nach Neustart |
| Android-Plugin | Mixarium `paket/android/ModellAblagePlugin.java.vorlage` + Einbau in `paket/android/nachbessern.mjs` | Ordnerwahl (SAF), Lesen unter `https://localhost/_modellablage/` als Datenstrom, Schreibkanal `MxAblageSchreiben` (WebMessageListener, binär), SHA-256, COOP/COEP credentialless auf der Hauptseite, Erlaubnis `mikrofon`; braucht `androidx.webkit` |
| Gruppe und Testfeld | Mixarium `neu/spracherkennung.mjs` | Wahl Google/Gerät, Stufen mit „Herunterladen“, „Dieses Gerät“ (Speicher-Urteil, Vorschlag „empfohlen“), Ablage-Zeile mit Hinweis zum Deinstallieren, Testfeld mit **zwei Knöpfen Google und Whisper**, jeder hört bis „Fertig“, Google über `diktiere` im Dauer-Modus, Ergebnisse als Karten (Dauer, Trefferquote, Kerne, Platz), `bedeutungBereit()` für die Sinn-Suche |
| „Modell arbeitet“ | Mixarium `neu/app.mjs` `denkt(anker, text)` + CSS `.denkt` | drei drehende Punkte mit laufenden Sekunden an jedem Mikrofon-Feld, im Testfeld und bei der Sinn-Suche, ohne Neuzeichnen |
| Proben | Mixarium `tests/getraenke/modellablage.test.mjs`, `tests/smoke_neu_modellablage.mjs`, `tests/getraenke/paket-android-mikrofon.test.mjs` | Ablage mit gestelltem Ordner, zwei Apps gleichzeitig, Umzug wie am Tab S6, echtes Whisper Klein aus dem Ordner, Zähler läuft beim Rechnen, Handy 360 px |

**Kern zuerst:** Kern 0.36.0 steht im Mixarium als **Vorlauf** (`KERN-PIN.json` → `vorlauf`). Zuerst byte-gleich in den Küchen-Kern von
**Mein Rezeptbuch** übernehmen (`kern/oberflaeche/spracherkennung.mjs`, `modellablage.mjs`, `kern-stand.mjs`, `KERN.json`), dort Proben,
dann im Mixarium mit `tools/kern-nachziehen.mjs` neu pinnen. **Ein Kern, eine Quelle.**

**Für Apps ohne Küchen-Kern** (Familienakte, Private Brain Pro, Private Akte, Datei-Organizer, Workflow PDF Pro, BookLedgerPro, …) gilt
[`components/21_spracheingabe.md`](components/21_spracheingabe.md) § „Dritter Weg“: Whisper als Engine `geraet` **in Modul 21**, in Sage
gebaut und mit Pin nachgezogen (nie in einer App ändern). Dafür die Rechnungen und die Ablage aus dem Kern **byte-gleich** als
Baustein mitnehmen, nicht abschreiben. Vorhandene Lader erweitern statt daneben neu bauen: Familienakte `app/browser-modelle.ts` /
`FamilyModels`, Private Brain `native/pro-geraet.js` / `ProMeaning` / `SemanticModel`, Datei-Organizer `src/arbeit.ts`.

**Bedeutungssuche:** Alle Apps ziehen das Bedeutungsmodell (`Xenova/multilingual-e5-small`, quantisiert, Stand `761b726…`) aus
`KI-Modelle/Bedeutungsmodelle/` (Modul 03 über `SBKIM_MODEL_ROOT`, eigene Lader über denselben Ordner). Die Apps mit eigenem Lader
(FamilyModels, ProMeaning) bekommen denselben Ordner und dieselbe Prüfsumme.

## Welche Apps

Zuerst selbst feststellen (in jedem Repo nachsehen, nicht raten): **Pro-App mit APK und/oder Windows-Paket UND Spracherkennung
(Mikrofon/Diktat).** Kandidaten laut Brief 30.11. und Repo-Liste: Mein Rezeptbuch, Meine Familienakte, Privat-Brain-Pro, Private-Akte,
Datei-Organizer, Workflow-PDF-Pro, BookLedgerPro, Familienbuero-Pro. Die Liste mit Ergebnis (hat Sprache ja/nein, APK, Windows) in den
Abschluss-Brief schreiben.

Reihenfolge: **Mein Rezeptbuch** (Kern-Quelle, gleiche Bauart wie Mixarium), dann die Apps mit Modul 21, Android vor Windows.

## Windows

Noch nirgends gebaut. Gleiche Namen und gleiche `LIESMICH.txt`; Ordnerwahl über den Dialog des Windows-Pakets, Lesen und Schreiben
über die Hülle (kein base64 über eine Brücke für große Dateien). Wo die Hülle das nicht trägt: als benannte Grenze stehen lassen und
die Windows-Fassung mit Whisper im App-Speicher ausliefern (wie die PWA), nicht raten.

## Worauf achten (jede Zeile hat im Mixarium etwas gekostet)

- **Testfeld: nichts gleichzeitig, nichts automatisch.** Unter Android hat das Mikrofon nur einer; Google nimmt keine fertige Aufnahme.
  Zwei Knöpfe, jeder hört bis „Fertig“. Google über **denselben Weg wie das Diktat** (`diktiere`, Dauer-Modus), sonst hört es im
  Testfeld nichts. Der Hinweis über den Knöpfen muss zum Verhalten passen.
- **Trefferquote nach Vorkommen**, Zahlwörter und Einheiten angeglichen; „200ml“ (zusammengeschrieben) ist noch nicht angeglichen.
- **Kerne:** nicht selbst auf 1 sperren; onnxruntime entscheidet. Die WebView des Tab S6 lässt nur 1 zu (gemessen) – die Karte sagt es.
- **Umzug:** nur die Dateien verlangen, die transformers.js wirklich ablegt (Whisper: 5 kleine; e5: config, tokenizer, tokenizer_config).
- **Ordnerwahl:** oberster Ordner der SD-Karte ist nicht wählbar. Vor dem Öffnen der Ordnerwahl sagen: „Lege einen Ordner
  `KI-Modelle` an und wähle ihn. Alle Apps wählen denselben.“ (im Mixarium noch nicht eingebaut – überall gleich nachtragen).
- **Hinweise während des Diktats ohne Neuzeichnen**; die Gruppe braucht `min-width:0`; Kontrast in allen Themen messen.
- **Chromium im Testbrowser hat ein eigenes `SpeechRecognition`** – eine Probe muss beide Namen stellen.
- **Wächter, die blind waren:** „zwei Apps gleichzeitig“ lief im Gleichschritt (Fall mit langsamerer zweiter App nötig); der
  Zähler-Wächter maß beim Laden statt beim Rechnen. Jede neue Probe mit Gegenprobe.
- **Maven Central drosselt** gelegentlich (429): einmal neu starten, kein Code-Fehler.
- Erklärtexte hinter ⓘ, anfangs zu; im Testfeld nur gemessene Werte; Kontrast; Handy-Breite.

## Proben je App

Rechnungen + Ablage (Node, mit Sabotage-Gegenprobe) · Testfeld mit gestellter Erkennung · Android-Paket-Probe (Plugin, Erlaubnisse,
webkit) · Gradle-Bau in der CI · signierter Bau mit höherer Fassung. Am Tab S6 misst Klaus morgen.

## Zum Schluss dieser Sitzung (Pflicht)

1. Je App: PR gemergt, signiertes Artefakt gebaut (Link), Fassung genannt.
2. In Sage `BAUREGEL_WHISPER_ABLAGE.md` und Modul-Stand nachziehen.
3. **Automatisch den Brief für die Folgesitzung schreiben: „Update-Fähnchen“** – nach dem Muster der Private Akte (DoUpdates,
   `family-projekt.de/updates/<app>/aktuell-android.json` + `.sig`), für alle Pro-Apps, mit der Liste, was je App fehlt, und den zwei
   Geheimnissen je Repo (`UPDATE_SIGNING_KEY`, `UPDATE_UPLOAD_KEY`), die Klaus eintragen muss. Als Datei in Sage `docs/` und als
   Codeblock im Chat.
4. Klaus eine Übersicht im Chat: App · Fassung · Link zum signierten Artefakt · was am Tab S6 zu prüfen ist.

## Startauftrag zum Einfügen

```
Nachtsitzung. Lies in Sage-Protokol docs/BRIEF_NACHTSITZUNG_2026-12-01_SPRACHE-UND-BEDEUTUNG-ALLE-PRO-APPS.md und arbeite ihn ganz ab.
Vollkommener Freibrief: alle nötigen Repos selbst dazunehmen, selbst entscheiden, keine Nachfragen, eigene PRs mergen, Gelerntes
merken. Nicht veröffentlichen, aber jede App updatefähig signiert bauen. Am Ende automatisch den Brief „Update-Fähnchen“ für die
Folgesitzung schreiben. Sparsam mit Tokens.
```
