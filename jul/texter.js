// =====================================================================
//  TOMTENS VERKSTAD AB – alla texter
//
//  Här finns allt som står och sägs i spelet: figurerna, våningarna,
//  julkalendern (24 luckor), nissarna man kan samla, ordrarna, nyheterna
//  och Tomtens genomgång i början.
//
//  Texter skrivs som t("svenska", "English"). Se sprak.js.
//
//  Repliker med ett id (till exempel "lucka-4") kan få en riktig röst:
//  skriptet jul/roster/skapa-roster.mjs gör en ljudfil per id. Finns
//  ingen ljudfil pratar figuren nissebabbel i stället.
// =====================================================================

// ---------- Figurerna och hur de låter ----------
//  babbel: bas = grundton (Hz), spann = hur mycket tonen hoppar,
//          tempo = stavelser per sekund, typ = "sine", "triangle", "square" eller "sawtooth"
const FIGURER = {
  tomten:   { namn: t("Tomten", "Santa"), babbel: { bas: 105, spann: 0.35, tempo: 7, typ: "triangle" } },
  tomtemor: { namn: t("Tomtemor", "Mrs. Claus"), babbel: { bas: 230, spann: 0.45, tempo: 9, typ: "triangle" } },
  bosse:    { namn: t("Bosse, Nissefacket", "Bosse, the Elf Union"), babbel: { bas: 150, spann: 0.5, tempo: 8, typ: "sawtooth" } },
  kenneth:  { namn: t("Kenneth, McNisse & Co", "Kenneth, McElf & Co"), babbel: { bas: 165, spann: 0.25, tempo: 12, typ: "square" } },
  gunnel:   { namn: t("Gunnel, logistikchef", "Gunnel, Head of Logistics"), babbel: { bas: 205, spann: 0.35, tempo: 10, typ: "triangle" } },
  berit:    { namn: t("Berit, inslagningen", "Berit, Wrapping"), babbel: { bas: 220, spann: 0.4, tempo: 9, typ: "sine" } },
  ronja:    { namn: t("Ronja, renarnas talesren", "Ronja, reindeer spokesdeer"), babbel: { bas: 185, spann: 0.6, tempo: 8, typ: "sawtooth" } },
  jonny:    { namn: t("Jonny från IT", "Jonny from IT"), babbel: { bas: 140, spann: 0.3, tempo: 11, typ: "square" } },
  morfar:   { namn: t("Morfar från Bajsbyn", "Grandpa from Poop Village"), babbel: { bas: 115, spann: 0.55, tempo: 6, typ: "triangle" } },
  rut:      { namn: t("Rut, revisor", "Ruth, auditor"), babbel: { bas: 195, spann: 0.2, tempo: 10, typ: "sine" } },
  lucia:    { namn: t("Linnea, Lucia", "Linnea, Lucia"), babbel: { bas: 300, spann: 0.4, tempo: 8, typ: "sine" } },
  nicki:    { namn: t("Nicki, nissefluencer", "Nicki, elfluencer"), babbel: { bas: 260, spann: 0.7, tempo: 13, typ: "triangle" } },
  direktiv: { namn: t("Dr. Direktiv, EU", "Dr. Directive, EU"), babbel: { bas: 130, spann: 0.15, tempo: 9, typ: "square" } },
  bygglov:  { namn: t("Bygglovshandläggaren", "The Planning Officer"), babbel: { bas: 145, spann: 0.15, tempo: 8, typ: "sine" } },
  viktor:   { namn: t("Viktor Växt, Hockeyklubban Ventures", "Victor Growth, Hockey Stick Ventures"), babbel: { bas: 125, spann: 0.3, tempo: 11, typ: "sawtooth" } },
  sixten:   { namn: t("Sixten Sälj, Sälj & Sälj AB", "Sid Sell, Sell & Sell Ltd"), babbel: { bas: 175, spann: 0.65, tempo: 14, typ: "square" } },
  barn:     { namn: t("Barnet", "The child"), babbel: { bas: 340, spann: 0.5, tempo: 12, typ: "triangle" } },
  nisse:    { namn: t("En nisse", "An elf"), babbel: { bas: 240, spann: 0.5, tempo: 11, typ: "triangle" } },
};

// ---------- Våningarna (siffrorna för dem finns i game.js) ----------
const VANINGAR_TEXT = [
  { namn: t("Verkstan", "The Workshop"), ikon: "🔨", om: t("Leksaker snickras för hand. Mest tåg.", "Toys made by hand. Mostly trains.") },
  { namn: t("Inslagningen", "Wrapping"), ikon: "🎀", om: t("Allt som kan slås in slås in. Även nissar ibland.", "Everything that can be wrapped is wrapped. Sometimes elves.") },
  { namn: t("Pepparkaksfabriken", "Gingerbread Factory"), ikon: "🍪", om: t("Doftar jul. Och lite bränt.", "Smells of Christmas. And a bit burnt.") },
  { namn: t("Strumpstickeriet", "Sock Knitting"), ikon: "🧦", om: t("Mjuka paket. Ingen vill ha dem. Alla får dem.", "Soft presents. Nobody wants them. Everybody gets them.") },
  { namn: t("Renstallet", "The Reindeer Stable"), ikon: "🦌", om: t("Renarna levererar. Om de får friskvård.", "The reindeer deliver. If they get their wellness allowance.") },
  { namn: t("Black Friday-lagret", "Black Friday Warehouse"), ikon: "📦", om: t("Allt ska bort. Ingen vet vad det är.", "Everything must go. Nobody knows what it is.") },
  { namn: t("IT-avdelningen", "IT Department"), ikon: "💻", om: t("Har ni testat att starta om julen?", "Have you tried turning Christmas off and on again?") },
  { namn: t("Konsultfirman", "The Consultants"), ikon: "📊", om: t("Gör klappar av PowerPoint. Fakturerar per bild.", "Turns slide decks into presents. Bills per slide.") },
  { namn: t("Poddstudion", "The Podcast Studio"), ikon: "🎙️", om: t("Tomtemor pratar. Klapparna kommer från sponsorer.", "Mrs. Claus talks. The presents come from sponsors.") },
  { namn: t("Rymdbasen", "The Space Base"), ikon: "🚀", om: t("Klappar till Mars. Barnen där har varit snälla.", "Presents for Mars. The kids there have been good.") },
];

// ---------- Tomtens genomgång i början ----------
const TUTORIAL = [
  { id: "tutorial-1", vem: "tomten", knapp: t("Okej …", "Okay …"),
    text: t("Hej. Jag är Tomten. Jag är sjukskriven. Utbränd. Läkaren säger att jag måste vila till efter jul. Så nu är det du som är chef.",
            "Hi. I'm Santa. I'm on sick leave. Burnt out. The doctor says I have to rest until after Christmas. So now you're the boss.") },
  { id: "tutorial-2", vem: "tomten", mal: "bank",
    text: t("Det här är klappmaskinen. Tryck på den röda knappen, så blir det en klapp. Tryck fem gånger.",
            "This is the present machine. Press the red button and out comes a present. Press it five times.") },
  { id: "tutorial-3", vem: "tomten", mal: "uppgradera",
    text: t("Bra. Nu har du råd att uppgradera verkstan. Tryck på den gröna knappen.",
            "Good. Now you can afford to upgrade the workshop. Tap the green button.") },
  { id: "tutorial-4", vem: "tomten", mal: "persek", knapp: t("Smart", "Clever"),
    text: t("Ser du siffran högst upp? Nissarna jobbar av sig själva. Även när du inte spelar. Det är mer än vad jag gjorde.",
            "See the number at the top? The elves work on their own. Even when you're not playing. That's more than I ever did.") },
  { id: "tutorial-5", vem: "tomten", mal: "order", knapp: t("Uppfattat", "Got it"),
    text: t("Här står dagens order. Klara den, så får du en belöning. Det finns alltid en ny.",
            "This is today's order. Finish it and you get a reward. There's always a new one.") },
  { id: "tutorial-6", vem: "tomten", mal: "lucka", knapp: t("God bättring!", "Get well soon!"),
    text: t("Och varje dag i december öppnar du en lucka. Då händer det saker. Oftast dåliga. Nu ska jag lägga mig. Ring inte.",
            "And every day in December you open a door in the calendar. Things happen. Mostly bad things. Now I'm going to bed. Don't call.") },
];

// ---------- Julkalendern ----------
//  Varje lucka har två val. Effekterna:
//    klappar: N     får lika många klappar som verkstaden gör på N minuter
//    kostar: N      kostar lika många klappar som verkstaden gör på N minuter
//    boost: { x, min, avd?, efter?, namn }   allt (eller en våning) går x gånger fortare i min minuter
//                   (efter = börjar så många minuter senare)
//    guldren: { x, min }   guldrenen kommer x gånger oftare
//    perm: { alla: %, avd: [nr, %] }        för alltid
//    kort: "id"     ett nissekort
//    post: N        N brev med nissepost (en slumpad nisse i varje)
const LUCKOR = [
  { vem: "tomten", rubrik: t("Sjukintyget", "The Sick Note"),
    text: t("Läkaren har skrivit ”akut julutmattning”. Jag ska vila, dricka varm saft och inte titta på önskelistor. Nycklarna ligger under dörrmattan. Lösenordet till datorn är tomten123.",
            "The doctor wrote ”acute Christmas exhaustion”. I'm to rest, drink warm cordial and not look at wish lists. The keys are under the doormat. The computer password is santa123."),
    val: [
      { text: t("💌 Skicka ett krya-på-dig-kort", "💌 Send a get-well card"), effekt: { kort: "tomten" },
        svar: t("Åh. Ett kort. Ingen har skickat ett kort till mig förut. Det är alltid jag som skickar.", "Oh. A card. Nobody has ever sent me a card. I'm always the one sending.") },
      { text: t("📞 Fråga om han kan jobba hemifrån", "📞 Ask if he can work from home"), effekt: { klappar: 15 },
        svar: t("Jag har ingen dator. Jag har en julbock. Och den svarar inte på mejl.", "I don't have a computer. I have a straw goat. And it doesn't answer emails.") },
    ] },
  { vem: "bosse", rubrik: t("Nissefacket", "The Elf Union"),
    text: t("Nissefacket går ut i strejk! Vi kräver risgrynsgröt på arbetstid, med smörklick, och en mandel som ingen får hitta. Vi har förhandlat sedan 1847. Det är dags nu.",
            "The Elf Union is on strike! We demand rice pudding during working hours, with a knob of butter, and an almond nobody is allowed to find. We've been negotiating since 1847. The time is now."),
    val: [
      { text: t("🥣 Ge dem gröt", "🥣 Give them pudding"), effekt: { kostar: 10, boost: { x: 1.25, min: 240, namn: t("Gröt", "Pudding") }, kort: "bosse" },
        svar: t("Gröt! Med smör! Det här är en historisk dag för nissarörelsen.", "Pudding! With butter! This is a historic day for the elf movement.") },
      { text: t("📋 Tillsätt en utredning", "📋 Set up an inquiry"), effekt: { boost: { x: 0.8, min: 30, namn: t("Surnissar", "Sulking elves") } },
        svar: t("En utredning. Jaha. Den blir klar i januari. 2031. Vi surar så länge.", "An inquiry. Right. It'll be done in January. 2031. We'll sulk until then.") },
    ] },
  { vem: "gunnel", rubrik: t("Black Friday", "Black Friday"),
    text: t("Black Friday var förra veckan, men ingen har sagt det till internet. Vi har fått fyrtiotusen beställningar på en eltandborste med Bluetooth. Den kan spela musik. Ingen vet varför.",
            "Black Friday was last week, but nobody told the internet. We've got forty thousand orders for an electric toothbrush with Bluetooth. It plays music. Nobody knows why."),
    val: [
      { text: t("🏃 Kör dubbla skift", "🏃 Run double shifts"), effekt: { boost: [{ x: 3, min: 20, namn: t("Dubbla skift", "Double shifts") }, { x: 0.7, min: 20, efter: 20, namn: t("Trötta nissar", "Tired elves") }] },
        svar: t("Dubbla skift! Nissarna jublar. Nej förresten, de gråter. Svårt att höra skillnad.", "Double shifts! The elves are cheering. No wait, they're crying. Hard to tell the difference.") },
      { text: t("🚫 Skriv ”Slutsålt” på hemsidan", "🚫 Put ”Sold out” on the website"), effekt: { perm: { alla: 3 } },
        svar: t("Det funkade. Nu vill alla ha den ännu mer. Den finns inte. Den har aldrig funnits.", "It worked. Now everyone wants it even more. It doesn't exist. It never has.") },
    ] },
  { vem: "ronja", rubrik: t("Friskvårdsbidraget", "The Wellness Allowance"),
    text: t("Vi renar springer jorden runt på en natt. Vi vill ha gymkort, massage och ett sånt där skrivbord man står vid. Och havremjölk.",
            "We reindeer run around the world in one night. We want gym memberships, massages and one of those standing desks. And oat milk."),
    val: [
      { text: t("💪 Ge dem friskvårdsbidrag", "💪 Give them the allowance"), effekt: { kostar: 20, perm: { avd: [4, 50] } },
        svar: t("Tack! Jag har redan bokat yoga. Det heter ren-yoga. Vi uppfann det precis.", "Thanks! I've already booked yoga. It's called deer yoga. We just invented it.") },
      { text: t("🛷 Säg att släden ÄR träning", "🛷 Tell them the sleigh IS exercise"), effekt: { boost: { x: 0.9, min: 60, namn: t("Sura renar", "Grumpy reindeer") }, klappar: 5 },
        svar: t("Vi har pratat med facket. Facket har pratat med Bosse. Bosse är upprörd. Bosse är alltid upprörd.", "We've spoken to the union. The union spoke to Bosse. Bosse is upset. Bosse is always upset.") },
    ] },
  { vem: "kenneth", rubrik: t("Konsulten", "The Consultant"),
    text: t("Hej! Kenneth, McNisse och company. Vi har analyserat er julglädje och ser en effektiviseringspotential på trettiofyra procent. Jag har tagit med en PowerPoint. Den har tvåhundratolv sidor.",
            "Hi! Kenneth, McElf and company. We've analysed your Christmas joy and see an efficiency potential of thirty-four percent. I brought a slide deck. It has two hundred and twelve slides."),
    val: [
      { text: t("💼 Anlita honom", "💼 Hire him"), effekt: { kostar: 30, perm: { alla: 15 }, kort: "kenneth" },
        svar: t("Fantastiskt. Första steget: vi byter namn på julen till Q4-firandet.", "Fantastic. Step one: we rename Christmas to the Q4 celebration.") },
      { text: t("☕ Bjud på kaffe och visa ut honom", "☕ Offer him coffee and show him out"), effekt: { kostar: 2 },
        svar: t("Okej. Jag lämnar mitt visitkort. Och en faktura för mötet. Och för kaffet.", "Okay. I'll leave my card. And an invoice for the meeting. And the coffee.") },
    ] },
  { vem: "tomtemor", rubrik: t("Podden", "The Podcast"),
    text: t("Jag har startat en podd! Den heter Mitt liv med en tomte. Första avsnittet är tre timmar långt och handlar om hur han lämnar strumpor på golvet. Röda strumpor. Överallt.",
            "I've started a podcast! It's called My Life with Santa. The first episode is three hours long and it's about how he leaves socks on the floor. Red socks. Everywhere."),
    val: [
      { text: t("🎙️ Var gäst i podden", "🎙️ Be a guest on the podcast"), effekt: { boost: { x: 1.5, min: 120, namn: t("Reklam i podden", "Podcast ads") }, kort: "tomtemor" },
        svar: t("Underbart! Vi börjar med din barndom. Och sen pratar vi om min.", "Wonderful! We'll start with your childhood. And then we'll talk about mine.") },
      { text: t("🎧 Säg att du redan lyssnar", "🎧 Say you already listen"), effekt: { klappar: 10 },
        svar: t("Vilket avsnitt då? Det finns bara ett. Och det är inte ute än.", "Which episode? There's only one. And it isn't out yet.") },
    ] },
  { vem: "berit", rubrik: t("Tejpkrisen", "The Tape Crisis"),
    text: t("Tejpen är slut. Det finns tejp i Kina, men leveranstiden är sex veckor. Jag har börjat slå in med plåster.",
            "We're out of tape. There's tape in China, but delivery takes six weeks. I've started wrapping with plasters."),
    val: [
      { text: t("✈️ Expressfrakta tejp", "✈️ Express-ship tape"), effekt: { kostar: 15, boost: { x: 3, min: 180, avd: 1, namn: t("Ny tejp", "New tape") } },
        svar: t("Tejp! Jag har inte varit så här glad sedan 1998. Då fick vi också tejp.", "Tape! I haven't been this happy since 1998. We got tape then too.") },
      { text: t("🩹 Kör på med plåster", "🩹 Keep going with plasters"), effekt: { boost: { x: 0.7, min: 60, avd: 1, namn: t("Plåster", "Plasters") }, kort: "berit" },
        svar: t("Okej. Barnen kommer att tro att klapparna har slagit sig. Men jag fixar det. Jag fixar alltid det.", "Okay. The kids will think the presents hurt themselves. But I'll manage. I always manage.") },
    ] },
  { vem: "jonny", rubrik: t("Mejlet", "The Email"),
    text: t("Någon har klickat på ett mejl från ”Tomten riktig inte bluff”. Nu är alla skärmar fulla av reklam för billiga renar. Och skrivaren har börjat prata.",
            "Someone clicked an email from ”Santa real not a scam”. Now every screen is full of ads for cheap reindeer. And the printer has started talking."),
    val: [
      { text: t("🔌 Starta om allt", "🔌 Restart everything"), effekt: { boost: { x: 0.5, min: 5, namn: t("Omstart", "Restarting") }, kort: "jonny" },
        svar: t("Har ni testat att stänga av julen och sätta på den igen? Nu funkar det. Rör ingenting.", "Have you tried turning Christmas off and on again? It works now. Don't touch anything.") },
      { text: t("🙈 Låtsas att inget har hänt", "🙈 Pretend nothing happened"), effekt: { boost: { x: 0.8, min: 120, namn: t("Reklam överallt", "Ads everywhere") }, klappar: 10 },
        svar: t("Okej. Men om skrivaren börjar sjunga, kom inte till mig.", "Fine. But if the printer starts singing, don't come to me.") },
    ] },
  { vem: "morfar", rubrik: t("Morfar hälsar på", "Grandpa Drops By"),
    text: t("Hej hej! Morfar här, från Bajsbyn. Jag tänkte bara titta in. Hoppsan, nu tappade jag visst några guldbajsar i maskinerna.",
            "Hello hello! Grandpa here, from Poop Village. Just thought I'd pop in. Whoops, I seem to have dropped some golden poops in the machines."),
    val: [
      { text: t("🧤 Plocka upp guldbajsarna", "🧤 Pick up the golden poops"), effekt: { klappar: 30 },
        svar: t("Tack, snälla du. De är värda en förmögenhet. Fråga inte varför.", "Thank you, dear. They're worth a fortune. Don't ask why.") },
      { text: t("✨ Låt dem ligga, det betyder tur", "✨ Leave them, it's good luck"), effekt: { guldren: { x: 2, min: 120 } },
        svar: t("Det sa min mormor också. Hon hade väldigt mycket tur. Och inget luktsinne.", "That's what my grandma said. She had a lot of luck. And no sense of smell.") },
    ] },
  { vem: "rut", rubrik: t("Bokföringen", "The Accounts"),
    text: t("Tomtens bokföring består av en skokartong med kvitton. Det äldsta är från 1847 och gäller ett pepparkaksmått. Det står ”representation” på det.",
            "Santa's accounts are a shoebox full of receipts. The oldest is from 1847 and is for a gingerbread cutter. It says ”entertainment” on it."),
    val: [
      { text: t("🧾 Gå igenom alla kvitton", "🧾 Go through every receipt"), effekt: { boost: { x: 0.7, min: 60, namn: t("Kvittojakt", "Receipt hunt") }, perm: { alla: 8 } },
        svar: t("Utmärkt. Jag har hittat elva tusen kronor i avdragsgilla tomteluvor.", "Excellent. I've found eleven thousand in tax-deductible elf hats.") },
      { text: t("🗑️ Släng skokartongen", "🗑️ Bin the shoebox"), effekt: { klappar: 20 },
        svar: t("Det där hörde jag inte. Jag hörde inte det. Hej då.", "I didn't hear that. I did not hear that. Goodbye.") },
    ] },
  { vem: "gunnel", rubrik: t("Snöstormen", "The Snowstorm"),
    text: t("Snöstorm! Släden kan inte lyfta och lagret svämmar över. Tre nissar har försvunnit i en snödriva. Vi tror att de har det bra.",
            "Snowstorm! The sleigh can't take off and the warehouse is overflowing. Three elves have disappeared into a snowdrift. We think they're fine."),
    val: [
      { text: t("❄️ Alla ut och skotta", "❄️ Everyone out shovelling"), effekt: { boost: [{ x: 0.5, min: 30, namn: t("Skottning", "Shovelling") }, { x: 2, min: 120, efter: 30, namn: t("Fria vägar", "Clear roads") }] },
        svar: t("Vi hittade de tre nissarna. De hade byggt en snölykta. Den var fin.", "We found the three elves. They'd built a snow lantern. It was nice.") },
      { text: t("☕ Fika tills det går över", "☕ Have coffee until it passes"), effekt: { boost: { x: 0.85, min: 60, namn: t("Långfika", "Long coffee break") }, kort: "fia" },
        svar: t("Fia har bakat. Ingen har sagt nej till Fias kanelbullar och överlevt.", "Fia has baked. Nobody has ever said no to Fia's cinnamon buns and lived.") },
    ] },
  { vem: "bosse", rubrik: t("Personalens julbord", "The Staff Christmas Party"),
    text: t("Det är dags för personalens julbord. Problemet är att ingen vill sitta bredvid Kenneth. Han pratar om synergier. Även när han äter.",
            "It's time for the staff Christmas party. The problem is nobody wants to sit next to Kenneth. He talks about synergies. Even while eating."),
    val: [
      { text: t("🍖 Stort julbord för alla", "🍖 A big feast for everyone"), effekt: { kostar: 30, perm: { alla: 10 } },
        svar: t("Sill, skinka och sju sorters kakor! Bosse har skrivit en sång. Den har fjorton verser.", "Herring, ham and seven kinds of biscuits! Bosse wrote a song. It has fourteen verses.") },
      { text: t("🥪 Mackor i fikarummet", "🥪 Sandwiches in the break room"), effekt: { boost: { x: 0.9, min: 120, namn: t("Besvikelse", "Disappointment") }, klappar: 10 },
        svar: t("Nissefacket har lämnat en formell protest. Den är skriven på en servett.", "The Elf Union has filed a formal protest. It's written on a napkin.") },
    ] },
  { vem: "lucia", rubrik: t("Lucia", "Lucia"),
    text: t("God morgon! Luciatåget har kommit till verkstaden. Vi har ljus i håret och sju verser kvar. Klockan är halv fem.",
            "Good morning! The Lucia procession is here at the workshop. We have candles in our hair and seven verses left. It's half past four in the morning."),
    val: [
      { text: t("🕯️ Sjung med", "🕯️ Sing along"), effekt: { boost: { x: 2, min: 60, namn: t("Luciastämning", "Lucia spirit") }, kort: "linnea" },
        svar: t("Natten går tunga fjät! Alla nissar är vakna nu. Mycket vakna.", "Night walks with heavy step! All the elves are awake now. Very awake.") },
      { text: t("😴 Låtsas sova", "😴 Pretend to be asleep"), effekt: { klappar: 10 },
        svar: t("Vi ser att du är vaken. Vi sjunger lite högre.", "We can see you're awake. We'll sing a bit louder.") },
    ] },
  { vem: "nicki", rubrik: t("Unboxingen", "The Unboxing"),
    text: t("Hej allihopa! Nicki här! Jag vill göra en unboxing av alla klappar. Live. Vi behöver bara öppna dem. Alla.",
            "Hi everyone! Nicki here! I want to do an unboxing of all the presents. Live. We just need to open them. All of them."),
    val: [
      { text: t("📱 Ja, kör!", "📱 Yes, go for it!"), effekt: { post: 2, boost: { x: 0.5, min: 60, avd: 1, namn: t("Slå in igen", "Rewrapping") } },
        svar: t("Wow, tolv miljoner visningar! Och Berit gråter i bakgrunden. Det är så äkta.", "Wow, twelve million views! And Berit is crying in the background. It's so authentic.") },
      { text: t("🙅 Nej tack", "🙅 No thanks"), effekt: { klappar: 8 },
        svar: t("Okej. Då gör jag en video om att jag inte fick. Den blir ännu större.", "Fine. Then I'll make a video about not being allowed. It'll be even bigger.") },
    ] },
  { vem: "direktiv", rubrik: t("Julklappsdirektivet", "The Present Directive"),
    text: t("Enligt julklappsdirektivet två tusen tjugosex snedstreck tjugofyra ska varje klapp ha en CE-märkning, en bruksanvisning på tjugofyra språk och en blankett om rimfrihet.",
            "Under the Present Directive twenty twenty-six slash twenty-four, every present must have a CE mark, instructions in twenty-four languages and a form declaring it rhyme-free."),
    val: [
      { text: t("📋 Följ direktivet", "📋 Follow the directive"), effekt: { kostar: 20, perm: { alla: 6 }, kort: "direktiv" },
        svar: t("Utmärkt. Ni är den första verkstaden som följer det. Ni är också den enda som har läst det.", "Excellent. You're the first workshop to comply. You're also the only one that read it.") },
      { text: t("🍪 Göm stämpeln i en pepparkaka", "🍪 Hide the stamp in a gingerbread"), effekt: { boost: { x: 1.3, min: 120, namn: t("Inga blanketter", "No forms") } },
        svar: t("Jag ser ingen stämpel. Jag ser bara en mycket god pepparkaka. Jag tar den som bevis.", "I see no stamp. I only see a very tasty gingerbread. I'll keep it as evidence.") },
    ] },
  { vem: "jonny", rubrik: t("AI-önskelistorna", "The AI Wish Lists"),
    text: t("Barnen har börjat skriva önskelistor med AI. Vi har fått fyrahundratusen önskningar om en riktig dinosaurie. Men liten. Och snäll. Och som kan städa.",
            "The kids have started writing wish lists with AI. We've had four hundred thousand wishes for a real dinosaur. But small. And kind. And able to tidy up."),
    val: [
      { text: t("🦕 Bygg dinosaurier", "🦕 Build dinosaurs"), effekt: { boost: { x: 3, min: 120, avd: 0, namn: t("Dinosaurier", "Dinosaurs") } },
        svar: t("Den första kan städa. Den städade bort den andra. Vi jobbar på det.", "The first one can tidy. It tidied away the second one. We're working on it.") },
      { text: t("✍️ Svara med ett brev", "✍️ Reply with a letter"), effekt: { klappar: 20 },
        svar: t("Jag bad AI:n skriva svaret. Den önskade sig också en dinosaurie.", "I asked the AI to write the reply. It wished for a dinosaur too.") },
    ] },
  { vem: "ronja", rubrik: t("Renbandet", "The Reindeer Band"),
    text: t("Vi renar har startat ett band. Vi heter Rudolf Hjälp. Vi har en låt. Den är elva minuter lång och handlar om snö.",
            "We reindeer have started a band. We're called Rudolph Help. We have one song. It's eleven minutes long and it's about snow."),
    val: [
      { text: t("🎸 Låt dem spela på julfesten", "🎸 Let them play at the party"), effekt: { boost: { x: 1.5, min: 120, namn: t("Rock i stallet", "Rock in the stable") }, kort: "ronja" },
        svar: t("Tack! Låten heter Snö, del ett. Del två är tolv minuter.", "Thanks! The song is called Snow, part one. Part two is twelve minutes.") },
      { text: t("🎧 Köp öronproppar till alla", "🎧 Buy earplugs for everyone"), effekt: { kostar: 5, perm: { avd: [4, 20] } },
        svar: t("Vi märker att ingen lyssnar. Vi spelar för oss själva. Det är det som är konst.", "We can tell nobody's listening. We play for ourselves. That's what art is.") },
    ] },
  { vem: "kenneth", rubrik: t("Uppföljningen", "The Follow-up"),
    text: t("Hej igen! Vi har gjort en uppföljning. Vi föreslår att nissarna jobbar hemifrån. Från Nordpolen. Där de redan är.",
            "Hi again! We've done a follow-up. We propose the elves work from home. From the North Pole. Where they already are."),
    val: [
      { text: t("✅ Godkänn förslaget", "✅ Approve the proposal"), effekt: { kostar: 25, perm: { alla: 12 } },
        svar: t("Utmärkt. Det blir fyrtioåtta tusen kronor. Plus moms. Plus kaffet.", "Excellent. That'll be forty-eight thousand. Plus VAT. Plus the coffee.") },
      { text: t("🔒 Byt lås på dörren", "🔒 Change the locks"), effekt: { boost: { x: 1.2, min: 60, namn: t("Konsultfritt", "Consultant-free") } },
        svar: t("Jag har en nyckel. Jag gjorde en kopia förra gången. Det var en del av analysen.", "I have a key. I made a copy last time. It was part of the analysis.") },
    ] },
  { vem: "tomtemor", rubrik: t("Avsnitt två", "Episode Two"),
    text: t("Nu har podden fjorton lyssnare! En av dem är jag. En är Tomten. Han lyssnar i smyg från sjuksängen och skriver arga kommentarer.",
            "The podcast now has fourteen listeners! One of them is me. One is Santa. He listens secretly from his sickbed and writes angry comments."),
    val: [
      { text: t("📣 Sponsra podden", "📣 Sponsor the podcast"), effekt: { kostar: 20, perm: { avd: [8, 50] } },
        svar: t("Det här avsnittet sponsras av Tomtens Verkstad. Klappar som inte går sönder. Oftast.", "This episode is sponsored by Santa's Workshop. Presents that don't break. Usually.") },
      { text: t("⭐ Ge podden fem stjärnor", "⭐ Give it five stars"), effekt: { post: 1 },
        svar: t("Fem stjärnor! Nu har vi fem stjärnor och en stjärna. Den ena är från Tomten.", "Five stars! Now we have five stars and one star. The one is from Santa.") },
    ] },
  { vem: "bygglov", rubrik: t("Bygglovet", "The Building Permit"),
    text: t("Ert pepparkakshus är byggt utan bygglov. Taket lutar fel, fönstren är av godis och skorstenen är en polkagris.",
            "Your gingerbread house was built without a permit. The roof slopes the wrong way, the windows are made of sweets and the chimney is a candy cane."),
    val: [
      { text: t("📝 Sök bygglov i efterhand", "📝 Apply for a permit afterwards"), effekt: { kostar: 10, perm: { avd: [2, 40] } },
        svar: t("Handläggningstiden är fjorton veckor. Men jag ger er ett tillfälligt lov. För att det luktar så gott.", "Processing time is fourteen weeks. But I'll give you a temporary permit. Because it smells so nice.") },
      { text: t("😋 Ät upp beviset", "😋 Eat the evidence"), effekt: { boost: { x: 0.5, min: 60, avd: 2, namn: t("Uppätet", "Eaten") }, kort: "smulan" },
        svar: t("Vilket pepparkakshus? Jag ser inget pepparkakshus. Jag ser bara smulor. Och en nisse som heter Smulan.", "What gingerbread house? I don't see one. I only see crumbs. And an elf called Crumbs.") },
    ] },
  { vem: "gunnel", rubrik: t("Besiktningen", "The Inspection"),
    text: t("Släden har tid för besiktning. Vänster mede har glapp, och bromsljuset är ett lingon.",
            "The sleigh is due for its inspection. The left runner is loose, and the brake light is a lingonberry."),
    val: [
      { text: t("🔧 Laga allt", "🔧 Fix everything"), effekt: { kostar: 30, perm: { alla: 3, avd: [4, 30] } },
        svar: t("Godkänd! Utan anmärkning. Det har aldrig hänt förut. Besiktningsmannen grät lite.", "Passed! No remarks. That's never happened before. The inspector cried a little.") },
      { text: t("🍒 Behåll lingonet", "🍒 Keep the lingonberry"), effekt: { boost: { x: 1.2, min: 180, namn: t("Lingonljus", "Lingonberry light") } },
        svar: t("Godkänd med anmärkning. Anmärkningen är: lingon.", "Passed with a remark. The remark is: lingonberry.") },
    ] },
  { vem: "tomten", rubrik: t("Tomten tittar in", "Santa Pops In"),
    text: t("Jag är inte tillbaka. Jag bara … tittar. Är det där en ny maskin? Vem har sagt att man får ha nya maskiner?",
            "I'm not back. I'm just … looking. Is that a new machine? Who said we could have new machines?"),
    val: [
      { text: t("🛋️ Skicka hem honom", "🛋️ Send him home"), effekt: { boost: { x: 1.5, min: 180, namn: t("Lugn och ro", "Peace and quiet") } },
        svar: t("Okej, okej. Jag går. Men jag tar med mig en pepparkaka. Två.", "Okay, okay. I'm going. But I'm taking a gingerbread. Two.") },
      { text: t("📈 Visa siffrorna", "📈 Show him the numbers"), effekt: { perm: { alla: 5 } },
        svar: t("Hm. Det här är … bättre än när jag var här. Jag måste lägga mig igen.", "Hm. This is … better than when I was here. I need to lie down again.") },
    ] },
  { vem: "berit", rubrik: t("Dan före dopparedan", "The Day Before Christmas Eve"),
    text: t("Det är dan före dopparedan. Alla klappar ska vara inslagna i dag. Ingen har sovit. Sven har somnat stående.",
            "It's the day before Christmas Eve. Every present has to be wrapped today. Nobody has slept. Sven fell asleep standing up."),
    val: [
      { text: t("☕ Kaffe till alla", "☕ Coffee for everyone"), effekt: { kostar: 20, boost: { x: 3, min: 60, namn: t("Kaffe", "Coffee") } },
        svar: t("Kaffe! Nu kan vi slå in vad som helst. Jag har redan slagit in kaffebryggaren.", "Coffee! Now we can wrap anything. I've already wrapped the coffee maker.") },
      { text: t("😴 Alla får sova en timme", "😴 Everyone gets an hour's sleep"), effekt: { boost: [{ x: 0.5, min: 60, namn: t("Tupplur", "Nap") }, { x: 2, min: 240, efter: 60, namn: t("Utvilade", "Well rested") }] },
        svar: t("Tack. Sven sover fortfarande. Han står upp, men han sover.", "Thank you. Sven is still asleep. He's standing up, but he's asleep.") },
    ] },
  { vem: "tomten", rubrik: t("Julafton", "Christmas Eve"),
    text: t("God jul! Jag är frisk. Nästan. Släden är lastad, renarna har värmt upp och Kenneth har skickat en sista faktura. Tack för att du tog hand om allt.",
            "Merry Christmas! I'm well again. Almost. The sleigh is loaded, the reindeer have warmed up and Kenneth has sent one last invoice. Thank you for taking care of everything."),
    val: [
      { text: t("🛷 Skicka iväg släden!", "🛷 Send off the sleigh!"), effekt: { post: 3, boost: { x: 5, min: 120, namn: t("Julafton", "Christmas Eve") } },
        svar: t("Ho ho ho! Det var länge sedan jag sa det. Det känns bra. God jul, chefen!", "Ho ho ho! It's been a while since I said that. It feels good. Merry Christmas, boss!") },
      { text: t("🎁 Öppna en klapp själv", "🎁 Open a present yourself"), effekt: { kort: "julklappen", klappar: 60 },
        svar: t("Den är till dig. Det är en nisse. Han heter Julius. Han har väntat hela året.", "It's for you. It's an elf. His name is Julius. He's been waiting all year.") },
    ] },
];

// ---------- Nissarna man kan samla ----------
//  sallsynt: "vanlig", "ovanlig", "sallsynt" eller "legendarisk"
//  bonus: avd = en våning (0 = verkstan), alla = allt, tryck = när man trycker,
//         borta = timmar till som verkstaden jobbar när man är borta,
//         guldren = guldrenen kommer oftare
//  Bonusen räknas gånger kortets nivå (dubbletter höjer nivån, max 5).
const NISSAR = [
  { id: "sven", namn: "Sven", alder: 34, sallsynt: "vanlig", rock: "#5d7a9e", bonus: { avd: 0, procent: 10 },
    spec: t("Snickrar tåg. Bara tåg.", "Makes trains. Only trains."), gillar: t("Tåg", "Trains"), ogillar: t("Allt som inte är tåg", "Anything that isn't a train"),
    citat: t("Ett tåg till? Gärna.", "Another train? Gladly.") },
  { id: "mira", namn: "Mira", alder: 23, sallsynt: "vanlig", rock: "#9a6a9e", skagg: false, bonus: { avd: 1, procent: 10 },
    spec: t("Knyter rosetter med tårna.", "Ties bows with her toes."), gillar: t("Glitter", "Glitter"), ogillar: t("Presentpåsar", "Gift bags"),
    citat: t("En rosett säger mer än tusen ord.", "A bow says more than a thousand words.") },
  { id: "bosse", namn: "Bosse", alder: 61, sallsynt: "ovanlig", rock: "#a14a3a", skaggFarg: "#d8d2c4", bonus: { alla: 3 },
    spec: t("Ordförande i Nissefacket sedan 1987.", "Chairman of the Elf Union since 1987."), gillar: t("Gröt, kollektivavtal", "Pudding, collective agreements"), ogillar: t("Måndagar, konsulter", "Mondays, consultants"),
    citat: t("Vad vill vi ha? Gröt! När vill vi ha den? Nu!", "What do we want? Pudding! When do we want it? Now!") },
  { id: "berit", namn: "Berit", alder: 52, sallsynt: "sallsynt", rock: "#3f8f6a", bonus: { avd: 1, procent: 50 },
    spec: t("Tejpar med slutna ögon.", "Tapes with her eyes closed."), gillar: t("Fredagsfika, ordning", "Friday coffee, order"), ogillar: t("Presentpåsar (”fusk”)", "Gift bags (”cheating”)"),
    citat: t("Jag har slagit in en cykel en gång. Det gick. Fråga inte hur.", "I once wrapped a bicycle. It worked. Don't ask how.") },
  { id: "gunnel", namn: "Gunnel", alder: 47, sallsynt: "ovanlig", rock: "#444c5c", luva: "#2b2b33", bonus: { alla: 4 },
    spec: t("Har ett kalkylark för allt. Även för kalkylark.", "Has a spreadsheet for everything. Even for spreadsheets."), gillar: t("Excel", "Excel"), ogillar: t("Förseningar", "Delays"),
    citat: t("Släden går klockan 18.00. Inte 18.01.", "The sleigh leaves at 18:00. Not 18:01.") },
  { id: "fia", namn: "Fia", alder: 39, sallsynt: "vanlig", rock: "#c08a3e", skagg: false, bonus: { avd: 2, procent: 15 },
    spec: t("Bakar kanelbullar under stress.", "Bakes cinnamon buns under stress."), gillar: t("Kardemumma", "Cardamom"), ogillar: t("Köpebullar", "Shop-bought buns"),
    citat: t("Har du ätit? Du ser hungrig ut. Ta två.", "Have you eaten? You look hungry. Take two.") },
  { id: "smulan", namn: "Smulan", alder: 8, sallsynt: "ovanlig", rock: "#b07840", skagg: false, bonus: { avd: 2, procent: 30 },
    spec: t("Smakar av varje pepparkaka. För kvalitetens skull.", "Tastes every gingerbread. For quality control."), gillar: t("Pepparkakor", "Gingerbread"), ogillar: t("Russin", "Raisins"),
    citat: t("Den här var trasig. Jag fick äta den.", "This one was broken. I had to eat it.") },
  { id: "stickan", namn: "Stickan", alder: 88, sallsynt: "vanlig", rock: "#6a8f3e", bonus: { avd: 3, procent: 15 },
    spec: t("Stickar en strumpa i minuten.", "Knits a sock a minute."), gillar: t("Ullgarn", "Wool"), ogillar: t("Akryl", "Acrylic"),
    citat: t("Mjuka paket är de bästa paketen. Säg emot mig.", "Soft presents are the best presents. Fight me.") },
  { id: "ronja", namn: "Ronja", alder: 6, sallsynt: "sallsynt", ren: true, bonus: { avd: 4, procent: 60 },
    spec: t("Talesren och sångerska i Rudolf Hjälp.", "Spokesdeer and singer in Rudolph Help."), gillar: t("Havremjölk, yoga", "Oat milk, yoga"), ogillar: t("Uppförsbackar", "Uphill"),
    citat: t("Vi är inte dragdjur. Vi är leveranspartners.", "We're not draught animals. We're delivery partners.") },
  { id: "jonny", namn: "Jonny", alder: 29, sallsynt: "ovanlig", rock: "#2f3b52", luva: "#1f6fd0", skagg: false, bonus: { avd: 6, procent: 40 },
    spec: t("Kan starta om vad som helst.", "Can restart anything."), gillar: t("Energidryck", "Energy drinks"), ogillar: t("Skrivare", "Printers"),
    citat: t("Har du testat att stänga av och sätta på den?", "Have you tried turning it off and on again?") },
  { id: "kenneth", namn: "Kenneth", alder: 31, sallsynt: "sallsynt", rock: "#33415c", luva: "#33415c", skagg: false, tillbehor: ["glasogon", "slips"], bonus: { avd: 7, procent: 80 },
    spec: t("Gör en PowerPoint av allt. Även av den här texten.", "Makes slides of everything. Even of this text."), gillar: t("Synergier", "Synergies"), ogillar: t("Pauser", "Breaks"),
    citat: t("Låt oss ta det offline och återkomma med en roadmap.", "Let's take that offline and circle back with a roadmap.") },
  { id: "tomtemor", namn: t("Tomtemor", "Mrs. Claus"), alder: 64, sallsynt: "sallsynt", figur: "tomtemor", bonus: { avd: 8, procent: 80 },
    spec: t("Podcastvärd. Har alltid något att berätta.", "Podcast host. Always has something to say."), gillar: t("Mikrofoner", "Microphones"), ogillar: t("Strumpor på golvet", "Socks on the floor"),
    citat: t("Och det här är något jag aldrig har berättat förut. Förutom i förra avsnittet.", "And this is something I've never told anyone before. Except in the last episode.") },
  { id: "linnea", namn: "Linnea", alder: 12, sallsynt: "ovanlig", figur: "lucia", bonus: { tryck: 50 },
    spec: t("Lucia. Kan sjunga och gå samtidigt.", "Lucia. Can sing and walk at the same time."), gillar: t("Lussekatter", "Saffron buns"), ogillar: t("Dragiga hallar", "Draughty halls"),
    citat: t("Natten går tunga fjät. Och jag har jobbat sedan fyra.", "Night walks with heavy step. And I've been working since four.") },
  { id: "direktiv", namn: t("Dr. Direktiv", "Dr. Directive"), alder: 57, sallsynt: "ovanlig", rock: "#1f3f8f", luva: "#1f3f8f", tillbehor: ["glasogon"], bonus: { borta: 2 },
    spec: t("Har läst alla EU-direktiv. Två gånger.", "Has read every EU directive. Twice."), gillar: t("Stämplar", "Stamps"), ogillar: t("Rim", "Rhymes"),
    citat: t("Jag är inte här för att förstöra julen. Jag är här för att stämpla den.", "I'm not here to ruin Christmas. I'm here to stamp it.") },
  { id: "tomten", namn: t("Tomten", "Santa"), alder: 1700, sallsynt: "legendarisk", figur: "tomten", bonus: { alla: 10 },
    spec: t("Sjukskriven. Ger råd från soffan.", "On sick leave. Gives advice from the sofa."), gillar: t("Lugn och ro, varm saft", "Peace and quiet, warm cordial"), ogillar: t("Önskelistor (just nu)", "Wish lists (right now)"),
    citat: t("Jag vilar bara ögonen. Det heter att tänka.", "I'm just resting my eyes. It's called thinking.") },
  { id: "julklappen", namn: "Julius", alder: 1, sallsynt: "legendarisk", rock: "#d4302c", luva: "#ffd23f", skagg: false, bonus: { alla: 15 },
    spec: t("Kom inslagen i ett paket. Vet inte hur.", "Arrived wrapped in a present. Doesn't know how."), gillar: t("Överraskningar", "Surprises"), ogillar: t("Saxar", "Scissors"),
    citat: t("Jag har väntat hela året. Det var mörkt i paketet.", "I've waited all year. It was dark in the box.") },
  { id: "gurra", namn: "Gurra", alder: 45, sallsynt: "vanlig", rock: "#7a5a3a", bonus: { avd: 0, procent: 12 },
    spec: t("Tappar hammaren tre gånger om dagen.", "Drops his hammer three times a day."), gillar: t("Sågspån", "Sawdust"), ogillar: t("Tummen (den gör ont)", "His thumb (it hurts)"),
    citat: t("Aj. Aj. Nej, det gick bra. Aj.", "Ow. Ow. No, I'm fine. Ow.") },
  { id: "lotta", namn: "Lotta", alder: 27, sallsynt: "vanlig", rock: "#d0688a", skagg: false, bonus: { avd: 1, procent: 12 },
    spec: t("Väljer omslagspapper efter klappens personlighet.", "Picks wrapping paper to match the present's personality."), gillar: t("Rutigt", "Tartan"), ogillar: t("Prickigt", "Polka dots"),
    citat: t("Den här klappen är en vinter-typ. Den ska ha blått.", "This present is a winter type. It needs blue.") },
  { id: "pelle", namn: "Pelle", alder: 19, sallsynt: "vanlig", rock: "#4a7fb0", skagg: false, bonus: { avd: 5, procent: 15 },
    spec: t("Kör truck. Ibland i rätt riktning.", "Drives the forklift. Sometimes forwards."), gillar: t("Pip-ljudet när man backar", "The beeping when reversing"), ogillar: t("Hyllor", "Shelves"),
    citat: t("Det där var inte jag. Det var trucken.", "That wasn't me. That was the forklift.") },
  { id: "doris", namn: "Doris", alder: 71, sallsynt: "ovanlig", rock: "#8a6aa8", skagg: false, bonus: { avd: 3, procent: 35 },
    spec: t("Har stickat en tröja till en ren. Den passade.", "Knitted a jumper for a reindeer. It fit."), gillar: t("Radioteater", "Radio plays"), ogillar: t("Tappade maskor", "Dropped stitches"),
    citat: t("Förr stickade vi med pinnar. Av is.", "In my day we knitted with needles. Made of ice.") },
  { id: "kalle", namn: "Kalle", alder: 33, sallsynt: "vanlig", rock: "#5a8a5a", bonus: { tryck: 20 },
    spec: t("Snabbaste fingrarna på Nordpolen.", "Fastest fingers at the North Pole."), gillar: t("Knappar", "Buttons"), ogillar: t("Pekskärmar som inte svarar", "Unresponsive touchscreens"),
    citat: t("Tryck, tryck, tryck. Det är min meditation.", "Tap, tap, tap. That's my meditation.") },
  { id: "sigge", namn: "Sigge", alder: 66, sallsynt: "vanlig", rock: "#6a6a7a", bonus: { borta: 1 },
    spec: t("Nattvakt. Har aldrig sett någon natt.", "Night watchman. Has never seen a night."), gillar: t("Termos", "Thermos"), ogillar: t("Larm", "Alarms"),
    citat: t("Allt lugnt. Jag tror. Jag sov.", "All quiet. I think. I was asleep.") },
  { id: "astrid", namn: "Astrid", alder: 41, sallsynt: "sallsynt", rock: "#c0c8d8", luva: "#e0e6f0", skagg: false, bonus: { avd: 9, procent: 100 },
    spec: t("Raketingenjör. Ritar ritningar på servetter.", "Rocket engineer. Draws blueprints on napkins."), gillar: t("Nedräkningar", "Countdowns"), ogillar: t("Tyngdlagen", "Gravity"),
    citat: t("Tio, nio, åtta … vänta, var är tomteluvan?", "Ten, nine, eight … wait, where's my hat?") },
  { id: "loke", namn: "Loke", alder: 13, sallsynt: "ovanlig", rock: "#2b2b33", luva: "#7a2b8a", skagg: false, bonus: { guldren: 30 },
    spec: t("Hittar guldrenar. Säger att han inte fuskar.", "Finds golden reindeer. Says he isn't cheating."), gillar: t("Glitter", "Glitter"), ogillar: t("Regler", "Rules"),
    citat: t("Guldrenen? Den kommer om tre sekunder. Lita på mig.", "The golden reindeer? It's coming in three seconds. Trust me.") },
  { id: "majken", namn: "Majken", alder: 79, sallsynt: "vanlig", rock: "#a87a5a", skagg: false, bonus: { avd: 2, procent: 12 },
    spec: t("Hittar alltid mer i skafferiet.", "Always finds more in the pantry."), gillar: t("Kakburkar", "Biscuit tins"), ogillar: t("Tomma kakburkar", "Empty biscuit tins"),
    citat: t("Vänta, jag har mer. Jag har alltid mer.", "Wait, I've got more. I always have more.") },
  { id: "nicki", namn: "Nicki", alder: 22, sallsynt: "ovanlig", rock: "#f07ab0", skagg: false, tillbehor: ["mobil"], bonus: { avd: 8, procent: 30 },
    spec: t("Filmar allt. Har aldrig sett något utan skärm.", "Films everything. Has never seen anything without a screen."), gillar: t("Likes", "Likes"), ogillar: t("Dåligt ljus", "Bad lighting"),
    citat: t("Glöm inte att gilla och prenumerera på julen!", "Don't forget to like and subscribe to Christmas!") },
];

// ---------- Ordrarna ----------
//  Först kommer de här i tur och ordning, sedan blir det nya hela tiden.
//  typ: tryck (tryck N gånger), niva (våning avd till nivå N), klappar (gör N klappar),
//       oppna (öppna våning avd), persek (N klappar i sekunden), guldren, lucka, nissar (ha N nissar)
const ORDER_FORST = [
  { typ: "tryck", mal: 10, beloning: { klappar: 20 }, text: t("Tryck 10 gånger på klappmaskinen", "Press the present machine 10 times") },
  { typ: "niva", avd: 0, mal: 5, beloning: { klappar: 60 }, text: t("Uppgradera Verkstan till nivå 5", "Upgrade the Workshop to level 5") },
  { typ: "klappar", mal: 250, beloning: { klappar: 100 }, text: t("Gör 250 klappar till Skellefteå", "Make 250 presents for Skellefteå") },
  { typ: "oppna", avd: 1, beloning: { post: 1 }, text: t("Öppna Inslagningen", "Open Wrapping") },
  { typ: "niva", avd: 0, mal: 10, beloning: { klappar: 300 }, text: t("Verkstan nivå 10 (då blir det dubbelt!)", "Workshop level 10 (that doubles it!)") },
  { typ: "niva", avd: 1, mal: 5, beloning: { klappar: 500 }, text: t("Uppgradera Inslagningen till nivå 5", "Upgrade Wrapping to level 5") },
  { typ: "persek", mal: 50, beloning: { post: 1 }, text: t("Kom upp i 50 klappar i sekunden", "Reach 50 presents per second") },
  { typ: "oppna", avd: 2, beloning: { klappar: 2000 }, text: t("Öppna Pepparkaksfabriken", "Open the Gingerbread Factory") },
  { typ: "lucka", beloning: { post: 1 }, text: t("Öppna en lucka i julkalendern", "Open a door in the calendar") },
  { typ: "guldren", beloning: { klappar: 3000 }, text: t("Fånga en guldren när den flyger förbi", "Catch a golden reindeer as it flies by") },
  { typ: "niva", avd: 2, mal: 10, beloning: { post: 1 }, text: t("Pepparkaksfabriken nivå 10", "Gingerbread Factory level 10") },
  { typ: "nissar", mal: 4, beloning: { klappar: 10000 }, text: t("Samla 4 olika nissar", "Collect 4 different elves") },
  { typ: "oppna", avd: 3, beloning: { post: 1 }, text: t("Öppna Strumpstickeriet", "Open Sock Knitting") },
];

// Orterna som får klappar i ordrarna som kommer sedan
const ORTER = [
  t("Skellefteå", "Skellefteå"), t("Kiruna", "Kiruna"), t("Ystad", "Ystad"), t("Gnesta", "Gnesta"), t("Bajsbyn", "Poop Village"),
  t("mormors lägenhet", "Grandma's flat"), t("grannen Sture", "Sture next door"), t("alla som heter Kent i Skövde", "everyone called Kent in Skövde"),
  t("Hässleholm", "Hässleholm"), t("Fjällbacka", "Fjällbacka"), t("Mars-stationen", "the Mars station"), t("en ubåt i Östersjön", "a submarine in the Baltic"),
  t("Tomtebo", "Tomtebo"), t("en fyr utanför Smögen", "a lighthouse off Smögen"), t("Rut på skattekontoret", "Ruth at the tax office"),
  t("hela Gotland", "all of Gotland"), t("Kenneths kontor (han har varit snäll)", "Kenneth's office (he's been good)"), t("Lappland", "Lapland"),
  t("Bullerbyn", "Noisy Village"), t("en igloo i Abisko", "an igloo in Abisko"), t("Pappa, som sover i soffan", "Dad, asleep on the sofa"),
];

// ---------- Dagens leverans: dit släden åker varje dag i december ----------
//  En leverans per dag (1–24 december). tema = hur slädturen ser ut:
//  by, stad, strand, oken, nordpol, rymd eller alla (lite av varje).
const LEVERANSER = [
  { ort: t("Kiruna", "Kiruna"), tema: "nordpol", om: t("Där är det mörkt redan klockan två. Renarna har pannlampa.", "It's dark there by two o'clock. The reindeer wear head torches.") },
  { ort: t("Göteborg", "Gothenburg"), tema: "stad", om: t("Det regnar. Det har regnat sedan 1987.", "It's raining. It has been raining since 1987.") },
  { ort: t("Oslo", "Oslo"), tema: "by", om: t("Norrmännen vill ha klapparna i ullstrumpor. Och lite brunost.", "The Norwegians want their presents in wool socks. And some brown cheese.") },
  { ort: t("Köpenhamn", "Copenhagen"), tema: "stad", om: t("Danskarna säger att de är mysigast i världen. Vi orkar inte bråka.", "The Danes say they're the cosiest in the world. We can't be bothered to argue.") },
  { ort: t("Helsingfors", "Helsinki"), tema: "by", om: t("Finländarna säger ingenting. Det betyder tack.", "The Finns say nothing. That means thank you.") },
  { ort: t("London", "London"), tema: "stad", om: t("Släden måste köra på vänster sida. Ingen vet varför.", "The sleigh has to drive on the left. Nobody knows why.") },
  { ort: t("Paris", "Paris"), tema: "stad", om: t("Varje klapp ska ha en liten baguette. Det står i avtalet.", "Every present needs a little baguette. It's in the contract.") },
  { ort: t("Rom", "Rome"), tema: "stad", om: t("Alla vägar leder hit. Det gör det lätt att hitta.", "All roads lead here. That makes it easy to find.") },
  { ort: t("Madrid", "Madrid"), tema: "strand", om: t("Här äter man middag klockan tio på kvällen. Släden får vänta.", "Dinner is at ten at night here. The sleigh will have to wait.") },
  { ort: t("Berlin", "Berlin"), tema: "stad", om: t("Klapparna måste vara inslagna i exakt nittio graders vinkel.", "The presents must be wrapped at exactly ninety degrees.") },
  { ort: t("Kairo", "Cairo"), tema: "oken", om: t("Pyramiderna har inga skorstenar. Vi släpper klapparna på toppen.", "The pyramids have no chimneys. We drop the presents on top.") },
  { ort: t("Nairobi", "Nairobi"), tema: "oken", om: t("Giraffer är lätta att leverera till. De når själva.", "Giraffes are easy to deliver to. They can reach.") },
  { ort: t("Kapstaden", "Cape Town"), tema: "strand", om: t("Det är sommar här. Tomten har shorts. Ingen vill se det.", "It's summer here. Santa is wearing shorts. Nobody wants to see that.") },
  { ort: t("Rio", "Rio"), tema: "strand", om: t("Alla dansar. Även renarna. Särskilt Rudolf.", "Everybody dances. Even the reindeer. Especially Rudolph.") },
  { ort: t("New York", "New York"), tema: "stad", om: t("Allt är större här. Till och med strumporna.", "Everything is bigger here. Even the stockings.") },
  { ort: t("Mexico City", "Mexico City"), tema: "oken", om: t("Här slår man sönder piñatas. Var snäll mot släden.", "They smash piñatas here. Be nice to the sleigh.") },
  { ort: t("Tokyo", "Tokyo"), tema: "stad", om: t("Tågen går på sekunden. Släden får inte vara sen.", "The trains run to the second. The sleigh mustn't be late.") },
  { ort: t("Peking", "Beijing"), tema: "stad", om: t("Kinesiska muren syns från släden. Den är lång. Vi kollade.", "You can see the Great Wall from the sleigh. It's long. We checked.") },
  { ort: t("Mumbai", "Mumbai"), tema: "stad", om: t("Tjugo miljoner människor och ett enda trafikljus.", "Twenty million people and a single traffic light.") },
  { ort: t("Sydney", "Sydney"), tema: "strand", om: t("Här firar man jul på stranden. Pingvinerna är avundsjuka.", "They celebrate Christmas on the beach here. The penguins are jealous.") },
  { ort: t("Reykjavik", "Reykjavik"), tema: "nordpol", om: t("Vulkanerna värmer skorstenarna. Akta byxorna.", "The volcanoes heat the chimneys. Mind your trousers.") },
  { ort: t("Bajsbyn", "Poop Village"), tema: "by", om: t("Ingen vet riktigt var den ligger. Men man känner när man är nära.", "Nobody knows exactly where it is. But you can tell when you're close.") },
  { ort: t("Månen", "The Moon"), tema: "rymd", om: t("Där bor inga barn. Men astronauterna har varit väldigt snälla.", "No children live there. But the astronauts have been very good.") },
  { ort: t("hela världen", "the whole world"), tema: "alla", om: t("Julafton! Nu åker vi överallt på en gång. Håll i mössan!", "Christmas Eve! Now we go everywhere at once. Hold on to your hat!") },
];

// Våningar som inte får öppnas än (de öppnar senare i december)
const BYGGLOV = [
  t("Väntar på bygglov från kommunen.", "Waiting for planning permission."),
  t("Kenneth fyller i en blankett. Den är lång.", "Kenneth is filling in a form. It's long."),
  t("Hantverkarna kommer ”nästa vecka”.", "The builders are coming ”next week”."),
  t("Ritningarna ligger på remiss.", "The plans are out for consultation."),
  t("Någon har tappat nyckeln. Den låg i skägget.", "Someone lost the key. It was in the beard."),
  t("Brandsyn. Tomten sa ”det är bara ljus”.", "Fire inspection. Santa said ”it's just candles”."),
];

// ---------- Små nyheter när man kommer tillbaka ----------
const NYHETER = [
  t("📰 Berit slog personbästa i tejpning.", "📰 Berit set a personal best in taping."),
  t("🧾 Konsulten har skickat en faktura. Den var lång.", "🧾 The consultant sent an invoice. It was long."),
  t("🦌 Renarna har repat. Grannarna har klagat.", "🦌 The reindeer had band practice. The neighbours complained."),
  t("🍪 Smulan åt en pepparkaka. Sedan en till.", "🍪 Crumbs ate a gingerbread. Then another."),
  t("🖨️ Skrivaren sa ”hej”. Jonny har dragit ur sladden.", "🖨️ The printer said ”hello”. Jonny pulled the plug."),
  t("🎙️ Tomtemor spelade in ett avsnitt om ingenting. Det blev fyra timmar.", "🎙️ Mrs. Claus recorded an episode about nothing. It ran four hours."),
  t("🧦 Stickan stickade en strumpa till en tusenfoting. Den behövde fler.", "🧦 Stickan knitted a sock for a centipede. It needed more."),
  t("🛋️ Tomten skrev ”jag vilar bara” i chattgruppen. Klockan tre i natt.", "🛋️ Santa wrote ”just resting” in the group chat. At 3 a.m."),
  t("📊 Kenneth har gjort ett diagram över hur många diagram han har gjort.", "📊 Kenneth made a chart of how many charts he's made."),
  t("🚀 Astrid har skjutit upp en raket. Den kom tillbaka med en meteorit och en kaffekopp.", "🚀 Astrid launched a rocket. It came back with a meteorite and a coffee cup."),
  t("☕ Kaffebryggaren gick sönder i tjugo minuter. Det var den värsta tiden i nissarnas liv.", "☕ The coffee maker broke for twenty minutes. The worst time of the elves' lives."),
  t("📦 Pelle backade in i en hylla. Hyllan backade inte.", "📦 Pelle reversed into a shelf. The shelf didn't reverse."),
  t("🎅 Tomten frågade om någon sett hans fjärrkontroll. Den låg i skägget.", "🎅 Santa asked if anyone had seen his remote. It was in his beard."),
  t("🥣 Bosse har skrivit ett nytt krav. Det handlar om kanel.", "🥣 Bosse has written a new demand. It's about cinnamon."),
  t("📱 Nicki gjorde en video om en snöflinga. Den fick fler visningar än julen.", "📱 Nicki made a video about a snowflake. It got more views than Christmas."),
  t("❄️ Det snöade. Gunnel har lagt in det i ett kalkylark.", "❄️ It snowed. Gunnel has entered it into a spreadsheet."),
  t("🔨 Gurra tappade hammaren. Tre gånger. Han mår bra.", "🔨 Gurra dropped his hammer. Three times. He's fine."),
  t("🌙 Sigge hade nattpass. Han rapporterar att det var mörkt.", "🌙 Sigge had the night shift. He reports that it was dark."),
  t("🎶 Någon spelade Last Christmas. Alla nissar är nu arga.", "🎶 Someone played Last Christmas. Every elf is now angry."),
  t("🐈 En katt har flyttat in i inslagningen. Den heter Göran och sover på tejpen.", "🐈 A cat has moved into Wrapping. His name is Gerald and he sleeps on the tape."),
];

// ---------- Övriga repliker ----------
const REPLIKER = {
  valkommen: [
    t("God morgon, chefen!", "Good morning, boss!"),
    t("Välkommen tillbaka, chefen!", "Welcome back, boss!"),
    t("Där är du ju, chefen!", "There you are, boss!"),
  ],
  guldren: [
    t("Guldren! Snyggt fångat!", "Golden reindeer! Nice catch!"),
    t("Pling! Den var snabb, men du var snabbare.", "Ping! It was fast, but you were faster."),
  ],
  // När en våning får en ny nisse (Gunnel säger det)
  anstalld: [
    t("Ny nisse anställd! Hon har många paket i luften.", "New elf hired! She's got a lot of parcels in the air."),
    t("Ny nisse! Han vill tänka utanför lådan. Lådan är ett paket.", "New elf! He wants to think outside the box. The box is a present."),
    t("Välkommen ombord! Vi är som en familj här. En familj med deadline.", "Welcome aboard! We're like a family here. A family with a deadline."),
    t("Ny nisse! En lagspelare som också kan jobba självständigt. Och tvärtom.", "New elf! A team player who can also work independently. And vice versa."),
    t("Ny kollega! Hon brinner för klappar. Brandsläckaren står i hörnet.", "New colleague! She's on fire for presents. The extinguisher is in the corner."),
    t("Ny nisse! Han har driv och go. Ingen vet vad det betyder.", "New elf! He's got drive and get-up-and-go. Nobody knows what that means."),
    t("Ny nisse! Vi plockar de lågt hängande frukterna först. Han är väldigt kort.", "New elf! We're picking the low-hanging fruit first. He's very short."),
    t("Välkommen! Här jobbar vi agilt. Det betyder att ingen vet vad som händer.", "Welcome! We work agile here. It means nobody knows what's going on."),
    t("Ny nisse! Hon vill ta ett helhetsgrepp om inslagningen.", "New elf! She wants to take a holistic approach to wrapping."),
    t("Ny nisse! Han har landat i sin roll. Med fallskärm.", "New elf! He has landed in his role. By parachute."),
    t("Ny kollega! Han ska sätta ner foten. Akta tårna.", "New colleague! He's going to put his foot down. Mind your toes."),
    t("Ny nisse! Hon tar bollen. Det var en julgranskula.", "New elf! She's running with the ball. It was a bauble."),
    t("Ny nisse anställd. Win-win, säger Kenneth. Ingen frågade.", "New elf hired. Win-win, says Kenneth. Nobody asked."),
    t("Ny nisse! Det finns inga dumma frågor. Utom ”när är det lunch?”.", "New elf! There are no stupid questions. Except ”when's lunch?”."),
    t("Ny nisse! Hon har ett brett kontaktnät. Mest renar.", "New elf! She has a wide network. Mostly reindeer."),
    t("Ny kollega! Han har hög energi. Vi har gömt kaffet.", "New colleague! He's high energy. We've hidden the coffee."),
    t("Ny nisse! Hon jobbar smart, inte hårt. Hon sover nu.", "New elf! She works smart, not hard. She's asleep now."),
    t("Ny nisse! Vi har korta beslutsvägar. De går genom Tomtens soffa.", "New elf! We have short decision paths. They go through Santa's sofa."),
    t("Ny nisse anställd. Vi körde en snabb incheckning. Den tog tre timmar.", "New elf hired. We did a quick check-in. It took three hours."),
    t("Ny nisse! Han är en riktig problemlösare. Mest problem hittills.", "New elf! A real problem solver. Mostly problems so far."),
  ],
  // När en våning går dubbelt så fort men redan har fem nissar (Kenneth säger det)
  milstolpe: [
    t("Dubbelt så fort! Vi har effektiviserat. Någon har köpt en ny sax.", "Twice as fast! We've streamlined. Someone bought new scissors."),
    t("Dubbelt! Synergierna har slagit in. Ingen vet vad de är, men de slog hårt.", "Doubled! The synergies have kicked in. Nobody knows what they are, but they kicked hard."),
    t("Dubbelt så fort! Vi har lyft verksamheten till nästa nivå. Det finns en hiss.", "Twice as fast! We've taken the business to the next level. There's a lift."),
    t("Dubbelt! Det här är ett paradigmskifte. Det är en ny tejphållare.", "Doubled! This is a paradigm shift. It's a new tape dispenser."),
    t("Dubbelt så fort! Vi jobbar inte hårdare, vi jobbar … ja, hårdare.", "Twice as fast! We're not working harder, we're working … well, harder."),
    t("Dubbelt! Vi har hittat några snabba vinster. De låg under soffan.", "Doubled! We found some quick wins. They were under the sofa."),
    t("Dubbelt så fort! Vi har optimerat flödet. Det betyder att alla springer.", "Twice as fast! We've optimised the flow. It means everybody runs."),
    t("Dubbelt! Vi har tagit höjd för det här. Med en stege.", "Doubled! We planned ahead for this. With a ladder."),
  ],
  // När man öppnar en ny våning
  nyVaning: [
    t("En ny våning! Vi växer så det knakar. Det är taket.", "A new floor! We're growing so fast it creaks. That's the roof."),
    t("Ny våning! Vi har utökat verksamheten. Och hyran.", "A new floor! We've expanded the business. And the rent."),
    t("Ny våning! Kaffebryggaren flyttade in först.", "A new floor! The coffee maker moved in first."),
    t("Ny våning! Kenneth har redan bokat ett möte där.", "A new floor! Kenneth has already booked a meeting there."),
    t("Ny våning! Vi satsar framåt. Och uppåt.", "A new floor! We're investing forwards. And upwards."),
    t("Ny våning! Nissarna flyttar in. Någon har redan tagit fönsterplatsen.", "A new floor! The elves move in. Someone already took the window seat."),
  ],
  sladtur: t("Nu är det du som kör släden! Tryck när en skorsten är under släden, så faller klappen rakt ner. Guldskorstenarna ger guldstjärnor!", "Now you're driving the sleigh! Tap when a chimney is under the sleigh and the present drops straight down. Gold chimneys give gold stars!"),
  brevKom: t("Ett önskebrev har kommit! Tryck på brevlådan uppe till höger.", "A wish letter has arrived! Tap the mailbox at the top right."),
  byggHjalp: t("Bygg leksaken som på teckningen! Först vad det är, sedan färgen och sist något extra.", "Build the toy like in the drawing! First what it is, then the colour, and last something extra."),
  jobbTips: t("Tryck på den gula knappen på en våning, så får du göra ett jobb där!", "Tap the yellow button on a floor to do a job there!"),
  besokForsta: t("Chefen! Det står någon i receptionen och vill göra affärer. Tryck på knappen längst ner, så får du träffa dem.", "Boss! Someone's in reception and wants to do business. Tap the button at the bottom to meet them."),
  besokGick: {
    viktor: t("Viktor hann inte vänta. Han investerar i Påskharen i stället.", "Victor couldn't wait. He's investing in the Easter Bunny instead."),
    sixten: t("Sixten gick vidare. Han ska sälja snö till pingvinerna.", "Sid moved on. He's off to sell snow to the penguins."),
  },
  roi: [
    t("Jag har räknat på det där köpet.", "I've done the maths on that purchase."),
    t("Revisorn har talat. Siffrorna ljuger inte.", "The auditor has spoken. Numbers don't lie."),
    t("Säljare lovar. Revisorer räknar.", "Salespeople promise. Auditors count."),
  ],
  slade: t("Släden är hemma! Alla klappar är levererade. Bra jobbat, chefen!", "The sleigh is home! Every present delivered. Good job, boss!"),
  leveransRedo: t("Dagens klappar är klara! Tryck på släden, så åker vi.", "Today's presents are ready! Tap the sleigh and off we go."),
  leveransKlar: t("Dagens leverans är klar! Nissarna jobbar vidare, men släden vilar till i morgon.", "Today's delivery is done! The elves keep working, but the sleigh rests until tomorrow."),
  leveransHjalp: t("Varje dag åker släden till ett nytt ställe, med nya klappar som görs i dag. Klapparna du redan har räknas inte – dem köper du saker för. Det som nissarna gör när du är borta räknas inte heller – chefen måste vara på plats!", "Every day the sleigh goes somewhere new, with new presents made today. The presents you already have don't count – you spend those on upgrades. What the elves make while you're away doesn't count either – the boss has to be there!"),
};

// ---------- Besökare: riskkapitalisten och säljaren (game.js) ----------
//  Ibland står någon i receptionen och vill göra affärer.
//  utlovad = den ROI (avkastning) säljaren lovar, i procent. Rut räknar ut den riktiga efteråt.
//  effekt fungerar som i luckorna: klappar/kostar = så många minuters klappar, boost, perm.
//  slump = ett av svaren väljs på måfå (för den som chansar).
const BESOK = [
  { id: "vc-runda", vem: "viktor", rubrik: t("Riskkapital!", "Venture capital!"),
    text: t("Hej! Viktor Växt, Hockeyklubban Ventures. Vi älskar er verkstad! Vi vill ge er massor av klappar direkt. I gengäld vill vi bara ha en liten bit av allt ni gör. För alltid. Nej, skojar! I två timmar.",
      "Hi! Victor Growth, Hockey Stick Ventures. We love your workshop! We want to give you loads of presents right now. In return we just want a little slice of everything you make. Forever. No, kidding! For two hours."),
    val: [
      { text: t("Ta pengarna!", "Take the money!"), effekt: { klappar: 30, boost: { x: 0.8, min: 120, namn: t("💼 Viktors andel", "💼 Victor's share") } },
        svar: t("Fantastiskt! Jag ringer min fru. Och min båt. Båten har en egen telefon.", "Fantastic! I'll call my wife. And my boat. The boat has its own phone.") },
      { text: t("Nej tack, vi klarar oss själva", "No thanks, we'll manage"), effekt: { boost: { x: 1.2, min: 30, namn: t("Stolthet", "Pride") } },
        svar: t("Helt utan riskkapital? Modigt. Jag mejlar om tre månader, när ni är desperata.", "No venture capital at all? Brave. I'll email in three months, when you're desperate.") },
    ] },
  { id: "vc-pivot", vem: "viktor", rubrik: t("Styrelsen har en idé", "The board has an idea"),
    text: t("Viktor igen! Styrelsen har en idé. Tänk om klapparna var en app? Klapp som tjänst! Inga paket, bara en månadskostnad. Barnen kommer att älska att betala varje månad!",
      "Victor again! The board has an idea. What if the presents were an app? Presents as a service! No parcels, just a monthly fee. Kids will love paying every month!"),
    val: [
      { text: t("Vi gör en app!", "Let's build an app!"), effekt: { kostar: 5, boost: { x: 2, min: 10, namn: t("📱 Klapp-appen", "📱 The present app") } },
        svar: t("Hundra tusen nedladdningar! Alla är nissar som laddat ner den själva. Men ändå!", "A hundred thousand downloads! All of them elves downloading it themselves. But still!") },
      { text: t("Barn vill ha riktiga paket", "Kids want real parcels"), effekt: { boost: { x: 1.25, min: 20, namn: t("Riktiga paket", "Real parcels") } },
        svar: t("Gammaldags. Men okej, barn älskar faktiskt att riva sönder papper.", "Old-fashioned. But fine, kids really do love ripping paper.") },
    ] },
  { id: "vc-hockey", vem: "viktor", rubrik: t("Kurvan ska vara en hockeyklubba", "The curve must be a hockey stick"),
    text: t("Vi måste prata tillväxt. Kurvan ska se ut som en hockeyklubba! Platt, platt, platt, och sedan rakt upp! Kan nissarna jobba dubbelt så fort? Bara en liten stund?",
      "We need to talk growth. The curve must look like a hockey stick! Flat, flat, flat, then straight up! Can the elves work twice as fast? Just for a little while?"),
    val: [
      { text: t("Full fart!", "Full speed!"), effekt: { boost: [{ x: 2, min: 10, namn: t("🏒 Hockeyklubba", "🏒 Hockey stick") }, { x: 0.7, min: 20, efter: 10, namn: t("Trötta nissar", "Tired elves") }] },
        svar: t("Titta på kurvan! Rakt upp! Sedan rakt ner. Men det tar vi inte med i presentationen.", "Look at that curve! Straight up! Then straight down. But we'll leave that out of the slides.") },
      { text: t("Nissarna ska må bra", "The elves come first"), effekt: { boost: { x: 1.15, min: 45, namn: t("Glada nissar", "Happy elves") } },
        svar: t("Välmående? Det står inte i mitt Excelark. Jag lägger till en flik.", "Wellbeing? That's not in my spreadsheet. I'll add a tab.") },
    ] },
  { id: "vc-exit", vem: "viktor", rubrik: t("Någon vill köpa er!", "Someone wants to buy you!"),
    text: t("Stora nyheter! Ett jättebolag vill köpa verkstaden. Påskharen Holding! Ni blir rika, och de får bestämma allt. Det blir ägg i alla paket.",
      "Big news! A giant company wants to buy the workshop. Easter Bunny Holdings! You get rich, and they get to decide everything. There'll be eggs in every parcel."),
    val: [
      { text: t("Sälj!", "Sell!"), effekt: { klappar: 15, boost: { x: 0.6, min: 10, namn: t("🥚 Ägg i paketen", "🥚 Eggs in the parcels") } },
        svar: t("Grattis! Påskharen har redan bytt alla rosetter mot ägg. Barnen kommer att bli så förvånade.", "Congratulations! The Easter Bunny has already swapped every bow for an egg. The children will be so surprised.") },
      { text: t("Verkstaden är inte till salu!", "The workshop is not for sale!"), effekt: { boost: { x: 1.3, min: 15, namn: t("Lojala nissar", "Loyal elves") } },
        svar: t("Respekt. Jag säger det till Påskharen. Han blir så ledsen att han tappar ett öra.", "Respect. I'll tell the Easter Bunny. He'll be so sad he'll drop an ear.") },
    ] },
  { id: "s-kaffe", vem: "sixten", rubrik: t("Synergikaffe", "Synergy coffee"), utlovad: 400,
    text: t("Hej hej! Sixten Sälj, Sälj och Sälj! Har du hört talas om synergikaffe? En kopp, och nissarna jobbar fyrahundra procent bättre. Det är vetenskap. Typ.",
      "Hi hi! Sid Sell, Sell and Sell! Have you heard of synergy coffee? One cup and the elves work four hundred percent better. It's science. Sort of."),
    val: [
      { text: t("Köp!", "Buy!"), effekt: { kostar: 3, boost: { x: 1.5, min: 10, namn: t("☕ Synergikaffe", "☕ Synergy coffee") } },
        svar: t("Klokt val! Det är helt vanligt kaffe. Men med en dyrare etikett.", "Smart choice! It's completely normal coffee. But with a fancier label.") },
      { text: t("Nej tack", "No thanks"), effekt: {},
        svar: t("Okej! Jag har synergite också. Nästa gång!", "Okay! I've got synergy tea too. Next time!") },
    ] },
  { id: "s-kedja", vem: "sixten", rubrik: t("Klappar på blockkedjan", "Presents on the blockchain"), utlovad: 1000,
    text: t("Klappar på blockkedjan! Varje klapp blir en token. Tokens blir fler tokens. Ingen vet riktigt hur, men alla blir rika!",
      "Presents on the blockchain! Every present becomes a token. Tokens become more tokens. Nobody really knows how, but everybody gets rich!"),
    val: [
      { text: t("Köp!", "Buy!"), effekt: { kostar: 4 },
        svar: t("Grattis! Här är din blockkedja. Det är en kedja. Av klossar. Barnen kan leka med den.", "Congratulations! Here's your blockchain. It's a chain. Of blocks. The kids can play with it.") },
      { text: t("Det låter som luft", "Sounds like thin air"), effekt: { boost: { x: 1.1, min: 20, namn: t("Sunt förnuft", "Common sense") } },
        svar: t("Luft är det nya guldet! Jag säljer luft också, om du vill.", "Air is the new gold! I sell air too, if you like.") },
    ] },
  { id: "s-affisch", vem: "sixten", rubrik: t("Motivationsaffisch", "Motivational poster"), utlovad: 500,
    text: t("Motivationsaffischer! Ett lejon som tittar ut mot horisonten. Det står TEAMWORK. Nissarna blir inspirerade för alltid!",
      "Motivational posters! A lion gazing at the horizon. It says TEAMWORK. The elves will be inspired forever!"),
    val: [
      { text: t("Köp en!", "Buy one!"), effekt: { kostar: 1, perm: { alla: 2 } },
        svar: t("Den hänger i fikarummet nu. Nissarna har döpt lejonet till Göran.", "It's up in the break room now. The elves have named the lion Gary.") },
      { text: t("Nej tack", "No thanks"), effekt: {},
        svar: t("Okej. Jag lämnar en affisch där det står NEJ TACK. Den är gratis.", "Okay. I'll leave a poster that says NO THANKS. That one's free.") },
    ] },
  { id: "s-ai", vem: "sixten", rubrik: t("AI-nissen", "The AI elf"), utlovad: 900,
    text: t("AI-nissen! Den läser önskelistor, svarar på brev och slår in klappar. Den har nästan aldrig fel!",
      "The AI elf! It reads wish lists, answers letters and wraps presents. It's almost never wrong!"),
    val: [
      { text: t("Köp!", "Buy!"), effekt: { kostar: 5, boost: [{ x: 2.5, min: 5, namn: t("🤖 AI-nissen", "🤖 The AI elf") }, { x: 0.8, min: 5, efter: 5, namn: t("AI:n tror att det är midsommar", "The AI thinks it's midsummer") }] },
        svar: t("Fantastiskt! Den har redan slagit in trehundra klappar. Och en katt. Och sig själv.", "Fantastic! It has already wrapped three hundred presents. And a cat. And itself.") },
      { text: t("Våra nissar är smarta nog", "Our elves are smart enough"), effekt: { boost: { x: 1.2, min: 15, namn: t("Stolta nissar", "Proud elves") } },
        svar: t("Okej! Fast AI:n sa att du skulle säga ja. Den har nog fel. Nästan aldrig.", "Okay! Although the AI said you'd say yes. It must be wrong. Almost never.") },
    ] },
  { id: "s-motesrum", vem: "sixten", rubrik: t("Kreativt mötesrum", "Creative meeting room"), utlovad: 300,
    text: t("Ett kreativt mötesrum! Med sittsäckar, en rutschkana och en tavla där man kan skriva ord som synergi. Kreativiteten bara flödar!",
      "A creative meeting room! With beanbags, a slide and a whiteboard for words like synergy. Creativity just flows!"),
    val: [
      { text: t("Köp!", "Buy!"), effekt: { kostar: 6, boost: { x: 1.3, min: 30, namn: t("🛝 Rutschkanan", "🛝 The slide") } },
        svar: t("Nissarna har haft möte i en timme om var rutschkanan ska stå. Men de är så glada!", "The elves have had a one-hour meeting about where the slide should go. But they're so happy!") },
      { text: t("Vi har redan ett bord", "We already have a table"), effekt: {},
        svar: t("Ett bord? Utan rutschkana? Hur har ni ens överlevt?", "A table? Without a slide? How have you even survived?") },
    ] },
  { id: "s-rudolf", vem: "sixten", rubrik: t("Rudolfmynt", "Rudolph coin"), utlovad: 2000,
    text: t("Rudolfmynt! Ett nytt mynt med en ren på. Det kan gå upp till månen! Eller ner. Men mest upp! Kanske.",
      "Rudolph coin! A brand new coin with a reindeer on it. It can go to the moon! Or down. But mostly up! Maybe."),
    val: [
      { text: t("Chansa!", "Take a chance!"), slump: [
        { effekt: { kostar: 3, klappar: 9 }, svar: t("Till månen! Rudolfmyntet blev tre gånger så mycket värt! Sälj innan det ändrar sig.", "To the moon! The Rudolph coin tripled! Sell before it changes its mind.") },
        { effekt: { kostar: 3 }, svar: t("Oj. Rudolfmyntet åkte ner till jordens mitt. Där är det i alla fall varmt.", "Oops. The Rudolph coin went all the way down to the middle of the Earth. At least it's warm there.") },
      ] },
      { text: t("Jag sparar hellre", "I'd rather save"), effekt: { klappar: 1 },
        svar: t("Spara? Med ränta? Vad otroligt klokt. Usch.", "Save? With interest? How incredibly sensible. Yuck.") },
    ] },
  { id: "s-luvor", vem: "sixten", rubrik: t("Ergonomiska tomteluvor", "Ergonomic elf hats"), utlovad: 300,
    text: t("Ergonomiska tomteluvor! Med inbyggd nackkudde. Nissarna blir mindre trötta och orkar mer. Trehundra procent avkastning, minst!",
      "Ergonomic elf hats! With a built-in neck pillow. The elves get less tired and do more. Three hundred percent return, at least!"),
    val: [
      { text: t("Köp!", "Buy!"), effekt: { kostar: 3, boost: { x: 1.25, min: 30, namn: t("🎅 Sköna luvor", "🎅 Comfy hats") } },
        svar: t("Luvorna är jättesköna. Två nissar har somnat. Men resten jobbar som aldrig förr!", "The hats are super comfy. Two elves fell asleep. But the rest are working like never before!") },
      { text: t("Nej tack", "No thanks"), effekt: {},
        svar: t("Okej! Jag kommer tillbaka med ergonomiska tofsar.", "Okay! I'll be back with ergonomic pom-poms.") },
    ] },
];

// ---------- Det som händer i verkstaden (game.js) ----------
//  hjalp = texten i bubblan, forsta = vad Tomten säger första gången,
//  klar = repliker när det är fixat, borta = om man inte hann
const HANDELSER = {
  sova: {
    vem: "nisse",   // vem som säger raden när det är fixat
    hjalp: t("👆 Väck!", "👆 Wake up!"),
    forsta: t("💤 En nisse har somnat! Tryck på nissen för att väcka den.", "💤 An elf fell asleep! Tap the elf to wake it."),
    klar: [t("Va? Jag vilade bara ögonen!", "What? I was just resting my eyes!"), t("Jag drömde om pepparkakor …", "I was dreaming about gingerbread …"), t("Är det redan julafton?", "Is it Christmas Eve already?")],
  },
  brand: {
    vem: "nisse",   // vem som säger raden när det är fixat
    hjalp: t("👆 Släck!", "👆 Put it out!"),
    forsta: t("🔥 Det brinner! Tryck många gånger på elden för att släcka den.", "🔥 Fire! Tap the fire lots of times to put it out."),
    klar: [t("Puh! Vem lämnade glöggen på?", "Phew! Who left the mulled wine on?"), t("Nästa gång: färre tomtebloss.", "Next time: fewer sparklers."), t("Brandövning klar! Det var ingen övning.", "Fire drill done! It wasn't a drill.")],
  },
  trasig: {
    vem: "jonny",   // vem som säger raden när det är fixat
    hjalp: t("👆 Laga!", "👆 Fix it!"),
    forsta: t("🔧 En maskin har gått sönder! Tryck på den för att laga den.", "🔧 A machine broke! Tap it to fix it."),
    klar: [t("Den behövde bara en kram. Och en skruvmejsel.", "It just needed a hug. And a screwdriver."), t("Har ni provat att stänga av och sätta på?", "Have you tried turning it off and on again?"), t("Lagad! Nästan som ny.", "Fixed! Almost like new.")],
  },
  tjuv: {
    vem: "kenneth",   // vem som säger raden när det är fixat
    hjalp: t("👆 Fånga!", "👆 Catch him!"),
    forsta: t("💼 Kenneth smyger iväg med en säck klappar! Tryck på honom innan han är borta.", "💼 Kenneth is sneaking off with a sack of presents! Tap him before he's gone."),
    klar: [t("Jag skulle bara … inventera!", "I was just … doing inventory!"), t("Det här är ett missförstånd. Ring min advokat.", "This is a misunderstanding. Call my lawyer."), t("Okej, okej. Här är klapparna.", "Okay, okay. Here are the presents.")],
    borta: t("💼 Kenneth smet iväg! Han skickar säkert en faktura.", "💼 Kenneth got away! He'll probably send an invoice."),
  },
  ren: {
    vem: "nisse",   // vem som säger raden när det är fixat
    hjalp: t("👆 Fånga!", "👆 Catch her!"),
    forsta: t("🦌 En ren har rymt! Tryck på renen för att fånga den.", "🦌 A reindeer escaped! Tap it to catch it."),
    klar: [t("Renen ville bara leka!", "The reindeer just wanted to play!"), t("Fångad! Tillbaka till stallet.", "Caught! Back to the stable."), t("Ingen flygning inomhus!", "No flying indoors!")],
    borta: t("🦌 Renen sprang ut i snön. Hon kommer tillbaka till middagen.", "🦌 The reindeer ran out into the snow. She'll be back for dinner."),
  },
};

// ---------- Önskebreven (brev.js) ----------
//  former, farger och extra är det man kan bygga. Barnet säger önskan högt
//  (en ljudfil per önskan: brev-robot-rod-vingar och så vidare).
const BREV = {
  former: [
    { id: "robot", namn: t("robot", "robot"), topp: -112 },
    { id: "bil", namn: t("bil", "car"), topp: -52 },
    { id: "nalle", namn: t("nalle", "teddy bear"), topp: -96 },
    { id: "raket", namn: t("raket", "rocket"), topp: -118 },
  ],
  farger: [
    { id: "rod", namn: t("röd", "red"), farg: "#e0453a", mork: "#9a2a20" },
    { id: "bla", namn: t("blå", "blue"), farg: "#3a7bd5", mork: "#1f4a8a" },
    { id: "gron", namn: t("grön", "green"), farg: "#3fa556", mork: "#1f6a30" },
    { id: "gul", namn: t("gul", "yellow"), farg: "#f2c230", mork: "#a8820a" },
    { id: "lila", namn: t("lila", "purple"), farg: "#9a5ac8", mork: "#5e2a8a" },
    { id: "rosa", namn: t("rosa", "pink"), farg: "#f07ab0", mork: "#b03a72" },
  ],
  extra: [
    { id: "vingar", namn: t("vingar", "wings") },
    { id: "krona", namn: t("en krona", "a crown") },
    { id: "rosett", namn: t("en rosett", "a bow") },
    { id: "stjarnor", namn: t("stjärnor", "stars") },
  ],
  namn: ["Saga", "Elsa", "Liam", "Noah", "Alma", "Hugo", "Maja", "Ella", "Wilma", "Oscar", "Vera", "Leo", "Alice", "Nils", "Selma", "Ebbe", "Freja", "Ali", "Amir", "Lina", "Sixten", "Juni"],
  slut: [
    t("Jag har varit snäll. Nästan hela tiden.", "I have been good. Almost all the time."),
    t("Jag har städat mitt rum (en gång).", "I cleaned my room (once)."),
    t("Hälsa till renarna!", "Say hi to the reindeer!"),
    t("Jag ställer ut gröt till dig.", "I'll leave some porridge out for you."),
    t("PS. Min lillebror har inte varit snäll.", "PS. My little brother has not been good."),
  ],
  svar: {
    3: [t("PRECIS vad jag önskade! Tomten är bäst i hela världen!", "EXACTLY what I wished for! Santa is the best in the whole world!"),
      t("Wow! Den är ju exakt som min teckning! Tack tack tack!", "Wow! It's exactly like my drawing! Thank you thank you thank you!")],
    2: [t("Nästan exakt! Och faktiskt lite finare.", "Almost exactly! And actually a bit nicer."),
      t("Jättefin! Nästan precis som jag ritade.", "Super nice! Almost exactly like I drew it.")],
    0: [t("Haha! Den är helt galen. Jag älskar den!", "Haha! It's totally crazy. I love it!"),
      t("Det visste jag inte att jag ville ha. Men nu vill jag det mest av allt!", "I didn't know I wanted that. But now I want it more than anything!")],
  },
};

// Det barnet önskar sig, så som det står i brevet och sägs högt
function onskanText(form, farg, extra) {
  const fo = BREV.former.find((x) => x.id === form), fa = BREV.farger.find((x) => x.id === farg), ex = BREV.extra.find((x) => x.id === extra);
  return t(`Kära Tomten! Jag önskar mig en ${fa.namn} ${fo.namn} med ${ex.namn}.`, `Dear Santa! I wish for a ${fa.namn} ${fo.namn} with ${ex.namn}.`);
}
