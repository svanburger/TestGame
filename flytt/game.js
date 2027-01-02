// =====================================================================
//  FLYTTLASSET – provversion
//
//  Man har en egen bil. På rastplatsen lastar man på så mycket man
//  vågar, och sedan kör man till nästa rastplats. Allt som kommer fram
//  ger mynt, och trick på vägen ger extra. En sak som klarar en resa
//  blir värd ett mynt mer, så gamla lass är värdefulla.
//
//  Man kan byta hela lasset mot ett som någon annan har ställt av, och
//  allt som folk tappar hamnar på second hand, där vem som helst kan
//  ta det. Mynten går till att bygga ut den egna bilen.
//
//  Allt sparas än så länge bara på den här telefonen.
//
//  Hur bilen känns ändrar man i FYSIK högst upp i fysik.js.
//  (Döp aldrig en egen variabel till bara t, den är till för språken.)
// =====================================================================

const INSTALLNINGAR = {
  saker: 10,            // Så många saker får man lasta när taket är tomt
  sakerIgen: 5,         // Så många får man lägga till på varje ny rastplats
  hylla: 5,             // Så många saker syns att välja på
  elaktVarde: 3,        // Mynt för en knepig sak (en vanlig ger 1)
  trick: {
    hopp: 0.33,         // Sekunder i luften för att det ska räknas
    stegring: 0.4,      // Sekunder med framhjulen i luften
    racerfart: 11.5,    // Meter per sekund, i tre sekunder
    lugn: 1.1,          // Så länge efteråt får inget trilla av
  },
  // Uppgraderingarna. Varje steg ändrar FYSIK lite grann.
  priser: [12, 30, 60, 110, 180],
  uppgraderingar: {
    motor: { ikon: "🔥", namn: t("Motor", "Engine"), ger: (n) => ({ toppfart: 12 + n * 1.3, gasKraft: 2.3 + n * 0.45 }) },
    fjadring: { ikon: "🛞", namn: t("Fjädring", "Suspension"), ger: (n) => ({ dampning: 0.55 + n * 0.08, fjadring: 2.3 - n * 0.07 }) },
    racke: { ikon: "🪜", namn: t("Takräcke", "Roof rack"), ger: (n) => ({ extraKant: n * 0.08, friktion: 0.85 + n * 0.06 }) },
  },
  farger: ["#e4572e", "#2e86ab", "#f2b134", "#5b8e4a", "#9b5de5", "#ef6f9a"],
  // Lass som står på rastplatsen från början. Varje rad är en sak: var
  // den ligger på taket, och sist vad den är värd.
  startlass: [
    { namn: t("Flyttgubben", "Mover Morris"), resor: 1, farg: 1, lass: [["soffa", -0.765, 1.541, 0, 2], ["tv", -1.041, 2.195, -0.221, 2], ["lada", 0.849, 1.702, -1.345, 2]] },
    { namn: t("Tant Tung", "Aunt Anvil"), resor: 3, farg: 2, lass: [["piano", -1.017, 1.716, 0, 6], ["kyl", 0.661, 1.994, 0, 4], ["badkar", -0.83, 2.756, 0, 3], ["lada", -0.627, 3.327, 0.462, 2], ["vaxt", 0.709, 3.563, 0, 5]] },
    { namn: t("Kusin Kaos", "Cousin Chaos"), resor: 6, farg: 4, lass: [["badkar", -0.907, 1.44, 0, 7], ["tvatt", 0.714, 1.643, 0.239, 6], ["ko", -0.702, 2.302, 0.344, 9], ["tv", -0.759, 3.325, 0.56, 4]] },
  ],
  startSecondhand: [
    { typ: "lampa", varde: 5, namn: t("Tant Tung", "Aunt Anvil") },
    { typ: "soffa", varde: 4, namn: t("Kusin Kaos", "Cousin Chaos") },
    { typ: "boll", varde: 4, namn: t("Flyttgubben", "Mover Morris") },
  ],
};

const { BIL, SAKER, SNALLA, ELAKA, byggVag, Varld, slump } = Fysik;
const DT = 1 / 60;
const duk = document.getElementById("spel");
let c = duk.getContext("2d");
function rityta(k) { c = k; }
// Äldre iPads (före iOS 16) kan inte rita rundade rutor själva
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, b, h, r) {
    const q = Math.min(r || 0, b / 2, h / 2);
    this.moveTo(x + q, y);
    this.arcTo(x + b, y, x + b, y + h, q);
    this.arcTo(x + b, y + h, x, y + h, q);
    this.arcTo(x, y + h, x, y, q);
    this.arcTo(x, y, x + b, y, q);
    this.closePath();
  };
}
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
let lassen = las("lassen", null) || INSTALLNINGAR.startlass.map((l) => ({ ...l, lass: l.lass.map((rad) => rad.slice()) }));
let secondhand = las("secondhand", null) || INSTALLNINGAR.startSecondhand.slice();
let minBil = { farg: 0, resor: 0, lass: [], motor: 0, fjadring: 0, racke: 0, ...las("minbil", {}) };
let mynt = las("mynt", 0);
let mittNamn = las("namn", t("Du", "You"));
let ljudPa = las("ljud", "pa") === "pa";

function sparaAllt() {
  skriv("lassen", lassen);
  skriv("secondhand", secondhand);
  skriv("minbil", minBil);
  skriv("mynt", mynt);
}

// ---------------------------------------------------------------------
//  Ljuden görs i koden, så det finns inga ljudfiler
// ---------------------------------------------------------------------
function tystFil() {
  // En halv sekunds tystnad som wav-fil
  const n = 4000, b = new DataView(new ArrayBuffer(44 + n * 2));
  const ord = (i, o) => [...o].forEach((z, j) => b.setUint8(i + j, z.charCodeAt(0)));
  ord(0, "RIFF"); b.setUint32(4, 36 + n * 2, true); ord(8, "WAVEfmt ");
  b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, 8000, true); b.setUint32(28, 16000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true);
  ord(36, "data"); b.setUint32(40, n * 2, true);
  let s = "";
  for (const z of new Uint8Array(b.buffer)) s += String.fromCharCode(z);
  return "data:audio/wav;base64," + btoa(s);
}

const ljud = {
  ctx: null,
  start() {
    // iPhone stänger av ljudet när telefonen står på ljudlöst. Två saker behövs:
    // att säga att det här är uppspelning, och en tyst ljudfil som går hela tiden.
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* Äldre telefon */ }
    if (!this.tyst) {
      this.tyst = new Audio(tystFil());
      this.tyst.loop = true;
      this.tyst.setAttribute("playsinline", "");
    }
    if (this.tyst.paused) this.tyst.play().catch(() => {});
    if (this.ctx) { if (this.ctx.state !== "running") this.ctx.resume().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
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
function ritaKaross(farg, oro, tid, extraKant) {
  const ek = extraKant || 0;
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
  bit("#77838c", b.vanster + 0.11, b.tak + 0.1 + ek / 2, 0.12, 0.22 + ek, 0.04);
  bit("#77838c", b.takHoger - 0.06, b.tak + 0.1 + ek / 2, 0.12, 0.22 + ek, 0.04);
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

// Second hand-affären på rastplatsen
function ritaAffaren(x, y) {
  c.save();
  c.translate(x, y);
  c.scale(kam.s, -kam.s);
  bit("#f6e3c0", 0, 1.35, 4.4, 2.8, 0.06);
  bit("#8fd0e0", -1.15, 1.2, 1.5, 1.1, 0.06);
  bit("#a4503c", 1.1, 0.95, 1, 1.9, 0.06);
  for (let i = 0; i < 8; i++) form(i % 2 ? "#ffffff" : "#e4572e", () => { const a = -2.3 + i * 0.575; c.moveTo(a, 2.7); c.lineTo(a + 0.575, 2.7); c.lineTo(a + 0.575, 2.15); c.arc(a + 0.2875, 2.15, 0.2875, 0, Math.PI, true); c.closePath(); });
  bit("#2b3a4a", 0, 3.1, 3.9, 0.62, 0.1);
  c.scale(1, -1);
  text("SECOND HAND", 0, -3.08, 0.46, "#ffd95e");
  c.restore();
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
  for (const x of [4.2, vag.mal + 12]) if (x > x0 - 5 && x < x1 + 5) ritaAffaren(skarmX(x), skarmY(vag.hojd(Math.max(0, x))));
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
//  lage: "stopp"   på rastplatsen: lasta, byt lass, bygg ut bilen
//        "byta"    rutorna med lass som andra har ställt av
//        "kor"     köra
//        "framme"  räkna det som är kvar, och sedan kvittot
// ---------------------------------------------------------------------
let lage = "stopp", lageTid = 0, klocka = 0, pausad = false;
let varld = null, vag = null;
let partiklar = [], skyltar = [], skak = 0, langsamt = 0, knakTid = 0;
let hylla = [], kvarAttLasta = 0, kan = las("kan", false);
let satsat = [], trick = [], plingat = 0, resultat = null, tomTid = 0;
let luft = null, steg = null, racer = 0;
let rulla = 0, rullaMax = 0;

function byt(nytt) { lage = nytt; lageTid = 0; visaKnappar(); }
function visaKnappar() {
  const stopp = lage === "stopp" && !pausad;
  $("hem").hidden = !stopp;
  $("namn").hidden = !stopp;
  $("paus").hidden = lage !== "kor" || pausad;
  $("namn").textContent = mittNamn;
  $("hogtalare").textContent = ljudPa ? "🔊" : "🔇";
  $("hogtalare").hidden = lage === "kor" || pausad;
}

const knepig = (typ) => ELAKA.includes(typ) && !SNALLA.includes(typ);
const grundvarde = (typ) => (knepig(typ) ? INSTALLNINGAR.elaktVarde : 1);
const summa = (lista) => lista.reduce((a, s) => a + s.varde, 0);

function minFysik() {
  const ut = {};
  for (const [namn, u] of Object.entries(INSTALLNINGAR.uppgraderingar)) Object.assign(ut, u.ger(minBil[namn]));
  return ut;
}

// ---- Rastplatsen ------------------------------------------------------
// Bilen står i början av nästa väg, så man kan köra precis när man vill
function inPaRastplatsen() {
  ljud.tystMotor();
  if (!minBil.lass.length) minBil.resor = 0;
  sparaAllt();
  byggVarlden();
  kvarAttLasta = minBil.lass.length ? INSTALLNINGAR.sakerIgen : INSTALLNINGAR.saker;
  // Hyllan: först sådant som folk har tappat, sedan nya saker
  hylla = [];
  const tappat = secondhand.slice().sort(() => Math.random() - 0.5).slice(0, 2);
  for (const sh of tappat) hylla.push({ typ: sh.typ, varde: sh.varde, sh, vinkel: 0 });
  while (hylla.length < INSTALLNINGAR.hylla) hylla.push(nySak());
  hylla.sort(() => Math.random() - 0.5);
  byt("stopp");
}

function byggVarlden() {
  vag = byggVag(minBil.resor + 1);
  varld = new Varld(vag, 9.5, minFysik());
  varld.parkerad = true;
  varld.laddaLass(minBil.lass).forEach((s, i) => {
    s.varde = minBil.lass[i][4] || grundvarde(s.typ);
    s.agare = minBil.lass[i][5];
  });
  partiklar = [];
  skyltar = [];
  langsamt = skak = 0;
  kam.fx = 0.5;
  kam.fy = 0.72;
  kam.x = varld.x;
  kam.y = 0;
  kam.s = Math.min(W / 7.5, H / 13);
}

function nySak() {
  const finns = hylla.filter(Boolean).map((h) => h.typ);
  const urval = (Math.random() < 0.6 ? SNALLA : ELAKA).filter((typ) => !finns.includes(typ));
  const typ = urval[Math.floor(Math.random() * urval.length)];
  return { typ, varde: grundvarde(typ), vinkel: 0 };
}

const rad = (s, g) => [...g, s.varde, s.agare];
function sparaLasset() {
  const last = varld.last;
  minBil.lass = varld.spara().map((g, i) => rad(last[i], g));
}

// Det som tappas hamnar på second hand och tappar halva värdet
function tillSecondhand(sak) {
  secondhand.unshift({ typ: sak.typ, varde: Math.max(grundvarde(sak.typ), Math.floor(sak.varde / 2)), namn: mittNamn });
  secondhand.length = Math.min(secondhand.length, 12);
}

function bytLass(i) {
  // Ditt lass blir kvar här med ditt namn på, och du får det andra
  sparaLasset();
  const annat = lassen[i];
  if (minBil.lass.length) lassen[i] = { namn: mittNamn, resor: minBil.resor, farg: minBil.farg, lass: minBil.lass };
  else lassen.splice(i, 1);
  minBil.lass = annat.lass;
  minBil.resor = annat.resor;
  // Rastplatsen ska aldrig bli tom
  for (const l of INSTALLNINGAR.startlass) {
    if (lassen.length >= 3) break;
    if (!lassen.some((x) => x.namn === l.namn)) lassen.push({ ...l, lass: l.lass.map((q) => q.slice()) });
  }
  const kvar = kvarAttLasta;
  sparaAllt();
  byggVarlden();
  kvarAttLasta = Math.min(kvar, INSTALLNINGAR.sakerIgen);
  ljud.fanfar();
  byt("stopp");
}

// ---- Köra -------------------------------------------------------------
function kanKora() { return lage === "stopp" && varld.last.length > 0; }

function kor() {
  for (const s of varld.saker.slice()) if (s.tappad) varld.taBort(s);
  // Nu är det på riktigt. Det som trillar av är borta, även om man laddar om sidan.
  for (const s of varld.last) {
    if (s.sh) secondhand = secondhand.filter((x) => x !== s.sh);
    s.ny = false;
  }
  sparaLasset();
  varld.last.forEach((s, i) => { s.rad = minBil.lass[i]; });
  satsat = varld.last.slice();
  sparaAllt();
  trick = [];
  luft = steg = null;
  racer = tomTid = 0;
  ljud.tuta();
  byt("kor");
}

function damm(x, y, n) {
  for (let i = 0; i < n; i++) partiklar.push({ x, y, vx: (Math.random() - 0.3) * 6, vy: Math.random() * 5, liv: 0.5 + Math.random() * 0.5, farg: ["#e9dcc4", "#c9b79a", "#ffffff"][i % 3], r: 0.08 + Math.random() * 0.12 });
}

function tappade(sak) {
  const p = sak.kropp.getPosition();
  damm(p.x, p.y - 0.2, 12);
  ljud.kras();
  skak = 0.35;
  if (lage === "stopp") {
    // Ramlar en ny sak i marken får man ta en annan i stället
    if (sak.ny) kvarAttLasta++;
    else { tillSecondhand(sak); sparaLasset(); sparaAllt(); }
    return;
  }
  if (langsamt <= -2) langsamt = 0.45;
  skyltar.push({ text: "−" + sak.varde, farg: "#ff7a59", x: p.x, y: p.y + 0.6, liv: 1.4 });
  const i = minBil.lass.indexOf(sak.rad);
  if (i >= 0) minBil.lass.splice(i, 1);
  tillSecondhand(sak);
  sparaAllt();
  // Ett trick räknas bara om allt ligger kvar efteråt
  for (const q of trick) if (q.vantar > 0) { q.vantar = 0; q.misslyckat = true; }
}

function gjortTrick(typ, text_, mynt_) {
  const n = varld.last.length;
  if (!n) return;
  // Ju mer man har på taket, desto mer är tricket värt
  const q = { typ, text: text_, mynt: mynt_ * (1 + Math.floor(n / 4)), vantar: INSTALLNINGAR.trick.lugn };
  trick.push(q);
  skyltar.push({ text: text_, farg: "#ffffff", bil: true, y: varld.hojd + 1.9, liv: 1.3 });
}

function kollaTrick(dt) {
  const T = INSTALLNINGAR.trick, [bak, fram] = varld.hjulIMarken;
  for (const q of trick) {
    if (q.vantar > 0 && (q.vantar -= dt) <= 0) {
      q.klart = true;
      ljud.pling(4);
      ljud.pling(6);
      skyltar.push({ text: "+" + q.mynt, farg: "#ffcf3f", bil: true, y: varld.hojd + 1.6, liv: 1.2 });
    }
  }
  if (!bak && !fram) {
    if (!luft) luft = { tid: 0, x: varld.x };
    luft.tid += dt;
  } else if (luft) {
    const m = varld.x - luft.x;
    if (luft.tid > T.hopp) gjortTrick("hopp", t("Hopp", "Jump") + " " + Math.round(m) + " m", 1 + Math.floor((luft.tid - T.hopp) / 0.25));
    luft = null;
  }
  if (bak && !fram && varld.fart > 1) {
    steg = (steg || 0) + dt;
  } else {
    if (steg > T.stegring && fram) gjortTrick("stegring", t("Stegring", "Wheelie"), 2);
    steg = null;
  }
  racer = varld.fart > T.racerfart ? racer + dt : 0;
  if (racer > 3) { gjortTrick("racer", t("Racerfart", "Top speed"), 2); racer = -4; }
}

// ---- Framme -----------------------------------------------------------
function raknaKlart() {
  const kvar = varld.last, klara = trick.filter((q) => q.klart || (q.vantar > 0 && !q.misslyckat));
  const vinst = kvar.length ? summa(kvar) + klara.reduce((a, q) => a + q.mynt, 0) : 0;
  resultat = {
    satsat: satsat.map((s) => ({ typ: s.typ, varde: s.varde, kvar: kvar.includes(s) })),
    trick: kvar.length ? trick.filter((q) => klara.includes(q)) : [],
    missade: kvar.length ? trick.length - klara.length : trick.length,
    vinst,
  };
  sparaLasset();
  if (kvar.length) {
    minBil.resor++;
    // Det som klarade resan blir värt ett mynt mer
    for (const q of minBil.lass) q[4]++;
  } else minBil.resor = 0;
  resultat.resor = minBil.resor;
  mynt += vinst;
  sparaAllt();
  if (kvar.length) ljud.fanfar(); else ljud.trist();
  visaKvitto();
}

function prylbild(typ) {
  const d = document.createElement("canvas");
  d.width = 100;
  d.height = 84;
  const k = d.getContext("2d"), m = SAKER[typ], s = Math.min(84 / m.b, 70 / m.h), c0 = c;
  k.translate(50, 42);
  k.scale(s, -s);
  rityta(k);
  RITA[typ]();
  rityta(c0);
  return d;
}

function visaKvitto() {
  const r = resultat, box = $("kvittorader");
  box.textContent = "";
  $("kvittotitel").textContent = r.resor ? "🏁 " + t("Resa ", "Trip ") + r.resor : "💥 " + t("Allt rasade", "All gone");
  const nyRad = (vad, tal, klass) => {
    const el = document.createElement("div");
    el.className = "rad " + (klass || "");
    const a = document.createElement("span"), b = document.createElement("b");
    a.textContent = vad;
    b.textContent = tal;
    el.append(a, b);
    box.append(el);
    return b;
  };
  const fram = r.satsat.filter((s) => s.kvar), bort = r.satsat.filter((s) => !s.kvar);
  nyRad(t("Satsade", "Staked"), summa(r.satsat));
  const prylar = document.createElement("div");
  prylar.className = "prylar";
  for (const s of [...fram, ...bort]) {
    const el = document.createElement("div");
    el.className = "pryl" + (s.kvar ? "" : " tappad");
    el.append(prylbild(s.typ), document.createTextNode(s.varde));
    prylar.append(el);
  }
  box.append(prylar);
  if (bort.length) nyRad(t("Tappade på vägen", "Lost on the way"), "−" + summa(bort), "borta");
  nyRad(t("Kom fram", "Delivered"), "+" + summa(fram), "plus");
  // Samma sorts trick på en rad
  for (const typ of ["hopp", "stegring", "racer"]) {
    const l = r.trick.filter((q) => q.typ === typ);
    if (!l.length) continue;
    const bast = typ === "hopp" ? l.map((q) => q.text).sort((a, b) => parseInt(b.match(/\d+/)) - parseInt(a.match(/\d+/)))[0] : l[0].text;
    nyRad("⭐ " + bast + (l.length > 1 ? " ×" + l.length : ""), "+" + l.reduce((a, q) => a + q.mynt, 0), "plus");
  }
  if (r.missade) nyRad(t("Trick där något trillade av", "Tricks that lost cargo") + " ×" + r.missade, "0", "borta");
  const b = nyRad(t("Du tjänade", "You earned"), "0", "summa");
  // Räkna upp slutsumman
  let n = 0;
  const hopp = Math.max(1, Math.ceil(r.vinst / 18));
  const tick = setInterval(() => {
    n = Math.min(r.vinst, n + hopp);
    b.textContent = "+" + n;
    if (r.vinst) ljud.pling(Math.floor(n / hopp) % 11);
    if (n >= r.vinst) clearInterval(tick);
  }, 70);
  $("kvitto").hidden = false;
  $("kvittoOk").onclick = () => { clearInterval(tick); $("kvitto").hidden = true; inPaRastplatsen(); };
}

// ---- Verkstaden -------------------------------------------------------
function visaVerkstad() {
  const box = $("delar");
  box.textContent = "";
  $("verkstadstitel").textContent = "🔧 " + mynt + " " + t("mynt", "coins");
  for (const [namn, u] of Object.entries(INSTALLNINGAR.uppgraderingar)) {
    const n = minBil[namn], pris = INSTALLNINGAR.priser[n];
    const el = document.createElement("div");
    el.className = "del";
    const a = document.createElement("span");
    a.textContent = u.ikon + " " + u.namn;
    const kop = document.createElement("button");
    kop.type = "button";
    kop.className = "menyknapp kop";
    kop.textContent = pris ? pris + " " + t("mynt", "coins") : "MAX";
    kop.disabled = !pris || pris > mynt;
    kop.onclick = () => { mynt -= pris; minBil[namn]++; sparaAllt(); ljud.fanfar(); visaVerkstad(); };
    const st = document.createElement("div");
    st.className = "steg";
    for (let i = 0; i < INSTALLNINGAR.priser.length; i++) { const p = document.createElement("i"); if (i < n) p.className = "pa"; st.append(p); }
    el.append(a, kop, st);
    box.append(el);
  }
  const f = $("farger");
  f.textContent = "";
  INSTALLNINGAR.farger.forEach((farg, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.style.background = farg;
    el.setAttribute("aria-label", t("Färg ", "Colour ") + (i + 1));
    if (i === minBil.farg) el.className = "vald";
    el.onclick = () => { minBil.farg = i; sparaAllt(); visaVerkstad(); };
    f.append(el);
  });
  $("verkstad").hidden = false;
}
$("verkstadKlar").addEventListener("click", () => {
  $("verkstad").hidden = true;
  // Bygg om bilen med de nya delarna, med samma lass på taket
  sparaLasset();
  byggVarlden();
  sparaAllt();
});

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
  skyltar = skyltar.filter((p) => (p.liv -= dt) > 0);
  for (const p of skyltar) p.y += dt * 0.9;
  if (lage === "byta") return;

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

  if (lage === "stopp") {
    for (const s of varld.saker.slice()) if (s.tappad && varld.tid - s.tappadTid > 0.7) varld.taBort(s);
  } else if (lage === "kor") {
    ljud.brum(varld.gas, varld.fart);
    kollaTrick(dt);
    if (!varld.last.length) tomTid += dt;
    if (tomTid > 1.2) { ljud.tystMotor(); byt("framme"); raknaKlart(); }
    else if (varld.x > vag.mal) { ljud.tystMotor(); plingat = 0; byt("framme"); }
  } else if (lage === "framme" && $("kvitto").hidden && Math.abs(varld.fart) < 0.1 && lageTid > 0.8 + plingat * 0.16) {
    const last = varld.last;
    if (plingat < last.length) { last[plingat].blink = klocka; ljud.pling(plingat++); } else raknaKlart();
  }

  // Kameran
  const korande = lage !== "stopp";
  const hojd = lage === "kor" ? Math.max(0, varld.hojd - 3) : Math.max(0, varld.hojd - 2);
  const mal = korande
    ? { s: Math.min(W / (9.6 + Math.abs(varld.fart) * 0.35), H / (15 + hojd)), fx: 0.5 - Math.min(0.2, 130 / W), fy: 0.66 }
    : { s: Math.min(W / 7.5, H / (13 + hojd * 1.6)), fx: 0.5, fy: 0.72 };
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
  c.fillStyle = INSTALLNINGAR.farger[minBil.farg];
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


// ---- Lassen man kan byta till -----------------------------------------
function rutnat() {
  const kol = Math.max(2, Math.min(4, Math.floor(W / 200))), b = Math.min(W / kol, 280), h = 236;
  const x0 = (W - b * kol) / 2, y0 = topp + 96;
  rullaMax = Math.max(0, y0 + Math.ceil((lassen.length + 1) / kol) * h + botten + 20 - H);
  // Först ditt eget lass, som man trycker på för att behålla det
  const mitt = { namn: mittNamn, resor: minBil.resor, farg: minBil.farg, lass: minBil.lass, mitt: true };
  return [mitt, ...lassen].map((l, i) => ({ l, i: i - 1, x: x0 + (i % kol) * b, y: y0 + Math.floor(i / kol) * h - rulla, b, h }));
}

function ritaLassen() {
  c.fillStyle = "#59616f";
  c.fillRect(0, 0, W, H);
  for (const r of rutnat()) {
    if (r.y > H || r.y + r.h < 0) continue;
    const mark = r.y + r.h - 54, g = r.l.lass.length;
    c.fillStyle = r.l.mitt ? "#727c8c" : "#59616f";
    c.fillRect(r.x + 5, r.y + 2, r.b - 10, r.h - 8);
    c.strokeStyle = r.l.mitt ? "#ffd95e" : "#e9edf0";
    c.lineWidth = 4;
    c.strokeRect(r.x + 5, r.y + 2, r.b - 10, r.h - 8);
    let hojd = 2;
    for (const [typ, , y] of r.l.lass) hojd = Math.max(hojd, y + Math.max(SAKER[typ].h, SAKER[typ].b) / 2);
    const s = Math.min((r.b - 26) / 4.7, (r.h - 104) / (hojd + 0.75));
    c.save();
    c.translate(r.x + r.b / 2, mark);
    c.scale(s, -s);
    prick("rgba(0,0,0,0.25)", 0, 0, 2.3, 0.16, true);
    ritaHjul(-BIL.axel, BIL.hjul, 0);
    ritaHjul(BIL.axel, BIL.hjul, 0);
    c.translate(0, 0.68);
    c.rotate(Math.sin(klocka * 2.1 + r.x + r.i) * 0.006 * Math.min(4, g));
    ritaKaross(INSTALLNINGAR.farger[r.l.farg], Math.min(1, g / 6), klocka + r.x);
    for (const [typ, x, y, v] of r.l.lass) ritaSak(typ, x, y, v);
    c.restore();
    ritaMynt(r.x + r.b / 2, r.y + 23, 23, String(r.l.lass.reduce((a, q) => a + (q[4] || 1), 0)));
    c.fillStyle = "#ffd95e";
    c.beginPath();
    c.roundRect(r.x + 14, mark + 10, r.b - 28, 30, 7);
    c.fill();
    const txt = "🏁" + r.l.resor;
    text(txt, r.x + r.b - 22, mark + 26, 15, STRECK, null, "right");
    const plats = r.b - 50 - c.measureText(txt).width;
    let n = r.l.namn;
    c.font = `800 15px ${TYPSNITT}`;
    while (n.length > 1 && c.measureText(n).width > plats) n = n.slice(0, -2) + "…";
    text(n, r.x + 22, mark + 26, 15, STRECK, null, "left");
  }
  c.fillStyle = "#59616f";
  c.fillRect(0, 0, W, topp + 84);
  text("🔁 " + t("Byt lass", "Swap load"), W / 2, topp + 42, 26, "#ffffff");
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
  ritaKaross(INSTALLNINGAR.farger[minBil.farg], oro, klocka, minBil.racke * 0.08);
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
  for (const q of skyltar) {
    c.globalAlpha = Math.min(1, q.liv * 2.5);
    const x = q.bil ? varld.x : q.x, y = q.bil ? p.y + BIL.tak + q.y : q.y;
    text(q.text, Math.max(70, Math.min(W - 70, skarmX(x))), Math.max(topp + 90, skarmY(y)), 30, q.farg, STRECK);
  }
  c.globalAlpha = 1;
  c.restore();
}

// ---- Hyllan med saker att lasta ----------------------------------------
function hyllplatser() {
  const b = Math.min(84, (W - 16) / INSTALLNINGAR.hylla);
  return hylla.map((h, i) => ({ h, i, x: W / 2 + (i - (INSTALLNINGAR.hylla - 1) / 2) * b, y: topp + 128, r: b / 2 - 3 }));
}

function ritaHyllan() {
  if (kvarAttLasta <= 0 && !varld.hallen) return;
  c.globalAlpha = kvarAttLasta > 0 ? 1 : 0.35;
  for (const q of hyllplatser()) {
    c.fillStyle = "rgba(255,255,255,0.9)";
    c.beginPath();
    c.arc(q.x, q.y, q.r, 0, 7);
    c.fill();
    if (!q.h) continue;
    if (q.h.sh) {
      // Något som någon har tappat: gul kant och namnet under
      c.strokeStyle = "#ffcf3f";
      c.lineWidth = 4;
      c.stroke();
    }
    const m = SAKER[q.h.typ], s = (q.r * 1.3) / Math.max(m.b, m.h);
    c.save();
    c.translate(q.x, q.y);
    c.scale(s, -s);
    c.rotate(q.h.vinkel);
    RITA[q.h.typ]();
    c.restore();
    ritaMynt(q.x, q.y + q.r + 13, 19, String(q.h.varde));
    if (q.h.sh) {
      c.font = `800 11px ${TYPSNITT}`;
      let n = q.h.sh.namn;
      while (n.length > 1 && c.measureText(n).width > q.r * 2 + 2) n = n.slice(0, -2) + "…";
      text(n, q.x, q.y + q.r + 32, 11, "#ffffff", STRECK);
    }
  }
  c.globalAlpha = 1;
  // Hur många man får ta till
  for (let i = 0; i < kvarAttLasta; i++) {
    c.fillStyle = "#ffffff";
    c.strokeStyle = STRECK;
    c.lineWidth = 2;
    c.beginPath();
    c.roundRect(W / 2 + (i - (kvarAttLasta - 1) / 2) * 15 - 5.5, topp + 74, 11, 11, 3);
    c.fill();
    c.stroke();
  }
}

const knappLage = () => ({
  verkstad: { x: Math.min(60, W * 0.15), y: H - botten - 74, r: 36, ikon: "🔧", farg: "#ffd95e" },
  byta: { x: Math.min(60, W * 0.15) + 84, y: H - botten - 74, r: 36, ikon: "🔁", farg: "#ffffff" },
});

function rita() {
  c.clearRect(0, 0, W, H);
  if (lage === "byta") { ritaLassen(); return; }
  ritaVarlden();
  if (lage === "stopp") {
    ritaHyllan();
    ritaMynt(W / 2 - 26, topp + 41, 26, String(mynt));
    const rad_ = INSTALLNINGAR.uppgraderingar, harRad = Object.keys(rad_).some((n) => INSTALLNINGAR.priser[minBil[n]] <= mynt);
    for (const [namn, k] of Object.entries(knappLage())) {
      c.fillStyle = "rgba(0,0,0,0.25)";
      c.beginPath(); c.arc(k.x, k.y + 5, k.r, 0, 7); c.fill();
      c.fillStyle = k.farg;
      c.beginPath(); c.arc(k.x, k.y, k.r, 0, 7); c.fill();
      text(k.ikon, k.x, k.y + 2, 34, "#000");
      if (namn === "verkstad" && harRad) { c.fillStyle = "#e4572e"; c.beginPath(); c.arc(k.x + 25, k.y - 25, 9 + Math.sin(klocka * 5), 0, 7); c.fill(); }
    }
    if (varld.hallen) {
      // Streckad linje rakt ner: här landar den
      const p = varld.hallen.kropp.getPosition();
      c.setLineDash([5, 8]);
      c.strokeStyle = "rgba(43,58,74,0.45)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(skarmX(p.x), skarmY(p.y - SAKER[varld.hallen.typ].h / 2));
      c.lineTo(skarmX(p.x), skarmY(varld.kaross.getPosition().y + BIL.tak));
      c.stroke();
      c.setLineDash([]);
    } else if (!kan) {
      // En hand som visar hur man gör, tills man har lastat första saken
      const u = (lageTid * 0.5) % 1, e = Math.min(1, u / 0.7), q = hyllplatser()[1];
      c.globalAlpha = u > 0.85 ? (1 - u) / 0.15 : 1;
      text("👆", q.x + 12 + (W / 2 - q.x) * e, q.y + 24 + (skarmY(varld.kaross.getPosition().y + 1.6) - q.y) * e, 54, "#000");
      c.globalAlpha = 1;
    }
    if (kanKora()) {
      ritaPedal("gas", false, !finger);
      // Det man har på spel just nu
      const g = pedal("gas");
      ritaMynt(g.x, g.y - g.r - 22, 26, String(summa(varld.last.map((s) => ({ varde: s.varde })))));
    }
  } else if (lage === "kor") {
    ritaKarta();
    ritaPedal("broms", bromsar());
    ritaPedal("gas", gasar() && !bromsar(), varld.x < 11);
  }
}

// ---------------------------------------------------------------------
//  Fingret. Man drar en sak från hyllan till taket. Saken hänger en bit
//  ovanför fingret, så att man ser den. Ett kort tryck på en sak i
//  hyllan vrider den ett kvarts varv.
// ---------------------------------------------------------------------
let finger = null, tangentGas = false, tangentBroms = false;
const pedaler = new Map();   // Vilket finger som står på vilken pedal
const nere = (vilken) => [...pedaler.values()].includes(vilken);
function gasar() { return tangentGas || nere("gas"); }
function bromsar() { return tangentBroms || nere("broms"); }
function slappAllt() { tangentGas = tangentBroms = false; pedaler.clear(); }
const traff = (e, k, extra) => Math.hypot(e.clientX - k.x, e.clientY - k.y) < k.r + (extra || 0);

// Ljudet får bara starta när man rör skärmen, och iPhone kräver att fingret lyfts
for (const typ of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(typ, () => ljud.start(), { capture: true });

duk.addEventListener("pointerdown", (e) => {
  if (pausad) return;
  // Under körningen är vänster halva broms och höger halva gas
  if (lage === "kor") { pedaler.set(e.pointerId, e.clientX < W / 2 ? "broms" : "gas"); return; }
  if (finger) return;
  finger = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, rort: 0, rulla0: rulla };
  try { duk.setPointerCapture(e.pointerId); } catch (fel) { /* Testverktyg har inga riktiga fingrar */ }
  if (lage !== "stopp") return;
  if (kanKora() && traff(e, pedal("gas"), 14)) { finger = null; kor(); pedaler.set(e.pointerId, "gas"); return; }
  if (kvarAttLasta > 0) finger.plats = hyllplatser().find((q) => q.h && traff(e, { x: q.x, y: q.y + 8, r: q.r }, 6));
});

const OVANFOR = 46;   // Så många bildpunkter ovanför fingret hänger saken
function varFingret() {
  const x = varld.x + (finger.x - skarmX(varld.x)) / kam.s, y = (skarmY(0) - finger.y + OVANFOR) / kam.s;
  return [Math.max(varld.x - 3.6, Math.min(varld.x + 3.6, x)), Math.max(0.7, y)];
}

duk.addEventListener("pointermove", (e) => {
  if (!finger || finger.id !== e.pointerId) return;
  finger.x = e.clientX;
  finger.y = e.clientY;
  finger.rort = Math.max(finger.rort, Math.hypot(finger.x - finger.x0, finger.y - finger.y0));
  if (lage === "byta") rulla = Math.max(0, Math.min(rullaMax, finger.rulla0 - (finger.y - finger.y0)));
  else if (lage === "stopp" && varld.hallen) varld.flytta(...varFingret());
  else if (lage === "stopp" && finger.plats && finger.rort > 10) {
    // Lyft ner saken från hyllan
    const { h, i } = finger.plats, [x, y] = varFingret();
    const sak = varld.laggTill(h.typ, x, y, h.vinkel);
    Object.assign(sak, { varde: h.varde, sh: h.sh, agare: h.sh && h.sh.namn, ny: true, hyllsak: h });
    varld.hall(sak, x, y);
    hylla[i] = null;
    kvarAttLasta--;
  }
});

function slapptFinger(e) {
  pedaler.delete(e.pointerId);
  if (!finger || finger.id !== e.pointerId) return;
  const f = finger;
  finger = null;
  if (pausad) return;
  const tryck = f.rort < 10 && e.type === "pointerup";
  if (lage === "byta") {
    if (!tryck) return;
    const r = f.y > topp + 84 && rutnat().find((q) => f.x > q.x && f.x < q.x + q.b && f.y > q.y && f.y < q.y + q.h);
    if (r && r.i >= 0) bytLass(r.i); else byt("stopp");
  } else if (lage === "stopp" && varld.hallen) {
    const sak = varld.hallen, { i, h } = f.plats || { i: hylla.indexOf(null), h: sak.hyllsak };
    if (f.y < topp + 185) {
      // Tillbaka på hyllan
      varld.taBort(sak);
      hylla[i] = h;
      kvarAttLasta++;
    } else {
      varld.slapp();
      hylla[i] = nySak();
      kan = true;
      skriv("kan", true);
      ljud.ton(400, 260, 0.08, 0.15);
    }
  } else if (lage === "stopp" && tryck) {
    const k = knappLage();
    if (f.plats) { f.plats.h.vinkel -= Math.PI / 2; ljud.ton(400, 520, 0.06, 0.12); }
    else if (traff(e, k.verkstad, 6)) visaVerkstad();
    else if (traff(e, k.byta, 6)) { sparaLasset(); rulla = 0; byt("byta"); }
  }
}
duk.addEventListener("pointerup", slapptFinger);
duk.addEventListener("pointercancel", slapptFinger);
duk.addEventListener("wheel", (e) => { if (lage === "byta") rulla = Math.max(0, Math.min(rullaMax, rulla + e.deltaY)); }, { passive: true });
document.addEventListener("contextmenu", (e) => e.preventDefault());

const GASTANGENTER = [" ", "ArrowRight", "ArrowUp"], BROMSTANGENTER = ["ArrowLeft", "ArrowDown"];
const rutaUppe = () => !$("kvitto").hidden || !$("verkstad").hidden || !$("namnmeny").hidden;
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || rutaUppe()) return;
  if (e.key === "Escape" || e.key === "p" || e.key === "P") { satPaus(!pausad); return; }
  if (BROMSTANGENTER.includes(e.key) && !pausad) { e.preventDefault(); tangentBroms = true; return; }
  if (!GASTANGENTER.includes(e.key) || e.repeat || pausad || e.target.tagName === "BUTTON") return;
  e.preventDefault();
  if (kanKora() && !varld.hallen) kor();
  tangentGas = true;
});
window.addEventListener("keyup", (e) => { if (GASTANGENTER.includes(e.key)) tangentGas = false; if (BROMSTANGENTER.includes(e.key)) tangentBroms = false; });

// ---- Paus och knappar -------------------------------------------------
function satPaus(pa) {
  if (lage !== "kor") pa = false;
  pausad = pa;
  slappAllt();
  $("pausmeny").hidden = !pa;
  if (pa) ljud.tystMotor();
  visaKnappar();
}
$("paus").addEventListener("click", () => satPaus(true));
$("fortsatt").addEventListener("click", () => satPaus(false));
$("hogtalare").addEventListener("click", () => {
  ljud.satt(!ljudPa);
  if (ljudPa) ljud.tuta();
  visaKnappar();
});
// Ger man upp är det man har tappat redan borta, och man får inga mynt för resan
$("lamna").addEventListener("click", () => { satPaus(false); inPaRastplatsen(); });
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
inPaRastplatsen();
requestAnimationFrame(bild);
