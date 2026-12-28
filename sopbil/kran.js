// =====================================================================
//  KRANEN – när bilen står still styr spelaren klon själv
//
//  Klon åker längs bilen och ut mot kärlen. Kärlet hänger och gungar.
//  Det ska tömmas i facket med samma färg. Tomma kärl kastas tillbaka.
// =====================================================================
import * as T from 'three';
import {G, box, add, bild} from './delar.js';
import {BX, BY, GREPP, FACKZ, VILA} from './bil.js';
import {RUTA, gas, kontur} from './varld.js';
import {SKRAP} from './sorter.js';
import * as L from './ljud.js';

export const KRAN = {
  fart: 4.3, acc: 12, mjuk: .7, // hur fort klon rör sig. Större mjuk = lugnare spak nära mitten
  gung: 1.5, dampning: 2.1,  // längd på gunget, och hur fort det lugnar sig
  hjalp: .72,                // så nära (meter) måste klon vara för att få tag i kärlet
  maxFlyt: 5,
  tungt: .6,                 // metall: så mycket långsammare går armen
  klirr: .42,                // glas: gungar det mer än så här klirrar det
  sover: 9,                  // sekunder som glaset sover när klockorna ringer
};
const klam = (v, a, b) => Math.min(b, Math.max(a, v)), mjuk = t => t * t * (3 - 2 * t), v3 = new T.Vector3();
const XMIN = -.75, XMAX = 3.72, ZMIN = -.55, ZMAX = 4.45;
// Klons höjd: lågt över kärlen, högt över bilen
const hojd = x => 3.55 + 2.2 * mjuk(klam((2.75 - x) / .75, 0, 1));

export function byggKran({s, bil, vag, sag, plus, poang, omorg, sopor, handel = {}}) {
  const K = {pa: false, x: 2.6, z: 1.9, vx: 0, vz: 0, gx: 0, gz: 0, wx: 0, wz: 0, ner: 0, o: .3, in: 0, kar: null, fas: null, t: 0, nr: 0, klocka: 0, flyt: 1, bastaFlyt: 1, klara: 0, ratt: 0, vantaUt: 0, snabb: 1, tyngd: 0, klirr: 0, prick: 0, halsat: -9};
  const lokal = k => { k.getWorldPosition(v3); return bil.kaross.worldToLocal(v3).clone(); };
  // Står det något otömt vid stoppet? Bilen glider själv in rätt när man parkerar, så läget just nu spelar ingen roll.
  const varld3 = new T.Vector3(), finns = mitt => vag.karl().some(k => !k.userData.tomd && !k.userData.fall && !k.userData.flyg && Math.abs(k.getWorldPosition(varld3).z - mitt) < 6);
  const nabar = k => { if (k.userData.tomd || k.userData.fall || k.userData.flyg) return null; const p = lokal(k); return p.x > 1.75 && p.x < XMAX + .3 && p.z > ZMIN - .35 && p.z < ZMAX + .35 ? p : null; };
  const kvar = () => vag.karl().filter(k => k !== K.kar && !(k.userData.sover > 0) && nabar(k));
  // Alla kärl vid stoppet som inte är tömda, även de som ligger ner, flyger eller hänger i klon
  const aterstar = () => vag.karl().filter(k => !k.userData.tomd && k.userData.id.startsWith(K.plats + ':'));
  // Där kärlet faktiskt hänger, med gunget inräknat
  const punkt = () => ({x: K.x + Math.sin(K.gx) * KRAN.gung, z: K.z + Math.sin(K.gz) * KRAN.gung});

  // markör: visar vad som är rakt under klon
  const mm = new T.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .95, depthTest: false}), mark = new T.Mesh(new T.RingGeometry(.36, .47, 36).rotateX(-Math.PI / 2), mm); mark.renderOrder = 9; mark.visible = false; bil.kaross.add(mark);
  const prick = new T.Mesh(new T.CircleGeometry(.09, 16).rotateX(-Math.PI / 2), mm); prick.renderOrder = 9; mark.add(prick);

  // konturen runt kärlet som står på tur: vit = hit ska du, grön = nu går det att gripa
  const kant = kontur(); kant.visible = false; s.add(kant);
  // pilen som pekar ut nästa kärl, eller rätt fack
  const pil = G(s); { const m = new T.MeshStandardMaterial({color: 0xffc22e, roughness: .45, emissive: 0xffa000, emissiveIntensity: .35}); box(pil, .2, .34, .2, .06, m, 0, .52, 0); const k = add(pil, new T.ConeGeometry(.3, .4, 4), m, 0, .2, 0, Math.PI); k.rotation.y = Math.PI / 4; pil.visible = false; }
  // grön bock på kärl som är tömda
  const bockar = [0, 1, 2, 3, 4, 5].map(() => { const o = new T.Sprite(new T.SpriteMaterial({map: bild(128, 128, c => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.fillStyle = '#2fb85c'; c.beginPath(); c.arc(64, 64, 50, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 15; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(41, 66); c.lineTo(57, 82); c.lineTo(88, 47); c.stroke(); })})); o.scale.setScalar(.5); o.visible = false; s.add(o); return o; });

  // skräpet som faller
  const skrap = [], FARGER = SKRAP;
  { const g = new T.BoxGeometry(.2, .16, .22); for (let i = 0; i < 26; i++) { const o = new T.Mesh(g, new T.MeshStandardMaterial({roughness: .7})); o.visible = false; o.castShadow = true; s.add(o); skrap.push({o, v: new T.Vector3(), t: 0, golv: 0}); } }
  const hall = (m, sort, upp, golv) => skrap.forEach((q, i) => { q.t = 1.3; q.golv = golv; q.o.visible = true; q.o.material.color.set(FARGER[sort][i % 3]); q.o.scale.setScalar(.7 + (i % 4) * .22); q.o.position.copy(m).add(v3.set((Math.random() - .5) * .5, Math.random() * .5, (Math.random() - .5) * .5)); q.v.set((Math.random() - .5) * (upp ? 3.4 : .7), upp ? 4 + Math.random() * 3 : -Math.random() * 2, (Math.random() - .5) * (upp ? 3.4 : .7)); });

  // gåsen som gömmer sig i ett kärl
  const G1 = gas(); G1.scale.setScalar(.85); G1.visible = false; s.add(G1); const gaslage = {k: null, flyr: 0, v: new T.Vector3()};
  const flyGas = tutad => { const k = gaslage.k; if (!k) return; gaslage.k = null; k.userData.gas = 0; gaslage.flyr = 2.2; gaslage.v.set(2.2, 4.5, -3.5); L.snatter(true, tutad ? .3 : 0); k.userData.lock.rotation.x = -1.6; if (tutad) { poang(15); plus('Gåsen evakuerad! +15', k); } else { K.wx += 5; K.wz += 4; plus('Det satt en gås i!', k); } };

  function borja(nr, omorgFran, antal, plats) {
    K.antal = antal; K.plats = plats; K.nasta = null; K.bar = 0;
    K.pa = true; K.nr = nr; K.in = 0; K.x = 2.7; K.z = 1.9; K.vx = K.vz = K.gx = K.gz = K.wx = K.wz = 0; K.ner = 0; K.kar = null; K.fas = null; K.klocka = K.tid = 14 + K.antal * 6.5; K.klara = K.ratt = 0; K.vantaUt = 0; K.bytt = false; K.halsat = -9;
    const st = kvar(); if (nr >= 2 && st.length) { gaslage.k = st[(nr * 7) % st.length]; gaslage.k.userData.gas = 1; gaslage.flyr = 0; } K.org = 0; K.nyorg = false; const ska = vag.sorterVid(plats), fel = ska.some(t => !bil.fack.some(f => f.userData.sort === t)); if (fel || nr === omorgFran || nr === omorgFran + 2) byt(ska);
    // Kyrkklockorna ringer: glaset sover en stund, så man får ta de andra kärlen först
    K.ringer = 0; if (nr % 2 === 0 && st.length > 1) for (const k of st) if (k.userData.sort === 'glas' && k !== gaslage.k) { k.userData.sover = K.ringer = KRAN.sover; k.userData.extra.visible = true; }
    return st.length;
  }
  // Omorganisation: facken byter plats
  function byt(ska) {
    const in_ = ska.filter(t => !bil.fack.some(f => f.userData.sort === t)), ut = bil.fack.filter(f => !ska.includes(f.userData.sort)); K.bytte = in_.map((t, i) => [ut[i].userData.sort, t]);
    ut.forEach((a, i) => { a.userData.vagn = bil.slap.find(v => v.fack.userData.sort === in_[i]) || null; }); // ett fack från släpet byter plats med ett på bilen
    const f = bil.fack, forr = f.map(a => a.userData.z); let z; do z = [...forr].sort(() => Math.random() - .5); while (z.filter((a, i) => a === forr[i]).length > 1); f.forEach((a, i) => { a.userData.fran = forr[i]; a.userData.z = z[i]; a.userData.blir = in_[ut.indexOf(a)] || null; a.userData.landat = z[i] === forr[i] && !a.userData.blir; }); f.filter(a => !a.userData.landat).forEach((a, i) => { a.userData.ordning = i; }); K.org = .001; K.nyorg = true; }
  // Klon står still medan facken lyfter, flyttar sig och landar ett i taget, så att man hinner se vart de tar vägen
  const ORGSTART = 1.1, ORGMELLAN = .55, ORGFLYTT = 1.1;
  function flyttaFack(dt) {
    if (K.in < 1) return; if (K.org < .01) { omorg(); } K.org += dt; let kvar = false;
    for (const f of bil.fack) { const u = f.userData; if (u.landat) continue; const p = klam((K.org - ORGSTART - u.ordning * ORGMELLAN) / (u.vagn ? 1.9 : ORGFLYTT), 0, 1); const bort = u.vagn, q = mjuk(p); if (bort) { const vz = bil.kaross.worldToLocal(bort.g.getWorldPosition(new T.Vector3())).z; f.position.z = p < .5 ? u.fran + (vz - u.fran) * mjuk(p * 2) : vz + (u.z - vz) * mjuk(p * 2 - 1); f.position.y = Math.sin(p * Math.PI) * 1.5 - Math.sin(p * Math.PI) ** 6 * .9; } else { f.position.z = u.fran + (u.z - u.fran) * q; f.position.y = Math.sin(p * Math.PI) * (.8 + u.ordning * .15); }
      if (p > .5 && u.blir) { if (bort) { bort.fack.userData.satSort(u.sort); bort.studs = 1; L.duns(); } u.satSort(u.blir); u.blir = null; } if (p < 1) kvar = true; else { u.vagn = null; f.position.y = 0; u.landat = true; u.studs = .6; L.duns(); } }
    if (!kvar) K.org = 0;
  }

  const over = () => { const p = punkt(); if (Math.abs(p.x) > 1.32) return null; return bil.fack.find(f => Math.abs(f.userData.z - p.z) < .56) || null; };
  // Kärlen står på rad, så det gör mindre att man hamnar fel på djupet än i sidled
  const under = (max = KRAN.hjalp) => { let b = null, d = max; for (const k of kvar()) { const p = lokal(k), q = Math.hypot((p.x - K.x) * .65, p.z - K.z); if (q < d) { d = q; b = k; } } return b; };

  function tryck() {
    if (!K.pa || K.fas || K.org || K.in < 1) return;
    if (!K.kar) { if (K.x < 1.8) { L.duns(); return; } const z = vag.karl().find(k => k.userData.sover > 0 && nabar(k) && Math.hypot((lokal(k).x - K.x) * .65, lokal(k).z - K.z) < KRAN.hjalp); if (z) { handel.sover?.(z); return; } K.fas = 'ner'; K.t = 0; K.sikte = under(); return; }
    if (K.x > 1.75) { slapp(false); L.duns(); return; }
    // Det är läget när man trycker som räknas, inte vart kärlet hinner gunga sen
    K.fas = 'tom'; K.t = 0; K.gjort = false; K.mal = over(); K.avst = K.mal ? Math.abs(punkt().z - K.mal.userData.z) : 9;
  }
  // Kärlet flyger hem i en båge
  function slapp(tomd) {
    const k = K.kar; K.kar = null; k.userData.tomd = tomd; if (tomd) vag.tomda.add(k.userData.id); const slott = vag.slott.find(l => l.karl.includes(k)); slott.g.attach(k);
    k.userData.flyg = {t: 0, p: k.position.clone(), q: k.quaternion.clone(), h: tomd ? 2.2 : .6}; if (tomd) L.brus(.35, 500, .25, .8);
  }
  function tommes() {
    const k = K.kar, sort = k.userData.sort, f = K.mal, m = bil.grepp.getWorldPosition(new T.Vector3()); m.y -= .5; hall(m, sort, false, f ? 2.7 : .1); L.skrammel(); K.klara++; K.nyorg = false;
    if (f && f.userData.sort === sort) {
      const mitt = K.avst < .17, lugn = sort === 'glas' && !K.klirr, bas = 10 * K.flyt + (mitt ? 10 : 0) + (lugn ? 15 : 0), n = Math.round(bas * (handel.gang?.(k) || 1)); K.ratt++; if (mitt) K.prick++; poang(n); plus((lugn ? 'Inte ett klirr! ' : mitt ? 'Mitt i prick! ' : 'Rätt fack! ') + '+' + n, f); f.userData.studs = 1; L.poangljud(mitt); for (let i = 0; i < K.flyt; i++) setTimeout(() => L.plopp(i * 2 + 3), 260 + i * 70); K.flyt = Math.min(KRAN.maxFlyt, K.flyt + 1); K.bastaFlyt = Math.max(K.bastaFlyt, K.flyt);
      if (sort !== 'ek') setTimeout(() => bil.fyll(sort), 260); sopor.ratt(sort); handel.tomt?.(k, f, true);
    } else {
      sopor.fel(sort); K.flyt = 1; if (f) { f.userData.studs = 1.4; const fm = new T.Vector3(0, 3.6, 0).applyMatrix4(f.matrixWorld); setTimeout(() => { hall(fm, sort, true, .1); L.rap(); }, 430); plus('Fel fack!', f); } else { L.fel(); plus('Bredvid!', k); }
      sag('int-bra'); handel.tomt?.(k, f, false);
    }
  }

  function uppdatera(dt, jx, jy) {
    // Joystick: höger = framåt längs bilen, ner = ut mot kärlen (kameran står på trottoarsidan)
    if (K.pa) K.in = Math.min(1, K.in + dt / .8); else K.in = Math.max(0, K.in - dt / .8);
    const kurva = v => Math.abs(v) < .1 ? 0 : Math.sign(v) * Math.pow((Math.abs(v) - .1) / .9, 1 + KRAN.mjuk); jx = kurva(jx); jy = kurva(jy);
    const fri = K.pa && K.in === 1 && !K.org && K.fas !== 'ner' && K.fas !== 'tom', tungt = K.kar?.userData.sort === 'metall', fart = KRAN.fart * K.snabb * (tungt ? KRAN.tungt : 1), mx = fri ? jy * fart : 0, mz = fri ? -jx * fart : 0, fx = K.vx, fz = K.vz, a = KRAN.acc * K.snabb * (tungt ? .5 : 1) * dt;
    // Metall är så tungt att hela bilen kränger åt det håll där kärlet hänger
    K.tyngd += ((tungt && K.ner < .5 ? klam(K.x / 3.2, -.2, 1.1) * .085 : 0) - K.tyngd) * Math.min(1, dt * 4);
    K.vx += klam(mx - K.vx, -a, a); K.vz += klam(mz - K.vz, -a, a);
    K.x += K.vx * dt; K.z += K.vz * dt; if (K.x < XMIN || K.x > XMAX) { K.x = klam(K.x, XMIN, XMAX); K.vx = 0; } if (K.z < ZMIN || K.z > ZMAX) { K.z = klam(K.z, ZMIN, ZMAX); K.vz = 0; }
    // vinden knuffar på det som hänger
    if (K.vind && K.kar) { K.blas = (K.blas || 0) + dt; K.wx += Math.sin(K.blas * 1.9) * K.vind * dt; K.wz += Math.sin(K.blas * 1.3 + 1) * K.vind * dt; }
    // gunget
    const tung = (K.kar ? .95 : .35) / Math.sqrt(K.snabb), gr = 9.8 / KRAN.gung; K.wx += (-gr * Math.sin(K.gx) - KRAN.dampning * K.wx) * dt - (K.vx - fx) / KRAN.gung * tung; K.wz += (-gr * Math.sin(K.gz) - KRAN.dampning * K.wz) * dt - (K.vz - fz) / KRAN.gung * tung;
    K.gx = klam(K.gx + K.wx * dt, -.75, .75); K.gz = klam(K.gz + K.wz * dt, -.75, .75);

    if (K.kar && K.kar.userData.sort === 'glas' && K.fas === null && Math.hypot(K.gx, K.gz) > KRAN.klirr && !(K.klirrT > 0)) { K.klirr++; K.klirrT = .55; L.klirr(); if (K.klirr === 1) plus('Klirr! Försiktigt'); } K.klirrT = Math.max(0, (K.klirrT || 0) - dt);
    for (const k of vag.karl()) { const u = k.userData; if (u.sover > 0) { u.sover -= K.org ? 0 : dt; k.rotation.z = Math.sin(u.sover * 2.4) * .03; if (u.sover <= 0) { k.rotation.z = 0; u.extra.visible = false; L.poangljud(false); handel.vaknar?.(k); } } }
    if (K.ringer > 0 && !K.org) { const f = Math.floor(K.ringer / 1.3); K.ringer -= dt; if (K.pa && Math.floor(K.ringer / 1.3) !== f) L.kyrkklocka(f % 2); }
    if (K.fas === 'ner') {
      K.t += dt / .2; K.ner = mjuk(Math.min(1, K.t)); if (K.sikte) { const p = lokal(K.sikte); K.x += (p.x - K.x) * Math.min(1, dt * 16); K.z += (p.z - K.z) * Math.min(1, dt * 16); }
      if (K.t >= 1) {
        L.duns(); K.fas = 'upp'; K.t = 0;
        if (K.sikte && !K.sikte.userData.invigd) { const u = K.sikte.userData; u.invigd = true; u.extra.visible = false; u.vagg = .5; handel.invigt?.(K.sikte); K.sikte = null; }
        else if (K.sikte) { const k = K.kar = K.sikte; K.klirr = 0; if (k.userData.sort === 'metall') { L.knarr(.9); L.brus(.4, 180, .4, .6); } K.o = 0; bil.grepp.rotation.z = 0; bil.grepp.attach(k); sopor.grepp(k.userData.sort, k); k.userData.fp = k.position.clone(); k.userData.fq = k.quaternion.clone(); K.hall = 0; if (gaslage.k === k) flyGas(false); L.ton(660, .07, .07, 'triangle'); }
      }
    } else if (K.fas === 'upp') { K.t += dt / .28; K.ner = 1 - mjuk(Math.min(1, K.t)); if (K.t >= 1) K.fas = null; }
    else if (K.fas === 'tom') {
      if (K.mal) { K.x += (0 - K.x) * Math.min(1, dt * 9); K.z += (K.mal.userData.z - K.z) * Math.min(1, dt * 9); K.vx = K.vz = 0; } K.gx *= 1 - Math.min(1, dt * 9); K.gz *= 1 - Math.min(1, dt * 9); K.wx = K.wz = 0;
      K.t += dt / .55; bil.grepp.rotation.z = Math.PI * mjuk(Math.min(1, K.t / .55)); if (K.kar) K.kar.userData.lock.rotation.x = -2 * klam((K.t - .3) * 3, 0, 1);
      if (K.t > .5 && !K.gjort) { K.gjort = true; tommes(); } if (K.t >= 1) { slapp(true); bil.grepp.rotation.z = 0; K.o = .3; K.fas = null; }
    }
    if (!K.kar && K.fas !== 'ner') K.o = .3;
    if (K.kar && K.hall < 1) { K.hall = Math.min(1, K.hall + dt * 6); K.kar.position.lerpVectors(K.kar.userData.fp, HP, K.hall); K.kar.quaternion.slerpQuaternions(K.kar.userData.fq, HQ, K.hall); }
    // armens läge: glid mellan vila och arbete
    const h = hojd(K.x) + (1.95 + (K.kar || K.sikte ? .05 : 0) - hojd(K.x)) * K.ner, i = mjuk(K.in), W = {z: K.z, y: 0, u: K.x - BX, v: h - BY, o: K.o}, p = {gx: K.gx * i, gz: K.gz * i}; for (const n in W) p[n] = VILA[n] + (W[n] - VILA[n]) * i; bil.satt(p);
    L.armljud(K.pa ? Math.min(1, Math.hypot(K.vx, K.vz) / KRAN.fart + (K.fas ? .6 : 0)) : 0);

    if (K.org) flyttaFack(dt); else for (const f of bil.fack) { const u = f.userData; f.position.z += (u.z - f.position.z) * Math.min(1, dt * 7); u.studs = Math.max(0, u.studs - dt * 2); f.position.y = Math.sin(u.studs * Math.PI) ** 2 * .22; }
    // markören
    mark.visible = K.pa && K.in > .9 && K.fas !== 'tom'; let lage = null; kant.visible = false;
    if (mark.visible) {
      const q = K.kar ? punkt() : K, pa = q.x < 1.5, f = K.kar && over(), u = !K.kar && under(), ratt = f && f.userData.sort === K.kar.userData.sort;
      // Nästa kärl: det klon är över, annars samma som nyss, annars det närmaste
      if (!K.kar) { const st = kvar(); if (u) K.nasta = u; else if (!st.includes(K.nasta)) { K.nasta = null; let d = 99; for (const k of st) { const p = lokal(k), a = Math.hypot(p.x - K.x, p.z - K.z); if (a < d) { d = a; K.nasta = k; } } } } else K.nasta = null;
      const n = K.nasta, nara = n && Math.hypot(lokal(n).x - K.x, lokal(n).z - K.z) < 1.1;
      K.mh = (K.mh ?? .16) + ((pa ? 3.72 : .2) - (K.mh ?? .16)) * Math.min(1, dt * 16); mark.position.set(q.x, K.mh, q.z);
      mm.depthTest = !pa; /* på marken ligger ringen bakom kärlen, så att den inte ser ut att ha träffat */ mm.color.set(K.kar && f ? ratt ? 0x5dff8a : 0xff5a4a : 0xffffff); mark.visible = !u; // över ett kärl räcker den gröna konturen
      if (n) { kant.visible = true; n.getWorldPosition(kant.position); n.getWorldQuaternion(kant.quaternion); kant.userData.lock.rotation.x = n.userData.lock.rotation.x; kant.userData.farg(u ? 0x35e56b : 0xffffff); const d = document.getElementById('duk'); kant.userData.matt(d.clientWidth, d.clientHeight); }
      lage = K.kar ? ratt ? 'ratt' : 'bar' : u ? 'grepp' : null;
    }
    // Pilen pekar på nästa kärl. När kärlet hänger i klon pekar den på rätt fack: direkt vid första stoppet, sedan bara om det dröjer.
    K.bar = K.kar ? (K.bar || 0) + dt : 0; pil.visible = false;
    if (K.pa && K.in > .9 && K.fas !== 'tom') {
      const m = K.kar ? (K.nr === 1 || K.nyorg || K.bar > 5) && bil.fack.find(f => f.userData.sort === K.kar.userData.sort) : K.fas ? null : K.nasta;
      if (m) { m.getWorldPosition(pil.position); K.pilT = (K.pilT || 0) + dt; pil.position.y += (K.kar ? 3.85 : 1.75) + Math.abs(Math.sin(K.pilT * 3.6)) * .3; pil.rotation.y = K.pilT * 1.5; pil.visible = true; }
    }
    { let i = 0; if (K.pa) for (const k of vag.karl()) if (k.userData.tomd && !k.userData.flyg && k.userData.id.startsWith(K.plats + ':') && bockar[i]) { const b = bockar[i++]; k.getWorldPosition(b.position); b.position.y += 1.95; b.visible = true; } for (; i < bockar.length; i++) bockar[i].visible = false; }

    // skräp, flygande kärl och gåsen
    for (const q of skrap) if (q.o.visible) { q.t -= dt; q.v.y -= 11 * dt; q.o.position.addScaledVector(q.v, dt); q.o.rotation.x += dt * 7; q.o.rotation.z += dt * 5; if (q.o.position.y < q.golv) { if (q.golv > 1 || q.t < 0) q.o.visible = false; else { q.o.position.y = q.golv; q.v.set(0, 0, 0); } } if (q.t < -1.5) q.o.visible = false; }
    for (const k of vag.karl()) {
      const u = k.userData, y = u.flyg; if (!y) { if (u.vagg > 0) { u.vagg -= dt; k.rotation.z = Math.sin(u.vagg * 26) * u.vagg * .22; if (u.vagg <= 0) k.rotation.z = 0; } continue; }
      y.t += dt / .75; const t = Math.min(1, y.t); k.position.lerpVectors(y.p, u.hem.p, t); k.position.y += Math.sin(t * Math.PI) * y.h; Q1.setFromAxisAngle(UPP, u.hem.r); k.quaternion.slerpQuaternions(y.q, Q1, mjuk(t)); u.lock.rotation.x *= 1 - Math.min(1, dt * 5);
      if (t === 1) { u.flyg = null; k.position.copy(u.hem.p); k.rotation.set(0, u.hem.r, 0); u.lock.rotation.x = 0; u.vagg = .6; L.duns(); }
    }
    if (gaslage.k) { const k = gaslage.k, t = K.klocka * 5; const upp = Math.max(0, Math.sin(t * .5)); k.getWorldPosition(G1.position); G1.position.y += .25 + upp * .42; G1.rotation.set(0, Math.PI / 2 + Math.sin(t) * .4, 0); G1.visible = upp > .02; k.userData.lock.rotation.x = -upp * 1.1; k.rotation.z = upp > 0 ? 0 : Math.sin(t * 8) * .04; }
    else if (gaslage.flyr > 0) { gaslage.flyr -= dt; G1.visible = gaslage.flyr > 0; G1.position.addScaledVector(gaslage.v, dt); G1.rotation.y = 2.6; for (const w of G1.userData.vingar) w.rotation.z = w.userData.sida * Math.sin(gaslage.flyr * 34) * 1.1; }

    if (K.pa && K.in === 1) { if (K.klocka > 0 && !K.org) K.klocka -= dt; if (!K.fas && !K.kar && !aterstar().length) K.vantaUt += dt; else K.vantaUt = 0; }
    return lage;
  }
  const HP = new T.Vector3(0, -.98, 0), HQ = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -Math.PI / 2), UPP = new T.Vector3(0, 1, 0), Q1 = new T.Quaternion();
  const sluta = () => { if (K.kar) slapp(false); K.pa = false; K.fas = null; K.org = 0; K.ner = 0; if (gaslage.k) flyGas(true); };
  const nollstall = () => { K.flyt = K.bastaFlyt = 1; K.prick = 0; K.ringer = 0; const l = vag.sorterVid(1); bil.fack.forEach((f, i) => { f.userData.z = FACKZ[i]; f.userData.blir = f.userData.vagn = null; f.userData.satSort(l[i]); }); };
  return {gomMark: () => { mark.visible = false; }, finns, K, borja, sluta, tryck, uppdatera, kvar, nabar, lokal, tuta: () => flyGas(true), under, over, nollstall, aterstar};
}
