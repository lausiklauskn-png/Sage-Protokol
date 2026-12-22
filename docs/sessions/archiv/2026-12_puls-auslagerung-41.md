# PULS-Auslagerung 2026-12-22 — zwei Einträge vom 2026-10-16

**Ausgelagert am 2026-12-22**, weil `docs/PULS.md` sonst über die 3000-Zeilen-Grenze gegangen wäre.
Die Einträge stehen hier **wortwörtlich**.

---

## 2026-10-16 · S3 Rechenaufwand gebaut und in 29 Träger ausgerollt (Hauptsitzung)
- **Startprüfung:** kein offener PR in Sage; erster offener Schritt im Sammel-Brief: 5 (S3). Parallel lief die Sitzung „Pflege-Liste § 18“ (#1126, anderes Thema); vor dem PR zusammengeführt, ihre § 22 behalten, meine Funde als § 23/§ 24.
- **Entscheid (Klaus 2026-10-16):** 12 Stufen, Karten + Fragen, „Vorrang bei Enge“. Meine erste Zeitangabe (0,2 s / 40 s für 200 Karten) kam aus `crypto.subtle` und war falsch; vor dem Bau richtiggestellt (reines JS ~0,03 s, Rechner-Code ~0,01 s je Zettel). Klaus fragte, ob mehr Aufwand besser wäre, und blieb bei 12.
- **Gebaut (Sage #1127):** INTERFACES § Modul 23 S3 zuerst. Feld `pow` in Karte und Frage (synchrones SHA-256 im Modul, Nonce ohne Zufall), Frage: erst Aufwand, dann Unterschrift. Voller Raum → Karte mit Aufwand verdrängt die zuletzt gekommene ohne; Fragen ohne Aufwand ≤ 4 von 6 je Minute (Setzung dieser Sitzung). `_meta` und `discover().verdraengt`. Siegel-Aspekt S3 DE/EN.
- **Gemessen:** `smoke_s3_aufwand` 19 grün (nachgerechnet mit Node-crypto), Gegenprobe 14/14. `smoke_netz_eigen` war rot (Nonce-Suche verbrauchte `Math.random`, die qid verschob sich) → Suche ab 0, neue Felder benannt, 68 grün, Gegenprobe 14/14. `gegenprobe_s1_fragen` Anker nachgezogen 7/7. `run_alle` 124 grün · 1 rot (§ 24) · 1 nicht lauffähig.
- **Rollout:** `kanon-verteilen --nur 16_siegel,23_rendezvous --schreiben`, 57 Dateien in 29 Trägern, keine Handarbeit; erster Rollout mit dem Verteiler aus #1126 (Manifest-`?v=` In-and-Out-Book, Proben-Pins, `cache-stand` Workflow-Calculate/-Needs mitgezogen). Proben je Repo grün; rot und auf `main` genauso: BookLedgerPro `smoke_a5_antwortpfad` (BLP_QUERY_SYNONYMS), family-project `smoke_stufe2_sporen` (8, § 20). Gemeinsamer Paket-Ordner `/home/user/_pakete` (playwright-core 1.56.1, pdf-lib, @pdf-lib/fontkit, fake-indexeddb). family-project: `main` bewegte sich (tägliche Aktualisierung 364cb50), vor dem PR hineingeführt.
- **PRs:** Alis-Moderaum #77 · Auslieferung-Pruefer #58 · BookLedgerPro #339 · Company-Brain #29 · Jasons-Tresor #191 · Kim-Bell #77 · Kim-sync #24 · Kimboard #157 · Kimseek #97 · Kuechenzettel #13 · Mein-In-and-Out-Book #13 · Mein-Mixarium #254 · Mein-Rezeptbuch #443 · Mein-Tresor #139 · Mein-WorkFloh #272 · Mein-Workfloh-Page #40 · Muttis-Rezeptbuch #248 · PWA-Toolpoint #172 · Perfect-Skin-Beauty #77 · Perfect-Skin-Fashion #49 · Privat-Brain #110 · SB-KIMTool-Point #191 · Sende-Pruefer #85 · Tomys-Hub #251 · Workflow-Calculate #26 · Workflow-Needs #23 · Workflow-PDF #121 · family-project #364 · kim-hub-company #81. Auf `main` 29/29 mit `RDV_POW_BITS = 12`, 28/28 mit Siegel-Aspekt S3; Verteiler danach „84 schon gleich · 0 hängen zurück“. Zweige danach gehoben.
- **Nicht gemessen:** Tablet (Zeit je Zettel, Bedienbarkeit während der Suche). Nach dem Merge am Gerät ⟳ / Hard-Reload. SIGNAL `seq` 94.
- **Offen:** S4 nach Klaus' Entscheid (Sperrliste öffentlich oder nicht); Pflege-Liste § 22–24; Paper S nennt S3 noch „geplant“ (nicht geändert).


## 2026-10-16 · Pflege-Liste § 18: Verteiler zieht Manifest und Proben-Pin mit (Hauptsitzung)
- **Startprüfung:** eine zweite Sitzung arbeitet an S3 (wartet auf Klaus' Antwort zur Stärke); die S5-Sitzung ist abgestürzt, ihre Arbeit liegt auf `main` (#1125, Kimhub #390/#391). Klaus: Punkt 4 der Übergabe übernehmen.
- **Gebaut:** `tools/kanon-verteilen.mjs` zieht beim Cache-Bump `?v=` auch in `manifest.json`/`*.webmanifest` mit und in `tests/`/`test/` die volle alte Cache-Kennung. Ausgenommen: kürzere/längere/fremde Kennungen, kurze Vorsilben, `tests/cache-stand.json`.
- **Gemessen:** `smoke_kanon_mitziehen` 16 grün (alter Verteiler: 4 ROT) · Gegenprobe 7/7 · `smoke_kanon_cachestand` 15 grün (hat die erste Fassung gefangen) · `gegenprobe_kanon_cachestand` 6/6 · `smoke_kanon_verteilen` 65/0. An Kopien von In-and-Out-Book und Kim-sync: alter Verteiler je 1 ROT in der App-Probe, neuer je 0 ROT. `run_alle` 122 grün · 2 rot · 2 nicht lauffähig — die zwei roten (`geraetename_netzweit`, `service_worker_parst`) fehlen die Nachbar-Klone in diesem Behälter.
- **Offen:** Pflege-Liste § 22 (toter Anker in `gegenprobe_kanon_verteilen.sh`, auf `main` schon tot). S3 (andere Sitzung), S4 (Klaus' Entscheid), Sichttest Bürgen.
- **Nicht gemessen:** an einem echten Rollout. Der nächste Rollout zeigt die Zeile `↳ Proben mitgezogen` oder nicht.
