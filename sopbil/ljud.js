// =====================================================================
//  LJUD – motor, tuta, arm och Börjes röst. Motorn och pipen räknas
//  fram i webbläsaren, rösten är färdiga ljudfiler i ljud/.
// =====================================================================
import {INLAST, MANUS} from './manus.js';
let c, ut, ljudVol, musikVol, tal = null, motor, motorVol, arm, armVol, radioVol, brusbuf, mork, radio, tyst, armK = 0, knarrTid = 0;
const klipp = {}, MUSIK = 1.2, UNDERTAL = .14; // radions styrka när reglaget står på max, och när någon pratar
export const REPLIKER = {
  'hoppa-in': 'Hoppa in. Dä ä tisdag.', 'jo-da-gick': 'Jo. Dä gick.', 'int-bra': 'Int bra. Men dä gick.',
  'missa-tunna': 'Du missa tunna. Men du skrämde\'na.', 'ett-varv-till': 'Ta ett varv till. Ja ha börja trivas.', 'int-brattom': 'Sopor ha int bråttom. Dom ä redan slängd.',
  farger: 'Titta på färgen. Brunt kärl i brunt fack. Blått i blått. Svårare än så ä dä int.', pant: 'Burkar på vägen. Dä ä pant. Kör över dom.', pant2: 'Dä blir te bensin.',
};
// Växeln läser skylten när facken byter plats (omorg-0.mp3 och så vidare)
export const OMORG = ['Facken byter plats. Titta var din färg hamnar.', 'Facken byter plats igen. Den förra var tydligen ett förslag.', 'Facken byter plats, efter önskemål från ingen.'];
export const hamtaRoster = () => Promise.all([...Object.keys(REPLIKER), ...OMORG.map((_, i) => 'omorg-' + i)].map(async n => { klipp[n] = await fetch(`ljud/${n}.mp3`).then(r => r.arrayBuffer()).catch(() => null); }));

// Volymen går genom Web Audio, eftersom iPhone inte låter webbsidor ändra volymen på en ljudspelare
let nivaer = {ljud: 1, musik: .7};
export function volym(n) { nivaer = n; if (!c) return; ljudVol.gain.setTargetAtTime(n.ljud ** 1.6, c.currentTime, .03); musikVol.gain.setTargetAtTime(n.musik ** 1.6, c.currentTime, .03); }
const vol = (v, till) => { const g = c.createGain(); g.gain.value = v; if (till) g.connect(till); return g; };
export async function starta() {
  // iPhone: utan det här tystnar spelet när telefonen står på ljudlöst
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  if (!tyst) { tyst = new Audio('ljud/tyst.mp3'); tyst.loop = true; } tyst.play().catch(() => {});
  if (c) return c.resume();
  c = new (window.AudioContext || window.webkitAudioContext)(); c.resume(); ut = c.createDynamicsCompressor(); ljudVol = c.createGain(); musikVol = c.createGain(); volym(nivaer);
  const tak = c.createDynamicsCompressor(); tak.threshold.value = -3; tak.knee.value = 0; tak.ratio.value = 20; tak.attack.value = .002; tak.release.value = .15; tak.connect(c.destination); // så att hög musik och röst ihop inte spricker
  ut.connect(ljudVol).connect(tak); musikVol.connect(tak);
  brusbuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = brusbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const lag = c.createBiquadFilter(); lag.type = 'lowpass'; lag.frequency.value = 190; motorVol = vol(0, ut); lag.connect(motorVol);
  motor = [1, 1.51, .5].map((k, i) => { const o = c.createOscillator(); o.type = i === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = 40 * k; o.connect(vol(i === 1 ? .25 : .5, lag)); o.start(); return [o, k]; });
  // Hydrauliken är bara brus: mullrande olja längst ner och ett strömmande sus ovanpå. Ingen ton.
  mork = c.createBuffer(1, c.sampleRate * 3, c.sampleRate); { const m = mork.getChannelData(0); let v = 0; for (let i = 0; i < m.length; i++) { v = (v + .02 * (Math.random() * 2 - 1)) / 1.02; m[i] = v * 3.5 * Math.min(1, i / 4000, (m.length - i) / 4000 + .15); } }
  armVol = vol(0, ut); const kalla = (buf, typ, f, q, v) => { const n = c.createBufferSource(); n.buffer = buf; n.loop = true; const b = c.createBiquadFilter(); b.type = typ; b.frequency.value = f; b.Q.value = q; n.connect(b).connect(vol(v, armVol)); n.start(0, Math.random()); return b; };
  kalla(mork, 'lowpass', 190, .7, 1.5); arm = kalla(brusbuf, 'bandpass', 1100, .6, .10); kalla(mork, 'bandpass', 520, 1.2, .9);
  radioVol = vol(MUSIK, musikVol);
  await Promise.all(Object.entries(klipp).map(async ([n, b]) => { if (b) klipp[n] = await c.decodeAudioData(b).catch(() => null); }));
}
// Webbläsaren kan stänga av ljudet när som helst. Varje tryck på skärmen väcker det igen.
export const vack = () => { if (c && c.state !== 'running') { c.resume(); tyst?.play().catch(() => {}); if (radio?.spelar) radio.play().catch(() => {}); } };
export const status = () => !c ? 'inte startat' : c.state === 'running' ? 'på' : 'stoppat, tryck på skärmen';
export const paus = p => { if (c) p ? c.suspend() : c.resume(); if (radio) p ? radio.pause() : radio.spelar && radio.play().catch(() => {}); };
export function fart(v, gas) { if (!c) return; motorV = v; motorGas = gas; last(); }
export function armljud(k) {
  if (!c) return; const t = c.currentTime; armVol.gain.setTargetAtTime(k > .04 ? .14 + k * .3 : 0, t, k > armK ? .05 : .12); arm.frequency.setTargetAtTime(700 + k * 900, t, .15);
  if (k > .25 && armK <= .25) brus(.13, 2600, .07, .7);                       // ventilen öppnar
  if (k < .1 && armK >= .1) { brus(.3, 3400, .09, .6); knarr(.5); }           // tryck som släpps, och armen gungar till
  if (k > .5 && t > knarrTid) { knarr(.3 + Math.random() * .4); knarrTid = t + .7 + Math.random() * 1.8; }
  if (k !== armK) { armK = k; last(); }
}
let motorV = 0, motorGas = 0;
const last = () => { const t = c.currentTime, f = 38 + Math.abs(motorV) * 7 + armK * 9; for (const [o, k] of motor) o.frequency.setTargetAtTime(f * k, t, .18); motorVol.gain.setTargetAtTime(.1 + Math.abs(motorGas) * .09 + armK * .05, t, .2); };
// Metall som knarrar: brus genom några smala filter som inte stämmer med varandra
const metall = (fs, tid, v, dt = 0) => { const t = c.currentTime + dt; for (const [f, k] of fs) { const s = c.createBufferSource(); s.buffer = brusbuf; const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f * (.97 + Math.random() * .06); b.Q.value = 38; const g = vol(0, ut); g.gain.setValueAtTime(v * k, t); g.gain.exponentialRampToValueAtTime(.0005, t + tid * (.6 + k * .4)); s.connect(b).connect(g); s.start(t, Math.random() * .5); s.stop(t + tid); } };
export const knarr = v => { if (!c) return; const f = 210 + Math.random() * 160; for (let i = 0; i < 4; i++) metall([[f * (1 + i * .03), 1], [f * 2.76, .4]], .07, v * .9, i * .035 + Math.random() * .02); };
export function brus(tid, f, v, q = 1) { if (!c) return; const s = c.createBufferSource(); s.buffer = brusbuf; const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = vol(v, ut); g.gain.setValueAtTime(v, c.currentTime); g.gain.exponentialRampToValueAtTime(.0008, c.currentTime + tid); s.connect(b).connect(g); s.start(0, Math.random() * .4); s.stop(c.currentTime + tid); }
export function ton(f, tid, v, typ = 'sine', da = 0) { if (!c) return; const o = c.createOscillator(), t = c.currentTime + da; o.type = typ; o.frequency.value = f; const g = vol(0, ut); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setValueAtTime(v, t + tid - .04); g.gain.linearRampToValueAtTime(0, t + tid); o.connect(g); o.start(t); o.stop(t + tid); }
// En ton som klingar av, som en klocka
const pling = (f, tid, v, da = 0, typ = 'sine') => { if (!c) return; const o = c.createOscillator(), t = c.currentTime + da, g = vol(0, ut); o.type = typ; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + tid); o.connect(g); o.start(t); o.stop(t + tid); };
// Något man slår på. Varje material har sina egna övertoner: [gånger grundtonen, styrka, hur länge den klingar]
const AMNE = {
  tra: {toner: [[1, 1, 1], [3.93, .32, .32], [9.4, .1, .12]], klubba: [1400, .5, .016]},
  metall: {toner: [[1, .8, 1], [1.006, .4, .9], [2.76, .5, .6], [5.4, .3, .35], [8.93, .16, .2]], klubba: [4200, .55, .02]},
  glas: {toner: [[1, .8, 1], [1.62, .5, .7], [2.32, .55, .8], [3.9, .3, .45], [5.1, .2, .3]], klubba: [6500, .8, .014]},
};
const sla = (amne, f, tid, v, da = 0) => {
  if (!c) return; const t = c.currentTime + da, {toner, klubba: [kf, kv, kt]} = AMNE[amne];
  for (const [k, st, l] of toner) { if (f * k > 15000) continue; const o = c.createOscillator(), g = vol(0, ut), slut = t + Math.max(.03, tid * l); o.frequency.value = f * k * (.998 + Math.random() * .004); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * st, t + .002); g.gain.exponentialRampToValueAtTime(.0004, slut); o.connect(g); o.start(t); o.stop(slut + .01); }
  const n = c.createBufferSource(), q = c.createBiquadFilter(), g = vol(0, ut); n.buffer = brusbuf; q.type = 'bandpass'; q.frequency.value = kf; q.Q.value = .8; g.gain.setValueAtTime(v * kv, t); g.gain.exponentialRampToValueAtTime(.0004, t + kt * 2.5); n.connect(q).connect(g); n.start(t, Math.random() * .8); n.stop(t + kt * 3);
};
// En strupe: djur, rapar och sådant man inte pratar om. hojd = [[när (0 till 1), tonhöjd], ...], mun = [[från, till, smalhet, styrka], ...]
// hes och takt = hur mycket och hur fort rösten skrovlar, oppnar = munnen börjar stängd, luft = hur mycket det pyser
const strupe = (da, hojd, tid, v, mun, {hes = .4, takt = 60, oppnar = 0, luft = .05, darr = .012} = {}) => {
  if (!c) return; const t = c.currentTime + da, slut = t + tid, sh = c.createWaveShaper(), skrov = vol(1 - hes * .4, null), lp = c.createBiquadFilter(), g = vol(0, ut); sh.curve = trattkurva();
  const brusa = (hz, styrka, till) => { const n = c.createBufferSource(), l = c.createBiquadFilter(); n.buffer = brusbuf; n.loop = true; l.type = 'lowpass'; l.frequency.value = hz; n.connect(l).connect(vol(styrka, till)); n.start(t, Math.random() * .5); n.stop(slut + .05); };
  for (const [k, typ, st] of [[1, 'sawtooth', .7], [1.007, 'square', .3]]) { const o = c.createOscillator(); o.type = typ; o.frequency.setValueAtTime(hojd[0][1] * k, t); for (const [nar, f] of hojd.slice(1)) o.frequency.exponentialRampToValueAtTime(f * k, t + nar * tid); brusa(14, hojd[0][1] * darr * 12, o.frequency); o.connect(vol(st, sh)); o.start(t); o.stop(slut + .05); }
  sh.connect(skrov); brusa(takt, hes * 55 / Math.sqrt(takt), skrov.gain); brusa(5000, luft, skrov);
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(oppnar ? 320 : 7000, t); if (oppnar) { lp.frequency.setValueAtTime(320, t + tid * oppnar * .5); lp.frequency.exponentialRampToValueAtTime(5000, t + tid * oppnar); lp.frequency.setValueAtTime(5000, t + tid * .72); lp.frequency.exponentialRampToValueAtTime(420, slut); }
  for (const [fran, till, q, st] of mun) { const m = c.createBiquadFilter(); m.type = 'bandpass'; m.Q.value = q; m.frequency.setValueAtTime(fran, t); m.frequency.linearRampToValueAtTime(till, slut); skrov.connect(m).connect(vol(st, lp)); }
  lp.connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.05, tid * .15)); g.gain.setValueAtTime(v, t + tid * .72); g.gain.linearRampToValueAtTime(0, slut);
};
const rapa = (da = 0, v = .7) => strupe(da, [[0, 70], [.25, 98], [.7, 80], [1, 52]], .62, v, [[420, 560, 2, 1.4], [900, 820, 4, .9], [2300, 2100, 5, .35]], {hes: .95, takt: 42, luft: .12, darr: .05});
export const klirr = () => { for (let i = 0; i < 4; i++) sla('glas', 1700 + Math.random() * 1500, .35, .05, i * .045 + Math.random() * .02); };
export const kyrkklocka = lag => { for (const [k, v] of [[.5, .5], [1, 1], [1.19, .55], [1.5, .4], [2, .45], [2.6, .2]]) pling((lag ? 330 : 392) * k, 2.6 / Math.sqrt(k), .075 * v); };
export const applad = (tid = 1.6, v = .13) => { for (let i = 0; i < tid * 34; i++) setTimeout(() => brus(.05, 1100 + Math.random() * 1500, v * (.5 + Math.random() * .5) * (1 - i / (tid * 40)), 1.3), i * 1000 / 34 + Math.random() * 30); };
export const kassa = () => { sla('metall', 1319, .4, .07); sla('metall', 1760, .9, .09, .09); brus(.05, 3800, .1, 2); };
export const smack = () => { brus(.05, 900, .4, 1); sla('tra', 620, .16, .14, .02); };
// Ett blåsinstrument med riktig luft: varje ton är två tungor som inte stämmer helt. De tar sats underifrån,
// pressas genom en tratt (mättnad och ett filter som öppnar sig) och sjunker lite när luften tar slut.
let tratt = null; const trattkurva = () => { if (!tratt) { tratt = new Float32Array(513); for (let i = 0; i < 513; i++) tratt[i] = Math.tanh((i / 256 - 1) * 2.4); } return tratt; };
const blas = (toner, tid, v, {da = 0, tak = 2400, sats = .06, fall = .04, vib = 0, klang = 900} = {}) => {
  if (toner.length > 1) return toner.forEach(f => blas([f], tid, v * (.42 + .3 / toner.length), {da, tak, sats, fall, vib, klang})); // ett horn för varje ton
  const t = c.currentTime + da, slut = t + tid, in1 = vol(1, null), sh = c.createWaveShaper(), lp = c.createBiquadFilter(), pk = c.createBiquadFilter(), hp = c.createBiquadFilter(), g = vol(0, ut);
  sh.curve = trattkurva(); sh.oversample = '2x'; lp.type = 'lowpass'; lp.Q.value = .6; pk.type = 'peaking'; pk.frequency.value = klang; pk.gain.value = 6; pk.Q.value = .9; hp.type = 'highpass'; hp.frequency.value = 90;
  lp.frequency.setValueAtTime(tak * .25, t); lp.frequency.exponentialRampToValueAtTime(tak, t + sats * 1.4); lp.frequency.setValueAtTime(tak, slut - .04); lp.frequency.exponentialRampToValueAtTime(tak * .3, slut + .1);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + sats * .8); g.gain.setTargetAtTime(v * .82, t + sats, .12); g.gain.setTargetAtTime(0, slut, .035);
  const f = toner[0]; for (const [k, st] of [[.9965, .6], [1.0035, .6], [.5, .22]]) {
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * k * .93, t); o.frequency.exponentialRampToValueAtTime(f * k, t + sats); o.frequency.setValueAtTime(f * k, slut); o.frequency.exponentialRampToValueAtTime(f * k * (1 - fall), slut + .14);
    if (vib) { const l = c.createOscillator(), d = vol(f * k * vib, null); l.frequency.value = 5.5; l.connect(d).connect(o.frequency); l.start(t + .15); l.stop(slut + .2); }
    o.connect(vol(st, in1)); o.start(t); o.stop(slut + .2);
  }
  in1.connect(sh).connect(lp).connect(pk).connect(hp).connect(g);
  const n = c.createBufferSource(), nb = c.createBiquadFilter(), ng = vol(0, g); n.buffer = brusbuf; n.loop = true; nb.type = 'bandpass'; nb.frequency.value = 1700; nb.Q.value = .7; // luften som pyser
  ng.gain.setValueAtTime(.22, t); ng.gain.setTargetAtTime(.035, t + sats * .5, .05); n.connect(nb).connect(ng); n.start(t, .2); n.stop(slut + .2);
};
// Tutorna. Nyckeln är samma som i affar.js.
const TUT = {
  vanlig: () => { blas([233, 294], .13, .34); blas([233, 294], .52, .36, {da: .24}); },
  fanfar: () => [[392, 0, .08], [523, .12, .08], [659, .24, .08], [784, .36, .2], [659, .62, .08], [784, .74, .5]].forEach(([f, d, l]) => blas([f, f / 2], l, .3, {da: d, tak: 3400, sats: .03, klang: 1300, vib: l > .4 ? .006 : 0})),
  klocka: () => { pling(784, 1.6, .16); pling(1568, 1, .05); pling(1047, 1.8, .15, .28); pling(2094, 1, .04, .28); },
  tuba: () => { for (const [f, d, l] of [[116.5, 0, .2], [87.3, .28, .2], [116.5, .56, .5]]) blas([f], l, .46, {da: d, tak: 900, sats: .05, klang: 420, vib: l > .4 ? .006 : 0}); },
  horn: () => { blas([110], .3, .4, {tak: 1000, sats: .12, klang: 480}); blas([165, 110], 1, .44, {da: .4, tak: 1500, sats: .14, klang: 560, vib: .008}); },
  ko: () => strupe(0, [[0, 118], [.3, 165], [.65, 150], [1, 92]], 1.5, .55, [[300, 420, 2.5, 1.6], [720, 900, 4, .8], [2300, 2200, 5, .25]], {hes: .3, takt: 50, oppnar: .3}),
  anka: () => [[0, .17, 1], [.24, .15, .85], [.44, .14, .7], [.62, .13, .55]].forEach(([d, l, v]) => strupe(d, [[0, 215], [.2, 262], [1, 178]], l, .85 * v, [[800, 640, 3, .7], [1500, 1250, 6, 1.6], [2700, 2500, 6, .9]], {hes: .55, takt: 110})),
  asna: () => [0, .74].forEach(d => { strupe(d, [[0, 420], [.5, 640], [1, 560]], .27, .3, [[500, 520, 2, .7], [1900, 2200, 5, 1.2]], {hes: .5, takt: 90, luft: .5}); strupe(d + .31, [[0, 262], [.3, 235], [1, 165]], .4, .55, [[620, 560, 2.5, 1.4], [1080, 980, 4, 1.1], [2500, 2400, 5, .4]], {hes: .75, takt: 60}); }),
  skepp: () => blas([110, 146.8, 185], 1.4, .46, {tak: 1000, sats: .22, klang: 420, fall: .06}),
  glassbil: () => [659, 784, 988, 784, 880, 784, 659].forEach((f, i) => pling(f, .35, .12, i * .15, 'triangle')),
  prutt: () => { strupe(0, [[0, 92], [.3, 118], [1, 58]], .7, .95, [[240, 200, 1.2, 1.6], [640, 420, 2, .9], [1500, 1200, 2, .25]], {hes: 1, takt: 34, luft: .1, darr: .06}); strupe(.76, [[0, 78], [1, 64]], .2, .7, [[230, 200, 1.2, 1.5], [560, 480, 2, .7]], {hes: 1, takt: 30, darr: .06}); },
  rap: () => rapa(),
  forlat: () => { for (const d of [0, .44]) { strupe(d, [[0, 300], [1, 262]], .16, .15, [[480, 500, 4, 1.3], [1500, 1400, 6, .7]], {hes: .12, luft: .04}); strupe(d + .17, [[0, 262], [1, 196]], .22, .16, [[480, 430, 4, 1.4], [820, 760, 6, .7]], {hes: .12, luft: .04}); } },
};
// Allt går genom en egen kanal med lite eko från husen. Tutar man igen tystnar den förra, så att det inte blir gröt.
let gata = null, forraTut = null;
const ekoljud = () => { const n = Math.floor(c.sampleRate * .7), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let m = 0; for (let i = 0; i < n; i++) { m += .35 * ((Math.random() * 2 - 1) - m); d[i] = i < c.sampleRate * .025 ? 0 : m * Math.exp(-i / (c.sampleRate * .13)); } } return b; };
const pagatan = (spelar, ny = 1) => {
  const forr = ut; if (!gata) { gata = c.createConvolver(); gata.buffer = ekoljud(); gata.connect(vol(.55, ut)); }
  const kanal = ut = vol(ny, forr); kanal.connect(gata); setTimeout(() => kanal.disconnect(), 4500); try { spelar(); } finally { ut = forr; } return kanal;
};
export const tutaMed = (typ, svagt) => {
  if (!c) return; forraTut?.gain.setTargetAtTime(0, c.currentTime, .02);
  forraTut = pagatan(() => { if (svagt) { for (const d of [0, .22]) blas([233, 294], .1, .07, {da: d, tak: 900}); } else (TUT[typ] || TUT.vanlig)(); }, .8);
};
export const duns = () => { if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = vol(0, ut); o.frequency.setValueAtTime(105, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(.42, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g); o.start(t); o.stop(t + .24); brus(.06, 1500, .3, .5); metall([[340, 1], [927, .7], [1810, .45], [2990, .25]], .32, 1.5); };
export const skrammel = () => { for (let i = 0; i < 7; i++) setTimeout(() => brus(.09 + Math.random() * .1, 500 + Math.random() * 2600, .35, 3), i * 70 + Math.random() * 40); };
export const poangljud = bra => (bra ? [523, 659, 784, 1047] : [523, 659]).forEach((f, i, a) => { sla('tra', f, .42, .2, i * .08); if (bra && i === a.length - 1) sla('metall', f * 2, .8, .035, i * .08); });
// Spelar en replik och sänker radion under tiden. Bara en röst i taget. Svarar med längden i sekunder.
function spela(b, v, dorr) {
  tystna(); const t = c.currentTime, k = c.createBufferSource(), g = vol(v, ut); k.buffer = b;
  if (dorr) { const d = c.createBiquadFilter(); d.type = 'lowpass'; d.frequency.value = 2400; k.connect(d); d.connect(g); } else k.connect(g); // som genom en dörr
  k.start(); tal = {k, g, slut: t + b.duration, b, fran: t, topp: .05};
  const r = radioVol.gain; r.cancelScheduledValues(t); r.setTargetAtTime(UNDERTAL, t, .1); r.setTargetAtTime(MUSIK, t + b.duration, .4); return b.duration;
}
export function tystna() { if (!tal || !c) return; const t = c.currentTime; if (tal.slut > t) { tal.g.gain.setTargetAtTime(0, t, .03); tal.k.stop(t + .15); const r = radioVol.gain; r.cancelScheduledValues(t); r.setTargetAtTime(MUSIK, t, .3); } tal = null; }
// Hur starkt rösten låter just nu (0 till 1) och hur ljust (andel nollgenomgångar), eller -1 när ingen pratar.
// Läses direkt ur ljudklippet, så ljudkedjan (och iPhone) påverkas inte alls. Används av figurernas munnar.
const niva = [-1, 0];
export function rostniva() {
  if (!c || !tal || tal.slut <= c.currentTime) { niva[0] = -1; return niva; }
  const d = tal.b.getChannelData(0), s = tal.b.sampleRate, i0 = Math.floor((c.currentTime - tal.fran) * s), n = Math.floor(s * .03); let e = 0, z = 0, m = 0;
  for (let i = Math.max(0, i0), slut = Math.min(d.length - 1, i0 + n); i < slut; i += 2) { e += d[i] * d[i]; if (d[i] * d[i + 1] < 0) z++; m++; }
  e = m ? Math.sqrt(e / m) : 0; tal.topp = Math.max(tal.topp, e); niva[0] = e / tal.topp; niva[1] = m ? z / m : 0; return niva;
}
export const talar = () => !!(c && tal && tal.slut > c.currentTime);
export function prata(n) { const b = klipp[n]; return c && b instanceof AudioBuffer ? spela(b, 1.1) : 2.6; }
// Växelns repliker om soporna hämtas när gatan väljs, så att starten inte blir tyngre
const sopklipp = {};
export const hamtaSopor = namn => { for (const n of namn) if (!('sopor/' + n in MANUS) || INLAST.has('sopor/' + n)) sopklipp[n] ??= fetch(`ljud/sopor/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); };
// Introts repliker. Svarar med längden, eller 0 om rösten inte kan höras.
const introklipp = {};
// Gerd och de som bor i husen. Svarar med längden, eller 0 om någon annan pratar eller rösten saknas.
const gatklipp = {};
export const hamtaGatan = namn => { for (const n of namn) gatklipp[n] ??= fetch(`ljud/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); };
export async function prataGatan(n, giltig) {
  if (!c || talar()) return 0; let b = await gatklipp[n]; if (b instanceof ArrayBuffer) { b = await c.decodeAudioData(b).catch(() => null); gatklipp[n] = Promise.resolve(b); }
  return b && giltig() && !talar() ? spela(b, 1.15, n.startsWith('hus')) : 0;
}
export const hamtaIntroljud = namn => Promise.all(namn.map(async n => { introklipp[n] ??= await fetch(`ljud/intro/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); }));
export const tolkaIntroljud = () => Promise.all(Object.keys(introklipp).map(async n => { const b = introklipp[n]; if (c && b instanceof ArrayBuffer) introklipp[n] = await c.decodeAudioData(b).catch(() => null); }));
export const prataIntro = n => { const b = introklipp[n]; return c && b instanceof AudioBuffer ? spela(b, 1.2) : 0; };
// Repliker ur manus.js: hämtas bara om de är inlästa. Annars visar spelet texten.
export const hamtaManus = namn => hamtaGatan(namn.filter(n => INLAST.has(n)));
export const hamtaFilmljud = namn => Promise.all(namn.filter(n => INLAST.has(n)).map(async n => { introklipp[n] ??= await fetch(`ljud/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); }));
export async function prataSopa(n, giltig) {
  if (!c) return 0; let b = await sopklipp[n]; if (b instanceof ArrayBuffer) { b = await c.decodeAudioData(b).catch(() => null); sopklipp[n] = Promise.resolve(b); } return b && giltig() ? spela(b, 1.15) : 0;
}
export const LATAR = [['plats-for-en-till', 'Ett kärl till'], ['slap', 'Kärlek är som ett släp'], ['tut-tut', 'Tut tut, klockan är sju'], ['handlaggningstid', 'Normal handläggningstid'], ['alla-ar-chefer-nu', 'Alla är chefer nu'], ['en-gas-i-rondellen', 'En gås i rondellen'], ['manen-gar-pa-ta', 'Månen går på tå'], ['sopor-i-solen', 'Sopor i solen'], ['allt-ar-i-ordning', 'Allt är i ordning'], ['alla-har-samma-vita-hatt', 'Alla har samma vita hatt'], ['da-gick', 'Dä gick'], ['tva-kronor', 'Fel fack'], ['taxan-hojs', 'Taxan höjs'], ['grovsopor', 'Grovsopor'], ['jag-yrkar-bifall', 'Jag yrkar bifall'], ['vi-sjunger-anda', 'Vi sjunger ändå']];
// iPhone låter bara en spelare starta av sig själv om den redan har startats av ett tryck. Därför väcks radion tyst när introt börjar.
const gorRadio = () => { if (!radio) { radio = new Audio(); c.createMediaElementSource(radio).connect(radioVol); } };
export const vackRadio = () => { gorRadio(); radio.src = 'ljud/tyst.mp3'; radio.play().catch(() => {}); };
// nr = vilken låt, -1 = av. nasta() körs när låten är slut.
export function spelaLat(nr, nasta) {
  gorRadio(); radio.onended = () => nasta(); radio.onerror = null;
  radio.spelar = nr >= 0; if (nr < 0) return radio.pause(); radio.src = `ljud/lat-${LATAR[nr][0]}.mp3`; radio.play().catch(() => {});
}
// Kommunsången i finalen
export const sang = () => spelaLat(LATAR.findIndex(l => l[0] === 'vi-sjunger-anda'), () => {});
// Radio Fjärhällas jinglar, jingel-1.mp3 till jingel-5.mp3. Går jinglen inte att hämta fortsätter radion direkt.
let jingel = 1 + Math.floor(Math.random() * 5);
export function spelaJingel(sen) {
  gorRadio(); jingel = (jingel + Math.floor(Math.random() * 4)) % 5 + 1; /* aldrig samma två gånger i rad */ radio.onended = radio.onerror = () => { radio.onended = radio.onerror = null; sen(); };
  radio.spelar = true; radio.src = `ljud/jingel-${jingel}.mp3`; radio.play().catch(() => {}); return jingel;
}
// När något går sönder: löv prasslar, glas klirrar, trä knakar och papper fladdrar
export const kras = (typ, stor = false, v = 1) => {
  if (typ === 'lov' || typ === 'brev' || typ === 'sno') for (let i = 0; i < 3; i++) setTimeout(() => brus(.16, typ === 'sno' ? 900 : 2600 + Math.random() * 1500, .3 * v, .8), i * 60);
  if (typ === 'glas') for (let i = 0; i < 5; i++) sla('glas', 1500 + Math.random() * 1900, .4, .06 * v, i * .05 + Math.random() * .03);
  if (typ === 'tra' || stor) for (let i = 0; i < 4; i++) setTimeout(() => brus(.06, 350 + Math.random() * 700, .5 * v, 4), i * 55);
  if (v === 1) duns();
};
// En gås: rösten börjar lågt, bryts upp i ett HONK och sjunker. Strupen är hes och näbben ger klangen.
const honk = (da, f, tid, v) => {
  const t = c.currentTime + da, o = c.createOscillator(), o2 = c.createOscillator(), sh = c.createWaveShaper(), hes = vol(.75, null), g = vol(0, ut), brott = t + tid * .24;
  for (const [x, k, typ] of [[o, 1, 'sawtooth'], [o2, 1.008, 'square']]) { x.type = typ; x.frequency.setValueAtTime(f * .62 * k, t); x.frequency.linearRampToValueAtTime(f * .7 * k, brott - .012); x.frequency.exponentialRampToValueAtTime(f * 1.08 * k, brott + .012); x.frequency.linearRampToValueAtTime(f * k, t + tid * .6); x.frequency.exponentialRampToValueAtTime(f * .74 * k, t + tid); }
  sh.curve = trattkurva(); o.connect(vol(.7, sh)); o2.connect(vol(.35, sh)); sh.connect(hes);
  const n = c.createBufferSource(), nl = c.createBiquadFilter(), nd = vol(1.5, hes.gain); n.buffer = brusbuf; n.loop = true; nl.type = 'lowpass'; nl.frequency.value = 95; n.connect(nl).connect(nd); n.start(t, Math.random() * .5); n.stop(t + tid + .05);
  for (const [fr, q, st] of [[520, 1.6, .5], [1150, 4, 1.5], [1850, 5, .9], [3000, 5, .4]]) { const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr * (.96 + f / 11000); bp.Q.value = q; hes.connect(bp).connect(vol(st, g)); }
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .4, t + .02); g.gain.setValueAtTime(v * .4, brott - .01); g.gain.linearRampToValueAtTime(v, brott + .02); g.gain.setValueAtTime(v, t + tid * .65); g.gain.exponentialRampToValueAtTime(.001, t + tid); for (const x of [o, o2]) { x.start(t); x.stop(t + tid + .02); }
};
// Vingar: luft som pressas undan, tätt i början och glesare när gåsen kommer upp
const vingar = da => { let d = da; for (let i = 0; i < 11; i++) { const t = c.currentTime + d, n = c.createBufferSource(), l = c.createBiquadFilter(), g = vol(0, ut), v = .5 * (1 - i / 13); n.buffer = brusbuf; l.type = 'lowpass'; l.frequency.setValueAtTime(1500, t); l.frequency.exponentialRampToValueAtTime(260, t + .08); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .018); g.gain.exponentialRampToValueAtTime(.001, t + .09); n.connect(l).connect(g); n.start(t, Math.random() * .8); n.stop(t + .1); d += .085 + i * .006; } };
// flyger = en gås som far ut ur ett kärl, annars några stycken på vägen. da = vänta så länge, till exempel på tutan
export const snatter = (flyger = false, da = 0) => { if (!c) return; pagatan(() => { const h = () => .95 + Math.random() * .1; if (flyger) { vingar(da); honk(da + .04, 500 * h(), .3, .62); honk(da + .42, 540 * h(), .24, .55); honk(da + .74, 480 * h(), .34, .42); } else for (const [d, f, l] of [[0, 480, .28], [.2, 610, .2], [.4, 520, .26], [.56, 430, .3]]) honk(da + d, f * h(), l, .42); }); };
export const plopp = n => sla('tra', 500 * Math.pow(2, Math.min(n, 14) / 12), .34, .3);
export const pant = () => { sla('metall', 988, .16, .11); sla('metall', 1319, .4, .11, .07); if (c) metall([[2350, 1], [3900, .8]], .16, .5, .01); }; // en burk som kläms ihop
export const klonk = () => { if (!c) return; metall([[430, 1], [1130, .8], [2140, .5]], .22, 2.2); sla('metall', 392, .3, .07); brus(.03, 700, .3, 1); }; // klon tar tag
export const fel = () => { if (!c) return; blas([155.6], .2, .13, {tak: 850, sats: .05, klang: 420, fall: .03}); blas([116.5], .5, .14, {da: .27, tak: 700, sats: .07, klang: 380, fall: .2, vib: .012}); }; // en trött tuba
export const rap = () => rapa(0, .5); // facket mår inte bra
export const bilhorn = () => { if (c) pagatan(() => { for (const d of [0, .2]) blas([415, 523], .11, .075, {da: d, tak: 3000, sats: .02, klang: 1500}); }); };
export const billarm = () => { if (c) pagatan(() => { for (let i = 0; i < 6; i++) blas([370, 466], .13, .05, {da: .3 + i * .27, tak: 2800, sats: .02, klang: 1400}); }); };
