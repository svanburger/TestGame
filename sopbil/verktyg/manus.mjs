// Skriver ut alla repliker som inte är inlästa, per röst, med antal tecken och ungefärlig kostnad.
// Kör: node verktyg/manus.mjs   (eller --json för en lista till inspelningen)
import {MANUS, INLAST, ROSTNAMN} from '../manus.js';
const kvar = Object.entries(MANUS).filter(([n]) => !INLAST.has(n)), HALVA = .4, HELA = .8; // uppmätta krediter per tecken, före och efter nyår
if (process.argv.includes('--json')) { console.log(JSON.stringify(kvar.map(([n, [v, t]]) => ({fil: n, rost: v, text: t})), null, 1)); process.exit(); }
const per = {}; for (const [n, [v, t]] of kvar) (per[v] ??= []).push([n, t]);
let alla = 0; for (const [v, l] of Object.entries(per)) { const c = l.reduce((a, [, t]) => a + t.length, 0); alla += c; console.log(`\n## ${ROSTNAMN[v]}: ${l.length} repliker, ${c} tecken, cirka ${Math.round(c * HALVA)} krediter`); for (const [n, t] of l) console.log(`- ${t}  (${n})`); }
console.log(`\nTotalt ${kvar.length} repliker, ${alla} tecken. Halva priset: cirka ${Math.round(alla * HALVA)} krediter. Fullt pris: cirka ${Math.round(alla * HELA)}.`);
