// =====================================================================
//  BYGGER KLISTERMÄRKENA
//
//  Kör:  node merch/bygg.js
//
//  Skriptet gör tre saker:
//   1. En SVG-fil för varje klistermärke (mappen klistermarken/).
//   2. Färdiga A4-ark som PDF (mappen ark/).
//   3. En förhandsbild (PNG) av varje ark.
//
//  Det behöver Node och Playwright (med Chromium). Märkena ritas i design.js.
// =====================================================================

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { chromium } = require("playwright");
const { MARKEN, RUNDA, QRMARKEN, svg, txt } = require("./design.js");

const A4 = { b: 210, h: 297 };
const MARGINAL = 8;      // Skrivare kan inte skriva ända ut i kanten
const FOT = 7;           // Plats längst ner för linjalen
// Ytan som är fri från skärmaskinens passmärken (Silhouette Studio, A4), i mm
const SKARYTA = { x1: 12, x2: 198, y1: 30, y2: 265 };
const hitta = (id) => MARKEN.concat(RUNDA, QRMARKEN).find((m) => m.id === id);

// Lägger ut rader av märken. Varje rad centreras och raderna sprids ut jämnt på höjden.
// En sak i en rad är antingen ett id eller [id, skala].
function laggUtRader(rader, linje, topp = MARGINAL) {
  const botten = A4.h - MARGINAL - FOT;
  const matt = rader.map((rad) =>
    rad.map((sak) => {
      const [id, skala] = Array.isArray(sak) ? sak : [sak, 1];
      const m = hitta(id);
      return { m, b: m.b * skala, h: m.h * skala };
    })
  );
  const hojder = matt.map((rad) => Math.max(...rad.map((s) => s.h)));
  const ledigt = botten - topp - hojder.reduce((a, v) => a + v, 0);
  const radLucka = Math.min(ledigt / Math.max(1, rader.length - 1), 10);
  if (ledigt < 0) throw new Error(`Raderna är ${-ledigt.toFixed(1)} mm för höga för arket.`);
  let y = topp + (ledigt - radLucka * (rader.length - 1)) / 2;
  const ut = [];
  matt.forEach((rad, i) => {
    const bredd = rad.reduce((a, s) => a + s.b, 0);
    const fritt = A4.b - 2 * MARGINAL - bredd;
    if (fritt < 0) throw new Error(`Rad ${i + 1} är ${-fritt.toFixed(1)} mm för bred för arket.`);
    const lucka = Math.min(fritt / Math.max(1, rad.length - 1), 12);
    let x = MARGINAL + (fritt - lucka * (rad.length - 1)) / 2;
    for (const s of rad) {
      ut.push({ m: s.m, x, y: y + (hojder[i] - s.h) / 2, b: s.b, h: s.h, linje });
      x += s.b + lucka;
    }
    y += hojder[i] + radLucka;
  });
  return ut;
}

// 24 runda märken på 40 mm: 4 i bredd och 6 på höjden
function laggUtRunda() {
  const ut = [];
  const steg = 46;
  const x0 = (A4.b - (3 * steg + 40)) / 2;
  const y0 = MARGINAL + 2;
  for (let rad = 0; rad < 6; rad++) {
    for (let kol = 0; kol < 4; kol++) {
      const m = RUNDA[(rad * 4 + kol) % RUNDA.length];
      ut.push({ m, x: x0 + kol * steg, y: y0 + rad * steg, b: 40, h: 40, linje: false });
    }
  }
  return ut;
}

const ARK = [
  {
    fil: "ark-1-blandat",
    titel: "Blandat ark i färg",
    platser: () =>
      laggUtRader([
        ["logga", "inte-jag", "korv-glad"],
        ["goran", "testare", ["spela-har", 0.94]],
        ["parkourkatten", "guldbajs", "korv-cool"],
        ["taxen", "goran-sover", ["pappa", 0.92]],
        [["tryck-lagom", 0.95], "korv-prutt", "jag-gillar"],
      ]),
  },
  {
    fil: "ark-2-farglagg",
    titel: "Färglägg själv",
    rubrik: "Färglägg själv!",
    platser: () =>
      laggUtRader(
        [
          [["logga", 1.15], ["korv-glad", 1.45]],
          [["goran", 1.15], ["parkourkatten", 1.2], ["guldbajs", 1.2]],
          [["taxen", 1.15], ["korv-prutt", 1.1], "qr-spela"],
          [["goran-sover", 1.0], ["testare", 1.05], ["korv-cool", 1.15]],
        ],
        true,
        MARGINAL + 11
      ),
  },
  {
    fil: "ark-3-runda",
    titel: "Små runda märken, 40 mm",
    platser: laggUtRunda,
  },
  {
    fil: "ark-4-qr",
    titel: "QR-märken att dela ut",
    platser: () =>
      laggUtRader([
        ["qr-spela", "qr-spela", "qr-spela", "qr-spela"],
        ["qr-stjarnor", "qr-parkour", "qr-pappa", "qr-hund"],
        ["qr-fis", "qr-bord", "qr-matte", "qr-godis"],
        ["qr-aventyr", "qr-bajsbyn", "qr-spela", "qr-spela"],
      ]),
  },
];

// medFot = false ger ett ark utan rubrik och linjal, för skärmaskin (se ark/skarmaskin/)
function arkHtml(ark, medFot = true) {
  const platser = ark.platser();
  // Kontroll: inget märke får hamna utanför marginalen eller ovanpå ett annat
  platser.forEach((p, i) => {
    if (p.x < MARGINAL - 0.01 || p.y < MARGINAL - 0.01 || p.x + p.b > A4.b - MARGINAL + 0.01 || p.y + p.h > A4.h - MARGINAL - FOT + 0.01) {
      throw new Error(`${ark.fil}: ${p.m.id} hamnar utanför det utskrivbara området.`);
    }
    for (const q of platser.slice(0, i)) {
      if (p.x < q.x + q.b && q.x < p.x + p.b && p.y < q.y + q.h && q.y < p.y + p.h) throw new Error(`${ark.fil}: ${p.m.id} och ${q.m.id} ligger ovanpå varandra.`);
    }
  });
  // Skärmaskinens passmärken sitter i hörnen. Där får inga märken ligga, så
  // till skärmaskinen krymps hela arket in i den fria ytan (SKARYTA).
  let k = 1, fx = 0, fy = 0, x0 = 0, y0 = 0;
  if (!medFot) {
    x0 = Math.min(...platser.map((p) => p.x));
    y0 = Math.min(...platser.map((p) => p.y));
    const b = Math.max(...platser.map((p) => p.x + p.b)) - x0;
    const h = Math.max(...platser.map((p) => p.y + p.h)) - y0;
    k = Math.min(1, (SKARYTA.x2 - SKARYTA.x1) / b, (SKARYTA.y2 - SKARYTA.y1) / h);
    fx = SKARYTA.x1 + (SKARYTA.x2 - SKARYTA.x1 - b * k) / 2;
    fy = SKARYTA.y1 + (SKARYTA.y2 - SKARYTA.y1 - h * k) / 2;
  }
  const mm = (v) => v.toFixed(2) + "mm";
  const marken = platser
    .map((p) => `<div style="left:${mm(medFot ? p.x : fx + (p.x - x0) * k)};top:${mm(medFot ? p.y : fy + (p.y - y0) * k)};width:${mm(p.b * k)};height:${mm(p.h * k)}">${svg(p.m, p.linje, false)}</div>`)
    .join("\n");
  // Linjalen längst ner: mät den efter utskrift. Är den 50 mm är skalan rätt.
  const fotY = A4.h - MARGINAL - 4.5;
  const fot = `<svg style="position:absolute;left:0;top:0;width:210mm;height:297mm" viewBox="0 0 210 297">
    ${ark.rubrik ? txt(ark.rubrik, 105, MARGINAL + 7.2, 8.5, { farg: "#222222", liten: true }) : ""}
    <path d="M${MARGINAL} ${fotY} v3 M${MARGINAL} ${fotY + 1.5} h50 M${MARGINAL + 50} ${fotY} v3" fill="none" stroke="#555555" stroke-width="0.25"/>
    ${txt("50 mm – stämmer måttet är skalan rätt (100 %)", MARGINAL + 53, fotY + 2.5, 2.6, { ankare: "v", farg: "#555555", liten: true })}
    ${txt("Bajskorv Studios · " + ark.titel, A4.b - MARGINAL, fotY + 2.5, 2.6, { ankare: "h", farg: "#555555", liten: true })}
  </svg>`;
  return `<!doctype html><html lang="sv"><head><meta charset="utf-8"><title>${ark.titel} – Bajskorv Studios</title>
<style>
  @page { size: 210mm 297mm; margin: 0; }
  /* Genomskinlig bakgrund: bara märkena själva är vita. Då kan en skärmaskin hitta kanterna. */
  html, body { margin: 0; padding: 0; background: transparent; }
  .ark { position: relative; width: 210mm; height: 297mm; overflow: hidden; }
  .ark > div { position: absolute; }
  .ark > div > svg { display: block; width: 100%; height: 100%; }
</style></head><body><div class="ark">${medFot ? fot : ""}${marken}</div></body></html>`;
}

// Skriver in upplösningen (punkter per tum) i en PNG-bild, i biten som heter pHYs
function medUpplosning(png, dpi) {
  const perMeter = Math.round(dpi / 0.0254);
  const bit = Buffer.alloc(21);
  bit.writeUInt32BE(9, 0);
  bit.write("pHYs", 4, "ascii");
  bit.writeUInt32BE(perMeter, 8);
  bit.writeUInt32BE(perMeter, 12);
  bit.writeUInt8(1, 16);
  bit.writeUInt32BE(zlib.crc32(bit.subarray(4, 17)), 17);
  // De första 33 byten är PNG-huvudet och biten IHDR. pHYs ska ligga direkt efter.
  return Buffer.concat([png.subarray(0, 33), bit, png.subarray(33)]);
}

async function bygg() {
  const har = __dirname;
  // 1. En SVG per märke
  const mappar = { farg: path.join(har, "klistermarken"), linje: path.join(har, "klistermarken", "farglagg"), runda: path.join(har, "klistermarken", "runda"), qr: path.join(har, "klistermarken", "qr") };
  for (const m of Object.values(mappar)) fs.mkdirSync(m, { recursive: true });
  fs.mkdirSync(path.join(har, "ark"), { recursive: true });
  for (const m of MARKEN) {
    fs.writeFileSync(path.join(mappar.farg, `${m.id}.svg`), svg(m));
    fs.writeFileSync(path.join(mappar.linje, `${m.id}.svg`), svg(m, true));
  }
  for (const m of RUNDA) fs.writeFileSync(path.join(mappar.runda, `${m.id}.svg`), svg(m));
  for (const m of QRMARKEN) fs.writeFileSync(path.join(mappar.qr, `${m.id}.svg`), svg(m));
  fs.writeFileSync(path.join(mappar.linje, "qr-spela.svg"), svg(hitta("qr-spela"), true));
  console.log(`${MARKEN.length} märken, ${RUNDA.length} runda märken och ${QRMARKEN.length} QR-märken sparade som SVG.`);

  // 2 och 3. Arken som PDF och PNG
  const webblasare = await chromium.launch();
  const sida = await webblasare.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  const skarp = await webblasare.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3.125 });
  // Varje ark byggs två gånger: det vanliga, och ett utan rubrik och linjal för skärmaskin
  fs.mkdirSync(path.join(har, "ark", "skarmaskin"), { recursive: true });
  for (const ark of ARK) {
    for (const [mapp, medFot] of [["ark", true], [path.join("ark", "skarmaskin"), false]]) {
      await sida.setContent(arkHtml(ark, medFot));
      await sida.pdf({ path: path.join(har, mapp, `${ark.fil}.pdf`), preferCSSPageSize: true, printBackground: true });
      const bild = path.join(har, mapp, `${ark.fil}.png`);
      if (medFot) {
        await sida.screenshot({ path: bild, clip: { x: 0, y: 0, width: 794, height: 1123 }, omitBackground: true });
      } else {
        // Skärmaskinens program räknar med 300 punkter per tum. Bilden görs därför
        // i den upplösningen, så att den blir ett A4 (210 mm bred) när man öppnar den.
        await skarp.setContent(arkHtml(ark, false));
        const png = await skarp.screenshot({ clip: { x: 0, y: 0, width: 793.7, height: 1122.5 }, omitBackground: true });
        fs.writeFileSync(bild, medUpplosning(png, 300));
      }
    }
    console.log(`ark/${ark.fil}.pdf och .png klara (även i ark/skarmaskin/).`);
  }
  await webblasare.close();
}

// Körs bara när filen startas direkt, inte när ett annat skript läser in den
if (require.main === module) {
  bygg().catch((fel) => {
    console.error(fel);
    process.exit(1);
  });
}

module.exports = { ARK };
