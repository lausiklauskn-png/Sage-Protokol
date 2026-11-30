# Bauregel: gemeinsame Ablage der Sprachmodelle (Whisper) für alle Pro-Apps

> **Stand 2026-11-30: geplant, nicht gebaut.** Entschieden von Klaus am 2026-11-30. Gebaut wird zuerst in
> Mein Rezeptbuch und Mein Mixarium, **nachdem** am Galaxy Tab S6 geprüft ist, dass Whisper in der APK
> überhaupt läuft. Danach in jeder Pro-App mit Sprachmodul (Familienakte, Private Brain, Privatakte, …).
> Bauregel der Erkennung selbst: [`components/21_spracheingabe.md`](components/21_spracheingabe.md)
> § „Dritter Weg: Erkennung auf dem Gerät".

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

## Grenzen

- **PWA im Chrome auf Android:** keine Ordner-Wahl (File System Access gibt es dort nicht). Die PWAs behalten
  ihren eigenen Speicher, den sie unter derselben Adresse schon teilen.
- **Windows:** eigener Weg (ein gewählter Ordner im Dateisystem); gleiche Namen und gleiche `LIESMICH.txt`.
- **Prüfung bleibt Pflicht**, auch bei „nicht groß testen" (Klaus 2026-11-30): Prüfsumme beim Laden und ein
  kurzer Start je APK. Stufe Groß ist nirgends gemessen und bleibt am Tab S6 als „knapp" markiert.
