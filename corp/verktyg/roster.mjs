// Läser in alla repliker (manus.js och innehall/, även mejl och fikasamtal) som ljudfiler i corp/ljud/. Kräver ffmpeg.
//   node corp/verktyg/roster.mjs            visar vad som saknas och vad det kostar
//   node corp/verktyg/roster.mjs kor [del] [tak]  läser in det som saknas (bara nycklar som börjar på del, eller roll=namn), högst tak krediter
//   node corp/verktyg/roster.mjs prompter   skriver ut exakt vad som skulle skickas, utan att skicka något
//   node corp/verktyg/roster.mjs kolla      lyssnar igenom filerna och jämför med texten
// Har en replik ändrats: ta bort dess mp3 och kör igen. Du (spelaren) är tyst och läses aldrig in.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const rot = path.dirname(path.dirname(new URL(import.meta.url).pathname)), ut = path.join(rot, "ljud");
const filer = fs.readdirSync(path.join(rot, "innehall")).sort((a, b) => (b === "grund.js") - (a === "grund.js") || a.localeCompare(b)).map((f) => fs.readFileSync(path.join(rot, "innehall", f), "utf8"));
const { TJANST, HANNINTE, efterNyckel, MANUS, POST, SENARE, FIKA, FRAN, KUND_ROSTER, IN_ROSTER, EXTRA_POST, LUFT_MEJL, HJALP, HJALP_POST } = new Function(fs.readFileSync(path.join(rot, "manus.js"), "utf8") + ";" + filer.join("\n;") + ";return { MANUS, POST, SENARE, FIKA, FRAN, KUND_ROSTER: typeof KUND_ROSTER === 'undefined' ? {} : KUND_ROSTER, IN_ROSTER, EXTRA_POST, LUFT_MEJL, HJALP, TJANST, HANNINTE, efterNyckel, HJALP_POST: typeof HJALP_POST === 'undefined' ? {} : HJALP_POST };")();
// Mejlen och fikasamtalen läses upp av den som har skrivit eller säger dem
for (const m of [...Object.values(POST), ...Object.values(EXTRA_POST), LUFT_MEJL].flat()) if (FRAN[m.fran] && m.id) MANUS["mejl/" + m.id] = [FRAN[m.fran], m.text];
for (const k in SENARE) if (FRAN[SENARE[k].fran]) MANUS["mejl/" + (SENARE[k].id || "sen-" + k)] = [FRAN[SENARE[k].fran], SENARE[k].text];
for (const m of [...Object.values(POST), ...Object.values(HJALP_POST)].flat()) if (m.hjalp && FRAN[m.fran]) { const id = m.id || m.hjalp, h = HJALP[m.hjalp]; MANUS["mejl/" + id] = [FRAN[m.fran], m.text]; MANUS[`hjalp/${m.hjalp}-bra`] = [FRAN[m.fran], h.bra]; MANUS[`hjalp/${m.hjalp}-daligt`] = [FRAN[m.fran], h.daligt]; }
for (const p in FIKA) FIKA[p].samtal.forEach((x, i) => { MANUS[`fika/${p}-${i}`] = [p, x.text]; x.val.forEach((v, j) => { MANUS[`fika/${p}-${i}-${j}`] = [p, v.text]; }); });
// Det som hände efter svaret, i berättarens röst. EFTER säger vilken vecka raden hör till: efter=1,2 väljer de veckorna.
const EFTER = {}, efter = (text, v) => { const k = efterNyckel(text); MANUS[k] = ["berattare", text.replace(/<[^>]*>/g, "")]; EFTER[k] = Math.min(EFTER[k] || 9, v); };
const efterI = (m, v) => { for (const x of [...(m.val || []), m.tyst || {}]) if (x.efter) efter(x.efter, v); };
efter(HANNINTE, 1); for (const n in TJANST) efter(TJANST[n][0], 1);
for (const lista of [POST, EXTRA_POST]) for (const d in lista) for (const m of lista[d]) efterI(m, Math.ceil(d / 5));
for (const k in SENARE) { const f = filer.findIndex((t) => t.includes(`"${k}": {`) && /Object\.assign\(SENARE/.test(t)), v = k.match(/^v(\d)/)?.[1]; efterI(SENARE[k], +v || (f < 0 ? 1 : 3)); }
for (const m of [LUFT_MEJL].flat()) efterI(m, 3);
const API = "https://api.elevenlabs.io/v1/", nyckel = process.env.ELEVENLABS_API_KEY || "satts-av-proxyn";

// Röst och regi för varje roll
const ROLLER = {
  berattare: ["7uKWiWd9Yti52U86GTXt", "veteran news anchor, deadpan"],
  chef: ["7gRDYTFXA6VOkqGHQyNC", "warm, charismatic"],
  pernilla: ["kPdGSxhZAqy4bmPAf9iJ", "overly cheerful, fast, forced smile"],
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
  // Sparken: samma glädje hela vägen. Ingen får låta ledsen. Det är det som gör ont.
  "sparken/p-hej": "bursting with joy, as if bringing cake", "sparken/c-hjartat": "proud, warm, almost moved", "sparken/n-hjartat": "cheerful, reading from a note",
  "sparken/p-lyfter": "glowing with pride", "sparken/c-resa": "solemn, moved, a hand on the heart", "sparken/n-resa": "cheerful, loses his place in the note",
  "sparken/p-tack": "melting with delight", "sparken/p-vad": "excited, drawing out the surprise, then softly: the last word", "sparken/c-vaxa": "generous, radiant, brief pause before the last sentence",
  "sparken/n-vaxa": "kind, reading slowly, relieved to be done", "sparken/p-kort": "just as cheerful, faster, already standing up", "sparken/c-sparken": "warm chuckle, correcting a child",
  "sparken/n-sparken": "whispering, friendly", "sparken/c-fel": "delighted, sincere", "sparken/n-fel": "sincere, completely clueless", "sparken/p-sista": "beaming, not a hint of guilt",
  "sparken/p-stolta": "proud, brisk, moving on", "sparken/c-lunch": "satisfied sigh, then casually, walking away", "sparken/n-lunch": "relieved, walking away", "sparken/b-slut": "quiet, slow, for once almost human",
  "sparken/k-hej": "thrilled, impressed", "sparken/k-c1": "impressed, radiant", "sparken/k-p-las": "laughing warmly, without shame", "sparken/k-c2": "generous, then calm and final", "sparken/k-p-slut": "overjoyed, sharing good news",
  // Varslet och befordran
  "v5/bort-sitt": "delighted, fussing like a hostess", "v5/bort-omdomen": "impressed, honestly surprised", "v5/bort-ord": "calling out prizes", "v5/bort-utvald": "announcing a lottery winner",
  "v5/bort-omstallning": "proud of having understood it", "v5/bort-avundsjuka": "glowing, then slightly quieter", "v5/bort-laser": "sweet, then caught off guard", "v5/bort-hor-av": "warm, heartfelt, then quickly practical",
  "v5/bort-sexton": "tender and sincere, then matter-of-fact", "v5/bort-penna": "shy, polite", "v5/kvar-1": "congratulating, then efficient", "v5/kvar-makro": "dry, factual, no comfort", "v5/kvar-tack": "flat, final",
  "v3/bef1-dorr": "beaming, conspiratorial", "v3/bef1-forra": "delighted, last word suddenly hollow", "v3/bef2-erbjud": "casual, proud", "v3/bef3-na": "calm, merciless, waiting", "v3/bef4-kort": "very soft, intimate",
  "v3/bef4-erbjud": "soft, warm, trails off uneasily", "v3/bef4-ja": "soft, pleased, slightly chilling", "v3/bef0-jamnt": "cheerful, consoling", "v3/bef0-chef": "heartfelt, then honest by accident",
  // Föregångaren och sluten
  "v6/erb-1": "calm, wind in the background, as if continuing an old conversation", "v6/erb-2": "gentle, knowing", "v6/erb-konto": "quiet, serious, caring", "slut/nytt-for": "calm, gently amused",
  "slut/vd-6": "slow, quiet, devastating", "slut/vd-pernilla": "ecstatic, exactly like the first day", "slut/nytt-2": "ecstatic, warm, a complete stranger", "slut/pen-4": "quiet, at peace", "slut/var-4": "quiet, warm for the first time",
  "slut/brand-4": "quiet, slow", "slut/brand-5": "quiet, gentle, hopeful", "slut/brand-3": "caring, then instantly practical", "slut/brand-chef": "warm, missing you for the wrong reason", "slut/bort-4": "slow, quiet, sad",
  "slut/luft-3": "apologetic, precise", "slut/rik-chef": "over-familiar, delighted", "slut/rik-mamma": "loving, a little worried about the neighbours", "slut/ratt-jonas-2": "eager, happy to help", "slut/ratt-vidar": "whispering, then pleased",
  "fre/hogst": "thrilled, booming, confident", "v2/lysande-chef": "delighted", "v2/folja": "delighted, self-satisfied",
};
// Så sägs repliken, när det som står i rutan läses konstigt
const UTTAL = {
  "mejl/v5-skrivaren": "Någon skrev ut en lista som heter Slutlig två, klockan tolv över sju, och hämtade den aldrig. Den ligger här hos mig. Jag har inte läst den. Vill du ha den?",  "sparken/k-c1": "Super-stjärna! Du vågar tänka större. Du vågar tänka utanför huset. Det är precis det vi letar efter.",
 "v2/jonas-med": "Hej, jag är också med på mötet.", "fre/b-hogst": "Det … skulle vår hjälte inte ha sagt." };
// Nya roller. Får sitt id när rösten är godkänd och skapad. Beskrivningen är prompten till röstverktyget.
Object.assign(KUND_ROSTER, IN_ROSTER); for (const n of [2, 3, 4]) KUND_ROSTER["evert" + n] = IN_ROSTER.evert;
// [id, ton, prompt till röstverktyget, provreplik]
const REN = " Native Swedish. Clean studio recording.";
export const NYA = {
  elsa: ["swfXihwLbmFcrPFZgecx", "bright, sincerely curious", "Woman, 23, fresh graduate. Clear, light, quick voice, natural Stockholm Swedish. Genuinely curious, asks simple questions without knowing they are dangerous. Never sarcastic." + REN],
  birgitta: ["LQ7vxRUh63jsq1xCEfPm", "slow, dry, unimpressed", "Woman, 61, senior executive. Low, dry, slightly husky voice, neutral Swedish. Speaks slowly with very few words and lets the silence work. Sees through everything. Not unkind, just finished with nonsense." + REN],
  vd: ["lfZ9jmWGXbcYUFIpPg5H", "soft, warm, trailing off", "Woman, 54, chief executive. Soft, warm, very quiet voice that makes everyone lean in. Polished neutral Swedish. Kind on the surface, completely unreadable underneath. Never raises her voice." + REN],
  ekonomi: ["2s0rGPU42DLgm8MHGIYq", "precise, polite, relentless", "Man, 58, accountant. Thin, precise, slightly nasal voice, careful articulation, mild Småland accent. Extremely polite and patient. Every word sounds as if it has been checked against a receipt." + REN],
  juridik: ["Au1o1tpJVmfJjTh84YTn", "fast, amused, conspiratorial", "Woman, 38, corporate lawyer. Fast, witty, slightly raspy alto, neutral Swedish with a smile in it. Always sounds as if she is about to add a reservation." + REN],
  it: ["Io2QCSyzUL7oz0zVVChs", "exhausted, flat, sighing", "Man, 46, the only person in the IT department. Deep, slow, exhausted voice, mild Norrland accent. Has answered every question before. Dry, not angry." + REN],
  marknad: ["zbcT2HYDNWFheImQS2vG", "gushing, breathless", "Woman, 34, marketing manager. Bubbly, breathless, musical voice, mild Gothenburg accent. Gushes about everything and stretches her vowels, like a hug that lasts too long." + REN],
  konsult: ["ZO6B3GdrEoA43HjiuLX8", "smooth, over-confident", "Man, 26, management consultant. Smooth, bright, well-rehearsed voice, polished Stockholm Swedish. Friendly and completely certain about things he learned this morning." + REN],
  mamma: ["bocxDUYpKRQkosn0cUA3", "warm, proud, a bit worried", "Woman, 66, someone's mother. Warm, soft, slightly worn voice, mild Dalarna accent. Proud and a little worried, as if on the phone in her kitchen." + REN],
  foretradare: ["4nCwDevscNg4ufiP4SX7", "calm, rested, kind, wind outside", "Person, 45, androgynous low voice, neutral Swedish. Used to be stressed and no longer is. Very calm and rested, speaks slowly from a lighthouse far away. Kind, with something slightly unsettling left unsaid." + REN],
};
// Kunder och de som ringer in. Text = en färdig röst ur det svenska röstbiblioteket (tar ingen röstplats). Annars skapas en ny.
const BIBLIOTEK = {
  bowl: ["GQpJntYFtxTvvviYnfFj", "Niklas"], akeri: ["nEJYXtiAMFuP7hh9yoi4", "Brage"], forsakring: ["cLAH1kXlkAivJHxCW601", "Olivia"], vardshus: ["QLfvbukvQvrPOx9HXQ3x", "Louise"],
  tegel: ["GTaiOJIilTdNU9B8S57K", "Tobias"], flyg: ["a2RZfOPKpyNO38vDv3DD", "Annie"], bank: ["rnQGZ02KW5bdMteXp4DW", "Magnus"], egen: ["ycdKCM2Fj0Us7dTwCGoM", "Lisa"],
  evert: ["1YQIr4lPAfxMwOCTwqAb", "Bertil"], vaxel: ["ZSHzpa6aUvhjzShiBmYw", "Sanna"], faktura: ["1uZ0SLDbZd88cfCPzFQo", "Mathias"], felring: ["tPrL2xYfkQnwJhHMMdRM", "Saga"],
  enkat: ["zA8eaG1JhG82rhuCip6v", "Andreas"], forr: ["2z4pujvcLHrr5ilDhLnD", "Karin"], demo: ["njwuv7Q1d4N9viz5Km60", "Erik"], press: ["9fK0keAumlIiFbAVbyo9", "Stella"],
  chock: ["5HcCNGCkBaCskqPXwg0A", "Jonas"], skola: ["cO6h9P4dtHr7hXjE8ofa", "Maria"], headh: ["oPbMxng4aMCRuLNmbBtV", "Anton"], konkur: ["ydcjeBaRUalXzqZuTB3b", "Angela"],
  avsl: ["CpPiT1LUZxBP5fFkxF9r", "Christer"], revis: ["zyfJspwEDo0sxPeFmtsn", "Malin"], tyst: ["SrEXuatZsaPiMUKtNYnc", "Henrik"],
  forskola: ["dJzZcvlDgItQyHtAWC1J", "Elin"],
};
export const NYA_KUNDER = {
  hult: ["aD974PQiTREJTTLsGjwC", "Woman, 72, runs a plant nursery. Soft, slightly hoarse, very slow voice, broad Småland accent. Dry and warm, talks while watering her plants." + REN],
  taxi: ["lgILsnzhZ9FQ1qXVnXbh", "Woman, 63, taxi dispatcher. Smoky, solid, motherly voice, Gothenburg accent. Quick and unshakeable. Has heard everything twice." + REN],
  ur: ["GMsH6GexH0R4NNcHIOEr", "Man, 81, watchmaker. Thin, dry, almost whispering voice, Norrland accent. Extremely slow and precise, with long pauses. Quietly tender." + REN],
  kennel: ["f9MYPlktA9xrUxMvRPMO", "Woman, 45, runs a dog kennel. Strong, loud, laughing voice, broad Scanian accent. Shouts happily as if over twelve barking dogs." + REN],
  advokat: ["hEXOjuPC8W7YkjHPJCLE", "Man, 66, attorney. Low, dry, nasal voice, old-fashioned upper-class Stockholm Swedish. Icy and precise, amused only at the edges." + REN],
  golf: ["KyPIZd6mjMzD7135voeC", "Woman, 61, golf club chair. Cool, superior voice with drawn-out vowels, upper-class Lidingö Swedish. Haughty, and then suddenly curious." + REN],
  slott: ["qsDZJaN6BgW1CUXGaqhH", "Man, 78, owner of a leaking castle. Cracked, delighted, lonely voice, old aristocratic Swedish with rolling r. Charmingly distracted." + REN],
};
const telefon = (n) => { const b = n.replace(/^evert\d$/, "evert"), t = KUND_ROSTER[n]; return t && [(BIBLIOTEK[b] || NYA_KUNDER[b] || [""])[0], t[1].split(",").slice(0, 2).join(",")]; };
const roll = (k) => MANUS[k][0] === "kund" ? KUNDER[k.split("/")[1].split("-")[0]] || (k.startsWith("v6/kund") ? ["2vqI6XshA64qHgbayttL", "friendly, on the phone"] : telefon(k.split("/")[1].split("-")[0])) : ROLLER[MANUS[k][0]] || NYA[MANUS[k][0]];
const fil = (k) => path.join(ut, k.replaceAll("/", "-") + ".mp3");
const alla = Object.keys(MANUS).filter((k) => MANUS[k][0] !== "du" && /[a-zåäö]/i.test(MANUS[k][1]));
const ord = (t) => t.toLowerCase().replace(/[^a-zåäöé0-9 ]/g, " ").split(/\s+/).filter(Boolean).join(" ");
const flera = (lista, n, gor) => Promise.all(Array.from({ length: n }, async () => { while (lista.length) await gor(lista.shift()); }));

// Klipper tystnad i början och slutet, ger alla samma styrka, och låter telefonsamtal låta som telefon
export function putsa(in_, k) {
  const tel = ["kund", "nordvik", "foretradare"].includes(MANUS[k][0]) ? "highpass=f=320,lowpass=f=3300," : "";
  const klipp = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.04", vand = "areverse";
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", in_, "-af", `${klipp},${vand},${klipp},${vand},${tel}loudnorm=I=-17:TP=-2:LRA=11`, "-ar", "44100", "-ac", "1", "-b:a", "64k", fil(k)]);
}
async function las(k, forsok = 0) {
  const [id, ton] = roll(k) || []; if (!id) { console.log("saknar röst:", k); return 0; }
  const s = await fetch(API + "text-to-speech/" + id + "?output_format=mp3_44100_128", {
    method: "POST", headers: { "content-type": "application/json", "xi-api-key": nyckel },
    body: JSON.stringify({ model_id: "eleven_v4", language_code: "sv", text: `[${REGI[k] || ton}] ${UTTAL[k] || MANUS[k][1]}` }),
  });
  if ([409, 429].includes(s.status) && forsok < 5) { await new Promise((r) => setTimeout(r, 2000 * (forsok + 1))); return las(k, forsok + 1); }   // Nekat för att det är trångt, kostar inget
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

// del kan också vara roll=chef,pernilla eller efter=1,2 (raderna under mejlen, per vecka). tak är högsta antal krediter för körningen.
const [vad, del = "", tak = "3000"] = process.argv.slice(2), veckor = del.startsWith("efter=") && del.slice(6).split(",").map(Number), bara = del.startsWith("roll=") && del.slice(5).split(",");
const valda = (k) => veckor ? veckor.includes(EFTER[k]) : bara ? bara.includes(MANUS[k][0]) : k.startsWith(del);
if (vad === "nycklar") { fs.writeSync(1, JSON.stringify(alla.filter((k) => fs.existsSync(fil(k))))); process.exit(); }
if (vad === "kolla") { await flera(alla.filter((k) => valda(k) && fs.existsSync(fil(k))), 4, kolla); }
else {
  const saknas = alla.filter((k) => valda(k) && !fs.existsSync(fil(k)));
  if (vad === "underlag") {
    const vems = (k) => MANUS[k][0] !== "kund" ? MANUS[k][0] : k.startsWith("v6/kund") ? "ovrig" : k.split("/")[1].split("-")[0].replace(/^evert\d$/, "evert");
    console.log(JSON.stringify({ nya: NYA, nyaKunder: NYA_KUNDER, bibliotek: BIBLIOTEK, kunder: KUND_ROSTER, rader: saknas.map((k) => [k, vems(k), REGI[k] || roll(k)?.[1] || "", UTTAL[k] || MANUS[k][1], REGI[k] ? 1 : 0]) })); process.exit();
  }
  if (vad === "prompter") { for (const k of saknas) console.log(JSON.stringify([k, MANUS[k][0], roll(k)?.[0] ? "" : "ny röst", `[${REGI[k] || roll(k)?.[1] || "?"}] ${UTTAL[k] || MANUS[k][1]}`])); process.exit(); }
  console.log(`${saknas.length} av ${alla.length} saknas, ${saknas.reduce((s, k) => s + MANUS[k][1].length, 0)} tecken`);
  if (vad === "kor") { let kr = 0; fs.mkdirSync(ut, { recursive: true }); await flera(saknas, 3, async (k) => { if (kr >= +tak) return; kr += await las(k); }); if (kr >= +tak) console.log("Stannade vid taket"); console.log("Kostade", kr, "krediter"); }
}
