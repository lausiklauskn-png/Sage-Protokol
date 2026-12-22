# PULS-Auslagerung 2026-12-22 — zwei ältere Einträge

**Ausgelagert am 2026-12-22** wegen der 3000-Zeilen-Grenze. Wortwörtlich.

---

## 2026-10-16 · S5b Teil 2: Netz-Verwaltung, „Empfehlen“, Empfehlung kommt von selbst an — gebaut und in 29 Träger ausgerollt (Hauptsitzung)
- **Startprüfung:** Sitzungsliste: die vorige Sammel-Brief-Sitzung war beendet (Übergabe #1137 gemergt, danach „Prompt is too long“), ihr Zweig ohne eigene Commits; kein offener PR in Sage. Erster offener Schritt: 5b (Teil 2).
- **Klaus mitten in der Sitzung (2026-10-16):** (1) die Listen auf eine **eigene Seite**, nicht ins Studio („vom Umfang viel zu groß“), mit Klicks für Widerruf, Widerruf rückgängig, Bürgschaft erteilen; klar machen, wie andere Nutzer aus ihrer App bürgen. (2) Wort: gefragt mit vier Vorschlägen → **„Empfehlen“**. (3) Übergabe gefragt → **„Von selbst über den Raum“**.
- **Gebaut (Sage #1138):** INTERFACES § Modul 23 „S5b Teil 2“ und § Modul 23b zuerst. Neu `src/modules/23b_netzverwaltung.js` (vier Listen mit Suche; Empfehlen/Verlängern/Widerrufen mit Grund/Widerruf zurücknehmen; Sperren und Lösen nur Netzadmin, widerruft zuerst; Spore-Prüfung für die Freigabe; `page()` für die eigene Seite). Sage: `netz-verwaltung.html`, langer Druck aufs © (`assets/studio-sage.js`, selber Tab). Modul 23: Vorrat `issued`, Karte trägt ≤ 8, `discover()` holt Empfehlungen für die eigene Kennung ab (nur von Ausstellern, die zählen; Unterschrift geprüft), `picked`. 23-UI und Siegel: „Empfehlen“ statt „Bürgen“ (DE/EN), Siegel-Aspekt „Empfehlungen kommen von selbst an (S5b Teil 2)“. Anleitung `docs/ANLEITUNG_EMPFEHLEN.md`.
- **Gemessen:** 23b Kern 42 grün, Browser 13 grün, Gegenprobe 31/31 · Übergabe 11 grün, Gegenprobe 10/10 · S5 70, S5b 44, `netz_eigen` 69, 23-UI 102, Bündel nachgezogen. Probe fand zwei echte Fehler in 23b (gleiche Sekunde → falsche Fassung; untergeschobener Zettel stellte das Ablaufdatum), beide behoben. Drei blinde Wächter beim ersten Gegenprobe-Lauf, nachgezogen.
- **Rollout:** `kanon-verteilen --nur 16_siegel,23_rendezvous,23_rendezvous_ui --schreiben`, 84 Dateien, keine Handarbeit, je Träger genau eine Fassung zurück. Sechs Hilfs-Sitzungen (vier für 27 Apps, je eine für die Märkte). Märkte zusätzlich: `sbkim/23b_netzverwaltung.js`, `netz-verwaltung.html`, Studio-Feld `nodeId` (in `normEntry`), „🧬 Spore prüfen“, „🕸 Netz-Verwaltung öffnen“; je eigene Probe + Gegenprobe (PWA Toolpoint 23 grün, family-project 16 grün / Gegenprobe 10/10). Rot und auf `main` genauso: BookLedgerPro `smoke_a5_antwortpfad`, Perfect-Skin-Beauty `smoke_sprachen`, family-project `smoke_kein_sprung`. Sage: `smoke_service_worker_parst` rot nur mit zwei Nachbar-Klonen (Pflege #26).
- **PRs:** Alis-Moderaum #80 · Auslieferung-Pruefer #61 · BookLedgerPro #342 · Company-Brain #32 · Jasons-Tresor #194 · Kim-Bell #80 · Kim-sync #27 · Kimboard #160 · Kimseek #100 · Kuechenzettel #16 · Mein-In-and-Out-Book #16 · Mein-Mixarium #257 · Mein-Rezeptbuch #446 · Mein-Tresor #142 · Mein-WorkFloh #275 · Mein-Workfloh-Page #43 · Muttis-Rezeptbuch #251 · PWA-Toolpoint #175 · Perfect-Skin-Beauty #80 · Perfect-Skin-Fashion #52 · Privat-Brain #113 · SB-KIMTool-Point #194 · Sende-Pruefer #88 · Tomys-Hub #254 · Workflow-Calculate #29 · Workflow-Needs #26 · Workflow-PDF #124 · family-project #367 · kim-hub-company #84. Auf `main` nachgezählt (selbst, nicht nur die Helfer): 29/29 mit `RDV_ISSUED_PER_CARD_MAX = 8`, 28 mit Siegel-Aspekt (Company-Brain ohne Siegel), beide Märkte mit 23b und Seite.
- **Nicht gemessen:** Tablet; zwei echte Geräte, zwischen denen eine Empfehlung von selbst ankommt; die echte Identität der Märkte auf der neuen Seite. Nach dem Merge am Gerät ⟳ / Hard-Reload. SIGNAL `seq` 97.
- **Offen:** Kennungen (`nodeId`) der Markt-Einträge eintragen (Klaus, im Studio); Hinweis vor dem Ablauf im Siegel der App; Paper S (Schritt 6). Funde: Pflege-Liste #25–#30.

## 2026-10-16 · S5b Teil 1 gebaut und in 29 Träger ausgerollt (Hauptsitzung)
- **Startprüfung:** Sitzungsliste: nur diese Sitzung lief; kein offener PR in Sage. Erster offener Schritt: 5b.
- **Gebaut (Sage #1136):** INTERFACES § Modul 23 S5b zuerst (Tafel-Evolution S5 benannt). Haftung je App · Frist 180 Tage (`RDV_VOUCH_TTL_SEC`) · `vouchExpiring` (30 Tage) · Widerruf mit Pflichtfeld `reason` (≤ 200) · gesehene Widerrufe gespeichert (`sbkim_widerrufe_<suffix>`, ≤ 256, beim Lesen neu geprüft, eigenes Budget) · „antworte nur Verbürgten“ (`setAnswerOnlyVouched`, Vorgabe aus; Frage trägt ≤ 4 Bürgschaften). 23-UI: Grund-Feld, Ablauf-Hinweis, Schalter. Siegel-Aspekt S5b; S5-Aspekt berichtigt („ein Jahr“, „verliert alle“). Bündel-Kopien nachgezogen.
- **Gemessen:** `smoke_s5b_buergen_maerkte` 44 grün, Gegenprobe 24/24. S5 70 grün / 31/31, S4 33 / 15/15, `smoke_netz_eigen` 69. `run_alle` 4 rot vor dem Bündel-Nachzug, danach bleiben `geraetename_netzweit` und `service_worker_parst` (keine Nachbar-Klone im Behälter).
- **Eigener Fehler, benannt:** E1 war zweimal ein blinder Wächter (fremde Bürgschaft vom selben Bürgen wie eine eigene, „neueste je Bürge“ verdeckte sie); erst die Gegenprobe zeigte es. Gegenprobe kopierte `docs/` nicht (Z3 stürzte ab), nachgezogen.
- **Rollout:** `kanon-verteilen --nur 16_siegel,23_rendezvous --schreiben`, 84 Dateien in 29 Trägern, keine Handarbeit, je Träger eine Fassung (die aus S4). BookLedgerPro fehlte zuerst (Klon auf altem Zweig, § 17); danach meldet der Verteiler dort „1 Commit hinter origin“ — Vergleich gegen `origin/HEAD`, der auf den alten Zweig zeigt (Fehlalarm, § 17). Proben je Repo grün; rot und auf `main` genauso: PWA-Toolpoint `smoke_detail` (Tablet quer), BookLedgerPro `smoke_a5_antwortpfad`. Unter Parallel-Last je 1 rot, einzeln grün: Sende-Pruefer, Mixarium `smoke_bildausschnitt`. Nicht lauffähig, bis Links `/home/user/Workflow-PDF` und `/home/user/Auslieferung-Pruefer` (Großschreibung) gesetzt waren, danach grün: Company-/Privat-Brain, Reinigungs-Proben, Tomys `browser_eingang`/`browser_halt`.
- **PRs:** Alis-Moderaum #79 · Auslieferung-Pruefer #60 · BookLedgerPro #341 · Company-Brain #31 · Jasons-Tresor #193 · Kim-Bell #79 · Kim-sync #26 · Kimboard #159 · Kimseek #99 · Kuechenzettel #15 · Mein-In-and-Out-Book #15 · Mein-Mixarium #256 · Mein-Rezeptbuch #445 · Mein-Tresor #141 · Mein-WorkFloh #274 · Mein-Workfloh-Page #42 · Muttis-Rezeptbuch #250 · PWA-Toolpoint #174 · Perfect-Skin-Beauty #79 · Perfect-Skin-Fashion #51 · Privat-Brain #112 · SB-KIMTool-Point #193 · Sende-Pruefer #87 · Tomys-Hub #253 · Workflow-Calculate #28 · Workflow-Needs #25 · Workflow-PDF #123 · family-project #366 · kim-hub-company #83. Auf `main` 29/29 mit S5b-Code, 28 mit Siegel-Aspekt; Verteiler danach „0 hängen zurück“.
- **Nicht gemessen:** Tablet. Nach dem Merge am Gerät ⟳ / Hard-Reload. SIGNAL `seq` 96.
- **Offen:** S5b Netz-Verwaltung als Kanon in Sage, dann Studio in PWA Toolpoint und family-project; Ablauf-Hinweis im Siegel der App; Paper S (Schritt 6).

## Zwei ältere Einträge — ausgelagert am 2026-12-22

> **↓ Ausgelagert** nach [`docs/sessions/archiv/2026-12_puls-auslagerung-42.md`](sessions/archiv/2026-12_puls-auslagerung-42.md). Nichts gekürzt.

## Zwei Sitzungen vom 2026-10-16 (S3 Rechenaufwand · Verteiler zieht Manifest mit) — ausgelagert am 2026-12-22

> **↓ Ausgelagert.** Beide Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-12_puls-auslagerung-41.md`](sessions/archiv/2026-12_puls-auslagerung-41.md). Nichts gekürzt.

## Neun Sitzungen vom 2026-10-15 (S5 Teil 1 und 2 · Netzadmin · Workfloh-Page · S2 gemessen und ausgerollt · Paper S Fassung 1) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Die Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-40.md`](sessions/archiv/2026-11_puls-auslagerung-40.md)
> (63 Zeilen). Nichts gekürzt.

## Sechs Sitzungen vom 2026-10-15 (Paper S Gliederung · Sammel-Brief Schritt 7 und 4/4b/5 · Küchenzettel im Mycel · S2-Entscheid · Modul 03 Rückfall) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Die Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-39.md`](sessions/archiv/2026-11_puls-auslagerung-39.md)
> (51 Zeilen). Nichts gekürzt.

## Drei Sitzungen vom 2026-10-15 (In-and-Out-Book im Mycel · Sammel-Brief Schritt 3 · Schritt 2, Paket A4) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Die Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-38.md`](sessions/archiv/2026-11_puls-auslagerung-38.md)
> (23 Zeilen). Nichts gekürzt.

## Vier Sitzungen vom 2026-10-15 (Sammel-Brief Schritt 2, Pakete A3, A2 und A1 · Schutzschichten freigegeben) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Die Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-37.md`](sessions/archiv/2026-11_puls-auslagerung-37.md)
> (27 Zeilen). Nichts gekürzt.

## Vier Sitzungen vom 2026-10-15 (Sammel-Brief Schritt 1 · Ein Sammel-Brief statt zwei · Brief „Bau 23.R“ · Kimhub-Sperre aufgehoben) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Die Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-36.md`](sessions/archiv/2026-11_puls-auslagerung-36.md)
> (23 Zeilen). Nichts gekürzt.

## Zwei Sitzungen vom 2026-10-15 (Abschluss Prüf-Reihe Sitzung 6 · Plan Schutzschichten am Mycel-Eingang) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Die Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-35.md`](sessions/archiv/2026-11_puls-auslagerung-35.md)
> (12 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-14 (Prüf-Reihe Sitzung 6 (Planmodus): Ist das Mycel ein Angriffspunkt?) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-35.md`](sessions/archiv/2026-11_puls-auslagerung-35.md)
> (16 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-14 (Prüf-Reihe Sitzung 4: Kim-sync zeichnet empfangene Bilder neu, 04/22/2) — ausgelagert am 2026-11-16

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-35.md`](sessions/archiv/2026-11_puls-auslagerung-35.md)
> (8 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-14 (Prüfung vor dem KI-Richter (04.J), Reinigung vor der Texterkennung (24) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-34.md`](sessions/archiv/2026-11_puls-auslagerung-34.md)
> (14 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-14 (Die Antwort des Relais wird ausgewertet (05b und 23), in alle 21 Träge) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-33.md`](sessions/archiv/2026-11_puls-auslagerung-33.md)
> (18 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-13 (Firmennetz am Tablet, Workflow-PDF-Kopfzeile) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-32.md`](sessions/archiv/2026-11_puls-auslagerung-32.md)
> (31 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-13 (Firmennetz: Fragen-Marke, Siegelprobe) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-31.md`](sessions/archiv/2026-11_puls-auslagerung-31.md)
> (18 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-13 (Eigenes Netz Schritt 4+5) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-30.md`](sessions/archiv/2026-11_puls-auslagerung-30.md)
> (22 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-13 (Eigenes Netz Schritt 2+3) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-29.md`](sessions/archiv/2026-11_puls-auslagerung-29.md)
> (34 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-13 (Eigenes Netz Schritt 1) — ausgelagert am 2026-11-15

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-28.md`](sessions/archiv/2026-11_puls-auslagerung-28.md)
> (17 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-13 (Mycel-Fenster netzweit · Plan „Eigenes Netz“) — ausgelagert am 2026-11-13

> **↓ Ausgelagert.** Der Eintrag steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-11_puls-auslagerung-27.md`](sessions/archiv/2026-11_puls-auslagerung-27.md)
> (13 Zeilen). Nichts gekürzt.

## Zwei Sitzungen vom 2026-10-13 (Modul 03 netzweit verteilt; Modell vom eigenen Server) — ausgelagert am 2026-10-16

> **↓ Ausgelagert.** Die zwei Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-26.md`](sessions/archiv/2026-10_puls-auslagerung-26.md)
> (24 Zeilen). Nichts gekürzt.

## Vier Sitzungen vom 2026-10-11 (Sitzungsabschluss, Kopfleiste, Mycel-Knopf, Truhe-Raster) — ausgelagert am 2026-10-16

> **↓ Ausgelagert.** Die vier Einträge stehen **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-25.md`](sessions/archiv/2026-10_puls-auslagerung-25.md)
> (77 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-07 (`vorrat_wirkung.mjs` steht im Läufer) — ausgelagert am 2026-10-16

> **↓ Ausgelagert.** Der Eintrag „`vorrat_wirkung.mjs` steht im Läufer (PFLEGE-LISTE § 11)“ steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-24.md`](sessions/archiv/2026-10_puls-auslagerung-24.md)
> (30 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-10-02 (Modul 25 verdeckt jetzt auch Daten (DATUM)) — ausgelagert am 2026-10-15

> **↓ Ausgelagert.** Der Eintrag „Modul 25 verdeckt jetzt auch Daten (DATUM)“ steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-23.md`](sessions/archiv/2026-10_puls-auslagerung-23.md)
> (32 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-28 (Modul 25, Generation 2) — ausgelagert am 2026-10-15

> **↓ Ausgelagert.** Der Eintrag „Modul 25, Generation 2 — der Kern des Sende-Prüfers zieht nach Sage“ steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-22.md`](sessions/archiv/2026-10_puls-auslagerung-22.md)
> (24 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-28 (Sechs Wartepunkte) — ausgelagert am 2026-10-15

> **↓ Ausgelagert.** Der Eintrag „Sechs Wartepunkte, die nie gewartet haben (`vorrat_wirkung.mjs`)“ steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-21.md`](sessions/archiv/2026-10_puls-auslagerung-21.md)
> (21 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-18 (Rollbalken-Rinne) — ausgelagert am 2026-10-14

> **↓ Ausgelagert.** Der Eintrag „Der Rand rechts war die Rollbalken-Rinne — und die Verläufe bekommen Korn“ steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-20.md`](sessions/archiv/2026-10_puls-auslagerung-20.md)
> (246 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-17 (gelbes Band) — ausgelagert am 2026-10-13

> **↓ Ausgelagert.** Der Eintrag „Das gelbe Band lag über der Knopfleiste — jetzt ist es eine Pille“ steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-19.md`](sessions/archiv/2026-10_puls-auslagerung-19.md)
> (56 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-17 (Demo ohne Aufzeichnung) — ausgelagert am 2026-10-13

> **↓ Ausgelagert.** Der Eintrag „Die Demo spielte nichts ab — die Aufzeichnung lag nicht neben der Kopie" steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-18.md`](sessions/archiv/2026-10_puls-auslagerung-18.md)
> (46 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-17 (Umlaute, Gedankenstriche) — ausgelagert am 2026-10-13

> **↓ Ausgelagert.** Der Eintrag „Umlaute, Gedankenstriche und eine Zahl, die sich selbst widersprach" steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-17.md`](sessions/archiv/2026-10_puls-auslagerung-17.md)
> (85 Zeilen). Nichts gekürzt.

## Eine Sitzung vom 2026-09-17 (KI-Schulung hinter dem Prüfer) — ausgelagert am 2026-10-02

> **↓ Ausgelagert.** Der Eintrag „Die KI-Schulung steht auf beiden Seiten — hinter dem Prüfer" steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-10_puls-auslagerung-16.md`](sessions/archiv/2026-10_puls-auslagerung-16.md)
> (88 Zeilen). Nichts gekürzt — die Schutz-Klausel oben verlangt auslagern
> statt kürzen, und die Git-Historie trägt es ohnehin.

## Eine Sitzung vom 2026-09-17 (Brief ohne Chat-Anhang) — ausgelagert am 2026-09-28

> **↓ Ausgelagert.** Der Eintrag „Ein Brief, der nicht auf einen Chat-Anhang zeigt" steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-09_puls-auslagerung-15.md`](sessions/archiv/2026-09_puls-auslagerung-15.md)
> (45 Zeilen). Nichts gekürzt — die Schutz-Klausel oben verlangt auslagern
> statt kürzen, und die Git-Historie trägt es ohnehin.

## Eine Sitzung vom 2026-09-16 (Einstellungs-Bildschirm) — ausgelagert am 2026-09-18

> Dieser Eintrag stand bis zum 2026-09-18 hier in voller Länge (74 Zeilen).
> Die Datei stand bei 3.033 von 3.000; **ausgelagert, nicht gekürzt** — der
> Wortlaut steht vollständig in [`sessions/archiv/2026-09-16_puls-eintrag-einstellungen-sprache.md`](sessions/archiv/2026-09-16_puls-eintrag-einstellungen-sprache.md).

| Sitzung | Wortlaut |
|---|---|
| 2026-09-16 — 🌐 Der Einstellungs-Bildschirm sprach stellenweise nur Deutsch | [→ Archiv](sessions/archiv/2026-09-16_puls-eintrag-einstellungen-sprache.md) |

---


## Zwei Sitzungen vom 2026-09-16 (Herkunft + Briefkasten) — ausgelagert am 2026-09-18

> Diese zwei Einträge standen bis zum 2026-09-18 hier in voller Länge (188 Zeilen).
> Die Datei stand bei 3.117 von 3.000; **ausgelagert, nicht gekürzt** — der Wortlaut
> steht vollständig in [`sessions/archiv/2026-09-16_puls-eintraege-zwei-sitzungen.md`](sessions/archiv/2026-09-16_puls-eintraege-zwei-sitzungen.md).

| Sitzung | Wortlaut |
|---|---|
| 2026-09-16 — 🧬 Die Spur bleibt am Rezept, und die Kennung überlebt das Umbenennen | [→ Archiv](sessions/archiv/2026-09-16_puls-eintraege-zwei-sitzungen.md) |
| 2026-09-16 — 📬 Vierzig Stände ungelesen, und keine einzige offene Bitte darin | [→ Archiv](sessions/archiv/2026-09-16_puls-eintraege-zwei-sitzungen.md) |

---


## Eine Sitzung vom 2026-09-16 (Wächter ohne Zutun) — ausgelagert am 2026-09-17

**Der Wächter, der den Fund von heute ohne Zutun gemeldet hätte.** Volltext:
[`docs/sessions/archiv/2026-09-17_puls-auslagerung-waechter-ohne-zutun.md`](sessions/archiv/2026-09-17_puls-auslagerung-waechter-ohne-zutun.md).

---


## Eine Sitzung vom 2026-09-16 (Zwanzig von zwanzig) — ausgelagert am 2026-09-17

**Modul 15 in allen zwanzig Trägern**, und Klaus' eigentliche Frage davor: *„warum
machen wir eine Sitzung nach der anderen, ohne dass ein Ergebnis zu sehen ist?"* —
beantwortet, denn es gab für ihn buchstäblich nichts zu sehen: die Übersetzung
zeigt sich nur auf einer Seite mit `lang="en"`. Dazu die vier Wortkarten, die
beinahe verschwunden wären. Volltext:
[`docs/sessions/archiv/2026-09-16_puls-eintrag-zwanzig-von-zwanzig.md`](sessions/archiv/2026-09-16_puls-eintrag-zwanzig-von-zwanzig.md).

---

## Eine Sitzung vom 2026-09-16 (Rollout mit Filter) — ausgelagert am 2026-09-16

**Modul 15 in acht von zwanzig Trägern**, gefiltert nach Generation — die übrigen
zwölf hingen weiter zurück und brauchten einen eigenen Gang. Daraus kam der
Verteiler-Schalter `--nur-generation`, und der Lauf meldete veraltete
Arbeitsbäume, statt sie still zu überschreiben. Volltext:
[`docs/sessions/archiv/2026-09-16_puls-eintrag-rollout-acht.md`](sessions/archiv/2026-09-16_puls-eintrag-rollout-acht.md).

---

## Eine Sitzung vom 2026-09-16 (Zweisprachigkeit) — ausgelagert am 2026-09-16

**Privat-Brain, Mycel-Fenster zweisprachig** (98 Einträge, schlüssellos — der deutsche
Satz IST der Schlüssel). Der Fund, auf den es ankam: das Panel wird beim **Laden**
gebaut, nicht beim Öffnen — mit `<html lang="en">` danach stand es vollständig auf
Deutsch, obwohl Tabelle und `T()` tadellos waren. Ein Wächter auf die Tabelle hätte das
nie gesehen; gefunden hat es die Browser-Hälfte der Probe. Volltext:
[`docs/sessions/archiv/2026-09-16_puls-eintrag-zweisprachig.md`](sessions/archiv/2026-09-16_puls-eintrag-zweisprachig.md).

---

## Eine Sitzung vom 2026-09-16 (Spore-Befunde) — ausgelagert am 2026-09-16

> Dieser Eintrag stand bis heute hier in voller Länge (119 Zeilen). Die Datei stand bei
> 2.964 von 3.000; **ausgelagert, nicht gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-16_puls-eintrag-zaehler.md`](sessions/archiv/2026-09-16_puls-eintrag-zaehler.md).

| Sitzung | Wortlaut |
|---|---|
| 2026-09-16 (Bau) — 🔢 Der Zähler zählte nicht, und der Satz war halb wahr | [→ Archiv](sessions/archiv/2026-09-16_puls-eintrag-zaehler.md) |

---

---

## Zwei Sitzungen vom 2026-09-16 — ausgelagert am 2026-09-16

Die **eine Kennung, eine Spore** (das Siegel schrieb `embeddingVersion` nicht,
und die Zahl, die kein Vertrag war) und die **Ordner-Zählung samt zu engem
Bump** (ein Worker, der gleich-ursprüngliche GETs cache-first beantwortet,
legt die Datei selbst ab — gemessen an drei Repos). Beide vollständig und
wortgleich in
[`sessions/archiv/2026-09-16_puls-auslagerung-16-teil1.md`](sessions/archiv/2026-09-16_puls-auslagerung-16-teil1.md).

## Drei Sitzungen vom 2026-09-15 — ausgelagert am 2026-09-16

Der **Siegel-Weg, der den Inhalts-Vektor zerstörte** (`generateOwnSpore` ohne
`contentSamples` — die Beschreibung gewann still über die Rezepte), der
**vierte Identitäts-Wechsel eines Knotens** und das **fehlende Komma, das vier
Apps abgeschaltet hat** (`[…]` unter `[…]` ist kein Syntaxfehler, sondern ein
Zugriff). Alle drei vollständig und wortgleich in
[`sessions/archiv/2026-09-16_puls-auslagerung-15-teil2.md`](sessions/archiv/2026-09-16_puls-auslagerung-15-teil2.md).

## Eine Sitzung vom 2026-09-15 (Nachtrag 2) — ausgelagert am 2026-09-16

**Derselbe Komma-Fehler im Service-Worker.** Vollständig und wortgleich in
[`sessions/archiv/2026-09-16_puls-auslagerung-15.md`](sessions/archiv/2026-09-16_puls-auslagerung-15.md).

## Zwei Sitzungen vom 2026-09-15 — ausgelagert am 2026-09-16

Die **Zeiterfassung, die in beide Fehlerrichtungen läuft** (Pausen zählen voll
→ zu viel; alles nach dem letzten Commit fehlt → zu wenig) und **Muster
Werbetechnik über dem Handshake-Boden**. Beide vollständig und wortgleich in
[`sessions/archiv/2026-09-16_puls-auslagerung-15.md`](sessions/archiv/2026-09-16_puls-auslagerung-15.md).

## Drei Sitzungen vom 2026-09-14 (A18) — ausgelagert am 2026-09-16

Die Herauslösung des Andock-Wizards (`16b_andock_wizard.js`, ein Wizard statt
zwölf), die Sabotage, die in einen Commit ging, und der tote Anker, der als
blinder Wächter gelesen wurde. Vollständig und wortgleich in
[`sessions/archiv/2026-09_puls-auslagerung-14.md`](sessions/archiv/2026-09_puls-auslagerung-14.md).

## Eine Sitzung vom 2026-09-14 (Nacht, Rollout-Automat) — ausgelagert am 2026-09-16

Der Bau von `tools/kanon-verteilen.mjs` und der Befund „44 Kanon-Dateien im
Netz hängen zurück". Vollständig und wortgleich in
[`sessions/archiv/2026-09_puls-auslagerung-13.md`](sessions/archiv/2026-09_puls-auslagerung-13.md).

## Eine Sitzung vom 2026-09-14 (Nacht, Lampen) — ausgelagert am 2026-09-15

> **↓ Ausgelagert.** Der Eintrag „DIE LAMPEN DER ZWEI MARKTPLÄTZE SPRECHEN MIT"
> steht **wortwörtlich** in
> [`sessions/archiv/2026-09-15_puls-auslagerung-4.md`](sessions/archiv/2026-09-15_puls-auslagerung-4.md).
> Die Datei stand bei 3.033 von 3.000 Zeilen; **ausgelagert, nicht gekürzt.**
---

## Eine Sitzung vom 2026-09-14 (Nacht, Wappen) — ausgelagert am 2026-09-15

> **↓ Ausgelagert.** Der Eintrag „DAS WAPPEN SPRICHT MIT — 20 TRÄGER, NICHT 19"
> steht **wortwörtlich** in
> [`sessions/archiv/2026-09-15_puls-auslagerung-3.md`](sessions/archiv/2026-09-15_puls-auslagerung-3.md).
> Die Datei stand bei 3.017 von 3.000 Zeilen; **ausgelagert, nicht gekürzt.**
---

## Eine Sitzung vom 2026-09-14 (Sichttest-Nachlese) — ausgelagert am 2026-09-15

> **↓ Ausgelagert.** Der Eintrag „DIE LAMPEN, DIE KLAUS SIEHT, SIND NICHT DIE
> LAMPEN IM DEPOT" steht **wortwörtlich** in
> [`sessions/archiv/2026-09-15_puls-auslagerung-2.md`](sessions/archiv/2026-09-15_puls-auslagerung-2.md).
> Die Datei lief auf 3.000 Zeilen zu (2.983); **ausgelagert, nicht gekürzt.**

## Eine Sitzung vom 2026-09-14 (spät) — ausgelagert am 2026-09-15

> **↓ Ausgelagert.** Der Eintrag „SIEGEL UND LAMPEN SPRECHEN ENGLISCH — 19
> APPS" steht **wortwörtlich** in
> [`sessions/archiv/2026-09-15_puls-auslagerung.md`](sessions/archiv/2026-09-15_puls-auslagerung.md).
> Die Datei stand bei 3.013 von 3.000 Zeilen; **ausgelagert, nicht gekürzt.**
## Eine Sitzung vom 2026-09-14 (Sichttest) — ausgelagert am 2026-09-14 (A18, Abschluss)

> **↓ Ausgelagert.** Der Eintrag „DAS FENSTER WAR DEUTSCH — UND DER CODE WAR
> RICHTIG" steht **wortwörtlich** in
> [`sessions/archiv/2026-09-14_puls-auslagerung-5.md`](sessions/archiv/2026-09-14_puls-auslagerung-5.md).
> Die Datei stand bei 3.024 von 3.000 Zeilen; **ausgelagert, nicht gekürzt.**

## Eine Sitzung vom 2026-09-14 (Rollout) — ausgelagert am 2026-09-14 (A18)

> **↓ Ausgelagert.** Der Eintrag „MODUL 23 UI IN 18 APPS — UND ZWEI LÜCKEN IN
> DER GESCHENKBOX" steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-09_puls-auslagerung-12.md`](sessions/archiv/2026-09_puls-auslagerung-12.md)
> (128 Zeilen). Nichts gekürzt — auslagern statt kürzen.

## Eine Sitzung vom 2026-09-14 (Nachtrag) — ausgelagert am 2026-09-14 (Nacht)

> **↓ Ausgelagert.** Der Eintrag „DER SPRACH-WÄCHTER WAR BLIND FÜR 52 TEXTE"
> steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-09_puls-auslagerung-11.md`](sessions/archiv/2026-09_puls-auslagerung-11.md)
> (61 Zeilen). Nichts gekürzt — auslagern statt kürzen.

## Eine Sitzung vom 2026-09-14 (Abend) — ausgelagert am 2026-09-14 (Nacht)

> **↓ Ausgelagert.** Der Eintrag „MODUL 23 UI SPRICHT ENGLISCH — 195 TEXTE"
> steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-09_puls-auslagerung-10.md`](sessions/archiv/2026-09_puls-auslagerung-10.md)
> (65 Zeilen). Nichts gekürzt — die Schutz-Klausel oben verlangt auslagern
> statt kürzen, und die Git-Historie trägt es ohnehin.

## Eine Sitzung vom 2026-09-14 (früh) — ausgelagert am 2026-09-14 (Nacht)

> **↓ Ausgelagert.** Der Eintrag „SECHS KNOTEN NEU SIGNIERT — ALLE ÜBER 0,80"
> steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-09_puls-auslagerung-9.md`](sessions/archiv/2026-09_puls-auslagerung-9.md)
> (98 Zeilen). Nichts gekürzt — die Schutz-Klausel oben verlangt auslagern
> statt kürzen, und die Git-Historie trägt es ohnehin.

## Eine Sitzung vom 2026-09-11 — ausgelagert am 2026-09-14

> **↓ Ausgelagert am 2026-09-14 (spät).** Der Eintrag „DIE FRIST, DER SPRUNG
> UND DIE FÜNF UNTER 0,80" steht **wortwörtlich** in
> [`docs/sessions/archiv/2026-09_puls-auslagerung-8.md`](sessions/archiv/2026-09_puls-auslagerung-8.md)
> (160 Zeilen). Nichts gekürzt — die Schutz-Klausel oben verlangt auslagern
> statt kürzen, und die Git-Historie trägt es ohnehin.

## Zwei Sitzungen vom 2026-09-10/11 — ausgelagert am 2026-09-14

„KEIN LINK FÜHRT MEHR NIRGENDWOHIN“ (2026-09-11) und „DOPPELTE EINSTIEGE WEG,
EINGEBETTETE KARTE NACHGEZOGEN“ (2026-09-10, Nacht) stehen in voller Länge in
[`sessions/archiv/2026-09-14_puls-auslagerung-4.md`](sessions/archiv/2026-09-14_puls-auslagerung-4.md).
Nichts gekürzt — nur umgezogen, damit die 3000-Zeilen-Grenze hält.

## Eine Sitzung vom 2026-09-10 (Abend) — ausgelagert am 2026-09-14

> ✅ DIE ZWEITE EIGENE TÜR IST IN DER LISTE stand bis heute hier in voller Länge
> (46 Zeilen). **Ausgelagert, nicht gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-3.md`](sessions/archiv/2026-09-14_puls-auslagerung-3.md).

## Noch eine Sitzung vom 2026-09-10 — ausgelagert am 2026-09-14

> ✅ DIE MYCEL-KARTE SPIELT DEN ECHTEN LAUF NACH stand bis heute hier in voller
> Länge (53 Zeilen). **Ausgelagert, nicht gekürzt** — der Wortlaut steht
> vollständig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-3.md`](sessions/archiv/2026-09-14_puls-auslagerung-3.md).

## Zwei weitere Sitzungen vom 2026-09-10 — ausgelagert am 2026-09-14

> ✅ MIXARIUM NACHGEZOGEN — 0.826040 → 0.883142 und ⚠ MIXARIUMS ZAHL KOMMT AUS
> DEN DRINKS standen bis heute hier in voller Länge (zusammen 64 Zeilen). Der
> Sichttest-Nachtrag von heute hat die Datei über die Grenze geschoben;
> **ausgelagert, nicht gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-3.md`](sessions/archiv/2026-09-14_puls-auslagerung-3.md).

## Eine weitere Sitzung vom 2026-09-10 — ausgelagert am 2026-09-14

> ✅ DAS REGISTER MISST JETZT GEGEN DEN RAUM stand bis heute hier in voller Länge
> (45 Zeilen). **Ausgelagert, nicht gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-3.md`](sessions/archiv/2026-09-14_puls-auslagerung-3.md).

## Zwei Sitzungen vom 2026-09-10 — ausgelagert am 2026-09-14

> ✅ DRITTER MITSCHNITT — das Netz ist vollständig gemessen (57 Zeilen) und
> ✅ ZWEITER MITSCHNITT — 18 KNOTEN LIVE GEMESSEN (70 Zeilen) standen bis heute
> hier in voller Länge. Die Datei stand vor dem Eintrag von heute bei **2.990 von
> 3.000**; **ausgelagert, nicht gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-3.md`](sessions/archiv/2026-09-14_puls-auslagerung-3.md).

## Noch eine Sitzung vom 2026-09-10 — ausgelagert am 2026-09-14

> 2026-09-10 (Haupt-Sitzung, Nachtrag) · SBKIM WIRD WIEDER ÜBERALL GLEICH AUFGELÖST
> stand bis heute hier in voller Laenge (52 Zeilen). **Ausgelagert, nicht
> gekuerzt** — der Wortlaut steht vollstaendig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-2.md`](sessions/archiv/2026-09-14_puls-auslagerung-2.md).
## Eine weitere Sitzung vom 2026-09-10 — ausgelagert am 2026-09-14

> 2026-09-10 (Haupt-Sitzung, Abschluss) · ✅ SAGE NEU SIGNIERT — VIER KNOTEN SIND ZURÜCK
> stand bis heute hier in voller Laenge (38 Zeilen). **Ausgelagert, nicht
> gekuerzt** — der Wortlaut steht vollstaendig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-2.md`](sessions/archiv/2026-09-14_puls-auslagerung-2.md).
## Eine Sitzung vom 2026-09-10 — ausgelagert am 2026-09-14

> Dieser Eintrag (🔴 neun von 21 Knoten unter dem Handshake-Boden) stand bis
> heute hier in voller Laenge (44 Zeilen). Die Datei stand vor dem Eintrag von
> heute bei **2.976 von 3.000**; **ausgelagert, nicht gekuerzt** — der Wortlaut
> steht vollstaendig in
> [`sessions/archiv/2026-09-14_puls-auslagerung-2.md`](sessions/archiv/2026-09-14_puls-auslagerung-2.md).
## Eine Sitzung vom 2026-09-10 — ausgelagert am 2026-09-14

> Dieser Eintrag stand bis heute hier in voller Länge (90 Zeilen). Die Datei
> stand nach dem Eintrag von heute bei **3.051 von 3.000**; **ausgelagert, nicht
> gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-14_puls-auslagerung.md`](sessions/archiv/2026-09-14_puls-auslagerung.md).

| Sitzung | Wortlaut | Übergabeprotokoll |
|---|---|---|
| 2026-09-10 (Haupt-Sitzung, Abend) — ✅ Die zweite eigene Tür ist in der Liste | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung) — ✅ Die Mycel-Karte spielt den echten Lauf nach | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung) — ✅ Mixarium nachgezogen, 0.826040 → 0.883142 | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung, Nachtrag) — ⚠ Mixariums Zahl kommt aus den Drinks | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung) — ✅ Das Register misst jetzt gegen den Raum | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung) — ✅ Dritter Mitschnitt, das Netz ist vollständig gemessen | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung) — ✅ Zweiter Mitschnitt, 18 Knoten live gemessen | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-3.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung, später) — 🔴 Neun von 21 Knoten unter dem Handshake-Boden | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-2.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung, Abschluss) — ✅ Sage neu signiert, vier Knoten sind zurück | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-2.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung, Nachtrag) — SBKIM wird wieder überall gleich aufgelöst | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung-2.md) | kein eigenes Protokoll |
| 2026-09-10 (Haupt-Sitzung) — ✅ KIM HUB COMPANY IST NEU SIGNIERT, 0.910528 | [→ Archiv](sessions/archiv/2026-09-14_puls-auslagerung.md) | [→ Protokoll](sessions/archiv/2026-09-10_khc-neu-signiert.md) |


---


## Eine Sitzung vom 2026-09-09 — ausgelagert am 2026-09-11

> Dieser Eintrag stand bis heute hier in voller Länge (57 Zeilen). Die Datei
> stand nach dem Eintrag von heute bei **2.991 von 3.000**; **ausgelagert, nicht
> gekürzt** — der Wortlaut steht vollständig in
> [`sessions/archiv/2026-09-11_puls-auslagerung-2.md`](sessions/archiv/2026-09-11_puls-auslagerung-2.md).

| Sitzung | Wortlaut | Übergabeprotokoll |
|---|---|---|
| 2026-09-09 (Haupt-Sitzung, spät) — ✅ Zwei Knoten auf einer Adresse haben jetzt zwei Kennungen | [→ Archiv](sessions/archiv/2026-09-11_puls-auslagerung-2.md) | [→ Protokoll](sessions/archiv/2026-09-09_zwei-knoten-sporen-abschluss.md) |


---
