// =====================================================================
//  FIGURER – modellerade kroppar med ritade ansikten
//  fig/<namn>.json + .bin kommer från verktyg/bygg.py (se verktyg/LÄSMIG.md). Hela figuren är
//  ETT nät med en enda ritning: leder (huvud, haka, armar, händer) böjer det,
//  och materialet målar ögon, bryn, mun, kinder och reflexband rakt på ytan.
//  Därför följer teckningen alltid formen och får samma ljus som resten.
// =====================================================================
import * as T from 'three';
import {ritaAnsikte, MUN} from './ansikte.js';
import {rostniva} from './ljud.js';

// Finns inte en figur i det nya formatet än lånar den utseende av någon av dessa
const RESERV = {alva: 'viveka', tuva: 'viveka', noor: 'viveka', gerd: 'viveka', lila: 'viveka', gunbritt: 'viveka', jury2: 'viveka', bo: 'borje', fax: 'borje', yngve: 'borje', jury1: 'borje', gron: 'idris', brun: 'idris', rosa: 'idris', elton: 'idris'};
const cache = {}, hamtas = {}, hex = v => new T.Color(v);

// ---------- hämta och packa upp ----------
export function laddaFigur(n) {
  return hamtas[n] ||= hamta(n).catch(async e => { const r = RESERV[n]; if (!r) throw e; await laddaFigur(r); cache[n] = cache[r]; }).catch(e => { delete hamtas[n]; throw e; });
}
async function hamta(n) {
  const svar = async u => { const r = await fetch(u); if (!r.ok) throw Error(n); return r; };
  const m = await svar(`fig/${n}.json`).then(r => r.json()); if (m.format !== 2) throw Error(n + ' har gammalt format'); const b = await svar(`fig/${n}.bin`).then(r => r.arrayBuffer());
  let nv = 0, nt = 0; for (const d of m.delar) { nv += d.nv; nt += d.nt; }
  const pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), fa = new Uint16Array(nv * 4), ex = new Uint8Array(nv * 4), si = new Uint8Array(nv * 4), sw = new Uint8Array(nv * 4), ix = new Uint16Array(nt * 3), c1 = new T.Color(), c2 = new T.Color();
  const harf = m.delar.find(d => d.namn === 'har')?.farg; let o = 0, v0 = 0, t0 = 0;
  for (const d of m.delar) {
    const v = d.nv, P = new Int16Array(b, o, v * 3); o += v * 6; const N = new Int8Array(b, o, v * 3); o += v * 3; const [ao, ton, ben, vikt] = [0, 1, 2, 3].map(i => new Uint8Array(b, o + i * v, v)); o += v * 4 + (v & 1);
    // allt hår är matt, även lösa lockar och flätor i hårets färg
    const matt = d.klass === 5 || d.klass === 2 || (d.klass === 0 && ben[0] === 2 && d.farg === harf);
    c1.set(d.farg); c2.set(d.farg2); const hud = d.klass === 1 || d.klass === 7;
    for (let i = 0; i < v; i++) {
      const j = v0 + i, a = ao[i] / 255, q = ton[i] / 255;
      for (let k = 0; k < 3; k++) { pos[j * 3 + k] = P[i + k * v] / 32767 * 2.6; nor[j * 4 + k] = N[i + k * v]; }
      // skuggan i vecken är varm på hud och neutral på tyg
      fa[j * 4] = (c1.r + (c2.r - c1.r) * q) * Math.pow(a, hud ? .7 : 1.05) * 65535; fa[j * 4 + 1] = (c1.g + (c2.g - c1.g) * q) * Math.pow(a, hud ? 1.15 : 1.05) * 65535; fa[j * 4 + 2] = (c1.b + (c2.b - c1.b) * q) * Math.pow(a, hud ? 1.2 : .95) * 65535; fa[j * 4 + 3] = 65535;
      ex[j * 4] = d.klass; ex[j * 4 + 1] = (matt ? Math.max(.92, d.blank) : d.blank) * 100; si[j * 4] = ben[i] & 15; si[j * 4 + 1] = ben[i] >> 4; sw[j * 4 + 1] = vikt[i]; sw[j * 4] = 255 - vikt[i];
    }
    const I = new Uint16Array(b, o, d.nt * 3); o += d.nt * 6;
    for (let i = 0; i < d.nt; i++) for (let k = 0; k < 3; k++) ix[(t0 + i) * 3 + k] = I[i + k * d.nt] + v0;
    v0 += v; t0 += d.nt;
  }
  const g = m.geo = new T.BufferGeometry(), att = (namn, a, s, norm) => g.setAttribute(namn, new T.BufferAttribute(a, s, norm));
  att('position', pos, 3); att('normal', nor, 4, true); att('color', fa, 4, true); att('extra', ex, 4); att('skinIndex', si, 4); att('skinWeight', sw, 4, true); g.setIndex(new T.BufferAttribute(ix, 1));
  g.boundingSphere = new T.Sphere(new T.Vector3(0, 1.15, 0), 1.5); g.boundingBox = new T.Box3().setFromBufferAttribute(g.attributes.position);
  m.bild = ritaAnsikte(m); cache[n] = m;
}

// ---------- materialet: vanlig MeshStandardMaterial som även kan måla ----------
const MALA = /* glsl */`
  int kl = int(vExtra.x + .5); vec3 rp = vRest; float blankt = vExtra.y * .01, glans = 0., krull = 0.;
  if (kl == 1) {
    vec3 h = rp - uHuv; vec2 f = vec2(atan(h.x, h.z + .03) * .42, h.y); float sida = f.x < 0. ? -1. : 1.; vec2 a = vec2(abs(f.x), f.y);
    vec3 c = diffuseColor.rgb; float px = max(length(fwidth(h)) * .75, .0004);
    if (uFade.w > .5) { // tonade sidor: håret går över i hud neråt, med skarp linje vid tinningen
      float kant = uFade.z + .06 * smoothstep(.0, .22, h.y) - .10 * smoothstep(.02, -.12, h.y);
      float m = smoothstep(uFade.x - .05 * smoothstep(.0, -.3, h.z), uFade.y, h.y) * smoothstep(px, -px, h.z - kant); c = mix(c, uHar, m * .96); krull = m * .85; blankt = mix(blankt, .95, m); }
    if (h.z > -.05) {
      // kinder och näsa
      c = mix(c, uKindf, uKind.w * exp(-pow(length((a - uKind.xy) / uKind.z), 2.) * 1.4));
      if (uAlder > .01) { // åldern: skrattlinjer från näsan, rynkor i pannan och vid ögonen. Tunna och mjuka
        vec2 k = vec2((a.y - uMun.y - .135) / .15, 0.); float xl = uMun.z * .235 + .055 + .045 * (1. - (k.x + 1.) * (k.x + 1.)) - .02 * k.x, l1 = abs(a.x - xl) / .0065; float r = exp(-l1 * l1) * smoothstep(-1.05, -.75, k.x) * smoothstep(.12, -.25, k.x);
        for (int i = 0; i < 2; i++) { float yp = uBryn.y + .085 + .036 * float(i) - .5 * a.x * a.x, lp = (a.y - yp) / .0045; r += .55 * exp(-lp * lp) * smoothstep(.17 - .03 * float(i), .08, a.x);
          vec2 o = a - uOga.xy - vec2(uOga.z + .020, .012 - .034 * float(i)); float lo = (o.y - o.x * (.35 - .8 * float(i))) / .0038; r += .7 * exp(-lo * lo) * smoothstep(.0, .010, o.x) * smoothstep(.050, .025, o.x); }
        c *= 1. - uAlder * .42 * vec3(.7, 1., 1.05) * min(r, 1.); }
      // ögat: allt räknas ut i bildpunkter, så kanten är alltid knivskarp
      vec2 q = a - uOga.xy; q = mat2(cos(uOga2.x), -sin(uOga2.x), sin(uOga2.x), cos(uOga2.x)) * q; vec2 r = uOga.zw; vec2 e = q / r; float rm = min(r.x, r.y);
      float s = (pow(pow(abs(e.x), 2.2) + pow(abs(e.y), 2.2), 1. / 2.2) - 1.) * rm;
      float stangd = mix(uOga2.y, 1., uLiv.x), lock = mix(1.12 - uOga3.w * e.x * e.x, -.95 + .40 * e.x * e.x, stangd) + uOga2.w * e.x * (1. - stangd), under = mix(-1.3, -.42, uLiv2.z) - .34 * e.x * e.x;
      float dl = (e.y - lock) * r.y * .92, du = (under - e.y) * r.y * .92;
      float veck = abs(s - .020); c *= 1. - .34 * smoothstep(.0065 + px, .001, veck) * smoothstep(-.05, .45, e.y) * smoothstep(1.35, .7, abs(e.x));   // vecket ovanför
      if (uOga3.x > .01) { float pase = abs(length(vec2(q.x, (q.y + r.y * .35) * 1.15)) - r.x * 1.12); c *= 1. - .30 * uOga3.x * smoothstep(.010, .0, pase) * smoothstep(-.45, -.95, e.y); }
      float i0 = smoothstep(px, -px, s);
      c = mix(c, uLockf * (.80 + .28 * smoothstep(-.6, 1., e.y)), i0 * mix(1., .55, uLiv.x));                                                                         // ögonlocket
      float vit = smoothstep(px, -px, max(max(s, dl), du)); vec3 o = vec3(.96, .93, .88) * (1. - .30 * smoothstep(-.045, .0, dl)); // ögonvitan, i skugga under locket
      vec2 bl = vec2(q.x * sida, q.y) - uLiv.yz - vec2(-.0025 * sida, -.004); float d = length(bl), ir = uOga2.z;
      vec3 iris = mix(uIris * .55, uIris * 1.75 + .05, smoothstep(.6, -1., bl.y / ir)); iris = mix(iris, uIris * .16, smoothstep(ir * .72, ir * .98, d));
      iris *= 1. - .35 * smoothstep(-.03, .0, dl);
      iris = mix(iris, vec3(.012, .009, .010), smoothstep(ir * .58 + px, ir * .58 - px, d));
      iris += smoothstep(ir * .25 + px, ir * .25 - px, length(bl - ir * vec2(-.34, .42))) * vec3(1.) + smoothstep(ir * .11 + px, ir * .11 - px, length(bl - ir * vec2(.40, -.38))) * vec3(.55);
      o = mix(o, min(iris, vec3(1.)), smoothstep(ir + px, ir - px, d)); c = mix(c, o, vit); glans = vit;
      // fransranden: tjock upptill, smalnar mot hörnen
      float tj = uOga3.y * r.x * (.35 + .65 * smoothstep(-1.1, .3, e.x)) * smoothstep(1.22, .80, abs(e.x)); tj *= max(smoothstep(-.75, .35, e.y), 1.5 * smoothstep(.5, .9, stangd)); float ovre = abs(max(s, dl)) - tj * .5;
      if (uOga3.z > .5) for (int i = 0; i < 2; i++) { // ögonfransar i yttre hörnet
        vec2 A = r * vec2(.76 + .15 * float(i), mix(.71 - .24 * float(i), -.52, stangd)), B = vec2(.040, mix(.030, -.010, stangd) - .016 * float(i)) * (1. - .2 * float(i)); float tt = clamp(dot(q - A, B) / dot(B, B), 0., 1.); ovre = min(ovre, length(q - A - B * tt) - .0065 * (1. - tt)); }
      c = mix(c, uLinje, smoothstep(px, -px, ovre) * .96);
      c = mix(c, uLinje, smoothstep(px, -px, abs(max(s, du)) - .0012) * smoothstep(-.1, -.7, e.y) * .5 * (1. - uLiv.x));
      // brynet: en ritad mask som lyfts och vinklas av humöret
      vec2 b = a - uBryn.xy - vec2(0., uLiv2.x); float bv = uBrynv + uLiv2.y; b = mat2(cos(bv), -sin(bv), sin(bv), cos(bv)) * b; vec2 bu = b / uBryn.zw + .5;
      float bi = step(0., bu.x) * step(bu.x, 1.) * step(0., bu.y) * step(bu.y, 1.); c = mix(c, uBrynf, bi * texture2D(uBild, vec2(bu.x * .25, bu.y * .3125)).a);
      // munnen: en av åtta teckningar
      vec2 mu = (f - uMun.xy) / uMun.zw + .5; float mi = step(.01, mu.x) * step(mu.x, .99) * step(.01, mu.y) * step(mu.y, .99) * step(.05, h.z); float ko = mod(uLiv.w, 4.), ra = floor(uLiv.w / 4.);
      vec4 mt = texture2D(uBild, vec2((ko + clamp(mu.x, .01, .99)) * .25, 1. - (ra + 1. - clamp(mu.y, .01, .99)) * .34375)); c = mix(c, mt.rgb / max(mt.a, .01), mt.a * mi); glans = max(glans, mt.a * mi * .5);
    }
    diffuseColor.rgb = c; blankt = mix(blankt, .88, glans);
  } else if (kl == 2) krull = 1.;
  else if (kl == 3) { // västens reflexband, kantband och tryck på ryggen
    float px = max(length(fwidth(rp)) * .7, .0004); vec2 b = vec2(abs(rp.x), rp.y);
    float d = min(min(abs(b.y - uVast.x), abs(b.y - uVast.y)) - .031, max(abs(b.x - uVast.z - (b.y - 1.) * .10) - .029, uVast.y - b.y)); float m = smoothstep(px, -px, d);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .74, .10) * diffuseColor.r * 1.05, smoothstep(px, -px, d - .011)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .83, .86) * (.6 + .4 * diffuseColor.r), m); blankt = mix(blankt, .30, m);
    if (rp.z < 0.) { vec2 u = vec2(-rp.x, rp.y - uVast.w) / vec2(.31, .097) + .5; if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) { float t = texture2D(uBild, vec2(.25 + u.x * .5, u.y * .3125)).a; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.88, .88, .85), t); } }
  } else if (kl == 5) { // hårets fåror, samma formel som fara() i verktyg/form.py
    vec3 h = rp - uHuv + vec3(0., 0., .02), Z = normalize(vec3(0., 0., 1.) - uHarax * uHarax.z), X = cross(uHarax, Z); float v = atan(dot(h, X), -dot(h, Z)), y = dot(h, uHarax), b = .55 * sin(v * 2.3 + 1.), rad = length(vec2(dot(h, X), dot(h, Z)));
    float w = abs(sin(v * 4. + 1.1 + b + y * .8)), w2 = abs(sin(v * 12. + 3.3 + b * 2.4 + y * 2.4 + .7 * sin(y * 9.))), hel = smoothstep(3.1, 2.7, abs(v)) * smoothstep(.14, .30, rad);
    diffuseColor.rgb *= mix(vec3(1.), uHar2, hel * (.40 * smoothstep(.12, .0, w) + .20 * smoothstep(.32, .0, w2)));
  } else if (kl == 10) { // kavajens fickor
    vec2 b = vec2(abs(rp.x), rp.y) - vec2(.175, .735); float px = max(length(fwidth(rp)) * .7, .0004), d = max(abs(b.x) - .062, abs(b.y + .10 * b.x) - .022); if (rp.z > 0.) diffuseColor.rgb *= 1. - .50 * smoothstep(.0035 + px, .0015, abs(d)) - .25 * smoothstep(.016, .0, -b.y - .10 * b.x - .022) * step(.022, -b.y - .10 * b.x) * step(abs(b.x), .062);
  } else if (kl == 9) { // gympaskor: snören och rand
    vec2 b = vec2(abs(abs(rp.x) - .152), rp.z); float px = max(length(fwidth(rp)) * .7, .0004);
    if (rp.y > .10) { float z = mod(b.y - .108, .030) - .015; float m = smoothstep(px, -px, abs(z) - .0062) * smoothstep(px, -px, b.x - .046) * step(.108, b.y) * step(b.y, .198); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .20, .03), m); }
    float r = abs(rp.y - .078) - .007; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .20, .03), smoothstep(px, -px, r));
  } else if (kl == 4) { // kepsens tryck
    vec3 h = rp - uHuv; if (h.z > .1) { vec2 u = vec2(atan(h.x, h.z) * .44, h.y - .315) / vec2(.40, .125) + .5; if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .88, .72), texture2D(uBild, vec2(.25 + u.x * .5, u.y * .3125)).a); }
  }
  if (uBrons > .5) diffuseColor.rgb = vec3(.32, .145, .045) * (.45 + 1.1 * dot(diffuseColor.rgb, vec3(.33)) );
`;
const nyttMaterial = u => {
  const m = new T.MeshStandardMaterial({vertexColors: true, roughness: .6});
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 extra; varying vec4 vExtra; varying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvExtra = extra; vRest = position;')
      // Skuggan mäts 1,2 m närmare solen: hus och bilar skuggar figuren, men inte den egna kroppen (det gav prickar). Den egna skuggan är bakad.
      .replace('#include <shadowmap_vertex>', `#include <shadowmap_vertex>
      #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
        vDirectionalShadowCoord[ 0 ].z -= .0135;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vExtra; varying vec3 vRest; uniform sampler2D uBild; uniform vec3 uHuv, uIris, uLockf, uLinje, uKindf, uBrynf, uHar, uHar2, uHarax; uniform vec4 uOga, uOga2, uOga3, uKind, uBryn, uMun, uFade, uVast, uLiv, uLiv2; uniform float uBrynv, uBrons, uAlder;`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + MALA)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = blankt;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = uBrons > .5 ? .8 : kl == 6 ? .85 : 0.; if (uBrons > .5) roughnessFactor = .4;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if (krull > .01) { // små mjuka lockar i kort hår, tonas ut på håll så att inget flimrar
        vec3 w = rp * 105. + 1.6 * sin(rp.yzx * 37. + 1.) + 1.1 * sin(rp.zxy * 61.); vec3 sn = sin(w), cs = cos(w); vec3 gr = vec3(cs.x * sn.y * sn.z, sn.x * cs.y * sn.z, sn.x * sn.y * cs.z); float st = krull * smoothstep(1.6, .5, length(fwidth(w)));
        normal = normalize(normal - (viewMatrix * vec4(gr, 0.)).xyz * .55 * st); diffuseColor.rgb *= 1. + .55 * st * sn.x * sn.y * sn.z; }`)
      .replace('#include <opaque_fragment>', `float kantljus = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); outgoingLight += diffuseColor.rgb * kantljus * (kl == 1 || kl == 7 ? vec3(.55, .30, .22) : vec3(.30)) * (1. - uBrons);
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'figur-ritad'; return m;
};
const V4 = (...a) => ({value: new T.Vector4(...a)});
function fasta(m) { // det som är lika för alla exemplar av samma person
  const {ogon: o, bryn: b, mun: u, kind: k, fade: f} = m, w = u.b * 1.25;
  return {uBild: {value: m.bild}, uHuv: {value: new T.Vector3(...m.huvud)}, uIris: {value: hex(o.iris)}, uLockf: {value: hex(o.lockf)}, uLinje: {value: hex(o.linjef ?? 0x2a1613)}, uKindf: {value: hex(k.farg)}, uBrynf: {value: hex(b.farg)}, uHar: {value: hex(m.delar.find(d => d.namn === 'har')?.farg ?? 0)},
    uHarax: {value: new T.Vector3(...m.harax).normalize()}, uHar2: {value: hex(m.delar.find(d => d.namn === 'har')?.farg2 ?? 0).multiplyScalar(.85)}, uOga: V4(o.x, o.y, o.rx, o.ry), uOga2: V4(o.lut, o.lock, o.ir, o.vinkel), uOga3: V4(o.pase, o.linje, o.frans || 0, o.bage ?? .14), uKind: V4(k.x, k.y, k.r, k.styrka), uBryn: V4(b.x, b.y, b.b, b.h), uBrynv: {value: b.vinkel || 0}, uAlder: {value: m.alder || 0}, uMun: V4(0, u.y, w, w * 176 / 256), uFade: f ? V4(...f, 1) : V4(0, 0, 0, 0), uVast: V4(...(m.vast || [.70, .86, .185, 1.0]))};
}

// Vilka munnar som avlöser varandra när någon pratar
const PRAT = [MUN.e, MUN.a, MUN.m, MUN.i, MUN.o, MUN.e, MUN.a, MUN.i, MUN.m, MUN.a, MUN.u, MUN.e, MUN.i, MUN.a, MUN.o, MUN.m];
const OPPEN = [.1, 0, .45, 1, .75, .35, .4, .8];   // hur mycket hakan sjunker för varje mun

export function figur(p, n, x = 0, y = 0, z = 0, ry = 0) {
  const m = cache[n], g = new T.Group();
  const liv = V4(0, 0, 0, MUN.vila), liv2 = V4(0, 0, m.ogon.glad, 0), brons = {value: 0}, mat = nyttMaterial({...(m.fasta ||= fasta(m)), uLiv: liv, uLiv2: liv2, uBrons: brons});
  const me = new T.SkinnedMesh(m.geo, mat); me.castShadow = me.receiveShadow = true; g.add(me);
  const L = m.leder, far = [-1, 0, 1, 2, 2, 1, 5, 1, 7, 6, 8], fi = m.fing || {}, ben = L.map(() => new T.Bone()), [bk, bh] = m.barn || [1, 1];
  for (const k in fi) { far[fi[k].led] = k === 'v' ? 9 : 10; far[fi[k].led + 1] = fi[k].led; }   // fingrarnas leder sitter på handen
  ben.forEach((b, i) => { const f = far[i]; b.position.set(...L[i]); if (f >= 0) { b.position.sub(new T.Vector3(...L[f])); ben[f].add(b); } else g.add(b); }); if (m.barn) ben[2].position.y -= .055;   // barn har kort hals
  g.updateMatrixWorld(true); me.bind(new T.Skeleton(ben), new T.Matrix4()); me.boundingSphere = m.geo.boundingSphere; me.boundingBox = m.geo.boundingBox; if (bk !== 1) { ben[0].scale.setScalar(bk); me.boundingBox = m.geo.boundingBox.clone(); me.boundingBox.min.multiplyScalar(bk); me.boundingBox.max.multiplyScalar(bk).setY(bk * (1.215 + (m.geo.boundingBox.max.y - 1.27) * bh)); }
  g.position.set(x, y, z); g.rotation.y = ry; p.add(g);

  // ---------- liv: andas, blinkar, tittar, pratar med mun, haka, bryn och händer ----------
  // Armar med viloläge är modellerade mitt emellan vila och gest. A * D * B räknar om en vridning D i gestens läge till ledens egen
  const Q = () => new T.Quaternion(), rak = Q(), halv = q => Q().slerp(q, .5), arm = k => { const v = m.vila?.[k]; if (!v) return null; const q = v.map(a => new T.Quaternion(...a)), M = [halv(q[0])]; M[1] = M[0].clone().multiply(halv(q[1])); M[2] = M[1].clone().multiply(halv(q[2]));
    return {q, fing: fi[k] && fi[k].q.map((a, i) => ({b: ben[fi[k].led + i], q: new T.Quaternion(...a)})), A: [Q(), M[0], M[1]], B: M.map(x => x.clone().invert()), upp: 0}; }, armV = arm('v'), armH = arm('h'), tmp = Q();
  const satt = (a, i, b) => { tmp.setFromEuler(b.rotation).slerp(a.q[i], 1 - a.e); b.quaternion.copy(a.A[i]).multiply(tmp).multiply(a.B[i]); };
  const [, bal, huvud, haka, must, vo, vu, ho, hu, vh, hh] = ben, hy = haka.position.y, my = must.position.y, G = m.gest || {}, fas = Math.random() * 9;
  let bx = 0, by = 0, prat = 0, jubel = 0, forst = 0, gap = 0, forr = null, blink = 1.2 + fas * .3, bl = 0, ord = -1, tal = 0;
  // armen hänger, lyfts till gesten när figuren pratar (sjunker lite ibland) eller jublar, och rör sig annars bara lite då och då
  const lyft = (a, t, dt, pratar, glad, f, o, u, h) => {
    const mal = glad ? 1 : pratar ? .80 + .20 * Math.sin(t * 1.1 + f) : .10 * Math.max(0, Math.sin(t * .31 + f) - .8) * 5; a.upp += (mal - a.upp) * Math.min(1, dt * (mal > a.upp ? 5.5 : 3.2)); a.e = a.upp * a.upp * (3 - 2 * a.upp);
    satt(a, 0, o); satt(a, 1, u); satt(a, 2, h);
    if (a.fing) for (const x of a.fing) x.b.quaternion.copy(x.q).slerp(rak, a.e);   // handen är lugn i vila och öppnar sig i gesten
  };
  g.userData.liv = (t0, pratar) => {
    const w = g.userData.titta, dt = forr === null ? .016 : Math.min(.1, Math.abs(t0 - forr)), t = t0 + fas; forr = t0; const glad = g.userData.glad ? 1 : 0; if (glad && !forst) { jubel = 1; if (armV) armV.upp = 1; if (armH) armH.upp = 1; } forst = 1;   // glad redan från början: gesten är uppe direkt (affischer)
    bx += ((w ? w[0] : 0) - bx) * .14; by += ((w ? w[1] : 0) - by) * .14; prat += ((pratar ? 1 : 0) - prat) * Math.min(1, dt * 6); jubel += (glad - jubel) * Math.min(1, dt * 7);
    // blinkar med ojämna mellanrum, ibland två gånger
    if ((blink -= dt) < 0) { bl = .16; blink = Math.sin(t * 7.3) > .72 ? .3 : 2 + (Math.sin(t * 3.7) + 1) * 1.9; }
    bl = Math.max(0, bl - dt); liv.value.x = Math.min(1, bl / .065, Math.max(0, .195 - bl) / .035);   // snabbt ner, ett ögonblick stängt, lite långsammare upp
    
    const sv = w ? .15 : 1, gx = Math.sin(t * .43 + .6), hopp = gx - Math.sin(t * .43); liv.value.y = Math.max(-.026, Math.min(.026, bx * .034 + hopp * .03 * sv)); liv.value.z = Math.max(-.022, Math.min(.018, -by * .05 + Math.sin(t * .61) * .004));
    // munnen byter teckning ungefär tio gånger i sekunden, med små pauser mellan orden
    // Hörs en röst följer munnen dess styrka och klang, annars (bara text) går den på tid
    if (pratar) { const i = Math.floor(t * 11.5); if (i !== ord) { ord = i; const [niva, ljus] = rostniva();
      if (niva >= 0) { const v = (i * 7 + (i >> 2)) & 1; tal = niva < .10 ? MUN.m : niva < .34 ? (ljus > .16 ? MUN.i : v ? MUN.e : MUN.u) : niva < .62 ? (ljus > .16 ? MUN.i : v ? MUN.e : MUN.o) : v || tal !== MUN.a ? MUN.a : MUN.e; }
      else tal = Math.sin(i * .83) + Math.sin(i * .37 + 1) > 1.25 ? MUN.m : PRAT[(i * 7 + (i >> 3) * 3) & 15]; } } else tal = MUN.vila;
    liv.value.w = tal; gap += ((pratar ? OPPEN[tal] : 0) - gap) * Math.min(1, dt * 24); haka.position.y = hy - gap * .022; must.position.y = my + gap * .006; must.rotation.z = Math.sin(t * 9) * .03 * prat;
    liv2.value.x = Math.sin(t * .53) * .004 + prat * (.012 + .012 * Math.sin(t * 2.3)); liv2.value.y = -prat * .05 * Math.sin(t * 1.7);
    // kroppen
    const a = Math.sin(t * 1.7); bal.scale.set(1 + a * .006, 1 + a * .005, 1 + a * .009); bal.rotation.z = Math.sin(t * .37) * .012; bal.rotation.y = bx * .10;
    huvud.rotation.set(by * .9 + Math.sin(t * .7) * .02 + prat * (Math.sin(t * 5.1) * .035 + Math.sin(t * 8.3) * .02), bx * .9 + Math.sin(t * .43) * (w ? .03 : .15), Math.sin(t * .31) * .025 + prat * Math.sin(t * 2.1) * .04);
    huvud.scale.set(bh, bh * (1 + gap * .012 - liv.value.x * .004), bh);
    const s1 = Math.sin(t * 2.4), s2 = Math.sin(t * 3.7 + 1), v = G.v || 0, h = G.h || 0, vila = Math.sin(t * .9) * .015;
    const pj = Math.max(prat, jubel); // gesten rör sig både i prat och jubel
    vo.rotation.set(vila - v * pj * (.22 + .10 * s1), 0, v * pj * .12); vu.rotation.set(-v * pj * (.30 + .22 * s2), v * pj * .15 * s1, 0); vh.rotation.set(v * pj * .18 * s2, 0, -v * pj * .25 * s1);
    ho.rotation.set(-vila - h * pj * (.22 + .10 * s2), 0, -h * pj * .12); hu.rotation.set(-h * pj * (.55 + .22 * s1), -h * pj * .15 * s2, 0); hh.rotation.set(h * pj * .18 * s1, 0, h * pj * .25 * s2);
    if (armV) lyft(armV, t, dt, pratar, glad, 0, vo, vu, vh); if (armH) lyft(armH, t, dt, pratar, glad, 2.6, ho, hu, hh);
  };
  g.userData.u = {liv: liv.value, liv2: liv2.value};   // för bildark och prov
  g.userData.glad = 0;   // 1 = lyfter gesten utan att prata, för jubel
  g.userData.brons = () => { brons.value = 1; };   // stadens staty
  return g;
}
