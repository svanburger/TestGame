// =====================================================================
//  BILEN – sopfordonet och robotarmen
//  Framåt är -z. Armen sitter på höger sida (+x).
// =====================================================================
import * as T from 'three';
import {SORTER, ikon} from './varld.js';
import {FARG} from './sorter.js';
import {hog} from './hog.js';
import {LACK} from './affar.js';
import {monsterbild, markebild, takpynt} from './pynt.js';
import {M, lack, krom, stal, gummi, svart, glas, add, box, cyl, klot, G, F, bild, skylt, bak, satFin} from './delar.js';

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

// Hur mycket fetare något blir för varje nivå. Alltid lite till, men aldrig mer än drygt dubbelt
const tjock = n => 1 + 1.25 * (1 - .75 ** n);
const tom = g => { for (const o of [...g.children]) { o.geometry.dispose(); o.removeFromParent(); } };

const hogmat = new T.MeshStandardMaterial({vertexColors: true, roughness: .6});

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
  // Bolagets dekal. Efter en upphandling klistras den nya ovanpå den gamla, som fortfarande syns igenom.
  const dekaler = [-1, 1].map(q => skylt(kaross, 2.9, 1.1, () => {}, q * 1.337, 2.2, 1.95, q * Math.PI / 2));
  // hjul, för stora med flit
  const hjul = hjulplats.map(([x, z]) => {
    const w = G(g, x * 1.17, .8, z), r = G(w); r.userData.rorlig = true;
    add(r, new T.TorusGeometry(.56, .25, 16, 36), gummi, 0, 0, 0, 0, Math.PI / 2).scale.z = 1.35; cyl(r, .5, .5, .42, gummi, 0, 0, 0, 0, 0, Math.PI / 2); cyl(r, .4, .36, .5, gul, x * .03, 0, 0, 0, 0, Math.PI / 2); cyl(r, .15, .17, .62, krom, x * .03, 0, 0, 0, 0, Math.PI / 2);
    for (let i = 0; i < 6; i++) klot(r, .045, krom, x * .29, Math.cos(i * 1.047) * .27, Math.sin(i * 1.047) * .27);
    bak(r); return {w, r, fram: z < -2};
  });
  // varningsljus som blinkar
  const blink = [-1, 1].map(q => cyl(kaross, .15, .18, .3, new T.MeshStandardMaterial({color: 0xff8a00, emissive: 0xff7a00, emissiveIntensity: 2, roughness: .2}), q * .75, 3.72, -2.6));

  // ---------- facken: färgad ram och skylt som kan byta plats, och byta sort ----------
  const gorFack = (i, t, foralder) => {
    const f = G(foralder, 0, 0, FACKZ[i] || 0), m = M(0xfffffe, {roughness: .4});
    for (const q of [-1, 1]) { box(f, 2.62, .16, .12, .05, m, 0, 3.55, q * .5); box(f, .2, .16, 1.1, .05, m, q * 1.22, 3.55, 0); }
    box(f, 2.2, .05, 1, .02, m, 0, 2.62, 0); box(f, .08, .62, .98, .035, m, 1.34, 3.16, 0); bak(f); const ram = f.children[0], h = new T.Mesh(hog(t), hogmat); h.receiveShadow = true; h.visible = false; f.add(h); const sk = skylt(f, .56, .56, () => {}, 1.39, 3.16, 0, Math.PI / 2, 260);
    f.userData = {sort: null, z: FACKZ[i] || 0, studs: 0, hog: h, pasSlap: i < 0, satSort: n => { if (f.userData.sort === n) return; f.userData.sort = n; h.geometry = hog(n); f.userData.niva = null; fyllFarg(ram.geometry, FARG[n]); sk.material.map = ikonbild(n); sk.material.needsUpdate = true; }}; f.userData.satSort(t); return f;
  }, fack = SORTER.map((t, i) => gorFack(i, t, kaross));

  // ---------- skräpet i facken: varje sort har sin hög, och den följer med när facken byter plats ----------
  const mangd = {}, fyll = sort => { mangd[sort] = (mangd[sort] || 0) + 1; };
  const tomFacken = () => { for (const n of Object.keys(FARG)) mangd[n] = 0; for (const v of vagnar) v.fack.userData.niva = null; for (const f of fack) f.userData.niva = null; };
  const rorHogar = () => { for (const f of [...fack, ...vagnar.filter(v => v.g.visible).map(v => v.fack)]) { const u = f.userData, h = u.hog, pa = u.pasSlap, mal = mangd[u.sort] ? 1 - .74 ** mangd[u.sort] : 0; u.niva = u.niva == null ? mal : u.niva + (mal - u.niva) * .12; h.visible = u.niva > .02; h.position.y = pa ? 2.8 + u.niva * .62 : 2.5 + u.niva * .98; } };

  // ---------- släpet: en vagn för varje kärl utöver de fyra. Där åker facken som vilar i dag ----------
  const vagnar = ['Långt fordon', 'Längre fordon', 'För långt fordon', 'Utredning pågår'].map((ord, i) => {
    const v = G(s), k = G(v); v.visible = false; box(k, 1.9, .2, 1.36, .06, svart, 0, .72, 0); box(k, .16, .14, 1, .05, stal, 0, .72, -1); klot(k, .13, krom, 0, .74, -1.42);
    box(k, 2.1, .86, 1.36, .14, cr, 0, 1.22, 0); box(k, 2.16, .36, 1.3, .1, tl, 0, 1.02, 0);
    for (const q of [-1, 1]) { box(k, .14, .72, .96, .05, cr, q * .99, 1.88, 0); box(k, 2.1, .72, .12, .05, cr, 0, 1.88, q * .42); } // väggar upp till fackets ram
    for (const q of [-1, 1]) { box(k, .34, .1, 1.05, .05, gul, q * 1.12, 1.03, 0); box(k, .22, .2, .06, .04, M(0xd42020, {emissive: 0xff2010, emissiveIntensity: .7}), q * .86, .92, .7); } bak(k);
    skylt(k, 1.5, .44, (c, w, h) => { c.fillStyle = '#ffcf3f'; c.beginPath(); c.roundRect(3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = '#3c2700'; F(c, h * .5); c.textAlign = 'center'; c.fillText(ord, w / 2, h * .67, w * .92); }, 0, 1.32, .705);
    const f = gorFack(-1, SORTER[0], v); f.scale.setScalar(.8); f.position.y = -.62; const h = [-1, 1].map(q => { const r = G(v, q * 1.1, .45, 0); add(r, new T.TorusGeometry(.31, .14, 12, 26), gummi, 0, 0, 0, 0, Math.PI / 2).scale.z = 1.3; cyl(r, .26, .26, .26, gul, 0, 0, 0, 0, 0, Math.PI / 2); for (let j = 0; j < 5; j++) klot(r, .035, krom, q * .14, Math.cos(j * 1.257) * .16, Math.sin(j * 1.257) * .16); bak(r); return r; });
    return {g: v, k, fack: f, h, a: 0, studs: 0, x: 0, z: 0};
  });
  const HAK = 4.45, DRAG = 1.45, BAK = .62; let sist = null; // dragkulan på bilen, dragstångens längd och avståndet till nästa krok
  // Vilka sorter som åker med på släpet
  const satSlap = sorter => { sist = null; vagnar.forEach((v, i) => { v.g.visible = i < sorter.length; if (sorter[i]) { v.fack.userData.satSort(sorter[i]); mangd[sorter[i]] = 1 + i % 2; } }); }; // de som vilar har lite kvar sedan sist
  // Varje vagn vrider sig efter den framför, lika mycket framåt som bakåt. Då kan släpet aldrig vika sig eller fastna.
  const draSlap = (B, dt, rak) => {
    const ny = !sist, dx = ny ? 0 : B.x - sist.x, dz = ny ? 0 : B.z - sist.z, vag = Math.hypot(dx, dz), langt = vag > 8, hall = Math.sign(-dz) || 1; sist = {x: B.x, z: B.z}; let x = B.x + Math.sin(B.a) * HAK, z = B.z + Math.cos(B.a) * HAK, a = B.a;
    for (const v of vagnar) { if (!v.g.visible) break;
      if (ny || langt) v.a = a; v.a += (a - v.a) * Math.min(1, vag / (DRAG * 1.35) + (rak ? dt * 3 : 0)); v.a = a + Math.min(.9, Math.max(-.9, v.a - a)); v.x = x + Math.sin(v.a) * DRAG; v.z = z + Math.cos(v.a) * DRAG; v.studs = Math.max(0, v.studs - dt * 2);
      v.g.position.set(v.x, Math.sin(v.studs * Math.PI) ** 2 * .35 + (Math.abs(v.x) > 3.9 ? .1 : 0), v.z); v.g.rotation.y = v.a; for (const r of v.h) if (!langt) r.rotation.x -= vag * hall / .45; x = v.x + Math.sin(v.a) * BAK; z = v.z + Math.cos(v.a) * BAK; a = v.a; }
  };

  // ---------- armen ----------
  const vagn = G(kaross, BX, BY, 0), sockel = G(vagn); box(sockel, .5, .34, .7, .1, stal, 0, -.36, 0); cyl(sockel, .24, .3, .4, stal, 0, -.12, 0); cyl(sockel, .24, .24, .5, krom, 0, 0, 0, Math.PI / 2); bak(sockel);
  // En armdel. Varje nivå gör den fetare: först hydraulik, sedan biceps, sedan guldringar
  const lank = (k, w, n) => {
    tom(k); w *= tjock(n); const r = .21 * tjock(n), koppar = M(0xc8743a, {metalness: 1, roughness: .2}), guld = M(0xe8b52e, {metalness: 1, roughness: .2});
    box(k, L + .3, w * 1.25, w, .09 * tjock(n), gul, L / 2, 0, 0); box(k, L * .55, w * .5, w + .06, .05, svart, L / 2, 0, 0); cyl(k, r, r, w + .1, krom, L, 0, 0, Math.PI / 2);
    for (const q of n > 1 ? [-1, 1] : n ? [-1] : []) { const y = q * (w * .62 + .1); cyl(k, .1, .1, L * .42, stal, L * .32, y, 0, 0, 0, Math.PI / 2); cyl(k, .055, .055, L * .4, krom, L * .68, y, 0, 0, 0, Math.PI / 2); for (const x of [.14, .86]) box(k, .2, .24, .24, .05, svart, L * x, y - q * .04, 0); }
    if (n > 2) klot(k, 1, gul, L * .42, 0, 0).scale.set(L * .27, w * .95, w * .82);
    if (n > 3) for (const x of [.2, .64]) cyl(k, w * .72, w * .72, .14, koppar, L * x, 0, 0, 0, 0, Math.PI / 2);
    for (let i = 0; i < Math.min(6, n - 4); i++) cyl(k, w * .8, w * .8, .07, guld, L * .74 + i * .12, 0, 0, 0, 0, Math.PI / 2);
    bak(k);
  };
  const a1 = G(vagn), a2 = G(vagn); lank(a1, .36, 0); lank(a2, .29, 0); const hand = G(vagn), nav = G(hand); cyl(nav, .15, .2, .3, stal, 0, -.12, 0); box(nav, .32, .2, 1.36, .08, gul, 0, -.27, 0); bak(nav);
  const klor = [-1, 1].map(q => { const k = G(hand, 0, -.3, q * .62); box(k, .3, .74, .12, .05, stal, 0, -.33, 0); box(k, .42, .3, .12, .05, gummi, 0, -.66, -q * .05); bak(k); return [k, q]; });
  const grepp = G(hand, 0, -GREPP, 0); // kärlet sitter här och kan snurra runt
  // z = plats på rälsen, y = vridning, u = ut, v = upp, o = öppen klo, gx/gz = gungning
  const satt = p => {
    vagn.position.z = p.z; vagn.rotation.y = p.y; const d = Math.min(Math.max(Math.hypot(p.u, p.v), .3), L * 2 - .01), a = Math.atan2(p.v, p.u), e = a + Math.acos(d / (2 * L)), hu = Math.cos(a) * d, hv = Math.sin(a) * d;
    a1.rotation.z = e; a2.position.set(Math.cos(e) * L, Math.sin(e) * L, 0); a2.rotation.z = Math.atan2(hv - a2.position.y, hu - a2.position.x);
    hand.position.set(hu, hv, 0); hand.rotation.set(-(p.gz || 0), 0, p.gx || 0); for (const [k, q] of klor) k.rotation.x = -q * p.o;
  };
  satt(VILA);

  // ---------- verktygen man köper i depån syns på bilen, och växer för varje nivå ----------
  const ror = G(kaross), magnet = G(kaross); ror.userData.rorlig = magnet.userData.rorlig = true; const nivaer = {arm: 0, motor: 0, magnet: 0};
  const satVerktyg = v => {
    const ny = Object.keys(nivaer).filter(n => (v[n] || 0) !== nivaer[n]); if (!ny.length) return; for (const n of ny) nivaer[n] = v[n] || 0; const {arm: a, motor: m, magnet: d} = nivaer; satFin(4);
    if (ny.includes('arm')) { lank(a1, .36, a); lank(a2, .29, a); const t = tjock(a) ** .7; nav.scale.set(t, 1, 1); for (const [k] of klor) k.scale.set(t, 1, t); }
    if (ny.includes('motor')) { // avgasrör bakom hytten: högre, tjockare och fler. Sedan motorblock och luftintag
      tom(ror); const r = .1 * tjock(m), h = 1.1 * tjock(m);
      if (m) for (let i = 0; i < Math.min(3, Math.ceil(m / 2)); i++) for (const q of [-1, 1]) { const x = q * (1.12 - i * r * 2.5), z = -1.42, t = h - i * .22; cyl(ror, r, r, t, krom, x, 2.4 + t / 2, z); cyl(ror, r * 1.35, r * 1.35, t * .45, stal, x, 2.4 + t * .42, z); cyl(ror, r * 1.3, r, .16, krom, x, 2.4 + t, z); cyl(ror, r * .85, r * .85, .02, svart, x, 2.49 + t, z); }
      if (m > 1) { box(ror, 1.5, .4, .6, .08, stal, 0, 2.62, -.95); for (let i = 0; i < 6; i++) box(ror, .1, .46, .66, .03, krom, -.6 + i * .24, 2.62, -.95); }
      if (m > 3) for (const q of [-1, 1]) { cyl(ror, .3, .18, .34, M(0xd8352c, {roughness: .4}), q * .72, 3, -.95); cyl(ror, .24, .24, .02, svart, q * .72, 3.18, -.95); }
      if (ror.children.length) bak(ror);
    }
    if (ny.includes('magnet')) { // hästskomagnet
      tom(magnet); if (d) { const s = .75 * tjock(d), r = .34 * s, w = .13 * s, rod = M(0xe0302a, {roughness: .4}), y = 2.85 + r; add(magnet, new T.TorusGeometry(r, w, 14, 28, Math.PI), rod, 0, y, -.95, 0, 0, Math.PI);
        for (const q of [-1, 1]) { cyl(magnet, w, w, .42 * s, rod, q * r, y + .21 * s, -.95); cyl(magnet, w * 1.04, w * 1.04, .22 * s, krom, q * r, y + .53 * s, -.95); for (let i = 0; i < Math.min(4, d - 1); i++) cyl(magnet, w * 1.18, w * 1.18, .05 * s, M(0xc8743a, {metalness: 1, roughness: .2}), q * r, y + (.04 + i * .1) * s, -.95); }
        box(magnet, .3, .34, .3, .06, svart, 0, 2.72, -.95); bak(magnet); }
    }
    satFin(2);
  };

  // ---------- utseende: lack, mönster, klistermärken, takpynt och bolagets dekal ----------
  // De tre lackfärgerna letas upp en gång i de hopslagna formerna och byts sedan direkt, utan att bilen byggs om
  const malade = []; for (const del of [kaross, ...hjul.map(h => h.r), ...vagnar.flatMap(v => [v.k, ...v.h])]) del.traverse(o => { const c = o.isMesh && o.geometry.attributes.color; if (!c || fack.some(f => f === o.parent)) return; const l = [[], [], []]; LACK.gul.f.map(bytes).forEach((b, n) => { for (let i = 0; i < c.count; i++) if (c.getX(i) * 255 + .5 << 0 === b[0] && c.getY(i) * 255 + .5 << 0 === b[1] && c.getZ(i) * 255 + .5 << 0 === b[2]) l[n].push(i); }); if (l.some(x => x.length)) malade.push([c, l]); });
  const ytor = G(kaross), markesgrupp = G(kaross), taket = G(kaross, 0, 3.5, -2.75); ytor.userData.rorlig = markesgrupp.userData.rorlig = taket.userData.rorlig = true; let forra = '', snurr = null, takNu = 'inget';
  const yta = (w, h, map, x, y, z, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map, transparent: true, roughness: .4, polygonOffset: true, polygonOffsetFactor: -1})); o.position.set(x, y, z); o.rotation.y = ry; o.receiveShadow = true; ytor.add(o); };
  const satMarken = lista => { markesgrupp.clear(); for (const k of lista) markesgrupp.add(gorMarke(k)); };
  const satUtseende = u => {
    const nyckel = u.lack + u.monster; if (nyckel !== forra) {
      forra = nyckel; const f = LACK[u.lack].f.map(bytes); for (const [c, l] of malade) { l.forEach((ix, n) => { for (const i of ix) { c.array[i * 4] = f[n][0]; c.array[i * 4 + 1] = f[n][1]; c.array[i * 4 + 2] = f[n][2]; } }); c.needsUpdate = true; }
      for (const o of ytor.children) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } ytor.clear(); if (u.monster !== 'inget') for (const q of [-1, 1]) { yta(4.3, 1.36, monsterbild(u.monster, 4.3, 1.36, q), q * 1.325, 2.62, 1.95, q * Math.PI / 2); yta(1.7, .55, monsterbild(u.monster, 1.7, .55, q), q * 1.3, 2.02, -2.75, q * Math.PI / 2); }
    }
    if (u.verktyg) satVerktyg(u.verktyg); satMarken(u.marken); if (takNu !== u.tak) { takNu = u.tak; taket.clear(); snurr = null; const p = takpynt(u.tak); if (p) { taket.add(p); snurr = p.userData.snurr; } }
    satBolag(u.bolag, u.forraBolag, LACK[u.lack].f[2]);
  };
  let bolagsnyckel = ''; const satBolag = (namn, gammalt, farg) => {
    if (bolagsnyckel === namn + gammalt + farg) return; bolagsnyckel = namn + gammalt + farg; const css = '#' + farg.toString(16).padStart(6, '0');
    const rita = (c, w, h, n, f) => { c.fillStyle = f; F(c, h * .34); c.textAlign = 'center'; c.fillText(n, w / 2 + h * .1, h * .5, w * .76); F(c, h * .146, 500); c.fillText('På uppdrag av Fjärhälla kommun', w / 2 + h * .1, h * .76, w * .76); hager(c, h * .21, h * .5, h * .0044, '#f0941e'); };
    for (const d of dekaler) { d.material.map?.dispose(); d.material.map = bild(580, 220, (c, w, h) => {
      if (!gammalt) { if (LACK.svart.f[2] === farg) { c.fillStyle = '#f6efdf'; c.beginPath(); c.roundRect(4, 14, w - 8, h - 30, 18); c.fill(); } return rita(c, w, h, namn, farg === LACK.svart.f[2] ? '#24272e' : css); }
      c.save(); c.globalAlpha = .55; c.translate(0, -h * .2); rita(c, w, h, gammalt, css); c.restore(); c.save(); c.translate(w / 2, h * .57); c.rotate(-.035); c.translate(-w / 2, -h * .5); c.shadowColor = '#0006'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.fillStyle = '#fffdf6e8'; c.beginPath(); c.roundRect(14, h * .14, w - 28, h * .74, 14); c.fill(); c.shadowColor = 'transparent'; rita(c, w, h, namn, '#12665e'); c.restore();
    }); d.material.needsUpdate = true; }
  };
  satBolag('Rent Generellt', '', LACK.gul.f[2]); satFin(2);
  return {g, kaross, hjul, blink, hand, grepp, satt, fack, satUtseende, satMarken, markesgrupp, vagnar, satSlap, draSlap, get slap() { return vagnar.filter(v => v.g.visible); }, fyll, tomFacken, liv: t => { rorHogar(); if (snurr) snurr(t); }};
}
const bytes = h => { const f = new T.Color(h); return [f.r, f.g, f.b].map(v => Math.trunc(v * 255)); };
const fyllFarg = (g, h) => { const c = g.attributes.color, [a, b, d] = bytes(h); for (let i = 0; i < c.count; i++) { c.array[i * 4] = a; c.array[i * 4 + 1] = b; c.array[i * 4 + 2] = d; } c.needsUpdate = true; };
const ikoner = {}, ikonbild = t => ikoner[t] ??= bild(146, 146, (c, w) => { if (t === 'ek') { c.save(); ikon(c, t, w); c.restore(); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#4a3218'; c.fillRect(0, 0, w, w); } else if (t === 'metall') { c.save(); ikon(c, t, w); c.restore(); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#2b3036'; c.fillRect(0, 0, w, w); } else ikon(c, t, w); });
// Ett klistermärke: {m: vilket, d: del av bilen, x/y: läge, v: vridning, s: storlek}
export const DELAR = {flakH: [1, 1.35, -.25, 4.15, 1.95, 3.4], flakV: [-1, 1.35, -.25, 4.15, 1.95, 3.4], hyttH: [1, 1.335, -3.6, -1.9, 1.95, 3.25], hyttV: [-1, 1.335, -3.6, -1.9, 1.95, 3.25]};
export const gorMarke = k => { const [q, x] = DELAR[k.d], b = markebild(k.m), o = new T.Mesh(new T.PlaneGeometry(b.w * k.s, b.h * k.s), new T.MeshStandardMaterial({map: b.t, transparent: true, roughness: .35, polygonOffset: true, polygonOffsetFactor: -3})); o.position.set(q * (x + (k.o || 0)), k.y, k.x); o.rotation.set(0, q * Math.PI / 2, 0); o.rotateZ(k.v || 0); o.userData.marke = k; return o; };
