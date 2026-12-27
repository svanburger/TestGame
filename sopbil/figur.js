// =====================================================================
//  FIGURER – laddar de skulpterade figurerna från fig/
//  Varje figur är en .json (beskrivning) och en .bin (packade former).
// =====================================================================
import * as T from 'three';

const K = .46, cache = {};
const PM = o => new T.MeshPhysicalMaterial({vertexColors: true, ...o});
const vav = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) { const v = 128 + ((i + j) % 8 < 4 ? 26 : -26) + Math.random() * 40 - 20; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i, j, 1, 1); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t;
})();
const MAT = {
  hud: PM({roughness: .52, sheen: .55, sheenRoughness: .45, sheenColor: new T.Color(0xffb89a)}),
  tyg: PM({roughness: .88, sheen: .5, sheenRoughness: .6, sheenColor: new T.Color(0xffffff), bumpMap: vav, bumpScale: .35}),
  vast: PM({roughness: .6, sheen: .7, sheenRoughness: .4, sheenColor: new T.Color(0xffc08a), emissive: 0xff5a00, emissiveIntensity: .1}),
  har: PM({roughness: .55, sheen: .6, sheenRoughness: .35, sheenColor: new T.Color(0xffe6c4)}),
  strahar: PM({roughness: .42, sheen: .35, sheenRoughness: .3, sheenColor: new T.Color(0xffe6c4), side: T.DoubleSide}),
  reflex: PM({roughness: .25, metalness: .35, emissive: 0xffffff, emissiveIntensity: .1}),
  skinn: PM({roughness: .42, clearcoat: .35}), handske: PM({roughness: .8}), tand: PM({roughness: .25, clearcoat: .6}),
};
const ovan = new Set(['har', 'harstra', 'brynstra', 'mustaschstra', 'skaggstra', 'flata-10', 'flata-11', 'flata-12', 'flata10', 'flata11', 'flata12', 'snodd-1', 'snodd1', 'toft-1', 'toft1', 'sjal', 'bryn', 'mustasch', 'skagg', 'keps', 'hud', 'tander']);

function oga(iris) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.scale(.5, .5);
  x.fillStyle = '#fbf8f3'; x.fillRect(0, 0, 1024, 512);
  const f = new T.Color(iris), h = k => '#' + f.clone().multiplyScalar(k).getHexString(); x.translate(256, 256);
  const g = x.createRadialGradient(0, 0, 20, 0, 0, 88); g.addColorStop(0, h(2.1)); g.addColorStop(.6, h(1.15)); g.addColorStop(.86, h(.6)); g.addColorStop(1, h(.22));
  const rund = (a, b, r, s) => { x.fillStyle = s; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  rund(0, 0, 88, g); rund(0, 0, 43, '#0b0808'); rund(-28, -36, 15, '#fff');
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  return new T.MeshPhysicalMaterial({map: t, roughness: .18, clearcoat: 1, clearcoatRoughness: .03});
}

const linjar = Float32Array.from({length: 256}, (_, i) => Math.pow(i / 255, 2.2) * 65535);
export async function laddaFigur(n) {
  const [m, b] = await Promise.all([fetch(`fig/${n}.json`).then(r => r.json()), fetch(`fig/${n}.bin`).then(r => { if (!r.ok) throw Error(n); return r.arrayBuffer(); })]);
  m.geo = m.delar.map(d => {
    const g = new T.BufferGeometry(), v = d.nv; let o = d.off;
    const p = new Int16Array(b, o, v * 4); o += v * 8;
    const no = new Int8Array(b, o, v * 4); o += v * 4;
    const fa = new Uint8Array(b, o, v * 4); o += v * 4;
    const f = new Uint16Array(v * 4), uv = new Float32Array(v * 2), s = d.r / 32767;
    for (let i = 0; i < v; i++) {
      for (let j = 0; j < 3; j++) f[i * 4 + j] = linjar[fa[i * 4 + j]];
      f[i * 4 + 3] = 65535;
      uv[i * 2] = Math.atan2(p[i * 4], p[i * 4 + 2]) * 4.4; uv[i * 2 + 1] = p[i * 4 + 1] * s * 6;
    }
    g.setAttribute('position', new T.BufferAttribute(p, 4, true)); g.setAttribute('normal', new T.BufferAttribute(no, 4, true));
    g.setAttribute('color', new T.BufferAttribute(f, 4, true)); g.setAttribute('uv', new T.BufferAttribute(uv, 2));
    g.setIndex(new T.BufferAttribute(new Uint16Array(b, o, d.nt * 3), 1)); return [g, d];
  });
  m.ogm = oga(m.iris); cache[n] = m;
}

export function figur(p, n, x = 0, y = 0, z = 0, ry = 0) {
  const m = cache[n], g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g);
  const grupp = (f, y0 = 0) => { const q = new T.Group(); q.position.y = y0; f.add(q); return q; };
  const kropp = grupp(g, (4.17 - .27) * K); kropp.scale.setScalar(K);
  const bal = grupp(kropp, .27), huvud = grupp(kropp, -.75), hh = grupp(huvud, .75);
  const add = (f, ge, ma, s = 1) => { const q = new T.Mesh(ge, ma); q.scale.setScalar(s); q.castShadow = q.receiveShadow = true; f.add(q); return q; };
  for (const [ge, d] of m.geo) add(ovan.has(d.namn) ? hh : bal, ge, MAT[d.mat], d.r);
  const [ex, ey, ez, er] = m.oga, ogon = [];
  for (const s of [-1, 1]) { const e = add(hh, new T.SphereGeometry(er, 28, 20), m.ogm); e.castShadow = false; e.position.set(s * ex, ey, ez); e.rotation.y = s * .05; ogon.push([e, s]); }
  if (m.glasogon) {
    const gm = new T.MeshPhysicalMaterial({color: m.glasogon, roughness: .25, clearcoat: 1});
    for (const s of [-1, 1]) {
      const b = add(hh, new T.TorusGeometry(.265, .03, 10, 32), gm); b.position.set(s * .31, .09, .8); b.rotation.y = s * .16; b.scale.y = .9;
      const A = new T.Vector3(s * .56, .12, .76), B = new T.Vector3(s * .8, .1, .05), k = add(hh, new T.CylinderGeometry(.022, .022, A.distanceTo(B), 8), gm); k.position.copy(A).add(B).multiplyScalar(.5); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize());
    }
    add(hh, new T.TorusGeometry(.07, .024, 8, 16, Math.PI), gm).position.set(0, .11, .86);
  }
  if (m.kepstext) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const w = c.getContext('2d');
    w.fillStyle = '#fff6df'; w.font = '700 150px Fredoka'; w.textAlign = 'center'; w.fillText(m.kepstext, 256, 180);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    const ge = new T.PlaneGeometry(.74, .37, 20, 10), a = ge.attributes.position;
    for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i) + .76, q = 1 - (X / .842) ** 2 - ((Y - .38) / .68) ** 2; a.setXYZ(i, X, Y, .83 * Math.sqrt(Math.max(q, 0)) - .058); }
    ge.computeVertexNormals(); add(hh, ge, new T.MeshStandardMaterial({map: t, transparent: true, roughness: .7})).castShadow = false;
  }
  if (m.mugg) {
    const [a, b, c] = m.mugg, mm = new T.MeshPhysicalMaterial({color: 0xf3ead6, roughness: .25, clearcoat: .8}), q = grupp(bal); q.position.set(a - .02, b + .1, c + .17);
    add(q, new T.LatheGeometry([[0, -.2], [.15, -.2], [.175, -.17], [.19, .19], [.175, .2], [.16, .18], [.15, -.12], [0, -.13]].map(v => new T.Vector2(...v)), 28), mm);
    add(q, new T.TorusGeometry(.1, .03, 10, 20), mm).position.x = .23;
    const kf = add(q, new T.CircleGeometry(.16, 24), new T.MeshStandardMaterial({color: 0x3a1f10, roughness: .15})); kf.rotation.x = -Math.PI / 2; kf.position.y = .13;
  }
  // Lite liv: andning, huvudrörelser och nickar när figuren pratar
  const fas = Math.random() * 9;
  const nu = [0, 0]; // userData.titta = [sidled, ner] styr blicken, annars tittar figuren runt själv
  g.userData.liv = (t, pratar) => {
    const w = g.userData.titta || [0, 0]; for (const i of [0, 1]) nu[i] += (w[i] - nu[i]) * .14; t += fas; bal.scale.y = 1 + Math.sin(t * 1.7) * .006;
    huvud.rotation.set(nu[1] + Math.sin(t * .7) * .025 + (pratar ? Math.sin(t * 11) * .045 : 0), nu[0] + Math.sin(t * .43) * (g.userData.titta ? .03 : .16), Math.sin(t * .31) * .03);
    const bx = Math.sin(t * .43 + .6) * (g.userData.titta ? .04 : .2) + nu[0] * .35; for (const [e, s] of ogon) e.rotation.y = bx + s * .05;
  };
  return g;
}
