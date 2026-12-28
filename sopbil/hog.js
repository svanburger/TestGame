// =====================================================================
//  HÖG – skräpet som syns i facken. En färdig hög per sort, hopslagen
//  till en enda form så att den nästan inte kostar något att rita.
// =====================================================================
import * as T from 'three';
import {RoundedBoxGeometry, mergeGeometries} from 'three';
import {SKRAP} from './sorter.js';

const lada = (w, h, d, r = .03) => new RoundedBoxGeometry(w, h, d, 1, r), burk = (r, h) => new T.CylinderGeometry(r, r, h, 10), klump = r => new T.IcosahedronGeometry(r, 1);
const rak = g => g.index ? g.toNonIndexed() : g;
const flaska = () => mergeGeometries([burk(.1, .3), new T.CylinderGeometry(.04, .09, .12, 10).translate(0, .2, 0), burk(.042, .1).translate(0, .3, 0)].map(rak));
const pase = () => mergeGeometries([klump(.21).scale(1, .82, 1), new T.ConeGeometry(.08, .14, 7).rotateX(Math.PI).translate(0, .21, 0)].map(rak));
// Vad som ligger i varje hög
const DELAR = {
  mat: [() => klump(.13), () => klump(.1), () => new T.TorusGeometry(.13, .05, 6, 9, 3.4)], papper: [() => lada(.4, .1, .3), () => lada(.3, .22, .24), () => lada(.34, .05, .34)], plast: [flaska, () => klump(.15).scale(1.2, .7, 1), flaska], rest: [pase, pase, () => lada(.24, .12, .2)],
  glas: [flaska, flaska, () => burk(.11, .22)], metall: [() => burk(.1, .22), () => burk(.13, .14), () => burk(.1, .22)], kanske: [() => lada(.24, .24, .24), () => klump(.15), () => new T.TorusGeometry(.13, .05, 6, 12)], ek: [() => lada(.55, .07, .13), () => lada(.4, .1, .1), () => lada(.5, .06, .2)],
};
const klara = {};
export function hog(sort) {
  if (klara[sort]) return klara[sort];
  let fro = sort.length * 97 + sort.charCodeAt(0); const slump = () => (fro = (fro * 16807) % 2147483647) / 2147483647, bitar = [], farg = new T.Color(), v = DELAR[sort] || DELAR.kanske, f = SKRAP[sort] || SKRAP.kanske;
  const lagg = (g, c, l) => { g = rak(g); for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a); farg.set(c).multiplyScalar(l); const n = g.attributes.position.count, k = new Float32Array(n * 3); for (let i = 0; i < n; i++) farg.toArray(k, i * 3); g.setAttribute('color', new T.BufferAttribute(k, 3)); bitar.push(g); };
  lagg(new T.BoxGeometry(2.16, .06, .84).translate(0, -.03, 0), f[0], .45); // botten, så att man inte ser igenom
  const p = new T.Object3D(); for (let i = 0; i < 44; i++) {
    const x = -.96 + (i % 11) * .192 + (slump() - .5) * .12, z = -.29 + Math.floor(i / 11) * .193 + (slump() - .5) * .1, mitt = 1 - (x / 1.1) ** 2 * .7 - (z / .45) ** 2 * .3;
    p.position.set(x, .02 + mitt * .1 + slump() * .06, z); p.rotation.set(slump() * 6, slump() * 6, slump() * 6); p.scale.setScalar(.85 + slump() * .3); p.updateMatrix(); lagg(v[i % 3]().applyMatrix4(p.matrix), f[Math.floor(slump() * f.length)], .85 + slump() * .25);
  }
  return klara[sort] = mergeGeometries(bitar);
}
