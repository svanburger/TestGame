// =====================================================================
//  FLYTTLASSET – provversion
//
//  Stapla saker på biltaket, kör lagom och kom fram med så mycket som
//  möjligt. Varje sak som kommer fram ger mynt, så ju mer man vågar
//  lasta desto mer kan man vinna. Sedan står bilen på rastplatsen, och
//  där kan någon annan lasta på mer och ta den vidare.
//
//  Allt sparas än så länge bara på den här telefonen.
//
//  Hur bilen känns ändrar man i FYSIK högst upp i fysik.js.
//  (Döp aldrig en egen variabel till bara t, den är till för språken.)
// =====================================================================

const INSTALLNINGAR = {
  saker: 10,            // Så många saker får man lasta från början
  sakerPaAnnans: 5,     // Så många får man lägga till när man tar över en bil
  maxBilar: 11,         // Så många bilar får plats på rastplatsen
  elaktVarde: 3,        // Mynt för en knepig sak (en vanlig ger 1)
  maxSkrap: 4,          // Så många tappade saker ligger kvar på varje väg
  farger: ["#e4572e", "#2e86ab", "#f2b134", "#5b8e4a", "#9b5de5", "#ef6f9a"],
  // Våra egna bilar, så att rastplatsen aldrig är tom
  startbilar: [
    { namn: t("Flyttgubben", "Mover Morris"), resor: 1, farg: 1, lass: [["soffa", -0.765, 1.541, 0], ["tv", -1.041, 2.195, -0.221], ["lada", 0.849, 1.702, -1.345]] },
    { namn: t("Tant Tung", "Aunt Anvil"), resor: 3, farg: 2, lass: [["piano", -1.017, 1.716, 0], ["kyl", 0.661, 1.994, 0], ["badkar", -0.83, 2.756, 0], ["lada", -0.627, 3.327, 0.462], ["vaxt", 0.709, 3.563, 0]] },
    { namn: t("Kusin Kaos", "Cousin Chaos"), resor: 6, farg: 4, lass: [["badkar", -0.907, 1.44, 0], ["tvatt", 0.714, 1.643, 0.239], ["ko", -0.702, 2.302, 0.344], ["tv", -0.759, 3.325, 0.56]] },
  ],
};

const { BIL, SAKER, SNALLA, ELAKA, byggVag, Varld, slump } = Fysik;
const DT = 1 / 60;
const duk = document.getElementById("spel");
const c = duk.getContext("2d");
const $ = (id) => document.getElementById(id);
const TYPSNITT = 'ui-rounded, "SF Pro Rounded", system-ui, -apple-system, sans-serif';

let W = 0, H = 0, topp = 0, botten = 0;
function storlek() {
  const d = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth;
  H = window.innerHeight;
  duk.width = W * d;
  duk.height = H * d;
  duk.style.width = W + "px";
  duk.style.height = H + "px";
  c.setTransform(d, 0, 0, d, 0, 0);
  const stil = getComputedStyle(document.documentElement);
  topp = parseFloat(stil.getPropertyValue("--sakert-topp")) || 0;
  botten = parseFloat(stil.getPropertyValue("--sakert-botten")) || 0;
}
window.addEventListener("resize", storlek);
storlek();

// ---------------------------------------------------------------------
//  Det som sparas
// ---------------------------------------------------------------------
function las(namn, standard) {
  try { return JSON.parse(localStorage.getItem("flytt-" + namn)) || standard; } catch (e) { return standard; }
}
function skriv(namn, varde) {
  try { localStorage.setItem("flytt-" + namn, JSON.stringify(varde)); } catch (e) { /* Privat läge: det gäller tills sidan stängs */ }
}
let bilar = las("bilar", []);
let skrap = las("skrap", {});
let mittNamn = las("namn", t("Du", "You"));
let ljudPa = las("ljud", "pa") === "pa";

function fyllRastplatsen() {
  for (const s of INSTALLNINGAR.startbilar) {
    if (bilar.length >= 3) break;
    if (!bilar.some((b) => b.namn === s.namn)) bilar.push({ id: nyttId(), namn: s.namn, resor: s.resor, farg: s.farg, lass: s.lass.map((r) => r.slice()) });
  }
}
function nyttId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function sparaBilar() { skriv("bilar", bilar); }
fyllRastplatsen();

// ---------------------------------------------------------------------
//  Ljuden görs i koden, så det finns inga ljudfiler
// ---------------------------------------------------------------------
const ljud = {
  ctx: null,
  start() {
    if (this.ctx) { if (this.ctx.state !== "running") this.ctx.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    // Utan det här är spelet tyst på iPhone när ringreglaget står på ljudlöst
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* Äldre telefon */ }
    const a = this.ctx = new A();
    this.ut = a.createGain();
    this.ut.gain.value = ljudPa ? 1 : 0;
    const tak = a.createDynamicsCompressor();
    this.ut.connect(tak).connect(a.destination);
    if (a.state !== "running") a.resume();
    const n = a.createBuffer(1, a.sampleRate, a.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.brus = n;
    this.motor = a.createOscillator();
    this.motor.type = "sawtooth";
    this.motorFilter = a.createBiquadFilter();
    this.motorFilter.frequency.value = 300;
    this.motorVol = a.createGain();
    this.motorVol.gain.value = 0;
    this.motor.connect(this.motorFilter).connect(this.motorVol).connect(this.ut);
    this.motor.start();
  },
  satt(pa) {
    ljudPa = pa;
    skriv("ljud", pa ? "pa" : "av");
    if (this.ctx) this.ut.gain.value = pa ? 1 : 0;
  },
  brum(gas, fart) {
    if (!this.ctx) return;
    const nu = this.ctx.currentTime;
    this.motor.frequency.setTargetAtTime(75 + Math.abs(fart) * 11 + gas * 35, nu, 0.08);
    this.motorFilter.frequency.setTargetAtTime(700 + gas * 1100, nu, 0.1);
    this.motorVol.gain.setTargetAtTime(0.07 + gas * 0.1, nu, 0.1);
  },
  tystMotor() { if (this.ctx) this.motorVol.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1); },
  ton(f0, f1, tid, vol, typ, vanta) {
    if (!this.ctx) return;
    const a = this.ctx, nu = a.currentTime + (vanta || 0), o = a.createOscillator(), g = a.createGain();
    o.type = typ || "sine";
    o.frequency.setValueAtTime(f0, nu);
    o.frequency.exponentialRampToValueAtTime(f1, nu + tid);
    g.gain.setValueAtTime(vol, nu);
    g.gain.exponentialRampToValueAtTime(0.001, nu + tid);
    o.connect(g).connect(this.ut);
    o.start(nu);
    o.stop(nu + tid);
  },
  skrall(frekvens, tid, vol) {
    if (!this.ctx) return;
    const a = this.ctx, nu = a.currentTime, b = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    b.buffer = this.brus;
    f.type = "bandpass";
    f.frequency.value = frekvens;
    g.gain.setValueAtTime(vol, nu);
    g.gain.exponentialRampToValueAtTime(0.001, nu + tid);
    b.connect(f).connect(g).connect(this.ut);
    b.start(nu, Math.random() * 0.5, tid);
  },
  duns(kraft) { const v = Math.min(0.5, kraft / 40); this.ton(260, 90, 0.16, v, "triangle"); this.skrall(900, 0.08, v); },
  knak() { const f = 320 + Math.random() * 260; this.ton(f, f * 1.5, 0.12, 0.11, "sawtooth"); },
  kras() { this.skrall(2600, 0.4, 0.5); this.skrall(800, 0.25, 0.5); this.ton(320, 80, 0.25, 0.5, "triangle"); },
  pling(n) { const f = 520 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][n % 11] / 12); this.ton(f, f, 0.35, 0.22, "triangle"); },
  fanfar() { [0, 4, 7, 12].forEach((s, i) => { const f = 392 * Math.pow(2, s / 12); this.ton(f, f, 0.4, 0.2, "triangle", i * 0.11); }); },
  trist() { [0, -2, -4, -7].forEach((s, i) => { const f = 300 * Math.pow(2, s / 12); this.ton(f, f * 0.94, 0.4, 0.2, "triangle", i * 0.2); }); },
  skrik() { this.ton(1500 + Math.random() * 200, 1100, 0.3, 0.05, "sawtooth"); },
  tuta() { this.ton(350, 345, 0.22, 0.12, "square"); this.ton(440, 435, 0.22, 0.12, "square"); },
};

// ---------------------------------------------------------------------
//  RITA SAKER. Allt ritas i meter, med y uppåt och mitten i 0,0.
// ---------------------------------------------------------------------
const STRECK = "#2b3a4a";
function form(farg, f, utanStreck) {
  c.beginPath();
  f();
  c.fillStyle = farg;
  c.fill();
  if (!utanStreck) { c.strokeStyle = STRECK; c.lineWidth = 0.055; c.lineJoin = "round"; c.stroke(); }
}
const ruta = (x, y, b, h, r) => c.roundRect(x - b / 2, y - h / 2, b, h, r === undefined ? 0.08 : r);
const rund = (x, y, r, r2) => c.ellipse(x, y, r, r2 || r, 0, 0, Math.PI * 2);
const bit = (farg, x, y, b, h, r, utan) => form(farg, () => ruta(x, y, b, h, r), utan);
const prick = (farg, x, y, r, r2, utan) => form(farg, () => rund(x, y, r, r2), utan);

const RITA = {
  lada() {
    bit("#d9a066", 0, 0, 1, 0.8, 0.05);
    bit("#f0cf9a", 0, 0, 0.2, 0.8, 0, true);
    bit("#b57a42", 0.3, -0.22, 0.22, 0.16, 0.02, true);
  },
  tv() {
    bit("#5c4b51", 0, 0, 1.35, 0.85, 0.12);
    bit("#9fe3e0", -0.14, 0, 0.88, 0.62, 0.14);
    bit("#e8fbfa", -0.34, 0.14, 0.3, 0.1, 0.05, true);
    prick("#f2b134", 0.48, 0.18, 0.08);
    prick("#f2b134", 0.48, -0.1, 0.08);
  },
  kyl() {
    bit("#f4f7f8", 0, 0, 0.9, 1.85, 0.12);
    bit(STRECK, 0, 0.3, 0.9, 0.04, 0, true);
    bit("#9fb3bd", -0.3, 0.58, 0.07, 0.32, 0.03, true);
    bit("#9fb3bd", -0.3, 0.02, 0.07, 0.36, 0.03, true);
    bit("#e4572e", 0.15, 0.62, 0.18, 0.18, 0.03, true);
  },
  tvatt() {
    bit("#eef2f5", 0, 0, 0.95, 0.95, 0.08);
    prick("#7fb7d9", 0, -0.08, 0.28);
    prick("#b9dff2", -0.07, 0, 0.11, 0.08, true);
    bit("#9fb3bd", -0.2, 0.36, 0.36, 0.08, 0.04, true);
    prick("#e4572e", 0.3, 0.36, 0.05, 0.05, true);
  },
  soffa() {
    bit("#c8553d", 0, 0.1, 1.95, 0.45, 0.14);
    bit("#e07a5f", 0, -0.2, 2.3, 0.55, 0.12);
    bit("#e07a5f", -1, 0.1, 0.3, 0.46, 0.13);
    bit("#e07a5f", 1, 0.1, 0.3, 0.46, 0.13);
    bit("#b0442f", 0, -0.12, 0.04, 0.34, 0, true);
  },
  badkar() {
    form("#fdfdfd", () => { c.moveTo(-0.98, 0.38); c.lineTo(0.98, 0.38); c.quadraticCurveTo(0.95, -0.37, 0.6, -0.375); c.lineTo(-0.6, -0.375); c.quadraticCurveTo(-0.95, -0.37, -0.98, 0.38); });
    form("#bfe3f2", () => { c.moveTo(-0.76, 0.32); c.lineTo(0.76, 0.32); c.quadraticCurveTo(0.7, 0, 0.5, -0.02); c.lineTo(-0.5, -0.02); c.quadraticCurveTo(-0.7, 0, -0.76, 0.32); }, true);
    prick("#f7c948", 0.3, 0.2, 0.13, 0.09);
    prick("#f7c948", 0.42, 0.31, 0.08);
  },
  piano() {
    bit("#3b2f3f", 0, 0, 1.7, 1.3, 0.08);
    bit("#5a4860", 0, 0.34, 1.4, 0.36, 0.05, true);
    bit("#ffffff", 0, -0.08, 1.5, 0.2, 0.02);
    for (let i = -6; i <= 6; i++) if (i % 3) bit("#22222a", i * 0.11, -0.04, 0.05, 0.12, 0, true);
    bit("#2a212d", 0, -0.42, 1.2, 0.28, 0.03, true);
  },
  matta() {
    bit("#a63d57", 0, 0, 2.5, 0.4, 0.18);
    for (const x of [-0.8, -0.3, 0.3, 0.8]) bit("#f2b134", x, 0, 0.12, 0.38, 0, true);
    prick("#e9a3b2", 1.14, 0, 0.1, 0.17);
  },
  lampa() {
    bit("#8a6d4b", 0, -0.1, 0.12, 1.35, 0.03);
    bit("#8a6d4b", 0, -0.79, 0.7, 0.12, 0.05);
    form("#ffe08a", () => { c.moveTo(-0.3, 0.4); c.lineTo(0.3, 0.4); c.lineTo(0.18, 0.85); c.lineTo(-0.18, 0.85); c.closePath(); });
  },
  vaxt() {
    prick("#4f9d5b", -0.2, 0.22, 0.2, 0.32);
    prick("#4f9d5b", 0.2, 0.22, 0.2, 0.32);
    prick("#67b873", 0, 0.34, 0.2, 0.29);
    form("#d9774a", () => { c.moveTo(-0.3, -0.1); c.lineTo(0.3, -0.1); c.lineTo(0.22, -0.62); c.lineTo(-0.22, -0.62); c.closePath(); });
  },
  stol() {
    bit("#c58a4e", -0.33, 0.3, 0.13, 0.6, 0.04);
    bit("#c58a4e", -0.33, -0.36, 0.13, 0.48, 0.04);
    bit("#c58a4e", 0.33, -0.36, 0.13, 0.48, 0.04);
    bit("#e0a866", 0, -0.07, 0.8, 0.14, 0.05);
  },
  ko() {
    bit("#ffffff", -0.72, -0.4, 0.24, 0.45, 0.06);
    bit("#ffffff", 0.4, -0.4, 0.24, 0.45, 0.06);
    bit("#ffffff", -0.15, 0.08, 1.5, 0.65, 0.22);
    prick("#4a3f45", -0.45, 0.16, 0.2, 0.15, true);
    prick("#4a3f45", 0.12, 0.02, 0.16, 0.13, true);
    bit("#ffffff", 0.78, 0.34, 0.45, 0.5, 0.15);
    bit("#f5a9b8", 0.86, 0.2, 0.28, 0.2, 0.09);
    prick(STRECK, 0.72, 0.42, 0.045, 0.06, true);
    prick(STRECK, 0.9, 0.42, 0.045, 0.06, true);
  },
  boll() {
    prick("#ffffff", 0, 0, 0.45);
    for (let i = 0; i < 3; i++) form(["#e4572e", "#2e86ab", "#f2b134"][i], () => { c.moveTo(0, 0); c.arc(0, 0, 0.42, i * 2.094, i * 2.094 + 1.05); c.closePath(); }, true);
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

function ritaHjul(x, y, vinkel) {
  c.save();
  c.translate(x, y);
  c.rotate(vinkel);
  prick("#3a3f4a", 0, 0, BIL.hjul);
  prick("#dfe6ea", 0, 0, BIL.hjul * 0.5);
  bit(STRECK, 0, 0, BIL.hjul * 0.8, 0.05, 0, true);
  bit(STRECK, 0, 0, 0.05, BIL.hjul * 0.8, 0, true);
  c.restore();
}

// Bilen ser mer plågad ut ju mer den har på taket (oro 0–1)
function ritaKaross(farg, oro, tid) {
  const b = BIL;
  form(farg, () => {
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
  });
  // Rutor och förare
  form("#cdeefb", () => { c.moveTo(0.3, 0.5); c.lineTo(1.28, 0.5); c.lineTo(1.1, 0.9); c.lineTo(0.3, 0.9); c.closePath(); });
  bit("#cdeefb", -1.3, 0.7, 1.1, 0.38, 0.08);
  prick("#f3c9a5", 0.68, 0.66, 0.15, 0.15);
  form("#6b4a34", () => { c.arc(0.68, 0.69, 0.15, 0.1, Math.PI - 0.1); }, true);
  bit("#ffffff", -0.4, 0.12, 2.6, 0.13, 0.05, true);
  // Takräcket
  bit("#77838c", (b.vanster + b.takHoger) / 2 + 0.03, b.tak, b.takHoger - b.vanster - 0.06, 0.08, 0.04);
  bit("#77838c", b.vanster + 0.11, b.tak + 0.1, 0.12, 0.22, 0.04);
  bit("#77838c", b.takHoger - 0.06, b.tak + 0.1, 0.12, 0.22, 0.04);
  // Ögat tittar upp mot lasset, och munnen blir ledsen
  prick("#ffffff", 1.82, 0.2, 0.2, 0.2);
  prick(STRECK, 1.84 - oro * 0.05, 0.2 + oro * 0.1, 0.09, 0.09, true);
  c.strokeStyle = STRECK;
  c.lineWidth = 0.06;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(1.64, 0.42 + oro * 0.03);
  c.lineTo(1.98, 0.42 + oro * 0.09);
  c.moveTo(1.9, -0.07 - oro * 0.03);
  c.quadraticCurveTo(2.02, -0.14 + oro * 0.16, 2.15, -0.07 - oro * 0.03);
  c.stroke();
  // Svettdroppar
  if (oro > 0.55) {
    const u = (tid * 1.3) % 1;
    prick("#8fd3f0", 1.5 - u * 0.25, 0.62 + u * 0.35 - u * u * 0.5, 0.055, 0.08, true);
  }
}

// ---------------------------------------------------------------------
//  Landskapet
// ---------------------------------------------------------------------
const TEMAN = [
  { himmel: ["#8fd3f0", "#dff4f7"], sol: "#fff3b0", berg: ["#b4dcc9", "#8cc7a1"], gras: "#6fb36b", jord: "#8a6a4f", trad: "#4f9d5b" },
  { himmel: ["#f7b267", "#fde7c0"], sol: "#fff0c9", berg: ["#e9b384", "#d08c60"], gras: "#c6a24b", jord: "#8f5f3f", trad: "#b5793a" },
  { himmel: ["#7a86c9", "#f4c7d0"], sol: "#ffe3e0", berg: ["#a99bd1", "#7f7bb5"], gras: "#6a8f7d", jord: "#5d5068", trad: "#44706a" },
  { himmel: ["#bcd7e6", "#f5fafc"], sol: "#ffffff", berg: ["#d6e6ee", "#b5cfdd"], gras: "#eef5f8", jord: "#8093a3", trad: "#5e8a83" },
];

const kam = { x: 8, y: 0, s: 40 };
const skarmX = (x) => W * kam.fx + (x - kam.x) * kam.s;
const skarmY = (y) => H * kam.fy - (y - kam.y) * kam.s;
kam.fx = 0.5;
kam.fy = 0.72;

function ritaHimmel(tema) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, tema.himmel[0]);
  g.addColorStop(0.8, tema.himmel[1]);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = tema.sol;
  c.beginPath();
  c.arc(W * 0.78, H * 0.2, 36, 0, 7);
  c.fill();
  [[0.15, 90, 260, 0.5], [0.3, 60, 170, 0.6]].forEach(([p, hojd, langd, y], i) => {
    c.fillStyle = tema.berg[i];
    c.beginPath();
    c.moveTo(0, H);
    for (let x = 0; x <= W + 12; x += 12) {
      const u = (x + kam.x * kam.s * p) / langd;
      c.lineTo(x, H * y + kam.y * kam.s * p * 0.5 - (Math.sin(u) * 0.5 + Math.sin(u * 0.43 + 2) * 0.5) * hojd);
    }
    c.lineTo(W + 12, H);
    c.fill();
  });
}

function ritaVag(vag, tema) {
  const x0 = kam.x - (W * kam.fx) / kam.s - 1, x1 = kam.x + (W * (1 - kam.fx)) / kam.s + 1;
  // Träd och hus bakom vägen, alltid på samma ställen
  for (let i = Math.floor((x0 - 4) / 5); i <= (x1 + 4) / 5; i++) {
    const r = slump(i * 97 + vag.nr * 1013), v = r(), x = i * 5 + r() * 3, sk = 0.8 + r() * 0.7;
    if (v > 0.75 || x < 0 || x > vag.slut - 1) continue;
    c.save();
    c.translate(skarmX(x), skarmY(vag.hojd(x)));
    c.scale(kam.s * sk, -kam.s * sk);
    if (v < 0.5) {
      bit("#8a6d4b", 0, 0.6, 0.25, 1.4, 0.05, true);
      prick(tema.trad, 0, 2, 0.95, 1.15, true);
      prick(tema.trad, 0.5, 1.5, 0.6, 0.6, true);
    } else {
      bit(["#e9c9a8", "#e6a57e", "#b7cbd8"][Math.floor(r() * 3)], 0, 0.9, 2.6, 1.9, 0.05, true);
      form("#a4503c", () => { c.moveTo(-1.6, 1.8); c.lineTo(1.6, 1.8); c.lineTo(0, 3); c.closePath(); }, true);
      bit("#fff6d8", -0.6, 1.1, 0.55, 0.6, 0.05, true);
      bit("#7a5138", 0.6, 0.6, 0.55, 1.2, 0.05, true);
    }
    c.restore();
  }
  const linje = () => { for (let x = x0; x <= x1 + 0.2; x += 0.2) c.lineTo(skarmX(x), skarmY(vag.hojd(x))); };
  c.beginPath();
  linje();
  c.lineTo(skarmX(x1) + W, skarmY(vag.hojd(x1)));
  c.lineTo(skarmX(x1) + W, H + 10);
  c.lineTo(Math.min(-10, skarmX(x0)), H + 10);
  c.lineTo(Math.min(-10, skarmX(x0) - W), skarmY(vag.hojd(x0)));
  c.fillStyle = tema.jord;
  c.fill();
  c.lineJoin = "round";
  for (const [farg, tjock, ner] of [[tema.gras, 0.55, 0.3], ["#4b5361", 0.24, 0.12]]) {
    c.beginPath();
    c.save();
    c.translate(0, ner * kam.s);
    linje();
    c.restore();
    c.strokeStyle = farg;
    c.lineWidth = tjock * kam.s;
    c.stroke();
  }
  if (vag.mal < x1 + 8) {
    // Målet: en flagga vid rastplatsen
    c.save();
    c.translate(skarmX(vag.mal), skarmY(vag.hojd(vag.mal)));
    c.scale(kam.s, -kam.s);
    bit("#77838c", 0, 1.9, 0.12, 3.8, 0.04);
    for (let i = 0; i < 12; i++) bit((i + (i >> 2)) % 2 ? "#ffffff" : STRECK, 0.28 + (i % 4) * 0.4, 3.6 - (i >> 2) * 0.34 + Math.sin(klocka * 4 + i % 4) * 0.05, 0.41, 0.35, 0, true);
    c.restore();
  }
}

// ---------------------------------------------------------------------
//  SPELET
//
//  lage: "plats"  rastplatsen        "lasta"   stapla på taket
//        "kor"    köra               "framme"  räkna det som är kvar
//        "klar"   parkerad           "slut"    allt föll av
// ---------------------------------------------------------------------
let lage = "plats", lageTid = 0, klocka = 0, pausad = false;
let varld = null, vag = null, bil = null, nyBil = false;
let partiklar = [], skak = 0, langsamt = 0, knakTid = 0;
let ko = [], dragen = 0, harSlappt = false;
let plingat = 0, vunnet = 0, resultat = null;
let mynt = las("mynt", 0);
let rulla = 0, rullaMax = 0;

function byt(nytt) { lage = nytt; lageTid = 0; visaKnappar(); }
function visaKnappar() {
  $("paus").hidden = lage === "plats" || pausad;
  $("hem").hidden = lage !== "plats";
  $("namn").hidden = lage !== "plats";
  $("namn").textContent = "✏️ " + mittNamn;
}

function tillPlatsen() {
  varld = null;
  ljud.tystMotor();
  fyllRastplatsen();
  sparaBilar();
  byt("plats");
}

function borja(vald) {
  nyBil = !vald;
  bil = vald || { id: nyttId(), namn: mittNamn, resor: 0, farg: Math.floor(Math.random() * INSTALLNINGAR.farger.length), lass: [] };
  vag = byggVag(bil.resor + 1);
  varld = new Varld(vag, 8);
  varld.parkerad = true;
  varld.laddaLass(bil.lass);
  varld.last.forEach((s, i) => { s.rad = bil.lass[i]; });
  varld.laggSkrap(skrap[vag.nr] || []);
  partiklar = [];
  langsamt = skak = 0;
  kam.fx = 0.5;
  kam.fy = 0.72;
  kam.x = varld.x;
  kam.y = 0;
  kam.s = Math.min(W / 7.5, H / 13);
  // Snälla saker först, och några knepigare på slutet
  const blanda = (l) => l.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  ko = vald
    ? blanda([...blanda(SNALLA).slice(0, 2), ...blanda(ELAKA)]).slice(0, INSTALLNINGAR.sakerPaAnnans)
    : [...blanda(SNALLA).slice(0, 7), ...blanda(ELAKA)].slice(0, INSTALLNINGAR.saker);
  harSlappt = las("kan", false);
  dragen = 0;
  byt("lasta");
  nastaSak();
}

const vardet = (typ) => (ELAKA.includes(typ) && !SNALLA.includes(typ) ? INSTALLNINGAR.elaktVarde : 1);

function taktopp() { return varld.kaross.getPosition().y + BIL.tak + varld.hojd; }

function nastaSak() {
  if (!ko.length || lage !== "lasta") return;
  const typ = ko.shift(), y = taktopp() + 1.5 + SAKER[typ].h / 2;
  varld.hall(varld.laggTill(typ, varld.x - 0.4, y, 0), varld.x - 0.4, y);
  dragen = 0;
}

function slappSaken() {
  varld.slapp();
  harSlappt = true;
  skriv("kan", true);
  ljud.ton(400, 260, 0.08, 0.15);
  dragen = -0.75;
}

function kanKora() { return lage === "lasta" && varld.last.length > 0; }

function kor() {
  if (varld.hallen) varld.taBort(varld.hallen);
  // Från och med nu räknas allt. Det som trillar av är borta, även om man laddar om sidan.
  for (const s of varld.saker.slice()) if (s.tappad && !s.skrap) varld.taBort(s);
  const last = varld.last;
  bil.lass = varld.spara();
  last.forEach((s, i) => { s.rad = bil.lass[i]; });
  bilar = [bil, ...bilar.filter((b) => b.id !== bil.id)];
  // Blir det fullt åker den bil som har åkt kortast
  while (bilar.length > INSTALLNINGAR.maxBilar) {
    const bort = bilar.slice(1).reduce((a, b) => (b.resor < a.resor ? b : a));
    bilar.splice(bilar.indexOf(bort), 1);
  }
  sparaBilar();
  ljud.tuta();
  byt("kor");
}

function tappade(sak) {
  const p = sak.kropp.getPosition();
  for (let i = 0; i < 12; i++) partiklar.push({ x: p.x, y: p.y - 0.2, vx: (Math.random() - 0.3) * 6, vy: Math.random() * 5, liv: 0.5 + Math.random() * 0.5, farg: ["#e9dcc4", "#c9b79a", "#ffffff"][i % 3], r: 0.08 + Math.random() * 0.12 });
  ljud.kras();
  skak = 0.35;
  if (lage === "lasta") return;
  if (langsamt <= -2) langsamt = 0.45;
  const i = bil.lass.indexOf(sak.rad);
  if (i >= 0) { bil.lass.splice(i, 1); sparaBilar(); }
}

function sparaSkrap() {
  const lista = [];
  for (const s of varld.saker) {
    const x = s.kropp.getPosition().x;
    if (s.tappad && x > 22 && x < vag.mal - 4) lista.push([s.typ, Math.round(x * 10) / 10, Math.round(s.kropp.getAngle() * 10) / 10]);
  }
  skrap[vag.nr] = lista.slice(-INSTALLNINGAR.maxSkrap);
  skriv("skrap", skrap);
}

function alltBorta() {
  sparaSkrap();
  bilar = bilar.filter((b) => b.id !== bil.id);
  sparaBilar();
  ljud.tystMotor();
  ljud.trist();
  resultat = { resor: bil.resor, antal: 0 };
  byt("slut");
}

function parkera() {
  varld.parkerad = true;
  bil.lass = varld.spara();
  if (!bil.lass.length) { alltBorta(); return; }
  bil.resor++;
  bil.namn = mittNamn;
  mynt += vunnet;
  skriv("mynt", mynt);
  const rekord = las("rekord", { resor: 0, hojd: 0 });
  resultat = { resor: bil.resor, antal: bil.lass.length, hojd: varld.hojd, vunnet, nytt: bil.resor > rekord.resor || varld.hojd > rekord.hojd + 0.05 };
  skriv("rekord", { resor: Math.max(rekord.resor, bil.resor), hojd: Math.max(rekord.hojd, varld.hojd) });
  bilar = [bil, ...bilar.filter((b) => b.id !== bil.id)];
  sparaBilar();
  sparaSkrap();
  ljud.fanfar();
  byt("klar");
}

// ---------------------------------------------------------------------
//  Varje bild
// ---------------------------------------------------------------------
function uppdatera(dt) {
  klocka += dt;
  lageTid += dt;
  skak = Math.max(0, skak - dt);
  langsamt -= dt;
  partiklar = partiklar.filter((p) => (p.liv -= dt) > 0);
  for (const p of partiklar) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 12 * dt; }
  if (!varld) return;

  varld.gasar = lage === "kor" && gasar();
  const bromsadeNyss = varld.bromsar;
  varld.bromsar = lage === "kor" && bromsar();
  if (varld.bromsar && !bromsadeNyss && varld.fart > 4) ljud.skrik();
  varld.parkerad = lage !== "kor";
  varld.steg(dt);
  let duns = 0;
  for (const h of varld.handelser) {
    if (h.typ === "duns") { if (!h.sak.tappad) duns = Math.max(duns, h.kraft); } else tappade(h.sak);
  }
  varld.handelser.length = 0;
  if (duns > 5) ljud.duns(duns);

  // Det knakar när lasset gungar
  knakTid -= dt;
  const gung = Math.abs(varld.kaross.getAngularVelocity()) + Math.abs(varld.kaross.getLinearVelocity().y) * 0.3;
  if (knakTid < 0 && gung > 0.35 && varld.last.length > 1) { ljud.knak(); knakTid = 0.12 + Math.random() * 0.5; }

  if (lage === "lasta") {
    if (dragen < 0) {
      dragen += dt;
      if (dragen >= 0) nastaSak();
    }
    for (const s of varld.saker.slice()) if (s.tappad && !s.skrap && varld.tid - s.tappadTid > 0.7) varld.taBort(s);
  } else if (lage === "kor") {
    ljud.brum(varld.gas, varld.fart);
    if (!varld.last.length) { if (!varld.tomTid) varld.tomTid = varld.tid; if (varld.tid - varld.tomTid > 1.1) alltBorta(); }
    else if (varld.x > vag.mal) { ljud.tystMotor(); plingat = vunnet = 0; byt("framme"); }
  } else if (lage === "framme") {
    if (Math.abs(varld.fart) < 0.1 && lageTid > 0.8) {
      const last = varld.last;
      if (!last.length) { alltBorta(); return; }
      if (lageTid > 1000) lageTid = 1000;
      varld.raknare = (varld.raknare || 0) + dt;
      if (varld.raknare > 0.22) {
        varld.raknare = 0;
        if (plingat < last.length) { last[plingat].blink = klocka; vunnet += vardet(last[plingat].typ); ljud.pling(plingat++); }
        else parkera();
      }
    }
  }

  // Kameran
  const korande = lage === "kor" || lage === "framme";
  const hojd = lage === "kor" ? Math.max(0, varld.hojd - 3) : Math.max(0, varld.hojd - 2);
  const mal = korande
    ? { s: Math.min(W / (9.6 + Math.abs(varld.fart) * 0.35), H / (15 + hojd)), fx: 0.5 - Math.min(0.2, 130 / W), fy: 0.66 }
    : { s: Math.min(W / 7.5, H / (13 + hojd * 1.3)), fx: 0.5, fy: 0.72 };
  const k = 1 - Math.exp(-dt * 2.5);
  kam.s += (mal.s - kam.s) * k;
  kam.fx += (mal.fx - kam.fx) * k;
  kam.fy += (mal.fy - kam.fy) * k;
  kam.x = varld.x;
  kam.y += (varld.kaross.getPosition().y - 0.95 - kam.y) * (1 - Math.exp(-dt * 7));
}

function text(s, x, y, px, farg, kant, just) {
  c.font = `800 ${px}px ${TYPSNITT}`;
  c.textAlign = just || "center";
  c.textBaseline = "middle";
  if (kant) { c.lineWidth = px * 0.22; c.lineJoin = "round"; c.strokeStyle = kant; c.strokeText(s, x, y); }
  c.fillStyle = farg;
  c.fillText(s, x, y);
}

function ritaMynt(x, y, px, siffra) {
  c.font = `800 ${px}px ${TYPSNITT}`;
  const b = c.measureText(siffra).width, r = px * 0.42, x0 = x - (b + r * 2 + px * 0.2) / 2;
  c.beginPath();
  c.arc(x0 + r, y, r, 0, 7);
  c.fillStyle = "#ffcf3f";
  c.fill();
  c.strokeStyle = STRECK;
  c.lineWidth = px * 0.09;
  c.stroke();
  c.beginPath();
  c.arc(x0 + r, y, r * 0.55, 0, 7);
  c.strokeStyle = "#d99a1c";
  c.stroke();
  text(siffra, x0 + r * 2 + px * 0.2, y + px * 0.04, px, "#ffffff", STRECK, "left");
}

// ---- Rastplatsen ----------------------------------------------------
function rutnat() {
  const kol = Math.max(2, Math.min(4, Math.floor(W / 200))), b = Math.min(W / kol, 280), h = 236;
  const x0 = (W - b * kol) / 2, y0 = topp + 96;
  rullaMax = Math.max(0, y0 + Math.ceil((bilar.length + 1) / kol) * h + botten + 20 - H);
  return [null, ...bilar].map((bil, i) => ({ bil, x: x0 + (i % kol) * b, y: y0 + Math.floor(i / kol) * h - rulla, b, h }));
}

function ritaPlatsen() {
  c.fillStyle = "#59616f";
  c.fillRect(0, 0, W, H);
  const rutor = rutnat();
  for (const r of rutor) {
    if (r.y > H || r.y + r.h < 0) continue;
    const mark = r.y + r.h - 54;
    c.strokeStyle = "#e9edf0";
    c.lineWidth = 4;
    c.strokeRect(r.x + 5, r.y + 2, r.b - 10, r.h - 8);
    let lasshojd = r.bil ? 2 : 3.2;
    if (r.bil) for (const [typ, , y] of r.bil.lass) lasshojd = Math.max(lasshojd, y + Math.max(SAKER[typ].h, SAKER[typ].b) / 2);
    const s = Math.min((r.b - 26) / 4.7, (r.h - 76) / (lasshojd + 0.75));
    c.save();
    c.translate(r.x + r.b / 2, mark);
    c.scale(s, -s);
    prick("rgba(0,0,0,0.25)", 0, 0, 2.3, 0.16, true);
    ritaHjul(-BIL.axel, BIL.hjul, 0);
    ritaHjul(BIL.axel, BIL.hjul, 0);
    c.translate(0, 0.68);
    const g = r.bil ? r.bil.lass.length : 0;
    c.rotate(Math.sin(klocka * 2.1 + r.x + r.y * 0.01) * 0.006 * Math.min(4, g));
    ritaKaross(r.bil ? INSTALLNINGAR.farger[r.bil.farg] : "#e9edf0", r.bil ? Math.min(1, g / 6) : 0, klocka + r.x);
    if (r.bil) for (const [typ, x, y, v] of r.bil.lass) ritaSak(typ, x, y, v);
    c.restore();
    if (r.bil) {
      c.fillStyle = "#ffd95e";
      c.beginPath();
      c.roundRect(r.x + 14, mark + 10, r.b - 28, 30, 7);
      c.fill();
      const txt = "🏁" + r.bil.resor;
      text(txt, r.x + r.b - 22, mark + 26, 15, STRECK, null, "right");
      const plats = r.b - 50 - c.measureText(txt).width;
      let n = r.bil.namn;
      c.font = `800 15px ${TYPSNITT}`;
      while (n.length > 1 && c.measureText(n).width > plats) n = n.slice(0, -2) + "…";
      text(n, r.x + 22, mark + 26, 15, STRECK, null, "left");
    } else {
      const p = 1 + Math.sin(klocka * 4) * 0.06;
      c.fillStyle = "#5bbf6a";
      c.beginPath();
      c.arc(r.x + r.b / 2, mark - s * 2.9, 27 * p, 0, 7);
      c.fill();
      text("+", r.x + r.b / 2, mark - s * 2.9, 44 * p, "#ffffff");
    }
  }
  c.fillStyle = "#59616f";
  c.fillRect(0, 0, W, topp + 84);
  ritaMynt(W / 2 - 18, topp + 41, 28, String(mynt));
}

// ---- Vägen ------------------------------------------------------------
function ritaVarlden() {
  const tema = TEMAN[(vag.nr - 1) % TEMAN.length];
  c.save();
  if (skak > 0) c.translate((Math.random() - 0.5) * skak * 22, (Math.random() - 0.5) * skak * 22);
  ritaHimmel(tema);
  ritaVag(vag, tema);
  const last = varld.last, oro = Math.min(1, last.length / 7 + Math.abs(varld.kaross.getAngle()) * 1.2);
  c.save();
  c.translate(skarmX(0), skarmY(0));
  c.scale(kam.s, -kam.s);
  for (const h of varld.hjul) { const p = h.kropp.getPosition(); ritaHjul(p.x, p.y, h.kropp.getAngle()); }
  c.save();
  const p = varld.kaross.getPosition();
  c.translate(p.x, p.y);
  c.rotate(varld.kaross.getAngle());
  ritaKaross(INSTALLNINGAR.farger[bil.farg], oro, klocka);
  c.restore();
  for (const s of varld.saker) {
    const q = s.kropp.getPosition();
    if (Math.abs(q.x - varld.x) > 30) continue;
    const blink = s.blink ? Math.max(0, 1 - (klocka - s.blink) * 4) : 0;
    c.globalAlpha = s.ofarlig ? 0.75 : 1;
    ritaSak(s.typ, q.x, q.y, s.kropp.getAngle(), 1 + blink * 0.25);
  }
  c.globalAlpha = 1;
  for (const d of partiklar) { c.globalAlpha = Math.min(1, d.liv * 2); prick(d.farg, d.x, d.y, d.r, d.r, true); }
  c.globalAlpha = 1;
  c.restore();
  c.restore();
}

// Vägen i smått högst upp, så att man ser vad som väntar
function ritaKarta() {
  const x0 = 88, x1 = W - 22, y = topp + 46, sx = (x1 - x0) / (vag.mal - 8);
  const px = (x) => x0 + (x - 8) * sx;
  c.beginPath();
  for (let x = 8; x <= vag.mal; x += 1) c.lineTo(px(x), y - vag.hojd(x) * 5);
  c.lineJoin = c.lineCap = "round";
  c.strokeStyle = "rgba(255,255,255,0.85)";
  c.lineWidth = 9;
  c.stroke();
  c.strokeStyle = "#4b5361";
  c.lineWidth = 4;
  c.stroke();
  text("🏁", x1 - 2, y - vag.hojd(vag.mal) * 5 - 15, 19, "#000");
  const bx = Math.min(vag.mal, varld.x);
  c.fillStyle = INSTALLNINGAR.farger[bil.farg];
  c.strokeStyle = "#ffffff";
  c.lineWidth = 3;
  c.beginPath();
  c.arc(px(bx), y - vag.hojd(bx) * 5, 9, 0, 7);
  c.fill();
  c.stroke();
}

const pedal = (vilken) => ({ x: vilken === "gas" ? W - Math.min(82, W * 0.21) : vilken === "broms" ? Math.min(82, W * 0.21) : W / 2, y: H - botten - 74, r: 50 });
function ritaPedal(vilken, nere, pulsar) {
  const p = pedal(vilken), r = p.r * (nere ? 0.9 : pulsar ? 1 + Math.sin(klocka * 5) * 0.06 : 1);
  const [farg, mork] = vilken === "gas" ? ["#5bbf6a", "#3f9a4f"] : ["#e4572e", "#b33f1e"];
  c.fillStyle = "rgba(0,0,0,0.25)";
  c.beginPath(); c.arc(p.x, p.y + 6, p.r, 0, 7); c.fill();
  c.fillStyle = nere ? mork : farg;
  c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill();
  c.strokeStyle = "#ffffff"; c.lineWidth = 5; c.stroke();
  c.fillStyle = "#ffffff";
  c.beginPath();
  if (vilken === "gas") {
    c.moveTo(p.x - r * 0.28, p.y - r * 0.42);
    c.lineTo(p.x + r * 0.5, p.y);
    c.lineTo(p.x - r * 0.28, p.y + r * 0.42);
    c.closePath();
  } else {
    c.roundRect(p.x - r * 0.36, p.y - r * 0.36, r * 0.72, r * 0.72, 6);
  }
  c.fill();
}

function rita() {
  c.clearRect(0, 0, W, H);
  if (lage === "plats") { ritaPlatsen(); return; }
  ritaVarlden();

  if (lage === "lasta") {
    // Hur många saker som är kvar att lasta
    for (let i = 0; i < ko.length + (varld.hallen ? 1 : 0); i++) {
      c.fillStyle = "#ffffff";
      c.strokeStyle = STRECK;
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(W - 30 - i * 17, topp + 30, 13, 13, 3);
      c.fill();
      c.stroke();
    }
    if (varld.hallen) {
      const p = varld.hallen.kropp.getPosition();
      // Streckad linje rakt ner: här landar den
      c.setLineDash([5, 8]);
      c.strokeStyle = "rgba(43,58,74,0.45)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(skarmX(p.x), skarmY(p.y - SAKER[varld.hallen.typ].h / 2));
      c.lineTo(skarmX(p.x), skarmY(varld.kaross.getPosition().y + BIL.tak));
      c.stroke();
      c.setLineDash([]);
      // Vad saken är värd om den kommer fram
      ritaMynt(skarmX(p.x), skarmY(p.y + Math.max(SAKER[varld.hallen.typ].h, SAKER[varld.hallen.typ].b) / 2) - 20, 22, String(vardet(varld.hallen.typ)));
      if (!harSlappt && !finger) {
        // En hand som visar hur man gör, tills man har släppt första saken
        const u = (lageTid * 0.6) % 1, e = u < 0.7 ? u / 0.7 : 1;
        c.globalAlpha = u > 0.85 ? (1 - u) / 0.15 : 1;
        text("👆", skarmX(p.x) + 14 + Math.sin(e * 3.1) * 26, skarmY(p.y) + 20 + e * kam.s * 1.3, 54, "#000");
        c.globalAlpha = 1;
      }
    }
    if (kanKora()) ritaPedal("gas", false, !finger);
  } else if (lage === "kor") {
    ritaKarta();
    ritaPedal("broms", bromsar());
    ritaPedal("gas", gasar() && !bromsar(), varld.x < 10);
  } else if (lage === "framme") {
    if (plingat) ritaMynt(W / 2, topp + 110, 46, "+" + vunnet);
  } else if (lage === "klar" || lage === "slut") {
    const in_ = Math.min(1, lageTid * 3), y = topp + 110 + (1 - in_) * -60;
    c.globalAlpha = in_;
    if (lage === "klar") {
      text("🏁 " + resultat.resor, W / 2, y, 62, "#ffffff", STRECK);
      ritaMynt(W / 2, y + 66, 40, "+" + resultat.vunnet);
      if (resultat.nytt) text("⭐", W / 2 + 92, y - 26, 40, "#000");
    } else {
      text("💥", W / 2, y, 72, "#000");
      if (resultat.resor) text("🏁 " + resultat.resor, W / 2, y + 70, 40, "#ffffff", STRECK);
    }
    c.globalAlpha = 1;
    if (lageTid > 0.9) {
      const p = pedal();
      c.fillStyle = "#ffd95e";
      c.beginPath(); c.arc(p.x, p.y, 46 + Math.sin(klocka * 5) * 2, 0, 7); c.fill();
      text("P", p.x, p.y + 2, 50, STRECK);
    }
  }
}

// ---------------------------------------------------------------------
//  Fingret. Man drar var som helst på skärmen och saken följer med, så
//  att fingret inte är i vägen. Ett kort tryck vrider saken ett kvarts varv.
// ---------------------------------------------------------------------
let finger = null, tangentGas = false, tangentBroms = false;
const pedaler = new Map();   // Vilket finger som står på vilken pedal
const nere = (vilken) => [...pedaler.values()].includes(vilken);
function gasar() { return tangentGas || nere("gas"); }
function bromsar() { return tangentBroms || nere("broms"); }
function slappAllt() { tangentGas = tangentBroms = false; pedaler.clear(); }

// Ljudet får bara starta när man rör skärmen, och iPhone kräver att fingret lyfts
for (const typ of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(typ, () => ljud.start(), { capture: true });

duk.addEventListener("pointerdown", (e) => {
  if (pausad) return;
  // Under körningen är vänster halva broms och höger halva gas
  if (lage === "kor") { pedaler.set(e.pointerId, e.clientX < W / 2 ? "broms" : "gas"); return; }
  if (finger) return;
  finger = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, tid: performance.now(), rort: 0, rulla0: rulla };
  try { duk.setPointerCapture(e.pointerId); } catch (fel) { /* Testverktyg har inga riktiga fingrar */ }
  const p = pedal("gas"), paPedal = Math.hypot(e.clientX - p.x, e.clientY - p.y) < p.r + 16;
  if (lage === "lasta" && paPedal && kanKora()) { finger = null; kor(); pedaler.set(e.pointerId, "gas"); return; }
  if (varld && varld.hallen) { finger.g0 = { x: varld.grepp.x, y: varld.grepp.y }; }
  else if (lage === "lasta") finger.dod = true;
});

duk.addEventListener("pointermove", (e) => {
  if (!finger || finger.id !== e.pointerId) return;
  finger.x = e.clientX;
  finger.y = e.clientY;
  finger.rort = Math.max(finger.rort, Math.hypot(finger.x - finger.x0, finger.y - finger.y0));
  if (lage === "plats") rulla = Math.max(0, Math.min(rullaMax, finger.rulla0 - (finger.y - finger.y0)));
  else if (finger.g0 && varld && varld.hallen) {
    const x = finger.g0.x + (finger.x - finger.x0) / kam.s, y = finger.g0.y - (finger.y - finger.y0) / kam.s;
    varld.flytta(Math.max(varld.x - 3.4, Math.min(varld.x + 3.4, x)), Math.max(0.6, y));
  }
});

function slapptFinger(e) {
  pedaler.delete(e.pointerId);
  if (!finger || finger.id !== e.pointerId) return;
  const f = finger;
  finger = null;
  if (f.dod || pausad) return;
  const tryck = f.rort < 10 && e.type === "pointerup";
  if (lage === "plats") {
    if (!tryck || f.y < topp + 84) return;
    const r = rutnat().find((q) => f.x > q.x && f.x < q.x + q.b && f.y > q.y && f.y < q.y + q.h);
    if (r) borja(r.bil);
  } else if (f.g0 && varld && varld.hallen) {
    if (f.rort < 10) { varld.vrid(); ljud.ton(400, 520, 0.06, 0.08); } else slappSaken();
  } else if ((lage === "klar" || lage === "slut") && lageTid > 0.9) tillPlatsen();
}
duk.addEventListener("pointerup", slapptFinger);
duk.addEventListener("pointercancel", slapptFinger);
duk.addEventListener("wheel", (e) => { if (lage === "plats") rulla = Math.max(0, Math.min(rullaMax, rulla + e.deltaY)); }, { passive: true });
document.addEventListener("contextmenu", (e) => e.preventDefault());

const GASTANGENTER = [" ", "ArrowRight", "ArrowUp"], BROMSTANGENTER = ["ArrowLeft", "ArrowDown"];
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (e.key === "Escape" || e.key === "p" || e.key === "P") { satPaus(!pausad); return; }
  if (BROMSTANGENTER.includes(e.key) && !pausad) { e.preventDefault(); tangentBroms = true; return; }
  if (!GASTANGENTER.includes(e.key) || e.repeat || pausad || /BUTTON|INPUT/.test(e.target.tagName)) return;
  e.preventDefault();
  if (kanKora()) kor();
  tangentGas = true;
});
window.addEventListener("keyup", (e) => { if (GASTANGENTER.includes(e.key)) tangentGas = false; if (BROMSTANGENTER.includes(e.key)) tangentBroms = false; });

// ---- Paus och knappar -------------------------------------------------
function satPaus(pa) {
  if (lage === "plats") pa = false;
  pausad = pa;
  slappAllt();
  $("pausmeny").hidden = !pa;
  $("ljudKnapp").textContent = ljudPa ? t("🔊 Ljud: på", "🔊 Sound: on") : t("🔇 Ljud: av", "🔇 Sound: off");
  if (pa) ljud.tystMotor();
  visaKnappar();
}
$("paus").addEventListener("click", () => satPaus(true));
$("fortsatt").addEventListener("click", () => satPaus(false));
$("ljudKnapp").addEventListener("click", () => { ljud.start(); ljud.satt(!ljudPa); satPaus(true); });
$("lamna").addEventListener("click", () => {
  satPaus(false);
  // Det man har tappat på vägen är redan borttaget ur lasset, så man vinner inget på att ge upp
  if (lage === "kor") sparaSkrap();
  // Är man framme räknas resan
  if (lage === "framme") {
    vunnet = varld.last.reduce((summa, s) => summa + vardet(s.typ), 0);
    if (varld.last.length) parkera(); else alltBorta();
  }
  bilar = bilar.filter((b) => b.lass.length);
  tillPlatsen();
});
$("namn").addEventListener("click", () => {
  $("namnFalt").value = mittNamn;
  $("namnmeny").hidden = false;
  $("namnFalt").select();
});
$("namnmeny").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = $("namnFalt").value.trim();
  if (n) { mittNamn = n.slice(0, 14); skriv("namn", mittNamn); }
  $("namnmeny").hidden = true;
  $("namnFalt").blur();
  visaKnappar();
});
document.addEventListener("visibilitychange", () => { if (document.hidden) satPaus(true); });
window.addEventListener("blur", slappAllt);

// ---- Klockan ------------------------------------------------------------
let forra = 0, rest = 0;
function bild(nu) {
  requestAnimationFrame(bild);
  const d = Math.min(0.06, (nu - forra) / 1000 || 0);
  forra = nu;
  if (!pausad) {
    rest += d * (langsamt > 0 ? 0.4 : 1);
    while (rest >= DT) { uppdatera(DT); rest -= DT; }
  }
  rita();
}
visaKnappar();
requestAnimationFrame(bild);
