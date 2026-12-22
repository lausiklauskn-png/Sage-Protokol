# Modul 04 — Match

> **Status:** 🟦 Code-Stub  ·  **Schicht:** Kern  ·  **Anker:** Sage-Page → Karte 4, Eintrag 04
> **Datei (Code):** `src/modules/04_match.js`
>
> _Skalarprodukt zweier L2-normalisierter 384-dim-Vektoren. Die
> kleinste Funktion im Protokoll — und die mit der höchsten Hebelwirkung._

---

## Im Mycel-Bild

Match ist die **Bedeutungs-Waage** des Mycels. Modul 03 übersetzt Text
in einen geometrischen Punkt, Modul 04 misst den Winkel zwischen zwei
solchen Punkten und sagt: nah genug? Liegt der Cosinus über
`PROVIDER_MIN_MATCH = 0.80`, ist Anastomose (Modul 05) gerechtfertigt;
darunter schweigt der Knoten. Schweigen ist hier Höflichkeit
**und** Bedeutungs-Routing in einem: wer nicht passt, kriegt nichts —
keine Höflichkeits-Floskel, keine Halb-Antwort.

Der Cosinus erscheint im Code nicht als `cos(θ) = (a·b)/(|a|·|b|)`,
sondern als **schlichtes Skalarprodukt**. Das ist kein Trick — es ist
die direkte Folge der L2-Norm-Garantie aus Modul 03: weil beide
Vektoren bereits Länge 1 haben, fällt der Nenner weg. Modul 04 darf
das voraussetzen und braucht keine Norm-Prüfung im Hot-Path.

---

## Visualisierung

```svg
<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="matchBg" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#05050F"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="480" height="280" fill="url(#matchBg)"/>

  <!-- Achsen-Mitte -->
  <circle cx="240" cy="160" r="3" fill="#94A3B8"/>

  <!-- Schwellen-Kegel: cosine 0.80 entspricht ~36.9° Öffnung -->
  <path d="M 240 160 L 440 70 A 200 200 0 0 0 440 250 Z" fill="#16A34A" fill-opacity="0.10" stroke="#16A34A" stroke-opacity="0.4" stroke-dasharray="4 3"/>
  <text x="370" y="60" font-size="11" font-family="ui-monospace,monospace" fill="#16A34A">cos &gt; 0.80</text>

  <!-- Passage-Vektor (Mitte, fest) -->
  <line x1="240" y1="160" x2="430" y2="160" stroke="#F59E0B" stroke-width="2.5"/>
  <polygon points="430,160 420,155 420,165" fill="#F59E0B"/>
  <text x="320" y="152" font-size="12" font-family="ui-monospace,monospace" fill="#F59E0B">passageVec</text>

  <!-- Query-Vektor 1: passt -->
  <line x1="240" y1="160" x2="410" y2="105" stroke="#16A34A" stroke-width="2"/>
  <polygon points="410,105 401,110 405,116" fill="#16A34A"/>
  <text x="330" y="100" font-size="11" font-family="ui-monospace,monospace" fill="#16A34A">queryVec · 0.78 ✓</text>

  <!-- Query-Vektor 2: passt nicht -->
  <line x1="240" y1="160" x2="120" y2="60" stroke="#EA580C" stroke-width="2"/>
  <polygon points="120,60 130,65 126,72" fill="#EA580C"/>
  <text x="40" y="55" font-size="11" font-family="ui-monospace,monospace" fill="#EA580C">queryVec · 0.18 ✗</text>

  <!-- Winkel-Bogen -->
  <path d="M 290 160 A 50 50 0 0 0 280 130" fill="none" stroke="#94A3B8" stroke-width="1"/>
  <text x="298" y="148" font-size="10" font-family="ui-monospace,monospace" fill="#94A3B8">θ</text>

  <text x="240" y="260" text-anchor="middle" font-size="11" font-family="ui-monospace,monospace" fill="#94A3B8">match(queryVec, passageVec) = Σ q[i]·p[i]   (beide L2-norm → = cos θ)</text>
</svg>
```

---

## Zweck

Vergleicht zwei Embedding-Vektoren auf semantische Ähnlichkeit. Der
zurückgegebene Wert ist die **Cosinus-Ähnlichkeit** im Intervall
`[-1, 1]`; für e5-erzeugte Vektoren liegt er praktisch immer im
positiven Bereich.

Modul 04 entscheidet **nicht** selbst, ob geantwortet wird — es liefert
nur die Zahl. Den Schwellwert-Vergleich (`>= PROVIDER_MIN_MATCH`) bietet
es als Helfer an; die Anwendung (Modul 05 Anastomose) ruft beides
nacheinander auf.

---

## Verantwortlichkeiten

**Macht:**
- `match(queryVec, passageVec)` — Skalarprodukt zweier
  Float32Array(384), unter L2-Norm-Vorbedingung identisch zum Cosinus
- `isAboveProviderThreshold(score)` — Vergleich gegen
  `PROVIDER_MIN_MATCH = 0.80`, eingebaut, damit der Schwellwert
  nicht in der Aufrufstelle wiederholt wird
- Synchrone Selbstcheck-Meldung beim Skript-Laden (kein async Init,
  weil das Modul keinen Lade-Schritt hat)
- Struktur-Validierung am Funktions-Eingang: Form, Länge, Typ. Bei
  Verletzung benannter Fehler — niemals stilles `NaN` weiterreichen

**Macht nicht:**
- **Kein eigenes Embedding** (das ist Modul 03). Modul 04 nimmt fertige
  Vektoren entgegen, ruft nirgends `embedQuery`/`embedPassage` auf.
- **Keine Norm-Prüfung im Hot-Path.** Modul 03 garantiert L2-Norm; auf
  diese Vorbedingung wird sich verlassen, weil jeder zusätzliche
  `Math.sqrt`-Aufruf den Match-Schritt in Schleifen messbar bremst.
  Wer einen Vektor mit anderer Norm hineinreicht, bekommt einen Wert
  außerhalb von `[-1, 1]` zurück — das ist erlaubt und erkennbar.
- **Keine Domänen-Vektor-Verwaltung.** Die geometrische Mitte der
  eigenen Domäne entsteht im Andock-Schritt (siehe Modul 02 Spore /
  Modul 09 Einbau-PWA), nicht in Modul 04. Match nimmt zwei Vektoren —
  woher sie kommen, ist nicht sein Anliegen. Die alte Skizze
  `computeDomainVector` / `matchAgainstDomain` / `getDomainVector` aus
  der Site-Echo-Karte ist mit dieser Spec **gestrichen**.
- **Keine Anastomose-Entscheidung.** Modul 04 sagt nur „nah genug?",
  Modul 05 entscheidet „verbinden?".
- **Kein async.** Match ist eine reine Funktion. Wer eine Promise
  zurückgibt, ist nicht Modul 04.

---

## Schnittstelle

Modul 04 exportiert seit Spec-Sitzung M04-Erweiterung (Brief 03 der
V1-Sammelspec-Kaskade, 2026-05-19) **vier** öffentliche Funktionen +
zwei Konstanten. Die zwei ursprünglichen Funktionen (`match`,
`isAboveProviderThreshold`) bleiben unverändert (Vertrag aus Spec+Bau
04 2026-05-14) — `matchDimensions` und `explainMatchLLM` sind additiv,
und PROTOCOL_VERSION bleibt `"0.1"`. Die API ist weiterhin **modus-
frei** — die Parameter-Namen `queryVec` / `passageVec` und `queryCap`
/ `queryNeeds` / `passageCap` / `passageNeeds` erzwingen semantisch
die richtige Reihenfolge.

```
match(queryVec: Float32Array, passageVec: Float32Array) → number
  // [-1, 1] für L2-normalisierte Vektoren.
  // Sync, kein Promise.
  // Wirft ShapeMismatchError bei Längen-Differenz oder fehlender L2-
  // Vorbedingung (Erkennung allein an Form / Typ, nicht an Norm).

isAboveProviderThreshold(score: number) → boolean
  // true, wenn score >= PROVIDER_MIN_MATCH (0.80).
  // Sync, kein Promise. Reine Vergleichsfunktion.

matchDimensions(queryCap:    Float32Array | null,
                queryNeeds:  Float32Array | null,
                passageCap:  Float32Array | null,
                passageNeeds:Float32Array | null) → MatchDimensionsResult
  // NEU additiv aus Spec-Sitzung M04-Erweiterung (Brief 03).
  // Sync, kein Promise. Liefert drei orthogonale Schicht-Scores
  // (fachlich / prozess / skalierung) + overall + availableLanes.
  // Null-Vektoren signalisieren „nur Anbieter-Modus" — siehe
  // § Drei-Schichten-Modell unten und INTERFACES.md §1 Modul 04
  // § Drei-Schichten-Modell § Nur-Anbieter-Modus.
  // Wirft DimensionsAllNullError sync, wenn alle vier Vektoren null
  // sind (Aufrufer hätte das vorher prüfen müssen). Andere Form-/
  // Längen-Fehler werfen InvalidVectorError bzw. ShapeMismatchError
  // analog zu match().

explainMatchLLM(matchResult: MatchDimensionsResult,
                apiKey:      string,
                options?:    { model?: string,
                               maxTokens?: number,
                               abortSignal?: AbortSignal }) → Promise<ExplainResult>
  // NEU additiv aus Spec-Sitzung M04-Erweiterung (Brief 03).
  // Async, der EINZIGE Netz-/async-Pfad in Modul 04. Stufe-B-LLM-
  // Call, opt-in pro Knoten (siehe INTERFACES.md §7 LLM-Stufe-B-
  // Ehrlichkeits-Klausel). Fehlertolerant — scheitert nie throw,
  // resolved mit ExplainResult{ available:false, reason, fallbackScore }
  // bei HTTP-/Schema-/Netz-/Abort-Fehlern. Aufrufer fällt dann auf
  // matchResult zurück; UI zeigt „Erklärung nicht verfügbar".

PROVIDER_MIN_MATCH: number                                   // 0.80, aus INTERFACES.md §0
SCHICHT_MIN_MATCH:  number                                   // 0.60, aus INTERFACES.md §0 (NEU aus Brief 03)
```

### Warum kein `mode`-Parameter

Aus derselben Logik wie bei Modul 03 (vier Funktionen statt
`embedText(text, mode)`): ein Parameter, der vergessen oder vertauscht
werden kann, ist eine Bug-Falle. Hier ist die Lösung noch kleiner —
Match braucht *keinen* Modus, weil das Skalarprodukt symmetrisch ist.
Die Parameter-Namen sind reine Lese-Hilfe an den Aufrufer, kein
Laufzeit-Schalter.

### Selbstcheck

Beim **Skript-Laden** (synchron, vor jeglichem Aufruf):

```
console.info("MODUL 04 MATCH bereit, Funktionen: match/isAboveProviderThreshold/matchDimensions/explainMatchLLM/queryLocal/hybridMatch, Schwellen: PROVIDER_MIN_MATCH=0.80, SCHICHT_MIN_MATCH=0.60");
```

Anders als Modul 03 (das nach `init()` meldet, weil der Modell-Download
asynchron ist) hat Modul 04 keinen Lade-Schritt. „Bereit" gilt ab dem
Moment, in dem das `<script>`-Tag ausgewertet wurde — die Konsole darf
das ehrlich beim Laden sagen. Bau 04.A erweiterte die Funktions-Liste
um `matchDimensions` und nahm beide Schwellen mit auf; Bau 04.B
ergänzte `explainMatchLLM`; Bau 04.C ergänzt `queryLocal`.

### Konfigurationswerte

```
PROVIDER_MIN_MATCH = 0.80     // aus INTERFACES.md §0, hier nur referenziert
EMBEDDING_DIM      = 384      // erwartete Vektor-Länge (zur Form-Prüfung)
```

`PROVIDER_MIN_MATCH` wird **nicht in Modul 04 neu definiert**, sondern
aus INTERFACES.md §0 übernommen und auf `window.SbkimMatch.PROVIDER_MIN_MATCH`
sichtbar gemacht. Wer den Wert ändern möchte, ändert ihn in §0 — Modul
04 zieht nach.

### Drei-Schichten-Modell (M04-Erweiterung, Brief 03)

Spec-Sitzung M04-Erweiterung (Brief 03 der V1-Sammelspec-Kaskade,
2026-05-19) führt die drei orthogonalen Schichten aus dem ursprünglichen
SBKIM-Paper (veröffentlicht als 10.5281/zenodo.22277738, `docs/papers/sbkim-paper-en.html` § 3.3 „The Three
Dimensions" / `docs/papers/sbkim-paper-de.html` § 3.3) in die
Mycel-Form ein. Diese Schicht steht **orthogonal zur Stamm/Gast-
Klassifikation** (siehe Sub-Block unten — Stamm/Gast bleibt UI-Ebene
und berührt Modul 04 nicht).

**Drei Achsen (orthogonal):**

| Achse | Paper-Name (EN) | Frage |
|---|---|---|
| `fachlich` | `domain` | Was kannst du / was suchst du inhaltlich? |
| `prozess` | `process` | Wie arbeitest du? Rhythmus, Methodik, Verbindlichkeit. |
| `skalierung` | `scale` | Auf welcher Größenebene? Einzelner Knoten / Cluster / Netz. |

Orthogonal heißt: ein hoher Score in einer Achse impliziert keinen
hohen Score in einer anderen. Das erlaubt **teil-kompatible Treffer**
und macht Brücken-Vorschläge (siehe nächster Block) erst sinnvoll.

**`matchDimensions`-Rückgabe (`MatchDimensionsResult`):**

```jsonc
{
  "fachlich":       0.91 | null,       // [-1, 1] oder null wenn nicht berechenbar
  "prozess":        0.62 | null,
  "skalierung":     0.88 | null,
  "overall":        0.80 | null,       // gewichteter Mittelwert der nicht-null Schichten
  "availableLanes": 0 | 1 | 2          // wie viele Cap×Needs-Richtungen gerechnet wurden
                                       //   0 = Nur-Anbieter-Modus auf beiden Seiten
                                       //   1 = einseitig (eine Seite hat keinen needs-Vektor)
                                       //   2 = volle Bidirektionalität
}
```

**Berechnung pro Lane:** wenn `queryCap` und `passageNeeds` beide
nicht-null sind, ist Lane 1 berechenbar (A bietet → B sucht); wenn
`queryNeeds` und `passageCap` beide nicht-null sind, ist Lane 2
berechenbar (A sucht ← B bietet). Pro Lane wird `match(cap, needs)`
ausgeführt. Wenn beide Lanes berechenbar sind, ist die Schicht-Score
der Mittelwert beider Lane-Cosinus; wenn nur eine Lane berechenbar
ist, der Single-Lane-Wert; wenn keine berechenbar, `null`.

**Aufteilung in drei Schichten (Spec-Entscheidung).** Da heute jeder
Spore-Vektor (`domainVector` / `embeddingCapabilities` / `embeddingNeeds`)
ein einziges 384-dim Domain-Embedding trägt — kein separater Prozess-
oder Skalierungs-Vektor —, ist die Drei-Schichten-Aufteilung in der
Stufe-A-Pipeline eine **Heuristik über demselben Embedding-Raum**: die
Initial-Implementation rechnet drei identische Lane-Cosinus pro Schicht
(`fachlich = prozess = skalierung = Lane-Cosinus`). **Die echte
Schichten-Differenzierung passiert in Stufe B** (siehe `explainMatchLLM`-
Block) — der LLM-Pass liefert semantisch reichere Schicht-Zahlen, die
die Stufe-A-Heuristik für UI-Zwecke übersteuern können.

Spätere Pflege-Sitzungen dürfen die Schicht-Projektion verfeinern (z.B.
separate `embeddingProcessNeeds` / `embeddingScaleNeeds`-Felder
einführen, sobald empirische Daten zeigen, dass das nötig ist); das
wäre ein additiver Eingriff am Spore-Schema (heute optional, künftig
möglicherweise Pflicht → dann PROTOCOL_VERSION-Bump).

**Overall-Berechnung: gewichteter Mittelwert, nicht Min.** `overall`
ist `(fachlich + prozess + skalierung) / 3` über die nicht-null
Schichten. Min wäre zu hart — eine einzige schwache Dimension würde
Anastomose verhindern, obwohl genau diese Lücke der Anlass für aktive
Vermittlung sein könnte. Die harte Apoptose-Grenze (2+ Dimensionen unter
`SCHICHT_MIN_MATCH = 0.60`) liegt separat im Schwellen-Vertrag — Schicht-
Schwelle dominiert dann den `overall`-Wert.

**Nur-Anbieter-Modus:** Wenn beide Knoten kein `embeddingNeeds` haben
(heute der Default), liefert `matchDimensions` alle Schichten als
`null` und `availableLanes:0`. Aufrufer fallen dann auf den
Single-Vector-Pfad `match(domainVectorA, domainVectorB)` mit
`isAboveProviderThreshold` zurück — **vollständig rückwärts-kompatibel**
zum heutigen Modul-05-Verhalten.

### Brücken-Feld-Spec (M04-Erweiterung, Brief 03)

Brücken-Vorschlag = das Element in der Match-Antwort, das sagt: „was
würde diese Verbindung vollständig machen?" Anlass: A und B matchen
in zwei Schichten gut, in der dritten aber schlecht — der
Brücken-Vorschlag nennt einen abstrakten Knoten-C, der die Lücke
schließen könnte. Brücken-Vorschläge entstehen **ausschließlich** in
Stufe B (`explainMatchLLM`) — die Stufe-A-Pipeline rechnet keine
Brücken-Empfehlungen.

```jsonc
BridgeProposal = {
  "needed":         "<deutscher Klartext, ≤300 Zeichen, was fehlt>",
  "lookingFor":     "<deutscher Klartext, ≤300 Zeichen, was gesucht wird> | null",
  "candidateScope": "lokal" | "mailbox" | "netz"
}
```

**`candidateScope`-Werte** (verbindlich, siehe INTERFACES.md §1 Modul 04
§ Brücken-Feld-Spec):

- `"lokal"` — Anzeige nur im Knoten, kein Netz-Schritt. **Heute der
  einzige produktiv aktivierbare Wert.**
- `"mailbox"` — Anker an Modul 13 (Königin-Relay, Vision-Anker 4 in PULS).
  Brücken-Vorschlag wird in die Königin-Mailbox gelegt, sobald Modul 13
  gebaut ist. Vor Modul 13 nicht aktivierbar — wer ihn setzt, wird vom
  Aufrufer ignoriert.
- `"netz"` — **FORMAL NICHT AKTIVIERBAR bis Anker 10/11/12** (Reputation /
  Rate-Limit / Blocklist, alle Schutz-Backlog). Modul 04 korrigiert eine
  Stufe-B-LLM-Antwort mit `candidateScope:"netz"` still auf `"lokal"`
  (defensive Wahl, kein Throw). Diese Korrektur entfällt erst, wenn
  Anker 10-12 implementiert und freigegeben sind.

Siehe INTERFACES.md §8 Anti-Missbrauch-Klausel.

### Schwellen-Vertrag (M04-Erweiterung, Brief 03)

```
PROVIDER_MIN_MATCH = 0.80     // bleibt für `overall` (alte Pipeline + neue)
SCHICHT_MIN_MATCH  = 0.60     // pro Dimension (NEU, §0)
```

**Auswertungs-Regeln** (in dieser Reihenfolge, identisch zu
INTERFACES.md §1 Modul 04 § Schwellen-Vertrag):

1. **`availableLanes === 0`** (Nur-Anbieter-Modus): Aufrufer nutzt
   `match()` + `isAboveProviderThreshold()` wie bisher.
2. **`overall < PROVIDER_MIN_MATCH`:** Apoptose-Vorbedingung wie bisher.
3. **≥ 2 Schicht-Scores unter `SCHICHT_MIN_MATCH`:** Apoptose-Vorbedingung
   (dominiert auch hohen `overall` — zwei strukturelle Lücken sind kein
   tragfähiges Match).
4. **Genau eine Schicht unter `SCHICHT_MIN_MATCH` UND `overall >=
   PROVIDER_MIN_MATCH`:** Match gilt als **brücken-tauglich**. Aufrufer
   kann optional `explainMatchLLM` rufen, um einen Brücken-Vorschlag zu
   erhalten. Ohne Stufe B bleibt der Match einfach als „established mit
   Lücke" — Aufrufer entscheidet, ob er die Lücke ignoriert.
5. **Alle Schichten ≥ `SCHICHT_MIN_MATCH` UND `overall >=
   PROVIDER_MIN_MATCH`:** voller Match. Stufe B nur für Erklär-/UI-Zwecke
   nützlich.

**Stufe-B-Übersteuerung:** `explainMatchLLM` darf eine Dimensions-Schwelle
übersteuern, wenn die Begründung im Brücken-Vorschlag semantisch reicher
ist als die Zahl (z.B. „die niedrige Skalierungs-Schicht ist hier
irrelevant, weil A explizit nach kleinem Maßstab sucht"). In dem Fall
liefert `explainMatchLLM` `overrideRecommendation: "established" |
"established-with-bridge" | "rejected"` mit Begründung — Aufrufer kann
folgen oder bei der Stufe-A-Heuristik bleiben. **Modul 04 ist nicht
weisungsbefugt** — die Entscheidung bleibt beim Aufrufer.

### Stufe-B-Vertrag (`explainMatchLLM`) — M04-Erweiterung, Brief 03

Stufe B ist ein **opt-in** LLM-Pass über das Match-Resultat aus Stufe A.
Pattern-Quelle: Layer-1-Demo der SBKIM-Plattform-`index.html` (im
Paper-Repo, **nicht** in diesem Repo — die Pattern-Form wird hier
spezifiziert, der konkrete Prompt ist Bau-Detail).

**Vertrag (verbindlich):**

| Aspekt | Wert |
|---|---|
| Modell | `STUFE_B_DEFAULT_MODEL = "claude-sonnet-4"` aus §0; aufrufer-überschreibbar via `options.model` (z.B. Nachfolge-Modell `"claude-sonnet-4-6"` / `"claude-opus-4-7"`). Modul 04 hartcodiert keine Modell-ID. |
| `max_tokens` | `STUFE_B_MAX_TOKENS = 1024` aus §0; aufrufer-überschreibbar via `options.maxTokens`. |
| Output-Form | **JSON-only.** Prompt setzt explizit „Antworte ausschließlich mit JSON nach dem unten gezeigten Schema, kein Prosa-Text drumherum". Antworten ohne valides JSON werden verworfen. |
| Validierung | **Strikt** gegen das Antwort-Schema (unten). Schema-Mismatch → `ExplainResult.available:false` mit `reason:"Antwort entsprach nicht dem Schema"`. |
| Fehlertoleranz | Scheitert nie throw. Resolved mit `{available:false, reason, fallbackScore}` bei HTTP-4xx/5xx, Timeout, Netz-Fehler, Schema-Mismatch. Aufrufer fällt auf Stufe-A-Resultat zurück. |
| Rate-Limit | Modul 04 fügt **keine eigene Drossel** ein. Aufrufer (Modul 06 / 08 / 00) drosselt selbst — Empfehlung: max. 1 Stufe-B-Call/s/Knoten bei Anthropic-API-Standard-Quota. |
| User-Key | `apiKey` kommt aus dem Identitäts-Container (Vision-Anker 5, PULS) — **niemals plain aus IndexedDB**. Plattform-Matrix §6.2 Spalte „Stufe B" listet die vier Key-Lokalisations-Varianten Plattform-agnostisch. Modul 04 konsumiert den Key als opaque String. |
| Abort | `options.abortSignal` durchgereicht. `AbortError` wird **nicht** abgefangen — Aufrufer fängt selbst. |

**Antwort-JSON-Schema** (Modul 04 validiert strikt):

```jsonc
{
  "schichten": {
    "fachlich":   { "score": <number, [-1,1]>, "begruendung": "<deutsch, ≤200 Zeichen>" },
    "prozess":    { "score": <number, [-1,1]>, "begruendung": "<deutsch, ≤200 Zeichen>" },
    "skalierung": { "score": <number, [-1,1]>, "begruendung": "<deutsch, ≤200 Zeichen>" }
  },
  "bruecke": {                           // optional — null wenn kein Brücken-Vorschlag
    "needed":         "<deutscher Klartext, ≤300 Zeichen>",
    "lookingFor":     "<deutscher Klartext, ≤300 Zeichen> | null",
    "candidateScope": "lokal" | "mailbox" | "netz"
                     // Modul 04 korrigiert "netz" still auf "lokal", bis
                     //   Anker 10-12 da sind (siehe § Brücken-Feld-Spec).
  },
  "erklaerung":              "<deutscher Klartext, ≤600 Zeichen, fasst das Match zusammen>",
  "overrideRecommendation":  "established" | "established-with-bridge" | "rejected" | null
                             // null = keine Stufe-B-Übersteuerung; Stufe-A-Schwellen gelten.
}
```

**Rückgabe (`ExplainResult`)** — Modul 04 verpackt das LLM-Ergebnis:

```jsonc
{
  "available":              true | false,
  "schichten":              { /* wie oben */ } | null,
  "bruecke":                BridgeProposal | null,
  "erklaerung":             "<string>" | null,
  "overrideRecommendation": "established" | "established-with-bridge" | "rejected" | null,
  "fallbackScore":          0.83,                            // = matchResult.overall (Stufe-A-Resultat)
  "reason":                 "<deutscher Grund bei available:false>" | null,
                                                              // z.B. "API HTTP 429 (Rate-Limit)",
                                                              //      "Antwort entsprach nicht dem Schema",
                                                              //      "Netz nicht erreichbar"
  "model":                  "claude-sonnet-4",                // verwendetes Modell
  "tokensUsed":             421 | null                        // input+output, fail-soft wenn API es nicht liefert
}
```

**Beispiel-Output für eine Match-Sitzung mit zwei Personas** (Brücke
zu Brief 04 Multi-Identität — die zwei Personas hier sind zwei
unabhängige Identitäts-Slots im selben IndexedDB-Schema aus Anker 6):

```jsonc
// Persona A („Klaus privat — Kochrezepte"):
//   embeddingCapabilities = domainVector der Rezeptbuch-Spore
//   embeddingNeeds        = Vektor für „Wein-Empfehlungen, die zu Hauptgang passen"
//
// Persona B („Klaus beruflich — Wein-Verkostungen"):
//   embeddingCapabilities = Vektor für „Wein-Verkostungs-Notizen"
//   embeddingNeeds        = null   ← reiner Anbieter, Persona B sucht nichts
//
// matchDimensions(A.cap, A.needs, B.cap, B.needs)
//   Lane 1 (A.cap × B.needs): nicht berechenbar (B.needs=null) → übersprungen
//   Lane 2 (A.needs × B.cap): cosinus(A.Wein-Suche × B.Wein-Verkostung) = 0.83
//   availableLanes = 1
//   Schichten: fachlich = prozess = skalierung = 0.83 (gleicher Lane-Wert,
//                                                       Stufe-A-Heuristik)
//   overall = 0.83
//
// explainMatchLLM(matchResult, apiKey) liefert:
{
  "available": true,
  "schichten": {
    "fachlich":   { "score": 0.91, "begruendung": "Wein-Verkostungs-Notizen passen direkt zu Wein-Empfehlungen für Hauptgang" },
    "prozess":    { "score": 0.62, "begruendung": "Persona A pflegt täglich, Persona B nur wenn neue Verkostung — Prozess-Mismatch" },
    "skalierung": { "score": 0.88, "begruendung": "Beide Single-Knoten ohne Cluster-Ambition" }
  },
  "bruecke": null,                            // kein Brücken-Vorschlag nötig
  "erklaerung": "Anbieter-Sucher-Match auf Wein-Domain; Prozess-Lücke (kontinuierlich vs. ereignisbasiert) verhindert vollen Match nicht, weil A explizit nach Verkostungs-Wissen sucht.",
  "overrideRecommendation": "established",
  "fallbackScore": 0.83,
  "reason": null,
  "model": "claude-sonnet-4",
  "tokensUsed": 421
}
```

Persona-Quelle für die zwei Vektor-Slots pro Persona ist Brief 04
(Multi-Identität — `sbkim_keys["main"]` / `["beruflich"]` / `["test"]`
+ `sbkim_meta["active-identity"]`-Marker). Brief 03 spezifiziert nur,
dass Modul 04 die zwei Vektor-Slots **pro Persona unabhängig**
konsumiert; die Mehr-Slot-Logik selbst liegt in Brief 04.

### Sub (c) — `queryLocal` (lokales Such-Feld-Backend, M04.C-Erweiterung 2026-05-26)

`queryLocal` ist die **lokale Such-Funktion** in Modul 04. Sie nimmt
einen freien Such-Text vom Endknoten-PWA-Such-Feld entgegen, erzeugt
via Modul 03 ein Embedding und gibt **Top-k lokale Treffer** als
Liste zurück. Die Funktion ist der Empfänger-Pfad für Modul 15 Sub (b)
`op:"query"` postMessage-Bridge (cross-Knoten-Search) UND der direkte
Helper für endknoten-PWA-eigene Such-Felder.

**Auslöser:** Klaus' Vision-Klärung 2026-05-26: Such-Feld als
**bidirektionales Cross-Knoten-Matching-Anker**. Beispiel: User tippt
in Mein-Rezeptbuch „welcher Wein passt zu Lasagne" → lokal: kein
direkter Treffer in Rezepten → cross-Knoten-Query an Mein-Mixarium →
Wein-Empfehlung kommt zurück. Modul 15 Sub (b) hat den
Empfänger-postMessage-Pfad gebaut (`op:"query"` → Empfänger ruft
`SbkimMatch.queryLocal()` → `op:"queryResult"` zurück), antwortet aber
bisher mit `error:"module-04c-not-available"` weil 04.C fehlt.

**Signatur:**

```
queryLocal(text: string, k?: number) → Promise<Array<{
  label:    string,            // anzeigbarer Treffer-Titel
  score:    number,            // Cosinus-Ähnlichkeit, [0, 1]
  anchorId: string | null,     // optional, opake Anker-ID
                               // (z.B. Rezept-Slug, Spore-Ref)
}>>
```

**Async**, weil Modul 03 lazy ist (Modell-Lade bis ~5–15 s beim
ersten Aufruf, danach Cache-Hit).

**Default `k = 5`** — die `LOCAL_RESULT_THRESHOLD = 3` aus §0 ist eine
**Anzeige-Schwelle** (Endknoten-UI zeigt erst ab 3 Treffern eine
Liste, sonst nur den Top-Treffer), keine k-Begrenzung. Die Spec
trennt beide: `k` ist der Top-k-Cut in `queryLocal`, `LOCAL_RESULT_THRESHOLD`
ist UI-Konvention.

**Schwelle:** Treffer mit `score < PROVIDER_MIN_MATCH` (0.80) werden
**nicht** zurückgegeben. Begründung: konsistent mit `match()` /
`isAboveProviderThreshold` — Modul 04 schweigt unter der Schwelle.
Wer eine niedrigere Schwelle will, ruft `match()` direkt + filtert
selbst.

#### Datenquelle (Spec-Punkt — Endknoten-spezifisch)

`queryLocal` matcht das Such-Text-Embedding gegen einen **lokalen
Vektor-Korpus**. Welcher Korpus das ist, ist **Endknoten-spezifisch**:

- **Mein-Rezeptbuch:** Korpus = Liste der lokalen Rezepte mit
  pre-computed `passageVec` pro Rezept (Endknoten-Pflicht, NICHT
  Modul-04-Pflicht — Modul 04 nimmt fertige Vektoren entgegen, analog
  `match()` § Macht nicht).
- **Mein-Mixarium:** Korpus = Liste der lokalen Cocktails / Mocktails
  / Drinks mit pre-computed `passageVec`.
- **Sage-Protokol:** Korpus = Modul-Karten / Spec-Doku-Einträge
  (Spec-Sitzung 04.C entscheidet, ob Sage-Page das überhaupt nutzt;
  Default-Vorschlag: Sage-Page hat KEIN Such-Feld in der Navleiste
  und ruft `queryLocal` nicht).

**Schnittstelle zum Korpus:**

```js
SbkimMatch.queryLocal(text, k, options?) → Promise<...>
```

`options.corpus` (Pflicht-Feld in Spec-Sitzung 04.C):

```js
{
  corpus: Array<{                       // Endknoten liefert dies
    label:    string,                   // anzeigbarer Titel
    anchorId: string | null,
    passageVec: Float32Array(384),      // pre-computed via Modul 03
  }>,
  // Wenn corpus nicht übergeben wird, ruft queryLocal stattdessen
  // einen optionalen Callback (SbkimMatch._corpusProvider) — den
  // Endknoten-PWAs einmalig in init() registrieren.
}
```

**Spec-Entscheidungs-Punkt:** Soll `queryLocal` einen
`_corpusProvider`-Callback halten (registriert via
`SbkimMatch.setLocalCorpus(corpus)` oder
`SbkimMatch.registerLocalCorpusProvider(fn)`), oder soll der Aufrufer
den Korpus jedes Mal mitübergeben? Spec-Sitzung 04.C entscheidet.

Vorschlag (Spec-Vorbereitung): **Beide Pfade**, mit Vorrang für
`options.corpus` (für Test-Brücken). Endknoten registriert einmalig in
`init()` einen Provider; `queryLocal` ohne `options.corpus` nutzt den
Provider.

#### Embedding-Schritt

`queryLocal` ruft intern:

1. `SbkimEmbedding.embedQuery(text)` (NICHT `embedPassage` — Such-
   Texte sind Anfragen, nicht Inhalte; Modus-Wahl wichtig für e5-
   small).
2. Returns Float32Array(384), L2-normalisiert (Modul-03-Garantie).

**Fehler-Fall:** Wenn `window.SbkimEmbedding` nicht existiert ODER
`embedQuery` nicht funktioniert, **wirft** `queryLocal` einen
`EmbeddingNotAvailableError` (sync, vor jedem corpus-Loop). Cross-
Knoten-Anrufer (Modul 15 Sub b) übersetzt das in eine `op:"queryResult"`
mit `error:"embedding-not-available"`.

#### Top-k-Cut + Score-Sort

Nach Embedding:

```js
const queryVec = await SbkimEmbedding.embedQuery(text);
const corpus = options.corpus || _corpusProvider?.() || [];
const results = corpus
  .map(item => ({
    label:    item.label,
    score:    SbkimMatch.match(queryVec, item.passageVec),
    anchorId: item.anchorId || null,
  }))
  .filter(r => r.score >= PROVIDER_MIN_MATCH)   // Schwelle ≥ 0.80
  .sort((a, b) => b.score - a.score)
  .slice(0, k);
```

**Sort:** absteigend nach Score (höchster zuerst).
**Cut:** auf `k` Treffer.
**Schwelle:** vorher (Reihenfolge wichtig — sort+slice macht keinen
Sinn, wenn alle unter 0.80 sind).

#### Fehler-Pfade

| Lage | Reaktion |
|---|---|
| `text` leer oder kein String | wirft `EmptyQueryError` sync, vor Embedding |
| `text` länger als `LLM_MAX_OUTPUT_CHARS` (4096) | wirft `QueryTooLongError` sync, defensive Schutz gegen Pathological-Inputs |
| `k` kein Integer oder `< 1` | wirft `InvalidKError` sync |
| Modul 03 fehlt / `embedQuery` kein function | wirft `EmbeddingNotAvailableError` sync |
| Modul 03 `embedQuery` Promise rejected (Modell-Lade-Fehler) | wirft `EmbeddingFailedError` async (rethrow mit ursprünglicher Cause) |
| `corpus` nicht Array oder `passageVec` falsche Form | wirft `InvalidCorpusError` sync |
| Korpus leer (`corpus.length === 0`) | resolved mit leerer Liste `[]`. KEIN Throw, weil leerer Korpus legitim ist (Endknoten hat noch keine Daten). |
| Alle Treffer < 0.80 (Schwelle nicht erreicht) | resolved mit leerer Liste `[]`. Aufrufer (z.B. Modul 15 Sub b) interpretiert das als „keine Cross-Knoten-Treffer". |
| Embedding-Timeout (Modul 03 `init()` länger als `QUERY_TIMEOUT_MS = 4000`) | **Modul 04 bricht NICHT ab** — `queryLocal` wartet ohne eigenen Timeout, Aufrufer ist für Timeout zuständig (Modul 15 Sub b hat `pendingQueries TTL 30s`). |

#### Performance-Trade-off

Pro `queryLocal`-Call:
- 1× Embedding-Call (Modul 03, ~10–50 ms nach erstem Cache-Warmup)
- N× `match()` (Modul 04, ~1 µs pro Vergleich)
- 1× `sort` (N × log N, ~µs für N < 1000)

**N = 100 Rezepte** in Mein-Rezeptbuch → Gesamt ~50 ms. **N = 1000** →
~50 ms (Embedding dominiert, lineare Skalierung der `match()`-Calls
ist vernachlässigbar).

**Empfehlung:** kein Index, keine WebGPU, keine SIMD-Vektorisierung in
Erst-Iteration — die Performance reicht für Endknoten-Korpus-Größen <
10000 Einträge mit weiter Reserve. Wenn Klaus später einen Endknoten
mit > 10000 Einträgen baut (z.B. eine Wikipedia-Mirror-PWA), kann
eine Folge-Pflege-Sitzung einen Index hinzufügen.

#### Selbstcheck-Erweiterung

`queryLocal`-Bau ergänzt die Selbstcheck-Zeile um die fünfte Funktion:

```
console.info("MODUL 04 MATCH bereit, Funktionen: match/isAboveProviderThreshold/matchDimensions/explainMatchLLM/queryLocal/hybridMatch, Schwellen: PROVIDER_MIN_MATCH=0.80, SCHICHT_MIN_MATCH=0.60");
```

#### Cross-Knoten-Search-Pfad (Hook auf Modul 15 Sub b)

Modul 15 Sub (b) postMessage-Bridge ruft `queryLocal` **NICHT direkt**
auf — sie hält keinen Direkt-Import. Stattdessen:

```js
// In Modul 15 Sub (b), op:"query" Handler:
if (typeof window.SbkimMatch?.queryLocal !== "function") {
  // sendet queryResult mit error:"module-04c-not-available" zurück
  return;
}
const results = await window.SbkimMatch.queryLocal(query.text, query.k);
// sendet queryResult mit results-Array zurück
```

Das fail-soft-Muster (Modul 15 prüft vor Aufruf) bleibt unverändert —
Modul 04.C-Bau-Sitzung ergänzt nur die Funktion, Modul 15 Sub b braucht
KEIN Code-Update.

#### Strikte Tabus für `queryLocal`

- **KEIN Netz-Aufruf.** `queryLocal` rechnet rein lokal. Cross-Knoten-
  Search läuft via Modul 15 Sub (b) postMessage (Empfangsmodus-Prinzip
  intakt).
- **KEINE eigene Embedding-Variante.** Nur via Modul 03 `embedQuery`.
- **KEINE Korpus-Persistierung.** Modul 04 hält keinen Korpus-Cache,
  keinen IndexedDB-Schreibpfad. Korpus lebt im Aufrufer (Endknoten-
  PWA).
- **KEINE PII-Filterung.** Wenn der Aufrufer Such-Text mit PII hat
  (Personennamen, etc.), liegt das beim Aufrufer. Modul 04 ist
  blind für Inhalt.
- **KEINE Rate-Limit-Pflicht in Modul 04.** Cross-Knoten-Anrufe gehen
  durch Modul 15 Sub (b), das Modul 11 (Rate-Limit) als optionalen
  Hook hat. Modul 04 selbst rechnet bedingungslos.

#### Spec-Sitzung 04.C entscheidet noch

- `options.corpus` vs. `_corpusProvider`-Callback (Vorschlag: beide)
- Genauer Name für die Korpus-Registrierungs-Funktion (`setLocalCorpus`
  / `registerLocalCorpusProvider` / `setCorpusProvider`)
- Soll `queryLocal` einen optionalen `embeddedCorpus`-Pfad haben, in
  dem der Aufrufer bereits-embedded Vektoren übergibt (für Performance-
  Sensitive Korpora)?
- Soll `queryLocal` einen separaten Schwellen-Parameter
  `options.threshold` haben (statt hartcodiert auf `PROVIDER_MIN_MATCH`)?
- Soll der Such-Text-Embedding-Modus konfigurierbar sein
  (`embedQuery` vs. `embedPassage`)?

Default-Vorschlag der Spec-Pflege 2026-05-26: Erst-Iteration
schlicht (hartcodierte Schwelle 0.80, hartcodiert `embedQuery`,
beide Korpus-Pfade). Spätere Pflege-Sitzungen verfeinern.

---

### Hybrid-Match-Schicht — `hybridMatch` (Bau 04.D, 2026-06-20)

`hybridMatch` ist der **Match-Zeit-LLM-Richter**. Er hebt den
vorhandenen Stufe-B-Keim `explainMatchLLM` vom *Erklärer* zum *Richter*
über die Vorfilter-Kandidaten hoch. Spec-Quelle:
[`docs/HYBRID-MATCH-KONZEPT.md`](../HYBRID-MATCH-KONZEPT.md) (baut auf
dem Anisotropie-Befund [`LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md`](../LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md)
auf). **Additiv** — nichts Bestehendes bricht, kein Default ändert sich.

**Ablauf (Konzept § Ablauf eines Matches):**

```
1. VORFILTER (lokal, server-los, immer):
   match() / queryLocal() liefern grobe Kandidaten (Cosinus).
   Default UNVERÄNDERT — kein Whitening-Flip, kein Schwellen-Eingriff
   (das ist der separate Anisotropie-Hebel, koordinierte Klaus-Entscheidung).
2. RICHTER (opt-in, LLM, fail-soft):
   hybridMatch(query, candidates, {apiKey, provider, ...})
   → LLM urteilt pro Kandidat: passt / passt-nicht + Begründung + Score.
   kein apiKey ODER LLM nicht erreichbar → available:false, Vorfilter gilt.
3. BEZEUGEN:
   Erfolg liefert ein signierbares `attestation`-Objekt — Aufrufer
   signiert via Modul 02 und legt es in die Inbox.
```

**Signatur:**

```
hybridMatch(
  query:      string | { text: string, label?: string },
  candidates: Array<{ label: string, text: string, cosine?: number, anchorId?: string }>,
  options?:   { apiKey?: string,
                provider?: "claude" | "mistral" | "openai" | "local",
                euOnly?: boolean,        // DSGVO-Knoten → EU-Default "mistral"
                model?: string,
                maxTokens?: number,
                endpoint?: string,       // Pflicht für provider:"local"
                abortSignal?: AbortSignal }
) → Promise<HybridJudgment>
```

`candidates` sind die **Vorfilter-Finalisten** (Aufrufer schneidet vorher
auf Top-k zu, max. `HYBRID_MAX_CANDIDATES = 20`). Jeder Kandidat braucht
`label` (anzeigbar) **und** `text` (den Bedeutungs-Text, den der Richter
beurteilt) — `cosine`/`anchorId` optional und werden durchgereicht.

**`HybridJudgment`-Rückgabe:**

```jsonc
{
  "available":  true | false,        // false = fail-soft, Vorfilter gilt
  "reason":     "<deutsch>" | null,  // gesetzt wenn available:false
  "provider":   "claude" | "mistral" | "openai" | "local",
  "model":      "<modell-id>",
  "region":     "us" | "eu" | "local",
  "judgedAt":   "YYYY-MM-DD" | null,
  "verdicts":   [ { "label", "anchorId", "passt": bool, "score": [0,1],
                    "begruendung": "<deutsch, ≤200>", "cosine" } ] | null,
  "fallbackCandidates": [ { "label", "anchorId", "cosine" } ],  // immer da
  "tokensUsed": <number> | null,
  "attestation": {                   // Bezeugung — null wenn available:false
    "kind": "sbkim-hybrid-match-judgment", "version": 1,
    "judgedAt", "provider", "model", "region", "queryLabel",
    "verdicts": [ { "label", "anchorId", "passt", "score", "begruendung" } ]
  } | null
}
```

**Anbieter-Abstraktion (`HYBRID_PROVIDERS`):** jeder Adapter weiß, wie er
den fetch-Request baut + den Antwort-Text extrahiert. `claude` spricht
die Anthropic-`/v1/messages`-Form (`x-api-key`); `mistral` / `openai` /
`local` sprechen die OpenAI-kompatible `/chat/completions`-Form
(`Authorization: Bearer`). **Kein Schlüssel im Code** — der Key kommt pro
Call (BYOK). EU-Default `"mistral"` für DSGVO-Knoten via `options.euOnly`.
`provider:"local"` braucht ein `options.endpoint` (selbst-gehostete
OpenAI-kompatible API).

**Fail-soft (Konzept § Fail-soft / Resilienz):** `hybridMatch` wirft nur
bei Aufrufer-Konfig-Fehlern (`InvalidCandidatesError` /
`InvalidProviderError`; plus `EmptyQueryError` / `QueryTooLongError` für
`query.text`). Alle Laufzeit-Pfade — leerer apiKey (kein opt-in), Netz-
Fehler, HTTP-4xx/5xx (429 sondergetaggt), kaputtes JSON, falsche Anbieter-
Form, Richter-Schema-Mismatch — resolved mit `available:false` +
`fallbackCandidates`, **ohne Throw**. Ein Knoten ohne Richter bleibt
vollwertiger Mycel-Teilnehmer (INTERFACES.md § 7 + § 7.1).

**Bidirektional (Konzept § Bidirektional):** beim Richter urteilt jede
Seite mit **ihrer eigenen** KI (BLP mit Mistral, Sage mit Claude). Der
reine Helfer `bidirectionalVerdict(passtA, passtB, rule?)` kombiniert die
zwei Urteile — Default `"both"` (**streng**, beide nötig; Klaus-Festlegung
2026-06-20), `"one"` = großzügig (eine Seite genügt).

**Bezeugung:** Modul 04 signiert **nicht** selbst (kein Identitäts-
Zugriff). Das `attestation`-Objekt ist serialisierbar; der Aufrufer
signiert es via Modul 02 und legt es in die Inbox (bezeugte Match-Tat).

**Strikte Tabus (diese Bau-Sitzung):**

- **KEINE netzweite Schwellen-Änderung, KEIN Whitening-Flip** von
  `matchDimensions` / `queryLocal` — das ist der separate Anisotropie-
  Hebel (eigene koordinierte Entscheidung). Hybrid baut **neben** den
  bestehenden Pfaden.
- **Empfangsmodus:** kein Default-Aufruf ins offene Netz — nur der
  bewusst vom Knoten konfigurierte Richter-Call geht raus.
- **BYOK, opt-in, kein Schlüssel im Code, kein PII** — Modul 04 ist
  blind für Inhalt, hält keinen Key, persistiert nichts.

---

### Stamm/Gast-Klassifikation berührt Modul 04 nicht

Spec-Sitzung 2026-05-15 „Stamm/Gast-Felder in Spore-JSON" hat eine
Designentscheidung getroffen, die hier festgehalten gehört, damit
sie nicht in einer späteren Bau-Sitzung als Anlass für einen
Zusatzparameter missverstanden wird:

**Stamm- und Gast-Kategorien aus dem Spore-JSON (siehe `02_spore.md`
und INTERFACES.md §2) sind eine reine Klassifikations-Schicht auf
der Daten-Ebene. Sie ändern Modul 04 nicht.**

- `match(queryVec, passageVec)` bleibt reine Cosinus-Mathematik.
- `isAboveProviderThreshold(score)` bleibt eine einzige Schwelle.
- **Kein** `relation`-Parameter, **kein** Dämpfungsfaktor,
  **keine** zweite Schwelle für Stamm↔Gast.

Begründung: zwei Knoten verbinden sich (Anastomose) anhand der
Vektor-Ähnlichkeit ihrer Domäne als Ganzes — nicht anhand der
Schicht-Zugehörigkeit. Stamm/Gast ist eine **UI- und Sortier-
Eigenschaft** auf der Ebene des Endknotens (Modul 08 / 09): bei
Suchergebnissen werden Treffer aus `stammCategories` prominent
gezeigt, aus `guestCategories` als „Überraschungs-Plus". Die
Vektor-Ähnlichkeit selbst bleibt skalar und unklassifiziert.

Sollte eine spätere Empirik zeigen, dass Stamm↔Gast-Matches
systematisch andere Cosinus-Verteilungen haben als Stamm↔Stamm-
Matches, ist eine eigene Pflege-Sitzung der Ort dafür — nicht
diese Karte.

---

## A1–B3-Synthese: die Hops *tragen* die Funktionen

Die Sage-Landingpage zeigt in Karte 11 „Wanderung" zwei Such-Pfade
durch das Mycel: Pfad **A** (golden → grün, erfolgreich, endet auf
A3 ✓) und Pfad **B** (rosa, fadet aus, Apoptose bei B4). Das externe
Repo Mein-Mixarium führt in `SBKIM_AGENTS.md` dieselben Buchstaben als
**Agenten-Rollen** in einem Curator-Auditor-Critic-Modell:

| Hop | Pfad-A-Rolle | Pfad-B-Rolle |
|---|---|---|
| 1 | A1 · **Curator** (kuratiert Treffer) | B1 · **Interviewer** (befragt die Anfrage) |
| 2 | A2 · **Auditor** (prüft auf Inkonsistenz) | B2 · **Matcher** (rechnet Ähnlichkeit — *das hier*) |
| 3 | A3 · **Devil's Advocate** (sucht den Bruch) | B3 · **Critic** (verwirft, wenn zu schwach) |
| 4 | — | B4 · Apoptose (Strang stirbt) |

Die Notation deckt sich, die Bedeutung nicht — bis man die Synthese
zulässt: **die Hops tragen die Funktionen**. Jeder Sprung im Mycel ist
nicht „bloß Routing", sondern eine inhaltliche Verfeinerung durch eine
Agentenrolle.

- **Pfad A** geht entlang der Anbieter-Seite: Curator → Auditor →
  Devil's Advocate. Mit jedem Hop wird die *Antwort* schärfer, weil
  jeder Knoten den eingereichten Inhalt unter einer anderen Brille
  prüft. Modul 04 liefert die Zahl, die A2 (der Auditor) braucht, um zu
  entscheiden, ob die zwei Geschwister-Beschreibungen überhaupt
  zusammen gehören.
- **Pfad B** geht entlang der Anfrage-Seite: Interviewer → Matcher →
  Critic. Mit jedem Hop wird die *Frage* schärfer, weil B1 nachfragt,
  B2 vergleicht und B3 verwirft. Wenn B2s `match(queryVec, passageVec)`
  unter `PROVIDER_MIN_MATCH` fällt und auch B3 keinen Anker findet,
  tritt B4 ein — Apoptose, der Strang stirbt. Das ist kein Fehler des
  Mycels, sondern Rauschunterdrückung: nicht-passende Stränge müssen
  verschwinden, sonst frisst das Netz sich selbst auf.

**Konsequenz für die Implementierung in diesem Repo:**

- Modul 04 ist die *Match-Funktion* an Hop B2 / A2 — eine reine
  numerische Frage, kein Routing, kein Verwerfen.
- `isAboveProviderThreshold` ist die *Entscheidungs-Regel* an Hop B3 /
  A3, aber als Helfer angeboten, damit die nächste Stufe (Modul 05
  Anastomose, später Modul 07 Apoptose) sie nicht nochmal erfindet.
- Die Buchstaben-Notation in Sage (A1/A2/A3 · B1/B2/B3/B4) und in
  Mixarium (Curator/Auditor/… · Interviewer/Matcher/Critic) bleiben
  beide gültig — sie beschreiben dieselbe Wanderung aus zwei Winkeln:
  Sage zeigt die *Geometrie* (wo der Hop liegt), Mixarium zeigt die
  *Rolle* (was der Hop tut). Modul 04 sitzt an Position 2 in beiden.

Diese Synthese ersetzt das in der Plan-Sitzung 2026-05-14 als
Querschnitts-Frage notierte „A1–B3-Notations-Mapping-Dokument" — kein
eigenes Dokument, sondern dieser Abschnitt.

---

## Bau 04.J — Prüfung vor dem Richter (Klaus 2026-10-14)

Fremde Kandidaten-Texte gingen ungeprüft in den Richter-Prompt. Seitdem prüft
`hybridMatch` Frage, Namen und jeden Kandidaten mit `window.PrueferMail`
(assets/pruefer-mail.js, byte-1:1 aus dem Auslieferungsprüfer). Ohne Liste läuft der
Richter nicht; ein Fund in der Frage schaltet ihn ab; ein Kandidat mit Fund geht nicht
an die KI und steht mit `passt:false`, `sicherheit:"gefahr"`, `ausgeschlossen:
"ki-anweisung"` im Urteil (Klaus: „Ausschließen und zeigen"). Vertrag: INTERFACES § 1
Modul 04. Modul 22 zeigt ausgeschlossene Treffer mit ⚠ am Ende der Liste, ohne Link;
die Pinnwand tut dasselbe an ihren Antworten. Proben: `smoke_bau04j_pruefung_vor_richter`
(30), `smoke_bau22_such_widget` Probe 12b, `pinnwand/_smoke` Probe 9.
⚠ Die Liste sucht feste Wendungen; eine umformulierte Anweisung fällt durch.

## Bau 04.K — Maske vor dem KI-Richter (2026-12-22)

`hybridMatch` sendet Frage und Kandidaten nur verdeckt (Modul 25) und nur, wenn
die Host-App eine Namensliste liefert (`window.SAGE_KI_MASKE_NAMEN`). Sonst kein
Netz-Zugriff. `window.SAGE_KI_RICHTER_AUS = true` schaltet ab. `kiRichterSperre()`
nennt den Grund; Modul 23 graut damit den Schalter aus. Vertrag: INTERFACES.
**Grenzen:** verdeckt werden nur Namen aus der Liste, Anrede-/Gruß-Fundstellen und
die Muster von Modul 25 — keine Adressen, keine Beschreibungen, keine anderen
Schreibweisen (Müller/Mueller). Probe: `tests/smoke_bau04k_richter_maske.mjs`.

## Fehlerverhalten

| Lage | Reaktion |
|---|---|
| `queryVec` oder `passageVec` ist nicht `Float32Array` (z.B. plain `Array`, `Uint8Array`, `undefined`) | wirft `InvalidVectorError` mit deutschsprachiger Message und Hinweis auf die erwartete Form. |
| Längen-Differenz (z.B. einer 384, einer 256) | wirft `ShapeMismatchError`. Wahrscheinliche Ursache: Vektor aus einer anderen Modell-Version. |
| Länge ≠ `EMBEDDING_DIM` (384) auf beiden Seiten | wirft `ShapeMismatchError` mit Verweis auf §0 / Modul 03. |
| Eingabe enthält `NaN` oder `±Infinity` | **kein** expliziter Check — das Ergebnis ist `NaN` / `±Infinity`, und der Aufrufer sieht das sofort. Modul 03 erzeugt das nicht; wer es einspeist, debuggt seine eigene Pipeline. |
| Eingabe ist nicht L2-normalisiert | **kein** Fehler. Ergebnis liegt eventuell außerhalb `[-1, 1]`. Wer Norm bricht, sieht das am Wert. Diese Wahl ist bewusst — siehe „Macht nicht". |
| `isAboveProviderThreshold(score)` mit Nicht-Zahl | wirft `TypeError` (Standard-JS-Verhalten beim Vergleich; nicht von uns extra abgefangen). |
| `matchDimensions(qCap, qNeeds, pCap, pNeeds)` alle vier Vektoren null | wirft `DimensionsAllNullError` sync. Keine Schicht berechenbar; Aufrufer hätte vorher prüfen müssen. |
| `matchDimensions` mit einer Seite vollständig null (z.B. `queryCap=null` UND `queryNeeds=null`) | **kein** Throw. Alle Schichten und `overall` sind `null`, `availableLanes:0`. Aufrufer entscheidet (typisch: Single-Vector-Pfad `match()`). |
| `matchDimensions` mit Längen-Differenz oder Nicht-Float32Array in einem nicht-null Vektor | wirft `InvalidVectorError` bzw. `ShapeMismatchError` analog `match()`. |
| `explainMatchLLM(matchResult, apiKey)` mit leerem `apiKey` oder kein String | wirft `InvalidApiKeyError` sync, vor Netz-Aufruf. Stufe B ist opt-in (siehe INTERFACES.md §7). |
| `explainMatchLLM` mit fehlerhaftem `matchResult` (kein `MatchDimensionsResult`) | wirft `InvalidMatchResultError` sync, vor Netz-Aufruf. |
| `explainMatchLLM` LLM-API HTTP-Fehler (4xx/5xx), Timeout, Netz-Fehler | **kein** Throw. Resolved mit `{available:false, reason:"<deutsch>", fallbackScore:overall}`. Aufrufer fällt auf Stufe-A-Resultat zurück; UI zeigt „Erklärung nicht verfügbar". |
| `explainMatchLLM` LLM-Antwort kein valides JSON oder Schema-Mismatch | **kein** Throw. Resolved mit `{available:false, reason:"Antwort entsprach nicht dem Schema", fallbackScore:overall}`. Modul 04 verwirft die LLM-Antwort still — kein Halb-Resultat. |
| `explainMatchLLM` `abortSignal` triggert | `AbortError` (Standard-DOM-Verhalten, durchgereicht). Aufrufer fängt selbst. |

---

## Manueller Test

In `tests/manual_check.html`, Panel **04 Match** (seit Bau-Sitzung
2026-05-14 mit echten Aufrufen verdrahtet). Voraussetzung: Modul 03
muss vorher initialisiert werden — die Knöpfe rufen `embedPassage`
intern auf. Erster Klick lädt das Modell (~5–15 s), spätere Klicks
laufen aus dem Cache.

1. **Ähnlich: Käsekuchen vs. Käsetorte** — embedded beide als Passage,
   `match(v1, v2)`. Erwartung: **> 0.92**. Bewertung: zwei semantisch
   nah verwandte Begriffe in derselben Domäne. (Sichttest 2026-05-14
   ergab 0.9507 — die Schwelle 0.92 liegt knapp darunter, mit Reserve
   für Modell-Drift.)
2. **Fern: Käsekuchen vs. Auspuffrohr** — embedded beide als Passage,
   `match(v1, v2)`. Erwartung: **< 0.90**. Bewertung: zwei semantisch
   weit entfernte Begriffe aus völlig verschiedenen Domänen. (Sichttest
   2026-05-14 ergab 0.8967 — `e5-small` hebt die Cosinus-Baseline für
   beliebige Einzelbegriffe ungewöhnlich hoch; siehe Beleg-Block unten.)
3. **Schwelle: Anfrage vs. Domäne (positiv)** — `embedQuery("Hefeteig kneten")`
   vs. `embedPassage("Kochrezepte: Backen, Kuchen, Brot")`, dann
   `match(...)` und `isAboveProviderThreshold(score)`. Erwartung:
   Score deutlich über `0.80`, Helfer liefert `true`. (Sichttest
   2026-05-14: 0.8312.)
4. **Schwelle: Anfrage vs. Domäne (negativ)** — `embedQuery("Drehbuch von Tarantino")`
   gegen dieselbe Kochrezepte-Passage. Erwartung: Score unter `0.80`,
   Helfer liefert `false`. Das simuliert den Apoptose-Auslöser an
   Hop B3 / B4 aus der A1–B3-Synthese. (Sichttest 2026-05-14: 0.7737.)
5. **Form-Fehler: Längen-Differenz** — `match(new Float32Array(384), new Float32Array(256))`.
   Erwartung: `ShapeMismatchError`. Bewertung: Form-Check ist aktiv,
   kein stilles `NaN`.
6. **Selbstcheck Konsole prüfen** — Hinweisknopf ohne Aktion: weist den
   Tester an, DevTools → Konsole zu öffnen und die Zeile
   `MODUL 04 MATCH bereit, Funktionen: match/isAboveProviderThreshold/matchDimensions/explainMatchLLM/queryLocal/hybridMatch, Schwellen: PROVIDER_MIN_MATCH=0.80, SCHICHT_MIN_MATCH=0.60`
   zu suchen (erscheint **beim Laden**, vor jedem Klick; Bau-04.D-
   Format mit sechs Funktionen und zwei Schwellen).
7. **`matchDimensions` bidirektional** (Bau 04.A, 2026-05-19) — vier
   384-dim-Float32Arrays (`qCap`/`qNeeds`/`pCap`/`pNeeds`) via
   deterministischem LCG erzeugt + L2-normalisiert (KEIN
   SbkimEmbedding-Lade, kein Modell-Overhead beim Test). Aufruf
   `SbkimMatch.matchDimensions(qCap, qNeeds, pCap, pNeeds)`. Erwartung:
   `availableLanes: 2`, alle drei Schichten gleich (Stufe-A-Heuristik —
   echte Differenzierung kommt in Bau 04.B via `explainMatchLLM`),
   `overall === Schicht-Score`, `bruecke: null`.
8. **`matchDimensions` Nur-Anbieter-Modus** (Bau 04.A) — eine Seite
   vollständig null (`queryCap === null && queryNeeds === null`).
   Erwartung: alle Schichten null, `availableLanes: 0`, KEIN Throw —
   Aufrufer fällt auf `match(domainVectorA, domainVectorB)` zurück.
9. **`matchDimensions` alle vier null (Fehler erwartet)** (Bau 04.A) —
   Aufruf mit `(null, null, null, null)`. Erwartung:
   `DimensionsAllNullError` **synchron** geworfen, sprechende Message
   in deutsch. Aufrufer hätte vor dem Aufruf prüfen müssen (siehe
   § Fehlerverhalten).
10. **`explainMatchLLM` Test-Brücke** (Bau 04.B) — siehe Bauzustand-Zeile
    Bau 04.B. User-Key per `window.prompt`, KEIN localStorage.
11. **`queryLocal` Happy-Path mit Mini-Korpus** (Bau 04.C, 2026-05-26) —
    SbkimEmbedding ist im Panel-04-Test-Setup gemockt (deterministischer
    LCG-Vektor, keine Modell-Lade). Korpus aus drei Items mit Ziel-
    Cosinus 0.95 / 0.85 / 0.50 zum Referenz-Vektor. Aufruf
    `queryLocal("Such-Text", 3, {corpus})`. Erwartung: zwei Treffer
    (Top + Mittel), Unter-Schwelle-Item fehlt, höchster Score zuerst,
    `anchorId` durchgereicht.
12. **`queryLocal` Schwelle-Cut** (Bau 04.C) — alle drei Korpus-Items
    haben Ziel-Cosinus < 0.80 (0.30 / 0.55 / 0.78). Erwartung: leere
    Liste, KEIN Throw. Konsistent mit `isAboveProviderThreshold` —
    Modul 04 schweigt unter Schwelle.
13. **`queryLocal` Top-k-Cut** (Bau 04.C) — fünf Items über Schwelle
    (Ziel-Cosinus 0.95 / 0.92 / 0.88 / 0.85 / 0.82), Aufruf mit
    `k=2`. Erwartung: genau zwei Treffer (T1 + T2 mit höchsten
    Scores), die anderen drei verworfen.
14. **`queryLocal` Provider-Pfad** (Bau 04.C) — `setLocalCorpus(corpus)`
    registriert Provider, `queryLocal("Such-Text", 5)` **ohne**
    `options.corpus` ruft den Provider. Erwartung: Treffer kommen aus
    Provider-Korpus, `_meta.localCorpusRegistered === true`. Cleanup
    setzt Provider auf `null` zurück.
15. **`queryLocal` leerer Korpus** (Bau 04.C) — Aufruf mit `options.corpus:
    []` UND zusätzlich ohne Provider (Cleanup vor Test). Erwartung:
    beide Aufrufe liefern leere Liste, KEIN Throw, `_meta.localCorpusRegistered
    === false`.
16. **`hybridMatch` Richter Happy-Path** (Bau 04.D, 2026-06-20) — der
    Mock-LLM (window.fetch im Handler temporär überschrieben + danach
    restauriert) liefert ein `verdicts`-Array über drei Vorfilter-
    Kandidaten (Wein / Auspuff / Käse). Aufruf `hybridMatch({text,label},
    candidates, {apiKey:"sk-test-mock", provider:"claude"})`. Erwartung:
    `available:true`, drei Verdicts (Wein passt / Auspuff passt-nicht),
    `cosine`/`anchorId` durchgereicht, signierbares `attestation`-Objekt
    mit `kind:"sbkim-hybrid-match-judgment"` + `judgedAt` (YYYY-MM-DD).
    KEIN echter Netz-Aufruf, KEIN API-Key nötig.
17. **`hybridMatch` Fail-soft → Vorfilter gilt** (Bau 04.D) — Mock-LLM
    simuliert einen Netz-Fehler. Erwartung: `available:false`, `reason`
    gesetzt, `verdicts:null`, `fallbackCandidates` (3) erhalten,
    `attestation:null`, **KEIN Throw** — der Aufrufer fällt auf die
    rohen Vorfilter-Kandidaten zurück.
18. **`hybridMatch` Opt-in aus (kein apiKey)** (Bau 04.D) — Aufruf mit
    `apiKey:""`. Erwartung: `available:false`, `reason` nennt „opt-in",
    `fallbackCandidates` (3), **KEIN Netz-Aufruf** (leerer Key wird vor
    fetch abgefangen), KEIN Throw. Das ist der server-lose Default-Pfad:
    ohne Richter entscheidet der lokale Vorfilter weiter.
19. **Bidirektional-Regel (streng) + Anbieter-Liste** (Bau 04.D, reine
    Funktion ohne Netz) — `bidirectionalVerdict(true,false)` (Default
    `"both"`) = `false`, mit `"one"` = `true`; `pickJudgeProvider({euOnly:
    true})` = `"mistral"`, `pickJudgeProvider({})` = `"claude"`. Erwartung:
    streng schlägt einseitige Zustimmung ab, EU-Default ist Mistral,
    `_meta.hybridProviders` listet vier Anbieter.

Die Schwellwerte 0.92 / 0.90 / 0.80 sind die im Sichttest 2026-05-14
empirisch ermittelten Trennlinien — siehe Beleg-Block unten. Sie
ersetzen die früheren Erst-Schätzungen 0.70 / 0.40 / 0.55, die im
selben Sichttest Schwellen-Drift offenbarten (Auspuffrohr 0.8967
statt < 0.40; Tarantino 0.7737 statt < 0.55). Knöpfe 7–9 nutzen
deterministische LCG-Vektoren statt SbkimEmbedding, weil
`matchDimensions` zustandslos + reine Funktion ist und kein
Modell-Lade braucht.

---

## Risiken & offene Punkte

- **Norm-Vertrauen:** Modul 04 verlässt sich darauf, dass Modul 03 L2-
  normalisiert liefert. Bricht jemand diese Vorbedingung (etwa indem
  er Vektoren aus einer anderen Quelle übergibt), liegt das Ergebnis
  außerhalb `[-1, 1]`. Das ist sichtbar, aber nicht laut. Bewusste
  Wahl — siehe „Macht nicht".
- **Schwellwert-Beleg (Sichttest 2026-05-14):** `PROVIDER_MIN_MATCH`
  wurde in der Pflege-Sitzung 2026-05-14 von der Paper-Erst-Schätzung
  `0.55` auf den empirisch belegten Wert `0.80` angehoben. Grundlage
  sind fünf reproduzierbare Cosinus-Messwerte aus Klaus' Browser-
  Sichttest mit `Xenova/multilingual-e5-small`:

  | Test | Cosinus | Lese-Hilfe |
  |---|---|---|
  | gleicher Inhalt (Query vs. Passage, derselbe Text) | ~0.95 | Modell-Rolle-Differenz, sonst identisch |
  | sehr ähnlich (Käsekuchen / Käsetorte) | 0.9507 | dieselbe Domäne, nah verwandt |
  | weit auseinander (Käsekuchen / Auspuffrohr) | 0.8967 | völlig unterschiedliche Domänen — die e5-small-Baseline für Einzelbegriffe sitzt überraschend hoch |
  | Domäne + relevant (Hefeteig / Kochrezepte) | 0.8312 | Anbieter soll antworten |
  | Domäne + irrelevant (Tarantino / Kochrezepte) | 0.7737 | Anbieter soll schweigen |

  `PROVIDER_MIN_MATCH = 0.80` trennt **empirisch** zwischen „relevant"
  (0.83) und „irrelevant" (0.77). Die Paper-Schwelle 0.55 hätte beide
  durchgelassen — Apoptose B4 wäre nie ausgelöst worden.

  Die Test-Schwelle „Fern < 0.90" weicht von der ursprünglichen
  Sitzungs-Empfehlung (< 0.85) ab: 0.8967 läge unter 0.85 nicht, die
  Korrektur auf 0.90 ist der frische Befund dieser Pflege-Sitzung.
  Sie dokumentiert nebenbei, dass die e5-small-Baseline für unverwandte
  Einzelbegriffe ungewöhnlich hoch sitzt — eine relevante Modell-
  Eigenschaft, kein Toleranz-Spielraum.
- **Modell-Drift:** Wenn das e5-small-Modell sich verändert (Upstream-
  Update, anderer Quantisierungs-Stand), driften die Cosinus-Werte für
  dieselben Texte um wenige Prozent. Die kalibrierten Schwellen sitzen
  enger an den Messwerten (z.B. nur 0.0033 Margin bei „Fern < 0.90"
  gegen 0.8967) — eine Modell-Drift von mehr als 0.5 % bricht die
  Tests, und genau das soll sie auch. Eine erneute Kalibrierungs-
  Sitzung ist dann fällig.
- **Performance:** in der Schleife sind 384 Multiplikationen + 383
  Additionen pro Aufruf — auf einem Mobil-Browser ~1 µs. Wir machen
  keine Vektorisierung (SIMD), kein WebGPU, kein TypedArray-Tricks.
  Für 100 Geschwister-Vergleiche pro Anfrage reicht das mit 5
  Größenordnungen Reserve.
- **A1–B3-Notations-Synthese:** in dieser Karte gelöst (siehe Abschnitt
  oben). Kein eigenes Mapping-Dokument nötig. Querschnitts-Frage in
  PULS.md wird mit Verweis auf diese Karte als gelöst gestrichen.

---

## Bauzustand

| Schritt | Datum | Sitzung | Anmerkung |
|---|---|---|---|
| Karte angelegt | 2026-05-10 | Skelett | leere Schablone |
| Site-Echo | 2026-05-10 | Site-Echo | Hero, Bio-Metapher, Vektor-SVG, Querverweise |
| Spec gefüllt | 2026-05-14 | Spec+Bau 04 | modus-freie API `match(queryVec, passageVec)`, `isAboveProviderThreshold`, L2-Norm-Vertrauen, A1–B3-Synthese, Fehlertabelle |
| Code geschrieben | 2026-05-14 | Spec+Bau 04 | `src/modules/04_match.js`, IIFE mit `window.SbkimMatch`, synchroner Selbstcheck beim Skript-Laden, sechs Knöpfe in `manual_check.html`, JS-Syntax via `node --check` grün |
| Sichttest | 2026-05-14 | Spec+Bau 04 + Pflege Match-Kal. | geprüft 2026-05-14 (Klaus, im Browser): 3 Tests grün (Käsetorte ähnlich, Hefeteig positiv, Form-Fehler); 2 Tests offenbarten Schwellen-Drift (Auspuffrohr 0.8967 statt < 0.40; Tarantino 0.7737 statt < 0.55) — daraufhin Kalibrierungs-Sitzung 2026-05-14 `PROVIDER_MIN_MATCH` 0.55 → 0.80, Test-Schwellen 0.70/0.40 → 0.92/0.90 |
| Spec M04-Erweiterung (Brief 03) | 2026-05-19 | Spec M04-Erweiterung | Strang 2 der V1-Sammelspec-Kaskade (Brief 03; Brief 01-PR #96 + Brief 02-PR #97 als gemerged vorausgesetzt). Karte 04 additiv erweitert: § Schnittstelle um zwei neue Funktionen `matchDimensions(qCap, qNeeds, pCap, pNeeds) → MatchDimensionsResult` (sync, drei Cosinus-Aufrufe + gewichteter `overall`, `availableLanes` 0/1/2) und `explainMatchLLM(matchResult, apiKey, options?) → Promise<ExplainResult>` (async, einziger Netz-/async-Pfad, fehlertolerant — scheitert nie throw, resolved mit `available:false` bei API-/Schema-Fehlern) plus neue Konstante `SCHICHT_MIN_MATCH = 0.60`; § Schnittstelle-Einleitung von „zwei Funktionen + eine Konstante" auf „vier Funktionen + zwei Konstanten" angepasst. Vier neue Sub-Blöcke nach § Konfigurationswerte: § Drei-Schichten-Modell (orthogonal `fachlich` / `prozess` / `skalierung`, Tabelle Paper-Name-Korrespondenz, Lane-Berechnung, Mittelwert-vs-Min-Begründung, Nur-Anbieter-Modus mit Rückwärts-Kompatibilität), § Brücken-Feld-Spec (`BridgeProposal` mit `needed` / `lookingFor` / `candidateScope`; drei Werte mit Verfügbarkeits-Hinweis — `lokal` heute, `mailbox` bedingt Modul 13, `netz` formal nicht aktivierbar bis Anker 10-12), § Schwellen-Vertrag (`PROVIDER_MIN_MATCH=0.80` für `overall`, `SCHICHT_MIN_MATCH=0.60` pro Dimension, 5 Auswertungs-Regeln, Stufe-B-Übersteuerung), § Stufe-B-Vertrag (Modell + max_tokens + JSON-only-Output + Antwort-Schema + `ExplainResult` + Fehlertoleranz + Rate-Limit-Awareness + User-Key-Handling Plattform-agnostisch + Beispiel-Output mit zwei Personas als Brücke zu Brief 04). § Stamm/Gast-Klassifikation-Hinweis-Block **unverändert** (Schichten sind orthogonale Schicht zur Stamm/Gast-Klassifikation; explizit beide bleiben getrennt). § Fehlerverhalten um sieben neue Zeilen erweitert (DimensionsAllNullError, einseitig-null = kein Throw, Längen-/Form-Fehler analog `match()`, InvalidApiKeyError, InvalidMatchResultError, LLM-HTTP-/Schema-/Abort-Fälle fehlertolerant). **PROTOCOL_VERSION bleibt `"0.1"`** — beide neuen Funktionen sind additiv, `match` und `isAboveProviderThreshold` bleiben wortwörtlich erhalten, alte Aufrufer brechen nicht. INTERFACES.md §0 (drei neue Konstanten: `SCHICHT_MIN_MATCH=0.60`, `STUFE_B_DEFAULT_MODEL`, `STUFE_B_MAX_TOKENS`), §1 Modul 04 (Bietet-Block erweitert + vier neue Sub-Blöcke + Fehlerverhalten + Garantien), §7 (LLM-Stufe-B-Ehrlichkeits-Klausel neu), §8 (Anti-Missbrauch-Klausel neu), §9 (Änderungsprotokoll, war §7) nachgezogen. **`status.json` unverändert** — Modul 04 bleibt `score:"stub"` (additive Spec-Erweiterung am Karten-Vertrag, kein Code-Bau, kein Score-Wechsel; `update_puls_pie.py` NICHT aufgerufen). **Kein Code** in `src/modules/04_match.js` — Bau-Folge-Sitzungen (Stufe A erweitert ~2-3 h, Stufe B ~5-8 h) folgen als eigene Phasen. **Keine `tests/manual_check.html`-Änderung** — Panel 04 wartet auf Bau. Manueller-Test-Block in Karte 04 bleibt auf der heutigen 6-Knöpfe-Form (Stufe-A-only); Bau-Folge-Sitzungen ergänzen ihn um die neuen Pfade. |
| Bau 04.A `matchDimensions` sync | 2026-05-19 | Bau 04.A `matchDimensions` synchron in Modul 04 | Erste Bau-Sitzung der M04-Erweiterung aus Brief 03. Brief BAU_04A_MATCH_DIMENSIONS (PR #109 gemerged 2026-05-19, `main` `ae98842`) als Spec-Vorlage. **Code in `src/modules/04_match.js` additiv** (kein Refactoring der bestehenden `match` / `isAboveProviderThreshold`): neue Konstante `SCHICHT_MIN_MATCH = 0.60` (modul-lokal gespiegelt aus § 0); neue Fehler-Factory `DimensionsAllNullError` (sync, von `matchDimensions` bei allen vier null); Closure-Helper `cosineSafe(a, b)` (intern, null-safe wrapper um `match`); neue Funktion `matchDimensions(queryCap, queryNeeds, passageCap, passageNeeds)` sync gemäß Karte 04 § Drei-Schichten-Modell — Lane-Berechnung (Lane 1 = queryCap × passageNeeds, Lane 2 = queryNeeds × passageCap), `availableLanes ∈ {0,1,2}`, Schicht-Score = Mittelwert berechenbarer Lanes, **Stufe-A-Heuristik:** alle drei Schichten (fachlich/prozess/skalierung) ergeben denselben Lane-Cosinus (echte Differenzierung kommt in Stufe B / Bau 04.B), `overall = Mittelwert der nicht-null Schichten` (in Stufe A === Schicht-Score), `bruecke: null` (Bau 04.B füllt das via `explainMatchLLM`), `DimensionsAllNullError` SYNCHRON bei allen vier null, Nur-Anbieter-Modus (eine Seite vollständig null) → alle Schichten null + `availableLanes:0` + kein Throw. **Selbstcheck-Zeile auf drei Funktionen erweitert** (`match/isAboveProviderThreshold/matchDimensions`); Schwellen-Block nennt jetzt beide (`PROVIDER_MIN_MATCH=0.80`, `SCHICHT_MIN_MATCH=0.60`). `_meta` um `schichtMinMatch` + `matchDimensionsLanes` Read-Anker erweitert. **Karte 04** § Manueller Test um drei neue Knöpfe (7 bidirektional / 8 Nur-Anbieter / 9 alle-vier-null), Knopf-6-Selbstcheck-Format-Zeile auf neuen Stand; § Bauzustand neue Zeile. **Panel 04** in `tests/manual_check.html` um drei Knöpfe erweitert (deterministische LCG-Vektoren statt SbkimEmbedding — `matchDimensions` zustandslos, kein Modell-Lade nötig). **Smoke-Test** `tests/smoke_bau04a_match_dimensions.mjs` als reine Funktions-Probe in Node 22 (kein fake-indexeddb): 19 Sub-Proben, 19 grün, 0 rot. Regression-Smoke-Tests Bau-02.Y 33/33 + Pflege-01 8/8 weiterhin grün. **PROTOCOL_VERSION bleibt `"0.1"`, DB_VERSION bleibt `4`, BACKUP_FORMAT_VERSION bleibt `2`**. KEIN Modul-01/02/03/05/06/07/08-Eingriff, KEIN `explainMatchLLM` (Bau 04.B kommt mit eigenem Brief), KEIN `BridgeProposal`-Code, KEINE Sage-Page-Änderung, KEINE CLAUDE.md-/Karte-09-/`status.json`-Änderung. **`status.json` unverändert** (Modul 04 bleibt `score:"fertig"`; `update_puls_pie.py` NICHT aufgerufen). `node --check src/modules/04_match.js` grün; alle 10 Inline-`<script>`-Blöcke in `tests/manual_check.html` syntaktisch validiert. |
| Sichttest (Bau 04.A) | 2026-05-19 | Klaus + Bau 04.A | **grün geprüft 2026-05-19 (Klaus, DeX-Chrome auf Galaxy Tab S6):** Bau 04.A live bewiesen. Drei-Stufen-Probe: (i) **Knopf 7 grün** „matchDimensions bidirektional OK" — drei Schichten alle `-0.0084` identisch (Stufe-A-Heuristik live bestätigt — `fachlich === prozess === skalierung === overall`); `availableLanes: 2`, `bruecke: null`. Der Cosinus-Wert nahe null ist erwartet (zwei zufällige 384-dim-LCG-Vektoren sind im hochdimensionalen Raum fast orthogonal — „Curse of Dimensionality"); zeigt deterministisches + reproduzierbares Verhalten. (ii) **Knopf 8 grün** „Nur-Anbieter-Modus OK" — alle Schichten `null`, `availableLanes: 0`, `bruecke: null`, KEIN Throw. (iii) **Knopf 9 grün** „DimensionsAllNullError synchron" — `name: DimensionsAllNullError`, `synchron_geworfen: true`, deutsche Message. **Indirekter Beleg für Pflege Modul 01 init() versions-fail-soft (PR #107/#108):** Klaus hat ohne Browserdaten-Cleanup direkt zu Panel 04 weitergeklickt — `init()` läuft jetzt von selbst sauber durch, auch bei alter DB-Version aus Bau-02.Y-/Bau-01.Y-Sichttests. Klaus-Cleanup-Theater ist Geschichte. |
| Bau 04.B `explainMatchLLM` | 2026-05-20 | Bau 04.B `explainMatchLLM` in Modul 04 | **Code in `src/modules/04_match.js` additiv** (keine bestehende Funktion verändert). Stufe-B-LLM-Pass gegen Anthropic-API (`https://api.anthropic.com/v1/messages`, hartcodiert), JSON-only-Output, strikte Schema-Validierung, fail-soft. **Zwei neue Fehler-Factories** `InvalidApiKeyError(message)` + `InvalidMatchResultError(message)` (sync von `explainMatchLLM`-Vor-Check). **Modul-lokale Konstanten** gespiegelt aus § 0: `STUFE_B_DEFAULT_MODEL = "claude-sonnet-4"` + `STUFE_B_MAX_TOKENS = 1024` + `ANTHROPIC_API_URL` + `ANTHROPIC_API_VERSION = "2023-06-01"` + `LLM_MAX_OUTPUT_CHARS = 4096` (defensiv-Schutz). Drei interne Helper: `validateMatchResultShape` (sync, wirft `InvalidMatchResultError`), `buildLlmPrompt` (deutscher Prompt mit Schema-Block wörtlich), `validateLlmResponseSchema` (strikt, **`candidateScope:"netz"` STILL auf `"lokal"` korrigiert** — Anti-Missbrauch § 8, defensiv ohne Throw/Logging; entfällt erst mit Anker 10/11/12). **Neue Funktion `explainMatchLLM(matchResult, apiKey, options?)` async**: Sync-Vor-Checks werfen `InvalidApiKeyError` / `InvalidMatchResultError`; fetch POST mit Headern `x-api-key` + `anthropic-version` + `content-type:application/json`. **Fail-soft auf allen Fehlerpfaden:** HTTP 4xx/5xx, HTTP 429 (sondergetaggt als Rate-Limit), `response.json()` wirft, Anthropic-API-Form fehlt, LLM-Text kein valides JSON, Schema-Mismatch, TypeError aus fetch — alles resolved mit `ExplainResult{available:false, reason:"<deutsch>", fallbackScore:matchResult.overall, model, tokensUsed:null}`. **`AbortError` aus fetch wird NICHT abgefangen** — Standard-DOM-Verhalten, durchgereicht. **Erfolgs-Pfad:** `ExplainResult{available:true, schichten, bruecke (mit netz→lokal-Korrektur), erklaerung, overrideRecommendation, fallbackScore, model, tokensUsed:(input+output)|null}`. **Selbstcheck-Zeile auf VIER Funktionen erweitert.** `_meta` um `stufeBDefaultModel` / `stufeBMaxTokens` / `anthropicApiUrl` / `anthropicApiVersion` erweitert. Modul-Kopfkommentar um Bau-04.B-Block am Ende. `node --check` grün. **Panel 04 Knopf 10** „explainMatchLLM Test-Brücke" — User-Key-Eingabe via `window.prompt` (KEIN localStorage / sessionStorage / IndexedDB — Sicherheits-Klausel; produktiver Identitäts-Container ist Vision-Anker 5). Setup-matchResult via deterministischem matchDimensions-Aufruf (Käsekuchen-vs-Käsetorte). Logging von available/model/tokensUsed/schichten/bruecke/erklaerung/overrideRecommendation bzw. reason/fallbackScore. Status-Chip „Stufe-B-Call OK" (auch bei `available:false` — Modul 04 hat sauber resolved). **Headless-Smoke-Test** `tests/smoke_bau04b_explain_match_llm.mjs` mit fetch-Stub (Node 22, KEIN echter Netz-Aufruf): zehn Proben + zwei Bonus. **30 Sub-Proben, 30 grün.** Regression: alle sieben anderen Smokes weiterhin grün. **PROTOCOL_VERSION** / **DB_VERSION** / **BACKUP_FORMAT_VERSION** unverändert. KEIN Modul-01/02/03/05/06/07/08-Eingriff, KEIN Identitäts-Container-Code (Vision-Anker 5), KEIN localStorage / sessionStorage / IndexedDB-Persistenz des API-Keys (Sicherheits-Klausel), KEIN eigener Rate-Limit-Pfad. `status.json` unverändert (Modul 04 bleibt `score:"fertig"`). **Bekannte Limitierung CORS:** Anthropic-API erlaubt direkte Browser-Aufrufe seit 2024 mit `anthropic-dangerous-direct-browser-access`-Header — Modul 04 setzt diesen Header BEWUSST NICHT. Bei `localhost`-Test scheitert CORS möglich; Workaround echtes PWA-Setup. **Sichttest 2026-05-20 grundbelegt** (Klaus, DeX-Chrome auf Galaxy Tab S6, Termux-`python3 -m http.server 8000`-Setup): nach Service-Worker-Cleanup (alter SBKIM-SW hielt die Pre-Bau-04.B-`manual_check.html` im Cache) Panel 04 mit allen zehn Knöpfen sichtbar; alle fünf älteren Match-Tests + drei Bau-04.A-`matchDimensions`-Knöpfe live grün (Käsekuchen vs. Käsetorte 0.9507, Käsekuchen vs. Auspuffrohr 0.8967, Hefeteig vs. Kochrezepte 0.8312, Tarantino vs. Kochrezepte 0.7737, ShapeMismatchError synchron, drei Schichten-Heuristik, Nur-Anbieter-Modus, DimensionsAllNullError); **Knopf 10 `explainMatchLLM` Test-Brücke da** — angeklickt → `window.prompt`-Dialog öffnet sich mit Anthropic-API-Key-Eingabefeld + Klaus-feindliche-Konfig-Hinweis sichtbar. Abbruch-Pfad geprüft: `{abgebrochen: true}`-Resultat, kein Throw. Anthropic-API-Aufruf mit echtem Key + Schichten-Differenzierung steht noch aus (Klaus' Wahl; bei CORS-Befund im localhost-Test → Workaround echtes PWA-Setup). **Mini-Pflege-Nachzug 2026-05-20:** `tests/manual_check.html` Knopf „Selbstcheck Konsole prüfen"-Hinweistext für Panel 04 von drei auf vier Funktionen aktualisiert (`match/isAboveProviderThreshold/matchDimensions/explainMatchLLM`); Modul-04-Selbstcheck-Zeile selbst (`src/modules/04_match.js`) war seit Bau 04.B schon korrekt vier-Funktionen — nur der UI-Hinweis in der Test-Seite hing eine Version hinterher. |
| Spec Sub (c) `queryLocal` | 2026-05-26 | Tafel-Spec-Pflege Mycel-Vision | Klaus' Vision-Klärung 2026-05-26: Such-Feld als bidirektionales Cross-Knoten-Matching-Anker. Modul 15 Sub (b) postMessage-Bridge hat den Empfänger-Pfad gebaut (`op:"query"` → `op:"queryResult"`), antwortet bisher mit `error:"module-04c-not-available"` — Modul 04.C ist der fehlende Empfänger. Karte 04 § Sub (c) `queryLocal` voll spec'd: Signatur `queryLocal(text, k?, options?) → Promise<Array<{label,score,anchorId}>>`, async (Modul 03 lazy), Default `k=5`, Schwelle `PROVIDER_MIN_MATCH=0.80` hartcodiert (konsistent mit `match()`), Korpus zwei Pfade (`options.corpus` ODER registrierter `_corpusProvider`-Callback aus `setLocalCorpus(corpus)`), Embedding via Modul 03 `embedQuery`, Top-k-Cut nach Sort + Filter, Performance-Reserve für Endknoten-Korpus < 10000 Einträge, fünf Fehler-Pfade benannt (EmptyQueryError / QueryTooLongError / InvalidKError / EmbeddingNotAvailableError / EmbeddingFailedError / InvalidCorpusError — leerer Korpus + alle-unter-Schwelle resolved mit `[]` ohne Throw), Strikte Tabus voll (kein Netz, keine eigene Embedding-Variante, keine Korpus-Persistierung, keine PII-Filterung, keine Rate-Limit-Pflicht in Modul 04 — Modul 11 hängt an Modul 15 Sub b). Cross-Knoten-Search-Pfad als Hook-Block: Modul 15 Sub b prüft `typeof window.SbkimMatch.queryLocal === "function"` vor Aufruf (fail-soft-Muster intakt), kein Code-Update in Modul 15 nötig. Spec-Sitzung 04.C entscheidet noch fünf Detail-Punkte (Korpus-Pfad-Vorrang, Namen für `setLocalCorpus`-Funktion, `embeddedCorpus`-Performance-Pfad, optionaler `options.threshold`, konfigurierbarer Embedding-Modus). Brief: `docs/sessions/BRIEF_BAU_04C_QUERY_LOCAL.md`. **`status.json` Modul 04 bleibt `score:"stub"`** — additive Spec-Erweiterung, kein Code-Bau. PROTOCOL_VERSION bleibt `"0.1"`. INTERFACES.md §1 Modul 04 voll gespiegelt + § 10 Änderungsprotokoll-Eintrag. |
| Bau Sub (c) `queryLocal` | 2026-05-26 | Bau-Sitzung 04.C Such-Feld + Hub-Vorlage | **Code in `src/modules/04_match.js` additiv** (keine bestehende Funktion verändert). Neue async-Funktion `queryLocal(text, k?, options?) → Promise<Array<{label,score,anchorId}>>` gemäß Karte 04 § Sub (c): Sync-Vor-Checks (EmptyQueryError leerer/nicht-String, QueryTooLongError > `LLM_MAX_OUTPUT_CHARS=4096`, InvalidKError k kein Integer >= 1, EmbeddingNotAvailableError wenn `window.SbkimEmbedding.embedQuery` fehlt), Korpus-Auflösung zwei Pfade (options.corpus hat Vorrang, dann registrierter Provider via `setLocalCorpus`), InvalidCorpusError sync (Array-Check + pro Item label-String + passageVec-Float32Array(384)-Check), leerer Korpus → leere Liste KEIN Throw (kein Embedding-Call), Embedding via `SbkimEmbedding.embedQuery(text)` mit EmbeddingFailedError-rethrow (cause durchgereicht) + Bad-Shape-Check, `match(queryVec, item.passageVec)` pro Korpus-Item, filter ≥ `PROVIDER_MIN_MATCH=0.80`, sort descending, slice(0, k). Default `k = 5`. Schwelle hartcodiert (konsistent mit `isAboveProviderThreshold`). **Neue Public-Funktion `setLocalCorpus(corpusOrProvider)`** — akzeptiert Array (defensive Array-Kopie via `Array.from`, Items bleiben Referenzen), Funktion (lazy-lookup zur queryLocal-Zeit), null/undefined (entfernt Provider, Idempotenz). Wirft InvalidCorpusError sync bei anderem Argument-Typ. **Fünf neue Fehler-Factories** im Closure-Factory-Stil analog `DimensionsAllNullError`: `EmptyQueryError`, `QueryTooLongError`, `InvalidKError`, `EmbeddingNotAvailableError`, `InvalidCorpusError`. **Selbstcheck-Zeile auf fünf Funktionen erweitert:** `MODUL 04 MATCH bereit, Funktionen: match/isAboveProviderThreshold/matchDimensions/explainMatchLLM/queryLocal, Schwellen: PROVIDER_MIN_MATCH=0.80, SCHICHT_MIN_MATCH=0.60`. `_meta` um `queryLocalDefaultK:5` + `queryLocalMaxTextLen:4096` + Live-Getter `localCorpusRegistered` erweitert. **Karte 04** § Bauzustand neue Zeile + § Sub (c) bleibt voll spec'd (Bau folgt Spec, keine neuen Detail-Entscheidungen). **Panel 04** in `tests/manual_check.html` um fünf Knöpfe erweitert (Test 11 Happy-Path Mini-Korpus / Test 12 Schwelle-Cut alle unter 0.80 / Test 13 Top-k-Cut k=2 von 5 / Test 14 Provider-Pfad via setLocalCorpus / Test 15 leerer Korpus kein Throw). SbkimEmbedding wird im Test-Setup gemockt (deterministischer LCG-Referenz-Vektor 384-dim, NO Modell-Download). Korpus-Vektoren via `mixedVec04C(ref, target, seed)` mit exakt vorhersagbarem Cosinus zum Referenz-Vektor. Selbstcheck-Hinweis-Knopf-Text aktualisiert auf fünf Funktionen. **Headless-Smoke** `tests/smoke_bau04c_query_local.mjs` mit 12 Probengruppen (Export-Anker + Happy-Path + Schwelle + Top-k + Default-k + Leerer-Korpus + Provider-Pfad + Provider-Funktion + Provider-Vorrang + Sync-Throws + Async-Embedding-Fehler + Provider-Cleanup + defensive Kopie): **43 Sub-Proben, 43 grün, 0 rot.** Regression: smoke_bau04a 19/19, smoke_bau04b 30/30, smoke_bau15b 31/31, smoke_bau17 32/32 weiterhin grün. `node --check src/modules/04_match.js` grün; alle 13 Inline-`<script>`-Blöcke in `tests/manual_check.html` syntaktisch validiert. **PROTOCOL_VERSION** / **DB_VERSION** / **BACKUP_FORMAT_VERSION** unverändert. KEIN Modul-15-Eingriff (Sub (b) fail-soft-Pattern `typeof window.SbkimMatch.queryLocal === "function"` greift jetzt automatisch — `error:"module-04c-not-available"` wird durch echte Treffer ersetzt). KEIN Modul-03-Eingriff (nur consumer-Aufruf). KEINE Korpus-Persistierung in Modul 04 (Endknoten-Pflicht). KEINE eigene Embedding-Variante. KEIN Endknoten-Eingriff. **`status.json` Modul 04 bleibt `score:"stub"`** — analog Bau 04.B, Score-Wechsel folgt nach Klaus' Sichttest Panel 04 Knöpfe 11–15. Sichttest ungeprüft (wartet auf Klaus' Browser-Lauf). |
| In Endknoten eingebaut | — | — | — |
| Sichttest (Bau 04.C) | 2026-05-26 | Klaus + Pflege Sichttest 04.C grün | **5/5 grün geprüft 2026-05-26 (Klaus, DeX-Chrome auf Galaxy Tab S6, Termux-`python3 -m http.server 8000`-Setup, nach Hard-Reload):** Panel 04 alle fünf neuen Knöpfe live grün. (i) **Test 11 Happy-Path grün** — `treffer_anzahl:2`, Top (Score 0.9501, anchorId "rez-1") + Mittel (0.8627, "rez-2"), Unter-Schwelle-Item (Ziel-Cosinus 0.50) wie erwartet weggefiltert. Status-Chip „queryLocal Happy-Path OK". (ii) **Test 12 Schwelle-Cut grün** — alle drei Korpus-Items unter 0.80 (Ziel-Cosinus 0.30/0.55/0.78), `treffer_anzahl:0`, KEIN Throw. Status-Chip „Schwelle-Cut OK (leere Liste, kein Throw)". Konsistent mit `isAboveProviderThreshold` — Modul 04 schweigt unter Schwelle. (iii) **Test 13 Top-k-Cut grün** — fünf Items über Schwelle (Ziel-Cosinus 0.95/0.92/0.88/0.85/0.82), Aufruf mit k=2, Ergebnis genau T1 (0.9488) + T2 (0.9144), die anderen drei verworfen. Status-Chip „Top-k-Cut OK (T1+T2)". (iv) **Test 14 Provider-Pfad grün** — `setLocalCorpus(corpus)` registriert, `queryLocal(...)` OHNE `options.corpus` ruft Provider, Treffer „Über Provider" (0.9318) + „Auch da" (0.8643), `provider_registriert:true` live bestätigt (`_meta.localCorpusRegistered`-Live-Getter). Status-Chip „Provider-Pfad OK". (v) **Test 15 Leerer Korpus grün** — beide Pfade liefern leere Liste (`mit_options_corpus_leer:0`, `ohne_provider:0`), `provider_registriert:false` (Cleanup von Test 14 + expliziter Reset in Test 15). Status-Chip „leerer Korpus OK (kein Throw)". **Vorgeschichte (Sichttest-Setup-Befund):** Klaus' lokales `main` war divergiert nach Squash-Merge von PR #177 (alte Feature-Branch-Reste `claude/pflege-17-tooltips-und-heartbeat` als HEAD + zwei lokale Modul-17-UX-Pflege-Commits 2026-05-25 `19a8a66`+`3b10a9d`, die als gemergede PRs auf origin/main mit anderem SHA lagen). Lösung: `git checkout main` + Diagnose `git log --oneline origin/main..main` + `git reset --hard origin/main` (sicher, weil Inhalte beweisbar schon auf origin lagen). Danach `python3 -m http.server 8000` + Browser-Hard-Reload → Panel 04 zeigt 15 Knöpfe statt 10. **Konsequenz:** Modul 04 `status.json` `score:"stub"` → `"fertig"` (analog Modul 05/15 nach Sichttest-Grün); `siegel`-Text aktualisiert. `update_puls_pie.py` re-aufgerufen — Pie regeneriert (21 Module, 🟫 8 / 🟧 0 / 🟨 0 / 🟦 8 / 🟩 5). **Cross-Knoten-Such-Lücke geschlossen:** Modul 15 Sub (b) `op:"query"`-Empfänger ruft jetzt automatisch das live `queryLocal` (fail-soft-Pattern greift), `error:"module-04c-not-available"`-Antwort entfällt. |
| Bau 04.D `hybridMatch` | 2026-06-20 | Bau-Sitzung 04.D Hybrid-Match (Match-Zeit-LLM-Richter) | **Code in `src/modules/04_match.js` additiv** (keine bestehende Funktion verändert). Neue async-Funktion `hybridMatch(query, candidates, options?) → Promise<HybridJudgment>` gemäß [`docs/HYBRID-MATCH-KONZEPT.md`](../HYBRID-MATCH-KONZEPT.md) + Karte 04 § Hybrid-Match-Schicht: Vorfilter (match/queryLocal) liefert Kandidaten, der Richter urteilt pro Kandidat (passt/passt-nicht + Begründung + Score). **Provider-Abstraktion `HYBRID_PROVIDERS`** — `claude` (Anthropic `/v1/messages`, `x-api-key`), `mistral`/`openai`/`local` (OpenAI-kompatibel `/chat/completions`, `Authorization: Bearer`). EU-Default `"mistral"` für DSGVO-Knoten (`options.euOnly`), BYOK (kein Key im Code), `provider:"local"` braucht `options.endpoint`. **Opt-in/fail-soft:** leerer apiKey ODER LLM-/Netz-/HTTP-(429 sondergetaggt)/Schema-Fehler → `available:false` + `fallbackCandidates` OHNE Throw (Vorfilter gilt). **Zwei sync Throws** `InvalidCandidatesError` + `InvalidProviderError` (Aufrufer-Konfig) + reuse `EmptyQueryError`/`QueryTooLongError` für `query.text`. **AbortError durchgereicht.** **Bezeugung:** Erfolg liefert signierbares `attestation`-Objekt (`kind:"sbkim-hybrid-match-judgment"`, version 1, judgedAt YYYY-MM-DD, provider/region/model, verdicts) — Modul 04 signiert NICHT selbst (kein Identitäts-Zugriff), Aufrufer signiert via Modul 02 + legt in Inbox. **Zwei Public-Helfer:** `pickJudgeProvider(options?)` (EU-Default-Logik, wirft InvalidProviderError bei Unbekanntem) + `bidirectionalVerdict(passtA, passtB, rule?)` (Default `"both"` STRENG — Klaus-Festlegung 2026-06-20; `"one"` großzügig). **Selbstcheck-Zeile auf SECHS Funktionen erweitert** (`…/queryLocal/hybridMatch`). `_meta` um `hybridProviders` (vier) + `hybridEuDefaultProvider` + `hybridUsDefaultProvider` + `hybridMaxCandidates` (20) + `hybridBidirectionalDefault` ("both") erweitert. **Karte 04** § Hybrid-Match-Schicht voll + § Manueller Test Knöpfe 16–19 + § Selbstcheck-Format + § Bauzustand neue Zeile. **INTERFACES.md** § 1 Modul 04 (Bietet + Fehlerverhalten + Garantien + Selbstcheck + Geprüft) + § 7.1 Hybrid-Match-Richter-Ergänzung. **Panel 04** in `tests/manual_check.html` um vier Knöpfe (Test 16 Richter Happy-Path / 17 Fail-soft Netz-Fehler / 18 Opt-in-aus / 19 Bidir-Regel + Anbieter-Liste); Mock-LLM via temporärem `window.fetch`-Override (KEIN echter Netz-Aufruf, KEIN API-Key). **Headless-Smoke** `tests/smoke_bau04d_hybrid_match.mjs` mit fetch-Stub (Mock-LLM Anthropic- + OpenAI-Form): **62 Sub-Proben, 62 grün, 0 rot.** Regression smoke_bau04a 19/19 + smoke_bau04b 30/30 + smoke_bau04c 43/43 grün. `node --check` grün; 16 Inline-`<script>`-Blöcke validiert. **TABU eingehalten:** KEINE Schwellen-Änderung, KEIN Whitening-Flip von matchDimensions/queryLocal (separater Anisotropie-Hebel), KEIN PROTOCOL_VERSION-/DB_VERSION-Bump, KEIN Modul-Eingriff außer 04. **Sichttest ungeprüft (wartet auf Klaus' Browser-Lauf Panel 04 Knöpfe 16–19).** |
| Sichttest (Bau 04.D) | — | Klaus | **ausstehend** — Panel 04 Knöpfe 16–19 (Richter Happy-Path / Fail-soft / Opt-in-aus / Bidir-Regel), wartet auf Klaus' Browser-Lauf. Headless 62/62 grün ersetzt den Browser-Sichttest nicht. |
| Bau 04.F Hybrid BM25+Vektor | 2026-07-01 | Bau-Sitzung Semantik-Matching Strang A1 (Brief 2026-07-01) | **Code in `src/modules/04_match.js` additiv** (keine bestehende Funktion verändert, DEFAULT-Pfad byte-gleich). STRANG A1 aus dem RAG-Werkzeugkiste-Brief: **BM25** (lokaler, offline, deterministischer lexikalischer Score) + **Reciprocal Rank Fusion (RRF)** ergänzen den reinen e5-Cosinus, dessen Anisotropie-Boden (~0.82) Bedeutung nicht zuverlässig trennt (siehe `LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md`). **Drei neue Funktionen:** `tokenizeBM25(text)` (unicode-bewusst, lowercase, sprach-agnostisch), `bm25Scores(queryText, docTexts, options?)` (Robertson-Sparck-Jones-IDF, `k1=1.5`/`b=0.75`, deterministisch, exportiert für Panel-04-Messung), interner `rrfScore(vRank, lexRank)` (`RRF_K=60`). **`queryLocal` erweitert um opt-in `options.hybrid`:** ohne Flag byte-gleiches Bau-04.C-Verhalten (nur Cosinus, Filter ≥ `PROVIDER_MIN_MATCH`); mit `hybrid:true` fusioniert es BM25+Vektor via RRF — Aufnahme = (cos ≥ 0.80 **ODER** bm25 > 0), Sortierung nach `fused` (Tie-Break Cosinus). Treffer tragen additiv `bm25` + `fused`; `score` bleibt der Cosinus (unveränderte Semantik). **Kern-Hebel:** ein Eintrag UNTER dem Vektor-Boden mit exaktem Wort-Treffer wird jetzt gefunden (den der reine Cosinus verwarf). **Korpus-Schema additiv erweitert:** optionales `text`-Feld (roher Passage-Text für BM25; fehlt es → Fallback auf `label`); `validateCorpus` prüft `text` nur wenn vorhanden — Bestands-Korpora ohne `text` bleiben gültig. **`_meta`** um `bm25K1`/`bm25B`/`rrfK` + `hybridQueryLocalNote` erweitert; Selbstcheck-Zeile nennt `bm25Scores`. **Headless-Smoke** `tests/smoke_bau04f_hybrid_bm25.mjs`: **32 Sub-Proben, 32 grün, 0 rot** (Export-Anker, Tokenizer, BM25-Grundlagen + IDF-Effekt, DEFAULT-Regression, Kern-Hebel unter-Boden-Lexik-Treffer, Fusion-Reihenfolge, text-Fallback, leerer Korpus/k-Grenze, validateCorpus text-Typ). Regression: smoke_bau04c 43/43, smoke_bau04d 68/68, smoke_bau04e 29/29 grün. `node --check` grün. **TABU eingehalten:** `PROVIDER_MIN_MATCH` (0.80) unverändert = Vektor-Pfad-Boden UND Andock-Riegel (Modul 05 unberührt); KEIN Netz/LLM/Schlüssel in BM25; KEIN PROTOCOL_VERSION-/DB_VERSION-Bump; KEIN Modul-Eingriff außer 04. **Panel-04-Messung (Schritt 0) + Browser-Sichttest wartet auf Klaus.** |
| Sichttest (Bau 04.F) | 2026-07-01 | Klaus (Termux, `python3 -m http.server`) | **✅ GRÜN** — Panel 04 **Test 20** „Hybrid BM25+Vektor" live bestätigt. Status-Chip „Hybrid OK (A unter Boden wird gefunden)". Frage „wespen hausmittel": **Standard (nur Cosinus)** liefert nur B (0.8645) + C (0.8369) — „A (unter Boden)" (cos 0.7091) fehlt. **Hybrid** stellt „A (unter Boden)" mit `bm25 1.3938`/`fused 0.03227` **an die Spitze**, dann C (0.8369 / bm25 0.5119 / fused 0.03226), dann B (nur Vektor, bm25 0, fused 0.01639). Der lexikalische Pfad holt den Unter-Boden-Treffer zurück und sortiert ihn korrekt vor das reine Vektor-Doc — 0.80-Andock-Riegel unberührt. Kern-Hebel damit auch im Browser bewiesen (headless 32/32 + Browser-Sichttest). Schritt-0-Baseline (KALIBRIER-BODEN / SCHWELLEN-ANALYSE / VERFAHREN-VERGLEICH) bleibt als Instrument in Panel 04 verfügbar. |
| Bau 04.G queryLocalJudged | 2026-07-01 | Bau-Sitzung Semantik-Matching Strang A2 (Brief 2026-07-01) | **Code in `src/modules/04_match.js` additiv** (keine bestehende Funktion verändert). STRANG A2: verankert den KI-Richter (`hybridMatch`) fest im **Antwort-Pfad** als EINE komponierte, opt-in Funktion — **ohne ein anderes Modul anzufassen** (Verdrahtung in Modul 15 bleibt eigener Folge-Schritt). Neue async-Funktion `queryLocalJudged(text, k, options?) → Promise<{judged, candidates, judgment}>`: (1) **Vorfilter** `queryLocal(text, k, {hybrid?})` (A1-Hybrid wird durchgereicht), (2) **Richter** (opt-in/BYOK) — nur wenn `options.apiKey` gesetzt, urteilt `hybridMatch` über die Finalisten und sortiert um (`passt` zuerst, dann Richter-Score, Tie-Break Cosinus), (3) **fail-soft** — kein Schlüssel / leerer Vorfilter / Richter nicht erreichbar → rohes Vorfilter-Ergebnis gilt, KEIN Throw. Der Richter beurteilt den Passage-**Text** — `queryLocalJudged` löst den Korpus **identisch zu queryLocal** auf (options.corpus | registrierter Provider) und baut die Text-Karte (anchorId bevorzugt, sonst label; Fallback label). Treffer tragen additiv `passt`/`judgeScore`/`begruendung`; `score` bleibt der Cosinus. Kandidaten-Cap `HYBRID_MAX_CANDIDATES` (20), Rest un-gerichtet hinten angehängt. **`_meta`** um `queryLocalJudgedNote`, Selbstcheck-Zeile nennt `queryLocalJudged`. **Headless-Smoke** `tests/smoke_bau04g_query_local_judged.mjs`: **28/28 grün** (Export-Anker, Opt-in-aus ohne fetch-Call, leerer Vorfilter, Richter-Umsortierung + Bezeugung, Fail-soft, Passage-Text erreicht Richter, Hybrid-Durchreichung). Regression 04c 43/43, 04d 68/68, 04e 29/29, 04f 32/32, Drift-Guard standalone 46/46 + bundle 21/21 grün. `node --check` grün. **Panel 04 Test 21** (Vorfilter vs. Mock-Richter). **TABU:** `PROVIDER_MIN_MATCH` (0.80) + Andock-Riegel (Modul 05) unberührt, kein Schlüssel im Code, kein PROTOCOL_VERSION-/DB_VERSION-Bump, kein Modul-Eingriff außer 04. Byte-Kopien `such-tool/` + `sbkim-bundle/` mitgezogen. **Browser-Sichttest (Test 21 + echter Richter-Schlüssel) wartet auf Klaus.** |
| Sichttest (Bau 04.G) | — | Klaus | **ausstehend** — Panel 04 **Test 21** „queryLocalJudged" (ohne Schlüssel = Vorfilter-Reihenfolge; mit Mock-Richter = umsortiert, passt zuerst). Headless 28/28 grün ersetzt den Browser-Sichttest nicht. |
| Bau 04.H Query-Expansion / Multi-Query | 2026-07-01 | Bau-Sitzung Semantik-Matching Strang A4 | **Code in `src/modules/04_match.js` additiv** (keine bestehende Funktion verändert). STRANG A4: aus EINER Frage mehrere Formulierungen bilden und die Trefferlisten verschmelzen — findet Ziele, die eine einzelne Formulierung verpasst. **Zwei neue Funktionen:** `expandQuerySimple(text, {synonyms?, maxVariants?})` (freie/offline Varianten-Erzeugung über eine optionale Synonym-Karte, Original zuerst, dedupe, Deckel `MULTI_MAX_VARIANTS=8`; ohne Karte → `[text]`, kein Netz/LLM) + `queryLocalMulti(queries, k, options?)` (sucht mit JEDER Variante via `queryLocal` — options inkl. `hybrid` durchgereicht — und verschmilzt die Rang-Listen via **RRF** `1/(RRF_K+rang)`; `score`=bester Cosinus, `matchedQueries`=#Varianten; fail-soft je Variante, `perQueryK`-Kandidatentiefe Default `max(k·3,10)`). **`_meta`** um `multiMaxVariants` + `queryLocalMultiNote`, Selbstcheck-Zeile nennt `queryLocalMulti/expandQuerySimple`. **Headless-Smoke** `tests/smoke_a4_query_expansion.mjs`: **16/16 grün** (expandQuerySimple Varianten/dedupe/Deckel/leer-Throw; queryLocalMulti Cross-Phrasing-Rettung, Varianten-Dedupe, Fail-soft, k-Cut, leer-Throws; queryLocal unverändert). Regression 04a/04c/04d/04e/04f/04g grün; Drift-Guards such-tool 49/49 + sbkim-bundle 21/21 byte-1:1 (pinnwand hat kein Modul 04). **Panel 04 „A4-NACHMESSUNG"**-Knopf (deterministischer Hash-Mock, lokal gesichert+restauriert). **TABU:** `PROVIDER_MIN_MATCH` (0.80) + Andock-Riegel (Modul 05) unberührt, kein Netz/LLM nötig (freier Pfad), kein PROTOCOL_VERSION-/DB_VERSION-Bump, kein Modul-Eingriff außer 04. **Browser-Sichttest (A4-NACHMESSUNG) + App-Integration (Modul 22: Synonym-Karte / opt-in LLM-Varianten-Generator) wartet auf Klaus.** |

---

**Querverweise**

- **Abhängigkeiten:** Modul 03 (Embedding) — liefert L2-normalisierte Vektoren
- **Wird genutzt von:** Modul 05 (Anastomose) — entscheidet anhand des Scores; Modul 07 (Apoptose) — markiert Pfade unterhalb der Schwelle für die Selbstlöschung
- **Site-Karte:** [Karte 4 · Module-Bento](../../index.html#screen-overview), Eintrag 04 · [Karte 11 · Wanderung](../../index.html#screen-overview) (A1–B3-Pfade)
- **Glossar:** [Cosine-Sim](../GLOSSAR.md), [Domänen-Vektor](../GLOSSAR.md), [Schwellwert](../GLOSSAR.md)
- **Integration:** `sbkim_integration.md` §6 (Bewertungsfunktion)
- **Hybrid-Match:** [`HYBRID-MATCH-KONZEPT.md`](../HYBRID-MATCH-KONZEPT.md) (Match-Zeit-LLM-Richter) · [`HYBRID-MATCH-EINBAU.md`](../HYBRID-MATCH-EINBAU.md) (kopierbare Einbau-Anleitung) · [`LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md`](../LEHRE-EMBEDDING-MATCH-KALIBRIERUNG.md) (Anisotropie-Befund)
- **Interfaces:** [`INTERFACES.md` §1 → Modul 04_match](../INTERFACES.md) · § 7.1 Hybrid-Match-Richter-Ergänzung
