// =====================================================================
//  TOMTENS VERKSTAD AB – önskebreven
//
//  Ibland kommer ett önskebrev från ett barn (📮 uppe till höger). Barnet
//  har ritat det hen önskar sig, så man behöver inte kunna läsa. Sedan
//  bygger man leksaken själv: vad det är, vilken färg och något extra.
//  Det blir alltid glatt, men ju mer som stämmer, desto större belöning.
//
//  Laddas efter game.js och använder dess funktioner (S, oppnaModal ...).
// =====================================================================

const BREV = {
  former: [
    { id: "robot", namn: t("robot", "robot"), topp: -112 },
    { id: "bil", namn: t("bil", "car"), topp: -52 },
    { id: "nalle", namn: t("nalle", "teddy bear"), topp: -96 },
    { id: "raket", namn: t("raket", "rocket"), topp: -118 },
  ],
  farger: [
    { id: "rod", namn: t("röd", "red"), farg: "#e0453a", mork: "#9a2a20" },
    { id: "bla", namn: t("blå", "blue"), farg: "#3a7bd5", mork: "#1f4a8a" },
    { id: "gron", namn: t("grön", "green"), farg: "#3fa556", mork: "#1f6a30" },
    { id: "gul", namn: t("gul", "yellow"), farg: "#f2c230", mork: "#a8820a" },
    { id: "lila", namn: t("lila", "purple"), farg: "#9a5ac8", mork: "#5e2a8a" },
    { id: "rosa", namn: t("rosa", "pink"), farg: "#f07ab0", mork: "#b03a72" },
  ],
  extra: [
    { id: "vingar", namn: t("vingar", "wings") },
    { id: "krona", namn: t("en krona", "a crown") },
    { id: "rosett", namn: t("en rosett", "a bow") },
    { id: "stjarnor", namn: t("stjärnor", "stars") },
  ],
  namn: ["Saga", "Elsa", "Liam", "Noah", "Alma", "Hugo", "Maja", "Ella", "Wilma", "Oscar", "Vera", "Leo", "Alice", "Nils", "Selma", "Ebbe", "Freja", "Ali", "Amir", "Lina", "Sixten", "Juni"],
  slut: [
    t("Jag har varit snäll. Nästan hela tiden.", "I have been good. Almost all the time."),
    t("Jag har städat mitt rum (en gång).", "I cleaned my room (once)."),
    t("Hälsa till renarna!", "Say hi to the reindeer!"),
    t("Jag ställer ut gröt till dig.", "I'll leave some porridge out for you."),
    t("PS. Min lillebror har inte varit snäll.", "PS. My little brother has not been good."),
  ],
  svar: {
    3: [t("PRECIS vad jag önskade! Tomten är bäst i hela världen!", "EXACTLY what I wished for! Santa is the best in the whole world!"),
      t("Wow! Den är ju exakt som min teckning! Tack tack tack!", "Wow! It's exactly like my drawing! Thank you thank you thank you!")],
    2: [t("Nästan exakt! Och faktiskt lite finare.", "Almost exactly! And actually a bit nicer."),
      t("Jättefin! Nästan precis som jag ritade.", "Super nice! Almost exactly like I drew it.")],
    0: [t("Haha! Den är helt galen. Jag älskar den!", "Haha! It's totally crazy. I love it!"),
      t("Det visste jag inte att jag ville ha. Men nu vill jag det mest av allt!", "I didn't know I wanted that. But now I want it more than anything!")],
  },
};

// ---------- Leksakerna (SVG, fötterna på y = 60) ----------
function leksakSvg(form, fargId, extraId, krita = false) {
  const f = BREV.farger.find((x) => x.id === fargId) || { farg: "#c9c9c9", mork: "#8a8a8a" };
  const c = f.farg, d = f.mork;
  const fo = BREV.former.find((x) => x.id === form);
  if (!fo) {
    // Ingen form vald än: en låda med ett frågetecken
    return `<g${krita ? ' filter="url(#f-krita)"' : ""}><rect x="-60" y="-50" width="120" height="110" rx="10" fill="#c99a5a" stroke="#7a5a2a" stroke-width="5"/>
      <path d="M -60 -20 H 60" stroke="#7a5a2a" stroke-width="4"/><text x="0" y="40" text-anchor="middle" font-size="64" font-weight="900" fill="#7a5a2a">?</text></g>`;
  }
  const s = `stroke="${d}" stroke-width="4" stroke-linejoin="round"`;
  let kropp = "";
  if (form === "robot") {
    kropp = `<rect x="-32" y="36" width="20" height="26" rx="5" fill="${d}"/><rect x="12" y="36" width="20" height="26" rx="5" fill="${d}"/>
      <rect x="-64" y="-22" width="18" height="50" rx="9" fill="${d}"/><rect x="46" y="-22" width="18" height="50" rx="9" fill="${d}"/>
      <rect x="-46" y="-32" width="92" height="72" rx="14" fill="${c}" ${s}/>
      <rect x="-24" y="-14" width="48" height="28" rx="6" fill="#fff" opacity=".75"/>
      <circle cx="-12" cy="0" r="5" fill="#ff4040"/><circle cx="2" cy="0" r="5" fill="#ffd23f"/><circle cx="14" cy="0" r="5" fill="#4ad06a"/>
      <line x1="0" y1="-84" x2="0" y2="-102" stroke="${d}" stroke-width="4"/><circle cx="0" cy="-104" r="7" fill="#ff4040"/>
      <rect x="-34" y="-86" width="68" height="50" rx="12" fill="${c}" ${s}/>
      <circle cx="-14" cy="-64" r="10" fill="#fff"/><circle cx="14" cy="-64" r="10" fill="#fff"/>
      <circle cx="-12" cy="-63" r="4.5" fill="#2b1d0e"/><circle cx="16" cy="-63" r="4.5" fill="#2b1d0e"/>
      <rect x="-14" y="-48" width="28" height="6" rx="3" fill="${d}"/>`;
  } else if (form === "bil") {
    kropp = `<path d="M -84 42 L -84 10 Q -82 -2 -64 -4 L -42 -4 L -24 -40 Q -20 -46 -10 -46 L 30 -46 Q 40 -46 46 -38 L 62 -6 L 76 -4 Q 86 -2 86 12 L 86 42 Z" fill="${c}" ${s}/>
      <path d="M -16 -38 L 4 -38 L 4 -10 L -32 -10 Z" fill="#bfe6ff" stroke="#fff" stroke-width="2"/>
      <path d="M 12 -38 L 30 -38 Q 36 -38 40 -32 L 52 -10 L 12 -10 Z" fill="#bfe6ff" stroke="#fff" stroke-width="2"/>
      <circle cx="78" cy="12" r="7" fill="#ffe680"/><rect x="-84" y="22" width="170" height="6" fill="${d}" opacity=".5"/>
      <circle cx="-46" cy="44" r="20" fill="#333"/><circle cx="-46" cy="44" r="8" fill="#ccc"/>
      <circle cx="48" cy="44" r="20" fill="#333"/><circle cx="48" cy="44" r="8" fill="#ccc"/>`;
  } else if (form === "nalle") {
    kropp = `<ellipse cx="-26" cy="52" rx="18" ry="11" fill="${d}"/><ellipse cx="26" cy="52" rx="18" ry="11" fill="${d}"/>
      <ellipse cx="-46" cy="4" rx="13" ry="24" fill="${c}" ${s} transform="rotate(20 -46 4)"/><ellipse cx="46" cy="4" rx="13" ry="24" fill="${c}" ${s} transform="rotate(-20 46 4)"/>
      <ellipse cx="0" cy="12" rx="42" ry="46" fill="${c}" ${s}/><ellipse cx="0" cy="20" rx="24" ry="28" fill="#fff" opacity=".45"/>
      <circle cx="-27" cy="-82" r="13" fill="${c}" ${s}/><circle cx="27" cy="-82" r="13" fill="${c}" ${s}/>
      <circle cx="-27" cy="-82" r="6" fill="#fff" opacity=".5"/><circle cx="27" cy="-82" r="6" fill="#fff" opacity=".5"/>
      <circle cx="0" cy="-54" r="35" fill="${c}" ${s}/>
      <ellipse cx="0" cy="-44" rx="15" ry="11" fill="#fff" opacity=".7"/><ellipse cx="0" cy="-48" rx="6" ry="4.5" fill="#2b1d0e"/>
      <circle cx="-13" cy="-62" r="4.5" fill="#2b1d0e"/><circle cx="13" cy="-62" r="4.5" fill="#2b1d0e"/>`;
  } else if (form === "raket") {
    kropp = `<path d="M 4 40 Q -8 58 0 70 Q 8 58 -4 40 Z" fill="#ffb020" class="flamma"/>
      <path d="M -30 10 L -56 56 L -26 46 Z" fill="${d}"/><path d="M 30 10 L 56 56 L 26 46 Z" fill="${d}"/>
      <rect x="-18" y="30" width="36" height="14" rx="3" fill="#777"/>
      <path d="M 0 -112 Q 42 -72 32 32 L -32 32 Q -42 -72 0 -112 Z" fill="${c}" ${s}/>
      <circle cx="0" cy="-42" r="17" fill="#bfe6ff" stroke="#fff" stroke-width="5"/>
      <path d="M -26 0 H 26" stroke="${d}" stroke-width="4"/>`;
  }
  const { fore, efter } = extraSvg(extraId, fo.topp);
  return `<g${krita ? ' filter="url(#f-krita)"' : ""}>${fore}${kropp}${efter}</g>`;
}

// Det extra: vingarna ritas bakom leksaken, resten ovanpå. topp = leksakens översta punkt.
function extraSvg(extraId, topp) {
  let fore = "", efter = "";
  if (extraId === "vingar") {
    const vinge = `<path d="M -36 -14 C -112 -70 -128 4 -64 16 C -108 30 -76 54 -40 22 Z" fill="#fff" stroke="#9cc0dc" stroke-width="3"/>`;
    fore = `<g>${vinge}<g transform="scale(-1 1)">${vinge}</g></g>`;
  } else if (extraId === "krona") {
    efter = `<g transform="translate(0 ${topp + 6})"><path d="M -26 0 L -26 -26 L -13 -11 L 0 -32 L 13 -11 L 26 -26 L 26 0 Z" fill="#ffd23f" stroke="#c99a10" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="0" cy="-8" r="4" fill="#e0453a"/><circle cx="-15" cy="-6" r="3" fill="#3a7bd5"/><circle cx="15" cy="-6" r="3" fill="#3fa556"/></g>`;
  } else if (extraId === "rosett") {
    efter = `<g transform="translate(0 ${topp + 8})"><path d="M 0 0 C -34 -26 -38 14 0 0 C 38 14 34 -26 0 0" fill="#ff4f8a" stroke="#b02a5a" stroke-width="3"/>
      <path d="M -4 2 L -14 22 M 4 2 L 14 22" stroke="#ff4f8a" stroke-width="6" stroke-linecap="round"/><circle r="7" fill="#ff7aa8" stroke="#b02a5a" stroke-width="3"/></g>`;
  } else if (extraId === "stjarnor") {
    const stjarna = (x, y, r) => `<path transform="translate(${x} ${y})" d="${Array.from({ length: 10 }, (_, i) => { const v = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; return (i ? "L" : "M") + (Math.cos(v) * rr).toFixed(1) + " " + (Math.sin(v) * rr).toFixed(1); }).join(" ")} Z" fill="#ffd23f" stroke="#c99a10" stroke-width="2.5"/>`;
    efter = `<g class="blink" style="animation-duration:.8s">${stjarna(-74, -70, 14)}${stjarna(78, -36, 11)}${stjarna(-70, 34, 10)}</g><g class="blink" style="animation-duration:1.1s">${stjarna(70, 40, 13)}${stjarna(-30, topp - 10, 9)}${stjarna(40, -92, 10)}</g>`;
  }
  return { fore, efter };
}

// Bara det extra, utan leksak (till knapparna)
function extraIkon(id) {
  if (id === "vingar") return `<g transform="translate(0 -20) scale(1.3)">${extraSvg(id, 0).fore}<circle r="30" fill="#e8dccb" stroke="#bba" stroke-width="3"/></g>`;
  if (id === "stjarnor") return `<g transform="translate(0 -20) scale(1.5)">${extraSvg(id, -40).efter}</g>`;
  return `<g transform="scale(3.2)">${extraSvg(id, 0).efter}</g>`;
}

// ---------- Breven kommer ----------
let brevTipsVanta = 0;
function brevTick() {
  if (S.tutorial <= TUTORIAL.length) return;
  const nu = Date.now();
  if (!S.nastaBrev) S.nastaBrev = nu + INSTALLNINGAR.forstaBrev * 1000;
  let nya = 0;
  while (nu >= S.nastaBrev && S.brev < INSTALLNINGAR.brevMax) {
    S.brev++;
    nya++;
    S.nastaBrev += INSTALLNINGAR.brevVanta * 1000;
  }
  if (S.brev >= INSTALLNINGAR.brevMax && nu >= S.nastaBrev) S.nastaBrev = nu + INSTALLNINGAR.brevVanta * 1000;
  if (nya && modal.hidden && !Jobb.igang && !sladenIgang) {
    LJUD.pling();
    toast(t("📮 Ett önskebrev har kommit! Tryck på 📮 uppe till höger.", "📮 A wish letter arrived! Tap 📮 at the top right."));
  }
  uppdateraBrevKnapp();
  // Berätta om jobben på våningarna en gång, en stund efter genomgången
  if (!S.jobbTips) {
    brevTipsVanta++;
    if (brevTipsVanta >= 4 && modal.hidden && $("toast").hidden && !Jobb.igang) {
      S.jobbTips = 1;
      toast(t("⭐ Tryck på den gula knappen på en våning så får du göra ett jobb där!", "⭐ Tap the yellow button on a floor to do a job there!"));
    }
  }
}

function uppdateraBrevKnapp() {
  const n = S.brev + (S.aktivtBrev ? 1 : 0);
  $("brevAntal").hidden = n <= 0;
  $("brevAntal").textContent = n;
  $("brevKnapp").classList.toggle("ny", n > 0);
}

function slumpBrev() {
  const valj_ = (lista) => lista[Math.floor(Math.random() * lista.length)];
  return {
    namn: valj_(BREV.namn),
    alder: 4 + Math.floor(Math.random() * 6),
    form: valj_(BREV.former).id,
    farg: valj_(BREV.farger).id,
    extra: valj_(BREV.extra).id,
    slut: Math.floor(Math.random() * BREV.slut.length),
  };
}

function brevText(b) {
  const fo = BREV.former.find((x) => x.id === b.form), fa = BREV.farger.find((x) => x.id === b.farg), ex = BREV.extra.find((x) => x.id === b.extra);
  return t(`Kära Tomten! Jag heter ${b.namn} och är ${b.alder} år. Jag önskar mig en ${fa.namn} ${fo.namn} med ${ex.namn}. ${BREV.slut[b.slut]} Kram!`,
    `Dear Santa! My name is ${b.namn} and I am ${b.alder}. I wish for a ${fa.namn} ${fo.namn} with ${ex.namn}. ${BREV.slut[b.slut]} Hugs!`);
}

// ---------- Brevet ----------
function visaBrev() {
  LJUD.papper();
  if (!S.aktivtBrev) {
    if (S.brev <= 0) {
      const min = Math.max(1, Math.ceil((S.nastaBrev - Date.now()) / 60000));
      oppnaModal(`<h2>${t("📮 Brevlådan är tom", "📮 The mailbox is empty")}</h2>
        <p>${S.tutorial <= TUTORIAL.length ? t("Breven kommer när Tomten har visat dig runt.", "Letters come once Santa has shown you around.") : t(`Nästa önskebrev kommer om ungefär ${min} min.`, `The next wish letter arrives in about ${min} min.`)}</p>
        <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("OK", "OK")}</button></div>`);
      return;
    }
    S.brev--;
    S.aktivtBrev = slumpBrev();
    spara();
    uppdateraBrevKnapp();
  }
  const b = S.aktivtBrev;
  oppnaModal(`<div class="brev">
      <div class="brevbild"><svg viewBox="-135 -140 270 215" aria-hidden="true">${leksakSvg(b.form, b.farg, b.extra, true)}</svg></div>
      <p class="brevtext" id="brevText"></p>
      <p class="brevnamn">${escape(b.namn)}, ${b.alder} ${t("år", "years")} ✏️</p>
    </div>
    <div class="knapprad"><button class="menyknapp" type="button" data-bygg>${t("🔨 Bygg leksaken!", "🔨 Build the toy!")}</button></div>`);
  saga($("brevText"), "barn", brevText(b));
}

// ---------- Bygget ----------
let bygget = { form: null, farg: null, extra: null };

function valKnappar(steg) {
  if (steg === "form") {
    return BREV.former.map((f) => `<button type="button" class="byggval${bygget.form === f.id ? " vald" : ""}" data-byggval="form" data-id="${f.id}" aria-label="${f.namn}">
      <svg viewBox="-135 -140 270 215">${leksakSvg(f.id, null, null)}</svg></button>`).join("");
  }
  if (steg === "farg") {
    return BREV.farger.map((f) => `<button type="button" class="byggval farg${bygget.farg === f.id ? " vald" : ""}" data-byggval="farg" data-id="${f.id}" aria-label="${f.namn}" style="--f:${f.farg};--m:${f.mork}"></button>`).join("");
  }
  return BREV.extra.map((x) => `<button type="button" class="byggval${bygget.extra === x.id ? " vald" : ""}" data-byggval="extra" data-id="${x.id}" aria-label="${x.namn}">
    <svg viewBox="-135 -140 270 215">${extraIkon(x.id)}</svg></button>`).join("");
}

function visaBygget() {
  const b = S.aktivtBrev;
  if (!b) return;
  bygget = { form: null, farg: null, extra: null };
  oppnaModal(`<h2>${t(`🔨 Bygg ${escape(b.namn)}s önskan`, `🔨 Build ${escape(b.namn)}'s wish`)}</h2>
    <div class="bygg">
      <div class="byggvy">
        <svg id="byggSvg" viewBox="-135 -140 270 215" aria-hidden="true"></svg>
        <div class="onskan" title="${t("Teckningen", "The drawing")}"><svg viewBox="-135 -140 270 215" aria-hidden="true">${leksakSvg(b.form, b.farg, b.extra, true)}</svg></div>
      </div>
      <div class="byggrader">
        <div class="byggrad"><b>1</b><div class="valen" data-steg="form"></div></div>
        <div class="byggrad"><b>2</b><div class="valen" data-steg="farg"></div></div>
        <div class="byggrad"><b>3</b><div class="valen" data-steg="extra"></div></div>
      </div>
    </div>
    <div class="knapprad"><button class="menyknapp" type="button" data-slain disabled>${t("🎁 Slå in och skicka!", "🎁 Wrap it and send!")}</button></div>`, { bred: true });
  ritaBygget();
}

function ritaBygget() {
  const vy = $("byggSvg");
  if (!vy) return;
  vy.innerHTML = leksakSvg(bygget.form, bygget.farg, bygget.extra);
  for (const el of ruta.querySelectorAll(".valen")) el.innerHTML = valKnappar(el.dataset.steg);
  const klar = bygget.form && bygget.farg && bygget.extra;
  ruta.querySelector("[data-slain]").disabled = !klar;
}

function slaIn() {
  const b = S.aktivtBrev;
  if (!b || !bygget.form || !bygget.farg || !bygget.extra) return;
  const ratt = (bygget.form === b.form) + (bygget.farg === b.farg) + (bygget.extra === b.extra);
  const belopp = minuterKlappar(INSTALLNINGAR.brevMinuter + INSTALLNINGAR.brevMinuter * ratt);
  geKlappar(belopp);
  S.brevKlara = (S.brevKlara || 0) + 1;
  if (ratt === 3) {
    S.post += 1;
    uppdateraPostKnapp();
  }
  const leksak = leksakSvg(bygget.form, bygget.farg, bygget.extra);
  S.aktivtBrev = null;
  spara();
  LJUD.papper();
  LJUD.virvel();
  const svar = BREV.svar[ratt >= 2 ? ratt : 0];
  const bock = (ok) => (ok ? "✅" : "🤪");
  oppnaModal(`<div class="inslagning"><svg viewBox="-135 -150 270 225" aria-hidden="true">
      <g class="leksak">${leksak}</g>
      <g class="paket"><rect x="-80" y="-60" width="160" height="125" rx="8" fill="#d94141"/><rect x="-12" y="-60" width="24" height="125" fill="#ffd23f"/>
        <g class="lock"><rect x="-90" y="-82" width="180" height="30" rx="8" fill="#e85a5a"/><rect x="-12" y="-82" width="24" height="30" fill="#ffd23f"/>
        <path d="M 0 -82 C -40 -116 -46 -70 0 -82 C 46 -70 40 -116 0 -82" fill="#ffd23f" stroke="#c99a10" stroke-width="3"/></g></g>
    </svg></div>
    <h2>${escape(b.namn)}: </h2>
    <p class="repl" id="brevSvar"></p>
    <div class="brevratt"><span>${bock(bygget.form === b.form)} ${t("sak", "toy")}</span><span>${bock(bygget.farg === b.farg)} ${t("färg", "colour")}</span><span>${bock(bygget.extra === b.extra)} ${t("extra", "extra")}</span></div>
    <div class="storsiffra">+${fmt(belopp)} 🎁</div>
    ${ratt === 3 ? `<p class="liten">${t("Allt stämde! Du fick nissepost också 📬", "Everything matched! You got elf mail too 📬")}</p>` : ""}
    <div class="knapprad"><button class="menyknapp" type="button" data-stang>${t("🛷 Skicka!", "🛷 Send it!")}</button></div>`);
  setTimeout(() => {
    const el = $("brevSvar");
    if (!el) return;
    LJUD.fanfar();
    if (ratt === 3) konfetti(innerWidth / 2, innerHeight / 3, 80);
    saga(el, "barn", valj(svar));
  }, 1300);
}

// Klick i rutorna
ruta.addEventListener("click", (e) => {
  if (e.target.closest("[data-bygg]")) { LJUD.tryck(); visaBygget(); return; }
  const v = e.target.closest("[data-byggval]");
  if (v) {
    bygget[v.dataset.byggval] = v.dataset.id;
    LJUD.tryck();
    ritaBygget();
    const vy = $("byggSvg");
    if (vy) { vy.classList.remove("hopp"); void vy.getBoundingClientRect(); vy.classList.add("hopp"); }
    return;
  }
  if (e.target.closest("[data-slain]")) slaIn();
});

$("brevKnapp").addEventListener("click", visaBrev);

// Kritfiltret som gör barnens teckningar lite darriga
$("defs").querySelector("defs").insertAdjacentHTML("beforeend",
  `<filter id="f-krita" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>`);
uppdateraBrevKnapp();
