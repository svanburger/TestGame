// Låter låtsasförare köra vägarna många gånger, för att se om det lönar
// sig att balansera med gasen. Kör: node flytt/verktyg/provkor.mjs [resans nummer]
import { createRequire } from "node:module";
const { byggVag, Varld, SAKER, slump } = createRequire(import.meta.url)("../fysik.js");

const DT = 1 / 60;
export const LASS = {
  lagt: [["soffa", -0.9], ["lada", 0.75], ["tvatt", -1.2], ["tv", 0.3]],
  hogt: [["piano", -0.9], ["tvatt", 0.7], ["soffa", -0.3], ["lada", -0.9], ["lada", 0.3], ["tv", -0.3]],
  elakt: [["badkar", -0.5], ["kyl", -1.1], ["stol", 0.6], ["boll", -0.3]],
  torn: [["piano", -0.4], ["soffa", -0.4], ["tvatt", -0.4], ["lada", -0.4], ["lada", -0.4], ["tv", -0.4]],
};
export function lasta(v, lass, brus, r) {
  for (const [typ, dx] of lass) {
    const topp = v.kaross.getPosition().y + 1.05 + v.hojd;
    v.laggTill(typ, v.x + dx + (r() - 0.5) * brus, topp + SAKER[typ].h / 2 + 0.05, 0);
    for (let i = 0; i < 80; i++) v.steg(DT);
  }
}
export const FORARE = {
  fullgas: () => true,
  kryp: (v) => v.fart < 2,
  lagom: (v) => v.fart < 5,
  // Tittar framåt som en människa: saktar in före gupp och tar fart inför hopp
  duktig: (v) => {
    const { hojd, hopp } = v.vag;
    const nasta = hopp.find((h) => h > v.x - 1);
    if (nasta && nasta - v.x < 14) return v.fart < 7.5;
    let krok = 0.01;
    for (let x = v.x - 1; x < v.x + 7; x += 0.4) krok = Math.max(krok, Math.abs(hojd(x + 0.8) - 2 * hojd(x) + hojd(x - 0.8)) / 0.64);
    return v.fart < Math.max(3, Math.min(7.5, Math.sqrt(3.2 / krok)));
  },
};
// Den duktiga bromsar bara när det går för fort, de andra låter bilen rulla
const bromsa = (namn, v) => namn === "duktig" && v.fart > 4 && FORARE.duktig({ ...v, vag: v.vag, x: v.x, fart: v.fart - 1.2 }) === false;
if (process.argv[1].endsWith("provkor.mjs")) {
  const resor = process.argv[2] ? [Number(process.argv[2])] : [1, 6];
  for (const nr of resor) {
    const vag = byggVag(nr);
    console.log(`\nResa ${nr}, ${Math.round(vag.mal)} m`);
    for (const [namn, lass] of Object.entries(LASS)) {
      const rad = [];
      for (const [f, gasa] of Object.entries(FORARE)) {
        let kvar = 0, tid = 0, fast = 0, start = 0; const N = 4;
        for (let k = 0; k < N; k++) {
          const r = slump(k * 31 + nr), v = new Varld(vag);
          for (let i = 0; i < 60; i++) v.steg(DT);
          lasta(v, lass, 0.25, r);
          start += v.last.length;
          const t0 = v.tid;
          while (v.x < vag.mal && v.tid - t0 < 75) { v.gasar = gasa(v); v.bromsar = !v.gasar && bromsa(f, v); v.steg(DT); }
          if (v.x < vag.mal) fast++;
          kvar += v.last.length; tid += v.tid - t0;
        }
        rad.push(`${f} ${(kvar / N).toFixed(1)}/${(start / N).toFixed(1)} ${Math.round(tid / N)}s${fast ? " FAST:" + fast : ""}`);
      }
      console.log(namn.padEnd(6), rad.join("  |  "));
    }
  }
}
