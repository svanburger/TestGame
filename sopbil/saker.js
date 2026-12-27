// =====================================================================
//  SAKER – allt längs gatan som man kan köra på eller peta på:
//  brevlådor, lyktstolpar, häckar, träd, snögubbar, staket, parasoller
//
//  Alla saker av samma sort ritas i ett svep (InstancedMesh). Varje sak
//  har en egen plats i listan, och bara de som rör sig räknas om.
//  Det kostar inga kudos att riva något, men det räknas på slutkortet.
// =====================================================================
import * as T from 'three';
import {M, stal, G, box, cyl, klot, add, bak} from './delar.js';
import * as L from './ljud.js';

const VIT = M(0xffffff, {roughness: 1}), TRA = M(0x6d4c35), LJUS = M(0xfbf6ea);
const klam = (v, a, b) => Math.min(b, Math.max(a, v)), slump = (a, b) => a + Math.random() * (b - a);

// En rad per sort. "fast" har alltid samma färg, "farg" får den färg platsen anger.
// r = hur bred den är, h = var mitten är, trog = hur mycket fart bilen har kvar efteråt
const sorter = lov => ({
  trad: {r: .45, h: 3, trog: .6, hur: 'falla', flis: 26, sker: 'lov', ord: ['Trädet ville ändå ligga', 'Höststädning', 'Mer utsikt nu'],
    fast: g => cyl(g, .16, .28, 2.4, TRA, 0, 1.2, 0),
    farg: g => { for (const [a, b, c, q] of [[0, 3.6, 0, 1.35], [.9, 3, .3, .95], [-.85, 3.1, .2, 1], [.2, 4.5, .1, .95], [.1, 2.9, -.9, .95], [-.3, 3, .95, .85]]) add(g, lov, VIT, a, b, c, a * 3, b).scale.setScalar(q); }},
  hack: {r: .6, h: .7, trog: .93, hur: 'poff', flis: 16, sker: 'lov', ord: ['Häcken är klippt', 'Nu syns grannen', 'Genväg'],
    farg: g => { box(g, .95, 1.15, 1.82, .3, VIT, 0, .58, 0); [[-.25, .95, -.6], [.28, 1.05, -.2], [-.1, 1.1, .25], [.25, .9, .65]].forEach(([a, b, c], i) => add(g, lov, M(i % 2 ? 0xffffff : 0xd8e8c8, {roughness: 1}), a, b, c, a * 9, b * 5).scale.setScalar(.33)); }},
  brevlada: {r: .3, h: 1, trog: .97, hur: 'flyg', flis: 12, sker: 'brev', ord: ['Posten är utdelad', 'Brevlådan är tömd', 'Snabbpost'],
    fast: g => cyl(g, .05, .05, 1.1, stal, 0, .55, 0), farg: g => box(g, .3, .34, .5, .08, M(0xffffff, {roughness: .4}), 0, 1.2, 0)},
  lykta: {r: .2, h: 2.8, trog: .85, hur: 'falla', flis: 8, sker: 'glas', ord: ['Den lyste ändå på dagen', 'Lyktan är anmäld'],
    fast: g => { cyl(g, .07, .1, 5.6, stal, 0, 2.8, 0); box(g, 1.1, .13, .3, .06, stal, .5, 5.6, 0); }},
  nattlykta: {r: .2, h: 2.8, trog: .85, hur: 'falla', flis: 8, sker: 'glas', ord: ['Nu syns stjärnorna', 'Lyktan är anmäld'],
    fast: g => { cyl(g, .07, .1, 5.6, stal, 0, 2.8, 0); box(g, 1.1, .13, .3, .06, stal, .5, 5.6, 0); box(g, .7, .06, .24, .02, M(0xffe9b0, {emissive: 0xffd98a, emissiveIntensity: 4}), .7, 5.52, 0); }},
  snogubbe: {r: .6, h: 1.1, trog: .95, hur: 'poff', flis: 34, sker: 'sno', ord: ['Nu är han bara snö', 'Han var ändå tillfällig'],
    fast: g => { const v = M(0xfafcfe, {roughness: 1}), k = M(0x2a2a30); klot(g, .62, v, 0, .5, 0); klot(g, .44, v, 0, 1.3, 0); klot(g, .32, v, 0, 1.88, 0); add(g, new T.ConeGeometry(.06, .34, 8), M(0xf07a1f), 0, 1.86, .42, Math.PI / 2);
      for (const a of [-1, 1]) { klot(g, .045, k, a * .12, 1.98, .28); cyl(g, .025, .025, .8, M(0x5a4030), a * .7, 1.45, 0, 0, 0, a * 1.1); } cyl(g, .36, .36, .05, k, 0, 2.13, 0); cyl(g, .23, .25, .36, k, 0, 2.32, 0); cyl(g, .37, .37, .13, M(0xd8473a), 0, 1.62, 0); }},
  staket: {r: .5, h: .5, trog: .95, hur: 'flyg', flis: 6, sker: 'tra', ord: ['Staketet var mest ett förslag', 'Öppen strand'],
    fast: g => { for (const z of [-1.3, 1.3]) cyl(g, .07, .08, .8, LJUS, 0, .4, z); box(g, .07, .07, 3.1, .02, LJUS, 0, .72, 0); box(g, .06, .06, 3.1, .02, LJUS, 0, .42, 0); }},
  parasoll: {r: .4, h: 2, trog: .97, hur: 'flyg', flis: 5, sker: 'tra', ord: ['Mer sol åt alla', 'Parasollet hade semester'],
    fast: g => { cyl(g, .05, .05, 2.5, LJUS, 0, 1.2, 0); for (let k = 0; k < 8; k += 2) add(g, new T.ConeGeometry(1.5, .6, 2, 1, true, k * Math.PI / 4, Math.PI / 4), M(0xfbf6ea, {side: T.DoubleSide}), 0, 2.5, 0); },
    farg: g => { for (let k = 1; k < 8; k += 2) add(g, new T.ConeGeometry(1.5, .6, 2, 1, true, k * Math.PI / 4, Math.PI / 4), M(0xffffff, {side: T.DoubleSide}), 0, 2.5, 0); }},
  hytt: {r: 1, h: 1.4, trog: .7, hur: 'flyg', flis: 18, sker: 'tra', ord: ['Upptaget. Nej, ledigt.', 'Badhytten har flyttat'],
    fast: g => { for (let k = 1; k < 7; k += 2) box(g, .3, 2.1, 1.7, .03, LJUS, -.9 + k * .3, 1.15, 0); box(g, .7, 1.5, .08, .03, M(0x8a5a3a), 0, .95, .86); },
    farg: g => { for (let k = 0; k < 7; k += 2) box(g, .3, 2.1, 1.7, .03, VIT, -.9 + k * .3, 1.15, 0); for (const q of [-1, 1]) box(g, 1.35, .1, 2.05, .04, VIT, q * .55, 2.5, 0, 0, 0, -q * .62); }},
  boll: {r: .3, h: .3, trog: 1, hur: 'spark', flis: 0, sker: 'sno', ord: ['Mål!', 'Avspark'], fast: g => { klot(g, .3, LJUS, 0, .3, 0); cyl(g, .305, .305, .1, M(0xd8473a), 0, .3, 0); }},
});
const FLISOR = {lov: null, brev: [0xffffff, 0xf4ecd8, 0xcfe2f5], glas: [0xfff0b8, 0xdfeaf0], sno: [0xffffff, 0xeef4fa], tra: [0xfbf6ea, 0x8a5a3a], rok: [0xe8e4dc, 0xcfcac0], jord: [0x7a5a3a, 0x6a4d32], blad: [0xe8518a, 0xffcf3f, 0xffffff, 0x7da544], band: [0xe2304a, 0xffcf3f, 0xffffff]};
// Samma ordning som ljud/hus/hus-0.mp3 och framåt
export const HUSORD = ['Ingen hemma.', 'De är på möte.', 'Vi har redan bredband.', 'Kom igen på torsdag.', 'Vi köper inget.', 'Har ni bokat tid?', 'Dörren är öppen. Väggen är stängd.', 'Ställ den vid häcken. Jaså, den är borta.'];
const HORN = new T.Vector3(0, 1, 0), NOLL = new T.Matrix4().makeScale(0, 0, 0);

export function byggSaker(s, lov, slotAntal) {
  const SORT = sorter(lov), alla = G(s), aktiva = new Set(), rort = new Map(); let lista = [], perSlot = {}, meddela = () => {}, svara = () => {}, naraRiv = () => {}, lovfarg = [], tyst = 0, rivna = 0, husT = -9, tid = 0;
  for (const [n, d] of Object.entries(SORT)) { d.namn = n; d.delar = []; d.nat = []; for (const f of ['fast', 'farg']) if (d[f]) { const g = G(null); d[f](g); bak(g); for (const o of g.children) d.delar.push({geo: o.geometry, mat: o.material.clone(), farga: f === 'farg'}); } }

  // ---------- flisor: löv, brev, snö ----------
  const ANTAL = 220, flis = new T.InstancedMesh(new T.BoxGeometry(1, .18, .7), new T.MeshStandardMaterial({roughness: .9}), ANTAL), bitar = Array.from({length: ANTAL}, () => ({t: 0, p: new T.Vector3(), v: new T.Vector3(), r: new T.Euler(), s: 1, g: 9, w: 0})); let nasta = 0, flisPa = false;
  flis.frustumCulled = false; const m4 = new T.Matrix4(), q4 = new T.Quaternion(), sk = new T.Vector3(), farg = new T.Color(); for (let i = 0; i < ANTAL; i++) { flis.setMatrixAt(i, NOLL); flis.setColorAt(i, farg.set(0xffffff)); } alla.add(flis); flis.visible = false;
  function stank(typ, n, x, y, z, sprid, vx = 0, vz = 0, egen) {
    const f = FLISOR[typ], latt = typ === 'lov' || typ === 'brev' || typ === 'rok';
    for (let i = 0; i < n; i++) {
      const j = nasta++ % ANTAL, b = bitar[j]; b.t = slump(1, 1.9); b.p.set(x + slump(-sprid, sprid), y + slump(-sprid, sprid) * .6, z + slump(-sprid, sprid)); b.v.set(vx * slump(.2, .8) + slump(-2.4, 2.4), typ === 'rok' ? slump(1, 2.4) : slump(1.5, 5.5), vz * slump(.2, .8) + slump(-2.4, 2.4));
      b.r.set(slump(0, 6), slump(0, 6), 0); b.w = slump(3, 10); b.g = typ === 'rok' ? -.5 : latt ? 6 : 13; b.s = typ === 'brev' ? slump(.22, .32) : typ === 'glas' ? slump(.06, .12) : typ === 'rok' ? slump(.3, .6) : slump(.12, .3); flis.setColorAt(j, farg.set(f ? f[i % f.length] : egen));
    }
    flis.instanceColor.needsUpdate = true; flisPa = flis.visible = true;
  }

  // ---------- platserna ----------
  // mallar[i] = sakerna på en ruta av typ i. Det reserveras plats för det mesta som ryms på en ruta.
  function ny(mallar, farger) {
    for (const d of Object.values(SORT)) { for (const n of d.nat) { n.removeFromParent(); n.dispose(); } d.nat = []; } aktiva.clear(); rort.clear(); rivna = 0; lovfarg = farger; lista = Array.from({length: slotAntal}, () => []); perSlot = {};
    for (const m of mallar) { const n = {}; for (const p of m) n[p.typ] = (n[p.typ] || 0) + 1; for (const k in n) perSlot[k] = Math.max(perSlot[k] || 0, n[k]); }
    for (const [n, antal] of Object.entries(perSlot)) for (const d of SORT[n].delar) { const o = new T.InstancedMesh(d.geo, d.mat, antal * slotAntal); o.frustumCulled = false; o.castShadow = o.receiveShadow = true; o.userData.farga = d.farga; for (let i = 0; i < o.count; i++) { o.setMatrixAt(i, NOLL); if (d.farga) o.setColorAt(i, farg.set(0xffffff)); } alla.add(o); SORT[n].nat.push(o); }
  }
  const rita = a => { const d = a.d, dold = a.lage === 'borta'; if (!dold) m4.compose(a.p, a.q, sk.set(a.k, a.k * a.platt, a.k)); for (const o of d.nat) { o.setMatrixAt(a.ix, dold ? NOLL : m4); o.instanceMatrix.needsUpdate = true; } };
  function placera(slot, nr, mall) {
    for (const a of lista[slot]) aktiva.delete(a); const n = {}, l = lista[slot] = [];
    mall.forEach((p, j) => {
      const id = nr + ':' + j, d = SORT[p.typ], ix = slot * perSlot[p.typ] + (n[p.typ] = (n[p.typ] ?? -1) + 1); let a = rort.get(id);
      if (a) { a.ix = ix; if (a.lage !== 'borta') a.lage = a.rord ? 'ligger' : 'star'; }
      else { a = {id, d, ix, p: new T.Vector3(p.x, p.y || 0, -nr * 16 + p.z), q: new T.Quaternion().setFromAxisAngle(HORN, p.ry || 0), k: p.k || 1, platt: 1, f: p.farg ?? 0xffffff, lage: 'star', v: new T.Vector3(), ax: new T.Vector3(1, 0, 0), vin: 0, vv: 0, t: 0}; a.q0 = a.q.clone(); }
      l.push(a); for (const o of d.nat) if (o.userData.farga) { o.setColorAt(ix, farg.set(a.f)); o.instanceColor.needsUpdate = true; } rita(a);
    });
    for (const t in perSlot) for (let i = (n[t] ?? -1) + 1; i < perSlot[t]; i++) for (const o of SORT[t].nat) { o.setMatrixAt(slot * perSlot[t] + i, NOLL); o.instanceMatrix.needsUpdate = true; }
  }

  // ---------- händelser ----------
  const sag = (ord, p) => { if (tid < tyst) return; tyst = tid + 2.6; meddela(ord[Math.floor(Math.random() * ord.length)], p); };
  const lovet = a => a.d.sker === 'lov' ? a.f : 0xffffff;
  function riv(a, vx, vz, sida) { // bilen kör på en sak
    const d = a.d, fart = Math.hypot(vx, vz); if (d.namn === 'trad' && fart < 2.5) return peta(a);
    a.rord = true; rort.set(a.id, a); if (d.hur !== 'spark') rivna++; a.ax.set(vz + .01, 0, -vx - sida * fart * .5).normalize(); a.t = 0; a.vin = 0; a.vv = 1 + fart * .16; aktiva.add(a);
    stank(d.sker, d.flis, a.p.x, a.p.y + d.h * a.k, a.p.z, d.namn === 'trad' ? 1.2 : .4, vx, vz, lovet(a)); L.kras(d.sker, d.namn === 'trad' || d.namn === 'hytt');
    if (d.hur === 'poff') { if (d.namn === 'hack') { a.platt = .16; a.lage = 'ligger'; } else a.lage = 'borta'; aktiva.delete(a); rita(a); }
    if (d.hur === 'falla') a.lage = 'faller';
    if (d.hur === 'flyg' || d.hur === 'spark') { a.lage = 'flyger'; const b = d.namn === 'hytt' ? .7 : 1.15; a.v.set(vx * b + sida * (1 + fart * .22), 2.6 + fart * (d.hur === 'spark' ? .5 : .36), vz * b); }
    sag(d.ord, a.p); naraRiv(a); return d.trog;
  }
  function peta(a) { // ett finger, eller en mjuk knuff
    if (a.lage === 'borta' || (a.lage !== 'star' && a.d.hur !== 'spark')) return 1; if (a.d.hur === 'spark') { a.rord = true; rort.set(a.id, a); a.lage = 'flyger'; a.v.set(slump(-3, 3), 5, slump(-6, -2)); a.ax.set(1, 0, 0); a.vv = 8; aktiva.add(a); L.plopp(3); return 1; }
    if (a.lage === 'star' && !aktiva.has(a)) stank(a.d.sker, Math.min(9, a.d.flis), a.p.x, a.p.y + a.d.h * a.k, a.p.z, .7, 0, 0, lovet(a)); a.lage = 'skakar'; a.t = 0; a.ax.set(slump(-1, 1), 0, slump(-1, 1)).normalize(); aktiva.add(a); L.kras(a.d.sker, false, .5); return 1;
  }
  const hus = (x, z) => { if (tid - husT < 1.2) return; husT = tid; stank('rok', 9, x, 7.4, z, .3); for (const d of [0, .2, .4]) L.ton(150, .07, .22, 'triangle', d); tyst = tid + 2.6; svara({x, y: 1, z}); };

  const p1 = new T.Vector3(), u4 = new T.Quaternion();
  function uppdatera(dt, B, kor, slap = []) {
    tid += dt; let broms = 1;
    // bilens låda: 1,35 åt sidan, 4,2 framåt och 4,4 bakåt
    if (kor && Math.abs(B.v) > .3) { const c = Math.cos(B.a), n = Math.sin(B.a), vx = -Math.sin(B.va ?? B.a) * B.v, vz = -Math.cos(B.va ?? B.a) * B.v;
      for (const l of lista) for (const a of l) {
        const dx = a.p.x - B.x, dz = a.p.z - B.z; if (dz > 7 || dz < -7 || a.lage === 'borta' || a.p.y > 1.6 || (a.lage !== 'star' && a.lage !== 'skakar' && !(a.d.hur === 'spark' && a.t > .25))) continue;
        const lx = dx * c - dz * n, lz = dx * n + dz * c, r = a.d.r * a.k; if (Math.abs(lx) < 1.35 + r && lz > -4.2 - r && lz < 4.4 + r) { if (a.lage === 'skakar' && a.d.namn === 'trad' && Math.abs(B.v) < 2.5) continue; broms *= riv(a, vx, vz, Math.sign(lx) || 1); }
      }
      // Släpet svänger med och river det som står i vägen, men bromsar inte bilen
      for (const v of slap) { const c = Math.cos(v.a), n = Math.sin(v.a); for (const l of lista) for (const a of l) { const dx = a.p.x - v.x, dz = a.p.z - v.z; if (dz > 3 || dz < -3 || a.lage !== 'star' || a.p.y > 1.6) continue; const r = a.d.r * a.k; if (Math.abs(dx * c - dz * n) < 1.15 + r && Math.abs(dx * n + dz * c) < .8 + r) { riv(a, vx * .7, vz * .7, Math.sign(dx) || 1); v.studs = .8; } } } }
    for (const a of aktiva) {
      a.t += dt;
      if (a.lage === 'skakar') { const e = Math.max(0, 1 - a.t / .9); a.q.setFromAxisAngle(a.ax, Math.sin(a.t * 24) * .13 * e * e).multiply(a.q0); if (!e) { a.q.copy(a.q0); a.lage = 'star'; aktiva.delete(a); } }
      else if (a.lage === 'faller') { a.vv += Math.sin(a.vin + .12) * 5.5 * dt; a.vin += a.vv * dt; const max = 1.5; if (a.vin > max) { a.vin = max; if (a.vv > 1.2) { a.vv *= -.28; L.duns(); stank(a.d.sker, 8, a.p.x - a.ax.z * 3, .5, a.p.z + a.ax.x * 3, 1, 0, 0, lovet(a)); } else { a.lage = 'ligger'; aktiva.delete(a); } } a.q.setFromAxisAngle(a.ax, a.vin).multiply(a.q0); }
      else if (a.lage === 'flyger') {
        a.v.y -= 14 * dt; a.p.addScaledVector(a.v, dt); const boll = a.d.hur === 'spark', mark = boll ? 0 : .12; a.q.premultiply(u4.setFromAxisAngle(a.ax, (boll ? a.v.length() * 1.5 : a.vv * 3.2) * dt));
        if (a.p.y < mark) { a.p.y = mark; if (Math.abs(a.v.y) > 2.2) { if (!boll) L.duns(); a.v.y *= boll ? -.62 : -.32; } else a.v.y = 0; const g = boll ? .9 : .55; a.v.x *= g; a.v.z *= g; a.vv *= .5; }
        a.p.x = klam(a.p.x, -13, 13); if (a.t > 1 && a.v.lengthSq() < .3 && a.p.y <= mark + .05) { a.lage = 'ligger'; aktiva.delete(a); if (!boll) { u4.setFromUnitVectors(p1.set(0, 1, 0).applyQuaternion(a.q), sk.set(p1.x, 0, p1.z).lengthSq() > .01 ? sk.normalize() : sk.set(1, 0, 0)); a.q.premultiply(u4); a.p.y = a.d.namn === 'hytt' ? .9 : .18; } }
      }
      rita(a);
    }
    if (flisPa) { flisPa = false; for (let i = 0; i < ANTAL; i++) { const b = bitar[i]; if (b.t <= 0) continue; b.t -= dt; b.v.y -= b.g * dt; if (b.g < 8) b.v.multiplyScalar(1 - Math.min(1, dt * 1.6)); b.p.addScaledVector(b.v, dt); if (b.p.y < .08) { b.p.y = .08; b.v.multiplyScalar(.3); b.w = 0; } b.r.x += b.w * dt; b.r.y += b.w * .6 * dt; if (b.t <= 0) flis.setMatrixAt(i, NOLL); else { flisPa = true; flis.setMatrixAt(i, m4.compose(b.p, q4.setFromEuler(b.r), sk.setScalar(b.s * Math.min(1, b.t * 2.5)))); } } flis.instanceMatrix.needsUpdate = true; flis.visible = flisPa; }
    return broms;
  }
  // Vad pekar strålen på? Närmast fingret vinner.
  function traff(stråle, langst = 70) {
    let bast = null, b = 1; for (const l of lista) for (const a of l) { if (a.lage === 'borta') continue; p1.set(a.p.x, a.p.y + (a.lage === 'ligger' ? .4 : a.d.h * a.k), a.p.z); const av = p1.distanceTo(stråle.origin); if (av > langst) continue; const m = stråle.distanceToPoint(p1) / (Math.max(.8, a.d.namn === 'trad' ? 1.9 * a.k : a.d.r * 1.5) + av * .012); if (m < b) { b = m; bast = a; } } return bast;
  }
  return {ny, placera, uppdatera, peta, traff, hus, stank, set meddela(f) { meddela = f; }, set svara(f) { svara = f; }, set naraRiv(f) { naraRiv = f; }, get rivna() { return rivna; }, get lista() { return lista.flat(); }, aktiva};
}
