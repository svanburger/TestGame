// =====================================================================
//  TOMTENS VERKSTAD AB – slädturen
//
//  Varje dag levererar man klapparna själv. Släden flyger av sig själv
//  över hustaken. Tryck när en skorsten är under släden, så faller en
//  klapp ner. Guldskorstenarna ger guldstjärnor. Man förlorar aldrig
//  något: varje träff ger bara mer.
//
//  Banan ser olika ut beroende på vart släden ska (tema): by, stad,
//  strand, oken, nordpol, rymd eller alla (julafton: lite av allt).
//
//  Används från game.js:
//    Sladtur.starta({ ort, tema, dag, ova, ljud: { slapp, traff, stjarna, miss }, klar: (resultat) => ... })
//    resultat = { traffar, hus, guldstjarnor }
// =====================================================================

const Sladtur = (function () {
  const INSTALLNINGAR = {
    hus: 40,             // så många hus man flyger över (ungefär en minut)
    fart: 190,           // hur fort husen åker förbi (enheter i sekunden, banan är 600 enheter hög)
    synligBredd: 500,    // så många enheter som alltid syns i bredd (så att man hinner se skorstenarna på telefon)
    tyngd: 900,          // hur fort klapparna faller
    skorsten: 34,        // hur långt från skorstenens mitt en klapp får landa och ändå räknas
    guldskorstenar: 6,   // skorstenar som ger en guldstjärna
    mellanSlapp: 0.55,   // sekunder mellan två klappar (annars räcker det att trycka hela tiden)
    gung: 26,            // hur mycket släden gungar upp och ner
  };

  // Hur banorna ser ut
  const TEMAN = {
    by: {
      himmel: ["#0b1633", "#2c4478"], mark: "#e8f0fa", bakgrund: "kullar", bakFarg: "#1d2c50",
      hus: ["#b5443a", "#3f6fa8", "#c9a24a", "#4e8a5a", "#8a5aa0", "#d07a3a"], tak: "spets", takFarg: "#5a2a22",
      sno: true, hojd: [110, 230], bredd: [130, 210],
    },
    stad: {
      himmel: ["#120f2e", "#3a2c5e"], mark: "#d8dde8", bakgrund: "skyline", bakFarg: "#231f48",
      hus: ["#6a6f80", "#8a6a5a", "#5a6a8a", "#9a7a6a", "#4a5a6a", "#7a5a6a"], tak: "platt", takFarg: "#3a3f4c",
      sno: true, hojd: [190, 320], bredd: [120, 180],
    },
    strand: {
      himmel: ["#1a2a6a", "#e07a5a"], mark: "#f0d9a0", bakgrund: "hav", bakFarg: "#1f5a8a",
      hus: ["#f4f1ea", "#f7d6a0", "#a8d8e8", "#f0b0a0"], tak: "platt", takFarg: "#c86a3a",
      sno: false, deko: "palm", hojd: [90, 170], bredd: [120, 190],
    },
    oken: {
      himmel: ["#1a1440", "#c0603a"], mark: "#e8c27a", bakgrund: "pyramider", bakFarg: "#b07a40",
      hus: ["#d9a86a", "#c89058", "#e0b880", "#cf9a62"], tak: "kupol", takFarg: "#f0e0c0",
      sno: false, deko: "kaktus", hojd: [80, 160], bredd: [120, 180],
    },
    nordpol: {
      himmel: ["#04101f", "#123a4a"], mark: "#f4f8ff", bakgrund: "fjall", bakFarg: "#cfdcee",
      hus: ["#b5443a", "#7a4a2a", "#3f6fa8", "#4e8a5a"], tak: "spets", takFarg: "#5a2a22",
      sno: true, norrsken: true, hojd: [100, 190], bredd: [130, 200],
    },
    rymd: {
      himmel: ["#000006", "#10103a"], mark: "#b8b8c4", bakgrund: "kratrar", bakFarg: "#7a7a88",
      hus: ["#d8dde8", "#c0c8d8", "#e8e0d0"], tak: "kupol", takFarg: "#9cc8f0",
      sno: false, jorden: true, hojd: [70, 150], bredd: [120, 170],
    },
  };
  const ALLA = ["by", "stad", "strand", "oken", "rymd", "nordpol"];

  let el, canvas, c, slade, poangEl, startRuta, framsteg;
  let W = 0, H = 0, u = 1, oy = 0, dpr = 1;
  let hus = [], klappar = [], gnistor = [], texter = [], flingor = [];
  let varldX = 0, sladY = 200, sladBas = 200, tid = 0, senastSlapp = -9, korning = false, slutX = 0;
  let traffar = 0, guldstjarnor = 0, val = null, forra = 0, bildruta = 0, temaNu = "by";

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
      <div class="sladframsteg"><div></div><span>🛷</span></div>
      <div class="sladpoang"><span class="traffar">🎁 0</span><span class="guld">⭐ 0</span></div>
      <div class="sladstart">
        <h2></h2>
        <p class="sladom"></p>
        <p>👆 ${t("<b>Tryck</b> när en skorsten är under släden, så faller en klapp ner.", "<b>Tap</b> when a chimney is under the sleigh and a present drops down.")}</p>
        <p>✨ ${t("Guldskorstenar ger guldstjärnor!", "Gold chimneys give gold stars!")}</p>
        <button class="menyknapp" type="button">${t("Kör!", "Go!")}</button>
      </div>`;
    document.body.appendChild(el);
    canvas = el.querySelector("canvas");
    c = canvas.getContext("2d");
    slade = el.querySelector(".slade");
    poangEl = el.querySelector(".sladpoang");
    framsteg = el.querySelector(".sladframsteg");
    startRuta = el.querySelector(".sladstart");
    startRuta.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      startRuta.hidden = true;
      korning = true;
    });
    el.addEventListener("pointerdown", (e) => {
      if (!korning) return;
      e.preventDefault();
      slapp();
    });
    addEventListener("resize", storlek);
  }

  // Dubbel upplösning på skärmar med små pixlar, men högst runt 4 miljoner
  // pixlar per bild. En stor retinaskärm blir annars väldigt varm.
  function upplosning(b, h) {
    return Math.min(2, devicePixelRatio || 1, Math.max(1, Math.sqrt(4e6 / (b * h))));
  }

  function storlek() {
    if (!el) return;
    W = innerWidth;
    H = innerHeight;
    dpr = upplosning(W, H);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    // Banan är 600 enheter hög, men minst synligBredd enheter bred. På en
    // stående telefon blir den lägre och står längst ner, med himmel ovanför.
    u = Math.min(H / 600, W / INSTALLNINGAR.synligBredd);
    oy = H - 600 * u;
  }

  function slump(a, b) { return a + Math.random() * (b - a); }

  // ---------- Världen ----------
  function skapaVarld(tema) {
    hus = [];
    let x = 760;
    let hogst = 0;
    const antal = INSTALLNINGAR.hus;
    for (let i = 0; i < antal; i++) {
      const tn = tema === "alla" ? ALLA[Math.min(ALLA.length - 1, Math.floor(i / antal * ALLA.length))] : (TEMAN[tema] ? tema : "by");
      const T = TEMAN[tn];
      const bredd = slump(T.bredd[0], T.bredd[1]);
      const hojd = slump(T.hojd[0], T.hojd[1]);
      const h = {
        x, bredd, hojd, tema: tn,
        farg: T.hus[i % T.hus.length],
        skorsten: 0.25 + Math.random() * 0.5,   // var på taket skorstenen står (andel av bredden)
        tak: T.tak === "spets" ? slump(45, 75) : T.tak === "kupol" ? bredd * 0.3 : 0,
        fonster: Array.from({ length: 12 }, () => Math.random() < 0.75),
        traffad: false, guld: false,
        deko: T.deko && Math.random() < 0.7 ? T.deko : null,
      };
      hogst = Math.max(hogst, hojd + h.tak);
      hus.push(h);
      x += bredd + slump(70, 170);
    }
    // Några skorstenar är av guld (inte de första, så man hinner lära sig)
    const val_ = hus.slice(4).sort(() => Math.random() - 0.5).slice(0, INSTALLNINGAR.guldskorstenar);
    for (const h of val_) h.guld = true;
    slutX = x + 200;
    // Släden flyger en bit ovanför de högsta skorstenarna
    sladBas = Math.max(90, 540 - hogst - 34 - 80);
    flingor = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, v: 0.03 + Math.random() * 0.06 }));
    klappar = []; gnistor = []; texter = [];
    varldX = 0; tid = 0; traffar = 0; guldstjarnor = 0; sladY = sladBas; senastSlapp = -9;
  }

  // Takets höjd vid en plats på huset (rel = 0 vänster kant, 1 höger kant)
  function takY(h, rel) {
    const topp = 540 - h.hojd;
    const typ = TEMAN[h.tema].tak;
    if (typ === "spets") return topp - h.tak + Math.abs(rel - 0.5) * 2 * h.tak;
    if (typ === "kupol") {
      const d = Math.min(1, Math.abs(rel * 2 - 1) / 0.8);
      return topp - h.tak * Math.sqrt(1 - d * d);
    }
    return topp;
  }

  // Var skorstenens mitt och topp är (i världen)
  function skorsten(h) {
    const ty = takY(h, h.skorsten);
    return { x: h.x + h.bredd * h.skorsten, topp: ty - 34, takY: ty };
  }

  function slapp() {
    if (tid - senastSlapp < INSTALLNINGAR.mellanSlapp) return;
    senastSlapp = tid;
    klappar.push({ x: varldX + slx(), y: sladY + 10, vy: 60, nr: Math.floor(Math.random() * 6), rot: 0 });
    if (val.ljud.slapp) val.ljud.slapp();
  }

  // Slädens plats på skärmen (i enheter)
  function slx() {
    return Math.min(W / u * 0.3, 320);
  }

  // ---------- Varje bildruta ----------
  function steg(nu) {
    if (!el || el.hidden) return;
    // Skärmar med 120 Hz behöver inte rita varje bild: högst ungefär 60 i sekunden
    if (nu - forra < 1000 / 65) { bildruta = requestAnimationFrame(steg); return; }
    const dt = Math.min(0.05, (nu - forra) / 1000 || 0);
    forra = nu;
    if (korning) {
      tid += dt;
      varldX += INSTALLNINGAR.fart * dt;
      sladY = sladBas + Math.sin(tid * 1.1) * INSTALLNINGAR.gung;
      uppdatera(dt);
      if (varldX > slutX) avsluta();
    }
    rita();
    bildruta = requestAnimationFrame(steg);
  }

  function uppdatera(dt) {
    for (const k of klappar) {
      if (k.klar) continue;
      k.vy += INSTALLNINGAR.tyngd * dt;
      k.y += k.vy * dt;
      k.rot += dt * 4;
      for (const h of hus) {
        if (k.x < h.x - 40 || k.x > h.x + h.bredd + 40) continue;
        const s = skorsten(h);
        if (Math.abs(k.x - s.x) < INSTALLNINGAR.skorsten && k.y >= s.topp && k.y < s.topp + 40) {
          k.klar = true;
          // Bara den första klappen i varje skorsten räknas
          if (h.traffad) { gnista(s.x, s.topp, ["#fff"], 6); break; }
          h.traffad = true;
          traffar++;
          gnista(s.x, s.topp, ["#ffe680", "#fff", "#ff8a8a", "#8ae0ff"]);
          if (h.guld) {
            guldstjarnor++;
            gnista(s.x, s.topp, ["#ffe680", "#ffd23f", "#fff"], 30);
            texter.push({ x: s.x, y: s.topp - 26, text: "⭐ +1", t: 0, stor: true });
            if (val.ljud.stjarna) val.ljud.stjarna();
          } else {
            texter.push({ x: s.x, y: s.topp - 20, text: Math.random() < 0.35 ? valj(TACK) : "+1", t: 0 });
          }
          if (val.ljud.traff) val.ljud.traff();
          break;
        }
        // Landade på taket
        if (k.x > h.x && k.x < h.x + h.bredd) {
          const ty = takY(h, (k.x - h.x) / h.bredd);
          if (k.y > ty) {
            k.klar = true;
            gnista(k.x, ty, ["#fff", "#dfe8f5"]);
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
    for (const g of gnistor) { g.x += g.vx * dt; g.y += g.vy * dt; g.vy += 300 * dt; g.t += dt; }
    gnistor = gnistor.filter((g) => g.t < 0.8);
    for (const x of texter) x.t += dt;
    texter = texter.filter((x) => x.t < 1.2);
    poangEl.querySelector(".traffar").textContent = "🎁 " + traffar;
    poangEl.querySelector(".guld").textContent = "⭐ " + guldstjarnor;
    const andel = Math.min(1, varldX / slutX);
    framsteg.firstElementChild.style.width = andel * 100 + "%";
    framsteg.lastElementChild.style.left = andel * 100 + "%";
  }

  function gnista(x, y, farger, antal = 18) {
    for (let i = 0; i < antal; i++) {
      const v = Math.random() * Math.PI * 2, f = 80 + Math.random() * 160;
      gnistor.push({ x, y, vx: Math.cos(v) * f, vy: Math.sin(v) * f - 120, t: 0, farg: farger[i % farger.length] });
    }
  }

  // Vilket tema som syns just nu (på julafton byts det under resan)
  function aktuelltTema() {
    const mitt = varldX + W / u / 2;
    let tn = hus.length ? hus[0].tema : "by";
    for (const h of hus) { if (h.x > mitt) break; tn = h.tema; }
    return tn;
  }

  // ---------- Ritar ----------
  function rita() {
    temaNu = aktuelltTema();
    const T = TEMAN[temaNu];
    const bredd = W / u;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, T.himmel[0]);
    g.addColorStop(1, T.himmel[1]);
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    // Allt annat ritas i banans enheter. y = 0 är banans topp (det kan finnas himmel ovanför).
    c.setTransform(dpr * u, 0, 0, dpr * u, 0, dpr * oy);
    const ovanfor = oy / u;
    ritaHimmel(T, bredd, ovanfor);
    ritaBakgrund(T, bredd);
    // Husen
    c.save();
    c.translate(-varldX, 0);
    for (const h of hus) {
      if (h.x + h.bredd < varldX - 80 || h.x > varldX + bredd + 80) continue;
      ritaHus(h);
    }
    // Klapparna som faller
    for (const k of klappar) ritaKlapp(k.x, k.y, k.rot, k.nr);
    for (const gn of gnistor) {
      c.globalAlpha = 1 - gn.t / 0.8;
      c.fillStyle = gn.farg;
      c.fillRect(gn.x - 3, gn.y - 3, 6, 6);
    }
    c.globalAlpha = 1;
    c.textAlign = "center";
    for (const x of texter) {
      c.font = `900 ${x.stor ? 36 : 28}px ui-rounded, system-ui, sans-serif`;
      c.globalAlpha = 1 - x.t / 1.2;
      c.fillStyle = "#ffe680";
      c.strokeStyle = "#3a2200";
      c.lineWidth = 5;
      c.strokeText(x.text, x.x, x.y - x.t * 50);
      c.fillText(x.text, x.x, x.y - x.t * 50);
    }
    c.globalAlpha = 1;
    // Skylten vid målet
    if (val && val.ort) {
      const sx = slutX - 260;
      if (sx > varldX - 300 && sx < varldX + bredd + 300) {
        c.fillStyle = "#6b4428";
        c.fillRect(sx - 6, 400, 12, 140);
        c.fillStyle = "#fff8ec";
        c.strokeStyle = "#d4302c";
        c.lineWidth = 6;
        const text = t(`God jul, ${val.ort}!`, `Merry Christmas, ${val.ort}!`);
        c.font = "900 30px ui-rounded, system-ui, sans-serif";
        const tb = c.measureText(text).width + 40;
        c.beginPath(); c.roundRect ? c.roundRect(sx - tb / 2, 350, tb, 60, 14) : c.rect(sx - tb / 2, 350, tb, 60); c.fill(); c.stroke();
        c.fillStyle = "#d4302c";
        c.fillText(text, sx, 391);
      }
    }
    c.restore();
    // Marken
    c.fillStyle = T.mark;
    c.fillRect(0, 540, bredd, 60 + 40);
    // Linjen som visar var klappen faller
    if (korning || !startRuta.hidden) {
      const redo = tid - senastSlapp >= INSTALLNINGAR.mellanSlapp;
      c.setLineDash([6, 10]);
      c.strokeStyle = redo ? "rgba(255,240,170,.55)" : "rgba(255,255,255,.15)";
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(slx(), sladY + 20); c.lineTo(slx(), 540); c.stroke();
      c.setLineDash([]);
    }
    // Snön
    if (T.sno) {
      c.fillStyle = "rgba(255,255,255,.85)";
      const hojd = 600 + ovanfor;
      for (const f of flingor) {
        f.y += f.v * 0.016;
        f.x -= 0.0015;
        if (f.y > 1) f.y = 0;
        if (f.x < 0) f.x = 1;
        c.beginPath(); c.arc(f.x * bredd, f.y * hojd - ovanfor, f.r, 0, Math.PI * 2); c.fill();
      }
    }
    // Släden (SVG ovanpå)
    const sw = 260 * u;
    slade.style.width = sw + "px";
    slade.style.transform = `translate(${slx() * u - sw * 0.25}px, ${oy + (sladY - 70) * u}px)`;
  }

  function ritaHimmel(T, bredd, ovanfor) {
    // Stjärnor
    c.fillStyle = "rgba(255,255,255,.8)";
    for (let i = 0; i < 60; i++) {
      const x = ((i * 137 - varldX * 0.05) % bredd + bredd) % bredd;
      c.fillRect(x, (i * 53) % (300 + ovanfor) - ovanfor, 2, 2);
    }
    if (T.jorden) {
      // Jorden syns från månen
      c.fillStyle = "#2f6fd0";
      c.beginPath(); c.arc(bredd - 140, 110, 50, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#4e9a5a";
      c.beginPath(); c.ellipse(bredd - 152, 98, 20, 14, 0.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(bredd - 120, 128, 14, 10, -0.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(255,255,255,.7)";
      c.beginPath(); c.ellipse(bredd - 136, 74, 22, 5, 0, 0, Math.PI * 2); c.fill();
    } else if (T.bakgrund === "hav" || T.bakgrund === "pyramider") {
      // Solen går ner
      c.fillStyle = "rgba(255,190,110,.9)";
      c.beginPath(); c.arc(bredd - 160, 400, 60, 0, Math.PI * 2); c.fill();
    } else {
      c.fillStyle = "#f4ecc8";
      c.beginPath(); c.arc(bredd - 120, 90, 40, 0, Math.PI * 2); c.fill();
      c.fillStyle = T.himmel[0];
      c.beginPath(); c.arc(bredd - 104, 80, 36, 0, Math.PI * 2); c.fill();
    }
    if (T.norrsken) {
      // Norrsken
      for (let b = 0; b < 3; b++) {
        c.fillStyle = b === 1 ? "rgba(120,255,190,.16)" : "rgba(90,220,170,.12)";
        c.beginPath();
        c.moveTo(0, 60 + b * 40);
        for (let x = 0; x <= bredd + 40; x += 40) c.lineTo(x, 60 + b * 40 + Math.sin((x + tid * 30 + b * 200) / 120) * 30);
        for (let x = bredd + 40; x >= 0; x -= 40) c.lineTo(x, 150 + b * 40 + Math.sin((x + tid * 30 + b * 200) / 120) * 30);
        c.fill();
      }
    }
  }

  function ritaBakgrund(T, bredd) {
    c.fillStyle = T.bakFarg;
    const p = varldX * 0.3;
    if (T.bakgrund === "kullar") {
      c.beginPath(); c.moveTo(0, 600);
      for (let x = 0; x <= bredd + 40; x += 40) c.lineTo(x, 470 - Math.sin((x + p) / 160) * 40);
      c.lineTo(bredd + 40, 600); c.fill();
    } else if (T.bakgrund === "skyline") {
      for (let i = -1; i < bredd / 70 + 2; i++) {
        const n = Math.floor(p / 70) + i;
        const h = 180 + ((n * 7919) % 170);
        const x = i * 70 - (p % 70);
        c.fillStyle = T.bakFarg;
        c.fillRect(x, 540 - h, 62, h);
        c.fillStyle = "rgba(255,220,130,.35)";
        for (let r = 0; r < h / 30 - 1; r++) for (let k = 0; k < 3; k++) if ((n * 31 + r * 7 + k) % 3) c.fillRect(x + 8 + k * 18, 540 - h + 14 + r * 30, 8, 12);
      }
    } else if (T.bakgrund === "hav") {
      c.fillRect(0, 440, bredd, 100);
      c.strokeStyle = "rgba(255,255,255,.35)";
      c.lineWidth = 3;
      for (let r = 0; r < 3; r++) {
        c.beginPath();
        for (let x = 0; x <= bredd + 30; x += 30) c.lineTo(x, 460 + r * 28 + Math.sin((x + p * (1 + r * 0.3) + tid * 40) / 30) * 4);
        c.stroke();
      }
    } else if (T.bakgrund === "pyramider") {
      for (let i = -1; i < bredd / 400 + 2; i++) {
        const x = i * 400 - (p % 400);
        c.fillStyle = T.bakFarg;
        c.beginPath(); c.moveTo(x, 540); c.lineTo(x + 130, 390); c.lineTo(x + 260, 540); c.fill();
        c.fillStyle = "rgba(0,0,0,.15)";
        c.beginPath(); c.moveTo(x + 130, 390); c.lineTo(x + 260, 540); c.lineTo(x + 170, 540); c.fill();
      }
      c.fillStyle = "#d8a860";
      c.beginPath(); c.moveTo(0, 600);
      for (let x = 0; x <= bredd + 40; x += 40) c.lineTo(x, 520 - Math.sin((x + p * 1.5) / 110) * 14);
      c.lineTo(bredd + 40, 600); c.fill();
    } else if (T.bakgrund === "fjall") {
      for (let i = -1; i < bredd / 300 + 2; i++) {
        const x = i * 300 - (p % 300);
        const h = 150 + ((Math.floor(p / 300) + i) * 53 % 3) * 40;
        c.fillStyle = "#5a6e8a";
        c.beginPath(); c.moveTo(x - 40, 540); c.lineTo(x + 150, 540 - h); c.lineTo(x + 340, 540); c.fill();
        c.fillStyle = T.bakFarg;
        c.beginPath(); c.moveTo(x + 150, 540 - h); c.lineTo(x + 110, 540 - h + 50); c.lineTo(x + 150, 540 - h + 40); c.lineTo(x + 190, 540 - h + 50); c.fill();
      }
    } else if (T.bakgrund === "kratrar") {
      c.beginPath(); c.moveTo(0, 600);
      for (let x = 0; x <= bredd + 40; x += 40) c.lineTo(x, 480 - Math.sin((x + p) / 200) * 30);
      c.lineTo(bredd + 40, 600); c.fill();
      c.fillStyle = "rgba(0,0,0,.18)";
      for (let i = -1; i < bredd / 220 + 2; i++) {
        const x = i * 220 - (p % 220);
        c.beginPath(); c.ellipse(x + 60, 510, 40, 9, 0, 0, Math.PI * 2); c.fill();
      }
    }
  }

  function ritaHus(h) {
    const T = TEMAN[h.tema];
    const golv = 540;
    const topp = golv - h.hojd;
    const s = skorsten(h);
    // Saker bredvid huset
    if (h.deko === "palm") ritaPalm(h.x + h.bredd + 34, golv);
    if (h.deko === "kaktus") ritaKaktus(h.x + h.bredd + 34, golv);
    // Skorstenen (bakom taket)
    const guldGlans = h.guld && !h.traffad;
    if (guldGlans) {
      c.fillStyle = `rgba(255,230,128,${0.25 + 0.15 * Math.sin(tid * 6)})`;
      c.beginPath(); c.arc(s.x, s.topp, 44, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = h.guld ? "#e8b02a" : T.tak === "kupol" ? "#8a96a8" : "#7a3a2a";
    c.fillRect(s.x - 18, s.topp, 36, s.takY - s.topp + 10);
    c.fillStyle = h.guld ? "#fff3a8" : "#f4f1ea";
    c.fillRect(s.x - 22, s.topp - 6, 44, 10);
    if (!h.traffad) {
      // En liten pil som visar skorstenen
      c.fillStyle = h.guld ? "rgba(255,230,128,.95)" : "rgba(255,230,128,.6)";
      const b = Math.sin(tid * 5) * 3;
      c.beginPath(); c.moveTo(s.x - 10, s.topp - 30 + b); c.lineTo(s.x + 10, s.topp - 30 + b); c.lineTo(s.x, s.topp - 16 + b); c.fill();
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
    // Taket
    c.fillStyle = T.takFarg;
    if (T.tak === "spets") {
      c.beginPath(); c.moveTo(h.x - 12, topp); c.lineTo(h.x + h.bredd / 2, topp - h.tak); c.lineTo(h.x + h.bredd + 12, topp); c.fill();
      if (T.sno) {
        c.strokeStyle = "#f4f8ff";
        c.lineWidth = 10;
        c.lineJoin = "round";
        c.beginPath(); c.moveTo(h.x - 12, topp); c.lineTo(h.x + h.bredd / 2, topp - h.tak); c.lineTo(h.x + h.bredd + 12, topp); c.stroke();
      }
    } else if (T.tak === "kupol") {
      c.beginPath(); c.ellipse(h.x + h.bredd / 2, topp, h.bredd * 0.4, h.tak, 0, Math.PI, 0); c.fill();
      c.fillStyle = "rgba(255,255,255,.3)";
      c.beginPath(); c.ellipse(h.x + h.bredd * 0.4, topp - h.tak * 0.6, h.bredd * 0.08, h.tak * 0.2, -0.5, 0, Math.PI * 2); c.fill();
    } else {
      c.fillRect(h.x - 6, topp - 8, h.bredd + 12, 12);
      if (T.sno) { c.fillStyle = "#f4f8ff"; c.fillRect(h.x - 6, topp - 14, h.bredd + 12, 7); }
    }
    // Fönster och dörr
    const rader = Math.max(1, Math.floor((h.hojd - 50) / 50));
    const kol = h.bredd > 150 ? 3 : 2;
    let n = 0;
    for (let r = 0; r < rader; r++) {
      for (let k = 0; k < kol; k++) {
        c.fillStyle = h.fonster[n++ % h.fonster.length] ? (T.tak === "kupol" && T.jorden ? "#9cf0ff" : "#ffe08a") : "#2b3550";
        const fb = h.bredd / (kol * 2 + 1);
        c.fillRect(h.x + fb * (1 + k * 2), topp + 18 + r * 50, fb, 26);
      }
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

  function ritaPalm(x, golv) {
    c.strokeStyle = "#7a5a34";
    c.lineWidth = 10;
    c.beginPath(); c.moveTo(x, golv); c.quadraticCurveTo(x + 14, golv - 70, x + 4, golv - 130); c.stroke();
    c.fillStyle = "#2f8f4e";
    for (let i = 0; i < 5; i++) {
      const v = -Math.PI / 2 + (i - 2) * 0.6 + Math.sin(tid * 2 + x) * 0.05;
      c.beginPath();
      c.ellipse(x + 4 + Math.cos(v) * 30, golv - 130 + Math.sin(v) * 16, 34, 9, v, 0, Math.PI * 2);
      c.fill();
    }
    // Julgranskulor i palmen
    c.fillStyle = "#ff5a5a";
    c.beginPath(); c.arc(x - 10, golv - 118, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ffd23f";
    c.beginPath(); c.arc(x + 18, golv - 116, 5, 0, Math.PI * 2); c.fill();
  }

  function ritaKaktus(x, golv) {
    c.fillStyle = "#4e8a5a";
    c.fillRect(x - 9, golv - 80, 18, 80);
    c.fillRect(x - 30, golv - 56, 12, 30);
    c.fillRect(x - 30, golv - 32, 26, 10);
    c.fillRect(x + 18, golv - 66, 12, 26);
    c.fillRect(x + 4, golv - 46, 26, 10);
    // Tomteluva på kaktusen
    c.fillStyle = "#d4302c";
    c.beginPath(); c.moveTo(x - 11, golv - 80); c.lineTo(x + 11, golv - 80); c.lineTo(x + 16, golv - 100); c.fill();
    c.fillStyle = "#fff";
    c.fillRect(x - 12, golv - 83, 24, 6);
    c.beginPath(); c.arc(x + 16, golv - 100, 4, 0, Math.PI * 2); c.fill();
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

  const TACK = [t("Tack!", "Thanks!"), t("Hurra!", "Hooray!"), t("God jul!", "Merry Xmas!"), t("Wiii!", "Wheee!")];
  function valj(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

  function avsluta() {
    if (!korning) return;
    korning = false;
    const resultat = { traffar, hus: hus.length, guldstjarnor };
    setTimeout(() => {
      el.hidden = true;
      val.klar(resultat);
    }, 600);
  }

  return {
    // För testerna: är det en skorsten precis under släden nu?
    _skorstenUnder() {
      const x = varldX + slx();
      return korning && hus.some((h) => !h.traffad && Math.abs(skorsten(h).x - x) < 8);
    },
    INSTALLNINGAR,
    TEMAN,
    starta(installningar) {
      val = installningar;
      if (!el) bygg();
      el.hidden = false;
      startRuta.hidden = false;
      const rubrik = val.ova ? t("🛷 Övningstur", "🛷 Practice ride") : val.ort ? `🛷 ${val.ort}` : t("🛷 Slädturen", "🛷 Sleigh ride");
      startRuta.querySelector("h2").textContent = rubrik;
      startRuta.querySelector(".sladom").textContent = val.ova
        ? t("Den här gången är det bara på skoj.", "This time it's just for fun.")
        : t("Nu är det du som kör släden!", "Now you're driving the sleigh!");
      korning = false;
      storlek();
      skapaVarld(val.tema || "by");
      framsteg.firstElementChild.style.width = "0%";
      framsteg.lastElementChild.style.left = "0%";
      forra = performance.now();
      cancelAnimationFrame(bildruta);
      bildruta = requestAnimationFrame(steg);
    },
  };
})();
