# Pflicht-Module — was ein SBKIM-Knoten braucht

> **Arbeits-Apps (seit 2026-11-04):** kein schwebendes Fenster (Modul 17) und kein großes Siegel; es gilt
> [`BAUREGEL_MYCEL_IM_HINTERGRUND.md`](BAUREGEL_MYCEL_IM_HINTERGRUND.md). Maße und Oberfläche: [`BAUREGELN.md`](BAUREGELN.md).

**Verbindliche Liste. Wer eine App zum Knoten macht, arbeitet sie ab.**

Anlass: am **2026-08-16** meldete das Netz-Fenster von Alis Moderaum
„✗ Raum-Lesen fehlgeschlagen: Kein Nostr-Relais-Client (Modul 05b) verfügbar".
Alle Dateien lagen im Repo. Trotzdem war der Raum unlesbar — weil nirgends
stand, welche Module **geladen** sein müssen, und weil zwei Bauvorlagen
unvollständig waren. Klaus: *„Modul 5 und Modul 5b sind dann wohl auch
Pflichtmodule. Die müssen mit ergänzt werden in allen Repos."*

---

## Die zwei Listen — sie sind NICHT dieselbe

Das ist der Kern des Missverständnisses, das den Fehler möglich gemacht hat.

### A · Die acht, die das Siegel prüft

`src/modules/16_siegel.js` → `PFLICHT_MODULE`:

| # | Modul | Global | ohne es |
|---|---|---|---|
| 01 | Storage | `SbkimStorage` | keine Schublade, keine Identität |
| 02 | Spore | `SbkimSpore` | kein Ausweis |
| 03 | Embedding | `SbkimEmbedding` | kein Vektor, keine Bedeutung |
| 04 | Match | `SbkimMatch` | kein Vergleich |
| 05 | Anastomose | `SbkimAnastomose` | **kein Handshake** |
| **05b** | **Relais-Client** | `SbkimNostrRelay` | **kein Raum** — geprüft wird `subscribe` |
| 07 | Apoptose | `SbkimApoptose` | kein sauberer Rückzug |
| 15 | Membran | `SbkimMembrane` | kein Wächter |

Sind diese acht da, stellt sich das Siegel selbst aus (Bronze; Gold nach dem
ersten „established"-Handshake).

### B · Was ein KNOTEN darüber hinaus braucht

**Das Siegel prüft sie NICHT.** Bis zum 2026-08-16 gehörte **05b** in diese
Gruppe — und genau deshalb konnte ein Siegel golden leuchten, während der Raum
unlesbar war. Es steht jetzt in Liste A; hier bleibt der Rest:

| # | Modul | Global | ohne es |
|---|---|---|---|
| 16 | Siegel | `SbkimSiegel` | kein Abzeichen, kein Andock-Wizard |
| 17 | Widget | `SbkimWidget` | keine Lampen — und **keine Anker** für 15/16 |
| 23 | Rendezvous | `SbkimRendezvous` | keine lebende Visitenkarte |
| 23-UI | Netz-Fenster | `SbkimRendezvousUI` | kein „Mit dem Netz verbinden" |
| — | `noble-secp256k1` | (ES-Modul) | 05b kann nicht signieren |

**Zusammen: 13 Dateien.** Weniger ist kein Knoten, sondern eine App mit
Modulen darin.

> **Seit 2026-11-04:** in Apps, deren Nutzer etwas anderes tun als ein Netz zu bedienen, läuft das
> Mycel im Hintergrund, **ohne Modul 17**. Die Anker stellt dann die Seite selbst. Die Regel dazu:
> [`BAUREGEL_MYCEL_IM_HINTERGRUND.md`](BAUREGEL_MYCEL_IM_HINTERGRUND.md).

> **⚠ Wer andockt, entscheidet nebenbei über die SPRACHE** (seit 2026-09-14).
> **23-UI** (Verbinden-Fenster, 237 Texte), **16** (Siegel, 55) und **17**
> (Lampen, 28) sprechen Deutsch und Englisch. Ein Voll-Knoten ist damit
> durchgehend zweisprachig.
>
> Ausgelöst wird Englisch durch `init({lang:"en"})` **oder** durch `<html lang>`;
> ohne beides bleibt alles deutsch, und das ist die Rückfalllinie, kein Fehler.
> ⚠ **`lang` geht an DREI Aufrufe** — 23-UI, 16 und 17 starten getrennt, und
> keiner reicht ihn an die anderen weiter. Über `<html lang>` entfällt das:
> alle drei lesen das Attribut selbst.
>
> **Gemessen am 2026-09-14 an allen 18 Trägern: 9 ziehen `<html lang>` beim
> Sprachwechsel mit, 9 nicht.** Wer eine App andockt und sie auf Englisch
> anbietet, sieht dort nach — sonst heißt es „kann Englisch" und ändert für den
> Nutzer nichts. Verträge: [`INTERFACES.md`](INTERFACES.md) § Modul 23 UI ·
> § Modul 16 SPRACHE · § Modul 17 SPRACHE.
>
> > **Bis zum 2026-09-14 stand hier, ein englischsprachiger Knoten sei
> > „gemischtsprachig"** — englisches Fenster, deutsche Lampen, deutsches
> > Siegel. Das galt fünf Tage und ist mit dem Sprach-Haken für 16/17 erledigt.
> > Wer eine ältere Kopie der Module trägt, findet den alten Zustand aber
> > weiterhin vor.

> **05b ist am 2026-08-16 in Liste A gewandert** — Klaus' Entscheidung, am Tag
> des Befundes. Die Sorge davor war, das würde in den Repos, denen 05b fehlt,
> das Siegel **erlöschen** lassen. Nachgemessen wurde sie nicht bestätigt:
> **alle 22 Knoten-Repos laden 05b**. Die Aufnahme löscht also nirgends ein
> Siegel — sie verhindert nur, dass eines leuchtet, wo der Raum tot ist.
> Bewacht von `tests/smoke_bau16_pflicht_05b.mjs`, mit eingebauter Gegenprobe:
> **ohne** Relais-Client MUSS das Siegel ausbleiben, sonst ist die Probe wertlos.

---

## Der Klebstoff — fünf Dateien, app-eigen

Kein Kanon, kein Drift-Guard: sie **müssen** pro App verschieden sein.

| Datei | trägt |
|---|---|
| `storage-init.js` | den eigenen `DB_SUFFIX` |
| `rendezvous-init.js` | Knoten-Name, Bedeutungs-Beschreibung, Stichworte |
| `schutz-init.js` | `allowedOrigins`, `repoUrl`, `ribbonText` |
| `nostr-listen-init.js` | Empfangsmodus (lauschen, nie initiieren) |
| `siegel-inhalt.js` | den **Andock-Wizard** samt Identitäts-Wechsler |

### ⚠ Und eine Seite daneben: `sicherheit.html` (Klaus 2026-09-29)

Der Andock-Wizard (16b, Kanon) trägt den Knopf **„Ausführlich erklärt → So funktioniert
das Mycel"** und legt dafür `iframe.src = "sicherheit.html"` in die Seite — **relativ**,
also neben die Seite, die das Siegel trägt. Fehlt die Datei, zeigt das Siegel GitHubs
**404** statt der Erklärung. Gemessen am 2026-09-29: **neun** Knoten hatten sie nicht
(Alis-Moderaum, Auslieferung-Pruefer, Mein-Workfloh-Page, Muttis-Rezeptbuch,
PWA-Toolpoint, Perfect-Skin-Beauty, Perfect-Skin-Fashion, kim-hub-company und Sage
selbst an der Wurzel) — nachgezogen am selben Tag.

- **Vorlage:** `sicherheit.html` an Sages Wurzel — neutral, ohne App-Namen, mit
  `noindex` (sonst landet sie in gefundenen Sitemaps), Rückweg `./`. 1:1 kopieren.
- **Kein Kanon, kein Drift-Guard:** wer den Text anpasst (Name, Farben), darf das — seit dem 2026-10-16 zwischen den Marken `APP-EIGEN-…`, sonst nimmt der nächste Lauf es nicht mit.
- **Kein Cache-Bump nötig,** solange sie nicht im Installations-Vorrat steht; offline
  fehlt sie dann bis zum ersten Abruf. Wer sie in den Vorrat nimmt, erhöht die
  `CACHE_VERSION`.
- **Nachsehen, wer sie braucht** (je Depot, gegen `origin/main`):
  `git grep -l 'iframe.src = "sicherheit.html"' origin/main` — ein Treffer ohne
  `sicherheit.html` neben der Siegel-Seite ist ein 404.
- **Wer eine Abschirmung trägt** (Sende-Prüfer), nimmt genau diese eigene Seite von der
  Fremd-Meldung aus — sonst meldet das Siegel sich selbst als fremdes Fenster.

**Seit dem 2026-10-16 ein Überblick in Stichworten, Deutsch und Englisch** (Klaus: „Handbuch
oder besser Überblick, mit Stichworten … mit einer Link-Funktion“). Inhalt: Mycel, Fenster
„Mit dem Knotennetz verbinden“, Karten im Raum, Siegel, Lampen, **warum es Schutz braucht**
(aus Paper S), die Schichten S1–S5b, eigenes Netz, Empfehlen und Sperren, was noch nicht
geht, Verweise auf die Papers, Wörterbuch.

- **Zwei Sprachblöcke** `#de` und `#en` (ids im englischen Teil mit `en-` davor). Sprache:
  `?lang=` · sonst `data-sprache-schluessel="<localStorage-Schlüssel der App>"` am `<html>`
  (optional, je Träger) · sonst die Sprache der einbettenden Seite · sonst der Browser.
- **Wort-Sprünge:** jedes unterstrichene Wort springt zur Erklärung; „↩ zurück“ (schwebend
  und am Ziel), ein zweiter Tipp auf dasselbe Wort oder ein Tipp auf das erklärte Wort führen
  zurück. Ohne Skript gehen die Sprünge trotzdem.
- **Verteilen:** `node tools/sicherheit-verteilen.mjs` (nur nachsehen) · `--schreiben`. Die Liste
  wird gefunden (jeder Nachbar-Klon mit `iframe.src = "sicherheit.html"`). Mit kommen Akzentfarbe,
  Rückweg, Titel-Zusatz, `data-sprache-schluessel`, ein canonical (dann kein noindex) und alles
  zwischen den Marken `APP-EIGEN-DE`/`-EN`/`-KOPF`/`-FUSS`. Cache-Bump wie beim Kanon-Verteiler.
  Ein zweiter Lauf derselben Sitzung: `--ohne-bump`.
- **Probe:** `node tests/smoke_sicherheit_seite.mjs [pfad] [--traeger]` — auch für die Kopie eines Trägers.
  Gegenprobe `node tests/gegenprobe_sicherheit_seite.mjs` (Wegwerf-Kopie).

---

**Seit 2026-09-29 trägt sie den Abschnitt „Was nützt mir das?"** (Klaus: *„Wichtig ist, dass der
Nutzen noch einmal hervorgestellt wird"*): Nutzen gegenüber Mail und Chat, drei belegte Befunde mit
Quelle (HBR 2022, Barchard & Pace 2011, Local-first 2019), Beispiele (Firma, eigene Geräte, Verein),
eine Grafik zum eigenen, abgeschirmten Netz und die Bausteine mit ihrem Stand. Er steht zwischen den
Marken `NUTZEN-ANFANG`/`NUTZEN-ENDE` und ist in allen Fassungen **gleich**; dazu steht **gleich unter
der Überschrift** ein kurzer Kasten „Was ist das — und was nützt es dir?" zwischen `NUTZEN-OBEN-ANFANG`/
`NUTZEN-OBEN-ENDE` (Klaus: *„langen Text lese ich nur, wenn ich den Nutzen darin schon vorher sehe"*); Quelle ist diese Datei in
Sages Wurzel. Wer ihn ändert, trägt ihn überall nach (dieselben Marken ersetzen). Sonderfall:
**family-project** — dort ist die Seite zweisprachig, und ein Wächter verbietet deutschen Text im
Englisch-Modus. Die Blöcke stehen dort seit 2026-09-29 mit demselben Wortlaut, aber jede Textstelle
trägt einen `data-i18n`-Schlüssel (`nz_…`) mit englischer Fassung im Wörterbuch der Seite. Wer den
Wortlaut hier ändert, zieht dort Deutsch UND Englisch nach.

## Die vier Fallen beim Einbau

Jede hat einmal Zeit gekostet. Alle vier sind heute in den Bau-Proben bewacht.

**1 · `window.SBKIM_DB_SUFFIX` muss im KOPF stehen.**
Modul 01 liest es **beim Laden**. Fehlt es, ist der Vorgabe-Name die geteilte
Schublade `sbkim` — und alle Apps liegen unter *einer* Adresse.
`storage-init.js` setzt den Wert zwar, aber **asynchron**: greift ein Modul
vorher zu, ist der geteilte Topf längst offen. Modul 01 nennt das in seinem
Kopf **Fall (B)**.
*Gesehen als: der Wizard zeigte die Beschreibung einer anderen App.*

```html
<script>window.SBKIM_DB_SUFFIX="<eigener-wert>";</script>   <!-- vor </head> -->
```

**Welcher Wert noch frei ist, steht im Register:
[`sbkim/DB-SUFFIXE.md`](../sbkim/DB-SUFFIXE.md)** (angelegt 2026-09-08). Bis dahin
musste man über zwanzig Klone durchsuchen — und wer das nicht tat, vergab einen
doppelt. **Ein Suffix wird einmal vergeben und nie geändert:** ein anderer Wert
ist ein anderer, leerer Knoten, und die alte Identität nicht mehr auffindbar.

Beim Anlegen des Registers kamen zwei Berichtigungen heraus, und beide sind der
Grund, weshalb es nicht aus dem Gedächtnis geführt wird: `toolpoint` gehört
**SB·KIMTool·Point**, nicht PWA Toolpoint (das heißt `pwatoolpoint`), und es sind
**22** vergebene Suffixe, nicht 16. Gemessen wird über **drei** Abfragen, weil ein
Suffix auf drei Wegen gesetzt wird — im `<head>`, als Konstante im Klebstoff, als
Feld in einer Konfiguration.

**2 · Modul 05b geht NICHT über die Nachlade-Kette.**
Es ist ein ES-Modul mit relativem Import auf `noble`. In der Kette (die
Skripte per `document.createElement` nachhängt) läuft es **nie**. Es braucht
eine eigene Zeile:

```html
<script type="module" src="./modules/05b_nostr_relay.js"></script>
```

**3 · Modul 17 steht VOR 15 und 16.**
Das Widget legt die Anker `#lamp-fremd` und `#sbkim-siegel-badge` an. Steht es
dahinter, hängen Lampe und Siegel **lautlos** ins Leere: die Seite sieht normal
aus, nur beides fehlt.

**4 · Alles gehört in den Offline-Vorrat.**
Der Service-Worker antwortet **zuerst aus dem Speicher**. Ein Modul, das nie im
Vorrat war, muss jedes Mal übers Netz — und offline gar nicht. Und: **wer eine
Datei aus `CORE` ändert, erhöht die `CACHE_VERSION`**, sonst liefert der
Service-Worker die alte Fassung weiter.

---

## Die Ladereihenfolge

```
03_embedding · 01_storage · storage-init · 04_match · 02_spore · noble
05_anastomose · 23_rendezvous · 23_rendezvous_ui · 17_floating_widget
07_apoptose · 15_membran · 16_siegel
nostr-listen-init · rendezvous-init · schutz-init · siegel-inhalt
```

Dazu **getrennt**, als ES-Modul: `05b_nostr_relay`.

Die Kette wird **nach** dem Seitenaufbau in der Leerlaufpause geholt
(`requestIdleCallback`), nicht als `<script src>` im Dokument — sonst drückt
sie die Messwerte, die öffentlich im Marktplatz stehen. Eine fehlende Datei
darf die Kette nicht anhalten (`s.onload = s.onerror = …`).

---

## Die Bauvorlagen

Das Rezept steht in [`docs/MYCEL-GESCHENKBOX.md`](MYCEL-GESCHENKBOX.md).
`family-project/werkzeuge/geschenkbox.html` **verlinkt direkt auf diese
Ordner** — sie kopiert sie nicht. Was hier besser wird, ist dort sofort drin.

**Die zwei Kisten sind absichtlich verschieden groß:**

| Vorlage | Umfang | kann ein Siegel? |
|---|---|---|
| `sbkim-bundle/` · **Stufe 1 „Verbinden"** | 9 Module | **nein — und das ist gewollt** |
| `sbkim-bundle-voll/` · **Stufe 2 „Voll-Knoten"** | 18 Module + `siegel-inhalt.js` | ja |

Wer nur mitreden will, soll nicht das ganze Vertrauens-Gesicht mitschleppen
müssen. **Stufe 1 darf deshalb nicht heimlich anwachsen** — am 2026-08-16 hat
eine Sitzung ihr 07/15/16/17 hinzugefügt, gut gemeint, und damit war die
Minimal-Kiste weg. Die Probe verhindert das jetzt in **beide** Richtungen.

**Der echte Fehler lag in Stufe 2:** ihr fehlte **Modul 07** — eines der sieben,
die Modul 16 fürs Siegel verlangt. Es stand in **keiner der beiden Tabellen des
Rezepts**; die Lücke war also nicht nur im Ordner, sondern schon in der
Anleitung. Ein Forker hätte die Kiste ausgepackt, alles richtig gemacht und
sich gefragt, warum kein Abzeichen kommt — **stumm, ohne Fehlermeldung**.
Dazu hing ihr `23_rendezvous_ui` eine Generation zurück.

`tests/smoke_bauvorlagen.mjs` prüft seitdem **Rezept und Kiste gegeneinander**:
jedes Modul ist da, byte-1:1, und das Rezept nennt es auch. Reift ein Modul in
`src/modules/`, wird es neu kopiert — nie am Ort abgewandelt.

---

## Beim Bauen abzuhaken

- [ ] 13 Kanon-Module byte-1:1 aus `src/modules/`, Drift-Guard nagelt jeden Fingerabdruck
- [ ] `window.SBKIM_DB_SUFFIX` im Kopf, eigener Wert, netzweit eindeutig
- [ ] 05b als **ES-Modul** mit eigener Zeile, nicht in der Kette
- [ ] Reihenfolge: 01 vor storage-init · **17 vor 15/16** · 16 vor siegel-inhalt
- [ ] Kette in der Leerlaufpause, fail-soft
- [ ] fünf Klebstoff-Dateien mit **eigenen** Werten (kein Vorlagen-Rest)
- [ ] Andock-Wizard vollständig, **mit Identitäts-Wechsler**
- [ ] `sicherheit.html` neben der Siegel-Seite — sonst 404 hinter „Ausführlich erklärt"
- [ ] `ribbonText` gesetzt — sonst bleibt das Wappen-Band leer
- [ ] alles im Offline-Vorrat, `CACHE_VERSION` erhöht
- [ ] Probe **und Gegenprobe** — ein Wächter ohne Gegenprobe ist nur ein grüner Haken
