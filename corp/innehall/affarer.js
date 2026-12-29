// =====================================================================
//  AFFÄRER – 26 sätt att göra affärer på, och 16 nya kunder att ringa
//
//  Varje affär har en egen väg in. Formatet står i VARLDEN.md.
//  Efterspelen (SENARE) ligger direkt efter affärerna, i samma ordning.
//  De nya kunderna i Tratten (CRM_FLER) och deras röster (KUND_ROSTER)
//  ligger längst ner.
// =====================================================================

// ---------- vecka 1 ----------
AFFARER.push(
  // Vad lovade företrädaren?
  { id: "visitkortet", namn: "Bergdala Fönster", typ: "Visitkort", fran: 2, varde: 0.15,
    hur: "I översta lådan låg ett visitkort. På baksidan stod det, med din företrädares handstil: Ring INTE före tisdag. Det är tisdag.",
    steg: [
      { text: "Ann-Louise, platschef på Bergdala Fönster. Kortet är mjukt i hörnen, som om någon har burit runt på det. Numret går fram.", val: [
        { k: "Säg att du tar över", text: "Ann-Louise lät lättad. ”Då vet du ju vad vi kom överens om.” Du sa ja. Det gick snabbast så.", till: 1, vanta: 1, e: { L: 2 } },
        { k: "Säg att du inte vet någonting", text: "”Skönt att någon säger det”, sa Ann-Louise. Sedan läste hon upp allt som var lovat. Det tog en stund.", till: 2, vanta: 1, e: { F: 1, E: -3 } },
        { k: "Slå upp dem i säljsystemet först", kraver: { kan: { system: 1 } }, text: "Där låg en anteckning: tio licenser till halva priset, och att någon av er kommer på sextioårsfesten.", till: 2, vanta: 0, e: { F: 1 } } ] },
      { text: "Ann-Louise har bett er ekonomiavdelning om en faktura ”enligt överenskommelse”. Gunnar undrar vilken.", val: [
        { k: "Gissa på tjugo procents rabatt", chans: .4, text: "”Var det inte mer?” sa hon. Sedan skrev hon på ändå. Hon hade väntat sedan i mars.", till: "salt", varde: 0.12, prov: 1200, e: { F: 2 }, miss: { text: "”Det var halva”, sa hon. ”Och du sa att du visste.” Hon lät mest trött.", till: "dod", e: { F: -2 } } },
        { k: "Fråga henne vad som var sagt", text: "Det blev tyst. ”Du sa ju att du visste.” Sedan läste hon upp det. Halva priset och ett kalas.", till: 2, vanta: 0, e: { F: -1 } },
        { k: "Rapportera den som överenskommen", text: "Den låg redan i systemet sedan i våras, visade det sig. Nu ligger den där två gånger.", till: "luft", varde: 0.3, e: { F: 2, L: 5 } } ] },
      { text: "Halva priset lovades av någon som inte jobbar kvar. Och i kväll fyller Ann-Louises chef sextio. De har dukat för en från er.", val: [
        { k: "Stå fast vid halva priset", text: "Påskrivet samma dag. Gunnar frågade vem som hade godkänt priset. Den personen gick inte att nå.", till: "salt", varde: 0.07, prov: 700, e: { F: 2, L: -2 }, r: { ekonomi: -1 } },
        { k: "Gå på festen och nämn inte priset", text: "Du hamnade vid släktbordet. Någon frågade hur länge ni hade varit ett par. Dagen efter kom beställningen, till fullt pris.", till: "salt", varde: 0.15, prov: 1500, e: { F: 2, E: -7, L: -2 }, sen: [4, "aff-visitkort"] },
        { k: "Säg att löftet slutade med personen", text: "Juridiskt var det korrekt. ”Det är säkert korrekt”, sa Ann-Louise, och la på.", till: "dod", e: { F: -1, E: 2 }, r: { juridik: 1 } } ] } ] },

  // Den som säljer till er blir kund. Men ni tänker säga upp avtalet.
  { id: "kaffet", namn: "Alsta Automatkaffe", typ: "Leverantör", fran: 3, varde: 0.08,
    hur: "Mannen som fyller på kaffeautomaten frågade vad ni egentligen gör här. Du var den första som försökte svara.",
    steg: [
      { text: "Han heter Roland och äger firman. Elva anställda, trettio automater, allt på papper. ”Vad kostar sånt där?” säger han och häller i mjölkpulver.", val: [
        { k: "Fråga vad pappren kostar honom", text: "Han visste det på kronan. Han hade det på ett papper.", till: 1, vanta: 1, e: { F: 1, E: -2 } },
        { k: "Säg priset direkt", text: "Roland nickade. ”Det är mer än vad ni betalar för kaffet.” Han lät inte sur. Han bara räknade.", till: 1, vanta: 0 },
        { k: "Lova att återkomma", text: "Roland har fyllt på här i nio år. Han vet hur länge folk brukar vara borta när de säger så.", till: 1, vanta: 2, e: { E: 2 } } ] },
      { text: "Gunnar tänker säga upp kaffeavtalet på fredag. Det vet inte Roland. Han undrar vilken dag han kan komma och skriva på.", val: [
        { k: "Låt honom skriva på först", text: "Han skrev under mot automatens lock. Dagen efter blev han uppsagd av samma företag.", till: "salt", varde: 0.08, prov: 800, e: { F: 2, L: -1 }, sen: [2, "aff-kaffe"] },
        { k: "Varna Roland", text: "Roland satte sig på en kartong med muggar. ”Det brukar man få veta av nästa leverantör”, sa han.", till: 2, vanta: 0, e: { E: -2 }, r: { ekonomi: -1 } },
        { k: "Be Gunnar behålla kaffet", kraver: { rel: { ekonomi: 1 } }, text: "Gunnar bad om ett underlag. Du skrev att alternativet var te. Kaffet är kvar, och Roland skrev på.", till: "salt", varde: 0.08, prov: 800, e: { F: 3 }, r: { vidar: 1 } } ] },
      { text: "Roland har tänkt. ”Jag köper av er om ni köper av mig. Är det så det går till?”", val: [
        { k: "Ja, precis så går det till", text: "Två affärer på en förmiddag. Ingen av er tjänade något, men båda fick skriva upp en kund.", till: "salt", varde: 0.08, prov: 800, e: { F: 2, L: 2 }, r: { ekonomi: -1 } },
        { k: "Nej. Köp bara om du behöver det", chans: .6, text: "Han tänkte i en hel påfyllning. Sedan köpte han. Han behövde det.", till: "salt", varde: 0.1, prov: 1000, e: { F: 3 }, miss: { text: "Han tänkte i en hel påfyllning. Han behövde det inte. Du fick en choklad.", till: "dod", e: { E: 5 } } },
        { k: "Rapportera ett strategiskt partnerskap", text: "Chefen bad att få träffa partnern. Han stod vid automaten i går, sa du. ”Han med pulvret?”", till: "luft", varde: 0.5, e: { F: 1, L: 6 } } ] } ] },

  // Du vet något du inte borde veta
  { id: "felskickat", namn: "Ekhaga Hotell", typ: "Fel adress", fran: 4, varde: 0.2,
    hur: "Ett mejl till en säljare hos konkurrenten hamnade hos dig. Det innehåller klagomål, priser och orden ”mellan oss”.",
    steg: [
      { text: "Ekhaga Hotell är trötta på sin leverantör. De betalar 1 100 kronor per licens och tror att alla gör det. Avtalet går ut om en månad.", val: [
        { k: "Ring dem, som av en slump", text: "”Vilket sammanträffande”, sa hotellchefen. Hon sa det två gånger.", till: 2, vanta: 0, e: { L: 2 } },
        { k: "Svara att mejlet kom fel", text: "Hotellchefen svarade inom en minut. Först ”Oj”. Sedan ”Har du läst det?”", till: 1, vanta: 0, e: { F: 1 } },
        { k: "Fråga Leila vad man får göra", text: "Hon ringde upp. ”Det du har läst har du läst. Men skriv till dem att du har fått det. I dag.” Du skrev.", till: 1, vanta: 1, e: { E: -2 }, r: { juridik: 1 } } ] },
      { text: "Det ligger ett mejl till i inkorgen, från hotellchefen: ”Har du läst det?”", val: [
        { k: "”Ja. Allt.”", text: "Det dröjde en dag. Sedan: ”Bra, då slipper jag förklara. Vad kostar ni?”", till: 3, vanta: 1, e: { F: 1 } },
        { k: "”Bara rubriken.”", text: "Rubriken var ”Vad vi betalar i dag, 1 100 kronor”. Hon frågade om du hade läst hela rubriken.", till: 2, vanta: 0, e: { F: -1, L: 1 } },
        { k: "Radera det och glöm siffran", text: "Mejlet försvann direkt. Siffran tog längre tid.", till: "dod", e: { E: 3 } } ] },
      { text: "Hon vill ha ditt pris. Hon vill också veta hur det kommer sig att du hör av dig just nu. ”Har de sagt något?”", val: [
        { k: "Berätta om mejlet", text: "Hon skrattade länge. Sedan bad hon dig läsa upp det, för hon mindes inte hur arg hon hade varit.", till: 3, vanta: 0, e: { F: 1, E: -2 } },
        { k: "”1 099 kronor”", chans: .5, text: "Hon läste siffran två gånger. ”En krona”, sa hon. Hon tog den ändå.", till: "salt", varde: 0.2, prov: 2000, e: { F: 2, L: 3 }, sen: [4, "aff-ekhaga"], miss: { text: "”En krona billigare”, sa hon. ”Vilken träffsäkerhet.” Sedan ville hon tala med någon annan. Hos någon helt annan.", till: "dod", e: { F: -3 } } },
        { k: "Rapportera dem som vunna", text: "Chefen frågade hur du hade gjort. Du sa att de själva hade hört av sig. Det var sant.", till: "luft", varde: 0.4, e: { F: 2, L: 6 } } ] },
      { text: "Hon är beredd att byta. ”Säg vad ni brukar ta”, säger hon. ”Inte vad du vet att jag betalar.”", val: [
        { k: "Fråga vad hon tycker är rimligt", chans: .5, text: "”Tusen?” sa hon. Hon hade hunnit vänja sig.", till: "salt", varde: 0.2, prov: 2000, e: { F: 2, L: -1 }, miss: { text: "”Femhundra”, sa hon. Hon hade hunnit lära sig.", till: "salt", varde: 0.08, prov: 800, e: { F: 1 } } },
        { k: "”750, som alla andra”", text: "Hon räknade baklänges på fyra år hos konkurrenten. Det hördes att hon räknade.", till: "salt", varde: 0.14, prov: 1400, e: { F: 3, L: -3 } },
        { k: "”900, och någon som svarar”", text: "Hon tog det dyrare. Klockan tio samma kväll ringde hon för att se om det stämde.", till: "salt", varde: 0.17, prov: 1700, e: { F: 2, E: -5, L: -2 } } ] } ] },

  // Den som har behovet finns längst ner
  { id: "traden", namn: "Tornby Fastigheter", typ: "Vidarebefordrat", fran: 5, varde: 0.25,
    hur: "Du fick ett mejl som hade skickats vidare elva gånger. Överst står det bara: ”Kan det här vara något för er?”",
    steg: [
      { text: "Längst ner i tråden är det någon som behöver något. Däremellan finns elva personer, tre semestrar och en som undrar varför hon är med.", val: [
        { k: "Svara alla", text: "Fjorton svar. Tretton ville slippa få fler mejl. Den fjortonde var fastighetschefen, som undrade vem du var.", till: 2, vanta: 0, e: { L: 2, F: -1 } },
        { k: "Räkna tråden som elva kontakter", text: "Elva kontakter hos samma kund. Chefen kallade det en bearbetning. Ingen av de elva vet om att de är bearbetade.", till: "luft", varde: 0.8, e: { F: 2, L: 6 } },
        { k: "Läs hela tråden nerifrån", text: "Den börjar med Kent, fastighetsskötare, som vill slippa skriva in samma siffra på tre ställen. Ingen har svarat Kent.", till: 1, vanta: 0, e: { E: -4, F: 1 } } ] },
      { text: "Kent blir glad att någon ringer. Han får själv köpa skruv för högst femhundra kronor. Men han kan visa hur det ser ut.", val: [
        { k: "Be att få prata med hans chef", text: "Chefen hade fått samma mejl i mars. Då skickade han det vidare. Till er.", till: 2, vanta: 0 },
        { k: "Åk dit och titta", text: "Siffran skrivs in i källaren, på plan två och i en pärm. Bara pärmen stämmer. Kent höll tyst medan chefen tittade.", till: 3, vanta: 1, e: { E: -5, F: 1 } } ] },
      { text: "Fastighetschefen minns ärendet. ”Det där löste vi. Vi tillsatte en grupp.”", val: [
        { k: "Fråga vad gruppen har kommit fram till", text: "Den hade inte träffats. Alla fem är med i mejltråden. De trodde att det var gruppen.", till: 3, vanta: 1, e: { F: 1 } },
        { k: "Erbjud gruppen en visning", chans: .45, text: "Alla fem kom. De röstade ja, för då kunde gruppen läggas ner.", till: "salt", varde: 0.25, prov: 2500, e: { F: 2, L: -2 }, miss: { text: "Gruppen tyckte att frågan var för stor och tillsatte en mindre grupp.", till: "dod", e: { E: -3 } } },
        { k: "Rapportera att ni utvärderas", text: "”En grupp på fem personer utvärderar oss.” Det såg bra ut i skrift.", till: "luft", varde: 0.6, e: { F: 1, L: 5 } } ] },
      { text: "Nu vill de ha ett förslag. En sida, helst en halv. Den ska visas för någon som ska visa den för någon.", val: [
        { k: "Skriv att det är chefens idé", text: "Chefen ändrade inte ett ord. Kent fick höra om sin idé på ett möte. Han antecknade.", till: "salt", varde: 0.3, prov: 3000, e: { F: 2, L: 1 } },
        { k: "Skriv att det är Kents idé", text: "Chefen hade inte vetat att den var Kents. Han strök namnet, men han köpte. Kent har fått en kopia av första versionen.", till: "salt", varde: 0.25, prov: 2500, e: { F: 3, L: -3 }, sen: [5, "aff-kent"] },
        { k: "Rita före och efter på samma bild", kraver: { kan: { pres: 1 } }, text: "Före: tre pilar. Efter: en. De tog två hus till, för att bilden skulle stämma även där.", till: "salt", varde: 0.35, prov: 3500, e: { F: 3, L: -2 } } ] } ] },
);

// ---------- vecka 2 ----------
AFFARER.push(
  // Hon minns dig bättre än du minns henne
  { id: "klassen", namn: "Strömdala Kök", typ: "Klasskamrat", fran: 6, varde: 0.3,
    hur: "En Jennie har hört av sig. Ni gick i samma klass. Nu är hon inköpschef på Strömdala Kök. Hon skriver: ”Minns du mig?”",
    steg: [
      { text: "Du minns någon som satt längst fram och hade rätt. Du minns också att du satt snett bakom och skrev av.", val: [
        { k: "Erkänn att du skrev av", text: "”Jag vet. Därför skrev jag fel på uppgift sju.” Du hade alltid undrat över den sjuan.", till: 2, vanta: 1, e: { F: 1 } },
        { k: "”Så klart jag minns dig!”", text: "”Vad roligt!” skrev hon. ”Vad minns du?”", till: 1, vanta: 0 },
        { k: "Fråga vad hon köper in", text: "Hon skickade en lista. Ni stod inte på den. ”Du är dig lik”, skrev hon.", till: 2, vanta: 1, e: { F: -1, L: 1 } } ] },
      { text: "Jennie väntar på ett minne. Du ser att hon ser att du skriver.", val: [
        { k: "”Vulkanen vi byggde i sexan?”", chans: .5, text: "”Som jag byggde”, skrev hon. ”Du bar in den.” Hon verkade ändå glad att du mindes.", till: 2, vanta: 1, e: { F: 1 }, miss: { text: "”Det var parallellklassen som byggde vulkanen.” Hon ville ändå ses. Hon var nyfiken på vad mer du skulle komma på.", till: 2, vanta: 1, e: { F: -2 } } },
        { k: "”Ärligt talat, inte så mycket”", text: "”Nej”, skrev hon. ”Det var väl mest vi längst fram som var där.”", till: 2, vanta: 1, e: { E: 2 } } ] },
      { text: "Hon får köpa för 300 000 utan att fråga någon. ”Förklara vad ni säljer”, säger hon, ”som om jag satt där du satt.”", val: [
        { k: "Förklara det enkelt", text: "Halvvägs kom du till en del som du inte förstod själv. Det märkte hon. Hon väntade snällt tills du var förbi.", till: 3, vanta: 0, e: { E: -4 } },
        { k: "Visa tre bilder, sedan är du tyst", kraver: { kan: { pres: 1 } }, text: "”Var det allt?” Det var det. Hon skrev på innan du hann visa den fjärde, som du hade med för säkerhets skull.", till: "salt", varde: 0.32, prov: 3200, e: { F: 3, L: -2 } },
        { k: "Föreslå att ni tar det över middag", text: "Hon tog med sin man, sin chef och en lista med frågor. Du betalade. Alla åt förrätt.", till: 3, vanta: 1, e: { K: -1400, E: -3 } } ] },
      { text: "Hon vill köpa. Men hon undrar om hon borde säga till sin chef att ni känner varandra.", val: [
        { k: "”Det behövs väl inte”", text: "Hon tittade på dig som när hon la armen framför provet. Sedan skrev hon på.", till: "salt", varde: 0.3, prov: 3000, e: { F: 2, L: 3 }, sen: [6, "aff-jennie"] },
        { k: "”Ja, säg det”", chans: .7, text: "Chefen bad henne ta in ett pris till. Hon tog in ett högre.", till: "salt", varde: 0.3, prov: 3000, e: { F: 3, L: -2 }, miss: { text: "Chefen tyckte att det såg illa ut. Jennie höll med. Hon har alltid haft lätt för att ha rätt.", till: "dod", e: { F: 1 } } } ] } ] },

  // Någon annan säljer åt er. Vad är det de får för det?
  { id: "partnern", namn: "Fyrbåk Affärssystem", typ: "Partner", fran: 7, varde: 0.4,
    hur: "Ett bolag vill lägga er produkt inuti sin egen och sälja den vidare. De kallar det partnerskap. De har med sig en penna.",
    steg: [
      { text: "Fyrbåk har 300 kunder och vill behålla 60 procent av priset. ”Ni behöver inte göra någonting”, säger de. Det är det bästa erbjudande du har fått här.", val: [
        { k: "Fråga varför de inte bygger eget", text: "”Vi försökte. Det blev en kalender.” De säljer fortfarande kalendern.", till: 2, vanta: 1, e: { F: 1 } },
        { k: "Säg ja till 60 procent", text: "De skakade hand länge. I hissen hörde du någon säga ”fyrtio hade räckt”.", till: 1, vanta: 0, e: { E: 2 } },
        { k: "Be Leila läsa papperet", text: "Leila strök under en rad: ensamrätt i hela världen. ”Inte orimligt”, sa hon. ”Om man inte bor där.”", till: 2, vanta: 2, r: { juridik: 1 } } ] },
      { text: "Avtalet är på fyra sidor. På den tredje står att ni inte själva får sälja till Fyrbåks kunder. Listan på vilka de är kommer senare.", val: [
        { k: "Skriv på ändå", text: "Det gäller från i dag. Listan kom på kvällen. Tallmo Trä stod överst.", till: "salt", varde: 0.3, prov: 3000, e: { F: 3, L: 2 }, r: { juridik: -1 }, sen: [5, "aff-partner"] },
        { k: "Be att få se listan först", text: "300 namn. Nio av dem var redan era kunder. ”Tänk vad världen är liten”, sa Fyrbåk.", till: 2, vanta: 1, e: { F: 1, E: -2 } },
        { k: "Rapportera 300 nya kunder", text: "Trehundra kunder på en eftermiddag. Chefen frågade de andra varför inte alla gör så.", till: "luft", varde: 1.2, e: { F: 4, L: 8 }, r: { stjarnan: -1 } } ] },
      { text: "Nu vet de att du läser. De går ner till 50 procent, men vill vara ensamma om att sälja till sina 300 kunder i två år.", val: [
        { k: "Ta det", text: "Klart. I två år får ingen här ringa 300 namngivna företag. Vidar frågade om man fick gå förbi dem.", till: "salt", varde: 0.4, prov: 4000, e: { F: 2 }, r: { stjarnan: -1 } },
        { k: "Ensamrätt, om de säljer minst hundra", kraver: { kan: { avtal: 1 } }, text: "Säljer de mindre faller ensamrätten. De läste stycket tre gånger och frågade om du hade jobbat hos dem.", till: "salt", varde: 0.6, prov: 6000, e: { F: 3, L: -2 }, r: { juridik: 1 } },
        { k: "30 procent och ingen ensamrätt", chans: .4, text: "De skrattade. Sedan såg de på varandra. Sedan tog de fram pennan.", till: "salt", varde: 0.5, prov: 5000, e: { F: 3 }, miss: { text: "De tackade för ett givande samtal och tog med sig pennan.", till: "dod", e: { F: -1 } } } ] } ] },

  // Vinna matchen eller affären?
  { id: "padeln", namn: "Vretens Bygg", typ: "Padel", fran: 8, varde: 0.35, om: (S) => S.rel.bastisen > -3,
    hur: "Niklas har ont i ett knä och du har fått hans racket. På andra sidan nätet står ägaren till Vretens Bygg. På din sida står chefen.",
    steg: [
      { text: "Göran på Vretens Bygg har femtio anställda och svag backhand. ”Vi vinner det här”, viskar chefen. Han säger inget om att sälja.", val: [
        { k: "Slå på backhanden", text: "Ni vann. Chefen höjde båda armarna. Göran tittade på sin racket som om någon hade bytt ut den.", till: 1, vanta: 0, e: { E: -5 }, r: { chef: 1 } },
        { k: "Slå snällt på forehanden", chans: .5, text: "Göran vann och bjöd på läsk. Chefen säger att han fick solen i ögonen. Ni spelade inomhus.", till: 2, vanta: 1, e: { E: -4 }, r: { chef: -1 }, miss: { text: "”Slår du snällt?” sa Göran efteråt. Han har byggt hus i trettio år och ser när något lutar.", till: 1, vanta: 0, e: { F: -1, E: -4 } } },
        { k: "Prata jobb vid varje sidbyte", text: "I andra set började Göran byta sida åt andra hållet.", till: 1, vanta: 0, e: { L: 1, E: -4 } } ] },
      { text: "Efteråt sitter ni i bastun. Chefen har gått för att ringa någon viktig. Göran säger ingenting. Det är nittio grader.", val: [
        { k: "Ta upp produkten", chans: .35, text: "”Här?” sa Göran. Sedan insåg han att han inte hade något annat för sig.", till: 2, vanta: 0, e: { F: 1 }, miss: { text: "”Inte här”, sa Göran och hällde på mer vatten. Han hällde tills du gick.", till: "dod", e: { E: -5 } } },
        { k: "Säg ingenting du heller", text: "Elva minuter. Sedan sa Göran: ”Det är en jäkla röra med tidrapporterna.”", till: 2, vanta: 1, e: { E: -5, F: 1 } },
        { k: "Be om revansch, utan chefen", text: "Du förlorade på riktigt den här gången. Göran märkte skillnaden och ville veta vad du egentligen jobbade med.", till: 2, vanta: 2, e: { K: -400, E: -3 } } ] },
      { text: "Göran vill köpa, av dig. Chefen har redan berättat för ledningen hur han löste det i bastun. Säljsystemet har bara plats för ett namn.", val: [
        { k: "Skriv in chefen", text: "Chefen fick en applåd och du fick provisionen. I hans version är du med, som den som hämtade bollar.", till: "salt", varde: 0.35, prov: 3500, e: { F: 1, L: -1 }, r: { chef: 1, stjarnan: -1 } },
        { k: "Skriv in dig själv", text: "Chefen ringde efter fyra minuter. Han var väldigt glad för din skull. Han sa det i ett helt samtal.", till: "salt", varde: 0.35, prov: 3500, e: { F: 3, L: -3 }, r: { chef: -1, stjarnan: 1 } },
        { k: "Skriv in Niklas, det var hans match", text: "Niklas hade sålt något från soffan. Han har redan förklarat för Vidar hur han gick till väga. Ni delade provisionen.", till: "salt", varde: 0.35, prov: 1700, r: { bastisen: 2 }, sen: [3, "aff-padel"] } ] } ] },

  // ”Skicka en offert” betyder nej
  { id: "offerten", namn: "Ulvsjö Energi", typ: "Offert", fran: 9, varde: 0.4,
    hur: "Ulvsjö Energi hörde av sig själva! De vill ha en offert. De vill inte prata, inte ses och inte bli uppringda.",
    steg: [
      { text: "”Skicka en offert, så tittar vi på det.” De vill ha belopp och datum. De har inte skrivit vad den ska gälla.", val: [
        { k: "Skicka en på fyrtio sidor", text: "”Tack!” kom det efter nio sekunder. De läser fort på Ulvsjö Energi.", till: 1, vanta: 2, e: { E: -6, L: 1 } },
        { k: "Lägg in dem på 60 procent", text: "Sextio är en bra siffra. Den låter som om någon har räknat.", till: "luft", varde: 0.8, e: { F: 2, L: 6 } },
        { k: "Ring och fråga om det är ett nej", text: "”Ja”, sa de. ”Fast så brukar man ju inte säga.” Men de la inte på.", till: 2, vanta: 0, e: { F: 1, E: -3 } },
        { k: "Skicka ett pris på en rad", text: "De skrev att den var ”befriande kort”. Sedan blev det kort från deras sida också.", till: 1, vanta: 1 } ] },
      { text: "Offerten har ”landat fint”. Den ”ligger hos rätt person”. Rätt person är tjänstledig till i höst.", val: [
        { k: "Vänta", chans: .25, text: "Den låg i en hög. Högen skulle bort. Någon skrev på hela högen.", till: "salt", varde: 0.4, prov: 4000, e: { F: 2, L: -2 }, miss: { text: "Offerten gick ut på eftermiddagen. Ingen märkte det. Du kom på det i duschen.", till: "dod", e: { E: 1 } } },
        { k: "Dra tillbaka offerten", text: "Det hade ingen gjort förut. De ringde upp för att höra om det hade hänt något.", till: 2, vanta: 0, e: { F: 1 } },
        { k: "Fråga vad som händer om de låter bli", text: "”Inget”, skrev de. En timme senare: ”Fast det är ju det som är problemet.”", till: 2, vanta: 1, e: { F: 1 } } ] },
      { text: "Så här är det: de behövde ett högt pris att skrämma sin leverantör med. Tyvärr var ert lägre än det de betalar.", val: [
        { k: "Ge dem ett högre att skrämmas med", text: "De prutade ner den andra med en fjärdedel. ”Bästa samarbetet vi har haft”, skrev de till dig.", till: "dod", e: { E: 1, L: -1 }, sen: [7, "aff-ulvsjo"] },
        { k: "Rita upp vad de har betalat, år för år", kraver: { kan: { rapport: 1 } }, text: "Fem år, fem höjningar, en linje. De frågade om de fick behålla bladet. Sedan frågade de vad det var för datum i dag.", till: "salt", varde: 0.5, prov: 5000, e: { F: 3, L: -3 } },
        { k: "Halvera priset medan de är kvar", chans: .5, text: "De tog det. Nu är hälften ert pris. Det har de skrivit in.", till: "salt", varde: 0.2, prov: 2000, e: { F: 1, L: -1 }, miss: { text: "Siffran gick direkt till den andra leverantören, som matchade den före lunch. Det var en mycket användbar offert.", till: "dod", e: { F: -1 } } } ] } ] },
);

// ---------- vecka 3 ----------
AFFARER.push(
  // Sälja till släkten
  { id: "morbror", namn: "Lennarts Rör", typ: "Släkt", fran: 11, varde: 0.4,
    hur: "Mamma har berättat för sin bror Lennart att du har fått ett fint jobb. Lennart har ett rörföretag och starka åsikter om priser.",
    steg: [
      { text: "Lennart ringer från bilen. ”Din mamma säger att jag ska köpa något av dig. Vad är det jag ska köpa?”", val: [
        { k: "Lova honom familjepris", text: "”Vad är familjepris?” Hälften, sa du. Lennart berättade det för familjen. Den är större än du mindes.", till: 2, vanta: 1, r: { mamma: 1 } },
        { k: "”Du måste inte köpa något”", text: "Det blev tyst i bilen. Lennart har hört alla säljknep, men inte det.", till: 1, vanta: 1, e: { F: 1 } },
        { k: "Boka ett vanligt möte", text: "Han kom i kostym och hade med sig wienerbröd till receptionen. Pernilla undrade om han sökte jobb.", till: 1, vanta: 1, e: { E: 2 }, r: { pernilla: 1 } } ] },
      { text: "Lennart har 22 anställda och räknar allt i huvudet. Det är en röra som ni faktiskt kan lösa. Han undrar vilket paket du själv skulle ta.", val: [
        { k: "Det stora", text: "”Behöver vi allt det där?” sa Lennart. Du sa ja. Då skrev han på. Dig har han burit på axlarna.", till: "salt", varde: 0.5, prov: 5000, e: { F: 3, L: -1 }, sen: [6, "aff-lennart"] },
        { k: "Det lilla", text: "Han betalade samma dag. Mamma ringde och tackade. Hon använde ordet ”äntligen”.", till: "salt", varde: 0.25, prov: 2500, e: { F: 2, L: -3 }, r: { mamma: 1 } },
        { k: "Låt Jonas svara på den frågan", text: "Jonas gick igenom allt Lennart inte behövde. Det blev en liten affär och en väldigt lång lunch.", till: "salt", varde: 0.2, prov: 1000, e: { F: 1, E: 3 }, r: { jonas: 1 } } ] },
      { text: "Två kusiner, en granne och Lennarts frisör har ringt om familjepriset. Gunnar undrar vilken familj det gäller.", val: [
        { k: "Ring Lennart och ta tillbaka det", chans: .6, text: "Han suckade så länge att du trodde att samtalet hade brutits. Sedan betalade han fullt. Mamma vet.", till: "salt", varde: 0.4, prov: 4000, e: { F: 2, E: -4 }, r: { mamma: -1 }, miss: { text: "Lennart sa att han förstod helt och hållet. Samma kväll sa han det till resten av släkten också, en i taget.", till: "dod", e: { E: -5 }, r: { mamma: -2 } } },
        { k: "Skriv till Gunnar: ”Vi är en familj här”", text: "Gunnar slog upp ordet i personalhandboken. Det stod där på fyra ställen. Han släppte igenom det.", till: "salt", varde: 0.3, prov: 3000, e: { F: 1, L: 3 }, r: { ekonomi: -1 } },
        { k: "Samla alla i ett enda avtal", kraver: { kan: { avtal: 1 } }, text: "Sju små firmor, ett avtal, rätt rabatt för antalet. Gunnar fick en faktura i stället för sju och skrev ”tack” med liten bokstav.", till: "salt", varde: 0.7, prov: 7000, e: { F: 3, L: -2 }, r: { ekonomi: 1, mamma: 1 } } ] } ] },

  // Det är redan sålt. Ingen har beställt.
  { id: "ramavtalet", namn: "Region Mellanbygden", typ: "Ramavtal", fran: 11, varde: 0.9,
    hur: "Dima N. nämnde att ni redan har ett avtal med regionen. Sedan när? ”Länge.” Vem använder det? ”Använder?”",
    steg: [
      { text: "Avtalet gäller i fyra år. Tre har gått. Ingen har beställt något, för ingen i regionen vet om att det finns. Inte här heller.", val: [
        { k: "Rapportera hela avtalet", text: "Taket är tolv miljoner. Du skrev tre, för att vara försiktig. Dima N. läste siffran och gick och hämtade kaffe.", till: "luft", varde: 3, e: { F: 4, L: 8 }, r: { dimman: -1 } },
        { k: "Fråga Dima N. var det ligger", text: "”I pärmen.” Vilken pärm? Dima N. pekade på den som din skärm stod på.", till: 1, vanta: 0, e: { E: -2 } },
        { k: "Leta upp det i säljsystemet", kraver: { kan: { system: 1 } }, text: "Det låg under Ö, för ”Övrigt, stort”. Fyrtio enheter får beställa direkt. Den första på listan svarade på första signalen.", till: 2, vanta: 1, e: { F: 2 }, r: { dimman: 1 } } ] },
      { text: "Du har pärmen. Regionens kontaktperson har slutat. Det har den som tog över också, och efter det togs tjänsten bort.", val: [
        { k: "Mejla alla fyrtio enheter", chans: .5, text: "Trettionio svarade inte. Den fyrtionde skrev: ”Har vi haft det här hela tiden?”", till: 2, vanta: 1, miss: { text: "Alla fyrtio mejlen fastnade i filtret. Ni har fortfarande ett avtal, men ni är blockerade.", till: "dod", e: { F: -2 } } },
        { k: "Ring växeln tills någon äger frågan", text: "Nionde samtalet: ”Det är nog jag. Det stod i min överlämning, men jag vågade inte fråga vad det var.”", till: 2, vanta: 1, e: { E: -8, F: 1 } } ] },
      { text: "Samira, enhetschef, vill beställa direkt. Men avtalets priser är tre år gamla och en bra bit under det ni tar i dag.", val: [
        { k: "Sälj till det gamla priset", text: "Hon beställde före lunch. Under lunchen berättade hon det för hela matsalen.", till: 3, vanta: 1, e: { F: 1 } },
        { k: "Säg att priserna har höjts", chans: .3, text: "”Jaså”, sa Samira. Hon hade inte läst avtalet. Hon tipsade tio andra enheter som inte heller hade läst det.", till: 3, vanta: 1, e: { L: 3 }, miss: { text: "Samira hade avtalet framför sig. Hon läste upp en mening ur det, ganska långsamt.", till: "dod", e: { F: -4 } } },
        { k: "Läs punkt sju en gång till", kraver: { kan: { avtal: 1 } }, text: "Där står att priset får höjas en gång om året. Det har det fått i tre år. Ingen hade bett om det, så du bad om det.", till: "salt", varde: 1.1, prov: 11000, e: { F: 3, L: -3 }, r: { juridik: 1 } } ] },
      { text: "Nu vill elva enheter komma i gång samtidigt. Den som installerar heter Tommy. Den som hjälper Tommy heter också Tommy. Det är samma Tommy.", val: [
        { k: "Ta alla elva", text: "Alla fick sitt i tid. Tommy sov på kontoret och säger att han slapp tänka på hemresan.", till: "salt", varde: 0.9, prov: 9000, e: { F: 3, E: -5, L: -3 }, r: { it: -2 } },
        { k: "Ta fyra nu och resten sedan", text: "Fyra blev nöjda. Sju ställde sig i kö. Tommy skickade en tumme upp, hans första.", till: "salt", varde: 0.4, prov: 4000, e: { F: 1, L: -1 }, r: { it: 1 } },
        { k: "Fråga Tommy hur han skulle göra", kraver: { rel: { it: 1 } }, text: "Tommy hade en plan för det här. Den hade legat klar i tre år. Han hade undrat när någon skulle komma.", till: "salt", varde: 1, prov: 10000, e: { F: 3, L: -3 }, r: { it: 1 } } ] } ] },

  // Lögnen ringer upp
  { id: "halleby", namn: "Halleby Logistik", typ: "Eget påhitt", fran: 12, varde: 0.8,
    hur: "Halleby Logistik ligger i pipeline som ”något större på gång”, med ditt namn bredvid. I dag ringde de. De finns.",
    steg: [
      { text: "”Vi har hört att vi är på väg att köpa något av er”, säger de på Halleby. ”Vi blev bara nyfikna på vad.”", val: [
        { k: "”Allt går enligt planen”", text: "De blev lättade. På Halleby tycker de om planer. De bad att få se den.", till: 2, vanta: 1, e: { L: 3 } },
        { k: "”Det måste vara ett missförstånd”", text: "”Synd”, sa de. ”Vi har pratat om det hela veckan.” De ville att du skulle komma ändå.", till: 1, vanta: 1, e: { L: -4 } },
        { k: "Fråga vem de har hört det av", text: "Av sin revisor, som hade hört det av en kund, som spelar padel med Niklas.", till: 1, vanta: 1, e: { E: -2 } } ] },
      { text: "Halleby har 140 anställda och ett system från nittiotalet. Det kan bara startas av en man som heter Börje.", val: [
        { k: "Träffa ledningen", text: "De undrade hur Börje hade tagit det. Du undrade vem som hade berättat det för Börje. Då blev det tyst.", till: 2, vanta: 1 },
        { k: "Träffa Börje", text: "Börje visade allt på tre timmar. När du gick bad han dig att inte göra det för enkelt.", till: 3, vanta: 1, e: { E: -6, F: 1 } },
        { k: "Låt dem ligga kvar som ”något större”", text: "Ett företag som finns, med ett telefonnummer som går att ringa. Så fin luft har du inte haft förut.", till: "luft", varde: 3, e: { F: 3, L: 8 } } ] },
      { text: "Ledningen vill se planen i morgon bitti. Den ska enligt alla vara klar sedan länge.", val: [
        { k: "Be Jonas göra den", chans: .5, text: "Jonas gjorde en riktigt bra plan. Han skrev dagens datum på den, men längst ner och ganska litet.", till: 3, vanta: 1, e: { E: 3 }, r: { jonas: 1 }, miss: { text: "Jonas gjorde en riktigt bra plan. Överst skrev han: ”Påbörjad i går kväll.” Halleby läste den raden först.", till: "dod", e: { F: -4 } } },
        { k: "Gör den i natt", text: "Klockan tre fanns det en plan. Klockan åtta hade ni alltid haft den.", till: 3, vanta: 1, e: { E: -10, F: 1 } } ] },
      { text: "De vill köpa. Men Börje har skrivit till ledningen att det nya systemet saknar en viktig funktion. Han menar sig själv.", val: [
        { k: "Räkna in att Börje inte behövs", text: "Kalkylen blev mycket bättre. Börjes namn stod inte i den, bara hans timmar.", till: "salt", varde: 1.1, prov: 11000, e: { F: 2, E: -4, L: -2 }, sen: [9, "aff-borje"] },
        { k: "Skriv in Börje som ansvarig", text: "Börje fick en titel, en skärm till och något att vakta. Han drog tillbaka sin skrivelse samma eftermiddag.", till: "salt", varde: 0.8, prov: 8000, e: { F: 3, L: -4 } },
        { k: "Flytta över Börjes gamla data själv", kraver: { kan: { system: 2 } }, text: "Börje hade sagt att det inte gick. Han stod bakom dig hela kvällen. Vid midnatt sa han ”jaha” och gick och la sig.", till: "salt", varde: 1.2, prov: 12000, e: { F: 4, E: -7, L: -4 } } ] } ] },

  // Att be om ursäkt för något man inte har gjort
  { id: "missnojd", namn: "Dalhems Tvätt", typ: "Missnöjd kund", fran: 13, varde: 0.5,
    hur: "Dalhems Tvätt vill säga upp allt. Chefen kallade det en fantastisk möjlighet och gick på lunch.",
    steg: [
      { text: "Driftchefen heter Ulla-Britt. Hon har skrivit elva mejl till er. Hon har fått elva tack för sin återkoppling.", val: [
        { k: "Ring direkt och be om ursäkt", text: "”För vad?” sa Ulla-Britt. Hon ville höra om du visste.", till: 2, vanta: 0, e: { E: -3 } },
        { k: "Läs alla elva först", text: "Mejl fyra var roligt. Mejl nio var det inte. Felet är detsamma i alla.", till: 1, vanta: 0, e: { E: -5, F: 1 } },
        { k: "Skicka en fruktkorg", text: "Mejl tolv: ”Tack för frukten. Den är också fakturerad på fel antal.”", till: 1, vanta: 1, e: { F: -1 }, r: { ekonomi: -1 } } ] },
      { text: "De är femtio personer på Dalhems Tvätt. I två år har de betalat för åttio. Ingen här har märkt det. Eller, ingen har sagt det.", val: [
        { k: "Erbjud rabatt framöver", text: "”Rabatt på pengarna ni är skyldiga mig?” Hon sa det långsamt, så att du skulle hinna skriva.", till: 2, vanta: 0, e: { F: -2 } },
        { k: "Säg som det är och betala tillbaka", text: "Gunnar skickade pengarna. I meddelandefältet skrev han ”Enligt uppgift”. Ulla-Britt trodde att det var en bluff.", till: 3, vanta: 1, e: { F: -1, L: -3 }, r: { ekonomi: -1 } },
        { k: "Hitta raden där det blev fel", kraver: { kan: { rapport: 1 } }, text: "Du visade raden för Gunnar. Fyra kunder till hade samma rad. Han reste sig och stängde dörren.", till: 3, vanta: 1, e: { F: 3 }, r: { ekonomi: 1 } } ] },
      { text: "Ulla-Britt vill veta en sak innan hon säger upp allt. ”Är det du som bestämmer, eller ska jag prata med någon annan?”", val: [
        { k: "Koppla henne till chefen", text: "Chefen lyssnade, bekräftade och tackade. Uppsägningen kom medan han fortfarande tackade.", till: "dod", e: { E: 3, F: -1 }, r: { chef: -1 } },
        { k: "”Det är jag”", text: "Det stämde inte. Men hon hade letat efter en människa i två år, så hon frågade inte mer. Felet blev rättat på kvällen.", till: 3, vanta: 1, e: { L: 3, E: -4 } },
        { k: "”Nej, men jag stannar i luren”", text: "Fyrtio minuter, tre avdelningar, samma låt. På slutet nynnade hon med. Den tredje avdelningen kunde rätta felet.", till: 3, vanta: 1, e: { E: -7, F: 1 } } ] },
      { text: "Felet är rättat. Ulla-Britt ringer. Det har varit så konstigt tyst, säger hon. Avtalet går ut på fredag. Vad händer nu?", val: [
        { k: "Lova att det alltid är du som svarar", text: "Hon förlängde i tre år. Du gav henne ditt privata nummer. Det kändes naturligt just då.", till: "salt", varde: 0.5, prov: 5000, e: { F: 3, L: -3 }, sen: [4, "aff-ullabritt"] },
        { k: "Ge henne numret till kundtjänst", text: "Hon förlängde i ett år. ”Det är samma nummer som förut”, sa hon. ”Jag kan det utantill.”", till: "salt", varde: 0.2, prov: 2000, e: { F: 1, E: 3, L: -1 } },
        { k: "Fråga om hon vill bli kundcase", chans: .5, text: "Hon satte rubriken själv: ”Det tog bara elva mejl.” Fanny tyckte att den var modig. Tre kunder till hörde av sig.", till: "salt", varde: 0.6, prov: 6000, e: { F: 2 }, r: { marknad: 1 }, miss: { text: "”Nej”, sa Ulla-Britt. Hon förlängde ändå. Du fick lova att aldrig fråga igen.", till: "salt", varde: 0.3, prov: 3000, e: { F: 1 } } } ] } ] },

  // Tre krävs, en är vald
  { id: "treofferter", namn: "Stenåsa Badhus", typ: "Tre offerter", fran: 14, varde: 0.7,
    hur: "Stenåsa Badhus måste ta in tre offerter. Du blev den tredje. En av de andra har redan fått kaffe och badkappa.",
    steg: [
      { text: "Kraven är väldigt exakta. De vill ha ”en blå knapp uppe till höger”. Konkurrenten har en blå knapp uppe till höger.", val: [
        { k: "Räkna på det, ordentligt", text: "En hel dags arbete. De tackade för att det var så genomarbetat. Två dagar senare kom beslutet.", till: 1, vanta: 2, e: { E: -7, F: 1 } },
        { k: "Tacka nej till att lämna offert", text: "Då hade de bara två. Inköparen ringde efter fyra minuter och lät andfådd.", till: 2, vanta: 0, e: { L: -1 } },
        { k: "Fråga vem de redan har valt", text: "Det blev tyst. Man hörde någon hoppa från trean. ”Officiellt har vi inte valt”, sa inköparen till slut.", till: 2, vanta: 1, e: { F: 1 } } ] },
      { text: "Ni kom tvåa. Ni var bäst på pris och funktion. Det som avgjorde var ”helhetskänslan”. Den vägde sextio procent.", val: [
        { k: "Be att få se poängen", chans: .5, text: "De hade räknat ihop fel. Det gick inte att ändra, men det gick att göra om. Inköparen bad dig att inte berätta varför.", till: 2, vanta: 1, e: { F: 1 }, miss: { text: "Du fick dem. Under ”helhetskänsla” stod det en etta och ett frågetecken.", till: "dod", e: { E: -2 } } },
        { k: "Tacka och säg att det är lugnt", text: "Inköparen svarade med ett hjärta. Där brukar de andra visst ringa och skrika.", till: "dod", e: { E: 3 }, sen: [8, "aff-badhus"] },
        { k: "Rapportera andraplatsen som muntligt ja", text: "Tvåa av tre är också på pallen. Det var ungefär så chefen la fram det.", till: "luft", varde: 0.9, e: { F: 2, L: 7 } } ] },
      { text: "Utan er offert måste allt göras om från början. Inköparen behöver den på fredag. För en gångs skull är det någon annan som svettas.", val: [
        { k: "Var med, men begär dubbelt pris", chans: .4, text: "De andra två hade haft samma idé. Ni blev billigast.", till: "salt", varde: 0.9, prov: 9000, e: { F: 3, L: -1 }, miss: { text: "Nu ser vinnaren billig ut. Inköparen tackade för hjälpen.", till: "dod", e: { F: -1 } } },
        { k: "Ställ upp, i utbyte mot nästa affär", text: "Nästa affär var omklädningsrummen. Den låg precis under gränsen för när det krävs tre offerter. Det hade inköparen räknat ut åt dig.", till: "salt", varde: 0.3, prov: 3000, e: { F: 1, L: 1 } },
        { k: "Hjälp dem att skriva om kraven", kraver: { kan: { avtal: 1 } }, text: "Du föreslog ett enda nytt krav: att det ska fungera när det är fuktigt. Då var det bara ni kvar.", till: "salt", varde: 0.7, prov: 7000, e: { F: 3, L: -2 } } ] } ] },

  // Alla säljer, ingen köper
  { id: "massan", namn: "Framtidsmässan", typ: "Mässa", fran: 15, varde: 0.6,
    hur: "Fanny behövde någon i montern. ”Det kommer fyrahundra beslutsfattare!” Alla fyrahundra är där för att sälja.",
    steg: [
      { text: "Efter en timme har du fått elva visitkort, nio pennor och en inbjudan till en annan mässa. Alla frågar: ”Hur jobbar ni med det här i dag?”", val: [
        { k: "Skanna alla fyrahundra", text: "Fyrahundra leads på en dag. Fanny gjorde en film om det. Den är med musik.", till: "luft", varde: 2.5, e: { F: 3, L: 8 }, r: { marknad: 2 }, sen: [3, "aff-leads"] },
        { k: "Byt möten med de andra säljarna", text: "Du lovade att lyssna på sex stycken. De lovade att lyssna på dig. Ingen tog upp vem som skulle köpa.", till: 1, vanta: 0, e: { L: 2, E: -4 } },
        { k: "Ställ dig vid garderoben", text: "Dit måste alla gå. Där stod också den enda på hela mässan som inte försökte sälja något.", till: 2, vanta: 0, e: { E: -2 } },
        { k: "Tala på lilla scenen", kraver: { kan: { pres: 1 } }, text: "Nio i publiken. Åtta väntade på sin egen tur. Den nionde arrangerade mässan och bad dig följa med till garderoben.", till: 3, vanta: 0, e: { F: 2, E: -4 }, r: { marknad: 1 } } ] },
      { text: "Sex säljmöten i rad. I det femte är det någon som säljer kontorsstolar. De behöver faktiskt er. Ni behöver faktiskt stolar.", val: [
        { k: "Köp om de köper", chans: .6, text: "Fakturorna blev exakt lika stora. Båda bolagen växte den dagen. Gunnar sitter kvar på sin gamla stol.", till: "salt", varde: 0.3, prov: 3000, e: { F: 2, L: 2 }, r: { ekonomi: -1 }, miss: { text: "De hade redan bytt med någon i monter fjorton.", till: "dod", e: { E: -3 } } },
        { k: "Fråga vem som tjänar på allt det här", text: "Stolssäljaren tänkte efter. ”Hon i garderoben”, sa han. ”Det är hennes mässa.”", till: 2, vanta: 0, e: { F: 1 } } ] },
      { text: "Hon heter Solveig och har tolv mässor om året. I dag hänger hon rockar själv, för systemet till garderoben har lagt av.", val: [
        { k: "Hjälp till med rockarna", text: "Du hängde 140 rockar. Klockan tre visste du mer om hennes problem än någon annan i hallen, och hade fått dricks.", till: 3, vanta: 1, e: { E: -7, K: 60, F: 1 } },
        { k: "Ge henne ditt kort", chans: .3, text: "Hon ringde dagen efter. Du var den enda som inte hade frågat hur hon jobbar med det här i dag.", till: 3, vanta: 1, miss: { text: "Hon la det i en låda. Det finns en låda per mässa.", till: "dod" } },
        { k: "Få i gång systemet åt henne", kraver: { kan: { system: 1 } }, text: "Någon hade skrivit ”rock” i rutan för antal. Solveig såg på dig som man ser på en rörmokare en söndag.", till: 3, vanta: 0, e: { F: 2, E: -3 } } ] },
      { text: "Solveig vill köpa för alla sina tolv mässor. I gengäld vill hon att ni har en monter på varje. Fanny har redan beställt en fontän.", val: [
        { k: "Ja till systemet, nej till montrarna", text: "Solveig ryckte på axlarna och skrev på. Fontänen gick inte att avbeställa. Den står hos Fanny.", till: "salt", varde: 0.6, prov: 6000, e: { F: 2, L: -3 }, r: { marknad: -1 } },
        { k: "Ja till allt", text: "Tolv mässor. På sida två stod det vem som ska stå i montern. Det var ett namn, och det var ditt.", till: "salt", varde: 1, prov: 10000, e: { F: 3, L: -3 }, r: { marknad: 2, ekonomi: -1 }, sen: [6, "aff-massan"] } ] } ] },
);

// ---------- vecka 4 ----------
AFFARER.push(
  // Någon annans kund
  { id: "sassaskund", namn: "Björkfors Pumpar", typ: "Någon annans", fran: 16, varde: 0.9,
    hur: "Björkfors Pumpar ringde dig direkt. De har varit Sassas kund i elva år. De bad dig att inte säga något till Sassa.",
    steg: [
      { text: "”Sassa är jättebra”, säger de. ”Men vi har hört att ni omorganiserar. Vem ringer man då?” De tänker köpa dubbelt så mycket.", val: [
        { k: "Ta mötet och håll tyst", text: "Ni sågs på ett lunchställe där Sassa aldrig äter. Det gör däremot Vidar.", till: 2, vanta: 1, e: { L: 2 }, r: { stjarnan: -1 } },
        { k: "Gå direkt till Sassa", text: "Sassa slutade skriva. Det har du inte varit med om förut. ”Vad sa de?” sa hon. ”Ordagrant.”", till: 1, vanta: 0, r: { stjarnan: 1 } },
        { k: "Lyssna klart först", text: "De hade en budget, ett datum och ett papper. Det var så enkelt att det nästan gick av sig självt.", till: 2, vanta: 0, e: { L: 1 } } ] },
      { text: "Sassa har låtit Björkfors vara i fred i ett år. De sparade till något stort och hon visste vad. ”Jag hade tänkt ringa på torsdag”, säger hon.", val: [
        { k: "Lämna tillbaka dem helt", text: "Hon ringde dem, och de skrev på. Hon sa inget om det. Men din stol, som alltid har varit för hög, var plötsligt rätt inställd.", till: "dod", e: { F: -1 }, r: { stjarnan: 3 }, sen: [3, "aff-sassa"] },
        { k: "Föreslå att ni åker dit ihop", text: "Sassa sa fyra meningar på en timme. Du räknade ut efteråt vad de hade kostat per styck. Ni delade på provisionen.", till: "salt", varde: 1.2, prov: 6000, e: { F: 3, L: -3 }, r: { stjarnan: 2 } },
        { k: "Fråga om du får ta över dem", kraver: { rel: { stjarnan: 2 } }, text: "”Ja”, sa Sassa. ”Jag är trött på pumpar.” Du fick en lista med vad alla där är allergiska mot.", till: "salt", varde: 1.2, prov: 12000, e: { F: 3, L: -3 } } ] },
      { text: "De vill skriva på i dag. I säljsystemet står Sassa som ägare. Det går att ändra. Det går också att se vem som har ändrat.", val: [
        { k: "Byt ägare till dig", text: "Det tog elva sekunder. Systemet frågade om du var säker.", till: "salt", varde: 0.9, prov: 9000, e: { F: 3, L: 1 }, r: { stjarnan: -3 }, sen: [1, "aff-sassa-logg"] },
        { k: "Lägg affären på Sassa", text: "Provisionen gick till henne. Hon märkte det samma kväll och skickade ett mejl. Det innehöll ett frågetecken.", till: "salt", varde: 0.9, prov: 500, e: { F: -1, L: -2 }, r: { stjarnan: 2 } },
        { k: "Lägg upp dem som en helt ny kund", kraver: { kan: { system: 2 } }, text: "Nu finns Björkfors Pumpar två gånger. Den ena har varit kund i elva år. Den andra började i dag.", till: "salt", varde: 0.9, prov: 9000, e: { F: 2, L: 4 }, r: { stjarnan: -1, dimman: -1 } } ] } ] },

  // 214 sidor och bilaga 14
  { id: "upphandling", namn: "Västersunds kommun", typ: "Upphandling", fran: 17, varde: 1.5,
    hur: "Västersunds kommun ska upphandla. Underlaget är på 214 sidor. Niklas la det på ditt bord. Han trodde att det var ett paket.",
    steg: [
      { text: "Anbudet ska in klockan tolv om två dagar. En minut över tolv finns ni inte. Frågor får ställas skriftligt och svaren går till alla.", val: [
        { k: "Läs alla 214 sidorna", text: "På sidan 171 står att bilaga 14 är obligatorisk. På sidan 172 står att bilaga 14 har utgått.", till: 1, vanta: 1, e: { E: -9, F: 1 } },
        { k: "Fråga kommunen om bilaga 14", text: "Svaret gick till alla: ”Se bilaga 14.” Nu vet konkurrenterna vad du är orolig för.", till: 1, vanta: 1, e: { E: -2 } },
        { k: "Dela sidorna med Jonas och Elsa", text: "Elsa skrev upp allt hon inte förstod. Jonas förstod allt. Båda fastnade på bilaga 14.", till: 1, vanta: 1, e: { E: -3 }, r: { jonas: 1, elsa: 1 } } ] },
      { text: "Bilaga 14 är ett intyg på att ni har läst bilaga 14. Det ska skrivas under av ”behörig firmatecknare”. Ingen här vet vem det är.", val: [
        { k: "Skriv under själv", text: "Du skrev lite större än vanligt. Det såg behörigt ut.", till: 2, vanta: 1, e: { L: 4 }, f: { v4_bilaga14: 1 }, sen: [4, "aff-bilaga14"] },
        { k: "Lämna in utan intyget", chans: .35, text: "Ingen sa något. Det kan betyda att det är godkänt. Det kan också betyda att ingen har läst det.", till: 2, vanta: 1, miss: { text: "Anbudet föll på en formalitet. I brevet stod att det i övrigt var det bästa. De tyckte att du ville veta det.", till: "dod", e: { F: -1, E: -3 } } },
        { k: "Hänvisa till deras egen sida 172", kraver: { kan: { avtal: 2 } }, text: "Kommunen rättade sig. Fyra konkurrenter hade redan skickat in intyget och fick göra om allt.", till: 2, vanta: 1, e: { F: 3 }, r: { juridik: 1 } },
        { k: "Be Leila om hjälp", kraver: { rel: { juridik: 1 } }, text: "”Det är jag och Madeleine, tillsammans.” Hon hade papperet påskrivet i lådan. Hon hade väntat på att någon skulle fråga.", till: 2, vanta: 1, e: { F: 1 }, r: { juridik: 1 } } ] },
      { text: "Tjugo minuter kvar. Kommunens portal godkänner bara filnamn på åtta tecken. Och rutan för priset är fortfarande tom.", val: [
        { k: "Lägsta priset ni har råd med", chans: .7, text: "Ni vann. På första mötet undrade kommunen var utbildningen fanns med. Den fanns i bilaga 9.", till: "salt", varde: 0.9, prov: 8000, e: { F: 3, E: -5, L: -3 }, miss: { text: "Någon annan hade ännu mindre råd, och vann.", till: "dod", e: { E: -4 } } },
        { k: "Ett pris du kan stå för", chans: .5, text: "Ni vann. En konkurrent överklagade av gammal vana. Domstolen ägnade en hel sida åt bilaga 14.", till: "salt", varde: 1.5, prov: 15000, e: { F: 4, L: -4 }, miss: { text: "Ni kom tvåa. Det skilde tre tiondelar, under rubriken ”miljö”. Du hade skickat med en utskriven kopia.", till: "dod", e: { F: 1, E: -3 } } },
        { k: "Låt Elsa ladda upp medan du räknar", kraver: { rel: { elsa: 1 } }, chans: .75, text: "Två minuter i tolv var allt inne. Elsa hade döpt filen till ”hoppas”. Ni vann.", till: "salt", varde: 1.5, prov: 15000, e: { F: 4, L: -4 }, r: { elsa: 1 }, miss: { text: "Två minuter i tolv var allt inne. Ni kom tvåa ändå. Elsa undrade om det brukar kännas så här.", till: "dod", e: { E: -3 }, r: { elsa: 1 } } },
        { k: "Rapportera den som i princip vunnen", text: "Det är bara beslutet som saknas, skrev du. Niklas läste upp det för ledningen utan ordet ”bara”.", till: "luft", varde: 2, e: { F: 3, L: 8 }, r: { bastisen: 1 } } ] } ] },

  // Varsamt: man säljer genom att låta bli
  { id: "minnesstund", namn: "Alsby Tryckeri", typ: "Minnesstund", fran: 18, varde: 0.8,
    hur: "Grundaren av Alsby Tryckeri har gått bort. De var kunder här i trettio år. Någon borde gå. Det blev du, som aldrig träffade honom.",
    steg: [
      { text: "Smörgåstårta och låga röster. På ditt placeringskort står din företrädares namn. De andra vid bordet tror att du kände honom väl.", val: [
        { k: "Säg att ni aldrig träffades", text: "Änkan tog din hand. ”Då ska du få höra”, sa hon. Du fick höra i en timme. Han verkade trevlig.", till: 1, vanta: 0, e: { F: 1, E: -2 } },
        { k: "Berätta ett minne som du har hört", chans: .4, text: "Det var någon annans historia, men den stämde. Bordet skrattade lågt. Du mötte ingens blick.", till: 1, vanta: 0, e: { L: 3 }, miss: { text: "Det var bästa vännens historia. Bästa vännen satt mitt emot och lät dig berätta färdigt.", till: "dod", e: { F: -4, E: -5 } } },
        { k: "Lyssna och skicka grädden", text: "Man behöver inte säga så mycket. Den som sitter bredvid fyller på.", till: 1, vanta: 0, e: { E: -2 } } ] },
      { text: "Bredvid dig sitter Agneta, som nu blir ordförande. ”Han skrev upp allt för hand”, säger hon. ”Jag vet inte hur vi ska hitta i det.”", val: [
        { k: "Skicka en offert från parkeringen", chans: .35, text: "Hon skrev på samma kväll. Det var det enda den dagen som gick att göra något åt.", till: "salt", varde: 0.5, prov: 5000, e: { F: 1, E: -5 }, sen: [4, "aff-alsby"], miss: { text: "Hennes telefon låg på bordet, med ljudet på. Det plingade mitt under talet.", till: "dod", e: { F: -5, E: -4 } } },
        { k: "Säg att ni kan hjälpa till, sedan", text: "”Sedan”, sa hon och nickade. Du ångrade dig ändå hela vägen hem.", till: 2, vanta: 2, e: { E: -3 } },
        { k: "Säg inget om jobbet", text: "Ni pratade om hans båt. Den heter Tryckfelet. Hon log för första gången på hela dagen.", till: 2, vanta: 3, e: { E: 2 } } ] },
      { text: "Agneta ringer. ”Du var den enda därifrån som jag tyckte om att prata med.” Hon vill ha hjälp. Niklas undrar om det var en lyckad kväll.", val: [
        { k: "Gå igenom böckerna med henne", text: "Han hade skrivit en rad om varje leverantör. Om er: ”Ringer aldrig. Trevliga.” Hon beställde innan ni hade kommit till P.", till: "salt", varde: 0.8, prov: 8000, e: { F: 3, E: -5, L: -4 } },
        { k: "Skicka dit Jonas", text: "Jonas frågade rakt ut hur hon mådde. Hon svarade på frågan. Han kom tillbaka sent, med beställningen och en burk sylt.", till: "salt", varde: 0.6, prov: 5000, e: { F: 1, L: -2 }, r: { jonas: 1 } },
        { k: "”Ja, väldigt lyckad”", text: "Niklas skrev in den som ett nätverksevent. Han undrade om det blev fler i höst.", till: "luft", varde: 1.5, e: { F: 2, L: 7, E: -3 }, r: { bastisen: 1 } } ] } ] },

  // Gratis i tre år
  { id: "piloten", namn: "Brunnsjö Teknik", typ: "Evig pilot", fran: 19, varde: 1,
    hur: "Brunnsjö Teknik fick testa er produkt gratis i tre månader. Det var för tre år sedan. De är mycket nöjda.",
    steg: [
      { text: "I pipeline ligger de på 90 procent. De har legat där längre än du har jobbat här. Ingen vill vara den som frågar.", val: [
        { k: "Fråga när piloten tar slut", text: "”Tar den slut?” sa de. De har börjat utbilda nyanställda i den.", till: 1, vanta: 1, e: { F: 1 } },
        { k: "Förläng den och höj till 95 procent", text: "Fem procent på en förmiddag, utan att någon behövde störas.", till: "luft", varde: 2, e: { F: 3, L: 7 } },
        { k: "Ta fram hur mycket de använder den", kraver: { kan: { rapport: 2 } }, text: "214 inloggningar om dagen. Mest av alla era kunder, och de är inte ens en. Deras vd ville se siffran själv.", till: 2, vanta: 1, e: { F: 2 } } ] },
      { text: "De betalar gärna. Men då blir det ett köp, och ett köp kräver ett beslut, och beslut fattas först när piloten är utvärderad.", val: [
        { k: "Stäng av den i morgon klockan nio", chans: .6, text: "Klockan nio blev det svart. Fyra minuter senare fanns det en beslutsfattare.", till: 2, vanta: 1, e: { E: -3 }, r: { it: 1 }, miss: { text: "De ringde aldrig. Efter lunch hade de börjat testa en konkurrent. Gratis, i tre månader.", till: "dod", e: { F: -3 } } },
        { k: "Skicka en faktura och se vad som händer", chans: .5, text: "Den betalades av ett system som betalar fakturor. Ingen på Brunnsjö vet om att de är kunder nu.", till: "salt", varde: 0.6, prov: 6000, e: { F: 2, L: 1 }, r: { ekonomi: 1 }, miss: { text: "”Det här måste vara fel”, sa de. Men de undrade vad det skulle kosta om det var rätt, och bokade ett möte.", till: 2, vanta: 1 } },
        { k: "Fråga vem som skulle sakna den mest", text: "Det visade sig vara deras vd. Hon tittar i den varje morgon och utgår från att den är betald.", till: 2, vanta: 1, e: { F: 1, E: -2 } } ] },
      { text: "Vd:n är vänlig och har en fråga. ”Varför skulle vi betala för något som vi har haft gratis i tre år?”", val: [
        { k: "”Ta det för halva priset i ett år”", text: "Hon tog det. På Brunnsjö kallas det redan för fas två av piloten.", till: "salt", varde: 0.5, prov: 5000, e: { F: 1, L: -2 }, sen: [4, "aff-pilot"] },
        { k: "”För att den tar slut i dag”", chans: .6, text: "Hon skrattade. Sedan såg hon att du inte gjorde det.", till: "salt", varde: 1, prov: 10000, e: { F: 3, L: -5 }, miss: { text: "”Det sa de förra också”, sa hon. De har tydligen flera piloter.", till: "dod", e: { F: -1, L: -4 } } },
        { k: "Visa vad de tre åren var värda", kraver: { kan: { pres: 2 } }, text: "Överst två miljoner, överstruket. Under stod priset för nästa år. Hon tittade mest på strecket.", till: "salt", varde: 1.2, prov: 12000, e: { F: 4, L: -5 } } ] } ] },

  // Den som kan kräva det av andra
  { id: "kundenskund", namn: "Fröberga Snickeri", typ: "Kundens kund", fran: 20, varde: 0.9,
    hur: "Fröberga Snickeri har tackat nej fyra gånger. Elsa undrade vem de säljer till. Det blev tyst på mötet.",
    steg: [
      { text: "De säljer nästan allt till Hemvist Kök. Hemvist har sextio leverantörer och vet aldrig när något kommer. Det är hela deras problem.", val: [
        { k: "Berätta för Fröberga vad Hemvist vill ha", text: "”Har de sagt det?” sa snickaren. De har levererat till Hemvist i arton år utan att fråga.", till: 2, vanta: 1, e: { F: 1 } },
        { k: "Ring Hemvist i stället", text: "De svarade: ”Gäller det en försening?” Så svarar de alltid.", till: 1, vanta: 1, e: { E: -2 } },
        { k: "Låt Elsa ringa, det var hennes fråga", text: "Elsa frågade vad som var jobbigast på en vanlig tisdag. De pratade i fyrtio minuter. Hon har fyra sidor.", till: 1, vanta: 1, e: { F: 1 }, r: { elsa: 2 } } ] },
      { text: "Hemvist vill inte köpa något själva. Men de kan tänka sig att kräva det av alla sina sextio leverantörer.", val: [
        { k: "”Gör det”", text: "Kravet gick ut samma dag. Nästa morgon hade du sextio nya kunder. Alla var arga.", till: 3, vanta: 1, e: { L: 1 } },
        { k: "Be Hemvist betala hälften", chans: .45, text: "”Det var fräckt”, sa de, på ett sätt som lät som ett betyg. De betalade.", till: "salt", varde: 1.1, prov: 11000, e: { F: 3, L: -3 }, miss: { text: "De log och skickade ut kravet ändå. Längst ner stod det vem man kunde ringa om man var missnöjd. Det var du.", till: 3, vanta: 1, e: { F: -1 } } },
        { k: "Räkna ut vad förseningarna kostar", kraver: { kan: { rapport: 2 } }, text: "Fyra miljoner om året, mest i väntan. De betalade för alla sextio och bad dig att inte visa arket för någon.", till: "salt", varde: 1.5, prov: 15000, e: { F: 4, L: -4 } },
        { k: "Rapportera alla sextio i dag", text: "Sextio nya kunder på en rad. Niklas frågade om det var ett skrivfel, och skrev sedan in det.", till: "luft", varde: 3, e: { F: 3, L: 8 }, r: { bastisen: 1 } } ] },
      { text: "Fröberga vill vara först av alla. De undrar om du kan låta bli att berätta det här för de andra 59.", val: [
        { k: "Be dem ringa Hemvist åt dig", chans: .6, text: "Snickaren ringde från verkstaden med sågen på. Hemvist hörde nog hälften. De tog tolv leverantörer på prov.", till: "salt", varde: 0.7, prov: 7000, e: { F: 3, L: -2 }, miss: { text: "Hemvist skulle återkomma. Fröberga köpte ändå, ifall de gjorde det.", till: "salt", varde: 0.3, prov: 3000, e: { F: 1 } } },
        { k: "”Det stannar mellan oss”", text: "De köpte. Samma eftermiddag berättade de det för alla själva, av stolthet.", till: "salt", varde: 0.4, prov: 4000, e: { F: 2, L: -1 } } ] },
      { text: "Sextio små firmor är nu tvungna att köpa av dig. De har börjat ringa. De vet vad du heter, och de uttalar det rätt.", val: [
        { k: "Bjud in alla till ett möte", chans: .5, text: "De fick skälla färdigt i samma rum. Efteråt hjälpte de varandra att fylla i blanketten.", till: "salt", varde: 1.2, prov: 11000, e: { F: 3, E: -5 }, miss: { text: "Sextio arga firmor fick träffas för första gången. De har startat en förening.", till: "salt", varde: 0.4, prov: 4000, e: { F: -3, E: -5 } } },
        { k: "Ring upp var och en", text: "Sextio samtal. De flesta ville mest få säga det till någon. Fyrtio sa tack på slutet.", till: "salt", varde: 1.1, prov: 11000, e: { F: 3, E: -14, L: -4 } },
        { k: "Låt Jonas svara", text: "Jonas höll med allihop. Tjugo slapp köpa. De andra fyrtio undrar om de kan få ha honom som kontaktperson.", till: "salt", varde: 0.7, prov: 7000, e: { F: 1, E: 2 }, r: { jonas: 1 } } ] } ] },
);

// ---------- vecka 5 ----------
AFFARER.push(
  // Någon annans slut
  { id: "konkursbo", namn: "Åkerby Plåts konkursbo", typ: "Konkursbo", fran: 21, varde: 1.1,
    hur: "Konkursförvaltaren för Åkerby Plåt hör av sig. Boet ska säljas. Bland tillgångarna finns sextio licenser från er. De är obetalda.",
    steg: [
      { text: "Köparen heter Nya Åkerby Plåt. Det är samma människor i samma lokal, plus ordet ”Nya”. De måste vara i gång på måndag.", val: [
        { k: "Kräv betalt för det gamla först", text: "Förvaltaren förklarade kön. Ni står efter banken och före en blomsterhandel.", till: 1, vanta: 1, e: { E: -2 }, r: { ekonomi: 1 } },
        { k: "Prata med köparen direkt", text: "”Vi har precis tagit över”, sa de. Det hördes på dem att de redan visste var kaffet stod.", till: 2, vanta: 1 },
        { k: "Slå upp vem som äger licenserna", kraver: { kan: { avtal: 2 } }, text: "De får inte säljas vidare utan ert ja. Förvaltaren blev tyst. Den punkten hade hon hoppats att ingen skulle hitta.", till: 3, vanta: 1, e: { F: 2 }, r: { juridik: 1 } } ] },
      { text: "Förvaltaren erbjuder fyra procent av skulden. ”Det är bra”, säger hon. ”Blomsterhandeln får två.”", val: [
        { k: "Avstå, och be om köparens nummer", text: "Hon gav dig numret direkt. Det var samma nummer som förut.", till: 2, vanta: 0, r: { ekonomi: -1 } },
        { k: "Ta fyra procent", text: "Gunnar skrev in beloppet för hand och tittade på det en stund. Han hade räknat med noll.", till: "salt", varde: 0.06, prov: 600, e: { F: 1, L: -1 }, r: { ekonomi: 2 } } ] },
      { text: "Nya Åkerby vill ha licenserna gratis, eftersom de redan är installerade. På måndag klockan sex startar maskinerna.", val: [
        { k: "Ge dem tre månader att komma i gång", text: "De tackade dig med handen på hjärtat. De betalar i efterhand, precis som förra gången.", till: "luft", varde: 1.1, e: { F: 3, L: 7 }, r: { ekonomi: -1 } },
        { k: "Betalt i förskott, annars startar inget", text: "De blev djupt sårade och betalade samma kväll.", till: "salt", varde: 0.8, prov: 8000, e: { F: 2, L: -3 }, r: { ekonomi: 1 } },
        { k: "Nytt bolag, nytt avtal, fullt pris", chans: .55, text: "De skrev på sent på kvällen. Bolaget var då nio timmar gammalt.", till: "salt", varde: 1.1, prov: 11000, e: { F: 3, L: -3 }, miss: { text: "De startar med papper och penna i stället. Så gjorde de innan allt började gå snett, sa de, och lät nästan glada.", till: "dod", e: { F: -1 } } } ] },
      { text: "Nu behöver alla ditt ja. Förvaltaren vill bli av med boet, köparen vill starta maskinerna och Gunnar vill ha betalt för det gamla.", val: [
        { k: "Ja, mot full betalning i dag", text: "Pengarna kom före klockan tre. Förvaltaren skickade ett tack som hon hade glömt att ta betalt för.", till: "salt", varde: 1.2, prov: 12000, e: { F: 3, L: -3 }, r: { ekonomi: 1 } },
        { k: "Ja, om de tar den gamla skulden också", chans: .5, text: "De betalade för det gamla för att få det nya. Gunnar bad dig berätta om samtalet, från början.", till: "salt", varde: 1.8, prov: 17000, e: { F: 4, L: -4 }, r: { ekonomi: 2 }, miss: { text: "”Det var det gamla bolaget”, sa de. ”De där var hopplösa.” Det nya betalade de direkt.", till: "salt", varde: 0.9, prov: 9000, e: { F: 1, L: -2 } } } ] } ] },

  // Den största: fjorton bolag som väntar på varandra
  { id: "koncernen", namn: "Kronvalla-koncernen", typ: "Koncernavtal", fran: 22, varde: 6,
    hur: "Birgitta la en lapp på ditt bord. ”Kronvalla. Fjorton bolag, fjorton system.” På baksidan stod det: ”Försök.”",
    steg: [
      { text: "Fjorton bolag, fjorton vd:ar. Alla är överens om att man borde göra likadant. Alla tycker att man ska göra som de.", val: [
        { k: "Börja hos koncernchefen", text: "Du fick tolv minuter. Hon sa ja till allt och bad dig förankra det i bolagen.", till: 1, vanta: 1, e: { F: 1 } },
        { k: "Börja med det minsta bolaget", text: "Nio anställda som gör dörrhandtag. De sa ja före lunch. Nu finns det ett bolag att peka på.", till: 1, vanta: 1, e: { E: -4, F: 1, L: -2 } },
        { k: "Fråga Dima N. om de gamla kontakterna", kraver: { rel: { dimman: 1 } }, text: "Dima N. hade en rad om varje bolag. Om det största stod det: ”Fråga om hunden.” Du frågade om hunden.", till: 2, vanta: 2, e: { F: 2 }, r: { dimman: 1 } } ] },
      { text: "Fem bolag är med, sex avvaktar och två vill veta vad de sex väntar på. Det största, Kronvalla Frakt, har inte svarat alls.", val: [
        { k: "Säg till alla att de andra är med", chans: .5, text: "Efter tre timmar var det sant. Ingen ville bli sist.", till: 2, vanta: 1, e: { L: 4, F: 1 }, miss: { text: "Två av vd:arna är gifta med varandra. De jämförde vid middagen. Du fick börja om, med ett leende.", till: 2, vanta: 2, e: { F: -4, E: -4 } } },
        { k: "Åk till Kronvalla Frakt", text: "Vd:n hade inte svarat för att han trodde att det var en enkät. Han har en hund under skrivbordet. Ni kom överens, alla tre.", till: 2, vanta: 2, e: { E: -6, F: 1 } },
        { k: "Rapportera alla fjorton redan nu", text: "Det var den största siffra någon hade skrivit i rutan. Rutan fick göras bredare. Birgitta tog tillbaka sin lapp.", till: "luft", varde: 8, e: { F: 4, L: 12 }, r: { birgitta: -2 } } ] },
      { text: "Koncernchefen vill ha en enda bild: vad tjänar vi på det? De fjorton bolagen räknar på fjorton olika sätt. Ett av dem räknar i pallar.", val: [
        { k: "Visa en uppskattning", text: "Överst stod det ”ungefär”. Koncernchefen strök ordet och skickade bilden till styrelsen.", till: 3, vanta: 1, e: { L: 5 } },
        { k: "Kör allt genom Makrot", kraver: { kan: { makro: 1 } }, text: "Fjorton ark in, en siffra ut. Dima N. tittade på den över din axel. ”Den stämmer”, sa Dima N. Det räckte åt alla.", till: 4, vanta: 1, e: { F: 4, L: -4 }, r: { dimman: 1 } },
        { k: "Gör en bild som tål frågor", kraver: { kan: { pres: 2 } }, text: "Koncernchefen ställde en enda fråga: vem som hade räknat om pallarna. Sedan stannade hon kvar i rummet.", till: 3, vanta: 1, e: { F: 3 } },
        { k: "Be bolagen räkna själva", text: "Tolv svarade i tid. Tillsammans skulle de spara mer än de omsätter. Koncernchefen halverade det och såg nöjd ut.", till: 3, vanta: 2, e: { E: -3, L: 2 } } ] },
      { text: "”En annan leverantör ligger trettio procent lägre”, säger koncernchefen, på väg ut, med handen på dörrhandtaget. Det är ett av deras egna.", val: [
        { k: "Önska lycka till och packa ihop", chans: .5, text: "Du hann till hissen. Där stod hon, lite andfådd, och pratade om något helt annat. Sedan om avtalet.", till: 4, vanta: 0, e: { F: 2 }, miss: { text: "Du hann till hissen, och ner, och hem.", till: "dod", e: { F: -2, E: -4 } } },
        { k: "Gå ner trettio procent", text: "Hon skrev på direkt. Det fanns ingen annan leverantör. Det berättade hon själv, i all vänlighet, vid kaffet.", till: "salt", varde: 4, prov: 34000, e: { F: 4, L: -5 }, r: { ekonomi: -2 } },
        { k: "Fråga vilka bolag de har pratat med", text: "Inget. De hade mejlat en broschyr. Hon släppte handtaget och satte sig igen.", till: 4, vanta: 1, e: { F: 2, E: -3 } } ] },
      { text: "Allt är klart. En fråga återstår: ska avtalet gälla alla fjorton från första dagen? Det är två som inte har svarat. De vet inte om att de har fått en fråga.", val: [
        { k: "Alla fjorton", text: "Koncernchefen skrev under för alla. Två vd:ar läste om det på intranätet.", till: "salt", varde: 6, prov: 55000, e: { F: 5, L: 5 }, r: { juridik: -2 }, sen: [1, "aff-kronvalla"] },
        { k: "Tolv nu, två när de själva vill", text: "Det låg en ny lapp på ditt bord. ”Bra.” Du vände på den. Baksidan var tom.", till: "salt", varde: 5, prov: 48000, e: { F: 5, L: -8 }, r: { birgitta: 2 } },
        { k: "Alla fjorton, med en väg ut för de två", kraver: { kan: { avtal: 2 } }, text: "Ett stycke på elva rader. Leila läste det två gånger och frågade om du trivdes där du satt.", till: "salt", varde: 6, prov: 60000, e: { F: 6, L: -6 }, r: { juridik: 2, birgitta: 1 } } ] } ] },

  // Pengarna måste ta slut
  { id: "budgeten", namn: "Samordningsverket", typ: "Budget kvar", fran: 23, varde: 1.4,
    hur: "Samordningsverket har 1,4 miljoner kvar i årets budget. Är de inte slut på fredag får verket mindre nästa år. De ringer runt.",
    steg: [
      { text: "”Vad har ni som kostar 1,4 miljoner?” frågar enhetschefen. Du börjar förklara vad produkten gör. ”Det behövs inte”, säger han snällt.", val: [
        { k: "”Vi har något för exakt det”", text: "”Underbart”, sa han. I bakgrunden köpte någon annan stolar.", till: 1, vanta: 0, e: { L: 2 } },
        { k: "Fråga vad de behöver", text: "Lång tystnad. ”Något för 300 000”, sa han till slut. ”Men det hjälper ju inte mig.”", till: 2, vanta: 0, e: { F: 1 } },
        { k: "Fråga Gunnar om datumen först", text: "”Det som faktureras i år ska levereras i år”, sa Gunnar. Han sa det långsamt och skickade det sedan i ett mejl.", till: 1, vanta: 1, r: { ekonomi: 1 } } ] },
      { text: "De vill ha fakturan före fredag. Leveransen kan komma ”någon gång”. Det vore bra om det inte stod så på fakturan.", val: [
        { k: "Leverera allt före fredag", text: "Fyrahundra licenser på två dagar. Verket har nittio anställda. Resten förvaras i ett skåp.", till: "salt", varde: 1.4, prov: 14000, e: { F: 3, E: -10, L: -2 }, r: { it: -2 } },
        { k: "Skriv ”levererat” på fakturan", text: "Pengarna kom efter två timmar. Verket har aldrig samordnat något så fort.", till: "salt", varde: 1.4, prov: 14000, e: { F: 3, L: 6 }, r: { ekonomi: -1 }, sen: [2, "aff-verket"] },
        { k: "Ta bara betalt för det som hinner fram", kraver: { kan: { rapport: 2 } }, text: "Rätt år, rätt datum, rätt belopp på varje rad. Gunnar läste den två gånger. Den andra gången var för nöjes skull.", till: "salt", varde: 1.2, prov: 12000, e: { F: 4, L: -4 }, r: { ekonomi: 2 } } ] },
      { text: "Behovet är 300 000. Budgeten är 1,4 miljoner. Enhetschefen ser på dig som man ser på någon som inte tänker äta upp.", val: [
        { k: "Sälj för 300 000", text: "Han tackade och köpte stolar för resten. Han säger att du ska komma förbi och prova.", till: "salt", varde: 0.3, prov: 3000, e: { F: 3, L: -4, E: 2 } },
        { k: "Kalla resten för en förstudie", text: "Förstudien ska ta reda på om de behöver det de just har beställt. Ingen har sagt när den börjar.", till: "luft", varde: 1.4, e: { F: 3, L: 7 } },
        { k: "Lägg till tre års support", text: "”Support”, sa han och skrev ner det. ”Vad kostar det?” Du frågade vad han hade kvar.", till: "salt", varde: 1, prov: 10000, e: { F: 2, L: 3 } } ] } ] },

  // Den som älskar er är inte den som bestämmer
  { id: "pahejaren", namn: "Sävberga Livs", typ: "Påhejare", fran: 24, varde: 1.6,
    hur: "Linnéa på Sävberga Livs har sett er produkt och älskar den. Hon har berättat det för alla utom den som bestämmer.",
    steg: [
      { text: "Hon mejlar tre gånger om dagen, med raketer. ”Jag har snackat ihop alla här!” Linnéa har varit på Sävberga i fem månader.", val: [
        { k: "Rapportera att kunden älskar er", text: "Det var sant. Kunden sitter på plan tre, närmast skrivaren.", till: "luft", varde: 2, e: { F: 3, L: 7 } },
        { k: "Fråga vem som skriver under", text: "”Det är väl Mats”, skrev hon. Det kom ingen raket.", till: 1, vanta: 0, e: { F: 1 } },
        { k: "Låt henne driva det", chans: .35, text: "Hon ställde sig vid Mats kaffemaskin två morgnar i rad. Den andra frågade han vad det gällde.", till: 2, vanta: 2, miss: { text: "Hon drev det ända till ett möte. Där sa alla att det var härligt med engagemang. Nu är hon ansvarig för kräftskivan.", till: "dod", e: { E: 2 } } } ] },
      { text: "Mats är ekonomichef och har sagt nej sedan 2016. Linnéa vill hemskt gärna vara med på mötet. Mats vet inte vem hon är.", val: [
        { k: "Ta mötet med Mats själv", text: "Du fick tio minuter. Han använde åtta. Linnéa såg det i kalendern dagen efter.", till: 2, vanta: 1, e: { F: -1 }, sen: [2, "aff-linnea"] },
        { k: "Ta med Linnéa", text: "Hon pratade i en halvtimme. Mats tittade på henne hela tiden. Det gick inte att avgöra på vilket sätt.", till: 2, vanta: 1, e: { E: -4, F: 1 } },
        { k: "Gör bilderna och låt henne visa dem", kraver: { kan: { pres: 2 } }, text: "Tre bilder, inga raketer. Mats ställde en fråga och Linnéa kunde svaret. Hon har fått flytta till plan fem.", till: "salt", varde: 1.6, prov: 16000, e: { F: 4, L: -4 } } ] },
      { text: "Mats har en fråga. ”Vad händer om vi låter bli?” Den har han ställt till varje säljare sedan 2016. Sedan brukar han vänta.", val: [
        { k: "Vänta du också", chans: .45, text: "Två minuter och fyrtio sekunder. ”Vi har haft tre haverier i år”, sa Mats till slut. Det lät som om det bara slank ur honom.", till: "salt", varde: 1.5, prov: 15000, e: { F: 4, L: -4 }, miss: { text: "Mats är bättre på det. Efter fem minuter gick han till sitt nästa möte. Han tog med sig sin stol.", till: "dod", e: { E: -5 } } },
        { k: "”Samma sak som i år”", chans: .55, text: "Mats skrev något i marginalen. Du läste upp och ner. Det var ert namn, rättstavat.", till: "salt", varde: 1.4, prov: 14000, e: { F: 3, L: -4 }, miss: { text: "”I år har gått bra”, sa Mats.", till: "dod", e: { F: -1 } } },
        { k: "Visa vad årets tre haverier kostade", kraver: { kan: { rapport: 2 } }, text: "Allt fanns i deras egen årsredovisning, på sidan 48. Mats bad om arket. Så långt har ingen säljare kommit förut.", till: "salt", varde: 1.6, prov: 16000, e: { F: 4, L: -4 } } ] } ] },

  // Samma dag som samtalen
  { id: "listan", namn: "Kristers kundlista", typ: "Under bordet", fran: 25, varde: 1.3,
    hur: "En säljare hos konkurrenten har fått gå. Krister har en lista med 200 kunder i innerfickan, med priser. Krister bjuder på kaffe.",
    steg: [
      { text: "Krister är duktig. Du har förlorat mot honom två gånger. Nu sitter han där i sin finaste kavaj. ”Hos er är det väl lugnt?” säger han.", val: [
        { k: "Titta på listan", text: "Den var i färg. Du hann läsa sju namn innan du tittade bort. Du tittade bort ganska sakta.", till: 1, vanta: 1, e: { L: 4 }, f: { v5_lista: 1 } },
        { k: "Fråga Leila hur farligt det är", text: "”Är den på papper?” Ja. ”Har du tagit i den?” Nej. ”Fortsätt med det”, sa Leila.", till: 2, vanta: 0, e: { E: -1 }, r: { juridik: 1 } },
        { k: "Ja till kaffet, nej till listan", text: "Krister stoppade tillbaka den. ”Du är den tredje i dag”, sa han. ”De andra två tog kort på den.”", till: 2, vanta: 0, e: { F: 1 } } ] },
      { text: "Fyra av de sju namnen har avtal som går ut nästa månad. Du har inte listan. Du har bara läst den.", val: [
        { k: "Ring de fyra", chans: .6, text: "Två köpte. Alla fyra undrade hur du kunde ringa just nu. Du sa att det var en känsla.", till: "salt", varde: 1.3, prov: 13000, e: { F: 3, L: 4 }, sen: [1, "aff-lista"], miss: { text: "Den första frågade var du hade fått numret. När du ringde den andra hade den första redan ringt.", till: "dod", e: { F: -4, L: 2 } } },
        { k: "Ring Krister i stället", text: "Han svarade innan det ringde. Han hade suttit med telefonen i handen.", till: 2, vanta: 0, e: { E: -1 } },
        { k: "Sök på de sju i ert eget system", kraver: { kan: { system: 2 } }, text: "Fem av dem hade ni själva pratat med för tre år sedan. Dem får man ju ringa. Du skrev upp var du hade hittat dem.", till: "salt", varde: 1, prov: 10000, e: { F: 3, L: 1 } } ] },
      { text: "Krister har sålt samma sak som du i elva år, fast mot er. Kunderna tycker om honom. Han undrar om ni anställer. Nu, av alla veckor.", val: [
        { k: "Önska honom lycka till", text: "Han tog i hand. ”Vi ses på andra sidan”, sa han. Du funderade länge på vilken sida han menade.", till: "dod", e: { E: 3 } },
        { k: "Be honom presentera dig för en kund", text: "Han ringde på en gång. ”Det är en gammal vän”, sa han om dig. Ni hade känt varandra i fyrtio minuter.", till: "salt", varde: 0.7, prov: 7000, e: { F: 2, L: -2 } },
        { k: "Tipsa Pernilla om honom", chans: .4, text: "Pernilla blev överlycklig. Hon hade precis fått en massa lediga stolar. Två av Kristers kunder följde med honom.", till: "salt", varde: 1.2, prov: 6000, e: { F: 2 }, r: { pernilla: 1, vidar: -1 }, miss: { text: "Pernilla sa att det tyvärr är anställningsstopp. Hon sa det i dörren, mellan två samtal, med en ask näsdukar under armen.", till: "dod", e: { E: -3 } } },
        { k: "Anställ honom själv", kraver: { titel: 2 }, text: "Din titel räckte, precis. Han började direkt, på en stol som fortfarande var varm. Fyra kunder följde med.", till: "salt", varde: 1.8, prov: 9000, e: { F: 3, L: -3 }, r: { vidar: -1, birgitta: 1 } } ] } ] },
);

// ---------- vecka 6 ----------
AFFARER.push(
  // De vet vilken dag det är
  { id: "varvet", namn: "Östra Varvet", typ: "Proffsinköpare", fran: 26, varde: 4,
    hur: "Två inköpare från Östra Varvet kommer på besök, några dagar före kvartalets slut. De vet vilken dag det är. Det är därför de kommer.",
    steg: [
      { text: "Bo är vänlig. Britt-Marie antecknar. Ni har begärt 4 miljoner. ”Er konkurrent ligger på 2,8”, säger Bo och ser ut att lida med er.", val: [
        { k: "Möt dem på mitten", text: "”3,4”, sa du. Britt-Marie skrev upp det. ”Då utgår vi från 3,4”, sa Bo.", till: 1, vanta: 0 },
        { k: "Säg ingenting", text: "Bo hällde upp vatten åt alla. Efter tre minuter slutade Britt-Marie att anteckna. Det märkte ni båda.", till: 2, vanta: 0, e: { E: -5 } },
        { k: "Fråga vad som ingår i 2,8", text: "Bo tittade på Britt-Marie. Britt-Marie tittade i blocket. Där stod det bara 2,8.", till: 2, vanta: 1, e: { F: 1 } } ] },
      { text: "3,4 är nu det högsta priset i rummet. De vill ha tio procent till, ”för att kunna bära det internt”. Klockan är halv fem.", val: [
        { k: "Res dig och tacka för dig", chans: .5, text: "Du var framme vid dörren när Bo sa: ”Sätt dig.” Deras tåg gick fem över fem.", till: "salt", varde: 3.4, prov: 32000, e: { F: 4, L: -5 }, miss: { text: "De reste sig också. De hade ett möte till, i huset mitt emot.", till: "dod", e: { F: -4 } } },
        { k: "Ge dem tio procent", text: "De tackade och bad om tio till, mest av vana. Nästa år börjar förhandlingen på tre.", till: "salt", varde: 3, prov: 27000, e: { F: 3, L: -4 }, r: { ekonomi: -1 }, sen: [1, "aff-varvet"] },
        { k: "Skriv in dem i kvartalet redan nu", text: "Kvartalet gick ihop. Bo och Britt-Marie har inte bestämt sig än. De är de enda.", till: "luft", varde: 4, e: { F: 5, L: 11 } },
        { k: "Tio procent, mot ett avtal på tre år", kraver: { kan: { avtal: 2 } }, text: "Britt-Marie la ner pennan. ”Äntligen någon som vill ha något tillbaka”, sa hon. Bo såg förrådd ut.", till: "salt", varde: 3.8, prov: 38000, e: { F: 5, L: -5 }, r: { juridik: 1 } } ] },
      { text: "Bo suckar. Varvet ska i gång på måndag, och deras chef har redan sagt till sin chef att det är löst. Nu är det du som vet vilken dag det är.", val: [
        { k: "3,5 om de skriver på nu", text: "De skrev på nu. I hissen hörde du Bo säga att det gick bra. Du undrade en stund för vem.", till: "salt", varde: 3.5, prov: 34000, e: { F: 4, L: -5 } },
        { k: "4, och utbildningen kostar extra", chans: .5, text: "”Du är omöjlig”, sa Bo och skakade hand. Britt-Marie bad om ditt kort, ifall de skulle börja sälja.", till: "salt", varde: 4.4, prov: 44000, e: { F: 5, L: -6 }, miss: { text: "”Vi hade betalat fyra”, sa Britt-Marie i dörren. ”Det var ordet extra.”", till: "dod", e: { F: -5 } } },
        { k: "Visa vad en dags försening kostar dem", kraver: { kan: { rapport: 2 } }, text: "En dag kostade mer än hela rabatten. Bo bad att få bilden. Han ska använda den mot någon annan på torsdag.", till: "salt", varde: 4, prov: 40000, e: { F: 5, L: -5 } } ] } ] },

  // Där allt började
  { id: "nordvik", namn: "Nordvik Industri", typ: "Gammal bekant", fran: 28, varde: 2.5,
    hur: "Nordvik Industri har fått en ny vd. Hon har läst att de är en av era viktigaste kunder. Hon vill gärna träffa dig.",
    steg: [
      { text: "Hon har hittat allt: grattiskortet, siffran, orden om er fina dialog. ”Miljoner”, säger hon. ”Själva hittar vi nästan ingenting.”", val: [
        { k: "Berätta hur det gick till", text: "Det tog elva minuter. Hon avbröt dig en gång, för att fråga vad det var för slags tårta.", till: 1, vanta: 0, e: { F: -1, L: -8 } },
        { k: "Säg att det var en prognos", text: "”Över något vi hade tackat nej till”, sa hon. Hon skrev upp det, som ett recept.", till: 2, vanta: 0, e: { L: 3 } },
        { k: "Säg att det var din förra chef", text: "”Han hälsade”, sa hon. ”Han sa att det var du.”", till: 2, vanta: 0, e: { F: -2 }, r: { chef: -1 } } ] },
      { text: "Hon är tyst en stund. Sedan vänder hon på sin skärm. I Nordviks egen årsrapport står ert system som infört. Det har stått där i två år.", val: [
        { k: "”Då gör vi det sant”", text: "Två bolag hade ljugit om samma sak, åt varsitt håll. Nu slipper båda rätta något.", till: "salt", varde: 2.5, prov: 24000, e: { F: 4, L: -8 } },
        { k: "”Vad är det ni behöver?”", text: "Fyrtio licenser och någon som visar hur man loggar in. Det hade gått att få veta den första tisdagen.", till: "salt", varde: 0.8, prov: 8000, e: { F: 6, L: -14, E: 5 } } ] },
      { text: "Hon vill se hur siffran blev till. ”Någonstans måste ju någon ha räknat.” Du har en timme på dig.", val: [
        { k: "Säg att affären är på väg in", text: "Det var vad som sades den första fredagen också. Du sa det bättre nu.", till: "luft", varde: 4, e: { F: 4, L: 12 } },
        { k: "Visa siffrans väg genom Makrot", kraver: { kan: { makro: 2 } }, text: "Du visade hur ett produktblad blir miljoner på sex steg. Hon undrade om det går att köra baklänges. Sedan undrade hon vad det kostar.", till: "salt", varde: 3, prov: 30000, e: { F: 5, L: -8 }, r: { dimman: 1 } },
        { k: "Be om ursäkt", chans: .5, text: "Hon såg sig om, som för att se om någon mer hade hört det. Sedan stängde hon dörren.", till: 1, vanta: 0, e: { L: -6 }, miss: { text: "Hon tackade. Hon vill ha ett intyg på att Nordvik aldrig har varit kund. Det blir det sannaste papper ni har skickat dem.", till: "dod", e: { F: -2, L: -10 } } },
        { k: "Rita en bild med många pilar", kraver: { kan: { pres: 2 } }, text: "Alla pilar stämde. Ingen av dem började någonstans. Hon beställde för hälften, så att det skulle finnas något i mitten.", till: "salt", varde: 1.5, prov: 14000, e: { F: 3, L: 4 } } ] } ] },
);

// ---------- efterspelen ----------
Object.assign(SIGNATUR, {
  "Ann-Louise, Bergdala Fönster": ["Kram från oss alla", "Platschef"],
  "Ekhaga Hotell": ["Med vänlig hälsning", "Hotellchef · Mellan oss"],
  "Kent, Tornby Fastigheter": ["Hej så länge", "Fastighetsskötare"],
  "Jennie, Strömdala Kök": ["Hälsningar", "Inköpschef"],
  "Ulvsjö Energi": ["Vänliga hälsningar", "Inköp"],
  "Börje": ["Hälsningar", "Tidigare Halleby Logistik"],
  "Ulla-Britt, Dalhems Tvätt": ["Hör av dig", "Driftchef"],
  "Stenåsa Badhus": ["Hälsningar från kassan", "Inköp"],
  "Agneta, Alsby Tryckeri": ["Vänliga hälsningar", "Ordförande"],
  "Brunnsjö Teknik": ["Vi testar vidare!", "Projektgruppen"],
  "Linnéa, Sävberga Livs": ["Hälsningar", "Plan tre"],
  "Östra Varvet": ["Bo och Britt-Marie", "Strategiskt inköp"],
  "En vd inom Kronvalla": ["Hälsningar", "Vd, enligt egen uppgift"],
});
Object.assign(SENARE, {
  "aff-visitkort": { fran: "Ann-Louise, Bergdala Fönster", amne: "Bilder från festen", text: "Nu sitter bilderna uppe i fikarummet. Du är med på släktfotot. Ingen ville säga till. Vi ses väl på midsommar?", val: [
    { k: "Tacka ja", s: "Vad roligt! Jag tar med sill.", e: { F: 2, E: -3 }, efter: "Du är nu uppsatt på både sill och barnbarnens fiskdamm." },
    { k: "Be att få bli bortklippt", s: "Vilken fin bild! Men klipp gärna bort mig, jag är ju inte släkt.", e: { F: -1, E: 2 }, efter: "Det gick inte att klippa bort dig. Du höll i ett barn." } ] },
  "aff-kaffe": { fran: "Vidar", amne: "Automaten", text: "Kaffeautomaten är borta. Jag sitter kvar på min plats, men nu är det svårt att förklara varför. Visste du om det här?", val: [
    { k: "Jag hade ingen aning", s: "Nej! Jag är lika förvånad som du.", e: { L: 2 }, r: { vidar: -1 }, efter: "Vidar svarade: ”Roland sa något annat. Men han var ju upprörd.”" },
    { k: "Ja, jag visste", s: "Ja. Jag borde ha sagt något.", e: { F: -1 }, r: { vidar: 1 }, efter: "Vidar tackade för förtroendet. Före lunch var det flera som hade det." } ] },
  "aff-ekhaga": { fran: "Ekhaga Hotell", amne: "1 099 kronor", text: "Min gamla leverantör undrar hur ni kunde hamna precis en krona under deras pris. Det undrar jag också. Du hade väl inte läst något?", val: [
    { k: "Jo, ditt mejl kom till mig", s: "Jo. Ditt mejl hamnade hos mig. Jag borde ha sagt det direkt.", e: { F: 1, L: -4 }, efter: "”Tack”, skrev hon. ”Då är det bara jag som har gjort bort mig.”" },
    { k: "Ren tur", s: "Nej, det var ren tur. Vi har en väldigt bra känsla för priser.", e: { F: -1, L: 3 }, efter: "Hon svarade med en tumme. Den går att läsa på två sätt." },
    { k: "Sänk till 1 000 och byt ämne", s: "Vi kan runda av till 1 000. Hur är det på hotellet?", e: { F: 1, K: -500, L: 1 }, efter: "Det var fint på hotellet. Hon tog upp saken igen i slutet av mejlet." } ] },
  "aff-kent": { fran: "Kent, Tornby Fastigheter", amne: "En timme över", text: "Det fungerar! Jag skriver in siffran en gång nu. Jag har fått en hel timme över om dagen och chefen har märkt det. Vad brukar man göra då?", val: [
    { k: "Se upptagen ut", s: "Gå lite fortare i korridoren och ha en pärm med dig.", e: { E: 3, L: 1 }, efter: "Kent har köpt en pärm. Den är tom. Han säger att den känns bra." },
    { k: "Berätta om något du vill göra", s: "Säg till chefen vad du skulle vilja göra med den.", e: { F: 2 }, efter: "Kent ska få rusta cykelrummet. Han har velat det sedan 2011." } ] },
  "aff-jennie": { fran: "Jennie, Strömdala Kök", amne: "Vår internrevision", text: "De undrar hur jag valde just er. Jag tänkte skriva att vi inte kände varandra sedan tidigare. De ringer nog dig också. Säger du samma sak?", val: [
    { k: "Ja, samma sak", s: "Självklart. Trevligt att lära känna dig!", e: { F: 1, L: 5 }, efter: "Den här gången var det hon som skrev av." },
    { k: "Nej, skriv som det var", s: "Skriv som det var. Vi gick i samma klass och priset var rätt.", e: { F: 2, L: -3, E: -3 }, efter: "Revisionen hade redan hittat skolfotot. De tackade för uppriktigheten." } ] },
  "aff-partner": { fran: "Sassa", amne: "Tallmo Trä", text: "Jag ringde Tallmo Trä i dag. De säger att jag inte får det. De läste upp ett stycke med din underskrift. Det är välskrivet.", val: [
    { k: "Jag läste inte listan i tid", s: "Jag skrev på innan jag hade sett listan. Det var mitt fel.", e: { F: -1 }, r: { stjarnan: 1 }, efter: "Sassa svarade: ”Då har du läst den nu.” Det hade du inte. Du gjorde det." },
    { k: "Det var ett strategiskt beslut", s: "Vi såg till helheten. Partnern når fler än vad vi gör.", e: { F: 2, L: 2 }, r: { stjarnan: -2 }, efter: "Sassa svarade inte. Hon har strukit Tallmo Trä från sin lista, med linjal." } ] },
  "aff-padel": { fran: "Niklas", amne: "Min affär", text: "Göran undrar hur jag tänkte med tidrapporterna. Jag sa att jag tänker på dem ofta. Kan du förklara vad jag har sålt?", val: [
    { k: "Förklara, från början", s: "Så klart. Kom förbi, så ritar jag.", e: { E: -5, F: 1 }, r: { bastisen: 1 }, efter: "Niklas tog med sig ritningen till Göran och visade den. Den var upp och ner, men Göran förstod." },
    { k: "Svara Göran åt honom", s: "Jag tar det med Göran, så slipper du.", e: { E: -3, L: 1 }, r: { bastisen: 1, chef: -1 }, efter: "Göran undrade varför Niklas har en assistent." },
    { k: "Det är din affär nu", s: "Det är du som har sålt den. Du fixar det!", e: { E: 2 }, r: { bastisen: -1 }, efter: "Niklas bad Jonas. Jonas berättade för Göran vem som hade sålt den." } ] },
  "aff-ulvsjo": { fran: "Ulvsjö Energi", amne: "Vi behöver ett högt pris igen", text: "Tack för hjälpen sist, vi sparade massor! Nu behöver vårt dotterbolag också ett pris att skrämmas med. Kan du göra ett riktigt högt?", val: [
    { k: "Bara om de köper något litet", s: "Gärna. Om de tar tre licenser på riktigt.", e: { F: 2, K: 1500, L: -1 }, efter: "De tog tre. ”Det var de värda”, skrev dotterbolaget, som inte visste vad de var till för." },
    { k: "Ett högt pris, kommer strax", s: "Absolut! Räcker det med fem miljoner?", e: { E: -2, L: 4 }, efter: "Någon i dotterbolaget råkade nästan skriva på." } ] },
  "aff-leads": { fran: "Adrian, konsult", amne: "Dina 400 leads", text: "Jag har lagt in dina 400 kontakter från mässan i min modell. Alla hamnade i samma ruta. Den heter ”Säljare”. Är det avsiktligt?", val: [
    { k: "Ja, det är ett nytt segment", s: "Ja. Säljare är en underskattad målgrupp.", e: { F: 3, L: 4 }, r: { konsult: 1 }, efter: "Adrian har gjort rutan större. Den har fått en egen färg." },
    { k: "Nej, ta bort dem", s: "Nej. Det fanns inga köpare där. Ta bort dem.", e: { F: -2, L: -7 }, r: { marknad: -1 }, efter: "Rutan blev tom. Adrian fakturerade en halvtimme för att tömma den." } ] },
  "aff-lennart": { fran: "Mamma", amne: "Lennart", text: "Lennart undrar om man kan lämna tillbaka hälften. Han vill inte säga det till dig. Du har inte hört det av mig. Har du ätit?", val: [
    { k: "Ta tillbaka hälften", s: "Säg till Lennart att det ordnar sig. Jag har ätit.", e: { K: -2500, F: -1 }, r: { mamma: 2, ekonomi: -1 }, efter: "Lennart skickade ett foto på en fisk. Så tackar han." },
    { k: "Avtalet gäller tyvärr", s: "Det går tyvärr inte, han har skrivit på. Jag äter sen.", e: { F: 1, E: -3 }, r: { mamma: -2 }, efter: "Mamma svarade ”Okej”, med punkt." },
    { k: "Åk dit och visa hur allt fungerar", s: "Jag åker dit på lördag och visar honom.", e: { E: -7 }, r: { mamma: 1 }, efter: "Han behövde hälften. Den andra hälften tyckte han var rolig." } ] },
  "aff-borje": { fran: "Börje", amne: "Fråga om timpris", text: "Hej. Jag fick gå från Halleby. Nu ringer de varje dag och undrar saker och vill hyra in mig. Vad tar man för sådant?", val: [
    { k: "Dubbelt mot vad du tänkte", s: "Dubbelt mot vad du tänkte säga. Och betalt för påbörjad timme.", e: { F: 1, E: 3 }, efter: "Börje tjänar mer nu. Han startar systemet varje morgon, hemifrån, i morgonrock." },
    { k: "Förlåt för min del i det", s: "Jag räknade på dina timmar. Jag borde ha sagt det till dig. Förlåt.", e: { E: -3, L: -3 }, efter: "”Jag såg arket”, skrev Börje. ”Det var rätt räknat.”" } ] },
  "aff-ullabritt": { fran: "Ulla-Britt, Dalhems Tvätt", amne: "Är du vaken?", text: "Klockan är tio över sex. Skrivaren har hängt sig. Den är inte från er, det vet jag. Men det är ju du som svarar.", val: [
    { k: "Ring upp", s: "God morgon! Jag ringer nu.", e: { E: -6, F: 2 }, efter: "Det var papperet. Ni pratade en stund till om annat." },
    { k: "Svara klockan åtta", s: "God morgon! Hur gick det med skrivaren?", e: { E: 2, F: -1 }, efter: "Den hade löst sig. Hon skrev det med två timmars fördröjning." } ] },
  "aff-badhus": { fran: "Stenåsa Badhus", amne: "Den blå knappen", text: "Den blå knappen har slutat fungera. Du var så snäll sist. Gäller er offert fortfarande? Och kan vi säga att det var ni som vann?", val: [
    { k: "Ja och ja", s: "Den gäller. Och tack, vad roligt att vi vann!", e: { F: 2, K: 5000, L: 2 }, efter: "Protokollet är ändrat. Helhetskänslan var tydligen bättre än de mindes." },
    { k: "Den gäller, men skriv som det var", s: "Offerten gäller. Men skriv att ni har bytt.", e: { F: 3, K: 3000, L: -2 }, efter: "Det gick, men det krävde tre offerter." } ] },
  "aff-massan": { fran: "Fanny, Marknad", amne: "Nästa mässa!", text: "Nu på torsdag! Temat är ”Mänskliga möten”. Du står ensam i montern. Fontänen är med, så ta ombyte.", val: [
    { k: "Jag kommer", s: "Jag är där! Vilken storlek har fontänen?", e: { E: -7, F: 1 }, r: { marknad: 1 }, efter: "Den var större än montern. Folk trodde att den var det ni sålde. Elva ville ha pris." },
    { k: "Skicka Elsa", s: "Elsa är perfekt för det här. Hon behöver träna på människor.", e: { E: 3 }, r: { elsa: -1 }, efter: "Elsa kom tillbaka blöt, med ett riktigt lead och en fråga om hur du mår." } ] },
  "aff-sassa": { fran: "Sassa", amne: "Björkfors", text: "De frågade efter dig i dag. Jag sa att du är bra. Jag säger det sällan, så de frågade vad jag menade.", val: [
    { k: "Vad svarade du?", s: "Tack. Vad svarade du då?", e: { E: 5 }, r: { stjarnan: 1 }, efter: "”Att du ringer rätt person”, skrev Sassa." },
    { k: "Be henne säga det till Niklas", s: "Tack! Kan du säga det till Niklas också?", e: { F: 3 }, efter: "Det gjorde hon. Niklas trodde att det handlade om honom och blev väldigt glad." } ] },
  "aff-sassa-logg": { fran: "Sassa", amne: "14.32", text: "Klockan 14.32 i går bytte Björkfors ägare. Det står vem som gjorde det. Jag skriver bara för att du ska veta att jag kan läsa.", val: [
    { k: "De ringde mig", s: "De ringde mig själva. De bad mig att inte säga något.", e: { F: -1 }, r: { stjarnan: 1 }, efter: "”Det tror jag”, skrev Sassa. ”Nu vet du hur de gör när de byter.”" },
    { k: "Det måste vara systemet", s: "Vad konstigt! Det måste vara omorganisationen.", e: { L: 4 }, r: { stjarnan: -1, it: -1 }, efter: "Sassa satte Tommy på kopia. Tommy skrev: ”Nej.”" },
    { k: "Erbjud henne halva provisionen", s: "Du ska ha hälften. Det var du som byggde upp dem.", e: { K: -4500 }, r: { stjarnan: 2 }, efter: "Hon tog emot den. Ni nämnde det aldrig mer, och ni tänkte båda på det." } ] },
  "aff-bilaga14": { fran: "Leila, Juridik", amne: "Behörig firmatecknare", text: "Kommunen tackar för intyget. Det är tydligen du som får teckna firman. Grattis! Det var nytt för mig och för vd. Hur gick det till?", val: [
    { k: "Jag chansade", s: "Jag chansade. Ingen visste vem det var. Kan vi rätta det?", e: { F: -2, L: -4 }, r: { juridik: 1 }, efter: "Leila rättade det med ett datum och två stämplar. ”Nästa gång ringer du”, skrev hon." },
    { k: "Jag fick det muntligt", s: "Jag fick klartecken muntligt. Minns inte av vem.", e: { L: 4 }, r: { juridik: -2 }, efter: "Leila har sparat svaret. Hon skrev till och med vart." } ] },
  "aff-alsby": { fran: "Agneta, Alsby Tryckeri", amne: "Klockan 19.14", text: "Jag såg i dag vilken tid jag skrev på. 19.14. Vi hade inte dukat av. Jag ångrar inte köpet. Jag ville bara att du skulle veta klockslaget.", val: [
    { k: "Be om ursäkt och riv avtalet", s: "Förlåt. Jag river avtalet, så tar vi det när du själv vill.", e: { K: -5000, F: 1, E: 2 }, efter: "Hon tackade. Hon ringer kanske när hon har kommit i ordning." },
    { k: "Tacka för att hon berättade", s: "Tack för att du berättade. Jag tänker på det också.", e: { E: -5 }, efter: "Det gjorde du. Mest vid kvart över sju." } ] },
  "aff-pilot": { fran: "Brunnsjö Teknik", amne: "Fas tre", text: "Tack för en fantastisk fas två! Vi har redan börjat skissa på fas tre. Tanken är att den ska vara gratis. När kan vi ses?", val: [
    { k: "Det finns ingen fas tre", s: "Det finns ingen fas tre. Det ni har heter att vara kund.", e: { F: 2, L: -2 }, efter: "De tog det bra. De undrade om man kunde testa att vara kund." },
    { k: "Ta mötet", s: "Vad spännande! Jag bokar ett rum.", e: { F: 1, L: 5, E: -3 }, efter: "Nio personer kom. Två av dem har jobbat heltid med piloten sedan starten." } ] },
  "aff-verket": { fran: "Gunnar, Ekonomi", amne: "Ordet ”levererat”", text: "På fakturan till Samordningsverket står det ”levererat”. Jag ringde verket. De undrar när leveransen kommer. Nu är vi två som undrar.", val: [
    { k: "Leverera i natt", s: "Den kommer i natt. Tommy och jag sitter kvar.", e: { E: -10, L: -5 }, r: { it: -1, ekonomi: 1 }, efter: "Det blev sant klockan fyra på morgonen. Gunnar skrev upp klockslaget." },
    { k: "Rätta fakturan", s: "Det var fel av mig. Skicka tillbaka den, så gör jag en ny.", e: { F: -4, L: -7 }, r: { ekonomi: 1 }, efter: "Verket fick tillbaka pengarna och köpte stolar." },
    { k: "Det är en tolkningsfråga", s: "Levererat i betydelsen beslutat. Så gör alla.", e: { L: 5 }, r: { ekonomi: -2 }, efter: "Gunnar tackade för förtydligandet. Han la det i mappen där kvittot ligger." } ] },
  "aff-linnea": { fran: "Linnéa, Sävberga Livs", amne: "Mötet", text: "Jag hade bokat rummet, köpt bullar och sagt till hemma. Sedan såg jag i kalendern att ni redan hade setts. Gick det bra?", val: [
    { k: "Ja, tack vare dig", s: "Ja, och det var din förtjänst. Det ska jag säga till Mats.", e: { F: 1, E: -2 }, efter: "Du sa det till Mats. ”Vem?” sa Mats. Sedan skrev han upp namnet." },
    { k: "Förlåt. Jag borde ha sagt något", s: "Förlåt. Jag borde ha tagit med dig.", e: { E: -4 }, efter: "Hon skrev att det var lugnt. Hon hade tagit med bullarna hem." } ] },
  "aff-lista": { fran: "Jonas", amne: "Fyra samtal på 22 minuter", text: "Hej! Du ringde fyra kunder i rad och alla har avtal som går ut nästa månad. Vilken träff! Jag behöver bara skriva in hur du tänkte. Det finns en ruta.", val: [
    { k: "Säg som det var", s: "Jag såg namnen på en lista som jag inte borde ha tittat på.", e: { F: -4, L: -6 }, r: { jonas: 1 }, efter: "Jonas tackade och skrev in det ordagrant. Rutan var större än du trodde." },
    { k: "Magkänsla", s: "Ren magkänsla. Man lär sig med åren.", e: { L: 5 }, efter: "Jonas skrev ”magkänsla” och satte ett utropstecken. Han är uppriktigt imponerad." },
    { k: "Be honom fråga Leila först", s: "Prata med Leila innan du skriver något, är du snäll.", e: { E: -2 }, r: { juridik: -1 }, efter: "Han skrev in det också." } ] },
  "aff-varvet": { fran: "Östra Varvet", amne: "Tack för senast", text: "Trevligt möte! Ni gick ner tio procent på fyra minuter. Vår revisor läser det som att priset var för högt från början. Ska vi ses igen?", val: [
    { k: "Gärna, om tre år", s: "Gärna! Avtalet är påskrivet. Vi ses när det går ut.", e: { F: 3, L: -1 }, efter: "Britt-Marie svarade med en enda punkt. Bo säger att det är beröm." },
    { k: "Fem procent till, sedan är det klart", s: "Ni får fem procent till. Men sedan är det klart.", e: { F: -2, K: -1500 }, r: { ekonomi: -1 }, efter: "De tackade. De skrev inte att det var klart." } ] },
  "aff-kronvalla": { fran: "En vd inom Kronvalla", amne: "Vårt nya system", text: "Jag läste på intranätet att vi har valt er. Vad roligt för oss. Vilka är ni, och när gjorde vi det?", val: [
    { k: "Åk dit och börja om", s: "Jag är hos dig i morgon klockan åtta och börjar från början.", e: { E: -7, F: 3, L: -4 }, efter: "Det tog två timmar. ”Du hade kunnat fråga”, sa vd:n. ”Jag hade sagt ja.”" },
    { k: "Hänvisa till koncernchefen", s: "Välkommen! Beslutet är fattat centralt. Se bifogad pdf.", e: { F: 1, L: 3 }, r: { birgitta: -1 }, efter: "Vd:n skickade pdf:en vidare till Birgitta, med frågan: ”En av era?”" } ] },
});

// ---------- Tratten: nya kunder att ringa ----------
// Fyra åt gången. Samma format som CRM_SAMTAL i manus.js. Ledtråden finns i statusen eller i hur kunden svarar.
const CRM_FLER = [
  // Tålamod: den som väntar får svar
  { fran: 6, rad: ["Hultets Plantskola", "Har alltid händerna fulla"], samtal: { svar: "hult-1", val: [
    ["Då ringer jag senare.", { svar: "hult-senare", efter: "Tror inte att du ringer senare" }],
    ["Jag väntar.", { svar: "hult-2", val: [
      ["Har du tid att prata affärer?", { svar: "hult-tid", val: [
        ["Vad heter din bror?", { svar: "hult-bror", efter: "Hänvisar till sin bror" }],
        ["Vem är det som bestämmer?", { svar: "hult-regn", efter: "Väntar på regn", ger: { E: 6 } }],
      ] }],
      ["Vad är det du odlar?", { svar: "hult-3", val: [
        ["Vi är snabba. Klart på en dag!", { svar: "hult-snabb", efter: "Tycker att det går för fort", ger: { F: -2 } }],
        ["Vad gör du med det som dör?", { svar: "hult-dor", val: [
          ["Vi lägger det i pipeline.", { svar: "hult-kompost", efter: "Köper två. Tror att ni har en kompost.", ger: { F: 2 }, kop: [2, "två licenser"] }],
          ["Hos oss dör ingenting.", { svar: "hult-plast", efter: "Tror att ni säljer plastblommor", ger: { F: -2 } }],
        ] }],
        ["Det är likadant hos oss.", { svar: "hult-kop", efter: "Köper fyra, när de är mogna", ger: { F: 3 }, kop: [4, "fyra licenser"] }],
      ] }],
    ] }],
  ] } },
  // Går inte att sälja till. Men växeln vet vart folk har åkt.
  { fran: 6, rad: ["Svanå Taxi", "Svarar alltid direkt"], samtal: { svar: "taxi-1", val: [
    ["Jag ringer från Corporate Accounts.", { svar: "taxi-bil", efter: "Har skickat en bil", ger: { F: -1 } }],
    ["Hem.", { svar: "taxi-hem", val: [
      ["Vart åkte min företrädare?", { svar: "taxi-fore", val: [
        ["Vad var det som skulle hämtas?", { svar: "taxi-hamta", efter: "Minns din företrädare", ger: { F: 2, E: 3 } }],
        ["Och sedan?", { svar: "taxi-vart", efter: "Säger inte vart det bar av", ger: { E: 7 } }],
      ] }],
      ["Nej, en annan adress.", { svar: "taxi-nej", efter: "Har din adress nu", ger: { E: 6 } }],
    ] }],
    ["Till någon som vill köpa licenser.", { svar: "taxi-kund", val: [
      ["Kan ni köra mig härifrån?", { svar: "taxi-tag", efter: "Kan köra dig till tåget", ger: { E: 5 } }],
      ["Vill ni ha några själva?", { svar: "taxi-gor", val: [
        ["Den effektiviserar era flöden.", { svar: "taxi-flode", efter: "Har inga flöden, bara bilar", ger: { F: -2 } }],
        ["Jag är inte helt säker.", { svar: "taxi-saker", efter: "Tycker att du är ärlig", ger: { F: 3 } }],
      ] }],
    ] }],
  ] } },
  // Ärlighet om priset. Hustrun står bredvid och lyssnar.
  { fran: 6, rad: ["Rydals Bowling", "Vill veta lägsta pris"], samtal: { svar: "bowl-1", val: [
    ["900. Det är också det högsta.", { svar: "bowl-kop", efter: "Köper sex licenser utan att pruta", ger: { F: 4 }, kop: [6, "sex licenser"] }],
    ["Vad hade ni tänkt er?", { svar: "bowl-noll", val: [
      ["Då möts vi på halva.", { svar: "bowl-halva", val: [
        ["900.", { svar: "bowl-upp", val: [
          ["Nej, förlåt. Halva.", { svar: "bowl-fjardedel", efter: "Väntar på en fjärdedel", ger: { F: -3 } }],
          ["Nu gör man det.", { svar: "bowl-slar", efter: "Köper fyra innan det blir dyrare", ger: { F: 3 }, kop: [4, "fyra licenser"] }],
        ] }],
        ["Halva är det lägsta.", { svar: "bowl-kallare", efter: "Letar efter ett lägre pris", ger: { F: -2 } }],
      ] }],
      ["900. Jag kan bara ett pris.", { svar: "bowl-kop", efter: "Köper sex licenser utan att pruta", ger: { F: 3 }, kop: [6, "sex licenser"] }],
    ] }],
    ["Varför frågar alla det först?", { svar: "bowl-varfor", val: [
      ["Låt mig prata med henne.", { svar: "bowl-fru", efter: "Hustrun är inte där, säger hon", ger: { E: 4 } }],
      ["Säg att du fick ner mig.", { svar: "bowl-ner", val: [
        ["Från 900.", { svar: "bowl-samma", efter: "Hustrun kan räkna", ger: { F: -1, E: 4 } }],
        ["Från 1 000.", { svar: "bowl-tusen", efter: "Köper sex licenser och känner sig hård", ger: { F: 3, L: 2 }, kop: [6, "sex licenser"] }],
      ] }],
    ] }],
  ] } },
  // Tystnad. Han säljer inte sin tid, men han delar med sig.
  { fran: 6, rad: ["Holmens Ur", "Svarar efter en stund"], samtal: { svar: "ur-1", val: [
    ["(Vänta.)", { svar: "ur-vanta", val: [
      ["Har du en kvart över?", { svar: "ur-kvart", val: [
        ["Vilken av dem går rätt?", { svar: "ur-ratt", efter: "Räknar ut ett genomsnitt", ger: { E: 6 } }],
        ["Då säljer jag nog inget i dag.", { svar: "ur-salj", efter: "Tycker att du väntar fint", ger: { E: 5, F: 1 } }],
      ] }],
      ["Vad räknade du?", { svar: "ur-kugg", val: [
        ["Gärna.", { svar: "ur-tick", val: [
          ["Vad kostar den?", { svar: "ur-stannar", efter: "Har börjat om", ger: { F: -2 } }],
          ["(Var tyst.)", { svar: "ur-tyst", efter: "Ni lyssnade på en klocka tillsammans", ger: { E: 15 } }],
        ] }],
        ["Jag har lite bråttom.", { svar: "ur-brattom", efter: "Lever på folk som har bråttom", ger: { F: -1 } }],
      ] }],
    ] }],
    ["Hallå?", { svar: "ur-halla", val: [
      ["Förlåt. Börja om, jag väntar.", { svar: "ur-om", efter: "Räknar. Du kan ringa i morgon.", ger: { E: 5 } }],
      ["Jag har ett erbjudande.", { svar: "ur-ett", efter: "Får börja om från ett", ger: { F: -2 } }],
    ] }],
  ] } },

  // Hunden bestämmer
  { fran: 11, rad: ["Kärrdala Kennel", "Svårt att höra vad de säger"], samtal: { svar: "kennel-1", val: [
    ["Vad säger Doris?", { svar: "kennel-doris", val: [
      ["Nej, jag är ingen säljare.", { svar: "kennel-fel", val: [
        ["Okej. Jag är säljare.", { svar: "kennel-erkann", efter: "Doris har lugnat sig", ger: { F: 1, E: 3 } }],
        ["Hon kan inte veta det.", { svar: "kennel-vet", efter: "Doris litar inte på dig", ger: { F: -3 } }],
      ] }],
      ["Hon har rätt. Får jag prata med henne?", { svar: "kennel-lur", val: [
        ["Det stannar mellan oss.", { svar: "kennel-mellan", efter: "Doris vill att du ringer igen", ger: { F: 2, E: 6 } }],
        ["Priset.", { svar: "kennel-kop", efter: "Köper åtta licenser. Doris godkände.", ger: { F: 4 }, kop: [8, "åtta licenser"] }],
      ] }],
    ] }],
    ["Jag ringer när det är lugnare.", { svar: "kennel-lugnt", val: [
      ["Vad heter de?", { svar: "kennel-namn", efter: "Springer efter Revisorn", ger: { E: 6 } }],
      ["Då behöver ni ordning.", { svar: "kennel-ordning", val: [
        ["900 kronor.", { svar: "kennel-nej", efter: "Doris sa nej", ger: { F: -1 } }],
        ["Vad brukar Doris säga ja till?", { svar: "kennel-pastej", efter: "Köper fyra, mot leverpastej", ger: { F: 3 }, kop: [4, "fyra licenser"] }],
      ] }],
    ] }],
  ] } },
  // En vikarie viskar, för barnen sover. Det är barnen som bestämmer.
  { fran: 11, rad: ["Lillängens Förskola", "Det är vila"], samtal: { svar: "forskola-1", val: [
    ["Får jag prata med den som bestämmer?", { svar: "forskola-vuxen", val: [
      ["Väck Noor.", { svar: "forskola-kjell", efter: "Noor sover fortfarande", ger: { F: -1, E: 3 } }],
      ["Vad gör du medan hon sover?", { svar: "forskola-vakt", val: [
        ["Är det ett bra jobb?", { svar: "forskola-jobb", efter: "Har ett bättre jobb än du", ger: { E: 10 } }],
        ["Vem är din chef?", { svar: "forskola-chef", efter: "Har en rättvis chef på fem år", ger: { E: 6 } }],
      ] }],
    ] }],
    ["Hur länge har du varit där?", { svar: "forskola-2", val: [
      ["Ja, precis så.", { svar: "forskola-kompis", efter: "Undrar vad ni gör. Du kom inte på något.", ger: { F: -3 } }],
      ["Jag är säljare.", { svar: "forskola-3", val: [
        ["Det bästa som finns!", { svar: "forskola-bast", efter: "Har hört det förut", ger: { F: -1 } }],
        ["Det är helt okej.", { svar: "forskola-okej", val: [
          ["Säg att jag ringer igen.", { svar: "forskola-igen", efter: "Har satt upp dig på en lista", ger: { E: -2 } }],
          ["Vad ska du säga till henne?", { svar: "forskola-sager", efter: "Har bjudit dig på soppa", ger: { F: 3, E: 9 } }],
        ] }],
      ] }],
    ] }],
  ] } },
  // Korthet
  { fran: 11, rad: ["Torps Åkeri", "Kör just nu"], samtal: { svar: "akeri-1", val: [
    ["Då berättar jag lite om oss.", { svar: "akeri-om", val: [
      ["Vad är krångligast i bilen?", { svar: "akeri-krangel", val: [
        ["Vi bokar ett möte om det.", { svar: "akeri-mote", efter: "Sitter bakom en traktor", ger: { F: -2 } }],
        ["Ja.", { svar: "akeri-kort", efter: "Köper tolv licenser. Gillade ditt svar.", ger: { F: 5 }, kop: [12, "tolv licenser"] }],
      ] }],
      ["Vi grundades 1998 och …", { svar: "akeri-tunnel", efter: "Försvann i en tunnel", ger: { F: -2 } }],
    ] }],
    ["Tolv licenser, 750 styck.", { svar: "akeri-vad", val: [
      ["Ni slipper fraktsedlarna.", { svar: "akeri-kop", efter: "Köper tolv licenser. Kör vidare.", ger: { F: 4 }, kop: [12, "tolv licenser"] }],
      ["Det är en helhetslösning som …", { svar: "akeri-tuta", efter: "Fick en tuta efter sig", ger: { F: -2 } }],
    ] }],
    ["Kör försiktigt. Jag ringer i kväll.", { svar: "akeri-kvall", val: [
      ["Vad är det du lyssnar på?", { svar: "akeri-radio", efter: "Lyssnar på samma bok för tredje gången", ger: { E: 8 } }],
      ["Då säger vi klockan åtta.", { svar: "akeri-atta", efter: "Lastar klockan åtta", ger: { E: 4 } }],
    ] }],
  ] } },
  // Någon som är bättre på det här än du
  { fran: 11, rad: ["Norrby Försäkring", "Samtalet spelas in"], samtal: { svar: "forsakring-1", val: [
    ["Jag vill sälja licenser.", { svar: "forsakring-2", val: [
      ["Går det ofta dåligt?", { svar: "forsakring-arende", val: [
        ["Ja, läs.", { svar: "forsakring-las", efter: "Har läst upp ärendet", ger: { E: -4, F: 3 } }],
        ["Nej tack.", { svar: "forsakring-nej", efter: "Tycker att du är klok", ger: { E: 3 } }],
      ] }],
      ["Nej.", { svar: "forsakring-kopt", val: [
        ["Jag ångrar mig.", { svar: "forsakring-angra", efter: "Har sålt två försäkringar till dig", ger: { F: -2 } }],
        ["Vad täcker den?", { svar: "forsakring-tacker", efter: "Har sålt en försäkring till dig", ger: { E: 4, F: -1 } }],
      ] }],
    ] }],
    ["Varför skulle ni ringa mig?", { svar: "forsakring-villkor", val: [
      ["Ta bort mig från den.", { svar: "forsakring-bort", efter: "Tar bort dig så småningom", ger: { E: -3 } }],
      ["Hur bra är du på att sälja?", { svar: "forsakring-salja", efter: "Sålde mer i går än du har gjort", ger: { F: 2, E: 3 } }],
    ] }],
  ] } },

  // Ta betalt du också
  { fran: 16, rad: ["Ekholms Advokater", "Tar betalt per minut"], samtal: { svar: "advokat-1", val: [
    ["Ett bra erbjudande.", { svar: "advokat-faktura", val: [
      ["Hur mycket är den på?", { svar: "advokat-belopp", efter: "Har skickat två fakturor", ger: { F: -2 } }],
      ["Jag bestrider den.", { svar: "advokat-bestrid", val: [
        ["Då vill jag förlikas.", { svar: "advokat-forlik", efter: "Köper tre licenser. Målet är avslutat.", ger: { F: 3 }, kop: [3, "tre licenser"] }],
        ["Vi ses i rätten.", { svar: "advokat-ratten", efter: "Ser fram emot rätten", ger: { F: -3, E: -3 } }],
      ] }],
    ] }],
    ["Vem betalar för det här samtalet?", { svar: "advokat-2", val: [
      ["Jag tar också betalt. 750 i minuten.", { svar: "advokat-3", val: [
        ["Det står i vårt avtal.", { svar: "advokat-avtal", val: [
          ["Förlåt, jag chansade.", { svar: "advokat-chans", efter: "Kallar det för ett yrkande", ger: { F: 1 } }],
          ["Det vi ingick nyss, muntligt.", { svar: "advokat-vittne", efter: "Köper fem licenser. Det fanns ett vittne.", ger: { F: 4 }, kop: [5, "fem licenser"] }],
        ] }],
        ["Du ställde en fråga till mig.", { svar: "advokat-kop", efter: "Köper tio licenser. Minuterna kvittades.", ger: { F: 5 }, kop: [10, "tio licenser"] }],
      ] }],
      ["Då lägger jag på.", { svar: "advokat-klok", efter: "Kallade dig en bra klient", ger: { F: 2 } }],
    ] }],
  ] } },
  // Omvänd psykologi hela vägen: ger man efter är det förstört
  { fran: 16, rad: ["Gårdsby Golf", "Endast för medlemmar"], samtal: { svar: "golf-1", val: [
    ["Då är det nog inget för er heller.", { svar: "golf-2", val: [
      ["Jag kan sätta upp er på vår lista.", { svar: "golf-3", val: [
        ["Det får jag inte säga.", { svar: "golf-kop", efter: "Köper femton licenser. Det ska inte spridas.", ger: { F: 5 }, kop: [15, "femton licenser"] }],
        ["Ni är först!", { svar: "golf-forst", efter: "Vill inte stå på en tom lista", ger: { F: -2 } }],
      ] }],
      ["Jag kan göra ett undantag.", { svar: "golf-undantag", val: [
        ["Och ni får rabatt.", { svar: "golf-rabatt", efter: "Behövde gå och tvätta händerna", ger: { F: -3 } }],
        ["Jag tänkte fel. Det går inte.", { svar: "golf-gar", val: [
          ["Jo, kanske.", { svar: "golf-kanske", efter: "Tycker att du vacklar", ger: { F: -2 } }],
          ["Jag måste fråga uppåt.", { svar: "golf-fem", efter: "Köper fem licenser, utan att verka ivriga", ger: { F: 3 }, kop: [5, "fem licenser"] }],
        ] }],
      ] }],
    ] }],
    ["Jag vill inte spela. Jag säljer.", { svar: "golf-ko", val: [
      ["Vem står först i den?", { svar: "golf-forsta", efter: "Har din företrädare överst på listan", ger: { F: 1, E: -2 } }],
      ["Sätt upp mig.", { svar: "golf-uppsatt", efter: "Du står på kölistan för säljare", ger: { E: 3 } }],
    ] }],
  ] } },
  // Behöver ingenting. Det gör du.
  { fran: 16, rad: ["Lindöns Värdshus", "Fullbokat till maj"], samtal: { svar: "vardshus-1", val: [
    ["Vi kan hjälpa er med bokningarna.", { svar: "vardshus-bok", val: [
      ["Hur blev det så fullt?", { svar: "vardshus-hur", val: [
        ["Det låg i en låda här.", { svar: "vardshus-lada", efter: "Har ett bord vid fönstret åt dig", ger: { E: 13, F: 1 } }],
        ["Vi har ett register.", { svar: "vardshus-register", efter: "Vill bort ur registret", ger: { F: -1 } }],
      ] }],
      ["Vad roligt för er. På riktigt.", { svar: "vardshus-tack", efter: "Blev glada att du blev glad", ger: { E: 7, F: 1 } }],
    ] }],
    ["Ett bord för en, i kväll.", { svar: "vardshus-en", val: [
      ["Jag tar med en kund.", { svar: "vardshus-kund", efter: "Blev plötsligt fullt" }],
      ["Ja. Det kan bli sent.", { svar: "vardshus-soppa", val: [
        ["Kan jag få kvitto på den?", { svar: "vardshus-kvitto", efter: "Har skrivit ett kvitto på soppan", ger: { E: 9, F: 1 } }],
        ["Tack. Varför är du så snäll?", { svar: "vardshus-snall", efter: "Har ställt undan soppa åt dig", ger: { E: 15 } }],
      ] }],
    ] }],
  ] } },
  // Ren tur: sista dagen med penna
  { fran: 16, rad: ["Tegelbrukets Data", "Slutar klockan fyra i dag"], samtal: { svar: "tegel-1", val: [
    ["Då ringer jag din efterträdare.", { svar: "tegel-ingen", val: [
      ["Vem ska jag prata med då?", { svar: "tegel-skrivare", efter: "Hänvisar till skrivaren", ger: { E: 4 } }],
      ["Grattis.", { svar: "tegel-grattis", val: [
        ["Skriv på något sista, då.", { svar: "tegel-sista", efter: "Köpte fem licenser, på skoj", ger: { F: 3 }, kop: [5, "fem licenser"] }],
        ["Är du inte rädd?", { svar: "tegel-radd", efter: "Går hem klockan fyra", ger: { E: 9 } }],
      ] }],
    ] }],
    ["Vad ska du göra sedan?", { svar: "tegel-bat", val: [
      ["Hur vågade du?", { svar: "tegel-vaga", efter: "Bygger en båt", ger: { E: 10 } }],
      ["Behöver båten licenser?", { tur: .5, svar: "tegel-kop", efter: "Köpte tjugo licenser och gick hem", ger: { F: 5 }, kop: [20, "tjugo licenser"], miss: { svar: "tegel-miss", efter: "Slutade tio minuter tidigare", ger: { F: -2 } } }],
    ] }],
    ["Toppen! Skriv under här.", { svar: "tegel-nej", val: [
      ["Det är bara en formalitet.", { svar: "tegel-form", efter: "Undrar om du är släkt med ledningen", ger: { F: -3 } }],
      ["Vad var det du skrev på?", { svar: "tegel-skrev", efter: "Läste aldrig sidan två", ger: { E: -3, F: 2 } }],
    ] }],
  ] } },

  // Samma vecka hos dem
  { fran: 21, rad: ["Storåsens Flygplats", "Väntar på besked"], samtal: { svar: "flyg-1", val: [
    ["Passar det bättre i morgon?", { svar: "flyg-morgon", val: [
      ["För dig.", { svar: "flyg-dig", val: [
        ["Kan du skriva på före tre?", { svar: "flyg-tre", efter: "Skrev inte på. Bad om ursäkt för det.", ger: { F: -3, E: -3 } }],
        ["Vad vill du prata om?", { svar: "flyg-vader", efter: "Ni pratade om vädret", ger: { E: 8, F: 1 } }],
      ] }],
      ["För den som svarar då.", { svar: "flyg-andra", efter: "Har samma nummer i morgon", ger: { E: -4 } }],
    ] }],
    ["Vi ska också ha samtal.", { svar: "flyg-2", val: [
      ["Det gäller nog inte mig.", { svar: "flyg-inte", efter: "Sa likadant själv", ger: { E: -5 } }],
      ["Jag vet inte. Hur är det hos er?", { svar: "flyg-hos", val: [
        ["Vad gör du om det blir du?", { svar: "flyg-plan", efter: "Vill se ett plan lyfta", ger: { E: 7, F: 1 } }],
        ["Jag är kvar i luren.", { svar: "flyg-kvar", efter: "Höll dig kvar en stund till", ger: { E: 10, F: 3 } }],
      ] }],
    ] }],
  ] } },
  // Tre nivåer av ärlighet mot proffs
  { fran: 21, rad: ["Mellersta Banken", "Har avvisat tolv säljare"], samtal: { svar: "bank-1", val: [
    ["Det får ni avgöra.", { svar: "bank-2", val: [
      ["Hjälptexten. Den är obegriplig.", { svar: "bank-3", val: [
        ["Vi har en process för det.", { svar: "bank-process", efter: "Har också en process", ger: { F: -2 } }],
        ["Då ringer ni mig.", { svar: "bank-kop", efter: "Köper fyrtio licenser och ditt nummer", ger: { F: 7, E: -6 }, kop: [40, "fyrtio licenser"] }],
      ] }],
      ["Den har inga svagheter.", { svar: "bank-svag", val: [
        ["Jo. Den låser sig ibland.", { svar: "bank-laser", val: [
          ["Nästan aldrig.", { svar: "bank-nastan", efter: "Har skrivit upp ordet nästan", ger: { F: -2 } }],
          ["När man har bråttom.", { svar: "bank-femton", efter: "Köper femton licenser. Kände igen felet.", ger: { F: 5 }, kop: [15, "femton licenser"] }],
        ] }],
        ["Den är väldigt omtyckt.", { svar: "bank-omtyckt", efter: "Vill ha namn och telefonnummer", ger: { F: -3 } }],
      ] }],
    ] }],
    ["Den är snabb, säker och enkel.", { svar: "bank-tolv", val: [
      ["Vad borde jag ha sagt?", { svar: "bank-borde", efter: "Får inte ge ledtrådar", ger: { F: 1 } }],
      ["Den är dessutom billig.", { svar: "bank-billig", efter: "Blev oroliga av ordet billig", ger: { F: -2 } }],
    ] }],
  ] } },
  // Gemensamt intresse: tak som läcker
  { fran: 21, rad: ["Kungsfors Slott", "Greven svarar själv"], samtal: { svar: "slott-1", val: [
    ["Ja, precis.", { svar: "slott-hink", val: [
      ["Jag är tyvärr bara säljare.", { svar: "slott-saljare", val: [
        ["Bara i telefon.", { svar: "slott-telefon", efter: "Köper fem licenser, som sällskap", ger: { F: 3 }, kop: [5, "fem licenser"] }],
        ["Ja.", { svar: "slott-stege", efter: "Väntar på dig på torsdag", ger: { E: 4, F: 1 } }],
      ] }],
      ["Jag kommer i morgon.", { svar: "slott-morgon", efter: "Väntar på dig i norra flygeln", ger: { F: -3, L: 2 } }],
    ] }],
    ["Nej. Men hur är det med taket?", { svar: "slott-2", val: [
      ["Ja, fast det är av luft.", { svar: "slott-luft", val: [
        ["Det är ganska högt upp.", { svar: "slott-hogt", efter: "Förstår precis hur du har det", ger: { E: 4, F: 3 } }],
        ["Tack, gärna.", { svar: "slott-te", efter: "Har dukat för te under paraply", ger: { E: 10 } }],
      ] }],
      ["Nej, jag hyr en tvåa.", { svar: "slott-3", val: [
        ["Nej, den är helt torr.", { svar: "slott-torr", efter: "Är glad för din skull", ger: { E: 6 } }],
        ["Bara på fredagar, när hyran dras.", { svar: "slott-kop", efter: "Köper tjugofem licenser, en per hink", ger: { F: 6 }, kop: [25, "tjugofem licenser"] }],
      ] }],
    ] }],
  ] } },
  // Du ringer dig själv
  { fran: 21, rad: ["Corporate Accounts", "Okänt vem som la in dem"], samtal: { svar: "egen-1", val: [
    ["Chefen, tack.", { svar: "egen-chef", val: [
      ["Den som har tid.", { svar: "egen-tid", efter: "Kopplade dig till pausmusiken", ger: { E: 5 } }],
      ["Den som är min.", { svar: "egen-min", efter: "Hittar dig inte i listan", ger: { E: -4, F: 1 } }],
    ] }],
    ["Mig själv.", { svar: "egen-2", val: [
      ["Jag sitter på den stolen.", { svar: "egen-sitter", val: [
        ["Kan du titta en gång till?", { svar: "egen-titta", efter: "Hittade dig under Övrigt", ger: { F: 1, E: 3 } }],
        ["Var sitter du själv?", { svar: "egen-var", efter: "Ser dig härifrån", ger: { E: -5 } }],
      ] }],
      ["Ja, gärna.", { svar: "egen-sok", val: [
        ["Vem är den andra?", { svar: "egen-andra", efter: "Tror att du skulle tycka om den andra", ger: { E: -4, F: 1 } }],
        ["När är intervjun?", { svar: "egen-intervju", efter: "Hör av sig till dig, eller till dig", ger: { F: 4, E: -3 } }],
      ] }],
    ] }],
  ] } },
];

// Tal skrivs med bokstäver här, så att rösterna läser rätt.
Object.assign(MANUS, {
  // Vattnar medan hon pratar. Har aldrig bråttom.
  "ring/hult-1": ["kund", "Plantskolan. Ja, du får vänta lite, jag står här med slangen."],
  "ring/hult-senare": ["kund", "Ja ja. Så säger de. Det är bara tomaterna som kommer tillbaka."],
  "ring/hult-2": ["kund", "Så ja. Nu har alla fått. Är du kvar? Det brukar de inte vara."],
  "ring/hult-tid": ["kund", "Tid har jag. Affärerna sköter min bror. Han har ingen tid."],
  "ring/hult-bror": ["kund", "Göte. Han sitter här bredvid. Han skakar på huvudet."],
  "ring/hult-regn": ["kund", "Regnet. Och regnet ringer aldrig tillbaka."],
  "ring/hult-3": ["kund", "Äppelträd, mest. De tar tio år på sig. Folk vill ha dem till på lördag."],
  "ring/hult-snabb": ["kund", "På en dag? Nej du. Då har det inga rötter."],
  "ring/hult-dor": ["kund", "Det? Det lägger vi i en hög bakom växthuset, och så låtsas vi som om det var meningen. Hur gör ni?"],
  "ring/hult-kompost": ["kund", "Jaha, ni har också en hög. Vad skönt att höra. Då tar jag två."],
  "ring/hult-plast": ["kund", "Dör ingenting? Då är det plast, det du har."],
  "ring/hult-kop": ["kund", "Då förstår vi varandra. Jag tar fyra. Skicka dem när de är mogna."],

  // Växeltelefonist sedan urminnes tider. Radion sprakar.
  "ring/taxi-1": ["kund", "Svanå Taxi, vart ska du?"],
  "ring/taxi-bil": ["kund", "Corporate Accounts, dit hittar vi. Bilen kommer om fem minuter. Den brukar få vänta runt hörnet."],
  "ring/taxi-hem": ["kund", "Hem, ja. Du låter som om det var dags. Är det samma adress som din företrädare?"],
  "ring/taxi-fore": ["kund", "Först till kontoret, mitt i natten, för att hämta något. Motorn fick vara i gång."],
  "ring/taxi-hamta": ["kund", "En krukväxt. Den fick åka fram, med bälte. Vi tog inget extra för det."],
  "ring/taxi-vart": ["kund", "Det säger vi inte. Men det låg vid vatten. Och det blev ingen returresa."],
  "ring/taxi-nej": ["kund", "Bra, vännen. Då skriver jag upp den. Det är billigare före sex, om du skulle råka komma loss."],
  "ring/taxi-kund": ["kund", "Jaså, dit. Dit har vi kört många från er. De blev kvar i bilen. Vill du ändå?"],
  "ring/taxi-tag": ["kund", "Jag kan köra dig till tåget. Sedan är det du som bestämmer, och det är där de flesta börjar krångla."],
  "ring/taxi-gor": ["kund", "Vi? Vad gör en sådan?"],
  "ring/taxi-flode": ["kund", "Flöden? Bil fyra, vet du om vi har några flöden? Nej. Han säger att vi har elva bilar."],
  "ring/taxi-saker": ["kund", "Nej, det visste inte den förra heller. Fast det kom fram först vid rondellen. Ha det så gott."],

  // Klot och käglor i bakgrunden. Spelar hård, för hustrun lyssnar.
  "ring/bowl-1": ["kund", "Rydals Bowling! Vad är ert lägsta pris?"],
  "ring/bowl-kop": ["kund", "Åh, tack. Jag avskyr att pruta. Det är min fru som säger att man måste. Sex stycken!"],
  "ring/bowl-noll": ["kund", "Noll! Så. Nu är det din tur."],
  "ring/bowl-halva": ["kund", "Halva! Bra! Då är halva ert pris. Och vad är ert lägsta?"],
  "ring/bowl-upp": ["kund", "Va? Nu gick det ju uppåt. Så gör man väl inte? Gör man så?"],
  "ring/bowl-fjardedel": ["kund", "Aha! Du viker dig! Då väntar jag på en fjärdedel. Hej!"],
  "ring/bowl-slar": ["kund", "Jädrar. Då slår jag till innan det blir tusen. Fyra! Snabbt!"],
  "ring/bowl-kallare": ["kund", "Du sa det med en liten paus. Det finns en källare under halva. Jag hör det på dig."],
  "ring/bowl-varfor": ["kund", "Jo, min fru står här bredvid. Vi har kommit överens om att jag ska vara hård. Hur låter jag?"],
  "ring/bowl-fru": ["kund", "Hon säger att hon inte är här."],
  "ring/bowl-ner": ["kund", "Hör du, Gunilla? Jag fick ner priset! Hon undrar från vad."],
  "ring/bowl-samma": ["kund", "Från niohundra till niohundra. Hon räknar. Nu går hon härifrån. Vi får höras."],
  "ring/bowl-tusen": ["kund", "Från tusen, Gunilla! Hon nickar! Hon har inte nickat sedan vi köpte banan. Sex stycken!"],

  // Urmakare. Långa pauser. Hundratals klockor tickar.
  "ring/ur-1": ["kund", "Holmens Ur."],
  "ring/ur-halla": ["kund", "Jag hör dig. Jag var på trehundratolv."],
  "ring/ur-om": ["kund", "Tack. Ett. Två. Tre. Du kan lägga på så länge. Fyra."],
  "ring/ur-ett": ["kund", "Så. Där försvann det igen. Ett."],
  "ring/ur-vanta": ["kund", "Trehundratretton. Trehundrafjorton. Så. Tack för att du väntade."],
  "ring/ur-kvart": ["kund", "Jag har fyrahundra klockor på väggen. Ingen av dem är överens med någon annan."],
  "ring/ur-ratt": ["kund", "Ingen. Man får lyssna på allihop och ta något mittemellan. Det blir oftast lunch."],
  "ring/ur-salj": ["kund", "Nej. Men du väntar fint. Det är inte så många som kan det."],
  "ring/ur-kugg": ["kund", "Kuggar. Den här har stått stilla sedan i maj. Vill du höra när jag släpper den?"],
  "ring/ur-brattom": ["kund", "Det har alla. Det är därför jag har något att laga."],
  "ring/ur-tick": ["kund", "Då släpper jag. Där. Hör du?"],
  "ring/ur-stannar": ["kund", "Nu stannade den."],
  "ring/ur-tyst": ["kund", "Fyra minuter. Vet du hur länge sedan det var någon hann lyssna så länge? Tack ska du ha."],

  // Skriker över tolv hundar. Glad hela tiden.
  "ring/kennel-1": ["kund", "Kärrdala! Vänta, det är bara Doris som skäller! Doris! Det är telefon!"],
  "ring/kennel-doris": ["kund", "Att det är en säljare! Hon har aldrig fel!"],
  "ring/kennel-fel": ["kund", "Hör du? Nu morrar hon! Det gör hon bara när någon ljuger, eller när det åskar!"],
  "ring/kennel-erkann": ["kund", "Så, nu slutade hon. Hon är inte arg. Hon vill bara höra det."],
  "ring/kennel-vet": ["kund", "Hon hörde det där också! Nu har du alla tolv emot dig!"],
  "ring/kennel-lur": ["kund", "Varsågod! Här är luren, Doris! Men vad nu? Hon la sig ner. Vad sa du till henne?"],
  "ring/kennel-mellan": ["kund", "Ja, hon berättar det för mig i kväll. Men ring gärna igen! Hon viftar!"],
  "ring/kennel-kop": ["kund", "Och ändå la hon sig? Då är det rimligt! Vi tar åtta!"],
  "ring/kennel-lugnt": ["kund", "Lugnare? Det här är lugnt! Du skulle höra dem när brevbäraren kommer!"],
  "ring/kennel-namn": ["kund", "Doris, Bosse, Lilla Bosse, Revisorn. Nej! Vem öppnade för Revisorn? Revisorn, stanna!"],
  "ring/kennel-ordning": ["kund", "Ordning har vi! Det är bara ljudet vi inte har ordning på! Vad kostar det?"],
  "ring/kennel-nej": ["kund", "Niohundra, Doris! Hör du? Det var ett nej. Det var till och med ett långt nej."],
  "ring/kennel-pastej": ["kund", "Leverpastej! Lägg en burk i kartongen, så tar vi fyra! Fyra licenser, inte fyra burkar! Eller, båda!"],

  // Fem år. Allvarlig. Tar uppdraget på största allvar.
  "ring/forskola-1": ["kund", "Lillängens Förskola. Jag viskar, för de sover. Jag är bara vikarie."],
  "ring/forskola-vuxen": ["kund", "I dag är det Noor som bestämmer. Hon är fem år. Hon sover."],
  "ring/forskola-kjell": ["kund", "Nej. Då börjar Kjell sjunga."],
  "ring/forskola-vakt": ["kund", "Jag sitter här. Det är hela uppgiften."],
  "ring/forskola-jobb": ["kund", "Ja. Man får en väst. Har du en väst?"],
  "ring/forskola-chef": ["kund", "De turas om. I morgon är det Kjell. Han är rättvis."],
  "ring/forskola-2": ["kund", "Sedan i morse. Jag förstår redan hur allt fungerar. Är det så hos er också?"],
  "ring/forskola-kompis": ["kund", "Åh, vad fint. Vad är det ni gör?"],
  "ring/forskola-3": ["kund", "Är det du säljer bra?"],
  "ring/forskola-bast": ["kund", "Det säger Ludvig om sin macka också. Det var bara ost."],
  "ring/forskola-okej": ["kund", "Okej. Då säger jag det till Noor när hon vaknar."],
  "ring/forskola-igen": ["kund", "Så säger alla. Vi har en lista. Den är med kritor."],
  "ring/forskola-sager": ["kund", "Att det var en som lät trött och att det är helt okej. Vill du komma hit? Det är soppa."],

  // Lastbilschaufför. Djup röst, motorbrum, inga onödiga ord.
  "ring/akeri-1": ["kund", "Torps Åkeri. Jag kör. Du har fram till rondellen."],
  "ring/akeri-om": ["kund", "Där var rondellen. Fyra kilometer till nästa."],
  "ring/akeri-krangel": ["kund", "Papper. Jag har fraktsedlar på instrumentbrädan sedan i höstas. Kan du få bort dem?"],
  "ring/akeri-mote": ["kund", "Jag sitter redan i möte. Med en traktor."],
  "ring/akeri-kort": ["kund", "Där. Så ska det låta. Tolv."],
  "ring/akeri-tunnel": ["kund", "Du bryts. Jag kör in i en tunnel. Den är ganska ny."],
  "ring/akeri-vad": ["kund", "Vad gör de?"],
  "ring/akeri-kop": ["kund", "Då tar jag dem. Hej."],
  "ring/akeri-tuta": ["kund", "Nu blev det grönt, och så tutade de. Det var din mening som gjorde det."],
  "ring/akeri-kvall": ["kund", "Det var hyggligt sagt. Det är annars bara hustrun som säger så."],
  "ring/akeri-radio": ["kund", "En ljudbok. Den är slut vid Gävle. Då börjar jag om den. Man missar mycket första gången."],
  "ring/akeri-atta": ["kund", "Då lastar jag. Ring nio. Och säg ingenting om licenser."],

  // Älskar sitt jobb. Hörs att hon ler. Kontorssorl.
  "ring/forsakring-1": ["kund", "Norrby Försäkring, du pratar med Mikaela! Vad roligt att du ringer. Jag skulle precis ringa dig!"],
  "ring/forsakring-2": ["kund", "Åh, vad modigt! Är du försäkrad ifall det går dåligt?"],
  "ring/forsakring-kopt": ["kund", "Då ordnar vi det! Sådär, klart! Du sa nej på frågan om du ville vara utan."],
  "ring/forsakring-angra": ["kund", "Ingen fara! Det finns en försäkring för det också. Sådär!"],
  "ring/forsakring-tacker": ["kund", "Nästan allt! Eld, vatten och meteoriter. Inte arbete, förstås. Arbete vill ingen ta i."],
  "ring/forsakring-arende": ["kund", "Det kan jag inte svara på. Men din företrädare ställde samma fråga! Ska jag läsa upp hur det gick?"],
  "ring/forsakring-las": ["kund", "Orsak: okänd. Ersättning: ingen. Och så en liten notering: Trevlig att prata med!"],
  "ring/forsakring-nej": ["kund", "Klokt! De flesta sover bättre så. Ha en underbar dag!"],
  "ring/forsakring-villkor": ["kund", "Du har nyligen bytt jobb! Vi har en särskild lista för det. Den är så spännande att följa."],
  "ring/forsakring-bort": ["kund", "Absolut! Det sker automatiskt. Vi vet bara inte vilken dag."],
  "ring/forsakring-salja": ["kund", "Jag? Åh, jag säljer inte. Jag bara frågar hur folk har det. Elva stycken i går!"],

  // Torr äldre advokat. Varje ord kostar. En klocka tickar.
  "ring/advokat-1": ["kund", "Ekholms. Klockan går. Vad gäller saken?"],
  "ring/advokat-faktura": ["kund", "Tack, det räcker så. En påbörjad minut. Fakturan är på väg."],
  "ring/advokat-belopp": ["kund", "Det var en fråga. Den kommer på en egen faktura."],
  "ring/advokat-bestrid": ["kund", "Se där. Då är vi motparter. Det är en betydligt högre taxa."],
  "ring/advokat-forlik": ["kund", "Redan? Så synd. Vi säger tre licenser, och så talar ingen av oss om det här igen."],
  "ring/advokat-ratten": ["kund", "Så trevligt. Jag har en ledig tid om fjorton månader. Klä er varmt, de eldar inte."],
  "ring/advokat-2": ["kund", "Du. Det brukar göra folk mer kortfattade."],
  "ring/advokat-klok": ["kund", "En utmärkt klient. Jag skriver av minuten."],
  "ring/advokat-3": ["kund", "Intressant. På vilken grund?"],
  "ring/advokat-avtal": ["kund", "Vilket avtal? Jag hade minnits om jag hade skrivit ett så dåligt."],
  "ring/advokat-chans": ["kund", "Det gör vi också, ständigt. Vi kallar det yrkande."],
  "ring/advokat-vittne": ["kund", "Muntligt, säger du. Min assistent sitter här. Hon nickar. Så förargligt. Fem licenser."],
  "ring/advokat-kop": ["kund", "Ja. Det gjorde jag faktiskt. Då kvittar vi minuterna. Skicka tio licenser."],

  // Fin klubb. Talar som genom en springa i dörren. Fåglar och en gräsklippare.
  "ring/golf-1": ["kund", "Gårdsby Golf. Kölistan är arton år. Var det något annat?"],
  "ring/golf-ko": ["kund", "Jaså, en säljare. Ni har en egen kölista. Den är längre."],
  "ring/golf-forsta": ["kund", "Din företrädare, ser jag. Vi hade just kommit fram till det numret. Så typiskt."],
  "ring/golf-uppsatt": ["kund", "Tack. Då har du nummer fyrahundratolv. Ring inte oss."],
  "ring/golf-2": ["kund", "Förlåt? Vad är det som inte skulle vara något för oss?"],
  "ring/golf-undantag": ["kund", "Så enkelt? Jaha. Nej, då vet jag inte."],
  "ring/golf-rabatt": ["kund", "Rabatt. Oj. Nu måste jag gå och tvätta händerna."],
  "ring/golf-gar": ["kund", "Går det inte? För oss? Vänta, jag stänger dörren. Hur menar du nu?"],
  "ring/golf-kanske": ["kund", "Nu vacklar du. Det gör man inte på Gårdsby."],
  "ring/golf-fem": ["kund", "Gör det. Och säg att vi nöjer oss med fem. Det får inte verka som om vi vill ha dem."],
  "ring/golf-3": ["kund", "Har ni också en lista? Hur lång är den?"],
  "ring/golf-forst": ["kund", "Först? På en lista utan andra? Nej tack."],
  "ring/golf-kop": ["kund", "Jag förstår precis. Vi tar femton. Och inte ett ord till dem på bowlingen."],

  // Varm, dämpad, står i köket. Porslin och en kastrull.
  "ring/vardshus-1": ["kund", "Lindöns Värdshus. Det är tyvärr fullt till maj. Vad kan jag göra för dig?"],
  "ring/vardshus-bok": ["kund", "Så snällt. Men de är slut, bokningarna. Du anar inte hur skönt det är."],
  "ring/vardshus-hur": ["kund", "Vi tog bort telefonnumret. Då ville alla hit. Hur fick du tag på det?"],
  "ring/vardshus-lada": ["kund", "Jaså, därifrån. Då är det bordet vid fönstret. Det har stått tomt ett tag. Kom klockan nio."],
  "ring/vardshus-register": ["kund", "Jaha. Då får du gärna glömma oss. Jag menar det vänligt."],
  "ring/vardshus-tack": ["kund", "Tack ska du ha. De flesta blir lite besvikna på mig när jag säger det."],
  "ring/vardshus-en": ["kund", "För en? Då hittar vi en plats. Kommer du direkt från jobbet?"],
  "ring/vardshus-kund": ["kund", "Jaha. Nej, då var det fullt."],
  "ring/vardshus-soppa": ["kund", "Då ställer vi undan soppa. Du behöver inte prata med någon."],
  "ring/vardshus-kvitto": ["kund", "På soppan? Den kostar tolv kronor. Du får kvitto, men lova mig att du sparar det."],
  "ring/vardshus-snall": ["kund", "Du bad om bord för en. De andra säger att de är fyra, och sedan kommer de ensamma ändå."],

  // Sista dagen. Packar kartonger i ett tomt rum som ekar. Lätt om hjärtat.
  "ring/tegel-1": ["kund", "Hej hej! Vilken tur du har. Jag slutar klockan fyra, och till dess får jag skriva under saker."],
  "ring/tegel-ingen": ["kund", "Det blir ingen. De som är kvar ska dela på det. Det är två personer och en krukväxt."],
  "ring/tegel-skrivare": ["kund", "Pröva skrivaren. Den har varit här längst och den säger åtminstone ifrån."],
  "ring/tegel-grattis": ["kund", "Tack! Du är den första som säger det. Alla andra frågar vem som ska ta mina möten."],
  "ring/tegel-sista": ["kund", "Ja, varför inte! Fem. Jag har aldrig skrivit under något på skoj förut."],
  "ring/tegel-radd": ["kund", "Jo. Men jag var det när jag jobbade här också. Nu blir det i alla fall utomhus."],
  "ring/tegel-bat": ["kund", "Att ingen här har frågat det! Jag ska bygga en båt."],
  "ring/tegel-vaga": ["kund", "Jag räknade fel på mina besparingar. När jag märkte det hade jag redan sagt upp mig. Räkna inte så noga."],
  "ring/tegel-kop": ["kund", "Nej. Men de som blir kvar här gör det. Tjugo stycken! Det blir min sista underskrift. Titta, så fin den blev."],
  "ring/tegel-miss": ["kund", "Vet du, precis där kom jag ihåg varför jag slutar. Hej då!"],
  "ring/tegel-nej": ["kund", "Nej du. Så sa de när jag började här också, och då skrev jag på."],
  "ring/tegel-form": ["kund", "Ja! Exakt så! Med samma röst! Är ni släkt?"],
  "ring/tegel-skrev": ["kund", "Tolv år. Det stod på sidan två. Där stod det ”tills vidare”."],

  // Tom terminal, utrop i högtalarna. Talar lågt för att inte höras.
  "ring/flyg-1": ["kund", "Storåsens Flygplats. Vi har samtal här i dag. En i taget."],
  "ring/flyg-morgon": ["kund", "För mig? Eller för den som svarar då?"],
  "ring/flyg-dig": ["kund", "Snällt sagt. Då är det bäst nu. Jag ska in klockan tre."],
  "ring/flyg-tre": ["kund", "Ja, det är klart. Nej. Förlåt. Jag vet inte ens om min underskrift gäller än."],
  "ring/flyg-vader": ["kund", "Vädret. Klar sikt i dag, hela vägen till fjällen. Det känns nästan oartigt."],
  "ring/flyg-andra": ["kund", "Det är samma nummer. De har redan bett mig skriva ner hur man svarar."],
  "ring/flyg-2": ["kund", "Jaså, ni med. Har ni också fått smörgåsar?"],
  "ring/flyg-inte": ["kund", "Nej. Så sa vi också, vid smörgåsarna. Allihop."],
  "ring/flyg-hos": ["kund", "Tyst. Jag är näst sist. Vi som sitter kvar har börjat vara väldigt artiga mot varandra."],
  "ring/flyg-plan": ["kund", "Går ut och ser ett plan lyfta. Jag har varit här i nitton år och bara sett dem på skärmen."],
  "ring/flyg-kvar": ["kund", "Tack. Nu ropar de upp någon. Vänta. Nej. Det var inte jag. Stanna lite till, om du kan."],

  // Inköpare. Helt jämn röst, ett tangentbord som aldrig vilar.
  "ring/bank-1": ["kund", "Mellersta Banken, inköp. Du är nummer tretton. Vad är det bästa med er produkt?"],
  "ring/bank-tolv": ["kund", "Tack. Det har jag redan ifyllt. Det var ifyllt innan du ringde."],
  "ring/bank-borde": ["kund", "Det får jag inte säga. Men ingen av er har provat med något som är sant."],
  "ring/bank-billig": ["kund", "Billig. Det är ett ord som gör en bank orolig. Tack för samtalet."],
  "ring/bank-2": ["kund", "Det gör vi. Vad är det sämsta med den?"],
  "ring/bank-svag": ["kund", "Då har du inte använt den. Det har vi."],
  "ring/bank-omtyckt": ["kund", "Av vilka? Namn och telefonnummer, tack. Jag väntar. Nej? Då så."],
  "ring/bank-laser": ["kund", "När?"],
  "ring/bank-nastan": ["kund", "Nästan. Tack. Jag skriver upp ordet nästan. Med citattecken."],
  "ring/bank-femton": ["kund", "Det stämmer med våra tester. Du är den första som inte har blivit förvånad. Femton licenser."],
  "ring/bank-3": ["kund", "Det vet vi. Vi har läst den högt för varandra. Vad gör vi när den inte hjälper?"],
  "ring/bank-process": ["kund", "Det har vi också. Vi vet båda vad det betyder."],
  "ring/bank-kop": ["kund", "Vi provade i går kväll, klockan tio. Du svarade. Du lät inte glad, men du svarade. Fyrtio licenser."],

  // Gammal greve, ensam i stort hus. Droppar i hinkar.
  "ring/slott-1": ["kund", "Slottet. Är det om taket?"],
  "ring/slott-hink": ["kund", "Äntligen! Börja i norra flygeln. Ta med en egen hink, våra är upptagna."],
  "ring/slott-saljare": ["kund", "Jaså. Nåja, det var den förra takläggaren också. Kan du hålla i en stege?"],
  "ring/slott-telefon": ["kund", "Det får duga. Det är mest sällskapet jag är ute efter. Vad säljer du? Jag tar fem."],
  "ring/slott-stege": ["kund", "Utmärkt. Då säger vi torsdag. Du får bo i den torra delen. Det är en garderob."],
  "ring/slott-morgon": ["kund", "I morgon! Det sa de till farfar också. Jag sätter på te."],
  "ring/slott-2": ["kund", "Det har läckt sedan sjuttonhundratalet. Så snällt att du frågar. Har du själv slott?"],
  "ring/slott-luft": ["kund", "Av luft! Men så praktiskt. Då har du inget tak. Kom hit på te någon gång!"],
  "ring/slott-hogt": ["kund", "Ja, det är det dumma med slott. Man ser så bra därifrån hur långt det är ner."],
  "ring/slott-te": ["kund", "Så roligt! Klockan fyra, i stora salongen. Ta med paraply. Inte för vägen hit."],
  "ring/slott-3": ["kund", "En tvåa. Så förståndigt. Läcker den?"],
  "ring/slott-torr": ["kund", "Helt torr! Tänk om farfars far hade haft din känsla för fastigheter."],
  "ring/slott-kop": ["kund", "Ja, då vet du hur det är. Jag tar tjugofem. En för varje hink. Man måste tro på något."],

  // Er egen reception. Solig röst. Samma kontorsljud som runt spelaren.
  "ring/egen-1": ["kund", "Corporate Accounts, välkommen! Vem söker du?"],
  "ring/egen-chef": ["kund", "Så klart! Vilken av dem? Vi har fyra på den tjänsten just nu."],
  "ring/egen-tid": ["kund", "Åh, vad du är rolig! Då kopplar jag dig till pausmusiken."],
  "ring/egen-min": ["kund", "Och du är? Mm. Mm. Hur stavas det? Nej, jag har stavat rätt."],
  "ring/egen-2": ["kund", "Ett ögonblick! Den tjänsten är ledig, ser jag. Vill du söka den?"],
  "ring/egen-sitter": ["kund", "Det står det inget om här. Men vad roligt att du trivs!"],
  "ring/egen-titta": ["kund", "Jo, här är du ju! Du låg under Övrigt."],
  "ring/egen-var": ["kund", "Mitt emot dig. Nej, vinka inte, jag sitter i telefon."],
  "ring/egen-sok": ["kund", "Vad kul! Det finns en sökande till. Den personen sitter visst kvar där, än så länge."],
  "ring/egen-andra": ["kund", "Det får jag inte säga. Men ni är väldigt lika. Jag tror att ni skulle tycka om varandra."],
  "ring/egen-intervju": ["kund", "Det var den här! Det gick jättebra. Vi hör av oss, åt ena eller andra hållet."],
});

// Hur de låter. Nyckeln är ordet före bindestrecket i ring/<kort>-…
const KUND_ROSTER = {
  hult: ["72 år, kvinna, mjuk och lite hes, långsam, bred småländska. Rinnande vatten och fåglar.", "unhurried, dry, warm, talking while watering plants"],
  taxi: ["63 år, kvinna, rökig och trygg växelröst, göteborgska. Radiosprak och svaga utrop.", "brisk dispatcher, motherly, has heard everything"],
  bowl: ["48 år, man, ljus och ivrig, pratar för fort, stockholmska. Klot, käglor och en hustru bredvid.", "playing tough, badly; eager, slightly panicked, loud"],
  ur: ["81 år, man, tunn och torr viskröst, mycket långa pauser, norrländska. Hundratals klockor som tickar.", "extremely slow, precise, long pauses, quietly tender"],
  kennel: ["45 år, kvinna, stark och skrattande, ropar nästan allt, bred skånska. Tolv hundar.", "shouting happily over barking, turning away mid-sentence"],
  forskola: ["30 år, vikarie som viskar för att barnen sover. Tyst rum, någon snarkar.", "whispering, gentle"],
  akeri: ["57 år, man, mycket djup och grusig, västgötska. Dieselmotor, blinkers och vindbrus.", "laconic, eyes on the road, minimal words"],
  forsakring: ["29 år, kvinna, ljus och glittrande, perfekt artikulation, rikssvenska. Kontorssorl och tangenter.", "relentlessly delighted, audible smile, never slows down"],
  advokat: ["66 år, man, låg, torr och nasal, gammaldags fin östermalmssvenska. Ett golvur och en reservoarpenna.", "icy, precise, amused only at the edges"],
  golf: ["61 år, kvinna, sval och överlägsen, utdragna vokaler, fin lidingösvenska. Fåglar och en avlägsen gräsklippare.", "haughty, then suddenly curious and hushed"],
  vardshus: ["54 år, kvinna, låg och varm, sjungande gotländska. Porslin, en kastrull som puttrar.", "soft, close to the phone, quietly caring"],
  tegel: ["42 år, man, lätt och nästan fnissig, uppsluppen, östgötska. Tomt rum som ekar, packtejp.", "giddy with relief, last-day freedom, unguarded"],
  flyg: ["50 år, kvinna, dämpad och samlad, dalmål. Tom terminal, utrop långt borta.", "hushed, composed, holding something back"],
  bank: ["38 år, man, helt jämn och tonlös, vårdad rikssvenska utan dialekt. Ett tangentbord som aldrig vilar.", "flat, monotone, polite, unreadable, evenly paced"],
  slott: ["78 år, man, sprucken och förtjust, gammal adlig svenska med rullande r. Droppar som faller i hinkar, eko.", "frail, delighted, lonely, charmingly distracted"],
  egen: ["33 år, kvinna, solig receptionströst, rikssvenska, lite för nära luren. Samma kontorsljud som runt spelaren.", "sunny receptionist, uncannily cheerful, half a beat late"],
};
