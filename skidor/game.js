// =====================================================================
//  DET GÅR UTFÖR MED MORFAR
//
//  Morfar från Bajsbyn har åkt på skidsemester. Man står som åskådare
//  och ser backen framifrån: Morfar kommer uppifrån och åker nedåt på
//  skärmen. Han åker av sig själv. Det enda man styr är höger och
//  vänster, med spaken nere till vänster (eller piltangenterna, eller
//  vänster spak på Xbox-kontrollen).
//
//  Rakt ner går fortast. En skarp sväng bromsar.
//
//  Det finns fyra backar, i samma färger som riktiga pister, och en
//  oändlig backe som öppnas när man har klarat de andra:
//    🟢 Barnbacken    – plocka guldbajsarna som Morfar har tappat
//    🔵 Slalombacken  – åk mellan portarna, flera i rad ger en serie
//    🔴 Hoppbacken    – hopp, snurrar, stenar och is
//    ⚫ Skogsbacken   – allt på en gång, och bara tre vurpor
//
//  Texter skrivs som t("svenska", "English"), så finns spelet på båda
//  språken. Se sprak.js.
//
//  Börja med att ändra i INSTALLNINGAR och BANOR här nedanför.
// =====================================================================

const INSTALLNINGAR = {
  poang: {
    bajs: 10,           // En guldbajs
    diamant: 50,        // En diamantbajs (ligger lite vid sidan av vägen)
    port: 50,           // En port, gånger serien
    maxSerie: 5,        // Så hög kan serien bli (×5)
    hoppMin: 20,        // Ett hopp i låg fart
    hoppMax: 100,       // Ett hopp i full fart
    varv: 100,          // Varje varv man snurrar i luften
    naraOgat: 15,       // Tätt förbi ett hinder utan att krocka (bara svåra backar)
    tidsbonus: 300,     // Mest man kan få för en snabb tid
  },
  stjarnor: [0.4, 0.68], // Så stor del av backens poäng som krävs för 2 och 3 stjärnor
  vurpor: 3,             // Så många vurpor tål Morfar i Skogsbacken och Oändliga backen
  svangBroms: 0.5,       // Hur mycket en full sväng bromsar (0 = inte alls, 1 = helt stopp)
  sidfart: 0.95,         // Hur fort det går i sidled vid full sväng, jämfört med farten nedåt
  dodzon: 0.2,           // Så lite får spaken på handkontrollen röra sig utan att det räknas
  ljud: true,
  musik: true,             // Den sportiga trudelutten (noterna finns i MUSIK längre ner)
};

// Backarna. Allt mäts i "enheter": en enhet är ungefär så bred som Morfar.
//   langd      hur lång backen är
//   halvbredd  från mitten ut till skogskanten
//   fart       farten rakt ner (enheter per sekund)
//   steg       hur långt det är mellan svängarna
//   sving      hur långt ut åt sidorna vägen svänger
//   hinder     hur många hinder per 10 enheter, och hinderTyper vilka de är
//   fri        så nära vägen får ett hinder stå
//   portar, hopp, is, diamant, pistmaskin, akare: hur vanligt det är (0–1 per sväng)
const BANOR = [
  {
    id: "gron", farg: "#1f9d55", tecken: "1",
    namn: t("Barnbacken", "The Bunny Slope"),
    om: t("Plocka guldbajsarna som Morfar har tappat.", "Pick up the golden poops Grandpa dropped."),
    langd: 240, halvbredd: 9, fart: 5.5, steg: 22, sving: 4.5,
    hinder: 0.9, hinderTyper: ["gran", "gran", "snogubbe"], fri: 2.6,
    diamant: 0.15,
  },
  {
    id: "bla", farg: "#1f6fd0", tecken: "2",
    namn: t("Slalombacken", "The Slalom Slope"),
    om: t("Åk mellan pinnarna. Flera portar i rad ger en serie.", "Ski between the poles. Gates in a row build a streak."),
    langd: 300, halvbredd: 8.5, fart: 7, steg: 21, sving: 5,
    hinder: 0.8, hinderTyper: ["gran", "gran", "sten"], fri: 2.5,
    portar: true, portbredd: 4.4, diamant: 0.15, tidsbonus: true,
  },
  {
    id: "rod", farg: "#d8342b", tecken: "3",
    namn: t("Hoppbacken", "The Jump Slope"),
    om: t("Sväng i luften för att snurra. Släpp spaken innan du landar!", "Steer in the air to spin. Let go of the stick before you land!"),
    langd: 340, halvbredd: 8.5, fart: 8.5, steg: 24, sving: 4.5,
    hinder: 1.3, hinderTyper: ["sten", "stubbe", "gran"], fri: 2.3,
    hopp: 0.6, is: 0.5, diamant: 0.2, tidsbonus: true,
  },
  {
    id: "svart", farg: "#1b1f24", tecken: "4",
    namn: t("Skogsbacken", "The Forest Slope"),
    om: t("Smalt och snabbt. Morfar tål bara tre vurpor.", "Narrow and fast. Grandpa can only take three tumbles."),
    langd: 400, halvbredd: 6.5, fart: 9.5, steg: 22, sving: 3.6,
    hinder: 2.4, hinderTyper: ["gran", "gran", "gran", "sten", "stubbe"], fri: 1.9,
    portar: true, portbredd: 3.4, hopp: 0.35, back: true, is: 0.3, diamant: 0.25,
    pistmaskin: 0.22, akare: 0.3, snofall: true, liv: true, naraOgat: true, fartbonus: true, tidsbonus: true,
  },
  {
    id: "oandlig", farg: "#7a5c99", tecken: "∞", oandlig: true,
    namn: t("Oändliga backen", "The Endless Slope"),
    om: t("Det går fortare och fortare. Hur långt orkar Morfar?", "It gets faster and faster. How far can Grandpa go?"),
    langd: Infinity, halvbredd: 7.5, fart: 6.5, fartOkning: 0.3, fartMax: 13, steg: 22, sving: 4,
    hinder: 2, hinderTyper: ["gran", "gran", "sten", "stubbe", "snogubbe"], fri: 2.1,
    portar: true, portbredd: 3.8, hopp: 0.35, back: true, is: 0.25, diamant: 0.2,
    pistmaskin: 0.15, akare: 0.25, liv: true, naraOgat: true,
  },
];

// Det Morfar säger. Barnen hör en glad morfar, de vuxna hör resten.
const REPLIKER = {
  vurpa: [
    t("Aj, höften!", "Ow, my hip!"),
    t("Det där kändes i knäna.", "I felt that in my knees."),
    t("Jag vilade bara lite.", "Just having a little rest."),
    t("Så gjorde vi på 70-talet.", "That's how we did it in the 70s."),
  ],
  mal: [
    t("Nu är det afterski!", "Time for après-ski!"),
    t("Det går utför, men fort går det.", "I'm going downhill, but at least it's quick."),
    t("En varm choklad, tack. Med grädde.", "A hot chocolate, please. With cream."),
    t("Säg inget till mormor.", "Don't tell Grandma."),
  ],
  slut: [
    t("Vi tar liften ner.", "Let's take the lift down."),
    t("Sista åket var ett åk för mycket.", "The last run was one run too many."),
    t("Ring pjäxuthyrningen. Jag är klar.", "Call the ski rental. I'm done."),
  ],
};

// ---------------------------------------------------------------------
//  Härifrån och ner är själva spelet.
//
//  x är i sidled (0 är mitt i backen), y är hur långt ner i backen man
//  har kommit. Variabeln u säger hur många pixlar en enhet är.
// ---------------------------------------------------------------------

const P = INSTALLNINGAR.poang;
const canvas = document.getElementById("spel");
const ctx = canvas.getContext("2d");
const hemKnapp = document.getElementById("hem");
const pausKnapp = document.getElementById("paus");
const pausmeny = document.getElementById("pausmeny");
const musikKnapp = document.getElementById("musikKnapp");
const joystick = document.getElementById("joystick");
const pinne = document.getElementById("pinne");
const TYPSNITT = 'ui-rounded, system-ui, -apple-system, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
const harTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
const VARV = Math.PI * 2;

let bredd = 0;
let hojd = 0;
let u = 0;          // Pixlar per enhet
let morfarSkarmY = 0; // Var på skärmen Morfar är, i pixlar uppifrån
let marginal = { topp: 0, vanster: 0, hoger: 0, botten: 0 };

// Hur skarpt spelet ritas. Hinner enheten inte med sänks det av sig självt.
let pixelSkala = Math.min(window.devicePixelRatio || 1, 2);
let bildtider = [];
const emojiMinne = new Map();

let lage = "meny";  // "meny", "nedrakning", "spelar", "paus", "mal" eller "slut"
let fore = "spelar"; // Läget man var i före pausen
let banIndex = 0;
let bana = BANOR[0];
let varld = null;   // Backen som den är byggd just nu
let morfar = nyMorfar();
let demo = true;    // I menyn åker Morfar av sig själv i bakgrunden
let kameraX = 0;
let klocka = 0;     // Går alltid
let speltid = 0;    // Tiden i backen
let tidSedan = 0;   // Tid sedan läget byttes
let poang = 0;
let serie = 1;
let vurpor = 0;
let antalPortar = 0;
let klaradePortar = 0;
let resultat = null; // Det som visas i mål
let texter = [];    // Poängtexter som flyger upp
let flingor = [];   // Snö som sprutar
let replik = null;  // Det Morfar säger just nu
let sparat = lasSparat();

function nyMorfar() {
  return {
    x: 0, y: 0,
    styr: 0,        // -1 = fullt vänster, 1 = fullt höger (mjukt)
    fart: 0,
    luft: null,     // { t, langd, snurr } när han flyger
    vurpa: 0,       // Tid kvar som han ligger och snurrar
    skydd: 0,       // Tid kvar som han inte kan krocka igen
    paIs: false,
    spar: [],       // Skidspåret efter honom
  };
}

// ---------- Skärmstorlek ----------

function lasMarginal(namn) {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(namn)) || 0;
}

function anpassaStorlek() {
  marginal = {
    topp: lasMarginal("--sakert-topp"),
    vanster: lasMarginal("--sakert-vanster"),
    hoger: lasMarginal("--sakert-hoger"),
    botten: lasMarginal("--sakert-botten"),
  };
  bredd = window.innerWidth;
  hojd = window.innerHeight;
  canvas.width = Math.round(bredd * pixelSkala);
  canvas.height = Math.round(hojd * pixelSkala);
  canvas.style.width = bredd + "px";
  canvas.style.height = hojd + "px";
  ctx.setTransform(pixelSkala, 0, 0, pixelSkala, 0, 0);
  u = Math.max(22, Math.min(hojd / 19, bredd / 11));
  morfarSkarmY = marginal.topp + Math.max(hojd * 0.24, 110);
  emojiMinne.clear();
}

// Mäter hur snabbt bilderna ritas. Går det för långsamt ritar vi med färre pixlar.
function kollaFart(dt) {
  if (lage !== "spelar" || pixelSkala <= 1) return;
  bildtider.push(dt);
  if (bildtider.length < 60) return;
  const snitt = bildtider.reduce((summa, v) => summa + v, 0) / bildtider.length;
  bildtider = [];
  if (snitt > 0.024) {
    pixelSkala = Math.max(1, pixelSkala - 0.5);
    anpassaStorlek();
  }
}

window.addEventListener("resize", anpassaStorlek);
anpassaStorlek();

function skarmX(x) {
  return bredd / 2 + (x - kameraX) * u;
}

function skarmY(y) {
  return morfarSkarmY + (y - morfar.y) * u;
}

// ---------- Slump som blir likadan varje gång ----------
//
//  Varje backe byggs med ett eget "frö". Därför ser Barnbacken likadan ut
//  varje gång man åker den, så att man kan lära sig den.

function slumpare(fro) {
  let a = fro >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let v = a;
    v = Math.imul(v ^ (v >>> 15), v | 1);
    v ^= v + Math.imul(v ^ (v >>> 7), v | 61);
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}

// Ett tal mellan 0 och 1 som alltid blir samma för samma n (till snön och kantgranarna)
function hack(n) {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
}

function begransa(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function valjSlump(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// ---------- Bygga backen ----------
//
//  Först läggs en väg ut: punkter som svänger höger och vänster ner genom
//  backen. Portar, hopp och guldbajsar läggs på vägen. Hindren läggs en
//  bit ifrån den. Då går backen alltid att klara.

function nyVarld(b, fro) {
  const v = {
    bana: b,
    slump: slumpare(fro),
    punkter: [{ x: 0, y: 0 }],
    saker: [],     // Allt som står stilla, i ordning uppifrån och ner
    rorliga: [],   // Pistmaskiner och andra åkare
    max: 0,        // Så många poäng som går att få (till stjärnorna)
    portar: 0,
    sida: 1,
    klar: false,
  };
  v.sida = v.slump() < 0.5 ? -1 : 1;
  v.saker.push({ typ: "start", x: 0, y: 0 });
  return v;
}

// Bygger vidare tills backen räcker till y = till
function byggTill(v, till) {
  const b = v.bana;
  while (!v.klar && v.punkter[v.punkter.length - 1].y < till) {
    const a = v.punkter[v.punkter.length - 1];
    let y = a.y + (a.y === 0 ? 16 : b.steg * (0.85 + 0.3 * v.slump()));
    let ny;
    if (y > b.langd - 14) {
      ny = { x: 0, y: b.langd, sist: true };
      v.klar = true;
    } else {
      ny = { x: v.sida * b.sving * (0.5 + 0.5 * v.slump()), y };
      v.sida = -v.sida;
    }
    v.punkter.push(ny);
    byggBit(v, a, ny);
  }
}

// Var vägen går vid y (mjuk kurva mellan punkterna)
function vag(v, y) {
  const p = v.punkter;
  for (let i = p.length - 1; i > 0; i--) {
    if (y >= p[i - 1].y) {
      const del = begransa((y - p[i - 1].y) / (p[i].y - p[i - 1].y), 0, 1);
      const mjuk = (1 - Math.cos(del * Math.PI)) / 2;
      return p[i - 1].x + (p[i].x - p[i - 1].x) * mjuk;
    }
  }
  return p[0].x;
}

function byggBit(v, a, b) {
  const ban = v.bana;
  const slump = v.slump;
  const hb = ban.halvbredd;
  const langd = b.y - a.y;
  const svarare = ban.oandlig ? 0.4 + 0.9 * Math.min(1, a.y / 1200) : 1; // Oändliga backen blir tätare och tätare
  const nya = [];
  let hopp = null;

  // En port i slutet av biten
  if (ban.portar && !b.sist) {
    v.portar++;
    nya.push({ typ: "port", x: b.x, y: b.y, bredd: ban.portbredd, rod: v.portar % 2 === 1, klar: 0 });
    v.max += P.port * Math.min(v.portar, P.maxSerie);
  }

  // Ett hopp eller en isfläck mitt i biten
  if (a.y > 0 && !b.sist && slump() < (ban.hopp || 0)) {
    const y = a.y + langd * 0.45;
    hopp = { typ: "hopp", x: vag(v, y), y, bredd: 3.4 };
    if (ban.back && slump() < 0.4) {
      hopp.bredd = 5.5; // Över bäcken måste man hoppa
      nya.push({ typ: "back", x: 0, y: y + 2.4, hojd: 1.1 });
    } else if (slump() < 0.6) {
      nya.push({ typ: "sten", x: hopp.x + (slump() - 0.5) * 1.5, y: y + 2.2, r: 0.6 });
    }
    nya.push(hopp);
    v.max += P.hoppMax + P.varv;
  } else if (a.y > 0 && !b.sist && slump() < (ban.is || 0)) {
    const y = a.y + langd * (0.3 + 0.4 * slump());
    nya.push({ typ: "is", x: vag(v, y), y, rx: 2.3, ry: 3 });
  }

  // Guldbajsar längs vägen
  const antal = Math.max(1, Math.floor(langd / 5));
  for (let i = 0; i < antal; i++) {
    const y = a.y + (i + 0.5) * langd / antal;
    if (y < 6 || y > ban.langd - 4) continue;
    nya.push({ typ: "bajs", x: vag(v, y), y, r: 1.1 });
    v.max += P.bajs;
  }
  // En diamantbajs en bit vid sidan av vägen
  if (a.y > 0 && slump() < (ban.diamant || 0)) {
    const y = a.y + langd * (0.2 + 0.6 * slump());
    const vx = vag(v, y);
    const x = begransa(vx + (vx > 0 ? -1 : 1) * 3.2, -hb + 1, hb - 1);
    nya.push({ typ: "diamant", x, y, r: 1.1 });
    v.max += P.diamant * 0.5; // Svår att ta, så den räknas bara till hälften
  }

  // Hinder, en bit från vägen
  const forsok = langd / 10 * ban.hinder * svarare;
  const antalHinder = Math.floor(forsok) + (slump() < forsok % 1 ? 1 : 0);
  for (let i = 0; i < antalHinder; i++) {
    const y = a.y + slump() * langd;
    const x = (slump() * 2 - 1) * (hb - 0.6);
    const typ = ban.hinderTyper[Math.floor(slump() * ban.hinderTyper.length)];
    if (y < 10 || y > ban.langd - 6) continue;
    if (Math.abs(x - vag(v, y)) < ban.fri) continue;
    if (hopp && y > hopp.y - 3 && y < hopp.y + 8 && Math.abs(x - hopp.x) < 3.8) continue;
    nya.push({ typ, x, y, r: typ === "gran" ? 0.5 : typ === "stubbe" ? 0.45 : 0.6, storlek: 0.85 + slump() * 0.4 });
  }

  // Pistmaskiner som korsar backen, och andra åkare
  if (a.y > 20 && !b.sist && slump() < (ban.pistmaskin || 0) * svarare) {
    v.rorliga.push({ typ: "pistmaskin", x: (slump() < 0.5 ? -1 : 1) * (hb - 1.6), y: a.y + langd * 0.75, r: 1.2, riktning: 1, fart: 2.6 });
  }
  if (a.y > 20 && !b.sist && slump() < (ban.akare || 0) * svarare) {
    v.rorliga.push({ typ: "akare", x0: (slump() * 2 - 1) * (hb - 2.5), x: 0, y: a.y + langd * 0.3, r: 0.5, fas: slump() * 6, jacka: ["#e2499a", "#2bb5a0", "#f08a24"][Math.floor(slump() * 3)] });
  }

  // Skogen längs kanterna (bara att titta på – man kommer inte dit)
  for (let rad = Math.ceil(a.y / 1.7); rad * 1.7 < b.y; rad++) {
    for (const sida of [-1, 1]) {
      nya.push({ typ: "kantgran", x: sida * (hb + 1 + hack(rad * 2 + sida) * 1.6), y: rad * 1.7 + hack(rad + sida * 7) * 0.8, storlek: 0.9 + hack(rad * 3 + sida) * 0.5 });
      nya.push({ typ: "kantgran", x: sida * (hb + 3.4 + hack(rad * 5 + sida) * 2), y: rad * 1.7 + 0.8 + hack(rad * 11 + sida) * 0.8, storlek: 1 + hack(rad * 13 + sida) * 0.5 });
    }
  }

  if (b.sist) nya.push({ typ: "mal", x: 0, y: b.y });
  nya.sort((p, q) => p.y - q.y);
  for (const sak of nya) v.saker.push(sak);
}

function banFart() {
  if (!bana.oandlig) return bana.fart;
  return Math.min(bana.fartMax, bana.fart + bana.fartOkning * morfar.y / 100);
}

// ---------- Styrning ----------

const tangenter = {};
const spak = { x: 0, finger: null };
const forraTryck = {};
let tangentFokus = false; // Visa vilken knapp som är vald (när man styr med tangenter eller handkontroll)
let knappar = [];         // Knapparna som är ritade just nu
let valdKnapp = 0;

function flyttaSpak(touch) {
  const r = joystick.getBoundingClientRect();
  const radie = r.width / 2;
  let dx = (touch.clientX - (r.left + radie)) / radie;
  let dy = (touch.clientY - (r.top + radie)) / radie;
  const langd = Math.sqrt(dx * dx + dy * dy);
  if (langd > 1) { dx /= langd; dy /= langd; }
  spak.x = dx;
  pinne.style.transform = "translate(" + dx * radie * 0.6 + "px," + dy * radie * 0.6 + "px)";
}
function slappSpak() {
  spak.x = 0;
  spak.finger = null;
  pinne.style.transform = "";
}
joystick.addEventListener("touchstart", (e) => {
  e.preventDefault();
  startaLjud();
  spak.finger = e.changedTouches[0].identifier;
  flyttaSpak(e.changedTouches[0]);
}, { passive: false });
joystick.addEventListener("touchmove", (e) => {
  e.preventDefault();
  for (const touch of e.changedTouches) if (touch.identifier === spak.finger) flyttaSpak(touch);
}, { passive: false });
const slutaSpak = (e) => {
  for (const touch of e.changedTouches) if (touch.identifier === spak.finger) slappSpak();
};
joystick.addEventListener("touchend", slutaSpak);
joystick.addEventListener("touchcancel", slutaSpak);

function nyttTryck(namn, nere) {
  const nytt = nere && !forraTryck[namn];
  forraTryck[namn] = nere;
  return nytt;
}

// Läser spaken, tangenterna och handkontrollen. Ger ett tal mellan -1 och 1.
function lasStyrning() {
  let x = spak.x;
  if (tangenter.ArrowLeft || tangenter.KeyA) x -= 1;
  if (tangenter.ArrowRight || tangenter.KeyD) x += 1;
  let nav = 0, valj = false, paus = false;
  const alla = navigator.getGamepads ? Array.prototype.slice.call(navigator.getGamepads()) : [];
  for (const k of alla) {
    if (!k) continue;
    const tryckt = (i) => !!(k.buttons[i] && k.buttons[i].pressed);
    const axel = Math.abs(k.axes[0] || 0) > INSTALLNINGAR.dodzon ? k.axes[0] : 0;
    const lodrat = Math.abs(k.axes[1] || 0) > 0.6 ? Math.sign(k.axes[1]) : 0;
    x += axel;
    if (tryckt(14)) x -= 1;
    if (tryckt(15)) x += 1;
    if (tryckt(14) || tryckt(12) || axel < -0.6 || lodrat < 0) nav -= 1;
    if (tryckt(15) || tryckt(13) || axel > 0.6 || lodrat > 0) nav += 1;
    if (tryckt(0)) valj = true;  // A
    if (tryckt(9)) paus = true;  // Meny
  }
  return {
    x: begransa(x, -1, 1),
    nav: (nyttTryck("hoger", nav > 0) ? 1 : 0) - (nyttTryck("vanster", nav < 0) ? 1 : 0),
    valjNytt: nyttTryck("valj", valj),
    pausNytt: nyttTryck("paus", paus),
  };
}

function flyttaVal(steg) {
  if (!knappar.length) return;
  tangentFokus = true;
  for (let i = 0; i < knappar.length; i++) {
    valdKnapp = (valdKnapp + steg + knappar.length) % knappar.length;
    if (!knappar[valdKnapp].last) return;
  }
}

function tryckVald() {
  const k = knappar[valdKnapp];
  if (k && !k.last) {
    startaLjud();
    k.gor();
  }
}

canvas.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  startaLjud();
  tangentFokus = false;
  if (Topplista.arOppen()) return;
  for (let i = 0; i < knappar.length; i++) {
    const k = knappar[i];
    if (e.clientX >= k.x && e.clientX <= k.x + k.b && e.clientY >= k.y && e.clientY <= k.y + k.h) {
      if (!k.last) {
        valdKnapp = i;
        k.gor();
      }
      return;
    }
  }
});

window.addEventListener("keydown", (e) => {
  tangenter[e.code] = true;
  if (e.repeat || Topplista.arOppen()) return;
  if (e.code === "KeyP" || e.code === "Escape") {
    if (lage === "paus") fortsatt();
    else pausa();
    return;
  }
  if (lage === "paus") return;
  if (lage === "meny" || lage === "mal" || lage === "slut") {
    if (e.code === "ArrowLeft" || e.code === "ArrowUp" || e.code === "KeyA" || e.code === "KeyW") flyttaVal(-1);
    else if (e.code === "ArrowRight" || e.code === "ArrowDown" || e.code === "KeyD" || e.code === "KeyS") flyttaVal(1);
    else if (e.code === "Enter" || e.code === "Space") {
      e.preventDefault();
      tangentFokus = true;
      tryckVald();
    }
  }
});
window.addEventListener("keyup", (e) => { tangenter[e.code] = false; });
window.addEventListener("blur", () => { for (const k in tangenter) tangenter[k] = false; });

// Stoppa nyp-zoom i Safari på iPad/iPhone
document.addEventListener("gesturestart", (e) => e.preventDefault());

// ---------- Paus ----------

function pausa() {
  if (lage !== "spelar" && lage !== "nedrakning") return;
  fore = lage;
  lage = "paus";
  pausmeny.hidden = false;
  slappSpak();
  musikPausad = true;
  document.getElementById("fortsatt").focus();
}

function fortsatt() {
  if (lage !== "paus") return;
  lage = fore;
  pausmeny.hidden = true;
  startaLjud();
  musikPausad = false;
}

function visaMusikKnapp() {
  musikKnapp.textContent = Musik.arPa() ? t("♪ Musik: på", "♪ Music: on") : t("♪ Musik: av", "♪ Music: off");
}

pausKnapp.addEventListener("click", pausa);
document.getElementById("fortsatt").addEventListener("click", fortsatt);
document.getElementById("borjaOm").addEventListener("click", () => {
  pausmeny.hidden = true;
  startaLjud();
  startaBana(banIndex);
});
document.getElementById("backarna").addEventListener("click", () => {
  pausmeny.hidden = true;
  visaMeny();
});
musikKnapp.addEventListener("click", () => {
  Musik.vaxla();
  visaMusikKnapp();
});
visaMusikKnapp();

// Pausa av sig själv om man byter app eller flik
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pausa();
});

// ---------- Starta och sluta ----------

function arOppen(i) {
  if (i === 0) return true;
  return (sparat.stjarnor[i - 1] || 0) > 0; // Man måste ha klarat backen före
}

function nollstall(i, somDemo) {
  banIndex = i;
  bana = BANOR[i];
  demo = somDemo;
  // Oändliga backen är ny varje gång. De andra är alltid likadana.
  varld = nyVarld(bana, bana.oandlig && !somDemo ? Math.floor(Math.random() * 1e9) : 1000 + i * 77);
  byggTill(varld, bana.oandlig ? 80 : bana.langd);
  morfar = nyMorfar();
  kameraX = 0;
  poang = 0;
  serie = 1;
  vurpor = 0;
  klaradePortar = 0;
  antalPortar = varld.portar;
  speltid = 0;
  tidSedan = 0;
  texter = [];
  flingor = [];
  replik = null;
  resultat = null;
}

function visaMeny() {
  nollstall(0, true);
  morfar.fart = bana.fart;
  lage = "meny";
  valdKnapp = 0;
  musikPausad = false;
  musikTakt = MUSIK.takt;
}

function startaBana(i) {
  nollstall(i, false);
  lage = "nedrakning";
  document.querySelector("#pausmeny [data-topplista]").dataset.topplista = bana.oandlig ? "skidoandlig" : "skidor";
  musikPausad = false;
  musikTakt = bana.fart > 8 ? 150 : 138;
}

function sag(lista) {
  replik = { text: valjSlump(lista), tid: 0 };
}

function iMal() {
  lage = "mal";
  tidSedan = 0;
  valdKnapp = 0;
  let bonus = 0;
  if (bana.tidsbonus) {
    const snabb = bana.langd / bana.fart * 1.12; // Nästan rakt ner hela vägen
    const langsam = snabb * 1.7;
    bonus = Math.round(P.tidsbonus * begransa((langsam - speltid) / (langsam - snabb), 0, 1) / 10) * 10;
    poang += bonus;
  }
  const max = (varld.max + (bana.tidsbonus ? P.tidsbonus : 0)) * (bana.fartbonus ? 1.4 : 1); // Med fartbonus går det att få mer
  const stjarnor = 1 + (poang >= max * INSTALLNINGAR.stjarnor[0] ? 1 : 0) + (poang >= max * INSTALLNINGAR.stjarnor[1] ? 1 : 0);
  const forraSumman = summaBasta();
  const nyttRekord = poang > (sparat.basta[banIndex] || 0);
  sparat.stjarnor[banIndex] = Math.max(sparat.stjarnor[banIndex] || 0, stjarnor);
  sparat.basta[banIndex] = Math.max(sparat.basta[banIndex] || 0, poang);
  sparaSparat();
  resultat = { stjarnor, bonus, nyttRekord, klarade: true };
  sag(REPLIKER.mal);
  spelaMal();
  musikTakt = MUSIK.takt;
  // Topplistan: de bästa åken i alla fyra backarna tillsammans
  const allaKlara = [0, 1, 2, 3].every((n) => (sparat.stjarnor[n] || 0) > 0);
  if (allaKlara && summaBasta() > forraSumman) Topplista.nyttResultat("skidor", summaBasta(), { fordrojning: 1.6 });
}

function slutaSpel() {
  lage = "slut";
  tidSedan = 0;
  valdKnapp = 0;
  const nyttRekord = bana.oandlig && poang > (sparat.oandlig || 0);
  if (nyttRekord) {
    sparat.oandlig = poang;
    sparaSparat();
  }
  resultat = { stjarnor: 0, bonus: 0, nyttRekord, klarade: false };
  sag(REPLIKER.slut);
  musikTakt = MUSIK.takt;
  if (bana.oandlig && poang > 0) Topplista.nyttResultat("skidoandlig", poang, { fordrojning: 1.4 });
}

function summaBasta() {
  return [0, 1, 2, 3].reduce((summa, n) => summa + (sparat.basta[n] || 0), 0);
}

// ---------- Poäng ----------

function ge(bas, text, x = morfar.x, y = morfar.y) {
  let p = bas;
  // I Skogsbacken ger allt dubbelt när det går riktigt fort
  const fort = bana.fartbonus && morfar.fart > banFart() * 0.85;
  if (fort) p *= 2;
  poang += p;
  texter.push({ text: (text ? text + " " : "") + "+" + p + (fort ? " 🔥" : ""), x, y, tid: 0 });
}

function sagText(text, farg = "#ffffff") {
  texter.push({ text, x: morfar.x, y: morfar.y, tid: 0, farg });
}

function vurpa(text) {
  if (morfar.vurpa > 0 || morfar.skydd > 0) return;
  morfar.vurpa = 1.1;
  morfar.skydd = 2.4;
  morfar.luft = null;
  morfar.fart = 0;
  morfar.spar.push(null);
  serie = 1;
  sagText(text || t("Aj!", "Ouch!"), "#ffb3b3");
  for (let i = 0; i < 14; i++) snoSprut(morfar.x, morfar.y, 3);
  spelaTon(260, 70, 0.35, "sawtooth", 0.12);
  if (bana.liv) {
    vurpor++;
    if (vurpor < INSTALLNINGAR.vurpor) sag(REPLIKER.vurpa);
  } else if (Math.random() < 0.5) {
    sag(REPLIKER.vurpa);
  }
}

function snoSprut(x, y, kraft) {
  if (flingor.length > 80) return;
  flingor.push({ x, y, vx: (Math.random() - 0.5) * kraft, vy: -Math.random() * kraft * 0.6, tid: 0, liv: 0.4 + Math.random() * 0.4, r: 0.08 + Math.random() * 0.12 });
}

// ---------- Uppdatera: flytta Morfar och kolla vad han träffar ----------

function uppdateraMorfar(dt, styrning) {
  const m = morfar;
  const max = banFart();
  const forraY = m.y;

  if (m.skydd > 0) m.skydd -= dt;
  if (m.vurpa > 0) {
    m.vurpa -= dt;
    m.y += 1.6 * dt; // Han kasar lite, så att han kommer förbi det han körde på
    if (m.vurpa <= 0 && bana.liv && vurpor >= INSTALLNINGAR.vurpor) slutaSpel();
    return;
  }

  if (m.luft) {
    // I luften: spaken snurrar Morfar. Släpper man den rätar han upp sig.
    const l = m.luft;
    l.t += dt;
    if (Math.abs(styrning) > 0.5) l.snurr += Math.sign(styrning) * 9.5 * dt;
    else l.snurr += (Math.round(l.snurr / VARV) * VARV - l.snurr) * Math.min(1, dt * 9);
    m.y += m.fart * dt;
    m.x += m.styr * max * INSTALLNINGAR.sidfart * 0.4 * dt;
    if (l.t >= l.langd) landa();
  } else {
    // På snön: på is går det knappt att svänga
    const svar = m.paIs ? 0.5 : 7;
    m.styr += (styrning - m.styr) * Math.min(1, dt * svar);
    const malFart = max * (1 - INSTALLNINGAR.svangBroms * Math.abs(m.styr));
    m.fart += (malFart - m.fart) * Math.min(1, dt * (malFart < m.fart ? 3 : 1.3));
    m.y += m.fart * dt;
    m.x += m.styr * max * INSTALLNINGAR.sidfart * (0.4 + 0.6 * m.fart / max) * dt;
    if (Math.abs(m.styr) > 0.55 && m.fart > 2) snoSprut(m.x - m.styr * 0.3, m.y, 2);
    const sista = m.spar[m.spar.length - 1];
    if (!sista || Math.abs(sista.y - m.y) > 0.3) m.spar.push({ x: m.x, y: m.y });
  }
  if (m.spar.length > 90) m.spar.shift();

  // Skogskanten: djup snö som bromsar
  const kant = bana.halvbredd - 0.4;
  if (Math.abs(m.x) > kant) {
    m.x = Math.sign(m.x) * kant;
    m.fart *= 1 - Math.min(1, dt * 2);
  }

  if (demo) return;
  if (bana.oandlig) poang += (m.y - forraY) * 0.5; // En halv poäng per meter
  kollaSaker(forraY);
}

function landa() {
  const m = morfar;
  const l = m.luft;
  m.luft = null;
  m.spar.push(null);
  const snett = Math.abs(l.snurr - Math.round(l.snurr / VARV) * VARV);
  if (snett > 1.2) {
    vurpa(t("Sned landning!", "Crooked landing!"));
    return;
  }
  const varv = Math.round(Math.abs(l.snurr) / VARV);
  const hur = begransa((l.startFart / banFart() - 0.5) / 0.45, 0, 1);
  ge(Math.round((P.hoppMin + (P.hoppMax - P.hoppMin) * hur) / 5) * 5, t("Hopp", "Jump"));
  if (varv > 0) ge(P.varv * varv, varv === 1 ? t("1 varv!", "1 spin!") : t(varv + " varv!", varv + " spins!"), m.x, m.y - 1);
  for (let i = 0; i < 8; i++) snoSprut(m.x, m.y, 3);
  spelaTon(180, 90, 0.15, "triangle", 0.12);
}

function kollaSaker(forraY) {
  const m = morfar;
  const iLuften = !!m.luft;
  m.paIs = false;
  const saker = varld.saker;
  for (let i = 0; i < saker.length; i++) {
    const s = saker[i];
    if (s.y < m.y - 4) continue;
    if (s.y > m.y + 4) break;
    const passerar = forraY < s.y && m.y >= s.y; // Åkte han just förbi den?
    const dx = s.x - m.x;
    const dy = s.y - m.y;

    if (s.typ === "bajs" || s.typ === "diamant") {
      if (!s.tagen && dx * dx + dy * dy < s.r * s.r) {
        s.tagen = true;
        ge(s.typ === "bajs" ? P.bajs : P.diamant, "", s.x, s.y);
        if (s.typ === "bajs") spelaTon(700, 1100, 0.09, "sine", 0.1);
        else spelaTon(900, 1800, 0.25, "triangle", 0.12);
      }
    } else if (s.typ === "port") {
      if (passerar && s.klar === 0) {
        if (Math.abs(dx) < s.bredd / 2) {
          s.klar = 1;
          klaradePortar++;
          ge(P.port * serie, serie > 1 ? "×" + serie : "", s.x, s.y);
          spelaTon(520 + serie * 70, 780 + serie * 100, 0.12, "square", 0.07);
          serie = Math.min(P.maxSerie, serie + 1);
        } else {
          s.klar = -1;
          serie = 1;
          sagText(t("Miss!", "Missed!"), "#ffb3b3");
          spelaTon(220, 140, 0.2, "square", 0.07);
        }
      }
    } else if (s.typ === "hopp") {
      if (passerar && !iLuften && Math.abs(dx) < s.bredd / 2) {
        m.luft = { t: 0, langd: 0.7 + m.fart * 0.07, snurr: 0, startFart: m.fart };
        m.fart = Math.max(m.fart, banFart() * 0.6);
        spelaTon(300, 900, 0.3, "sine", 0.1);
      }
    } else if (s.typ === "back") {
      if (!iLuften && Math.abs(dy) < s.hojd / 2) vurpa(t("Plask!", "Splash!"));
    } else if (s.typ === "is") {
      if (!iLuften && (dx * dx) / (s.rx * s.rx) + (dy * dy) / (s.ry * s.ry) < 1) {
        if (!s.sagt) {
          s.sagt = true;
          sagText(t("Halt!", "Slippery!"), "#bfe6f5");
        }
        m.paIs = true;
      }
    } else if (s.r && !iLuften && s.typ !== "kantgran") {
      const avstand = Math.hypot(dx, dy);
      if (avstand < s.r + 0.38) vurpa();
      else if (bana.naraOgat && passerar && !s.nara && Math.abs(dx) < s.r + 1.1 && m.skydd <= 0) {
        s.nara = true;
        ge(P.naraOgat, t("Nära ögat!", "Close call!"), m.x, m.y - 0.6);
      }
    }
  }
  if (iLuften) return;
  for (const r of varld.rorliga) {
    if (Math.hypot(r.x - m.x, r.y - m.y) < r.r + 0.38) {
      vurpa(r.typ === "pistmaskin" ? t("Tut tut!", "Beep beep!") : t("Ursäkta!", "Sorry!"));
    }
  }
}

function uppdateraRorliga(dt) {
  const kant = bana.halvbredd - 1.6;
  for (const r of varld.rorliga) {
    if (r.y - morfar.y > 24 || r.y < morfar.y - 14) continue; // Väntar tills Morfar är i närheten
    if (r.typ === "pistmaskin") {
      if (r.x > kant) r.riktning = -1;
      if (r.x < -kant) r.riktning = 1;
      r.x += r.riktning * r.fart * dt;
    } else {
      r.fas += dt * 1.6;
      r.y += banFart() * 0.45 * dt;
      r.x = begransa(r.x0 + Math.sin(r.fas) * 1.8, -kant, kant);
    }
  }
}

function uppdatera(dt) {
  klocka += dt;
  tidSedan += dt;
  const styr = lasStyrning();
  if (Topplista.arOppen()) return;

  if (styr.pausNytt) {
    if (lage === "paus") fortsatt();
    else pausa();
  }
  if (lage === "paus") return;
  if (lage === "meny" || lage === "mal" || lage === "slut") {
    if (styr.nav) flyttaVal(styr.nav);
    if (styr.valjNytt) {
      tangentFokus = true;
      tryckVald();
    }
  }

  if (lage === "meny") {
    // Morfar åker av sig själv i bakgrunden och följer vägen
    const sikte = vag(varld, morfar.y + 3.5) - morfar.x;
    uppdateraMorfar(dt, begransa(sikte * 0.6, -1, 1));
    if (morfar.y > bana.langd - 30) nollstall(0, true);
  } else if (lage === "nedrakning") {
    if (tidSedan > 2.4) {
      lage = "spelar";
      spelaTon(660, 990, 0.25, "square", 0.08);
    }
  } else if (lage === "spelar") {
    speltid += dt;
    if (bana.oandlig) byggTill(varld, morfar.y + 60);
    uppdateraMorfar(dt, styr.x);
    uppdateraRorliga(dt);
    if (lage === "spelar" && !bana.oandlig && morfar.y >= bana.langd) iMal();
    // Oändliga backen: släng det som ligger långt bakom
    if (bana.oandlig && varld.saker.length > 600) {
      varld.saker = varld.saker.filter((s) => s.y > morfar.y - 20);
      varld.rorliga = varld.rorliga.filter((r) => r.y > morfar.y - 20);
    }
  } else if (lage === "mal") {
    // Morfar glider en bit efter mållinjen och stannar
    morfar.styr *= 1 - Math.min(1, dt * 4);
    morfar.fart *= 1 - Math.min(1, dt * 1.8);
    morfar.y += morfar.fart * dt;
  } else if (lage === "slut") {
    if (morfar.vurpa > 0) morfar.vurpa -= dt;
  }

  // Kameran följer med i sidled om backen är bredare än skärmen
  const synligt = bredd / u;
  const utrymme = Math.max(0, bana.halvbredd + 2 - synligt / 2);
  kameraX += (begransa(morfar.x, -utrymme, utrymme) - kameraX) * Math.min(1, dt * 4);

  for (const text of texter) text.tid += dt;
  texter = texter.filter((text) => text.tid < 1.2);
  for (const f of flingor) {
    f.tid += dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
  }
  flingor = flingor.filter((f) => f.tid < f.liv);
  if (replik) {
    replik.tid += dt;
    if (replik.tid > 3.2 && lage === "spelar") replik = null;
  }

  const visaSpak = harTouch && (lage === "spelar" || lage === "nedrakning");
  if (joystick.hidden === visaSpak) joystick.hidden = !visaSpak;
}

// ---------- Rita ----------

function ritaText(text, x, y, storlek, farg = "#ffffff", just = "center") {
  ctx.font = `bold ${storlek}px ${TYPSNITT}`;
  ctx.textAlign = just;
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = storlek * 0.18;
  ctx.strokeStyle = "rgba(20, 30, 55, 0.7)";
  ctx.strokeText(text, x, y);
  ctx.fillStyle = farg;
  ctx.fillText(text, x, y);
}

// Krymper texten så att den får plats på maxBredd
function ritaTextSomFarPlats(text, x, y, storlek, maxBredd, farg, just) {
  ctx.font = `bold ${storlek}px ${TYPSNITT}`;
  const b = ctx.measureText(text).width;
  ritaText(text, x, y, b > maxBredd ? storlek * maxBredd / b : storlek, farg, just);
}

// Text utan kant (på knappar och kort)
function ritaEnkelText(text, x, y, storlek, farg, just = "center", maxBredd = 0) {
  ctx.font = `bold ${storlek}px ${TYPSNITT}`;
  if (maxBredd) {
    const b = ctx.measureText(text).width;
    if (b > maxBredd) ctx.font = `bold ${storlek * maxBredd / b}px ${TYPSNITT}`;
  }
  ctx.textAlign = just;
  ctx.textBaseline = "middle";
  ctx.fillStyle = farg;
  ctx.fillText(text, x, y);
}

// Delar en text på flera rader så att den får plats
function delaRader(text, storlek, maxBredd) {
  ctx.font = `bold ${storlek}px ${TYPSNITT}`;
  const rader = [];
  let rad = "";
  for (const ord of text.split(" ")) {
    const prov = rad ? rad + " " + ord : ord;
    if (rad && ctx.measureText(prov).width > maxBredd) {
      rader.push(rad);
      rad = ord;
    } else {
      rad = prov;
    }
  }
  if (rad) rader.push(rad);
  return rader;
}

// Att rita emojis som text är långsamt på iPad. Därför ritas varje emoji
// en gång på en egen liten bild (emojiMinne), som sedan återanvänds.
function ritaEmoji(bild, x, y, storlek) {
  const nyckel = bild + "|" + Math.round(storlek * pixelSkala);
  let liten = emojiMinne.get(nyckel);
  if (!liten) {
    const sida = Math.ceil(storlek * 1.5 * pixelSkala);
    liten = document.createElement("canvas");
    liten.width = sida;
    liten.height = sida;
    const c = liten.getContext("2d");
    c.font = `${storlek * pixelSkala}px ${TYPSNITT}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(bild, sida / 2, sida / 2);
    emojiMinne.set(nyckel, liten);
  }
  const sida = liten.width / pixelSkala;
  ctx.drawImage(liten, x - sida / 2, y - sida / 2, sida, sida);
}

function rundRuta(x, y, b, h, r) {
  r = Math.min(r, b / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + b, y, x + b, y + h, r);
  ctx.arcTo(x + b, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + b, y, r);
  ctx.closePath();
}

function oval(x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2);
}

function skugga(x, y, rx, ry) {
  ctx.fillStyle = "rgba(60, 95, 140, 0.2)";
  oval(x, y, rx, ry);
  ctx.fill();
}

function ritaSno() {
  ctx.fillStyle = "#f6fafd";
  ctx.fillRect(0, 0, bredd, hojd);
  // Skogskanterna är lite mörkare
  const vanster = skarmX(-bana.halvbredd);
  const hoger = skarmX(bana.halvbredd);
  ctx.fillStyle = "#e1ebf4";
  if (vanster > 0) ctx.fillRect(0, 0, vanster, hojd);
  if (hoger < bredd) ctx.fillRect(hoger, 0, bredd - hoger, hojd);
  // Små bågar i snön, så att man ser hur fort det går
  ctx.strokeStyle = "#dbe7f1";
  ctx.lineWidth = Math.max(1.5, u * 0.06);
  ctx.lineCap = "round";
  const forsta = Math.floor((morfar.y - morfarSkarmY / u) / 2.5) - 1;
  const sista = forsta + Math.ceil(hojd / u / 2.5) + 2;
  for (let rad = forsta; rad <= sista; rad++) {
    for (let n = 0; n < 3; n++) {
      const x = skarmX((hack(rad * 3 + n) * 2 - 1) * bana.halvbredd);
      const y = skarmY(rad * 2.5 + hack(rad * 7 + n) * 2);
      ctx.beginPath();
      ctx.arc(x, y - u * 0.3, u * 0.5, Math.PI * 0.25, Math.PI * 0.75);
      ctx.stroke();
    }
  }
}

function ritaSpar() {
  ctx.strokeStyle = "#c7dbeb";
  ctx.lineWidth = Math.max(1.5, u * 0.07);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const sida of [-0.13, 0.13]) {
    ctx.beginPath();
    let lyft = true;
    for (const p of morfar.spar) {
      if (!p) { lyft = true; continue; }
      const x = skarmX(p.x + sida), y = skarmY(p.y);
      if (lyft) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      lyft = false;
    }
    ctx.stroke();
  }
}

// --- Det som ligger platt på snön ---

function ritaPlatt(s, x, y) {
  if (s.typ === "is") {
    ctx.fillStyle = "#c4e8f6";
    ctx.strokeStyle = "#93cde4";
    ctx.lineWidth = 2;
    oval(x, y, s.rx * u, s.ry * u);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(2, u * 0.08);
    for (let n = 0; n < 4; n++) {
      const ax = x + (hack(s.y + n) - 0.5) * s.rx * u, ay = y + (hack(s.y * 3 + n) - 0.5) * s.ry * u;
      ctx.beginPath();
      ctx.moveTo(ax - u * 0.4, ay + u * 0.15);
      ctx.lineTo(ax + u * 0.4, ay - u * 0.15);
      ctx.stroke();
    }
  } else if (s.typ === "back") {
    const v = skarmX(-bana.halvbredd - 8), b = (bana.halvbredd + 8) * 2 * u, h = s.hojd * u;
    ctx.fillStyle = "#cfe0ec";
    ctx.fillRect(v, y - h * 0.75, b, h * 1.5);
    ctx.fillStyle = "#3f8fd0";
    ctx.fillRect(v, y - h / 2, b, h);
    ctx.strokeStyle = "#a9d4f2";
    ctx.lineWidth = Math.max(2, u * 0.07);
    for (let n = -12; n <= 12; n++) {
      const ax = skarmX(n * 1.4 + ((klocka * 1.5) % 1.4));
      ctx.beginPath();
      ctx.moveTo(ax, y);
      ctx.lineTo(ax + u * 0.5, y);
      ctx.stroke();
    }
  } else if (s.typ === "hopp") {
    const b = s.bredd * u, d = 1.7 * u;
    skugga(x, y + u * 0.25, b * 0.55, u * 0.25);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#9fb6c9";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - b * 0.4, y - d);
    ctx.lineTo(x + b * 0.4, y - d);
    ctx.lineTo(x + b / 2, y);
    ctx.lineTo(x - b / 2, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1f6fd0";
    ctx.fillRect(x - b / 2, y, b, u * 0.22);
    ctx.fillRect(x - b * 0.32, y - d * 0.72, b * 0.64, u * 0.1);
    ctx.fillRect(x - b * 0.38, y - d * 0.4, b * 0.76, u * 0.1);
  } else if (s.typ === "mal" || s.typ === "start") {
    // Rutig linje i snön
    const v = skarmX(-bana.halvbredd), ruta = u * 0.4;
    const antal = Math.ceil(bana.halvbredd * 2 * u / ruta);
    for (let n = 0; n < antal; n++) {
      for (let rad = 0; rad < 2; rad++) {
        ctx.fillStyle = (n + rad) % 2 ? "#1b1f24" : "#ffffff";
        if (s.typ === "start") ctx.fillStyle = (n + rad) % 2 ? "#d8342b" : "#ffffff";
        ctx.fillRect(v + n * ruta, y - ruta + rad * ruta, ruta + 0.5, ruta + 0.5);
      }
    }
  }
}

// --- Det som står upp ---

function ritaGran(x, y, s) {
  skugga(x, y, s * 0.6, s * 0.2);
  ctx.fillStyle = "#6b4a2b";
  ctx.fillRect(x - s * 0.09, y - s * 0.4, s * 0.18, s * 0.4);
  const lager = [["#164f33", 0.62, 0.3, 1.0], ["#1a5c3b", 0.5, 0.75, 1.45], ["#1f6b45", 0.36, 1.2, 1.9]];
  for (const [farg, halv, botten, topp] of lager) {
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.moveTo(x, y - s * topp);
    ctx.lineTo(x - s * halv, y - s * botten);
    ctx.lineTo(x + s * halv, y - s * botten);
    ctx.closePath();
    ctx.fill();
  }
  // Snö på toppen
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(x, y - s * 1.9);
  ctx.lineTo(x - s * 0.17, y - s * 1.57);
  ctx.lineTo(x, y - s * 1.63);
  ctx.lineTo(x + s * 0.17, y - s * 1.57);
  ctx.closePath();
  ctx.fill();
}

function ritaSten(x, y, s) {
  skugga(x, y, s * 0.75, s * 0.2);
  ctx.fillStyle = "#8b97a3";
  ctx.beginPath();
  ctx.moveTo(x - s * 0.7, y);
  ctx.lineTo(x - s * 0.5, y - s * 0.5);
  ctx.lineTo(x - s * 0.05, y - s * 0.75);
  ctx.lineTo(x + s * 0.5, y - s * 0.5);
  ctx.lineTo(x + s * 0.7, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(x - s * 0.5, y - s * 0.5);
  ctx.lineTo(x - s * 0.05, y - s * 0.75);
  ctx.lineTo(x + s * 0.5, y - s * 0.5);
  ctx.lineTo(x + s * 0.15, y - s * 0.42);
  ctx.lineTo(x - s * 0.1, y - s * 0.52);
  ctx.closePath();
  ctx.fill();
}

function ritaStubbe(x, y, s) {
  skugga(x, y, s * 0.6, s * 0.18);
  ctx.fillStyle = "#6b4a2b";
  ctx.fillRect(x - s * 0.4, y - s * 0.5, s * 0.8, s * 0.5);
  oval(x, y, s * 0.4, s * 0.14);
  ctx.fill();
  ctx.fillStyle = "#d9b98a";
  oval(x, y - s * 0.5, s * 0.4, s * 0.16);
  ctx.fill();
  ctx.strokeStyle = "#a9824f";
  ctx.lineWidth = 1.5;
  oval(x, y - s * 0.5, s * 0.2, s * 0.08);
  ctx.stroke();
}

function ritaSnogubbe(x, y, s) {
  skugga(x, y, s * 0.6, s * 0.18);
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#9fb6c9";
  ctx.lineWidth = 2;
  oval(x, y - s * 0.4, s * 0.45, s * 0.42);
  ctx.fill();
  ctx.stroke();
  oval(x, y - s * 1.0, s * 0.3, s * 0.3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#1b1f24";
  oval(x - s * 0.1, y - s * 1.06, s * 0.04, s * 0.04);
  ctx.fill();
  oval(x + s * 0.1, y - s * 1.06, s * 0.04, s * 0.04);
  ctx.fill();
  ctx.fillRect(x - s * 0.24, y - s * 1.32, s * 0.48, s * 0.07);
  ctx.fillRect(x - s * 0.16, y - s * 1.58, s * 0.32, s * 0.28);
  ctx.fillStyle = "#f08a24";
  ctx.beginPath();
  ctx.moveTo(x, y - s * 1.0);
  ctx.lineTo(x + s * 0.3, y - s * 0.93);
  ctx.lineTo(x, y - s * 0.9);
  ctx.closePath();
  ctx.fill();
}

// En bajs: tre klumpar på varandra. Guld eller diamant.
function ritaBajs(x, y, s, diamant) {
  const gung = Math.sin(klocka * 4 + x * 3 + y) * s * 0.08;
  skugga(x, y + s * 0.1, s * 0.4, s * 0.12);
  y += gung - s * 0.1;
  const mork = diamant ? "#3aa7d6" : "#d99a00";
  const ljus = diamant ? "#9fe6ff" : "#ffcf33";
  ctx.strokeStyle = mork;
  ctx.lineWidth = Math.max(1.5, s * 0.06);
  ctx.fillStyle = ljus;
  for (const [dy, rx, ry] of [[0, 0.42, 0.2], [-0.24, 0.3, 0.17], [-0.45, 0.17, 0.14]]) {
    oval(x, y + dy * s, rx * s, ry * s);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = "#ffffff";
  oval(x - s * 0.16, y - s * 0.06, s * 0.09, s * 0.05);
  ctx.fill();
  if (diamant) {
    // Glitter
    const blink = (Math.sin(klocka * 6 + x) + 1) / 2;
    ctx.globalAlpha = blink;
    ritaStjarna(x + s * 0.4, y - s * 0.5, s * 0.16, "#ffffff");
    ctx.globalAlpha = 1 - blink;
    ritaStjarna(x - s * 0.42, y - s * 0.3, s * 0.13, "#ffffff");
    ctx.globalAlpha = 1;
  }
}

function ritaStjarna(x, y, r, farg) {
  ctx.fillStyle = farg;
  ctx.beginPath();
  for (let n = 0; n < 10; n++) {
    const v = -Math.PI / 2 + n * Math.PI / 5;
    const rr = n % 2 ? r * 0.45 : r;
    ctx.lineTo(x + Math.cos(v) * rr, y + Math.sin(v) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

function ritaPort(s, x, y) {
  const farg = s.klar === -1 ? "#9aa7b3" : s.rod ? "#d8342b" : "#1f6fd0";
  ctx.globalAlpha = s.klar === 0 ? 1 : 0.45;
  const halv = s.bredd / 2 * u;
  const hog = u * 1.25, tjock = Math.max(3, u * 0.11);
  for (const sida of [-1, 1]) {
    const px = x + sida * halv;
    skugga(px, y, u * 0.2, u * 0.08);
    ctx.fillStyle = farg;
    ctx.fillRect(px - tjock / 2, y - hog, tjock, hog);
    ctx.fillRect(sida < 0 ? px : px - u * 0.55, y - hog, u * 0.55, u * 0.4);
  }
  ctx.globalAlpha = 1;
}

function ritaSkylt(s, x, y) {
  // Två stolpar och en banderoll högt över backen
  const halv = (bana.halvbredd - 0.3) * u;
  const hog = u * 3.1;
  ctx.fillStyle = "#5a6876";
  ctx.fillRect(x - halv - u * 0.1, y - hog, u * 0.2, hog);
  ctx.fillRect(x + halv - u * 0.1, y - hog, u * 0.2, hog);
  ctx.fillStyle = s.typ === "mal" ? "#d8342b" : "#1f6fd0";
  ctx.fillRect(x - halv, y - hog, halv * 2, u * 0.9);
  ritaEnkelText(s.typ === "mal" ? t("MÅL", "FINISH") : "START", x, y - hog + u * 0.47, u * 0.62, "#ffffff");
}

function ritaPistmaskin(r, x, y) {
  const s = u;
  skugga(x, y + s * 0.1, s * 1.5, s * 0.3);
  ctx.fillStyle = "#2b3138";
  rundRuta(x - s * 1.35, y - s * 0.45, s * 2.7, s * 0.55, s * 0.2);
  ctx.fill();
  ctx.fillStyle = "#d8342b";
  rundRuta(x - s * 1.15, y - s * 1.05, s * 2.3, s * 0.7, s * 0.12);
  ctx.fill();
  ctx.fillStyle = "#b72a22";
  rundRuta(x - s * 0.6, y - s * 1.75, s * 1.2, s * 0.8, s * 0.12);
  ctx.fill();
  ctx.fillStyle = "#bfe6f5";
  ctx.fillRect(x - s * 0.45, y - s * 1.62, s * 0.9, s * 0.45);
  // Blinkande lampa och plogen åt det håll den kör
  ctx.fillStyle = Math.sin(klocka * 10) > 0 ? "#ffcf33" : "#f08a24";
  oval(x, y - s * 1.85, s * 0.14, s * 0.12);
  ctx.fill();
  ctx.fillStyle = "#8b97a3";
  ctx.fillRect(x + r.riktning * s * 1.35 - s * 0.08, y - s * 0.75, s * 0.16, s * 0.8);
}

// En skidåkare sedd framifrån. Origo är vid fötterna.
function ritaAkare(x, y, s, o) {
  ctx.save();
  ctx.translate(x, y);
  if (o.snurr) {
    ctx.translate(0, -s * 0.6);
    ctx.rotate(o.snurr);
    ctx.translate(0, s * 0.6);
  }
  ctx.rotate((o.lutning || 0) * 0.35);
  ctx.lineCap = "round";
  // Skidor, pekar mot oss
  ctx.strokeStyle = "#1b1f24";
  ctx.lineWidth = s * 0.11;
  for (const sida of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sida * s * 0.17, -s * 0.12);
    ctx.lineTo(sida * s * 0.21, s * 0.5);
    ctx.stroke();
  }
  // Stavar
  ctx.strokeStyle = "#5a6876";
  ctx.lineWidth = s * 0.05;
  for (const sida of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sida * s * 0.44, -s * 0.62);
    ctx.lineTo(sida * s * 0.6, s * 0.12);
    ctx.stroke();
  }
  // Ben
  ctx.strokeStyle = o.byxor;
  ctx.lineWidth = s * 0.17;
  for (const sida of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sida * s * 0.13, -s * 0.5);
    ctx.lineTo(sida * s * 0.17, -s * 0.06);
    ctx.stroke();
  }
  // Armar och kropp
  ctx.strokeStyle = o.jacka;
  ctx.lineWidth = s * 0.15;
  for (const sida of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sida * s * 0.22, -s * 0.95);
    ctx.lineTo(sida * s * 0.44, -s * 0.62);
    ctx.stroke();
  }
  ctx.fillStyle = o.jacka;
  rundRuta(-s * 0.27, -s * 1.08, s * 0.54, s * 0.64, s * 0.18);
  ctx.fill();
  // Huvud
  ctx.fillStyle = "#f2c9a0";
  oval(0, -s * 1.28, s * 0.21, s * 0.22);
  ctx.fill();
  if (o.morfar) {
    // Grått hår, skägg och hatt – som i Bajsbyn
    ctx.fillStyle = "#e6e6e6";
    oval(-s * 0.2, -s * 1.3, s * 0.07, s * 0.11);
    ctx.fill();
    oval(s * 0.2, -s * 1.3, s * 0.07, s * 0.11);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -s * 1.22, s * 0.2, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = "#1b1f24";
    oval(-s * 0.08, -s * 1.31, s * 0.03, s * 0.035);
    ctx.fill();
    oval(s * 0.08, -s * 1.31, s * 0.03, s * 0.035);
    ctx.fill();
    ctx.fillStyle = "#5a4a3a";
    oval(0, -s * 1.42, s * 0.33, s * 0.08);
    ctx.fill();
    rundRuta(-s * 0.19, -s * 1.68, s * 0.38, s * 0.27, s * 0.08);
    ctx.fill();
  } else {
    // Hjälm och skidglasögon
    ctx.fillStyle = o.jacka;
    ctx.beginPath();
    ctx.arc(0, -s * 1.3, s * 0.23, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#1b1f24";
    rundRuta(-s * 0.17, -s * 1.36, s * 0.34, s * 0.11, s * 0.05);
    ctx.fill();
  }
  ctx.restore();
}

function ritaMorfar() {
  const m = morfar;
  if (m.skydd > 0 && m.vurpa <= 0 && Math.floor(klocka * 12) % 2 === 0) return; // Blinkar efter en vurpa
  const x = skarmX(m.x), y = skarmY(m.y);
  const s = u * 1.05;
  let hojdILuften = 0, snurr = 0;
  if (m.luft) {
    hojdILuften = Math.sin(Math.PI * m.luft.t / m.luft.langd) * (1 + m.luft.langd);
    snurr = m.luft.snurr;
  }
  if (m.vurpa > 0) snurr = lage === "slut" && m.vurpa < 0.3 ? Math.PI / 2 : m.vurpa * 11;
  if (lage === "slut" && m.vurpa <= 0) snurr = Math.PI / 2; // Ligger kvar
  skugga(x, y + s * 0.1, s * (0.5 - hojdILuften * 0.05), s * (0.16 - hojdILuften * 0.015));
  ritaAkare(x, y - hojdILuften * u * 0.9, s * (1 + hojdILuften * 0.1), {
    lutning: m.styr, snurr, morfar: true, jacka: "#7a5c99", byxor: "#5a4a3a",
  });
  if (m.vurpa > 0 || (lage === "slut" && m.vurpa <= 0)) ritaEmoji("💫", x, y - s * 1.9, s * 0.7);
}

function ritaVarld() {
  ritaSno();

  // Vad syns just nu?
  const overst = morfar.y - morfarSkarmY / u - 1;
  const nederst = overst + hojd / u + 5;
  const synliga = [];
  for (const s of varld.saker) {
    if (s.y < overst) continue;
    if (s.y > nederst) break;
    synliga.push(s);
  }

  // 1. Det som ligger platt
  for (const s of synliga) {
    if (s.typ === "is" || s.typ === "back" || s.typ === "hopp" || s.typ === "mal" || s.typ === "start") ritaPlatt(s, skarmX(s.x), skarmY(s.y));
  }
  ritaSpar();

  // En streckad linje till nästa port
  if (lage === "spelar" && bana.portar) {
    const nasta = synliga.find((s) => s.typ === "port" && s.klar === 0 && s.y > morfar.y);
    if (nasta) {
      ctx.strokeStyle = "rgba(23, 36, 47, 0.3)";
      ctx.lineWidth = Math.max(2, u * 0.06);
      ctx.setLineDash([u * 0.15, u * 0.35]);
      ctx.beginPath();
      ctx.moveTo(skarmX(morfar.x), skarmY(morfar.y) + u * 0.6);
      ctx.lineTo(skarmX(nasta.x), skarmY(nasta.y));
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // 2. Det som står upp, uppifrån och ner (det som är längst ner är närmast oss)
  const upp = synliga.filter((s) => s.typ !== "is" && s.typ !== "back" && s.typ !== "hopp");
  for (const r of varld.rorliga) if (r.y > overst && r.y < nederst) upp.push(r);
  upp.push({ typ: "morfar", y: morfar.y + (morfar.luft ? 3 : 0) }); // I luften ritas han framför det han flyger över
  upp.sort((p, q) => p.y - q.y);
  for (const s of upp) {
    const x = skarmX(s.x), y = skarmY(s.y);
    if (s.typ === "morfar") ritaMorfar();
    else if (x < -u * 3 && s.typ !== "mal" && s.typ !== "start") continue;
    else if (x > bredd + u * 3 && s.typ !== "mal" && s.typ !== "start") continue;
    else if (s.typ === "gran" || s.typ === "kantgran") ritaGran(x, y, u * 1.15 * s.storlek);
    else if (s.typ === "sten") ritaSten(x, y, u * (s.storlek || 1));
    else if (s.typ === "stubbe") ritaStubbe(x, y, u);
    else if (s.typ === "snogubbe") ritaSnogubbe(x, y, u);
    else if (s.typ === "bajs" || s.typ === "diamant") { if (!s.tagen) ritaBajs(x, y, u * 0.95, s.typ === "diamant"); }
    else if (s.typ === "port") ritaPort(s, x, y);
    else if (s.typ === "mal" || s.typ === "start") ritaSkylt(s, x, y);
    else if (s.typ === "pistmaskin") ritaPistmaskin(s, x, y);
    else if (s.typ === "akare") {
      skugga(x, y + u * 0.1, u * 0.45, u * 0.14);
      ritaAkare(x, y, u * 0.95, { lutning: Math.cos(s.fas), jacka: s.jacka, byxor: "#2b3138" });
    }
  }

  // Snö som sprutar
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#c7dbeb";
  ctx.lineWidth = 1;
  for (const f of flingor) {
    ctx.globalAlpha = 1 - f.tid / f.liv;
    oval(skarmX(f.x), skarmY(f.y), f.r * u, f.r * u);
    ctx.fill();
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Snöfall
  if (bana.snofall) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    for (let n = 0; n < 50; n++) {
      const fx = (hack(n) * bredd + Math.sin(klocka + n) * 20 + klocka * 15) % bredd;
      const fy = (hack(n * 3.3) * hojd + klocka * (60 + hack(n * 2) * 80) - morfar.y * u * 0.3) % hojd;
      oval(fx, (fy + hojd * 1000) % hojd, 2 + hack(n * 5) * 2.5, 2 + hack(n * 5) * 2.5);
      ctx.fill();
    }
  }

  // Poängtexter
  for (const text of texter) {
    ctx.globalAlpha = Math.min(1, (1.2 - text.tid) * 3);
    ritaText(text.text, begransa(skarmX(text.x), 60, bredd - 60), skarmY(text.y) - u * (1.9 + text.tid * 1.5), Math.max(18, u * 0.55), text.farg || "#ffe14d");
  }
  ctx.globalAlpha = 1;
}

// --- Panelen högst upp ---

function ritaPanel() {
  const storlek = Math.max(20, Math.min(u * 0.62, 30));
  const topp = marginal.topp + 40;
  const vanster = marginal.vanster + 150; // Till höger om hus- och pausknapparna
  const hoger = bredd - marginal.hoger - 16;

  ritaBajs(vanster + storlek * 0.4, topp + storlek * 0.3, storlek * 1.1, false);
  ritaText(String(Math.floor(poang)), vanster + storlek * 1.1, topp, storlek, "#ffffff", "left");

  // Till höger: portar och serie, liv, tid
  let y = topp;
  if (bana.liv) {
    for (let n = 0; n < INSTALLNINGAR.vurpor; n++) {
      ritaEmoji(n < INSTALLNINGAR.vurpor - vurpor ? "❤️" : "🤍", hoger - storlek * 0.5 - n * storlek * 1.15, y, storlek * 0.9);
    }
    y += storlek * 1.35;
  }
  if (bana.portar) {
    const text = bana.oandlig ? t("Portar ", "Gates ") + klaradePortar : t("Port ", "Gate ") + klaradePortar + "/" + antalPortar;
    ritaText(text, hoger, y, storlek * 0.8, "#ffffff", "right");
    if (serie > 1) {
      const b = ctx.measureText(text).width;
      ritaText("×" + serie, hoger - b - storlek * 0.4, y, storlek * 0.9, "#ffe14d", "right");
    }
    y += storlek * 1.25;
  }
  if (bana.tidsbonus) {
    const sek = Math.floor(speltid);
    ritaText("⏱ " + Math.floor(sek / 60) + ":" + String(sek % 60).padStart(2, "0"), hoger, y, storlek * 0.8, "#ffffff", "right");
    y += storlek * 1.25;
  }
  if (bana.oandlig) ritaText(Math.floor(morfar.y) + " m", hoger, y, storlek * 0.8, "#ffffff", "right");

  // Hur långt det är kvar: en stapel längs högerkanten
  if (!bana.oandlig) {
    const x = bredd - marginal.hoger - 12, y0 = y + storlek, y1 = hojd - marginal.botten - 24;
    if (y1 - y0 > 80) {
      ctx.fillStyle = "rgba(23, 36, 47, 0.25)";
      rundRuta(x - 3, y0, 6, y1 - y0, 3);
      ctx.fill();
      ctx.fillStyle = bana.farg;
      oval(x, y0 + (y1 - y0) * begransa(morfar.y / bana.langd, 0, 1), 8, 8);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Det Morfar säger
  if (replik && lage === "spelar") {
    ctx.globalAlpha = Math.min(1, replik.tid * 4, (3.2 - replik.tid) * 3);
    ritaTextSomFarPlats("👴 " + replik.text, bredd / 2, hojd - marginal.botten - Math.max(36, u * 1.1), storlek * 0.8, bredd - (harTouch ? 380 : 40), "#ffffff");
    ctx.globalAlpha = 1;
  }
}

// --- Knappar som ritas på spelplanen ---

function laggKnapp(x, y, b, h, gor, last) {
  knappar.push({ x, y, b, h, gor, last });
  return tangentFokus && knappar.length - 1 === valdKnapp && !last;
}

function ritaKnapp(text, x, y, b, h, gor, viktig) {
  const vald = laggKnapp(x, y, b, h, gor, false);
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  rundRuta(x, y + 5, b, h, 18);
  ctx.fill();
  ctx.fillStyle = viktig ? "#ffd95e" : "#e6ecf5";
  rundRuta(x, y, b, h, 18);
  ctx.fill();
  if (vald) {
    ctx.strokeStyle = "#4a90e2";
    ctx.lineWidth = 4;
    rundRuta(x - 4, y - 4, b + 8, h + 8, 21);
    ctx.stroke();
  }
  ritaEnkelText(text, x + b / 2, y + h / 2, Math.min(h * 0.42, 24), "#2b1d0e", "center", b - 20);
}

function ritaStjarnrad(x, y, storlek, antal) {
  for (let n = 0; n < 3; n++) {
    ritaStjarna(x + (n - 1) * storlek * 1.15, y, storlek * 0.55, n < antal ? "#f5b800" : "#c5ced8");
  }
}

function ritaMeny() {
  ctx.fillStyle = "rgba(20, 35, 65, 0.5)";
  ctx.fillRect(0, 0, bredd, hojd);
  const ts = Math.min(bredd, hojd) / 14;
  const kant = 16;
  const v = marginal.vanster + kant, h = bredd - marginal.hoger - kant;
  let y = marginal.topp + Math.max(ts * 1.5, 92);
  ritaTextSomFarPlats(t("Det går utför med Morfar", "Grandpa's Going Downhill"), bredd / 2, y, ts * 1.25, h - v - 10, "#ffd95e");
  y += ts * 1.15;
  ritaTextSomFarPlats(harTouch ? t("Sväng med spaken. Rakt ner går fortast.", "Steer with the stick. Straight down is fastest.") : t("Sväng med piltangenterna. Rakt ner går fortast.", "Steer with the arrow keys. Straight down is fastest."), bredd / 2, y, ts * 0.52, h - v - 10, "#ffffff");
  y += ts * 0.9;

  // Korten: fem i rad på bredden, annars i en eller två spalter
  const kol = bredd > hojd * 1.15 ? 5 : bredd >= 620 ? 2 : 1;
  const rader = Math.ceil(BANOR.length / kol);
  const lucka = 12;
  const botten = hojd - marginal.botten - kant;
  const kb = (h - v - lucka * (kol - 1)) / kol;
  const kh = Math.min((botten - y - lucka * (rader - 1)) / rader, kol === 5 ? 300 : 130);
  const start = y + Math.max(0, (botten - y - (kh * rader + lucka * (rader - 1))) / 2) * (kol === 5 ? 0.5 : 0);

  BANOR.forEach((b, i) => {
    const x = v + (i % kol) * (kb + lucka);
    const ky = start + Math.floor(i / kol) * (kh + lucka);
    const oppen = arOppen(i);
    const vald = laggKnapp(x, ky, kb, kh, () => startaBana(i), !oppen);
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    rundRuta(x, ky + 5, kb, kh, 20);
    ctx.fill();
    ctx.fillStyle = oppen ? "#ffffff" : "#c9d3dd";
    rundRuta(x, ky, kb, kh, 20);
    ctx.fill();
    if (vald) {
      ctx.strokeStyle = "#4a90e2";
      ctx.lineWidth = 5;
      rundRuta(x - 4, ky - 4, kb + 8, kh + 8, 23);
      ctx.stroke();
    }
    const basta = b.oandlig ? sparat.oandlig || 0 : sparat.basta[i] || 0;
    const stjarnor = sparat.stjarnor[i] || 0;
    const text = oppen ? "#2b1d0e" : "#6c7a88";
    if (kh > kb * 0.8) {
      // Stående kort: skylten överst
      const r = Math.min(kb * 0.2, kh * 0.14);
      const mitt = x + kb / 2;
      let ty = ky + r + kh * 0.08;
      ctx.fillStyle = oppen ? b.farg : "#8b97a3";
      oval(mitt, ty, r, r);
      ctx.fill();
      ritaEnkelText(b.tecken, mitt, ty + r * 0.05, r * 1.2, "#ffffff");
      ty += r + kh * 0.09;
      const namnStorlek = Math.min(kb * 0.13, 24);
      ritaEnkelText(b.namn, mitt, ty, namnStorlek, text, "center", kb - 16);
      ty += namnStorlek * 1.1;
      const omStorlek = Math.min(kb * 0.085, 16);
      if (oppen) {
        const omRader = delaRader(b.om, omStorlek, kb - 24).slice(0, 4);
        for (const rad of omRader) {
          ritaEnkelText(rad, mitt, ty, omStorlek, "#566676");
          ty += omStorlek * 1.25;
        }
      }
      const nere = ky + kh - Math.min(kh * 0.14, 34);
      if (!oppen) {
        ritaEmoji("🔒", mitt, ky + kh * 0.62, r * 1.3);
        ritaEnkelText(t("Klara backen före", "Clear the slope before"), mitt, nere, omStorlek, text, "center", kb - 16);
      } else if (b.oandlig) {
        ritaEnkelText(basta ? t("Rekord: ", "Best: ") + basta : "🏆", mitt, nere, namnStorlek * 0.85, text, "center", kb - 16);
      } else {
        ritaStjarnrad(mitt, nere - namnStorlek * 0.9, namnStorlek * 1.1, stjarnor);
        if (basta) ritaEnkelText(basta + " p", mitt, nere + namnStorlek * 0.2, namnStorlek * 0.75, "#566676");
      }
    } else {
      // Liggande kort: skylten till vänster
      const r = Math.min(kh * 0.32, 34);
      const my = ky + kh / 2;
      ctx.fillStyle = oppen ? b.farg : "#8b97a3";
      oval(x + r + 14, my, r, r);
      ctx.fill();
      ritaEnkelText(b.tecken, x + r + 14, my + r * 0.05, r * 1.2, "#ffffff");
      const tx = x + r * 2 + 26;
      const hogerDel = Math.min(110, kb * 0.3);
      const tb = kb - (tx - x) - hogerDel - 8;
      const namnStorlek = Math.min(kh * 0.26, 22);
      const omStorlek = Math.max(11, namnStorlek * 0.56);
      const omRader = delaRader(oppen ? b.om : t("Klara backen före", "Clear the slope before"), omStorlek, tb).slice(0, 3);
      const forsta = my - (omRader.length - 1) * omStorlek * 0.6 - (omRader.length > 2 ? namnStorlek * 0.15 : 0);
      ritaEnkelText(b.namn, tx, forsta - namnStorlek * 0.6, namnStorlek, text, "left", tb);
      omRader.forEach((rad, n) => ritaEnkelText(rad, tx, forsta + namnStorlek * 0.65 + n * omStorlek * 1.2, omStorlek, "#566676", "left", tb));
      const hx = x + kb - hogerDel / 2 - 8;
      if (!oppen) ritaEmoji("🔒", hx, my, r);
      else if (b.oandlig) ritaEnkelText(basta ? String(basta) : "🏆", hx, my, namnStorlek, text, "center", hogerDel);
      else {
        ritaStjarnrad(hx, my - namnStorlek * 0.4, namnStorlek * 1.0, stjarnor);
        if (basta) ritaEnkelText(basta + " p", hx, my + namnStorlek * 0.65, namnStorlek * 0.7, "#566676");
      }
    }
  });
}

function ritaNedrakning() {
  const ts = Math.min(bredd, hojd) / 14;
  const y = morfarSkarmY + u * 4;
  ritaTextSomFarPlats(bana.namn, bredd / 2, y, ts * 1.2, bredd - 40, "#ffd95e");
  const rader = delaRader(bana.om, ts * 0.6, bredd - 60);
  rader.forEach((rad, n) => ritaText(rad, bredd / 2, y + ts * 1.3 + n * ts * 0.8, ts * 0.6));
  const kvar = Math.ceil((2.4 - tidSedan) / 0.8);
  const puls = 1 + ((2.4 - tidSedan) % 0.8) * 0.4;
  ritaText(String(Math.max(1, kvar)), bredd / 2, y + ts * 1.6 + rader.length * ts * 0.8 + ts * 1.2, ts * 1.8 * puls, "#ffffff");
}

function ritaResultat() {
  if (tidSedan < 0.7 || !resultat) return;
  ctx.fillStyle = "rgba(20, 35, 65, 0.55)";
  ctx.fillRect(0, 0, bredd, hojd);
  const ts = Math.min(bredd, hojd) / 14;
  const mitt = bredd / 2;
  const maxB = bredd - marginal.vanster - marginal.hoger - 40;
  let y = marginal.topp + Math.max(ts * 2, hojd * 0.14, 96);
  const rad = (text, storlek, farg) => {
    ritaTextSomFarPlats(text, mitt, y, storlek, maxB, farg || "#ffffff");
    y += storlek * 1.4;
  };

  if (resultat.klarade) {
    rad(t("I mål!", "You made it!"), ts * 1.4, "#ffd95e");
    y += ts * 0.4;
    for (let n = 0; n < 3; n++) {
      // Stjärnorna poppar fram en i taget
      const fram = begransa((tidSedan - 0.9 - n * 0.3) * 5, 0, 1);
      ritaStjarna(mitt + (n - 1) * ts * 1.9, y, ts * 0.85 * (n < resultat.stjarnor ? 0.4 + 0.6 * fram : 1), n < resultat.stjarnor ? "#f5b800" : "rgba(255, 255, 255, 0.3)");
    }
    y += ts * 1.6;
    rad(Math.floor(poang) + t(" poäng", " points"), ts * 1.0);
    if (resultat.bonus) rad(t("varav tidsbonus ", "including time bonus ") + resultat.bonus, ts * 0.55, "#d5def0");
    if (bana.portar) rad(t("Portar: ", "Gates: ") + klaradePortar + "/" + antalPortar, ts * 0.55, "#d5def0");
    if (resultat.nyttRekord) rad(t("🏆 Nytt rekord! 🏆", "🏆 New best! 🏆"), ts * 0.65, "#ffe14d");
  } else {
    rad(bana.oandlig ? t("Slut för i dag!", "That's it for today!") : t("Tre vurpor!", "Three tumbles!"), ts * 1.3, "#ffd95e");
    y += ts * 0.3;
    if (bana.oandlig) {
      rad(Math.floor(poang) + t(" poäng", " points"), ts * 1.0);
      rad(Math.floor(morfar.y) + " m", ts * 0.6, "#d5def0");
      rad(resultat.nyttRekord ? t("🏆 Nytt rekord! 🏆", "🏆 New best! 🏆") : t("Rekord: ", "Best: ") + (sparat.oandlig || 0), ts * 0.65, "#ffe14d");
    } else {
      rad(t("Morfar kom " + Math.floor(morfar.y / bana.langd * 100) + " % av vägen.", "Grandpa made it " + Math.floor(morfar.y / bana.langd * 100) + "% of the way."), ts * 0.65);
    }
  }
  if (replik) rad("👴 " + replik.text, ts * 0.6, "#ffffff");

  // Knapparna
  y += ts * 0.3;
  const val = [];
  const nasta = banIndex + 1;
  if (resultat.klarade && nasta < BANOR.length && arOppen(nasta)) val.push([t("Nästa backe ▶", "Next slope ▶"), () => startaBana(nasta)]);
  val.push([t("↻ Åk igen", "↻ Go again"), () => startaBana(banIndex)]);
  val.push([t("⛷️ Backarna", "⛷️ The slopes"), visaMeny]);
  const kh = Math.max(48, Math.min(64, hojd * 0.1));
  const enRad = maxB > 560;
  const kb = enRad ? Math.min(230, (maxB - 14 * (val.length - 1)) / val.length) : Math.min(320, maxB);
  y = Math.min(y, hojd - marginal.botten - 16 - (enRad ? kh : val.length * (kh + 12)));
  val.forEach(([text, gor], n) => {
    if (enRad) ritaKnapp(text, mitt - (val.length * kb + (val.length - 1) * 14) / 2 + n * (kb + 14), y, kb, kh, gor, n === 0);
    else ritaKnapp(text, mitt - kb / 2, y + n * (kh + 12), kb, kh, gor, n === 0);
  });
}

function rita() {
  // Pausknappen syns bara när man åker. Under pausen finns allt i pausmenyn.
  const visaPaus = lage === "spelar" || lage === "nedrakning";
  if (pausKnapp.hidden === visaPaus) pausKnapp.hidden = !visaPaus;
  const visaHem = lage !== "paus";
  if (hemKnapp.hidden === visaHem) hemKnapp.hidden = !visaHem;

  knappar = [];
  ctx.clearRect(0, 0, bredd, hojd);
  ritaVarld();
  if (lage !== "meny") ritaPanel();
  if (lage === "meny") ritaMeny();
  else if (lage === "nedrakning" || (lage === "paus" && fore === "nedrakning")) ritaNedrakning();
  else if (lage === "mal" || lage === "slut") ritaResultat();
  if (valdKnapp >= knappar.length) valdKnapp = 0;
}

// ---------- Ljud (skapas direkt i webbläsaren, inga ljudfiler behövs) ----------

let ljud = null;
function startaLjud() {
  // iPad/iPhone tillåter bara ljud efter att man tryckt på skärmen
  if (!INSTALLNINGAR.ljud) return;
  try {
    if (!ljud) ljud = new (window.AudioContext || window.webkitAudioContext)();
    Musik.lasUpp(ljud); // startar ljudet, och gör att det hörs även när iPaden står på ljudlöst
  } catch (e) {
    ljud = null;
  }
}

function spelaTon(fran, till, langd, typ, volym) {
  if (!ljud || demo) return;
  try {
    const nu = ljud.currentTime;
    const ton = ljud.createOscillator();
    const styrka = ljud.createGain();
    ton.type = typ;
    ton.frequency.setValueAtTime(fran, nu);
    ton.frequency.exponentialRampToValueAtTime(till, nu + langd);
    styrka.gain.setValueAtTime(volym, nu);
    styrka.gain.exponentialRampToValueAtTime(0.001, nu + langd);
    ton.connect(styrka);
    styrka.connect(ljud.destination);
    ton.start(nu);
    ton.stop(nu + langd);
  } catch (e) {
    // Inget ljud – spelet fungerar ändå
  }
}

// ---------- Musiken: en sportig trudelutt med bas och trummor ----------
//
//  Varje takt har åtta steg. Siffrorna är toner (60 = mellersta C, 62 = D,
//  64 = E ...) och null betyder paus. Ändra siffrorna för att göra en egen
//  melodi! "bas" är grundtonen i varje takt.

const MUSIK = {
  takt: 126,    // Slag per minut i menyn. I backarna går det fortare.
  volym: 0.5,
  bas: [36, 36, 41, 41, 33, 33, 43, 43],
  melodi: [
    [72, null, 76, 79, null, 76, 79, 84],
    [83, null, 79, null, 76, null, 79, null],
    [77, null, 81, 84, null, 81, 84, 89],
    [88, null, 84, null, 81, null, 84, null],
    [76, null, 81, 84, null, 81, 84, 88],
    [86, null, 84, null, 81, null, 76, null],
    [74, null, 79, 83, null, 79, 83, 86],
    [86, 84, 83, 79, 83, 84, 86, null],
  ],
};

let musikTakt = MUSIK.takt;
let musikPausad = false;
let musikSteg = 0;
let musikNastaTid = 0;
let brus = null; // Ett kort brus, till trummorna

function hz(ton) {
  return 440 * Math.pow(2, (ton - 69) / 12);
}

function musikTon(ton, start, langd, typ, volym) {
  const o = ljud.createOscillator();
  const g = ljud.createGain();
  o.type = typ;
  o.frequency.setValueAtTime(hz(ton), start);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.linearRampToValueAtTime(volym * MUSIK.volym, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, start + langd);
  o.connect(g);
  g.connect(ljud.destination);
  o.start(start);
  o.stop(start + langd + 0.02);
}

function trumma(start, sort) {
  if (sort === "bas") {
    // Bastrumman: en ton som faller snabbt
    const o = ljud.createOscillator();
    const g = ljud.createGain();
    o.frequency.setValueAtTime(150, start);
    o.frequency.exponentialRampToValueAtTime(45, start + 0.12);
    g.gain.setValueAtTime(0.5 * MUSIK.volym, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
    o.connect(g);
    g.connect(ljud.destination);
    o.start(start);
    o.stop(start + 0.18);
    return;
  }
  // Virvel och hi-hat: brus
  if (!brus) {
    brus = ljud.createBuffer(1, ljud.sampleRate * 0.2, ljud.sampleRate);
    const data = brus.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const k = ljud.createBufferSource();
  const filter = ljud.createBiquadFilter();
  const g = ljud.createGain();
  k.buffer = brus;
  filter.type = "highpass";
  filter.frequency.value = sort === "virvel" ? 1800 : 7000;
  const langd = sort === "virvel" ? 0.13 : 0.04;
  g.gain.setValueAtTime((sort === "virvel" ? 0.22 : 0.09) * MUSIK.volym, start);
  g.gain.exponentialRampToValueAtTime(0.001, start + langd);
  k.connect(filter);
  filter.connect(g);
  g.connect(ljud.destination);
  k.start(start);
  k.stop(start + langd + 0.02);
}

// Lägger in tonerna en liten stund i förväg, så att takten håller
function schemalaggMusik() {
  if (!ljud || !INSTALLNINGAR.musik || !Musik.arPa() || musikPausad || ljud.state !== "running") {
    musikNastaTid = 0;
    return;
  }
  try {
    const steglangd = 60 / musikTakt / 2;
    if (musikNastaTid < ljud.currentTime) musikNastaTid = ljud.currentTime + 0.05;
    while (musikNastaTid < ljud.currentTime + 0.25) {
      const takt = Math.floor(musikSteg / 8) % MUSIK.melodi.length;
      const steg = musikSteg % 8;
      const grund = MUSIK.bas[takt];
      musikTon(grund + (steg % 2 ? 12 : 0), musikNastaTid, steglangd * 0.9, "sawtooth", 0.1);
      const ton = MUSIK.melodi[takt][steg];
      if (ton) {
        musikTon(ton, musikNastaTid, steglangd * 1.6, "square", 0.05);
        musikTon(ton, musikNastaTid, steglangd * 1.6, "triangle", 0.1);
      }
      if (steg === 0 || steg === 4 || steg === 3) trumma(musikNastaTid, "bas");
      if (steg === 2 || steg === 6) trumma(musikNastaTid, "virvel");
      trumma(musikNastaTid, "hihat");
      musikSteg++;
      musikNastaTid += steglangd;
    }
  } catch (e) {
    // Webbläsaren klarar inte ljudet – spela vidare utan musik
  }
}

function spelaMal() {
  [523, 659, 784, 1047].forEach((hz, n) => setTimeout(() => spelaTon(hz, hz, 0.25, "triangle", 0.12), n * 130));
}

// ---------- Stjärnor och rekord sparas i webbläsaren på just den här enheten ----------

function lasSparat() {
  let s = null;
  try {
    s = JSON.parse(localStorage.getItem("skidor"));
  } catch (e) {
    // Privat läge e.d. – börja om från början
  }
  if (!s || typeof s !== "object") s = {};
  if (!Array.isArray(s.stjarnor)) s.stjarnor = [];
  if (!Array.isArray(s.basta)) s.basta = [];
  return s;
}

function sparaSparat() {
  try {
    localStorage.setItem("skidor", JSON.stringify(sparat));
  } catch (e) {
    // Privat läge e.d. – det sparas bara tills sidan laddas om
  }
}

// ---------- Spel-loopen: körs ungefär 60 gånger per sekund ----------

visaMeny();

let forraTiden = performance.now();
function loop(nu) {
  const dt = Math.min(0.05, (nu - forraTiden) / 1000);
  forraTiden = nu;
  kollaFart(dt);
  uppdatera(dt);
  rita();
  schemalaggMusik();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
