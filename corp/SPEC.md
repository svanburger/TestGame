# Corporate Accounts – specifikation

*Arbetsnamn. "Corporate Account" eller "Corporate Accounts" är inte bestämt.*

Ett satiriskt spel om IT-sälj, för vuxna. Man håller uppe ett luftslott av
affärer, delegerar allt som går att delegera och rör musen för att inte bli
gul. Målet är att bli befordrad innan bubblan spricker. Lyckas man börjar
samma sak om, en nivå upp.

> **Status (29 december 2026):** Spelet är byggt för sex veckor, 30 dagar, med
> tolv slut. Innehållet ligger i `innehall/`, motorn i `varld.js` och `game.js`,
> och tonen, personerna och formaten beskrivs i `VARLDEN.md`. Vecka 1 och 2 har
> delvis röster. Resten väntar på att Andreas godkänner prompterna. Kör
> `node corp/verktyg/innehall.mjs` efter ändringar i texten.
> `verktyg/roster.mjs` och `verktyg/effekter.mjs` visar och läser in röster och
> ljud, `verktyg/bakgrund.py` ritar skrivbordsbilden (abstrakta vågor **[A]**).
>
> Så här är texten märkt:
> - **[A]** = Andreas idé eller uttalade önskan.
> - **[F]** = förslag från bollandet med Claude. Andreas har sagt ja till
>   helheten ("låter som en plan"), men detaljerna är fria att ändra.
> - **[Öppen]** = inte bestämt. Samlat i avsnitt 10.

---

## 1. Kärnan

- **Den röda tråden: man gör karriär på luftslott. [A]** Första fredagen
  hittar man på en affär. När den spricker täcker man förlusten med en ny
  **[A]**, som måste vara större **[F]**. Allt annat i spelet ska hjälpa eller
  hota luftslottet, annars stryks det. **[F]**
- Varje lögn löser dagens problem och skapar ett större nästa vecka. **[F]**
- Spelaren är en charmig överlevare i ett absurt system, inte en skurk.
  Även säljare ska skratta och vilja skicka spelet vidare. **[F]**
- Spelet behöver inte passa barn, men det ska vara så roligt att man
  fastnar. **[A]**
- Man förlorar alltid till slut. **[A]** Frågan är hur högt man hinner och
  hur stor fallskärmen är. **[F]**

## 2. Skärmen

- Allt utspelar sig på en jobbdator med ett skrivbord som känns som en
  MacBook. **[A]**
- Datorn har ett eget, påhittat system. Vi kopierar inte Apples ikoner,
  logotyper eller namn, och inte heller riktiga chatt- eller säljsystem. Då
  kan menyer, felmeddelanden och uppdateringar också bli skämt. **[F]**
- Mejl, chattar, samtal och säljsystemet är fönster som poppar upp och slåss
  om uppmärksamheten. **[F]**
- Spelet ska fungera på både dator och mobil. **[A]** Inget får kräva en mus.
- Folk kan kliva in i bild utan att fråga: Pernilla från höger, som när HR
  bara öppnar dörren, och kanske chefen från andra hållet. Det ökar stressen.
  **[A]** *(Spånat, inte bestämt.)*
- Pernilla frågar hur man mår och chefen hur det går. Står båda där samtidigt
  krockar svaren. **[F]**, Andreas gillar det.
- **Spelet är verbalt.** Man ska inte behöva läsa texterna, och det som
  händer ska förklaras i tal när det passar. **[A]** Allt finns också i
  textrutor. Rösterna läses in först när dialogen i rutorna sitter. **[A]**
- Samtalen går vidare av sig själva, så att man slipper trycka. **[A]** Nu
  styr textens längd, sedan ljudfilens. Ett tryck hoppar vidare. **[F]**
- **Steg i korridoren** varnar innan någon tittar in. **[A]** Chefen har tunga
  steg och Pernilla har klackar, så man hör vem det är. **[F]**
- **Timingen** ska vara oförutsägbar, men man ska hinna reagera. **[A]** Slumpen
  väljer när, med ett minsta andrum mellan sakerna. Ibland går stegen bara
  förbi. **[F]**
- **Spelaren styr tempot.** Håller man på med ett mejl eller ett samtal kommer
  högst en ny sak under tiden. Efter 7–8 sekunder utan att göra något blir
  lampan gul, och då haglar det in nya saker. Ibland kommer HR och ser efter
  att man lever. **[A]** Har man något framme dröjer det längre, för då kanske
  man läser. **[F]**
- **Dagen** fylls från vänster till höger fram till klockan 17. Sedan går man
  hem av sig själv, fem sekunder efter att man är klar med det man håller
  på med. Man blir aldrig avbruten mitt i ett mejl. **[A]** Börjar man på något
  nytt efter klockan 17 kostar det energi. Knappen ”Gå hem” räknar ner. **[F]**
- **Tempot:** ju mer som händer, desto längre är dagen. Första veckan hinner
  man tänka, andra veckan är tätare. Lusten att spela om ska komma av valen,
  inte av att man inte hann. **[F]**

### Berättaren

- En mörkare berättarröst i bakgrunden kommenterar allt som om det vore en
  berättelse, med en fot i verkligheten. **[A]** Till exempel: "DET. Skulle
  han inte ha gjort." och "Än en gång höll lögnen." **[A]**
- Berättaren är den enda som alltid säger sanningen, och tar över rollen som
  "Det här är du" hade i öppningen. **[F]**
- Berättaren kommenterar gärna när en taktik fungerar, till exempel när man
  har lovat minst: "Aja, det gör ont i början, men sen är fokuset borta. Ett
  tag." **[A]**
- **Slutet [A]:** berättaren visar sig vara åklagaren, och hela spelet har
  varit förundersökningen. Man slungas in i en rättssal där rösten säger "Och
  det var så det gick till, när den tilltalade …". Öppna `corp/?ratten` för
  att se ett utkast. Den bygger på vad man gjorde i sin senaste omgång. **[F]**
- Säger "vår hjälte" i stället för han eller hon, så att det passar alla
  spelare och bara behöver läsas in en gång. **[F]**

### Annat på datorn

Saker att göra i stället för att jobba. **[A]** Kommer chefen in måste man
hinna gömma fönstret, vilket fungerar lika bra på mobil. **[F]**

| Program | Vad det är |
|---------|------------|
| **Nätpoker** | Försök få ihop en alternativ lön. **[A]** Bara låtsaspengar. Det ska vara tydligt att det KAN vara sista chansen att betala hyran. **[A]** Vinsten går till fallskärmen, och förlusten också. **[F]** |
| **Föregångarens mapp** | Filer som avslöjar vad som hände förra gången. **[F]** |
| **Utläggen** | Lämna in kvitton och se vad som går igenom. **[F]** |
| **Jobbsajten** | Sök andra jobb. Pernilla ser att du är inne. **[F]** |

Poängen är att man aldrig ska ha tråkigt, och att man kan ta ett sidospår i
någon minut och släppa fokuset på jobbet. **[A]** Pokern, mappen och
jobbsajten finns i prototypen. Tetris är struket. **[A]**

### Rapporter och CRM

Man jobbar mycket i rapporter och kalkylblad, så det ska vara en del av
spelet. **[A]**

- **Rapporten:** ett kalkylblad som ska summera rätt. **[A]** Chefen har redan
  sagt en högre siffra uppåt, så man höjer någons cell tills det stämmer. Den
  man väljer hör av sig dagen efter. Man kan också skicka in sanningen. **[F]**
- **Att anstränga sig ska löna sig, lite.** **[A]** Ringer man en kund i Tratten
  svarar alltid någon. En tror att det är sonen som ringer. **[A]** Man väljer själv
  vad man säger, minst två knappar, och kunden reagerar olika. **[A]** Varje kund har
  sin egen nyckel: omtanke, skvaller, ett intresse, ärlighet eller ren tur. Fyra kan
  köpa på riktigt, och varje licens ger provision, men aldrig nog till hela hyran. **[F]**
- **Tratten (CRM):** en knapp sätter alla kunder till "Dialog pågår". **[A]**
  Det ger förtroende direkt och mer luft. Att ringa på riktigt tar tid och ger
  ett nej, men minskar luften. **[F]**

## 3. Öppningen

1. **Inloggning.** Man väljer vem som spelar, som i Ett kärl till, men här är
   det användarkonton på en inloggningsskärm. **[A]**
2. **Rakt in på skrivbordet.** **[A]** Startljud, och skrivbordet är nästan
   tomt. **[F]**
3. **HR hälsar välkommen** i ett videosamtal som öppnas av sig självt. Hon
   säger mjuka, snälla och välmenande floskler. **[A]** Hon heter
   **Pernilla**. *(Hon får inte heta Annika.)* **[A]** att byta namn, **[F]**
   på det nya.
4. **Sprickan.** Ganska snart märker man att jobbet inte är som det har
   sålts in. **[A]** Mejlen börjar plinga medan hon pratar: ett, tre, nitton.
   Hon låtsas inte om dem. Statuslampan blir gul, hon kommenterar det lika
   mjukt, och spelaren rör musen av ren reflex. Där har man lärt sig första
   regeln utan instruktioner. **[F]**
5. **"Det här är du."** Samma grepp som i introt till Ett kärl till. **[A]**
   Svart bild och en torr rad. Sedan börjar måndagen. **[F]**

**Första utkast till repliker [F]:**

| Vem | Replik |
|-----|--------|
| Pernilla | Jag heter Pernilla och jobbar med HR. Vad roligt att du är här! Till mig kan du komma med precis allt. |
| Pernilla | Välkommen till Corporate Accounts! Vi har sett *så* mycket fram emot dig. |
| Pernilla | Här är vi inte kollegor. Vi är en familj. |
| Pernilla | Det viktigaste för oss är att du mår bra. Det näst viktigaste kommer i ett separat mejl. |
| Pernilla | Din föregångare har gått vidare mot nya utmaningar. Ganska plötsligt. |
| Pernilla | Jag ser att du är borta från datorn. Ingen stress. Det loggas bara. |
| Det här är du | Första dagen på jobbet. Du ligger redan efter. |

**Pernilla bryr sig inte alls.** Hon låter vänlig, snäll och stöttande, men
bryr sig bara om bolagets bästa. **[A]**

Pernilla återkommer hela spelet med samma snälla röst men allt värre
innehåll. Hon är berättare, handledning och löpande skämt. **[F]**

## 4. Så spelas det

**En vecka, cirka 60–90 sekunder [F]:**

1. **Måndag till torsdag, i realtid.** Saker trillar in. För varje sak väljer
   man att *göra*, *delegera*, *skjuta upp* eller *låtsas att den är klar*.
   Man hinner aldrig allt.
2. **Fredag, forecastmöte i videosamtal.** **[A]** Chefen tackar alla för
   jobbet de gör. Kraven är stenhårda, men språket är hövligt, förutsägbart
   och fullt av floskler som knappt betyder något. **[A]** Tiden stannar. Chefen frågar om affärerna och
   man väljer hur mycket man lovar med ett reglage. **[A]** Lovar man mest i
   teamet skiner man nu och får kontrollfrågor sedan. Lovar man försiktigt får
   man skit direkt men slipper fokus en vecka. **[A]** Summan läses aldrig
   upp, så att det räcker med några få repliker. **[F]**
3. **Helg.** Man lägger förtroende på en relation, en ursäkt i reserv eller
   en uppgradering, till exempel en praktikant.

Ett kvartal är åtta veckor, ungefär 10 minuter. Varje nivå på karriärstegen
är ett kvartal.

**Det man jonglerar:**

- **Statuslampan.** Man måste röra musen för att inte bli gul. **[A]** Skämtet
  är inte kritiskt och ska i så fall fungera utan mus också. **[A]** Andra
  uppgifter kräver att man håller den stilla, så att de krockar. **[F]**
- **Luftslottet.** Påhittade affärer måste underhållas. **[A]**
- **Delegering.** Allt går att skicka vidare. **[A]** Det kommer tillbaka
  med fler på cc. **[F]**
- **Relationer med chefer.** **[A]** De är sköldar, tills nästa
  omorganisation. **[F]**
- **Floskler.** Man klarar möten genom att kombinera dem. Upprepar man sig
  blir någon misstänksam. **[F]**
- **Riktig försäljning.** Det går, men det tar tid och syns knappt. **[F]**

**Lögnerna skapar uppdragen [F].** Spelet minns vad man har sagt, och till
vem. Exempel:

- *Vecka 2:* Man hittar på en affär med Nordvik Industri på 4 miljoner.
- *Vecka 3:* Chefen vill se mötesanteckningar. Man delegerar det till Jonas.
- *Vecka 4:* Jonas har ringt Nordvik, som aldrig har hört talas om en.
- *Nu:* skyll på Jonas, låt affären glida till nästa kvartal eller försök
  sälja till Nordvik på riktigt, på två veckor.

Det här är det svåraste att få till och det som gör varje omgång olika.

## 5. De tre mätarna

Andreas gillar de här tre. Behåll dem.

| Mätare | Vad den gör |
|--------|-------------|
| **Förtroende** | Tar det slut får man sparken. |
| **Luft** | Skillnaden mellan vad man har lovat och vad som finns. Mer luft ger fler kontrollfrågor. |
| **Energi** | Sjunker när man gör saker själv. Är den låg blir svarsalternativen sämre. |

## 6. Teamet

Alla i teamet vill bli mellanchef och slåss om exakt samma tjänst, men med
olika strategier. **[A]**

| Kollega | Strategi |
|---------|----------|
| **Niklas** | Bästa kompis med chefen. **[A]** Spelar padel med hen och är nästan omöjlig att skylla på. **[F]** Precis på gränsen till att få vara kvar. **[A]** |
| **Sassa** | Duktig, visar alltid upp bra resultat. **[A]** Höjer ribban för alla men blir aldrig befordrad, eftersom hen är "för viktig där hen är". **[F]** |
| **Vidar** | Pratar skit om de andra. **[A]** En användbar allierad, tills man själv är ämnet. **[F]** |
| **Dima N.** | Ingen vet vad hen gör. Har varit där i 14 år och överlever allt. **[F]** |

- Man kan låna allas strategier. **[F]**
- Kollegorna minns. Den man körde över på nivå 1 kan bli ens chef på
  nivå 3. **[F]**
- Figurerna är typer och ska inte gå att känna igen som riktiga personer.
  **[F]**

### Kollegornas röster

Fem sätt att överleva på jobbet. **[F]** Några av replikerna är **[A]**.

- **Sassa jobbar.** Torr, exakt och trött. "Jag gjorde bara mitt jobb." **[A]**
- **Niklas har rätt vänner.** Se nedan.
- **Vidar vet saker.** Säger aldrig något elakt, är bara orolig för folk.
- **Dima N. syns inte.** Säger så lite som möjligt och är ibland klokast.
- **Jonas är ärlig.** Säger sanningen vid helt fel tillfälle. "Om den inte är
  öppen, alltså om den är stängd, låt den vara det." **[A]** Det går sämst för honom.

### Niklas humor

- Han är aningen trög, men det ska finnas lite tanke bakom. Ingen barnhumor.
  Till exempel: "Har alla sparat sina resultat i dokumentet?" "Ah, jädrar. Jag
  skrev ut mitt." **[A]**
- Han lyssnar, försöker och tänker ett steg, men det blir fel steg. Högst en
  sådan replik per tillfälle. **[F]**
- Ibland är hans hjälpsamma fråga den farligaste: "Vem är det du pratar med
  på Nordvik?" **[F]**

### Chefen

- Artig, karismatisk och med pondus, men en riktig narcissist. Han saknar
  empati, bryr sig bara om resultat och slickar uppåt. **[A]**
- Därför använder han inövade klyschor som (tycker han) passar i de flesta
  sammanhang. **[A]** Han minns inte vad man heter. **[F]**
- Han avslutar varje fredagsmöte med en ny peppande fras. **[A]**

## 7. Karriärstegen

När man når toppen blir man mellanchef, och nästa kapitel är sjukt likt det
förra, fast på mellanchefsnivå. Så fortsätter det uppåt tills man är vd.
**[A]**

Förslag på nivåer **[F]**: säljare → mellanchef → chef för mellancheferna →
ledningsgrupp → vd. Samma skrivbord, lite större skärm och en stol som går
att luta.

**Risken** är att "sjukt likt" även blir långtråkigt. **Lösningen [F]:** den
egna luften följer med upp.

- *Säljare:* man hittar på Nordvik-affären.
- *Mellanchef:* man får den som en säker siffra från sitt team och måste lova
  den vidare uppåt.
- *Vd:* den står i årsredovisningen.

För varje nivå blir lögnen större och svårare att känna igen som sin egen.
Varje nivå behöver dessutom minst en ny sak att göra (se avsnitt 10).

## 8. Slutet

Som vd får man ännu större problem: man blir brottsmisstänkt, Säpo stormar
kontoret eller konkurrenten hackar en. Till slut förlorar man ändå. **[A]**

Fallet kommer ur det spelaren själv har gjort **[F]**:

| Så har man spelat | Så faller man |
|-------------------|---------------|
| Mycket luft | Ekobrottsmyndigheten knackar på. Säpo kommer också, men har gått till fel våning. |
| Allt delegerat | Praktikanten har alla lösenord, och man blir hackad. |
| Många ovänner | Vidar har pratat med pressen. |

- **Fallskärmen är poängen** och hamnar på topplistan. **[F]**
- Man kan **hoppa av i förtid** med den fallskärm man har. Då blir varje
  befordran ett val: ta pengarna eller klättra ett steg till. **[F]**
- Sista scenen: Pernilla tackar för "din resa". Skärmen tonar över till en
  ny inloggning och samma välkomstreplik som i början. **[F]**
- Nästa omgång är man efterträdaren. Den förra omgångens filer ligger kvar
  på skrivbordet, till exempel *pipeline_FINAL_v7_riktiga_siffror*, och man
  ärver sin egen luft. **[F]**

### Avskedsbrevet

När man får sparken skickar man ett avskedsbrev till alla: "Efter två veckor
och 4,5 miljoner i pipeline känns det motigt att gå vidare mot nya
utmaningar", och sedan något sliskigt om hur mycket man kommer att sakna sina
kollegor. Man skriver själv eller läser upp det. **[A]** Pernilla har redan
skrivit brevet, och man väljer orden och lägger till ett eget P.S. **[F]**

## 9. Det vi kan återanvända från Ett kärl till

| Vad | Var | Till vad |
|-----|-----|----------|
| Uppläsning med text, en röst i taget, musiken sänks när någon pratar | `sopbil/ljud.js` (`spela`, `hamtaManus`) | Pernilla, samtal, möten |
| Hur starkt rösten låter just nu | `sopbil/ljud.js` (`rostniva`) | Pernillas mun i videosamtalet |
| Manus som visas som text tills ljudfilen finns | `sopbil/manus.js` (`MANUS`, `INLAST`) | Alla repliker. Då går spelet att testa utan röster. |
| Listan över vad som är kvar att läsa in, och vad det kostar | `sopbil/verktyg/manus.mjs` | Inspelningen |
| Tagningar med replik, ljudfil och paus | `sopbil/intro.js` (`TAGNINGAR`) | Öppningen och slutscenerna. Scenerna är 3D, så ta upplägget, inte koden rakt av. |
| Spelarval, gäst, sparade framsteg, intro en gång per spelare | `sopbil/spelare.js` | Inloggningen |
| Volym för röst och musik var för sig, ljud på iPhone | `sopbil/ljud.js` (`volym`, `starta`) | Samma |
| Topplistan | `topplista.js` | Fallskärmen |

Använd egna nycklar i `localStorage`, så att spelen inte blandar ihop
spelarna.

**Rösterna:** enligt `verktyg/manus.mjs` kostar inläsningen ungefär dubbelt
så många krediter per tecken efter nyår. Skriv ändå klart replikerna först.
Det är dyrare att läsa in om dem.

## 10. Öppna frågor

1. **Namnet:** ska låta som en säljavdelning på ett stort bolag, i samma anda
   som *Office Space* och *The Office*. **[A]** Kandidater: Corporate Accounts,
   Commercial Sales, Enterprise Sales. *Förslag: Corporate Accounts.* Vad
   heter företaget man jobbar på?
2. ~~Pernilla: godtrogen eller inte?~~ **Bestämt [A]:** hon bryr sig inte
   (se avsnitt 3).
3. ~~Dator eller mobil?~~ **Bestämt [A]:** båda (se avsnitt 2). *Kvar:* hur
   statuslampan och fönstren fungerar på en liten pekskärm.
4. ~~Var ska spelet ligga?~~ **Bestämt [A]:** på samma plats som de andra
   spelen. Det läggs på startsidan när det är klart.
5. **Språk:** bara svenska, som Ett kärl till, eller engelska också?
6. **Vad är nytt på varje nivå,** så att den inte bara är en repris?
7. **Hur lång är en hel omgång?** Fem nivåer på 10 minuter är 50 minuter. Går
   den att pausa och spara?
8. ~~Hur vinner man tjänsten?~~ **Bestämt [A]:** mest förtroende när kvartalet
   är slut, och man kan sänka de andras.
9. **Utseendet:** ett skrivbord med fönster. **[A]** *Kvar:* hur Pernilla och
   chefen ritas när de kliver in.

## 11. Ordningen

Andreas har sagt ja till att testa de två första veckorna innan resten
skrivs. **[A]**

1. **Skissa vecka 1 och 2.** Skissen finns i `corp/VECKA-1-2.md`. *Klart.*
2. **Bygg en prototyp** av bara de två veckorna. *Första versionen är klar.*
3. **Låt fem personer prova,** varav minst två inte är säljare. Skrattar de,
   och börjar de om utan att man ber dem? Annars ändrar vi innan vi bygger
   mer.
4. **Skriv resten av replikerna** i `corp/MANUS.md`: kollegorna, mejl och
   chattar, floskellistan, befordringarna och slutscenerna.
5. **Bygg resten,** och läs in de riktiga rösterna sist.

## 12. Tonen

- Torrt och underspelat. Ju värre innehåll, desto snällare röst.
- Skämta om systemet, inte om dem som är svaga i det.
- Inga riktiga företag, produkter eller personer.
- Korta repliker som går att läsa medan det plingar.

## Röster (beslutat 28 december 2026)
- Spelaren är tyst och har bara text. Alla andra har röst, 168 repliker i `ljud/`.
- Berättaren har en egen, nyskapad röst: gammalt nyhetsankare, kraftig, skrovlig, saklig. Han låter aldrig om att han vet att det är roligt.
- Texten följer rösten och går vidare när den har talat klart. Utan ljud gäller vanlig läsfart.
- Ändras en replik i `manus.js`: ta bort dess ljudfil och kör `node corp/verktyg/roster.mjs kor`, sedan `kolla`. Roller, röster och regi står överst i skriptet.
- Första morgonen visar berättaren skrivbordet, bara med röst. Han behåller sin ton och vänder sig till spelaren först på slutet. Öppnar man något avbryts han. Utan ljud syns texten.

## För den som testar
- **Högerpil** hoppar till nästa scen: nästa val, skrivbordet eller nästa morgon. Vid ett val tas det första alternativet. På mobil: håll fingret på klockan i en sekund. Hoppade arbetsdagar kostar inget. Syns inte i spelet. **[A]**
- **Pil ner** på skrivbordet tvingar fram att man inte får gå hem.

## Att inte få gå hem
- Ungefär en gång av fem när man trycker på Gå hem tidigt säger berättaren bara ”Nej.” på svart skärm. Sedan kommer en jobbig uppgift och man jobbar till klockan 24. **[A]**
- Uppgiften kommer tillbaka två gånger när man trodde att den var klar. När allt är gjort rusar klockan till midnatt. Kvällen kostar energi men ger lite förtroende. Gäller inte första dagen. **[F]**

## Säljroboten
- Ett verktyg som skickar 100 000 mejl, så att det alltid finns något att göra. **[A]** Man väljer mottagare och ton. Varje utskick ger två svar, som man tar själv (kostar energi) eller låter roboten ta (kan gå hur som helst). **[F]**
- Installeras under första dagen, eller direkt när man har ringt alla kunder. Tre utskick om dagen, nio totalt. Säljer den något går provisionen till roboten, så pokern behövs fortfarande till hyran. **[F]**

## Dagväljaren
- ”Hoppa till” i pausmenyn, för den som testar. **[A]** Syns bara när spelet öppnas med `?prov` i adressen.

## Hjälpa kollegor
- Kollegor ber om konkret hjälp i mejlen: hitta och visa rätt presentation, lägga in en affär, räkna ut priset till kund, komma in i systemet. Man får gå in i filen, arket eller formuläret och lösa det. Den som har jobbat längst kan minst. Det bygger cred i teamet. **[A]**
- Har man rätt är kollegan skyldig en tjänst och kan ta ett jobbigt mejl åt en. Alla gör det på sitt eget sätt. **[F]**
- Sex uppgifter: tisdag till torsdag vecka 1, måndag till onsdag vecka 2. Innehållet står i `HJALP` i manus.js, bara text och inga röster. **[F]**

## Samma sak två gånger
- Samma historia ska inte berättas varje vecka, framför allt inte om pokern. **[A]**
- Pokern: första gången handlar om hyran. I vecka 2 beror berättaren och ett mejl på hur det gick förra veckan, och motståndarna har fått nya namn av samma skäl. **[F]**
- Blir man ertappad igen har chefen och Pernilla en följdreplik. Tredje gången räcker en blick. Kvällstexterna har tre varianter var och tas i tur och ordning. **[F]**
- Dagväljaren kommer ihåg vad man har hört. Hoppar man bakåt får man höra det igen. **[F]**

## Bakgrunden
- Ett luftslott över ett hav av moln: karriären på luftslott, som skrivbordsbild. Dag på skrivbordet och vid inloggningen, kväll när dagen är slut. **[F]**
- Företagets märke (`marke.svg`) är tre staplar men fyra skuggor, med sloganen ”Välkommen vidare.” På skrivbordet blir staplarna färre med veckorna, men skuggorna står kvar. När man är utloggad (inloggningen, dagens namn och kvällen) är bilden tom. Företaget syns först när man är inne. **[F]**
- Bilderna målas av `corp/verktyg/bakgrund.py`. Ändra färger eller ljus där och kör om. **[F]**
- **Säljtavlan** (rubriken är ”Superstjärnor”) hänger vid inloggningen: namn, sålt på riktigt och hur det gick, gemensam för alla. Föregångaren står överstruken längst ner. Den som inte har spelat på en vecka ”Svarar inte”. Ett hopp med dagväljaren räknas inte. **[F]**
- **Statistiken** räknar bara antal: start, varje dag och varje slut. Läs den i Supabase med `select * from corp_oversikt;`. **[F]**
- **Ditt cv** visas i slutet: alla försök med titel, tid, hur det gick och summa. Bara den som spelar ser det. Den som börjar om från pausmenyn ”Kom inte tillbaka”. Det följer med till andra enheter med koden. **[F]**
- **Namnen är unika** bland superstjärnorna. Den som var först har namnet, och en ny spelare får välja ett annat eller hämta sitt spel med koden. Svarar inte databasen släpps man in ändå. **[F]**
- **Raden under ett besvarat mejl** (vad som hände sedan) läses upp av berättaren. Inget nytt kommer medan den läses, och man går inte hem förrän den är klar. Nyckeln räknas ut ur texten, se `efterNyckel` i `innehall/grund.js`. **[F]**
- **Under ett besök** går det att stänga fönstret man har öppet, men inget annat. **[F]**
- **När man måste tänka** (lektioner, hjälp till kollegor, en öppen affär, Rapporten, en fika) går klockan i en femtedels fart, och ingen kliver in i lektioner, affärer och fikor. Efter klockan 17 får man 45 sekunder i stället för 20. **[F]**
- **Forecastmötet är fredag klockan 9**, direkt på morgonen, innan man har hunnit förbereda sig. Sedan är det en vanlig arbetsdag. **[A]** Månadsmötet med Madeleine (dag 15) och styrelsen (dag 30) är klockan 17. Det står i en notis på morgonen, och knappen heter ”Till mötet”. **[F]**
- **Klackar och steg** betyder att någon är på väg till ens rum (eller går förbi). Klockan 17 väntar tills de har kommit fram. Ett möte börjar aldrig med steg. **[A]**
- **Två enheter:** har man spelat vidare på en annan enhet medan spelet är igång här får man välja: hämta det spelet eller fortsätta här. Det kollas när man går tillbaka från pausen, när fliken syns igen och innan något sparas. Vid inloggningen hämtas det nyaste, men har båda enheterna något som den andra saknar visas samma ruta. Utan internet spelar man som vanligt. **[A]**
- **Titeln** står alltid längst upp, ovanför namnet och "Tillgänglig". Den blinkar till när man får en ny. **[A]**
