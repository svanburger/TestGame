// =====================================================================
//  MOLN – spela vidare på en annan enhet
//
//  En spelare väljer fyra siffror. Med namnet och siffrorna hämtas
//  framstegen på en annan enhet. De sparas i Supabase (se profiler.sql).
//
//  Allt sparas alltid på enheten först. Utan internet händer inget mer,
//  och nästa gång det finns internet slås enheternas framsteg ihop.
// =====================================================================
const VANTA = 8000;
export const finns = () => !!window.Topplista?.anropa;
const anropa = (funktion, data) => finns() ? Promise.race([Topplista.anropa(funktion, data), new Promise((_, nej) => setTimeout(nej, VANTA, new Error('för långsamt')))]) : Promise.reject(new Error('ingen databas'));
export const valjKod = (id, namn, kod, data) => anropa('valj_profilkod', {p_spelare: id, p_namn: namn, p_kod: kod, p_data: data});
export const hamta = (namn, kod) => anropa('hamta_profil', {p_namn: namn, p_kod: kod});
export const spara = (id, version, data) => anropa('spara_profil', {p_spelare: id, p_version: version, p_data: data});
// Hur bilen ser ut, till topplistan (se sopbilar.sql). Svarar true om det gick.
export const sparaBil = (id, utseende) => anropa('spara_sopbil', {p_spelare: id, p_utseende: utseende});

// Sådant man samlar på sig läggs ihop. Andra tal kan bara öka, så där gäller det största.
const SAMLAS = new Set(['kudos', 'totalt', 'pant', 'karl', 'pasar', 'tut', 'turer', 'rivna', 'steg']);
const VALDA = new Set(['framsteg.marken']); // listor man väljer i, där något också kan tas bort
const lika = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// bas = så såg det ut när den här enheten senast var i takt, har = enheten nu, dar = det som är sparat i molnet
export function slaIhop(bas, har, dar, stig = '') {
  if (har === undefined) return dar; if (dar === undefined) return har;
  const namn = stig.split('.').pop();
  if (typeof har === 'number' && typeof dar === 'number') return SAMLAS.has(namn) ? Math.max(0, dar + har - (typeof bas === 'number' ? bas : 0)) : Math.max(har, dar);
  if (Array.isArray(har) && Array.isArray(dar) && !VALDA.has(stig)) return [...new Set([...dar, ...har])];
  if (har && dar && typeof har === 'object' && typeof dar === 'object' && !Array.isArray(har)) return Object.fromEntries([...new Set([...Object.keys(dar), ...Object.keys(har)])].map(k => [k, slaIhop(bas?.[k], har[k], dar[k], stig ? stig + '.' + k : k)]));
  return bas === undefined || lika(har, bas) ? dar : har; // något man har valt: det som ändrades här, annars det i molnet
}
