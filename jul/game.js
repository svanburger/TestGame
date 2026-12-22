// =====================================================================
//  TOMTENS VERKSTAD AB – ett julspel som håller hela december
//
//  Tomten är sjukskriven, så nu är det du som är chef för verkstaden.
//  Nissarna gör klappar av sig själva (även när man inte spelar). Man
//  uppgraderar våningarna, öppnar nya, klarar dagens order, öppnar en
//  lucka i julkalendern varje dag, samlar nissar och fångar guldrenen.
//  Varje dag i december ska släden till ett nytt ställe. När man har gjort
//  dagens klappar kör man släden själv, och får julstjärnor som gör att
//  allt går fortare. Sedan vilar släden till nästa dag. Nya våningar
//  öppnar efter hand i december.
//
//  Texterna finns i texter.js och grafiken i grafik.js.
//
//  Testa saker med adressen (bara när spelet körs på den egna datorn, t.ex.
//  http://localhost:8000/jul/?alla – på den riktiga sidan gör de ingenting,
//  så att ingen kan skicka en länk som raderar eller ändrar någons sparade spel):
//    ?nollstall      börja om från början
//    ?alla           massor av klappar och alla våningar öppna
//    ?dag=12         låtsas att det är 12 december
//    ?borta=7200     låtsas att man har varit borta i två timmar
//    ?guldren        guldrenen kommer var tionde sekund
//    ?besok          en besökare kommer var 20:e sekund (?besok=s-kaffe visar just den)
// =====================================================================

const INSTALLNINGAR = {
  kostnadsokning: 1.17,     // varje nivå kostar så här många gånger mer än förra
  milstolpar: [10, 25, 50, 100, 150, 200, 250, 300, 400, 500],  // dubbelt så fort vid de här nivåerna (sedan var 100:e)
  tryckAndel: 0.05,
  traffarPerStjarna: 3,
  forstaHandelse: 20,        // sekunder efter genomgången innan något händer i verkstaden första gången
  handelseMin: 25,           // sedan händer något var 25:e–50:e sekund
  handelseMax: 50,
  handelseMaxSamtidigt: 2,
  handelseFart: 0.5,         // en våning med ett problem gör så här stor del av klapparna
  handelseSjalv: 120,
  forstaBrev: 60,            // sekunder efter genomgången innan första önskebrevet kommer
  brevVanta: 240,            // sedan kommer ett nytt brev var 4:e minut (även när man inte spelar)
  brevMax: 3,                // så många brev får plats i brevlådan
  brevMinuter: 1,            // ett besvarat brev ger klappar för 1 min, plus 1 min för varje sak som stämmer
  jobbVanta: 240,            // sekunder innan samma våning har ett nytt jobb
  besokForsta: 3,           // minuter efter genomgången innan första besökaren (riskkapitalist eller säljare) kommer
  besokMin: 5,              // sedan kommer en besökare efter mellan så här många ...
  besokMax: 9,              // ... och så här många minuter
  besokVantar: 90,          // sekunder som besökaren väntar i receptionen
  roiSek: 8,                // sekunder innan Rut räknar ut ROI på ett köp som inte är en boost
  jobbMinuter: 3,            // så länge våningen går fortare efter ett jobb        // efter så här många sekunder fixar nissarna det själva (utan belöning)      // på slädturen: så många träffar i skorstenen ger en extra stjärna         // ett tryck ger 1 klapp + så här stor del av klapparna i sekunden
  bortaTimmar: 8,           // så länge nissarna jobbar när man är borta (nissekort kan ge fler timmar)
  guldrenMin: 90,           // guldrenen kommer efter mellan så här många ...
  guldrenMax: 240,          // ... och så här många sekunder
  guldrenFlygtid: 9,        // sekunder som guldrenen syns
  guldrush: { x: 5, sek: 45 },  // guldrenen kan göra att allt går 5 gånger fortare i 45 sekunder
  guldrenKlappar: 5,        // ... eller ge lika många klappar som verkstaden gör på 5 minuter (med boostarna som gäller just då)
  dagsmalMinuter: 15,       // dagens leverans: så många minuter av verkstadens klappar (räknat när dagen börjar)
  dagsmalMinst: 2e6,        // ... men aldrig mindre än så här
  orderStjarnorPerDag: 5,
  orderMinAndel: 10,        // en order om att uppgradera väljer bara våningar som gör minst så här många % av klapparna ...
  orderMaxMinuter: 20,      // ... och kräver aldrig fler nivåer än man kan köpa för så här många minuters klappar   // extrauppdrag: varje klar order ger en julstjärna, högst så här många om dagen
  leveransStjarnor: 10,     // julstjärnor för dagens leverans (plus det man träffar på slädturen)
  julaftonStjarnor: 25,     // ... och på julafton
  oppnarDag: [1, 1, 2, 3, 5, 7, 10, 13, 16, 19],  // vilken dag i december varje våning får öppnas
  stjarnBonus: 5,           // procent fortare för varje julstjärna
  kortNivaer: [1, 3, 6, 10, 15],  // så många av samma nisse behövs för nivå 1, 2, 3, 4 och 5
  kortMaxMinuter: 10,       // ett kort på en nisse som redan har max ger klappar för så här många minuter i stället
  musikVolym: 0.15,
  ljudVolym: 0.45,
  rostVolym: 0.5,
  filVolym: 1,               // de inspelade rösterna
  musikTempo: 104,
};

// Våningarna: oppna = vad det kostar att öppna, bas = första uppgraderingen,
// prod = klappar i sekunden för varje nivå
const AVD = [
  { oppna: 0, bas: 5, prod: 1 },
  { oppna: 150, bas: 60, prod: 8 },
  { oppna: 4500, bas: 1800, prod: 64 },
  { oppna: 135000, bas: 54000, prod: 500 },
  { oppna: 4e6, bas: 1.6e6, prod: 4000 },
  { oppna: 1.2e8, bas: 4.8e7, prod: 32000 },
  { oppna: 3.6e9, bas: 1.44e9, prod: 260000 },
  { oppna: 1.1e11, bas: 4.4e10, prod: 2.1e6 },
  { oppna: 3.3e12, bas: 1.32e12, prod: 1.7e7 },
  { oppna: 1e14, bas: 4e13, prod: 1.35e8 },
];

// ---------------------------------------------------------------------
//  Små hjälpare
// ---------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (n) => Math.floor(Math.random() * n);
const valj = (lista) => lista[randInt(lista.length)];
const SV = SPRAK === "sv";
// Testadresserna fungerar bara på den egna datorn (se överst i filen)
const TESTLAGE = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const PARAM = new URLSearchParams(TESTLAGE ? location.search : "");

const STORA = SV
  ? [[1e27, "kvadriljard", "kvadriljarder"], [1e24, "kvadriljon", "kvadriljoner"], [1e21, "triljard", "triljarder"], [1e18, "triljon", "triljoner"],
     [1e15, "biljard", "biljarder"], [1e12, "biljon", "biljoner"], [1e9, "miljard", "miljarder"], [1e6, "miljon", "miljoner"]]
  : [[1e27, "octillion"], [1e24, "septillion"], [1e21, "sextillion"], [1e18, "quintillion"], [1e15, "quadrillion"],
     [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]];

// Ett tal som går att läsa: 12 480, 3,4 miljoner, 120 miljarder ...
// behallNollor: 4,20 i stället för 4,2 (räknaren högst upp, så att den inte hoppar i bredd)
function fmt(n, decimaler = false, behallNollor = false) {
  if (!isFinite(n)) return "∞";
  if (n < 0) return "−" + fmt(-n, decimaler, behallNollor);
  if (decimaler && n < 10 && n % 1 !== 0) return (Math.floor(n * 10) / 10).toLocaleString(SV ? "sv-SE" : "en-GB");
  if (n < 1e6) return Math.floor(n).toLocaleString(SV ? "sv-SE" : "en-GB");
  for (const [grans, en, flera] of STORA) {
    if (n >= grans) {
      const v = n / grans;
      if (v >= 1000) break;
      let s = v < 10 ? (Math.floor(v * 100) / 100).toFixed(2) : v < 100 ? (Math.floor(v * 10) / 10).toFixed(1) : Math.floor(v).toString();
      // Ta bort nollor efter decimaltecknet (men aldrig i heltal: 120 ska vara 120)
      if (s.includes(".") && !behallNollor) s = s.replace(/0+$/, "").replace(/\.$/, "");
      if (SV) s = s.replace(".", ",");
      return s + " " + (s === "1" || !flera ? en : flera);
    }
  }
  return n.toExponential(2).replace("e+", "e");
}

// Rundar av till två värdesiffror (till belöningar och mål)
function rund(n) {
  if (n < 10) return Math.max(1, Math.round(n));
  const p = Math.pow(10, Math.floor(Math.log10(n)) - 1);
  return Math.round(n / p) * p;
}

function tidText(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sek = s % 60;
  if (h > 0) return `${h} h ${m} min`;
  return `${m}:${String(sek).padStart(2, "0")}`;
}

function minuterText(min) {
  if (min >= 60) {
    const h = min / 60;
    return (h % 1 === 0 ? h : h.toFixed(1).replace(".", SV ? "," : ".")) + " h";
  }
  return min + " min";
}

function escape(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Dagens datum (går att låtsas med ?dag=12)
function idag() {
  const d = new Date();
  if (PARAM.has("dag")) return { ar: d.getFullYear(), manad: 11, dag: Number(PARAM.get("dag")) || 1 };
  return { ar: d.getFullYear(), manad: d.getMonth(), dag: d.getDate() };
}

function datumNyckel() {
  const d = idag();
  return `${d.ar}-${d.manad + 1}-${d.dag}`;
}

// Vilken dag i spelet det är (1–24). I december är det datumet. Resten av året
// räknas dagarna från första gången man spelade, så att spelet går att spela då också.
function speldag() {
  const d = idag();
  if (d.manad === 11) return Math.max(1, Math.min(24, d.dag));
  const start = S.forstaDag || Date.now();
  const dagar = Math.floor((new Date(d.ar, d.manad, d.dag) - new Date(new Date(start).toDateString())) / 864e5);
  return Math.max(1, Math.min(24, dagar + 1));
}

// "5 DEC" eller "DAG 5"
function dagEtikett(nr = speldag()) {
  return idag().manad === 11 ? t(`${nr} DEC`, `DEC ${nr}`) : t(`DAG ${nr}`, `DAY ${nr}`);
}
function dagEtikettLiten(nr) {
  return idag().manad === 11 ? t(`${nr} december`, `December ${nr}`) : t(`dag ${nr}`, `day ${nr}`);
}

// ---------------------------------------------------------------------
//  Sparat spel
// ---------------------------------------------------------------------
function nyttSpel() {
  return {
    v: 1,
    klappar: 0,           // klappar man har att använda
    totalt: 0,            // klappar som gjorts totalt (ordrarna räknar på det här)
    allaTider: 0,
    jul: 1,
    stjarnor: 0,
    nivaer: AVD.map((_, i) => (i === 0 ? 1 : 0)),
    tryck: 0,
    guldrenFangade: 0,
    order: null,
    orderNr: 0,
    kort: {},             // nissekort: id → antal
    post: 0,              // oöppnad nissepost
    luckor: {},           // år → { lucka: valet }
    perm: { alla: 0, avd: AVD.map(() => 0) },
    boosts: [],           // { x, avd, start, slut, namn }
    guldrush: null,       // { x, slut }
    guldrenBoost: null,   // { x, slut }
    fixade: 0,            // problem man har fixat i verkstaden
    settHandelser: {},    // vilka sorters problem man har sett (för att förklara första gången)
    brev: 0,              // önskebrev som väntar i brevlådan
    nastaBrev: 0,         // när nästa brev kommer (Date.now)
    aktivtBrev: null,     // brevet man håller på med
    brevKlara: 0,
    jobb: {},             // våning → när den har ett nytt jobb (Date.now)
    jobbGjorda: 0,
    besok: 0,             // besökare man har träffat
    roi: [],              // köp som revisorn Rut ska räkna på: { namn, utlovad, kostnad, vinst, perm, nar }
    jobbTips: 0,
    dag: null,            // dagens leverans: { nyckel, nr, mal, gjort, levererat }
    leveranser: 0,
    levererade: {},       // vilka dagar (1–24) som är levererade. Missade dagar kan man ta igen.
    orderStjarnor: { nyckel: "", antal: 0 },  // julstjärnor från orderna i dag
    forstaDag: Date.now(),
    tutorial: 0,
    kopLage: 1,
    senast: Date.now(),
  };
}

let S = nyttSpel();

// ---------- Spelarna ----------
//  Varje spelare på enheten har en egen verkstad. I localStorage:
//    "jul-spelare"     [{ id, namn, ikon }]
//    "jul-aktiv"       id för den som spelade senast
//    "jul-spel-<id>"   spelarens sparade spel
//  Ett gammalt sparat spel ("jul", från innan det fanns spelare) blir den första spelaren.
//  id:t är hemligt och följer med till topplistan, så att två som heter likadant inte blandas ihop.
const IKONER = ["🦊", "🐧", "🐻", "🐰", "🦄", "🐸", "🐱", "🐶", "🦁", "🐼", "🐯", "🐨"];
const LANGSTA_SPELARNAMN = 12;
let SPELARE = [], aktivSpelare = null, laddadId = null;

function nyttId() {
  const slump = new Uint8Array(12);
  crypto.getRandomValues(slump);
  return Array.from(slump, (n) => "abcdefghijkmnpqrstuvwxyz23456789"[n % 32]).join("");
}

function sparaSpelare() {
  try {
    localStorage.setItem("jul-spelare", JSON.stringify(SPELARE));
    if (aktivSpelare) localStorage.setItem("jul-aktiv", aktivSpelare.id);
  } catch (e) { /* fullt eller privat läge */ }
}

function lasSpelare() {
  try {
    if (PARAM.has("nollstall")) {
      for (const k of Object.keys(localStorage)) if (k === "jul" || k === "jul-spelare" || k === "jul-aktiv" || k.startsWith("jul-spel-")) localStorage.removeItem(k);
    }
    SPELARE = JSON.parse(localStorage.getItem("jul-spelare")) || [];
    if (!Array.isArray(SPELARE)) SPELARE = [];
    // Det gamla spelet blir den första spelaren (med namnet man skrev senast på topplistan)
    const gammalt = localStorage.getItem("jul");
    if (gammalt && !SPELARE.length) {
      const namn = String((JSON.parse(localStorage.getItem("topplista-namn")) || [])[0] || t("Spelare 1", "Player 1")).slice(0, LANGSTA_SPELARNAMN);
      const ny = { id: nyttId(), namn, ikon: IKONER[0] };
      localStorage.setItem("jul-spel-" + ny.id, gammalt);
      SPELARE.push(ny);
      aktivSpelare = ny;
      sparaSpelare();
      localStorage.removeItem("jul");
    }
    const aktiv = localStorage.getItem("jul-aktiv");
    aktivSpelare = SPELARE.find((x) => x.id === aktiv) || SPELARE[0] || null;
  } catch (e) {
    SPELARE = [];
    aktivSpelare = null;
  }
}

// Spelarens julstjärnor (till knapparna på startskärmen)
function spelarensStjarnor(sp) {
  if (laddadId === sp.id) return S.stjarnor;
  try { return (JSON.parse(localStorage.getItem("jul-spel-" + sp.id)) || {}).stjarnor || 0; } catch (e) { return 0; }
}

function ladda() {
  S = nyttSpel();
  laddadId = aktivSpelare ? aktivSpelare.id : null;
  try {
    const sparat = laddadId && JSON.parse(localStorage.getItem("jul-spel-" + laddadId));
    if (sparat && sparat.v === 1) {
      S = Object.assign(nyttSpel(), sparat);
      S.perm = Object.assign({ alla: 0, avd: AVD.map(() => 0) }, S.perm);
      if (!sparat.levererade) {
        // Spelet vet bara hur många leveranser man har gjort, så vi räknar bakåt från den senaste dagen
        S.levererade = {};
        if (S.dag) {
          let nr = S.dag.levererat ? S.dag.nr : S.dag.nr - 1;
          for (let i = 0; i < (S.leveranser || 0) && nr >= 1; i++, nr--) S.levererade[nr] = true;
        }
      }
    }
  } catch (e) {
    // Trasigt sparat spel – börja om
  }
  if (PARAM.has("alla")) {
    S.tutorial = 99;
    S.nivaer = AVD.map(() => 30);
    S.klappar = 1e13;
    S.post = 3;
  }
  if (PARAM.has("borta")) S.senast = Date.now() - Number(PARAM.get("borta")) * 1000;
}

let borjarOm = false;   // sant när man har valt att börja om (då får inget sparas igen)
function spara() {
  if (borjarOm || !laddadId) return;
  S.senast = Date.now();
  try { localStorage.setItem("jul-spel-" + laddadId, JSON.stringify(S)); } catch (e) { /* fullt eller privat läge */ }
}

// ---------------------------------------------------------------------
//  Ekonomin
// ---------------------------------------------------------------------
function milstolpar(niva) {
  const M = INSTALLNINGAR.milstolpar;
  let n = M.filter((m) => niva >= m).length;
  const sista = M[M.length - 1];
  if (niva > sista) n += Math.floor((niva - sista) / 100);
  return n;
}

function nastaMilstolpe(niva) {
  const M = INSTALLNINGAR.milstolpar;
  const m = M.find((x) => x > niva);
  if (m) return m;
  const sista = M[M.length - 1];
  return sista + (Math.floor((niva - sista) / 100) + 1) * 100;
}

function forraMilstolpe(niva) {
  const M = INSTALLNINGAR.milstolpar;
  let f = 0;
  for (const m of M) if (m <= niva) f = m;
  const sista = M[M.length - 1];
  if (niva > sista) f = sista + Math.floor((niva - sista) / 100) * 100;
  return f;
}

// Vad det kostar att höja våning i med antal nivåer
function kostnad(i, antal = 1) {
  const r = INSTALLNINGAR.kostnadsokning;
  const n = S.nivaer[i];
  return Math.ceil(AVD[i].bas * Math.pow(r, n - 1) * (Math.pow(r, antal) - 1) / (r - 1));
}

// Hur många nivåer man har råd med
function harRadMed(i) {
  const r = INSTALLNINGAR.kostnadsokning;
  const forsta = AVD[i].bas * Math.pow(r, S.nivaer[i] - 1);
  let k = Math.floor(Math.log(1 + S.klappar * (r - 1) / forsta) / Math.log(r));
  k = Math.max(0, Math.min(k, 1000));
  while (k > 0 && kostnad(i, k) > S.klappar) k--;
  return k;
}

function kortNiva(id) {
  const antal = S.kort[id] || 0;
  return INSTALLNINGAR.kortNivaer.filter((n) => antal >= n).length;
}

let BONUS = null;
function raknaBonus() {
  const b = { avd: AVD.map((_, i) => S.perm.avd[i] || 0), alla: S.perm.alla || 0, tryck: 0, borta: 0, guldren: 0 };
  for (const n of NISSAR) {
    const niva = kortNiva(n.id);
    if (!niva) continue;
    const bo = n.bonus;
    if (bo.avd != null) b.avd[bo.avd] += bo.procent * niva;
    else if (bo.alla) b.alla += bo.alla * niva;
    else if (bo.tryck) b.tryck += bo.tryck * niva;
    else if (bo.borta) b.borta += bo.borta * niva;
    else if (bo.guldren) b.guldren += bo.guldren * niva;
  }
  BONUS = b;
}

function boostX(avd, nu) {
  let x = 1;
  for (const b of S.boosts) if (nu >= b.start && nu < b.slut && (b.avd == null || b.avd === avd)) x *= b.x;
  if (S.guldrush && nu < S.guldrush.slut) x *= S.guldrush.x;
  return x;
}

let handelser = {};          // våning → { typ, kvar, tryck, x, start, ... } (sparas inte)
let nastaHandelse = 0;       // när nästa händelse i verkstaden får komma (performance.now)

function perSek(i, medBoost = true) {
  const n = S.nivaer[i];
  if (!n) return 0;
  return AVD[i].prod * n * Math.pow(2, milstolpar(n))
    * (1 + BONUS.avd[i] / 100)
    * (1 + BONUS.alla / 100)
    * (1 + INSTALLNINGAR.stjarnBonus * S.stjarnor / 100)
    * (medBoost ? boostX(i, Date.now()) : 1)
    * (medBoost && handelser[i] ? INSTALLNINGAR.handelseFart : 1);
}

// Hur mycket mer våning i gör i sekunden om man köper antal nivåer till
function okningVidKop(i, antal) {
  const fore = perSek(i);
  S.nivaer[i] += antal;
  const efter = perSek(i);
  S.nivaer[i] -= antal;
  return efter - fore;
}

function perSekTotal(medBoost = true) {
  let s = 0;
  for (let i = 0; i < AVD.length; i++) s += perSek(i, medBoost);
  return s;
}

function tryckVarde() {
  const rush = S.guldrush && Date.now() < S.guldrush.slut ? S.guldrush.x : 1;
  return (1 + INSTALLNINGAR.tryckAndel * perSekTotal(false)) * (1 + BONUS.tryck / 100) * rush;
}

// ---------------------------------------------------------------------
//  Dagens leverans: varje dag ska släden åka en gång. Målet är så många
//  klappar som verkstaden gör på en kvart, räknat när dagen börjar. Bara
//  det man gör medan man spelar räknas (inte det nissarna gör när man är borta).
// ---------------------------------------------------------------------
function dagsmal() {
  return rund(Math.max(INSTALLNINGAR.dagsmalMinst, perSekTotal(false) * 60 * INSTALLNINGAR.dagsmalMinuter));
}

// Byter till en ny dag om datumet har ändrats. Svarar true om det blev en ny dag.
function kollaDag() {
  const nyckel = datumNyckel();
  if (S.dag && S.dag.nyckel === nyckel) return false;
  const nr = speldag();
  S.dag = { nyckel, nr, mal: dagsmal(), gjort: 0, levererat: !!S.levererade[nr] };
  return true;
}

// Dagar före i dag som inte är levererade (de kan man ta igen när dagens leverans är klar)
function missadeDagar() {
  const lista = [];
  for (let nr = 1; nr < speldag(); nr++) if (!S.levererade[nr]) lista.push(nr);
  return lista;
}

// Ta igen en missad dag: den blir dagens leverans (med ett nytt mål)
function taIgen(nr) {
  if (!S.dag.levererat || S.levererade[nr] || nr >= speldag()) return;
  S.dag = { nyckel: datumNyckel(), nr, mal: dagsmal(), gjort: 0, levererat: false, igen: true };
  stangModal();
  const L = dagensLeverans();
  LJUD.pling();
  toast(t(`📅 Nu gör vi ${dagEtikettLiten(nr)} igen: ${L.ort}! Gör ${fmt(S.dag.mal)} 🎁, så kan släden åka.`, `📅 Let's do ${dagEtikettLiten(nr)} again: ${L.ort}! Make ${fmt(S.dag.mal)} 🎁 and the sleigh can go.`));
  sagHogt("tomten", L.om, `leverans-${nr}`);
  uppdateraHud();
  spara();
}

// Extrauppdrag: julstjärnor från orderna i dag
function orderStjarnorIdag() {
  return S.orderStjarnor && S.orderStjarnor.nyckel === datumNyckel() ? S.orderStjarnor.antal : 0;
}
function orderGerStjarna() {
  return S.tutorial >= TUTORIAL.length && orderStjarnorIdag() < INSTALLNINGAR.orderStjarnorPerDag;
}

function dagensLeverans() {
  return LEVERANSER[Math.min(LEVERANSER.length, S.dag.nr) - 1];
}

function leveransRedo() {
  return !!S.dag && !S.dag.levererat && S.dag.gjort >= S.dag.mal;
}

function stjarnorIdag() {
  return S.dag && S.dag.nr >= 24 ? INSTALLNINGAR.julaftonStjarnor : INSTALLNINGAR.leveransStjarnor;
}

// aktiv = false för klappar som nissarna gjort medan man var borta
function geKlappar(n, aktiv = true) {
  S.klappar += n;
  S.totalt += n;
  S.allaTider += n;
  if (aktiv && S.dag && !S.dag.levererat) S.dag.gjort += n;
}

// Får våning i öppnas i dag?
function vaningTillaten(i) {
  return speldag() >= INSTALLNINGAR.oppnarDag[i];
}

// Lika många klappar som verkstaden gör på så här många minuter (minst lite grann i början)
function minuterKlappar(min) {
  return Math.max(perSekTotal(false) * 60 * min, 20 * min);
}

// Det en lucka kostar: lika mycket som verkstaden gör på så här många minuter (men aldrig mer än man har)
function minuterKostnad(min) {
  return Math.min(S.klappar, Math.ceil(perSekTotal(false) * 60 * min));
}

// ---------------------------------------------------------------------
//  Ljud: effekter, musik (Bjällerklang) och röster
// ---------------------------------------------------------------------
let ctx = null, effektUt = null, musikUt = null, rostUt = null;
let musikPa = true, rosterPa = true, effekterPa = true;
try {
  musikPa = localStorage.getItem("musik") !== "av";
  rosterPa = localStorage.getItem("jul-roster") !== "av";
  effekterPa = localStorage.getItem("jul-effekter") !== "av";
} catch (e) { /* då är allt på */ }

function startaLjud() {
  const forstaGangen = !ctx;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const kompressor = ctx.createDynamicsCompressor();
    kompressor.connect(ctx.destination);
    effektUt = ctx.createGain();
    effektUt.gain.value = effekterPa ? INSTALLNINGAR.ljudVolym : 0;
    effektUt.connect(kompressor);
    musikUt = ctx.createGain();
    musikUt.gain.value = musikPa ? INSTALLNINGAR.musikVolym : 0;
    musikUt.connect(kompressor);
    rostUt = ctx.createGain();
    rostUt.gain.value = INSTALLNINGAR.rostVolym;
    rostUt.connect(kompressor);
    filUt = ctx.createGain();
    filUt.gain.value = INSTALLNINGAR.filVolym;
    filUt.connect(ctx.destination);
    setInterval(schemalaggMusik, 100);
  }
  try {
    if (window.Musik) Musik.lasUpp(ctx);
    if (ctx.state !== "running") {
      const p = ctx.resume();
      if (p && p.then) p.then(spelaVantandeRost, () => {});
    } else {
      spelaVantandeRost();
    }
  } catch (e) {
    // Går inte just nu – nästa tryck provar igen
  }
  // Ljud får inte spelas förrän man har tryckt en gång. Pratade Tomten redan då? Säg det igen.
  if (forstaGangen && !vantandeRost && !panel.hidden && TUTORIAL[S.tutorial]) {
    const steg = TUTORIAL[S.tutorial];
    vantandeRost = { vem: steg.vem, text: steg.text, id: steg.id, tid: Date.now() };
    spelaVantandeRost();
  }
}

function ton(typ, frekvens, start, langd, volym, ut = effektUt, attack = 0.005) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = typ;
  o.frequency.setValueAtTime(frekvens, start);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(volym, start + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, start + langd);
  o.connect(g);
  g.connect(ut);
  o.start(start);
  o.stop(start + langd + 0.05);
}

// En liten klocka (glockenspiel): grundton plus två klingande övertoner
function klocka(frekvens, start, langd, volym, ut = effektUt) {
  ton("sine", frekvens, start, langd, volym, ut);
  ton("sine", frekvens * 2.76, start, langd * 0.5, volym * 0.3, ut);
  ton("sine", frekvens * 5.4, start, langd * 0.25, volym * 0.1, ut);
}

function brus(start, langd, volym, frekvens = 7000, ut = effektUt) {
  if (!ctx) return;
  const n = Math.floor(ctx.sampleRate * langd);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const k = ctx.createBufferSource();
  k.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = "highpass";
  f.frequency.value = frekvens;
  const g = ctx.createGain();
  g.gain.value = volym;
  k.connect(f);
  f.connect(g);
  g.connect(ut);
  k.start(start);
}

const hz = (ton) => 440 * Math.pow(2, (ton - 69) / 12);

const LJUD = {
  tryck() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const f = rand(520, 760);
    ton("sine", f, t0, 0.09, 0.25);
    ton("triangle", f * 1.5, t0 + 0.02, 0.07, 0.08);
  },
  kop() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    [84, 88, 91].forEach((n, i) => klocka(hz(n), t0 + i * 0.05, 0.35, 0.18));
  },
  nej() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    ton("triangle", 220, t0, 0.12, 0.15);
    ton("triangle", 185, t0 + 0.1, 0.16, 0.15);
  },
  fanfar() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    [72, 76, 79, 84].forEach((n, i) => {
      ton("triangle", hz(n), t0 + i * 0.11, i === 3 ? 0.7 : 0.2, 0.22);
      klocka(hz(n + 12), t0 + i * 0.11, 0.5, 0.08);
    });
    brus(t0 + 0.33, 0.4, 0.12);
  },
  pling() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    klocka(hz(88), t0, 0.6, 0.2);
    klocka(hz(95), t0 + 0.09, 0.8, 0.18);
  },
  glitter() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const skala = [79, 81, 84, 86, 88, 91, 93, 96];
    for (let i = 0; i < 10; i++) klocka(hz(skala[i % skala.length]), t0 + i * 0.05, 0.4, 0.1);
  },
  virvel() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    for (let i = 0; i < 16; i++) brus(t0 + i * 0.045, 0.05, 0.05 + i * 0.012, 2500);
  },
  bjallror() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    for (let i = 0; i < 8; i++) brus(t0 + i * 0.09 + rand(0, 0.02), 0.08, 0.15, 6000);
  },
  papper() {
    if (!ctx) return;
    brus(ctx.currentTime, 0.25, 0.25, 3000);
  },
};

// ---------- Musiken: Bjällerklang (Jingle Bells, 1857, fri att använda) ----------
// Varje takt: [ton, slag] ... (ton = MIDI-nummer, 0 = paus). Ackordet står först.
const C = [48, 52, 55], F = [41, 45, 48], G = [43, 47, 50], D = [38, 42, 45];
const LATEN = [
  // Vers
  [C, [67, 1], [76, 1], [74, 1], [72, 1]], [C, [67, 3], [67, .5], [67, .5]],
  [C, [67, 1], [76, 1], [74, 1], [72, 1]], [F, [69, 4]],
  [F, [69, 1], [77, 1], [76, 1], [74, 1]], [G, [71, 4]],
  [G, [79, 1], [79, 1], [77, 1], [74, 1]], [C, [76, 4]],
  [C, [67, 1], [76, 1], [74, 1], [72, 1]], [C, [67, 4]],
  [C, [67, 1], [76, 1], [74, 1], [72, 1]], [F, [69, 3], [69, 1]],
  [F, [69, 1], [77, 1], [76, 1], [74, 1]], [G, [79, 1], [79, 1], [79, 1], [79, 1]],
  [G, [81, 1], [79, 1], [77, 1], [74, 1]], [C, [72, 2], [79, 2]],
  // Refräng
  [C, [76, 1], [76, 1], [76, 2]], [C, [76, 1], [76, 1], [76, 2]],
  [C, [76, 1], [79, 1], [72, 1.5], [74, .5]], [C, [76, 4]],
  [F, [77, 1], [77, 1], [77, 1.5], [77, .5]], [C, [77, 1], [76, 1], [76, 1], [76, .5], [76, .5]],
  [D, [76, 1], [74, 1], [74, 1], [76, 1]], [G, [74, 2], [79, 2]],
  [C, [76, 1], [76, 1], [76, 2]], [C, [76, 1], [76, 1], [76, 2]],
  [C, [76, 1], [79, 1], [72, 1.5], [74, .5]], [C, [76, 4]],
  [F, [77, 1], [77, 1], [77, 1], [77, 1]], [C, [77, 1], [76, 1], [76, 1], [76, .5], [76, .5]],
  [G, [79, 1], [79, 1], [77, 1], [74, 1]], [C, [72, 4]],
  [C, [0, 4]], [C, [0, 4]],
];
let musikTakt = 0, musikTid = 0;

function schemalaggMusik() {
  if (!ctx || !musikPa || ctx.state !== "running" || document.hidden) {
    if (ctx) musikTid = ctx.currentTime + 0.1;
    return;
  }
  const slag = 60 / INSTALLNINGAR.musikTempo;
  if (musikTid < ctx.currentTime) musikTid = ctx.currentTime + 0.1;
  while (musikTid < ctx.currentTime + 0.5) {
    const [ackord, ...toner] = LATEN[musikTakt];
    let t0 = musikTid;
    for (const [n, langd] of toner) {
      if (n) klocka(hz(n), t0, Math.min(1.2, langd * slag * 1.3), 0.22, musikUt);
      t0 += langd * slag;
    }
    // Bas (um-pa) och ett mjukt ackord
    ton("triangle", hz(ackord[0]), musikTid, slag * 0.9, 0.3, musikUt, 0.01);
    ton("triangle", hz(ackord[0] + 7), musikTid + slag * 2, slag * 0.9, 0.24, musikUt, 0.01);
    for (const n of ackord) {
      ton("sine", hz(n + 12), musikTid + slag, slag * 0.5, 0.05, musikUt, 0.02);
      ton("sine", hz(n + 12), musikTid + slag * 3, slag * 0.5, 0.05, musikUt, 0.02);
    }
    // Bjällrorna
    for (let s = 0; s < 4; s++) brus(musikTid + s * slag, 0.06, s % 2 ? 0.05 : 0.08, 7500, musikUt);
    musikTid += 4 * slag;
    musikTakt = (musikTakt + 1) % LATEN.length;
  }
}

// ---------- Röster ----------
//  Finns det en riktig inspelning (jul/ljud/sv/lucka-4.mp3, se roster/) spelas den.
//  Annars pratar figuren nissebabbel.
//  Inspelningarna spelas genom samma ljudmotor som musiken (inte som egna
//  ljudelement), för iPad och iPhone släpper bara fram dem om man precis
//  har tryckt. Pratar någon innan ljudet har startat sparas repliken och
//  spelas vid första trycket.
let rostKalla = null, rostBuss = null, rostNr = 0, vantandeRost = null, filUt = null;
const rostBuffrar = new Map();

function tystaRost() {
  rostNr++;
  vantandeRost = null;
  if (rostKalla) { try { rostKalla.stop(); } catch (e) { /* redan slut */ } rostKalla = null; }
  if (rostBuss && ctx) {
    const g = rostBuss;
    g.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    setTimeout(() => g.disconnect(), 300);
  }
  rostBuss = null;
}

// Pratar och svarar med ungefär hur länge (sekunder) det tar
function prata(vem, text, id) {
  tystaRost();
  if (!rosterPa) return 0;
  const fil = id && SPRAK + "/" + id;
  const harFil = fil && window.ROSTFILER && window.ROSTFILER.includes(fil);
  if (!ctx || ctx.state !== "running") {
    // Ljudet har inte startat än: säg det vid första trycket
    vantandeRost = { vem, text, id, tid: Date.now() };
    return harFil ? Math.min(8, text.length * 0.06) : 0;
  }
  if (harFil) {
    spelaRostfil(fil);
    return Math.min(8, text.length * 0.06);
  }
  return babbla(vem, text);
}

async function spelaRostfil(fil) {
  const nr = rostNr;
  try {
    let buffer = rostBuffrar.get(fil);
    if (!buffer) {
      const data = await (await fetch("ljud/" + fil + ".mp3")).arrayBuffer();
      buffer = await new Promise((ok, fel) => ctx.decodeAudioData(data, ok, fel));
      rostBuffrar.set(fil, buffer);
    }
    if (nr !== rostNr) return;   // någon annan hann börja prata
    const k = ctx.createBufferSource();
    k.buffer = buffer;
    k.connect(filUt);
    k.start();
    rostKalla = k;
  } catch (e) {
    // Filen gick inte att spela – då blir det tyst den här gången
  }
}

function spelaVantandeRost() {
  const v = vantandeRost;
  if (!v || !ctx || ctx.state !== "running") return;
  vantandeRost = null;
  if (Date.now() - v.tid < 30000) prata(v.vem, v.text, v.id);
}

function babbla(vem, text) {
  const f = (FIGURER[vem] || FIGURER.nisse).babbel;
  const buss = ctx.createGain();
  buss.connect(rostUt);
  rostBuss = buss;
  const formanter = [500, 750, 1100, 1600, 2300];
  const start = ctx.currentTime + 0.03;
  const slut = start + Math.min(4.5, 0.5 + text.length * 0.03);
  let t0 = start;
  for (const ord of text.split(/\s+/)) {
    const bokstaver = ord.replace(/[^a-zåäöéü]/gi, "").length;
    const stavelser = Math.max(1, Math.round(bokstaver / 3));
    for (let s = 0; s < stavelser && t0 < slut; s++) {
      const d = (1 / f.tempo) * rand(0.75, 1.25);
      stavelse(buss, f, t0, d, valj(formanter));
      t0 += d;
    }
    if (t0 >= slut) break;
    t0 += /[.!?…]$/.test(ord) ? 0.24 : /[,:;]$/.test(ord) ? 0.12 : 0.03;
  }
  return t0 - ctx.currentTime;
}

function stavelse(buss, f, t, d, formant) {
  const o = ctx.createOscillator();
  o.type = f.typ;
  const bas = f.bas * (1 + f.spann * (Math.random() - 0.45));
  o.frequency.setValueAtTime(bas, t);
  o.frequency.linearRampToValueAtTime(bas * rand(0.88, 1.12), t + d);
  const vokal = ctx.createBiquadFilter();
  vokal.type = "bandpass";
  vokal.frequency.value = formant;
  vokal.Q.value = 2.5;
  const mjuk = ctx.createBiquadFilter();
  mjuk.type = "lowpass";
  mjuk.frequency.value = 1800;
  const g = ctx.createGain();
  const topp = f.typ === "square" || f.typ === "sawtooth" ? 0.16 : 0.32;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(topp, t + 0.02);
  g.gain.setValueAtTime(topp, t + d * 0.55);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.95);
  o.connect(vokal);
  o.connect(mjuk);
  vokal.connect(g);
  mjuk.connect(g);
  g.connect(buss);
  o.start(t);
  o.stop(t + d);
}

// Skriver fram texten bokstav för bokstav medan figuren pratar
let skrivTimer = null;
function skrivFram(el, text, sek) {
  clearInterval(skrivTimer);
  const tid = Math.max(text.length * 0.018, Math.min(sek || 0, text.length * 0.06));
  let i = 0;
  const steg = Math.max(1, Math.ceil(text.length / (tid * 33)));
  el.textContent = "";
  skrivTimer = setInterval(() => {
    i = Math.min(text.length, i + steg);
    el.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(skrivTimer);
  }, 30);
}

// Säger något högt bara om det finns en riktig röst (annars blir det för mycket babbel)
function sagHogt(vem, text, id) {
  if (window.ROSTFILER && window.ROSTFILER.includes(SPRAK + "/" + id)) prata(vem, text, id);
}

function saga(el, vem, text, id) {
  const sek = prata(vem, text, id);
  skrivFram(el, text, sek);
}

// ---------------------------------------------------------------------
//  Byggnaden
// ---------------------------------------------------------------------
const svg = $("byggnad");
const varld = $("varld");
const VY = 180;          // där första våningen börjar
const VH = 174;          // våningshöjd med bjälke
const BX = 52;           // våningarnas vänsterkant
const BB = 746;          // våningarnas bredd
let staende = false, uiSkala = 1;
let ritat = [];          // det som är ritat på varje våning: { nissar, ui }

function antalOppna() {
  return S.nivaer.filter((n) => n > 0).length;
}

function nastaLast() {
  const i = S.nivaer.indexOf(0);
  return i;
}

function nissarPa(i) {
  return Math.min(5, 1 + milstolpar(S.nivaer[i]));
}

function ritaByggnad() {
  const oppna = antalOppna();
  const last = nastaLast();
  const yMark = VY + (oppna + (last >= 0 ? 1 : 0)) * VH;
  const hojd = yMark + 150;
  staende = innerWidth < innerHeight;
  svg.setAttribute("viewBox", staende ? `28 0 794 ${hojd}` : `0 0 1024 ${hojd}`);

  const himmel = staende ? "" : `
    <circle cx="935" cy="80" r="38" fill="#f4ecc8"/><circle cx="950" cy="70" r="34" fill="#1b2a4a"/>
    <g fill="#fff">${[[870, 40], [990, 150], [900, 260], [960, 380], [880, 520]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>`;

  let vaningar = "";
  for (let i = 0; i < oppna; i++) {
    vaningar += `<g id="v${i}" transform="translate(${BX} ${VY + i * VH})">
      <g class="konst" data-vaning="${i}" clip-path="url(#klippVaning)"></g>
      <g class="maskin" data-vaning="${i}"></g><g class="ui"></g><g class="handelse"></g></g>`;
  }
  const lastY = VY + oppna * VH;
  const stallning = last >= 0 ? `<g id="last" transform="translate(${BX} ${lastY})" data-oppna="${last}"></g>` : "";

  svg.innerHTML = `
    <defs><clipPath id="klippVaning"><rect width="${BB}" height="160"/></clipPath>
      <linearGradient id="g-maskin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fb0c8"/><stop offset=".35" stop-color="#dfe8f3"/><stop offset="1" stop-color="#7d8fa9"/></linearGradient>
      <radialGradient id="g-rodknapp" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".45" stop-color="#e8302a"/><stop offset="1" stop-color="#8a1010"/></radialGradient>
      <linearGradient id="g-mark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bcd0e8"/></linearGradient></defs>
    ${himmel}
    <!-- Taket -->
    <rect x="590" y="30" width="56" height="110" fill="#7a3a2a"/><rect x="582" y="22" width="72" height="16" rx="4" fill="#f4f1ea"/>
    <g fill="#d8e0ea"><circle class="rok" cx="618" cy="10" r="12"/><circle class="rok" cx="618" cy="10" r="12" style="animation-delay:1.3s"/><circle class="rok" cx="618" cy="10" r="12" style="animation-delay:2.6s"/></g>
    <path d="M 18 ${VY - 2} L 425 24 L 832 ${VY - 2} Z" fill="url(#g-tak)"/>
    <path d="M 10 ${VY - 2} L 425 18 L 840 ${VY - 2}" fill="none" stroke="url(#g-sno)" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>
    <g transform="translate(425 112)" id="takskylt"></g>
    <!-- Väggarna -->
    <rect x="40" y="${VY - 6}" width="770" height="${yMark - VY + 8}" fill="#3a2212"/>
    ${vaningar}
    ${stallning}
    <!-- Marken -->
    <path d="M -40 ${yMark} Q 300 ${yMark - 16} 520 ${yMark - 4} T 1100 ${yMark - 10} L 1100 ${hojd + 20} L -40 ${hojd + 20} Z" fill="url(#g-mark)"/>
    ${[[-6, 0.9], [818, 1.1], [990, 0.8]].map(([x, s]) => `<g transform="translate(${x} ${yMark + 6}) scale(${s})"><path d="M 0 -120 L 34 -40 L 18 -40 L 44 0 L -44 0 L -18 -40 L -34 -40 Z" fill="#2f6b3a"/><path d="M 0 -120 L 34 -40 L 18 -40 L 44 0 L -44 0 L -18 -40 L -34 -40 Z" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 40" opacity=".8"/><rect x="-6" y="0" width="12" height="14" fill="#5a3a20"/></g>`).join("")}
    <g transform="translate(${staende ? 520 : 640} ${yMark + 96})" data-leverans style="cursor:pointer"><g id="sladeNere">
      <rect x="-110" y="-120" width="340" height="130" fill="#000" opacity="0"/>
      <use href="#slade" x="-90" y="-80" width="180" height="84" transform="scale(1.1)"/>
      ${GRAFIK.klapp(-40, -64, 1.1, 0)}${GRAFIK.klapp(-6, -66, 1, 2)}${GRAFIK.klapp(-24, -92, 0.9, 1)}
      <g transform="translate(170 4)"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g>
      <path d="M 96 -24 L 150 -40" stroke="#6b4428" stroke-width="3"/>
    </g></g>`;

  bevakaSynliga();
  ritat = [];
  for (let i = 0; i < oppna; i++) ritat[i] = { nissar: -1, ui: "" };
  ritaTakskylt();
  beraknaUiSkala();
  uppdateraVaningar(true);
  ritaMaskiner();
  ritaAllaHandelser();
}

// Våningar som inte syns på skärmen får klassen "vilar", så att deras
// animationer står still (se jul.css). Det sparar mycket ström.
const synlighet = window.IntersectionObserver ? new IntersectionObserver((poster) => {
  for (const p of poster) p.target.classList.toggle("vilar", !p.isIntersecting);
}, { rootMargin: "150px 0px" }) : null;
// Spelets ständiga animationer (nissar, maskiner, ljusslingor, blinkande
// ögon) pausas, och loopen flyttar fram dem BILDER_PER_SEK gånger i sekunden:
// bara de som syns. Varje rörelse i en SVG-bild får webbläsaren att räkna om
// och rita om sidan, och annars blev det upp till 120 gånger i sekunden.
// Korta engångsrörelser (ett kort som vänds) går som vanligt. Listan görs om
// när det kommer nya element eller en klass ändras.
let rorliga = null;
new MutationObserver((lista) => {
  if (rorliga && lista.some((m) => m.type === "attributes" || [...m.addedNodes].some((n) => n.nodeType === 1))) rorliga = null;
}).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
function flyttaAnimationer(nu) {
  if (!document.getAnimations) return;   // gamla webbläsare: då går allt som förut
  if (!rorliga) {
    rorliga = document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.getTiming().iterations === Infinity &&
      !a.effect.target.closest("#startskarm, #pausmeny, #jobbspel, #sladtur"));
    for (const a of rorliga) a.pause();
  }
  for (const a of rorliga) if (!a.effect.target.closest(".vilar")) a.currentTime = nu;
}
function bevakaSynliga() {
  if (!synlighet) return;
  synlighet.disconnect();
  for (const g of svg.querySelectorAll(":scope > g, #sladeNere")) synlighet.observe(g);
}

function beraknaUiSkala() {
  const vb = svg.viewBox.baseVal;
  const pxPerEnhet = svg.clientWidth / (vb.width || 1024);
  uiSkala = Math.max(1, Math.min(1.5, 46 / (70 * pxPerEnhet)));
}

function ritaTakskylt() {
  const el = $("takskylt");
  if (!el) return;
  const namn = t("TOMTENS VERKSTAD AB", "SANTA'S WORKSHOP INC.");
  // Under namnet: vilken dag det är (och stjärnorna)
  const extra = `<rect x="-100" y="34" width="200" height="32" rx="10" fill="#1b2a4a" stroke="#ffd23f" stroke-width="2"/>
       <text x="0" y="57" text-anchor="middle" font-size="18" font-weight="900" fill="#ffe680">📅 ${dagEtikett()}${S.stjarnor ? ` · ⭐ ${S.stjarnor}` : ""}</text>`;
  el.innerHTML = `<rect x="-180" y="-30" width="360" height="58" rx="14" fill="#3a2212" stroke="#ffd23f" stroke-width="4" filter="url(#f-skugga)"/>
    <text id="takskyltNamn" x="0" y="12" text-anchor="middle" font-size="30" font-weight="900" fill="url(#g-guld)">${namn}</text>${extra}`;
  // Krymp namnet så att det får plats på skylten (Safari klarar inte textLength)
  const text = $("takskyltNamn");
  try {
    const bredd = text.getComputedTextLength();
    if (bredd > 328) text.setAttribute("transform", `scale(${(328 / bredd).toFixed(3)} 1)`);
  } catch (e) { /* syns inte än */ }
}

// Var saker står på en våning: skylten till vänster, knappen till höger och
// maskinen i mitten. På en stående telefon blir skylten och knappen smalare
// så att maskinen får plats.
function vaningLage(i) {
  const s = uiSkala;
  const namn = VANINGAR_TEXT[i].namn.toUpperCase();
  const hel = Math.max(270, 70 + namn.length * 16);
  const sw = staende ? Math.min(hel, 250) : hel;
  const bw = staende ? 140 : 166;
  const namnFont = Math.min(24, (sw - 28) / ((namn.length + 1.6) * 0.78));
  const vanster = 14 + sw * s, hoger = BB - 14 - bw * s;
  const ms = Math.max(0.8, Math.min(1.1, (hoger - vanster - 16) / 112));
  return { s, sw, bw, namnFont, mx: (vanster + hoger) / 2, ms };
}

// Klappmaskinen: den stora röda knappen som man trycker på för att göra klappar
function maskinSvg(i) {
  const { mx, ms } = vaningLage(i);
  const ikon = VANINGAR_TEXT[i].ikon;
  const pek = i === 0 && S.tryck < 20 ? `<g class="pekfinger"><text x="34" y="-70" font-size="40">👆</text></g>` : "";
  return `<g transform="translate(${mx.toFixed(1)} 158) scale(${ms.toFixed(3)})">
    <g class="maskinkropp">
      <rect x="-62" y="-118" width="124" height="120" fill="#000" opacity="0"/>
      <rect x="-50" y="-16" width="100" height="16" rx="4" fill="#3b4558"/>
      <rect x="-44" y="-88" width="88" height="74" rx="12" fill="url(#g-maskin)" stroke="#4a5a74" stroke-width="3"/>
      <rect x="-31" y="-78" width="62" height="34" rx="7" fill="#1b2a4a" stroke="#4a5a74" stroke-width="2"/>
      <text x="0" y="-52" text-anchor="middle" font-size="24">${ikon}</text>
      <circle cx="-28" cy="-30" r="5" fill="#7ed36a" class="lampa"/><circle cx="-14" cy="-30" r="5" fill="#ffd23f" class="lampa" style="animation-delay:.4s"/>
      <rect x="40" y="-46" width="24" height="26" rx="5" fill="#3b4558"/><rect x="44" y="-42" width="20" height="18" rx="3" fill="#121a2b"/>
      <g class="maskinut"><rect x="44" y="-42" width="20" height="18" opacity="0"/></g>
    </g>
    <g class="maskinknapp">
      <rect x="-12" y="-96" width="24" height="10" fill="#3b4558"/>
      <ellipse cx="0" cy="-94" rx="32" ry="9" fill="#5a0c0c"/>
      <path d="M -28 -96 A 28 22 0 0 1 28 -96 Z" fill="url(#g-rodknapp)"/>
      <ellipse cx="-9" cy="-108" rx="9" ry="4" fill="#fff" opacity=".45"/>
    </g>${pek}
  </g>`;
}

function ritaMaskiner() {
  for (let i = 0; i < antalOppna(); i++) {
    const g = $("v" + i);
    if (g) g.querySelector(".maskin").innerHTML = maskinSvg(i);
  }
}

// Maskinen trycks ner och en klapp ploppar ut
function maskinJobbar(i) {
  const g = $("v" + i);
  const m = g && g.querySelector(".maskin > g");
  if (!m) return null;
  m.classList.remove("igang");
  void m.getBoundingClientRect();
  m.classList.add("igang");
  const ut = m.querySelector(".maskinut").getBoundingClientRect();
  return { x: ut.left + ut.width / 2 + 10, y: ut.top + ut.height / 2 };
}

// Hur stor del av verkstadens klappar våningen gör (utan boostar, så att det inte hoppar när ett jobb är igång)
function andelAv(i) {
  const total = perSekTotal(false);
  return total > 0 ? perSek(i, false) / total * 100 : 0;
}
function andelText(i) {
  const andel = andelAv(i);
  return andel > 0 && andel < 1 ? "<1 %" : Math.round(andel) + " %";
}

// Våningar som är värda att uppgradera för en order: de som gör en rejäl del av
// klapparna (annars lockar ordern en att köpa dyra nivåer som nästan inte ger något).
// Någon våning gör alltid minst 10 %, så listan blir aldrig tom.
function storaVaningar() {
  const oppna = [];
  S.nivaer.forEach((n, i) => { if (n > 0) oppna.push(i); });
  const stora = oppna.filter((i) => andelAv(i) >= INSTALLNINGAR.orderMinAndel);
  return stora.length ? stora : oppna;
}

// Vilken nivå en order kan be om på våningen: nästa milstolpe om den är nära, annars
// 5–10 nivåer till – men aldrig mer än man kan köpa för orderMaxMinuter av verkstadens
// klappar (utan boostar). 0 om inte ens en nivå ryms.
function orderMal(avd) {
  const n = S.nivaer[avd], m = nastaMilstolpe(n);
  const budget = perSekTotal(false) * 60 * INSTALLNINGAR.orderMaxMinuter;
  if (m - n <= 15 && kostnad(avd, m - n) <= budget) return m;
  let rad = 0;
  while (rad < 10 && kostnad(avd, rad + 1) <= budget) rad++;
  return rad > 0 ? n + Math.min(rad, 5 + randInt(6)) : 0;
}

// En order om att uppgradera som inte längre är rimlig: en liten våning, eller för dyr
function orderOrimlig(o) {
  if (!o || o.typ !== "niva" || o.forst != null || !S.nivaer[o.avd]) return false;
  if (!storaVaningar().includes(o.avd)) return true;
  const kvar = o.mal - S.nivaer[o.avd];
  return kvar > 0 && kostnad(o.avd, kvar) > perSekTotal(false) * 60 * INSTALLNINGAR.orderMaxMinuter;
}

// Skylten, knappen och farten på en våning
function vaningUi(i) {
  const { s, sw, bw, namnFont, mx, ms } = vaningLage(i);
  const txt = VANINGAR_TEXT[i];
  const niva = S.nivaer[i];
  const lage = S.kopLage;
  let antal = lage === "max" ? Math.max(1, harRadMed(i)) : lage;
  const kost = kostnad(i, antal);
  const kan = S.klappar >= kost;
  const etikett = lage === 1 || (lage === "max" && antal === 1)
    ? t("⬆ Uppgradera", "⬆ Upgrade")
    : t(`⬆ +${antal} nivåer`, `⬆ +${antal} levels`);
  const kostText = fmt(kost) + " 🎁";
  const nissar = 1 + milstolpar(niva);
  const nasta = nastaMilstolpe(niva), forra = forraMilstolpe(niva);
  const andel = (niva - forra) / (nasta - forra);
  const namn = txt.namn.toUpperCase();
  // Under knappen: hur mycket mer verkstaden gör i sekunden efter köpet (så mycket ökar siffran högst upp)
  const ps = okningVidKop(i, antal);
  // Den gula jobbknappen sitter vid maskinens nedre vänstra hörn (långt från den röda knappen)
  const js = staende ? 0.95 : Math.min(s, 1.2);
  const jx = mx - 54 * ms, jy = 158 - 38 * ms;
  const jobb = jobbRedo(i) && !handelser[i] ? `
    <g transform="translate(${jx.toFixed(1)} ${jy.toFixed(1)}) scale(${js})" data-jobb="${i}"><g class="jobbpuls">
      <circle r="40" fill="#000" opacity="0"/>
      <circle r="30" fill="#ffd23f" stroke="#fff" stroke-width="5" filter="url(#f-skugga)"/>
      <text y="11" text-anchor="middle" font-size="30">${Jobb.SPEL[i].ikon}</text>
      <circle cx="22" cy="-22" r="10" fill="#ff4a3a" stroke="#fff" stroke-width="3"/><text x="22" y="-17" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">!</text>
    </g></g>` : "";
  return `
    <g transform="translate(14 12) scale(${s})" filter="url(#f-skugga)">
      <rect width="${sw}" height="86" rx="12" fill="#fff8ec"/>
      <text x="14" y="33" font-size="${namnFont.toFixed(1)}" font-weight="900" fill="#2b1d0e">${txt.ikon} ${escape(namn)}</text>
      <text x="14" y="57" font-size="17" font-weight="700" fill="#6a5a4a">${t(`nivå ${niva} · ${nissar} ${nissar === 1 ? "nisse" : "nissar"}`, `level ${niva} · ${nissar} ${nissar === 1 ? "elf" : "elves"}`)} · <tspan fill="#2f7a3a" font-weight="900">🎁 ${escape(andelText(i))}</tspan></text>
      <rect x="14" y="67" width="${sw - 124}" height="8" rx="4" fill="#e8dccb"/>
      <rect x="14" y="67" width="${Math.max(6, (sw - 124) * andel)}" height="8" rx="4" fill="#ffb020"/>
      <text x="${sw - 14}" y="76" text-anchor="end" font-size="14" font-weight="900" fill="#c07a10">${t(`vid ${nasta}: ×2`, `at ${nasta}: ×2`)}</text>
    </g>
    <g transform="translate(${BB - 14} 12) scale(${s})">
      <g class="knapp${kan ? " kan" : ""}" data-knapp="${i}">
        <rect x="${-bw}" y="0" width="${bw}" height="72" rx="18" fill="${kan ? "url(#g-knappGron)" : "url(#g-knappGra)"}" filter="url(#f-skugga)"/>
        <rect x="${-bw + 4}" y="4" width="${bw - 8}" height="30" rx="14" fill="#fff" opacity=".18"/>
        <text x="${-bw / 2}" y="29" text-anchor="middle" font-size="${bw < 160 ? 16 : 19}" font-weight="900" fill="#fff">${etikett}</text>
        <text x="${-bw / 2}" y="58" text-anchor="middle" font-size="${kostText.length > (bw < 160 ? 11 : 14) ? 15 : 21}" font-weight="900" fill="#fff">${kostText}</text>
      </g>
      <rect x="${-bw + 18}" y="80" width="${bw - 36}" height="28" rx="14" fill="#000" opacity=".45"/>
      <text x="${-bw / 2}" y="100" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">+${fmt(ps, true)}/s</text>
    </g>${jobb}`;
}

function stallningUi(i) {
  const txt = VANINGAR_TEXT[i];
  const kost = AVD[i].oppna;
  const tillaten = vaningTillaten(i);
  const kan = tillaten && S.klappar >= kost;
  const s = Math.min(uiSkala, 1.3);
  const knapp = tillaten
    ? `<g class="knapp${kan ? " kan" : ""}">
        <rect x="-150" y="6" width="300" height="50" rx="16" fill="${kan ? "url(#g-knappGron)" : "url(#g-knappGra)"}"/>
        <text x="0" y="39" text-anchor="middle" font-size="21" font-weight="900" fill="#fff">${t("Öppna", "Open")} · ${fmt(kost)} 🎁</text>
      </g>`
    : `<g class="knapp">
        <rect x="-150" y="6" width="300" height="50" rx="16" fill="#5a6a8a"/>
        <text x="0" y="39" text-anchor="middle" font-size="21" font-weight="900" fill="#fff">📅 ${t("Öppnar", "Opens")} ${escape(dagEtikettLiten(INSTALLNINGAR.oppnarDag[i]))}</text>
      </g>`;
  return `
    <rect x="2" y="2" width="${BB - 4}" height="156" rx="6" fill="#1d2c50" opacity=".55" stroke="#9fb3d6" stroke-width="4" stroke-dasharray="14 10"/>
    <g fill="#8a5a34"><rect x="24" y="6" width="10" height="154"/><rect x="${BB - 34}" y="6" width="10" height="154"/>
      <rect x="10" y="48" width="${BB - 20}" height="9"/><rect x="10" y="112" width="${BB - 20}" height="9"/></g>
    <path d="M 34 57 L 140 112 M ${BB - 34} 57 L ${BB - 140} 112" stroke="#8a5a34" stroke-width="7"/>
    <g transform="translate(${BB / 2} 80) scale(${s})" filter="url(#f-skugga)">
      <rect x="-215" y="-66" width="430" height="132" rx="16" fill="#fff8ec"/>
      <text x="0" y="-32" text-anchor="middle" font-size="25" font-weight="900" fill="#2b1d0e">🔒 ${txt.ikon} ${escape(txt.namn.toUpperCase())}</text>
      <text x="0" y="-8" text-anchor="middle" font-size="15" font-weight="600" fill="#6a5a4a">${escape(tillaten ? txt.om : BYGGLOV[i % BYGGLOV.length])}</text>
      ${knapp}
    </g>`;
}

function uppdateraVaningar(allt = false) {
  const oppna = antalOppna();
  for (let i = 0; i < oppna; i++) {
    const g = $("v" + i);
    if (!g) continue;
    const r = ritat[i];
    const n = nissarPa(i);
    if (r.nissar !== n) {
      g.querySelector(".konst").innerHTML = GRAFIK.vaning(i, n);
      r.nissar = n;
    }
    const ui = vaningUi(i);
    if (allt || ui !== r.ui) {
      g.querySelector(".ui").innerHTML = ui;
      r.ui = ui;
    }
  }
  const last = $("last");
  if (last) {
    const ui = stallningUi(Number(last.dataset.oppna));
    if (allt || ui !== last._ui) {
      last.innerHTML = ui;
      last._ui = ui;
    }
  }
}

// ---------------------------------------------------------------------
//  Trycka, uppgradera och öppna
// ---------------------------------------------------------------------
const flygande = $("flygande");
let antalFlygande = 0;

function plusText(x, y, text, stor) {
  const el = document.createElement("div");
  el.className = "plus" + (stor ? " stor" : "");
  el.textContent = text;
  el.style.left = x + "px";
  el.style.top = y + "px";
  flygande.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function flygKlapp(x, y) {
  if (antalFlygande > 10) return;
  antalFlygande++;
  const el = document.createElement("div");
  el.className = "flygklapp";
  el.textContent = "🎁";
  el.style.left = x + "px";
  el.style.top = y + "px";
  flygande.appendChild(el);
  const mal = document.querySelector("#raknare .ikon").getBoundingClientRect();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.style.left = mal.left + mal.width / 2 + "px";
    el.style.top = mal.top + mal.height / 2 + "px";
    el.style.opacity = ".4";
    el.style.transform = "translate(-50%, -50%) scale(.6)";
  }));
  setTimeout(() => { el.remove(); antalFlygande--; }, 650);
}

function konfetti(x, y, antal = 36) {
  const farger = ["#ff5a5a", "#ffd23f", "#3fe07a", "#6ad1ff", "#ff8ad8", "#fff"];
  for (let i = 0; i < antal; i++) {
    const el = document.createElement("div");
    el.className = "konfetti";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.background = valj(farger);
    const v = rand(0, Math.PI * 2), d = rand(80, 260);
    el.style.setProperty("--dx", Math.cos(v) * d + "px");
    el.style.setProperty("--dy", Math.sin(v) * d + rand(60, 160) + "px");
    el.style.setProperty("--rot", rand(-720, 720) + "deg");
    flygande.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }
}

function hopp() {
  const el = document.querySelector("#raknare .antal");
  el.classList.remove("hopp");
  void el.offsetWidth;
  el.classList.add("hopp");
}

function tryckPaVaning(e, i) {
  const n = tryckVarde();
  geKlappar(n);
  S.tryck++;
  LJUD.tryck();
  plusText(e.clientX, e.clientY - 10, "+" + fmt(n));
  const ut = maskinJobbar(i);
  flygKlapp(ut ? ut.x : e.clientX, ut ? ut.y : e.clientY);
  if (S.tryck === 20) ritaMaskiner();
  tutorialHande("tryck");
}

function trycktKnapp(el) {
  el.classList.add("tryckt");
  setTimeout(() => el.classList.remove("tryckt"), 120);
}

function uppgradera(i, el) {
  const lage = S.kopLage;
  const antal = lage === "max" ? Math.max(1, harRadMed(i)) : lage;
  const kost = kostnad(i, antal);
  if (S.klappar < kost) {
    LJUD.nej();
    if (el) trycktKnapp(el);
    return;
  }
  const fore = S.nivaer[i];
  S.klappar -= kost;
  S.nivaer[i] += antal;
  if (el) trycktKnapp(el);
  LJUD.kop();
  const r = el ? el.getBoundingClientRect() : null;
  if (milstolpar(S.nivaer[i]) > milstolpar(fore)) {
    LJUD.fanfar();
    // Fler nissar (upp till fem) eller bara dubbelt så fort
    const nyNisse = Math.min(5, 1 + milstolpar(S.nivaer[i])) > Math.min(5, 1 + milstolpar(fore));
    const [lista, nyckel, vem] = nyNisse ? [REPLIKER.anstalld, "anstalld", "gunnel"] : [REPLIKER.milstolpe, "milstolpe", "kenneth"];
    const nr = nastaRad(nyckel, lista.length);
    toast(`${VANINGAR_TEXT[i].ikon} ${VANINGAR_TEXT[i].namn} ${t("nivå", "level")} ${forraMilstolpe(S.nivaer[i])}! ${lista[nr]}`);
    sagHogt(vem, lista[nr], `${nyckel}-${nr + 1}`);
    if (r) konfetti(r.left + r.width / 2, r.top + r.height / 2);
  }
  uppdateraVaningar();
  tutorialHande("uppgradera", i);
  spara();
}

// Går igenom replikerna i en lista i slumpad ordning, så att samma inte kommer två gånger i rad
const radPasar = {};
function nastaRad(nyckel, antal) {
  if (!radPasar[nyckel] || !radPasar[nyckel].length) {
    radPasar[nyckel] = [...Array(antal).keys()].sort(() => Math.random() - 0.5);
  }
  return radPasar[nyckel].pop();
}

function oppnaVaning(i) {
  const kost = AVD[i].oppna;
  if (!vaningTillaten(i)) {
    LJUD.nej();
    const txt = t(`${VANINGAR_TEXT[i].namn} öppnar ${dagEtikettLiten(INSTALLNINGAR.oppnarDag[i])}. ${BYGGLOV[i % BYGGLOV.length]}`,
      `${VANINGAR_TEXT[i].namn} opens on ${dagEtikettLiten(INSTALLNINGAR.oppnarDag[i])}. ${BYGGLOV[i % BYGGLOV.length]}`);
    toast("📅 " + txt);
    return;
  }
  if (S.klappar < kost) {
    LJUD.nej();
    toast(t(`Du behöver ${fmt(kost)} 🎁 för att öppna ${VANINGAR_TEXT[i].namn}.`, `You need ${fmt(kost)} 🎁 to open ${VANINGAR_TEXT[i].namn}.`));
    return;
  }
  S.klappar -= kost;
  S.nivaer[i] = 1;
  LJUD.fanfar();
  ritaByggnad();
  const g = $("v" + i);
  if (g) {
    g.querySelector(".konst").classList.add("vaning-ny");
    const r = g.getBoundingClientRect();
    konfetti(r.left + r.width / 2, r.top + r.height / 2, 60);
  }
  const nr = nastaRad("nyvaning", REPLIKER.nyVaning.length);
  toast(`${VANINGAR_TEXT[i].ikon} ${REPLIKER.nyVaning[nr]}`);
  sagHogt("tomten", REPLIKER.nyVaning[nr], `nyvaning-${nr + 1}`);
  spara();
}

// ---------- Ett jobb på varje våning (jobb.js) ----------
function jobbRedo(i) {
  return S.tutorial > TUTORIAL.length && S.nivaer[i] > 0 && Date.now() >= (S.jobb[i] || 0);
}

function startaJobb(i) {
  if (!jobbRedo(i) || Jobb.igang || sladenIgang) return;
  LJUD.pling();
  tystaRost();
  Jobb.starta(i, {
    ljud: { traff: () => LJUD.pling(), miss: () => LJUD.nej(), klar: () => LJUD.fanfar() },
    klar: (stjarnor) => {
      sagHogt("tomten", Jobb.SLUT[stjarnor], "jobb-slut-" + stjarnor);
      const nu = Date.now();
      const x = 1 + stjarnor;
      const belopp = minuterKlappar(stjarnor);
      S.boosts.push({ x, avd: i, start: nu, slut: nu + INSTALLNINGAR.jobbMinuter * 60000, namn: Jobb.SPEL[i].ikon + " " + t("Jobb", "Job") });
      S.jobb[i] = nu + INSTALLNINGAR.jobbVanta * 1000;
      S.jobbGjorda = (S.jobbGjorda || 0) + 1;
      geKlappar(belopp);
      spara();
      return t(`${VANINGAR_TEXT[i].ikon} ${VANINGAR_TEXT[i].namn} går <b>${x} gånger fortare</b> i ${INSTALLNINGAR.jobbMinuter} minuter, och du fick <b>${fmt(belopp)} 🎁</b>.`,
        `${VANINGAR_TEXT[i].ikon} ${VANINGAR_TEXT[i].namn} runs <b>${x} times faster</b> for ${INSTALLNINGAR.jobbMinuter} minutes, and you got <b>${fmt(belopp)} 🎁</b>.`);
    },
    stangd: () => { tystaRost(); uppdateraVaningar(true); },
  });
  const spel = Jobb.SPEL[i];
  prata("tomten", spel.titel + " " + spel.hjalp, "jobb-" + (i + 1));
}

svg.addEventListener("click", (e) => {
  const h = e.target.closest("[data-handelse]");
  if (h) { tryckPaHandelse(Number(h.dataset.handelse), e); return; }
  const knapp = e.target.closest("[data-knapp]");
  if (knapp) { uppgradera(Number(knapp.dataset.knapp), knapp); return; }
  const oppna = e.target.closest("[data-oppna]");
  if (oppna) { oppnaVaning(Number(oppna.dataset.oppna)); return; }
  const jobb = e.target.closest("[data-jobb]");
  if (jobb) { startaJobb(Number(jobb.dataset.jobb)); return; }
  if (e.target.closest("[data-leverans]")) { if (S.dag) visaLeverans(); return; }
  const vaning = e.target.closest("[data-vaning]");
  if (vaning) tryckPaVaning(e, Number(vaning.dataset.vaning));
});

const kopKnapp = $("kopLage");
function visaKopLage() {
  kopKnapp.textContent = S.kopLage === "max" ? "Max" : "×" + S.kopLage;
}
kopKnapp.addEventListener("click", () => {
  S.kopLage = S.kopLage === 1 ? 10 : S.kopLage === 10 ? "max" : 1;
  visaKopLage();
  LJUD.tryck();
  uppdateraVaningar();
});

// ---------------------------------------------------------------------
//  Ordrarna
// ---------------------------------------------------------------------
function antalLuckorOppnade() {
  let n = 0;
  for (const ar in S.luckor) n += Object.keys(S.luckor[ar]).length;
  return n;
}

function unikaNissar() {
  return NISSAR.filter((n) => S.kort[n.id]).length;
}

function startVarde(typ) {
  return { tryck: S.tryck, klappar: S.totalt, guldren: S.guldrenFangade, lucka: antalLuckorOppnade(), fixa: S.fixade, brev: S.brevKlara, jobb: S.jobbGjorda }[typ] || 0;
}

function slumpOrder() {
  const ps = Math.max(1, perSekTotal(false));
  const nivaVal = storaVaningar().map((avd) => ({ avd, mal: orderMal(avd) })).filter((x) => x.mal > 0);
  const val = [
    () => ({ typ: "klappar", mal: rund(ps * rand(150, 300)), ort: randInt(ORTER.length) }),
    () => ({ typ: "tryck", mal: 20 + 5 * randInt(9) }),
  ];
  if (nivaVal.length) val.push(() => ({ typ: "niva", ...valj(nivaVal) }));
  if (S.orderNr % 4 === 2) val.push(() => ({ typ: "guldren", mal: 1 }));
  if (S.fixade > 0) val.push(() => ({ typ: "fixa", mal: 2 + randInt(3) }));
  if (S.brevKlara > 0 || S.brev > 0) val.push(() => ({ typ: "brev", mal: 1 }));
  if (S.jobbGjorda > 0) val.push(() => ({ typ: "jobb", mal: 2 + randInt(2) }));
  const last = nastaLast();
  if (last > 0 && vaningTillaten(last) && AVD[last].oppna < ps * 1200) val.push(() => ({ typ: "oppna", avd: last }), () => ({ typ: "oppna", avd: last }));
  let o = valj(val)();
  if (S.order && o.typ === S.order.typ) o = valj(val)();
  o.beloning = S.orderNr % 3 === 2 ? { post: 1 } : { klappar: rund(ps * rand(60, 150)) };
  return o;
}

function nyOrder() {
  let o;
  const f = S.jul === 1 && ORDER_FORST[S.orderNr];
  // (en order om att öppna en våning som inte får öppnas än hoppas över)
  if (f && !(f.typ === "oppna" && !vaningTillaten(f.avd)) && !(f.typ === "niva" && !S.nivaer[f.avd] && !vaningTillaten(f.avd))) {
    o = { forst: S.orderNr, typ: f.typ, mal: f.mal, avd: f.avd, beloning: { ...f.beloning } };
  } else {
    o = slumpOrder();
  }
  o.start = startVarde(o.typ);
  S.order = o;
}

function orderText(o) {
  if (o.forst != null) return ORDER_FORST[o.forst].text;
  const namn = o.avd != null ? VANINGAR_TEXT[o.avd].namn : "";
  switch (o.typ) {
    case "klappar": return t(`${fmt(o.mal)} klappar till ${ORTER[o.ort]}`, `${fmt(o.mal)} presents for ${ORTER[o.ort]}`);
    case "niva": return t(`${namn} till nivå ${o.mal}`, `${namn} to level ${o.mal}`);
    case "tryck": return t(`Tryck ${o.mal} gånger på klappmaskinerna`, `Press the present machines ${o.mal} times`);
    case "guldren": return t("Fånga en guldren", "Catch a golden reindeer");
    case "fixa": return t(`Fixa ${o.mal} problem i verkstaden`, `Fix ${o.mal} problems in the workshop`);
    case "brev": return t("Svara på ett önskebrev 📮", "Answer a wish letter 📮");
    case "jobb": return t(`Gör ${o.mal} jobb på våningarna ⭐`, `Do ${o.mal} jobs on the floors ⭐`);
    case "oppna": return t(`Öppna ${namn}`, `Open ${namn}`);
    default: return "";
  }
}

function orderAndel(o) {
  switch (o.typ) {
    case "tryck": return (S.tryck - o.start) / o.mal;
    case "klappar": return (S.totalt - o.start) / o.mal;
    case "guldren": return (S.guldrenFangade - o.start) / (o.mal || 1);
    case "fixa": return (S.fixade - o.start) / o.mal;
    case "brev": return (S.brevKlara - o.start) / o.mal;
    case "jobb": return (S.jobbGjorda - o.start) / o.mal;
    case "lucka": return antalLuckorOppnade() > o.start ? 1 : 0;
    case "niva": return S.nivaer[o.avd] / o.mal;
    case "oppna": return S.nivaer[o.avd] > 0 ? 1 : 0;
    case "persek": return perSekTotal(false) / o.mal;
    case "nissar": return unikaNissar() / o.mal;
    default: return 0;
  }
}

function beloningText(b) {
  const stjarna = orderGerStjarna() ? " +1 ⭐" : "";
  if (b.post) return t(`${b.post} nissepost 📬`, `${b.post} elf mail 📬`) + stjarna;
  return `+${fmt(b.klappar)} 🎁` + stjarna;
}

function hamtaOrder() {
  const o = S.order;
  if (!o || orderAndel(o) < 1) {
    // Inte klar än: visa vad som gäller
    if (o) toast(`${orderText(o)} → ${beloningText(o.beloning)}`);
    return;
  }
  const r = $("order").getBoundingClientRect();
  LJUD.fanfar();
  konfetti(r.left + r.width / 2, r.top + r.height / 2);
  if (o.beloning.klappar) {
    geKlappar(o.beloning.klappar);
    plusText(r.left + r.width / 2, r.bottom + 20, "+" + fmt(o.beloning.klappar), true);
  }
  if (o.beloning.post) {
    S.post += o.beloning.post;
    toast(t("Nissepost! Tryck på 🧝 för att öppna.", "Elf mail! Tap 🧝 to open it."));
  }
  if (orderGerStjarna()) {
    S.orderStjarnor = { nyckel: datumNyckel(), antal: orderStjarnorIdag() + 1 };
    S.stjarnor++;
    raknaBonus();
    plusText(r.left + r.width / 2, r.bottom + 50, "+1 ⭐", true);
    skickaTillTopplistan();
  }
  S.orderNr++;
  nyOrder();
  spara();
}
$("order").addEventListener("click", hamtaOrder);

// ---------------------------------------------------------------------
//  Rutor (modal), toast och kö
// ---------------------------------------------------------------------
const modal = $("modal");
const ruta = modal.querySelector(".ruta");
const ko = [];
let modalStangd = null;

function oppnaModal(html, { bred = false, stangbar = true, vidStangning = null } = {}) {
  ruta.className = "ruta" + (bred ? " bred" : "");
  ruta.innerHTML = (stangbar ? `<button class="stang" type="button" data-stang aria-label="${t("Stäng", "Close")}">✕</button>` : "") + html;
  ruta.dataset.stangbar = stangbar ? "1" : "";
  modal.hidden = false;
  modalStangd = vidStangning;
  ruta.scrollTop = 0;
}

function stangModal() {
  modal.hidden = true;
  ruta.innerHTML = "";
  tystaRost();
  clearInterval(skrivTimer);
  const f = modalStangd;
  modalStangd = null;
  if (f) f();
  if (!ko.length) visaNyTakt();   // (kommer det ett kort efter luckan väntar vi tills det är stängt)
  setTimeout(nastaIKo, 250);
}

// ---------- Nya nissar och luckor som ger något för alltid ----------
//  Medan man läser kortet visar siffran högst upp den gamla takten. När rutan
//  stängs hoppar den upp, blinkar och visar hur mycket mer det blev.
//  Samma sak med paketen man får för ett kort som redan har max: de räknas
//  direkt (så att de inte kan försvinna), men syns högst upp först när kortet stängs.
let taktFore = null;   // takten (utan boostar) innan kortet, eller null
let doldaKlappar = 0;  // paket från max-kort som inte visas högst upp än
function frysTakt() {
  if (taktFore == null) taktFore = perSekTotal(false);
}
function visaNyTakt() {
  const dolda = doldaKlappar;
  doldaKlappar = 0;
  let okning = 0;
  if (taktFore != null) {
    const fore = taktFore;
    taktFore = null;
    const efter = perSekTotal(false);
    // Ökningen i den takt som syns (med boostarna som gäller just nu)
    if (efter > fore * 1.0001) okning = perSekTotal() * (1 - fore / efter);
  }
  if (!dolda && !okning) return;
  uppdateraHud();
  // "+X" som glider ner under siffrorna (ovanpå allt, så att den syns över HUD:en)
  let y = el.persek.getBoundingClientRect().bottom + 4;
  const blinka = (mal, text) => {
    mal.classList.remove("okat");
    void mal.getBoundingClientRect();
    mal.classList.add("okat");
    const plus = document.createElement("div");
    plus.className = "hudplus";
    plus.textContent = text;
    plus.style.left = el.persek.getBoundingClientRect().left + "px";
    plus.style.top = y + "px";
    y += 34;
    document.body.appendChild(plus);
    setTimeout(() => plus.remove(), 2200);
  };
  if (dolda) blinka(el.antal.parentElement, `+${fmt(dolda, false, true)} 🎁`);
  if (okning) blinka(el.persek, `+${fmt(okning, true)}/s`);
  LJUD.pling();
}

function iKo(f) {
  ko.push(f);
  if (modal.hidden) nastaIKo();
}

function nastaIKo() {
  if (!modal.hidden || !ko.length) return;
  ko.shift()();
}

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-stang]")) { stangModal(); return; }
  if (e.target === modal && ruta.dataset.stangbar) stangModal();
});

let toastTimer = null;
function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.hidden = false;
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, Math.max(3200, text.length * 70));
}

// ---------------------------------------------------------------------
//  Julkalendern
// ---------------------------------------------------------------------
function arNyckel() {
  return String(idag().ar);
}

function luckaOppnad(nr) {
  const ar = S.luckor[arNyckel()];
  return ar && ar[nr] != null;
}

function luckaTillganglig(nr) {
  const d = idag();
  if (d.manad !== 11) return true;
  return nr <= d.dag;
}

function oppnaBaraLuckor() {
  const lista = [];
  for (let nr = 1; nr <= 24; nr++) if (luckaTillganglig(nr) && !luckaOppnad(nr)) lista.push(nr);
  return lista;
}

const LUCKORDNING = [7, 15, 1, 22, 10, 18, 3, 13, 24, 5, 20, 9, 16, 2, 12, 21, 6, 17, 11, 4, 23, 14, 8, 19];

function visaKalender() {
  const d = idag();
  const html = LUCKORDNING.map((nr) => {
    const oppnad = luckaOppnad(nr), kan = luckaTillganglig(nr);
    const klass = oppnad ? "oppnad" : !kan ? "last" : d.manad === 11 && nr === Math.min(d.dag, 24) ? "idag" : "";
    return `<button class="lucka ${klass}" type="button" data-lucka="${nr}">${oppnad ? "✓" : nr}${oppnad ? `<small>${nr}</small>` : !kan ? `<small>${nr} dec</small>` : ""}</button>`;
  }).join("");
  oppnaModal(`<h2>${t("📅 Julkalendern", "📅 Advent calendar")}</h2>
    <p class="liten">${d.manad === 11 ? t("En ny lucka varje dag fram till julafton.", "A new door every day until Christmas Eve.") : t("Alla luckor går att öppna. Varje lucka ger ett val.", "Every door can be opened. Each door gives you a choice.")}</p>
    <div class="kalender">${html}</div>`, { bred: true });
}

ruta.addEventListener("click", (e) => {
  const l = e.target.closest("[data-lucka]");
  if (l) {
    const nr = Number(l.dataset.lucka);
    if (!luckaTillganglig(nr)) {
      LJUD.nej();
      toast(t(`Lucka ${nr} öppnas den ${nr} december.`, `Door ${nr} opens on December ${nr}.`));
      return;
    }
    LJUD.papper();
    visaLucka(nr);
    return;
  }
  const v = e.target.closest("[data-val]");
  if (v) { valjLucka(Number(v.dataset.nr), Number(v.dataset.val)); return; }
  const k = e.target.closest("[data-nkort]");
  if (k) { visaNisse(k.dataset.nkort, { tillbaka: true }); return; }
  const p = e.target.closest("[data-post]");
  if (p) { visaPost(); return; }
  const reg = e.target.closest("[data-register]");
  if (reg) { visaRegister(); return; }
  const kal = e.target.closest("[data-kalender]");
  if (kal) { visaKalender(); return; }
  const ny = e.target.closest("[data-nyjul]");
  if (ny) { skickaSladen(); return; }
  if (e.target.closest("[data-ova]")) { const tur = S.senasteTur || dagensLeverans(); ovningstur(tur.tema, tur.ort); return; }
  const hamta = e.target.closest("[data-hamta]");
  if (hamta) { hamtaBorta(); return; }
  const ti = e.target.closest("[data-taigen]");
  if (ti) { taIgen(Number(ti.dataset.taigen)); return; }
  const bv = e.target.closest("[data-besokval]");
  if (bv) { valjBesok(Number(bv.dataset.besokval)); return; }
  const tut = e.target.closest("[data-oppnakuvert]");
  if (tut) { oppnaKuvert(); return; }
});

function effektRader(e) {
  const rader = [];
  if (e.klappar) rader.push({ text: `+${fmt(minuterKlappar(e.klappar))} 🎁` });
  if (e.kostar) rader.push({ text: `−${fmt(minuterKostnad(e.kostar))} 🎁`, dalig: true });
  if (e.boost) {
    for (const b of [].concat(e.boost)) {
      const var_ = b.avd != null ? t(` i ${VANINGAR_TEXT[b.avd].namn}`, ` in ${VANINGAR_TEXT[b.avd].namn}`) : "";
      const nar = b.efter ? t(`, om ${minuterText(b.efter)}`, `, in ${minuterText(b.efter)}`) : "";
      rader.push({ text: `${b.x >= 1 ? "⚡" : "🐌"} ×${String(b.x).replace(".", SV ? "," : ".")}${var_} · ${minuterText(b.min)}${nar}`, dalig: b.x < 1 });
    }
  }
  if (e.guldren) rader.push({ text: t(`🦌 Guldrenen ×${e.guldren.x} så ofta · ${minuterText(e.guldren.min)}`, `🦌 Golden reindeer ×${e.guldren.x} as often · ${minuterText(e.guldren.min)}`) });
  if (e.perm) {
    if (e.perm.alla) rader.push({ text: t(`⭐ +${e.perm.alla} % på allt, för alltid`, `⭐ +${e.perm.alla}% on everything, forever`) });
    if (e.perm.avd) rader.push({ text: t(`⭐ +${e.perm.avd[1]} % i ${VANINGAR_TEXT[e.perm.avd[0]].namn}, för alltid`, `⭐ +${e.perm.avd[1]}% in ${VANINGAR_TEXT[e.perm.avd[0]].namn}, forever`) });
  }
  if (e.kort) {
    const n = NISSAR.find((x) => x.id === e.kort);
    const max = kortMax(e.kort) ? t(` (MAX: +${fmt(minuterKlappar(INSTALLNINGAR.kortMaxMinuter))} 🎁 i stället)`, ` (MAX: +${fmt(minuterKlappar(INSTALLNINGAR.kortMaxMinuter))} 🎁 instead)`) : "";
    rader.push({ text: t(`🃏 Nissekort: ${n ? n.namn : e.kort}`, `🃏 Elf card: ${n ? n.namn : e.kort}`) + max });
  }
  if (e.post) rader.push({ text: t(`📬 ${e.post} nissepost`, `📬 ${e.post} elf mail`) });
  return rader;
}

function chips(rader) {
  return rader.map((r) => `<span class="chip${r.dalig ? " dalig" : ""}">${escape(r.text)}</span>`).join("");
}

function luckBildSvg(nr) {
  return `<svg class="bild" viewBox="0 0 660 230" aria-hidden="true">${GRAFIK.luckBild({ ...LUCKOR[nr - 1], nr })}</svg>`;
}

function visaLucka(nr) {
  const l = LUCKOR[nr - 1];
  const fig = FIGURER[l.vem] || FIGURER.nisse;
  const valt = luckaOppnad(nr) ? S.luckor[arNyckel()][nr] : null;
  const valHtml = valt == null
    ? `<div class="knapprad">${l.val.map((v, i) => `<button class="val${i ? " andra" : ""}" type="button" data-nr="${nr}" data-val="${i}">${escape(v.text)}<span class="effekt">${effektRader(v.effekt).map((r) => escape(r.text)).join(" · ")}</span></button>`).join("")}</div>`
    : `<p class="liten">${t("Du valde:", "You chose:")} <b>${escape(l.val[valt].text)}</b></p><p>”${escape(l.val[valt].svar)}”</p>
       <div class="knapprad"><button class="menyknapp sekundar" type="button" data-kalender>${t("📅 Till kalendern", "📅 Back to calendar")}</button></div>`;
  oppnaModal(`${luckBildSvg(nr)}
    <div class="vem">${t("Lucka", "Door")} ${nr} · ${escape(fig.namn)}</div>
    <h2>${escape(l.rubrik)}</h2>
    <p class="repl" id="luckText"></p>
    <div id="luckVal">${valHtml}</div>`);
  if (valt == null) saga($("luckText"), l.vem, l.text, `lucka-${nr}`);
  else $("luckText").textContent = l.text;
}

function valjLucka(nr, i) {
  if (luckaOppnad(nr)) return;
  const l = LUCKOR[nr - 1];
  const v = l.val[i];
  const ar = arNyckel();
  S.luckor[ar] = S.luckor[ar] || {};
  S.luckor[ar][nr] = i;
  const rader = effektRader(v.effekt);
  const kort = tillampaEffekt(v.effekt);
  LJUD.pling();
  $("luckVal").innerHTML = `<p class="liten">${t("Du valde:", "You chose:")} <b>${escape(v.text)}</b></p>
    <p class="repl" id="luckSvar"></p><div>${chips(rader)}</div>
    <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("Toppen!", "Great!")}</button></div>`;
  saga($("luckSvar"), l.vem, v.svar, `lucka-${nr}-${i + 1}`);
  if (kort) iKo(() => visaKortAvslojande(kort));
  uppdateraLuckKnapp();
  spara();
}

function tillampaEffekt(e) {
  const nu = Date.now();
  if (e.kort || e.perm) frysTakt();
  if (e.klappar) geKlappar(minuterKlappar(e.klappar));
  if (e.kostar) S.klappar = Math.max(0, S.klappar - minuterKostnad(e.kostar));
  if (e.boost) {
    for (const b of [].concat(e.boost)) {
      const start = nu + (b.efter || 0) * 60000;
      S.boosts.push({ x: b.x, avd: b.avd, start, slut: start + b.min * 60000, namn: b.namn });
    }
  }
  if (e.guldren) {
    S.guldrenBoost = { x: e.guldren.x, slut: nu + e.guldren.min * 60000 };
    planeraGuldren();
  }
  if (e.perm) {
    if (e.perm.alla) S.perm.alla += e.perm.alla;
    if (e.perm.avd) S.perm.avd[e.perm.avd[0]] += e.perm.avd[1];
  }
  let kort = null;
  if (e.kort) kort = geKort(e.kort);
  if (e.post) S.post += e.post;
  raknaBonus();
  return kort;
}

function uppdateraLuckKnapp() {
  const d = idag();
  const kvar = oppnaBaraLuckor();
  let nr;
  if (d.manad === 11) nr = Math.min(d.dag, 24);
  else nr = kvar.length ? kvar[0] : 24;
  $("luckNr").textContent = nr;
  $("luckUtrop").hidden = !kvar.length;
  $("luckKnapp").classList.toggle("ny", kvar.length > 0);
}

$("luckKnapp").addEventListener("click", () => {
  LJUD.papper();
  const kvar = oppnaBaraLuckor();
  const d = idag();
  const idagNr = d.manad === 11 ? Math.min(d.dag, 24) : null;
  if (idagNr && kvar.includes(idagNr)) visaLucka(idagNr);
  else visaKalender();
});

// ---------------------------------------------------------------------
//  Nissarna: kort, nissepost och registret
// ---------------------------------------------------------------------
const SALLSYNT = {
  vanlig: { namn: t("Vanlig", "Common"), vikt: 60 },
  ovanlig: { namn: t("Ovanlig", "Uncommon"), vikt: 28 },
  sallsynt: { namn: t("Sällsynt", "Rare"), vikt: 10 },
  legendarisk: { namn: t("Legendarisk", "Legendary"), vikt: 2 },
};

function kortMax(id) {
  return kortNiva(id) >= INSTALLNINGAR.kortNivaer.length;
}

// Nissar som redan har max kommer inte i nisseposten. Är alla i en grupp
// klara fördelas den gruppens chans på de andra.
function slumpaNisse() {
  const kvar = NISSAR.filter((n) => !kortMax(n.id));
  if (!kvar.length) return valj(NISSAR);   // alla har max: geKort ger klappar i stället
  const grupper = Object.entries(SALLSYNT).filter(([k]) => kvar.some((n) => n.sallsynt === k));
  let r = Math.random() * grupper.reduce((summa, [, v]) => summa + v.vikt, 0);
  let grupp = grupper[grupper.length - 1][0];
  for (const [k, v] of grupper) {
    if (r < v.vikt) { grupp = k; break; }
    r -= v.vikt;
  }
  return valj(kvar.filter((n) => n.sallsynt === grupp));
}

function geKort(id) {
  const fore = kortNiva(id);
  if (kortMax(id)) {
    // Redan max (kan hända med ett kort från en lucka): klappar i stället
    const klappar = minuterKlappar(INSTALLNINGAR.kortMaxMinuter);
    geKlappar(klappar);
    doldaKlappar += klappar;   // syns högst upp när kortet stängs (se visaNyTakt)
    return { id, max: true, klappar };
  }
  S.kort[id] = (S.kort[id] || 0) + 1;
  raknaBonus();
  return { id, ny: S.kort[id] === 1, hojd: kortNiva(id) > fore && fore > 0 };
}

function bonusText(n, niva) {
  const b = n.bonus, k = Math.max(1, niva);
  if (b.avd != null) return t(`+${b.procent * k} % i ${VANINGAR_TEXT[b.avd].namn}`, `+${b.procent * k}% in ${VANINGAR_TEXT[b.avd].namn}`);
  if (b.alla) return t(`+${b.alla * k} % på alla våningar`, `+${b.alla * k}% on every floor`);
  if (b.tryck) return t(`+${b.tryck * k} % för varje tryck`, `+${b.tryck * k}% per tap`);
  if (b.borta) return t(`Nissarna jobbar ${b.borta * k} h till när du är borta`, `Elves work ${b.borta * k} more hours while you're away`);
  if (b.guldren) return t(`Guldrenen kommer ${b.guldren * k} % oftare`, `Golden reindeer comes ${b.guldren * k}% more often`);
  return "";
}

function figurSvg(n, klass = "figur", stil = "") {
  return `<svg class="${klass}" viewBox="-78 -132 156 140" aria-hidden="true" style="${stil}">${GRAFIK.nisseFigur(n)}</svg>`;
}

// res: vad som just hände med kortet (från geKort), när det visas efter nisseposten
function kortHtml(n, { ny = false, res = null } = {}) {
  const antal = S.kort[n.id] || 0, niva = kortNiva(n.id);
  const nasta = INSTALLNINGAR.kortNivaer[niva];
  const stjarnor = "★".repeat(niva) + "☆".repeat(5 - niva);
  return `<div class="stortkort ${n.sallsynt}${ny ? " nyttkort" : ""}">
    ${ny && (n.sallsynt === "legendarisk" || n.sallsynt === "sallsynt") ? `<div class="stralar"></div>` : ""}
    ${figurSvg(n)}
    <span class="sallsynthet">${SALLSYNT[n.sallsynt].namn}</span>
    <h2>${escape(n.namn)}, ${n.alder} ${t("år", "")}</h2>
    <div class="nkort-niva" style="color:#e8961a;font-weight:900">${stjarnor} ${t("nivå", "level")} ${niva}${nasta ? ` · ${antal}/${nasta} ${t("kort", "cards")}` : " · MAX"}</div>
    <div class="bonus">${escape(bonusText(n, niva))}</div>
    ${res ? kortLage(n, res, niva, nasta) : ""}
    <p>${escape(n.spec)}</p>
    <dl><dt>${t("Gillar", "Likes")}</dt><dd>${escape(n.gillar)}</dd><dt>${t("Ogillar", "Dislikes")}</dt><dd>${escape(n.ogillar)}</dd></dl>
    <p class="citat" id="kortCitat">”${escape(n.citat)}”</p>
  </div>`;
}

// Vad kortet gav den här gången (under bonusen)
function kortLage(n, res, niva, nasta) {
  let txt;
  if (res.max) txt = t(`${n.namn} har redan MAX. Du fick ${fmt(res.klappar)} 🎁 i stället!`, `${n.namn} is already MAX. You got ${fmt(res.klappar)} 🎁 instead!`);
  else if (res.ny) return "";
  else if (res.hojd) txt = t(`⬆️ Förut: ${bonusText(n, niva - 1)}`, `⬆️ Before: ${bonusText(n, niva - 1)}`);
  else txt = t(`Ingen ökning den här gången. Med ${nasta} kort: ${bonusText(n, niva + 1)}`, `No increase this time. With ${nasta} cards: ${bonusText(n, niva + 1)}`);
  return `<p class="kortlage">${escape(txt)}</p>`;
}

function visaKortAvslojande(res) {
  const n = NISSAR.find((x) => x.id === res.id);
  if (!n) return;
  const rubrik = res.max ? t("Redan MAX!", "Already MAX!") : res.ny ? t("Ny nisse!", "New elf!") : res.hojd ? t("Nivå upp!", "Level up!") : t("En till!", "Another one!");
  oppnaModal(`<h2>${rubrik}</h2>${kortHtml(n, { ny: true, res })}
    <div class="knapprad">${S.post > 0 ? `<button class="menyknapp" type="button" data-post>📬 ${t("Öppna nästa", "Open the next")} (${S.post})</button>` : ""}
      <button class="menyknapp${S.post > 0 ? " sekundar" : ""}" type="button" data-stang>${t("Välkommen till jobbet!", "Welcome aboard!")}</button></div>`);
  LJUD.fanfar();
  if (n.sallsynt === "legendarisk" || n.sallsynt === "sallsynt") setTimeout(LJUD.glitter, 300);
  const r = ruta.getBoundingClientRect();
  konfetti(r.left + r.width / 2, r.top + 120, n.sallsynt === "legendarisk" ? 90 : 40);
  setTimeout(() => prata(FIGURER[n.id] ? n.id : "nisse", n.citat, `nisse-${n.id}`), 700);
  uppdateraPostKnapp();
}

function visaPost() {
  if (S.post <= 0) { visaRegister(); return; }
  oppnaModal(`<h2>${t("📬 Nissepost!", "📬 Elf mail!")}</h2>
    <p>${t("Någon har sökt jobb i verkstaden.", "Someone has applied for a job at the workshop.")}</p>
    <button class="kuvert" type="button" data-oppnakuvert aria-label="${t("Öppna", "Open")}">✉️</button>
    <p class="liten">${t("Tryck på kuvertet", "Tap the envelope")}${S.post > 1 ? ` · ${S.post} ${t("brev", "letters")}` : ""}</p>`);
}

// Hindrar att ett snabbt dubbeltryck öppnar två brev (då syns bara det andra kortet)
let kuvertOppnas = false;

function oppnaKuvert() {
  if (kuvertOppnas || S.post <= 0) return;
  kuvertOppnas = true;
  S.post--;
  frysTakt();
  const n = slumpaNisse();
  const res = geKort(n.id);
  spara();
  LJUD.virvel();
  const k = ruta.querySelector(".kuvert");
  if (k) k.style.animation = "skaka .15s linear infinite";
  setTimeout(() => { kuvertOppnas = false; visaKortAvslojande(res); }, 800);
}

function visaNisse(id, { tillbaka = false } = {}) {
  const n = NISSAR.find((x) => x.id === id);
  if (!n) return;
  oppnaModal(`${kortHtml(n)}<div class="knapprad">${tillbaka ? `<button class="menyknapp sekundar" type="button" data-register>${t("← Tillbaka", "← Back")}</button>` : ""}</div>`);
  prata(FIGURER[n.id] ? n.id : "nisse", n.citat, `nisse-${n.id}`);
}

function visaRegister() {
  const kort = NISSAR.map((n) => {
    const har = S.kort[n.id];
    if (!har) return `<div class="nkort saknas ${n.sallsynt}">${figurSvg(n, "", "filter:brightness(0);opacity:.22")}<b>?</b><span class="stjarnor">${SALLSYNT[n.sallsynt].namn}</span></div>`;
    const niva = kortNiva(n.id);
    return `<button class="nkort ${n.sallsynt}" type="button" data-nkort="${n.id}">${figurSvg(n, "")}<b>${escape(n.namn)}</b><span class="stjarnor">${"★".repeat(niva)}${"☆".repeat(5 - niva)}</span></button>`;
  }).join("");
  oppnaModal(`<h2>${t("🧝 Nisseregistret", "🧝 Elf register")}</h2>
    <p class="liten">${unikaNissar()} ${t("av", "of")} ${NISSAR.length} ${t("nissar. Fler av samma nisse ger högre nivå och större bonus.", "elves. More of the same elf means a higher level and a bigger bonus.")}</p>
    ${S.post > 0 ? `<div class="knapprad"><button class="menyknapp" type="button" data-post>📬 ${t("Öppna nissepost", "Open elf mail")} (${S.post})</button></div>` : ""}
    <div class="register">${kort}</div>`, { bred: true });
}

function uppdateraPostKnapp() {
  $("postAntal").hidden = S.post <= 0;
  $("postAntal").textContent = S.post;
  $("nisseKnapp").classList.toggle("ny", S.post > 0);
}

$("nisseKnapp").addEventListener("click", () => {
  LJUD.papper();
  if (S.post > 0) visaPost();
  else visaRegister();
});

// ---------------------------------------------------------------------
//  Guldrenen
// ---------------------------------------------------------------------
const guldren = $("guldren");
let nastaGuldren = 0, guldrenFlyger = null;

guldren.innerHTML = `<svg viewBox="-80 -125 165 135">
  <g style="--renkropp:#ffd23f;--renmork:#e8961a;--horn:#fff3a8;--nos:#ff5a5a">
    <circle cx="0" cy="-50" r="70" fill="url(#g-guldsken)"/>
    <use href="#ren" x="-60" y="-110" width="130" height="112"/>
  </g>
  <g class="glitter" fill="#fff"><path d="M -60 -90 l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 l 10 -4 z"/><path d="M 70 -20 l 3 7 l 7 3 l -7 3 l -3 7 l -3 -7 l -7 -3 l 7 -3 z"/></g>
</svg>`;

function guldrenFaktor() {
  const boost = S.guldrenBoost && Date.now() < S.guldrenBoost.slut ? S.guldrenBoost.x : 1;
  return (1 + BONUS.guldren / 100) * boost;
}

function planeraGuldren() {
  const sek = PARAM.has("guldren") ? 10 : rand(INSTALLNINGAR.guldrenMin, INSTALLNINGAR.guldrenMax) / guldrenFaktor();
  nastaGuldren = performance.now() + sek * 1000;
}

function skickaGuldren() {
  if (guldrenFlyger) return;
  const fran = Math.random() < 0.5;
  guldrenFlyger = { start: performance.now(), fran, y: rand(0.25, 0.55) };
  // Flytta den till startplatsen innan den syns, annars blinkar den till där den förra försvann
  guldren.style.transform = `scaleX(${fran ? 1 : -1})`;
  flygGuldren(guldrenFlyger.start);
  guldren.hidden = false;
  LJUD.bjallror();
}

function flygGuldren(nu) {
  const g = guldrenFlyger;
  const p = (nu - g.start) / (INSTALLNINGAR.guldrenFlygtid * 1000);
  if (p >= 1) {
    guldren.hidden = true;
    guldrenFlyger = null;
    planeraGuldren();
    return;
  }
  const w = innerWidth + 300;
  const x = (g.fran ? p : 1 - p) * w - 150;
  const y = innerHeight * g.y + Math.sin(p * Math.PI * 4) * 40;
  guldren.style.left = x - 75 + "px";
  guldren.style.top = y - 65 + "px";
}

guldren.addEventListener("click", (e) => {
  if (!guldrenFlyger) return;
  guldren.hidden = true;
  guldrenFlyger = null;
  planeraGuldren();
  S.guldrenFangade++;
  LJUD.glitter();
  konfetti(e.clientX, e.clientY, 50);
  const r = Math.random();
  let text;
  if (r < 0.5) {
    S.guldrush = { x: INSTALLNINGAR.guldrush.x, slut: Date.now() + INSTALLNINGAR.guldrush.sek * 1000 };
    text = t(`✨ Guldrush! Allt går ${INSTALLNINGAR.guldrush.x} gånger fortare!`, `✨ Gold rush! Everything is ${INSTALLNINGAR.guldrush.x} times faster!`);
  } else if (r < 0.8) {
    // Räknat på takten man ser just nu (med jobb och andra boostar), så att det alltid märks
    const n = Math.max(minuterKlappar(INSTALLNINGAR.guldrenKlappar), perSekTotal() * 60 * INSTALLNINGAR.guldrenKlappar);
    geKlappar(n);
    plusText(e.clientX, e.clientY, "+" + fmt(n), true);
    text = t(`🎁 Guldrenen tappade ${fmt(n)} klappar!`, `🎁 The golden reindeer dropped ${fmt(n)} presents!`);
  } else {
    S.post++;
    text = t("📬 Guldrenen hade nissepost med sig!", "📬 The golden reindeer brought elf mail!");
  }
  toast(valj(REPLIKER.guldren) + " " + text);
  spara();
});

// ---------------------------------------------------------------------
//  Välkommen tillbaka
// ---------------------------------------------------------------------
let bortaKlappar = 0;

function komTillbaka(sek) {
  if (S.tutorial < TUTORIAL.length) return;
  const tak = (INSTALLNINGAR.bortaTimmar + BONUS.borta) * 3600;
  const tid = Math.min(sek, tak);
  const n = perSekTotal(false) * tid;
  if (sek < 60 || n < 1) { geKlappar(n, false); return; }
  bortaKlappar = n;
  const timme = new Date().getHours();
  const halsNr = timme < 10 ? 0 : 1 + randInt(REPLIKER.valkommen.length - 1);
  const halsning = REPLIKER.valkommen[halsNr];
  const nyheter = [...NYHETER].sort(() => Math.random() - 0.5).slice(0, 2);
  const h = Math.floor(tid / 3600), m = Math.floor((tid % 3600) / 60);
  const tidText_ = h ? t(`${h} h ${m} min`, `${h} h ${m} min`) : t(`${m} minuter`, `${m} minutes`);
  iKo(() => {
    oppnaModal(`<svg viewBox="-80 -125 160 130" style="width:150px;height:auto" aria-hidden="true">${GRAFIK.figur("gunnel")}</svg>
      <h2>${escape(halsning)}</h2>
      <p>${t(`Medan du var borta (${tidText_}) packade nissarna`, `While you were away (${tidText_}) the elves packed`)}</p>
      <div class="storsiffra">${fmt(n)} 🎁</div>
      ${sek > tak ? `<p class="liten">${t(`Nissarna orkar jobba ${tak / 3600} timmar utan chefen.`, `The elves can work ${tak / 3600} hours without the boss.`)}</p>` : ""}
      <h3>${t("Nytt i verkstaden", "News from the workshop")}</h3>
      ${nyheter.map((x) => `<p class="liten">${escape(x)}</p>`).join("")}
      <div class="knapprad"><button class="menyknapp" type="button" data-hamta>${t("Hämta klapparna", "Collect the presents")}</button></div>`, { stangbar: false });
    prata("gunnel", halsning, `valkommen-${halsNr + 1}`);
  });
}

function hamtaBorta() {
  const r = ruta.querySelector("[data-hamta]").getBoundingClientRect();
  geKlappar(bortaKlappar, false);
  for (let i = 0; i < 8; i++) setTimeout(() => flygKlapp(r.left + rand(0, r.width), r.top), i * 60);
  LJUD.kop();
  bortaKlappar = 0;
  stangModal();
  spara();
}

// ---------------------------------------------------------------------
//  Dagens leverans
// ---------------------------------------------------------------------
function slade(bredd) {
  return `<svg viewBox="-110 -115 300 125" style="width:${bredd}px;height:auto" aria-hidden="true"><g class="sladgung"><use href="#slade" x="-90" y="-80" width="180" height="84"/>${GRAFIK.klapp(-30, -50, 1.1, 0)}${GRAFIK.klapp(4, -52, 1, 2)}<g transform="translate(140 0) scale(.8)"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g></g></svg>`;
}

function imorgonText(iRutan) {
  const missade = iRutan ? 0 : missadeDagar().length;
  const igen = missade ? " " + t(`Du kan ta igen ${missade === 1 ? "en missad dag" : missade + " missade dagar"}: tryck på leveranskortet.`, `You can catch up on ${missade === 1 ? "a missed day" : missade + " missed days"}: tap the delivery card.`) : "";
  const idag_ = speldag();
  if (idag_ >= 24) return t("God jul! 🎄 Släden vilar nu, men nissarna jobbar vidare.", "Merry Christmas! 🎄 The sleigh rests now, but the elves keep working.") + igen;
  return t(`I morgon åker släden till ${LEVERANSER[idag_].ort}.`, `Tomorrow the sleigh goes to ${LEVERANSER[idag_].ort}.`) + igen;
}

// Knapparna för missade dagar och vad orderna ger (i rutan när dagens leverans är klar)
function extraHtml() {
  const missade = missadeDagar();
  const kvar = INSTALLNINGAR.orderStjarnorPerDag - orderStjarnorIdag();
  const order = `<p class="liten">${kvar > 0
    ? t(`⭐ Extrauppdrag: varje klar order ger en julstjärna. ${kvar} kvar i dag.`, `⭐ Extra missions: every finished order gives a Christmas star. ${kvar} left today.`)
    : t("⭐ Du har fått alla julstjärnor från orderna i dag. Nya i morgon!", "⭐ You've got all the stars from orders today. More tomorrow!")}</p>`;
  if (!missade.length) return order;
  return `<h3>${t("📅 Missade dagar", "📅 Missed days")}</h3>
    <p class="liten">${t("Välj en dag, så får du göra den leveransen också.", "Pick a day and you can do that delivery too.")}</p>
    <div class="missade">${missade.map((nr) => `<button class="missad" type="button" data-taigen="${nr}"><b>${nr}</b><span>${escape(LEVERANSER[nr - 1].ort)}</span></button>`).join("")}</div>${order}`;
}

// Rutan man får när man trycker på leveranskortet
function visaLeverans() {
  const L = dagensLeverans();
  const nr = S.dag.nr;
  if (S.dag.levererat) {
    oppnaModal(`${slade(220)}
      <h2>✔ ${t(`${dagEtikett(nr)}: levererat!`, `${dagEtikett(nr)}: delivered!`)}</h2>
      <p>${t(`Alla klappar har kommit fram till ${L.ort}.`, `All the presents reached ${L.ort}.`)}</p>
      <p class="repl">${escape(imorgonText(true))}</p>
      ${extraHtml()}
      <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("OK!", "OK!")}</button>
        <button class="menyknapp sekundar" type="button" data-ova>${t("🛷 Kör turen igen", "🛷 Fly it again")}</button></div>`);
    sagHogt("tomten", REPLIKER.leveransKlar, "leverans-klar");
    return;
  }
  if (!leveransRedo()) {
    const ja = Math.min(1, S.dag.gjort / S.dag.mal);
    oppnaModal(`${slade(220)}
      <h2>📅 ${dagEtikett(nr)}: ${escape(L.ort)}</h2>
      <p class="repl" id="levText"></p>
      <div class="storsiffra">${fmt(S.dag.gjort)} / ${fmt(S.dag.mal)} 🎁</div>
      <p class="liten">${t(`Nya klappar i dag: ${fmt(S.dag.gjort)}. Kvar: ${fmt(S.dag.mal - S.dag.gjort)}.`, `New presents today: ${fmt(S.dag.gjort)}. Left: ${fmt(S.dag.mal - S.dag.gjort)}.`)}</p>
      <div class="levstapel"><div style="width:${ja * 100}%"></div></div>
      <p class="liten">${escape(REPLIKER.leveransHjalp)}</p>
      <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("Då kör vi!", "Let's go!")}</button></div>`);
    saga($("levText"), "tomten", L.om, `leverans-${nr}`);
    return;
  }
  oppnaModal(`${slade(260)}
    <h2>${t("🛷 Släden är redo!", "🛷 The sleigh is ready!")}</h2>
    <p>${t(`Dagens klappar ska till <b>${escape(L.ort)}</b>. Du kör släden: släpp klapparna i skorstenarna!`, `Today's presents go to <b>${escape(L.ort)}</b>. You drive the sleigh: drop the presents down the chimneys!`)}</p>
    <div class="storsiffra">+${stjarnorIdag()} ⭐</div>
    <p class="liten">${t(`Varje julstjärna gör allt ${INSTALLNINGAR.stjarnBonus} % snabbare, för alltid. Varje klapp i en skorsten ger ännu fler.`, `Each Christmas star makes everything ${INSTALLNINGAR.stjarnBonus}% faster, forever. Every present down a chimney gives even more.`)}</p>
    <div class="knapprad"><button class="menyknapp" type="button" data-nyjul>${t(`🛷 Åk till ${escape(L.ort)}!`, `🛷 Fly to ${escape(L.ort)}!`)}</button>
      <button class="menyknapp sekundar" type="button" data-stang>${t("Vänta lite", "Wait a bit")}</button></div>`);
}

// En ny dag: Tomten berättar vilken dag det är och vart släden ska
function visaNyDag() {
  const L = dagensLeverans();
  iKo(() => {
    oppnaModal(`${slade(220)}
      <div class="dagstampel ny">📅 ${dagEtikett(S.dag.nr)}</div>
      <h2>${t(`I dag: ${escape(L.ort)}`, `Today: ${escape(L.ort)}`)}</h2>
      <p class="repl" id="levText"></p>
      <p class="liten">${t(`Gör ${fmt(S.dag.mal)} klappar i dag, så kan släden åka.`, `Make ${fmt(S.dag.mal)} presents today and the sleigh can go.`)}</p>
      <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("Då kör vi!", "Let's go!")}</button></div>`);
    saga($("levText"), "tomten", L.om, `leverans-${S.dag.nr}`);
  });
}

// Körs var 5:e sekund: byter dag vid midnatt och säger till när släden är redo
let saRedo = false;
function leveransTick() {
  if (kollaDag()) {
    saRedo = false;
    ritaByggnad();
    if (S.tutorial >= TUTORIAL.length) visaNyDag();
  }
  if (leveransRedo() && !saRedo) {
    if (S.tutorial >= TUTORIAL.length && modal.hidden && !sladenIgang && !Jobb.igang) {
      saRedo = true;
      LJUD.bjallror();
      toast("🛷 " + REPLIKER.leveransRedo);
      sagHogt("tomten", REPLIKER.leveransRedo, "leverans-redo");
    }
  }
}

// En tur bara på skoj (ger inga stjärnor): senaste turen igen, eller ?sladtur=stad
function ovningstur(tema, ort) {
  if (sladenIgang) return;
  sladenIgang = true;
  stangModal();
  Sladtur.starta({
    tema, ort, ova: true,
    ljud: { slapp: () => LJUD.papper(), traff: () => LJUD.pling(), stjarna: () => LJUD.glitter(), miss: () => LJUD.tryck() },
    klar: (r) => {
      sladenIgang = false;
      oppnaModal(`<h2>${t("🛷 Bra kört!", "🛷 Nice driving!")}</h2>
        <div class="storsiffra">🎁 ${r.traffar} · ✨ ${r.guldstjarnor}</div>
        <p class="liten">${t(`Bästa hittills: ${Math.max(S.basta || 0, r.traffar)} klappar i skorstenarna. Det här var en övningstur, så den ger inga stjärnor.`, `Best so far: ${Math.max(S.basta || 0, r.traffar)} presents down chimneys. This was a practice ride, so it gives no stars.`)}</p>
        <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("OK", "OK")}</button></div>`);
      S.basta = Math.max(S.basta || 0, r.traffar);
    },
  });
}

// Först får man köra släden själv över hustaken (sladtur.js). Varje träff ger extra stjärnor.
let sladenIgang = false;
function skickaSladen() {
  if (!leveransRedo() || sladenIgang) return;
  sladenIgang = true;
  stangModal();
  tystaRost();
  LJUD.bjallror();
  const L = dagensLeverans();
  Sladtur.starta({
    ort: L.ort,
    tema: L.tema,
    dag: S.dag.nr,
    ljud: {
      slapp: () => LJUD.papper(),
      traff: () => LJUD.pling(),
      stjarna: () => LJUD.glitter(),
      miss: () => LJUD.tryck(),
    },
    klar: sladenLandade,
  });
  prata("tomten", REPLIKER.sladtur, "sladtur-start");
}

// Spelarens julstjärnor till topplistan (en rad per spelare, som uppdateras)
function skickaTillTopplistan() {
  if (!window.Topplista || !aktivSpelare || !S.stjarnor) return;
  const plats = Topplista.nyttResultat("jul", S.stjarnor, { namn: `${aktivSpelare.ikon} ${aktivSpelare.namn}`, spelare: aktivSpelare.id });
  if (plats) toast(t(`🏆 ${aktivSpelare.namn} är på plats ${plats} på topplistan!`, `🏆 ${aktivSpelare.namn} is number ${plats} on the high scores!`));
}

function sladenLandade(r) {
  sladenIgang = false;
  const vanliga = stjarnorIdag();
  const forTraffar = Math.floor(r.traffar / INSTALLNINGAR.traffarPerStjarna);
  const nya = vanliga + forTraffar + r.guldstjarnor;
  const L = dagensLeverans();
  S.stjarnor += nya;
  S.dag.levererat = true;
  S.levererade[S.dag.nr] = true;
  S.leveranser = (S.leveranser || 0) + 1;
  S.basta = Math.max(S.basta || 0, r.traffar);
  S.senasteTur = { tema: L.tema, ort: L.ort, dag: S.dag.nr };
  spara();
  ritaTakskylt();
  varld.scrollTop = 0;
  // Släden flyger över verkstaden: dagen är klar
  visaAvslut(L, () => {
    LJUD.fanfar();
    oppnaModal(`${slade(260)}
      <h2>${t(`${dagEtikett(S.dag.nr)}: klart!`, `${dagEtikett(S.dag.nr)}: done!`)}</h2>
      <p class="repl" id="sladText"></p>
      <div class="sladresultat">
        <div><span>🛷 ${t(`Leverans till ${escape(L.ort)}`, `Delivery to ${escape(L.ort)}`)}</span><b>+${vanliga} ⭐</b></div>
        <div><span>🎁 ${t(`${r.traffar} klappar i skorstenen`, `${r.traffar} presents down chimneys`)}</span><b>+${forTraffar} ⭐</b></div>
        <div><span>✨ ${t("Guldstjärnor", "Gold stars")}</span><b>+${r.guldstjarnor} ⭐</b></div>
      </div>
      <div class="storsiffra">⭐ ${S.stjarnor}</div>
      <p class="liten">${t(`Allt går nu ${INSTALLNINGAR.stjarnBonus * S.stjarnor} % fortare.`, `Everything is now ${INSTALLNINGAR.stjarnBonus * S.stjarnor}% faster.`)} ${escape(imorgonText())}</p>
      <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("Toppen!", "Great!")}</button></div>`,
    { stangbar: false, vidStangning: () => skickaTillTopplistan() });
    saga($("sladText"), "tomten", REPLIKER.slade, "slade");
    konfetti(innerWidth / 2, innerHeight / 3, 120);
  });
}

// Slutet på dagen: släden flyger över skärmen, en stämpel säger att dagen är klar
// och man ser vart släden ska i morgon. Ett tryck hoppar fram.
function visaAvslut(L, sedan) {
  const el = document.createElement("div");
  el.id = "avslut";
  const imorgon = speldag() < 24 ? LEVERANSER[speldag()] : null;
  const missade = missadeDagar().length;
  const under = S.dag.igen
    ? (missade ? t(`📅 ${missade} missade ${missade === 1 ? "dag" : "dagar"} kvar`, `📅 ${missade} missed ${missade === 1 ? "day" : "days"} left`) : t("📅 Ikapp! 🎉", "📅 All caught up! 🎉"))
    : imorgon ? t(`I morgon: ${escape(imorgon.ort)} 🛷`, `Tomorrow: ${escape(imorgon.ort)} 🛷`) : t("God jul! 🎄", "Merry Christmas! 🎄");
  el.innerHTML = `<div class="avslut-flyg">${slade(Math.min(360, innerWidth * 0.6))}<div class="avslut-spar"></div></div>
    <div class="dagstampel">✔ ${dagEtikett(S.dag.nr)}<small>${escape(L.ort)}</small></div>
    <div class="avslut-imorgon">${under}</div>`;
  document.body.appendChild(el);
  LJUD.bjallror();
  setTimeout(() => LJUD.kop(), 1700);
  let klar = false;
  const sluta = () => {
    if (klar) return;
    klar = true;
    el.classList.add("borta");
    setTimeout(() => { el.remove(); sedan(); }, 350);
  };
  setTimeout(() => el.addEventListener("click", sluta), 600);
  setTimeout(sluta, 5200);
}

$("julmal").addEventListener("click", visaLeverans);

// ---------------------------------------------------------------------
//  Tomtens genomgång i början
// ---------------------------------------------------------------------
const panel = $("tomtepanel");
const spot = $("spot");
let tutTryckStart = 0;
panel.querySelector(".tomtebild").innerHTML = GRAFIK.tomten();

function tutorialMal(mal) {
  if (mal === "bank") return $("v0") && $("v0").querySelector(".maskin > g");
  if (mal === "uppgradera") return document.querySelector('[data-knapp="0"]');
  if (mal === "persek") return $("raknare");
  if (mal === "order") return $("order");
  if (mal === "lucka") return $("luckKnapp");
  return null;
}

function visaTutorial() {
  const steg = TUTORIAL[S.tutorial];
  if (!steg) { slutaTutorial(); return; }
  panel.hidden = false;
  panel.querySelector(".namn").textContent = FIGURER.tomten.namn;
  const knapp = panel.querySelector(".menyknapp");
  knapp.hidden = !steg.knapp;
  knapp.textContent = steg.knapp || "";
  if (steg.mal === "bank") tutTryckStart = S.tryck;
  if (steg.mal === "bank" || steg.mal === "uppgradera") varld.scrollTop = 0;
  saga(panel.querySelector(".repl"), "tomten", steg.text, steg.id);
  placeraSpot();
}

function placeraSpot() {
  const steg = TUTORIAL[S.tutorial];
  const el = steg && tutorialMal(steg.mal);
  if (!el || panel.hidden) { spot.hidden = true; return; }
  const r = el.getBoundingClientRect();
  const m = 8;
  spot.hidden = false;
  spot.style.left = r.left - m + "px";
  spot.style.top = r.top - m + "px";
  spot.style.width = r.width + m * 2 + "px";
  spot.style.height = r.height + m * 2 + "px";
  panel.classList.toggle("uppe", r.top > innerHeight * 0.5);
}

function nastaTutorial() {
  S.tutorial++;
  spara();
  LJUD.pling();
  visaTutorial();
}

function tutorialHande(vad, i) {
  const steg = TUTORIAL[S.tutorial];
  if (!steg || panel.hidden) return;
  if (steg.mal === "bank" && vad === "tryck" && S.tryck - tutTryckStart >= 5) nastaTutorial();
  if (steg.mal === "uppgradera" && vad === "uppgradera" && i === 0) nastaTutorial();
}

panel.querySelector(".menyknapp").addEventListener("click", () => {
  startaLjud();
  nastaTutorial();
});

function slutaTutorial() {
  panel.hidden = true;
  spot.hidden = true;
  tystaRost();
  if (S.tutorial === TUTORIAL.length) {
    S.tutorial++;
    S.post += 1;
    uppdateraPostKnapp();
    toast(t("📬 Tomten har skickat nissepost till dig! Tryck på 🧝.", "📬 Santa sent you elf mail! Tap 🧝."));
    planeraGuldren();
    planeraHandelse(true);
    spara();
  }
}

// ---------------------------------------------------------------------
//  HUD:en
// ---------------------------------------------------------------------
const el = {
  antal: $("antal"), persek: $("persek"), orderText: $("orderText"), orderProcent: $("orderProcent"), orderStapel: $("orderStapel"),
  order: $("order"), julmal: $("julmal"), julmalRubrik: $("julmalRubrik"), julmalText: $("julmalText"), julmalProcent: $("julmalProcent"),
  julmalStapel: $("julmalStapel"), boostrad: $("boostrad"),
};
const senast = {};
function satt(nyckel, element, text, html = false) {
  if (senast[nyckel] === text) return;
  senast[nyckel] = text;
  if (html) element.innerHTML = text;
  else element.textContent = text;
}

// Staplarna ändras bara när det syns (en tiondels procent), inte varje bildruta.
// De flyttas med transform (se jul.css), så att sidan inte behöver räknas om.
function sattBredd(nyckel, element, andel) {
  const flytt = `translateX(${(andel * 100 - 100).toFixed(1)}%)`;
  if (senast[nyckel] === flytt) return;
  senast[nyckel] = flytt;
  element.style.transform = flytt;
}

function uppdateraHud() {
  satt("antal", el.antal, fmt(Math.max(0, S.klappar - doldaKlappar), false, true));
  // Medan ett nytt kort visas står den gamla takten kvar (se frysTakt)
  const ps = perSekTotal() * (taktFore != null ? Math.min(1, taktFore / Math.max(1e-9, perSekTotal(false))) : 1);
  const boostad = perSekTotal() > perSekTotal(false) * 1.001;
  satt("persek", el.persek, t(`+${fmt(ps, true, true)} klappar i sekunden`, `+${fmt(ps, true, true)} presents per second`));
  el.persek.classList.toggle("boostad", boostad);

  const o = S.order;
  if (o) {
    const andel = Math.max(0, Math.min(1, orderAndel(o)));
    satt("orderText", el.orderText, andel >= 1 ? t(`Klar! Tryck här: ${beloningText(o.beloning)}`, `Done! Tap here: ${beloningText(o.beloning)}`) : orderText(o));
    satt("orderProcent", el.orderProcent, Math.floor(andel * 100) + " %");
    sattBredd("orderStapel", el.orderStapel, andel);
    el.order.classList.toggle("klar", andel >= 1);
  }

  // Dagens leverans
  if (S.dag) {
    const L = dagensLeverans();
    const redo = leveransRedo();
    const klar = S.dag.levererat;
    satt("julmalRubrik", el.julmalRubrik, klar ? t(`✔ ${dagEtikett(S.dag.nr)} KLAR`, `✔ ${dagEtikett(S.dag.nr)} DONE`)
      : redo ? t("🛷 SLÄDEN ÄR REDO", "🛷 THE SLEIGH IS READY")
        : `🛷 ${dagEtikett(S.dag.nr)}: ${L.ort.toUpperCase()}`);
    const missade = klar ? missadeDagar().length : 0;
    satt("julmalText", el.julmalText, klar
      ? (missade ? t(`📅 Ta igen ${missade} ${missade === 1 ? "missad dag" : "missade dagar"}`, `📅 Catch up ${missade} missed day${missade === 1 ? "" : "s"}`)
        : speldag() < 24 ? t(`I morgon: ${LEVERANSER[speldag()].ort}`, `Tomorrow: ${LEVERANSER[speldag()].ort}`) : t("God jul! 🎄", "Merry Christmas! 🎄"))
      : redo ? t(`Tryck och åk till ${L.ort}!`, `Tap and fly to ${L.ort}!`)
        : S.dag.gjort > 0
          ? t(`${fmt(S.dag.mal - S.dag.gjort)} nya 🎁 kvar att göra`, `${fmt(S.dag.mal - S.dag.gjort)} new 🎁 left to make`)
          : t(`Gör ${fmt(S.dag.mal)} nya 🎁 i dag`, `Make ${fmt(S.dag.mal)} new 🎁 today`));
    const ja = klar ? 1 : Math.min(1, S.dag.gjort / S.dag.mal);
    satt("julmalProcent", el.julmalProcent, klar ? "✔" : Math.floor(ja * 100) + " %");
    sattBredd("julmalStapel", el.julmalStapel, ja);
    el.julmal.classList.toggle("redo", redo);
    el.julmal.classList.toggle("levererat", klar);
    const nere = $("sladeNere");
    if (nere) nere.classList.toggle("sladredo", redo);
  }

  // Brickorna med det som går fortare (eller långsammare) just nu
  const nu = Date.now();
  let b = "";
  if (S.guldrush && nu < S.guldrush.slut) b += `<span class="boost guld">✨ ${t("Guldrush", "Gold rush")} ×${S.guldrush.x} · ${tidText(S.guldrush.slut - nu)}</span>`;
  if (S.guldrenBoost && nu < S.guldrenBoost.slut) b += `<span class="boost guld">🦌 ${t("Guldren", "Golden reindeer")} ×${S.guldrenBoost.x} · ${tidText(S.guldrenBoost.slut - nu)}</span>`;
  for (const x of S.boosts) {
    if (nu >= x.slut) continue;
    const snart = nu < x.start;
    const var_ = x.avd != null ? " " + VANINGAR_TEXT[x.avd].ikon : "";
    b += `<span class="boost${x.x < 1 ? " dalig" : ""}${snart ? " snart" : ""}">${escape(x.namn)}${var_} ×${String(x.x).replace(".", SV ? "," : ".")} · ${snart ? t("om ", "in ") + tidText(x.start - nu) : tidText(x.slut - nu)}</span>`;
  }
  satt("boost", el.boostrad, b, true);
}

// HUD:ens höjd styr var byggnaden börjar
const hud = $("hud");
function matHud() {
  document.documentElement.style.setProperty("--hud-hojd", hud.offsetHeight + "px");
}
if (window.ResizeObserver) new ResizeObserver(matHud).observe(hud);

// ---------------------------------------------------------------------
//  Snön
// ---------------------------------------------------------------------
const sno = $("sno");
const snoCtx = sno.getContext("2d");
let flingor = [];
// Snön ritas i vanlig upplösning (flingorna är ändå suddiga prickar) och
// bara när verkstaden rör sig (se BILDER_PER_SEK). Det sparar mycket ström.
function storlekSno() {
  sno.width = innerWidth;
  sno.height = innerHeight;
  const antal = Math.round(Math.min(110, innerWidth * innerHeight / 9000));
  flingor = Array.from({ length: antal }, () => ({ x: rand(0, innerWidth), y: rand(0, innerHeight), r: rand(1, 3.2), v: rand(18, 50), s: rand(0, 6) }));
}
function ritaSno(dt, tid) {
  snoCtx.clearRect(0, 0, innerWidth, innerHeight);
  snoCtx.fillStyle = "rgba(255,255,255,.85)";
  snoCtx.beginPath();
  for (const f of flingor) {
    f.y += f.v * dt;
    f.x += Math.sin(tid / 1000 + f.s) * 12 * dt;
    if (f.y > innerHeight + 5) { f.y = -5; f.x = rand(0, innerWidth); }
    snoCtx.moveTo(f.x + f.r, f.y);
    snoCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  }
  snoCtx.fill();
}

// ---------------------------------------------------------------------
//  Pausmenyn
// ---------------------------------------------------------------------
const pausmeny = $("pausmeny");
function visaPausKnappar() {
  $("musikKnapp").textContent = musikPa ? t("♪ Musik: på", "♪ Music: on") : t("♪ Musik: av", "♪ Music: off");
  $("rostKnapp").textContent = rosterPa ? t("🗣️ Röster: på", "🗣️ Voices: on") : t("🗣️ Röster: av", "🗣️ Voices: off");
  $("effektKnapp").textContent = effekterPa ? t("🔔 Effekter: på", "🔔 Effects: on") : t("🔔 Effekter: av", "🔔 Effects: off");
}
$("paus").addEventListener("click", () => {
  visaPausKnappar();
  pausmeny.querySelector(".pausruta").hidden = false;
  $("borjaOmFraga").hidden = true;
  pausmeny.hidden = false;
  $("fortsatt").focus();
});
$("fortsatt").addEventListener("click", () => { pausmeny.hidden = true; });
// Börja om: frågar först, raderar sedan det sparade spelet och laddar om sidan
const pausruta = pausmeny.querySelector(".pausruta");
$("bytSpelare").addEventListener("click", () => {
  spara();
  try { sessionStorage.setItem("jul-fraga", "1"); } catch (e) { /* då syns startskärmen bara om det finns flera spelare */ }
  location.reload();
});
$("borjaOm").addEventListener("click", () => {
  const namn = aktivSpelare ? aktivSpelare.namn : "";
  const ags = /[sxz]$/i.test(namn) ? namn : namn + "s";   // Andreas verkstad, Sagas verkstad
  $("borjaOmText").textContent = t(`${namn ? ags : "Hela"} verkstad försvinner: klappar, våningar, nissekort och stjärnor. ${namn || "Du"} börjar om från början. De andra spelarna påverkas inte.`,
    `${namn ? (/s$/i.test(namn) ? namn + "'" : namn + "'s") : "The whole"} workshop is wiped: presents, floors, elf cards and stars. ${namn || "You"} start${namn ? "s" : ""} again from the very beginning. The other players aren't affected.`);
  pausruta.hidden = true;
  $("borjaOmFraga").hidden = false;
  $("borjaOmNej").focus();
});
$("borjaOmNej").addEventListener("click", () => {
  $("borjaOmFraga").hidden = true;
  pausruta.hidden = false;
});
$("borjaOmJa").addEventListener("click", () => {
  borjarOm = true;
  try {
    if (laddadId) localStorage.removeItem("jul-spel-" + laddadId);
    sessionStorage.setItem("jul-fraga", "1");
  } catch (e) { /* inget att ta bort */ }
  location.replace(location.pathname);
});
$("musikKnapp").addEventListener("click", () => {
  musikPa = !musikPa;
  try { localStorage.setItem("musik", musikPa ? "pa" : "av"); } catch (e) { /* gäller tills sidan laddas om */ }
  if (musikUt) musikUt.gain.setTargetAtTime(musikPa ? INSTALLNINGAR.musikVolym : 0, ctx.currentTime, 0.1);
  visaPausKnappar();
});
$("rostKnapp").addEventListener("click", () => {
  rosterPa = !rosterPa;
  try { localStorage.setItem("jul-roster", rosterPa ? "pa" : "av"); } catch (e) { /* gäller tills sidan laddas om */ }
  if (!rosterPa) tystaRost();
  visaPausKnappar();
});
// Ljudeffekterna (tryck, pling, fanfarer, minispelen och slädturen) går alla genom effektUt
$("effektKnapp").addEventListener("click", () => {
  effekterPa = !effekterPa;
  try { localStorage.setItem("jul-effekter", effekterPa ? "pa" : "av"); } catch (e) { /* gäller tills sidan laddas om */ }
  if (effektUt) {
    effektUt.gain.cancelScheduledValues(0);
    effektUt.gain.value = effekterPa ? INSTALLNINGAR.ljudVolym : 0;
  }
  visaPausKnappar();
});

// ---------------------------------------------------------------------
//  Den levande verkstaden: saker händer på våningarna
//
//  En nisse somnar, det börjar brinna, en maskin går sönder, Kenneth
//  smyger iväg med en säck klappar eller en ren rymmer. Våningen gör
//  hälften så många klappar tills man har fixat det. Den som fixar får
//  en belöning och en rolig replik. Händelserna sparas inte.
// ---------------------------------------------------------------------
const HANDELSE_TYPER = {
  sova: { vikt: 3, tryck: 3, ...HANDELSER.sova },
  brand: { vikt: 2, tryck: 6, ...HANDELSER.brand },
  trasig: { vikt: 2, tryck: 5, ...HANDELSER.trasig },
  tjuv: { vikt: 1.5, tryck: 1, rorlig: true, sek: 9, ...HANDELSER.tjuv },
  ren: { vikt: 1.5, tryck: 1, rorlig: true, sek: 8, ...HANDELSER.ren },
};


function planeraHandelse(forsta = false) {
  const min = forsta ? INSTALLNINGAR.forstaHandelse : INSTALLNINGAR.handelseMin;
  nastaHandelse = performance.now() + (min + Math.random() * (forsta ? 5 : INSTALLNINGAR.handelseMax - INSTALLNINGAR.handelseMin)) * 1000;
}

function vaningSyns(i) {
  const g = $("v" + i);
  if (!g) return false;
  const r = g.getBoundingClientRect();
  return r.bottom > 140 && r.top < innerHeight - 60;
}

function startaHandelse() {
  const fria = [];
  for (let i = 0; i < antalOppna(); i++) if (!handelser[i]) fria.push(i);
  if (!fria.length) return;
  const synliga = fria.filter(vaningSyns);
  const i = synliga.length && Math.random() < 0.8 ? valj(synliga) : valj(fria);
  // Den allra första gången somnar bara en nisse (lättast)
  let typ = "sova";
  if (S.fixade > 0) {
    const typer = Object.keys(HANDELSE_TYPER);
    let summa = 0;
    for (const k of typer) summa += HANDELSE_TYPER[k].vikt;
    let r = Math.random() * summa;
    typ = typer.find((k) => (r -= HANDELSE_TYPER[k].vikt) < 0) || "sova";
  }
  const def = HANDELSE_TYPER[typ];
  const h = { typ, kvar: def.tryck, tryck: def.tryck, start: performance.now() };
  if (def.rorlig) {
    h.fran = Math.random() < 0.5 ? -60 : 806;
    h.till = h.fran < 0 ? 806 : -60;
    h.x = h.fran;
  } else {
    h.x = 320 + Math.random() * 150;
  }
  handelser[i] = h;
  ritaHandelse(i);
  LJUD.nej();
  if (!S.settHandelser[typ]) {
    S.settHandelser[typ] = 1;
    toast(def.forsta);
    sagHogt("tomten", def.forsta, `handelse-${typ}`);
  }
}

// Bilden av en händelse (i våningens koordinater, golvet är y = 160)
function handelseBild(h) {
  const andel = h.kvar / h.tryck;
  switch (h.typ) {
    case "sova":
      return `<g transform="translate(0 154) rotate(-84) scale(1.25)">${GRAFIK.nisse({ rock: "#5d7a9e" })}</g>
        <g font-size="30" font-weight="900" fill="#fff" stroke="#2b1d0e" stroke-width="1.5"><text class="zzz" x="40" y="96">z</text><text class="zzz" x="58" y="72" style="animation-delay:.6s">Z</text><text class="zzz" x="80" y="46" style="animation-delay:1.2s">Z</text></g>`;
    case "brand": {
      const s = 0.45 + 0.55 * andel;
      return `<g class="h-rok" fill="#555" opacity=".5"><circle class="rok" cx="0" cy="60" r="16"/><circle class="rok" cx="10" cy="60" r="14" style="animation-delay:1s"/></g>
        <rect x="-46" y="122" width="92" height="38" rx="6" fill="#7a4a2a"/><rect x="-46" y="122" width="92" height="8" fill="#5a3a1a"/>
        <g transform="translate(0 128) scale(${s.toFixed(2)})"><g class="flamma">
          <path d="M -44 0 C -50 -40 -20 -50 -24 -90 C 0 -60 6 -70 4 -110 C 30 -70 50 -60 44 0 Z" fill="#ff6a1a"/>
          <path d="M -26 0 C -30 -30 -8 -36 -10 -64 C 6 -44 12 -50 12 -76 C 26 -46 34 -36 28 0 Z" fill="#ffc02a"/>
          <path d="M -12 0 C -14 -16 -2 -20 -2 -34 C 8 -22 12 -20 12 0 Z" fill="#fff3a8"/></g></g>`;
    }
    case "trasig":
      return `<g class="h-skaka"><rect x="-50" y="70" width="100" height="90" rx="10" fill="#8a9aa8" stroke="#4a5560" stroke-width="4"/>
        <circle cx="-18" cy="108" r="16" fill="#5a6570"/><g transform="translate(-18 108)"><g class="snurra" style="animation-duration:.4s"><path d="M -12 0 H 12 M 0 -12 V 12" stroke="#cfd8e0" stroke-width="5"/></g></g>
        <rect x="8" y="88" width="30" height="18" rx="3" fill="#2b2b33"/><text x="23" y="102" text-anchor="middle" font-size="13" font-weight="900" fill="#ff4040" class="blink">ERR</text>
        <rect x="14" y="120" width="20" height="26" rx="3" fill="#4a5560"/></g>
        <g class="gnistor" fill="#ffe680"><circle cx="-56" cy="80" r="4"/><circle cx="58" cy="72" r="3"/><circle cx="-40" cy="64" r="3"/><path d="M 40 60 l 8 -14 l -2 12 l 8 -2 l -10 14 l 2 -10 z"/></g>
        <g fill="#444" opacity=".55"><circle class="rok" cx="-30" cy="64" r="12"/><circle class="rok" cx="-24" cy="64" r="10" style="animation-delay:.9s"/></g>
        <g transform="translate(0 60)"><rect x="-40" y="-6" width="80" height="10" rx="5" fill="#000" opacity=".4"/><rect x="-40" y="-6" width="${(80 * (1 - andel)).toFixed(1)}" height="10" rx="5" fill="#7ed36a"/></g>`;
    case "tjuv": {
      const vand = h.till < h.fran ? -1 : 1;
      return `<g transform="scale(${vand} 1)"><g class="n-gung" style="animation-duration:.22s"><g transform="translate(0 160) scale(1.2)">${GRAFIK.figur("kenneth")}</g>
        <g transform="translate(-40 110)"><path d="M -24 0 Q -30 40 0 44 Q 30 40 24 0 Q 12 -8 0 -6 Q -12 -8 -24 0 Z" fill="#a8763e" stroke="#6b4428" stroke-width="3"/>${GRAFIK.klapp(-6, -10, 0.6, 1)}${GRAFIK.klapp(10, -6, 0.5, 3)}</g></g></g>`;
    }
    case "ren": {
      const vand = h.till < h.fran ? -1 : 1;
      return `<g transform="scale(${vand} 1)"><g class="h-studs"><g transform="translate(0 158)"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g></g></g>`;
    }
  }
  return "";
}

function ritaHandelse(i) {
  const g = $("v" + i) && $("v" + i).querySelector(".handelse");
  if (!g) return;
  const h = handelser[i];
  if (!h) { g.innerHTML = ""; return; }
  const def = HANDELSE_TYPER[h.typ];
  const rakna = h.tryck > 1 ? ` ${h.kvar}` : "";
  const s = Math.min(uiSkala, 1.3);
  g.innerHTML = `<g class="h-flytt" transform="translate(${h.x.toFixed(1)} 0)" data-handelse="${i}">
      <rect x="-80" y="30" width="160" height="130" fill="#fff" opacity="0"/>
      ${handelseBild(h)}
      <g transform="translate(0 30) scale(${s})"><g class="h-bubbla"><rect x="-62" y="-22" width="124" height="34" rx="17" fill="#ff4a3a" stroke="#fff" stroke-width="3"/>
        <text x="0" y="2" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${def.hjalp}${rakna}</text></g></g>
    </g>`;
}

function ritaAllaHandelser() {
  for (const i in handelser) ritaHandelse(Number(i));
}

function tryckPaHandelse(i, e) {
  const h = handelser[i];
  if (!h) return;
  h.kvar--;
  S.tryck++;
  tutorialHande("tryck");
  if (h.kvar > 0) {
    LJUD.tryck();
    plusText(e.clientX, e.clientY - 10, h.typ === "brand" ? "💦" : h.typ === "trasig" ? "🔧" : "❗");
    ritaHandelse(i);
    return;
  }
  // Fixat!
  const def = HANDELSE_TYPER[h.typ];
  delete handelser[i];
  ritaHandelse(i);
  const belopp = minuterKlappar(def.rorlig ? 2 : 1);
  geKlappar(belopp);
  S.fixade = (S.fixade || 0) + 1;
  LJUD.pling();
  LJUD.glitter();
  plusText(e.clientX, e.clientY - 10, "+" + fmt(belopp), true);
  konfetti(e.clientX, e.clientY, 24);
  const nr = Math.floor(Math.random() * def.klar.length);
  toast(`${VANINGAR_TEXT[i].ikon} „${def.klar[nr]}”`);
  sagHogt(def.vem, def.klar[nr], `handelse-${h.typ}-klar-${nr + 1}`);
  spara();
}

// Det som rorlig sig (Kenneth och renen) flyttas varje bildruta
function uppdateraHandelser(nu) {
  for (const k in handelser) {
    const i = Number(k), h = handelser[i];
    const def = HANDELSE_TYPER[h.typ];
    const tid = (nu - h.start) / 1000;
    if (def.rorlig) {
      const p = tid / def.sek;
      if (p >= 1) {
        delete handelser[i];
        ritaHandelse(i);
        if (vaningSyns(i)) {
          toast(def.borta);
          sagHogt("tomten", def.borta, `handelse-${h.typ}-borta`);
        }
        continue;
      }
      h.x = h.fran + (h.till - h.fran) * p;
      const g = $("v" + i) && $("v" + i).querySelector(".h-flytt");
      if (g) g.setAttribute("transform", `translate(${h.x.toFixed(1)} 0)`);
    } else if (tid > INSTALLNINGAR.handelseSjalv) {
      // Ingen hann: nissarna fixar det själva till slut (men utan belöning)
      delete handelser[i];
      ritaHandelse(i);
    }
  }
  visaProblemKnapp();
}

// En knapp längst ner som visar var det händer något när man inte ser det
const problemKnapp = $("problemKnapp");
let problemVaning = -1;
function visaProblemKnapp() {
  let i = -1;
  for (const k in handelser) {
    if (!vaningSyns(Number(k)) && !HANDELSE_TYPER[handelser[k].typ].rorlig) { i = Number(k); break; }
  }
  // (sätts bara när det ändras: varje ändring får webbläsaren att räkna om sidan)
  if (i < 0) { if (!problemKnapp.hidden) problemKnapp.hidden = true; problemVaning = -1; return; }
  if (i === problemVaning && !problemKnapp.hidden) return;
  problemVaning = i;
  const g = $("v" + i);
  const upp = g.getBoundingClientRect().top < 140;
  problemKnapp.textContent = `${upp ? "⬆" : "⬇"} ${HANDELSE_TYPER[handelser[i].typ].hjalp.replace("👆 ", "")} ${VANINGAR_TEXT[i].ikon} ${VANINGAR_TEXT[i].namn}`;
  problemKnapp.hidden = false;
}
problemKnapp.addEventListener("click", () => {
  const g = problemVaning >= 0 && $("v" + problemVaning);
  if (!g) return;
  const r = g.getBoundingClientRect();
  varld.scrollBy({ top: r.top + r.height / 2 - innerHeight / 2, behavior: "smooth" });
});

function handelseTick(nu, dt) {
  if (!nastaHandelse) return;
  if (!modal.hidden || !pausmeny.hidden || sladenIgang || Jobb.igang) {
    // Spelet står still: ingenting springer iväg under tiden
    for (const k in handelser) handelser[k].start += dt * 1000;
    nastaHandelse += dt * 1000;
    return;
  }
  uppdateraHandelser(nu);
  if (nu < nastaHandelse) return;
  const kan = S.tutorial > TUTORIAL.length && modal.hidden && pausmeny.hidden && !sladenIgang && panel.hidden;
  if (kan && Object.keys(handelser).length < INSTALLNINGAR.handelseMaxSamtidigt) startaHandelse();
  planeraHandelse();
}

// ---------------------------------------------------------------------
//  Besökare: riskkapitalisten Viktor och säljaren Sixten
// ---------------------------------------------------------------------
//  Ibland står någon i receptionen. Man trycker på knappen och får välja.
//  Köper man något av Sixten räknar revisorn Rut ut den riktiga avkastningen
//  (ROI) efteråt och jämför med vad han lovade.
const besokKnapp = $("besokKnapp");
let nastaBesok = 0, besokNu = null, besokSlut = 0;
const besokTest = PARAM.has("besok");

function planeraBesok(forsta = false) {
  const min = besokTest ? 20 / 60 : forsta ? INSTALLNINGAR.besokForsta : INSTALLNINGAR.besokMin + Math.random() * (INSTALLNINGAR.besokMax - INSTALLNINGAR.besokMin);
  nastaBesok = performance.now() + min * 60000;
}

function valjBesokare() {
  const vald = besokTest && BESOK.find((b) => b.id === PARAM.get("besok"));
  return vald || BESOK[nastaRad("besok", BESOK.length)];
}

function kommerBesok() {
  besokNu = valjBesokare();
  besokSlut = performance.now() + INSTALLNINGAR.besokVantar * 1000;
  const fig = FIGURER[besokNu.vem];
  besokKnapp.innerHTML = `<svg viewBox="-34 -96 68 100" aria-hidden="true">${GRAFIK.figur(besokNu.vem)}</svg>
    <span><b>${t("🔔 Besök!", "🔔 Visitor!")}</b>${escape(fig.namn.split(",")[0])}</span>`;
  besokKnapp.hidden = false;
  LJUD.pling();
  if (!S.besok) {
    toast(REPLIKER.besokForsta);
    sagHogt("gunnel", REPLIKER.besokForsta, "besok-forsta");
  }
}

function besokTick(nu) {
  if (besokNu) {
    if (nu > besokSlut && modal.hidden) {
      const text = REPLIKER.besokGick[besokNu.vem];
      toast(text);
      sagHogt("gunnel", text, `besok-gick-${besokNu.vem}`);
      besokNu = null;
      besokKnapp.hidden = true;
      planeraBesok();
    }
    return;
  }
  if (!nastaBesok) {
    if (S.tutorial > TUTORIAL.length) planeraBesok(true);
    return;
  }
  if (nu > nastaBesok) {
    if (S.tutorial > TUTORIAL.length && modal.hidden && pausmeny.hidden && !sladenIgang && !Jobb.igang) kommerBesok();
    else nastaBesok = nu + 5000;
  }
}

// Bilden i rutan: receptionen, besökaren och något att visa upp
function besokBild(b) {
  const vagg = `<rect width="660" height="230" fill="#e9dfcf"/><rect y="170" width="660" height="60" fill="#b98a5a"/>
    <rect x="30" y="40" width="150" height="26" rx="6" fill="#33415c"/><text x="105" y="59" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${t("RECEPTION", "RECEPTION")}</text>
    <g transform="translate(70 170)"><rect x="-16" y="-26" width="32" height="26" rx="4" fill="#a14a3a"/><path d="M 0 -26 q -26 -30 -6 -60 q 10 20 6 60 q 14 -36 28 -40 q -6 26 -28 40" fill="#3f8f4e"/></g>`;
  let rekvisita;
  if (b.vem === "viktor") {
    // Ett blädderblock med en hockeyklubba-kurva
    rekvisita = `<g transform="translate(470 30)"><rect x="0" y="0" width="150" height="120" rx="6" fill="#fff" stroke="#999" stroke-width="3"/>
      <path d="M 70 120 l -20 60 M 80 120 l 20 60" stroke="#666" stroke-width="5"/>
      <path d="M 18 96 H 130 M 18 96 V 14" stroke="#33415c" stroke-width="3"/>
      <path d="M 22 90 L 60 88 L 90 84 Q 110 80 122 20" fill="none" stroke="#2f8f4e" stroke-width="6" stroke-linecap="round"/>
      <path d="M 112 26 L 123 16 L 128 32" fill="none" stroke="#2f8f4e" stroke-width="5" stroke-linecap="round"/>
      <text x="75" y="114" text-anchor="middle" font-size="12" font-weight="900" fill="#33415c">${t("TILLVÄXT!!!", "GROWTH!!!")}</text></g>`;
  } else {
    // En stjärna med det säljaren lovar
    const lovar = b.utlovad ? `+${b.utlovad} %` : "!!!";
    rekvisita = `<g transform="translate(545 95)"><path d="${[...Array(24)].map((_, i) => { const r = i % 2 ? 58 : 80, v = i * Math.PI / 12; return `${i ? "L" : "M"} ${(Math.cos(v) * r).toFixed(1)} ${(Math.sin(v) * r).toFixed(1)}`; }).join(" ")} Z" fill="#ffd23f" stroke="#e0a010" stroke-width="4"/>
      <text y="-8" text-anchor="middle" font-size="22" font-weight="900" fill="#a1301a">ROI</text>
      <text y="22" text-anchor="middle" font-size="${lovar.length > 6 ? 24 : 28}" font-weight="900" fill="#a1301a">${lovar}</text></g>`;
  }
  return `<svg class="bild" viewBox="0 0 660 230" aria-hidden="true">${vagg}${rekvisita}<g transform="translate(300 214) scale(1.7)">${GRAFIK.figur(b.vem)}</g></svg>`;
}

function visaBesok() {
  const b = besokNu;
  if (!b) return;
  besokKnapp.hidden = true;
  S.besok++;
  const fig = FIGURER[b.vem];
  const lovar = b.utlovad ? `<div><span class="chip">${t(`📈 Utlovad avkastning: +${b.utlovad} %`, `📈 Promised return: +${b.utlovad}%`)}</span></div>` : "";
  const valHtml = b.val.map((v, i) => {
    const effekt = v.slump ? t("🎲 Upp eller ner?", "🎲 Up or down?") : effektRader(v.effekt).map((r) => r.text).join(" · ") || t("Inget händer", "Nothing happens");
    return `<button class="val${i ? " andra" : ""}" type="button" data-besokval="${i}">${escape(v.text)}<span class="effekt">${escape(effekt)}</span></button>`;
  }).join("");
  oppnaModal(`${besokBild(b)}
    <div class="vem">${escape(fig.namn)}</div>
    <h2>${escape(b.rubrik)}</h2>
    <p class="repl" id="besokText"></p>${lovar}
    <div id="besokVal"><div class="knapprad">${valHtml}</div></div>`, { stangbar: false });
  saga($("besokText"), b.vem, b.text, `besok-${b.id}`);
}

function valjBesok(i) {
  const b = besokNu;
  if (!b) return;
  besokNu = null;
  const v = b.val[i];
  let effekt = v.effekt, svar = v.svar, id = `besok-${b.id}-${i + 1}`;
  if (v.slump) {
    const k = Math.floor(Math.random() * v.slump.length);
    ({ effekt, svar } = v.slump[k]);
    id += `-${k + 1}`;
  }
  // Rut räknar på köp av Sixten (det som kostar något)
  if (b.utlovad && effekt.kostar) {
    const kostnad = minuterKostnad(effekt.kostar);
    if (kostnad > 0) {
      const bas = perSekTotal(false);
      let vinst = effekt.klappar ? minuterKlappar(effekt.klappar) : 0, slut = Date.now() + INSTALLNINGAR.roiSek * 1000;
      for (const x of [].concat(effekt.boost || [])) {
        const per = x.avd != null ? perSek(x.avd, false) : bas;
        vinst += per * (x.x - 1) * x.min * 60;
        slut = Math.max(slut, Date.now() + ((x.efter || 0) + x.min) * 60000);
      }
      const perm = effekt.perm && effekt.perm.alla ? Math.ceil(kostnad / (bas * effekt.perm.alla / 100 * 60)) : 0;
      S.roi.push({ namn: b.rubrik, utlovad: b.utlovad, kostnad, vinst, perm, nar: perm ? Date.now() + INSTALLNINGAR.roiSek * 1000 : slut });
    }
  }
  const rader = effektRader(effekt);
  tillampaEffekt(effekt);
  LJUD.pling();
  $("besokText").textContent = b.text;
  $("besokVal").innerHTML = `<p class="liten">${t("Du valde:", "You chose:")} <b>${escape(v.text)}</b></p>
    <p class="repl" id="besokSvar"></p><div>${chips(rader)}</div>
    <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("Okej!", "Okay!")}</button></div>`;
  saga($("besokSvar"), b.vem, svar, id);
  planeraBesok();
  spara();
}

// Rut berättar hur det gick med köpen
function roiTick() {
  if (!S.roi.length || !modal.hidden || sladenIgang || Jobb.igang) return;
  const nu = Date.now();
  const r = S.roi.find((x) => x.nar <= nu);
  if (!r) return;
  S.roi = S.roi.filter((x) => x !== r);
  let text;
  if (r.perm) {
    text = t(`📊 Rut räknade på ”${r.namn}”: den betalar sig på ${minuterText(r.perm)}. Sedan är det ren vinst för alltid! (Sixten lovade +${r.utlovad} %.)`,
      `📊 Ruth did the maths on “${r.namn}”: it pays for itself in ${minuterText(r.perm)}. After that it's pure profit forever! (Sid promised +${r.utlovad}%.)`);
  } else {
    const roi = Math.round((r.vinst - r.kostnad) / r.kostnad * 100);
    const tecken = roi > 0 ? "+" : roi < 0 ? "−" : "";
    const omdome = roi >= r.utlovad ? t("Sixten hade rätt!", "Sid was right!") : roi > 0 ? t("Bra, men inte som utlovat.", "Good, but not as promised.") : t("Aj.", "Ouch.");
    text = t(`📊 Rut räknade på ”${r.namn}”: ${tecken}${Math.abs(roi)} % avkastning. Sixten lovade +${r.utlovad} %. ${omdome}`,
      `📊 Ruth did the maths on “${r.namn}”: ${tecken}${Math.abs(roi)}% return. Sid promised +${r.utlovad}%. ${omdome}`);
  }
  toast(text);
  const k = Math.floor(Math.random() * REPLIKER.roi.length);
  sagHogt("rut", REPLIKER.roi[k], `roi-${k + 1}`);
}

besokKnapp.addEventListener("click", () => { LJUD.papper(); visaBesok(); });

// ---------------------------------------------------------------------
//  Huvudloopen
// ---------------------------------------------------------------------
let forraTid = performance.now(), sparTimer = 0, uiTimer = 0, rensTimer = 0;

// Hur många gånger i sekunden spelet (nissarna, snön och siffrorna) rör sig.
// Skärmen uppdateras 60–120 gånger i sekunden, men varje gång bilden ändras
// får webbläsaren räkna om och rita om hela verkstaden. 20 räcker för ögat
// och gör att datorn inte blir varm (30 ser lite mjukare ut men drar mer).
// Guldrenen, minispelen och slädturen rör sig ändå i full fart.
const BILDER_PER_SEK = 20;

// Vila: står spelet öppet utan att någon rör musen, trycker eller skriver på
// VILA_EFTER sekunder (eller ligger fönstret bakom ett annat), står nissarna
// och snön still och siffrorna räknas upp två gånger i sekunden. Allt vaknar
// vid nästa rörelse. Annars drar en flik som bara står öppen lika mycket
// ström som när någon spelar.
const VILA_EFTER = 60;
let senastAktiv = performance.now();
for (const typ of ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"]) {
  addEventListener(typ, () => { senastAktiv = performance.now(); }, { capture: true, passive: true });
}
addEventListener("focus", () => { senastAktiv = performance.now(); });
function vilar(nu) {
  return nu - senastAktiv > VILA_EFTER * 1000 || !document.hasFocus();
}

function loop(nu) {
  let dt = (nu - forraTid) / 1000;
  forraTid = nu;
  if (dt > 2) {
    // Fliken har varit gömd: räkna det som att man var borta
    komTillbaka(dt);
    dt = 0;
  }
  dt = Math.max(0, Math.min(dt, 1));
  geKlappar(perSekTotal() * dt);

  uppdateraHud();
  if (!panel.hidden) placeraSpot();
  // Under slädturen, jobbspelen och pausmenyn står verkstaden och snön still,
  // och när ingen har rört spelet på en stund (se VILA_EFTER)
  const sover = vilar(nu);
  if (!sover && pausmeny.hidden && !sladenIgang && !Jobb.igang) {
    flyttaAnimationer(nu);
    ritaSno(Math.min(dt, 0.1), nu);
  }
  uiTimer += dt;
  if (uiTimer > 0.25) {
    uiTimer = 0;
    uppdateraVaningar();
  }
  rensTimer += dt;
  if (rensTimer > 5) {
    rensTimer = 0;
    const tid = Date.now();
    S.boosts = S.boosts.filter((b) => b.slut > tid);
    if (S.guldrush && S.guldrush.slut < tid) S.guldrush = null;
    if (S.guldrenBoost && S.guldrenBoost.slut < tid) S.guldrenBoost = null;
    uppdateraLuckKnapp();
    brevTick();
    leveransTick();
    roiTick();
  }
  sparTimer += dt;
  if (sparTimer > 5) {
    sparTimer = 0;
    spara();
  }

  // Guldrenen kommer inte under genomgången eller när en ruta är uppe
  if (guldrenFlyger) flygGuldren(nu);
  else if (nastaGuldren && nu > nastaGuldren) {
    if (S.tutorial > TUTORIAL.length && modal.hidden && pausmeny.hidden && !sladenIgang && !Jobb.igang) skickaGuldren();
    else nastaGuldren = nu + 5000;
  }

  handelseTick(nu, dt);
  besokTick(nu);
  // Nästa varv om ungefär 1/BILDER_PER_SEK sekund, vid nästa bildruta.
  // (requestAnimationFrame gör att loopen står still när fliken är gömd.)
  if (guldrenFlyger) requestAnimationFrame(loop);
  else setTimeout(() => requestAnimationFrame(loop), sover ? 500 : 1000 / BILDER_PER_SEK - 6);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    spara();
    if (ctx) ctx.suspend();
  } else if (ctx) {
    ctx.resume();
  }
});
addEventListener("pagehide", spara);
// iPad räknar inte alltid "pointerdown" som ett tryck som får starta ljud, så vi provar vid alla
for (const typ of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(typ, startaLjud, { capture: true });
addEventListener("resize", () => {
  const var_ = staende;
  storlekSno();
  if ((innerWidth < innerHeight) !== var_) ritaByggnad();
  else { beraknaUiSkala(); uppdateraVaningar(true); ritaMaskiner(); }
  matHud();
});

// ---------------------------------------------------------------------
//  Start
// ---------------------------------------------------------------------
$("defs").querySelector("defs").innerHTML = GRAFIK.DEFS;
let nyDag = false, bortaSek = 0;

// Läser in spelarens sparade spel och ritar verkstaden (görs igen om man väljer en annan spelare)
function forbered() {
  ladda();
  raknaBonus();
  nyDag = kollaDag();
  // En gammal order om att uppgradera en liten våning (eller för dyrt) byts mot en ny
  if (!S.order || orderOrimlig(S.order)) nyOrder();
  visaKopLage();
  ritaByggnad();
  storlekSno();
  matHud();
  uppdateraHud();
  uppdateraLuckKnapp();
  uppdateraPostKnapp();
  bortaSek = (Date.now() - S.senast) / 1000;
}
lasSpelare();
forbered();

function komIgang() {
  if (S.tutorial < TUTORIAL.length) {
    setTimeout(visaTutorial, 600);
  } else {
    if (S.tutorial === TUTORIAL.length) slutaTutorial();
    komTillbaka(bortaSek);
    if (nyDag) visaNyDag();
    planeraGuldren();
    planeraHandelse(true);
  }
  // ?sladtur: prova slädturen direkt (det sparade spelet ändras inte), ?sladtur=rymd för en annan bana
  if (PARAM.has("sladtur")) ovningstur(PARAM.get("sladtur") || dagensLeverans().tema, dagensLeverans().ort);
}

// ---------------------------------------------------------------------
//  Startskärmen: vem spelar?
// ---------------------------------------------------------------------
//  Den syns när det finns fler än en spelare (eller ingen), när man har valt
//  "Byt spelare", och när webbläsaren inte får spela ljud än (trycket på en
//  spelare slår på ljudet). Finns det bara en spelare och ljudet får starta
//  direkt börjar spelet med en gång.
const startskarm = $("startskarm");
const spelarval = $("spelarval");
let igang = false, spelarLage = "val";

function borjaSpela() {
  if (igang) return;
  igang = true;
  startskarm.hidden = true;
  spara();
  forraTid = performance.now();
  requestAnimationFrame(loop);
  komIgang();
}

function valjSpelare(sp) {
  if (igang) return;
  aktivSpelare = sp;
  sparaSpelare();
  if (laddadId !== sp.id) forbered();
  LJUD.kop();
  borjaSpela();
}

function namnFel(namn, utom) {
  if (!namn) return t("Skriv ditt namn först.", "Type your name first.");
  const finns = SPELARE.find((x) => x !== utom && x.namn.toLocaleLowerCase() === namn.toLocaleLowerCase());
  if (finns) {
    const forslag = `${finns.namn} ${finns.namn.toUpperCase().startsWith("A") ? "B" : "A"}`;
    return t(`Det finns redan en ${finns.namn} här. Lägg till en bokstav, till exempel ${forslag}.`, `There's already a ${finns.namn} here. Add a letter, for example ${forslag}.`);
  }
  return "";
}

function ritaSpelarval() {
  if (!SPELARE.length) spelarLage = "ny";
  if (spelarLage === "ny") {
    spelarval.innerHTML = `<h2>${t("Vad heter du?", "What's your name?")}</h2>
      <form class="nyspelare">
        <input id="spelarNamn" class="spelarnamn" type="text" maxlength="${LANGSTA_SPELARNAMN}" autocomplete="nickname" name="smeknamn" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="${t("Ditt namn", "Your name")}">
        <p class="spelarfel" id="spelarFel" hidden></p>
        <p class="liten">${t("Välj ett djur:", "Pick an animal:")}</p>
        <div class="ikonval">${IKONER.map((ik, i) => `<button type="button" class="ikon${i === SPELARE.length % IKONER.length ? " vald" : ""}" data-ikon="${ik}">${ik}</button>`).join("")}</div>
        <button class="menyknapp" type="submit">${t("▶ Spela!", "▶ Play!")}</button>
        ${SPELARE.length ? `<button class="menyknapp sekundar" type="button" data-tillbaka>${t("Tillbaka", "Back")}</button>` : ""}
      </form>`;
    return;
  }
  const andra = spelarLage === "andra";
  spelarval.innerHTML = `<h2>${andra ? t("Ändra spelare", "Edit players") : t("Vem spelar?", "Who's playing?")}</h2>
    <div class="spelarlista">${SPELARE.map((sp) => andra
      ? `<div class="spelarrad"><span class="spelarikon">${sp.ikon}</span><b>${escape(sp.namn)}</b>
          <button type="button" class="litenknapp" data-dopom="${sp.id}" aria-label="${t("Byt namn", "Rename")}">✏️</button>
          <button type="button" class="litenknapp" data-tabort="${sp.id}" aria-label="${t("Ta bort", "Remove")}">🗑️</button></div>`
      : `<button type="button" class="spelarknapp" data-spelare="${sp.id}"><span class="spelarikon">${sp.ikon}</span><b>${escape(sp.namn)}</b><span class="spelarstjarnor">⭐ ${spelarensStjarnor(sp)}</span></button>`).join("")}</div>
    ${andra
      ? `<button class="menyknapp" type="button" data-klar>${t("Klar", "Done")}</button>`
      : `<button class="menyknapp sekundar" type="button" data-ny>${t("➕ Ny spelare", "➕ New player")}</button>
         <button class="textknapp" type="button" data-andra>${t("Ändra spelare", "Edit players")}</button>`}`;
}

spelarval.addEventListener("click", (e) => {
  const el = (sel) => e.target.closest(sel);
  if (el("[data-spelare]")) { valjSpelare(SPELARE.find((x) => x.id === el("[data-spelare]").dataset.spelare)); return; }
  if (el("[data-ny]")) { spelarLage = "ny"; ritaSpelarval(); $("spelarNamn").focus(); return; }
  if (el("[data-tillbaka]") || el("[data-klar]")) { spelarLage = "val"; ritaSpelarval(); return; }
  if (el("[data-andra]")) { spelarLage = "andra"; ritaSpelarval(); return; }
  if (el("[data-ikon]")) {
    spelarval.querySelectorAll("[data-ikon]").forEach((b) => b.classList.toggle("vald", b === el("[data-ikon]")));
    return;
  }
  const dop = el("[data-dopom]");
  if (dop) {
    const sp = SPELARE.find((x) => x.id === dop.dataset.dopom);
    const rad = dop.closest(".spelarrad");
    rad.innerHTML = `<span class="spelarikon">${sp.ikon}</span><input class="spelarnamn liten" type="text" maxlength="${LANGSTA_SPELARNAMN}" autocomplete="nickname" value="${escape(sp.namn)}">
      <button type="button" class="litenknapp" data-sparanamn="${sp.id}">✓</button>`;
    rad.querySelector("input").focus();
    return;
  }
  const spn = el("[data-sparanamn]");
  if (spn) {
    const sp = SPELARE.find((x) => x.id === spn.dataset.sparanamn);
    const namn = spn.closest(".spelarrad").querySelector("input").value.trim();
    const fel = namnFel(namn, sp);
    if (fel) { toast(fel); return; }
    sp.namn = namn;
    sparaSpelare();
    ritaSpelarval();
    return;
  }
  const ta = el("[data-tabort]");
  if (ta) {
    const sp = SPELARE.find((x) => x.id === ta.dataset.tabort);
    ta.closest(".spelarrad").innerHTML = `<span class="spelarikon">${sp.ikon}</span><b>${t(`Ta bort ${escape(sp.namn)}?`, `Remove ${escape(sp.namn)}?`)}</b>
      <button type="button" class="litenknapp farlig" data-tabortja="${sp.id}">${t("Ja", "Yes")}</button><button type="button" class="litenknapp" data-klar>${t("Nej", "No")}</button>`;
    return;
  }
  const ja = el("[data-tabortja]");
  if (ja) {
    const sp = SPELARE.find((x) => x.id === ja.dataset.tabortja);
    SPELARE = SPELARE.filter((x) => x !== sp);
    try { localStorage.removeItem("jul-spel-" + sp.id); } catch (e) { /* inget att ta bort */ }
    if (laddadId === sp.id) laddadId = null;
    if (aktivSpelare === sp) aktivSpelare = SPELARE[0] || null;
    sparaSpelare();
    if (!SPELARE.length) { try { localStorage.removeItem("jul-aktiv"); } catch (e2) { /* inget */ } }
    spelarLage = SPELARE.length ? "andra" : "ny";
    ritaSpelarval();
  }
});

spelarval.addEventListener("submit", (e) => {
  e.preventDefault();
  const namn = $("spelarNamn").value.trim();
  const fel = namnFel(namn);
  if (fel) {
    $("spelarFel").textContent = fel;
    $("spelarFel").hidden = false;
    LJUD.nej();
    return;
  }
  const vald = spelarval.querySelector("[data-ikon].vald");
  const sp = { id: nyttId(), namn, ikon: vald ? vald.dataset.ikon : IKONER[0] };
  SPELARE.push(sp);
  sparaSpelare();
  valjSpelare(sp);
});

function visaStartskarm() {
  if (igang) return;
  startskarm.querySelector(".starttomte").innerHTML = GRAFIK.tomten();
  spelarLage = SPELARE.length ? "val" : "ny";
  ritaSpelarval();
  startskarm.hidden = false;
}

// Får vi spela ljud redan nu? Chrome låter ljudet stå på "suspended" en kort stund även när det
// är tillåtet, så vi väntar lite innan startskärmen visas.
let fragaVem = SPELARE.length !== 1;
try {
  if (sessionStorage.getItem("jul-fraga")) { fragaVem = true; sessionStorage.removeItem("jul-fraga"); }
} catch (e) { /* då frågar vi inte */ }
startaLjud();
if (!fragaVem && ctx && ctx.state === "running") {
  valjSpelare(SPELARE[0]);
} else if (fragaVem) {
  visaStartskarm();
} else {
  if (ctx) ctx.addEventListener("statechange", () => { if (ctx.state === "running" && startskarm.hidden && !igang) valjSpelare(SPELARE[0]); });
  setTimeout(visaStartskarm, 500);
}
