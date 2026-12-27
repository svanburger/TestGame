// =====================================================================
//  ETT KÄRL TILL – provkörning (steg 0)
//  En gata, bilen, armen och Börje. Finns inte i menyn än.
// =====================================================================
import * as T from 'three';
import {G, box, plast} from './delar.js';
import {ljus, gata} from './varld.js';
import {byggBil, BX, BY, BZ, VILA} from './bil.js';
import {laddaFigur, figur} from './figur.js';
import * as L from './ljud.js';

// Det man oftast vill ändra
const INSTALLNINGAR = {
  toppfart: 11, backfart: 4, gas: 6, broms: 11, styrning: .55, // meter och sekunder
  lyftTid: 1,          // 1 = vanlig fart på armen, 1.5 = långsammare
  poang: 10, prickBonus: 15, prick: .22, // så nära mitten (meter) räknas som prickfritt
  skarpaMax: 2, skarpaMin: 1.1,          // bildens skärpa, sänks av sig själv om det hackar
};
const $ = id => document.getElementById(id), klam = (v, a, b) => Math.min(b, Math.max(a, v)), mjuk = t => t * t * (3 - 2 * t), blanda = (a, b, t) => a + (b - a) * t;

// ---------- 3D ----------
const r = new T.WebGLRenderer({canvas: $('duk'), antialias: true, powerPreference: 'high-performance'});
r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.14; r.info.autoReset = false;
const s = new T.Scene(), kam = new T.PerspectiveCamera(46, 2, .3, 300);
let skarpa = Math.min(devicePixelRatio, INSTALLNINGAR.skarpaMax);
const storlek = () => { r.setPixelRatio(skarpa); r.setSize(innerWidth, innerHeight, false); kam.aspect = innerWidth / innerHeight; kam.updateProjectionMatrix(); };
addEventListener('resize', storlek);

// ---------- ladda ----------
let klart = 0; const steg = 6, framsteg = () => { $('kor').textContent = `Laddar ${Math.round(++klart / steg * 100)} %`; };
const vanta = () => new Promise(f => setTimeout(f, 0));
let sol, vag, bil, borje, idris, gerd, folk = [];
try {
  await Promise.all([Promise.all([500, 600, 700].map(v => document.fonts.load(v + ' 40px Fredoka'))).then(framsteg), ...['borje', 'idris', 'gerd'].map(n => laddaFigur(n).then(framsteg)), L.hamtaRoster().then(framsteg)]);
  await vanta(); sol = ljus(r, s); vag = gata(s); bil = byggBil(s); framsteg(); await vanta();
  borje = figur(s, 'borje', -.1, 0, -5.6, Math.PI + .1); idris = figur(s, 'idris', 1.45, 0, -5.4, Math.PI + .22); gerd = figur(s, 'gerd', 5.6, .1, -20, -1.1); folk = [borje, idris, gerd];
  storlek(); r.compile(s, kam); $('kor').textContent = 'Hoppa in'; $('kor').disabled = false;
} catch (e) { console.error(e); $('kor').textContent = 'Det gick inte att ladda. Ladda om sidan.'; throw e; }

// ---------- läget ----------
const B = {x: 1.75, z: 0, v: 0, a: 0, ratt: 0, gung: 0}, lage = {kor: false, tid: 0, poang: 0, antal: 0, stilla: 0, sagt: 0, tystTill: 0, mal: null, lyft: null, tips: 0};
const spak = {id: null, x: 0, y: 0, ox: 0, oy: 0}, tang = {};
const sag = (n, tvinga) => { if (!tvinga && lage.tid < lage.tystTill) return; $('replik').textContent = L.REPLIKER[n]; $('bubbla').hidden = false; const t = L.prata(n); lage.pratTill = lage.tid + t; lage.tystTill = lage.tid + t + 3; lage.stilla = 0; };
const plus = t => { const p = $('plus'); p.textContent = t; p.classList.remove('visa'); void p.offsetWidth; p.classList.add('visa'); };

// ---------- styrning ----------
$('kor').onclick = async () => { document.body.classList.remove('start'); lage.kor = true; lage.t0 = lage.tid; await L.starta(); sag('hoppa-in', true); setTimeout(() => { borje.visible = idris.visible = false; }, 700); };
const I = document.querySelector('#spak i');
addEventListener('pointerdown', e => { if (!lage.kor || e.target.closest('button') || e.clientX > innerWidth * .55 || spak.id !== null) return; const k = $('spak').getBoundingClientRect(); spak.id = e.pointerId; spak.ox = k.left + k.width / 2; spak.oy = k.top + k.height / 2; if (Math.hypot(e.clientX - spak.ox, e.clientY - spak.oy) > k.width) { spak.ox = e.clientX; spak.oy = e.clientY; } dra(e); });
const dra = e => { if (e.pointerId !== spak.id) return; let x = (e.clientX - spak.ox) / 50, y = (e.clientY - spak.oy) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } spak.x = x; spak.y = y; I.style.transform = `translate(${x * 40}px,${y * 40}px)`; };
addEventListener('pointermove', dra);
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === spak.id) { spak.id = null; spak.x = spak.y = 0; I.style.transform = ''; } });
const TANG = {ArrowUp: 'f', w: 'f', ArrowDown: 'b', s: 'b', ArrowLeft: 'v', a: 'v', ArrowRight: 'h', d: 'h'};
addEventListener('keydown', e => { if (TANG[e.key]) { tang[TANG[e.key]] = 1; e.preventDefault(); } if (e.key === ' ' && lage.kor && !e.repeat) { e.preventDefault(); knapp(); } });
addEventListener('keyup', e => { if (TANG[e.key]) tang[TANG[e.key]] = 0; });
const knapp = () => { if (lage.mal && !lage.lyft) lyft(lage.mal); else { L.tuta(); for (const f of folk) f.userData.hopp = 1; } };
$('stor').addEventListener('pointerdown', e => { e.preventDefault(); if (lage.kor) knapp(); }); $('stor').onclick = e => { if (e.detail === 0 && lage.kor) knapp(); };
$('radio').onclick = () => { const pa = $('radio').getAttribute('aria-pressed') !== 'true'; $('radio').setAttribute('aria-pressed', pa); $('radio').textContent = pa ? 'Radio: Ett kärl till' : 'Radio: av'; L.radioPa(pa); };
document.addEventListener('visibilitychange', () => L.paus(document.hidden));
document.addEventListener('contextmenu', e => e.preventDefault());

// ---------- armen ----------
const v3 = new T.Vector3(), skrap = [];
{ const f = [0x7a4b2a, 0xe9e2d0, 0xf0862b, 0x3b4147, 0x7da544, 0xd8473a].map(c => plast(c)); for (let i = 0; i < 16; i++) { const o = box(s, .16 + (i % 3) * .06, .14, .2, .05, f[i % 6], 0, 0, 0); o.visible = false; skrap.push({o, v: new T.Vector3(), t: 0}); } }
// Var kärlet är i förhållande till armens fäste
const lokalt = k => { k.getWorldPosition(v3); bil.kaross.worldToLocal(v3); return {x: v3.x - BX, y: v3.y, z: v3.z - BZ}; };
const nas = k => { if (k.userData.tomd || k.userData.fall) return null; const p = lokalt(k), d = Math.hypot(p.x, p.z); return p.x > .75 && d < 3.55 && Math.abs(p.z) < 1.05 ? {...p, d} : null; };

function lyft(k) {
  const p = nas(k); if (!p) return; const y = Math.atan2(-p.z, p.x), u = p.d - .68, v = p.y + .92 - BY;
  k.userData.upptagen = true; B.v = 0;
  const H = {u, v, f: 0, y, o: .35}, Gr = {...H, o: 0}, U = {u: Math.max(1.25, u * .75), v: 1.1, f: .2, y: y * .5, o: 0}, T1 = {u: .12, v: 2.05, f: 2.25, y: 0, o: 0};
  lage.lyft = {k, prick: Math.abs(p.z) < INSTALLNINGAR.prick, i: 0, t: 0, fran: {...VILA}, steg: [
    [.75, H], [.22, Gr, () => { L.duns(); bil.hand.attach(k); k.userData.fp = k.position.clone(); k.userData.fq = k.quaternion.clone(); }], [.7, U], [.6, T1], [.75, T1, () => tom(k), 'skaka'],
    [.55, U], [.7, Gr], [.16, H, () => { L.duns(); vag.slott.find(l => l.karl.includes(k)).g.attach(k); k.userData.slapp = 1; }], [.55, VILA]]};
}
function tom(k) {
  L.skrammel(); k.userData.tomd = true; vag.tomda.add(k.userData.id); const pr = lage.lyft.prick, p = INSTALLNINGAR.poang + (pr ? INSTALLNINGAR.prickBonus : 0); lage.poang += p; lage.antal++;
  $('poang').textContent = lage.poang; $('antal').textContent = lage.antal === 1 ? '1 kärl tömt' : `${lage.antal} kärl tömda`; plus(pr ? `Prickfritt! +${p}` : `+${p}`); L.poangljud(pr);
  const m = k.localToWorld(new T.Vector3(0, 1.35, 0)); skrap.forEach((q, i) => { q.t = 1.1 - i * .02; q.o.visible = true; q.o.position.copy(m).add(v3.set((Math.random() - .5) * .5, Math.random() * .4, (Math.random() - .5) * .6)); q.v.set((Math.random() - .6) * 1.2, -Math.random(), (Math.random() - .5) * .8); });
}
const HALLP = new T.Vector3(.68, -.92, 0), HALLQ = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -Math.PI / 2);
function armen(dt) {
  const l = lage.lyft; if (!l) { L.armljud(0); return; }
  const [tid, mal, gor, skaka] = l.steg[l.i]; l.t += dt / (tid * INSTALLNINGAR.lyftTid); const t = mjuk(Math.min(l.t, 1)), p = {};
  if (gor && !l.gjort) { l.gjort = true; gor(); }
  for (const n in mal) p[n] = blanda(l.fran[n], mal[n], t); if (skaka) { const q = Math.sin(l.t * 31) * (1 - l.t); p.v += q * .07; p.f += q * .1; }
  bil.satt(p); L.armljud(skaka ? .3 : Math.sin(Math.min(l.t, 1) * Math.PI));
  if (l.k.parent === bil.hand) { const h = l.hall = Math.min(1, (l.hall || 0) + dt * 3); l.k.position.lerpVectors(l.k.userData.fp, HALLP, h); l.k.quaternion.slerpQuaternions(l.k.userData.fq, HALLQ, h); }
  const lock = l.i === 4 ? -2.1 : l.i === 3 ? -1.3 * t : 0; l.k.userData.lock.rotation.x += (lock - l.k.userData.lock.rotation.x) * Math.min(1, dt * 9);
  if (l.t >= 1) {
    l.i++; l.t = 0; l.gjort = false; l.fran = p;
    if (l.i >= l.steg.length) { bil.satt(VILA); lage.lyft = null; const n = lage.antal; if (n === 1) sag('jo-da-gick'); else if (n % 8 === 0) sag('ett-varv-till'); else if (!l.prick && n % 3 === 0) sag('int-bra'); else if (l.prick && n % 4 === 0) sag('jo-da-gick'); }
  }
}

// ---------- varje bild ----------
function uppdatera(dt) {
  lage.tid += dt; const t = lage.tid, pratar = t < (lage.pratTill || 0);
  const gas = lage.kor && !lage.lyft ? klam(-(Math.abs(spak.y) > .12 ? spak.y : 0) + (tang.f || 0) - (tang.b || 0), -1, 1) : 0, sv = lage.lyft ? 0 : klam(spak.x + (tang.h || 0) - (tang.v || 0), -1, 1);
  const vill = gas > 0 ? gas * INSTALLNINGAR.toppfart : gas * INSTALLNINGAR.backfart, okar = Math.abs(vill) > Math.abs(B.v) && vill * B.v >= 0;
  const forr = B.v; B.v += klam(vill - B.v, -(okar ? INSTALLNINGAR.gas : INSTALLNINGAR.broms) * dt, (okar ? INSTALLNINGAR.gas : INSTALLNINGAR.broms) * dt);
  B.ratt += (sv * Math.abs(sv) * INSTALLNINGAR.styrning - B.ratt) * Math.min(1, dt * 7); if (lage.lyft) B.ratt *= .9;
  B.a -= B.v / 5 * Math.tan(B.ratt) * dt; B.a = klam(B.a, -.6, .6);
  // Bilen rätar upp sig själv lite, så att de minsta också klarar att köra rakt
  if (Math.abs(sv) < .15) B.a *= 1 - Math.min(1, Math.abs(B.v) * .22 * dt);
  B.x -= Math.sin(B.a) * B.v * dt; B.z -= Math.cos(B.a) * B.v * dt; if (Math.abs(B.x) > 3.2) { B.x = klam(B.x, -3.2, 3.2); B.a *= 1 - Math.min(1, dt * 4); }
  const g = bil.g; g.position.set(B.x, 0, B.z); g.rotation.y = B.a;
  B.gung += ((B.v - forr) / Math.max(dt, .001) * .004 - B.gung) * Math.min(1, dt * 6); bil.kaross.rotation.x = B.gung; bil.kaross.position.y = Math.sin(t * 34) * .006 * (lage.kor ? 1 : 0); bil.kaross.rotation.z = -B.ratt * B.v * .006 + (lage.lyft ? -.012 : 0);
  for (const h of bil.hjul) { h.r.rotation.x -= B.v / .8 * dt; if (h.fram) h.w.rotation.y = -B.ratt; }
  const bl = lage.lyft || B.v < -.1; bil.blink.forEach((b, i) => { b.material.emissiveIntensity = bl ? (Math.sin(t * 9 + i * Math.PI) > 0 ? 4 : .3) : .8; });
  if (B.v < -.3 && t > (lage.pip || 0)) { L.ton(1050, .32, .035, 'square'); lage.pip = t + .75; }
  L.fart(B.v, gas); sol.flytta(B.z, !lage.kor); vag.uppdatera(B.z); g.updateMatrixWorld(true);

  // kärlen: närmaste som går att nå, och krockar
  let mal = null, bast = 9; const rakna = lage.kor && !lage.lyft;
  for (const k of vag.karl()) {
    const u = k.userData;
    if (u.fall) { u.fall += dt; const f = u.fall < .45 ? mjuk(u.fall / .45) : u.fall > 2.6 ? 1 - mjuk(Math.min(1, (u.fall - 2.6) / .5)) : 1; k.rotation.z = f * 1.45 * u.hall; if (u.fall > 3.1) { u.fall = 0; k.rotation.z = 0; } continue; }
    if (u.slapp) { k.position.lerp(u.hem.p, .2); k.rotation.set(0, blanda(k.rotation.y, u.hem.r, .2), 0); u.lock.rotation.x *= .8; if (k.position.distanceTo(u.hem.p) < .01) u.slapp = 0; }
    if (!rakna) continue; const p = lokalt(k); if (Math.abs(p.z) > 6) continue;
    if (p.x + BX < 1.75 && p.x > -2 && p.z + BZ > -4.3 && p.z + BZ < 4.6 && Math.abs(B.v) > .4) { u.fall = .001; u.hall = B.v > 0 ? 1 : -1; L.duns(); L.skrammel(); B.v *= .5; sag('missa-tunna'); continue; }
    const n = nas(k); if (n && Math.abs(B.v) < 2.2 && Math.abs(n.z) < bast) { bast = Math.abs(n.z); mal = k; }
  }
  if (mal !== lage.mal) { lage.mal = mal; $('stor').textContent = mal ? 'LYFT' : 'TUT'; $('stor').classList.toggle('redo', !!mal); }
  ring.visible = !!mal; if (mal) { mal.getWorldPosition(ring.position); ring.position.y = .14; const pr = bast < INSTALLNINGAR.prick; ringfarg.color.set(pr ? 0xfff06a : 0x5dff8a); ring.scale.setScalar(1 + Math.sin(t * 6) * .04); }
  armen(dt);
  for (const q of skrap) if (q.o.visible) { q.t -= dt; q.v.y -= 9 * dt; q.o.position.addScaledVector(q.v, dt); q.o.rotation.x += dt * 6; q.o.rotation.z += dt * 4; if (q.t < 0 || q.o.position.y < 2.35) q.o.visible = false; }

  // folk
  for (const f of folk) if (f.visible) { f.userData.liv(t, pratar && f === borje); const h = f.userData.hopp || 0; if (h > 0) { f.userData.hopp = h - dt * 2.4; f.position.y = (f === gerd ? .1 : 0) + Math.max(0, Math.sin(h * Math.PI)) * .3; } }
  if (gerd.position.z > B.z + 14) gerd.position.z = -(Math.floor(-B.z / 16) + 4) * 16 - 4.6;
  if (!pratar && !$('bubbla').hidden && t > (lage.pratTill || 0) + .8) $('bubbla').hidden = true;
  if (lage.kor) { lage.stilla = Math.abs(B.v) < .1 && !lage.lyft ? lage.stilla + dt : 0; if (lage.stilla > 20) sag('int-brattom'); }
  kamera(dt);
}
const ringfarg = new T.MeshBasicMaterial({color: 0x5dff8a}), ring = G(s); ring.visible = false;
ring.add(new T.Mesh(new T.TorusGeometry(.78, .06, 8, 44).rotateX(Math.PI / 2), ringfarg)); { const f = new T.Mesh(new T.CircleGeometry(.76, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({color: 0x5dff8a, transparent: true, opacity: .25, depthWrite: false})); f.position.y = .005; ring.add(f); }

// ---------- kameran ----------
const kp = new T.Vector3(), kt = new T.Vector3(), vp = new T.Vector3(), vt = new T.Vector3(); let forsta = true, lutar = 0;
function kamera(dt) {
  if (!lage.kor) { vp.set(.9 + Math.sin(lage.tid * .3) * .15, 1.75, -10.6); vt.set(2.1, 1.75, -5); }
  else { lutar += ((lage.lyft && lage.lyft.i < 8 ? 1 : 0) - lutar) * Math.min(1, dt * 2.6); const q = mjuk(klam(lutar, 0, 1)), x = B.x * .75;
    vp.set(x + blanda(2.5, 7.3, q), blanda(5.9, 5.3, q), B.z + blanda(12.4, 4.7, q)); vt.set(x + blanda(.9, 1.5, q), blanda(1.3, 2.75, q), B.z - blanda(6.5, 1.7, q)); }
  const k = forsta ? 1 : 1 - Math.exp(-dt * (lage.kor && lage.tid - lage.t0 < 2.5 ? 2.2 : 7)); kp.lerp(vp, k); kt.lerp(vt, k); forsta = false; kam.position.copy(kp); kam.lookAt(kt);
}

// ---------- mätning och automatisk skärpa ----------
const mat = {n: 0, t: 0, samst: 0, langsam: 0, snabb: 0, visa: true};
$('matning').onclick = () => { mat.visa = !mat.visa; $('matning').textContent = mat.visa ? 'Mäter' : 'fps'; };
function matt(ms) {
  mat.n++; mat.t += ms; mat.samst = Math.max(mat.samst, ms); if (mat.t < 1000) return;
  const fps = Math.round(mat.n / mat.t * 1000); lage.fps = fps; if (mat.visa) $('matning').textContent = `${fps} bilder/s\nSkärpa ${skarpa.toFixed(1)}, längsta ${Math.round(mat.samst)} ms`;
  if (lage.tid > 3) { mat.langsam = fps < 50 ? mat.langsam + 1 : 0; if (mat.langsam >= 2 && skarpa > INSTALLNINGAR.skarpaMin) { skarpa = Math.max(INSTALLNINGAR.skarpaMin, skarpa - .25); mat.langsam = 0; storlek(); } }
  lage.info = {anrop: r.info.render.calls, trianglar: r.info.render.triangles}; mat.n = mat.t = mat.samst = 0;
}
let senast = 0;
function bilden(nu) {
  requestAnimationFrame(bilden); const ms = nu - senast; senast = nu; if (ms > 1000 || document.hidden) return;
  uppdatera(Math.min(ms / 1000, .05)); r.info.reset(); r.render(s, kam); matt(ms);
}
requestAnimationFrame(t => { senast = t; requestAnimationFrame(bilden); });
window.prov = {B, lage, vag, bil, uppdatera, knapp, lokalt, nas, rita: () => { r.info.reset(); r.render(s, kam); return {...r.info.render}; }, spak}; // för automatiska tester
