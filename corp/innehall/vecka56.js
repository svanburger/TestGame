// =====================================================================
//  VECKA 5 OCH 6 – Varslet och Toppen (dag 21–30), och alla sluten.
//  Vem som är borta efter dag 25 avgörs av lappen dag 24: arBorta(S, id).
//  Niklas och Dima N. blir kvar vad man än skriver.
// =====================================================================
const pekadeKollega = (S) => ["vidar", "jonas", "stjarnan", "elsa"].includes(S.gjort.pekade);
const arBorta = (S, id) => S.dag > 25 && pekadeKollega(S) && S.gjort.pekade === id;
// Vem som vill starta eget: den man står närmast av Sassa och Elsa, aldrig den man skrev på lappen.
const egetMedSassa = (S) => S.gjort.pekade === "elsa" || (S.gjort.pekade !== "stjarnan" && S.rel.stjarnan > S.rel.elsa);

// Företrädaren ringer till slut. Har inget pronomen och syns aldrig, bara röst.
Object.assign(NAMN, { foretradare: "Företrädaren" });
Object.assign(SIGNATUR, {
  "Britt, Grindtorps Grus": ["Hej då", "Inköp, växel och grus"],
  "Facket": ["Med kamratlig hälsning", "Vi söker fortfarande en ordförande"],
});

Object.assign(MANUS, {
  // ---------- dag 21: Framtidsresan ----------
  "v5/resa-1": ["pernilla", "God morgon! I dag har jag något riktigt roligt att berätta. Vi ska ut på en resa. Den heter Framtidsresan!"],
  "v5/resa-2": ["pernilla", "Alla får följa med. Några hela vägen, och några till första hållplatsen."],
  "v5/resa-ballong": ["konsult", "Målet är samma bolag, fast lättare. Tänk er en luftballong. Man släpper det som tynger."],
  "v5/resa-inte-er": ["pernilla", "Han menar inte er!"],
  "v5/resa-sackar": ["konsult", "Nej, nej. Jag menar säckarna."],
  "v5/resa-sassa": ["stjarnan", "Vilka är säckarna?"],
  "v5/resa-samtal": ["konsult", "Det är det vi tar reda på. I samtal. En och en."],
  "v5/resa-niklas": ["bastisen", "Jag har bokat stora rummet till varslet. Ska resan vara i samma rum, eller krockar de?"],
  "v5/resa-ordet": ["pernilla", "Tack, Niklas! Det är samma sak, fast på juridiska. Här talar vi svenska."],
  "v5/resa-jonas": ["jonas", "Jag kan förklara! Ett varsel är när en arbetsgivare …"],
  "v5/resa-tack-jonas": ["pernilla", "Tack, Jonas!"],
  "v5/b-ordet": ["berattare", "Nio kameror stängdes av. Alla hade plötsligt fått dålig uppkoppling."],
  "v5/resa-dima": ["dimman", "Den förra hette Språnget."],
  "v5/resa-sassa-2": ["stjarnan", "Den före det hette Kraftsamling. Då var vi sextio."],
  "v5/resa-langt": ["pernilla", "Ja, och titta så långt vi har kommit!"],
  "v5/resa-fragor": ["pernilla", "Har ni några frågor? Det finns inga dåliga frågor. Jag skriver bara upp vem som ställer dem."],
  "v5/du-antal": ["du", "Hur många gäller det?"],
  "v5/resa-antal": ["pernilla", "Bra fråga! Vi tänker inte i antal. Vi tänker i människor. Nitton."],
  "v5/du-vem": ["du", "Vem är det som väljer?"],
  "v5/resa-modell": ["konsult", "Det gör en modell. Jag vet inte heller hur den tänker. Det är därför den är rättvis."],
  "v5/du-bidra": ["du", "Hur kan jag bidra?"],
  "v5/resa-bidra": ["pernilla", "Hör ni den inställningen? Då får du första samtalet i morgon! Och den mjuka stolen."],
  "v5/b-tyst": ["berattare", "Vår hjälte sa ingenting. Det skrevs också upp."],
  "v5/resa-smoothie": ["pernilla", "Då så! Nu bjuder vi på smoothie. Den är grön, som framtiden."],
  "v5/b-smoothie": ["berattare", "Alla tog en. Ingen ville vara den som inte tog en."],

  "v5/vidar-lista": ["vidar", "Det finns en lista. Jag har inte sett den. Jag kan bara säga att du inte står överst."],
  "v5/sassa-tva": ["stjarnan", "Det finns två listor."],
  "v5/vidar-tva": ["vidar", "Två? Vem har sagt det?"],
  "v5/sassa-du": ["stjarnan", "Du. I morse."],
  "v5/vidar-mm": ["vidar", "Då stämmer det nog."],
  "v5/du-overst": ["du", "Vem står överst?"],
  "v5/vidar-abc": ["vidar", "Ingen aning. Den är i bokstavsordning."],
  "v5/du-ord": ["du", "Kan du lägga ett gott ord för mig?"],
  "v5/vidar-ord": ["vidar", "Det har jag redan gjort. Jag har gjort det för alla. Var för sig."],
  "v5/du-inte-veta": ["du", "Jag vill inte veta."],
  "v5/vidar-inte-veta": ["vidar", "Nej, det förstår jag. Det skulle inte jag heller vilja, om jag var du."],

  // ---------- dag 22: intervjun ----------
  "v5/int-ljus": ["pernilla", "Kom in, kom in! Vi har tänt ett ljus, så att det ska kännas frivilligt."],
  "v5/int-1": ["konsult", "Det här är inget förhör. Förhöret är en annan modul."],
  "v5/int-skoj": ["pernilla", "Han skojar! Den modulen hade vi inte råd med."],
  "v5/int-2": ["konsult", "Jag har fyra rutor. Alla hamnar i en. Det är inget att oroa sig för i tre av dem."],
  "v5/int-odds": ["pernilla", "Tre av fyra! Så bra är det nästan aldrig."],
  "v5/int-akten": ["pernilla", "Och här står det att du har fyra års erfarenhet! Och släpkörkort!"],
  "v5/int-slap": ["konsult", "Släpkörkort. Det är du ensam om. Det höjer dig."],
  "v5/b-tips": ["berattare", "Någon hade ringt och varnat för ett särskilt ord. Vår hjälte försökte minnas vilket."],
  "v5/int-3": ["konsult", "Så. Vad är det bara du kan?"],
  "v5/du-makro": ["du", "Makrot. Alla siffror går genom det."],
  "v5/int-makro": ["konsult", "Vilket makro? Det finns inte med i modellen."],
  "v5/du-makro-2": ["du", "Det är det modellen räknar med."],
  "v5/b-makro": ["berattare", "Adrian slutade skriva. Det hade han inte gjort sedan han kom hit."],
  "v5/du-avtal": ["du", "Jag läser avtalen. Hela vägen till slutet."],
  "v5/int-avtal": ["konsult", "Till slutet? Spännande. Kan du skriva ner hur du gör, så att fler kan göra det i stället för dig?"],
  "v5/du-rapport": ["du", "Jag vet vad som står i rapporten."],
  "v5/int-rapport": ["konsult", "Då är du den tredje som säger det i dag. Ni har sagt tre olika saker."],
  "v5/du-relationer": ["du", "Jag bygger relationer."],
  "v5/int-relationer": ["konsult", "Fint. Det har nio personer sagt sedan i går. Jag har skaffat en stämpel."],
  "v5/du-osynlig": ["du", "Jag gör affärer som ingen annan ser."],
  "v5/int-osynlig": ["konsult", "Imponerande. Jag ser dem inte heller."],
  "v5/du-inget": ["du", "Inget särskilt. Men det jag gör blir gjort."],
  "v5/int-inget": ["konsult", "Det finns ingen ruta för det. Jag får rita en femte. Då måste jag ringa min chef."],
  "v5/int-flexibel": ["pernilla", "Vi skriver att du är flexibel!"],
  "v5/int-ruta": ["konsult", "Flexibel är en av rutorna."],
  "v5/int-bra-ruta": ["pernilla", "Åh! Är det en bra ruta?"],
  "v5/int-en-ruta": ["konsult", "Det är en ruta."],
  "v5/b-intervju": ["berattare", "Samtalet tog tolv minuter. Adrian tackade för en givande timme."],

  "v5/elsa-pilar": ["elsa", "Jag har ritat hur alla siffror går. Varenda pil går genom samma dator. Den står längst in. Är det meningen?"],
  "v5/elsa-lapp": ["elsa", "Det sitter en lapp på den. Det står: stäng inte av. Och ett datum. Då gick jag i mellanstadiet."],
  "v5/du-adrian": ["du", "Visa det för Adrian."],
  "v5/elsa-adrian": ["elsa", "Det har jag gjort. Han undrade om man kunde ta bort datorn och behålla pilarna."],
  "v5/du-fraga-dima": ["du", "Vi frågar Dima N."],
  "v5/dima-reserv": ["dimman", "Den skulle bara stå här över en helg. Sätt dig, så ska jag visa."],
  "v5/elsa-fraga": ["elsa", "Vad händer om någon stänger av den?"],
  "v5/dima-lon": ["dimman", "Då får ingen lön. Det var så jag fick min egen plats."],
  "v5/du-riv": ["du", "Riv den där teckningen."],
  "v5/elsa-riv": ["elsa", "Okej. Alla exemplar?"],
  "v5/b-dator": ["berattare", "En konsult hade letat i en vecka efter bolagets kärna. Praktikanten hittade den när hon letade efter ett eluttag."],

  // ---------- dag 23: pärmen ----------
  "v5/jonas-roll": ["jonas", "God morgon! Jag har blivit ansvarig för regelefterlevnad. Ingen annan sökte. Tjänsten kom med en pärm!"],
  "v5/jonas-roll-parm": ["jonas", "God morgon! Jag har blivit ansvarig för regelefterlevnad! De frågade om jag hade något eget material. Och det hade jag ju. Din pärm!"],
  "v5/niklas-parm": ["bastisen", "Grattis, Jonas! Står jag i den?"],
  "v5/jonas-padel": ["jonas", "Ja! Flik tre till nio. Det är mest padel. På arbetstid."],
  "v5/niklas-bra": ["bastisen", "Är det bra eller dåligt?"],
  "v5/jonas-farg": ["jonas", "Det avgör inte jag. Jag har valt en glad färg."],
  "v5/niklas-gar": ["bastisen", "Snyggt. Då går jag och … jag har en kund. Klockan tio. Ta inte med det."],
  "v5/jonas-skriver": ["jonas", "Klockan tio. Tack!"],
  "v5/jonas-mycket": ["jonas", "Och du har en egen flik! Allt du har bett mig om finns där, med klockslag. Du är den som har bett mig om mest."],
  "v5/jonas-lite": ["jonas", "Och du har en egen flik! Den är tunnast. Jag har skrivit ett försättsblad, så att den inte ska känna sig utanför."],
  "v5/jonas-skylld": ["jonas", "Här är fredagen när det blev mitt fel. Jag har strukit under ditt citat. Det var så tydligt formulerat."],
  "v5/jonas-las": ["jonas", "I eftermiddag lämnar jag in den. Vill du läsa igenom din flik först? Man får inte ändra. Men man får läsa."],
  "v5/du-lamna": ["du", "Lämna in den som den är."],
  "v5/jonas-lamna": ["jonas", "Tack! Du är den första som säger det. De andra har bjudit mig på lunch."],
  "v5/du-ta-bort": ["du", "Kan du ta ut min flik?"],
  "v5/jonas-ta-bort": ["jonas", "Absolut! Då sätter jag in ett papper där det står att du bad om det."],
  "v5/du-forlat": ["du", "Förlåt, Jonas."],
  "v5/jonas-forlat": ["jonas", "För vilket då? Säg ett datum, så hittar jag rätt sida."],
  "v5/du-senare": ["du", "Måste det vara just i dag?"],
  "v5/jonas-senare": ["jonas", "Nej då! Vilken dag passar bättre? Jag skriver upp att det var du som valde den."],
  "v5/jonas-fika": ["jonas", "Vad kul att vi får jobba ihop igen! Vill du ha kaffe? Det är bara en fråga. Den kommer inte med."],
  "v5/b-parm": ["berattare", "Han var precis lika vänlig som förut. Pärmen var blå."],

  "v5/chef-roll": ["chef", "Där är du ju! Pernilla har frågat vad det är jag gör numera. Jag tänkte att du kunde formulera det."],
  "v5/chef-roll-2": ["chef", "Jag har börjat. Det står: jag. Sedan tog det stopp."],
  "v5/du-strateg": ["du", "Du ser helheten."],
  "v5/chef-strateg": ["chef", "Helheten. Ja. Det är precis vad jag gör. Och vem är det som gör resten?"],
  "v5/du-vad-gor": ["du", "Vad gjorde du i går?"],
  "v5/chef-i-gar": ["chef", "I går var jag tillgänglig. Hela dagen. Det var ingen som utnyttjade det."],
  "v5/du-inte-min": ["du", "Det måste nog komma från dig."],
  "v5/chef-inte-min": ["chef", "Klokt. Så brukade jag också säga, när jag inte ville hjälpa någon."],
  "v5/b-chef": ["berattare", "Han stod kvar en stund. Det var första gången han inte var på väg någon annanstans."],

  // ---------- dag 24: lappen ----------
  "v5/lapp-1": ["pernilla", "Ingen press! Vi vill bara att du skriver ett namn på en lapp."],
  "v5/lapp-2": ["konsult", "Frågan är: vem klarar ni er utan?"],
  "v5/lapp-hard": ["pernilla", "Det låter så hårt när du säger det, Adrian. Säg det mjukare."],
  "v5/lapp-mjuk": ["konsult", "Vem klarar ni er utan … tillsammans?"],
  "v5/lapp-fint": ["pernilla", "Där satt den!"],
  "v5/lapp-citat": ["konsult", "Du sa förut att det nog är jag som är experten. Jag har satt det på första sidan. Med ditt namn."],
  "v5/lapp-jobbar": ["konsult", "Du sa förut att det är några få som gör jobbet. Nu får du möjlighet att vara mer konkret."],
  "v5/lapp-3": ["pernilla", "Det är helt anonymt. Alla har fått varsin färg, men det är bara för att det är fint."],
  "v5/b-penna": ["berattare", "Lappen var gul. Pennan var ny. Någon hade alltså beställt pennor till det här."],
  "v5/lapp-hur": ["bastisen", "Ursäkta. Får man skriva någon som inte jobbar här?"],
  "v5/lapp-hur-svar": ["konsult", "Då blir besparingen mindre."],
  "v5/lapp-forst": ["konsult", "Ta det namn som dök upp först. Det brukar vara det man redan har bestämt."],
  "v5/lapp-fler": ["pernilla", "Åh, du vill tänka brett! Här är resten av familjen."],
  "v5/lapp-vidar": ["berattare", "Vidar hade hjälpt till att vika lapparna. Han hade önskat alla lycka till."],
  "v5/lapp-jonas": ["berattare", "Det var Jonas som skulle räkna lapparna. Han hade frågat om han fick."],
  "v5/lapp-sassa": ["konsult", "Sassa? Hon står för halva försäljningen. Modellen kommer att älska det här. Den gillar mod."],
  "v5/lapp-niklas": ["pernilla", "Din chef! Så roligt att du vågade. Han får se lapparna i eftermiddag."],
  "v5/lapp-dima": ["konsult", "Hur stavas det? Jag får ingen träff."],
  "v5/lapp-elsa": ["pernilla", "En praktikant! Så skonsamt. Hon är bokförd på samma konto som växterna."],
  "v5/du-sjalv": ["du", "Jag skriver mitt eget."],
  "v5/lapp-sjalv": ["pernilla", "Men så fint! Det har vi faktiskt en blankett för. Den är också gul."],
  "v5/lapp-sjalv-2": ["konsult", "Får jag fråga varför? Inte för modellen. För mig."],
  "v5/du-tom": ["du", "Jag lämnar den tom."],
  "v5/lapp-tom": ["konsult", "Det går bra. En tom lapp betyder att alla behövs utom den som lämnade den. Det är bara så den är byggd."],
  "v5/lapp-tack": ["pernilla", "Tack! Visst kändes det skönt?"],
  "v5/lapp-pennan": ["konsult", "De flesta skriver fort. Sedan sitter de kvar och tittar på pennan."],
  "v5/lapp-behall": ["pernilla", "Den får du behålla! Den är från oss alla."],
  "v5/b-skal": ["berattare", "Det låg redan sju lappar i skålen. Vår hjälte undrade inte vad som stod på dem. Inte hela tiden."],

  "v5/vidar-inte-dig": ["vidar", "Jag skrev inte dig. Jag tänkte att du ville veta det."],
  "v5/du-detsamma": ["du", "Tack. Jag skrev inte dig heller."],
  "v5/vidar-detsamma": ["vidar", "Vad skönt. Det var nämligen någon som gjorde det."],
  "v5/du-vem-skrev": ["du", "Vem skrev du?"],
  "v5/vidar-vem-skrev": ["vidar", "Det säger jag inte. Hon skulle bli så ledsen."],
  "v5/du-inte-prata": ["du", "Vi ska nog inte prata om det."],
  "v5/vidar-inte-prata": ["vidar", "Nej. Precis så sa de andra tre också."],
  "v5/elsa-lappen": ["elsa", "Ursäkta. Jag fick ingen lapp. Betyder det att jag är kvar, eller att jag inte räknas?"],
  "v5/vidar-elsa": ["vidar", "Vad fin du är i den där tröjan, Elsa."],
  "v5/b-elsa": ["berattare", "Elsa tackade. Hon gick tillbaka till sin plats och skrev upp svaret."],

  // ---------- dag 25: samtalen ----------
  "v5/sam-1": ["pernilla", "God morgon, allihop! Vi tar er en och en. Det finns bullar i rum ett och näsdukar i rum två."],
  "v5/sam-niklas-lista": ["bastisen", "Jag har listan över vem som ska in. Jag får inte visa den. Men jag kan säga hej till er i rätt ordning."],
  "v5/sam-sassa": ["stjarnan", "Titta på jackorna. Den som blir ombedd att ta med sin kommer inte tillbaka."],
  "v5/sam-jonas": ["jonas", "Jag har ingen jacka med mig i dag. Är det bra?"],
  "v5/sam-sassa-2": ["stjarnan", "Det är varmt ute, Jonas. Titta på de andras."],
  "v5/hej-vidar": ["bastisen", "Hej, Vidar."],
  "v5/vidar-mig": ["vidar", "Mig? Men jag har ju inte hört något."],
  "v5/b-vidar-gar": ["berattare", "Han tog jackan utan att någon bad om det. I dörren vände han sig om, som för att berätta något. Sedan gjorde han inte det."],
  "v5/hej-jonas": ["bastisen", "Hej, Jonas."],
  "v5/jonas-mig": ["jonas", "Hej! Åh, är det min tur? Jag lägger pärmen här så länge. Kan någon passa den?"],
  "v5/b-jonas-gar": ["berattare", "Han tackade dem för att de tog sig tid. Det hördes genom väggen. Han menade det."],
  "v5/hej-sassa": ["bastisen", "Hej, Sassa."],
  "v5/sassa-mig": ["stjarnan", "Ett ögonblick. Fyrtio licenser. Ja. Jag mejlar avtalet. Någon mejlar avtalet. Tack, hej."],
  "v5/b-sassa-gar": ["berattare", "Hon la på, rättade till stolen och gick in i rum två. Årets säljare, fyra år i rad. Det tog sex minuter."],
  "v5/hej-elsa": ["bastisen", "Hej, Elsa."],
  "v5/elsa-mig": ["elsa", "Är det min utvärdering? Vad roligt! Jag har förberett frågor."],
  "v5/b-elsa-gar": ["berattare", "Hon hade tolv frågor. De svarade på den första."],
  "v5/hej-okand": ["bastisen", "Hej … du. I rutig skjorta. På tredje våningen."],
  "v5/b-okand-gar": ["berattare", "Någon reste sig. Vår hjälte hade hälsat på den personen varje dag, med fel namn. Det hade aldrig blivit rättat."],
  "v5/sam-dima": ["dimman", "Jag går på lunch nu."],
  "v5/b-klockan": ["berattare", "Klockan var kvart över nio. Vår hjälte försökte se ut som någon som behövdes."],
  "v5/b-skrivut": ["berattare", "Skrivaren gick i tjugo minuter. Fyra andra stod redan i kö. Ingen frågade vad de andra skrev ut."],
  "v5/b-stada": ["berattare", "Skrivbordet blev mycket rent. Efteråt såg det ut som om någon redan hade slutat."],
  "v5/b-ringa": ["berattare", "Vår hjälte ringde växeln på Nordvik. De bad om ett produktblad. Det var skönt att någon var sig lik."],
  "v5/sam-gratit": ["pernilla", "Det går jättebra! Den senaste grät, men på ett väldigt konstruktivt sätt."],
  "v5/sam-kvar": ["bastisen", "Nu är det inte så många kvar att säga hej till."],
  "v5/b-hej": ["berattare", "Han tittade på listan. Sedan tittade han upp."],
  "v5/hej-du": ["bastisen", "Hej."],
  "v5/sam-du": ["pernilla", "Då var det du! Ta med dig jackan. Eller låt den hänga. Det är ju bara en jacka."],

  "v5/kvar-1": ["pernilla", "Grattis, du är kvar! Du känner säkert både glädje och sorg. Det finns bara plats för en i formuläret."],
  "v5/kvar-niklas": ["bastisen", "Jag höll på dig! Jag höll på alla. Men på dig också."],
  "v5/kvar-makro": ["birgitta", "Vi läste upp ditt namn. Någon frågade vem som då skulle kunna makrot. Vi läste nästa namn."],
  "v5/kvar-annars": ["birgitta", "Vi läste upp ditt namn. Det blev en diskussion. Den hann inte bli klar före lunch."],
  "v5/kvar-vetat": ["pernilla", "Vi är så imponerade av hur du har hanterat att inte få veta något!"],
  "v5/du-vilka": ["du", "Vilka är det som går?"],
  "v5/kvar-vilka": ["pernilla", "Det ser du på måndag. Det är de som inte är här."],
  "v5/du-derasjobb": ["du", "Vem tar över deras jobb?"],
  "v5/kvar-derasjobb": ["pernilla", "Ni som är kvar! Vi kallar det för berikning. Du ska bli väldigt rik."],
  "v5/du-tack": ["du", "Tack."],
  "v5/kvar-tack": ["birgitta", "Tacka inte. Det finns ett protokoll."],
  "v5/kvar-se-ut": ["pernilla", "En liten sak bara. När du går ut härifrån, se inte glad ut. Och inte ledsen."],
  "v5/kvar-hur": ["bastisen", "Hur ska man se ut då?"],
  "v5/kvar-hur-svar": ["pernilla", "Som i måndags."],
  "v5/b-kvar-namn": ["berattare", "Genom glasväggen syntes rum två. Den som satt där lyfte handen och vinkade. Vår hjälte vinkade tillbaka."],
  "v5/b-kvar": ["berattare", "I rum ett fanns det nitton bullar kvar. De hade beställts till alla."],

  // Samma glädje som vanligt. Beskedet kommer inlindat i applåder.
  "v5/bort-sitt": ["pernilla", "Där är du ju! Sätt dig, sätt dig! Inte den stolen, den ska vi ha kvar. Ta den mysiga."],
  "v5/bort-omdomen": ["bastisen", "Vi har fått in omdömen om dig. De är sjukt bra! Jag läste dem två gånger. Jag trodde att det var fel person."],
  "v5/bort-ord": ["pernilla", "Omtänksam! Lösningsorienterad! En riktig kulturbärare!"],
  "v5/bort-poang": ["konsult", "Nittiofyra av hundra i modellen. Det är högst i huset."],
  "v5/bort-applad": ["bastisen", "Nittiofyra! Kom igen, det måste vi ju applådera!"],
  "v5/b-applad": ["berattare", "De applåderade. Alla tre. Det pågick lite för länge."],
  "v5/bort-utvald": ["pernilla", "Och därför har vi valt ut just dig till något helt nytt!"],
  "v5/du-spannande": ["du", "Vad spännande!"],
  "v5/bort-spannande": ["pernilla", "Eller hur! Precis den energin vill vi att du tar med dig. Allt annat kan stå kvar."],
  "v5/du-vad-ar-det": ["du", "Vad är det för något?"],
  "v5/bort-omstallning": ["bastisen", "Det heter omställning. Det är som en anställning, fast åt andra hållet."],
  "v5/bort-framme": ["konsult", "Du är med i första gruppen på Framtidsresan. Man kan säga att du redan är framme."],
  "v5/bort-avundsjuka": ["pernilla", "De andra är så glada för din skull! Vi frågade om någon ville byta, men då blev det tyst. Av respekt."],
  "v5/bort-skriv": ["pernilla", "Skriv under här, här och här! Den sista är en enkät om hur trevligt det här var."],
  "v5/du-skriver": ["du", "Var skriver jag?"],
  "v5/bort-skriver": ["pernilla", "Så smidigt! De flesta vill läsa först. Det blir så utdraget."],
  "v5/du-laser": ["du", "Jag läser den först."],
  "v5/bort-laser": ["pernilla", "Självklart, ta all tid du vill! Oj. Sidan fyra också? Då visar det sig att vi har lite mer pengar till dig."],
  "v5/du-hogst": ["du", "Ni sa att jag var högst i huset."],
  "v5/bort-hogst": ["konsult", "Det stämmer. Du låg högst i den rutan."],
  "v5/bort-hor-av": ["bastisen", "Hör av dig om det är något! Vad som helst. Vi ställer alltid upp. Ring inte på min mobil bara, den ska jag byta."],
  "v5/bort-sexton": ["pernilla", "Vi finns här för dig! Till klockan fem."],
  "v5/bort-penna": ["konsult", "Förlåt. Kan jag få tillbaka pennan?"],
  "v5/b-bort": ["berattare", "Vår hjälte stod vid hissen när applåderna hördes igen. Nästa person hade också fått nittiofyra av hundra."],

  "v5/b-tarta": ["berattare", "Klockan fyra bjöd bolaget på tårta. Den var skuren i förväg. Nitton bitar för mycket."],
  "v5/tarta-text": ["bastisen", "Det står lycka till på den. Till vem då?"],
  "v5/tarta-hall": ["pernilla", "Till alla! Vi beställde den innan vi visste åt vilket håll."],
  "v5/tarta-minut": ["pernilla", "Nu tar vi en tyst minut för dem som har gått vidare. Sedan tar vi grädde."],
  "v5/tarta-elva": ["bastisen", "Jag har lagt undan de där bitarna i frysen. Alla nitton. Det kändes fel att de skulle stå här och påminna folk."],
  "v5/b-tarta-slut": ["berattare", "Det var god tårta. Det var det många mindes efteråt, och ingen sa."],

  // ---------- dag 26: tomma stolar ----------
  "v6/b-stolar": ["berattare", "På måndagen stod nitton stolar tomma. Vid lunch var det de sämsta nitton. Folk hade bytt."],
  "v6/b-stol-vidar": ["berattare", "Ingen satt bredvid kaffemaskinen. Man fick dricka sitt kaffe utan att få veta något."],
  "v6/b-stol-jonas": ["berattare", "Jonas plats var avtorkad. Han hade lämnat en manual till stolen och en hälsning till den som fick den."],
  "v6/b-stol-sassa": ["berattare", "Sassas telefon började ringa klockan åtta. Vid nio hade den ringt mer än alla andras på en vecka."],
  "v6/b-stol-elsa": ["berattare", "På Elsas skärm satt en gul lapp med frågor hon tänkte ställa. Hon hade hunnit stryka tre."],
  "v6/b-stol-okand": ["berattare", "Vår hjälte försökte minnas vilka som hade suttit där. Det gick bra med en av dem."],
  "v6/pernilla-luftigt": ["pernilla", "Så luftigt det blev! Man kan nästan höra sig själv tänka. Gör inte det för länge bara."],
  "v6/pernilla-varvet": ["pernilla", "Och morgonmötet går mycket fortare! Vi behöver bara gå halva varvet."],
  "v6/niklas-rattvist": ["bastisen", "Jag har delat upp jobben rättvist. Alla får lika många. De som slutade fick också, men de har inte svarat."],
  "v6/niklas-loner": ["bastisen", "Pernilla, vem är det som gör lönerna?"],
  "v6/pernilla-loner": ["pernilla", "Det är Ann-Marie! Hon är fantastisk."],
  "v6/niklas-loner-2": ["bastisen", "Var är hon?"],
  "v6/pernilla-loner-2": ["pernilla", "På sin resa."],
  "v6/b-loner": ["berattare", "Det blev tyst. Sedan tittade alla på vår hjälte, väldigt vänligt."],
  "v6/niklas-ringer": ["bastisen", "Det ringer på en tom plats. Ska man svara, eller är det också uppsagt?"],
  "v6/du-svarar": ["du", "Jag tar det."],
  "v6/kund-rost": ["kund", "Hej, det är från Hagby Rör! Du låter inte som du brukar. Har det hänt något?"],
  "v6/du-ny-har": ["du", "Det är jag som har hand om er nu."],
  "v6/kund-ny": ["kund", "Jaha. Då får jag väl börja om från början. Har du en timme? Den förra hade en timme."],
  "v6/du-koppla": ["du", "Koppla alla till Niklas."],
  "v6/niklas-koppla": ["bastisen", "Smart. Då har vi bara en telefon att inte hinna svara i."],
  "v6/du-later-ringa": ["du", "Låt det ringa."],
  "v6/b-later-ringa": ["berattare", "Det ringde nitton signaler. Sedan slutade det. Alla började skriva igen, lite högre än förut."],

  "v6/elsa-macka": ["elsa", "Jag fick det tomma skrivbordet! Det ligger en halv macka i lådan, och ett kort på två barn. Vad gör man?"],
  "v6/dima-lada": ["dimman", "Mackan är från i torsdags. Då visste de inte."],
  "v6/du-skicka": ["du", "Vi skickar hem kortet."],
  "v6/elsa-skicka": ["elsa", "Då behöver jag ett namn. Det är det ingen här som har. Jag frågar tills någon har det."],
  "v6/du-slang": ["du", "Töm lådan. Det gör alla."],
  "v6/elsa-slang": ["elsa", "Okej. Är det det som är onboarding?"],
  "v6/du-pernilla": ["du", "Lämna det till Pernilla."],
  "v6/elsa-pernilla": ["elsa", "Hon har en låda för det. Den var ganska stor."],
  "v6/dima-fonster": ["dimman", "Du kan ta skrivbordet vid fönstret nu. Jag skulle inte. Det är där de tittar först."],
  "v6/niklas-fonster": ["bastisen", "Jag tog det! Vilken utsikt. Man ser rakt in till Birgitta."],
  "v6/dima-fonster-2": ["dimman", "Ja."],

  // ---------- dag 27: granskningen ----------
  "v6/gr-1": ["ekonomi", "Det här är en rutingranskning. Den förra handlade om en häftapparat. Den tog elva dagar."],
  "v6/gr-2": ["ekonomi", "Vi börjar med något litet. Tolv kronor."],
  "v6/gr-betalt": ["ekonomi", "Du betalade dem ur egen ficka. Den som är oskyldig brukar inte ha så bråttom."],
  "v6/gr-bluff": ["ekonomi", "Du lämnade ett kvitto från en butik som lades ner 2017. Kvittot är från i år. De måste ha öppnat bara för dig."],
  "v6/gr-erkant": ["ekonomi", "Du hittade på ett kvitto. Sedan berättade du det för mig. Jag har satt in båda sakerna. Kvitton har jag gott om. Det andra var mitt första."],
  "v6/gr-arligt": ["ekonomi", "Du skrev att kvittot saknas. Jag har ställt den frågan i tjugotvå år. Du är den första som har svarat på den."],
  "v6/gr-inget": ["ekonomi", "Du svarade aldrig på det mejlet. Jag har sovit dåligt."],
  "v6/gr-arende": ["ekonomi", "Enligt ärendet är det du som är kontaktperson. Du granskar alltså dig själv. Hur tycker du att det går?"],
  "v6/gr-attest": ["ekonomi", "Du har också attesterat fyrtiotusen kronor för att leta efter dem. Det kvittot har vi."],
  "v6/gr-jonas": ["jonas", "Jag har med mig pärmen! Det finns flikar, så att det går fort att hitta dig."],
  "v6/gr-parm": ["ekonomi", "Jonas är inte kvar. Men han lämnade en pärm, och ett mycket trevligt följebrev."],
  "v6/gr-letar": ["ekonomi", "När man letar efter tolv kronor hinner man se en del annat."],
  "v6/gr-luft": ["ekonomi", "Jag hittade några miljoner. Eller, det var just det jag inte gjorde."],
  "v6/gr-ren": ["ekonomi", "Dina miljoner stämmer. På kronan. Det har aldrig hänt förut, så jag har räknat om dem fyra gånger."],
  "v6/gr-justering": ["ekonomi", "Ledningens siffra är däremot fyra miljoner högre än min. En procent till varje kvartal. Du ser inte förvånad ut. Det skriver jag upp."],
  "v6/gr-ladan": ["ekonomi", "I din nedersta låda låg två fakturor till Nordvik. Den ena är din. Den andra är din företrädares. Det är samma belopp."],
  "v6/gr-rev": ["ekonomi", "Du bad mig en gång att riva en faktura. Jag rev den inte. Den är det bästa du har."],
  "v6/gr-mapp": ["ekonomi", "Du står som ägare till en mapp från 2016. Fyrtioen prognoser. Hur gammal var du då?"],
  "v6/gr-mapp-leila": ["ekonomi", "Den gamla mappen har du och Leila redan gått igenom. Med datum på varje sida. Jag blev nästan besviken."],
  "v6/gr-fraga": ["ekonomi", "Så. Vill du berätta något innan jag bläddrar?"],
  "v6/du-gr-sann": ["du", "En del av det jag har rapporterat finns inte."],
  "v6/gr-sann": ["ekonomi", "Tack. Då ska vi skriva ner vilken del. Jag har tagit med extra papper."],
  "v6/gr-sann-2": ["ekonomi", "Vill du ha en kaka? Det är inte en fälla. Jag har bara aldrig kommit så här långt förut."],
  "v6/du-gr-putsad": ["du", "Siffrorna är preliminära."],
  "v6/gr-putsad": ["ekonomi", "Preliminära sedan första veckan. Jag skriver det. Det ser bättre ut än det låter."],
  "v6/du-gr-skyllde": ["du", "Det är siffror jag fick av andra."],
  "v6/gr-skyllde": ["ekonomi", "Andra. Då behöver jag namn. Jag har märkt att det går lättare om lappen är gul."],
  "v6/du-gr-leila": ["du", "Jag bad Leila om det skriftligt."],
  "v6/gr-leila": ["juridik", "Det stämmer! Datum, klockslag och min egen reservation. Jag har väntat hela karriären på att få hålla upp det här."],
  "v6/gr-leila-2": ["ekonomi", "Får jag en kopia?"],
  "v6/gr-leila-3": ["juridik", "Du får två. Gunnar, det här är den bästa dagen i mitt liv, och det säger jag med reservation."],
  "v6/gr-tolv": ["ekonomi", "En sista sak. Vad köper man för tolv kronor?"],
  "v6/gr-bulle": ["jonas", "En halv bulle."],
  "v6/gr-bulle-2": ["ekonomi", "Vem köper en halv bulle?"],
  "v6/gr-bulle-3": ["jonas", "Någon som tänkte dela."],
  "v6/b-granskning": ["berattare", "Granskningen avslutades klockan sexton. En post stod kvar som olöst. Den var på tolv kronor."],

  "v6/bir-gunnar": ["birgitta", "Gunnar nynnade i hissen. Det gör han bara när han har hittat något. Vad gav du honom?"],
  "v6/du-allt": ["du", "Allt."],
  "v6/bir-allt": ["birgitta", "Då har du inget kvar att vara rädd för. Det brukar göra folk svåra att styra."],
  "v6/du-det-han": ["du", "Det han frågade efter."],
  "v6/bir-det-han": ["birgitta", "Han frågar aldrig efter det han vill ha. Det borde någon ha sagt till dig."],
  "v6/du-niklas": ["du", "Han borde nog prata med Niklas."],
  "v6/bir-niklas": ["birgitta", "Det har han gjort. Niklas sa att han borde prata med dig. Ni får komma överens."],
  "v6/bir-i-morgon": ["birgitta", "I morgon ska du upp till ledningsgruppen. Ät innan. Det finns frukt, men rör den inte."],

  // ---------- dag 28: ledningsgruppen ----------
  "v6/led-med": ["vd", "Välkommen in. Du hör till oss nu. Jag har ett kort med ditt namn … någonstans."],
  "v6/led-gast": ["vd", "Så bra att du kunde komma och visa siffran. Sedan får du gärna sitta kvar och … ja."],
  "v6/led-frukt": ["birgitta", "Punkt ett. Fruktkorgen på våning fyra."],
  "v6/led-fyrtio": ["vd", "Den är beställd för fyrtio. Och nu är vi ju …"],
  "v6/led-tjugonio": ["ekonomi", "Tjugoett."],
  "v6/led-ta-tva": ["pernilla", "Folk kan ta två! Då känns det som en satsning."],
  "v6/led-forman": ["ekonomi", "Två äpplen per person är en förmån. Den ska beskattas."],
  "v6/led-historia": ["marknad", "Får jag säga en sak? Nitton äpplen som ingen kom och hämtade. Det är ju en berättelse! Jag blir alldeles varm."],
  "v6/led-inte": ["birgitta", "Vi ska inte berätta den."],
  "v6/led-radet": ["marknad", "Men vänta, vi har ju Hållbarhetsrådets ordförande här! Vad säger rådet om bananer?"],
  "v6/du-radet": ["du", "Rådet är enigt."],
  "v6/led-radet-2": ["vd", "Så skönt att någon är …"],
  "v6/led-modell": ["konsult", "Jag har en modell för det här. Fyra rutor. Tre är frukt."],
  "v6/led-fjarde": ["birgitta", "Vad är den fjärde?"],
  "v6/led-notter": ["konsult", "Nötter. De är dyrare, men de håller längre."],
  "v6/led-rosta": ["vd", "Då kanske vi kan rösta om … päronen."],
  "v6/b-frukt": ["berattare", "De talade om frukten i femtio minuter. Alla hade en åsikt. Några hade tagit med bilder."],
  "v6/led-tva": ["birgitta", "Punkt två. Nästa omgång samtal."],
  "v6/led-overens": ["vd", "Där är vi väl … överens?"],
  "v6/b-tva": ["berattare", "Det var de. Det tog elva sekunder."],
  "v6/led-siffran": ["vd", "En sak till. Vår siffra. Vet någon här hur den räknas fram? Jag har alltid …"],
  "v6/du-led-makro": ["du", "Den går genom en enda dator. Dima N. sköter den."],
  "v6/led-makro": ["vd", "Jaha. Och om Dima N. skulle bli … förkyld?"],
  "v6/b-led-makro": ["berattare", "Ingen svarade. Fem personer skrev samma namn på varsitt papper."],
  "v6/du-led-system": ["du", "Det sköter systemet."],
  "v6/led-system": ["birgitta", "Vilket system?"],
  "v6/led-system-2": ["ekonomi", "Vi har fyra. Två av dem är samma."],
  "v6/du-led-nej": ["du", "Nej."],
  "v6/led-nej": ["vd", "Tack. Jag har frågat i sex år. De andra brukar titta på …"],
  "v6/b-led-nej": ["berattare", "De andra tittade på fruktkorgen."],
  "v6/du-led-floskel": ["du", "Den växer fram tillsammans."],
  "v6/led-floskel": ["marknad", "Åh! Får jag använda det? Jag använder det. Det är redan i årsredovisningen."],
  "v6/led-bananer": ["birgitta", "Bra. Då återstår bananerna."],
  "v6/b-led-slut": ["berattare", "I sex veckor hade vår hjälte undrat vad de talade om där uppe. Nu gick det inte att få ogjort."],

  "v6/dima-frukt": ["dimman", "Du var där uppe. Var det frukten?"],
  "v6/du-hur-visste": ["du", "Hur visste du det?"],
  "v6/dima-vinter": ["dimman", "Det är alltid frukten. En gång var det parkeringen. Då blev några osams på riktigt."],
  "v6/dima-siffran": ["dimman", "Frågade hon hur siffran räknas fram? Hon frågade mig en gång. Jag sa att det var komplicerat."],
  "v6/du-ar-det": ["du", "Är det det?"],
  "v6/dima-nej": ["dimman", "Nej."],
  "v6/du-lar-mig": ["du", "Kan du lära mig?"],
  "v6/dima-lar": ["dimman", "Ja. Den som kan det här får sitta kvar. Tänk på vad det betyder. Båda delarna."],
  "v6/du-skriv-ner": ["du", "Du borde skriva ner hur det går till."],
  "v6/dima-skriv": ["dimman", "Det gjorde din företrädare."],

  // ---------- dag 29: allt på en gång ----------
  "v6/b-ko": ["berattare", "Dagen före styrelsen hade sju personer bokat tid med vår hjälte. Alla hade valt klockan nio."],
  "v6/ko-pernilla": ["pernilla", "Ta det tillsammans! Det är så mycket mer effektivt. Och då behöver ingen upprepa sig."],
  "v6/elsa-praktikant": ["elsa", "Jag har fått en egen praktikant! Jag gör med henne precis som du gjorde med mig."],
  "v6/niklas-mejl": ["bastisen", "Birgitta visade mig ett mejl om mig. Det var välskrivet. Jag sa att det måste vara du. Du är så bra på att skriva."],
  "v6/niklas-bast": ["bastisen", "Styrelsen frågade vem i teamet som är bäst. Jag sa att det är jag, men att det är du som gör det."],
  "v6/jonas-minns": ["jonas", "Hej! Jag ville bara säga att jag blir kallad i morgon. Jag kommer att svara på allt. Lycka till till oss båda!"],
  "v6/vidar-press": ["vidar", "En journalist ringde om dig. Jag sa ingenting. Hon tackade för att jag var så utförlig."],
  "v6/fanny-foto": ["marknad", "Hinner jag ta en bild? Titta uppåt. Nej, mer som att du inte vet att jag är här. Nej, nu ser du ut som att du vet något."],
  "v6/chef-svek": ["chef", "Jag har hamnat i styrelsen. Man kan nog säga att jag föll, fast uppåt. Jag har tagit reda på vad du heter."],
  "v6/chef-hjalp": ["chef", "Jag har hamnat i styrelsen! Jag har lagt ett gott ord för dig. Vi fick bara inte fram vem det gällde."],
  "v6/chef-ko": ["chef", "En fråga, inför i morgon. Vad vill du att jag säger om dig?"],
  "v6/du-sanningen": ["du", "Säg som det är."],
  "v6/chef-sanningen": ["chef", "Modigt. Då får jag börja med att ta reda på det."],
  "v6/du-siffran": ["du", "Säg siffran."],
  "v6/chef-siffran": ["chef", "Den kan jag utantill. Jag vet bara inte vad den mäter."],
  "v6/du-inget-alls": ["du", "Säg inget alls."],
  "v6/chef-inget-alls": ["chef", "Inget alls. Då kommer de att förstå precis."],
  "v6/b-ko-slut": ["berattare", "De gick samtidigt. Alla sa att det hade varit bra att prata. Ingen hade frågat hur det var."],

  "v6/nord-behov": ["nordvik", "Nordvik Industri. Du frågade en gång vad vi behöver. Nu vet vi det. Vi behöver fyrahundra licenser."],
  "v6/nord-blad": ["nordvik", "Nordvik Industri. Vi har äntligen läst produktbladet. Kan den verkligen allt det där? I så fall tar vi fyrahundra."],
  "v6/b-nord": ["berattare", "Det var affären vår hjälte hade hittat på den första fredagen. Den hade tagit sex veckor på sig att bli verklig."],
  "v6/nord-storst": ["nordvik", "Ni skriver att vi är er största kund. Det var vi inte. Men om du svarar rätt nu, så blir vi det."],
  "v6/nord-stammer": ["nordvik", "Jag har bladet framför mig. Stämmer det som står här?"],
  "v6/du-nord-ja": ["du", "Ja. Allt stämmer."],
  "v6/nord-ja": ["nordvik", "Vad bra. Då skriver vi in det i avtalet. Ordagrant."],
  "v6/du-nord-halften": ["du", "Ungefär hälften."],
  "v6/nord-halften": ["nordvik", "Då tar vi tvåhundra. Det är första gången någon säljare har räknat åt oss."],
  "v6/du-nord-anvanda": ["du", "Vad ska ni ha dem till?"],
  "v6/nord-anvanda": ["nordvik", "Det var en bra fråga. Kom hit i morgon bitti, så visar vi. Och ta inte med något blad."],
  "v6/nord-kort": ["nordvik", "En sak till. Kan ni sluta skicka grattiskort? Vi har fått fem. Vi har inte gjort något."],

  // ---------- dag 30: styrelsen ----------
  "v6/st-1": ["vd", "Välkommen. Styrelsen har läst … allt. De har egentligen bara en fråga."],
  "v6/st-chef": ["chef", "Får jag bara säga en sak? Jag har alltid trott på dig. Jag minns när jag anställde dig."],
  "v6/st-chef-2": ["birgitta", "Det gjorde du inte. Det var Pernilla."],
  "v6/st-chef-3": ["chef", "Jag minns när Pernilla berättade det."],
  "v6/st-gr-sann": ["ekonomi", "Min rapport är bifogad. Allt är med. Även det som inte finns."],
  "v6/st-gr-putsad": ["ekonomi", "Min rapport är bifogad. Den är välputsad. Man kan se sig själv i den."],
  "v6/st-gr-skyllde": ["ekonomi", "Min rapport är bifogad. Den nämner fjorton personer. En av dem har nämnt de andra tretton."],
  "v6/st-vd-sann": ["vd", "Du var den enda på månadsmötet som svarade på det jag … frågade. Det var obehagligt. Jag har tänkt på det."],
  "v6/st-vd-floskel": ["vd", "Du sa något vackert på månadsmötet. Jag har det på en magnet. Jag har aldrig riktigt … förstått den."],
  "v6/st-vd-lovade": ["vd", "Du lovade mig en sak på månadsmötet. Jag har kvar kortet. Det är det enda kortet jag har … sparat."],
  "v6/st-skip-sann": ["birgitta", "Du sa en obekväm sak till mig i vecka tre. Den stämde. Personen sitter här bredvid mig."],
  "v6/st-skip-lojal": ["birgitta", "Du sa till mig att din chef var utmärkt. Han sitter här. Han har citerat dig två gånger i dag."],
  "v6/st-skip-slug": ["birgitta", "Du gav mig ett väldigt smart svar en gång. I dag vill jag ha ett kort."],
  "v6/st-luft": ["birgitta", "Den här siffran. Finns den?"],
  "v6/st-ren": ["birgitta", "Din siffra är lägre än de andras. Varför ska vi tro på just den?"],
  "v6/b-st-fraga": ["berattare", "Det var tyst i rummet. Någonstans skalade någon en banan."],
  "v6/du-st-ja": ["du", "Ja."],
  "v6/st-ja": ["birgitta", "Ett ord. Antingen är du väldigt säker, eller så är du väldigt bra."],
  "v6/du-st-inte-allt": ["du", "Inte hela."],
  "v6/st-inte-allt": ["birgitta", "Hur länge har du vetat det? Du behöver inte svara. Det står på sidan två."],
  "v6/du-st-fraga": ["du", "Vad är det ni behöver?"],
  "v6/st-fraga": ["vd", "Vi? Det har ingen … Kan vi ta en kort paus?"],
  "v6/du-st-vi": ["du", "Det är allas siffra."],
  "v6/st-vi": ["chef", "Det där är mitt. Så brukar jag säga."],
  "v6/du-st-visa": ["du", "Jag kan visa hur den räknas fram."],
  "v6/st-visa": ["birgitta", "Gör det. Långsamt. Några här inne har godkänt den i åtta kvartal."],
  "v6/du-st-visa-2": ["du", "Vi har sålt för femtio miljoner. Sedan läggs det på en procent för varje kvartal. Då blir det femtiofyra."],
  "v6/st-visa-2": ["vd", "Så de sista fyra är …"],
  "v6/b-st-visa": ["berattare", "Alla bläddrade i rapporten. Den hade skickats klockan 23.41, av någon som inte jobbade kvar."],
  "v6/st-chef-4": ["chef", "Starkt. Väldigt starkt. Vad var det vi kom fram till?"],
  "v6/st-slut": ["vd", "Tack. Nu ska vi … överlägga. Det tar en stund. Du kan gå och jobba så länge."],
  "v6/st-dorr": ["birgitta", "Stäng dörren efter dig. Nej. Från andra sidan."],
  "v6/b-st-slut": ["berattare", "Utanför stod en stol för dem som väntade. Den var inställd för någon längre."],

  "v6/dima-stol": ["dimman", "Du kan luta dig åt höger. Då känns det mindre."],
  "v6/dima-stol-2": ["dimman", "Vad väntar du på?"],
  "v6/du-bestammer": ["du", "Att de ska bestämma sig."],
  "v6/dima-bestammer": ["dimman", "Det gjorde de i går. De väntar på att det ska se svårt ut."],
  "v6/du-vet-inte": ["du", "Jag vet inte."],
  "v6/dima-vet-inte": ["dimman", "Nej. Det kommer man på efteråt. Eller på lunchen."],
  "v6/du-har-du": ["du", "Har du suttit här?"],
  "v6/dima-har": ["dimman", "Två gånger. Den andra gången reste jag mig och gick. Det var ingen som kom efter."],
  "v6/b-dima-stol": ["berattare", "De satt där en stund. Det var det längsta samtal någon hade haft med Dima N."],
  "v6/dima-trakiga": ["dimman", "Du lärde dig det tråkiga. Det är det nästan ingen som gör."],

  // ---------- erbjudandet ----------
  "v6/erb-1": ["foretradare", "Hej. Har du hittat spaken på stolen? Den sitter längst bak och går trögt."],
  "v6/du-erb-vem": ["du", "Vem är det här?"],
  "v6/erb-2": ["foretradare", "Jag hade ditt skrivbord före dig. Låg mina filer kvar? Läs dem inte. Du har läst dem."],
  "v6/erb-dima": ["foretradare", "Hur har Dima N. det? … Nej, jag undrade bara om jag mindes rätt. Att det var en person."],
  "v6/erb-konto": ["foretradare", "Jag brukade logga in på nätterna. Klockan 02.14. Då satt du redan där. Gå hem."],
  "v6/erb-konk": ["foretradare", "Jag vikarierar på en fyr nu. Ett bolag ringde hit och ville ha mig. Jag sa att de skulle ta dig i stället."],
  "v6/erb-3": ["foretradare", "De betalar mer. Och de frågar aldrig varför man slutade på det förra stället. Det tycker jag är fint."],
  "v6/du-erb-hur": ["du", "Hur är det där?"],
  "v6/erb-hur": ["foretradare", "Hos dem? Varmt. De var väldigt glada, och de hade inte ens träffat mig. Här på fyren säger ingen något. Jag sover gott."],
  "v6/du-erb-ja": ["du", "Jag kommer."],
  "v6/erb-ja": ["foretradare", "Bra. Jag hälsar dem det. Säg inget till Pernilla. Hon har redan skrivit ditt brev. Det är samma som mitt."],
  "v6/du-erb-nej": ["du", "Jag stannar här."],
  "v6/erb-nej": ["foretradare", "Det sa jag också. Du kan behålla numret."],
  "v6/b-erb": ["berattare", "Vår hjälte kände under sitsen. Stolen sjönk fyra centimeter. Så enkelt hade det varit hela tiden."],

  // ---------- eget ----------
  "v6/eget-sassa-1": ["stjarnan", "Jag räknade ut vad jag har dragit in på elva år. Sedan räknade jag ut vad jag har fått. Gör inte det en söndag."],
  "v6/eget-sassa-2": ["stjarnan", "Jag tänker starta eget. Två stolar, en telefon och inga värdeord."],
  "v6/eget-sassa-3": ["stjarnan", "Den andra stolen är ledig. Jag säger inte det till många. Jag säger det till dig."],
  "v6/eget-sassa-kund": ["stjarnan", "Ingen än. Det är samma läge som här, fast man vet om det."],
  "v6/eget-sassa-ja": ["stjarnan", "Bra. Vi börjar klockan åtta. Det blir ingen onboarding."],
  "v6/eget-sassa-nej": ["stjarnan", "Då vet jag. Jag tänker inte övertala dig. Det gör jag bara med kunder."],
  "v6/eget-elsa-1": ["elsa", "Får jag fråga en sak? Om vi bara sålde det kunderna ber om, hur många skulle vi behöva vara då?"],
  "v6/eget-elsa-2": ["elsa", "Jag fick det till två. Jag räknade om det. Det blev två igen."],
  "v6/eget-elsa-3": ["elsa", "Så jag registrerade ett bolag i går kväll. Du är den andra. Är det okej?"],
  "v6/eget-elsa-kund": ["elsa", "Någon måste ju vara först. Kan man köpa av sig själv? Jag har läst på. Det kan man."],
  "v6/eget-elsa-ja": ["elsa", "Vad roligt! Då är du anställd. Eller jag. Det har jag inte läst om än."],
  "v6/eget-elsa-nej": ["elsa", "Okej. Får jag fråga varför? Du behöver inte svara i dag. Jag kan fråga igen i morgon."],
  "v6/du-eget-kund": ["du", "Vem är kund?"],
  "v6/du-eget-ja": ["du", "Jag är med."],
  "v6/du-eget-nej": ["du", "Inte just nu."],

  // ---------- sluten ----------
  "slut/vd-1": ["berattare", "Styrelsen var enig. Beslutet tog fyra minuter. Resten av mötet gällde frukten."],
  "slut/vd-sassa": ["stjarnan", "Grattis. Du är min elfte chef. Vad ska det nya arbetssättet heta?"],
  "slut/vd-niklas": ["bastisen", "Grattis! Då är du min chef nu. Det är lugnt. Jag har ju varit din, så jag vet hur lite man hinner."],
  "slut/vd-2": ["berattare", "Vår hjälte fick hörnrummet. Där stod en ny stol. Den var redan rätt inställd."],
  "slut/vd-3": ["berattare", "På måndagen kom någon ny. Den nya var glad och hade kommit tjugo minuter för tidigt."],
  "slut/vd-pernilla": ["pernilla", "Den nya är här! Jag har redan sagt det där om dörrarna. Tar du resten?"],
  "slut/vd-4": ["du", "Välkommen! Vad roligt att just du är här. Vi är inte kollegor här. Vi är en familj."],
  "slut/vd-5": ["du", "Och hur mår du?"],
  "slut/vd-6": ["berattare", "Den nya började svara. Vår hjälte hade redan skrivit bra."],
  "slut/bort-brev": ["berattare", "I mappen låg ett brev från vår hjälte. En hel sida. Det var det tolfte brevet där, och det första som någon öppnade."],

  "slut/luft-1": ["berattare", "Vår hjälte blev vd. Det mesta som hade gjort det möjligt fanns inte."],
  "slut/luft-2": ["berattare", "Nordvik Industri fick en helsida i årsredovisningen. Nordvik läste den. De var de enda som gjorde det."],
  "slut/luft-3": ["ekonomi", "Jag letade bara efter tolv kronor. Jag vill att det ska stå i förhöret."],
  "slut/luft-chef": ["chef", "Jag hade mina tvivel hela tiden. Jag uttryckte dem genom att le."],
  "slut/luft-pernilla": ["pernilla", "Det är två män här från en myndighet! De är jättetrevliga. Jag har gett dem varsitt passerkort."],
  "slut/luft-4": ["berattare", "Säkerhetspolisen kom också, men gick till fel våning. De blev bjudna på frukt."],
  "slut/luft-5": ["berattare", "En tid senare satt vår hjälte på nytt i ett rum fullt av folk som väntade på en siffra."],

  "slut/ratt-1": ["berattare", "Rätten är samlad. Den tilltalade har bett att få delta digitalt, med kameran av. Det har avslagits."],
  "slut/ratt-bluff": ["berattare", "Bevis nummer ett är ett kvitto på tolv kronor. Butiken lades ner 2017. Affärerna i bevis nummer två öppnade aldrig."],
  "slut/ratt-erkant": ["berattare", "Bevis nummer ett är ett påhittat kvitto på tolv kronor. Det hade den tilltalade själv berättat om. Bevis nummer två hade ingen berättat om."],
  "slut/ratt-betalt": ["berattare", "Bevis nummer ett: tolv kronor, betalda ur egen ficka. Det är den enda summan i målet som någon har betalat."],
  "slut/ratt-arligt": ["berattare", "Försvaret åberopar ett kvitto som saknas. Den tilltalade hade själv sagt det. Rätten bad att få höra den delen två gånger."],
  "slut/ratt-jonas": ["berattare", "Vittnet Jonas hade med sig en pärm. Innan han började frågade han om den tilltalade hade sovit gott."],
  "slut/ratt-jonas-2": ["jonas", "Jag minns allt! Vill ni ha det i datumordning eller efter färg?"],
  "slut/ratt-deleg": ["berattare", "Den tilltalade säger sig inte ha gjort något själv. Det bekräftas av samtliga som fick göra det."],
  "slut/ratt-vidar": ["vidar", "Det här säger jag i förtroende. Är mikrofonen på? Bra."],
  "slut/ratt-vidar-2": ["berattare", "Vittnesmålet tog två dagar. Rätten hade ställt en fråga."],
  "slut/ratt-lovade": ["berattare", "Den förra vd:n läste upp ett löfte från ett litet kort. Det var daterat, och nästan komplett."],
  "slut/ratt-sann": ["berattare", "Det ska sägas att den tilltalade till slut berättade som det var. Gunnar har det inramat."],
  "slut/ratt-pernilla": ["pernilla", "Vi har alltid haft en väldigt öppen kultur! Det är därför jag har loggar på allt."],
  "slut/ratt-slut": ["berattare", "Rätten frågar om den tilltalade har något att säga om läget."],
  "slut/ratt-du": ["du", "Det ser bra ut."],

  "slut/rik-1": ["berattare", "Pengarna kom en tisdag. Banken ringde och undrade om det hade blivit fel."],
  "slut/rik-2": ["berattare", "Vår hjälte köpte ett hus vid vattnet, en båt och en mycket bra skrivbordsstol."],
  "slut/rik-chef": ["chef", "Superstjärna! Det är jag. Vi måste ses. Jag har alltid sett dig som en vän. Har du en båt?"],
  "slut/rik-3": ["berattare", "Grannarna var varma. De hälsade välkommen till föreningen och sa att de räknade med en."],
  "slut/rik-mamma": ["mamma", "Men vad gör du om dagarna, då? Jaha. Och sedan? … Nej, jag undrar bara vad jag ska säga i trappen."],
  "slut/rik-4": ["berattare", "Det blev en stunds tystnad. Sedan talade de om båten."],

  "slut/pen-1": ["berattare", "Vår hjälte slutade långt före alla andra. Avtackningen var fin. Någon hade köpt en klocka. Batteriet låg bredvid."],
  "slut/pen-niklas": ["bastisen", "Får man bara sluta? Så där? Vem frågade du?"],
  "slut/pen-2": ["berattare", "Det fanns ett ledigt jobb på en fyr. Vikarien lämnade över nycklarna, såg utvilad ut och frågade hur Dima N. mådde."],
  "slut/pen-3": ["berattare", "Den tredje tisdagen, klockan nio, sa vår hjälte rakt ut mot havet:"],
  "slut/pen-du": ["du", "Hör ni mig?"],
  "slut/pen-4": ["berattare", "Ingen svarade. Det var så det skulle låta."],

  "slut/utb-1": ["berattare", "Vår hjälte blev aldrig befordrad. Och ingen hotade med något annat heller."],
  "slut/utb-2": ["berattare", "Det kom nya chefer, och nya konsulter. Alla ställde samma fråga."],
  "slut/utb-konsult": ["konsult", "Och vad är det du gör?"],
  "slut/utb-du": ["du", "Samma som förra året."],
  "slut/utb-konsult-2": ["konsult", "Perfekt. Fortsätt med det."],
  "slut/utb-3": ["berattare", "En onsdag gick Dima N. på lunch och kom inte tillbaka. På datorn satt en ny lapp. Det stod: nu är den din."],
  "slut/utb-4": ["berattare", "Fjorton år senare började någon ny. Vår hjälte skrev ett mejl."],
  "slut/utb-5": ["du", "Välkommen. Jag sitter längst in. Det är inget du behöver komma ihåg."],

  "slut/var-1": ["berattare", "Det hade gått trettio dagar. Vår hjälte var kvar. Det var inte alla."],
  "slut/var-2": ["berattare", "Hyran var betald. Inkorgen var tom. Den var tom i nästan en minut."],
  "slut/var-du": ["du", "Då går jag hem."],
  "slut/var-niklas": ["bastisen", "Nu? Okej. Kan man det?"],
  "slut/var-3": ["berattare", "Klockan var halv fem. Det var ljust ute. Det hade det tydligen varit hela veckan."],
  "slut/var-4": ["berattare", "Någon i hissen sa trevlig helg, och använde rätt namn."],

  "slut/bort-1": ["pernilla", "Vi ordnar en fin avslutning för dig! Alla som är kvar och har tid får komma."],
  "slut/bort-2": ["berattare", "Det kom tre personer. En av dem letade efter ett annat möte, men stannade för kakan."],
  "slut/bort-niklas": ["bastisen", "Vi måste ta en lunch! Verkligen. Jag har tid i mars. Eller, jag har inte tid i mars, men då har jag en lucka."],
  "slut/bort-3": ["berattare", "Vår hjälte lämnade tillbaka datorn, passerkortet och en kaffekopp som hade tillhört någon annan."],
  "slut/bort-4": ["berattare", "Skärmen skulle ha somnat klockan fem. Den somnade vid midnatt. Någon hade låtit den vara på, ifall man ville säga hej då."],

  "slut/brand-1": ["berattare", "En torsdag öppnade vår hjälte ett mejl och läste det elva gånger. Det stod hej."],
  "slut/brand-2": ["berattare", "Läkaren frågade vad vår hjälte arbetade med. Det gick inte att förklara. Läkaren antecknade det som ett svar."],
  "slut/brand-3": ["pernilla", "Vila nu! Ta all tid du behöver. Då säger vi tisdag."],
  "slut/brand-sjuk": ["pernilla", "Du behöver inte ens sjukanmäla dig! Jonas gjorde ju det redan i vecka två."],
  "slut/brand-chef": ["chef", "Vi saknar dig enormt här. Det är så otroligt mycket att göra."],
  "slut/brand-4": ["berattare", "Telefonen låg i en byrålåda och lät i tre veckor. Sedan hittade den någon annan."],
  "slut/brand-5": ["berattare", "En morgon sjöng en koltrast utanför fönstret. Grannen sa att den hade hållit på hela våren."],

  "slut/nytt-1": ["berattare", "Vår hjälte började på det nya bolaget en måndag. Passerkortet hade en bild på någon annan."],
  "slut/nytt-2": ["pernilla", "Hej, och välkommen till oss! Vi är så glada att du är här. Vi är inte som andra arbetsplatser. Vi är mer som en familj."],
  "slut/nytt-3": ["berattare", "Hon hette inte Pernilla. Vår hjälte fick titta på namnskylten två gånger."],
  "slut/nytt-4": ["berattare", "Bordtennisbordet fanns. Det var fullt av pärmar. Vid lunch ringde ett okänt nummer. Det blåste i luren."],
  "slut/nytt-for": ["foretradare", "Det är jag, på fyren. Jag undrar bara en sak. Sa de det där om familjen?"],
  "slut/nytt-5": ["berattare", "Stolen var inställd för någon annan. Men nu visste vår hjälte var spaken satt."],

  "slut/eget-1": ["berattare", "Bolaget hade två stolar, en telefon och en tom vägg där värdeorden brukar sitta."],
  "slut/eget-sassa": ["stjarnan", "Första veckan. Vi har sålt för noll kronor. Det är skönt med en siffra som stämmer."],
  "slut/eget-elsa": ["elsa", "Vi har sålt för noll kronor! Får man skriva det? Det får man ju. Det är vi som bestämmer."],
  "slut/eget-2": ["berattare", "Dag nio kom den första kunden. Det var vår hjälte själv, från sin privata adress."],
  "slut/eget-3": ["berattare", "Kunden var nöjd men tyckte att det var dyrt. De enades om att talas vid."],
  "slut/eget-4": ["berattare", "Dag fyrtio ringde telefonen på riktigt."],
  "slut/eget-nord": ["nordvik", "Hej, det är från Nordvik Industri. Vi ska inte köpa något. Men har ni ett produktblad?"],
  "slut/eget-5": ["du", "Nej. Vad är det ni behöver?"],
});

const SLUTEN = {
  vd: { titel: "Vd", rader: ["slut/vd-1", { om: (S) => arBorta(S, "stjarnan"), da: ["slut/vd-niklas"], annars: ["slut/vd-sassa"] }, "slut/vd-2", "slut/vd-3", "slut/vd-pernilla", "slut/vd-4", "slut/vd-5", "slut/vd-6"],
    text: "Efter sex veckor på Corporate Accounts är jag nu vd. Jag är ödmjuk, stolt och har fått en stol som går att luta. I dag hälsade jag en ny medlem välkommen till familjen. Jag har glömt namnet." },
  "vd-luft": { titel: "Vd, på papperet", rader: ["slut/luft-1", "slut/luft-2", "slut/luft-3", "slut/luft-chef", "slut/luft-pernilla", "slut/luft-4", "slut/luft-5"],
    text: "Jag är glad att få berätta att jag har utsetts till vd. Det bygger på affärer som jag inte får kommentera, med kunder som inte känner igen dem. Mina närmaste veckor är redan inbokade av åklagaren." },
  ratten: { titel: "Den tilltalade", rader: ["slut/ratt-1",
      { om: (S) => S.gjort.kvitto === "bluff", da: [{ om: (S) => S.gjort.v2_kvitto_erkant, da: ["slut/ratt-erkant"], annars: ["slut/ratt-bluff"] }] },
      { om: (S) => S.gjort.kvitto === "betalt", da: ["slut/ratt-betalt"] },
      { om: (S) => S.gjort.kvitto === "arligt", da: ["slut/ratt-arligt"] },
      { om: (S) => S.gjort.skyllde, da: ["slut/ratt-jonas", "slut/ratt-jonas-2"], annars: [{ om: (S) => S.gjort.delegerat >= 3, da: ["slut/ratt-deleg"] }] },
      { om: (S) => S.gjort.litade_vidar, da: ["slut/ratt-vidar", "slut/ratt-vidar-2"], annars: [{ om: (S) => S.gjort.vdfraga === "lovade", da: ["slut/ratt-lovade"] }] },
      { om: (S) => S.gjort.granskning === "sann", da: ["slut/ratt-sann"], annars: ["slut/ratt-pernilla"] },
      "slut/ratt-slut", "slut/ratt-du"],
    text: "Jag har tagit mig an en ny utmaning, i tingsrätten. Det är en mindre organisation med tydliga roller och fasta tider. Jag vill tacka alla kollegor som har ställt upp som vittnen. Det ser bra ut." },
  rik: { titel: "Rik", rader: ["slut/rik-1", "slut/rik-2", "slut/rik-chef", "slut/rik-3", "slut/rik-mamma", "slut/rik-4"],
    text: "Det tog sex veckor på Corporate Accounts att bli rik. Folk frågar vad hemligheten är. Jag brukar säga hårt arbete, för då slutar de fråga. Nu har jag en båt. Min förra chef har redan frågat om den." },
  pension: { titel: "Slutade i tid", rader: ["slut/pen-1", "slut/pen-niklas", "slut/pen-2", "slut/pen-3", "slut/pen-du", "slut/pen-4"],
    text: "Efter sex intensiva veckor har jag gått i pension. Jag bor i en fyr och har en direktrapporterande: en mås. Vi stämmer av varje morgon. Den har inga frågor." },
  outbytlig: { titel: "Den enda som kan", rader: ["slut/utb-1", "slut/utb-2", "slut/utb-konsult", "slut/utb-du", "slut/utb-konsult-2", "slut/utb-3", "slut/utb-4", "slut/utb-5"],
    text: "Jag har fortfarande samma titel och har inte varit på ett enda avslutningssamtal. Ingen vet riktigt vad jag gör. Ibland går jag på lunch, och då stannar allt. Det är inget ni behöver komma ihåg." },
  vardagen: { titel: "Klarade sig", rader: ["slut/var-1", "slut/var-2", "slut/var-du", "slut/var-niklas", "slut/var-3", "slut/var-4"],
    text: "Jag har klarat trettio dagar på Corporate Accounts. Jag blev inte vd. Jag blev inte rik. Jag blev klar halv fem i fredags, och det tänker jag berätta om länge." },
  varslad: { titel: "Första hållplatsen", rader: ["slut/bort-1", "slut/bort-2", "slut/bort-niklas", "slut/bort-3", "slut/bort-4", { om: (S) => S.gjort.v2_eftertradare === "anvandbart", da: ["slut/bort-brev"] }],
    text: "Min tid på Corporate Accounts är över. Jag fick nittiofyra av hundra och en applåd. Framtidsresan går vidare utan mig. Jag lämnar efter mig ett rent skrivbord och ett lösenord på en lapp." },
  utbrand: { titel: "Slut", rader: ["slut/brand-1", "slut/brand-2", "slut/brand-3", { om: (S) => S.gjort.v2_sjuk === "kanske", da: ["slut/brand-sjuk"] }, "slut/brand-chef", "slut/brand-4", "slut/brand-5"],
    text: "Jag är borta från jobbet på obestämd tid. Telefonen ligger i en byrålåda. Vid brådskande ärenden: vänta lite. De flesta har visat sig gå över." },
  nyttjobb: { titel: "Ny på jobbet", rader: ["slut/nytt-1", "slut/nytt-2", "slut/nytt-3", "slut/nytt-4", "slut/nytt-for", "slut/nytt-5"],
    text: "Jag är glad att få berätta att jag har ett nytt jobb! Kollegorna är varma, chefen räknar med mig och min företrädare gick vidare ganska plötsligt. Det känns helt nytt." },
  eget: { titel: "Egen", rader: ["slut/eget-1", { om: (S) => S.gjort.v6_eget === "stjarnan", da: ["slut/eget-sassa"], annars: ["slut/eget-elsa"] }, "slut/eget-2", "slut/eget-3", "slut/eget-4", "slut/eget-nord", "slut/eget-5"],
    text: "Jag har startat eget! Vi är två personer och har redan en kund. Kunden är krävande, betalar sent och har samma adress som jag. Men vi har en väldigt bra dialog, och den här gången är det sant." },
};

// ---------- scenerna ----------
{
  // Val som återkommer i flera grenar
  const relationer = ["Jag bygger relationer", { sag: ["v5/du-relationer", "v5/int-relationer"], e: { F: -3, E: 2 }, f: { v5_svar: "relationer" } }];
  const osynlig = ["Affärer ingen annan ser", { sag: ["v5/du-osynlig", "v5/int-osynlig"], e: { F: 2, L: 6 }, f: { v5_svar: "osynlig" } }];
  const inget = ["Inget särskilt", { sag: ["v5/du-inget", "v5/int-inget"], e: { F: -1, L: -3 }, r: { konsult: 1 }, f: { v5_svar: "inget" } }];
  const makro = ["Makrot", { sag: ["v5/du-makro", "v5/int-makro", "v5/du-makro-2", "v5/b-makro"], e: { F: 9, E: -3 }, r: { konsult: 1, dimman: -1 }, f: { v5_svar: "makro" } }];
  const avtal = ["Jag läser avtalen till slutet", { sag: ["v5/du-avtal", "v5/int-avtal"], e: { F: 6, E: -3 }, r: { juridik: 1 }, f: { v5_svar: "avtal" } }];
  const rapport = ["Jag vet vad som står i rapporten", { sag: ["v5/du-rapport", "v5/int-rapport"], e: { F: 4, L: 1 }, r: { ekonomi: 1 }, f: { v5_svar: "rapport" } }];
  const kan = (S, k) => S.kan[k] > 0;
  const grSann = ["En del av det finns inte", { sag: ["v6/du-gr-sann", "v6/gr-sann", "v6/gr-sann-2"], e: { F: -8, L: -20, E: 5 }, r: { ekonomi: 2, birgitta: 1 }, f: { granskning: "sann" } }];
  const grPutsad = ["Siffrorna är preliminära", { sag: ["v6/du-gr-putsad", "v6/gr-putsad"], e: { F: 3, L: 6, E: -5 }, r: { ekonomi: -1 }, f: { granskning: "putsade" } }];
  const grSkyllde = ["Jag fick dem av andra", { sag: ["v6/du-gr-skyllde", "v6/gr-skyllde"], e: { F: 1, L: -4, E: -4 }, r: { jonas: -2, bastisen: -1, stjarnan: -1 }, f: { granskning: "skyllde" } }];
  const grLeila = ["Leila har det skriftligt", { sag: ["v6/du-gr-leila", "v6/gr-leila", "v6/gr-leila-2", "v6/gr-leila-3"], e: { F: 2, L: -14 }, r: { juridik: 1, ekonomi: 1 }, f: { granskning: "sann", v6_leila: 1 } }];
  const erbJa = ["Jag kommer", { sag: ["v6/du-erb-ja", "v6/erb-ja"], e: { E: 5, F: -3 }, f: { erbjudande: "ja" } }];
  const erbNej = ["Jag stannar här", { sag: ["v6/du-erb-nej", "v6/erb-nej"], e: { F: 2, E: -2 }, f: { erbjudande: "nej" } }];
  const egetVal = (id, namn) => {
    const ja = ["Jag är med", { sag: ["v6/du-eget-ja", `v6/eget-${namn}-ja`], e: { E: 5, F: -2 }, r: { [id]: 2 }, f: { eget: "ja", v6_eget: id } }];
    const nej = ["Inte just nu", { sag: ["v6/du-eget-nej", `v6/eget-${namn}-nej`], e: { F: 1, E: -2 }, f: { eget: "nej" } }];
    return [`v6/eget-${namn}-1`, `v6/eget-${namn}-2`, `v6/eget-${namn}-3`, { val: [["Vem är kund?", { sag: ["v6/du-eget-kund", `v6/eget-${namn}-kund`, { val: [ja, nej] }] }], ja, nej] }];
  };
  const styrVi = ["Det är allas siffra", { sag: ["v6/du-st-vi", "v6/st-vi"], e: { F: 1, L: 3 }, r: { chef: -1, birgitta: -1 }, f: { v6_styrelsen: "allas" } }];
  const styrBehov = ["Vad är det ni behöver?", { sag: ["v6/du-st-fraga", "v6/st-fraga"], e: { F: 4, L: -3, E: -4 }, r: { vd: 1 }, f: { v6_styrelsen: "fragade" } }];
  // Spelar en eller flera repliker bara om flaggan stämmer
  const om = (test, ...rader) => ({ om: test, da: rader });

  Object.assign(SCENER, {
    "v5-framtidsresan": { plats: "mote", steg: ["v5/resa-1", "v5/resa-2", "v5/resa-ballong", "v5/resa-inte-er", "v5/resa-sackar", "v5/resa-sassa", "v5/resa-samtal", "v5/resa-niklas", "v5/resa-ordet", "v5/resa-jonas", "v5/resa-tack-jonas", "v5/b-ordet",
      "v5/resa-dima", "v5/resa-sassa-2", "v5/resa-langt", "v5/resa-fragor", { val: [
        ["Hur många gäller det?", { sag: ["v5/du-antal", "v5/resa-antal"], e: { F: -2, E: -3 }, r: { stjarnan: 1 }, f: { v5_fraga: "antal" } }],
        ["Vem är det som väljer?", { sag: ["v5/du-vem", "v5/resa-modell"], e: { F: -1, L: -2 }, r: { elsa: 1, konsult: -1 }, f: { v5_fraga: "vem" } }],
        ["Hur kan jag bidra?", { sag: ["v5/du-bidra", "v5/resa-bidra"], e: { F: 4, L: 3 }, r: { pernilla: 1, stjarnan: -1 }, f: { v5_fraga: "bidra" } }],
        ["Säg ingenting", { sag: ["v5/b-tyst"], e: { E: 2, F: -1 }, r: { dimman: 1 }, f: { v5_fraga: "tyst" } }],
      ] }, "v5/resa-smoothie", "v5/b-smoothie"] },
    "v5-vidar-listan": { steg: ["v5/vidar-lista", "v5/sassa-tva", "v5/vidar-tva", "v5/sassa-du", "v5/vidar-mm", { val: [
      ["Vem står överst?", { sag: ["v5/du-overst", "v5/vidar-abc"], e: { E: -4 }, r: { vidar: 1 } }],
      ["Lägg ett gott ord för mig", { sag: ["v5/du-ord", "v5/vidar-ord"], e: { F: 1, L: 2 }, r: { vidar: 1, stjarnan: -1 } }],
      ["Jag vill inte veta", { sag: ["v5/du-inte-veta", "v5/vidar-inte-veta"], e: { E: -2 }, r: { vidar: -1, stjarnan: 1 } }],
    ] }] },

    "v5-intervjun": { steg: ["v5/int-ljus", "v5/int-1", "v5/int-skoj", "v5/int-2", "v5/int-odds",
      om((S) => S.gjort.v3_akten, "v5/int-akten", "v5/int-slap"), om((S) => S.gjort.v5_tips, "v5/b-tips"), "v5/int-3",
      { om: (S) => kan(S, "makro"), da: [{ val: [makro, relationer, osynlig, inget] }],
        annars: [{ om: (S) => kan(S, "avtal") && kan(S, "rapport"), da: [{ val: [avtal, rapport, osynlig, inget] }],
          annars: [{ om: (S) => kan(S, "avtal"), da: [{ val: [avtal, relationer, osynlig, inget] }],
            annars: [{ om: (S) => kan(S, "rapport"), da: [{ val: [rapport, relationer, osynlig, inget] }], annars: [{ val: [relationer, osynlig, inget] }] }] }] }] },
      "v5/int-flexibel", "v5/int-ruta", "v5/int-bra-ruta", "v5/int-en-ruta", "v5/b-intervju"] },
    "v5-elsa-ritar": { steg: ["v5/elsa-pilar", "v5/elsa-lapp", { val: [
      ["Visa det för Adrian", { sag: ["v5/du-adrian", "v5/elsa-adrian"], e: { F: 3 }, r: { konsult: 1, dimman: -2 }, f: { v5_datorn: "adrian" } }],
      ["Fråga Dima N.", { sag: ["v5/du-fraga-dima", "v5/dima-reserv", "v5/elsa-fraga", "v5/dima-lon"], e: { E: -6 }, r: { dimman: 1, elsa: 1 }, kan: { makro: 1 }, f: { v5_datorn: "dima" } }],
      ["Riv teckningen", { sag: ["v5/du-riv", "v5/elsa-riv"], e: { L: 2 }, r: { dimman: 1, elsa: -1 }, f: { v5_datorn: "rev" } }],
    ] }, "v5/b-dator"] },

    "v5-parmen": { steg: [{ om: (S) => S.gjort.v2_parm === "ja", da: ["v5/jonas-roll-parm"], annars: ["v5/jonas-roll"] }, "v5/niklas-parm", "v5/jonas-padel", "v5/niklas-bra", "v5/jonas-farg", "v5/niklas-gar", "v5/jonas-skriver",
      { om: (S) => (S.gjort.delegerat || 0) >= 3, da: ["v5/jonas-mycket"], annars: ["v5/jonas-lite"] },
      om((S) => S.gjort.skyllde, "v5/jonas-skylld"),
      "v5/jonas-las", { val: [
        ["Lämna in den som den är", { sag: ["v5/du-lamna", "v5/jonas-lamna"], e: { F: -3, L: -6 }, r: { jonas: 2 }, f: { v5_parm: "hel" } }],
        ["Ta ut min flik", { sag: ["v5/du-ta-bort", "v5/jonas-ta-bort"], e: { F: 1, L: 4 }, r: { jonas: -1 }, f: { v5_parm: "utan" } }],
        ["Be om ursäkt", { sag: ["v5/du-forlat", "v5/jonas-forlat"], e: { E: 3, F: -2 }, r: { jonas: 2 }, f: { v5_parm: "forlat" } }],
        ["Måste det vara i dag?", { sag: ["v5/du-senare", "v5/jonas-senare"], e: { E: 2, L: 3 }, f: { v5_parm: "senare" } }],
      ] }, "v5/jonas-fika", "v5/b-parm"] },
    "v5-chefens-roll": { steg: ["v5/chef-roll", "v5/chef-roll-2", { val: [
      ["Du ser helheten", { sag: ["v5/du-strateg", "v5/chef-strateg"], e: { F: 2, L: 3 }, r: { chef: 1 } }],
      ["Vad gjorde du i går?", { sag: ["v5/du-vad-gor", "v5/chef-i-gar"], e: { L: -2, E: 2 }, r: { chef: -1 } }],
      ["Det måste komma från dig", { sag: ["v5/du-inte-min", "v5/chef-inte-min"], e: { F: -1, E: 3 }, r: { chef: -1 } }],
    ] }, "v5/b-chef"] },

    "v5-lappen": { steg: ["v5/lapp-1", "v5/lapp-2", "v5/lapp-hard", "v5/lapp-mjuk", "v5/lapp-fint",
      om((S) => S.gjort.v4_rutorna === "tyst", "v5/lapp-citat"), om((S) => S.gjort.v4_rutorna === "forsvarade", "v5/lapp-jobbar"),
      "v5/lapp-3", "v5/b-penna", "v5/lapp-hur", "v5/lapp-hur-svar", { val: [
      ["Skriv en kollegas namn", { sag: ["v5/lapp-forst", { val: [
        ["Vidar", { sag: ["v5/lapp-vidar"], e: { F: 3, E: -8 }, r: { vidar: -3, stjarnan: 1 }, f: { pekade: "vidar" } }],
        ["Jonas", { sag: ["v5/lapp-jonas"], e: { F: 1, E: -10, L: 3 }, r: { jonas: -2, elsa: -1 }, f: { pekade: "jonas" } }],
        ["Sassa", { sag: ["v5/lapp-sassa"], e: { F: 4, E: -10 }, r: { stjarnan: -4, konsult: 1, birgitta: -1 }, f: { pekade: "stjarnan" } }],
        ["Någon annan", { sag: ["v5/lapp-fler", { val: [
          ["Niklas", { sag: ["v5/lapp-niklas"], e: { F: -5, L: -2 }, r: { bastisen: -2, stjarnan: 1 }, f: { pekade: "bastisen" } }],
          ["Dima N.", { sag: ["v5/lapp-dima"], e: { F: -2, E: -3 }, r: { dimman: -2 }, f: { pekade: "dimman" } }],
          ["Elsa", { sag: ["v5/lapp-elsa"], e: { F: 2, E: -10 }, r: { elsa: -4, stjarnan: -1 }, f: { pekade: "elsa" } }],
        ] }] }],
      ] }] }],
      ["Skriv mitt eget namn", { sag: ["v5/du-sjalv", "v5/lapp-sjalv", "v5/lapp-sjalv-2"], e: { F: -6, E: 4 }, r: { stjarnan: 1, jonas: 1, birgitta: 1 }, f: { pekade: "sjalv" } }],
      ["Lämna lappen tom", { sag: ["v5/du-tom", "v5/lapp-tom"], e: { F: -8, E: 3 }, r: { stjarnan: 1, elsa: 1, konsult: -1 }, f: { pekade: "ingen" } }],
    ] }, "v5/lapp-tack", "v5/lapp-pennan", "v5/lapp-behall", "v5/b-skal"] },
    "v5-inte-dig": { steg: ["v5/vidar-inte-dig", { val: [
      ["Jag skrev inte dig heller", { sag: ["v5/du-detsamma", "v5/vidar-detsamma"], e: { E: -4 }, r: { vidar: 1 }, f: { v5_vidar: "detsamma" } }],
      ["Vem skrev du?", { sag: ["v5/du-vem-skrev", "v5/vidar-vem-skrev"], e: { E: -3 }, f: { v5_vidar: "fragade" } }],
      ["Vi ska nog inte prata om det", { sag: ["v5/du-inte-prata", "v5/vidar-inte-prata"], e: { F: 1, E: -2 }, r: { vidar: -1 }, f: { v5_vidar: "tyst" } }],
    ] }, "v5/elsa-lappen", "v5/vidar-elsa", "v5/b-elsa"] },

    "v5-samtalen": { steg: ["v5/sam-1", "v5/sam-niklas-lista", "v5/sam-sassa", "v5/sam-jonas", "v5/sam-sassa-2",
      om((S) => S.gjort.pekade === "vidar", "v5/hej-vidar", "v5/vidar-mig", "v5/b-vidar-gar"),
      om((S) => S.gjort.pekade === "jonas", "v5/hej-jonas", "v5/jonas-mig", "v5/b-jonas-gar"),
      om((S) => S.gjort.pekade === "stjarnan", "v5/hej-sassa", "v5/sassa-mig", "v5/b-sassa-gar"),
      om((S) => S.gjort.pekade === "elsa", "v5/hej-elsa", "v5/elsa-mig", "v5/b-elsa-gar"),
      om((S) => !pekadeKollega(S), "v5/hej-okand", "v5/b-okand-gar"),
      "v5/sam-dima", "v5/b-klockan", { val: [
        ["Skriv ut allt du har sålt", { sag: ["v5/b-skrivut"], e: { F: 3, E: -4, L: 2 } }],
        ["Städa skrivbordet", { sag: ["v5/b-stada"], e: { E: 4, F: -2 } }],
        ["Ring en kund", { sag: ["v5/b-ringa"], e: { F: 2, E: -2 } }],
      ] }, "v5/sam-gratit", "v5/sam-kvar", "v5/b-hej", "v5/hej-du", "v5/sam-du"] },
    "varsel-kvar": { fri: true, steg: ["v5/kvar-1", "v5/kvar-niklas", { om: (S) => kan(S, "makro"), da: ["v5/kvar-makro"], annars: ["v5/kvar-annars"] }, "v5/kvar-vetat", { val: [
      ["Vilka är det som går?", { sag: ["v5/du-vilka", "v5/kvar-vilka"], e: { E: -4 }, r: { pernilla: -1, stjarnan: 1 } }],
      ["Vem tar över deras jobb?", { sag: ["v5/du-derasjobb", "v5/kvar-derasjobb"], e: { F: 3, E: -5 } }],
      ["Tack", { sag: ["v5/du-tack", "v5/kvar-tack"], e: { F: 2, E: 2 }, r: { birgitta: -1 } }],
    ] }, "v5/kvar-se-ut", "v5/kvar-hur", "v5/kvar-hur-svar", { om: pekadeKollega, da: ["v5/b-kvar-namn"], annars: ["v5/b-kvar"] }] },
    "varsel-bort": { fri: true, steg: ["v5/bort-sitt", "v5/bort-omdomen", "v5/bort-ord", "v5/bort-poang", "v5/bort-applad", "v5/b-applad", "v5/bort-utvald", { val: [
      ["Vad spännande!", { sag: ["v5/du-spannande", "v5/bort-spannande"] }],
      ["Vad är det för något?", { sag: ["v5/du-vad-ar-det", "v5/bort-omstallning"] }],
    ] }, "v5/bort-framme", "v5/bort-avundsjuka", "v5/bort-skriv", { val: [
      ["Skriv under", { sag: ["v5/du-skriver", "v5/bort-skriver"], e: { K: 5000 }, f: { v5_bort: "skrev" } }],
      ["Läs den först", { sag: ["v5/du-laser", "v5/bort-laser"], e: { K: 24000 }, f: { v5_bort: "laste" } }],
      ["Ni sa att jag var högst i huset", { sag: ["v5/du-hogst", "v5/bort-hogst"], e: { K: 5000 }, f: { v5_bort: "fragade" } }],
    ] }, "v5/bort-hor-av", "v5/bort-sexton", "v5/bort-penna", "v5/b-bort"] },
    "v5-tartan": { steg: ["v5/b-tarta", "v5/tarta-text", "v5/tarta-hall", "v5/tarta-minut", "v5/tarta-elva", "v5/b-tarta-slut"] },

    "v6-tomma-stolar": { steg: ["v6/b-stolar",
      om((S) => arBorta(S, "vidar"), "v6/b-stol-vidar"), om((S) => arBorta(S, "jonas"), "v6/b-stol-jonas"),
      om((S) => arBorta(S, "stjarnan"), "v6/b-stol-sassa"), om((S) => arBorta(S, "elsa"), "v6/b-stol-elsa"),
      om((S) => !pekadeKollega(S), "v6/b-stol-okand"),
      "v6/pernilla-luftigt", "v6/pernilla-varvet", "v6/niklas-rattvist", "v6/niklas-loner", "v6/pernilla-loner", "v6/niklas-loner-2", "v6/pernilla-loner-2", "v6/b-loner", "v6/niklas-ringer", { val: [
        ["Svara", { sag: ["v6/du-svarar", "v6/kund-rost", "v6/du-ny-har", "v6/kund-ny"], e: { F: 4, E: -7 }, f: { v6_telefon: "svarade" } }],
        ["Koppla alla till Niklas", { sag: ["v6/du-koppla", "v6/niklas-koppla"], e: { E: 3, F: -1 }, r: { bastisen: -1 }, f: { v6_telefon: "niklas" } }],
        ["Låt det ringa", { sag: ["v6/du-later-ringa", "v6/b-later-ringa"], e: { E: 1, F: -3 }, f: { v6_telefon: "ringde" } }],
      ] }] },
    "v6-mackan": { om: (S) => !arBorta(S, "elsa"), steg: ["v6/elsa-macka", "v6/dima-lada", "v6/elsa-macka-2", { val: [
      ["Skicka hem kortet", { sag: ["v6/du-skicka", "v6/elsa-skicka"], e: { E: -3 }, r: { elsa: 1 } }],
      ["Töm lådan", { sag: ["v6/du-slang", "v6/elsa-slang"], e: { F: 1, E: -2 }, r: { elsa: -1 } }],
      ["Lämna det till Pernilla", { sag: ["v6/du-pernilla", "v6/elsa-pernilla"], e: { E: 1 }, r: { pernilla: 1 } }],
    ] }] },
    "v6-fonstret": { steg: ["v6/dima-fonster", "v6/niklas-fonster", "v6/dima-fonster-2"] },

    "v6-granskningen": { steg: ["v6/gr-1", "v6/gr-2",
      om((S) => S.gjort.kvitto === "betalt", "v6/gr-betalt"), { om: (S) => S.gjort.kvitto === "bluff", da: [{ om: (S) => S.gjort.v2_kvitto_erkant, da: ["v6/gr-erkant"], annars: ["v6/gr-bluff"] }] },
      om((S) => S.gjort.kvitto === "arligt", "v6/gr-arligt"), om((S) => !S.gjort.kvitto, "v6/gr-inget"),
      { om: (S) => S.gjort.v2_attest, da: ["v6/gr-attest"], annars: [om((S) => S.gjort.v2_arende, "v6/gr-arende")] },
      { om: (S) => arBorta(S, "jonas"), da: ["v6/gr-parm"], annars: ["v6/gr-jonas"] },
      "v6/gr-letar", { om: (S) => S.L >= 25, da: ["v6/gr-luft"], annars: ["v6/gr-ren"] }, om((S) => kan(S, "makro"), "v6/gr-justering"),
      om((S) => S.gjort.v2_faktura === "ladan", "v6/gr-ladan"), om((S) => S.gjort.v2_faktura === "rev", "v6/gr-rev"),
      om((S) => S.gjort.v1_mapp === "agare", "v6/gr-mapp"), om((S) => S.gjort.v1_mapp === "genomgangen", "v6/gr-mapp-leila"),
      "v6/gr-fraga",
      { om: (S) => S.gjort.skriftligt, da: [{ val: [grSann, grPutsad, grSkyllde, grLeila] }], annars: [{ val: [grSann, grPutsad, grSkyllde] }] },
      om((S) => !arBorta(S, "jonas"), "v6/gr-tolv", "v6/gr-bulle", "v6/gr-bulle-2", "v6/gr-bulle-3"),
      "v6/b-granskning"] },
    "v6-birgitta-hissen": { steg: ["v6/bir-gunnar", { val: [
      ["Allt", { sag: ["v6/du-allt", "v6/bir-allt"], e: { F: 1, L: -3 }, r: { birgitta: 1 } }],
      ["Det han frågade efter", { sag: ["v6/du-det-han", "v6/bir-det-han"], e: { E: -4 } }],
      ["Han borde prata med Niklas", { sag: ["v6/du-niklas", "v6/bir-niklas"], e: { F: -2, L: 2 }, r: { bastisen: -1, birgitta: -1 } }],
    ] }, "v6/bir-i-morgon"] },

    "v6-ledningsgruppen": { plats: "mote", steg: [{ om: (S) => S.titel >= 3, da: ["v6/led-med"], annars: ["v6/led-gast"] },
      "v6/led-frukt", "v6/led-fyrtio", "v6/led-tjugonio", "v6/led-ta-tva", "v6/led-forman", "v6/led-historia", "v6/led-inte",
      om((S) => S.gjort.v2_radet, "v6/led-radet", "v6/du-radet", "v6/led-radet-2"),
      "v6/led-modell", "v6/led-fjarde", "v6/led-notter", "v6/led-rosta", "v6/b-frukt",
      "v6/led-tva", "v6/led-overens", "v6/b-tva", "v6/led-siffran", { val: [
        ["Dima N. sköter den", { sag: ["v6/du-led-makro", "v6/led-makro", "v6/b-led-makro"], e: { F: 6, L: -2 }, r: { dimman: -2, vd: 1 }, f: { v6_siffran: "dima" } }],
        ["Det sköter systemet", { sag: ["v6/du-led-system", "v6/led-system", "v6/led-system-2"], e: { F: -2, L: 4 }, r: { birgitta: -1, dimman: 1 }, f: { v6_siffran: "systemet" } }],
        ["Nej", { sag: ["v6/du-led-nej", "v6/led-nej", "v6/b-led-nej"], e: { F: -3, L: -4, E: 3 }, r: { vd: 1, birgitta: 1 }, f: { v6_siffran: "nej" } }],
        ["Den växer fram tillsammans", { sag: ["v6/du-led-floskel", "v6/led-floskel"], e: { F: 4, L: 5 }, r: { marknad: 1, birgitta: -1 }, f: { v6_siffran: "tillsammans" } }],
      ] }, "v6/led-bananer", "v6/b-led-slut"] },
    "v6-dima-fragar": { steg: ["v6/dima-frukt", "v6/du-hur-visste", "v6/dima-vinter", "v6/dima-siffran", { val: [
      ["Är det det?", { sag: ["v6/du-ar-det", "v6/dima-nej"], e: { E: 4 }, r: { dimman: 1 } }],
      ["Kan du lära mig?", { sag: ["v6/du-lar-mig", "v6/dima-lar"], e: { E: -7, F: 1 }, r: { dimman: 1 }, kan: { makro: 1 } }],
      ["Skriv ner hur det går till", { sag: ["v6/du-skriv-ner", "v6/dima-skriv"], e: { E: -4 }, r: { dimman: -1 } }],
    ] }] },

    "v6-klockan-nio": { steg: ["v6/b-ko", "v6/ko-pernilla",
      om((S) => !arBorta(S, "elsa"), "v6/elsa-praktikant"),
      { om: (S) => S.gjort.niklas === "undergravde", da: ["v6/niklas-mejl"], annars: ["v6/niklas-bast"] },
      om((S) => !arBorta(S, "jonas"), "v6/jonas-minns"),
      om((S) => S.gjort.litade_vidar && !arBorta(S, "vidar"), "v6/vidar-press"),
      "v6/fanny-foto",
      { om: (S) => S.gjort.chefen === "svek", da: ["v6/chef-svek"], annars: ["v6/chef-hjalp"] },
      "v6/chef-ko", { val: [
        ["Säg som det är", { sag: ["v6/du-sanningen", "v6/chef-sanningen"], e: { F: -2, L: -5 }, r: { chef: 1 }, f: { v6_chefen: "sann" } }],
        ["Säg siffran", { sag: ["v6/du-siffran", "v6/chef-siffran"], e: { F: 3, L: 5 }, r: { chef: 1 }, f: { v6_chefen: "siffran" } }],
        ["Säg inget alls", { sag: ["v6/du-inget-alls", "v6/chef-inget-alls"], e: { E: -4 }, r: { chef: -1 }, f: { v6_chefen: "tyst" } }],
      ] }, "v6/b-ko-slut"] },
    "v6-nordvik": { plats: "telefon", namn: "Nordvik Industri", steg: [{ om: (S) => S.gjort.behov, da: ["v6/nord-behov"], annars: ["v6/nord-blad"] }, "v6/b-nord",
      om((S) => S.gjort.v5_nordvik, "v6/nord-storst"), "v6/nord-stammer", { val: [
      ["Allt stämmer", { sag: ["v6/du-nord-ja", "v6/nord-ja"], e: { F: 8, L: 12 }, f: { v6_nordvik: "allt" } }],
      ["Ungefär hälften", { sag: ["v6/du-nord-halften", "v6/nord-halften"], e: { F: 5, L: -10 }, f: { v6_nordvik: "halva" } }],
      ["Vad ska ni ha dem till?", { sag: ["v6/du-nord-anvanda", "v6/nord-anvanda"], e: { F: 2, L: -6, E: -6 }, f: { v6_nordvik: "fragade" } }],
    ] }, "v6/nord-kort"] },

    "v6-styrelsen": { plats: "mote", steg: ["v6/st-1", "v6/st-chef", "v6/st-chef-2", "v6/st-chef-3",
      om((S) => S.gjort.granskning === "sann", "v6/st-gr-sann"), om((S) => S.gjort.granskning === "skyllde", "v6/st-gr-skyllde"),
      om((S) => !["sann", "skyllde"].includes(S.gjort.granskning), "v6/st-gr-putsad"),
      om((S) => S.gjort.vdfraga === "sann", "v6/st-vd-sann"), om((S) => S.gjort.vdfraga === "floskel", "v6/st-vd-floskel"), om((S) => S.gjort.vdfraga === "lovade", "v6/st-vd-lovade"),
      om((S) => S.gjort.skip === "sann", "v6/st-skip-sann"), om((S) => S.gjort.skip === "lojal", "v6/st-skip-lojal"), om((S) => S.gjort.skip === "slug", "v6/st-skip-slug"),
      { om: (S) => S.L >= 25, da: ["v6/st-luft", "v6/b-st-fraga", { val: [
        ["Ja", { sag: ["v6/du-st-ja", "v6/st-ja"], e: { F: 6, L: 10, E: -6 }, f: { v6_styrelsen: "ja" } }],
        ["Inte hela", { sag: ["v6/du-st-inte-allt", "v6/st-inte-allt"], e: { F: -8, L: -18, E: 5 }, r: { birgitta: 2, chef: -1 }, f: { v6_styrelsen: "sann" } }],
        styrVi, styrBehov,
      ] }], annars: ["v6/st-ren", "v6/b-st-fraga", { val: [
        ["Jag kan visa hur den räknas fram", { sag: ["v6/du-st-visa", "v6/st-visa", om((S) => kan(S, "makro"), "v6/du-st-visa-2", "v6/st-visa-2", "v6/b-st-visa")], e: { F: 8, E: -8 }, r: { birgitta: 1, dimman: -1 }, f: { v6_styrelsen: "visade" } }],
        styrVi, styrBehov,
      ] }] },
      "v6/st-chef-4", "v6/st-slut", "v6/st-dorr", "v6/b-st-slut"] },
    "v6-korridoren": { steg: ["v6/dima-stol", "v6/dima-stol-2", { val: [
      ["Att de ska bestämma sig", { sag: ["v6/du-bestammer", "v6/dima-bestammer"], e: { E: -2 }, r: { dimman: 1 } }],
      ["Jag vet inte", { sag: ["v6/du-vet-inte", "v6/dima-vet-inte"], e: { E: 5 }, r: { dimman: 1 } }],
      ["Har du suttit här?", { sag: ["v6/du-har-du", "v6/dima-har"], e: { E: 4 }, r: { dimman: 1 } }],
    ] }, om((S) => S.gjort.v4_dima_rad && kan(S, "makro"), "v6/dima-trakiga"), "v6/b-dima-stol"] },

    "erbjudandet": { fri: true, plats: "telefon", namn: "Okänt nummer", steg: ["v6/erb-1", "v6/du-erb-vem", "v6/erb-2", "v6/erb-dima", om((S) => S.gjort.v1_konto === "oppet", "v6/erb-konto"), "v6/erb-konk", "v6/erb-3",
      { val: [["Hur är det där?", { sag: ["v6/du-erb-hur", "v6/erb-hur", { val: [erbJa, erbNej] }] }], erbJa, erbNej] }, "v6/b-erb"] },
    "eget": { fri: true, steg: [{ om: egetMedSassa, da: egetVal("stjarnan", "sassa"), annars: egetVal("elsa", "elsa") }] },
  });
}
Object.assign(MANUS, { "v6/elsa-macka-2": ["elsa", "Barnen har ritat på baksidan. Det står: till jobbet."] });

Object.assign(DAGPLAN, {
  21: { morgon: ["v5-framtidsresan"], mitt: ["v5-vidar-listan"], hr: true },
  22: { morgon: ["v5-intervjun"], mitt: ["v5-elsa-ritar"] },
  23: { morgon: ["v5-parmen"], mitt: ["v5-chefens-roll"], chef: true },
  24: { morgon: ["v5-lappen"], mitt: ["v5-inte-dig"], hr: true },
  25: { morgon: ["v5-samtalen"], kvall: ["v5-tartan"] },
  26: { morgon: ["v6-tomma-stolar"], mitt: ["v6-mackan", "v6-fonstret"], hr: true },
  27: { morgon: ["v6-granskningen"], mitt: ["v6-birgitta-hissen"] },
  28: { morgon: ["v6-ledningsgruppen"], mitt: ["v6-dima-fragar"], chef: true },
  29: { morgon: ["v6-klockan-nio"], mitt: ["v6-nordvik"], chef: true },
  30: { morgon: ["v6-styrelsen"], mitt: ["v6-korridoren"] },
});

// ---------- mejlen vecka 5 ----------
Object.assign(POST, {
  21: [
    { id: "v5-logga", fran: "Fanny, Marknad", amne: "Resan har fått en logga!", text: "Framtidsresan har fått en logga! Det är en båt. Någon tyckte att den såg full ut. Kan du skriva en rad om varför du längtar?", val: [
      { k: "Jag längtar efter att komma fram", s: "Jag längtar mest efter att komma fram.", e: { F: 2, L: 2 }, r: { marknad: 1 }, sen: [5, "v5-muggen"], efter: "Din rad trycktes på fyrtio muggar." },
      { k: "Kan det vara en buss i stället?", s: "Kan det inte vara en buss? En buss får man kliva av.", e: { F: -1, E: 2 }, r: { marknad: -1, stjarnan: 1 }, efter: "Fanny ritade in en buss. Den åker bredvid båten." },
      { k: "Jag står över den här gången", s: "Tack för att du frågar, men jag står över.", e: { F: -2, E: 1 }, efter: "Fanny skrev en rad åt dig. Den är väldigt fin." } ] },
    { id: "v5-aktier", fran: "Leila, Juridik", amne: "Dina personalaktier", text: "Det du hörde i morse är inte offentligt. Du har aktier genom jobbet. Du får inte sälja dem nu. Jag skriver det här för att ha skrivit det.", val: [
      { k: "Jag rör dem inte", s: "Jag rör dem inte. Tack för att du skrev.", e: { F: 1 }, r: { juridik: 1 }, efter: "Klockan ett blev nyheten offentlig. Klockan två räckte aktierna till en lunch." },
      { k: "Sälj dem före lunch", s: "Tack! Jag såg det här först nu.", e: { K: 9000, L: 7, E: -3 }, sen: [6, "v5-aktier-listan"], efter: "Du hann sälja. Banken önskade dig en fin dag." },
      { k: "Kan jag få reglerna skriftligt?", s: "Kan jag få det skriftligt, vad jag får göra och inte göra?", e: { E: -3 }, r: { juridik: 1 }, f: { skriftligt: 1 }, efter: "Leila skickade nio sidor och ett hjärta. Hjärtat är inte bindande." } ] },
    { id: "v5-vad-vet-du", fran: "Vidar", amne: "Vad vet du?", text: "Alla undrar vad du vet. Jag har sagt att du inte vet något. Stämmer det? Jag vill inte ha sagt något som inte stämmer.", val: [
      { k: "Det stämmer", s: "Det stämmer. Jag vet ingenting.", e: { F: -1, E: -2 }, r: { vidar: 1 }, efter: "Vidar tackade. Han lät lite besviken." },
      { k: "Jag vet mer än jag kan säga", s: "Jag vet nog lite mer än jag kan säga.", e: { F: 2, L: 4 }, sen: [2, "v5-vidar-vet"], efter: "Tre personer hämtade kaffe åt dig före lunch." },
      { k: "Vilka är det som undrar?", s: "Vilka är det som undrar?", e: { E: -3 }, efter: "Vidar svarade: Jag." } ] },
    { id: "v5-skrivaren", fran: "Tommy, IT", amne: "Kvarglömt i skrivaren", text: "Någon skrev ut ”Lista_slutlig_2” klockan 07.12 och hämtade den aldrig. Den ligger här hos mig. Jag har inte läst den. Vill du ha den?", val: [
      { k: "Ja. Jag kommer ner", s: "Jag kommer ner och hämtar den.", e: { E: -6, L: 2 }, f: { v5_lista: "laste" }, sen: [2, "v5-kameran"], efter: "Det var en lista över vilka som ska ha tårta på fredag. Du stod inte med." },
      { k: "Kör den i dokumentförstöraren", s: "Kör den i dokumentförstöraren. Vi har inte sett den.", e: { E: -2 }, r: { it: 1 }, f: { v5_lista: "tugg" }, efter: "Tommy svarade att den har varit trasig sedan i våras. Den heter Lennart." },
      { k: "Ge den till Pernilla", s: "Lämna den till Pernilla. Det är nog hennes.", e: { F: 2 }, r: { pernilla: 1, it: -1 }, f: { v5_lista: "hr" }, efter: "Pernilla tackade dig för att du inte hade läst den. Två gånger." } ] },
    { id: "v5-mamma-resa", fran: "Mamma", amne: "Resan", text: "Såg på nätet att ert bolag ska ut på en framtidsresa. Vad roligt! Ska ni flyga? Ta med något varmt, det är alltid kallt på planet.", val: [
      { k: "Ja mamma. Vi ska flyga", s: "Ja, det blir roligt! Jag tar med en tröja.", e: { E: -4, L: 1 }, r: { mamma: 1 }, efter: "Hon har berättat det för Berit. Berit undrar vart." },
      { k: "Det är inte en sådan resa", s: "Det är inte en riktig resa. Det är mer något på jobbet.", e: { E: 1 }, efter: "Hon svarade: Jaha. Ta med tröjan ändå." },
      { k: "Jag ringer i kväll", s: "Jag ringer i kväll och berättar!", e: { E: 2 }, efter: "Du ringde inte i kväll." } ] },
    { id: "v5-peppa", fran: "Niklas", amne: "Vad ska jag säga?", text: "Jag ska säga något peppande till teamet. Jag har skrivit: ”Det här drabbar inte alla.” Är det bra, eller ska jag säga vilka?", val: [
      { k: "Stryk ordet drabbar", s: "Bra början! Stryk bara ordet drabbar.", e: { F: 1, E: -2 }, r: { bastisen: 1 }, efter: "Niklas sa: ”Det här inte alla.” Flera tog det till sig." },
      { k: "Säg inget. Köp bullar", s: "Säg ingenting. Köp bullar.", e: { F: 1, E: 3 }, r: { bastisen: 1, stjarnan: 1 }, efter: "Bullarna gick åt. Folk undrade vad de betydde." },
      { k: "Perfekt. Kör!", s: "Det är perfekt. Ändra ingenting!", e: { E: 3, F: -2 }, r: { bastisen: -1, vidar: 1 }, efter: "Han sa det i högtalarsystemet. Han var mycket nöjd." } ] },
  ],
  22: [
    { id: "v5-tidsstudie", fran: "Adrian, konsult", amne: "Din tid, i sexminutersbitar", text: "Fyll i vad du gör, var sjätte minut, hela dagen. Skriv gärna inte ”fyller i det här” mer än fyra gånger. Det förstör min kurva.", val: [
      { k: "Fyll i precis som det är", s: "Här är min dag. Den ser ut så här på riktigt.", e: { F: -2, L: -3, E: -4 }, r: { konsult: 1 }, efter: "Det blev elva olika saker före lunch. Ingen av dem var ditt jobb." },
      { k: "Runda av uppåt", s: "Här är min dag! Mycket kundtid.", e: { F: 3, L: 4 }, sen: [2, "v5-tidsstudie-svar"], efter: "Adrian svarade att kurvan aldrig har varit så vacker." },
      { k: "Be Jonas fylla i den", s: "Jonas, kan du fylla i min? Du ser ju mig hela dagen.", e: { E: 5 }, r: { jonas: 1 }, sen: [2, "v5-jonas-tid"], efter: "Jonas flyttade sin stol, så att han såg bättre." } ] },
    { id: "v5-sassa-rad", fran: "Sassa", amne: "Ett råd", text: "Säg gärna vad det är bara du kan. Men skriv inte ner hur man gör. De frågar snällt. Det är så de frågar.", val: [
      { k: "Varför säger du det till mig?", s: "Tack. Varför säger du det till just mig?", e: { E: 2 }, r: { stjarnan: 1 }, efter: "Sassa svarade: För att ingen sa det till den förra." },
      { k: "Jag har redan skrivit ner det", s: "Jag skickade en beskrivning i morse. Den blev väldigt tydlig.", e: { F: 2, E: -5 }, r: { stjarnan: -1 }, efter: "Hon läste mejlet direkt. Sedan stängde hon sin dörr, mjukt." },
      { k: "Vad sa du själv?", s: "Vad svarade du själv?", e: { E: -1 }, r: { stjarnan: 1 }, efter: "Hon hade sagt att hon kan sälja. De bad henne utveckla." } ] },
    { id: "v5-dima-svar", fran: "Dima N.", amne: "Re: Intervju", text: "De frågade vad jag gör. Jag sa: samma som förra året. De bad att få förra årets svar. Det var samma.", bara: true },
    { id: "v5-kvitto-bluff", fran: "Gunnar, Ekonomi", amne: "Han som hade butiken", om: (S) => S.gjort.kvitto === "bluff" && !S.gjort.v2_kvitto_erkant, text: "Jag har hittat mannen som ägde butiken på ditt kvitto. Han är pensionär. Han minns inte att han sålde något i år. Men han blev glad att någon ringde.", val: [
      { k: "Han kanske har glömt det", s: "Han kanske har glömt det. Det var ju bara 12 kronor.", e: { F: 1, L: 6 }, r: { ekonomi: -1 }, sen: [4, "v5-butiksagaren"], efter: "Gunnar svarade: Då åker jag dit. Jag har semester att ta ut." },
      { k: "Jag skrev kvittot själv", s: "Jag skrev kvittot själv. Det riktiga finns inte.", e: { F: -4, L: -6, E: 4 }, r: { ekonomi: 2 }, f: { kvitto: "arligt" }, efter: "Det dröjde en timme. Sedan skrev han: Det var snyggt gjort." },
      { k: "Kan vi ta det efter resan?", s: "Kan vi ta det när allt det här har lugnat sig?", e: { E: 3, L: 2 }, efter: "Gunnar har lagt in en påminnelse. Den är årlig." } ] },
    { id: "v5-kvitto-betalt", fran: "Gunnar, Ekonomi", amne: "Ett överskott", om: (S) => S.gjort.kvitto === "betalt", text: "Dina 12 kronor går inte att bokföra. Vi har alltså 12 kronor för mycket. Ett underskott kan man förklara. Vad gör jag med ett överskott?", val: [
      { k: "Skicka tillbaka dem", s: "Skicka tillbaka dem till mig, så är vi kvitt.", e: { K: 12, F: -1 }, efter: "Du fick dina 12 kronor. De beskattades." },
      { k: "Lägg dem i fikakassan", s: "Lägg dem i fikakassan.", e: { F: 1, E: 1 }, r: { ekonomi: -1, stjarnan: 1 }, efter: "Fikakassan har nu ett eget kostnadsställe och en ansvarig. Det är du." },
      { k: "Kan de få ligga kvar?", s: "Kan de få ligga kvar? Någon behöver dem säkert en dag.", e: { L: 2 }, r: { ekonomi: 1 }, efter: "Gunnar öppnade ett konto för dem. Han hälsar på ibland." } ] },
    { id: "v5-kvitto-arligt", fran: "Gunnar, Ekonomi", amne: "Du har fått en egen kod", om: (S) => S.gjort.kvitto === "arligt" || S.gjort.v2_kvitto_erkant, text: "Det finns ingen bokföringskod för ärliga svar. Jag har aldrig behövt någon. Nu har jag skapat en. Den är uppkallad efter dig. Är det i sin ordning?", val: [
      { k: "Jag är hedrad", s: "Jag är hedrad. Hoppas att fler använder den.", e: { F: 1, E: 2 }, r: { ekonomi: 1 }, efter: "Koden syns i alla rapporter. Ingen vet vad du har gjort, bara att det var du." },
      { k: "Kan den heta något annat?", s: "Kan den heta något annat? Folk kan missförstå.", e: { E: -2 }, r: { ekonomi: -1 }, efter: "Den heter nu ”Avvikelse”, med ditt namn inom parentes." } ] },
    { id: "v5-intyget", fran: "Leila, Juridik", amne: "Vem skriver under?", text: "Intyget om att siffrorna stämmer ska vara underskrivet i dag. Niklas är på padel och har gett dig fullmakt. Fullmakten är inte underskriven.", val: [
      { k: "Jag skriver under", s: "Jag skriver under, så är det gjort.", e: { F: 4, L: 5 }, r: { bastisen: 1, juridik: -1 }, sen: [5, "v5-underskriften"], efter: "Niklas skickade en bild från banan. Tummen upp." },
      { k: "Skriv under med ett förbehåll", s: "Jag skriver under det jag själv har räknat på. Kan du formulera det?", e: { F: 1, L: -2, E: -5 }, r: { juridik: 1 }, f: { skriftligt: 1 }, efter: "Leila formulerade det. Förbehållet är längre än intyget." },
      { k: "Vi väntar på Niklas", s: "Vi får vänta på Niklas.", e: { F: -3, E: 2 }, r: { bastisen: -1, juridik: 1 }, efter: "Intyget blev sent. Någon skrev upp att det var ditt." } ] },
    { id: "v5-naturlig", fran: "Elsa", amne: "En fråga bara", text: "Vad betyder ”naturlig avgång”? Jag har hört det tre gånger vid kaffemaskinen i dag. De slutade prata när jag kom.", val: [
      { k: "Att någon slutar av sig själv", s: "Att någon slutar av sig själv, så att ingen behöver be om det.", e: { E: -1 }, r: { elsa: 1 }, efter: "Elsa svarade: Vet den personen om det?" },
      { k: "Fråga inte det högt just nu", s: "Fråga inte det högt just nu. Jag förklarar sedan.", e: { F: 1, E: -2 }, r: { elsa: -1 }, efter: "Hon frågade i stället Pernilla, lågt. Pernilla bokade ett möte." },
      { k: "Vilka var det som pratade?", s: "Bra fråga. Vilka var det som pratade?", e: { L: 2 }, r: { elsa: 1, vidar: -1 }, efter: "Du fick två namn och en ritning över var de stod." } ] },
  ],
  23: [
    { id: "v5-instruktion", fran: "Jonas", amne: "Hur menade du?", text: "Jag går igenom allt du har skrivit till mig. En gång skrev du: ”Fixa det bara.” Var det en instruktion eller en känsla? De har olika flikar.", val: [
      { k: "En känsla", s: "Det var nog mer en känsla.", e: { L: 3 }, efter: "Fliken med känslor är nu tjockast i pärmen." },
      { k: "En instruktion", s: "Det var en instruktion. Den var otydlig, och den var min.", e: { F: -3, L: -4 }, r: { jonas: 2 }, efter: "Jonas svarade: Vad skönt! Jag gjorde ju som du sa." },
      { k: "Hur uppfattade du det?", s: "Hur uppfattade du det själv?", e: { E: 1 }, r: { jonas: -1 }, efter: "Det tog Jonas fyra sidor att svara. Han hade tänkt på det länge." } ] },
    { id: "v5-skip-sann", fran: "Birgitta", amne: "Det du sa", om: (S) => S.gjort.skip === "sann", text: "Du sa något om din förra chef när vi sågs. Jag vill ha det på papper. Med ditt namn under. Du får till klockan tolv.", val: [
      { k: "Skriv ner det", s: "Här är det. Det är samma sak som jag sa då.", e: { F: 2, E: -5 }, r: { birgitta: 2, chef: -2 }, sen: [4, "v5-birgitta-papper"], efter: "Hon svarade: Mottaget. Det var längre än hennes vanliga svar." },
      { k: "Jag säger det hellre en gång till", s: "Jag säger det gärna igen. Men jag skriver det inte.", e: { F: -2, E: 1 }, r: { birgitta: -1 }, efter: "Hon ringde. Hon sa ingenting. Du sa det igen." },
      { k: "Jag minns inte riktigt hur jag sa", s: "Jag minns tyvärr inte exakt hur jag uttryckte mig.", e: { L: 4 }, r: { birgitta: -2, chef: 1 }, efter: "Birgitta mejlade tillbaka vad du sa. Ordagrant. Hon hade antecknat." } ] },
    { id: "v5-skip-lojal", fran: "Birgitta", amne: "Din förra chef", om: (S) => S.gjort.skip === "lojal", text: "Du sa att han var en utmärkt chef. Jag har frågat fem till. Ni är två som tycker det, och den andra är han. Vill du lägga till något?", val: [
      { k: "Jag står för det", s: "Jag står för det. Han var bra mot mig.", e: { F: -1 }, r: { birgitta: 1, chef: 1 }, efter: "Hon svarade: Bra mot dig. Hon hade strukit under dig." },
      { k: "Jag ville inte gå bakom hans rygg", s: "Jag ville inte gå bakom hans rygg. Det vill jag inte nu heller.", e: { F: 2, E: -2 }, r: { birgitta: 1 }, efter: "Hon svarade: Vi sitter alla bakom någons rygg." },
      { k: "Det fanns kanske mer att säga", s: "Det fanns nog mer att säga. Ska vi ses?", e: { L: 2 }, r: { birgitta: -1, chef: -1 }, efter: "Ni sågs i fyra minuter. Hon undrade varför du inte sa det då." } ] },
    { id: "v5-skip-slug", fran: "Birgitta", amne: "Ditt smarta svar", om: (S) => S.gjort.skip === "slug", text: "Jag har läst mina anteckningar från när vi sågs. Du svarade väldigt smart på min fråga. Vad var det du sa?", val: [
      { k: "Jag undvek frågan", s: "Jag undvek frågan. Det var därför det lät så bra.", e: { F: 3, L: -4 }, r: { birgitta: 2 }, efter: "Hon svarade med en punkt. Det var en vänlig punkt." },
      { k: "Att det finns två sidor", s: "Jag sa att det finns två sidor av saken.", e: { F: -2, L: 2 }, r: { birgitta: -1 }, efter: "Hon bad om den andra sidan. Du har till fredag." } ] },
    { id: "v5-referens", fran: "Chefen", amne: "Referens", text: "Superstjärna! Jag söker en ny tjänst i huset. De vill höra någon som har jobbat nära mig. Jag sa att du gråter av tacksamhet. Ungefär.", val: [
      { k: "Skriv en varm referens", s: "Jag skriver gärna. Du har betytt mycket för oss alla.", e: { F: 1, L: 4 }, r: { chef: 2, birgitta: -1 }, sen: [3, "v5-referens-svar"], efter: "Du skrev att han lämnar avtryck. Det är inte osant." },
      { k: "Skriv bara det som är sant", s: "Så här skrev jag: Han var ofta på plats. Alla visste när han kom.", e: { E: -4 }, r: { chef: -1, birgitta: 1 }, sen: [3, "v5-referens-svar"], efter: "Det blev två meningar. Du skrev om dem nitton gånger." },
      { k: "Fråga hellre Niklas", s: "Jag tror att Niklas känner dig bättre än jag.", e: { E: 2 }, r: { chef: -2 }, efter: "Han svarade: Vem är det här?" } ] },
    { id: "v5-brorson", fran: "Mamma", amne: "Berits brorson", text: "Berit har en brorson också. Han är så duktig. Jag sa att du bestämmer det mesta där. Kan han få komma på intervju?", val: [
      { k: "Han kan höra av sig till mig", s: "Säg att han kan höra av sig till mig.", e: { E: -3, L: 1 }, r: { mamma: 1 }, sen: [1, "v5-berit-skjorta"], efter: "Hon skickade ett hjärta, och hans skonummer. Oklart varför." },
      { k: "Det är inget bra läge just nu", s: "Det är inget bra läge just nu, mamma.", e: { E: 1 }, efter: "Hon frågade om det är något som har hänt. Du skrev: nej då." } ] },
    { id: "v5-betyg", fran: "Pernilla, HR", amne: "Sätt betyg på dig själv!", text: "Sätt ett betyg på dig själv, från ett till fem! Sätter du fem får du motivera det. Sätter du ett så hjälper vi dig att hitta något annat!", val: [
      { k: "Fem", s: "Fem. Och jag motiverar det gärna.", e: { F: 3, L: 4 }, r: { stjarnan: -1 }, sen: [5, "v5-femman"], efter: "Pernilla svarade: Härligt! Då vet vi vem vi ska fråga." },
      { k: "Tre", s: "Tre. Jag är bra på en del och lär mig resten.", e: { F: -1, L: -2 }, efter: "Medelvärdet i huset är fyra och en halv. Du drog ner det." },
      { k: "Vad satte de andra?", s: "Vad brukar folk sätta?", e: { E: -1 }, r: { pernilla: -1 }, efter: "Det är hemligt. Men hon skrev att du skulle bli förvånad." } ] },
    { id: "v5-vidar-namnde", fran: "Vidar", amne: "Jag råkade nämna det", om: (S) => S.gjort.litade_vidar, text: "Adrian frågade hur du har det. Jag berättade det du sa till mig den där gången. Han blev så tagen att han skrev ner det.", val: [
      { k: "Vad exakt sa du?", s: "Vad exakt sa du till honom?", e: { F: -3, E: -5 }, efter: "Du fick det i punktform. Det var mer än du hade berättat." },
      { k: "Jag pratar med Adrian själv", s: "Tack. Jag tar det med Adrian själv.", e: { F: -1, E: -6 }, r: { vidar: -1, konsult: 1 }, efter: "Adrian förstod precis. Han frågade om han fick behålla det ändå." },
      { k: "Du menade väl", s: "Jag vet att du menade väl.", e: { F: -4, E: 1 }, r: { vidar: 1 }, efter: "Han svarade: Det gör jag alltid. Det är det som är så jobbigt." } ] },
    { id: "v5-vidar-svar", fran: "Vidar", amne: "Du är svår att prata om", om: (S) => !S.gjort.litade_vidar, text: "Adrian frågade om dig. Jag hade ingenting att berätta. Det blev en konstig tystnad. Kan du inte ge mig något litet?", val: [
      { k: "Säg att jag jobbar mycket", s: "Säg att jag jobbar mycket.", e: { F: 1, L: 2 }, r: { vidar: 1 }, efter: "Det blev: verkar slutkörd. Men med värme." },
      { k: "Säg att du inte vet", s: "Säg som det är. Du vet inte.", e: { E: 2 }, r: { vidar: -1 }, efter: "Vidar har aldrig sagt det förut. Han behövde öva." } ] },
  ],
  24: [
    { id: "v5-hur-du-halsar", fran: "Sassa", amne: "I morse", om: (S) => S.gjort.pekade && !["ingen", "sjalv"].includes(S.gjort.pekade), text: "Du skrev ett namn i morse. Jag tänker inte fråga vilket. Jag ser det på hur du hälsar.", val: [
      { k: "Det var inte ditt", s: "Det var inte ditt namn.", e: { E: -3, L: 2 }, efter: "Hon svarade: Jag frågade inte." },
      { k: "Jag hälsar alltid så här", s: "Jag hälsar alltid så här.", e: { E: -4 }, r: { stjarnan: -1 }, efter: "Du gick förbi henne två gånger efter lunch. Båda gångerna kändes fel." },
      { k: "Jag ångrar det", s: "Jag ångrar det redan.", e: { E: 3, F: -1 }, r: { stjarnan: 1 }, efter: "Hon svarade: Det gör alla. Det finns ingen lapp för det." } ] },
    { id: "v5-sassa-inget-namn", fran: "Sassa", amne: "I morse", om: (S) => ["ingen", "sjalv"].includes(S.gjort.pekade), text: "Jag hörde vad du gjorde med din lapp. Det var fint. Det var också dumt. Vet du vilket det var mest?", val: [
      { k: "Dumt", s: "Dumt, tror jag.", e: { E: 2 }, r: { stjarnan: 1 }, efter: "Hon svarade: Bra. De som svarar fint brukar inte klara sig." },
      { k: "Vad skrev du själv?", s: "Vad skrev du på din?", e: { E: -2 }, efter: "Hon hade skrivit: Fredagsmötet." } ] },
    { id: "v5-en-for-mycket", fran: "Jonas", amne: "Lapparna stämmer inte", text: "Jag har räknat lapparna. Det är en för mycket. Någon har alltså svarat två gånger! Vill du att jag undersöker det?", val: [
      { k: "Ja, gör det", s: "Ja. Det måste gå rätt till.", e: { F: 1, E: -3 }, r: { jonas: 1 }, sen: [1, "v5-handstilen"], efter: "Jonas har lånat ett förstoringsglas av Gunnar." },
      { k: "Låt det vara, Jonas", s: "Låt det vara. För din egen skull.", e: { E: -2 }, r: { jonas: -1 }, efter: "Han svarade: Tack! Vem är det jag ska akta mig för?" },
      { k: "Säg det till Pernilla", s: "Det där ska nog Pernilla få veta.", e: { F: 1, L: 1 }, r: { pernilla: -1 }, efter: "Pernilla tackade Jonas varmt. Sedan bad hon att få lapparna." } ] },
    { id: "v5-britt", fran: "Britt, Grindtorps Grus", amne: "Er enkät", text: "Vi har haft er sedan 2019. Det är dyrt och ingen här gillar det. Vi är kvar för att det är så krångligt att säga upp. Ska jag skriva det i enkäten?", val: [
      { k: "Ja. Skriv precis så", s: "Ja, skriv precis så. Någon här behöver läsa det.", e: { F: -4, L: -5, E: 2 }, r: { birgitta: 1 }, sen: [3, "v5-britt-igen"], efter: "Du fick veckans lägsta betyg. Det var också det enda." },
      { k: "Kan det vänta till nästa vecka?", s: "Kan du vänta till nästa vecka? Det är lite känsligt just nu.", e: { F: 2, L: 4 }, efter: "Hon svarade: Det är alltid lite känsligt hos er." },
      { k: "Vad hade ni velat ha?", s: "Vad hade ni velat ha i stället?", e: { F: 2, E: -5 }, sen: [3, "v5-britt-igen"], efter: "Hon skrev tre rader. Du läste dem flera gånger. De var så korta." } ] },
    { id: "v5-protokoll", fran: "Leila, Juridik", amne: "Vad står i protokollet?", text: "Du var på mötet i måndags. Ska det stå varsel eller resa i protokollet? Det ena är sant och det andra är beslutat. Jag behöver ett svar från någon som var där.", val: [
      { k: "Varsel", s: "Varsel. Det var det som sades.", e: { F: -4, L: -4 }, r: { juridik: 1, stjarnan: 1, pernilla: -1 }, sen: [4, "v5-protokollet"], efter: "Leila svarade: Tack. Nu har du skrivit det till mig, och jag har det kvar." },
      { k: "Resa", s: "Resa. Det var så det presenterades.", e: { F: 3, L: 4 }, r: { pernilla: 1, juridik: -1 }, efter: "Protokollet justerades. Alla är överens om att de var någon annanstans." },
      { k: "Skriv vem som sa vad", s: "Skriv vem som sa vad. Då behöver ingen välja.", e: { F: 1, E: -2 }, r: { juridik: 1, bastisen: -1 }, sen: [4, "v5-protokollet"], efter: "Det blev en sida om Niklas och en rad om resten." } ] },
    { id: "v5-rankning-bra", fran: "Niklas", amne: "Jag ska rangordna er", om: (S) => S.gjort.niklas !== "undergravde", text: "Jag ska rangordna teamet till i morgon. Du är etta. Resten får du göra, för jag känner dem för väl.", val: [
      { k: "Jag gör det", s: "Skicka listan, så gör jag det.", e: { F: 4, E: -7 }, r: { bastisen: 1, stjarnan: -1, vidar: -1 }, efter: "Du gjorde det. Niklas la till: enligt uppgift från dig." },
      { k: "Sätt alla på samma plats", s: "Sätt alla på samma plats. Det är så ett team ser ut.", e: { F: -2, E: 2 }, r: { stjarnan: 1, jonas: 1 }, efter: "Niklas satte alla på första plats. Modellen fick startas om." },
      { k: "Det måste du göra själv", s: "Det måste nog du göra. Du är chef.", e: { E: 1 }, r: { bastisen: -1 }, efter: "Han svarade: Just det. Han lät överraskad." } ] },
    { id: "v5-rankning-dalig", fran: "Niklas", amne: "Jag ska rangordna er", om: (S) => S.gjort.niklas === "undergravde", text: "Jag ska rangordna teamet till i morgon. Någon har skrivit till Birgitta att jag inte klarar sådant. Var skulle du sätta den personen?", val: [
      { k: "Högt upp. Det var ju ärligt", s: "Högt upp. Den personen är i alla fall ärlig.", e: { F: -2, L: -2 }, r: { bastisen: 1 }, efter: "Niklas tänkte länge. Sedan flyttade han upp dig en plats." },
      { k: "Vem kan det ha varit?", s: "Oj. Vem kan det ha varit?", e: { L: 4, E: -3 }, r: { bastisen: -1 }, efter: "Han svarade: Jag tänkte att du kanske visste. Med en glad gubbe." },
      { k: "Det var jag", s: "Det var jag. Jag borde ha sagt det till dig först.", e: { F: -4, E: 4 }, r: { bastisen: 2 }, f: { v5_erkande: 1 }, efter: "Han svarade: Jaha. Tack. Ska vi äta lunch? Han menade det." } ] },
    { id: "v5-pa-linjen", fran: "Adrian, konsult", amne: "Du ligger på linjen", text: "Du hamnade precis mellan två rutor. Det är ovanligt. Vill du luta åt ”Potential” eller åt ”Kostnad med potential”?", val: [
      { k: "Potential", s: "Potential, tack.", e: { F: 2, L: 2 }, efter: "Adrian flyttade pricken en millimeter. Det tog en förmiddag att fakturera." },
      { k: "Kostnad. Det är i alla fall en siffra", s: "Kostnad. Då vet vi i alla fall vad det handlar om.", e: { F: -2, L: -3 }, r: { ekonomi: 1, konsult: 1 }, efter: "Han hade aldrig fått det svaret. Gunnar har bett om en kopia." },
      { k: "Vilken ruta ligger du i?", s: "Vilken ruta ligger du själv i?", e: { E: 3 }, r: { konsult: -1 }, efter: "Han svarade efter två timmar. Han hade räknat på det." } ] },
    { id: "v5-frivilligt", fran: "Pernilla, HR", amne: "Ett erbjudande, helt frivilligt!", text: "Vill du gå vidare på egen hand? I dag får du 45 000 kronor för det! I morgon får du ingenting. Ingen press alls!", val: [
      { k: "Får jag fundera?", s: "Tack! Får jag fundera till i morgon?", e: { F: -4, E: 2 }, sen: [1, "v5-funderade"], efter: "Pernilla svarade: Så klart! Hon skrev upp att du funderar." },
      { k: "Nej tack, jag trivs här", s: "Nej tack! Jag trivs så bra här.", e: { F: 2, E: -3, L: 1 }, r: { pernilla: 1 }, efter: "Hon svarade: Vad modigt!" },
      { k: "Skicka det gärna skriftligt", s: "Kan du skicka villkoren skriftligt? Jag visar dem för Leila.", e: { F: -2 }, r: { juridik: 1, pernilla: -1 }, f: { skriftligt: 1 }, efter: "Erbjudandet drogs tillbaka. Det hade aldrig funnits, skrev hon glatt." } ] },
  ],
  25: [
    { id: "v5-nitton-konton", fran: "Tommy, IT", amne: "Klockan fem", text: "Jag ska stänga nitton konton klockan fem. Jag får inte säga vilka. Men spara det du är rädd om. Jag skickar det här till alla.", val: [
      { k: "Spara allt på ett usb-minne", s: "Tack för tipset!", e: { L: 3, E: 2 }, sen: [4, "v5-usb"], efter: "Du tog med dig fyra tusen filer. De flesta heter ”kopia”." },
      { k: "Skickar du det verkligen till alla?", s: "Skickar du det verkligen till alla?", e: { E: -5 }, r: { it: 1 }, efter: "Han svarade: Ja. Sedan svarade han: Nästan." },
      { k: "Hur har du det själv?", s: "Det låter tungt. Hur har du det själv?", e: { E: 1 }, r: { it: 2 }, efter: "Han skrev att ingen brukar fråga. Sedan skrev han vad klockan var." } ] },
    { id: "v5-avskedskortet", fran: "Pernilla, HR", amne: "Skriv en rad på kortet!", text: "Vi skickar runt ett avskedskort! Skriv något fint och personligt. Vi vet inte vem det är till än, så håll det öppet!", val: [
      { k: "Tack för allt", s: "Tack för allt! Du kommer att bli saknad.", e: { F: 1, E: -2 }, efter: "Fjorton personer hade redan skrivit samma sak." },
      { k: "Hör av dig. Jag menar det", s: "Hör av dig. Jag menar det. Här är mitt privata nummer.", e: { E: -3 }, r: { stjarnan: 1, vidar: 1, jonas: 1 }, efter: "Pernilla strök numret. Av omtanke om dig." },
      { k: "Skriv bara ditt namn", s: "Jag har skrivit mitt namn.", e: { L: -1, E: 1 }, efter: "Ditt namn stod ensamt längst upp. Det såg ut som att kortet var till dig." } ] },
    { id: "v5-tredje-gangen", fran: "Birgitta", amne: "Ditt namn", text: "Ditt namn har kommit upp två gånger i förmiddags. Ge mig en enda mening som jag kan säga den tredje gången.", val: [
      { k: "Säg vad jag har sålt", s: "Säg vad jag har sålt. Det som är betalt.", e: { F: 2, L: -3 }, r: { birgitta: 1 }, sen: [1, "v5-tredje-svar"], efter: "Hon svarade: Det är en kort mening. Det är bra." },
      { k: "Säg vad som stannar om jag går", s: "Säg vad som stannar om jag går. Fråga Dima N. om du är osäker.", e: { F: 3, E: -4 }, r: { dimman: -1 }, sen: [1, "v5-tredje-svar"], efter: "Birgitta gick förbi Dimas plats. Hon stannade." },
      { k: "Säg att jag inte bad om det här", s: "Säg att jag inte har bett dig säga något.", e: { E: 4, F: -2 }, r: { birgitta: 1 }, sen: [1, "v5-tredje-svar"], efter: "Hon svarade inte. Hon svarar sällan när hon gillar något." } ] },
    { id: "v5-mamma-samtal", fran: "Mamma", amne: "I dag är det väl samtal?", text: "Du skrev att alla har samtal i dag. Är det löneförhandling? Glöm inte att säga vad du är bra på. Du är så dålig på det.", val: [
      { k: "Ja, något sådant", s: "Ja, ungefär. Jag ska försöka.", e: { E: -3 }, r: { mamma: 1 }, efter: "Hon skickade en lista. Du är snäll, noggrann och bra på att diska." },
      { k: "Vad är jag bra på?", s: "Vad är jag bra på då?", e: { E: 5 }, r: { mamma: 1 }, efter: "Hon ringde i stället för att svara. Du lät det ringa. Hon talade in tre minuter." } ] },
    { id: "v5-lunch", fran: "Dima N.", amne: "Lunch", text: "Jag går nu. Man kan inte ropa upp någon som äter soppa. Det finns en stol till.", val: [
      { k: "Jag kommer", s: "Jag kommer.", e: { E: 5, F: -2 }, r: { dimman: 1 }, efter: "Ni åt soppa i en timme. När ni kom tillbaka var kön kortare." },
      { k: "Jag vågar inte", s: "Jag vågar nog inte. De kan ropa när som helst.", e: { F: 1, E: -4 }, efter: "Dima svarade: Det är det de räknar med." } ] },
  ],
});

// ---------- mejlen vecka 6 ----------
Object.assign(POST, {
  26: [
    { id: "v6-fran-vidar", fran: "Vidar", amne: "Det är jag", om: (S) => S.gjort.pekade === "vidar", text: "Hej. Det här är min privata adress. Jag har förstått att det var mitt namn du skrev. Ingen har sagt det. Det är så tyst här, så man hinner tänka.", val: [
      { k: "Förlåt", s: "Förlåt, Vidar.", e: { E: -5 }, r: { vidar: 2 }, efter: "Han svarade: Det är ingen fara. Vad pratar de om i dag?" },
      { k: "Vem har sagt det?", s: "Vem har sagt det?", e: { E: -2, L: 3 }, r: { vidar: -1 }, efter: "Han svarade: Du. Nyss." } ],
      tyst: { e: { E: -4 }, efter: "Du svarade inte. Han skrev: Jag förstår precis." } },
    { id: "v6-fran-jonas", fran: "Jonas", amne: "Tack för allt!", om: (S) => S.gjort.pekade === "jonas", text: "Hej! Pernilla sa att någon hade skrivit mitt namn. Jag kände igen handstilen. Tack för att du tänkte på mig! Pärmen står på hyllan. Ring när som helst.", val: [
      { k: "Förlåt, Jonas", s: "Det var inte så det var menat. Förlåt.", e: { E: -6 }, r: { jonas: 2 }, efter: "Han svarade: Ingen fara! Det finns en flik för ursäkter. Den är tom så länge." },
      { k: "Tack för pärmen", s: "Tack för pärmen. Ha det så bra!", e: { E: -3, L: 2 }, efter: "Han skickade innehållsförteckningen. Du är kapitel fyra till nitton." } ] },
    { id: "v6-fran-sassa", fran: "Sassa", amne: "Hälsning", om: (S) => S.gjort.pekade === "stjarnan", text: "Nio bolag har ringt sedan i fredags. Jag tänkte att du ville veta det. Mina kunder har också ringt. De undrar vem du är.", val: [
      { k: "Jag borde inte ha skrivit ditt namn", s: "Jag borde inte ha skrivit ditt namn. Jag vet det.", e: { E: -5 }, r: { stjarnan: 2 }, efter: "Hon svarade: Du skrev det som skulle fungera. Det gjorde det." },
      { k: "Vad ska jag säga till kunderna?", s: "Vad vill du att jag säger till kunderna?", e: { F: 1, E: -3 }, efter: "Hon svarade: Sanningen. Börja med Hagby. De tål den." } ] },
    { id: "v6-fran-elsa", fran: "Elsa", amne: "En sista fråga", om: (S) => S.gjort.pekade === "elsa", text: "Jag frågade Pernilla varför. Hon sa att någon hade skrivit mitt namn. Jag kände bara fem personer där. Får jag fråga vem?", val: [
      { k: "Det var jag", s: "Det var jag. Du gjorde inget fel.", e: { E: -8, L: -2 }, r: { elsa: 3 }, efter: "Hon svarade: Tack. Då kan jag sluta räkna." },
      { k: "Det får jag inte säga", s: "Det får jag tyvärr inte säga.", e: { E: -4, L: 3 }, r: { elsa: -1 }, efter: "Hon svarade: Okej. Då är det en kvar." } ] },
    { id: "v6-fran-dima", fran: "Dima N.", amne: "Lappen", om: (S) => S.gjort.pekade === "dimman", text: "Någon skrev mitt namn. De kom och frågade hur det stavas. Jag sa att jag inte visste. Då gick de.", val: [
      { k: "Det var jag. Förlåt", s: "Det var jag. Förlåt.", e: { E: 2 }, r: { dimman: 2 }, efter: "Dima svarade: Det var rätt stavat. Det brukar det inte vara." },
      { k: "Konstigt", s: "Vad konstigt.", e: { L: 2 }, r: { dimman: -1 }, efter: "Dima svarade: Ja. På en gul lapp." } ] },
    { id: "v6-fran-niklas", fran: "Niklas", amne: "Mitt namn på en lapp", om: (S) => S.gjort.pekade === "bastisen", text: "Jag hittade mitt namn på en gul lapp hos Adrian. Jag tror att det är en närvarolista. Du stod inte med, så jag skrev dit dig.", val: [
      { k: "Tack, Niklas", s: "Tack, vad omtänksamt.", e: { E: -4, L: 2 }, r: { bastisen: 1 }, efter: "Adrian har nu två namn. Han hälsar att det blev tydligare." },
      { k: "Det var ingen närvarolista", s: "Det var ingen närvarolista. Det var jag som skrev den.", e: { F: -3, E: 3 }, r: { bastisen: 1 }, efter: "Det blev tyst i en timme. Sedan: Men jag var ju närvarande." } ] },
    { id: "v6-fran-sjalv", fran: "Pernilla, HR", amne: "Du skrev ditt eget namn!", om: (S) => S.gjort.pekade === "sjalv", text: "Du var den enda som skrev sitt eget namn! Vi blev så rörda. Vi har pratat om det hela helgen. Därför har du fått två jobb till!", val: [
      { k: "Tack. Vilka är det?", s: "Tack! Vilka två är det?", e: { F: 3, E: -7 }, r: { pernilla: 1 }, efter: "Hon visste inte. Men de var jätteviktiga för någon." },
      { k: "Jag menade det faktiskt", s: "Jag menade det faktiskt.", e: { F: -3, E: 3 }, r: { birgitta: 1 }, efter: "Hon svarade: Åh, vad fint. Sedan bytte hon ämnesrad." } ] },
    { id: "v6-fran-tom", fran: "Adrian, konsult", amne: "Din tomma lapp", om: (S) => S.gjort.pekade === "ingen", text: "Du lämnade lappen tom. Då valde modellen åt dig. Personen heter Ann-Marie. Hon undrar om det var något hon gjorde.", val: [
      { k: "Ge mig hennes nummer", s: "Ge mig hennes nummer. Jag ringer henne.", e: { E: -5, F: -1 }, r: { stjarnan: 1 }, efter: "Hon blev glad att någon ringde. Hon förklarade hur lönerna fungerar." },
      { k: "Det var inte mitt val", s: "Det var inte jag som valde. Det var poängen.", e: { E: -3 }, r: { konsult: -1 }, efter: "Han svarade: Det är alltid någons val. Det är därför man köper en modell." } ] },
    { id: "v6-vi-ar-kvar", fran: "Fanny, Marknad", amne: "Kampanj: Vi är kvar!", text: "Vi gör en kampanj om oss som är kvar! Kan du stå framför de tomma stolarna och skratta? Vi suddar bort stolarna sedan. Eller skrattet.", val: [
      { k: "Jag ställer upp", s: "Så klart! När?", e: { F: 2, L: 3, E: -3 }, r: { marknad: 1 }, sen: [2, "v6-bilden"], efter: "Du skrattade i fyrtio minuter. Det blev bäst när du slutade." },
      { k: "Bara om stolarna är kvar", s: "Bara om stolarna får vara kvar på bilden.", e: { F: -2, E: 2 }, r: { stjarnan: 1, marknad: -1 }, efter: "Fanny funderade. Hon tyckte att det blev lite mycket stolar." } ] },
    { id: "v6-okant-jobb", fran: "Niklas", amne: "Dina nya jobb", text: "Du har fått tre jobb till. Två är löner och nycklar. Det tredje vet ingen vad det var, bara att hon gjorde det varje dag. Kan du börja med det?", val: [
      { k: "Jag tar reda på vad det var", s: "Jag tar reda på vad hon gjorde.", e: { F: 2, E: -7 }, sen: [3, "v6-okant-svar"], efter: "Du frågade fyra personer. Alla sa att hon var så trevlig." },
      { k: "Vi ser vad som slutar fungera", s: "Vi väntar och ser vad som slutar fungera.", e: { E: 3, F: -1 }, sen: [3, "v6-okant-svar"], efter: "Niklas gillade det. Det var så han själv fick jobbet, tror han." },
      { k: "Jag gör det redan", s: "Det gör jag redan. Det är lugnt.", e: { F: 3, L: 5 }, r: { bastisen: 1 }, sen: [3, "v6-okant-svar"], efter: "Niklas bockade av det. Han frågade hur det brukar gå." } ] },
    { id: "v6-kaffet", fran: "Gunnar, Ekonomi", amne: "Kaffet", text: "Vi är nitton färre men dricker lika mycket kaffe. Jag har räknat på det i helgen. Vem är det som dricker för två?", val: [
      { k: "Alla", s: "Alla. Alla jobbar för två.", e: { F: 1, E: 2 }, r: { ekonomi: 1, stjarnan: 1 }, efter: "Han svarade: Då stämmer det. Han lät nästan ledsen." },
      { k: "Jag", s: "Det är nog jag.", e: { E: -2 }, r: { ekonomi: 1 }, efter: "Du har fått en egen rad i budgeten. Den heter ”Kaffe, personligt”." } ] },
    { id: "v6-facket", fran: "Facket", amne: "Vi söker en ny ordförande", text: "Er representant förhandlade om varslet. Hon förhandlade bra. Hon var nummer sju på listan. Vill du ta över efter henne?", val: [
      { k: "Ja, jag tar det", s: "Ja. Någon måste.", e: { F: -4, E: -5 }, r: { stjarnan: 1, jonas: 1, pernilla: -1 }, f: { v6_facket: 1 }, sen: [2, "v6-facket-svar"], efter: "Du är vald. Det fanns en kandidat och en röst." },
      { k: "Fråga Dima N.", s: "Fråga Dima N. Dima har varit här längst.", e: { E: 1 }, r: { dimman: -1 }, efter: "Dima svarade att det redan är Dima. Det hade ingen antecknat." },
      { k: "Det är inte rätt läge för mig", s: "Tack för att ni tänkte på mig. Det är inte rätt läge.", e: { F: 1, E: -2 }, efter: "De svarade: Det sa hon också, första gången." } ] },
    { id: "v6-mamma-ledsen", fran: "Mamma", amne: "Berit såg i tidningen", text: "Berit såg i tidningen att de har sagt upp folk hos er. Jag sa att du är kvar, för du är duktig. Har det blivit tyst på jobbet?", val: [
      { k: "Ja. Det har blivit tyst", s: "Ja. Det har blivit väldigt tyst.", e: { E: 5 }, r: { mamma: 1 }, efter: "Hon skrev att det var så på pappas jobb också. De som blev kvar viskade." },
      { k: "Det är ingen fara", s: "Det är ingen fara! Det är bara mer att göra.", e: { E: -3 }, efter: "Hon svarade: Jaha. Bra. Ät något." } ] },
  ],
  27: [
    { id: "v6-roda-lappen", fran: "Jonas", amne: "Sju gula och en röd", om: (S) => !arBorta(S, "jonas"), text: "Gunnar har lämnat tillbaka pärmen. Han har satt in sju gula lappar och en röd. Den röda sitter hos dig. Vill du veta var?", val: [
      { k: "Ja, var sitter den?", s: "Ja. Var sitter den?", e: { E: -5 }, r: { jonas: 1 }, efter: "Den satt vid ett tack. Du hade tackat Jonas för något som aldrig hände." },
      { k: "Nej. Låt den sitta", s: "Nej. Låt den sitta där den sitter.", e: { E: -2, L: -1 }, efter: "Jonas svarade: Klokt! Den gick ändå inte att få loss." },
      { k: "Kan du flytta den till Niklas?", s: "Kan den ha hamnat fel? Kanske hör den hemma hos Niklas.", e: { L: 4 }, r: { jonas: -1, bastisen: -1 }, efter: "Jonas skrev upp frågan. Nu sitter det två röda lappar." } ] },
    { id: "v6-leila-ja", fran: "Leila, Juridik", amne: "Du är tråkig", om: (S) => S.gjort.skriftligt, text: "Du bad mig om något skriftligt, i god tid. Vet du hur ovanligt det är? Du är den tråkigaste personen i huset. Det är min högsta utmärkelse.", val: [
      { k: "Får jag det skriftligt?", s: "Får jag det skriftligt?", e: { E: 4, L: -3 }, r: { juridik: 1 }, efter: "Du fick ett diplom. Det gäller med reservation." },
      { k: "Säg det till Gunnar", s: "Säg gärna det till Gunnar också.", e: { F: 3, L: -4 }, r: { ekonomi: 1 }, efter: "De åt lunch ihop. De skrattade åt en paragraf." } ] },
    { id: "v6-leila-nej", fran: "Leila, Juridik", amne: "Frågade du mig?", om: (S) => !S.gjort.skriftligt, text: "Gunnar undrar om du någonsin bad mig om råd. Jag har letat. Jag kan inte skriva något med ett gammalt datum. Så be mig inte om det. Snälla.", val: [
      { k: "Nej. Jag borde ha frågat", s: "Nej, jag frågade aldrig. Jag borde ha gjort det.", e: { F: -4, L: -5 }, r: { juridik: 1, ekonomi: 1 }, efter: "Hon svarade: Det säger alla som hamnar här. Kaffe?" },
      { k: "Vi talades väl vid i korridoren?", s: "Vi talades väl vid i korridoren? Lite kort?", e: { L: 5, F: 1 }, r: { juridik: -2 }, efter: "Hon svarade: Jag har aldrig stått i en korridor." } ] },
    { id: "v6-nojd-kund", fran: "Fanny, Marknad", amne: "Han vill träffa kunden!", om: (S) => S.L >= 25, text: "Gunnar ringde om vår nöjda kund på hemsidan. Han vill träffa honom! Jag sa att du ordnar det. Har kunden tid på torsdag?", val: [
      { k: "Kunden är tyvärr upptagen", s: "Kunden är tyvärr väldigt upptagen den här veckan.", e: { L: 5, F: 1 }, sen: [2, "v6-kunden-pa-bild"], efter: "Fanny svarade: Typiskt nöjda kunder!" },
      { k: "Det finns ingen kund. Ta ner bilden", s: "Det finns ingen kund, Fanny. Ta ner bilden.", e: { F: -4, L: -6, E: 3 }, r: { marknad: -1, ekonomi: 1 }, efter: "Hon frågade vem som är på bilden. Sedan kom hon på det. Det är hennes kusin." } ] },
    { id: "v6-madeleine-lovade", fran: "Madeleine, vd", amne: "Ditt löfte", om: (S) => S.gjort.vdfraga === "lovade", text: "Du lovade mig något på månadsmötet. Jag skrev det på ett litet kort. Jag tar med det till styrelsen på fredag, om det inte är …", val: [
      { k: "Det blir klart", s: "Det blir klart till fredag.", e: { F: 3, L: 6, E: -5 }, r: { vd: 1 }, efter: "Hon svarade: Vad bra. Då säger jag att det redan är …" },
      { k: "Jag lovade för mycket", s: "Jag lovade för mycket. Hälften går att få.", e: { F: -4, L: -6 }, r: { vd: 1, birgitta: 1 }, efter: "Hon svarade: Tack. Jag får väl vika kortet." } ] },
    { id: "v6-madeleine-sann", fran: "Madeleine, vd", amne: "Det du sa", om: (S) => S.gjort.vdfraga === "sann", text: "Du sa något obekvämt på månadsmötet. Jag har inte sovit så bra sedan dess. Skulle du kunna säga det igen, i morgon, när de andra …", val: [
      { k: "Ja", s: "Ja. Ordagrant.", e: { F: 2, E: -5 }, r: { vd: 2, birgitta: 1, pernilla: -1 }, efter: "Hon tackade. Hon skrev inte att hon tänker hålla med." },
      { k: "Det är bättre om du säger det", s: "Det blir starkare om det kommer från dig.", e: { F: -1, E: 3 }, r: { vd: -1 }, efter: "Hon svarade: Ja, det är ju det som är …" } ] },
    { id: "v6-madeleine-floskel", fran: "Madeleine, vd", amne: "Det där fina du sa", om: (S) => !["lovade", "sann"].includes(S.gjort.vdfraga), text: "Du sa något så fint på månadsmötet. Jag försökte säga det till min man i går. Han frågade vad det betydde, och då kom jag inte …", val: [
      { k: "Det betyder egentligen ingenting", s: "Ärligt talat betyder det ingenting.", e: { F: -3, L: -5, E: 3 }, r: { vd: 1 }, efter: "Hon svarade: Vad skönt. Jag trodde att det var jag." },
      { k: "Att vi gör det tillsammans", s: "Att vi gör det tillsammans.", e: { F: 2, L: 3 }, efter: "Hon tackade och bad att få det på ett kort." } ] },
    { id: "v6-vem-godkande", fran: "Niklas", amne: "Vem godkände den?", text: "Gunnar undrar vem som godkände siffran förra månaden. Det var jag. Kan vi säga att det var jag, fast på ett sätt där det var du?", val: [
      { k: "Ja, jag tar det", s: "Jag tar det.", e: { F: -4, L: 4 }, r: { bastisen: 2 }, efter: "Niklas svarade: Du är bäst. Det ska jag säga till alla utom Gunnar." },
      { k: "Säg att det var du", s: "Säg att det var du. Och att du litade på den du fick den av.", e: { F: 1 }, r: { bastisen: -1 }, efter: "Han sa precis så. Sedan pekade han på dig, för att vara tydlig." },
      { k: "Vi säger att vi båda missade det", s: "Vi säger att vi båda missade det. Det är sant.", e: { F: -2, L: -3 }, r: { bastisen: 1, ekonomi: 1 }, efter: "Gunnar tackade. Två namn fick plats i samma ruta." } ] },
    { id: "v6-loggen", fran: "Tommy, IT", amne: "Loggen", text: "Gunnar har bett om loggen. Där står allt alla har öppnat, och när. Jag lämnar den klockan fyra. Är det något du vill säga till mig före det?", val: [
      { k: "Nej. Lämna den", s: "Nej. Lämna den som den är.", e: { F: -2, L: -5 }, r: { it: 1, ekonomi: 1 }, efter: "Han svarade: Bra. Jag ville bara höra hur du lät." },
      { k: "Hur mycket syns?", s: "Hur mycket syns egentligen?", e: { E: -5 }, efter: "Han skickade ett smakprov. Du hade öppnat samma fil 41 gånger på en natt." },
      { k: "Kan den bli försenad?", s: "Kan den bli lite försenad?", e: { L: 5 }, r: { it: -2 }, efter: "Frågan hamnade i loggen. Klockan 13.07." } ] },
    { id: "v6-elsa-larde", fran: "Elsa", amne: "Gunnar intervjuade mig", om: (S) => !arBorta(S, "elsa") && S.gjort.elsa !== "utnyttjade", text: "Gunnar frågade vem som har lärt mig att räkna så noga. Jag sa att det var du. Han sa: ”Jaså.” Var det bra?", val: [
      { k: "Det var bra", s: "Det var bra, Elsa. Tack.", e: { F: 3, E: 3 }, r: { elsa: 1 }, efter: "Gunnar har räknat om dina siffror en gång mindre än de andras." },
      { k: "Hur sa han det?", s: "Hur sa han det? Vilket tonfall?", e: { E: -5 }, efter: "Hon spelade in det åt dig, tre varianter. Du har lyssnat på alla." } ] },
    { id: "v6-elsa-gjorde", fran: "Elsa", amne: "Gunnar intervjuade mig", om: (S) => !arBorta(S, "elsa") && S.gjort.elsa === "utnyttjade", text: "Gunnar frågade vem som har gjort dina rapporter de senaste veckorna. Jag sa att det var jag. Han blev så glad. Var det dumt?", val: [
      { k: "Nej. Det var ju du", s: "Nej. Det var ju du. Jag borde ha sagt det själv.", e: { F: -4, L: -4 }, r: { elsa: 2, ekonomi: 1 }, efter: "Gunnar skrev in hennes namn på elva rapporter. Med bläck." },
      { k: "Vi gjorde dem väl tillsammans?", s: "Vi gjorde dem väl tillsammans, på ett sätt?", e: { F: 1, L: 5 }, r: { elsa: -2 }, efter: "Hon svarade: På vilket sätt?" } ] },
  ],
  28: [
    { id: "v6-mamma-finns", fran: "Mamma", amne: "I natt", text: "Du ringde i natt men la på. Du behöver inte bli något för min skull. Jag har redan berättat för alla att du finns.", val: [
      { k: "Ring upp", s: "Jag ringer nu.", e: { E: 5, F: -3 }, r: { mamma: 2 }, efter: "Ni pratade i en timme. Du missade ett möte. Det handlade om nästa möte." },
      { k: "Skriv att du kom åt knappen", s: "Jag kom bara åt knappen, mamma!", e: { E: -6 }, efter: "Hon svarade: Jaha. Kom åt den igen någon gång." } ],
      tyst: { e: { E: -5 }, efter: "Du skulle svara när det blev lugnare." } },
    { id: "v6-andra-vagen", fran: "Vidar", amne: "Vad sa de?", om: (S) => !arBorta(S, "vidar"), text: "Du var ju hos ledningen. Vad pratade de om? Alla är livrädda för en andra omgång. Jag har lovat att du berättar.", val: [
      { k: "Fruktkorgen", s: "Fruktkorgen. Jag lovar. De pratade om fruktkorgen.", e: { E: 1, F: -1 }, sen: [1, "v6-fruktkorgen"], efter: "Ingen trodde på dig. Alla undrar vad ”fruktkorgen” är för kod." },
      { k: "Det får jag inte säga", s: "Det får jag inte säga.", e: { F: 1, E: -3 }, r: { stjarnan: -1 }, efter: "Inom en timme hade fyra personer städat ur sina lådor." },
      { k: "Det kommer en omgång till", s: "Det kommer en omgång till. Säg det försiktigt.", e: { F: -4, E: 3 }, r: { vidar: 1, stjarnan: 1, pernilla: -2 }, efter: "Han sa det försiktigt. Till alla." } ] },
    { id: "v6-chef-hjalpte", fran: "Chefen", amne: "Jag glömmer aldrig en tjänst", om: (S) => S.gjort.chefen === "hjalpte", text: "Du ställde upp för mig. Jag glömmer aldrig sådant. Jag äter lunch med två ur styrelsen i dag och tänker nämna dig. Vad heter du?", val: [
      { k: "Säg vad du heter", s: "Här är mitt namn. Det stavas som det låter.", e: { F: 4, L: 3 }, r: { chef: 1 }, efter: "Han nämnde ett namn. Det liknade ditt." },
      { k: "Nämn Dima N. i stället", s: "Nämn Dima N. i stället. Det är Dima som håller igång siffrorna.", e: { F: -1, E: 3 }, r: { dimman: -1, birgitta: 1 }, efter: "De frågade vem det är. Han sa: En av mina bästa." } ] },
    { id: "v6-chef-svek", fran: "Chefen", amne: "Jag bär inte på något", om: (S) => S.gjort.chefen === "svek", text: "Du hjälpte mig inte när jag bad dig. Jag bär inte på det. Jag har däremot skrivit ner det. Vill du läsa innan styrelsen gör det?", val: [
      { k: "Ja, skicka det", s: "Ja tack, skicka det.", e: { E: -6 }, efter: "Det var elva sidor. Du heter ”personen” genom hela texten." },
      { k: "Låt dem läsa", s: "Låt dem läsa. Jag gjorde det jag trodde var rätt.", e: { F: -4, E: 4 }, r: { chef: -1, birgitta: 1 }, efter: "Birgitta har rättat stavningen och skickat det vidare." },
      { k: "Ska vi äta lunch?", s: "Ska vi inte äta lunch i stället?", e: { K: -640, L: 3, F: 1 }, r: { chef: 2 }, efter: "Ni åt en lång lunch. Han grät lite, åt en historia om sig själv." } ] },
    { id: "v6-forskottet", fran: "Gunnar, Ekonomi", amne: "Den verkliga delen", om: (S) => S.gjort.v2_forskott === 1 || S.gjort.v2_forskott === "obetalt", text: "Du fick förskott på provisionen för Nordvik. Affären finns inte. Förskottet finns. Det är alltså den enda delen av affären som är verklig. Vad gör vi med den?", val: [
      { k: "Jag betalar tillbaka", s: "Jag betalar tillbaka. I dag.", e: { K: -936, L: -5 }, r: { ekonomi: 1 }, f: { v2_forskott: "ater" }, efter: "Han skrev ett kvitto. På riktigt papper. Han såg stolt ut." },
      { k: "Dra det från nästa provision", s: "Dra det från nästa provision.", e: { L: 3, E: 1 }, r: { ekonomi: -1 }, efter: "Han svarade: Från nästa verkliga, eller från nästa?" } ] },
    { id: "v6-namnbonus", fran: "Gunnar, Ekonomi", amne: "Din del av besparingen", om: pekadeKollega, text: "De som bidrog med ett namn får del av besparingen. Din del är 8 000 kronor. Det är inte jag som har hittat på det. Vilket konto ska jag använda?", val: [
      { k: "Mitt", s: "Samma konto som lönen, tack.", e: { K: 8000, E: -6 }, r: { ekonomi: -1, stjarnan: -1 }, f: { v6_bonus: "tog" }, sen: [2, "v6-bonusraden"], efter: "Pengarna kom direkt. Det brukar ta tre veckor." },
      { k: "Skicka dem till den jag skrev upp", s: "Skicka dem till den vars namn jag skrev. Säg inte från vem.", e: { E: 3 }, r: { ekonomi: 1 }, f: { v6_bonus: "gav" }, sen: [2, "v6-bonusraden"], efter: "Han gjorde det. I meddelandet stod ditt fullständiga namn. Det finns regler." },
      { k: "Jag vill inte ha dem", s: "Jag vill inte ha dem.", e: { F: -2, E: 1, K: -40 }, r: { pernilla: -1, ekonomi: 1 }, f: { v6_bonus: "avstod" }, efter: "Skatten på det du inte tog emot blev fyrtio kronor." } ] },
    { id: "v6-tolv-aktier", fran: "Leila, Juridik", amne: "Tolv aktier", text: "Någon med ditt efternamn köpte tolv aktier i bolaget i går. Mitt i en tyst period. Säg att det finns en rolig förklaring. Jag samlar på dem.", val: [
      { k: "Det är min mamma. Hon är stolt", s: "Det är min mamma. Hon vet ingenting. Hon är bara stolt.", e: { L: -3, E: -2 }, r: { juridik: 1 }, sen: [2, "v6-mammas-aktier"], efter: "Leila svarade att stolthet inte räknas som insiderinformation. Hon har kollat." },
      { k: "Det är ett vanligt namn", s: "Det är ett rätt vanligt namn.", e: { L: 5, F: 1 }, r: { juridik: -1 }, sen: [2, "v6-mammas-aktier"], efter: "Hon svarade: Ni är fyra i landet. Jag har ringt de andra två." } ] },
    { id: "v6-elsa-moter", fran: "Elsa", amne: "Mitt första möte", om: (S) => !arBorta(S, "elsa"), text: "Jag ska hålla i mitt första möte i morgon. Alla har redan bestämt sig för något som är fel. Ska jag säga det, eller är det bara så möten är?", val: [
      { k: "Säg det", s: "Säg det. En gång, lugnt. Sedan är du tyst.", e: { F: -1, E: 2 }, r: { elsa: 2 }, efter: "Hon sa det. Det blev tyst. Sedan sa Niklas samma sak och fick beröm." },
      { k: "Säg det till en person före mötet", s: "Säg det till den viktigaste personen före mötet. Låt den säga det.", e: { F: 2 }, r: { elsa: 1 }, efter: "Det fungerade. Hon frågade varför det kändes konstigt." },
      { k: "Det är bara så möten är", s: "Det är bara så möten är. Du vänjer dig.", e: { E: -4 }, r: { elsa: -1 }, efter: "Hon svarade: När vande du dig? Du försökte komma på det." } ] },
    { id: "v6-frukten-sekretess", fran: "Birgitta", amne: "Mötet", text: "Det du hörde i dag stannar i rummet. Jag menar inte nästa omgång. Den vet alla redan om. Jag menar bananerna.", bara: true },
  ],
  29: [
    { id: "v6-huset-saljs", fran: "Hyresvärden", amne: "Jag säljer huset", text: "Jag säljer huset. Köparen frågade om hyresgästerna har trygga jobb. Jag sa att du sitter säkert. Gör du det? Jag måste svara före fem.", val: [
      { k: "Ja, jag sitter säkert", s: "Ja, jag sitter säkert.", e: { L: 3, E: -4 }, efter: "Han svarade: Bra. Det sa hon under dig också, i förra veckan." },
      { k: "Fråga mig i morgon kväll", s: "Kan du fråga mig i morgon kväll?", e: { E: 2, K: -800 }, efter: "Han förstod. Han höjde depositionen, för säkerhets skull." } ] },
    { id: "v6-niklas-hostar", fran: "Niklas", amne: "Om jag hostar", text: "Jag ska visa teamets siffra för styrelsen i morgon. Jag förstår den inte. Om jag börjar hosta, kan du ta över då?", val: [
      { k: "Hosta du, så tar jag den", s: "Hosta, så tar jag den.", e: { F: 4, L: 2, E: -4 }, r: { bastisen: 1 }, efter: "Han har börjat öva. Tre personer har bett honom gå hem." },
      { k: "Kom hit, så förklarar jag", s: "Kom hit, så går vi igenom den.", e: { E: -7, F: 1 }, r: { bastisen: 2 }, kan: { rapport: 1 }, efter: "Det tog två timmar. Efteråt förstod du den själv." },
      { k: "Säg att du inte förstår den", s: "Säg att du inte förstår den. Det gör ingen annan heller.", e: { F: -1, E: 2 }, r: { bastisen: -1, birgitta: 1 }, efter: "Han skrev upp det på handen, under priset på en licens." } ] },
    { id: "v6-kvittot-hittat", fran: "Gunnar, Ekonomi", amne: "Kvittot på 12 kronor", text: "Jag har hittat kvittot. Det låg i min egen plånbok. Det var min bulle. Jag har jobbat här i tjugotvå år. Vad gör man nu?", val: [
      { k: "Ingenting. Det stannar mellan oss", s: "Ingenting. Det stannar mellan oss.", e: { L: 3, E: 2 }, r: { ekonomi: 2 }, f: { v6_bullen: "tyst" }, sen: [1, "v6-gunnar-bullen"], efter: "Han svarade: Tack. Nu vet jag hur det känns." },
      { k: "Skriv en rättelse", s: "Skriv en rättelse. Det är så du brukar säga.", e: { F: 3, L: -4 }, r: { ekonomi: 1 }, f: { v6_bullen: "rattelse" }, sen: [1, "v6-gunnar-bullen"], efter: "Han skrev den för hand. Den blev fyra sidor. Han lät lättad." },
      { k: "Bjud mig på en", s: "Bjud mig på en bulle, så är vi klara.", e: { E: 5 }, r: { ekonomi: 2 }, f: { v6_bullen: "bjod" }, sen: [1, "v6-gunnar-bullen"], efter: "De kostar 32 kronor nu. Han sparade kvittot." } ] },
    { id: "v6-sassa-kallad", fran: "Sassa", amne: "Jag är kallad i morgon", om: (S) => !arBorta(S, "stjarnan"), text: "Styrelsen vill höra mig i morgon. De undrar om det går att lita på dina siffror. Jag kommer att svara. Vill du säga något till mig först?", val: [
      { k: "Säg som det är", s: "Säg som det är. Jag säger inte emot.", e: { F: -2, L: -6, E: 2 }, r: { stjarnan: 2 }, efter: "Hon svarade: Det hade jag gjort ändå. Men nu går det lättare." },
      { k: "Vad tänker du säga?", s: "Vad tänker du säga?", e: { E: -6 }, efter: "Hon skickade en siffra. Den var lägre än din och högre än du trodde." },
      { k: "Kan du säga att du inte vet?", s: "Skulle du kunna säga att du inte vet?", e: { L: 5 }, r: { stjarnan: -2 }, efter: "Hon svarade: Jag har vetat i elva år. Det är hela problemet." } ] },
    { id: "v6-efter-mig", fran: "Madeleine, vd", amne: "En tanke, inför i morgon", text: "Styrelsen kommer att fråga vem som ska ta över efter mig. Jag visste inte att jag skulle … Men nu har de frågat. Har du något förslag?", val: [
      { k: "Birgitta", s: "Birgitta. Hon gör det redan.", e: { F: 1 }, r: { birgitta: 2, vd: 1 }, efter: "Hon svarade: Ja. Henne är jag också rädd för." },
      { k: "Den som kan svara på din fråga", s: "Den som kan förklara hur siffran räknas fram.", e: { F: 4, E: -4 }, r: { vd: 1, dimman: 1 }, efter: "Hon läste det flera gånger. Systemet visar sådant." },
      { k: "Hur känns det för dig?", s: "Hur känns det för dig?", e: { E: 2 }, r: { vd: 2 }, efter: "Det kom inget svar. Sent på kvällen kom det: Tack för att du …" } ] },
    { id: "v6-tva-pressmeddelanden", fran: "Fanny, Marknad", amne: "Två texter om dig", text: "Jag har skrivit två pressmeddelanden om dig till i morgon! Ett glatt och ett tacksamt. Vilket ska jag putsa på först?", val: [
      { k: "Det glada", s: "Börja med det glada!", e: { F: 2, L: 4 }, r: { marknad: 1 }, sen: [1, "v6-pressen"], efter: "Hon svarade: Vad roligt! Jag hade chansat på det andra." },
      { k: "Får jag läsa det tacksamma?", s: "Får jag läsa det tacksamma?", e: { E: -6 }, sen: [1, "v6-pressen"], efter: "Det var mycket vackert. Det var skrivet i dåtid och daterat i tisdags." },
      { k: "Vänta tills något har hänt", s: "Skriv inget förrän något har hänt. Skriv sedan det.", e: { F: -1, L: -4 }, r: { marknad: -1 }, sen: [1, "v6-pressen"], efter: "Hon frågade om det är ett format." } ] },
    { id: "v6-en-sida", fran: "Elsa", amne: "En sida om dig", om: (S) => !arBorta(S, "elsa"), text: "Pernilla bad mig skriva ner allt du gör. Hon sa inte varför. Det blev en sida. Är det lite eller mycket?", val: [
      { k: "Får jag läsa den?", s: "Får jag läsa den först?", e: { E: -4 }, r: { elsa: 1 }, sen: [1, "v6-sidan"], efter: "Allt stämde. Längst ner stod det: svarar när man frågar." },
      { k: "Jag berättar om det som inte syns", s: "Skriv till det som inte syns också. Jag berättar.", e: { F: 2, E: -6 }, r: { elsa: 1 }, sen: [1, "v6-sidan"], efter: "Det blev fyra sidor. Hon sa att hon inte hade haft en aning." },
      { k: "Skriv att det inte går att beskriva", s: "Skriv att det inte riktigt går att beskriva.", e: { L: 4, F: 1 }, r: { elsa: -1 }, sen: [1, "v6-sidan"], efter: "Hon skrev det. Pernilla har lagt in det som en kompetens." } ] },
  ],
  30: [
    { id: "v6-tio-ord", fran: "Pernilla, HR", amne: "En ny på måndag!", text: "På måndag börjar någon ny! Kan du skriva en hälsning? Högst tio ord. Berätta gärna hur det är att jobba här, på ett positivt sätt!", val: [
      { k: "Alla är väldigt varma här", s: "Välkommen! Alla är väldigt varma här.", e: { F: 2, E: -2 }, r: { pernilla: 1 }, f: { v6_halsning: "varma" }, efter: "Pernilla tryckte det på ett kort. Det fanns redan ett likadant." },
      { k: "Spaken på stolen sitter längst bak", s: "Spaken på stolen sitter längst bak. Den går trögt.", e: { E: 4 }, r: { dimman: 1 }, f: { v6_halsning: "spaken" }, efter: "Pernilla tyckte att det var lite kort, men vackert." },
      { k: "Fråga kunderna vad de behöver", s: "Fråga kunderna vad de behöver. Ingen annan gör det.", e: { F: 1, L: -3 }, r: { stjarnan: 1, birgitta: 1 }, f: { v6_halsning: "behover" }, efter: "Pernilla strök den andra meningen." } ] },
    { id: "v6-ett-ord", fran: "Birgitta", amne: "Ett ord", text: "De frågar mig om du går att lita på. Svara mig med ett ord.", val: [
      { k: "Ja", s: "Ja.", e: { F: 2, L: 3 }, efter: "Birgitta skrev ner något. Det var längre än ett ord." },
      { k: "Nej", s: "Nej.", e: { F: -4, L: -6 }, r: { birgitta: 2 }, efter: "Hon gick in igen. Man hörde någon skratta. Kanske var det hon." },
      { k: "Numera", s: "Numera.", e: { F: 1, L: -3 }, r: { birgitta: 1 }, efter: "Det dröjde en minut. Sedan skrev hon: Bra ord." } ] },
    { id: "v6-bokslut", fran: "Gunnar, Ekonomi", amne: "Innan jag trycker på knappen", text: "Klockan tre stänger jag böckerna. Efter det går ingenting att ändra. Då är det sant. Vill du ändra något?", val: [
      { k: "Ja. Ta bort det som inte finns", s: "Ja. Ta bort det som inte finns.", e: { F: -4, L: -6, E: 4 }, r: { ekonomi: 2 }, f: { v6_bokslut: "rattade" }, efter: "Han satt kvar en stund. Sedan tryckte han på knappen, väldigt försiktigt." },
      { k: "Nej. Stäng", s: "Nej. Stäng böckerna.", e: { F: 2, L: 4 }, f: { v6_bokslut: "stangde" }, efter: "Klockan 15.00 blev allting sant." },
      { k: "Vad skulle du ha ändrat?", s: "Vad hade du ändrat, om du var jag?", e: { E: -3 }, r: { ekonomi: 1 }, efter: "Han svarade: Jag hade frågat det i vecka ett." } ] },
    { id: "v6-mamma-middag", fran: "Mamma", amne: "I kväll", text: "Jag har lagat för mycket mat. Det är inget särskilt. Kom som du är. Du behöver inte berätta hur det gick.", val: [
      { k: "Jag kommer", s: "Jag kommer.", e: { E: 5 }, r: { mamma: 1 }, f: { v6_middag: 1 }, efter: "Hon svarade: Bra. Det finns en tröja här om du fryser." },
      { k: "Jag kommer om jag hinner", s: "Jag kommer om jag hinner!", e: { E: -3, F: 1 }, efter: "Hon svarade: Den går att värma." } ] },
    { id: "v6-dima-dag", fran: "Dima N.", amne: "I dag", text: "I dag är det femton år sedan jag började. Eller i går. Det finns tårta kvar i frysen. Nitton bitar. Niklas har glömt dem.", bara: true },
  ],
});

// ---------- det som kommer tillbaka ----------
Object.assign(SENARE, {
  "v5-muggen": { fran: "Fanny, Marknad", amne: "Muggar!", text: "Det blev nitton muggar över med ditt citat på. Vi kan inte slänga dem, för det står Framtid. Vill du ha dem?", val: [
    { k: "Jag tar dem", s: "Jag tar dem. Allihop.", e: { E: -2 }, r: { marknad: 1 }, efter: "De står på ditt skrivbord. Folk går en omväg." },
    { k: "Skicka dem till dem som slutade", s: "Skicka dem till dem som fick gå. De var ju deras.", e: { F: -2, E: -3 }, r: { marknad: 1, stjarnan: -1 }, efter: "Nitton personer fick en mugg där det står att du längtar efter att komma fram." } ] },
  "v5-aktier-listan": { fran: "Leila, Juridik", amne: "En kort lista", text: "Jag har en lista över dem som sålde aktier förra måndagen, innan nyheten kom ut. Den är en rad lång. Du kan den utantill.", val: [
    { k: "Det var jag. Vad gör jag nu?", s: "Det var jag. Vad gör jag nu?", e: { F: -4, L: -6, K: -9000 }, r: { juridik: 1 }, efter: "Du betalade tillbaka allt. Leila skrev: Bra. Och aldrig mer. Och med reservation." },
    { k: "Jag såg ditt mejl för sent", s: "Jag såg tyvärr ditt mejl först efteråt.", e: { L: 6, E: -5 }, r: { juridik: -2, it: -1 }, efter: "Tommy har skickat klockslaget när du öppnade det. Han bad om ursäkt." } ] },
  "v5-vidar-vet": { fran: "Vidar", amne: "Det har blivit lite större", text: "Jag råkade säga att du vet mer än du säger. Nu tror folk att det är du som har skrivit listan. Jag försökte rätta till det. Det hjälpte inte.", val: [
    { k: "Säg att jag ville låta viktig", s: "Säg att jag bara ville låta viktig.", e: { F: -4, L: -4 }, r: { stjarnan: 1 }, efter: "Det trodde alla på direkt. Det sved mer än du hade räknat med." },
    { k: "Låt dem tro det", s: "Låt dem tro det.", e: { F: 3, L: 5, E: -4 }, r: { stjarnan: -1, jonas: -1, elsa: -1 }, efter: "Folk håller upp dörren för dig. Ingen går in samtidigt." } ] },
  "v5-kameran": { fran: "Tommy, IT", amne: "Kameran i skrivarrummet", text: "Pernilla undrar vem som hämtade listan. Kameran visar dig i elva minuter. Fyra av dem läser du. Vad vill du att jag svarar?", val: [
    { k: "Säg att det var jag", s: "Säg som det är. Det var jag.", e: { F: -3, L: -3 }, r: { it: 1 }, efter: "Pernilla kom förbi med en bit av fredagens tårta, i förväg. Det kändes inte bättre." },
    { k: "Kan kameran ha varit trasig?", s: "Kan kameran ha varit trasig?", e: { L: 5 }, r: { it: -1 }, efter: "Tommy anmälde kameran som trasig. Nu är den det." } ] },
  "v5-tidsstudie-svar": { fran: "Adrian, konsult", amne: "Trettioen timmar", text: "Enligt din tidsstudie jobbar du trettioen timmar om dygnet. Jag har visat det för ledningen. De undrar varför inte alla gör det.", val: [
    { k: "Jag skrev fel", s: "Jag skrev fel. Det är nio.", e: { F: -4, L: -4 }, r: { konsult: 1 }, efter: "Han rättade det. Ledningen saknar redan trettioettan." },
    { k: "Det handlar om att prioritera", s: "Det handlar om att prioritera.", e: { F: 3, L: 6 }, r: { stjarnan: -1 }, efter: "Du ska hålla en kurs i det. Den är på sju timmar, på kvällen." } ] },
  "v5-jonas-tid": { fran: "Jonas", amne: "Din dag är klar!", text: "Jag har fyllt i din tid! Sex minuter över nio: tittar ut. Tolv över nio: tittar på mig. Arton över: frågar om jag skriver. Ska jag skicka den?", val: [
    { k: "Skicka den", s: "Skicka den. Den stämmer ju.", e: { F: -4, L: -5, E: 2 }, r: { jonas: 1, konsult: 1 }, efter: "Adrian har aldrig fått en så ärlig kurva. Den går rakt fram." },
    { k: "Kan du skriva kundtid på några?", s: "Kan du skriva kundtid på några av dem?", e: { F: 1, L: 4 }, r: { jonas: -1 }, efter: "Han skrev: Tjugofyra över nio: ber mig skriva kundtid." } ] },
  "v5-underskriften": { fran: "Leila, Juridik", amne: "Din underskrift", text: "Minns du intyget du skrev under åt Niklas? Det är originalet nu. Alla andra har skrivit ”enligt intyg”. Det är du som är intyget.", val: [
    { k: "Jag vill ta tillbaka det", s: "Jag vill ta tillbaka det.", e: { F: -4, L: -6 }, r: { juridik: 1, bastisen: -1 }, efter: "Det gick. Det krävdes bara en ny underskrift, och en hel eftermiddag." },
    { k: "Jag står för siffrorna", s: "Jag står för det jag skrev under.", e: { F: 3, L: 6 }, efter: "Hon svarade: Vackert. Säg inte det till någon med skrivblock." } ] },
  "v5-butiksagaren": { fran: "Gunnar, Ekonomi", amne: "Jag har varit där", text: "Jag åkte hem till mannen som hade butiken. Han bjöd på kaffe. Han har sparat alla sina kvitton. Inget liknar ditt. Vill du ändra något i det du har skrivit?", val: [
    { k: "Ja. Jag hittade på det", s: "Ja. Jag hittade på det. Förlåt att du fick åka dit.", e: { F: -4, L: -6, E: 3 }, r: { ekonomi: 2 }, f: { kvitto: "arligt" }, efter: "Han svarade: Det gör inget. Vi ska ses igen på söndag, han och jag." },
    { k: "Han måste ha tappat ett", s: "Han måste ha tappat bort ett.", e: { L: 6, E: -3 }, r: { ekonomi: -1 }, efter: "De letar nu, båda två. De har börjat i källaren." } ] },
  "v5-birgitta-papper": { fran: "Birgitta", amne: "Han har läst det", text: "Din förra chef har fått läsa det du skrev om honom. Han tyckte att det var träffande. Han tror att det handlar om Niklas.", val: [
    { k: "Då berättar jag det för honom", s: "Då berättar jag det för honom själv.", e: { F: 1, E: -6 }, r: { birgitta: 2, chef: -1 }, efter: "Han lyssnade på allt. Sedan sa han: stackars Niklas." },
    { k: "Låt honom tro det", s: "Låt honom tro det.", e: { E: 3, L: 2 }, r: { birgitta: -1, bastisen: -1 }, efter: "Han har börjat ge Niklas råd. Niklas skriver upp dem." } ] },
  "v5-referens-svar": { fran: "Pernilla, HR", amne: "Tack för referensen!", text: "Tack för din referens! Vi läste den högt för dem han sökte jobb hos. En av dem sa: ”Den säger allt.” Vi vet inte hur han menade. Vet du?", val: [
    { k: "Precis som det står", s: "Precis som det står.", e: { F: 1, E: -2 }, efter: "Chefen fick inte tjänsten. Han fick en som ligger högre upp." },
    { k: "Har ni frågat fler?", s: "Har ni frågat de andra som har jobbat för honom?", e: { F: -2, L: -2 }, r: { chef: -1, birgitta: 1 }, efter: "Pernilla skrev: Vilken bra idé till nästa gång!" } ] },
  "v5-berit-skjorta": { fran: "Mamma", amne: "Han kommer i morgon!", text: "Berits brorson kommer till er i morgon klockan tio! Han har köpt en ny skjorta. Berit har strukit den två gånger. Tar du hand om honom?", val: [
    { k: "Jag ber honom vänta en månad", s: "Han får vänta en månad. Jag ringer honom själv.", e: { E: -4 }, efter: "Du ringde. Han sa att han förstod. Han hade redan skjortan på." },
    { k: "Jag möter honom i receptionen", s: "Jag möter honom i receptionen.", e: { E: -5, F: 1 }, r: { mamma: 1 }, efter: "Pernilla såg skjortan och gav honom en stol i rum ett. Han fick en bulle." } ] },
  "v5-femman": { fran: "Pernilla, HR", amne: "Du som är en femma!", text: "Du satte ju en femma på dig själv! Därför håller du kursen ”Att hinna med” i morgon klockan sju. Alla kommer! De har så mycket att göra.", val: [
    { k: "Jag håller den", s: "Vad roligt! Jag håller den.", e: { F: 3, E: -8 }, r: { pernilla: 1 }, efter: "Du gjorde bilderna på natten. Bild ett handlar om sömn." },
    { k: "Jag är nog en trea", s: "Jag har tänkt om. Jag är nog en trea.", e: { F: -4, L: -5, E: 3 }, r: { stjarnan: 1 }, efter: "Pernilla ändrade betyget. Under ”orsak” skrev hon: självinsikt, plötslig." } ] },
  "v5-handstilen": { fran: "Jonas", amne: "Jag vet vem det var!", text: "Jag har jämfört handstilarna. Den extra lappen är skriven av Pernilla! Hon har skrivit ett namn och sedan ritat en liten sol. Vad gör man då?", val: [
    { k: "Vilket namn?", s: "Vilket namn stod det?", e: { E: -6 }, r: { jonas: 1 }, efter: "Han svarade: Det är anonymt! Sedan tittade han på dig lite för vänligt." },
    { k: "Sätt in den i pärmen", s: "Sätt in den i pärmen, Jonas. Längst bak.", e: { F: 1, L: 1 }, r: { jonas: 1, pernilla: -1 }, efter: "Det blev en ny flik. Den har en sol på sig." },
    { k: "Fråga henne inte", s: "Vad du än gör, fråga henne inte.", e: { E: -3 }, r: { jonas: 1 }, efter: "Han svarade: Oj. Det skulle du ha skrivit först." } ] },
  "v5-britt-igen": { fran: "Britt, Grindtorps Grus", amne: "Ingen brukar svara", text: "Jag har klagat på er sedan 2019. Du är den första som svarade som en människa. Nu vet jag inte vad jag ska göra. Vad tycker du?", val: [
    { k: "Ta bort hälften", s: "Ta bort hälften. Ni använder den ändå inte.", e: { F: 2, L: -5 }, r: { stjarnan: 1, bastisen: -1 }, efter: "De halverade avtalet och förlängde det med fem år. Niklas vet inte om han ska fira." },
    { k: "Stanna. Jag tar hand om er själv", s: "Stanna, så tar jag hand om er själv.", e: { F: 4, L: 2, E: -5 }, efter: "Hon stannar. Hon har ditt mobilnummer nu. Hon ringer på lunchen." } ] },
  "v5-protokollet": { fran: "Leila, Juridik", amne: "Ordet i protokollet", text: "Det där ordet du ville ha med i protokollet gav de nitton en månadslön till. Pernilla undrar vem som kom på det. Jag sa att jag skulle fråga runt.", val: [
    { k: "Säg att det var jag", s: "Säg att det var jag.", e: { F: -4, E: 4 }, r: { stjarnan: 2, juridik: 1, pernilla: -2 }, efter: "Pernilla tackade för din tydlighet. Hon tackade två gånger." },
    { k: "Fråga runt länge", s: "Fråga runt. Ta god tid på dig.", e: { E: 3, L: 1 }, r: { juridik: 1 }, efter: "Leila svarade: Jag börjar på Gotland." } ] },
  "v5-funderade": { fran: "Pernilla, HR", amne: "Du som funderade!", text: "Hej! Har du funderat klart? Erbjudandet är tyvärr borta. Men vi har skrivit upp att du är öppen för förändring! Visst känns det spännande?", val: [
    { k: "Jag har bestämt mig. Jag stannar", s: "Jag har funderat klart. Jag vill stanna.", e: { F: 2, E: -4 }, efter: "Hon svarade: Vad roligt! Då säger jag till dem som bestämmer att du vill det." },
    { k: "Stryk det, är du snäll", s: "Kan du stryka det?", e: { F: -2, E: -2 }, r: { pernilla: -1 }, efter: "Det går inte att stryka. Men hon har skrivit ”ångrar sig” bredvid." } ] },
  "v5-usb": { fran: "Tommy, IT", amne: "Usb-minnet", text: "Du kopierade fyra tusen filer i fredags. Systemet larmade mig i natt. Ska jag öppna ett ärende, eller har du redan lämnat tillbaka det?", val: [
    { k: "Det ligger på ditt skrivbord", s: "Det ligger på ditt skrivbord. Jag öppnade aldrig filerna.", e: { L: -4, E: -2 }, r: { it: 1 }, efter: "Han svarade: Bra. En av dem är min. Den heter ”uppsägning_utkast”." },
    { k: "Vilket usb-minne?", s: "Vilket usb-minne?", e: { L: 6 }, r: { it: -2 }, efter: "Han skickade en bild på det. Det sitter i din dator." } ] },
  "v5-tredje-svar": { fran: "Birgitta", amne: "Den tredje gången", text: "Ditt namn kom upp en tredje gång i fredags. Jag sa det du hade skrivit. Det blev tyst. Sedan ville Pernilla ha en bulle.", val: [
    { k: "Tack", s: "Tack.", e: { F: 1, E: 2 }, efter: "Hon svarade: Det kostar ingenting. Än." },
    { k: "Vem var det som tog upp mig?", s: "Vem var det som tog upp mitt namn?", e: { E: -5 }, r: { birgitta: -1 }, efter: "Hon svarade: Den som gratulerade dig efteråt." } ] },
  "v6-bilden": { fran: "Fanny, Marknad", amne: "Bilden blev så fin!", text: "Bilden sitter i entrén nu! Vi suddade bort stolarna, men då såg det ut som att du svävade. Så vi la till några glada kollegor. De finns inte.", val: [
    { k: "Vad heter de?", s: "De ser trevliga ut. Vad heter de?", e: { F: 1, L: 3 }, r: { marknad: 1 }, efter: "De har fått namn och passerkort. En av dem har redan bokat ett möte med dig." },
    { k: "Ta ner den, är du snäll", s: "Ta ner den. Folk går förbi där varje morgon.", e: { F: -2, E: 1 }, r: { marknad: -1, stjarnan: 1 }, efter: "Bilden flyttades till rum två. Dit går ingen frivilligt." } ] },
  "v6-facket-svar": { fran: "Pernilla, HR", amne: "Grattis till uppdraget!", text: "Jag såg att du har blivit facklig representant. Så modigt! Kan du skriva på att alla tyckte att varslet gick bra till? Det är bara en formalitet!", val: [
    { k: "Jag frågar dem först", s: "Jag frågar dem först.", e: { F: -3, E: -4 }, r: { pernilla: -1, stjarnan: 1, birgitta: 1 }, efter: "Tjugoett svar. Tjugo skrev samma ord. Den sista var Niklas." },
    { k: "Skriv på", s: "Javisst. Skicka den.", e: { F: 4, L: 3 }, r: { pernilla: 1, stjarnan: -2 }, efter: "Papperet sitter nu på anslagstavlan. Ditt namn är väldigt läsligt." } ] },
  "v6-okant-svar": { fran: "Niklas", amne: "Nu vet vi vad det var!", text: "Jag vet vad det okända jobbet var! Hon ringde banken varje morgon och kollade att pengarna räckte. Banken undrar varför ingen ringer. Har du gjort det?", val: [
    { k: "Jag ringer nu", s: "Nej. Jag ringer nu.", e: { F: 2, E: -7 }, r: { ekonomi: 1 }, efter: "Banken lät lättad. De frågade efter henne. De hade pratat varje dag i tolv år." },
    { k: "Ja, så klart", s: "Ja, så klart.", e: { F: 2, L: 6 }, efter: "Du ringde sedan, från trapphuset. Pengarna räckte. Till i morgon." } ] },
  "v6-kunden-pa-bild": { fran: "Gunnar, Ekonomi", amne: "Er nöjda kund", text: "Jag såg er nöjda kund på bussen i dag. Jag kände igen honom från hemsidan. Han sa att han är Fannys kusin och att han säljer akvarier.", val: [
    { k: "Då vet du", s: "Då vet du. Det finns ingen sådan kund.", e: { F: -4, L: -6, E: 3 }, r: { ekonomi: 2 }, efter: "Han svarade: Jag visste redan. Men nu vet du att jag vet." },
    { k: "Han är kund också", s: "Han är kund också. Han är nöjd med båda delarna.", e: { L: 7 }, r: { ekonomi: -2 }, efter: "Gunnar har beställt ett akvarium, för att få ett kvitto att jämföra med." } ] },
  "v6-fruktkorgen": { fran: "Vidar", amne: "Fruktkorgen", text: "Nu vet alla om Fruktkorgen. Så kallar de nästa omgång. Någon såg Adrian bära en banan i korridoren, och då började Niklas städa sitt skrivbord.", val: [
    { k: "Det var bara frukt", s: "Det var på riktigt bara frukt, Vidar.", e: { E: -2 }, r: { vidar: 1 }, efter: "Han svarade: Jag förstår. Och så blinkade han, i skrift." },
    { k: "Säg att den är inställd", s: "Säg att Fruktkorgen är inställd.", e: { F: 3, L: 5 }, r: { vidar: 1, birgitta: -1 }, efter: "Det jublades på två våningar. I köket stod korgen, full." } ] },
  "v6-bonusraden": { fran: "Gunnar, Ekonomi", amne: "En rad på en lista", text: "Utbetalningen för ditt namnförslag syns i årsredovisningen. Raden heter ”Ersättning för medverkan”. Ditt namn står bredvid. Jag kan inte ta bort det.", val: [
    { k: "Det ska stå där", s: "Då får det stå där. Det är sant.", e: { L: -4, E: -3 }, r: { ekonomi: 1, birgitta: 1 }, efter: "Gunnar svarade: De andra har bett mig använda mindre stil." },
    { k: "Går det med mindre stil?", s: "Går det att använda lite mindre stil?", e: { L: 3, F: 1 }, efter: "Du ligger nu i en fotnot. Den handlar om fruktkorgen." } ] },
  "v6-mammas-aktier": { fran: "Mamma", amne: "Mina aktier", text: "Mina tolv aktier har gått upp! Banken sa att det är för att ni har gjort er av med folk. Då blev jag ledsen. Jag har sålt dem. Var det dumt?", val: [
    { k: "Nej, mamma", s: "Nej, mamma. Det var inte dumt.", e: { E: 5 }, r: { mamma: 1 }, efter: "Hon tjänade fyrtio kronor. Hon köpte en blomma till Berit." },
    { k: "Du skulle ha väntat till i kväll", s: "Du skulle ha väntat till i kväll!", e: { E: -4, L: 3 }, efter: "Hon svarade: Jaha. Vad händer i kväll?" } ] },
  "v6-pressen": { fran: "Fanny, Marknad", amne: "Oj, jag tryckte på skicka", text: "Jag råkade skicka båda texterna om dig! En tidning skriver att du är befordrad. En annan tackar dig för din tid. Vilken ska jag rätta?", val: [
    { k: "Vänta tills styrelsen är klar", s: "Vänta tills dörren öppnas. En av dem har rätt.", e: { E: -3, F: 1 }, r: { marknad: 1 }, efter: "Du har fått fyrtio hälsningar. Det går inte att se vilken text de har läst." },
    { k: "Rätta båda", s: "Rätta båda. Ingenting har hänt.", e: { L: -4, F: -1 }, efter: "Den tredje texten har rubriken ”Ingenting har hänt”. Den är mest läst." } ] },
  "v6-gunnar-bullen": { fran: "Gunnar, Ekonomi", amne: "12 kronor, avslutat", text: "Ärendet om de 12 kronorna är avslutat. Det tog sex veckor och kostade 214 000 kronor. Det var värt det. I morse visste jag inte riktigt vad jag skulle göra.", val: [
    { k: "Vi kan äta lunch", s: "Vi kan äta lunch.", e: { E: 5 }, r: { ekonomi: 1 }, efter: "Han kom tio minuter för tidigt. Han betalade exakt sin del." },
    { k: "Vem betalar de 214 000?", s: "Vem ska betala de 214 000?", e: { F: 1, E: -1 }, efter: "Han svarade direkt: Bra fråga. Jag öppnar ett ärende. Han lät som sig själv igen." } ] },
  "v6-sidan": { fran: "Elsa", amne: "Nu vet jag varför", text: "Nu vet jag varför jag skulle skriva ner vad du gör. Den som börjar på måndag ska få ditt skrivbord. Betyder det att du ska upp eller ut?", val: [
    { k: "Jag vet inte, Elsa", s: "Jag vet inte, Elsa. På riktigt.", e: { E: 2 }, r: { elsa: 1 }, efter: "Hon svarade: Okej. Då sitter jag kvar tills du vet." },
    { k: "Upp", s: "Upp.", e: { F: 1, L: 3 }, efter: "Hon svarade: Grattis! Varför står det en kartong där?" } ] },
});
