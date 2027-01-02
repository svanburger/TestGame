// =====================================================================
//  SPELARE – vem som spelar Flyttlasset
//
//  När man öppnar spelet får man trycka på sitt namn. Varje spelare har
//  sin egen bil, sina egna mynt och sin egen rad på topplistan. Lassen man
//  kan byta till och second hand delas av alla på samma enhet.
//
//  Precis som i Ett kärl till kan man välja fyra siffror och fortsätta på
//  en annan enhet. Det använder samma databasfunktioner (profiler.sql),
//  men med "flytt:" framför namnet, så att spelen inte blandas ihop.
//
//  I webbläsaren sparas:
//    flytt-spelare   [{ id, namn, data: { minBil, mynt, rekord }, moln }]
//    flytt-aktiv     id för den som spelade senast
// =====================================================================
"use strict";

const Spelare = (() => {
  const LANGST = 12, MOLNNAMN = "flytt:";
  const TOM = () => ({ minBil: { farg: 0, resor: 0, lass: [], motor: 0, fjadring: 0, racke: 0 }, mynt: 0, rekord: 0 });
  const fyll = (d) => { const n = TOM(); return { ...n, ...d, minBil: { ...n.minBil, ...(d && d.minBil) } }; };
  const kopia = (x) => JSON.parse(JSON.stringify(x));

  let alla = las("spelare", []);
  if (!Array.isArray(alla)) alla = [];
  // Det som spelades innan man kunde välja spelare, eller utan namn
  let gast = fyll({ minBil: las("minbil", {}), mynt: las("mynt", 0), rekord: las("rekord", 0) });
  let aktiv = null, vidByte = () => {}, kodFor = null;

  function sparaLista() {
    skriv("spelare", alla);
    if (aktiv) skriv("aktiv", aktiv.id);
  }
  const data = () => (aktiv ? aktiv.data : gast);
  function spara() {
    if (aktiv) return sparaLista();
    skriv("minbil", gast.minBil);
    skriv("mynt", gast.mynt);
    skriv("rekord", gast.rekord);
  }
  const nyttId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => "abcdefghijkmnpqrstuvwxyz23456789"[n % 32]).join("");
  const stada = (namn) => namn.trim().replace(/\s+/g, " ").slice(0, LANGST);
  const harSpelat = (d) => d.mynt > 0 || d.rekord > 0 || d.minBil.lass.length > 0;

  function ta(s) {
    aktiv = s;
    if (s) { s.data = fyll(s.data); alla = [s, ...alla.filter((x) => x !== s)]; }
    sparaLista();
    $("vem").hidden = true;
    if (document.activeElement) document.activeElement.blur();
    vidByte();
    synka();
  }

  function ny(namn) {
    namn = stada(namn);
    if (!namn) return;
    let s = alla.find((x) => x.namn.toLowerCase() === namn.toLowerCase());
    if (!s) {
      s = { id: nyttId(), namn, data: TOM() };
      // Har man spelat utan namn följer bilen och mynten med till den första
      if (harSpelat(gast)) { s.data = gast; gast = TOM(); aktiv = null; spara(); }
      else s.data.minBil.farg = alla.length % INSTALLNINGAR.farger.length;
      alla.push(s);
    }
    ta(s);
  }

  // ---- Rutan "Vem spelar?" ---------------------------------------------
  function visa() {
    $("vemlista").replaceChildren(...alla.map((s) => {
      const d = fyll(s.data), b = document.createElement("button"), m = document.createElement("small");
      b.type = "button";
      b.className = "vemknapp" + (s.id === (aktiv ? aktiv.id : las("aktiv", "")) ? " vald" : "");
      m.textContent = d.mynt + " " + t("mynt", "coins");
      b.append(bilbild(d.minBil), document.createTextNode(s.namn), m);
      b.onclick = () => ta(s);
      return b;
    }));
    $("vemlista").hidden = !alla.length;
    $("nyForm").hidden = alla.length > 0;
    $("nyKnapp").hidden = !alla.length;
    $("utanNamn").hidden = alla.length > 0;
    $("harKod").hidden = !molnFinns();
    $("bytEnhet").hidden = !molnFinns() || !aktiv;
    $("nyNamn").value = "";
    forslag();
    $("vem").hidden = false;
  }
  // Namn från de andra spelen, så att man slipper skriva
  function forslag() {
    const andra = (n) => { try { const x = JSON.parse(localStorage.getItem(n)); return Array.isArray(x) ? x : []; } catch (e) { return []; } };
    const namn = new Map();
    for (const n of [...andra("sopbil-spelare").map((s) => s && s.namn), ...andra("jul-spelare").map((s) => s && s.namn), ...andra("topplista-namn")]) {
      if (typeof n !== "string" || !stada(n)) continue;
      const k = stada(n).toLowerCase();
      if (!namn.has(k) && !alla.some((s) => s.namn.toLowerCase() === k)) namn.set(k, stada(n));
    }
    $("namnforslag").replaceChildren(...[...namn.values()].slice(0, 6).map((n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = n;
      b.onclick = () => ny(n);
      return b;
    }));
  }

  // ---- Samma spelare på flera enheter -----------------------------------
  const molnFinns = () => !!(window.Topplista && Topplista.anropa);
  const anropa = (funktion, varden) => Promise.race([
    Topplista.anropa(funktion, varden),
    new Promise((_, nej) => setTimeout(() => nej(new Error("för långsamt")), 8000)),
  ]);
  // bas = så såg det ut när enheten senast var i takt, har = enheten nu, dar = det som ligger i molnet
  function slaIhop(bas, har, dar) {
    har = fyll(har); dar = fyll(dar);
    const b = bas ? fyll(bas) : TOM();
    const lika = (x, y) => JSON.stringify(x) === JSON.stringify(y);
    const lasset = (d) => [d.minBil.resor, d.minBil.lass];
    const ut = kopia(bas && !lika(lasset(har), lasset(b)) ? har : dar);
    ut.mynt = Math.max(0, dar.mynt + har.mynt - b.mynt);
    ut.rekord = Math.max(har.rekord, dar.rekord);
    ut.minBil.farg = har.minBil.farg !== b.minBil.farg ? har.minBil.farg : dar.minBil.farg;
    for (const k of Object.keys(INSTALLNINGAR.uppgraderingar)) ut.minBil[k] = Math.max(har.minBil[k], dar.minBil[k]);
    return ut;
  }
  let synkar = false;
  async function synka() {
    const s = aktiv;
    if (!s || !s.moln || synkar || !molnFinns()) return;
    synkar = true;
    try {
      for (let i = 0; i < 4; i++) {
        const nu = kopia(s.data);
        const svar = await anropa("spara_profil", { p_spelare: s.id, p_version: s.moln.version, p_data: nu });
        if (svar.svar === "saknas") { delete s.moln; break; }
        if (svar.svar === "ok") { s.moln.version = svar.version; s.moln.bas = nu; break; }
        // En annan enhet har sparat. Mitt under en körning väntar vi, så att lasset inte byts ut.
        if (s === aktiv && lage === "kor") break;
        s.data = slaIhop(s.moln.bas, s.data, svar.data);
        s.moln.version = svar.version;
        s.moln.bas = svar.data;
        if (s === aktiv) vidByte();
      }
    } catch (e) { /* Inget internet: försöker igen nästa gång */ }
    synkar = false;
    sparaLista();
    if (aktiv !== s) synka();
  }

  function visaKod(s) {
    kodFor = s;
    $("kodtitel").textContent = s ? t("Byt enhet", "Switch device") : t("Välkommen tillbaka", "Welcome back");
    $("kodtext").textContent = !s ? t("Skriv ditt namn och dina fyra siffror.", "Enter your name and your four digits.")
      : s.moln ? t("Skriv " + s.namn + " och " + s.moln.kod + " på den andra enheten. Vill du byta siffror skriver du nya här.", "Enter " + s.namn + " and " + s.moln.kod + " on the other device. To change the digits, enter new ones here.")
      : t("Välj fyra siffror som du kommer ihåg, " + s.namn + ".", "Choose four digits you will remember, " + s.namn + ".");
    $("kodNamn").hidden = !!s;
    $("kodNamn").value = $("kodSiffror").value = "";
    $("kodsvar").textContent = "";
    $("kodruta").hidden = false;
  }
  const LATTA = (k) => /^(\d)\1{3}$/.test(k) || "0123456789".includes(k) || "9876543210".includes(k);
  let upptagen = false;
  async function skickaKod(e) {
    e.preventDefault();
    if (upptagen) return;
    const s = kodFor, kod = $("kodSiffror").value.trim(), namn = stada($("kodNamn").value);
    const svara = (x) => { $("kodsvar").textContent = x; };
    if (!s && !namn) return svara(t("Skriv ditt namn också.", "Enter your name too."));
    if (!/^\d{4}$/.test(kod)) return svara(t("Koden ska vara fyra siffror.", "The code must be four digits."));
    if (s && LATTA(kod)) return svara(t("De siffrorna är för lätta att gissa. Välj några andra.", "Those digits are too easy to guess. Choose others."));
    upptagen = true;
    svara(t("Vänta lite …", "One moment …"));
    const stopp = t("Det blev för många försök. Vänta en timme.", "Too many attempts. Wait an hour.");
    try {
      if (s) {
        const nu = kopia(s.data), svar = await anropa("valj_profilkod", { p_spelare: s.id, p_namn: MOLNNAMN + s.namn, p_kod: kod, p_data: nu });
        if (svar.svar === "ok") {
          s.moln = s.moln ? { ...s.moln, kod } : { kod, version: svar.version, bas: nu };
          sparaLista();
          visaKod(s);
          svara(t("Klart! Kom ihåg siffrorna.", "Done! Remember the digits."));
        } else svara(svar.svar === "upptagen" ? t("De siffrorna går inte att välja. Ta några andra.", "Those digits can't be used. Choose others.") : stopp);
      } else {
        const svar = await anropa("hamta_profil", { p_namn: MOLNNAMN + namn, p_kod: kod });
        if (svar.svar !== "ok") return svara(svar.svar === "fel" ? t("Namnet och siffrorna hör inte ihop. Försök igen.", "The name and digits don't match. Try again.") : stopp);
        const moln = { kod, version: svar.version, bas: svar.data };
        let x = alla.find((a) => a.id === svar.spelare);
        if (x) { x.data = x.moln ? slaIhop(x.moln.bas, x.data, svar.data) : fyll(svar.data); x.moln = moln; }
        else { x = { id: svar.spelare, namn: svar.namn.replace(MOLNNAMN, ""), data: fyll(svar.data), moln }; alla.push(x); }
        $("kodruta").hidden = true;
        ta(x);
      }
    } catch (fel) {
      svara(t("Det går inte att nå internet just nu. Försök igen senare.", "Can't reach the internet right now. Try again later."));
    } finally { upptagen = false; }
  }

  for (const id of ["nyNamn", "kodNamn"]) $(id).placeholder = t("Förnamn", "First name");
  $("nyKnapp").addEventListener("click", () => { $("nyForm").hidden = false; $("nyKnapp").hidden = true; });
  $("nyForm").addEventListener("submit", (e) => { e.preventDefault(); if (stada($("nyNamn").value)) ny($("nyNamn").value); else $("nyNamn").focus(); });
  $("utanNamn").addEventListener("click", () => ta(null));
  $("harKod").addEventListener("click", () => visaKod(null));
  $("bytEnhet").addEventListener("click", () => visaKod(aktiv));
  $("kodstang").addEventListener("click", () => { $("kodruta").hidden = true; });
  $("kodruta").addEventListener("submit", skickaKod);
  addEventListener("online", synka);

  return {
    visa, spara, synka, data,
    namn: () => (aktiv ? aktiv.namn : t("Du", "You")),
    narByte(f) { vidByte = f; },
    // Svarar { nytt, plats }: om det är personligt rekord, och platsen på topplistan (0 = inte med)
    resultat(mynt_) {
      const d = data();
      if (!(mynt_ > d.rekord)) return { nytt: false, plats: 0 };
      d.rekord = mynt_;
      const plats = aktiv && window.Topplista ? Topplista.nyttResultat("flytt", mynt_, { namn: aktiv.namn, spelare: aktiv.id }) : 0;
      return { nytt: true, plats: plats || 0 };
    },
  };
})();
