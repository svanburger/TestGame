// =====================================================================
//  MOLN – spela vidare på en annan enhet med namn och fyra siffror.
//  Samma databas och samma funktioner som i Ett kärl till (../profiler.sql).
//  Namnet får "konto:" framför sig där, så att spelen inte blandas ihop.
//
//  Allt sparas alltid på enheten först. När man loggar in hämtas det som är nyast.
//  Har båda enheterna något som den andra saknar får man välja, både vid inloggningen och mitt i spelet.
//  Utan ../topplista.js finns ingen databas, och då syns inga knappar.
// =====================================================================
const MOLN = { prefix: "konto:", vanta: 8000, vantaVidStart: 4000 };
const molnFinns = () => !!window.Topplista?.anropa;
const molnet = (n) => { const a = las("konto-moln", {}); return Object.hasOwn(a, n) ? a[n] : null; };
const sattMoln = (n, m) => { const a = las("konto-moln", {}); if (m) a[n] = m; else delete a[n]; spara("konto-moln", a); };
// Riktig tid, inte spelets klocka: den står stilla när menyn är öppen
const molnAnropa = (funktion, data, ms = MOLN.vanta) => Promise.race([Topplista.anropa(funktion, data), new Promise((_, nej) => setTimeout(() => nej(new Error("för långsamt")), ms))]);
// Varje enhet har ett eget slumpat märke, så att man ser om det var en annan enhet som sparade
const molnEnhet = () => { let e = las("konto-enhet", null); if (!e) { e = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => b.toString(16).padStart(2, "0")).join(""); spara("konto-enhet", e); } return e; };
const molnFrammande = (data, m) => data?.enhet ? data.enhet !== molnEnhet() : (data?.tid || 0) > m.tid;
const molnPaket = (n, tid) => ({ enhet: molnEnhet(), spar: las(sparnyckel(n), null), sluten: las("konto-sluten", []), cv: cvt(n), tavla: las("konto-tavla", {})[n] || null, tid });

// Något har ändrats på den här enheten
let molnKo = Promise.resolve();
function molnSkicka(n) {
  const m = molnet(n); if (!m || !molnFinns()) return;
  sattMoln(n, { ...m, tid: Date.now(), osynkat: true }); molnKo = molnKo.then(() => molnSynka(n)).catch(() => { /* skickas nästa gång */ });
}
async function molnSynka(n) {
  for (let i = 0; i < 3; i++) {
    const m = molnet(n); if (!m?.osynkat) return;
    const svar = await molnAnropa("spara_profil", { p_spelare: m.id, p_version: m.version, p_data: molnPaket(n, m.tid) }), nu = molnet(n); if (!nu) return;
    if (svar.svar === "saknas") return sattMoln(n, null);
    if (svar.svar === "nyare" && molnIgang && n === S.namn && molnFrammande(svar.data, m)) return molnFraga(n, svar);   // Skriv aldrig över utan att fråga
    // En annan enhet har sparat senare än så här. Den får gälla tills något nytt händer här.
    const klar = svar.svar === "ok" || (svar.data?.tid || 0) > m.tid;
    sattMoln(n, { ...nu, version: svar.version, osynkat: klar ? nu.tid !== m.tid : true }); if (klar && nu.tid === m.tid) return;
  }
}
// Innan man börjar: har man spelat vidare någon annanstans?
async function molnTitta(n) {
  const m = molnet(n); if (!m || !molnFinns()) return;
  const svar = await molnAnropa("spara_profil", { p_spelare: m.id, p_version: -1, p_data: {} }, MOLN.vantaVidStart);   // Version -1 finns inte, så den svarar bara med det som är sparat
  if (svar.svar === "saknas") return sattMoln(n, null);
  if (m.osynkat && svar.version !== m.version && molnFrammande(svar.data, m)) return new Promise((klar) => molnFraga(n, svar, klar));   // Här finns något osparat, och där något nytt
  if (svar.version !== m.version && !(m.osynkat && m.tid >= (svar.data?.tid || 0))) { molnPackaUpp(n, svar.data); return sattMoln(n, { ...m, version: svar.version, tid: svar.data?.tid || 0, osynkat: false }); }
  if (m.osynkat) { sattMoln(n, { ...m, version: svar.version }); molnKo = molnKo.then(() => molnSynka(n)).catch(() => { /* nästa gång */ }); }
}
// ---------- man har spelat vidare på en annan enhet medan spelet är igång här ----------
let molnIgang = false, molnKrock = false;
// Svarar true om rutan visas. Efter en kort stund får man spela vidare ändå, och rutan kommer när svaret kommer.
function molnKolla() {
  const n = S.namn, m = molnet(n); if (molnKrock) return Promise.resolve(true); if (!molnIgang || !m || !molnFinns() || navigator.onLine === false) return Promise.resolve(false);
  const svar = molnAnropa("spara_profil", { p_spelare: m.id, p_version: -1, p_data: {} }).then((svar) => {
    const nu = molnet(n); if (!nu || svar.svar !== "nyare" || svar.version === nu.version || !molnFrammande(svar.data, nu)) return false;
    molnFraga(n, svar); return true;
  }).catch(() => false);
  return Promise.race([svar, new Promise((klar) => setTimeout(() => klar(false), 1500))]);
}
// Med klar är man på väg att logga in: då behöver inget pausas eller laddas om
function molnFraga(n, svar, klar) {
  if (molnKrock) return; molnKrock = true; if (!paus && !klar) { paus = true; lampaFore = $("lampa").classList.contains("borta"); ac?.suspend(); }
  const dagord = (d) => `${DAGAR[(d - 1) % 5]} vecka ${Math.ceil(d / 5)}`, dar = +svar.data?.spar?.S?.dag, har_ = klar ? +las(sparnyckel(n), null)?.S?.dag : S.dag, el = $("krock");
  const harText = har_ >= 1 ? `Här är du på ${dagord(har_)}.` : "Här har du spelat klart.";
  el.innerHTML = `<div class="pausfonster" role="alertdialog" aria-modal="true" aria-labelledby="krocktitel"><div class="titel" id="krocktitel">Du har spelat på en annan enhet</div><div class="inne"><p>${dar >= 1 ? `Där är du på ${dagord(dar)}. ${harText}` : `Där har du spelat klart. ${harText}`}</p><button type="button" class="knapp stark">${dar >= 1 ? "Hämta det spelet" : "Börja ett nytt spel"}</button><button type="button" class="knapp">${har_ >= 1 ? "Fortsätt här i stället" : "Börja ett nytt spel här"}</button><p>${har_ >= 1 ? "Fortsätter" : "Börjar"} du här försvinner det du gjorde på den andra enheten.</p></div></div>`;
  el.hidden = false; const [hamta, har] = el.querySelectorAll("button"); hamta.focus();
  hamta.onclick = () => {
    molnPackaUpp(n, svar.data); sattMoln(n, { ...molnet(n), version: svar.version, tid: svar.data?.tid || 0, osynkat: false });
    if (klar) { el.hidden = true; molnKrock = false; return klar(); }
    try { sessionStorage.setItem("konto-vidare", n); } catch { /* går till inloggningen */ } location.reload();
  };
  har.onclick = () => { el.hidden = true; molnKrock = false; sattMoln(n, { ...molnet(n), version: svar.version }); molnSkicka(n); if (klar) klar(); else tillbakaTillJobbet(); };
}
// Det som hämtas ritas upp i spelet och får därför inte innehålla någon html
const molnRen = (x) => typeof x === "string" ? x.replaceAll("<", "‹").replaceAll('"', "”") : Array.isArray(x) ? x.map(molnRen) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).filter(([k]) => !/[<"]|^__proto__$/.test(k)).map(([k, v]) => [k, molnRen(v)])) : x;
function molnPackaUpp(n, data) {
  const { spar, sluten, cv, tavla } = molnRen(data || {}); cvSlaIhop(n, cv); if (/^[a-z0-9]{16,32}$/.test(tavla || "")) spara("konto-tavla", { ...las("konto-tavla", {}), [n]: tavla });
  if (spar?.v === 1 && spar.S?.dag >= 1 && spar.S.dag <= SISTA && Array.isArray(spar.crm)) spara(sparnyckel(n), { ...spar, S: { ...spar.S, namn: n } });
  else if (!spar) { try { localStorage.removeItem(sparnyckel(n)); } catch { /* privat läge */ } }
  if (Array.isArray(sluten)) spara("konto-sluten", [...new Set([...las("konto-sluten", []), ...sluten.filter((x) => typeof x === "string")])]);
}
const sparadDag = (n) => { const d = las(sparnyckel(n), null)?.S?.dag; return d ? `Vecka ${Math.ceil(d / 5)}, ${DAGAR[(d - 1) % 5]}` : ""; };
const molnFel = { fel: "Namnet och siffrorna hör inte ihop. Försök igen.", stopp: "Det blev för många försök. Vänta en timme.", upptagen: "De siffrorna går inte att välja. Ta några andra.", nat: "Det går inte att nå servern just nu. Kontrollera internet och försök igen." };
const FALT = { namn: '<input name="namn" type="text" maxlength="12" placeholder="Ditt namn" aria-label="Ditt namn" autocomplete="off" spellcheck="false">', kod: '<input name="kod" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="4 siffror" aria-label="Fyra siffror" autocomplete="off">' };

// ---------- hämta, från inloggningen ----------
// klar(namn) när spelaren är hämtad, klar(null) om man går tillbaka
function molnHamta(klar) {
  const s = $("skarm"); s.onclick = null;
  s.innerHTML = `<div class="ingang">${LOGGA}<div class="mitten"><h2>Välkommen tillbaka</h2><p>Skriv ditt namn och dina fyra siffror.</p><form class="kodform">${FALT.namn}${FALT.kod}<button>Hämta</button></form><p class="kodsvar" aria-live="polite"></p><button type="button" class="lank">Tillbaka</button></div></div>`;
  const form = s.querySelector("form"), sag_ = (t) => { s.querySelector(".kodsvar").textContent = t; }; let upptagen_ = false, borta = false;
  s.querySelector(".lank").onclick = () => { borta = true; klar(null); };
  form.onsubmit = async (e) => {
    e.preventDefault(); if (upptagen_) return; const namn = form.namn.value.trim(), kod = form.kod.value.trim();
    if (!namn) return sag_("Skriv ditt namn också."); if (!/^\d{4}$/.test(kod)) return sag_("Koden ska vara fyra siffror.");
    upptagen_ = true; sag_("Vänta lite …");
    let svar; try { svar = await molnAnropa("hamta_profil", { p_namn: MOLN.prefix + namn, p_kod: kod }); } catch { svar = { svar: "nat" }; }
    upptagen_ = false; if (borta) return; if (svar.svar !== "ok") return sag_(molnFel[svar.svar] || molnFel.nat);
    const n = molnRen(svar.namn.slice(MOLN.prefix.length)), har = las("konto-spelare", []), finns = har.find((x) => x.toLowerCase() === n.toLowerCase()) || n;
    const ta = () => { document.activeElement?.blur(); molnPackaUpp(finns, svar.data); sattMoln(finns, { id: svar.spelare, kod, version: svar.version, tid: svar.data?.tid || 0, osynkat: false }); klar(finns); };
    if (!sparadDag(finns) || molnet(finns)?.id === svar.spelare) return ta();
    const dar = svar.data?.spar?.S?.dag;
    form.hidden = true; sag_(`Det finns redan en ${finns} här (${sparadDag(finns)}). Vill du byta ut den mot den du hämtar${dar >= 1 ? ` (Vecka ${Math.ceil(dar / 5)}, ${DAGAR[(dar - 1) % 5]})` : ""}?`);
    const ja = document.createElement("button"); ja.type = "button"; ja.className = "knapp stark"; ja.textContent = "Ja, byt ut"; ja.onclick = ta; s.querySelector(".kodsvar").after(ja);
  };
}
// ---------- välja siffror, från pausmenyn ----------
function molnVisa(oppen) {
  $("kodmeny").hidden = !oppen; $("pausval").hidden = oppen; $("paustitel").textContent = oppen ? "Spela på en annan enhet" : "Fikarast"; if (!oppen) return;
  const gast = S.namn === "Du", m = molnet(S.namn);
  $("kodmeny").innerHTML = `<p>${m ? `${esc(S.namn)} har koden ${esc(m.kod)}. På den andra enheten trycker du på ”Jag har en kod” när du loggar in. Du fortsätter från morgonen den dag du är på.` : `Välj fyra siffror som du kommer ihåg. Med ditt namn och siffrorna fortsätter du på en annan enhet.`}</p><form class="kodform">${gast ? FALT.namn : ""}${FALT.kod}<button class="knapp">${m ? "Byt siffror" : "Spara"}</button></form><p class="kodsvar" aria-live="polite"></p><button type="button" class="knapp" id="kodklar">Klar</button>`;
  const form = $("kodmeny").querySelector("form"), sag_ = (t) => { $("kodmeny").querySelector(".kodsvar").textContent = t; }; $("kodklar").onclick = () => molnVisa(false);
  let upptagen_ = false;
  form.onsubmit = async (e) => {
    e.preventDefault(); if (upptagen_) return; const fran = S.namn, namn = gast ? form.namn.value.trim() : fran, kod = form.kod.value.trim();
    if (!namn || namn === "Du") return sag_("Skriv ditt namn också."); if (!/^\d{4}$/.test(kod)) return sag_("Koden ska vara fyra siffror.");
    if (/^(\d)\1{3}$/.test(kod) || "0123456789".includes(kod) || "9876543210".includes(kod)) return sag_("De siffrorna är för lätta att gissa. Välj några andra.");
    if (gast && (las("konto-spelare", []).some((x) => x.toLowerCase() === namn.toLowerCase()) || sparadDag(namn))) return sag_(`Det finns redan en ${namn} här. Välj ett annat namn.`);
    upptagen_ = true; sag_("Vänta lite …");
    const id = m?.id || [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join(""), tid = Date.now();
    let svar; try { svar = await molnAnropa("valj_profilkod", { p_spelare: id, p_namn: MOLN.prefix + namn, p_kod: kod, p_data: molnPaket(fran, tid) }); } catch { svar = { svar: "nat" }; }
    upptagen_ = false; if (svar.svar !== "ok") return form.isConnected && sag_(molnFel[svar.svar] || molnFel.nat);
    if (gast) { const d = las(sparnyckel("Du"), null); if (d) spara(sparnyckel(namn), { ...d, S: { ...d.S, namn } }); try { localStorage.removeItem(sparnyckel("Du")); } catch { /* privat läge */ } S.namn = namn; spara("konto-spelare", [namn, ...las("konto-spelare", [])].slice(0, 4)); }
    sattMoln(namn, m ? { ...molnet(namn), kod } : { id, kod, version: svar.version, tid, osynkat: false });
    if (form.isConnected) { document.activeElement?.blur(); molnVisa(true); $("kodmeny").querySelector(".kodsvar").textContent = "Klart! Kom ihåg siffrorna."; }
  };
}
addEventListener("online", () => { if (S.namn && molnet(S.namn)?.osynkat) molnKo = molnKo.then(() => molnSynka(S.namn)).catch(() => { /* nästa gång */ }); });
