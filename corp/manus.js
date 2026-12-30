// =====================================================================
//  MANUS – allt som sägs i Corporate Accounts, vecka 1 och 2
//
//  Ändra en replik här, spara och ladda om sidan. Nyckeln blir ljudfilens
//  namn när rösterna läses in (det gör vi först när texterna sitter).
//    "nyckel": [vem, text]
//  Skriv inga siffror som ändras mellan omgångarna i en replik. Då behövs
//  en inläsning per siffra.
// =====================================================================
const NAMN = {
  pernilla: "Pernilla, HR", chef: "Chefen", nordvik: "Nordvik Industri", jonas: "Jonas",
  kund: "Kunden", vidar: "Vidar", stjarnan: "Sassa", bastisen: "Niklas", dimman: "Dima N.", du: "Du", berattare: "Berättaren",
};

const MANUS = {
  // ---------- vecka 1 ----------
  "v1/dorr": ["pernilla", "Hej! Jag knackar inte, för här har vi öppna dörrar."],
  "v1/pernilla": ["pernilla", "Jag heter Pernilla och jobbar med HR. Vad roligt att du är här! Till mig kan du komma med precis allt."],
  "v1/familj": ["pernilla", "Välkommen till Corporate Accounts! Här är vi inte kollegor. Vi är en familj. Det ska bli så spännande att se vad du kan åstadkomma!"],
  "v1/foretradare": ["pernilla", "Din föregångare har gått vidare mot nya utmaningar. Ganska plötsligt."],
  "v1/mar": ["pernilla", "Och hur mår du?"],
  "v1/mar-bra": ["du", "Bara bra, tack!"],
  "v1/mar-bra-svar": ["pernilla", "Vad skönt. Då skriver jag bra."],
  "v1/mar-nervos": ["du", "Lite nervös, faktiskt."],
  "v1/mar-nervos-svar": ["pernilla", "Tack för att du delar det. Jag skriver bra."],
  "v1/b-bra": ["berattare", "Hon skrev bra. Hon hade skrivit det redan i fredags."],

  "v1/nej": ["nordvik", "Nordvik Industri. Nej, vi ska inte köpa något i år."],
  "v1/blad": ["nordvik", "Men skicka gärna ett produktblad."],
  "v1/blad-ja": ["du", "Absolut! Jag skickar ett produktblad."],
  "v1/behov": ["du", "Vad är det ni behöver?"],
  "v1/behov-svar": ["nordvik", "Behöver? Det har ingen säljare frågat förut. Ring igen om ett par veckor. Och skicka ett produktblad."],
  // Rundturen: bara röst. Texten syns när ljudet är av.
  "v1/b-tur-start": ["berattare", "Dörren stängdes. Alla hade gått. Kvar satt vår hjälte, vid ett skrivbord som nyss var någon annans."],
  "v1/b-tur-mejl": ["berattare", "Här fanns mejlen. De skulle aldrig ta slut."],
  "v1/b-tur-tratten": ["berattare", "Här fanns Tratten, med alla kunder. De flesta visste inte om det."],
  "v1/b-tur-banken": ["berattare", "Och här fanns banken. Den visade vad som var på riktigt."],
  "v1/b-tur-matare": ["berattare", "Högst upp mättes tre saker. Hur mycket de litade på en. Hur mycket pipeline man hade. Och hur länge man orkade."],
  "v1/b-tur-fredag": ["berattare", "På fredag väntade forecastmötet. Då gällde det att ha en siffra. Den behövde inte stämma."],
  "v1/b-tur-slut": ["berattare", "Mejla. Ring. Gör vad som helst. Nu är det upp till dig. Vi räknar med dig. Det sa vi till den förra också."],
  "v1/b-blad": ["berattare", "Ett produktblad. Så börjar alla stora affärer."],

  // Niklas lyssnar, försöker och tänker ett steg, men det blir fel steg. Högst en sådan replik per tillfälle.
  // Första gången man träffar någon: välkommen, hur länge de har jobbat här och något som säger vem de är.
  "v1/niklas-hej": ["bastisen", "Tjena, och välkommen! Niklas heter jag. Jag har varit här i fyra år. Jag skulle egentligen bara lämna ett paket."],
  "v1/niklas-prio": ["bastisen", "Chefen sa att vi skulle prioritera kunderna. Jag är redan klar. Alla ligger på prio ett."],

  // Jonas är ärlig, lojal och livsfarlig: han säger sanningen vid helt fel tillfälle.
  "v1/jonas-hej": ["jonas", "Hej och välkommen! Jag heter Jonas. Jag började i våras. Jag är den enda som har läst hela personalhandboken. Fråga mig vad som helst!"],
  "v1/jonas-kund": ["jonas", "Jag kommer precis från en kund. Jag sa precis som det var. De blev jättetacksamma. De inväntar prissänkningen i stället."],
  "v1/rapport": ["chef", "Hej, superstjärna! Någon behöver äga rapporten om varför rapporterna är sena. Jag tänkte direkt på dig. Vad var det du hette?"],
  "v1/rapport-jag": ["du", "Jag tar den."],
  "v1/rapport-jonas": ["du", "Jonas, du är bra på sånt här."],
  "v1/jonas-ja": ["jonas", "Absolut! Kul att bli tillfrågad!"],
  "v1/rapport-enkelt": ["chef", "Bra. Om det hade varit enkelt hade vi inte anställt dig."],
  "v1/b-rapport": ["berattare", "Rapporten blev klar. Den lämnades in för sent."],
  "v1/b-jonas": ["berattare", "Jonas tog uppdraget på allvar. Ingen hade varnat honom."],

  // Vidar skvallrar av omtanke, och allt är i förtroende. Sassa är den enda som faktiskt jobbar: torr, exakt och trött.
  "v1/vidar-hej": ["vidar", "Hej! Vidar. Välkommen hit. Jag har suttit bredvid kaffemaskinen i sju år. Man får höra så mycket då."],
  "v1/vidar-1": ["vidar", "Sassa har redan sålt för fyra miljoner. Jag säger inget. Jag säger det bara till alla."],
  "v1/vidar-2": ["vidar", "I morgon frågar chefen vad du har. Din föregångare sa sanningen."],
  "v1/vidar-3": ["vidar", "Det här stannar mellan oss. Det sa Sassa också."],
  "v1/sassa-hej": ["stjarnan", "Hej, och välkommen. Sassa. Jag har varit här i elva år och haft nio chefer. Alla har infört samma nya arbetssätt."],
  "v1/sassa": ["stjarnan", "Jag fick pris som årets säljare. Jag gjorde bara mitt jobb."],

  // Fredagsmötet: chefen är alltid artig och tacksam. Kraven är stenhårda.
  // Han är en karismatisk narcissist: inövade klyschor, ingen empati, och han slickar uppåt.
  "fre/1-tack": ["chef", "Hej allihop! Först och främst: tack. Tack för allt ni gör, varje dag."],
  "fre/1-mal": ["chef", "Ni är vår viktigaste resurs. Därför har vi höjt målet."],
  "fre/1-runt": ["chef", "Då går vi laget runt. Öppet, ärligt och helst uppåt."],
  "fre/1-sparat": ["chef", "Har alla sparat sina resultat i dokumentet?"],
  "fre/1-utskrift": ["bastisen", "Ah, jädrar. Jag skrev ut mitt."],
  "fre/1-stjarnan": ["stjarnan", "Fyra miljoner. Påskrivet."],
  "fre/1-stjarnan-svar": ["chef", "Starkt. Jag ser mycket av mig själv i den siffran."],
  "fre/1-bastisen": ["bastisen", "Tre. Och tack för matchen i går!"],
  "fre/1-bastisen-svar": ["chef", "Tack själv! Jag vann, men det är inte det viktiga."],
  "fre/1-dimman": ["dimman", "Jag har haft samma prognos i sex år. Ingen har frågat."],
  "fre/1-dimman-svar": ["chef", "Tack. Ett viktigt perspektiv."],
  "fre/2-tack": ["chef", "Hej allihop! Tack för en otrolig vecka. Jag är så ödmjuk inför det jag har byggt här."],
  "fre/2-mal": ["chef", "Jag åt middag med ledningen i går. Fantastiska människor. De ville dubbla målet, och jag sa ja innan de hade pratat klart."],
  "fre/2-stjarnan": ["stjarnan", "Sex miljoner."],
  "fre/2-stjarnan-svar": ["chef", "Tack. Vad kan vi göra för att det ska kännas som åtta?"],
  "fre/2-mute": ["chef", "Dima, din mikrofon är av."],
  "fre/2-mute-svar": ["chef", "Tack, Dima. Mycket klokt."],
  "fre/2-niklas": ["bastisen", "Du, Nordvik låg inte i kundregistret, så jag la upp dem åt dig."],
  "fre/2-niklas-chef": ["chef", "Snyggt initiativ, Niklas."],
  "fre/2-niklas-vem": ["bastisen", "Vem är det du pratar med där?"],
  "fre/2-vaxeln": ["du", "Växeln. Vi har en väldigt bra dialog."],
  "fre/2-slutat": ["du", "Han har tyvärr precis slutat."],
  "fre/2-flera": ["du", "Flera personer, på olika nivåer."],
  "fre/2-niklas-tack": ["bastisen", "Toppen. Då skriver jag in det."],
  "fre/2-b-niklas": ["berattare", "Det var mötets enda riktiga fråga."],
  // Chefens avslutningar: en ny varje fredag, i tur och ordning. Lägg gärna till fler (fre/slut-6 och så vidare).
  "fre/slut-1": ["chef", "Tack för ert engagemang, och tack för allt ni gör. Verkligen. Cirkulera denna forecast med era peers offline, så enas vi om att detta är baseline. Och kom ihåg: vinnare rycker i uppförsbackar."],
  "fre/slut-2": ["chef", "Stort tack, allihop. Jag ser er. Jag hör er. Frågorna tar vi i ett annat forum. Och kom ihåg: diamanter skapas under tryck."],
  "fre/slut-3": ["chef", "Tack för er passion. Nu går vi från insikt till exekvering, och synkar längs vägen. Och kom ihåg: ett team är aldrig starkare än sin ledare."],
  "fre/slut-4": ["chef", "Tack. Jag blir faktiskt rörd. Jag tar med mig era siffror till ledningen, och era namn om det behövs. Och kom ihåg: vi förlorar aldrig. Vi lär oss, eller så byter vi ut."],
  "fre/slut-5": ["chef", "Tack för att ni är ni. Låt oss dubbelklicka på det här var för sig i helgen. Och kom ihåg: vilodagar är också dagar."],
  "fre/hur": ["chef", "Och så Nordvik. Hur ser det ut?"],
  "fre/bra": ["du", "Det ser bra ut."],
  "fre/inget": ["du", "Vi har inget."],
  "fre/noll": ["chef", "Tack för din transparens. Jag lägger in fyra miljoner, så har vi något att enas kring."],
  "fre/noll-igen": ["chef", "Tack för din tydlighet. Då låter vi fyran ligga kvar."],
  "fre/lagst": ["chef", "Tack för att du delar. Jag ser en spännande utvecklingsresa här. Den ska vara klar på måndag."],
  "fre/mitt": ["chef", "Tack. Det är en stark grund. På måndag vill jag se nästa nivå."],
  "fre/hogst": ["chef", "Wow. Tack! Det här ska ledningen få höra av mig personligen. Från och med nu räknar vi med det."],
  "fre/b-hogst": ["berattare", "Det. Skulle vår hjälte inte ha sagt."],
  "fre/b-liten": ["berattare", "En liten lögn. De är lättast att bära. I början."],
  "fre/b-noll": ["berattare", "Sanningen kom fram. Den fick inte plats i kalkylarket."],
  "v1/b-slut": ["berattare", "Första veckan på jobbet. Miljoner sålda. Ingen hade köpt något."],

  // ---------- vecka 2 ----------
  "v2/tarta": ["pernilla", "Grattis till Nordvik! Vi har beställt tårta. Den dras på din lön."],
  "v2/lag": ["pernilla", "Jag såg din siffra. Alla är olika. Vi mäter det."],
  "v2/stjarnan": ["stjarnan", "Snyggt med Nordvik. Jag har ringt dem i tre år. De har ingen budget. Hur gjorde du?"],
  "v2/b-fraga": ["berattare", "Det var en bra fråga."],

  "v2/jonas-rattat": ["jonas", "Du sa flera miljoner på mötet, men i registret stod det noll. Vilken tur att jag hann se det innan det skickades in. Nu är det rättat."],
  "v2/vidar": ["vidar", "Jag försvarade dig i dag. Du behöver inte veta mot vad."],
  "v2/jonas-dorr": ["jonas", "Chefen sa att dörren alltid är öppen. Det stämde inte. Ett tips: om den inte är öppen, alltså om den är stängd, låt den vara det."],
  "v2/fel-rum": ["chef", "Hej! Tack för allt du gör, vad det nu är. Vet du var jag hittar dem som säljer?"],
  "v2/b-lugnt": ["berattare", "Aja. Det gör ont i början. Men sen är fokuset borta. Ett tag."],
  "v2/anteckningar": ["chef", "Ledningen älskar Nordvik! Jag sa att det var vår idé. Alltså min. Får jag se dina mötesanteckningar?"],
  "v2/egen-siffra": ["chef", "Ledningen undrar var fyran kommer ifrån. Jag sa att du äger den frågan. Grattis till förtroendet!"],
  "v2/ant-jag": ["du", "Du har dem om en timme."],
  "v2/ant-jonas": ["du", "Jonas, kan du fixa anteckningarna från Nordvik?"],
  "v2/ant-jonas-ja": ["jonas", "Självklart! Jag stämmer av med dem direkt."],
  "v2/ant-hemliga": ["du", "De är tyvärr hemliga."],
  "v2/ant-hemliga-svar": ["chef", "Hemliga? Underbart. Det måste jag berätta för ledningen. I förtroende, inför alla."],
  "v2/b-ant": ["berattare", "Mötet blev riktigt lyckat. På papperet. Det var det enda ställe det fanns."],

  "v2/mar": ["pernilla", "Hur mår du?"],
  "v2/gar": ["chef", "Hur går det?"],
  "v2/lysande": ["du", "Det går lysande!"],
  "v2/lysande-chef": ["chef", "Underbart! Då ser jag att du har utrymme för mer."],
  "v2/under": ["du", "Jag håller på att gå under."],
  "v2/under-chef": ["chef", "Tack för att du delar det. Jag hör att det är svårt. Det är därför vi har anställt dig. Kan resten vänta till efter kvartalet?"],
  "v2/under-pernilla": ["pernilla", "Tack för din öppenhet. Jag lägger in det som en risk."],
  "v2/pagang": ["du", "Det är mycket på gång."],
  "v2/pagang-chef": ["chef", "Så ska det låta! Du påminner om mig som ung."],
  "v2/pagang-pernilla": ["pernilla", "Då bokar jag ett samtal om återhämtning. Klockan sju, så att det inte stör jobbet."],
  "v2/b-pagang": ["berattare", "Fyra ord. Två personer. Ingen av dem fick veta något."],

  "v2/jonas-ringt": ["jonas", "Hej! Jag ringde Nordvik för att stämma av anteckningarna. De undrar vilket möte."],
  "v2/b-jonas-ringt": ["berattare", "Han gjorde precis det han blev ombedd. Det var där det gick fel."],
  "v2/kort": ["nordvik", "Hej, det är från Nordvik. Vi har fått ett grattiskort från er. Varför då?"],
  "v2/annan": ["nordvik", "Hej, det är från Nordvik. Tack för produktbladet. Vi har köpt av någon annan."],
  "v2/riktig": ["nordvik", "Men du frågade vad vi behöver. Vi behöver tre licenser."],
  "v2/riktig-jonas": ["nordvik", "Hej, det är från Nordvik. Din kollega är trevlig. Vi behöver faktiskt tre licenser."],
  "v2/b-sprack": ["berattare", "Affären var död. Den hade aldrig levt. Och i morgon var det fredag."],

  "v2/var-jonas": ["du", "Jonas ringde dem. Tyvärr."],
  "v2/jonas-med": ["jonas", "Hej! Jag är också med på mötet."],
  "v2/var-jonas-chef": ["chef", "Tack för att du lyfter det. Vi pekar aldrig finger här. Jag skriver upp Jonas. Vad har du i stället?"],
  "v2/storre": ["du", "Nordvik fick vänta. Vi har något större på gång."],
  "v2/storre-chef": ["chef", "Ännu större? Tack. Då höjer vi ditt mål, som ett tecken på vårt förtroende."],
  "v2/folja": ["chef", "Fantastiskt. Då följer jag med till Nordvik på måndag. De förtjänar att få träffa mig."],
  "v2/sann": ["du", "Nordvik köper tre licenser. På riktigt."],
  "v2/sann-chef": ["chef", "Tack för din ärlighet. Tre licenser flyttar tyvärr inte nålen."],
  "v2/b-sann": ["berattare", "Det var den enda sanna affären i huset. Ingen skrev upp den."],
  "v2/exempel": ["pernilla", "Vi är så stolta över dig. Du har blivit ett exempel."],
  "v2/b-holl": ["berattare", "Än en gång höll lögnen."],

  // ---------- hyran ----------
  "hyra/provision": ["pernilla", "Lönen är här! Provisionen kommer så fort kunden har betalat."],
  "hyra/b-kund": ["berattare", "Kunden fanns inte."],
  "hyra/b-klar": ["berattare", "Hyran gick igenom. Pengarna kom från det enda bordet där alla visste att det bluffades."],
  "hyra/b-nekad": ["berattare", "Hyran gick inte igenom. På papperet var vår hjälte husets rikaste säljare."],

  // ---------- när som helst ----------
  "ovr/borta": ["pernilla", "Jag ser att du är borta från datorn. Ingen stress. Det loggas bara."],
  "ovr/lever": ["pernilla", "Jag såg att du blev gul i systemet. Jag ville bara se att du lever. Vad bra! Då skriver jag in det."],
  "ovr/ertappad": ["chef", "Förlåt att jag stör, superstjärna. Är det där en kund?"],
  "ovr/ertappad-svar": ["du", "En möjlig kund."],
  "ovr/ertappad-ljog": ["chef", "Härligt! Då lägger vi in den i pipeline."],
  "ovr/ertappad-sant": ["du", "Nej. Jag tog en paus."],
  "ovr/ertappad-sant-svar": ["chef", "Vad modigt att du säger det. Gör inte det igen."],
  "ovr/ertappad-2": ["chef", "Samma kund? De tar verkligen god tid på sig."],
  "ovr/ertappad-2-svar": ["du", "Det är en lång process."],
  "ovr/ertappad-2-ljog": ["chef", "Tålamod. Det känner jag igen från mig själv."],
  "ovr/ertappad-2-sant": ["du", "Det finns ingen kund."],
  "ovr/ertappad-2-sant-svar": ["chef", "Säg inte så. Den ligger ju i pipeline."],
  "ovr/hr-kollar": ["pernilla", "Jag ville bara se att du satt kvar. Fortsätt må bra!"],
  "ovr/hr-ertappad": ["pernilla", "Vad fint att du tar en paus! Den drar vi från lunchen."],
  "ovr/hr-ertappad-2": ["pernilla", "En paus till! Nu är lunchen slut, så vi tar av semestern."],
  "ovr/jobbsajt": ["pernilla", "Jag såg att du tittade på andra jobb. Så fint att du är nyfiken. Det är ditt eget jobb du har sökt."],
  "ovr/b-poker": ["berattare", "Det kunde vara sista chansen att betala hyran. Det kunde också vara skälet till att den inte gick att betala."],
  // Vecka 2 fortsätter där vecka 1 slutade
  "ovr/b-poker-vann": ["berattare", "Förra veckan hade bordet gett pengar. Vår hjälte började kalla det för en plan."],
  "ovr/b-poker-forlorat": ["berattare", "Förra veckan hade bordet tagit pengar. Nu skulle de hämtas hem. Så tänkte alla vid bordet."],
  "ovr/b-bluff-2": ["berattare", "Ännu en bluff. Det började kännas som arbete."],
  "ovr/b-bluff": ["berattare", "En bluff. Veckans ärligaste. Här visste åtminstone alla vad som pågick."],
  // Det man själv säger står som knappar i CRM_SAMTAL längre ner
  "ring/tra-1": ["kund", "Äntligen! Jag har väntat hela veckan. Äter du ordentligt?"],
  "ring/tra-2": ["kund", "Jaha. Jag trodde att det var min son."],
  "ring/tra-kaffe": ["kund", "Det hör jag på rösten. Sätt dig ner. Vad är det du säljer?"],
  "ring/tra-licens": ["kund", "Då tar jag en. Men först lagar du mat."],
  "ring/tra-prata": ["kund", "Då är du bättre än min son."],
  "ring/plat-1": ["kund", "Konkursförvaltaren. Gäller det pengar?"],
  "ring/plat-2": ["kund", "Då får ni ställa er i kön."],
  "ring/plat-omtanke": ["kund", "Det har ingen frågat förut. Ni får stå längst fram i kön."],
  "ring/gummi-1": ["kund", "Det här är en frisersalong. Ni ringer hit varje kvartal. Ska det vara samma tid som vanligt?"],
  "ring/gummi-tid": ["kund", "Torsdag klockan tre. Din föregångare kom aldrig."],
  "ring/gummi-skvaller": ["kund", "Varje månad. Firman ska säljas. Men det har du inte hört av mig."],
  "ring/frys-1": ["kund", "Vi har bett er att sluta ringa."],
  "ring/frys-2": ["kund", "Tack. Det var faktiskt proffsigt."],
  "ring/frys-nej": ["kund", "Nej. Där ser du, det gick bra."],
  "ring/el-1": ["kund", "Jag har gått i pension. Men berätta gärna. Jag har hela dagen."],
  "ring/el-2": ["kund", "Nej. Men jag har kaffe."],
  "ring/el-fiskar": ["kund", "Jag fiskar. Fiskar du?"],
  "ring/el-ljuger": ["kund", "Det tror jag inte. Då hade du klagat mer."],
  "ring/el-larling": ["kund", "Vad roligt! Då ber jag min efterträdare köpa något av dig."],
  "ring/mejeri-1": ["kund", "Är det banken?"],
  "ring/mejeri-2": ["kund", "Åh, vad skönt!"],
  "ring/mejeri-betalt": ["kund", "De vill ha betalt. Vill du också ha betalt?"],
  "ring/mejeri-bank": ["kund", "Då är du banken."],
  "ring/mejeri-igen": ["kund", "Då får du gärna ringa igen."],
  "ring/grus-1": ["kund", "Vi köpte av er 2019. Du är den första som hör av sig."],
  "ring/grus-2": ["kund", "Vi vet inte. Vi väntar fortfarande på lösenordet."],
  "ring/grus-ratt": ["kund", "Det fungerade! Då tar vi två till."],
  "ring/grus-fel": ["kund", "Nej. Och nu är kontot låst."],
  "ring/grus-it": ["kund", "Det sa ni 2019 också."],
  "ring/grus-fornya": ["kund", "Förnya vad?"],
  "ring/hiss-1": ["kund", "Äntligen! Jag bad om en offert för två år sedan. Är den klar?"],
  "ring/hiss-2": ["kund", "Bra. Då tar vi fem licenser."],
  "ring/hiss-behov": ["kund", "En offert."],
  "ring/hiss-mote": ["kund", "Det mötet har vi redan haft. Två gånger."],
  "ring/b-affar": ["berattare", "En riktig affär. Hemligheten var att ringa."],
  "ovr/b-nej": ["berattare", "Nej."],
  "ovr/b-robot": ["berattare", "Hundratusen personer hörde av vår hjälte. Två hörde av sig."],
  "ovr/b-crm": ["berattare", "Åtta dialoger pågick. Ingen av dem hade två deltagare."],
  "ovr/b-rapport": ["berattare", "Nu stämde summan. Det var det enda som stämde."],
  "ovr/b-rapport-sann": ["berattare", "Rapporten var sann. Ingen hade bett om det."],
  "ovr/sparken": ["pernilla", "Du har valt att gå vidare mot nya utmaningar. Ganska plötsligt."],
  "ovr/brev": ["pernilla", "Jag har skrivit ditt avskedsbrev. Du får välja orden."],
  "ovr/b-sparken": ["berattare", "Och så var skrivbordet tomt igen."],

  // ---------- rätten (bara med ?ratten i adressen än så länge) ----------
  "ratt/forst": ["berattare", "Och det var så det gick till …"],
  "ratt/start": ["berattare", "Och det var så det gick till, när den tilltalade började på Corporate Accounts."],
  "ratt/hogst": ["berattare", "Redan första fredagen lovade den tilltalade mest av alla."],
  "ratt/liten": ["berattare", "Det började, som så ofta, med en liten lögn."],
  "ratt/noll": ["berattare", "Den tilltalade försökte tala sanning. En gång. Det noteras."],
  "ratt/jonas": ["berattare", "Vittnet Jonas har fått frågan varför han ringde. Han svarade: för att någon bad mig."],
  "ratt/storre": ["berattare", "När den första affären föll ersattes den av en större. Som inte heller fanns."],
  "ratt/fraga": ["berattare", "Hur ställer sig den tilltalade till åtalet?"],
};

// ---------- avskedsbrevet när man får sparken ----------
// Tre ställen där man väljer. {tid} och {pipeline} fylls i av spelet.
const BREV = [
  "Kära kollegor!",
  ["Efter {tid} och {pipeline} i pipeline känns det ", ["motigt", "vemodigt", "helt frivilligt"], " att gå vidare mot nya utmaningar."],
  ["Jag kommer att sakna er allihop. Mest ", ["Jonas, som aldrig sa nej. Han borde ha gjort det", "Vidar, som alltid tog sig tid att prata om er andra", "Dima N., vem det nu är"], "."],
  ["Ni har varit som en familj för mig. Med mig härifrån tar jag ", ["minnena, skratten och en häftapparat", "allt jag har lärt mig om produktblad", "inget, för Pernilla har räknat pennorna"], "."],
];

// ---------- mejlen ----------
// Alla går att göra, delegera, skjuta upp eller låtsas att de är klara.
// Skriv dem korta: de ska hinnas med medan det plingar.
const MEJL = {
  1: [
    { fran: "Dima N.", amne: "Välkommen", text: "Välkommen. Jag sitter längst in. Det är inget du behöver komma ihåg.", bara: true },
    { fran: "IT", amne: "Byt lösenord", text: "Ditt lösenord är för gammalt. Det nya får inte likna något du kan komma ihåg.", svar: "Klart! Jag har skrivit upp det på en lapp, så att jag inte glömmer." },
    { fran: "Pernilla, HR", amne: "Enkät: Trivs du?", text: "Enkäten är anonym. Du är den enda som inte har svarat.", svar: "Nu har jag svarat. Det är jag som är nöjd." },
  ],
  2: [
    { fran: "Hyresvärden", amne: "Hyran", text: "Hyran dras på fredag nästa vecka. Det du har på kontot räcker inte. Bara så att du vet.", bara: true },
    { fran: "Dima N.", amne: "Kund om tio minuter", text: "Jag har en kund om tio minuter. De vill veta priset. Vilken presentation är det vi kör? Jag har bara varit här i 14 år.", hjalp: "presentation" },
    { fran: "Niklas", amne: "Padel med chefen", text: "Vi blev fyra ändå. Men kan du boka banan?", svar: "Bokat! Hälsa chefen." },
  ],
  3: [
    { fran: "Kort & Klöver", amne: "Räcker inte lönen?", text: "Spela poker hos oss! Du är redan inloggad. Din föregångare glömde logga ut.", bara: true },
    { fran: "Vidar", amne: "Jonas", text: "Jag säger inget om Jonas. Men fråga mig gärna.", bara: true },
    { fran: "Niklas", amne: "Jag har sålt! Var är knappen?", text: "Hagby Rör tar tre licenser för 900 kr styck. De har skrivit på! Hur lägger man in det i systemet? Jag har börjat lite själv.", hjalp: "affar" },
    { fran: "Ekonomi", amne: "Kvitto saknas", text: "Vi saknar ett kvitto på 12 kronor. Vi har haft tre möten om det.", svar: "Kan jag få betala de 12 kronorna själv?" },
  ],
  4: [
    { fran: "Dima N.", amne: "Re: Re: Re: Synk", text: "Enligt överenskommelse. Återkommer.", svar: "Noterat. Enligt överenskommelse." },
    { fran: "Vidar", amne: "Vad kostar vi?", text: "Min kund vill ha 40 licenser och undrar vad det blir styck. Jag har en bild om det. Den har jag visat i sju år, men ingen har frågat vad den betyder.", hjalp: "pris" },
    { fran: "Chefen", amne: "Snabb fråga", text: "Kan du göra en presentation av det du ska göra i stället för presentationen? Tack på förhand. Och i efterhand.", svar: "Absolut! Jag skickar en agenda för presentationen om presentationen." },
  ],
  6: [
    { fran: "Niklas", amne: "Färre möten", text: "Chefen vill att vi drar ner på antalet möten. Jag har bokat en tid för det. Varje tisdag.", svar: "Bra initiativ! Jag har tyvärr ett möte då." },
    { fran: "Sassa", amne: "En siffra är fel", text: "En summa i arket är fel. Jag vet vilken. Jag vill se om någon annan ser det.", hjalp: "ark" },
    { fran: "Marknad", amne: "Kundcase Nordvik!", text: "Vi vill filma en nöjd kund. Har du någon?", svar: "Kunden är väldigt nöjd, men kameraskygg." },
    { fran: "IT", amne: "Byt lösenord", text: "Ditt nya lösenord är för nytt.", svar: "Då tar jag det gamla så länge." },
  ],
  7: [
    { fran: "Dima N.", amne: "Tips", text: "Svara aldrig först. Då är det ditt.", bara: true },
    { fran: "Dima N.", amne: "Kommer inte in", text: "Jag kommer inte in i säljsystemet. Jag har inte behövt det förut. Vad ska jag ha för lösenord?", hjalp: "inloggning" },
    { fran: "Niklas", amne: "Padel igen", text: "Du bokade fel bana. Chefen skrattade. Inte åt banan.", svar: "Oj! Jag bokar om. Vilken sida brukar chefen vinna på?" },
    { fran: "Ledningen", amne: "Omorganisation", text: "Alla behåller sina jobb men får andras arbetsuppgifter. Kan du rita schemat?", svar: "Här är ett första utkast. Alla pilar pekar uppåt." },
  ],
  8: [
    { fran: "Pernilla, HR", amne: "Återhämtning", text: "Du har missat din återhämtning. Fyll i varför.", svar: "Jag hann inte. Jag tar igen den i helgen." },
    { fran: "Niklas", amne: "Hur billiga får vi vara?", text: "Kunden vill ha tio licenser men tycker att 750 kr är för dyrt. Hur lågt får jag gå? Jag tänkte gratis, så att de känner sig välkomna.", hjalp: "rabatt" },
    { fran: "Sassa", amne: "Befordran", text: "Jag bad om att bli befordrad. De sa att jag är för viktig.", bara: true },
    { fran: "Juridik", amne: "Avtalet", text: "Vi hittar inte avtalet med Nordvik. Vi antar att felet är vårt?", svar: "Avtalet är muntligt. Än så länge mest från vår sida." },
  ],
  9: [
    { fran: "Hyresvärden", amne: "I morgon", text: "Hyran dras i morgon. Jag brukar inte höra av mig två gånger.", bara: true },
    { fran: "Dima N.", amne: "Re: Omorganisation", text: "Jag avvaktar.", bara: true },
    { fran: "Ekonomi", amne: "Faktura", text: "Vart skickar vi fakturan till Nordvik? De säger att de inte vet.", svar: "Vänta gärna lite. De är mitt i en process." },
  ],
};
// Hälsningen och raden längst ner i mejlet
// Kommer när man står still och lampan har blivit gul
const HAGEL = [
  { fran: "IT", amne: "Din lampa är gul", text: "Din lampa är gul. Om du är borta, svara på det här mejlet.", svar: "Jag är inte borta. Räknas det här som ett svar?" },
  { fran: "Pernilla, HR", amne: "Allt bra?", text: "Jag såg att lampan blev gul. Mår du bra? Det finns bara ett svar i formuläret.", svar: "Ja." },
  { fran: "Chefen", amne: "Din tid", text: "Jag ser att du har tid över. Tack för att du erbjuder den.", svar: "Så klart! Vad har jag erbjudit mig att göra?" },
  { fran: "Niklas", amne: "Skrivaren", text: "Papperet är slut i skrivaren. Jag har gjort en lapp om det, men den går inte att skriva ut.", svar: "Skicka den till mig, så skriver jag den för hand." },
  { fran: "Ekonomi", amne: "Din tidrapport", text: "Du har skrivit åtta timmar. Lampan säger sju. Vem har rätt?", svar: "Lampan. Den har jobbat här längre." },
  { fran: "Marknad", amne: "Spontant citat", text: "Vi behöver ett spontant citat från dig. Det är redan skrivet. Godkänner du det?", svar: "Godkänt! Vad sa jag?" },
  { fran: "Vidar", amne: "Din lampa", text: "Folk pratar om din lampa. Jag sa att du säkert har dina skäl.", svar: "Tack. Vilka folk?" },
  { fran: "Jonas", amne: "Vi är med!", text: "Jag såg att du hade en lucka, så jag anmälde oss till kursen i tidshantering. Den krockar med allt.", svar: "Vad snällt. Då prioriterar jag den." },
];
// ---------- Hjälpa kollegor ----------
// Mejl med hjalp: "namn" öppnar en liten uppgift. Varje steg har antingen val = [rubrik, liten text, rätt?, vad som händer]
// eller falt = [namn, alternativ, rätt, det som redan är ifyllt]. Har man allt rätt är kollegan skyldig en tjänst.
const HJALP = {
  presentation: { titel: "Presentationer", steg: [
    { fraga: "Kunden vill veta priset. Vilken fil ska Dima N. visa?", val: [
      ["Presentation_FINAL", "Ändrad 2019 · 64 bilder · Bild 60: ”Pris kommer snart”", 0, "Priset kom aldrig."],
      ["Presentation_FINAL_2_kopia", "Ändrad i går · 12 bilder · Bild 9: Pris", 1, "Rätt. Den låg i mappen Semesterbilder."],
      ["Presentation_RIKTIG_FINAL", "Ändrad i går · Går inte att öppna", 0, "Dima N. visar en låst fil i tjugo minuter. Kunden antecknar."],
    ] },
    { fraga: "Dima N. är på bild 9 och skriver: ”Vad säger jag?”", bild: "<small>Bild 9</small><b>900 kr</b>per licens", val: [
      ["Priset. Sedan är du tyst.", "", 1, "Dima N. säger priset och tystnar. Ingen är bättre på det. Kunden nickar."],
      ["Berätta om vår historia", "", 0, "Kunden går någonstans kring 2004."],
      ["Läs hela bilden högt", "", 0, "Det tar tre sekunder. Mötet är en timme."],
    ] },
  ], bra: "Tack. Jag misstänkte att det var den.", daligt: "Det gick bra. De hör inte av sig igen." },
  affar: { titel: "Säljsystemet · Ny affär", steg: [
    { fraga: "Hagby Rör, tre licenser, 900 kr styck, påskrivet. Rätta det Niklas har fyllt i.", falt: [
      ["Kund", ["Niklas", "Hagby Rör", "Nordvik"], 1, 0], ["Antal licenser", ["1", "3", "900"], 1, 2],
      ["Summa", ["900 kr", "2 700 kr", "Mycket"], 1, 2], ["Hur säker är affären?", ["50 %", "100 %", "Känns bra"], 1, 2],
    ] },
  ], bra: "Jaha! Jag hade skrivit in mig själv som kund. Jag undrade varför jag fick en faktura.", daligt: "Tack! Nu ser det ut som att något har hänt i alla fall." },
  pris: { titel: "Vidars bild", steg: [
    { fraga: "Kunden vill ha 40 licenser. Vad kostar de styck?", bild: "<small>Vad kostar det?</small><table><tr><td>1–9 licenser</td><td>900 kr</td></tr><tr><td>10–49 licenser</td><td>750 kr</td></tr><tr><td>50 eller fler</td><td>600 kr</td></tr></table>", val: [
      ["900 kr", "", 0, "Kunden har fått samma bild. Kunden har läst den."],
      ["750 kr", "", 1, "Rätt. Vidar låtsas räkna i huvudet först."],
      ["600 kr", "", 0, "Kunden tackar snabbt. Lite för snabbt."],
    ] },
    { fraga: "40 licenser blir 30 000 kr. Kunden frågar vad 50 skulle kosta.", bild: "<small>Vad kostar det?</small><table><tr><td>1–9 licenser</td><td>900 kr</td></tr><tr><td>10–49 licenser</td><td>750 kr</td></tr><tr><td>50 eller fler</td><td>600 kr</td></tr></table>", val: [
      ["37 500 kr", "", 0, "Kunden räknar om. Sedan räknar kunden bort er."],
      ["30 000 kr. Samma sak.", "", 1, "Det stämmer. Bilden har visats i sju år och du är den första som märker det."],
      ["Jag återkommer", "", 0, "Kunden har hört det förut. Senast av din föregångare."],
    ] },
  ], bra: "Tack. Jag ska inte berätta för någon att du kan sådant här. Bara för några.", daligt: "Tack ändå. Jag sa att det var du som räknade." },
  ark: { titel: "Sassas ark", steg: [
    { fraga: "Vilken summa är fel? Du har ett försök.", ark: true, val: [
      ["Tallmo Trä", "4 × 900", 0, "Den stämmer. Sassa suckar så att det hörs genom väggen.", "3 600"],
      ["Hagby Rör", "3 × 900", 0, "Den stämmer. Det är Niklas affär, så det var en bra gissning.", "2 700"],
      ["Grindtorps Grus", "12 × 750", 0, "Den stämmer. Det var Sjöviks Gummi.", "9 000"],
      ["Sjöviks Gummi", "20 × 750", 1, "Rätt. Det ska vara 15 000. Felet har funnits i två år.", "16 000"],
      ["Mossens Mejeri", "50 × 600", 0, "Den stämmer. Det var Sjöviks Gummi.", "30 000"],
    ] },
  ], bra: "Rätt. Då är vi två.", daligt: "Tack. Då vet jag." },
  inloggning: { titel: "Nytt lösenord", steg: [
    { fraga: "Dima N. behöver ett lösenord. Vilket godkänns?", bild: "<small>Krav</small>Minst åtta tecken<br>Minst en siffra<br>Inget namn<br>Får inte likna det förra: Sommar2019", val: [
      ["Sommar2020", "", 0, "Liknar det förra. Det gjorde Sommar2019 också."],
      ["Blomkål44", "", 1, "Godkänt. Dima N. är inne för första gången på 14 år."],
      ["Dima1234", "", 0, "Innehåller ett namn. Systemet visste inte att det fanns någon Dima."],
      ["hejhej", "", 0, "För kort. Annars ett bra tonfall."],
    ] },
    { fraga: "Dima N. skriver: ”Vad är det jag ser?”", val: [
      ["Dina kunder", "", 1, "Dima N. har 41 kunder. De har undrat."],
      ["Inget. Logga ut.", "", 0, "Dima N. loggar ut. Alla känner sig lugnare."],
    ] },
  ], bra: "Jag är inne. Jag går ut nu.", daligt: "Det gick inte. Det gör inget." },
  rabatt: { titel: "Priset till kund", steg: [
    { fraga: "Vilket är det lägsta priset Niklas får ge?", bild: "<small>Endast internt</small>En licens kostar oss <b>500 kr</b>Vi ska tjäna minst 100 kr på varje", val: [
      ["500 kr", "", 0, "Då tjänar ni ingenting. Niklas tycker att det låter rättvist."],
      ["600 kr", "", 1, "Rätt. Niklas skriver upp det på handen."],
      ["0 kr", "", 0, "Kunden känner sig mycket välkommen."],
    ] },
    { fraga: "Kunden säger ja till tio licenser för 600 kr styck. Vad tjänar ni?", val: [
      ["6 000 kr", "", 0, "Det är också vad Niklas skrev i rapporten."],
      ["1 000 kr", "", 1, "Rätt. Niklas kollar en gång till på handen."],
      ["Erfarenhet", "", 0, "Chefen använder redan det svaret."],
    ] },
  ], bra: "Tusen kronor! Det firar jag med att bjuda chefen på padel. Banan kostar 1 200.", daligt: "Jag gav bort dem. De frågade om de kunde få fler." },
};
// När man ber om en tjänst tillbaka: vad som händer, mätarna
const TJANST = {
  "Sassa": ["Sassa svarade på elva sekunder. Det var bättre än ditt hade blivit.", { F: 5 }],
  "Niklas": ["Niklas svarade. Till fel person, men den blev glad.", { F: 3 }],
  "Vidar": ["Vidar tog hand om det. Nu vet alla om det.", { F: 3, L: 2 }],
  "Dima N.": ["Dima N. tog hand om det. Ingen har hört talas om det sedan dess.", { F: 2, L: -2 }],
};

// ---------- Säljroboten ----------
const ROBOT_VEM = [["Alla", "Hej {förnamn}!"], ["Alla chefer", "Hej, beslutsfattare!"], ["Alla Anders", "Hej Anders!"]];
// Tonen, exemplet och ungefär hur många som blir arga
const ROBOT_TON = [
  ["Personlig", "Jag tänkte på dig i morse. Hur mår din {husdjur}?", 1900],
  ["Brådskande", "SISTA CHANSEN! Erbjudandet går ut innan du har läst klart.", 6400],
  ["Ödmjuk", "Förlåt att jag stör. Har du 15 minuter? Eller tio? Fem räcker.", 12],
];
// Sex svar per målgrupp, två åt gången. sjalv = [vad som händer, mätarna]. robot = [vad den skriver, vad som händer, mätarna].
// kop = vilken väg som ger en såld licens.
const ROBOT_SVAR = [
  [
    { fran: "Gunnel, 81", text: "Hej {förnamn}! Vilket vackert namn. Vem är du?", sjalv: ["Du ringer upp och förklarar. Det tar fyrtio minuter. Ni säljer inget till varandra.", { E: 10 }], robot: ["Jag är din {relation}.", "Gunnel har bjudit hem {relation} på middag.", { L: 2 }] },
    { fran: "En kommun", text: "Er fråga är registrerad. Handläggningstid: fyra år.", sjalv: ["Du tackar. Tacket är registrerat som ett nytt ärende.", { L: 1 }], robot: ["Har du hunnit titta på detta?", "Roboten frågar 400 gånger på en minut. De köper en licens för att få tyst.", { F: 3 }], kop: "robot" },
    { fran: "Autosvar", text: "Jag är på semester till den 14 augusti.", sjalv: ["Du önskar en trevlig semester. Autosvaret svarar.", { L: 0 }], robot: ["Tack för ditt snabba svar!", "De har nu skickat 3 100 mejl till varandra. Det räknas som en dialog.", { F: 4, L: 4 }] },
    { fran: "Er egen vd", text: "Varför får jag det här?", sjalv: ["Du skriver att du ville visa att det fungerar. Vd:n svarar: ”Bra.”", { F: 6 }], robot: ["Vad roligt att du är nyfiken på oss!", "Vd:n har bokat ett möte. Med dig.", { F: -6 }] },
    { fran: "En student", text: "Jag skriver en uppsats om dåliga säljmejl. Får jag använda ert?", sjalv: ["Du säger ja. Ni hamnar på omslaget.", { F: 3 }], robot: ["Självklart! Det kostar 900 kronor.", "Studenten betalar. Ingen vet hur det ska bokföras.", { F: 4 }] },
    { fran: "Någon som fyller år", text: "Tack! Ni är de enda som kom ihåg.", sjalv: ["Du skriver grattis. Det var det första sanna i hela utskicket.", { E: 8 }], robot: ["Grattis! Du har fyllt {ålder}.", "De blev ändå glada.", { F: 1 }] },
  ],
  [
    { fran: "En inköpschef", text: "Vi har pengar som måste ta slut före årsskiftet. Vad kostar ni?", sjalv: ["Du skickar ett pris. De tycker att det är för lågt, men köper en licens.", { F: 4 }], robot: ["Vad är din största smärta?", "Inköpschefen hinner göra av med pengarna någon annanstans.", { F: -3 }], kop: "sjalv" },
    { fran: "En mellanchef", text: "Intressant! Jag lyfter det internt.", sjalv: ["Du frågar till vem. Det blir tyst i tre veckor.", { F: -1 }], robot: ["Toppen! Då lyfter jag det också.", "Nu lyfts det i två bolag. Ingen vet hur tungt det är.", { F: 4, L: 6 }] },
    { fran: "En vd-assistent", text: "Vd:n läser inte mejl. Det gör jag. Jag har läst ert.", sjalv: ["Du ber om ursäkt och frågar vad som brukar fungera. Ni får en tid på torsdag.", { F: 5 }], robot: ["Hej, beslutsfattare!", "Assistenten har fattat ett beslut.", { F: -3 }] },
    { fran: "En annan säljrobot", text: "Tack för ditt mejl! Har du 15 minuter?", sjalv: ["Du pratar med en robot i elva minuter. Den tackar för ett givande samtal.", { E: -4 }], robot: ["Har DU 15 minuter?", "De kommer överens direkt. Ingen vet om vad. En licens är såld.", { F: 4 }], kop: "robot" },
    { fran: "En finanschef", text: "Vad tjänar vi på det här?", sjalv: ["Du räknar på det. Inget, visar det sig. De uppskattar att du räknade.", { F: 3, L: -4 }], robot: ["340 procent.", "Av vad, undrar finanschefen. Roboten svarar: ”Ja.”", { L: 6 }] },
    { fran: "En HR-chef", text: "Så fint att ni hör av er! Vi är en familj här.", sjalv: ["Du svarar att ni också är en familj. Ni kommer överens om att inte ses.", { E: 3 }], robot: ["Vad härligt! Vem är pappa?", "Roboten har fått ett jobberbjudande.", { F: -2 }] },
  ],
  [
    { fran: "Anders", text: "Det var länge sedan någon skrev bara till mig.", sjalv: ["Du låter det vara så. Anders köper en licens.", { F: 2 }], robot: ["Detsamma, {förnamn}!", "Anders är tyst en stund.", { F: -3 }], kop: "sjalv" },
    { fran: "Anders", text: "Vilken Anders menar du? Vi är fyra här.", sjalv: ["Du svarar att du menar just den här. Nu är tre Anders ledsna.", { F: -1 }], robot: ["Ja.", "Alla fyra har tackat ja till ett möte. Det är oklart med vem.", { F: 4, L: 3 }] },
    { fran: "Andrea", text: "Jag heter Andrea.", sjalv: ["Du ber om ursäkt. Andrea säger att det händer varje vecka.", { F: 2 }], robot: ["Tack, Anders!", "Andrea har börjat svara på det.", { F: -1 }] },
    { fran: "Anders sambo", text: "Anders är i stugan. Där finns ingen täckning. Det är därför han är där.", sjalv: ["Du hälsar så gott. Det låter som en bra stuga.", { E: 6 }], robot: ["Vad är adressen till stugan?", "Anders har flyttat längre in i skogen.", { F: -3 }] },
    { fran: "Föreningen Anders", text: "Vi har årsmöte på lördag. Vill ni komma och tala?", sjalv: ["Du talar för 340 personer. Alla heter Anders. En av dem köper.", { F: 4 }], robot: ["Gärna! Vad heter ni?", "Roboten blev vald till kassör.", { F: 2, L: 2 }], kop: "sjalv" },
    { fran: "Anders, jurist", text: "Varifrån har ni fått min adress?", sjalv: ["Du säger som det är. Anders blir så förvånad att han lägger ner saken.", { F: 3, L: -4 }], robot: ["Från dig, Anders.", "Anders har tagit fram ett papper.", { F: -5 }] },
  ],
];
// Dagen efter de första utskicken
const ROBOT_MEJL = [
  { fran: "Juridik", amne: "Ditt utskick", text: "Hundratusen personer undrar om de har sagt ja till det här. Har de det?", svar: "Roboten säger att de har det. Den var väldigt säker." },
  { fran: "IT", amne: "Din robot", text: "Din robot har bokat 214 möten i natt. Alla är med andra robotar. De verkar trivas.", svar: "Vad bra! Kan den ta mina möten också?" },
  { fran: "Marknad", amne: "Vilket genomslag!", text: "Hela {bransch} pratar om ditt mejl. Vi vet inte om det är bra. Kan du göra det igen?", svar: "Tack, {förnamn}! Det gör jag gärna." },
];

// När man inte får gå hem. En del i taget: nästa kommer när man trodde att man var klar.
const NATT = [
  [
    { fran: "Chefen", amne: "Presentationen till i morgon", text: "Jag har lovat ledningen 40 bilder till klockan åtta. Jag tänkte direkt på dig. Vad heter du nu igen?", svar: "Vad roligt! Jag börjar genast. Vad ska den handla om?" },
    { fran: "Chefen", amne: "Re: Presentationen till i morgon", text: "Snyggt! Kan du göra det blåa lite blåare? Och korta ner den till tre bilder.", svar: "Absolut. Här är tre bilder. Alla är mycket blå." },
    { fran: "Chefen", amne: "Re: Re: Presentationen till i morgon", text: "Perfekt. Vi tar den första versionen.", svar: "Den har jag kvar. Jag hade det på känn." },
  ],
  [
    { fran: "Ekonomi", amne: "Alla kvitton sedan 2019", text: "Vi behöver alla kvitton sedan 2019. I kväll. Sorterade efter färg.", svar: "Klart! De är vita." },
    { fran: "Ekonomi", amne: "Re: Alla kvitton sedan 2019", text: "Tack. Kan du sortera dem efter datum i stället?", svar: "Så klart. De har bleknat i den ordningen." },
    { fran: "Ekonomi", amne: "Re: Re: Alla kvitton sedan 2019", text: "Vi har hittat dem. De låg här hela tiden.", svar: "Vad skönt att vi letade tillsammans." },
  ],
];
const SIGNATUR = {
  "Vidar": ["I förtroende", "Account Executive · Skickat till 23 personer"],
  "IT": ["Mvh", "Svara inte på det här mejlet. Vi läser det inte."],
  "Pernilla, HR": ["Varma hälsningar", "HR · Vi är en familj"],
  "Hyresvärden": ["Hälsningar", ""],
  "Niklas": ["Ses på banan!", "Account Executive · Chefens dubbelpartner"],
  "Kort & Klöver": ["Lycka till!", "Spela lagom. Eller i alla fall här."],
  "Ekonomi": ["Vänligen", "Ekonomi · Spara miljön, skriv inte ut kvittot"],
  "Dima N.": ["/", "Senior Something"],
  "Chefen": ["Skickat från en golfbana", "Head of Corporate Accounts"],
  "Marknad": ["Kram", "Marknad · Vi berättar din historia"],
  "Ledningen": ["Tillsammans framåt", "Ledningen"],
  "Juridik": ["Med reservation", "Det här mejlet innebär inget åtagande."],
  "Sassa": ["Hälsningar", "Årets säljare, fyra år i rad"],
  "Jonas": ["Glada hälsningar!", "Corporate Accounts · Fråga mig gärna!"],
  "Jonas, med 14 på kopia": ["Glada hälsningar!", "Corporate Accounts · Fråga mig gärna!"],
  "Konkursförvaltaren, Åkerby Plåt": ["Med vänlig hälsning", "Advokat"],
};
// En rad när arbetsdagen är slut
// Tas i tur och ordning, så att två kvällar inte låter likadant
const KVALL = {
  natt: ["Du gick hem klockan 24. I morgon får du komma som vanligt.", "Klockan blev 24 igen. Städaren hälsade på dig vid namn.", "Klockan 24. Du har börjat ha en egen tandborste på kontoret."],
  obesvarat: ["Några mejl fick inget svar. Det märktes.", "Några undrar om du har slutat. En av dem hoppades.", "Det du inte hann i dag heter i morgon ”enligt mitt tidigare mejl”."],
  hjalp: ["Du hjälpte en kollega. Ditt eget jobb låg kvar och tittade på.", "Du är den alla frågar nu. Det var så det började för Sassa.", "Någon annan blev klar i dag tack vare dig."],
  jonas: ["Du fick mycket gjort. Jonas är kvar på kontoret.", "Jonas skickade en lägesrapport klockan 19. Du var inte med på bilden.", "Jonas tackade för förtroendet. Alla fjorton gångerna."],
  latsas: ["Allt är markerat som klart. Det är inte samma sak som klart.", "Listan är tom. Problemen har fått en annan lista.", "Allt är grönt i systemet. Chefen älskar grönt."],
  skjut: ["I morgon har du mer tid. Det hade du i går också.", "I morgon blir en lång dag. Du har byggt den själv.", "Du har nu ett tidigare jag som du är besviken på."],
  tomt: ["En lugn dag. Ingen tackade.", "Allt gjort. Det syns inte, för det är det som är meningen.", "Du gick hem i tid. En granne trodde att du hade fått sparken."],
};
const EXTRA_KONTROLL = { fran: "Ekonomi", amne: "Bara en liten kontroll", text: "Din siffra är högst i huset. Kan du visa var den kommer ifrån?", svar: "Den kommer från en väldigt bra dialog." };

// ---------- Tratten: raderna i säljsystemet ----------
const CRM = [
  ["Tallmo Trä", "Svarar inte"], ["Åkerby Plåt", "I konkurs"], ["Sjöviks Gummi", "Fel nummer"], ["Lundåsens Frys", "Bad oss sluta ringa"],
  ["Brännby El", "Har gått i pension"], ["Mossens Mejeri", "Trodde vi var banken"], ["Grindtorps Grus", "Okänt sedan 2019"], ["Kvarnby Hiss", "Fastnade mellan två möten"],
];
// När man ringer svarar alltid någon, en gång per kund. Samma ordning som raderna ovanför.
// Varje val är [det man säger, det som händer]. Händelsen har kundens svar och antingen ett nytt val
// eller ett slut: efter = ny status, ger = mätarna, kop = [antal licenser, ordet]. tur = chansen att det
// går bra, annars gäller miss. Ledtråden till rätt väg finns i statusen ovanför eller i hur kunden svarar.
const CRM_SAMTAL = [
  // Mamman vill bli sedd som en mamma
  { svar: "tra-1", val: [
    ["Jag ringer från Corporate Accounts.", { svar: "tra-2", efter: "Väntar på sin son" }],
    ["Det blir mest kaffe.", { svar: "tra-kaffe", val: [
      ["Licenser.", { svar: "tra-licens", efter: "Köper en licens", ger: { F: 2 }, kop: [1, "en licens"] }],
      ["Inget. Jag ville bara prata.", { svar: "tra-prata", efter: "Vill att du ringer på söndag", ger: { E: 12 } }],
    ] }],
  ] },
  // Psykologi: ingen har frågat hur det är
  { svar: "plat-1", val: [
    ["Ja! Fast åt andra hållet.", { svar: "plat-2", efter: "Fortfarande i konkurs" }],
    ["Nej. Hur har du det själv?", { svar: "plat-omtanke", efter: "Först i kön. Den är tom på pengar.", ger: { F: 4 } }],
  ] },
  // En frisör vet allt
  { svar: "gummi-1", val: [
    ["Ja, tack.", { svar: "gummi-tid", efter: "Klipptid på torsdag", ger: { E: 6 } }],
    ["Klipper du chefen på Sjöviks Gummi?", { svar: "gummi-skvaller", efter: "Ska säljas. Det har du inte hört.", ger: { F: 5 } }],
  ] },
  // Vill bara att någon lyssnar
  { svar: "frys-1", val: [
    ["Jag ringer för att bekräfta det.", { svar: "frys-2", efter: "Nöjda med att vi slutat", ger: { F: 3 } }],
    ["Ni kan inte säga nej till det här.", { svar: "frys-nej", efter: "Kunde säga nej", ger: { F: -4 } }],
  ] },
  // Ett gemensamt intresse, men bara om man är ärlig
  { svar: "el-1", val: [
    ["Har du någon budget?", { svar: "el-2", efter: "Vill gärna prata mer", ger: { E: 8 } }],
    ["Vad gör du hela dagen?", { svar: "el-fiskar", val: [
      ["Ja, jämt!", { svar: "el-ljuger", efter: "Vet att du inte fiskar", ger: { F: -3 } }],
      ["Nej, men jag vill lära mig.", { svar: "el-larling", efter: "Köper en licens och ett metspö", ger: { F: 2 }, kop: [1, "en licens"] }],
    ] }],
  ] },
  // Rädd för alla som vill ha pengar
  { svar: "mejeri-1", val: [
    ["Nej, det är en säljare.", { svar: "mejeri-2", efter: "Lättade", ger: { E: 4 } }],
    ["Vad vill banken?", { svar: "mejeri-betalt", val: [
      ["Ja, gärna.", { svar: "mejeri-bank", efter: "Tror att vi är banken", ger: { F: -3 } }],
      ["Inte i dag.", { svar: "mejeri-igen", efter: "Vill bli uppringda igen", ger: { F: 4 } }],
    ] }],
  ] },
  // Ren tur
  { svar: "grus-1", val: [
    ["Vad roligt! Hur fungerar det?", { svar: "grus-2", val: [
      ["Prova ”Sommar2019”.", { tur: .5, svar: "grus-ratt", efter: "Inloggade. Köper två till.", ger: { F: 3 }, kop: [2, "två licenser"], miss: { svar: "grus-fel", efter: "Utelåsta sedan nyss", ger: { F: -2 } } }],
      ["Jag skickar det till IT.", { svar: "grus-it", efter: "Väntar på IT sedan 2019" }],
    ] }],
    ["Då är det dags att förnya!", { svar: "grus-fornya", efter: "Vet inte vad de har köpt", ger: { F: -2 } }],
  ] },
  // Fastnade mellan två möten: allt utom ett möte fungerar
  { svar: "hiss-1", val: [
    ["Den blev klar precis nu.", { svar: "hiss-2", efter: "Köper fem licenser", ger: { F: 5, L: -6 }, kop: [5, "fem licenser"], mejl: true }],
    ["Vad är det ni behöver?", { svar: "hiss-behov", val: [
      ["Den kommer om en minut.", { svar: "hiss-2", efter: "Köper fem licenser", ger: { F: 5, L: -6 }, kop: [5, "fem licenser"], mejl: true }],
      ["Då bokar vi ett möte.", { svar: "hiss-mote", efter: "Fastnade mellan tre möten", ger: { F: -3 } }],
    ] }],
  ] },
];
const AFFAR_MEJL = { fran: "Chefen", amne: "Kvarnby Hiss", text: "Tack för din insats. Fem licenser är också licenser. Nu vill jag se dig göra det i stor skala.", svar: "Tack! Jag ringer alla jag inte har ringt." };
// Dagen efter att man har satt alla till "Dialog pågår"
const CRM_MEJL = [
  { fran: "Konkursförvaltaren, Åkerby Plåt", amne: "Er pågående dialog", text: "Enligt er har ni en dialog med bolaget. Det är nedlagt. Med vem pratar ni?", svar: "Med er, uppenbarligen. Hur ser er budget ut i år?" },
  { fran: "Lundåsens Frys", amne: "Sluta", text: "Ni ringer inte längre, men nu får vi nyhetsbrevet.", svar: "Tack för din återkoppling! Vi har registrerat den som ett intresse." },
];

// ---------- Rapporten: kalkylbladet som måste gå ihop ----------
// Chefen har redan sagt en summa uppåt. saknas = hur många miljoner för lite det är.
const RAPPORTER = {
  3: { namn: "Veckorapport_v1", saknas: 2 },
  6: { namn: "Månadsrapport_NY", saknas: 3 },
  8: { namn: "Kvartalsrapport_NY_NY", saknas: 4 },
};
// Den man har lagt miljonerna på hör av sig dagen efter
const RAPPORT_MEJL = {
  "Sassa": { fran: "Sassa", amne: "Min siffra", text: "Någon har ändrat min siffra. Jag sparar alla versioner. Alltid.", svar: "Oj, vad konstigt! Det måste vara systemet." },
  "Niklas": { fran: "Niklas", amne: "Min nya siffra", text: "Chefen gratulerade mig på padeln. Jag sa att det var du som hade räknat.", svar: "Det var så lite. Säg gärna inte det igen." },
  "Jonas": { fran: "Jonas", amne: "Jag har sålt!", text: "Jag ser att jag har sålt för miljoner. Vad roligt! Vad har jag sålt?", svar: "Grattis! Jag återkommer om vad." },
  "Övrigt": { fran: "Ekonomi", amne: "Vem är Övrigt?", text: "Övrigt är nu vår största kund. Har du ett telefonnummer?", svar: "Övrigt vill helst ha all kontakt genom mig." },
};

const MAPPEN = [
  ["pipeline_FINAL_v7_riktiga_siffror", "Alla rutor är tomma. Längst ner står det: Förlåt."],
  ["Nordvik_påminnelse", "De köper inget. De har aldrig köpt något. De vill ha produktbladet."],
  ["om_Jonas", "Be aldrig Jonas om något du inte vill ska bli gjort."],
  ["avskedstal_utkast_3", "Tack för den här tiden. Jag går vidare mot nya (skriv något här)."],
];
const JOBBEN = [
  ["Säljare, Corporate Accounts", "Start: måndag. Vi är en familj."],
  ["Säljare, annat bolag", "Samma sak, fast med bordtennis."],
  ["Fyrvaktare", "Inga möten. Tillsatt 1987."],
];
// Samma gäng båda veckorna. Det har hänt saker sedan sist.
const POKER_NAMN = { 1: ["Padelkungen_74", "LugnaAnna", "Kvartalet", "Inte_Chefen"], 2: ["Fd_Padelkungen_74", "OroligaAnna", "Kvartalet_2", "Absolut_Inte_Chefen"] };
// Kort & Klöver hör av sig tisdag vecka 2. Vad de skriver beror på hur det har gått.
const POKER_MEJL = {
  vann: { fran: "Kort & Klöver", amne: "Du är Guldmedlem!", text: "Grattis till en fin vecka! Du har blivit Guldmedlem. Det betyder att vi vill ha tillbaka pengarna.", bara: true },
  forlorat: { fran: "Kort & Klöver", amne: "Din personliga rådgivare", text: "Vi såg att det gick dåligt förra veckan. Du har fått en egen rådgivare. Den tycker att du ska fortsätta.", bara: true },
  inget: { fran: "Kort & Klöver", amne: "Vi saknar dig", text: "Du har inte spelat än. Vi är inte arga. Din föregångare spelade varje dag, och du vet hur det gick.", bara: true },
};
