// =====================================================================
//  KLISTERMÄRKEN FÖR BAJSKORV STUDIOS
//
//  Här ritas alla klistermärken, som SVG. Måtten är i millimeter.
//  Varje märke har en bred vit kant och en tunn grå klipplinje.
//
//  Filen används av bygg.js, som gör SVG-filer, A4-ark och förhandsbilder.
//  Texten görs om till former (med typsnittet Baloo 2), så att märkena ser
//  likadana ut på alla datorer.
//
//  Vill du ändra något? Leta upp märket i listan MARKEN längst ner,
//  ändra texten eller färgen och kör sedan:  node merch/bygg.js
// =====================================================================

const path = require("path");
const opentype = require("./verktyg/opentype.min.js");
const qrcode = require("./verktyg/qrcode.js");

const typsnitt = opentype.loadSync(path.join(__dirname, "typsnitt", "Baloo2-ExtraBold.ttf"));

// Adressen som QR-koden leder till. Den står i README.md (avsnittet om GitHub Pages).
const ADRESS = "https://svanburger.github.io/TestGame/";

// ---------- Färger ----------

const SNITT = "#b9b9b9";   // Klipplinjen
const BRUN = "#4a2a12";    // Loggans mörkbruna kant
const MARIN = "#1b2a4a";
const GULD = "#ffd23f";

// Spelens färger på menyn (samma som .kort-* i index.html)
const KORT = {
  stjarnor: "#ffd95e", parkour: "#ffab6b", pappa: "#9fd8c9", hund: "#c4e17f", fis: "#d7c6f2",
  bord: "#f7c9b6", godis: "#ffb347", bajsbyn: "#a8d8ff", aventyr: "#ffd6a8", matte: "#f5cba7",
};

// LINJE = true ger svartvita märken att färglägga själv
let LINJE = false;
const c = (farg) => (LINJE ? "#ffffff" : farg);      // Fyllning
const K = (farg = BRUN) => (LINJE ? "#222222" : farg); // Kantlinje
const bara = (s) => (LINJE ? "" : s);                 // Sådant som bara finns i färg
const n = (tal) => +tal.toFixed(3);

const DEFS = `<defs>
<linearGradient id="guld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset="0.5" stop-color="#ffd23f"/><stop offset="1" stop-color="#f29a1f"/></linearGradient>
<linearGradient id="brun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9783c"/><stop offset="1" stop-color="#7a4a22"/></linearGradient>
<linearGradient id="marin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a4a"/><stop offset="1" stop-color="#3d5f94"/></linearGradient>
</defs>`;

// ---------- Text ----------

// Rak text. o.ankare: "m" (mitten), "v" (vänster) eller "h" (höger).
// o.max krymper texten så att den får plats. o.bredd drar ut texten till exakt bredd.
// o.kant ger en tjock kant bakom texten, som i loggan.
function txt(s, x, y, storlek, o = {}) {
  let b = typsnitt.getAdvanceWidth(s, storlek);
  if (o.max && b > o.max) {
    storlek *= o.max / b;
    b = o.max;
  }
  let mellan = 0;
  if (o.bredd) {
    mellan = (o.bredd - b) / (s.length - 1) / storlek;
    b = o.bredd;
  }
  const x0 = o.ankare === "v" ? x : o.ankare === "h" ? x - b : x - b / 2;
  const d = typsnitt.getPath(s, x0, y, storlek, { letterSpacing: mellan }).toPathData(3);
  return textForm(`<path d="${d}"/>`, storlek, o);
}

// Text i en båge runt (cx, cy). o.nere lägger texten längst ner i cirkeln.
function bage(s, cx, cy, r, storlek, o = {}) {
  const skala = storlek / typsnitt.unitsPerEm;
  const glyfer = typsnitt.stringToGlyphs(s);
  const steg = glyfer.map((g) => g.advanceWidth * skala);
  const extra = (o.mellan || 0) * storlek;
  const total = steg.reduce((a, v) => a + v, 0) + extra * (glyfer.length - 1);
  let pos = -total / 2;
  let ut = "";
  glyfer.forEach((g, i) => {
    const v = (pos + steg[i] / 2) / r;
    pos += steg[i] + extra;
    const d = g.getPath(-steg[i] / 2, 0, storlek).toPathData(3);
    if (!d) return;
    const x = cx + r * Math.sin(v);
    const y = o.nere ? cy + r * Math.cos(v) : cy - r * Math.cos(v);
    const grader = ((o.nere ? -v : v) * 180) / Math.PI;
    ut += `<path transform="translate(${n(x)} ${n(y)}) rotate(${n(grader)})" d="${d}"/>`;
  });
  return textForm(ut, storlek, o);
}

function textForm(former, storlek, o) {
  if (LINJE) {
    // Små bokstäver blir helsvarta, stora blir ihåliga så att man kan färglägga dem
    if (storlek < 7 || o.liten) return `<g fill="#222222">${former}</g>`;
    return `<g fill="#222222" stroke="#222222" stroke-width="${n(storlek * 0.09)}" stroke-linejoin="round">${former}</g><g fill="#ffffff">${former}</g>`;
  }
  let ut = "";
  if (o.kant) ut += `<g fill="${o.kant}" stroke="${o.kant}" stroke-width="${n(o.kantBredd || storlek * 0.13)}" stroke-linejoin="round">${former}</g>`;
  return ut + `<g fill="${o.farg || BRUN}">${former}</g>`;
}

// ---------- Former som återkommer ----------

// Den vita kanten och klipplinjen runt en fri form. "siluett" är formerna som märket ska följa.
function kontur(siluett, marginal, skala = 1) {
  const lager = (farg, bredd) =>
    `<g fill="${farg}" stroke="${farg}" stroke-width="${n(bredd / skala)}" stroke-linejoin="round" stroke-linecap="round">${siluett}</g>`;
  return lager(SNITT, marginal * 2 + 0.5) + lager("#ffffff", marginal * 2);
}

// Runt märke med diametern d
function rund(d, farg, o = {}) {
  const r = d / 2;
  let ut = `<circle cx="${r}" cy="${r}" r="${r - 0.2}" fill="#ffffff" stroke="${SNITT}" stroke-width="0.25"/>`;
  ut += `<circle cx="${r}" cy="${r}" r="${r - 2.6}" fill="${c(farg)}"${LINJE ? ' stroke="#222222" stroke-width="0.4"' : o.ram ? ` stroke="${o.ram}" stroke-width="0.8"` : ""}/>`;
  return ut;
}

// Fyrkantigt märke med rundade hörn
function ruta(b, h, farg, o = {}) {
  const hörn = o.horn || 7;
  let ut = `<rect x="0.2" y="0.2" width="${b - 0.4}" height="${h - 0.4}" rx="${hörn}" fill="#ffffff" stroke="${SNITT}" stroke-width="0.25"/>`;
  ut += `<rect x="2.6" y="2.6" width="${b - 5.2}" height="${h - 5.2}" rx="${hörn - 2.4}" fill="${c(farg)}"${LINJE ? ' stroke="#222222" stroke-width="0.4"' : o.ram ? ` stroke="${o.ram}" stroke-width="${o.ramBredd || 0.8}"` : ""}/>`;
  return ut;
}

// Glitterstjärna med fyra uddar, som i loggan
function glitter(x, y, r, farg = "#fff6c2") {
  const q = r * 0.28;
  const d = `M${n(x)} ${n(y - r)}l${n(q)} ${n(r - q)} ${n(r - q)} ${n(q)} ${n(q - r)} ${n(q)} ${n(-q)} ${n(r - q)} ${n(-q)} ${n(q - r)} ${n(q - r)} ${n(-q)} ${n(r - q)} ${n(-q)}z`;
  return `<path d="${d}" fill="${c(farg)}"${LINJE ? ` stroke="#222222" stroke-width="${n(r * 0.12)}" stroke-linejoin="round"` : ""}/>`;
}

function hjarta(x, y, s, farg = "#ff5a6e", kant = "") {
  const d = `M${n(x)} ${n(y + s * 0.9)}C${n(x - s * 1.5)} ${n(y - s * 0.1)} ${n(x - s * 0.8)} ${n(y - s * 1.1)} ${n(x)} ${n(y - s * 0.35)}C${n(x + s * 0.8)} ${n(y - s * 1.1)} ${n(x + s * 1.5)} ${n(y - s * 0.1)} ${n(x)} ${n(y + s * 0.9)}z`;
  const linje = LINJE ? ` stroke="#222222" stroke-width="${n(s * 0.16)}" stroke-linejoin="round"` : kant ? ` stroke="${kant}" stroke-width="${n(s * 0.2)}" stroke-linejoin="round"` : "";
  return `<path d="${d}" fill="${c(farg)}"${linje}/>`;
}

// Ett moln av cirklar med kant runt hela molnet
function moln(cirklar, farg, kant, bredd = 0.9) {
  const former = cirklar.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  return `<g fill="${K(kant)}" stroke="${K(kant)}" stroke-width="${bredd * 2}">${former}</g><g fill="${c(farg)}">${former}</g>`;
}

// ---------- Bajskorven (maskoten) ----------
// Samma form som i favicon.svg. Ritas i en ruta på 128 × 128, där kroppen
// går från x = 4 till 124 och y = 16 till 112.

const KORV_KROPP = "M 300 46 q 14 6 10 22 q 22 4 20 20 q 32 6 30 28 q -2 26 -60 26 q -58 0 -60 -26 q -2 -22 30 -28 q -2 -16 20 -20 q 6 -12 10 -22 z";
const KORV_ARMAR = '<path d="M 246 120 q -16 0 -18 -14"/><path d="M 354 112 q 18 -4 18 -30"/>';

function korvSiluett(o = {}) {
  return `<g transform="translate(-236 -30)"><path d="${KORV_KROPP}"/>${o.armar ? KORV_ARMAR : ""}</g>`;
}

// humor: glad, blink, cool, kar, sover, oj eller skratt. guld: en guldbajs.
function korv(o = {}) {
  const humor = o.humor || "glad";
  const k = LINJE ? "#222222" : o.guld ? "#7a4a0e" : BRUN;
  const kropp = LINJE ? "#ffffff" : o.guld ? "url(#guld)" : "url(#brun)";
  let s = '<g transform="translate(-236 -30)">';
  if (o.armar) s += `<g fill="none" stroke="${k}" stroke-width="${LINJE ? 5 : 7}" stroke-linecap="round">${KORV_ARMAR}</g>`;
  s += `<g stroke="${k}" stroke-width="${LINJE ? 4 : 6}" stroke-linejoin="round" stroke-linecap="round" fill="${kropp}"><path d="${KORV_KROPP}"/><path d="M 274 88 q 26 9 54 0" fill="none"/><path d="M 258 118 q 9 2.4 19 3.6 M 342 118 q -9 2.4 -19 3.6" fill="none"/></g>`;
  s += bara(`<ellipse cx="284" cy="80" rx="7" ry="3.5" fill="#ffffff" opacity="${o.guld ? 0.8 : 0.45}"/>`);

  // Ögon
  const oga = (x, r = 9, p = 4.5) =>
    `<circle cx="${x}" cy="101" r="${r}" fill="#ffffff" stroke="${k}" stroke-width="2.5"/><circle cx="${x + 2}" cy="102" r="${p}" fill="#1a1a1a"/><circle cx="${x + 3.5}" cy="100" r="${p * 0.33}" fill="#ffffff"/>`;
  const streck = (d) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="3.5" stroke-linecap="round"/>`;
  if (humor === "blink") s += oga(287) + streck("M 305 103 q 8 -8 16 0");
  else if (humor === "cool") {
    s += `<g fill="${LINJE ? "#ffffff" : "#1a1a1a"}" stroke="${LINJE ? "#222222" : "#1a1a1a"}" stroke-width="2.5" stroke-linejoin="round"><path d="M 274 94 h 23 v 7 q 0 9 -11 9 q -12 0 -12 -9 z"/><path d="M 303 94 h 23 v 7 q 0 9 -12 9 q -11 0 -11 -9 z"/><path d="M 297 96 h 6" fill="none"/></g>`;
    s += bara('<path d="M 279 98 l 6 0 M 308 98 l 6 0" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.8"/>');
  } else if (humor === "kar") s += hjarta(287, 101, 8, "#ff5a6e", k) + hjarta(313, 101, 8, "#ff5a6e", k);
  else if (humor === "sover") s += streck("M 279 101 q 8 7 16 0") + streck("M 305 101 q 8 7 16 0");
  else if (humor === "skratt") s += streck("M 279 104 q 8 -9 16 0") + streck("M 305 104 q 8 -9 16 0");
  else if (humor === "oj") s += oga(287, 10, 3.5) + oga(313, 10, 3.5);
  else s += oga(287) + oga(313);

  // Kinder
  s += LINJE
    ? '<circle cx="272" cy="116" r="5" fill="#ffffff" stroke="#222222" stroke-width="1.2"/><circle cx="328" cy="116" r="5" fill="#ffffff" stroke="#222222" stroke-width="1.2"/>'
    : `<circle cx="272" cy="116" r="6" fill="#ff8f8f" opacity="${o.guld ? 0.75 : 0.6}"/><circle cx="328" cy="116" r="6" fill="#ff8f8f" opacity="${o.guld ? 0.75 : 0.6}"/>`;

  // Mun
  if (humor === "skratt") s += `<path d="M 288 113 q 12 16 24 0 z" fill="${c("#8a1f2b")}" stroke="${k}" stroke-width="3" stroke-linejoin="round"/>`;
  else if (humor === "oj") s += `<ellipse cx="300" cy="120" rx="4.5" ry="5.5" fill="${c("#8a1f2b")}" stroke="${k}" stroke-width="2.5"/>`;
  else if (humor === "sover") s += `<ellipse cx="300" cy="119" rx="3.5" ry="3" fill="${c("#8a1f2b")}" stroke="${k}" stroke-width="2.5"/>`;
  else if (humor === "cool") s += streck("M 290 117 q 12 8 21 -3");
  else {
    s += streck("M 290 116 q 10 10 20 0");
    if (humor === "blink") s += `<path d="M 298 121 q 0 9 5 9 q 5 0 4 -10 z" fill="${c("#ff8f8f")}" stroke="${k}" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  return s + "</g>";
}

// Lägger korven så att kroppens mitt hamnar på x, toppen på y och kroppen blir b mm bred
function korvPlats(x, y, b) {
  const s = b / 120;
  return { s, t: `translate(${n(x - 64 * s)} ${n(y - 16 * s)}) scale(${n(s)})` };
}
function korvVid(x, y, b, o) {
  return `<g transform="${korvPlats(x, y, b).t}">${korv(o)}</g>`;
}

// ---------- Katten Göran (från matte/game.js) ----------
// Ritas i en ruta på 200 × 200. lage: "vaken", "sover" eller "stolt".

function goran(lage = "vaken") {
  const k = K("#9a5f2e");
  const m = K("#2b1d0e");
  const pals = c("#f5cba7");
  let s = "";
  if (lage === "sover") s += `<ellipse cx="100" cy="182" rx="96" ry="20" fill="${c("#b55d8a")}" stroke="${K("#7d3a5c")}" stroke-width="3"/>` + bara('<ellipse cx="100" cy="177" rx="86" ry="13" fill="#d77fab"/>');
  s += lage === "stolt" ? '<g transform="rotate(-8 100 120)">' : "<g>";
  s += `<path d="M150 160 q45 -10 30 -60" stroke="${k}" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M150 160 q45 -10 30 -60" stroke="${c("#e8a96e")}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="100" cy="148" rx="62" ry="40" fill="${pals}" stroke="${k}" stroke-width="3.5"/>`;
  s += bara('<ellipse cx="100" cy="158" rx="34" ry="20" fill="#fde6d2"/>');
  s += `<path d="M58 70 L64 34 L88 58 Z M142 70 L136 34 L112 58 Z" fill="${pals}" stroke="${k}" stroke-width="3.5" stroke-linejoin="round"/>`;
  s += bara('<path d="M66 62 L68 44 L80 58 Z M134 62 L132 44 L120 58 Z" fill="#f2a3a3"/>');
  s += `<circle cx="100" cy="96" r="46" fill="${pals}" stroke="${k}" stroke-width="3.5"/>`;
  s += `<path d="M84 66 q4 -8 8 0 M96 64 q4 -8 8 0 M108 66 q4 -8 8 0" stroke="${K("#d08f58")}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (lage === "sover") s += `<path d="M70 92 q10 8 20 0 M110 92 q10 8 20 0" stroke="${m}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  else if (lage === "stolt") s += `<path d="M70 96 q10 -10 20 0 M110 96 q10 -10 20 0" stroke="${m}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  else s += `<circle cx="80" cy="94" r="7" fill="${m}"/><circle cx="120" cy="94" r="7" fill="${m}"/><circle cx="82" cy="92" r="2" fill="#fff"/><circle cx="122" cy="92" r="2" fill="#fff"/>`;
  if (lage !== "sover") {
    s += `<circle cx="80" cy="94" r="17" fill="${LINJE ? "none" : "rgba(255,255,255,.3)"}" stroke="${K("#5a3a22")}" stroke-width="4"/><circle cx="120" cy="94" r="17" fill="${LINJE ? "none" : "rgba(255,255,255,.3)"}" stroke="${K("#5a3a22")}" stroke-width="4"/><path d="M97 94 h6" stroke="${K("#5a3a22")}" stroke-width="4"/>`;
  }
  s += `<path d="M95 110 l5 5 l5 -5 z" fill="${c("#e27a8a")}" stroke="${K("#e27a8a")}" stroke-width="1.5" stroke-linejoin="round"/>`;
  s += `<path d="M100 115 q-6 8 -12 4 M100 115 q6 8 12 4" stroke="${m}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M60 108 h-26 M60 114 l-24 6 M140 108 h26 M140 114 l24 6" stroke="${K("#8a6a4a")}" stroke-width="2" stroke-linecap="round"/>`;
  s += `<path d="M70 136 q30 10 60 0" stroke="${K("#d4af37")}" stroke-width="${LINJE ? 2 : 6}" fill="none"/>`;
  s += `<path d="M100 132 l-18 -10 v20 z M100 132 l18 -10 v20 z" fill="${c("#d23b4b")}" stroke="${K("#8a1f2b")}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="132" r="5" fill="${c("#a8293a")}" stroke="${K("#8a1f2b")}" stroke-width="2"/>`;
  s += "</g>";
  return s;
}

// ---------- Parkourkatten (från parkour/game.js) ----------
// Ritas med samma mått som i spelet: katten är ungefär 1,8 bred och 1,3 hög,
// med tassarna på y = 0. Här hoppar den.

function katt() {
  const k = K("#6e3f1c");
  const pals = c("#f2a65a");
  const lw = 0.05;
  const hx = 0.44;
  const hy = -0.86;
  const tjock = (d, b) =>
    `<path d="${d}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${pals}" stroke-width="${n(b - lw * 2)}" stroke-linecap="round"/>`;
  const fylld = (form, farg) => form.replace("/>", ` fill="${farg}" stroke="${k}" stroke-width="${lw}" stroke-linejoin="round"/>`);
  let s = tjock("M-0.4 -0.55 Q-0.95 -0.55 -0.95 -1", 0.17);
  [-0.3, -0.12, 0.18, 0.34].forEach((bx, i) => {
    const sving = i < 2 ? -0.5 : 0.5;
    s += tjock(`M${bx} -0.35 L${n(bx + sving * 0.16)} -0.09`, 0.15);
  });
  s += fylld('<ellipse cx="0" cy="-0.5" rx="0.48" ry="0.26"/>', pals);
  s += bara('<ellipse cx="0.05" cy="-0.4" rx="0.28" ry="0.12" fill="#fff3e2"/>');
  for (let i = 0; i < 3; i++) s += `<path d="M${n(-0.27 + i * 0.17)} -0.74 L${n(-0.22 + i * 0.17)} -0.6" stroke="${K("#c4682a")}" stroke-width="${lw * 1.4}" stroke-linecap="round"/>`;
  s += fylld(`<path d="M${hx - 0.26} ${hy - 0.12} L${hx - 0.2} ${hy - 0.42} L${hx - 0.02} ${hy - 0.27} Z"/>`, pals);
  s += fylld(`<path d="M${hx + 0.02} ${hy - 0.28} L${hx + 0.2} ${hy - 0.45} L${hx + 0.27} ${hy - 0.1} Z"/>`, pals);
  s += fylld(`<circle cx="${hx}" cy="${hy}" r="0.3"/>`, pals);
  s += bara(`<path d="M${hx - 0.19} ${hy - 0.2} L${hx - 0.18} ${hy - 0.32} L${hx - 0.08} ${hy - 0.25} Z" fill="#f7a8b8"/>`);
  s += bara(`<ellipse cx="${hx + 0.13}" cy="${hy + 0.1}" rx="0.14" ry="0.09" fill="#fff3e2"/>`);
  for (const ex of [hx, hx + 0.19]) {
    s += `<ellipse cx="${ex}" cy="${hy - 0.03}" rx="0.055" ry="0.075" fill="#1a1a1a"/><circle cx="${n(ex + 0.018)}" cy="${n(hy - 0.06)}" r="0.022" fill="#ffffff"/>`;
  }
  s += `<path d="M${hx + 0.2} ${hy + 0.05} L${hx + 0.27} ${hy + 0.05} L${hx + 0.235} ${n(hy + 0.095)} Z" fill="${LINJE ? "#222222" : "#e5737f"}"/>`;
  s += `<path d="M${n(hx + 0.235)} ${hy + 0.12} a0.035 0.035 0 0 1 -0.07 0 M${n(hx + 0.305)} ${hy + 0.12} a0.035 0.035 0 0 1 -0.07 0" fill="none" stroke="${k}" stroke-width="${lw}" stroke-linecap="round"/>`;
  s += `<path d="M${hx + 0.3} ${hy + 0.07} L${hx + 0.5} ${hy + 0.02} M${hx + 0.3} ${hy + 0.12} L${hx + 0.5} ${hy + 0.14} M${hx - 0.02} ${hy + 0.09} L${hx - 0.2} ${hy + 0.05} M${hx - 0.02} ${hy + 0.13} L${hx - 0.2} ${hy + 0.16}" stroke="${k}" stroke-width="${lw * 0.6}" stroke-linecap="round" opacity="0.7"/>`;
  return s;
}

// ---------- Taxen (från Hundpromenaden) ----------
// Ritas i millimeter, ungefär 50 bred och 26 hög, med tassarna på y = 36.

function tax() {
  const k = K();
  const pals = c("#a05a24");
  const mork = c("#6b3410");
  const sw = 0.9;
  let s = `<path d="M21.5 25 q-6 -1 -7 -9" fill="none" stroke="${k}" stroke-width="3.4" stroke-linecap="round"/><path d="M21.5 25 q-6 -1 -7 -9" fill="none" stroke="${pals}" stroke-width="1.6" stroke-linecap="round"/>`;
  const ben = (x, farg) => `<rect x="${x}" y="28" width="4" height="8" rx="1.9" fill="${farg}" stroke="${k}" stroke-width="${sw}"/>`;
  s += ben(24.5, mork) + ben(44.5, mork);
  s += `<rect x="19" y="20.5" width="33" height="11" rx="5.5" fill="${pals}" stroke="${k}" stroke-width="${sw}"/>`;
  s += ben(21, pals) + ben(41, pals);
  s += `<path d="M48.2 20.2 l4.6 8.2" stroke="${K("#d23b4b")}" stroke-width="${LINJE ? 0.6 : 2.2}" stroke-linecap="round"/>`;
  s += `<path d="M47 17 a7 7 0 0 1 12.5 -3.5 l6.8 2.6 a3.1 3.1 0 0 1 -0.6 6 l-7 1.4 a7 7 0 0 1 -11.7 -6.5 z" fill="${pals}" stroke="${k}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<circle cx="66.2" cy="17.8" r="1.5" fill="#1a1a1a"/>`;
  s += `<path d="M58.5 22.6 q3 0.6 6.2 -0.8" fill="none" stroke="${k}" stroke-width="0.6" stroke-linecap="round"/>`;
  s += `<path d="M61 22.7 q0.3 3.2 1.7 3 q1.4 -0.2 1 -3.5 z" fill="${c("#ff8f8f")}" stroke="${k}" stroke-width="0.5" stroke-linejoin="round"/>`;
  s += `<circle cx="56.6" cy="15.6" r="1.25" fill="#1a1a1a"/><circle cx="57" cy="15.2" r="0.4" fill="#ffffff"/>`;
  s += `<path d="M49 12.5 q4.5 -1.5 5.5 3 q0.8 6 -2.2 9.8 q-3.6 0.6 -4.8 -4.3 q-1 -5.5 1.5 -8.5 z" fill="${mork}" stroke="${k}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  return s;
}

// ---------- Pappa som sover (från Låt pappa vila) ----------
// Ritas i millimeter med huvudets mitt i (26, 27).

function pappa() {
  const k = K("#4a2618");
  const hud = c("#f0c39a");
  const har = c("#6b4a2b");
  const sw = 0.8;
  let s = `<circle cx="16" cy="28.4" r="1.8" fill="${hud}" stroke="${k}" stroke-width="${sw}"/><circle cx="36" cy="28.4" r="1.8" fill="${hud}" stroke="${k}" stroke-width="${sw}"/>`;
  s += `<circle cx="26" cy="27" r="10" fill="${hud}" stroke="${k}" stroke-width="${sw}"/>`;
  s += `<path d="M34.9 30.6 A9.6 9.6 0 0 1 17.1 30.6 Q26 28.4 34.9 30.6 Z" fill="${har}" stroke="${k}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<path d="M16.2 25.4 A10 10 0 0 1 35.8 25.4 L34 22.6 Q26 18.2 18 22.6 Z" fill="${har}" stroke="${k}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<path d="M19.8 26 q2.2 1.8 4.4 0 M27.8 26 q2.2 1.8 4.4 0" fill="none" stroke="${k}" stroke-width="0.9" stroke-linecap="round"/>`;
  s += `<path d="M19.6 23.6 q2.2 -1 4.4 0 M28 23.6 q2.2 -1 4.4 0" fill="none" stroke="${K("#6b4a2b")}" stroke-width="1" stroke-linecap="round"/>`;
  s += `<path d="M25 28 q1 1.5 2.2 0.2" fill="none" stroke="${k}" stroke-width="0.7" stroke-linecap="round"/>`;
  s += `<ellipse cx="26" cy="33" rx="1.7" ry="1.9" fill="${LINJE ? "#ffffff" : "#5a2a2a"}" stroke="${k}" stroke-width="0.6"/>`;
  return s;
}

// ---------- QR-kod ----------

function qr(text, x, y, sida) {
  const kod = qrcode(0, "M");
  kod.addData(text);
  kod.make();
  const antal = kod.getModuleCount();
  const m = sida / antal;
  let d = "";
  for (let rad = 0; rad < antal; rad++) {
    for (let kol = 0; kol < antal; kol++) {
      if (!kod.isDark(rad, kol)) continue;
      let slut = kol;
      while (slut + 1 < antal && kod.isDark(rad, slut + 1)) slut++;
      d += `M${n(x + kol * m)} ${n(y + rad * m)}h${n((slut - kol + 1) * m)}v${n(m)}h${n(-(slut - kol + 1) * m)}z`;
      kol = slut;
    }
  }
  return `<path d="${d}" fill="#000000" shape-rendering="crispEdges"/>`;
}

// =====================================================================
//  MÄRKENA
//  b och h är märkets bredd och höjd i millimeter.
// =====================================================================

const MARKEN = [
  {
    id: "logga", b: 76, h: 40, namn: "Loggan",
    rita() {
      let s = ruta(76, 40, "url(#marin)");
      // Loggan från index.html, i sin egen skala (600 × 260)
      s += '<g transform="translate(4.1 4.6) scale(0.113)">';
      s += `<path d="M 60 168 Q 300 -95 540 168" fill="none" stroke="${LINJE ? "#222222" : "url(#guld)"}" stroke-width="${LINJE ? 3 : 5}" stroke-linecap="round"/>`;
      s += glitter(540, 168, 18) + glitter(120, 103, 11) + glitter(470, 83, 11);
      s += `<g transform="translate(236 30)">${korv()}</g>`;
      s += txt("BAJSKORV", 300, 204, 92, { bredd: 430, farg: "url(#guld)", kant: BRUN, kantBredd: 11 });
      s += `<path d="M 128 237 h 72 M 400 237 h 72" stroke="${K(GULD)}" stroke-width="3" stroke-linecap="round"/>`;
      s += txt("STUDIOS", 300, 247, 28, { bredd: 170, farg: "#ffffff", liten: true });
      return s + "</g>";
    },
  },
  {
    id: "korv-glad", b: 50, h: 39, namn: "Bajskorven vinkar",
    rita() {
      const p = korvPlats(25, 5.6, 34);
      return `<g transform="${p.t}">${kontur(korvSiluett({ armar: true }), 3.2, p.s)}${korv({ armar: true })}</g>`;
    },
  },
  {
    id: "korv-cool", b: 48, h: 48, namn: "Coolaste korven i stan",
    rita() {
      let s = rund(48, KORT.stjarnor, { ram: "#e0a800" });
      s += korvVid(24, 15, 24, { humor: "cool" });
      s += bage("COOLASTE KORVEN", 24, 24, 15.4, 4.3, { mellan: 0.02 });
      s += bage("I STAN", 24, 24, 19.2, 4.3, { nere: true, mellan: 0.04 });
      s += glitter(8.6, 30, 2.2, "#ffffff") + glitter(39.4, 30, 2.2, "#ffffff");
      return s;
    },
  },
  {
    id: "korv-prutt", b: 60, h: 52, namn: "Bajskorven på fismolnet",
    rita() {
      const cirklar = [[14, 38, 6.5], [23, 40, 8.5], [37, 40, 8.5], [46, 38, 6.5], [30, 36.5, 8], [6.6, 31.5, 2.6]];
      const p = korvPlats(30, 5, 30);
      const siluett = `<g transform="${p.t}">${korvSiluett()}</g>` + cirklar.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
      let s = kontur(siluett, 3.2);
      s += `<g transform="${p.t}">${korv({ humor: "skratt" })}</g>`;
      s += moln(cirklar.slice(0, 5), KORT.fis, "#5b4590") + moln(cirklar.slice(5), KORT.fis, "#5b4590", 0.7);
      s += `<path d="M17 41 q3 2.5 6 0 M31 43.5 q3 2.5 6 0" fill="none" stroke="${K("#5b4590")}" stroke-width="0.8" stroke-linecap="round" opacity="0.6"/>`;
      return s;
    },
  },
  {
    id: "guldbajs", b: 52, h: 52, namn: "Guldbajsen från Bajsbyn",
    rita() {
      let s = rund(52, "url(#marin)");
      s += korvVid(26, 16.5, 24, { guld: true });
      s += bage("GULDBAJS!", 26, 26, 16.6, 5.4, { farg: "url(#guld)", kant: BRUN, kantBredd: 1, mellan: 0.03 });
      s += bage("HITTAD I BAJSBYN", 26, 26, 21, 3.2, { nere: true, farg: "#ffffff", liten: true, mellan: 0.04 });
      s += glitter(9.5, 24, 2.6) + glitter(42.5, 24, 2.6) + glitter(13, 34, 1.5) + glitter(39, 34, 1.5);
      return s;
    },
  },
  {
    id: "goran", b: 56, h: 56, namn: "Katten Göran",
    rita() {
      let s = rund(56, KORT.pappa, { ram: "#5aa893" });
      s += `<g transform="translate(11.5 11.5) scale(0.165)">${goran("vaken")}</g>`;
      s += bage("PURRFEKT!", 28, 28, 19.4, 5, { mellan: 0.04 });
      s += bage("KATTEN GÖRAN", 28, 28, 23.2, 3.4, { nere: true, mellan: 0.05 });
      return s;
    },
  },
  {
    id: "goran-sover", b: 70, h: 44, namn: "Göran vilar ögonen",
    rita() {
      let s = ruta(70, 44, "#fff6e5", { ram: "#e2b877" });
      s += `<g transform="translate(4.5 6) scale(0.165)">${goran("sover")}</g>`;
      s += txt("Z", 30.5, 13.5, 5, { farg: "#5a6b8c" }) + txt("z", 34.3, 10.8, 4, { farg: "#5a6b8c" }) + txt("z", 37, 8.6, 3, { farg: "#5a6b8c" });
      const rader = ["Jag vilade", "bara ögonen.", "Det heter", "att tänka."];
      rader.forEach((rad, i) => (s += txt(rad, 52, 16.2 + i * 5.3, 4.5, { max: 26, farg: "#2b1d0e" })));
      s += txt("– Katten Göran", 52, 37.8, 2.7, { farg: "#8a5a30", liten: true });
      return s;
    },
  },
  {
    id: "parkourkatten", b: 54, h: 54, namn: "Parkourkatten",
    rita() {
      let s = rund(54, KORT.bajsbyn, { ram: "#5a9fd6" });
      s += bara('<path d="M8 21 h7 M6.5 25 h9 M9 29 h6" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round"/>');
      s += `<g transform="translate(28.6 35) rotate(-14) scale(17.5)">${katt()}</g>`;
      s += bage("PARKOURKATTEN", 27, 27, 22.2, 3.8, { nere: true, mellan: 0.04 });
      s += glitter(40.5, 11.5, 2.2, "#ffffff") + glitter(15.5, 13, 1.5, "#ffffff");
      return s;
    },
  },
  {
    id: "taxen", b: 68, h: 42, namn: "Taxen från Hundpromenaden",
    rita() {
      let s = ruta(68, 42, KORT.hund, { ram: "#7fae2d" });
      s += txt("BAJSET PLOCKAR INTE", 34, 10.6, 4.3, { max: 56 }) + txt("UPP SIG SJÄLVT!", 34, 15.8, 4.3, { max: 56 });
      s += `<path d="M7 36.6 h54" stroke="${K("#7fae2d")}" stroke-width="0.8" stroke-linecap="round"/>`;
      s += `<g transform="translate(9.5 8.5) scale(0.78)">${tax()}</g>`;
      s += korvVid(12, 29.6, 8.4, {});
      return s;
    },
  },
  {
    id: "pappa", b: 50, h: 50, namn: "Sssch! Pappa vilar",
    rita() {
      let s = rund(50, KORT.pappa, { ram: "#5aa893" });
      s += `<g transform="translate(-1 -1.5)">${pappa()}</g>`;
      s += txt("Z", 37.6, 21.5, 5.2, { farg: "#3d5f94" }) + txt("z", 40.6, 17.6, 4, { farg: "#3d5f94" }) + txt("z", 42.4, 14.6, 3, { farg: "#3d5f94" });
      s += bage("SSSCH!", 25, 25, 16.6, 5.2, { mellan: 0.05 });
      s += bage("PAPPA VILAR", 25, 25, 20.2, 4, { nere: true, mellan: 0.05 });
      return s;
    },
  },
  {
    id: "testare", b: 56, h: 56, namn: "Officiell bajskorvstestare",
    rita() {
      let s = rund(56, "url(#marin)");
      s += `<circle cx="28" cy="28" r="15.6" fill="${c("#fff6c2")}" stroke="${K(GULD)}" stroke-width="${LINJE ? 0.4 : 1}"/>`;
      s += korvVid(28, 17.2, 23, { humor: "skratt" });
      s += bage("OFFICIELL", 28, 28, 18.6, 5, { farg: "url(#guld)", mellan: 0.08 });
      s += bage("BAJSKORVSTESTARE", 28, 28, 22.3, 4.4, { nere: true, farg: "url(#guld)", mellan: 0.03 });
      s += glitter(7.6, 24.5, 2) + glitter(48.4, 24.5, 2);
      return s;
    },
  },
  {
    id: "tryck-lagom", b: 60, h: 55, namn: "Varning: tryck lagom!",
    rita() {
      const tri = '<path d="M30 12 L50.5 45.5 L9.5 45.5 Z"/>';
      const lager = (farg, bredd, fyll) => `<g fill="${fyll || farg}" stroke="${farg}" stroke-width="${bredd}" stroke-linejoin="round">${tri}</g>`;
      let s = lager(SNITT, 18) + lager("#ffffff", 17.5);
      s += LINJE ? lager("#222222", 11.6) + lager("#ffffff", 10.8) + lager("#222222", 6.6) + lager("#ffffff", 5.8) : lager(BRUN, 11.6) + lager(GULD, 7.4);
      s += moln([[20.5, 33.5, 2.6], [17, 35.3, 2.2], [23.6, 35.6, 2]], "#ffffff", BRUN, 0.6);
      s += moln([[40, 33.5, 2.6], [43.4, 35.3, 2.2], [37, 35.6, 2]], "#ffffff", BRUN, 0.6);
      s += korvVid(30, 15.5, 19.5, { humor: "oj" });
      s += txt("TRYCK LAGOM!", 30, 44.6, 5.2, { max: 34 });
      return s;
    },
  },
  {
    id: "inte-jag", b: 64, h: 40, namn: "Det var inte jag",
    rita() {
      let s = ruta(64, 40, KORT.fis, { ram: "#9a82cf" });
      s += `<path d="M12 6.5 h31 a6 6 0 0 1 6 6 v9.5 a6 6 0 0 1 -6 6 h-2 l5.5 5 l-11.5 -5 h-23 a6 6 0 0 1 -6 -6 v-9.5 a6 6 0 0 1 6 -6 z" fill="#ffffff" stroke="${K()}" stroke-width="0.9" stroke-linejoin="round"/>`;
      s += txt("Det var inte jag.", 27.5, 15.4, 4.5, { max: 37 }) + txt("Det var hunden.", 27.5, 22.4, 4.5, { max: 37 });
      s += korvVid(52.5, 19.5, 15, { humor: "blink" });
      return s;
    },
  },
  {
    id: "jag-gillar", b: 62, h: 38, namn: "Jag gillar Bajskorv",
    rita() {
      let s = ruta(62, 38, "#fff6c2", { ram: GULD, ramBredd: 1 });
      s += txt("JAG", 22, 16.2, 9.5, { farg: MARIN });
      s += hjarta(38.5, 12.2, 5, "#ff5a6e", BRUN);
      s += txt("BAJSKORV", 31, 30.4, 10.6, { max: 50, farg: "url(#guld)", kant: BRUN, kantBredd: 1.5 });
      return s;
    },
  },
  {
    id: "spela-har", b: 50, h: 71, namn: "Spela här (QR-kod)",
    rita() {
      let s = ruta(50, 71, "#ffffff", { ram: MARIN, ramBredd: 1 });
      s += txt("SPELA VÅRA SPEL!", 25, 10.6, 4.6, { max: 40, farg: MARIN, liten: true });
      s += qr(ADRESS, 10, 15.8, 30);
      s += txt("svanburger.github.io/TestGame", 25, 52.6, 2.75, { max: 41, farg: MARIN, liten: true });
      s += korvVid(11.5, 55.6, 11.5, { humor: "glad" });
      s += txt("BAJSKORV", 31.8, 61.4, 5.6, { farg: BRUN, liten: true });
      s += txt("STUDIOS", 31.8, 65.4, 2.8, { bredd: 17, farg: MARIN, liten: true });
      return s;
    },
  },
];

// =====================================================================
//  SMÅ RUNDA MÄRKEN (40 mm) – "bra jobbat"-märken
// =====================================================================

function litetRunt(id, namn, farg, text, figur, o = {}) {
  return {
    id, namn, b: 40, h: 40,
    rita() {
      let s = rund(40, farg, { ram: o.ram });
      s += figur();
      s += bage(text, 20, 20, 12.2, 4.1, { mellan: 0.05, farg: o.text || BRUN, kant: o.textKant, kantBredd: 0.8 });
      s += bage("BAJSKORV STUDIOS", 20, 20, 16.1, 2.1, { nere: true, mellan: 0.08, farg: o.text || BRUN, liten: true });
      return s;
    },
  };
}

const RUNDA = [
  litetRunt("rund-bajsbra", "Bajsbra!", KORT.stjarnor, "BAJSBRA!", () => korvVid(20, 12.6, 19, { humor: "skratt" })),
  litetRunt("rund-snyggt", "Snyggt!", KORT.parkour, "SNYGGT!", () => korvVid(20, 12.6, 19, { humor: "cool" })),
  litetRunt("rund-gillar", "Älskar det!", KORT.bord, "ÄLSKAR DET!", () => korvVid(20, 12.6, 19, { humor: "kar" })),
  litetRunt("rund-busigt", "Busigt!", KORT.hund, "BUSIGT!", () => korvVid(20, 12.6, 19, { humor: "blink" })),
  litetRunt("rund-ojoj", "Oj oj oj!", KORT.fis, "OJ OJ OJ!", () => korvVid(20, 12.6, 19, { humor: "oj" })),
  litetRunt("rund-guldbajs", "Guldbajs!", "url(#marin)", "GULDBAJS!", () => korvVid(20, 12.6, 19, { guld: true }) + glitter(6.2, 21, 1.6) + glitter(33.8, 21, 1.6), { text: "#ffe38a" }),
  litetRunt("rund-purrfekt", "Purrfekt!", KORT.pappa, "PURRFEKT!", () => `<g transform="translate(9.2 9.6) scale(0.108)">${goran("stolt")}</g>`),
  litetRunt("rund-kattenkelt", "Kattenkelt!", KORT.aventyr, "KATTENKELT!", () => `<g transform="translate(9.2 9.6) scale(0.108)">${goran("vaken")}</g>`),
  litetRunt("rund-volt", "Vilken volt!", KORT.bajsbyn, "VILKEN VOLT!", () => `<g transform="translate(21.2 27.6) rotate(-14) scale(11.5)">${katt()}</g>`),
  litetRunt("rund-vov", "Vov!", KORT.hund, "VOV!", () => `<g transform="translate(-0.8 8.6) scale(0.5)">${tax()}</g>`),
  litetRunt("rund-sssch", "Sssch!", KORT.pappa, "SSSCH!", () => `<g transform="translate(1.3 2.2) scale(0.72)">${pappa()}</g>` + txt("Z", 29.6, 18.2, 3.4, { farg: "#3d5f94" }) + txt("z", 32, 15.8, 2.6, { farg: "#3d5f94" })),
  litetRunt("rund-sov-gott", "Sov gott!", KORT.fis, "SOV GOTT!", () => korvVid(20, 12.6, 19, { humor: "sover" }) + txt("Z", 32.2, 18, 3.2, { farg: "#5b4590" }) + txt("z", 34.2, 15.6, 2.4, { farg: "#5b4590" })),
];

// =====================================================================
//  QR-MÄRKEN – ett till alla spelen och ett till varje spel
//  Mapparna och namnen är samma som på korten i index.html.
// =====================================================================

// QR-kod i en vit ruta med sidan "sida". Runt koden lämnas fyra rutor tomt,
// för det behöver telefonen för att kunna läsa koden.
function qrRuta(text, x, y, sida) {
  const kod = qrcode(0, "M");
  kod.addData(text);
  kod.make();
  const m = sida / (kod.getModuleCount() + 8);
  return `<rect x="${x}" y="${y}" width="${sida}" height="${sida}" rx="1.5" fill="#ffffff"${LINJE ? ' stroke="#222222" stroke-width="0.3"' : ""}/>` + qr(text, x + 4 * m, y + 4 * m, kod.getModuleCount() * m);
}

function stjarna(x, y, r) {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const v = (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.46 : r;
    d += `${i ? "L" : "M"}${n(x + rr * Math.sin(v))} ${n(y - rr * Math.cos(v))}`;
  }
  return `<path d="${d}Z" fill="${c("#fff6c2")}" stroke="${K()}" stroke-width="0.7" stroke-linejoin="round"/>`;
}

// Små ikoner, ritade runt punkten (10.1, 9.9) och ungefär 11 mm stora
const IKONER = {
  korv: () => korvVid(10.1, 5.5, 10.6, {}),
  stjarnor: () => stjarna(10.1, 10.3, 5.6),
  parkour: () => `<g transform="translate(10.3 13.6) scale(5.6)">${katt()}</g>`,
  pappa: () => `<g transform="translate(-1.6 -2.25) scale(0.45)">${pappa()}</g>`,
  hund: () => `<g transform="translate(1.7 5.1) scale(0.2)">${tax()}</g>`,
  fis: () =>
    moln([[8, 11.2, 2.4], [11.2, 9.8, 3], [14.2, 11.4, 2.2], [11, 12.2, 2.4]], "#ffffff", "#5b4590", 0.6) +
    moln([[6.4, 6.8, 1]], "#ffffff", "#5b4590", 0.5) +
    `<path d="M9.6 11.8 q1.5 1.3 3 0" fill="none" stroke="${K("#5b4590")}" stroke-width="0.5" stroke-linecap="round"/>`,
  bord: () =>
    `<circle cx="10.4" cy="9.9" r="3.5" fill="#ffffff" stroke="${K()}" stroke-width="0.6"/><circle cx="10.4" cy="9.9" r="2.2" fill="none" stroke="${K("#c9a68a")}" stroke-width="0.4"/>` +
    `<path d="M5 5.8 v2.8 q0 1.1 0.9 1.1 q0.9 0 0.9 -1.1 v-2.8 M5.9 5.8 v8.4" fill="none" stroke="${K()}" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M15.9 14.2 v-8.4 q-1.4 0.9 -1.4 2.9 q0 1.5 1.4 1.7" fill="${c("#ffffff")}" stroke="${K()}" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  matte: () => `<g transform="translate(3.9 3.4) scale(0.062)">${goran("vaken")}</g>`,
  godis: () =>
    `<path d="M9.6 6.6 q0 -1.6 1.6 -2" fill="none" stroke="${K("#3f7a1f")}" stroke-width="1.1" stroke-linecap="round"/>` +
    `<ellipse cx="10.1" cy="10.6" rx="5.3" ry="4.3" fill="${c("#f07818")}" stroke="${K()}" stroke-width="0.6"/><ellipse cx="10.1" cy="10.6" rx="2.5" ry="4.3" fill="none" stroke="${K("#b9500a")}" stroke-width="0.35"/>` +
    `<path d="M7 9.6 l1.2 -1.6 l1.2 1.6 z M10.8 9.6 l1.2 -1.6 l1.2 1.6 z M7 11.4 q3.1 2.6 6.2 0 l-1 0.2 l-0.7 0.9 l-0.8 -0.7 l-0.8 0.8 l-0.8 -0.9 l-0.9 0.5 z" fill="${LINJE ? "#222222" : "#4a2a12"}"/>`,
  aventyr: () =>
    `<rect x="6" y="9.4" width="8.2" height="5.8" fill="${c("#fff6e5")}" stroke="${K()}" stroke-width="0.6" stroke-linejoin="round"/>` +
    `<path d="M4.6 9.8 L10.1 4.6 L15.6 9.8 Z" fill="${c("#d23b4b")}" stroke="${K()}" stroke-width="0.6" stroke-linejoin="round"/>` +
    `<rect x="7.2" y="11.4" width="2" height="3.8" fill="${c("#8a5a30")}" stroke="${K()}" stroke-width="0.4"/><rect x="10.6" y="11.2" width="2.4" height="2" fill="${c("#a8d8ff")}" stroke="${K()}" stroke-width="0.4"/>`,
  bajsbyn: () => korvVid(10.1, 5.5, 10.6, { guld: true }),
};

function qrMarke(id, namn, rader, farg, ram, adress, ikon, o = {}) {
  return {
    id, namn, adress, b: 46, h: 58,
    rita() {
      let s = ruta(46, 58, farg, { ram });
      s += ikon();
      const y0 = rader.length === 1 ? 11.3 : 8.9;
      // Alla rader får samma storlek: den största som får plats på bredden
      const storlek = Math.min(3.8, ...rader.map((rad) => (3.8 * 23.4) / typsnitt.getAdvanceWidth(rad, 3.8)));
      rader.forEach((rad, i) => (s += txt(rad, 17.6, y0 + i * 4.5, storlek, { ankare: "v", farg: o.text || BRUN, liten: true })));
      s += qrRuta(adress, 6.3, 17.6, 33.4);
      s += txt("BAJSKORV STUDIOS", 23, 54.2, 2.4, { bredd: 27, farg: o.text || BRUN, liten: true });
      return s;
    },
  };
}

const spel = (mapp, rader, ram) => qrMarke(`qr-${mapp}`, rader.join(" ").replace("- ", ""), rader, KORT[mapp], ram, `${ADRESS}${mapp}/`, IKONER[mapp]);

const QRMARKEN = [
  qrMarke("qr-spela", "Spela våra spel!", ["Spela våra", "spel!"], "url(#marin)", "", ADRESS, IKONER.korv, { text: "#ffffff" }),
  spel("stjarnor", ["Fånga", "stjärnorna"], "#e0a800"),
  spel("parkour", ["Parkourkatten"], "#e07a2f"),
  spel("pappa", ["Låt pappa", "vila"], "#5aa893"),
  spel("hund", ["Hund-", "promenaden"], "#7fae2d"),
  spel("fis", ["Lagom tryck"], "#9a82cf"),
  spel("bord", ["Bords-", "placeringen"], "#d99a80"),
  spel("matte", ["Katten Görans", "matteresa"], "#c98b56"),
  spel("godis", ["Bus eller", "godis"], "#d98016"),
  spel("aventyr", ["Ensamma hemma", "på lördag"], "#d9a56a"),
  spel("bajsbyn", ["Bajsbyn"], "#5a9fd6"),
];

// Gör ett märke till en hel SVG-bild. linje = true ger en svartvit bild att färglägga.
function svg(marke, linje = false, fristaende = true) {
  LINJE = linje;
  const inre = marke.rita();
  LINJE = false;
  const huvud = fristaende
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="${marke.b}mm" height="${marke.h}mm" viewBox="0 0 ${marke.b} ${marke.h}">\n<title>${marke.namn} – Bajskorv Studios</title>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${marke.b} ${marke.h}">`;
  return `${huvud}\n${linje ? "" : DEFS}\n${inre}\n</svg>\n`;
}

module.exports = { MARKEN, RUNDA, QRMARKEN, ADRESS, svg, txt };
