// =====================================================================
//  VÄRLDEN – det som gör att allt hänger ihop över sex veckor
//
//  Utfall, relationer, kunskap, beslutsmejl där tiden stannar, affärer,
//  fika, lektioner, teamet, aktier, titlar, helger, sparning och sluten.
//  Innehållet står i innehall/. Reglerna för det står i VARLDEN.md.
// =====================================================================
const V = {
  svarstid: 10,          // Sekunder man har på sig när svaren syns i ett beslutsmejl …
  trottid: 6.5,          // … och när energin är låg
  fika: 3, lektioner: 1, // Så många gånger om dagen
  ogonblick: [13, 26],   // Sekunder mellan de små sakerna i kanten
  titlar: ["Account Executive", "Senior Account Executive", "Teamledare", "Head of Corporate Accounts", "Divisionschef", "Vd"],
  lon: [6000, 14000, 21000, 34000, 58000, 90000],
  provision: [1, 2, 3, 4, 5, 6],   // Så många gånger bättre provision per titel
  // De fyra vägarna uppåt, och hur stark man måste vara för titel 1–5. Man behöver flera på en gång.
  salj: [.3, 1.4, 4, 8, 13], folk: [2, 3, 5, 6, 8], kan: [3, 6, 8, 10, 12], luft: [30, 45, 60, 70, 75], krav: [1, 2, 2, 3, 3], minF: [50, 55, 60, 62, 65],
  rik: 400000, pension: 1000000,
  kurs: { 12: 100, 13: 104, 14: 101, 15: 112, 16: 119, 17: 117, 18: 128, 19: 134, 20: 146, 21: 171, 22: 196, 23: 214, 24: 239, 25: 268, 26: 257, 27: 221, 28: 148, 29: 163, 30: 159 },
};
const PERSONER = ["pernilla", "chef", "stjarnan", "bastisen", "vidar", "dimman", "jonas", "elsa", "birgitta", "vd", "ekonomi", "juridik", "it", "marknad", "konsult", "mamma"];
const KUNSKAP = { rapport: "Rapportmallen", pres: "Presentationer", system: "Säljsystemet", avtal: "Avtal", makro: "Makrot" };
const nyVarld = () => ({ rel: Object.fromEntries(PERSONER.map((p) => [p, 0])), kan: { rapport: 0, pres: 0, system: 0, avtal: 0, makro: 0 }, titel: 0, salt: 0, senare: [], aff: {}, aktier: 0, fikat: {}, team: {}, intro: {}, last: {} });
const vecka = () => Math.ceil((S.dag || 1) / 5), klamma = (v, a, b) => Math.max(a, Math.min(b, v));
const plus = (n) => (n > 0 ? "+" : "−") + kr(Math.abs(n));
const valdag = (d) => d - S.dag === 1 ? "i morgon" : (d - 1) % 5 < (S.dag - 1) % 5 ? DAGAR[(d - 1) % 5] + " nästa vecka" : "på " + DAGAR[(d - 1) % 5];

// ---------- utfall: allt som ett val kan ställa till med ----------
function utfall(u) {
  if (!u) return;
  if (u.e) { const { K, ...m } = u.e; andra(m); if (K) { S.konto += K; notis(`<b>Banken</b>${plus(K)}`, "", 3600); } }
  let minns = null;
  for (const k in u.r || {}) { S.rel[k] = klamma(S.rel[k] + u.r[k], -5, 5); if (k !== "mamma" && (!minns || Math.abs(u.r[k]) > Math.abs(u.r[minns]))) minns = k; }
  if (minns) minnet(minns);
  Object.assign(S.gjort, u.f);
  for (const k in u.kan || {}) S.kan[k] = Math.max(S.kan[k], klamma(S.kan[k] + u.kan[k], 0, 2));
  if (u.sparken) { S.sparkas = u.sparken; upptagen = true; vanta(3200).then(() => { upptagen = false; S.F = 0; visaMatare(); dagSlut?.(); }); }
  if (u.salt) sald(u.salt[0], u.salt[1], u.salt[2] * V.provision[S.titel]);
  if (u.sen) S.senare.push({ dag: S.dag + u.sen[0], id: u.sen[1] });
}
// Man får veta att någon la märke till det, men aldrig om det var bra
const MINNS = ["la det på minnet.", "noterade det.", "kommer ihåg det här.", "sa inget om det.", "såg det."];
function minnet(vem) {
  if (S.sagt["minns" + vem] === S.dag || hopp) return; S.sagt["minns" + vem] = S.dag;
  document.querySelector(".minnet")?.remove();
  const p = document.createElement("p"); p.className = "minnet"; p.textContent = NAMN[vem].split(",")[0] + " " + MINNS[Math.random() * MINNS.length | 0];
  $("dator").append(p); vanta(3200).then(() => p.remove());
}

// ---------- scener ----------
async function korSteg(l) {
  for (let i = 0; i < l.length; i++) {
    const s = l[i], nasta = l[i + 1];
    if (typeof s === "string") {
      if (!nasta?.val) { await sag(s); continue; }
      i++; if (MANUS[s][0] === "berattare") { await sag(s); await valt_(nasta.val[await valUtan(nasta.val)][1]); continue; } const v = await fraga(s, nasta.val.map((x, j) => [j, x[0]])); await valt_(nasta.val[v][1]);
    } else if (s.val) await valt_(s.val[await valUtan(s.val)][1]);
    else if (s.om) await korSteg((s.om(S) ? s.da : s.annars) || []);
    else if (s.gor === "lova") {
      landa(); if ($("prat").hidden && hoppad) await sag(hoppad, false);
      const r = await reglage(); S.gjort.v4lova = r.zon; andra(FOLJD[r.zon]); if (r.zon !== "noll") S.affarer.push({ namn: "Halleby Logistik", v: r.v });
    }
  }
}
// Val som inte följer direkt på en replik: rutan visas med ens eget namn
function valUtan(val) { landa(); if ($("prat").hidden) { $("vem").textContent = S.namn; $("replik").textContent = "…"; $("prat").hidden = false; } return valj(val.map((x, j) => [j, x[0]])); }
async function valt_(u) { if (u.sag) await korSteg(u.sag); utfall(u); }
const personerI = (l, ut = new Set()) => { for (const s of l || []) { if (typeof s === "string") ut.add(MANUS[s]?.[0]); else { personerI(s.da, ut); personerI(s.annars, ut); for (const v of s.val || []) personerI(v[1].sag, ut); } } return ut; };
async function spelaScen(id) {
  const sc = SCENER[id]; if (!sc || S.F <= 0 && !id.startsWith("sparken") || sc.om && !sc.om(S)) return;
  if (sc.plats === "mote") await startaMote(sc.titel || "Stora mötet", [...personerI(sc.steg)].filter((v) => v && v !== "berattare" && v !== "du"));
  else if (sc.plats === "telefon") await telefon(false, sc.namn || "Okänt nummer");
  await korSteg(sc.steg);
  if (sc.plats === "mote") await lamnaMote(); else { if (sc.plats) lagtPa(); await gar(); }
}

// ---------- mejl och fika läses upp av den som säger det ----------
// Finns ingen fil tar det lika lång tid som att läsa texten.
const mejlnyckel = (m) => m.id ? "mejl/" + m.id : null;
let laser = null;
async function lasUpp(nyckel) { if (!nyckel || laser === nyckel) return null; laser = nyckel; const r = await startaRost(nyckel); if (r) r.slut.then(() => { if (laser === nyckel) laser = null; }); else laser = null; return r; }

// ---------- beslutsmejl: tiden stannar tills man har svarat ----------
const iFokus = () => { const m = oppet === "mejl" && valt; return m && m.val && !m.klar ? m : null; };
const last_ = () => { const m = iFokus(); return !!m && m.las <= 0; };
function fokusTick(dt) {
  const m = iFokus(); document.body.classList.toggle("fokus", !!m);
  if (!m) return false;
  if (m.las === undefined) { m.las = klamma(.7 + m.text.length * .021, 1.2, 5); m.tot = S.E < 25 ? V.trottid : V.svarstid; m.kvar = m.tot; const l = m.las; lasUpp(mejlnyckel(m)).then((r) => { if (r && m.las > 0) m.las = Math.max(l, r.ms / 1000); }); }
  if (m.las > 0) { m.las -= dt; if (m.las <= 0) { ritaFonster(); const r = $("fonster").querySelector(".beslut"); r?.scrollIntoView({ block: "nearest" }); } return true; }
  const fore = Math.ceil(m.kvar); m.kvar -= dt; orord = 0;
  const b = $("fonster").querySelector(".beslut .tid i"); if (b) b.style.width = Math.max(0, m.kvar / m.tot * 100) + "%";
  if (m.kvar < 4 && Math.ceil(m.kvar) !== fore) ton(150, .09, "sine", .16, 0, 60);
  if (m.kvar <= 0) svaraVal(m, -1);
  return true;
}
function svaraVal(m, i) {
  if (m.klar) return;
  const v = i < 0 ? { e: { F: -2 }, efter: HANNINTE, ...m.tyst } : m.val[i];
  tystRost(); m.klar = i < 0 ? "tyst" : "val"; m.svar = v.s || ""; m.efter = v.efter || ""; nyssKlar = true; if (m !== paborjat) kostaOvertid();
  dagens[m.klar] = (dagens[m.klar] || 0) + 1; S.tid += .6; document.body.classList.remove("fokus");
  if (i >= 0 && v.e?.E === undefined) andra({ E: -1 });
  i < 0 ? LJUD.dalig() : LJUD.pling(); utfall(v); ritaFonster(); visaIkoner(); if (m.efter) lasUpp(efterNyckel(m.efter));
}
const ritaBeslut = (m, i) => m.las > 0 || m.las === undefined ? '<div class="beslut vantar">…</div>'
  : `<div class="beslut"><div class="tid"><i style="width:${m.kvar / m.tot * 100}%"></i></div>${m.val.map((v, j) => `<button type="button" data-svar="${j}" data-m="${i}">${v.k}</button>`).join("")}</div>`;

// ---------- affärer ----------
const affaren = (id) => AFFARER.find((a) => a.id === id);
const affarKlar = (id) => { const s = S.aff[id]; return !s.slut && s.nar <= S.dag; };
const antalAffarer = () => Object.keys(S.aff).filter((k) => affaren(k) && affarKlar(k)).length;
const saknar = (k) => !k ? "" : Object.entries(k.kan || {}).filter(([n, v]) => S.kan[n] < v).map(([n, v]) => `Kräver ${KUNSKAP[n]}, nivå ${v}`)[0] || Object.entries(k.rel || {}).filter(([n, v]) => S.rel[n] < v).map(([n]) => `Kräver att ${NAMN[n].split(",")[0]} litar på dig`)[0] || (k.titel > S.titel ? `Kräver titeln ${V.titlar[k.titel]}` : "");
function nyAffar(a) { if (S.aff[a.id]) return; S.aff[a.id] = { steg: 0, nar: S.dag, ny: true }; visaIkoner(); LJUD.pling(); notis(`<b>Ny möjlighet: ${a.namn}</b>${a.typ}`, "", 5600, () => { oppenAffar = a.id; oppna("affarer"); }, "affarer"); if (oppet === "affarer") ritaFonster(); }
let oppenAffar = null, affarSvar = null;
const SLUTORD = { salt: "Såld", dod: "Borta", luft: "Rapporterad som såld" };
function ritaAffarer() {
  const idn = Object.keys(S.aff).filter(affaren), a = oppenAffar && affaren(oppenAffar), s = a && S.aff[a.id];
  if (a && s) {
    s.ny = false; const steg = a.steg[s.steg], fram = `<div class="stegen">${a.steg.map((_, i) => `<i class="${i < s.steg || s.slut ? "gjort" : i === s.steg ? "nu" : ""}"></i>`).join("")}</div>`;
    const topp = `<button class="tillbaka alltid" data-affar="">‹ Alla affärer</button><h3 class="affarnamn">${a.namn}<small>${a.typ} · ${milj(a.varde)}</small></h3>${fram}`;
    if (affarSvar) return topp + `<p class="utfall">${affarSvar}</p><button class="knapp stark bred" data-affar="${affarKlar(a.id) ? a.id : ""}">${affarKlar(a.id) ? "Vidare" : "Klar"}</button>`;
    if (s.slut) return topp + `<p class="utfall">${s.sist}</p><p class="dov">${SLUTORD[s.slut]}</p>`;
    if (s.nar > S.dag) return topp + `<p class="utfall">${s.sist}</p><p class="dov">Nästa steg ${valdag(s.nar)}.</p>`;
    return topp + `${s.steg ? "" : `<p class="dov">${a.hur}</p>`}<p>${steg.text}</p><div class="alternativ">${steg.val.map((v, i) => { const l = saknar(v.kraver); return `<button class="knapp" data-affarval="${i}" ${l || S.E < 3 ? "disabled" : ""}>${v.k}${l ? `<small>🔒 ${l}</small>` : ""}</button>`; }).join("")}</div>${S.E < 3 ? '<p class="dov">Du orkar inte fatta några beslut.</p>' : ""}`;
  }
  // Tre högar: det man kan göra något åt nu, det som ligger hos kunden och det som är avgjort
  const rad = (id) => { const x = affaren(id), t = S.aff[id], min = !t.slut && affarKlar(id); return `<button class="affarrad ${t.slut || (min ? "min" : "vantar")}" data-affar="${id}"><span><b>${x.namn}</b><small>${t.slut ? SLUTORD[t.slut] : !min ? "Hör av sig " + valdag(t.nar) : t.ny ? "Ny · " + x.typ : "Väntar på ditt beslut"}</small></span><em>${milj(t.varde || x.varde)}</em></button>`; };
  const hog = (namn, l, tomt = "") => l.length || tomt ? `<h4 class="hog">${namn}${l.length ? `<i>${l.length}</i>` : ""}</h4>${l.map(rad).join("") || `<p class="dov">${tomt}</p>`}` : "";
  const aktiva = idn.filter((k) => !S.aff[k].slut), slutna = ["salt", "luft", "dod"].flatMap((t) => idn.filter((k) => S.aff[k].slut === t));
  const annat = +(S.salt - slutna.reduce((n, k) => n + (S.aff[k].slut === "salt" ? S.aff[k].varde || 0 : 0), 0)).toFixed(2);
  return `<dl class="siffror"><dt>Sålt på riktigt</dt><dd>${milj(+S.salt.toFixed(2))}</dd></dl>${annat >= .01 ? `<p class="dov varav">Varav ${milj(annat)} via Tratten, telefonen och teamet</p>` : ""}` +
    (idn.length ? hog("Din tur", aktiva.filter(affarKlar), "Inget att göra här just nu.") + hog("Kundens tur", aktiva.filter((k) => !affarKlar(k)).sort((x, y) => S.aff[x].nar - S.aff[y].nar)) + hog("Avgjorda", slutna) : '<p class="dov">Inga affärer än. De brukar komma från håll man inte väntar sig.</p>');
}
function affarVal(i) {
  const a = affaren(oppenAffar), s = S.aff[a.id], v = a.steg[s.steg].val[i]; if (affarSvar || saknar(v.kraver) || S.E < 3) return;
  const u = v.chans && Math.random() > v.chans ? v.miss : v; nyssKlar = true; kostaOvertid(); S.tid += 2;
  if (u.e?.E === undefined) andra({ E: -2 });
  utfall(u); affarSvar = s.sist = u.text; dagens.affar = (dagens.affar || 0) + 1;
  if (typeof u.till === "number") { s.steg = u.till; s.nar = S.dag + (u.vanta ?? 1); LJUD.pling(); }
  else {
    s.slut = u.till; s.varde = u.varde ?? v.varde ?? a.varde;
    if (u.till === "salt") { sald(a.namn, s.varde, (u.prov ?? v.prov ?? Math.max(500, s.varde * 10000)) * V.provision[S.titel]); }
    else if (u.till === "luft") { S.affarer.push({ namn: a.namn, v: s.varde }); andra({ L: Math.round(klamma(6 + s.varde * 5, 6, 22)), F: 4 }); LJUD.bra(); }
    else LJUD.dalig();
  }
  ritaFonster(); visaIkoner();
}
function sald(namn, varde, prov, antal) {
  S.salt += varde; S.konto += prov; S.sma.push({ namn, riktig: true, sald: true, antal: antal || milj(+varde.toFixed(2)) }); S.gjort.sald = (S.gjort.sald || 0) + 1;
  andra({ F: 3, L: -Math.round(klamma(2 + varde * 4, 2, 14)) }); LJUD.kassa(); notis(`<b>Såld: ${namn}</b>Provision ${kr(prov)}`, "bra", 6000, () => oppna("banken"), "banken");
}

// ---------- fikarummet ----------
let fikar = null;
const FIKAROLL = { pernilla: "HR", chef: "Chefen", stjarnan: "Account Executive i 11 år", bastisen: "Account Executive i 4 år", vidar: "Account Executive i 7 år", dimman: "Senior Something i 14 år", jonas: "Account Executive", elsa: "Praktikant", birgitta: "Divisionschef", vd: "Vd", ekonomi: "Ekonomi", juridik: "Juridik", it: "IT", marknad: "Marknad", konsult: "Konsult" };
const FIKAFRAN = { ekonomi: 2, juridik: 3, it: 2, marknad: 2, elsa: 11, birgitta: 13, konsult: 17, vd: 26, vidar: 2, jonas: 2, stjarnan: 2, bastisen: 2 };
const niva = (p) => { const r = S.rel[p]; return r <= -3 ? 0 : r < 0 ? 1 : r < 2 ? 2 : r < 4 ? 3 : 4; };
const fikaSamtal = (p) => FIKA[p]?.samtal.findIndex((s, i) => !S.fikat[p + i] && S.dag >= s.fran && S.dag <= s.till && (!s.om || s.om(S)));
const fikaRoll = (p) => p === "bastisen" && S.dag > 15 ? "Teamledare" : p === "jonas" && S.dag > 22 ? "Regelefterlevnad" : p === "chef" && S.dag > 15 ? "Senior rådgivare" : FIKAROLL[p];
function ritaFika() {
  if (fikar) {
    const s = FIKA[fikar.p].samtal[fikar.i], hvd = UTSEENDE[fikar.p] ? `<div class="fikabild">${ritaFigur(fikar.p)}</div>` : `<div class="fikabild ingen">☕</div>`;
    return `<div class="fikaprat">${hvd}<div><h3>${NAMN[fikar.p].split(",")[0]}</h3>${s.gor ? `<p class="dov">${s.gor}</p>` : ""}<p>${s.text}</p></div></div>${fikar.svar ? `<p class="utfall">${fikar.svar}</p><button class="knapp stark bred" data-fika="klar">Tillbaka</button>` : `<div class="alternativ">${s.val.map((v, i) => `<button class="knapp" data-fikaval="${i}">${v.k}</button>`).join("")}</div>`}`;
  }
  const alla = Object.keys(FIKA).filter((p) => S.dag >= (FIKAFRAN[p] || 1) && !S.gjort["borta_" + p]);
  return `<p class="dov">${S.fikaKvar ? `Du hinner med ${S.fikaKvar === 1 ? "en kopp" : S.fikaKvar + " koppar"} till i dag.` : "Kaffet är slut för i dag. Någon tittade på klockan när du gick hit."}</p>${alla.map((p) => { const i = fikaSamtal(p); return `<div class="kollega">${bild(NAMN[p])}<span><b>${NAMN[p].split(",")[0]}</b><small>${fikaRoll(p)}</small><q>${FIKA[p].rader[niva(p)]}</q></span><button class="knapp" data-fika="${p}" ${i < 0 || !S.fikaKvar || S.fikat["d" + p] === S.dag ? "disabled" : ""}>${i < 0 || S.fikat["d" + p] === S.dag ? "Upptagen" : "Ta en kaffe"}</button></div>`; }).join("")}`;
}
function fikaKlick(p) {
  if (p === "klar") { tystRost(); fikar = null; return ritaFonster(); }
  const i = fikaSamtal(p); if (i < 0 || !S.fikaKvar) return;
  S.fikaKvar--; S.fikat[p + i] = 1; S.fikat["d" + p] = S.dag; fikar = { p, i }; kostaOvertid(); S.tid += 1.5; andra({ E: 2 }); fx("kaffe", LJUD.pling, .6); ritaFonster(); lasUpp(`fika/${p}-${i}`);
}
function fikaVal(i) { lasUpp(`fika/${fikar.p}-${fikar.i}-${i}`); const v = FIKA[fikar.p].samtal[fikar.i].val[i]; fikar.svar = (v.gor ? `<small>${v.gor}</small>` : "") + v.text; dagens.fika = (dagens.fika || 0) + 1; utfall(v); LJUD.pling(); ritaFonster(); }

// ---------- lära sig saker ----------
const makrotFinns = () => S.dag >= 12 || S.gjort.makrot || S.kan.makro > 0;
// Nivå 2 öppnas vecka 2 och nivå 3 vecka 3. Man hinner inte bli bäst på allt.
const bastPa = () => Object.values(S.kan).filter((v) => v === 3).length, forMycket = (k) => S.kan[k] === 2 && bastPa() > 1;   // Man blir bäst på högst två saker
const forTidigt = (k) => S.kan[k] + 1 > vecka() || forMycket(k);
const nastaLektion = (k) => LEKTIONER.find((l) => l.kan === k && l.niva === S.kan[k] + 1);
function ritaKurser() {
  return `<p class="dov">${S.lektKvar ? "Det står inte i din tjänstebeskrivning. Ingen har bett dig." : "Du har lärt dig nog för i dag. Det gick inte att rapportera som tid."}</p>` + Object.entries(KUNSKAP).filter(([k]) => k !== "makro" || makrotFinns()).map(([k, n]) => {
    const l = nastaLektion(k); return `<div class="kunskap"><span><b>${n}</b><i>${[1, 2, 3].map((x) => `<u class="${S.kan[k] >= x ? "kan" : ""}"></u>`).join("")}</i><small>${!l ? "Du är den man frågar." : forMycket(k) ? "Du är redan bäst på två saker. Fler vore misstänkt." : forTidigt(k) ? "Du har inte varit här länge nog för att få fråga." : l.titel}</small></span><button class="knapp" data-lektion="${k}" ${!l || !S.lektKvar || S.E < 8 || forTidigt(k) || S.last[k] === S.dag ? "disabled" : ""}>${!l ? "Klar" : S.last[k] === S.dag ? "I morgon" : "Lär dig"}</button></div>`;
  }).join("");
}
function startaLektion(k) { const l = nastaLektion(k); if (!l || !S.lektKvar || S.E < 8 || forTidigt(k)) return; S.lektKvar--; S.last[k] = S.dag; kostaOvertid(); hjalp = { lektion: l, h: l, nr: 0, fel: 0, svar: null, ifyllt: l.steg[0].falt?.map((f) => f[3]) }; oppna("hjalp"); }
function lektionKlar() { const l = hjalp.lektion, fel = hjalp.fel; hjalp = null; andra({ E: -6 }); dagens.lart = (dagens.lart || 0) + 1; if (!fel) { S.kan[l.kan] = l.niva; if (l.niva === 3) notis(`<b>${KUNSKAP[l.kan]}</b>Du är nu den enda som kan det här.`, "bra", 6000); } oppna("kurser"); }

// ---------- teamet (från Teamledare) ----------
const TEAMVAL = { salja: ["Sälja", "ger affärer, tär på dem"], rapport: ["Rapportera", "gör ledningen lugn"], vila: ["Vila", "ingen kommer att förstå varför"] };
const mittTeam = () => ["stjarnan", "vidar", "jonas", "elsa"].filter((p) => !S.gjort["borta_" + p] && !(p === "jonas" && S.dag > 22));
function ritaTeamet() {
  return `<p class="dov">De gör som du säger. Det är det som är obehagligt. Resultatet kommer i morgon.</p>` + mittTeam().map((p) => `<div class="teamrad"><b>${NAMN[p]}</b><q>${FIKA[p]?.rader[niva(p)] || ""}</q><div class="rad tre">${Object.entries(TEAMVAL).map(([k, [n, t]]) => `<button data-team="${p}:${k}" aria-pressed="${S.team[p] === k}">${n}<small>${t}</small></button>`).join("")}</div></div>`).join("");
}
function teamResultat() {
  if (S.titel < 2) return; const rader = []; let f = 0;
  for (const p of mittTeam()) {
    const v = S.team[p]; if (!v) continue; const n = NAMN[p];
    if (v === "salja") { const chans = { stjarnan: .7, elsa: .5, jonas: .35, vidar: .4 }[p] + S.rel[p] * .05; if (Math.random() < chans) { const m = p === "stjarnan" ? .4 : .2; S.salt += m; S.konto += m * 4000 * V.provision[S.titel]; f += 1; rader.push(`${n} sålde för ${milj(m)}. Du fick en del av det.`); } else rader.push(`${n} ringde hela dagen. Ingen svarade.`); S.rel[p] = klamma(S.rel[p] - (S.team[p + "igar"] === "salja" ? 1 : 0), -5, 5); }
    if (v === "rapport") { f += 1; rader.push(`${n} skrev en rapport. Den hänvisar till en annan rapport.`); }
    if (v === "vila") { S.rel[p] = klamma(S.rel[p] + 1, -5, 5); rader.push(`${n} vilade. Pernilla undrar om det är något fel.`); f -= 1; }
    S.team[p + "igar"] = v; delete S.team[p];
  }
  if (rader.length) { andra({ F: f }); return { fran: "Tommy, IT", amne: "Automatisk sammanställning: ditt team", text: rader.join(" "), bara: true }; }
  if (mittTeam().length && S.dag % 2) return { fran: "Tommy, IT", amne: "Automatisk sammanställning: ditt team", text: "Ingen i ditt team fick någon uppgift i går. De frågade varandra vem som är chef.", bara: true };
}

// ---------- onboardinglistan ----------
let introOppen = -1;
const INTRO = () => typeof INTRODUKTION === "undefined" ? [] : INTRODUKTION;
function ritaIntro() {
  const klara = Object.keys(S.intro).length, alla = INTRO();
  return `<p class="dov">${klara} av ${alla.length} klara. Pernilla kan se var du är.</p>` + alla.map((x, i) => {
    if (x.dag > S.dag) return `<div class="intro last"><i>🔒</i><span>${x.namn}<small>Öppnas ${valdag(x.dag)}</small></span></div>`;
    const g = S.intro[i];
    return `<div class="intro ${g ? "gjord" : ""}"><button data-intro="${i}" ${g && introOppen !== i ? "" : ""}><i>${g ? "✓" : ""}</i><span>${x.namn}</span></button>${introOppen === i ? `<p>${x.text}</p>${x.val && !g ? `<div class="alternativ">${x.val.map(([k], j) => `<button class="knapp" data-introval="${j}">${k}</button>`).join("")}</div>` : g?.t ? `<p class="utfall">${g.t}</p>` : ""}` : ""}</div>`;
  }).join("");
}
function introKlick(i) { introOppen = introOppen === i ? -1 : i; const x = INTRO()[i]; if (introOppen === i && !x.val && !S.intro[i]) { S.intro[i] = {}; utfall({ e: x.e, r: x.r, f: x.f }); LJUD.bra(); nyssKlar = true; } ritaFonster(); }
function introVal(j) { const u = INTRO()[introOppen].val[j][1]; S.intro[introOppen] = { t: u.text }; utfall(u); LJUD.pling(); nyssKlar = true; ritaFonster(); }

// ---------- banken: aktier ----------
const kurs = () => V.kurs[klamma(S.dag, 12, 30)];
const formogenhet = () => S.konto + S.aktier * kurs();
const RACKER = () => { const v = formogenhet() / 6250; return v < 0 ? "i går" : v < 1 ? Math.max(0, Math.round(v * 7)) + " dagar" : v < 1.5 ? "en vecka" : v < 8 ? Math.round(v) + " veckor" : v < 60 ? Math.round(v / 4.3) + " månader" : formogenhet() < V.pension ? (Math.round(v / 52) < 2 ? "ett år" : Math.round(v / 52) + " år") : "resten"; };
function ritaAktier() {
  if (S.dag < 12) return "";
  const k = kurs(), forra = V.kurs[Math.max(12, S.dag - 1)], d = k - forra, kan = Math.floor(Math.max(0, S.konto) / k), punkter = [...[88, 91, 86, 90, 95, 93, 97].map((y, i) => [i + 5, y]), ...Object.entries(V.kurs).filter(([x]) => +x <= S.dag)].map(([x, y]) => `${(x - 5) * 11.6 + 4},${64 - y / 270 * 58}`).join(" ");
  return `<h3 class="aktierubrik">Personalaktier i Corporate Accounts</h3><svg class="kurva" viewBox="0 0 300 68" aria-hidden="true"><polyline points="${punkter}"/></svg><dl class="siffror"><dt>Kurs i dag</dt><dd class="${d < 0 ? "rodtext" : ""}">${kr(k)}${d ? ` (${d > 0 ? "+" : "−"}${Math.abs(d)})` : ""}</dd><dt>Du äger</dt><dd>${S.aktier} st, ${kr(S.aktier * k)}</dd></dl><div class="rad"><button data-aktie="kop1" ${kan < 10 ? "disabled" : ""}>Köp 10</button><button data-aktie="kopalla" ${kan < 1 ? "disabled" : ""}>Köp för allt</button><button data-aktie="salj1" ${S.aktier < 10 ? "disabled" : ""}>Sälj 10</button><button data-aktie="saljalla" ${S.aktier < 1 ? "disabled" : ""}>Sälj allt</button></div>`;
}
function aktieVal(v) {
  const k = kurs(), n = v === "kop1" ? 10 : v === "kopalla" ? Math.floor(S.konto / k) : v === "salj1" ? -10 : -S.aktier; if (n > 0 && n * k > S.konto || -n > S.aktier) return;
  S.aktier += n; S.konto -= n * k; S.gjort.handlat = 1; if (n > 0 && S.dag >= 19 && S.dag <= 21 || n < 0 && S.dag >= 25 && S.dag <= 27) S.gjort.insider = (S.gjort.insider || 0) + 1;
  LJUD.pling(); ritaFonster();
}

// ---------- vägarna uppåt ----------
const folkpoang = () => PERSONER.filter((p) => p !== "mamma" && S.rel[p] >= 3).length, kunpoang = () => Object.values(S.kan).reduce((a, b) => a + b, 0);
const vagar = (t) => ["salj", "folk", "kan", "luft"].filter((v) => ({ salj: S.salt, folk: folkpoang(), kan: kunpoang(), luft: S.L })[v] >= V[v][t - 1]);
const kvalar = (t) => t <= 5 && S.F >= V.minF[t - 1] && vagar(t).length >= V.krav[t - 1];
async function befordran() {
  const t = kvalar(S.titel + 2) && S.titel < 3 ? S.titel + 2 : S.titel + 1;
  if (t > 4) return; if (!kvalar(t)) { if (S.titel || S.dag < 15 || S.sagt.ingenBef) return; S.sagt.ingenBef = 1; return spelaScen("ingen-befordran"); }
  delete S.gjort.tackade; await spelaScen("befordran-" + t);
  if (S.gjort.tackade !== "nej") { S.titel = t; visaTitel(true); if (t > 2) { S.aktier += [0, 0, 0, 400, 1200][t]; } for (const p of ["vidar", "bastisen", "stjarnan"]) if (S.rel[p] < 3) S.rel[p] = klamma(S.rel[p] - 1, -5, 5); LJUD.bra(); notis(`<b>Ny titel</b>${V.titlar[t]}`, "bra", 6000); visaIkoner(); }
  else S.gjort.nejtack = (S.gjort.nejtack || 0) + 1;
}
// Varslet: den som någon behöver får vara kvar
const behovd = () => Object.values(S.kan).some((v) => v === 3) || S.kan.makro >= 2 || S.titel >= 3 || S.salt >= 2.5 || folkpoang() >= 5 && S.F >= 50;
async function varslet() {
  if (S.gjort.pekade && !["sjalv", "ingen", "dimman", "bastisen"].includes(S.gjort.pekade)) S.gjort["borta_" + S.gjort.pekade] = 1;
  if (behovd()) return spelaScen("varsel-kvar");
  await spelaScen("varsel-bort"); S.slut = "varslad";
}
// Vilket slut det blir på dag 30
function vilketSlut() {
  const p = formogenhet();
  if (S.titel >= 4 && kvalar(5)) return S.L >= 55 ? "vd-luft" : "vd";
  if (S.L >= 75 || S.L >= 50 && (S.gjort.granskning === "skyllde" || S.gjort.kvitto === "bluff" || S.gjort.insider > 1)) return "ratten";
  if (p >= V.pension) return "pension";
  if (S.gjort.eget === "ja") return "eget";
  if (S.titel < 2 && (S.kan.makro === 3 || Object.values(S.kan).filter((v) => v === 3).length > 1)) return "outbytlig";
  return p >= V.rik ? "rik" : "vardagen";
}

// ---------- det som kryper ----------
let nastaOgon = 9, puls = 0;
function ogonblick(dt) {
  if ((nastaOgon -= dt) > 0 || document.querySelector(".kryp")) return; nastaOgon = slump(...V.ogonblick);
  const l = OGONBLICK.map((o, i) => [o, i]).filter(([o, i]) => !S.sagt["o" + i] && S.dag >= o.fran && S.dag <= o.till && (!o.om || o.om(S))); if (!l.length) return;
  const [o, i] = l[Math.random() * l.length | 0]; S.sagt["o" + i] = 1; notis(`<b>${o.rubrik}</b>${o.text || ""}`, "kryp", 5200);
}
// Hjärtat hörs när förtroendet eller orken håller på att ta slut
function pulsen(dt) {
  const illa = S.F < 25 || S.E < 18; $("dator").classList.toggle("pressad", illa); if (!illa) return;
  if ((puls -= dt) <= 0) { puls = S.F < 12 || S.E < 8 ? .85 : 1.25; if (fx("hjarta")) return; ton(62, .13, "sine", .16, 0, 42); ton(55, .16, "sine", .11, .2, 38); }
}

// ---------- helgen ----------
function helgen() {
  const h = HELGER[vecka()]; if (!h || hopp) return Promise.resolve(); landa();
  $("skarm").className = "kvall"; $("skarm").innerHTML = `<div class="slut"><h2>Helg</h2><p>${h.text}</p><div class="alternativ">${h.val.map((v, i) => `<button type="button" class="knapp" data-i="${i}">${v.k}</button>`).join("")}</div></div>`; $("skarm").hidden = false; tona(false);
  return new Promise((klar) => { $("skarm").onclick = async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.i) { const v = h.val[b.dataset.i]; utfall(v); LJUD.pling(); $("skarm").querySelector(".slut").innerHTML = `<h2>Söndag kväll</h2><p>${v.text}</p><div class="knapprad"><button type="button" class="vidare">Till måndag</button></div>`; }
    else if (b.classList.contains("vidare")) { $("skarm").onclick = null; b.disabled = true; await tona(true); $("skarm").hidden = true; klar(); }
  }; });
}

// ---------- spara ----------
const sparnyckel = (n) => "konto-spar-" + n;
function sparaSpelet() { if (S.ratten) return; const { mejl, arbetar, mote, natt, ...r } = S; spara(sparnyckel(S.namn), { v: 1, S: r, crm: crm.map((x) => x[1]), ringda, robot: { sant: robot.sant, ko: robot.ko } }); molnSkicka(S.namn); }
function laddaSpelet(n) {
  const d = las(sparnyckel(n), null); if (!d || d.v !== 1) return 0;
  Object.assign(S, d.S, { mejl: [], arbetar: false, natt: null }); flerKunder(); d.crm.forEach((s, i) => { if (crm[i]) crm[i][1] = s; }); Object.assign(ringda, d.ringda); Object.assign(robot, d.robot); return S.dag;
}
const glomSpelet = (n) => { try { localStorage.removeItem(sparnyckel(n)); } catch { /* privat läge */ } molnSkicka(n); };
function flerKunder() { if (typeof CRM_FLER === "undefined") return; for (const k of CRM_FLER) if (k.fran <= S.dag && !k.inne) { k.inne = true; CRM.push(k.rad); CRM_SAMTAL.push(k.samtal); crm.push([...k.rad]); } }

for (const k in SENARE) SENARE[k].id ||= "sen-" + k;
if (typeof HJALP_POST !== "undefined") for (const m of Object.values(HJALP_POST).flat()) m.id ||= m.hjalp;

// ---------- sluten ----------
const slutRader = async (id) => { for (const r of SLUTEN[id].rader) if (typeof r === "string") await sag(r); else await korSteg([r]); await gar(); };
