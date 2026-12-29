// Ljudeffekterna i konto/ljud/fx-*.mp3, gjorda med ElevenLabs. Kräver ffmpeg.
//   node konto/verktyg/effekter.mjs             visar alla prompter och vilka som saknas. Skickar inget.
//   node konto/verktyg/effekter.mjs kor [del]   skapar de som saknas (kostar krediter)
// Saknas en fil använder spelet det gamla, enkla ljudet.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process";
const ut = path.join(path.dirname(path.dirname(new URL(import.meta.url).pathname)), "ljud"), nyckel = process.env.ELEVENLABS_API_KEY || "satts-av-proxyn";
const RUM = "Realistic close field recording inside a real, half-empty office. No music, no voices.";
// namn: [svensk beskrivning, sekunder, prompt, slinga]
export const EFFEKTER = {
  "klackar": ["Pernilla kommer. Klackar långt bort som närmar sig och stannar vid din dörr.", 4.5, `A woman in high heels walking briskly down a long office corridor with a hard stone floor. Starts far away with long natural corridor echo, comes steadily closer, last steps are close and sharp, then stops abruptly right outside the door. Quick, cheerful, determined pace. ${RUM}`],
  "klackar-2": ["Samma, men långsammare. Hon läser något medan hon går.", 4.5, `A woman in high heels walking down an empty office corridor, slower and slightly uneven, one short hesitation in the middle, then the last three steps come closer and stop right outside the door. Hard floor, natural corridor echo. ${RUM}`],
  "klackar-forbi": ["Klackarna kommer nära, saktar in vid din dörr och går vidare.", 7, `A woman in high heels approaches down an office corridor from far away, slows down for a moment right outside the door, then continues past and fades away down the corridor. Hard stone floor, long natural echo. ${RUM}`],
  "steg": ["Chefen kommer. Tunga, lugna steg i lädersko.", 4.5, `A man in heavy leather dress shoes walking calmly and confidently down an office corridor, unhurried even pace. Starts distant and muffled, comes closer, heavy heel strikes with natural corridor echo, then stops right outside the door. ${RUM}`],
  "steg-2": ["Samma, men han skramlar lite med nycklarna.", 4.5, `A man in leather dress shoes walking down an office corridor, relaxed pace, keys jingling softly in his pocket, coming closer and stopping right outside the door. Natural corridor echo. ${RUM}`],
  "steg-forbi": ["Stegen går förbi.", 7, `A man in leather dress shoes approaches down an office corridor, passes right outside the door without stopping, and fades away in the distance. A door closes far off. Natural corridor echo. ${RUM}`],
  "gympa": ["Niklas kommer, i gympaskor som gnisslar.", 4.5, `A man in rubber-soled sneakers walking casually down an office corridor with a polished floor, soft footsteps with two small rubber squeaks, coming closer and stopping outside the door. ${RUM}`],
  "tva": ["Två personer på väg till dig samtidigt. Hörs bara när du får sparken.", 5, `Two people walking together towards you down an office corridor: brisk high heels and heavy leather shoes, almost in step, coming closer and closer, stopping right outside the door at the same time. Natural corridor echo. ${RUM}`],
  "dorr": ["Dörren öppnas utan knackning.", 1.5, `An office door handle is pressed and a light wooden office door swings open quickly without a knock, small air movement. ${RUM}`],
  "ring-in": ["Telefonen på skrivbordet ringer.", 3, `A modern office desk phone ringing with two short soft electronic ring tones, sitting on a wooden desk, slight vibration. ${RUM}`],
  "ring-ut": ["Du ringer upp. Ton, och någon lyfter.", 2.5, `Phone receiver sound: two calm European ringback tones, then a soft click as someone picks up. Heard through a telephone earpiece. No voices.`],
  "lagt-pa": ["Någon lägger på.", 1, `A phone call ends: short soft click and one low disconnect tone, heard through a telephone earpiece. No voices.`],
  "mejl": ["Ett mejl kommer.", 1, `A single short, soft, polite notification sound for a new email, warm wooden marimba note, slightly unsettling. No voices.`],
  "kassa": ["En affär på riktigt.", 1.5, `A small old brass shop bell and a cash register drawer opening, short, warm, satisfying. No voices.`],
  "kaffe": ["Kaffemaskinen när du går till Fikarummet.", 3, `An office coffee machine grinding briefly and pouring coffee into a ceramic mug, close recording. ${RUM}`],
  "mote": ["Du kopplas in i videomötet.", 1.5, `A friendly two-note chime when joining an online video meeting, followed by a short burst of room noise as microphones open. No voices.`],
  "kort-nekat": ["Passerkortet slutar gälla.", 1.5, `An access card is held against a door reader: a low, short, negative double beep and a door that stays locked, small click. ${RUM}`],
  "skratt": ["Skratten i korridoren när du har fått gå. Ingen skrattar åt dig. De har redan glömt.", 5, `Two colleagues, one woman and one man, laughing warmly together while walking away down an office corridor, muffled through a closed door, fading out in the distance. No words. Natural echo.`],
  "hjarta": ["Hjärtat när det börjar gå illa.", 2, `A single slow human heartbeat, deep and muffled, heard from inside the chest, very low frequency, then silence. No music.`],
  "kontor": ["Bakgrunden medan du jobbar: ventilation, ett tangentbord långt bort, någon som harklar sig.", 20, `Quiet ambient sound of an open-plan office on a slow afternoon: steady ventilation hum, distant keyboard typing, a chair creaking, a faint printer far away. No intelligible voices, no music. Even level.`, true],
  "kontor-tomt": ["Samma kontor efter varslet: bara ventilationen och lampan.", 20, `Ambient sound of an almost empty office: low ventilation hum, a faint buzzing fluorescent lamp, long silence, one distant click. No voices, no music, no typing. Even level.`, true],
};
const fil = (k) => path.join(ut, "fx-" + k + ".mp3"), [vad, del = ""] = process.argv.slice(2);
const saknas = Object.keys(EFFEKTER).filter((k) => k.startsWith(del) && !fs.existsSync(fil(k)));
if (vad === "underlag") console.log(JSON.stringify(EFFEKTER)); else if (vad !== "kor") { for (const k of saknas) console.log(`${k} (${EFFEKTER[k][1]} s): ${EFFEKTER[k][0]}\n   ${EFFEKTER[k][2]}`); console.log(`${saknas.length} saknas, ${saknas.reduce((a, k) => a + EFFEKTER[k][1], 0)} sekunder`); }
else for (const k of saknas) {
  const [, s, text, loop] = EFFEKTER[k];
  const r = await fetch("https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128", { method: "POST", headers: { "content-type": "application/json", "xi-api-key": nyckel }, body: JSON.stringify({ text, duration_seconds: s, prompt_influence: .6, model_id: "eleven_text_to_sound_v2", ...(loop ? { loop: true } : {}) }) });
  if (!r.ok) { console.log("FEL", k, r.status, (await r.text()).slice(0, 200)); continue; }
  const tmp = path.join(os.tmpdir(), "fx-" + process.pid + ".mp3"); fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-af", loop ? "loudnorm=I=-34:TP=-6" : "loudnorm=I=-20:TP=-2", "-ar", "44100", "-b:a", "96k", fil(k)]); fs.unlinkSync(tmp);
  console.log("klar", k, r.headers.get("character-cost") || "");
}
