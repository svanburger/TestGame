// =====================================================================
//  INTRO – invigningen på kommunhusets trappa. Manuset ligger i TAGNINGAR
//  längst ner. Tryck på skärmen för nästa replik, eller hoppa över.
// =====================================================================
import * as T from 'three';
import {G} from './delar.js';
import {ljus, karl, SORTER} from './varld.js';
import {byggKuliss, gas, skynke as byggSkynke, vepa as byggVepa, bandet, slaIhop, lattKarl, lattBil, skuggdockor, TRAPPA} from './kuliss.js';
import {byggBil} from './bil.js';
import {laddaFigur, figur} from './figur.js';
import {TURER} from './turer.js';
import * as L from './ljud.js';

const duk = document.getElementById('duk');
const FOLK = [
  ['fax', 'Framåt Som Förr'], ['rosa', 'Invigningspartiet'], ['bo', 'Halva Listan'],
  ['viveka', 'Rondellpartiet'], ['brun', 'Förstudiepartiet'], ['lila', 'Bänkpartiet'], ['gron', 'Söndagspartiet'],
];
const KONF = 190;
const $ = id => document.getElementById(id), mjuk = k => k * k * (3 - 2 * k), slump = (a, b) => a + Math.random() * (b - a);
// Bilderna är komponerade för en telefon. På en surfplatta, som är högre, tas lite mer in så att ingen hamnar utanför.
const vidga = (fov, a, del = .55) => a > 2 ? fov : 2 * Math.atan(Math.tan(fov * Math.PI / 360) * (1 + (2.1 / a - 1) * del)) * 180 / Math.PI;
const PARTI = {fax: 'fax', rosa: 'rosa', bo: 'halva', viveka: 'rondell', brun: 'forstudie', lila: 'bank', gron: 'sondag'}; // figur → ljudfil
export const hamtaIntro = () => Promise.all([...FOLK.map(f => laddaFigur(f[0])), L.hamtaIntroljud(['kommunhuset', 'talat', 'sju', ...Object.values(PARTI), 'hall', 'glans', 'utreder', 'morgondag', 'karl', 'utan', 'dig', 'du', 'kudos', 'kudos-vad', 'kudos-hur', 'vag', 'borje', 'borje-sager'])]);

// val gör samma scen till en annan film: {manus, sorter, du, extra, kla}. Se filmer.js.
export function byggIntro(r, val = {}) {
  const s = new T.Scene(), kam = new T.PerspectiveCamera(32, 2, .3, 300), sol = ljus(r, s); sol.satTema(TURER[0]); sol.flytta(0); s.fog.near = 60; s.fog.far = 200;
  const kuliss = byggKuliss(s, {medAffischer: !val.manus}); // huset, torget och publiken ligger i kuliss.js
  const motljus = new T.DirectionalLight(0xfff0dc, 0); motljus.position.set(-3, 6, -8); motljus.target.position.set(0, 1, 5); s.add(motljus, motljus.target);
  const vepa = byggVepa(s);
  // folket
  const rad = FOLK.map(([n], i) => { const g = figur(s, n, (i - 3) * 1.5, TRAPPA.topp, -3.4 + (i === 3 ? .5 : Math.abs(i - 3) * -.08), 0); g.userData.namn = n; return g; }), vem = Object.fromEntries(rad.map(g => [g.userData.namn, g]));
  const du = figur(s, val.du || 'idris', 3.3, 0, 5.2, Math.PI - .25), gerd = figur(s, 'gerd', -3.6, 0, 5, Math.PI + .3), borje = figur(s, 'borje', -.8, 0, 4.2, 0), gass = [[-5.9, 6.2, 1.5], [-7.7, 6.7, 1.3], [7, 8, 3.6]].map(([x, z, ry]) => { const g = gas(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(1.1); g.traverse(o => { o.castShadow = false; }); s.add(g); return g; });
  const band = bandet(s);
  const sorter = val.sorter || SORTER, av = 1.4 * Math.min(1, 6.6 / sorter.length), karlen = sorter.map((t, i) => { const k = karl(t); k.position.set((i - (sorter.length - 1) / 2) * av, 0, .9); s.add(k); return k; });
  if (val.manus) karlen.forEach(lattKarl);
  // I introt står kärlen stilla, så då slås de ihop till en enda bit. I filmerna rör sig vart och ett.
  const karlrad = val.manus ? null : G(s); if (karlrad) { karlrad.add(...karlen); slaIhop(karlrad); }
  const visaKarl = v => { if (karlrad) karlrad.visible = v; else for (const k of karlen) k.visible = v; };
  const skynke = byggSkynke(s, karlen.map(k => k.position.x), (sorter.length - 1) * av + 1.3);
  borje.visible = false; const bilen = byggBil(s), lastbil = bilen.g; val.kla?.(bilen);
  const extra = Object.fromEntries(Object.entries(val.extra || {}).map(([n, [x, z, ry = 0, k = 1]]) => { const f = figur(s, n, x, 0, z, ry); f.scale.setScalar(k); f.userData.namn = n; return [n, f]; })); lastbil.position.set(-26, 0, 2.6); lastbil.rotation.y = Math.PI / 2;
  const konf = new T.InstancedMesh(new T.PlaneGeometry(.11, .17), new T.MeshBasicMaterial({side: T.DoubleSide}), KONF), kp = [], o = new T.Object3D(); konf.frustumCulled = false; konf.visible = false; s.add(konf);
  for (let i = 0; i < KONF; i++) { kp.push({x: slump(-8, 8), y: slump(6, 15), z: slump(-2, 7), v: slump(1.6, 3), r: slump(0, 9)}); konf.setColorAt(i, new T.Color([0xffb51f, 0x12665e, 0xe8518a, 0x2f8fe0, 0xfff6df][i % 5])); }

  // Skuggorna kommer från enkla dockor. Bara på valaffischerna kastar figuren sin egen skugga.
  const alltfolk = [...rad, du, gerd, borje, ...Object.values(extra)], skuggor = skuggdockor(s, kuliss.folk.plats), egenSkugga = (f, v) => f.traverse(o => { if (o.isMesh) o.castShadow = v; }); for (const f of alltfolk) egenSkugga(f, false);
  if (!val.manus) lattBil(lastbil);
  lastbil.visible = false;

  // Vart alla tittar: [sidled, luta]. null = som vanligt
  const alla = a => rad.forEach((g, i) => { g.userData.titta = a ? a[i] : null; });
  // En valaffisch visar bara ett parti: resten av torget göms och kommer tillbaka i nästa tagning
  let gomda = null, plats = null;
  const visaAffisch = n => {
    if (gomda) { for (const o of gomda) o.visible = true; vem[plats.n].position.copy(plats.p); egenSkugga(vem[plats.n], false); gomda = null; } kuliss.affisch?.visa(n); if (!n) return;
    const f = vem[n]; plats = {n, p: f.position.clone()}; gomda = s.children.filter(o => o.visible && !o.isLight && o !== f && o !== kuliss.affisch.rot); for (const o of gomda) o.visible = false; f.position.set(0, kuliss.affisch.rum[n].y || 0, 0); egenSkugga(f, true);
  };
  const S = {skynke: 0, band: 0, konf: 0, bil: 0};
  const nara = (n, x = 0, h = 0) => { const p = vem[n].position; return [[p.x + x * 1.6, 3.2 + h, p.z + 5.2], [p.x + x * .3, 3.12 + h, p.z], 23, 1]; }; // ettan: hela bredden ryms även på en surfplatta
  const hurra = () => { for (let i = 0; i < 16; i++) setTimeout(() => L.brus(.22, slump(700, 1700), .07, 1.1), i * 95 + slump(0, 50)); };

  // Kudosrutan i introt: räknaren och raderna som förklarar hur man får kudos
  const rakna = n => { $('film-tal').textContent = n; $('film-rader').textContent = ''; };
  const rad3 = (vad, hur, summa, fel) => { const e = document.createElement('li'); e.innerHTML = '<span></span><b></b>'; e.firstChild.textContent = vad; e.lastChild.textContent = hur; if (fel) e.className = 'fel'; $('film-rader').append(e); $('film-tal').textContent = summa; fel ? L.fel() : L.plopp(summa / 6); };

  // Manuset: vem, vad, vilken ljudfil (rost) och varifrån kameran tittar. Tagningen varar så länge rösten talar plus "paus", men minst "tid".
  // glad = 1: alla lyfter armarna och ser glada ut, fast de inte pratar
  // sen = [sekunder, gör], efter = [sekunder efter att rösten tystnat, gör]. "mot" = dit kameran glider under tagningen.
  const TAGNINGAR = val.manus ? val.manus({s, vem, rad, du, gerd, borje, gass, karlen, extra, S, alla, nara, hurra, vepa, konf, lastbil, skynke, band}) : [
    {tid: 3.6, rost: 'kommunhuset', vem: 'Fjärhälla', text: 'Kommunhuset, fem i lunch.', kam: [[0, 3.2, 20], [0, 12.6, -7], 36], mot: [[0, 4.2, 15.6], [0, 4.7, -5], 35]},
    {rost: 'talat', prat: 'viveka', vem: 'Viveka Rundlöf, kommunalråd', text: 'Fjärhällabor! Ni har talat. Och med ett halvt mandats marginal har vi hört er!', kam: nara('viveka', .6)},
    {rost: 'sju', prat: 'viveka', vem: 'Viveka', text: 'Vi är sju partier. Vi tycker olika om allt.', kam: [[-1.8, 3.3, 8.2], [0, 2.95, -3.4], 36], mot: [[1.6, 3.2, 7.6], [0, 2.95, -3.4], 36], gor: () => alla([[-.9, 0], [.8, -.1], [-.7, .1], [0, 0], [.9, 0], [-.8, -.15], [.9, .1]])},
    ...FOLK.map(([n, parti], i) => ({rost: PARTI[n], paus: .3, vem: `Parti ${i + 1} av 7`, text: parti, affisch: n, ...(({kam, mot}) => ({kam, mot}))(kuliss.affisch.rum[n]), gor: () => { alla(null); L.plopp(i * 2); }})),
    {rost: 'hall', paus: 2, prat: 'viveka', vem: 'Viveka', text: 'Men idag tittar vi åt samma håll!', kam: [[0, 3.2, 7.8], [0, 2.95, -3.4], 36], gor: () => alla([[.9, 0], [-.8, 0], [.6, .3], [0, 0], [-.9, -.2], [.9, 0], [-.6, .2]]), efter: [-.3, () => { alla([[-.7, 0], [-.7, 0], [-.7, 0], [-.7, 0], [-.7, 0], [-.7, 0], [.8, 0]]); L.plopp(4); }]},
    {rost: 'glans', prat: 'viveka', vem: 'Viveka', text: 'Fjärhälla ska tillbaka till sina glansdagar!', kam: nara('viveka', .5), gor: () => alla(null)},
    {rost: 'utreder', paus: 1.1, prat: 'brun', vem: 'Förstudiepartiet', text: 'Vi utreder när de var.', kam: nara('brun', .3)},
    {rost: 'morgondag', paus: 2.7, prat: 'viveka', vem: 'Viveka', text: 'Vi ska vinna Årets Morgondag! Och nyckeln till morgondagen är\u00a0…', kam: [[0, 2.9, 12], [0, 1.7, 0], 31], mot: [[0, 2.2, 10.2], [0, 1.06, 0], 31], gor: () => { du.visible = gerd.visible = false; }, efter: [-.1, () => { for (let i = 0; i < 34; i++) setTimeout(() => L.brus(.06, 330, .1 + i * .009, .8), i * 78); }]},
    {tid: 3.4, glad: 1, rost: 'karl', prat: 'viveka', vem: 'Viveka', text: '… fyra kärl!', kam: [[0, 2.2, 10.2], [0, 1.06, 0], 31], mot: [[0, 2.1, 9.6], [0, 1.04, 0], 31], gor: () => { S.skynke = .001; L.poangljud(true); }},
    {rost: 'utan', paus: .2, prat: 'viveka', vem: 'Viveka', text: 'Men vi klarar det inte utan er. Inte utan dig. Och framför allt inte utan\u00a0…', kam: [[-1, 2.3, 1.4], [-2.4, 1.3, 7], 34], mot: [[3.6, 1.95, 1.3], [3.3, 1.2, 5.2], 34], ljus: 1, gor: () => { du.visible = gerd.visible = true; }},
    {tid: 3.4, glad: 1, rost: 'dig', vem: 'Viveka', text: '… dig! Diplomerad kärlstrateg!', kam: [[3.8, 1.9, 1.3], [3.35, 1.42, 5.2], 34], mot: [[3.7, 1.8, 1.5], [3.35, 1.5, 5.2], 32], ljus: 1, gor: () => { S.konf = 1; konf.visible = true; L.poangljud(true); du.userData.titta = [.15, 0]; }, efter: [-.4, hurra]},
    {rost: 'du', paus: .5, vem: 'Det här är du', text: 'Första dagen på jobbet. 200 poäng på utbildningen, varav 15 i backning.', kam: [[3.7, 1.8, 1.5], [3.35, 1.4, 5.2], 33], mot: [[3.1, 2, 1.5], [3.4, 1.28, 5.2], 38], ljus: 1},
    {rost: 'kudos', prat: 'viveka', kudos: true, vem: 'Viveka', text: 'Och för varje kärl i rätt fack får du kudos!', kam: nara('viveka', -.4), gor: () => { alla(null); rakna(0); }, efter: [-.5, () => { rakna(10); L.poangljud(true); }]},
    {rost: 'kudos-vad', kudos: true, vem: 'Vad är kudos?', text: 'Kommunens sätt att säga tack, utan att det kostar något.', kam: [[-1.6, 3.2, 7.4], [-.2, 2.95, -3.4], 36], mot: [[1.6, 3.2, 7.2], [.2, 2.95, -3.4], 36], gor: () => alla([[.6, 0], [.4, 0], [.2, 0], [0, 0], [-.2, 0], [-.4, 0], [-.6, 0]])},
    {rost: 'kudos-hur', kudos: true, vem: 'Så får du kudos', text: 'Flera rätt i rad ger mer. Ett fel, och du börjar om från 10.', kam: [[-1, 2.2, 10.2], [-1, 1.06, 0], 31], mot: [[-1, 2.1, 9.8], [-1, 1.04, 0], 31], gor: () => { rakna(0); du.visible = gerd.visible = false; },
      steg: [[.2, () => rad3('Rätt fack', '+10', 10)], [1, () => rad3('Två i rad', '+20', 30)], [1.8, () => rad3('Tre i rad', '+30', 60)], [3.3, () => { rad3('Fel fack', 'Börja om från 10', 60, true); }]]},
    {tid: 6, glad: 1, rost: 'vag', vem: 'Rent Generellt AB', text: 'Upphandlat, godkänt och på väg.', kam: [[2, 3.4, 15], [-1.4, 2.5, -1], 38], mot: [[1.2, 3, 13.6], [-2, 2.35, -1], 38], gor: () => { du.visible = gerd.visible = true; S.band = .001; S.bil = .001; hurra(); L.duns(); for (let i = 0; i < 7; i++) setTimeout(() => L.ton(1050, .3, .05, 'sine'), i * 620); }, sen: [4.6, () => { L.duns(); L.skrammel(); }]},
    {rost: 'borje', paus: .3, vem: 'Det här är Börje', text: 'Han har kört sopbil i 49 år. Nu kör du. Börje sitter bredvid och har synpunkter.', kam: [[-.8, 1.7, 7.9], [-.7, 1.55, 4.2], 28], mot: [[0, 1.6, 8.8], [0, 1.5, 4.2], 28], gor: () => { borje.visible = true; borje.position.set(-.8, 0, 4.2); du.position.set(.8, 0, 4.2); du.rotation.y = -.15; borje.rotation.y = .1; du.userData.titta = [-.6, 0]; borje.userData.titta = [0, 0]; }},
    {rost: 'borje-sager', paus: .7, prat: 'borje', vem: 'Börje', text: 'Ja ha int sagt nå … än.', kam: [[-.2, 1.5, 8.1], [-.1, 1.6, 4.2], 26], mot: [[-.2, 1.5, 7.8], [-.1, 1.62, 4.2], 26], gor: () => { borje.userData.titta = [.35, 0]; }},
  ];
  let steg = [], nr = -1, talTill = 0, langd = 1, t = 0, tid = 0, klar = null, sen = null; const A = new T.Vector3(), C = new T.Vector3(), D = new T.Vector3(), E = new T.Vector3();
  function nasta() {
    nr++; t = 0; const g = TAGNINGAR[nr]; if (!g) return sluta(); visaAffisch(g.affisch); const d = g.rost ? L.prataIntro(g.rost) : 0; talTill = d || 1 + g.text.length * .058; langd = Math.max(g.tid || 0, talTill + (g.paus ?? .6)); sen = g.sen || (g.efter && [Math.max(.1, talTill + g.efter[0]), g.efter[1]]) || null; steg = [...(g.steg || [])]; $('film-kudos').hidden = !g.kudos; motljus.intensity = g.ljus ? 2.6 : 0; $('film-vem').textContent = g.vem; $('film-text').textContent = g.text; g.gor?.();
  }
  function sluta() { if (!klar) return; const k = klar; klar = null; L.tystna(); $('film').hidden = $('film-kudos').hidden = true; k(); s.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.isMesh) { o.geometry.dispose(); o.skeleton?.dispose(); if (o.material.map) { o.material.map.dispose(); o.material.dispose(); } } }); sol.sol.shadow.map?.dispose(); }
  return {
    s, kam, TAGNINGAR, lage: () => nr, langd: () => langd, get pa() { return !!klar; },
    // Ritar allt en gång bakom laddningsskärmen. Annars står bilden still på telefonen medan rösten redan pratar.
    varm: async () => {
      if (r.compileAsync) await Promise.race([r.compileAsync(s, kam).catch(() => {}), new Promise(f => setTimeout(f, 8000))]);
      const gomda = [], fria = []; s.traverse(q => { if (q.isLight) return; if (!q.visible) { gomda.push(q); q.visible = true; } if (q.frustumCulled) { fria.push(q); q.frustumCulled = false; } });
      const g = r.getContext(), vanta = () => g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); // att läsa en bildpunkt väntar tills allt verkligen är ritat
      r.render(s, kam); vanta(); for (const q of gomda) q.visible = false; for (const q of fria) q.frustumCulled = true;
      visaKarl(false); r.render(s, kam); vanta(); await new Promise(f => setTimeout(f, 80));
    },
    starta: slut => { klar = slut; $('film').hidden = false; nasta(); },
    tryck: () => { if (t > .35) nasta(); }, sluta,
    uppdatera(dt) {
      if (!klar) return; t += dt; tid += dt; let g = TAGNINGAR[nr]; if (sen && t > sen[0]) { sen[1](); sen = null; } while (steg.length && t > steg[0][0]) steg.shift()[1](); if (t > langd) { nasta(); if (!klar) return; g = TAGNINGAR[nr]; }
      const k = mjuk(Math.min(1, t / langd)), m = g.mot || g.kam; A.set(...g.kam[0]).lerp(C.set(...m[0]), k); D.set(...g.kam[1]).lerp(E.set(...m[1]), k); kam.position.copy(A); kam.lookAt(D); kam.aspect = duk.clientWidth / duk.clientHeight; kam.fov = vidga(g.kam[2] + (m[2] - g.kam[2]) * k, kam.aspect, g.kam[3]); kam.updateProjectionMatrix();
      kuliss.uppdatera(tid, S.konf || S.hopp); for (const f of rad) if (f.visible) f.userData.liv(tid, (g.prat === 'alla' || g.prat === f.userData.namn) && t < talTill); borje.userData.liv(tid, (g.prat === 'alla' || g.prat === 'borje') && t < talTill); for (const [n, f] of Object.entries(extra)) { f.userData.liv(tid, (g.prat === n || g.prat === 'alla') && t < talTill); f.position.y = (f.userData.uppe || 0) + (S.hopp ? Math.abs(Math.sin(tid * 5 + f.position.x * 2)) * .16 : 0); } g.varje?.(dt, t, tid); for (const f of [du, gerd]) { f.userData.liv(tid, (g.prat === 'alla' || g.prat === (f === gerd ? 'gerd' : 'du')) && t < talTill); f.position.y = S.konf || S.hopp ? Math.abs(Math.sin(tid * 6 + f.position.x)) * .14 : 0; }
      for (const f of alltfolk) f.userData.glad = g.affisch || g.glad || S.hopp ? 1 : 0; // lyfter gesten även för den som inte pratar
      if (!g.affisch) { const ser = D.z > A.z; kuliss.folk.visa(ser); skuggor(alltfolk, ser, val.manus && karlen[0].visible ? karlen : []); } // publiken ritas bara när kameran kan se den
      if (!g.affisch) visaKarl(!!S.skynke || !skynke.visible); // under skynket behöver kärlen inte ritas
      gass.forEach((q, i) => { q.position.y = S.konf ? Math.abs(Math.sin(tid * 9 + i)) * .18 : 0; });
      if (S.skynke && skynke.visible) { S.skynke += dt; const q = S.skynke; skynke.position.set(-q * q * 9, q * 5.5, .9 + q * 1.5); skynke.rotation.z = q * 1.1; skynke.scale.set(1 - q * .25, 1 + q * .4, 1); if (q > 1.5) skynke.visible = false; }
      if (S.band) { S.band += dt; band.forEach((b, i) => { const q = Math.min(1, S.band * 1.6); b.rotation.z = (i ? 1 : -1) * q * q * 1.4; b.scale.x = 1 - q * .84; }); vepa.rotation.z = Math.min(.13, Math.max(0, S.band - .6) * .5); }
      if (S.bil) { lastbil.visible = true; S.bil += dt; lastbil.position.x = -26 + mjuk(Math.min(1, S.bil / 4.6)) * 18.5; }
      if (S.konf) { kp.forEach((q, i) => { q.y -= q.v * dt; if (q.y < .03) q.y = .03; o.position.set(q.x + Math.sin(tid * 2 + q.r) * .3, q.y, q.z); if (q.y > .05) o.rotation.set(tid * 3 + q.r, tid * 2, q.r); else o.rotation.set(-Math.PI / 2, 0, q.r); o.scale.setScalar(Math.min(1, Math.max(0, o.position.distanceTo(kam.position) - 1.3) * .7)); o.updateMatrix(); konf.setMatrixAt(i, o.matrix); }); konf.instanceMatrix.needsUpdate = true; }
    },
  };
}
