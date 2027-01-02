// Inställningarna och det som alla filer i Flyttlasset använder.
// (Döp aldrig en egen variabel till bara t, den är till för språken.)
"use strict";

const INSTALLNINGAR = {
  saker: 10,            // Så många saker får man lasta när taket är tomt
  sakerIgen: 5,         // Så många får man lägga till på varje ny rastplats
  hylla: 5,             // Så många saker syns att välja på
  elaktVarde: 3,        // Mynt för en knepig sak (en vanlig ger 1)
  trick: {
    hopp: 0.33,         // Sekunder i luften för att det ska räknas
    stegring: 0.4,      // Sekunder med framhjulen i luften
    racerfart: 11.5,    // Meter per sekund, i tre sekunder
    lugn: 1.1,          // Så länge efteråt får inget trilla av
  },
  // Uppgraderingarna. Varje steg ändrar FYSIK lite grann.
  priser: [12, 30, 60, 110, 180],
  uppgraderingar: {
    motor: { ikon: "motor", namn: t("Motor", "Engine"), ger: (n) => ({ toppfart: 12 + n * 1.3, gasKraft: 2.3 + n * 0.45 }) },
    fjadring: { ikon: "fjadring", namn: t("Fjädring", "Suspension"), ger: (n) => ({ dampning: 0.55 + n * 0.08, fjadring: 2.3 - n * 0.07 }) },
    racke: { ikon: "racke", namn: t("Takräcke", "Roof rack"), ger: (n) => ({ extraKant: n * 0.08, friktion: 0.85 + n * 0.06 }) },
  },
  farger: ["#ef4b3c", "#2f8fd8", "#ffb52e", "#4cb963", "#9b5de5", "#ff7fb0"],
  // Lass som står på rastplatsen från början. Varje rad är en sak: var
  // den ligger på taket, och sist vad den är värd.
  startlass: [
    { namn: t("Flyttgubben", "Mover Morris"), resor: 1, farg: 1, lass: [["soffa", -0.765, 1.541, 0, 2], ["tv", -1.041, 2.195, -0.221, 2], ["lada", 0.849, 1.702, -1.345, 2]] },
    { namn: t("Tant Tung", "Aunt Anvil"), resor: 3, farg: 2, lass: [["piano", -1.017, 1.716, 0, 6], ["kyl", 0.661, 1.994, 0, 4], ["badkar", -0.83, 2.756, 0, 3], ["lada", -0.627, 3.327, 0.462, 2], ["vaxt", 0.709, 3.563, 0, 5]] },
    { namn: t("Kusin Kaos", "Cousin Chaos"), resor: 6, farg: 4, lass: [["badkar", -0.907, 1.44, 0, 7], ["tvatt", 0.714, 1.643, 0.239, 6], ["ko", -0.702, 2.302, 0.344, 9], ["tv", -0.759, 3.325, 0.56, 4]] },
  ],
  startSecondhand: [
    { typ: "lampa", varde: 5, namn: t("Tant Tung", "Aunt Anvil") },
    { typ: "soffa", varde: 4, namn: t("Kusin Kaos", "Cousin Chaos") },
    { typ: "boll", varde: 4, namn: t("Flyttgubben", "Mover Morris") },
  ],
};

const { BIL, SAKER, SNALLA, ELAKA, byggVag, Varld, slump } = Fysik;
const DT = 1 / 60;
const duk = document.getElementById("spel");
let c = duk.getContext("2d");
function rityta(k) { c = k; }
// Äldre iPads (före iOS 16) kan inte rita rundade rutor själva
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, b, h, r) {
    const q = Math.min(r || 0, b / 2, h / 2);
    this.moveTo(x + q, y);
    this.arcTo(x + b, y, x + b, y + h, q);
    this.arcTo(x + b, y + h, x, y + h, q);
    this.arcTo(x, y + h, x, y, q);
    this.arcTo(x, y, x + b, y, q);
    this.closePath();
  };
}
const $ = (id) => document.getElementById(id);
const TYPSNITT = 'ui-rounded, "SF Pro Rounded", system-ui, -apple-system, sans-serif';

let W = 0, H = 0, topp = 0, botten = 0;
function storlek() {
  const d = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth;
  H = window.innerHeight;
  duk.width = W * d;
  duk.height = H * d;
  duk.style.width = W + "px";
  duk.style.height = H + "px";
  c.setTransform(d, 0, 0, d, 0, 0);
  const stil = getComputedStyle(document.documentElement);
  topp = parseFloat(stil.getPropertyValue("--sakert-topp")) || 0;
  botten = parseFloat(stil.getPropertyValue("--sakert-botten")) || 0;
}
window.addEventListener("resize", storlek);
storlek();

// ---------------------------------------------------------------------
//  Det som sparas
// ---------------------------------------------------------------------
function las(namn, standard) {
  try { return JSON.parse(localStorage.getItem("flytt-" + namn)) || standard; } catch (e) { return standard; }
}
function skriv(namn, varde) {
  try { localStorage.setItem("flytt-" + namn, JSON.stringify(varde)); } catch (e) { /* Privat läge: det gäller tills sidan stängs */ }
}
let ljudPa = las("ljud", "pa") === "pa";
