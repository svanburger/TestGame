// Kontrollerar allt innehåll: format, längder, att nycklar och id finns och att inget är dubbelt.
//   node konto/verktyg/innehall.mjs
import fs from "node:fs"; import path from "node:path";
const rot = path.dirname(path.dirname(new URL(import.meta.url).pathname)), dir = path.join(rot, "innehall");
const filer = fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort((a, b) => (b === "grund.js") - (a === "grund.js") || a.localeCompare(b));
const kod = [fs.readFileSync(path.join(rot, "manus.js"), "utf8"), ...filer.map((f) => fs.readFileSync(path.join(dir, f), "utf8"))].join("\n;\n");
const { MANUS, NAMN, POST, SENARE, SCENER, DAGPLAN, AFFARER, FIKA, LEKTIONER, OGONBLICK, HJALP, SIGNATUR, FRAN, INRINGT, EXTRA_POST, LUFT_MEJL } = new Function(kod + ";return { MANUS, NAMN, POST, SENARE, SCENER, DAGPLAN, AFFARER, FIKA, LEKTIONER, OGONBLICK, HJALP, SIGNATUR, FRAN, INRINGT, EXTRA_POST, LUFT_MEJL };")();
let fel = 0; const F = (...a) => { fel++; console.log("FEL", ...a); };
const REL = new Set(Object.values(FRAN)), KAN = new Set(["rapport", "pres", "system", "avtal", "makro"]);
const VARDEN = { kvitto: ["betalt", "bluff", "arligt"], skip: ["sann", "lojal", "slug"], vdfraga: ["sann", "floskel", "lovade"], elsa: ["larde", "utnyttjade"], niklas: ["stottade", "undergravde"], chefen: ["hjalpte", "svek"], pekade: ["vidar", "jonas", "stjarnan", "bastisen", "dimman", "elsa", "sjalv", "ingen"], granskning: ["sann", "putsade", "skyllde"], litade_vidar: [1], litade_sassa: [1], skriftligt: [1] };
const langd = (t, n, var_) => { if (typeof t !== "string" || !t.trim()) F(var_, "text saknas"); else { if (t.length > n) F(var_, `${t.length} tecken, högst ${n}:`, t); if (/[–—]/.test(t)) F(var_, "tankstreck:", t); } };
function utfall(u, v) {
  for (const k in u.e || {}) { if (!"FLEK".includes(k) || typeof u.e[k] !== "number") F(v, "e." + k); if (k !== "K" && Math.abs(u.e[k]) > 25) F(v, "för stort", k, u.e[k]); }
  for (const k in u.r || {}) if (!REL.has(k) || Math.abs(u.r[k]) > 4) F(v, "r." + k);
  for (const k in u.kan || {}) if (!KAN.has(k)) F(v, "kan." + k);
  for (const k in u.f || {}) if (VARDEN[k] && !VARDEN[k].includes(u.f[k])) F(v, "flagga", k, u.f[k]);
  if (u.sen && (!Array.isArray(u.sen) || typeof u.sen[0] !== "number" || !SENARE[u.sen[1]])) F(v, "sen pekar på mejl som saknas:", JSON.stringify(u.sen));
  if (u.sparken && !SCENER[u.sparken]) F(v, "scenen saknas", u.sparken);
  if (u.efter) langd(u.efter, 130, v + ".efter");
}
const idn = new Set();
function mejl(m, v) {
  if (m.id) { if (idn.has(m.id)) F(v, "id finns redan", m.id); idn.add(m.id); }
  if (!FRAN[m.fran] && !SIGNATUR[m.fran]) F(v, "okänd avsändare (lägg till i SIGNATUR):", m.fran);
  langd(m.amne, 40, v + ".amne"); langd(m.text, 220, v + ".text");
  if (m.om && typeof m.om !== "function") F(v, "om ska vara en funktion");
  if (m.hjalp) { if (!HJALP[m.hjalp]) F(v, "HJALP saknas", m.hjalp); return; }
  if (m.bara) return;
  if (!Array.isArray(m.val) || m.val.length < 2 || m.val.length > 3) return F(v, "två eller tre val");
  m.val.forEach((x, i) => { langd(x.k, 46, `${v}.val${i}.k`); langd(x.s, 140, `${v}.val${i}.s`); utfall(x, `${v}.val${i}`); });
  if (m.tyst) utfall(m.tyst, v + ".tyst");
}
for (const d in POST) { if (!(d >= 1 && d <= 30)) F("POST dag", d); POST[d].forEach((m, i) => { if (!m.id) F(`POST ${d}:${i} saknar id`); mejl(m, `POST ${d} ${m.id || i}`); }); if (POST[d].filter((m) => m.bara).length > 2) F("POST", d, "för många som bara läses"); }
LUFT_MEJL.forEach((m) => mejl(m, "LUFT " + m.id));
for (const d in EXTRA_POST) EXTRA_POST[d].forEach((m) => mejl(m, `EXTRA_POST ${d} ${m.id}`));
for (const k in SENARE) mejl(SENARE[k], "SENARE " + k);
const anvand = new Set();
function steg(l, v) {
  if (!Array.isArray(l)) return F(v, "steg ska vara en lista");
  l.forEach((s, i) => {
    const w = `${v}[${i}]`;
    if (typeof s === "string") { anvand.add(s); if (!MANUS[s]) F(w, "replik saknas", s); return; }
    if (s.val) { if (i === 0 && !v.includes(".sag") && !v.includes(".da") && !v.includes(".annars")) F(w, "val måste komma efter en replik"); if (s.val.length < 2 || s.val.length > 5) F(w, "2–5 val"); s.val.forEach(([k, u], j) => { langd(k, 50, `${w}.val${j}`); utfall(u, `${w}.val${j}`); if (u.sag) steg(u.sag, `${w}.val${j}.sag`); }); return; }
    if (s.om) { if (typeof s.om !== "function") F(w, "om"); if (s.da) steg(s.da, w + ".da"); if (s.annars) steg(s.annars, w + ".annars"); if (!s.da && !s.annars) F(w, "om utan da/annars"); return; }
    if (typeof s.gor === "string") return;
    F(w, "okänt steg", JSON.stringify(s));
  });
}
for (const k in SCENER) { steg(SCENER[k].steg, "SCEN " + k); if (SCENER[k].plats && !["mote", "telefon"].includes(SCENER[k].plats)) F("SCEN", k, "plats"); }
const spelas = new Set();
for (const d in DAGPLAN) for (const n of ["morgon", "mitt", "kvall"]) for (const s of DAGPLAN[d][n] || []) { spelas.add(s); if (!SCENER[s]) F(`DAGPLAN ${d}.${n}: scenen saknas`, s); }
for (const k in SCENER) if (!spelas.has(k) && !SCENER[k].fri) F("SCEN spelas aldrig (lägg i DAGPLAN eller sätt fri: true):", k);
for (const c of INRINGT) { steg(c.steg, "INRINGT " + c.id); utfall(c.missad, "INRINGT " + c.id + ".missad"); if (!c.missad.efter) F("INRINGT", c.id, "missad.efter"); }
for (const k in MANUS) { const [vem, t] = MANUS[k]; if (!NAMN[vem] && vem !== "kund") F("MANUS", k, "okänd röst", vem); if (!/^(v1|v2|fre|ovr|ring|hyra|ratt)\//.test(k)) langd(t, k.startsWith("in/") ? 190 : 170, "MANUS " + k); }
for (const a of AFFARER) {
  const v = "AFFÄR " + a.id; if (idn.has("a:" + a.id)) F(v, "dubbel"); idn.add("a:" + a.id);
  langd(a.namn, 30, v); langd(a.typ, 16, v); langd(a.hur, 180, v + ".hur"); if (typeof a.varde !== "number" || !(a.fran >= 1 && a.fran <= 29)) F(v, "varde/fran");
  let salt = 0;
  a.steg.forEach((s, i) => { langd(s.text, 250, `${v}.${i}`); if (s.val.length < 2 || s.val.length > 4) F(v, i, "2–4 val"); if (s.val.every((x) => x.kraver)) F(v, i, "alla val är låsta");
    s.val.forEach((x, j) => { const w = `${v}.${i}.${j}`; langd(x.k, 54, w); const u = (o) => { langd(o.text, 200, w + ".text"); utfall(o, w); if (!(["salt", "dod", "luft"].includes(o.till) || a.steg[o.till])) F(w, "till", o.till); if (o.till === "salt") salt++; }; u(x); if (x.chans) { if (!x.miss) F(w, "miss saknas"); else u(x.miss); } for (const k in x.kraver?.kan || {}) if (!KAN.has(k)) F(w, "kraver.kan", k); for (const k in x.kraver?.rel || {}) if (!REL.has(k)) F(w, "kraver.rel", k); }); });
  if (!salt) F(v, "går aldrig att sälja");
}
for (const k in FIKA) { const v = "FIKA " + k; if (!REL.has(k)) F(v, "okänd"); if (FIKA[k].rader?.length !== 5) F(v, "fem rader"); else FIKA[k].rader.forEach((r) => langd(r, 90, v)); FIKA[k].samtal.forEach((s, i) => { langd(s.text, 240, `${v}.${i}`); if (s.val.length < 2 || s.val.length > 3) F(v, i, "två eller tre val"); s.val.forEach((x) => { langd(x.k, 50, `${v}.${i}`); langd(x.text, 190, `${v}.${i}`); utfall(x, `${v}.${i}`); }); }); }
const uppg = (h, v) => { langd(h.titel, 40, v); langd(h.bra, 160, v); langd(h.daligt, 160, v); h.steg.forEach((s, i) => { langd(s.fraga, 170, `${v}.${i}`); if (s.val) { if (!s.val.some((x) => x[2])) F(v, i, "inget rätt svar"); s.val.forEach((x) => { langd(x[0], 60, `${v}.${i}`); langd(x[3], 150, `${v}.${i}`); }); } else if (s.falt) s.falt.forEach((f) => { if (!f[1][f[2]] || !f[1][f[3]]) F(v, i, "falt"); }); else F(v, i, "val eller falt"); }); };
for (const k in HJALP) uppg(HJALP[k], "HJALP " + k);
for (const l of LEKTIONER) { if (!KAN.has(l.kan) || !(l.niva >= 1 && l.niva <= 3)) F("LEKTION", l.titel); uppg(l, "LEKTION " + l.titel); }
OGONBLICK.forEach((o, i) => { langd(o.rubrik, 60, "ÖGONBLICK " + i); if (o.text) langd(o.text, 110, "ÖGONBLICK " + i); if (!o.fran || !o.till) F("ÖGONBLICK", i, "fran/till"); });
const mj = Object.values(POST).flat().length, tecken = Object.entries(MANUS).filter(([, [v]]) => v !== "du").reduce((a, [, [, t]]) => a + t.length, 0);
console.log(`${fel ? fel + " fel" : "Inga fel"}. Mejl ${mj} + ${Object.keys(SENARE).length} senare, scener ${Object.keys(SCENER).length}, affärer ${AFFARER.length}, fikasamtal ${Object.values(FIKA).reduce((a, f) => a + f.samtal.length, 0)}, lektioner ${LEKTIONER.length}, hjälp ${Object.keys(HJALP).length}, ögonblick ${OGONBLICK.length}, röstrepliker ${Object.values(MANUS).filter(([v]) => v !== "du").length} (${tecken} tecken)`);
console.log("Mejl per dag:", Object.keys(POST).map((d) => d + ":" + POST[d].length).join(" "));
process.exit(fel ? 1 : 0);
