// =====================================================================
//  RÖSTER – spelar replikerna i ljud/. Finns ingen fil, är ljudet av
//  eller går den inte att hämta visas bara texten, i vanlig läsfart.
//  Nya röster läses in med verktyg/roster.mjs.
// =====================================================================
const rostfiler = {};
let rost = null;   // Den som pratar just nu: { ms, klocka, slut, kalla }

// Rösterna kan ligga hopslagna i paket, se verktyg/paket.mjs
const paket = {};
const hamtaPaket = (n) => paket[n] ??= fetch("ljud/" + n + ".mp3").then((r) => r.ok ? r.arrayBuffer() : null).catch(() => null).then((b) => { if (!b) delete paket[n]; return b; });
function hamtaRost(nyckel) {
  if (MANUS[nyckel]?.[0] === "du" || typeof ROSTFILER !== "undefined" && !ROSTFILER.has(nyckel)) return Promise.resolve(null);   // Spelaren är tyst
  if (typeof PAKET !== "undefined") { const p = PAKET[nyckel]; return p ? hamtaPaket(p[0]).then((b) => b && b.slice(p[1], p[1] + p[2])) : Promise.resolve(null); }
  return rostfiler[nyckel] ??= fetch("ljud/" + nyckel.replaceAll("/", "-") + ".mp3").then((r) => r.ok ? r.arrayBuffer() : null).catch(() => { delete rostfiler[nyckel]; return null; });
}
// Hämtar allt i bakgrunden, i den ordning det kommer i spelet, tre åt gången
let forhamtat = false;
function forhamtaRoster() {
  if (forhamtat || !ljudPa || location.protocol === "file:") return; forhamtat = true;
  // Bara de närmaste dagarna. Resten hämtas när man kommer dit.
  hamtaFx();
  const nu = "v" + Math.max(1, Math.ceil(S.dag / 5)) + "/", ko = Object.keys(MANUS).filter((k) => !/^(v[3-6]|slut|ratt)\//.test(k) || k.startsWith(nu));
  const hamta = typeof PAKET === "undefined" ? hamtaRost : hamtaPaket;
  if (hamta === hamtaPaket) ko.splice(0, ko.length, ...new Set(ko.filter((k) => PAKET[k]).map((k) => PAKET[k][0])));
  for (let i = 0; i < 3; i++) (async () => { while (ko.length && ljudPa) await hamta(ko.shift()); if (ko.length) forhamtat = false; })();
}
// ---------- ljudeffekter: riktiga inspelningar när de finns, annars det enkla ljudet ----------
// Prompterna står i verktyg/effekter.mjs. fxLangd används när ett steg ska hinna fram till dörren.
const FX = {}, FXNAMN = ["klackar", "klackar-2", "klackar-forbi", "steg", "steg-2", "steg-forbi", "gympa", "tva", "dorr", "ring-in", "ring-ut", "lagt-pa", "mejl", "kassa", "kaffe", "mote", "kort-nekat", "skratt", "hjarta", "kontor", "kontor-tomt"];
let fxHamtat = false, bakgrund = null;
async function hamtaFx() {
  if (fxHamtat || !ac || location.protocol === "file:") return; fxHamtat = true;
  for (const n of FXNAMN) { try { const r = await fetch(`ljud/fx-${n}.mp3`); if (r.ok) FX[n] = await ac.decodeAudioData(await r.arrayBuffer()); else if (n === "klackar") return; } catch { /* det enkla ljudet duger */ } }
}
function fx(namn, annars, styrka = 1) {
  if (!ljudPa || !ac || hopp) return 0;
  if (!FX[namn]) { annars?.(); return 0; }
  const k = ac.createBufferSource(), g = ac.createGain(); k.buffer = FX[namn]; g.gain.value = styrka; k.connect(g).connect(ac.destination); k.start(); return FX[namn].duration * 1000;
}
// Kontorets brus ligger under allt medan man jobbar
function kontoret(pa) {
  if (bakgrund) { const b = bakgrund; bakgrund = null; b.g.gain.setTargetAtTime(0, ac.currentTime, .4); b.k.stop(ac.currentTime + 2); }
  const buf = S.dag > 25 && FX["kontor-tomt"] || FX.kontor; if (!pa || !buf || !ljudPa) return;
  const k = ac.createBufferSource(), g = ac.createGain(); k.buffer = buf; k.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(.5, ac.currentTime, 1.2); k.connect(g).connect(ac.destination); k.start(); bakgrund = { k, g };
}
async function startaRost(nyckel) {
  tystRost();
  if (!ljudPa || !ac || ac.state !== "running" || hopp) return null;
  const data = await Promise.race([hamtaRost(nyckel), vanta(1200)]);   // Dåligt nät: texten väntar inte för evigt
  const ljud = data && await ac.decodeAudioData(data.slice(0)).catch(() => null);
  if (!ljud || !ljudPa || hopp) return null;
  const kalla = ac.createBufferSource(); kalla.buffer = ljud; kalla.connect(ac.destination); kalla.start();
  // Spelets egen klocka avgör när rösten är klar. Den stannar vid paus, och spelet fastnar inte om ljudet stryps.
  const r = { ms: ljud.duration * 1000, kalla }; r.slut = new Promise((klar) => { r.klocka = { kvar: r.ms, klar }; klockor.add(r.klocka); });
  return rost = r;
}
function tystRost() {
  if (!rost) return;
  const r = rost; rost = null; try { r.kalla.stop(); } catch { /* redan slut */ }
  if (klockor.delete(r.klocka)) { r.klocka.kvar = 0; r.klocka.klar(); }
}
