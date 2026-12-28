# Bauregel: Bedeutungssuche — Vektoren behalten und nur den Unterschied nachlesen

Für alle Apps mit Bedeutungssuche (Mein Rezeptbuch, Mein Mixarium, Privatakte, Familienakte, Datei-Organizer …).
**Dies ist die einzige Quelle.** Die Vektoren sollen den Neustart überleben, und nachgelesen wird nur der
Unterschied, wie bei einer Synchronisation. Rückweg für Verbesserungen: Sitzungen → HS-WPP → MR+MX → Sage.

Übernommen am 2026-12-28 aus Mein-Rezeptbuch `docs/BAUREGEL_VEKTOREN_NACHLESEN.md` (`bdd7bbee`). Messwerte und
Tagebuch gehören nach Kimhub `forschung/`, nicht hierher.

Vorbild im Code: `kern/suche/vektorspeicher.mjs` (Küchen-Kern), benutzt in `neu/sinn-lesen.mjs` von Mein
Rezeptbuch und Mein Mixarium. Modulkarte: [`components/03_embedding.md`](components/03_embedding.md).
**Modul 03** mit Fristen und Neustart ist auf Sage `main` (#1228, `f172cde5`, `03_embedding.js` sha256 `1293977f…2078`); die Apps ziehen
`src/modules/03_embedding.js` byte-gleich nach.

**Kernregel:** „bereit“ nur mit Zahl und nie bei leerem Index; Fehler nie still überspringen.

## 1 · Warum

Ohne Speicher rechnet die App nach jedem Neustart **alle** Einträge neu; auf einem Tablet sind das Minuten.
Scheitert das Rechnen still, ist der Index leer, und die Suche findet nichts (Befund am Gerät).
Mit Speicher wird nur gerechnet, was neu ist oder sich geändert hat.

## 2 · Ablage

- **IndexedDB, eigene Datenbank je App bzw. Ausgabe.** Der Name folgt den übrigen Speicher-Schlüsseln der App, im Rezeptbuch etwa `KuechenKern-vektoren-<ausgabe>`.
  - Apps auf demselben Ursprung (z. B. `…github.io`) dürfen sich die Datenbank **nie** teilen.
- **Je Eintrag eine Zeile, Schlüssel ist die Kennung des Eintrags (uid):**
  - `{ uid, fp, vec, m }`
  - `fp` ist der Fingerabdruck des Suchtexts, `vec` ein `Float32Array` mit der Länge der Modell-Dimension (e5-small: 384), `m` die Modellkennung.
- **Nie in Sicherung, Tresor-Export oder QR-Code.** Die Vektoren werden auf jedem Gerät selbst gerechnet: Sie sind groß, und sie hängen am Modell.
  Die Probe prüft, dass im Zustand der App kein Vektor liegt.
- Die Datenbank kann fremd angelegt sein, ohne Tabelle. Dann wird die Tabelle mit einer höheren Fassung **nachgerüstet**, statt dass die App „Speicher voll“ meldet. Dafür gibt es eine Probe.

## 3 · Fingerabdruck

- **Apps ohne Tresor** (Rezeptbuch, Mixarium): SHA-256 über genau den Text, der eingebettet wird, also `passage(eintrag)`.
  Ändert sich etwas, das in den Suchtext eingeht (Name, Zutat, Kategorie, Merkmal), ändert sich der Fingerabdruck.
- **Apps mit Tresor oder Akten** (Privatakte, Familienakte …): siehe § 8. Dort reicht ein bloßer SHA-256 nicht.

## 4 · Modellkennung

Die Kennung muss sich ändern, **sobald sich das Modell ändert**. Hinein gehören:

- der Modellname, etwa `Xenova/multilingual-e5-small`;
- der feste Stand (Revision) und der SHA-256 der Modelldatei, aus dem Pin der Modell-Ablage;
- die Fassung der Rechenbibliothek (transformers.js), denn sie bestimmt Zerlegung und Rechnung;
- die **Länge des Vektors** (`dim384`), die Quantisierung (`q8`) und die **Fassung des Präfixes** (`praefix-e5-1`: „passage: “ / „query: “);
- die Art des Texts (`passage`).

Küchen-Kern heute: `Xenova/multilingual-e5-small@761b726dd34f#f80102d3f2a1229f|dim384|q8|praefix-e5-1|transformers-2.17.2`.

**Regeln, unabhängig vom Modell** (Vorbild Familienakte `app/private-meaning-index.ts`, `sameModel`):

- Die Kennung kommt aus der **geprüften Prüfsumme** der geladenen Datei, nicht nur aus dem Namen. Gefahr: eine neue Revision im selben Ordner.
  Gibt es keinen Pin, gehört der SHA-256 der Gewichtsdatei hinein.
- **Nie zwei Modelle mischen.** Stimmt Kennung oder Länge nicht, wird der Eintrag verworfen und neu gelesen. Eine andere Länge ist nie „dasselbe Modell“.
- **Bestand ohne Kennung** (alte Einträge) gilt als das heutige e5-small `761b726d`, Länge 384. Im Kern: `(e.m ?? MODELL_KENNUNG) !== kennung`.
- Beim Wechsel der Stufe (small → base → large) bleiben die alten Vektoren stehen, **bis die neuen fertig sind**.
- Gemeinsamer Ordner „KI-Modelle“: Ein anderes Modell dort darf nie still als dasselbe zählen. Darum Prüfsumme, nicht Ordnername.

**Modellliste (Stand 2026-12-26):**

| App | Modell | Revision | Datei, Größe, SHA-256 | Länge |
|---|---|---|---|---|
| Mein Rezeptbuch, Muttis, Mein Mixarium, Workflow PDF | Xenova/multilingual-e5-small | 761b726dd34fb83930e26aab4e9ac3899aa1fa78 | onnx/model_quantized.onnx, 118 308 185 B, f80102d3…c193 | 384 |
| Familienakte, Private Brain Pro (Stufe base) | e5-base | 1ec92430… | – | 768 |
| Familienakte, Private Brain Pro (Stufe large) | e5-large | 00fc3aeb… | – | 1024 |

Ordner: `KI-Modelle/Bedeutungsmodelle/Xenova/multilingual-e5-small/`.
⚠ **Rezeptbuch und Mixarium: mit Ablage (APK) genau diese Revision, per SHA-256 geprüft. Ohne Ablage lädt Modul 03 vom Stand „main“ bei
Hugging Face, ohne Revision.** Die Kennung nennt trotzdem 761b726d; ändert jemand „main“, merkt sie es nicht (Grenze unten).

**Andere Kennung:** Alles wird verworfen und einmal neu gelesen, mit der Meldung *„Neues Sprachmodell – alle Einträge werden einmal neu gelesen“*.

⚠ **Fehlerquelle:** Die Fassung der Bibliothek steht doppelt, in der Kennung und im Lader (Modul 03). Eine Probe muss darauf bestehen, dass beide gleich sind.
Sonst blieben nach einem Wechsel alte Vektoren stehen.

⚠ **Grenze:** Ohne Modell-Ablage lädt Modul 03 vom Stand „main“ bei Hugging Face. Ändert jemand dort die Datei, merkt die Kennung das nicht.
Mit Ablage wird die Datei per SHA-256 geprüft.

## 5 · Abgleich (beim Start, beim Einschalten, vor jeder Suche)

1. **Vorbereiten:** alle Einträge aus dem Speicher laden, dann für jeden aktuellen Eintrag den Fingerabdruck rechnen.
   - `zuLesen` = Einträge ohne gespeicherten Vektor oder mit anderem Fingerabdruck.
   - Dabei wird **nicht** gerechnet und **kein** Modell geladen.
2. **Ist `zuLesen` 0:** Den Index aus dem Speicher bauen, ohne Modell und ohne Ladebalken, dann nur der Abschluss *„Sinn-Suche bereit · 43 Rezepte“*.
   - Das Modell lädt erst, wenn jemand sucht, für den Fragevektor.
3. **Ist `zuLesen` > 0:** Das Modell laden, nur diese Einträge einbetten und den Fortschritt über genau diese zeigen: *„2 neue/geänderte Rezepte werden gelesen: 1“*.
4. **Gelöschte Einträge** werden aus dem Speicher entfernt.
5. **„Neu lesen“ beim Einschalten** heißt Abgleich: Fingerabdrücke vergleichen, nicht alles neu einbetten.
6. **Beim Start** liest die App nur, wenn kein Download nötig ist:
   - entweder ist alles im Speicher,
   - oder das Modell liegt schon auf dem Gerät (Ablage oder Cache).

## 6 · Schreiben und Fehlerfall

- **Gebündelt und blockweise:** eine Transaktion je 25 Einträge (`BLOCK`), nicht je Eintrag einzeln.
  - Wird das Lesen abgebrochen (App zu, Neuladen), beginnt es beim nächsten Mal **nicht von vorn**.
- **Ein Eintrag, dessen Einbetten scheitert, wird nicht gespeichert.** Er bleibt „fehlt“ und wird beim nächsten Mal wieder versucht.
- **Ein beschädigter oder fremder Eintrag wird verworfen, nie benutzt.** Das gilt für falsche Länge, NaN, einen Vektor, der kein `Float32Array` ist, und einen Fingerabdruck, der kein Hex ist.
- **Speicher voll oder gesperrt:** Die App läuft weiter wie ohne Speicher, nur im Arbeitsspeicher. Sie sagt es **einmal**: *„Der Speicher des Geräts nimmt die Sinn-Suche nicht auf …“*.
- **Kein stilles Scheitern:**
  - Scheitern einige Einträge, erscheint eine Meldung mit Zahl und „Erneut versuchen“.
  - Scheitern alle, ist das ein Fehler und kein „bereit“.
  - Ein leerer Index gilt **nie** als bereit (`index.length`, nicht `index`).
  - Jede Suche hat eine Frist.

## 7 · Proben, die jede App braucht

| Probe | erwartet |
|---|---|
| Start mit allen Vektoren im Speicher | 0 Einbettungen, kein Modell, kein Ladebalken, „bereit · n“ |
| ein Eintrag geändert / ein neuer / ein gelöschter | genau 1 / 1 / 0 Einbettungen; der gelöschte ist aus dem Speicher |
| andere Modellkennung | alle neu, mit Meldung |
| gescheiterter Eintrag | nicht gespeichert, beim nächsten Start erneut versucht |
| kaputter Speicher (Länge, NaN, Typ) | verworfen, neu gelesen |
| Speicher voll (Quota) | läuft im Arbeitsspeicher, sagt es einmal |
| Abbruch mitten im Lesen | danach nur der Rest |
| fremd angelegte Datenbank ohne Tabelle | wird nachgerüstet |
| Vektoren im Zustand, in der Sicherung, nach draußen | nirgends |
| 2800 gestellte Einträge | Abgleich beim Start unter 1 s, Zeit nennen |
| Gegenprobe je Riegel | jeder Fall rot mit dem Namen seiner Zusicherung |

Im Rezeptbuch: `tests/smoke_neu_vektoren.mjs`, `test/kern-vektorspeicher.test.js`, `tests/gegenprobe_vektoren.mjs`.

**Prüfablauf (a)–(f), Modul 03 gestellt:**

| | gestellt | erwartet |
|---|---|---|
| (a) | `embedPassage` wirft immer | „n von m … konnten nicht gelesen werden“, kein „bereit“, „Erneut versuchen“ |
| (b) | `embedPassage` / `embedQuery` hängen | nach 20 s Wachzeit Abbruch, Modul 03 vom Gerät neu; hängt es wieder und kam das Modell aus dem Ordner, Frage „Neu aus dem Netz laden (ca. 120 MB)?“; nie beim Start |
| (c) | Neustart mit gespeicherten Vektoren | 0 Einbettungen, „bereit“ |
| (d) | ein Eintrag geändert | genau 1 Einbettung |
| (e) | andere Modellkennung | alle neu, mit Meldung |
| (f) | Suche | endet spätestens nach 30 s Wachzeit mit Treffern oder Meldung |

Zusammenspiel: Modul 03 hat eigene Fristen (ein Text rund 45 s Wachzeit). Die App-Frist ist kürzer und beendet den
alten Rechenteil, bevor neu geladen wird; die abgebrochene Suche wiederholt die App.

## 8 · Apps mit Tresor oder Akten (Privatakte, Familienakte …)

Dort gilt mehr, und es weicht vom Rezeptbuch ab:

- **Abschnitte, Vektoren und Fingerabdrücke liegen nie lesbar in IndexedDB**, sondern nur versiegelt mit dem Tresorschlüssel.
  Auch ein Vektor verrät Inhalt, denn aus Vektoren lassen sich Texte teilweise zurückgewinnen.
- **Der Fingerabdruck ist ein HMAC** mit einem Schlüssel aus dem Tresor, kein bloßer SHA-256.
  Ein SHA-256 verrät, ob ein bestimmter Text vorhanden ist: Wer einen Satz vermutet, rechnet seinen SHA-256 und vergleicht.
  Ein HMAC ohne Schlüssel kann das niemand.
- **Gesperrter Tresor = kein Abgleich.** Der Speicher wird erst nach dem Entsperren geöffnet, und mit dem Sperren wird der Index im Arbeitsspeicher verworfen.
- Rezeptbuch und Mixarium haben keinen Tresor für ihre Rezepte. Dort ist der SHA-256 in Ordnung, und die Vektoren liegen unversiegelt.
  Das ist ein bewusster Unterschied, kein Versehen.

## 9 · Vorbild für das Fortsetzen mittendrin

Der Workflow-PDF-Kern speichert blockweise, mit einer Signatur je Dokument (`assets/app.js`: `vektorenNachholen`,
`vektorenAusSpeicher`). Nur als Verweis genannt, beim Übernehmen nicht nachgelesen.

## 10 · Fristen: ein Wächter gegen Hängen, keine Grenze für die Dauer

- **Jedes** `await embedPassage` / `embedQuery` hat eine Frist. Ein Worker kann **nach** dem Laden sterben oder hängen.
- Die Frist zählt in **Wachzeit**: ist die Seite verborgen (Standby, andere App), ruht die Uhr (`mitWachfrist`, `visibilitychange`).
- Das Lesen des ganzen Bestands hat **nie** eine Gesamtfrist. Es dauert, so lange es dauert.
- Die **Suchfrist 30 s** gilt nur für eine Suche (Frage einbetten und vergleichen), nie für das Lesen davor.
- **App-Seite:** Frist je Einbettung 20 s. **Modul 03** hat eigene Fristen: je Text 20 s, mindestens 40 s je
  Aufruf, Laden 600 s ohne Fortschritt; Fehler mit `code` (`zeitueberschreitung`, `rechenteil_ausgefallen`,
  `modell_nicht_auf_dem_geraet`). Im Zweifel länger warten, nie ein gesundes Modell abschießen.

**Hängt es:**
1. den alten Worker beenden (`alteWorkerBeenden`), dann Modul 03 **vom Gerät** neu laden, gleiche Quelle, und weiterlesen. Die App sagt es.
2. Hängt es wieder **und** kam das Modell aus dem Ordner: fragen *„Das Modell auf dem Gerät antwortet nicht. Neu aus dem Netz laden (ca. 120 MB)?“*.
   Ohne Ordner kommt das Modell ohnehin aus dem Netz, dann gibt es nichts zu fragen. Bei Modul 03 heißt die
   Zustimmung `reload()`; ein `init()` allein lädt nach einem Ausfall nichts herunter.
3. **Nie ungefragt herunterladen**, nie beim Start, nie im Hintergrund. Nach „Abbrechen“ geht nichts hinaus; die Meldung bietet „Erneut versuchen“.

## 11 · Sieben Riegel (aus dem Workflow-PDF-Kern)

1. Kein ungefragtes Herunterladen: erst vom Gerät, dann fragen.
2. Fristen in Wachzeit, auch die Suchfrist.
3. Alten Worker beenden, bevor neu geladen wird.
4. Gescheiterte Einträge zählen und zeigen.
5. Bestand ohne Kennung gilt als das heutige Modell.
6. Schreibfehler bei vollem Speicher nie still verschlucken.
7. Ein Weg „Im Netz antworten“, der Vektoren vergleicht, muss die Modellkennung prüfen (im Küchen-Kern gibt es
   keinen solchen Weg).

## 12 · Grenzen, ehrlich

- Liegt das Modell im eigenen Ordner der Seite, der Server ist weg und das Laden scheitert aus einem anderen Grund (etwa Speichermangel), wird die Kopie gelöscht (aus dem Code gelesen, nicht nachgestellt).
- Am Gerät nicht gemessen, nur im Browser eines Testbehälters und in Node.
- Ob ein Hängen am Gerät von Modul 03 kommt, ist nicht belegt. Die Frist fängt es ab, egal woher.
- `getModelInfo()` in Modul 03 nennt Revision und Prüfsumme als unbekannt (`null`); die Kennung der App
  (Abschnitt 4) bildet sie aus dem Pin der Modell-Ablage.
- Ein beendeter Worker rechnet nicht weiter; ein hängender, den wir nicht kennen (nicht über `new Worker` mit Blob angelegt), bleibt bis zum Neuladen der Seite.
- Der Fingerabdruck deckt nur, was in den Suchtext eingeht. Ändert sich das Verfahren des Suchtexts (`passage()`), ändern sich alle Fingerabdrücke, und alles wird einmal neu gelesen. Das ist gewollt.
- Mehrere Fenster derselben App teilen sich den Speicher; das letzte Schreiben gewinnt. Ein Eintrag ist danach höchstens veraltet, nie falsch: Sein Fingerabdruck stimmt dann nicht, und er wird neu gelesen.

## Kein Download ohne Ja (2026-12-28)

**Kein Modul und keine App lädt das Sprachmodell ohne Ja mit Größenangabe** (rund 135 MB).

- Von selbst (eingehende Frage, Netz-Fenster, Hintergrund): nur `ladeVomGeraet()`. Liegt nichts da: ohne Bedeutung
  weiter und eine Zeile sagen.
- Auf einen Knopf, der die Bedeutung braucht: `ladeMitJa()` (fragt mit Größe; eine eigene Frage der App ist möglich).
  Das gilt auch nach `init({nurVomGeraet:true})`: das Ja gilt für dieses Laden, danach gilt die Sperre wieder.
- Ein bestätigtes Laden wird nicht verworfen; was währenddessen „nur vom Gerät“ einstellt, wartet mit.
- `init()` ruft eine App nur nach ihrem eigenen Ja.
- Probe: `tests/smoke_modell_nur_mit_ja.mjs` schneidet bei leerem Gerät jeden Abruf mit.

Die Bibliothek transformers.js und ihre WASM-Dateien fallen nicht darunter.
