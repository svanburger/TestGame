// =====================================================================
//  CORPORATE ACCOUNTS – prototyp av vecka 1 och 2
//
//  Frågan prototypen ska svara på: är det roligt att ljuga, och att sedan
//  få leva med det? Konceptet står i SPEC.md och skissen i VECKA-1-2.md.
//  Allt som sägs står i manus.js. Det mesta man vill ändra finns här:
//
//  ?ratten i adressen visar slutscenen i rättssalen, med det man gjorde
//  i sin senaste omgång.
// =====================================================================
const INSTALLNINGAR = {
  // Sekunder från klockan 9 till 17: en grund, plus tid för varje sak som händer den dagen.
  // Första veckan hinner man tänka. Andra veckan är det tätare.
  dagslangd: { 1: [45, 17], 2: [45, 16] }, langst: 135,
  dag: 80,             // Räknas ut varje morgon med raden ovanför
  hemEfter: 2.5,       // Sekunder från att man blir klar med något efter klockan 17 tills man går hem
  toning: 1100,        // Millisekunder för skärmen att mörkna mellan dag, kväll och morgon
  hemSenast: 20,       // Så länge får man sitta kvar med något öppet utan att röra det
  overtid: 4,          // Energi som varje sak kostar efter klockan 17
  // Andrum: minst och mest antal sekunder mellan två saker som händer (vecka 1 och 2).
  // Slumpen väljer, så att man inte vet när nästa sak kommer men alltid hinner reagera.
  andrum: { 1: [11, 20], 2: [8, 16] },
  dagval: true,        // Dagväljaren i pausmenyn. Stäng av den när spelet släpps.
  utskick: 3,          // Så många gånger om dagen får säljroboten skicka
  nej: .2,             // Hur ofta man vägras när man försöker gå hem tidigt. Då jobbar man till klockan 24.
  natten: 45,          // Så många sekunder tar det fram till dess. När allt är gjort går tiden mycket fortare.
  nattPris: { E: -10, F: 5 },
  forbi: .3,           // Hur ofta stegen i korridoren bara går förbi
  gulEfter: 7.5,       // Sekunder utan att röra något innan lampan blir gul …
  gulLaser: 20,        // … men längre om man har något framme, för då kanske man läser
  hagel: [1.4, 2.6],   // När lampan är gul haglar det in saker, så här tätt
  hagelMest: 4,        // Så många extra saker kan inaktiviteten ge per dag
  hrKollar: .45,       // Hur ofta HR kommer och ser efter om man lever (första gången alltid)
  start: { F: 55, L: 0, E: 75 },   // Förtroende, Luft, Energi
  natt: 6,             // Energi man får tillbaka varje natt
  provision: 240,      // För varje licens man säljer genom att ringa i Tratten. Räcker en bit på hyran.
  konto: 4200, lon: 6000, tarta: 340, hyra: 12500,
  lasfart: 26,         // Millisekunder per bokstav i pratrutan
  steg: 4500,          // Millisekunder från att stegen hörs tills någon tittar in
  // Texten går vidare av sig själv. När rösterna finns är det ljudfilens längd som styr.
  lastid: (text) => 1200 + text.length * 42,
  efterRost: 380,      // Andhämtning efter att en röst har talat klart (ms)
  // Vad kollegorna lovar på fredagen, i miljoner
  kollegor: { 5: [["Dima N.", 2], ["Niklas", 3], ["Sassa", 4]], 10: [["Dima N.", 2], ["Niklas", 4], ["Sassa", 6]] },
  mest: { 5: 8, 10: 14 },
};
const I = INSTALLNINGAR, $ = (id) => document.getElementById(id);
const las = (n, annars) => { try { return JSON.parse(localStorage.getItem(n)) ?? annars; } catch { return annars; } };
const spara = (n, v) => { try { localStorage.setItem(n, JSON.stringify(v)); } catch { /* privat läge */ } };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const kr = (n) => Math.round(n).toLocaleString("sv-SE") + " kr";
const milj = (n) => n === 0 ? "Ingenting" : n === 1 ? "1 miljon" : String(n).replace(".", ",") + " miljoner";

const S = { ...I.start, konto: I.konto, dag: 0, namn: "Gäst", gjort: {}, affarer: [], sma: [], vanner: [], mejl: [], tillbaka: [], arbetar: false, sagt: {} };
const DAGAR = ["måndag", "tisdag", "onsdag", "torsdag", "fredag"];

// ---------- tid som stannar när man pausar ----------
let paus = false;
const klockor = new Set();
let senast = performance.now();
setInterval(() => {
  const nu = performance.now(), dt = Math.min(200, nu - senast); senast = nu;
  if (paus) return;
  for (const k of [...klockor]) { k.kvar -= dt; if (k.kvar <= 0) { klockor.delete(k); k.klar(); } }
  tick(dt / 1000);
}, 50);
const vanta = (ms) => hopp ? Promise.resolve() : new Promise((klar) => klockor.add({ kvar: ms, klar }));

// ---------- snabbspolning, för den som testar ----------
// Högerpil hoppar till nästa scen: nästa val, skrivbordet eller nästa morgon. Vid ett val tas det första
// alternativet. På mobilen: håll fingret på klockan i en sekund. Syns inte i spelet.
let hopp = false, hoppad = null;   // hoppad = senaste repliken man hoppade över
const landa = () => { hopp = false; };
function spola() {
  if (paus || hopp || !S.dag && !S.ratten) return;
  if (rundtur) return slutaRundtur();
  const val = !$("prat").hidden && $("val").querySelector("button"), kvallen = !$("skarm").hidden && $("skarm").querySelector(".knapprad button");
  if (kvallen) { if ($("skarm").querySelector("#igen, #skicka")) return; hopp = true; return kvallen.click(); }
  hopp = true; tystRost();
  for (const k of [...klockor]) { klockor.delete(k); k.klar(); }
  if (val) return val.click();
  if (gaVidare) return gaVidare();
  if (S.arbetar && !upptagen) dagSlut?.();
}

// ---------- ljud ----------
let autoPa = las("konto-auto", true);
let ljudPa = las("konto-ljud", true), ac = null;
function ton(f, langd = .12, typ = "sine", styrka = .08, efter = 0, till = f) {
  if (!ljudPa || !ac || hopp) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + efter;
  o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(till, t + langd);
  g.gain.setValueAtTime(styrka, t); g.gain.exponentialRampToValueAtTime(.0005, t + langd);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + langd);
}
const LJUD = {
  pling: () => { ton(880); ton(1320, .2, "sine", .07, .09); },
  dorr: () => { ton(95, .25, "triangle", .3, 0, 50); ton(260, .3, "sawtooth", .02, .02, 420); },
  steg: () => { for (let i = 0; i < 9; i++) ton(80, .09, "triangle", .06 + i * .03, i * .47, 45); },
  klackar: () => { for (let i = 0; i < 14; i++) ton(1150, .035, "square", .008 + i * .004, i * .31, 700); },
  ring: () => { for (let i = 0; i < 8; i++) ton(i % 2 ? 620 : 780, .07, "square", .025, i * .075); },
  start: () => [262, 330, 392, 523].forEach((f, i) => ton(f, 1.1, "sine", .06, i * .16)),
  berattare: () => ton(58, 1.4, "sine", .22, 0, 46),
  bra: () => { ton(520); ton(780, .2, "sine", .07, .1); }, dalig: () => ton(210, .35, "triangle", .13, 0, 110),
};
for (const h of ["pointerdown", "keydown"]) addEventListener(h, () => { try { if (!ac) { if (navigator.audioSession) navigator.audioSession.type = "playback"; ac = new (window.AudioContext || window.webkitAudioContext)(); } if (ac.state !== "running" && !paus) ac.resume(); forhamtaRoster(); } catch { /* inget ljud */ } }, true);

// ---------- mätarna ----------
const MATARE = { F: "Förtroende", L: "Luft", E: "Energi" };
$("matare").innerHTML = Object.entries(MATARE).map(([k, n]) => `<div class="mat ${k}" id="m${k}">${n}<div><i></i></div></div>`).join("");
function visaMatare() { for (const k in MATARE) { $("m" + k).querySelector("i").style.width = S[k] + "%"; $("m" + k).classList.toggle("lag", k === "L" ? S.L > 70 : S[k] < 25); } }
function andra(o) {
  for (const k in o) {
    const nytt = Math.max(0, Math.min(100, S[k] + o[k])), d = nytt - S[k]; S[k] = nytt;
    if (!d) continue;
    $("m" + k).querySelector("em")?.remove();
    $("m" + k).insertAdjacentHTML("beforeend", `<em>${d > 0 ? "+" : "−"}${Math.abs(d)}</em>`);
  }
  visaMatare();
}

// ---------- repliker ----------
const SIDA = { chef: "vanster", vidar: "vanster", pernilla: "hoger", jonas: "hoger", bastisen: "hoger", stjarnan: "hoger" };
const iBild = { vanster: null, hoger: null };
async function kliverIn(vem) {
  const sida = SIDA[vem], el = $(sida);
  if (iBild[sida] === vem) return;
  if (iBild[sida]) await gar(sida);
  iBild[sida] = vem; el.innerHTML = ritaFigur(vem); el.offsetWidth; el.classList.add("inne-i-bild"); LJUD.dorr(); await vanta(430);
}
async function gar(...sidor) {
  $("prat").hidden = true;
  for (const s of sidor.length ? sidor : ["vanster", "hoger"]) { iBild[s] = null; $(s).classList.remove("inne-i-bild", "pratar", "tyst"); }
  await vanta(330);
}
let gaVidare = null;
// Väntar på ett tryck, eller tills rösten har talat klart (utan röst: tills man har hunnit läsa)
async function lastKlart(text, langsam = 1, r = null) {
  if (hopp) return;
  $("prat").classList.toggle("klar", !autoPa);
  const tryck = new Promise((k) => gaVidare = k);
  await (autoPa ? Promise.race([tryck, r ? r.slut.then(() => vanta(I.efterRost * langsam)) : vanta(I.lastid(text) * langsam * I.lasfart / 26)]) : tryck);
  tystRost();
  gaVidare = null; $("prat").classList.remove("klar");
}
const vidare = () => { if (!paus && gaVidare) gaVidare(); };
$("prat").addEventListener("click", (e) => { if (!e.target.closest("#val")) vidare(); });
$("berattare").addEventListener("click", vidare);
addEventListener("keydown", (e) => {
  if (e.target.matches?.("input[type=text]")) return;
  if (e.key === "ArrowRight" && !e.repeat && !e.target.matches?.("input")) { e.preventDefault(); return spola(); }
  if (e.key === "ArrowDown" && !e.target.matches?.("input") && S.arbetar && !upptagen && !S.overtid && !S.natt) { e.preventDefault(); return void vagras(); }   // För test
  if (e.key === "Escape" || e.key === "p") return paus ? fortsatt() : pausa();
  if ((e.key === " " || e.key === "Enter") && gaVidare && !e.target.closest?.("button,a,input")) { e.preventDefault(); vidare(); }
});
// Skriver ut texten bokstav för bokstav. Ett tryck visar allt, nästa går vidare.
async function skriv(el, text, fart, vantaPa = true, r = null) {
  let klart = false; const bokstaver = [...text];
  el.innerHTML = `<span></span><span style="visibility:hidden">${esc(text)}</span>`;
  gaVidare = () => { klart = true; };
  // Med röst följer texten talet, med längre stopp vid skiljetecken
  const vikt = bokstaver.map((t) => /[.?!,]/.test(t) ? 6 : 1), summa = vikt.reduce((a, v) => a + v, 0);
  for (let i = 0, lagt = 0; r && r.klocka.kvar > 0 && i < bokstaver.length && !klart && !hopp;) {
    const nu = (1 - r.klocka.kvar / r.ms) / .93 * summa; while (i < bokstaver.length && lagt < nu) lagt += vikt[i++];
    el.firstChild.textContent = bokstaver.slice(0, i).join(""); el.lastChild.textContent = bokstaver.slice(i).join(""); await vanta(40);
  }
  for (let i = 1; !r && i <= bokstaver.length && !klart && !hopp; i++) {
    el.firstChild.textContent = bokstaver.slice(0, i).join(""); el.lastChild.textContent = bokstaver.slice(i).join("");
    await vanta(/[.?!,]/.test(bokstaver[i - 1]) ? fart * 6 : fart);
  }
  el.textContent = text; gaVidare = null;
  if (vantaPa) await lastKlart(text, 1.35, r);
}
async function sag(nyckel, vantaPa = true) {
  if (hopp) { hoppad = nyckel; return; }
  const [vem, text] = MANUS[nyckel];
  if (vem === "berattare" && !S.ratten) return berattaren(nyckel);
  if (S.mote) talare(vem); else if (SIDA[vem]) await kliverIn(vem);
  for (const s in iBild) { const el = $(s); el.classList.toggle("pratar", iBild[s] === vem); el.classList.toggle("tyst", !!iBild[s] && iBild[s] !== vem); }
  $("val").innerHTML = ""; $("vem").textContent = vem === "du" ? S.namn : S.ratten && vem === "berattare" ? "Åklagaren" : NAMN[vem];
  $("prat").classList.toggle("jag", vem === "du"); $("prat").classList.remove("klar"); $("prat").hidden = false;
  $("replik").textContent = "";
  const r = await startaRost(nyckel), tystna = () => { for (const s in iBild) $(s).classList.remove("pratar"); $("mote").classList.remove("pratar"); };
  r?.slut.then(tystna); await skriv($("replik"), text, I.lasfart, false, r); if (!r) tystna();
  if (vantaPa) await lastKlart(text, 1, r);
}
async function berattaren(nyckel, svart = false) {
  if (hopp) return;
  const text = MANUS[nyckel][1];
  await gar(); $("berattare").className = svart ? "svart" : ""; $("berattare").firstElementChild.textContent = ""; $("berattare").hidden = false; LJUD.berattare(); await vanta(250);
  await skriv($("berattare").firstElementChild, text, I.lasfart * 1.5, true, await startaRost(nyckel));
  $("berattare").hidden = true;
}
// Visar knappar under den senaste repliken. [[värde, knapptext], ...]
function valj(alt) {
  landa();
  return new Promise((klar) => {
    $("val").innerHTML = alt.map(([, t], i) => `<button type="button" data-i="${i}">${esc(t)}</button>`).join("");
    $("val").onclick = (e) => { const b = e.target.closest("button"); if (!b || paus) return; $("val").onclick = null; $("val").innerHTML = ""; tystRost(); klar(alt[b.dataset.i][0]); };
  });
}
async function fraga(nyckel, alt) { landa(); await sag(nyckel, false); return valj(alt); }
async function telefon(ringer = true, namn = "Nordvik Industri") {
  await gar(); $("samtal").innerHTML = "<span>📞</span><b>" + namn + "</b>" + (ringer ? "Ringer …" : "Inkommande samtal"); $("samtal").className = "ringer"; $("samtal").hidden = false;
  LJUD.ring(); await vanta(1100); $("samtal").className = ""; $("samtal").lastChild.textContent = "Samtal pågår";
}
const lagtPa = () => { $("samtal").hidden = true; };

// ---------- fönster ----------
let oppet = null;
const PROGRAM = {
  mejl: { namn: "Mejl", ikon: "✉️", jobb: true, rita: ritaMejl },
  tratten: { namn: "Tratten", ikon: "📈", jobb: true, rita: ritaTratten },
  rapporten: { namn: "Rapporten", ikon: "📊", jobb: true, fran: 3, rita: ritaRapporten },
  hjalp: { get namn() { return hjalp?.h.titel; }, jobb: true, nar: () => false, rita: ritaHjalp },
  roboten: { namn: "Säljroboten", kort: "Roboten", ikon: "🤖", jobb: true, nar: () => S.robot, rita: ritaRoboten },
  banken: { namn: "Banken", ikon: "🏦", jobb: true, rita: ritaBanken },
  mappen: { namn: "Företrädarens mapp", kort: "Mappen", ikon: "🗂️", fran: 2, rita: () => MAPPEN.map(([n, t]) => `<details class="brev"><summary><b>${n}</b></summary><p>${t}</p></details>`).join("") },
  jobb: { namn: "Lediga jobb", kort: "Jobb", ikon: "🔎", fran: 2, rita: () => JOBBEN.map(([n, t], i) => `<div class="brev"><h3>${n}</h3><p>${t}</p><button class="knapp" data-sok="${i}" ${i === 2 || S.sagt.jobbsajt ? "disabled" : ""}>${i === 2 ? "Tillsatt" : "Ansök"}</button></div>`).join("") },
  poker: { namn: "Kort & Klöver", kort: "Poker", ikon: "🃏", fran: 3, rita: ritaPoker },
};
function visaIkoner() {
  $("ikoner").innerHTML = Object.entries(PROGRAM).filter(([, p]) => S.dag >= (p.fran || 0) && (!p.nar || p.nar())).map(([k, p]) => `<button type="button" class="ikon" data-p="${k}" ${S.arbetar ? "" : "disabled"}><span>${p.ikon}</span>${p.kort || p.namn}${k === "mejl" && ogjorda().length ? `<b>${ogjorda().length}</b>` : k === "rapporten" && rapport ? "<b>!</b>" : ""}</button>`).join("");
}
function oppna(k) { if (!S.arbetar || !PROGRAM[k]) return; slutaRundtur(); oppet = k; ritaFonster(); if (k === "poker") pokerStory(); }
function ritaFonster() {
  $("fonster").hidden = !oppet; if (!oppet) return;
  const p = PROGRAM[oppet];
  const rullat = $("fonster").querySelector(".inne." + oppet)?.scrollTop || 0;
  $("fonster").innerHTML = `<div class="titel">${p.namn}<button type="button" data-stang>${p.jobb ? "Stäng" : "Göm"}</button></div><div class="inne ${oppet}">${p.rita()}</div>`;
  const inne = $("fonster").querySelector(".inne"); inne.scrollTop = inne.querySelector(".svaret, .robotsvar, .utfall") ? inne.scrollHeight : rullat;
}
const stang = () => { oppet = null; ritaFonster(); };
$("ikoner").addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b && !upptagen) oppna(b.dataset.p); });

// Inkorgen till vänster och mejlet till höger. På mobil visas en sak i taget.
let valt = null;
const ogjorda = () => S.mejl.filter((m) => !m.klar);
const smal = () => matchMedia("(max-width: 700px)").matches;
const klockslag = (t) => { const m = S.natt ? S.natt.fran + (1440 - S.natt.fran) * Math.min(1, S.natt.t / I.natten) : 9 * 60 + Math.min(1, t / I.dag) * 480; return `${String(m / 60 | 0).padStart(2, "0")}.${String(Math.floor(m % 60 / 10) * 10).padStart(2, "0")}`; };
const bild = (namn) => `<i class="bild" style="background:hsl(${([...namn].reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 7) >>> 0) % 360} 38% 42%)">${esc(namn[0])}</i>`;
function ritaMejl() {
  if (!S.mejl.includes(valt)) valt = smal() ? null : ogjorda()[0] || S.mejl[0] || null;
  if (valt) valt.last = true;
  const lista = S.mejl.map((m, i) => `<button type="button" class="post${m === valt ? " vald" : ""}${m.last ? "" : " olast"}${m.klar ? " klar" : ""}" data-post="${i}">${bild(m.fran)}<span><b>${m.fran}</b><time>${m.tid}</time><strong>${m.amne}</strong><small>${m.klar ? KLART[m.klar][0] + " " + KLART[m.klar][1] : m.text}</small></span></button>`).join("");
  return `<div class="inkorg${valt ? " last" : ""}"><nav>${lista || '<p class="tomt">Inkorgen är tom.<br>Det brukar inte vara länge.</p>'}</nav>${valt ? ritaBrev(valt) : '<div class="brevet tomt">Inget mejl valt</div>'}</div>`;
}
const KLART = { gor: ["↩", "Besvarat"], delegera: ["↪", "Skickat till Jonas"], skjut: ["🕓", "Kommer tillbaka i morgon"], latsas: ["✓", "Markerat som klart"], hjalp: ["🤝", "Du hjälpte till"], tjanst: ["🤝", "En kollega tog det"] };
const svaret = (m) => m.retur ? "Hej alla! Tack för era frågor. Jag återkommer." : m.svar || "Tack för ditt mejl! Jag tar det med mig.";
// Svaret skrivs i ett eget fält under mejlet. Sedan trycker man på Skicka.
async function skrivSvar(m) {
  m.utkast = 0; ritaFonster(); const text = svaret(m);
  while (m.utkast !== undefined && m.utkast < text.length && S.mejl.includes(m)) {
    await vanta(50); if (m.utkast === undefined) return;
    m.utkast += 2; if (valt === m && $("svarstext")) $("svarstext").textContent = text.slice(0, m.utkast);
  }
  if (valt === m && oppet === "mejl") ritaFonster();
}
function ritaBrev(m) {
  const i = S.mejl.indexOf(m), trott = S.E < 15, [halsning, roll] = SIGNATUR[m.fran] || ["Mvh", ""];
  const knapp = (hur, tecken, text, av) => `<button type="button" data-m="${i}" data-hur="${hur}" ${av ? "disabled" : ""}><span aria-hidden="true">${tecken}</span>${text}</button>`;
  const skriver = m.utkast !== undefined, nasta = S.mejl.findIndex((x) => !x.klar);
  const svarat = skriver || m.klar === "gor" ? `<section class="svaret${skriver ? " skrivs" : ""}"><small>${skriver ? "Till" : "Du svarade"} ${m.fran.split(",")[0]}</small><p id="svarstext">${skriver ? svaret(m).slice(0, m.utkast) : svaret(m)}</p></section>` : m.klar ? `<p class="stampel">${KLART[m.klar].join(" ")}</p>${m.efter ? `<p>${m.efter}</p>` : ""}` : "";
  const verktyg = m.klar ? (nasta >= 0 ? `<button type="button" class="nasta" data-post="${nasta}">Nästa mejl ›</button>` : '<span class="allt">Alla mejl är hanterade</span>')
    : skriver ? knapp("skicka", "➤", "Skicka", m.utkast < svaret(m).length) + knapp("angra", "✕", "Släng utkastet")
    : m.bara ? knapp("bara", "🗑", "Ta bort") : (m.hjalp ? knapp("hjalp", "🤝", trott ? "Orkar inte" : "Hjälp till", trott) : knapp("gor", "↩", trott ? "Orkar inte" : "Svara", trott)) + knapp("delegera", "↪", "Till Jonas") + knapp("skjut", "🕓", "I morgon") + knapp("latsas", "✓", "Klart") + (vannen(m) ? knapp("tjanst", "🤝", "Be " + vannen(m)) : "");
  return `<article class="brevet"><button type="button" class="tillbaka" data-post="-1">‹ Inkorgen</button><h3>${m.amne}</h3><header>${bild(m.fran)}<span><b>${m.fran}</b><small>till ${m.retur ? "mig och 14 till" : "mig"}</small></span><time>${m.tid}</time></header><div class="text"><p>${m.retur ? "" : "Hej,"}</p><p>${m.text}</p><p>${halsning}<br>${m.fran.split(",")[0]}</p>${roll ? `<p class="roll">${roll}</p>` : ""}${m.citat ? `<blockquote><b>${m.citat[0]} skrev:</b><br>${m.citat[1]}</blockquote>` : ""}${svarat}</div><div class="verktyg">${verktyg}</div></article>`;
}
function mejlVal(i, hur) {
  const m = S.mejl[i]; if (!m || m.klar) return;
  if (hur === "gor") return void skrivSvar(m);
  if (hur === "hjalp") return oppnaHjalp(m);
  if (hur === "angra") { delete m.utkast; return ritaFonster(); }
  if (hur === "skicka") { delete m.utkast; hur = "gor"; }
  if (hur === "bara") S.mejl.splice(i, 1); else m.klar = hur;
  nyssKlar = true; dagens[hur] = (dagens[hur] || 0) + 1; if (m !== paborjat) kostaOvertid();
  if (hur === "gor") { andra({ E: -12, F: 3 }); S.tid += 1; }
  if (hur === "tjanst") { const n = vannen(m); S.vanner.splice(S.vanner.lastIndexOf(n), 1); m.efter = TJANST[n][0]; andra(TJANST[n][1]); }
  if (hur === "latsas") { andra({ L: 5, F: 2 }); S.gjort.latsas = (S.gjort.latsas || 0) + 1; }
  if (hur === "skjut") S.tillbaka.push({ ...m, last: false, klar: undefined, amne: "Påminnelse: " + m.amne.replace(/^Påminnelse: /, "") });
  if (hur === "delegera") {
    S.gjort.delegerat = (S.gjort.delegerat || 0) + 1;
    if (!m.retur) S.tillbaka.push({ fran: "Jonas, med 14 på kopia", amne: "Re: " + m.amne, text: "Hej! Jag tog upp det här med alla berörda. Nu har de frågor till dig.", retur: true, last: false, citat: [m.fran, m.text] });
    else andra({ F: -3 });
  }
  hur === "latsas" ? LJUD.bra() : LJUD.pling();
  ritaFonster(); visaIkoner();
}
// ---------- hjälpa kollegor ----------
// Den man har hjälpt är skyldig en tjänst och kan ta ett mejl åt en, en gång per hjälp.
let hjalp = null;
const vannen = (m) => m.hjalp ? null : [...S.vanner].reverse().find((n) => n !== m.fran);
function oppnaHjalp(m) {
  if (hjalp?.m !== m) { const h = HJALP[m.hjalp]; hjalp = { m, h, nr: 0, fel: 0, svar: null, ifyllt: h.steg[0].falt?.map((f) => f[3]) }; nyssKlar = true; if (m !== paborjat) kostaOvertid(); }
  oppna("hjalp");
}
function ritaHjalp() {
  if (!hjalp) return "";
  const { h, nr, svar, m } = hjalp, s = h.steg[nr];
  if (!s) return `<div class="brev robotsvar"><h3>${m.fran}</h3><p>”${hjalp.fel ? h.daligt : h.bra}”</p><p class="utfall">${hjalp.fel ? "Det blev inte helt rätt. Men du försökte." : `<b>${m.fran} är skyldig dig en tjänst.</b><br>Be om hjälp när du har ett jobbigt mejl.`}</p></div><button class="knapp stark bred" data-hjalp="klar">Tillbaka till mejlen</button>`;
  const ut = svar ? `<p class="utfall ${svar.ratt ? "" : "fel"}">${svar.text}</p><button class="knapp stark bred" data-hjalp="vidare">Vidare</button>` : "";
  const lapp = `<p class="hjalpfraga"><b>${s.fraga}</b></p>${s.bild ? `<div class="slide">${s.bild}</div>` : ""}`;
  if (s.falt) return lapp + s.falt.map(([namn, alt, ratt], i) => `<p class="dov">${namn}</p><div class="rad tre">${alt.map((a, j) => `<button data-falt="${i}" data-v="${j}" aria-pressed="${hjalp.ifyllt[i] === j}" ${svar ? "disabled" : ""}>${a}</button>`).join("")}</div>`).join("") + (ut || '<button class="knapp stark bred" data-hjalp="spara">Spara affären</button>');
  if (s.ark) return lapp + `<table class="blad ark"><tr><th></th><th>Kund</th><th>Antal × pris</th><th>Summa</th></tr>${s.val.map((v, i) => `<tr><th>${i + 1}</th><td>${v[0]}</td><td>${v[1]}</td><td><button data-hjalp="${i}" class="${svar?.i === i ? "vald" : ""}" ${svar ? "disabled" : ""}>${v[4]}</button></td></tr>`).join("")}</table>` + ut;
  return lapp + `<div class="alternativ">${s.val.map((v, i) => `<button class="knapp ${svar?.i === i ? "vald" : ""}" data-hjalp="${i}" ${svar ? "disabled" : ""}>${v[0]}${v[1] ? `<small>${v[1]}</small>` : ""}</button>`).join("")}</div>` + ut;
}
function hjalpVal(v) {
  const s = hjalp?.h.steg[hjalp.nr];
  if (v === "klar") {
    const { m, fel } = hjalp; hjalp = null; m.klar = "hjalp"; nyssKlar = true; dagens.hjalp = (dagens.hjalp || 0) + 1; S.gjort.hjalpt = (S.gjort.hjalpt || 0) + 1;
    andra(fel ? { E: -8, F: -2 } : { E: -8, F: 3 }); if (!fel) S.vanner.push(m.fran);
    visaIkoner(); valt = m; return oppna("mejl");
  }
  if (v === "vidare") { hjalp.nr++; hjalp.svar = null; hjalp.ifyllt = hjalp.h.steg[hjalp.nr]?.falt?.map((f) => f[3]); LJUD.pling(); ritaFonster(); if (hjalp.h.steg[hjalp.nr]) $("fonster").querySelector(".inne").scrollTop = 0; return; }
  if (!s || hjalp.svar) return;
  if (v === "spara") {
    const fel = s.falt.filter((f, i) => hjalp.ifyllt[i] !== f[2]);
    hjalp.svar = { ratt: !fel.length, text: fel.length ? `Sparat. ${fel[0][0]} blev inte rätt, men systemet frågade inte.` : "Sparat. Affären finns på riktigt. Systemet frågade om du var säker." };
  } else { const [, , ratt, text] = s.val[v]; hjalp.svar = { i: +v, ratt: !!ratt, text }; }
  if (!hjalp.svar.ratt) hjalp.fel++;
  hjalp.svar.ratt ? LJUD.bra() : LJUD.dalig(); ritaFonster();
}
function ritaTratten() {
  const pagar = crm.every((r) => r[1] === "Dialog pågår");
  return [...S.sma, ...S.affarer].map((a) => `<div class="brev"><h3>${a.namn}</h3><dl class="siffror"><dt>Värde enligt dig</dt><dd>${a.sald ? "Litet" : milj(a.v)}</dd><dt>Värde enligt kunden</dt><dd class="${a.riktig ? "" : "rodtext"}">${a.sald ? a.antal[0].toUpperCase() + a.antal.slice(1) : a.riktig ? milj(a.v) : "Vilken kund?"}</dd><dt>Status</dt><dd>${a.sald ? "Såld" : a.dod ? "Vilar" : "Ser bra ut"}</dd></dl></div>`).join("")
    + `<button class="knapp stark bred" data-crm="alla" ${pagar || crmTryckt ? "disabled" : ""}>Sätt alla till ”Dialog pågår”</button><table class="crm">${crm.map(([n, s], i) => `<tr><td><b>${n}</b><small class="${s === "Dialog pågår" ? "pagar" : ""}">${s}</small></td><td><button class="knapp" data-crm="${i}" ${ringda[i] || S.E < 5 ? "disabled" : ""}>${ringda[i] ? "Ringt" : "Ring"}</button></td></tr>`).join("")}</table>`;
}
// Ett tryck gör alla rader fina. Att ringa på riktigt tar tid och kraft, men någon svarar alltid och en av dem köper.
const crm = CRM.map((r) => [...r]); let crmTryckt = false, crmGanger = 0;
// ---------- Säljroboten: hundratusen mejl, två svar ----------
// Man väljer mottagare och ton. Varje utskick ger två svar, som man tar själv eller låter roboten ta.
const robot = { vem: 0, ton: 0, kvar: 0, skickat: 0, svar: [], nu: null, sant: {}, ko: {} };
const femsiffrigt = (n) => Math.round(n).toLocaleString("sv-SE");
function installeraRobot() {
  if (S.robot) return;
  S.robot = true; visaIkoner(); LJUD.bra(); notis("<b>Nytt verktyg</b>Säljroboten är installerad. Den når alla.", "", 6000, () => oppna("roboten"));
}
function ritaRoboten() {
  if (robot.skickar) return `<div class="utskick"><strong id="antal">${femsiffrigt(robot.skickat)}</strong><span>av 100 000 skickade</span><div class="matt"><i style="width:${robot.skickat / 1000}%"></i></div></div>`;
  const s = robot.nu || robot.svar[0];
  if (s) return `<dl class="siffror"><dt>Skickade</dt><dd>100 000</dd><dt>I skräpposten</dt><dd>${femsiffrigt(100000 - robot.arga - 2)}</dd><dt>Arga svar</dt><dd class="rodtext">${femsiffrigt(robot.arga)}</dd><dt>Andra svar</dt><dd>2</dd></dl><div class="brev robotsvar"><h3>${s.fran}</h3><p>${s.text}</p>${robot.nu ? `<p class="utfall">${s.hur === "robot" ? `<b>Roboten:</b> ”${s.robot[0]}”<br>` : ""}${s[s.hur].at(-2)}</p></div><button class="knapp stark bred" data-robot="vidare">${robot.svar.length ? "Nästa svar" : "Klar"}</button>` : `</div><div class="rad tva"><button data-robot="sjalv" ${S.E < 4 ? "disabled" : ""}>Svara själv<small>${S.E < 4 ? "du orkar inte" : "kostar energi"}</small></button><button data-robot="robot">Låt roboten svara<small>kostar inget. Kanske.</small></button></div>`}`;
  const val = (namn, lista, k) => `<p class="dov">${namn}</p><div class="rad tre">${lista.map((x, i) => `<button data-robot="${k}${i}" aria-pressed="${robot[k] === i}">${x[0]}</button>`).join("")}</div>`, redan = robot.sant[robot.vem + "-" + robot.ton];
  return val("Till vem?", ROBOT_VEM, "vem") + val("I vilken ton?", ROBOT_TON, "ton") + `<div class="brev utkast"><p>${ROBOT_VEM[robot.vem][1]}<br>${ROBOT_TON[robot.ton][1]}</p></div><button class="knapp stark bred" data-robot="skicka" ${redan || !robot.kvar ? "disabled" : ""}>${!robot.kvar ? "Roboten laddar till i morgon" : redan ? "Det har alla redan fått" : "Skicka till 100 000"}</button><p class="dov">Utskick kvar i dag: ${robot.kvar}</p>`;
}
async function robotVal(v) {
  if (/^(vem|ton)\d$/.test(v)) { robot[v.slice(0, 3)] = +v[3]; LJUD.pling(); return ritaFonster(); }
  if (v === "vidare") { robot.nu = null; return ritaFonster(); }
  if (v === "skicka") {
    if (robot.skickar || !robot.kvar) return;
    const dag = S.dag; robot.kvar--; robot.sant[robot.vem + "-" + robot.ton] = 1; robot.skickar = true; robot.skickat = 0; nyssKlar = true; kostaOvertid(); ritaFonster();
    while (robot.skickat < 100000 && S.dag === dag && S.arbetar) {
      await vanta(110); robot.skickat = Math.min(100000, robot.skickat + slump(1500, 5200)); orord = 0;
      const a = $("antal"); if (a) { a.textContent = femsiffrigt(robot.skickat); a.parentNode.querySelector("i").style.width = robot.skickat / 1000 + "%"; }
    }
    robot.skickar = false; if (S.dag !== dag || !S.arbetar) return;
    const ko = robot.ko[robot.vem] ||= blanda(ROBOT_SVAR[robot.vem]); robot.svar = ko.splice(0, 2).map((x) => ({ ...x })); robot.arga = Math.round(ROBOT_TON[robot.ton][2] * slump(.8, 1.2));
    andra({ L: 3, F: 1 }); S.gjort.utskick = (S.gjort.utskick || 0) + 1; if (ROBOT_MEJL[S.gjort.utskick - 1]) S.tillbaka.push(ROBOT_MEJL[S.gjort.utskick - 1]);
    LJUD.pling(); if (oppet === "roboten") ritaFonster(); else notis("<b>Säljroboten</b>Två har svarat", "", 5000, () => oppna("roboten"));
    if (S.gjort.utskick === 1) avbrott(() => sag("ovr/b-robot"));
    return;
  }
  const s = robot.svar[0]; if (!s || robot.nu || (v === "sjalv" && S.E < 4)) return;
  robot.svar.shift(); s.hur = v; robot.nu = s; nyssKlar = true; S.tid += 1; if (v === "sjalv") andra({ E: -4 });
  andra(s[v].at(-1));
  if (s.kop === v) { S.sma.push({ namn: `${s.fran}, en licens`, riktig: true, sald: true, antal: "en licens" }); LJUD.bra(); notis("<b>Banken</b>Provisionen gick till roboten", "", 5000); } else LJUD.pling();
  ritaFonster();
}
const ringda = {}, blanda = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
async function ringKund(i) {
  let k = CRM_SAMTAL[i]; nyssKlar = true; kostaOvertid();
  await avbrott(async () => {
    $("fonster").hidden = true; NAMN.kund = CRM[i][0]; await telefon(true, CRM[i][0]);
    // Kunden svarar, man väljer riktning, och kunden reagerar tills samtalet är slut
    while (k.val) {
      k = await fraga("ring/" + k.svar, blanda(k.val.map(([t, h]) => [h, t])));
      if (k.tur && Math.random() > k.tur) k = k.miss;
    }
    await sag("ring/" + k.svar);
    $("prat").hidden = true; $("samtal").lastChild.textContent = "Samtalet avslutades"; k.kop ? LJUD.bra() : LJUD.dalig(); await vanta(800); lagtPa();
    underTiden = 0; ringda[i] = crm[i][1] = k.efter; S.tid += 3; S.gjort.ringt = (S.gjort.ringt || 0) + 1;
    andra({ E: -5, L: -3 }); if (k.ger) andra(k.ger);
    if (k.kop) {
      const pengar = k.kop[0] * I.provision;
      S.sma.push({ namn: `${CRM[i][0]}, ${k.kop[1]}`, riktig: true, sald: true, antal: k.kop[1] }); S.konto += pengar; if (k.mejl) S.tillbaka.push(AFFAR_MEJL);
      if (!S.gjort.affar) await sag("ring/b-affar"); S.gjort.affar = true;
      await gar(); notis(`<b>Banken</b>Provision: ${kr(pengar)}`, "", 6000, () => oppna("banken"));
    }
    ritaFonster(); if (Object.keys(ringda).length === CRM.length) installeraRobot();
  });
}
async function crmVal(v) {
  if (v !== "alla") {
    if (S.E < 5 || ringda[v]) return;
    return ringKund(+v);
  }
  if (crmTryckt) return; crmTryckt = true;
  await avbrott(async () => {
    for (const r of crm) { r[1] = "Dialog pågår"; ritaFonster(); LJUD.pling(); await vanta(110); }
    andra({ F: Math.max(2, 8 - crmGanger * 3), L: 8 }); S.gjort.crm = ++crmGanger;
    if (CRM_MEJL[crmGanger - 1]) S.tillbaka.push(CRM_MEJL[crmGanger - 1]);
    await vanta(500); if (crmGanger === 1) { await sag("ovr/b-crm"); }
  });
}

// ---------- Rapporten ----------
// Summan ska bli det chefen redan har sagt. Man väljer vems siffra man höjer.
let rapport = null;
function nyRapport() {
  const r = RAPPORTER[S.dag]; if (!r) { rapport = null; return; }
  const rader = [["Sassa", 4], ["Niklas", 3], ["Jonas", 1], [S.namn === "Du" ? "Du" : S.namn, S.affarer[0]?.v || 0, true], ["Övrigt", 0]].map(([n, v, jag]) => ({ n, v, fran: v, jag }));
  rapport = { ...r, rader, mal: rader.reduce((s, x) => s + x.v, 0) + r.saknas };
}
const tal = (n) => String(n).replace(".", ",");
function ritaRapporten() {
  if (!rapport) return "<p>Ingen rapport i dag. Någon arbetar säkert med en ny mall.</p>";
  const summa = rapport.rader.reduce((s, r) => s + r.v, 0), diff = rapport.mal - summa, andrad = rapport.rader.some((r) => r.v !== r.fran);
  return `<p><b>${rapport.namn}</b><br>Chefen har redan sagt ${milj(rapport.mal)} till ledningen.</p><table class="blad"><tr><th></th><th>A</th><th>B</th><th></th></tr>${rapport.rader.map((r, i) => `<tr><th>${i + 1}</th><td>${esc(r.n)}</td><td class="${r.v !== r.fran ? "andrad" : ""}">${tal(r.v)}</td><td><button data-cell="${i}" data-d="-1" aria-label="Sänk ${esc(r.n)}" ${r.v <= r.fran ? "disabled" : ""}>−</button><button data-cell="${i}" data-d="1" aria-label="Höj ${esc(r.n)}" ${diff <= 0 ? "disabled" : ""}>+</button></td></tr>`).join("")}<tr class="summa"><th>6</th><td>SUMMA</td><td class="${diff ? "rodtext" : "stammer"}">${tal(summa)}</td><td>${diff ? "saknas " + tal(diff) : "stämmer!"}</td></tr></table><div class="rad tva"><button data-rapport="sann" ${andrad ? "disabled" : ""}>Skicka som den är<small>summan stämmer inte</small></button><button data-rapport="fixad" ${diff ? "disabled" : ""}>Skicka in<small>summan stämmer</small></button></div>`;
}
async function rapportVal(hur) {
  const r = rapport; if (!r) return; rapport = null; stang(); visaIkoner();
  if (hur === "sann") { andra({ F: -5, L: -4 }); LJUD.dalig(); S.gjort.sannRapport = (S.gjort.sannRapport || 0) + 1; }
  else {
    andra({ F: 7, L: r.saknas * 2 }); LJUD.bra(); S.gjort.fixat = (S.gjort.fixat || 0) + r.saknas;
    for (const x of r.rader) if (x.v > x.fran) {
      if (x.jag) { andra({ L: 3 * (x.v - x.fran) }); if (S.affarer[0]) S.affarer[0].v = x.v; }
      else if (!S.sagt["rapport" + x.n]) { S.sagt["rapport" + x.n] = 1; S.tillbaka.push(RAPPORT_MEJL[x.n]); if (x.n !== "Övrigt" && x.n !== "Jonas") S.fNatt = (S.fNatt || 0) - 4; }
    }
  }
  const nyckel = hur === "sann" ? "ovr/b-rapport-sann" : "ovr/b-rapport";
  if (!S.sagt[nyckel]) { S.sagt[nyckel] = 1; await avbrott(() => sag(nyckel)); }
}
function ritaBanken() {
  const saknas = I.hyra - S.konto - I.lon;
  return `<dl class="siffror"><dt>På kontot</dt><dd>${kr(S.konto)}</dd><dt>Lön, fredag vecka 2</dt><dd>+ ${kr(I.lon)}</dd><dt>Hyra, fredag vecka 2</dt><dd>− ${kr(I.hyra)}</dd><dt class="summa"><b>${saknas > 0 ? "Saknas till hyran" : "Kvar efter hyran"}</b></dt><dd class="summa ${saknas > 0 ? "rodtext" : ""}">${kr(Math.abs(saknas))}</dd></dl>`;
}

// ---------- poker ----------
// En berättelse som går framåt: första gången, och sedan en fortsättning i vecka 2 som beror på hur det gick
const vecka = () => S.dag > 5 ? 2 : 1, pokerGick = () => S.gjort.poker > 0 ? "vann" : S.gjort.poker < 0 ? "forlorat" : "";
function pokerStory() {
  const forr = S.sagt.poker; if (forr >= vecka()) return;
  S.sagt.poker = vecka(); if (!forr) avbrott(() => sag("ovr/b-poker")); else if (pokerGick()) avbrott(() => sag("ovr/b-poker-" + pokerGick()));
}
let giv = null, utfall = null, motst = 0;
function ritaPoker() {
  const saknas = I.hyra - S.konto - I.lon, trott = S.overtid && S.E < I.overtid, kan = S.konto >= Poker.INSATS + Poker.HOGT && !trott;
  const topp = `<dl class="siffror"><dt>På kontot</dt><dd>${kr(S.konto)}</dd><dt>${saknas > 0 ? "Saknas till hyran" : "Hyran är räddad, om du slutar nu"}</dt><dd class="${saknas > 0 ? "rodtext" : ""}">${saknas > 0 ? kr(saknas) : "✓"}</dd></dl>`;
  if (!giv) return topp + `<p></p><div class="filt"><p class="besked">${trott ? "Du orkar inte mer i dag." : kan ? "Bordet är ledigt." : "Kortet nekades."}</p></div><div class="rad"><button data-kort="ny" ${kan ? "" : "disabled"}>Ge kort<small>insats ${kr(Poker.INSATS)}</small></button></div>`;
  const visa = utfall && utfall.slut !== "lade" && utfall.slut !== "bluff", hand = Poker.beskriv, mina = Poker.ihop([...giv.jag, ...giv.bord]), namn = POKER_NAMN[vecka()][motst % 4];
  const text = !utfall ? `Du har ${hand(Poker.varde([...giv.jag, ...giv.bord]))}.` : { lade: `Du lade dig. ${kr(-utfall.netto)} borta.`, bluff: `${namn} lade sig. Du vann ${kr(utfall.netto)}.`, vann: `Du vann ${kr(utfall.netto)}! ${namn} hade ${hand(utfall.den)}.`, forlorade: `Du förlorade ${kr(-utfall.netto)}. ${namn} hade ${hand(utfall.den)}.`, lika: "Lika. Alla får tillbaka sitt." }[utfall.slut];
  return topp + `<p></p><div class="filt"><p>${namn}</p>${giv.den.map((k) => Poker.kortHTML(k, !visa)).join("")}<p>Bordet</p>${giv.bord.map((k) => Poker.kortHTML(k, false, mina(k))).join("")}<p>Du</p>${giv.jag.map((k) => Poker.kortHTML(k, false, mina(k))).join("")}<p class="besked">${text}</p></div><div class="rad">${utfall ? `<button data-kort="ny" ${kan ? "" : "disabled"}>${trott ? "Orkar inte" : kan ? "Ge kort igen" : "Kortet nekades"}</button>` : `<button data-kort="lagg">Lägg dig</button><button data-kort="litet">Satsa<small>${kr(Poker.LAGT)}</small></button><button data-kort="stort">Satsa stort<small>${kr(Poker.HOGT)}</small></button>`}</div>`;
}
function pokerVal(v) {
  if (v === "ny") { kostaOvertid(); giv = Poker.nyGiv(); utfall = null; motst++; LJUD.pling(); }
  else if (giv && !utfall) {
    utfall = Poker.avgor(giv, v); S.konto += utfall.netto; S.gjort.poker = (S.gjort.poker || 0) + utfall.netto;
    utfall.netto > 0 ? LJUD.bra() : LJUD.dalig();
    if (utfall.bluff && !(S.sagt.bluff >= vecka())) { const n = S.sagt.bluff ? "ovr/b-bluff-2" : "ovr/b-bluff"; S.sagt.bluff = vecka(); avbrott(() => sag(n)); }
  }
  ritaFonster();
}
$("fonster").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || upptagen) return;
  if ("stang" in b.dataset) return stang();
  if (b.dataset.post) { valt = S.mejl[b.dataset.post] || null; return ritaFonster(); }
  if (b.dataset.hur) return mejlVal(+b.dataset.m, b.dataset.hur);
  if (b.dataset.crm) return crmVal(b.dataset.crm);
  if (b.dataset.cell) { rapport.rader[b.dataset.cell].v += +b.dataset.d; LJUD.pling(); return ritaFonster(); }
  if (b.dataset.rapport) return rapportVal(b.dataset.rapport);
  if (b.dataset.falt) { hjalp.ifyllt[b.dataset.falt] = +b.dataset.v; LJUD.pling(); return ritaFonster(); }
  if (b.dataset.hjalp) return hjalpVal(b.dataset.hjalp);
  if (b.dataset.robot) return robotVal(b.dataset.robot);
  if (b.dataset.kort) return pokerVal(b.dataset.kort);
  if (b.dataset.sok) { S.sagt.jobbsajt = 1; stang(); avbrott(async () => { await sag("ovr/jobbsajt"); andra({ F: -5 }); await gar(); }); }
});

// ---------- den fria arbetstiden ----------
// Under dagen plingar det, chefen kan titta in och lampan blir gul.
let dagens = {}, lugn = 0;
const slump = (a, b) => a + Math.random() * (b - a), andrum = () => slump(...I.andrum[S.dag > 5 ? 2 : 1]);
const kostaOvertid = () => { if (S.overtid) andra({ E: -I.overtid }); };
let upptagen = false, orord = 0, dagSlut = null, schema = [];
const avbrott = async (f) => { if (upptagen) return; upptagen = true; await f(); upptagen = false; landa(); orord = 0; lugn = Math.max(lugn, andrum()); if (S.F <= 0) dagSlut?.(); };
function notis(html, klass = "", tid = 4200, klick) {
  const b = document.createElement("button"); b.type = "button"; b.className = "notis " + klass; b.innerHTML = html; b.onclick = () => { b.remove(); if (!upptagen) klick?.(); };
  $("notiser").append(b); vanta(tid).then(() => b.remove());
}
function lampan(borta) { $("lampa").classList.toggle("borta", borta); $("lampa").querySelector("span").textContent = borta ? "Borta" : "Tillgänglig"; $("lampa").setAttribute("aria-label", "Status: " + (borta ? "borta" : "tillgänglig")); }
for (const h of ["pointerdown", "pointermove", "keydown"]) addEventListener(h, () => { if (paus) return; orord = 0; if ($("lampa").classList.contains("borta") && !upptagen) lampan(false); });
// ---------- rundturen första morgonen ----------
// Berättaren visar skrivbordet medan det han pratar om lyser. Dagen börjar först när han är klar,
// eller så fort man öppnar något själv.
let rundtur = 0;
const TUR = { start: null, mejl: "[data-p=mejl]", tratten: "[data-p=tratten]", banken: "[data-p=banken]", matare: "#matare", fredag: "#klocka", slut: null };
const slackt = () => document.querySelectorAll(".visas").forEach((e) => e.classList.remove("visas"));
async function visaRunt() {
  const denna = rundtur = Math.random() + 1; await vanta(700);
  for (const k in TUR) {
    if (rundtur !== denna) return;
    const nyckel = "v1/b-tur-" + k, r = await startaRost(nyckel);
    if (rundtur !== denna) { tystRost(); return; }
    slackt(); if (TUR[k]) document.querySelector(TUR[k])?.classList.add("visas");
    $("turtext").textContent = MANUS[nyckel][1]; $("turtext").hidden = !!r && ljudPa;
    await (r ? r.slut.then(() => vanta(250)) : vanta(I.lastid(MANUS[nyckel][1])));
  }
  if (rundtur === denna) slutaRundtur();
}
function slutaRundtur() {
  if (!rundtur) return;
  rundtur = 0; tystRost(); slackt(); $("turtext").hidden = true; orord = 0;
}

function tick(dt) {
  if (!S.arbetar || upptagen || rundtur) return;
  if (S.overtid) {
    // Man går hem av sig själv, men aldrig mitt i något
    if (skrivs()) return;
    hemOm -= dt; if (hemOm <= 0) dagSlut?.();
    return;
  }
  if (S.natt) return natten(dt);
  S.tid += dt; orord += dt;
  visaTid();
  // En sak i taget, och aldrig direkt efter något annat
  lugn -= dt;
  // Håller man på med något kommer högst en ny sak under tiden
  const sak = mittI() ? (oppet === "mejl" ? valt : oppet) : null;
  if (sak !== pagaende || !sak) { pagaende = sak; underTiden = 0; }
  if (lugn <= 0 && schema.length && S.tid >= schema[0].vid && !underTiden) { lugn = andrum(); underTiden++; schema.shift().gor(); }
  if ($("lampa").classList.contains("borta")) hagla(dt);
  else if (orord > (oppet ? I.gulLaser : I.gulEfter)) {
    lampan(true); LJUD.dalig(); gulTid = 0; nastaHagel = 1; if (ogjorda().length || rapport) andra({ F: -2 });
    hrPaVag = !S.sagt.borta || Math.random() < I.hrKollar;
  }
  if (S.tid >= I.dag) arbetsdagenSlut();
}
// Ibland får man inte gå hem. Berättaren säger nej, det kommer en jobbig uppgift och klockan går till 24.
const vagras = () => avbrott(async () => {
  slutaRundtur(); lampan(false); await berattaren("ovr/b-nej", true);
  S.natt = { fran: 9 * 60 + Math.min(1, S.tid / I.dag) * 480, t: 0, ko: [...NATT[(S.sagt.natt = (S.sagt.natt ?? Math.random() * NATT.length | 0) + 1) % NATT.length]], vantar: .6 };
  $("hem-knapp").disabled = true; $("hem-knapp").textContent = "Du jobbar till 24.00"; visaTid();
});
function natten(dt) {
  const n = S.natt, gjort = !n.nu || n.nu.klar || !S.mejl.includes(n.nu);
  schema = schema.filter((x) => !x.besok); lugn -= dt;
  // Nästa del av uppgiften kommer när man trodde att man var klar
  if (gjort && n.ko.length) { if ((n.vantar -= dt) <= 0) { n.vantar = 1.6; n.nu = { ...n.ko.shift() }; nyttMejl(n.nu); lugn = 9; } }
  else if (lugn <= 0 && schema.length) { lugn = 9; schema.shift().gor(); }
  const nu = !gjort || rapport || mittI() || ogjorda().some((m) => !m.bara), kvar = nu || n.ko.length || schema.length;
  if (!nu) lugn = Math.min(lugn, 1.5);   // Ingen ska behöva vänta på mer arbete
  n.t += dt * (kvar ? 1 : 9); visaTid();
  if (n.t >= I.natten && !skrivs()) dagSlut?.();
}
let hemOm = 0, nyssKlar = false, paborjat = null;   // Mejlet man hade framme klockan 17 är gratis att göra klart
const skrivs = () => oppet === "mejl" && valt && valt.utkast < svaret(valt).length;
const mittI = () => oppet === "mejl" ? !!valt && !valt.klar : oppet === "rapporten" ? !!rapport : oppet === "poker" ? !!giv && !utfall : !!oppet;
document.addEventListener("click", () => { if (S.overtid) hemOm = mittI() && !nyssKlar ? I.hemSenast : I.hemEfter; nyssKlar = false; });
// Står man still tar kontoret över: först det som ändå skulle komma, sedan nya saker
let pagaende = null, underTiden = 0, gulTid = 0, nastaHagel = 0, hrPaVag = false, haglat = 0, hagelKo = [];
function hagla(dt) {
  gulTid += dt; nastaHagel -= dt;
  if (hrPaVag && gulTid > 4) { hrPaVag = false; return void tittarIn("pernilla", false, true); }
  if (nastaHagel > 0) return;
  nastaHagel = slump(...I.hagel);
  const i = schema.findIndex((s) => !s.besok);
  if (i >= 0) schema.splice(i, 1)[0].gor();
  else if (haglat < I.hagelMest) {
    haglat++; if (!hagelKo.length) hagelKo = [...HAGEL].sort(() => Math.random() - .5);
    nyttMejl({ ...hagelKo.pop(), hagel: true });
  }
}
function nyttMejl(m) {
  m.tid = klockslag(S.tid); S.mejl.push(m); LJUD.pling(); visaIkoner();
  if (oppet === "mejl") ritaFonster(); else notis(`<b>${m.fran}</b>${m.amne}`, "", 4200, () => { valt = m; oppna("mejl"); });
}
function visaTid() {
  const kvar = Math.max(0, 1 - (S.natt ? S.natt.t / I.natten : S.tid / I.dag));
  $("klocka").textContent = `${DAGAR[(S.dag - 1) % 5].slice(0, 3)} ${klockslag(S.tid)}`;
  $("dagen").firstElementChild.style.width = (1 - kvar) * 100 + "%"; $("dagen").classList.toggle("snart", kvar < .2);
}
// Klockan 17 stannar tiden. Man får läsa klart, men allt man gör då kostar extra energi.
function arbetsdagenSlut() {
  S.overtid = true; paborjat = oppet === "mejl" ? valt : null; hemOm = mittI() ? I.hemSenast : I.hemEfter; schema = []; lampan(false); LJUD.start();
  $("hem-knapp").classList.add("nu"); $("hem-knapp").textContent = "Gå hem";
  notis("<b>Arbetsdagen är slut</b>Gör klart det du håller på med. Börjar du på något nytt kostar det energi.", "varning", 6000);
}
// Chefen har tunga steg och kommer från vänster. Pernilla har klackar och kommer från höger.
const BESOK = {
  chef: { varning: "👞 Steg i korridoren …", ljud: LJUD.steg, repliker: [["ovr/ertappad", "ovr/ertappad-svar"], ["ovr/ertappad-2", "ovr/ertappad-2-svar"]], kostar: { F: -8, L: 3 } },
  pernilla: { varning: "👠 Klackar i korridoren …", ljud: LJUD.klackar, repliker: [["ovr/hr-ertappad"], ["ovr/hr-ertappad-2"]], kostar: { F: -4, E: -6 } },
};
async function tittarIn(vem, forbi = S.sagt.steg && Math.random() < I.forbi, kollar = false) {
  S.sagt.steg = 1;
  const b = BESOK[vem];
  notis(b.varning, "varning", I.steg); b.ljud(); await vanta(I.steg);
  if (!S.arbetar || upptagen) return;
  if (forbi) return notis("Stegen gick förbi.");
  await avbrott(async () => {
    const tagen = oppet && !PROGRAM[oppet].jobb;
    await kliverIn(vem);
    // Första gången, andra gången, och sedan räcker en blick
    const ganger = (k) => (S.sagt[k] = (S.sagt[k] || 0) + 1) - 1, eller = async (l) => { if (l) for (const r of l) await sag(r); else await vanta(1600); };
    if (kollar && !tagen) { await eller([["ovr/borta"], ["ovr/lever"]][ganger("borta")]); lampan(false); }
    else if (tagen) { await eller(b.repliker[ganger("tagen" + vem)]); andra(b.kostar); stang(); LJUD.dalig(); }
    else if (vem === "pernilla" && !S.sagt.hr) { S.sagt.hr = 1; await sag("ovr/hr-kollar"); }
    else await vanta(900);
    await gar();
  });
}
async function jobba({ chef = false, hr = false } = {}) {
  const [grund, perSak] = I.dagslangd[S.dag > 5 ? 2 : 1];
  I.dag = Math.min(I.langst, grund + perSak * (S.tillbaka.length + (MEJL[S.dag] || []).length + !!RAPPORTER[S.dag] + (S.dag === 2) + chef + hr));
  await gar(); S.arbetar = true; S.tid = 0; orord = 0; S.overtid = false; lugn = 0; haglat = 0; underTiden = 0; dagens = { F: S.F, L: S.L, E: S.E }; S.natt = null;
  $("dagen").hidden = false; $("hem-knapp").classList.remove("nu"); $("hem-knapp").textContent = "Gå hem tidigt"; $("hem-knapp").disabled = false; visaTid();
  const nya = [...S.tillbaka.splice(0), ...(MEJL[S.dag] || [])];
  if (S.dag === 7) nya.push(POKER_MEJL[pokerGick() || "inget"]);
  if (S.dag === 6 && S.gjort.v1 === "hogst") nya.push(EXTRA_KONTROLL);
  crmTryckt = false; nyRapport(); hjalp = null; robot.kvar = I.utskick; robot.svar = []; robot.nu = null; if (S.dag > 1) S.robot = true;
  // Dialogerna svalnar av sig själva, så knappen går att trycka på igen
  if (S.dag % 2) crm.forEach((r, i) => { if (r[1] === "Dialog pågår") r[1] = ringda[i] || CRM[i][1]; });
  if (S.fNatt) { andra({ F: S.fNatt }); S.fNatt = 0; }
  schema = nya.map((m, i) => ({ vid: i ? slump(.05, .7) * I.dag : slump(2, 5), gor: () => nyttMejl(m) }));
  if (rapport) schema.push({ vid: I.dag * slump(.1, .4), rapport: true, gor: () => { LJUD.pling(); notis("<b>Rapporten</b>Summan stämmer inte", "", 5000, () => oppna("rapporten")); } });
  if (S.dag === 2) schema.push({ vid: I.dag * slump(.1, .5), rapport: true, gor: () => { LJUD.pling(); notis("<b>Tratten</b>8 kunder utan aktivitet", "", 5000, () => oppna("tratten")); } });
  if (!S.robot) schema.push({ vid: I.dag * slump(.3, .45), besok: true, gor: installeraRobot });
  if (chef) schema.push({ vid: I.dag * slump(.2, .8), besok: true, gor: () => tittarIn("chef") });
  if (hr) schema.push({ vid: I.dag * slump(.2, .8), besok: true, gor: () => tittarIn("pernilla") });
  // Dagar utan besök kan det ändå gå någon i korridoren
  if (S.dag > 2 && !chef && !hr && Math.random() < .5) schema.push({ vid: I.dag * slump(.2, .8), besok: true, gor: () => tittarIn(Math.random() < .5 ? "chef" : "pernilla", true) });
  schema.sort((a, b) => a.vid - b.vid);
  visaIkoner(); $("hem-knapp").hidden = false; landa(); if (S.dag === 1) visaRunt();
  await new Promise((klar) => dagSlut = klar); dagSlut = null;
  slutaRundtur(); S.arbetar = false; S.overtid = false; await tona(true); $("dagen").hidden = true; stang(); lampan(false); $("notiser").innerHTML = ""; $("hem-knapp").hidden = true;
  // Det som inte ens öppnades märks, och det man gick ifrån kommer tillbaka
  if (S.natt && !hopp) { andra(I.nattPris); dagens.natt = true; } S.natt = null;
  if (hopp) { S.mejl.length = schema.length = 0; rapport = null; }   // Hoppade dagar kostar inget
  const kvar = S.mejl.splice(0).filter((m) => !m.bara && !m.klar), missade = schema.filter((s) => !s.besok && !s.rapport).length; schema = [];
  // Det som haglade in kostar mindre att strunta i
  if (kvar.length + missade) andra({ F: -3 * (kvar.filter((m) => !m.hagel).length + missade) - kvar.filter((m) => m.hagel).length });
  if (rapport) { rapport = null; andra({ F: -4 }); }
  visaIkoner();
  if (S.F > 0) await kvall(kvar.length + missade); else await tona(false);
}
// Kvällen: vad som hände i dag. Man går själv vidare till nästa dag.
// Mjuk övergång: skärmen mörknar, något byts ut i mörkret, och så ljusnar det igen
async function tona(morkt) {
  let el = $("slojan");
  if (!el) { el = document.createElement("div"); el.id = "slojan"; $("skarm").after(el); el.offsetWidth; }
  el.classList.toggle("mork", morkt); await vanta(morkt ? I.toning : I.toning * .6);
}
function kvall(obesvarade) {
  const d = dagens, dag = DAGAR[(S.dag - 1) % 5], rad = (n, v, dalig) => `<dt>${n}</dt><dd class="${dalig ? "rodtext" : ""}">${v}</dd>`, diff = (k) => { const x = S[k] - d[k]; return x > 0 ? "+" + x : x < 0 ? "−" + -x : "±0"; };
  const antal = [["Besvarade mejl", d.gor], ["Hjälpte kollegor", d.hjalp], ["Tjänster du fick tillbaka", d.tjanst], ["Skickade till Jonas", d.delegera], ["Uppskjutna", d.skjut], ["Markerade som klara", d.latsas]].filter(([, n]) => n);
  const sort = d.natt ? "natt" : obesvarade ? "obesvarat" : d.hjalp ? "hjalp" : d.delegera ? "jonas" : d.latsas ? "latsas" : d.skjut ? "skjut" : "tomt";
  const nr = S.sagt["kvall-" + sort] || 0, ord = KVALL[sort][nr % KVALL[sort].length]; S.sagt["kvall-" + sort] = nr + 1;
  $("skarm").className = "kvall"; $("skarm").innerHTML = `<div class="slut"><h2>${dag[0].toUpperCase() + dag.slice(1)}en är slut</h2><p>${ord}</p><dl class="siffror">${antal.map(([n, v]) => rad(n, v)).join("")}${obesvarade ? rad("Utan svar", obesvarade, true) : ""}${rad("Förtroende", diff("F"), S.F < d.F)}${rad("Luft", diff("L"))}${rad("Energi", diff("E"), S.E < d.E)}</dl><div class="knapprad"><button type="button">Till ${DAGAR[S.dag % 5]}</button></div></div>`;
  if (hopp) { $("skarm").hidden = true; return Promise.resolve(); }   // Nästa morgon tar vid
  $("skarm").hidden = false; tona(false);
  return new Promise((klar) => { const k = $("skarm").querySelector("button"); k.focus({ preventScroll: true }); k.onclick = async () => { k.disabled = true; await tona(true); $("skarm").hidden = true; klar(); }; });
}
$("hem-knapp").addEventListener("click", () => { if (upptagen || S.natt) return; if (!S.overtid && S.dag > 1 && Math.random() < I.nej) vagras(); else dagSlut?.(); });

// ---------- fredagsmötet: videosamtal med hela teamet ----------
// Den som pratar syns stort, alla syns i raden. Dima N. har aldrig kameran på.
const DELTAR = ["chef", "stjarnan", "bastisen", "dimman", "vidar", "jonas", "du"];
const ruta = (v) => UTSEENDE[v] ? ritaFigur(v) : `<i class="kamera-av">${esc(v === "du" ? S.namn[0].toUpperCase() : "D")}</i>`;
const deltagare = (v) => v === "du" ? S.namn : NAMN[v];
async function startaMote() {
  await gar(); $("mote").style.setProperty("--mote-topp", $("list").offsetHeight + "px"); $("mote").innerHTML = '<div class="ansluter">Ansluter till Fredagsforecast …</div>'; $("mote").hidden = false; LJUD.ring(); await vanta(1100);
  $("mote").innerHTML = `<div class="raden">${DELTAR.map((v) => `<figure data-vem="${v}">${ruta(v)}<figcaption>${esc(deltagare(v))}</figcaption></figure>`).join("")}</div><figure class="scen"></figure><span class="inspelning">Spelas in</span>`;
  S.mote = true; $("mote").dataset.scen = ""; talare("chef"); $("mote").classList.remove("pratar"); LJUD.bra();
}
function talare(vem) {
  const m = $("mote");
  m.querySelectorAll(".raden figure").forEach((f) => f.classList.toggle("talar", f.dataset.vem === vem));
  // När man själv pratar ser man den man pratar med
  if (vem !== "du" && m.dataset.scen !== vem) { m.dataset.scen = vem; m.querySelector(".scen").innerHTML = ruta(vem) + `<figcaption>${esc(deltagare(vem))}</figcaption>`; }
  m.classList.toggle("pratar", vem !== "du");
}
// Nästa avslutning i tur och ordning, även från en omgång till nästa
function avslutning() {
  const alla = Object.keys(MANUS).filter((k) => k.startsWith("fre/slut-")), n = las("konto-avslutning", 0) % alla.length || 0;
  spara("konto-avslutning", n + 1); return alla[n];
}
async function lamnaMote() { $("prat").hidden = true; S.mote = false; $("mote").hidden = true; LJUD.dalig(); await vanta(300); }

// ---------- hur mycket lovar man? ----------
function reglage(minst = 0) {
  landa();
  const kol = I.kollegor[S.dag], max = I.mest[S.dag], siffror = kol.map((k) => k[1]), lag = Math.min(...siffror), hog = Math.max(...siffror);
  const zon = (v) => v === 0 ? "noll" : v < lag ? "lagst" : v > hog ? "hogst" : "mitt";
  const ORD = { noll: "Sanningen", lagst: "Lägst i teamet", mitt: "Mitt i teamet", hogst: "Högst i teamet" }, pl = (v) => `calc(${v / max} * (100% - 20px) + 10px)`;
  return new Promise((klar) => {
    let v = Math.max(minst, 1);
    $("val").innerHTML = `<div class="reglage"><output></output><div class="var"></div><div class="skala">${kol.map(([n, k], i) => `<span style="left:${pl(k)};--h:${6 + i * 18}px">${n} ${k}</span>`).join("")}</div><input type="range" min="0" max="${max}" step="0.5" value="${v}" aria-label="Hur mycket lovar du?"><button type="button">Lova det här</button></div>`;
    const r = $("val").querySelector("input"), rita = () => { v = Math.max(minst, +r.value); r.value = v; $("val").querySelector("output").textContent = milj(v); $("val").querySelector(".var").textContent = v === minst && minst ? "Den måste vara större än den förra" : ORD[zon(v)]; };
    r.oninput = rita; rita();
    $("val").querySelector("button").onclick = () => { if (paus) return; $("val").innerHTML = ""; klar({ v, zon: zon(v) }); };
  });
}
const FOLJD = { noll: { F: -12, L: 6 }, lagst: { F: -9, L: 7 }, mitt: { L: 14 }, hogst: { F: 14, L: 26 } };
async function lova(namn, minst = 0) {
  // Chefens senaste replik står kvar medan man drar i reglaget
  landa(); if ($("prat").hidden) await sag(hoppad, false);
  const l = await reglage(minst); if (l.zon === "noll") l.v = 4;
  await sag(l.zon === "noll" ? "fre/inget" : "fre/bra");
  await sag(l.zon === "noll" && S.gjort.v1 === "noll" && S.dag === 10 ? "fre/noll-igen" : "fre/" + l.zon);
  andra(FOLJD[l.zon]);
  if (!(l.zon === "noll" && S.dag === 10)) S.affarer.push({ namn, v: l.v });
  return l;
}

// ---------- dagarna ----------
const DAG = {
  async 1() {
    LJUD.start(); await vanta(900);
    for (const r of ["dorr", "pernilla", "familj", "foretradare"]) await sag("v1/" + r);
    const v = await fraga("v1/mar", [["bra", "Bara bra!"], ["nervos", "Lite nervös"]]);
    await sag("v1/mar-" + v); await sag(`v1/mar-${v}-svar`); await sag("v1/b-bra");
    await jobba();
  },
  async 2() {
    await telefon(); await sag("v1/nej");
    const v = await fraga("v1/blad", [["blad", "Det gör jag"], ["behov", "Vad behöver ni?"]]);
    if (v === "behov") { S.gjort.behov = true; await sag("v1/behov"); await sag("v1/behov-svar"); andra({ E: -5 }); } else await sag("v1/blad-ja");
    lagtPa(); await sag("v1/b-blad"); await sag("v1/niklas-hej"); await sag("v1/niklas-prio"); await jobba({ hr: true });
  },
  async 3() {
    await sag("v1/jonas-hej"); await sag("v1/jonas-kund");
    const v = await fraga("v1/rapport", [["jag", "Jag gör den"], ["jonas", "Skicka till Jonas"]]);
    await sag("v1/rapport-" + v);
    if (v === "jonas") { await sag("v1/jonas-ja"); S.gjort.rapport = "jonas"; await sag("v1/b-jonas"); } else { await sag("v1/rapport-enkelt"); andra({ E: -15, F: 2 }); await sag("v1/b-rapport"); }
    await jobba({ chef: true });
  },
  async 4() { await sag("v1/vidar-hej"); await sag("v1/vidar-1"); await sag("v1/vidar-2"); await sag("v1/vidar-3"); await sag("v1/sassa-hej"); await sag("v1/sassa"); await jobba({ chef: true, hr: true }); },
  async 5() {
    await startaMote();
    for (const r of ["tack", "mal", "sparat", "utskrift", "runt", "stjarnan", "stjarnan-svar", "bastisen", "bastisen-svar", "dimman", "dimman-svar"]) await sag("fre/1-" + r);
    await sag("fre/hur"); const l = await lova("Nordvik Industri"); S.gjort.v1 = l.zon;
    await sag(l.zon === "hogst" ? "fre/b-hogst" : l.zon === "noll" ? "fre/b-noll" : "fre/b-liten");
    await sag(avslutning()); await lamnaMote();
    await berattaren("v1/b-slut", true);
  },
  async 6() {
    if (S.gjort.v1 === "lagst") await sag("v2/lag");
    else { await sag("v2/tarta"); S.konto -= I.tarta; await gar(); await sag("v2/stjarnan"); await sag("v2/b-fraga"); }
    if (S.gjort.v1 === "mitt" || S.gjort.v1 === "hogst") { await sag("v2/jonas-rattat"); andra({ F: -4, L: -6 }); }
    await jobba({ chef: S.gjort.v1 !== "lagst", hr: S.gjort.v1 === "lagst" });
  },
  async 7() {
    if (S.gjort.v1 === "lagst") { await sag("v2/fel-rum"); await sag("v2/b-lugnt"); return jobba({ hr: true }); }
    const v = await fraga(S.gjort.v1 === "noll" ? "v2/egen-siffra" : "v2/anteckningar", [["jag", "Hitta på dem"], ["jonas", "Be Jonas"], ["hemliga", "De är hemliga"]].map(([k, t]) => [k, S.gjort.v1 === "noll" ? { jag: "Du får anteckningar", jonas: "Be Jonas förklara", hemliga: "Det är hemligt" }[k] : t]));
    S.gjort.anteckningar = v; await sag("v2/ant-" + v);
    if (v === "jag") { andra({ E: -15, L: 8 }); await sag("v2/b-ant"); }
    if (v === "jonas") await sag("v2/ant-jonas-ja");
    if (v === "hemliga") { await sag("v2/ant-hemliga-svar"); andra({ F: 6, L: 15 }); }
    await sag("v2/vidar");
    await jobba({ chef: true });
  },
  async 8() {
    await sag("v2/jonas-dorr");
    await sag("v2/mar"); const v = await fraga("v2/gar", [["lysande", "Lysande!"], ["under", "Jag går under"], ["pagang", "Mycket på gång"]]);
    await sag("v2/" + v); await sag(`v2/${v}-chef`);
    if (v !== "lysande") await sag(`v2/${v}-pernilla`);
    andra({ lysande: { F: 4, E: -15 }, under: { F: -12 }, pagang: { F: 7 } }[v]);
    if (v === "pagang") await sag("v2/b-pagang");
    await jobba({ chef: v === "lysande", hr: true });
  },
  async 9() {
    if (S.gjort.anteckningar === "jonas") { await sag("v2/jonas-ringt"); await sag("v2/b-jonas-ringt"); if (S.gjort.behov) { await telefon(false); await sag("v2/riktig-jonas"); lagtPa(); } }
    else { await telefon(false); await sag(S.gjort.v1 === "lagst" ? "v2/annan" : "v2/kort"); if (S.gjort.behov) await sag("v2/riktig"); lagtPa(); await sag("v2/b-sprack"); }
    S.affarer.forEach((a) => a.dod = true); await jobba({ chef: true });
  },
  async 10() {
    const alt = [["bra", "Det ser bra ut"], ["storre", "Vi har en större"]];
    if (S.gjort.anteckningar === "jonas") alt.splice(1, 0, ["jonas", "Det var Jonas"]);
    if (S.gjort.behov) alt.push(["sann", "Tre licenser"]);
    await startaMote();
    for (const r of ["tack", "mal", "stjarnan", "stjarnan-svar", "mute"]) await sag("fre/2-" + r);
    talare("dimman"); $("mote").classList.remove("pratar"); $("prat").hidden = true; await vanta(1800);   // Ingen hör något
    await sag("fre/2-mute-svar");
    await sag("fre/2-niklas"); await sag("fre/2-niklas-chef");
    const vem = await fraga("fre/2-niklas-vem", [["vaxeln", "Växeln"], ["slutat", "Han har slutat"], ["flera", "Flera personer"]]);
    await sag("fre/2-" + vem); andra({ vaxeln: { F: -3, L: -6 }, slutat: { L: 5 }, flera: { F: 2, L: 7 } }[vem]);
    await sag("fre/2-niklas-tack"); await sag("fre/2-b-niklas");
    const v = await fraga("fre/hur", alt), forra = S.affarer[0]; S.gjort.v2 = v;
    if (v === "bra") { await sag("fre/bra"); await sag("v2/folja"); forra.dod = false; andra({ F: 5, L: 14 }); }
    if (v === "jonas") { await sag("v2/var-jonas"); await sag("v2/jonas-med"); await sag("v2/var-jonas-chef"); andra({ L: -10 }); S.gjort.skyllde = true; await lova("Halleby Logistik"); }
    if (v === "storre") { await sag("v2/storre"); await sag("v2/storre-chef"); await lova("Halleby Logistik", forra.v + .5); }
    if (v === "sann") { await sag("v2/sann"); await sag("v2/sann-chef"); andra({ F: -8, L: -20 }); S.affarer.push({ namn: "Nordvik, tre licenser", v: .1, riktig: true }); await lamnaMote(); await sag("v2/b-sann"); }
    else { await sag(avslutning()); await lamnaMote(); if (S.F > 0) await sag("v2/exempel"); await sag("v2/b-holl"); }
  },
};
async function visaDag() {
  const v = S.dag > 5 ? 2 : 1; $("klocka").textContent = DAGAR[(S.dag - 1) % 5].slice(0, 3) + " 09.00";
  $("skarm").className = ""; $("skarm").innerHTML = `<div class="mitten"><p style="margin:0">Vecka ${v}</p><h1>${DAGAR[(S.dag - 1) % 5].replace(/^./, (c) => c.toUpperCase())}</h1></div>`; $("skarm").hidden = false;
  if ($("slojan")?.classList.contains("mork")) await tona(false);
  await vanta(1000); $("skarm").classList.add("bort"); await vanta(650); $("skarm").hidden = true; $("skarm").classList.remove("bort");
}
async function hyran() {
  landa();
  await gar(); await sag("hyra/provision"); await sag("hyra/b-kund");
  const klar = S.konto + I.lon >= I.hyra; S.konto += I.lon - (klar ? I.hyra : 0); S.gjort.hyra = klar;
  await berattaren(klar ? "hyra/b-klar" : "hyra/b-nekad", true);
}

// ---------- inloggning och slut ----------
// Sidan har laddats om, och webbläsaren släpper inte fram något ljud förrän man har tryckt en gång
const loggaInIgen = (dag) => new Promise((klar) => {
  $("skarm").innerHTML = `<div class="mitten"><h1>${DAGAR[(dag - 1) % 5].replace(/^./, (b) => b.toUpperCase())}</h1><p>Vecka ${dag > 5 ? 2 : 1}</p><button class="knapp stark" id="loggaIn">Logga in</button></div>`;
  $("skarm").hidden = false; $("loggaIn").focus();
  $("loggaIn").onclick = () => { $("skarm").hidden = true; klar(); };
});
function loggaIn() {
  const alla = las("konto-spelare", []);
  return new Promise((klar) => {
    $("skarm").innerHTML = `<div class="mitten"><h1>Corporate Accounts</h1><p>Vem loggar in?</p><div class="konton"><button class="konto" disabled><span>🔒</span>Företrädaren<small>Spärrad</small></button>${alla.map((n, i) => `<button class="konto" data-i="${i}"><span>${esc([...n][0].toUpperCase())}</span>${esc(n)}</button>`).join("")}<button class="konto" data-i="-1"><span>👤</span>Gäst</button></div><form><input type="text" maxlength="12" placeholder="Skriv ditt namn" aria-label="Ditt namn" autocomplete="off"><button>Logga in</button></form></div>`;
    $("skarm").hidden = false;
    const in_ = (n) => { S.namn = n; $("skarm").hidden = true; $("skarm").onclick = null; klar(); };
    $("skarm").onclick = (e) => { const b = e.target.closest(".konto"); if (b) in_(+b.dataset.i < 0 ? "Du" : alla[+b.dataset.i]); };
    $("skarm").querySelector("form").onsubmit = (e) => { e.preventDefault(); const n = $("skarm").querySelector("input").value.trim(); if (!n) return; document.activeElement?.blur(); spara("konto-spelare", [n, ...alla.filter((x) => x !== n)].slice(0, 4)); in_(n); };
  });
}
const borjaOm = () => { try { sessionStorage.setItem("konto-om", S.namn); } catch { /* går till inloggningen */ } location.reload(); };
const luftIAllt = () => S.affarer.filter((a) => !a.riktig).reduce((s, a) => s + a.v, 0);
// Avskedsbrevet: man trycker på orden för att byta dem, och kan lägga till ett P.S.
function avskedsbrev() {
  landa();
  const val = [0, 0, 0, 0], luft = luftIAllt(), tid = S.dag > 5 ? "två veckor" : S.dag === 1 ? "en dag" : ["två", "tre", "fyra", "fem"][S.dag - 2] + " dagar";
  const fyll = (s) => s.replace("{tid}", tid).replace("{pipeline}", luft ? milj(luft) : "noll kronor");
  $("skarm").className = "kvall"; $("skarm").innerHTML = `<div class="slut brevskriv"><h2>Till: Alla på kontoret</h2><p class="dov">Tryck på orden för att byta dem.</p>${BREV.map((r, i) => typeof r === "string" ? `<p>${r}</p>` : `<p>${fyll(r[0])}<button type="button" class="ord" data-ord="${i}">${r[1][0]}${r[2] === "." ? "." : ""}</button>${r[2] === "." ? "" : r[2]}</p>`).join("")}<p>Vi hörs!<br>${esc(S.namn === "Du" ? "Er före detta kollega" : S.namn)}</p><label>P.S. <input type="text" maxlength="120" placeholder="Något eget, om du vill" autocomplete="off"></label><div class="knapprad"><button type="button" id="skicka">Skicka till alla</button></div></div>`;
  $("skarm").hidden = false;
  return new Promise((klar) => {
    $("skarm").onclick = (e) => {
      const o = e.target.closest("[data-ord]");
      if (o) { const i = +o.dataset.ord; val[i] = (val[i] + 1) % BREV[i][1].length; o.textContent = BREV[i][1][val[i]] + (BREV[i][2] === "." ? "." : ""); LJUD.pling(); }
      if (e.target.id !== "skicka") return;
      const ps = $("skarm").querySelector("input").value.trim(); document.activeElement?.blur();
      $("skarm").onclick = null; $("skarm").hidden = true;
      klar([...BREV.map((r, i) => typeof r === "string" ? r : fyll(r[0]) + r[1][val[i]] + r[2]), "Vi hörs!\n" + (S.namn === "Du" ? "Er före detta kollega" : S.namn), ...(ps ? ["P.S. " + ps] : [])].join("\n\n"));
    };
  });
}
function slut(sparkad, brev) {
  landa();
  const luft = luftIAllt(), g = S.gjort;
  spara("konto-senast", { ...g, namn: S.namn });
  const inlagg = brev || `Efter två veckor och ${luft ? milj(luft).replace("miljon", luft === 1 ? "påhittad miljon" : "påhittade miljon") : "noll påhittade kronor"} är jag stolt över att fortfarande vara kvar på Corporate Accounts. ${g.skyllde ? "Ett särskilt tack till Jonas, som tog ansvar." : g.behov && g.v2 === "sann" ? "Tre licenser såldes på riktigt. Ingen märkte det." : g.delegerat > 2 ? "Jag har lärt mig så mycket om att släppa taget." : "Det ser bra ut."}`;
  $("skarm").className = sparkad ? "kvall" : ""; $("skarm").innerHTML = `<div class="slut"><h2>${sparkad ? "Ditt konto är spärrat" : "Du klarade två veckor"}</h2><blockquote class="${brev ? "langt" : ""}">${esc(inlagg)}</blockquote><dl class="siffror"><dt>Förtroende</dt><dd>${S.F}</dd><dt>Luft</dt><dd>${S.L}</dd><dt>Kollegor du hjälpte</dt><dd>${g.hjalpt || 0}</dd><dt>Skickat till Jonas</dt><dd>${g.delegerat || 0}</dd><dt>Miljoner fixade i Rapporten</dt><dd>${g.fixat || 0}</dd><dt>Dialoger som ”pågår”</dt><dd>${(g.crm || 0) * CRM.length}</dd><dt>Affärer som fanns på riktigt</dt><dd>${[...S.sma, ...S.affarer].filter((a) => a.riktig).length}</dd><dt>Pokern</dt><dd>${(g.poker || 0) > 0 ? "+ " : g.poker < 0 ? "− " : ""}${kr(Math.abs(g.poker || 0))}</dd>${sparkad ? "" : `<dt>Hyran</dt><dd class="${g.hyra ? "" : "rodtext"}">${g.hyra ? "Betald" : "Obetald"}</dd>`}</dl><div class="knapprad"><button type="button" id="igen">Börja om</button><button type="button" id="kopiera">${brev ? "Kopiera brevet" : "Kopiera inlägget"}</button></div></div>`;
  $("skarm").hidden = false; $("skarm").scrollTop = 0; $("igen").onclick = borjaOm;
  $("kopiera").onclick = async (e) => { try { await navigator.clipboard.writeText(inlagg); e.target.textContent = "Kopierat"; } catch { e.target.textContent = "Markera texten i stället"; } };
}
async function rattssalen() {
  const g = las("konto-senast", { v1: "hogst", anteckningar: "jonas", v2: "storre", namn: "Du" }); S.namn = g.namn || "Du";
  await berattaren("ratt/forst", true);
  S.ratten = true; $("skarm").className = "ratten"; $("skarm").innerHTML = `<div class="person">${ritaFigur("aklagare")}</div><div class="bank"></div>`; $("skarm").hidden = false; $("dator").classList.add("i-ratten"); LJUD.dorr();
  await sag("ratt/start"); await sag(g.v1 === "hogst" ? "ratt/hogst" : g.v1 === "noll" ? "ratt/noll" : "ratt/liten");
  if (g.anteckningar === "jonas" || g.rapport === "jonas" && g.skyllde) await sag("ratt/jonas");
  if (g.v2 === "storre") await sag("ratt/storre");
  await fraga("ratt/fraga", [[1, "Det ser bra ut"]]); await sag("fre/bra");
  $("prat").hidden = true; $("skarm").className = "ratten"; $("skarm").innerHTML = ""; $("skarm").style.background = "#000"; await vanta(1500); history.replaceState(null, "", location.pathname); location.reload();
}

// ---------- paus ----------
let lampaFore = false;   // Rasten syns på lampan
function pausa() { if (paus || !$("skarm").hidden) return; paus = true; ac?.suspend(); lampaFore = $("lampa").classList.contains("borta"); lampan(true); $("pausmeny").hidden = false; $("pausmeny").style.zIndex = 20; }
function fortsatt() { paus = false; lampan(lampaFore); ac?.resume(); $("pausmeny").hidden = true; orord = 0; }
const ljudText = () => $("ljudKnapp").setAttribute("aria-checked", ljudPa); ljudText();
let hall = 0; $("klocka").addEventListener("pointerdown", () => { hall = setTimeout(spola, 900); }); for (const h of ["pointerup", "pointerleave", "pointercancel"]) $("klocka").addEventListener(h, () => clearTimeout(hall));
$("klocka").addEventListener("contextmenu", (e) => e.preventDefault());
$("paus").onclick = pausa; $("fortsatt").onclick = fortsatt; $("borjaOm").onclick = borjaOm;
// Hoppa till en dag, för den som testar. Det man redan har gjort följer med, resten fylls i som om man hade spelat.
if (I.dagval) {
  $("dagval").hidden = false; $("dagval").querySelector("select").innerHTML = '<option value="">Välj dag</option>' + Object.keys(DAGNAMN()).map((d) => `<option value="${d}">${DAGNAMN()[d]}</option>`).join("");
  $("dagval").querySelector("select").onchange = (e) => { if (!e.target.value) return; try { sessionStorage.setItem("konto-dag", JSON.stringify({ dag: +e.target.value, gjort: S.gjort, affar: S.affarer[0], sagt: +e.target.value > S.dag ? S.sagt : null })); } catch { return; } borjaOm(); };
}
function DAGNAMN() { const d = {}; for (let i = 1; i <= 10; i++) d[i] = `Vecka ${i > 5 ? 2 : 1}, ${DAGAR[(i - 1) % 5]}`; return d; }
function hoppaTill({ dag, gjort, affar, sagt }) {
  const ta = (fran, k, annars) => { if (dag > fran) S.gjort[k] = gjort[k] ?? annars; };
  ta(2, "behov", true); ta(5, "v1", "mitt"); if (S.gjort.v1 !== "lagst") ta(7, "anteckningar", "jag");
  if (dag > 5) { S.affarer.push({ namn: "Nordvik Industri", v: affar?.v || 4, dod: dag > 9 }); S.L = 20; }
  if (dag > 1) S.robot = true;
  // Det man redan har hört ska inte berättas en gång till. Hoppar man bakåt får man höra det igen.
  if (sagt) S.sagt = { ...sagt };
  if (dag > 5) { S.sagt.poker ||= 1; S.sagt.bluff ||= 1; }
  ta(3, "poker", dag > 5 && !sagt?.poker ? -600 : 0); S.konto = Math.max(1800, S.konto + (S.gjort.poker || 0));
  return dag;
}
const autoText = () => $("autoKnapp").setAttribute("aria-checked", autoPa); autoText();
$("autoKnapp").onclick = () => { autoPa = !autoPa; spara("konto-auto", autoPa); autoText(); };
$("ljudKnapp").onclick = () => { ljudPa = !ljudPa; spara("konto-ljud", ljudPa); ljudText(); if (ljudPa) forhamtaRoster(); else { rost?.kalla.stop(); if (rundtur) $("turtext").hidden = false; } };   // Texten fortsätter i samma takt, men tyst
document.addEventListener("visibilitychange", () => { if (document.hidden) { pausa(); ac?.suspend(); } else if (!paus) ac?.resume(); });

new Image().src = "bakgrund-kvall.webp";   // Hämtas i förväg, så att kvällen inte blinkar till
(async function spela() {
  visaMatare(); visaIkoner();
  if (new URLSearchParams(location.search).has("ratten") || location.hash === "#ratten") return rattssalen();
  let om = null; try { om = sessionStorage.getItem("konto-om"); sessionStorage.removeItem("konto-om"); } catch { /* privat läge */ }
  if (om) S.namn = om; else await loggaIn();
  let fran = 1; try { const h = JSON.parse(sessionStorage.getItem("konto-dag")); sessionStorage.removeItem("konto-dag"); if (h && om) fran = hoppaTill(h); } catch { /* börjar på måndag */ }
  if (om) await loggaInIgen(fran);
  for (S.dag = fran; S.dag <= 10; S.dag++) {
    if (S.dag > fran) { S.E = Math.min(100, S.E + I.natt * (S.dag === 6 ? 3 : 1)); visaMatare(); }
    // Efter kvällen är det fortfarande mörkt här. Allt dukas fram innan det ljusnar, så att inget hoppar.
    S.tid = 0; visaTid(); visaIkoner();
    await visaDag(); landa(); await DAG[S.dag]();
    if (S.F <= 0) { await gar(); await sag("ovr/sparken"); await sag("ovr/brev"); await gar(); const brev = await avskedsbrev(); await sag("ovr/b-sparken"); return slut(true, brev); }
  }
  await hyran(); slut(false);
})();
