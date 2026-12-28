// =====================================================================
//  VÄRLD – himmel, ljus, gatan, husen, träden och kärlen
//
//  Gatan består av rutor på 16 meter. De ligger i en ring: när bilen kör
//  vidare flyttas rutan längst bak fram till början. Därför tar gatan
//  aldrig slut, men datorn behöver bara komma ihåg några få rutor.
// =====================================================================
import * as T from 'three';
import {M, plast, stal, gummi, svart, krom, add, box, cyl, klot, G, F, bild, skylt, bak} from './delar.js';
import {byggSaker} from './saker.js';
import {FARG} from './sorter.js';

export const RUTA = 16, FRAM = 7, BAK = 3;
export const SORTER = ['mat', 'papper', 'plast', 'rest']; // de fyra som bilen har från början
export {FARG};

let fro = 7;
const R = (a = 0, b = 1) => { fro = (fro * 16807) % 2147483647; return a + (b - a) * fro / 2147483647; };

// ---------- himmel och ljus ----------
export function ljus(r, s) {
  const farg = {a: {value: new T.Vector3()}, b: {value: new T.Vector3()}, c: {value: new T.Vector3()}, g: {value: 1}};
  const sky = new T.Mesh(new T.SphereGeometry(250, 32, 20), new T.ShaderMaterial({uniforms: farg, side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 v;uniform vec3 a,b,c;uniform float g;float h1(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      void main(){float h=clamp(v.y,0.,1.);vec3 k=mix(a,b,smoothstep(0.,.20,h));k=mix(k,c,smoothstep(.18,.8,h));float d=max(dot(v,normalize(vec3(-.5,.3,-.8))),0.);
      k+=vec3(1.,.72,.4)*(pow(d,60.)*.9+pow(d,6.)*.22)*g;
      if(g<.1){k+=vec3(1.,.97,.85)*smoothstep(.9985,.9988,d);vec2 q=floor(v.xz/(v.y+.3)*90.);k+=step(.994,h1(q))*step(.12,v.y)*.8;}
      gl_FragColor=vec4(v.y<0.?a*.6:k,1.);}`}));
  s.add(sky); s.fog = new T.Fog(0xffffff, 40, 112);
  const fyll = new T.HemisphereLight(0xffffff, 0xffffff, 1), sol = new T.DirectionalLight(0xffffff, 3); s.add(fyll); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 2.5; sol.shadow.bias = -.0005; sol.shadow.normalBias = .04;
  Object.assign(sol.shadow.camera, {left: -22, right: 22, top: 20, bottom: -20, near: 1, far: 90}); s.add(sol, sol.target);
  let miljo;
  const satTema = t => {
    farg.a.value.set(...t.himmel[0]); farg.b.value.set(...t.himmel[1]); farg.c.value.set(...t.himmel[2]); farg.g.value = t.natt ? 0 : 1; s.fog.color.set(t.dimma); s.fog.near = t.natt ? 30 : 40; s.fog.far = t.sno ? 95 : 112;
    sol.color.set(t.sol[0]); sol.intensity = t.sol[1]; fyll.color.set(t.fyll[0]); fyll.groundColor.set(t.fyll[1]); fyll.intensity = t.fyll[2];
    const e = new T.Scene(), k = sky.clone(); k.position.set(0, 0, 0); e.add(k); const p = new T.PMREMGenerator(r), ny = p.fromScene(e, .02); miljo?.dispose(); miljo = ny; s.environment = ny.texture; s.environmentIntensity = t.miljo; p.dispose();
  };
  // Solen följer bilen, i steg, så att skuggorna inte darrar
  const flytta = (z, start) => { z = Math.round(z / 2) * 2 - 6; sky.position.z = z; sol.position.set(start ? -13 : 15, 27, z + (start ? -26 : 23)); sol.target.position.set(1, 0, z); };
  flytta(0); return {sol, flytta, satTema};
}

// ---------- kärl ----------
export function ikon(c, t, w) {
  c.strokeStyle = c.fillStyle = '#fff'; c.lineCap = c.lineJoin = 'round'; c.translate(w / 2, w / 2); c.scale(w / 100, w / 100); c.lineWidth = 7; c.beginPath();
  if (t === 'mat') { c.arc(0, 8, 24, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(4, -32, 16, -34); c.stroke(); }
  if (t === 'papper') { c.strokeRect(-22, -30, 44, 60); for (const y of [-12, 4, 18]) { c.beginPath(); c.moveTo(-10, y); c.lineTo(10, y); c.stroke(); } }
  if (t === 'plast') { c.moveTo(-8, -36); c.lineTo(8, -36); c.lineTo(8, -22); c.quadraticCurveTo(20, -14, 20, 0); c.lineTo(20, 34); c.lineTo(-20, 34); c.lineTo(-20, 0); c.quadraticCurveTo(-20, -14, -8, -22); c.closePath(); c.stroke(); c.fillRect(-20, 4, 40, 14); }
  if (t === 'rest') { c.moveTo(-24, 34); c.quadraticCurveTo(-36, -6, -8, -18); c.lineTo(-14, -34); c.lineTo(14, -34); c.lineTo(8, -18); c.quadraticCurveTo(36, -6, 24, 34); c.closePath(); c.fill(); }
  if (t === 'glas') { c.beginPath(); c.roundRect(-20, -14, 40, 48, 8); c.stroke(); c.fillRect(-17, -34, 34, 12); c.fillRect(-20, 6, 40, 16); }
  if (t === 'metall') { for (const y of [-24, 26]) { c.beginPath(); c.ellipse(0, y, 23, 8, 0, 0, 7); y < 0 ? c.fill() : c.stroke(); } c.beginPath(); c.moveTo(-23, -24); c.lineTo(-23, 26); c.moveTo(23, -24); c.lineTo(23, 26); c.moveTo(-23, 2); c.lineTo(23, 2); c.stroke(); }
  if (t === 'kanske') { c.font = '700 84px Fredoka'; c.textAlign = 'center'; c.fillText('?', 0, 30); }
  if (t === 'ek') { c.beginPath(); c.moveTo(-17, -2); c.lineTo(17, -2); c.quadraticCurveTo(15, 30, 0, 36); c.quadraticCurveTo(-15, 30, -17, -2); c.fill(); c.beginPath(); c.ellipse(0, -10, 23, 11, 0, Math.PI, 0); c.fill(); c.beginPath(); c.moveTo(0, -20); c.lineTo(5, -34); c.stroke(); }
}
const mallar = {};
export function karl(t) {
  if (!mallar[t]) {
    const g = G(null), m = plast(FARG[t]), sh = new T.Shape(); sh.moveTo(-.3, 0); sh.lineTo(.3, 0); sh.lineTo(.4, 1.18); sh.lineTo(-.4, 1.18);
    const kr = new T.ExtrudeGeometry(sh, {depth: .62, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3}); kr.translate(0, 0, -.31); add(g, kr, m, 0, .14, 0);
    box(g, .98, .1, .86, .05, m, 0, 1.36, 0);
    for (const q of [-.3, .3]) cyl(g, .17, .17, .12, gummi, q, .17, -.38, 0, 0, Math.PI / 2);
    if (t === 'metall') for (const y of [.36, 1.18]) box(g, .84 + y * .13, .07, .8, .03, stal, 0, y, 0);
    // Åttonde kärlet: ekplankor, järnband och en etikett med innehåll och material, precis som upphandlingen kräver
    if (t === 'ek') { const tr = [0xd9a860, 0xc8924c, 0xe3b874, 0xcf9c58]; for (const d of [-1, 1]) for (let i = 0; i < 6; i++) box(g, .125, 1.1, .05, .02, M(tr[(i * 3 + d + 1) % 4], {roughness: .75}), -.325 + i * .13, .76, d * .375); for (const d of [-1, 1]) for (let i = 0; i < 5; i++) box(g, .05, 1.08, .12, .02, M(tr[(i * 2 + d + 1) % 4], {roughness: .75}), d * .415, .76, -.26 + i * .13, 0, 0, -d * .085); for (const y of [.34, 1.2]) box(g, .82 + y * .13, .06, .86, .02, svart, 0, y, 0); skylt(g, .62, .2, (c, w, h) => { c.fillStyle = '#fbf4e2'; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 8); c.fill(); c.fillStyle = '#3a2a18'; c.textAlign = 'center'; F(c, h * .62); c.fillText('KÄRL, EK', w / 2, h * .72, w * .9); }, 0, .47, .425, 0, 300); }
    cyl(g, .035, .035, .7, m, 0, 1.3, -.5, 0, 0, Math.PI / 2);
    const l = G(g, 0, 1.4, -.4); l.userData.rorlig = true; box(l, 1, .13, .92, .06, m, 0, .06, .44); box(l, .4, .06, .14, .03, m, 0, .05, .94); bak(l);
    bak(g);
    skylt(g, .5, .5, (c, w) => ikon(c, t, w), 0, .86, t === 'ek' ? .425 : .39); skylt(g, .5, .5, (c, w) => ikon(c, t, w), 0, .8, t === 'ek' ? -.42 : -.385, Math.PI);
    // Det som bara vissa kärl har. "extra" visas och döljs av kranen: hörselkåpor när glaset sover, band innan Kanske är invigt.
    if (t === 'glas') { const e = G(g); e.userData = {rorlig: true, extra: true}; const h = M(0xd8352c, {roughness: .5}); for (const q of [-1, 1]) { cyl(e, .2, .2, .12, svart, q * .53, 1.38, 0, 0, 0, Math.PI / 2); cyl(e, .15, .17, .1, h, q * .62, 1.38, 0, 0, 0, Math.PI / 2); } add(e, new T.TorusGeometry(.53, .035, 8, 20, Math.PI), h, 0, 1.42, 0); bak(e); }
    if (t === 'kanske') { const e = G(g); e.userData = {rorlig: true, extra: true}; const r = M(0xe2304a, {roughness: .35}); box(e, 1.06, .17, .9, .03, r, 0, .5, 0); for (const q of [-1, 1]) { const o = add(e, new T.TorusGeometry(.13, .05, 8, 16), r, q * .14, .52, .52, 0, q * .3, 0); o.scale.y = .75; box(e, .1, .32, .04, .02, r, q * .09, .32, .5, 0, 0, q * .35); } klot(e, .07, r, 0, .52, .54); bak(e); }
    mallar[t] = g;
  }
  const g = mallar[t].clone(); g.userData = {sort: t, lock: g.children.find(b => b.userData.rorlig && !b.userData.extra), extra: g.children.find(b => b.userData.extra)}; if (g.userData.extra) g.userData.extra.visible = false; return g;
}

// Kontur som följer kärlets siluett. Kärlets egen form ritas först osynligt som schablon (stencil),
// sedan samma form utvidgad lika många bildpunkter åt alla håll: en fast kant och ett svagt sken utanför.
export function kontur() {
  const g = karl('rest'), farg = {value: new T.Color(1, 1, 1)}, steg = {value: new T.Vector2()}, lager = [], bitar = [];
  const mat = (px, a) => new T.ShaderMaterial({
    uniforms: {farg, steg, px: {value: px}, a: {value: a}}, transparent: true, depthWrite: false, depthTest: px > 0, colorWrite: px > 0, side: T.DoubleSide,
    stencilWrite: true, stencilRef: 1, stencilFunc: px > 0 ? T.NotEqualStencilFunc : T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp, stencilFail: T.KeepStencilOp, stencilZFail: T.KeepStencilOp,
    // Djupet flyttas en halvmeter mot kameran, så att marken inte äter upp kanten men armen fortfarande syns framför
    vertexShader: 'uniform vec2 steg; uniform float px; void main() { vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; vec4 q = projectionMatrix * (v + vec4(0., 0., .5, 0.)); gl_Position.z = q.z / q.w * gl_Position.w; vec2 n = (normalMatrix * normal).xy; gl_Position.xy += n / max(length(n), .001) * steg * px * gl_Position.w; }',
    fragmentShader: 'uniform vec3 farg; uniform float a; void main() { gl_FragColor = vec4(farg, a); }',
  });
  const mask = mat(0, 0), kant = mat(3.5, 1), sken = mat(8, .3); g.traverse(o => { if (o.isMesh) bitar.push(o); });
  for (const o of bitar) {
    if (o.material.map) { o.removeFromParent(); continue; }
    // Hörn som delas av flera ytor får samma riktning, annars spricker kanten där
    const geo = new T.BufferGeometry(), p = o.geometry.attributes.position, n = o.geometry.attributes.normal, sum = new Map(), nyckel = i => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`, v = new T.Vector3(), ut = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = nyckel(i); if (!sum.has(k)) sum.set(k, new T.Vector3()); sum.get(k).add(v.fromBufferAttribute(n, i)); }
    for (let i = 0; i < p.count; i++) sum.get(nyckel(i)).clone().normalize().toArray(ut, i * 3);
    geo.setAttribute('position', p); geo.setAttribute('normal', new T.BufferAttribute(ut, 3)); geo.setIndex(o.geometry.index);
    [mask, kant, sken].forEach((m, i) => { const l = new T.Mesh(geo, m); l.position.copy(o.position); l.quaternion.copy(o.quaternion); l.scale.copy(o.scale); l.renderOrder = 6 + i; l.frustumCulled = false; o.parent.add(l); lager.push(l); }); o.removeFromParent();
  }
  g.userData.farg = h => farg.value.setRGB((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255);
  g.userData.matt = (b, h) => steg.value.set(2 / b, 2 / h); return g;
}

// ---------- träd, häckar, hus ----------
const LOV = []; let tema; // lövens färger kommer från turen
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
function hus(p, x, z, ry, c, tak) {
  if (tema.tak) tak = tema.tak;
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
    box(g, 1.15, 1.2, .1, .03, M(0x35505c, {roughness: .2, metalness: .3, emissive: 0xffb050, emissiveIntensity: a > 0 ? tema.fonster : tema.natt ? .5 : .05}), a, 2.4, 3.2);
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
const HUS = [[0xb5402f, 0x51565e], [0xeac56b, 0x8d4336], [0x7fa3ad, 0x51565e], [0xf1ead9, 0x8d4336], [0xe0b25a, 0x51565e], [0x9db48a, 0x8d4336]];

const ljusring = new T.MeshBasicMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, map: bild(128, 128, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,205,120,.6)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); })});
// Stranden: sand, badhytter, parasoller och båtar i stället för hus på vänster sida
function strand(p, i, sak) {
  const vit = M(0xfbf6ea), f = [0xd8473a, 0x2f74c4, 0xe0a62c][i % 3]; const sand = add(p, new T.PlaneGeometry(9, RUTA + .1), M(0xecd9a6, {roughness: 1}), -10.6, .015, -RUTA / 2, -Math.PI / 2); sand.castShadow = false;
  for (let k = 0; k < 5; k++) sak('staket', -6.35, -1.6 - k * 3.2);
  if (i % 2 === 0) sak('hytt', -10, -10, {ry: Math.PI / 2, farg: f});
  else { sak('parasoll', -9.6, -5, {farg: f}); box(p, .9, .06, 2, .03, M(0x2f74c4), -10.6, .06, -4.4); sak('boll', -8.3, -8); }
  const b = G(p, -24 - i * 7, 0, -4 - i * 1.6, i); box(b, 1.4, .8, 4, .35, vit, 0, .3, 0); cyl(b, .06, .06, 5, M(0x8a5a3a), 0, 2.8, .2); const sg = new T.Shape(); sg.moveTo(0, 0); sg.lineTo(2, 0); sg.lineTo(0, 4); add(b, new T.ExtrudeGeometry(sg, {depth: .04, bevelEnabled: false}), i % 2 ? vit : M(f), .02, 1.1, .1, 0, Math.PI / 2, 0);
}

function rutmall(i, saker) {
  const sak = (typ, x, z, o = {}) => saker.push({typ, x, z, ...o}), lov = m => tema.lov[m];
  const g = G(null), kant = M(0xc9c1b4, {roughness: .9}), vit = M(0xf1ece0), stig = M(0xb5a894, {roughness: 1});
  const platt = (w, d, m, x, y, z) => { const o = add(g, new T.PlaneGeometry(w, d), m, x, y, z, -Math.PI / 2); o.castShadow = false; return o; };
  for (const q of [-1, 1]) {
    for (let z = 0; z < RUTA; z += 4) box(g, .24, .2, 3.96, .05, kant, q * 3.8, .05, -z - 2);
    for (let k = 0; k < 14 && !tema.sno && !tema.hav; k++) { const l = add(g, new T.CircleGeometry(R(.05, .11), 5), LOV[3 + k % 2], q * R(2.9, 6), .125, -R(0, RUTA), -Math.PI / 2 + R(-.2, .2), 0, R(0, 3)); l.castShadow = false; if (Math.abs(l.position.x) < 3.9) l.position.y = .02; }
    if (tema.hav && q < 0) { strand(g, i, sak); continue; }
    const h = HUS[(i * 2 + (q > 0 ? 0 : 3)) % 6]; hus(g, q * 14.5, -7.5, -q * Math.PI / 2, ...h);
    for (const z of [-11.15, -13, -14.85, -1.2, -3, -4.8]) sak('hack', q * 6.7, z, {farg: lov(2)}); platt(6.6, 1.9, stig, q * 8.6, .02, -7.5);
    sak('trad', q * R(9.4, 10.2), q > 0 ? -2.2 : -14.2, {k: R(.95, 1.3), ry: R(0, 6), farg: lov((i + (q > 0 ? 1 : 3)) % 5)}); trad(g, q * R(20, 24), -R(1, 6), R(1.4, 1.9), (i + 2) % 5, true); trad(g, q * R(19, 25), -R(9, 15), R(1.4, 2), (i + 4) % 5, true);
    if (tema.sno) { const v = LOV[2]; for (let k = 0; k < 4; k++) klot(g, .9, v, q * 4.35, .02, -R(0, 7) - k * 2).scale.set(.5, .4, 1.5); if (i % 2 === (q > 0 ? 0 : 1)) sak('snogubbe', q * 8.4, -10.6, {ry: -q * Math.PI / 2}); }
  }
  for (const z of [3, 8.3, 13.6]) platt(.17, 2.2, vit, 0, .013, -z);
  // brevlåda och lyktstolpe
  sak('brevlada', 5.75, -9.2, {farg: [0x2f74c4, 0x2c9c63, 0xd8473a][i % 3]});
  if (i % 2 === 0) { sak(tema.natt ? 'nattlykta' : 'lykta', -5.7, -1); if (tema.natt) { const k = add(g, new T.CircleGeometry(3, 28), ljusring, -4.2, .13, -1, -Math.PI / 2); k.castShadow = k.receiveShadow = false; k.userData.sken = true; } }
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
  let lott = 0; // ny ordning på kärlen varje tur
  const slott = [], N = FRAM + BAK, tomda = new Set(), VAR = 6, saker = byggSaker(s, liten, FRAM + BAK); let mall = [], platser = [];
  // Marken är några få stora plan som följer med bilen
  const fast = G(s), plan = (w, m, x, y, l = 384) => { const o = add(fast, new T.PlaneGeometry(w, l), m, x, y, -40, -Math.PI / 2); o.castShadow = false; return o; };
  const mGras = new T.MeshStandardMaterial({roughness: .97}), mVag = mGras.clone(), mGang = mGras.clone(), hav = plan(260, new T.MeshStandardMaterial({color: 0x2f9ec4, roughness: .12, metalness: .1}), -145, -.02); plan(300, mGras, 0, -.03); plan(7.5, mVag, 0, 0);
  for (const q of [-1, 1]) plan(2.3, mGang, q * 5.05, .1);
  const fond = G(s);
  for (let i = 0; i < N; i++) { slott.push({nr: null, g: G(s), hus: [], karl: [], forrad: {}}); }
  // Byter gata: bygger nya hus och träd i turens färger
  const satTema = t => {
    tema = t; lott = Math.random() * 100; LOV.splice(0, 9, ...t.lov.map(c => M(c, {roughness: 1}))); fro = 7; const slang = g => g.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); mall.forEach(slang); slang(fond); fond.clear(); platser = Array.from({length: VAR}, () => []); mall = platser.map((p, i) => rutmall(i, p)); saker.ny(platser, t.lov);
    for (const [m, f, sp, n, u, v] of [[mGras, t.gras, .16, 5000, 75, 96], [mVag, t.vag, .22, 6000, 2, 96], [mGang, t.gang, .14, 3000, 1, 168]]) { m.map?.dispose(); m.map = brus(f, sp, n); m.map.repeat.set(u, v); m.needsUpdate = true; } mVag.roughness = t.sno ? .45 : .97; hav.visible = !!t.hav;
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; if (t.hav && Math.sin(a) < -.1) continue; trad(fond, Math.sin(a) * R(74, 96), -Math.cos(a) * R(74, 96), R(2.6, 4), i % 5, true); add(fond, langt, LOV[i % 3], Math.sin(a) * 72, 1, -Math.cos(a) * 72).scale.set(5.5, 4.2, 3.5); } bak(fond); fond.traverse(o => { o.castShadow = false; });
    for (const l of slott) { l.g.remove(...l.hus); l.hus = mall.map(m => m.clone()); l.g.add(...l.hus); l.nr = null; } tomda.clear();
  };
  // Vilka sorter som finns på gatan. a gäller fram till omorganisationen, b efter den.
  let val = {a: SORTER, b: SORTER, maste: null}; const satSorter = v => { val = v; for (const l of slott) l.nr = null; tomda.clear(); };
  const sorterVid = nr => (nr - 1) / 3 % tema.karl.length + 1 >= tema.omorg ? val.b : val.a;
  // Vilka kärl som står vid ett stopp, i ordning. Listan börjar om efter sista stoppet, för den som har kört förbi några.
  const rad = nr => {
    const i = (nr - 1) / 3, n = tema.karl[i % tema.karl.length]; if (!n) return []; const f = k => { const x = Math.sin(nr * 91.7 + k * 47.3 + lott) * 1e4; return x - Math.floor(x); }, alla = sorterVid(nr), m = alla.indexOf(val.maste);
    const o = [0, 1, 2, 3]; if (tema.blanda) o.sort((a, b) => f(a) - f(b)); if (n < 4) { const bort = o.splice(n); if (bort.includes(m)) o[Math.floor(f(7) * n)] = m; } if (n > 4) o.splice(1 + Math.floor(f(9) * 4), 0, Math.floor(f(8) * 4)); return o.map(k => alla[k]);
  };
  // Var tredje ruta är ett stopp med tre till fem kärl. På de andra ligger påsar och ibland gäss.
  const placera = (l, nr) => {
    l.nr = nr; l.g.position.z = -nr * RUTA; const v = ((nr % VAR) + VAR) % VAR; l.hus.forEach((h, i) => { h.visible = i === v; }); saker.placera(slott.indexOf(l), nr, platser[v]);
    const o = arStopp(nr) ? rad(nr) : [], av = o.length > 4 ? 1.1 : 1.25, antal = {}; for (const k of l.karl) k.visible = false;
    // Kärlen lånas ur rutans förråd, så att bara de sorter som används behöver finnas
    l.karl = o.map((t, i) => {
      const f = l.forrad[t] ??= [], k = f[antal[t] = (antal[t] ?? -1) + 1] ??= karl(t), id = nr + ':' + i, j = Math.sin(nr * 12.9 + i * 78.2), u = k.userData; k.visible = true; Object.assign(u, {id, tomd: tomda.has(id), fall: 0, flyg: null, gas: 0, vagg: 0, sover: 0, invigd: t !== 'kanske' || tomda.has(id)}); if (u.extra) u.extra.visible = !u.invigd;
      l.g.add(k); k.position.set(4.72 + j * .08, .1, -11.97 - (i - (o.length - 1) / 2) * av); k.rotation.set(0, -Math.PI / 2 + j * .08, 0); u.lock.rotation.x = 0; u.hem = {p: k.position.clone(), r: k.rotation.y}; return k;
    });
  };
  const uppdatera = z => {
    const mitt = Math.floor(-z / RUTA), fran = mitt - BAK; fast.position.z = -mitt * RUTA; fond.position.z = z;
    for (let nr = fran; nr < fran + N; nr++) { const l = slott[((nr % N) + N) % N]; if (l.nr !== nr) placera(l, nr); }
    if (tomda.size > 400) tomda.clear();
  };
  return {saker, uppdatera, satTema, satSorter, sorterVid, rad, tomda, karl: () => slott.flatMap(l => l.karl).filter(k => k.visible), slott};
}
