# Pflege-Liste — gefunden, benannt, nicht verfolgt

**Wofür diese Datei da ist (Klaus 2026-09-16).** Wörtlich:

> *„du findest immer wieder neue Punkte, das sollten wir dann angehen in einer
> Pflegesitzung. Merk dir die Punkte, schreib sie auf."*

Unterwegs kommt immer etwas dazu. Sages Tafel sagt dazu: **mitziehen heißt nicht
abbrechen** — ein echter Fund wird aufgeschrieben und eingereiht, das Ziel läuft
weiter. Bis heute fehlte der Ort, an dem er eingereiht wird; er landete im
Übergabeprotokoll der Sitzung, die ihn gemacht hat, und damit dort, wo ihn nur
sucht, wer ohnehin schon davon weiß.

**Die Regel:** wer einen Fund macht, der nicht zum Auftrag der Sitzung gehört,
trägt ihn **hier** ein — mit Datum, Fundstelle und dem, was **gemessen** ist.
Er wird **nicht** nebenbei repariert. Eine Pflege-Sitzung arbeitet die Liste ab
und hakt ab, was erledigt ist; erledigte Punkte bleiben mit ihrem Datum stehen.

⚠ **Was hier steht, ist ein Befund, kein Auftrag.** Ob und wann etwas davon
gebaut wird, entscheidet Klaus.

---

## Offen

### 38 · Modul 18 in Rezeptbuch und Mixarium eine Fassung zurück (gefunden 2026-11-30)

Verglichen am 2026-11-30 (`origin/main`): in Mein Rezeptbuch und Mein Mixarium sind 17 von 18 Modul-Dateien
byte-gleich mit `src/modules/`, **`18_tool_pwa.js` nicht**. Den Apps fehlen nur die Pflege-Ergänzungen vom
2026-05-28 (Handshake-Wartezeit 5 min, Ladebalken beim Embedding-Download, pulsierender Lade-Status);
eigene Änderungen tragen sie nicht. Weg: `node tools/kanon-verteilen.mjs --nur 18_tool_pwa`, mit Probenlauf
in beiden Apps. In Private-Akte, Meine-Familienakte, Privat-Brain-Pro, Familienbuero-Pro, Workflow-PDF-Pro,
PseudoDoc, family-project und Datei-Organizer sind alle nummerierten Module byte-gleich mit Sage.

### 1 · `npm test` in Privat-Brain bricht vor dem Ende ab

**Gemessen 2026-09-16.** `tools/e2e-siegel.mjs` hat **vier vorbestehende Rote**
(Andock-Wizard-Injektion) — mit gleicher Stichprobe vor und nach der
Zweisprachigkeits-Arbeit gemessen, **Zeile für Zeile identisch**, also nicht von
dort. Die Kette hängt an `&&`, deshalb laufen die **drei Proben dahinter gar
nicht**. Einzeln gefahren sind sie grün:

| Probe | |
|---|---|
| `e2e-pinnwand` | 57 grün |
| `e2e-pinnwand-call` | 21 grün |
| `e2e-pinnwand-mikrofon` | 15 grün |

*Der Preis einer roten Probe ist nie die rote Zeile, sondern das, was daneben
nicht mehr gemessen wird* — 93 Zusicherungen, die niemand fährt.

**Was zu tun wäre:** die vier Roten am Wizard aufklären; bis dahin die Kette so
hängen, dass eine rote Probe die folgenden nicht mit stilllegt.

### 2 · BookLedgerPro: der Cosinus liegt um −0,001525 daneben

**Gemessen 2026-09-16** in der Briefkasten-Runde. Sechs von sieben Gegenstellen
reproduzieren den Registerwert exakt; BookLedgerPro weicht um diesen Betrag ab.
Der Grund ist **nicht geklärt** — der Klon ist flach, und was hinter der
Abschneide-Grenze liegt, sieht die Prüfung nicht.

**Was zu tun wäre:** `git fetch --unshallow`, dann die Spore-Generationen
vergleichen. *Eine ungeklärte Abweichung, die klein ist, sieht genauso aus wie
eine, die man verstanden hat.*

### 3 · Rezeptbuch und Mixarium führen Sage noch als `verified-spore`

**Gemessen 2026-09-16.** Beide haben Sage im Juli auf `verified-spore`
herabgestuft. Gegen die heute committeten Sporen liegen beide **über der
Schwelle** (Rezeptbuch 0.874048, Mixarium 0.883142) — die Herabstufung ist
überholt. Die Bitte um reziproke Neu-Einstufung steht seit dem 2026-09-16 in
`sbkim/SIGNAL.json` (seq 90) und in beiden Postfächern.

**Was zu tun wäre:** nichts von Sages Seite — die Gegenstellen sind am Zug. Der
Punkt steht hier, damit die nächste Briefkasten-Runde nachsieht, ob es
geschehen ist, statt ihn neu zu entdecken.

⚠ **Und die Zahl misst die ABGELEGTE Spore**, nicht die im Raum. Wer den
Netz-Auftritt beurteilt, braucht einen Mycel-Mitschnitt — `sbkim/spore.json` ist
Ablage und Beleg, kein Sender.

### 4 · family-project: `smoke_hintergrund` flattert

**Beobachtet 2026-09-16**, nicht systematisch nachgestellt. Die Probe war in
einem Lauf rot und einzeln gefahren grün. *Nicht reproduzierbar ist kein
Freispruch* — die Ursache stand in den bisherigen Fällen dieser Art immer im
Code, meistens als Warten auf die Uhr statt auf die Bedingung.

**Was zu tun wäre:** den Wartepunkt ansehen und fragen, worauf er wartet —
Sorte A (etwas kommt) gehört auf eine Bedingung, Sorte B (etwas bleibt aus)
braucht eine verstreichende Frist.

### 5 · Die Auswertung der Forschungs-Vorhersagen steht an

**Gemessen 2026-09-16.** `Kimhub/forschung/sitzungen.json` steht bei **23
Sitzungen** und 353 Befunden. `forschung/METHODE.md` § 6 legt fest:
*„Ausgewertet wird bei **zwanzig** Sitzungen, vorher nicht."* Die Schwelle ist
überschritten.

Gerechnet halten beide vorregistrierten Vorhersagen — V1 (Anteil `regel` unter
`hinsehen`): **15,0 % gegen 43,6 %**; V2 (blinde Wächter nicht unter 10 %):
**43,9 %**.

**Was zu tun wäre:** nichts von selbst. *Die Rechnung ist nicht die Auswertung* —
wie das Ergebnis formuliert wird und was es für Paper A heißt, entscheidet
Klaus. Der Punkt steht hier, damit die Schwelle nicht unbemerkt verstreicht.

---

### 6 · PWA Toolpoint: der Prüfer selbst fehlt in der Sitemap und meldet keinen Service-Worker an

**Gemessen 2026-09-17.** `sitemap.xml` nennt Start, Impressum, Datenschutz (und jetzt
`ki-schulung.html`) — `auslieferungspruefer.html` nicht. Und die Seite enthält kein
`serviceWorker.register`; `tools/eigenschaften-pruefen.mjs` setzt deshalb `offline:
false` auf seine Karte, während der Text „läuft auch ohne Netz" verspricht. Beides
stimmt auf seine Weise (der Worker gilt für die ganze Adresse, sobald die Startseite
ihn einmal angemeldet hat) — auf der Karte sieht es nach einem Widerspruch aus.

**Was zu tun wäre:** die Anmeldung wie in `index.html` und `ki-schulung.html` in die
Prüfer-Seite, die Adresse in die Sitemap, dann den nächtlichen Eigenschaften-Lauf
nachsehen.

### 7 · Der Auslieferungsprüfer liest „Wort:" in `meta content` als Adress-Schema

**Gemessen 2026-09-17** an `og:image:alt="KI-Schulung: ein Blatt mit Siegel"`: beide
Fassungen (JS und Python) melden `FREMDE-ADRESSE … holt von aussen: ki-schulung:`.
Ein Doppelpunkt in einem beschreibenden Text ist kein Schema. Für die neue Seite
umformuliert; der Prüfer ist unverändert.

**Was zu tun wäre:** in `assets/pruefer.js` **und** dem Python-Zwilling in Kimhub den
Adress-Fund an ein echtes Schema binden (`^[a-z][a-z0-9+.-]*://` oder eine
bekannte Liste), mit Gegenprobe in beide Richtungen — Zwei-Fassungen-Regel.

### 8 · PWA Toolpoint: die Messwerte des Prüfers stehen seit dem 2026-09-08 fest

**Gemessen 2026-09-17.** Der Eintrag `eigen-toolpoint-pruefer` trägt `messung.datum:
2026-09-08`. `tools/messwerte-holen.mjs` sucht in family-projects `messreihe.json`
nach genau dieser Kennung; das Messziel dort ist seit dem 2026-09-13 abgeschaltet
(„wird im Marktplatz gemessen"), und die Markt-Messung läuft unter
`markt-auslieferungspruefer` — eine Kennung, die Toolpoint nicht kennt. Die Zahl auf
der Karte altert also still. Für die Schulung wurde deshalb ein eigenes Ziel
`eigen-ki-schulung` angelegt.

**Was zu tun wäre:** entweder das Ziel wieder einschalten (dann die Doppelung in der
Rangliste in Kauf nehmen) oder `messwerte-holen.mjs` einen zweiten Namen je Eintrag
lesen lassen.

### 9 · family-project: `smoke_wortkarte` ist an eine Browser-Fassung gebunden

**Gemessen 2026-09-17.** Die Probe stirbt mit `Executable doesn't exist at
…/chromium_headless_shell-1243/…`; installiert ist 1194, und `npx playwright install`
darf in dieser Umgebung nicht laufen. Alle anderen Browser-Proben nehmen den
vorhandenen Browser. Die Probe ist damit **nicht lauffähig, nicht rot** — aber sie
wird auch von niemandem gefahren.

**Was zu tun wäre:** den Browser wie in `smoke_all.mjs` wählen (`executablePath`
aus der Umgebung), damit die Probe auf jeder Maschine dasselbe misst.

### 10 · Ein Push ohne PR überlebt das nächste `checkout -B` nicht

**Passiert 2026-09-17.** Ein Doku-Commit in Sage war gepusht, aber ohne PR; die
nächste Aufgabe setzte den Zweig mit `git checkout -B <zweig> origin/main` neu, und
der Commit hing nur noch im Reflog. Zurückgeholt mit `git cherry-pick`. **Gefunden
hat es nicht ein Blick, sondern die nächste Doku-Änderung, deren Anker nicht mehr
da war** — ohne diesen Zufall wäre der Eintrag still verschwunden.

Das ist die Familie aus `LEHREN.md` § 1 („der Zweig wird erst gehoben, wenn der
Merge belegt ist"), nur von der dritten Seite: dort war der PR leer, hier gab es
gar keinen.

**Was zu tun wäre:** vor jedem `checkout -B` auf einem Zweig, der schon Commits
trägt, `git log origin/main..HEAD --oneline` — ist die Liste nicht leer, geht Arbeit
verloren. Ein Werkzeug dafür gibt es: `node tools/zweig-pruefen.mjs`. Es wurde hier
nicht gerufen.

### 12 · Zwei Proben melden ROT, wo ein Nachbar-Klon fehlt

**Gemessen 2026-10-07** (Sage `a845c2a`, Behälter mit nur fünf Klonen):
`smoke_geraetename_netzweit.mjs` meldet „NICHTS GEPRÜFT" als ROT (braucht
mindestens einen von vier Nachbarn), `smoke_service_worker_parst.mjs` meldet
„es gibt Service-Worker zu pruefen (6)" als ROT (verlangt ≥ 10). Beide haben
mit keiner Änderung zu tun; sie sind in **jedem** Behälter ohne die
Nachbar-Klone rot. `run_alle.mjs`: **110 grün · 2 rot · 0 nicht lauffähig.**

Der Grund, „nichts geprüft" nicht grün zu nennen, ist richtig und bleibt.
Falsch ist nur die Spalte: es ist **nicht lauffähig**, nicht ein Befund. Seit
§ 11 hat der Läufer dafür einen Ausgang (Rückgabewert 3 **und** die Zeile
`⊘ NACHBAR FEHLT: … —` am Zeilenanfang). Die zwei darauf umzustellen ist eine
Pflegearbeit — nicht nebenbei gemacht, weil sie die Schwelle von
`service_worker_parst` (≥ 10) mit entscheidet: ab wie vielen Nachbarn misst
sie etwas?

### 14 · Workflow-PDF: `tests/chrome.mjs` bleibt gelegentlich hängen, schon auf `main`

**Gemessen 2026-10-14.** Im Tab wartet die Probe 20 s auf `.dlg [data-ausapp]`, danach bricht
die `npm test`-Kette ab. Auf `origin/main` (ohne Bau 23.R) 1 von 5 Läufen rot, auf dem Zweig
2 von 9. Der Dialog hängt am Laden der Bibliothek aus IndexedDB. Ursache nicht gesucht.

**Erledigt 2026-10-15 (Workflow-PDF #118).** Die Vermutung „IndexedDB“ stimmte nicht. Im
hängenden Tab stand `readyState: interactive`, `vendor/qrcode.js` kam nie an, die `defer`-Kette
und damit `app.js` liefen nicht (`window.__wfpdf` fehlte). Die Probe schaltete die Netz-Sperre
erst am schon ladenden Tab ein (`tab.route`). Jetzt steht `ctx.route` vor dem Klick. Gemessen:
vorher 3 von 17 Läufen rot, danach 0 von 40; `npm test` Rückgabewert 0. Nur die Probe geändert.

### 15 · Das Sprachmodell vom eigenen Server startet im Browser nicht — netzweit

**Gemessen 2026-10-15 an Klaus' Tablet (Bilder im Chat), Siegel → „Beschreibung übernehmen → Vektor & Spore neu signieren“:**

| App | Modell-Adresse | Ergebnis |
|---|---|---|
| Mein-In-and-Out-Book, Kim-sync (neu angedockt) | `SBKIM_MODEL_ROOT = https://family-projekt.de/models/` | `Modell 'Xenova/multilingual-e5-small' konnte nicht geladen werden: Can't create a session` |
| Kimboard | dieselbe Adresse | Laden bis **100 %**, danach derselbe Fehler |
| Alis-Moderaum | **keine** Adresse → Hugging Face | lädt, funktioniert (Klaus) |

Klaus in Termux: `onnx/model_quantized.onnx` auf dem Server → `HTTP/2 200`, `content-length: 118308185` (gleich der Messung vom 2026-10-13). Die Datei ist also vollständig; ob ihr **Inhalt** derselbe ist wie bei Hugging Face, ist **nicht gemessen** (Prüfsumme gegen `x-linked-etag` steht aus).

Seit dem 2026-10-13 setzen laut PULS 17 Apps die Adresse, dazu Workflow-Calculate/-Needs, In-and-Out-Book, Kim-sync. Im PULS-Eintrag vom 2026-10-13 stand: „im Browser am Tablet nicht gemessen“ — das hier ist die erste Browser-Messung des Server-Modells.

Modul 03 probt nur `config.json`; liegt sie auf dem Server, wird „local“ gewählt, und scheitert das Modell danach, weicht es **nicht** auf Hugging Face aus.

**Offen:** Ursache (Prüfsumme Server gegen Hugging Face); Abhilfe auf dem Server oder ein Rückfall in Modul 03 — Klaus' Entscheid. Aus der Sitzung nicht messbar: der Proxy sperrt family-projekt.de, Hugging Face und jsDelivr.

**Nachgemessen am selben Tag (Klaus, Termux und Tablet):**

| | Ergebnis |
|---|---|
| sha256 `onnx/model_quantized.onnx` auf dem Server | `f80102d3…6f98c193` — **gleich** dem `x-linked-etag` von Hugging Face |
| derselbe Abruf im **Inkognito-Tab** | lädt |
| im normalen Tab | „Can't create a session“ |
| nach `caches.delete('transformers-cache')` im normalen Tab | lädt neu; die Spore des In-and-Out-Book entstand danach am Tablet |

Die Datei auf dem Server ist also richtig; der Unterschied ist der Browser-Zwischenspeicher. Dass dort eine **verdorbene** Kopie lag, ist daraus geschlossen, nicht als Datei gesehen.

⚠ **Und ein reiner Quellenwechsel hätte nicht geholfen:** transformers.js 2.17.2 (`src/utils/hub.js`, `tryCache`) fragt den Zwischenspeicher **zuerst unter dem lokalen Pfad**, auch mit `allowLocalModels=false`.

**Gebaut (Klaus' Ja, 2026-10-15):** Rückfall in Modul 03 — scheitert „local“, werden die Einträge dieser Wurzel aus `transformers-cache` entfernt und genau einmal von Hugging Face geladen; `getModelFallback()` (Sage #1103, Probe 33 grün, Gegenprobe 9/9). Verteilt mit `kanon-verteilen` in **26 Repos, 29 Kopien**, alle gemergt, auf `main` nachgezählt.

**Offen:** am Tablet nicht gemessen, ob der Rückfall in einem Browser mit verdorbenem Eintrag greift (der Eintrag ist inzwischen gelöscht; zu sehen erst beim nächsten Vorfall, in der Konsole an „Rückfall auf HuggingFace“).

### 16 · Der Andock-Wizard nennt „~30 MB“, die Modell-Datei hat 118 MB

Gesehen am 2026-10-15 an Klaus' Tablet: „Modell lädt … (~30 MB einmalig)“. Gemessen am 2026-10-13: `model_quantized.onnx` = **118 308 185 Bytes**. Der Balken braucht damit rund viermal so lange, wie der Text erwarten lässt; am Tablet sieht das wie ein Hänger aus. Stellen: `src/modules/16b_andock_wizard.js` (drei deutsche Sätze samt englischer Fassung, Zeilen 109/181/185/269). Nicht nebenbei umgebaut: 16b ist Kanon in allen Trägern, die Übersetzungs-Wächter (83/83) hängen an den Sätzen.

### 17 · `kanon-verteilen` folgt `origin/HEAD` — bei BookLedgerPro ist das nicht `main`

**Gemessen 2026-10-15.** Der Vorgabe-Zweig von BookLedgerPro auf GitHub heißt
`claude/general-discussion-x9xyk9`. Ein frischer Klon setzt `origin/HEAD` darauf,
und `standardZweig()` im Verteiler nimmt ihn. Folge: BookLedgerPro fiel aus **zwei**
Rollouts desselben Tages (Modul 03 am Vormittag, S1 am Nachmittag) still heraus.
Der Lauf meldete es nur als „Commits hinter origin", nicht als fehlenden Träger.
Gefunden hat es der Bau der Kimhub-Forschungsseite, der `origin/main` verlangt.
Nachgeholt mit `git remote set-head origin main` im eigenen Klon (BookLedgerPro #336).
**Zum dritten Mal am 2026-10-16 (S4):** ein frischer flacher Klon von BookLedgerPro holte nur
den alten Vorgabe-Zweig, `origin/main` gab es gar nicht; der Verteiler meldete 28 statt 29 Träger.
Nachgeholt mit `git fetch origin main:refs/remotes/origin/main` + `git remote set-head origin main`.
Wer einen Rollout fährt, zählt die Träger vorher gegen die Liste im PULS.
**Zum vierten Mal am 2026-10-16 (S5b Teil 2):** frischer flacher Klon stand auf dem alten Zweig,
`sbkim/` ohne Module; der erste Trockenlauf zählte 28 Träger. Nachgeholt wie oben. Dazu: der
Verteiler meldete beim Schreiben „Arbeitsbaum älter als das Depot“ für BookLedgerPro, hat die
Dateien aber trotzdem geschrieben (danach `git status`: 16/23/23-UI, sw.js, tests/run.mjs geändert).
Die Meldung und das Verhalten passen nicht zusammen. Nicht nebenbei untersucht.

**Offen, zwei Wege:** Klaus stellt den Vorgabe-Zweig auf GitHub auf `main` (eine
Einstellung, schwer zu raten, ob der andere Zweig Absicht ist) · oder der Verteiler
bevorzugt `origin/main`, wenn es ihn gibt, vor `origin/HEAD`. Nicht nebenbei gebaut.

### 19 · Apps mit eigenem Mycel-Fenster bekommen neue Anzeigen aus 23-UI nicht von selbst

**Gemessen 2026-10-15 (S2-Rollout).** Privat-Brain zeigt den Raum in einem eigenen Fenster
(`modules/net-widget.js`), nicht über 23-UI. Die Bedeutungs-Prüfung aus Modul 23 kam dort an
(Vorrang-Entzug über `isRelated` und `rankCardsByQuery` wirkt), die Anzeige nicht, und die
Auswahl beim Nachfragen nahm die höchste Verwandtschaft ohne Blick auf `meaning`. Im selben PR
nachgezogen (Privat-Brain #108). Der Siegel-Satz von Bau 23.R („trägt eine andere Kennung
denselben Namen, steht das an der Karte“) gilt dort ebenso nicht: das Fenster zeigt
`gleicherName` nicht an. **Nicht nachgezogen.** Company-Brain hat ein eigenes Panel und kein
Siegel, ist also nicht betroffen, zeigt S2 aber auch nicht.

### 20 · Gemeinsamer Paket-Ordner für Repos ohne `package.json`

**Gemessen 2026-10-15.** Mein-Mixarium, Muttis-Rezeptbuch, Tomys-Hub und family-project haben
kein `package.json`; ihre Proben suchen `playwright-core`, `pdf-lib`, `fake-indexeddb` im
Ordner über den Klonen. Fehlt das Paket, melden sie „nicht lauffähig“ (Rückgabe 2, ehrlich).
Passend zum vorhandenen Chromium 1194 ist `playwright-core@1.56.1`; die neuere Fassung sucht
ein anderes Chromium (S1-Rollout). Ein Vergleichsordner im Scratchpad sieht den Paket-Ordner
nicht — `smoke_stufe2_sporen` in family-project meldete dort „nicht lauffähig“ mit Rückgabe 0
und sah aus wie grün. Neben den Klonen gemessen ist sie auch auf `main` rot (8 Zeilen).
Ebenso auf `main` rot: Workflow-Needs `browser.mjs`, drei Zeilen (ANSICHT, zweimal BEISPIELE).

### 21 · Idee (Klaus 2026-10-15): BookLedgerPro im eigenen Firmennetz

Klaus: BookLedgerPro nur im **eigenen Netz** (Firmen-Code, eigenes Relais) andocken, damit
berechtigte Mitarbeiter z. B. aus Workflow heraus per Bedeutungssuche Rechnungen finden; eine
spätere Fassung der Werkzeuge für Mitarbeiter ohne diesen Zugang. **Nicht verfolgt, nur
eingereiht.** Zu klären vor einem Bau (gelesen in `src/modules/23_rendezvous.js`, nicht
gemessen): im eigenen Netz ist der Inhalt mit AES-GCM 256 verschlüsselt, der Schlüssel kommt
aus dem gemeinsamen Netz-Code (PBKDF2); wer den Code hat, liest alles, es gibt keine Rechte
je Person, und wer das Netz verlässt, behält den Code, bis er gewechselt wird. Ob und welche
Buchungsdaten an eine KI außerhalb des Geräts gehen (KI-Richter, BYOK), ist offen.

### 22 · `gegenprobe_kanon_verteilen.sh`: ein toter Anker

Gesehen am 2026-10-16: der Fall „Handarbeit faellt aus dem Rueckgabewert" meldet `ANKER NICHT
GEFUNDEN` — auf `origin/main` genauso (`27 gefangen · 0 durchgerutscht · 1 tote Anker`), also
nicht aus der Arbeit an § 18. Der Fall misst damit nichts. Nicht nebenbei nachgezogen.
### 23 · Toter Anker in `tests/gegenprobe_netz_ui.mjs` (gefunden 2026-10-16)

Der Fall „NETZ: der Link trägt den Code im Klartext“ zeigt auf die Zeile, die den Netz-Link
baut. Seit S5 Teil 2 (#1123) trägt der Link zusätzlich `a` (Netzadmin), die Zeile sieht anders
aus, und `NUR_ANKER=1 node tests/gegenprobe_netz_ui.mjs` meldet „9 Anker · 1 tot“ — gemessen
auf `origin/main` (afd49dc) und auf dem S3-Zweig gleich. Die Zusicherung ist damit seit #1123
ohne Gegenprobe. **Nicht nebenbei repariert** (S3-Sitzung), nur eingereiht: Anker auf die neue
Zeile ziehen, Fall von Hand nachstellen, rote Zeile lesen.

### 24 · Ein voller Lauf überschrieb vier Dateien im echten Baum (gefunden 2026-10-16)

Nach `node tests/run_alle.mjs` (S3-Zweig, alle 29 Nachbar-Klone daneben) standen
`docs/antragsmappe-einreichbar.html`, `docs/unterlagen-forschungsaufgaben.html` und die zwei
PDFs unter `sbkim-demo/papiere/` als geändert da; danach war `smoke_papiere_bereinigt` rot
(4 Zeilen, „unlesbar: 14“ / „PDF enthält den Einordnungs-Kasten“). Zurückgestellt → wieder
grün. **Einzeln nicht nachgestellt:** keine der sechs Proben, die diese Dateien nennen, und
`smoke_ausgabe` schrieben beim Einzellauf etwas. Verdacht: eine Probe ruft
`tools/antragsmappe-bauen.mjs` oder `tools/ausgabe-bauen.mjs` im echten Baum, nur unter einer
Bedingung des vollen Laufs (Nachbar-Klone?). Vermutet, nicht gemessen. Bis dahin: nach einem
vollen Lauf `git status` ansehen, bevor committet wird (LEHREN § 10).

### 25 · Zwei tote Anker in `tests/gegenprobe_s3_aufwand.mjs` (gefunden 2026-10-16)

`NUR_ANKER=1 node tests/gegenprobe_s3_aufwand.mjs` meldet „Frage wird ohne Aufwand gesendet“ und
„Aufwand nach dem Unterschreiben angehängt“ als tot (0 Treffer) — auf `origin/main` vor S5b Teil 2
genauso (2 tot). Die beiden Zusicherungen sind damit ohne Gegenprobe. Nicht nebenbei nachgezogen
(S5b-Teil-2-Sitzung).

### 26 · `smoke_service_worker_parst` wird rot, sobald wenige Nachbar-Klone daliegen (2026-10-16)

Mit genau zwei Nachbar-Klonen (pwa-toolpoint, family-project) meldet die Probe „✗ ROT — es gibt
Service-Worker zu prüfen (3)“; ohne Nachbarn „ungeprüft, nicht rot“. Rot heißt hier „zu wenige
gefunden“, nicht „ein Worker bricht“. Gemessen, nicht untersucht; die Schwelle steht vermutlich in
der Probe selbst. Mit allen 29 Klonen nicht nachgemessen.

### 27 · Tote Anker in den Gegenproben zweier Träger (gefunden 2026-10-16)

Notizblock (bis 2026-12-31 Kuechenzettel) `tests/gegenprobe_knoten.mjs`: drei Anker suchen `?v=3` / `kuechenzettel-v3`, `main`
stand schon vor dem Rollout auf v8. Mein-In-and-Out-Book `tests/gegenprobe.sh`: neun Anker suchen
`?v=9`, `main` stand auf v15. Beide Gegenproben melden damit Fälle als tot, die nichts mehr prüfen.
Gemessen in der S5b-Teil-2-Sitzung, vor ihr schon so. Nicht nebenbei nachgezogen.

### 28 · Eingebettete Kanon-Fassungen sieht der Verteiler nicht (gefunden 2026-10-16)

SB-KIMTool-Point `web/tools/mycelknoten.html` trägt ab Zeile ~9455 eine eingebettete Fassung von
Modul 16 ohne die neuen Aspekte; Sage `docs/observatorium/tools/mycelknoten.html` bettet 02/16 ein
(Brief Schritt 2, benannt). `kanon-verteilen` erkennt nur eigene Dateien mit Marke im Kopf.

### 29 · family-project: `saveEntry()` verliert `sporeUrl` und `sporeAuto` (gefunden 2026-10-16)

Gelesen von der Hilfs-Sitzung zu family-project #367: wer im Studio einen Eintrag mit Spore-Link
bearbeitet und speichert, verliert beide Felder beim nächsten Veröffentlichen (`normEntry` kennt
sie, `saveEntry` übergibt sie nicht). `nodeId` ist davon nicht betroffen. Nicht nachgestellt, nicht
repariert, im PR genannt.

### 30 · Gegenproben, die im echten Baum arbeiten, stören parallele Läufe (2026-10-16)

Auslieferung-Pruefer `tests/gegenprobe.sh` arbeitet im Arbeitsbaum und lief über 30 Minuten; ein
verwaister Unterlauf (`gegenprobe_uebersetzung.sh`) ließ eine Mutation in `assets/pruefer-ui.js`
zurück (von Hand zurückgelegt, Commit aus einem sauberen Worktree). Dieselbe Familie wie LEHREN § 10.
Bis zum Umbau auf Wegwerf-Kopien: diese Gegenprobe nicht parallel zu anderen Arbeiten fahren.

### 31 · family-project: Gegenproben im echten Baum setzen ungesicherte Arbeit zurück (2026-10-16)

Gemessen in der Bestands-Sitzung: der Sammellauf `for f in tests/gegenprobe_*.sh` (31 Stück)
lief über einem Baum mit noch nicht committeten Markt-Einträgen. Danach war `assets/config/listings.js`
auf den letzten Commit zurückgesetzt (die drei neuen Einträge weg), vier Seiten trugen wieder
`?v=161`, und `sicherheit.html` trug eine liegengebliebene Sabotage (`sh_h1_AUS`, aus
`gegenprobe_uebersetzung.sh`, das nach 600 s per `timeout` abgebrochen wurde). Wiederhergestellt,
jede fremde Datei gegen `main` verglichen. Dieselbe Familie wie § 30 und LEHREN § 10. **Bis zum
Umbau auf Wegwerf-Kopien:** in family-project erst committen, dann Gegenproben fahren, danach
`git status` lesen.

Auf `main` ohne meine Änderung ebenso nicht sauber (eigener `main`-Worktree, 2026-10-16):
`gegenprobe_angleichen` (2 blind), `gegenprobe_detail_gestalt` (1 toter Anker),
`gegenprobe_fremdmarkt` (1 blind). Weitere sechs: siehe Übergabe 2026-10-16
(paper-s-fassung2-und-bestand).

### 32 · Sporen im Depot fehlen für zehn Träger (2026-10-16)

`sbkim/NETZ-STAND.md` führt 21 Knoten mit Spore; nicht darunter: Alis-Moderaum, Company-Brain,
Kim-sync (privat), Mein-Workfloh-Page, Perfect-Skin-Beauty, Perfect-Skin-Fashion, Sende-Pruefer,
Workflow-Calculate, Workflow-Needs, Workflow-PDF. Eine Spore entsteht im Browser mit dem Schlüssel
der App (Andock-Wizard); von einer Sitzung aus nicht nachziehbar. Klaus am Gerät.

### 33 · PWA Toolpoint `tools/apps-uebernehmen.mjs` schreibt die ganze Liste neu (2026-10-16)

Ein Probelauf gegen family-project ersetzte `assets/config/listings.js` vollständig (565 Zeilen
weg): Einträge, die es nur in PWA Toolpoint gibt („Family Projekt“, KI-Schulung mit eigener
Adresse) und Felder wie `video` gingen verloren. Verworfen, die drei neuen Einträge von Hand
eingetragen (PWA-Toolpoint #176). Nicht repariert.

### 34 · Content-Security-Policy als zweite Sperre (Klaus 2026-10-16, „wenn es Not tut")

Stand bis 2026-10-16 als Absatz in Paper S 11.3; Klaus hat ihn dort herausgenommen und als
Plan für spätere Arbeit eingereiht. Wortlaut:

> Eine weitere Schicht kann die Seite selbst setzen: eine Content-Security-Policy. Mit ihr
> sagt die Seite dem Browser, aus welchen Quellen er Skripte ausführen darf. Rutscht
> fremder Text doch einmal als HTML durch, führt der Browser ein eingeschleustes Skript
> dann nicht aus. Sie ist eine zweite Sperre hinter der Regel, fremden Text nur als Text
> anzuzeigen (Paper S, Abschnitt 4.2).

**Gemessen 2026-10-16:** im Quelltext von Sage-Protokol, PWA-Toolpoint, family-project,
Perfect-Skin-Beauty und Auslieferung-Pruefer steht keine (`http-equiv="Content-Security-Policy"`
nicht gefunden; nicht an den Seiten abgerufen). **Preis:** eigene Skripte müssen aus Dateien
kommen, nicht aus dem Seitentext; die Apps tragen heute Inline-Skripte (z. B. der
Sprachriegel im `<head>`). GitHub Pages setzt keine eigenen Kopfzeilen, dort ginge es nur
über ein `<meta>`-Element.

### 35 · Zwei Sporen passen nicht zu ihrer Beschreibung (gemessen 2026-10-16)

Klaus' zweiter Lauf von `tools/s2-wiederholung.html` am Tablet (2026-10-16, 20:50, Chrome 154
im DeX-Modus): **SB-KIMTool-Point 0,8879** und **BookLedgerPro 0,9020** zwischen gespeichertem
Vektor und der neu gerechneten Beschreibung, beide ohne Satz-Schnipsel und ohne Quellen-Angabe.
Die übrigen neun Sporen 1,0000, 40 Schnipsel aus acht Sporen 0,9949 bis 0,9974. Folge: S2 zeigt
bei beiden „passt nicht", kein Vorrang. Ursache nicht untersucht (veraltete Spore im Depot?
Vektor aus Inhalten ohne Angabe?). Weg vermutlich: im Siegel der App neu signieren, danach
neu messen. Steht so in Paper S 7.2.

### 36 · Cache-Bump steht zweimal: `tools/lib/cache-bump.mjs` ist eine Kopie (2026-10-16)

`tools/sicherheit-verteilen.mjs` braucht denselben Cache-Bump wie der Kanon-Verteiler
(Geltungsbereich, `?v=` nur wo sie vorher passten, Proben-Kennung, `cache-stand.json`).
`kanon-verteilen.mjs` läuft beim Import los und lässt sich nicht einbinden; seine Gegenproben
zielen mit Ankern auf seinen Quelltext. Deshalb stehen die fünf Funktionen **wortgleich kopiert**
in `tools/lib/cache-bump.mjs`. **Wer eine Regel im Kanon-Verteiler ändert, zieht sie dort nach.**
Weg: `kanon-verteilen.mjs` auf die Bibliothek umbauen und dabei die Anker seiner Gegenproben
nachziehen; dann gibt es eine Stelle.

### 37 · Vier Träger verlieren ihr eigenes Aussehen der Erklärseite (2026-10-16)

Mein-Mixarium, Mein-Rezeptbuch, Mein-Tresor und Jasons-Tresor trugen eine `sicherheit.html` in
eigenem Aussehen (eigene Schrift, Verläufe, eigener Aufbau). Beim Überblick vom 2026-10-16 kamen
nur Akzentfarbe, Rückweg und Titel mit; der Rest ist das gemeinsame dunkle Aussehen. Benannt
statt still: wer das eigene Aussehen zurück will, legt es als `<!-- APP-EIGEN-KOPF -->`-Stil in
die Kopie, `tools/sicherheit-verteilen.mjs` trägt es dann bei jedem Lauf mit.

## Erledigt

### ✅ 18 · `kanon-verteilen` zieht Manifest und festgenagelte Cache-Kennung mit — 2026-10-16

**Jetzt:** Beim Cache-Bump zieht der Verteiler `?v=` auch in `manifest.json` und `*.webmanifest`
mit (derselbe Riegel wie bei Seiten: nur was vorher auf der alten Nummer stand), und in `tests/`
bzw. `test/` die **volle** alte Kennung (`kimsync-v19` → `-v20`). Nicht gezogen: eine kürzere
oder längere Kennung (`kimsync-v4`, `…-v190`), eine fremde (`fremd-…-v19`), eine Vorsilbe unter
drei Zeichen oder ohne Buchstaben, und `tests/cache-stand.json` (gehört `tools/cache-stand.mjs`,
§ 13). Ausgabe: `↳ Proben mitgezogen: N Stellen in M Dateien`.

**Beim Bauen gefunden:** die erste Fassung zog auch `tests/cache-stand.json` mit; danach brach
`cache-stand.mjs` mit „Vorrat geändert, Version gleich" ab. Gefangen hat es
`tests/smoke_kanon_cachestand.mjs`, nicht das Nachdenken.

Wächter: `tests/smoke_kanon_mitziehen.mjs` (16 Zusicherungen, Wegwerf-Netz). Gegen den alten
Verteiler: **4 ROT**, genau die vier „zieht mit"-Zusicherungen. Gegenprobe
`tests/gegenprobe_kanon_mitziehen.sh`: **7 gefangen · 0 durchgerutscht · 0 tote Anker**, jeder mit
der eigenen Zusicherung als erster roter Zeile.

Gemessen an Kopien der echten Träger (Modul 16 auf `58f263c` zurückgesetzt, `--nur 16_siegel`):

| | alter Verteiler | neuer Verteiler |
|---|---|---|
| Mein-In-and-Out-Book `tests/smoke.mjs` | 230 grün · **1 ROT** (Manifest `?v=` 12,12,12) | **231 grün · 0 ROT** |
| Kim-sync `tests/smoke.mjs` | 335 grün · **1 ROT** (`CACHE ist kimsync-v19`) | **336 grün · 0 ROT** |

Die echten Repos sind nicht angefasst.

<details><summary>Der Befund davor, wortgleich</summary>

#### 18 · Der Verteiler zieht `?v=` nicht in `manifest.json` mit

**Gemessen 2026-10-15, zweimal am selben Tag** (In-and-Out-Book). Seite und Vorrat
bekamen die neue `?v=`, die Manifest-Symbole nicht; der Manifest-Wächter der App wurde
rot. Von Hand nachgezogen. Dazu derselbe Tag: Kim-sync nagelt die Cache-Version in
einer Probe fest (`kimsync-v15`, dann `-v16`) — jeder Bump macht sie rot.

**Zum dritten Mal am 2026-10-15 (S2-Rollout):** wieder beide, In-and-Out-Book `?v=10` im
Manifest, Kim-sync `kimsync-v17` in `tests/smoke.mjs`. Beide von Hand nachgezogen, die Proben
der Apps haben es gefunden.

**Zum vierten Mal am 2026-10-15 (S5-Teil-2-Rollout):** dieselben zwei, `?v=11` → `?v=12` im
Manifest und `kimsync-v18` → `-v19` in `tests/smoke.mjs`. Die Proben der Apps haben es
gefunden. Vier Treffer an einem Tag: ein Riegel im Verteiler wäre billiger als die Handarbeit.


</details>

### ✅ 13 · `kanon-verteilen` zieht den Cache-Stand mit — 2026-10-15

**Befund (2026-10-14, Rollout Bau 23.R):** Workflow-Calculate und Workflow-Needs halten zu jeder
`CACHE_VERSION` eine Prüfsumme des Vorrats in `tests/cache-stand.json`. Der Verteiler hob nur die
Nummer; ihr Wächter blieb rot (`kern: 305 grün · 1 ROT` bzw. `282 · 1`), bis
`node tools/cache-stand.mjs` von Hand lief.

**Jetzt:** Hat ein Träger `tools/cache-stand.mjs` und fiel bei `--schreiben` ein Cache-Bump,
ruft der Verteiler das Werkzeug **einmal je Träger, nach allen Schreibvorgängen** dort auf.
Im Nachsehen-Gang steht nur, was geschähe. Scheitert der Aufruf: Zeile `✗ CACHE-STAND
GESCHEITERT in <Repo>`, noch einmal am Schluss, Rückgabewert 1. Ohne die Datei ändert sich nichts.

Wächter: `tests/smoke_kanon_cachestand.mjs` (15 Zusicherungen, Wegwerf-Netz mit, ohne und mit
scheiterndem Werkzeug). Gegenprobe `tests/gegenprobe_kanon_cachestand.sh`: **6 gefangen · 0
durchgerutscht · 0 tote Anker**, jeder mit der eigenen Zusicherung als erster roter Zeile. Erster
Lauf: Fall „Rückgabewert bleibt 0“ war rot aus falschem Grund (die Probe las stderr bei
Rückgabewert 0 nicht mit) — geschärft, nachgefahren.

Gemessen an Wegwerf-Klonen beider Träger (`16_siegel.js` auf Sage `e9df076` zurückgesetzt):
alter Verteiler → `CACHE`-Zeile rot in beiden; neuer Verteiler → Workflow-Calculate
**305 grün · 0 ROT**, Workflow-Needs **283 grün · 0 ROT**. Die echten Repos sind nicht angefasst.

### ✅ 11 · `tests/vorrat_wirkung.mjs` steht im Läufer — 2026-10-07

Die Probe sagt jetzt **vor** dem ersten Browser, ob ihre Nachbarn
(`mycel-karte`, `Notizblock`) daliegen. Fehlt einer: Rückgabewert 3 und
`⊘ NACHBAR FEHLT: <genau die fehlenden> —`. `run_alle.mjs` nimmt sie über
`EINZELN` mit und zählt **nur das Paar** aus Code und Zeile als „nicht
lauffähig"; eines allein bleibt ROT. Umbenannt wurde sie nicht —
`gegenprobe_warten_async.mjs` und `LEHREN.md` § 6 nennen den Namen.

Wächter: `tests/smoke_laeufer_nachbar.mjs` (11 Zusicherungen, ohne Browser);
Gegenprobe `tests/gegenprobe_laeufer_nachbar.mjs` **6 gefangen · 0
durchgerutscht · 0 aus falschem Grund · 0 tote Anker**, jeder Fall mit der
gemeinten Zeile als **erster** roter.

⚠ **BENANNTE GRENZE:** ein fehlendes Chromium unter `/opt/pw-browsers/chromium`
ist weiter ROT, nicht „nicht lauffähig" — wie bei allen Browser-Proben in
Sage, die den Pfad fest setzen. Auf Klaus' Tablet und Server ungeprüft.

Der ursprüngliche Eintrag, unverändert:

#### 11 · `tests/vorrat_wirkung.mjs` steht in keinem Läufer

**Gemessen 2026-09-28.** `run_alle.mjs` sammelt nur `smoke_*.mjs` (und
`_smoke*` in `pinnwand/`). `vorrat_wirkung.mjs` fährt es deshalb nie — es
läuft nur, wer es beim Namen ruft. Dieselbe dritte Art aus `LEHREN.md` § 6
(„eine Probe, die gar nicht im Läufer stand").

**Warum es nicht nebenbei umbenannt wurde:** die Probe holt `mycel-karte` und
`Notizblock` aus Nachbar-Klonen (`git show origin/main:…`). In einem
Behälter ohne diese Klone wäre sie **rot**, nicht „nicht lauffähig" — der
Läufer kennt diesen dritten Ausgang nur für fehlende Pakete. Wer sie
aufnimmt, braucht zuerst einen „Nachbar fehlt"-Ausgang. Gefahren am
2026-09-28 von Hand: 9 grün, 3 Läufe plus 4 unter Last.


### ✅ Rezept-Export trägt die Spur — 2026-09-16

Klaus' Bitte („wenn ich es wieder einfüge, soll die Spur mit drin bleiben") ist
in allen drei Apps gebaut: Herkunfts-Kette am Rezept, stabile Kennung (`r.uid`),
beide Import-Wege durch eine Tür, und der Import sagt, was unsichtbar mitkommt.
Mein Rezeptbuch, Muttis Rezeptbuch und Mein Mixarium, jeweils gemessen und
gemergt.


### Einladung: die Szenen-Verläufe fehlen im Dokument — 2026-11-15

Das Skript in `docs/einladung/index.html` hängt jeder `section.scene` zwei Verläufe an
(`.scene-fade-top`, `.scene-fade-bot`). Im Messlauf (Chromium, 2000×1050, zwei Sekunden nach dem
Laden) standen davon **null** im Dokument, ohne gemeldeten Seitenfehler. Klaus' Bildschirmfotos vom
selben Tag zeigen die harten Kanten, die diese Verläufe verhindern sollten. Ursache nicht untersucht.
Die Nähte um die Tür-Szene sind seitdem in reinem CSS gelegt; die übrigen Szenen-Grenzen hängen
weiter an diesem Skript.

**Nachgemessen am 2026-11-15 (Folgesitzung):** Chromium, 2000×1050, 2,5 Sekunden nach dem Laden, über
einen lokalen Server: sieben `.scene-fade-top` und sieben `.scene-fade-bot` im Dokument, kein
Seitenfehler. Bei Szene 1 bis 5 zeichnen beide (126 px hoch, volle Breite, Verlauf gesetzt); an der
Tür-Szene sind beide und an Szene 6 der obere per CSS abgeschaltet, das steht so im Stylesheet. Die
Null des ersten Messlaufs ließ sich nicht nachstellen; unter welchen Bedingungen sie entstand, ist
nicht festgehalten. Eintrag bleibt offen, bis die harten Kanten an Klaus' Gerät angesehen sind.

### ✅ Topologie: „Rate-Limit & TTL“ überlappt „weitere Module“ — 2026-11-15

Auf der Startseite steht die Zwischenzeile „weitere Module“ auf der Beschriftung von Modul 11.
Seit die Topologie die Kartenbreite nimmt, ist es gut zu sehen. Die Zeile wird in `renderTopology`
bei `maxY + rowH * 0.55` gesetzt.

**Erledigt am 2026-11-15:** die Zeile steht unter der Namenszeile, die Zusatz-Reihen sind nachgerückt.
Bewacht von `tests/smoke_topologie_beschriftung.mjs` (am Stand davor rot in allen drei Breiten).

### ✅ Einladung Szene 1: der Mycel-Film liegt noch als Film über dem Bild — 2026-11-15

Tür und Lichtung sind auf die Licht-Schicht umgestellt (`tools/licht-film-bauen.py`), Szene 1 nicht.
Ob der Film dort auf dem Monitor ebenso unscharf wirkt, ist nicht angesehen.

**Nachgesehen am 2026-11-15 (Folgesitzung):** der Clip `vendor/video/scene-1-mycel.mp4` zeigt ein
anderes Motiv als `vendor/img/scene-1-mycel.webp` (Wurzeln mit hellem Geflecht in Nahaufnahme; das
Standbild zeigt leuchtende Pilze über einem goldenen Geflecht). `tools/licht-film-bauen.py` findet
keine Lage: Clip deckt 14 % des Rahmens, Restfehler 17,2 von 255. Aus diesem Clip entsteht keine
Licht-Schicht; dafür bräuchte es einen Clip mit dem Standbild als Startbild. Nichts geändert.

**Klaus am 2026-11-16 (Sichttest):** „Das erste Video in der Einladung mit dem Pilzstrang und den
Fäden, sehr gut.“ Der Film bleibt, wie er ist.

### ✅ Topologie im Hochformat: lange Modul-Namen liegen aufeinander — 2026-11-15

Bei 390 px Breite überdecken sich die Namenszeilen benachbarter Knoten („Rendezvous (gemeinsamer
Raum)“ auf „Such-Widget“ und „OCR-/Bild-Eingabe“), und die äußeren laufen über den Rand der
Zeichnung. `tests/smoke_topologie_beschriftung.mjs` prüft Text auf Text deshalb nur im Querformat.

**Erledigt am 2026-11-15 (Folgesitzung):** die Namen brechen im Hochformat in Zeilen um, die Reihen
darunter rücken nach. Die Probe prüft Text auf Text jetzt auch im Hochformat, dazu den Rand der
Zeichnung (am Stand davor rot in drei Prüfungen).

### ✅ `tools/licht-film-bauen.py` schreibt auch bei gescheitertem Ausrichten — 2026-11-15

Passt der Clip nicht zum Bild, gibt das Werkzeug Lage und Restfehler aus und schreibt trotzdem einen
Film. Eine Schwelle (Deckung, Restfehler), ab der es abbricht, gibt es nicht.

**Erledigt am 2026-11-15 (Folgesitzung):** Abbruch mit Rückgabewert 2 bei Restfehler über 12 oder
Deckung unter 30 % (`--max-restfehler`, `--min-deckung`, `--trotzdem`). Bewacht von
`tests/smoke_licht_film_schwelle.mjs` (mit dem Werkzeug davor rot in fünf Prüfungen). Die Vorgaben
stehen auf drei Messungen: 6,8 (passend), 17,2 und 17,1 (unpassend). Die Original-Clips von Tür und
Lichtung liegen nicht im Depot; ob sie unter 12 bleiben, ist nicht gemessen.

### ✅ `smoke_sicherheit_seite` ist im Gesamtlauf rot und einzeln grün — 2026-11-15

`node tests/run_alle.mjs` meldet die Probe rot (Ausgabe endet mit der Node-Versionszeile eines
Absturzes), `node tests/smoke_sicherheit_seite.mjs` allein läuft 28 grün · 0 rot durch. Einmal
beobachtet, im Container, während 139 Proben nacheinander liefen. Ursache nicht untersucht.

**Zweite Beobachtung am 2026-11-15 (dritte Folgesitzung):** im Gesamtlauf (140 Proben) wieder rot mit
derselben Schlusszeile, danach einzeln 28 grün · 0 rot, auch aus dem Ordner `tests/` gestartet. Nach
dem Gesamtlauf liefen noch drei `python3 -m http.server` (Ports 8982, 9012, 8855) aus Proben, die rot
geendet hatten; die Sicherheits-Probe würfelt ihren Port aus 8300 bis 9199. Ob ein belegter Port die
Ursache ist, ist nicht belegt: der Läufer zeigt von einer roten Probe nur die letzte Zeile.

**Erledigt am 2026-11-16:** `tests/run_alle.mjs` legt die ganze Ausgabe einer roten Probe ab. Im
nächsten Gesamtlauf stand der Grund da: `AssertionError … assert(!this.paused)` aus Nodes eigenem
HTTP-Teil (undici), ausgelöst vom Warte-Abruf der Probe (`fetch` ohne Auslesen der Antwort), wenn der
Server die Verbindung schließt. Die Probe liest die Antwort jetzt ganz aus, ebenso sieben weitere
Proben mit demselben Abruf. Der belegte Port war nicht die Ursache. Nicht gemessen: ein Gesamtlauf
danach.

### Drei „bekannt rote“ Proben scheitern am Browser-Pfad — 2026-11-16

Aus der abgelegten Ausgabe des Gesamtlaufs: `smoke_bau23_mycel_platz` und `smoke_bau23_uebersetzung`
suchen `/opt/pw-browsers/chromium/chrome-linux/chrome`, `pinnwand/_smoke_mikrofon`
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`. Im Container liegt der Browser unter
`/opt/pw-browsers/chromium` (Verweis auf Build 1243, `chrome-linux64`). Die drei brechen vor ihrer
ersten Browser-Prüfung ab; was sie messen würden, ist hier seit unbekannter Zeit ungemessen. Nicht
geändert.

**Erledigt am 2026-11-16 (Folgesitzung):** die drei und drei weitere mit demselben Muster
(`smoke_bau24r_reinigung_browser`, `smoke_sbkim_demo_knoten`, `docs/discovery/_smoke.mjs`) nehmen
`CHROMIUM` aus der Umgebung, sonst `/opt/pw-browsers/chromium`. Gemessen: 19 · 8 · 24 grün, Demo 49
grün, Discovery 16 Prüfungen grün; `bau24r` bleibt nicht lauffähig (Nachbar-Klon Workflow-PDF fehlt).
Gesamtlauf danach: 135 grün, 3 rot, 2 nicht lauffähig.

### Zwei Proben sind im Container rot, weil Nachbar-Klone fehlen — 2026-11-16

`smoke_geraetename_netzweit` („NICHTS GEPRÜFT: keines der Knoten-Repos liegt neben Sage“) und
`smoke_service_worker_parst` („es gibt Service-Worker zu pruefen (1)“) melden rot statt nicht
lauffähig, wenn nur Sage im Container liegt. Nicht geändert.

**Erledigt am 2026-11-16 (Folgesitzung), zugleich § 12 und § 26:** beide melden Rückgabewert 3 und
`⊘ NACHBAR FEHLT: … —`. `smoke_service_worker_parst` parst vorher, was daliegt; ein kaputter Worker
bleibt rot (von Hand an einem Wegwerf-Nachbarn gemessen). Gesamtlauf: 136 grün, 0 rot, 4 nicht
lauffähig. Mit allen Nachbar-Klonen nicht nachgemessen.

### Zwei Sitzungen am selben Auftrag — 2026-11-16

Das Erklärvideo der Startseite wurde in zwei Sitzungen gleichzeitig gebaut; die zweite hat es erst beim
Öffnen ihres PRs an der PR-Nummer gesehen. Vor dem Bau wurde `origin/main` geholt, während des Baus
nicht mehr. Die Higgsfield-Buchungsliste zeigte die Clips der anderen Sitzung schon vorher.

### ✅ `docs/einladung/_smoke.mjs` startet im Container nicht — 2026-11-15

Die Probe ruft `chromium.launch()` ohne Pfad und sucht `chromium_headless_shell-1194`; im Container
liegt der Browser unter `/opt/pw-browsers/chromium`. Sie bricht vor der ersten Prüfung ab, am
unveränderten `main` ebenso. Die Einladung ist in dieser Zeit nur über
`tests/smoke_startseite_bedienung.mjs` (drei Prüfungen) und `tests/smoke_lebendig.mjs` gemessen.

**Erledigt am 2026-11-15 (dritte Folgesitzung):** im Skript stand ein fester Pfad mit Build-Nummer
(`chromium_headless_shell-1194`); im Container liegt Build 1243. Die Probe nimmt jetzt `CHROMIUM` aus
der Umgebung, sonst `/opt/pw-browsers/chromium`, sonst den Browser, den Playwright selbst findet.
Danach lief sie und war in einer Prüfung rot (`zeroErrors`): ein 404 auf `/favicon.ico`, das Chromium
von sich aus abfragt; die Seite nennt keines. Der Probe-Server beantwortet diese eine Adresse mit 204.
Gemessen: 24 grün · 0 rot; `docs/einladung/_gegenprobe.sh` 14 gefangen · 0 durchgerutscht · 0 tote Anker.

### `docs/einladung/_pdf.mjs` trägt denselben festen Browser-Pfad — 2026-11-15

`_pdf.mjs` (baut `einladung.pdf`) ruft `chromium.launch` mit
`/opt/pw-browsers/chromium_headless_shell-1194/…`, den es im Container nicht gibt. Nicht geändert und
nicht ausgeführt: ein Lauf überschreibt `einladung.pdf`.

### Lampen-Texte aus Modul 17 tragen „Klick öffnet …“ — 2026-11-15

Klaus hat die Klick-Sätze der Seite herausnehmen lassen. Vier Kurzhinweise der Lampen stehen in
`src/modules/17_floating_widget.js` (Kanon, samt englischer Tafel) und sind nicht angefasst.

### Tour der Startseite: Skripte und Dateien ohne Abnehmer — 2026-11-16

Seit die Tour ein Film ist, stehen in `index.html` die Skripte der entfernten Abschnitte weiter
(`DEMO_QUESTIONS`, `runDemo`, `firePartikel`, `WACHSTUM_NODES`, `startWachstum` und die Stile dazu); sie
greifen ins Leere, ohne Fehler. `assets/video/sternbild.mp4` und `assets/video/sternbild.webp` werden
von der Startseite nicht mehr verwendet. Nicht entfernt.

