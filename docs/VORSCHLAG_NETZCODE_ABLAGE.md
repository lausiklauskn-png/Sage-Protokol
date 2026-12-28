# Vorschlag: Netz-Code in Modul 23 nicht mehr im Klartext (2026-12-23)

**Befund (aus dem Code gelesen).** `saveNetwork` legt die Netz-Einstellung samt Code unverschlüsselt in
`localStorage` ab (`sbkim_netz_<dbSuffix>`). Alle Apps unter derselben Adresse können den Schlüssel lesen.
Mit dem Code lassen sich Karten, Fragen und Antworten dieses Netzes lesen und selbst senden.

| Weg | Was er leistet | Was er nicht leistet | Bedienung |
|---|---|---|---|
| A. App-Tresor (`configure({ netzAblage: { lesen, schreiben, entfernen } })`) | Der Code liegt verschlüsselt im Tresor der App, bei gesperrter Ablage ist er nicht lesbar | hilft nur Apps mit Tresor | Verbinden erst nach dem Entsperren |
| B. Schlüssel in IndexedDB, nicht exportierbar | der Code steht nicht mehr lesbar da | jedes Skript derselben Adresse kann ihn weiter entschlüsseln | unverändert |
| C. Kennwort beim Verbinden | verschlüsselt ohne Tresor | Kennwort bei jedem Start, kein selbsttätiges Verbinden | ein Schritt mehr |

**Empfehlung: A**, ohne Angabe bleibt es wie heute, und das Mycel-Fenster sagt dann dazu, dass der Code
unverschlüsselt auf dem Gerät liegt. B allein würde Schutz vortäuschen. Gebaut am 2026-12-23
(Betreiber-Entscheid für A, laut HS5): `netzAblage`, `openNetworkStore`, `closeNetworkStore`; Schnittstelle in
INTERFACES. Die App ruft beim Entsperren `openNetworkStore()` und beim Sperren `closeNetworkStore()`.
Grenzen: ein schon gefülltes Code-Feld im Mycel-Fenster bleibt bis zum Neuladen stehen; das Fenster verbindet
nach einem späten Entsperren nicht von selbst.

## Sperre beim Antworten (gebaut)

`configure({ canAnswer: fn })`: die App sagt, ob sie gerade antworten darf. Nur ein ausdrückliches `true`
zählt; geprüft beim Einschalten, vor der Suche und vor dem Senden. Ohne Angabe wie bisher, die App muss
sie also setzen (z. B. „Ablage entsperrt“).
