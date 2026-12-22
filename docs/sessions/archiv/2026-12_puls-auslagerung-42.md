# PULS-Auslagerung 2026-12-22 — zwei ältere Einträge

**Ausgelagert am 2026-12-22** wegen der 3000-Zeilen-Grenze. Wortwörtlich.

---

## 2026-10-16 · S5b geplant: Bürgen für fremde Apps in den Märkten (Hauptsitzung)

- **Getan:** Klaus' Entscheide zu Bürgschaften in PWA Toolpoint und family-projekt.de als
  Planpunkt S5b in `docs/PLAN_MYCEL_SCHICHTEN.md` eingetragen. Kein Code.
- **Entschieden:** Bürge haftet nur für die eine App (ersetzt „verliert alle", Tafel-Evolution
  benannt) · Ablauf höchstens 180 Tage · Hinweis 30 Tage vorher · Widerruf nur mit Grund ·
  Leser speichert Widerrufe · Widerruf reist nicht mit der Sperrliste (zurückgestellt).
- **Dazu (Sage #1132–#1134):** Netz-Verwaltung als eigener Bereich im Studio (vier Listen mit
  Suche, an drei Orten, Rechte nach Identität der Seite) · Firmennetz mitbedacht (Sperre und
  Bürgschaft regeln Antworten, nicht das Lesen am Relais; „antworte nur Verbürgten") · Name
  „Studio", Zugang über langen Druck auf das ©.
- **Offen:** Bau als Schritt 5b im Sammel-Brief, zuerst INTERFACES. Übergabe:
  `docs/sessions/archiv/2026-10-16_s5b-plan.md`.

## 2026-10-16 · S4 Sperrliste gebaut und in 29 Träger ausgerollt (Hauptsitzung)
- **Startprüfung:** kein offener PR in Sage; erster offener Schritt: 5 (S4, Klaus' Entscheid fehlte). **Zwei Sitzungen am selben Brief, 53 s nacheinander gestartet** („Sage-Protokol 1/2 Abarbeitung“); die zweite fand die erste nur über die Sitzungsliste, nicht über PRs/Zweige (nichts gepusht), und brach ohne Bau ab (Kimhub #394). Diese Sitzung bestätigte sich danach über `list_sessions` als einzige laufende. Schritt 0 im Brief nennt jetzt die Sitzungsliste.
- **Entscheid (Klaus 2026-10-16):** öffentlich und signiert; liegt in Sage, Sage-Protokol unterschreibt (auf Nachfrage bestätigt: dieselbe Kennung wie beim Bürgen, die Offenheit des Repos ändert nichts). Tafel-Widerspruch zu Karte 12 aufgelöst, Karte 12 benannt.
- **Gebaut (Sage #1129):** INTERFACES § Modul 23 S4 zuerst. Zettel `sbkim-blocklist` (admin, ts, ≤ 256 ids, spore, sig), gültig nur vom Netzadmin des Lesers; reist auf den Karten mit (kein Abruf), Speicher `sbkim_sperre_<suffix>` beim Lesen neu geprüft. Gesperrte Karten fallen aus `discover()` (`gesperrt`), ihre Fragen werden nicht beantwortet, Antworten verworfen (auch `fetchAnswers`), für S5 „aufgefallen“. 23-UI: Kasten „⛔ Sperrliste“, Knopf „⛔ Sperren“ nur beim Netzadmin. Siegel-Aspekt S4 DE/EN.
- **Gemessen:** `smoke_s4_sperrliste` 33 grün (Oberfläche im Chromium DE/EN, 360 px), Gegenprobe 15/15, jede erste rote Zeile mit dem Namen der Zusicherung; F7 war zuerst blind (prüfte nur das Wort „Netzadmin“, das auch in einer anderen Meldung steht), vor dem Lauf geschärft. S5-Gegenprobe: 2 tote Anker aus dem eigenen Bau (wortgleiche Prüfzeilen), nachgezogen → 31/31. `smoke_netz_eigen` (neues Feld) 69 grün, Gegenprobe 14/14. `run_alle` 126 grün · 1 rot (eben diese, behoben) · 1 nicht lauffähig (`vorrat_wirkung`, mycel-karte nicht geklont); Baum vor/nach gleich.
- **Eigene Fehler, benannt:** `git stash` während eines laufenden Probenlaufs (Lauf verworfen, neu gefahren); `pkill -f` traf die eigene Shell (Falle aus Kimhubs Verfassung); ein Python-Ersatz in Karte 12 griff nicht und ging ohne Abbruch durch (zweiter Commit).
- **Rollout:** `kanon-verteilen --nur 16_siegel,23_rendezvous --schreiben`, 84 Dateien in 29 Trägern, keine Handarbeit. BookLedgerPro fehlte zuerst wieder (`origin/HEAD` auf altem Zweig, § 17). Proben je Repo grün; PWA-Toolpoint `smoke_detail` 1 rot und auf `main` gleich (Layout „Kopf 100 px, Überschrift bei 95“); Sende-Pruefer unter paralleler Last 1 rot, allein 682 grün.
- **PRs:** Alis-Moderaum #78 · Auslieferung-Pruefer #59 · BookLedgerPro #340 · Company-Brain #30 · Jasons-Tresor #192 · Kim-Bell #78 · Kim-sync #25 · Kimboard #158 · Kimseek #98 · Kuechenzettel #14 · Mein-In-and-Out-Book #14 · Mein-Mixarium #255 · Mein-Rezeptbuch #444 · Mein-Tresor #140 · Mein-WorkFloh #273 · Mein-Workfloh-Page #41 · Muttis-Rezeptbuch #249 · PWA-Toolpoint #173 · Perfect-Skin-Beauty #78 · Perfect-Skin-Fashion #50 · Privat-Brain #111 · SB-KIMTool-Point #192 · Sende-Pruefer #86 · Tomys-Hub #252 · Workflow-Calculate #27 · Workflow-Needs #24 · Workflow-PDF #122 · family-project #365 · kim-hub-company #82. Auf `main` 29/29 mit `RDV_BLOCK_KIND`, 28 mit Siegel-Aspekt S4 (Company-Brain ohne Siegel); Verteiler danach „84 schon gleich · 0 hängen zurück“. Zweige danach gehoben (per `ls-remote` = `main`).
- **Nicht gemessen:** Tablet; eine echte, von Sage-Protokol unterschriebene Liste (das kann nur Klaus am Gerät, im Sage-Mycel-Fenster: an der Karte „⛔ Sperren“); `sbkim/sperrliste.json` gibt es deshalb noch nicht. Nach dem Merge am Gerät ⟳ / Hard-Reload. SIGNAL `seq` 95.
- **Offen:** Sammel-Brief Schritt 6 (Paper S: Gegenlesen, nennt S3/S4/S5 noch „geplant“); Pflege-Liste § 22–24; Privat-Brains Mycel-Fenster ohne Sperrlisten-Kasten (wie § 19).
