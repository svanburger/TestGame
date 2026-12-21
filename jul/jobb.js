// =====================================================================
//  TOMTENS VERKSTAD AB – ett jobb på varje våning
//
//  Varje våning har ett eget litet jobb (ungefär 15–20 sekunder):
//    "knacka" – tryck på det som dyker upp (spikar, renar, buggar, svordomar
//               i podden – men inte på det man ska låta bli)
//    "fanga"  – dra korgen och fånga det som faller (garn, paket, idéer,
//               stjärnor till raketen – men akta meteoriterna)
//    "slain"  – slå in paketen: tryck på papper, snöre, etikett och rosett
//               i den ordning som lappen visar
//    "baka"   – ta ut pepparkakorna ur ugnen när de är gyllene
//  Man får alltid minst en stjärna, och fler om det går bra.
//
//  Används från game.js:
//    Jobb.starta(vaning, { ljud: { traff, miss, klar }, klar: (stjarnor) => ... })
//    Jobb.SPEL[vaning] = { ikon, titel, ... }
//    Jobb.igang  – true medan ett jobb pågår
// =====================================================================

const Jobb = (function () {
  const INSTALLNINGAR = {
    sekunder: { knacka: 15, fanga: 15, slain: 20, baka: 20 },   // så länge varje sorts jobb håller på
    treStjarnor: { knacka: 12, fanga: 12, slain: 6, baka: 9 },
    tvaStjarnor: { knacka: 7, fanga: 7, slain: 3, baka: 5 },
    datorBredd: 0.7,   // på en dator med mus/styrplatta är spelytan så här bred (resten blir kant), så att pekaren hinner över
  };

  // Ett spel per våning (samma ordning som våningarna)
  const SPEL = [
    { typ: "knacka", ikon: "🔨", sak: "spik", traff: "✨", farg: ["#8a5a34", "#4a2a14"],
      titel: t("Hamra i spikarna!", "Hammer the nails!"), hjalp: t("Tryck på spikarna innan de åker ner igen.", "Tap the nails before they pop back down.") },
    { typ: "slain", ikon: "🎀", farg: ["#c0306a", "#5a1030"],
      titel: t("Slå in paketen!", "Wrap the presents!"), hjalp: t("Lappen visar vad paketet behöver. Tryck på sakerna i samma ordning: papper, snöre, etikett, rosett.", "The note shows what the present needs. Tap the things in the same order: paper, string, tag, bow.") },
    { typ: "baka", ikon: "🍪", farg: ["#c9762a", "#5a2a0a"],
      titel: t("Baka pepparkakor!", "Bake gingerbread!"), hjalp: t("Tryck på kakorna när de glittrar och är gyllene. Inte för tidigt – och inte när de har blivit svarta!", "Tap the cookies when they sparkle golden. Not too early – and not once they've gone black!") },
    { typ: "fanga", ikon: "🧶", sak: "🧶", korg: "🧺", farg: ["#6a5a8a", "#2a1a4a"],
      titel: t("Fånga garnet!", "Catch the yarn!"), hjalp: t("Dra korgen fram och tillbaka och fånga garnnystanen.", "Drag the basket back and forth and catch the yarn.") },
    { typ: "knacka", ikon: "🥕", sak: "🦌", traff: "🥕", farg: ["#6b4a2a", "#2e1c0e"],
      titel: t("Mata renarna!", "Feed the reindeer!"), hjalp: t("Tryck på renarna som tittar fram så får de en morot.", "Tap the reindeer that peek out to give them a carrot.") },
    { typ: "fanga", ikon: "🛒", sak: "📦", korg: "🛒", farg: ["#c9a24a", "#5a4010"],
      titel: t("Fånga paketen!", "Catch the parcels!"), hjalp: t("Dra vagnen och fånga paketen som ramlar ner från hyllorna.", "Drag the cart and catch the parcels falling off the shelves.") },
    { typ: "knacka", ikon: "🐛", sak: "🐛", traff: "💥", farg: ["#1d3a5a", "#0a1626"],
      titel: t("Laga buggarna!", "Squash the bugs!"), hjalp: t("Tryck på buggarna innan de gömmer sig i datorn.", "Tap the bugs before they hide in the computer.") },
    { typ: "fanga", ikon: "💡", sak: "💡", korg: "💼", farg: ["#3a4a6a", "#141c2e"],
      titel: t("Fånga idéerna!", "Catch the ideas!"), hjalp: t("Dra portföljen och fånga de lysande idéerna. Fakturera sedan.", "Drag the briefcase and catch the bright ideas. Then send an invoice.") },
    { typ: "knacka", ikon: "🎙️", sak: "🤬", fel: "😇", traff: "🔇", bubbla: true, farg: ["#5a2a6a", "#200a2a"],
      titel: t("Pipa bort svordomarna!", "Bleep the swearing!"), hjalp: t("Tomtemor pratar i podden. Tryck på de arga pratbubblorna så piper det. Låt de snälla vara!", "Mrs. Claus is on the podcast. Tap the angry speech bubbles to bleep them. Leave the nice ones alone!") },
    { typ: "fanga", ikon: "🚀", sak: "⭐", korg: "🚀", fel: "☄️", flyg: true, farg: ["#1b2a5a", "#05081a"],
      titel: t("Styr raketen!", "Steer the rocket!"), hjalp: t("Dra raketen fram och tillbaka. Ta stjärnorna och akta dig för meteoriterna!", "Drag the rocket back and forth. Grab the stars and dodge the meteors!") },
  ];

  // Det Tomten säger när jobbet är klart (1, 2 eller 3 stjärnor)
  const SLUT = [null, t("Tack för hjälpen!", "Thanks for helping!"), t("Bra jobbat!", "Well done!"), t("Fantastiskt!", "Amazing!")];

  // Slå in: sakerna man trycker på, och leksakerna som ska slås in
  const INSLAG = [
    { id: "papper", ikon: "📜" },
    { id: "snore", ikon: "🧵" },
    { id: "etikett", ikon: "🏷️" },
    { id: "rosett", ikon: "🎀" },
  ];
  const LEKSAKER = ["🧸", "🚂", "🤖", "🦖", "🪀", "⚽", "🎸", "🪁", "🚁", "🦄", "🛹", "🎲"];
  const PAPPER = [["#d94141", "#ffd23f"], ["#2f6fd0", "#ffffff"], ["#2f8f4e", "#ffd23f"], ["#9a6a9e", "#ffffff"], ["#ffd23f", "#d94141"]];

  let el, canvas, c, startRuta, slutRuta, poangEl, tidEl, titelEl;
  let W = 0, H = 0, X0 = 0, B = 0, dpr = 1;   // W: spelytans bredd, X0: var den börjar, B: hela skärmens bredd (bakgrunden)
  let spel = null, val = null, korning = false, tid = 0, poang = 0, forra = 0, bildruta = 0, skak = 0;
  let saker = [], gnistor = [], texter = [];
  let korgX = 0.5, korgMal = 0.5, nastaSak = 0;
  let paket = null, senastTryck = 0, kakor = [];

  function bygg() {
    el = document.createElement("div");
    el.id = "jobbspel";
    el.innerHTML = `
      <canvas></canvas>
      <div class="jobbtopp"><span class="titel"></span><span class="poang">0</span></div>
      <div class="jobbtid"><div></div></div>
      <div class="sladstart jobbstart">
        <div class="storikon"></div>
        <h2></h2>
        <p class="hjalp"></p>
        <button class="menyknapp" type="button">${t("Kör!", "Go!")}</button>
      </div>
      <div class="sladstart jobbslut" hidden>
        <div class="stjarnrad"></div>
        <h2></h2>
        <p class="hjalp"></p>
        <button class="menyknapp" type="button">${t("Tillbaka till verkstan", "Back to the workshop")}</button>
      </div>`;
    document.body.appendChild(el);
    canvas = el.querySelector("canvas");
    c = canvas.getContext("2d");
    startRuta = el.querySelector(".jobbstart");
    slutRuta = el.querySelector(".jobbslut");
    poangEl = el.querySelector(".poang");
    tidEl = el.querySelector(".jobbtid div");
    titelEl = el.querySelector(".jobbtopp .titel");
    startRuta.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      startRuta.hidden = true;
      korning = true;
      forra = performance.now();
    });
    slutRuta.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      stang();
    });
    el.addEventListener("pointerdown", ner);
    el.addEventListener("pointermove", flytta);
    addEventListener("resize", storlek);
  }

  // Dubbel upplösning på skärmar med små pixlar, men högst runt 4 miljoner
  // pixlar per bild. En stor retinaskärm blir annars väldigt varm.
  function upplosning(b, h) {
    return Math.min(2, devicePixelRatio || 1, Math.max(1, Math.sqrt(4e6 / (b * h))));
  }

  function storlek() {
    if (!el) return;
    H = innerHeight;
    // På en dator blir spelytan smalare (men aldrig smalare än den är hög)
    const dator = matchMedia("(hover: hover) and (pointer: fine)").matches;
    W = dator ? Math.round(Math.min(innerWidth, Math.max(H, innerWidth * INSTALLNINGAR.datorBredd))) : innerWidth;
    X0 = Math.round((innerWidth - W) / 2);
    B = innerWidth;
    el.style.setProperty("--sida", X0 + "px");
    dpr = upplosning(B, H);
    canvas.width = B * dpr;
    canvas.height = H * dpr;
    if (spel && spel.typ === "baka") placeraKakor();
  }

  // Storleken på sakerna (i pixlar) så att de går att trycka på även på en telefon
  function sakStorlek() {
    return Math.max(54, Math.min(W, H) * 0.13);
  }

  function sekunder() {
    return INSTALLNINGAR.sekunder[spel.typ];
  }

  function text(x, y, txt, stor = false) {
    texter.push({ x, y, text: txt, t: 0, stor });
  }

  // ---------- Knacka: rutnätet där saker tittar upp ----------
  function platser() {
    const kol = W > H ? 4 : 3, rad = 3;
    const topp = H * 0.24, botten = H * 0.92;
    const p = [];
    for (let r = 0; r < rad; r++) {
      for (let k = 0; k < kol; k++) {
        p.push({ x: W * (k + 0.5) / kol, y: topp + (botten - topp) * (r + 0.5) / rad });
      }
    }
    return p;
  }

  // ---------- Slå in ----------
  function nyttPaket() {
    const n = poang;
    const recept = [0];
    if (n >= 1 && Math.random() < 0.55) recept.push(1);
    if (n >= 2 && Math.random() < 0.5) recept.push(2);
    if (recept.length === 1 || Math.random() < 0.75) recept.push(3);
    paket = {
      leksak: LEKSAKER[Math.floor(Math.random() * LEKSAKER.length)],
      papper: PAPPER[Math.floor(Math.random() * PAPPER.length)],
      recept, steg: 0, in: 0, ut: 0,
    };
    senastTryck = tid;
  }

  function slainLage() {
    const st = Math.min(W * 0.42, H * 0.28);
    const r = Math.min(W / 10, H / 12, 58);
    return {
      st, r, cx: W / 2, cy: H * 0.5, lappY: H * 0.21, knappY: H * 0.8,
      knappX: (i) => W / 2 + (i - 1.5) * r * 2.5,
    };
  }

  function gjort(id) {
    const i = paket.recept.indexOf(id);
    return i >= 0 && i < paket.steg;
  }

  function tryckSlain(x, y) {
    if (!paket || paket.in < 1 || paket.ut > 0) return;
    const L = slainLage();
    for (let i = 0; i < INSLAG.length; i++) {
      if (Math.hypot(x - L.knappX(i), y - L.knappY) > L.r * 1.2) continue;
      senastTryck = tid;
      if (paket.recept[paket.steg] === i) {
        paket.steg++;
        gnista(L.cx, L.cy);
        if (val.ljud.traff) val.ljud.traff();
        if (paket.steg >= paket.recept.length) {
          poang++;
          paket.ut = 0.001;
          text(L.cx, L.cy - L.st * 0.6, "+1", true);
        }
      } else {
        skak = 0.3;
        text(L.knappX(i), L.knappY - L.r * 1.4, t("Oj!", "Oops!"));
        if (val.ljud.miss) val.ljud.miss();
      }
      return;
    }
  }

  // ---------- Baka ----------
  function placeraKakor() {
    const kol = W > H ? 3 : 2, rad = W > H ? 2 : 3;
    const x0 = W * 0.1, x1 = W * 0.9, y0 = H * 0.2, y1 = H * 0.88;
    let i = 0;
    for (let r = 0; r < rad; r++) {
      for (let k = 0; k < kol; k++) {
        const pos = { x: x0 + (x1 - x0) * (k + 0.5) / kol, y: y0 + (y1 - y0) * (r + 0.5) / rad };
        if (!kakor[i]) kakor[i] = nyKaka(pos, Math.random() * 0.4);
        else Object.assign(kakor[i], pos);
        i++;
      }
    }
    kakor.length = kol * rad;
    const cell = Math.min((x1 - x0) / kol, (y1 - y0) / rad);
    for (const k of kakor) k.st = cell * 0.72;
  }

  function nyKaka(pos, start = 0) {
    // tid = sekunder tills den är som allra bäst
    return { x: pos.x, y: pos.y, st: 80, t: start * 4, tid: 3.2 + Math.random() * 2.6, ut: 0, bra: false, vantar: 0 };
  }

  function kakFas(k) { return k.t / k.tid; }

  function tryckBaka(x, y) {
    for (const k of kakor) {
      if (k.ut > 0 || k.vantar > 0) continue;
      if (Math.abs(x - k.x) > k.st * 0.55 || Math.abs(y - k.y) > k.st * 0.6) continue;
      const p = kakFas(k);
      if (p < 0.72) {
        text(k.x, k.y - k.st * 0.6, t("Degig!", "Doughy!"));
        if (val.ljud.miss) val.ljud.miss();
      } else if (p <= 1.22) {
        poang++;
        k.ut = 0.001;
        k.bra = true;
        gnista(k.x, k.y);
        text(k.x, k.y - k.st * 0.6, valj(["😋", "+1", t("Mums!", "Yum!")]), true);
        if (val.ljud.traff) val.ljud.traff();
      } else {
        k.ut = 0.001;
        k.bra = false;
        text(k.x, k.y - k.st * 0.6, t("Bränd!", "Burnt!"));
        if (val.ljud.miss) val.ljud.miss();
      }
      return;
    }
  }

  // ---------- Styrning ----------
  // Var korgen ska (0–1). Utanför spelytan stannar den vid kanten.
  function korgFran(e) {
    return Math.max(0, Math.min(1, (e.clientX - X0) / W));
  }
  function ner(e) {
    if (!korning) return;
    const x = e.clientX - X0, y = e.clientY;
    if (spel.typ === "fanga") { korgMal = korgFran(e); return; }
    if (spel.typ === "slain") { tryckSlain(x, y); return; }
    if (spel.typ === "baka") { tryckBaka(x, y); return; }
    if (spel.typ === "knacka") {
      const r = sakStorlek() * 0.75;
      for (const s of saker) {
        if (s.traffad || s.borta) continue;
        if (Math.hypot(x - s.x, y - s.y) < r) {
          s.traffad = true;
          s.t = 0;
          if (s.fel) {
            text(s.x, s.y - 30, t("Oj, inte den!", "Oops, not that one!"));
            if (val.ljud.miss) val.ljud.miss();
            return;
          }
          poang++;
          gnista(s.x, s.y);
          text(s.x, s.y - 30, spel.bubbla ? t("PIIIP!", "BEEEP!") : "+1");
          if (val.ljud.traff) val.ljud.traff();
          return;
        }
      }
    }
  }
  function flytta(e) {
    // Med en mus följer korgen pekaren utan att man behöver hålla in knappen
    if (korning && spel.typ === "fanga") korgMal = korgFran(e);
  }

  // ---------- Varje bildruta ----------
  function steg(nu) {
    if (!el || el.hidden) return;
    // Skärmar med 120 Hz behöver inte rita varje bild: högst ungefär 60 i sekunden
    if (nu - forra < 1000 / 65) { bildruta = requestAnimationFrame(steg); return; }
    const dt = Math.min(0.05, (nu - forra) / 1000 || 0);
    forra = nu;
    if (korning) uppdatera(dt);
    rita(nu / 1000);
    bildruta = requestAnimationFrame(steg);
  }

  function uppdatera(dt) {
    tid += dt;
    skak = Math.max(0, skak - dt);
    const sek = sekunder();
    if (spel.typ === "knacka") {
      nastaSak -= dt;
      const liv = Math.max(0.8, 1.4 - tid * 0.04);
      if (nastaSak <= 0 && tid < sek - 0.6) {
        const lediga = platser().filter((p) => !saker.some((s) => !s.borta && Math.abs(s.x - p.x) < 2 && Math.abs(s.y - p.y) < 2));
        if (lediga.length) {
          const p = lediga[Math.floor(Math.random() * lediga.length)];
          saker.push({ x: p.x, y: p.y, t: 0, liv: spel.fel ? liv + 0.3 : liv, traffad: false, borta: false, fel: !!spel.fel && Math.random() < 0.35 });
        }
        nastaSak = Math.max(0.35, 0.75 - tid * 0.025);
      }
      for (const s of saker) {
        s.t += dt;
        if (s.traffad ? s.t > 0.4 : s.t > s.liv) s.borta = true;
      }
      saker = saker.filter((s) => !s.borta);
    } else if (spel.typ === "fanga") {
      korgX += (korgMal - korgX) * Math.min(1, dt * 12);
      nastaSak -= dt;
      if (nastaSak <= 0 && tid < sek - 1) {
        const fel = !!spel.fel && Math.random() < 0.3;
        const bonus = !fel && Math.random() < 0.08;
        saker.push({ x: 0.08 + Math.random() * 0.84, y: -0.05, v: 0.32 + tid * 0.012 + Math.random() * 0.12, bonus, fel, rot: Math.random() * 6 });
        nastaSak = Math.max(0.32, 0.6 - tid * 0.015);
      }
      const ky = 0.86, bredd = sakStorlek() * 0.9 / W;
      for (const s of saker) {
        const fore = s.y;
        s.y += s.v * dt;
        s.rot += dt * 2;
        if (fore < ky && s.y >= ky && Math.abs(s.x - korgX) < bredd) {
          s.fangad = true;
          if (s.fel) {
            skak = 0.4;
            text(s.x * W, ky * H - 50, t("Aj!", "Ouch!"));
            if (val.ljud.miss) val.ljud.miss();
            continue;
          }
          const p = s.bonus ? 3 : 1;
          poang += p;
          gnista(s.x * W, ky * H);
          text(s.x * W, ky * H - 50, "+" + p);
          if (val.ljud.traff) val.ljud.traff();
        }
      }
      saker = saker.filter((s) => !s.fangad && s.y < 1.1);
    } else if (spel.typ === "slain") {
      if (paket.in < 1) paket.in = Math.min(1, paket.in + dt * 4);
      if (paket.ut > 0) {
        paket.ut += dt * 3;
        if (paket.ut >= 1) nyttPaket();
      }
    } else if (spel.typ === "baka") {
      for (const k of kakor) {
        if (k.vantar > 0) {
          k.vantar -= dt;
          if (k.vantar <= 0) Object.assign(k, nyKaka(k), { st: k.st });
          continue;
        }
        if (k.ut > 0) {
          k.ut += dt * 2.5;
          if (k.ut >= 1) { k.ut = 0; k.vantar = 0.5; }
          continue;
        }
        k.t += dt;
        if (kakFas(k) > 1.9) {
          // Helt bränd: nissarna slänger den
          text(k.x, k.y - k.st * 0.6, "🔥");
          k.ut = 0.001;
          k.bra = false;
        }
      }
    }
    if (tid >= sek) avsluta();
    for (const g of gnistor) { g.x += g.vx * dt; g.y += g.vy * dt; g.vy += 500 * dt; g.t += dt; }
    gnistor = gnistor.filter((g) => g.t < 0.7);
    for (const x of texter) x.t += dt;
    texter = texter.filter((x) => x.t < 0.9);
    poangEl.textContent = poang + " ⭐";
    tidEl.style.width = Math.max(0, (1 - tid / sek) * 100) + "%";
  }

  function gnista(x, y) {
    const farger = ["#ffe680", "#fff", "#ff8a8a", "#8ae0ff", "#9cff8a"];
    for (let i = 0; i < 16; i++) {
      const v = Math.random() * Math.PI * 2, f = 120 + Math.random() * 200;
      gnistor.push({ x, y, vx: Math.cos(v) * f, vy: Math.sin(v) * f - 150, t: 0, farg: farger[i % farger.length] });
    }
  }

  function valj(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

  // ---------- Ritar ----------
  function emoji(text, x, y, storlek, rot = 0, skala = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.scale(skala, skala);
    c.font = `${storlek}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, 0, 0);
    c.restore();
  }

  // En spik som sticker upp ur brädan. uppe = hur mycket av den som syns (0–1).
  // Det finns ingen spik-emoji (🔩 är en skruv med mutter), så vi ritar den själva.
  function ritaSpik(x, hal, st, uppe) {
    const langd = st * 0.85 * uppe, topp = hal - langd;
    const bredd = st * 0.11, huvud = st * 0.46, tjock = st * 0.1;
    const g = c.createLinearGradient(x - huvud / 2, 0, x + huvud / 2, 0);
    g.addColorStop(0, "#6d747c"); g.addColorStop(0.35, "#eef2f5"); g.addColorStop(0.6, "#b4bcc4"); g.addColorStop(1, "#59606a");
    c.fillStyle = g;
    c.strokeStyle = "rgba(0,0,0,.45)";
    c.lineWidth = Math.max(1, st * 0.02);
    // Skaftet
    c.beginPath(); c.rect(x - bredd / 2, topp, bredd, langd); c.fill(); c.stroke();
    // Huvudet
    c.beginPath(); c.ellipse(x, topp, huvud / 2, tjock / 2 + st * 0.03, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.55)";
    c.beginPath(); c.ellipse(x - huvud * 0.12, topp - tjock * 0.15, huvud * 0.22, tjock * 0.22, 0, 0, Math.PI * 2); c.fill();
  }

  function rita(sek) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, spel.farg[0]);
    g.addColorStop(1, spel.farg[1]);
    c.fillStyle = g;
    c.fillRect(0, 0, B, H);
    // Lite mönster i bakgrunden (över hela skärmen)
    c.globalAlpha = 0.07;
    const monster = Math.round(14 * B / W);
    for (let i = 0; i < monster; i++) emoji(spel.ikon, ((i * 0.618034 + 0.3) % 1) * B, ((i * 0.754878 + 0.1) % 1) * H, 60, i);   // jämnt utspritt
    c.globalAlpha = 1;
    if (spel.flyg) {
      // Stjärnor som susar förbi: raketen flyger uppåt
      c.fillStyle = "rgba(255,255,255,.6)";
      for (let i = 0; i < Math.round(50 * B / W); i++) {
        const y = ((i * 97 + sek * (200 + (i % 3) * 120)) % (H + 40)) - 20;
        c.fillRect((i * 173) % B, y, 2, 8 + (i % 3) * 6);
      }
    }
    // Resten ritas i spelytan (som är smalare på en dator)
    c.setTransform(dpr, 0, 0, dpr, dpr * X0, 0);
    const st = sakStorlek();
    const sx = skak > 0 ? Math.sin(sek * 70) * 8 * skak / 0.3 : 0;

    if (spel.typ === "knacka") {
      for (const p of platser()) {
        c.fillStyle = "rgba(0,0,0,.35)";
        c.beginPath(); c.ellipse(p.x, p.y + st * 0.42, st * 0.62, st * 0.2, 0, 0, Math.PI * 2); c.fill();
      }
      for (const s of saker) {
        const upp = Math.min(1, s.t / 0.12);
        const ner_ = s.traffad ? 1 : Math.min(1, (s.liv - s.t) / 0.12);
        const sk = Math.max(0, Math.min(upp, ner_));
        if (spel.sak === "spik") {
          // Spiken åker upp ur hålet, och slås ner när man träffar den (då syns bara huvudet)
          const hal = s.y + st * 0.42;
          const uppe = s.traffad ? Math.max(0.06, 1 - s.t / 0.1) : sk;
          ritaSpik(s.x, hal, st, uppe);
          if (s.traffad) {
            emoji("🔨", s.x + st * 0.45, hal - st * 0.55, st * 0.8, -0.6 + Math.min(1, s.t / 0.1) * 0.6);
            emoji(spel.traff, s.x, hal - st * 0.4 - s.t * 60, st * 0.7, 0, 1 + s.t);
          }
        } else if (s.traffad) {
          emoji(s.fel ? "😅" : spel.traff, s.x, s.y - s.t * 60, st, 0, 1 + s.t);
        } else {
          const y = s.y + (1 - sk) * st * 0.4;
          if (spel.bubbla) pratbubbla(s.x, y, st * 0.75 * sk, s.fel);
          emoji(s.fel ? spel.fel : spel.sak, s.x, y, st * (spel.bubbla ? 0.8 : 1), Math.sin(sek * 8 + s.x) * 0.08, sk);
        }
      }
    } else if (spel.typ === "fanga") {
      for (const s of saker) {
        emoji(s.fel ? spel.fel : s.bonus ? "🌟" : spel.sak, s.x * W, s.y * H, st * (s.bonus ? 0.9 : s.fel ? 0.95 : 0.8), Math.sin(s.rot) * 0.3);
      }
      const ky = 0.86 * H + st * 0.25;
      if (spel.flyg) {
        // Lågan under raketen
        c.fillStyle = "rgba(255,160,60,.85)";
        c.beginPath(); c.ellipse(korgX * W + sx, ky + st * 0.75, st * 0.16, st * (0.3 + Math.sin(sek * 30) * 0.06), 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "rgba(255,240,150,.9)";
        c.beginPath(); c.ellipse(korgX * W + sx, ky + st * 0.65, st * 0.08, st * 0.16, 0, 0, Math.PI * 2); c.fill();
        emoji(spel.korg, korgX * W + sx, ky, st * 1.3, -Math.PI / 4);
      } else {
        emoji(spel.korg, korgX * W + sx, ky, st * 1.4);
      }
      // En liten pil som visar att man ska dra
      if (tid < 2.5) {
        c.globalAlpha = 1 - tid / 2.5;
        emoji("👈 👉", korgX * W, 0.86 * H - st * 0.9, st * 0.6);
        c.globalAlpha = 1;
      }
    } else if (spel.typ === "slain") {
      ritaSlain(sek, sx);
    } else if (spel.typ === "baka") {
      ritaBaka(sek);
    }
    for (const gn of gnistor) {
      c.globalAlpha = 1 - gn.t / 0.7;
      c.fillStyle = gn.farg;
      c.fillRect(gn.x - 4, gn.y - 4, 8, 8);
    }
    c.globalAlpha = 1;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    for (const x of texter) {
      c.font = `900 ${x.stor ? 44 : 32}px ui-rounded, system-ui, sans-serif`;
      c.globalAlpha = 1 - x.t / 0.9;
      c.lineWidth = 5;
      c.strokeStyle = "#2b1d0e";
      c.fillStyle = "#ffe680";
      c.strokeText(x.text, x.x, x.y - x.t * 60);
      c.fillText(x.text, x.x, x.y - x.t * 60);
    }
    c.globalAlpha = 1;
  }

  function pratbubbla(x, y, r, snall) {
    if (r <= 0) return;
    c.fillStyle = snall ? "#e8f6ff" : "#fff";
    c.strokeStyle = snall ? "#6ab0e0" : "#ff5a4a";
    c.lineWidth = 4;
    c.beginPath(); c.ellipse(x, y, r * 1.15, r, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - r * 0.3, y + r * 0.85); c.lineTo(x - r * 0.75, y + r * 1.35); c.lineTo(x + r * 0.05, y + r * 0.95); c.closePath(); c.fill();
  }

  function ritaSlain(sek, sx) {
    const L = slainLage();
    // Bordet
    c.fillStyle = "rgba(60,30,10,.55)";
    c.fillRect(-X0, L.cy + L.st * 0.45, B, L.st * 0.25);   // bandet går över hela skärmen
    // Paketet (glider in från vänster och ut till höger)
    if (paket) {
      const x = L.cx + sx - (1 - paket.in) * W * 0.7 + paket.ut * W * 0.7;
      const b = L.st, h = L.st * 0.78, top = L.cy + L.st * 0.45 - h;
      if (paket.steg === 0) {
        emoji(paket.leksak, x, L.cy + L.st * 0.05, L.st * 0.85, Math.sin(sek * 3) * 0.06);
      } else {
        c.fillStyle = paket.papper[0];
        rundRekt(x - b / 2, top, b, h, 12);
        // Mönster på papperet
        c.fillStyle = paket.papper[1];
        c.globalAlpha = 0.5;
        for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) {
          c.beginPath(); c.arc(x - b / 2 + b * (i + 0.5) / 4, top + h * (k + 0.5) / 3, b * 0.035, 0, Math.PI * 2); c.fill();
        }
        c.globalAlpha = 1;
        if (gjort(1)) {
          c.fillStyle = "#ffd23f";
          c.fillRect(x - b * 0.06, top, b * 0.12, h);
          c.fillRect(x - b / 2, top + h * 0.44, b, b * 0.12);
        }
        if (gjort(2)) emoji("🏷️", x + b * 0.32, top + h * 0.72, b * 0.3, -0.3);
        if (gjort(3)) emoji("🎀", x, top - b * 0.08, b * 0.5);
      }
    }
    // Lappen som visar vad paketet behöver
    if (paket) {
      const n = paket.recept.length, ruta = Math.min(64, W / 7), lb = n * ruta + 24;
      c.fillStyle = "#fff8ec";
      rundRekt(L.cx - lb / 2, L.lappY - ruta / 2 - 10, lb, ruta + 20, 16);
      paket.recept.forEach((id, i) => {
        const x = L.cx - lb / 2 + 12 + ruta * (i + 0.5);
        if (i === paket.steg) {
          c.fillStyle = "#ffd23f";
          c.beginPath(); c.arc(x, L.lappY, ruta * (0.46 + Math.sin(sek * 6) * 0.03), 0, Math.PI * 2); c.fill();
        }
        c.globalAlpha = i < paket.steg ? 0.35 : 1;
        emoji(INSLAG[id].ikon, x, L.lappY, ruta * 0.62);
        c.globalAlpha = 1;
        if (i < paket.steg) emoji("✔️", x + ruta * 0.22, L.lappY + ruta * 0.2, ruta * 0.36);
      });
    }
    // Knapparna
    const tips = paket && korning && paket.in >= 1 && !paket.ut && tid - senastTryck > 2.5 ? paket.recept[paket.steg] : -1;
    INSLAG.forEach((s, i) => {
      const x = L.knappX(i), y = L.knappY;
      if (i === tips) {
        c.fillStyle = `rgba(255,230,128,${0.4 + Math.sin(sek * 8) * 0.3})`;
        c.beginPath(); c.arc(x, y, L.r * 1.3, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = "rgba(0,0,0,.3)";
      c.beginPath(); c.arc(x, y + 6, L.r, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#fff8ec";
      c.beginPath(); c.arc(x, y, L.r, 0, Math.PI * 2); c.fill();
      emoji(s.ikon, x, y, L.r * 1.15);
    });
  }

  // En pepparkaksgubbe i en viss färg
  function pepparkaksgubbe(x, y, st, farg, glasyr) {
    c.fillStyle = farg;
    const r = st * 0.17;
    c.beginPath(); c.arc(x, y - st * 0.3, r, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(x, y + st * 0.02, st * 0.2, st * 0.22, 0, 0, Math.PI * 2); c.fill();
    for (const sida of [-1, 1]) {
      c.beginPath(); c.ellipse(x + sida * st * 0.27, y - st * 0.06, st * 0.15, st * 0.075, sida * -0.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(x + sida * st * 0.13, y + st * 0.28, st * 0.08, st * 0.15, sida * 0.35, 0, Math.PI * 2); c.fill();
    }
    if (glasyr) {
      c.fillStyle = "#fff";
      c.beginPath(); c.arc(x - r * 0.38, y - st * 0.33, st * 0.025, 0, Math.PI * 2); c.arc(x + r * 0.38, y - st * 0.33, st * 0.025, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "#fff";
      c.lineWidth = st * 0.02;
      c.beginPath(); c.arc(x, y - st * 0.28, r * 0.45, 0.3, Math.PI - 0.3); c.stroke();
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, y - st * 0.06 + i * st * 0.09, st * 0.025, 0, Math.PI * 2); c.fill(); }
    }
  }

  function blanda(a, b, f) {
    const h = (s, i) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
    f = Math.max(0, Math.min(1, f));
    return `rgb(${[0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * f)).join(",")})`;
  }

  function kakFarg(p) {
    if (p < 0.72) return blanda("#f2dcb0", "#d9902e", p / 0.72);
    if (p < 1.22) return blanda("#d9902e", "#b8681e", (p - 0.72) / 0.5);
    return blanda("#9a5a22", "#231610", (p - 1.22) / 0.5);
  }

  function ritaBaka(sek) {
    // Plåten
    if (!kakor.length) return;
    const xs = kakor.map((k) => k.x), ys = kakor.map((k) => k.y), st0 = kakor[0].st;
    const x0 = Math.min(...xs) - st0 * 0.75, x1 = Math.max(...xs) + st0 * 0.75;
    const y0 = Math.min(...ys) - st0 * 0.7, y1 = Math.max(...ys) + st0 * 0.7;
    c.fillStyle = "#4a4f5a";
    rundRekt(x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20, 22);
    c.fillStyle = "#707784";
    rundRekt(x0, y0, x1 - x0, y1 - y0, 16);
    for (const k of kakor) {
      if (k.vantar > 0) continue;
      const p = kakFas(k);
      let x = k.x, y = k.y, sk = 1, alfa = 1;
      if (k.ut > 0) {
        if (k.bra) { y -= k.ut * H * 0.35; sk = 1 - k.ut * 0.4; } else { alfa = 1 - k.ut; }
      }
      c.globalAlpha = alfa;
      // Glitter när den är perfekt
      if (!k.ut && p >= 0.72 && p <= 1.22) {
        c.fillStyle = `rgba(255,230,128,${0.35 + Math.sin(sek * 10 + k.x) * 0.2})`;
        c.beginPath(); c.arc(x, y, k.st * 0.55, 0, Math.PI * 2); c.fill();
        for (let i = 0; i < 3; i++) {
          const v = sek * 2 + i * 2.1 + k.x;
          emoji("✨", x + Math.cos(v) * k.st * 0.45, y + Math.sin(v) * k.st * 0.45, k.st * 0.2);
        }
      }
      pepparkaksgubbe(x, y, k.st * sk, kakFarg(p), p < 1.5);
      // Rök när den håller på att bli bränd
      if (!k.ut && p > 1.25) {
        c.fillStyle = "rgba(80,80,80,.45)";
        for (let i = 0; i < 3; i++) {
          const ry = (sek * 40 + i * 20) % 60;
          c.beginPath(); c.arc(x + Math.sin(sek * 3 + i) * 10, y - k.st * 0.5 - ry, 8 + ry * 0.2, 0, Math.PI * 2); c.fill();
        }
      }
      c.globalAlpha = 1;
    }
  }

  function rundRekt(x, y, b, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + b, y, x + b, y + h, r);
    c.arcTo(x + b, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + b, y, r);
    c.closePath();
    c.fill();
  }

  function stjarnorFor(p) {
    if (p >= INSTALLNINGAR.treStjarnor[spel.typ]) return 3;
    if (p >= INSTALLNINGAR.tvaStjarnor[spel.typ]) return 2;
    return 1;
  }

  function avsluta() {
    if (!korning) return;
    korning = false;
    const s = stjarnorFor(poang);
    const text_ = val.klar(s);
    if (val.ljud.klar) val.ljud.klar();
    slutRuta.querySelector(".stjarnrad").innerHTML = [1, 2, 3].map((i) => `<span class="${i <= s ? "pa" : ""}" style="animation-delay:${i * 0.25}s">⭐</span>`).join("");
    slutRuta.querySelector("h2").textContent = SLUT[s];
    slutRuta.querySelector(".hjalp").innerHTML = text_;
    slutRuta.hidden = false;
  }

  function stang() {
    el.hidden = true;
    api.igang = false;
    if (val.stangd) val.stangd();
  }

  const api = {
    SPEL,
    SLUT,
    igang: false,
    starta(vaning, installningar) {
      spel = SPEL[vaning];
      val = installningar;
      if (!el) bygg();
      el.hidden = false;
      api.igang = true;
      korning = false;
      tid = 0; poang = 0; saker = []; gnistor = []; texter = []; skak = 0;
      korgX = korgMal = 0.5; nastaSak = 0.3; paket = null; kakor = [];
      storlek();
      if (spel.typ === "slain") { nyttPaket(); paket.in = 1; }
      if (spel.typ === "baka") placeraKakor();
      titelEl.textContent = spel.ikon + " " + spel.titel;
      startRuta.querySelector(".storikon").textContent = spel.ikon;
      startRuta.querySelector("h2").textContent = spel.titel;
      startRuta.querySelector(".hjalp").textContent = spel.hjalp;
      startRuta.hidden = false;
      slutRuta.hidden = true;
      poangEl.textContent = "0 ⭐";
      tidEl.style.width = "100%";
      forra = performance.now();
      cancelAnimationFrame(bildruta);
      bildruta = requestAnimationFrame(steg);
    },
  };
  return api;
})();
