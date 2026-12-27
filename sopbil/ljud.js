// =====================================================================
//  LJUD – motor, tuta, arm och Börjes röst. Motorn och pipen räknas
//  fram i webbläsaren, rösten är färdiga ljudfiler i ljud/.
// =====================================================================
let c, ut, motor, motorVol, arm, armVol, radioVol, brusbuf, radio;
const klipp = {};
export const REPLIKER = {
  'hoppa-in': 'Hoppa in. Dä ä tisdag.', 'jo-da-gick': 'Jo. Dä gick.', 'int-bra': 'Int bra. Men dä gick.',
  'missa-tunna': 'Du missa tunna. Men du skrämde\'na.', 'ett-varv-till': 'Ta ett varv till. Ja ha börja trivas.', 'int-brattom': 'Sopor ha int bråttom. Dom ä redan slängd.',
};
export const hamtaRoster = () => Promise.all(Object.keys(REPLIKER).map(async n => { klipp[n] = await fetch(`ljud/${n}.mp3`).then(r => r.arrayBuffer()).catch(() => null); }));

const vol = (v, till) => { const g = c.createGain(); g.gain.value = v; g.connect(till); return g; };
export async function starta() {
  if (c) return c.resume();
  c = new (window.AudioContext || window.webkitAudioContext)(); c.resume(); ut = c.createDynamicsCompressor(); ut.connect(c.destination);
  brusbuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = brusbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const lag = c.createBiquadFilter(); lag.type = 'lowpass'; lag.frequency.value = 260; motorVol = vol(0, ut); lag.connect(motorVol);
  motor = [1, 1.51, .5].map((k, i) => { const o = c.createOscillator(); o.type = i === 1 ? 'square' : 'sawtooth'; o.frequency.value = 40 * k; o.connect(vol(i === 1 ? .25 : .5, lag)); o.start(); return [o, k]; });
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 2; armVol = vol(0, ut); bp.connect(armVol);
  arm = c.createOscillator(); arm.type = 'sawtooth'; arm.frequency.value = 300; arm.connect(bp); arm.start();
  radioVol = vol(.16, ut);
  await Promise.all(Object.entries(klipp).map(async ([n, b]) => { if (b) klipp[n] = await c.decodeAudioData(b).catch(() => null); }));
}
export const paus = p => { if (c) p ? c.suspend() : c.resume(); if (radio) p ? radio.pause() : radio.spelar && radio.play().catch(() => {}); };
export function fart(v, gas) { if (!c) return; const f = 38 + Math.abs(v) * 7; for (const [o, k] of motor) o.frequency.setTargetAtTime(f * k, c.currentTime, .12); motorVol.gain.setTargetAtTime(.1 + Math.abs(gas) * .09, c.currentTime, .15); }
export function armljud(k) { if (!c) return; armVol.gain.setTargetAtTime(k ? .05 : 0, c.currentTime, .05); arm.frequency.setTargetAtTime(240 + k * 160, c.currentTime, .1); }
export function brus(tid, f, v, q = 1) { if (!c) return; const s = c.createBufferSource(); s.buffer = brusbuf; const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = vol(v, ut); g.gain.setValueAtTime(v, c.currentTime); g.gain.exponentialRampToValueAtTime(.0008, c.currentTime + tid); s.connect(b).connect(g); s.start(0, Math.random() * .4); s.stop(c.currentTime + tid); }
export function ton(f, tid, v, typ = 'sine', da = 0) { if (!c) return; const o = c.createOscillator(), t = c.currentTime + da; o.type = typ; o.frequency.value = f; const g = vol(0, ut); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setValueAtTime(v, t + tid - .04); g.gain.linearRampToValueAtTime(0, t + tid); o.connect(g); o.start(t); o.stop(t + tid); }
export const tuta = () => { for (const d of [0, .24]) for (const f of [233, 294]) ton(f, .2, .13, 'sawtooth', d); };
export const duns = () => { brus(.18, 170, .9); brus(.08, 900, .3); };
export const skrammel = () => { for (let i = 0; i < 7; i++) setTimeout(() => brus(.09 + Math.random() * .1, 500 + Math.random() * 2600, .35, 3), i * 70 + Math.random() * 40); };
export const poangljud = bra => (bra ? [523, 659, 784, 1047] : [523, 659]).forEach((f, i) => ton(f, .16, .09, 'triangle', i * .08));
// Spelar en replik och sänker radion under tiden. Svarar med längden i sekunder.
export function prata(n) {
  const b = klipp[n]; if (!c || !(b instanceof AudioBuffer)) return 2.6;
  const s = c.createBufferSource(); s.buffer = b; s.connect(vol(1.1, ut)); s.start(); radioVol.gain.setTargetAtTime(.04, c.currentTime, .1); radioVol.gain.setTargetAtTime(.16, c.currentTime + b.duration, .4); return b.duration;
}
export function radioPa(pa) {
  if (!radio) { radio = new Audio('ljud/plats-for-en-till.mp3'); radio.loop = true; c.createMediaElementSource(radio).connect(radioVol); }
  radio.spelar = pa; pa ? radio.play().catch(() => {}) : radio.pause();
}
