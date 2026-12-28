// =====================================================================
//  SORTER – alla kärl, i den ordning kommunen hittar på dem, och när
//  nya kärl, upphandlingar och finalen kommer. Allt är data: vill man ha
//  ett nytt kärl lägger man till en rad här och soporna i sopor.js.
// =====================================================================
export const ALLA = ['mat', 'papper', 'plast', 'rest', 'glas', 'metall', 'kanske', 'ek'];
export const FARG = {mat: 0x7a4b2a, papper: 0x2f74c4, plast: 0xf0862b, rest: 0x3b4147, glas: 0x2f9e58, metall: 0xb4bec8, kanske: 0x9a5fc4, ek: 0xe0b878};
// Vad som far ut när man tömmer
export const SKRAP = {mat: [0x7a4b2a, 0x7da544, 0xd8473a], papper: [0xe9e2d0, 0xc8b58c, 0x9cc3e6], plast: [0xf0862b, 0xf4d03a, 0x6bc4e0], rest: [0x3b4147, 0x6a6f76, 0x9b7f8f], glas: [0x3fae6a, 0xd9f0e4, 0x8a5a2a], metall: [0xc9d2da, 0x9aa4ae, 0xd8473a], kanske: [0x9a5fc4, 0xf4d03a, 0x6bc4e0], ek: [0xe0b878, 0xb98a4a, 0x7da544]};
export const NAMN = {mat: 'Matavfall', papper: 'Pappersförpackning', plast: 'Plastförpackning', rest: 'Restavfall', glas: 'Glasförpackning', metall: 'Metall', kanske: 'Kanske', ek: 'Kärl, ek'};
export const KORT = {mat: 'mat', papper: 'papper', plast: 'plast', rest: 'restavfall', glas: 'glas', metall: 'metall', kanske: 'Kanske', ek: 'ek'};

// Kommunens nya kärl. regel visas som skylt första turen, tips förklarar vad man gör.
export const NYA = [
  {sort: 'glas', antal: 'fem', regel: 'Inget glas när kören sjunger', tips: 'Lyft glaset lugnt. Hör du klockorna sover kärlet.'},
  {sort: 'metall', antal: 'sex', regel: 'Sväng bara i rondell', tips: 'Metall är tungt. Kör runt rondellen på höger sida.'},
  {sort: 'kanske', antal: 'sju', regel: 'Inget kärl töms innan det är invigt', tips: 'Klipp bandet med klon. Sedan får du lyfta.'},
  {sort: 'ek', antal: 'åtta', regel: 'Släng inget som någon vill ha', tips: 'Töm i ekfacket, så får rätt granne det.'},
];

// Vad som händer, och hur många kudos man ska ha tjänat totalt innan det händer. Högst en händelse per tur.
const HANDELSER = [['karl', 1500, 0], ['karl', 4000, 1], ['upphandling', 5500], ['karl', 7500, 2], ['upphandling', 10000], ['karl', 12000, 3], ['final', 14000]];
const SEDAN = 3500; // efter finalen kommer en ny upphandling varje gång man har tjänat så här mycket till
export const handelse = nr => { const h = HANDELSER[nr]; return h ? {typ: h[0], krav: h[1], nr: h[2]} : {typ: 'upphandling', krav: HANDELSER.at(-1)[1] + SEDAN * (nr - HANDELSER.length + 1)}; };

// Vilka fyra fack bilen har. a gäller från början av turen, b efter omorganisationen.
export function dagensSorter(nya, final) {
  const oppna = ALLA.slice(0, 4 + nya); if (!nya) return {a: [...oppna], b: [...oppna], maste: null};
  const dra = l => l.splice(Math.floor(Math.random() * l.length), 1)[0], ordna = l => ALLA.filter(x => l.includes(x));
  const maste = final ? ALLA[4 + Math.floor(Math.random() * 4)] : oppna.at(-1), rest = oppna.filter(x => x !== maste), a = [maste, dra(rest), dra(rest), dra(rest)], b = [...a]; b[1 + Math.floor(Math.random() * 3)] = dra(rest);
  return {a: ordna(a), b: ordna(b), maste};
}
