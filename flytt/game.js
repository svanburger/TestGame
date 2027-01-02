// =====================================================================
//  FLYTTLASSET – provversion
//
//  Man har en egen bil. På rastplatsen lastar man på så mycket man
//  vågar, och sedan kör man till nästa rastplats. Allt som kommer fram
//  ger mynt, och trick på vägen ger extra. En sak som klarar en resa
//  blir värd ett mynt mer, så gamla lass är värdefulla.
//
//  Man kan byta hela lasset mot ett som någon annan har ställt av, och
//  allt som folk tappar hamnar på second hand, där vem som helst kan
//  ta det. Mynten går till att bygga ut den egna bilen.
//
//  Vem som spelar sköts i spelare.js, ljuden i ljud.js och allt som ritas
//  i grafik.js.
//
//  Hur bilen känns ändrar man i FYSIK högst upp i fysik.js.
//  (Döp aldrig en egen variabel till bara t, den är till för språken.)
// =====================================================================

let lassen = las("lassen", null) || INSTALLNINGAR.startlass.map((l) => ({ ...l, lass: l.lass.map((rad) => rad.slice()) }));
let secondhand = las("secondhand", null) || INSTALLNINGAR.startSecondhand.slice();
let minBil = Spelare.data().minBil, mynt = Spelare.data().mynt, mittNamn = Spelare.namn();

function sparaAllt() {
  skriv("lassen", lassen);
  skriv("secondhand", secondhand);
  Spelare.data().minBil = minBil;
  Spelare.data().mynt = mynt;
  Spelare.spara();
}

// ---------------------------------------------------------------------
//  SPELET
//
//  lage: "stopp"   på rastplatsen: lasta, byt lass, bygg ut bilen
//        "byta"    rutorna med lass som andra har ställt av
//        "kor"     köra
//        "framme"  räkna det som är kvar, och sedan kvittot
// ---------------------------------------------------------------------
let lage = "stopp", lageTid = 0, klocka = 0, pausad = false;
let varld = null, vag = null;
let partiklar = [], skyltar = [], skak = 0, langsamt = 0;
let hylla = [], kvarAttLasta = 0, kan = las("kan", false);
let satsat = [], trick = [], plingat = 0, resultat = null, tomTid = 0;
let krossbart = [];
let luft = null, steg = null, racer = 0;
let rulla = 0, rullaMax = 0;

function byt(nytt) { lage = nytt; lageTid = 0; visaKnappar(); }
function visaKnappar() {
  const stopp = lage === "stopp" && !pausad;
  $("hem").hidden = !stopp;
  $("namn").hidden = !stopp;
  $("paus").hidden = lage !== "kor" || pausad;
  $("namn").textContent = mittNamn;
  $("musikKnapp").textContent = ljud.musikPa ? t("Musik: på", "Music: on") : t("Musik: av", "Music: off");
  $("hogtalare").innerHTML = ikon(ljudPa ? "ljud" : "ljudav");
  $("hogtalare").hidden = lage === "kor" || pausad;
}

const knepig = (typ) => ELAKA.includes(typ) && !SNALLA.includes(typ);
const grundvarde = (typ) => (knepig(typ) ? INSTALLNINGAR.elaktVarde : 1);
const summa = (lista) => lista.reduce((a, s) => a + s.varde, 0);

function minFysik() {
  const ut = {};
  for (const [namn, u] of Object.entries(INSTALLNINGAR.uppgraderingar)) Object.assign(ut, u.ger(minBil[namn]));
  return ut;
}

// ---- Rastplatsen ------------------------------------------------------
// Bilen står i början av nästa väg, så man kan köra precis när man vill
function inPaRastplatsen() {
  ljud.tystMotor();
  ljud.musikStyrka(1);
  if (!minBil.lass.length) minBil.resor = 0;
  sparaAllt();
  byggVarlden();
  kvarAttLasta = minBil.lass.length ? INSTALLNINGAR.sakerIgen : INSTALLNINGAR.saker;
  // Hyllan: först sådant som folk har tappat, sedan nya saker
  hylla = [];
  const tappat = secondhand.slice().sort(() => Math.random() - 0.5).slice(0, 2);
  for (const sh of tappat) hylla.push({ typ: sh.typ, varde: sh.varde, sh, vinkel: 0 });
  while (hylla.length < INSTALLNINGAR.hylla) hylla.push(nySak());
  hylla.sort(() => Math.random() - 0.5);
  byt("stopp");
}

function byggVarlden() {
  vag = byggVag(minBil.resor + 1);
  varld = new Varld(vag, 9.5, minFysik());
  varld.parkerad = true;
  varld.platsen = varld.x;
  varld.laddaLass(minBil.lass).forEach((s, i) => {
    s.varde = minBil.lass[i][4] || grundvarde(s.typ);
    s.agare = minBil.lass[i][5];
  });
  placeraKrossbart();
  partiklar = [];
  skyltar = [];
  langsamt = skak = 0;
  kam.fx = 0.5;
  kam.fy = 0.72;
  kam.x = varld.x;
  kam.y = 0;
  kam.s = Math.min(W / 7.5, H / 13);
}

function nySak() {
  const finns = hylla.filter(Boolean).map((h) => h.typ);
  const urval = (Math.random() < 0.6 ? SNALLA : ELAKA).filter((typ) => !finns.includes(typ));
  const typ = urval[Math.floor(Math.random() * urval.length)];
  return { typ, varde: grundvarde(typ), vinkel: 0 };
}

const rad = (s, g) => [...g, s.varde, s.agare];
function sparaLasset() {
  const last = varld.last;
  minBil.lass = varld.spara().map((g, i) => rad(last[i], g));
}

// Det som tappas hamnar på second hand och tappar halva värdet
function tillSecondhand(sak) {
  secondhand.unshift({ typ: sak.typ, varde: Math.max(grundvarde(sak.typ), Math.floor(sak.varde / 2)), namn: mittNamn });
  secondhand.length = Math.min(secondhand.length, 12);
}

function bytLass(i) {
  // Ditt lass blir kvar här med ditt namn på, och du får det andra
  sparaLasset();
  const annat = lassen[i];
  if (minBil.lass.length) lassen[i] = { namn: mittNamn, resor: minBil.resor, farg: minBil.farg, lass: minBil.lass };
  else lassen.splice(i, 1);
  minBil.lass = annat.lass;
  minBil.resor = annat.resor;
  // Rastplatsen ska aldrig bli tom
  for (const l of INSTALLNINGAR.startlass) {
    if (lassen.length >= 3) break;
    if (!lassen.some((x) => x.namn === l.namn)) lassen.push({ ...l, lass: l.lass.map((q) => q.slice()) });
  }
  const kvar = kvarAttLasta;
  sparaAllt();
  byggVarlden();
  kvarAttLasta = Math.min(kvar, INSTALLNINGAR.sakerIgen);
  ljud.fanfar();
  byt("stopp");
}

// Saker längs vägen som man får krossa. De gör inget motstånd, det bara smäller.
function placeraKrossbart() {
  const s = slump(vag.nr * 77 + 5), typer = ["kartonger", "staket", "bajamaja", "snogubbe", "blomlada"];
  krossbart = [];
  // En enda de första resorna, sedan två. Oftare blir det tjatigt.
  const antal = vag.nr < 4 ? 1 : 2;
  for (let i = 0; i < antal; i++) krossbart.push({ typ: typer[Math.floor(s() * typer.length)], x: vag.mal * ((i + 0.35 + s() * 0.4) / antal), krossad: false });
}
function krossa() {
  const nos = varld.x + 2.1;
  for (const k of krossbart) {
    if (k.krossad || nos < k.x - 0.4 || varld.x > k.x + 2) continue;
    k.krossad = true;
    small(k.typ, k.x, vag.hojd(k.x) + 0.8, Math.min(1, 0.35 + varld.fart / 14));
    trick.push({ typ: "kross", text: t("Krossat", "Smashed"), mynt: 1, vantar: 0, klart: true });
    skyltar.push({ text: "+1", farg: "#ffcf3f", bil: true, y: varld.hojd + 1.4, liv: 0.9 });
  }
}
// Ljud, skärvor och skak på en gång
function small(typ, x, y, styrka) {
  ljud.spela(kraschljud(typ), 0.6 + styrka * 0.4);
  skarva(typ, x, y);
  damm(x, y - 0.2, 10);
  skak = Math.max(skak, 0.2 + styrka * 0.3);
}

// ---- Köra -------------------------------------------------------------
function kanKora() { return lage === "stopp" && varld.last.length > 0; }

function kor() {
  for (const s of varld.saker.slice()) if (s.tappad) varld.taBort(s);
  // Nu är det på riktigt. Det som trillar av är borta, även om man laddar om sidan.
  for (const s of varld.last) {
    if (s.sh) secondhand = secondhand.filter((x) => x !== s.sh);
    s.ny = false;
  }
  sparaLasset();
  varld.last.forEach((s, i) => { s.rad = minBil.lass[i]; });
  satsat = varld.last.slice();
  sparaAllt();
  trick = [];
  luft = steg = null;
  racer = tomTid = 0;
  varld.platsen = undefined;
  ljud.tuta();
  ljud.musikStyrka(0.6);
  byt("kor");
}

function damm(x, y, n) {
  for (let i = 0; i < n; i++) partiklar.push({ x, y, vx: (Math.random() - 0.3) * 6, vy: Math.random() * 5, liv: 0.5 + Math.random() * 0.5, farg: ["#e9dcc4", "#c9b79a", "#ffffff"][i % 3], r: 0.08 + Math.random() * 0.12 });
}

function tappade(sak) {
  const p = sak.kropp.getPosition();
  small(sak.typ, p.x, p.y, Math.min(1, 0.45 + Math.abs(varld.fart) / 16));
  if (lage === "stopp") {
    // Ramlar en ny sak i marken får man ta en annan i stället
    if (sak.ny) kvarAttLasta++;
    else { tillSecondhand(sak); sparaLasset(); sparaAllt(); }
    return;
  }
  if (langsamt <= -2) langsamt = 0.45;
  skyltar.push({ text: "−" + sak.varde, farg: "#ff7a59", x: p.x, y: p.y + 0.6, liv: 1.4 });
  const i = minBil.lass.indexOf(sak.rad);
  if (i >= 0) minBil.lass.splice(i, 1);
  tillSecondhand(sak);
  sparaAllt();
  // Ett trick räknas bara om allt ligger kvar efteråt
  for (const q of trick) if (q.vantar > 0) { q.vantar = 0; q.misslyckat = true; }
}

function gjortTrick(typ, text_, mynt_) {
  const n = varld.last.length;
  if (!n) return;
  // Ju mer man har på taket, desto mer är tricket värt
  const q = { typ, text: text_, mynt: mynt_ * (1 + Math.floor(n / 4)), vantar: INSTALLNINGAR.trick.lugn };
  trick.push(q);
  skyltar.push({ text: text_, farg: "#ffffff", bil: true, y: varld.hojd + 1.9, liv: 1.3 });
}

function kollaTrick(dt) {
  const T = INSTALLNINGAR.trick, [bak, fram] = varld.hjulIMarken;
  for (const q of trick) {
    if (q.vantar > 0 && (q.vantar -= dt) <= 0) {
      q.klart = true;
      ljud.pling(4);
      ljud.pling(6);
      skyltar.push({ text: "+" + q.mynt, farg: "#ffcf3f", bil: true, y: varld.hojd + 1.6, liv: 1.2 });
    }
  }
  if (!bak && !fram) {
    if (!luft) luft = { tid: 0, x: varld.x };
    if (luft.tid < 0.16 && luft.tid + dt >= 0.16) ljud.spela("vissla");
    luft.tid += dt;
  } else if (luft) {
    const m = varld.x - luft.x;
    if (luft.tid > 0.2) { ljud.spela("boing", Math.min(1, luft.tid * 1.6)); damm(varld.x - 1, vag.hojd(varld.x - 1), 8); }
    if (luft.tid > T.hopp) gjortTrick("hopp", t("Hopp", "Jump") + " " + Math.round(m) + " m", 1 + Math.floor((luft.tid - T.hopp) / 0.25));
    luft = null;
  }
  if (bak && !fram && varld.fart > 1) {
    steg = (steg || 0) + dt;
  } else {
    if (steg > T.stegring && fram) gjortTrick("stegring", t("Stegring", "Wheelie"), 2);
    steg = null;
  }
  racer = varld.fart > T.racerfart ? racer + dt : 0;
  if (racer > 3) { gjortTrick("racer", t("Racerfart", "Top speed"), 2); racer = -4; }
}

// ---- Framme -----------------------------------------------------------
function raknaKlart() {
  const kvar = varld.last, klara = trick.filter((q) => q.klart || (q.vantar > 0 && !q.misslyckat));
  const vinst = kvar.length ? summa(kvar) + klara.reduce((a, q) => a + q.mynt, 0) : 0;
  resultat = {
    satsat: satsat.map((s) => ({ typ: s.typ, varde: s.varde, kvar: kvar.includes(s) })),
    trick: kvar.length ? trick.filter((q) => klara.includes(q)) : [],
    missade: kvar.length ? trick.length - klara.length : trick.length,
    vinst,
  };
  sparaLasset();
  if (kvar.length) {
    minBil.resor++;
    // Det som klarade resan blir värt ett mynt mer
    for (const q of minBil.lass) q[4]++;
  } else minBil.resor = 0;
  resultat.resor = minBil.resor;
  mynt += vinst;
  resultat.rekord = Spelare.resultat(vinst);
  sparaAllt();
  Spelare.synka();
  if (kvar.length) ljud.fanfar(); else ljud.trist();
  visaKvitto();
}

// Bilen som en liten bild, till spelarvalet
function bilbild(bil) {
  const d = document.createElement("canvas");
  d.width = 200;
  d.height = 124;
  const k = d.getContext("2d"), c0 = c;
  k.translate(100, 112);
  k.scale(40, -40);
  rityta(k);
  ritaHjul(-BIL.axel, BIL.hjul, 0);
  ritaHjul(BIL.axel, BIL.hjul, 0);
  k.translate(0, 0.68);
  ritaKaross(INSTALLNINGAR.farger[bil.farg], 0, 0, bil.racke * 0.08);
  rityta(c0);
  return d;
}

function prylbild(typ) {
  const d = document.createElement("canvas");
  d.width = 100;
  d.height = 84;
  const k = d.getContext("2d"), m = SAKER[typ], s = Math.min(84 / m.b, 70 / m.h), c0 = c;
  k.translate(50, 42);
  k.scale(s, -s);
  rityta(k);
  RITA[typ]();
  rityta(c0);
  return d;
}

function visaKvitto() {
  const r = resultat, box = $("kvittorader");
  box.textContent = "";
  $("kvittotitel").innerHTML = r.resor ? ikon("malflagga") + " " + t("Resa ", "Trip ") + r.resor : ikon("krasch") + " " + t("Allt rasade", "All gone");
  const nyRad = (vad, tal, klass) => {
    const el = document.createElement("div");
    el.className = "rad " + (klass || "");
    const a = document.createElement("span"), b = document.createElement("b");
    a.textContent = vad;
    b.textContent = tal;
    el.append(a, b);
    box.append(el);
    return b;
  };
  const fram = r.satsat.filter((s) => s.kvar), bort = r.satsat.filter((s) => !s.kvar);
  nyRad(t("Satsade", "Staked"), summa(r.satsat));
  const prylar = document.createElement("div");
  prylar.className = "prylar";
  for (const s of [...fram, ...bort]) {
    const el = document.createElement("div");
    el.className = "pryl" + (s.kvar ? "" : " tappad");
    el.append(prylbild(s.typ), document.createTextNode(s.varde));
    prylar.append(el);
  }
  box.append(prylar);
  if (bort.length) nyRad(t("Tappade på vägen", "Lost on the way"), "−" + summa(bort), "borta");
  nyRad(t("Kom fram", "Delivered"), "+" + summa(fram), "plus");
  // Samma sorts trick på en rad
  for (const typ of ["hopp", "stegring", "racer", "kross"]) {
    const l = r.trick.filter((q) => q.typ === typ);
    if (!l.length) continue;
    const bast = typ === "hopp" ? l.map((q) => q.text).sort((a, b) => parseInt(b.match(/\d+/)) - parseInt(a.match(/\d+/)))[0] : l[0].text;
    nyRad(bast + (l.length > 1 ? " ×" + l.length : ""), "+" + l.reduce((a, q) => a + q.mynt, 0), "plus");
  }
  if (r.missade) nyRad(t("Trick där något trillade av", "Tricks that lost cargo") + " ×" + r.missade, "0", "borta");
  if (r.rekord.nytt) nyRad(t("Nytt rekord!", "New record!"), r.rekord.plats ? t("Plats ", "Place ") + r.rekord.plats : "", "plus");
  const b = nyRad(t("Du tjänade", "You earned"), "0", "summa");
  // Räkna upp slutsumman
  let n = 0;
  const hopp = Math.max(1, Math.ceil(r.vinst / 18));
  const tick = setInterval(() => {
    n = Math.min(r.vinst, n + hopp);
    b.textContent = "+" + n;
    if (r.vinst) ljud.pling(Math.floor(n / hopp) % 11);
    if (n >= r.vinst) clearInterval(tick);
  }, 70);
  $("kvitto").hidden = false;
  $("kvittoOk").onclick = () => { clearInterval(tick); $("kvitto").hidden = true; inPaRastplatsen(); };
}

// ---- Verkstaden -------------------------------------------------------
function visaVerkstad() {
  const box = $("delar");
  box.textContent = "";
  $("verkstadstitel").innerHTML = ikon("verkstad") + " " + mynt + " " + t("mynt", "coins");
  for (const [namn, u] of Object.entries(INSTALLNINGAR.uppgraderingar)) {
    const n = minBil[namn], pris = INSTALLNINGAR.priser[n];
    const el = document.createElement("div");
    el.className = "del";
    const a = document.createElement("span");
    a.innerHTML = ikon(u.ikon) + " " + u.namn;
    const kop = document.createElement("button");
    kop.type = "button";
    kop.className = "menyknapp kop";
    kop.textContent = pris ? pris + " " + t("mynt", "coins") : "MAX";
    kop.disabled = !pris || pris > mynt;
    kop.onclick = () => { mynt -= pris; minBil[namn]++; sparaAllt(); ljud.fanfar(); visaVerkstad(); };
    const st = document.createElement("div");
    st.className = "steg";
    for (let i = 0; i < INSTALLNINGAR.priser.length; i++) { const p = document.createElement("i"); if (i < n) p.className = "pa"; st.append(p); }
    el.append(a, kop, st);
    box.append(el);
  }
  const f = $("farger");
  f.textContent = "";
  INSTALLNINGAR.farger.forEach((farg, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.style.background = farg;
    el.setAttribute("aria-label", t("Färg ", "Colour ") + (i + 1));
    if (i === minBil.farg) el.className = "vald";
    el.onclick = () => { minBil.farg = i; sparaAllt(); visaVerkstad(); };
    f.append(el);
  });
  $("verkstad").hidden = false;
}
$("verkstadKlar").addEventListener("click", () => {
  $("verkstad").hidden = true;
  // Bygg om bilen med de nya delarna, med samma lass på taket
  sparaLasset();
  byggVarlden();
  sparaAllt();
});

// ---------------------------------------------------------------------
//  Varje bild
// ---------------------------------------------------------------------
function uppdatera(dt) {
  klocka += dt;
  lageTid += dt;
  skak = Math.max(0, skak - dt);
  langsamt -= dt;
  partiklar = partiklar.filter((p) => (p.liv -= dt) > 0);
  for (const p of partiklar) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 12 * dt; }
  skyltar = skyltar.filter((p) => (p.liv -= dt) > 0);
  for (const p of skyltar) p.y += dt * 0.9;
  uppdateraSkarvor(dt);
  if (lage === "byta") return;

  varld.gasar = lage === "kor" && gasar();
  const bromsadeNyss = varld.bromsar;
  varld.bromsar = lage === "kor" && bromsar();
  if (varld.bromsar && !bromsadeNyss && varld.fart > 4) ljud.skrik();
  varld.parkerad = lage !== "kor";
  varld.steg(dt);
  let duns = 0;
  for (const h of varld.handelser) {
    if (h.typ === "duns") { if (!h.sak.tappad) duns = Math.max(duns, h.kraft); } else tappade(h.sak);
  }
  varld.handelser.length = 0;
  if (duns > 5) ljud.duns(duns);


  if (lage === "stopp") {
    for (const s of varld.saker.slice()) if (s.tappad && varld.tid - s.tappadTid > 0.7) varld.taBort(s);
  } else if (lage === "kor") {
    ljud.brum(varld.gas, varld.fart);
    kollaTrick(dt);
    krossa();
    if (!varld.last.length) tomTid += dt;
    if (tomTid > 1.2) { ljud.tystMotor(); byt("framme"); raknaKlart(); }
    else if (varld.x > vag.mal) { ljud.tystMotor(); plingat = 0; byt("framme"); }
  } else if (lage === "framme" && $("kvitto").hidden && Math.abs(varld.fart) < 0.1 && lageTid > 0.8 + plingat * 0.16) {
    const last = varld.last;
    if (plingat < last.length) { last[plingat].blink = klocka; ljud.pling(plingat++); } else raknaKlart();
  }

  // Kameran
  const korande = lage !== "stopp";
  const hojd = lage === "kor" ? Math.max(0, varld.hojd - 3) : Math.max(0, varld.hojd - 2);
  const mal = korande
    ? { s: Math.min(W / (9.6 + Math.abs(varld.fart) * 0.35), H / (15 + hojd)), fx: 0.5 - Math.min(0.2, 130 / W), fy: 0.66 }
    : { s: Math.min(W / 7.5, H / (13 + hojd * 1.6)), fx: 0.5, fy: 0.72 };
  const k = 1 - Math.exp(-dt * 2.5);
  kam.s += (mal.s - kam.s) * k;
  kam.fx += (mal.fx - kam.fx) * k;
  kam.fy += (mal.fy - kam.fy) * k;
  kam.x = varld.x;
  kam.y += (varld.kaross.getPosition().y - 0.95 - kam.y) * (1 - Math.exp(-dt * 7));
}

// ---- Lassen man kan byta till -----------------------------------------
function rutnat() {
  const kol = Math.max(2, Math.min(4, Math.floor(W / 200))), b = Math.min(W / kol, 280), h = 236;
  const x0 = (W - b * kol) / 2, y0 = topp + 96;
  rullaMax = Math.max(0, y0 + Math.ceil((lassen.length + 1) / kol) * h + botten + 20 - H);
  // Först ditt eget lass, som man trycker på för att behålla det
  const mitt = { namn: mittNamn, resor: minBil.resor, farg: minBil.farg, lass: minBil.lass, mitt: true };
  return [mitt, ...lassen].map((l, i) => ({ l, i: i - 1, x: x0 + (i % kol) * b, y: y0 + Math.floor(i / kol) * h - rulla, b, h }));
}

// ---------------------------------------------------------------------
//  Fingret. Man drar en sak från hyllan till taket. Saken hänger en bit
//  ovanför fingret, så att man ser den. Ett kort tryck på en sak i
//  hyllan vrider den ett kvarts varv.
// ---------------------------------------------------------------------
let finger = null, tangentGas = false, tangentBroms = false;
const pedaler = new Map();   // Vilket finger som står på vilken pedal
const nere = (vilken) => [...pedaler.values()].includes(vilken);
function gasar() { return tangentGas || nere("gas"); }
function bromsar() { return tangentBroms || nere("broms"); }
function slappAllt() { tangentGas = tangentBroms = false; pedaler.clear(); }
const traff = (e, k, extra) => Math.hypot(e.clientX - k.x, e.clientY - k.y) < k.r + (extra || 0);

// Ljudet får bara starta när man rör skärmen, och iPhone kräver att fingret lyfts
for (const typ of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(typ, () => ljud.start(), { capture: true });

duk.addEventListener("pointerdown", (e) => {
  if (pausad) return;
  // Under körningen är vänster halva broms och höger halva gas
  if (lage === "kor") { pedaler.set(e.pointerId, e.clientX < W / 2 ? "broms" : "gas"); return; }
  if (finger) return;
  finger = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, rort: 0, rulla0: rulla };
  try { duk.setPointerCapture(e.pointerId); } catch (fel) { /* Testverktyg har inga riktiga fingrar */ }
  if (lage !== "stopp") return;
  if (kanKora() && traff(e, pedal("gas"), 14)) { finger = null; kor(); pedaler.set(e.pointerId, "gas"); return; }
  if (kvarAttLasta > 0) finger.plats = hyllplatser().find((q) => q.h && traff(e, { x: q.x, y: q.y + 8, r: q.r }, 6));
});

const OVANFOR = 46;   // Så många bildpunkter ovanför fingret hänger saken
function varFingret() {
  const x = varld.x + (finger.x - skarmX(varld.x)) / kam.s, y = (skarmY(0) - finger.y + OVANFOR) / kam.s;
  return [Math.max(varld.x - 3.6, Math.min(varld.x + 3.6, x)), Math.max(0.7, y)];
}

duk.addEventListener("pointermove", (e) => {
  if (!finger || finger.id !== e.pointerId) return;
  finger.x = e.clientX;
  finger.y = e.clientY;
  finger.rort = Math.max(finger.rort, Math.hypot(finger.x - finger.x0, finger.y - finger.y0));
  if (lage === "byta") rulla = Math.max(0, Math.min(rullaMax, finger.rulla0 - (finger.y - finger.y0)));
  else if (lage === "stopp" && varld.hallen) varld.flytta(...varFingret());
  else if (lage === "stopp" && finger.plats && finger.rort > 10) {
    // Lyft ner saken från hyllan
    const { h, i } = finger.plats, [x, y] = varFingret();
    const sak = varld.laggTill(h.typ, x, y, h.vinkel);
    Object.assign(sak, { varde: h.varde, sh: h.sh, agare: h.sh && h.sh.namn, ny: true, hyllsak: h });
    varld.hall(sak, x, y);
    hylla[i] = null;
    kvarAttLasta--;
  }
});

function slapptFinger(e) {
  pedaler.delete(e.pointerId);
  if (!finger || finger.id !== e.pointerId) return;
  const f = finger;
  finger = null;
  if (pausad) return;
  const tryck = f.rort < 10 && e.type === "pointerup";
  if (lage === "byta") {
    if (!tryck) return;
    const r = f.y > topp + 84 && rutnat().find((q) => f.x > q.x && f.x < q.x + q.b && f.y > q.y && f.y < q.y + q.h);
    if (r && r.i >= 0) bytLass(r.i); else byt("stopp");
  } else if (lage === "stopp" && varld.hallen) {
    const sak = varld.hallen, { i, h } = f.plats || { i: hylla.indexOf(null), h: sak.hyllsak };
    if (f.y < topp + 185) {
      // Tillbaka på hyllan
      varld.taBort(sak);
      hylla[i] = h;
      kvarAttLasta++;
    } else {
      varld.slapp();
      hylla[i] = nySak();
      kan = true;
      skriv("kan", true);

    }
  } else if (lage === "stopp" && tryck) {
    const k = knappLage();
    if (f.plats) { f.plats.h.vinkel -= Math.PI / 2; ljud.spela("bonk", 0.4, 1.5); }
    else if (traff(e, k.verkstad, 6)) visaVerkstad();
    else if (traff(e, k.byta, 6)) { sparaLasset(); rulla = 0; byt("byta"); }
  }
}
duk.addEventListener("pointerup", slapptFinger);
duk.addEventListener("pointercancel", slapptFinger);
duk.addEventListener("wheel", (e) => { if (lage === "byta") rulla = Math.max(0, Math.min(rullaMax, rulla + e.deltaY)); }, { passive: true });
document.addEventListener("contextmenu", (e) => e.preventDefault());

const GASTANGENTER = [" ", "ArrowRight", "ArrowUp"], BROMSTANGENTER = ["ArrowLeft", "ArrowDown"];
const rutaUppe = () => !$("kvitto").hidden || !$("verkstad").hidden || !$("vem").hidden || !$("kodruta").hidden;
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || rutaUppe()) return;
  if (e.key === "Escape" || e.key === "p" || e.key === "P") { satPaus(!pausad); return; }
  if (BROMSTANGENTER.includes(e.key) && !pausad) { e.preventDefault(); tangentBroms = true; return; }
  if (!GASTANGENTER.includes(e.key) || e.repeat || pausad || e.target.tagName === "BUTTON") return;
  e.preventDefault();
  if (kanKora() && !varld.hallen) kor();
  tangentGas = true;
});
window.addEventListener("keyup", (e) => { if (GASTANGENTER.includes(e.key)) tangentGas = false; if (BROMSTANGENTER.includes(e.key)) tangentBroms = false; });

// ---- Paus och knappar -------------------------------------------------
function satPaus(pa) {
  if (lage !== "kor") pa = false;
  pausad = pa;
  slappAllt();
  $("pausmeny").hidden = !pa;
  if (pa) ljud.tystMotor();
  visaKnappar();
}
$("paus").addEventListener("click", () => satPaus(true));
$("fortsatt").addEventListener("click", () => satPaus(false));
$("hogtalare").addEventListener("click", () => {
  ljud.satt(!ljudPa);
  if (ljudPa) ljud.tuta();
  visaKnappar();
});
// Ger man upp är det man har tappat redan borta, och man får inga mynt för resan
$("lamna").addEventListener("click", () => { satPaus(false); inPaRastplatsen(); });
$("namn").addEventListener("click", () => Spelare.visa());
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { satPaus(true); Spelare.synka(); }
  ljud.vila(document.hidden);
});
$("musikKnapp").addEventListener("click", () => { ljud.sattMusik(!ljud.musikPa); visaKnappar(); });
window.addEventListener("blur", slappAllt);

// ---- Klockan ------------------------------------------------------------
let forra = 0, rest = 0;
function bild(nu) {
  requestAnimationFrame(bild);
  const d = Math.min(0.06, (nu - forra) / 1000 || 0);
  forra = nu;
  if (!pausad) {
    rest += d * (langsamt > 0 ? 0.4 : 1);
    while (rest >= DT) { uppdatera(DT); rest -= DT; }
  }
  rita();
}
// Någon annan spelar nu: byt till den personens bil, mynt och namn
function bytSpelare() {
  ({ minBil, mynt } = Spelare.data());
  mittNamn = Spelare.namn();
  inPaRastplatsen();
}
Spelare.narByte(bytSpelare);
bytSpelare();
Spelare.visa();
requestAnimationFrame(bild);
