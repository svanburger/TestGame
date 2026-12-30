// =====================================================================
//  FOLKET – människorna: fika, lektioner, fler uppgifter, föregångarens
//  mapp, jobbannonser, pokergänget, kvällsraderna och rapporterna.
//  I fikat är all text ren replik och läses upp av personen, både `text`
//  och svaret i varje val. Det man bara ser ligger i `gor`. `k` är det
//  spelaren säger och har ingen röst. Siffror skrivs som de uttalas.
// =====================================================================

// ---------- 1. Fika ----------
Object.assign(FIKA, {
  // Snabb, varm, ett halvt andetag före sig själv
  pernilla: { rader: [
    "Ler mot dig genom glasväggen och drar ner persiennen.",
    "Säger ditt namn i varje mening. Det låter som ett protokoll.",
    "Frågar hur du mår och går vidare innan du har svarat.",
    "Stannar kvar en sekund efter ”hur mår du”.",
    "Lägger ner pennan när du pratar.",
  ], samtal: [
    { fran: 1, till: 5, text: "Hej hej hej! Ta en bulle! Vi har infört bullar på onsdagar, efter enkäten. Folk ville ha högre lön.", val: [
      { k: "Tack! Vad god den är.", text: "Visst är den? Åh, vad roligt. Då skriver jag att åtgärden har haft effekt.", e: { F: 1, E: 2 }, r: { pernilla: 1 } },
      { k: "Blev det någon högre lön?", text: "Det blev två sorters bullar! Vi lyssnar verkligen.", e: { F: -1, E: 2 } } ] },
    { fran: 3, till: 10, text: "Vet du, jag älskar det här jobbet. Jag får följa människor hela vägen. Från första dagen till, ja. Hela vägen!", val: [
      { k: "Hur lång brukar vägen vara?", text: "Åh, det är så olika! Din föregångares var drygt två år. Sedan tog den slut. Ganska tvärt, faktiskt.", e: { E: -2 }, r: { pernilla: 1 } },
      { k: "Vad fint sagt.", text: "Tack! Det står på en mugg. Det är jag som har skrivit muggen.", e: { F: 1 } } ] },
    { fran: 6, till: 15, om: (S) => S.rel.pernilla >= 1, text: "Vet du vad jag gjorde innan det här? Jag var badvakt! Då fick man springa när någon höll på att drunkna.", val: [
      { k: "Saknar du det?", text: "Nej då! Jo. Varje dag. Här skickar man en enkät.", gor: "Tittar på sina skor.", e: { E: 4 }, r: { pernilla: 1 } },
      { k: "Då är det ju samma sak här.", text: "Ha ha! Vad rolig du är. Får jag skriva ner det? Jag skriver ner det.", e: { F: -2 } } ] },
    { fran: 11, till: 13, text: "Du, Birgitta vill träffa alla nya. Bara ett samtal! Superinformellt. Förbered gärna något positivt om chefen.", val: [
      { k: "Vad vill hon egentligen veta?", text: "Ja, det undrar jag också! Hon säger nästan ingenting. Och så sitter man där, och har berättat allt.", e: { E: 2 }, r: { pernilla: 1 } },
      { k: "Jag har bara gott att säga.", text: "Underbart! Då skickar jag det till henne i förväg. Så är det gjort!", e: { F: 2 }, r: { chef: 1, birgitta: -1 } } ] },
    { fran: 16, till: 20, text: "Jag går en kurs i svåra samtal! Man övar på varandra. I går fick jag sluta två gånger. Före lunch!", val: [
      { k: "Vilka svåra samtal?", text: "Inga särskilda! Verkligen inga. Kursen är klar på torsdag nästa vecka. Så det passar väldigt bra.", e: { E: -4 }, r: { pernilla: 1 } },
      { k: "Hur kändes det?", text: "Jag blev så fint bemött! Jag tackade mig för den här tiden.", e: { E: 2 } } ] },
    { fran: 22, till: 24, om: (S) => S.rel.pernilla < 2, text: "Nej, nej, nej. Det är ingen lista! Det är en sammanställning av namn.", val: [
      { k: "Står jag med?", text: "Alla står med! Vi har tänkt väldigt inkluderande. Det är bara ordningen som betyder något.", e: { E: -4 } },
      { k: "Hur lång är den?", text: "En sida! I går var den två. Så det går åt rätt håll.", e: { E: -2, F: 1 } },
      { k: "Vem har skrivit den?", text: "Systemet! Vi har bara bestämt vad det skulle komma fram till.", e: { F: -1 }, r: { pernilla: -1 } } ] },
    { fran: 21, till: 24, om: (S) => S.rel.pernilla >= 2, text: "Du. När de intervjuar dig. Säg vad du kan. Säg inte hur du mår. Det ena måste jag skriva upp. Det andra kan jag råka glömma.", val: [
      { k: "Varför säger du det här till mig?", text: "Säger vad? Vi pratar om bullar. Ta en bulle!", gor: "Tar upp pennan igen.", e: { E: 5, F: 1 }, r: { pernilla: 1 } },
      { k: "Jag mår bra.", text: "Det vet jag! Det står redan här.", e: { E: -2 } } ] },
    { fran: 26, till: 30, text: "Jag hade nitton samtal i fredags. Nitton! Det gick jättebra. Alla tackade mig. Varför tackar de?", val: [
      { k: "Du lät så snäll.", text: "Ja. Eller hur? Jag har övat på det.", e: { E: -2 } },
      { k: "Hur mår du?", text: "Jag? Jo, men. Jag mår. Du, skriv bra. Kan du skriva bra?", gor: "Letar efter pennan. Hon håller i den.", e: { E: 3 }, r: { pernilla: 2 } } ] },
  ] },

  // Len, långsam, som om någon filmade
  chef: { rader: [
    "Tittar på klockan när du kommer. Han har ingen klocka.",
    "Presenterar sig för dig. Igen.",
    "Kallar dig superstjärna och letar efter din namnskylt.",
    "Lägger en hand på din axel när någon viktig går förbi.",
    "Frågar vad du tycker. Efter lunch tycker han det också.",
  ], samtal: [
    { fran: 1, till: 5, text: "Superstjärna. Har du sett segelbåten? Tavlan. Den köpte jag åt teamet. Den hänger inne hos mig, så att den inte ska störa.", val: [
      { k: "Seglar du?", text: "Nej. Men jag leder.", e: { F: 1 } },
      { k: "Fin tavla.", text: "Tack. Tack för att du ser den. Din föregångare tittade också mycket på den. Mot slutet.", e: { E: -2 }, r: { chef: 1 } } ] },
    { fran: 4, till: 10, text: "Får jag ge dig ett råd? Säg aldrig nej till ledningen. Säg ja. Och fråga sedan teamet varför det inte gick.", val: [
      { k: "Fungerar det?", text: "Jag har haft sex team. Så, ja.", e: { E: -2 }, r: { chef: 1 } },
      { k: "Och om teamet säger att det inte går?", text: "Då har de inte förstått frågan. Fint att du undrar. Verkligen. Gör det inte för ofta.", e: { F: -1, L: -1 } } ] },
    { fran: 11, till: 13, text: "Jag hör att Birgitta vill prata med dig. Utan mig. Så roligt. Jag har ingenting att dölja. Vad tänker du säga?", val: [
      { k: "Att du är en bra chef.", text: "Vad fint. Det var helt oväntat. Säg det två gånger.", e: { F: 2 }, r: { chef: 1 } },
      { k: "Jag svarar på det hon frågar om.", text: "Naturligtvis. Naturligtvis ska du göra det. Min dörr är alltid öppen.", gor: "Går in till sig och stänger dörren.", e: { F: -2 }, r: { chef: -1 } },
      { k: "Vad vill du att jag ska säga?", text: "Jag vill bara att du är ärlig. Om det som är bra.", e: { F: 1 } } ] },
    { fran: 11, till: 14, text: "På fredag är det månadsmöte. Madeleine brukar fråga någon rakt ut vad vi behöver. Svara kort. Hon tittar inte på bilderna. Hon tittar på oss.", val: [
      { k: "Vad svarade du när du fick frågan?", text: "Mer ansvar. Det var nio år sedan. Hon har inte frågat mig sedan dess. Hon vet ju var hon har mig.", e: { E: 2 }, r: { chef: 1 } },
      { k: "Kan inte du svara åt mig?", text: "Jag svarar gärna. Jag svarar alltid. Sedan brukar hon fråga någon annan samma sak.", e: { F: -1, E: 2 } } ] },
    { fran: 16, till: 20, text: "Har du sett mitt nya rum? Mindre yta. Men mer potential. Skrivaren står också här. Så man träffar mycket folk.", val: [
      { k: "Vad ska du göra nu?", text: "Strategiska projekt. Jag har frågat vilka. De återkommer.", e: { E: -1 }, r: { chef: 1 } },
      { k: "Vilken utsikt.", text: "Det är en vägg. Men den är bärande.", e: { F: 1 } } ] },
    { fran: 18, till: 24, om: (S) => S.rel.chef >= 1 && S.gjort.chefen !== "svek", text: "Du. Jag har fyrahundra visitkort kvar. De är i väldigt fint papper. Vill du ha några?", val: [
      { k: "Gärna.", text: "Stryk bara över namnet. Jag gjorde likadant med den förres.", e: { L: 1 }, r: { chef: 1 } },
      { k: "Behåll dem, du.", text: "Ja. Ja, det vore synd om de kom bort. De räcker i många år.", e: { E: -2 }, r: { chef: 1 } } ] },
    { fran: 21, till: 25, text: "Jag minns mitt första varsel. En fin dag. Vi åt lunch efteråt, ledningen och jag. Någon utbringade en skål. För aktien, tror jag.", val: [
      { k: "Går aktien upp när man varslar?", text: "Samma dag. Varenda gång. Jag har aldrig förstått varför ingen där nere passar på.", e: { E: -3 }, r: { chef: 1 } },
      { k: "Hur många var det?", text: "Fem procent. Eller menar du människor?", e: { E: -4 } } ] },
    { fran: 26, till: 30, om: (S) => S.rel.chef >= 2 || S.gjort.chefen === "hjalpte", text: "Vet du vad? Jag vet vad du heter nu. Jag har skrivit upp det.", val: [
      { k: "Vad heter jag?", text: "Ja, det är den här. Nej. Den är i den andra kavajen. Men det var ett bra namn.", gor: "Letar i alla fickor.", e: { E: 4 }, r: { chef: 1 } },
      { k: "Det tog sin tid.", text: "Ja. Först hade jag för mycket att göra. Sedan hade jag ingenting att göra. Och då kom jag på det.", e: { E: 5 }, r: { chef: 1 } } ] },
  ] },

  // Torr, korta meningar, inga adjektiv
  stjarnan: { rader: [
    "Stänger dokumentet när du går förbi.",
    "Svarar på din fråga med ett radnummer.",
    "Nickar. Det är mer än chefen får.",
    "Skjuter ut den andra stolen med foten.",
    "Visar dig en siffra innan någon annan har sett den.",
  ], samtal: [
    { fran: 1, till: 5, text: "Sätt dig. Du har elva minuter. Jag har räknat ut vad en fika kostar mig.", val: [
      { k: "Vad kostar den?", text: "Trettio licenser om året. Så jag slutade fika. Då höjde de mitt mål med trettio licenser.", e: { E: 2 }, r: { stjarnan: 1 } },
      { k: "Hur blir man bäst?", text: "Man säger att man ska ringa tillbaka. Sedan ringer man tillbaka. Det är nästan ingen konkurrens.", e: { F: 1 }, r: { stjarnan: 1 } } ] },
    { fran: 2, till: 9, text: "Din föregångare var noggrann. Våra siffror går fortfarande genom något som ligger i den där mappen. Har du öppnat den?", val: [
      { k: "Vad är det för något?", text: "Ett makro. De andra säger systemet. Det låter bättre än en fil som ingen vågar röra.", e: { E: 2 }, r: { stjarnan: 1 } },
      { k: "Jag rör inget jag inte förstår.", text: "Nej. Det säger alla. Det är därför det ligger kvar.", e: { E: 2 }, r: { stjarnan: -1 } } ] },
    { fran: 6, till: 12, om: (S) => S.gjort.v1 && S.gjort.v1 !== "noll", text: "Det du sa i fredags. Hur mycket av det finns?", val: [
      { k: "Ingenting.", text: "Bra. Då vet jag var jag har dig. Säg det inte till någon annan. De blir inte lika lättade.", e: { L: -2, E: 5 }, r: { stjarnan: 2 }, f: { litade_sassa: 1 } },
      { k: "Det mesta.", text: "Okej. Jag har skrivit en siffra på den här servetten. Säg till när du vill se den.", gor: "Viker ihop servetten.", e: { L: 2 }, r: { stjarnan: -2 } },
      { k: "Varför frågar du?", text: "För att jag lägger ihop allas. Någon måste veta vad det blir.", e: { E: -1 } } ] },
    { fran: 6, till: 12, om: (S) => S.gjort.v1 === "noll", text: "Du sa noll. På ett fredagsmöte. Den enda som har gjort det förut var din föregångare.", val: [
      { k: "Hur gick det då?", text: "Du sitter i stolen.", e: { E: -3 }, r: { stjarnan: 1 } },
      { k: "Det var ju noll.", text: "Ja. Det var skönt att höra någon räkna.", e: { E: 4 }, r: { stjarnan: 1 }, f: { litade_sassa: 1 } } ] },
    { fran: 11, till: 18, text: "Du pratar med dem som svarar. Prata med den som betalar. Det är sällan en chef. Det är någon på ekonomi, som ingen säljare har hälsat på.", val: [
      { k: "Hur hittar jag den personen?", text: "Fråga vem som ringer när fakturan är fel. Den personen bestämmer mer än vd:n.", e: { F: 1 }, r: { stjarnan: 1 } },
      { k: "Jag går hellre direkt på vd:n.", text: "Det gör alla. Vd:n skickar det till någon på ekonomi. Som då vet att du inte hälsade.", e: { E: 2 } } ] },
    { fran: 14, till: 20, om: (S) => S.rel.stjarnan >= 2, text: "Jag var chef en gång. I fyra dagar. Sedan undrade min största kund vem som skulle ta över dem. Det var ingen. Så då fick jag gå tillbaka.", val: [
      { k: "Vad gjorde du?", text: "Sålde för två miljoner den veckan. Jag var ganska arg.", e: { E: 3 }, r: { stjarnan: 1 } },
      { k: "Vad borde du ha gjort?", text: "Lärt upp någon. Kan man något som ingen annan kan får man vara kvar. Precis där man är.", e: { F: 1 }, r: { stjarnan: 1 } } ] },
    { fran: 21, till: 24, om: (S) => S.rel.stjarnan >= 1, text: "De frågar inte vad du har sålt. De frågar vilka de klarar sig utan. Ha en sak som bara du kan. En räcker.", val: [
      { k: "Vad är din sak?", text: "Tallmo. Kvarnby. Lundåsen. De har mitt privata nummer. Det hade de inte före i måndags.", e: { E: 2 }, r: { stjarnan: 1 } },
      { k: "Och om jag inte har någon?", text: "Då har du några kvällar på dig. Mappen ligger kvar där den låg.", e: { E: -2, F: 1 } } ] },
    { fran: 26, till: 30, om: (S) => S.gjort.litade_sassa || S.rel.stjarnan >= 3, text: "I går satt jag i bilen på parkeringen. En timme. Sedan gick jag in igen. Jag hade lovat att ringa tillbaka till en kund.", val: [
      { k: "Åk hem. Jag ringer kunden.", text: "Det är ingen annan som ringer mina kunder. Hon heter Ingrid. Prata inte för fort.", gor: "Ger dig sin telefon.", e: { E: -5, F: 3 }, r: { stjarnan: 2 } },
      { k: "Vad sa kunden?", text: "Att det inte var bråttom.", e: { E: 2 }, r: { stjarnan: 1 } } ] },
  ] },

  // Tänker högt, "alltså", "du", kommer fram lite bredvid
  bastisen: { rader: [
    "Vinkar glatt. Bara en av er vet att ni är osams.",
    "Frågar om du har bokat tid för att fika.",
    "Håller upp dörren åt dig. Det är en skjutdörr.",
    "Har sparat en bulle åt dig i skrivbordslådan. Sedan i måndags.",
    "Säger att du har rätt innan du har sagt något.",
  ], samtal: [
    { fran: 1, till: 8, text: "Alltså, jag förlorar alltid mot chefen i padel. Med flit. Det är svårare än man tror. För han är inte så bra.", val: [
      { k: "Vet han om det?", text: "Nej, nej. Fast i går undrade han varför jag bad nätet om ursäkt.", e: { E: 4 }, r: { bastisen: 1 } },
      { k: "Varför vinner du inte?", text: "Jag vann en gång. I mars. I april fick jag ta över alla kunder som hade klagat.", e: { E: 2 }, r: { bastisen: 1 } } ] },
    { fran: 3, till: 10, text: "Du, jag läste att man ska omge sig med smarta människor. Så då satte jag mig här.", val: [
      { k: "Tack, Niklas.", text: "Ingen orsak. Det är närmast kaffet också.", e: { E: 4 }, r: { bastisen: 1 } },
      { k: "Vem är smartast här?", text: "Dima. Lätt. Men säg det inte till någon. För då måste Dima göra något.", e: { E: 2 }, r: { dimman: 1 } } ] },
    { fran: 8, till: 14, om: (S) => S.rel.bastisen >= 0, text: "Du. Får jag fråga en sak, utan att du skrattar? Vad är det vi säljer?", val: [
      { k: "Licenser.", text: "Ja. Ja, precis. Till vad?", gor: "Ni sitter tysta en stund.", e: { E: 5 }, r: { bastisen: 1 } },
      { k: "Det har jag också undrat.", text: "Åh, vad skönt. Jag trodde att det bara var jag. Jag har undrat i fyra år.", e: { E: 5, F: -1 }, r: { bastisen: 2 } },
      { k: "Du skojar.", text: "Ja. Ha ha. Ja, det är klart att jag skojar.", gor: "Skrattar lite efter dig.", r: { bastisen: -2 } } ] },
    { fran: 11, till: 15, text: "Chefen frågade om jag kan tänka mig mer ansvar. Då sa jag ja. Och sedan frågade jag för vad. Och då sa han att det kommer ett papper.", val: [
      { k: "Grattis!", text: "Tack! Till vad, tror du?", e: { E: 2 }, r: { bastisen: 1 } },
      { k: "Har du sett papperet?", text: "Ja, det var massa rutor med namn i. Jag hittade inte ditt. Men jag höll det nog upp och ner.", e: { E: -4 }, r: { bastisen: 1 } } ] },
    { fran: 16, till: 20, om: (S) => S.gjort.niklas !== "undergravde" && S.rel.bastisen >= 0, text: "Så. Nu är jag chef, så nu ska vi ha ett samtal. Jag har fått en mall. Punkt ett. Skapa trygghet. Det får ta två minuter.", val: [
      { k: "Jag känner mig trygg, Niklas.", text: "Toppen! Då är vi före i schemat.", e: { F: 2 } },
      { k: "Känner du dig trygg själv?", text: "Jag? Vänta. Nej, det står inget om det här. Nej. Nej, det gör jag inte.", gor: "Vänder på mallen för att se baksidan.", e: { E: 2 }, r: { bastisen: 2 } } ] },
    { fran: 16, till: 20, om: (S) => S.gjort.niklas === "undergravde" || S.rel.bastisen < 0, text: "Du, jag såg att du himlade med ögonen på mötet. Det är ingen fara. Jag har skrivit upp det. Jag vet bara inte under vilken rubrik.", val: [
      { k: "Förlåt. Det var onödigt.", text: "Nej, men det är lugnt. Då lägger jag det under Utveckling.", e: { F: 1 }, r: { bastisen: 1 } },
      { k: "Jag hade fått något i ögat.", text: "Oj. I båda? Då måste jag anmäla det. Hur stavar man till arbetsskada?", e: { F: -2 }, r: { bastisen: -1 } } ] },
    { fran: 21, till: 24, text: "Alltså, jag ska skriva tre namn. Och då tog jag mitt eget först. För att det skulle bli rättvist. Men Adrian säger att den rutan är låst.", val: [
      { k: "Skriv vad alla kan i stället.", text: "Kan man göra så? Ja, men baksidan är ju tom. Hur mycket kan du? Vi tar det i bokstavsordning.", e: { F: 2, E: 2 }, r: { bastisen: 1 } },
      { k: "Vilka andra har du skrivit?", text: "Det får jag inte säga. Men tack för att du frågade. Nu har jag fått öva.", e: { E: -4, F: -1 } } ] },
    { fran: 26, till: 30, text: "Jag slog honom i går. Förra chefen. Sex noll. Han sa att jag hade blivit hård. Men jag slog bara inte i nätet.", val: [
      { k: "Hur kändes det?", text: "Du, han bar sin egen väska till bilen. Det såg så ovant ut. Så jag tog den.", e: { E: 4 }, r: { bastisen: 1, chef: 1 } },
      { k: "Äntligen!", text: "Ja! Vi spelar igen på tisdag. Då tänkte jag förlora lite.", e: { E: 3 }, r: { bastisen: 1 } } ] },
  ] },

  // Låg röst, börjar med att inte säga något
  vidar: { rader: [
    "Slutar prata när du kommer. Fortsätter när du har gått.",
    "Säger att han är orolig för dig. Till alla utom dig.",
    "Flyttar på sig så att du får plats. Närmare.",
    "Häller upp kaffe åt dig och sänker rösten.",
    "Har en hemlighet med sig. Den är inte din.",
  ], samtal: [
    { fran: 1, till: 6, text: "Hej, du. Jag säger det bara för att jag bryr mig. Du ser trött ut. Är det något som tynger dig? Det stannar här.", val: [
      { k: "Jag vet inte vad jag håller på med.", text: "Åh. Tack för att du berättar det för mig. Vad modigt. Du, jag måste springa.", gor: "Har plötsligt bråttom.", e: { E: 8 }, r: { vidar: 1 }, f: { litade_vidar: 1 }, sen: [3, "f-vidar-oro"] },
      { k: "Jag sov lite dåligt, bara.", text: "Så klart. Så klart det är sömnen. Jag säger det till dem.", e: { E: 1 } },
      { k: "Hur har du det själv?", text: "Jag? Jaha. Det vet jag inte. Det brukar jag få höra av andra.", e: { E: 3 }, r: { vidar: 1 } } ] },
    { fran: 3, till: 10, text: "Jag säger inget. Men du vet vem som bestämmer här? Inte chefen. Han har aldrig beslutat något innan Birgitta har harklat sig.", val: [
      { k: "Hur är hon?", text: "Underbar. Hon tål bara inte fina ord. Någon sa synergier till henne en gång. Det var en väldigt fin avskedslunch.", e: { E: 2 }, r: { vidar: 1 } },
      { k: "Har hon sagt något om mig?", text: "Inte ett ord. Det är det som är så oroande.", e: { E: -3 } } ] },
    { fran: 7, till: 14, om: (S) => !S.gjort.litade_vidar, text: "Det där med Nordvik. Jag tror på dig. Det gör jag. Men de andra undrar, så jag behöver något att säga. Hur ligger det till, egentligen?", val: [
      { k: "Det finns ingen affär.", text: "Oj. Tack. Då vet jag. Nu kan jag försvara dig ordentligt.", e: { E: 7 }, r: { vidar: 2 }, f: { litade_vidar: 1 }, sen: [2, "f-vidar-sassa"] },
      { k: "Säg att det ser bra ut.", text: "Det har jag redan sagt. Det var då de började undra.", e: { L: 2 } },
      { k: "Vilka andra?", text: "Ingen särskild. Det är bara Sassa. Och Niklas. Och Fanny. Och han som fyller på automaten.", e: { E: -2 } } ] },
    { fran: 12, till: 17, text: "Elsa är väldigt duktig. Väldigt. Jag är bara lite orolig för hur fort hon lär sig.", val: [
      { k: "Vad har hon gjort?", text: "Hon frågade vad jag säljer. Det har ingen frågat på sju år. Jag fick gå ut en stund.", e: { E: 3 }, r: { vidar: 1 } },
      { k: "Hon är väl bra?", text: "Det var ju det jag sa. Fast nu var det du som sa det. Bra att veta.", e: { E: -1 }, r: { elsa: 1, vidar: -1 } } ] },
    { fran: 16, till: 21, om: (S) => S.gjort.litade_vidar, text: "Du. Niklas frågade om dig. Så jag berättade det du har berättat. Jag tänkte, bättre att han får höra det av någon som tycker om dig.", val: [
      { k: "Vad sa du?", text: "Bara dina egna ord. Jag tog bort det värsta. Fast då ville han förstås veta vad det värsta var.", e: { F: -4, E: -3 }, r: { vidar: -1 } },
      { k: "Tack för omtanken.", text: "Åh. Det är för sådant här jag orkar.", e: { F: -3 }, r: { vidar: 1 } } ] },
    { fran: 16, till: 22, om: (S) => !S.gjort.litade_vidar && S.rel.vidar >= 1, text: "Du berättar aldrig något om dig själv. Det är inget fel i det. Jag har bara tänkt på det. Ganska mycket.", val: [
      { k: "Hade jag kunnat lita på dig?", text: "Får jag tänka? Nej. Nej, det hade du inte. Men det var snällt att du undrade.", e: { E: 4 }, r: { vidar: 2 } },
      { k: "Det finns inget att berätta.", text: "Det är det jag säger till dem. De blir helt tokiga.", e: { L: 1, F: 1 } } ] },
    { fran: 21, till: 25, text: "I sju år har jag vetat allt före alla andra. I morse stod det en flyttkartong vid mitt skrivbord. Och ingen hade sagt något.", val: [
      { k: "Vad ligger det i den?", text: "Ingenting. Den är till mina saker.", e: { E: -3 }, r: { vidar: 1 } },
      { k: "Vad kan du som ingen annan kan?", text: "Jag vet när alla fyller år. Och vem som inte vill att man säger något. De frågade vilket system det låg i.", e: { E: -2 }, r: { vidar: 1 } } ] },
    { fran: 26, till: 30, om: (S) => S.rel.vidar >= 0, text: "Nu ska jag säga något som jag inte har sagt till någon. Jag hittar på ungefär hälften. Folk blir så glada när man vet något.", val: [
      { k: "Vilken hälft?", text: "Den snälla.", e: { E: 4 }, r: { vidar: 1 } },
      { k: "Det stannar mellan oss.", text: "Ja, det brukar jag också säga. Vänta. Menar du det? Jaha. Så det är så det känns.", gor: "Glömmer att sänka rösten.", e: { E: 5 }, r: { vidar: 2 } } ] },
  ] },

  // Så få ord som möjligt. Punkterna är pauser.
  dimman: { rader: [
    "Är inte här. Koppen är varm.",
    "Tittar på dig som man tittar på en skrivare.",
    "Nickar. Eller rättar till kragen.",
    "Flyttar sin kopp en decimeter, så att din får plats.",
    "Säger en hel mening.",
  ], samtal: [
    { fran: 1, till: 7, text: "Kaffet är sämst klockan tio.", val: [
      { k: "När är det bäst?", text: "När ingen frågar.", e: { E: 2 } },
      { k: "(Säg ingenting)", text: "Mm.", gor: "Fyra minuter går. De är ganska sköna.", e: { E: 5 }, r: { dimman: 1 } } ] },
    { fran: 6, till: 12, text: "Du sa en siffra i fredags. Den är din nu.", val: [
      { k: "Vad skulle du ha sagt?", text: "Samma som förra året.", e: { E: 2 }, r: { dimman: 1 } },
      { k: "Hur blir man av med den?", text: "Man byter jobb. Eller chef. Det senare sköter sig själv.", e: { E: 3 }, r: { dimman: 1 } } ] },
    { fran: 8, till: 15, text: "Ledningen får sin rapport tjugo i tolv. Varje natt. Ingen har undrat vem som skickar den.", val: [
      { k: "Vem skickar den?", text: "Ingen. Den går av sig själv. Den skrevs på din stol.", e: { E: 2 }, r: { dimman: 1 } },
      { k: "Är det du?", text: "Nej. Jag startar om den. När den stannar. Säg inte det.", e: { E: 2 }, r: { dimman: 1 } } ] },
    { fran: 11, till: 18, text: "Du trycker på Spara. Det gör ingenting. Vill du se vad som gör något?", val: [
      { k: "Ja, visa mig.", text: "Där. Vänta. Nu. Tryck inte. Nu kan du det.", gor: "Det tar nitton minuter.", e: { E: -7 }, r: { dimman: 1 }, kan: { system: 1 } },
      { k: "Jag hinner inte.", text: "Nej. Det brukar vara så.", r: { dimman: -1 } } ] },
    { fran: 15, till: 20, text: "Sju omorganisationer. Samma stol. Det är stolen som har bytt avdelning.", val: [
      { k: "Hur gör man?", text: "Vet var säkringsskåpet sitter. Säg det inte. Vänta tills det blir mörkt.", e: { F: 1 }, r: { dimman: 1 } },
      { k: "Blir du aldrig orolig?", text: "Jo. En torsdag. Det gick över.", e: { E: 5 } } ] },
    { fran: 21, till: 24, text: "Adrian undrade vad jag gör. Jag sa att vi kunde stänga av det en timme. Och se.", val: [
      { k: "Vad hände?", text: "Madeleine ringde. Själv.", e: { E: 4 }, r: { dimman: 1 } },
      { k: "Kan du lära mig?", text: "Klockan elva i kväll. Ta med kaffe. Ta inte med Adrian.", e: { E: -6, F: 2 }, r: { dimman: 1 } } ] },
    { fran: 22, till: 30, om: (S) => S.rel.dimman >= 3, text: "Din föregångare åt lunch med mig. Varje dag. I två år. Vi sa inte så mycket. Jag kunde ha sagt mer.", val: [
      { k: "Vad skulle du ha sagt?", text: "Att det var rätt räknat.", e: { E: 4 }, r: { dimman: 1 } },
      { k: "(Säg ingenting)", text: "Här. Ta halva.", gor: "Smörgåsen var redan delad när du kom.", e: { E: 9 }, r: { dimman: 1 } } ] },
    { fran: 26, till: 30, text: "Fjorton år. Nu vet de vad jag heter. Det var bättre förut.", val: [
      { k: "Vad står N för?", text: "Nej.", e: { E: 4 } },
      { k: "Vad vill de?", text: "Att jag håller ett föredrag. Om hur man syns. Jag har sagt att jag avvaktar.", e: { E: 3 }, r: { dimman: 1 } } ] },
  ] },

  // Glad, fullständig, tar varje fråga på allvar
  jonas: { rader: [
    "Hälsar lika glatt som vanligt. Det är nästan värre.",
    "Frågar om du är arg på honom. Han frågar högt.",
    "Berättar vad han ska göra i dag, punkt för punkt.",
    "Har läst på om något du nämnde i förra veckan.",
    "Säger till alla att du är hans förebild. Några antecknar.",
  ], samtal: [
    { fran: 1, till: 6, text: "Hej! Visste du att man har rätt till tre bullar per kvartal? Det står i personalhandboken! Jag har skrivit till alla som har tagit fler.", val: [
      { k: "Hur tog de det?", text: "Bra, tror jag! Chefen har inte svarat. Han låg på elva.", e: { E: 4 }, r: { jonas: 1 } },
      { k: "Har jag tagit för många?", text: "Nej då! Du har två kvar. Jag säger till när det är en.", e: { E: 2 }, r: { jonas: 1 } } ] },
    { fran: 3, till: 10, text: "Jag sätter in allt du ber mig om i en pärm! Så att det syns vad du har bidragit med.", val: [
      { k: "Vem får läsa den?", text: "Alla som frågar! Hittills har ingen frågat.", e: { E: -3 }, r: { jonas: 1 } },
      { k: "Du kan slänga den, Jonas.", text: "Absolut! Jag skriver bara in att du bad om det.", e: { L: 3 }, r: { jonas: -1 } },
      { k: "Får jag se?", text: "Gärna! Den har flikar. Du har en egen färg. Den är röd, men det betyder inget.", e: { E: -2 }, r: { jonas: 1 } } ] },
    { fran: 8, till: 14, om: (S) => S.gjort.skyllde, text: "Jag har tänkt på det du sa om mig på mötet. Du måste ha haft det väldigt jobbigt. Som behövde säga så.", val: [
      { k: "Förlåt, Jonas.", text: "Det är lugnt! Då skriver jag in det också. Under Förlåt. Det är en ny flik.", e: { E: 4, L: -1 }, r: { jonas: 2 } },
      { k: "Det var inget personligt.", text: "Nej, precis, det förstod jag. Det var bara mitt namn.", e: { E: -4 }, r: { jonas: -1 } } ] },
    { fran: 10, till: 15, text: "Får jag vara ärlig? Jag tror att jag är dålig på det här jobbet. Jag har sålt en licens. Den var till min pappa. Han har ingen dator.", val: [
      { k: "Du är bra på att hitta fel.", text: "Finns det ett jobb där man gör det? På riktigt? Vänta. Jag går och kollar.", gor: "Går och kollar.", e: { E: 4 }, r: { jonas: 2 } },
      { k: "Prova att säga lite mindre till kunderna.", text: "Vad bra! Hur mycket mindre? I procent, ungefär?", e: { E: 1 } } ] },
    { fran: 18, till: 21, text: "Adrian bad mig välja ruta. Jag sa att jag inte passade i någon. Då ritade han en femte! Bara åt mig!", val: [
      { k: "Vad stod det i den?", text: "Ett frågetecken. Jag tyckte att det var fint av honom.", e: { E: -1 }, r: { jonas: 1 } },
      { k: "Sådant ska man inte säga till Adrian.", text: "Oj. Jag sa det om dig också. Du ligger bredvid mig!", e: { E: -3, F: -1 } } ] },
    { fran: 21, till: 24, text: "Jag ville bara säga en sak. Om de frågar mig om dig, så kommer jag att säga som det är. Det är mest bra saker!", val: [
      { k: "Vad är det andra?", text: "Sidan nio till fjorton.", e: { E: -4 } },
      { k: "Gör det, Jonas.", text: "Vad skönt! Tänk om du hade bett mig låta bli. Då hade jag behövt en sida till.", e: { E: 3, F: 1 }, r: { jonas: 1 } } ] },
    { fran: 26, till: 30, text: "Jag är ansvarig för regelefterlevnad nu! Pernilla sa att ingen annan hade läst reglerna. Jag tänkte börja med dem jag känner.", val: [
      { k: "Vad behöver du från mig?", text: "Bara hur det var! Det går fortast så. Folk tar alltid omvägen.", e: { L: -3, E: 2 }, r: { jonas: 1 } },
      { k: "Vi är väl vänner?", text: "Ja! Det står överst. Under rubriken Jäv.", e: { E: -4 }, r: { jonas: 1 } } ] },
    { fran: 26, till: 30, om: (S) => S.rel.jonas >= 2 && (S.gjort.delegerat || S.gjort.rapport === "jonas"), text: "Vet du, du var den första som gav mig en riktig uppgift här. Den var hemsk. Men ingen annan hade gett mig någon.", val: [
      { k: "Jag borde ha gjort den själv.", text: "Ja. Det står på sidan två. Men tack. Tack för att du säger det.", e: { E: 5 }, r: { jonas: 1 } },
      { k: "Du gjorde den bättre än jag hade gjort.", text: "Gjorde jag? Får jag citera det? Nej, vet du. Det här skriver jag inte upp.", e: { E: 4 }, r: { jonas: 2 } } ] },
  ] },

  // Snabb, frågar vidare, låter aldrig en sak bero
  elsa: { rader: [
    "Frågar någon annan, trots att du sitter närmast.",
    "Säger ”det löser sig” när du erbjuder hjälp.",
    "Har med sig ett anteckningsblock. Det är snart fullt.",
    "Frågar dig först, även om sådant du inte borde veta.",
    "Säger ”vi” och menar er två.",
  ], samtal: [
    { fran: 11, till: 15, text: "Får jag fråga något dumt? Baseline. Peers. Offline. Vad betyder det? Jag nickade i en timme.", val: [
      { k: "Ingenting. Alla nickar.", text: "Alla? Hela tiden? Okej. Oj. Vad tyst det blev i huvudet.", gor: "Ser sig om på ett nytt sätt.", e: { E: 4 }, r: { elsa: 1 } },
      { k: "Det lär du dig med tiden.", text: "Okej! Hur lång tid tog det för dig?", e: { E: -2 } } ] },
    { fran: 12, till: 17, text: "Jag la ihop allas siffror i går. Bara som övning. Ledningens rapport har fyra miljoner mer än vi har. Räknade jag fel?", val: [
      { k: "Visa mig hur du gjorde.", text: "Så här. Två gånger. Det blir samma. Vart går man med sådant här? Finns det en låda?", e: { E: -3, F: 1 }, r: { elsa: 1 } },
      { k: "Säg inget om det än.", text: "Okej. Absolut. Hur länge är än?", e: { L: 2 }, r: { elsa: -1 }, sen: [3, "f-elsa-an"] },
      { k: "Säkert ett avrundningsfel.", text: "Åt samma håll på alla? Okej. Jag skriver upp att du sa det.", e: { L: 3 }, r: { elsa: -1 } } ] },
    { fran: 15, till: 20, om: (S) => S.gjort.elsa === "larde", text: "Min mamma undrade vad jag gör på jobbet. Och jag kunde faktiskt förklara det! Det var tack vare dig.", val: [
      { k: "Vad sa du?", text: "Att jag hjälper någon som hjälper alla andra. Hon trodde att du var läkare.", e: { E: 6 }, r: { elsa: 1 } },
      { k: "Kan du förklara det för min också?", text: "Ha! Gärna. Förlåt, det blev lite högt. Varför tittar alla?", e: { E: 7 }, r: { elsa: 1 } } ] },
    { fran: 15, till: 20, om: (S) => S.gjort.elsa === "utnyttjade", text: "Niklas gillade presentationen. Den jag gjorde i går kväll. Han sa att du är duktig.", val: [
      { k: "Jag säger till honom att den är din.", text: "Okej. Jag väntar här. Han står där borta.", gor: "Väntar tills du har gjort det.", e: { F: -2, E: 3 }, r: { elsa: 2 } },
      { k: "Så är det i början.", text: "Okej. När slutar början?", e: { E: -3 }, r: { elsa: -1 } } ] },
    { fran: 18, till: 22, text: "Vet du att Adrian gick på samma skola som jag? Två år före. Det var jag som rättade hans uppsats.", val: [
      { k: "Vad handlade den om?", text: "Fyra rutor.", e: { E: 5 }, r: { elsa: 1 } },
      { k: "Säg inte det till ledningen.", text: "Nej. Varför inte? Alltså, jag undrar på riktigt.", e: { E: 1 } } ] },
    { fran: 21, till: 24, text: "Praktikanter är inte med på listan. Jag frågade. Vi ligger under Inventarier.", val: [
      { k: "Då är du trygg.", text: "Ja. Mellan två höj- och sänkbara bord.", e: { E: 3 } },
      { k: "Det är ju inte klokt.", text: "Nej. Men det är första gången jag är glad att vara en möbel.", e: { E: 3 }, r: { elsa: 1 } } ] },
    { fran: 26, till: 30, om: (S) => S.rel.elsa >= 1, text: "De har frågat om jag vill ha ditt jobb. Inte nu. Eller, de sa inte när. Jag sa att jag ville prata med dig först.", val: [
      { k: "Vad vill du själv?", text: "Jag ville bli som du. Jättegärna. Men nu har jag sett när du går hem.", e: { E: -2 }, r: { elsa: 1 } },
      { k: "Ta det, om du vill ha det.", text: "Menar du det? Tack. Du. Går stolen att sänka?", gor: "Tittar på din stol.", e: { E: 5 }, r: { elsa: 2 } } ] },
    { fran: 26, till: 30, om: (S) => S.rel.elsa < 1, text: "Birgitta undrade vem som har gjort vad de senaste veckorna. Det var ingen fara. Jag hade sparat alla utkast.", val: [
      { k: "Vad svarade du?", text: "Som det var. Jag har ju sett hur mycket jobb det blir annars.", e: { F: -3 } },
      { k: "Det borde jag ha sagt själv.", text: "Ja. Fast det hinner du ju. Hon sitter kvar till sex. Vill du att jag följer med upp?", e: { L: -3, F: -1 }, r: { elsa: 2, birgitta: 1 } } ] },
  ] },

  // Korta frågor. Tystnad. Ett ord i taget om det behövs.
  birgitta: { rader: [
    "Fortsätter läsa när du hälsar. Vänder blad.",
    "Säger ”jaså” och väntar på resten.",
    "Nickar en gång. Folk runt omkring lägger märke till det.",
    "Går lite långsammare, så att du hinner ikapp.",
    "Frågar dig vad de andra inte vågar säga till henne.",
  ], samtal: [
    { fran: 14, till: 19, text: "När jag kommer hit ner slutar alla prata. Säg något.", val: [
      { k: "Kaffet är dåligt.", text: "Ja. Det har det varit i nio år. Du är den andra som säger det.", e: { F: 2 }, r: { birgitta: 1 } },
      { k: "Vi är mitt i en spännande resa!", text: "Jaså. Vart?", gor: "Väntar. Hon har gott om tid.", e: { F: -3, E: -3 }, r: { birgitta: -1 } },
      { k: "Vad vill du höra?", text: "Inte det.", e: { F: -1 } } ] },
    { fran: 14, till: 20, om: (S) => S.gjort.skip === "sann", text: "Det du sa till mig om din chef. Har du sagt det till honom?", val: [
      { k: "Nej.", text: "Nej. Det har ingen annan heller. Han tror att han är omtyckt. Det är delvis ert fel.", e: { E: -2 }, r: { birgitta: 1 } },
      { k: "Ja.", text: "Jaså. Då minns han det annorlunda.", e: { F: -3, L: 2 }, r: { birgitta: -1 } } ] },
    { fran: 14, till: 20, om: (S) => S.gjort.skip === "lojal" || S.gjort.skip === "slug", text: "Du sa till mig att allt fungerar bra. Jag skrev upp det. Jag brukar gå tillbaka och läsa.", val: [
      { k: "Det gör det inte.", text: "Nej. Tack. Det hade gått fortare förra gången.", gor: "Stryker en rad.", e: { F: 1, L: -3 }, r: { birgitta: 2, chef: -1 } },
      { k: "Det står jag för.", text: "Bra. Då vet jag var du står.", e: { F: 1, L: 2 }, r: { birgitta: -1 } } ] },
    { fran: 16, till: 20, text: "Jag flyttade på din förra chef. Han tackade mig. Han trodde att han hade blivit befordrad.", val: [
      { k: "Du borde ha sagt som det var.", text: "Det gjorde jag. Han hörde något annat. Det är så han har hållit sig kvar.", e: { E: 1 }, r: { birgitta: 1 } },
      { k: "Han är nog gladare så.", text: "Ja. Och jag slapp se hans min. Det är jag inte stolt över.", e: { E: 2 }, r: { birgitta: 1 } } ] },
    { fran: 16, till: 22, text: "Jag vill ha en sida av dig. Vad ni har sålt. Inte vad ni har rapporterat.", val: [
      { k: "Den blir kort.", text: "Då läser jag den.", e: { F: 2, L: -2 }, r: { birgitta: 1 }, sen: [2, "f-birgitta-sida"] },
      { k: "Jag stämmer av med Niklas först.", text: "Gör det. Då vet jag vem jag ska fråga nästa gång.", e: { F: -1 }, r: { birgitta: -1, bastisen: 1 } } ] },
    { fran: 22, till: 24, text: "Alla säger att de kan allt. Vad händer om du är borta en vecka?", val: [
      { k: "Då rättar ingen siffrorna.", text: "Vilka siffror? Nej. Vänta. Jag sätter mig.", gor: "Sätter sig.", e: { F: 2, L: -3 }, r: { birgitta: 2 } },
      { k: "Inget, om jag har skött mitt jobb.", text: "Det är rätt svar. Säg det inte till någon annan den här veckan.", e: { F: -1, E: 2 }, r: { birgitta: 1 } },
      { k: "Då stannar allt.", text: "Du var hos tandläkaren i förra veckan. Det var en ganska bra dag.", e: { F: -3 }, r: { birgitta: -1 } } ] },
    { fran: 23, till: 28, om: (S) => S.rel.birgitta >= 2, text: "Efter mitt första varsel åkte jag hem och lagade middag för tolv. Vi var två hemma.", val: [
      { k: "Varför tolv?", text: "Det var så många det hade gällt.", e: { E: 2 }, r: { birgitta: 1 } },
      { k: "Blir det lättare?", text: "Ja. Det är därför jag ska sluta snart.", e: { E: 3 }, r: { birgitta: 1 } } ] },
    { fran: 26, till: 30, text: "Någon ska ha min stol efter mig. Vem? Du får inte säga dig själv.", val: [
      { k: "Sassa.", text: "Hon är för viktig där hon är. Hm. Det där har jag sagt i elva år.", e: { F: 1 }, r: { birgitta: 1, stjarnan: 1 } },
      { k: "Elsa.", text: "Om tio år. Har du sagt det till henne? Nej. Gör det.", e: { E: 3 }, r: { birgitta: 1, elsa: 1 } },
      { k: "Varför inte jag?", text: "För att du frågade varför. Men jag skriver upp det.", gor: "Ler nästan.", e: { F: 2, E: -2 } } ] },
  ] },

  // Långsam, artig, noga med ordningen
  ekonomi: { rader: [
    "Skriver upp klockslaget när du kommer.",
    "Tar en halv bulle och antecknar den andra halvan.",
    "Nickar och frågar om du har något kvitto på dig.",
    "Rättar din tidrapport åt dig och säger inget om det.",
    "Bjuder på kaffe. Han behåller kvittot.",
  ], samtal: [
    { fran: 1, till: 8, text: "God dag. Tolv kronor. Det låter lite, det håller jag med om. Men tänk om alla här tappade bort tolv kronor. Varje arbetsdag.", val: [
      { k: "Vad blir det?", text: "Två och en halv miljon om året. Ungefär. Jag räknade på det i lördags. Min fru var bortrest.", e: { E: 2 }, r: { ekonomi: 1 } },
      { k: "Kan du inte bara stryka det?", text: "Jo. Det kan jag. Men under vilken rubrik? Det är där vi har fastnat.", e: { E: 1 } } ] },
    { fran: 6, till: 15, om: (S) => S.gjort.kvitto === "bluff", text: "Ditt kvitto var väldigt fint. Tack för det. Kiosken la ner för sju år sedan. Men papperet var alldeles vitt.", val: [
      { k: "Då tog jag nog fel kvitto.", text: "Det händer. Det händer. Jag behåller det så länge.", e: { L: 2 }, r: { ekonomi: -1 } },
      { k: "Jag hittade på det.", text: "Ja. Det vet jag. Jag ville höra hur det lät när du sa det. Det lät bra.", e: { F: -2, L: -4 }, r: { ekonomi: 2 }, f: { v2_kvitto_erkant: 1 } } ] },
    { fran: 6, till: 15, om: (S) => S.gjort.kvitto === "arligt", text: "Du sa att kvittot saknades. Rakt av. De flesta hittar på något.", val: [
      { k: "Vad brukar de hitta på?", text: "En hade ritat det. För hand. Med streckkod. Det hänger hemma i hallen.", e: { E: 3 }, r: { ekonomi: 1 } },
      { k: "Är det utrett nu?", text: "Nej, nej. Men nu är det ett ärligt problem. De är trevligare att gå till på morgonen.", e: { E: 1 }, r: { ekonomi: 1 } } ] },
    { fran: 11, till: 18, text: "Jag har en kolumn som heter Sedan. Där skriver jag vad folk har sagt att de ska göra. Sedan.", val: [
      { k: "Vad står det om mig?", text: "Nu ska vi se. Fyra rader. Det är inte mycket. Chefen har en egen flik.", e: { E: -2 } },
      { k: "Hur slipper man hamna där?", text: "Man säger nej. Det finns ingen kolumn för det. Jag har aldrig behövt någon.", e: { F: 1 }, r: { ekonomi: 1 } } ] },
    { fran: 14, till: 21, om: (S) => S.rel.ekonomi >= 0, text: "Ledningens rapport är högre än min. Åtta kvartal i rad. Och skillnaden växer lika mycket varje gång. Så gör inte fel. Fel hoppar.", val: [
      { k: "Vad är det då?", text: "Något som räknar. Jag har påpekat det uppåt. De tackade för min noggrannhet.", e: { E: 1 }, r: { ekonomi: 1 } },
      { k: "Vem har du berättat det för?", text: "Din föregångare. Det var en torsdag. På fredagen var det tårta.", e: { E: -4 }, r: { ekonomi: 1 } } ] },
    { fran: 18, till: 23, text: "Adrian har fakturerat tjugosex timmar. För i tisdags. Jag frågade hur. Han hade tänkt på oss i bilen också.", val: [
      { k: "Godkände du det?", text: "Ledningen gjorde det. Utan kvitto. Jag gick hem lite tidigare den dagen.", e: { E: 2 }, r: { ekonomi: 1 } },
      { k: "Och mina tolv kronor?", text: "De är kvar. Det är en helt annan fråga. Den här gäller bara pengar.", e: { E: 1 } } ] },
    { fran: 21, till: 24, om: (S) => S.rel.ekonomi >= 2, text: "Jag räknar på vad alla kostar den här veckan. Din mapp ligger underst. Jag hinner nog inte till den före fredag.", val: [
      { k: "Tack, Gunnar.", text: "Det finns inget att tacka för. De ligger i bokstavsordning. Det gör de inte.", e: { F: 3, E: 4 }, r: { ekonomi: 1 } },
      { k: "Får du göra så?", text: "Nej. Därför säger jag det. I stället för att skriva det.", e: { F: 2 }, r: { ekonomi: 1 } } ] },
    { fran: 26, till: 30, text: "Min fru tycker att jag ska släppa de tolv kronorna. Hon har rätt i det mesta. Men de är det enda här som jag vet precis hur mycket de är.", val: [
      { k: "Får jag bjuda på kaffet?", text: "Gärna. Tack. Det var vänligt. Får jag be om kvittot?", e: { K: -24, E: 4 }, r: { ekonomi: 2 } },
      { k: "Vad händer när du hittar dem?", text: "Då går jag i pension. Så det är ingen brådska.", e: { E: 3 }, r: { ekonomi: 1 } } ] },
  ] },

  // Snabb, road, avbryter sig själv med förbehåll
  juridik: { rader: [
    "Säger ”inga kommentarer” när du säger hej.",
    "Pratar om vädret, med reservation för ändringar.",
    "Läser ett avtal till kaffet och skrattar på fel ställen.",
    "Undrar om du vill ha svaret eller det juridiska svaret.",
    "Säger ”det här har jag inte sagt” och drar fram en stol.",
  ], samtal: [
    { fran: 1, till: 9, text: "Hej! Har du fått reglerna? Det finns två. Det som bara sades har aldrig hänt. Det som står i ett mejl händer för alltid.", val: [
      { k: "Så allt ska in i mejl?", text: "Nej, nej, nej. Allt som är någon annans idé.", e: { F: 1 }, r: { juridik: 1 } },
      { k: "Och mina egna idéer?", text: "Dem ringer du om. Från trappan.", e: { E: 3 }, r: { juridik: 1 } } ] },
    { fran: 5, till: 12, text: "Alltså, sidan fyra i ert standardavtal är på danska. På danska! Det har den varit i tolv år. Ingen har klagat.", val: [
      { k: "Vad står det?", text: "Att kunden ska hämta varorna själv. I Vejle. Två stycken har åkt.", e: { E: 5 }, r: { juridik: 1 } },
      { k: "Kan vi inte ta bort den?", text: "Jo! Då måste bara någon erkänna att den inte har läst sidan fyra. Vill du börja?", e: { E: 3 } } ] },
    { fran: 9, till: 20, om: (S) => !S.gjort.skriftligt, text: "Har någon bett dig säga en siffra du inte tror på? Svara inte! Jag säger bara att jag kan skriva ett papper. På att du har frågat mig.", val: [
      { k: "Skriv det.", text: "Tre minuter. Datum. Klockslag. Skriv här. Och här. Lägg det hemma. Inte i lådan. Hemma.", e: { E: -2, F: -1 }, r: { juridik: 1 }, f: { skriftligt: 1 } },
      { k: "Det behövs nog inte.", text: "Nej, säkert inte! Det behövs aldrig den dagen man får frågan.", e: { E: 1 } } ] },
    { fran: 11, till: 18, text: "Du läser avtal framifrån, va? Det gör alla. Fram till sidan tio är de kära. Sedan kommer uppsägningen.", val: [
      { k: "Lär mig.", text: "Kom. Sista sidan först. Ser du bilagan? Ser du fotnoten? Där. Där bor de.", gor: "Ni läser ett helt avtal, baklänges.", e: { E: -7 }, r: { juridik: 1 }, kan: { avtal: 1 } },
      { k: "Jag brukar bara skriva under.", text: "Jag vet. Jag har läst vad du har skrivit under.", e: { E: -2 } } ] },
    { fran: 16, till: 20, text: "Niklas undrade om man kan bli chef utan att skriva på något. Det kan man! Det är så det brukar gå till.", val: [
      { k: "Har han skrivit på nu?", text: "Ja. På raden för hyresvärd. Så rent juridiskt äger han köket.", e: { E: 5 }, r: { juridik: 1 } },
      { k: "Vad händer med förra chefen?", text: "Hans nya tjänst finns inte i något avtal. Han har inte frågat. Och det här samtalet har inte ägt rum.", e: { E: 1 } } ] },
    { fran: 21, till: 26, om: (S) => S.gjort.skriftligt, text: "Papperet. Har du kvar det? Hemma? Bra. Ta inte fram det första gången de frågar. Då är de bara artiga.", val: [
      { k: "Och andra gången?", text: "Då lägger du det på bordet och dricker lite vatten. Låt dem läsa datumet själva.", e: { F: 1, E: 5 }, r: { juridik: 1 } },
      { k: "Ligger jag risigt till?", text: "Alla ligger risigt till! Du är den enda med datum.", e: { E: 4 } } ] },
    { fran: 21, till: 26, om: (S) => !S.gjort.skriftligt, text: "Nu vill alla ha saker skriftligt. Elva stycken, bara i dag. Jag skriver gärna datum åt dem. Men jag har bara dagens.", val: [
      { k: "Skriv ett åt mig ändå.", text: "Så gärna. Så. Titta på det. Det ser ut precis som det är.", e: { E: -3 }, r: { juridik: 1 } },
      { k: "Då låter jag bli.", text: "Klokt. Ett papper från i dag säger mest att du är rädd i dag.", e: { E: -1, F: 1 } } ] },
    { fran: 24, till: 30, om: (S) => S.rel.juridik >= 2, text: "Jag sjöng på bröllop förut. Nu skriver jag äktenskapsförord. Det är samma par. Bara lite senare på dagen.", val: [
      { k: "Sjung något.", text: "Här? Nej. Okej. Två rader. Och Gunnar, du kan komma in från dörren.", gor: "Sjunger, väldigt lågt.", e: { E: 9 }, r: { juridik: 1, ekonomi: 1 } },
      { k: "Saknar du det?", text: "Ja. Utan reservation.", e: { E: 5 }, r: { juridik: 1 } } ] },
  ] },

  // Trött, börjar med "jaha", talar som en felanmälan
  it: { rader: [
    "Säger att din dator är långsam. I går var den snabb.",
    "Svarar ”lägg ett ärende” på god morgon.",
    "Dricker kaffe ur en mugg där det står Admin.",
    "Säger vad som är fel innan du har hunnit fråga.",
    "Har redan startat din dator när du kommer.",
  ], samtal: [
    { fran: 1, till: 6, text: "Jaha. Du är den nya. Då får du ett tips. Skriv inget i chatten som du inte vill höra uppläst.", val: [
      { k: "Vem läser den?", text: "Pernilla på onsdagar. Chefen när han är ledsen.", e: { E: -2 }, r: { it: 1 } },
      { k: "Tack. Hur byter jag lösenord?", text: "Det gör du inte. Du har din föregångares. Jag orkade bara byta skylten på dörren.", e: { E: -2 } } ] },
    { fran: 3, till: 12, text: "Vi var nio på IT. Sedan var vi sju. Sedan köpte de en app. Nu är det jag och appen. Och den har slutat svara.", val: [
      { k: "Har du semester någon gång?", text: "Jag la ett ärende om det. Det kom till mig. Och jag hade för mycket att göra.", e: { E: 3 }, r: { it: 1 } },
      { k: "Kan jag göra något?", text: "Starta om innan du ringer. Det är som att få blommor, för mig.", e: { E: 1 }, r: { it: 2 } } ] },
    { fran: 9, till: 18, text: "Din föregångares konto är kvar. Jag stängde det en gång. Då försvann ledningens rapport. Så nu låtsas jag att det är en skrivare.", val: [
      { k: "Är det någon som använder det?", text: "Rapporten. Varje natt. Och någon till, kvart över två. Lösenordet är rätt. Mer vill jag inte veta.", e: { E: -4 }, r: { it: 1 } },
      { k: "Låt det vara kvar.", text: "Ja. Ja, det tänkte jag. Sist jag städade här fick ingen lön.", e: { E: 1 }, r: { it: 1 } } ] },
    { fran: 11, till: 20, om: (S) => S.robot, text: "Du, din robot skriver till mig på nätterna. Den undrade hur min husdjur mådde. Bara så. Min husdjur.", val: [
      { k: "Vad svarade du?", text: "Att den mår bra. Vi har pratat om den ganska mycket nu.", e: { E: 5 }, r: { it: 1 } },
      { k: "Ska jag stänga av den?", text: "Nej. Nej, gör inte det. Den är den enda här som säger god natt.", e: { E: 2 }, r: { it: 1 } } ] },
    { fran: 18, till: 22, text: "Adrian ville ha en lista på system som ingen använder. Jag skrev säljsystemet. Han trodde att jag skämtade.", val: [
      { k: "Ingen alls?", text: "Jo. Dima N. Resten av er loggar in, suckar och loggar ut. Man ser det i loggen. Inte sucken. Men nästan.", e: { E: 3 }, r: { it: 1 } },
      { k: "Vad skrev du mer?", text: "Intranätet. Det har två besökare om dagen. Båda är jag.", e: { E: 4 } } ] },
    { fran: 22, till: 24, text: "Jag får listan först av alla. Det är ju jag som stänger kontona. Så jag har haft ont i magen sedan i måndags.", val: [
      { k: "Står jag på den?", text: "Fråga mig inte det. Spara det du vill ha kvar. Det säger jag till alla. Det gör jag faktiskt.", e: { E: -5 } },
      { k: "Hur orkar du?", text: "Va? Jaha. Nej, det. Det har ingen lagt något ärende om.", gor: "Tittar ner i muggen.", e: { E: 1 }, r: { it: 2 } } ] },
    { fran: 26, till: 30, text: "Nitton konton skulle stängas klockan fem i fredags. Jag råkade göra det vid midnatt. Om någon ville säga hej då.", val: [
      { k: "Var det någon som gjorde det?", text: "Elva stycken. En skrev till mig. Och tackade för en skärm. Den bytte jag för sex år sedan.", e: { E: 3 }, r: { it: 1 } },
      { k: "Det var fint gjort.", text: "Det var ett tekniskt fel. Om någon frågar. Det var ett tekniskt fel.", e: { E: 3 }, r: { it: 1 } } ] },
  ] },

  // Utandning, superlativ, tappar luften när det blir sant
  marknad: { rader: [
    "Kramar personen bredvid dig.",
    "Säger ”vi måste verkligen ses” och backar.",
    "Kramar dig och läser din namnskylt under tiden.",
    "Visar dig ett typsnitt som ingen annan har fått se.",
    "Kramar dig utan att be om ett citat.",
  ], samtal: [
    { fran: 1, till: 8, text: "Åh, hej! Kram! Vi har bytt vårt löfte till kunderna! Förut var det: Vi lyssnar. Nu är det: Hörs!", val: [
      { k: "Vad är skillnaden?", text: "Det är kortare! Och så slipper vi lyssna.", e: { E: 5 }, r: { marknad: 1 } },
      { k: "Jättefint.", text: "Visst! Det tog ett år! Utropstecknet kom i maj. Jag grät.", e: { E: 3 }, r: { marknad: 1 } } ] },
    { fran: 7, till: 12, text: "Du, jag behöver en nöjd kund till i morgon! Den behöver inte vara jättenöjd. Bara se ut så i profil.", val: [
      { k: "Säg att det är Nordvik.", text: "Åh, underbart! Åh! Jag vet precis var vi ska hänga den!", e: { F: 3, L: 5 }, r: { marknad: 1 }, sen: [2, "f-banderoll"] },
      { k: "Jag har ingen nöjd kund.", text: "Men då fotar vi dig! Du kan sitta med ryggen till.", e: { L: 1, E: 2 } },
      { k: "Har du frågat Sassa?", text: "Hon har tolv! Tolv nöjda kunder! Alla sa att det är för att hon låter dem vara i fred.", e: { E: 3 }, r: { stjarnan: 1 } } ] },
    { fran: 11, till: 18, text: "Får jag berätta en hemlighet? Jag har skrivit en roman! Om en kvinna som säger upp sig. Förlaget tyckte att det var orealistiskt.", val: [
      { k: "Hur slutar den?", text: "Hon säger upp sig. Det är hela slutet. Jag tyckte att det räckte.", e: { E: 3 }, r: { marknad: 1 } },
      { k: "Får jag läsa den?", text: "Nej, men det menar du inte. Menar du det? Den ligger i min väska. Den har legat där i sex år.", gor: "Glömmer att kramas.", e: { E: 5 }, r: { marknad: 2 } } ] },
    { fran: 16, till: 19, text: "Jag ska göra omorganisationen inspirerande! Jag har flytta. Jag har växa. Och tillsammans! Vad fattas?", val: [
      { k: "Vem som ska göra vad.", text: "Åh, det ligger under tillsammans!", e: { E: 3 }, r: { marknad: 1 } },
      { k: "Varför vi gör den.", text: "Bra! Varför! Vi gör den för att. Vänta. Nej, vi tar växa en gång till.", e: { E: 1 } } ] },
    { fran: 19, till: 21, text: "Jag har beställt en väggtext! Det ska stå Framtidsresan. I guld! Sedan ville de veta hur många stolar som blir över.", val: [
      { k: "Hur många blir det?", text: "Jag är inte så bra på siffror. Men de ska staplas.", e: { E: -5 }, r: { marknad: 1 } },
      { k: "Vem ville veta det?", text: "Pernilla. Med ett hjärta efter.", e: { E: -4 } } ] },
    { fran: 22, till: 25, text: "Pressmeddelandet är klart! Det står att vi stärker vårt erbjudande. Det handlar om människor. Men det fick inte plats.", val: [
      { k: "Skriv det ändå.", text: "Ja. Ja, det gör jag. Människor. Nej. Jag tar bort det. Jag har två barn.", gor: "Skriver. Suddar.", e: { E: -2 }, r: { marknad: 1 } },
      { k: "Det låter proffsigt.", text: "Tack. Aktien hade gått upp innan jag hann stänga dokumentet.", e: { E: -3 } } ] },
    { fran: 26, till: 30, om: (S) => S.rel.marknad >= 1, text: "Jag har skrivit om slutet. I romanen. Nu kommer hon tillbaka efter en vecka och frågar om stolen är ledig.", val: [
      { k: "Jag tyckte om det förra slutet.", text: "Jag också. Jag har sparat det. Man vet aldrig när man behöver det.", e: { E: 5 }, r: { marknad: 1 } },
      { k: "Är den det?", text: "Det finns nitton att välja på.", gor: "Tittar ut över kontoret.", e: { E: -4 }, r: { marknad: 1 } } ] },
  ] },

  // Artig, "typ" och "på ett sätt", egentligen ett barn i en lånad kostym
  konsult: { rader: [
    "Kallar dig ”resursen” när du står bredvid.",
    "Ritar medan du pratar. Du är en punkt.",
    "Ger dig sitt visitkort. Du har tre.",
    "Frågar dig vad orden betyder innan mötet börjar.",
    "Berättar vad rutorna heter på riktigt.",
  ], samtal: [
    { fran: 17, till: 20, text: "Hej! Adrian. Så, modellen har fyra rutor, och alla människor får plats. Det är det som är så skönt med den, på ett sätt.", val: [
      { k: "I vilken är jag?", text: "Du ligger på ett streck. Det ska egentligen inte gå. Jag har mejlat huvudkontoret.", e: { E: -3 }, r: { konsult: 1 } },
      { k: "I vilken är du?", text: "Jag är den som ritar. Det har liksom aldrig kommit upp.", e: { E: 2 } } ] },
    { fran: 17, till: 22, text: "Får jag stämma av en grej? Var kommer siffrorna ifrån, innan de kommer till ledningen? Jag har ritat en pil. Men jag vet inte var den börjar.", val: [
      { k: "Fråga Dima N.", text: "Dima N. Dima N. Nej. Det finns ingen sådan i materialet.", gor: "Bläddrar länge.", e: { E: 3 }, r: { konsult: 1, dimman: -1 } },
      { k: "I systemet.", text: "Toppen. Då skriver jag Systemet. Med stort S. Det ser dyrare ut.", e: { F: 1 } },
      { k: "I en gammal mapp. Jag kan visa.", text: "Vad schyst. Får jag ta en bild? Och en till? Tack. Nej, det var inget.", e: { F: 2, L: 3 }, r: { konsult: 2 } } ] },
    { fran: 18, till: 23, text: "Jag kostar tjugofyrahundra i timmen. Själv får jag hundranittio. Jag bor i en kompis vardagsrum. Det är hans kostym.", val: [
      { k: "Vart går resten?", text: "Till en ruta som heter Partner. Den är inte med på bilden.", e: { E: 3 }, r: { konsult: 1 } },
      { k: "Vill du ha en macka?", text: "Är det säkert? Tack. Får jag ta två? Den andra är till i kväll.", e: { K: -45, E: 3 }, r: { konsult: 2 } } ] },
    { fran: 21, till: 24, text: "Det är inte jag som gör listan. Bara så att du vet. Jag har bara gjort kriterierna. Och räknat. Och skrivit ut den.", val: [
      { k: "Vilka är kriterierna?", text: "Typ, hur många som kan samma sak som du. Är svaret noll hamnar man i ett eget dokument. Det är ett bra dokument.", e: { E: -1 }, r: { konsult: 1 } },
      { k: "Har du gjort det här förut?", text: "Nej. Du är den första som frågar. Jag trodde att ledningen skulle göra det.", e: { E: 1 }, r: { konsult: 1 } } ] },
    { fran: 21, till: 25, om: (S) => S.rel.konsult >= 2, text: "Du, rutan högst upp till höger. I er version heter den Nyckelpersoner. I min heter den Dyra att bli av med.", val: [
      { k: "Vad heter den längst ner till vänster?", text: "Tack för allt.", e: { E: -4 }, r: { konsult: 1 } },
      { k: "Hur hamnar man högst upp?", text: "Två personer måste säga att det stannar utan dig. Helst två som inte har pratat ihop sig.", e: { F: 2 }, r: { konsult: 1 } } ] },
    { fran: 26, till: 29, text: "Jag är klar på fredag. Sedan ska jag till ett bolag som gör pumpar. De får samma rutor. Fast gröna.", val: [
      { k: "Hur går det för dem ni lämnar?", text: "Det vet vi inte. Vi har liksom åkt då.", e: { E: -2 }, r: { konsult: 1 } },
      { k: "Vad lärde du dig här?", text: "Att spara kvitton. Säg det till Gunnar. Säg att jag menade det.", e: { E: 4 }, r: { ekonomi: 1, konsult: 1 } } ] },
  ] },

  // Låg, vänlig. Tre punkter betyder att hon slutar prata och tittar på en.
  vd: { rader: [
    "Läser ditt namn från ett kort och lägger kortet underst.",
    "Säger att hon har hört om dig. Meningen tar slut där.",
    "Frågar vad du heter och lyssnar på svaret.",
    "Säger ditt namn utan att titta på kortet.",
    "Står kvar när hennes assistent redan har gått.",
  ], samtal: [
    { fran: 26, till: 28, text: "Jag tycker så mycket om att komma ner hit. Fast det är lustigt. Alla är alltid på väg någonstans, just när jag...", val: [
      { k: "De är lite rädda för dig.", text: "För mig? Så vänligt av dig att säga det. Vilka, sa du?", gor: "Rör i kaffet. Det är inget i det.", e: { F: 1, E: -3 }, r: { vd: 1 } },
      { k: "Vi har mycket att göra.", text: "Ja. Det är klart. Ni som är kvar har ju...", e: { F: 1, E: -2 } } ] },
    { fran: 26, till: 29, text: "Säg mig en sak. När du ser våra siffror. Är det något du brukar...", val: [
      { k: "De är för höga.", text: "Tack. Det var en person till som sa det. Vi hann aldrig riktigt...", e: { L: -4, F: -1 }, r: { vd: 2 } },
      { k: "De ser starka ut.", text: "Ja. Det gör de alltid. Är inte det märkligt?", gor: "Skriver något på ditt kort.", e: { F: 1, L: 2 }, r: { vd: -1 } },
      { k: "Vad ser du själv?", text: "Att de aldrig går ner. Inte ens i juli. När det inte är någon här.", e: { E: 1 }, r: { vd: 1 } } ] },
    { fran: 26, till: 30, text: "Jag började i växeln här. Jag hör fortfarande på folk om de tänker lägga på, innan de har sagt...", val: [
      { k: "Hej då?", text: "Ja! Ja, precis. Vad roligt. Nu blev min assistent orolig.", gor: "Skrattar till.", e: { E: 5 }, r: { vd: 1 } },
      { k: "Saknar du växeln?", text: "Lite. Man fick veta så mycket. Av dem som trodde att linjen var...", e: { E: -3 }, r: { vd: 1 } } ] },
    { fran: 26, till: 30, om: (S) => S.gjort.vdfraga === "lovade", text: "Du lovade mig något på månadsmötet. Så fint. Jag har det här på kortet. Och datumet, det var visst...", val: [
      { k: "Jag kommer inte att hinna.", text: "Nej. Tack. Då slipper vi stå här och...", e: { F: -2, L: -4 }, r: { vd: 1 } },
      { k: "Det är precis på gång.", text: "Så bra. Då berättar jag det för styrelsen. De blir så glada när något är...", e: { F: 2, L: 6 } } ] },
    { fran: 26, till: 30, om: (S) => S.gjort.vdfraga === "sann", text: "Det du svarade på månadsmötet. Jag skrev upp det. Det gör jag annars inte. För då måste man ju...", val: [
      { k: "Göra något åt det?", text: "Ja.", gor: "Det var en hel mening.", e: { F: 2, E: 3 }, r: { vd: 1 } },
      { k: "Jag kanske uttryckte mig klumpigt.", text: "Nej. Inte då. Men nu gjorde du det.", e: { F: -2 }, r: { vd: -1 } } ] },
    { fran: 28, till: 30, om: (S) => S.rel.vd >= 1, text: "Får jag fråga vad du hade gjort, om du inte hade... Nej. Förlåt. Det är en sådan fråga jag själv brukar få.", val: [
      { k: "Fyrvaktare, tror jag.", text: "Den är tillsatt. Jag menar, det kan jag tänka mig.", gor: "Svarar lite för snabbt.", e: { E: 6 }, r: { vd: 2 } },
      { k: "Vad brukar du svara?", text: "Att jag har världens roligaste jobb. Man får säga det fort. Så att ingen hinner...", e: { E: 3 }, r: { vd: 1 } } ] },
  ] },
});

// Det som sades vid kaffet och kommer tillbaka
Object.assign(SENARE, {
  "f-vidar-oro": { fran: "Pernilla, HR", amne: "En omtänksam kollega", text: "En kollega är orolig för dig. Jag kan inte säga vem, men han stod vid kaffemaskinen. Vill du prata om att du inte vet vad du håller på med?", val: [
    { k: "Det är ett missförstånd", s: "Det är nog ett missförstånd. Jag vet precis vad jag håller på med.", e: { L: 3, F: 1 }, r: { vidar: -1 }, efter: "Pernilla tackade för tydligheten och satte ditt namn inom parentes." },
    { k: "Ja, gärna", s: "Ja, gärna. Det är mycket att lära sig på en gång.", e: { F: -2, E: 5 }, r: { pernilla: 1 }, efter: "Pernilla bokade ett samtal. Inbjudan gick till dig, chefen och ”fler”." } ] },
  "f-vidar-sassa": { fran: "Sassa", amne: "Nordvik", text: "Vidar försvarade dig vid kaffet. Han sa att affären visserligen inte finns, men att du mår dåligt över det. Stämmer det?", val: [
    { k: "Ja, båda sakerna", s: "Ja. Båda sakerna.", e: { L: -4, E: 2 }, r: { stjarnan: 1 }, efter: "Sassa svarade med en tumme upp. Det var hennes första." },
    { k: "Vidar har missförstått", s: "Vidar måste ha missförstått. Nordvik är på gång.", e: { L: 3 }, r: { stjarnan: -1, vidar: -1 }, efter: "Sassa öppnade ett nytt dokument och döpte det till Nordvik." } ] },
  "f-banderoll": { fran: "Fanny, Marknad", amne: "Den hänger!", text: "Banderollen är sex meter lång och syns från motorvägen: ”Nordvik valde oss.” Deras vd kör den vägen till jobbet. Så roligt för henne!", val: [
    { k: "Ta ner den, är du snäll", s: "Så fin! Kan du ta ner den nu, innan hon kör hem?", e: { F: -2, L: -4 }, r: { marknad: -1 }, efter: "Banderollen togs ner. Fästena sitter kvar, ”till nästa gång”." },
    { k: "Går det att ta bort namnet?", s: "Underbar! Kan det stå bara ”valde oss”? Det känns mer öppet.", e: { L: 2, E: -2 }, r: { marknad: 1 }, efter: "Fanny tyckte att det var modigt. Nu undrar hela motorvägen vem." } ] },
  "f-elsa-an": { fran: "Elsa", amne: "Är det än nu?", text: "Du sa att jag inte skulle säga något om de fyra miljonerna än. Det har gått tre dagar. Jag ville bara kolla om det fortfarande är än.", val: [
    { k: "Gå till Gunnar med det", s: "Nej. Gå till Gunnar och visa hur du har räknat. Jag följer med.", e: { F: -2, L: -4 }, r: { elsa: 1, ekonomi: 1 }, efter: "Gunnar läste siffrorna två gånger. Sedan bjöd han Elsa på en hel bulle." },
    { k: "Skriv ner det och spara", s: "Skriv ner det och spara det hemma. Med datum.", e: { L: 1 }, r: { elsa: 1 }, efter: "Elsa hade redan skrivit ner det. Datumet var från den dag hon frågade dig." },
    { k: "Det är fortfarande än", s: "Det är fortfarande än. Jag säger till.", e: { L: 3 }, r: { elsa: -1 }, efter: "Elsa svarade ”okej”. Utan utropstecken." } ] },
  "f-birgitta-sida": { fran: "Birgitta", amne: "Sidan", text: "Jag har inte fått någon sida. Det gör inget. Jag räknar bara dagarna.", val: [
    { k: "Skicka den som den är", s: "Här är den. Den är kort. Den stämmer.", e: { F: 3, L: -6 }, r: { birgitta: 2, bastisen: -1 }, efter: "Hon svarade ”Tack.” Punkten var ganska snäll." },
    { k: "Fyll ut den lite först", s: "Här kommer den. Jag har lagt till lite sammanhang.", e: { L: 4 }, r: { birgitta: -1 }, efter: "Hon skickade tillbaka den. Hon hade strukit sammanhanget." } ] },
});

// ---------- 2. Lektioner ----------
// Två små hjälpare för att slippa skriva samma taggar överallt.
// Flera rubriker med " · " emellan hamnar över var sin kolumn. Den första kolumnen är namnen och behöver ingen.
const folkTabell = (rubrik, rader) => `${rubrik.includes(" · ") ? "" : `<small>${rubrik}</small>`}<table>${rubrik.includes(" · ") ? `<tr><td></td>${rubrik.split(" · ").map((r) => `<th scope="col">${r}</th>`).join("")}</tr>` : ""}${rader.map((r) => `<tr>${r.map((c) => `<td>${c.replace(/(\d) (?=\d{3}|kr|%)/g, "$1\u00a0")}</td>`).join("")}</tr>`).join("")}</table>`;
const folkKod = (rubrik, rader) => `<small>${rubrik}</small><code style="display:block;text-align:left;white-space:pre-wrap">${rader.join("\n")}</code>`;

LEKTIONER.push(
  // ----- Rapportmallen -----
  { kan: "rapport", niva: 1, titel: "Vad är sålt?", steg: [
    { fraga: "Hur mycket är sålt?", bild: folkTabell("Veckan hittills", [["Tallmo Trä", "3 600 kr", "Påskrivet"], ["Nordvik Industri", "2 700 kr", "Dialog pågår"], ["Kvarnby Hiss", "4 500 kr", "Påskrivet"]]), val: [
      ["10 800 kr", "", 0, "Det är alla tre. Nordvik har inte skrivit på något. Nordvik vet knappt om att de är med."],
      ["8 100 kr", "", 1, "Rätt. Bara det som är påskrivet är sålt. Det är en ovanlig åsikt här, men den håller."],
      ["4 500 kr", "", 0, "Tallmo Trä är också påskrivet. De blir ledsna om man glömmer dem."] ] },
    { fraga: "Mallen har två kolumner. Var hör Nordvik hemma?", bild: "<small>Ur mallen</small><b>Utfall</b>det som har hänt<br><b>Prognos</b>det som kanske händer", val: [
      ["I Prognos", "", 1, "Rätt. Där får saker ligga hur länge som helst."],
      ["I Utfall", "", 0, "Då har det hänt. Det har det inte."],
      ["I båda, för säkerhets skull", "", 0, "Då är samma affär räknad två gånger. Det var så målet nåddes i fjol."] ] },
  ], bra: "Du kan skilja på sålt och kanske. Det räcker för att bli obekväm på ett möte.", daligt: "Rapporten godkändes ändå. Det är det som är problemet med rapporten." },
  { kan: "rapport", niva: 2, titel: "Summan som räknade dubbelt", steg: [
    { fraga: "Summan på rad 6 är fel. Vad ska det stå?", bild: folkTabell("Miljoner", [["2", "Norr", "12"], ["3", "Söder", "9"], ["4", "Delsumma Norr och Söder", "21"], ["5", "Utland", "4"], ["6", "<b>SUMMA</b>", "<b>46</b>"]]), val: [
      ["42", "", 0, "Det är delsumman två gånger. Norr och Söder har bara sålt en gång. Det räcker."],
      ["21", "", 0, "Då har Utland inte sålt något. Det har de, men de är vana."],
      ["25", "", 1, "Rätt. 12 + 9 + 4. Arket hade räknat med delsumman också. Ingen klagar på fel som går uppåt."] ] },
    { fraga: "Vilken formel ger rätt summa på rad 6?", val: [
      ["Rad 4 + rad 5", "", 1, "Rätt. 21 + 4 = 25. Delsumman eller delarna, aldrig båda."],
      ["Rad 2 till och med rad 5", "", 0, "Det var den som stod där. Den ger 46."],
      ["Rad 2 + rad 4 + rad 5", "", 0, "37. Nu är det bara Norr som räknas dubbelt. De har alltid haft det bra."] ] },
    { fraga: "Förra kvartalet var den rätta summan 20. Nu är den 25. Hur stor är ökningen?", val: [
      ["5 procent", "", 0, "Fem miljoner, inte fem procent. Den förväxlingen har gett folk både bonus och sparken."],
      ["25 procent", "", 1, "Rätt. Fem av tjugo. Man jämför med det man kom ifrån."],
      ["20 procent", "", 0, "Fem av tjugofem. Man ska dela med det gamla, inte med det nya."] ] },
  ], bra: "Du hittade 21 miljoner som inte fanns. Säg det till någon som är på gott humör.", daligt: "Summan stämmer fortfarande inte. Den är i gott sällskap." },
  { kan: "rapport", niva: 3, titel: "Tratten", steg: [
    { fraga: "I vilket steg försvinner störst andel?", bild: folkTabell("Kvartalets tratt", [["Kontakter", "200"], ["Möten", "50"], ["Offerter", "5"], ["Affärer", "2"]]), val: [
      ["Från kontakt till möte", "", 0, "Flest försvinner där, 150 stycken. Men det är tre av fyra. Titta på nästa steg."],
      ["Från offert till affär", "", 0, "Där försvinner tre av fem. Det är faktiskt det bästa steget ni har."],
      ["Från möte till offert", "", 1, "Rätt. Nio av tio. Ni träffar folk, har det trevligt och åker hem."] ] },
    { fraga: "Vad räcker för att gå från två affärer till fyra? Andelarna i stegen efteråt är desamma.", val: [
      ["Fem offerter till, ur samma möten", "", 1, "Rätt. Tio offerter ger fyra affärer. Ingen ny behöver bli uppringd."],
      ["Hundra kontakter till", "", 0, "Det ger en affär till. Det är också det alla alltid föreslår."],
      ["Tio möten till", "", 0, "Tio möten ger en offert. En offert ger inte ens en halv affär."] ] },
    { fraga: "Prognosen ska vägas: värdet gånger chansen. Vad blir den?", bild: folkTabell("Miljoner · Chans", [["Nordvik Industri", "10", "10 %"], ["Kvarnby Hiss", "2", "50 %"], ["Tallmo Trä", "1", "100 %"]]), val: [
      ["13 miljoner", "", 0, "Det är allt ni hoppas på. Det är den siffran som brukar hamna på första bilden."],
      ["3 miljoner", "", 1, "Rätt. En från varje. Den lilla affären väger lika mycket som den stora drömmen."],
      ["1 miljon", "", 0, "Det är bara det säkra. Så räknar Gunnar hemma."] ] },
  ], bra: "Du kan läsa en tratt. Du kommer aldrig mer att kunna njuta av ett fredagsmöte.", daligt: "Du tappade tråden någonstans i mitten. Det gör nio av tio." },

  // ----- Presentationer -----
  { kan: "pres", niva: 1, titel: "Bilden som ska bort", steg: [
    { fraga: "Kunden har tio minuter och vill veta om ni kan lösa deras problem. Vilken bild ska bort?", val: [
      ["Bild 1: Det här är ert problem", "", 0, "Det var därför de kom. Den ska vara kvar."],
      ["Bild 2: Vår resa sedan 1998", "", 1, "Rätt. Ingen kund har någonsin saknat den. Chefen är med på fyra av fotona."],
      ["Bild 3: Så löser vi det, och vad det kostar", "", 0, "Det var det enda de ville veta. Nu får de veta när ni grundades."],
      ["Bild 4: Det här händer i nästa steg", "", 0, "Utan den säger alla ”spännande” och reser sig."] ] },
    { fraga: "Vilken rubrik berättar vad bilden visar?", bild: folkTabell("Väntetid i supporten", [["Mars", "40 minuter"], ["Juni", "20 minuter"]]), val: [
      ["Väntetid i supporten, mars till juni", "", 0, "Den säger vad bilden handlar om. Inte vad den säger."],
      ["En spännande utveckling", "", 0, "Den passar på alla bilder. Även på den om branden."],
      ["Väntetiden har halverats sedan i mars", "", 1, "Rätt. Den som bara läser rubriken har förstått allt. Det är de flesta."] ] },
  ], bra: "Tre bilder kvar. Kunden hann ställa en fråga. Det har inte hänt förut.", daligt: "Kunden kan nu mycket om 1998." },
  { kan: "pres", niva: 2, titel: "Stapeln som växte", steg: [
    { fraga: "Försäljningen gick från 98 till 100. Varför ser den andra stapeln dubbelt så hög ut?", bild: "<small>Försäljning, miljoner</small><table><tr><td>100</td><td></td><td>█</td></tr><tr><td>98</td><td>█</td><td>█</td></tr><tr><td>96</td><td>i fjol</td><td>i år</td></tr></table>", val: [
      ["Axeln börjar på 96 i stället för på 0", "", 1, "Rätt. 2 över golvet mot 4 över golvet. Med axeln från noll hade ingen sett någon skillnad."],
      ["Försäljningen har fördubblats", "", 0, "Från 98 till 100. Det är två procent. Men det var så det applåderades."],
      ["Staplarna visar olika saker", "", 0, "De visar samma sak. Det är golvet som har flyttat sig."] ] },
    { fraga: "Birgitta har två minuter, sedan går hon. I vilken ordning visar du bilderna?", val: [
      ["Bakgrund, metod, siffror, slutsats", "", 0, "Hon gick under metoden. Slutsatsen fick du dra själv, i ett tomt rum."],
      ["Slutsats, siffrorna bakom, bakgrund om hon frågar", "", 1, "Rätt. Hon frågade inte. Hon hade redan svarat ja."],
      ["Tack, agenda, slutsats, frågor", "", 0, "Tacket tog en minut. Agendan tog den andra."] ] },
    { fraga: "Sista bilden heter Beslut. Vilket av förslagen går det att säga ja till?", val: [
      ["Att ta ett helhetsgrepp om supporten", "", 0, "Alla sa ja. Ingen vet till vad. Det blev en arbetsgrupp."],
      ["Att fortsätta på den inslagna vägen", "", 0, "Det hade hänt ändå."],
      ["Att anställa två i supporten från den 1 mars", "", 1, "Rätt. Vad, hur många och när. Det går till och med att säga nej till det."] ] },
  ], bra: "Du kan bygga en bild och genomskåda en. Det andra är det färre som uppskattar.", daligt: "Det blev en fin presentation. Den delas nu ut utan dig." },
  { kan: "pres", niva: 3, titel: "Bilderna som inte är överens", steg: [
    { fraga: "Ni har inte fått några nya kunder i år. En av bilderna kan inte stämma. Vilken?", bild: folkTabell("Till vd", [["Bild 2", "Vi började året med 150 kunder"], ["Bild 4", "30 kunder har lämnat oss"], ["Bild 5", "Vi har 120 kunder"], ["Bild 8", "90 procent av kunderna stannade"]]), val: [
      ["Bild 4", "", 0, "150 minus 30 är 120. Det går ihop med bild 2 och 5. Leta efter den som är ensam."],
      ["Bild 5", "", 0, "150 minus 30 är 120. Den stämmer, tyvärr."],
      ["Bild 8", "", 1, "Rätt. 120 av 150 är 80 procent. Någon har avrundat med hjärtat."],
      ["Bild 2", "", 0, "Med 120 kvar och 30 borta måste det ha varit 150. Den stämmer."] ] },
    { fraga: "Vd:n frågar vad hon ska göra åt det. Vilken bild visar du?", val: [
      ["”24 av de 30 fick aldrig svar från supporten”", "", 1, "Rätt. Hon läser den två gånger. Sedan säger hon ett helt namn, från ett kort."],
      ["”30 kunder har lämnat oss”", "", 0, "Det vet hon nu. Hon frågade vad hon skulle göra."],
      ["”Vi måste bli mer kundnära”", "", 0, "Hon nickar vänligt. Du ser henne vända på ditt kort."] ] },
    { fraga: "Du föreslår att alla ska få svar från supporten. Hur stor del av tappet kan det förklara?", val: [
      ["Allt", "", 0, "Sex av dem fick svar och gick ändå. Man ska inte lova bort dem också."],
      ["80 procent", "", 1, "Rätt. 24 av 30. Resten hade andra skäl. Några av skälen heter Niklas."],
      ["24 procent", "", 0, "24 är antalet. Som andel av 30 är det betydligt mer."] ] },
  ], bra: "Hon bad om att få behålla bilderna. Det är antingen väldigt bra eller början på något.", daligt: "Hon tackade varmt. Alla bilderna fick ligga kvar på bordet." },

  // ----- Säljsystemet -----
  { kan: "system", niva: 1, titel: "Samma kund tre gånger", steg: [
    { fraga: "Två av raderna är samma företag. Vilken är ett annat?", bild: folkTabell("Organisationsnumret slutar på", [["Kvarnby Hiss", "1201"], ["Kvarnby Hus", "4410"], ["KVARNBY HISSAR (NIKLAS)", "1201"]]), val: [
      ["Kvarnby Hiss", "", 0, "Den har samma nummer som Niklas rad. Namn stavas hur som helst. Nummer gör inte det."],
      ["KVARNBY HISSAR (NIKLAS)", "", 0, "Den ser konstigast ut, men numret är detsamma. Det är Niklas sätt att märka saker."],
      ["Kvarnby Hus", "", 1, "Rätt. Eget nummer, eget företag. De har fått hissfirmans fakturor i två år."] ] },
    { fraga: "Vem har senast haft kontakt med kunden?", bild: folkTabell("Logg", [["3 mars", "Sassa ringde. Kunden svarade."], ["9 mars", "Vidar öppnade kundkortet."], ["12 mars", "Systemet skickade ett nyhetsbrev. Oöppnat."]]), val: [
      ["Sassa", "", 1, "Rätt. Vidar tittade bara. Systemet pratade, men ingen lyssnade."],
      ["Vidar", "", 0, "Han öppnade kortet. Kunden märkte inget. Så arbetar han."],
      ["Systemet", "", 0, "Ett oöppnat nyhetsbrev är ingen kontakt. Det tycker bara systemet och marknad."] ] },
  ], bra: "Nu finns kunden en gång. Den blev nästan svår att hitta.", daligt: "Nu finns kunden fyra gånger. Tratten ser fantastisk ut." },
  { kan: "system", niva: 2, titel: "Filtret", steg: [
    { fraga: "Filtret säger: Öppen OCH över 100 000 kr OCH ingen kontakt på 90 dagar. Vem kommer med?", bild: folkTabell("Status · Värde · Dagar sedan kontakt", [["Grindtorps Grus", "Öppen", "400 000", "12"], ["Kvarnby Hiss", "Öppen", "80 000", "200"], ["Tallmo Trä", "Öppen", "150 000", "120"], ["Lundåsens Frys", "Stängd", "300 000", "400"]]), val: [
      ["Grindtorps Grus", "", 0, "Störst, men någon pratade med dem för tolv dagar sedan. De är inte bortglömda än."],
      ["Kvarnby Hiss", "", 0, "Tillräckligt bortglömd, men för liten. Det är ofta därför man blir bortglömd."],
      ["Tallmo Trä", "", 1, "Rätt. Den enda som klarar alla tre. Hon väntar fortfarande på att sonen ska ringa."],
      ["Lundåsens Frys", "", 0, "Stängd. De bad er sluta ringa. Låt dem vara."] ] },
    { fraga: "Niklas byter ut alla OCH mot ELLER. Hur många av de fyra visas då?", bild: folkTabell("Status · Värde · Dagar sedan kontakt", [["Grindtorps Grus", "Öppen", "400 000", "12"], ["Kvarnby Hiss", "Öppen", "80 000", "200"], ["Tallmo Trä", "Öppen", "150 000", "120"], ["Lundåsens Frys", "Stängd", "300 000", "400"]]), val: [
      ["Alla fyra", "", 1, "Rätt. Nu räcker det att klara ett av kraven. Så brukar även anställningarna gå till."],
      ["Tre", "", 0, "Lundåsens Frys är stängd, men värd mer än 100 000. Det räcker med ett krav nu."],
      ["Ingen", "", 0, "Tvärtom. ELLER släpper in fler. OCH stänger ute."] ] },
    { fraga: "Brännby El har skrivit på 12 licenser för 750 kr styck. Rätta affären.", falt: [
      ["Status", ["Dialog pågår", "Vunnen", "Offert skickad"], 1, 0], ["Summa", ["7 500 kr", "12 000 kr", "9 000 kr"], 2, 1], ["Sannolikhet", ["100 %", "90 %", "Magkänsla"], 0, 2] ] },
  ], bra: "Du får fram det du söker. Dima N. har märkt det. Det syntes på en axel.", daligt: "Filtret visar något annat än du tror. Det är så strategier blir till." },
  { kan: "system", niva: 3, titel: "Någon var inne klockan 23.40", steg: [
    { fraga: "Sassa har sålt för 4,00. Ledningen ser 4,32. Vem har ändrat?", bild: folkTabell("Logg", [["16.05", "Sassa sparade 4,00 i registret"], ["18.30", "Niklas öppnade registret, stängde det"], ["23.40", "RAPPORTJOBB läste 4,00, skrev 4,32 i rapporten"], ["23.41", "Rapporten skickad till ledningen"]]), val: [
      ["Niklas", "", 0, "Han öppnade och stängde. Han letade efter en skrivare."],
      ["Ett jobb som går av sig självt", "", 1, "Rätt. Det läste ett tal och skrev ett annat. Ingen var i huset."],
      ["Sassa", "", 0, "Hon sparade 4,00. Hon sparar alla versioner. Alltid."],
      ["Någon i ledningen", "", 0, "De fick den färdig 23.41. De läser den inte ens då."] ] },
    { fraga: "Samma natt blev Niklas 3,00 till 3,24 och Jonas 1,00 till 1,08. Vad gör jobbet?", val: [
      ["Lägger till 0,32 på alla", "", 0, "Då hade Jonas fått 1,32. Han hade ringt och tackat."],
      ["Avrundar uppåt till hela tal", "", 0, "Då hade Niklas fått 4. Det här är för prydligt för att vara slarv."],
      ["Lägger till 8 procent på alla", "", 1, "Rätt. Samma andel för alla. Det är nästan rättvist."] ] },
    { fraga: "Du skriver 4,00 för hand i ledningens rapport. Ingen rör jobbet eller registret. Vad visar nästa rapport för Sassa?", val: [
      ["4,32", "", 1, "Rätt. Jobbet läser registret och räknar om. Det måste rättas där det räknas."],
      ["4,00", "", 0, "Din rättning höll till 23.40. Jobbet bryr sig inte om vad du skrev."],
      ["4,64", "", 0, "Jobbet utgår från registret varje natt, och där står det fortfarande 4,00."] ] },
  ], bra: "Nu vet du att något räknar på natten. Du vet inte vem som bad det.", daligt: "Loggen finns kvar. Den har tålamod." },

  // ----- Avtal -----
  { kan: "avtal", niva: 1, titel: "Tystnaden förlänger", steg: [
    { fraga: "När måste kunden senast säga upp avtalet för att det inte ska förlängas?", bild: "<small>§ 4 Avtalstid</small>Avtalet gäller från den 1 april till den 31 mars året därpå. Sägs det inte upp <b>skriftligt senast tre månader före</b> avtalstidens slut förlängs det med tolv månader i taget.", val: [
      ["Den 31 december", "", 1, "Rätt. Mitt i nyårsmiddagen. Den som skrev paragrafen hade tänkt på det."],
      ["Den 31 mars", "", 0, "Då har det redan förlängts. Kunden får veta det av fakturan."],
      ["Den 30 juni", "", 0, "Tre månader efter. Paragrafen säger före. Det skiljer ett helt år."] ] },
    { fraga: "Den 10 december ringer kunden och säger upp avtalet. Sedan händer inget mer. Vad gäller enligt § 4?", val: [
      ["Avtalet slutar den 31 mars", "", 0, "Det var i tid, men det var inte skriftligt. Samtalet var visst väldigt trevligt."],
      ["Avtalet upphör samma dag", "", 0, "Nej. Även en korrekt uppsägning gäller först när avtalstiden är slut."],
      ["Avtalet förlängs med ett år", "", 1, "Rätt. En uppsägning på telefon räknas inte här. En hygglig säljare hade sagt det i luren."] ] },
  ], bra: "Du läste paragrafen före kunden. Vad du gör med det står inte i avtalet.", daligt: "Avtalet har förlängts. Det gäller även dig." },
  { kan: "avtal", niva: 2, titel: "Vad det kostar att vara sen", steg: [
    { fraga: "Priset är 400 000 kr. Ni levererar 16 dagar för sent. Vad ska ni betala?", bild: "<small>§ 9 Försening</small>Leverantören betalar vite med <b>1 % av priset per påbörjad vecka</b>, dock högst 10 % av priset.", val: [
      ["8 000 kr", "", 0, "Två hela veckor, ja. Men den tredje har börjat, och då räknas den."],
      ["12 000 kr", "", 1, "Rätt. Tre påbörjade veckor. ”Påbörjad” är det dyraste ordet i paragrafen."],
      ["40 000 kr", "", 0, "Det är taket. Dit är det tio veckor. Ni är inte så dåliga."] ] },
    { fraga: "Nästa leverans kostar också 400 000 kr och blir 15 veckor sen. Vad blir vitet?", bild: "<small>§ 9 Försening</small>Leverantören betalar vite med <b>1 % av priset per påbörjad vecka</b>, dock högst 10 % av priset.", val: [
      ["60 000 kr", "", 0, "15 procent hade det blivit, men det finns ett tak i slutet av meningen. Läs alltid slutet."],
      ["6 000 kr", "", 0, "Det är en och en halv procent. Så billigt är det inte att glömma någon i 15 veckor."],
      ["40 000 kr", "", 1, "Rätt. Taket är 10 procent. Efter tionde veckan är det gratis att vara sen."] ] },
    { fraga: "När ska kunden betala?", bild: folkTabell("Vid motsägelser gäller handlingarna i den ordning de står här", [["1. Avtalet", "Betalning inom 30 dagar"], ["2. Bilaga B", "Betalning inom 60 dagar"], ["3. Mejl från Niklas", "Betala när det passar"]]), val: [
      ["Inom 30 dagar", "", 1, "Rätt. Avtalet går före bilagan, och bilagan går före Niklas."],
      ["Inom 60 dagar", "", 0, "Bilagan är nyare och finare, men den står som nummer två."],
      ["När det passar", "", 0, "Det passar aldrig. Det har Gunnar skrivit en rapport om."] ] },
  ], bra: "Leila läste dina svar och skrattade på rätt ställen.", daligt: "Det blev dyrare än du trodde. Det blir det för alla som slutar läsa vid kommatecknet." },
  { kan: "avtal", niva: 3, titel: "Det som står sist", steg: [
    { fraga: "Det är den 15 januari. Kunden har inte fått veta något. Chefen vill höja priset med 3 procent den 1 mars. Får han det?", bild: "<small>§ 12 Pris</small>Leverantören får höja priset en gång per år med högst 3 %. Höjningen gäller <b>tidigast 60 dagar efter</b> att kunden har fått besked.", val: [
      ["Ja, 3 procent är tillåtet", "", 0, "Procenten stämmer. Dagarna gör det inte. Det är bara sex veckor till den 1 mars."],
      ["Ja, om han ringer i dag", "", 0, "Även med besked i dag är det bara sex veckor kvar. Sextio dagar är nästan nio."],
      ["Nej, tidigast i mitten av mars", "", 1, "Rätt. Sextio dagar från i dag är i mitten av mars. Chefen tackar för att du förstör stämningen."] ] },
    { fraga: "Chefen lovade kunden gratis support över en middag. Kunden mejlade dagen efter och tackade. Gäller löftet enligt § 15?", bild: "<small>§ 15 Ändringar</small>Ändringar av avtalet gäller bara om de är skriftliga <b>och undertecknade av båda parter</b>.", val: [
      ["Ja, mejlet är skriftligt", "", 0, "Det är hälften av kravet. Ingen har undertecknat något, utom notan."],
      ["Nej, det är inte undertecknat", "", 1, "Rätt. Kunden blir besviken, men paragrafen är tydlig. Chefen minns inte middagen."],
      ["Ja, ett löfte är ett löfte", "", 0, "Vackert. Det är därför paragrafen finns."] ] },
    { fraga: "Någon hos er visste att siffrorna var falska och skickade dem ändå. Kunden förlorade 2 miljoner. Vad skyddar § 18 er från?", bild: "<small>§ 18 Ansvar</small>Leverantörens ansvar är begränsat till en årsavgift, 300 000 kr. Begränsningen gäller <b>inte skada som har orsakats med avsikt</b> eller genom grov oaktsamhet.", val: [
      ["Ingenting. Taket gäller inte här", "", 1, "Rätt. Den som visste om det har inget tak. Leila säger att det är husets mest underskattade mening."],
      ["Allt över 300 000 kr", "", 0, "Det hade gällt för ett misstag. Det här var inget misstag, för någon visste."],
      ["Allt över 2 miljoner", "", 0, "Det står inget sådant. Två miljoner är vad det kostade. Skyddet är 300 000 eller inget alls."] ] },
  ], bra: "Du läser till sista punkten. Det gör tre personer i huset, och en av dem är Gunnar.", daligt: "Något stod i sista meningen. Det gör det alltid." },

  // ----- Makrot -----
  { kan: "makro", niva: 1, titel: "Makrot: de första raderna", steg: [
    { fraga: "Dima N. har inte fyllt i något den här veckan. Vad står det i ledningens rapport?", bild: folkKod("säljrapport_makro", ["1  för varje säljare:", "2     hämta siffran från registret", "3     om siffran saknas: använd 0", "4     skriv siffran i ledningens rapport"]), val: [
      ["Ingenting, raden hoppas över", "", 0, "Rad 3 tar hand om det. Föregångaren hade tänkt på Dima N."],
      ["Förra veckans siffra", "", 0, "Det finns ingen rad som minns förra veckan. Det är därför det är så lätt att tycka om."],
      ["0", "", 1, "Rätt. Rad 3. Ledningen har sett nollan i flera år och trott att det var ett rumsnummer."] ] },
    { fraga: "Vad gör rad 6 med siffrorna?", bild: folkKod("Rader som börjar med ' är anteckningar. Datorn hoppar över dem.", ["5  ' rör inte det som står under JUSTERING", "6  ' förlåt", "7  spara och skicka"]), val: [
      ["Ingenting", "", 1, "Rätt. Datorn läser den inte. Den är skriven till den som sitter här efteråt."],
      ["Tar bort dem", "", 0, "Den gör ingenting alls. Det är en anteckning till en människa."],
      ["Ber ledningen om ursäkt", "", 0, "Ledningen får aldrig se den. Datorn hoppar över raden. Det gjorde inte du."] ] },
  ], bra: "Du kan läsa det. Ingen annan har kommit till rad 6.", daligt: "Du stängde filen. Den gick i gång ändå, klockan 23.40." },
  { kan: "makro", niva: 2, titel: "Makrot: det som räknas", steg: [
    { fraga: "Fyra affärer: Såld 4, Dialog pågår 6, Förlorad 5, Dialog pågår 2. Vad blir total?", bild: folkKod("säljrapport_makro", ["20  total = 0", "21  för varje affär:", "22     om status är ”Förlorad”: hoppa över den", "23     om status är ”Dialog pågår”: lägg till halva", "24     alla andra: lägg till hela"]), val: [
      ["17", "", 0, "Det är allt ihop, även det förlorade. Så räknar man bara i tal till personalen."],
      ["8", "", 1, "Rätt. 4 + 3 + 1. En dialog är värd hälften. Det är generöst mot de flesta dialoger."],
      ["12", "", 0, "Då har du räknat dialogerna hela. Rad 23 tar bara halva."] ] },
    { fraga: "Niklas har skrivit ”Förlorat” i stället för ”Förlorad” på en affär värd 5. Vad gör makrot?", bild: folkKod("säljrapport_makro", ["22     om status är ”Förlorad”: hoppa över den", "23     om status är ”Dialog pågår”: lägg till halva", "24     alla andra: lägg till hela"]), val: [
      ["Hoppar över den", "", 0, "Det hade du gjort. Datorn ser ett annat ord och går vidare till rad 24."],
      ["Stannar och varnar", "", 0, "Det finns ingen rad som varnar. Föregångaren föreslog en. Den ligger hos en arbetsgrupp."],
      ["Räknar med hela femman", "", 1, "Rätt. Ordet stämmer inte, så den hamnar bland alla andra. Niklas bästa affär är en felstavning."] ] },
    { fraga: "Du vill att dialoger inte ska räknas alls. Allt annat ska vara som förut. Vilken ändring fungerar?", bild: folkKod("säljrapport_makro", ["22     om status är ”Förlorad”: hoppa över den", "23     om status är ”Dialog pågår”: lägg till halva", "24     alla andra: lägg till hela"]), val: [
      ["Rad 22: byt ”Förlorad” mot ”Dialog pågår”", "", 0, "Då försvinner dialogerna, men de förlorade affärerna räknas helt. Det blir en fin vecka."],
      ["Rad 23: byt ”lägg till halva” mot ”hoppa över den”", "", 1, "Rätt. En rad, inget annat rörs. Tratten krympte så fort att det drog."],
      ["Rad 24: ta bort den", "", 0, "Då försvinner det som är sålt. Dialogerna är kvar. Det liknar strategin."] ] },
  ], bra: "Du förstår det nu. Det gjorde en person före dig.", daligt: "Makrot gjorde precis som du skrev. Det är det obehagliga med det." },
  { kan: "makro", niva: 3, titel: "Makrot: JUSTERING", steg: [
    { fraga: "Makrot är åtta kvartal gammalt. Sassa har sålt för 4,00 miljoner. Vad ser ledningen?", bild: folkKod("JUSTERING", ["40  k = antal kvartal sedan start", "41  för varje siffra:", "42     siffra = siffra + siffra × k × 1 %", "43  ' tillfälligt. tas bort efter kvartalet"]), val: [
      ["4,00", "", 0, "Rad 42 rör varje siffra. Ingen kommer igenom som den var."],
      ["4,04", "", 0, "Så var det efter ett kvartal. Nu är det åtta."],
      ["4,32", "", 1, "Rätt. Åtta procent på allt. Rad 43 har varit tillfällig i två år."] ] },
    { fraga: "Alla tillsammans har sålt för 50 miljoner. Hur mycket av det ledningen ser finns inte?", val: [
      ["4 miljoner", "", 1, "Rätt. De ser 54. Fyra miljoner som ingen har sålt. Du har hört den siffran förut, på ett fredagsmöte."],
      ["8 miljoner", "", 0, "Åtta är procenten. Åtta procent av femtio är mindre än så, men det räcker."],
      ["Ingenting", "", 0, "Rad 42 gäller alla siffror, varje natt. Något av det de ser är bara rad 42."] ] },
    { fraga: "Nästa kvartal säljer alla för exakt 50 miljoner igen. Vad ser ledningen då?", bild: folkKod("JUSTERING", ["40  k = antal kvartal sedan start", "41  för varje siffra:", "42     siffra = siffra + siffra × k × 1 %", "43  ' tillfälligt. tas bort efter kvartalet"]), val: [
      ["54,0. Det står stilla", "", 0, "K växer med ett varje kvartal. Det gör inte ni."],
      ["54,5. Det ser ut som tillväxt", "", 1, "Rätt. Nio procent nu. Bolaget växer varje kvartal, vad ni än gör. Och ingen vet varför, utom du."],
      ["50,0. Justeringen är över", "", 0, "Det står på rad 43 att den ska tas bort. Det är en anteckning. Datorn läser inte dem."] ] },
  ], bra: "Nu är ni två som vet. Den andra jobbar inte kvar.", daligt: "Du stängde filen. Ledningen fick sin rapport 23.41, och den var bättre än någonsin." },
);

// ---------- 3. Fler kollegor som behöver hjälp ----------
// bra och daligt är repliker av den som bad om hjälp och går att läsa in med röst.
Object.assign(HJALP, {
  "h-citat": { titel: "Kundcitatet", steg: [
    { fraga: "Citatet är för långt för väggen. Vilken förkortning säger fortfarande det kunden sa?", bild: "<small>Grindtorps Grus, ordagrant</small>”Det har fungerat för det mesta, sedan vi slutade använda det på måndagar.”", val: [
      ["”Det har fungerat.”", "", 0, "Fanny älskar den. Kunden ringer. Det är en måndag."],
      ["”Sedan vi slutade använda det.”", "", 0, "Ärligare än något annat på den väggen. Men det var inte det de sa."],
      ["”Det har fungerat för det mesta.”", "", 1, "Rätt. Den är kortare och fortfarande sann. Fanny sätter ”för det mesta” i en tunnare stil."] ] },
    { fraga: "Vad behöver Fanny innan citatet får sitta på väggen?", val: [
      ["Kundens godkännande", "", 1, "Rätt. De sa ja, på villkor att de slipper komma på invigningen."],
      ["Ett foto på någon annan som ler", "", 0, "Hon har fyrtio sådana. Det är samma man på alla."],
      ["Chefens godkännande", "", 0, "Han godkände det direkt. Han trodde att det var han som hade sagt det."] ] },
  ], bra: "Åh! Det blev så ärligt! Kram! Kan man vara ärlig i rosa?", daligt: "Vi körde på magkänsla! Kunden vill gärna prata med magen." },
  "h-dela": { titel: "Birgittas skärm", steg: [
    { fraga: "Birgitta ska visa budgeten för hela ledningen. Vad ska hon dela?", bild: "<small>Öppet på Birgittas dator</small>Budget<br>Omorganisation, utkast 6<br>Mejl (3 nya)<br>Patiens", val: [
      ["Hela skärmen", "", 0, "Ledningen ser budgeten, tre mejl och en patiens som går riktigt bra."],
      ["Fönstret Budget", "", 1, "Rätt. Bara budgeten syns. Du såg de andra också. Hon såg att du såg."],
      ["Fönstret Omorganisation, utkast 6", "", 0, "Det blir tyst. Två av dem på bilden visste inte att de var med på bilden."] ] },
    { fraga: "Sex personer tittar. Fyra ser budgeten, två ser en svart ruta. Var ska man börja leta efter felet?", val: [
      ["Hos de två", "", 1, "Rätt. Fyra ser den, så Birgitta delar som hon ska. De två får gå ut och komma in igen."],
      ["Hos Birgitta", "", 0, "Då hade ingen sett något. Hon startar om. Nu ser ingen något."],
      ["I budgeten", "", 0, "Budgeten är också svart, men det är en annan sak."] ] },
  ], bra: "Bra. Du sa vad jag skulle trycka på. Sedan var du tyst. Det är det få som klarar.", daligt: "Jaha. Nu har alla sett min patiens. Den gick inte ut." },
  "h-moms": { titel: "Tolv kronor", steg: [
    { fraga: "Något kostade 12 kr med 25 procent moms inräknad. Hur mycket av det är moms?", bild: "<small>Kvittot, om det hade funnits</small>Pris utan moms: ?<br>Moms, 25 % på det: ?<br><b>Att betala: 12,00 kr</b>", val: [
      ["3,00 kr", "", 0, "Det är 25 procent av 12. Men momsen räknas på priset utan moms. Gunnar blundar en stund."],
      ["2,40 kr", "", 1, "Rätt. 9,60 plus 2,40. Gunnar säger det högt en gång till, för sig själv."],
      ["2,50 kr", "", 0, "Då blir priset utan moms 9,50, och 25 procent på det är inte 2,50. Nära. Men det är Gunnar."] ] },
    { fraga: "Ekonomi har haft tre möten om kvittot. Tre personer, en timme var gång, 400 kr i timmen per person. Vad har det kostat?", val: [
      ["1 200 kr", "", 0, "Det är ett möte. Det var tre. Det första handlade om dagordningen."],
      ["12 kr", "", 0, "Det är vad det gäller. Inte vad det har kostat."],
      ["3 600 kr", "", 1, "Rätt. Gunnar skriver upp det. Han undrar om det finns ett kvitto på mötena."] ] },
  ], bra: "Tack. Tretusen sexhundra kronor. Då måste vi nog ha ett möte om det.", daligt: "Tack för försöket. Jag har rättat det. Med blyerts." },
  "h-siffra": { titel: "Vd:ns kort", steg: [
    { fraga: "Andelen nöjda kunder har gått från 40 till 50 procent. Vad ska det stå på kortet?", bild: "<small>Kort nummer 4</small>”Kundnöjdheten är upp <b>10 procent</b>.”", val: [
      ["Upp 10 procentenheter", "", 1, "Rätt. Från 40 till 50 är tio enheter. I procent är det 25. Hon ser på dig som om du hade öppnat ett fönster."],
      ["Upp 10 procent", "", 0, "Tio procent på 40 är 44. Hon läser upp det ändå. En i publiken antecknar. Det är Gunnar."],
      ["Upp 50 procent", "", 0, "Till 50, inte med 50. Publiken jublar. Det är alltid ett dåligt tecken."] ] },
    { fraga: "Hon undrar vad de 50 procenten bygger på. Vad kan hon säga som är sant?", bild: "<small>Längst ner, i grått</small>Antal kunder: 2 000<br>Antal svar: 10", val: [
      ["”Tusen kunder är nöjda”", "", 0, "Fem har sagt det. De andra 1 990 har inte sagt något alls."],
      ["”Hälften av våra kunder är nöjda”", "", 0, "Hälften av dem som svarade. De var tio, och två av dem är släkt med Fanny."],
      ["”Fem av tio som svarade är nöjda”", "", 1, "Rätt. Hon stryker två rader på kortet. Det blir ett ganska kort anförande."] ] },
  ], bra: "Tack. Så tydligt. Det är märkligt att ingen har...", daligt: "Så vänligt av dig att försöka. Jag tar nog ett annat..." },
  "h-samtal": { titel: "Pernillas kalender", steg: [
    { fraga: "Pernilla, Niklas och Birgitta ska ses i en timme. Vilken tid är alla lediga?", bild: folkTabell("Upptagna", [["Pernilla", "9 till 10, 13 till 14"], ["Niklas", "9 till 11, 15 till 16"], ["Birgitta", "10 till 11, 14 till 15"]]), val: [
      ["Klockan 10", "", 0, "Då är både Niklas och Birgitta upptagna. Pernilla får prata med sig själv. Det har hon övat på."],
      ["Klockan 13", "", 0, "Då är Pernilla upptagen. Det står ”Återhämtning” och är obligatoriskt."],
      ["Klockan 15", "", 0, "Då är Niklas upptagen. Det står ”Vara chef” i kalendern."],
      ["Klockan 11", "", 1, "Rätt. Alla tre är lediga. Rubriken på mötet är ”Antal”. Bara så."] ] },
    { fraga: "Ingen ska kunna boka över mötet, men ingen utanför ska se rubriken. Vad väljer hon?", bild: "<small>Så syns mötet för andra</small><b>Öppet</b> rubrik och deltagare<br><b>Upptagen</b> bara att tiden är tagen<br><b>Dolt</b> ingenting, tiden ser ledig ut", val: [
      ["Dolt", "", 0, "Tiden ser ledig ut. Jonas bokar in en genomgång av brandskyddet. Han får veta allt."],
      ["Upptagen", "", 1, "Rätt. Alla ser att tiden är tagen. Ingen ser till vad. Utom du, som har sett rubriken."],
      ["Öppet", "", 0, "Hela teamet ser ordet ”Antal”. Det blir en tyst eftermiddag."] ] },
  ], bra: "Du är en ängel! Och du såg ingen rubrik. Vad skönt att vi är överens om det!", daligt: "Det löste sig! Nu är det många som har frågor. Så härligt med engagemang!" },
  "h-oversatt": { titel: "Översättning till Elsa", steg: [
    { fraga: "Vad ska Elsa göra?", bild: "<small>Från Niklas, som fick det av Birgittas assistent</small>”Cirkulera din baseline med dina peers före end of day, så att vi alignar innan vi eskalerar.”", val: [
      ["Vänta tills någon eskalerar", "", 0, "Hon väntar. Klockan sex ringer Niklas och undrar vad en baseline är."],
      ["Skicka sina siffror till kollegorna i dag", "", 1, "Rätt. ”Varför skrev de inte det?” undrar hon. Du har inget bra svar."],
      ["Boka ett möte om vad det betyder", "", 0, "Åtta personer kommer. Ingen vet. Alla nickar."] ] },
    { fraga: "I mötet sa hon att en siffra var fel. Hon fick svaret ”Bra fråga, vi tar den offline.” Vad betyder det?", val: [
      ["Att de vill prata mer om den nu", "", 0, "Hon pratade vidare. Det blev fyra minuter som ingen kommer att glömma."],
      ["Att nätet har gått ner", "", 0, "Det var vad Niklas trodde. Han startade om sin telefon."],
      ["Att den inte ska tas upp inför de andra", "", 1, "Rätt. Elsa skriver upp det. Sedan skriver hon upp siffran en gång till."] ] },
  ], bra: "Tack! Jag gör en ordlista. Vad betyder ”vi är en familj”?", daligt: "Okej. Jag tror att jag förstod. Jag nickade i alla fall." },
  "h-besparing": { titel: "Adrians besparing", steg: [
    { fraga: "Adrian stannar i tolv månader. Vad sparar ni det första året?", bild: "<small>Bild 31 av 31</small>Besparing: <b>1 200 000 kr</b> om året<br>Adrians arvode: <b>110 000 kr</b> i månaden", val: [
      ["1 200 000 kr", "", 0, "Det står så med stora siffror. Arvodet står på raden under. Det är därför raden finns."],
      ["1 090 000 kr", "", 0, "Du drog av en månad. Han är här i tolv."],
      ["Ingenting. Det kostar 120 000 kr", "", 1, "Rätt. 1 320 000 minus 1 200 000. Den största kostnaden i besparingen är besparingen."] ] },
    { fraga: "Hur många hela månader kan Adrian högst stanna utan att det blir en förlust första året?", val: [
      ["10", "", 1, "Rätt. Det blir 1 100 000 kr. Då har ni tjänat 100 000 kr på att Adrian slutade."],
      ["11", "", 0, "1 210 000 kr. Tiotusen för mycket. Gunnar hade sagt samma sak om tolv kronor."],
      ["12", "", 0, "Det är så han har räknat. Eller inte räknat."] ] },
  ], bra: "Oj. Tack. Kan vi säga att det var modellen som kom fram till det? Den har aldrig haft fel förut.", daligt: "Tack! Då låter jag det stå. Det är sällan någon kommer fram till bild trettioett." },
  "h-konto": { titel: "Konton att stänga", steg: [
    { fraga: "Vilket konto borde redan vara stängt?", bild: folkTabell("Anställning · Senast inloggad", [["Elsa", "Praktik, pågår", "I dag 08.02"], ["Dima N.", "Tills vidare", "Oklart"], ["Din föregångare", "Avslutad", "I natt 02.14"], ["Gunnar", "Tills vidare", "I dag 06.00"]]), val: [
      ["Dima N.", "", 0, "Anställningen gäller. Att ingen vet när Dima N. är inloggad är en egenskap, inget fel."],
      ["Elsa", "", 0, "Praktiken pågår. Hon är den enda på listan som använder sitt eget lösenord."],
      ["Din föregångare", "", 1, "Rätt. Slutade, men loggade in i natt. Tommy säger inget. Du säger inget."] ] },
    { fraga: "Tommy vill stänga det nu. Vad händer då i natt?", bild: "<small>Körs med det här kontot</small>RAPPORTJOBB, varje natt 23.40<br>Hämtar från: registret<br>Skickar till: ledningen", val: [
      ["Ledningen får ingen rapport", "", 1, "Rätt. Rapporten går på föregångarens konto. Flytta jobbet först, stäng sedan. Tommy väljer att göra ingetdera."],
      ["Ingenting särskilt", "", 0, "Klockan 23.40 händer ingenting. Klockan 08.00 händer det desto mer."],
      ["Registret töms", "", 0, "Jobbet hämtar bara. Registret ligger kvar. Det är det som skickas som uteblir."] ] },
  ], bra: "Bra att du såg det. Då låter jag det vara öppet. Vi säger att det är en skrivare.", daligt: "Jaha. Ledningen ringde klockan åtta. Alla nio. Jag har öppnat det igen." },
  "h-kopia": { titel: "Jonas mejl", steg: [
    { fraga: "Mejlet ska bara gå till Leila. Vad måste Jonas tömma?", bild: "<small>Utkast: ”Saker jag har noterat om alla”</small>Till: Leila<br>Kopia: Säljteamet<br>Hemlig kopia: Alla i Sverige", val: [
      ["Bara raden Kopia", "", 0, "Säljteamet är också i Sverige. De får det ändå, bara hemligare."],
      ["Raderna Kopia och Hemlig kopia", "", 1, "Rätt. Hemlig kopia skickas också. Det hemliga är bara att de andra inte ser det."],
      ["Bara raden Hemlig kopia", "", 0, "Då får bara Säljteamet det. Det är de som är noterade."] ] },
    { fraga: "Nästa mejl går i väg. Leila trycker på ”Svara alla”. Vilka får hennes svar?", bild: "<small>Skickat av Jonas</small>Till: Leila<br>Kopia: Niklas<br>Hemlig kopia: Birgitta", val: [
      ["Bara Jonas", "", 0, "Det hade varit ”Svara”. Det är en liten knapp bredvid en stor knapp."],
      ["Jonas, Niklas och Birgitta", "", 0, "Leila ser inte att Birgitta har fått det, och det gör inte knappen heller."],
      ["Jonas och Niklas", "", 1, "Rätt. Den som står på hemlig kopia får inga svar. Birgitta får läsa början och undra."] ] },
  ], bra: "Tack! Tänk om det hade gått till alla! Jag har noterat att du hjälpte mig.", daligt: "Det gick till alla! Men flera har svarat. Så det var ändå uppskattat. Tror jag." },
  "h-snitt": { titel: "Niklas och snittet", steg: [
    { fraga: "Adrian vill veta hur många som ligger under snittet. Vad ska Niklas svara?", bild: folkTabell("Sålt, miljoner", [["Sassa", "10"], ["Vidar", "3"], ["Du", "2"], ["Jonas", "1"]]), val: [
      ["En", "", 0, "Räkna ihop och dela på fyra. Snittet är högre än man tror när Sassa är med."],
      ["Två", "", 0, "Det känns rimligt att hälften ligger under. Men snittet är 4, och det klarar bara en."],
      ["Tre", "", 1, "Rätt. Snittet är 4. En bra person räcker för att alla andra ska bli dåliga."] ] },
    { fraga: "Tänk att alla under snittet får gå. Sedan räknar man om. Vad visar modellen då?", val: [
      ["Att ingen ligger under snittet", "", 1, "Rätt. Sassa är ensam kvar och precis genomsnittlig. ”Då är vi klara”, säger Niklas. Sedan hör han det."],
      ["Att en till måste gå", "", 0, "Det finns bara en kvar. Hon ligger exakt på snittet, för hon är snittet."],
      ["Att alla är bättre än snittet", "", 0, "Det går inte. Men det står i den senaste personalenkäten."] ] },
  ], bra: "Tack. Då säger jag till Adrian att snittet är sjukskrivet.", daligt: "Tack ändå! Jag skrev cirka framför. Det gör jag framför det mesta nu." },
  "h-firma": { titel: "Vem får skriva på?", steg: [
    { fraga: "Avtalet gäller 1,4 miljoner. Det är påskrivet av Niklas och Madeleine. Räcker det enligt reglerna?", bild: "<small>Vem får skriva på?</small>Upp till 1 miljon: <b>en</b> behörig<br>Över 1 miljon: <b>två</b> behöriga<br>Behöriga: Madeleine, Birgitta, Gunnar", val: [
      ["Ja, det är två namn", "", 0, "Två namn, men bara ett av dem räknas. Niklas skrev för säkerhets skull på två ställen."],
      ["Ja, vd:n har skrivit på", "", 0, "Över en miljon räcker inte ens hon. Det tycker hon är skönt."],
      ["Nej, det saknas en behörig", "", 1, "Rätt. Madeleine räknas. Niklas räknas inte, men han skriver fint."] ] },
    { fraga: "Birgitta är bortrest i dag. Kunden vill ha det klart före kvällen. Vem går du till?", val: [
      ["Niklas, en gång till", "", 0, "Tre underskrifter nu. Fortfarande en som gäller."],
      ["Gunnar", "", 1, "Rätt. Han läser alla sidorna. Det tar fyra timmar. Han hittar en siffra som är fel med 12 kronor."],
      ["Madeleine, en gång till", "", 0, "Hon är behörig, men hon är en person. Det krävs två. Hon skrev gärna på igen."] ] },
  ], bra: "Rätt! Du får en stjärna. Med reservation. Den kan återkallas.", daligt: "Grattis! Nu har vi en kund som finns och ett avtal som inte gör det. Oftast är det tvärtom." },
  "h-styrelse": { titel: "Bilden till styrelsen", steg: [
    { fraga: "Vad blev årets resultat, om man räknar med allt?", bild: folkTabell("Miljoner", [["Intäkter", "50"], ["Kostnader", "48"], ["Framtidsresan*", "6"], ["<small>* kostnad, ingår inte ovan</small>", ""]]), val: [
      ["Plus 2 miljoner", "", 0, "Så säger de som gjorde bilden. Stjärnan är liten, men den kostar sex miljoner."],
      ["Minus 4 miljoner", "", 1, "Rätt. 50 minus 48 minus 6. Birgitta visste redan. Hon ville se hur lång tid du behövde för att hitta stjärnan."],
      ["Plus 8 miljoner", "", 0, "Du la till Framtidsresan i stället för att dra av den. Det har föreslagits."] ] },
    { fraga: "Vilken mening berättar hela sanningen för styrelsen?", val: [
      ["”Vi gick 4 minus. Utan Framtidsresan hade det varit 2 plus.”", "", 1, "Rätt. Båda siffrorna, i den ordningen. Någon i rummet kommer att harkla sig."],
      ["”Vi gick 2 plus, bortsett från engångsposter.”", "", 0, "Det är där stjärnan gömmer sig. Någon frågar efter den. Någon gör alltid det."],
      ["”Framtidsresan har redan lönat sig.”", "", 0, "Den har kostat 6. Den har inte gett något än, utom en väggtext."] ] },
  ], bra: "Ja. Du får vara med när jag visar den. Sitt nära dörren.", daligt: "Nej. Läs det som står med liten stil. Det är där de lägger det." },
});
const HJALP_POST = {
  12: [{ id: "hm-citat", fran: "Fanny, Marknad", amne: "Ett citat till väggen!", text: "Grindtorps Grus har sagt något om oss! Det är på riktigt och det är nästan snällt. Det måste bara bli kortare. Hjälper du mig?", hjalp: "h-citat" }],
  14: [{ id: "hm-dela", fran: "Birgitta", amne: "Skärm", text: "Jag ska dela skärmen om tio minuter. Senast såg alla fel sak. En av dem har slutat. Kom upp.", hjalp: "h-dela" }],
  15: [{ id: "hm-moms", fran: "Gunnar, Ekonomi", amne: "En principfråga om 12 kronor", text: "Det här gäller inte dig personligen. Det gäller momsen på de 12 kronorna. Vi är tre som har fått tre olika svar.", hjalp: "h-moms" }],
  16: [{ id: "hm-siffra", fran: "Madeleine, vd", amne: "Kort nummer 4", text: "Jag ska säga en siffra inför några hundra personer i eftermiddag. Jag hörde att du är någon man kan fråga. Vet du vad den...", hjalp: "h-siffra" }],
  17: [{ id: "hm-samtal", fran: "Pernilla, HR", amne: "Kan du trolla med en kalender?", text: "Jag behöver hitta en timme där tre personer kan! Du behöver inte tänka på vad mötet handlar om. Gör helst inte det.", hjalp: "h-samtal" }],
  18: [{ id: "hm-oversatt", fran: "Elsa", amne: "Vilket språk är det här?", text: "Jag har fått ett mejl där jag förstår alla ord utom innehållet. Jag har frågat fyra personer. De sa ”precis”. Kan du hjälpa mig?", hjalp: "h-oversatt" }],
  19: [{ id: "hm-besparing", fran: "Adrian, konsult", amne: "Snabb koll av bild 31", text: "Kan du titta på min uträkning innan ledningen gör det? Jag har räknat på vad ni sparar. Något känns konstigt. Det är säkert bara typsnittet.", hjalp: "h-besparing" }],
  21: [{ id: "hm-konto", fran: "Tommy, IT", amne: "Kan du titta på en lista?", text: "Inte den listan. Det här är en annan lista. Jag ska stänga gamla konton och vill att någon mer ser det jag ser.", hjalp: "h-konto" }],
  22: [{ id: "hm-kopia", fran: "Jonas", amne: "Innan jag trycker på Skicka", text: "Jag har sammanställt allt jag har noterat om alla. Det är lite känsligt, så jag ville dubbelkolla vilka som får det. Har du två minuter?", hjalp: "h-kopia" }],
  23: [{ id: "hm-snitt", fran: "Niklas", amne: "Vad är ett snitt?", text: "Adrian vill att jag skriver upp alla som ligger under snittet. Jag har tagit fram en linjal, men jag tror inte att det är så man gör.", hjalp: "h-snitt" }],
  26: [{ id: "hm-firma", fran: "Leila, Juridik", amne: "Niklas har skrivit på något", text: "Niklas har skrivit på ett avtal på 1,4 miljoner. Med reklampenna. Gäller det? Jag vet svaret. Jag vill se om någon mer i huset gör det.", hjalp: "h-firma" }],
  29: [{ id: "hm-styrelse", fran: "Birgitta", amne: "En bild", text: "Styrelsen får den här i morgon. Läs den som om du inte jobbade här. Säg vad som är fel.", hjalp: "h-styrelse" }],
};

// ---------- 4. Föregångarens mapp, jobben och pokern ----------
// Hör ihop: raden JUSTERING i makrot, fyra miljoner, klipptiden på torsdagen, stolen, klockan 02.14 och fyren.
const MAPPEN_FLER = [
  { fran: 6, namn: "att_göra_måndag", text: "1. Ring Nordvik.<br>2. Köp mjölk.<br>3. Fråga vem som har bestämt siffran.<br><br>1 och 2 är överstrukna." },
  { fran: 7, namn: "stolen", text: "Någon höjer min stol på nätterna. Jag sänker den, och på morgonen är den hög igen. Jag frågade städaren. Hon hade sett vem det var. Hon trodde att jag visste." },
  { fran: 9, namn: "saker_jag_har_hetat", text: "Superstjärna. Raketen. Kompis. Kim. Kim igen. ”Du där med siffrorna.” Pernilla säger rätt namn. Det är nästan värst, för hon läser det." },
  { fran: 11, namn: "klippning_torsdag_kl_15", text: "Flyttad till nästa torsdag. Flyttad till nästa torsdag. Flyttad till nästa torsdag. De ringde och undrade om jag fanns. Jag sa att jag skulle kolla kalendern." },
  { fran: 12, namn: "säljrapport_makro_LÄS_FÖRST", text: "Jag skrev det här en helg, för att slippa flytta alla siffror för hand. Ingen bad om det. Nu går hela husets siffror genom det, varje natt. Ingen har frågat hur det fungerar. En har frågat om det går att få blått." },
  { fran: 14, namn: "bara_en_procent", text: "De bad mig lägga till en procent. Bara det här kvartalet, tills det vänder. ”Det märks inte”, sa de. Det hade de rätt i. Jag kallade raden JUSTERING. Det lät som något man gör med en stol." },
  { fran: 16, namn: "kvartalet_efter", text: "De bad om en procent till. Jag orkade inte få den frågan var tredje månad, så jag skrev en rad som gör det av sig själv. Jag var stolt över den raden. Det är den bästa jag har skrivit." },
  { fran: 18, namn: "logg_0214", text: "Någon har varit inne i makrot klockan 02.14. Tre nätter i rad. Inget är ändrat. Filen är bara öppnad och stängd. Jag bad Tommy ta fram vem det var. Det var jag." },
  { fran: 20, namn: "test_utan_raden", text: "Jag tog bort raden en tisdag, för att se vad som hände. Alla siffror sjönk. På onsdagen fick elva personer ett samtal om sin utveckling. På torsdagen la jag tillbaka den. Då var de tio." },
  { fran: 21, namn: "fredagsmöte_mina_anteckningar", text: "Jag sa som det var. Att det är fyra miljoner som inte finns. Chefen tackade för min transparens och frågade vem mer som visste. Jag sa ingen. Det var första gången jag såg honom anteckna." },
  { fran: 23, namn: "hur_mår_du", text: "Pernilla kom förbi och frågade hur jag mår. Jag hann se papperet. Hon hade redan kryssat i bra, och under stod ett datum. Det var nästa fredag. ”Det blir tårta”, sa hon." },
  { fran: 24, namn: "avskedstal_utkast_9", text: "Tack för den här tiden. Jag går vidare mot nya<br><br>Tack för den här tiden. Jag har lärt mig att<br><br>Tack för lunchen, Dima. Varje dag. Resten av er vet jag inte vad jag ska säga till." },
  { fran: 26, namn: "till_dig_som_sitter_här_nu", text: "Stolen går att sänka. Spaken sitter längst bak, och går trögt. Det var jag som höjde den. Jag var visst här på nätterna också.<br><br>Raden heter JUSTERING. Läs den innan du gör något. Den som kan läsa den blir de rädda om. Jag kom på det en vecka för sent." },
  { fran: 28, namn: "ny_fil", text: "Den här skrev jag i natt. Lösenordet fungerar fortfarande. Jag vikarierar på en fyr. Han som har jobbet hade inte tagit semester sedan 1987. Det blinkar klockan 02.14 också, men här är det meningen. Jag sover gott. Jag klippte mig i torsdags.<br><br>Kan du logga ut mig från pokern?" },
];
const JOBBEN_FLER = [
  { fran: 6, namn: "Säljare, mycket litet bolag", text: "Vi är fyra personer. Alla vet vad vi säljer. Det syns på lönen." },
  { fran: 9, namn: "Säljare, Corporate Accounts", text: "Start: omgående. Eget skrivbord. Det är din kopp på bilden." },
  { fran: 12, namn: "Fyrvaktare, vikariat", text: "Den ordinarie vill prova semester. Tillsatt av någon som hade bråttom." },
  { fran: 14, namn: "Motivationsansvarig", text: "Vi söker dig som brinner. Den förra gjorde det. Resten av annonsen kommer när någon orkar." },
  { fran: 17, namn: "Chef, Corporate Accounts", text: "Tillsatt i måndags. Annonsen ligger kvar, för det måste ha funnits en." },
  { fran: 20, namn: "Förändringsledare, sex veckor", text: "Du ska vara borta innan det märks. Tjänstebil ingår." },
  { fran: 22, namn: "Allt i allo, Corporate Accounts", text: "Fem spännande tjänster har blivit en. Du är flexibel, stresstålig och helst fem." },
  { fran: 24, namn: "Säljare, en konkurrent", text: "Vi har hört hur ni har det. Vi är inte snälla heller, men det står i alla fall i annonsen." },
  { fran: 27, namn: "Vd, Corporate Accounts", text: "Utkast. Inte publicerad. Sidan har visats två gånger. Båda gångerna från din dator." },
];
// Padelkungen byter sport, Anna får besök av sin sambo, Kvartalet rättas och den som inte är chefen slutar vara det.
const POKER_FLER = {
  3: ["Golfprinsen_74", "AnnaMedEnPlan", "Kvartalet_2_rättat", "Chefens_Bror"],
  4: ["Golfklubbor_Säljes_74", "Per_Söker_Anna", "Kvartalet_3_prel", "Fd_Chefens_Bror"],
  5: ["Boule_Räcker_Fint_74", "Per_och_Anna", "Kvartalet_Ställs_In", "Rådgivare_Egen_Firma"],
  6: ["Bara_Kjell", "LugnaAnna_igen", "Revisorn", "Inte_Chefen_Längre"],
};
const POKER_MEJL_FLER = [
  { id: "poker-v3", dag: 12, om: (S) => !!S.gjort.poker, fran: "Kort & Klöver", amne: "Ett klagomål", text: "En spelare har anmält att någon vid ert bord bluffar. Vi har utrett saken grundligt. Det är så spelet går till.", bara: true },
  { id: "poker-v4", dag: 18, om: (S) => !!S.gjort.poker, fran: "Kort & Klöver", amne: "Ny vid bordet", text: "Annas sambo Per har tagit hennes plats. Han skulle bara se vart pengarna tog vägen. Han har varit här sedan i lördags.", bara: true },
  { id: "poker-v5", dag: 23, om: (S) => S.gjort.poker < 0, fran: "Kort & Klöver", amne: "Din rådgivare har slutat", text: "Vi har tyvärr fått avsluta samarbetet med din rådgivare. Det visade sig att den också spelade. Det var den du förlorade mot.", bara: true },
  { id: "poker-v6", dag: 26, om: (S) => !!S.gjort.poker, fran: "Kort & Klöver", amne: "En ledig stol", text: "Kvartalet kommer inte tillbaka. På stolen sitter nu någon som kallar sig Revisorn. Den satsar aldrig. Den ber bara att få se korten.", bara: true },
];

// ---------- 5. Kvällarna och rapporterna ----------
const KVALL_FLER = {
  natt: ["Klockan 24. Larmet gick när du lämnade huset. Det var ovant vid det.", "Du gick hem när nästa dag hade börjat. Rent tekniskt var du tidig.", "Klockan 24. Chauffören på nattbussen undrade om du var ledig i går.", "Midnatt. Någon hade diskat din kopp. Du trodde att du var ensam.", "Klockan 24. Mamma har skrivit god natt. Det var för tre timmar sedan."],
  obesvarat: ["Några olästa mejl är nu så gamla att de räknas som beslut.", "Någon ställde samma fråga igen, med fler på kopia.", "Ett av mejlen började ”Jag vill inte tjata”. Det var det tredje från samma person.", "Du svarade inte. Vidar svarade åt dig, i korridoren.", "En sak löste sig av sig själv. Avsändaren gav upp."],
  hjalp: ["Kollegan fick beröm för det du gjorde. Du fick en tumme upp.", "Du hjälpte en. Den har redan tipsat två till.", "Du visade hur lätt det var. Det var ett misstag. Nu tror de att det är lätt.", "Någon sa tack och verkade mena det. Du tänkte på det hela vägen ner i trappan.", "Du kan mer i dag än i går. Det står ingenstans, men någon såg det."],
  jonas: ["Jonas gjorde allt du bad om. Även det du sa på skoj.", "Det finns en ny flik i pärmen. Den har din färg.", "Jonas ringde hem och sa att han blir sen. Han lät stolt.", "Ingen visste vem som var ansvarig. Jonas skrev dit ditt namn så länge.", "Ni delade på arbetet. Jonas tog sin halva och din."],
  latsas: ["Alla rutor är ibockade. En bock ser likadan ut vad man än har gjort.", "Du var klar före lunch. I morgon vill någon veta hur du bar dig åt.", "Du hade noll saker kvar. Det var husets bästa siffra i dag.", "En av de klara sakerna har redan fått en följdfråga.", "Ingen märkte något. Det var nästan det obehagligaste."],
  skjut: ["Det som var bråttom i morse är försenat nu. Då är det inte bråttom längre.", "Allt ligger kvar. I morgon ligger det överst.", "Du gjorde en lista på det du inte hann. Den hann du.", "Du flyttade allt till i morgon. I morgon har redan ett möte om det.", "Du sa ”det tar jag i morgon” så många gånger att någon bokade in det."],
  tomt: ["Allt var klart klockan fem. Du satt kvar tills någon annan gick först.", "Inget brann. Du gick ett varv för att vara säker.", "Du hann med allt. Det kommer att rättas till i morgon.", "Du gick hem i dagsljus och kände inte igen vägen.", "Ingen hörde av sig efter klockan fyra. Du kontrollerade att telefonen fungerade."],
};
const RAPPORTER_FLER = {
  11: { namn: "Rapport_RIKTIG_använd_denna", saknas: 3 },
  13: { namn: "Rapport_RIKTIG_nej_DENNA", saknas: 4 },
  16: { namn: "Rapport_ny_chef_samma_siffror", saknas: 5 },
  18: { namn: "Rapport_SLUTGILTIG_3_av_5", saknas: 5 },
  21: { namn: "Framtidsrapport_öppna_ej_vid_fika", saknas: 6 },
  23: { namn: "Rapport_snälla_stäm_den_här_gången", saknas: 7 },
  26: { namn: "Rapport_för_dem_som_är_kvar", saknas: 8 },
  28: { namn: "Rapport_granskad_RÖR_INGET_utom_B5", saknas: 9 },
};
