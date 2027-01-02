// =====================================================================
//  OFFLINE – gör att spelen fungerar utan internet
//
//  Det här är en "service worker": ett litet program som webbläsaren
//  kör i bakgrunden. Första gången man öppnar spelen med internet sparas
//  alla filerna på enheten. Sedan går spelen att starta även i bilen
//  eller på flyget.
//
//  Finns det internet hämtas alltid den senaste versionen (så syns det
//  man har ändrat direkt). Finns det inget internet, eller går det för
//  långsamt, används det som är sparat.
//
//  Lägger man till ett nytt spel ska dess mapp in i FILER här nedanför.
// =====================================================================

const CACHE = "bajskorv-studios";

// Allt som behövs för att spelen ska fungera utan internet
const FILER = [
  "./",
  "spel.css",
  "sprak.js",
  "offline.js",
  "topplista.js",
  "musik.js",
  "manifest.webmanifest",
  "favicon.svg",
  "favicon.png",
  "apple-touch-icon.png",
  "ikon-192.png",
  "ikon-512.png",
  ...["stjarnor", "parkour", "pappa", "hund", "fis", "bord", "godis", "aventyr", "bajsbyn", "matte", "skidor", "jul", "flytt"].flatMap((spel) => [spel + "/", spel + "/game.js", "dela/kort/" + spel + ".jpg"]),
  "dela/kort/sopbil.jpg",
  // Tomtens verkstad har fyra filer till (ljudfilerna med röster sparas när de spelas)
  "jul/texter.js",
  "jul/grafik.js",
  "jul/sladtur.js",
  "jul/jobb.js",
  "jul/brev.js",
  "jul/jul.css",
  "jul/ljud/finns.js",
  // Katten Görans matteresa har två filer till
  "matte/fragor.js",
  "matte/matte.css",
  // Ett kärl till: låtarna är stora och sparas inte, så radion är tyst utan internet
  "sopbil/",
  ...["spel", "delar", "varld", "bil", "hog", "kran", "figur", "hinder", "saker", "sopor", "turer", "ljud", "intro", "spelare", "moln", "sorter", "affar", "manus", "pynt", "gavor", "depa", "filmer", "kuliss", "ansikte", "lib/three-r188"].map((fil) => "sopbil/" + fil + ".js"),
  "sopbil/stil.css",
  "sopbil/bil.png",
  "sopbil/utseende.js",
  "sopbil/bilbild.js",
  ...["borje", "gerd", "idris", "alva", "noor", "elton", "tuva", "radio", "vaxeln"].map((f) => "sopbil/fig/" + f + ".png"),
  ...[500, 600, 700].map((vikt) => "sopbil/lib/fredoka-latin-" + vikt + "-normal.woff2"),
  ...["borje", "idris", "gerd", "viveka", "bo", "fax", "rosa", "lila", "gron", "brun", "alva", "noor", "elton", "tuva", "yngve", "gunbritt", "jury1", "jury2"].flatMap((f) => ["sopbil/fig/" + f + ".bin", "sopbil/fig/" + f + ".json"]),
  // Corporate Accounts: rösterna är stora och sparas först när de spelas
  "corp/",
  "dela/kort/corp.jpg",
  ...["konto.css", "manus.js", "figurer.js", "poker.js", "roster.js", "innehall/grund.js", "innehall/ovrigt.js", "innehall/samtal.js", "innehall/folket.js", "innehall/affarer.js", "innehall/vecka12.js", "innehall/vecka34.js", "innehall/vecka56.js", "varld.js", "moln.js", "tavla.js", "game.js", "bakgrund-dag-0.webp", "bakgrund-dag-1.webp", "bakgrund-dag-2.webp", "bakgrund-dag.webp", "bakgrund-kvall.webp", "bakgrund-tom.webp"].map((fil) => "corp/" + fil),
  // Flyttlasset har två filer till
  "flytt/fysik.js",
  "flytt/grund.js",
  "flytt/ljud.js",
  "flytt/grafik.js",
  "flytt/spelare.js",
  "flytt/spelare.css",
  "flytt/bil.png",
  "flytt/lib/planck.min.js",
  // 3D-testsidan (finns inte i menyn)
  "test3d/",
  "test3d/test3d.js",
  // Three.js, för 3D-spelen (MIT-licens, se three-LICENSE.txt)
  "three.min.js",
];

// Så länge väntar vi på internet innan vi tar det sparade i stället (millisekunder)
const VANTA_PA_NATET = 3000;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) =>
      // En fil i taget, så att en fil som saknas inte stoppar resten
      Promise.all(FILER.map((fil) => cache.add(new Request(fil, { cache: "reload" })).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  const fraga = e.request;
  if (fraga.method !== "GET" || new URL(fraga.url).origin !== self.location.origin) return;
  // Låtarna i Ett kärl till strömmas i bitar. Safari spelar dem bara om de kommer direkt från servern.
  if (/\/sopbil\/ljud\/(lat-|final-sang|jingel-|tyst)/.test(fraga.url)) return;
  e.respondWith(hamta(fraga));
});

async function hamta(fraga) {
  const cache = await caches.open(CACHE);
  // no-cache: fråga alltid servern om filen är ny, så att gamla och nya filer inte blandas
  const franNatet = fetch(fraga, { cache: "no-cache" }).then((svar) => {
    if (svar.ok) cache.put(fraga, svar.clone());
    return svar;
  });
  // Hämtningen fortsätter i bakgrunden, så att det sparade blir nytt till nästa gång
  franNatet.catch(() => {});

  const sparat = () => hittaSparat(cache, fraga);
  try {
    return await Promise.race([
      franNatet,
      new Promise((_, nej) => setTimeout(nej, VANTA_PA_NATET)),
    ]);
  } catch (fel) {
    // Inget internet, eller för långsamt: ta det sparade om det finns
    const svar = await sparat();
    if (svar) return svar;
    return franNatet; // Inget sparat – vänta på nätet i alla fall
  }
}

async function hittaSparat(cache, fraga) {
  const svar = await cache.match(fraga, { ignoreSearch: true });
  if (svar) return svar;
  // "hund/index.html" är samma sida som "hund/"
  const url = new URL(fraga.url);
  if (url.pathname.endsWith("/index.html")) {
    url.pathname = url.pathname.slice(0, -"index.html".length);
    return cache.match(url.href, { ignoreSearch: true });
  }
  return undefined;
}
