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
  dag: 30,             // Sekunder fri arbetstid per dag
  gulEfter: 9,         // Sekunder utan att röra något innan lampan blir gul
  start: { F: 55, L: 0, E: 75 },   // Förtroende, Luft, Energi
  natt: 6,             // Energi man får tillbaka varje natt
  konto: 4200, lon: 6000, tarta: 340, hyra: 12500,
  lasfart: 26,         // Millisekunder per bokstav i pratrutan
  steg: 2600,          // Millisekunder från att stegen hörs tills chefen tittar in
  // Vad kollegorna lovar på fredagen, i miljoner
  kollegor: { 5: [["Dimman", 2], ["Bästisen", 3], ["Stjärnan", 4]], 10: [["Dimman", 2], ["Bästisen", 4], ["Stjärnan", 6]] },
  mest: { 5: 8, 10: 14 },
};
const I = INSTALLNINGAR, $ = (id) => document.getElementById(id);
const las = (n, annars) => { try { return JSON.parse(localStorage.getItem(n)) ?? annars; } catch { return annars; } };
const spara = (n, v) => { try { localStorage.setItem(n, JSON.stringify(v)); } catch { /* privat läge */ } };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const kr = (n) => Math.round(n).toLocaleString("sv-SE") + " kr";
const milj = (n) => n === 0 ? "Ingenting" : n === 1 ? "1 miljon" : String(n).replace(".", ",") + " miljoner";

const S = { ...I.start, konto: I.konto, dag: 0, namn: "Gäst", gjort: {}, affarer: [], mejl: [], tillbaka: [], arbetar: false, sagt: {} };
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
const vanta = (ms) => new Promise((klar) => klockor.add({ kvar: ms, klar }));

// ---------- ljud ----------
let ljudPa = las("konto-ljud", true), ac = null;
function ton(f, langd = .12, typ = "sine", styrka = .08, efter = 0, till = f) {
  if (!ljudPa || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + efter;
  o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(till, t + langd);
  g.gain.setValueAtTime(styrka, t); g.gain.exponentialRampToValueAtTime(.0005, t + langd);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + langd);
}
const LJUD = {
  pling: () => { ton(880); ton(1320, .2, "sine", .07, .09); },
  dorr: () => { ton(95, .25, "triangle", .3, 0, 50); ton(260, .3, "sawtooth", .02, .02, 420); },
  steg: () => { for (let i = 0; i < 5; i++) ton(80, .09, "triangle", .1 + i * .05, i * .45, 45); },
  ring: () => { for (let i = 0; i < 8; i++) ton(i % 2 ? 620 : 780, .07, "square", .025, i * .075); },
  start: () => [262, 330, 392, 523].forEach((f, i) => ton(f, 1.1, "sine", .06, i * .16)),
  berattare: () => ton(58, 1.4, "sine", .22, 0, 46),
  bra: () => { ton(520); ton(780, .2, "sine", .07, .1); }, dalig: () => ton(210, .35, "triangle", .13, 0, 110),
};
addEventListener("pointerdown", () => { try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume(); } catch { /* inget ljud */ } }, true);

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
const SIDA = { chef: "vanster", viskaren: "vanster", pernilla: "hoger", jonas: "hoger", stjarnan: "hoger" };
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
const vidare = () => { if (!paus && gaVidare) gaVidare(); };
$("prat").addEventListener("click", (e) => { if (!e.target.closest("#val")) vidare(); });
$("berattare").addEventListener("click", vidare);
addEventListener("keydown", (e) => {
  if (e.target.matches?.("input[type=text]")) return;
  if (e.key === "Escape" || e.key === "p") return paus ? fortsatt() : pausa();
  if ((e.key === " " || e.key === "Enter") && gaVidare && !e.target.closest?.("button,a,input")) { e.preventDefault(); vidare(); }
});
// Skriver ut texten bokstav för bokstav. Ett tryck visar allt, nästa går vidare.
async function skriv(el, text, fart, vantaPa = true) {
  let klart = false; const bokstaver = [...text];
  el.innerHTML = `<span></span><span style="visibility:hidden">${esc(text)}</span>`;
  gaVidare = () => { klart = true; };
  for (let i = 1; i <= bokstaver.length && !klart; i++) {
    el.firstChild.textContent = bokstaver.slice(0, i).join(""); el.lastChild.textContent = bokstaver.slice(i).join("");
    await vanta(/[.?!,]/.test(bokstaver[i - 1]) ? fart * 6 : fart);
  }
  el.textContent = text; gaVidare = null;
  if (vantaPa) { $("prat").classList.add("klar"); await new Promise((k) => gaVidare = k); gaVidare = null; $("prat").classList.remove("klar"); }
}
async function sag(nyckel, vantaPa = true) {
  const [vem, text] = MANUS[nyckel];
  if (vem === "berattare" && !S.ratten) return berattaren(text);
  if (SIDA[vem]) await kliverIn(vem);
  for (const s in iBild) { const el = $(s); el.classList.toggle("pratar", iBild[s] === vem); el.classList.toggle("tyst", !!iBild[s] && iBild[s] !== vem); }
  $("val").innerHTML = ""; $("vem").textContent = vem === "du" ? S.namn : S.ratten && vem === "berattare" ? "Åklagaren" : NAMN[vem];
  $("prat").classList.toggle("jag", vem === "du"); $("prat").classList.remove("klar"); $("prat").hidden = false;
  await skriv($("replik"), text, I.lasfart, false);
  for (const s in iBild) $(s).classList.remove("pratar");
  if (vantaPa) { $("prat").classList.add("klar"); await new Promise((k) => gaVidare = k); gaVidare = null; $("prat").classList.remove("klar"); }
}
async function berattaren(text, svart = false) {
  await gar(); $("berattare").className = svart ? "svart" : ""; $("berattare").hidden = false; LJUD.berattare();
  await skriv($("berattare").firstElementChild, text, I.lasfart * 1.5);
  $("berattare").hidden = true;
}
// Visar knappar under den senaste repliken. [[värde, knapptext], ...]
function valj(alt) {
  return new Promise((klar) => {
    $("val").innerHTML = alt.map(([, t], i) => `<button type="button" data-i="${i}">${esc(t)}</button>`).join("");
    $("val").onclick = (e) => { const b = e.target.closest("button"); if (!b || paus) return; $("val").onclick = null; $("val").innerHTML = ""; klar(alt[b.dataset.i][0]); };
  });
}
async function fraga(nyckel, alt) { await sag(nyckel, false); return valj(alt); }
async function telefon(ringer = true) {
  await gar(); $("samtal").innerHTML = "<span>📞</span><b>Nordvik Industri</b>" + (ringer ? "Ringer …" : "Inkommande samtal"); $("samtal").className = "ringer"; $("samtal").hidden = false;
  LJUD.ring(); await vanta(1100); $("samtal").className = ""; $("samtal").lastChild.textContent = "Samtal pågår";
}
const lagtPa = () => { $("samtal").hidden = true; };

// ---------- fönster ----------
let oppet = null;
const PROGRAM = {
  mejl: { namn: "Mejl", ikon: "✉️", jobb: true, rita: ritaMejl },
  tratten: { namn: "Tratten", ikon: "📈", jobb: true, rita: ritaTratten },
  rapporten: { namn: "Rapporten", ikon: "📊", jobb: true, fran: 3, rita: ritaRapporten },
  banken: { namn: "Banken", ikon: "🏦", jobb: true, rita: ritaBanken },
  mappen: { namn: "Företrädarens mapp", kort: "Mappen", ikon: "🗂️", fran: 2, rita: () => MAPPEN.map(([n, t]) => `<details class="brev"><summary><b>${n}</b></summary><p>${t}</p></details>`).join("") },
  jobb: { namn: "Lediga jobb", kort: "Jobb", ikon: "🔎", fran: 2, rita: () => JOBBEN.map(([n, t], i) => `<div class="brev"><h3>${n}</h3><p>${t}</p><button class="knapp" data-sok="${i}" ${i === 2 || S.sagt.jobbsajt ? "disabled" : ""}>${i === 2 ? "Tillsatt" : "Ansök"}</button></div>`).join("") },
  poker: { namn: "Kort & Klöver", kort: "Poker", ikon: "🃏", fran: 3, rita: ritaPoker },
};
function visaIkoner() {
  $("ikoner").innerHTML = Object.entries(PROGRAM).filter(([, p]) => S.dag >= (p.fran || 0)).map(([k, p]) => `<button type="button" class="ikon" data-p="${k}" ${S.arbetar ? "" : "disabled"}><span>${p.ikon}</span>${p.kort || p.namn}${k === "mejl" && S.mejl.length ? `<b>${S.mejl.length}</b>` : k === "rapporten" && rapport ? "<b>!</b>" : ""}</button>`).join("");
}
function oppna(k) { if (!S.arbetar || !PROGRAM[k]) return; oppet = k; ritaFonster(); if (k === "poker" && !S.sagt.poker) { S.sagt.poker = 1; avbrott(() => sag("ovr/b-poker")); } }
function ritaFonster() {
  $("fonster").hidden = !oppet; if (!oppet) return;
  const p = PROGRAM[oppet];
  const rullat = $("fonster").querySelector(".inne." + oppet)?.scrollTop || 0;
  $("fonster").innerHTML = `<div class="titel">${p.namn}<button type="button" data-stang>${p.jobb ? "Stäng" : "Göm"}</button></div><div class="inne ${oppet}">${p.rita()}</div>`;
  $("fonster").querySelector(".inne").scrollTop = rullat;
}
const stang = () => { oppet = null; ritaFonster(); };
$("ikoner").addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b && !upptagen) oppna(b.dataset.p); });

function ritaMejl() {
  if (!S.mejl.length) return "<p>Inkorgen är tom. Det brukar inte vara länge.</p>";
  return S.mejl.map((m, i) => `<article class="brev"><small>${m.fran}</small><h3>${m.amne}</h3><p>${m.text}</p>${m.bara ? `<button class="knapp" data-m="${i}" data-hur="bara">${m.bara}</button>` : `<div class="rad"><button data-m="${i}" data-hur="gor" ${S.E < 15 ? "disabled" : ""}>Gör<small>${S.E < 15 ? "orkar inte" : "tar kraft"}</small></button><button data-m="${i}" data-hur="delegera">Delegera<small>till Jonas</small></button><button data-m="${i}" data-hur="skjut">Skjut upp<small>till i morgon</small></button><button data-m="${i}" data-hur="latsas">Låtsas<small>att det är klart</small></button></div>`}</article>`).join("");
}
function mejlVal(i, hur) {
  const m = S.mejl.splice(i, 1)[0]; if (!m) return;
  if (hur === "gor") { andra({ E: -12, F: 3 }); S.tid += 3; }
  if (hur === "latsas") { andra({ L: 5, F: 2 }); S.gjort.latsas = (S.gjort.latsas || 0) + 1; }
  if (hur === "skjut") S.tillbaka.push({ ...m, amne: "Påminnelse: " + m.amne.replace(/^Påminnelse: /, "") });
  if (hur === "delegera") {
    S.gjort.delegerat = (S.gjort.delegerat || 0) + 1;
    if (!m.retur) S.tillbaka.push({ fran: "Jonas, med 14 på kopia", amne: "Re: " + m.amne, text: "Hej! Jag tog upp det här med alla berörda. Nu har de frågor till dig.", retur: true });
    else andra({ F: -3 });
  }
  hur === "latsas" ? LJUD.bra() : LJUD.pling();
  ritaFonster(); visaIkoner();
}
function ritaTratten() {
  const pagar = crm.every((r) => r[1] === "Dialog pågår");
  return S.affarer.map((a) => `<div class="brev"><h3>${a.namn}</h3><dl class="siffror"><dt>Värde enligt dig</dt><dd>${milj(a.v)}</dd><dt>Värde enligt kunden</dt><dd class="${a.riktig ? "" : "rodtext"}">${a.riktig ? milj(a.v) : "Vilken kund?"}</dd><dt>Status</dt><dd>${a.dod ? "Vilar" : "Ser bra ut"}</dd></dl></div>`).join("")
    + `<button class="knapp stark bred" data-crm="alla" ${pagar || crmTryckt ? "disabled" : ""}>Sätt alla till ”Dialog pågår”</button><table class="crm">${crm.map(([n, s], i) => `<tr><td><b>${n}</b><small class="${s === "Dialog pågår" ? "pagar" : ""}">${s}</small></td><td><button class="knapp" data-crm="${i}" ${CRM_SVAR.includes(s) || S.E < 5 ? "disabled" : ""}>Ring</button></td></tr>`).join("")}</table>`;
}
// Ett tryck gör alla rader fina. Att ringa på riktigt tar tid och ger ett nej, men minskar luften.
const crm = CRM.map((r) => [...r]); let crmTryckt = false, crmGanger = 0, samtalNr = 0;
async function crmVal(v) {
  if (v !== "alla") {
    if (S.E < 5) return;
    crm[v][1] = CRM_SVAR[samtalNr++ % CRM_SVAR.length]; andra({ E: -5, L: -3 }); S.tid += 1.5; S.gjort.ringt = (S.gjort.ringt || 0) + 1; LJUD.dalig(); return ritaFonster();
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
  const rader = [["Stjärnan", 4], ["Bästisen", 3], ["Jonas", 1], [S.namn === "Du" ? "Du" : S.namn, S.affarer[0]?.v || 0, true], ["Övrigt", 0]].map(([n, v, jag]) => ({ n, v, fran: v, jag }));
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
let giv = null, utfall = null, motst = 0;
function ritaPoker() {
  const saknas = I.hyra - S.konto - I.lon, kan = S.konto >= Poker.INSATS + Poker.HOGT;
  const topp = `<dl class="siffror"><dt>På kontot</dt><dd>${kr(S.konto)}</dd><dt>${saknas > 0 ? "Saknas till hyran" : "Hyran är räddad, om du slutar nu"}</dt><dd class="${saknas > 0 ? "rodtext" : ""}">${saknas > 0 ? kr(saknas) : "✓"}</dd></dl>`;
  if (!giv) return topp + `<p></p><div class="filt"><p class="besked">${kan ? "Bordet är ledigt." : "Kortet nekades."}</p></div><div class="rad"><button data-kort="ny" ${kan ? "" : "disabled"}>Ge kort<small>insats ${kr(Poker.INSATS)}</small></button></div>`;
  const visa = utfall && utfall.slut !== "lade" && utfall.slut !== "bluff", hand = (v) => Poker.HANDER[v[0]].toLowerCase(), namn = POKER_NAMN[motst % POKER_NAMN.length];
  const text = !utfall ? `Du har ${hand(Poker.varde([...giv.jag, ...giv.bord]))}.` : { lade: `Du lade dig. ${kr(-utfall.netto)} borta.`, bluff: `${namn} lade sig. Du vann ${kr(utfall.netto)}.`, vann: `Du vann ${kr(utfall.netto)}! ${namn} hade ${hand(utfall.den)}.`, forlorade: `Du förlorade ${kr(-utfall.netto)}. ${namn} hade ${hand(utfall.den)}.`, lika: "Lika. Alla får tillbaka sitt." }[utfall.slut];
  return topp + `<p></p><div class="filt"><p>${namn}</p>${giv.den.map((k) => Poker.kortHTML(k, !visa)).join("")}<p>Bordet</p>${giv.bord.map((k) => Poker.kortHTML(k)).join("")}<p>Du</p>${giv.jag.map((k) => Poker.kortHTML(k)).join("")}<p class="besked">${text}</p></div><div class="rad">${utfall ? `<button data-kort="ny" ${kan ? "" : "disabled"}>${kan ? "Ge kort igen" : "Kortet nekades"}</button>` : `<button data-kort="lagg">Lägg dig</button><button data-kort="litet">Satsa<small>${kr(Poker.LAGT)}</small></button><button data-kort="stort">Satsa stort<small>${kr(Poker.HOGT)}</small></button>`}</div>`;
}
function pokerVal(v) {
  if (v === "ny") { giv = Poker.nyGiv(); utfall = null; motst++; LJUD.pling(); }
  else if (giv && !utfall) {
    utfall = Poker.avgor(giv, v); S.konto += utfall.netto; S.gjort.poker = (S.gjort.poker || 0) + utfall.netto;
    utfall.netto > 0 ? LJUD.bra() : LJUD.dalig();
    if (utfall.bluff && !S.sagt.bluff) { S.sagt.bluff = 1; avbrott(() => sag("ovr/b-bluff")); }
  }
  ritaFonster();
}
$("fonster").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || upptagen) return;
  if ("stang" in b.dataset) return stang();
  if (b.dataset.hur) return mejlVal(+b.dataset.m, b.dataset.hur);
  if (b.dataset.crm) return crmVal(b.dataset.crm);
  if (b.dataset.cell) { rapport.rader[b.dataset.cell].v += +b.dataset.d; LJUD.pling(); return ritaFonster(); }
  if (b.dataset.rapport) return rapportVal(b.dataset.rapport);
  if (b.dataset.kort) return pokerVal(b.dataset.kort);
  if (b.dataset.sok) { S.sagt.jobbsajt = 1; stang(); avbrott(async () => { await sag("ovr/jobbsajt"); andra({ F: -5 }); await gar(); }); }
});

// ---------- den fria arbetstiden ----------
// Under dagen plingar det, chefen kan titta in och lampan blir gul.
let upptagen = false, orord = 0, dagSlut = null, schema = [];
const avbrott = async (f) => { if (upptagen) return; upptagen = true; await f(); upptagen = false; orord = 0; if (S.F <= 0) dagSlut?.(); };
function notis(html, klass = "", tid = 4200, klick) {
  const b = document.createElement("button"); b.type = "button"; b.className = "notis " + klass; b.innerHTML = html; b.onclick = () => { b.remove(); if (!upptagen) klick?.(); };
  $("notiser").append(b); vanta(tid).then(() => b.remove());
}
function lampan(borta) { $("lampa").classList.toggle("borta", borta); $("lampa").querySelector("span").textContent = borta ? "Borta" : "Tillgänglig"; $("lampa").setAttribute("aria-label", "Status: " + (borta ? "borta" : "tillgänglig")); }
for (const h of ["pointerdown", "pointermove", "keydown"]) addEventListener(h, () => { orord = 0; if ($("lampa").classList.contains("borta") && !upptagen) lampan(false); });
function tick(dt) {
  if (!S.arbetar || upptagen) return;
  S.tid += dt; orord += dt;
  const min = 9 * 60 + Math.min(1, S.tid / I.dag) * 480; $("klocka").textContent = `${DAGAR[(S.dag - 1) % 5].slice(0, 3)} ${String(min / 60 | 0).padStart(2, "0")}.${String(Math.floor(min % 60 / 10) * 10).padStart(2, "0")}`;
  while (schema.length && S.tid >= schema[0].vid) schema.shift().gor();
  if (orord > I.gulEfter && !$("lampa").classList.contains("borta")) {
    lampan(true); andra({ F: -2 }); LJUD.dalig();
    if (!S.sagt.borta) { S.sagt.borta = 1; avbrott(async () => { await sag("ovr/borta"); await gar(); lampan(false); }); }
  }
  if (S.tid >= I.dag) dagSlut?.();
}
async function chefenTittarIn() {
  notis("Steg i korridoren …", "varning", I.steg); LJUD.steg(); await vanta(I.steg);
  if (!S.arbetar || upptagen) return;
  await avbrott(async () => {
    const tagen = oppet && !PROGRAM[oppet].jobb;
    await kliverIn("chef");
    if (tagen) { await sag("ovr/ertappad"); await sag("ovr/ertappad-svar"); andra({ F: -8, L: 3 }); stang(); LJUD.dalig(); } else await vanta(900);
    await gar();
  });
}
async function jobba({ chef = false } = {}) {
  await gar(); S.arbetar = true; S.tid = 0; orord = 0;
  const nya = [...S.tillbaka.splice(0), ...(MEJL[S.dag] || [])];
  if (S.dag === 6 && S.gjort.v1 === "hogst") nya.push(EXTRA_KONTROLL);
  crmTryckt = false; nyRapport();
  // Dialogerna svalnar av sig själva, så knappen går att trycka på igen
  if (S.dag % 2) crm.forEach((r, i) => { if (r[1] === "Dialog pågår") r[1] = CRM[i][1]; });
  if (S.fNatt) { andra({ F: S.fNatt }); S.fNatt = 0; }
  schema = nya.map((m, i) => ({ vid: 1 + i * Math.min(5, 17 / nya.length), gor: () => { S.mejl.push(m); LJUD.pling(); visaIkoner(); if (oppet === "mejl") ritaFonster(); else notis(`<b>${m.fran}</b>${m.amne}`, "", 4200, () => oppna("mejl")); } }));
  if (rapport) schema.push({ vid: 3.5, rapport: true, gor: () => { LJUD.pling(); notis("<b>Rapporten</b>Summan stämmer inte", "", 5000, () => oppna("rapporten")); } });
  if (S.dag === 2) schema.push({ vid: 7, rapport: true, gor: () => { LJUD.pling(); notis("<b>Tratten</b>8 kunder utan aktivitet", "", 5000, () => oppna("tratten")); } });
  if (chef) schema.push({ vid: I.dag * (.5 + Math.random() * .25), gor: chefenTittarIn });
  schema.sort((a, b) => a.vid - b.vid);
  visaIkoner(); $("hem-knapp").hidden = false;
  await new Promise((klar) => dagSlut = klar); dagSlut = null;
  S.arbetar = false; stang(); lampan(false); $("notiser").innerHTML = ""; $("hem-knapp").hidden = true;
  // Det som inte ens öppnades märks, och det man gick ifrån kommer tillbaka
  const kvar = S.mejl.splice(0).filter((m) => !m.bara), missade = schema.filter((s) => s.gor !== chefenTittarIn && !s.rapport).length; schema = [];
  if (kvar.length + missade) andra({ F: -3 * (kvar.length + missade) });
  if (rapport) { rapport = null; andra({ F: -4 }); }
  visaIkoner(); await vanta(500);
}
$("hem-knapp").addEventListener("click", () => { if (!upptagen) dagSlut?.(); });

// ---------- fredagsmötet: hur mycket lovar man? ----------
function reglage(minst = 0) {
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
  // Bara i rutan: chefen väntar på en siffra
  $("vem").textContent = NAMN.chef; $("prat").classList.remove("jag"); $("replik").textContent = "Och hur mycket är det värt?"; $("prat").hidden = false;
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
    for (const r of ["dorr", "familj", "foretradare"]) await sag("v1/" + r);
    const v = await fraga("v1/mar", [["bra", "Bara bra!"], ["nervos", "Lite nervös"]]);
    await sag("v1/mar-" + v); await sag(`v1/mar-${v}-svar`); await sag("v1/b-bra");
    await jobba();
  },
  async 2() {
    await telefon(); await sag("v1/nej");
    const v = await fraga("v1/blad", [["blad", "Det gör jag"], ["behov", "Vad behöver ni?"]]);
    if (v === "behov") { S.gjort.behov = true; await sag("v1/behov"); await sag("v1/behov-svar"); andra({ E: -5 }); } else await sag("v1/blad-ja");
    lagtPa(); await sag("v1/b-blad"); await jobba();
  },
  async 3() {
    const v = await fraga("v1/rapport", [["jag", "Jag gör den"], ["jonas", "Skicka till Jonas"]]);
    await sag("v1/rapport-" + v);
    if (v === "jonas") { await sag("v1/jonas-ja"); S.gjort.rapport = "jonas"; await sag("v1/b-jonas"); } else { andra({ E: -15, F: 2 }); await sag("v1/b-rapport"); }
    await jobba({ chef: true });
  },
  async 4() { await sag("v1/viskar-1"); await sag("v1/viskar-2"); await jobba({ chef: true }); },
  async 5() {
    await sag("fre/hur"); const l = await lova("Nordvik Industri"); S.gjort.v1 = l.zon;
    await sag(l.zon === "hogst" ? "fre/b-hogst" : l.zon === "noll" ? "fre/b-noll" : "fre/b-liten");
    await berattaren(MANUS["v1/b-slut"][1], true);
  },
  async 6() {
    if (S.gjort.v1 === "lagst") await sag("v2/lag");
    else { await sag("v2/tarta"); S.konto -= I.tarta; await gar(); await sag("v2/stjarnan"); await sag("v2/b-fraga"); }
    await jobba({ chef: S.gjort.v1 !== "lagst" });
  },
  async 7() {
    if (S.gjort.v1 === "lagst") { await sag("v2/fel-rum"); await sag("v2/b-lugnt"); return jobba(); }
    const v = await fraga(S.gjort.v1 === "noll" ? "v2/egen-siffra" : "v2/anteckningar", [["jag", "Hitta på dem"], ["jonas", "Be Jonas"], ["hemliga", "De är hemliga"]].map(([k, t]) => [k, S.gjort.v1 === "noll" ? { jag: "Du får anteckningar", jonas: "Be Jonas förklara", hemliga: "Det är hemligt" }[k] : t]));
    S.gjort.anteckningar = v; await sag("v2/ant-" + v);
    if (v === "jag") { andra({ E: -15, L: 8 }); await sag("v2/b-ant"); }
    if (v === "jonas") await sag("v2/ant-jonas-ja");
    if (v === "hemliga") { await sag("v2/ant-hemliga-svar"); andra({ F: 6, L: 15 }); }
    await jobba({ chef: true });
  },
  async 8() {
    await sag("v2/mar"); const v = await fraga("v2/gar", [["lysande", "Lysande!"], ["under", "Jag går under"], ["pagang", "Mycket på gång"]]);
    await sag("v2/" + v); await sag(`v2/${v}-chef`);
    if (v !== "lysande") await sag(`v2/${v}-pernilla`);
    andra({ lysande: { F: 4, E: -15 }, under: { F: -12 }, pagang: { F: 7 } }[v]);
    if (v === "pagang") await sag("v2/b-pagang");
    await jobba({ chef: v === "lysande" });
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
    const v = await fraga("fre/hur", alt), forra = S.affarer[0]; S.gjort.v2 = v;
    if (v === "bra") { await sag("fre/bra"); await sag("v2/folja"); forra.dod = false; andra({ F: 5, L: 14 }); }
    if (v === "jonas") { await sag("v2/var-jonas"); await sag("v2/var-jonas-chef"); andra({ L: -10 }); S.gjort.skyllde = true; await lova("Halleby Logistik"); }
    if (v === "storre") { await sag("v2/storre"); await sag("v2/storre-chef"); await lova("Halleby Logistik", forra.v + .5); }
    if (v === "sann") { await sag("v2/sann"); await sag("v2/sann-chef"); andra({ F: -8, L: -20 }); S.affarer.push({ namn: "Nordvik, tre licenser", v: .1, riktig: true }); await sag("v2/b-sann"); }
    else { if (S.F > 0) await sag("v2/exempel"); await sag("v2/b-holl"); }
  },
};
async function visaDag() {
  const v = S.dag > 5 ? 2 : 1; $("klocka").textContent = DAGAR[(S.dag - 1) % 5].slice(0, 3) + " 09.00";
  $("skarm").className = ""; $("skarm").innerHTML = `<div class="mitten"><p style="margin:0">Vecka ${v}</p><h1>${DAGAR[(S.dag - 1) % 5].replace(/^./, (c) => c.toUpperCase())}</h1></div>`; $("skarm").hidden = false;
  await vanta(1100); $("skarm").hidden = true;
}
async function hyran() {
  await gar(); await sag("hyra/provision"); await sag("hyra/b-kund");
  const klar = S.konto + I.lon >= I.hyra; S.konto += I.lon - (klar ? I.hyra : 0); S.gjort.hyra = klar;
  await berattaren(MANUS[klar ? "hyra/b-klar" : "hyra/b-nekad"][1], true);
}

// ---------- inloggning och slut ----------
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
function slut(sparkad) {
  const luft = S.affarer.filter((a) => !a.riktig).reduce((s, a) => s + a.v, 0), g = S.gjort;
  spara("konto-senast", { ...g, namn: S.namn });
  const tid = sparkad ? (S.dag > 5 ? "mindre än två veckor" : "mindre än en vecka") : "två veckor";
  const inlagg = `Efter ${tid} och ${luft ? milj(luft).replace("miljon", luft === 1 ? "påhittad miljon" : "påhittade miljon") : "noll påhittade kronor"} ${sparkad ? "går jag vidare mot nya utmaningar" : "är jag stolt över att fortfarande vara kvar på Corporate Accounts"}. ${g.skyllde ? "Ett särskilt tack till Jonas, som tog ansvar." : g.behov && g.v2 === "sann" ? "Tre licenser såldes på riktigt. Ingen märkte det." : g.delegerat > 2 ? "Jag har lärt mig så mycket om att släppa taget." : "Det ser bra ut."}`;
  $("skarm").innerHTML = `<div class="slut"><h2>${sparkad ? "Ditt konto är spärrat" : "Du klarade två veckor"}</h2><blockquote>${esc(inlagg)}</blockquote><dl class="siffror"><dt>Förtroende</dt><dd>${S.F}</dd><dt>Luft</dt><dd>${S.L}</dd><dt>Skickat till Jonas</dt><dd>${g.delegerat || 0}</dd><dt>Miljoner fixade i Rapporten</dt><dd>${g.fixat || 0}</dd><dt>Dialoger som ”pågår”</dt><dd>${(g.crm || 0) * CRM.length}</dd><dt>Pokern</dt><dd>${(g.poker || 0) > 0 ? "+ " : g.poker < 0 ? "− " : ""}${kr(Math.abs(g.poker || 0))}</dd>${sparkad ? "" : `<dt>Hyran</dt><dd class="${g.hyra ? "" : "rodtext"}">${g.hyra ? "Betald" : "Obetald"}</dd>`}</dl><div class="knapprad"><button type="button" id="igen">Börja om</button><button type="button" id="kopiera">Kopiera inlägget</button></div></div>`;
  $("skarm").hidden = false; $("igen").onclick = borjaOm;
  $("kopiera").onclick = async (e) => { try { await navigator.clipboard.writeText(inlagg); e.target.textContent = "Kopierat"; } catch { e.target.textContent = "Markera texten i stället"; } };
}
async function rattssalen() {
  const g = las("konto-senast", { v1: "hogst", anteckningar: "jonas", v2: "storre", namn: "Du" }); S.namn = g.namn || "Du";
  await berattaren("Och det var så det gick till …", true);
  S.ratten = true; $("skarm").className = "ratten"; $("skarm").innerHTML = `<div class="person">${ritaFigur("aklagare")}</div><div class="bank"></div>`; $("skarm").hidden = false; $("dator").classList.add("i-ratten"); LJUD.dorr();
  await sag("ratt/start"); await sag(g.v1 === "hogst" ? "ratt/hogst" : g.v1 === "noll" ? "ratt/noll" : "ratt/liten");
  if (g.anteckningar === "jonas" || g.rapport === "jonas" && g.skyllde) await sag("ratt/jonas");
  if (g.v2 === "storre") await sag("ratt/storre");
  await fraga("ratt/fraga", [[1, "Det ser bra ut"]]); await sag("fre/bra");
  $("prat").hidden = true; $("skarm").className = "ratten"; $("skarm").innerHTML = ""; $("skarm").style.background = "#000"; await vanta(1500); history.replaceState(null, "", location.pathname); location.reload();
}

// ---------- paus ----------
function pausa() { if (paus || !$("skarm").hidden) return; paus = true; $("pausmeny").hidden = false; $("pausmeny").style.zIndex = 20; }
function fortsatt() { paus = false; $("pausmeny").hidden = true; orord = 0; }
const ljudText = () => { $("ljudKnapp").textContent = ljudPa ? "🔊 Ljud: på" : "🔇 Ljud: av"; }; ljudText();
$("paus").onclick = pausa; $("fortsatt").onclick = fortsatt; $("borjaOm").onclick = borjaOm;
$("ljudKnapp").onclick = () => { ljudPa = !ljudPa; spara("konto-ljud", ljudPa); ljudText(); };
document.addEventListener("visibilitychange", () => { if (document.hidden) pausa(); });

(async function spela() {
  visaMatare(); visaIkoner();
  if (new URLSearchParams(location.search).has("ratten") || location.hash === "#ratten") return rattssalen();
  let om = null; try { om = sessionStorage.getItem("konto-om"); sessionStorage.removeItem("konto-om"); } catch { /* privat läge */ }
  if (om) S.namn = om; else await loggaIn();
  for (S.dag = 1; S.dag <= 10; S.dag++) {
    if (S.dag > 1) { S.E = Math.min(100, S.E + I.natt * (S.dag === 6 ? 3 : 1)); visaMatare(); }
    visaIkoner(); await visaDag(); await DAG[S.dag]();
    if (S.F <= 0) { await gar(); await sag("ovr/sparken"); await sag("ovr/b-sparken"); return slut(true); }
  }
  await hyran(); slut(false);
})();
