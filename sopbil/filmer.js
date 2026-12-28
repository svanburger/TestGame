// =====================================================================
//  FILMER – nya kärl och finalen. Samma trappa, samma politiker och
//  samma motor som introt. Replikerna står i manus.js.
// =====================================================================
import {ALLA, NYA} from './sorter.js';
import {MANUS, ROSTNAMN} from './manus.js';
import * as L from './ljud.js';

const FIGUR = {viveka: 'viveka', forst: 'brun', borje: 'borje', gerd: 'gerd', jury: 'jury1', noor: 'noor', elton: 'elton', alva: 'alva', barn: 'tuva', alla: 'alla'};
// En tagning ur manus: rätt text, namn och mun som rör sig
const rep = (n, o) => ({rost: n, prat: FIGUR[MANUS[n][0]], vem: ROSTNAMN[MANUS[n][0]], text: MANUS[n][1], ...o});
const trumma = L.trumma;
// kameran: [plats, tittar mot, brännvidd, hur mycket av bredden som måste rymmas på en surfplatta (0–1, annars .55)]
const HELA = [[0, 3.6, 14], [0, 2.2, -1], 38, 1];

// Invigningen av ett nytt kärl. nr = plats i listan NYA.
export function filmNyttKarl(nr) {
  const n = NYA[nr], antal = ['fem', 'sex', 'sju', 'atta'][nr];
  return {
    sorter: ALLA.slice(0, 5 + nr), ljud: ['nytt/tankt', 'nytt/nyckeln', 'nytt/' + antal, `nytt/${n.sort}-varfor`, `nytt/${n.sort}-forst`],
    manus: ({alla, nara, hurra, S, karlen, konf, du, gerd}) => {
      const k = karlen.at(-1), x = k.position.x;
      return [
        rep('nytt/tankt', {kam: [[-1.4, 3.7, 11.5], [0, 3, -3], 34], mot: [[1, 3.5, 9.5], [0, 3, -3], 34], gor: () => alla([[-.8, 0], [.9, .1], [.3, -.2], [0, 0], [-.9, 0], [.8, 0], [-.4, .2]])}),
        rep('nytt/nyckeln', {paus: 2.1, kam: nara('viveka', .6), gor: () => alla(null), efter: [-.1, trumma]}),
        rep('nytt/' + antal, {tid: 3.4, glad: 1, kam: [[0, 2.2, 10.8], [0, 1.06, 0], 31, 1], mot: [[0, 2.1, 9.9], [0, 1.04, 0], 31], gor: () => { du.visible = gerd.visible = false; S.skynke = .001; S.konf = 1; konf.visible = true; L.poangljud(true); hurra(); }}),
        rep(`nytt/${n.sort}-varfor`, {paus: .8, kam: [[x + 1.9, 3.3, 5.1], [x, .7, .9], 28], mot: [[x + .6, 3, 4.7], [x, .66, .9], 27], varje: (dt, t) => { k.position.y = Math.abs(Math.sin(t * 5)) * .16 * Math.max(0, 1 - t / 2.4); k.userData.lock.rotation.x = -Math.max(0, Math.sin(t * 2.6)) * .5; }}),
        rep(`nytt/${n.sort}-forst`, {paus: 1, kam: nara('brun', .3), gor: () => alla([[.6, 0], [.4, 0], [.2, 0], [0, 0], [0, 0], [-.4, 0], [-.6, 0]])}),
      ];
    },
  };
}

// Finalen, första delen: juryn kommer, allt går fel och alla hjälps åt
export const FINAL1 = {
  figurer: ['jury1', 'jury2', 'noor', 'elton', 'alva', 'tuva'], sorter: ALLA, ljud: Object.keys(MANUS).filter(n => n.startsWith('final/')),
  extra: {jury1: [5.1, 4.2, -.45], jury2: [6.5, 4, -.5], noor: [-6.2, 3.4, 2.2], elton: [-7.2, 2.6, 2], alva: [-5.3, 4.2, 2.6], tuva: [-4.3, 4.6, 2.7, .66]},
  manus: ({s, alla, nara, hurra, S, karlen, konf, extra, du, gerd, borje, gass, skynke, vepa}) => {
    const hem = karlen.map(k => k.position.clone()); let ras = 0; const {jury1: j1, jury2: j2, noor, elton, alva, tuva} = extra, [kMat, , , , kGlas, kMetall, , kEk] = karlen, FOLKET = [noor, elton, alva, tuva];
    const juryn = [[4.3, 1.9, 9.2], [5.8, 1.62, 4], 27], borjan = () => { skynke.visible = false; du.position.set(-8.3, 0, 3.6); du.rotation.y = 2; gerd.position.set(-3.1, 0, 5); };
    // Den som bär ett kärl går dit det ska stå, och kärlet följer med
    const bar = (f, k, m) => (dt, t) => { const q = Math.min(1, t / 1.8), p = f.position; if (!f.userData.fr) f.userData.fr = p.clone(); p.x = f.userData.fr.x + (m.x - f.userData.fr.x) * q; p.z = f.userData.fr.z + (m.z + 1 - f.userData.fr.z) * q; f.rotation.y = q < 1 ? Math.atan2(m.x - f.userData.fr.x, m.z + 1 - f.userData.fr.z) : 0; f.userData.uppe = q < 1 ? Math.abs(Math.sin(t * 9)) * .1 : 0; k.position.set(p.x, q < 1 ? .5 : 0, q < 1 ? p.z - .9 : m.z); k.rotation.set(0, 0, 0); k.userData.lock.rotation.x = 0; k.userData.fast = true; };
    return [
      rep('final/juryn', {tid: 3.6, kam: [[0, 6.2, 21], [0, 5.4, -4], 34], mot: [[2, 4, 15], [2, 2.6, 0], 34], gor: borjan}),
      rep('final/tio', {paus: .8, kam: juryn, mot: [[4.6, 1.85, 8.8], [5.8, 1.62, 4], 27]}),
      rep('final/fungerar', {kam: nara('viveka', .6), gor: () => alla(null)}),
      // Allt går fel, samtidigt
      {tid: 5, vem: 'Fjärhälla', text: '(Här fungerar inte allt.)', kam: HELA, mot: [[0, 3, 13.5], [0, 1.6, 0], 40], gor: () => { ras = 1; alla([[-.9, .2], [.9, 0], [-.6, .3], [0, .35], [.8, .2], [-.8, 0], [.7, .3]]); L.duns(); [0, .5, .9, 1.3, 1.6, 2, 2.3, 2.7].forEach((d, i) => setTimeout(() => { L.duns(); L.skrammel(); if (i % 3 === 1) L.snatter(); if (i === 4) L.klirr(); }, d * 1000)); },
        varje: (dt, t) => { karlen.forEach((k, i) => { const q = Math.max(0, t - .3 - i * .33), f = Math.min(1, q / .45); if (!q) return; const h = i % 2 ? 1 : -1; k.rotation.z = h * f * f * 1.5; k.rotation.y = f * (i * 1.7 % 1.2 - .6); k.position.y = Math.sin(f * Math.PI) * .5 + f * .36; k.position.x = hem[i].x + h * f * .35; k.position.z = .9 + f * (i * 1.3 % 1.4); k.userData.lock.rotation.x = -f * 1.7; }); vepa.rotation.z = Math.min(.5, Math.max(0, t - 1) * .5) + Math.sin(t * 3) * .03; vepa.position.y = vepa.userData.y - Math.min(1, Math.max(0, t - 1)) * .9; gass.forEach((g, i) => { g.position.x = -7 + ((t * 3.4 + i * 2.2) % 14); g.position.z = 3.2 + i * .6; g.rotation.y = Math.PI / 2; for (const v of g.userData.vingar) v.rotation.z = v.userData.sida * Math.sin(t * 28 + i) * .8; }); }},
      rep('final/inte', {tid: 2.4, kam: juryn}),
      rep('final/forstudie', {paus: .7, kam: nara('brun', .3), gor: () => alla(null)}),
      rep('final/ansvar', {paus: .5, kam: juryn}),
      rep('final/aterkommer', {paus: 1, kam: [[-1.2, 3.6, 10], [0, 3, -3], 32], mot: [[1.2, 3.6, 9.4], [0, 3, -3], 32], gor: () => alla([[1, 0], [.9, 0], [.8, 0], [0, .3], [-.8, 0], [-.9, 0], [-1, 0]])}),
      // En efter en går folk fram och hjälper till
      rep('final/gerd', {paus: 1, kam: [[-2.6, 1.6, 8.8], [-3.3, 1.25, 1.8], 32], mot: [[-2.6, 1.6, 8.2], [-3.4, 1.25, 1.6], 32], gor: () => { for (const f of FOLKET) f.visible = false; gass.forEach((g, i) => g.position.set(-9 - i, 0, 1.5)); }, varje: bar(gerd, kMat, hem[0])}),
      rep('final/noor', {tid: 2.8, paus: .7, kam: [[.4, 1.6, 8.8], [.2, 1.25, 1.6], 32], mot: [[.5, 1.6, 8.2], [.4, 1.25, 1.6], 32], gor: () => { noor.visible = true; noor.position.set(-2.2, 0, 4); }, varje: bar(noor, kGlas, hem[4])}),
      rep('final/elton', {paus: .6, kam: [[-1.6, 1.6, 8.6], [-1.6, 1.25, 1.6], 32], mot: [[-1.5, 1.6, 8], [-1.5, 1.25, 1.6], 32], gor: () => { elton.visible = true; elton.position.set(-4, 0, 4.4); }, varje: bar(elton, karlen[2], hem[2])}),
      rep('final/alva', {tid: 2.6, paus: .7, kam: [[1.5, 1.6, 8.2], [1.6, 1.25, 1.6], 32], gor: () => { alva.visible = true; alva.position.set(0, 0, 4.4); }, varje: (dt, t) => { bar(alva, kMetall, hem[5])(dt, t); const k = karlen[6]; k.position.set(kMetall.position.x + 1.05, kMetall.position.y, kMetall.position.z); if (t > 1.8) k.position.copy(hem[6]); k.rotation.set(0, 0, 0); k.userData.lock.rotation.x = 0; }}),
      rep('final/borje', {paus: .8, kam: [[-.5, 1.6, 8.8], [-.55, 1.5, 4.4], 28], gor: () => { borje.visible = true; borje.position.set(-.55, 0, 4.4); for (const i of [1, 3]) { karlen[i].position.copy(hem[i]); karlen[i].rotation.set(0, 0, 0); karlen[i].userData.lock.rotation.x = 0; } }}),
      rep('final/plan', {kam: juryn, gor: () => { borje.visible = false; vepa.rotation.z = 0; vepa.position.y = vepa.userData.y; gass.forEach((g, i) => g.position.set(-6 - i, 0, 6)); }}),
      rep('final/nej', {paus: 1.2, kam: nara('viveka', .5), gor: () => alla([[.5, .3], [.3, .3], [.15, .3], [0, .3], [-.15, .3], [-.3, .3], [-.5, .3]])}),
      // Det åttonde kärlet
      rep('final/las', {paus: .5, prat: 'tuva', kam: [[5.2, 2.9, 5.5], [3.6, .6, 1.2], 30], mot: [[5, 2.8, 5.1], [3.6, .6, 1.2], 29], gor: () => { tuva.visible = true; j1.visible = j2.visible = false; alva.position.set(-.8, 0, 2.6); tuva.position.set(hem[7].x - .95, 0, 1.9); tuva.rotation.y = 1.7; kEk.position.copy(hem[7]); kEk.position.z += .1; kEk.rotation.set(0, 0, 0); kEk.userData.lock.rotation.x = 0; tuva.userData.titta = [.25, .2]; }}),
      rep('final/karlek', {tid: 5, paus: 2, prat: 'tuva', kam: [[hem[7].x + .1, .95, 4.4], [hem[7].x, .5, .9], 30], mot: [[hem[7].x + .05, .7, 3.3], [hem[7].x, .28, .9], 28]}),
      {tid: 3.4, vem: '', text: '…', kam: [[0, 2.6, 14.5], [0, 1.8, -1], 40, 1], mot: [[0, 2.4, 13.5], [0, 1.7, -1], 40], gor: () => { j1.visible = j2.visible = true; alla([[.55, .25], [.5, .25], [.45, .25], [.4, .25], [.35, .25], [.3, .25], [.2, .25]]); j1.userData.titta = [.5, .15]; j2.userData.titta = [.5, .15]; }},
      rep('final/material', {paus: 1.1, kam: nara('brun', .3)}),
      rep('final/vinnare', {paus: 1.4, kam: juryn, mot: [[4.8, 1.8, 8.6], [5.8, 1.62, 4], 27], gor: () => { alla(null); j1.userData.titta = null; j2.userData.titta = null; }, efter: [-.2, () => { S.konf = 1; konf.visible = true; S.hopp = 1; L.poangljud(true); hurra(); L.applad(3); }]}),
      // Sista uppdraget. Växeln berättar innan man skickas ut på gatan igen, så att det inte ser ut som att finalen är slut.
      rep('final/priset', {paus: 1, kam: [[0, 2.6, 14.5], [0, 1.8, -1], 40, 1], mot: [[0, 2.4, 13.5], [0, 1.7, -1], 40], gor: () => { S.hopp = 0; }}),
    ];
  },
};

// Andra delen: när priset är sorterat
export const FINAL2 = {
  figurer: FINAL1.figurer, sorter: ALLA, ljud: FINAL1.ljud,
  extra: {jury1: [4.4, 4, -.4], jury2: [5.7, 3.8, -.45], noor: [-4.4, 3.6], elton: [-3.3, 3.8], alva: [-2.2, 3.6], tuva: [-1.1, 4, 0, .66]},
  manus: ({alla, nara, hurra, S, konf, borje, du, gerd, skynke, extra}) => { const {jury1: j1, jury2: j2, noor, elton, alva, tuva} = extra, FOLKET = [noor, elton, alva, tuva]; return [
    rep('final/kvar', {paus: .7, kam: [[3.7, 1.9, 9.2], [5.05, 1.62, 3.9], 27], gor: () => { skynke.visible = false; du.position.set(.2, 0, 3.8); du.rotation.y = 0; borje.visible = true; borje.position.set(1.5, 0, 3.7); gerd.position.set(-5.6, 0, 3.4); gerd.rotation.y = .3; }}),
    rep('final/sorterat', {paus: 1.2, kam: [[.85, 1.6, 8.3], [.85, 1.5, 3.7], 28]}),
    rep('final/sjung', {paus: .6, kam: [[-1, 3, 13], [0, 1.5, 0], 36, .9], mot: [[1, 2.8, 12], [0, 1.4, 0], 36], gor: () => { FOLKET.forEach((f, i) => { f.position.set(-4.4 + i * 1.1, 0, 3.6); f.rotation.y = 0; f.userData.uppe = 0; f.userData.titta = null; }); gerd.position.set(-5.6, 0, 3.4); gerd.rotation.y = .2; du.position.set(.2, 0, 3.8); du.rotation.y = 0; borje.visible = true; borje.position.set(1.5, 0, 3.7); [j1, j2].forEach((j, i) => { j.position.set(3.2 + i * 1.2, 0, 3.7); j.rotation.y = -.1; }); }}),
    // Kommunsången. Alla sjunger och vajar, och kameran åker längs torget.
    {tid: 5.2, vem: 'Kommunsången', text: '♪', kam: [[2, 3.2, 12.6], [0, 1.6, 0], 36, .8], mot: [[-5, 2.8, 11], [-1.6, 1.8, 0], 36], gor: () => L.sang()}, // förspelet
    ...[['Fjärhälla, Fjärhälla, närmare än du tror!', [[-7, 2.6, 10], [-2, 1.9, 0], 36], [[-3, 2.6, 10.6], [-1, 1.3, 0], 36]], ['Vi är inte ense, men sjunger ändå!', [[5, 2.8, 11], [0, 1.5, 0], 36, 1], [[1, 3, 11.6], [0, 1.4, 0], 36]], ['(Andra versen är på remiss.)', [[-2.6, 1.6, 9.2], [-1.8, 1.4, 3.6], 30, 1], [[.2, 1.6, 9.2], [-.4, 1.4, 3.6], 30]], ['Det finns alltid plats för en till, och för dig.', [[0, 3, 11], [0, 1.6, 0], 38], [[0, 8, 21], [0, 2.6, -3], 36]]].map(([t, a, b], i) => ({tid: 9, prat: 'alla', sang: true, vem: 'Kommunsången', text: t, kam: a, mot: b, gor: () => { if (i === 3) { hurra(); L.applad(2.4); } }})),
    rep('final/behover', {paus: 1.2, kam: nara('viveka', .5), gor: () => alla(null)}),
    rep('final/ett-till', {tid: 4.4, kam: [[0, 3, 11], [0, 1.9, 0], 38, .8], mot: [[0, 4.4, 14], [0, 1.4, 0], 38], gor: () => { S.konf = 1; konf.visible = true; S.hopp = 1; hurra(); L.applad(3, .18); L.poangljud(true); L.tutaMed('vanlig'); }}),
    rep('final/tisdag', {paus: 1.6, kam: [[.85, 1.6, 8.6], [.85, 1.5, 3.7], 28], mot: [[.85, 1.6, 8], [.85, 1.5, 3.7], 28], gor: () => { S.hopp = 0; }}),
    {tid: 5, glad: 1, vem: 'Årets Morgondag', text: 'Fjärhälla vann. Sopor kommer det i morgon också.', kam: [[0, 4, 13], [0, 3, -2], 36], mot: [[0, 7, 22], [0, 2.4, -4], 34], gor: () => { hurra(); }},
  ]; },
};
