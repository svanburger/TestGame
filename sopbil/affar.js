// =====================================================================
//  AFFÄR – allt som finns i depån. Verktyg kostar kudos, pynt kostar pant.
//  Pynt påverkar aldrig hur bra man spelar.
// =====================================================================
export const VERKTYG = {
  arm: {ikon: '🦾', namn: 'Snabbare arm', text: 'Armen har gått en kurs till. På gymmet.', pris: 400},
  motor: {ikon: '🔧', namn: 'Starkare motor', text: 'Samma motor. Fler rör.', pris: 400},
  magnet: {ikon: '🧲', namn: 'Större magnet', text: 'Pant och påsar flyger till bilen.', pris: 300},
};
export const verktygspris = (v, niva) => Math.round(VERKTYG[v].pris * 1.9 ** niva / 50) * 50;
// Varje nivå ger lite mindre än den förra, så att det alltid går att köpa en till utan att spelet spårar ur
export const styrka = niva => 1 - .8 ** niva;

export const LACK = {
  gul: {namn: 'Kommungul', pris: 0, f: [0xf7a81b, 0xf6efdf, 0x12665e]}, rod: {namn: 'Brandbil', pris: 15, f: [0xd8352c, 0xfbf3e6, 0x2b3036]}, bla: {namn: 'Blåbär', pris: 15, f: [0x2f74c4, 0xeef4fa, 0x183a66]},
  gron: {namn: 'Groda', pris: 15, f: [0x4fae3f, 0xf4f7dc, 0x1f5a33]}, rosa: {namn: 'Rosa', pris: 20, f: [0xf06aa6, 0xfff0f5, 0x8a2f6a]}, lila: {namn: 'Vindruva', pris: 20, f: [0x7d4fc4, 0xf3ecfb, 0x3a2468]},
  turkos: {namn: 'Badhus', pris: 20, f: [0x24b8b4, 0xfdf6e8, 0xe8673c]}, svart: {namn: 'Direktör', pris: 30, f: [0x24272e, 0x3a3f48, 0xd9a83a]}, vit: {namn: 'Nytvättad', pris: 30, f: [0xf5f6f4, 0xffffff, 0x3f8fd0]}, guld: {namn: 'Årets guld', pris: 60, f: [0xe2ad2e, 0xf7dc8a, 0x8a5a14]},
};
export const MONSTER = {
  inget: {namn: 'Inget', pris: 0}, prickar: {namn: 'Prickar', pris: 20}, rander: {namn: 'Ränder', pris: 20}, ko: {namn: 'Ko', pris: 25}, flammor: {namn: 'Flammor', pris: 35}, blixt: {namn: 'Blixtar', pris: 30}, blommor: {namn: 'Blommor', pris: 30}, regnbage: {namn: 'Regnbåge', pris: 40},
};
// Tutor. "egen" är den som följer med den man spelar som.
export const TUTOR = {
  egen: {ikon: '📯', namn: 'Min egen', pris: 0}, prutt: {ikon: '💨', namn: 'Lufttryck', pris: 20}, ko: {ikon: '🐄', namn: 'Ko', pris: 15}, anka: {ikon: '🦆', namn: 'Anka', pris: 15}, asna: {ikon: '🫏', namn: 'Åsna', pris: 20}, skepp: {ikon: '🚢', namn: 'Ångbåt', pris: 25}, glassbil: {ikon: '🍦', namn: 'Inte glassbil', pris: 30}, rap: {ikon: '🥤', namn: 'Läsk', pris: 20},
};
export const TAK = {
  inget: {ikon: '✖️', namn: 'Inget', pris: 0}, anka: {ikon: '🦆', namn: 'Badanka', pris: 25}, banan: {ikon: '🍌', namn: 'Banan', pris: 25}, propeller: {ikon: '🚁', namn: 'Propeller', pris: 35}, krona: {ikon: '👑', namn: 'Krona', pris: 40}, tarta: {ikon: '🎂', namn: 'Jävstårta', pris: 40}, disco: {ikon: '🪩', namn: 'Discokula', pris: 50}, pris: {ikon: '🏆', namn: 'Årets Morgondag', pris: 0, last: true},
};
// Klistermärken: bilder och texter. Har man köpt ett får man använda det hur många gånger man vill.
export const MARKEN = {
  bajs: {ikon: '💩', pris: 5}, dino: {ikon: '🦖', pris: 5}, enhorning: {ikon: '🦄', pris: 5}, raket: {ikon: '🚀', pris: 5}, stjarna: {ikon: '⭐', pris: 3}, banan: {ikon: '🍌', pris: 3}, blackfisk: {ikon: '🐙', pris: 5}, blomma: {ikon: '🌼', pris: 3}, fotboll: {ikon: '⚽', pris: 3}, robot: {ikon: '🤖', pris: 5}, groda: {ikon: '🐸', pris: 5}, regnbage: {ikon: '🌈', pris: 5}, pizza: {ikon: '🍕', pris: 5}, spoke: {ikon: '👻', pris: 5},
  sopis: {text: ['SOPIS'], pris: 5}, gass: {text: ['JAG BROMSAR', 'FÖR GÄSS'], pris: 8}, borje: {text: ['GODKÄND', 'AV BÖRJE'], pris: 8}, andra: {text: ['MIN ANDRA BIL ÄR', 'OCKSÅ EN SOPBIL'], pris: 8}, barn: {text: ['BARN I BILEN.', 'DET KÖR.'], pris: 8}, moten: {text: ['VI HAR HAFT', 'MÖTE OM DETTA'], pris: 8},
};
export const MAXMARKEN = 16;

export const FIGURER = {
  idris: {namn: 'Idris', text: 'Stilmedveten. Hatar kladd.', tuta: 'vanlig', tutnamn: 'Lufthorn'}, alva: {namn: 'Alva', text: 'Tävlar mot alla, även brevbäraren.', tuta: 'fanfar', tutnamn: 'Sportfanfar'}, noor: {namn: 'Noor', text: 'Lugn. Ser allt.', tuta: 'klocka', tutnamn: 'Mjuk klocka'},
  elton: {namn: 'Elton', text: 'Pratar med kärlen.', tuta: 'tuba', tutnamn: 'Tuba'}, tuva: {namn: 'Tuva', text: 'Modigast. Sämst på kartor.', tuta: 'horn', tutnamn: 'Vikingahorn'},
};

// Vad bolaget heter efter varje upphandling. När namnen är slut börjar de om, fast nya.
const RENT = ['Generellt', 'Principiellt', 'Teoretiskt', 'Ut Sagt', 'Tekniskt', 'Formellt', 'Hypotetiskt', 'Krasst', 'Spontant', 'Juridiskt'];
export const bolag = period => 'Nya '.repeat(Math.min(3, Math.floor(period / RENT.length))) + 'Rent ' + RENT[period % RENT.length];

// Rutinerna man väljer mellan vid en upphandling. Samma rutin kan väljas igen och blir då starkare.
export const RUTINER = {
  backvarnare: {ikon: '🙇', namn: 'Ursäktande backvarnare', text: 'Bilen säger förlåt när den backar.', ger: 'Gässen flyttar sig fortare och ger mer kudos.'},
  vast: {ikon: '🦺', namn: 'En väst till', text: 'Utanpå västen, så att västen syns.', ger: 'Mer kudos på natten och i snö.'},
  halsa: {ikon: '👋', namn: 'Hälsa på kärlet', text: 'Tuta kort före varje lyft.', ger: 'Mer kudos för kärl du har hälsat på.'},
  avvikelse: {ikon: '📋', namn: 'Avvikelserapport', text: 'Fylls i när inget har avvikit.', ger: 'Bonus efter tio rätt i rad.'},
  fika: {ikon: '☕', namn: 'Riskbedömd fika', text: 'Termosen får en egen kon.', ger: 'Fler termosar på vägen, och farten håller längre.'},
  stegmal: {ikon: '👟', namn: 'Stegmål för Börje', text: 'Han sitter i en sopbil.', ger: 'Varje gupp räknas som steg och ger kudos.'},
};

// Diplom efter turen. Det första som stämmer delas ut.
export const DIPLOM = [
  ['klirrfri', 'Årets klirrfria', t => t.glas >= 3 && !t.klirr], ['pase', 'Årets påse', t => t.pasar >= 14], ['tut', 'Mest tut per invånare', t => t.tut >= 25], ['skada', 'Flitigaste skadeanmälaren', t => t.rivna >= 15], ['rakast', 'Rakast kärl', t => t.prick >= 7],
  ['felfri', 'Allt i rätt fack', t => t.antal > 0 && t.ratt === t.antal], ['pant', 'Pantministern', t => t.pant >= 15], ['tut2', 'Näst mest tut per invånare', t => t.tut >= 10], ['skada2', 'God skadeanmälare', t => t.rivna >= 5], ['narvaro', 'Närvaro', () => true],
];
export const MILSTOLPAR = [[100, 200, 'Ett guldkärl står i depån.'], [500, 500, 'Du har fått en staty. Den är inte lik.'], [1000, 1000, 'Statyn har fått en egen staty.']];
