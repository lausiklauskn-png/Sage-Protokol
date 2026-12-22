// Headless smoke test für Bau 22 — Modul 22 Such-Widget (window.SbkimSearchWidget).
// Run mit `node tests/smoke_bau22_such_widget.mjs`. KEIN echtes DOM/Mic/Netz —
// Minimal-DOM-Stub (analog smoke_bau17), localStorage-Stub, gestubbte
// window.SbkimMatch / window.SbkimSpeech. Geprüft werden die Widget-Logik-
// Eigenschaften:
//   - Surface-Anker + _meta,
//   - Self-Mount in <body>, klein (collapsed) Default,
//   - expand/collapse/show/hide + localStorage-Persistenz,
//   - UX-Erhalt: Textfeld wird beim Treffer-Re-Render NICHT geleert,
//   - EU-Politik frei/bindend (Chip-Wechsel + euOnly an hybridMatch),
//   - komponierte Suche: alle sechs Modi (modul-04-fehlt / vorfilter-leer /
//     nur-vorfilter / richter / fail-soft-vorfilter / vorfilter-fehler),
//   - setCorpus reicht an SbkimMatch durch,
//   - Spracheingabe fail-soft (Modul 21 fehlt) + Browser-Pfad (Text anhängen),
//   - Drag persistiert Position,
//   - init() mit ungültiger euPolicy → sync Throw.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");

// ---- Minimal-DOM-Stub ----

function makeStubElement(tagName, doc) {
  const el = {
    tagName: tagName.toUpperCase(),
    nodeType: 1,
    id: "",
    textContent: "",
    value: "",
    type: "",
    children: [],
    parentNode: null,
    _attributes: {},
    _classes: new Set(),
    _listeners: {},
    style: {},
    _ownerDoc: doc,
  };
  el.classList = {
    add: (...names) => names.forEach(n => el._classes.add(n)),
    remove: (...names) => names.forEach(n => el._classes.delete(n)),
    contains: (n) => el._classes.has(n),
    toggle: (n) => { if (el._classes.has(n)) el._classes.delete(n); else el._classes.add(n); },
  };
  Object.defineProperty(el, "className", {
    get: () => Array.from(el._classes).join(" "),
    set: (v) => { el._classes.clear(); if (typeof v === "string") v.split(/\s+/).filter(Boolean).forEach(c => el._classes.add(c)); },
  });
  el.setAttribute = (k, v) => { el._attributes[k] = String(v); if (k === "id") el.id = String(v); };
  el.getAttribute = (k) => Object.prototype.hasOwnProperty.call(el._attributes, k) ? el._attributes[k] : null;
  el.removeAttribute = (k) => { delete el._attributes[k]; };
  el.appendChild = (child) => {
    if (child.parentNode) {
      const idx = child.parentNode.children.indexOf(child);
      if (idx >= 0) child.parentNode.children.splice(idx, 1);
    }
    el.children.push(child); child.parentNode = el; return child;
  };
  el.removeChild = (child) => {
    const idx = el.children.indexOf(child);
    if (idx >= 0) { el.children.splice(idx, 1); child.parentNode = null; }
    return child;
  };
  el.addEventListener = (type, cb) => {
    if (!el._listeners[type]) el._listeners[type] = [];
    el._listeners[type].push(cb);
  };
  el.removeEventListener = (type, cb) => {
    if (!el._listeners[type]) return;
    const i = el._listeners[type].indexOf(cb);
    if (i >= 0) el._listeners[type].splice(i, 1);
  };
  el.dispatchEvent = (ev) => {
    const arr = (el._listeners[ev.type] || []).slice();
    for (const cb of arr) { try { cb(ev); } catch (err) { console.error("listener threw", err); } }
    return true;
  };
  el.click = () => el.dispatchEvent({ type: "click", target: el, stopPropagation: () => {} });
  el.focus = () => {};
  el.querySelector = (sel) => queryFirst(el, sel);
  el.querySelectorAll = (sel) => queryAll(el, sel);
  el.contains = (other) => { let p = other; while (p) { if (p === el) return true; p = p.parentNode; } return false; };
  el.getBoundingClientRect = () => ({ left: 100, top: 100, right: 320, bottom: 200, width: 220, height: 100, x: 100, y: 100 });
  el.setPointerCapture = () => {};
  el.releasePointerCapture = () => {};
  Object.defineProperty(el, "innerHTML", { get: () => "", set: (v) => { if (v === "") el.children.length = 0; } });
  Object.defineProperty(el, "firstChild", { get: () => el.children[0] || null });
  return el;
}

function matchSelector(el, sel) {
  if (sel.startsWith("#")) return el.id === sel.slice(1);
  if (sel.startsWith(".")) return el._classes.has(sel.slice(1));
  return el.tagName === sel.toUpperCase();
}
function walkAll(el, cb) { if (cb(el) === false) return; for (const c of el.children) walkAll(c, cb); }
function queryFirst(root, sel) {
  let found = null;
  walkAll(root, (el) => { if (found) return false; if (el !== root && matchSelector(el, sel)) { found = el; return false; } return true; });
  return found;
}
function queryAll(root, sel) { const out = []; walkAll(root, (el) => { if (el !== root && matchSelector(el, sel)) out.push(el); }); return out; }

function makeStubDocument() {
  const doc = { nodeType: 9 };
  doc.createElement = (tag) => makeStubElement(tag, doc);
  doc.createTextNode = (str) => { const t = makeStubElement("#text", doc); t.nodeType = 3; t.textContent = String(str); return t; };
  doc.body = makeStubElement("body", doc);
  doc.head = makeStubElement("head", doc);
  doc.documentElement = makeStubElement("html", doc);
  doc.documentElement.appendChild(doc.head);
  doc.documentElement.appendChild(doc.body);
  doc.querySelector = (sel) => queryFirst(doc.documentElement, sel);
  doc.getElementById = (id) => queryFirst(doc.documentElement, "#" + id);
  doc.addEventListener = () => {};
  doc.readyState = "complete";
  return doc;
}

function makeStubLocalStorage() {
  const store = new Map();
  return {
    getItem: (k) => store.has(k) ? store.get(k) : null,
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); },
    clear: () => { store.clear(); },
    _dump: () => Object.fromEntries(store),
  };
}

// ---- Global-Stub + Modul laden ----

const stub = {};
stub.document = makeStubDocument();
stub.localStorage = makeStubLocalStorage();
stub.innerWidth = 1024;
stub.innerHeight = 768;
stub.crypto = globalThis.crypto; // Node WebCrypto (PBKDF2 + AES-GCM) für den Tresor
stub.console = console;
stub.setTimeout = setTimeout;
stub.clearTimeout = clearTimeout;
stub.MutationObserver = undefined; // body existiert sofort, Observer nicht nötig
// Window-Event-System (für den Splitscreen-Fix: resize/orientationchange).
stub._listeners = {};
stub.addEventListener = (type, cb) => { (stub._listeners[type] = stub._listeners[type] || []).push(cb); };
stub.removeEventListener = (type, cb) => {
  const a = stub._listeners[type]; if (!a) return; const i = a.indexOf(cb); if (i >= 0) a.splice(i, 1);
};
stub.dispatchEvent = (ev) => { (stub._listeners[ev.type] || []).slice().forEach(cb => { try { cb(ev); } catch (e) { console.error(e); } }); return true; };
globalThis.window = stub;

const src = readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8");
new Function("global", "window", "globalThis", "console", src)(stub, stub, stub, console);

const W = stub.SbkimSearchWidget;

// ---- Mock Modul 04 + 21 ----

function mountMatch(behavior) {
  // behavior: "fehlt" | "leer" | "treffer" | "wirft"
  if (behavior === "fehlt") { delete stub.SbkimMatch; return; }
  stub.SbkimMatch = {
    _corpus: null,
    setLocalCorpus(c) { this._corpus = c; },
    async queryLocal(text, k, options) {
      if (behavior === "wirft") { const e = new Error("Modul 03 fehlt"); e.name = "EmbeddingNotAvailableError"; throw e; }
      if (behavior === "leer") return [];
      // Echo: Top-2 des übergebenen Korpus mit absteigenden Scores (so klappt
      // die Quellen-Rückzuordnung in queryCorpus).
      const corpus = (options && options.corpus) || [];
      return corpus.slice(0, 2).map((c, i) => ({ label: c.label, score: 0.9 - i * 0.05, anchorId: c.anchorId }));
    },
    _lastHybridOpts: null,
    async hybridMatch(query, candidates, opts) {
      this._lastHybridOpts = opts;
      if (behavior === "richter-failsoft") {
        return { available: false, reason: "API HTTP 429" };
      }
      if (behavior === "ausgeschlossen") {
        // Bau 04.J: der zweite Kandidat trug eine Anweisung an eine KI und ging nicht an die KI.
        return {
          available: true,
          verdicts: candidates.map((c, i) => (i === 0
            ? { label: c.label, anchorId: c.anchorId, passt: true, score: 0.95, begruendung: "passt direkt" }
            : { label: c.label, anchorId: c.anchorId, passt: false, score: 0, sicherheit: "gefahr",
                begruendung: "Anweisung an eine KI im Text — nicht an die KI gegeben.", ausgeschlossen: "ki-anweisung" })),
          attestation: { kind: "sbkim-hybrid-match-judgment", version: 1 },
        };
      }
      // Erster Kandidat passt, Rest nicht — behält label/anchorId der Kandidaten.
      return {
        available: true,
        verdicts: candidates.map((c, i) => ({
          label: c.label, anchorId: c.anchorId, passt: i === 0,
          score: 0.95 - i * 0.1, begruendung: i === 0 ? "passt direkt" : "passt nicht",
        })),
        attestation: { kind: "sbkim-hybrid-match-judgment", version: 1 },
      };
    },
  };
}

const APP_CORPUS = [
  { label: "Lasagne", text: "Nudelauflauf", passageVec: new Float32Array(384), anchorId: "r1" },
  { label: "Tomatensuppe", text: "Suppe", passageVec: new Float32Array(384), anchorId: "r2" },
];
const NODE_CORPUS = [
  { label: "Mein-Mixarium", text: "Cocktails Drinks", passageVec: new Float32Array(384), anchorId: "https://mix" },
];

// ---- Test-Harness ----

const results = [];
function record(probe, expected, actual, ok) { results.push({ probe, expected: String(expected), actual: String(actual), ok }); }
function eq(probe, expected, actual) { record(probe, expected, actual, expected === actual); }

async function run() {
  // ---- Probe 1: Surface + _meta ----
  for (const fn of ["init", "show", "hide", "isVisible", "expand", "collapse",
    "isExpanded", "getPosition", "setCorpus", "search"]) {
    record("Probe 1: " + fn + " exportiert", "function", typeof W[fn], typeof W[fn] === "function");
  }
  eq("Probe 1: _meta.euPolicy Default", "frei", W._meta.euPolicy);
  eq("Probe 1: _meta.coupled Increment 1", "false", String(W._meta.coupled));
  eq("Probe 1: _meta.widgetMounted vor init", "false", String(W._meta.widgetMounted));

  // ---- Probe 2: init mountet collapsed ----
  await W.init();
  eq("Probe 2: widgetMounted nach init", "true", String(W._meta.widgetMounted));
  eq("Probe 2: Default collapsed (nicht expanded)", "false", String(W.isExpanded()));
  eq("Probe 2: sichtbar nach init", "true", String(W.isVisible()));
  const root = stub.document.getElementById("sbkim-search-widget");
  record("Probe 2: Widget-Root in body", "true", String(!!root), !!root);
  eq("Probe 2: data-state collapsed", "collapsed", root.getAttribute("data-state"));

  // ---- Probe 3: expand/collapse ----
  W.expand();
  eq("Probe 3: expand → isExpanded", "true", String(W.isExpanded()));
  eq("Probe 3: data-state expanded", "expanded", root.getAttribute("data-state"));
  eq("Probe 3: localStorage state persistiert", "expanded", stub.localStorage.getItem("sbkim_search_widget_state"));
  W.collapse();
  eq("Probe 3: collapse → isExpanded false", "false", String(W.isExpanded()));

  // ---- Probe 4: hide/show + Persistenz ----
  W.hide();
  eq("Probe 4: hide → isVisible false", "false", String(W.isVisible()));
  eq("Probe 4: localStorage visible=false", "false", stub.localStorage.getItem("sbkim_search_widget_visible"));
  W.show();
  eq("Probe 4: show → isVisible true", "true", String(W.isVisible()));

  // ---- Probe 5: EU-Politik-Chip-Wechsel ----
  const chip = queryFirst(root, ".sbkim-sw-euchip");
  record("Probe 5: EU-Chip existiert", "true", String(!!chip), !!chip);
  chip.dispatchEvent({ type: "click", target: chip, stopPropagation: () => {} });
  eq("Probe 5: Chip-Klick → bindend", "bindend", W._meta.euPolicy);
  chip.dispatchEvent({ type: "click", target: chip, stopPropagation: () => {} });
  eq("Probe 5: Chip-Klick zurück → frei", "frei", W._meta.euPolicy);

  // ---- Probe 5b: KI-Richter-Anbieter-Auswahl (Gemini & Co.) + EU-Politik-Filter ----
  const richterProv = queryFirst(root, ".sbkim-sw-richterprov");
  record("Probe 5b: Richter-Anbieter-Select existiert", "true", String(!!richterProv), !!richterProv);
  const provIds = () => (richterProv ? richterProv.children.map((o) => o.value) : []);
  record("Probe 5b: Gemini wählbar (frei)", "true", String(provIds().includes("gemini")), provIds().includes("gemini"));
  record("Probe 5b: OpenRouter wählbar (frei)", "true", String(provIds().includes("openrouter")), provIds().includes("openrouter"));
  record("Probe 5b: Schlüsselfeld existiert", "true",
    String(!!queryFirst(root, ".sbkim-sw-richterkey")), !!queryFirst(root, ".sbkim-sw-richterkey"));
  record("Probe 5b: Modellfeld existiert", "true",
    String(!!queryFirst(root, ".sbkim-sw-richtermodel")), !!queryFirst(root, ".sbkim-sw-richtermodel"));
  chip.dispatchEvent({ type: "click", target: chip, stopPropagation: () => {} }); // → bindend
  record("Probe 5b: EU-bindend → kein Gemini", "true", String(!provIds().includes("gemini")), !provIds().includes("gemini"));
  record("Probe 5b: EU-bindend → Mistral (EU) bleibt", "true", String(provIds().includes("mistral")), provIds().includes("mistral"));
  chip.dispatchEvent({ type: "click", target: chip, stopPropagation: () => {} }); // → frei zurück
  record("Probe 5b: zurück frei → Gemini wieder wählbar", "true", String(provIds().includes("gemini")), provIds().includes("gemini"));

  // App-Korpus für die Such-Proben setzen (Default-Bereich = app).
  mountMatch("treffer");
  W.setCorpus(APP_CORPUS);

  // ---- Probe 6: nur App-Bereich + kein Modul 04 → modul-04-fehlt ----
  mountMatch("fehlt");
  await W.init({ areas: { app: true, knoten: false, internet: false }, richter: false });
  let res = await W.search("lasagne");
  eq("Probe 6: ohne Modul 04 → modul-04-fehlt", "modul-04-fehlt", res.mode);
  eq("Probe 6: treffer leer", "0", String(res.treffer.length));

  // ---- Probe 7: leerer Korpus-Treffer → leer ----
  mountMatch("leer");
  res = await W.search("nichtsfindbar");
  eq("Probe 7: leeres Ergebnis → leer", "leer", res.mode);

  // ---- Probe 8: App-Suche ohne Richter → semantisch, Treffer mit Quelle app ----
  mountMatch("treffer");
  res = await W.search("lasagne");
  eq("Probe 8: ohne Richter → semantisch", "semantisch", res.mode);
  eq("Probe 8: 2 semantische Treffer", "2", String(res.treffer.length));
  eq("Probe 8: Quelle app", "app", res.treffer[0].source);

  // ---- Probe 9: Richter AN + Key → richter ----
  mountMatch("treffer");
  await W.init({ apiKey: "test-key", provider: "mistral", queryLabel: "Sage", richter: true });
  eq("Probe 9: _meta.hasApiKey", "true", String(W._meta.hasApiKey));
  eq("Probe 9: _meta.richterOn", "true", String(W._meta.richterOn));
  res = await W.search("lasagne");
  eq("Probe 9: Richter an + Key → richter", "richter", res.mode);
  eq("Probe 9: nur passende Treffer (1)", "1", String(res.treffer.length));
  eq("Probe 9: Top-Treffer Lasagne", "Lasagne", res.treffer[0].label);
  eq("Probe 9: Quelle bleibt app", "app", res.treffer[0].source);
  record("Probe 9: attestation vorhanden", "true", String(!!res.attestation), !!res.attestation);

  // ---- Probe 10: Richter-Schalter AUS → trotz Key nur semantisch (gratis) ----
  await W.init({ richter: false });
  res = await W.search("lasagne");
  eq("Probe 10: Richter aus → semantisch trotz Key", "semantisch", res.mode);

  // ---- Probe 11: euOnly an hybridMatch (frei → false, bindend → true) ----
  await W.init({ richter: true });
  await W.search("lasagne");
  eq("Probe 11: euPolicy frei → euOnly false", "false", String(stub.SbkimMatch._lastHybridOpts.euOnly));
  await W.init({ euPolicy: "bindend" });
  await W.search("lasagne");
  eq("Probe 11: euPolicy bindend → euOnly true", "true", String(stub.SbkimMatch._lastHybridOpts.euOnly));
  await W.init({ euPolicy: "frei" }); // zurück

  // ---- Probe 12: Richter fail-soft → fällt auf semantisch zurück ----
  mountMatch("richter-failsoft");
  res = await W.search("lasagne");
  eq("Probe 12: Richter nicht verfügbar → semantisch (Fallback)", "semantisch", res.mode);
  eq("Probe 12: semantische Treffer bleiben (2)", "2", String(res.treffer.length));
  record("Probe 12: reason gesetzt", "true", String(!!res.reason), !!res.reason);

  // ---- Probe 12b: Bau 04.J — ein ausgeschlossener Treffer steht markiert da ----
  mountMatch("ausgeschlossen");
  res = await W.search("lasagne");
  eq("Probe 12b: Richter-Urteil", "richter", res.mode);
  eq("Probe 12b: der ausgeschlossene verschwindet NICHT (2 Zeilen)", "2", String(res.treffer.length));
  eq("Probe 12b: er steht am Ende, markiert", "ki-anweisung", String(res.treffer[1] && res.treffer[1].ausgeschlossen));
  eq("Probe 12b: die Zahl der ausgeschlossenen", "1", String(res.ausgeschlossen));
  // gezeichnet wird erst über den Suchknopf (runAndRender), nicht über W.search
  const goBtn = queryFirst(root, ".sbkim-sw-search");
  queryFirst(root, ".sbkim-sw-input").value = "lasagne";
  goBtn.dispatchEvent({ type: "click", target: goBtn, stopPropagation: () => {} });
  for (let w = 0; w < 50 && !queryAll(root, ".sbkim-sw-result").some((e) => e.getAttribute("data-ausgeschlossen")); w++) {
    await new Promise((r) => setTimeout(r, 20));
  }
  const ausRow = queryAll(root, ".sbkim-sw-result").find((e) => e.getAttribute("data-ausgeschlossen") === "ki-anweisung");
  record("Probe 12b: die Zeile trägt data-ausgeschlossen", "true", String(!!ausRow), !!ausRow);
  const ausTitel = ausRow ? queryFirst(ausRow, ".sbkim-sw-result-title") : null;
  record("Probe 12b: ohne Link, mit ⚠ im Titel", "true", ausTitel && ausTitel.textContent,
    !!ausTitel && /^⚠ /.test(ausTitel.textContent) && !queryFirst(ausRow, ".sbkim-sw-result-link"));
  const hint12b = queryFirst(root, ".sbkim-sw-hint");
  record("Probe 12b: der Hinweis nennt den Ausschluss", "true",
    hint12b && hint12b.textContent, !!hint12b && /nicht an die KI gegeben/.test(hint12b.textContent));

  // ---- Probe 13: queryLocal wirft → App-Bereich fängt ab → leer (kein Throw) ----
  mountMatch("wirft");
  await W.init({ richter: false });
  let threw = false;
  try { res = await W.search("lasagne"); } catch (e) { threw = true; }
  record("Probe 13: queryLocal-Throw wird gefangen", "false", String(threw), threw === false);
  eq("Probe 13: → leer (App-Bereich fail-soft)", "leer", res.mode);

  // ---- Probe 14: setCorpus + _meta ----
  mountMatch("treffer");
  W.setCorpus(APP_CORPUS);
  eq("Probe 14: _meta.corpusSize", "2", String(W._meta.corpusSize));
  record("Probe 14: an SbkimMatch durchgereicht", "true", String(stub.SbkimMatch._corpus && stub.SbkimMatch._corpus.length === 2),
    stub.SbkimMatch._corpus && stub.SbkimMatch._corpus.length === 2);

  // ---- Probe 14b: UX-Erhalt — Re-Render der Treffer leert das Feld NICHT ----
  const input = queryFirst(root, ".sbkim-sw-input");
  input.value = "mein gesprochener text";
  input.dispatchEvent({ type: "input", target: input });
  await W.search("lasagne");
  eq("Probe 14b: Textfeld-Wert bleibt nach Treffer-Render", "mein gesprochener text", input.value);

  // ---- Probe 15: Spracheingabe fail-soft (Modul 21 fehlt → Hinweis, kein Throw) ----
  delete stub.SbkimSpeech;
  const voiceBtn = queryFirst(root, ".sbkim-sw-voice");
  let voiceThrew = false;
  try { voiceBtn.dispatchEvent({ type: "click", target: voiceBtn, stopPropagation: () => {} }); } catch (e) { voiceThrew = true; }
  record("Probe 15: Sprach-Klick ohne Modul 21 wirft nicht", "false", String(voiceThrew), voiceThrew === false);
  const hint = queryFirst(root, ".sbkim-sw-hint");
  record("Probe 15: Hinweis gesetzt", "true", String(/Modul 21/.test(hint.textContent)), /Modul 21/.test(hint.textContent));

  // ---- Probe 15c: OCR-Knopf (Strang B2) gerendert + fail-soft ohne Modul 24 ----
  delete stub.SbkimOcr;
  const ocrBtn = queryFirst(root, ".sbkim-sw-ocr");
  record("Probe 15c: OCR-Knopf gerendert", "true", String(!!ocrBtn), !!ocrBtn);
  let ocrThrew = false;
  try { if (ocrBtn) ocrBtn.dispatchEvent({ type: "click", target: ocrBtn, stopPropagation: () => {} }); } catch (e) { ocrThrew = true; }
  record("Probe 15c: OCR-Klick ohne Modul 24 wirft nicht", "false", String(ocrThrew), ocrThrew === false);
  const ocrHint = queryFirst(root, ".sbkim-sw-hint");
  record("Probe 15c: OCR-Hinweis (Modul 24) gesetzt", "true", String(/Modul 24/.test(ocrHint.textContent)), /Modul 24/.test(ocrHint.textContent));

  // ---- Probe 16: Spracheingabe Browser-Pfad hängt Text ans Feld ----
  input.value = "anfang";
  stub.SbkimSpeech = {
    pickEngine: () => "browser",
    isBrowserSupported: () => true,
    getLanguages: () => [["de-DE", "Deutsch"]],
    speechErrorHint: (e) => "Hinweis",
    makeBrowserRecognizer: (opts) => ({
      start: () => { opts.onResult("erkannt"); },
      stop: () => {},
    }),
  };
  voiceBtn.dispatchEvent({ type: "click", target: voiceBtn, stopPropagation: () => {} });
  record("Probe 16: erkannter Text angehängt (Erhalt)", "true",
    String(input.value === "anfang erkannt"), input.value === "anfang erkannt");

  // ---- Probe 17: Drag persistiert Position ----
  stub.localStorage.removeItem("sbkim_search_widget_position");
  root.dispatchEvent({ type: "pointerdown", target: root, pointerId: 1, clientX: 100, clientY: 100 });
  root.dispatchEvent({ type: "pointermove", target: root, pointerId: 1, clientX: 180, clientY: 220 });
  root.dispatchEvent({ type: "pointerup", target: root, pointerId: 1, clientX: 180, clientY: 220 });
  const posRaw = stub.localStorage.getItem("sbkim_search_widget_position");
  record("Probe 17: Position persistiert nach Drag", "true", String(!!posRaw), !!posRaw);
  const pos = W.getPosition();
  record("Probe 17: getPosition liefert Free-Koordinaten", "true",
    String(typeof pos.x === "number" && pos.x !== null), typeof pos.x === "number" && pos.x !== null);

  // ---- Probe 18: init mit ungültiger euPolicy → sync Throw ----
  let initThrew = false;
  try { W.init({ euPolicy: "halbeu" }); } catch (e) { initThrew = e.name === "InvalidEuPolicyError"; }
  record("Probe 18: init('halbeu') wirft InvalidEuPolicyError", "true", String(initThrew), initThrew === true);

  // ---- Probe 19: Whitespace-Text → leer (kein Throw) ----
  mountMatch("treffer");
  res = await W.search("   ");
  eq("Probe 19: Whitespace-Text → leer", "leer", res.mode);

  // ---- Probe 20: kein Bereich gewählt → leer + Hinweis ----
  await W.init({ areas: { app: false, knoten: false, internet: false } });
  res = await W.search("lasagne");
  eq("Probe 20: kein Bereich → leer", "leer", res.mode);
  record("Probe 20: Hinweis gesetzt", "true", String(!!res.reason), !!res.reason);
  await W.init({ areas: { app: true } }); // app zurück an

  // ---- Probe 21: Knoten-Bereich — eigener Korpus, Quelle knoten ----
  mountMatch("treffer");
  await W.init({ areas: { app: false, knoten: true, internet: false }, nodeCorpus: NODE_CORPUS, richter: false });
  eq("Probe 21: _meta.nodeCorpusSize", "1", String(W._meta.nodeCorpusSize));
  res = await W.search("cocktail");
  eq("Probe 21: Knoten-Suche → semantisch", "semantisch", res.mode);
  eq("Probe 21: Quelle knoten", "knoten", res.treffer[0].source);

  // ---- Probe 21b: hängende Live-Frage blockiert die Suche NICHT (lokale Treffer sofort) ----
  // Regression-Schutz (2026-06-28): vor dem Fix wartete die Knoten-Suche bis zu
  // 5 min und zeigte nichts. Jetzt kommen die lokalen Treffer sofort; eine nie-
  // auflösende queryNode wird im Hintergrund gefeuert, blockiert aber nichts und
  // liefert (mangels Antwort) auch nichts über onLive nach.
  const NODE_CORPUS_LIVE = [
    { label: "Mein-Mixarium", text: "Cocktails Drinks", passageVec: new Float32Array(384),
      anchorId: "https://mix", nodeId: "node-mix-1" },
  ];
  mountMatch("treffer");
  let hangCalled = false;
  let hangDelivered = null;
  await W.init({ areas: { app: false, knoten: true, internet: false }, nodeCorpus: NODE_CORPUS_LIVE,
    richter: false, queryNode: function () { hangCalled = true; return new Promise(function () {}); } });
  res = await W.search("cocktail", function (rows) { hangDelivered = rows; });
  eq("Probe 21b: hängende Live-Frage blockiert nicht → semantisch", "semantisch", res.mode);
  eq("Probe 21b: lokaler Knoten-Treffer sofort da", "1", String(res.treffer.length));
  eq("Probe 21b: Quelle knoten", "knoten", res.treffer[0].source);
  eq("Probe 21b: Live-Frage im Hintergrund versucht", "true", String(hangCalled));
  eq("Probe 21b: nichts nachgereicht (hängt)", "null", String(hangDelivered));

  // ---- Probe 21c: späte Live-Antwort wird über onLive NACHGEREICHT ----
  // Beweist den progressiven Pfad: lokale Treffer sofort, Live-Antwort des Knotens
  // kommt (auch verzögert) und wird per onLive zum Nachmischen geliefert.
  mountMatch("treffer");
  let delivered = null;
  await W.init({ areas: { app: false, knoten: true, internet: false }, nodeCorpus: NODE_CORPUS_LIVE,
    richter: false, queryNode: function () {
      return new Promise(function (r) { setTimeout(function () {
        r([{ label: "Live-Treffer vom Knoten", score: 0.91, anchorId: "https://mix/live" }]); }, 20); });
    } });
  res = await W.search("cocktail", function (rows) { delivered = rows; });
  eq("Probe 21c: lokaler Treffer sofort (vor Live)", "1", String(res.treffer.length));
  await new Promise(function (r) { setTimeout(r, 80); });   // auf die späte Live-Antwort warten
  eq("Probe 21c: Live-Antwort nachgereicht", "Live-Treffer vom Knoten",
     String(delivered && delivered[0] && delivered[0].label));
  eq("Probe 21c: nachgereichter Treffer als live markiert", "true",
     String(!!(delivered && delivered[0] && delivered[0].live)));

  // ---- Probe 21d: Knoten-Treffer bekommt eine Öffnen-URL aus anchorId ----
  // Klaus' Befund 2026-06-28: Detail-Karte zeigte kein „↗ Seite öffnen", weil der
  // Link im anchorId steckt (url war null). Jetzt leitet queryCorpus die url aus
  // einem externen anchorId ab → Zeilen-Link + Detail-Karte + Merkliste haben ihn.
  mountMatch("treffer");
  await W.init({ areas: { app: false, knoten: true, internet: false }, nodeCorpus: NODE_CORPUS_LIVE, richter: false });
  res = await W.search("cocktail");
  eq("Probe 21d: Knoten-Treffer hat Öffnen-URL aus anchorId", "https://mix", String(res.treffer[0].url));
  eq("Probe 21d: anchorId bleibt erhalten", "https://mix", String(res.treffer[0].anchorId));

  // ---- Probe 21e: interner App-Anker bekommt KEINE Öffnen-URL ----
  mountMatch("treffer");
  W.setCorpus([{ label: "Modul 06", text: "Heterokaryose Zellkerne", passageVec: new Float32Array(384), anchorId: "modul-06" }]);
  await W.init({ areas: { app: true, knoten: false, internet: false }, richter: false });
  res = await W.search("modul");
  eq("Probe 21e: interner App-Anker → keine Öffnen-URL", "null", String(res.treffer[0].url));
  eq("Probe 21e: anchorId (intern) bleibt erhalten", "modul-06", String(res.treffer[0].anchorId));

  // ---- Probe 22: Internet-Bereich ohne SearXNG-URL → webLink (neuer Tab) ----
  await W.init({ areas: { app: false, knoten: false, internet: true } });
  res = await W.search("lasagne rezept");
  record("Probe 22: webLink vorhanden", "true", String(!!(res.webLink && res.webLink.url)), !!(res.webLink && res.webLink.url));
  record("Probe 22: webLink-URL ist DuckDuckGo", "true",
    String(/duckduckgo/.test(res.webLink.url)), /duckduckgo/.test(res.webLink.url));
  eq("Probe 22: _meta.hasSearxng false", "false", String(W._meta.hasSearxng));

  // ---- Probe 23: Internet-Bereich mit SearXNG-URL → fetch + embed + Quelle internet ----
  let fetchCalled = false, embedCalled = false;
  stub.fetch = async (url) => {
    fetchCalled = true;
    return { ok: true, status: 200, json: async () => ({ results: [
      { title: "Lasagne Rezept", url: "https://ex.com/1", content: "Nudelauflauf Klassiker" },
      { title: "Tomatensuppe", url: "https://ex.com/2", content: "Suppe" },
    ] }) };
  };
  stub.SbkimEmbedding = { embedPassageBatch: async (texts) => { embedCalled = true; return texts.map(() => new Float32Array(384)); } };
  mountMatch("treffer");
  await W.init({ areas: { app: false, knoten: false, internet: true }, searxngUrl: "https://my.searxng", richter: false });
  eq("Probe 23: _meta.hasSearxng true", "true", String(W._meta.hasSearxng));
  res = await W.search("lasagne");
  record("Probe 23: fetch aufgerufen", "true", String(fetchCalled), fetchCalled);
  record("Probe 23: embed aufgerufen", "true", String(embedCalled), embedCalled);
  eq("Probe 23: Internet-Treffer → semantisch", "semantisch", res.mode);
  eq("Probe 23: Quelle internet", "internet", res.treffer[0].source);
  record("Probe 23: Treffer trägt URL", "true", String(!!res.treffer[0].url), !!res.treffer[0].url);
  delete stub.SbkimEmbedding;

  // ---- Probe 24: prepareCorpus lazy/einmalig/Cache (App-Bereich) ----
  mountMatch("treffer");
  let prepCalls = 0;
  await W.init({ areas: { app: true, knoten: false, internet: false }, richter: false,
    prepareCorpus: async function () { prepCalls++; return APP_CORPUS; } });
  res = await W.search("lasagne");
  eq("Probe 24: prepareCorpus genau 1× gerufen", "1", String(prepCalls));
  eq("Probe 24: corpusReady nach Suche true", "true", String(W._meta.corpusReady));
  res = await W.search("lasagne nochmal");
  eq("Probe 24: zweite Suche gecacht (1×)", "1", String(prepCalls));

  // ---- Probe 25: Tap auf die Blase (pointerup OHNE Move) öffnet im Ruhezustand ----
  // Regression-Schutz für Klaus' Befund 2026-06-21: setPointerCapture unterdrückte
  // auf Touch das click-Event → Blase ließ sich nicht wieder antippen. Fix: Tap im
  // pointerup behandeln.
  W.collapse();
  eq("Probe 25: collapse → isExpanded false", "false", String(W.isExpanded()));
  const root2 = stub.document.getElementById("sbkim-search-widget");
  root2.dispatchEvent({ type: "pointerdown", target: root2, pointerId: 7, clientX: 50, clientY: 50 });
  root2.dispatchEvent({ type: "pointerup", target: root2, pointerId: 7, clientX: 50, clientY: 50 });
  eq("Probe 25: Tap (pointerup ohne Move) öffnet das Panel", "true", String(W.isExpanded()));

  // ---- Probe 26: echter Drag (mit Move) öffnet NICHT (nur verschieben) ----
  W.collapse();
  root2.dispatchEvent({ type: "pointerdown", target: root2, pointerId: 8, clientX: 50, clientY: 50 });
  root2.dispatchEvent({ type: "pointermove", target: root2, pointerId: 8, clientX: 140, clientY: 160 });
  root2.dispatchEvent({ type: "pointerup", target: root2, pointerId: 8, clientX: 140, clientY: 160 });
  eq("Probe 26: Drag (mit Move) öffnet NICHT", "false", String(W.isExpanded()));

  // ---- Probe 27: Netz-Karte KOPIERT die Frage (öffnet NICHT, Klaus 2026-06-22) ----
  // Direkt-Öffnen würde die PWA in den Hintergrund schieben → Inhalt verloren.
  let opened = null;
  stub.open = (url) => { opened = url; return {}; };
  let copied27 = null;
  stub.navigator = { clipboard: { writeText: (t) => { copied27 = t; return Promise.resolve(); } } };
  mountMatch("treffer");
  await W.init({ areas: { app: false, knoten: false, internet: true }, searxngUrl: "" });
  W.show(); W.expand();
  const field = queryFirst(root, ".sbkim-sw-input");
  field.value = "wetter berlin";
  const searchBtn = queryFirst(root, ".sbkim-sw-search");
  searchBtn.dispatchEvent({ type: "click", target: searchBtn, stopPropagation: () => {} });
  await new Promise((r) => setTimeout(r, 0));
  const webcopy = queryFirst(root, ".sbkim-sw-webcopy");
  record("Probe 27: Netz-Kopier-Knopf gerendert", "true", String(!!webcopy), !!webcopy);
  if (webcopy) {
    webcopy.dispatchEvent({ type: "click", target: webcopy, preventDefault: () => {}, stopPropagation: () => {} });
  }
  await new Promise((r) => setTimeout(r, 0));
  eq("Probe 27: Kopier-Knopf kopiert die Frage (kein window.open)", "wetter berlin", String(copied27));
  record("Probe 27: Kopieren öffnet nichts", "true", String(opened === null), opened === null);
  // Zweiter Weg zur Wahl: Im-Browser-öffnen-Knopf öffnet die Suchmaschine.
  const webopen = queryFirst(root, ".sbkim-sw-webopen");
  record("Probe 27: Im-Browser-öffnen-Knopf vorhanden", "true", String(!!webopen), !!webopen);
  if (webopen) {
    webopen.dispatchEvent({ type: "click", target: webopen, preventDefault: () => {}, stopPropagation: () => {} });
  }
  record("Probe 27: Öffnen-Knopf öffnet die Suchmaschine", "true",
    String(typeof opened === "string" && /duckduckgo/.test(opened)),
    typeof opened === "string" && /duckduckgo/.test(opened));
  delete stub.navigator;

  // ---- Probe 28: Web-Suchmaschine frei wählbar (Default DuckDuckGo, Wahl Google) ----
  eq("Probe 28: _meta.webEngine Default", "duckduckgo", W._meta.webEngine);
  await W.init({ areas: { app: false, knoten: false, internet: true }, webSearchEngine: "google" });
  eq("Probe 28: webEngine auf google gesetzt", "google", W._meta.webEngine);
  res = await W.search("wetter berlin");
  record("Probe 28: webLink nutzt Google", "true",
    String(!!(res.webLink && /google\.com\/search/.test(res.webLink.url))),
    !!(res.webLink && /google\.com\/search/.test(res.webLink.url)));
  await W.init({ webSearchEngine: "duckduckgo" }); // zurück

  // ---- Probe 29: KI-Such-Brücke Stufe A — Prompt bauen ----
  const prompt = W.buildPrompt("Wespen am Esstisch");
  record("Probe 29: Prompt enthält Frage", "true",
    String(/Wespen am Esstisch/.test(prompt)), /Wespen am Esstisch/.test(prompt));
  record("Probe 29: Prompt verlangt Code-Block", "true",
    String(/Code-Block/.test(prompt) && /JSON/.test(prompt)), /Code-Block/.test(prompt) && /JSON/.test(prompt));
  record("Probe 29: Prompt verlangt Bedeutungs-/Absicht-Suche (Semantik)", "true",
    String(/BEDEUTUNG/.test(prompt) && /Absicht/.test(prompt) && /Nischen/.test(prompt)),
    /BEDEUTUNG/.test(prompt) && /Absicht/.test(prompt) && /Nischen/.test(prompt));
  // Agenten-Visitenkarte führt den Prompt an (Handschlag vor der Frage).
  record("Probe 29: Visitenkarten-Präambel voran", "true",
    String(/SBKIM-Such-Agent · Visitenkarte/.test(prompt) && /Gegen-Agent/.test(prompt)
      && prompt.indexOf("Visitenkarte") < prompt.indexOf("Meine Frage")),
    /SBKIM-Such-Agent · Visitenkarte/.test(prompt) && /Gegen-Agent/.test(prompt)
      && prompt.indexOf("Visitenkarte") < prompt.indexOf("Meine Frage"));
  // Schärfen: optionaler Kontext wird in den Prompt gewoben.
  const promptCtx = W.buildPrompt("Mittel gegen Zecken", "als Spray, in Deutschland kaufen");
  record("Probe 29: Schärfen-Kontext im Prompt", "true",
    String(/Kontext\): als Spray, in Deutschland kaufen/.test(promptCtx)),
    /Kontext\): als Spray, in Deutschland kaufen/.test(promptCtx));
  record("Probe 29: ohne Kontext keine Kontext-Zeile", "true",
    String(!/Kontext\)/.test(W.buildPrompt("nur frage"))), !/Kontext\)/.test(W.buildPrompt("nur frage")));

  // ---- Probe 30: parseAiAnswer — Code-Fence + URL-Müll säubern ----
  const messy = '```json\n[{"titel":"A","url":"https://a.de/x⁠�","quelle":"a.de","text":"eins"},' +
    '{"titel":"B","url":"https://b.de/y","quelle":"b.de","text":"zwei"}]\n```';
  const parsed = W.parseAiAnswer(messy);
  eq("Probe 30: zwei Einträge geparst", 2, parsed.length);
  eq("Probe 30: URL-Müll abgeschnitten", "https://a.de/x", parsed[0].url);
  eq("Probe 30: leerer Text → []", 0, W.parseAiAnswer("kein json hier").length);

  // ---- Probe 31: eingefügte KI-Antwort wird semantisch sortiert ----
  stub.SbkimEmbedding = { embedPassageBatch: async (texts) => texts.map(() => new Float32Array(384)) };
  await W.init({ areas: { app: false, knoten: false, internet: true }, richter: false });
  W.setCorpus([]); // App leer
  const ok = W.setAiAnswer('[{"titel":"Wespen vertreiben","url":"https://x.de/w","quelle":"x.de","text":"Hausmittel am Tisch"},' +
    '{"titel":"Nest entfernen","url":"https://y.de/n","quelle":"y.de","text":"Wespennest"}]');
  record("Probe 31: setAiAnswer erkennt Quellen", "true", String(ok), ok === true);
  record("Probe 31: _meta.hasPastedAi", "true", String(W._meta.hasPastedAi), W._meta.hasPastedAi === true);
  res = await W.search("Hausmittel gegen Wespen");
  const fromAi = (res.treffer || []).filter(t => t.source === "internet");
  record("Probe 31: KI-Quellen als internet-Treffer sortiert", "true",
    String(fromAi.length >= 1), fromAi.length >= 1);
  delete stub.SbkimEmbedding;

  // ---- Probe 32: KI-Anbieter — Mistral/Aleph Alpha raus (Klaus 2026-06-21) ----
  await W.init({ euPolicy: "frei" });
  const provs = W._meta.aiProviders;
  record("Probe 32: chatgpt/claude/gemini/perplexity, kein mistral/alephalpha", "true",
    String(provs.length === 4 && provs.indexOf("mistral") < 0 && provs.indexOf("alephalpha") < 0
      && provs.indexOf("chatgpt") >= 0 && provs.indexOf("claude") >= 0
      && provs.indexOf("gemini") >= 0 && provs.indexOf("perplexity") >= 0),
    provs.length === 4 && provs.indexOf("mistral") < 0 && provs.indexOf("alephalpha") < 0
      && provs.indexOf("chatgpt") >= 0 && provs.indexOf("claude") >= 0
      && provs.indexOf("gemini") >= 0 && provs.indexOf("perplexity") >= 0);
  // bindend → kein EU-Anbieter da → Fallback auf alle (kein leeres Dropdown).
  await W.init({ euPolicy: "bindend" });
  record("Probe 32: bindend → Fallback auf alle 4 (kein leeres Set)", "4", String(W._meta.aiProviders.length),
    W._meta.aiProviders.length === 4);
  await W.init({ euPolicy: "frei" }); // zurück

  // ---- Probe 33: SearXNG als Neuer-Tab-Suchmaschine wählbar ----
  await W.init({ areas: { app: false, knoten: false, internet: true }, webSearchEngine: "searxng" });
  eq("Probe 33: webEngine auf searxng", "searxng", W._meta.webEngine);
  W.setAiAnswer(""); // keine KI-Antwort → Neuer-Tab-Weg
  res = await W.search("wespen tisch");
  record("Probe 33: ohne eigene Instanz → öffentliche searx.be", "true",
    String(!!(res.webLink && /searx\.be\/search\?q=/.test(res.webLink.url))),
    !!(res.webLink && /searx\.be\/search\?q=/.test(res.webLink.url)));
  await W.init({ webSearchEngine: "duckduckgo" }); // zurück

  // ---- Probe 34: Minimieren hält das Widget im Bild (Klaus-Befund 2026-06-21) ----
  await W.init({ areas: { app: false, knoten: false, internet: true } });
  W.expand();
  const origRect = root.getBoundingClientRect;
  // Panel ragt rechts aus dem 1024er-Viewport (left 1000, width 320 → bis 1320).
  root.getBoundingClientRect = () => ({ left: 1000, top: 100, right: 1320, bottom: 300, width: 320, height: 200, x: 1000, y: 100 });
  W.collapse();
  root.getBoundingClientRect = origRect;
  const p34 = W.getPosition();
  record("Probe 34: nach Minimieren x in den Viewport geklemmt", "true",
    String(typeof p34.x === "number" && p34.x >= 8 && p34.x <= 1024 - 8),
    typeof p34.x === "number" && p34.x >= 8 && p34.x <= 1024 - 8);
  record("Probe 34: Mittelpunkt-Halten → Frei-Position (corner null)", "true",
    String(p34.corner === null), p34.corner === null);

  // ---- Probe 35: X parkt oben als Lupe statt zu verstecken (Klaus-Befund) ----
  await W.init({ areas: { app: false, knoten: false, internet: true } });
  W.expand();
  W.dockToTop();
  eq("Probe 35: dockToTop → eingeklappt (Lupe)", "false", String(W.isExpanded()));
  record("Probe 35: bleibt sichtbar (nicht versteckt)", "true", String(W.isVisible()), W.isVisible() === true);
  const p35 = W.getPosition();
  eq("Probe 35: oben rechts verankert (corner)", "top-right", p35.corner);

  // ---- Probe 36: alter „versteckt"-Zustand wird beim Laden geheilt ----
  stub.localStorage.setItem("sbkim_search_widget_visible", "false");
  await W.init({}); // re-init liest localStorage
  record("Probe 36: gestrandetes hidden=false → wieder sichtbar", "true",
    String(W.isVisible()), W.isVisible() === true);
  eq("Probe 36: localStorage geheilt auf true", "true",
    stub.localStorage.getItem("sbkim_search_widget_visible"));

  // ---- Probe 37: Treffer-Wert als Prozent + Snippet (Klaus-Wunsch) ----
  mountMatch("treffer");
  stub.SbkimEmbedding = { embedPassageBatch: async (texts) => texts.map(() => new Float32Array(384)) };
  await W.init({ areas: { app: false, knoten: false, internet: true } });
  W.setAiAnswer('[{"titel":"Alpha","url":"https://a.de","quelle":"a.de","text":"Inhalt A"},' +
    '{"titel":"Beta","url":"https://b.de","quelle":"b.de","text":"Inhalt B"}]');
  let field37 = queryFirst(root, ".sbkim-sw-input");
  field37.value = "frage";
  let btn37 = queryFirst(root, ".sbkim-sw-search");
  btn37.dispatchEvent({ type: "click", target: btn37, stopPropagation: () => {} });
  for (let _t = 0; _t < 8; _t++) await new Promise((r) => setTimeout(r, 0));
  const scoreEl = queryFirst(root, ".sbkim-sw-score");
  record("Probe 37: Wert als Prozent gerendert", "true",
    String(!!scoreEl && /%$/.test(scoreEl.textContent)), !!scoreEl && /%$/.test(scoreEl.textContent));
  const snipEl = queryFirst(root, ".sbkim-sw-snippet");
  record("Probe 37: Snippet (Inhalt) gezeigt", "true",
    String(!!snipEl && /Inhalt/.test(snipEl.textContent)), !!snipEl && /Inhalt/.test(snipEl.textContent));

  // ---- Probe 38: 10 zeigen, Rest hinter ▾-Pfeil, Klick lädt 10 nach ----
  const bigCorpus = [];
  for (let i = 0; i < 12; i++) bigCorpus.push({ label: "T" + i, score: 0.9 - i * 0.01, anchorId: "k" + i });
  const savedQL = stub.SbkimMatch.queryLocal;
  stub.SbkimMatch.queryLocal = async () => bigCorpus.map(c => ({ label: c.label, score: c.score, anchorId: c.anchorId }));
  let field38 = queryFirst(root, ".sbkim-sw-input");
  field38.value = "frage";
  let btn38 = queryFirst(root, ".sbkim-sw-search");
  btn38.dispatchEvent({ type: "click", target: btn38, stopPropagation: () => {} });
  for (let _t = 0; _t < 8; _t++) await new Promise((r) => setTimeout(r, 0));
  eq("Probe 38: zunächst 10 Treffer sichtbar", 10, queryAll(root, ".sbkim-sw-result").length);
  const moreBtn = queryFirst(root, ".sbkim-sw-more");
  record("Probe 38: ▾-Pfeil vorhanden", "true", String(!!moreBtn), !!moreBtn);
  if (moreBtn) moreBtn.dispatchEvent({ type: "click", target: moreBtn, preventDefault: () => {}, stopPropagation: () => {} });
  eq("Probe 38: nach Klick alle 12 sichtbar", 12, queryAll(root, ".sbkim-sw-result").length);
  // 🖨 Block-Kopieren: Knopf da + Text-Block enthält alle 12 Treffer als Text.
  const copyAllBtn = queryFirst(root, ".sbkim-sw-copyall");
  record("Probe 38: 🖨 Block-kopieren-Knopf da", "true", String(!!copyAllBtn), !!copyAllBtn);
  const blockText = W.resultsAsText();
  record("Probe 38: Text-Block listet alle 12 Treffer", "true",
    String(/T0/.test(blockText) && /T11/.test(blockText) && /12 Treffer/.test(blockText)),
    /T0/.test(blockText) && /T11/.test(blockText) && /12 Treffer/.test(blockText));
  stub.SbkimMatch.queryLocal = savedQL;
  delete stub.SbkimEmbedding;

  // ---- Probe 39: Widget-Tresor (Stufe B · B1) — Krypto-Roundtrip + Shamir ----
  stub.localStorage.removeItem("sbkim_search_widget_vault");
  await W.init({});
  record("Probe 39: kein Tresor vor Anlegen", "true", String(!W._meta.hasVault), !W._meta.hasVault);
  // Schwaches Passwort → Reject.
  let weakRejected = false;
  try { await W.createVault("kurz", { chatgpt: "sk-x" }); } catch (e) { weakRejected = (e.name === "WeakPasswordError"); }
  record("Probe 39: schwaches Passwort abgelehnt", "true", String(weakRejected), weakRejected);
  // Anlegen mit gutem Passwort → 3 Anteile, entsperrt, Schlüssel in optApiKey.
  const created = await W.createVault("gutes-passwort-123", { chatgpt: "sk-geheim-42" });
  eq("Probe 39: 3 Shamir-Anteile zurück", 3, created.shares.length);
  record("Probe 39: Tresor existiert + entsperrt", "true",
    String(W._meta.hasVault && W._meta.vaultUnlocked), W._meta.hasVault && W._meta.vaultUnlocked);
  record("Probe 39: Schlüssel in optApiKey gespiegelt", "true", String(W._meta.hasApiKey), W._meta.hasApiKey === true);
  // Klartext-Schlüssel NICHT in localStorage.
  const stored = stub.localStorage.getItem("sbkim_search_widget_vault");
  record("Probe 39: Klartext-Schlüssel nicht im Speicher", "true",
    String(stored.indexOf("sk-geheim-42") < 0), stored.indexOf("sk-geheim-42") < 0);
  // Sperren → entsperrt false.
  W.lockVault();
  record("Probe 39: lockVault → gesperrt", "true", String(!W._meta.vaultUnlocked), !W._meta.vaultUnlocked);
  // Falsches Passwort → false (kein Oracle).
  const badUnlock = await W.unlockVault("falsch-falsch-99");
  eq("Probe 39: falsches Passwort → false", false, badUnlock);
  // Richtiges Passwort → true.
  const goodUnlock = await W.unlockVault("gutes-passwort-123");
  eq("Probe 39: richtiges Passwort → true", true, goodUnlock);

  // ---- Probe 40: Shamir 2-von-3 Passwort-Recovery ----
  const r2 = W.recoverVaultPassword([created.shares[0], created.shares[2]]);
  eq("Probe 40: 2 Anteile rekonstruieren Passwort", "gutes-passwort-123", r2);
  const r1 = W.recoverVaultPassword([created.shares[1]]);
  eq("Probe 40: 1 Anteil reicht NICHT", null, r1);
  const r3 = W.recoverVaultPassword([created.shares[0], created.shares[1], created.shares[2]]);
  eq("Probe 40: alle 3 Anteile auch ok", "gutes-passwort-123", r3);
  stub.localStorage.removeItem("sbkim_search_widget_vault");

  // ---- Probe 41: Tresor-UI (B1b) — 🔐 öffnen, anlegen, Anteile, entsperrt ----
  W.lockVault(); // evtl. Reststand aus Probe 39 räumen
  await W.init({});
  const vBtn = queryFirst(root, ".sbkim-sw-vaultbtn");
  record("Probe 41: 🔐-Knopf im Kopf vorhanden", "true", String(!!vBtn), !!vBtn);
  const vSec = queryFirst(root, ".sbkim-sw-vault");
  record("Probe 41: Tresor-Sektion zunächst zu", "none", vSec.style.display, vSec.style.display === "none");
  vBtn.dispatchEvent({ type: "click", target: vBtn, stopPropagation: () => {} });
  record("Probe 41: Klick öffnet Tresor-Sektion", "block", vSec.style.display, vSec.style.display === "block");
  const vInputs = queryAll(root, ".sbkim-sw-vinput");
  record("Probe 41: Passwort- + Schlüssel-Feld da", "2", String(vInputs.length), vInputs.length === 2);
  vInputs[0].value = "mein-tresor-pw-1"; // Passwort
  vInputs[1].value = "sk-ui-geheim-77";  // Schlüssel
  const createBtn = queryFirst(root, ".sbkim-sw-vbtn");
  createBtn.dispatchEvent({ type: "click", target: createBtn, stopPropagation: () => {} });
  await new Promise((r) => setTimeout(r, 800)); // PBKDF2 600k braucht echte Zeit
  record("Probe 41: nach Anlegen entsperrt", "true", String(W._meta.vaultUnlocked), W._meta.vaultUnlocked === true);
  const sharesTa = queryFirst(root, ".sbkim-sw-vshares");
  record("Probe 41: Anteile-Feld gezeigt (3 Zeilen)", "true",
    String(!!sharesTa && sharesTa.value.split("\n").length === 3),
    !!sharesTa && sharesTa.value.split("\n").length === 3);
  stub.localStorage.removeItem("sbkim_search_widget_vault");
  W.lockVault();

  // ---- Probe 42a: Bau 04.K — ohne Maske ist der ⚡-Knopf ausgegraut ----
  mountMatch("treffer");
  delete stub.SbkimMatch.kiMaske;
  await W.init({ areas: { app: false, knoten: false, internet: true }, aiProvider: "claude" });
  const autoBtn = queryFirst(root, ".sbkim-sw-aiauto");
  record("Probe 42a: ohne Maske ausgegraut", "true",
    String(!!autoBtn && autoBtn.getAttribute("aria-disabled") === "true"),
    !!autoBtn && autoBtn.getAttribute("aria-disabled") === "true");
  const grundEl = queryFirst(root, ".sbkim-sw-aiauto-grund");
  record("Probe 42a: der Grund steht darunter", "true",
    String(!!grundEl && /Gesperrt: keine Maske/.test(grundEl.textContent)),
    !!grundEl && /Gesperrt: keine Maske/.test(grundEl.textContent));

  // ---- Probe 42: B2-Probe — automatischer Claude-Aufruf (gemockter fetch) ----
  mountMatch("treffer");
  stub.SbkimMatch.kiMaske = (t) => ({ texte: t, zurueck: (x) => x });   // Bau 04.K: Maske steht bereit
  stub.SbkimEmbedding = { embedPassageBatch: async (texts) => texts.map(() => new Float32Array(384)) };
  // ohne Schlüssel → fail-soft false, kein Throw.
  await W.init({ areas: { app: false, knoten: false, internet: true }, aiProvider: "claude" });
  const noKey = await W.autoSearch("zeckenmittel hund");
  eq("Probe 42: ohne Schlüssel → false (fail-soft)", false, noKey);
  // nicht-Claude-Anbieter → false (nur Claude unterstützt).
  await W.init({ aiProvider: "chatgpt", apiKey: "sk-test" });
  eq("Probe 42: nicht-Claude → autoSearch false", false, await W.autoSearch("x"));
  record("Probe 42: aiAutoSupported nur bei claude", "true",
    String(W.aiAutoSupported() === false), W.aiAutoSupported() === false);
  // Claude + Schlüssel + gemockter fetch → Treffer sortiert.
  let captured = null;
  stub.fetch = async (url, opts) => {
    captured = { url, opts };
    return { ok: true, status: 200, json: async () => ({
      content: [{ type: "text", text: '```json\n[{"titel":"Bravecto","url":"https://a.de","quelle":"a.de","text":"oral, katzensicher"},' +
        '{"titel":"Advantix","url":"https://b.de","quelle":"b.de","text":"Permethrin, für Katzen tödlich"}]\n```' }],
    }) };
  };
  await W.init({ aiProvider: "claude", apiKey: "sk-test-key" });
  const autoOk = await W.autoSearch("zeckenmittel hund");
  await new Promise((r) => setTimeout(r, 0));
  eq("Probe 42: Claude-Auto → true", true, autoOk);
  record("Probe 42: ruft api.anthropic.com mit Browser-Header", "true",
    String(!!captured && /api\.anthropic\.com/.test(captured.url)
      && captured.opts.headers["anthropic-dangerous-direct-browser-access"] === "true"),
    !!captured && /api\.anthropic\.com/.test(captured.url)
      && captured.opts.headers["anthropic-dangerous-direct-browser-access"] === "true");
  record("Probe 42: Web-Suche-Tool im Body", "true",
    String(!!captured && /web_search/.test(captured.opts.body)), !!captured && /web_search/.test(captured.opts.body));
  record("Probe 42: Treffer gerendert", "true",
    String(queryAll(root, ".sbkim-sw-result").length >= 1), queryAll(root, ".sbkim-sw-result").length >= 1);
  // CORS/Netzfehler → fail-soft false, kein Throw.
  stub.fetch = async () => { throw new TypeError("Failed to fetch"); };
  eq("Probe 42: CORS-Fehler → false (fail-soft)", false, await W.autoSearch("x"));
  // Antwort ohne JSON-Liste → Rohantwort landet im Einfüge-Feld (Diagnose).
  stub.fetch = async () => ({ ok: true, status: 200, json: async () => ({
    stop_reason: "end_turn",
    content: [{ type: "text", text: "Magst du es eher als Spray oder als Tablette?" }],
  }) });
  const aiPaste = queryFirst(root, ".sbkim-sw-aipaste");
  eq("Probe 42: Antwort ohne Liste → false", false, await W.autoSearch("zecken"));
  await new Promise((r) => setTimeout(r, 0));
  record("Probe 42: Rohantwort ins Einfüge-Feld gelegt", "true",
    String(!!aiPaste && /Spray oder als Tablette/.test(aiPaste.value)),
    !!aiPaste && /Spray oder als Tablette/.test(aiPaste.value));
  // Fortschrittsbalken: sichtbar WÄHREND des Aufrufs, füllt sich danach.
  const progEl = queryFirst(root, ".sbkim-sw-progress");
  record("Probe 42: Fortschrittsbalken-Element vorhanden", "true", String(!!progEl), !!progEl);
  let releaseFetch;
  stub.fetch = () => new Promise((r) => { releaseFetch = () => r({ ok: true, status: 200, json: async () => ({
    content: [{ type: "text", text: '```json\n[{"titel":"Y","url":"https://y.de","quelle":"y.de"}]\n```' }],
  }) }); });
  const pending = W.autoSearch("zecken");
  await new Promise((r) => setTimeout(r, 0));
  record("Probe 42: Balken sichtbar während des Aufrufs", "block", progEl.style.display, progEl.style.display === "block");
  releaseFetch();
  await pending;
  record("Probe 42: Balken füllt sich (done) nach Erfolg", "true",
    String(progEl._classes.has("done")), progEl._classes.has("done"));
  delete stub.fetch;
  delete stub.SbkimEmbedding;
  stub.localStorage.removeItem("sbkim_search_widget_vault");

  // ---- Probe 43: X (dockToTop) leert Inhalt, – (collapse) behält ihn ----
  mountMatch("treffer");
  await W.init({ areas: { app: true, knoten: false, internet: false } });
  W.setCorpus(APP_CORPUS);
  W.expand();
  let inp = queryFirst(root, ".sbkim-sw-input");
  // Minimieren behält den Feld-Inhalt.
  inp.value = "behalten bitte";
  W.collapse();
  inp = queryFirst(root, ".sbkim-sw-input");
  eq("Probe 43: Minimieren (–) behält Feld-Inhalt", "behalten bitte", inp.value);
  // X (dockToTop) leert Feld + Treffer + eingefügte KI-Antwort.
  W.expand();
  inp = queryFirst(root, ".sbkim-sw-input");
  inp.value = "weg damit";
  W.setAiAnswer('[{"titel":"X","url":"https://x.de","quelle":"x.de"}]');
  W.dockToTop();
  inp = queryFirst(root, ".sbkim-sw-input");
  eq("Probe 43: X leert Feld-Inhalt", "", inp.value);
  record("Probe 43: X leert eingefügte KI-Antwort", "true", String(W._meta.hasPastedAi === false), W._meta.hasPastedAi === false);

  // ---- Probe 44: ziehbare Panel-Größe (Resize-Griff) ----
  // Frischer Mount mit eigenem Stub, damit kein Größen-Rest aus init-Optionen
  // anderer Proben mitspielt.
  const stub4 = makeStubDocument();
  const ls4 = makeStubLocalStorage();
  const w4 = Object.assign({}, stub);
  w4.document = stub4; w4.localStorage = ls4; delete w4.SbkimSearchWidget;
  globalThis.window = w4;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w4, w4, w4, console);
  const W4 = w4.SbkimSearchWidget;
  for (const fn of ["getSize", "setSize"]) {
    record("Probe 44: " + fn + " exportiert", "function", typeof W4[fn], typeof W4[fn] === "function");
  }
  await W4.init({ areas: { app: true, knoten: false, internet: false } });
  eq("Probe 44: Default-Größe panelWidth null", "null", String(W4._meta.panelWidth));
  eq("Probe 44: Default-Größe resultsHeight null", "null", String(W4._meta.resultsHeight));
  W4.expand();
  const root4 = stub4.getElementById("sbkim-search-widget");
  const handle = queryFirst(root4, ".sbkim-sw-resize");
  record("Probe 44: Resize-Griff existiert", "true", String(!!handle), !!handle);
  // Ziehen: pointerdown auf den Griff (clientX/Y), dann move +120/+90, dann up.
  handle.dispatchEvent({ type: "pointerdown", target: handle, pointerId: 9, clientX: 320, clientY: 200, stopPropagation: () => {}, preventDefault: () => {} });
  handle.dispatchEvent({ type: "pointermove", target: handle, pointerId: 9, clientX: 440, clientY: 290 });
  handle.dispatchEvent({ type: "pointerup", target: handle, pointerId: 9, clientX: 440, clientY: 290 });
  // Stub-getBoundingClientRect: Panel-Breite 220, Lesefeld-Höhe 100. +120/+90.
  eq("Probe 44: panelWidth nach Resize", "340", String(W4._meta.panelWidth));
  eq("Probe 44: resultsHeight nach Resize", "190", String(W4._meta.resultsHeight));
  const sizeRaw = ls4.getItem("sbkim_search_widget_size");
  record("Probe 44: Größe persistiert in localStorage", "true", String(!!sizeRaw), !!sizeRaw);
  // Persistenz übersteht einen Re-Init (User-Wahl heilig).
  delete w4.SbkimSearchWidget;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w4, w4, w4, console);
  const W4b = w4.SbkimSearchWidget;
  await W4b.init({ areas: { app: true, knoten: false, internet: false } });
  eq("Probe 44: panelWidth aus localStorage geladen", "340", String(W4b._meta.panelWidth));
  eq("Probe 44: resultsHeight aus localStorage geladen", "190", String(W4b._meta.resultsHeight));
  // Min-Klemmung: zu kleiner Wert wird auf MIN_PANEL_WIDTH (240) geklemmt.
  W4b.setSize({ panelWidth: 50, resultsHeight: 10 });
  eq("Probe 44: panelWidth Min-Klemmung", "240", String(W4b._meta.panelWidth));
  eq("Probe 44: resultsHeight Min-Klemmung", "120", String(W4b._meta.resultsHeight));
  // Reset auf CSS-Default via null.
  W4b.setSize({ panelWidth: null, resultsHeight: null });
  eq("Probe 44: Reset panelWidth → null", "null", String(W4b._meta.panelWidth));
  record("Probe 44: Reset löscht localStorage-Größe", "true",
    String(ls4.getItem("sbkim_search_widget_size") === null), ls4.getItem("sbkim_search_widget_size") === null);
  globalThis.window = stub; // zurück für evtl. Folge-Proben

  // ---- Probe 45: Splitscreen-Fix — Pille bei Viewport-Änderung zurück-klemmen ----
  // Erst weit nach unten-rechts ziehen (bei 1024×768 auf die Clamp-Reserve), dann
  // den Viewport auf 400×400 schrumpfen und resize feuern → Position muss in den
  // sichtbaren Bereich (vw-24 / vh-24) zurück-geklemmt werden.
  stub.innerWidth = 1024; stub.innerHeight = 768;
  root.dispatchEvent({ type: "pointerdown", target: root, pointerId: 11, clientX: 100, clientY: 100 });
  root.dispatchEvent({ type: "pointermove", target: root, pointerId: 11, clientX: 2100, clientY: 2100 });
  root.dispatchEvent({ type: "pointerup", target: root, pointerId: 11, clientX: 2100, clientY: 2100 });
  const posBefore = W.getPosition();
  eq("Probe 45: gezogen an rechte Clamp-Reserve (x=1000)", "1000", String(posBefore.x));
  eq("Probe 45: gezogen an untere Clamp-Reserve (y=744)", "744", String(posBefore.y));
  stub.innerWidth = 400; stub.innerHeight = 400;
  stub.dispatchEvent({ type: "resize" });
  const posAfter = W.getPosition();
  eq("Probe 45: x ins kleine Feld geklemmt (400-24)", "376", String(posAfter.x));
  eq("Probe 45: y ins kleine Feld geklemmt (400-24)", "376", String(posAfter.y));
  const posPersist = JSON.parse(stub.localStorage.getItem("sbkim_search_widget_position") || "{}");
  eq("Probe 45: geklemmte Position persistiert", "376", String(posPersist.x));
  // orientationchange greift denselben Pfad: noch kleiner → erneut klemmen.
  stub.innerWidth = 200; stub.innerHeight = 200;
  stub.dispatchEvent({ type: "orientationchange" });
  eq("Probe 45: orientationchange klemmt erneut (200-24)", "176", String(W.getPosition().x));
  stub.innerWidth = 1024; stub.innerHeight = 768; // Viewport zurücksetzen

  // ---- Probe 46: Vollbild-Modus (⛶) — zweite Anzeige, nicht persistiert ----
  for (const fn of ["enterFullscreen", "exitFullscreen", "toggleFullscreen", "isFullscreen"]) {
    record("Probe 46: " + fn + " exportiert", "function", typeof W[fn], typeof W[fn] === "function");
  }
  eq("Probe 46: Default kein Vollbild", "false", String(W.isFullscreen()));
  eq("Probe 46: _meta.fullscreen Default", "false", String(W._meta.fullscreen));
  W.expand();
  const fsBtn = queryFirst(root, ".sbkim-sw-fs");
  record("Probe 46: ⛶-Knopf existiert", "true", String(!!fsBtn), !!fsBtn);
  fsBtn.dispatchEvent({ type: "click", target: fsBtn, stopPropagation: () => {} });
  eq("Probe 46: Klick → Vollbild an", "true", String(W.isFullscreen()));
  eq("Probe 46: Root hat Vollbild-Klasse", "true", String(root._classes.has("sbkim-sw-fullscreen")));
  eq("Probe 46: Knopf wechselt auf verkleinern (🗗)", "🗗", fsBtn.textContent);
  eq("Probe 46: Vollbild zeigt Panel (expanded)", "true", String(W.isExpanded()));
  eq("Probe 46: nicht persistiert (kein fullscreen-LS-Key)", "null",
    String(stub.localStorage.getItem("sbkim_search_widget_fullscreen")));
  fsBtn.dispatchEvent({ type: "click", target: fsBtn, stopPropagation: () => {} });
  eq("Probe 46: zweiter Klick → Vollbild aus", "false", String(W.isFullscreen()));
  eq("Probe 46: Vollbild-Klasse entfernt", "false", String(root._classes.has("sbkim-sw-fullscreen")));
  // Minimieren (–) beendet auch Vollbild.
  W.enterFullscreen();
  eq("Probe 46: enterFullscreen → an", "true", String(W.isFullscreen()));
  W.collapse();
  eq("Probe 46: collapse beendet Vollbild", "false", String(W.isFullscreen()));
  eq("Probe 46: collapse → nicht expanded", "false", String(W.isExpanded()));
  // X (dockToTop) beendet ebenfalls Vollbild.
  W.expand(); W.enterFullscreen();
  W.dockToTop();
  eq("Probe 46: dockToTop beendet Vollbild", "false", String(W.isFullscreen()));

  // ---- Probe 47: Merken-Liste (Haken + Detail-Karte + Merkliste-Overlay) ----
  for (const fn of ["openMerkliste", "closeOverlays", "getMerkliste", "clearMerkliste"]) {
    record("Probe 47: " + fn + " exportiert", "function", typeof W[fn], typeof W[fn] === "function");
  }
  stub.localStorage.removeItem("sbkim_search_widget_merkliste");
  const URL_CORPUS = [
    { label: "Imkerei Walachei", text: "Honig direkt vom Imker", url: "https://imker.example/honig", passageVec: new Float32Array(384), anchorId: "https://imker.example/honig" },
    { label: "Honig-Shop", text: "Karpaten-Honig kaufen", url: "https://shop.example/honig", passageVec: new Float32Array(384), anchorId: "https://shop.example/honig" },
  ];
  mountMatch("treffer");
  await W.init({ areas: { app: true, knoten: false, internet: false }, richter: false });
  W.setCorpus(URL_CORPUS);
  eq("Probe 47: Merkliste anfangs leer", "0", String(W._meta.merkCount));
  const inp47 = queryFirst(root, ".sbkim-sw-input");
  inp47.value = "leckerer honig aus der walachei";
  const searchBtn47 = queryFirst(root, ".sbkim-sw-search");
  searchBtn47.dispatchEvent({ type: "click", target: searchBtn47, stopPropagation: () => {}, preventDefault: () => {} });
  await new Promise(r => setTimeout(r, 0));
  await new Promise(r => setTimeout(r, 0));
  const rEl47 = queryFirst(root, ".sbkim-sw-results");
  const merkbox = queryFirst(rEl47, ".sbkim-sw-merkbox");
  record("Probe 47: Merken-Haken pro Treffer existiert", "true", String(!!merkbox), !!merkbox);
  // Haken setzen → in die Merkliste, gruppiert unter der Suchfrage.
  merkbox._input.dispatchEvent({ type: "change", target: merkbox._input });
  eq("Probe 47: Haken setzen → 1 gemerkt", "1", String(W._meta.merkCount));
  const ml47 = W.getMerkliste();
  eq("Probe 47: gruppiert unter Suchfrage", "true",
    String(Array.isArray(ml47["leckerer honig aus der walachei"]) && ml47["leckerer honig aus der walachei"].length === 1));
  const stored47 = ml47["leckerer honig aus der walachei"][0];
  eq("Probe 47: nur Text+Link (kein passageVec)", "false", String("passageVec" in stored47));
  eq("Probe 47: nur Text+Link (kein score)", "false", String("score" in stored47));
  record("Probe 47: Link gespeichert", "true", String(!!stored47.url), !!stored47.url);
  eq("Probe 47: Badge-Art (source) gespeichert", "app", stored47.source);
  // Haken weg → Eintrag weg.
  merkbox._input.dispatchEvent({ type: "change", target: merkbox._input });
  eq("Probe 47: Haken weg → 0", "0", String(W._meta.merkCount));
  // Detail-Karte: Klick auf den Treffer-Titel öffnet das Overlay.
  const titleLink = queryFirst(rEl47, ".sbkim-sw-result-link");
  titleLink.dispatchEvent({ type: "click", target: titleLink, stopPropagation: () => {}, preventDefault: () => {} });
  eq("Probe 47: Treffer-Klick öffnet Detail-Karte", "true", String(W._meta.detailOverlayOpen));
  const detail = queryFirst(root, ".sbkim-sw-detail");
  const detailMerk = queryFirst(detail, ".sbkim-sw-detail-merk");
  record("Probe 47: Detail-Karte hat Merken-Knopf", "true", String(!!detailMerk), !!detailMerk);
  record("Probe 47: Detail-Karte hat Seite-öffnen-Knopf", "true",
    String(!!queryFirst(detail, ".sbkim-sw-detail-open")), !!queryFirst(detail, ".sbkim-sw-detail-open"));
  detailMerk.dispatchEvent({ type: "click", target: detailMerk, stopPropagation: () => {}, preventDefault: () => {} });
  eq("Probe 47: Merken aus Detail-Karte → 1", "1", String(W._meta.merkCount));
  const back = queryFirst(detail, ".sbkim-sw-back");
  back.dispatchEvent({ type: "click", target: back, stopPropagation: () => {} });
  eq("Probe 47: Zurück schließt Detail-Karte", "false", String(W._meta.detailOverlayOpen));
  // Merkliste-Overlay: 📌-Knopf öffnet, Suchfrage ist die Überschrift.
  const merkBtn47 = queryFirst(root, ".sbkim-sw-merkbtn");
  merkBtn47.dispatchEvent({ type: "click", target: merkBtn47, stopPropagation: () => {} });
  eq("Probe 47: 📌-Knopf öffnet Merkliste", "true", String(W._meta.merkOverlayOpen));
  const groupTitle = queryFirst(queryFirst(root, ".sbkim-sw-merk"), ".sbkim-sw-merk-group-title");
  eq("Probe 47: Frage als Gruppen-Überschrift", "leckerer honig aus der walachei",
    groupTitle ? groupTitle.textContent : "");
  // clearMerkliste leert alles + localStorage.
  W.clearMerkliste();
  eq("Probe 47: clearMerkliste → 0", "0", String(W._meta.merkCount));
  eq("Probe 47: localStorage-Merkliste entfernt", "null",
    String(stub.localStorage.getItem("sbkim_search_widget_merkliste")));

  // ---- Probe 48: letzte Suche überlebt einen PWA-Neustart (Reload-Schutz) ----
  const stub5 = makeStubDocument();
  const ls5 = makeStubLocalStorage();
  const w5 = Object.assign({}, stub);
  w5.document = stub5; w5.localStorage = ls5; delete w5.SbkimSearchWidget;
  w5.SbkimMatch = {
    setLocalCorpus() {},
    async queryLocal(text, k, options) {
      const c = (options && options.corpus) || [];
      return c.slice(0, 2).map((e, i) => ({ label: e.label, score: 0.9 - i * 0.05, anchorId: e.anchorId }));
    },
  };
  globalThis.window = w5;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w5, w5, w5, console);
  const W5 = w5.SbkimSearchWidget;
  await W5.init({ areas: { app: true, knoten: false, internet: false }, richter: false });
  W5.setCorpus([
    { label: "Eisdiele Hamburg", text: "italienisches Eis", url: "https://eis.example/hh", passageVec: new Float32Array(384), anchorId: "https://eis.example/hh" },
    { label: "Gelateria", text: "Gelato", url: "https://eis.example/g", passageVec: new Float32Array(384), anchorId: "https://eis.example/g" },
  ]);
  const root5 = stub5.getElementById("sbkim-search-widget");
  queryFirst(root5, ".sbkim-sw-input").value = "italienischer eishersteller hamburg";
  const sb5 = queryFirst(root5, ".sbkim-sw-search");
  sb5.dispatchEvent({ type: "click", target: sb5, stopPropagation: () => {}, preventDefault: () => {} });
  await new Promise(r => setTimeout(r, 0));
  await new Promise(r => setTimeout(r, 0));
  record("Probe 48: letzte Suche in localStorage gespeichert", "true",
    String(!!ls5.getItem("sbkim_search_widget_lastsearch")), !!ls5.getItem("sbkim_search_widget_lastsearch"));
  // Neustart simulieren: frische Modul-Instanz, GLEICHER localStorage (kein RAM).
  delete w5.SbkimSearchWidget;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w5, w5, w5, console);
  const W5b = w5.SbkimSearchWidget;
  await W5b.init({ areas: { app: true, knoten: false, internet: false }, richter: false });
  const root5b = stub5.getElementById("sbkim-search-widget");
  eq("Probe 48: Frage nach Neustart wiederhergestellt", "italienischer eishersteller hamburg",
    queryFirst(root5b, ".sbkim-sw-input").value);
  const rows5 = queryAll(queryFirst(root5b, ".sbkim-sw-results"), ".sbkim-sw-result");
  record("Probe 48: Treffer nach Neustart wieder angezeigt", "true", String(rows5.length >= 1), rows5.length >= 1);
  const txt5 = W5b.resultsAsText();
  record("Probe 48: wiederhergestellter Treffer-Text enthält Label", "true",
    String(txt5.indexOf("Eisdiele") >= 0), txt5.indexOf("Eisdiele") >= 0);
  W5b.dockToTop(); // ✕ = frischer Start → gespeicherte Suche löschen
  eq("Probe 48: dockToTop löscht gespeicherte Suche", "null",
    String(ls5.getItem("sbkim_search_widget_lastsearch")));
  globalThis.window = stub;

  // ---- Probe 49: KI-Prompt öffnet die KI + kopiert; Frage sofort gesichert ----
  const stub6 = makeStubDocument();
  const ls6 = makeStubLocalStorage();
  let opened6 = null, copied6 = null;
  const w6 = Object.assign({}, stub);
  w6.document = stub6; w6.localStorage = ls6; delete w6.SbkimSearchWidget;
  w6.open = (u) => { opened6 = u; return {}; };
  w6.navigator = { clipboard: { writeText: (t) => { copied6 = t; return Promise.resolve(); } } };
  globalThis.window = w6;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w6, w6, w6, console);
  const W6 = w6.SbkimSearchWidget;
  await W6.init({ areas: { app: false, knoten: false, internet: true } });
  W6.expand();
  const root6 = stub6.getElementById("sbkim-search-widget");
  const inp6 = queryFirst(root6, ".sbkim-sw-input");
  inp6.value = "honig aus der walachei";
  inp6.dispatchEvent({ type: "input", target: inp6 });
  const last6 = JSON.parse(ls6.getItem("sbkim_search_widget_lastsearch") || "{}");
  eq("Probe 49: getippte Frage sofort gesichert", "honig aus der walachei", String(last6.query));
  let promptBtn = null;
  for (const b of queryAll(root6, ".sbkim-sw-aibtn")) {
    if ((b.textContent || "").indexOf("Prompt → KI") >= 0) { promptBtn = b; break; }
  }
  record("Probe 49: Prompt-kopieren-Knopf vorhanden", "true", String(!!promptBtn), !!promptBtn);
  promptBtn.dispatchEvent({ type: "click", target: promptBtn, preventDefault: () => {}, stopPropagation: () => {} });
  await new Promise(r => setTimeout(r, 0));
  record("Probe 49: Prompt kopiert", "true",
    String(typeof copied6 === "string" && copied6.indexOf("SBKIM-Such-Agent") >= 0),
    typeof copied6 === "string" && copied6.indexOf("SBKIM-Such-Agent") >= 0);
  // KI hat eine eigene App (App-Link) → öffnen ist gewollt (parallel, PWA bleibt).
  record("Probe 49: KI-Prompt öffnet die KI (parallel-App-Weg)", "true",
    String(typeof opened6 === "string" && /chatgpt/.test(opened6)),
    typeof opened6 === "string" && /chatgpt/.test(opened6));
  // Neustart: Frage steht wieder im Feld (auch ohne gerenderte Treffer).
  delete w6.SbkimSearchWidget;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w6, w6, w6, console);
  const W6b = w6.SbkimSearchWidget;
  await W6b.init({ areas: { app: false, knoten: false, internet: true } });
  const root6b = stub6.getElementById("sbkim-search-widget");
  eq("Probe 49: Frage nach Neustart wieder im Feld", "honig aus der walachei",
    queryFirst(root6b, ".sbkim-sw-input").value);
  globalThis.window = stub;

  // ---- Probe 50: App-aktualisieren (🔄 Hard-Reload), opt-in ----
  record("Probe 50: reload exportiert", "function", typeof W.reload, typeof W.reload === "function");
  // Default: KEIN 🔄-Knopf (Widget-Kern bleibt contained).
  record("Probe 50: Default kein 🔄-Knopf", "true",
    String(!queryFirst(root, ".sbkim-sw-reloadbtn")), !queryFirst(root, ".sbkim-sw-reloadbtn"));
  // Mit reloadButton:true → Knopf da; Klick leert Cache + meldet SW ab + reload.
  const stub7 = makeStubDocument();
  const ls7 = makeStubLocalStorage();
  let reloaded7 = false; const deleted7 = []; let unreg7 = 0;
  const w7 = Object.assign({}, stub);
  w7.document = stub7; w7.localStorage = ls7; delete w7.SbkimSearchWidget;
  /* ⚠ 2026-09-08 (Sage #950): `caches` und `getRegistrations()` gehoeren dem URSPRUNG.
     Der Knopf loeschte bis dahin ALLE Vorraete und meldete ALLE Worker der rund
     zwanzig Apps auf lausiklauskn-png.github.io ab — und diese Probe verlangte
     genau das („Cache-Eintraege geleert", „Service-Worker abgemeldet", ohne zu
     fragen, WESSEN). Jetzt: "x" ist der Vorrat einer fremden App und muss STEHEN
     bleiben; abgemeldet wird nur die EIGENE Registrierung (getRegistration,
     Einzahl); getRegistrations darf nie gerufen werden. */
  let fremdAbgemeldet7 = 0;
  w7.SBKIM_VORRAT_PRAEFIX = "sbkim-shell-";
  w7.caches = { keys: async () => ["sbkim-shell-v1", "x"], delete: async (k) => { deleted7.push(k); return true; } };
  w7.navigator = { serviceWorker: {
    getRegistration: async () => ({ unregister: async () => { unreg7++; return true; } }),
    getRegistrations: async () => { fremdAbgemeldet7++; return [{ unregister: async () => { fremdAbgemeldet7++; return true; } }]; },
  } };
  w7.location = { reload: () => { reloaded7 = true; } };
  globalThis.window = w7;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w7, w7, w7, console);
  const W7 = w7.SbkimSearchWidget;
  await W7.init({ areas: { app: true, knoten: false, internet: false }, reloadButton: true });
  W7.expand();
  const root7 = stub7.getElementById("sbkim-search-widget");
  const reloadBtn = queryFirst(root7, ".sbkim-sw-reloadbtn");
  record("Probe 50: mit Option ist 🔄-Knopf da", "true", String(!!reloadBtn), !!reloadBtn);
  reloadBtn.dispatchEvent({ type: "click", target: reloadBtn, stopPropagation: () => {} });
  await new Promise(r => setTimeout(r, 0));
  await new Promise(r => setTimeout(r, 0));
  eq("Probe 50: NUR der eigene Vorrat geleert (fremdes \"x\" bleibt)", "sbkim-shell-v1", deleted7.join(","));
  record("Probe 50: eigener Service-Worker abgemeldet", "true", String(unreg7 >= 1), unreg7 >= 1);
  record("Probe 50: getRegistrations() wird NICHT gerufen (kein fremder Worker abgemeldet)", "0", String(fremdAbgemeldet7), fremdAbgemeldet7 === 0);
  record("Probe 50: Seite neu geladen", "true", String(reloaded7), reloaded7);
  // Ohne SBKIM_VORRAT_PRAEFIX: fail-soft — KEIN Vorrat wird geloescht (lieber einer zu viel als zwanzig fremde zu wenig).
  const stub7b = makeStubDocument(); const deleted7b = []; let reloaded7b = false;
  const w7b = Object.assign({}, stub);
  w7b.document = stub7b; w7b.localStorage = makeStubLocalStorage(); delete w7b.SbkimSearchWidget; delete w7b.SBKIM_VORRAT_PRAEFIX;
  w7b.caches = { keys: async () => ["sbkim-shell-v1", "x"], delete: async (k) => { deleted7b.push(k); return true; } };
  w7b.navigator = { serviceWorker: { getRegistration: async () => null } };
  w7b.location = { reload: () => { reloaded7b = true; } };
  globalThis.window = w7b;
  new Function("global", "window", "globalThis", "console",
    readFileSync(resolve(repoRoot, "src/modules/22_such_widget.js"), "utf8"))(w7b, w7b, w7b, console);
  await w7b.SbkimSearchWidget.init({ areas: { app: true, knoten: false, internet: false }, reloadButton: true });
  w7b.SbkimSearchWidget.expand();
  const reloadBtn7b = queryFirst(stub7b.getElementById("sbkim-search-widget"), ".sbkim-sw-reloadbtn");
  reloadBtn7b.dispatchEvent({ type: "click", target: reloadBtn7b, stopPropagation: () => {} });
  await new Promise(r => setTimeout(r, 0)); await new Promise(r => setTimeout(r, 0));
  eq("Probe 50: ohne SBKIM_VORRAT_PRAEFIX wird KEIN Vorrat geloescht", "", deleted7b.join(","));
  record("Probe 50: ohne Praefix laedt die Seite trotzdem neu", "true", String(reloaded7b), reloaded7b);
  globalThis.window = stub;

  // ---- Probe 51: Schärfen-Mikro + KI-Zusammenfassung („warum diese Reihenfolge") ----
  // SbkimSpeech-Stub ist seit Probe 16 aktiv → Schärfen-Mikro hängt Text ans Feld.
  const ctxField = queryFirst(root, ".sbkim-sw-aicontext");
  const ctxMic = queryFirst(root, ".sbkim-sw-ctxvoice");
  record("Probe 51: Schärfen-Mikro vorhanden", "true", String(!!ctxMic), !!ctxMic);
  ctxField.value = "zweck";
  ctxMic.dispatchEvent({ type: "click", target: ctxMic, stopPropagation: () => {} });
  record("Probe 51: erkannter Text ans Schärfen-Feld angehängt", "true",
    String(ctxField.value === "zweck erkannt"), ctxField.value === "zweck erkannt");
  // parseAiSummary + Objekt-Form von parseAiAnswer.
  const aiObj = '```json\n{"zusammenfassung":"Hamburg-Quellen zuerst, weil ortsbezogen.","treffer":[{"titel":"Hamburg Integration","url":"https://hh.example/int","quelle":"hh.example","text":"Beratung"}]}\n```';
  eq("Probe 51: parseAiSummary zieht Zusammenfassung", "Hamburg-Quellen zuerst, weil ortsbezogen.", W.parseAiSummary(aiObj));
  eq("Probe 51: parseAiAnswer (Objekt-Form) liefert Treffer", "1", String(W.parseAiAnswer(aiObj).length));
  // Render: Zusammenfassung erscheint über den Treffern + 🔊-Knopf.
  W.setAiAnswer(aiObj);
  await W.init({ areas: { app: false, knoten: false, internet: true }, richter: false });
  queryFirst(root, ".sbkim-sw-input").value = "neuer mitarbeiter hamburg";
  const sb51 = queryFirst(root, ".sbkim-sw-search");
  sb51.dispatchEvent({ type: "click", target: sb51, stopPropagation: () => {}, preventDefault: () => {} });
  await new Promise(r => setTimeout(r, 0));
  await new Promise(r => setTimeout(r, 0));
  const sumEl = queryFirst(root, ".sbkim-sw-summary");
  record("Probe 51: Zusammenfassungs-Block gerendert", "true", String(!!sumEl), !!sumEl);
  const sumText = sumEl ? queryFirst(sumEl, ".sbkim-sw-summary-text") : null;
  record("Probe 51: Zusammenfassungs-Text korrekt", "true",
    String(!!sumText && /ortsbezogen/.test(sumText.textContent)), !!sumText && /ortsbezogen/.test(sumText.textContent));
  const sayBtn51 = sumEl ? queryFirst(sumEl, ".sbkim-sw-saybtn") : null;
  record("Probe 51: 🔊 Vorlesen-Knopf da", "true", String(!!sayBtn51), !!sayBtn51);
  let sayThrew = false;
  try { if (sayBtn51) sayBtn51.dispatchEvent({ type: "click", target: sayBtn51, preventDefault: () => {}, stopPropagation: () => {} }); } catch (e) { sayThrew = true; }
  record("Probe 51: Vorlesen ohne TTS wirft nicht", "false", String(sayThrew), sayThrew === false);
  // Mit TTS-Stub: erkennt die Sprache der (deutschen) Zusammenfassung → de-Stimme.
  let spoken51 = null;
  stub.SpeechSynthesisUtterance = function (t) { this.text = t; this.lang = ""; this.voice = null; };
  stub.speechSynthesis = { speaking: false, cancel() {}, speak(u) { spoken51 = u; }, getVoices: () => [{ lang: "de-DE" }, { lang: "en-US" }, { lang: "ru-RU" }] };
  if (sayBtn51) sayBtn51.dispatchEvent({ type: "click", target: sayBtn51, preventDefault: () => {}, stopPropagation: () => {} });
  eq("Probe 51: Vorlesen wählt die deutsche Sprache", "de-DE", spoken51 ? spoken51.lang : "");
  record("Probe 51: passende Stimme gewählt", "true",
    String(!!(spoken51 && spoken51.voice && spoken51.voice.lang === "de-DE")),
    !!(spoken51 && spoken51.voice && spoken51.voice.lang === "de-DE"));
  delete stub.SpeechSynthesisUtterance; delete stub.speechSynthesis;

  // Probe 52 (A11B-Inc-2): Knoten-Detail-Frage-Fluss im Detail-Overlay.
  record("Probe 52: merkItemOf trägt nodeId (Knoten-Treffer)", "true",
    String(/nodeId: t\.nodeId \|\| null/.test(src)), /nodeId: t\.nodeId \|\| null/.test(src));
  record("Probe 52: Detail-Karte hat Knoten-Ask-Sektion (if item.nodeId)", "true",
    String(/if \(item\.nodeId\)/.test(src) && /Frage an diesen Knoten/.test(src)),
    /if \(item\.nodeId\)/.test(src) && /Frage an diesen Knoten/.test(src));
  record("Probe 52: Ask fragt gezielt via queryNodeFn(item.nodeId, frage)", "true",
    String(/queryNodeFn\(item\.nodeId, frage\)/.test(src)), /queryNodeFn\(item\.nodeId, frage\)/.test(src));
  record("Probe 52: fail-soft ohne Live-Pfad (Hinweis auf „Voll mitmachen“)", "true",
    String(/Voll mitmachen/.test(src)), /Voll mitmachen/.test(src));

  // Probe 53 (A11B-Inc-3): „🤝 verbinden" nach der Antwort via connectNode.
  record("Probe 53: connectNode-Fläche (options.connectNode)", "true",
    String(/options\.connectNode === "function"/.test(src) && /var connectNodeFn = null/.test(src)),
    /options\.connectNode === "function"/.test(src) && /var connectNodeFn = null/.test(src));
  record("Probe 53: Verbinden-Knopf erscheint nach Antwort (if connectNodeFn)", "true",
    String(/typeof connectNodeFn === "function"/.test(src) && /mit diesem Knoten verbinden/.test(src)),
    /typeof connectNodeFn === "function"/.test(src) && /mit diesem Knoten verbinden/.test(src));
  record("Probe 53: ruft connectNodeFn(item.nodeId), 0.80-Schwelle ehrlich benannt", "true",
    String(/connectNodeFn\(item\.nodeId\)/.test(src) && /Andock-Schwelle/.test(src)),
    /connectNodeFn\(item\.nodeId\)/.test(src) && /Andock-Schwelle/.test(src));
  record("Probe 53: _meta.liveNodeConnect exponiert", "true",
    String(/get liveNodeConnect\(\)/.test(src)), /get liveNodeConnect\(\)/.test(src));
}

const finalize = () => {
  let allOk = true;
  console.log("\n=== Bau 22 Such-Widget Smoke-Test ===");
  for (const r of results) {
    const mark = r.ok ? "✓" : "✗";
    console.log(`${mark} ${r.probe}\n   erwartet: ${r.expected}\n   erhalten: ${r.actual}`);
    if (!r.ok) allOk = false;
  }
  console.log(`\nTotal: ${results.length} Proben, ${results.filter(r => r.ok).length} grün, ${results.filter(r => !r.ok).length} rot.`);
  if (!allOk) process.exit(1);
};

run().then(finalize).catch((err) => {
  console.error("Smoke-Test-Runner hat unerwartet geworfen:", err);
  process.exit(1);
});
