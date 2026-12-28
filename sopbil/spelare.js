// =====================================================================
//  SPELARE – vem som spelar, spelarens rekord och resultaten till topplistan
//
//  I webbläsaren sparas:
//    sopbil-spelare   [{id, namn, rekord: {sopskola: 1499, ...}, framsteg: {kudos, totalt, pant, ...}}]
//    sopbil-gast      framsteg för den som spelar utan namn
//    sopbil-aktiv     id för den som spelar, eller "gast" (spelar utan namn)
//  id:t är hemligt. Det gör att varje spelare har en enda rad på topplistan.
// =====================================================================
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
export const framsteg = () => { if (!aktiv) return gastF; if (!klara.has(aktiv)) { const forr = aktiv.framsteg, summa = Object.values(aktiv.rekord || {}).reduce((a, b) => a + b, 0); aktiv.framsteg = fyll(forr); if (!forr) aktiv.framsteg.kudos = aktiv.framsteg.totalt = summa; klara.add(aktiv); } return aktiv.framsteg; };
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
  $('forare').replaceChildren(...alla.map(s => { const k = document.createElement('button'), b = new Image(), f = s.framsteg?.figur; b.src = `fig/${ANSIKTEN.includes(f) ? f : 'idris'}.png`; b.alt = ''; k.append(b, s.namn); k.onclick = () => { klar = sen; valj(s.namn); }; return k; }));
  $('ny-forare').textContent = alla.length ? '＋ Ny spelare' : 'Skriv ditt namn'; $('ny-forare').classList.toggle('forst', !alla.length); $('ny-forare').onclick = () => fragaNamn(sen, true);
}
const visaNamn = () => { $('vem').textContent = aktiv ? `${aktiv.namn} spelar. Byt` : 'Vem spelar?'; };

function valj(namn) {
  namn = namn.trim().replace(/\s+/g, ' ').slice(0, LANGST); if (!namn) return;
  aktiv = alla.find(s => s.namn.toLowerCase() === namn.toLowerCase()); if (!aktiv) { alla.push(aktiv = {id: nyttId(), namn, rekord: {}}); if (gastF.totalt || gastF.pant || JSON.stringify(gastF.ager) !== JSON.stringify(NYTT().ager)) { aktiv.framsteg = gastF; gastF = NYTT(); try { localStorage.removeItem('sopbil-gast'); } catch {} } } // gästens framsteg följer med
  alla = [aktiv, ...alla.filter(s => s !== aktiv)]; gast = false; stang(true);
}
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
  const plats = Topplista.nyttResultat(lista, poang, vem); Topplista.nyttResultat('sopbil', Object.values(r).reduce((a, b) => a + b, 0), vem); return plats || 0;
}
