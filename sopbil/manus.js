// =====================================================================
//  MANUS – alla repliker som ännu inte har lästs in. Spelet visar texten,
//  och läser upp den när ljudfilen finns. [vem, text]. Nyckeln är filens
//  namn under ljud/. När en replik är inläst läggs nyckeln till i INLAST.
//  verktyg/manus.mjs skriver ut allt med antal tecken och vad det kostar.
// =====================================================================
export const INLAST = new Set([
  'nytt/tankt', 'nytt/nyckeln', 'nytt/fem', 'nytt/sex', 'nytt/sju', 'nytt/atta', 'nytt/glas-varfor', 'nytt/glas-forst', 'nytt/metall-varfor', 'nytt/metall-forst', 'nytt/kanske-varfor', 'nytt/kanske-forst', 'nytt/ek-varfor', 'nytt/ek-forst',
  'regel/glas', 'regel/metall', 'regel/kanske', 'regel/ek', 'regel/sover', 'regel/rondell', 'regel/fika',
  'sopor/glas-0', 'sopor/glas-1', 'sopor/glas-2', 'sopor/glas-3', 'sopor/metall-0', 'sopor/metall-1', 'sopor/metall-2', 'sopor/metall-3', 'sopor/kanske-0', 'sopor/kanske-1', 'sopor/kanske-2', 'sopor/kanske-3', 'sopor/ek-0', 'sopor/ek-1', 'sopor/ek-2', 'sopor/ek-3', 'sopor/pris-papper-0', 'sopor/pris-plast-0', 'sopor/pris-metall-0', 'sopor/pris-kanske-0',
  'gava/0', 'gava/1', 'gava/2', 'gava/3',
  'nyheter/sopfordon', 'nyheter/riktning', 'nyheter/bygglov', 'nyheter/dialog', 'nyheter/spontan', 'nyheter/bank', 'nyheter/anbud', 'nyheter/jav', 'nyheter/krav', 'nyheter/hal', 'nyheter/app', 'nyheter/ko', 'nyheter/tystnad', 'nyheter/bibliotek', 'nyheter/lampa', 'nyheter/fem', 'nyheter/kanske', 'nyheter/vann',
  'upph/radio-0', 'upph/radio-1', 'upph/gun', 'upph/gun2', 'upph/yngve', 'upph/yngve2', 'upph/borje', 'upph/borje2', 'upph/rutin',
  'final/juryn', 'final/tio', 'final/fungerar', 'final/inte', 'final/forstudie', 'final/ansvar', 'final/aterkommer', 'final/gerd', 'final/noor', 'final/elton', 'final/alva', 'final/borje', 'final/plan', 'final/nej', 'final/las', 'final/karlek', 'final/material', 'final/vinnare', 'final/sjung', 'final/priset', 'final/kvar', 'final/sorterat', 'final/behover', 'final/ett-till', 'final/tisdag',
  'jag/idris-start', 'jag/idris-bra', 'jag/idris-kladd', 'jag/idris-riv', 'jag/alva-start', 'jag/alva-bra', 'jag/alva-kladd', 'jag/alva-riv', 'jag/noor-start', 'jag/noor-bra', 'jag/noor-kladd', 'jag/noor-riv', 'jag/elton-start', 'jag/elton-bra', 'jag/elton-kladd', 'jag/elton-riv', 'jag/tuva-start', 'jag/tuva-bra', 'jag/tuva-kladd', 'jag/tuva-riv',
]);

export const MANUS = {
  // ---------- nya kärl: filmen på kommunhusets trappa ----------
  'nytt/tankt': ['viveka', 'Fjärhällabor! Vi har haft möte. Och vi är nästan överens!'],
  'nytt/nyckeln': ['viveka', 'Det enda som saknas för att vinna Årets Morgondag är …'],
  'nytt/fem': ['viveka', '… fem kärl!'],
  'nytt/sex': ['viveka', '… sex kärl!'],
  'nytt/sju': ['viveka', '… sju kärl!'],
  'nytt/atta': ['viveka', '… åtta kärl!'],
  'nytt/glas-varfor': ['viveka', 'Grannkommunen har fem. Det räcker som utredning.'],
  'nytt/glas-forst': ['forst', 'Vi har inte räknat deras kärl. Vi har räknat med dem.'],
  'nytt/metall-varfor': ['viveka', 'Konstverket Riktning blev lite för stort. Resten måste ju någonstans.'],
  'nytt/metall-forst': ['forst', 'Riktningen är oförändrad. Det är konstverket som pekar fel.'],
  'nytt/kanske-varfor': ['viveka', 'Det heter Kanske! För dig som inte är redo att ta ställning.'],
  'nytt/kanske-forst': ['forst', 'Äntligen ett kärl för oss.'],
  'nytt/ek-varfor': ['viveka', 'Lokalproducerat! Vi vet inte riktigt vad det är till för.'],
  'nytt/ek-forst': ['forst', 'Innehåll och material ska stå på etiketten. Så det gör det.'],

  // ---------- Växeln: dagens regel och hur man gör ----------
  'regel/glas': ['vax', 'Lyft glaskärlet lugnt. Hör du kyrkklockorna, så sover det. Kören sjunger, och glaset är i fel tonart.'],
  'regel/metall': ['vax', 'Metall är tungt. Rör klon långsamt. Och sväng bara i rondell. Vi kunde inte enas om höger eller vänster.'],
  'regel/kanske': ['vax', 'Klipp bandet med klon innan du lyfter. Inget kärl töms innan det är invigt.'],
  'regel/ek': ['vax', 'Släng inget som någon vill ha. Töm i ekfacket, så får rätt granne det.'],
  'regel/sover': ['vax', 'Glaset sover. Ta ett annat kärl så länge.'],
  'regel/rondell': ['vax', 'Kör runt rondellen på höger sida. Konstverket heter Riktning. Det pekar åt alla håll.'],
  'regel/fika': ['vax', 'Kör på termosen. Då går bilen fortare. Det är riskbedömt.'],

  // ---------- det som ligger i de nya kärlen ----------
  'sopor/glas-0': ['vax', 'Syltburkar. Skölj dem. Locket är metall.'],
  'sopor/glas-1': ['vax', 'Saftflaskor. Glas kan återvinnas hur många gånger som helst. Det kan inte möten.'],
  'sopor/glas-2': ['vax', 'Gurkburkar. Gurkan är matavfall. Spadet häller du ut.'],
  'sopor/glas-3': ['vax', 'Parfymflaskor. Tomma. Det luktar kommunalråd.'],
  'sopor/metall-0': ['vax', 'Konservburkar. Vik in locket, så skär sig ingen.'],
  'sopor/metall-1': ['vax', 'Kaviartuber. Kläm ur det sista. Skruva av korken.'],
  'sopor/metall-2': ['vax', 'Kapsyler och lock. Små, men de räknas. Vi har räknat.'],
  'sopor/metall-3': ['vax', 'En bit av konstverket Riktning. Den pekade mot kiosken.'],
  'sopor/kanske-0': ['vax', 'En sladd till något. Egentligen elavfall. Men tänk om den behövs.'],
  'sopor/kanske-1': ['vax', 'En ensam strumpa. Egentligen textil. Men den andra kan komma hem.'],
  'sopor/kanske-2': ['vax', 'Ett spel utan tärning. Egentligen restavfall. Men det finns ju tärningar.'],
  'sopor/kanske-3': ['vax', 'En bruksanvisning till något annat. Vi bestämmer på torsdag.'],
  'sopor/ek-0': ['vax', 'En nalle. Ingen skräp. Någon har önskat sig en.'],
  'sopor/ek-1': ['vax', 'En lampa som lyser. Den ska inte slängas. Den ska flytta.'],
  'sopor/ek-2': ['vax', 'En cykel. Lite för liten för den som växte. Lagom för någon annan.'],
  'sopor/ek-3': ['vax', 'En gungstol. Den gungar fortfarande. Det räcker.'],

  // ---------- Gerd och grannarna får saker ----------
  'gava/0': ['gerd', 'Åh! En sådan har jag önskat mig sedan i våras.'],
  'gava/1': ['gerd', 'Den tar jag hand om, raring.'],
  'gava/2': ['gerd', 'Titta, den är ju nästan ny! Precis som jag.'],
  'gava/3': ['gerd', 'Tack, lilla vän. Kom in på en bulle sen.'],

  // ---------- Radio Fjärhälla: nyheter ----------
  'nyheter/sopfordon': ['radio', 'Från i dag heter det sopfordon. Den som råkar säga sopbil ombeds andas lugnt och börja om.'],
  'nyheter/riktning': ['radio', 'Skulpturen Riktning är nominerad till ett konstpris. Byggfirman vill samtidigt ha tillbaka sin ställning.'],
  'nyheter/bygglov': ['radio', 'Gässen i rondellen har fått tillfälligt bygglov. Grannarna har överklagat. Gässen har överklagat grannarna.'],
  'nyheter/dialog': ['radio', 'Kvällens medborgardialog om varför ingen kommer på medborgardialoger är inställd.'],
  'nyheter/spontan': ['radio', 'Spontanitetens dag firas på lördag. Föranmälan krävs.'],
  'nyheter/bank': ['radio', 'Kommunens nya bänk är klar. Den får användas efter invigningen i oktober. Tills dess finns en tillfällig bänk att sitta på medan man tittar på den.'],
  'nyheter/anbud': ['radio', 'Tre anbud kom in om sophämtningen. Yngves var bäst. Alla tre.'],
  'nyheter/jav': ['radio', 'Jävsutredningen är klar. Den gjordes av Yngves svåger och fann inget jäv, men en mycket god tårta.'],
  'nyheter/krav': ['radio', 'Kravlistan för nästa sopbil är offentlig. Den ska vara gul, ha sex hjul och redan stå hos Yngve.'],
  'nyheter/hal': ['radio', 'Hålet på Storgatan fyller fem år. Kommunen bjuder på tårta. Kör försiktigt.'],
  'nyheter/app': ['radio', 'Kommunens nya app är här. Med den kan du se när kommunens gamla app slutar fungera.'],
  'nyheter/ko': ['radio', 'Telefonkön till kommunen har fått en egen kö. Du är nummer fjorton i den.'],
  'nyheter/tystnad': ['radio', 'Den tysta veckan har börjat. Den invigs med orkester klockan tolv.'],
  'nyheter/bibliotek': ['radio', 'Biblioteket har fått tillbaka en bok från 1974. Låntagaren tyckte att slutet var svagt.'],
  'nyheter/lampa': ['radio', 'Gatlampan på Skolvägen är lagad. Boende klagar nu på att det syns hur det ser ut.'],
  'nyheter/fem': ['radio', 'Fjärhälla har fått ett femte kärl. Grannkommunen har svarat med ett sjätte. Läget följs.'],
  'nyheter/kanske': ['radio', 'Kärlet Kanske har blivit en succé. Eller inte. Vi återkommer.'],
  'nyheter/vann': ['radio', 'Fjärhälla är Årets Morgondag. Priset delas ut igen i morgon.'],

  // ---------- upphandlingen i depån ----------
  'upph/radio-0': ['radio', 'Upphandlingen av sophämtningen är avgjord. Fyra bolag tävlade. De delade bil till mötet.'],
  'upph/radio-1': ['radio', 'Ett nytt bolag tar över sopbilarna. Det gamla önskar det nya lycka till, från samma skrivbord.'],
  'upph/gun': ['gunbritt', 'Upphandlingen var helt öppen. Det stod på dörren.'],
  'upph/gun2': ['gunbritt', 'Jag kände inte igen honom. Han hade slips.'],
  'upph/yngve': ['yngve', 'Vi är ett helt nytt bolag. Med lång erfarenhet av att vara det.'],
  'upph/yngve2': ['yngve', 'Allt blir som vanligt. Fast med ny dekal.'],
  'upph/borje': ['borje', 'Dom byt namn. Ja byt dekal.'],
  'upph/borje2': ['borje', 'Dä ä int korruption. Dä ä släktkalas.'],
  'upph/rutin': ['vax', 'Välj en ny rutin. Den gäller för alltid. Eller tills någon frågar varför.'],

  // ---------- finalen, del 1 ----------
  'final/juryn': ['vax', 'Kommunhuset, fem i lunch. Juryn är här.'],
  'final/tio': ['jury', 'Årets Morgondag. Ni har tio minuter. Varsågoda.'],
  'final/fungerar': ['viveka', 'Välkomna till Fjärhälla! Här fungerar allt!'],
  'final/inte': ['jury', 'Jaha.'],
  'final/forstudie': ['forst', 'Det där ingick inte i förstudien.'],
  'final/ansvar': ['jury', 'Vem har ansvaret här?'],
  'final/aterkommer': ['viveka', 'Vi … återkommer.'],
  'final/gerd': ['gerd', 'Äsch. Jag tar det bruna, raringar.'],
  'final/noor': ['noor', 'Jag tar glaset. Lugnt.'],
  'final/elton': ['elton', 'Kom, lilla kärl. Du klarade dig fint.'],
  'final/alva': ['alva', 'Jag tar två!'],
  'final/borje': ['borje', 'Ja tar termosen.'],
  'final/plan': ['jury', 'Har ni en plan för det här?'],
  'final/nej': ['viveka', 'Nej. De bara … hjälps åt.'],
  'final/las': ['barn', 'Vad står det på det sista kärlet?'],
  'final/karlek': ['barn', 'Kärl … ek. Kärlek!'],
  'final/material': ['forst', 'Det är en materialangivelse.'],
  'final/vinnare': ['jury', 'Årets Morgondag går till … Fjärhälla.'],
  'final/sjung': ['viveka', 'Då sjunger vi kommunsången! Alla som kan den. Och alla andra.'],
  // ---------- finalen, del 2: när priset är sorterat ----------
  'final/priset': ['vax', 'Priset har kommit. Det är väl inpackat. Sista uppdraget: sortera priset.'],
  'final/kvar': ['jury', 'Var tog priset vägen?'],
  'final/sorterat': ['borje', 'Dä ä sorterat.'],
  'final/behover': ['viveka', 'Tack, alla! Vad tycker ni att Fjärhälla behöver nu?'],
  'final/ett-till': ['alla', 'ETT KÄRL TILL!'],
  'final/tisdag': ['borje', 'Jo. Dä gick. Vi ses på tisdag.'],
  'sopor/pris-papper-0': ['vax', 'Kartongen som priset kom i. Platta till den. Den var större än priset.'],
  'sopor/pris-plast-0': ['vax', 'Frigolit runt priset. Det är plast, fast det ser ut som snö.'],
  'sopor/pris-metall-0': ['vax', 'Metallband. Fyra stycken. Priset hade kunnat rymma.'],
  'sopor/pris-kanske-0': ['vax', 'Själva priset. Var ska det stå? Vi bestämmer på torsdag.'],

  // ---------- den man spelar som ----------
  'jag/idris-start': ['idris', 'Nya skor i dag. Vi tar det snyggt.'], 'jag/idris-bra': ['idris', 'Stilrent.'], 'jag/idris-kladd': ['idris', 'Inte på skorna. Inte på skorna.'], 'jag/idris-riv': ['idris', 'Det där är också en stil.'],
  'jag/alva-start': ['alva', 'Brevbäraren är före. Kör!'], 'jag/alva-bra': ['alva', 'Personbästa!'], 'jag/alva-kladd': ['alva', 'Räknas ändå!'], 'jag/alva-riv': ['alva', 'Den var i vägen för rekordet.'],
  'jag/noor-start': ['noor', 'Vi har all tid i världen.'], 'jag/noor-bra': ['noor', 'Precis där den skulle.'], 'jag/noor-kladd': ['noor', 'Det går att torka.'], 'jag/noor-riv': ['noor', 'Jag såg den. Du såg den inte.'],
  'jag/elton-start': ['elton', 'God morgon, alla kärl!'], 'jag/elton-bra': ['elton', 'Den blev glad. Jag såg det.'], 'jag/elton-kladd': ['elton', 'Förlåt, lilla kärl.'], 'jag/elton-riv': ['elton', 'Hej då, häcken.'],
  'jag/tuva-start': ['tuva', 'Jag vet precis var vi är. Nästan.'], 'jag/tuva-bra': ['tuva', 'Rakt i gapet!'], 'jag/tuva-kladd': ['tuva', 'Oj. Var det dit?'], 'jag/tuva-riv': ['tuva', 'Genväg!'],
};
export const text = n => MANUS[n][1], vem = n => MANUS[n][0];
export const ROSTNAMN = {vax: 'Växeln', viveka: 'Viveka', forst: 'Förstudiepartiet', borje: 'Börje', gerd: 'Gerd', radio: 'Radio Fjärhälla', gunbritt: 'Gun-Britt, inköpschef', yngve: 'Yngve, vd', jury: 'Juryn', barn: 'Ett barn', noor: 'Noor', elton: 'Elton', alva: 'Alva', idris: 'Idris', tuva: 'Tuva', alla: 'Hela torget'};
