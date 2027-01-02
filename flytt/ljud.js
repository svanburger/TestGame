"use strict";

// ---------------------------------------------------------------------
//  LJUDEN. Filerna ligger i ljud/ och är gjorda med ElevenLabs.
//  Styrkan på varje ljud ändrar man här (1 = som filen är).
// ---------------------------------------------------------------------
const LJUD = {
  kapow: 0.9, kadisch: 0.9, skrammel: 0.7, piano: 0.8, ko: 0.9, bong: 0.7, glas: 0.7,
  boing: 0.7, vissla: 0.4, skrik: 0.3, tuta: 0.5, trist: 0.7, fanfar: 0.6, bonk: 0.5, mynt: 0.45,
  motor: 0.5, musik: 0.5,
};
// Musiken går runt mellan de här två sekunderna (12 takter, så att skarven inte hörs)
const MUSIKSLINGA = [1.06, 23.926];

// Saker som har ett eget ljud när de går i backen. De andra får något av de vanliga.
const KRASCHLJUD = { piano: "piano", ko: "ko", badkar: "bong", tvatt: "bong", kyl: "skrammel", tv: "glas", lampa: "glas", boll: "boing", bajamaja: "skrammel", snogubbe: "kapow" };
const VANLIGA = ["kapow", "kadisch", "skrammel"];
let senasteKrasch = 0;
function kraschljud(typ) {
  if (KRASCHLJUD[typ]) return KRASCHLJUD[typ];
  senasteKrasch = (senasteKrasch + 1) % VANLIGA.length;
  return VANLIGA[senasteKrasch];
}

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
  bitar: {},
  musikPa: las("musik", "pa") === "pa",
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
    if (a.state !== "running") a.resume().catch(() => {});
    this.motorVol = a.createGain();
    this.motorVol.gain.value = 0;
    this.motorVol.connect(this.ut);
    this.musikVol = a.createGain();
    this.musikVol.gain.value = 0;
    this.musikVol.connect(this.ut);
    for (const namn of Object.keys(LJUD)) this.hamta(namn);
  },
  async hamta(namn) {
    try {
      let data;
      if (window.LJUDDATA) data = Uint8Array.from(atob(LJUDDATA[namn]), (z) => z.charCodeAt(0)).buffer; // testsidan har ljuden inbakade
      else {
        const svar = await fetch("ljud/" + namn + ".mp3");
        if (!svar.ok) throw new Error(svar.status);
        data = await svar.arrayBuffer();
      }
      const bit_ = await new Promise((ja, nej) => this.ctx.decodeAudioData(data, ja, nej));
      this.bitar[namn] = bit_;
      if (namn === "motor") this.motor = this.slinga(bit_, 0.05, bit_.duration - 0.05, this.motorVol);
      if (namn === "musik") { this.slinga(bit_, ...MUSIKSLINGA, this.musikVol); this.musikStyrka(); }
    } catch (e) { console.warn("Ljudet " + namn + " gick inte att hämta", e); }
  },
  slinga(bit_, fran, till, vart) {
    const b = this.ctx.createBufferSource();
    b.buffer = bit_;
    b.loop = true;
    b.loopStart = fran;
    b.loopEnd = till;
    b.connect(vart);
    b.start(0, fran);
    return b;
  },
  // Spelar ett ljud. Tonen varierar lite, så att det inte låter likadant varje gång.
  spela(namn, styrka, ton) {
    if (!this.bitar[namn] || this.ctx.state !== "running") return;
    const b = this.ctx.createBufferSource(), g = this.ctx.createGain();
    b.buffer = this.bitar[namn];
    b.playbackRate.value = ton || 0.92 + Math.random() * 0.16;
    g.gain.value = LJUD[namn] * (styrka === undefined ? 1 : styrka);
    b.connect(g).connect(this.ut);
    b.start();
  },
  satt(pa) {
    ljudPa = pa;
    skriv("ljud", pa ? "pa" : "av");
    if (this.ctx) this.ut.gain.value = pa ? 1 : 0;
  },
  sattMusik(pa) {
    this.musikPa = pa;
    skriv("musik", pa ? "pa" : "av");
    this.musikStyrka();
  },
  // Musiken är svagare medan man kör, så att motorn och krascherna hörs
  musikStyrka(del) {
    if (del !== undefined) this.musikDel = del;
    if (this.ctx) this.musikVol.gain.setTargetAtTime(this.musikPa ? LJUD.musik * (this.musikDel === undefined ? 1 : this.musikDel) : 0, this.ctx.currentTime, 0.4);
  },
  brum(gas, fart) {
    if (!this.motor) return;
    const nu = this.ctx.currentTime;
    this.motor.playbackRate.setTargetAtTime(0.7 + Math.min(16, Math.abs(fart)) * 0.055 + gas * 0.2, nu, 0.1);
    this.motorVol.gain.setTargetAtTime(LJUD.motor * (0.4 + gas * 0.6), nu, 0.1);
  },
  tystMotor() { if (this.ctx) this.motorVol.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1); },
  duns(kraft) { this.spela("bonk", Math.min(1, kraft / 18)); },
  pling(n) { this.spela("mynt", 1, Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][n % 8] / 12) * 0.8); },
  fanfar() { this.spela("fanfar", 1, 1); },
  trist() { this.spela("trist", 1, 1); },
  skrik() { this.spela("skrik"); },
  tuta() { this.spela("tuta", 1, 1); },
  // Tyst när man byter till en annan app
  vila(pa) {
    if (!this.ctx) return;
    if (pa) { this.ctx.suspend().catch(() => {}); this.tyst.pause(); } else this.start();
  },
};
