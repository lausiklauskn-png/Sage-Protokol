# Bauregel: Netz und Inhalte (2026-12-28)

Für alle Apps, die am SBKIM-Netz teilnehmen.

1. **Keine Verbindung beim Öffnen.** Erst nach eigenem Einschalten.
2. **Öffentlich nur die Beschreibung der App**, nie persönliche oder nicht veröffentlichte Inhalte.
3. **Antworten aus persönlichen oder nicht veröffentlichten Inhalten gibt NUR Modul 23, und nur im eigenen
   Netz** (`configure({ canAnswer })` in Modul 23).
   ⚠ **Modul 05 verschickt unverschlüsselt mit öffentlicher Marke, auch wenn Modul 23 im eigenen Netz ist.**
   Seine Erlaubnis (`SbkimAnastomose.configure({ canAnswer })`) gibt es nur für öffentliche Inhalte (Ausnahme
   unten); ohne Angabe schweigt es.
4. **Vektoren aus persönlichen oder nicht veröffentlichten Inhalten verlassen das Gerät nie.**
5. **Datenschutztexte sagen genau das.**
6. **`sampleContent` (Modul 16b) nur mit öffentlichen Inhalten.** Daraus rechnet das Modul den Vektor der App,
   der öffentlich wird.

## Ausnahme: öffentliche Inhalte

Was der Nutzer ausdrücklich veröffentlicht hat oder was ohnehin öffentlich ist (z. B. die Sage-Dokumentation,
geteilte Rezepte), darf auch im öffentlichen Netz beantwortet werden und in den Vektor eingehen. Erlaubt wird es
je App ausdrücklich, und nur für genau diesen Bestand.

Persönliche Inhalte (Belege, Akten, Briefe, Mails, Notizen, Namen, Dateinamen) nie.
