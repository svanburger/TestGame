// =====================================================================
//  VÄRLD – himmel, ljus, gatan, husen, träden och kärlen
//
//  Gatan består av rutor på 16 meter. De ligger i en ring: när bilen kör
//  vidare flyttas rutan längst bak fram till början. Därför tar gatan
//  aldrig slut, men datorn behöver bara komma ihåg några få rutor.
// =====================================================================
import * as T from 'three';
import {M, plast, stal, gummi, krom, add, box, cyl, klot, G, F, bild, skylt, bak} from './delar.js';

export const RUTA = 16, FRAM = 7, BAK = 3;
export const SORTER = ['mat', 'papper', 'plast', 'rest'];
export const FARG = {mat: 0x7a4b2a, papper: 0x2f74c4, plast: 0xf0862b, rest: 0x3b4147};

let fro = 7;
const R = (a = 0, b = 1) => { fro = (fro * 16807) % 2147483647; return a + (b - a) * fro / 2147483647; };

// ---------- himmel och ljus ----------
export function ljus(r, s) {
  const sky = new T.Mesh(new T.SphereGeometry(250, 32, 20), new T.ShaderMaterial({side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 v;void main(){float h=clamp(v.y,0.,1.);vec3 a=vec3(1.0,.74,.50),b=vec3(.62,.80,.95),c=vec3(.20,.46,.80);
      vec3 k=mix(a,b,smoothstep(0.,.20,h));k=mix(k,c,smoothstep(.18,.8,h));float d=max(dot(v,normalize(vec3(-.5,.3,-.8))),0.);
      k+=vec3(1.,.72,.4)*(pow(d,60.)*.9+pow(d,6.)*.22);gl_FragColor=vec4(v.y<0.?vec3(.45,.42,.36):k,1.);}`}));
  const e = new T.Scene(); e.add(sky.clone());
  const p = new T.PMREMGenerator(r); s.environment = p.fromScene(e, .02).texture; s.environmentIntensity = .95; p.dispose();
  s.add(sky); s.fog = new T.Fog(0xf0cfae, 40, 112);
  s.add(new T.HemisphereLight(0xcfe2ff, 0xb79a70, 1.35));
  const sol = new T.DirectionalLight(0xffdcae, 3.3); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 2.5; sol.shadow.bias = -.0005; sol.shadow.normalBias = .04;
  Object.assign(sol.shadow.camera, {left: -22, right: 22, top: 20, bottom: -20, near: 1, far: 90}); s.add(sol, sol.target);
  // Solen följer bilen, i steg, så att skuggorna inte darrar
  const flytta = (z, start) => { z = Math.round(z / 2) * 2 - 6; sky.position.z = z; sol.position.set(start ? -13 : 15, 27, z + (start ? -26 : 23)); sol.target.position.set(1, 0, z); };
  flytta(0); return {sol, flytta};
}

// ---------- kärl ----------
export function ikon(c, t, w) {
  c.strokeStyle = c.fillStyle = '#fff'; c.lineCap = c.lineJoin = 'round'; c.translate(w / 2, w / 2); c.scale(w / 100, w / 100); c.lineWidth = 7; c.beginPath();
  if (t === 'mat') { c.arc(0, 8, 24, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(4, -32, 16, -34); c.stroke(); }
  if (t === 'papper') { c.strokeRect(-22, -30, 44, 60); for (const y of [-12, 4, 18]) { c.beginPath(); c.moveTo(-10, y); c.lineTo(10, y); c.stroke(); } }
  if (t === 'plast') { c.moveTo(-8, -36); c.lineTo(8, -36); c.lineTo(8, -22); c.quadraticCurveTo(20, -14, 20, 0); c.lineTo(20, 34); c.lineTo(-20, 34); c.lineTo(-20, 0); c.quadraticCurveTo(-20, -14, -8, -22); c.closePath(); c.stroke(); c.fillRect(-20, 4, 40, 14); }
  if (t === 'rest') { c.moveTo(-24, 34); c.quadraticCurveTo(-36, -6, -8, -18); c.lineTo(-14, -34); c.lineTo(14, -34); c.lineTo(8, -18); c.quadraticCurveTo(36, -6, 24, 34); c.closePath(); c.fill(); }
}
const mallar = {};
function karl(t) {
  if (!mallar[t]) {
    const g = G(null), m = plast(FARG[t]), sh = new T.Shape(); sh.moveTo(-.3, 0); sh.lineTo(.3, 0); sh.lineTo(.4, 1.18); sh.lineTo(-.4, 1.18);
    const kr = new T.ExtrudeGeometry(sh, {depth: .62, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3}); kr.translate(0, 0, -.31); add(g, kr, m, 0, .14, 0);
    box(g, .98, .1, .86, .05, m, 0, 1.36, 0);
    for (const q of [-.3, .3]) cyl(g, .17, .17, .12, gummi, q, .17, -.38, 0, 0, Math.PI / 2);
    cyl(g, .035, .035, .7, m, 0, 1.3, -.5, 0, 0, Math.PI / 2);
    const l = G(g, 0, 1.4, -.4); l.userData.rorlig = true; box(l, 1, .13, .92, .06, m, 0, .06, .44); box(l, .4, .06, .14, .03, m, 0, .05, .94); bak(l);
    bak(g);
    skylt(g, .5, .5, (c, w) => ikon(c, t, w), 0, .86, .39); skylt(g, .5, .5, (c, w) => ikon(c, t, w), 0, .8, -.385, Math.PI);
    mallar[t] = g;
  }
  const g = mallar[t].clone(); g.userData = {sort: t, lock: g.children.find(b => b.userData.rorlig)}; return g;
}

// ---------- träd, häckar, hus ----------
const LOV = [0x5f8f3c, 0x7da544, 0x4c7d3a, 0xd08a2c, 0xc85f2a].map(c => M(c, {roughness: 1}));
const lovform = (a, b) => {
  const g = new T.SphereGeometry(1, a, b), p = g.attributes.position, v = new T.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + .075 * Math.sin(v.x * 6 + v.y * 5) * Math.cos(v.z * 7) * (1 - v.y * v.y)); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
};
const nara = lovform(18, 13), liten = lovform(10, 7), langt = lovform(9, 6);
function trad(p, x, z, k, m, fjarran) {
  const g = G(p, x, 0, z, R(0, 6)); g.scale.setScalar(k); cyl(g, .16, .28, 2.4, M(0x6d4c35), 0, 1.2, 0);
  const del = [[0, 3.6, 0, 1.35], [.9, 3, .3, .95], [-.85, 3.1, .2, 1], [.2, 4.5, .1, .95], [.1, 2.9, -.9, .95], [-.3, 3, .95, .85]];
  for (const [a, b, c, q] of fjarran ? del.slice(0, 4) : del) add(g, fjarran ? langt : nara, LOV[m], a, b, c, R(0, 3), R(0, 3)).scale.setScalar(q);
}
function hack(p, x, z, l) {
  const g = G(p, x, 0, z); box(g, .95, 1.15, l, .3, LOV[2], 0, .58, 0);
  for (let i = 0; i < l * 2.4; i++) add(g, liten, LOV[i % 2 ? 2 : 0], R(-.32, .32), R(.75, 1.12), R(-l / 2 + .2, l / 2 - .2)).scale.setScalar(R(.2, .36));
}
function hus(p, x, z, ry, c, tak) {
  const g = G(p, x, 0, z, ry), v = M(c), vit = M(0xfbf6ea), t = M(tak), grund = M(0x9b958c);
  box(g, 7.4, .5, 6.4, .08, grund, 0, .25, 0); box(g, 7.2, 3.4, 6.2, .07, v, 0, 2.1, 0);
  for (let i = -11; i <= 11; i++) add(g, new T.BoxGeometry(.06, 3.3, .05), v, i * .315, 2.1, 3.12);
  const sh = new T.Shape(); sh.moveTo(-3.2, 0); sh.lineTo(3.2, 0); sh.lineTo(0, 2.7);
  const gv = new T.ExtrudeGeometry(sh, {depth: 7.1, bevelEnabled: false}); gv.translate(0, 0, -3.55); add(g, gv, v, 0, 3.75, 0, 0, Math.PI / 2);
  for (const q of [-1, 1]) box(g, 8.1, .24, 4.65, .1, t, 0, 5.05, q * 1.72, q * .7);
  box(g, .7, 1.5, .7, .05, M(0x9a5645), 2, 6.3, -.7);
  for (const a of [-3.6, 3.6]) box(g, .24, 3.5, .24, .04, vit, a, 2.1, 3.1);
  for (const a of [-2.25, 2.2]) {
    box(g, 1.45, 1.5, .14, .05, vit, a, 2.4, 3.14);
    box(g, 1.15, 1.2, .1, .03, M(0x35505c, {roughness: .2, metalness: .3, emissive: 0xffb050, emissiveIntensity: a > 0 ? .6 : .05}), a, 2.4, 3.2);
    box(g, .07, 1.2, .06, .02, vit, a, 2.4, 3.27); box(g, 1.15, .07, .06, .02, vit, a, 2.4, 3.27);
    box(g, 1.3, .28, .3, .06, M(0x8a5a3a), a, 1.5, 3.3); for (let i = 0; i < 6; i++) add(g, liten, i % 2 ? M(0xe8506a) : LOV[1], a - .5 + i * .2, 1.72, 3.32).scale.setScalar(.13);
  }
  box(g, 1.3, 2.25, .16, .05, vit, 0, 1.5, 3.14); box(g, 1.05, 2.05, .14, .05, M(0x2f6d74, {roughness: .4}), 0, 1.45, 3.2); klot(g, .06, krom, .38, 1.45, 3.32);
  box(g, 1.9, .36, 1.2, .06, grund, 0, .18, 3.8); box(g, 2, .12, 1.3, .05, t, 0, 3, 3.7, .14);
}

// ---------- mark ----------
const brus = (bas, sprid, antal) => { const t = bild(256, 256, (c, w, h) => {
  c.fillStyle = bas; c.fillRect(0, 0, w, h);
  for (let i = 0; i < antal; i++) { c.fillStyle = Math.random() < .5 ? `rgba(255,240,200,${Math.random() * sprid})` : `rgba(20,20,10,${Math.random() * sprid})`; const s = 1 + Math.random() * 3; c.fillRect(Math.random() * w, Math.random() * h, s, s); } });
  t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
const mark = (bas, sprid, antal, u, v) => { const t = brus(bas, sprid, antal); t.repeat.set(u, v); return new T.MeshStandardMaterial({map: t, roughness: .97}); };
const HUS = [[0xb5402f, 0x51565e], [0xeac56b, 0x8d4336], [0x7fa3ad, 0x51565e], [0xf1ead9, 0x8d4336], [0xe0b25a, 0x51565e], [0x9db48a, 0x8d4336]];

function rutmall(i) {
  const g = G(null), kant = M(0xc9c1b4, {roughness: .9}), vit = M(0xf1ece0), stig = M(0xb5a894, {roughness: 1});
  const platt = (w, d, m, x, y, z) => { const o = add(g, new T.PlaneGeometry(w, d), m, x, y, z, -Math.PI / 2); o.castShadow = false; return o; };
  for (const q of [-1, 1]) {
    for (let z = 0; z < RUTA; z += 4) box(g, .24, .2, 3.96, .05, kant, q * 3.8, .05, -z - 2);
    const h = HUS[(i * 2 + (q > 0 ? 0 : 3)) % 6]; hus(g, q * 14.5, -7.5, -q * Math.PI / 2, ...h);
    hack(g, q * 6.7, -13, 5.6); hack(g, q * 6.7, -3, 5.2); platt(6.6, 1.9, stig, q * 8.6, .02, -7.5);
    trad(g, q * R(9.8, 11.2), q > 0 ? -2.4 : -14.4, R(.95, 1.3), (i + (q > 0 ? 1 : 3)) % 5); trad(g, q * R(20, 24), -R(1, 6), R(1.4, 1.9), (i + 2) % 5, true); trad(g, q * R(19, 25), -R(9, 15), R(1.4, 2), (i + 4) % 5, true);
    for (let k = 0; k < 14; k++) { const l = add(g, new T.CircleGeometry(R(.05, .11), 5), LOV[3 + k % 2], q * R(2.9, 6), .125, -R(0, RUTA), -Math.PI / 2 + R(-.2, .2), 0, R(0, 3)); l.castShadow = false; if (Math.abs(l.position.x) < 3.9) l.position.y = .02; }
  }
  for (const z of [3, 8.3, 13.6]) platt(.17, 2.2, vit, 0, .013, -z);
  // brevlåda och lyktstolpe
  cyl(g, .05, .05, 1.1, stal, 5.75, .55, -9.2); box(g, .3, .34, .5, .08, M([0x2f74c4, 0x2c9c63, 0xd8473a][i % 3], {roughness: .4}), 5.75, 1.2, -9.2);
  if (i % 2 === 0) { cyl(g, .07, .1, 5.6, stal, -5.7, 2.8, -1); box(g, 1.1, .13, .3, .06, stal, -5.2, 5.6, -1); }
  bak(g);
  return g;
}

export const arStopp = nr => nr > 0 && nr % 3 === 1;
export const stoppMitt = nr => -nr * RUTA - 11.97; // mitt i kärlraden, i världen

// ---------- hundpåsar och gäss ----------
let pasmall, gasmall;
export function pase() {
  if (!pasmall) { const g = G(null), m = M(0x2d2f38, {roughness: .4}); klot(g, .24, m, 0, .2, 0).scale.y = .85; add(g, new T.ConeGeometry(.12, .2, 10), m, 0, .44, 0, Math.PI); for (const q of [-1, 1]) klot(g, .08, m, q * .09, .57, 0).scale.set(1.4, 1.5, .5); pasmall = bak(g); }
  return pasmall.clone();
}
export function gas() { // nosen pekar mot +z
  if (!gasmall) {
    const g = G(null), a = M(0x9a8b7a), b = M(0x26262a), v = M(0xf4efe6); klot(g, .36, a, 0, .62, 0).scale.set(.8, .75, 1.35); klot(g, .2, v, 0, .62, -.42); cyl(g, .075, .1, .75, b, 0, 1.05, .42, .15);
    klot(g, .14, b, 0, 1.45, .5); klot(g, .09, v, 0, 1.39, .47).scale.set(1.5, .9, .8); add(g, new T.ConeGeometry(.06, .2, 10), b, 0, 1.43, .68, Math.PI / 2); for (const q of [-1, 1]) cyl(g, .025, .025, .38, b, q * .12, .2, 0);
    for (const q of [-1, 1]) { const w = G(g, q * .22, .75, 0); w.userData = {rorlig: true, sida: q}; klot(w, .3, a, q * .16, -.08, -.06).scale.set(.5, .35, 1.1); bak(w); }
    gasmall = bak(g);
  }
  const g = gasmall.clone(); g.userData.vingar = g.children.filter(c => c.userData.rorlig); return g;
}

export function gata(s) {
  const slott = [], N = FRAM + BAK, tomda = new Set(), VAR = 6, mall = [...Array(VAR).keys()].map(rutmall);
  // Marken är några få stora plan som följer med bilen
  const fast = G(s), plan = (w, m, x, y, l = 384) => { const o = add(fast, new T.PlaneGeometry(w, l), m, x, y, -40, -Math.PI / 2); o.castShadow = false; };
  plan(300, mark('#86a552', .16, 5000, 75, 96), 0, -.03); plan(7.5, mark('#5d5d61', .22, 6000, 2, 96), 0, 0);
  for (const q of [-1, 1]) plan(2.3, mark('#b5a894', .14, 3000, 1, 168), q * 5.05, .1);
  const fond = G(s); for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; trad(fond, Math.sin(a) * R(74, 96), -Math.cos(a) * R(74, 96), R(2.6, 4), i % 5, true); add(fond, langt, LOV[i % 3], Math.sin(a) * 72, 1, -Math.cos(a) * 72).scale.set(5.5, 4.2, 3.5); } bak(fond); fond.traverse(o => { o.castShadow = false; });
  for (let i = 0; i < N; i++) slott.push({nr: null, g: G(s), hus: mall.map(m => m.clone()), karl: SORTER.map(karl)});
  for (const l of slott) l.g.add(...l.hus, ...l.karl);

  // Var tredje ruta är ett stopp med fyra kärl. På de andra ligger påsar och ibland gäss.
  const harKarl = arStopp;
  const placera = (l, nr) => {
    l.nr = nr; l.g.position.z = -nr * RUTA; const v = ((nr % VAR) + VAR) % VAR; l.hus.forEach((h, i) => { h.visible = i === v; });
    l.karl.forEach((k, i) => {
      const id = nr + ':' + i, j = Math.sin(nr * 12.9 + i * 78.2); k.visible = harKarl(nr); k.userData.id = id; k.userData.tomd = tomda.has(id); k.userData.fall = 0; k.userData.flyg = null; k.userData.gas = 0;
      l.g.add(k); k.position.set(4.72 + j * .1, .1, -10.1 - i * 1.25); k.rotation.set(0, -Math.PI / 2 + j * .12, 0); k.userData.lock.rotation.x = 0; k.userData.hem = {p: k.position.clone(), r: k.rotation.y};
    });
  };
  const uppdatera = z => {
    const mitt = Math.floor(-z / RUTA), fran = mitt - BAK; fast.position.z = -mitt * RUTA; fond.position.z = z;
    for (let nr = fran; nr < fran + N; nr++) { const l = slott[((nr % N) + N) % N]; if (l.nr !== nr) placera(l, nr); }
    if (tomda.size > 400) tomda.clear();
  };
  uppdatera(0);
  return {uppdatera, tomda, karl: () => slott.flatMap(l => l.karl).filter(k => k.visible), slott};
}
