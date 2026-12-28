// =====================================================================
//  PYNT – ritar mönster och klistermärken och bygger det som sitter på taket
// =====================================================================
import * as T from 'three';
import {M, lack, krom, svart, add, box, cyl, klot, G, F, bild, bak} from './delar.js';
import {MARKEN} from './affar.js';

// Mönstren ritas i meter, så att de blir lika stora på hytten och flaket. q = vilken sida, så att flammorna alltid pekar bakåt.
export function monsterbild(n, w, h, q) {
  const P = 150; let fro = 5; const R = (a, b) => { fro = (fro * 16807) % 2147483647; return a + (b - a) * fro / 2147483647; };
  return bild(w * P, h * P, c => {
    c.scale(P, P); if (q > 0) { c.translate(w, 0); c.scale(-1, 1); } c.beginPath(); c.roundRect(0, 0, w, h, .12); c.clip(); // nu är framåt alltid åt höger
    const rund = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    if (n === 'prickar') for (let i = 0; i < w * 3; i++) for (let j = 0; j < h * 3; j++) rund(i * .36 + (j % 2) * .18, j * .32 + .1, .095, ['#e8518a', '#2f8fe0', '#ffb51f'][(i + j) % 3]);
    if (n === 'rander') for (let i = -4; i < w * 4; i++) { c.fillStyle = i % 2 ? '#e2304acc' : '#ffffffcc'; c.beginPath(); c.moveTo(i * .3, h); c.lineTo(i * .3 + .3, h); c.lineTo(i * .3 + .3 + h * .6, 0); c.lineTo(i * .3 + h * .6, 0); c.fill(); }
    if (n === 'ko') { c.fillStyle = '#fffdf8'; c.fillRect(0, 0, w, h); for (let i = 0; i < w * 3; i++) { const x = R(0, w), y = R(0, h); for (let k = 0; k < 6; k++) rund(x + R(-.2, .2), y + R(-.13, .13), R(.07, .18), '#24272c'); } }
    if (n === 'flammor') for (const [f, k] of [['#d8352c', 1], ['#f0862b', .72], ['#ffd23f', .42]]) { c.fillStyle = f; c.beginPath(); c.moveTo(w, 0); let y = 0; const m = 5; for (let i = 0; i < m; i++) { const y1 = h * (i + .5) / m, y2 = h * (i + 1) / m, l = w * k * (.62 + .3 * Math.sin(i * 2.4 + 1)); c.bezierCurveTo(w - l * .3, y, w - l * .6, y1 + .02, w - l, y1); c.bezierCurveTo(w - l * .5, y1 + .06, w - l * .35, y2, w - l * .22, y2); y = y2; } c.lineTo(w, h); c.closePath(); c.fill(); }
    if (n === 'blixt') for (let i = 0; i < w * 1.8; i++) { const x = .2 + i * .58, y = h * (.12 + (i % 2) * .22), k = .55; c.fillStyle = i % 2 ? '#2f8fe0' : '#ffcf3f'; c.strokeStyle = '#24272c'; c.lineWidth = .025; c.beginPath(); for (const [a, b] of [[.25, 0], [0, .55], [.2, .55], [.08, 1], [.5, .38], [.28, .38], [.45, 0]]) c.lineTo(x + a * k, y + b * k * 1.3); c.closePath(); c.fill(); c.stroke(); }
    if (n === 'blommor') for (let i = 0; i < w * 6; i++) { const x = R(0, w), y = R(0, h), r = R(.05, .085), f = ['#e8518a', '#ffffff', '#7d4fc4', '#ffb51f'][i % 4]; for (let k = 0; k < 6; k++) rund(x + Math.cos(k * 1.047) * r * 1.35, y + Math.sin(k * 1.047) * r * 1.35, r, f); rund(x, y, r * .9, i % 4 === 3 ? '#8a5a2a' : '#ffcf3f'); }
    if (n === 'regnbage') ['#e2304a', '#f0862b', '#ffd23f', '#4fae3f', '#2f8fe0', '#7d4fc4'].forEach((f, i) => { c.strokeStyle = f; c.lineWidth = h / 6 + .01; c.beginPath(); for (let x = 0; x <= w + .1; x += .1) c.lineTo(x, h * (i + .5) / 6 + Math.sin(x * 2.2) * .07); c.stroke(); });
  });
}

// Klistermärken med vit kant. Bilderna är symboler som finns i alla telefoner, texterna ritas här.
const marken = {};
export function markebild(n) {
  if (marken[n]) return marken[n]; const d = MARKEN[n];
  if (d.ikon) return marken[n] = {w: .62, h: .62, t: bild(192, 192, (c, w) => {
    const e = document.createElement('canvas'); e.width = e.height = w; const x = e.getContext('2d'); x.font = '128px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(d.ikon, w / 2, w / 2 + 8);
    const v = document.createElement('canvas'); v.width = v.height = w; const y = v.getContext('2d'); y.drawImage(e, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, w, w);
    for (let a = 0; a < 24; a++) c.drawImage(v, Math.cos(a / 24 * 6.283) * 11, Math.sin(a / 24 * 6.283) * 11); c.drawImage(e, 0, 0);
  })};
  const rader = d.text, w = rader[0].length < 8 ? .95 : 1.5, h = rader.length > 1 ? .56 : .42;
  return marken[n] = {w, h, t: bild(w * 280, h * 280, (c, W, H) => { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(2, 2, W - 4, H - 4, 22); c.fill(); c.fillStyle = {gass: '#12665e', borje: '#1a5d70', barn: '#ffcf3f', sopis: '#e2304a'}[n] || '#2f74c4'; c.beginPath(); c.roundRect(10, 10, W - 20, H - 20, 16); c.fill(); c.fillStyle = n === 'barn' ? '#3c2700' : '#fff'; c.textAlign = 'center'; const p = rader.length > 1 ? H * .3 : H * .56; F(c, p); rader.forEach((t, i) => c.fillText(t, W / 2, rader.length > 1 ? H * (.43 + i * .33) : H * .7, W - 44)); })};
}
export const markeIkon = n => { const b = markebild(n); return b.t.image; };

// Det som sitter på hyttens tak. userData.snurr(t) rör på det. Byggs nytt varje gång: filmerna har en egen bil,
// och delar två bilar på samma banan försvinner den från den ena.
export function takpynt(n) {
  if (!n || n === 'inget') return null; const g = G(null), rorlig = () => { const q = G(g); q.userData.rorlig = true; return q; };
  if (n === 'anka') { const u = rorlig(), a = lack(0xffcf2e), o = lack(0xf07a1f); klot(u, .5, a, 0, .42, .1).scale.set(.95, .75, 1.2); klot(u, .33, a, 0, 1, -.3); box(u, .3, .1, .26, .05, o, 0, .96, -.64); add(u, new T.ConeGeometry(.2, .4, 12), a, 0, .62, .72, .9); for (const q of [-1, 1]) { klot(u, .055, svart, q * .15, 1.09, -.56); klot(u, .24, a, q * .42, .45, .15).scale.set(.4, .7, 1.1); } bak(u); g.userData.snurr = t => { u.rotation.z = Math.sin(t * 3) * .08; u.position.y = Math.abs(Math.sin(t * 3)) * .04; }; }
  if (n === 'banan') { const a = lack(0xffd42e); for (let i = 0; i < 9; i++) { const v = -.95 + i * .2375, r = .24 * Math.sqrt(1 - (i - 4) ** 2 / 26); const k = klot(g, r, a, 0, 1.28 - Math.cos(v) * 1.02, Math.sin(v) * 1.02); k.scale.set(1, 1, 1.35); k.rotation.x = -v; } cyl(g, .05, .08, .24, M(0x6a4a20), 0, .78, -.98, -.9); klot(g, .07, M(0x4a3418), 0, .74, .93); bak(g); g.rotation.y = Math.PI / 2; } // på tvären, så att den syns bakifrån
  if (n === 'propeller') { cyl(g, .07, .1, .7, krom, 0, .35, 0); klot(g, .13, lack(0xd8352c), 0, .78, 0); const u = rorlig(); u.position.y = .74; for (let i = 0; i < 3; i++) { const b = G(u, 0, 0, 0, i * 2.094); box(b, 1.15, .04, .22, .02, lack([0xffcf2e, 0x2f8fe0, 0xe2304a][i]), .62, 0, 0, .25); } bak(u); bak(g); g.userData.snurr = t => { u.rotation.y = t * 9; }; }
  if (n === 'krona') { const a = M(0xf2bd2e, {metalness: .85, roughness: .25}); cyl(g, .52, .47, .3, a, 0, .2, 0); for (let i = 0; i < 8; i++) { const v = i * .785, x = Math.cos(v) * .48, z = Math.sin(v) * .48; add(g, new T.ConeGeometry(.15, .5, 8), a, x, .55, z); klot(g, .075, lack([0xd8352c, 0x2f8fe0, 0x4fae3f, 0xe8518a][i % 4]), x, .84, z); klot(g, .055, lack([0x2f8fe0, 0xe8518a][i % 2]), Math.cos(v + .39) * .51, .2, Math.sin(v + .39) * .51); } klot(g, .42, lack(0x9a2f3a), 0, .3, 0); bak(g); }
  if (n === 'tarta') { const v = lack(0xfff6ea), r = lack(0xf08ab0); cyl(g, .6, .6, .34, r, 0, .2, 0); cyl(g, .62, .62, .08, v, 0, .39, 0); cyl(g, .4, .4, .3, r, 0, .56, 0); cyl(g, .42, .42, .07, v, 0, .73, 0); for (let i = 0; i < 10; i++) { const a = i * .628; klot(g, .075, v, Math.cos(a) * .58, .36, Math.sin(a) * .58); if (i % 2) klot(g, .08, lack(0xd8352c), Math.cos(a) * .3, .8, Math.sin(a) * .3); } cyl(g, .035, .035, .3, lack(0x2f8fe0), 0, .9, 0); klot(g, .06, M(0xffd060, {emissive: 0xffa020, emissiveIntensity: 3}), 0, 1.1, 0).scale.y = 1.6; bak(g); }
  if (n === 'disco') { cyl(g, .05, .09, .5, krom, 0, .25, 0); const u = rorlig(); u.position.y = .95; add(u, new T.IcosahedronGeometry(.5, 3), new T.MeshStandardMaterial({color: 0xf4f7ff, metalness: 1, roughness: .12, flatShading: true})); bak(g); g.userData.snurr = t => { u.rotation.y = t * 1.6; }; }
  if (n === 'pris') { const gl = new T.MeshPhysicalMaterial({color: 0xbfe6f5, roughness: .05, metalness: .3, clearcoat: 1, emissive: 0x3a88b0, emissiveIntensity: .25}); box(g, .7, .22, .5, .05, svart, 0, .13, 0); const u = rorlig(); u.position.y = .3; add(u, new T.OctahedronGeometry(.42, 0), gl, 0, .5, 0).scale.set(.8, 1.25, .8); g.userData.snurr = t => { u.rotation.y = t; }; bak(g); }
  return g;
}
