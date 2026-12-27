// =====================================================================
//  HINDER – vägarbeten, parkerade bilar, snödrivor, gupp och mötande bil
// =====================================================================
import * as T from 'three';
import {M, lack, gummi, glas, krom, svart, add, box, cyl, klot, G, F, skylt, bak} from './delar.js';
import * as L from './ljud.js';

const klam = (v, a, b) => Math.min(b, Math.max(a, v));
const FARGER = [0xc8453a, 0x3f7fb5, 0xe9dfc8, 0x4f8a5b, 0xe0a62c];
function bilen(i) { // nosen mot +z
  const g = G(null), l = lack(FARGER[i % FARGER.length]); box(g, 1.75, .62, 3.9, .24, l, 0, .72, 0); box(g, 1.5, .62, 2, .26, glas, 0, 1.25, -.2); box(g, 1.44, .12, 1.7, .05, l, 0, 1.56, -.2);
  for (const q of [-1, 1]) { for (const z of [-1.2, 1.2]) { cyl(g, .36, .36, .26, gummi, q * .8, .37, z, 0, 0, Math.PI / 2); cyl(g, .18, .18, .28, krom, q * .81, .37, z, 0, 0, Math.PI / 2); }
    cyl(g, .15, .15, .08, M(0xfff3cf, {emissive: 0xffe2a0, emissiveIntensity: 2}), q * .55, .78, 1.95, Math.PI / 2); box(g, .3, .16, .06, .03, M(0xd42020, {emissive: 0xff2010, emissiveIntensity: .8}), q * .58, .8, -1.95); }
  box(g, 1.7, .16, .14, .05, svart, 0, .46, 1.95); return bak(g);
}
let konmall; const kon = () => { if (!konmall) { const g = G(null), o = M(0xff5a1f, {roughness: .6}); box(g, .55, .07, .55, .03, o, 0, .05, 0); cyl(g, .05, .21, .75, o, 0, .45, 0); cyl(g, .115, .15, .17, M(0xffffff, {roughness: .6}), 0, .5, 0); konmall = bak(g); } return konmall.clone(); };
const SKYLTAR = [['Vägarbete', 'Klart 2031. Eller 2032.'], ['Vi gräver', 'Det vi grävde ner i går.'], ['Smalt', 'Det här är den breda delen.'], ['Omväg', 'Rakt fram.']];

export function byggHinder({s, B, plus, poang, saker}) {
  const alla = G(s), fasta = [], koner = [], grupper = []; let trafik = null, tNasta = 4, sNr = 0, krockT = -9;
  // En rad i "fasta" är något bilen inte kan köra igenom: mitt, halva bredden och halva längden
  const fast = (g, x, z, hx, hz, typ, grupp) => { const f = {g, x, z, hx, hz, typ, grupp, v: new T.Vector3(), w: 0, y: 0, nasta: 0}; fasta.push(f); return f; };
  // En bil som blir påkörd glider i väg och snurrar. Tjutet är billarmet.
  const larm = () => { for (let i = 0; i < 6; i++) L.ton(i % 2 ? 620 : 830, .16, .045, 'triangle', .3 + i * .18); };
  const glid = (f, dt) => { if (!f.w && !f.v.lengthSq()) return; f.x = klam(f.x + f.v.x * dt, -9.5, 9.5); f.z += f.v.z * dt; f.v.y -= 14 * dt; f.y += f.v.y * dt; if (f.y < 0) { f.y = 0; f.v.y = 0; const k = 1 - Math.min(1, dt * 2.4); f.v.x *= k; f.v.z *= k; f.w *= k; } f.g.position.set(f.x, f.y, f.z); f.g.rotation.y += f.w * dt; f.g.rotation.z = f.y * .25; if (!f.y && Math.hypot(f.v.x, f.v.z) < .15) { f.v.set(0, 0, 0); f.w = 0; } };
  function lagg(typ, z, i) {
    const gr = {z: z - 5, rord: false, typ}; if (typ !== 'driva') grupper.push(gr);
    const arbete = (q, z) => {
      const g = G(alla, q * 2.35, 0, z), o = M(0xff7a1f, {roughness: .5}), v = M(0xffffff, {roughness: .5}); for (const x of [-.8, .8]) box(g, .1, 1.15, .1, .03, svart, x, .57, 0);
      for (let k = 0; k < 6; k++) box(g, .36, .34, .1, .03, k % 2 ? v : o, -.9 + k * .36, .98, .02); for (const x of [-.85, .85]) klot(g, .13, M(0xffa322, {emissive: 0xff8a00, emissiveIntensity: 2.2}), x, 1.28, 0); bak(g);
      { const h = G(alla, q * 2.35, 0, z); box(h, 1.7, .5, 1.5, .2, M(0x7a5a3a), 0, .16, -1.6); klot(h, .5, M(0x6a4d32), .1, .3, -1.7).scale.y = .7; bak(h); }
      const [a, b] = SKYLTAR[sNr++ % SKYLTAR.length]; skylt(g, 1.9, .82, (c, w, h) => { c.fillStyle = '#12665e'; c.beginPath(); c.roundRect(0, 0, w, h, 26); c.fill(); c.fillStyle = '#fff6df'; c.textAlign = 'center'; F(c, h * .36); c.fillText(a, w / 2, h * .46); F(c, h * .19, 500); c.fillText(b, w / 2, h * .78, w * .92); }, 0, 1.85, .03); box(g, .08, 1, .06, .02, svart, 0, 1.3, -.03);
      fast(g, q * 2.35, z - .8, 1.1, 1.5, 'arbete', gr);
      for (let k = 0; k < 4; k++) { const c = kon(); alla.add(c); c.position.set(q * (3.4 - k * .72), 0, z + 5.4 - k * 1.45); koner.push({g: c, v: null, grupp: gr}); }
    };
    if (typ === 'arbete') arbete(1, z);
    if (typ === 'slalom') { arbete(1, z + 8); arbete(-1, z - 10); gr.z = z - 14; }
    if (typ === 'bil') { const g = bilen(i); alla.add(g); g.position.set(2.65, 0, z); g.rotation.y = Math.PI + .04; fast(g, 2.65, z, .92, 2.05, 'bil', gr); }
    // Rondellen med konstverket Riktning: tre stora pilar som pekar åt var sitt håll. Rätt väg är på höger sida.
    if (typ === 'rondell') {
      const g = G(alla, 0, 0, z), asf = add(g, new T.CircleGeometry(6.35, 48), M(0x5f5f63, {roughness: .97}), 0, .128, 0, -Math.PI / 2), linje = add(g, new T.RingGeometry(6, 6.14, 48), M(0xf1ece0), 0, .136, 0, -Math.PI / 2); asf.castShadow = linje.castShadow = false;
      cyl(g, 1.75, 1.85, .3, M(0xc9c1b4), 0, .2, 0); cyl(g, 1.6, 1.62, .34, M(0x86a552, {roughness: 1}), 0, .22, 0); for (let i = 0; i < 9; i++) klot(g, .13, M([0xe8518a, 0xffcf3f, 0xffffff][i % 3]), Math.cos(i * .7) * 1.35, .46, Math.sin(i * .7) * 1.35); bak(g); asf.receiveShadow = true;
      const u = G(g, 0, .35, 0); cyl(u, .11, .16, 3.6, krom, 0, 1.8, 0); const pil = (y, ry, f, lut) => { const p = G(u, 0, y, 0, ry), m = lack(f); p.rotation.z = lut; box(p, 1.7, .3, .2, .06, m, .55, 0, 0); const k = add(p, new T.ConeGeometry(.42, .7, 4), m, 1.7, 0, 0, 0, 0, -Math.PI / 2); k.scale.z = .4; }; pil(3.3, .5, 0xd8352c, .12); pil(2.55, 2.7, 0xffcf3f, -.1); pil(1.85, 4.5, 0x2f8fe0, .2); bak(u);
      grupper.pop(); fasta.push({g, u, x: 0, z, typ: 'rondell', w: 0});
    }
    if (typ === 'driva') for (const [x, dz] of [[1.9, 4], [-1.6, -7]]) { const g = G(alla, x, 0, z + dz), v = M(0xf5f8fb, {roughness: 1}); klot(g, 1.2, v, 0, 0, 0).scale.set(1.3, .3, 1); klot(g, .8, v, .7, .02, .4).scale.set(1, .38, 1); bak(g); fast(g, x, z + dz, 1.4, 1, 'driva', gr); }
  }
  function ny(tur, mitt, rondell) { // mitt(i) = var stopp nummer i ligger
    alla.clear(); fasta.length = koner.length = grupper.length = 0; trafik = null; tNasta = 3; const gass = [];
    const lista = [...tur.hinder]; if (rondell) lista[1] = 'rondell'; lista.forEach((t, i) => { const z = mitt(i) - 23; if (t === 'gass') gass.push(z); else if (t) lagg(t, z, i); });
    if (tur.trafik) { trafik = bilen(1); trafik.visible = false; alla.add(trafik); } return gass;
  }
  function uppdatera(dt, t, slap = []) {
    let gupp = 0;
    for (const f of fasta) {
      if (f.typ === 'bil') glid(f, dt);
      if (f.typ === 'rondell') {
        f.u.rotation.y += f.w * dt; f.w *= 1 - Math.min(1, dt * .6); const dz = B.z - f.z, px = 3 - Math.abs(B.x), pa = px > 0 && Math.abs(dz) < 5.4;
        if (pa && Math.abs(B.v) > .5) { gupp = 1; B.v *= 1 - dt * .8; if (!f.tagen) { f.tagen = true; f.w = 14; L.duns(); L.skrammel(); saker.stank('blad', 20, 0, .7, f.z, 1, 0, -B.v); plus('Riktning har bytt riktning'); } }
        if (!f.klar && dz < -1) { f.klar = true; if (!f.tagen) { if (B.x > 0) { poang(15); plus('Rätt håll i rondellen! +15'); L.plopp(5); L.plopp(9); } else plus('Fel håll. Men vackert kört.'); } } continue;
      }
      if (f.rivet) { f.ft += dt; const k = Math.min(1, f.ft / .5); f.g.rotation.x = -f.hall * k * k * 1.5; f.g.position.y = Math.sin(k * Math.PI) * .9 + k * .08; f.g.position.z = f.gz - f.hall * k * 2.2; if (Math.abs(B.x - f.x) < 2.2 && Math.abs(B.z - f.z) < 4.6 && Math.abs(B.v) > 1) gupp = 1; continue; }
      const dx = B.x - f.x, dz = B.z + .3 - f.z, px = f.hx + 1.3 - Math.abs(dx), pz = f.hz + 4.2 - Math.abs(dz); if (px <= 0 || pz <= 0) continue;
      if (f.typ === 'driva') { if (B.v > 3) { B.v -= B.v * dt * 2.6; gupp = 1; if (!f.tagen) { f.tagen = true; saker.stank('sno', 30, f.x, .6, f.z, .9, 0, -B.v); L.brus(.5, 700, .3, .5); plus('Snödriva!'); } } continue; }
      f.grupp.rord = true; const fart = Math.abs(B.v), hall = B.v >= 0 ? 1 : -1;
      if (f.typ === 'bil') { if (px < pz * .5) f.x -= Math.sign(dx || -1) * px; else f.z -= Math.sign(dz || 1) * pz; f.g.position.set(f.x, f.y, f.z); if (fart < 1.5 || t < f.nasta) continue; f.nasta = t + .7; f.v.set(-Math.sin(B.a) * B.v * .9 - (Math.sign(dx) || 1) * fart * .25, 1.2 + fart * .22, -B.v * .95); f.w = (Math.sign(dx) || 1) * (.6 + fart * .28); B.v *= .6; saker.stank('glas', 8, f.x, 1, f.z + dz * .3, .5, 0, -B.v); }
      else { f.rivet = true; f.ft = 0; f.hall = hall; f.gz = f.g.position.z; B.v *= .7; saker.stank('jord', 22, f.x, .5, f.z, .7, 0, -B.v); saker.stank('tra', 8, f.x, 1, f.z, .7, 0, -B.v); }
      if (t - krockT > 2.5) { krockT = t; L.duns(); L.skrammel(); poang(-10); if (f.typ === 'bil') { plus('Den var parkerad. −10'); larm(); } else plus('Där grävde de. −10'); } else L.duns();
    }
    // Släpet knuffar undan parkerade bilar
    if (Math.abs(B.v) > 1.5) for (const v of slap) for (const f of fasta) if (f.typ === 'bil' && t > f.nasta && Math.abs(f.x - v.x) < 1.95 && Math.abs(f.z - v.z) < 2.7) { f.nasta = t + .7; f.v.set((Math.sign(f.x - v.x) || 1) * 3.2, 1.4, -B.v * .3); f.w = Math.sign(f.x - v.x) || 1; v.studs = .8; L.duns(); larm(); }
    for (const k of koner) {
      if (k.v) { if (k.tid > 0) { k.tid -= dt; k.v.y -= 12 * dt; k.g.position.addScaledVector(k.v, dt); k.g.rotation.x += dt * 9 * Math.min(1, k.tid); k.g.rotation.z += dt * 7 * Math.min(1, k.tid); if (k.g.position.y < .15) { k.g.position.y = .15; k.v.y = Math.abs(k.v.y) * .4; k.v.x *= .7; k.v.z *= .7; } } continue; }
      const p = k.g.position; if (Math.abs(p.x - B.x) < 1.5 && p.z > B.z - 4.1 && p.z < B.z + 4.3) { k.v = new T.Vector3((p.x - B.x) * 2.5 + (p.x > 0 ? 2 : -2), 4.5, -Math.abs(B.v) * 1.1 - 1); k.tid = 2; if (!k.grupp.rord) plus('Konen hade företräde'); k.grupp.rord = true; L.duns(); }
    }
    for (const g of grupper) if (!g.klar && B.z + 4.3 < g.z) { g.klar = true; if (!g.rord) { poang(15); plus('Snyggt kört! +15'); L.plopp(5); L.plopp(9); } }
    if (trafik) {
      if (!trafik.visible) { tNasta -= dt; if (tNasta < 0 && Math.abs(B.v) > 2) { trafik.visible = true; trafik.userData.v = 7; trafik.userData.tut = 0; trafik.position.set(-1.95, 0, B.z - 95); } }
      else { const p = trafik.position, u = trafik.userData, av = B.z - 4 - p.z, trang = B.x < 1.15 && B.x > -6.5 && av > -12 && av < 24, undan = B.x > -1.5 ? -4.6 : 2; u.v += klam((trang ? 2.6 : 8) - u.v, -9 * dt, 5 * dt); p.x += ((trang ? undan : -1.95) - p.x) * Math.min(1, dt * 1.8); p.z += u.v * dt; p.y = p.x < -3.3 ? .12 : 0;
        // Kör man in i den mötande bilen glider den i väg som de parkerade
        if (Math.abs(p.x - B.x) < 2.2 && Math.abs(p.z - B.z) < 6.1) { const f = fast(trafik, p.x, p.z, .92, 2.05, 'bil', {}); trafik = bilen(sNr++); trafik.visible = false; alla.add(trafik); tNasta = 8; f.v.set((Math.sign(p.x - B.x) || -1) * 3, 0, 0); }
        if (trang && av > 0 && !u.tut) { u.tut = 1; for (const d of [0, .2]) L.ton(415, .15, .05, 'sawtooth', d); } if (av < -26) { trafik.visible = false; tNasta = 5 + Math.random() * 5; } }
    }
    return gupp;
  }
  return {ny, uppdatera, fasta, larm, get trafik() { return trafik; }};
}
