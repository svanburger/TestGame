// =====================================================================
//  VECKA 1 OCH 2 – mejlen dag 1–10, det som kommer tillbaka, scener,
//  Pernillas onboardinglista och ögonblicken för hela spelet (dag 1–30).
//  POST ersätter MEJL i manus.js. Format och ton: VARLDEN.md.
//  Mejlen läses upp av avsändaren: skriv dem så att de låter bra högt.
// =====================================================================
Object.assign(SIGNATUR, {
  "Rolf, Tallbackens Kök": ["Hälsningar", "Kund sedan i mars, tror vi"],
  "Kent, din fadder": ["Hör av dig när som helst!", "Fadder"],
  "Brf Utsikten": ["Styrelsen", "Elva lägenheter, en tvättstuga"],
  "Patrik, Berits son": ["Hälsa din mamma", "Inköp, Norrby Bygghandel"],
  "Region Mellan, Upphandling": ["Detta mejl kan inte besvaras muntligt", "Diarienummer följer"],
  "Carina, rekryterare": ["Diskret", "Jag ringer aldrig på kontorstid"],
  "Okänd avsändare": ["Hej då", ""],
});

// ---------- mejlen ----------
Object.assign(POST, {
  1: [
    { id: "dima-valkommen", fran: "Dima N.", amne: "Välkommen", text: "Välkommen. Jag sitter längst in. Det är inget du behöver komma ihåg.", bara: true },
    { id: "losenord-1", fran: "Tommy, IT", amne: "Byt lösenord", text: "Ditt lösenord är för gammalt. Det nya får inte likna något du kan komma ihåg.", val: [
      { k: "Skriv upp det på en lapp", s: "Klart! Jag har skrivit upp det på en lapp, så att jag inte glömmer.", e: { E: 2 }, sen: [4, "v12-lappen"], efter: "Lappen sitter under tangentbordet. Där satt redan tre." },
      { k: "Be Tommy välja åt dig", s: "Kan du välja ett åt mig? Då är vi två som minns det.", e: { E: -1 }, r: { it: 1 }, sen: [9, "v12-tommy-vet"], efter: "Tommy valde ett. Han skrev att det var det roligaste han hade gjort i dag." } ] },
    { id: "enkat-1", fran: "Pernilla, HR", amne: "Enkät: Trivs du?", text: "Enkäten är anonym. Du är den enda som inte har svarat.", val: [
      { k: "Jag trivs jättebra", s: "Nu har jag svarat. Det är jag som är nöjd.", e: { F: 2, E: -2 }, efter: "Hon tackade för ärligheten. Enkäten hade stängt tio minuter tidigare." },
      { k: "Lite vilset än så länge", s: "Nu har jag svarat. Jag skrev att det känns lite vilset. Anonymt, alltså.", e: { E: 4 }, f: { v1_enkat: "vilsen" }, sen: [6, "v12-enkat"], efter: "Pernilla svarade: Tack! Vi vet inte vem du är." } ] },
    { id: "mamma-1", fran: "Mamma", amne: "Första dagen!", text: "Hur gick det? Vad är det du ska göra där egentligen? Jag mötte Berit i trappan och hon undrade.", val: [
      { k: "Jag säljer licenser", s: "Jag säljer licenser, mamma.", e: { E: 2 }, efter: "Mamma svarade: Till vad?" },
      { k: "Jag är Account Executive", s: "Jag är Account Executive.", e: { L: 2 }, r: { mamma: 1 }, f: { v1_mamma: "titel" }, sen: [7, "v12-trappan"], efter: "Mamma bad dig bokstavera det." } ] },
    { id: "chefen-vem", fran: "Chefen", amne: "Välkommen ombord!", text: "Jag har hört så mycket gott om dig! Skicka gärna några rader om vem du är. Så att jag vet vem jag har hört det om.", val: [
      { k: "Skriv som en vinnare", s: "Jag är snabb, hungrig och ser möjligheter överallt. Lite som du, har jag förstått.", e: { F: 3, L: 3 }, r: { chef: 1 }, efter: "Han svarade med tre rader om sig själv." },
      { k: "Skriv det som det är", s: "Jag är den nya säljaren. Det var du som anställde mig.", e: { F: -1, L: -2 }, efter: "Han svarade: Just det! Bra beslut av mig." } ] },
    { id: "vidar-koppen", fran: "Vidar", amne: "Koppen", text: "Din företrädares kaffekopp står kvar i skåpet. Ingen har velat flytta den. Du får ta den om du vill. Jag hade inte gjort det.", val: [
      { k: "Ta koppen", s: "Då tar jag den. Någon måste ju.", e: { E: 3 }, f: { v1_kopp: "tog" }, sen: [5, "v12-koppen"], efter: "Tre personer tittade på koppen när du gick förbi. Ingen sa något." },
      { k: "Låt den stå", s: "Den får stå. Jag dricker ur en pappmugg så länge.", e: { E: -2 }, r: { vidar: 1 }, f: { v1_kopp: "lat" }, efter: "Klokt, skrev Vidar. Det sa jag till de andra också." } ] },
    { id: "fanny-passion", fran: "Fanny, Marknad", amne: "Vad brinner du för?", text: "Vi ska berätta för världen att du har börjat! Vad brinner du för? Vi har redan skrivit hållbarhet. Men det går att byta till innovation!", val: [
      { k: "Hållbarhet blir bra", s: "Hållbarhet låter bra. Det har alltid varit viktigt för mig, från och med nu.", e: { F: 2, L: 2 }, r: { marknad: 1 }, sen: [8, "v12-hallbar"], efter: "Inlägget fick 41 hjärtan. Fyrtio av dem är Fannys." },
      { k: "Skriv att jag är ny", s: "Skriv bara att jag är ny och att jag lär mig.", e: { F: -1, L: -2, E: 2 }, efter: "Fanny skrev att du brinner för lärande." } ] },
  ],
  2: [
    { id: "hyran-1", fran: "Hyresvärden", amne: "Hyran", text: "Hyran dras på fredag nästa vecka. Det du har på kontot räcker inte. Bara så att du vet.", bara: true },
    { id: "presentation", fran: "Dima N.", amne: "Kund om tio minuter", text: "Jag har en kund om tio minuter. De vill veta priset. Vilken presentation är det vi kör? Jag har bara varit här i 14 år.", hjalp: "presentation" },
    { id: "padel-1", fran: "Niklas", amne: "Padel med chefen", text: "Vi blev fyra ändå. Men kan du boka banan?", val: [
      { k: "Boka banan", s: "Bokat! Hälsa chefen.", e: { K: -180, F: 1 }, r: { bastisen: 1 }, f: { v1_padel: "bokade" }, efter: "Du fick en bekräftelse. Du fick också fakturan." },
      { k: "Säg att du gärna hoppar in", s: "Gärna! Och säg till om någon får förhinder. Jag har en racket hemma.", e: { E: -2, L: 2 }, f: { v1_padel: "racket" }, sen: [5, "v12-inhopp"], efter: "Du har ingen racket hemma." },
      { k: "Säg att du har kunder", s: "Jag hinner tyvärr inte. Jag har kunder.", e: { E: 2 }, r: { bastisen: -1 }, f: { v1_padel: "nej" }, efter: "Niklas svarade: Redan? Han menade det." } ] },
    { id: "stolen", fran: "Gunnar, Ekonomi", amne: "Din stol", text: "Stolen du sitter på är utskriven på din företrädare. Den ska lämnas tillbaka, eller lösas ut för 260 kronor. Hur vill du göra?", val: [
      { k: "Lös ut stolen", s: "Jag löser ut den. Jag har precis hittat spaken.", e: { K: -260, E: 4 }, f: { v1_stol: "kopt" }, sen: [12, "v12-stolen"], efter: "Du fick ett kvitto. Det var mycket noga ifyllt." },
      { k: "Lämna tillbaka den", s: "Då lämnar jag tillbaka den. Jag hittar säkert något annat att sitta på.", e: { E: -6 }, r: { ekonomi: 1 }, f: { v1_stol: "lamnad" }, efter: "Gunnar hämtade den efter fyra minuter. Du sitter på en pall från köket." } ] },
    { id: "rolf-1", fran: "Rolf, Tallbackens Kök", amne: "Åtta licenser", text: "Hej! Vi köpte åtta licenser av din företrädare i mars. De har inte kommit än. Är det du som är den personen nu?", val: [
      { k: "Ja, jag ordnar det", s: "Ja, det är jag nu. Jag ordnar det.", e: { E: -7, F: 2 }, f: { v1_rolf: "lovade" }, sen: [4, "v12-rolf-kom"], efter: "Du hittade beställningen i en mapp som heter Klart." },
      { k: "Det var före min tid", s: "Det där var tyvärr före min tid. Jag skickar det vidare till rätt person.", e: { E: 1 }, f: { v1_rolf: "vidare" }, sen: [5, "v12-rolf-vidare"], efter: "Du skickade det vidare. Du är inte helt säker på till vem." } ] },
    { id: "leila-last", fran: "Leila, Juridik", amne: "Ditt anställningsavtal", text: "Du har skrivit under. Fint! Har du läst det också? Jag frågar alla. Alla säger ja. Sedan ställer jag en följdfråga.", val: [
      { k: "Ja, självklart", s: "Självklart. Mycket välskrivet.", e: { L: 3 }, efter: "Leila svarade: Tack. Vad tyckte du om paragraf 14?" },
      { k: "Nej. Vad står det?", s: "Nej. Vad borde jag ha läst?", e: { F: -1, L: -2 }, r: { juridik: 1 }, sen: [6, "v12-paragraf"], efter: "Leila satte en stjärna på mejlet. Hon återkommer." } ] },
    { id: "fadder", fran: "Pernilla, HR", amne: "Din fadder", text: "Alla nya får en fadder! Din heter Kent. Han slutade i fredags, men han är fantastisk. Vill du behålla honom?", val: [
      { k: "Behåll Kent", s: "Gärna! Jag ser fram emot att lära känna Kent.", e: { E: 1 }, r: { pernilla: 1 }, sen: [5, "v12-kent"], efter: "Han är inbokad varje onsdag. Han kan inte komma in i huset." },
      { k: "Be om någon som är kvar", s: "Finns det någon som jobbar här?", e: { E: -4, F: 1 }, r: { jonas: 1, pernilla: -1 }, efter: "Du fick någon som heter Jonas. Han hade redan gjort ett schema." } ] },
  ],
  3: [
    { id: "kort-klover-1", fran: "Kort & Klöver", amne: "Räcker inte lönen?", text: "Spela poker hos oss! Du är redan inloggad. Din företrädare glömde logga ut.", bara: true },
    { id: "kvitto", fran: "Gunnar, Ekonomi", amne: "Kvitto saknas", text: "Vi saknar ett kvitto på 12 kronor. Vi har haft tre möten om det. Köpet är från före din tid. Men det är ditt skrivbord.", val: [
      { k: "Betala de 12 kronorna själv", s: "Kan jag få betala de 12 kronorna själv?", e: { K: -12, E: 2 }, f: { kvitto: "betalt" }, sen: [5, "v12-kvitto-betalt"], efter: "Gunnar bokade ett fjärde möte om hur det ska bokföras." },
      { k: "Skicka ett kvitto som ser rätt ut", s: "Här är det! Det låg i en jackficka.", e: { F: 3, L: 4 }, f: { kvitto: "bluff" }, sen: [5, "v12-kvitto-bluff"], efter: "Tack, skrev Gunnar. Han skrev inte vad han tackade för." },
      { k: "Säg att kvittot inte finns", s: "Det finns inget kvitto. Och jag vet inte vad som köptes.", e: { F: -3, L: -2 }, r: { ekonomi: 1 }, f: { kvitto: "arligt" }, sen: [4, "v12-kvitto-arligt"], efter: "Gunnar läste mejlet två gånger. Det syns i systemet." } ],
      tyst: { e: { F: -3 }, efter: "Gunnar noterade att frågan är ställd. Klockslaget också." } },
    { id: "vidar-jonas", fran: "Vidar", amne: "Jonas", text: "Jag säger inget om Jonas. Men fråga mig gärna.", val: [
      { k: "Fråga om Jonas", s: "Vad är det med Jonas?", e: { E: -1 }, r: { vidar: 1 }, sen: [3, "v12-jonas-sidor"], efter: "Vidar skrev: Inget. Men intressant att du undrar." },
      { k: "Låt bli att fråga", s: "Tack, men jag frågar hellre Jonas själv.", e: { F: 1 }, r: { vidar: -1, jonas: 1 }, efter: "Vidar hälsade Jonas att du tänkte fråga honom något." } ] },
    { id: "affar", fran: "Niklas", amne: "Jag har sålt! Var är knappen?", text: "Hagby Rör tar tre licenser för 900 kronor styck. De har skrivit på! Hur lägger man in det i systemet? Jag har börjat lite själv.", hjalp: "affar" },
    { id: "mamma-datorn", fran: "Mamma", amne: "Berits son", text: "Berits son har fått fel på datorn. Jag sa att du jobbar med sådant. Kan du ringa honom i kväll? Han är 34.", val: [
      { k: "Ring honom i kväll", s: "Jag ringer honom i kväll. Men säg till Berit att det är en engångsgrej.", e: { E: -7 }, r: { mamma: 1 }, f: { v1_berit: "hjalpte" }, sen: [5, "v12-patrik"], efter: "Sladden satt inte i. Ni kom överens om att kalla det ett kabelfel." },
      { k: "Jag jobbar inte med datorer", s: "Mamma, jag jobbar inte med datorer.", e: { E: 2 }, r: { mamma: -1 }, efter: "Mamma svarade: Men du sitter ju vid en." } ] },
    { id: "tommy-inloggad", fran: "Tommy, IT", amne: "Vem är inne?", text: "Din företrädare är inloggad från din dator. Det har pågått sedan i måndags. Är det du? Jag kan stänga kontot.", val: [
      { k: "Det är jag. Låt det vara öppet", s: "Det är jag. Låt det vara öppet, är du snäll. Jag hittar saker där.", e: { E: 3, L: 2 }, r: { it: 1 }, f: { v1_konto: "oppet" }, sen: [12, "v12-overtid"], efter: "Tommy skrev: Då har jag inte frågat." },
      { k: "Stäng kontot", s: "Stäng det. Jag vill helst vara mig själv.", e: { E: -3, F: 1 }, f: { v1_konto: "stangt" }, sen: [4, "v12-forradet"], efter: "Kontot stängdes. Någonstans i huset slutade en lampa lysa." } ] },
    { id: "lunchlotteriet", fran: "Pernilla, HR", amne: "Lunchlotteriet", text: "I Lunchlotteriet äter man med någon man inte känner! Du blev lottad till dig själv. Systemet är nytt.", val: [
      { k: "Ät lunch själv", s: "Så spännande! Jag bokar bord för en.", e: { E: 6, F: -1 }, efter: "Pernilla bad om en utvärdering från båda." },
      { k: "Be om en ny lottning", s: "Kan man få lotta om? Vi känner redan varandra.", e: { E: -2 }, r: { dimman: 1 }, efter: "Det blev Dima N. Ni åt under tystnad. Du har haft sämre luncher." } ] },
  ],
  4: [
    { id: "synk", fran: "Dima N.", amne: "Re: Re: Re: Synk", text: "Enligt överenskommelse. Återkommer.", val: [
      { k: "Svara likadant", s: "Noterat. Enligt överenskommelse.", e: { E: 2 }, r: { dimman: 1 }, efter: "Tre personer på kopia tackade för tydligheten." },
      { k: "Fråga vad ni har kommit överens om", s: "Förlåt, vad är det vi har kommit överens om?", e: { F: -2 }, sen: [3, "v12-synk"], efter: "Det blev tyst i tråden. Den har inte varit tyst på länge." } ] },
    { id: "pris", fran: "Vidar", amne: "Vad kostar vi?", text: "Min kund vill ha 40 licenser och undrar vad det blir styck. Jag har en bild om det. Den har jag visat i sju år, men ingen har frågat vad den betyder.", hjalp: "pris" },
    { id: "chefen-presentation", fran: "Chefen", amne: "Snabb fråga", text: "Kan du göra en presentation av det du ska göra i stället för presentationen? Tack på förhand. Och i efterhand.", val: [
      { k: "Gör den", s: "Absolut! Jag skickar en agenda för presentationen om presentationen.", e: { F: 3, E: -7, L: 2 }, r: { chef: 1 }, efter: "Han öppnade den i mobilen. I elva sekunder." },
      { k: "Fråga vad den ska användas till", s: "Gärna! Vem ska se den, och vad ska de bestämma?", e: { F: -2, E: 2 }, sen: [2, "v12-bra-fraga"], efter: "Han svarade med en tumme. Du vet inte åt vilket håll den var tänkt." } ] },
    { id: "sekretess", fran: "Leila, Juridik", amne: "Sekretess, eftermiddagens möte", text: "Kan du skriva under det här sekretessavtalet? Det gäller ett möte i eftermiddag. Jag får inte säga vilket. Du ska inte vara med.", val: [
      { k: "Skriv under", s: "Underskrivet. Lycka till med det jag inte vet om.", e: { F: 2, E: -2 }, f: { v1_sekretess: "skrev" }, efter: "Du har nu lovat att inte berätta något du inte har hört." },
      { k: "Fråga vad du lovar", s: "Vad är det jag lovar att hålla tyst om? Svara gärna skriftligt.", e: { F: -2 }, r: { juridik: 1 }, f: { v1_sekretess: "fragade" }, sen: [8, "v12-sekretess"], efter: "Leila svarade: Bra. Jag hade inte heller skrivit under." } ] },
    { id: "utsikten-1", fran: "Brf Utsikten", amne: "Er offert", text: "Vi har fått er offert på 200 licenser. Vi är elva lägenheter. Styrelsen är positiv. Vad är en licens?", val: [
      { k: "Den är som en nyckel. Ni får elva", s: "Tänk på den som en nyckel. Jag ändrar till elva.", e: { F: 4, K: 220, L: 3 }, f: { v1_utsikten: "salde" }, sen: [6, "v12-nycklar"], efter: "De skrev på samma dag. En av dem frågade om nyckelringar." },
      { k: "Ni behöver nog ingen", s: "Det är rätten att använda ett säljsystem. Jag tror inte att ni behöver det.", e: { F: -2, L: -2, E: 3 }, f: { v1_utsikten: "arlig" }, sen: [9, "v12-utsikten-tips"], efter: "De tackade. Ordföranden tyckte att det var synd, för det lät dyrt." } ] },
    { id: "presenten", fran: "Niklas", amne: "Present till chefen", text: "Vi samlar in till chefens födelsedag! Alla lägger 200. Han fyller inte år, men han blir så glad.", val: [
      { k: "Lägg 200", s: "Vad roligt! Jag är med. Hur gammal blir han inte?", e: { K: -200, F: 2 }, r: { bastisen: 1, chef: 1 }, f: { v1_present: 200 }, efter: "Niklas skrev upp dig på kortet. Ditt namn blev nästan rätt." },
      { k: "Lägg 50", s: "Jag är med! Jag la 50 så länge.", e: { K: -50 }, f: { v1_present: 50 }, sen: [3, "v12-kortet"], efter: "Niklas skrev: Allt hjälper! Och så skrev han upp det." },
      { k: "Avstå", s: "Jag avstår den här gången. Men jag sjunger gärna.", e: { F: -2, E: 1 }, r: { stjarnan: 1, bastisen: -1 }, efter: "Sassa hade inte heller lagt något. Hon nickade åt dig vid skrivaren." } ] },
  ],
  5: [
    { id: "aw", fran: "Pernilla, HR", amne: "Afterwork klockan fem!", text: "Det är helt frivilligt! Vi tar närvaro, så att ingen ska känna sig bortglömd.", val: [
      { k: "Gå dit", s: "Klart att jag kommer! Ska man ta med något?", e: { E: -7, F: 2, K: -140 }, r: { pernilla: 1 }, f: { v1_aw: "gick" }, efter: "Du pratade med Vidar i två timmar. Han fick reda på mer än du." },
      { k: "Gå hem", s: "Jag måste tyvärr hem i dag. Ha så roligt!", e: { E: 8 }, f: { v1_aw: "hem" }, sen: [3, "v12-narvaro"], efter: "Hon svarade: Vad skönt att du lyssnar på dig själv. Jag noterar det." } ] },
    { id: "mappen-agare", fran: "Tommy, IT", amne: "Mapp utan ägare", text: "Jag rensar i kväll. Din företrädares mapp har ingen ägare. Vill du bli ägare? Det är bara en ruta man kryssar i.", val: [
      { k: "Ja, sätt mig som ägare", s: "Sätt mig. Då försvinner den inte.", e: { E: -1, F: 1 }, r: { it: 1 }, f: { v1_mapp: "agare" }, sen: [9, "v12-mappen"], efter: "Mappen är din. Du är nu ansvarig för filer från 2016." },
      { k: "Nej, men låt den ligga", s: "Nej tack. Men låt den gärna ligga kvar.", e: { L: 1 }, f: { v1_mapp: "ingen" }, efter: "Tommy skrev: Så gjorde den förra också." } ] },
    { id: "vidar-chefen", fran: "Vidar", amne: "Mellan oss", text: "En vecka nu. Vad tycker du om chefen? Helt ärligt. Det stannar här.", val: [
      { k: "Säg som det är", s: "Han vet inte vad jag heter. Jag har börjat vända mig om när någon säger superstjärna.", e: { E: 6 }, r: { vidar: 1 }, f: { litade_vidar: 1 }, sen: [6, "v12-superstjarna"], efter: "Vidar skrev: Tack för förtroendet. Han skrev det snabbt." },
      { k: "Säg något snällt", s: "Inspirerande! Jag lär mig något nytt varje dag.", e: { E: -2, F: 1 }, efter: "Vidar svarade: Precis så skrev den förra. Ordagrant." } ] },
    { id: "nykomling", fran: "Fanny, Marknad", amne: "Veckans nykomling!", text: "Du är nominerad till Veckans nykomling! Du är den enda nykomlingen. Men vi har ändå en jury!", val: [
      { k: "Ställ upp", s: "Vilken ära! Hälsa juryn.", e: { F: 2, L: 2, E: -2 }, r: { marknad: 1 }, sen: [4, "v12-nykomling"], efter: "Du vann. Två i juryn reserverade sig." },
      { k: "Tacka nej", s: "Tack, men ge det till någon som har gjort något.", e: { E: 2, F: -1 }, r: { stjarnan: 1 }, efter: "Priset gick till kaffemaskinen. Valet var populärt." } ] },
  ],
  6: [
    { id: "farre-moten", fran: "Niklas", amne: "Färre möten", text: "Chefen vill att vi drar ner på antalet möten. Jag har bokat en tid för det. Varje tisdag.", val: [
      { k: "Tacka ja", s: "Bra initiativ! Jag är med på alla.", e: { E: -5, F: 1 }, r: { bastisen: 1 }, efter: "Första mötet slutade med att ni bokade ett till." },
      { k: "Säg att du har ett annat möte", s: "Bra initiativ! Jag har tyvärr ett möte då.", e: { E: 3, L: 1 }, sen: [2, "v12-tisdagar"], efter: "Niklas skrev: Varje tisdag? Oj." } ] },
    { id: "ark", fran: "Sassa", amne: "En siffra är fel", text: "En summa i arket är fel. Jag vet vilken. Jag vill se om någon annan ser det.", hjalp: "ark" },
    { id: "kundcase", fran: "Fanny, Marknad", amne: "Kundcase Nordvik!", text: "Vi vill filma en nöjd kund! Har du någon?", val: [
      { k: "Kunden är kameraskygg", s: "Kunden är väldigt nöjd, men kameraskygg.", e: { F: 2, L: 5 }, r: { marknad: 1 }, f: { v2_kundcase: "skygg" }, sen: [2, "v12-skadespelare"], efter: "Fanny svarade med fyra hjärtan och en budget." },
      { k: "Det finns ingen nöjd kund än", s: "Vänta med den. Det finns ingen nöjd kund än.", e: { F: -3, L: -5 }, r: { marknad: -1 }, f: { v2_kundcase: "sann" }, efter: "Hon skrev: Jag älskar ordet ”än”. Det går att bygga något på det." } ] },
    { id: "losenord-2", fran: "Tommy, IT", amne: "Byt lösenord", text: "Ditt nya lösenord är för nytt.", val: [
      { k: "Ta tillbaka det gamla", s: "Då tar jag det gamla så länge.", e: { E: -2 }, efter: "Det gamla har hunnit bli för gammalt. Systemet nämnde det." },
      { k: "Be om ett undantag", s: "Kan du undanta mig från regeln? Jag säger det inte till någon.", e: { E: 4, L: 2 }, r: { it: 1 }, f: { v2_undantag: 1 }, sen: [11, "v12-undantag"], efter: "Tommy la dig i en egen grupp. Den har en medlem." } ] },
    { id: "tartan", fran: "Pernilla, HR", amne: "Tårtan", om: (S) => S.gjort.v1 !== "lagst", text: "Det blev så mycket tårta över! Det står ett namn på den. Det är inte ditt, men den är till dig. Vad vill du göra med den?", val: [
      { k: "Bjud hela kontoret", s: "Alla ska ha! Jag går runt med den.", e: { E: -4, F: 2 }, r: { jonas: 1 }, efter: "Alla tog en bit och grattade. Nu är det svårare att ta tillbaka." },
      { k: "Ta hem den", s: "Jag tar hem den. Det blir middag i två dagar.", e: { E: 5, K: 120 }, r: { vidar: -1 }, efter: "Någon såg dig bära ut en hel tårta. Det var Vidar." } ] },
    { id: "utvecklingsplan", fran: "Pernilla, HR", amne: "Din utveckling", om: (S) => S.gjort.v1 === "lagst", text: "Du hade lägst siffra i fredags. Det ser jag som en styrka! Vill du ha en plan för det?", val: [
      { k: "Ja, gärna en plan", s: "Gärna. Vad brukar stå i en sådan?", e: { F: 2, E: -5 }, r: { pernilla: 1 }, efter: "Det stod: Högre siffra. Datumet var redan ifyllt." },
      { k: "Min siffra var närmast sanningen", s: "Tack, men min siffra var den som låg närmast verkligheten.", e: { F: -2, L: -3 }, r: { stjarnan: 1 }, efter: "Pernilla skrev upp verkligheten som ett utvecklingsområde." } ] },
    { id: "forskott", fran: "Gunnar, Ekonomi", amne: "Provision, Nordvik", om: (S) => S.gjort.v1 !== "noll", text: "Du kan få 900 kronor i förskott på provisionen för Nordvik. Det enda som krävs är att affären finns. Kryssa i rutan.", val: [
      { k: "Kryssa i rutan", s: "Tack, det kommer lägligt. Rutan är ikryssad.", e: { K: 900, L: 6 }, f: { v2_forskott: 1 }, sen: [5, "v12-forskott"], efter: "Pengarna kom samma eftermiddag. Snabbare än något annat här." },
      { k: "Vänta tills kunden har betalat", s: "Jag väntar hellre tills kunden har betalat.", e: { E: -2, L: -1 }, r: { ekonomi: 1 }, efter: "Gunnar skrev: Det var ett ovanligt svar. Han la det i en egen mapp." } ] },
  ],
  7: [
    { id: "dima-tips", fran: "Dima N.", amne: "Tips", text: "Svara aldrig först. Då är det ditt.", bara: true },
    { id: "inloggning", fran: "Dima N.", amne: "Kommer inte in", text: "Jag kommer inte in i säljsystemet. Jag har inte behövt det förut. Vad ska jag ha för lösenord?", hjalp: "inloggning" },
    { id: "padel-2", fran: "Niklas", amne: "Padel igen", om: (S) => S.gjort.v1_padel === "bokade", text: "Du bokade fel bana. Chefen skrattade. Inte åt banan.", val: [
      { k: "Boka om till rätt sida", s: "Oj! Jag bokar om. Vilken sida brukar chefen vinna på?", e: { K: -180, F: 2 }, r: { chef: 1, bastisen: 1 }, f: { v1_padel: "bokar" }, efter: "Det är numera du som bokar banan. Det stod i mötesanteckningarna." },
      { k: "Låt dem lösa det", s: "Den var billigast. Ni kan säkert boka om den själva.", e: { E: 3, F: -2 }, r: { chef: -1 }, efter: "Niklas bokade själv. Det blev två banor, i två städer." } ] },
    { id: "omorg-schema", fran: "Ledningen", amne: "Omorganisation", text: "Alla behåller sina jobb men får andras arbetsuppgifter. Kan du rita schemat?", val: [
      { k: "Rita pilarna uppåt", s: "Här är ett första utkast. Alla pilar pekar uppåt.", e: { F: 4, L: 3, E: -3 }, f: { v2_schema: "uppat" }, sen: [10, "v12-pilar"], efter: "Ledningen kallade det modigt. De har bett om det i större format." },
      { k: "Rita det som det faktiskt är", s: "Här är schemat. Fyra rutor rapporterar till varandra i en ring. Jag har dubbelkollat.", e: { F: -2, L: -4, E: -4 }, f: { v2_schema: "sant" }, sen: [8, "v12-schemat"], efter: "Ingen svarade. Filen har öppnats sexton gånger." } ] },
    { id: "mamma-fast", fran: "Mamma", amne: "En fråga bara", text: "Berits son fick fast anställning efter sex månader. När får du det? Jag frågar inte för min egen skull.", val: [
      { k: "Det är mycket på gång", s: "Snart, mamma. Det är mycket på gång.", e: { L: 2 }, r: { mamma: 1 }, f: { v2_mamma: "pagang" }, efter: "Mamma svarade: Vad bra! Vad då?" },
      { k: "Jag vet inte", s: "Jag vet faktiskt inte. Jag vet inte ens vem man frågar.", e: { E: 5 }, f: { v2_mamma: "vetinte" }, efter: "Mamma skrev tre meddelanden och tog bort två. Det sista var ett hjärta." } ] },
    { id: "region-1", fran: "Region Mellan, Upphandling", amne: "Inbjudan att lämna anbud", text: "Vi ska köpa in något. Fyll i de 186 frågorna senast i dag. Fråga ett. Är ni ett bolag? Motivera.", val: [
      { k: "Fyll i alla 186", s: "Bifogat, komplett ifyllt. På fråga ett har vi svarat ja, med en bilaga.", e: { E: -8, F: 2 }, f: { v2_region: "fyllde" }, sen: [6, "v12-region-vidare"], efter: "Fråga 97 var densamma som fråga 12. Du svarade olika." },
      { k: "Skicka produktbladet", s: "Hej! Allt ni behöver veta finns i vårt produktblad.", e: { E: 1 }, f: { v2_region: "blad" }, sen: [5, "v12-region-blad"], efter: "Produktbladet är diariefört och ska sparas i sjuttio år." } ] },
    { id: "lonelistan", fran: "Vidar", amne: "Råkade se", text: "Jag råkade se en lönelista. Den låg framme. I en låda. Vill du veta var du ligger? Annars har jag inte sagt något.", val: [
      { k: "Ja, berätta", s: "Ja. Var ligger jag?", e: { E: -5 }, r: { vidar: 1 }, f: { v2_lonelista: 1 }, sen: [7, "v12-lonelistan"], efter: "Du ligger näst sist. Sist ligger en rad utan namn." },
      { k: "Nej tack", s: "Nej tack. Jag har det bra som det är.", e: { E: 1 }, efter: "Vidar skrev: Klokt. Då slipper du bli ledsen." } ] },
  ],
  8: [
    { id: "aterhamtning", fran: "Pernilla, HR", amne: "Återhämtning", text: "Du har missat din återhämtning. Fyll i varför.", val: [
      { k: "Jag tar igen den i helgen", s: "Jag hann inte. Jag tar igen den i helgen.", e: { F: 2, E: -4 }, efter: "Lördag klockan åtta är nu markerad som vila. Den har en agenda." },
      { k: "Be om en tid på arbetstid", s: "Kan vi ta den en tisdag klockan tio i stället?", e: { E: 7, F: -3 }, efter: "Hon skrev: Så fint att du vågar fråga. Hon skrev inte ja." } ] },
    { id: "rabatt", fran: "Niklas", amne: "Hur billiga får vi vara?", text: "Kunden vill ha tio licenser men tycker att 750 kronor är för dyrt. Hur lågt får jag gå? Jag tänkte gratis, så att de känner sig välkomna.", hjalp: "rabatt" },
    { id: "sassa-befordran", fran: "Sassa", amne: "Befordran", text: "Jag bad om att bli befordrad. De sa att jag är för viktig.", bara: true },
    { id: "avtalet", fran: "Leila, Juridik", amne: "Avtalet", text: "Vi hittar inte avtalet med Nordvik. Vi antar att felet är vårt?", val: [
      { k: "Avtalet är muntligt", s: "Avtalet är muntligt. Än så länge mest från vår sida.", e: { L: 3 }, r: { juridik: 1 }, efter: "Leila svarade med ett enda ord: Ha." },
      { k: "Det finns inget. Skriv ner att jag sa det", s: "Det finns inget avtal. Kan du skriva ner att jag har sagt det, med datum?", e: { F: -3, L: -5 }, r: { juridik: 1 }, f: { skriftligt: 1 }, efter: "Du fick en halv sida, underskriven. Hon bad dig spara den hemma." },
      { k: "Ja, felet är nog ert", s: "Det låter rimligt. Leta i lugn och ro.", e: { F: 2, E: 2 }, r: { juridik: -1 }, sen: [3, "v12-letat"], efter: "Leila gick ner till arkivet. Hon tog med sig smörgåsar." } ] },
    { id: "carina-1", fran: "Carina, rekryterare", amne: "Konfidentiellt", text: "Din profil är precis vad min kund söker. Jag får inte säga vilka de är. Men du kan ta trapporna. Ska vi ses?", val: [
      { k: "Träffa henne", s: "Gärna en kaffe. Inte i huset.", e: { E: 3, L: 2 }, f: { v2_carina: "traffade" }, sen: [5, "v12-carina"], efter: "Ni sågs på ett kafé. Tre andra från kontoret satt där. Ingen hälsade." },
      { k: "Tacka nej", s: "Tack, men jag har precis börjat.", e: { F: 1 }, f: { v2_carina: "nej" }, efter: "Hon svarade: Det är då man är som mest värd." } ] },
    { id: "jonas-parmen", fran: "Jonas", amne: "En pärm till dig!", text: "Jag har börjat skriva ut alla mejl du skickar och sätta in dem i en pärm! Så att du slipper leta! Är det okej?", val: [
      { k: "Tack, vad praktiskt", s: "Vad omtänksamt! Tack, Jonas.", e: { E: 2 }, r: { jonas: 1 }, f: { v2_parm: "ja" }, efter: "Han har köpt flikar. En av dem heter Nordvik." },
      { k: "Be honom sluta", s: "Snällt tänkt, men sluta gärna med det.", e: { E: -1 }, r: { jonas: -1 }, f: { v2_parm: "nej" }, efter: "Jonas svarade: Absolut! Han satte in det mejlet också." } ] },
    { id: "kameran", fran: "Tommy, IT", amne: "Din kamera", text: "Din kamera har varit på sedan i måndags. Jag har inte tittat. Jag säger bara att du borde byta vinkel.", val: [
      { k: "Stäng av den", s: "Tack för att du säger det. Nu är den av.", e: { E: 3, F: -1 }, efter: "Någon hörde av sig efter en minut och undrade om du mådde bra." },
      { k: "Låt den vara på", s: "Låt den vara på. Då ser det ut som att jag jobbar.", e: { F: 2, E: -4 }, r: { it: 1 }, f: { v2_kamera: 1 }, efter: "Tommy skrev: Det gör det. Oftast." } ] },
  ],
  9: [
    { id: "hyran-2", fran: "Hyresvärden", amne: "I morgon", text: "Hyran dras i morgon. Jag brukar inte höra av mig två gånger.", bara: true },
    { id: "dima-avvaktar", fran: "Dima N.", amne: "Re: Omorganisation", text: "Jag avvaktar.", val: [
      { k: "Avvakta också", s: "Då avvaktar jag med dig.", e: { E: 4, F: -1 }, r: { dimman: 1 }, efter: "Ni är nu en arbetsgrupp." },
      { k: "Fråga vad", s: "Vad är det du avvaktar?", e: { E: -1 }, sen: [9, "v12-avvaktade"], efter: "Inget svar. Men Dima N. har markerat frågan med en flagga." } ] },
    { id: "fakturan", fran: "Gunnar, Ekonomi", amne: "Faktura", text: "Vart skickar vi fakturan till Nordvik? De säger att de inte vet.", val: [
      { k: "Be honom vänta lite", s: "Vänta gärna lite. De är mitt i en process.", e: { F: 1, L: 4 }, f: { v2_faktura: "vanta" }, sen: [3, "v12-fakturan"], efter: "Gunnar frågade hur många dagar lite är." },
      { k: "Be honom riva den", s: "Riv den. De har inte köpt något.", e: { F: -4, L: -6 }, r: { ekonomi: 1 }, f: { v2_faktura: "rev" }, efter: "Gunnar river aldrig något. Han satte in den under M, som i Makulerat." } ] },
    { id: "mamma-lan", fran: "Mamma", amne: "Hyran", text: "Klarar du hyran? Jag kan låna dig 800. Jag säger inget till pappa. Han sa att du skulle fråga.", val: [
      { k: "Tack, bara till lönen", s: "Tack, mamma. Du får tillbaka det så fort provisionen kommer.", e: { K: 800, E: -4 }, r: { mamma: 1 }, f: { v2_lan: 1 }, sen: [10, "v12-lanet"], efter: "Hon hade redan fört över det. Meddelande: Till mat." },
      { k: "Det löser sig", s: "Det löser sig. Jag säljer ju för miljoner.", e: { L: 2, E: 1 }, f: { v2_lan: 0 }, efter: "Mamma skrev: Vad skönt. Kan du låna Berit lite då?" } ] },
    { id: "affischen", fran: "Fanny, Marknad", amne: "Går i tryck i kväll!", om: (S) => S.gjort.v1 === "mitt" || S.gjort.v1 === "hogst", text: "Affischen trycks i kväll! ”Så vann vi Nordvik.” Fyrahundra exemplar! Hör av dig om något inte stämmer.", val: [
      { k: "Stoppa den", s: "Stoppa den. Vi har inte vunnit Nordvik.", e: { F: -4, L: -6 }, r: { marknad: -1 }, f: { v2_affisch: "stopp" }, efter: "Fanny ringde tryckeriet. En hade hon redan ramat in." },
      { k: "Beröm typsnittet", s: "Så fin! Särskilt typsnittet.", e: { F: 2, L: 6 }, r: { marknad: 1 }, f: { v2_affisch: "tryckt" }, sen: [6, "v12-affischer"], efter: "Hon tackade. Ingen brukar se typsnittet." } ] },
    { id: "fanny-ordmoln", fran: "Fanny, Marknad", amne: "Ett ord till ordmolnet", om: (S) => S.gjort.v1 !== "mitt" && S.gjort.v1 !== "hogst", text: "Vi gör ett ordmoln om hur det är att jobba här! Vilket ord vill du bidra med? ”Resa” har vi redan sextioen av.", val: [
      { k: "Resa", s: "Resa.", e: { F: 2 }, r: { marknad: 1 }, efter: "Resa täcker nu hela molnet. Fanny tycker att det blev luftigt." },
      { k: "Tyst", s: "Tyst. Det är ganska tyst här.", e: { E: 3, F: -1 }, r: { dimman: 1 }, efter: "Det kom med, i ljusgrått, längst ner till höger." } ] },
    { id: "tavlan", fran: "Vidar", amne: "Tavlan", text: "Ditt namn stod på chefens tavla i dag. Stavat på två sätt. Ska jag ta reda på varför? Jag gör det gärna diskret.", val: [
      { k: "Ta reda på det", s: "Ja, om du kan göra det utan att någon märker det.", e: { E: -3 }, r: { vidar: 1 }, sen: [4, "v12-tavlan"], efter: "Vidar frågade chefen rakt ut, inför alla. Sedan gick han på lunch." },
      { k: "Låt det vara", s: "Låt det vara. Det är säkert inget.", e: { E: -1 }, efter: "Tavlan är torkad. Det går fortfarande att läsa om man står snett." } ] },
    { id: "laddaren", fran: "Okänd avsändare", amne: "En laddare", text: "Hej. Jag satt på din plats förut. Min laddare ligger i nedersta lådan. Kan du skicka den? Läs inte lappen.", val: [
      { k: "Skicka laddaren", s: "Den är på väg. Jag läste inte lappen.", e: { K: -45, E: -1 }, f: { v2_lappen: "olast" }, sen: [8, "v12-laddaren"], efter: "Adressen låg fyra mil bort. Det såg ut som en fin plats på kartan." },
      { k: "Läs lappen", s: "Jag hittar tyvärr ingen laddare.", e: { L: 2 }, f: { v2_lappen: "last" }, efter: "På lappen stod det: Rör inte makrot. Fråga den som sitter längst in." } ] },
  ],
  10: [
    { id: "tva-veckor", fran: "Pernilla, HR", amne: "Två veckor!", text: "Grattis till två veckor! Provanställningen är sex månader lång. Men vi brukar veta redan nu!", val: [
      { k: "Fråga vad de brukar veta", s: "Vad roligt! Vad är det ni brukar veta?", e: { F: -1, E: -3 }, f: { v2_vet: 1 }, sen: [12, "v12-vet"], efter: "Hon svarade med en sol. Bara en sol." },
      { k: "Tacka", s: "Tack! Tiden går fort när man har roligt.", e: { F: 2, E: -1 }, r: { pernilla: 1 }, efter: "Hon svarade: Visst gör den. Nästan för fort." } ] },
    { id: "kaffet", fran: "Gunnar, Ekonomi", amne: "Ditt kaffe", text: "Du har druckit trettioen koppar på två veckor. Budgeten är tjugo per anställd. Hur ställer du dig till de elva?", val: [
      { k: "Betala för de elva", s: "Jag betalar dem. Och gärna några i förskott.", e: { K: -66, E: 4 }, efter: "Sex kronor styck. Gunnar skrev att det var ett rent nöje." },
      { k: "Drick mindre", s: "Jag drar ner. Nästa vecka tar jag nio.", e: { E: -5 }, r: { ekonomi: 1 }, efter: "Gunnar la in det i prognosen. Det är den enda som brukar stämma." } ] },
    { id: "jonas-helg", fran: "Jonas", amne: "Helgen", text: "Jag blev precis klar med allt! Jag är ledig hela helgen, för första gången sedan jag började! Har du något jag kan göra?", val: [
      { k: "Vila, Jonas", s: "Nej. Gå ut. Se på något som inte är en skärm.", e: { E: -2 }, r: { jonas: 1 }, f: { v2_jonas_helg: "vila" }, efter: "Jonas skrev upp det som punkt ett på sin lista." },
      { k: "Ge honom kundlistan", s: "Om du ändå har tråkigt får du gärna se över min kundlista.", e: { E: 6, F: 1 }, f: { v2_jonas_helg: "listan" }, sen: [3, "v12-jonas-listan"], efter: "Han svarade på fyra sekunder. Han hade redan kaffe på gång." } ] },
    { id: "akten", fran: "Tommy, IT", amne: "Din personalakt", text: "Någon har öppnat din personalakt fjorton gånger i dag. Det är inte HR. Vill du veta vem?", val: [
      { k: "Ja", s: "Ja. Vem?", e: { E: -4 }, r: { it: 1 }, sen: [5, "v12-akten"], efter: "Tommy skrev att det tar några dagar. Han är ensam, och loggen är lång." },
      { k: "Nej", s: "Nej. Jag sover bättre så.", e: { E: 2 }, efter: "Femton, skrev Tommy." } ] },
  ],
});

// ---------- det som kommer tillbaka ----------
Object.assign(SENARE, {
  // Kvittot på 12 kronor. Sex mejl, två för varje svar.
  "v12-kvitto-betalt": { fran: "Gunnar, Ekonomi", amne: "De 12 kronorna", text: "Du har betalat för ett köp som inte är ditt. I systemet räknas det som ett erkännande. Vad köpte du?", val: [
    { k: "Kaffe", s: "Kaffe. Det var säkert kaffe.", e: { L: 3, F: 1 }, sen: [9, "v12-kvitto-kaffe"], efter: "Gunnar tackade och började räkna." },
    { k: "Inget. Jag ville bli av med det", s: "Inget. Jag ville bara slippa ett möte till.", e: { F: -2, E: 2 }, r: { ekonomi: 1 }, efter: "Han svarade: Det ville alla. Mötet är på torsdag." } ] },
  "v12-kvitto-kaffe": { fran: "Gunnar, Ekonomi", amne: "Re: De 12 kronorna", text: "Du skrev kaffe. Automaten tog tio kronor det året. Vi är alltså två kronor ifrån sanningen. Har du någon idé?", val: [
    { k: "Dricks", s: "Dricks.", e: { L: 4, E: 2 }, r: { ekonomi: -1 }, efter: "Gunnar gick ut till automaten och stod där en stund." },
    { k: "Jag gissade", s: "Jag gissade. Jag vet inte vad som köptes.", e: { F: -3, L: -4 }, r: { ekonomi: 1 }, f: { kvitto: "arligt" }, efter: "Ärendet öppnades igen. Han lät nästan glad." } ] },
  "v12-kvitto-bluff": { fran: "Gunnar, Ekonomi", amne: "Ditt kvitto på 12 kronor", text: "Tack för kvittot. Jag har slagit upp butiken. Den lades ner 2017. Minns du om de var trevliga?", val: [
    { k: "Mycket trevliga", s: "Mycket trevliga. Synd att de stängde.", e: { L: 6, F: 1 }, sen: [8, "v12-kvitto-butiken"], efter: "Han skrev: Ja, det är synd. Kvittot ligger i en plastficka nu." },
    { k: "Erkänn att du hittade på det", s: "Jag hittade på kvittot. Jag ville hjälpa till.", e: { F: -5, L: -4 }, r: { ekonomi: 1 }, f: { kvitto: "arligt" }, efter: "Gunnar tackade. Han sparade båda versionerna." } ] },
  "v12-kvitto-butiken": { fran: "Gunnar, Ekonomi", amne: "Jag gick dit", text: "Jag tog en promenad till adressen på ditt kvitto. Det är en frisör. De hade en gammal tid bokad åt din företrädare. Hade ni samma kvitto?", val: [
    { k: "Vilket sammanträffande", s: "Vilket sammanträffande! Blev det en klippning?", e: { L: 4, E: -3 }, r: { ekonomi: -1 }, efter: "Han hade klippt sig. Han bad om kvitto." },
    { k: "Jag skrev det själv", s: "Nej. Jag skrev det själv, i vecka ett. Förlåt.", e: { F: -4, L: -5 }, r: { ekonomi: 1 }, f: { kvitto: "arligt" }, efter: "Det tog lång tid innan svaret kom. Det var: Jag vet." } ] },
  "v12-kvitto-arligt": { fran: "Gunnar, Ekonomi", amne: "Ärende 1: Kvittot", text: "Du skrev att kvittot inte finns. Jag har öppnat ett ärende om varför det inte finns. Vill du vara kontaktperson?", val: [
    { k: "Ja, jag tar det", s: "Ja. Någon måste ju veta minst.", e: { E: -3, F: 2 }, r: { ekonomi: 1 }, f: { v2_arende: 1 }, sen: [10, "v12-kvitto-budget"], efter: "Ditt namn står på framsidan. Stavat rätt, för en gångs skull." },
    { k: "Du passar bättre", s: "Jag tror att du är rätt person för det här.", e: { E: 2, F: -1 }, efter: "Han svarade att det var därför han frågade dig." } ] },
  "v12-kvitto-budget": { fran: "Gunnar, Ekonomi", amne: "Ärende 1: Budget", text: "Utredningen om de 12 kronorna har fått en budget. Fyrtiotusen. Du är kontaktperson. Vill du attestera?", val: [
    { k: "Attestera", s: "Attesterat. Hoppas att det räcker.", e: { F: 2, L: 4 }, f: { v2_attest: 1 }, efter: "Det räckte till ett startmöte. Med lunch." },
    { k: "Föreslå att ni lägger ner det", s: "Kan vi inte lägga ner det? Det är 12 kronor.", e: { F: -3 }, r: { ekonomi: 1 }, efter: "Gunnar skrev: Det är inte de 12 kronorna. Mer skrev han inte." } ] },

  // Vecka 1 kommer tillbaka
  "v12-lappen": { fran: "Tommy, IT", amne: "Din lapp", text: "Städaren hittade din lapp med lösenordet. Den sitter på anslagstavlan i köket nu. Så att du ska hitta den.", val: [
    { k: "Byt lösenord", s: "Tack. Då byter jag, för säkerhets skull.", e: { E: -4 }, r: { it: 1 }, efter: "Någon hade hunnit byta det före dig. De valde ett bra." },
    { k: "Låt den sitta", s: "Perfekt. Då vet jag var den är.", e: { E: 3, F: -2 }, f: { v1_lapp: 1 }, efter: "I går kväll loggade du in två gånger. Du var hemma." } ] },
  "v12-tommy-vet": { fran: "Tommy, IT", amne: "Pernilla frågar", text: "Pernilla undrar om jag kan ditt lösenord. Det var ju jag som valde det. Vad ska jag säga?", val: [
    { k: "Säg nej", s: "Säg nej. Det blir sant om du glömmer det.", e: { E: 2, L: 2 }, r: { it: 1 }, efter: "Tommy sa nej. Hon tackade honom med en frukt." },
    { k: "Säg som det är", s: "Säg som det är. Jag har inget att dölja.", e: { F: 1, E: -4 }, efter: "Pernilla svarade honom: Så skönt att höra. Skicka det till mig." } ] },
  "v12-enkat": { fran: "Pernilla, HR", amne: "Den anonyma enkäten", text: "Någon har skrivit ”vilset” i den anonyma enkäten! Vi vill verkligen inte veta vem. Kan du komma förbi klockan tre?", val: [
    { k: "Gå dit", s: "Jag kommer. Ska jag ta med mig något?", e: { E: -5, F: 1 }, r: { pernilla: 1 }, efter: "Ni pratade i en halvtimme om hur någon annan kunde tänkas må." },
    { k: "Det var inte jag", s: "Det var inte jag. Men hälsa den som skrev det.", e: { L: 2, F: -1 }, efter: "Hon skrev: Det ska jag göra. Med en blinkning." } ] },
  "v12-trappan": { fran: "Mamma", amne: "Skylten", text: "Jag skrev Account Executive på en lapp i trappuppgången. Nu undrar Berit vad en sådan tjänar. Vad ska jag säga?", val: [
    { k: "Att det är rörligt", s: "Säg att det är rörligt.", e: { L: 2 }, r: { mamma: 1 }, efter: "Hon sa att du rör på dig mycket. Berit tyckte att det var nyttigt." },
    { k: "Ta ner lappen, mamma", s: "Mamma, snälla. Ta ner lappen.", e: { E: 1, L: -2 }, r: { mamma: -1 }, efter: "Den sitter kvar. Hon har plastat in den." } ] },
  "v12-koppen": { fran: "Dima N.", amne: "Koppen", text: "Det var aldrig din företrädares kopp. Det är min.", val: [
    { k: "Diska och lämna tillbaka", s: "Den står på ditt skrivbord. Diskad. Förlåt.", e: { E: -2 }, r: { dimman: 1 }, efter: "I morse stod den hos dig igen. Fylld." },
    { k: "Fråga varför ingen sa något", s: "Varför har du inte sagt något?", e: { E: 1 }, efter: "Dima N. svarade: Till vem?" } ] },
  "v12-hallbar": { fran: "Fanny, Marknad", amne: "Hållbarhetsrådet", text: "Du brinner ju för hållbarhet! Så vi har gjort dig till ordförande i Hållbarhetsrådet! Det är bara du än så länge.", val: [
    { k: "Ta uppdraget", s: "Tack! Jag kallar till möte.", e: { F: 3, E: -5 }, r: { marknad: 1 }, f: { v2_radet: 1 }, efter: "Mötet var enigt. Du justerade protokollet själv." },
    { k: "Avgå", s: "Jag avgår. Rådet behöver nya krafter.", e: { F: -2, E: 2 }, efter: "Fanny gjorde en fin film om din tid som ordförande." } ] },
  "v12-inhopp": { fran: "Niklas", amne: "Du sa att du hade en racket", text: "Chefens partner har sträckt sig. Det är jag. Kan du spela mot honom i kväll? Han brukar vinna.", val: [
    { k: "Spela så att han vinner", s: "Gärna! Jag tar med racketen.", e: { E: -8, F: 4, K: -350 }, r: { chef: 1 }, f: { v2_padel: "forlorade" }, efter: "Han vann. Han kallade dig ett namn du nästan kände igen." },
    { k: "Spela på riktigt", s: "Jag kommer. Men jag spelar för att vinna.", e: { E: -5, F: -3, K: -350 }, r: { chef: -1, bastisen: 1 }, f: { v2_padel: "vann" }, sen: [9, "v12-padel-vann"], efter: "Du vann båda seten. Han skakade hand och frågade var du jobbar." } ] },
  "v12-padel-vann": { fran: "Niklas", amne: "Det där med padeln", text: "Du slog chefen den där gången. Jag har låtit honom vinna i fyra år. Jag tänker på det ibland. Hur kändes det?", val: [
    { k: "Bra, i en kvart", s: "Bra i ungefär en kvart. Sedan mindre bra.", e: { E: 3 }, r: { bastisen: 1 }, efter: "Han svarade: En kvart är ganska länge." },
    { k: "Du borde prova", s: "Du borde prova. Du är bättre än han.", e: { F: 2 }, r: { bastisen: 1, chef: -1 }, efter: "Niklas har bokat en bana på fredag. Han bokade rätt." } ] },
  "v12-stolen": { fran: "Gunnar, Ekonomi", amne: "Privat stol på arbetsplatsen", text: "Du äger din stol sedan du löste ut den. Privata möbler får inte stå här. Vill du ge den till oss, eller hyra ut den?", val: [
    { k: "Hyr ut den till bolaget", s: "Jag hyr ut den. Tjugo kronor i veckan.", e: { K: 80, F: -1 }, f: { v2_stolhyra: 1 }, efter: "Du är nu leverantör. Gunnar har skickat en blankett om det." },
    { k: "Skänk den till bolaget", s: "Då får ni den. Jag har ändå vant mig.", e: { F: 1, E: -2 }, r: { ekonomi: 1 }, efter: "Gåvan är registrerad. Du får låna den på vardagar." } ] },
  "v12-rolf-kom": { fran: "Rolf, Tallbackens Kök", amne: "De kom!", text: "Alla åtta licenserna har kommit! Du är den första där som har gjort det du sa. Fast det står din företrädares namn på dem. Gör det något?", val: [
    { k: "Rätta namnen", s: "Jag rättar det nu direkt. Det ska stå ert namn på dem.", e: { E: -4, F: 2 }, f: { v2_rolf: "nojd" }, sen: [7, "v12-rolf-tips"], efter: "Det tog två timmar. Ingen kommer att märka det, utom Rolf." },
    { k: "Det gör inget", s: "Det gör inget. De fungerar ändå.", e: { E: 2, L: 2 }, efter: "Rolf har börjat kalla dig vid det namnet." } ] },
  "v12-rolf-tips": { fran: "Rolf, Tallbackens Kök", amne: "Min svåger", text: "Min svåger har en snickerifabrik. Han letar efter någon som svarar när man mejlar. Jag sa att jag visste en. Får han ditt nummer?", val: [
    { k: "Ja, gärna", s: "Självklart. Hälsa honom att jag svarar.", e: { F: 4, K: 180, E: -3 }, f: { v3_svagern: 1 }, efter: "Han ringde samma kväll. Fyra licenser. Han ville ha en i reserv." },
    { k: "Skicka honom till Sassa", s: "Ge honom Sassas nummer. Hon är bättre än jag.", e: { E: 3 }, r: { stjarnan: 1 }, efter: "Sassa skrev: Tack. Sedan: Varför?" } ] },
  "v12-rolf-vidare": { fran: "Rolf, Tallbackens Kök", amne: "Vidareskickad", text: "Jag har blivit skickad till Vidar, till Niklas, till växeln och till en skrivare. Skrivaren var den enda som svarade. Är det verkligen inte du?", val: [
    { k: "Jo, det är jag", s: "Jo. Det är jag. Du får dem i dag.", e: { E: -8, F: 2 }, f: { v2_rolf: "nojd" }, efter: "De kom klockan tio på kvällen. Rolf var uppe och väntade." },
    { k: "Skicka honom till Jonas", s: "Jag kopplar in Jonas. Han brinner för sådant här.", e: { E: 2 }, r: { jonas: 1 }, f: { v2_rolf: "jonas" }, efter: "Jonas gav honom sexton licenser, som plåster på såren." } ] },
  "v12-paragraf": { fran: "Leila, Juridik", amne: "Paragraf 14", text: "Du frågade vad du borde ha läst. Paragraf fjorton. Allt du kommer på tillhör bolaget. Även i duschen. Ska vi stryka den? Du måste be om det.", val: [
    { k: "Ja, stryk den", s: "Ja tack. Stryk den, och skicka det nya till mig.", e: { F: -2, E: -2 }, r: { juridik: 1 }, f: { v2_paragraf: "struken", skriftligt: 1 }, efter: "Struken. Du är den andra på sex år som har bett om det." },
    { k: "Låt den vara", s: "Den kan stå kvar. Jag kommer sällan på något.", e: { F: 1 }, f: { v2_paragraf: "kvar" }, efter: "Leila svarade att det mejlet nu också tillhör bolaget." } ] },
  "v12-kent": { fran: "Kent, din fadder", amne: "Hej från din fadder!", text: "Hej! Pernilla säger att jag är din fadder. Vad roligt! Jag har gott om tid. Finns det förresten något ledigt hos er?", val: [
    { k: "Fråga varför han slutade", s: "Inte vad jag vet. Varför slutade du?", e: { E: -2 }, f: { v2_kent: "fragade" }, efter: "Han skrev: Jag fick veta det på en fredag. Det var tårta." },
    { k: "Lova att höra dig för", s: "Jag ska höra mig för!", e: { E: 2, L: 2 }, f: { v2_kent: "lovade" }, efter: "Kent tackade och bifogade sin meritlista. Överst står det Fadder." } ] },
  "v12-jonas-sidor": { fran: "Jonas", amne: "Vidar sa att du undrade!", text: "Vidar sa att du undrade vad det är med mig! Vad roligt! Jag har skrivit ihop fyra sidor. Vill du ha den korta versionen också?", val: [
    { k: "Läs alla fyra", s: "Ta den långa. Jag läser den i kväll.", e: { E: -4 }, r: { jonas: 1 }, efter: "På sidan tre stod det att du är hans närmaste vän här." },
    { k: "Säg att Vidar missförstod", s: "Vidar måste ha missförstått. Men vad fint att du skrev!", e: { E: 1, L: 1 }, r: { vidar: -1 }, efter: "Jonas gick direkt till Vidar för att reda ut det." } ] },
  "v12-patrik": { fran: "Patrik, Berits son", amne: "Tack för hjälpen!", text: "Datorn går som en klocka nu när sladden sitter i. Jag sköter inköpen på Norrby Bygghandel. Mamma sa att du säljer något. Vad då?", val: [
    { k: "Fråga vad de saknar", s: "Säg vad som krånglar hos er, så säger jag om vi har något för det.", e: { F: 4, K: 240, E: -4 }, r: { mamma: 1 }, f: { v2_patrik: "kund" }, efter: "Det var offerterna. De köpte sex licenser. Berit har redan berättat det." },
    { k: "Håll jobb och familj isär", s: "Äh, det är inget för er. Hälsa Berit!", e: { E: 4 }, f: { v2_patrik: "privat" }, efter: "Han lät lättad, sa mamma. Hon visste inte varför." } ] },
  "v12-overtid": { fran: "Pernilla, HR", amne: "En vardagshjälte", text: "Enligt systemet har din företrädare jobbat över varje dag i två veckor! Vi vill ge ett pris! Vet du hur man får tag på vederbörande?", val: [
    { k: "Ta emot priset åt din företrädare", s: "Jag kan ta emot det. Vi sitter vid samma skrivbord.", e: { K: 150, L: 4 }, f: { v3_pris: 1 }, efter: "Ett presentkort och ett diplom. Du har satt upp diplomet." },
    { k: "Säg att det var du", s: "Det var jag. Jag har jobbat i det kontot hela tiden.", e: { F: -2, L: -3 }, r: { pernilla: 1 }, efter: "Hon skrev: Vad synd! Då räknas det inte som övertid." } ] },
  "v12-forradet": { fran: "Tommy, IT", amne: "Förrådet", text: "Jag stängde din företrädares konto, som du bad om. Det var visst det som låste upp förrådet. Dima är där inne nu.", val: [
    { k: "Gå ner och öppna", s: "Jag går ner med en mejsel.", e: { E: -5 }, r: { dimman: 1, it: 1 }, efter: "Dima N. satt på en låda och läste. Det hade gärna fått ta längre tid." },
    { k: "Öppna kontot igen", s: "Öppna kontot en stund, så löser det sig.", e: { E: 1, L: 1 }, f: { v1_konto: "oppet" }, efter: "Dörren gick upp. Kontot stängdes aldrig igen." } ] },
  "v12-synk": { fran: "Dima N.", amne: "Re: Re: Re: Re: Synk", text: "Du frågade vad vi har kommit överens om. Inget. Tråden började 2016. Du är den första som har frågat.", val: [
    { k: "Avsluta tråden", s: "Då avslutar vi den här.", e: { E: 4, F: -2 }, r: { dimman: 1 }, efter: "Elva personer hörde av sig och undrade vad som händer med synken." },
    { k: "Håll den vid liv", s: "Tack, då är vi synkade. Återkommer.", e: { F: 2, L: 2 }, efter: "Chefen tackade alla för den fina dialogen." } ] },
  "v12-bra-fraga": { fran: "Chefen", amne: "Din fråga", text: "Du frågade vem som ska se presentationen och vad de ska bestämma. Jag ställde den frågan till ledningen i går. Som min. Succé! Vad är svaret?", val: [
    { k: "Ge honom ett svar", s: "De ska bestämma om vi ska fortsätta. Och svaret är ja.", e: { F: 4, L: 3 }, r: { chef: 1 }, efter: "Han läste upp det ordagrant. Även orden ”svaret är”." },
    { k: "Säg att det var därför du frågade", s: "Det vet jag inte. Det var därför jag frågade dig.", e: { F: -3, E: 2 }, r: { chef: -1 }, efter: "Han tackade varmt och tog en annan väg till kaffet." } ] },
  "v12-sekretess": { fran: "Leila, Juridik", amne: "Det där mötet", text: "Du frågade vad du skulle hålla tyst om. Jag får fortfarande inte säga det. Men punkt fyra var ett namn. Det var inte mitt. Vill du ha ett råd?", val: [
    { k: "Ja, gärna", s: "Ja. Vad gör man när man är en punkt fyra?", e: { E: -4 }, r: { juridik: 1 }, f: { skriftligt: 1 }, efter: "Spara allt du får beröm för, skrev hon. Med datum." },
    { k: "Nej, det är nog lugnt", s: "Det är nog lugnt. Punkt fyra kan vara vad som helst.", e: { E: 3, F: -1 }, efter: "Leila svarade: Det kan den. Punkt fem var smörgåsar." } ] },
  "v12-nycklar": { fran: "Brf Utsikten", amne: "Nycklarna", text: "Vi köpte elva nycklar av er för en vecka sedan. De har inte kommit. Styrelsen har redan bytt lås. Var är de?", val: [
    { k: "Ta tillbaka affären", s: "Jag förklarade det dåligt. Det är inga riktiga nycklar. Ni får pengarna tillbaka.", e: { K: -220, F: -2, L: -4 }, f: { v2_utsikten: "ater" }, efter: "De tackade. Den kvällen gick elva hushåll in genom ett fönster." },
    { k: "Skicka elva inloggningar", s: "De är digitala! Titta i skräpposten.", e: { F: 2, L: 4, E: -2 }, f: { v2_utsikten: "digitala" }, efter: "Ordföranden har skrivit ut sin inloggning och provat den i låset." } ] },
  "v12-utsikten-tips": { fran: "Brf Utsikten", amne: "Vi har pratat om dig", text: "Du sa att vi inte behövde det ni säljer. Det har vi berättat för fastighetsbolaget på gatan. De tror oss inte. Vill du träffa dem?", val: [
    { k: "Boka ett möte", s: "Gärna. Jag kan säga nej till dem också, om det behövs.", e: { F: 4, K: 260, E: -4 }, f: { v3_fastighet: 1 }, efter: "De behövde faktiskt nio. De bad dig säga nej en gång först." },
    { k: "Skicka produktbladet", s: "Vad roligt! Här är vårt produktblad.", e: { L: 1, E: 2 }, efter: "De svarade att det inte lät som du." } ] },
  "v12-kortet": { fran: "Niklas", amne: "Kortet till chefen", text: "Chefen älskade presenten! Jag skrev på kortet vad alla hade lagt, så att det blev rättvist. Han undrade om du hade glömt en nolla.", val: [
    { k: "Skicka 150 till", s: "Ja, det blev fel! Resten kommer nu.", e: { K: -150, F: 1 }, r: { chef: 1 }, efter: "Niklas ändrade på kortet. Det syns att det är ändrat." },
    { k: "Nej, det stämmer", s: "Nej, det ska stå 50. Det är tanken som räknas.", e: { F: -2 }, r: { stjarnan: 1 }, efter: "Niklas frågade vilken tanke han skulle skriva." } ] },
  "v12-narvaro": { fran: "Pernilla, HR", amne: "Vi saknade dig!", text: "Du gick hem i fredags. Helt okej! Vi röstade om lite saker medan vi var där. Du är ansvarig för nästa afterwork! Temat är gemenskap.", val: [
    { k: "Ordna den", s: "Vad roligt! Jag fixar det.", e: { E: -6, F: 2 }, r: { pernilla: 1 }, f: { v2_aw: "ordnade" }, efter: "Alla kom. Vidar sa att det var bättre stämning förra gången." },
    { k: "Fråga om det är frivilligt", s: "Är det frivilligt?", e: { F: -2, E: 3 }, efter: "Absolut, skrev Pernilla. Det är på torsdag." } ] },
  "v12-mappen": { fran: "Leila, Juridik", amne: "Du äger en mapp", text: "Du står som ägare till en mapp med gamla prognoser. Den som äger den får frågor om den. Jag har inga frågor. Än. Vad vill du göra?", val: [
    { k: "Gå igenom den tillsammans", s: "Kan vi gå igenom den ihop? Och skriva ner vad som är mitt.", e: { E: -6, L: -3 }, r: { juridik: 1 }, f: { v1_mapp: "genomgangen", skriftligt: 1 }, efter: "Ni hittade 41 prognoser och en semesterbild. Inget av det var ditt." },
    { k: "Sluta äga den", s: "Kan man sluta äga den?", e: { E: 1 }, f: { v1_mapp: "ingen" }, efter: "Ja, skrev Leila. Men det står kvar att du har ägt den." } ] },
  "v12-superstjarna": { fran: "Chefen", amne: "Ditt namn", text: "Superstjärna! Jag har hört att du vill att jag använder ditt namn. Jag är så glad att du kunde säga det till Vidar. Vad är det?", val: [
    { k: "Skriv ditt namn", s: "Det står längst ner i mejlet. Och tack.", e: { F: -2, E: 3 }, efter: "Han svarade: Fint namn! Sedan stod det: Superstjärna." },
    { k: "Säg att superstjärna går bra", s: "Äh, superstjärna går utmärkt.", e: { F: 2, E: -3 }, r: { chef: 1, vidar: -1 }, efter: "Han var lättad. Han hade redan beställt namnskylten." } ] },
  "v12-nykomling": { fran: "Fanny, Marknad", amne: "Affischen i hissen", text: "Nu hänger Veckans nykomling i hissen! Vi hade ingen bra bild på dig, så vi tog en på din företrädare. Ögonen är så varma!", val: [
    { k: "Låt den hänga", s: "Den är fin. Låt den hänga.", e: { L: 2, F: 1 }, r: { marknad: 1 }, f: { v2_hissen: 1 }, efter: "Två personer i hissen har grattat affischen." },
    { k: "Be om din egen bild", s: "Kan det vara jag på bilden?", e: { E: -1 }, efter: "Hon bytte bild. Flera har börjat ta trapporna." } ] },
  "v12-tisdagar": { fran: "Niklas", amne: "Dina tisdagar", text: "Du sa att du har möte på tisdagar. Jag tittade i din kalender och där var det tomt. Så jag la in ett, så att det stämmer. Jag är med på det.", val: [
    { k: "Gå på mötet", s: "Tack! Vad ska vi prata om?", e: { E: -4 }, r: { bastisen: 1 }, efter: "Han hade förberett sig. Det blev veckans bästa möte, faktiskt." },
    { k: "Säg att det var hemligt", s: "Det syns inte i kalendern. Det är ett sådant möte.", e: { L: 4, E: 1 }, efter: "Niklas går numera på tå förbi dig på tisdagar." } ] },
  "v12-skadespelare": { fran: "Fanny, Marknad", amne: "Löst!", text: "Du sa att kunden är kameraskygg, så vi har anlitat en skådespelare! Han undrar vad det är han är nöjd med. Vad ska han säga?", val: [
    { k: "Att allt blev enklare", s: "Att allt har blivit så mycket enklare.", e: { F: 2, L: 6 }, r: { marknad: 1 }, f: { v2_film: "spelades" }, efter: "Han grät på tredje tagningen. Fanny använde den." },
    { k: "Avboka honom", s: "Avboka. Det finns ingen kund att spela.", e: { F: -4, L: -5 }, r: { marknad: -1 }, f: { v2_film: "avbokad" }, efter: "Hon avbokade. Han hade hunnit läsa in sig och blev ledsen." } ] },
  "v12-undantag": { fran: "Tommy, IT", amne: "Undantaget", text: "En konsult går igenom alla undantag i systemet. Det finns ett. Det är ditt. Ska jag ta bort det innan de hittar det?", val: [
    { k: "Ta bort det", s: "Ta bort det. Och tack.", e: { E: -3, L: 3 }, r: { it: 1 }, f: { v2_undantag: "borttaget" }, efter: "Det är borta. Loggen säger när, och på vems begäran." },
    { k: "Låt dem hitta det", s: "Låt det ligga. Jag säger att det var jag som bad om det.", e: { F: -3, L: -3 }, r: { it: 1 }, f: { v2_undantag: "hittat" }, efter: "Konsulten ringade in det i grönt. Ingen vet vad grönt betyder." } ] },
  "v12-forskott": { fran: "Gunnar, Ekonomi", amne: "Ditt förskott", text: "Nordvik säger att de inte är kund hos oss. Då ska de 900 kronorna tillbaka. Med ränta blir det 936. Du kryssade i en ruta.", val: [
    { k: "Betala tillbaka", s: "Självklart. Jag för över det i dag.", e: { K: -936, L: -4 }, r: { ekonomi: 1 }, f: { v2_forskott: "ater" }, efter: "Han tackade. Rutan är fortfarande ikryssad. Den går inte att ändra." },
    { k: "Säg att affären är försenad", s: "Den är bara försenad. Vi har en väldigt bra process.", e: { L: 6, F: -1 }, r: { ekonomi: -1 }, f: { v2_forskott: "obetalt" }, efter: "Gunnar satte en gul lapp på din mapp. De andra lapparna är vita." } ] },
  "v12-schemat": { fran: "Birgitta", amne: "Ett schema", text: "Jag har ett organisationsschema framför mig. Det är det första jag har sett som stämmer. Du har ritat det. Vem bad dig rita ringen?", val: [
    { k: "Ingen. Den bara fanns där", s: "Ingen. Jag ritade det jag såg.", e: { F: 4 }, r: { birgitta: 1 }, f: { v3_ringen: 1 }, efter: "Hon svarade: Bra. Rita inget mer utan att fråga mig." },
    { k: "Skyll på programmet", s: "Det kan vara ett fel i programmet.", e: { F: -2, L: 2 }, r: { birgitta: -1 }, efter: "Hon svarade: Synd." } ] },
  "v12-pilar": { fran: "Adrian, konsult", amne: "Ditt schema", text: "Hej! Jag utgår från ditt schema där alla pilar pekar uppåt. Jättefint material. Det går inga pilar till rutorna längst ner. Behövs de?", val: [
    { k: "Ja, det är de som jobbar", s: "Ja. Det är de som gör jobbet.", e: { F: -1 }, r: { stjarnan: 1, dimman: 1 }, f: { v4_rutorna: "forsvarade" }, efter: "Han skrev ”gör jobbet” inom citattecken." },
    { k: "Det får du avgöra", s: "Bra fråga. Det är nog du som är experten.", e: { F: 2, E: 1 }, r: { konsult: 1 }, f: { v4_rutorna: "tyst" }, efter: "Tack, skrev han. Då citerar jag dig på det." } ] },
  "v12-region-vidare": { fran: "Region Mellan, Upphandling", amne: "Ni har gått vidare", text: "Grattis! Ni är en av en leverantör som har gått vidare. Nu följer fyrahundra frågor till. Fråga ett. Är ni fortfarande ett bolag?", val: [
    { k: "Svara på resten", s: "Ja. Resten av svaren kommer före fem.", e: { E: -8, F: 4, K: 200 }, f: { v3_region: "vann" }, efter: "Ni vann. Avtalet börjar gälla om två år, om ingen överklagar." },
    { k: "Dra er ur", s: "Vi drar tillbaka vårt anbud. Tack för intresset.", e: { E: 4, F: -2 }, efter: "För att dra er ur måste ni fylla i en blankett. Den har en bilaga." } ] },
  "v12-region-blad": { fran: "Region Mellan, Upphandling", amne: "Ert produktblad", text: "Vi har godkänt ert produktblad som svar på fråga ett. På alla andra frågor har ni svarat samma sak. Är det avsiktligt?", val: [
    { k: "Ja", s: "Ja. Vi är konsekventa.", e: { F: 2, L: 3 }, efter: "Ni fick högsta poäng för enhetlighet. Och lägsta för allt annat." },
    { k: "Be om mer tid", s: "Nej. Kan vi få två dagar till?", e: { E: -5, F: 1 }, efter: "Ni får två dagar. Beslutet om det tar tre veckor." } ] },
  "v12-lonelistan": { fran: "Pernilla, HR", amne: "Lönelistan", text: "Hej! Någon har sagt att du vet var du ligger på lönelistan. Så roligt att du är intresserad! Vem har du pratat med?", val: [
    { k: "Säg att det var Vidar", s: "Vidar råkade nämna det.", e: { F: 2 }, r: { vidar: -2 }, f: { v3_tjallade: 1 }, efter: "Tack, skrev Pernilla. Det var han som sa att det var du." },
    { k: "Säg att du gissade", s: "Jag gissade. Hade jag rätt?", e: { F: -3, L: 2 }, r: { vidar: 1 }, efter: "Vidar köpte en bulle till dig. Han sa inte varför." } ] },
  "v12-letat": { fran: "Leila, Juridik", amne: "Tre dagar i arkivet", text: "Du sa att felet var vårt. Så jag har letat i tre dagar efter Nordviks avtal. Jag hittade bara ditt mejl. Vill du ändra något i det?", val: [
    { k: "Be om ursäkt", s: "Ja. Det fanns aldrig något avtal. Förlåt. Jag köper lunch.", e: { K: -130, F: -2, L: -4 }, r: { juridik: 2 }, efter: "Hon valde det dyraste på menyn. Sedan var det bra." },
    { k: "Stå fast", s: "Nej. Det kan ligga i ett annat arkiv.", e: { L: 3 }, r: { juridik: -1 }, efter: "Leila svarade: Det kan det. Hon svarade med hela Juridik på kopia." } ] },
  "v12-carina": { fran: "Carina, rekryterare", amne: "De vill ha dig", text: "Kunden gillade dig. Tio procent mer i lön. Samma hus, en trappa upp. De undrar bara hur mycket du har i pipeline. Och om du kan ta med den.", val: [
    { k: "Be henne återkomma", s: "Jag är intresserad, men inte nu. Hör av dig om ett par veckor.", e: { E: 4 }, f: { v2_carina: "varm" }, efter: "Hon skrev: Det är alltid om ett par veckor. Hon la in en påminnelse." },
    { k: "Berätta om din pipeline", s: "Det är miljoner. Hur mycket vill de ha?", e: { L: 6, F: 1 }, f: { v2_carina: "skrot" }, efter: "Det visade sig att din chef och deras spelar padel." },
    { k: "Tacka nej", s: "Tack, men jag stannar. Jag vill se hur det går.", e: { F: 2, E: -2 }, f: { v2_carina: "nej" }, efter: "Hon skrev: Det sa den förra också." } ] },
  "v12-avvaktade": { fran: "Dima N.", amne: "Re: Re: Omorganisation", text: "Du frågade vad jag avvaktade. Det var det här.", val: [
    { k: "Fråga vad man gör nu", s: "Och vad gör man nu?", e: { E: -1 }, r: { dimman: 1 }, f: { v4_dima_rad: 1 }, efter: "Svaret kom på kvällen: Lär dig det tråkiga." },
    { k: "Avvakta du också", s: "Då avvaktar jag nästa.", e: { E: 4, F: -2 }, r: { dimman: 1 }, efter: "Dima N. tog bort flaggan. Sedan kom den tillbaka." } ] },
  "v12-fakturan": { fran: "Gunnar, Ekonomi", amne: "Fakturan till Nordvik", text: "Du bad mig vänta lite. Jag har väntat i tre dagar. Eftersom ingen vill ha fakturan har jag skickat den till dig.", val: [
    { k: "Bestrid den", s: "Jag bestrider den. Det finns ingen affär.", e: { F: -3, L: -6 }, r: { ekonomi: 1 }, f: { v2_faktura: "rev" }, efter: "Han skrev: Tack. Det var det enda jag behövde." },
    { k: "Lägg den i lådan", s: "Tack! Jag ser till att den hamnar rätt.", e: { E: 1, L: 3 }, f: { v2_faktura: "ladan" }, efter: "Nedersta lådan. Där låg en faktura till. Samma kund, förra året." } ] },
  "v12-lanet": { fran: "Mamma", amne: "Ingen brådska", text: "Det är absolut ingen brådska med de 800. Jag nämner det bara för att du ska veta att jag inte tänker på det.", val: [
    { k: "Betala tillbaka", s: "Här är de, mamma. Tack för hjälpen.", e: { K: -800, E: 5 }, r: { mamma: 1 }, f: { v2_lan: "ater" }, efter: "Hon köpte en skjorta åt dig för dem. Till jobbet." },
    { k: "Be om lite mer tid", s: "Snart. Det är lite rörigt på jobbet just nu.", e: { E: -5 }, f: { v2_lan: "skjuter" }, efter: "Mamma skrev: Har det hänt något? Och sedan: Äter du?" } ] },
  "v12-affischer": { fran: "Fanny, Marknad", amne: "Fyrahundra affischer", text: "Du tyckte så mycket om affischen, så jag tog i lite! Den hänger i alla trapphus nu. Och utanför Nordvik. De har ringt. Vad säger jag?", val: [
    { k: "Att vi tar ner dem", s: "Att vi tar ner dem i dag. Jag hjälper till.", e: { E: -7, L: -4, F: -1 }, r: { marknad: 1 }, f: { v2_affisch: "nere" }, efter: "Ni hittade 399. Någon har den sista." },
    { k: "Att det är ett annat Nordvik", s: "Att det är ett annat Nordvik.", e: { L: 6, F: 1 }, f: { v2_affisch: "annat" }, efter: "Det finns ett annat Nordvik. De har också ringt." } ] },
  "v12-tavlan": { fran: "Vidar", amne: "Jag tog reda på det", text: "Du vet, ditt namn på tavlan. Det stod under rubriken ”Potential”. Med en pil. Jag såg inte åt vilket håll. Vad ska jag säga att du tycker?", val: [
    { k: "Att jag är hedrad", s: "Säg att jag är hedrad. Men säg det bara om någon frågar.", e: { F: 2, L: 1 }, efter: "Ingen frågade. Han sa det ändå, till nio personer." },
    { k: "Säg ingenting", s: "Säg ingenting. Snälla.", e: { E: -2 }, r: { vidar: -1 }, efter: "Vidar går nu runt och säger att du inte vill prata om det." } ] },
  "v12-laddaren": { fran: "Okänd avsändare", amne: "Tack", text: "Laddaren kom fram. Du läste inte lappen. Det såg jag på tejpen. Då får du veta det ändå. Fråga den som sitter längst in om makrot. Gör det snart.", val: [
    { k: "Fråga hur det är där ute", s: "Tack. Hur är det där du är nu?", e: { E: 6 }, f: { v4_tips: "makro" }, efter: "Svaret kom efter en timme. Det var en bild på en brygga." },
    { k: "Fråga vad som hände", s: "Tack. Varför slutade du?", e: { E: -3 }, f: { v4_tips: "makro" }, efter: "Svaret var kort: Jag sa en siffra som stämde." } ] },
  "v12-syster": { fran: "Sassa", amne: "Halleby Logistik", text: "Du bad mig hälsa min syster på Halleby. Jag har ingen syster. Jag har inte nämnt det för någon annan.", val: [
    { k: "Erkänn", s: "Och jag har ingen affär. Vad borde jag göra?", e: { L: -4, E: 2 }, r: { stjarnan: 1 }, f: { litade_sassa: 1 }, efter: "Hon skickade tre telefonnummer. Alla tre finns." },
    { k: "Håll masken", s: "Då måste det ha varit någon annans syster.", e: { L: 5 }, r: { stjarnan: -2 }, efter: "Hon svarade inte. Hon sparar alla versioner." } ] },
  "v12-jonas-listan": { fran: "Jonas", amne: "Din kundlista är klar!", text: "Jag ringde alla på din lista i helgen! Tre blev glada! Sedan strök jag alla som inte är kunder. Det blev en ganska kort lista.", val: [
    { k: "Behåll den korta", s: "Tack. Då är det den som gäller.", e: { L: -7, F: -2 }, r: { jonas: 1 }, efter: "Den ryms på en gul lapp. Allt på den är sant." },
    { k: "Lägg tillbaka alla", s: "Bra jobbat! Lägg tillbaka dem, är du snäll. De är på väg att bli kunder.", e: { L: 3, E: -2 }, f: { v3_jonas_undrar: 1 }, efter: "Han la tillbaka dem. Han skrev upp att du hade bett om det." } ] },
  "v12-akten": { fran: "Tommy, IT", amne: "Det var Niklas", text: "Det var Niklas som öppnade din akt. Han letade efter sin egen, och tyckte att den lät ovanligt bra. Han har rättat ett par saker.", val: [
    { k: "Be Tommy återställa den", s: "Kan du återställa den, är du snäll?", e: { E: -2 }, r: { it: 1 }, efter: "Du är inte längre allergisk mot nötter." },
    { k: "Fråga vad han ändrade", s: "Vad ändrade han?", e: { F: 2, L: 2 }, r: { bastisen: 1 }, f: { v3_akten: 1 }, efter: "Du har nu fyra års erfarenhet och släpkörkort. Det fick stå kvar." } ] },
  "v12-vet": { fran: "Pernilla, HR", amne: "Du frågade ju!", text: "Du frågade vad vi brukar veta efter två veckor! Nu kan jag äntligen berätta. Vi brukar veta vilka som frågar. Tack för att du är du!", val: [
    { k: "Fråga om det är bra", s: "Tack. Är det bra att fråga?", e: { E: -5, F: 1 }, efter: "Pernilla svarade: Där kom en till!" },
    { k: "Svara med en sol", s: "☀", e: { E: 2, F: 1 }, r: { pernilla: 1 }, efter: "Hon svarade med två." } ] },
});

// ---------- scenerna, efter dagens öppning ----------
Object.assign(MANUS, {
  // Dag 1. Pernilla visar upp dig för Tommy.
  "v1/n-tommy-0": ["pernilla", "Hej igen! Jag tog med mig Tommy. Tommy älskar när det kommer nya."],
  "v1/n-tommy-1": ["it", "Hej. Tommy, IT. Åtta år. Ensam i sex av dem."],
  "v1/n-tommy-1b": ["pernilla", "Självständig! Vi säger självständig."],
  "v1/n-tommy-2": ["it", "Det här är din dator. Den är van vid någon annan. Ge den lite tid."],
  "v1/n-tommy-3": ["it", "Om något går sönder finns det ett formulär. Det är oftast formuläret som går sönder."],
  "v1/n-du-formular": ["du", "Då fyller jag i formuläret."],
  "v1/n-tommy-formular": ["it", "Tack. Då hörs vi till våren."],
  "v1/n-du-ringa": ["du", "Kan jag få ditt nummer i stället?"],
  "v1/n-tommy-ringa": ["it", "Här. Du är den tredje som har det. De andra två har slutat."],
  "v1/n-tommy-4": ["pernilla", "Gått vidare, Tommy! Oj, vad vi skrattar här. Du kommer att passa in så bra."],
  // Dag 1, på väg hem
  "v1/n-hem-1": ["pernilla", "Åh! Ska du gå redan? Nej, nej, gå du. Jag blev bara så glad att du var kvar."],
  "v1/n-hem-2": ["pernilla", "Vi pratade om dig på lunchen. Bara fina saker! Det var nästan synd att du inte var med."],
  "v1/n-hem-3": ["pernilla", "Vila nu. I morgon börjar det på riktigt."],
  "v1/n-b-hem": ["berattare", "Klockan var fyra minuter över fem. Pernilla skrev upp det. Med en liten sol bredvid."],

  // Dag 2. Fanny vill ha en bild.
  "v1/n-fanny-1": ["marknad", "Hej! Fanny, Marknad. Får man kramas? Jag har redan börjat."],
  "v1/n-fanny-2": ["marknad", "Jag har varit här i tre år. Jag skriver allt som står om oss. En del av det har blivit sant!"],
  "v1/n-fanny-3": ["marknad", "Nu behöver jag en bild där du skrattar åt en skärm. Titta på dina mejl, om det hjälper."],
  "v1/n-du-skratta": ["du", "Ha ha."],
  "v1/n-fanny-skratta": ["marknad", "Underbart! Den hamnar på startsidan. Bredvid ordet framtid."],
  "v1/n-du-allvar": ["du", "Kan jag få se allvarlig ut?"],
  "v1/n-fanny-allvar": ["marknad", "Absolut! Då sparar vi den. Om det skulle hända något."],
  "v1/n-fanny-4": ["marknad", "Och stå gärna kvar precis så. Då slipper vi retuschera bort den förra."],
  // Dag 2. Lunch med Niklas.
  "v1/n-lunch-1": ["bastisen", "Du! Vi går på lunch nu. Alla går. Du ska självklart med."],
  "v1/n-lunch-2": ["bastisen", "Det är fullt vid bordet, bara. Men vi kan gå dit samtidigt."],
  "v1/n-du-folj": ["du", "Då går jag med."],
  "v1/n-lunch-folj": ["bastisen", "Kul! Du får bordet bredvid. Där hör man nästan allt."],
  "v1/n-du-matlada": ["du", "Jag har matlåda. Gå ni."],
  "v1/n-lunch-matlada": ["bastisen", "Smart. Så gjorde jag också, första året. Sedan såg någon att jag kunde spela padel."],

  // Dag 3. Jonas presenterar Dima.
  "v1/n-dima-0": ["jonas", "Dima! Kom! Det här är den nya! Dima har varit här längst av alla i säljteamet!"],
  "v1/n-dima-1": ["dimman", "Fjorton år."],
  "v1/n-dima-1b": ["jonas", "Fjorton år! Vad är hemligheten?"],
  "v1/n-dima-1c": ["dimman", "Att inte svara på det."],
  "v1/n-dima-1d": ["jonas", "Så ödmjukt! Jag skriver upp det."],
  "v1/n-dima-2": ["dimman", "Du hälsade på alla i går. Jag såg det. Det går över."],
  "v1/n-b-dima": ["berattare", "Det var det längsta samtal Dima N. hade haft sedan i våras."],
  // Dag 3. Chefen och Pernilla pratar om dig. Du sitter där.
  "v1/n-nojda-1": ["chef", "Pernilla! Perfekt. Vi måste prata om den nya."],
  "v1/n-nojda-2": ["pernilla", "Ja! Vår nya stjärna! Som sitter här."],
  "v1/n-nojda-3": ["chef", "Där, ja! Fantastiskt. Vi är så nöjda. Är vi nöjda?"],
  "v1/n-nojda-4": ["pernilla", "Vi är jättenöjda! Så här långt."],
  "v1/n-nojda-5": ["chef", "Så här långt. Vackert sagt."],
  "v1/n-nojda-6": ["pernilla", "Det var ju likadant med den förra. Vi var jättenöjda ända in i det sista."],
  "v1/n-nojda-7": ["chef", "Ända in i det sista! Så ska det vara. Fortsätt precis som du gör. Vad det nu är du gör."],

  // Dag 4. Gunnar.
  "v1/n-gunnar-1": ["ekonomi", "God dag. Gunnar, Ekonomi. Jag har varit här i tjugotvå år. Jag har aldrig avrundat."],
  "v1/n-gunnar-betalt": ["ekonomi", "Dina tolv kronor har kommit in. Tack. Nu stämmer det inte åt andra hållet."],
  "v1/n-gunnar-bluff": ["ekonomi", "Tack för kvittot. Det är ovanligt välskrivet. För att vara ett kvitto."],
  "v1/n-gunnar-arligt": ["ekonomi", "Du skrev att kvittot inte finns. Så brukar man inte göra här."],
  "v1/n-gunnar-inget": ["ekonomi", "Det gäller tolv kronor. Jag väntar gärna. Jag har väntat förut."],
  "v1/n-gunnar-2": ["ekonomi", "En fråga bara. Vad tycker du om runda summor?"],
  "v1/n-du-praktiska": ["du", "De är praktiska."],
  "v1/n-gunnar-praktiska": ["ekonomi", "Ja. Det säger chefen också. På fredagarna."],
  "v1/n-du-misstankta": ["du", "Jag litar inte riktigt på dem."],
  "v1/n-gunnar-misstankta": ["ekonomi", "Då skickar jag över några som jag har sparat. Du kan läsa dem i kväll."],
  "v1/n-gunnar-3": ["ekonomi", "Välkommen hit, förresten. Det skulle jag ha sagt först. Det stod överst på lappen."],
  // Dag 4. Sassa och Niklas om morgondagens siffra.
  "v1/n-siffra-1": ["bastisen", "Sassa! Vad ska du säga i morgon?"],
  "v1/n-siffra-2": ["stjarnan", "Det jag har sålt."],
  "v1/n-siffra-3": ["bastisen", "Jaha. Ja, så kan man också göra."],
  "v1/n-siffra-4": ["bastisen", "Jag tar förra veckans och lägger på lite. Det är som i padel."],
  "v1/n-siffra-5": ["stjarnan", "På vilket sätt är det som i padel?"],
  "v1/n-siffra-6": ["bastisen", "Man räknar efteråt."],
  "v1/n-siffra-7": ["stjarnan", "Och du då, som är ny? Hur tänker du göra?"],
  "v1/n-du-som-sassa": ["du", "Jag gör som du, Sassa."],
  "v1/n-siffra-som-sassa": ["stjarnan", "Då blir vi två. Det blir tystare i rummet än man tror."],
  "v1/n-du-som-niklas": ["du", "Jag gör nog som Niklas."],
  "v1/n-siffra-som-niklas": ["bastisen", "Va? Som jag? Det har ingen gjort förut! Vänta, nu måste jag tänka efter hur jag gör."],

  // Dag 5. Mamma ringer på kvällen.
  "v1/n-mamma-1": ["mamma", "Hej, det är bara jag. Nu har du jobbat en hel vecka! Vad är det du gör om dagarna?"],
  "v1/n-du-saljer": ["du", "Jag säljer, mamma. Det går jättebra."],
  "v1/n-mamma-saljer": ["mamma", "Vad roligt! Och vem är det som har köpt?"],
  "v1/n-mamma-saljer-2": ["mamma", "Hallå? Är du kvar?"],
  "v1/n-du-vetinte": ["du", "Jag vet inte riktigt."],
  "v1/n-mamma-vetinte": ["mamma", "Nej. Så var det för pappa med. Han var där i trettio år."],
  "v1/n-mamma-2": ["mamma", "Är de snälla mot dig? Ja, det är klart att de är. Du låter bara lite trött."],
  "v1/n-mamma-3": ["mamma", "Jag har sagt till alla i trappan att du trivs. Så det gör du."],

  // Dag 6. Chefen och stolen.
  "v2/n-chef-1": ["chef", "Superstjärna! Jag stod här i fredags och pratade med din stol. Det var ett mycket bra samtal."],
  "v2/n-chef-2": ["chef", "Den avbröt mig inte en enda gång. Ta med dig det."],
  // Dag 6. Leila, och sedan Gunnar i dörren.
  "v2/n-leila-1": ["juridik", "Leila, Juridik. Välkommen hit! Det innebär inget åtagande."],
  "v2/n-leila-2": ["juridik", "Jag har varit här i sex år. Allt jag säger är min privata åsikt. Den delar jag inte."],
  "v2/n-leila-3": ["juridik", "Ett råd bara. Är det viktigt, skriv ner det. Är det jätteviktigt, skicka det till mig."],
  "v2/n-du-skriftligt": ["du", "Kan jag få det skriftligt?"],
  "v2/n-leila-skriftligt": ["juridik", "Oj. Nu tycker jag om dig. Det får du däremot inte skriftligt."],
  "v2/n-du-litar": ["du", "Vi litar väl på varandra här?"],
  "v2/n-leila-litar": ["juridik", "Absolut! Det är därför jag har ett helt arkiv."],
  "v2/n-leila-g1": ["ekonomi", "Ursäkta. Jag söker ett kvitto."],
  "v2/n-leila-g2": ["juridik", "Nej, Gunnar. Nu har du inte frågat, och jag har inte hört det."],
  "v2/n-leila-g3": ["ekonomi", "Jag har skrivit upp att jag frågade."],
  "v2/n-leila-g4": ["juridik", "Så klart du har. Ser du? Så gör man."],

  // Dag 7. Niklas är ledarmaterial.
  "v2/n-niklas-1": ["bastisen", "Du, chefen sa att jag är ledarmaterial. Jag frågade vilket material. Han skulle återkomma."],
  "v2/n-niklas-2": ["bastisen", "Vad tror du? Skulle jag passa som chef?"],
  "v2/n-du-bra-chef": ["du", "Du skulle bli jättebra."],
  "v2/n-niklas-bra-chef": ["bastisen", "Tack. Det har ingen sagt förut. Det ska jag komma ihåg."],
  "v2/n-du-vill-du": ["du", "Vill du det, då?"],
  "v2/n-niklas-vill-du": ["bastisen", "Nej. Men det verkar inte vara så man väljer dem."],
  // Dag 7. Fanny vill ha ballonger, Sassa vill se ordern.
  "v2/n-ballong-1": ["marknad", "Där är du ju! Vi måste fira Nordvik! Jag tänker ballonger!"],
  "v2/n-ballong-2": ["stjarnan", "Vad har de köpt?"],
  "v2/n-ballong-3": ["marknad", "Det är det som är så fint. Det får var och en känna själv."],
  "v2/n-ballong-4": ["stjarnan", "Jag menar vad det står på ordern."],
  "v2/n-ballong-5": ["marknad", "Ha ha! Sassa är så rolig. Men du, vad står det på ordern?"],
  "v2/n-du-inte-klar": ["du", "Den är inte riktigt klar än."],
  "v2/n-ballong-inte-klar": ["marknad", "Inte riktigt klar än! Åh. Det blir rubriken."],
  "v2/n-du-ingen-order": ["du", "Det finns ingen order."],
  "v2/n-ballong-ingen-1": ["marknad", "Okej! Då stryker vi ballongerna. Men behåller texten."],
  "v2/n-ballong-ingen-2": ["stjarnan", "Så brukar det gå till."],

  // Dag 8. Vidar vill att du sätter dig.
  "v2/n-vidar-1": ["vidar", "Har du en minut? Stäng dörren. Eller låt den stå, det gör ingen skillnad."],
  "v2/n-vidar-2": ["vidar", "Du ser trött ut. Folk undrar. Alltså jag. Är det Nordvik?"],
  "v2/n-du-ingen-affar": ["du", "Det finns ingen affär. Det har aldrig funnits någon."],
  "v2/n-vidar-ingen-affar": ["vidar", "Åh. Tack för att du säger det till mig. Det stannar här. Jag ska bara hämta kaffe."],
  "v2/n-du-mycket-nu": ["du", "Det är bara mycket just nu."],
  "v2/n-vidar-mycket-nu": ["vidar", "Jag förstår precis. Då säger jag att det är något hemma."],
  // Dag 8. Jonas har läst handboken.
  "v2/n-sjuk-1": ["jonas", "Pernilla! Vad bra att du är här! Jag har en fråga om handboken. Får man vara sjuk?"],
  "v2/n-sjuk-2": ["pernilla", "Men Jonas! Klart att man får vara sjuk! Så länge man mår bra."],
  "v2/n-sjuk-3": ["jonas", "Det står att man ska anmäla det dagen innan."],
  "v2/n-sjuk-4": ["pernilla", "Ja! Vi tror så mycket på framförhållning."],
  "v2/n-sjuk-5": ["jonas", "Då måste du bestämma dig nu! Är du sjuk i morgon?"],
  "v2/n-du-frisk": ["du", "Nej. Jag är frisk."],
  "v2/n-sjuk-frisk": ["pernilla", "Underbart! Då litar vi på det."],
  "v2/n-du-kanske": ["du", "Ja. Kanske det."],
  "v2/n-sjuk-kanske-1": ["jonas", "Då fyller jag i den åt dig! Vad vill du ha?"],
  "v2/n-sjuk-kanske-2": ["pernilla", "Ta något kort, vännen."],

  // Dag 9. Stressbollen.
  "v2/n-pernilla-1": ["pernilla", "Hej! Jag kommer med en stressboll! Den är begagnad, så den är redan mjuk."],
  "v2/n-pernilla-2": ["pernilla", "Din företrädare hade den ända till slutet. Kläm du! Det är bara vi som ser."],
  // Dag 9. Sassa vet.
  "v2/n-sassa-1": ["stjarnan", "Nordvik. Den är död nu, va?"],
  "v2/n-du-aldrig-levt": ["du", "Den har aldrig levt."],
  "v2/n-sassa-aldrig-levt": ["stjarnan", "Nej. Jag såg det på siffran. Riktiga affärer har ören."],
  "v2/n-du-paus": ["du", "Vi har en paus i dialogen."],
  "v2/n-sassa-paus": ["stjarnan", "Jaha. Då har jag haft en paus med dem i tre år."],
  // Dag 9. Chefen ska på middag med ledningen (han berättar om den på fredagen).
  "v2/n-middag-1": ["chef", "Superstjärna! Jag ska äta middag med ledningen i kväll. Jag tänkte berätta om Nordvik. Med händerna."],
  "v2/n-middag-2": ["bastisen", "Vad kul! Vad är det de har köpt?"],
  "v2/n-middag-3": ["chef", "Tack, Niklas. Detaljer är din styrka."],
  "v2/n-middag-4": ["chef", "Ge mig en mening. En enda. Resten lägger jag till själv."],
  "v2/n-du-ror": ["du", "Det rör på sig."],
  "v2/n-middag-ror": ["chef", "Det rör på sig! Titta. Jag får gåshud."],
  "v2/n-du-namn-inte": ["du", "Nämn inte Nordvik i kväll."],
  "v2/n-middag-namn-inte": ["chef", "Åh, det är bra. Det är mycket bra. ”Jag får inte nämna Nordvik i kväll.” Tack!"],

  // Dag 10. Sassa, på väg hem. Bara om man har lovat en större affär.
  "v2/n-syster-1": ["stjarnan", "Halleby Logistik, sa du. Lustigt. Min syster sköter inköpen där."],
  "v2/n-du-halsa": ["du", "Vad roligt! Hälsa henne."],
  "v2/n-syster-halsa": ["stjarnan", "Det ska jag göra. Trevlig helg."],
  "v2/n-du-finns-inte": ["du", "Det finns ingen affär med Halleby."],
  "v2/n-syster-finns-inte": ["stjarnan", "Nej. Och jag har ingen syster. Trevlig helg."],
});

Object.assign(SCENER, {
  "v12-tommy": { steg: ["v1/n-tommy-0", "v1/n-tommy-1", "v1/n-tommy-1b", "v1/n-tommy-2", "v1/n-tommy-3", { val: [
    ["Fyll i formuläret", { sag: ["v1/n-du-formular", "v1/n-tommy-formular"], e: { F: 1 } }],
    ["Be om hans nummer", { sag: ["v1/n-du-ringa", "v1/n-tommy-ringa", "v1/n-tommy-4"], e: { E: -2 }, r: { it: 1 }, f: { v1_tommys_nummer: 1 } }] ] }] },
  "v12-hem": { steg: ["v1/n-hem-1", "v1/n-hem-2", "v1/n-hem-3", "v1/n-b-hem"] },
  "v12-fanny": { steg: ["v1/n-fanny-1", "v1/n-fanny-2", "v1/n-fanny-3", { val: [
    ["Skratta åt skärmen", { sag: ["v1/n-du-skratta", "v1/n-fanny-skratta"], e: { F: 2, E: -4 }, r: { marknad: 1 }, f: { v1_bild: "skratt" } }],
    ["Se allvarlig ut", { sag: ["v1/n-du-allvar", "v1/n-fanny-allvar"], e: { E: 2, F: -1 }, f: { v1_bild: "allvar" } }] ] }, "v1/n-fanny-4"] },
  "v12-lunch": { steg: ["v1/n-lunch-1", "v1/n-lunch-2", { val: [
    ["Gå med", { sag: ["v1/n-du-folj", "v1/n-lunch-folj"], e: { E: 3, K: -115 }, r: { bastisen: 1 }, f: { v1_lunch: "bredvid" } }],
    ["Jag har matlåda", { sag: ["v1/n-du-matlada", "v1/n-lunch-matlada"], e: { E: -2, F: 1 }, f: { v1_lunch: "matlada" } }] ] }] },
  "v12-dima": { steg: ["v1/n-dima-0", "v1/n-dima-1", "v1/n-dima-1b", "v1/n-dima-1c", "v1/n-dima-1d", "v1/n-dima-2", "v1/n-b-dima"] },
  "v12-nojda": { steg: ["v1/n-nojda-1", "v1/n-nojda-2", "v1/n-nojda-3", "v1/n-nojda-4", "v1/n-nojda-5", "v1/n-nojda-6", "v1/n-nojda-7"] },
  "v12-gunnar": { steg: ["v1/n-gunnar-1",
    { om: (S) => S.gjort.kvitto === "betalt", da: ["v1/n-gunnar-betalt"] },
    { om: (S) => S.gjort.kvitto === "bluff", da: ["v1/n-gunnar-bluff"] },
    { om: (S) => S.gjort.kvitto === "arligt", da: ["v1/n-gunnar-arligt"] },
    { om: (S) => !S.gjort.kvitto, da: ["v1/n-gunnar-inget"] },
    "v1/n-gunnar-2", { val: [
      ["De är praktiska", { sag: ["v1/n-du-praktiska", "v1/n-gunnar-praktiska"], e: { F: 1, L: 2 }, f: { v1_runda: "praktiska" } }],
      ["Jag litar inte på dem", { sag: ["v1/n-du-misstankta", "v1/n-gunnar-misstankta"], e: { E: -4 }, r: { ekonomi: 1 }, f: { v1_runda: "misstankta" } }] ] }, "v1/n-gunnar-3"] },
  "v12-siffra": { steg: ["v1/n-siffra-1", "v1/n-siffra-2", "v1/n-siffra-3", "v1/n-siffra-4", "v1/n-siffra-5", "v1/n-siffra-6", "v1/n-siffra-7", { val: [
    ["Som Sassa", { sag: ["v1/n-du-som-sassa", "v1/n-siffra-som-sassa"], e: { E: -2 }, r: { stjarnan: 1 }, f: { v1_siffra: "sassa" } }],
    ["Som Niklas", { sag: ["v1/n-du-som-niklas", "v1/n-siffra-som-niklas"], e: { L: 2, E: 2 }, r: { bastisen: 1 }, f: { v1_siffra: "niklas" } }] ] }] },
  "v12-mamma-ringer": { plats: "telefon", namn: "Mamma", steg: ["v1/n-mamma-1", { val: [
    ["Jag säljer", { sag: ["v1/n-du-saljer", "v1/n-mamma-saljer", "v1/n-mamma-saljer-2"], e: { L: 2, E: -2 }, r: { mamma: 1 }, f: { v1_mamma_fick: "bra" } }],
    ["Jag vet inte riktigt", { sag: ["v1/n-du-vetinte", "v1/n-mamma-vetinte"], e: { E: 6 }, f: { v1_mamma_fick: "sant" } }] ] }, "v1/n-mamma-2", "v1/n-mamma-3"] },
  "v12-chef-stolen": { steg: ["v2/n-chef-1", "v2/n-chef-2"] },
  "v12-leila": { steg: ["v2/n-leila-1", "v2/n-leila-2", "v2/n-leila-3", { val: [
    ["Kan jag få det skriftligt?", { sag: ["v2/n-du-skriftligt", "v2/n-leila-skriftligt"], e: { E: -1 }, r: { juridik: 1 } }],
    ["Vi litar väl på varandra?", { sag: ["v2/n-du-litar", "v2/n-leila-litar"], e: { E: 3, F: 1 } }] ] }, "v2/n-leila-g1", "v2/n-leila-g2", "v2/n-leila-g3", "v2/n-leila-g4"] },
  "v12-niklas-material": { steg: ["v2/n-niklas-1", "v2/n-niklas-2", { val: [
    ["Du skulle bli jättebra", { sag: ["v2/n-du-bra-chef", "v2/n-niklas-bra-chef"], e: { L: 1 }, r: { bastisen: 1 }, f: { v2_niklas: "berom" } }],
    ["Vill du det?", { sag: ["v2/n-du-vill-du", "v2/n-niklas-vill-du"], e: { E: 2 }, f: { v2_niklas: "fragade" } }] ] }] },
  "v12-ballonger": { steg: ["v2/n-ballong-1", "v2/n-ballong-2", "v2/n-ballong-3", "v2/n-ballong-4", "v2/n-ballong-5", { val: [
    ["Den är inte klar än", { sag: ["v2/n-du-inte-klar", "v2/n-ballong-inte-klar"], e: { F: 1, L: 4 }, r: { marknad: 1 } }],
    ["Det finns ingen order", { sag: ["v2/n-du-ingen-order", "v2/n-ballong-ingen-1", "v2/n-ballong-ingen-2"], e: { F: -3, L: -4 }, r: { stjarnan: 1 }, f: { v2_ingen_order: 1 } }] ] }] },
  "v12-vidar": { steg: ["v2/n-vidar-1", "v2/n-vidar-2", { val: [
    ["Det finns ingen affär", { sag: ["v2/n-du-ingen-affar", "v2/n-vidar-ingen-affar"], e: { E: 9 }, r: { vidar: 1 }, f: { litade_vidar: 1, v2_vidar_vet: 1 } }],
    ["Det är bara mycket nu", { sag: ["v2/n-du-mycket-nu", "v2/n-vidar-mycket-nu"], e: { E: -3 }, f: { v2_hemma: 1 } }] ] }] },
  "v12-sjuk": { steg: ["v2/n-sjuk-1", "v2/n-sjuk-2", "v2/n-sjuk-3", "v2/n-sjuk-4", "v2/n-sjuk-5", { val: [
    ["Nej, jag är frisk", { sag: ["v2/n-du-frisk", "v2/n-sjuk-frisk"], e: { F: 2, E: -3 }, f: { v2_sjuk: "frisk" } }],
    ["Ja, kanske", { sag: ["v2/n-du-kanske", "v2/n-sjuk-kanske-1", "v2/n-sjuk-kanske-2"], e: { E: 5, F: -2 }, r: { jonas: 1 }, f: { v2_sjuk: "kanske" } }] ] }] },
  "v12-pernilla-boll": { steg: ["v2/n-pernilla-1", "v2/n-pernilla-2"] },
  "v12-sassa-nordvik": { steg: ["v2/n-sassa-1", { val: [
    ["Den har aldrig levt", { sag: ["v2/n-du-aldrig-levt", "v2/n-sassa-aldrig-levt"], e: { L: -4, F: -2 }, r: { stjarnan: 1 }, f: { litade_sassa: 1 } }],
    ["Vi har en paus", { sag: ["v2/n-du-paus", "v2/n-sassa-paus"], e: { L: 3, E: 2 }, r: { stjarnan: -1 } }] ] }] },
  "v12-middag": { steg: ["v2/n-middag-1", "v2/n-middag-2", "v2/n-middag-3", "v2/n-middag-4", { val: [
    ["Det rör på sig", { sag: ["v2/n-du-ror", "v2/n-middag-ror"], e: { F: 3, L: 5 }, r: { chef: 1 }, f: { v2_middag: "ror" } }],
    ["Nämn inte Nordvik", { sag: ["v2/n-du-namn-inte", "v2/n-middag-namn-inte"], e: { E: -4, L: 2 }, f: { v2_middag: "namn_inte" } }] ] }] },
  "v12-sassa-syster": { om: (S) => S.gjort.v2 === "storre" || S.gjort.v2 === "jonas", steg: ["v2/n-syster-1", { val: [
    ["Hälsa henne!", { sag: ["v2/n-du-halsa", "v2/n-syster-halsa"], e: { L: 3 }, r: { stjarnan: -1 }, sen: [3, "v12-syster"] }],
    ["Det finns ingen affär", { sag: ["v2/n-du-finns-inte", "v2/n-syster-finns-inte"], e: { F: -3, L: -4, E: 4 }, r: { stjarnan: 1 }, f: { litade_sassa: 1 } }] ] }] },
});

Object.assign(DAGPLAN, {
  1: { mitt: ["v12-tommy"], kvall: ["v12-hem"] },
  2: { mitt: ["v12-fanny", "v12-lunch"] },
  3: { morgon: ["v12-dima"], mitt: ["v12-nojda"] },
  4: { mitt: ["v12-gunnar", "v12-siffra"] },
  5: { kvall: ["v12-mamma-ringer"] },
  6: { morgon: ["v12-chef-stolen"], mitt: ["v12-leila"] },
  7: { morgon: ["v12-niklas-material"], mitt: ["v12-ballonger"] },
  8: { mitt: ["v12-vidar", "v12-sjuk"] },
  9: { morgon: ["v12-pernilla-boll"], mitt: ["v12-sassa-nordvik", "v12-middag"] },
  10: { kvall: ["v12-sassa-syster"] },
});

// ---------- Pernillas onboardinglista ----------
// Man klickar på en punkt och får text. Har den val visas de efter texten.
const INTRODUKTION = [
  { dag: 1, namn: "Hämta passerkort", text: "Kortet låg färdigt i receptionen. Bilden föreställer någon annan. ”Den tar vi om sen”, sa de. Det öppnar alla dörrar utom din.", e: { F: 1 } },
  { dag: 1, namn: "Hitta toaletten", text: "Den har kodlås. Koden är din företrädares födelsedag. Alla kan den. Den är på onsdag.", e: { E: 2 } },
  { dag: 1, namn: "Läs personalhandboken", text: "Den är på 180 sidor. Längst ner finns en ruta där det står: Jag har läst och förstått.", val: [
    ["Läs den", { text: "Du hann till kapitlet om hur man lämnar tillbaka saker. Det var det längsta.", e: { E: -6, F: 1 }, f: { v1_handbok: "laste" } }],
    ["Kryssa i rutan", { text: "Klart på fyra sekunder. Systemet gratulerade dig till ett nytt rekord.", e: { E: 2, L: 1 }, f: { v1_handbok: "kryssade" } }] ] },
  { dag: 2, namn: "Installera skrivaren", text: "Det finns två skrivare. Den gamla heter NYA. Ditt första papper kom ut på våningen över. Någon där har läst ditt anställningsavtal.", e: { E: -3 } },
  { dag: 2, namn: "Lär dig förkortningarna", text: "Listan är sju sidor lång. Du frågade vad en av dem betyder. Det blev en livlig diskussion, och sedan ett möte.", e: { E: -2, F: 1 } },
  { dag: 3, namn: "Kurs i informationssäkerhet", text: "Tjugo minuter film om att aldrig klicka på okända länkar. För att bli godkänd klickar man på en länk.", e: { E: -3, F: 1 } },
  { dag: 3, namn: "Ange närmast anhörig", text: "Rutan var redan ifylld. Det står Pernilla.", val: [
    ["Byt till mamma", { text: "Systemet frågade om du var säker. Efter en stund frågade Pernilla också.", e: { F: -1 }, r: { mamma: 1 }, f: { v1_anhorig: "mamma" } }],
    ["Låt det stå", { text: "Pernilla skickade ett hjärta. Hon har lagt in din födelsedag. Och din blodgrupp.", e: { F: 2, E: -2 }, r: { pernilla: 1 }, f: { v1_anhorig: "pernilla" } }] ] },
  { dag: 4, namn: "Förbered dig på forecastmötet", text: "I morgon säger alla en siffra, och du är sist. Det finns en mall. Den har en ruta för siffran och ingen för hur du kom fram till den.", val: [
    ["Räkna på riktigt", { text: "Du gick igenom alla kunder och fick fram noll. Du räknade om. Nu är du i alla fall förberedd.", e: { E: -5, F: 2, L: -2 }, f: { v1_forberedd: "raknade" } }],
    ["Fråga vad man brukar säga", { text: "Vidar svarade: ”Lite mer än du vågar.” Du skrev upp det.", e: { L: 3, E: 1 }, r: { vidar: 1 }, f: { v1_forberedd: "fragade" } }] ] },
  { dag: 4, namn: "Lär känna kollegorna", text: "Du bokade en kvart med var och en. Alla tackade ja och flyttade till samma tid. Ingen kom, för de såg att du var fullbokad.", e: { E: -2 } },
  { dag: 5, namn: "Fira din första vecka", text: "Det kom konfetti på skärmen i fyra sekunder. Sedan en fråga: Var firandet relevant för din roll?", e: { E: 3 } },
  { dag: 6, namn: "Välj din värdering", text: "Bolaget har fyra värderingar: Mod, Värme, Fart och Tillit. Värmen är slut. Välj den som är mest du.", val: [
    ["Mod", { text: "Mod måste godkännas av närmaste chef. Du ligger i kö.", e: { F: -1, E: 2 }, f: { v2_vardering: "mod" } }],
    ["Tillit", { text: "Tack! För att gå vidare behöver du legitimera dig.", e: { F: 1 }, f: { v2_vardering: "tillit" } }],
    ["Fart", { text: "Sparat. Du valde på två sekunder. Det står i din akt, som något positivt.", e: { F: 2, E: -3 }, f: { v2_vardering: "fart" } }] ] },
  { dag: 7, namn: "Utvärdera din introduktion", text: "Tio frågor, skala från fyra till fem. Fritextfältet rymmer tio tecken. Du skrev ”Jättebra!” Det fick precis plats.", e: { F: 1 } },
  { dag: 7, namn: "Skriv ett brev till dig själv", text: "Brevet öppnas om ett år. Pernilla postar det, om du är kvar. Skriv precis vad du tänker. Det är bara du som ska läsa.", val: [
    ["Skriv något fint", { text: "Du skrev att allt nog ordnade sig. Det lät mer som en fråga när du läste det igen.", e: { E: -1, F: 1 }, f: { v2_brev: "fint" } }],
    ["Skriv precis vad du tänker", { text: "Pernilla hörde av sig efter en kvart. ”Stavfelet i mitten har jag rättat”, skrev hon.", e: { E: 5, F: -2 }, f: { v2_brev: "arligt" } }] ] },
  { dag: 8, namn: "Välkomna din efterträdare", text: "Sista punkten! Skriv några rader till den som kommer efter dig. Alla gör det i vecka två, medan man fortfarande minns hur det var.", val: [
    ["Skriv något användbart", { text: "Du skrev en hel sida och sparade den i mappen. Där låg det redan elva välkomstbrev. Inget hade öppnats.", e: { E: -4, F: 1 }, f: { v2_eftertradare: "anvandbart" } }],
    ["Skriv ”Välkommen!”", { text: "Pernilla tackade. Hon har fyllt i resten. Det slutar med: Ganska plötsligt.", e: { E: 2 }, f: { v2_eftertradare: "kort" } }] ] },
];

// ---------- ögonblick, hela spelet ----------
OGONBLICK.push(
  // Vecka 1: allt är vänligt
  { fran: 1, till: 3, rubrik: "Pernilla skriver …", text: "Pernilla slutade skriva." },
  { fran: 1, till: 1, rubrik: "Du har lagts till i ”Alla”", text: "Gruppen har 212 medlemmar och tre meddelanden." },
  { fran: 1, till: 2, rubrik: "Din stol", text: "Den är inställd för någon längre. Spaken går trögt." },
  { fran: 1, till: 2, rubrik: "Välkommen tillbaka!", text: "Datorn hälsar med ett annat namn." },
  { fran: 1, till: 4, rubrik: "Post till ditt skrivbord", text: "Kuvertet är ställt till din företrädare. Någon har redan öppnat det." },
  { fran: 2, till: 4, rubrik: "Kalendern", text: "Någon tackade nej till ett möte du inte visste att du hade kallat till." },
  { fran: 2, till: 5, rubrik: "Vidar gillade ditt meddelande", text: "Du har inte skickat något meddelande till Vidar." },
  { fran: 2, till: 5, rubrik: "Delat dokument: ”Nya, del 2”", text: "Du har inte behörighet. Vill du be om åtkomst?" },
  { fran: 3, till: 5, rubrik: "Chefen vinkade", text: "Han vinkade till någon bakom dig." },
  { fran: 3, till: 3, rubrik: "Födelsedag i dag", text: "Din företrädare fyller år. Elva kollegor har skrivit grattis till din telefon." },
  { fran: 3, till: 6, rubrik: "Ny gruppchatt: ”Lunch?”", text: "Du lades till klockan 13.05." },
  { fran: 4, till: 5, rubrik: "Möte flyttat", text: "”Avstämning, den nya” har flyttats till ett mindre rum." },
  { fran: 4, till: 7, om: (S) => S.gjort.v1_enkat === "vilsen", rubrik: "Enkätresultat", text: "Trivsel: 99 procent. Någon har ringat in den sista procenten." },
  { fran: 2, till: 6, om: (S) => S.gjort.v1_kopp === "tog", rubrik: "I köket", text: "Det blev tyst när du hällde upp kaffe. Sedan pratade alla om vädret." },
  { fran: 3, till: 8, om: (S) => S.gjort.v1_stol === "lamnad", rubrik: "Din gamla stol", text: "Den står i ett mötesrum nu. Ingen sitter i den." },
  { fran: 4, till: 9, om: (S) => S.gjort.v1_bild === "allvar", rubrik: "Fanny har sparat en bild", text: "Filen heter ”om_det_behovs”." },
  { fran: 4, till: 8, om: (S) => S.gjort.v1_handbok === "kryssade", rubrik: "Personalhandboken, ny version", text: "Ändringarna gäller från i dag. Du har redan godkänt dem." },
  { fran: 5, till: 5, rubrik: "Trevlig helg!", text: "Pernilla hälsar det till alla som är kvar på måndag." },
  // Vecka 2: någon har börjat räkna
  { fran: 6, till: 8, rubrik: "Din siffra har öppnats", text: "Visad av 14 personer. Du känner igen fem." },
  { fran: 6, till: 9, rubrik: "Kalendern", text: "Birgitta, som du inte har träffat, har tittat på din onsdag." },
  { fran: 6, till: 10, rubrik: "Sökning i kundregistret", text: "”Nordvik” är veckans vanligaste sökord." },
  { fran: 6, till: 9, om: (S) => S.gjort.v1 === "hogst", rubrik: "Ny gruppchatt: ”Stjärnorna”", text: "Du är med. Sassa har lämnat gruppen." },
  { fran: 6, till: 9, om: (S) => S.gjort.v1 === "noll", rubrik: "Gruppchatten ”Säljhjälp”", text: "Du har tagits bort. Ingen skrev något om det." },
  { fran: 7, till: 10, rubrik: "Chefen skriver …", text: "Det har stått så i en timme." },
  { fran: 7, till: 10, rubrik: "Missat samtal", text: "Från din egen anknytning." },
  { fran: 7, till: 9, om: (S) => S.gjort.v2_schema === "sant", rubrik: "Schemat laddades ner", text: "Från våning sju. Hissen har sex knappar." },
  { fran: 7, till: 12, om: (S) => S.gjort.litade_vidar, rubrik: "I korridoren", text: "Två personer slutade prata. En av dem log mot dig, lite för länge." },
  { fran: 8, till: 10, rubrik: "Ditt skrivbord är bokat", text: "Från och med den första. Bokningen är preliminär." },
  { fran: 8, till: 10, om: (S) => S.gjort.v2_kamera, rubrik: "Tommy, IT", text: "”Räta på ryggen”, skrev han. Inget mer." },
  { fran: 9, till: 9, om: (S) => S.gjort.v2_sjuk === "kanske", rubrik: "Krya på dig!", text: "Enligt systemet är du sjuk i dag. Dina möten är kvar." },
  { fran: 8, till: 12, om: (S) => (S.gjort.delegerat || 0) > 2, rubrik: "Jonas har köpt en hålslagare", text: "Den tar fyrtio sidor åt gången." },
  { fran: 9, till: 10, rubrik: "Någon svarade alla", text: "Meddelandet drogs tillbaka. Du hann läsa ”tycker synd om”." },
  { fran: 9, till: 11, om: (S) => S.gjort.v2_hemma, rubrik: "En blomma på ditt bord", text: "På kortet står det: Hoppas att det ordnar sig hemma." },
  { fran: 10, till: 10, rubrik: "Avtalet för växterna", text: "Växten bredvid dig har fått förlängt till 2031." },
  // Vecka 3: man blir sedd
  { fran: 11, till: 12, rubrik: "Elsa har delat sina anteckningar", text: "Rubrik: ”Frågor ingen svarade på”. Tre sidor." },
  { fran: 11, till: 13, rubrik: "Elsas schema", text: "Du står som ”erfaren kollega”. Du har varit här i två veckor." },
  { fran: 11, till: 12, rubrik: "Ändrad rubrik", text: "”Kaffe med Birgitta” heter nu ”Birgitta”." },
  { fran: 12, till: 13, rubrik: "Chefen har delat ditt inlägg", text: "Han skrev att han var stolt. Han länkade till någon annan." },
  { fran: 12, till: 14, rubrik: "Passerkortet", text: "Det öppnade i dag en dörr som det inte har öppnat förut." },
  { fran: 12, till: 15, om: (S) => S.rel.stjarnan > 0, rubrik: "Sassa höll en plats", text: "Hon la en jacka på stolen. Hon säger att den bara låg där." },
  { fran: 12, till: 15, om: (S) => S.rel.stjarnan < 0, rubrik: "Sassa har låst sitt ark", text: "Alla har fått det nya lösenordet. Nästan alla." },
  { fran: 14, till: 14, rubrik: "Chefen: ”Hur gick det i går?”", text: "Sedan: ”Bara nyfiken.” Sedan: ”Vad sa hon?”" },
  { fran: 14, till: 15, om: (S) => S.gjort.skip === "sann", rubrik: "Nytt möte, utan titel", text: "Birgitta och chefen. Trettio minuter. Det tog åtta." },
  { fran: 14, till: 15, rubrik: "Små kort i skrivaren", text: "Någon har skrivit ut allas namn. Ditt ligger överst. Eller underst." },
  { fran: 14, till: 15, rubrik: "Madeleine, vd, har läst", text: "Du har inte skickat något till Madeleine." },
  { fran: 13, till: 17, om: (S) => S.gjort.v2_affisch === "tryckt" || S.gjort.v2_affisch === "annat", rubrik: "Affischen i trapphuset", text: "Någon har ritat ett litet frågetecken efter ”vann”." },
  { fran: 14, till: 18, om: (S) => S.gjort.kvitto === "bluff", rubrik: "Gunnar har lånat en lupp", text: "Den kvitterades ut från förrådet klockan 08.02." },
  { fran: 14, till: 18, om: (S) => S.gjort.kvitto === "betalt", rubrik: "Banken: insättning, 12 kronor", text: "Den drogs tillbaka efter en minut." },
  { fran: 11, till: 15, om: (S) => S.gjort.v2_lappen === "last", rubrik: "Längst in", text: "Dima N. tittade upp när du gick förbi. Det brukar inte hända." },
  { fran: 15, till: 15, rubrik: "Månadsmötet, bordsplacering", text: "I går satt du vid dörren. I dag sitter du bredvid vd:n." },
  { fran: 11, till: 15, om: (S) => S.E < 35, rubrik: "Hälsoappen", text: "Du har gått 412 steg i dag. Alla till samma skrivare." },
  // Vecka 4: pilarna flyttas
  { fran: 16, till: 16, rubrik: "Niklas har bytt profilbild", text: "Det är samma bild, men med kavaj." },
  { fran: 16, till: 17, rubrik: "Gruppchatten ”Padel”", text: "Heter nu ”Ledningsforum”. Du är inte med." },
  { fran: 16, till: 18, rubrik: "Chefen gillade ett gammalt inlägg", text: "Ditt, från första dagen. Han har aldrig gillat något förut." },
  { fran: 16, till: 19, om: (S) => S.gjort.v2_niklas === "berom", rubrik: "Niklas skickade en tumme", text: "”Du sa det först”, skrev han." },
  { fran: 17, till: 17, rubrik: "Adrian vill lägga till dig", text: "Ni har 212 gemensamma kontakter. Han började i dag." },
  { fran: 17, till: 19, rubrik: "Whiteboarden", text: "Fyra rutor. I en av dem har någon suddat extra noga." },
  { fran: 17, till: 20, rubrik: "Vidar har läst ditt meddelande", text: "Klockan 09.14. Och 09.31. Och 10.02." },
  { fran: 18, till: 19, om: (S) => S.rel.vidar < 1, rubrik: "Du har tagits bort ur ”Fredagsfika”", text: "Av Vidar. Han skrev att det måste vara något fel." },
  { fran: 18, till: 20, om: (S) => S.gjort.litade_vidar, rubrik: "Någon citerade dig i dag", text: "Ordagrant. Du har bara sagt det till en person." },
  { fran: 18, till: 20, rubrik: "Vattenautomaten", text: "Serviceavtalet är uppsagt. Bara på er våning." },
  { fran: 18, till: 20, rubrik: "Chefen vid kaffemaskinen", text: "Han frågade vilken knapp man trycker på. Han har aldrig hämtat eget." },
  { fran: 19, till: 20, rubrik: "Nytt fält i din profil", text: "”Ersättare vid frånvaro: Elsa.” Du har inte fyllt i det." },
  { fran: 16, till: 20, om: (S) => S.rel.jonas > 0, rubrik: "Jonas försvarade dig", text: "Han räknade upp allt du har bett honom om. Allt." },
  { fran: 16, till: 20, om: (S) => S.rel.jonas < 0, rubrik: "Jonas går en kurs", text: "Den heter ”Att dokumentera rätt”. Han sitter längst fram." },
  { fran: 16, till: 20, om: (S) => S.kan.system > 0, rubrik: "Tre olästa frågor", text: "Alla börjar likadant: ”Du som kan systemet …”" },
  { fran: 20, till: 20, rubrik: "Kalendern, nästa vecka", text: "Alla lediga tider är upptagna. Det står ”Prel.” på dem." },
  // Vecka 5: samma röst
  { fran: 21, till: 21, rubrik: "Ny kanal: ”Framtidsresan”", text: "Det går att läsa men inte att svara." },
  { fran: 21, till: 22, rubrik: "Pernilla har köpt näsdukar", text: "Storpack. De står i receptionen, i en fin korg." },
  { fran: 21, till: 23, rubrik: "Mötesrummet ”Horisont”", text: "Någon har vänt på stolarna, så att man sitter med ryggen mot fönstret." },
  { fran: 21, till: 23, rubrik: "Adrian undrar hur du stavas", text: "”Bara för listan”, skrev han. Sedan ändrade han till ”bara för ordningens skull”." },
  { fran: 22, till: 23, rubrik: "Öppna dörrar", text: "Alla är stängda i dag. Du visste inte att de gick att stänga." },
  { fran: 22, till: 23, rubrik: "Dima N. är online", text: "Fyra direktörer väntar på svar i samma tråd." },
  { fran: 22, till: 24, rubrik: "Sassa har städat sitt skrivbord", text: "Det var städat förut också. Nu är det tomt." },
  { fran: 22, till: 24, rubrik: "Kaffet är gratis i dag", text: "Gunnar godkände det själv. Han ville inte säga varför." },
  { fran: 23, till: 24, rubrik: "Jonas har fått en ny titel", text: "Han frågade om du ville bli hans första ärende. ”Som en rolig grej.”" },
  { fran: 23, till: 24, om: (S) => S.kan.makro > 0, rubrik: "Någon har låst din rad", text: "I ett ark du inte får se. Lösenordet är Dimas." },
  { fran: 23, till: 24, om: (S) => !S.kan.makro && !S.kan.system, rubrik: "Kolumnen ”Unik kunskap”", text: "Papperet låg kvar i skrivaren. På din rad stod ett streck." },
  { fran: 24, till: 24, rubrik: "Niklas skriver …", text: "”Förlåt på förh” Sedan försvann det." },
  { fran: 24, till: 24, rubrik: "Kalendern, i morgon", text: "Tio minuter var. Någon har bokat dem i bokstavsordning. Nästan." },
  { fran: 25, till: 25, om: (S) => S.gjort.pekade === "vidar", rubrik: "Vidars lampa är grå", text: "Den brukar vara den första som lyser på morgonen." },
  { fran: 25, till: 25, rubrik: "En flyttlåda vid ditt bord", text: "Någon hämtade den efter en stund. ”Fel bord”, sa de. ”Förlåt.”" },
  // Vecka 6: högst upp är det tyst
  { fran: 26, till: 26, rubrik: "Gruppen ”Alla”", text: "138 medlemmar. Ingen har skrivit hej då." },
  { fran: 26, till: 27, rubrik: "Autosvar", text: "”Jag har gått vidare. Kontakta i stället:” Sedan står det ditt namn." },
  { fran: 26, till: 28, rubrik: "Kaffemaskinen", text: "Det är ingen kö längre. Det är inte lika gott." },
  { fran: 26, till: 28, rubrik: "Företrädarens konto är borta", text: "Du är nu det äldsta kontot på den här datorn." },
  { fran: 27, till: 27, rubrik: "Gunnar har hämtat en mapp", text: "Den är tjock för att handla om 12 kronor." },
  { fran: 27, till: 28, om: (S) => S.gjort.v2_parm, rubrik: "En pärm bärs förbi", text: "Ditt namn står på ryggen. Jonas vinkar glatt." },
  { fran: 27, till: 28, om: (S) => S.gjort.skriftligt, rubrik: "Leila har öppnat ett gammalt mejl", text: "Hon skickade en tumme. Hon brukar inte skicka tummar." },
  { fran: 27, till: 29, om: (S) => S.L > 60, rubrik: "Summan stämmer inte", text: "Cellen blev röd en sekund. Sedan blev den grön igen. Du rörde ingenting." },
  { fran: 28, till: 28, rubrik: "Hissen stannade på våning sju", text: "Det är heltäckningsmatta. Man hör inte om någon går bakom en." },
  { fran: 28, till: 29, rubrik: "Madeleine tappade ett kort", text: "Ditt namn står på det. På baksidan: ”Fråga om”." },
  { fran: 28, till: 29, rubrik: "Någon hälsade på dig i trappan", text: "De sa chefen. Du vände dig om för att se vem som kom." },
  { fran: 28, till: 29, om: (S) => S.gjort.elsa === "larde", rubrik: "Elsa har rättat ett fel åt dig", text: "Det syns bara i historiken. Klockan 23.40. Hon har inte nämnt det." },
  { fran: 28, till: 29, om: (S) => S.gjort.elsa === "utnyttjade", rubrik: "Elsa har bytt bakgrundsbild", text: "Det är utsikten från din plats." },
  { fran: 29, till: 29, rubrik: "Mamma skriver …", text: "”Du behöver inte svara. Jag ser att du är online.”" },
  { fran: 29, till: 30, rubrik: "Ny annons på hemsidan", text: "Säljare sökes. Bilden är på dig, från din första vecka." },
  { fran: 30, till: 30, rubrik: "Du har fått en ny lampa", text: "Den lyser grönt vad du än gör. Alla på våning sju har en sådan." },
  { fran: 30, till: 30, rubrik: "Pernilla knackar", text: "Hon har aldrig knackat förut." },
);
