// =====================================================================
//  FIGURER – de som kliver in i bild, ritade som SVG
//  Alla byggs av samma delar. Ändra utseendet i UTSEENDE.
// =====================================================================
const UTSEENDE = {
  pernilla: { hy: "#f3c9ac", har: "#d9a650", frisyr: "page", troja: "#7fa79a", krage: "#f6efe2", detalj: "kort", min: "snall", halsband: true },
  chef: { hy: "#e9b594", har: "#5b4a42", frisyr: "bakat", troja: "#2f4058", krage: "#e8eef5", detalj: "vast", min: "artig", skagg: true },
  bastisen: { hy: "#edbf9c", har: "#c98f4e", frisyr: "bakat", troja: "#e9edf0", krage: "#3f9d8f", detalj: "ingen", min: "glad" },
  jonas: { hy: "#f0c4a3", har: "#a65a2e", frisyr: "rufs", troja: "#e0a83c", krage: "#fff7e6", detalj: "kort", min: "glad" },
  vidar: { hy: "#d9a37e", har: "#2b2530", frisyr: "lugg", troja: "#6b4c78", krage: "#54395f", detalj: "polo", min: "slug" },
  stjarnan: { hy: "#8f5b3e", har: "#241a1a", frisyr: "knut", troja: "#b8433a", krage: "#fbf3ea", detalj: "kavaj", min: "lugn" },
  elsa: { hy: "#f2cdb2", har: "#6b4226", frisyr: "knut", troja: "#8fb6cf", krage: "#ffffff", detalj: "kort", min: "glad" },
  birgitta: { hy: "#ecc6ab", har: "#b9b7b4", frisyr: "page", troja: "#3c4a42", krage: "#e9e3d6", detalj: "kavaj", min: "bestamd", halsband: true },
  vd: { hy: "#eac2a4", har: "#3a2c28", frisyr: "page", troja: "#e6dccb", krage: "#fbf7ef", detalj: "kavaj", min: "snall", halsband: true },
  ekonomi: { hy: "#e8bd9e", har: "#a9a39a", frisyr: "bakat", troja: "#6f7d5c", krage: "#f2efe4", detalj: "vast", min: "bestamd" },
  juridik: { hy: "#c98f68", har: "#1f1a1e", frisyr: "lugg", troja: "#5b2f45", krage: "#f7eef0", detalj: "kavaj", min: "slug" },
  it: { hy: "#e6b996", har: "#7a5a3c", frisyr: "rufs", troja: "#3b3f46", krage: "#2b2e33", detalj: "polo", min: "lugn", skagg: true },
  marknad: { hy: "#f4cbb0", har: "#c2552d", frisyr: "page", troja: "#e07a6a", krage: "#fff0e2", detalj: "ingen", min: "glad", halsband: true },
  konsult: { hy: "#e9bb95", har: "#2f2620", frisyr: "bakat", troja: "#1f3a5f", krage: "#ffffff", detalj: "kavaj", min: "artig" },
  aklagare: { hy: "#e2b699", har: "#8d8d92", frisyr: "bakat", troja: "#17181d", krage: "#f4f4f4", detalj: "kavaj", min: "bestamd" },
};

function ritaFigur(vem) {
  const u = UTSEENDE[vem], mork = "#2a211f";
  const bak = {
    page: `<path d="M78 150C70 62 108 34 150 34s82 28 73 118c-2 30 4 58-6 74H84c-10-16-4-46-6-76Z"/>`,
    knut: `<circle cx="150" cy="36" r="30"/>`,
    lugg: `<path d="M84 150C74 66 110 42 150 42s78 26 67 110l-6 40H90Z"/>`,
  }[u.frisyr] || "";
  const fram = {
    page: `<path d="M92 146c-6-66 24-92 60-92s64 24 56 92c-10-30-26-46-50-58-14 24-42 32-66 58Z"/>`,
    bakat: `<path d="M94 128c-8-54 20-80 58-80s62 24 54 80c-4-22-12-36-22-42-24 8-50 6-68-2-10 8-18 22-22 44Z"/>`,
    rufs: `<path d="M92 134c-10-40 4-64 20-68-2-10 8-18 18-14 6-12 24-12 30-2 12-8 26 0 26 12 16 4 28 30 20 72-6-20-12-30-20-36-10 6-20 4-26-4-8 10-22 10-28 2-8 10-30 12-40 38Z"/>`,
    lugg: `<path d="M90 140c-6-62 22-88 60-88s66 24 60 88c-4-14-8-24-14-32-34 4-70-2-86-20-2 22-12 36-20 52Z"/>`,
    knut: `<path d="M94 126c-6-50 22-74 56-74s62 24 56 74c-8-26-26-42-56-42s-48 16-56 42Z"/>`,
  }[u.frisyr];
  const bryn = {
    snall: `<path d="M112 122q12-9 24-4M164 118q12-5 24 4"/>`,
    glad: `<path d="M110 116q13-11 26-4M164 112q13-7 26 4"/>`,
    bestamd: `<path d="M110 118l28 6M190 118l-28 6"/>`,
    artig: `<path d="M111 121q13-5 27 0M162 121q14-5 27 0"/>`,
    slug: `<path d="M110 126l28-2M162 116q14-8 28 2"/>`,
    lugn: `<path d="M112 121h25M163 121h25"/>`,
  }[u.min];
  const mun = {
    snall: `<path d="M126 184q24 20 48 0q-24 6-48 0Z" fill="#fff" stroke="#a8483f" stroke-width="4"/>`,
    glad: `<path d="M124 180q26 32 52 0Z" fill="#7a2a2a" stroke="${mork}" stroke-width="3"/><path d="M130 182h40l-4 7h-32Z" fill="#fff"/>`,
    bestamd: `<path d="M130 188h40" stroke="${mork}" stroke-width="5"/>`,
    artig: `<path d="M128 182q22 16 44 0q-22 4-44 0Z" fill="#fff" stroke="#6b2f28" stroke-width="3"/>`,
    slug: `<path d="M130 188q24 6 42-8" stroke="${mork}" stroke-width="4"/>`,
    lugn: `<path d="M132 186q18 8 36 0" stroke="#5c2a22" stroke-width="5"/>`,
  }[u.min];
  const detalj = {
    kort: `<path d="M118 262l28 84 36-84" stroke="#3d6e8f" stroke-width="6"/><rect x="126" y="342" width="42" height="54" rx="5" fill="#fff" stroke="#c9ced6" stroke-width="2"/><circle cx="147" cy="360" r="8" fill="${u.har}" stroke="none"/><path d="M134 379h26M138 387h18" stroke="#9aa5b1" stroke-width="3"/>`,
    vast: `<path d="M150 292v130" stroke="#1d2a3b" stroke-width="4"/><path d="M80 322h50M170 322h50M74 356h56M170 356h56M72 390h58M170 390h58" stroke="#263549" stroke-width="4"/>`,
    kavaj: `<path d="M112 254l-20 34 24 10-8 22 42 102M188 254l20 34-24 10 8 22-42 102" stroke="rgba(0,0,0,.35)" stroke-width="4"/>`,
    polo: `<path d="M120 232q30 18 60 0v26q-30 18-60 0Z" fill="${u.krage}" stroke="none"/>`,
  }[u.detalj] || "";
  return `<svg viewBox="0 0 300 420" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <g fill="${u.har}">${bak}</g>
    <path d="M20 430C22 320 50 282 118 256h64c68 26 96 64 98 174Z" fill="${u.troja}"/>
    <path d="M124 210h52v48q-26 28-52 0Z" fill="${u.hy}"/><path d="M124 222q26 22 52 0v10q-26 22-52 0Z" fill="rgba(60,20,10,.16)"/>
    ${u.detalj === "polo" ? "" : `<path d="M120 246l30 46 30-46 14 12-44 66-44-66Z" fill="${u.krage}"/>`}
    ${detalj}
    ${u.halsband ? `<g fill="#fff" stroke="#d8d2c6" stroke-width="1"><circle cx="126" cy="250" r="5"/><circle cx="133" cy="260" r="5"/><circle cx="142" cy="267" r="5"/><circle cx="153" cy="268" r="5"/><circle cx="163" cy="263" r="5"/><circle cx="171" cy="254" r="5"/></g>` : ""}
    <g class="huvud">
      <ellipse cx="91" cy="150" rx="11" ry="17" fill="${u.hy}"/><ellipse cx="209" cy="150" rx="11" ry="17" fill="${u.hy}"/>
      <path d="M93 134c0-50 24-76 57-76s57 26 57 76c0 56-24 96-57 96s-57-40-57-96Z" fill="${u.hy}"/>
      ${u.skagg ? `<path d="M94 150c4 58 24 84 56 84s52-26 56-84c-8 18-16 22-28 22-10 0-18-2-28-2s-18 2-28 2c-12 0-20-4-28-22Z" fill="${u.har}"/><rect x="124" y="177" width="52" height="22" rx="11" fill="${u.hy}"/>` : ""}
      <circle cx="112" cy="170" r="11" fill="rgba(214,90,70,.18)"/><circle cx="188" cy="170" r="11" fill="rgba(214,90,70,.18)"/>
      <g class="ogon"><ellipse cx="125" cy="142" rx="11" ry="${u.min === "slug" ? 6 : 9}" fill="#fff"/><ellipse cx="175" cy="142" rx="11" ry="${u.min === "slug" ? 6 : 9}" fill="#fff"/><circle cx="${u.min === "slug" ? 129 : 125}" cy="142" r="5.5" fill="${mork}"/><circle cx="${u.min === "slug" ? 179 : 175}" cy="142" r="5.5" fill="${mork}"/></g>
      <g stroke="${u.har === "#d9a650" ? "#a87b33" : u.har}" stroke-width="5">${bryn}</g>
      <path d="M149 146q-7 16 4 18" stroke="rgba(80,30,15,.4)" stroke-width="4"/>
      <g class="mun">${mun}</g>
      <g fill="${u.har}">${fram}</g>
    </g>
  </svg>`;
}
