// =====================================================================
//  TOMTENS VERKSTAD AB – ett jobb på varje våning
//
//  Varje våning har ett eget litet jobb (ungefär 15 sekunder). Det finns
//  tre sorters spel som klär ut sig på olika sätt:
//    "knacka"  – tryck på det som dyker upp (spikar, renar, buggar)
//    "fanga"   – dra korgen och fånga det som faller (garn, paket, idéer)
//    "tajming" – tryck när pilen är i det gröna (rosett, pepparkakor ...)
//  Man får alltid minst en stjärna, och fler om det går bra.
//
//  Används från game.js:
//    Jobb.starta(vaning, { ljud: { traff, miss, klar }, klar: (stjarnor) => ... })
//    Jobb.SPEL[vaning] = { ikon, titel, ... }
//    Jobb.igang  – true medan ett jobb pågår
// =====================================================================

const Jobb = (function () {
  const INSTALLNINGAR = {
    sekunder: 15,          // så länge knacka och fanga håller på
    rundor: 5,             // så många försök i tajming
    treStjarnor: { knacka: 12, fanga: 12, tajming: 5 },
    tvaStjarnor: { knacka: 7, fanga: 7, tajming: 3 },
  };

  // Ett spel per våning (samma ordning som våningarna)
  const SPEL = [
    { typ: "knacka", ikon: "🔨", sak: "🔩", traff: "✨", farg: ["#8a5a34", "#4a2a14"],
      titel: t("Hamra i spikarna!", "Hammer the nails!"), hjalp: t("Tryck på spikarna innan de åker ner igen.", "Tap the nails before they pop back down.") },
    { typ: "tajming", ikon: "🎀", sak: "🎁", traff: "🎀", miss: "🧻", farg: ["#c0306a", "#5a1030"],
      titel: t("Knyt rosetten!", "Tie the bow!"), hjalp: t("Tryck när pilen är i det gröna.", "Tap when the arrow is in the green.") },
    { typ: "tajming", ikon: "🍪", sak: "🍪", traff: "😋", miss: "🔥", farg: ["#c9762a", "#5a2a0a"],
      titel: t("Lagom bruna pepparkakor!", "Perfect gingerbread!"), hjalp: t("Ta ut kakorna när pilen är i det gröna. Inte för tidigt, inte för sent!", "Take the cookies out when the arrow is in the green. Not too early, not too late!") },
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
    { typ: "tajming", ikon: "🎙️", sak: "🎙️", traff: "🎵", miss: "🙊", farg: ["#5a2a6a", "#200a2a"],
      titel: t("Sänd i rätt sekund!", "Go live on time!"), hjalp: t("Tryck när pilen är i det gröna, så börjar podden.", "Tap when the arrow is in the green to start the podcast.") },
    { typ: "tajming", ikon: "🚀", sak: "🚀", traff: "🌟", miss: "💨", farg: ["#1b2a5a", "#05081a"],
      titel: t("Skjut upp raketen!", "Launch the rocket!"), hjalp: t("Tryck när pilen är i det gröna så åker klapparna till Mars.", "Tap when the arrow is in the green to send the presents to Mars.") },
  ];

  // Det Tomten säger när jobbet är klart (1, 2 eller 3 stjärnor)
  const SLUT = [null, t("Tack för hjälpen!", "Thanks for helping!"), t("Bra jobbat!", "Well done!"), t("Fantastiskt!", "Amazing!")];

  let el, canvas, c, startRuta, slutRuta, poangEl, tidEl, titelEl;
  let W = 0, H = 0, dpr = 1;
  let spel = null, val = null, korning = false, tid = 0, poang = 0, forra = 0;
  let saker = [], gnistor = [], texter = [];
  let korgX = 0.5, korgMal = 0.5, nastaSak = 0;
  let runda = 0, pil = 0, pilFart = 1, zon = { fran: 0.4, till: 0.6 }, vantar = 0, reaktion = null;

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

  function storlek() {
    if (!el) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }

  // Storleken på sakerna (i pixlar) så att de går att trycka på även på en telefon
  function sakStorlek() {
    return Math.max(54, Math.min(W, H) * 0.13);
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

  // ---------- Styrning ----------
  function ner(e) {
    if (!korning) return;
    if (spel.typ === "fanga") { korgMal = e.clientX / W; return; }
    if (spel.typ === "knacka") {
      const r = sakStorlek() * 0.75;
      for (const s of saker) {
        if (s.traffad || s.borta) continue;
        if (Math.hypot(e.clientX - s.x, e.clientY - s.y) < r) {
          s.traffad = true;
          s.t = 0;
          poang++;
          gnista(s.x, s.y);
          texter.push({ x: s.x, y: s.y - 30, text: "+1", t: 0 });
          if (val.ljud.traff) val.ljud.traff();
          return;
        }
      }
      return;
    }
    if (spel.typ === "tajming" && vantar <= 0) {
      const mitt = (zon.fran + zon.till) / 2, halv = (zon.till - zon.fran) / 2;
      const avst = Math.abs(pil - mitt);
      if (avst <= halv) {
        poang++;
        reaktion = { text: avst < halv * 0.35 ? t("Perfekt!", "Perfect!") : t("Bra!", "Good!"), bild: spel.traff, bra: true, t: 0 };
        gnista(W / 2, H * 0.4);
        if (val.ljud.traff) val.ljud.traff();
      } else {
        reaktion = { text: pil < zon.fran ? t("För tidigt!", "Too early!") : t("För sent!", "Too late!"), bild: spel.miss, bra: false, t: 0 };
        if (val.ljud.miss) val.ljud.miss();
      }
      vantar = 1;
    }
  }
  function flytta(e) {
    if (korning && spel.typ === "fanga" && (e.buttons || e.pointerType === "touch")) korgMal = e.clientX / W;
  }

  function nyRunda() {
    runda++;
    const bredd = Math.max(0.1, 0.3 * Math.pow(0.85, runda - 1));
    const fran = 0.1 + Math.random() * (0.8 - bredd);
    zon = { fran, till: fran + bredd };
    pil = 0;
    pilFart = 0.42 + runda * 0.12;
    reaktion = null;
  }

  // ---------- Varje bildruta ----------
  function steg(nu) {
    if (!el || el.hidden) return;
    const dt = Math.min(0.05, (nu - forra) / 1000 || 0);
    forra = nu;
    if (korning) uppdatera(dt);
    rita(nu / 1000);
    requestAnimationFrame(steg);
  }

  function uppdatera(dt) {
    tid += dt;
    if (spel.typ === "knacka") {
      nastaSak -= dt;
      const liv = Math.max(0.8, 1.4 - tid * 0.04);
      if (nastaSak <= 0 && tid < INSTALLNINGAR.sekunder - 0.6) {
        const lediga = platser().filter((p) => !saker.some((s) => !s.borta && Math.abs(s.x - p.x) < 2 && Math.abs(s.y - p.y) < 2));
        if (lediga.length) {
          const p = lediga[Math.floor(Math.random() * lediga.length)];
          saker.push({ x: p.x, y: p.y, t: 0, liv, traffad: false, borta: false });
        }
        nastaSak = Math.max(0.35, 0.75 - tid * 0.025);
      }
      for (const s of saker) {
        s.t += dt;
        if (s.traffad ? s.t > 0.4 : s.t > s.liv) s.borta = true;
      }
      saker = saker.filter((s) => !s.borta);
      if (tid >= INSTALLNINGAR.sekunder) avsluta();
    } else if (spel.typ === "fanga") {
      korgX += (korgMal - korgX) * Math.min(1, dt * 12);
      nastaSak -= dt;
      if (nastaSak <= 0 && tid < INSTALLNINGAR.sekunder - 1) {
        const bonus = Math.random() < 0.08;
        saker.push({ x: 0.08 + Math.random() * 0.84, y: -0.05, v: 0.32 + tid * 0.012 + Math.random() * 0.12, bonus, rot: Math.random() * 6 });
        nastaSak = Math.max(0.32, 0.6 - tid * 0.015);
      }
      const ky = 0.86, bredd = sakStorlek() * 0.9 / W;
      for (const s of saker) {
        const fore = s.y;
        s.y += s.v * dt;
        s.rot += dt * 2;
        if (fore < ky && s.y >= ky && Math.abs(s.x - korgX) < bredd) {
          s.fangad = true;
          const p = s.bonus ? 3 : 1;
          poang += p;
          gnista(s.x * W, ky * H);
          texter.push({ x: s.x * W, y: ky * H - 50, text: "+" + p, t: 0 });
          if (val.ljud.traff) val.ljud.traff();
        }
      }
      saker = saker.filter((s) => !s.fangad && s.y < 1.1);
      if (tid >= INSTALLNINGAR.sekunder) avsluta();
    } else {
      if (vantar > 0) {
        vantar -= dt;
        if (reaktion) reaktion.t += dt;
        if (vantar <= 0) {
          if (runda >= INSTALLNINGAR.rundor) { avsluta(); return; }
          nyRunda();
        }
      } else {
        pil += pilFart * dt;
        if (pil >= 1) { pil = 1; pilFart = -Math.abs(pilFart); }
        if (pil <= 0 && pilFart < 0) { pil = 0; pilFart = Math.abs(pilFart); }
      }
    }
    for (const g of gnistor) { g.x += g.vx * dt; g.y += g.vy * dt; g.vy += 500 * dt; g.t += dt; }
    gnistor = gnistor.filter((g) => g.t < 0.7);
    for (const x of texter) x.t += dt;
    texter = texter.filter((x) => x.t < 0.9);
    poangEl.textContent = (spel.typ === "tajming" ? `${poang} / ${INSTALLNINGAR.rundor}` : poang) + " ⭐";
    const kvar = spel.typ === "tajming" ? 1 - (runda - (vantar > 0 ? 0 : 1)) / INSTALLNINGAR.rundor : 1 - tid / INSTALLNINGAR.sekunder;
    tidEl.style.width = Math.max(0, kvar * 100) + "%";
  }

  function gnista(x, y) {
    const farger = ["#ffe680", "#fff", "#ff8a8a", "#8ae0ff", "#9cff8a"];
    for (let i = 0; i < 16; i++) {
      const v = Math.random() * Math.PI * 2, f = 120 + Math.random() * 200;
      gnistor.push({ x, y, vx: Math.cos(v) * f, vy: Math.sin(v) * f - 150, t: 0, farg: farger[i % farger.length] });
    }
  }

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

  function rita(sek) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, spel.farg[0]);
    g.addColorStop(1, spel.farg[1]);
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    // Lite mönster i bakgrunden
    c.globalAlpha = 0.07;
    for (let i = 0; i < 14; i++) emoji(spel.ikon, ((i * 197) % W), ((i * 131) % H), 60, i);
    c.globalAlpha = 1;
    const st = sakStorlek();

    if (spel.typ === "knacka") {
      for (const p of platser()) {
        c.fillStyle = "rgba(0,0,0,.35)";
        c.beginPath(); c.ellipse(p.x, p.y + st * 0.42, st * 0.62, st * 0.2, 0, 0, Math.PI * 2); c.fill();
      }
      for (const s of saker) {
        const upp = Math.min(1, s.t / 0.12);
        const ner_ = s.traffad ? 1 : Math.min(1, (s.liv - s.t) / 0.12);
        const sk = Math.max(0, Math.min(upp, ner_));
        if (s.traffad) {
          emoji(spel.traff, s.x, s.y - s.t * 60, st, 0, 1 + s.t);
        } else {
          emoji(spel.sak, s.x, s.y + (1 - sk) * st * 0.4, st, Math.sin(sek * 8 + s.x) * 0.08, sk);
        }
      }
    } else if (spel.typ === "fanga") {
      for (const s of saker) {
        emoji(s.bonus ? "⭐" : spel.sak, s.x * W, s.y * H, st * (s.bonus ? 0.9 : 0.8), Math.sin(s.rot) * 0.3);
      }
      emoji(spel.korg, korgX * W, 0.86 * H + st * 0.25, st * 1.4);
      // En liten pil som visar att man ska dra
      if (tid < 2.5) {
        c.globalAlpha = 1 - tid / 2.5;
        emoji("👈 👉", korgX * W, 0.86 * H - st * 0.9, st * 0.6);
        c.globalAlpha = 1;
      }
    } else {
      const bx = W * 0.1, bb = W * 0.8, by = H * 0.68, bh = Math.max(34, H * 0.06);
      // Den stora saken
      let bild = spel.sak, sk = 1 + Math.sin(sek * 4) * 0.03, y = H * 0.4;
      if (reaktion) {
        bild = reaktion.bild;
        sk = 1 + Math.min(0.3, reaktion.t);
        if (reaktion.bra && spel.ikon === "🚀") y -= reaktion.t * H * 0.3;
      }
      emoji(bild, W / 2, y, Math.min(W, H) * 0.28, 0, sk);
      if (reaktion) {
        c.font = `900 ${Math.round(Math.min(W, H) * 0.07)}px ui-rounded, system-ui, sans-serif`;
        c.textAlign = "center";
        c.lineWidth = 6;
        c.strokeStyle = "#2b1d0e";
        c.fillStyle = reaktion.bra ? "#ffe680" : "#fff";
        c.strokeText(reaktion.text, W / 2, H * 0.58);
        c.fillText(reaktion.text, W / 2, H * 0.58);
      }
      // Stapeln med den gröna zonen
      c.fillStyle = "rgba(0,0,0,.45)";
      rundRekt(bx - 6, by - 6, bb + 12, bh + 12, (bh + 12) / 2);
      c.fillStyle = "#e9e1d4";
      rundRekt(bx, by, bb, bh, bh / 2);
      c.fillStyle = "#56c25a";
      rundRekt(bx + bb * zon.fran, by, bb * (zon.till - zon.fran), bh, 8);
      c.fillStyle = "#9cff8a";
      const mitt = (zon.fran + zon.till) / 2, halv = (zon.till - zon.fran) / 2 * 0.35;
      rundRekt(bx + bb * (mitt - halv), by, bb * halv * 2, bh, 6);
      // Pilen
      const px = bx + bb * pil;
      c.fillStyle = "#ff4a3a";
      c.strokeStyle = "#fff";
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(px, by - 4); c.lineTo(px - 18, by - 34); c.lineTo(px + 18, by - 34); c.closePath(); c.fill(); c.stroke();
      c.fillRect(px - 3, by, 6, bh);
      // Rundorna
      for (let i = 0; i < INSTALLNINGAR.rundor; i++) {
        c.fillStyle = i < runda - (vantar > 0 ? 0 : 1) ? "#ffd23f" : "rgba(255,255,255,.3)";
        c.beginPath(); c.arc(W / 2 + (i - 2) * 34, by + bh + 40, 11, 0, Math.PI * 2); c.fill();
      }
      if (korning && vantar <= 0) {
        c.globalAlpha = 0.6 + Math.sin(sek * 6) * 0.3;
        c.font = `900 ${Math.round(Math.min(W, H) * 0.05)}px ui-rounded, system-ui, sans-serif`;
        c.fillStyle = "#fff";
        c.textAlign = "center";
        c.fillText(t("Tryck var som helst!", "Tap anywhere!"), W / 2, by + bh + 90);
        c.globalAlpha = 1;
      }
    }
    for (const gn of gnistor) {
      c.globalAlpha = 1 - gn.t / 0.7;
      c.fillStyle = gn.farg;
      c.fillRect(gn.x - 4, gn.y - 4, 8, 8);
    }
    c.globalAlpha = 1;
    c.font = "900 32px ui-rounded, system-ui, sans-serif";
    c.textAlign = "center";
    for (const x of texter) {
      c.globalAlpha = 1 - x.t / 0.9;
      c.lineWidth = 5;
      c.strokeStyle = "#2b1d0e";
      c.fillStyle = "#ffe680";
      c.strokeText(x.text, x.x, x.y - x.t * 60);
      c.fillText(x.text, x.x, x.y - x.t * 60);
    }
    c.globalAlpha = 1;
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
    korning = false;
    vantar = 1;   // så att sista rundan syns som klar
    const s = stjarnorFor(poang);
    const text = val.klar(s);
    if (val.ljud.klar) val.ljud.klar();
    slutRuta.querySelector(".stjarnrad").innerHTML = [1, 2, 3].map((i) => `<span class="${i <= s ? "pa" : ""}" style="animation-delay:${i * 0.25}s">⭐</span>`).join("");
    slutRuta.querySelector("h2").textContent = SLUT[s];
    slutRuta.querySelector(".hjalp").innerHTML = text;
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
      storlek();
      korning = false;
      tid = 0; poang = 0; saker = []; gnistor = []; texter = [];
      korgX = korgMal = 0.5; nastaSak = 0.3; runda = 0; vantar = 0; reaktion = null;
      if (spel.typ === "tajming") nyRunda();
      titelEl.textContent = spel.ikon + " " + spel.titel;
      startRuta.querySelector(".storikon").textContent = spel.ikon;
      startRuta.querySelector("h2").textContent = spel.titel;
      startRuta.querySelector(".hjalp").textContent = spel.hjalp;
      startRuta.hidden = false;
      slutRuta.hidden = true;
      poangEl.textContent = "0 ⭐";
      tidEl.style.width = "100%";
      forra = performance.now();
      requestAnimationFrame(steg);
    },
  };
  return api;
})();
