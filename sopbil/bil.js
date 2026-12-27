// =====================================================================
//  BILEN – sopfordonet och robotarmen
//  Framåt är -z. Armen sitter på höger sida (+x).
// =====================================================================
import * as T from 'three';
import {FARG, SORTER, ikon} from './varld.js';
import {M, lack, krom, stal, gummi, svart, glas, add, box, cyl, klot, G, F, skylt, bak, satFin} from './delar.js';

function hager(c, x, y, k, col) {
  c.save(); c.translate(x, y); c.scale(k, -k); c.strokeStyle = c.fillStyle = col; c.lineCap = 'round'; c.beginPath(); c.ellipse(-4, 0, 26, 14, -.35, 0, 7); c.fill();
  c.lineWidth = 8; c.beginPath(); c.moveTo(14, -6); c.bezierCurveTo(34, -18, 4, -34, 18, -50); c.stroke(); c.beginPath(); c.arc(20, -52, 7, 0, 7); c.fill();
  c.beginPath(); c.moveTo(24, -57); c.lineTo(50, -49); c.lineTo(24, -48); c.fill(); c.lineWidth = 4; c.beginPath(); c.moveTo(-2, 10); c.lineTo(-2, 50); c.lineTo(10, 50); c.moveTo(-2, 30); c.lineTo(12, 22); c.lineTo(0, 14); c.stroke(); c.restore();
}

// Armen åker på en räls längs bilens vänstra överkant och sträcker sig över till höger.
export const BX = -1.45, BY = 4.05, L = 2.95;     // fäste och längd på armens två delar
export const FACKZ = [.27, 1.39, 2.51, 3.63];     // mitten på varje fack, längs bilen
export const GREPP = .95;                         // från klons nav ner till greppet
export const VILA = {z: -.3, y: -1.33, u: 5.35, v: .45, o: .1};

export function byggBil(s) {
  satFin(4);
  const g = G(s), kaross = G(g), gul = lack(0xf7a81b), cr = lack(0xf6efdf), tl = lack(0x12665e), b = 4.27;
  box(kaross, 1.5, .4, 8.2, .1, svart, 0, 1, .2);
  // flaket: låda utan tak, med fyra fack
  box(kaross, 2.62, 1.1, 4.62, .2, cr, 0, 1.9, 1.95); box(kaross, 2.68, .5, 4.5, .14, tl, 0, 1.55, 1.95); box(kaross, 2.3, .06, 4.4, .02, svart, 0, 2.5, 1.95);
  for (const q of [-1, 1]) { box(kaross, .16, 1.5, 4.62, .07, cr, q * 1.23, 2.75, 1.95); box(kaross, 2.62, 1.5, .16, .07, cr, 0, 2.75, 1.95 + q * 2.23); }
  for (const z of [.83, 1.95, 3.07]) box(kaross, 2.4, 1.15, .08, .03, cr, 0, 2.85, z);
  box(kaross, .3, .22, 5.1, .07, stal, BX, 3.55, 1.9); for (const z of [-.4, 1.1, 2.8, 4.2]) box(kaross, .2, 1.1, .2, .05, stal, BX, 3, z);
  box(kaross, 2.3, 1.3, 1, .2, tl, 0, 1.8, -1.05); for (const x of [-.7, 0, .7]) cyl(kaross, .22, .22, .5, stal, x, 2.5, -1.05);
  // hytt
  box(kaross, 2.56, 2.3, 2, .5, gul, 0, 2.35, -2.75); box(kaross, 2.5, .95, 2.05, .25, gul, 0, 1.3, -2.75); box(kaross, 2.2, .98, .25, .12, glas, 0, 2.75, -3.68, -.06);
  for (const q of [-1, 1]) {
    box(kaross, .12, .85, 1.15, .05, glas, q * 1.25, 2.72, -2.95); box(kaross, .14, .62, .28, .07, svart, q * 1.5, 2.85, -3.72);
    cyl(kaross, .25, .25, .14, M(0xfff3cf, {emissive: 0xffd98a, emissiveIntensity: 1.5}), q * .85, 1.35, -3.8, Math.PI / 2); add(kaross, new T.TorusGeometry(.26, .05, 10, 28), krom, q * .85, 1.35, -3.85);
    cyl(kaross, .2, .22, .1, svart, q * .75, 3.55, -2.6);
    box(kaross, .3, .55, .12, .06, M(0xd42020, {emissive: 0xff2010, emissiveIntensity: .7, roughness: .25}), q * 1.02, 1.42, b + .1);
    cyl(kaross, .1, .1, .08, M(0xffa322, {emissive: 0xff8a00, emissiveIntensity: 1.5}), q * 1.02, 3.38, b + .1, Math.PI / 2);
  }
  box(kaross, 2.7, .32, .4, .14, krom, 0, .85, -3.72); box(kaross, 1, .42, .12, .08, svart, 0, 1.38, -3.8);
  box(kaross, 2.35, 1.75, .18, .16, tl, 0, 2.65, b); box(kaross, 2.5, .42, .3, .1, svart, 0, 1.05, b + .05);
  const hjulplats = [[-1, -2.7], [1, -2.7], [-1, 1.4], [1, 1.4], [-1, 3.05], [1, 3.05]];
  for (const [x, z] of hjulplats) box(kaross, .62, .14, 1.75, .07, svart, x * 1.17, 1.7, z);
  bak(kaross);
  skylt(kaross, 2.0, 1.42, (c, w, h) => { c.textAlign = 'center'; c.fillStyle = '#fff6df'; F(c, h * .19); c.fillText('HÅLL AVSTÅND', w / 2, h * .24, w * .94); F(c, h * .13, 600); c.fillText('Vi har visioner.', w / 2, h * .44); c.beginPath(); c.arc(w / 2, h * .74, h * .23, 0, 7); c.fill(); hager(c, w / 2 - 6, h * .735, h * .0032, '#12665e'); }, 0, 2.64, b + .1);
  skylt(kaross, .9, .26, (c, w, h) => { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 10); c.fill(); c.fillStyle = '#222'; F(c, h * .7); c.textAlign = 'center'; c.fillText('KRL 004', w / 2, h * .75); }, 0, 1.07, b + .22);
  for (const q of [-1, 1]) skylt(kaross, 2.9, 1.1, (c, w, h) => { c.fillStyle = '#12665e'; F(c, h * .38); c.textAlign = 'center'; c.fillText('Rent Generellt', w / 2 + h * .1, h * .5, w * .78); F(c, h * .146, 500); c.fillText('På uppdrag av Fjärhälla kommun', w / 2 + h * .1, h * .76, w * .76); hager(c, h * .21, h * .5, h * .0044, '#f0941e'); }, q * 1.33, 2.2, 1.95, q * Math.PI / 2);

  // hjul, för stora med flit
  const hjul = hjulplats.map(([x, z]) => {
    const w = G(g, x * 1.17, .8, z), r = G(w); r.userData.rorlig = true;
    add(r, new T.TorusGeometry(.56, .25, 16, 36), gummi, 0, 0, 0, 0, Math.PI / 2).scale.z = 1.35; cyl(r, .5, .5, .42, gummi, 0, 0, 0, 0, 0, Math.PI / 2); cyl(r, .4, .36, .5, gul, x * .03, 0, 0, 0, 0, Math.PI / 2); cyl(r, .15, .17, .62, krom, x * .03, 0, 0, 0, 0, Math.PI / 2);
    for (let i = 0; i < 6; i++) klot(r, .045, krom, x * .29, Math.cos(i * 1.047) * .27, Math.sin(i * 1.047) * .27);
    bak(r); return {w, r, fram: z < -2};
  });
  // varningsljus som blinkar
  const blink = [-1, 1].map(q => cyl(kaross, .15, .18, .3, new T.MeshStandardMaterial({color: 0xff8a00, emissive: 0xff7a00, emissiveIntensity: 2, roughness: .2}), q * .75, 3.72, -2.6));

  // ---------- facken: färgad ram och skylt som kan byta plats ----------
  const fack = SORTER.map((t, i) => {
    const f = G(kaross, 0, 0, FACKZ[i]), m = M(FARG[t], {roughness: .4});
    for (const q of [-1, 1]) { box(f, 2.62, .16, .12, .05, m, 0, 3.55, q * .5); box(f, .2, .16, 1.1, .05, m, q * 1.22, 3.55, 0); }
    box(f, 2.2, .05, 1, .02, m, 0, 2.62, 0); box(f, .08, .62, .98, .035, m, 1.34, 3.16, 0); bak(f); skylt(f, .56, .56, (c, w) => ikon(c, t, w), 1.39, 3.16, 0, Math.PI / 2, 260);
    f.userData = {sort: t, z: FACKZ[i], studs: 0}; return f;
  });

  // ---------- armen ----------
  const vagn = G(kaross, BX, BY, 0), sockel = G(vagn); box(sockel, .5, .34, .7, .1, stal, 0, -.36, 0); cyl(sockel, .24, .3, .4, stal, 0, -.12, 0); cyl(sockel, .24, .24, .5, krom, 0, 0, 0, Math.PI / 2); bak(sockel);
  const lank = (w, sv) => { const k = G(vagn); box(k, L + .3, w * 1.25, w, .09, gul, L / 2, 0, 0); box(k, L * .55, w * .5, w + .06, .05, svart, L / 2, 0, 0); cyl(k, .21, .21, .46, sv, L, 0, 0, Math.PI / 2); bak(k); return k; };
  const a1 = lank(.36, krom), a2 = lank(.29, krom), hand = G(vagn), nav = G(hand); cyl(nav, .15, .2, .3, stal, 0, -.12, 0); box(nav, .32, .2, 1.36, .08, gul, 0, -.27, 0); bak(nav);
  const klor = [-1, 1].map(q => { const k = G(hand, 0, -.3, q * .62); box(k, .3, .74, .12, .05, stal, 0, -.33, 0); box(k, .42, .3, .12, .05, gummi, 0, -.66, -q * .05); bak(k); return [k, q]; });
  const grepp = G(hand, 0, -GREPP, 0); // kärlet sitter här och kan snurra runt
  // z = plats på rälsen, y = vridning, u = ut, v = upp, o = öppen klo, gx/gz = gungning
  const satt = p => {
    vagn.position.z = p.z; vagn.rotation.y = p.y; const d = Math.min(Math.max(Math.hypot(p.u, p.v), .3), L * 2 - .01), a = Math.atan2(p.v, p.u), e = a + Math.acos(d / (2 * L)), hu = Math.cos(a) * d, hv = Math.sin(a) * d;
    a1.rotation.z = e; a2.position.set(Math.cos(e) * L, Math.sin(e) * L, 0); a2.rotation.z = Math.atan2(hv - a2.position.y, hu - a2.position.x);
    hand.position.set(hu, hv, 0); hand.rotation.set(-(p.gz || 0), 0, p.gx || 0); for (const [k, q] of klor) k.rotation.x = -q * p.o;
  };
  satt(VILA); satFin(2);
  return {g, kaross, hjul, blink, hand, grepp, satt, fack};
}
