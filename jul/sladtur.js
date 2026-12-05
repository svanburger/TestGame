// =====================================================================
//  TOMTENS VERKSTAD AB – slädturen på julafton
//
//  När julmålet är nått flyger man släden själv över hustaken.
//  Dra släden upp och ner. Tryck för att släppa en klapp: hamnar den i
//  skorstenen blir det en träff. Flyg igenom guldstjärnorna för extra ⭐.
//  Man förlorar aldrig något: varje träff ger bara mer.
//
//  Används från game.js:
//    Sladtur.starta({ ljud: { slapp, traff, stjarna, miss }, klar: (resultat) => ... })
//    resultat = { traffar, hus, guldstjarnor }
// =====================================================================

const Sladtur = (function () {
  const INSTALLNINGAR = {
    hus: 28,             // så många hus man flyger över
    fart: 230,           // hur fort husen åker förbi (enheter i sekunden, skärmen är 600 enheter hög)
    tyngd: 900,          // hur fort klapparna faller
    skorsten: 30,        // hur bred skorstenen räknas (lite bredare än den ser ut)
    guldstjarnor: 6,     // stjärnor att flyga igenom
    mellanSlapp: 0.22,   // sekunder mellan två klappar
  };

  const HUSFARGER = ["#b5443a", "#3f6fa8", "#c9a24a", "#4e8a5a", "#8a5aa0", "#d07a3a", "#5a7a8a"];
  let el, canvas, c, slade, poangEl, startRuta;
  let W = 0, H = 0, u = 1, dpr = 1;
  let hus = [], klappar = [], gnistor = [], texter = [], stjarnor = [], flingor = [];
  let varldX = 0, sladY = 0.3, malY = 0.3, tid = 0, senastSlapp = 0, korning = false, slutTid = 0;
  let traffar = 0, guldstjarnor = 0, val = null, forra = 0, pekare = null;

  function bygg() {
    el = document.createElement("div");
    el.id = "sladtur";
    el.innerHTML = `
      <canvas></canvas>
      <svg class="slade" viewBox="-100 -130 420 150" aria-hidden="true">
        <g class="gung">
          <g transform="translate(250 0) scale(.62)"><use href="#ren" x="-60" y="-110" width="130" height="112" style="--nos:#ff4040"/></g>
          <g transform="translate(160 -4) scale(.62)"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g>
          <path d="M 70 -40 L 130 -50 M 70 -40 L 215 -52" stroke="#6b4428" stroke-width="3"/>
          <g transform="translate(-6 -36) scale(.8)"><use href="#nisse" x="-45" y="-112" width="90" height="116" style="--rock:#444c5c;--luva:#d4302c"/></g>
          <use href="#slade" x="-90" y="-80" width="180" height="84"/>
          ${GRAFIK.klapp(-40, -50, 1, 0)}${GRAFIK.klapp(-12, -54, 0.9, 2)}${GRAFIK.klapp(-28, -76, 0.8, 1)}
        </g>
      </svg>
      <div class="sladpoang"><span class="traffar">🎁 0</span><span class="guld">⭐ 0</span></div>
      <div class="sladstart">
        <h2>${t("🛷 Julafton!", "🛷 Christmas Eve!")}</h2>
        <p>${t("Nu är det du som kör släden.", "Now you're driving the sleigh.")}</p>
        <p>👆↕️ ${t("<b>Dra</b> upp och ner för att styra.", "<b>Drag</b> up and down to steer.")}</p>
        <p>👆🎁 ${t("<b>Tryck</b> för att släppa en klapp i skorstenen.", "<b>Tap</b> to drop a present down the chimney.")}</p>
        <p>⭐ ${t("Flyg igenom guldstjärnorna!", "Fly through the gold stars!")}</p>
        <button class="menyknapp" type="button">${t("Kör!", "Go!")}</button>
      </div>`;
    document.body.appendChild(el);
    canvas = el.querySelector("canvas");
    c = canvas.getContext("2d");
    slade = el.querySelector(".slade");
    poangEl = el.querySelector(".sladpoang");
    startRuta = el.querySelector(".sladstart");
    startRuta.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      startRuta.hidden = true;
      korning = true;
    });
    el.addEventListener("pointerdown", ner);
    el.addEventListener("pointermove", flytta);
    el.addEventListener("pointerup", upp);
    el.addEventListener("pointercancel", () => { pekare = null; });
    addEventListener("resize", storlek);
  }

  function storlek() {
    if (!el) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    u = H / 600;
  }

  // ---------- Världen ----------
  function skapaVarld() {
    hus = [];
    let x = 700;
    for (let i = 0; i < INSTALLNINGAR.hus; i++) {
      const bredd = 130 + Math.random() * 90;
      const hojd = 110 + Math.random() * 130;
      hus.push({
        x, bredd, hojd,
        farg: HUSFARGER[i % HUSFARGER.length],
        skorsten: 0.25 + Math.random() * 0.5,   // var på taket skorstenen står (andel av bredden)
        tak: 50 + Math.random() * 30,
        fonster: Math.random() < 0.85,
        traffad: false,
      });
      x += bredd + 60 + Math.random() * 120;
    }
    slutTid = (x + 300) / INSTALLNINGAR.fart;
    stjarnor = [];
    for (let i = 0; i < INSTALLNINGAR.guldstjarnor; i++) {
      stjarnor.push({ x: 1100 + (i + 0.5) * (x - 1100) / INSTALLNINGAR.guldstjarnor, y: 80 + Math.random() * 200, tagen: false });
    }
    flingor = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, v: 0.03 + Math.random() * 0.06 }));
    klappar = []; gnistor = []; texter = [];
    varldX = 0; tid = 0; traffar = 0; guldstjarnor = 0; sladY = malY = 200; senastSlapp = 0;
  }

  // Var skorstenens mitt och topp är (i världen)
  function skorsten(h) {
    const takTopp = 600 - 60 - h.hojd - h.tak;
    const mx = h.x + h.bredd * h.skorsten;
    // taket lutar: räkna ut takets höjd där skorstenen står
    const fran = Math.abs(h.skorsten - 0.5) * 2;
    const takY = takTopp + fran * h.tak;
    return { x: mx, topp: takY - 34, takY };
  }

  // ---------- Styrning ----------
  function ner(e) {
    if (!korning) return;
    pekare = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), flyttat: false, startY: malY };
  }
  function flytta(e) {
    if (!pekare || e.pointerId !== pekare.id) return;
    const dy = e.clientY - pekare.y;
    if (Math.abs(dy) > 8 || Math.abs(e.clientX - pekare.x) > 8) pekare.flyttat = true;
    if (pekare.flyttat) malY = Math.max(60, Math.min(330, pekare.startY + dy / u));
  }
  function upp(e) {
    if (!pekare || e.pointerId !== pekare.id) return;
    if (!pekare.flyttat) slapp();
    pekare = null;
  }

  function slapp() {
    if (tid - senastSlapp < INSTALLNINGAR.mellanSlapp) return;
    senastSlapp = tid;
    klappar.push({ x: varldX + slx(), y: sladY + 10, vy: 60, nr: Math.floor(Math.random() * 6), rot: 0 });
    if (val.ljud.slapp) val.ljud.slapp();
  }

  // Slädens plats på skärmen (i enheter)
  function slx() {
    return Math.min(W / u * 0.28, 300);
  }

  // ---------- Varje bildruta ----------
  function steg(nu) {
    if (!el || el.hidden) return;
    const dt = Math.min(0.05, (nu - forra) / 1000 || 0);
    forra = nu;
    if (korning) {
      tid += dt;
      varldX += INSTALLNINGAR.fart * dt;
      sladY += (malY - sladY) * Math.min(1, dt * 8);
      uppdatera(dt);
      if (tid > slutTid) avsluta();
    }
    rita();
    requestAnimationFrame(steg);
  }

  function uppdatera(dt) {
    const sx = varldX + slx();
    for (const k of klappar) {
      if (k.klar) continue;
      k.vy += INSTALLNINGAR.tyngd * dt;
      k.y += k.vy * dt;
      k.rot += dt * 4;
      for (const h of hus) {
        if (k.x < h.x - 40 || k.x > h.x + h.bredd + 40) continue;
        const s = skorsten(h);
        if (Math.abs(k.x - s.x) < INSTALLNINGAR.skorsten && k.y >= s.topp && k.y < s.topp + 30) {
          k.klar = true;
          traffar++;
          if (!h.traffad) h.traffad = true;
          gnista(s.x, s.topp, ["#ffe680", "#fff", "#ff8a8a", "#8ae0ff"]);
          texter.push({ x: s.x, y: s.topp - 20, text: Math.random() < 0.3 ? valj(TACK) : "+1", t: 0 });
          if (val.ljud.traff) val.ljud.traff();
          break;
        }
        // Landade på taket eller huset
        if (k.x > h.x && k.x < h.x + h.bredd) {
          const takTopp = 600 - 60 - h.hojd - h.tak;
          const rel = (k.x - h.x) / h.bredd;
          const takY = takTopp + Math.abs(rel - 0.5) * 2 * h.tak;
          if (k.y > takY) {
            k.klar = true;
            gnista(k.x, takY, ["#fff", "#dfe8f5"]);
            if (val.ljud.miss) val.ljud.miss();
          }
        }
      }
      if (k.y > 540 && !k.klar) {
        k.klar = true;
        gnista(k.x, 540, ["#fff"]);
      }
    }
    klappar = klappar.filter((k) => !k.klar && k.x > varldX - 100);
    for (const s of stjarnor) {
      if (s.tagen) continue;
      if (Math.abs(s.x - sx) < 60 && Math.abs(s.y - sladY + 20) < 50) {
        s.tagen = true;
        guldstjarnor++;
        gnista(s.x, s.y, ["#ffe680", "#ffd23f", "#fff"], 30);
        texter.push({ x: s.x, y: s.y - 30, text: "⭐ +1", t: 0 });
        if (val.ljud.stjarna) val.ljud.stjarna();
      }
    }
    for (const g of gnistor) { g.x += g.vx * dt; g.y += g.vy * dt; g.vy += 300 * dt; g.t += dt; }
    gnistor = gnistor.filter((g) => g.t < 0.8);
    for (const x of texter) x.t += dt;
    texter = texter.filter((x) => x.t < 1.2);
    poangEl.querySelector(".traffar").textContent = "🎁 " + traffar;
    poangEl.querySelector(".guld").textContent = "⭐ " + guldstjarnor;
  }

  function gnista(x, y, farger, antal = 18) {
    for (let i = 0; i < antal; i++) {
      const v = Math.random() * Math.PI * 2, f = 80 + Math.random() * 160;
      gnistor.push({ x, y, vx: Math.cos(v) * f, vy: Math.sin(v) * f - 120, t: 0, farg: farger[i % farger.length] });
    }
  }

  // ---------- Ritar ----------
  function rita() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0b1633");
    g.addColorStop(1, "#2c4478");
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.setTransform(dpr * u, 0, 0, dpr * u, 0, 0);
    const bredd = W / u;
    // Månen och stjärnorna
    c.fillStyle = "#f4ecc8";
    c.beginPath(); c.arc(bredd - 120, 90, 40, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1b2a4a";
    c.beginPath(); c.arc(bredd - 104, 80, 36, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(255,255,255,.8)";
    for (let i = 0; i < 40; i++) {
      const x = ((i * 137 - varldX * 0.05) % bredd + bredd) % bredd;
      c.fillRect(x, (i * 53) % 300, 2, 2);
    }
    // Kullar långt bort
    c.fillStyle = "#1d2c50";
    c.beginPath(); c.moveTo(0, 600);
    for (let x = 0; x <= bredd + 40; x += 40) c.lineTo(x, 470 - Math.sin((x + varldX * 0.3) / 160) * 40);
    c.lineTo(bredd + 40, 600); c.fill();
    // Husen
    c.save();
    c.translate(-varldX, 0);
    for (const h of hus) {
      if (h.x + h.bredd < varldX - 50 || h.x > varldX + bredd + 50) continue;
      ritaHus(h);
    }
    // Guldstjärnorna
    for (const s of stjarnor) {
      if (s.tagen || s.x < varldX - 50 || s.x > varldX + bredd + 50) continue;
      ritaStjarna(s.x, s.y + Math.sin(tid * 3 + s.x) * 8, 24);
    }
    // Klapparna som faller
    for (const k of klappar) ritaKlapp(k.x, k.y, k.rot, k.nr);
    for (const gn of gnistor) {
      c.globalAlpha = 1 - gn.t / 0.8;
      c.fillStyle = gn.farg;
      c.fillRect(gn.x - 3, gn.y - 3, 6, 6);
    }
    c.globalAlpha = 1;
    c.font = "900 28px ui-rounded, system-ui, sans-serif";
    c.textAlign = "center";
    for (const x of texter) {
      c.globalAlpha = 1 - x.t / 1.2;
      c.fillStyle = "#ffe680";
      c.strokeStyle = "#3a2200";
      c.lineWidth = 5;
      c.strokeText(x.text, x.x, x.y - x.t * 50);
      c.fillText(x.text, x.x, x.y - x.t * 50);
    }
    c.globalAlpha = 1;
    c.restore();
    // Marken
    c.fillStyle = "#e8f0fa";
    c.fillRect(0, 540, bredd, 60);
    // Linjen som visar var klappen faller
    if (korning) {
      c.setLineDash([6, 10]);
      c.strokeStyle = "rgba(255,255,255,.35)";
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(slx(), sladY + 20); c.lineTo(slx(), 540); c.stroke();
      c.setLineDash([]);
    }
    // Snön
    c.fillStyle = "rgba(255,255,255,.85)";
    for (const f of flingor) {
      f.y += f.v * 0.016;
      f.x -= 0.0015;
      if (f.y > 1) f.y = 0;
      if (f.x < 0) f.x = 1;
      c.beginPath(); c.arc(f.x * bredd, f.y * 600, f.r, 0, Math.PI * 2); c.fill();
    }
    // Släden (SVG ovanpå)
    const sw = 260 * u;
    slade.style.width = sw + "px";
    slade.style.transform = `translate(${slx() * u - sw * 0.25}px, ${(sladY - 70) * u}px)`;
  }

  function ritaHus(h) {
    const golv = 540;
    const topp = golv - h.hojd;
    const s = skorsten(h);
    // Skorstenen (bakom taket)
    c.fillStyle = h.traffad ? "#8a3a2a" : "#7a3a2a";
    c.fillRect(s.x - 18, s.topp, 36, s.takY - s.topp + 10);
    c.fillStyle = "#f4f1ea";
    c.fillRect(s.x - 22, s.topp - 6, 44, 10);
    if (!h.traffad) {
      // En liten pil som visar skorstenen
      c.fillStyle = "rgba(255,230,128,.55)";
      c.beginPath(); c.moveTo(s.x - 9, s.topp - 26); c.lineTo(s.x + 9, s.topp - 26); c.lineTo(s.x, s.topp - 14); c.fill();
    } else {
      // Rök med glitter när den har fått en klapp
      c.fillStyle = "rgba(255,240,180,.5)";
      for (let i = 0; i < 3; i++) {
        c.beginPath(); c.arc(s.x + Math.sin(tid * 2 + i) * 8, s.topp - 14 - i * 16 - (tid * 20 % 16), 8 + i * 3, 0, Math.PI * 2); c.fill();
      }
    }
    // Huset
    c.fillStyle = h.farg;
    c.fillRect(h.x, topp, h.bredd, h.hojd);
    // Taket med snö
    c.fillStyle = "#5a2a22";
    c.beginPath(); c.moveTo(h.x - 12, topp); c.lineTo(h.x + h.bredd / 2, topp - h.tak); c.lineTo(h.x + h.bredd + 12, topp); c.fill();
    c.strokeStyle = "#f4f8ff";
    c.lineWidth = 10;
    c.lineJoin = "round";
    c.beginPath(); c.moveTo(h.x - 12, topp); c.lineTo(h.x + h.bredd / 2, topp - h.tak); c.lineTo(h.x + h.bredd + 12, topp); c.stroke();
    // Fönster och dörr
    c.fillStyle = h.fonster ? "#ffe08a" : "#2b3550";
    const rader = Math.max(1, Math.floor((h.hojd - 50) / 60));
    for (let r = 0; r < rader; r++) {
      for (let k = 0; k < 2; k++) c.fillRect(h.x + h.bredd * (0.2 + k * 0.45), topp + 20 + r * 60, h.bredd * 0.18, 30);
    }
    c.fillStyle = "#3a2212";
    c.fillRect(h.x + h.bredd / 2 - 14, golv - 44, 28, 44);
    // Julslinga
    const farger = ["#ff5a5a", "#ffd23f", "#6ad1ff", "#7ed36a"];
    for (let i = 0; i < 7; i++) {
      c.fillStyle = farger[(i + Math.floor(tid * 3)) % 4];
      c.beginPath(); c.arc(h.x + (i + 0.5) * h.bredd / 7, topp + 6, 4, 0, Math.PI * 2); c.fill();
    }
  }

  function ritaKlapp(x, y, rot, nr) {
    const p = [["#d94141", "#ffd23f"], ["#2f6fd0", "#fff"], ["#2f8f4e", "#ffd23f"], ["#ffd23f", "#d94141"], ["#9a6a9e", "#ffd23f"], ["#2f8f4e", "#fff"]][nr];
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(rot) * 0.4);
    c.fillStyle = p[0];
    c.fillRect(-14, -14, 28, 28);
    c.fillStyle = p[1];
    c.fillRect(-3, -14, 6, 28);
    c.fillRect(-14, -3, 28, 6);
    c.restore();
  }

  function ritaStjarna(x, y, r) {
    c.save();
    c.translate(x, y);
    c.rotate(tid);
    c.fillStyle = "rgba(255,230,128,.35)";
    c.beginPath(); c.arc(0, 0, r * 1.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ffd23f";
    c.strokeStyle = "#fff3a8";
    c.lineWidth = 3;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const v = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
      c.lineTo(Math.cos(v) * rr, Math.sin(v) * rr);
    }
    c.closePath(); c.fill(); c.stroke();
    c.restore();
  }

  const TACK = [t("Tack!", "Thanks!"), t("Hurra!", "Hooray!"), t("God jul!", "Merry Xmas!"), t("Wiii!", "Wheee!")];
  function valj(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

  function avsluta() {
    korning = false;
    const resultat = { traffar, hus: hus.length, guldstjarnor };
    setTimeout(() => {
      el.hidden = true;
      val.klar(resultat);
    }, 600);
  }

  return {
    starta(installningar) {
      val = installningar;
      if (!el) bygg();
      el.hidden = false;
      startRuta.hidden = false;
      korning = false;
      storlek();
      skapaVarld();
      forra = performance.now();
      requestAnimationFrame(steg);
    },
  };
})();
