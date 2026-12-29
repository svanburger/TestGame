// =====================================================================
//  INRINGT – de som ringer till dig. Mest support och fel nummer.
//  Man kan låta det ringa. Någon gång borde man ha svarat.
//
//  { id, namn (står på skärmen), fran, till, om, steg (som i SCENER), missad: utfall }
//  Evert är en och samma person hela vägen: den som orkar hjälpa honom
//  med lösenordet får veta vad han äger.
// =====================================================================
const INRINGT = [];
const inringt = (id, namn, fran, till, repliker, steg, missad, om) => {
  for (const k in repliker) MANUS[`in/${id}-${k}`] = [k.startsWith("du") ? "du" : "kund", repliker[k]];
  const n = (l) => l.map((s) => typeof s === "string" ? `in/${id}-${s}` : s.val ? { val: s.val.map(([k, u]) => [k, { ...u, sag: n(u.sag) }]) } : s);
  INRINGT.push({ id, namn, fran, till, om, steg: n(steg), missad });
};
// Röst och regi till de som ringer in
const IN_ROSTER = {
  evert: ["man, 74 år, lugn, lite skrovlig, dalmål", "elderly, unhurried, kind, a bit hard of hearing"],
  vaxel: ["kvinna, 40 år, stressad men korrekt", "brisk, stressed, reading from a list"],
  faktura: ["man, 50 år, irriterad göteborgare", "irritated, loud, then embarrassed"],
  felring: ["kvinna, 30 år, bestämd, dricker något", "hungry, impatient, certain she is right"],
  enkat: ["ung man, 20 år, entonig", "bored, reading a script monotonously"],
  forr: ["kvinna, 45 år, varm men orolig", "worried, careful, lowering her voice"],
  tyst: ["ingen, bara andning och ett kontor i bakgrunden", "long silence, breathing, office in the background"],
  demo: ["man, 35 år, talar fort", "fast, enthusiastic, never listens"],
  press: ["kvinna, 41 år, vänlig journalist", "friendly, relaxed, dangerous"],
  chock: ["man, 55 år, förtvivlad", "panicking, whispering in a meeting room"],
  skola: ["kvinna, 58 år, skolsekreterare", "cheerful, overworked, children in the background"],
  headh: ["man, 47 år, sammetslen", "smooth, confidential, flattering"],
  konkur: ["kvinna, 36 år, låg röst", "nervous, hushed, whispering"],
  avsl: ["man, 60 år, vänlig, bestämd", "polite, final, a little sad"],
  revis: ["kvinna, 52 år, torr", "dry, precise, unhurried"],
};
inringt("evert", "Evert, okänt företag", 2, 5, {
  hej: "Hej, det är Evert. Är det supporten? Det är nåt med lösenordet. Det säger att det är fel, men det är mitt.",
  "du-hjalp": "Det här är sälj. Men vi tittar på det. Vad står det på skärmen?",
  tack: "Det står Caps Lock. Vem är det? Aha. Tack ska du ha. Ingen brukar stanna kvar så här länge.",
  "du-vidare": "Du har kommit till sälj. Jag kopplar dig till supporten.",
  vidare: "Jaha. Det var de som kopplade mig till dig.",
  "du-salj": "Har du funderat på fler licenser?",
  salj: "Fler? Jag kommer ju inte in i den jag har.",
}, ["hej", { val: [
  ["Hjälp honom med lösenordet", { sag: ["du-hjalp", "tack"], e: { E: -5 }, f: { evert: 1 } }],
  ["Koppla vidare", { sag: ["du-vidare", "vidare"], e: { E: 1 } }],
  ["Sälj något", { sag: ["du-salj", "salj"], e: { E: -2, F: 1 } }]] }], { efter: "Evert lämnade ett meddelande. Man hörde honom leta efter knappen för att lägga på." });
inringt("evert2", "Evert", 7, 10, {
  hej: "Hej, det är Evert igen. Nu kommer jag in. Men nu kommer jag inte ut.",
  "du-ut": "Uppe till höger finns en liten gubbe. Tryck på den.",
  ut: "På gubben? Det känns lite ohövligt. Men se där. Du är bra på det här. Vad är det du gör egentligen?",
  "du-gor": "Jag jobbar med lösningar.",
  gor: "Det låter tungt. Köp dig ett wienerbröd från mig.",
  "du-stang": "Stäng av datorn, så löser det sig.",
  stang: "Det sa den förra också. Hen som slutade.",
}, ["hej", { val: [
  ["Förklara var man loggar ut", { sag: ["du-ut", "ut", "du-gor", "gor"], e: { E: -4 }, f: { evert: 2 } }],
  ["Be honom stänga av datorn", { sag: ["du-stang", "stang"], e: { E: -1 }, f: { evert: 0 } }]] }], { f: { evert: 0 }, efter: "Evert ringde fyra gånger. Sedan slutade han." }, (S) => S.gjort.evert === 1);
inringt("evert3", "Evert", 13, 16, {
  hej: "Evert här. Den här gången är det inget fel. Jag tänkte bara att nån borde ringa dig också.",
  "du-bra": "Vad snällt. Hur mår du själv?",
  bra: "Jo tack. Jag har lämnat över till grabbarna. De har nittio traktorer och ingen ordning. Får de ringa dig?",
  "du-klart": "Absolut. Vad är det för traktorer?",
  klart: "Alla. Det är vi som hyr ut dem. I hela landet. Har jag inte sagt det?",
  "du-mote": "Tack, men jag sitter i ett möte.",
  mote: "Det gör ni alltid. Sköt om dig.",
}, ["hej", { val: [
  ["Fråga hur han mår", { sag: ["du-bra", "bra", "du-klart", "klart"], e: { E: 6 }, f: { evert: 3 } }],
  ["Säg att du sitter i möte", { sag: ["du-mote", "mote"], e: { E: -2 }, f: { evert: 0 } }]] }], { f: { evert: 0 }, efter: "Ett missat samtal från Evert. Inget meddelande den här gången." }, (S) => S.gjort.evert === 2);
inringt("evert4", "Everts Maskin AB", 20, 24, {
  hej: "Hej, det är Evert. Grabbarna vill ha sånt där system. Fyrahundra stycken. De undrade vem man ska ringa. Jag sa att jag bara känner en.",
  "du-ja": "Då skriver vi ett avtal, i lugn och ro.",
  ja: "Bra. Skicka det på papper. Jag kommer in i datorn, men jag litar inte på den.",
  "du-mer": "Fyrahundra? Säg åttahundra, så får ni ett bättre pris.",
  mer: "Jaså. Du låter som de andra nu. Vi tar hundra.",
}, ["hej", { val: [
  ["Skriv avtal på det de behöver", { sag: ["du-ja", "ja"], e: { F: 8, E: 4 }, r: { stjarnan: 1 }, f: { evert: 4 }, salt: ["Everts Maskin", 2.4, 24000] }],
  ["Föreslå det dubbla", { sag: ["du-mer", "mer"], e: { F: 4, L: 4 }, salt: ["Everts Maskin", .6, 6000] }]] }], { sen: [1, "evert-brev"], efter: "Evert lämnade ett långt meddelande. Han läste upp sitt nummer två gånger." }, (S) => S.gjort.evert === 3);
inringt("vaxel", "Växeln", 2, 6, {
  hej: "Växeln. Jag har en kund som är arg och vill prata med din föregångare. Jag kopplar.",
  "du-nej": "Vänta, hen har slutat.",
  nej: "Jag vet. Det är därför de är arga.",
  "du-ja": "Koppla. Jag tar det.",
  ja: "Tack. Du är den första som säger ja. Då skriver jag upp dig på alla.",
  "du-jonas": "Koppla till Jonas, han kan det där.",
  jonas: "Jonas har redan fyra. Han låter så glad.",
}, ["hej", { val: [
  ["Säg att föregångaren har slutat", { sag: ["du-nej", "nej"], e: { E: -4 } }],
  ["Ta samtalet", { sag: ["du-ja", "ja"], e: { E: -7, F: 3 }, f: { v1_vaxel: 1 } }],
  ["Koppla till Jonas", { sag: ["du-jonas", "jonas"], r: { jonas: 1 }, e: { E: 1 } }]] }], { e: { F: -2 }, efter: "Växeln skrev: ”Kunden ringde vd i stället.”" });
inringt("faktura", "Kund, okänt vilken", 3, 9, {
  hej: "Jag har fått tre fakturor på samma sak och ingen av dem stämmer! Vem är det som ansvarar?",
  "du-ansvar": "Det gör jag. Vad står det på dem?",
  ansvar: "Det står … nej, vänta. Det står ett annat företags namn. Det är inte ens ni.",
  "du-sorry": "Jag beklagar verkligen upplevelsen.",
  sorry: "Upplevelsen? Jag har inte haft en upplevelse. Jag har haft tre fakturor.",
  "du-gunnar": "Jag kopplar dig till Gunnar på Ekonomi. Han älskar det här.",
  gunnar: "Äntligen någon som vet vem man ska prata med.",
}, ["hej", { val: [
  ["Beklaga upplevelsen", { sag: ["du-sorry", "sorry"], e: { E: -3, F: -1 } }],
  ["Ta ansvar och fråga vad det står", { sag: ["du-ansvar", "ansvar"], e: { E: -3, F: 2 } }],
  ["Koppla till Gunnar", { sag: ["du-gunnar", "gunnar"], r: { ekonomi: 1 } }]] }], { e: { F: -1 }, efter: "Någon lämnade tre arga meddelanden. Det sista är mest pinsamt." });
inringt("felring", "Okänt nummer", 1, 8, {
  hej: "Hej, jag skulle vilja beställa en capricciosa och en vesuvio. Går det att få bröd till?",
  "du-fel": "Det här är Corporate Accounts.",
  fel: "Jaha. Har ni pizza?",
  "du-order": "Absolut. Hur många användare gäller det?",
  order: "Två. Eller tre, om ungarna äter. Hur lång tid tar det?",
  "du-tid": "Sex till nio månader.",
  tid: "Då tar vi kebab.",
}, ["hej", { val: [
  ["Säg att hon har ringt fel", { sag: ["du-fel", "fel"], e: { E: 2 } }],
  ["Ta beställningen", { sag: ["du-order", "order", "du-tid", "tid"], e: { E: 5, L: 1 } }]] }], { efter: "Ett meddelande: ”Jag vill bara säga att ni har dålig service. Och ingen meny.”" });
inringt("enkat", "Kvalitetsenheten", 6, 12, {
  hej: "Hej. Jag ringer från Kvalitetsenheten och har elva frågor om hur du upplever att bli ringd.",
  "du-bra": "Bra, tack. Fem av fem.",
  bra: "Tack. Då noterar jag att du är nöjd. Får vi ringa och följa upp det?",
  "du-sann": "Just nu? Störande.",
  sann: "Det alternativet finns inte. Jag sätter ”mycket nöjd”. Det är det som ligger närmast.",
}, ["hej", { val: [
  ["Ge fem av fem", { sag: ["du-bra", "bra"], e: { E: -3, F: 1 } }],
  ["Svara ärligt", { sag: ["du-sann", "sann"], e: { E: 1 } }]] }], { efter: "Du har fått en ny enkät: ”Varför svarade du inte?”" });
inringt("forr", "Privat nummer", 8, 13, {
  hej: "Hej, förlåt att jag ringer det här numret. Det brukade vara min sambos. Jag ville bara höra om det var någon där.",
  "du-jag": "Det är jag som har platsen nu.",
  jag: "Jaha. Vad bra. Går du hem i tid?",
  "du-ibland": "Ibland.",
  ibland: "Gör det oftare. Det finns en burk bakom skärmen i Mappen, sa hen. Jag vet inte vad det betyder. Hen skrattade när hen sa det.",
  "du-nej": "Du har kommit fel, tror jag.",
  nej: "Ja. Det är nog bäst så.",
}, ["hej", { val: [
  ["Säg att platsen är din nu", { sag: ["du-jag", "jag", "du-ibland", "ibland"], e: { E: 3 }, f: { makrot: 1, v2_sambon: 1 } }],
  ["Säg att hon har ringt fel", { sag: ["du-nej", "nej"], e: { E: -2 } }]] }], { efter: "Numret försvann ur listan. Tommy vet inte hur." });
inringt("demo", "Partnerprogrammet", 9, 15, {
  hej: "Tjena! Jag säljer ett verktyg som hjälper säljare att sälja verktyg till säljare. Har du tre minuter?",
  "du-nej": "Jag är inte beslutsfattare.",
  nej: "Perfekt! Vem är det?",
  "du-byt": "Om du köper mitt, så köper jag ditt.",
  byt: "Är du seriös? Det är det bästa jag har hört på hela året. Vem skickar fakturan?",
  "du-vem": "Båda.",
}, ["hej", { val: [
  ["Säg att du inte är beslutsfattare", { sag: ["du-nej", "nej"], e: { E: -1 } }],
  ["Föreslå att ni köper av varandra", { sag: ["du-byt", "byt", "du-vem"], e: { L: 7, F: 3 }, f: { v2_byte: 1 }, sen: [6, "byteshandel"] }]] }], { efter: "Han har lagt till dig i sitt nätverk. Och i sin säljprognos." });
inringt("skola", "Kommunens växel", 11, 17, {
  hej: "Hej! Det är från skolan. Våra tolv datorer säger att licensen gick ut i går, och nu har vi elever här. Riktiga.",
  "du-fri": "Jag låser upp dem i en månad. Vi löser pappren sen.",
  fri: "Du är en ängel! Hör ni, barn, det går att räkna igen! De buar.",
  "du-pris": "Då behöver ni förnya. Det är tolv licenser.",
  pris: "Jaha. Då tar jag det ur läroboksbudgeten. Den är ändå slut.",
  "du-support": "Det där är en supportfråga.",
  support: "Jag har väntat i supporten sedan i tisdags. De spelar samma låt.",
}, ["hej", { val: [
  ["Lås upp gratis i en månad", { sag: ["du-fri", "fri"], e: { E: 6 }, r: { juridik: -1 }, sen: [8, "skolan"] }],
  ["Sälj tolv licenser", { sag: ["du-pris", "pris"], e: { F: 2, E: -4 }, salt: ["Kommunens skola", .1, 1400] }],
  ["Koppla till supporten", { sag: ["du-support", "support"], e: { E: -2 } }]] }], { e: { E: -2 }, efter: "Man hörde barn i meddelandet. De räknade högt." });
inringt("press", "Privat nummer", 17, 22, {
  hej: "Hej! Jag skriver om arbetsliv och har hört så mycket gott om er. Hur skulle du beskriva stämningen, just nu?",
  "du-familj": "Vi är som en familj.",
  familj: "Vad fint. Det sa de andra också. Ordagrant. Får jag citera dig?",
  "du-anonym": "Får jag vara anonym?",
  anonym: "Självklart. Berätta. Jag antecknar inte ens. Än.",
  "du-press": "Du får prata med Fanny på Marknad.",
  press: "Det har jag gjort. Hon grät lite. Av stolthet, sa hon.",
}, ["hej", { val: [
  ["”Vi är som en familj”", { sag: ["du-familj", "familj"], e: { F: 2, L: 3 }, r: { marknad: 1 } }],
  ["Be att få vara anonym", { sag: ["du-anonym", "anonym"], e: { E: 5 }, f: { v4_press: 1 }, sen: [4, "artikeln"] }],
  ["Hänvisa till Fanny", { sag: ["du-press", "press"], e: { E: -1 } }]] }], { efter: "Hon lämnade inget meddelande. Hon ringde Vidar i stället." });
inringt("chock", "Kund, viskar", 14, 20, {
  hej: "Hej, det är supporten va? Jag sitter i en styrelsepresentation och bild fyra är borta. Alla tittar på mig. Vad gör jag?",
  "du-fraga": "Säg att du vill höra deras tankar innan du visar bild fyra.",
  fraga: "Vänta. De … de pratar. Alla pratar. Herregud. Det här är det bästa möte jag har haft.",
  "du-start": "Har du provat att starta om?",
  start: "Mig eller datorn?",
}, ["hej", { val: [
  ["Be honom starta om", { sag: ["du-start", "start"], e: { E: -1 } }],
  ["Lär honom att vända frågan", { sag: ["du-fraga", "fraga"], e: { E: -3, F: 3 }, f: { v3_bildfyra: 1 }, sen: [4, "bildfyra"] }]] }], { efter: "Ett meddelande på fyrtio sekunder. Man hör någon harkla sig, och sedan en dörr." });
inringt("tyst", "Internt nummer", 18, 25, {
  hej: "…",
  "du-halla": "Hallå?",
  halla: "Förlåt. Jag skulle bara se om anknytningen fortfarande var kopplad.",
  "du-tyst": "…",
  tyst: "Okej. Vi hörs. Eller så.",
}, ["hej", { val: [
  ["”Hallå?”", { sag: ["du-halla", "halla"], e: { E: -4 } }],
  ["Vara tyst tillbaka", { sag: ["du-tyst", "tyst"], e: { E: -3 }, r: { it: 1 } }]] }], { efter: "Anknytningen står nu som ”ledig” i växelns lista." });
inringt("headh", "Diskret & Partner", 19, 25, {
  hej: "Hej. Kan du prata ostört? Bra. Jag har hört ditt namn i tre olika rum den här veckan.",
  "du-vad": "Vad sa de?",
  vad: "Att du är intressant. Det är det ordet man använder innan man bestämmer sig.",
  "du-nej": "Jag trivs där jag är.",
  nej: "Det gör alla. Fram till fredagen. Spara mitt nummer.",
}, ["hej", { val: [
  ["Fråga vad de sa", { sag: ["du-vad", "vad"], e: { E: 3 }, f: { v4_jagad: 1 } }],
  ["Säg att du trivs", { sag: ["du-nej", "nej"], e: { E: -1 }, f: { v4_jagad: 1 } }]] }], { efter: "Ett diskret meddelande. Pernilla frågade i korridoren vem som ringde." });
inringt("konkur", "Hemligt nummer", 21, 24, {
  hej: "Du känner inte mig. Jag sitter på samma stol som du, fast hos konkurrenten. Har Adrian varit hos er också?",
  "du-ja": "Ja. Fyra rutor?",
  ja: "Fyra rutor. Lyssna. Han frågar vad bara du kan. Svara inte ”relationer”. Alla som svarade relationer är borta.",
  "du-nej": "Jag kan inte kommentera det.",
  nej: "Nej. Det var så jag lät också.",
}, ["hej", { val: [
  ["”Ja. Fyra rutor?”", { sag: ["du-ja", "ja"], e: { E: 3 }, f: { v5_tips: 1 } }],
  ["Inte kommentera", { sag: ["du-nej", "nej"], e: { E: -3 } }]] }], { efter: "Hon försökte inte igen. Numret finns inte längre." });
inringt("avsl", "Nordvik Industri", 22, 27, {
  hej: "Hej, det är från Nordvik. Vi ser i er årsrapport att vi är er största kund. Vi köpte tre licenser. Vill du förklara?",
  "du-fel": "Det är ett fel. Jag rättar det i dag.",
  fel: "Tack. Då slipper jag ringa er revisor. Det var nästa samtal på listan.",
  "du-pot": "Det är potentialen som avses.",
  pot: "Jaså. Då har vi också potential att byta leverantör.",
}, ["hej", { val: [
  ["Säg att det är fel och rätta det", { sag: ["du-fel", "fel"], e: { L: -12, F: -5 } }],
  ["Förklara att det är potentialen", { sag: ["du-pot", "pot"], e: { L: 5, F: 1 }, f: { v5_nordvik: 1 } }]] }], { e: { L: 4 }, f: { v5_nordvik: 1 }, efter: "Nordvik lämnade ett vänligt meddelande och ett diarienummer." }, (S) => S.L > 25);
inringt("revis", "Revisionsbyrån", 26, 29, {
  hej: "God dag. Jag ringer bara för att bekräfta en siffra. Hur många kunder har ni? Ungefär går bra.",
  "du-sann": "Vill du ha dem som finns, eller dem som står i systemet?",
  sann: "Det var ett mycket bra svar. Tack. Jag skriver upp ditt namn. I rätt kolumn.",
  "du-manga": "Väldigt många.",
  manga: "Väldigt många. Med stort V? Bra. Då har jag er samtliga på samma svar.",
}, ["hej", { val: [
  ["”Dem som finns, eller dem i systemet?”", { sag: ["du-sann", "sann"], e: { L: -8, F: 2 } }],
  ["”Väldigt många”", { sag: ["du-manga", "manga"], e: { L: 5, F: 1 } }]] }], { e: { F: -2 }, efter: "Hon ringde Gunnar i stället. De pratade i två timmar." });
Object.assign(SENARE, {
  "evert-brev": { fran: "Evert", amne: "Papper", text: "Hej. Du svarade inte, så grabbarna ringde ett annat bolag. Men jag sa åt dem att köpa tio av dig ändå. För lösenordets skull.", bara: true },
  byteshandel: { fran: "Gunnar, Ekonomi", amne: "Två lika stora fakturor", text: "Vi har köpt något för exakt samma summa som vi har sålt. Ingen av sakerna går att hitta. Var ska jag ställa dem?", val: [
    { k: "Bokför dem som omsättning", s: "Båda är omsättning. Det är två riktiga fakturor.", e: { F: 4, L: 8 }, r: { ekonomi: -1 }, efter: "Gunnar bokförde dem. Han skrev också upp klockslaget." },
    { k: "Ta bort båda", s: "Ta bort båda. De tar ut varandra.", e: { F: -3, L: -6 }, r: { ekonomi: 1 }, efter: "Gunnar tog bort dem. Han skrev ett tack. Med punkt." } ] },
  skolan: { fran: "Leila, Juridik", amne: "Tolv datorer", text: "Kommunen har skrivit att du är en ängel. Det är fint, men det finns ingen rad för änglar i ramavtalet. Nu vill alla skolor ha samma sak. Hundrafyrtio stycken.", val: [
    { k: "Gör ett riktigt skolavtal", s: "Då gör vi ett avtal för alla. På riktigt, till rimligt pris.", e: { F: 4, E: -6 }, r: { juridik: 1 }, efter: "Leila skrev avtalet samma kväll. Hon har barn i en av skolorna." },
    { k: "Säg att det var ett misstag", s: "Det var ett misstag. Stäng av dem.", e: { F: 1, E: -4 }, r: { juridik: -1 }, efter: "Det kom ett brev från klass fyra b. Det var väldigt artigt." } ] },
  artikeln: { fran: "Fanny, Marknad", amne: "Vi är med i tidningen!!", text: "En hel sida! En anonym röst säger att vi är ”ett luftslott med passerkort”. Så poetiskt! Pernilla går runt och frågar vem som är poetisk. Är det du?", val: [
    { k: "Säg att det inte är du", s: "Inte jag. Jag skriver mest i punktform.", e: { E: -5 }, efter: "Fanny blev lättad. Hon har redan tryckt upp citatet på muggar." },
    { k: "Erkänn för Fanny", s: "Det var jag. Snälla, säg inget.", r: { marknad: 1, pernilla: -1 }, e: { F: -4, E: 4 }, efter: "Fanny lovade att inte säga något. Hon sa det till tre personer." } ] },
  bildfyra: { fran: "Rasmus Hed", amne: "Bild fyra", text: "Det var jag som ringde. Styrelsen kallade det modigt ledarskap. Jag är vd nu. Jag har fortfarande ingen bild fyra. Kan vi ses?", val: [
    { k: "Boka ett riktigt möte", s: "Gärna. Ta inte med några bilder.", e: { F: 3, E: -3, K: 4500 }, efter: "Han köpte trettio licenser på plats. Han frågade inte vad de gör." },
    { k: "Be om en referens i stället", s: "Skriv gärna några rader om hur det kändes.", e: { F: 5 }, r: { marknad: 1 }, efter: "Han skrev fyra sidor. Fanny grät på ett bra sätt." } ] },
});
Object.assign(SIGNATUR, { "Evert": ["Vänliga hälsningar", "Skickat av barnbarnet"], "Rasmus Hed": ["Allt gott", "Verkställande direktör, sedan i tisdags"] });

// =====================================================================
//  KONKURRENTEN – Corporate Relations hör av sig på mejlen. Den som
//  nappar får sparken på en gång. Någon läser alltid det man skickar.
//  `sparken` i ett utfall = scenen som spelas direkt efteråt.
// =====================================================================
const EXTRA_POST = {
  4: [{ id: "konk-1", fran: "Malte Sund", amne: "Kul profil!", text: "Hej! Jag jobbar på Corporate Relations. Vi gör samma sak som ni, fast i ett annat hus. Vi har ett bättre kylskåp. Är du öppen för en förutsättningslös kaffe?", val: [
    { k: "Tacka nej", s: "Tack, men jag började i måndags.", e: { F: 1 }, efter: "Han svarade att det är då det är som lättast att sluta." },
    { k: "Ta en kaffe", s: "Gärna! En kaffe skadar väl inte.", sparken: "sparken-konk", efter: "Mejlet skickades. Någon i korridoren började gå fortare." },
    { k: "Skicka mejlet till Pernilla", s: "Hej Pernilla! Jag fick det här. Jag tänkte att du ville veta.", e: { F: 3, E: -3 }, r: { pernilla: 1 }, f: { konk_visade: 1 }, efter: "Pernilla svarade med ett hjärta. Sedan frågade hon varför de valde just dig." } ] }],
  9: [{ id: "konk-2", fran: "Malte Sund", amne: "Bara en siffra", text: "Hej igen! Du behöver inte byta jobb. Jag är bara nyfiken. Vad skulle det kosta om du gjorde det? Rent teoretiskt. Skriv en siffra, så skriver jag en större.", val: [
    { k: "Skriv en siffra", s: "Rent teoretiskt? Fyrtiofem tusen.", sparken: "sparken-konk", efter: "Han skrev en större. Det hann du nästan läsa." },
    { k: "Svara inte på frågan", s: "Jag trivs bra. Hälsa kylskåpet.", e: { E: 2 }, efter: "Han skickade en bild på det. Det hade is i dörren." } ] }],
  14: [{ id: "konk-3", fran: "Corporate Relations", amne: "Inbjudan: branschfrukost", text: "Välkommen på frukost för framtidens ledare! Inget säljsnack. Ta gärna med visitkort, meritförteckning och uppsägningstid.", val: [
    { k: "Anmäl dig", s: "Låter trevligt! Jag kommer.", sparken: "sparken-konk", efter: "Du fick en bekräftelse. Pernilla stod på kopia. Det gör hon på alla." },
    { k: "Be att få slippa utskicken", s: "Ta bort mig från listan, tack.", e: { F: 1 }, efter: "Du är borttagen från listan. Du står nu på listan över borttagna." },
    { k: "Skicka dit Niklas", s: "Jag kan inte, men min kollega Niklas äter frukost.", r: { bastisen: 1 }, e: { E: 3 }, efter: "Niklas åt för tre. Han förstod aldrig vad det var. De erbjöd honom inget." } ] }],
  19: [{ id: "konk-4", fran: "Malte Sund", amne: "Jag har hört att ni gör om", text: "Omorganisation, va? Vi hade en i våras. Det är jag som är kvar. Jag har en stol till dig. Den är till och med inställd på din längd. Säg bara ja, så ringer jag.", val: [
    { k: "”Ja”", s: "Ja.", sparken: "sparken-konk", efter: "Det var två bokstäver. Det räckte." },
    { k: "”Fråga mig om en vecka”", s: "Fråga mig om en vecka.", e: { E: -3, F: -3 }, f: { konk_vecka: 1 }, efter: "Tommy såg det i loggen. Han skrev inget. Han såg det bara." },
    { k: "”Nej tack”", s: "Nej tack. Jag vill se hur det slutar.", e: { E: 3, F: 1 }, efter: "Han svarade: ”Det gör alla.”" } ] }],
  23: [{ id: "konk-5", fran: "Malte Sund", amne: "Sista chansen", text: "Jag vet att ni har samtal på fredag. Skicka din kundlista, så har du ett kontrakt i kväll. Ingen får veta. Vi har gjort så med flera av dina kollegor. Du är den sista som svarar.", val: [
    { k: "Skicka kundlistan", s: "Här kommer den. Var snabb.", sparken: "sparken-konk", efter: "Listan gick i väg. Hälften av kunderna finns inte. Det märks först nästa kvartal." },
    { k: "Fråga vilka kollegor det är", s: "Vilka kollegor?", e: { E: -4 }, r: { vidar: -1 }, f: { konk_vet: 1 }, efter: "Han nämnde ett namn. Du kommer att titta på Vidar på ett nytt sätt." },
    { k: "Visa mejlet för Birgitta", s: "Birgitta, du bör se det här. Jag har inte svarat.", e: { F: 5, E: -3 }, r: { birgitta: 1 }, efter: "Birgitta läste det två gånger. Hon sa: ”Han jobbade här förut.”" } ] }],
};
Object.assign(SIGNATUR, { "Malte Sund": ["Vi hörs!", "Talent Hunter · Corporate Relations"], "Corporate Relations": ["Hjärtligt välkommen", "Vi bygger relationer. Med era kunder."] });
Object.assign(MANUS, {
  "sparken/k-hej": ["pernilla", "Hej hej! Nej men gud, vi såg ditt mejl! Vilket driv!"],
  "sparken/k-c1": ["chef", "Superstjärna. Du vågar tänka större. Du vågar tänka utanför huset. Det är precis det vi letar efter."],
  "sparken/k-n1": ["bastisen", "Alltså, så modigt. Jag hade aldrig vågat. Jag hade trott att nån läste mejlen."],
  "sparken/k-du-las": ["du", "Läser ni mina mejl?"],
  "sparken/k-p-las": ["pernilla", "Läser och läser! Vi bryr oss. Det står i avtalet, på en sida som vi också bryr oss om."],
  "sparken/k-du-kaffe": ["du", "Det var bara en förutsättningslös fråga."],
  "sparken/k-p-kaffe": ["pernilla", "Åh, det är vi också! Helt förutsättningslösa. Det finns inga förutsättningar kvar."],
  "sparken/k-c2": ["chef", "Vi vill aldrig stå i vägen för någons resa. Så vi har öppnat dörren. Den går utåt."],
  "sparken/k-n2": ["bastisen", "Så vi tänkte att du kan få börja där i dag. Vi har redan sagt att du inte gör det."],
  "sparken/k-p-slut": ["pernilla", "Vi har ringt dem och berättat hur glada vi är! Då tog de tillbaka erbjudandet. De ville ha någon lojal."],
  "sparken/b-konk": ["berattare", "Klockan var inte ens fem. Det var, trots allt, det snabbaste beslut bolaget hade fattat på flera år."],
});
{
  const vem = (k) => ({ om: (S) => S.dag > 15, da: ["sparken/k-n" + k], annars: ["sparken/k-c" + k] });
  SCENER["sparken-konk"] = { fri: true, steg: ["sparken/k-hej", vem(1), { val: [["Läser ni mina mejl?", { sag: ["sparken/k-du-las", "sparken/k-p-las"] }], ["Det var bara en fråga", { sag: ["sparken/k-du-kaffe", "sparken/k-p-kaffe"] }]] }, vem(2), "sparken/k-p-slut", "sparken/b-konk"] };
}
