// =====================================================================
//  TOMTENS VERKSTAD AB – gör riktiga röster med ElevenLabs
//
//  Skriptet läser alla repliker i ../texter.js (och jobben i ../jobb.js)
//  och gör en ljudfil per
//  replik: jul/ljud/sv/lucka-4.mp3 och så vidare. Sedan skriver det
//  jul/ljud/finns.js, så att spelet vet vilka filer som finns. Repliker
//  utan ljudfil pratar nissebabbel som förut.
//
//  Kör det på datorn (inte i molnet), i mappen TestGame:
//
//    read -s ELEVENLABS_API_KEY && export ELEVENLABS_API_KEY
//    (klistra in nyckeln, den syns inte, tryck Enter)
//    node jul/roster/skapa-roster.mjs
//
//  Bara engelska:      node jul/roster/skapa-roster.mjs --sprak en
//  Se rösterna:        node jul/roster/skapa-roster.mjs --roster
//  Prova utan att göra något: node jul/roster/skapa-roster.mjs --prova
//
//  Filer som redan finns görs inte om, så man kan köra skriptet igen
//  (till exempel nästa månad när gratiskvoten har fyllts på). Har en
//  replik ändrats i texterna görs den om: skriptet sparar vad varje fil
//  säger i jul/ljud/sv/texter.json. Vill man göra om en replik ändå tar
//  man bort dess mp3-fil först.
//
//  Gratisnivån hos ElevenLabs räcker till ungefär all svenska på en månad.
// =====================================================================

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const INSTALLNINGAR = {
  modell: "eleven_multilingual_v2",
  format: "mp3_44100_64",
  installning: { stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true },
  paus: 400, // millisekunder mellan anropen
};

// Vem som får vilken röst (ElevenLabs färdiga röster). Byt gärna!
// Kör med --roster för att se alla röster ditt konto har.
const ROSTER = {
  tomten: "pqHfZKP75CvOlQylNhV4",   // Bill
  tomtemor: "XrExE9yKIg1WjnnlVkGX", // Matilda
  bosse: "nPczCjzI2devNBz1zQrb",    // Brian
  kenneth: "cjVigY5qzO86Huf0OWal",  // Eric
  gunnel: "EXAVITQu4vr4xnSDxMaL",   // Sarah
  berit: "Xb7hH8MSUJpSbSDYk0k2",    // Alice
  ronja: "cgSgspJ2msm6clMCkdW9",    // Jessica
  jonny: "TX3LPaxmHKxFdv7VOQHJ",    // Liam
  morfar: "JBFqnCBsd6RMkjVDRZzb",   // George
  rut: "FGY2WhTYpPnrIDTdsKH5",      // Laura
  lucia: "pFZP5JQG7iQjIQuC4Bku",    // Lily
  nicki: "cgSgspJ2msm6clMCkdW9",    // Jessica
  direktiv: "onwK4e9ZLuTAKqWW03F9", // Daniel
  bygglov: "N2lVS1w4EtoT3dr4eOWO",  // Callum
  nisse: "IKne3meq5aSn9XLyUdCD",    // Charlie
  barn: "cgSgspJ2msm6clMCkdW9",     // Jessica (barnen som skriver önskebrev)
  viktor: "iP95p4xoKVk53GoZ742B",   // Chris (riskkapitalisten)
  sixten: "bIHbv24MWmeRgasZH58o",   // Will (säljaren)
};
// Nissarna i registret som inte har en egen figur får en av de här
const NISSEROSTER = ["IKne3meq5aSn9XLyUdCD", "Xb7hH8MSUJpSbSDYk0k2", "TX3LPaxmHKxFdv7VOQHJ", "FGY2WhTYpPnrIDTdsKH5", "nPczCjzI2devNBz1zQrb", "pFZP5JQG7iQjIQuC4Bku"];

const HAR = path.dirname(fileURLToPath(import.meta.url));
const JUL = path.join(HAR, "..");
const arg = process.argv.slice(2);
const sprak = arg.includes("--sprak") ? arg[arg.indexOf("--sprak") + 1] : "sv";
const nyckel = process.env.ELEVENLABS_API_KEY;

// Läser texterna på rätt språk
function lasTexter(sprak) {
  const lada = { SPRAK: sprak, t: (sv, en) => (sprak === "sv" ? sv : en) };
  vm.createContext(lada);
  vm.runInContext(fs.readFileSync(path.join(JUL, "texter.js"), "utf8") + "\n" + fs.readFileSync(path.join(JUL, "jobb.js"), "utf8") +
    "\n;this.X = { FIGURER, TUTORIAL, LUCKOR, NISSAR, REPLIKER, HANDELSER, BREV, LEVERANSER, BESOK, onskanText, Jobb };", lada);
  return lada.X;
}

// Alla repliker med id (samma id som game.js använder)
function repliker(X) {
  const lista = [];
  for (const s of X.TUTORIAL) lista.push({ id: s.id, vem: s.vem, text: s.text });
  X.LUCKOR.forEach((l, i) => {
    lista.push({ id: `lucka-${i + 1}`, vem: l.vem, text: l.text });
    l.val.forEach((v, j) => lista.push({ id: `lucka-${i + 1}-${j + 1}`, vem: l.vem, text: v.svar }));
  });
  X.NISSAR.forEach((n, i) => lista.push({ id: `nisse-${n.id}`, vem: ROSTER[n.id] ? n.id : null, rost: ROSTER[n.id] || NISSEROSTER[i % NISSEROSTER.length], text: n.citat }));
  X.REPLIKER.valkommen.forEach((text, i) => lista.push({ id: `valkommen-${i + 1}`, vem: "gunnel", text }));
  lista.push({ id: "slade", vem: "tomten", text: X.REPLIKER.slade });
  // Dagens leverans
  lista.push({ id: "leverans-redo", vem: "tomten", text: X.REPLIKER.leveransRedo });
  lista.push({ id: "leverans-klar", vem: "tomten", text: X.REPLIKER.leveransKlar });
  X.LEVERANSER.forEach((l, i) => lista.push({ id: `leverans-${i + 1}`, vem: "tomten", text: l.om }));
  // Nya nissar, dubbelt så fort och nya våningar
  X.REPLIKER.anstalld.forEach((text, i) => lista.push({ id: `anstalld-${i + 1}`, vem: "gunnel", text }));
  X.REPLIKER.milstolpe.forEach((text, i) => lista.push({ id: `milstolpe-${i + 1}`, vem: "kenneth", text }));
  X.REPLIKER.nyVaning.forEach((text, i) => lista.push({ id: `nyvaning-${i + 1}`, vem: "tomten", text }));
  // Besökarna: riskkapitalisten och säljaren, och revisorn som räknar på köpen
  lista.push({ id: "besok-forsta", vem: "gunnel", text: X.REPLIKER.besokForsta });
  for (const [vem, text] of Object.entries(X.REPLIKER.besokGick)) lista.push({ id: `besok-gick-${vem}`, vem: "gunnel", text });
  X.REPLIKER.roi.forEach((text, i) => lista.push({ id: `roi-${i + 1}`, vem: "rut", text }));
  for (const b of X.BESOK) {
    lista.push({ id: `besok-${b.id}`, vem: b.vem, text: b.text });
    b.val.forEach((v, j) => {
      if (v.slump) v.slump.forEach((u, k) => lista.push({ id: `besok-${b.id}-${j + 1}-${k + 1}`, vem: b.vem, text: u.svar }));
      else lista.push({ id: `besok-${b.id}-${j + 1}`, vem: b.vem, text: v.svar });
    });
  }
  // Slädturen, jobben, händelserna och breven (det viktigaste först, ifall kvoten tar slut)
  lista.push({ id: "sladtur-start", vem: "tomten", text: X.REPLIKER.sladtur });
  lista.push({ id: "jobb-tips", vem: "tomten", text: X.REPLIKER.jobbTips });
  X.Jobb.SPEL.forEach((s, i) => lista.push({ id: `jobb-${i + 1}`, vem: "tomten", text: s.titel + " " + s.hjalp }));
  [1, 2, 3].forEach((n) => lista.push({ id: `jobb-slut-${n}`, vem: "tomten", text: X.Jobb.SLUT[n] }));
  for (const [typ, h] of Object.entries(X.HANDELSER)) {
    lista.push({ id: `handelse-${typ}`, vem: "tomten", text: h.forsta });
    h.klar.forEach((text, i) => lista.push({ id: `handelse-${typ}-klar-${i + 1}`, vem: h.vem, text }));
    if (h.borta) lista.push({ id: `handelse-${typ}-borta`, vem: "tomten", text: h.borta });
  }
  lista.push({ id: "brev-kom", vem: "tomten", text: X.REPLIKER.brevKom });
  lista.push({ id: "bygg-hjalp", vem: "tomten", text: X.REPLIKER.byggHjalp });
  for (const [nyckel, svar] of Object.entries(X.BREV.svar)) svar.forEach((text, i) => lista.push({ id: `brevsvar-${nyckel}-${i + 1}`, vem: "barn", text }));
  for (const fo of X.BREV.former) for (const fa of X.BREV.farger) for (const ex of X.BREV.extra) {
    lista.push({ id: `brev-${fo.id}-${fa.id}-${ex.id}`, vem: "barn", text: X.onskanText(fo.id, fa.id, ex.id) });
  }
  // Emojis ska inte läsas upp
  return lista.map((r) => ({ ...r, text: r.text.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim(), rost: r.rost || ROSTER[r.vem] || ROSTER.nisse }));
}

async function api(adress, val = {}) {
  const svar = await fetch("https://api.elevenlabs.io" + adress, { ...val, headers: { "xi-api-key": nyckel, "Content-Type": "application/json", ...(val.headers || {}) } });
  if (!svar.ok) {
    const text = await svar.text();
    throw new Error(`${svar.status}: ${text.slice(0, 300)}`);
  }
  return svar;
}

// Skriver listan över filerna som finns (alla språk)
function skrivFinns() {
  const filer = [];
  for (const s of ["sv", "en"]) {
    const mapp = path.join(JUL, "ljud", s);
    if (!fs.existsSync(mapp)) continue;
    for (const f of fs.readdirSync(mapp).sort()) if (f.endsWith(".mp3")) filer.push(`${s}/${f.slice(0, -4)}`);
  }
  fs.writeFileSync(path.join(JUL, "ljud", "finns.js"),
    "// Ljudfilerna med riktiga röster som finns (skrivs av roster/skapa-roster.mjs).\n" +
    "// Är listan tom pratar figurerna nissebabbel.\n" +
    "window.ROSTFILER = " + JSON.stringify(filer, null, 1).replace(/\n\s*/g, " ") + ";\n");
  return filer.length;
}

// node skapa-roster.mjs --manifest: skriv texter.json för filerna som redan finns (utan att göra några ljud)
function skrivManifest(lista, mapp, utom) {
  const m = {};
  for (const r of lista) if (fs.existsSync(path.join(mapp, r.id + ".mp3")) && !utom.includes(r.id)) m[r.id] = r.text;
  fs.writeFileSync(path.join(mapp, "texter.json"), JSON.stringify(m, null, 1) + "\n");
  return Object.keys(m).length;
}

async function main() {
  const lista = repliker(lasTexter(sprak));
  const mapp = path.join(JUL, "ljud", sprak);
  fs.mkdirSync(mapp, { recursive: true });
  if (arg.includes("--manifest")) {
    const utom = arg.includes("--utom") ? arg[arg.indexOf("--utom") + 1].split(",") : [];
    console.log(`texter.json: ${skrivManifest(lista, mapp, utom)} filer`);
    return;
  }
  // Vad varje ljudfil säger. En fil som säger något annat än texten gör vi om.
  const manifestFil = path.join(mapp, "texter.json");
  const manifest = fs.existsSync(manifestFil) ? JSON.parse(fs.readFileSync(manifestFil, "utf8")) : {};
  const kvar = lista.filter((r) => !fs.existsSync(path.join(mapp, r.id + ".mp3")) || manifest[r.id] !== r.text);
  const tecken = kvar.reduce((s, r) => s + r.text.length, 0);
  console.log(`${lista.length} repliker på ${sprak === "sv" ? "svenska" : "engelska"}, ${kvar.length} saknar ljudfil (${tecken} tecken).`);

  if (arg.includes("--prova")) {
    for (const r of kvar) console.log(`  ${r.id} (${r.vem || "nisse"}): ${r.text}`);
    return;
  }
  if (!nyckel) {
    console.log("\nNyckeln saknas. Skriv så här först (nyckeln syns inte när du klistrar in den):\n\n  read -s ELEVENLABS_API_KEY && export ELEVENLABS_API_KEY\n");
    process.exit(1);
  }
  if (arg.includes("--roster")) {
    const data = await (await api("/v1/voices")).json();
    for (const v of data.voices) console.log(`  ${v.voice_id}  ${v.name}  ${v.labels ? Object.values(v.labels).join(", ") : ""}`);
    return;
  }

  let gjorda = 0;
  for (const r of kvar) {
    process.stdout.write(`  ${r.id} ... `);
    try {
      const svar = await api(`/v1/text-to-speech/${r.rost}?output_format=${INSTALLNINGAR.format}`, {
        method: "POST",
        body: JSON.stringify({ text: r.text, model_id: INSTALLNINGAR.modell, voice_settings: INSTALLNINGAR.installning }),
      });
      fs.writeFileSync(path.join(mapp, r.id + ".mp3"), Buffer.from(await svar.arrayBuffer()));
      manifest[r.id] = r.text;
      fs.writeFileSync(manifestFil, JSON.stringify(manifest, null, 1) + "\n");
      gjorda++;
      console.log("klar");
    } catch (e) {
      console.log("gick inte");
      console.log("    " + e.message);
      if (/quota|limit|401|402|429/i.test(e.message)) {
        console.log("\nKvoten är slut eller nyckeln fungerar inte. Kör skriptet igen senare – det fortsätter där det slutade.");
        break;
      }
    }
    await new Promise((ok) => setTimeout(ok, INSTALLNINGAR.paus));
  }
  const antal = skrivFinns();
  console.log(`\n${gjorda} nya ljudfiler. Spelet känner nu till ${antal} ljudfiler (jul/ljud/finns.js).`);
  console.log("Lägg upp dem med git: git add jul/ljud && git commit -m \"Röster till julspelet\" && git push");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
