// Lägger ihop rösterna i färre filer, så att telefonen slipper hämta tusen små.
//   node konto/verktyg/paket.mjs <mapp>   skriver paket.js och paket-<grupp>-<nr>.mp3 dit. Spelet använder dem om paket.js laddas före roster.js.
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const ut = process.argv[2], har = path.join(path.dirname(new URL(import.meta.url).pathname), ".."), MAX = 1.5e6;
// Mejl och fika hämtas först när de behövs och får därför mindre paket
const nycklar = JSON.parse(execFileSync("node", [path.join(har, "verktyg/roster.mjs"), "nycklar"])), grupper = {}, PAKET = {};
for (const k of nycklar) { const f = path.join(har, "ljud", k.replaceAll("/", "-") + ".mp3"); (grupper[k.split("/")[0]] ??= []).push([k, fs.readFileSync(f)]); }
fs.mkdirSync(ut, { recursive: true }); let filer = 0;
for (const g in grupper) { let nr = 0, bitar = [], langd = 0;
  const skriv = () => { if (bitar.length) { fs.writeFileSync(path.join(ut, `paket-${g}-${nr++}.mp3`), Buffer.concat(bitar)); filer++; bitar = []; langd = 0; } };
  for (const [k, b] of grupper[g]) { if (langd + b.length > (/^(mejl|fika|hjalp)$/.test(g) ? 8e5 : MAX)) skriv(); PAKET[k] = [`paket-${g}-${nr}`, langd, b.length]; bitar.push(b); langd += b.length; } skriv(); }
for (const f of fs.readdirSync(path.join(har, "ljud"))) if (f.startsWith("fx-")) fs.copyFileSync(path.join(har, "ljud", f), path.join(ut, f));   // Kontorsljuden är få och behöver inte packas
fs.writeFileSync(path.join(ut, "paket.js"), "const PAKET = " + JSON.stringify(PAKET) + ";\n"); console.log(Object.keys(PAKET).length, "repliker i", filer, "paket");
