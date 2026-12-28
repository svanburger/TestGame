// =====================================================================
//  UTSEENDE – hur en spelares bil ser ut, som en kort text
//
//  Den sparas i databasen (se sopbilar.sql), så att topplistan kan visa
//  allas bilar. Exempel: "rod.ko.anka.2.1.0.3|bajs,flakH,1.2,2.6,0.1,0.8"
//  Det är lack.mönster.tak.arm.motor.magnet.bolag och sedan märkena:
//  vilket, del av bilen, läge framåt, höjd, vridning och storlek.
//  Det som kommer från databasen kan vem som helst ha skrivit. Därför
//  används bara sådant som finns i spelet, och tal inom rimliga gränser.
// =====================================================================
import {LACK, MONSTER, TAK, MARKEN, MAXMARKEN, bolag} from './affar.js';

const SIDOR = ['flakH', 'flakV', 'hyttH', 'hyttV'];
const tal = (n, lag, hog) => Math.min(hog, Math.max(lag, Number(n) || 0)), kort = n => String(+tal(n, -99, 99).toFixed(2));
const finns = (lista, id, annars) => typeof id === 'string' && Object.hasOwn(lista, id) ? id : annars;

export const packa = f => [
  [finns(LACK, f?.lack, 'gul'), finns(MONSTER, f?.monster, 'inget'), finns(TAK, f?.tak, 'inget'), ...['arm', 'motor', 'magnet'].map(v => tal(f?.verktyg?.[v], 0, 99) | 0), tal(f?.period, 0, 999) | 0].join('.'),
  ...(Array.isArray(f?.marken) ? f.marken : []).filter(m => finns(MARKEN, m?.m) && SIDOR.includes(m.d)).slice(-MAXMARKEN).map(m => [m.m, m.d, kort(m.x), kort(m.y), kort(m.v), kort(m.s ?? 1)].join(',')),
].join('|');

// Tillbaka till det som bilens satUtseende vill ha
export function packaUpp(text) {
  const [forst, ...marken] = String(text || '').split('|'), [l, m, t, arm, motor, magnet, period] = forst.split('.'), p = tal(period, 0, 999) | 0;
  return {
    lack: finns(LACK, l, 'gul'), monster: finns(MONSTER, m, 'inget'), tak: finns(TAK, t, 'inget'), bolag: bolag(p), forraBolag: p ? bolag(p - 1) : '',
    verktyg: {arm: tal(arm, 0, 99) | 0, motor: tal(motor, 0, 99) | 0, magnet: tal(magnet, 0, 99) | 0},
    marken: marken.slice(0, MAXMARKEN).map(k => k.split(',')).filter(([n, d]) => finns(MARKEN, n) && SIDOR.includes(d)).map(([n, d, x, y, v, s], i) => ({m: n, d, x: tal(x, -4, 4.5), y: tal(y, 1.5, 4), v: tal(v, -7, 7), s: tal(s, .2, 2), o: i % 8 * .0015})),
  };
}
