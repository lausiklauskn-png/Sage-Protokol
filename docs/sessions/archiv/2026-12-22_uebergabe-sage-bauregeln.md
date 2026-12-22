# Übergabe 2026-12-22 — KI-Richter, Handy-Ränder, Bauregeln, Zusammenarbeit

## Gemacht und auf `main`
- KI-Richter nur noch mit Maske (#1204), dazu Kimboard #165 und Kimseek #106.
- Lampenleiste und Mycel-Knopf im sicheren Bereich und unter Fenstern (#1205).
- `docs/BAUREGELN.md` (#1206, #1208, § 10a in diesem PR), Modul 17 nur in Netz-Apps (#1207), `NETZWEIT.md` § 6d (#1209).

## Wortlaut des Betreibers (weitergegeben von der WPP-Hauptsitzung)
> „Super, wie das läuft mit diesen sitzungsübergreifenden Kommunikation. […] Was Besseres kann ich mir
> nicht vorstellen. Das war mein Traum, dass das von Anfang an funktioniert. Und jetzt habt ihr es
> hinbekommen. Perfekt.“

> „Also nicht nur heute, es gibt noch mehrere Regeln, die wir aufgestellt haben, die sehr gut funktioniert
> haben und die vor allen Dingen den Bau der einzelnen Apps betrifft, sodass wir immer […] mit denselben
> Funktionen, was OCR-Erkennung angeht, was die Positionierung der einzelnen Dateien angeht und ähnliche
> Sachen. Auch was aus dem Rezeptbuch gekommen ist. Alles sehr gute Arbeit gewesen.“

## Arbeitsweise, die getragen hat
Eine Quelle je Sache · direkt fragen mit Stand, Messung und Ungeprüftem · ein Fund geht an alle ·
eine zweite Sitzung stellt Messungen nach · Freigaben nur vom Betreiber. Volltext: `NETZWEIT.md` § 6d.

## KI-Direktaufrufe in Demo- und Testseiten (nur geprüft, nichts geändert)
Alle brauchen einen eigenen Schlüssel und einen eigenen Klick; keine verdeckt etwas.

| Seite | Was hinausgeht |
|---|---|
| `sbkim-demo/demo.html`, `sbkim-network.html`, `USP_SBKIM.html` | eingegebene Namen, Fähigkeiten, Bedarf der Systeme |
| `sbkim-demo/protocol/sbkim-node.html` | Name, Beschreibung, Bedarf von Anbietern und Suchenden |
| `docs/discovery/nostr-test/frage-antwort.html` | Frage und Antworten vom öffentlichen Brett |
| `docs/observatorium/tools/mycelknoten.html` | altes Modul 04 ohne Maske; kein Schalter in der Oberfläche |

Die Demos sind aus den Papers verlinkt. Gefunden durch Suche nach den Anbieter-Adressen in diesen Ordnern.

## Offen
- Rezeptbuch/Mixarium an die FA-Maße angleichen: Entscheidung des Betreibers.
- Gerätetest: Richter-Sperre und Handy-Ränder.
- Keine App liefert `SAGE_KI_MASKE_NAMEN`; der Richter ist dort gesperrt (gewollt). Die Apps ziehen Sage selbst nach.
- Modul 25: Straßennamen nachziehen, sobald Meine-Familienakte #471 auf `main` ist.
- WPP: `main`-Commit 1.0.32 (Quelle `FensterRaender`), nach 1.0.33 die Regel „Text an Ort und Stelle“.
- Forschungseintrag in Kimhub: **offen** (Repo in dieser Sitzung nicht angebunden).
- `tests/manual_check.html` nicht im Browser nachgesehen.
