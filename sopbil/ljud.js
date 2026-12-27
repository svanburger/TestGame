// =====================================================================
//  LJUD – motor, tuta, arm och Börjes röst. Motorn och pipen räknas
//  fram i webbläsaren, rösten är färdiga ljudfiler i ljud/.
// =====================================================================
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
const vol = (v, till) => { const g = c.createGain(); g.gain.value = v; g.connect(till); return g; };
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
export const tuta = tyst => { if (tyst) { ton(233, .16, .03, 'triangle'); ton(233, .16, .03, 'triangle', .24); return; } for (const d of [0, .24]) for (const f of [233, 294]) ton(f, .2, .13, 'sawtooth', d); };
export const duns = () => { if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = vol(0, ut); o.frequency.setValueAtTime(105, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(.42, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g); o.start(t); o.stop(t + .24); brus(.06, 1500, .3, .5); metall([[340, 1], [927, .7], [1810, .45], [2990, .25]], .32, 1.5); };
export const skrammel = () => { for (let i = 0; i < 7; i++) setTimeout(() => brus(.09 + Math.random() * .1, 500 + Math.random() * 2600, .35, 3), i * 70 + Math.random() * 40); };
export const poangljud = bra => (bra ? [523, 659, 784, 1047] : [523, 659]).forEach((f, i) => ton(f, .16, .09, 'triangle', i * .08));
// Spelar en replik och sänker radion under tiden. Bara en röst i taget. Svarar med längden i sekunder.
function spela(b, v, dorr) {
  tystna(); const t = c.currentTime, k = c.createBufferSource(), g = vol(v, ut); k.buffer = b;
  if (dorr) { const d = c.createBiquadFilter(); d.type = 'lowpass'; d.frequency.value = 2400; k.connect(d); d.connect(g); } else k.connect(g); // som genom en dörr
  k.start(); tal = {k, g, slut: t + b.duration};
  const r = radioVol.gain; r.cancelScheduledValues(t); r.setTargetAtTime(UNDERTAL, t, .1); r.setTargetAtTime(MUSIK, t + b.duration, .4); return b.duration;
}
export function tystna() { if (!tal || !c) return; const t = c.currentTime; if (tal.slut > t) { tal.g.gain.setTargetAtTime(0, t, .03); tal.k.stop(t + .15); const r = radioVol.gain; r.cancelScheduledValues(t); r.setTargetAtTime(MUSIK, t, .3); } tal = null; }
export const talar = () => !!(c && tal && tal.slut > c.currentTime);
export function prata(n) { const b = klipp[n]; return c && b instanceof AudioBuffer ? spela(b, 1.1) : 2.6; }
// Växelns repliker om soporna hämtas när gatan väljs, så att starten inte blir tyngre
const sopklipp = {};
export const hamtaSopor = namn => { for (const n of namn) sopklipp[n] ??= fetch(`ljud/sopor/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); };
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
export async function prataSopa(n, giltig) {
  if (!c) return; let b = await sopklipp[n]; if (b instanceof ArrayBuffer) { b = await c.decodeAudioData(b).catch(() => null); sopklipp[n] = Promise.resolve(b); } if (b && giltig()) spela(b, 1.15);
}
export const LATAR = [['plats-for-en-till', 'Ett kärl till'], ['slap', 'Kärlek är som ett släp'], ['tut-tut', 'Tut tut, klockan är sju'], ['handlaggningstid', 'Normal handläggningstid'], ['alla-ar-chefer-nu', 'Alla är chefer nu'], ['en-gas-i-rondellen', 'En gås i rondellen'], ['manen-gar-pa-ta', 'Månen går på tå'], ['sopor-i-solen', 'Sopor i solen'], ['allt-ar-i-ordning', 'Allt är i ordning'], ['alla-har-samma-vita-hatt', 'Alla har samma vita hatt'], ['da-gick', 'Dä gick'], ['tva-kronor', 'Fel fack'], ['vi-sjunger-anda', 'Vi sjunger ändå']];
// iPhone låter bara en spelare starta av sig själv om den redan har startats av ett tryck. Därför väcks radion tyst när introt börjar.
const gorRadio = () => { if (!radio) { radio = new Audio(); c.createMediaElementSource(radio).connect(radioVol); } };
export const vackRadio = () => { gorRadio(); radio.src = 'ljud/tyst.mp3'; radio.play().catch(() => {}); };
// nr = vilken låt, -1 = av. nasta() körs när låten är slut.
export function spelaLat(nr, nasta) {
  gorRadio(); radio.onended = () => nasta(); radio.onerror = null;
  radio.spelar = nr >= 0; if (nr < 0) return radio.pause(); radio.src = `ljud/lat-${LATAR[nr][0]}.mp3`; radio.play().catch(() => {});
}
// Radio Fjärhällas jinglar, jingel-1.mp3 till jingel-5.mp3. Går jinglen inte att hämta fortsätter radion direkt.
let jingel = 1 + Math.floor(Math.random() * 5);
export function spelaJingel(sen) {
  gorRadio(); jingel = (jingel + Math.floor(Math.random() * 4)) % 5 + 1; /* aldrig samma två gånger i rad */ radio.onended = radio.onerror = () => { radio.onended = radio.onerror = null; sen(); };
  radio.spelar = true; radio.src = `ljud/jingel-${jingel}.mp3`; radio.play().catch(() => {}); return jingel;
}
// När något går sönder: löv prasslar, glas klirrar, trä knakar och papper fladdrar
export const kras = (typ, stor = false, v = 1) => {
  if (typ === 'lov' || typ === 'brev' || typ === 'sno') for (let i = 0; i < 3; i++) setTimeout(() => brus(.16, typ === 'sno' ? 900 : 2600 + Math.random() * 1500, .3 * v, .8), i * 60);
  if (typ === 'glas') for (let i = 0; i < 5; i++) ton(2100 + Math.random() * 2200, .12, .05 * v, 'triangle', i * .05);
  if (typ === 'tra' || stor) for (let i = 0; i < 4; i++) setTimeout(() => brus(.06, 350 + Math.random() * 700, .5 * v, 4), i * 55);
  if (v === 1) duns();
};
export const snatter = () => { for (const [d, f] of [[0, 420], [.13, 360], [.3, 440]]) { ton(f, .11, .1, 'sawtooth', d); ton(f * 1.5, .1, .05, 'square', d + .01); } };
export const plopp = n => ton(500 * Math.pow(2, Math.min(n, 14) / 12), .11, .1, 'triangle');
export const fel = () => { ton(196, .22, .13, 'sawtooth'); ton(139, .4, .13, 'sawtooth', .2); };
export const rap = () => { for (let i = 0; i < 5; i++) ton(95 - i * 9, .1, .2, 'sawtooth', i * .07); };
