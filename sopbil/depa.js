// =====================================================================
//  DEPÅN – här handlar man verktyg för kudos och pynt för pant, väljer
//  vem man är och ser sina diplom. Det är samma bil som på gatan, så
//  den ser likadan ut ute. Upphandlingen sker också här.
// =====================================================================
import * as T from 'three';
import {M, lack, krom, stal, svart, add, box, cyl, klot, G, F, skylt, bak} from './delar.js';
import {ljus, karl} from './varld.js';
import {ALLA, NAMN, handelse} from './sorter.js';
import {VERKTYG, verktygspris, LACK, MONSTER, TUTOR, TAK, MARKEN, MAXMARKEN, FIGURER, RUTINER, DIPLOM, MILSTOLPAR, bolag} from './affar.js';
import {markeIkon, monsterbild} from './pynt.js';
import {DELAR, gorMarke} from './bil.js';
import {laddaFigur, figur} from './figur.js';
import {TURER} from './turer.js';
import {text, vem, ROSTNAMN} from './manus.js';
import * as L from './ljud.js';

const $ = id => document.getElementById(id), klam = (v, a, b) => Math.min(b, Math.max(a, v)), mjuk = k => k * k * (3 - 2 * k);
const el = (t, o = {}, ...b) => { const e = Object.assign(document.createElement(t), o); e.append(...b); return e; };
const hex = h => '#' + h.toString(16).padStart(6, '0');
const FLIKAR = [['verktyg', '🔧', 'Verktyg'], ['lack', '🎨', 'Lack'], ['marken', '⭐', 'Märken'], ['tuta', '📯', 'Tuta'], ['tak', '👑', 'Tak'], ['figur', '🧑', 'Vem kör'], ['diplom', '🏅', 'Diplom']];

// framsteg() = spelarens sparade framsteg, kla() = ta på bilen det som är valt, narStangd = när man går ut igen
export function byggDepa({r, bil, framsteg, spara, kla, bytFigur, tutTyp}) {
  let s = null, kam, plan, sol, figurer = {}, visad = null, hylla, flik = 'verktyg', pa = false, tid = 0, hem = null, narStangd = null, vrid = -.42, mal = -.42, dra = null, studs = 0, scen = null, talTill = 0, vantar = false;
  const straleR = new T.Raycaster(), v2 = new T.Vector2(), v3 = new T.Vector3(), m4 = new T.Matrix4();

  // ---------- rummet ----------
  function byggRum() {
    s = new T.Scene(); kam = new T.PerspectiveCamera(34, 2, .3, 200); sol = ljus(r, s); sol.satTema(TURER[0]); sol.sol.position.set(9, 17, 19); sol.sol.target.position.set(0, 1, 0); s.fog.near = 60; s.fog.far = 160;
    const g = G(null), vagg = M(0x2f7f76), list = M(0xf6efdf), golv = M(0xb4aca0, {roughness: .55}), tra = M(0xb98a52); const go = add(g, new T.PlaneGeometry(110, 60), golv, 0, 0, 4, -Math.PI / 2); go.castShadow = false;
    box(g, 100, 20, .4, .05, vagg, 0, 10, -6); box(g, 100, 1.3, .5, .05, list, 0, .65, -5.95); for (let i = -24; i <= 24; i++) box(g, .12, 18, .1, .03, M(0x276c64), i * 2, 10.2, -5.76);
    box(g, 100, .3, .6, .05, list, 0, 8.2, -5.9); for (let i = -9; i <= 9; i++) { box(g, .3, .4, 12, .05, stal, i * 4.4, 9, 0); }
    // verktygsvägg, hylla och fikahörna
    box(g, 4.4, 2.4, .12, .05, tra, -4.6, 5.2, -5.65); for (let i = 0; i < 6; i++) { const x = -6.3 + i * .68, f = [0xd8352c, 0x2f8fe0, 0xffcf3f][i % 3]; box(g, .12, .8, .08, .03, i % 2 ? krom : stal, x, 5.5, -5.5); box(g, .18, .55, .12, .05, lack(f), x, 4.75, -5.5); }
    box(g, 17, .16, 1.3, .04, tra, 3, 3.05, -5.1); for (const x of [-4.6, .3, 5.2, 10.8]) box(g, .12, .8, .9, .03, stal, x, 2.65, -5.3);
    box(g, 1.6, .1, 1, .04, tra, -7.6, 1.05, -3.9); for (const [x, z] of [[-.7, -.4], [.7, -.4], [-.7, .4], [.7, .4]]) cyl(g, .05, .05, 1, stal, -7.6 + x, .5, -3.9 + z); cyl(g, .13, .13, .5, lack(0xd8352c), -7.9, 1.36, -3.9); cyl(g, .1, .08, .17, list, -7.35, 1.2, -3.7); klot(g, .1, tra, -7.1, 1.15, -4.1).scale.set(1.4, .7, 1);
    for (let i = 0; i < 3; i++) { add(g, new T.TorusGeometry(.56, .25, 12, 26), M(0x202226), 8.4, .28 + i * .5, -3.8, Math.PI / 2); }
    cyl(g, 5.6, 5.6, .06, M(0x8f887d, {roughness: .4}), 0, .03, 0).castShadow = false; const ring = add(g, new T.RingGeometry(5.3, 5.5, 64), M(0xffb51f), 0, .068, 0, -Math.PI / 2); ring.castShadow = false; bak(g); s.add(g);
    skylt(s, 5.2, 1, (c, w, h) => { c.fillStyle = '#fff6df'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 30); c.fill(); c.fillStyle = '#12665e'; c.textAlign = 'center'; F(c, h * .5); c.fillText('DEPÅN', w / 2, h * .54); F(c, h * .2, 500); c.fillText('Här står bilen. Enligt beslut.', w / 2, h * .82); }, -4.6, 7.1, -5.6);
    skylt(s, 3.6, 1.7, (c, w, h) => { c.fillStyle = '#ffcf3f'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 20); c.fill(); c.fillStyle = '#3c2700'; c.textAlign = 'center'; F(c, h * .2); c.fillText('DAGAR UTAN MÖTE', w / 2, h * .3); F(c, h * .5); c.fillText('0', w / 2, h * .82); }, 6.4, 5.6, -5.55);
    hylla = G(s, 0, 3.13, -5); plan = G(s);
  }
  // Kärlen man har låst upp står på hyllan. De andra är övertäckta.
  function fyllHylla(f) {
    hylla.clear(); ALLA.forEach((t, i) => { const x = -4.2 + i * 1.75; if (i < 4 + f.nya) { const k = karl(t); k.position.x = x; k.rotation.y = -.2; hylla.add(k); } else { const g = G(hylla, x); box(g, 1.1, 1.6, 1, .28, M(0x55706c, {roughness: .9}), 0, .8, 0); skylt(g, .8, .8, (c, w) => { c.fillStyle = '#f6efdf'; F(c, w * .85); c.textAlign = 'center'; c.fillText('?', w / 2, w * .8); }, 0, .85, .53); } });
    for (const o of [...plan.children]) if (o.userData.minne) plan.remove(o);
    if (f.antal.karl >= 100) { const g = G(plan, 7.2, 0, -3); g.userData.minne = true; const k = karl('rest'), gu = new T.MeshStandardMaterial({color: 0xe8b52e, metalness: .85, roughness: .25}); k.traverse(o => { if (o.isMesh && !o.material.map) { o.material = gu; } }); k.position.y = .7; box(g, 1.5, .7, 1.5, .06, svart, 0, .35, 0); g.add(k); }
    if (f.antal.karl >= 500) statyn(-10.2, 1); if (f.antal.karl >= 1000) statyn(-8.6, .45);
  }
  // Statyn man får vid 500 kärl föreställer någon helt annan
  async function statyn(x, k) { await laddaFigur('bo').catch(() => {}); const g = G(plan, x, 0, -3.6, .4); g.userData.minne = true; const br = new T.MeshStandardMaterial({color: 0x9a6a3a, metalness: .8, roughness: .4}); box(g, 1.8 * k, 1.2 * k, 1.8 * k, .05, M(0xb8b2a8), 0, .6 * k, 0); const f = figur(g, 'bo', 0, 1.2 * k, 0); f.scale.setScalar(k * 1.1); f.traverse(o => { if (o.isMesh) o.material = br; }); }
  const PLATS = {jag: [-3.7, 3.3, .45], borje: [-7, .6, .7], yngve: [-3.9, 3.7, .5], gunbritt: [2.3, 4, -.15]};
  async function stall(namn, plats) { await laddaFigur(namn); if (!pa) return; const gammal = figurer[plats]; if (gammal?.userData.namn === namn) { gammal.visible = true; return gammal; } gammal?.removeFromParent(); const [x, z, ry] = PLATS[plats], f = figur(s, namn, x, 0, z, ry); f.userData.namn = namn; return figurer[plats] = f; }

  // ---------- rutan till höger ----------
  const visaPengar = () => { const f = framsteg(); $('depa-kudos').textContent = f.kudos; $('depa-pant').textContent = f.pant; };
  const sagText = (t, fel) => { $('depatext').textContent = t; $('depatext').classList.toggle('fel', !!fel); };
  const betala = (slag, pris) => { const f = framsteg(); if (f[slag] < pris) { L.fel(); sagText(`Det saknas ${pris - f[slag]} ${slag}. ${slag === 'pant' ? 'Burkar ligger längs vägen.' : 'Kudos får man för varje kärl.'}`, true); return false; } f[slag] -= pris; if (pris) L.kassa(); visaPengar(); return true; };
  // Ett kort i butiken. bild = det man ser, val = är det valt just nu
  const kort = ({bild, namn, info, pris, slag = 'pant', ager, val, gor, klass = ''}) => {
    const b = el('button', {className: 'vara ' + klass, onclick: () => gor(b)}, bild, el('b', {textContent: namn})); if (info) b.append(el('small', {textContent: info})); b.append(el('span', {className: 'pris', textContent: ager ? val ? '✓ Vald' : 'Din' : `${slag === 'pant' ? '🥫' : '👏'} ${pris}`}));
    b.setAttribute('aria-pressed', !!val); if (!ager && framsteg()[slag] < pris) b.classList.add('dyr'); return b;
  };
  const ikon = (t, stil = '') => el('i', {className: 'ikon', textContent: t, style: stil});
  const pyntkort = (sort, id, d, bild) => { const f = framsteg(), ager = f.ager[sort].includes(id); return kort({bild, namn: d.namn, pris: d.pris, ager, val: f[sort] === id, gor: () => {
    if (!ager) { if (!betala('pant', d.pris)) return; f.ager[sort].push(id); } f[sort] = id; spara(); kla(); studs = 1; if (sort === 'tuta') L.tutaMed(tutTyp()); else if (ager) L.plopp(6); sagText(ager ? '' : `${d.namn}. Ser likadan ut på gatan.`); fyll(); } }); };
  const SIDOR = {
    verktyg: f => [el('p', {textContent: 'Verktyg kostar kudos. De gör att du tjänar fortare.'}), rutnat(Object.entries(VERKTYG).map(([id, d]) => { const niva = f.verktyg[id], pris = verktygspris(id, niva); return kort({klass: 'bred', slag: 'kudos', bild: ikon(d.ikon), namn: d.namn, info: `${d.text} Nivå ${niva}.`, pris, gor: () => { if (!betala('kudos', pris)) return; f.verktyg[id]++; spara(); studs = 1; sagText(`${d.namn}, nivå ${niva + 1}. Det märks på nästa tur.`); fyll(); } }); }), 'tre')],
    lack: f => [el('h3', {textContent: 'Lack'}), rutnat(Object.entries(LACK).map(([id, d]) => pyntkort('lack', id, d, el('i', {className: 'farg', style: `background:linear-gradient(135deg,${hex(d.f[0])} 55%,${hex(d.f[1])} 55% 78%,${hex(d.f[2])} 78%)`})))), el('h3', {textContent: 'Mönster'}), rutnat(Object.entries(MONSTER).map(([id, d]) => { const i = el('i', {className: 'farg'}); if (id !== 'inget') i.append(monsterbild(id, 1.6, 1, -1).image); return pyntkort('monster', id, d, i); }))],
    marken: f => [el('p', {textContent: 'Dra ett märke till bilen, eller tryck på det. Dra bort det om du ångrar dig.'}), rutnat(Object.entries(MARKEN).map(([id, d]) => { const ager = f.ager.marken.includes(id), c = el('canvas'), b = markeIkon(id); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); const k = kort({bild: c, namn: '', pris: d.pris, ager, val: false, klass: 'marke', gor: () => { if (dra?.nyss) return; if (!ager) { if (!betala('pant', d.pris)) return; f.ager.marken.push(id); spara(); fyll(); } satt(id); } }); k.setAttribute('aria-label', d.text ? d.text.join(' ') : 'Märke ' + d.ikon); if (ager) k.addEventListener('pointerdown', e => { dra = {id: e.pointerId, m: id, x: e.clientX, y: e.clientY, ny: true}; }); return k; }))],
    tuta: f => [rutnat(Object.entries(TUTOR).map(([id, d]) => pyntkort('tuta', id, id === 'egen' ? {...d, namn: FIGURER[f.figur].tutnamn} : d, ikon(d.ikon))))],
    tak: f => [rutnat(Object.entries(TAK).filter(([id, d]) => !d.last || f.ager.tak.includes(id)).map(([id, d]) => pyntkort('tak', id, d, ikon(d.ikon))))],
    figur: f => [el('p', {textContent: 'Alla kör lika bra. De tutar olika.'}), rutnat(Object.entries(FIGURER).map(([id, d]) => kort({klass: 'person', bild: el('img', {src: `fig/${id}.png`, alt: ''}), namn: d.namn, info: d.text, ager: true, val: f.figur === id, gor: async () => { f.figur = id; spara(); fyll(); await bytFigur(id); const g = await stall(id, 'jag'); if (g) g.userData.hopp = 1; if (f.tuta === 'egen') L.tutaMed(tutTyp()); } })), 'tre')],
    diplom: f => {
      const n = handelse(f.handelser), a = f.antal, ut = [];
      ut.push(el('p', {textContent: n.typ === 'karl' ? 'Kommunen planerar ett kärl till.' : n.typ === 'final' ? 'Juryn för Årets Morgondag är på väg.' : 'En ny upphandling är på gång.'}), el('div', {className: 'matare'}, el('i', {style: `width:${klam(f.totalt / n.krav * 100, 2, 100)}%`}), el('b', {textContent: `${f.totalt} av ${n.krav} kudos`})));
      const dip = DIPLOM.filter(d => f.diplom[d[0]]); if (dip.length) ut.push(el('h3', {textContent: 'Dina diplom'}), el('ul', {className: 'diplom'}, ...dip.map(d => el('li', {textContent: `🏅 ${d[1]}${f.diplom[d[0]] > 1 ? ' ×' + f.diplom[d[0]] : ''}`}))));
      const ru = Object.entries(f.rutiner); if (ru.length) ut.push(el('h3', {textContent: 'Gällande rutiner'}), el('ul', {className: 'diplom'}, ...ru.map(([id, k]) => el('li', {textContent: `${RUTINER[id].ikon} ${RUTINER[id].namn}${k > 1 ? ', nivå ' + k : ''}`}))));
      const nm = MILSTOLPAR.find(m => a.karl < m[0]);
      ut.push(el('h3', {textContent: 'Verksamhetsberättelse'}), el('dl', {}, ...[['Tömda kärl', a.karl + (nm ? ` (nästa milstolpe ${nm[0]})` : '')], ['Turer', a.turer], ['Pantburkar', a.pant], ['Påsar på vägen', a.pasar], ['Tutningar', a.tut], ['Per invånare', (a.tut / 8412).toFixed(3).replace('.', ',')], ['Skadeanmälningar', a.rivna], ['Varav handlagda', 0], ...(f.rutiner.stegmal ? [['Börjes steg', a.steg]] : [])].flatMap(([x, y]) => [el('dt', {textContent: x}), el('dd', {textContent: y})])));
      return ut;
    },
  };
  const rutnat = (l, klass = '') => el('div', {className: 'varor ' + klass}, ...l);
  function fyll() { const v = $('depavaror'), y = v.scrollTop; v.replaceChildren(...SIDOR[flik](framsteg())); v.scrollTop = y; visaPengar(); [...$('depaflikar').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.flik === flik)); }
  $('depaflikar').append(...FLIKAR.map(([id, i, n]) => { const b = el('button', {onclick: () => { flik = id; $('depavaror').scrollTop = 0; sagText(''); fyll(); L.plopp(4); }}, el('span', {textContent: i}), el('small', {textContent: n})); b.dataset.flik = id; return b; }));
  $('depastang').onclick = () => stang();

  // ---------- klistermärken ----------
  const sidan = () => Math.cos(vrid) >= 0 ? 1 : -1; // vilken sida av bilen som syns
  // Var på bilen pekar fingret? Svarar med del och läge, eller null.
  function traff(x, y) {
    const d = $('duk'); v2.set(x / d.clientWidth * 2 - 1, 1 - y / d.clientHeight * 2); kam.updateMatrixWorld(); straleR.setFromCamera(v2, kam); bil.kaross.updateWorldMatrix(true, false); const ray = straleR.ray.clone().applyMatrix4(m4.copy(bil.kaross.matrixWorld).invert());
    for (const [n, [q, px, z0, z1, y0, y1]] of Object.entries(DELAR)) { if (q !== sidan() || !ray.direction.x) continue; const k = (q * px - ray.origin.x) / ray.direction.x; if (k < 0) continue; ray.at(k, v3); if (v3.z > z0 - .35 && v3.z < z1 + .35 && v3.y > y0 - .5 && v3.y < y1 + .4) return {d: n, x: klam(v3.z, z0 + .25, z1 - .25), y: klam(v3.y, y0 + .22, y1 - .2)}; } return null;
  }
  const lagg = m => { const f = framsteg(); f.marken.push({...m, o: f.marken.length % 8 * .0015}); while (f.marken.length > MAXMARKEN) f.marken.shift(); spara(); bil.satMarken(f.marken); L.smack(); };
  // Trycker man bara på ett märke hamnar det någonstans på den sida som syns
  function satt(id) { const q = sidan() > 0 ? 'H' : 'V', d = Math.random() < .3 ? 'hytt' : 'flak', [, , z0, z1, y0, y1] = DELAR[d + q], R = (a, b) => a + Math.random() * (b - a); lagg({m: id, d: d + q, x: +R(z0 + .4, z1 - .4).toFixed(2), y: +R(y0 + .3, y1 - .3).toFixed(2), v: +R(-.3, .3).toFixed(2), s: d === 'hytt' ? .8 : 1}); }
  const spoke = $('depadrag');
  const visaDrag = e => { if (!dra?.m) return; const b = markeIkon(dra.m); if (spoke.dataset.m !== dra.m) { spoke.dataset.m = dra.m; spoke.width = b.width; spoke.height = b.height; spoke.getContext('2d').drawImage(b, 0, 0); spoke.style.width = Math.round(b.width / b.height * 60) + 'px'; } spoke.hidden = false; spoke.style.left = e.clientX + 'px'; spoke.style.top = e.clientY + 'px'; spoke.classList.toggle('ratt', !!traff(e.clientX, e.clientY)); };
  $('duk').addEventListener('pointerdown', e => {
    if (!pa || dra || scen) return; const f = framsteg(), t = traff(e.clientX, e.clientY), i = t ? f.marken.findLastIndex(m => m.d === t.d && Math.hypot(m.x - t.x, m.y - t.y) < .36) : -1;
    if (i >= 0) { const [m] = f.marken.splice(i, 1); bil.satMarken(f.marken); dra = {id: e.pointerId, m: m.m, v: m.v, x: e.clientX, y: e.clientY, tagen: true}; visaDrag(e); L.plopp(2); } else dra = {id: e.pointerId, x: e.clientX, y: e.clientY, vrid: mal};
  });
  addEventListener('pointermove', e => {
    if (!pa || !dra || e.pointerId !== dra.id) return; if (!dra.m) { mal = dra.vrid + (e.clientX - dra.x) * .011; return; }
    if (dra.ny && !dra.igang) { const dx = e.clientX - dra.x, dy = e.clientY - dra.y; if (Math.hypot(dx, dy) < 10) return; if (Math.abs(dy) > Math.abs(dx) * 1.2 && e.pointerType === 'touch') { dra = null; return; } dra.igang = true; } visaDrag(e);
  });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => {
    if (!dra || e.pointerId !== dra.id) return; const d = dra; dra = null; spoke.hidden = true; if (!pa || !d.m || (d.ny && !d.igang)) return; const t = traff(e.clientX, e.clientY);
    if (t && n === 'pointerup') lagg({m: d.m, d: t.d, x: +t.x.toFixed(2), y: +t.y.toFixed(2), v: d.v ?? +(Math.random() * .3 - .15).toFixed(2), s: t.d.startsWith('hytt') ? .8 : 1}); else { spara(); if (d.tagen) L.brus(.12, 2400, .2, 1); } if (d.ny) { dra = {nyss: true, id: -1}; setTimeout(() => { if (dra?.nyss) dra = null; }, 60); }
  });

  // ---------- öppna och stäng ----------
  async function oppna(sen, start = 'verktyg') {
    if (pa) return; if (!s) byggRum(); narStangd = sen; pa = true; hem = bil.g.parent; plan.add(bil.g); bil.g.position.set(0, .06, 0); bil.kaross.rotation.set(0, 0, 0); bil.kaross.position.y = 0; vrid = -2; mal = -.42; tid = 0; flik = start; scen = null; const f = framsteg();
    document.body.classList.add('depa'); $('depa').hidden = false; $('depa-upph').hidden = true; $('depa-butik').hidden = false; sagText(''); kla(); fyllHylla(f); fyll(); L.fart(0, 0); L.armljud(0); for (const n of ['yngve', 'gunbritt']) if (figurer[n]) figurer[n].visible = false; stall('borje', 'borje'); stall(f.figur, 'jag');
  }
  function stang() { if (!pa) return; pa = false; scen = null; hem.add(bil.g); document.body.classList.remove('depa'); $('depa').hidden = true; spara(); const k = narStangd; narStangd = null; k?.(); }

  // ---------- upphandlingen ----------
  const sagt = n => { $('upph-vem').textContent = ROSTNAMN[vem(n)]; $('upph-text').textContent = text(n); scen.prat = vem(n); talTill = tid + 1 + text(n).length * .055; L.tystna(); L.prataGatan(n, () => pa).then(t => { if (t) talTill = tid + t; }); };
  async function upphandling(sen) {
    const f = framsteg(), jamn = f.period % 2; L.hamtaManus(Object.keys({'upph/radio-0': 1, 'upph/radio-1': 1, 'upph/gun': 1, 'upph/gun2': 1, 'upph/yngve': 1, 'upph/yngve2': 1, 'upph/borje': 1, 'upph/borje2': 1, 'upph/rutin': 1}));
    await oppna(sen); scen = {steg: 0}; $('depa-butik').hidden = true; $('depa-upph').hidden = false; $('upph-val').replaceChildren(); $('upph-vidare').hidden = false; stall('yngve', 'yngve'); stall('gunbritt', 'gunbritt'); if (figurer.jag) figurer.jag.visible = false;
    const STEG = [
      () => { $('upph-rubrik').textContent = 'Ny upphandling'; sagt(jamn ? 'upph/radio-1' : 'upph/radio-0'); }, () => sagt(jamn ? 'upph/gun2' : 'upph/gun'), () => sagt(jamn ? 'upph/yngve2' : 'upph/yngve'),
      () => { f.period++; kla(); studs = 1.2; L.duns(); L.smack(); L.applad(1); $('upph-rubrik').textContent = bolag(f.period) + ' AB'; sagt(jamn ? 'upph/borje2' : 'upph/borje'); },
      () => { $('upph-rubrik').textContent = 'Välj en ny rutin'; sagt('upph/rutin'); $('upph-vidare').hidden = true; const l = Object.keys(RUTINER).sort(() => Math.random() - .5).sort((a, b) => (f.rutiner[a] || 0) - (f.rutiner[b] || 0)).slice(0, 3);
        $('upph-val').replaceChildren(...l.map(id => { const d = RUTINER[id], n = f.rutiner[id] || 0; return el('button', {className: 'vara bred', onclick: () => { if (vantar) return; vantar = true; f.rutiner[id] = n + 1; f.handelser++; spara(); L.poangljud(true); $('upph-rubrik').textContent = 'Rutinen är antagen'; $('upph-val').replaceChildren(); $('upph-vem').textContent = d.namn; $('upph-text').textContent = d.ger; setTimeout(() => { vantar = false; stang(); }, 2600); }}, ikon(d.ikon), el('b', {textContent: d.namn + (n ? `, nivå ${n + 1}` : '')}), el('small', {textContent: d.text}), el('span', {className: 'pris', textContent: d.ger})); })); },
    ];
    scen.nasta = () => { STEG[scen.steg++]?.(); }; scen.nasta();
  }
  $('upph-vidare').onclick = () => { if (scen && scen.steg < 5) scen.nasta(); };

  const p1 = new T.Vector3();
  function uppdatera(dt) {
    tid += dt; vrid += (mal - vrid) * Math.min(1, dt * 5); if (!dra && !scen) mal += Math.sin(tid * .35) * dt * .02; studs = Math.max(0, studs - dt * 1.8); plan.rotation.y = 0; bil.g.rotation.y = -Math.PI / 2 + vrid; bil.g.position.y = .06 + Math.sin(studs * Math.PI) ** 2 * .22; bil.liv(tid);
    for (const [n, f] of Object.entries(figurer)) if (f.visible) { f.userData.liv(tid, !!scen && tid < talTill && scen.prat === n); const h = f.userData.hopp || 0; f.userData.hopp = Math.max(0, h - dt * 2.4); f.position.y = Math.max(0, Math.sin(h * Math.PI)) * .35; }
    if (figurer.jag) figurer.jag.visible = !scen;
    // Kameran: hela bilen, eller närmare den som kör
    const b = $('duk').clientWidth, h = $('duk').clientHeight, nara = !scen && flik === 'figur' ? 1 : 0, vill = [[-.2, 3.7, 15.6, 0, 2.05, 0], [-3.5, 2, 8.6, -3.7, 1.35, 3.3]]; const k = kam.userData; k.n = (k.n ?? 0) + (nara - (k.n ?? 0)) * Math.min(1, dt * 4); const q = mjuk(klam(k.n, 0, 1)), v = vill[0].map((a, i) => a + (vill[1][i] - a) * q), r2 = $('depa-hoger').getBoundingClientRect().left, bred = r2 / h, av = q > .5 ? 1.05 : scen ? klam(1.25 / bred, 1, 1.8) : klam(1.22 / bred, 1, 1.9); kam.position.set(v[0], v[1], v[5] + (v[2] - v[5]) * av); kam.lookAt(p1.set(v[3], v[4], v[5]));
    kam.aspect = b / h; kam.setViewOffset(b, h, (b - r2) / 2, 0, b, h); // bilen hamnar mitt i den del som rutan inte täcker
  }
  return {oppna, stang, upphandling, uppdatera, traff, get pa() { return pa; }, get s() { return s; }, get kam() { return kam; }, visa: f => { flik = f; fyll(); }, get vrid() { return vrid; }, set mal(v) { mal = vrid = v; }};
}
