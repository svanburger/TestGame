// =====================================================================
//  INTRO – invigningen på kommunhusets trappa. Manuset ligger i TAGNINGAR
//  längst ner. Tryck på skärmen för nästa replik, eller hoppa över.
// =====================================================================
import * as T from 'three';
import {M, box, cyl, add, G, F, skylt, bak} from './delar.js';
import {ljus, karl, gas, SORTER} from './varld.js';
import {byggBil} from './bil.js';
import {laddaFigur, figur} from './figur.js';
import {TURER} from './turer.js';
import * as L from './ljud.js';

const duk = document.getElementById('duk');
const FOLK = [
  ['fax', 'Framåt Som Förr'], ['rosa', 'Invigningspartiet'], ['bo', 'Halva Listan'],
  ['viveka', 'Rondellpartiet'], ['brun', 'Förstudiepartiet'], ['lila', 'Bänkpartiet'], ['gron', 'Söndagspartiet'],
];
const $ = id => document.getElementById(id), mjuk = k => k * k * (3 - 2 * k), slump = (a, b) => a + Math.random() * (b - a);
const PARTI = {fax: 'fax', rosa: 'rosa', bo: 'halva', viveka: 'rondell', brun: 'forstudie', lila: 'bank', gron: 'sondag'}; // figur → ljudfil
export const hamtaIntro = () => Promise.all([...FOLK.map(f => laddaFigur(f[0])), L.hamtaIntroljud(['kommunhuset', 'talat', 'sju', ...Object.values(PARTI), 'hall', 'glans', 'utreder', 'morgondag', 'karl', 'utan', 'dig', 'du', 'kudos', 'kudos-vad', 'kudos-hur', 'vag', 'borje', 'borje-sager'])]);

// val gör samma scen till en annan film: {manus, sorter, du, extra, kla}. Se filmer.js.
export function byggIntro(r, val = {}) {
  const s = new T.Scene(), kam = new T.PerspectiveCamera(32, 2, .3, 300), sol = ljus(r, s), fasta = G(null); sol.satTema(TURER[0]); sol.flytta(0); s.fog.near = 60; s.fog.far = 200;
  // kommunhuset
  const kant = M(0xd9c8a8), puts = M(0xfbf6ea), f = fasta; add(f, new T.PlaneGeometry(120, 120), M(0xb9ab98), 0, 0, 0, -Math.PI / 2);
  for (let i = 0; i < 4; i++) box(f, 18 - i, .4, 5 - i * .8, .05, kant, 0, .2 + i * .38, -3.6 - i * .5); box(f, 26, 11, 2, .1, M(0xe9b45c), 0, 6, -8); box(f, 27, .5, 2.8, .1, puts, 0, 11.6, -7.8);
  for (const q of [-9, -5.4, 5.4, 9]) for (const y of [4.7, 9.1]) { box(f, 2.1, y > 5 ? 2.2 : 3, .3, .06, puts, q, y, -6.95); box(f, 1.7, y > 5 ? 1.8 : 2.6, .3, .04, M(0x35505c, {roughness: .1, metalness: .3}), q, y, -6.88); }
  for (const q of [-3.6, -1.8, 1.8, 3.6]) cyl(f, .32, .36, 6, puts, q, 4.3, -6.1); box(f, 9, .8, 2.2, .1, puts, 0, 7.6, -6.3); box(f, 2.6, 4, .3, .05, M(0x5a3a28), 0, 3.4, -6.9);
  for (const q of [-13, -9.4, 9.4, 13]) { cyl(f, .28, .36, 2.6, M(0x6d4a30), q, 1.3, -1.5); add(f, new T.IcosahedronGeometry(1.7, 2), M(q % 2 ? 0x7da544 : 0xd08a2c, {roughness: 1}), q, 3.7, -1.5); }
  // torget bakom publiken: syns när kameran vänder sig om
  for (let i = 0; i < 9; i++) { const x = -32 + i * 8; cyl(f, .4, .5, 4, M(0x6d4a30), x, 2, 27 + i % 2 * 3); add(f, new T.IcosahedronGeometry(3.2, 2), M([0x7da544, 0xd08a2c, 0x5f8f3c][i % 3], {roughness: 1}), x, 6, 27 + i % 2 * 3); }
  for (const [x, c] of [[-22, 0xb5493a], [-7, 0xe9dfc8], [9, 0x5d8f9a], [24, 0xd9a441]]) { box(f, 9, 6, 6, .1, M(c), x, 3, 38); const t = add(f, new T.CylinderGeometry(.01, 5.4, 3, 4, 1), M(0x4a4e58), x, 7.5, 38, 0, Math.PI / 4); t.scale.z = .8; for (const q of [-2.4, 0, 2.4]) box(f, 1.2, 1.6, .2, .04, M(0x35505c), x + q, 3.4, 34.95); }
  box(f, 70, 1.1, 1, .3, M(0x4c7d3a, {roughness: 1}), 0, .5, 23); bak(f); s.add(f);
  const motljus = new T.DirectionalLight(0xfff0dc, 0); motljus.position.set(-3, 6, -8); motljus.target.position.set(0, 1, 5); s.add(motljus, motljus.target);
  skylt(s, 8.4, .7, (c, w, h) => { c.fillStyle = '#8a5a1c'; F(c, 120); c.textAlign = 'center'; c.fillText('FJÄRHÄLLA KOMMUNHUS', w / 2, h * .74); }, 0, 7.62, -5.16);
  const vepa = G(s, 0, 6.05, -4.9); skylt(vepa, 7.6, 1.2, (c, w, h) => { c.fillStyle = '#12665e'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 40); c.fill(); c.fillStyle = '#fff6df'; F(c, 134); c.textAlign = 'center'; c.fillText('Närmare än du tror', w / 2, h * .63, w * .92); }, 0, 0, 0);
  // folket
  const rad = FOLK.map(([n], i) => { const g = figur(s, n, (i - 3) * 1.5, 1.55, -3.4 + (i === 3 ? .5 : Math.abs(i - 3) * -.08), 0); g.userData.namn = n; return g; }), vem = Object.fromEntries(rad.map(g => [g.userData.namn, g]));
  const du = figur(s, val.du || 'idris', 3.3, 0, 5.2, Math.PI - .25), gerd = figur(s, 'gerd', -3.6, 0, 5, Math.PI + .3), borje = figur(s, 'borje', -.8, 0, 4.2, 0), gass = [-5, 4.5, 5.4].map((x, i) => { const g = gas(); g.position.set(x, 0, 5.6 + i % 2 * .5); g.rotation.y = Math.PI + (i - 1) * .3; g.scale.setScalar(1.1); s.add(g); return g; });
  const band = [-1, 1].map(q => { const g = G(s, q * 5.75, 2.25, -1.6); box(g, 5.75, .3, .05, .02, M(0xd42f3c, {roughness: .35}), -q * 2.875, 0, 0); return g; });
  const sorter = val.sorter || SORTER, bredd = sorter.length / 4, av = 1.4 * Math.min(1, 6.6 / sorter.length), karlen = sorter.map((t, i) => { const k = karl(t); k.position.set((i - (sorter.length - 1) / 2) * av, 0, .9); s.add(k); return k; });
  const skynke = G(s, 0, 0, .9); { const m = M(0x12665e, {roughness: .75}); box(skynke, 6.1, 1.55, 1.35, .22, m, 0, .82, 0); for (let i = 0; i < 13; i++) cyl(skynke, .13, .2, 1.4, m, -3 + i * .5, .72, .66); box(skynke, 6.3, .14, 1.6, .06, M(0xffb51f), 0, .1, 0); bak(skynke); skynke.scale.x = bredd * av / 1.4; }
  borje.visible = false; const bilen = byggBil(s), lastbil = bilen.g; val.kla?.(bilen);
  const extra = Object.fromEntries(Object.entries(val.extra || {}).map(([n, [x, z, ry = 0, k = 1]]) => { const f = figur(s, n, x, 0, z, ry); f.scale.setScalar(k); f.userData.namn = n; return [n, f]; })); lastbil.position.set(-26, 0, 2.6); lastbil.rotation.y = Math.PI / 2;
  const konf = new T.InstancedMesh(new T.PlaneGeometry(.13, .2), new T.MeshBasicMaterial({side: T.DoubleSide}), 130), kp = [], o = new T.Object3D(); konf.frustumCulled = false; konf.visible = false; s.add(konf);
  for (let i = 0; i < 130; i++) { kp.push({x: slump(-8, 8), y: slump(6, 15), z: slump(-2, 7), v: slump(1.6, 3), r: slump(0, 9)}); konf.setColorAt(i, new T.Color([0xffb51f, 0x12665e, 0xe8518a, 0x2f8fe0, 0xfff6df][i % 5])); }

  // Vart alla tittar: [sidled, luta]. null = som vanligt
  const alla = a => rad.forEach((g, i) => { g.userData.titta = a ? a[i] : null; });
  const S = {skynke: 0, band: 0, konf: 0, bil: 0};
  const nara = (n, x = 0, h = 0) => { const p = vem[n].position; return [[p.x + x, 3.35 + h, p.z + 5.2], [p.x, 3.15 + h, p.z], 30]; };
  const hurra = () => { for (let i = 0; i < 16; i++) setTimeout(() => L.brus(.22, slump(700, 1700), .07, 1.1), i * 95 + slump(0, 50)); };

  // Kudosrutan i introt: räknaren och raderna som förklarar hur man får kudos
  const rakna = n => { $('film-tal').textContent = n; $('film-rader').textContent = ''; };
  const rad3 = (vad, hur, summa, fel) => { const e = document.createElement('li'); e.innerHTML = '<span></span><b></b>'; e.firstChild.textContent = vad; e.lastChild.textContent = hur; if (fel) e.className = 'fel'; $('film-rader').append(e); $('film-tal').textContent = summa; fel ? L.fel() : L.plopp(summa / 6); };

  // Manuset: vem, vad, vilken ljudfil (rost) och varifrån kameran tittar. Tagningen varar så länge rösten talar plus "paus", men minst "tid".
  // sen = [sekunder, gör], efter = [sekunder efter att rösten tystnat, gör]. "mot" = dit kameran glider under tagningen.
  const TAGNINGAR = val.manus ? val.manus({s, vem, rad, du, gerd, borje, gass, karlen, extra, S, alla, nara, hurra, vepa, konf, lastbil, skynke, band}) : [
    {tid: 3.6, rost: 'kommunhuset', vem: 'Fjärhälla', text: 'Kommunhuset, fem i lunch.', kam: [[0, 6.2, 21], [0, 5.4, -4], 34], mot: [[0, 4.4, 15], [0, 4, -4], 34]},
    {rost: 'talat', prat: 'viveka', vem: 'Viveka Rundlöf, kommunalråd', text: 'Fjärhällabor! Ni har talat. Och med ett halvt mandats marginal har vi hört er!', kam: nara('viveka', .5)},
    {rost: 'sju', prat: 'viveka', vem: 'Viveka', text: 'Vi är sju partier. Vi tycker olika om allt.', kam: [[-1.2, 3.6, 11], [0, 3, -3], 34], mot: [[1.2, 3.6, 10], [0, 3, -3], 34], gor: () => alla([[-.9, 0], [.8, -.1], [-.7, .1], [0, 0], [.9, 0], [-.8, -.15], [.9, .1]])},
    ...FOLK.map(([n, parti], i) => ({rost: PARTI[n], paus: .3, vem: `Parti ${i + 1} av 7`, text: parti, kam: nara(n, -.35), mot: nara(n, .35), gor: () => { alla(null); L.plopp(i * 2); }})),
    {rost: 'hall', paus: 2, prat: 'viveka', vem: 'Viveka', text: 'Men idag tittar vi åt samma håll!', kam: [[0, 3.5, 9.6], [0, 3, -3], 36], gor: () => alla([[.9, 0], [-.8, 0], [.6, .3], [0, 0], [-.9, -.2], [.9, 0], [-.6, .2]]), efter: [-.3, () => { alla([[-.7, 0], [-.7, 0], [-.7, 0], [-.7, 0], [-.7, 0], [-.7, 0], [.8, 0]]); L.plopp(4); }]},
    {rost: 'glans', prat: 'viveka', vem: 'Viveka', text: 'Fjärhälla ska tillbaka till sina glansdagar!', kam: nara('viveka', -.4), gor: () => alla(null)},
    {rost: 'utreder', paus: 1.1, prat: 'brun', vem: 'Förstudiepartiet', text: 'Vi utreder när de var.', kam: nara('brun', .3)},
    {rost: 'morgondag', paus: 2.7, prat: 'viveka', vem: 'Viveka', text: 'Vi ska vinna Årets Morgondag! Och nyckeln till morgondagen är\u00a0…', kam: [[0, 3.2, 10.5], [0, 2, -1], 32], mot: [[0, 2.4, 7.6], [0, 1.4, 0], 32], efter: [-.1, () => { for (let i = 0; i < 34; i++) setTimeout(() => L.brus(.06, 330, .1 + i * .009, .8), i * 78); }]},
    {tid: 3.4, rost: 'karl', prat: 'viveka', vem: 'Viveka', text: '… fyra kärl!', kam: [[0, 2.2, 7.8], [0, 1.2, 0], 34], mot: [[0, 1.9, 7], [0, 1, 0], 34], gor: () => { S.skynke = .001; L.poangljud(true); }},
    {rost: 'utan', paus: .2, prat: 'viveka', vem: 'Viveka', text: 'Men vi klarar det inte utan er. Inte utan dig. Och framför allt inte utan\u00a0…', kam: [[-4.6, 2.3, 1.2], [-3.4, 1.5, 5.2], 38], mot: [[2.1, 2.2, 1.6], [3.1, 1.6, 5.2], 36], ljus: 1},
    {tid: 3.4, rost: 'dig', vem: 'Viveka', text: '… dig! Diplomerad kärlstrateg!', kam: [[2.7, 1.95, 1.4], [3.25, 1.6, 5.2], 32], mot: [[2.8, 1.9, 2.2], [3.25, 1.68, 5.2], 30], ljus: 1, gor: () => { S.konf = 1; konf.visible = true; L.poangljud(true); du.userData.titta = [.15, 0]; }, efter: [-.4, hurra]},
    {rost: 'du', paus: .5, vem: 'Det här är du', text: 'Första dagen på jobbet. 200 poäng på utbildningen, varav 15 i backning.', kam: [[2.8, 1.9, 2.2], [3.25, 1.68, 5.2], 30], mot: [[2.6, 2, .6], [3.25, 1.45, 5.2], 32], ljus: 1},
    {rost: 'kudos', prat: 'viveka', kudos: true, vem: 'Viveka', text: 'Och för varje kärl i rätt fack får du kudos!', kam: nara('viveka', .5), gor: () => { alla(null); rakna(0); }, efter: [-.5, () => { rakna(10); L.poangljud(true); }]},
    {rost: 'kudos-vad', kudos: true, vem: 'Vad är kudos?', text: 'Kommunens sätt att säga tack, utan att det kostar något.', kam: [[-1.4, 3.5, 7.6], [-.6, 3, -3], 34], mot: [[1.4, 3.5, 7.2], [.6, 3, -3], 34], gor: () => alla([[.6, 0], [.4, 0], [.2, 0], [0, 0], [-.2, 0], [-.4, 0], [-.6, 0]])},
    {rost: 'kudos-hur', kudos: true, vem: 'Så får du kudos', text: 'Flera rätt i rad ger mer. Ett fel, och du börjar om från 10.', kam: [[0, 2.3, 7.4], [0, 1, 0], 34], mot: [[0, 2, 6.8], [0, .95, 0], 34], gor: () => rakna(0),
      steg: [[.2, () => rad3('Rätt fack', '+10', 10)], [1, () => rad3('Två i rad', '+20', 30)], [1.8, () => rad3('Tre i rad', '+30', 60)], [3.3, () => { rad3('Fel fack', 'Börja om från 10', 60, true); }]]},
    {tid: 6, rost: 'vag', vem: 'Rent Generellt AB', text: 'Upphandlat, godkänt och på väg.', kam: [[1.5, 3.4, 15], [-1.5, 2, 0], 38], mot: [[1, 3.2, 14], [-2, 2, 0], 38], gor: () => { S.band = .001; S.bil = .001; hurra(); L.duns(); for (let i = 0; i < 7; i++) setTimeout(() => L.ton(1050, .3, .05, 'sine'), i * 620); }, sen: [4.6, () => { L.duns(); L.skrammel(); }]},
    {rost: 'borje', paus: .3, vem: 'Det här är Börje', text: 'Han har kört sopbil i 49 år. Nu kör du. Börje sitter bredvid och har synpunkter.', kam: [[-.9, 1.9, 7.6], [-.8, 1.6, 4.2], 28], mot: [[0, 2, 9.6], [0, 1.45, 4.2], 28], gor: () => { borje.visible = true; borje.position.set(-.8, 0, 4.2); du.position.set(.8, 0, 4.2); du.rotation.y = -.15; borje.rotation.y = .1; du.userData.titta = [-.6, 0]; borje.userData.titta = [0, 0]; }},
    {rost: 'borje-sager', paus: .7, prat: 'borje', vem: 'Börje', text: 'Ja ha int sagt nå … än.', kam: [[-.3, 1.9, 7.4], [-.65, 1.65, 4.2], 26], mot: [[-.3, 1.9, 7], [-.65, 1.65, 4.2], 26], gor: () => { borje.userData.titta = [.35, 0]; }},
  ];
  let steg = [], nr = -1, talTill = 0, langd = 1, t = 0, tid = 0, klar = null, sen = null; const A = new T.Vector3(), C = new T.Vector3(), D = new T.Vector3(), E = new T.Vector3();
  function nasta() {
    nr++; t = 0; const g = TAGNINGAR[nr]; if (!g) return sluta(); const d = g.rost ? L.prataIntro(g.rost) : 0; talTill = d || 1 + g.text.length * .058; langd = Math.max(g.tid || 0, talTill + (g.paus ?? .6)); sen = g.sen || (g.efter && [Math.max(.1, talTill + g.efter[0]), g.efter[1]]) || null; steg = [...(g.steg || [])]; $('film-kudos').hidden = !g.kudos; motljus.intensity = g.ljus ? 2.6 : 0; $('film-vem').textContent = g.vem; $('film-text').textContent = g.text; g.gor?.();
  }
  function sluta() { if (!klar) return; const k = klar; klar = null; L.tystna(); $('film').hidden = $('film-kudos').hidden = true; k(); s.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); } }); sol.sol.shadow.map?.dispose(); }
  return {
    s, kam, TAGNINGAR, lage: () => nr, langd: () => langd, get pa() { return !!klar; },
    starta: slut => { klar = slut; $('film').hidden = false; nasta(); },
    tryck: () => { if (t > .35) nasta(); }, sluta,
    uppdatera(dt) {
      if (!klar) return; t += dt; tid += dt; let g = TAGNINGAR[nr]; if (sen && t > sen[0]) { sen[1](); sen = null; } while (steg.length && t > steg[0][0]) steg.shift()[1](); if (t > langd) { nasta(); if (!klar) return; g = TAGNINGAR[nr]; }
      const k = mjuk(Math.min(1, t / langd)), m = g.mot || g.kam; A.set(...g.kam[0]).lerp(C.set(...m[0]), k); D.set(...g.kam[1]).lerp(E.set(...m[1]), k); kam.position.copy(A); kam.lookAt(D); kam.fov = g.kam[2] + (m[2] - g.kam[2]) * k; kam.aspect = duk.clientWidth / duk.clientHeight; kam.updateProjectionMatrix();
      for (const f of rad) f.userData.liv(tid, (g.prat === 'alla' || g.prat === f.userData.namn) && t < talTill); borje.userData.liv(tid, (g.prat === 'alla' || g.prat === 'borje') && t < talTill); for (const [n, f] of Object.entries(extra)) { f.userData.liv(tid, (g.prat === n || g.prat === 'alla') && t < talTill); f.position.y = (f.userData.uppe || 0) + (S.hopp ? Math.abs(Math.sin(tid * 5 + f.position.x * 2)) * .16 : 0); } g.varje?.(dt, t, tid); for (const f of [du, gerd]) { f.userData.liv(tid, (g.prat === 'alla' || g.prat === (f === gerd ? 'gerd' : 'du')) && t < talTill); f.position.y = S.konf || S.hopp ? Math.abs(Math.sin(tid * 6 + f.position.x)) * .14 : 0; }
      gass.forEach((q, i) => { q.position.y = S.konf ? Math.abs(Math.sin(tid * 9 + i)) * .18 : 0; });
      if (S.skynke && skynke.visible) { S.skynke += dt; const q = S.skynke; skynke.position.set(-q * q * 9, q * 5.5, .9 + q * 1.5); skynke.rotation.z = q * 1.1; skynke.scale.set((1 - q * .25) * bredd * av / 1.4, 1 + q * .4, 1); if (q > 1.5) skynke.visible = false; }
      if (S.band) { S.band += dt; band.forEach((b, i) => { const q = Math.min(1, S.band * 1.6); b.rotation.z = (i ? 1 : -1) * q * q * 1.45; b.scale.x = 1 - q * .72; }); vepa.rotation.z = Math.min(.16, Math.max(0, S.band - .6) * .5); }
      if (S.bil) { S.bil += dt; lastbil.position.x = -26 + mjuk(Math.min(1, S.bil / 4.6)) * 18.5; }
      if (S.konf) { kp.forEach((q, i) => { q.y -= q.v * dt; if (q.y < .03) q.y = .03; o.position.set(q.x + Math.sin(tid * 2 + q.r) * .3, q.y, q.z); if (q.y > .05) o.rotation.set(tid * 3 + q.r, tid * 2, q.r); else o.rotation.set(-Math.PI / 2, 0, q.r); o.updateMatrix(); konf.setMatrixAt(i, o.matrix); }); konf.instanceMatrix.needsUpdate = true; }
    },
  };
}
