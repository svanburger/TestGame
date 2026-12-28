// =====================================================================
//  KULISS – allt runt omkring figurerna i introt och filmerna:
//  kommunhuset, torget, publiken, gässen, skynket och valaffischerna.
//
//  Allt som står stilla slås ihop med bak() till några få bitar, och
//  alla skyltar ritas på ett gemensamt ark. Därför kostar hela torget
//  ungefär lika lite att rita som ett par figurer.
// =====================================================================
import * as T from 'three';
import {mergeGeometries} from 'three';
import {M, add, box, cyl, G, F, bak} from './delar.js';

// ---------- färger ----------
const VIT = M(0xfdf8ee), GRADD = M(0xf3e7cf), PUTS = M(0xf2c568), PUTS2 = M(0xf8d583), SOCKEL = M(0xa9a39b), FOG = M(0x7d7872), TRAPP = M(0xe4d9c6), KOPPAR = M(0x6fb29b), KOPPAR2 = M(0x579882), TEGEL = M(0xb5563c),
  EK = M(0x8a4f2b), EKL = M(0xa9683a), GULD = M(0xf5bd3a, {metalness: .6, roughness: .4}), JARN = M(0x2b3b3c), STAM = M(0x7a573c), JORD = M(0x5b4030), MATTA = M(0xc9303c), TEAL = M(0x12665e);
const RUTA = M(0x4d7c90, {roughness: .2, metalness: .2}), VARM = M(0xffe2a0, {emissive: 0xffb84d, emissiveIntensity: 1.1}), LOV = [0x6f9f40, 0x86b34c, 0x5b8b3a, 0xe09a35, 0xd2703a].map(c => M(c)), BLOM = [0xe8518a, 0xffc93c, 0xfff6ea, 0xe2504a].map(c => M(c));
const FEST = [0xffb51f, 0xe8518a, 0x12a08e, 0xfff6df, 0x2f8fe0].map(c => M(c));

// ---------- små byggklossar ----------
// Kantig låda utan rundning: 12 trianglar i stället för 300. Bra till allt smått.
const KUB = new T.BoxGeometry(1, 1, 1), PRICK = new T.SphereGeometry(1, 6, 4), BOLL = new T.SphereGeometry(1, 8, 6), HUVUD = new T.SphereGeometry(1, 10, 7), OGA = new T.OctahedronGeometry(1, 0), BOLL2 = new T.SphereGeometry(1, 12, 8), BOLL3 = new T.SphereGeometry(1, 24, 16), STOLPE = new T.CylinderGeometry(1, 1, 1, 6);
const lada = (p, w, h, d, m, x, y, z, ...q) => { const o = add(p, KUB, m, x, y, z, ...q); o.scale.set(w, h, d); return o; };
// Klot i fyra finlekar: prick, liten, mellan och stor
const prick = (p, r, m, x, y, z, a = 1, b = 1, c = 1) => { const o = add(p, PRICK, m, x, y, z); o.scale.set(r * a, r * b, r * c); return o; };
const boll = (p, r, m, x, y, z, a = 1, b = 1, c = 1) => { const o = add(p, BOLL, m, x, y, z); o.scale.set(r * a, r * b, r * c); return o; };
const boll2 = (p, r, m, x, y, z, a = 1, b = 1, c = 1) => { const o = add(p, BOLL2, m, x, y, z); o.scale.set(r * a, r * b, r * c); return o; };
const boll3 = (p, r, m, x, y, z, a = 1, b = 1, c = 1) => { const o = add(p, BOLL3, m, x, y, z); o.scale.set(r * a, r * b, r * c); return o; };
const pinne = (p, r, h, m, x, y, z, ...q) => { const o = add(p, STOLPE, m, x, y, z, ...q); o.scale.set(r, h, r); return o; };
// En pinne mellan två punkter
const A = new T.Vector3(), B = new T.Vector3(), UPP = new T.Vector3(0, 1, 0);
const mellan = (p, r, m, a, b) => { A.set(...a); B.set(...b); const o = add(p, STOLPE, m); o.scale.set(r, A.distanceTo(B), r); o.position.copy(A).add(B).multiplyScalar(.5); o.quaternion.setFromUnitVectors(UPP, B.sub(A).normalize()); return o; };
// Platta ytor mellan hörn, med raka kanter: tak, gavlar och vimplar
function ytor(p, m, horn, sidor, ...q) {
  const v = []; for (const s of sidor) for (let i = 1; i < s.length - 1; i++) v.push(...horn[s[0]], ...horn[s[i]], ...horn[s[i + 1]]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return add(p, g, m, ...q);
}
// Tak som smalnar av uppåt: bredd och djup nere, bredd och djup uppe, höjd
const tak = (p, m, w, d, w2, d2, h, x, y, z) => { w /= 2; d /= 2; w2 /= 2; d2 /= 2; return ytor(p, m, [[-w, 0, d], [w, 0, d], [w, 0, -d], [-w, 0, -d], [-w2, h, d2], [w2, h, d2], [w2, h, -d2], [-w2, h, -d2]], [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]], x, y, z); };
const svarv = (p, m, pr, x, y, z, n = 14) => add(p, new T.LatheGeometry(pr.map(v => new T.Vector2(...v)), n), m, x, y, z);
// Mjuk skuggning som bakas in i färgerna: lite mörkare nere vid marken
function tona(g, y0, y1, ned = .8, blek = 0) {
  g.traverse(o => { const c = o.geometry?.attributes.color, p = o.geometry?.attributes.position; if (!c || !o.isMesh) return; for (let i = 0; i < c.count; i++) { const k = ned + (1 - ned) * Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0))); const l = (c.getX(i) * .3 + c.getY(i) * .59 + c.getZ(i) * .11) * .6 + .28; c.setXYZ(i, (c.getX(i) * (1 - blek) + l * blek * 1.05) * k, (c.getY(i) * (1 - blek) + l * blek) * k, (c.getZ(i) * (1 - blek) + l * blek * .92) * k); } }); return g;
}
// Efter bak(): bara den största biten kastar skugga. Guld, glas och lampor är så små att ingen saknar deras.
const enSkugga = g => { const d = g.children.filter(o => o.isMesh && o.castShadow).sort((a, b) => b.geometry.index.count - a.geometry.index.count); d.forEach((o, i) => { o.castShadow = !i; }); return g; };
// Före bak(): tunna och små saker (blommor, spröjs, ögon) kastar ingen skugga. Då blir skuggorna billiga att räkna ut.
const STL = new T.Vector3(), smatt = (g, grans = .2) => { g.traverse(o => { if (!o.isMesh) return; o.geometry.boundingBox || o.geometry.computeBoundingBox(); o.geometry.boundingBox.getSize(STL).multiply(o.scale); if (STL.x + STL.y + STL.z - Math.max(STL.x, STL.y, STL.z) - Math.min(STL.x, STL.y, STL.z) < grans) o.castShadow = false; }); return g; };
const utanSkugga = g => { g.traverse(o => { o.castShadow = false; }); return g; };

// Alla skyltar på ett enda ark. satt() ritar en skylt och lägger ut dess yta, klar() gör en enda form av dem.
function skyltark(B, H) {
  const c = document.createElement('canvas'); c.width = B; c.height = H; const k = c.getContext('2d'); let px = 0, py = 0, rad = 0, mat; const delar = new Map();
  return {
    satt(rot, p, w, h, tat, rita, x, y, z, ry = 0, rx = 0) {
      const W = Math.ceil(w * tat), U = Math.ceil(h * tat); if (px + W + 4 > B) { px = 0; py += rad + 4; rad = 0; } if (py + U > H) throw Error('skyltarket är fullt'); rad = Math.max(rad, U);
      k.save(); k.translate(px, py); k.beginPath(); k.rect(0, 0, W, U); k.clip(); k.textAlign = 'center'; rita(k, W, U); k.restore();
      const g = new T.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, (px + .5 + uv.getX(i) * (W - 1)) / B, 1 - (py + .5 + (1 - uv.getY(i)) * (U - 1)) / H); px += W + 4;
      const o = new T.Object3D(); o.position.set(x, y, z); o.rotation.set(rx, ry, 0, 'YXZ'); p.add(o); o.updateWorldMatrix(true, false); g.applyMatrix4(o.matrixWorld); o.removeFromParent(); if (!delar.has(rot)) delar.set(rot, []); delar.get(rot).push(g);
    },
    klar() {
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; mat = new T.MeshStandardMaterial({map: t, transparent: true, alphaTest: .02, roughness: .7});
      for (const [rot, d] of delar) { const o = new T.Mesh(mergeGeometries(d), mat); o.receiveShadow = true; rot.add(o); }
    },
  };
}
const platta = (c, w, h, f, r = .16) => { c.fillStyle = f; c.beginPath(); c.roundRect(1, 1, w - 2, h - 2, h * r); c.fill(); };
const text = (c, t, x, y, px, f, max) => { c.fillStyle = f; F(c, px); c.fillText(t, x, y, max); };
// Kommunens märke: en gås som tittar åt sidan, som alla andra
function remsa(p, m, w, pt, x) { for (const v of [0, 1]) { const g = new T.PlaneGeometry(1, 1, 1, pt.length - 1), a = g.attributes.position; pt.forEach(([z, y], i) => { for (const k of [0, 1]) a.setXYZ(i * 2 + k, x + (k ? w / 2 : -w / 2) * (v ? -1 : 1), y, z); }); g.computeVertexNormals(); add(p, g, m); } }
function gasmarke(c, x, y, k, f = '#fff6df') {
  c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = c.strokeStyle = f; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); c.ellipse(-4, 18, 30, 17, -.12, 0, 7); c.fill(); c.beginPath(); c.moveTo(-26, 14); c.lineTo(-48, 4); c.lineTo(-30, 28); c.fill(); c.lineWidth = 10; c.beginPath(); c.moveTo(16, 14); c.bezierCurveTo(30, 2, 8, -14, 16, -30); c.stroke(); c.beginPath(); c.arc(18, -33, 9, 0, 7); c.fill(); c.beginPath(); c.moveTo(24, -39); c.lineTo(42, -31); c.lineTo(24, -27); c.fill(); c.lineWidth = 4; c.beginPath(); c.moveTo(-8, 33); c.lineTo(-8, 46); c.lineTo(0, 46); c.moveTo(6, 33); c.lineTo(6, 46); c.lineTo(14, 46); c.stroke(); c.restore();
}

// ---------- fönster ----------
// Karm, spröjs, gardiner, bleck och ibland en blomlåda. y är fönstrets mitt, z väggens framsida.
function fonster(p, x, y, z, w, h, o = {}) {
  if (o.enkel) { lada(p, w + .32, h + .32, .1, VIT, x, y, z + .02); lada(p, w, h, .06, o.ljus ? VARM : RUTA, x, y, z + .06); lada(p, .08, h, .04, VIT, x, y, z + .1); lada(p, w, .08, .04, VIT, x, y + h * .12, z + .1); lada(p, w + .5, .12, .3, VIT, x, y - h / 2 - .2, z + .12); return; }
  lada(p, w + .36, h + .36, .16, VIT, x, y, z + .06); lada(p, w, h, .06, o.ljus ? VARM : RUTA, x, y, z + .13);
  if (!o.tom) { for (const q of [-1, 1]) { lada(p, w * .2, h * .92, .03, GRADD, x + q * w * .4, y, z + .165); lada(p, w * .12, h * .5, .03, GRADD, x + q * w * .27, y + h * .24, z + .165, 0, 0, q * .32); } lada(p, w, h * .13, .035, GRADD, x, y + h * .435, z + .17); }
  lada(p, .08, h, .05, VIT, x, y, z + .2); for (const q of o.rader || [-.17, .17]) lada(p, w, .07, .05, VIT, x, y + h * q, z + .2);
  lada(p, w + .6, .12, .4, VIT, x, y - h / 2 - .22, z + .16);
  if (o.krona) { lada(p, w + .7, .16, .42, VIT, x, y + h / 2 + .34, z + .18); const b = (w + .7) / 2, s = y + h / 2 + .42; ytor(p, VIT, [[x - b, s, z + .34], [x + b, s, z + .34], [x, s + .5, z + .34], [x - b, s, z], [x + b, s, z], [x, s + .5, z]], [[0, 1, 2], [1, 4, 5, 2], [3, 0, 2, 5]]); }
  else lada(p, w + .5, .14, .3, VIT, x, y + h / 2 + .24, z + .14);
  if (o.blom) { lada(p, w + .3, .3, .36, KOPPAR2, x, y - h / 2 - .02, z + .42); const n = Math.round(w * 3.2); for (let i = 0; i < n; i++) { const a = x - w / 2 + (i + .5) * w / n; prick(p, .2, LOV[i % 2], a, y - h / 2 + .16, z + .42 + (i % 2) * .06); prick(p, .13, BLOM[(i * 3 + o.blom) % 3], a + .06, y - h / 2 + .31, z + .5 - (i % 3) * .05); } }
}

// ---------- kommunhuset ----------
export const TRAPPA = {topp: 1.55, fram: -1.75};
function kommunhus(s, ark) {
  const p = G(s), Z = -7, skylta = (...a) => ark.satt(s, p, ...a);
  // väggar: sockel, två våningar, listverk och hörnkedjor
  lada(p, 26, 11, 9, PUTS, 0, 5.6, Z - 4.5); lada(p, 9.9, 9.8, .5, PUTS2, 0, 6.1, Z); lada(p, 26.5, 1.55, 9.5, SOCKEL, 0, .775, Z - 4.5); lada(p, 26.7, .14, 9.7, TRAPP, 0, 1.6, Z - 4.5);
  for (let i = 0; i < 2; i++) lada(p, 26.54, .035, 9.54, FOG, 0, .5 + i * .5, Z - 4.5); for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) for (const q of [-1, 1]) lada(p, .035, .5, .03, FOG, q * (5.6 + i * .95 + (r % 2) * .45), .25 + r * .5, Z + .26);
  lada(p, 26.3, .3, 9.3, VIT, 0, 6.95, Z - 4.5); lada(p, 26.5, .1, 9.6, GRADD, 0, 7.13, Z - 4.5);
  lada(p, 26.3, .3, 9.4, VIT, 0, 10.75, Z - 4.5); lada(p, 26.7, .18, 9.9, GRADD, 0, 10.98, Z - 4.5); lada(p, 27.2, .24, 10.4, VIT, 0, 11.18, Z - 4.5); for (let i = 0; i < 44; i++) lada(p, .24, .2, .2, VIT, -12.9 + i * .6, 10.98, Z + .5);
  for (const q of [-1, 1]) { for (let i = 0; i < 15; i++) lada(p, i % 2 ? .9 : 1.25, .52, .16, VIT, q * (12.98 - (i % 2 ? .45 : .625)), 1.98 + i * .6, Z + .05); lada(p, .5, 9.1, .16, VIT, q * 4.75, 6.2, Z + .28); mellan(p, .09, KOPPAR2, [q * 5.25, 10.7, Z + .2], [q * 5.25, 1.5, Z + .2]); for (const y of [3.4, 6.2, 9]) lada(p, .28, .1, .24, KOPPAR2, q * 5.25, y, Z + .18); }
  for (const q of [-1, 1]) for (const [i, x] of [6.95, 9.1, 11.2].entries()) { fonster(p, q * x, 4.35, Z, 1.25, 2.7, {krona: true, ljus: q > 0 && i === 1}); fonster(p, q * x, 8.95, Z, 1.25, 1.85, {blom: i + 1, rader: [.1], ljus: q < 0 && i === 2}); }
  for (const q of [-1, 1]) fonster(p, q * 3.2, 9.3, Z + .25, 1.2, 1.7, {rader: [.1]});
  // taket med kupor, skorstenar och klocktorn
  tak(p, KOPPAR, 27.4, 10.6, 24, 5.4, 2.3, 0, 11.3, Z - 4.5); tak(p, KOPPAR2, 24.1, 5.5, 20, .4, 1, 0, 13.6, Z - 4.5); for (let i = -12; i <= 12; i++) mellan(p, .045, KOPPAR2, [i * 1.12, 11.3, Z + .84], [i * .98, 13.62, Z - 1.76]);
  for (const x of [-9.4, -5.8, 5.8, 9.4]) { lada(p, 1.5, 1.4, 1.8, VIT, x, 12.2, Z - .1); cyl(p, .42, .42, .1, RUTA, x, 12.3, Z + .84, Math.PI / 2); add(p, new T.TorusGeometry(.45, .08, 6, 16), VIT, x, 12.3, Z + .87); add(p, new T.CylinderGeometry(.95, .95, 2, 12, 1, false, -Math.PI / 2, Math.PI), KOPPAR2, x, 12.75, Z - .1, Math.PI / 2, Math.PI, 0).scale.set(1, 1, .7); }
  for (const x of [-8, 8]) { lada(p, 1.1, 2.6, .9, TEGEL, x, 14.2, Z - 5.5); lada(p, 1.35, .25, 1.15, GRADD, x, 15.5, Z - 5.5); }
  const tz = Z - 3, tf = tz + 2.3; lada(p, 4.6, 5.2, 4.6, PUTS2, 0, 13.4, tz); for (const q of [-1, 1]) lada(p, .6, 5.2, 4.75, VIT, q * 2.1, 13.4, tz); lada(p, 5.1, .3, 5.1, VIT, 0, 15.95, tz); lada(p, 5.5, .2, 5.5, GRADD, 0, 16.2, tz);
  tak(p, KOPPAR, 5.6, 5.6, 2.9, 2.9, 1.3, 0, 16.3, tz); cyl(p, 1.15, 1.25, .35, VIT, 0, 17.7, tz); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .52; cyl(p, .13, .13, 1.4, VIT, Math.sin(a) * .95, 18.5, tz + Math.cos(a) * .95); } boll2(p, .42, GULD, 0, 18.35, tz, 1, 1.1, 1); svarv(p, KOPPAR, [[1.4, 0], [1.35, .15], [1.15, .75], [.7, 1.2], [.18, 1.55], [.1, 2.1], [0, 2.9]], 0, 19.15, tz, 16); boll2(p, .2, GULD, 0, 21.9, tz);
  add(p, new T.TorusGeometry(1.32, .15, 8, 32), GULD, 0, 14, tf + .08); skylta(2.6, 2.6, 130, (c, w) => {
    c.translate(w / 2, w / 2); c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, w * .49, 0, 7); c.fill(); c.strokeStyle = '#2b3b3c'; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { c.lineWidth = w * (i % 3 ? .018 : .035); c.beginPath(); c.moveTo(0, -w * .43); c.lineTo(0, -w * (i % 3 ? .39 : .35)); c.stroke(); c.rotate(Math.PI / 6); }
    for (const [v, l, b] of [[-.5 * Math.PI / 6 / 6, .24, .05], [-Math.PI / 6, .36, .032]]) { c.save(); c.rotate(v); c.lineWidth = w * b; c.beginPath(); c.moveTo(0, w * .05); c.lineTo(0, -w * l); c.stroke(); c.restore(); } c.fillStyle = '#c9303c'; c.beginPath(); c.arc(0, 0, w * .04, 0, 7); c.fill(); }, 0, 14, tf + .1);

  // trappan: sju politiker, fyra steg och en röd matta
  for (let i = 0; i < 4; i++) { const f = TRAPPA.fram + (3 - i) * .36, h = .3875 * (i + 1); box(p, 13.4, .4, f + 7.2, .05, TRAPP, 0, h - .2, (f - 7.2) / 2); lada(p, 13.44, .05, .02, FOG, 0, h - .37, f - .01); lada(p, 2.5, .02, i === 3 ? 4.5 : .4, MATTA, 0, h + .012, i === 3 ? f - 2.25 : f - .18); lada(p, 2.5, .39, .02, MATTA, 0, h - .19, f + .012); for (const q of [-1, 1]) { lada(p, .1, .024, i === 3 ? 4.5 : .4, GULD, q * 1.15, h + .013, i === 3 ? f - 2.25 : f - .18); lada(p, .1, .39, .024, GULD, q * 1.15, h - .19, f + .013); } }
  lada(p, 2.5, .02, 1.2, MATTA, 0, .02, -.1);
  for (const q of [-1, 1]) { // vangstycken med urnor
    lada(p, 1.1, 1.9, 6.4, SOCKEL, q * 7.2, .95, -4.05); lada(p, 1.35, .18, 6.65, TRAPP, q * 7.2, 1.95, -4.05); svarv(p, GRADD, [[0, 0], [.34, 0], [.34, .08], [.14, .18], [.16, .3], [.46, .56], [.5, .82], [.6, .88], [.56, .94], [0, .9]], q * 7.2, 2.04, -1.45, 16);
    for (let i = 0; i < 13; i++) { const a = i * 2.4, r = .1 + (i % 4) * .13; boll(p, .24, LOV[i % 3 ? 1 : 0], q * 7.2 + Math.sin(a) * r, 3.05 + (.5 - r) * .5, -1.45 + Math.cos(a) * r); prick(p, .13, BLOM[i % 4], q * 7.2 + Math.sin(a + .4) * r * 1.15, 3.22 + (.5 - r) * .6, -1.45 + Math.cos(a + .4) * r * 1.15); }
  }
  // portalen: pelare, skylt, balkong och en dörr som är större än den behöver
  for (const q of [-3.6, -1.8, 1.8, 3.6]) { lada(p, .98, .22, .98, VIT, q, 1.66, -6.1); svarv(p, VIT, [[.46, 0], [.48, .08], [.4, .2], [.36, .3], [.36, 1.6], [.3, 5.1], [.36, 5.16], [.32, 5.24], [.45, 5.45], [.45, 5.5]], q, 1.75, -6.1, 14); lada(p, .98, .16, .98, VIT, q, 7.2, -6.1); }
  lada(p, 9.2, .8, 2.3, GRADD, 0, 7.66, -6.3); lada(p, 9.5, .16, 2.6, VIT, 0, 8.12, -6.3); lada(p, 9.3, .1, 2.4, VIT, 0, 7.31, -6.3);
  for (const z of [-5.1]) { lada(p, 9.1, .14, .22, VIT, 0, 9.06, z); lada(p, 9.1, .1, .22, VIT, 0, 8.25, z); for (let i = 0; i < 25; i++) svarv(p, VIT, [[.05, 0], [.1, .22], [.05, .5], [.06, .74]], -4.3 + i * .358, 8.28, z, 6); } for (const x of [-4.55, 0, 4.55]) { lada(p, .4, 1, .4, VIT, x, 8.7, -5.1); boll2(p, .22, VIT, x, 9.35, -5.1); }
  for (const q of [-1, 1]) lada(p, .16, .14, 1.9, VIT, q * 4.5, 9.06, -6); lada(p, 1.8, 2.3, .16, VIT, 0, 9.35, Z + .32); for (const q of [-.4, .4]) { lada(p, .7, 2, .08, RUTA, q, 9.25, Z + .4); lada(p, .7, .06, .06, VIT, q, 9.3, Z + .45); }
  for (const x of [-2.27, 2.27]) for (const [r, m] of [[1.5, FEST[0]], [1.08, FEST[3]], [.66, FEST[2]]]) add(p, new T.CylinderGeometry(r, r * .96, .06, 18, 1, false, Math.PI / 2, Math.PI), m, x, 9, -4.93 + (1.5 - r) * .08, Math.PI / 2, 0, 0).scale.z = .62; // festrosetter
  lada(p, 3, 4.9, .2, VIT, 0, 4, Z + .3); add(p, new T.CylinderGeometry(1.24, 1.24, .1, 24, 1, false, Math.PI / 2, Math.PI), VARM, 0, 5, Z + .42, -Math.PI / 2, 0, 0); for (let i = -1; i <= 1; i++) mellan(p, .035, VIT, [0, 5, Z + .5], [Math.sin(i * .8) * 1.2, 5 + Math.cos(i * .8) * 1.2, Z + .5]); lada(p, 2.7, .14, .2, VIT, 0, 4.98, Z + .45);
  for (const q of [-1, 1]) { box(p, 1.2, 3.35, .14, .04, EK, q * .62, 3.22, Z + .44); for (const [y, h] of [[4.15, 1.15], [2.95, .85], [2.05, .65]]) { lada(p, .9, h, .05, EKL, q * .62, y, Z + .52); lada(p, .72, h - .18, .05, EK, q * .62, y, Z + .535); } mellan(p, .035, GULD, [q * .16, 2.75, Z + .62], [q * .16, 3.4, Z + .62]); }
  for (const q of [-1, 1]) { lada(p, .1, .1, .4, JARN, q * 2.7, 6.05, Z + .4); lada(p, .34, .5, .34, VARM, q * 2.7, 5.7, Z + .55); lada(p, .42, .07, .42, JARN, q * 2.7, 5.42, Z + .55); tak(p, JARN, .5, .5, .08, .08, .28, q * 2.7, 5.95, Z + .55); }
  skylta(8.6, .72, 150, (c, w, h) => { c.letterSpacing = '4px'; text(c, 'FJÄRHÄLLA KOMMUNHUS', w / 2, h * .78, 82, '#7d4a1a', w * .96); }, 0, 7.67, -5.13);
  // nummerlappar i slutet av raden, för ordningens skull
  cyl(p, .24, .28, .08, JARN, -6.1, 1.6, -3.5); cyl(p, .04, .04, 1, JARN, -6.1, 2.05, -3.5); box(p, .82, .96, .16, .05, MATTA, -6.1, 2.95, -3.52); skylta(.74, .88, 170, (c, w, h) => { platta(c, w, h, '#fffaf0', .08); c.fillStyle = '#c9303c'; c.fillRect(0, 0, w, h * .3); text(c, 'Kölapp', w / 2, h * .22, 30, '#fff'); text(c, '1', w / 2, h * .7, 60, '#24272c'); text(c, 'Nu: 47', w / 2, h * .91, 23, '#24272c'); }, -6.1, 2.95, -3.43);
  // rabatter längs väggen och klippta träd i krukor
  for (const q of [-1, 1]) { lada(p, 4.8, .5, 1, TRAPP, q * 10.4, .25, Z + 1); for (let i = 0; i < 13; i++) { boll(p, .38, LOV[i % 3], q * (8.3 + i * .35), .62, Z + 1 + (i % 2) * .2 - .1); prick(p, .15, BLOM[(i * 2 + 1) % 4], q * (8.3 + i * .35) + .1, .97, Z + 1.2 - (i % 3) * .16); } }
  return enSkugga(tona(bak(smatt(p, .3)), 0, 7, .82));
}

// ---------- träd, lyktor och annat på torget ----------
const lovklot = (a, b) => { const g = new T.SphereGeometry(1, a, b), p = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + .085 * Math.sin(v.x * 6 + v.y * 5) * Math.cos(v.z * 7) * (1 - v.y * v.y)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }, lovform = lovklot(10, 7), lovfin = lovklot(22, 16);
function trad(p, x, z, k, m, form = lovform) {
  const g = G(p, x, 0, z, x * 3 + z); g.scale.setScalar(k); cyl(g, .15, .28, 2.6, STAM, 0, 1.3, 0); mellan(g, .09, STAM, [0, 2, 0], [.8, 3, .2]); mellan(g, .08, STAM, [0, 1.9, 0], [-.75, 3, .1]);
  for (const [i, [a, b, c, q]] of [[0, 3.7, 0, 1.4], [.95, 3.1, .3, .95], [-.9, 3.2, .2, 1], [.2, 4.7, .1, 1], [.1, 3, -.9, .95], [-.3, 3.05, .95, .88]].entries()) add(g, form, LOV[m === 0 && i % 3 === 1 ? 1 : m === 3 && i % 3 === 1 ? 4 : m], a, b, c, a * 3, b * 2).scale.setScalar(q);
}
function lykta(p, x, z) {
  cyl(p, .2, .28, .5, JARN, x, .25, z); cyl(p, .07, .1, 3.6, JARN, x, 2.2, z); lada(p, 1.3, .07, .07, JARN, x, 3.9, z); for (const q of [-1, 1]) { add(p, HUVUD, VARM, x + q * .6, 4.22, z).scale.setScalar(.26); cyl(p, .1, .15, .14, JARN, x + q * .6, 3.98, z); cyl(p, .03, .16, .14, JARN, x + q * .6, 4.5, z); } boll(p, .11, GULD, x, 4.05, z);
}
function lador(p, x, z, w, ry = 0) { const g = G(p, x, 0, z, ry); lada(g, w, .6, .8, EKL, 0, .32, 0); for (const y of [.18, .46]) lada(g, w + .03, .03, .83, EK, 0, y, 0); const n = Math.round(w * 3); for (let i = 0; i < n; i++) { const a = -w / 2 + (i + .5) * w / n; boll(g, .27, LOV[i % 3], a, .72, (i % 2) * .24 - .12); prick(g, .14, BLOM[(i * 2 + i % 3) % 4], a + .05, .98, (i % 2) * -.22 + .12); } }
export function bank(p, x, y, z, ry, w = 2.2, m = EKL) { const g = G(p, x, y, z, ry); for (const q of [-1, 1]) { lada(g, .1, .48, .6, JARN, q * w * .4, .24, 0); lada(g, .1, .8, .08, JARN, q * w * .4, .85, -.32, -.18); } for (let i = 0; i < 4; i++) lada(g, w, .07, .15, m, 0, .5, .24 - i * .17); for (let i = 0; i < 3; i++) lada(g, w, .15, .06, m, 0, .74 + i * .2, -.31 - i * .035, -.18); return g; }
// Vimplar som hänger i en båge mellan två punkter
function vimplar(p, a, b, n, hang) {
  const q = i => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * hang, a[2] + (b[2] - a[2]) * t]; };
  for (let i = 0; i < n; i++) { const u = q(i), v = q(i + 1), m = q(i + .5); mellan(p, .015, VIT, u, v); const e = [.86, .14].map(k => u.map((c, j) => c * k + v[j] * (1 - k))), s = [m[0], m[1] - .62, m[2]]; ytor(p, FEST[i % 5], [e[0], e[1], s], [[0, 2, 1], [0, 1, 2]]); }
}
// Hus runt torget: butik nere, bostäder uppe
function stadshus(p, sk, x, z, ry, w, h, farg, takfarg, o = {}) {
  const g = G(p, x, 0, z, ry), v = M(farg), d = 6, t = M(takfarg), n = Math.round(w / 2.3); lada(g, w, h, d, v, 0, h / 2, -d / 2); lada(g, w + .1, .6, d + .1, SOCKEL, 0, .3, -d / 2); lada(g, w + .3, .22, d + .3, VIT, 0, h, -d / 2); lada(g, w + .14, .16, d + .14, VIT, 0, 3.75, -d / 2); for (const q of [-1, 1]) lada(g, .28, h, .1, VIT, q * (w / 2 - .14), h / 2, .02);
  if (o.gavel) ytor(g, v, [[-w / 2, h, 0], [w / 2, h, 0], [0, h + w * .38, 0]], [[0, 1, 2]]); const s = w * .38, b = w / 2 + .35;
  if (o.gavel) { ytor(g, t, [[-b, h - .2, .4], [0, h + s + .15, .4], [0, h + s + .15, -d], [-b, h - .2, -d], [b, h - .2, .4], [b, h - .2, -d]], [[0, 1, 2, 3], [4, 5, 2, 1]]); for (const q of [-1, 1]) mellan(g, .11, VIT, [q * b, h - .2, .4], [0, h + s + .15, .4]); fonster(g, 0, h + s * .32, 0, .8, 1, {enkel: true}); }
  else { tak(g, t, w + .9, d + .9, w - 1, 1, 2.3, 0, h + .1, -d / 2); lada(g, .8, 1.6, .7, TEGEL, w * .28, h + 2, -d / 2 - .4); lada(g, 1, .16, .9, GRADD, w * .28, h + 2.8, -d / 2 - .4); }
  for (let i = 0; i < n; i++) for (let y = 5.3; y < h - .8; y += 2.5) fonster(g, (i - (n - 1) / 2) * 2.2, y, 0, 1, 1.35, {enkel: true, ljus: (i + y * 2 | 0) % 4 === 0});
  for (const q of [-1, 1]) { lada(g, w * .32, 2, .1, VIT, q * w * .29, 1.95, 0); lada(g, w * .32 - .24, 1.76, .1, q < 0 ? VARM : RUTA, q * w * .29, 1.95, .04); lada(g, .07, 1.8, .06, VIT, q * w * .29, 1.95, .1); } lada(g, 1.3, 2.6, .12, VIT, 0, 1.6, 0); lada(g, 1.02, 2.35, .12, t, 0, 1.5, .04); lada(g, .7, 1, .06, RUTA, 0, 1.95, .1); lada(g, 1.5, .3, .8, SOCKEL, 0, .15, .3);
  if (o.markis) { const m = M(o.markis), k = Math.round(w * 1.7), l = (w - .6) / k; for (let i = 0; i < k; i++) { const a = -w / 2 + .3 + i * l; ytor(g, i % 2 ? VIT : m, [[a, 3.35, .06], [a + l, 3.35, .06], [a + l, 2.85, 1.15], [a, 2.85, 1.15], [a, 2.62, 1.17], [a + l, 2.62, 1.17]], [[3, 2, 1, 0], [4, 5, 2, 3], [0, 1, 2, 3]]); } }
  if (o.skylt) sk(g, w * .74, .5, 70, (c, W, H) => { platta(c, W, H, o.sf || '#24443f', .3); text(c, o.skylt, W / 2, H * .76, H * .74, o.st || '#ffe9b8', W * .9); }, 0, 3.72, .16);
}
function kiosk(p, sk, x, z, ry) {
  const g = G(p, x, 0, z, ry); box(g, 3.6, 1.2, 2.2, .08, M(0xe2504a), 0, .7, 0); for (let i = 0; i < 9; i++) lada(g, .2, 1.15, .04, VIT, -1.6 + i * .4, .7, 1.1); lada(g, 3.4, 1.3, .1, VARM, 0, 1.95, -.7); for (const a of [-1.7, 1.7]) for (const b of [-1, 1]) lada(g, .16, 1.6, .16, VIT, a, 2, b); box(g, 3.9, .12, .7, .04, EKL, 0, 1.34, 1.25); tak(g, M(0xe2504a), 4.6, 3.3, 3.2, 1.2, .8, 0, 2.8, .1); lada(g, 4.6, .16, 3.3, VIT, 0, 2.76, .1);
  const v = G(g, 1.1, 3.7, .3, .3); boll2(v, .3, M(0xe9a85c), 0, 0, 0, 3.4, .95, .95).rotation.z = .12; boll2(v, .2, M(0xb8452c), 0, .22, 0, 6, .95, 1).rotation.z = .12; for (let i = 0; i < 7; i++) boll(v, .1, FEST[0], -.85 + i * .28, .42 + (i % 2) * .05 + (i - 3) * .03, .06, 1.3, .7, 1); // korven på taket
  for (const [i, m] of [FEST[0], M(0xc9303c)].entries()) { cyl(g, .09, .11, .34, m, -1.3 + i * .3, 1.56, 1.25); add(g, new T.ConeGeometry(.08, .16, 8), m, -1.3 + i * .3, 1.8, 1.25); }
  sk(g, 2.5, .62, 110, (c, W, H) => { platta(c, W, H, '#fff6df', .3); text(c, 'KORV', W / 2, H * .8, H * .84, '#c9303c'); }, -.6, 3.24, 1.12, 0, -.7); sk(g, 1.5, .5, 110, (c, W, H) => { platta(c, W, H, '#24443f', .2); text(c, 'Mos eller mos', W / 2, H * .64, 23, '#fff6df'); }, .2, 1.02, 1.63);
}
// Statyn i fontänen: en gås, eftersom alla kunde enas om den
function fontan(p, sk, x, z) {
  const g = G(p, x, 0, z), br = M(0x7d9c86, {roughness: .6}), va = M(0x7cc4dc, {roughness: .2, metalness: .2}); svarv(g, TRAPP, [[2.6, 0], [2.6, .55], [2.75, .6], [2.75, .72], [2.35, .72], [2.3, .4]], 0, 0, 0, 28); cyl(g, 2.35, 2.35, .06, va, 0, .55, 0); svarv(g, TRAPP, [[.8, 0], [.8, .3], [.55, .5], [.5, 1.4], [.75, 1.6], [.75, 1.75], [0, 1.75]], 0, .3, 0, 18);
  const b = G(g, 0, 2.05, 0, Math.PI + .5); b.scale.setScalar(1.5); gaskropp(b, {kropp: br, hals: br, vit: br, nabb: br, oga: br}); for (let i = 0; i < 8; i++) { const a = i * .785; for (let k = 0; k < 4; k++) boll(g, .09, va, Math.sin(a) * (1.05 + k * .26), 1.15 - k * k * .09, Math.cos(a) * (1.05 + k * .26), 1, 1.4, 1); }
  sk(g, 1.9, .5, 90, (c, W, H) => { platta(c, W, H, '#8a6a2c', .12); text(c, 'Till minne av', W / 2, H * .42, 17, '#ffe9b8'); text(c, 'nästa beslut', W / 2, H * .82, 19, '#ffe9b8'); }, 0, .36, -2.72, Math.PI);
}

// ---------- publiken ----------
// Små människor i samma stil som huvudpersonerna, men lättare: cirka 1 900 trianglar var. Alla i en grupp är ett enda nät.
// Ansiktena ritas på ett ark, och hopp, vaj och vinkningar räknas ut av grafikkortet, så ingen dator behöver flytta någon.
const HUVUDY = 1.7, mjukt = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const ANSIKTEN = [ // iris, bryn, brynform, mun, kind
  [0x5a3418, '#3a2414', 'bage', 7, '#e2644e'], [0x3f7fae, '#a8752e', 'rak', 0, '#ee7a68'], [0x2e1a10, '#160d0a', 'tjock', 3, '#a8402e'], [0x4a8a55, '#8f8a84', 'bage', 2, '#e8705e'],
  [0x4a2a14, '#241610', 'bage', 7, '#c8583e'], [0x5c88a8, '#7a3a1a', 'rak', 6, '#ec7460'], [0x3a2212, '#1d120d', 'rak', 3, '#b34e36'], [0x3c7a8a, '#c79a48', 'bage', 3, '#f07c6c'],
].map(([iris, bryn, form, mun, kind], i) => ({iris: '#' + iris.toString(16).padStart(6, '0'), bryn, form, mun, kind, frans: i % 2 === 0, frakne: i === 5 || i === 7}));
const BRYNF = {bage: 'M-46 14C-26 -18 14 -24 46 8C48 16 40 18 34 14C10 -4 -18 0 -36 20C-44 24 -50 20 -46 14Z', rak: 'M-46 10C-20 -12 20 -18 46 2C50 12 42 16 34 12C8 2 -18 4 -36 18C-46 22 -52 16 -46 10Z', tjock: 'M-50 10C-26 -22 26 -28 50 2C54 16 44 20 36 16C10 8 -18 10 -38 24C-50 28 -58 18 -50 10Z'};
function ansiktsark() { // rutan är 256 bildpunkter och täcker 0,72 av figurens mått
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const k = c.getContext('2d'), E = 256 / .72;
  ANSIKTEN.forEach((a, i) => {
    k.save(); k.translate(i % 4 * 256 + 128, (i >> 2) * 256 + 128); k.lineCap = k.lineJoin = 'round';
    for (const q of [-1, 1]) {
      const g = k.createRadialGradient(q * .235 * E, .13 * E, 2, q * .235 * E, .13 * E, .11 * E); g.addColorStop(0, a.kind + '88'); g.addColorStop(1, a.kind + '00'); k.fillStyle = g; k.fillRect(q * .235 * E - 42, .13 * E - 42, 84, 84);
      if (a.frakne) { k.fillStyle = '#b5663a99'; for (const [x, y] of [[.17, .1], [.22, .13], [.26, .09], [.2, .17]]) { k.beginPath(); k.arc(q * x * E, y * E, 3, 0, 7); k.fill(); } }
      k.save(); k.translate(q * .15 * E, -.015 * E); k.beginPath(); k.ellipse(0, 0, .078 * E, .094 * E, 0, 0, 7); k.fillStyle = '#f7f0e4'; k.fill(); k.clip(); k.fillStyle = '#4a2a2033'; k.fillRect(-40, -40, 80, 20);
      k.fillStyle = a.iris; k.beginPath(); k.arc(-q * 2, 3, .064 * E, 0, 7); k.fill(); k.lineWidth = 4; k.strokeStyle = '#00000055'; k.stroke(); k.fillStyle = '#0c0908'; k.beginPath(); k.arc(-q * 2, 3, .039 * E, 0, 7); k.fill(); k.fillStyle = '#fff'; k.beginPath(); k.arc(-q * 2 - 7, -6, 6.5, 0, 7); k.arc(-q * 2 + 8, 12, 3, 0, 7); k.fill(); k.restore();
      k.strokeStyle = '#2a1613'; k.lineWidth = 7; k.beginPath(); k.ellipse(q * .15 * E, -.012 * E, .08 * E, .096 * E, 0, Math.PI * 1.12, Math.PI * 1.88); k.stroke(); if (a.frans) { k.lineWidth = 5; for (const e of [0, 1]) { k.beginPath(); k.moveTo(q * (.215 - e * .02) * E, (-.05 - e * .025) * E); k.lineTo(q * (.248 - e * .02) * E, (-.075 - e * .03) * E); k.stroke(); } }
      k.save(); k.translate(q * .155 * E, -.155 * E); k.scale(q * .62, .62); k.fillStyle = a.bryn; k.fill(new Path2D(BRYNF[a.form])); k.restore();
    }
    k.translate(0, .205 * E); const m = a.mun; // munnen: glada lägen, precis som huvudpersonernas
    if (m === 0) { k.strokeStyle = '#6a2a20'; k.lineWidth = 6; k.beginPath(); k.moveTo(-30, -8); k.quadraticCurveTo(0, 20, 30, -8); k.stroke(); }
    else { const w = {7: 34, 3: 26, 2: 27, 6: 33}[m], h = {7: 34, 3: 36, 2: 24, 6: 24}[m]; k.beginPath(); k.moveTo(-w, -9); k.quadraticCurveTo(0, -3, w, -9); k.bezierCurveTo(w * .8, h, -w * .8, h, -w, -9); k.closePath(); k.save(); k.clip(); k.fillStyle = '#5b1220'; k.fillRect(-50, -40, 100, 90); k.fillStyle = '#e8606a'; k.beginPath(); k.ellipse(0, h * .8, w * .6, h * .45, 0, 0, 7); k.fill(); k.fillStyle = '#fffaf0'; k.fillRect(-50, -20, 100, m === 6 ? 24 : 20); k.restore(); k.strokeStyle = '#6a2a20'; k.lineWidth = 4.5; k.stroke(); }
    k.restore();
  });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.premultiplyAlpha = true; t.anisotropy = 4; return t;
}

// Samlar ihop former till ett nät. led = [axelns plats, hur mycket armen vinkar]
function samlare() {
  const pos = [], nor = [], far = [], uv = [], led = [], fas = [], ix = [], v = new T.Vector3(), n = new T.Vector3(), nm = new T.Matrix3(), c = new T.Color(), cache = new Map();
  return {
    lagg(g, m, farg, o = {}) {
      const P = g.attributes.position, N = g.attributes.normal, bas = pos.length / 3, I = g.index; nm.getNormalMatrix(m);
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i); const u = o.uv ? o.uv(v) : null, l = o.led ? mjukt(0, .5, o.led[3] - v.y * 0 + (o.vikt ? o.vikt(i, P.count) : 1) - o.led[3]) : 0; const f = typeof farg === 'function' ? farg(v, i) : farg; let h = cache.get(f); if (!h) cache.set(f, h = c.set(f).toArray()); const y0 = v.y;
        const sk = o.ao ? o.ao(v, y0) : 1; v.applyMatrix4(m); n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); far.push(h[0] * sk, h[1] * sk, h[2] * sk); uv.push(...(u || [0, 0])); led.push(...(o.led ? [o.led[0], o.led[1], o.led[2], l * o.led[3]] : [0, 0, 0, 0])); fas.push(o.fas || 0);
      }
      if (I) for (let i = 0; i < I.count; i++) ix.push(bas + I.getX(i)); else for (let i = 0; i < P.count; i++) ix.push(bas + i);
    },
    klar() { const g = new T.BufferGeometry(), a = (k, d, s) => g.setAttribute(k, new T.Float32BufferAttribute(d, s)); a('position', pos, 3); a('normal', nor, 3); a('color', far, 3); a('uv', uv, 2); a('led', led, 4); a('fas', fas, 1); g.setIndex(ix); g.computeBoundingSphere(); g.boundingSphere.radius += .5; return g; },
  };
}
const klotform = (a, b, f) => { const g = new T.SphereGeometry(1, a, b), p = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); const n = g.attributes.normal; for (let y = 0; y <= b; y++) { const i = y * (a + 1), j = i + a; v.set(n.getX(i) + n.getX(j), n.getY(i) + n.getY(j), n.getZ(i) + n.getZ(j)).normalize(); n.setXYZ(i, v.x, v.y, v.z); n.setXYZ(j, v.x, v.y, v.z); } return g; };
const kind = v => 1 + .07 * Math.exp(-(((v.y + .28) / .3) ** 2)) * mjukt(-.4, .5, v.z);
let former; // grundformerna byggs en gång och återanvänds för alla i publiken
function publikformer() {
  if (former) return former;
  const linje = (x, y, z, bak = -.5, sida = -.18, pann = .52) => z > 0 ? sida + (pann - sida) * mjukt(.05, .62, z) : sida + (bak - sida) * mjukt(0, .6, -z);
  const har = (tj, o = {}) => klotform(18, 11, v => { const {x, y, z} = v, g = linje(x, y, z, o.bak, o.sida, o.pann), m = mjukt(-.06, .16, y - g) * (o.kal ? mjukt(.62, .38, y) : 1), krull = o.krull ? 1 + o.krull * Math.sin(x * 11 + y * 3) * Math.sin(y * 12) * Math.sin(z * 11 + 1) : 1, r = (m > .02 ? 1.0 + tj * m : .9) * krull + (o.bena && y > .3 ? .05 * mjukt(.5, 0, Math.abs(x - .25)) * -1 + .05 : 0); v.set(x * r * .405, y * r * .43, z * r * .405 - .01); });
  // page och långt hår: under öronen faller håret rakt ner i stället för att följa hakan
  const fall = (langd, pann) => klotform(20, 13, v => { const {x, y, z} = v, a = Math.atan2(x, z), fram = mjukt(.95, .62, Math.abs(a)) * mjukt(pann + .12, pann - .06, y), ned = y < -.05; const r = fram > .4 ? .86 : 1.17, h = Math.hypot(x, z) || 1, R = fram > .4 ? h * r : ned ? 1.13 + .05 * mjukt(0, 1, -y) : h * r; v.set(x / h * R * .405, ned && fram <= .4 ? y * .43 * langd : y * r * .435, z / h * R * .405 - .02 - (fram > .4 ? .1 : 0)); });
  const sjal = klotform(20, 13, v => { const {x, y, z} = v, f = z > 0 ? (x / .74) ** 2 + ((y + .06) / .7) ** 2 : 9, r = f < .86 ? .88 : f < 1.35 ? 1.13 : 1.09; v.set(x * r * .42, y * r * .45, z * r * .42 - .01); });
  former = {
    huvud: klotform(18, 12, v => { const k = kind(v); v.set(v.x * .4 * k, v.y * .43, v.z * .4 * (v.z > 0 ? 1 + .03 * mjukt(.1, -.5, v.y) : 1)); }), oga: 0, klot: new T.SphereGeometry(1, 9, 6), liten: new T.SphereGeometry(1, 6, 4),
    har: {kort: har(.13), sned: har(.17, {bena: 1, pann: .46}), afro: har(.42, {krull: .035, bak: -.55, sida: -.3, pann: .6}), lock: har(.24, {krull: .07, bak: -.55, pann: .5}), krans: har(.13, {kal: 1, pann: 2}), under: har(.09, {pann: .8, bak: -.5}), page: fall(1.02, .5), lugg: fall(1.0, .22), lang: fall(1.75, .5)}, sjal,
    svarv: (pr, n = 14, z = .8) => { const g = new T.LatheGeometry(pr.map(q => new T.Vector2(...q)), n); g.scale(1, 1, z); return g; },
    ring: new T.TorusGeometry(1, .1, 4, 12), halv: new T.CylinderGeometry(1, 1, 1, 9, 3),
  };
  former.kropp = {troja: former.svarv([[0, .52], [.27, .53], [.31, .62], [.32, .74], [.31, .9], [.29, 1.06], [.23, 1.2], [.14, 1.29], [0, 1.31]]), kappa: former.svarv([[0, .3], [.36, .31], [.385, .36], [.36, .56], [.33, .74], [.31, .92], [.29, 1.08], [.23, 1.21], [.14, 1.3], [0, 1.32]]), kjol: former.svarv([[0, .34], [.4, .35], [.41, .4], [.33, .6], [.27, .78], [.285, .92], [.27, 1.08], [.22, 1.2], [.13, 1.29], [0, 1.31]])};
  // Randiga plagg: varje rand har egna kanter, så att färgerna möts skarpt
  former.randN = {}; for (const [n, pr] of [['troja', [[.27, .53], [.32, .72], [.305, .9], [.27, 1.1], [.14, 1.29]]], ['kjol', [[.4, .35], [.35, .54], [.29, .74], [.285, .92], [.25, 1.12], [.13, 1.29]]]]) { const d = [[0, pr[0][1]], pr[0]]; for (let i = 0; i < pr.length - 1; i++) { if (i) d.push(pr[i]); d.push(pr[i + 1]); } d.splice(0, 1); former.randN[n] = d.length; former.kropp[n + 'R'] = former.svarv(d); }
  return former;
}
const M4 = new T.Matrix4(), MP = new T.Matrix4(), QQ = new T.Quaternion(), EU = new T.Euler(), PO = new T.Vector3(), SK = new T.Vector3();
// Ett utseende per person: [hud, frisyr, hårfärg, plagg, plaggfärg, extrafärg, byxor, ansikte, tillbehör, armar]
const FOLKET = [
  [0xf0b98e, 'page', 0xb5562a, 'kappa', 0x2f8f86, 0xffd98a, 0x31465e, 0, 'halsduk', 'vink'], [0x8a5534, 'lock', 0x24160f, 'troja', 0xf0b030, 0xfff6df, 0x33506e, 2, '', 'jubel'], [0xf6cdaa, 'krans', 0xd8d4cc, 'troja', 0x7a8f5a, 0xf2ead8, 0x6b5a48, 3, 'glas', 'vink'],
  [0xe8a97a, 'lang', 0x3a2418, 'kjol', 0xd9566a, 0xffffff, 0xe8a97a, 4, '', 'jubel'], [0x5f3a26, 'afro', 0x1c120e, 'troja', 0x3f78b8, 0xffcf5a, 0x2b3448, 6, 'rand', 'jubel'], [0xf4c49e, 'mossa', 0xe2504a, 'troja', 0x35557a, 0xe2504a, 0x5a4a3c, 5, '', 'flagga'],
  [0xc98a5c, 'sjal', 0x8f6fc0, 'kappa', 0x574a8c, 0x8f6fc0, 0x33304a, 0, '', 'vink'], [0xf6d2b4, 'knut', 0xe6e2dc, 'kjol', 0x5a86b0, 0xf6efe0, 0xf6d2b4, 3, 'glas', 'flagga'], [0xf2bd96, 'keps', 0x2f7a58, 'troja', 0xe98a3a, 0xfff3d6, 0x3a5474, 1, 'mustasch', 'vink'],
  [0x6f452c, 'flator', 0x1f1410, 'kjol', 0xf2c23e, 0xffffff, 0x6f452c, 2, 'rand', 'jubel'], [0xf4c8a4, 'sned', 0xe2b458, 'troja', 0xb0485c, 0xf7e3c8, 0x3b4a5e, 7, 'halsduk', 'jubel'], [0xd99c6c, 'kort', 0x2a1a12, 'kappa', 0x9a6a42, 0xf0dcb8, 0x2e3a4a, 6, 'mustasch', 'vink'],
  [0xf6cba8, 'lugg', 0xd98a34, 'troja', 0x6fa04e, 0xfff6df, 0x4a5f80, 5, '', 'jubel'], [0x9a6440, 'mossa', 0x3f9fb0, 'troja', 0xe07a9a, 0x3f9fb0, 0x4a3f5e, 4, 'rand', 'jubel'],
];
function publikperson(b, x, z, ry, i, k, bredd) {
  const f = publikformer(), [hud, fris, harf, plagg, pf, xf, byx, an, till, armar] = FOLKET[i % FOLKET.length], fas = i * 2.399, barn = k < .8, H = barn ? 1.18 : 1;
  MP.compose(PO.set(x, 0, z), QQ.setFromEuler(EU.set(0, ry, 0)), SK.set(k * bredd, k, k * bredd));
  const s = (g, farg, px, py, pz, sx = 1, sy = sx, sz = sx, rx = 0, rry = 0, rz = 0, o = {}) => b.lagg(g, M4.compose(PO.set(px, py, pz), QQ.setFromEuler(EU.set(rx, rry, rz)), SK.set(sx, sy, sz)).premultiply(MP), farg, {fas, ...o});
  const hy = HUVUDY - (barn ? .02 : 0), q = H / bredd ** .6, hu = (g, farg, px = 0, py = 0, pz = 0, sx = 1, sy = sx, sz = sx, ...r) => s(g, farg, px * q, hy + py * H, pz * q, sx * q, sy * H, sz * q, ...r);
  // huvudet, med ansiktet från arket
  const cu = (an % 4 + .5) / 4, cv = 1 - ((an >> 2) + .5) / 2, kl = (v, m) => Math.max(-m, Math.min(m, v));
  hu(f.huvud, hud, 0, 0, 0, 1, 1, 1, 0, 0, 0, {uv: v => v.z < -.05 ? [cu + .49 / 4, cv] : [cu + kl(Math.atan2(v.x, v.z + .03) * .42 / .72, .495) / 4, cv + kl(v.y / .72, .495) / 2], ao: v => .82 + .18 * mjukt(-.42, -.2, v.y)}); hu(f.liten, hud, 0, -.075, .4, .052, .045, .05); for (const e of [-1, 1]) hu(f.liten, hud, e * .405, -.03, -.02, .05, .085, .06); s(f.halv, hud, 0, 1.28, -.01, .12, .14, .12);
  // frisyr eller mössa
  const harao = v => .74 + .26 * mjukt(-.3, .25, v.y), h = f.har[fris]; if (h) hu(h, harf, 0, 0, 0, 1, 1, 1, 0, 0, 0, {ao: harao});
  if (fris === 'knut') { hu(f.har.kort, harf, 0, 0, 0, 1, 1, 1, 0, 0, 0, {ao: harao}); hu(f.klot, harf, 0, .5, -.12, .19); }
  if (fris === 'flator') { hu(f.har.kort, harf, 0, 0, 0, 1, 1, 1, 0, 0, 0, {ao: harao}); for (const e of [-1, 1]) { hu(f.klot, harf, e * .43, .16, -.1, .17, .17, .17); hu(f.ring, 0xe8518a, e * .35, .11, -.08, .08, .08, .1, 0, Math.PI / 2, 0); hu(f.klot, harf, e * .5, 0, -.1, .11, .18, .11); } }
  if (fris === 'sjal') { hu(f.sjal, harf, 0, 0, 0, 1, 1, 1, 0, 0, 0, {ao: v => .8 + .2 * mjukt(-.45, 0, v.y)}); s(f.svarv([[.33, 1.08], [.3, 1.2], [.2, 1.36], [.12, 1.4]], 14, .95), harf, 0, 0, 0); }
  if (fris === 'mossa' || fris === 'keps') {
    hu(f.har.under, i % 2 ? 0x7a4a28 : 0x2a1a12, 0, 0, 0, 1, 1, 1, 0, 0, 0, {ao: harao}); const kup = f.kup ||= f.svarv([[.435, 0], [.445, .1], [.4, .24], [.28, .35], [.12, .4], [0, .41]], 18, 1); hu(kup, harf, 0, .1, -.02, 1, 1, 1, fris === 'keps' ? -.06 : -.12);
    if (fris === 'mossa') { hu(f.ring, xf === harf ? 0xfff3dc : xf, 0, .13, -.02, .425, .425, .75, Math.PI / 2 - .12); hu(f.klot, 0xfff3dc, 0, .53, -.07, .1); } else { hu(f.klot, harf, 0, .125, .4, .3, .03, .24, .12); hu(f.liten, 0xfff3dc, 0, .51, -.04, .035, .02, .035); }
  }
  if (till === 'glas') { for (const e of [-1, 1]) hu(f.ring, 0x3a4a78, e * .15, .012, .405, .105, .105, .12, 0, e * .33, 0); hu(f.liten, 0x3a4a78, 0, .02, .43, .05, .012, .012); }
  if (till === 'mustasch') for (const e of [-1, 1]) hu(f.klot, fris === 'keps' ? 0xc9853e : harf, e * .075, -.15, .4, .095, .045, .045, 0, e * .3, -e * .28);
  // kroppen: tröja, kappa eller kjol
  const rand = till === 'rand', kao = v => .74 + .26 * mjukt(.5, .85, v.y) - .2 * mjukt(1.12, 1.3, v.y); s(f.kropp[rand ? plagg + 'R' : plagg], (v, j) => rand && (j % f.randN[plagg] >> 1) % 2 ? xf : pf, 0, 0, 0, 1, 1, 1, 0, 0, 0, {ao: kao});
  if (plagg === 'kappa') for (const y of [.62, .8, .98]) s(f.liten, xf, .05, y, .27 - Math.abs(y - .75) * .06, .026);
  if (till === 'halsduk') { s(f.ring, xf, 0, 1.24, 0, .185, .165, .75, Math.PI / 2); s(f.klot, xf, .1, 1.06, .235, .055, .17, .035, -.12, 0, .1); } else if (fris !== 'sjal') s(f.ring, plagg === 'kappa' ? xf : pf, 0, 1.25, 0, .15, .135, .45, Math.PI / 2 + .1);
  // ben och skor
  const sko = [0x6a4630, 0xf4efe6, 0xc9463e, 0x2c3440][i % 4], bar = plagg === 'kjol'; for (const e of [-1, 1]) { s(f.halv, byx, e * .135, bar ? .26 : .36, 0, bar ? .075 : .115, bar ? .4 : .5, bar ? .075 : .12, 0, 0, 0, {ao: v => .8 + .2 * mjukt(.5, -.2, v.y)}); s(f.klot, sko, e * .145, .075, .06, .115, .085, .185); }
  // armar: axel, armbåge, hand
  const arm = (e, a, h, vink) => { const S = [e * .235, 1.13, 0], led = PO.set(...S).applyMatrix4(MP).toArray(), k2 = new T.QuadraticBezierCurve3(new T.Vector3(...S), new T.Vector3(...a), new T.Vector3(...h)), g = new T.TubeGeometry(k2, 5, .085, 7), N = 8, o = vink ? {led: [...led, vink * (Math.cos(ry) < 0 ? 1 : -1)], vikt: j => (j / N | 0) / 5} : {}, hel = vink ? {led: o.led, vikt: () => 1} : {}; s(g, pf, 0, 0, 0, 1, 1, 1, 0, 0, 0, {...o, ao: () => .92}); g.dispose(); const d = k2.v2.clone().sub(k2.v1).normalize(); s(f.klot, hud, h[0] + d.x * .07, h[1] + d.y * .07, h[2] + d.z * .07, .092, .105, .07, 0, 0, -Math.atan2(d.x, d.y), hel); s(f.liten, hud, h[0] - e * .07 + d.x * .05, h[1] + d.y * .05, h[2] + .03, .036, .055, .036, 0, 0, e * .6, hel); return hel; };
  const ned = e => arm(e, [e * .5, .92, -.02], [e * .4, .68, .1]);
  if (armar === 'jubel') { arm(-1, [-.64, 1.02, .06], [-.76, 1.5, .12], .2); arm(1, [.64, 1.0, .06], [.76, 1.46, .12], -.2); } else if (armar === 'vink') { ned(-1); arm(1, [.66, .95, .1], [.76, 1.4, .16], .26); } else { ned(1); const o = arm(-1, [-.64, .97, .1], [-.74, 1.34, .2], .16); s(f.halv, 0xfff6e8, -.75, 1.72, .22, .014, .66, .014, 0, 0, 0, o); const fl = f.flagg ||= (() => { const g = new T.PlaneGeometry(.44, .28, 5, 1), p = g.attributes.position; for (let j = 0; j < p.count; j++) p.setZ(j, Math.sin(p.getX(j) * 12) * .025); g.computeVertexNormals(); return g; })(); for (const vand of [0, Math.PI]) s(fl, i % 2 ? 0xffb51f : 0x12806f, -.53, 1.9, .22, 1, 1, 1, 0, vand, 0, o); }
}
const PLAKAT = [['Lagom!', '#e2504a'], ['Mer av samma', '#12665e'], ['Äntligen kärl', '#2f74c4'], ['Vi stod här först', '#8f5fb8']];
function publik(s, ark) {
  const tid = {value: 0}, jubel = {value: 0}, plats = [], samlat = [samlare(), samlare(), samlare(), samlare()]; let nr = 0;
  const till = (b, x, z, barn) => { const i = nr++, k = barn ? .66 + (i % 3) * .05 : .9 + (i * 7 % 5) * .035, bredd = barn ? 1.05 : [.95, 1.12, 1, 1.18, .92][i % 5], ry = Math.atan2(-x * .7, -3 - z); publikperson(samlat[b], x, z, ry, i, k, bredd); plats.push([x, z, k, bredd]); };
  const rad = (x0, x1, n, z, barn) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1); till(x < 0 ? 0 : 1, x + Math.sin(i * 5.1) * .18, z + Math.sin(i * 2.7) * .35, barn.includes(i)); } };
  rad(-10.4, 10.4, 13, 16.4, [2, 6, 11]); rad(-9.4, 9.4, 9, 18.1, []);
  for (const q of [-1, 1]) for (const [i, [x, z]] of [[9.8, 6.4], [10.9, 8], [10.1, 9.8], [11.4, 11.4]].entries()) till(q < 0 ? 2 : 3, q * x, z, i === 2);
  const nat = []; const mat = new T.MeshStandardMaterial({vertexColors: true, map: ansiktsark(), roughness: .72});
  mat.onBeforeCompile = o => {
    o.uniforms.uTid = tid; o.uniforms.uJubel = jubel;
    o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 led; attribute float fas; uniform float uTid, uJubel;').replace('#include <begin_vertex>', `#include <begin_vertex>
      float vv = led.w * sin(uTid * (3.2 + fract(fas) * 1.6) + fas); vec2 ar = transformed.xy - led.xy; if (led.w != 0.) transformed.xy = led.xy + mat2(cos(vv), sin(vv), -sin(vv), cos(vv)) * ar;
      transformed.x += sin(uTid * 1.4 + fas) * .022 * transformed.y; transformed.y += uJubel * abs(sin(uTid * (5. + fract(fas * 3.)) + fas)) * .2;`);
    o.fragmentShader = o.fragmentShader.replace('#include <map_fragment>', '').replace('#include <color_fragment>', '#include <color_fragment>\n vec4 an = texture2D(map, vMapUv); diffuseColor.rgb = diffuseColor.rgb * (1. - an.a) + an.rgb;')
      .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * .3 * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); outgoingLight = mix(outgoingLight, vec3(.78, .62, .45), .10);\n#include <opaque_fragment>'); // lite dis, så att spelarens figur står ut
  };
  mat.customProgramCacheKey = () => 'publik'; for (const b of samlat) { const o = add(s, b.klar(), mat); o.castShadow = false; nat.push(o); }
  const g = G(s); PLAKAT.forEach(([t, f], i) => { const [x, z] = [[-5.4, 17.3], [6.9, 17.3], [-10.6, 10.7], [1.7, 17.4]][i], h = G(g, x, 0, z, Math.PI + (i === 2 ? -.9 : 0)); mellan(h, .035, EKL, [0, 1, -.05], [0, 2.9, -.05]); lada(h, 1.72, .78, .05, VIT, 0, 2.85, -.03); ark.satt(g, h, 1.6, .66, 90, (c, w, u) => { platta(c, w, u, f, .1); text(c, t, w / 2, u * .66, 34, '#fff8e8', w * .88); }, 0, 2.85, .01); }); utanSkugga(bak(g));
  return {plats, visa(v) { for (const o of nat) o.visible = v; g.visible = v; }, rora(t, j) { tid.value = t; jubel.value += ((j ? 1 : 0) - jubel.value) * .08; }};
}

// Enkla skuggfigurer: en osynlig docka per person kastar skuggan, i stället för den riktiga figuren med 9 000 trianglar.
export function skuggdockor(s, fasta) {
  const d = [], tt = new T.Object3D(), a = (g, x, y, z) => { g = g.toNonIndexed(); g.translate(x, y, z); g.deleteAttribute('uv'); d.push(g); }; { const h = new T.SphereGeometry(1, 9, 7); h.scale(.41, .45, .4); a(h, 0, 1.73, 0); } a(new T.LatheGeometry([[0, 0], [.27, .02], [.27, .5], [.33, .7], [.3, 1.05], [.14, 1.3]].map(q => new T.Vector2(...q)), 8), 0, 0, 0); for (const q of [-1, 1]) { const m = new T.CylinderGeometry(.08, .08, .55, 5); m.rotateZ(q * .45); a(m, q * .4, .9, .08); }
  const o = new T.InstancedMesh(mergeGeometries(d), new T.MeshBasicMaterial({colorWrite: false, depthWrite: false}), 48); o.castShadow = true; o.frustumCulled = false; s.add(o);
  const lador = new T.InstancedMesh(new T.BoxGeometry(.72, 1.15, .72).translate(0, .62, 0), o.material, 10); lador.castShadow = true; lador.frustumCulled = false; s.add(lador); let nk = 0; lador.onBeforeShadow = () => { lador.count = nk; }; lador.onAfterShadow = () => { lador.count = 0; };
  let antal = 0; o.onBeforeShadow = () => { o.count = antal; }; o.onAfterShadow = () => { o.count = 0; }; // syns bara i skuggan, ritas aldrig i själva bilden
  return (figurer, medFasta, karl = []) => { let n = 0; nk = karl.length; lador.count = 0; karl.forEach((k, i) => { k.updateMatrix(); lador.setMatrixAt(i, k.matrix); }); lador.instanceMatrix.needsUpdate = true; if (medFasta) for (const [x, z, k, b] of fasta) { tt.position.set(x, 0, z); tt.rotation.set(0, 0, 0); tt.scale.set(k * b, k, k * b); tt.updateMatrix(); o.setMatrixAt(n++, tt.matrix); } for (const f of figurer) if (f.visible) { f.updateMatrix(); o.setMatrixAt(n++, f.matrix); } antal = n; o.count = 0; o.instanceMatrix.needsUpdate = true; };
}

// ---------- torget ----------
function gatsten() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const k = c.getContext('2d'); let fro = 11; const R = () => (fro = fro * 16807 % 2147483647) / 2147483647; k.fillStyle = '#a89c8b'; k.fillRect(0, 0, 512, 512);
  const F3 = [[205, 192, 172], [214, 202, 184], [196, 184, 166], [208, 190, 164], [188, 180, 168]], n = 8, s = 512 / n; for (let y = 0; y < n; y++) for (let x = 0; x < n + 1; x++) { const f = F3[R() * 5 | 0], d = R() * 10 - 5, a = x * s - (y % 2) * s / 2, w = [0, n].includes(x) && y % 2 ? 0 : d; k.fillStyle = `rgb(${f.map((q, i) => (w ? q : [205, 192, 172][i]) + w | 0)})`; k.beginPath(); k.roundRect(a + 2.5, y * s + 2.5, s - 5, s - 5, 9); k.fill(); k.fillStyle = 'rgba(255,250,235,.16)'; k.beginPath(); k.roundRect(a + 5, y * s + 4, s - 12, s * .4, 8); k.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(30, 30); t.anisotropy = 8; return t;
}
function torg(s, ark) {
  const mark = add(s, new T.PlaneGeometry(120, 120), new T.MeshStandardMaterial({map: gatsten(), roughness: .95}), 0, 0, 0, -Math.PI / 2); mark.castShadow = false;
  // nära trappan: syns bakom och bredvid politikerna
  const n = G(s), sk = (...a) => ark.satt(n, ...a); for (const [r, b] of [[7.4, .5], [3.6, .35]]) { const o = add(n, new T.RingGeometry(r, r + b, 48), M(0xb0705a), 0, .012, 8.4, -Math.PI / 2); o.castShadow = false; } { const o = add(n, new T.CircleGeometry(3.6, 40), M(0xd9cbb2), 0, .01, 8.4, -Math.PI / 2); o.castShadow = false; }
  for (const q of [-1, 1]) { trad(n, q * 16, -3.4, 1.5, q > 0 ? 3 : 0); trad(n, q * 20.5, -1, 1.75, q > 0 ? 0 : 3); trad(n, q * 17.5, -9, 1.7, 2); trad(n, q * 14.6, 8.6, 1.25, q > 0 ? 0 : 4); lykta(n, q * 9.3, -.6); lykta(n, q * 13.6, 14); lador(n, q * 11.9, -.9, 2.6); bank(n, q * 12.2, 0, -3.2, 0, 2.6); }
  for (const q of [-1, 1]) { vimplar(n, [q * 4.6, 9.3, -4.95], [q * 9.3, 4.6, -.6], 12, .7); vimplar(n, [q * 9.3, 4.5, -.6], [q * 13.6, 4.5, 14], 24, 1); }
  for (const q of [-1, 1]) { cyl(n, .22, .3, .4, SOCKEL, q * 9.4, .2, 1.1 - (q < 0 ? 2.9 : 0)); cyl(n, .05, .09, 10.4, VIT, q * 9.4, 5.2, 1.1 - (q < 0 ? 2.9 : 0)); boll(n, .15, GULD, q * 9.4, 10.5, 1.1 - (q < 0 ? 2.9 : 0)); }
  for (const [x, z, ry, rader] of [[8.3, 1.6, -.35, [['I DAG', 27], ['Invigning', 21], ['I MORGON', 20], ['Invigning av', 16], ['invigningen', 16]]], [-8.3, 1.2, .35, [['ÖPPET', 27], ['Alla dagar', 19], ['utom idag', 19], ['och i morgon', 16], ['före lunch', 16]]]]) { const g = G(n, x, 0, z, ry); for (const q of [-1, 1]) lada(g, .95, 1.4, .06, EKL, 0, .7, q * .2, q * -.27); sk(g, .82, 1.2, 130, (c, w, h) => { platta(c, w, h, '#24443f', .05); rader.forEach(([t, px], i) => text(c, t, w / 2, h * [.2, .38, .62, .77, .9][i], px, i === 0 || (i === 2 && x > 0) ? '#ffd77a' : '#fff6df')); }, 0, .72, .245, 0, -.27); }
  // ballonger vid lyktorna
  for (const [x, z, k] of [[-9.3, -.6, 3.3], [9.3, -.6, 3.3], [13.6, 14, 3.3], [-13.6, 14, 3.3]]) for (let i = 0; i < 4; i++) { const a = i * 1.7 + x, u = [x + Math.sin(a) * .5, k + .1 + (i % 2) * .55, z + .35 + Math.cos(a) * .3]; mellan(n, .012, VIT, [x, 1.9, z + .1], u); const m = M([0xffb51f, 0xe8518a, 0x12a08e, 0x2f8fe0][i], {roughness: .2}); add(n, HUVUD, m, u[0], u[1] + .35, u[2]).scale.set(.33, .39, .33); }
  enSkugga(tona(bak(smatt(n, .15)), 0, 2.5, .8));
  // hus och träd runt om: långt bort, kastar inga skuggor
  const f = G(s), b = G(s), sf = (...a) => ark.satt(f, ...a), sb = (...a) => ark.satt(b, ...a), V = Math.PI; // f = bakom publiken, b = bakom kommunhuset
  stadshus(f, sf, 14, 29, V, 9, 6.6, 0xd9705a, 0x4a5058, {gavel: true, skylt: 'BLANKETTER', markis: 0x2f74c4}); stadshus(f, sf, 4.6, 30, V, 9, 8.2, 0xf2dfb4, 0x9a4a38, {skylt: 'KONDITORI', markis: 0xe8518a, sf: '#a33a5c'}); stadshus(f, sf, -4.4, 29.4, V, 8.4, 6.6, 0x7fb0b8, 0x4a5058, {gavel: true, skylt: 'MÖTESRUM & KAFFE', markis: 0x12665e}); stadshus(f, sf, -13.6, 30, V, 9.4, 8.2, 0xefb955, 0x4a5058, {skylt: 'JÄRN, FÄRG & BESLUT', markis: 0xe2504a, sf: '#7a2f24'}); stadshus(f, sf, -23, 29, V, 8.6, 6.6, 0x9fb98a, 0x9a4a38, {gavel: true, skylt: 'GARN', markis: 0x8f5fb8}); stadshus(f, sf, 23.4, 29.6, V, 9.2, 8.2, 0xf4ead8, 0x9a4a38, {skylt: 'OPTIK & VISION', markis: 0x3f8f6a});
  for (const q of [-1, 1]) { stadshus(f, sf, q * 27, 21, -q * V / 2, 9, 6.6, q > 0 ? 0x86a9c4 : 0xe08a5a, 0x4a5058, {gavel: true, skylt: q > 0 ? 'FRISÖR' : 'CYKEL', markis: 0xe2504a}); stadshus(f, sf, q * 27, 11.5, -q * V / 2, 9, 8.2, q > 0 ? 0xe9a07a : 0xf2dfb4, 0x9a4a38, {skylt: q > 0 ? 'BÖCKER' : 'POST', markis: 0x2f74c4}); stadshus(b, sb, q * 24.5, -13, 0, 10, 8.2, q > 0 ? 0xc9604a : 0x86a9c4, 0x4a5058, {skylt: q > 0 ? 'ARKIV' : 'MER ARKIV'}); }
  kiosk(f, sf, -5.4, 23, V - .15); fontan(f, sf, 8.6, 22.6); trad(f, -11, 24.5, 1.3, 1); trad(f, 1.2, 25.5, 1.15, 3); trad(f, 14.8, 24.5, 1.35, 0); trad(f, -19, 25, 1.4, 4); trad(f, 21, 24, 1.4, 2); lykta(f, -1.6, 23.5); lykta(f, 12.4, 22); lador(f, -1.6, 22.6, 2.2); lador(f, 13.2, 20.6, 2.4); bank(f, 4.2, 0, 24.4, V, 2.4); vimplar(f, [-13.6, 4.5, 14], [-1.6, 4.5, 23.5], 24, 1); vimplar(f, [-1.6, 4.5, 23.5], [12.4, 4.5, 22], 24, 1.1);
  for (let i = 0; i < 26; i++) { const a = i / 26 * V * 2 + .1, r = 50 + (i % 3) * 5; boll2(Math.cos(a) > 0 ? f : b, 7 + i % 4, M([0x7fa65a, 0x8fb266, 0x6f9a56, 0xc99a52][i % 4], {roughness: 1}), Math.sin(a) * r, .5, Math.cos(a) * r, 1.3, .8 + (i % 3) * .15, 1); }
  for (const g of [f, b]) tona(utanSkugga(bak(g)), 0, 3, .85);
  // moln
  const m = [G(s), G(s)], vit = M(0xffffff, {roughness: 1, emissive: 0xfff2e4, emissiveIntensity: .45}); for (const [x, y, z, k] of [[-20, 52, -66, 3.4], [36, 43, -66, 3.8], [44, 17, -60, 3], [-52, 15, -58, 3.4], [-20, 20, 70, 3.4], [16, 27, 74, 3.6], [38, 17, 66, 2.8], [-46, 25, 62, 3]]) for (const [a, b, r] of [[0, 0, 1], [1.05, -.2, .75], [-1.1, -.22, .7], [.4, .5, .7], [-.5, .35, .62], [1.9, -.42, .42], [-1.85, -.42, .45]]) boll2(m[z > 0 ? 1 : 0], k * r, vit, x + a * k, y + b * k, z, 1, .8, .7);
  for (const g of m) utanSkugga(bak(g)); return {nara: n, bort: f};
}

// Flaggor som rör sig: tre flaggor delar samma form, och bara den formen räknas om
function flaggor(s) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 160; const k = c.getContext('2d'); k.fillStyle = '#12665e'; k.fillRect(0, 0, 256, 160); k.fillStyle = '#ffb51f'; k.fillRect(0, 132, 256, 28); gasmarke(k, 128, 62, 1.15); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  const g = new T.PlaneGeometry(2.6, 1.62, 10, 2); g.translate(1.3, 0, 0); const p = g.attributes.position, m = new T.MeshStandardMaterial({map: t, side: T.DoubleSide, roughness: .8}); for (const [x, y, z] of [[-9.4, 9.5, -1.8], [9.4, 9.5, 1.1]]) { const o = add(s, g, m, x, y, z); o.frustumCulled = false; }
  return tid => { for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(x * 2.6 - tid * 4) * .13 * x); } p.needsUpdate = true; g.computeVertexNormals(); };
}

// Talarstolen: Vivekas, på riktigt och på nåder
function talarstol(s, ark, x, z) {
  const p = G(s, x, TRAPPA.topp, z); box(p, 1.05, .74, .42, .05, EK, 0, .38, 0); lada(p, .86, .56, .03, EKL, 0, .37, .21); box(p, 1.25, .08, .56, .03, EKL, 0, .78, .02, .16); lada(p, 1.15, .1, .5, EKL, 0, .05, 0);
  for (const [q, m] of [[-.26, FEST[1]], [.26, FEST[0]]]) { mellan(p, .014, JARN, [q * .8, .8, .06], [q, .98, -.02]); boll2(p, .055, m, q, 1.01, -.03, 1, 1.25, 1); }
  bak(p); ark.satt(s, p, .52, .52, 200, (c, w) => { c.fillStyle = '#12665e'; c.beginPath(); c.arc(w / 2, w / 2, w * .49, 0, 7); c.fill(); gasmarke(c, w * .5, w * .5, w / 130); }, 0, .37, .235); return p;
}

// ---------- gäss ----------
// Nosen pekar mot +z. userData.vingar flaxar i filmerna.
function gaskropp(g, m) {
  svarv(g, m.kropp, [[0, -.62], [.05, -.56], [.17, -.4], [.29, -.12], [.32, .12], [.26, .34], [.14, .48], [0, .53]], 0, .62, 0, 12).rotation.x = Math.PI / 2 - .12; boll2(g, .24, m.vit, 0, .54, .22, .95, .8, 1.1); boll2(g, .16, m.vit, 0, .6, -.42, .9, .7, 1.1);
  const k = new T.CatmullRomCurve3([[0, .66, .36], [0, .84, .5], [0, 1.08, .47], [0, 1.3, .46], [0, 1.42, .53]].map(v => new T.Vector3(...v))); add(g, new T.TubeGeometry(k, 9, .082, 8), m.hals); boll2(g, .13, m.hals, 0, .74, .42, 1, 1.1, 1); boll2(g, .125, m.hals, 0, 1.45, .55, .92, .95, 1.2);
  boll2(g, .1, m.vit, 0, 1.395, .535, 1.2, .82, .85); add(g, new T.ConeGeometry(.062, .2, 10), m.nabb, 0, 1.43, .75, Math.PI / 2 + .08).scale.z = .7; for (const q of [-1, 1]) boll(g, .024, m.oga, q * .1, 1.49, .62);
}
export function gas() {
  const g = G(null), br = M(0x9c8468), mo = M(0x6d5a48), sv = M(0x2b2a30), vi = M(0xfaf4ea); gaskropp(g, {kropp: br, hals: sv, vit: vi, nabb: sv, oga: vi}); lada(g, .2, .04, .24, sv, 0, .7, -.66, .25);
  for (const q of [-1, 1]) { pinne(g, .024, .36, sv, q * .12, .2, .02); ytor(g, sv, [[-.02, 0, -.04], [.02, 0, -.04], [.1, 0, .16], [0, 0, .2], [-.1, 0, .16]], [[1, 0, 4, 3, 2]], q * .12, .025, .04); }
  for (const q of [-1, 1]) { const w = G(g, q * .22, .76, 0); w.userData = {rorlig: true, sida: q}; boll2(w, .3, br, q * .1, -.08, -.02, .34, .62, 1.05); boll2(w, .24, mo, q * .115, -.07, -.2, .34, .5, 1.25); boll2(w, .15, sv, q * .09, -.06, -.44, .32, .42, 1.3); bak(w); for (const d of w.children) d.castShadow = false; }
  bak(g); g.userData.vingar = g.children.filter(c => c.userData.rorlig); return g;
}

// ---------- skynket ----------
// Tyget följer det som står under: en knöl per kärl, så att alla förstår och ingen säger något.
export function skynke(s, xn, bredd) {
  const p = G(s, 0, 0, .9), W = bredd / 2, D = .8, HR = .34, nv = 7, nt = 4, pos = [], ix = [], farg = [], ring = [];
  // Ett varv runt ett bord med runda hörn, med lika långt mellan punkterna
  const rak = [2 * (W - HR), 2 * (D - HR)], hrn = HR * Math.PI / 2, varv = 2 * (rak[0] + rak[1]) + 4 * hrn, nu = Math.round(varv / .105), veckl = varv / Math.round(varv / .42);
  for (let i = 0; i <= nu; i++) { let d = i / nu * varv, x, z, nx, nz; for (let k = 0; ; k++) { const l = rak[k % 2], a = k * Math.PI / 2, tx = Math.cos(a), tz = -Math.sin(a), ux = Math.sin(a), uz = Math.cos(a), hx = k % 2 ? D : W, hz = k % 2 ? W : D; if (d <= l || k > 3) { x = tx * (d - l / 2) + ux * hz; z = tz * (d - l / 2) + uz * hz; nx = ux; nz = uz; break; } d -= l; if (d <= hrn) { const b = d / HR; nx = ux * Math.cos(b) + tx * Math.sin(b); nz = uz * Math.cos(b) + tz * Math.sin(b); x = tx * (hx - HR) + ux * (hz - HR) + nx * HR; z = tz * (hx - HR) + uz * (hz - HR) + nz * HR; break; } d -= hrn; } ring.push([x, z, nx, nz, Math.sin(i / nu * varv / veckl * Math.PI * 2 + Math.sin(i * .19) * .5)]); }
  const knol = x => { let d = 9; for (const k of xn) d = Math.min(d, Math.abs(x - k)); const q = Math.max(0, 1 - (d / .66) ** 2); return q * q * (3 - 2 * q); }, n = nu + 1, c1 = new T.Color(0x14897b), c2 = new T.Color(0xffb51f), c = new T.Color();
  for (let j = 0; j <= nt + nv; j++) for (const [x, z, nx, nz, v] of ring) {
    if (j <= nt) { const q = j / nt, a = x, b = z * q; pos.push(a, 1.6 + .2 * knol(a) - .07 * q ** 4, b); c.copy(c1).multiplyScalar(.86 + .2 * knol(a)); }
    else { const q = (j - nt) / nv, u = q ** .8 * .13 + v * .055 * Math.min(1, q * 2.2); pos.push(x + nx * u, Math.max(.03, 1.53 * (1 - q) + .2 * knol(x) * (1 - q) ** 2 + .03), z + nz * u); c.copy(j === nt + nv ? c2 : c1).multiplyScalar(j === nt + nv ? 1 : (.8 + .2 * v * Math.min(1, q * 2)) * (.8 + .2 * (1 - q))); } c.toArray(farg, farg.length);
  }
  for (let j = 0; j < nt + nv; j++) for (let i = 0; i < nu; i++) { const a = j * n + i, b = a + n; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(farg, 3)); g.setIndex(ix); g.computeVertexNormals();
  add(p, g, new T.MeshStandardMaterial({vertexColors: true, roughness: .62, side: T.DoubleSide})); return p;
}

// ---------- vepan ----------
// Hänger i två snören. Fästet är övre högra hörnet: släpper det vänstra snöret svänger vepan ner, inte upp över kommunens namn.
export function vepa(s) {
  const p = G(s, 3.9, 6.62, -5.05); p.userData.y = 6.62; const c = document.createElement('canvas'); c.width = 1560; c.height = 240; const k = c.getContext('2d'); platta(k, 1560, 240, '#fff6df', .12); platta(k, 1560, 240, '#12665e', .12); k.strokeStyle = '#ffb51f'; k.lineWidth = 8; k.beginPath(); k.roundRect(16, 16, 1528, 208, 20); k.stroke(); k.textAlign = 'center'; text(k, 'Närmare än du tror', 780, 160, 132, '#fff6df', 1200); gasmarke(k, 118, 116, 1.5); k.translate(1442, 0); k.scale(-1, 1); gasmarke(k, 0, 116, 1.5);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const g = new T.PlaneGeometry(7.8, 1.2, 30, 3), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i); q.setXYZ(i, x - 3.9, y - .6 - .1 * (1 - (x / 3.9) ** 2) * (y < 0 ? 1.4 : 1), Math.sin(x * 2.1) * .06); } g.computeVertexNormals();
  add(p, g, new T.MeshStandardMaterial({map: t, transparent: true, roughness: .75, side: T.DoubleSide})); return p;
}

// ---------- bandet ----------
export function bandet(s) {
  const p = G(s); for (const q of [-1, 1]) { cyl(p, .3, .34, .1, GULD, q * 5.9, .05, -.3); cyl(p, .06, .06, 1.15, GULD, q * 5.9, .6, -.3); boll2(p, .13, GULD, q * 5.9, 1.25, -.3); } bak(p); const r = M(0xe2304a, {roughness: .35});
  return [-1, 1].map(q => {
    const g = G(s, q * 5.85, 1.02, -.3), b = new T.PlaneGeometry(5.85, .3, 20, 1), a = b.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) + 2.925, d = q < 0 ? x : 5.85 - x; a.setXYZ(i, q < 0 ? x : x - 5.85, a.getY(i) - .16 * Math.sin(d / 5.85 * Math.PI / 2), Math.sin(x * 2) * .03); } b.computeVertexNormals(); add(g, b, r);
    if (q < 0) { const o = G(g, 5.85, -.16, .08); for (const e of [-1, 1]) { const u = add(o, new T.TorusGeometry(.24, .085, 8, 18), r, e * .27, .1, 0, 0, e * .35, 0); u.scale.set(1.15, .75, 1); lada(o, .15, .6, .03, r, e * .15, -.32, .02, 0, 0, e * .3); } boll2(o, .12, r, 0, .06, .05); } bak(g); return g;
  });
}

// ---------- valaffischerna ----------
// Ett litet fotorum där varje parti får en egen bild. Det ligger på samma plats som torget, som göms så länge.
export function affischer(s, ark) {
  const rot = G(s); rot.visible = false; const pr = [[0, 9], [.0, 0], [0, 0]]; pr.length = 0; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pr.push([-3.6 - 1.6 * Math.sin(a), 1.6 - 1.6 * Math.cos(a)]); } pr.unshift([8, 0]); pr.push([-5.2, 10]);
  const v = [], ix = []; pr.forEach(([z, y], i) => { v.push(-14, y, z, 14, y, z); if (i) ix.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
  const mf = new T.MeshStandardMaterial({roughness: .9}), ms = new T.MeshStandardMaterial({roughness: .9}), mr = new T.MeshStandardMaterial({roughness: .9}); add(rot, g, mf).castShadow = false;
  const str = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, b = a + Math.PI / 14; str.push(0, 0, 0, Math.cos(a) * 13, Math.sin(a) * 13, 0, Math.cos(b) * 13, Math.sin(b) * 13, 0); } const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(str, 3)); sg.computeVertexNormals(); const stralar = add(rot, sg, ms, 0, 1.75, -5.1); stralar.castShadow = false;
  const rund = add(rot, new T.CylinderGeometry(1.75, 1.75, .12, 48), mr, 0, 1.75, -4.4, Math.PI / 2);
  const rum = {}, sk = q => (...a) => ark.satt(q, q, ...a), nytt = (n, f, sol, ring, bygg, o = {}) => { const q = G(rot); bygg(q, sk(q)); tona(bak(q), 0, 1.2, .82); q.visible = false; rum[n] = {q, f, sol, ring, ...o}; };
  // 1. Framåt Som Förr: faxen lever och pilen pekar bakåt
  nytt('fax', 0xe3a64a, 0xeab662, 0xf8dfa8, (q, sky) => {
    box(q, 1.2, .95, .8, .06, EK, 1.55, .48, -.5); box(q, 1.05, .34, .72, .08, GRADD, 1.55, 1.12, -.5); box(q, .3, .16, .66, .06, M(0x6a6257), 1.2, 1.34, -.5); for (let i = 0; i < 9; i++) lada(q, .08, .05, .08, M(0x6a6257), 1.55 + (i % 3) * .13, 1.3, -.62 + (i / 3 | 0) * .13); // faxen
    { const pt = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * 2.5; pt.push([-.42 + (1 - Math.cos(a)) * .52, 1.28 + Math.sin(a) * .5]); } for (let i = 1; i <= 7; i++) pt.push([.52 + Math.sin(i * .9) * .05, 1.58 - i * .17]); for (let i = 0; i < 9; i++) pt.push([.5 + (i % 2 ? .52 : .02), .4 - i * .045]); remsa(q, VIT, .62, pt, 1.62); }
    lada(q, .1, 2.4, .1, VIT, -1.6, 1.2, -.7); sky(1.7, .74, 170, (c, w, h) => { c.fillStyle = '#7a4a24'; c.beginPath(); c.moveTo(0, h / 2); c.lineTo(h * .55, 0); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(h * .55, h); c.fill(); text(c, 'FRAMÅT', w * .58, h * .66, 58, '#fff3d6'); }, -1.65, 1.98, -.62);
    for (const [x, m] of [[-1.95, 0], [-1.3, 1]]) { svarv(q, M(0xb5563c), [[0, 0], [.24, 0], [.31, .44], [.35, .44], [.35, .55], [.28, .55], [0, .5]], x, 0, .1, 28); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .08 + (i % 3) * .1; add(q, lovfin, LOV[i % 3], x + Math.sin(a) * r, .72 + (.3 - r) * .7, .1 + Math.cos(a) * r, a).scale.setScalar(.2); boll3(q, .085, BLOM[(i + m) % 4], x + Math.sin(a + .5) * r * 1.4, .84 + (.3 - r) * .8, .16 + Math.cos(a + .5) * r * 1.2, 1, .8, 1); } }
  }, {kam: [[-.5, 1.75, 6.4], [0, 1.32, 0], 25], mot: [[.45, 1.6, 6], [0, 1.36, 0], 25]});
  // 2. Invigningspartiet: saxen är större än bandet
  nytt('rosa', 0xf08cae, 0xf49dbb, 0xffd9e4, (q, sky) => {
    const r = M(0xe2304a, {roughness: .35}), st = M(0xe3e8ee, {metalness: .5, roughness: .25}); for (const e of [-1, 1]) { const b = G(q, 1.5, 1.35, -.45); b.rotation.z = e * .3; ytor(b, st, [[-.12, -.1, 0], [.12, -.1, 0], [.02, 1.35, 0], [-.06, 1.3, 0]], [[0, 1, 2, 3]], 0, 0, e * .03); ytor(b, st, [[-.12, -.1, 0], [.12, -.1, 0], [.02, 1.35, 0], [-.06, 1.3, 0]], [[3, 2, 1, 0]], 0, 0, e * .03 - .02); lada(b, .13, .6, .07, M(0xffb51f), 0, -.35, 0); add(b, new T.TorusGeometry(.25, .075, 8, 20), M(0xffb51f), 0, -.86, 0); } boll(q, .09, JARN, 1.5, 1.35, -.38, 1, 1, .6);
    for (const x of [-2.3, 2.3]) { cyl(q, .06, .06, 1, GULD, x, .5, .55); boll3(q, .12, GULD, x, 1.05, .55); } for (let i = 0; i < 14; i++) { const x = -2.15 + i * .33; lada(q, .34, .2, .03, r, x, .84 - Math.sin((i + .5) / 14 * Math.PI) * .1, .55, 0, 0, -Math.cos((i + .5) / 14 * Math.PI) * .07); }
    for (const [i, [x, y, z]] of [[-1.5, 2.15, -.9], [-1.95, 1.75, -.7], [-1.2, 1.65, -1], [-1.75, 2.6, -1.1], [2.2, 2.3, -1.3]].entries()) { boll3(q, .32, M([0xffb51f, 0x12a08e, 0xfff6df, 0x2f8fe0, 0xffb51f][i], {roughness: .2}), x, y, z, 1, 1.18, 1); mellan(q, .01, VIT, [x, y - .36, z], [-1.6 + (x > 0 ? 3.6 : 0), 0, -.8]); }
  }, {kam: [[.5, 1.5, 6.1], [0, 1.34, 0], 25], mot: [[-.35, 1.6, 6.2], [0, 1.34, 0], 25]});
  // 3. Halva Listan: halva bilden är målad
  nytt('bo', 0x8fb3cf, 0x8fb3cf, 0xcfe0ec, (q, sky) => {
    const vi = M(0xf4efe6), bl = M(0x5d7f9e); ytor(q, vi, [[0, 0, -3.35], [12, 0, -3.35], [12, 9, -4.95], [0, 9, -4.95]], [[0, 1, 2, 3]]).castShadow = false; for (let i = 0; i < 16; i++) { const y = i * .42, z = -3.31 - y * .178; ytor(q, M(0x8fb3cf), [[-.1, y, z], [.12 + (i * 7 % 5) * .13, y + .03, z], [.1 + (i * 7 % 5) * .13, y + .36, z - .07], [-.1, y + .42, z - .07]], [[0, 1, 2, 3]]).castShadow = false; }
    for (const e of [-.3, .3]) { mellan(q, .045, EKL, [1.65 + e, 0, -.6], [1.65 + e * .7, 2.5, -1.2]); mellan(q, .035, EKL, [1.65 + e, 0, -1.8], [1.65 + e * .7, 2.5, -1.2]); } for (let i = 0; i < 6; i++) lada(q, .56 - i * .03, .05, .14, EKL, 1.65, .35 + i * .37, -.68 - i * .09); cyl(q, .17, .15, .26, bl, 1.65, 2.68, -1.2);
    cyl(q, .62, .5, .08, VIT, -1.55, .98, -.5); cyl(q, .06, .06, .95, VIT, -1.55, .5, -.5); cyl(q, .3, .34, .06, VIT, -1.55, .03, -.5); for (const [r, y, h, m] of [[.5, 1.14, .24, M(0xf7dfe2)], [.5, 1.28, .05, M(0xe8518a)], [.5, 1.4, .2, M(0xf7dfe2)], [.52, 1.53, .07, VIT]]) add(q, new T.CylinderGeometry(r, r, h, 24, 1, false, Math.PI * .75, Math.PI), m, -1.5, y, -.45); for (const [u, w] of [[-.2, .16], [.02, .3], [.2, .1]]) boll(q, .07, M(0xd8352c), -1.5 + u - .1, 1.6, -.6 + w * .5); // halva tårtan
    { const a = -1.5, n = [.707, .707]; for (const [h, y, d, m] of [[.5, 1.29, .02, M(0xf3c98a)], [.06, 1.28, .03, M(0xe8518a)], [.045, 1.4, .03, VIT], [.045, 1.16, .03, VIT], [.08, 1.53, .04, VIT]]) lada(q, .99, h, d, m, a, y, -.45, 0, Math.PI / 4, 0); }
  }, {halv: true, kam: [[0, 1.55, 6.3], [0, 1.34, 0], 25], mot: [[0, 1.55, 5.9], [0, 1.36, 0], 25]});
  // 4. Rondellpartiet: står i en, och kameran kör runt
  nytt('viveka', 0x7cc79a, 0x8bd2a6, 0xd4f3dc, (q, sky) => {
    const vag = M(0x5a5d63), kant = VIT; add(q, new T.RingGeometry(1.5, 3.4, 48), vag, 0, .012, 0, -Math.PI / 2).castShadow = false; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, o = add(q, new T.PlaneGeometry(.12, .5), kant, Math.sin(a) * 2.45, .02, Math.cos(a) * 2.45); o.rotation.set(-Math.PI / 2, 0, a + Math.PI / 2); o.castShadow = false; } svarv(q, TRAPP, [[1.5, 0], [1.5, .13], [1.42, .16], [1.32, .16], [1.3, .1]], 0, 0, 0, 40);
    for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, r = 1.12; boll2(q, .19, LOV[i % 3], Math.sin(a) * r, .2, Math.cos(a) * r); boll2(q, .1, BLOM[i % 4], Math.sin(a + .1) * r * 1.02, .38, Math.cos(a + .1) * r * 1.02); }
    for (const [x, z, ry] of [[-1.75, -.6, .25], [1.75, -.6, -.25]]) { const g = G(q, x, 0, z, ry); cyl(g, .045, .045, 2, SOCKEL, 0, 1, 0); add(g, new T.CylinderGeometry(.5, .5, .05, 40), VIT, 0, 1.98, .03, Math.PI / 2); ark.satt(q, g, .94, .94, 170, (c, w) => { c.translate(w / 2, w / 2); c.fillStyle = '#2468b8'; c.beginPath(); c.arc(0, 0, w * .49, 0, 7); c.fill(); c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = w * .085; for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * 2.094); c.beginPath(); c.arc(0, 0, w * .27, -.3, 1.05); c.stroke(); c.translate(w * .27, 0); c.rotate(-.32); c.beginPath(); c.moveTo(-w * .12, -w * .04); c.lineTo(w * .12, -w * .04); c.lineTo(0, -w * .2); c.fill(); c.restore(); } }, 0, 1.98, .065); }
  }, {y: .02, kam: [[-1.9, 1.75, 6], [0, 1.34, 0], 25], mot: [[1.9, 1.75, 6], [0, 1.34, 0], 25]});
  // 5. Förstudiepartiet: pärmar om pärmar
  nytt('brun', 0x7fa8de, 0x90b6e6, 0xdbe9fa, (q, sky) => {
    const P = [0x2f74c4, 0xe2504a, 0xf0b030, 0x3f8f6a, 0x8f5fb8, 0x24443f].map(c => M(c)); let k = 0; for (const [x, z, n] of [[-1.45, -.35, 9], [1.45, -.4, 11], [-2.15, -.9, 12], [2.2, -.95, 7]]) for (let i = 0; i < n; i++) { const g = G(q, x + Math.sin(i * 2.3 + x) * .05, .1 + i * .2, z, Math.sin(i * 1.9 + z) * .16); box(g, .78, .185, .62, .03, P[k++ * 5 % 6], 0, 0, 0); lada(g, .3, .12, .02, VIT, 0, 0, .315); lada(g, .7, .14, .05, VIT, 0, 0, -.31); }
    const pp = G(q, -1.45, 1.98, -.35); for (let i = 0; i < 4; i++) lada(pp, .5, .012, .36, VIT, i * .02, i * .02 - .04, 0, 0, i * .2); boll3(q, .2, FEST[0], 1.45, 2.42, -.4, 1, .9, 1); cyl(q, .06, .06, .1, FEST[0], 1.45, 2.58, -.4); // en spargris som fick bli kvar
    sky(1.35, .5, 190, (c, w, h) => { platta(c, w, h, '#fffaf0', .1); text(c, 'Förstudie av', w / 2, h * .42, 30, '#24443f'); text(c, 'förstudien', w / 2, h * .8, 34, '#c9303c'); }, 1.45, 1.1, .09, -.12); sky(1.2, .5, 190, (c, w, h) => { platta(c, w, h, '#fffaf0', .1); text(c, 'Bilaga 1', w / 2, h * .42, 30, '#24443f'); text(c, 'av 214', w / 2, h * .8, 30, '#24443f'); }, -1.5, 1.2, .14, .1);
  }, {kam: [[.4, 1.4, 6.5], [0, 1.32, 0], 25], mot: [[.1, 1.55, 5.8], [0, 1.38, 0], 25]});
  // 6. Bänkpartiet: en bänk, noga invigd
  nytt('lila', 0xb594dd, 0xc0a3e4, 0xe8dcf8, (q, sky) => {
    bank(q, 0, 0, -.75, 0, 4.4, M(0x8f5fb8)); for (const x of [-2.1, 2.1]) lada(q, .1, .48, .6, JARN, x * .02, .24, -.75); trad(q, -2.75, -2.1, .62, 1, lovfin); trad(q, 2.75, -2.1, .62, 3, lovfin); lada(q, .07, 1.5, .07, EKL, 1.75, .75, -.2); sky(1.15, .62, 180, (c, w, h) => { platta(c, w, h, '#fffaf0', .12); text(c, 'Provsittning', w / 2, h * .42, 32, '#6a3f98', w * .9); text(c, 'pågår till 2031', w / 2, h * .76, 25, '#24272c', w * .9); }, 1.75, 1.42, -.14, -.08); lada(q, 1.25, .72, .04, EKL, 1.75, 1.42, -.18, 0, -.08);
    sky(.62, .17, 200, (c, w, h) => { platta(c, w, h, '#e0a93a', .3); text(c, 'Bänk 1', w / 2, h * .76, 25, '#4a2c08'); }, -1.25, .96, -.99, 0, -.18); for (const [i, x] of [-1.7, -1.4].entries()) { boll3(q, .12, M(0x9c8f86), x, .68, -.6 + i * .1, 1, .9, 1.4); boll3(q, .075, M(0x6f7f8f), x, .84, -.46 + i * .1); } // två duvor som sitter prov
  }, {kam: [[-.6, 1.6, 6.4], [0, 1.3, 0], 25], mot: [[.2, 1.5, 6], [0, 1.34, 0], 25]});
  // 7. Söndagspartiet: solstol, parasoll och en kalender utan måndag
  nytt('gron', 0xf4cf5e, 0xf8db7c, 0xfff1b8, (q, sky) => {
    const r = M(0xe2504a), st = G(q, -1.6, 0, -.35, .5); for (let i = 0; i < 6; i++) lada(st, .13, .03, 1, i % 2 ? VIT : r, -.33 + i * .13, .55, .2, .12); for (let i = 0; i < 6; i++) lada(st, .13, .03, 1.1, i % 2 ? VIT : r, -.33 + i * .13, .98, -.6, 1); for (const e of [-1, 1]) { mellan(st, .035, EKL, [e * .42, 0, -.7], [e * .42, .62, .75]); mellan(st, .035, EKL, [e * .42, 0, .55], [e * .42, 1.42, -.9]); }
    cyl(q, .04, .04, 3, VIT, -2.15, 1.5, -1); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, e = [[0, .6, 0], [Math.sin(a) * 1.5, 0, Math.cos(a) * 1.5], [Math.sin(b) * 1.5, 0, Math.cos(b) * 1.5]]; ytor(q, i % 2 ? VIT : r, e, [[0, 1, 2], [0, 2, 1]], -2.15, 2.5, -1); }
    lada(q, .08, 1.3, .08, EKL, 1.3, .65, -.5); lada(q, .08, 1.3, .08, EKL, 1.95, .65, -.5); lada(q, 1.14, 1.34, .08, EKL, 1.62, 1.6, -.5); sky(1.04, 1.24, 170, (c, w, h) => { platta(c, w, h, '#fffaf0', .05); c.fillStyle = '#c9303c'; c.fillRect(0, 0, w, h * .28); text(c, 'Söndag', w / 2, h * .2, 42, '#fff'); text(c, '7', w / 2, h * .74, 104, '#c9303c'); text(c, 'I morgon: söndag', w / 2, h * .92, 19, '#24272c', w * .9); }, 1.62, 1.6, -.45); cyl(q, .22, .22, .4, TEAL, 1.2, .2, .3); cyl(q, .12, .12, .16, VIT, 1.2, .48, .3);
  }, {kam: [[.5, 1.5, 6.4], [0, 1.34, 0], 25], mot: [[-.3, 1.62, 6], [0, 1.34, 0], 25]});
  let nu = null;
  return {rot, rum, visa(n) { if (nu) nu.q.visible = false; nu = n ? rum[n] : null; rot.visible = !!nu; if (!nu) return; nu.q.visible = true; mf.color.set(nu.f); ms.color.set(nu.sol); mr.color.set(nu.ring); }, rora(tid) { if (nu) stralar.rotation.z = tid * .06; }};
}

// Bygger allt som hör till torget. Svaret har rorliga delar som introt styr.
export function byggKuliss(s, {medAffischer} = {}) {
  const ark = skyltark(2048, medAffischer ? 1024 : 768); const hus = kommunhus(s, ark), plats = torg(s, ark), folk = publik(s, ark), stol = talarstol(s, ark, 0, -2.1), flagga = flaggor(s), affisch = medAffischer ? affischer(s, ark) : null; ark.klar();
  return {hus, plats, folk, stol, affisch, uppdatera(tid, jubel) { flagga(tid); affisch?.rora(tid); folk.rora(tid, jubel); }};
}

// Slår ihop färdiga, redan bakade saker (kärlen i introt) till en form per material. Färgerna följer med.
export function slaIhop(g) {
  { const b = []; g.traverse(o => { if (o.isMesh && o.material.map && Math.abs(o.rotation.y) > 3) b.push(o); }); for (const o of b) o.removeFromParent(); } // märkena på kärlens baksida syns inte
  g.updateMatrixWorld(true); const hogar = new Map(), bort = []; g.traverse(o => { if (o.isMesh && !o.material.map) { if (!hogar.has(o.material)) hogar.set(o.material, []); hogar.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)); bort.push(o); } });
  for (const o of bort) o.removeFromParent(); for (const [m, d] of hogar) { const o = new T.Mesh(mergeGeometries(d), m); o.castShadow = o.receiveShadow = true; g.add(o); } return g;
}

// Ett kärl som rör sig för sig: kropp i ett stycke, locket för sig och bara märket på framsidan
export function lattKarl(k) {
  const u = k.userData, d = k.children.filter(o => o.isMesh && !o.material.map); for (const o of k.children.filter(o => o.isMesh && o.material.map && Math.abs(o.rotation.y) > 3)) o.removeFromParent(); if (u.extra) u.extra.removeFromParent();
  const g = mergeGeometries(d.map(o => { const q = o.geometry.clone(); o.updateMatrix(); return q.applyMatrix4(o.matrix); })), o = new T.Mesh(g, d[0].material); o.receiveShadow = true; for (const q of d) q.removeFromParent(); k.add(o); u.lock.traverse(q => { q.castShadow = false; }); return k;
}

// Lastbilen i introt: allt med samma yta blir ett nät. Två lådor kastar skuggan åt de stora delarna, och naven på den bortvända sidan ritas inte.
export function lattBil(bil) {
  bil.updateMatrixWorld(true); const inv = bil.matrixWorld.clone().invert(), hogar = new Map(), bort = [], klossG = new T.Group(), m = new T.Vector3(), c = new T.Vector3();
  bil.traverse(o => {
    if (o.isMesh && o.material.map && o.geometry.type === 'PlaneGeometry' && m.set(0, 0, 1).transformDirection(o.matrixWorld).z < -.5) { bort.push(o); return; } // skyltar på baksidan syns aldrig
    if (!o.isMesh || o.material.map || o.material.transparent || Array.isArray(o.material)) return; const g = o.geometry; g.boundingBox || g.computeBoundingBox(); g.boundingBox.getSize(m); g.boundingBox.getCenter(c).applyMatrix4(o.matrixWorld); bort.push(o);
    const stor = Math.max(m.x, m.y, m.z), a = o.material; if (stor > 8) { const l = add(klossG, new T.BoxGeometry(m.x * .9, m.y * .94, m.z * .94), new T.MeshBasicMaterial({colorWrite: false, depthWrite: false})); l.position.copy(bil.worldToLocal(c.clone())); l.castShadow = true; l.receiveShadow = false; } if (stor < 1 && g.index?.count > 12000 && c.z < bil.position.z) return;
    const kast = stor > 2.9 && stor < 8, k = [a.type, Math.round(a.roughness * 2), a.metalness > .5, a.emissive?.getHex(), a.emissiveIntensity, a.side, kast].join();
    const q = new T.BufferGeometry(), n = g.attributes.position.count; for (const s of ['position', 'normal']) q.setAttribute(s, g.attributes[s].clone()); const f = new Float32Array(n * 3), v = a.vertexColors && g.attributes.color, K = a.color; for (let i = 0; i < n; i++) { f[i * 3] = K.r * (v ? v.getX(i) : 1); f[i * 3 + 1] = K.g * (v ? v.getY(i) : 1); f[i * 3 + 2] = K.b * (v ? v.getZ(i) : 1); } q.setAttribute('color', new T.BufferAttribute(f, 3));
    q.setIndex(g.index ? g.index.clone() : [...Array(n).keys()]); q.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld)); if (!hogar.has(k)) { const mat = a.clone(); mat.vertexColors = true; mat.color.set(0xffffff); hogar.set(k, {mat, kast, d: []}); } hogar.get(k).d.push(q);
  });
  for (const o of bort) { o.geometry.dispose(); o.removeFromParent(); } for (const {mat, kast, d} of hogar.values()) { const o = new T.Mesh(mergeGeometries(d), mat); o.castShadow = kast; o.receiveShadow = true; bil.add(o); } bil.add(klossG); return bil;
}
