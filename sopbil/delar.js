// =====================================================================
//  DELAR – byggklossar: material, former, skyltar och sammanslagning
//
//  bak() slår ihop alla former i en grupp till så få bitar som möjligt.
//  Det är det viktigaste för farten: telefonen ritar hellre 5 stora
//  bitar än 500 små.
// =====================================================================
import * as T from 'three';
import {RoundedBoxGeometry, mergeGeometries} from 'three';

const minne = new Map();
const spara = (nyckel, gor) => { if (!minne.has(nyckel)) minne.set(nyckel, gor()); return minne.get(nyckel); };

export const M = (c, o = {}) => spara('M' + c + JSON.stringify(o), () => new T.MeshStandardMaterial({color: c, roughness: .8, ...o}));
export const lack = c => spara('L' + c, () => new T.MeshPhysicalMaterial({color: c, roughness: .38, clearcoat: 1, clearcoatRoughness: .08}));
export const plast = c => M(c, {roughness: .4});
export const krom = M(0xdfe4e8, {metalness: 1, roughness: .2});
export const stal = M(0x5a626b, {metalness: .7, roughness: .4});
export const gummi = M(0x202226), svart = M(0x24272c, {roughness: .6});
export const glas = new T.MeshPhysicalMaterial({color: 0x27424d, roughness: .06, metalness: .2, clearcoat: 1});

export const add = (p, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z); o.rotation.set(rx, ry, rz);
  o.castShadow = o.receiveShadow = true; p.add(o); return o;
};
// Rundad låda. "fin" är hur mjuka hörnen är (2 räcker på håll, 4 på bilen)
let fin = 2;
export const satFin = n => { fin = n; };
export const box = (p, w, h, d, r, m, x, y, z, ...q) => {
  r = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
  return add(p, spara(`B${w}|${h}|${d}|${r}|${fin}`, () => new RoundedBoxGeometry(w, h, d, fin, r)), m, x, y, z, ...q);
};
export const cyl = (p, a, b, h, m, x, y, z, ...q) => add(p, spara(`C${a}|${b}|${h}|${fin}`, () => new T.CylinderGeometry(a, b, h, fin > 2 ? 32 : 14)), m, x, y, z, ...q);
export const klot = (p, r, m, x, y, z) => add(p, spara(`K${r}|${fin}`, () => new T.SphereGeometry(r, fin > 2 ? 24 : 14, fin > 2 ? 18 : 10)), m, x, y, z);
export const G = (p, x = 0, y = 0, z = 0, ry = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; p?.add(g); return g; };

export const F = (c, px, v = 700) => { c.font = `${v} ${px}px Fredoka`; };
export const bild = (w, h, f) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
};
export const skylt = (p, w, h, f, x, y, z, ry = 0, px = 200) => {
  const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map: bild(w * px, h * px, f), transparent: true, roughness: .5}));
  o.position.set(x, y, z); o.rotation.y = ry; o.receiveShadow = true; p.add(o); return o;
};

// Slår ihop allt i gruppen (utom skyltar och undergrupper märkta "rorlig")
const ihop = new Map();
export function bak(g) {
  g.updateMatrixWorld(true);
  const inv = g.matrixWorld.clone().invert(), hogar = new Map(), bort = [];
  const ga = o => {
    if (o !== g && o.userData.rorlig) return;
    if (o.isMesh && !o.material.map && !o.material.transparent && !o.material.isMeshBasicMaterial) {
      const m = o.material, ph = m.isMeshPhysicalMaterial;
      const r = Math.round(m.roughness * 5) / 5, e = m.emissive.getHex() ? m.emissive.getHex() + ':' + m.emissiveIntensity : '';
      const n = `${ph}|${r}|${m.metalness}|${e}|${o.castShadow}`;
      if (!hogar.has(n)) hogar.set(n, {m, r, ph, skugga: o.castShadow, geo: []});
      const k = o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
      const nv = k.attributes.position.count;
      for (const a of Object.keys(k.attributes)) if (a !== 'position' && a !== 'normal') k.deleteAttribute(a);
      k.clearGroups();
      if (!k.index) k.setIndex([...Array(nv).keys()]);
      const c = new Uint8Array(nv * 4), f = m.color;
      for (let i = 0; i < nv; i++) { c[i * 4] = f.r * 255; c[i * 4 + 1] = f.g * 255; c[i * 4 + 2] = f.b * 255; c[i * 4 + 3] = 255; }
      k.setAttribute('color', new T.BufferAttribute(c, 4, true));
      hogar.get(n).geo.push(k); bort.push(o);
    }
    for (const b of o.children) ga(b);
  };
  ga(g);
  for (const o of bort) o.removeFromParent();
  for (const [n, h] of hogar) {
    if (!ihop.has(n)) { const m = h.m.clone(); m.color.set(0xffffff); m.roughness = h.r; m.vertexColors = true; ihop.set(n, m); }
    const o = new T.Mesh(mergeGeometries(h.geo), ihop.get(n));
    o.castShadow = h.skugga; o.receiveShadow = true; g.add(o);
  }
  return g;
}
