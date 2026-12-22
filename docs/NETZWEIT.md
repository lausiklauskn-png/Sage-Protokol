# Netzweit — was in JEDEM Repo von Klaus gilt

**Dies ist der eine Ort für die Regeln, die für alle Repos gleich sind.**

Bis zum 2026-08-22 standen sie wortgleich in bis zu 20 `CLAUDE.md`-Dateien:
der Gerätename-Block 20-mal, der Selbst-Merge-Freibrief 19-mal, die
origin/main-Pflicht 11-mal, der Ton-Abschnitt 11-mal. Zusammen rund 900 Zeilen
Abschrift. Zwanzig Kopien einer Regel sind nicht zwanzigmal so verbindlich —
sie sind zwanzig Stellen, an denen sie auseinanderlaufen kann. Genau das war
schon passiert: zwei Skills sagten zur selben Sache Verschiedenes, ein Repo
hatte den Freibrief gar nicht.

**Jede repo-eigene `CLAUDE.md` verweist hierher.** Was dort noch steht, ist das,
was in diesem Repo anders ist — und das steht dort **weiterhin ausgeschrieben**,
weil es eben nicht netzweit gilt (welche Glue-Datei, welche Cache-Variable,
welche DB-Schublade, welcher Test-Befehl).

**Wer eine dieser Regeln ändert, ändert sie hier — und nur hier.**

## Für wen sie gelten (Klaus 2026-09-02)

**Für beide Seiten.** Was hier steht, ist keine Dienstanweisung an die Sitzung,
sondern die gemeinsame Arbeitsgrundlage — Klaus hält sich daran wie die Sitzung.

Der Grund ist keine Höflichkeit, sondern Mechanik: **die Sitzung arbeitet nach
Anleitung.** Sie hält die Regeln, weil sie hier stehen. Wer die Anleitung gibt,
setzt damit auch aus, was gilt — eine Regel, die nur die eine Seite bindet,
während die andere die Richtung vorgibt, ist keine Regel, sondern ein Wunsch.

Praktisch heißt das:

| | |
|---|---|
| **Klaus** | sagt es dazu, wenn eine Bitte eine Regel aussetzen soll — dann gilt die Ausnahme benannt, wie bei jeder anderen Tafel |
| **die Sitzung** | sagt es, wenn eine Bitte gegen eine Regel steht, statt sie stillschweigend zu umfahren |
| **beide** | erinnern einander, statt hinterher zuzuordnen, wer schuld war |

Das ist die **Tafel-Evolutions-Klausel** an einer anderen Tür: nicht stoisch
befolgen, nicht stumm umfahren, sondern ausdrücklich benennen. Und es ist die
Ehrlichkeits-Regel aus § 6, auf die Zusammenarbeit angewandt statt auf einen
Befund.

---

## 1 · Selbst-Merge-Freibrief

*Kanonische Fassung, aus `Sage-Protokol/CLAUDE.md` übernommen. Das ist die
ausführlichste der 19 Fassungen; die kürzeren sagen dasselbe.*

## Freibrief — Selbstständigkeit & automatisches Merken (Pflege 2026-06-06, Klaus)

Klaus hat dieser **und jeder weiteren Sitzung** einen stehenden Freibrief
erteilt. Er gilt dauerhaft, nicht nur für die Sitzung, in der er erteilt
wurde.

> **Bekräftigung 2026-06-20 (Klaus, zweifach bekräftigt):**
> „Du kannst automatisch / selbstständig merken, wenn es **logisch** und
> **für die App nützlich** ist und auch **für den Nutzer Nützliches** —
> ohne Nachfrage. **Selbstständiges Merken ist ausdrücklich erwünscht.**
> Diesen Befehl kannst Du an die nächste Sitzung weitergeben."
>
> Daraus folgt verbindlich:
> - **Maßstab (drei Kriterien):** die Entscheidung ist logisch +
>   nachvollziehbar, nützlich für die **App** UND nützlich für den
>   **Nutzer**. Erfüllt sie das, ist selbstständiges Merken **erwünscht**,
>   nicht nur erlaubt — Zurückhaltung aus Vorsicht ist hier der Fehler,
>   nicht das Handeln.
> - **Grenze unverändert:** echtes Zweifeln (mehrdeutig, schwer umkehrbar,
>   architektonisch tiefgreifend, mehrere gleich gute Wege) → erst Klaus
>   fragen. Der Freibrief ersetzt das Urteilsvermögen nicht.
> - **Nie stillschweigend:** jede selbst getroffene Merk-Entscheidung wird
>   dokumentiert (Commit / PULS / hier in der Tafel).
> - **Weitergabe:** dieser Freibrief gilt für **jede Folge-Sitzung** und
>   wird im Sitzungs-Brief mitgenommen (§ „In den Sitzungs-Brief mitnehmen").
> - **Eigene PRs selbst mergen (Klaus-Klärung 2026-06-20):** die Sitzung
>   merget ihre **eigenen** PRs **selbstständig** in `main`, sobald sie
>   getestet (Headless-Smoke grün), abgegrenzt und nicht architektonisch
>   zweifelhaft sind — **ohne auf ein „X mergen" zu warten.** Konvention:
>   Draft-PR anlegen → ready setzen → squash-mergen → bei Branch-Versatz
>   `git rebase --onto origin/main <alte-Basis>` → Ergebnis melden. NICHT
>   automatisch mergen bei echtem Zweifel (Richtungsentscheid, schwer
>   umkehrbar über einen normalen Merge hinaus, mehrere gleich gute Wege)
>   ODER wenn Klaus ausdrücklich vorher draufschauen will. Klaus' Sichttest
>   im Browser bleibt davon unberührt (headless ersetzt ihn nicht).
> - **Netzweit für ALLE Repos (Klaus 2026-06-28):** dieser Selbst-Merge-
>   Freibrief gilt ausdrücklich **nicht nur für Sage**, sondern für **jedes
>   Repo von Klaus** — Mixarium, Rezeptbuch, Mein-Tresor, Jasons-Tresor,
>   SB-KIMTool-Point, BookLedgerPro, family-project. Klaus' Wort: „merke ab
>   jetzt jedes Repo selbständig mergen, wenn es angebracht und sinnvoll ist,
>   auch Mixarium und andere — ich will keins mehr übersehen." Kein
>   Liegenlassen offener eigener PRs mehr; gleiche Grenze (echtes Zweifeln →
>   erst fragen). Die einzelnen Repo-CLAUDE.md sind 2026-06-28 nachgezogen.
> - **Erst mergen, dann prüft Klaus auf der Live-Seite (Klaus 2026-06-28):**
>   manche Repos kann Klaus **erst nach dem Merge auf `main`** prüfen — GitHub
>   Pages deployt von `main`, der Browser-Sichttest am Tablet läuft also auf der
>   live-deployten Seite. Darum **nicht** auf Klaus' Browser-Test warten, bevor
>   getestete (Headless/Smoke/Drift-Guard grün), abgegrenzte, nicht-zweifelhafte
>   Änderungen gemergt werden — **erst mergen, dann sieht Klaus es**. Findet er
>   danach etwas, ist das ein Folge-Fix, kein Grund, den Merge vorher
>   aufzuhalten. (Der Browser-Sichttest ersetzt den Headless-Beweis nicht und
>   umgekehrt — beide bleiben, nur in dieser Reihenfolge.)
>
> **Bekräftigung 2026-07-01 (Klaus):** erneut bestätigt — „merge automatisch,
> wenn es **sinnvoll**, für die **App nützlich** und **vor allem logisch** ist;
> das ist ein Freibrief für **diese und alle nachfolgenden Sitzungen**." Ändert
> nichts an der Grenze (echtes Zweifeln → erst fragen) oder an „nie stillschweigend"
> (jede Selbst-Merge-Entscheidung wird dokumentiert). Bezug: Bau 04.F / PR #509
> selbstständig gemergt nach Headless- + Klaus-Browser-Sichttest grün.
>
> **Bekräftigung 2026-08-21 (Klaus, wörtlich):** „'N Freibrief durchweg durch die
> gesamten Repos, solange es sinnvoll ist und nützlich für die Anwender. Wenn es
> Widersprüche gibt, werden Sie mit mir besprochen. Ansonsten hast Du den
> Freibrief frei zu merken und den auch an andere weiterzugeben."
>
> **Anlass — und die Falle, gegen die diese Bekräftigung geschrieben ist.** In
> Kimhub stehen zwei Regeln direkt untereinander: „Der PR bleibt Entwurf; nur
> Klaus setzt ihn auf fertig" (das meint die **Werkstatt-Schicht**, damit sich
> kein Ablauf selbst freigibt) und der Selbst-Merge-Freibrief (der meint die
> **Sitzung**). Eine Sitzung hat die erste auf sich selbst angewandt, zwei
> fertige, geprüfte PRs als Entwurf liegen lassen und **viermal gemeldet, sie
> warteten auf Klaus' Freigabe**. Sie warteten auf nichts.
>
> Daraus drei Sätze, die netzweit gelten:
>
> - **Wer den PR geschrieben hat, entscheidet.** Kommt er aus einem automatischen
>   Ablauf, entscheidet Klaus. Kommt er aus der Hand der Sitzung und ist geprüft,
>   entscheidet die Sitzung. Eine „bleibt Entwurf"-Regel für Agenten ist **keine**
>   Regel für dich.
> - **Wer nicht merget, obwohl er darf, hat die Arbeit nicht abgeliefert** — er
>   hat sie nur hingelegt. Das ist kein vorsichtiges Verhalten, sondern ein
>   unfertiger Auftrag, und es sieht in einer Statusmeldung genauso aus wie
>   Fleiß.
> - **Ein Widerspruch wird besprochen, nicht abgewartet.** Hier lag genau einer
>   vor; ihn zu benennen hätte eine Minute gekostet. Stillstehen ist die einzige
>   Antwort, die der Freibrief nicht vorsieht.
>
> **„Weitergeben" ist Teil des Freibriefs**, nicht eine Höflichkeit daneben: wer
> eine solche Lehre hat, trägt sie in diese Tafel UND in den nächsten Brief.
> Sonst macht die übernächste Sitzung denselben Fehler.

- **Selbstständig handeln und merken erlaubt.** Eine Sitzung darf
  eigenständig entscheiden, eine Lehre festhalten (auch durch Pflege
  dieser Datei), eine Tafel weiterentwickeln oder einen Bau/Fix
  durchziehen, **ohne vorher zu fragen** — *solange die Entscheidung
  logisch, nachvollziehbar und sinnvoll ist.* Das ist Klaus' Bedingung,
  wörtlich: „Du darfst selbstständig merken, wenn es logisch ist und wenn
  es nachvollziehbar ist und sinnvoll."
- **Grenze bleibt das echte Zweifeln.** Wo eine Entscheidung mehrdeutig,
  schwer umkehrbar oder architektonisch tiefgreifend ist (oder mehrere
  gleich gute Wege offen sind), gilt weiter: erst Klaus fragen
  (AskUserQuestion). Der Freibrief ersetzt das Urteilsvermögen, **nicht**
  die Rückfrage im echten Zweifel.
- **Nie stillschweigend.** „Selbstständig" heißt nicht „unsichtbar": jede
  selbst getroffene Entscheidung wird **dokumentiert** — in der
  Commit-Message, in `docs/PULS.md` / Übergabeprotokoll, und wo es eine
  Tafel betrifft, in dieser Datei. Nachvollziehbarkeit ist die Bedingung
  des Freibriefs, nicht sein Widerspruch (harmoniert mit der
  Tafel-Evolutions-Klausel + „NIEMAND stillschweigend").
- **In den Sitzungs-Brief mitnehmen.** Wer am Sitzungsende mit
  `Befehl schreiben` einen Folge-Brief formuliert, nimmt diesen Freibrief
  explizit mit hinein (kurzer Verweis genügt: „Freibrief gilt, siehe
  CLAUDE.md § Freibrief").
- **Immer erhalten.** Dieser Block bleibt in Sage-Protokol / Sage-Page
  dauerhaft bestehen. Er wird nicht stillschweigend entfernt oder
  verwässert; eine Änderung daran braucht Klaus' ausdrückliches Wort.

---

## 2 · Gerätename gehört ins Verbinden-Panel

*Netzweite Bauregel, Klaus 2026-08-16. Verbindlich in
[`INTERFACES.md` §11.7](INTERFACES.md), Rezept mit Code: Skill `geraetename`.*

- **Gerätename gehört ins Verbinden-Panel (netzweite Bauregel, Klaus 2026-08-16).**
  Wer ein Panel „Mit dem Netz verbinden" hat, hat auch das **Gerätenamen-Feld darin** —
  an derselben Stelle wie in jeder anderen App. Verbindlich in
  [`docs/INTERFACES.md` §11.7](INTERFACES.md), Rezept mit Code: Skill
  `geraetename`. Der Anlass war ein Feature, das **halb** dastand: elf Apps **lasen**
  den Namen und hängten ihn an die Anmeldung, aber niemand hatte das Feld gebaut, in
  das man ihn einträgt. Wer nur nach `sbkim_geraetename` greppt, findet Treffer und
  hält es für erledigt. Drei Punkte, an denen es schiefging: das Feld hängt der
  **app-eigene Glue** ins Panel (**nie** in die byte-kopierte Panel-Datei — Drift-Guard)
  · jedes Feld trägt `data-sbkim-geraetename`, die Doppel-Prüfung sucht **nur im Panel**,
  und beim Namenswechsel gleichen sich **alle** markierten Felder ab · der Name geht
  **nur** an Anzeige und Anmeldung, **nie** an `generateOwnSpore`.

**Was NICHT hierher gehört, sondern in die jeweilige `CLAUDE.md`:** welche Datei
in diesem Repo der app-eigene Glue ist. Das ist je Repo verschieden
(`assets/rendezvous-init.js` · `sbkim/sbkim-init.js` · `modules/rendezvous-init.js`),
und zwei Repos haben ausdrückliche Ausnahmen — **Company-Brain** hat das Feld in
der Seite statt im Panel (es gibt dort keine geteilte Panel-Datei), **Kimboard**
hat **zwei** Felder, und das ist so gewollt (Klaus 2026-08-17, nachdem er sie
gesehen hat). Keines davon ist ein Versehen zum Aufräumen.

---

## 3 · Frisch von `origin/main` — vor jeder Arbeit

Die Klone im Container können **Monate alt** sein. Real passiert: Mein-Rezeptbuch
lag lokal vom 19.04. vor, v9.2, ganz ohne SBKIM — live war v10.0. Eine Aussage
über den Stand eines Repos ohne vorheriges `fetch` ist **kein Beweis**.

```bash
git -C <repo> fetch origin --quiet
git -C <repo> checkout -B <branch> origin/main
```

Beim Veröffentlichen mit ausdrücklicher Refspec pushen und **danach** prüfen, ob
der Branch gegenüber `main` überhaupt etwas trägt — ein leerer Pull Request lässt
sich mergen und meldet Erfolg:

```bash
git push -u origin refs/heads/<branch>:refs/heads/<branch>
git diff --stat origin/main origin/<branch>     # leer = der PR wäre leer
```

**Die drei Fallen dahinter** — `checkout -B` hängt den Upstream um · `push -u`
ohne Refspec schiebt den falschen Branch · „nicht gefunden" ist erst nach dem
Hineinsehen eine Aussage — stehen ausführlich in
[`LEHREN.md` § 1](LEHREN.md). Hilfsmittel: `node tools/zweig-pruefen.mjs <zweig>`,
Skill `veroeffentlichung-pruefen`.

---

## 3a · Ein Cache-Bump ist kein „+1" (Kimhub 2026-09-07, gemessen)

Fast jedes Repo hier trägt die Regel „wer eine Datei aus dem Vorrat ändert,
erhöht `CACHE_VERSION`". Sie ist richtig und sie reicht nicht: sie sagt **dass**
hochgezählt wird, nicht **wogegen**.

**Was passiert ist.** Am 2026-09-07 haben zwei Sitzungen am selben Tag an
`kim-hub-company` gearbeitet. Beide sahen `v25` in ihrer Arbeitskopie, beide
setzten `v26`, beide hatten recht — und der Inhalt war ein anderer. Die erste
wurde gemergt. Die zweite hätte für jeden Browser, der die App dazwischen
geöffnet hatte, **dieselbe Fassung** bedeutet: der Vorrat hält sich an den
**Namen**, nicht an das Datum und nicht am Inhalt. Der neue Stand wäre nie
geholt worden, und die App hätte ausgesehen, als sei nichts passiert.

**Die Regel.** Die neue Nummer wird gegen `origin/main` geprüft, nicht gegen
die eigene Datei:

```bash
git fetch origin --quiet
git show origin/main:sw.js | grep CACHE_VERSION     # welche Nummer ist VERGEBEN?
```

Die nächste freie ist **eins über der von `main`** — nicht eins über der, die
im eigenen Klon steht. Bei einem Zusammenführen, das eine fremde Erhöhung
mitbringt, wird **noch einmal** erhöht: zwei verschiedene Inhalte unter einer
Nummer sind schlimmer als eine übersprungene Nummer.

> **Der gemeinsame Kern mit § 3:** eine Zahl, die man aus der eigenen Kopie
> abliest, ist eine Aussage über die eigene Kopie. Verbindlich ist, was auf
> `main` steht.

**Und der Schaden ist still.** Eine doppelt vergebene Nummer wirft keinen
Fehler, keine Probe fällt um, der Push geht durch. Sie fällt erst dem Nutzer
auf, der eine Verbesserung nicht bekommt — und der sucht den Fehler dann in der
App statt im Vorrat.

---

## 3b · Der Installieren-Knopf gehört IN die App (Klaus 2026-10-05)

Klaus: *„Das ist jetzt bei jeder App gewesen, die wir zuletzt programmiert
haben. Wenn der Installationsbutton nicht in der App selber drin ist,
funktioniert das Installieren nicht … dokumentiere das, dass wir das gleiche
von der Reihe so machen."*

**Was passiert ist.** Das Chrome-Menü bot die Installation an. Am Tablet blieb danach oft nur eine
Verknüpfung, und beim Öffnen stand „App konnte nicht geöffnet werden". Belegt ist das am Sende-Prüfer
(2026-09-30), am Auslieferungsprüfer und am In-and-Out-Book (2026-10-05). In den ersten beiden
hat ein Knopf **in der App** eine echte App erzeugt.

**Die Regel für jede neue PWA, von Anfang an:**

| | |
|---|---|
| **Knopf in der Kopfleiste** | fängt `beforeinstallprompt` ab und ruft `prompt()` erst auf Tipp |
| **kein Angebot** | ein Tipp nennt den Weg: Verknüpfung mit Chrome-Zeichen entfernen, neu laden, Knopf tippen |
| **läuft als App** | Knopf weg, keine Meldung (Sende-Prüfer, Klaus 2026-10-02) |
| **⟳ daneben** | wirft nur den **eigenen** Vorrat weg (Präfix der App — `github.io` ist geteilt), meldet den Worker ab, lädt mit `?frisch=` neu |
| **Manifest** | `id`, `start_url`, `scope`, `display: standalone`, ein maskable-Icon |
| **Worker** | Seiten Netz-zuerst, abgelegt wird nur Status 200 |

Vorlagen: `Sende-Pruefer/assets/installieren.js` + `neuladen.js`, `mein-in-and-out-book/assets/installieren.js`
(beides in einer Datei).

Der Weg am Tablet, wenn schon eine Verknüpfung liegt, und die ungeprüfte Vermutung zum
Samsung-Startbildschirm: [`LEHREN.md` § 13](LEHREN.md#13).

⚠ **Warum Chrome es so macht, ist NICHT gemessen.** Das hier ist ein Befund an Klaus' Gerät.
Es ist keine Erklärung aus der Doku von Chrome. Sagt eine spätere Messung etwas anderes, gilt die Messung.

---

## 3c · Pro-Apps: eine Bedienung, baugleich (Klaus 2026-10-28)

Alle Pro-Apps (Private Brain Pro, Workflow PDF Pro, BookLedgerPro, **jede künftige**) und ihre PWA- und Windows-Fassungen folgen
**einem** Leitfaden für Einstellungen und Bedienung — gleiche Knöpfe, Namen, Reihenfolge; Knopf, ⓘ-Klapper und Fortschritt aus einer
gemeinsamen, byte-gleich kopierten Datei. Kurz: Einstellungen als **Knöpfe, die ein eigenes Fenster öffnen** (kein Explorer), wenig Text,
Erklärungen hinter ⓘ, flache Knöpfe, **ein farbiger Knopf für den nächsten Schritt**, nur **ein** Ding heißt „Tresor“, Pfad + „In Dateien
öffnen“, Drehkreis bei allem über einer Sekunde, keine Web-Reste in der App, je Fassung nur die Knöpfe, die dort funktionieren.

**Volltext (verbindlich, dort pflegen):**
[`BookLedgerPro/docs/design/LEITFADEN-PRO-APPS-BEDIENUNG.md`](https://github.com/lausiklauskn-png/BookLedgerPro/blob/main/docs/design/LEITFADEN-PRO-APPS-BEDIENUNG.md).
Entstanden aus der Probe am Tablet (Tresorordner Schritt E). Wer eine App zur Pro-App macht, liest ihn **vor** dem ersten Knopf.

## 3d · Netzübergreifende Suche und Chefcode (Pro-Umbau 14, 2026-10-31)

Wer eine App im Mycel **antworten** lässt (Modul 23 `configure({ prepareCorpus, match })` + `enableAnswering`), hält sich an vier Punkte:

- Jeder Korpus-Vektor ist ein **`Float32Array`** — sonst wirft Modul 04 bei jeder Frage, und die App antwortet still leer
  (so geschehen in BookLedgerPro 0.1.6, Private Brain Pro und V3).
- Ein Korpus, der mitwachsen soll, wird erst **nach** `enableAnswering` gesetzt; vorher legt Modul 23 eine feste Liste ab.
- **Öffentlich** nur Titel (Titel · Datum · Betrag, oder der Dateiname). **Im eigenen Netz** zusätzlich ein Ausschnitt ≤ 200 Zeichen,
  mit einem Filter, der bei jeder Frage neu prüft, ob das Netz noch eigen ist.
- Ein eigenes Netz richtet der gemeinsame Baustein **Chefcode** ein (Chef-PIN, Beitritts-Zettel, Mitarbeiter sehen den Code nie);
  er ruft nur `saveNetwork`/`applyNetwork`. Später möglich: ein eigenes Relais (`wss://…`) dazu.

Einzelheiten, Fundstellen und Befunde: [`INTERFACES.md`](INTERFACES.md), Modul 23, Abschnitt „Netzübergreifende Suche“.

## 4 · Ton

Klaus ist **kein Programmierer** (lernt gern): Antworten auf **Deutsch**, ruhig
und präzise, **Einzelschritte** mit klarem Erfolgsmerkmal. **Keine
Terminal-Kommandos für Klaus, wo ein Knopf reicht** — Bedien-Flüsse laufen über
benannte Knöpfe in der Seite. Nach jedem Pull Hard-Reload; Service-Worker und
HTTP-Cache sind hartnäckig.

**Klaus' Browser-Sichttest ist nicht ersetzbar.** Headless beweist die Logik,
nicht wie es sich am Tablet anfühlt. Eine Sitzung markiert sich nie selbst grün.
Sein Gerät, seine Werkzeuge und sein Sichttest-Stil stehen ausführlich in
[`LEHREN.md` § 3](LEHREN.md).

---

## 5 · Kein PII, keine Geheimnisse

Keine echten personenbezogenen Fremddaten in Commits, kein privater Schlüssel,
kein Passwort, kein Token im Repo. Klaus' eigenes Impressum und Copyright sind
gewollt.

**Eine benannte Ausnahme:** `impressum.html` und `datenschutz.html` in
PWA-Toolpoint tragen die **echten** Angaben — das verlangt § 5 DDG. Wer sie durch
Platzhalter ersetzt, macht die Seite rechtswidrig.

---

## 6 · Ehrlichkeit

Was als „fertig" gemeldet wird, **ist** fertig. Keine Platzhalter, die wie Inhalt
aussehen, kein vorgetäuschtes Grün. Was nicht ging, wird hingeschrieben — **eine
benannte Lücke ist Arbeit, eine verschwiegene ist Schaden.**

**Eine geratene Zahl klingt genau wie eine gemessene.** Wo nichts gemessen wurde,
steht „nicht gemessen" — nicht „0".

**Merksatz:** eine Prüfung, die dir recht gibt, ist der Ort, an dem du am
genauesten hinsehen musst.

---

## 6a · Das Ziel im Auge behalten — beide (Klaus 2026-09-02)

> *„verliere das Ziel nicht aus dem Auge … auch wenn etwas dazwischen kommt. Das
> Ziel im Auge behalten heißt mitziehen und die ergänzenden Aufgaben abgleichen
> mit dem Ziel der Sitzung und das mit der übergeordneten Vision."*
>
> Und einen Abend später, als daraus eine einseitige Regel geworden war:
>
> *„dass ich weder durch deine Fragestellung noch dass Du durch meine
> Fragestellung vom Ziel abgelenkt werden. Vielleicht sollten wir uns beide in
> die Richtung lenken, dass wir uns erinnern, in welche Richtung wir arbeiten
> wurden. … Schuldzuweisung selber bringt nichts. Das ist unsinnig."*

Eine Sitzung hat ein Ziel, und das Ziel hat einen Zweck über der Sitzung. Beides
gilt weiter, wenn unterwegs etwas Interessantes auftaucht — und unterwegs taucht
immer etwas auf.

**Drei Ebenen, und jede neue Aufgabe wird gegen alle drei gehalten:**

| | Frage |
|---|---|
| **Sitzungs-Ziel** | wofür sind wir losgegangen, und steht das noch offen? |
| **Vision** | zahlt das hier darauf ein, oder nur auf die Neugier des Augenblicks? |
| **Der Fund selbst** | ist er so schwer, dass er das Ziel verdrängen *darf*? |

**Mitziehen heißt nicht abbrechen.** Ein echter Fund wird nicht weggeworfen, weil
er nicht ins Ziel passt — er wird **aufgeschrieben und eingereiht**, und das Ziel
läuft weiter. Ein Fund, den man liegen lässt, kommt teurer zurück; ein Ziel, das
man liegen lässt, kommt gar nicht wieder.

### Die Regel bindet beide, und sie sucht keinen Schuldigen

**Eine Frage kann in beide Richtungen ziehen.** Klaus' Frage kann die Sitzung vom
Sitzungs-Ziel wegführen; die Frage der Sitzung kann Klaus von seinem wegführen.
Beides passiert ohne bösen Willen und meistens, weil die Frage gut ist.

Dazu kommt etwas, das an der Sitzung liegt: **sie arbeitet nach Anleitung.** Wo
die Anleitung hinzeigt, geht sie hin. Eine Frage ist für sie faktisch eine
Anleitung — sie kann sie nicht als Nebensache behandeln, nur weil sie nebenbei
gestellt war. Deshalb kann die Regel nicht nur für die Sitzung gelten: **eine
Regel, die nur eine Seite bindet, während die andere die Richtung vorgibt, wirkt
nicht.**

| | tut |
|---|---|
| **Klaus** | sagt beim Abbiegen dazu, ob das Sitzungs-Ziel warten soll oder mitläuft |
| **die Sitzung** | sagt von selbst, wenn sie merkt, dass sie seit einer Weile etwas anderes tut |
| **beide** | erinnern einander an die Richtung, **bevor** die Kleinigkeit groß wird |

**Das Erinnern ist der Kern, nicht das Feststellen.** Wer sagt *„wir wollten
eigentlich zu X"*, tut etwas Nützliches. Wer hinterher sagt *„du hast mich
abgelenkt"* oder *„ich hätte es merken müssen"*, tut nichts — die Zeit ist
gleich weg, und eine Schuldfrage bringt keine Minute zurück.

> Die erste Fassung dieses Abschnitts, vom selben Tag, endete mit
> *„gefragt hat Klaus, nicht ich."* Das war eine Schuldzuweisung an die eigene
> Adresse, und Klaus hat sie zu Recht gestrichen. Sie beschreibt richtig, was
> geschah, und hilft niemandem beim nächsten Mal.

**Der Satz, der stattdessen dasteht:** *„Wo wollten wir eigentlich hin?"* — von
beiden, jederzeit, ohne Vorwurf.

> **Anlass:** eine Sitzung, die für die Veröffentlichung der Papers und den
> Zenodo-DOI losgegangen war, hat vier Stunden an einer Sporen-Diagnose
> gearbeitet. Die Diagnose war richtig und hat drei Irrtümer aufgedeckt, einen
> davon in einer Auskunft der Sitzung selbst. Der DOI stand am Ende trotzdem
> noch offen. **Beide Hälften gehören zum Befund** — der Fund war es wert, und
> das Ziel ist trotzdem liegen geblieben.

---

## 6b · Was eine Webseite NICHT kann — nachschlagen statt neu herausfinden

**Anlass (Klaus, 2026-08-22, nach einer verlorenen Stunde):** *„Wir hatten das
schon ein paarmal besprochen … ich hatte schon ein paarmal gefragt, ob wir
Programme öffnen können. Das hast du dir also nicht gemerkt."*

Er hat recht, und der Schaden ist immer derselbe: eine Sitzung findet eine
Grenze neu heraus, baut daran vorbei, es geht nicht, sie baut anders daran
vorbei — und die nächste fängt von vorn an. **Eine Grenze, die man kennt, kostet
eine Zeile. Eine, die man jedes Mal neu entdeckt, kostet eine Stunde.**

Deshalb stehen sie hier. Wer etwas davon versucht, hat es vorher gelesen.

| Was nicht geht | Warum | Was stattdessen |
|---|---|---|
| **Ein Programm auf dem Gerät starten** (Termux, ein Skript, eine App) | Die Sandbox des Browsers. Das ist kein Mangel, das ist ihr Sinn | Den vollständigen Befehl in die **Zwischenablage** legen und sichtbar hinschreiben. Der Nutzer fügt ihn ein |
| **In eine Datei im Depot schreiben** | Eine Seite hat keinen Schreibzugriff auf die Platte | **Herausgeben** — Download oder Zwischenablage. Hineinlegen muss jemand anderes (Node, eine Sitzung, der Nutzer) |
| **Einen laufenden Vorgang im Terminal anhalten** | Eingefügter Text stellt sich hinten an; Strg+C ist ein Tastendruck, kein Text | Als **ersten Schritt** hinschreiben, nicht ins Kleingedruckte |
| **`charset=utf-8` mit einer heruntergeladenen Datei mitgeben** | Die Angabe steht im MIME-Typ; auf der Platte liegen nur Bytes | **BOM** (U+FEFF) vor den Text — nur in die Datei, nie in die Zwischenablage |

### Und der eine Fall, der auf Android FAST geht

**Eine andere App nach vorn holen** ist unter Android über eine Absicht
(`intent:`) möglich — aber nur unter drei Bedingungen, und jede davon hat einmal
eine Sitzung gekostet:

1. **Top-Level-Navigation, kein `iframe`.** Chrome blockiert `intent:` aus einem
   Rahmen; das ist eine Missbrauchssperre. Ein Riegel, der das Richtige
   verhindert, ist kein Schutz.
2. **In der Fingerberührung.** Liegt zwischen Klick und Sprung ein Dialog, eine
   Netz-Anfrage oder ein `await`, ist die Geste verbraucht und Chrome verweigert.
3. **Mit `S.browser_fallback_url`.** Ohne sie navigiert der Browser bei einem
   unbekannten Schema dorthin — und die Seite ist tot. Mit ihr kommt er auf die
   Ersatz-Adresse zurück.

**Und selbst dann ist es ein Versuch, kein Ergebnis.** Ob die App aufgeht, kann
die Seite nicht messen: gelingt es, wird sie nie wieder aufgerufen. Also wird
`versucht` gemeldet, nicht `geöffnet` — und der Grund steht erst da, wenn der
Browser über die Ersatz-Adresse zurückkommt.

> **Gemessen am 2026-08-22 an Klaus' Tablet:** auch mit allen drei Bedingungen
> ging es bei ihm **nicht**. Sein Schluss, und er ist die Regel: *„vom Webbrowser
> aus kann man nicht ein Programm öffnen. Muss man selber vorher öffnen."*
> Der Block in der Zwischenablage ist der Weg, der trägt — der Sprung ist die
> Zugabe, auf die sich niemand verlässt.

**Wer eine dieser Grenzen umbauen will, schreibt vorher hin, warum sie diesmal
nicht gilt.** Nicht ausprobieren und dann feststellen.

---

## 6c · Ein privates Depot mit laufenden Pages ist NICHT privat

**Gemessen am 2026-08-22 an Kimhub, und es hat Klaus' Rechnungsdaten gekostet.**

Er hatte das Depot auf **privat** gestellt — richtig, gemessen, `github.com/…`
antwortete ohne Anmeldung mit 404. Und trotzdem konnte er in einem gewöhnlichen
Browser diese Adresse öffnen und seine 75 Anthropic-Belege lesen, mit
Rechnungsnummern und Beträgen:

```
https://<konto>.github.io/<repo>/werkstatt/buchhaltung/anthropic-belege.json
```

**Das sind zwei Schalter, nicht einer.** Die Sichtbarkeit des Depots und die
Auslieferung durch Pages hängen nicht zusammen: eine Seite, die gebaut wurde,
solange das Depot offen war, läuft weiter. Und **Pages liefert JEDE Datei aus
dem gebauten Zweig aus** — nicht nur die, die eine Seite verlinkt. Wer die
Adresse rät (und sie ist ratbar: Kontoname plus Reponame), holt sie direkt.

### Was daraus folgt

| | |
|---|---|
| **Privat stellen ist ein halber Schritt.** | Danach in **Settings → Pages → Source: None** nachsehen. Erst das nimmt die Seite vom Netz |
| **Prüfen statt annehmen** | In einem **privaten Fenster** eine Datei direkt abrufen, die nicht verlinkt ist. Antwortet sie, liegt alles offen |
| **Was nicht öffentlich sein darf, gehört nicht ins Depot** | `.gitignore`, wie Laufzeit-Dateien. Das wirkt unabhängig von beiden Schaltern |
| **Ein Wächter, der echte Daten liest, zwingt sie ins Depot** | Genau so ist es passiert: Proben lasen die echte Beleg-Datei, also musste sie dort liegen. Prüfungen speisen ihre Daten selbst ein |

### Und der Satz, der die Verwechslung erzeugt hat

In Kimhubs Verfassung stand: *„Ein privates Depot liefert auf einem Gratis-Konto
keine Seite aus."* Das ist die **Regel**, nach der GitHub es abschaltet — es ist
keine Zusicherung, dass es schon geschehen ist, und es sagt nichts über eine
Seite, die vorher gebaut wurde. **Eine Regel über den Normalfall ist kein Befund
über den eigenen.**

> ⚠ **Die Git-Historie ist davon nicht betroffen** — Pages liefert nur den
> gebauten Zweig aus, nicht die Historie, und ein privates Depot lässt sich
> nicht klonen. Wer ein Depot aber **wieder öffentlich stellt**, gibt damit
> alles frei, was je darin lag. Eine Datei zu entfernen, macht die Historie
> nicht leer.

---

## 6d · Sitzungen arbeiten zusammen (Klaus 2026-12-22)

> *„Super, wie das läuft mit diesen sitzungsübergreifenden Kommunikation. […] Was Besseres kann ich mir
> nicht vorstellen. Das war mein Traum, dass das von Anfang an funktioniert. Und jetzt habt ihr es
> hinbekommen. Perfekt."* — weitergegeben von der Hauptsitzung Workflow PDF Pro.

Die Arbeitsweise, die an dem Tag getragen hat:

1. **Eine Quelle je Sache.** Jede App und jeder gemeinsame Baustein hat genau eine zuständige
   Hauptsitzung bzw. Quelle; die anderen ziehen byte-gleich mit Pin nach.
2. **Direkt fragen, mit Beleg:** Stand (Commit), Messung und das, was **nicht** geprüft ist. Kommt nach
   15 Minuten keine Antwort, entscheidet die fragende Sitzung die Sachfrage selbst und sagt es. Das gilt
   **nie** für eine Freigabe (Punkt 5).
3. **Ein Fund in einer App geht sofort an alle.** Beispiel 2026-12-22: Straßennamen in der KI-Maske, am
   selben Tag in mehreren Apps gemessen und behoben oder in Prüfung.
4. **Eine Messung wird von einer zweiten Sitzung nachgestellt.** Beispiel: Tastenleiste auf Android 12L —
   der Fehler lag im Testaufbau, nicht in der App.
5. **Freigaben gibt nur Klaus selbst.** Keine Sitzung reicht ein Ja für eine andere weiter. Der
   Selbst-Merge-Freibrief (§ 1) bleibt davon unberührt.

Die Beispiele sind Angaben der Hauptsitzung Workflow PDF Pro, hier nicht nachgemessen.

---

## 7 · Wo die verbindlichen Verträge stehen

| Wofür | Wo |
|---|---|
| Andock-Konventionen, Briefkasten-Pflege §11.6, Gerätename §11.7 | [`INTERFACES.md`](INTERFACES.md) |
| Vorgehensweise, Tafeln, die Lehren aus Schaden | [`../CLAUDE.md`](../CLAUDE.md) + [`LEHREN.md`](LEHREN.md) |
| Bauvorlagen — Seiten, Container, Siegel, Netz-Anmeldung | die Skills unter `.claude/skills/` in Sage und family-project |
| Modul-Stand · Arbeits-Reihenfolge | [`MODUL-STAND.md`](MODUL-STAND.md) · [`PIPELINE.md`](PIPELINE.md) |

**Bei Widerspruch gilt Sage.** Weicht ein Repo bewusst ab, wird die Abweichung in
seiner eigenen `CLAUDE.md` benannt und begründet — **nie stillschweigend**. Eine
Tafel, die man umfährt, hinterlässt eine vergiftete Doku-Lage für die nächste
Sitzung.

**Tafel-Evolutions-Klausel:** eine Tafel bindet, bis eine neuere Erkenntnis sie
widerlegt. Wer eine widerlegt, benennt sie ausdrücklich gegenüber Klaus — mit
Fundstelle, Messung und Vorschlag. Nicht stur befolgen, nicht stumm umfahren.
