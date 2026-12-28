// =====================================================================
//  RÖSTER – spelar replikerna i ljud/. Finns ingen fil, är ljudet av
//  eller går den inte att hämta visas bara texten, i vanlig läsfart.
//  Nya röster läses in med verktyg/roster.mjs.
// =====================================================================
const rostfiler = {};
let rost = null;   // Den som pratar just nu: { ms, klocka, slut, kalla }

function hamtaRost(nyckel) {
  if (MANUS[nyckel]?.[0] === "du" || typeof ROSTFILER !== "undefined" && !ROSTFILER.has(nyckel)) return Promise.resolve(null);   // Spelaren är tyst
  return rostfiler[nyckel] ??= fetch("ljud/" + nyckel.replaceAll("/", "-") + ".mp3").then((r) => r.ok ? r.arrayBuffer() : null).catch(() => { delete rostfiler[nyckel]; return null; });
}
// Hämtar allt i bakgrunden, i den ordning det kommer i spelet, tre åt gången
let forhamtat = false;
function forhamtaRoster() {
  if (forhamtat || !ljudPa || location.protocol === "file:") return; forhamtat = true;
  // Bara de närmaste dagarna. Resten hämtas när man kommer dit.
  const nu = "v" + Math.max(1, Math.ceil(S.dag / 5)) + "/", ko = Object.keys(MANUS).filter((k) => !/^(v[3-6]|slut|ratt)\//.test(k) || k.startsWith(nu));
  for (let i = 0; i < 3; i++) (async () => { while (ko.length && ljudPa) await hamtaRost(ko.shift()); if (ko.length) forhamtat = false; })();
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
