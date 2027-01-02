// =====================================================================
//  GRAFIKEN i Flyttlasset: allt som ritas, i serietidningsstil.
//  Själva spelet finns i game.js och ljuden i ljud.js. Filerna delar
//  samma variabler, och game.js laddas sist.
//
//  Innehåll: penna och raster, seriebokstäver, ikoner, sakerna, bilen,
//  landskapet, smällar och skärvor, knappar och mynt, varje bild.
// =====================================================================
"use strict";

// ---------------------------------------------------------------------
//  Penna och raster. Saker ritas i meter, med y uppåt och mitten i 0,0.
// ---------------------------------------------------------------------
const STRECK = "#1d2440";
const GUL = "#ffd23f", ROD = "#ef4b3c", GRON = "#4cb963", BLA = "#2f8fd8", PAPPER = "#fffaf0";
const PENNA = 0.075;   // Konturens tjocklek i meter

function form(farg, f, utanStreck) {
  c.beginPath();
  f();
  c.fillStyle = farg;
  c.fill();
  if (!utanStreck) { c.strokeStyle = STRECK; c.lineWidth = PENNA; c.lineJoin = "round"; c.stroke(); }
}
const ruta = (x, y, b, h, r) => c.roundRect(x - b / 2, y - h / 2, b, h, r === undefined ? 0.08 : r);
const rund = (x, y, r, r2) => c.ellipse(x, y, r, r2 || r, 0, 0, Math.PI * 2);
const bit = (farg, x, y, b, h, r, utan) => form(farg, () => ruta(x, y, b, h, r), utan);
const prick = (farg, x, y, r, r2, utan) => { c.beginPath(); form(farg, () => rund(x, y, r, r2), utan); };
const punkter = (...p) => { c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); };
function linje(farg, tjock, ...p) {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.strokeStyle = farg;
  c.lineWidth = tjock;
  c.lineCap = c.lineJoin = "round";
  c.stroke();
}

// Rasterprickar, som i en gammal serietidning. Görs en gång per färg.
const rasterlager = {};
function rasterfarg(farg) {
  if (!rasterlager[farg]) {
    const d = document.createElement("canvas");
    d.width = d.height = 32;
    const k = d.getContext("2d");
    k.fillStyle = farg;
    for (const [x, y] of [[8, 8], [24, 24]]) { k.beginPath(); k.arc(x, y, 6.2, 0, 7); k.fill(); }
    rasterlager[farg] = k.createPattern(d, "repeat");
  }
  return rasterlager[farg];
}
const SKUGGA = "rgba(29,36,64,0.3)", LJUS = "rgba(255,255,255,0.4)";
// Fyll en form med prickar. tat är hur stor en prickruta är (meter eller bildpunkter).
function raster(farg, tat, f) {
  c.beginPath();
  f();
  c.save();
  c.scale(tat / 32, tat / 32);
  c.fillStyle = rasterfarg(farg);
  c.fill();
  c.restore();
}
const skuggruta = (x, y, b, h, r) => raster(SKUGGA, 0.17, () => ruta(x, y, b, h, r || 0));

// Flera cirklar som smälter ihop till en kontur: trädkronor, moln, rök
function klunga(farg, cirklar, tjock) {
  c.fillStyle = STRECK;
  c.beginPath();
  for (const [x, y, r] of cirklar) { c.moveTo(x + r, y); c.arc(x, y, r + tjock, 0, 7); }
  c.fill();
  c.fillStyle = farg;
  c.beginPath();
  for (const [x, y, r] of cirklar) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }
  c.fill();
}

// ---------------------------------------------------------------------
//  Seriebokstäver. Varje bokstav är streck på en yta som är 1 hög.
//  Först bredden, sedan strecken (x, y, x, y ...) med y nedåt.
// ---------------------------------------------------------------------
const BOKSTAV = {
  A: [0.66, [0, 1, 0.33, 0, 0.66, 1], [0.13, 0.68, 0.53, 0.68]],
  B: [0.58, [0.38, 0.48, 0, 0.48, 0, 0, 0.36, 0, 0.53, 0.13, 0.53, 0.34, 0.38, 0.48, 0.58, 0.64, 0.58, 0.85, 0.4, 1, 0, 1, 0, 0.48]],
  C: [0.58, [0.58, 0.16, 0.42, 0, 0.18, 0, 0, 0.2, 0, 0.8, 0.18, 1, 0.42, 1, 0.58, 0.84]],
  D: [0.6, [0, 0, 0, 1, 0.34, 1, 0.6, 0.76, 0.6, 0.24, 0.34, 0, 0, 0]],
  E: [0.48, [0.48, 0, 0, 0, 0, 1, 0.48, 1], [0, 0.5, 0.4, 0.5]],
  F: [0.48, [0.48, 0, 0, 0, 0, 1], [0, 0.5, 0.4, 0.5]],
  G: [0.62, [0.58, 0.16, 0.42, 0, 0.18, 0, 0, 0.2, 0, 0.8, 0.18, 1, 0.42, 1, 0.62, 0.82, 0.62, 0.55, 0.38, 0.55]],
  H: [0.58, [0, 0, 0, 1], [0.58, 0, 0.58, 1], [0, 0.5, 0.58, 0.5]],
  I: [0.02, [0.01, 0, 0.01, 1]],
  J: [0.42, [0.42, 0, 0.42, 0.8, 0.26, 1, 0.12, 1, 0, 0.84]],
  K: [0.56, [0, 0, 0, 1], [0.54, 0, 0, 0.56], [0.2, 0.38, 0.56, 1]],
  L: [0.46, [0, 0, 0, 1, 0.46, 1]],
  M: [0.78, [0, 1, 0, 0, 0.39, 0.6, 0.78, 0, 0.78, 1]],
  N: [0.6, [0, 1, 0, 0, 0.6, 1, 0.6, 0]],
  O: [0.64, [0.2, 0, 0.44, 0, 0.64, 0.22, 0.64, 0.78, 0.44, 1, 0.2, 1, 0, 0.78, 0, 0.22, 0.2, 0]],
  P: [0.54, [0, 1, 0, 0, 0.36, 0, 0.54, 0.15, 0.54, 0.42, 0.36, 0.57, 0, 0.57]],
  Q: [0.66, [0.2, 0, 0.44, 0, 0.64, 0.22, 0.64, 0.78, 0.44, 1, 0.2, 1, 0, 0.78, 0, 0.22, 0.2, 0], [0.4, 0.72, 0.68, 1.04]],
  R: [0.56, [0, 1, 0, 0, 0.36, 0, 0.54, 0.15, 0.54, 0.42, 0.36, 0.57, 0, 0.57], [0.3, 0.57, 0.56, 1]],
  S: [0.54, [0.54, 0.14, 0.38, 0, 0.16, 0, 0, 0.14, 0, 0.34, 0.14, 0.46, 0.4, 0.54, 0.54, 0.67, 0.54, 0.86, 0.38, 1, 0.15, 1, 0, 0.86]],
  T: [0.56, [0, 0, 0.56, 0], [0.28, 0, 0.28, 1]],
  U: [0.6, [0, 0, 0, 0.78, 0.2, 1, 0.4, 1, 0.6, 0.78, 0.6, 0]],
  V: [0.62, [0, 0, 0.31, 1, 0.62, 0]],
  W: [0.9, [0, 0, 0.2, 1, 0.45, 0.35, 0.7, 1, 0.9, 0]],
  X: [0.58, [0, 0, 0.58, 1], [0.58, 0, 0, 1]],
  Y: [0.6, [0, 0, 0.3, 0.5, 0.6, 0], [0.3, 0.5, 0.3, 1]],
  Z: [0.54, [0, 0, 0.54, 0, 0, 1, 0.54, 1]],
  0: [0.56, [0.18, 0, 0.38, 0, 0.56, 0.22, 0.56, 0.78, 0.38, 1, 0.18, 1, 0, 0.78, 0, 0.22, 0.18, 0]],
  1: [0.26, [0, 0.2, 0.24, 0, 0.24, 1]],
  2: [0.52, [0, 0.18, 0.16, 0, 0.36, 0, 0.52, 0.16, 0.52, 0.36, 0, 1, 0.54, 1]],
  3: [0.52, [0, 0.12, 0.16, 0, 0.36, 0, 0.5, 0.14, 0.5, 0.34, 0.34, 0.48, 0.2, 0.48], [0.34, 0.48, 0.52, 0.62, 0.52, 0.84, 0.36, 1, 0.16, 1, 0, 0.88]],
  4: [0.58, [0.42, 1, 0.42, 0, 0, 0.68, 0.58, 0.68]],
  5: [0.52, [0.5, 0, 0.06, 0, 0.02, 0.46, 0.34, 0.42, 0.52, 0.58, 0.52, 0.82, 0.36, 1, 0.14, 1, 0, 0.88]],
  6: [0.54, [0.46, 0.04, 0.28, 0, 0.04, 0.32, 0, 0.78, 0.18, 1, 0.36, 1, 0.54, 0.82, 0.54, 0.62, 0.38, 0.46, 0.18, 0.46, 0, 0.62]],
  7: [0.52, [0, 0, 0.52, 0, 0.18, 1]],
  8: [0.54, [0.2, 0, 0.34, 0, 0.5, 0.13, 0.5, 0.33, 0.34, 0.47, 0.2, 0.47, 0.04, 0.33, 0.04, 0.13, 0.2, 0], [0.2, 0.47, 0, 0.63, 0, 0.85, 0.18, 1, 0.36, 1, 0.54, 0.85, 0.54, 0.63, 0.34, 0.47]],
  9: [0.54, [0.08, 0.96, 0.26, 1, 0.5, 0.68, 0.54, 0.22, 0.36, 0, 0.18, 0, 0, 0.18, 0, 0.38, 0.16, 0.54, 0.36, 0.54, 0.54, 0.38]],
  "!": [0.02, [0.01, 0, 0.01, 0.6], [0.01, 0.99, 0.01, 1]],
  "-": [0.34, [0, 0.55, 0.34, 0.55]],
  "−": [0.4, [0, 0.52, 0.4, 0.52]],
  "+": [0.46, [0, 0.52, 0.46, 0.52], [0.23, 0.29, 0.23, 0.75]],
  "×": [0.36, [0, 0.34, 0.36, 0.7], [0.36, 0.34, 0, 0.7]],
  "?": [0.5, [0, 0.16, 0.16, 0, 0.34, 0, 0.5, 0.15, 0.5, 0.34, 0.25, 0.5, 0.25, 0.64], [0.25, 0.99, 0.25, 1]],
  ".": [0.02, [0.01, 0.99, 0.01, 1]],
  " ": [0.16],
};
{
  // Å, Ä och Ö: samma bokstav, lite lägre, med ring eller prickar
  const lag = (b, ...extra) => [BOKSTAV[b][0], ...BOKSTAV[b].slice(1).map((l) => l.map((v, i) => (i % 2 ? 0.3 + v * 0.7 : v))), ...extra];
  BOKSTAV["Å"] = lag("A", [0.33, -0.05, 0.34, -0.05]);
  BOKSTAV["Ä"] = lag("A", [0.1, -0.02, 0.11, -0.02], [0.55, -0.02, 0.56, -0.02]);
  BOKSTAV["Ö"] = lag("O", [0.14, -0.02, 0.15, -0.02], [0.49, -0.02, 0.5, -0.02]);
  BOKSTAV["É"] = BOKSTAV.E;
}
const GLES = 0.3;   // Från en bokstav till nästa
function serieBredd(s, h) {
  let b = 0;
  for (const z of String(s).toUpperCase()) if (BOKSTAV[z]) b += BOKSTAV[z][0] + GLES;
  return Math.max(0, b - GLES + 0.2) * h;
}
const ordlager = new Map();
function ordstig(s) {
  s = String(s).toUpperCase();
  if (!ordlager.has(s)) {
    if (ordlager.size > 200) ordlager.clear();
    const p = new Path2D();
    let x = 0;
    for (const z of s) {
      const b = BOKSTAV[z];
      if (!b) continue;
      for (const l of b.slice(1)) for (let i = 0; i < l.length; i += 2) p[i ? "lineTo" : "moveTo"](x + l[i], l[i + 1]);
      x += b[0] + GLES;
    }
    ordlager.set(s, p);
  }
  return ordlager.get(s);
}
// Skriv med seriebokstäver. h är höjden, y är mitten. kant är konturens färg.
function serietext(s, x, y, h, farg, kant, just) {
  const b = serieBredd(s, h), x0 = just === "left" ? x : just === "right" ? x - b : x - b / 2, p = ordstig(s);
  c.save();
  c.translate(x0 + h * 0.1, y - h / 2);
  c.scale(h, h);
  c.lineCap = c.lineJoin = "round";
  if (kant) {
    c.strokeStyle = kant;
    c.lineWidth = 0.46;
    c.stroke(p);
    c.translate(0.03, 0.07);
    c.stroke(p);
    c.translate(-0.03, -0.07);
  }
  c.strokeStyle = farg;
  c.lineWidth = 0.2;
  c.stroke(p);
  c.restore();
}

// ---------------------------------------------------------------------
//  Ikonerna. Ritade på en yta som är 24 gånger 24. Samma stigar används
//  på duken och som svg i knapparna. Varje del: stig, färg och streck.
//  "F" är ikonens huvudfärg, som går att byta. Färgen null betyder bara streck.
// ---------------------------------------------------------------------
const IKONER = {
  hem: ["#ffffff", ["M5 11v9.5h14V11L12 5Z", "F"], ["M2.5 12.2 12 3.6l9.5 8.6", null, ROD, 2.6], ["M10 20.5v-5.3h4v5.3", ROD]],
  paus: ["#ffffff", ["M5.5 4.5h4.4v15H5.5Z", "F"], ["M14.1 4.5h4.4v15h-4.4Z", "F"]],
  spela: ["#ffffff", ["M7 4 20 12 7 20Z", "F"]],
  ljud: ["#ffffff", ["M3 9h4l5.5-4.5v15L7 15H3Z", "F"], ["M16 9q2 3 0 6", null, GUL, 1.6], ["M18.8 6.2q4 5.8 0 11.6", null, GUL, 1.6]],
  ljudav: ["#ffffff", ["M3 9h4l5.5-4.5v15L7 15H3Z", "F"], ["M16 9.2l5 5.6M21 9.2l-5 5.6", null, ROD, 1.8]],
  verkstad: ["#dfe7ee", ["M20.8 7.2a5.3 5.3 0 0 1-7 6l-6.3 6.7a2.3 2.3 0 0 1-3.4-3.3l6.6-6.4a5.3 5.3 0 0 1 6-7l-3 3.1.5 3 3.1.7Z", "F"], ["M6 18.1h.01", null]],
  byta: [GUL, ["M3 5.8h10.5V2.8L21.3 7.6l-7.8 4.8V9.4H3Z", "F"], ["M21 14.6H10.5v-3L2.7 16.4l7.8 4.8v-3H21Z", BLA]],
  motor: [ROD, ["M8 3.5h6.5V7H8Z", "#dfe7ee"], ["M6.5 7H16v2.5h2l2.5 2.2v6.8H17V20.5H9L6.5 18H3V10h3.5Z", "F"], ["M12 9.2l-2.5 4h3L11 17l4.2-5h-3l1-2.8Z", GUL]],
  fjadring: [GRON, ["M12 4v16", null, "#dfe7ee", 2.4], ["M6.5 8 17.5 6.5M6.5 11.8l11-1.8M6.5 15.5l11-1.8M6.5 18.5l11-1.5", null, "F", 1.7], ["M6 2.5h12V5H6Z", "#dfe7ee"], ["M6 19.3h12v2.4H6Z", "#dfe7ee"]],
  racke: [BLA, ["M6.5 4h7v7h-7Z", "#e0a765"], ["M14 6.5h4.5V11H14Z", GUL], ["M2.5 9v4.8h19V9", null, "F", 1.8], ["M4 14h16l1.8 6H2.2Z", ROD]],
  malflagga: ["#ffffff", ["M5 3v18.5", null, "#dfe7ee", 1.6], ["M6 4q4-2 7.5 0t7.5 0v10q-4 2-7.5 0T6 14Z", "F"], ["M6 4q2-1 3.8-.95V8.2Q8 8.1 6 9ZM13.5 4q2 1 3.7.95V10q-1.8 0-3.7-1ZM9.8 8.2q1.9.1 3.7.8v5q-1.8-.9-3.7-.9ZM17.2 10q2-.1 3.8-1v5q-1.8.9-3.8.95Z", STRECK, STRECK, 0.01]],
  krasch: [ROD, ["M12 1.5l2.3 5 4.7-3-.8 5.4 5 .8-4 3.5 3 4.3-5.2-.4-.5 5.2-4-3.5-3.5 3.7-.9-5.2-5.6.7 3.3-4.5L1.2 10l5.3-1.2L5 3.7l5 2.7Z", "F"], ["M12 7.5l1.1 2.6 2.7-.4-1.2 2.3 1.7 2-2.7.2-.9 2.5-1.8-2-2.6.5.9-2.5-1.8-2 2.8-.4Z", GUL, STRECK, 1]],
  stjarna: [GUL, ["M12 2.2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.8l-6.1 3.3 1.2-6.9-5-4.8 6.9-.9Z", "F"]],
  mynt: [GUL, ["M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19Z", "F"], ["M12 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 1 1 0-11Z", "#ffe78a", "#c98a12", 1.3]],
  parkering: [BLA, ["M5.5 2.5h13a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3v-13a3 3 0 0 1 3-3Z", "F"], ["M9 18V6.5h4a3.3 3.3 0 0 1 0 6.8H9", null, "#ffffff", 2.6, true]],
  hand: ["#ffd9b0", ["M9 12.5V4a1.9 1.9 0 0 1 3.8 0v6l5.7 1.3q2 .6 1.8 2.7L19.5 19q-.5 3-3.5 3h-4.5q-2 0-3.2-1.8L4 14.8q-.7-1.5.7-2.2 1.4-.5 2.5.7Z", "F"], ["M13 10v3M16 10.8v2.5", null]],
  telefon: ["#3b4468", ["M7.5 1.5h9a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2Z", "F"], ["M7.5 4.5h9v13h-9Z", "#9fe0f5", STRECK, 1], ["M12 20h.01", null, "#ffffff", 1.2, true]],
  pokal: [GUL, ["M7 5H3.2q0 6 5 6.5M17 5h3.8q0 6-5 6.5", null, "F", 1.5], ["M6.5 2.5h11v5.5q0 5.5-5.5 6.5-5.5-1-5.5-6.5Z", "F"], ["M10.7 14.3h2.6V18h-2.6Z", "F"], ["M7 18h10v3.5H7Z", ROD]],
  spelare: [BLA, ["M3.5 21.5q0-8 8.5-8t8.5 8Z", "F"], ["M12 3a5.3 5.3 0 1 1 0 10.6A5.3 5.3 0 1 1 12 3Z", "#ffd9b0"], ["M6.7 7.6Q7 2.3 12 2.3t5.3 5.3h3.2", "F"]],
  stang: [ROD, ["M5.5 2.5 12 9l6.5-6.5 3 3L15 12l6.5 6.5-3 3L12 15l-6.5 6.5-3-3L9 12 2.5 5.5Z", "F"]],
  plus: [GRON, ["M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5Z", "F"]],
};
const ikonlager = {};
// Del: [stig, fyllning, streckfärg, streckbredd, utanKontur]. Är fyllningen null ritas ett färgat streck.
function ikondelar(namn) {
  if (!ikonlager[namn]) ikonlager[namn] = IKONER[namn].slice(1).map(([d, fyll, streck, bredd, utan]) => ({ d, stig: new Path2D(d), fyll, streck, bredd, utan }));
  return ikonlager[namn];
}
function ritaIkon(namn, x, y, storlek, farg) {
  if (!IKONER[namn]) return;
  const F = farg || IKONER[namn][0], byt_ = (f) => (f === "F" ? F : f);
  c.save();
  c.translate(x - storlek / 2, y - storlek / 2);
  c.scale(storlek / 24, storlek / 24);
  c.lineCap = c.lineJoin = "round";
  for (const q of ikondelar(namn)) {
    if (q.fyll) {
      c.fillStyle = byt_(q.fyll);
      c.fill(q.stig);
      c.strokeStyle = q.streck || STRECK;
      c.lineWidth = q.bredd || 1.7;
      c.stroke(q.stig);
    } else {
      if (!q.utan) { c.strokeStyle = STRECK; c.lineWidth = q.streck ? q.bredd + 2.4 : 1.5; c.stroke(q.stig); }
      if (q.streck) { c.strokeStyle = byt_(q.streck); c.lineWidth = q.bredd; c.stroke(q.stig); }
    }
  }
  c.restore();
}
// Samma ikon som svg-text, till knappar och rutor i HTML:en
function ikon(namn, farg) {
  if (!IKONER[namn]) return "";
  const F = farg || IKONER[namn][0], byt_ = (f) => (f === "F" ? F : f);
  const stig = (d, fyll, streck, bredd) => `<path d="${d}" fill="${fyll}" stroke="${streck}" stroke-width="${bredd}"/>`;
  let ut = "";
  for (const q of ikondelar(namn)) {
    if (q.fyll) ut += stig(q.d, byt_(q.fyll), q.streck || STRECK, q.bredd || 1.7);
    else {
      if (!q.utan) ut += stig(q.d, "none", STRECK, q.streck ? q.bredd + 2.4 : 1.5);
      if (q.streck) ut += stig(q.d, "none", byt_(q.streck), q.bredd);
    }
  }
  return `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${ut}</svg>`;
}
// Fyll alla element som har data-ikon="namn"
function fyllIkoner(rot) {
  for (const el of (rot || document).querySelectorAll("[data-ikon]")) el.innerHTML = ikon(el.dataset.ikon);
}
fyllIkoner(document);

// ---------------------------------------------------------------------
//  SAKERNA. Formerna stämmer med SAKER i fysik.js.
// ---------------------------------------------------------------------
const RITA = {
  lada() {
    bit("#e0a765", 0, 0, 1, 0.8, 0.04);
    skuggruta(0.33, 0, 0.3, 0.76);
    bit("#f8dca8", -0.06, 0, 0.2, 0.76, 0, true);
    linje(STRECK, 0.035, -0.42, 0.24, -0.24, 0.24);
    // Den här sidan upp
    linje(STRECK, 0.05, 0.3, -0.26, 0.3, -0.02);
    linje(STRECK, 0.05, 0.2, -0.11, 0.3, -0.01, 0.4, -0.11);
  },
  tv() {
    bit("#a5603d", 0, 0, 1.35, 0.85, 0.12);
    skuggruta(0, -0.33, 1.25, 0.14);
    bit("#8ce3e6", -0.16, 0.01, 0.86, 0.62, 0.16);
    form("#d9fbfa", () => punkter(-0.48, 0.02, -0.18, 0.28, -0.04, 0.28, -0.48, -0.1), true);
    // Någon i rutan
    prick(STRECK, -0.2, 0.02, 0.035, 0.05, true);
    prick(STRECK, 0.03, 0.02, 0.035, 0.05, true);
    linje(STRECK, 0.035, -0.19, -0.12, -0.085, -0.17, 0.02, -0.12);
    prick(GUL, 0.48, 0.2, 0.09);
    prick(GUL, 0.48, -0.06, 0.09);
  },
  kyl() {
    bit("#eaf6fb", 0, 0, 0.9, 1.85, 0.12);
    skuggruta(0.33, 0, 0.18, 1.7, 0.06);
    linje(STRECK, 0.055, -0.44, 0.3, 0.44, 0.3);
    linje(STRECK, 0.1, -0.3, 0.74, -0.3, 0.45);
    linje(STRECK, 0.1, -0.3, 0.16, -0.3, -0.18);
    bit(ROD, 0.06, 0.66, 0.17, 0.17, 0.03);
    // En barnteckning på dörren
    bit(GUL, 0.06, -0.06, 0.3, 0.34, 0.01);
    prick(ROD, 0.06, -0.02, 0.07, 0.07, true);
    linje(GRON, 0.04, -0.04, -0.17, 0.16, -0.17);
  },
  tvatt() {
    bit("#f4f7fb", 0, 0, 0.95, 0.95, 0.08);
    skuggruta(0, -0.37, 0.88, 0.16);
    prick("#c6d1db", 0, -0.08, 0.32);
    prick("#4fb2e3", 0, -0.08, 0.22);
    form("#d9f4ff", () => { c.arc(0, -0.08, 0.2, 0.2, Math.PI - 0.5); }, true);
    linje("#ffffff", 0.05, -0.12, 0.02, -0.02, 0.07);
    linje(STRECK, 0.05, -0.36, 0.36, -0.08, 0.36);
    prick(ROD, 0.32, 0.36, 0.05, 0.05);
  },
  soffa() {
    bit("#e8644a", 0, 0.1, 1.9, 0.46, 0.14);
    bit("#ff8265", -0.42, -0.1, 0.84, 0.3, 0.08);
    bit("#ff8265", 0.42, -0.1, 0.84, 0.3, 0.08);
    bit("#ff8265", 0, -0.32, 2.2, 0.3, 0.1);
    bit("#ff8265", -1, 0.02, 0.3, 0.6, 0.13);
    bit("#ff8265", 1, 0.02, 0.3, 0.6, 0.13);
    skuggruta(0, -0.39, 2.1, 0.13, 0.04);
    // En lapp på ett hål
    bit(GUL, 0.42, 0.2, 0.18, 0.16, 0.01, true);
    linje(STRECK, 0.03, 0.3, 0.2, 0.36, 0.2);
    linje(STRECK, 0.03, 0.48, 0.2, 0.54, 0.2);
    linje(STRECK, 0.03, 0.42, 0.26, 0.42, 0.31);
  },
  badkar() {
    const kar = () => { c.moveTo(-0.95, 0.375); c.lineTo(0.95, 0.375); c.quadraticCurveTo(0.95, -0.37, 0.6, -0.375); c.lineTo(-0.6, -0.375); c.quadraticCurveTo(-0.95, -0.37, -0.95, 0.375); };
    form("#ffffff", kar);
    raster(SKUGGA, 0.17, () => { c.moveTo(-0.8, -0.16); c.lineTo(0.8, -0.16); c.quadraticCurveTo(0.7, -0.34, 0.6, -0.34); c.lineTo(-0.6, -0.34); c.quadraticCurveTo(-0.7, -0.34, -0.8, -0.16); });
    form("#7fd0ee", () => { c.moveTo(-0.76, 0.3); c.lineTo(0.76, 0.3); c.quadraticCurveTo(0.7, 0, 0.5, -0.02); c.lineTo(-0.5, -0.02); c.quadraticCurveTo(-0.7, 0, -0.76, 0.3); });
    // Lödder och ankan
    prick("#ffffff", -0.42, 0.26, 0.13);
    prick("#ffffff", -0.2, 0.24, 0.1);
    prick("#ffffff", -0.62, 0.22, 0.09);
    prick(GUL, 0.28, 0.2, 0.15, 0.1);
    prick(GUL, 0.39, 0.33, 0.1);
    form("#ff8a2b", () => punkter(0.47, 0.36, 0.6, 0.32, 0.47, 0.28));
    prick(STRECK, 0.41, 0.36, 0.022, 0.03, true);
  },
  piano() {
    bit("#5a3a5e", 0, 0, 1.7, 1.3, 0.06);
    bit("#7c5382", 0, 0.37, 1.42, 0.34, 0.03);
    raster(SKUGGA, 0.17, () => ruta(0, 0.3, 1.38, 0.16, 0));
    bit("#ffffff", 0, -0.06, 1.56, 0.26, 0.02);
    for (let i = -6; i <= 6; i++) { linje(STRECK, 0.02, i * 0.115, -0.18, i * 0.115, 0.06); if (i % 3) bit(STRECK, i * 0.115, 0, 0.055, 0.14, 0, true); }
    bit("#432a49", 0, -0.43, 1.3, 0.26, 0.02, true);
    skuggruta(0, -0.43, 1.3, 0.26);
    prick(GUL, -0.12, -0.52, 0.045, 0.03, true);
    prick(GUL, 0.12, -0.52, 0.045, 0.03, true);
  },
  matta() {
    bit("#c43d68", 0, 0, 2.5, 0.4, 0.18);
    for (const x of [-0.95, -0.42, 0.1, 0.62]) { bit(GUL, x, 0, 0.16, 0.36, 0, true); form("#2f8fd8", () => punkter(x + 0.13, 0, x + 0.25, 0.13, x + 0.37, 0, x + 0.25, -0.13), true); }
    skuggruta(-0.05, -0.11, 2.3, 0.13);
    prick("#f2a7bd", 1.13, 0, 0.12, 0.19);
    linje(STRECK, 0.035, 1.15, 0.08, 1.08, 0, 1.15, -0.07, 1.18, 0.01);
  },
  lampa() {
    bit("#b98a4e", 0, -0.1, 0.12, 1.3, 0.03);
    bit("#b98a4e", 0, -0.79, 0.7, 0.12, 0.05);
    form("#ffe27a", () => punkter(-0.3, 0.39, 0.3, 0.39, 0.19, 0.85, -0.19, 0.85));
    raster(SKUGGA, 0.17, () => punkter(0.06, 0.41, 0.27, 0.41, 0.17, 0.83, 0.06, 0.83));
    linje(ROD, 0.05, -0.27, 0.45, 0.27, 0.45);
    linje(STRECK, 0.03, 0.14, 0.38, 0.14, 0.16);
    prick(ROD, 0.14, 0.13, 0.04, 0.04);
  },
  vaxt() {
    linje(STRECK, 0.09, -0.16, -0.06, -0.2, 0.1);
    klunga("#3fa35c", [[-0.2, 0.2, 0.17], [0.2, 0.2, 0.17], [-0.16, 0.4, 0.15], [0.17, 0.4, 0.15], [0, 0.44, 0.17], [0, 0.18, 0.2]], PENNA * 0.5);
    raster(SKUGGA, 0.15, () => { rund(0.18, 0.2, 0.16); });
    linje("#8fe08a", 0.045, -0.24, 0.3, -0.14, 0.42);
    linje("#8fe08a", 0.045, 0.02, 0.46, 0.08, 0.52);
    prick("#ff7fa5", -0.07, 0.27, 0.075);
    prick(GUL, -0.07, 0.27, 0.025, 0.025, true);
    form("#ef7a45", () => punkter(-0.26, -0.18, 0.26, -0.18, 0.2, -0.62, -0.2, -0.62));
    bit("#ff9560", 0, -0.15, 0.6, 0.14, 0.03);
    raster(SKUGGA, 0.15, () => punkter(0.05, -0.24, 0.23, -0.24, 0.18, -0.6, 0.05, -0.6));
  },
  stol() {
    bit("#d98d4a", -0.33, 0.27, 0.13, 0.66, 0.05);
    bit("#d98d4a", -0.33, -0.36, 0.13, 0.48, 0.04);
    bit("#d98d4a", 0.33, -0.36, 0.13, 0.48, 0.04);
    linje(STRECK, 0.06, -0.28, -0.4, 0.28, -0.4);
    bit(ROD, 0.03, 0.02, 0.64, 0.1, 0.05);
    bit("#f2ad66", 0, -0.08, 0.8, 0.13, 0.05);
  },
  ko() {
    linje(STRECK, 0.15, -0.88, 0.22, -0.95, -0.02);
    linje("#ffffff", 0.05, -0.88, 0.22, -0.95, 0);
    bit("#ffffff", -0.72, -0.4, 0.24, 0.45, 0.05);
    bit("#ffffff", 0.4, -0.4, 0.24, 0.45, 0.05);
    bit(STRECK, -0.72, -0.56, 0.24, 0.12, 0.03, true);
    bit(STRECK, 0.4, -0.56, 0.24, 0.12, 0.03, true);
    bit("#ff9db2", -0.42, -0.27, 0.3, 0.16, 0.07);
    bit("#ffffff", -0.15, 0.08, 1.5, 0.65, 0.22);
    prick(STRECK, -0.5, 0.18, 0.2, 0.15, true);
    prick(STRECK, 0.05, 0.04, 0.18, 0.13, true);
    prick(STRECK, 0.28, 0.27, 0.1, 0.08, true);
    skuggruta(-0.15, -0.16, 1.3, 0.13, 0.05);
    linje(ROD, 0.12, 0.5, 0.16, 0.54, 0.38);
    prick(GUL, 0.54, 0.06, 0.09);
    linje(STRECK, 0.11, 0.62, 0.55, 0.58, 0.66);
    linje(STRECK, 0.11, 0.92, 0.55, 0.97, 0.66);
    bit("#ffffff", 0.78, 0.34, 0.45, 0.5, 0.15);
    bit("#ff9db2", 0.83, 0.19, 0.36, 0.22, 0.1);
    prick(STRECK, 0.76, 0.2, 0.025, 0.035, true);
    prick(STRECK, 0.9, 0.2, 0.025, 0.035, true);
    prick("#ffffff", 0.7, 0.43, 0.075, 0.09);
    prick("#ffffff", 0.88, 0.43, 0.075, 0.09);
    prick(STRECK, 0.72, 0.44, 0.03, 0.045, true);
    prick(STRECK, 0.9, 0.44, 0.03, 0.045, true);
  },
  boll() {
    prick("#ffffff", 0, 0, 0.42);
    for (let i = 0; i < 3; i++) form([ROD, BLA, GUL][i], () => { c.moveTo(0.1, 0.12); c.arc(0, 0, 0.4, i * 2.094, i * 2.094 + 1.05); c.closePath(); }, true);
    c.beginPath();
    rund(0, 0, 0.42);
    c.strokeStyle = STRECK; c.lineWidth = PENNA; c.stroke();
    prick("#ffffff", 0.1, 0.12, 0.07, 0.07, true);
    raster(SKUGGA, 0.16, () => { c.arc(0, 0, 0.38, Math.PI * 1.05, Math.PI * 1.8); });
  },
};

function ritaSak(typ, x, y, vinkel, skala) {
  c.save();
  c.translate(x, y);
  c.rotate(vinkel || 0);
  if (skala) c.scale(skala, skala);
  RITA[typ]();
  c.restore();
}

// ---------------------------------------------------------------------
//  BILEN
// ---------------------------------------------------------------------
function ritaHjul(x, y, vinkel) {
  c.save();
  c.translate(x, y);
  prick("#3b4262", 0, 0, BIL.hjul - 0.03);
  c.rotate(vinkel);
  // Däckmönstret syns när hjulet snurrar
  for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); linje("#6a7397", 0.05, 0, 0.34, 0, 0.4); }
  prick("#ffffff", 0, 0, BIL.hjul * 0.52);
  for (let i = 0; i < 5; i++) { c.rotate(Math.PI * 0.4); linje(STRECK, 0.045, 0, 0.09, 0, 0.19); }
  prick(GUL, 0, 0, 0.085);
  c.restore();
}

// Bilen ser mer plågad ut ju mer den har på taket (oro 0–1)
function ritaKaross(farg, oro, tid, extraKant) {
  const ek = extraKant || 0, b = BIL;
  // Avgasrör och stötfångare
  bit("#8d98ab", b.vanster - 0.08, -0.14, 0.34, 0.12, 0.04);
  const kaross = () => {
    c.moveTo(b.vanster + 0.15, b.botten);
    c.lineTo(b.hoger - 0.2, b.botten);
    c.quadraticCurveTo(b.hoger, b.botten, b.hoger, 0.05);
    c.lineTo(b.hoger, 0.3);
    c.quadraticCurveTo(b.hoger, b.huv, b.hoger - 0.25, b.huv);
    c.lineTo(b.takHoger + 0.22, b.huv + 0.04);
    c.lineTo(b.takHoger - 0.02, b.tak - 0.03);
    c.lineTo(b.vanster + 0.12, b.tak - 0.03);
    c.quadraticCurveTo(b.vanster, b.tak - 0.05, b.vanster, b.tak - 0.25);
    c.lineTo(b.vanster, 0);
    c.quadraticCurveTo(b.vanster, b.botten, b.vanster + 0.15, b.botten);
  };
  form(farg, kaross, true);
  // Ljus rand, mörk underdel och en flyttfirmas märke
  bit(PAPPER, -0.02, 0.27, 4.16, 0.15, 0, true);
  raster(SKUGGA, 0.17, () => { c.moveTo(b.vanster, 0.19); c.lineTo(b.hoger, 0.19); c.lineTo(b.hoger, 0.05); c.quadraticCurveTo(b.hoger, b.botten, b.hoger - 0.2, b.botten); c.lineTo(b.vanster + 0.15, b.botten); c.quadraticCurveTo(b.vanster, b.botten, b.vanster, 0); });
  linje(LJUS, 0.07, b.vanster + 0.16, b.tak - 0.13, 0.9, b.tak - 0.13);
  c.beginPath();
  kaross();
  c.strokeStyle = STRECK; c.lineWidth = PENNA * 1.15; c.lineJoin = "round"; c.stroke();
  // Hjulhus
  for (const x of [-b.axel, b.axel]) { c.beginPath(); c.arc(x, -0.2, 0.56, 0, Math.PI); c.fillStyle = STRECK; c.fill(); }
  // Rutor och dörrar
  form("#bdeefa", () => punkter(0.34, 0.46, 1.34, 0.46, 1.14, 0.9, 0.34, 0.9));
  bit("#bdeefa", -1.42, 0.68, 0.95, 0.42, 0.06);
  bit("#bdeefa", -0.42, 0.68, 0.76, 0.42, 0.06);
  form("#ffffff", () => punkter(-1.78, 0.5, -1.5, 0.86, -1.34, 0.86, -1.62, 0.5), true);
  form("#ffffff", () => punkter(-0.7, 0.5, -0.42, 0.86, -0.32, 0.86, -0.6, 0.5), true);
  linje(STRECK, 0.04, 0.16, 0.9, 0.16, -0.14);
  linje(STRECK, 0.06, 0.28, 0.14, 0.44, 0.14);
  // Föraren: keps, och munnen öppnas när det blir läskigt
  prick("#ffd2a3", 0.72, 0.64, 0.155);
  form(GUL, () => { c.moveTo(0.55, 0.68); c.quadraticCurveTo(0.56, 0.86, 0.72, 0.86); c.quadraticCurveTo(0.87, 0.86, 0.88, 0.71); c.lineTo(1.0, 0.69); c.lineTo(0.99, 0.655); c.closePath(); });
  prick(STRECK, 0.79, 0.61 + oro * 0.02, 0.022, 0.03, true);
  prick(STRECK, 0.78, 0.535, 0.03 + oro * 0.015, 0.012 + oro * 0.035, true);
  // Takräcket
  bit("#a7b2c4", (b.vanster + b.takHoger) / 2 + 0.03, b.tak, b.takHoger - b.vanster - 0.06, 0.09, 0.04);
  bit("#a7b2c4", b.vanster + 0.11, b.tak + 0.1 + ek / 2, 0.12, 0.22 + ek, 0.04);
  bit("#a7b2c4", b.takHoger - 0.06, b.tak + 0.1 + ek / 2, 0.12, 0.22 + ek, 0.04);
  // Lyktan är ett öga som tittar upp mot lasset, och munnen blir ledsen
  prick("#fff6c9", 1.85, 0.2, 0.22, 0.23);
  prick(STRECK, 1.88 - oro * 0.06, 0.19 + oro * 0.11, 0.095, 0.11, true);
  prick("#ffffff", 1.91 - oro * 0.06, 0.23 + oro * 0.11, 0.032, 0.036, true);
  linje(STRECK, 0.09, 1.66, 0.45 + oro * 0.02, 2.02, 0.43 + oro * 0.1);
  c.beginPath();
  c.moveTo(1.99, -0.06 - oro * 0.03);
  c.quadraticCurveTo(2.07, -0.13 + oro * 0.15, 2.17, -0.05 - oro * 0.03);
  c.strokeStyle = STRECK; c.lineWidth = 0.065; c.stroke();
  // Svettdroppar
  if (oro > 0.55) for (const f of [0, 0.5]) {
    const u = (tid * 1.3 + f) % 1;
    prick("#8fe0ff", 1.55 + (f ? 0.5 : -0.05) * u, 0.66 + u * 0.5 - u * u * 0.6, 0.06, 0.09);
  }
}

// ---------------------------------------------------------------------
//  LANDSKAPET. Varje tema har egna färger, egna träd och egen horisont.
// ---------------------------------------------------------------------
const TEMAN = [
  { typ: "sommar", dis: "#dff3fb", himmel: ["#39b3ee", "#c9f1f7"], sol: "#ffe14d", moln: "#ffffff", fjarran: "#8fd6c4", berg: ["#8fd6c4", "#5fc07c"], gras: "#58b94f", gras2: "#2f8f45", jord: "#a8683f", jord2: "#7d4630", trad: "#37a35a", hus: ["#ffe2a8", "#ffb08a", "#c5e4f5"], tak: "#e0523f" },
  { typ: "oken", dis: "#ffe9cf", himmel: ["#ff9a4d", "#ffe7a6"], sol: "#fff3c2", moln: "#fff1d6", fjarran: "#e8764d", berg: ["#e8764d", "#f0a24f"], gras: "#f2c14e", gras2: "#c98a2b", jord: "#c9683c", jord2: "#99452e", trad: "#4f9e5a", hus: ["#fbe3b3", "#f7c08b", "#ffffff"], tak: "#b5533a" },
  { typ: "kvall", dis: "#4b4a86", himmel: ["#37307f", "#f58fa6"], sol: "#fff4cf", moln: "#b18fd6", fjarran: "#5b4a9c", berg: ["#5b4a9c", "#43407f"], gras: "#3f8a78", gras2: "#2a5f63", jord: "#5b3f73", jord2: "#3f2a57", trad: "#2f7f72", hus: ["#8f7fd0", "#d77fa6", "#6f8fd0"], tak: "#3b2d6b" },
  { typ: "vinter", dis: "#eaf3fa", himmel: ["#7cc3ee", "#eefaff"], sol: "#fffdf0", moln: "#ffffff", fjarran: "#9cc4e4", berg: ["#9cc4e4", "#dcefF9"], gras: "#ffffff", gras2: "#b9d9ee", jord: "#6f8db0", jord2: "#4f6b91", trad: "#2e8571", hus: ["#d9564a", "#f0c564", "#7fa9cf"], tak: "#ffffff" },
];

const kam = { x: 8, y: 0, s: 40 };
const skarmX = (x) => W * kam.fx + (x - kam.x) * kam.s;
const skarmY = (y) => H * kam.fy - (y - kam.y) * kam.s;
kam.fx = 0.5;
kam.fy = 0.72;

// Himlen rör sig inte, så den ritas en gång och sparas som bild
let himmelbild = null, himmelnyckel = "";
function byggHimmel(tema) {
  const nyckel = tema.typ + duk.width + "x" + duk.height;
  if (nyckel === himmelnyckel) return;
  himmelnyckel = nyckel;
  himmelbild = himmelbild || document.createElement("canvas");
  himmelbild.width = duk.width;
  himmelbild.height = duk.height;
  const k = himmelbild.getContext("2d"), d = duk.width / W;
  k.scale(d, d);
  const g = k.createLinearGradient(0, 0, 0, H * 0.75);
  g.addColorStop(0, tema.himmel[0]);
  g.addColorStop(1, tema.himmel[1]);
  k.fillStyle = g;
  k.fillRect(0, 0, W, H);
  // Strålar från solen
  const sx = W * 0.8, sy = Math.max(topp + 250, H * 0.3), R = Math.hypot(W, H);
  if (tema.typ !== "kvall") {
    k.fillStyle = "rgba(255,255,255,0.13)";
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.beginPath(); k.moveTo(sx, sy); k.lineTo(sx + Math.cos(a) * R, sy + Math.sin(a) * R); k.lineTo(sx + Math.cos(a + 0.26) * R, sy + Math.sin(a + 0.26) * R); k.fill(); }
  }
  // Prickar som blir större längre ner
  k.fillStyle = "rgba(255,255,255,0.34)";
  k.beginPath();
  const steg_ = 13;
  for (let j = 0, y = H * 0.12; y < H * 0.75; y += steg_ / 2, j++) {
    const r = 0.6 + 4.4 * (y - H * 0.12) / (H * 0.63);
    for (let x = (j % 2) * steg_ / 2; x < W + steg_; x += steg_) { k.moveTo(x + r, y); k.arc(x, y, r, 0, 7); }
  }
  k.fill();
  if (tema.typ === "kvall") {
    const r = slump(77);
    k.fillStyle = "#fff4cf";
    for (let i = 0; i < 60; i++) { const s = 0.7 + r() * 1.6; k.beginPath(); k.arc(r() * W, r() * H * 0.45, s, 0, 7); k.fill(); }
  }
  k.beginPath();
  k.arc(sx, sy, 34, 0, 7);
  k.fillStyle = tema.sol;
  k.fill();
  k.strokeStyle = STRECK;
  k.lineWidth = 3;
  k.stroke();
  if (tema.typ === "kvall") {
    k.fillStyle = "#e6d6b0";
    for (const [x, y, q] of [[-10, -8, 7], [10, 6, 5], [-4, 14, 4]]) { k.beginPath(); k.arc(sx + x, sy + y, q, 0, 7); k.fill(); }
  }
}

// Det som står längst bort, olika för varje tema. Ritas i bildpunkter från markens kant.
const FJARRAN = {
  sommar(r, f) {
    const h = 70 + r() * 70, b = 120 + r() * 60;
    form2(f, () => { c.moveTo(-b, 90); c.quadraticCurveTo(-b * 0.5, -h, 0, -h); c.quadraticCurveTo(b * 0.55, -h, b, 90); });
  },
  oken(r, f) {
    const h = 70 + r() * 90, b = 46 + r() * 50;
    form2(f, () => punkter(-b - 26, 90, -b, -h + 12, -b + 8, -h, b - 10, -h, b, -h + 14, b + 30, 90));
    linje("rgba(29,36,64,0.35)", 3, -b + 2, -h + 30, b + 2, -h + 30);
    linje("rgba(29,36,64,0.35)", 3, -b - 6, -h + 48, b - 20, -h + 48);
  },
  kvall(r, f) {
    for (let i = 0, x = -70; i < 3; i++) {
      const b = 42 + r() * 26, h = 60 + r() * 110;
      form2(f, () => c.rect(x, -h, b, h + 90));
      c.fillStyle = "#ffd86b";
      c.beginPath();
      for (let y = -h + 12; y < 20; y += 17) for (let u = x + 9; u < x + b - 10; u += 14) if (r() > 0.45) c.rect(u, y, 6, 8);
      c.fill();
      x += b - 2;
    }
  },
  vinter(r, f) {
    const h = 110 + r() * 90, b = 100 + r() * 50;
    form2(f, () => punkter(-b, 90, 0, -h, b, 90));
    form2("#ffffff", () => punkter(0, -h, b * 0.3, -h + (h + 90) * 0.3, b * 0.12, -h + (h + 90) * 0.24, 0, -h + (h + 90) * 0.34, -b * 0.13, -h + (h + 90) * 0.23, -b * 0.3, -h + (h + 90) * 0.3));
  },
};
function form2(farg, f) {
  c.beginPath();
  f();
  c.fillStyle = farg;
  c.fill();
  c.strokeStyle = STRECK;
  c.lineWidth = 2.5;
  c.lineJoin = "round";
  c.stroke();
}

function ritaHimmel(tema) {
  byggHimmel(tema);
  c.drawImage(himmelbild, -8, -8, W + 16, H + 16);   // Lite större, så att kanten inte syns när det skakar
  // Molnen driver sakta
  for (let i = 0; i < 3; i++) {
    const b = W + 260, x = ((((i * 0.41 + 0.1) * b - klocka * (4 + i * 2) - kam.x * (2 + i)) % b) + b) % b - 130, y = topp + 215 + i * 46, s = 0.8 + i * 0.16;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    klunga(tema.moln, [[-34, 4, 15], [-12, -8, 22], [16, -4, 18], [38, 6, 12], [0, 8, 16]], 2.6);
    c.restore();
  }
  // Det som är längst bort
  const avst = 210, f0 = kam.x * kam.s * 0.1, bas = H * 0.53 + kam.y * kam.s * 0.06;
  for (let i = Math.floor((f0 - 190) / avst); i <= (f0 + W + 190) / avst; i++) {
    const r = slump(i * 51 + 400);
    c.save();
    c.translate(i * avst + r() * 60 - f0, bas);
    FJARRAN[tema.typ](r, tema.fjarran);
    c.restore();
  }
  // De närmare kullarna
  const f = kam.x * kam.s * 0.28, kulle = (x) => H * 0.58 + kam.y * kam.s * 0.15 - (Math.sin((x + f) / 150) * 0.5 + Math.sin((x + f) * 0.43 / 150 + 2) * 0.5) * 42;
  const stig = () => { c.moveTo(-20, H + 20); for (let x = -20; x <= W + 30; x += 14) c.lineTo(x, kulle(x)); c.lineTo(W + 30, H + 20); };
  for (let i = Math.floor((f - 40) / 74); i <= (f + W + 40) / 74; i++) {
    const r = slump(i * 37 + 9), x = i * 74 + r() * 50 - f, y = kulle(x) + 5, s = 0.7 + r() * 0.6;
    if (r() > 0.62) continue;
    if (tema.typ === "oken") { linje(STRECK, 10 * s, x, y, x, y - 24 * s); linje(STRECK, 8 * s, x - 9 * s, y - 20 * s, x - 9 * s, y - 13 * s, x, y - 10 * s); linje(tema.trad, 5 * s, x, y, x, y - 24 * s); linje(tema.trad, 3.5 * s, x - 9 * s, y - 20 * s, x - 9 * s, y - 13 * s, x, y - 10 * s); } else if (tema.typ === "sommar") { c.save(); c.translate(x, y - 15 * s); klunga(tema.trad, [[0, 0, 13 * s], [10 * s, 5 * s, 9 * s], [-9 * s, 5 * s, 9 * s]], 2.2); c.restore(); } else form2(tema.trad, () => punkter(x - 11 * s, y, x, y - 34 * s, x + 11 * s, y));
  }
  form2(tema.berg[1], stig);
  raster("rgba(29,36,64,0.13)", 13, stig);
}

// Second hand-affären på rastplatsen, med lite för mycket grejer
function ritaAffaren(x, y) {
  c.save();
  c.translate(x, y);
  c.scale(kam.s, -kam.s);
  // Högen på taket
  ritaSak("soffa", -0.85, 4.14, 0.05);
  ritaSak("stol", -1.3, 4.95, 0.3);
  ritaSak("tv", 1.05, 4.08, -0.06);
  ritaSak("lampa", 0.25, 4.5, -0.12);
  bit("#ffe9bd", 0, 1.5, 4.5, 3.1, 0.05);
  raster(SKUGGA, 0.22, () => ruta(1.95, 1.5, 0.52, 3, 0));
  // Skyltfönstret
  bit("#6fd3e8", -0.85, 1.25, 2.3, 1.45, 0.05);
  ritaSak("vaxt", -1.5, 0.98, 0, 0.72);
  ritaSak("boll", -0.72, 0.82, 0.4, 0.7);
  ritaSak("lada", -0.1, 0.84, 0, 0.72);
  form("rgba(255,255,255,0.55)", () => punkter(-1.75, 1.25, -1.2, 1.9, -0.9, 1.9, -1.75, 0.9), true);
  // Dörren
  bit(BLA, 1.35, 0.95, 1, 1.9, 0.05);
  bit("#bdeefa", 1.35, 1.32, 0.66, 0.76, 0.04);
  prick(GUL, 1.03, 0.78, 0.07);
  // Markisen
  for (let i = 0; i < 8; i++) form(i % 2 ? "#ffffff" : ROD, () => { const a = -2.4 + i * 0.6; c.moveTo(a + 0.06, 2.85); c.lineTo(a + 0.54, 2.85); c.lineTo(a + 0.6, 2.3); c.arc(a + 0.3, 2.3, 0.3, 0, Math.PI, true); c.closePath(); });
  // Skylten
  bit(STRECK, 0, 3.28, 4.3, 0.86, 0.12);
  bit("#33407a", 0, 3.28, 4.1, 0.68, 0.08, true);
  c.scale(1, -1);
  serietext("SECOND HAND", 0, -3.28, 0.36, GUL);
  c.scale(1, -1);
  // Lådor utanför
  ritaSak("lada", 2.75, 0.4, 0);
  ritaSak("lada", 2.7, 1.08, 0.12, 0.7);
  c.restore();
}

// Träd, hus och annat längs vägen. Ritas i meter från marken.
const LANGS = {
  trad(r, tema) {
    if (tema.typ === "oken") {
      const arm = (f, b) => { linje(f, b, 0, 0, 0, 2.6); linje(f, b * 0.85, 0, 1.1, 0.75, 1.1, 0.75, 1.9); linje(f, b * 0.85, 0, 1.5, -0.7, 1.5, -0.7, 2.2); };
      arm(STRECK, 0.62);
      arm(tema.trad, 0.46);
      linje("#8fd07f", 0.06, -0.1, 0.3, -0.1, 2.6);
      prick("#ff6f91", 0, 2.88, 0.14);
    } else if (tema.typ === "sommar") {
      linje(STRECK, 0.46, 0, 0, 0, 1.4);
      linje("#9a5f3c", 0.3, 0, 0, 0, 1.4);
      klunga(tema.trad, [[0, 2.5, 0.85], [-0.75, 1.9, 0.62], [0.78, 1.85, 0.66], [0, 1.75, 0.7]], 0.08);
      raster(SKUGGA, 0.26, () => { c.moveTo(1.4, 1.85); c.arc(0.78, 1.85, 0.6, 0, 7); c.moveTo(0.6, 1.65); c.arc(0, 1.65, 0.58, 0, 7); });
      linje("#9be37c", 0.1, -0.5, 2.75, -0.3, 2.98, 0, 3.08);
      if (r() > 0.5) for (const [x, y] of [[-0.6, 1.9], [0.15, 2.3], [0.8, 1.9]]) prick(ROD, x, y, 0.13);
    } else {
      linje(STRECK, 0.4, 0, 0, 0, 0.6);
      linje("#8a5a44", 0.25, 0, 0, 0, 0.6);
      for (const [y, b, h] of [[0.5, 1.1, 1.3], [1.25, 0.88, 1.2], [2, 0.62, 1.1]]) {
        form(tema.trad, () => punkter(-b, y, b, y, 0, y + h));
        raster(SKUGGA, 0.24, () => punkter(0.1, y + 0.05, b * 0.88, y + 0.05, 0.08, y + h * 0.85));
        if (tema.typ === "vinter") form("#ffffff", () => punkter(0, y + h, b * 0.5, y + h * 0.5, b * 0.16, y + h * 0.6, -b * 0.1, y + h * 0.44, -b * 0.5, y + h * 0.5));
      }
    }
  },
  hus(r, tema) {
    const f = tema.hus[Math.floor(r() * 3)], natt = tema.typ === "kvall";
    bit("#c9653f", 0.75, 2.75, 0.34, 0.9, 0.03);
    bit(f, 0, 0.95, 2.7, 2, 0.04);
    raster(SKUGGA, 0.24, () => ruta(1.1, 0.95, 0.44, 1.9, 0));
    form(tema.tak, () => punkter(-1.7, 1.85, 1.7, 1.85, 0.95, 3, -0.95, 3));
    raster(SKUGGA, 0.24, () => punkter(0.2, 1.92, 1.58, 1.92, 0.9, 2.95, 0.2, 2.95));
    bit(natt ? "#ffe27a" : "#bdeefa", -0.65, 1.15, 0.72, 0.72, 0.03);
    linje(STRECK, 0.05, -0.65, 0.8, -0.65, 1.5);
    linje(STRECK, 0.05, -1, 1.15, -0.3, 1.15);
    bit(natt ? "#c77fd0" : "#7a4a34", 0.55, 0.7, 0.62, 1.35, 0.04);
    prick(GUL, 0.74, 0.68, 0.045, 0.045, true);
  },
  buske(r, tema) {
    if (tema.typ === "oken") {
      klunga("#d98a4f", [[-0.3, 0.3, 0.38], [0.35, 0.25, 0.3]], 0.07);
      raster(SKUGGA, 0.2, () => rund(0.3, 0.2, 0.26));
      return;
    }
    klunga(tema.typ === "vinter" ? "#ffffff" : tema.trad, [[-0.5, 0.35, 0.4], [0, 0.5, 0.5], [0.5, 0.32, 0.38]], 0.07);
    raster(SKUGGA, 0.22, () => { c.moveTo(0.85, 0.3); c.arc(0.5, 0.3, 0.35, 0, 7); });
    if (tema.typ === "sommar") for (const [x, y] of [[-0.45, 0.45], [0.1, 0.65], [0.5, 0.35]]) prick("#ff8fb3", x, y, 0.09);
  },
  staket(r, tema) {
    const f = tema.typ === "kvall" ? "#a08fd8" : "#fff3dc";
    bit(f, 0, 0.62, 2.9, 0.14, 0.02);
    bit(f, 0, 0.3, 2.9, 0.14, 0.02);
    for (let x = -1.2; x <= 1.3; x += 0.6) form(f, () => punkter(x - 0.13, 0, x + 0.13, 0, x + 0.13, 0.8, x, 0.98, x - 0.13, 0.8));
  },
  skylt(r, tema) {
    bit("#a7b2c4", 0, 0.9, 0.12, 1.8, 0.02);
    if (tema.typ === "oken" || r() > 0.5) {
      // Gupp
      form(GUL, () => punkter(-0.75, 1.5, 0.75, 1.5, 0, 2.75));
      c.beginPath(); c.moveTo(-0.38, 1.72); c.quadraticCurveTo(-0.15, 1.74, -0.1, 1.95); c.quadraticCurveTo(0, 2.12, 0.1, 1.95); c.quadraticCurveTo(0.15, 1.74, 0.38, 1.72); c.closePath(); c.fillStyle = STRECK; c.fill();
    } else {
      bit(BLA, 0, 2.1, 1.1, 1.1, 0.1);
      c.save(); c.translate(0, 2.1); c.scale(1, -1); serietext("P", 0, 0, 0.58, "#ffffff"); c.restore();
    }
  },
  lykta(r, tema) {
    linje(STRECK, 0.24, 0, 0, 0, 3.1, 0.7, 3.3);
    linje("#8d98ab", 0.11, 0, 0, 0, 3.1, 0.7, 3.3);
    if (tema.typ === "kvall") form("rgba(255,233,140,0.28)", () => punkter(0.45, 3.2, 1.05, 3.2, 1.9, 0, -0.4, 0), true);
    bit(tema.typ === "kvall" ? "#ffe27a" : "#ffffff", 0.75, 3.24, 0.6, 0.2, 0.08);
  },
  snogubbe() {
    prick("#ffffff", 0, 0.5, 0.55);
    prick("#ffffff", 0, 1.25, 0.4);
    prick("#ffffff", 0, 1.85, 0.3);
    linje(ROD, 0.16, -0.26, 1.58, 0.26, 1.58);
    form("#ff8a2b", () => punkter(0.06, 1.95, 0.72, 1.8, 0.06, 1.72));
    prick(STRECK, -0.1, 1.95, 0.04, 0.05, true);
    prick(STRECK, 0.12, 1.95, 0.04, 0.05, true);
    bit(STRECK, 0, 2.12, 0.66, 0.07, 0.02, true);
    bit(STRECK, 0, 2.3, 0.42, 0.34, 0.03, true);
  },
  hobal() {
    prick("#f5c542", 0, 0.68, 0.7);
    linje("#b8801f", 0.05, 0.1, 0.68, 0.2, 0.8, 0, 0.95, -0.25, 0.75, -0.15, 0.45, 0.2, 0.35, 0.46, 0.65);
  },
};
const LANGS_VAL = {
  sommar: ["trad", "trad", "hus", "buske", "staket", "hobal", "skylt"],
  oken: ["trad", "trad", "buske", "skylt", "hus", "buske"],
  kvall: ["trad", "lykta", "hus", "lykta", "staket", "trad"],
  vinter: ["trad", "trad", "trad", "hus", "snogubbe", "lykta"],
};

// Sådant som ligger nere i jorden
const NERE = {
  sten(r, tema) { const b = 0.25 + r() * 0.3; prick(tema.jord2, 0, 0, b, b * 0.7); linje("rgba(255,255,255,0.3)", 0.06, -b * 0.5, b * 0.25, 0, b * 0.42); },
  ben() { linje(STRECK, 0.26, -0.3, 0, 0.3, 0); klunga("#fff6e0", [[-0.36, 0.1, 0.12], [-0.36, -0.1, 0.12], [0.36, 0.1, 0.12], [0.36, -0.1, 0.12]], 0.05); linje("#fff6e0", 0.15, -0.34, 0, 0.34, 0); },
  kista() { bit("#a5603d", 0, 0, 0.9, 0.5, 0.04); form("#c77a4c", () => { c.moveTo(-0.45, 0.22); c.lineTo(0.45, 0.22); c.quadraticCurveTo(0.45, 0.55, 0, 0.55); c.quadraticCurveTo(-0.45, 0.55, -0.45, 0.22); }); bit(GUL, 0, 0.16, 0.18, 0.22, 0.03); },
  mask() { linje(STRECK, 0.24, -0.4, 0, -0.18, 0.14, 0.05, -0.06, 0.34, 0.1); linje("#ff9db2", 0.13, -0.4, 0, -0.18, 0.14, 0.05, -0.06, 0.34, 0.1); prick(STRECK, 0.36, 0.13, 0.025, 0.025, true); },
  snacka() { prick("#ffe1b0", 0, 0, 0.3); linje(STRECK, 0.045, 0.02, 0, 0.1, 0.06, 0.04, 0.15, -0.1, 0.1, -0.13, -0.06, 0.02, -0.17, 0.2, -0.06); },
};

// Dis framför allt som bara är bakgrund. Det gör färger och konturer svaga,
// så att bilen och lasset syns tydligt. Högre siffra = mer dis.
function dis(tema, styrka) {
  c.globalAlpha = styrka;
  c.fillStyle = tema.dis;
  c.fillRect(-20, -20, W + 40, H + 40);
  c.globalAlpha = 1;
}

function ritaVag(vag, tema) {
  const x0 = kam.x - (W * kam.fx) / kam.s - 1, x1 = kam.x + (W * (1 - kam.fx)) / kam.s + 1;
  const hojd = (x) => vag.hojd(Math.max(0, x));
  // Det som står bakom vägen, alltid på samma ställen
  for (let i = Math.floor((x0 - 4) / 4.4); i <= (x1 + 4) / 4.4; i++) {
    const r = slump(i * 97 + vag.nr * 1013), x = i * 4.4 + r() * 2.2, sk = 0.85 + r() * 0.35, val = LANGS_VAL[tema.typ];
    if (x > vag.slut + 20 || (x > -0.6 && x < 13) || Math.abs(x - vag.mal - 12) < 4.8 || Math.abs(x - vag.mal) < 2.4 || r() > 0.5) continue;
    c.save();
    c.translate(skarmX(x), skarmY(hojd(x)) + 3);
    c.scale(kam.s * sk, -kam.s * sk);
    LANGS[val[Math.floor(r() * val.length)]](r, tema);
    c.restore();
  }
  dis(tema, 0.42);
  for (const x of [4.2, vag.mal + 12]) if (x > x0 - 5 && x < x1 + 5) ritaAffaren(skarmX(x), skarmY(hojd(x)));
  dis(tema, 0.16);
  if (vag.mal < x1 + 5 && vag.mal > x0 - 5) ritaMalet(vag);
  // Marken
  const vagen = new Path2D(), steg_ = Math.max(0.2, 5 / kam.s);
  const fran = Math.floor(x0 / steg_) * steg_;
  for (let x = fran; x <= x1 + steg_; x += steg_) vagen.lineTo(skarmX(x), skarmY(hojd(x)));
  const jord = new Path2D(vagen);
  jord.lineTo(skarmX(x1) + 60, H + 10);
  jord.lineTo(skarmX(x0) - 60, H + 10);
  jord.closePath();
  c.fillStyle = tema.jord;
  c.fill(jord);
  // Det som ligger nere i jorden
  for (let i = Math.floor((x0 - 1) / 1.9); i <= (x1 + 1) / 1.9; i++) {
    const r = slump(i * 131 + vag.nr * 77), x = i * 1.9 + r() * 1.4, djup = 1.5 + r() * 5.5, v = r();
    const y = skarmY(hojd(x) - djup);
    if (y > H + 20) continue;
    c.save();
    c.translate(skarmX(x), y);
    c.scale(kam.s, -kam.s);
    c.rotate((r() - 0.5) * 0.9);
    c.globalAlpha = 0.45;
    NERE[v < 0.72 ? "sten" : v < 0.82 ? "ben" : v < 0.9 ? "mask" : v < 0.97 ? "snacka" : "kista"](r, tema);
    c.restore();
  }
  const band = (farg, tjock, ner) => { c.save(); c.translate(0, ner * kam.s); c.strokeStyle = farg; c.lineWidth = tjock * kam.s; c.stroke(vagen); c.restore(); };
  c.lineJoin = "round";
  c.lineCap = "butt";
  // Mörkare jord längst upp, gräskant, asfalt
  band(tema.jord2, 0.5, 0.95);
  band(STRECK, 0.9, 0.42);
  band(tema.gras, 0.76, 0.42);
  band(tema.gras2, 0.16, 0.74);
  band(STRECK, 0.4, 0.17);
  band("#5a6384", 0.27, 0.17);
  // Streck i vägen och tuvor i kanten
  c.beginPath();
  for (let x = Math.floor(x0 / 1.8) * 1.8; x < x1; x += 1.8) { c.moveTo(skarmX(x), skarmY(hojd(x) - 0.17)); c.lineTo(skarmX(x + 0.8), skarmY(hojd(x + 0.8) - 0.17)); }
  c.strokeStyle = "#ffffff";
  c.lineWidth = 0.065 * kam.s;
  c.stroke();
  c.beginPath();
  for (let i = Math.floor(x0 / 0.9); i < x1 / 0.9; i++) {
    const x = (i + slump(i + 5)() * 0.8) * 0.9, X = skarmX(x), Y = skarmY(hojd(x) - 0.52), s = kam.s;
    c.moveTo(X - 0.1 * s, Y - 0.1 * s); c.lineTo(X - 0.03 * s, Y + 0.06 * s); c.lineTo(X + 0.03 * s, Y - 0.14 * s); c.lineTo(X + 0.06 * s, Y + 0.06 * s); c.lineTo(X + 0.14 * s, Y - 0.08 * s);
  }
  c.strokeStyle = tema.gras2;
  c.lineWidth = 0.05 * kam.s;
  c.stroke();
}

// Målet: en port med vimplar och rutigt band
function ritaMalet(vag) {
  const ord = t("MÅL", "FINISH");
  c.save();
  c.translate(skarmX(vag.mal), skarmY(vag.hojd(vag.mal)));
  c.scale(kam.s, -kam.s);
  for (const x of [-2.1, 2.1]) {
    linje(STRECK, 0.34, x, 0, x, 6.2);
    linje("#ffffff", 0.19, x, 0, x, 6.2);
    for (let y = 0.4; y < 6; y += 0.8) linje(ROD, 0.19, x, y, x, y + 0.25);
    prick(GUL, x, 6.4, 0.22);
  }
  bit("#ffffff", 0, 5.35, 4.5, 1.5, 0.06);
  for (let i = 0; i < 11; i++) for (const y of [0, 1]) if ((i + y) % 2) bit(STRECK, -2.02 + i * 0.404, 4.8 + y * 0.2, 0.404, 0.2, 0, true);
  bit(ROD, 0, 5.53, 4.3, 1.02, 0.03, true);
  c.beginPath(); ruta(0, 5.35, 4.5, 1.5, 0.06); c.strokeStyle = STRECK; c.lineWidth = PENNA; c.stroke();
  c.scale(1, -1);
  serietext(ord, 0, ord === "MÅL" ? -5.47 : -5.53, 0.56, "#ffffff", STRECK);
  c.scale(1, -1);
  // Vimplar som fladdrar
  for (let i = 0; i < 5; i++) { const x = -1.68 + i * 0.84, v = Math.sin(klocka * 5 + i) * 0.09; form([GUL, BLA, GRON][i % 3], () => punkter(x - 0.3, 4.6, x + 0.3, 4.6, x + v, 4.02)); }
  c.restore();
}

// ---------------------------------------------------------------------
//  SKÄRVOR
// ---------------------------------------------------------------------
let skarvor = [];
const INNEHALL = {
  lada: [["flik", "#e0a765", 4], ["kudde", "#ffffff", 3]],
  tv: [["glas", "#8ce3e6", 4], ["flik", "#a5603d", 2], ["fjader", "#a7b2c4", 1]],
  kyl: [["flaska", GRON, 2], ["ost", GUL, 2], ["flik", "#eaf6fb", 3]],
  tvatt: [["strumpa", ROD, 2], ["strumpa", BLA, 2], ["bubbla", "#d9f4ff", 4]],
  soffa: [["fjader", "#a7b2c4", 3], ["kudde", "#ffffff", 3], ["flik", "#ff8265", 2]],
  badkar: [["bubbla", "#d9f4ff", 5], ["flik", "#ffffff", 3], ["anka", GUL, 1]],
  piano: [["tangent", "#ffffff", 4], ["tangent", STRECK, 2], ["not", STRECK, 3]],
  matta: [["flik", "#c43d68", 4], ["flik", GUL, 3]],
  lampa: [["glas", "#ffe27a", 5], ["flik", "#b98a4e", 2]],
  vaxt: [["blad", "#3fa35c", 5], ["glas", "#ef7a45", 3]],
  stol: [["tangent", "#d98d4a", 4], ["flik", ROD, 2]],
  ko: [["droppe", "#ffffff", 5], ["blad", "#8fd07f", 2]],
  boll: [["glas", ROD, 2], ["glas", BLA, 2], ["glas", GUL, 2]],
};
const SKARVFORM = {
  flik: (f) => form(f, () => punkter(-0.16, -0.1, 0.14, -0.13, 0.18, 0.08, -0.08, 0.14)),
  glas: (f) => form(f, () => punkter(-0.14, -0.12, 0.16, -0.05, -0.02, 0.18)),
  tangent: (f) => bit(f, 0, 0, 0.12, 0.38, 0.02),
  fjader: (f) => { const p = [-0.2, 0, -0.13, 0.13, -0.05, -0.13, 0.03, 0.13, 0.11, -0.13, 0.2, 0]; linje(STRECK, 0.13, ...p); linje(f, 0.055, ...p); },
  kudde: (f) => klunga(f, [[-0.07, 0, 0.09], [0.07, 0.02, 0.1]], 0.04),
  bubbla: (f) => { prick(f, 0, 0, 0.13); prick("#ffffff", -0.04, 0.05, 0.035, 0.035, true); },
  droppe: (f) => prick(f, 0, 0, 0.09, 0.12),
  blad: (f) => form(f, () => { c.moveTo(-0.2, 0); c.quadraticCurveTo(0, 0.2, 0.2, 0); c.quadraticCurveTo(0, -0.2, -0.2, 0); }),
  not: (f) => { linje("#ffffff", 0.16, 0.06, -0.12, 0.06, 0.2, 0.18, 0.14); prick("#ffffff", 0, -0.13, 0.13, 0.11, true); linje(f, 0.06, 0.06, -0.12, 0.06, 0.2, 0.18, 0.14); prick(f, 0, -0.13, 0.09, 0.07, true); },
  flaska: (f) => { bit(f, 0, -0.05, 0.17, 0.28, 0.04); bit("#ffffff", 0, 0.14, 0.08, 0.12, 0.02); },
  ost: (f) => { form(f, () => punkter(-0.18, -0.1, 0.18, -0.1, 0.18, 0.1)); prick("#e0a020", 0.06, -0.04, 0.03, 0.03, true); },
  strumpa: (f) => form(f, () => punkter(-0.07, 0.2, 0.08, 0.2, 0.08, -0.03, 0.22, -0.1, 0.2, -0.2, -0.07, -0.18)),
  anka: (f) => { prick(f, 0, -0.03, 0.15, 0.1); prick(f, 0.1, 0.1, 0.09); form("#ff8a2b", () => punkter(0.17, 0.13, 0.28, 0.09, 0.17, 0.06)); },
};

Object.assign(INNEHALL, {
  kartonger: [["flik", "#e0a765", 5], ["kudde", "#ffffff", 2], ["strumpa", ROD, 2], ["not", STRECK, 1]],
  staket: [["tangent", "#fff3dc", 7]],
  bajamaja: [["flik", BLA, 5], ["rulle", "#ffffff", 3], ["droppe", "#8a5a33", 4]],
  snogubbe: [["boll", "#ffffff", 7], ["morot", "#ff8a2b", 1], ["flik", STRECK, 1]],
  blomlada: [["blomma", "#ff7fa5", 3], ["blomma", GUL, 2], ["blad", "#3fa35c", 3], ["flik", "#b9713f", 3]],
});
Object.assign(SKARVFORM, {
  rulle: (f) => { bit(f, 0, 0, 0.26, 0.22, 0.04); bit(f, 0.16, -0.14, 0.1, 0.24, 0.01); prick("#c9b79a", -0.02, 0, 0.045, 0.045); },
  boll: (f) => prick(f, 0, 0, 0.15),
  morot: (f) => form(f, () => punkter(-0.08, 0.09, 0.34, 0, -0.08, -0.09)),
  blomma: (f) => { klunga(f, [[0.1, 0, 0.08], [-0.1, 0, 0.08], [0, 0.1, 0.08], [0, -0.1, 0.08]], 0.035); prick("#fffaf0", 0, 0, 0.06, 0.06, true); },
});

// Saker längs vägen som man får köra rakt igenom. y är vägytan.
const KROSS = {
  kartonger() {
    ritaSak("lada", -0.5, 0.4);
    ritaSak("lada", 0.52, 0.34, 0, 0.85);
    ritaSak("lada", -0.08, 1.16, 0.06, 0.9);
    ritaSak("lada", 0.1, 1.75, -0.12, 0.55);
  },
  staket() {
    for (const y of [0.35, 0.8]) bit("#fff3dc", 0, y, 1.9, 0.17, 0.02);
    for (const x of [-0.75, -0.25, 0.25, 0.75]) { form("#fff3dc", () => punkter(x - 0.16, 0, x + 0.16, 0, x + 0.16, 1.05, x, 1.3, x - 0.16, 1.05)); skuggruta(x + 0.08, 0.5, 0.12, 0.95); }
  },
  bajamaja() {
    bit("#a7b2c4", 0, 0.07, 1.25, 0.14, 0.02);
    bit(BLA, 0, 0.95, 1.1, 1.66, 0.05);
    skuggruta(0.42, 0.95, 0.22, 1.6);
    bit("#62b5ee", -0.06, 0.88, 0.74, 1.36, 0.04);
    form("#ffffff", () => { c.moveTo(-0.66, 1.72); c.lineTo(0.66, 1.72); c.quadraticCurveTo(0.55, 2, 0, 2.02); c.quadraticCurveTo(-0.55, 2, -0.66, 1.72); });
    // Ett hjärta i dörren
    form(PAPPER, () => { c.moveTo(-0.06, 1.08); c.quadraticCurveTo(-0.34, 1.3, -0.2, 1.42); c.quadraticCurveTo(-0.1, 1.48, -0.06, 1.36); c.quadraticCurveTo(-0.02, 1.48, 0.08, 1.42); c.quadraticCurveTo(0.22, 1.3, -0.06, 1.08); });
    bit(ROD, 0.2, 0.8, 0.1, 0.16, 0.02);
    // Flugor
    for (const f of [0, 2.5]) prick(STRECK, 0.75 + Math.sin(klocka * 5 + f) * 0.2, 1.7 + Math.cos(klocka * 7 + f) * 0.2 + f * 0.1, 0.04, 0.04, true);
  },
  snogubbe() { c.save(); c.scale(0.85, 0.85); LANGS.snogubbe(); c.restore(); },
  blomlada() {
    for (const [x, h, f] of [[-0.62, 0.95, "#ff7fa5"], [-0.2, 1.15, GUL], [0.22, 0.98, "#ffffff"], [0.62, 1.12, "#ff7fa5"]]) {
      linje(STRECK, 0.12, x, 0.5, x, h); linje("#3fa35c", 0.06, x, 0.5, x, h);
      klunga(f, [[x + 0.13, h, 0.11], [x - 0.13, h, 0.11], [x, h + 0.13, 0.11], [x, h - 0.13, 0.11]], 0.045);
      prick(f === GUL ? ROD : GUL, x, h, 0.08, 0.08, true);
    }
    klunga("#3fa35c", [[-0.6, 0.55, 0.17], [-0.2, 0.58, 0.18], [0.2, 0.55, 0.17], [0.6, 0.57, 0.17]], 0.045);
    bit("#c77a4c", 0, 0.27, 1.8, 0.52, 0.03);
    skuggruta(0, 0.1, 1.74, 0.16);
    linje(STRECK, 0.04, -0.86, 0.3, 0.86, 0.3);
  },
};
function ritaKross(typ, x, y, lutning) {
  c.save();
  c.translate(x, y);
  c.rotate(lutning || 0);
  (KROSS[typ] || KROSS.kartonger)();
  c.restore();
}

// Kasta ut delar av en sak som har gått i golvet
function skarva(typ, x, y) {
  for (const [vad, farg, antal] of INNEHALL[typ] || INNEHALL.lada) for (let i = 0; i < antal; i++) {
    const a = Math.PI * (0.15 + Math.random() * 0.7), v = 4 + Math.random() * 5;
    skarvor.push({ vad, farg, x, y: y + 0.2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vinkel: Math.random() * 6, snurr: (Math.random() - 0.5) * 16, liv: 1.3 + Math.random() * 0.6, sk: 0.95 + Math.random() * 0.5 });
  }
  if (skarvor.length > 36) skarvor.splice(0, skarvor.length - 36);
}

function uppdateraSkarvor(dt) {
  for (const q of skarvor) {
    const latt = q.vad === "bubbla" || q.vad === "blad" || q.vad === "not" || q.vad === "kudde";
    q.liv -= dt;
    q.vy -= (latt ? 6 : 15) * dt;
    if (latt) { q.vx *= 1 - dt * 1.5; q.vy *= 1 - dt * 1.5; }
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vinkel += q.snurr * dt;
    const mark = vag ? vag.hojd(Math.max(0, q.x)) + 0.1 : 0;
    if (q.y < mark) { q.y = mark; q.vy = Math.abs(q.vy) * 0.45; q.vx *= 0.65; q.snurr *= 0.5; }
  }
  skarvor = skarvor.filter((q) => q.liv > 0);
}

function ritaSkarvor() {
  for (const q of skarvor) {
    const s = q.sk * Math.min(1, q.liv * 4);
    c.save();
    c.translate(q.x, q.y);
    c.rotate(q.vinkel);
    c.scale(s, s);
    SKARVFORM[q.vad](q.farg);
    c.restore();
  }
}

// ---------------------------------------------------------------------
//  TEXT, MYNT, KARTA OCH PEDALER
// ---------------------------------------------------------------------
function text(s, x, y, px, farg, kant, just) {
  c.font = `800 ${px}px ${TYPSNITT}`;
  c.textAlign = just || "center";
  c.textBaseline = "middle";
  if (kant) { c.lineWidth = px * 0.26; c.lineJoin = "round"; c.strokeStyle = kant; c.strokeText(s, x, y); }
  c.fillStyle = farg;
  c.fillText(s, x, y);
}
function kortText(s, px, plats) {
  c.font = `800 ${px}px ${TYPSNITT}`;
  while (s.length > 1 && c.measureText(s).width > plats) s = s.slice(0, -2) + "…";
  return s;
}

function ritaMynt(x, y, px, siffra) {
  const h = px * 0.68, b = serieBredd(siffra, h), d = px * 1.02, x0 = x - (b + d + px * 0.22) / 2;
  ritaIkon("mynt", x0 + d / 2, y, d);
  serietext(siffra, x0 + d + px * 0.22, y, h, "#ffffff", STRECK, "left");
}

// Vägen i smått högst upp, så att man ser vad som väntar
function ritaKarta() {
  const x0 = 92, x1 = W - 34, y = topp + 46, sx = (x1 - x0) / (vag.mal - 8);
  const px = (x) => x0 + (x - 8) * sx, py = (x) => y - Math.max(-3, Math.min(5, vag.hojd(x))) * 5;
  c.beginPath();
  for (let x = 8; x <= vag.mal; x += 1) c.lineTo(px(x), py(x));
  c.lineJoin = c.lineCap = "round";
  c.strokeStyle = STRECK;
  c.lineWidth = 13;
  c.stroke();
  c.strokeStyle = "#ffffff";
  c.lineWidth = 7;
  c.stroke();
  const bx = Math.max(8, Math.min(vag.mal, varld.x));
  // Den del man redan har kört
  c.beginPath();
  for (let x = 8; x < bx; x += 1) c.lineTo(px(x), py(x));
  c.lineTo(px(bx), py(bx));
  c.strokeStyle = GUL;
  c.stroke();
  ritaIkon("malflagga", x1 + 9, py(vag.mal) - 16, 30);
  c.save();
  c.translate(px(bx), py(bx) - 9);
  c.scale(7.5, -7.5);
  ritaMinibil(INSTALLNINGAR.farger[minBil.farg]);
  c.restore();
}
function ritaMinibil(farg) {
  const k = PENNA * 3.6;
  c.beginPath();
  punkter(-2, -0.3, 2.1, -0.3, 2.1, 0.7, 1.2, 0.8, 0.9, 1.7, -2, 1.7);
  c.fillStyle = farg; c.fill(); c.strokeStyle = STRECK; c.lineWidth = k; c.lineJoin = "round"; c.stroke();
  for (const x of [-1.2, 1.2]) { c.beginPath(); c.arc(x, -0.4, 0.55, 0, 7); c.fillStyle = "#ffffff"; c.fill(); c.stroke(); }
}

// En rund knapp med kontur och hård skugga
function rundknapp(x, y, r, farg, nere) {
  c.fillStyle = STRECK;
  c.beginPath(); c.arc(x + 2, y + 6, r + 2, 0, 7); c.fill();
  const ned = nere ? 5 : 0;
  c.beginPath(); c.arc(x, y + ned, r, 0, 7);
  c.fillStyle = farg; c.fill();
  c.save();
  c.clip();
  raster("rgba(29,36,64,0.16)", 11, () => c.rect(x - r, y + ned + r * 0.2, r * 2, r));
  c.restore();
  c.beginPath(); c.arc(x, y + ned, r, 0, 7);
  c.strokeStyle = STRECK; c.lineWidth = 4; c.stroke();
  c.beginPath(); c.arc(x, y + ned, r - 7, Math.PI * 1.08, Math.PI * 1.42);
  c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 4; c.lineCap = "round"; c.stroke();
  return ned;
}

const pedal = (vilken) => ({ x: vilken === "gas" ? W - Math.min(82, W * 0.21) : vilken === "broms" ? Math.min(82, W * 0.21) : W / 2, y: H - botten - 74, r: 50 });
// Riktiga pedaler, som i en bil: en smal hög gaspedal och en bred bromspedal.
// Trycker man på dem lutar de framåt och blir lite lägre.
function ritaPedal(vilken, nere, pulsar) {
  const p = pedal(vilken), gas = vilken === "gas", k = pulsar && !nere ? 1 + Math.sin(klocka * 5) * 0.05 : 1;
  const b = gas ? 62 : 104, h = gas ? 108 : 76, r = 15;
  const platta = (farg, y) => { c.fillStyle = farg; c.beginPath(); c.roundRect(-b / 2, y - h / 2, b, h, r); c.fill(); };
  c.save();
  c.translate(p.x, p.y);
  c.scale(k, k * (nere ? 0.9 : 1));
  c.lineJoin = "round";
  const ned = nere ? 6 : 0;
  platta(STRECK, 8);
  platta(gas ? GRON : ROD, ned);
  // Räfflat gummi
  c.save();
  c.beginPath(); c.roundRect(-b / 2, ned - h / 2, b, h, r); c.clip();
  c.fillStyle = "rgba(255,255,255,0.28)"; c.fillRect(-b / 2, ned - h / 2, b, 12);
  if (nere) { c.fillStyle = "rgba(29,36,64,0.22)"; c.fillRect(-b / 2, ned - h / 2, b, h); }
  c.restore();
  c.strokeStyle = STRECK; c.lineWidth = 5;
  c.beginPath(); c.roundRect(-b / 2, ned - h / 2, b, h, r); c.stroke();
  c.lineCap = "round";
  for (const [farg, tjock] of [[STRECK, 13], ["#ffffff", 6]]) {
    c.strokeStyle = farg; c.lineWidth = tjock;
    c.beginPath();
    if (gas) for (let i = -1.5; i <= 1.5; i++) { c.moveTo(-14, ned + i * 21); c.lineTo(14, ned + i * 21); }
    else for (let i = -1.5; i <= 1.5; i++) { c.moveTo(i * 21, ned - 16); c.lineTo(i * 21, ned + 16); }
    c.stroke();
  }
  c.restore();
}
IKONER.stopp = ["#ffffff", ["M6.5 5h11A1.5 1.5 0 0 1 19 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 17.5v-11A1.5 1.5 0 0 1 6.5 5Z", "F"]];

// ---------------------------------------------------------------------
//  LASSEN MAN KAN BYTA TILL: rutor som i en serietidning
// ---------------------------------------------------------------------
const RUTFARG = ["#7fd8ef", "#ffb35c", "#b9a3ee", "#8fdc9a", "#ff9fb0"];
function ritaLassen() {
  c.fillStyle = PAPPER;
  c.fillRect(0, 0, W, H);
  raster("rgba(239,75,60,0.2)", 16, () => c.rect(0, 0, W, H));
  for (const r of rutnat()) {
    if (r.y > H || r.y + r.h < 0) continue;
    const mark = r.y + r.h - 58, g = r.l.lass.length, X = r.x + 7, Y = r.y + 4, B = r.b - 14, h = r.h - 14;
    c.fillStyle = STRECK;
    c.fillRect(X + 4, Y + 5, B, h);
    c.fillStyle = r.l.mitt ? GUL : RUTFARG[(r.i + 5) % RUTFARG.length];
    c.fillRect(X, Y, B, h);
    raster("rgba(255,255,255,0.4)", 13, () => c.rect(X, Y + 44, B, mark - Y - 44));
    c.fillStyle = r.l.mitt ? "#f0a92e" : "#5a6384";
    c.fillRect(X, mark, B, Y + h - mark);
    linje(STRECK, 3, X, mark, X + B, mark);
    c.strokeStyle = STRECK;
    c.lineWidth = 4;
    c.lineJoin = "miter";
    c.strokeRect(X, Y, B, h);
    let hojd = 2;
    for (const [typ, , y] of r.l.lass) hojd = Math.max(hojd, y + Math.max(SAKER[typ].h, SAKER[typ].b) / 2);
    const s = Math.min((B - 14) / 4.7, (mark - Y - 46) / (hojd + 0.75));
    c.save();
    c.translate(r.x + r.b / 2, mark);
    c.scale(s, -s);
    ritaHjul(-BIL.axel, BIL.hjul, 0);
    ritaHjul(BIL.axel, BIL.hjul, 0);
    c.translate(0, 0.68);
    c.rotate(Math.sin(klocka * 2.1 + r.x + r.i) * 0.006 * Math.min(4, g));
    ritaKaross(INSTALLNINGAR.farger[r.l.farg], Math.min(1, g / 6), klocka + r.x);
    for (const [typ, x, y, v] of r.l.lass) ritaSak(typ, x, y, v);
    c.restore();
    ritaMynt(r.x + r.b / 2, r.y + 28, 25, String(r.l.lass.reduce((a, q) => a + (q[4] || 1), 0)));
    // Namnskylten, och hur många resor lasset har klarat
    c.fillStyle = PAPPER;
    c.strokeStyle = STRECK;
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(X + 8, mark + 9, B - 16, 30, 6);
    c.fill();
    c.stroke();
    const resor = String(r.l.resor), rb = serieBredd(resor, 13);
    serietext(resor, X + B - 16, mark + 24, 13, STRECK, null, "right");
    ritaIkon("malflagga", X + B - 28 - rb, mark + 23, 21);
    text(kortText(r.l.namn, 15, B - 66 - rb), X + 16, mark + 25, 15, STRECK, null, "left");
  }
  c.fillStyle = ROD;
  c.fillRect(0, 0, W, topp + 80);
  raster("rgba(29,36,64,0.16)", 14, () => c.rect(0, 0, W, topp + 80));
  linje(STRECK, 5, -5, topp + 80, W + 5, topp + 80);
  const ord = t("Byt lass", "Swap load"), b = serieBredd(ord, 24);
  ritaIkon("byta", W / 2 - b / 2 - 14, topp + 40, 38);
  serietext(ord, W / 2 + 16, topp + 41, 24, "#ffffff", STRECK);
}

// ---------------------------------------------------------------------
//  VÄRLDEN
// ---------------------------------------------------------------------
function ritaVarlden() {
  const tema = TEMAN[(vag.nr - 1) % TEMAN.length];
  c.save();
  if (skak > 0) c.translate((Math.random() - 0.5) * skak * 22, (Math.random() - 0.5) * skak * 22);
  ritaHimmel(tema);
  dis(tema, 0.35);
  const last = varld.last, oro = Math.min(1, last.length / 7 + Math.abs(varld.kaross.getAngle()) * 1.2);
  const p = varld.kaross.getPosition(), fart = varld.fart, hjulen = varld.hjul.map((h) => h.kropp.getPosition());
  ritaVag(vag, tema);
  c.save();
  c.translate(skarmX(0), skarmY(0));
  c.scale(kam.s, -kam.s);
  // Det som går att köra sönder
  if (typeof krossbart !== "undefined") for (const k of krossbart) {
    if (k.krossad || Math.abs(k.x - kam.x) * kam.s > W + 60) continue;
    ritaKross(k.typ, k.x, vag.hojd(k.x) - 0.03, Math.atan((vag.hojd(k.x + 0.6) - vag.hojd(k.x - 0.6)) / 1.2));
  }
  // Skuggan på marken blir mindre när bilen flyger
  const mark = vag.hojd(Math.max(0, p.x)), luft_ = Math.max(0, Math.min(hjulen[0].y - vag.hojd(Math.max(0, hjulen[0].x)), hjulen[1].y - vag.hojd(Math.max(0, hjulen[1].x))) - BIL.hjul);
  c.save();
  c.translate(p.x, mark - 0.05);
  c.rotate(Math.atan((vag.hojd(Math.max(0, p.x + 1.4)) - vag.hojd(Math.max(0, p.x - 1.4))) / 2.8));
  prick("rgba(29,36,64,0.38)", 0, 0, Math.max(0.8, 2.3 - luft_ * 0.8), 0.13, true);
  c.restore();
  // Avgaser när man gasar
  if (lage === "kor" && varld.gas > 0.3) for (let i = 0; i < 3; i++) {
    const u = (klocka * 2.2 + i / 3) % 1;
    c.globalAlpha = 1 - u * u;
    klunga("#ffffff", [[p.x - 2.45 - u * 1.3, p.y - 0.1 + u * 0.5, 0.1 + u * 0.17], [p.x - 2.6 - u * 1.4, p.y - 0.15 + u * 0.35, 0.08 + u * 0.12]], 0.045);
  }
  c.globalAlpha = 1;
  // Vinddrag under bilen i luften
  if (luft_ > 0.25) for (const [dx, dy] of [[-2.9, -0.5], [-3.2, 0.1], [-2.8, 0.7]]) linje("#ffffff", 0.09, p.x + dx, p.y + dy, p.x + dx - 0.9 - luft_ * 0.4, p.y + dy - varld.kaross.getLinearVelocity().y * 0.06);
  c.save();
  c.translate(p.x, p.y);
  c.rotate(varld.kaross.getAngle());
  ritaKaross(INSTALLNINGAR.farger[minBil.farg], oro, klocka, minBil.racke * 0.08);
  c.restore();
  for (const h of varld.hjul) { const q = h.kropp.getPosition(); ritaHjul(q.x, q.y, h.kropp.getAngle()); }
  for (const s of varld.saker) {
    const q = s.kropp.getPosition();
    if (Math.abs(q.x - varld.x) > 30) continue;
    const blink = s.blink ? Math.max(0, 1 - (klocka - s.blink) * 4) : 0;
    c.globalAlpha = s.ofarlig ? 0.8 : 1;
    ritaSak(s.typ, q.x, q.y, s.kropp.getAngle(), 1 + blink * 0.25);
  }
  c.globalAlpha = 1;
  ritaSkarvor();
  for (const d of partiklar) { const s = Math.min(1, d.liv * 2.5); prick(d.farg, d.x, d.y, d.r * (0.5 + s * 0.9)); }
  c.restore();
  const tagna = [];   // Skyltar på samma ställe flyttas isär
  for (const q of skyltar) {
    c.globalAlpha = Math.min(1, q.liv * 2.5);
    const x = q.bil ? varld.x : q.x, y = q.bil ? p.y + BIL.tak + q.y : q.y, b = serieBredd(q.text, 24) / 2 + 12;
    const X = Math.max(b, Math.min(W - b, skarmX(x)));
    let Y = Math.max(topp + 92, skarmY(y));
    for (const [x1, y1, b1] of tagna) if (Math.abs(x1 - X) < b + b1 && Math.abs(y1 - Y) < 38) Y = y1 + 38;
    tagna.push([X, Y, b]);
    serietext(q.text, X, Y, 24, q.farg, STRECK);
  }
  c.globalAlpha = 1;
  c.restore();
}

// ---------------------------------------------------------------------
//  HYLLAN MED SAKER ATT LASTA
// ---------------------------------------------------------------------
function hyllplatser() {
  const b = Math.min(84, (W - 16) / INSTALLNINGAR.hylla);
  return hylla.map((h, i) => ({ h, i, x: W / 2 + (i - (INSTALLNINGAR.hylla - 1) / 2) * b, y: topp + 128, r: b / 2 - 3 }));
}

function ritaHyllan() {
  if (kvarAttLasta <= 0 && !varld.hallen) return;
  c.globalAlpha = kvarAttLasta > 0 ? 1 : 0.35;
  for (const q of hyllplatser()) {
    const r = q.r - 2, begagnad = q.h && q.h.sh;
    c.fillStyle = STRECK;
    c.beginPath(); c.arc(q.x + 1.5, q.y + 4, r + 1, 0, 7); c.fill();
    c.beginPath(); c.arc(q.x, q.y, r, 0, 7);
    c.fillStyle = begagnad ? GUL : PAPPER;
    c.fill();
    if (begagnad) raster("rgba(255,255,255,0.55)", 11, () => c.arc(q.x, q.y, r, 0, 7));
    c.beginPath(); c.arc(q.x, q.y, r, 0, 7);
    c.strokeStyle = STRECK;
    c.lineWidth = 3;
    c.stroke();
    if (!q.h) continue;
    const m = SAKER[q.h.typ], s = (q.r * 1.3) / Math.max(m.b, m.h);
    c.save();
    c.translate(q.x, q.y);
    c.scale(s, -s);
    c.rotate(q.h.vinkel);
    RITA[q.h.typ]();
    c.restore();
    ritaMynt(q.x, q.y + q.r + 12, 20, String(q.h.varde));
    if (begagnad) text(kortText(q.h.sh.namn, 11, q.r * 2 + 2), q.x, q.y + q.r + 32, 11, "#ffffff", STRECK);
  }
  c.globalAlpha = 1;
  // Hur många man får ta till: en liten låda för varje
  for (let i = 0; i < kvarAttLasta; i++) {
    const x = W / 2 + (i - (kvarAttLasta - 1) / 2) * 17;
    c.fillStyle = "#f2b766";
    c.strokeStyle = STRECK;
    c.lineWidth = 2.5;
    c.beginPath();
    c.roundRect(x - 6, topp + 72, 12, 12, 2);
    c.fill();
    c.stroke();
    linje(STRECK, 2, x, topp + 73, x, topp + 77);
  }
}

const knappLage = () => ({
  verkstad: { x: Math.min(60, W * 0.15), y: H - botten - 74, r: 36, ikon: "verkstad", farg: GUL },
  byta: { x: Math.min(60, W * 0.15) + 84, y: H - botten - 74, r: 36, ikon: "byta", farg: "#ffffff" },
});

// ---------------------------------------------------------------------
//  VARJE BILD
// ---------------------------------------------------------------------
function rita() {
  c.clearRect(0, 0, W, H);
  if (lage === "byta") { ritaLassen(); return; }
  ritaVarlden();
  if (lage === "stopp") {
    ritaHyllan();
    ritaMynt(W / 2 - 26, topp + 41, 28, String(mynt));
    const rad_ = INSTALLNINGAR.uppgraderingar, harRad = Object.keys(rad_).some((n) => INSTALLNINGAR.priser[minBil[n]] <= mynt);
    for (const [namn, k] of Object.entries(knappLage())) {
      rundknapp(k.x, k.y, k.r, k.farg);
      ritaIkon(k.ikon, k.x, k.y, 40);
      // Man har råd med något i verkstaden
      if (namn === "verkstad" && harRad) ritaIkon("plus", k.x + 27, k.y - 26, 26 + Math.sin(klocka * 5) * 2);
    }
    if (varld.hallen) {
      // Streckad linje rakt ner: här landar den
      const p = varld.hallen.kropp.getPosition(), x = skarmX(p.x), y0 = skarmY(p.y - SAKER[varld.hallen.typ].h / 2), y1 = skarmY(varld.kaross.getPosition().y + BIL.tak);
      if (y1 > y0) {
        c.setLineDash([3, 11]);
        linje(STRECK, 7, x, y0, x, y1);
        linje("#ffffff", 3.5, x, y0, x, y1);
        c.setLineDash([]);
      }
    } else if (!kan) {
      // En hand som visar hur man gör, tills man har lastat första saken
      const u = (lageTid * 0.5) % 1, e = Math.min(1, u / 0.7), q = hyllplatser()[1];
      c.globalAlpha = u > 0.85 ? (1 - u) / 0.15 : 1;
      ritaIkon("hand", q.x + 12 + (W / 2 - q.x) * e, q.y + 30 + (skarmY(varld.kaross.getPosition().y + 1.6) - q.y) * e, 62);
      c.globalAlpha = 1;
    }
    if (kanKora()) {
      ritaPedal("gas", false, !finger);
      // Det man har på spel just nu
      const g = pedal("gas");
      ritaMynt(g.x, g.y - g.r - 24, 28, String(summa(varld.last.map((s) => ({ varde: s.varde })))));
    }
  } else if (lage === "kor") {
    ritaKarta();
    ritaPedal("broms", bromsar());
    ritaPedal("gas", gasar() && !bromsar(), varld.x < 11);
  }
}
