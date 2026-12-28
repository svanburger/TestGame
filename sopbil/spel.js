// =====================================================================
//  ETT KÄRL TILL – spelet: gatan, stoppen, styrningen och turens gång.
//  Framstegen sparas i spelare.js, depån finns i depa.js och filmerna i filmer.js.
// =====================================================================
import * as T from 'three';
import {G, box, cyl, krom, bak} from './delar.js';
import {ljus, gata, pase, gas, arStopp, stoppMitt, RUTA} from './varld.js';
import {byggBil} from './bil.js';
import {byggKran, KRAN} from './kran.js';
import {byggHinder} from './hinder.js';
import {TURER, GATOR, TORGET} from './turer.js';
import {SOPOR, NYASOPOR} from './sopor.js';
import {ALLA, FARG, NAMN, KORT, NYA, handelse, dagensSorter} from './sorter.js';
import {styrka, FIGURER, DIPLOM, MILSTOLPAR, bolag} from './affar.js';
import {byggDepa} from './depa.js';
import {gava, termos} from './gavor.js';
import {filmNyttKarl, FINAL1, FINAL2} from './filmer.js';
import {MANUS, ROSTNAMN} from './manus.js';
import {laddaFigur, figur} from './figur.js';
import {byggIntro, hamtaIntro} from './intro.js';
import {HUSORD} from './saker.js';
import {GERD} from './sopor.js';
import * as P from './spelare.js';
import * as L from './ljud.js';

// Det man oftast vill ändra
const INSTALLNINGAR = {
  toppfart: 11, backfart: 4, gas: 6, broms: 11, styrning: .55, // meter och sekunder
  stopp: 5,            // så många stopp är en tur
  parkering: .55,      // så nära mitten av rutan (meter) räknas som perfekt parkerat
  skarpaMax: 2, skarpaMin: 1.1,          // bildens skärpa, sänks av sig själv om det hackar
};
const $ = id => document.getElementById(id), klam = (v, a, b) => Math.min(b, Math.max(a, v)), mjuk = t => t * t * (3 - 2 * t), blanda = (a, b, t) => a + (b - a) * t;

// ---------- 3D ----------
const r = new T.WebGLRenderer({canvas: $('duk'), antialias: true, stencil: true, powerPreference: 'high-performance'});
r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.14; r.info.autoReset = false;
const s = new T.Scene(), kam = new T.PerspectiveCamera(46, 2, .3, 300);
let skarpa = Math.min(devicePixelRatio, INSTALLNINGAR.skarpaMax);
// iPhone kan ge gamla mått när man vrider telefonen. Därför jämförs storleken med duken på skärmen i varje bild,
// i stället för att lita på att webbläsaren säger till. Annars ser spelet utdraget ut.
let bredd = 0, hojd = 0, ritadSkarpa = 0;
const storlek = () => {
  const w = $('duk').clientWidth, h = $('duk').clientHeight; if (!w || !h || (w === bredd && h === hojd && skarpa === ritadSkarpa)) return false;
  bredd = w; hojd = h; ritadSkarpa = skarpa; r.setPixelRatio(skarpa); r.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); return true;
};
// Breda skärmar drar ut det som är nära kanterna. Då används en längre lins, och kameran backar lika mycket, så att bilen blir lika stor.
const MAXBREDD = Math.tan(43 * Math.PI / 180); // halva bildvinkeln på bredden, som mest
const lins = fov => { const a = Math.tan(fov * Math.PI / 360), b = Math.min(a, MAXBREDD / kam.aspect), ny = Math.atan(b) * 360 / Math.PI; if (Math.abs(kam.fov - ny) > .01) { kam.fov = ny; kam.updateProjectionMatrix(); } return a / b; };

// ---------- välkommen ----------
// Först väljer man vem som spelar. En ny spelare får se introt, de andra kommer till gatorna.
// Man får välja medan spelet laddas. Ljudet väcks direkt i trycket, för annars är iPhone tyst.
let arLaddat; const laddat = new Promise(f => { arLaddat = f; });
const valkommen = () => {
  document.body.classList.add('valkomst');
  P.visaForare(async () => { L.starta(); L.vackRadio(); $('laddar').hidden = false; await laddat; await Promise.race([P.synka(), new Promise(f => setTimeout(f, 3000))]); $('laddar').hidden = true; if (!P.settIntrot()) return visaIntro(); document.body.classList.remove('valkomst'); });
};
// "Byt gata" laddar om sidan och ska inte fråga igen vem som spelar
let tillGatorna = false; try { tillGatorna = !!sessionStorage.getItem('sopbil-gator'); sessionStorage.removeItem('sopbil-gator'); } catch {}
if (tillGatorna && P.vald()) { document.body.classList.remove('valkomst'); laddat.then(P.synka); } else valkommen();

// ---------- ladda ----------
let klart = 0; const steg = 6, framsteg = () => { $('kor').textContent = `Laddar ${Math.round(++klart / steg * 100)} %`; };
const vanta = () => new Promise(f => setTimeout(f, 0));
let sol, vag, bil, borje, jag, gerd, folk = [];
const fram = P.framsteg; if (!FIGURER[fram().figur]) fram().figur = 'idris'; let jagNamn = fram().figur;
try {
  await Promise.all([Promise.all([500, 600, 700].map(v => document.fonts.load(v + ' 40px Fredoka'))).then(framsteg), ...['borje', jagNamn, 'gerd'].map(n => laddaFigur(n).then(framsteg)), L.hamtaRoster().then(framsteg)]);
  await vanta(); sol = ljus(r, s); vag = gata(s); vag.satTema(TURER[0]); sol.satTema(TURER[0]); bil = byggBil(s); framsteg(); await vanta();
  borje = figur(s, 'borje', -.1, 0, -5.6, Math.PI + .1); jag = figur(s, jagNamn, 1.45, 0, -5.4, Math.PI + .22); gerd = figur(s, 'gerd', 5.6, .1, -20, -1.1); folk = [borje, jag, gerd];
  storlek(); r.compile(s, kam); $('kor').textContent = 'Hoppa in'; $('kor').disabled = false;
} catch (e) { console.error(e); $('kor').textContent = $('laddar').textContent = $('valkomsttext').textContent = 'Det gick inte att ladda. Ladda om sidan.'; throw e; }

// Den man spelar som står bredvid Börje på startsidan. Fler västar gör figuren rundare.
const rundJag = () => { const k = 1 + .07 * Math.min(6, fram().rutiner.vast || 0); jag.scale.set(k, 1, k); };
async function bytFigur(n) { if (n === jagNamn) return rundJag(); jagNamn = n; await laddaFigur(n); if (n !== jagNamn) return; const ny = figur(s, n, 1.45, 0, -5.4, Math.PI + .22); ny.visible = jag.visible; jag.removeFromParent(); folk[1] = jag = ny; rundJag(); }
// Tar på bilen allt man har valt i depån
const kladBil = (b = bil) => { const f = fram(); b.satUtseende({...f, bolag: bolag(f.period), forraBolag: f.period ? bolag(f.period - 1) : ''}); };
const tutTyp = () => { const f = fram(); return f.tuta === 'egen' ? FIGURER[f.figur].tuta : f.tuta; };
kladBil(); rundJag(); P.narSpelarenByts(() => { kladBil(); bytFigur(fram().figur); });

// ---------- läget ----------
const B = {x: 1.75, z: 0, v: 0, a: 0, ratt: 0, gung: 0}, lage = {antalStopp: INSTALLNINGAR.stopp, kor: false, tid: 0, poang: 0, antal: 0, stilla: 0, sagt: 0, tystTill: 0, stopp: 0, tur: 0, ratt: 0, pasar: 0, pant: 0, rad: 0, pasT: -9, rop: ''};
const spak = {id: null, x: 0, y: 0, ox: 0, oy: 0}, tang = {};
// Börje är en man av få ord: högst en replik var 25:e sekund, och samma replik tidigast efter två minuter
const BILD = {Gerd: 'gerd', 'Radio Fjärhälla': 'radio', Växeln: 'vaxeln', ...Object.fromEntries(Object.entries(FIGURER).map(([id, d]) => [d.namn, id]))};
const bubbla = (vem, text) => { $('bubbla').classList.toggle('lang', text.length > 95); $('vemprat').textContent = vem; $('bubbla').querySelector('img').src = `fig/${BILD[vem] || 'borje'}.png`; $('replik').textContent = text; $('bubbla').hidden = false; };
const sagda = {}, sag = (n, tvinga) => { if (!tvinga && (L.talar() || lage.tid < lage.tystTill || lage.tid - (sagda[n] ?? -999) < 120)) return; sagda[n] = lage.tid; bubbla('Börje', L.REPLIKER[n]); const t = L.prata(n); lage.pratTill = lage.tid + t; lage.tystTill = lage.tid + t + 25; };
// En replik ur manus.js: visas alltid som text, och läses upp om den är inläst. Svarar nej om någon annan pratar.
const lasUpp = (n, tvinga) => {
  if (lage.slut || (!tvinga && (L.talar() || lage.tid < (lage.pratTill || 0)))) return false; const [vem, text] = MANUS[n], nar = lage.sagtNr = (lage.sagtNr || 0) + 1; if (tvinga) L.tystna();
  bubbla(ROSTNAMN[vem], text); lage.pratTill = lage.tid + 1.4 + text.length * .055; lage.tystTill = Math.max(lage.tystTill, lage.pratTill + 3); L.prataGatan(n, () => !lage.slut && lage.sagtNr === nar).then(t => { if (t) { lage.pratTill = lage.tid + t; lage.tystTill = lage.pratTill + 3; } }); return true;
};
// Sådant som bara förklaras en gång per spelare. Är någon annan mitt i en mening försöker vi igen.
const forsta1 = n => { const f = fram(); if (f.sett.includes(n)) return; if (lasUpp(n)) { f.sett.push(n); P.sparaFramsteg(); } else sen(1.5, () => forsta1(n)); };
// Gör något om en stund, i spelets egen tid
let senare = []; const sen = (t, gor) => senare.push({t: lage.tid + t, gor});
// Den man spelar som säger något ibland
let jagT = -30; const jagSager = (nar, chans = 1) => { if (lage.tid - jagT < 40 || Math.random() > chans) return; if (lasUpp(`jag/${fram().figur}-${nar}`)) jagT = lage.tid; };
const vp3 = new T.Vector3();
// En text som hoppar upp. "vid" är en sak i världen som den ska synas vid.
const plus = (t, vid) => { const p = $('plus'); p.textContent = t; if (vid) { vid.getWorldPosition(vp3); vp3.y += 4; vp3.project(kam); p.style.left = klam(vp3.x * 50 + 50, 22, 72) + '%'; p.style.top = klam(50 - vp3.y * 50, 16, 62) + '%'; } else { p.style.left = '50%'; p.style.top = '30%'; } p.classList.remove('visa'); void p.offsetWidth; p.classList.add('visa'); };
// Allt man tjänar hamnar direkt i plånboken, så att inget går förlorat om man slutar mitt i en tur
const poang = n => { const forr = lage.poang; lage.poang = Math.max(0, forr + n); $('poang').textContent = lage.poang; const d = lage.poang - forr; if (!d) return; const f = fram(); f.kudos = Math.max(0, f.kudos + d); f.totalt = Math.max(0, f.totalt + d); };
let skyltTid = 0; const skylta = (a, b = '', tid = 3.2) => { $('skylten').replaceChildren(a, Object.assign(document.createElement('small'), {textContent: b})); $('skylten').classList.add('visa'); skyltTid = tid; };
// Vad som ligger i kärlen: visas när man lyfter, och förklaras när man tömt
const SORTFARG = Object.fromEntries(Object.entries(FARG).map(([t, f]) => [t, '#' + f.toString(16).padStart(6, '0')])), innehall = (tema, sort) => SOPOR[tema][sort] || NYASOPOR[sort], sopnamn = (tema, sort) => SOPOR[tema][sort] ? `${tema}-${sort}` : sort, lada = {vid: -1, sak: null, tid: 0, pant: 0};
// Soporna lottas som ur en kortlek: alla sorter kommer en gång innan leken blandas om, och aldrig samma två gånger i rad
const lekar = {}, dra1 = (nyckel, antal) => {
  const l = lekar[nyckel] ??= {kort: [], sist: -1};
  if (!l.kort.length) { l.kort = Array.from({length: antal}, (_, i) => i); for (let i = antal - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l.kort[i], l.kort[j]] = [l.kort[j], l.kort[i]]; } if (antal > 1 && l.kort.at(-1) === l.sist) l.kort.reverse(); }
  return l.sist = l.kort.pop();
};
const visaSopa = (rubrik, text, sort, tid) => { const e = $('sopa'); e.firstChild.textContent = rubrik; e.lastChild.textContent = text; e.style.setProperty('--sort', SORTFARG[sort]); e.hidden = false; lada.tid = tid; };
let vantar = null; // det Växeln ska säga när Börje har pratat klart
const sopor = {
  grepp: (sort, k) => {
    const tema = TURER[lage.tur].sopor, l = innehall(tema, sort), i = dra1(tema + sort, l.length), namn = `${sopnamn(tema, sort)}-${i}`; lage.halsat = lage.tid - (lage.tutT ?? -9) < 4; if (sort === 'ek') visaGava(i, k); lada.sak = l[i]; visaSopa(l[i][0], l[i][1], sort, 99);
    if (lada.vid !== lage.stopp && !fram().sett.includes('sopor/' + namn)) vantar = {namn, till: lage.tid + 9}; // rösten läser högst ett tips vid varje stopp, och varje tips bara en gång per spelare. Texten syns alltid.
  },
  ratt: () => { lada.tid = 3.5; },
  fel: sort => visaSopa(lada.sak[0], sort === 'ek' || sort === 'kanske' ? `Fel fack. Det här ska i ${KORT[sort] === 'ek' ? 'ekfacket' : 'Kanske'}.` : 'Fel fack. Det här är ' + NAMN[sort].toLowerCase() + '.', sort, 4),
};
const lasSopor = () => { if (!vantar) return; if (lage.tid > vantar.till || lage.slut) { vantar = null; return; } if (lage.tid < (lage.pratTill || 0)) return; const v = vantar; vantar = null; lada.vid = lage.stopp; L.prataSopa(v.namn, () => !lage.slut).then(t => { if (t) fram().sett.push('sopor/' + v.namn); }); };
// Skylten och rösten säger samma sak. Börje och Växelns sopprat väntar tills det är sagt.
const versal = t => t[0].toUpperCase() + t.slice(1);
let orgNr = 0; const omorganisera = () => { const n = orgNr++ % L.OMORG.length, tid = L.prata('omorg-' + n); skylta(K.bytte?.length ? `${versal(KORT[K.bytte[0][0]])} går på rast. In kommer ${KORT[K.bytte[0][1]]}!` : 'Omorganisation!', L.OMORG[n], Math.max(5.5, tid + .5)); $('bubbla').hidden = true; lage.pratTill = lage.tid + tid; lage.tystTill = Math.max(lage.tystTill || 0, lage.pratTill + 3); };
// Vad som händer med kärlen utöver poängen: rutiner, invigningar, gåvor och räkning
const RUT = n => fram().rutiner[n] || 0;
const handel = {
  gang: () => 1 + (lage.halsat ? .1 * RUT('halsa') : 0) + (TURER[lage.tur].natt || TURER[lage.tur].sno ? .1 * RUT('vast') : 0),
  tomt: (k, f, ratt) => {
    const a = fram().antal, sort = k.userData.sort; a.karl++; if (sort === 'glas') { lage.glas++; lage.klirr += K.klirr; } if (sort === 'ek') gavaIvag(f, ratt);
    if (ratt) { lage.radRatt++; if (lage.radRatt === 10) { lage.radRatt = 0; if (RUT('avvikelse')) { const n = 40 * RUT('avvikelse'); poang(n); sen(1.2, () => { plus(`Avvikelserapport: inget har avvikit. +${n}`); L.poangljud(true); }); } } jagSager('bra', .16); } else { lage.radRatt = 0; jagSager('kladd', .6); }
    const m = MILSTOLPAR[fram().milstolpar]; if (m && a.karl >= m[0]) { fram().milstolpar++; poang(m[1]); sen(1, () => { skylta(`${m[0]} kärl! +${m[1]} kudos`, m[2], 5); L.poangljud(true); L.applad(); }); }
  },
  sover: k => { plus('Schh! Kören sjunger', k); L.brus(.3, 3200, .06, .8); forsta1('regel/sover'); },
  vaknar: k => plus('Glaset är vaket', k),
  invigt: k => { L.smack(); L.applad(); plus('Invigt! Nu får du lyfta', k); k.getWorldPosition(vp3); vag.saker.stank('band', 22, vp3.x, vp3.y + 1, vp3.z, .5); if (gerd.visible) gerd.userData.hopp = 1; },
};
// Ekkärlet: det som ligger i syns när man lyfter. Töms det i rätt fack åker det med bilen, och flyger till Gerd som väntar längre fram på gatan.
const gavan = {o: null, i: 0, lage: 0, t: 0, f: null, fran: new T.Vector3(), till: new T.Vector3()}; // lage: 0 i kärlet, 1 faller ner i facket, 2 åker med, 3 flyger till Gerd, 4 framme
const visaGava = (i, k) => { gavan.o?.removeFromParent(); const o = gavan.o = gava(i); gavan.i = i; gavan.lage = gavan.t = 0; o.position.set(0, 1.35, 0); o.scale.setScalar(.9); k.userData.lock.rotation.x = -1.9; k.add(o); };
const slangGava = () => { const o = gavan.o; s.attach(o); o.getWorldPosition(gavan.fran); gavan.lage = 3; gavan.t = 0; gerdT = lage.tid; };
const gavaIvag = (f, ratt) => { const o = gavan.o; if (!o) return; if (!ratt) { o.removeFromParent(); gavan.o = null; return; } f.attach(o); gavan.f = f; gavan.fran.copy(o.position); gavan.till.set(0, 2.75, 0); gavan.lage = 1; gavan.t = 0; };
const flyttaGava = dt => {
  const o = gavan.o, l = gavan.lage; if (!o || !l) return;
  if (l === 1) { const t = gavan.t = Math.min(1, gavan.t + dt / .45); o.position.lerpVectors(gavan.fran, gavan.till, t * t); o.scale.setScalar(.9 + .1 * t); o.rotation.set(0, t * 2.6, 0); if (t === 1) { gavan.lage = 2; gavan.f.userData.studs = .7; L.plopp(4); if (lage.stopp >= lage.antalStopp) slangGava(); } } // efter sista stoppet kör man inte mer
  else if (l === 2) { if (!K.pa && B.z - gerd.position.z < 13) slangGava(); }
  else if (l === 3) {
    const t = gavan.t = Math.min(1, gavan.t + dt / 1.1); gavan.till.set(gerd.position.x + .1, .1, gerd.position.z - 1.25); o.position.lerpVectors(gavan.fran, gavan.till, t); o.position.y += Math.sin(t * Math.PI) * 2.6; o.scale.setScalar(1 + .15 * t); o.rotation.set(0, t * 9.4, 0);
    if (t === 1) { gavan.lage = 4; o.rotation.y = 1.2; gerd.userData.hopp = 1; L.poangljud(true); plus('Gerd hade önskat sig en!', gerd); sen(.4, () => lasUpp('gava/' + dra1('gava', 4))); }
  } else if (Math.abs(o.position.z - B.z) > 40) { o.removeFromParent(); gavan.o = null; }
};
const kran = byggKran({handel, sopor, s, bil, vag, sag: n => sag(n), plus, poang, omorg: () => omorganisera()}), K = kran.K, hinder = byggHinder({s, B, plus, poang, saker: vag.saker});
// De som bor i husen svarar genom dörren
const vid = p => ({getWorldPosition: v => v.set(p.x, p.y, p.z)});
vag.saker.svara = p => { const i = dra1('hus', HUSORD.length); plus(HUSORD[i], vid(p)); L.prataGatan('hus/hus-' + i, () => !lage.slut); };
// Gerd: hon säger något när hon hoppar undan, när man hälsar på henne och när man river något i närheten
let gerdT = -99; const gerdSager = (sort, minst) => {
  if (lage.tid - gerdT < minst || L.talar() || lage.tid < (lage.pratTill || 0) || lage.slut || !lage.kor) return; const i = dra1('gerd' + sort, GERD[sort].length), nar = gerdT = lage.tid;
  L.prataGatan(`gerd/${sort}-${i}`, () => !lage.slut && gerdT === nar).then(t => { if (lage.slut || (!t && L.talar())) return; bubbla('Gerd', GERD[sort][i]); lage.pratTill = lage.tid + (t || 2.6); lage.tystTill = Math.max(lage.tystTill || 0, lage.pratTill + 3); });
};
vag.saker.naraRiv = () => { bsteg(3); jagSager('riv', .25); if (Math.abs(gerd.position.z - B.z) < 24) gerdSager('riv', 14); };
L.hamtaManus(Object.keys(MANUS).filter(n => /^(regel|gava|nyheter)\//.test(n) || n.startsWith('jag/' + jagNamn)));
// Stegmål för Börje: gupp räknas som steg, och tio steg ger kudos
const bsteg = n => { if (!RUT('stegmal') || !lage.kor || lage.slut) return; const a = fram().antal, forr = Math.floor(a.steg / 10); a.steg += n; const ny = Math.floor(a.steg / 10) - forr; if (ny) { poang(5 * RUT('stegmal') * ny); if (lage.tid - (lage.stegT ?? -9) > 6) { lage.stegT = lage.tid; plus(`Börje: ${a.steg} steg. +${5 * RUT('stegmal') * ny}`); } } };
L.hamtaGatan([...HUSORD.map((_, i) => 'hus/hus-' + i), ...Object.entries(GERD).flatMap(([k, l]) => l.map((_, i) => `gerd/${k}-${i}`))]);
vag.saker.meddela = (t, p) => plus(t, vid(p));

// ---------- styrning ----------
// Introt visas första gången en spelare spelar. Politikerna hämtas i bakgrunden medan startsidan syns.
let film = null; const introKlart = hamtaIntro().then(() => { $('se-intro').hidden = false; return true; }, () => false);
const hoppaIn = () => { if (lage.kor) return; borjaTuren(); lage.kor = true; lage.t0 = lage.tid; forsta = true; sag('hoppa-in', true); setTimeout(() => { borje.visible = jag.visible = false; }, 700); };
const visaIntro = async () => {
  document.body.classList.remove('start'); document.body.classList.add('film'); $('laddar').hidden = false; const ljudet = L.starta(); L.vackRadio(); // ingen musik under introt
  const redo = await Promise.race([introKlart, new Promise(f => setTimeout(f, 12000, false))]); await ljudet.catch(() => {});
  const slut = () => { film = null; $('laddar').hidden = true; document.body.classList.remove('film'); fram().introt = 1; P.sparaFramsteg(); hoppaIn(); radio(gatansLat(0)); };
  if (!redo) return slut(); await laddaFigur(fram().figur); await L.tolkaIntroljud(); const ny = byggIntro(r, {du: fram().figur, kla: kladBil}); await ny.varm(); $('laddar').hidden = true; film = ny; film.starta(slut);
};
// Visar en film ur filmer.js mitt i spelet. Går den inte att hämta fortsätter spelet direkt.
const visaFilm = async val => {
  $('slut').hidden = true; document.body.classList.add('film'); $('laddar').hidden = false; L.spelaLat(-1);
  const redo = await Promise.race([Promise.all([introKlart, L.hamtaFilmljud(val.ljud), laddaFigur(fram().figur), ...(val.figurer || []).map(laddaFigur)]).then(() => true, () => false), new Promise(f => setTimeout(f, 15000, false))]);
  await L.tolkaIntroljud(); if (redo) { const ny = byggIntro(r, {...val, du: fram().figur, kla: kladBil}); await ny.varm(); $('laddar').hidden = true; await new Promise(f => { film = ny; film.starta(f); }); } $('laddar').hidden = true;
  film = null; document.body.classList.remove('film'); kladBil(); if (lat >= 0) L.spelaLat(lat, () => radio((lat + 1) % L.LATAR.length)); else L.spelaLat(-1);
};
// Det som händer mellan turerna: ett nytt kärl, en upphandling eller finalen. Räknas först när det är klart.
const klarHandelse = () => { fram().handelser++; P.sparaFramsteg(); lage.handelse = null; };
async function korHandelse(h, sen) {
  if (lage.upptagen) return; lage.upptagen = true; try {
    if (h.typ === 'karl') { await visaFilm(filmNyttKarl(h.nr)); fram().nya = Math.max(fram().nya, h.nr + 1); klarHandelse(); sen(); }
    if (h.typ === 'upphandling') { $('slut').hidden = true; await new Promise(f => depa.upphandling(f)); lage.handelse = null; kladBil(); sen(); }
    if (h.typ === 'final') { await visaFilm(FINAL1); lage.efterTorget = sen; nyTur(TORGET); lasUpp('final/priset', true); }
  } finally { lage.upptagen = false; }
}
async function slutPaFinalen() { if (lage.upptagen) return; lage.upptagen = true; try { await visaFilm(FINAL2); const f = fram(); if (!f.final) { f.final = 1; f.ager.tak.push('pris'); f.tak = 'pris'; poang(500); if (handelse(f.handelser).typ === 'final') f.handelser++; } kladBil(); P.sparaFramsteg(); (lage.efterTorget || (() => nyTur(0)))(); } finally { lage.upptagen = false; } }
$('film').onclick = e => { if (e.target.closest('#film-over')) film?.sluta(); else film?.tryck(); };
$('se-intro').onclick = visaIntro;
const borjaSpela = () => { if (!P.settIntrot()) return visaIntro(); document.body.classList.remove('start'); L.starta().then(hoppaIn, hoppaIn); radio(gatansLat(0)); };
$('kor').onclick = borjaSpela;
$('igen').onclick = () => nyTur(lage.tur); const nastaGata = () => nyTur((lage.tur + 1) % GATOR);
$('nasta').onclick = () => { if (lage.upptagen) return; const sedan = (lage.tur + 1) % GATOR; if (lage.handelse) korHandelse(lage.handelse, () => nyTur(sedan)); else nastaGata(); };
const I = document.querySelector('#spak i');
addEventListener('pointerdown', e => { if (!lage.kor || e.target.closest('button') || e.clientX > innerWidth * .5 || spak.id !== null) return; const k = $('spak').getBoundingClientRect(); spak.id = e.pointerId; spak.ox = k.left + k.width / 2; spak.oy = k.top + k.height / 2; if (Math.hypot(e.clientX - spak.ox, e.clientY - spak.oy) > k.width) { spak.ox = e.clientX; spak.oy = e.clientY; } dra(e); });
const dra = e => { if (e.pointerId !== spak.id) return; let x = (e.clientX - spak.ox) / 50, y = (e.clientY - spak.oy) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } spak.x = x; spak.y = y; I.style.transform = `translate(${x * 40}px,${y * 40}px)`; };
addEventListener('pointermove', dra);
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === spak.id) { spak.id = null; spak.x = spak.y = 0; I.style.transform = ''; } });
// Dra på högra sidan för att vrida kameran. Höjden sparas, sidled går tillbaka när man kör.
const blick = {id: null, x: 0, y: 0, g: 0, h: 0}; try { blick.h = +localStorage.getItem('sopbil-kamera') || 0; } catch {}
addEventListener('pointerdown', e => { if (!lage.kor || e.target.closest('button,#slut,#volym') || e.clientX <= innerWidth * .5 || blick.id !== null) return; blick.id = e.pointerId; blick.x = e.clientX; blick.y = e.clientY; });
addEventListener('pointermove', e => { if (e.pointerId !== blick.id) return; blick.g = klam(blick.g - (e.clientX - blick.x) * .005, -1.1, 1.1); blick.h = klam(blick.h + (e.clientY - blick.y) * .004, -.3, .6); blick.x = e.clientX; blick.y = e.clientY; });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === blick.id) { blick.id = null; try { localStorage.setItem('sopbil-kamera', blick.h.toFixed(3)); } catch {} } });
// Ett snabbt tryck på något i världen petar på det
const straleR = new T.Raycaster(), v2 = new T.Vector2(), v3 = new T.Vector3(); let tryckt = null;
function peka(x, y) {
  v2.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); kam.updateMatrixWorld(); straleR.setFromCamera(v2, kam); const ray = straleR.ray, nara = (o, h, rad) => { o.getWorldPosition(v3); v3.y += h; return o.visible && ray.distanceToPoint(v3) < rad; };
  if (nara(gerd, .9, .9)) { gerd.userData.hopp = 1; L.plopp(7); gerdSager('hej', 3); return 'gerd'; }
  if (flock[0].visible && flock.some(g => nara(g, .7, .7))) { L.snatter(); return 'gas'; }
  if (nara(bil.g, 2, 2.4)) { tut(); return 'bil'; }
  const vagn = bil.slap.find(v => nara(v.g, 1.2, 1.1)); if (vagn) { vagn.studs = 1; L.duns(); L.plopp(4); return 'slap'; }
  const k = K.pa ? null : vag.karl().find(k => !k.userData.fall && !k.userData.flyg && nara(k, .7, .7)); if (k) { k.userData.vagg = .7; L.skrammel(); return 'karl'; }
  const f = hinder.fasta.find(f => f.typ === 'bil' && nara(f.g, .8, 1.5)); if (f) { hinder.larm(); return 'parkerad'; }
  const a = vag.saker.traff(ray); if (a) { vag.saker.peta(a); return a.d.namn; }
  for (let i = Math.floor(-B.z / RUTA) - 1; i < -B.z / RUTA + 5; i++) for (const q of [-1, 1]) if ((q > 0 || !TURER[lage.tur].hav) && ray.distanceToPoint(v3.set(q * 14.5, 3, -i * RUTA - 7.5)) < 4) { vag.saker.hus(q * 14.5, -i * RUTA - 7.5); return 'hus'; }
}
addEventListener('pointerdown', e => { const k = $('spak').getBoundingClientRect(); tryckt = lage.kor && !lage.paus && !lage.slut && e.target === $('duk') && Math.hypot(e.clientX - k.left - k.width / 2, e.clientY - k.top - k.height / 2) > k.width * .6 ? {id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now()} : null; });
addEventListener('pointerup', e => { const p = tryckt; if (!p || p.id !== e.pointerId) return; tryckt = null; if (performance.now() - p.t < 300 && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 14) peka(p.x, p.y); });
const TANG = {ArrowUp: 'f', w: 'f', ArrowDown: 'b', s: 'b', ArrowLeft: 'v', a: 'v', ArrowRight: 'h', d: 'h'};
addEventListener('keydown', e => { if (TANG[e.key]) { tang[TANG[e.key]] = 1; e.preventDefault(); } if (e.key === ' ' && lage.kor && !e.repeat) { e.preventDefault(); knapp(); } });
addEventListener('keyup', e => { if (TANG[e.key]) tang[TANG[e.key]] = 0; });
const tut = () => { L.tutaMed(tutTyp(), TURER[lage.tur].natt); fram().antal.tut++; lage.tut = (lage.tut || 0) + 1; lage.tutT = lage.tid; if (TURER[lage.tur].natt && !lage.tystTut) { lage.tystTut = true; plus('(tut)'); } for (const f of folk) f.userData.hopp = 1; if (K.pa) kran.tuta(); else lage.tutade = lage.tid; };
const knapp = () => { if (lage.slut) return; if (K.pa) kran.tryck(); else if (lage.redo) parkera(); else tut(); };
$('lilla').addEventListener('pointerdown', e => { e.preventDefault(); tut(); }); // Man får lämna kärl kvar, men bara om man trycker två gånger
$('kor-vidare').onclick = () => { if (K.fas) return; const q = kran.aterstar().length; if (q && !(lage.lamna > lage.tid)) { lage.lamna = lage.tid + 4; $('kor-vidare').textContent = `${q} kärl kvar. Lämna ändå?`; return; } klartStopp(); };
for (const n of ['pointerup', 'touchend']) addEventListener(n, L.vack);
$('stor').addEventListener('pointerdown', e => { e.preventDefault(); if (lage.kor) knapp(); }); $('stor').onclick = e => { if (e.detail === 0 && lage.kor) knapp(); };
// Radion. En jingel spelas före låten när man byter gata, och efter varannan låt som får spela klart.
let lat = -1, iJingel = false, sedanJingel = 0;
const radiotext = t => { $('radio').textContent = 'Radio: ' + t; };
const radio = (nr, jingel = false) => {
  lat = nr >= L.LATAR.length ? -1 : nr; iJingel = jingel && lat >= 0; $('radio').setAttribute('aria-pressed', lat >= 0);
  if (iJingel) { sedanJingel = 0; radiotext('Radio Fjärhälla'); L.spelaJingel(() => radio(lat)); return; }
  radiotext(lat < 0 ? 'av' : L.LATAR[lat][1]); L.spelaLat(lat, () => radio((lat + 1) % L.LATAR.length, ++sedanJingel >= 2));
};
$('radio').onclick = () => radio(iJingel ? lat : lat + 1);
// Menyn: spelet står still så länge den är öppen, men musiken fortsätter så att man hör volymen.
// Den öppnas av sig själv om man byter app mitt i en tur.
const meny = visa => {
  if (visa && (film || depa.pa || lage.upptagen)) return; lage.paus = visa; $('meny').hidden = !visa; if (!visa) return;
  for (const e of document.querySelectorAll('.ibland')) e.hidden = !lage.kor;
  $('fortsatt').textContent = lage.kor && !lage.slut ? '▶ Fortsätt' : 'Stäng'; L.fart(0, 0); L.armljud(0);
};
$('menyknapp').onclick = () => meny(true); $('fortsatt').onclick = () => meny(false);
$('meny').addEventListener('click', e => { if (e.target === $('meny')) meny(false); });
$('vem').onclick = valkommen; $('meny-spelare').onclick = () => { if (lage.kor) return location.reload(); meny(false); valkommen(); };
$('om').onclick = () => { meny(false); kran.sluta(); lage.fram = null; nyTur(lage.tur); };
// Depån: samma bil flyttas in i en egen scen, och tillbaka ut när man är klar
const depa = byggDepa({r, bil, framsteg: fram, spara: P.sparaFramsteg, kla: () => kladBil(), bytFigur, tutTyp});
// Mitt i en tur väntar gatan precis som den är. Det man köper gäller så fort man är tillbaka.
const tillDepan = () => { meny(false); B.v = 0; kran.gomMark(); spak.id = null; spak.x = spak.y = 0; I.style.transform = ''; L.starta(); depa.oppna(() => { P.synka(); rundJag(); storlek(); kam.clearViewOffset(); if (lage.slut) $('slut').hidden = false; else K.snabb = 1 + .9 * styrka(fram().verktyg.arm); }); $('slut').hidden = true; };
for (const n of ['start-depa', 'slut-depa', 'meny-depa']) $(n).onclick = tillDepan;
// Provläge: tryck fem gånger på ordet Meny. Då kan man hoppa fram i spelet utan att spela i två timmar.
let hemligt = 0; $('menyrubrik').onclick = () => { if (++hemligt < 5) return; $('provlada').hidden = false; };
$('provlada').onclick = e => { const v = e.target.dataset.prov; if (!v) return; const f = fram(); if (v === 'kudos') { f.kudos += 2000; f.totalt += 2000; } if (v === 'pant') f.pant += 100; if (v === 'nasta') { const h = handelse(f.handelser); f.totalt = Math.max(f.totalt, h.krav); meny(false); if (!lage.kor) { document.body.classList.remove('start'); L.starta(); hoppaIn(); } lage.slut = true; const g = lage.tur < GATOR ? lage.tur : 0; korHandelse(h, () => nyTur(g)); } if (v === 'final') { while (handelse(f.handelser).typ !== 'final' && f.handelser < 6) { const h = handelse(f.handelser); if (h.typ === 'karl') f.nya = h.nr + 1; else f.period++; f.handelser++; } f.totalt = Math.max(f.totalt, 14000); } P.sparaFramsteg(); $('provsvar').textContent = `${f.kudos} kudos, ${f.pant} pant, ${4 + f.nya} kärl. Härnäst: ${handelse(f.handelser).typ} vid ${handelse(f.handelser).krav}.`; };
$('menyregler').onclick = () => setTimeout(kudosinfo, 0, true);
for (const b of document.querySelectorAll('.till-start')) b.onclick = () => { try { sessionStorage.setItem('sopbil-gator', '1'); } catch {} location.reload(); };
addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'p') meny(!lage.paus); });
document.addEventListener('visibilitychange', () => { if (document.hidden && lage.kor && !lage.slut) meny(true); L.paus(document.hidden); });
document.addEventListener('contextmenu', e => e.preventDefault());

// ---------- stoppen ----------
const ZON = 1.95; // bilens mitt, räknat från dess nollpunkt
const zon = G(s), zonfarg = new T.MeshBasicMaterial({color: 0xfff2a8, transparent: true, opacity: .3, depthWrite: false}), kantfarg = new T.MeshBasicMaterial({color: 0xffffff});
{ const p = (w, d, m, x, z) => { const o = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), m); o.position.set(x, .022, z); zon.add(o); }; p(3.1, 8.7, zonfarg, 0, 0); for (const q of [-1, 1]) { p(.12, 8.7, kantfarg, q * 1.55, 0); p(3.2, .12, kantfarg, 0, q * 4.35); } }
const nastaStopp = () => { let n = Math.max(1, Math.floor(-(B.z + 6) / RUTA)); while (!arStopp(n) || lage.gjorda.has(n) || stoppMitt(n) > B.z + 9) n++; return n; };
function parkera() {
  lage.redo = false; B.v = 0; B.ratt = 0; lage.stopp++; const fel = Math.abs(B.z + ZON - stoppMitt(lage.stoppNr)), tot = vag.rad(lage.stoppNr).length; kran.borja(lage.stopp, TURER[lage.tur].omorg, tot, lage.stoppNr); lage.antal += tot; lage.fram = {t: 0, x: B.x, z: B.z, a: B.a, tx: klam(B.x, 1.4, 2.1), tz: stoppMitt(lage.stoppNr) - ZON}; if (!sagda.farger) sag('farger', true);
  if (fel < INSTALLNINGAR.parkering) { poang(20); lage.park++; plus('Perfekt parkerat! +20'); L.poangljud(true); }
  if (vag.rad(lage.stoppNr).includes('ek')) { gerd.position.z = stoppMitt(lage.stoppNr) - (lage.stopp >= lage.antalStopp ? 9 : 32); gerd.position.x = 5.6; } // hon väntar längre fram, så att saken får åka med en bit
  if (lage.stopp === 1 && lage.tur === 0 && !fram().nya) skylta('Styr klon med spaken', 'Töm varje kärl i facket med samma färg.'); else if (lage.stopp === 1 && K.vind > 2) skylta('Det blåser', 'Vänta in rätt läge innan du tömmer.'); else if (lage.stopp === 2 && lage.tur === 0) skylta('Det rör sig i ett kärl', 'Tuta innan du lyfter det.');
}
// Hur många kärl som är kvar visas i rutan uppe till vänster
// Under körning: vad som är kvar och hur långt det är dit. Strecken är de stopp som är klara.
// Vid ett stopp: hur många kärl som är tömda. Strecken är flyten.
const visaAntal = () => {
  const kvar = lage.antalStopp - lage.stopp, meter = Math.max(0, Math.round((B.z + ZON - stoppMitt(lage.stoppNr)) / 5) * 5);
  const x = K.pa ? `${K.antal - kran.aterstar().length} av ${K.antal} kärl tömda` : kvar <= 0 ? 'Alla stopp klara!' : `${kvar === 1 ? 'Sista stoppet' : `${kvar} stopp kvar`}${meter ? `, ${meter} m fram` : ', stanna här'}`;
  if (lage.antalText !== x) { lage.antalText = x; $('antal').textContent = x; }
  const n = K.pa ? K.flyt : lage.stopp, nyckel = K.pa + ' ' + n; if (lage.streck !== nyckel) { lage.streck = nyckel; visaStreck(n, K.pa ? KRAN.maxFlyt : lage.antalStopp); }
};
function klartStopp() {
  lage.ratt += K.ratt; const b = K.ratt === K.antal ? Math.ceil(Math.max(0, K.klocka)) : 0; if (b) { poang(b); plus(`Alla rätt! Tidsbonus +${b}`); L.poangljud(true); }
  if (!K.pa) return; if (b) jagSager('bra', .5); P.sparaFramsteg(); lage.gjorda.add(lage.stoppNr); kran.sluta(); lage.stoppNr = nastaStopp(); if (lage.stopp >= lage.antalStopp) setTimeout(() => { if (lage.stopp >= lage.antalStopp) slut(); }, 1300); else if (lage.stopp === 1) sag('jo-da-gick'); if (lage.stopp === lage.antalStopp - 1 && lage.stopp) skylta('Ett stopp kvar!', 'Kör fram till nästa vita ruta.', 4); lage.lamna = 0;
}
const visaStreck = (n, av) => { const f = $('flyt'); f.classList.toggle('stopp', !K.pa); f.dataset.text = K.pa ? 'Flyt' : ''; f.replaceChildren(...Array.from({length: av}, (_, i) => Object.assign(document.createElement('i'), {className: i < n ? 'pa' : ''}))); };
// Som egen sida (utan de andra spelen) finns varken topplista eller meny
if (!window.Topplista) for (const e of document.querySelectorAll('[data-topplista],a[href="../"]')) e.hidden = true;
const visaPlats = n => { $('platsen').hidden = !n; $('platsen').textContent = `Plats ${n} på topplistan för ${TURER[lage.tur].namn}`; $('slutnamn').hidden = !!P.spelare(); };
$('slutnamn').onclick = () => P.fragaNamn(() => { if (P.spelare()) visaPlats(P.resultat(TURER[lage.tur].lista, lage.poang)); });
const TITLAR = [[0, 'Kärlpraktikant'], [350, 'Kärlassistent'], [600, 'Kärlhandläggare'], [850, 'Senior kärlhandläggare'], [1100, 'Diplomerad kärlstrateg']];
function slut() {
  if (lage.slut) return; lage.slut = true; skyltTid = 0; $('skylten').classList.remove('visa'); $('bubbla').hidden = true; senare = []; if (lage.tur === TORGET) return slutPaFinalen(); const f = fram(); f.antal.turer++; f.antal.rivna += vag.saker.rivna; f.antal.pasar += lage.pasar;
  // Diplomet för det man gjorde mest, och hur långt det är kvar till nästa kärl
  const dip = DIPLOM.find(d => d[2]({glas: lage.glas, klirr: lage.klirr, pasar: lage.pasar, pant: lage.pant, tut: lage.tut || 0, rivna: vag.saker.rivna, prick: K.prick, ratt: lage.ratt, antal: lage.antal})); f.diplom[dip[0]] = (f.diplom[dip[0]] || 0) + 1; $('diplomet').textContent = '🏅 ' + dip[1]; $('slutbild').src = `fig/${f.figur}.png`;
  const h = handelse(f.handelser), kvar = Math.max(0, h.krav - f.totalt); lage.handelse = kvar ? null : h; $('vidaretext').textContent = kvar ? `${kvar} kudos till ${h.typ === 'karl' ? 'ett kärl till' : h.typ === 'final' ? 'juryns besök' : 'nästa upphandling'}` : h.typ === 'karl' ? 'Kommunen har kommit på något' : h.typ === 'final' ? 'Juryn är här!' : 'Upphandlingen är klar'; const start = f.handelser ? handelse(f.handelser - 1).krav : 0; $('vidarestreck').style.width = klam((f.totalt - start) / (h.krav - start) * 100, 3, 100) + '%'; $('slut-depa').textContent = `🔧 Depån (${f.kudos})`; $('slut-depa').classList.toggle('puls', f.kudos >= 300 && !Object.values(f.verktyg).some(Boolean)); P.sparaFramsteg();
  const lista = TURER[lage.tur].lista, rekord = P.rekord(lista); visaPlats(P.resultat(lista, lage.poang)); P.synka(); $('slutlista').dataset.topplista = lista;
  $('titel').textContent = 'Din titel: ' + TITLAR.filter(t => lage.poang >= t[0]).pop()[1] + (lage.poang > rekord && rekord ? '. Nytt rekord' : '') + (vag.saker.rivna ? `. ${vag.saker.rivna} ${vag.saker.rivna === 1 ? 'skadeanmälan' : 'skadeanmälningar'}.` : '');
  $('siffror').replaceChildren(...[['Kudos', lage.poang], ['Rekord på gatan', Math.max(rekord, lage.poang)], ['Rätt fack', `${lage.ratt} av ${lage.antal}`], ['Längsta flyt', '×' + K.bastaFlyt], ['Pantburkar', lage.pant], ['Påsar på vägen', lage.pasar]].flatMap(([a, b]) => [Object.assign(document.createElement('dt'), {textContent: a}), Object.assign(document.createElement('dd'), {textContent: b})]));
  $('lardom').textContent = SOPOR[TURER[lage.tur].sopor].lardom; $('nasta').textContent = lage.handelse ? {karl: 'Se ditt nya kärl', upphandling: 'Till depån', final: 'Möt juryn'}[lage.handelse.typ] : 'Nästa: ' + TURER[(lage.tur + 1) % GATOR].namn; $('slut').hidden = false; sag('ett-varv-till', true);
}
const snoflingor = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(Float32Array.from({length: 1500}, (_, i) => [Math.random() * 44 - 22, Math.random() * 16, Math.random() * -48][i % 3]), 3)), new T.PointsMaterial({color: 0xffffff, size: .13, transparent: true, opacity: .9})); snoflingor.frustumCulled = false; snoflingor.visible = false; s.add(snoflingor);
// strålkastare på natten: två ljusfläckar på vägen
const stralar = G(bil.g); { const m = new T.MeshBasicMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 100, 4, 64, 70, 64); g.addColorStop(0, 'rgba(255,235,180,.75)'); g.addColorStop(1, 'rgba(255,225,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })()}); for (const q of [-1, 1]) { const o = new T.Mesh(new T.PlaneGeometry(4.4, 13).rotateX(-Math.PI / 2), m); o.position.set(q * .9, .05, -10.2); stralar.add(o); } stralar.visible = false; }
function valjGata(i) {
  const t = TURER[i], f = fram(); lage.tur = i; lage.antalStopp = t.stopp || INSTALLNINGAR.stopp; lage.sorter = t.sorter ? {a: t.sorter, b: t.sorter, maste: null} : dagensSorter(f.nya, f.final); vag.satTema(t); vag.satSorter(lage.sorter); K.snabb = 1 + .9 * styrka(f.verktyg.arm); K.tyngd = 0; bil.tomFacken(); kran.nollstall(); bil.satSlap(ALLA.slice(0, 4 + f.nya).filter(o => !bil.fack.some(k => k.userData.sort === o))); lage.fikor = t.lista ? [2 + Math.floor(Math.random() * 2) * 3, ...(RUT('fika') ? [8, 11] : [])] : []; lage.fika = 0; sol.satTema(t); K.vind = t.vind || 0; snoflingor.visible = !!t.sno; stralar.visible = !!t.natt; Object.assign(B, {x: 1.75, z: 0, v: 0, a: 0, va: 0, ratt: 0}); vag.uppdatera(0); lage.gassZ = hinder.ny(t, n => stoppMitt(1 + n * 3), t.lista && [...lage.sorter.a, ...lage.sorter.b].includes('metall'));
  [...$('turer').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i)); lagda.clear(); for (const p of [...pasar, ...flock, ...burkar, ...fikor]) p.visible = false; { const te = TURER[i].sopor; L.hamtaSopor([...new Set([...lage.sorter.a, ...lage.sorter.b])].flatMap(o => innehall(te, o).map((_, n) => `${sopnamn(te, o)}-${n}`))); } gerd.position.set(5.6, .1, -20);
}
// En gata kan ha en egen låt. Har man stängt av radion förblir den av.
const gatansLat = annars => { const n = L.LATAR.findIndex(l => l[0] === TURER[lage.tur].lat); return n < 0 ? annars : n; };
function nyTur(i) { $('slut').hidden = true; senare = []; gavan.o?.removeFromParent(); gavan.o = null; lada.vid = -1; $('pant').textContent = lage.pant = 0; vantar = null; L.tystna(); valjGata(i); if (lat >= 0 && gatansLat(lat) !== lat) radio(gatansLat(lat), true); Object.assign(lage, {slut: false, poang: 0, antal: 0, stopp: 0, ratt: 0, pasar: 0, tut: 0, glas: 0, klirr: 0, park: 0, radRatt: 0, handelse: null, gjorda: new Set()}); $('poang').textContent = 0; kran.nollstall(); lage.stoppNr = 1; forsta = true; skylta(TURER[i].namn, TURER[i].text); borjaTuren(); }
// Efter några sekunder: vilka kärl som gäller i dag, och regeln för det nyaste
const borjaTuren = () => {
  const f = fram(), o = lage.sorter, n = !f.final && NYA[f.nya - 1]; if (lage.tur === TORGET) return; if (n && !f.sett.includes('regel/' + n.sort)) { sen(4, () => { skylta(n.regel, n.tips, 7); forsta1('regel/' + n.sort); }); } else { if (f.nya) sen(3.6, () => skylta('Dagens kärl', versal(o.a.map(t => KORT[t]).join(', ')), 3.6)); sen(9, () => jagSager('start')); }
};
lage.gjorda = new Set(); lage.stoppNr = 1;
$('turer').append(...TURER.slice(0, GATOR).map((t, i) => Object.assign(document.createElement('button'), {textContent: t.namn, onclick: () => valjGata(i)})));

// ---------- hundpåsar och gäss på vägen ----------
const PAS = .62, pasar = [...Array(12)].map(() => { const p = pase(); p.visible = false; p.scale.setScalar(PAS); s.add(p); return p; }), flock = [...Array(5)].map(() => { const g = gas(); g.visible = false; g.scale.setScalar(1.15); s.add(g); return g; });
const burk = () => { const g = G(null), f = [0x39c46a, 0xe23b6a, 0x2f8fe0][burk.n = (burk.n + 1 || 0) % 3]; cyl(g, .2, .2, .62, new T.MeshStandardMaterial({color: f, metalness: .55, roughness: .28}), 0, .42, 0); cyl(g, .16, .2, .06, krom, 0, .76, 0); cyl(g, .2, .16, .06, krom, 0, .08, 0); box(g, .3, .2, .3, .04, new T.MeshStandardMaterial({color: 0xffe14a, metalness: .3, roughness: .4}), 0, .42, 0, 0, .78, 0); return bak(g); };
const burkar = [...Array(12)].map(() => { const b = burk(); b.visible = false; s.add(b); return b; });
const fikor = [0, 1, 2].map(() => { const t = termos(); t.visible = false; s.add(t); return t; });
const lagda = new Set(); let gasNr = 0, gasGar = 0;
function vagen(dt) {
  const t = lage.tid, har = Math.floor(-B.z / RUTA);
  for (let n = Math.max(0, har); n < har + 5; n++) {
    if (arStopp(n) || lagda.has(n)) continue; lagda.add(n);
    for (let i = 0; i < 2; i++) { const p = pasar.find(p => !p.visible); if (!p) break; p.visible = true; p.userData.tagen = 0; p.position.set(Math.sin(n * 2.1 + i * 2.2) * 2.2, .02, -n * RUTA - 2 - i * 8); }
    if (n > 0) for (let i = 0; i < (SOPOR[TURER[lage.tur].sopor].pant ? 3 : 1); i++) { const b = burkar.find(b => !b.visible); if (!b) break; b.visible = true; b.userData.tagen = 0; b.scale.setScalar(.82); b.position.set(Math.sin(n * 1.7 + 2) * 1.9, .05, -n * RUTA - 4 - i * 2.4); }
    if (lage.fikor.includes(n)) { const b = fikor.find(b => !b.visible); if (b) { b.visible = true; b.userData.tagen = 0; b.scale.setScalar(1.15); b.position.set(n % 2 ? .6 : 2.2, .02, -n * RUTA - 13); } }
    const gz = (lage.gassZ || []).find(z => Math.floor(-z / RUTA) === n); if (gz !== undefined && !flock[0].visible) { gasNr = n; gasGar = 0; flock.forEach((g, i) => { g.visible = true; g.position.set(-2.6 + i * 1.3, 0, gz + Math.sin(i * 2.3) * 1.1); g.rotation.y = 1.2 + Math.sin(i * 4); }); }
  }
  // Magneten: hur långt från bilen man når. Det som tas dras in mot bilen.
  const nar = 1.5 + 3 * styrka(fram().verktyg.magnet), dra = p => { p.position.x += (B.x - p.position.x) * Math.min(1, dt * 5); };
  for (const b of fikor) if (b.visible) {
    if (b.userData.tagen) { b.userData.tagen -= dt * 2.6; b.position.y += dt * 7; b.scale.setScalar(1.15 * Math.max(.01, b.userData.tagen)); if (b.userData.tagen <= .02) b.visible = false; continue; }
    b.rotation.y = t * 1.8; b.position.y = .1 + Math.sin(t * 3) * .08; const dz = b.position.z - B.z; if (dz > 16) b.visible = false; else if (dz > -40 && lage.kor) forsta1('regel/fika');
    if (Math.abs(b.position.x - B.x) < Math.max(1.8, nar) && dz > -4.2 && dz < 3) { b.userData.tagen = 1; lage.fika = t + 5 + 3 * RUT('fika'); plus('Fika! Full fart'); L.poangljud(true); L.brus(.5, 1500, .2, .5); }
  }
  for (const p of pasar) if (p.visible) {
    if (p.userData.tagen) { dra(p); p.userData.tagen -= dt * 3; p.position.y += dt * 9; p.scale.setScalar(PAS * Math.max(.01, p.userData.tagen)); if (p.userData.tagen <= .02) { p.visible = false; p.scale.setScalar(PAS); } continue; }
    p.rotation.y = t * 1.6; const dz = p.position.z - B.z; if (dz > 16) p.visible = false;
    else if (Math.abs(p.position.x - B.x) < nar && dz > -4.2 && dz < 3) { p.userData.tagen = 1; lage.pasar++; poang(5); lage.rad = t - lage.pasT < 3 ? lage.rad + 1 : 0; lage.pasT = t; L.plopp(lage.rad); }
  }
  for (const b of burkar) if (b.visible) {
    if (b.userData.tagen) { dra(b); b.userData.tagen -= dt * 2.4; b.position.y += dt * 8; b.rotation.y += dt * 14; b.scale.setScalar(.82 * Math.max(.01, b.userData.tagen)); if (b.userData.tagen <= .02) b.visible = false; continue; }
    b.rotation.y = t * 2.2; const dz = b.position.z - B.z; if (dz > 16) b.visible = false;
    else if (dz > -30 && !sagda.pant && t > (lage.pratTill || 0) + .5 && !K.pa) sag('pant', true);
    if (Math.abs(b.position.x - B.x) < nar && dz > -4.2 && dz < 3) { b.userData.tagen = 1; $('pant').textContent = ++lage.pant; fram().pant++; fram().antal.pant++; poang(10); plus('Pant! +10'); L.ton(988, .07, .1, 'triangle'); L.ton(1319, .22, .1, 'triangle', .07); if (lage.pant === 5) sag('pant2', true); }
  }
  // Gässen flyttar sig bara om man tutar
  if (!flock[0].visible) return 99; const av = B.z - 4 - flock[2].position.z;
  if (!gasGar && lage.tutade > t - .1 && av < 24 && av > -2) { gasGar = .01; L.snatter(false, .3); const n = 15 + 10 * RUT('backvarnare'); poang(n); plus(`Fri väg! +${n}`); }
  if (gasGar) gasGar += dt;
  flock.forEach((g, i) => { const q = i < 2 ? -1 : 1; if (gasGar) { g.rotation.y = q * Math.PI / 2; g.position.x += q * dt * (3.4 + i * .3 + 2 * RUT('backvarnare')); g.position.y = Math.abs(Math.sin(t * 13 + i)) * .16; } else { g.rotation.y += Math.sin(t * 1.3 + i * 2) * dt * .8; g.position.y = 0; } for (const w of g.userData.vingar) w.rotation.z = gasGar ? w.userData.sida * Math.sin(t * 30 + i) * .8 : 0; });
  if (gasGar > 3.2 || av < -20) flock.forEach(g => { g.visible = false; }); if (gasGar) return 99;
  if (av < 5 && av > -2 && !lage.hint) { lage.hint = true; skylta('Gässen har bygglov', 'Tuta så flyttar de sig.'); } return av;
}

valjGata(0); arLaddat();

// ---------- Radio Fjärhälla: nyheter ----------
// Högst en var tredje minut, bara när man kör och har radion på. Varje nyhet kommer en gång innan de börjar om.
let nyhetT = 70; const NYHETER = Object.keys(MANUS).filter(n => n.startsWith('nyheter/')), KRAV = {'nyheter/fem': f => f.nya === 1, 'nyheter/kanske': f => f.nya >= 3, 'nyheter/vann': f => f.final, 'nyheter/riktning': f => f.nya >= 2, 'nyheter/anbud': f => f.period, 'nyheter/jav': f => f.period, 'nyheter/krav': f => f.period};
function nyheter(t) {
  if (t < nyhetT || lat < 0 || iJingel || B.v < 3 || t < (lage.pratTill || 0) + 2 || L.talar() || lage.tur === TORGET) return; const f = fram(), kan = NYHETER.filter(n => !KRAV[n] || KRAV[n](f)); let nya = kan.filter(n => !f.sett.includes(n)); if (!nya.length) { f.sett = f.sett.filter(n => !n.startsWith('nyheter/')); nya = kan; }
  const n = nya[Math.floor(Math.random() * nya.length)]; if (!lasUpp(n)) return; f.sett.push(n); nyhetT = t + 180; for (const [i, x] of [880, 1175, 1480].entries()) L.ton(x, .12, .05, 'triangle', i * .1);
}

// ---------- varje bild ----------
function uppdatera(dt) {
  lage.tid += dt; if (senare.length) { const nu = senare.filter(q => q.t <= lage.tid); if (nu.length) { senare = senare.filter(q => q.t > lage.tid); for (const q of nu) q.gor(); } } flyttaGava(dt); const t = lage.tid, pratar = t < (lage.pratTill || 0);
  const fri = lage.kor && !K.pa && !lage.slut && K.in < .5, gassAv = vagen(dt); let gasp = fri ? klam(-(Math.abs(spak.y) > .12 ? spak.y : 0) + (tang.f || 0) - (tang.b || 0), -1, 1) : 0, jx = klam(spak.x + (tang.h || 0) - (tang.v || 0), -1, 1), jy = klam(spak.y + (tang.b || 0) - (tang.f || 0), -1, 1), sv = fri ? jx : 0; if (gassAv < 9 && gassAv > -2 && gasp > 0 && Math.abs(B.x) < 5) gasp = Math.min(gasp, Math.max(0, (gassAv - 1.6) / 9)); const gas = gasp;
  // Motorn i depån höjer farten, och termosen gör det en liten stund
  const motor = 1 + .6 * styrka(fram().verktyg.motor), topp = INSTALLNINGAR.toppfart * motor * (lage.fika > t ? 1.35 : 1), drag = INSTALLNINGAR.gas * motor * (lage.fika > t ? 1.6 : 1);
  const vill = gas > 0 ? gas * topp : gas * INSTALLNINGAR.backfart, okar = Math.abs(vill) > Math.abs(B.v) && vill * B.v >= 0;
  const forr = B.v; B.v += klam(vill - B.v, -(okar ? drag : INSTALLNINGAR.broms * motor) * dt, (okar ? drag : INSTALLNINGAR.broms * motor) * dt);
  B.ratt += (sv * Math.abs(sv) * INSTALLNINGAR.styrning - B.ratt) * Math.min(1, dt * 7); 
  B.a -= B.v / 5 * Math.tan(B.ratt) * dt; B.a = klam(B.a, -.6, .6);
  // Bilen rätar inte upp sig själv. Den står kvar snett tills man svänger tillbaka.
  const halt = TURER[lage.tur].halt; B.va = halt ? B.va + (B.a - B.va) * Math.min(1, dt * 2.3) : B.a; B.x -= Math.sin(B.va) * B.v * dt; B.z -= Math.cos(B.va) * B.v * dt;
  const skak = lage.kor && !lage.slut ? hinder.uppdatera(dt, t, bil.slap) : 0; if (skak && !lage.skakade) bsteg(4); lage.skakade = skak;
  // Man får köra av vägen, ända fram till husen. Nosen stannar vid trappan.
  { const nos = B.x - Math.sin(B.a) * 3.6, m = klam(nos, -9.4, 9.4); if (m !== nos) { if (Math.abs(B.v) > 2 && fri) { const q = Math.sign(nos), i = Math.round((-B.z - 7.5) / RUTA); if ((q > 0 || !TURER[lage.tur].hav) && Math.abs(B.z - 3.6 + i * RUTA + 7.5) < 5) { vag.saker.hus(q * 14.5, -i * RUTA - 7.5); } } B.x = klam(B.x + m - nos, -8.6, 8.6); } else B.x = klam(B.x, -8.6, 8.6); }
  const gras = klam((Math.abs(B.x) - 3.6) / 1.2, 0, 1); if (gras && lage.kor) B.v *= 1 - gras * Math.min(1, dt * .35);
  bil.draSlap(B, dt, K.pa); B.v *= vag.saker.uppdatera(dt, B, fri, bil.slap);
  const g = bil.g; g.position.set(B.x, gras * .1, B.z); g.rotation.y = B.a;
  B.gung += ((B.v - forr) / Math.max(dt, .001) * .004 - B.gung) * Math.min(1, dt * 6); bil.kaross.rotation.x = B.gung; bil.kaross.position.y = Math.sin(t * 34) * .006 * (lage.kor ? 1 : 0) + (skak * .12 + gras * .05 * Math.min(1, Math.abs(B.v) / 5)) * Math.abs(Math.sin(t * 19)); bil.kaross.rotation.z = -B.ratt * B.v * .006 - K.tyngd; bil.liv(t);
  for (const h of bil.hjul) { h.r.rotation.x -= B.v / .8 * dt; if (h.fram) h.w.rotation.y = -B.ratt; }
  const bl = K.pa || B.v < -.1; bil.blink.forEach((b, i) => { b.material.emissiveIntensity = bl ? (Math.sin(t * 9 + i * Math.PI) > 0 ? 4 : .3) : .8; });
  if (B.v < -.3 && t > (lage.pip || 0)) { if (RUT('backvarnare')) { L.tutaMed('forlat'); if (!lage.forlat) { lage.forlat = true; plus('Förlåt, förlåt, förlåt'); } lage.pip = t + 1; } else { L.ton(1050, .32, .035, 'square'); lage.pip = t + .75; } }
  L.fart(B.v, gas); sol.flytta(B.z, !lage.kor); vag.uppdatera(B.z); g.updateMatrixWorld(true);

  // krockar med kärl
  for (const k of vag.karl()) {
    const u = k.userData;
    if (u.fall) { u.fall += dt; const f = u.fall < .45 ? mjuk(u.fall / .45) : u.fall > 1.8 ? 1 - mjuk(Math.min(1, (u.fall - 1.8) / .4)) : 1; k.rotation.z = f * 1.45 * u.hall; if (u.fall > 2.2) { u.fall = 0; k.rotation.z = 0; } continue; }
    if (!fri || u.flyg) continue; const p = kran.lokal(k); if (p.x < 1.75 && p.x > -2 && p.z > -4.3 && p.z < 4.6 && Math.abs(B.v) > .4) { u.fall = .001; u.hall = B.v > 0 ? 1 : -1; L.duns(); L.skrammel(); B.v *= .5; sag('missa-tunna'); }
  }
  if (fri) nyheter(t); { const q = hinder.fasta.find(f => f.typ === 'rondell'); if (fri && q && B.z - q.z < 46 && B.z > q.z) forsta1('regel/rondell'); }
  // stoppet och kranen
  const mitt = stoppMitt(lage.stoppNr), fel = B.z + ZON - mitt; zon.visible = lage.kor && !K.pa && !lage.slut && lage.stopp < lage.antalStopp; zon.position.set(1.9, 0, mitt); 
  if (fri && B.z < mitt - ZON - 14) { lage.gjorda.add(lage.stoppNr); lage.stoppNr = nastaStopp(); skylta('Du körde förbi!', 'Det står fler kärl längre fram.', 4); }
  lage.redo = zon.visible && fri && Math.abs(fel) < 2.6 && Math.abs(B.v) < 1.2 && B.x > -3.3 && B.x < 4 && kran.finns(mitt);
  // Hela rutan blir grön när man står rätt, alltså när knappen ARM fungerar
  zonfarg.color.set(lage.redo ? 0x2fe06a : 0xfff2a8); kantfarg.color.set(lage.redo ? 0x2fe06a : 0xffffff); zonfarg.opacity = (lage.redo ? .5 : .26) + Math.sin(t * 4) * .08;
  // Bilen rullar själv den sista biten in i rutan, så att klon alltid når alla kärl
  if (lage.fram) { const f = lage.fram, k = mjuk(Math.min(1, f.t += dt / .8)); B.x = f.x + (f.tx - f.x) * k; B.z = f.z + (f.tz - f.z) * k; B.a = B.va = f.a * (1 - k); B.v = 0; if (f.t >= 1) lage.fram = null; }
  if (lage.lamna && lage.lamna < lage.tid) { lage.lamna = 0; } if (!lage.lamna && $('kor-vidare').textContent !== 'Kör vidare') $('kor-vidare').textContent = 'Kör vidare';
  visaAntal();
  const svar = kran.uppdatera(dt, jx, jy); if (K.pa && K.vantaUt > .7) klartStopp();
  const stor = $('stor'), text = K.pa ? K.org ? 'TITTA' : K.kar ? 'TÖM' : 'GREPP' : lage.redo ? 'ARM' : 'TUT', klass = K.pa ? K.org ? '' : svar === 'ratt' || svar === 'grepp' ? 'redo' : '' : lage.redo ? 'redo' : '';
  if (lage.rop !== text + klass) { lage.rop = text + klass; stor.textContent = text; stor.className = 'spel ' + klass; document.body.classList.toggle('kran', K.pa); $('lilla').hidden = $('kor-vidare').hidden = $('tid').hidden = !K.pa; }
  if (K.pa) { $('tid').firstChild.style.transform = `scaleX(${Math.max(0, K.klocka / (K.tid || 1))})`; }
  if (snoflingor.visible) { const p = snoflingor.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (1.6 + i % 5 * .3), x = p.getX(i) + dt * (.8 + Math.sin(t + i) * .7); if (y < 0) y += 16; if (x > 22) x -= 44; p.setXY(i, x, y); } p.needsUpdate = true; snoflingor.position.z = kp.z + 4; }
  lasSopor();
  if (lada.tid > 0) { lada.tid -= dt; if (lada.tid <= 0 || (!K.pa && lada.tid > 4)) { $('sopa').hidden = true; lada.tid = 0; } $('sopa').style.visibility = skyltTid > 0 ? 'hidden' : ''; }
  if (skyltTid > 0) { skyltTid -= dt; if (skyltTid <= 0) $('skylten').classList.remove('visa'); }

  // folk
  for (const f of folk) if (f.visible) { f.userData.liv(t, pratar && (f === borje || (f === gerd && $('vemprat').textContent === 'Gerd'))); const h = f.userData.hopp || 0; if (h > 0) { f.userData.hopp = h - dt * 2.4; f.position.y = (f === gerd ? .1 : 0) + Math.max(0, Math.sin(h * Math.PI)) * .3; } }
  // Gerd hinner alltid undan. Hon har varit med förr.
  { const p = gerd.position, dz = B.z - p.z, nara = lage.kor && dz > -5.5 && dz < 15, vill = nara && B.x > 2.6 ? Math.max(5.6, B.x + 3.3) : 5.6; if (vill > p.x + .3 && !gerd.userData.undan) { gerd.userData.undan = true; gerd.userData.hopp = 1; plus('Gerd var snabbare', gerd); gerdSager('undan', 4); } else if (lage.kor && !K.pa && dz > 0 && dz < 11 && Math.abs(B.v) < 9) gerdSager('hej', 25); if (!nara) gerd.userData.undan = false; p.x += (vill - p.x) * Math.min(1, dt * (vill > p.x ? 6 : 1.2)); if (nara && dz < 5.5 && B.x > 2.6) p.x = Math.max(p.x, B.x + 2.3); }
  if (gerd.position.z > B.z + 14) gerd.position.z = -(Math.floor(-B.z / 16) + 4) * 16 - 4.6;
  if (!pratar && !$('bubbla').hidden && t > (lage.pratTill || 0) + .8) $('bubbla').hidden = true;
  if (lage.kor) { lage.stilla = Math.abs(B.v) < .1 && !lage.slut && !jx && !jy ? lage.stilla + dt : 0; if (lage.stilla > 45 && !K.pa) { sag('int-brattom'); lage.stilla = 0; } }
  kamera(dt);
}
// ---------- kameran ----------
// (kp och kt är där kameran är, vp och vt dit den vill)
let fikaSyn = 0, langd = 0; const kp = new T.Vector3(), kt = new T.Vector3(), vp = new T.Vector3(), vt = new T.Vector3(); let forsta = true, lutar = 0;
function kamera(dt) {
  if (!lage.kor) { vp.set(.9 + Math.sin(lage.tid * .3) * .15, 1.75, -10.6); vt.set(2.1, 1.75, -5); }
  else { lutar += ((K.pa ? 1 : 0) - lutar) * Math.min(1, dt * 2.6); const q = mjuk(klam(lutar, 0, 1)), x = B.x * .75, kz = (K.z - 1.95) * .22; langd += (bil.slap.length - langd) * Math.min(1, dt * 2); // kameran backar lite för varje vagn på släpet
    vp.set(x + blanda(1.6, 9, q), blanda(10 + langd * 1.1, 6.7, q), B.z + blanda(12.6 + langd * 1.5, 2.7 + kz, q)); vt.set(x + blanda(.5, .3, q), blanda(0, 2.55, q), B.z + blanda(-13.5 + langd * 1.5, 1.95 + kz, q)); vp.sub(vt).multiplyScalar(lins(blanda(54 + (fikaSyn += ((lage.fika > lage.tid ? 9 : 0) - fikaSyn) * Math.min(1, dt * 3)), 60, q))).add(vt); }
  if (lage.kor) { // fingrets vridning: runt bilen, och upp eller ner
    if (blick.id === null) blick.g *= 1 - Math.min(1, dt * (Math.abs(B.v) > 1 ? 1.6 : 0)); const mx = B.x, mz = B.z, dx = vp.x - mx, dz = vp.z - mz, c = Math.cos(blick.g), n = Math.sin(blick.g); vp.set(mx + dx * c + dz * n, vp.y + blick.h * 11, mz - dx * n + dz * c); const ax = vt.x - mx, az = vt.z - mz; vt.set(mx + ax * c + az * n, vt.y, mz - ax * n + az * c); }
  const k = forsta ? 1 : 1 - Math.exp(-dt * (lage.kor && lage.tid - lage.t0 < 2.5 ? 2.2 : 7)); kp.lerp(vp, k); kt.lerp(vt, k); forsta = false; kam.position.copy(kp); kam.lookAt(kt);
}

// ---------- mätning och automatisk skärpa ----------
const mat = {n: 0, t: 0, samst: 0, langsam: 0, snabb: 0, visa: true};
// Volymen: två reglage som sparas
const niva = {ljud: 1, musik: .7}; try { Object.assign(niva, JSON.parse(localStorage.getItem('sopbil-volym') || '{}')); } catch {}
for (const n of ['ljud', 'musik']) { const e = $('v-' + n); e.value = niva[n] * 100; e.oninput = () => { niva[n] = e.value / 100; L.volym({...niva}); try { localStorage.setItem('sopbil-volym', JSON.stringify(niva)); } catch {} }; e.onchange = () => { if (n === 'ljud') L.plopp(5); }; } L.volym({...niva});
// Tryck på kudosrutan för att se hur man får kudos
const kudosinfo = visa => { $('kudosinfo').hidden = !visa; $('kudos').setAttribute('aria-expanded', visa); };
$('kudos').onclick = () => kudosinfo(true); $('kudos').onkeydown = e => { if (e.key === 'Enter') kudosinfo($('kudosinfo').hidden); };
addEventListener('pointerdown', () => { if (!$('kudosinfo').hidden) kudosinfo(false); });
$('matning').hidden = !new URLSearchParams(location.search).has('mat'); // öppna sopbil/?mat för att se bilder per sekund
$('matning').onclick = () => { mat.visa = !mat.visa; $('matning').textContent = mat.visa ? 'Mäter' : 'fps'; };
function matt(ms) {
  mat.n++; mat.t += ms; mat.samst = Math.max(mat.samst, ms); if (mat.t < 1000) return;
  const fps = Math.round(mat.n / mat.t * 1000); lage.fps = fps; if (mat.visa) $('matning').textContent = `${fps} bilder/s\nSkärpa ${skarpa.toFixed(1)}, längsta ${Math.round(mat.samst)} ms\nLjud ${L.status()}`;
  if (lage.tid > 3) { mat.langsam = fps < 50 ? mat.langsam + 1 : 0; if (mat.langsam >= 2 && skarpa > INSTALLNINGAR.skarpaMin) { skarpa = Math.max(INSTALLNINGAR.skarpaMin, skarpa - .25); mat.langsam = 0; storlek(); } }
  lage.info = {anrop: r.info.render.calls, trianglar: r.info.render.triangles}; mat.n = mat.t = mat.samst = 0;
}
let senast = 0;
function bilden(nu) {
  requestAnimationFrame(bilden); const ms = nu - senast; senast = nu; if (ms > 1000 || document.hidden || (!storlek() && lage.paus && !depa.pa)) return;
  r.info.reset(); if (depa.pa) { depa.uppdatera(Math.min(ms / 1000, .05)); r.render(depa.s, depa.kam); } else if (film) { film.uppdatera(Math.min(ms / 1000, .05)); if (film) r.render(film.s, film.kam); } else { if (!lage.paus) uppdatera(Math.min(ms / 1000, .05)); r.render(s, kam); } matt(ms);
}
requestAnimationFrame(t => { senast = t; requestAnimationFrame(bilden); });
window.prov = {fram, depa, korHandelse, kladBil, bytFigur, handelse, TORGET, visaFilm, get nyhetT() { return nyhetT; }, set nyhetT(v) { nyhetT = v; }, r, peka, gerd, kam, slut, storlek, sopor, get film() { return film; }, ritaFilm: () => { r.info.reset(); r.render(film.s, film.kam); return {...r.info.render}; }, B, K, hinder, nyTur, valjGata, blick, lage, vag, bil, kran, uppdatera, knapp, tut, spak, rita: () => { r.info.reset(); r.render(s, kam); return {...r.info.render}; }}; // för automatiska tester
