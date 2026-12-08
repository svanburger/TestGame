// =====================================================================
//  TOMTENS VERKSTAD AB – grafiken
//
//  Allt ritas som SVG, i samma stil som skisserna i jul/skisser/.
//  Här finns nissen, klappen, renen, släden, Tomten i badrock, alla tio
//  våningarna och bilderna till julkalenderns luckor.
//
//  Nissar och klappar får färger med CSS-variabler:
//    --rock (kläderna), --luva (luvan), --skagg (skägget), --papper, --band
// =====================================================================

const GRAFIK = (function () {
  // ---------- Gemensamma färgtoningar, filter och figurer ----------
  const DEFS = `
    <linearGradient id="g-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1633"/><stop offset="1" stop-color="#2c4478"/></linearGradient>
    <linearGradient id="g-guld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#e8961a"/></linearGradient>
    <linearGradient id="g-knappGuld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f5b82e"/></linearGradient>
    <linearGradient id="g-knappGron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ee07a"/><stop offset="1" stop-color="#3fa34a"/></linearGradient>
    <linearGradient id="g-knappGra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4bdc9"/><stop offset="1" stop-color="#8a95a3"/></linearGradient>
    <linearGradient id="g-tak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8322d"/><stop offset="1" stop-color="#7a1f1c"/></linearGradient>
    <linearGradient id="g-sno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe0f2"/></linearGradient>
    <linearGradient id="g-glans" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
    <linearGradient id="g-ugn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf5a"/><stop offset="1" stop-color="#ff6a1a"/></linearGradient>
    <linearGradient id="g-skarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe3ff"/><stop offset="1" stop-color="#3a8fd0"/></linearGradient>
    <radialGradient id="g-lampsken"><stop offset="0" stop-color="#ffd98a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g-guldsken"><stop offset="0" stop-color="#fff3a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
    <filter id="f-skugga" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#000" flood-opacity=".35"/></filter>
    <filter id="f-glod" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>

    <symbol id="nisse" viewBox="-45 -112 90 116" overflow="visible">
      <ellipse cx="0" cy="0" rx="22" ry="4" fill="#000" opacity=".25"/>
      <rect x="-13" y="-20" width="10" height="17" rx="4" fill="#3b2a20"/>
      <rect x="3" y="-20" width="10" height="17" rx="4" fill="#3b2a20"/>
      <ellipse cx="-10" cy="-3" rx="9" ry="5" fill="#24160c"/>
      <ellipse cx="10" cy="-3" rx="9" ry="5" fill="#24160c"/>
      <path d="M -21 -16 Q -23 -52 0 -54 Q 23 -52 21 -16 Q 0 -10 -21 -16 Z" fill="var(--rock, #7d8fa8)"/>
      <path d="M -21 -16 Q 0 -10 21 -16 L 21 -22 Q 0 -16 -21 -22 Z" fill="#000" opacity=".15"/>
      <rect x="-21" y="-30" width="42" height="5" fill="var(--balte, #3b2a20)"/>
      <rect x="-4" y="-31" width="8" height="7" rx="1.5" fill="var(--spanne, #e0b040)"/>
      <ellipse cx="-22" cy="-36" rx="6" ry="13" fill="var(--rock, #7d8fa8)" transform="rotate(12 -22 -36)"/>
      <ellipse cx="22" cy="-36" rx="6" ry="13" fill="var(--rock, #7d8fa8)" transform="rotate(-12 22 -36)"/>
      <circle cx="-24" cy="-24" r="5" fill="#f3c9a5"/>
      <circle cx="24" cy="-24" r="5" fill="#f3c9a5"/>
      <circle cx="0" cy="-64" r="16" fill="#f3c9a5"/>
      <circle cx="-15" cy="-63" r="4" fill="#efb995"/>
      <circle cx="15" cy="-63" r="4" fill="#efb995"/>
      <path d="M -15 -61 Q -15 -36 0 -33 Q 15 -36 15 -61 Q 8 -53 0 -55 Q -8 -53 -15 -61 Z" fill="var(--skagg, #f4f1ea)"/>
      <circle cx="0" cy="-61" r="5.5" fill="#e48a74"/>
      <circle cx="-1.5" cy="-63" r="1.6" fill="#fff" opacity=".7"/>
      <g class="ogon"><ellipse cx="-6.5" cy="-68" rx="2" ry="2.4" fill="#2b1d0e"/><ellipse cx="6.5" cy="-68" rx="2" ry="2.4" fill="#2b1d0e"/></g>
      <path d="M -10 -73 q 3 -2 6 0 M 4 -73 q 3 -2 6 0" stroke="#8b6a4a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M -18 -70 Q -17 -88 -2 -98 Q 14 -108 28 -96 Q 16 -93 13 -86 Q 17 -78 18 -70 Q 0 -74 -18 -70 Z" fill="var(--luva, #d4302c)"/>
      <circle cx="29" cy="-96" r="5.5" fill="var(--tofs, #f4f1ea)"/>
    </symbol>

    <symbol id="klapp" viewBox="-17 -34 34 36" overflow="visible">
      <rect x="-15" y="-26" width="30" height="26" rx="3" fill="var(--papper, #d94141)"/>
      <rect x="-15" y="-26" width="30" height="26" rx="3" fill="url(#g-glans)"/>
      <rect x="-3" y="-26" width="6" height="26" fill="var(--band, #ffd23f)"/>
      <rect x="-15" y="-16" width="30" height="5" fill="var(--band, #ffd23f)"/>
      <path d="M 0 -26 q -10 -10 -12 -2 q 2 4 12 2 q 10 2 12 -2 q -2 -8 -12 2 z" fill="var(--band, #ffd23f)"/>
    </symbol>

    <symbol id="ren" viewBox="-60 -110 130 112" overflow="visible">
      <ellipse cx="0" cy="0" rx="40" ry="5" fill="#000" opacity=".2"/>
      <rect x="-32" y="-34" width="7" height="33" rx="3" fill="var(--renmork, #6b4428)"/>
      <rect x="-18" y="-34" width="7" height="33" rx="3" fill="var(--renmork, #6b4428)"/>
      <rect x="14" y="-34" width="7" height="33" rx="3" fill="var(--renmork, #6b4428)"/>
      <rect x="27" y="-34" width="7" height="33" rx="3" fill="var(--renmork, #6b4428)"/>
      <ellipse cx="0" cy="-44" rx="40" ry="20" fill="var(--renkropp, #9a6a43)"/>
      <ellipse cx="0" cy="-36" rx="30" ry="9" fill="#f1e3cc" opacity=".6"/>
      <path d="M -40 -50 q -10 -2 -8 6 q 6 0 10 -2 z" fill="#f1e3cc"/>
      <path d="M 28 -54 Q 36 -78 44 -80 L 54 -70 Q 44 -60 38 -46 Z" fill="var(--renkropp, #9a6a43)"/>
      <ellipse cx="52" cy="-80" rx="16" ry="11" fill="var(--renkropp, #9a6a43)"/>
      <ellipse cx="64" cy="-77" rx="7" ry="6" fill="var(--renmork, #6b4428)"/>
      <circle cx="67" cy="-79" r="4.5" fill="var(--nos, #3b2215)"/>
      <circle cx="50" cy="-84" r="2.5" fill="#1a1a1a"/>
      <path d="M 40 -88 q -10 -6 -6 -12 q 6 4 12 6 z" fill="var(--renmork, #6b4428)"/>
      <path d="M 46 -90 Q 40 -104 30 -108 M 40 -100 Q 34 -100 30 -96 M 52 -90 Q 58 -104 66 -108 M 58 -100 Q 64 -102 68 -98"
            stroke="var(--horn, #e8d2a6)" stroke-width="4" fill="none" stroke-linecap="round"/>
    </symbol>

    <symbol id="slade" viewBox="-90 -80 180 84" overflow="visible">
      <path d="M -80 -2 L 70 -2 Q 92 -2 90 -20" stroke="url(#g-guld)" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M -60 -2 L -60 -14 M 40 -2 L 40 -14" stroke="url(#g-guld)" stroke-width="5"/>
      <path d="M -78 -60 Q -84 -20 -66 -14 L 60 -14 Q 76 -16 72 -40 Q 70 -48 56 -48 L -40 -48 Q -48 -66 -78 -60 Z" fill="#c62828"/>
      <path d="M -78 -60 Q -84 -20 -66 -14 L 60 -14" stroke="url(#g-guld)" stroke-width="4" fill="none"/>
      <path d="M -66 -36 q 20 -10 40 0 q 20 10 40 0 q 20 -10 40 0" stroke="#ffd23f" stroke-width="2.5" fill="none" opacity=".8"/>
    </symbol>
  `;

  // ---------- Små hjälpare ----------
  const FARGER_PAPPER = [["#d94141", "#ffd23f"], ["#2f6fd0", "#ffffff"], ["#2f8f4e", "#ffd23f"], ["#ffd23f", "#d94141"], ["#9a6a9e", "#ffd23f"], ["#2f8f4e", "#ffffff"]];

  function klapp(x, y, skala = 1, nr = 0) {
    const [p, b] = FARGER_PAPPER[nr % FARGER_PAPPER.length];
    return `<use href="#klapp" x="-17" y="-34" width="34" height="36" transform="translate(${x} ${y}) scale(${skala})" style="--papper:${p};--band:${b}"/>`;
  }

  // Tillbehör som ritas ovanpå en nisse (fötterna i 0,0)
  const TILLBEHOR = {
    glasogon: `<g fill="none" stroke="#2b1d0e" stroke-width="1.6"><circle cx="-6.5" cy="-68" r="4.5"/><circle cx="6.5" cy="-68" r="4.5"/><path d="M -2 -68 h 4"/></g>`,
    slips: `<path d="M -7 -52 L 0 -50 L 7 -52 L 3 -46 L 5 -32 L 0 -27 L -5 -32 L -3 -46 Z" fill="#c62828"/><path d="M -12 -53 L 0 -40 L 12 -53" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>`,
    headset: `<path d="M -16 -66 Q -16 -86 0 -86 Q 16 -86 16 -66" fill="none" stroke="#2b2b33" stroke-width="3"/><rect x="-20" y="-70" width="7" height="12" rx="3" fill="#2b2b33"/><path d="M -16 -60 Q -14 -50 -4 -50" fill="none" stroke="#2b2b33" stroke-width="2"/><circle cx="-4" cy="-50" r="2.5" fill="#2b2b33"/>`,
    mobil: `<g transform="translate(26 -40) rotate(-15)"><rect x="-6" y="-11" width="12" height="20" rx="2.5" fill="#222"/><rect x="-4.5" y="-9" width="9" height="15" rx="1" fill="#8fe3ff"/></g>`,
    hjalm: `<path d="M -18 -72 Q -18 -92 0 -92 Q 18 -92 18 -72 Z" fill="#ffd23f"/><rect x="-21" y="-74" width="42" height="5" rx="2" fill="#f0b81a"/>`,
    bricka: `<g transform="translate(-26 -44)"><rect x="-8" y="-12" width="16" height="22" rx="2" fill="#c9a26a"/><rect x="-6" y="-9" width="12" height="16" fill="#fff"/><path d="M -4 -5 h 8 M -4 -1 h 8 M -4 3 h 5" stroke="#999" stroke-width="1"/></g>`,
    pannband: `<rect x="-17" y="-76" width="34" height="6" rx="3" fill="#ff5a8a"/>`,
    // Riskkapitalistens fleeceväst och solglasögon i håret
    vast: `<path d="M -20 -48 Q -12 -54 -5 -52 L -3 -16 Q -12 -14 -20 -17 Z M 20 -48 Q 12 -54 5 -52 L 3 -16 Q 12 -14 20 -17 Z" fill="#26324a"/>
      <path d="M -5 -52 L -3 -16 M 5 -52 L 3 -16" stroke="#c8ccd4" stroke-width="1.2"/><rect x="-17" y="-44" width="7" height="3" rx="1" fill="#e8e8ea" opacity=".8"/>`,
    solglas: `<g fill="#1b1b22"><rect x="-13" y="-82" width="10" height="6" rx="3"/><rect x="3" y="-82" width="10" height="6" rx="3"/></g><path d="M -3 -79 h 6" stroke="#1b1b22" stroke-width="1.5"/>`,
    latte: `<g transform="translate(-27 -27)"><path d="M -6 -14 L 6 -14 L 4.5 2 L -4.5 2 Z" fill="#f4efe6"/><rect x="-7" y="-17" width="14" height="4" rx="1.5" fill="#3a2a20"/><rect x="-5.5" y="-9" width="11" height="5" fill="#8a5a34"/></g>`,
    // Säljarens rutiga kavaj, portfölj och stora leende
    kavaj: `<path d="M -20 -48 Q -12 -54 -4 -53 L 0 -36 L 4 -53 Q 12 -54 20 -48 L 21 -18 Q 0 -12 -21 -18 Z" fill="#c9a227"/>
      <g stroke="#7a5a10" stroke-width="1" opacity=".55"><path d="M -18 -44 h 36 M -19 -36 h 38 M -20 -28 h 40 M -20 -21 h 40 M -12 -52 v 36 M 12 -52 v 36"/></g>
      <path d="M -4 -53 L 0 -36 L 4 -53" fill="#fff"/><path d="M -2 -50 L 0 -40 L 2 -50 Z" fill="#d4302c"/>`,
    portfolj: `<g transform="translate(30 -14)"><rect x="-11" y="-14" width="22" height="16" rx="2.5" fill="#5a3a1e"/><path d="M -4 -14 v -4 h 8 v 4" fill="none" stroke="#3a2412" stroke-width="2"/><rect x="-11" y="-8" width="22" height="2" fill="#3a2412"/><rect x="-2" y="-9" width="4" height="4" fill="#e0b040"/></g>`,
    leende: `<path d="M -7 -58 Q 0 -51 7 -58 Z" fill="#fff" stroke="#2b1d0e" stroke-width="1"/>`,
  };

  // En nisse. o: { rock, luva, skagg (false = inget skägg), skaggFarg, tillbehor: [...], tofs }
  function nisse(o = {}) {
    const stil = [
      o.rock ? `--rock:${o.rock}` : "",
      o.luva ? `--luva:${o.luva}` : "",
      o.skagg === false ? "--skagg:transparent" : o.skaggFarg ? `--skagg:${o.skaggFarg}` : "",
      o.tofs ? `--tofs:${o.tofs}` : "",
      o.spanne ? `--spanne:${o.spanne}` : "",
    ].filter(Boolean).join(";");
    const extra = (o.tillbehor || []).map((namn) => TILLBEHOR[namn] || "").join("");
    return `<use href="#nisse" x="-45" y="-112" width="90" height="116" style="${stil}"/>${extra}`;
  }

  // Tomtemor, Lucia och Morfar byggs av nissen med annat hår
  function tomtemor() {
    return nisse({ rock: "#c62828", luva: "transparent", tofs: "transparent", skagg: false, tillbehor: ["glasogon"] }) +
      `<ellipse cx="0" cy="-76" rx="17" ry="10" fill="#d8d8de"/><circle cx="0" cy="-90" r="8" fill="#d8d8de"/>
       <path d="M -21 -30 h 42" stroke="#fff" stroke-width="4"/>`;
  }
  function lucia() {
    return nisse({ rock: "#fbfbff", luva: "transparent", tofs: "transparent", skagg: false, spanne: "#d4302c" }) +
      `<path d="M -17 -68 Q -20 -40 -14 -34 L -10 -58 Z M 17 -68 Q 20 -40 14 -34 L 10 -58 Z" fill="#f5d77a"/>
       <ellipse cx="0" cy="-75" rx="17" ry="8" fill="#f5d77a"/>
       <path d="M -18 -78 Q 0 -86 18 -78" stroke="#2f8f4e" stroke-width="4" fill="none"/>
       ${[-12, -4, 4, 12].map((x) => `<rect x="${x - 1.8}" y="-94" width="3.6" height="13" fill="#fff"/><path d="M ${x} -100 q 3 3 0 6 q -3 -3 0 -6" fill="#ffb020" class="laga"/>`).join("")}
       <path d="M -20 -30 L 20 -46" stroke="#d4302c" stroke-width="5"/>`;
  }
  function morfar() {
    return nisse({ rock: "#7a5a3a", luva: "transparent", tofs: "transparent", tillbehor: ["glasogon"] }) +
      `<path d="M -18 -74 Q -16 -90 2 -90 Q 20 -88 20 -76 L 26 -74 Q 0 -70 -18 -74 Z" fill="#6a6a6a"/>`;
  }

  // Tomten i badrock (som i skissen), fötterna i 0,0. Ungefär 340 högt.
  function tomten() {
    return `<g>
      <ellipse cx="0" cy="0" rx="90" ry="12" fill="#000" opacity=".3"/>
      <ellipse cx="-30" cy="-8" rx="28" ry="12" fill="#e7a0b0"/><ellipse cx="34" cy="-8" rx="28" ry="12" fill="#e7a0b0"/>
      <circle cx="-48" cy="-14" r="9" fill="#fff"/><circle cx="52" cy="-14" r="9" fill="#fff"/>
      <path d="M -80 -20 Q -96 -200 0 -214 Q 96 -200 80 -20 Q 0 -6 -80 -20 Z" fill="#7fa6d6"/>
      <g stroke="#5f86b8" stroke-width="6" opacity=".7"><line x1="-70" y1="-60" x2="70" y2="-60"/><line x1="-76" y1="-110" x2="76" y2="-110"/><line x1="-74" y1="-160" x2="74" y2="-160"/></g>
      <path d="M -12 -200 L 30 -20" stroke="#5f86b8" stroke-width="5"/>
      <rect x="-80" y="-104" width="160" height="12" fill="#f4f1ea" opacity=".9"/>
      <path d="M -50 -200 q 50 24 100 0 l 0 22 q -50 24 -100 0 z" fill="#3fa34a"/>
      <path d="M 26 -186 l 10 70 l 20 -6 l -10 -66 z" fill="#3fa34a"/>
      <ellipse cx="-86" cy="-130" rx="20" ry="44" fill="#7fa6d6" transform="rotate(30 -86 -130)"/>
      <g transform="translate(-120 -100)"><rect x="-16" y="-24" width="32" height="34" rx="6" fill="#fff"/><path d="M 16 -16 q 14 0 14 10 q 0 10 -14 10" stroke="#fff" stroke-width="5" fill="none"/>
        <text x="0" y="-10" text-anchor="middle" font-size="8" font-weight="900" fill="#d4302c">${SPRAK === "sv" ? "VÄRLDENS" : "WORLD'S"}</text><text x="0" y="1" text-anchor="middle" font-size="8" font-weight="900" fill="#d4302c">${SPRAK === "sv" ? "BÄSTA" : "BEST"}</text>
        <g class="anga"><path d="M -6 -32 q 4 -8 0 -14 M 4 -32 q 4 -8 0 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g></g>
      <circle cx="0" cy="-250" r="44" fill="#f3c9a5"/>
      <circle cx="-40" cy="-248" r="10" fill="#efb995"/><circle cx="40" cy="-248" r="10" fill="#efb995"/>
      <path d="M -44 -250 Q -54 -160 0 -150 Q 54 -160 44 -250 Q 26 -226 0 -230 Q -26 -226 -44 -250 Z" fill="#f4f1ea"/>
      <path d="M -26 -238 q 26 -14 52 0 q -26 10 -52 0" fill="#f4f1ea"/>
      <circle cx="0" cy="-244" r="13" fill="#e2735e"/><circle cx="-4" cy="-249" r="4" fill="#fff" opacity=".6"/>
      <g class="tomte-ogon"><path d="M -24 -264 q 7 5 14 0 M 10 -264 q 7 5 14 0" stroke="#2b1d0e" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
      <path d="M -26 -258 q 8 6 16 0 M 10 -258 q 8 6 16 0" stroke="#9a7aa8" stroke-width="2" fill="none" opacity=".7"/>
      <g transform="translate(14 -226) rotate(18)"><rect x="0" y="-3" width="40" height="6" rx="3" fill="#fff" stroke="#999"/><circle cx="40" cy="0" r="4" fill="#d4302c"/></g>
      <path d="M -44 -268 Q -40 -320 10 -330 Q 60 -336 78 -290 Q 62 -300 50 -290 Q 48 -276 44 -268 Q 0 -280 -44 -268 Z" fill="#d4302c"/>
      <circle cx="80" cy="-286" r="12" fill="#f4f1ea"/>
      <rect x="-48" y="-276" width="96" height="14" rx="7" fill="#f4f1ea"/>
    </g>`;
  }

  // En figur ur FIGURER (till pratbubblor och luckor). Fötterna i 0,0.
  function figur(vem) {
    switch (vem) {
      case "tomten": return `<g transform="scale(.42)">${tomten()}</g>`;
      case "tomtemor": return tomtemor();
      case "lucia": return lucia();
      case "morfar": return morfar();
      case "ronja": return `<g transform="scale(.9)"><use href="#ren" x="-60" y="-110" width="130" height="112"/>${TILLBEHOR.pannband.replace('x="-17" y="-76"', 'x="40" y="-92"')}</g>`;
      case "bosse": return nisse({ rock: "#a14a3a", skaggFarg: "#d8d2c4" });
      case "kenneth": return nisse({ rock: "#33415c", luva: "#33415c", skagg: false, tillbehor: ["glasogon", "slips"] });
      case "gunnel": return nisse({ rock: "#444c5c", luva: "#2b2b33", skagg: false, tillbehor: ["bricka"] });
      case "berit": return nisse({ rock: "#3f8f6a" });
      case "jonny": return nisse({ rock: "#2f3b52", luva: "#1f6fd0", skagg: false, tillbehor: ["headset"] });
      case "rut": return nisse({ rock: "#6a5a8a", luva: "#4a3a6a", skagg: false, tillbehor: ["glasogon", "bricka"] });
      case "nicki": return nisse({ rock: "#f07ab0", skagg: false, tillbehor: ["mobil"] });
      case "direktiv": return nisse({ rock: "#1f3f8f", luva: "#1f3f8f", tillbehor: ["glasogon", "slips"] });
      case "bygglov": return nisse({ rock: "#e07a20", tillbehor: ["hjalm", "bricka"] });
      case "viktor": return nisse({ rock: "#e8e4dc", luva: "transparent", tofs: "transparent", skagg: false, tillbehor: ["vast", "latte"] }) +
        `<path d="M -16 -70 Q -16 -84 0 -86 Q 16 -84 16 -70 Q 8 -76 0 -75 Q -8 -76 -16 -70 Z" fill="#5a4030"/>` + TILLBEHOR.solglas;
      case "sixten": return nisse({ rock: "#c9a227", luva: "transparent", tofs: "transparent", skagg: false, tillbehor: ["kavaj", "portfolj", "leende"] }) +
        `<path d="M -16 -70 Q -18 -88 2 -88 Q 18 -86 16 -70 Q 10 -80 -2 -78 Q -10 -78 -16 -70 Z" fill="#1b1b22"/><path d="M -6 -86 q 8 -6 16 0" stroke="#1b1b22" stroke-width="4" fill="none"/>`;
      default: return nisse();
    }
  }

  // Ett nissekort (figuren på kortet)
  function nisseFigur(n) {
    if (n.figur === "tomten") return `<g transform="scale(.36)">${tomten()}</g>`;
    if (n.figur === "tomtemor") return tomtemor();
    if (n.figur === "lucia") return lucia();
    if (n.ren) return `<g transform="scale(.8)"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g>`;
    return nisse({ rock: n.rock, luva: n.luva, skagg: n.skagg, skaggFarg: n.skaggFarg, tillbehor: n.tillbehor });
  }

  // ---------- Nissar som jobbar på våningarna ----------
  //  typ: "ga" (går fram och tillbaka), "jobba" (gungar), "hammare", "sova", "bara" (bär en klapp)
  function arbetare(x, typ, opt = {}) {
    const fig = nisse(opt.nisse || {});
    const fordrojning = `animation-delay:${(opt.fordrojning || 0).toFixed(2)}s`;
    if (typ === "ga" || typ === "bara") {
      const bar = typ === "bara" ? `<g transform="translate(0 -16)">${klapp(0, 0, 0.8, opt.nr || 0)}</g>` : "";   // klappen i händerna, framför magen
      return `<g transform="translate(${x} 160)"><g class="n-ga" style="--d:${opt.d || 160}px;animation-duration:${opt.tid || 7}s;${fordrojning}"><g class="n-gung" style="${fordrojning}">${fig}${bar}</g></g></g>`;
    }
    if (typ === "hammare") {
      return `<g transform="translate(${x} 160)"><g class="n-jobba" style="${fordrojning}">${fig}</g>
        <g transform="translate(22 -40)"><g class="n-hammare" style="${fordrojning}"><rect x="-2" y="-30" width="5" height="32" fill="#6b4428"/><rect x="-10" y="-38" width="20" height="10" rx="2" fill="#8a9aa8"/></g></g></g>`;
    }
    if (typ === "sova") {
      return `<g transform="translate(${x} 160)"><g transform="translate(0 -6) rotate(-84)">${fig}</g>
        <g class="zzz"><text x="10" y="-60" font-size="20" font-weight="900" fill="#fff">Z</text><text x="26" y="-80" font-size="14" font-weight="900" fill="#fff">z</text></g></g>`;
    }
    return `<g transform="translate(${x} 160)"><g class="n-jobba" style="${fordrojning}">${fig}</g></g>`;
  }

  // ---------- Våningarna ----------
  //  Varje våning ritas i en ruta som är 746 bred och 160 hög (golvet i y = 160).
  //  vagg: väggens färger. rekvisita: allt som står där. nissar: var nissarna står.
  //  Fler nissar syns när våningen kommer upp i nivå (1 + antal milstolpar, högst 5).
  const VANINGAR = [
    { // 0 Verkstan
      vagg: ["#8a5634", "#6a3f24"],
      rekvisita: `
        <rect x="60" y="100" width="200" height="16" rx="3" fill="#4a2a14"/><rect x="70" y="116" width="10" height="44" fill="#3a2212"/><rect x="240" y="116" width="10" height="44" fill="#3a2212"/>
        <g transform="translate(100 100)"><circle cx="0" cy="-16" r="12" fill="#b07840"/><circle cx="0" cy="-34" r="9" fill="#b07840"/><circle cx="-7" cy="-41" r="4" fill="#b07840"/><circle cx="7" cy="-41" r="4" fill="#b07840"/><circle cx="-3" cy="-35" r="1.4" fill="#222"/><circle cx="3" cy="-35" r="1.4" fill="#222"/><ellipse cx="0" cy="-31" rx="3" ry="2" fill="#e8c8a0"/></g>
        <g transform="translate(210 100)"><rect x="-24" y="-18" width="22" height="14" rx="2" fill="#2f7fd0"/><rect x="0" y="-26" width="22" height="22" rx="2" fill="#d94141"/><rect x="4" y="-34" width="6" height="10" fill="#333"/><circle cx="-18" cy="-3" r="4" fill="#222"/><circle cx="-8" cy="-3" r="4" fill="#222"/><circle cx="6" cy="-3" r="4" fill="#222"/><circle cx="17" cy="-3" r="4" fill="#222"/></g>
        <rect x="300" y="118" width="300" height="14" rx="7" fill="#2b2b33"/>
        <g fill="#555">${[312, 360, 408, 456, 504, 552, 588].map((x) => `<circle cx="${x}" cy="125" r="5"/>`).join("")}</g>
        <rect x="310" y="132" width="8" height="28" fill="#2b2b33"/><rect x="580" y="132" width="8" height="28" fill="#2b2b33"/>
        <g class="band"><g transform="translate(320 118)"><circle cx="0" cy="-10" r="10" fill="#e04848"/></g><g transform="translate(420 118)"><rect x="-11" y="-20" width="22" height="20" rx="3" fill="#3d9a52"/><text x="0" y="-5" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">A</text></g><g transform="translate(520 118)"><path d="M -11 0 L -11 -11 L 0 -22 L 11 -11 L 11 0 Z" fill="#f0a030"/></g></g>
        <rect x="602" y="100" width="40" height="60" fill="#8c9aa8"/><rect x="596" y="94" width="52" height="14" rx="4" fill="#a9b6c3"/>`,
      nissar: [{ x: 160, typ: "hammare" }, { x: 430, typ: "jobba" }, { x: 680, typ: "ga", d: -220, tid: 8 }, { x: 290, typ: "bara", d: 260, tid: 9 }, { x: 40, typ: "jobba" }],
    },
    { // 1 Inslagningen
      vagg: ["#8a5634", "#6a3f24"],
      rekvisita: `
        <rect x="70" y="100" width="260" height="16" rx="3" fill="#4a2a14"/><rect x="80" y="116" width="10" height="44" fill="#3a2212"/><rect x="310" y="116" width="10" height="44" fill="#3a2212"/>
        ${klapp(200, 100, 1.3, 1)}
        <g transform="translate(380 160)"><rect x="0" y="-70" width="26" height="70" rx="5" fill="#d94141"/><rect x="30" y="-58" width="26" height="58" rx="5" fill="#2f8f4e"/><rect x="60" y="-64" width="26" height="64" rx="5" fill="#2f6fd0"/>
          <g stroke="#fff" stroke-width="2" opacity=".6"><line x1="4" y1="-60" x2="22" y2="-50"/><line x1="4" y1="-40" x2="22" y2="-30"/><line x1="34" y1="-48" x2="52" y2="-38"/><line x1="64" y1="-54" x2="82" y2="-44"/></g></g>
        <rect x="510" y="120" width="100" height="40" rx="4" fill="#efe3c8"/><rect x="514" y="104" width="92" height="18" rx="4" fill="#e3d4b2"/>
        ${klapp(650, 160, 1, 0)}${klapp(685, 160, 0.9, 2)}${klapp(666, 134, 0.8, 3)}`,
      nissar: [{ x: 150, typ: "jobba" }, { x: 620, typ: "ga", d: -180, tid: 7 }, { x: 560, typ: "sova" }, { x: 260, typ: "jobba", nisse: { rock: "#d0688a", skagg: false } }, { x: 470, typ: "bara", d: -300, tid: 8 }],
    },
    { // 2 Pepparkaksfabriken
      vagg: ["#b98a5a", "#8f6236"],
      rekvisita: `
        <g transform="translate(40 160)"><rect x="0" y="-130" width="150" height="130" rx="10" fill="#7a3a24"/><rect x="10" y="-120" width="130" height="18" rx="4" fill="#5e2a18"/>
          <rect x="22" y="-90" width="106" height="62" rx="10" fill="url(#g-ugn)" class="ugn"/><rect x="22" y="-90" width="106" height="62" rx="10" fill="none" stroke="#3a1a0a" stroke-width="5"/>
          <rect x="60" y="-160" width="22" height="34" fill="#5a5a62"/></g>
        <rect x="230" y="118" width="330" height="12" rx="6" fill="#c9c9d0"/><rect x="240" y="130" width="8" height="30" fill="#8a8a92"/><rect x="540" y="130" width="8" height="30" fill="#8a8a92"/>
        <g class="band">${[260, 340, 420, 500].map((x) => `<g transform="translate(${x} 118)"><path d="M 0 -26 a 6 6 0 1 1 0.1 0 M -10 -18 h 20 v 6 h -4 l 4 12 h -6 l -4 -8 l -4 8 h -6 l 4 -12 h -4 z" fill="#c07a3a"/><path d="M -7 -14 h 14" stroke="#fff" stroke-width="1.5"/></g>`).join("")}</g>
        <rect x="600" y="104" width="120" height="14" rx="3" fill="#4a2a14"/><rect x="610" y="118" width="8" height="42" fill="#3a2212"/><rect x="702" y="118" width="8" height="42" fill="#3a2212"/>
        <rect x="625" y="92" width="70" height="12" rx="6" fill="#e8c090"/>`,
      nissar: [{ x: 200, typ: "jobba", nisse: { rock: "#fff", luva: "#fff", tofs: "#eee" } }, { x: 660, typ: "jobba" }, { x: 420, typ: "ga", d: 180, tid: 7 }, { x: 580, typ: "bara", d: -320, tid: 9 }, { x: 300, typ: "jobba", nisse: { rock: "#c08a3e", skagg: false } }],
    },
    { // 3 Strumpstickeriet
      vagg: ["#7a6a8a", "#5a4a6a"],
      rekvisita: `
        <path d="M 20 30 Q 370 60 726 30" stroke="#ddd" stroke-width="2" fill="none"/>
        ${[80, 160, 240, 330, 420, 510, 600, 680].map((x, i) => `<g transform="translate(${x} ${38 + Math.sin(i) * 4})"><path d="M -6 0 h 12 v 22 q 0 6 6 6 h 6 v 10 h -16 q -8 0 -8 -10 z" fill="${["#d94141", "#2f8f4e", "#ffd23f", "#2f6fd0"][i % 4]}"/><rect x="-6" y="0" width="12" height="5" fill="#fff"/></g>`).join("")}
        <g transform="translate(240 160)"><rect x="0" y="-80" width="140" height="80" rx="8" fill="#5a6a7a"/><rect x="10" y="-70" width="120" height="30" rx="4" fill="#3a4a5a"/>
          ${[25, 50, 75, 100, 125].map((x) => `<rect x="${x - 4}" y="-104" width="8" height="26" rx="3" fill="#ddd"/><circle cx="${x}" cy="-108" r="7" fill="${["#d94141", "#ffd23f", "#2f6fd0", "#2f8f4e", "#f07ab0"][(x / 25 - 1) | 0]}"/>`).join("")}
          <g class="snurra" style="transform-origin:70px -55px"><circle cx="70" cy="-55" r="10" fill="none" stroke="#ccc" stroke-width="3" stroke-dasharray="6 4"/></g></g>
        ${[[480, "#d94141"], [520, "#2f8f4e"], [500, "#ffd23f"]].map(([x, f], i) => `<circle cx="${x}" cy="${150 - (i === 2 ? 22 : 0)}" r="14" fill="${f}"/><path d="M ${x - 10} ${150 - (i === 2 ? 22 : 0)} q 10 -8 20 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/>`).join("")}`,
      nissar: [{ x: 160, typ: "jobba", nisse: { rock: "#6a8f3e" } }, { x: 600, typ: "jobba", nisse: { rock: "#8a6aa8", skagg: false } }, { x: 420, typ: "ga", d: 200, tid: 8 }, { x: 700, typ: "bara", d: -300, tid: 9 }, { x: 60, typ: "jobba" }],
    },
    { // 4 Renstallet
      vagg: ["#7a5a3a", "#5a3e24"],
      rekvisita: `
        ${[40, 220, 400].map((x) => `<g transform="translate(${x} 160)"><rect x="0" y="-70" width="160" height="70" fill="#5e3a20"/><path d="M 0 -70 h 160" stroke="#3a2212" stroke-width="6"/>${[20, 60, 100, 140].map((s) => `<rect x="${s - 3}" y="-70" width="6" height="70" fill="#4a2a14"/>`).join("")}</g>`).join("")}
        <g transform="translate(110 102) scale(.55)"><g class="n-jobba"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g></g>
        <g transform="translate(470 102) scale(.55) scale(-1 1)"><g class="n-jobba" style="animation-delay:.5s"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g></g>
        <g transform="translate(620 160)"><rect x="0" y="-36" width="70" height="36" rx="6" fill="#e8c860"/><rect x="20" y="-62" width="60" height="30" rx="6" fill="#dcbc50"/><g stroke="#b89a30" stroke-width="2"><line x1="4" y1="-20" x2="66" y2="-20"/><line x1="24" y1="-48" x2="76" y2="-48"/></g></g>`,
      nissar: [{ x: 300, typ: "ga", d: 140, tid: 6 }, { x: 600, typ: "jobba", nisse: { rock: "#7a5a3a" } }, { x: 200, typ: "bara", d: 300, tid: 9 }, { x: 700, typ: "jobba" }, { x: 30, typ: "jobba" }],
    },
    { // 5 Black Friday-lagret
      vagg: ["#6a7280", "#4a5260"],
      rekvisita: `
        ${[30, 200].map((x) => `<g transform="translate(${x} 160)"><rect x="0" y="-150" width="8" height="150" fill="#d0802a"/><rect x="140" y="-150" width="8" height="150" fill="#d0802a"/>
          ${[-110, -60, -10].map((y) => `<rect x="0" y="${y}" width="148" height="6" fill="#2a5a9a"/>${[10, 50, 92].map((bx, k) => `<rect x="${bx}" y="${y - 30}" width="${36 + k * 4}" height="30" fill="#c8a070"/><path d="M ${bx} ${y - 18} h ${36 + k * 4}" stroke="#a07a4a" stroke-width="2"/>`).join("")}`).join("")}</g>`).join("")}
        <g transform="translate(400 30) rotate(-4)"><rect x="0" y="0" width="150" height="50" rx="6" fill="#ffd23f" stroke="#222" stroke-width="3"/><text x="75" y="35" text-anchor="middle" font-size="26" font-weight="900" fill="#d4302c">${SPRAK === "sv" ? "REA −70 %" : "SALE −70%"}</text></g>
        <g transform="translate(560 160)"><g class="n-ga" style="--d:-120px;animation-duration:9s"><rect x="-10" y="-50" width="70" height="36" rx="6" fill="#ffb020"/><rect x="40" y="-90" width="6" height="80" fill="#444"/><rect x="46" y="-24" width="40" height="5" fill="#444"/><circle cx="4" cy="-10" r="10" fill="#222"/><circle cx="48" cy="-10" r="10" fill="#222"/>${klapp(66, -24, 0.9, 4)}</g></g>`,
      nissar: [{ x: 640, typ: "jobba", nisse: { rock: "#4a7fb0", skagg: false } }, { x: 380, typ: "ga", d: 120, tid: 6 }, { x: 120, typ: "bara", d: 200, tid: 8 }, { x: 700, typ: "jobba" }, { x: 470, typ: "jobba" }],
    },
    { // 6 IT-avdelningen
      vagg: ["#3a4a62", "#2a3650"],
      rekvisita: `
        <g transform="translate(30 160)"><rect x="0" y="-150" width="60" height="150" rx="4" fill="#1e2433"/>${[-135, -115, -95, -75, -55, -35].map((y, i) => `<rect x="8" y="${y}" width="44" height="12" rx="2" fill="#2e3648"/><circle cx="16" cy="${y + 6}" r="2.5" fill="${i % 2 ? "#3fe07a" : "#ffb020"}" class="blink" style="animation-delay:${i * 0.3}s"/><circle cx="24" cy="${y + 6}" r="2.5" fill="#3fe07a" class="blink" style="animation-delay:${i * 0.17}s"/>`).join("")}</g>
        ${[150, 380].map((x) => `<g transform="translate(${x} 160)"><rect x="0" y="-60" width="180" height="12" rx="3" fill="#c9ccd6"/><rect x="10" y="-48" width="8" height="48" fill="#8a8e9a"/><rect x="162" y="-48" width="8" height="48" fill="#8a8e9a"/>
          <rect x="30" y="-112" width="70" height="48" rx="4" fill="#111"/><rect x="34" y="-108" width="62" height="40" fill="url(#g-skarm)" class="skarm"/><rect x="60" y="-64" width="10" height="6" fill="#333"/>
          <rect x="110" y="-100" width="50" height="36" rx="4" fill="#111"/><rect x="113" y="-97" width="44" height="30" fill="#7ad07a"/></g>`).join("")}
        <g transform="translate(610 30) rotate(3)"><rect x="0" y="0" width="120" height="60" rx="4" fill="#fff8ec"/><text x="60" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#2b1d0e">${SPRAK === "sv" ? "HAR DU TESTAT" : "HAVE YOU TRIED"}</text><text x="60" y="38" text-anchor="middle" font-size="11" font-weight="900" fill="#2b1d0e">${SPRAK === "sv" ? "ATT STARTA OM" : "TURNING IT OFF"}</text><text x="60" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="#d4302c">${SPRAK === "sv" ? "JULEN?" : "AND ON AGAIN?"}</text></g>`,
      nissar: [{ x: 240, typ: "jobba", nisse: { rock: "#2f3b52", luva: "#1f6fd0", skagg: false, tillbehor: ["headset"] } }, { x: 470, typ: "jobba", nisse: { rock: "#4a4a5a", skagg: false } }, { x: 640, typ: "ga", d: -200, tid: 8 }, { x: 110, typ: "bara", d: 220, tid: 9 }, { x: 560, typ: "jobba" }],
    },
    { // 7 Konsultfirman
      vagg: ["#e8ecf2", "#c8d0dc"],
      rekvisita: `
        <g transform="translate(60 20)"><rect x="0" y="0" width="200" height="110" rx="4" fill="#fff" stroke="#9aa4b4" stroke-width="4"/><path d="M 20 90 L 70 70 L 110 76 L 170 20" stroke="#3fa34a" stroke-width="5" fill="none"/><path d="M 160 20 L 172 18 L 170 30" stroke="#3fa34a" stroke-width="5" fill="none"/>
          <text x="100" y="104" text-anchor="middle" font-size="12" font-weight="900" fill="#33415c">${SPRAK === "sv" ? "SYNERGIER ↑ 34 %" : "SYNERGIES ↑ 34%"}</text><rect x="90" y="110" width="20" height="50" fill="#9aa4b4"/></g>
        <g transform="translate(320 160)"><ellipse cx="110" cy="-56" rx="130" ry="14" fill="#bfe2f5" opacity=".9"/><rect x="30" y="-56" width="8" height="56" fill="#9aa4b4"/><rect x="182" y="-56" width="8" height="56" fill="#9aa4b4"/>
          <rect x="70" y="-76" width="40" height="22" rx="2" fill="#444"/><rect x="72" y="-74" width="36" height="16" fill="#8fe3ff"/>${[140, 170].map((x) => `<rect x="${x}" y="-70" width="12" height="14" rx="2" fill="#fff"/>`).join("")}</g>
        <g transform="translate(640 160)"><rect x="0" y="-90" width="56" height="90" rx="6" fill="#2b2b33"/><rect x="10" y="-80" width="36" height="20" rx="3" fill="#8fe3ff"/><rect x="18" y="-38" width="20" height="16" fill="#fff"/></g>`,
      nissar: [{ x: 300, typ: "jobba", nisse: { rock: "#33415c", luva: "#33415c", skagg: false, tillbehor: ["glasogon", "slips"] } }, { x: 560, typ: "ga", d: -200, tid: 6, nisse: { rock: "#3a3a46", luva: "#3a3a46", skagg: false, tillbehor: ["slips"] } }, { x: 600, typ: "jobba", nisse: { rock: "#5a4a6a", skagg: false, tillbehor: ["glasogon"] } }, { x: 120, typ: "bara", d: 260, tid: 9 }, { x: 460, typ: "jobba", nisse: { rock: "#33415c", luva: "#33415c", tillbehor: ["slips"] } }],
    },
    { // 8 Poddstudion
      vagg: ["#4a3060", "#34204a"],
      rekvisita: `
        <g opacity=".35">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M ${60 + i * 80} 20 l 20 0 l -20 20 l 20 20 l -20 0 z" fill="#2a1840"/>`).join("")}</g>
        <g transform="translate(300 20)" class="onair"><rect x="0" y="0" width="140" height="40" rx="8" fill="#d4302c"/><text x="70" y="28" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">ON AIR</text></g>
        <g transform="translate(230 160)"><rect x="0" y="-56" width="280" height="12" rx="4" fill="#2a1a3a"/><rect x="20" y="-44" width="10" height="44" fill="#1a1028"/><rect x="250" y="-44" width="10" height="44" fill="#1a1028"/>
          ${[70, 210].map((x) => `<rect x="${x - 2}" y="-96" width="4" height="40" fill="#888"/><rect x="${x - 9}" y="-120" width="18" height="30" rx="9" fill="#333"/><g stroke="#666" stroke-width="1">${[-112, -106, -100].map((y) => `<line x1="${x - 8}" y1="${y}" x2="${x + 8}" y2="${y}"/>`).join("")}</g>`).join("")}</g>
        <g transform="translate(560 160)"><rect x="0" y="-60" width="160" height="40" rx="12" fill="#c8506a"/><rect x="0" y="-30" width="160" height="30" rx="8" fill="#a83a54"/><rect x="-10" y="-70" width="22" height="70" rx="10" fill="#c8506a"/><rect x="148" y="-70" width="22" height="70" rx="10" fill="#c8506a"/></g>`,
      nissar: [{ x: 300, typ: "jobba", figur: "tomtemor" }, { x: 440, typ: "jobba", nisse: { rock: "#f07ab0", skagg: false, tillbehor: ["mobil"] } }, { x: 640, typ: "jobba" }, { x: 120, typ: "ga", d: 120, tid: 7 }, { x: 60, typ: "bara", d: 200, tid: 9 }],
    },
    { // 9 Rymdbasen
      vagg: ["#16203a", "#0c1428"],
      rekvisita: `
        <g fill="#fff">${[[60, 30], [150, 60], [260, 24], [520, 40], [700, 70], [620, 20], [380, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join("")}</g>
        <circle cx="200" cy="50" r="22" fill="#d0663a"/><circle cx="194" cy="44" r="5" fill="#b0502a"/><circle cx="208" cy="58" r="3" fill="#b0502a"/>
        <g transform="translate(560 160)"><rect x="-50" y="-10" width="100" height="10" fill="#555"/>
          <g class="raket"><path d="M 0 -150 Q 22 -120 22 -60 L 22 -14 L -22 -14 L -22 -60 Q -22 -120 0 -150 Z" fill="#f4f4f8"/><path d="M 0 -150 Q 14 -132 18 -112 L -18 -112 Q -14 -132 0 -150 Z" fill="#d4302c"/>
            <circle cx="0" cy="-80" r="9" fill="#8fe3ff" stroke="#9aa" stroke-width="3"/><path d="M -22 -40 L -40 -14 L -22 -14 Z M 22 -40 L 40 -14 L 22 -14 Z" fill="#d4302c"/>
            <text x="0" y="-48" text-anchor="middle" font-size="9" font-weight="900" fill="#2b1d0e">JUL-1</text></g></g>
        <g transform="translate(260 160)"><rect x="0" y="-60" width="200" height="60" rx="6" fill="#3a4258"/><rect x="10" y="-52" width="60" height="30" rx="3" fill="#3fe07a" opacity=".85"/><rect x="80" y="-52" width="50" height="30" rx="3" fill="#ffb020" opacity=".85"/><rect x="140" y="-52" width="50" height="30" rx="3" fill="#8fe3ff" opacity=".85"/>
          ${[20, 40, 60, 100, 160].map((x, i) => `<circle cx="${x}" cy="-10" r="4" fill="${["#d4302c", "#3fe07a", "#ffd23f"][i % 3]}" class="blink" style="animation-delay:${i * 0.4}s"/>`).join("")}</g>`,
      nissar: [{ x: 330, typ: "jobba", nisse: { rock: "#c0c8d8", luva: "#e0e6f0", skagg: false } }, { x: 440, typ: "jobba", nisse: { rock: "#c0c8d8", luva: "#d4302c" } }, { x: 680, typ: "ga", d: -120, tid: 6 }, { x: 120, typ: "bara", d: 200, tid: 9 }, { x: 60, typ: "jobba" }],
    },
  ];

  // Färgerna på nissarna som jobbar (om våningen inte säger något annat)
  const NISSEFARGER = [
    { rock: "#5d7a9e" }, { rock: "#3f8f6a", skagg: false }, { rock: "#9a6a9e" }, { rock: "#c08a3e", luva: "#2f8f4e" },
    { rock: "#a14a3a", skaggFarg: "#d8d2c4" }, { rock: "#2f6fd0", skagg: false }, { rock: "#6a8f3e" }, { rock: "#d07a9a", skagg: false, luva: "#2f6fd0" },
  ];

  // En hel våning (inne i byggnaden, 746 × 160). antal = hur många nissar som jobbar där.
  function vaning(nr, antal) {
    const v = VANINGAR[nr];
    const id = "vagg" + nr;
    const nissar = v.nissar.slice(0, Math.max(1, Math.min(antal, v.nissar.length))).map((n, i) => {
      if (n.figur === "tomtemor") return `<g transform="translate(${n.x} 160)"><g class="n-jobba">${tomtemor()}</g></g>`;
      return arbetare(n.x, n.typ, { ...n, nisse: n.nisse || NISSEFARGER[(nr * 3 + i) % NISSEFARGER.length], fordrojning: i * 0.37, nr: nr + i });
    }).join("");
    return `
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v.vagg[0]}"/><stop offset="1" stop-color="${v.vagg[1]}"/></linearGradient></defs>
      <rect width="746" height="160" fill="url(#${id})"/>
      <g stroke="#000" stroke-width="2" opacity=".12"><line x1="0" y1="40" x2="746" y2="40"/><line x1="0" y1="80" x2="746" y2="80"/><line x1="0" y1="120" x2="746" y2="120"/></g>
      <circle cx="200" cy="50" r="110" fill="url(#g-lampsken)"/><circle cx="470" cy="50" r="110" fill="url(#g-lampsken)"/>
      <g stroke="#2a170b" stroke-width="2"><line x1="200" y1="0" x2="200" y2="15"/><line x1="470" y1="0" x2="470" y2="15"/></g>
      <g fill="#ffe9a8"><circle cx="200" cy="22" r="7"/><circle cx="470" cy="22" r="7"/></g>
      <path d="M 0 6 q 62 20 124 0 q 62 20 124 0 q 62 20 124 0 q 62 20 124 0 q 62 20 124 0 q 62 20 126 0" fill="none" stroke="#2f6b3a" stroke-width="5"/>
      <g class="slingor">${[62, 186, 310, 434, 558, 682].map((x, i) => `<circle cx="${x}" cy="16" r="4" fill="${["#ff5a5a", "#ffd23f", "#6ad1ff"][i % 3]}" style="animation-delay:${i * 0.25}s"/>`).join("")}</g>
      ${v.rekvisita}
      ${nissar}`;
  }

  // ---------- Bilder till luckorna (660 × 230) ----------
  function luckBild(lucka) {
    const vem = lucka.vem;
    const natt = `<rect width="660" height="230" rx="18" fill="#2c4478"/><g fill="#fff" opacity=".8">${[[40, 30], [140, 70], [380, 20], [580, 50], [520, 110], [240, 40], [620, 150], [90, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
      <path d="M 0 190 Q 220 172 660 190 L 660 212 Q 660 230 642 230 L 18 230 Q 0 230 0 212 Z" fill="url(#g-sno)"/>`;
    const skylt = (x, y, rot, rader, farg = "#d4302c", bredd = 150) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-3" y="0" width="6" height="${150 - y + 40}" fill="#6b4428"/><rect x="${-bredd / 2}" y="-44" width="${bredd}" height="${rader.length * 22 + 16}" rx="6" fill="#fff" stroke="#2b1d0e" stroke-width="3"/>${rader.map((r, i) => `<text x="0" y="${-18 + i * 22}" text-anchor="middle" font-size="18" font-weight="900" fill="${farg}">${r}</text>`).join("")}</g>`;
    const f = (x, s, inne) => `<g transform="translate(${x} 205) scale(${s})">${inne}</g>`;
    const sv = SPRAK === "sv";
    switch (lucka.nr) {
      case 2: return natt + skylt(150, 70, -5, [sv ? "GRÖT NU!" : "PUDDING NOW!"]) + f(150, 1.1, nisse({ rock: "#3f8f6a" })) + f(330, 1.4, figur("bosse")) +
        `<g transform="translate(372 102) rotate(-20)"><path d="M 0 -8 L 40 -22 L 40 22 L 0 8 Z" fill="#ffd23f" stroke="#b07a10" stroke-width="2"/><rect x="-10" y="-8" width="12" height="16" rx="3" fill="#2b2b33"/></g>` +
        skylt(520, 70, 4, sv ? ["SMÖRKLICK ÄR", "EN RÄTTIGHET"] : ["BUTTER IS A", "HUMAN RIGHT"], "#2f6fd0", 170) + f(520, 1.1, nisse({ rock: "#5d7a9e", skagg: false }));
      case 1: case 22: case 24: {
        const extra = lucka.nr === 24 ? `<use href="#slade" x="-90" y="-80" width="180" height="84" transform="translate(500 200) scale(1.1)"/>${klapp(470, 140, 1.3, 0)}${klapp(510, 138, 1.2, 2)}${klapp(490, 112, 1.1, 1)}<use href="#ren" x="-60" y="-110" width="130" height="112" transform="translate(630 200) scale(.7)"/>`
          : lucka.nr === 1 ? `<g transform="translate(470 60) rotate(6)"><rect width="150" height="110" rx="4" fill="#fff" stroke="#2b1d0e" stroke-width="2"/><text x="75" y="26" text-anchor="middle" font-size="15" font-weight="900" fill="#d4302c">${sv ? "SJUKINTYG" : "SICK NOTE"}</text>${[44, 60, 76].map((y) => `<path d="M 14 ${y} h 122" stroke="#bbb" stroke-width="2"/>`).join("")}<text x="75" y="100" text-anchor="middle" font-size="12" font-style="italic" fill="#2b1d0e">${sv ? "Akut julutmattning" : "Acute Christmas exhaustion"}</text></g>`
          : `<g transform="translate(480 205)">${nisse({ rock: "#5d7a9e" })}</g><g transform="translate(560 205)">${nisse({ rock: "#3f8f6a", skagg: false })}</g>`;
        return natt + extra + `<g transform="translate(220 222) scale(.6)">${tomten()}</g>`;
      }
      case 6: case 19: return `<rect width="660" height="230" rx="18" fill="#34204a"/><g transform="translate(250 30)"><rect width="160" height="44" rx="8" fill="#d4302c"/><text x="80" y="31" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">ON AIR</text></g>
        <rect x="160" y="160" width="340" height="14" rx="4" fill="#2a1a3a"/>` + f(260, 1.4, figur("tomtemor")) +
        `<g transform="translate(330 120)"><rect x="-3" y="0" width="5" height="40" fill="#888"/><rect x="-11" y="-30" width="22" height="34" rx="11" fill="#333"/></g>` +
        (lucka.nr === 19 ? `<g transform="translate(500 70)"><rect width="120" height="40" rx="8" fill="#fff"/><text x="60" y="28" text-anchor="middle" font-size="18" font-weight="900" fill="#2b1d0e">👂 14</text></g>` : "");
      case 4: case 17: return natt + `<g transform="translate(330 210) scale(1.6)"><use href="#ren" x="-60" y="-110" width="130" height="112"/></g>
        <rect x="398" y="38" width="44" height="9" rx="4" fill="#ff5a8a"/>` +
        (lucka.nr === 17 ? `<g transform="translate(180 150) rotate(-20)"><path d="M 0 0 l 60 -10 l 4 16 l -60 10 z" fill="#d4302c"/><circle cx="-6" cy="8" r="18" fill="#d4302c"/><circle cx="-6" cy="8" r="6" fill="#2b1d0e"/></g><text x="520" y="80" font-size="36" fill="#fff">♪ ♫</text>`
          : `<rect x="120" y="190" width="160" height="12" rx="6" fill="#8a4fd0"/><g transform="translate(560 120)"><rect x="-8" y="0" width="16" height="70" rx="3" fill="#888"/><rect x="-24" y="-8" width="48" height="12" rx="4" fill="#555"/></g>`);
      case 5: case 18: return `<rect width="660" height="230" rx="18" fill="#e8ecf2"/>
        <g transform="translate(380 30)"><rect width="230" height="140" rx="4" fill="#fff" stroke="#9aa4b4" stroke-width="4"/><path d="M 20 120 L 80 90 L 130 100 L 200 30" stroke="#3fa34a" stroke-width="6" fill="none"/><text x="115" y="134" text-anchor="middle" font-size="13" font-weight="900" fill="#33415c">${lucka.nr === 5 ? (sv ? "JULGLÄDJE +34 %" : "CHRISTMAS JOY +34%") : (sv ? "SIDA 1 AV 212" : "SLIDE 1 OF 212")}</text></g>
        <rect x="0" y="200" width="660" height="30" rx="0" fill="#c8d0dc"/>` + f(240, 1.6, figur("kenneth"));
      case 3: case 11: case 21: return natt + `<g transform="translate(400 205)">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${(i % 3) * 52}" y="${-50 - Math.floor(i / 3) * 46}" width="48" height="44" fill="#c8a070" stroke="#a07a4a" stroke-width="2"/>`).join("")}</g>` +
        (lucka.nr === 21 ? `<use href="#slade" x="-90" y="-80" width="180" height="84" transform="translate(470 200) scale(1.1)"/><circle cx="545" cy="160" r="9" fill="#c8102e"/>` : "") +
        (lucka.nr === 11 ? `<g fill="#fff">${[...Array(30)].map((_, i) => `<circle cx="${(i * 97) % 660}" cy="${(i * 53) % 190}" r="${2 + (i % 3)}"/>`).join("")}</g>` : "") + f(220, 1.6, figur("gunnel"));
      case 7: case 23: return `<rect width="660" height="230" rx="18" fill="#8a5634"/><rect x="100" y="150" width="460" height="16" rx="3" fill="#4a2a14"/>${klapp(380, 150, 2.2, 1)}${klapp(470, 150, 1.6, 0)}
        <g transform="translate(560 130)"><circle r="26" fill="#e9dcb8" stroke="#c9b48e" stroke-width="4"/><circle r="11" fill="#8a5634"/></g>` + f(240, 1.6, figur("berit"));
      case 8: case 16: return `<rect width="660" height="230" rx="18" fill="#2a3650"/><g transform="translate(360 40)"><rect width="200" height="130" rx="8" fill="#111"/><rect x="8" y="8" width="184" height="114" fill="${lucka.nr === 8 ? "#d4302c" : "#3a8fd0"}"/>
        <text x="100" y="78" text-anchor="middle" font-size="${lucka.nr === 8 ? 44 : 60}" font-weight="900" fill="#fff">${lucka.nr === 8 ? "!!!" : "🦕"}</text></g>` + f(240, 1.6, figur("jonny"));
      case 9: return natt + `<g transform="translate(480 190)">${[0, 1, 2].map((i) => `<g transform="translate(${i * 50 - 50} ${i === 1 ? -6 : 0})"><path d="M -18 0 Q -20 -14 -8 -16 Q -10 -28 2 -30 Q 6 -40 10 -32 Q 22 -28 16 -16 Q 26 -14 20 0 Z" fill="url(#g-guld)"/></g>`).join("")}</g>` + f(260, 1.6, figur("morfar"));
      case 10: return `<rect width="660" height="230" rx="18" fill="#efe6d4"/><g transform="translate(420 110)"><rect x="0" y="0" width="180" height="80" fill="#c8a070"/><rect x="-6" y="-14" width="192" height="20" fill="#d8b080"/>
        ${[0, 1, 2, 3, 4].map((i) => `<rect x="${20 + i * 30}" y="${-34 - (i % 2) * 8}" width="26" height="36" fill="#fff" stroke="#bbb" transform="rotate(${i * 7 - 14} ${33 + i * 30} 0)"/>`).join("")}</g>` + f(250, 1.6, figur("rut"));
      case 13: return `<rect width="660" height="230" rx="18" fill="#1b2a4a"/><circle cx="330" cy="110" r="140" fill="url(#g-guldsken)" opacity=".5"/>` + f(200, 1.1, nisse({ rock: "#fbfbff", luva: "#fbfbff" })) + f(330, 1.5, figur("lucia")) + f(460, 1.1, nisse({ rock: "#fbfbff", luva: "#fbfbff", skagg: false }));
      case 14: return `<rect width="660" height="230" rx="18" fill="#f8d0e0"/><circle cx="440" cy="100" r="70" fill="none" stroke="#fff" stroke-width="14" opacity=".9"/>${klapp(470, 200, 2, 3)}` + f(280, 1.6, figur("nicki"));
      case 15: return `<rect width="660" height="230" rx="18" fill="#1f3f8f"/><g transform="translate(500 100)">${[...Array(12)].map((_, i) => { const a = (i / 12) * Math.PI * 2; return `<path transform="translate(${Math.cos(a) * 50} ${Math.sin(a) * 50})" d="M 0 -7 L 2 -2 L 7 -2 L 3 1 L 5 7 L 0 3 L -5 7 L -3 1 L -7 -2 L -2 -2 Z" fill="#ffd23f"/>`; }).join("")}</g>
        <rect x="0" y="200" width="660" height="30" fill="#163070"/>` + f(250, 1.6, figur("direktiv"));
      case 20: return natt + `<g transform="translate(480 200)"><rect x="-70" y="-70" width="140" height="70" fill="#b0703a"/><path d="M -84 -66 L 0 -130 L 84 -66 Z" fill="#8a4a22"/><path d="M -84 -66 L 0 -130 L 84 -66" stroke="#fff" stroke-width="6" fill="none" stroke-dasharray="10 6"/>
        <rect x="-50" y="-52" width="28" height="24" fill="#ff8ab0"/><rect x="22" y="-52" width="28" height="24" fill="#8ad0ff"/><rect x="-14" y="-40" width="28" height="40" fill="#6a3a1a"/><rect x="30" y="-150" width="14" height="40" fill="#fff"/><path d="M 30 -140 l 14 -6 M 30 -128 l 14 -6 M 30 -116 l 14 -6" stroke="#d4302c" stroke-width="4"/></g>` + f(240, 1.6, figur("bygglov"));
      case 12: return `<rect width="660" height="230" rx="18" fill="#8a5634"/><rect x="60" y="150" width="540" height="18" rx="4" fill="#fff"/>
        ${[120, 220, 320, 420, 520].map((x, i) => `<ellipse cx="${x}" cy="148" rx="30" ry="8" fill="#e8e0d0"/><circle cx="${x}" cy="${142}" r="${10 + (i % 2) * 4}" fill="${["#d0806a", "#c8a050", "#a05040", "#e8c070", "#7a9a5a"][i]}"/>`).join("")}` +
        f(150, 1.1, figur("bosse")) + f(330, 1.1, figur("kenneth")) + f(510, 1.1, nisse({ rock: "#3f8f6a" }));
      default: return natt + f(330, 1.6, figur(vem));
    }
  }

  // ---------- Våningsskylt, knappar och byggnad ritas i game.js ----------
  return { DEFS, nisse, figur, nisseFigur, tomten, vaning, luckBild, klapp, VANINGAR };
})();
