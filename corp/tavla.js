// =====================================================================
//  SÄLJTAVLAN – alla som spelar hängs upp här med namn och summa.
//  Den syns vid inloggningen och är gemensam för alla (se tavla.sql).
//  Här räknas också hur många som kommer till varje dag, helt utan namn.
//
//  Utan databas, eller innan tavla.sql är körd, syns ingen tavla.
//  Spel där man har hoppat till en dag räknas inte, och inte heller spel på den egna datorn.
// =====================================================================
const TAVLA = { rader: 7, vanta: 6000 };
const SLUT_PA_TAVLAN = { vd: "Vd", "vd-luft": "Vd, på papperet", ratten: "Åtalad", rik: "Rik", pension: "Slutade i tid", outbytlig: "Går inte att ersätta", vardagen: "Sitter kvar", varslad: "Varslad", utbrand: "Sjukskriven", nyttjobb: "Sa upp sig", eget: "Startade eget", sparken: "Fick sparken" };
const tavlaFinns = () => !!window.Topplista?.anropa && (!["localhost", "127.0.0.1", ""].includes(location.hostname) || !!window.TESTA_TAVLAN);
const tavlaAnropa = (funktion, data) => Promise.race([Topplista.anropa(funktion, data), new Promise((_, nej) => setTimeout(() => nej(new Error("för långsamt")), TAVLA.vanta))]);

// Varje spelare har ett hemligt id. Det följer med i det sparade, så att man har en enda rad även på två enheter.
function tavlaId() {
  const a = las("konto-tavla", {}), egna = Object.hasOwn(a, S.namn) ? a[S.namn] : null;
  S.tavla ||= egna || Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
  if (egna !== S.tavla) { a[S.namn] = S.tavla; spara("konto-tavla", a); }
  return S.tavla;
}
const tavlaRakna = (handelse) => { if (tavlaFinns() && !S.hoppat) tavlaAnropa("corp_rakna", { p_handelse: handelse }).catch(() => { /* räknas inte */ }); };
const tavlaSkriv = (slut = null) => !tavlaFinns() || S.hoppat || !S.namn || S.namn === "Du" ? Promise.resolve(null) : tavlaAnropa("corp_skriv", { p_spelare: tavlaId(), p_namn: S.namn, p_salt: Math.min(500, Math.max(0, +S.salt.toFixed(2))), p_dag: Math.min(SISTA, Math.max(1, S.dag)), p_slut: slut }).catch(() => null);

// Varje morgon. Samma dag räknas bara en gång, även om man laddar om.
function tavlaDag() {
  const ny = S.dag > (S.raknad || 0); if (ny && S.dag === 1) tavlaRakna("start"); if (ny) { S.raknad = S.dag; tavlaRakna("dag-" + S.dag); }
  tavlaSkriv();
}
async function tavlaSlut(id) {
  tavlaRakna("slut-" + id); const svar = await tavlaSkriv(id), el = $("tavlaplats");
  if (svar?.plats && el) { el.textContent = `Superstjärnor: plats ${svar.plats} av ${svar.antal}. Listan hänger vid ingången.`; el.hidden = false; }
}

// ---------- tavlan på väggen ----------
const mkr = (n) => (+n).toLocaleString("sv-SE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " mkr";
function tavlaRad(r, antal) {
  const lage = r.slut ? `${SLUT_PA_TAVLAN[r.slut] || "Slutade"}${["sparken", "varslad", "utbrand"].includes(r.slut) ? ", vecka " + Math.ceil(r.dag / 5) : ""}` : r.tyst ? "Svarar inte" : "Vecka " + Math.ceil(r.dag / 5);
  return `<li class="${r.plats === 1 ? "etta" : ""}${antal > 1 && r.plats === antal ? " sist" : ""}${r.jag ? " jag" : ""}"><i>${+r.plats}</i><b>${esc(r.namn)}<small>${lage}</small></b><em>${mkr(r.salt)}</em></li>`;
}
function ritaTavla(d, alla) {
  const el = $("tavla"); if (!el || !Array.isArray(d?.rader)) return;
  const visa = alla ? d.rader : d.rader.filter((r) => r.plats <= TAVLA.rader || r.jag || r.plats === d.antal); let forra = 0;
  el.innerHTML = `<h2>Superstjärnor</h2><ol>${visa.map((r) => { const glapp = r.plats > forra + 1 ? '<li class="glapp">⋯</li>' : ""; forra = r.plats; return glapp + tavlaRad(r, d.antal); }).join("")}<li class="struken"><i></i><b>Föregångaren<small>Har gått vidare</small></b><em></em></li></ol>${!alla && d.rader.length > visa.length ? '<button type="button" class="lank">Visa fler</button>' : ""}`;
  el.hidden = false; $("tavlatext").hidden = false; const fler = el.querySelector("button"); if (fler) fler.onclick = () => ritaTavla(d, true);
}
// Det senaste som hämtades visas direkt, och byts ut när det nya har kommit
async function hangUppTavlan() {
  if (!tavlaFinns()) return; const gammal = las("konto-tavlan", null); if (gammal) ritaTavla(gammal);
  try { const d = await tavlaAnropa("corp_tavlan", { p_egna: Object.values(las("konto-tavla", {})).slice(-8) }); if (d?.rader) { spara("konto-tavlan", d); ritaTavla(d); } } catch { /* utan nät hänger den gamla kvar */ }
}
