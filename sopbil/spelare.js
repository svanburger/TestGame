// =====================================================================
//  SPELARE – vem som spelar, spelarens rekord och resultaten till topplistan
//
//  I webbläsaren sparas:
//    sopbil-spelare   [{id, namn, rekord: {sopskola: 1499, ...}, framsteg: {kudos, totalt, pant, ...}}]
//    sopbil-gast      framsteg för den som spelar utan namn
//    sopbil-aktiv     id för den som spelar, eller "gast" (spelar utan namn)
//  En spelare som har valt fyra siffror har också moln: {kod, version, bas}, se moln.js.
//  id:t är hemligt. Det gör att varje spelare har en enda rad på topplistan.
// =====================================================================
import * as M from './moln.js';
import {packa as packaBil} from './utseende.js';

const $ = id => document.getElementById(id), LANGST = 12;
const las = (n, annars) => { try { return JSON.parse(localStorage.getItem(n)) ?? annars; } catch { return annars; } };
const lasText = n => { try { return localStorage.getItem(n); } catch { return null; } };
const spara = () => { try { localStorage.setItem('sopbil-spelare', JSON.stringify(alla)); localStorage.setItem('sopbil-aktiv', aktiv ? aktiv.id : gast ? 'gast' : ''); } catch {} };

let alla = las('sopbil-spelare', []); if (!Array.isArray(alla)) alla = [];
let gast = lasText('sopbil-aktiv') === 'gast', aktiv = alla.find(s => s.id === lasText('sopbil-aktiv')) || null, klar = null;
const gastRekord = {};

// ---------- framsteg: plånbok, verktyg och pynt ----------
// kudos och pant är det man har kvar att handla för. totalt är allt man har tjänat, och det låser upp nya kärl.
const NYTT = () => ({kudos: 0, totalt: 0, pant: 0, handelser: 0, nya: 0, final: 0, period: 0, rutiner: {}, verktyg: {arm: 0, motor: 0, magnet: 0}, ager: {lack: ['gul'], monster: ['inget'], tuta: ['egen'], tak: ['inget'], marken: []}, lack: 'gul', monster: 'inget', tuta: 'egen', tak: 'inget', marken: [], figur: 'idris', introt: 0, diplom: {}, milstolpar: 0, sett: [], antal: {karl: 0, pant: 0, pasar: 0, tut: 0, turer: 0, rivna: 0, steg: 0}});
const fyll = f => { const n = NYTT(); if (!f || typeof f !== 'object') return n; const ut = {...n, ...f}; for (const k of ['verktyg', 'ager', 'antal']) ut[k] = {...n[k], ...f[k]}; return ut; };
let gastF = fyll(las('sopbil-gast', null)); const klara = new WeakSet();
// Den som har spelat sedan tidigare får börja med det hon redan har tjänat
const framstegFor = s => { if (!klara.has(s)) { const forr = s.framsteg, summa = Object.values(s.rekord || {}).reduce((a, b) => a + b, 0); s.framsteg = fyll(forr); if (!forr) s.framsteg.kudos = s.framsteg.totalt = summa; klara.add(s); } return s.framsteg; };
export const framsteg = () => aktiv ? framstegFor(aktiv) : gastF;
export const sparaFramsteg = () => { framsteg(); if (aktiv) return spara(); try { localStorage.setItem('sopbil-gast', JSON.stringify(gastF)); } catch {} };
let bytt = () => {}; export const narSpelarenByts = f => { bytt = f; };
addEventListener('pagehide', () => sparaFramsteg());

export const spelare = () => aktiv;
export const vald = () => !!aktiv || gast; // har man svarat på vem som spelar?
// Introt visas en gång för varje spelare. Den som redan har kört slipper det.
export const settIntrot = () => { const f = framsteg(); return !!(f.introt || f.totalt || f.antal.turer); };
const nyttId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), n => 'abcdefghijkmnpqrstuvwxyz23456789'[n % 32]).join('');
// Välkomstskärmen: en knapp per spelare, med ansiktet på den figur man kör som. "sen" körs direkt i trycket.
const ANSIKTEN = ['idris', 'alva', 'noor', 'elton', 'tuva'];
export function visaForare(sen) {
  $('forare').replaceChildren(...alla.map(s => { const k = document.createElement('button'), b = new Image(), f = s.framsteg?.figur; b.src = `fig/${ANSIKTEN.includes(f) ? f : 'idris'}.png`; b.alt = ''; k.append(b, s.namn); k.onclick = () => { klar = sen; ta(s); }; return k; }));
  enhetsknapp(); $('byt-enhet').onclick = () => alla.length > 1 ? fragaVem() : visaKod(null, alla[0]);
  $('har-kod').hidden = !M.finns(); $('har-kod').onclick = () => visaKod(sen);
  $('ny-forare').textContent = alla.length ? '＋ Ny spelare' : 'Skriv ditt namn'; $('ny-forare').classList.toggle('forst', !alla.length); $('ny-forare').onclick = () => fragaNamn(sen, true);
}
const visaNamn = () => { $('vem').textContent = aktiv ? `${aktiv.namn} spelar. Byt` : 'Vem spelar?'; };

function valj(namn) {
  namn = namn.trim().replace(/\s+/g, ' ').slice(0, LANGST); if (!namn) return;
  aktiv = alla.find(s => s.namn.toLowerCase() === namn.toLowerCase()); if (!aktiv) { alla.push(aktiv = {id: nyttId(), namn, rekord: {}}); if (gastF.totalt || gastF.pant || JSON.stringify(gastF.ager) !== JSON.stringify(NYTT().ager)) { aktiv.framsteg = gastF; gastF = NYTT(); try { localStorage.removeItem('sopbil-gast'); } catch {} } } // gästens framsteg följer med
  ta(aktiv);
}
function ta(s) { aktiv = s; alla = [s, ...alla.filter(a => a !== s)]; gast = false; stang(true); }
function stang(valt) { if (valt) { spara(); visaNamn(); } document.activeElement?.blur(); $('namnruta').hidden = true; const k = klar; klar = null; if (valt) { bytt(); k?.(); } }

// Frågar vem som spelar. "sen" körs direkt i trycket, så att iPhone låter ljudet starta.
export function fragaNamn(sen, bara) { // bara = visa inte dem som redan har en egen knapp på välkomstskärmen
  klar = sen; $('namnfalt').value = '';
  // Namn från de andra spelen föreslås också, så att man slipper skriva
  const jul = las('jul-spelare', []), forr = las('topplista-namn', []), namn = new Map();
  for (const n of [...alla.map(s => s.namn), ...(Array.isArray(forr) ? forr : []), ...(Array.isArray(jul) ? jul.map(s => s?.namn) : [])]) if (typeof n === 'string' && n.trim()) { const k = n.trim().slice(0, LANGST); if (!namn.has(k.toLowerCase())) namn.set(k.toLowerCase(), k); }
  if (bara) for (const s of alla) namn.delete(s.namn.toLowerCase());
  $('kanda').replaceChildren(...[...namn.values()].slice(0, 6).map(n => Object.assign(document.createElement('button'), {type: 'button', textContent: n, onclick: () => valj(n)})));
  $('namnruta').hidden = false; if (!namn.size && matchMedia('(hover:hover)').matches) $('namnfalt').focus();
}
$('namnform').onsubmit = e => { e.preventDefault(); if ($('namnfalt').value.trim()) valj($('namnfalt').value); else $('namnfalt').focus(); };
$('utan-namn').onclick = () => { aktiv = null; gast = true; stang(true); };
$('namnruta').addEventListener('pointerdown', e => { if (e.target === $('namnruta')) stang(false); });
// Medan rutan är öppen ska tangenterna inte styra bilen
addEventListener('keydown', e => { if ($('namnruta').hidden) return; if (e.key === 'Escape') stang(false); e.stopPropagation(); }, true);
visaNamn();

export const rekord = lista => (aktiv ? aktiv.rekord : gastRekord)[lista] || 0;
// Sparar resultatet från en gata. Svarar med platsen på topplistan om det blev ett nytt rekord, annars 0.
export function resultat(lista, poang) {
  const r = aktiv ? aktiv.rekord : gastRekord; if (!(poang > (r[lista] || 0))) return 0; r[lista] = poang; if (!aktiv) return 0; spara();
  if (!window.Topplista) return 0; const vem = {namn: aktiv.namn, spelare: aktiv.id};
  delete aktiv.bil; setTimeout(sparaBil, 5000); // när resultatet har hunnit fram
  const plats = Topplista.nyttResultat(lista, poang, vem); Topplista.nyttResultat('sopbil', Object.values(r).reduce((a, b) => a + b, 0), vem); return plats || 0;
}

// ---------- samma spelare på flera enheter ----------
const paket = s => JSON.parse(JSON.stringify({framsteg: s.framsteg, rekord: s.rekord}));
const packaUpp = (s, d) => { s.framsteg = Object.assign(s.framsteg || {}, fyll(d.framsteg)); s.rekord = Object.assign(s.rekord || {}, d.rekord); klara.add(s); };
let synkar = null;
// Hur bilen ser ut visas på topplistan. Skickas bara när något har ändrats och spelaren är med på listan.
function sparaBil() {
  const s = aktiv; if (!s || !M.finns() || !Object.keys(s.rekord || {}).length) return; const u = packaBil(framsteg()); if (u === s.bil) return;
  M.sparaBil(s.id, u).then(ok => { if (ok === true) { s.bil = u; spara(); } }, () => {});
}
// Skickar det nya till molnet och hämtar det som har hänt på andra enheter. Utan internet händer ingenting, och då försöker spelet igen senare.
export function synka() {
  sparaBil();
  const s = aktiv; if (!s?.moln || synkar) return synkar || Promise.resolve(); framsteg();
  return synkar = (async () => {
    for (let i = 0; i < 4; i++) {
      const nu = paket(s), svar = await M.spara(s.id, s.moln.version, nu);
      if (svar.svar === 'saknas') { delete s.moln; break; }
      if (svar.svar === 'ok') { s.moln.version = svar.version; s.moln.bas = nu; break; }
      packaUpp(s, M.slaIhop(s.moln.bas, paket(s), svar.data)); s.moln.version = svar.version; s.moln.bas = svar.data; if (s === aktiv) bytt();
    }
    spara();
  })().catch(() => {}).finally(() => { synkar = null; if (aktiv !== s) return synka(); }); // någon annan började spela under tiden
}
addEventListener('online', () => synka()); document.addEventListener('visibilitychange', () => synka());

// Rutan har två lägen: välja siffror för den som spelar, eller hämta en spelare med namn och siffror
let hamtar = null, hittad = null, galler = null; // galler = den som väljer siffror
const enhetsknapp = () => { $('byt-enhet').hidden = !M.finns() || !alla.length; };
const kodSvar = t => { $('kodsvar').textContent = t; }, stangKod = () => { document.activeElement?.blur(); $('kodruta').hidden = true; hamtar = hittad = null; };
// På välkomstskärmen, när flera spelar på samma enhet
function fragaVem() {
  hamtar = hittad = galler = null; $('kodrubrik').textContent = 'Byt enhet'; $('kodtext').textContent = 'Vem ska fortsätta på en annan enhet?'; $('kodfraga').hidden = $('kodform').querySelector('.rad').hidden = true; $('kodvem').hidden = false; kodSvar('');
  $('kodvem').replaceChildren(...alla.map(s => Object.assign(document.createElement('button'), {type: 'button', textContent: s.namn, onclick: () => visaKod(null, s)}))); $('kodruta').hidden = false;
}
function visaKod(sen, s = aktiv) {
  hamtar = sen || null; hittad = null; galler = s; const kod = !sen && s?.moln?.kod; $('kodfraga').hidden = $('kodvem').hidden = true; $('kodform').querySelector('.rad').hidden = false; kodSvar('');
  $('kodrubrik').textContent = sen ? 'Välkommen tillbaka' : kod ? `${s.namn} har koden ${kod}` : 'Byt enhet'; $('kodnamn').hidden = !sen; $('kodnamn').value = $('kodfalt').value = '';
  $('kodtext').textContent = sen ? 'Skriv ditt namn och dina fyra siffror.' : kod ? `Öppna spelet på den andra enheten och tryck på "Jag har en kod". Skriv ${s.namn} och ${kod}. Vill du byta siffror skriver du nya här.` : `Välj fyra siffror som du kommer ihåg, ${s.namn}. Med ditt namn och siffrorna fortsätter du på en annan enhet.`;
  $('kodruta').hidden = false;
}
$('meny-kod').hidden = !M.finns(); $('meny-kod').onclick = () => aktiv ? visaKod() : fragaNamn(() => { if (aktiv) visaKod(); });
$('kodstang').onclick = stangKod; $('kodruta').addEventListener('pointerdown', e => { if (e.target === $('kodruta')) stangKod(); });
addEventListener('keydown', e => { if ($('kodruta').hidden) return; if (e.key === 'Escape') stangKod(); e.stopPropagation(); }, true);
const LATTA = k => /^(\d)\1{3}$/.test(k) || '0123456789'.includes(k) || '9876543210'.includes(k);
const klarMedHamtning = s => { const k = hamtar; stangKod(); klar = k; ta(s); };
$('kodform').onsubmit = async e => {
  e.preventDefault(); if ($('kodform').upptagen || hittad) return; const kod = $('kodfalt').value.trim(), namn = $('kodnamn').value.trim().replace(/\s+/g, ' '), sen = hamtar, s = galler;
  if (sen && !namn) return kodSvar('Skriv ditt namn också.'); if (!/^\d{4}$/.test(kod)) return kodSvar('Koden ska vara fyra siffror.');
  if (!sen && LATTA(kod)) return kodSvar('De siffrorna är för lätta att gissa. Välj några andra.');
  $('kodform').upptagen = true; kodSvar('Vänta lite …'); const oppen = () => !$('kodruta').hidden && hamtar === sen && (sen || galler === s);
  try {
    if (!sen) {
      framstegFor(s); const nu = paket(s), svar = await M.valjKod(s.id, s.namn, kod, nu);
      if (svar.svar === 'ok') { s.moln = s.moln ? {...s.moln, kod} : {kod, version: svar.version, bas: nu}; spara(); synka(); if (oppen()) { visaKod(null, s); kodSvar('Klart! Kom ihåg siffrorna.'); } }
      else if (oppen()) kodSvar(svar.svar === 'upptagen' ? 'De siffrorna går inte att välja. Ta några andra.' : 'Det blev för många försök. Vänta en timme.');
    } else {
      const svar = await M.hamta(namn, kod); if (!oppen()) return;
      if (svar.svar !== 'ok') return kodSvar(svar.svar === 'fel' ? 'Namnet och siffrorna hör inte ihop. Försök igen.' : 'Det blev för många försök. Vänta en timme.');
      const moln = {kod, version: svar.version, bas: svar.data}, redan = alla.find(a => a.id === svar.spelare);
      if (redan) { if (redan.moln) redan.moln.kod = kod; else { redan.moln = moln; packaUpp(redan, svar.data); } return klarMedHamtning(redan); }
      hittad = {id: svar.spelare, namn: svar.namn, moln, data: svar.data}; const samma = alla.find(a => a.namn.toLowerCase() === svar.namn.toLowerCase());
      if (!samma) return laggTill();
      $('kodtext').textContent = `Det finns redan en ${samma.namn} på den här enheten. Är det samma person?`; $('kodform').querySelector('.rad').hidden = true; $('kodfraga').hidden = false; kodSvar('');
      $('kod-samma').onclick = () => { samma.framsteg = fyll(samma.framsteg); packaUpp(samma, M.slaIhop(undefined, paket(samma), hittad.data)); samma.id = hittad.id; samma.moln = moln; klarMedHamtning(samma); };
      $('kod-annan').onclick = laggTill;
    }
  } catch { if (oppen()) kodSvar('Det går inte att nå kommunen just nu. Kontrollera internet och försök igen.'); } finally { $('kodform').upptagen = false; }
};
function laggTill() { const s = {id: hittad.id, namn: hittad.namn, rekord: {}, moln: hittad.moln}; packaUpp(s, hittad.data); alla.push(s); klarMedHamtning(s); }
