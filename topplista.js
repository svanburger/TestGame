// =====================================================================
//  TOPPLISTA – de 50 bästa resultaten i varje spel, med namn (10 syns först)
//
//  När ett spel är slut och man har kommit med på topplistan får man
//  skriva sitt namn. Namnen man har skrivit förut syns som knappar, så att
//  man inte behöver skriva samma namn varje gång.
//
//  Topplistan sparas i webbläsaren på just den här enheten. Har man
//  kopplat in Supabase (se nedan och README) kan familjen dela topplista:
//  alla enheter med samma familjekod ser samma lista. Utan internet sparas
//  resultaten på enheten och skickas när det finns internet igen.
//
//  Så här använder ett spel topplistan:
//
//    När spelet är slut:   Topplista.nyttResultat("stjarnor", poang);
//    Med en spelare som redan har ett namn (ingen fråga om namn, och spelaren har bara en rad
//    som uppdateras): Topplista.nyttResultat("jul", poang, { namn: "🦊 Saga", spelare: "hemligt-id" });
//    Med nivån (visas på raden): Topplista.nyttResultat("mattesju", poang, { niva: 7 });
//    En knapp som visar topplistan (t.ex. i pausmenyn):
//      <button data-topplista="stjarnor">🏆 Topplista</button>
//    Utan namn på spelet (data-topplista="") visas alla spelen, som i menyn.
//
//  Den här filen ska laddas efter sprak.js och före game.js:
//    <script src="../sprak.js"></script>
//    <script src="../topplista.js"></script>
//    <script src="game.js"></script>
// =====================================================================

(function () {
  const INSTALLNINGAR = {
    antal: 50,         // Hur många som får plats på varje topplista (supabase.sql hämtar och sparar lika många)
    visas: 10,         // Hur många som syns innan man trycker på "Visa alla"
    langstaNamn: 14,   // Max antal tecken i ett namn
    sparadeNamn: 6,    // Hur många namn som syns som knappar
    fordrojning: 0.7,  // Sekunder innan man får skriva sitt namn (spelen kan ändra det)

    // Topplistan på nätet. Fyll i från Supabase: Project Settings → API.
    // Är de tomma finns topplistan bara på varje enhet för sig.
    supabaseAdress: "https://picwtecaatrjjaryjsox.supabase.co", // Project URL
    supabaseNyckel: "sb_publishable_HjMcny2OxWmqar6deibNjA_XNJYLraz", // Publishable key (sb_publishable_...) eller den gamla "anon public"-nyckeln
    familjeLank: false,  // true = man kan skicka en länk som gör att en annan enhet går med i familjen
    global: true,        // true = en topplista för alla som spelar, på alla enheter
    familjelista: false, // true = familjer med samma familjekod delar topplista (används inte när global är på)
  };

  // Adressen till den här filen. Spelens bilder letas upp därifrån.
  const HAR = document.currentScript.src;

  // Spelen som har en topplista, i samma ordning som i menyn.
  //  grupp: spel med samma grupp får en flik i menyns topplista och knappar för varje lista (etikett)
  //  niva: raderna visar nivån man klarade, t.ex. "Elsa · nivå 7 · 640 poäng"
  // Bordsplaceringen räknar stjärnor: alla man har samlat, när man har spelat klart en fest.
  const SPELEN = [
    { id: "jul", ikon: "🎅", namn: t("Tomtens verkstad AB", "Santa's Workshop Inc."), enhet: "⭐" },
    { id: "stjarnor", ikon: "⭐", namn: t("Fånga stjärnorna", "Catch the Stars") },
    { id: "parkour", ikon: "🐱", namn: t("Parkourkatten", "Parkour Cat") },
    { id: "pappa", ikon: "🛋️", namn: t("Låt pappa vila", "Let Dad Rest") },
    { id: "hund", ikon: "🐕", namn: t("Hundpromenaden", "Dog Walk") },
    { id: "fis", ikon: "💨", namn: t("Lagom tryck", "Just the Right Push") },
    { id: "bord", ikon: "🍽️", namn: t("Bordsplaceringen", "The Seating Plan"), enhet: "⭐" },
    { id: "godis", ikon: "🎃", namn: t("Bus eller godis", "Trick or Treat"), enhet: "🍬" },
    { id: "aventyr", ikon: "🏠", namn: t("Ensamma hemma på lördag", "Home Alone on Saturday") },
    { id: "bajsbanor", ikon: "🗺️", namn: t("Bajsbyn – Banor", "Poop Village – Levels"), enhet: "⭐" },
    { id: "bajsjakt", ikon: "⏱️", namn: t("Bajsbyn – Jakten", "Poop Village – The Hunt") },
    { id: "bajskedja", ikon: "🔗", namn: t("Bajsbyn – Kedjan", "Poop Village – The Chain"), enhet: "🔗" },
    { id: "flytt", ikon: "🚚", bild: "flytt/bil.png", namn: t("Flyttlasset – bästa resan", "Moving Day – best trip"), enhet: t("mynt", "coins") },
    { id: "skidor", ikon: "⛷️", namn: t("Det går utför med Morfar – Backarna", "Grandpa's Going Downhill – The Slopes") },
    { id: "skidoandlig", ikon: "♾️", namn: t("Det går utför med Morfar – Oändliga backen", "Grandpa's Going Downhill – The Endless Slope") },
    // Ett kärl till: en lista för alla gator ihop och en per gata
    ...[["sopbil", "Alla gator", "All streets"], ["sopskola", "Skolvägen", "School Road"], ["sopnatt", "Nattskiftet", "Night Shift"], ["sopsno", "Snögatan", "Snow Street"], ["sopstrand", "Strandvägen", "Beach Road"]].map(([id, sv, en]) => ({
      id,
      ikon: "🚛",
      bild: "sopbil/bil.png", // visas i stället för ikonen
      namn: t("Ett kärl till – " + sv, "One More Bin – " + en),
      enhet: "kudos",
      grupp: "sopbil",
      bilar: true, // raderna visar hur spelarens bil ser ut
      etikett: t(sv, en),
    })),
    // Katten Görans matteresa: en lista per ålder. Raderna visar också nivån.
    // Spel-id får bara ha bokstäver (se supabase.sql), därför "mattefem" och inte "matte5".
    ...[[5, "fem"], [6, "sex"], [7, "sju"], [8, "atta"], [9, "nio"], [10, "tio"], [11, "elva"], [12, "tolv"]].map(([alder, ord]) => ({
      id: "matte" + ord,
      ikon: "🐱",
      namn: t("Katten Görans matteresa – " + alder + " år", "Gerald the Cat's Maths Trip – age " + alder),
      grupp: "matte",
      etikett: String(alder),
      niva: true,
    })),
  ];

  const MEDALJER = ["🥇", "🥈", "🥉"];

  function hittaSpel(id) {
    return SPELEN.find((s) => s.id === id) || { id, ikon: "🏆", namn: id };
  }

  function visaPoang(spel, poang) {
    const tal = poang.toLocaleString(SPRAK === "sv" ? "sv-SE" : "en-GB");
    if (spel.enhet) return tal + " " + spel.enhet;
    return tal + " " + (SPRAK === "sv" ? "poäng" : poang === 1 ? "point" : "points");
  }

  // ---------- Spara och läsa ----------

  function las(namn, standard) {
    try {
      return JSON.parse(localStorage.getItem(namn)) || standard;
    } catch (e) {
      return standard;
    }
  }

  function spara(namn, varde) {
    try {
      localStorage.setItem(namn, JSON.stringify(varde));
    } catch (e) {
      // Privat läge e.d. – topplistan sparas bara tills sidan laddas om
    }
  }

  let listor = las("topplista", {});
  let gamlaNamn = las("topplista-namn", []);

  // Topplistan på nätet. Den globala listan är en "familj" som alla är med i.
  const GLOBAL_KOD = "GLOBAL00";
  const MED_NYCKLAR = !!(INSTALLNINGAR.supabaseAdress && INSTALLNINGAR.supabaseNyckel);
  const MED_GLOBAL = MED_NYCKLAR && INSTALLNINGAR.global;
  const MED_FAMILJ = MED_NYCKLAR && !MED_GLOBAL && INSTALLNINGAR.familjelista;
  const MED_SUPABASE = MED_GLOBAL || MED_FAMILJ;
  let familj = MED_SUPABASE ? las("topplista-familj", "") : "";
  if (MED_FAMILJ && familj === GLOBAL_KOD) familj = ""; // Den globala listan är ingen riktig familj
  let familjListor = las("topplista-familjlistor", {}); // Det senaste vi hämtade
  let ko = las("topplista-ko", []);                      // Resultat som inte har skickats än
  let natStatus = "";    // "hamtar", "fel" eller "" (allt gick bra)
  let narHamtat = null;  // Körs när en ny familjelista har hämtats

  function egenLista(spelId) {
    return Array.isArray(listor[spelId]) ? listor[spelId] : [];
  }

  // Den lista som visas: familjens (med det som inte har skickats än), annars enhetens
  function listaFor(spelId) {
    if (!familj) return egenLista(spelId);
    const fran = Array.isArray(familjListor[spelId]) ? familjListor[spelId] : [];
    const alla = [...fran];
    for (const rad of ko) {
      if (rad.spel !== spelId || alla.some((r) => r.tid === rad.tid && r.namn === rad.namn)) continue;
      const samma = rad.spelare && alla.findIndex((r) => r.spelare === rad.spelare);
      if (samma >= 0) { if (rad.poang > alla[samma].poang) alla[samma] = rad; } else alla.push(rad);
    }
    return sortera(alla).slice(0, INSTALLNINGAR.antal);
  }

  // Bäst först. Har två lika många poäng står den som kom först överst.
  function sortera(lista) {
    return lista.sort((a, b) => b.poang - a.poang || a.tid - b.tid);
  }

  // Vilken plats (1, 2, 3 ...) ett resultat skulle få, eller 0 om det inte kommer med
  // spelare: spelarens egen rad räknas inte (den ersätts ju)
  function platsFor(spelId, poang, spelare) {
    if (!(poang > 0)) return 0;
    const lista = listaFor(spelId);
    let plats = 1;
    for (const rad of lista) if (rad.poang >= poang && !(spelare && rad.spelare === spelare)) plats++;
    return plats <= INSTALLNINGAR.antal ? plats : 0;
  }

  function laggTill(spelId, namn, poang, niva, spelare) {
    const rad = { namn, poang, tid: Date.now() };
    if (Number.isInteger(niva)) rad.niva = niva;
    if (spelare) rad.spelare = spelare;
    listor = las("topplista", {}); // Ett annat spel i en annan flik kan ha sparat under tiden
    // En spelare har bara en rad: den gamla tas bort (men det bästa resultatet behålls)
    const gamla = spelare ? egenLista(spelId).find((r) => r.spelare === spelare) : null;
    const behall = gamla && gamla.poang > poang ? { ...gamla, namn } : rad;
    listor[spelId] = sortera([...egenLista(spelId).filter((r) => !spelare || r.spelare !== spelare), behall]).slice(0, INSTALLNINGAR.antal);
    spara("topplista", listor);
    if (familj) {
      ko = [...ko, { spel: spelId, ...rad }];
      spara("topplista-ko", ko);
      skicka();
    }
    if (!spelare) {
      // Namn som spelen själva håller reda på (med djur framför) ska inte föreslås i de andra spelen
      gamlaNamn = [namn, ...gamlaNamn.filter((n) => n !== namn)].slice(0, INSTALLNINGAR.sparadeNamn);
      spara("topplista-namn", gamlaNamn);
    }
    return rad;
  }

  // ---------- Familjens topplista (Supabase) ----------
  //
  //  Supabase-projektet har två funktioner (se supabase.sql):
  //    spara_resultat  – sparar ett resultat för en familj
  //    hamta_topplista – hämtar de 50 bästa i varje spel för en familj
  //  Utan rätt familjekod kan man inte se någon annans lista.

  const KOD_TECKEN = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Inga O/0 eller I/1 som går att blanda ihop

  function nyKod() {
    const slump = new Uint32Array(8);
    crypto.getRandomValues(slump);
    return Array.from(slump, (n) => KOD_TECKEN[n % KOD_TECKEN.length]).join("");
  }

  // "k7qm 2xpa" och "K7QM-2XPA" blir "K7QM2XPA". Fel längd blir "".
  function stadaKod(text) {
    const kod = String(text || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    return kod.length === 8 ? kod : "";
  }

  function visaKod(kod) {
    return kod.slice(0, 4) + "-" + kod.slice(4);
  }

  function anropa(funktion, data) {
    const nyckel = INSTALLNINGAR.supabaseNyckel;
    const huvuden = { "Content-Type": "application/json", apikey: nyckel };
    // Den gamla anon-nyckeln ska också skickas som Authorization. Den nya (sb_...) ska inte det.
    if (!nyckel.startsWith("sb_")) huvuden.Authorization = "Bearer " + nyckel;
    const adress = INSTALLNINGAR.supabaseAdress.replace(/\/+$/, "") + "/rest/v1/rpc/" + funktion;
    return fetch(adress, { method: "POST", headers: huvuden, body: JSON.stringify(data) }).then((svar) => {
      if (!svar.ok) throw new Error("Supabase svarade " + svar.status);
      return svar.status === 204 ? null : svar.json();
    });
  }

  // Supabase skickar inte spelarnas hemliga id, bara en kontrollsumma (sha256) av det
  // (se supabase.sql). Spelarna på den här enheten känner vi igen genom att räkna fram
  // samma kontrollsumma här. Svaret är { kontrollsumma: id }.
  async function egnaSpelare() {
    const egna = {};
    if (!(window.crypto && crypto.subtle)) return egna; // Finns bara på https (och localhost)
    const id = new Set();
    for (const rad of ko) if (rad.spelare) id.add(rad.spelare);
    for (const spel of Object.keys(listor)) for (const rad of egenLista(spel)) if (rad.spelare) id.add(rad.spelare);
    for (const spelare of id) {
      try {
        const summa = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(spelare));
        egna[Array.from(new Uint8Array(summa), (b) => b.toString(16).padStart(2, "0")).join("")] = spelare;
      } catch (e) {
        // Går inte att räkna – spelaren känns inte igen, men listan visas ändå
      }
    }
    return egna;
  }

  // Skickar det som ligger i kön, och hämtar sedan familjens lista
  let skickar = null;
  function skicka() {
    if (!familj) return Promise.resolve();
    if (skickar) return skickar;
    natStatus = "hamtar";
    skickar = (async () => {
      try {
        // En i taget. Det som kommer till medan vi skickar följer med i samma vända.
        for (let varv = 0; ko.length && varv < 500; varv++) {
          const rad = ko[0];
          const data = { p_familj: familj, p_spel: rad.spel, p_namn: rad.namn, p_poang: rad.poang, p_tid: rad.tid };
          if (rad.spelare) {
            // En rad per spelare. Har Supabase inte fått den nya SQL:en än sparas det som en vanlig rad.
            try {
              await anropa("spara_spelare", { ...data, p_spelare: rad.spelare });
            } catch (e) {
              await anropa("spara_resultat", data);
            }
          } else if (Number.isInteger(rad.niva)) {
            // Har Supabase inte fått den nya SQL:en (med nivån) än sparas resultatet utan nivå
            try {
              await anropa("spara_resultat", { ...data, p_niva: rad.niva });
            } catch (e) {
              await anropa("spara_resultat", data);
            }
          } else await anropa("spara_resultat", data);
          ko = ko.filter((r) => r !== rad);
          spara("topplista-ko", ko);
        }
        const rader = await anropa("hamta_topplista", { p_familj: familj });
        const egna = await egnaSpelare();
        const nya = {};
        for (const r of rader || []) (nya[r.spel] = nya[r.spel] || []).push({ namn: r.namn, poang: r.poang, tid: Number(r.tid), ...(Number.isInteger(r.niva) ? { niva: r.niva } : {}), ...(r.spelare ? { spelare: egna[r.spelare] || r.spelare } : {}) });
        familjListor = nya;
        spara("topplista-familjlistor", familjListor);
        natStatus = "";
      } catch (e) {
        natStatus = "fel"; // Inget internet, eller projektet sover. Det som inte skickats ligger kvar i kön.
      } finally {
        skickar = null;
        if (narHamtat) narHamtat();
      }
    })();
    return skickar;
  }

  function gaMed(kod) {
    familj = kod;
    spara("topplista-familj", familj);
    familjListor = {};
    spara("topplista-familjlistor", familjListor);
    // Enhetens egna resultat följer med till familjens lista. Samma resultat sparas bara en gång.
    const alla = [];
    for (const spel of Object.keys(listor)) for (const rad of egenLista(spel)) alla.push({ spel, ...rad });
    ko = alla;
    spara("topplista-ko", ko);
    return skicka();
  }

  function lamna() {
    familj = "";
    spara("topplista-familj", "");
    familjListor = {};
    spara("topplista-familjlistor", {});
    ko = [];
    spara("topplista-ko", []);
  }

  // Första gången med den globala listan följer enhetens gamla resultat med dit
  if (MED_GLOBAL) {
    if (familj !== GLOBAL_KOD) gaMed(GLOBAL_KOD);
    else skicka();
  }
  // En länk med ?familj=KOD gör att enheten går med i familjen (om familjeLank är på)
  if (MED_FAMILJ && !INSTALLNINGAR.familjeLank) skicka();
  if (MED_FAMILJ && INSTALLNINGAR.familjeLank) {
    try {
      const url = new URL(location.href);
      const kod = stadaKod(url.searchParams.get("familj"));
      if (url.searchParams.has("familj")) {
        url.searchParams.delete("familj");
        history.replaceState(null, "", url.href);
      }
      if (kod && kod !== familj) gaMed(kod);
      else skicka();
    } catch (e) {
      // Gammal webbläsare – strunta i länken
    }
  }
  if (MED_SUPABASE) window.addEventListener("online", () => skicka());

  // ---------- Rutan som visas ovanpå spelet ----------

  let ruta = null;      // Hela rutan, eller null när den är stängd
  let narStangd = null; // Körs när rutan stängs

  // Sätter spelets bild eller ikon först i ett element. Bilden ligger bredvid den här filen, vilken sida man än är på.
  function medIkon(element, spel) {
    if (!spel.bild) {
      element.prepend(spel.ikon);
      return element;
    }
    const bild = skapa("img", "tl-bild");
    bild.alt = "";
    bild.src = new URL(spel.bild, HAR).href;
    element.prepend(bild);
    return element;
  }

  function skapa(tagg, klass, text) {
    const el = document.createElement(tagg);
    if (klass) el.className = klass;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function oppna(innehall) {
    stang();
    ruta = skapa("div", "tl-bakgrund");
    const kort = skapa("div", "tl-ruta");
    kort.setAttribute("role", "dialog");
    kort.setAttribute("aria-modal", "true");
    kort.append(...innehall);
    ruta.append(kort);
    // Trycker man utanför rutan stängs den
    ruta.addEventListener("pointerdown", (e) => {
      if (e.target === ruta) {
        e.preventDefault();
        stang();
      }
    });
    document.body.append(ruta);
  }

  function stang() {
    if (!ruta) return;
    ruta.remove();
    ruta = null;
    narHamtat = null;
    const sen = narStangd;
    narStangd = null;
    if (sen) sen();
  }

  // Medan rutan är öppen ska tangenterna inte styra spelet bakom
  // (mellanslag och Enter startar annars om spelet). Den här lyssnaren
  // körs före spelets egna, eftersom den här filen laddas före game.js.
  window.addEventListener("keydown", (e) => {
    if (!ruta) return;
    if (e.key === "Escape") {
      e.preventDefault();
      stang();
    }
    e.stopPropagation();
  }, true);

  // Listan med de bästa. markera = raden som ska lysa (den man nyss fick).
  // Först syns de 10 bästa; "Visa alla" visar resten (då går rutan att scrolla).
  let visaAlla = false;
  // ---------- Spelarnas bilar (Ett kärl till) ----------
  //  Varje spelares bil sparas som en kort text (se sopbilar.sql och sopbil/utseende.js).
  //  Bilderna ritas av sopbil/bilbild.js, som hämtas först när listan visas.
  const VANLIG_BIL = "gul.inget.inget.0.0.0.0";
  let bilar = las("topplista-bilar", {}); // kontrollsumma av spelaren → bilens utseende
  let hamtarBilar = null;
  let ritbordet = null;

  function hamtaBilar() {
    if (!MED_GLOBAL) return Promise.resolve();
    if (!hamtarBilar) {
      hamtarBilar = anropa("hamta_sopbilar", {}).then((rader) => {
        bilar = Object.fromEntries((rader || []).map((r) => [r.spelare, String(r.utseende)]));
        spara("topplista-bilar", bilar);
      }).catch(() => {}); // Inget internet: då visas de bilar vi hämtade senast
      setTimeout(() => { hamtarBilar = null; }, 15000);
    }
    return hamtarBilar;
  }

  async function bilensUtseende(rad, bord) {
    // Den som spelar på den här enheten: titta efter hur bilen ser ut just nu
    const har = las("sopbil-spelare", []);
    const egen = Array.isArray(har) && har.find((s) => s && s.id === rad.spelare);
    if (egen && egen.framsteg) return bord.packa(egen.framsteg);
    await hamtaBilar();
    return bilar[rad.spelare] || VANLIG_BIL;
  }

  // En knapp med spelarens bil. Trycker man på den visas bilen stort, från båda sidor.
  function bilknapp(rad) {
    const b = skapa("button", "tl-bil");
    b.type = "button";
    b.disabled = true;
    b.setAttribute("aria-label", t("Titta på bilen: ", "Look at the truck: ") + rad.namn);
    ritbordet = ritbordet || import(new URL("sopbil/bilbild.js", HAR).href);
    ritbordet.catch(() => { ritbordet = null; });
    (async () => {
      const bord = await ritbordet;
      const u = await bilensUtseende(rad, bord);
      b.append(kopia(await bord.bilbild(u)));
      b.disabled = false;
      b.addEventListener("click", () => visaBil(rad, u, bord));
    })().catch(() => {}); // Gammal webbläsare eller inget internet: listan fungerar ändå
    return b;
  }

  // Två spelare kan ha likadana bilar, och en bild kan bara sitta på ett ställe
  function kopia(bild) {
    const c = document.createElement("canvas");
    c.width = bild.width;
    c.height = bild.height;
    c.getContext("2d").drawImage(bild, 0, 0);
    return c;
  }

  async function visaBil(rad, utseende, bord) {
    const bilder = await Promise.all([bord.bilbild(utseende, 1), bord.bilbild(utseende, -1)]).catch(() => null);
    if (!bilder || !ruta) return;
    const lada = skapa("div", "tl-bilruta");
    const kort = skapa("div", "tl-bilkort");
    const sidor = skapa("div", "tl-bilsidor");
    sidor.append(...bilder.map(kopia));
    const igen = knapp(t("Tillbaka", "Back"), "", () => lada.remove());
    kort.append(skapa("h3", "tl-spelnamn", rad.namn), sidor, igen);
    lada.append(kort);
    lada.addEventListener("click", (e) => { if (e.target === lada) lada.remove(); });
    ruta.append(lada);
    igen.focus();
  }

  function ritaLista(spel, markera) {
    const lista = listaFor(spel.id);
    if (lista.length === 0) {
      // Medan listan hämtas (eller om det inte gick) vet vi inte om den är tom
      if (familj && natStatus === "hamtar") return skapa("p", "tl-tom", t("⏳ Hämtar topplistan …", "⏳ Loading the high scores …"));
      if (familj && natStatus === "fel") return skapa("p", "tl-tom", t("Topplistan gick inte att hämta just nu. Försök igen om en stund.", "Couldn't load the high scores right now. Try again in a while."));
      return skapa("p", "tl-tom", t("Ingen är med här än. Spela och bli först! 🏁", "Nobody is here yet. Play and be the first! 🏁"));
    }
    const ol = skapa("ol", "tl-lista");
    const ar = (rad) => markera && rad.tid === markera.tid && rad.namn === markera.namn;
    // Hamnade man längre ner än de första syns hela listan direkt
    const alla = visaAlla || lista.findIndex(ar) >= INSTALLNINGAR.visas;
    const synliga = alla ? lista : lista.slice(0, INSTALLNINGAR.visas);
    synliga.forEach((rad, i) => {
      const li = skapa("li", "tl-rad");
      if (ar(rad)) li.classList.add("tl-ny");
      li.append(
        skapa("span", "tl-plats", MEDALJER[i] || String(i + 1)),
        ...(spel.bilar ? [bilknapp(rad)] : []),
        skapa("span", "tl-namn", rad.namn),
        ...(spel.niva && Number.isInteger(rad.niva) ? [skapa("span", "tl-niva", t("nivå ", "level ") + rad.niva)] : []),
        skapa("span", "tl-poang", visaPoang(spel, rad.poang))
      );
      ol.append(li);
    });
    if (lista.length <= INSTALLNINGAR.visas) return ol;
    const del = skapa("div", "tl-listdel");
    const knapp = skapa("button", "tl-fler", alla
      ? t(`▲ Visa bara de ${INSTALLNINGAR.visas} bästa`, `▲ Show only the top ${INSTALLNINGAR.visas}`)
      : t(`▼ Visa alla ${lista.length}`, `▼ Show all ${lista.length}`));
    knapp.type = "button";
    knapp.addEventListener("click", () => {
      visaAlla = !alla;
      const ny = ritaLista(spel, visaAlla ? markera : null);
      del.replaceWith(ny);
      if (!visaAlla) ny.scrollIntoView({ block: "nearest" });
    });
    del.append(ol, knapp);
    return del;
  }

  // En rad under listan som säger vems lista det är
  function varListan() {
    let text = t("📱 Sparad på den här enheten", "📱 Saved on this device");
    if (familj) {
      text = MED_GLOBAL ? t("🌍 Topplista för alla som spelar", "🌍 High scores for everyone who plays") : t("👨‍👩‍👧 Familjens topplista", "👨‍👩‍👧 The family's high scores");
      if (natStatus === "hamtar") text += t(" · hämtar…", " · loading…");
      if (natStatus === "fel") text += t(" · utan internet just nu", " · offline right now");
    }
    return skapa("p", "tl-var", text);
  }

  // Där man skapar en familjekod, går med i en familj eller lämnar den
  function familjeDel(ritaOm) {
    const del = skapa("div", "tl-familj");
    function visaDel(lage) {
      del.replaceChildren();
      if (familj) {
        del.append(
          skapa("p", "tl-familjtext", t("Familjekod: ", "Family code: ")),
          skapa("p", "tl-kod", visaKod(familj)),
          skapa("p", "tl-familjtext", INSTALLNINGAR.familjeLank
            ? t("Skriv in koden på de andra iPadsen och telefonerna, eller skicka länken.", "Enter the code on the other iPads and phones, or send the link.")
            : t("Skriv in koden på de andra iPadsen och telefonerna.", "Enter the code on the other iPads and phones."))
        );
        const rad = skapa("div", INSTALLNINGAR.familjeLank ? "tl-knapprad" : "");
        if (INSTALLNINGAR.familjeLank) rad.append(
          knapp(t("📤 Skicka länk", "📤 Send link"), "sekundar", async () => {
            const lank = new URL("./?familj=" + familj, document.baseURI).href;
            try {
              if (navigator.share) await navigator.share({ title: "Bajskorv Studios", text: t("Vår familjs topplista", "Our family's high scores"), url: lank });
              else {
                await navigator.clipboard.writeText(lank);
                visaTips(t("Länken är kopierad!", "The link is copied!"));
              }
            } catch (e) {
              // Man ångrade sig – gör inget
            }
          })
        );
        rad.append(
          knapp(t("Lämna", "Leave"), "sekundar", () => {
            lamna();
            visaDel();
            ritaOm();
          })
        );
        del.append(rad);
      } else if (lage === "skrivKod") {
        const form = skapa("form", "tl-form");
        const falt = skapa("input", "tl-falt");
        falt.placeholder = "ABCD-1234";
        falt.maxLength = 12;
        falt.autocomplete = "off";
        falt.autocapitalize = "characters";
        falt.spellcheck = false;
        falt.setAttribute("aria-label", t("Familjekod", "Family code"));
        const gaKnapp = skapa("button", "menyknapp", t("Gå med", "Join"));
        gaKnapp.type = "submit";
        form.append(falt, gaKnapp);
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const kod = stadaKod(falt.value);
          if (!kod) {
            visaTips(t("Koden har 8 tecken, t.ex. ABCD-1234.", "The code has 8 characters, e.g. ABCD-1234."));
            return;
          }
          falt.blur();
          gaMed(kod);
          visaDel();
          ritaOm();
        });
        del.append(skapa("p", "tl-familjtext", t("Skriv familjekoden:", "Enter the family code:")), form);
        falt.focus({ preventScroll: true });
      } else {
        del.append(skapa("p", "tl-familjtext", t("🌍 Dela topplistan med familjens andra iPads och telefoner", "🌍 Share the high scores with the family's other iPads and phones")));
        const rad = skapa("div", "tl-knapprad");
        rad.append(
          knapp(t("Ny familjekod", "New family code"), "sekundar", () => {
            gaMed(nyKod());
            visaDel();
            ritaOm();
          }),
          knapp(t("Jag har en kod", "I have a code"), "sekundar", () => visaDel("skrivKod"))
        );
        del.append(rad);
      }
    }
    const tipsRad = skapa("p", "tl-familjtips");
    function visaTips(text) {
      tipsRad.textContent = text;
      del.append(tipsRad);
    }
    visaDel();
    return del;
  }

  function knapp(text, klass, vidTryck) {
    const b = skapa("button", "menyknapp " + (klass || ""), text);
    b.type = "button";
    b.addEventListener("click", vidTryck);
    return b;
  }

  // Visar topplistan för ett spel. Utan spel visas flikar för alla spelen.
  function visa(spelId, markera) {
    visaAlla = false;
    const rubrik = skapa("h2", "tl-rubrik", "🏆 " + t("Topplista", "High scores"));
    const delar = [rubrik];
    const plats = skapa("div", "tl-innehall");

    let valt = null;
    function valj(spel) {
      valt = spel;
      plats.replaceChildren(medIkon(skapa("h3", "tl-spelnamn", " " + spel.namn), spel));
      // Spel med flera listor (t.ex. en per ålder) får en rad med knappar
      if (spel.grupp) {
        const rad = skapa("div", "tl-grupp");
        for (const annat of SPELEN.filter((s) => s.grupp === spel.grupp)) {
          const b = skapa("button", "tl-gruppknapp", annat.etikett);
          b.type = "button";
          b.setAttribute("aria-pressed", String(annat.id === spel.id));
          b.addEventListener("click", () => valj(annat));
          rad.append(b);
        }
        plats.append(rad);
      }
      plats.append(ritaLista(spel, markera));
      if (MED_SUPABASE) plats.append(varListan()); // Bara när det finns två sorters listor
      for (const f of flikar.children) f.setAttribute("aria-selected", String(f.dataset.spel === spel.id || f.dataset.grupp === spel.grupp));
    }

    const flikar = skapa("div", "tl-flikar");
    flikar.setAttribute("role", "tablist");
    if (!spelId) {
      const sedda = new Set();
      for (const spel of SPELEN) {
        // Spel i en grupp får bara en flik
        if (spel.grupp && sedda.has(spel.grupp)) continue;
        if (spel.grupp) sedda.add(spel.grupp);
        const f = medIkon(skapa("button", "tl-flik", ""), spel);
        if (spel.grupp) f.dataset.grupp = spel.grupp;
        f.type = "button";
        f.dataset.spel = spel.id;
        f.setAttribute("role", "tab");
        f.setAttribute("aria-label", spel.grupp ? spel.namn.replace(/ – .*/, "") : spel.namn);
        f.addEventListener("click", () => valj(spel));
        flikar.append(f);
      }
      delar.push(flikar);
    }
    delar.push(plats);
    // I menyn kan man koppla ihop familjens enheter
    if (!spelId && MED_FAMILJ) delar.push(familjeDel(() => valj(valt)));
    delar.push(knapp(t("Klar", "Done"), "", stang));
    oppna(delar);
    // Har familjens lista ändrats när den har hämtats ritas den om
    narHamtat = () => {
      if (ruta && valt && plats.isConnected) valj(valt);
    };
    if (familj) skicka();

    // I menyn visas först spelet där någon senast kom med
    let forst = spelId ? hittaSpel(spelId) : SPELEN[0];
    if (!spelId) {
      let senast = 0;
      for (const spel of SPELEN) {
        for (const rad of listaFor(spel.id)) {
          if (rad.tid > senast) {
            senast = rad.tid;
            forst = spel;
          }
        }
      }
    }
    valj(forst);
  }

  // Man har kommit med på topplistan – skriv sitt namn
  function fragaNamn(spel, poang, plats, klar, niva) {
    const rubrik = skapa("h2", "tl-rubrik", t("🏆 Du kom med på topplistan!", "🏆 You made the high scores!"));
    const info = skapa("p", "tl-info", (MEDALJER[plats - 1] || "") + " " +
      t("Plats " + plats + " med " + visaPoang(spel, poang), "Place " + plats + " with " + visaPoang(spel, poang)));

    const form = skapa("form", "tl-form");
    const etikett = skapa("label", "tl-etikett", t("Vad heter du?", "What's your name?"));
    const falt = skapa("input", "tl-falt");
    falt.id = "tl-namn";
    etikett.htmlFor = falt.id;
    falt.type = "text";
    falt.maxLength = INSTALLNINGAR.langstaNamn;
    // Chrome bryr sig inte om "off" i namnrutor och föreslår då namnet på ens betalkort.
    // "nickname" (smeknamn) är vad rutan faktiskt är, och sådant har Chrome inget sparat av.
    falt.autocomplete = "nickname";
    falt.name = "smeknamn";
    falt.autocapitalize = "words";
    falt.spellcheck = false;
    falt.enterKeyHint = "done";
    falt.value = gamlaNamn[0] || ""; // Namnet man skrev senast på den här enheten
    // Trycker man i rutan markeras namnet, så att ett nytt namn skrivs över det gamla
    falt.addEventListener("focus", () => setTimeout(() => falt.setSelectionRange(0, falt.value.length), 0));

    const sparaKnapp = skapa("button", "menyknapp", t("Spara", "Save"));
    sparaKnapp.type = "submit";
    const uppdateraKnapp = () => { sparaKnapp.disabled = falt.value.trim() === ""; };
    falt.addEventListener("input", uppdateraKnapp);
    uppdateraKnapp();

    form.append(etikett, falt);
    // Med den globala listan syns namnet för alla
    if (MED_GLOBAL) form.append(skapa("p", "tl-var", t("Alla som spelar ser namnet. Skriv bara ditt förnamn.", "Everyone who plays sees the name. Just write your first name.")));

    // Namn man har skrivit förut, så att man bara behöver trycka
    if (gamlaNamn.length) {
      const namnKnappar = skapa("div", "tl-namnknappar");
      for (const namn of gamlaNamn) {
        const b = skapa("button", "tl-namnknapp", namn);
        b.type = "button";
        b.addEventListener("click", () => {
          falt.value = namn;
          uppdateraKnapp();
          sparaKnapp.focus();
        });
        namnKnappar.append(b);
      }
      form.append(namnKnappar);
    }
    form.append(sparaKnapp);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const namn = falt.value.trim().slice(0, INSTALLNINGAR.langstaNamn);
      if (!namn) return;
      falt.blur(); // Fäll ner tangentbordet på iPad/telefon
      const rad = laggTill(spel.id, namn, poang, niva);
      narStangd = null; // Rutan byts mot listan, spelet ska inte få veta något än
      visa(spel.id, rad);
      narStangd = klar;
    });

    const hoppaOver = knapp(t("Spara inte", "Don't save"), "sekundar", stang);

    narStangd = null;
    oppna([rubrik, info, form, hoppaOver]);
    narStangd = klar;
    // På dator kan man skriva direkt. På iPad kommer tangentbordet först när man trycker i rutan.
    if (!falt.value) falt.focus({ preventScroll: true });
    else sparaKnapp.focus({ preventScroll: true });
  }

  // Anropas av spelen när spelet är slut
  function nyttResultat(spelId, poang, val = {}) {
    // Spelet vet redan vem det är: spara direkt, utan att fråga om namn
    if (val.namn && val.spelare) {
      const plats = platsFor(spelId, poang, val.spelare);
      laggTill(spelId, String(val.namn).slice(0, 20), poang, val.niva, val.spelare);
      return plats;
    }
    const plats = platsFor(spelId, poang);
    if (!plats) return false;
    const spel = hittaSpel(spelId);
    const fordrojning = val.fordrojning ?? INSTALLNINGAR.fordrojning;
    setTimeout(() => fragaNamn(spel, poang, plats, val.narKlar, val.niva), fordrojning * 1000);
    return true;
  }

  // Knappar med data-topplista öppnar topplistan
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-topplista]");
    if (!el) return;
    e.preventDefault();
    visa(el.dataset.topplista || null);
  });

  // ---------- Utseende ----------

  const stil = document.createElement("style");
  stil.textContent = `
    .tl-bakgrund {
      position: fixed;
      inset: 0;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: calc(env(safe-area-inset-top, 0px) + 16px) 16px calc(env(safe-area-inset-bottom, 0px) + 16px);
      background: rgba(10, 8, 30, 0.65);
      touch-action: none;
    }
    .tl-ruta {
      display: grid;
      gap: 12px;
      width: min(400px, 100%);
      max-height: 100%;
      box-sizing: border-box;
      overflow-y: auto;
      overscroll-behavior: contain;
      touch-action: pan-y;
      padding: 24px;
      border-radius: 28px;
      background: #ffffff;
      color: #2b1d0e;
      text-align: center;
      font-family: ui-rounded, "SF Pro Rounded", system-ui, -apple-system, sans-serif;
      box-shadow: 0 10px 0 rgba(0, 0, 0, 0.25);
    }
    .tl-ruta .menyknapp {
      display: block;
      width: 100%;
      padding: 14px 20px;
      border: 0;
      border-radius: 18px;
      font: inherit;
      font-size: 1.3rem;
      font-weight: 700;
      color: #2b1d0e;
      background: #ffd95e;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
      cursor: pointer;
      touch-action: manipulation;
    }
    .tl-ruta .menyknapp.sekundar { background: #e6ecf5; }
    .tl-ruta .menyknapp:disabled { opacity: 0.45; cursor: default; }
    .tl-rubrik { margin: 0; font-size: 1.7rem; text-wrap: balance; }
    .tl-spelnamn { margin: 0; font-size: 1.2rem; }
    .tl-bild { height: 1.25em; width: auto; vertical-align: -.25em; }
    .tl-spelnamn .tl-bild { height: 2.6em; vertical-align: middle; margin-right: .2em; }
    .tl-info { margin: 0; font-size: 1.25rem; font-weight: 700; }
    .tl-innehall { display: grid; gap: 10px; }
    .tl-tom { margin: 8px 0; font-size: 1.1rem; color: #6b5a48; }
    .tl-listdel { display: grid; gap: 8px; }
    .tl-fler {
      justify-self: center;
      padding: 8px 16px;
      border: 0;
      border-radius: 999px;
      font: inherit;
      font-size: 1rem;
      font-weight: 700;
      color: #2b1d0e;
      background: #e6ecf5;
      cursor: pointer;
      touch-action: manipulation;
    }
    .tl-lista {
      display: grid;
      gap: 4px;
      margin: 0;
      padding: 0;
      list-style: none;
      text-align: left;
    }
    .tl-rad {
      display: grid;
      grid-template-columns: 2.2em 1fr auto;
      align-items: center;
      gap: 8px;
      padding: 7px 12px;
      border-radius: 14px;
      background: #f4f6fb;
      font-size: 1.15rem;
    }
    .tl-rad.tl-ny {
      background: #ffe98f;
      box-shadow: inset 0 0 0 3px #f2b705;
      animation: tl-lys 1s ease-in-out 3;
    }
    .tl-plats { text-align: center; font-weight: 800; }
    .tl-namn { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
    .tl-poang { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .tl-rad:has(.tl-niva) { grid-template-columns: 2.2em 1fr auto auto; }
    .tl-rad:has(.tl-bil) { grid-template-columns: 2.2em auto 1fr auto; padding-block: 3px; }
    .tl-bil {
      width: 72px;
      height: 48px;
      padding: 0;
      border: 0;
      border-radius: 10px;
      background: none;
      cursor: pointer;
      touch-action: manipulation;
    }
    .tl-bil canvas, .tl-bilsidor canvas { position: static; inset: auto; display: block; touch-action: auto; }
    .tl-bil canvas { width: 100%; height: 100%; animation: tl-bil-in 0.25s ease-out; }
    @keyframes tl-bil-in { from { opacity: 0; transform: scale(0.7); } }
    .tl-bilruta {
      position: fixed;
      inset: 0;
      z-index: 2;
      display: grid;
      place-items: center;
      padding: 16px;
      background: rgba(10, 16, 32, 0.75);
    }
    .tl-bilkort {
      display: grid;
      gap: 8px;
      width: min(760px, 100%);
      max-height: 100%;
      padding: 16px;
      border-radius: 24px;
      text-align: center;
      color: #2b1d0e;
      background: linear-gradient(#cfe9fb, #f4f6fb 70%);
    }
    .tl-bilsidor { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 4px; min-height: 0; }
    .tl-bilsidor canvas { width: 100%; height: auto; max-height: min(320px, 58vh); object-fit: contain; }
    .tl-bilkort .menyknapp {
      justify-self: center;
      padding: 10px 34px;
      border: 0;
      border-radius: 18px;
      font: inherit;
      font-size: 1.2rem;
      font-weight: 800;
      color: #2b1d0e;
      background: #ffd95e;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
      cursor: pointer;
      touch-action: manipulation;
    }
    @media (max-width: 480px) {
      /* Poängen hamnar under namnet, så att hela namnet får plats bredvid bilen */
      .tl-rad:has(.tl-bil) { grid-template-columns: 1.8em auto 1fr; row-gap: 0; }
      .tl-rad:has(.tl-bil) > .tl-plats, .tl-rad:has(.tl-bil) > .tl-bil { grid-row: 1 / 3; }
      .tl-rad:has(.tl-bil) > .tl-namn { align-self: end; }
      .tl-rad:has(.tl-bil) > .tl-poang { grid-column: 3; align-self: start; font-size: 0.85em; }
      .tl-bilkort { max-height: 92vh; overflow: auto; }
    }
    .tl-niva { font-size: 0.85em; color: #6b5a48; white-space: nowrap; }
    .tl-grupp { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
    .tl-gruppknapp {
      min-width: 2.2em;
      padding: 6px 5px;
      border: 0;
      border-radius: 12px;
      font: inherit;
      font-weight: 800;
      color: #2b1d0e;
      background: #e6ecf5;
      cursor: pointer;
      touch-action: manipulation;
    }
    .tl-gruppknapp[aria-pressed="true"] { background: #ffd95e; box-shadow: inset 0 0 0 3px #2b1d0e; }
    .tl-flikar {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tl-flik {
      width: 52px;
      height: 52px;
      padding: 0;
      border: 0;
      border-radius: 16px;
      font-size: 1.7rem;
      background: #e6ecf5;
      cursor: pointer;
      touch-action: manipulation;
    }
    .tl-flik[aria-selected="true"] {
      background: #ffd95e;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.2);
    }
    .tl-form { display: grid; gap: 10px; }
    .tl-etikett { font-size: 1.1rem; font-weight: 700; }
    .tl-falt {
      width: 100%;
      box-sizing: border-box;
      padding: 12px 16px;
      border: 3px solid #d5def0;
      border-radius: 16px;
      font: inherit;
      font-size: 1.4rem;
      text-align: center;
      color: #2b1d0e;
      background: #ffffff;
      -webkit-user-select: text;
      user-select: text;
      touch-action: manipulation;
    }
    .tl-falt:focus { outline: none; border-color: #4a90e2; }
    .tl-namnknappar {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
    }
    .tl-namnknapp {
      padding: 8px 14px;
      border: 0;
      border-radius: 999px;
      font: inherit;
      font-size: 1.05rem;
      font-weight: 700;
      color: #2b1d0e;
      background: #e6ecf5;
      cursor: pointer;
      touch-action: manipulation;
    }
    .tl-ruta button:focus-visible,
    .tl-ruta .menyknapp:focus-visible {
      outline: 4px solid #4a90e2;
      outline-offset: 3px;
    }
    .tl-var { margin: 0; font-size: 0.9rem; color: #6b5a48; }
    .tl-familj {
      display: grid;
      gap: 8px;
      padding: 14px;
      border-radius: 18px;
      background: #f4f6fb;
    }
    .tl-familjtext, .tl-familjtips { margin: 0; font-size: 1rem; }
    .tl-familjtips { font-weight: 700; color: #b5462f; }
    .tl-kod {
      margin: 0;
      font-size: 1.8rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      font-variant-numeric: tabular-nums;
      -webkit-user-select: all;
      user-select: all;
    }
    .tl-knapprad { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .tl-knapprad .menyknapp { font-size: 1.05rem; padding: 10px 8px; }
    @keyframes tl-lys {
      50% { transform: scale(1.03); }
    }
    @media (max-height: 520px) {
      .tl-ruta { gap: 8px; padding: 16px; }
      .tl-rubrik { font-size: 1.35rem; }
      .tl-rad { padding: 4px 10px; font-size: 1rem; }
      .tl-ruta .menyknapp { padding: 10px 14px; font-size: 1.1rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .tl-rad.tl-ny { animation: none; }
    }
  `;
  document.head.append(stil);

  window.Topplista = {
    nyttResultat,
    visa: (spelId) => visa(spelId || null),
    arOppen: () => !!ruta,
    anropa, // Ett kärl till sparar spelarnas framsteg i samma databas (se sopbil/moln.js)
  };
})();
