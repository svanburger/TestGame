// Läser in alla repliker (manus.js och innehall/, även mejl och fikasamtal) som ljudfiler i konto/ljud/. Kräver ffmpeg.
//   node konto/verktyg/roster.mjs            visar vad som saknas och vad det kostar
//   node konto/verktyg/roster.mjs kor [del]  läser in det som saknas (bara nycklar som börjar på del)
//   node konto/verktyg/roster.mjs prompter   skriver ut exakt vad som skulle skickas, utan att skicka något
//   node konto/verktyg/roster.mjs kolla      lyssnar igenom filerna och jämför med texten
// Har en replik ändrats: ta bort dess mp3 och kör igen. Du (spelaren) är tyst och läses aldrig in.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const rot = path.dirname(path.dirname(new URL(import.meta.url).pathname)), ut = path.join(rot, "ljud");
const filer = fs.readdirSync(path.join(rot, "innehall")).sort((a, b) => (b === "grund.js") - (a === "grund.js") || a.localeCompare(b)).map((f) => fs.readFileSync(path.join(rot, "innehall", f), "utf8"));
const { MANUS, POST, SENARE, FIKA, FRAN, KUND_ROSTER, IN_ROSTER, EXTRA_POST, LUFT_MEJL, HJALP, HJALP_POST } = new Function(fs.readFileSync(path.join(rot, "manus.js"), "utf8") + ";" + filer.join("\n;") + ";return { MANUS, POST, SENARE, FIKA, FRAN, KUND_ROSTER: typeof KUND_ROSTER === 'undefined' ? {} : KUND_ROSTER, IN_ROSTER, EXTRA_POST, LUFT_MEJL, HJALP, HJALP_POST: typeof HJALP_POST === 'undefined' ? {} : HJALP_POST };")();
// Mejlen och fikasamtalen läses upp av den som har skrivit eller säger dem
for (const m of [...Object.values(POST), ...Object.values(EXTRA_POST), LUFT_MEJL].flat()) if (FRAN[m.fran] && m.id) MANUS["mejl/" + m.id] = [FRAN[m.fran], m.text];
for (const k in SENARE) if (FRAN[SENARE[k].fran]) MANUS["mejl/" + (SENARE[k].id || "sen-" + k)] = [FRAN[SENARE[k].fran], SENARE[k].text];
for (const m of [...Object.values(POST), ...Object.values(HJALP_POST)].flat()) if (m.hjalp && FRAN[m.fran]) { const id = m.id || m.hjalp, h = HJALP[m.hjalp]; MANUS["mejl/" + id] = [FRAN[m.fran], m.text]; MANUS[`hjalp/${m.hjalp}-bra`] = [FRAN[m.fran], h.bra]; MANUS[`hjalp/${m.hjalp}-daligt`] = [FRAN[m.fran], h.daligt]; }
for (const p in FIKA) FIKA[p].samtal.forEach((x, i) => { MANUS[`fika/${p}-${i}`] = [p, x.text]; x.val.forEach((v, j) => { MANUS[`fika/${p}-${i}-${j}`] = [p, v.text]; }); });
const API = "https://api.elevenlabs.io/v1/", nyckel = process.env.ELEVENLABS_API_KEY || "satts-av-proxyn";

// Röst och regi för varje roll
const ROLLER = {
  berattare: ["7uKWiWd9Yti52U86GTXt", "serious veteran news anchor, clear, factual, deadpan"],
  chef: ["7gRDYTFXA6VOkqGHQyNC", "warm, charismatic, confident"],
  pernilla: ["kPdGSxhZAqy4bmPAf9iJ", "overly cheerful, bright, high-pitched, fast, intense forced smile, HR manager"],
  stjarnan: ["qR801wfGbt4yozOoeFIY", "dry, tired, matter-of-fact"],
  bastisen: ["09QCNBNMGAQv9kxVeKaK", "cheerful, casual"],
  jonas: ["ISDDl0xPNLMD73L5PQj4", "eager, helpful"],
  vidar: ["SrEXuatZsaPiMUKtNYnc", "hushed, confiding"],
  dimman: ["bV7jikEEhdB4L9kKI5lU", "flat, bored"],
  nordvik: ["CpPiT1LUZxBP5fFkxF9r", "polite, unimpressed, on the phone"],
};
const KUNDER = {
  tra: ["QYEo0BCc1u6PWRQljVIN", "hopeful, motherly"], plat: ["8vE32fWOR99kGIH4Vg1s", "formal, dry"],
  gummi: ["QouzJLH7fheAS14WUlAd", "friendly, used to this"], frys: ["2xjy0j7Aj3IriX7CTeOi", "tired, firm"],
  el: ["Cu8zBLZATMEvxva2xzc3", "lonely, delighted to have company"], mejeri: ["eLTeGyy9MqMqvgEmciZL", "nervous"],
  grus: ["Usqct4k3NL8fhoirqv2W", "calm, surprised"], hiss: ["xLSuMqE8lY6L2H1GZA74", "relieved, businesslike"],
};
// Egen regi där rollens vanliga ton inte passar
const REGI = {
  "ring/mejeri-2": "hugely relieved", "ring/tra-2": "disappointed, still kind", "ring/frys-2": "genuinely impressed",
  "ring/tra-kaffe": "caring, motherly", "ring/tra-licens": "warm, strict", "ring/tra-prata": "touched, warm",
  "ring/plat-omtanke": "touched, still formal", "ring/gummi-skvaller": "hushed, gossiping", "ring/frys-nej": "dry, satisfied",
  "ring/el-ljuger": "amused, kind", "ring/mejeri-bank": "horrified", "ring/grus-ratt": "amazed, happy", "ring/grus-fel": "calm, resigned",
  "ring/hiss-behov": "flat, impatient", "ring/hiss-mote": "tired, curt",
  "v2/mar": "overly cheerful, bright, high-pitched, articulate, intense forced smile",
  "ovr/b-nej": "serious veteran news anchor, short, final, deadpan",
  "fre/hogst": "thrilled, booming, confident", "v2/lysande-chef": "delighted", "v2/folja": "delighted, self-satisfied",
};
// Så sägs repliken, när det som står i rutan läses konstigt
const UTTAL = { "v2/jonas-med": "Hej, jag är också med på mötet.", "fre/b-hogst": "Det … skulle vår hjälte inte ha sagt." };
// Nya roller. Får sitt id när rösten är godkänd och skapad. Beskrivningen är prompten till röstverktyget.
Object.assign(KUND_ROSTER, IN_ROSTER); for (const n of [2, 3, 4]) KUND_ROSTER["evert" + n] = IN_ROSTER.evert;
export const NYA = {
  elsa: ["", "bright, curious, quick, sincere", "Swedish woman, 23, fresh graduate. Clear, light, quick voice with natural Stockholm Swedish. Genuinely curious, asks simple questions without knowing they are dangerous. Never sarcastic. Clean studio recording."],
  birgitta: ["", "slow, dry, unimpressed, long pauses", "Swedish woman, 61, senior executive. Low, dry, slightly husky voice, neutral Swedish. Speaks slowly with very few words and lets the silence work. Sees through everything. Not unkind, just finished with nonsense. Clean studio recording."],
  vd: ["", "soft, warm, almost whispering, unfinished sentences", "Swedish woman, 54, chief executive. Soft, warm, very quiet voice that makes everyone lean in. Polished neutral Swedish. Kind on the surface, completely unreadable underneath. Never raises her voice. Clean studio recording."],
  ekonomi: ["", "precise, polite, relentless", "Swedish man, 58, accountant. Thin, precise, slightly nasal voice with careful articulation, mild Småland accent. Extremely polite and patient. Every word sounds like it has been checked against a receipt. Clean studio recording."],
  juridik: ["", "fast, playful, conspiratorial", "Swedish woman, 38, corporate lawyer. Fast, witty, slightly raspy alto voice, neutral Swedish with a smile in it. Sounds like she is always about to add a reservation. Clean studio recording."],
  it: ["", "exhausted, monotone, deep sigh in the voice", "Swedish man, 46, the only person in the IT department. Deep, slow, exhausted voice with mild Norrland accent. Has answered every question before. Dry, not angry. Clean studio recording."],
  marknad: ["", "gushing, breathless, thrilled", "Swedish woman, 34, marketing manager. Bubbly, breathless, musical voice with mild Gothenburg accent. Gushes about everything, stretches her vowels, sounds like a hug that lasts too long. Clean studio recording."],
  konsult: ["", "smooth, over-confident, friendly presentation voice", "Swedish man, 26, management consultant. Smooth, bright, well-rehearsed voice, polished Stockholm Swedish. Friendly and certain about things he learned this morning. Clean studio recording."],
  mamma: ["", "warm, proud, a little worried", "Swedish woman, 66, someone's mother. Warm, soft, slightly worn voice with mild Dalarna accent. Proud and a little worried, like she is on the phone in her kitchen. Clean studio recording."],
};
const roll = (k) => MANUS[k][0] === "kund" ? KUNDER[k.split("/")[1].split("-")[0]] || (KUND_ROSTER[k.split("/")[1].split("-")[0]] ? ["", KUND_ROSTER[k.split("/")[1].split("-")[0]][1]] : undefined) : ROLLER[MANUS[k][0]] || NYA[MANUS[k][0]];
const fil = (k) => path.join(ut, k.replaceAll("/", "-") + ".mp3");
const alla = Object.keys(MANUS).filter((k) => MANUS[k][0] !== "du");
const ord = (t) => t.toLowerCase().replace(/[^a-zåäöé0-9 ]/g, " ").split(/\s+/).filter(Boolean).join(" ");
const flera = (lista, n, gor) => Promise.all(Array.from({ length: n }, async () => { while (lista.length) await gor(lista.shift()); }));

// Klipper tystnad i början och slutet, ger alla samma styrka, och låter telefonsamtal låta som telefon
export function putsa(in_, k) {
  const tel = ["kund", "nordvik"].includes(MANUS[k][0]) ? "highpass=f=320,lowpass=f=3300," : "";
  const klipp = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.04", vand = "areverse";
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", in_, "-af", `${klipp},${vand},${klipp},${vand},${tel}loudnorm=I=-17:TP=-2:LRA=11`, "-ar", "44100", "-ac", "1", "-b:a", "64k", fil(k)]);
}
async function las(k) {
  const [id, ton] = roll(k) || []; if (!id) { console.log("saknar röst:", k); return 0; }
  const s = await fetch(API + "text-to-speech/" + id + "?output_format=mp3_44100_128", {
    method: "POST", headers: { "content-type": "application/json", "xi-api-key": nyckel },
    body: JSON.stringify({ model_id: "eleven_v4", language_code: "sv", text: `[${REGI[k] || ton}] ${UTTAL[k] || MANUS[k][1]}` }),
  });
  if (!s.ok) { console.log("FEL", k, s.status, (await s.text()).slice(0, 200)); return 0; }
  const tmp = path.join(os.tmpdir(), "rost-" + process.pid + "-" + k.replaceAll("/", "-") + ".mp3");
  fs.writeFileSync(tmp, Buffer.from(await s.arrayBuffer())); putsa(tmp, k); fs.unlinkSync(tmp);
  return Number(s.headers.get("character-cost")) || 0;
}
async function kolla(k) {
  const f = new FormData(); f.set("model_id", "scribe_v2"); f.set("language_code", "sv"); f.set("file", new Blob([fs.readFileSync(fil(k))]), "a.mp3");
  const s = await fetch(API + "speech-to-text", { method: "POST", headers: { "xi-api-key": nyckel }, body: f });
  if (!s.ok) return console.log("FEL", k, s.status);
  const hort = (await s.json()).text; if (ord(hort) !== ord(MANUS[k][1])) console.log(`${k}\n   text: ${MANUS[k][1]}\n   hört: ${hort}`);
}

const [vad, del = ""] = process.argv.slice(2);
if (vad === "kolla") { await flera(alla.filter((k) => k.startsWith(del) && fs.existsSync(fil(k))), 4, kolla); }
else {
  const saknas = alla.filter((k) => k.startsWith(del) && !fs.existsSync(fil(k)));
  if (vad === "prompter") { for (const k of saknas) console.log(JSON.stringify([k, MANUS[k][0], roll(k)?.[0] ? "" : "ny röst", `[${REGI[k] || roll(k)?.[1] || "?"}] ${UTTAL[k] || MANUS[k][1]}`])); process.exit(); }
  console.log(`${saknas.length} av ${alla.length} saknas, ${saknas.reduce((s, k) => s + MANUS[k][1].length, 0)} tecken`);
  if (vad === "kor") { let kr = 0; fs.mkdirSync(ut, { recursive: true }); await flera(saknas, 3, async (k) => { const pris = await las(k); kr += pris; }); console.log("Kostade", kr, "krediter"); }
}
