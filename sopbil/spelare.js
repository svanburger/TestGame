// =====================================================================
//  SPELARE – vem som spelar, spelarens rekord och resultaten till topplistan
//
//  I webbläsaren sparas:
//    sopbil-spelare   [{id, namn, rekord: {sopskola: 1499, ...}}]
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

export const spelare = () => aktiv;
export const vald = () => !!aktiv || gast; // har man svarat på vem som spelar?
const nyttId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), n => 'abcdefghijkmnpqrstuvwxyz23456789'[n % 32]).join('');
const visaNamn = () => { $('vem').textContent = aktiv ? `${aktiv.namn} spelar. Byt` : 'Vem spelar?'; };

function valj(namn) {
  namn = namn.trim().replace(/\s+/g, ' ').slice(0, LANGST); if (!namn) return;
  aktiv = alla.find(s => s.namn.toLowerCase() === namn.toLowerCase()); if (!aktiv) alla.push(aktiv = {id: nyttId(), namn, rekord: {}});
  alla = [aktiv, ...alla.filter(s => s !== aktiv)]; gast = false; stang(true);
}
function stang(valt) { if (valt) { spara(); visaNamn(); } document.activeElement?.blur(); $('namnruta').hidden = true; const k = klar; klar = null; if (valt) k?.(); }

// Frågar vem som spelar. "sen" körs direkt i trycket, så att iPhone låter ljudet starta.
export function fragaNamn(sen) {
  klar = sen; $('namnfalt').value = '';
  // Namn från de andra spelen föreslås också, så att man slipper skriva
  const jul = las('jul-spelare', []), forr = las('topplista-namn', []), namn = new Map();
  for (const n of [...alla.map(s => s.namn), ...(Array.isArray(forr) ? forr : []), ...(Array.isArray(jul) ? jul.map(s => s?.namn) : [])]) if (typeof n === 'string' && n.trim()) { const k = n.trim().slice(0, LANGST); if (!namn.has(k.toLowerCase())) namn.set(k.toLowerCase(), k); }
  $('kanda').replaceChildren(...[...namn.values()].slice(0, 6).map(n => Object.assign(document.createElement('button'), {type: 'button', textContent: n, onclick: () => valj(n)})));
  $('namnruta').hidden = false; if (!namn.size && matchMedia('(hover:hover)').matches) $('namnfalt').focus();
}
$('namnform').onsubmit = e => { e.preventDefault(); if ($('namnfalt').value.trim()) valj($('namnfalt').value); else $('namnfalt').focus(); };
$('utan-namn').onclick = () => { aktiv = null; gast = true; stang(true); };
$('namnruta').addEventListener('pointerdown', e => { if (e.target === $('namnruta')) stang(false); });
// Medan rutan är öppen ska tangenterna inte styra bilen
addEventListener('keydown', e => { if ($('namnruta').hidden) return; if (e.key === 'Escape') stang(false); e.stopPropagation(); }, true);
$('vem').onclick = () => fragaNamn(); visaNamn();

export const rekord = lista => (aktiv ? aktiv.rekord : gastRekord)[lista] || 0;
// Sparar resultatet från en gata. Svarar med platsen på topplistan om det blev ett nytt rekord, annars 0.
export function resultat(lista, poang) {
  const r = aktiv ? aktiv.rekord : gastRekord; if (!(poang > (r[lista] || 0))) return 0; r[lista] = poang; if (!aktiv) return 0; spara();
  if (!window.Topplista) return 0; const vem = {namn: aktiv.namn, spelare: aktiv.id};
  const plats = Topplista.nyttResultat(lista, poang, vem); Topplista.nyttResultat('sopbil', Object.values(r).reduce((a, b) => a + b, 0), vem); return plats || 0;
}
