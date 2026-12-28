// =====================================================================
//  POKER – sidospåret "Kort & Klöver", bara med låtsaspengar
//  Två egna kort och tre på bordet, en motståndare. Lägg dig, satsa eller
//  satsa stort. Den som satsar stort kan bluffa bort motståndaren.
// =====================================================================
const Poker = (() => {
  const INSATS = 300, LAGT = 300, HOGT = 900;
  const FARG = ["♠", "♥", "♦", "♣"], RANG = { 11: "Kn", 12: "D", 13: "K", 14: "E" };
  const HANDER = ["Högsta kort", "Par", "Två par", "Triss", "Stege", "Färg", "Kåk", "Fyrtal", "Färgstege"];
  const lek = () => { const l = []; for (let f = 0; f < 4; f++) for (let r = 2; r < 15; r++) l.push({ f, r }); for (let i = l.length - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };

  // Ger en lista som går att jämföra steg för steg: [sort, viktigaste kortet, ...]
  function varde(kort) {
    const antal = {}; kort.forEach((k) => antal[k.r] = (antal[k.r] || 0) + 1);
    const g = Object.entries(antal).map(([r, n]) => [n, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    const r = g.map((x) => x[1]), farg = kort.every((k) => k.f === kort[0].f);
    let stege = g.length === 5 && r[0] - r[4] === 4;
    if (g.length === 5 && r.join() === "14,5,4,3,2") { stege = true; r.push(r.shift()); }
    const n = g.map((x) => x[0]).join("");
    const sort = stege && farg ? 8 : n === "41" ? 7 : n === "32" ? 6 : farg ? 5 : stege ? 4 : n === "311" ? 3 : n === "221" ? 2 : n === "2111" ? 1 : 0;
    return [sort, ...r];
  }
  const jamfor = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
  const nyGiv = () => { const l = lek(); return { jag: l.slice(0, 2), den: l.slice(2, 4), bord: l.slice(4, 7) }; };
  // Lägger sig motståndaren?
  function lagger(giv, stort) {
    const v = varde([...giv.den, ...giv.bord]);
    const chans = v[0] === 0 ? (stort ? .85 : .5) : v[0] === 1 ? (stort ? .5 : .12) : 0;
    return Math.random() < chans;
  }
  // Spelar klart en giv. Svarar med hur mycket kontot ändras.
  function avgor(giv, val) {
    const jag = varde([...giv.jag, ...giv.bord]), den = varde([...giv.den, ...giv.bord]);
    if (val === "lagg") return { netto: -INSATS, slut: "lade", jag, den };
    const satsat = val === "stort" ? HOGT : LAGT;
    if (lagger(giv, val === "stort")) return { netto: INSATS, slut: "bluff", jag, den, bluff: jag[0] === 0 };
    const c = jamfor(jag, den);
    return { netto: c > 0 ? INSATS + satsat : c < 0 ? -INSATS - satsat : 0, slut: c > 0 ? "vann" : c < 0 ? "forlorade" : "lika", jag, den };
  }
  const kortHTML = (k, dolt) => dolt ? `<span class="kort baksida"></span>` : `<span class="kort${k.f === 1 || k.f === 2 ? " rott" : ""}"><b>${RANG[k.r] || k.r}</b>${FARG[k.f]}</span>`;
  return { INSATS, LAGT, HOGT, HANDER, nyGiv, avgor, varde, jamfor, kortHTML };
})();
if (typeof module !== "undefined") module.exports = Poker;
