# Bajskorv Studios 💩🎮

Små spel som körs helt i webbläsaren. Inga servrar, inga databaser och
inget att installera. Startsidan är en meny där man väljer spel.

| Fil / mapp   | Vad det är                                                |
|--------------|-----------------------------------------------------------|
| `index.html` | Menyn man ser först, med Bajskorv Studios-loggan.         |
| `spel.css`   | Gemensam stil för spelen (fyller skärmen, hus-knappen).   |
| `sprak.js`   | Väljer svenska eller engelska och översätter texterna.    |
| `topplista.js` | Topplistan: de 50 bästa i varje spel, med namn.         |
| `supabase.sql` | Det som ska in i Supabase för familjens topplista.     |
| `profiler.sql` | Det som ska in i Supabase för att en spelare i Ett kärl till eller Corporate Accounts ska kunna fortsätta på en annan enhet. |
| `sopbilar.sql` | Databasdelen som gör att topplistan för Ett kärl till visar varje spelares sopbil. Körs en gång i Supabase, efter `supabase.sql`. |
| `offline.js`, `sw.js` | Sparar spelen på enheten så att de fungerar utan internet. |
| `manifest.webmanifest` | Gör att menyn kan installeras som en app. `ikon-192.png` och `ikon-512.png` är appens ikon. |
| `favicon.svg` | Ikonen med bajshögen som syns i webbläsarens flik. `favicon.png` och `apple-touch-icon.png` (hemskärmen på iPad) är samma bild som PNG. |
| `jul/`       | Julspelet "Tomtens verkstad AB": texterna i `texter.js`, grafiken i `grafik.js`, slädturen i `sladtur.js`, jobben på våningarna i `jobb.js`, önskebreven i `brev.js`, rösterna i `ljud/` (görs med `roster/skapa-roster.mjs`). Skisserna finns i `jul/skisser/`. |
| `stjarnor/`  | Spelet "Fånga stjärnorna".                                |
| `parkour/`   | Spelet "Parkourkatten".                                   |
| `pappa/`     | Spelet "Låt pappa vila".                                  |
| `hund/`      | Spelet "Hundpromenaden".                                  |
| `fis/`       | Spelet "Lagom tryck".                                     |
| `bord/`      | Spelet "Bordsplaceringen".                                |
| `godis/`     | Spelet "Bus eller godis".                                 |
| `aventyr/`   | Äventyret "Ensamma hemma på lördag", i 3D (kapitel 1–3). Storyn finns i `aventyr/STORY.md`. |
| `bajsbyn/`   | Spelet "Bajsbyn", i 3D: banor, jakten, kedjan och lugnt läge. |
| `skidor/`    | Skidspelet "Det går utför med Morfar": fyra backar och en oändlig. |
| `matte/`     | Mattespelet "Katten Görans matteresa". Specifikationen finns i `matte/SPEC.md`. |
| `sopbil/`    | "Ett kärl till", i 3D. Finns bara på svenska. Styrningen finns i `spel.js`, gatan i `varld.js`, bilen och armen i `bil.js`, klon man styr och facken i `kran.js` (bilen har alltid fyra fack, och de kärl som vilar åker på släpet, en vagn per kärl), figurerna i `figur.js` och `fig/` (ansiktena ritas av `ansikte.js`, och figurerna byggs med `verktyg/bygg.py`, se `verktyg/LÄSMIG.md`), torget och kommunhuset i filmerna i `kuliss.js`, ljuden i `ljud.js` och `ljud/`, spelarna och resultaten i `spelare.js`. Vilka kärl som finns och när något nytt händer står i `sorter.js`, allt man kan köpa och alla rutiner i `affar.js`, depån i `depa.js`, filmerna i `intro.js` och `filmer.js`. Nya repliker skrivs i `manus.js`: en replik läses upp först när ljudfilen finns och nyckeln står i `INLAST`, annars visas bara texten. `node sopbil/verktyg/manus.mjs` räknar ut vad inläsningen kostar. Tryck fem gånger på ordet Meny i spelet för att få knappar som hoppar fram till nya kärl och finalen. Öppna `sopbil/?mat` för att se bilder per sekund. Figurerna görs med `verktyg/skulpt.py` och packas med `verktyg/packa.py`. Använder en egen, nyare Three.js i `sopbil/lib/`. |
| `corp/`     | "Corporate Accounts", ett spel för vuxna om IT-sälj. Sex veckor med röster. Ligger först på startsidan, märkt "För vuxna". `corp/?prov` visar dagväljaren i pausmenyn. Säljtavlan (gemensam topplista) och statistiken utan namn finns i `tavla.js` och kräver att `corp/tavla.sql` har körts i Supabase. Finns bara på svenska. Konceptet finns i `corp/SPEC.md`, allt som sägs i `manus.js`, spelet i `game.js` (med `INSTALLNINGAR` högst upp), figurerna i `figurer.js` och pokern i `poker.js`. Öppna `corp/?ratten` för att se slutscenen. |
| `flytt/`    | "Flyttlasset", under uppbyggnad och därför sist i menyn: lasta den egna bilen på rastplatsen, balansera med gas och broms till nästa, tjäna mynt på det som kommer fram och på trick, och bygg ut bilen. Man kan byta lass med andra, och det som tappas hamnar på second hand. Fysiken, sakerna och vägarna finns i `fysik.js` (med `FYSIK` högst upp, där man ändrar hur bilen känns) inställningarna i `grund.js`, själva spelet i `game.js`, allt som ritas i `grafik.js`, ljuden i `ljud.js` och `ljud/` (gjorda med ElevenLabs) och spelarna i `spelare.js`, som också låter en spelare fortsätta på en annan enhet med fyra siffror (kräver `profiler.sql`). `node flytt/verktyg/provkor.mjs 1` låter låtsasförare köra resa 1. Använder fysikmotorn Planck.js i `flytt/lib/` (MIT-licens, står överst i filen). Lassen man kan byta till och second hand finns bara på enheten. |
| `test3d/`    | Testsida för 3D (inte i menyn): visar vad iPad/Xbox klarar. |
| `three.min.js` | Three.js r159, som 3D-spelen använder (MIT-licens, se `three-LICENSE.txt`). |

Varje spel är en egen mapp med en `index.html` och en `game.js`. Det mesta
man vill ändra finns i `INSTALLNINGAR` högst upp i `game.js`. Spara filen
och ladda om sidan, så syns ändringen.

Spelen fungerar på iPad, telefon och dator. Uppe till vänster finns två
knappar: 🏠 tar en tillbaka till menyn och ⏸ pausar. I pausmenyn kan man
fortsätta, börja om eller gå till menyn. På datorn pausar man med P eller
Esc. Spelen pausar också av sig själva om man byter app.

## Svenska och engelska 🇸🇪🇬🇧

Alla spel finns på svenska och engelska. Språket väljs av sig självt:

- **Svenska** om webbläsaren är inställd på svenska, eller om enheten står
  på svensk tid (då är man nog i Sverige).
- **Engelska** annars.

Uppe till höger i menyn finns en knapp för att byta språk. Valet sparas på
enheten och gäller i alla spel.

När man skriver en ny text i ett spel skriver man den på båda språken:

```js
ritaText(t("Tryck för att börja", "Tap to start"), x, y, storlek);
```

I HTML skriver man svenskan som vanligt och engelskan i `data-en`:

```html
<button data-en="Continue">Fortsätt</button>
```

Varje spel laddar `sprak.js` före sin `game.js`.

## Topplista 🏆

Varje spel har en topplista med de 50 bästa resultaten. De 10 bästa syns
först, och *▼ Visa alla* visar resten (`antal` och `visas` i `topplista.js`;
`supabase.sql` hämtar lika många). Bordsplaceringen
är ett pussel utan poäng, så där räknas stjärnorna: när man har spelat
sista banan i en fest kommer alla stjärnor man har samlat med.

- När spelet är slut och man har kommit med på topplistan får man **skriva
  sitt namn**. Namnen man har skrivit förut syns som knappar, så att man
  bara behöver trycka på sitt namn. Vill man inte vara med trycker man
  *Spara inte*.
- Topplistan för ett spel finns i **pausmenyn**. Alla topplistorna finns
  under **🏆 Topplista** i menyn.
- Topplistan är **gemensam för alla som spelar**, på alla enheter (se
  Topplistan på nätet nedan). Utan internet sparas resultaten på enheten
  och skickas när internet är tillbaka.

### Topplistan på nätet 🌍

Topplistan sparas i en gratis databas i Supabase. Det finns tre lägen, som
väljs högst upp i `topplista.js`:

- `global: true` (som nu): **en topplista för alla** som spelar. När man
  skriver sitt namn står det att alla ser det, och att man bara ska skriva
  sitt förnamn. Första gången en enhet öppnar spelen följer dess gamla
  resultat med upp.
- `global: false` och `familjelista: true`: bara enheter med samma
  familjekod delar topplista (se nedan).
- Båda `false`: topplistan finns bara på varje enhet.

Vill man ta bort ett namn från den globala listan gör man det i Supabase:
**Table Editor → topplista**, markera raden och ta bort den.

Nyckeln i spelen är publik, så `supabase.sql` har spärrar mot att någon
fyller databasen med skräp: varje lista behåller bara de 50 bästa, och det
får komma högst 100 nya resultat i timmen från samma internetanslutning och
högst 3000 per dygn sammanlagt. Blir det stopp ligger resultaten kvar på
enheten och skickas senare. Ändrar man `antal` i `topplista.js` ska 50 ändras
på två ställen i `supabase.sql` också.

Så kopplar man in Supabase (det är redan gjort):

1. Skapa ett nytt projekt på [supabase.com](https://supabase.com) (New
   project). Namn spelar ingen roll, till exempel `bajskorv`.
2. Öppna **SQL Editor**, klistra in allt i `supabase.sql` och tryck **Run**.
3. Gå till **Project Settings → API** (eller **API Keys**) och kopiera
   *Project URL* och *Publishable key* (eller den äldre *anon public*).
   De är gjorda för att synas i webbläsaren, så de får ligga i koden.
4. Klistra in dem i `supabaseAdress` och `supabaseNyckel` högst upp i
   `topplista.js`.

#### Familjekod

Med `global: false` och `familjelista: true` kan familjens iPads och
telefoner dela topplista. Varje familj har en **familjekod** (till exempel `K7QM-2XPA`),
och bara enheter med samma kod ser samma lista. Främlingar kan alltså inte
se barnens namn eller skriva något på listan. Utan internet sparas
resultaten på enheten och skickas när internet är tillbaka.

Då finns en ruta längst ner under **🏆 Topplista** i menyn:

- **Ny familjekod** skapar en kod. Enhetens gamla resultat följer med.
- **Jag har en kod** låter en annan enhet gå med.
- Med `familjeLank: true` i `topplista.js` finns också en knapp, **📤 Skicka
  länk**, som skickar en länk. Öppnar man länken på en annan enhet går den
  med i familjen. Den är avstängd just nu.
- **Lämna** gör att enheten slutar dela (resultaten ligger kvar på enheten).

**Bra att veta:** Supabase lägger gratisprojekt i viloläge om ingen har
använt dem på en vecka. Då fungerar spelen ändå, men resultaten skickas
inte förrän man har väckt projektet igen (Restore project på supabase.com).

För att projektet inte ska somna hämtar GitHub topplistan var tredje dag
(`.github/workflows/hall-vaken.yml`). Körningarna syns under **Actions** på
GitHub, och där kan man också köra den för hand (**Run workflow**). Har
ingen ändrat något i repot på 60 dagar stänger GitHub av den. Då kommer ett
mejl, och man slår på den igen under **Actions**.

Så här kopplar man in topplistan i ett spel:

```js
// När spelet är slut
Topplista.nyttResultat("stjarnor", poang);
```

```html
<!-- En knapp som visar topplistan, t.ex. i pausmenyn -->
<button class="menyknapp sekundar" type="button" data-topplista="stjarnor" data-en="🏆 High scores">🏆 Topplista</button>
```

Spelet måste också finnas i `SPELEN` högst upp i `topplista.js`. Där står
också hur många som får plats (`antal`) och hur långa namnen får vara
(`langstaNamn`).

## Utan internet ✈️

Spelen fungerar utan internet, till exempel i bilen eller på flyget. Första
gången man öppnar spelen (med internet) sparas alla filerna på enheten. Har
man internet hämtas alltid den senaste versionen, så ändringar syns direkt.

Det sköts av `sw.js`. Lägger man till ett nytt spel ska dess mapp in i
listan `FILER` i `sw.js`, annars fungerar det nya spelet bara med internet.

## Fånga stjärnorna ⭐

Styr katten med fingret (eller musen/piltangenterna), fånga ⭐ 🍓 🍪 och
undvik 💣. Man har tre liv.

Testa att ändra i `stjarnor/game.js`:

- byta `spelare: "🐱"` mot `"🐶"`, `"🦄"` eller `"🚀"`
- lägga till fler saker i `braSaker`, till exempel `"🍕"` eller `"💎"`
- byta `"💣"` mot `"👻"` eller `"🦈"`
- göra spelet lättare eller svårare med `chansForDalig`, `liv` och `falltidStart`

## Parkourkatten 🐱

Katten springer av sig själv genom staden.

- **Tryck** för att hoppa. **Tryck igen i luften** för att göra en volt.
- **⬇-knappen** gör en kullerbytta på gatan (bra för att komma under örnen
  🦅), eller hoppar ner från ett tak.
- Varje bit av staden har två vägar: uppe på taken eller nere på gatan. På
  den ena står ofta ett ont djur. Tar man fel väg blir katten skrämd och lite
  mer tilltufsad: lurvig päls, vikt öra, plåster och hängande svans.
- Det finns tre sorters skurkar:
  - de som står still: 🐺🐍🐊🐗🐻🦂🕷️🦍
  - de som springer emot katten: 🐀🐕🦡 (hoppa över dem!)
  - de som flyger lågt: 🦅🦇🐝 (rulla under dem!)
- Blir katten skrämd 3 gånger förvandlas den till en **ond katt** 😈. Då blir
  alla djur söta 🐱🐰🐥🐹🐶🦔, och nu är det katten som skrämmer dem. Det ger
  mest poäng. Efter 45 sekunder som ond katt är spelet slut.

Poäng får man för hopp, volter, kullerbyttor, att ta sig upp på tak och
långhopp mellan tak. Gör man trick tätt efter varandra får man combo (upp
till x5), som gör poängen flera gånger större.

På vägen ligger godsaker. Ju ovanligare, desto mer poäng:

| Godsak | Poäng | Hur vanlig |
|--------|-------|------------|
| 🐟     | 5     | Överallt   |
| 🥛     | 10    | Ganska ofta |
| 🧀     | 20    | Ibland     |
| 🍗     | 40    | Sällan     |
| 👑     | 100   | Mycket sällan |
| 💎     | 250   | Jättesällan |

De ovanliga godsakerna glittrar. Ibland svävar en av dem högt upp mellan
två tak, och då måste man göra en volt för att nå den.

I bakgrunden spelar en trudilutt. När katten blir ond byter den till en
läskigare melodi. Musiken kan stängas av i pausmenyn.

Testa att ändra i `parkour/game.js`:

- vilka djur som är onda och söta (`ondaDjur`, `springandeDjur`,
  `flygandeDjur`, `sotaDjur`)
- vilka godsaker som finns, hur mycket poäng de ger och hur vanliga de är
  (`godsaker`)
- melodin: längst ner i `game.js` finns `MUSIK`, där varje siffra är en ton
- hur många gånger man kan bli skrämd (`skramdGanger`)
- hur länge man är ond katt (`ondTid`)
- hur fort katten springer (`fartStart`, `fartMax`)
- hur mycket poäng varje trick ger (`poang`)
- kattens färg (`kattFarg`, `ondKattFarg`)

## Låt pappa vila 🛋️

Pappa vilar i fåtöljen och scrollar på telefonen. Du är ett barn som
springer runt i vardagsrummet och leker, men tyst, så att pappa får vila.

- **Dra med fingret** (eller tryck någonstans) så springer barnet dit. På
  datorn går det också med piltangenterna eller WASD.
- **Tryck på en sak** så springer barnet dit och börjar leka. Man leker så
  länge man står still bredvid saken.
- Varje sekund som pappa får vila ger 1 poäng. Leker man ger det mer, men
  ju roligare sak, desto mer låter det:

  | Sak       | Poäng per sekund | Ljud |
  |-----------|------------------|------|
  | 📖 Läsa    | 1                | Tyst 🤫 |
  | 🖍️ Rita    | 2 (+20 när teckningen är klar) | Lite 🔈 |
  | ⚽ Boll    | 3                | Mellan 🔉 |
  | 🧱 Klossar | 5 (men tornet rasar ibland – KRASCH!) | Lite 🔈 |
  | 🥁 Trumma  | 12               | Jättemycket 🔊 |

- **Städa:** Hunden 🐕 släpar fram leksaker. Spring över dem för att plocka
  upp (man kan bära 3) och lägg dem i leksakslådan. Varje leksak ger 25
  poäng, och 3 på en gång ger lite extra. Har man händerna fulla och kliver
  på en leksak säger det "Aj!" och låter.
- **Ljudmätaren** högst upp visar hur mycket det låter. Pappas ansikte åker
  med på mätaren (😌 → 🤨 → 😒), och når den 😡 längst till höger blir pappa
  störd och man förlorar ett ❤️. Efter 3 gånger är spelet slut. Små pilar
  visar om det blir mer ljud (›››) eller om pappa lugnar sig (‹‹‹), och
  ikonen till vänster visar vad som låter just nu. När pappa börjar bli
  störd syns samma ansikte i en tankebubbla ovanför honom.
- **Oväntade händelser** dyker upp då och då (efter ett ❗) och då måste man
  springa och fixa dem:
  - ⚽ **Bollen rullar iväg** mot pappa. Fånga den innan den når fåtöljen,
    annars blir det BONK!
  - 🐕 **Hunden skäller.** Spring dit och klappa den.
  - 🏎️ **Leksaksbilen startar** och kör runt och tutar. Det låter extra
    mycket när den kör på mattan. Fånga den och lägg den i lådan.

  Varje fixad händelse ger 10 poäng.
- **Pappas matta** runt fåtöljen ska man inte gå på – då märker han dig
  direkt. Barnet går själv runt mattan om man trycker på andra sidan.
- Är det tyst en stund **somnar pappa** 😴. Då blir alla poäng dubbla, men
  han vaknar lättare.
- Ju längre man spelar, desto tröttare blir pappa och desto lättare blir
  han störd.

Testa att ändra i `pappa/game.js`:

- vad man kan leka med, hur mycket poäng det ger och hur mycket det låter
  (`lekar`)
- vilka leksaker hunden släpar fram (`leksaker`) och hur ofta (`hundTappar`)
- hur mycket poäng det blir för att städa (`poang`)
- hur lätt pappa blir störd (`lugnStart`, `lugnMinst`, `blirTrott`)
- hur många gånger man får störa pappa (`liv`)
- hur ofta det händer något oväntat och hur mycket det låter (`handelser`)
- barnets och pappas färger (`barnFarg`, `harFarg`, `pappaFarg`)
- vaggvisan: längst ner i `game.js` finns `MUSIK`

## Hundpromenaden 🐕

Du är ute och går med hunden. Hunden vill nosa på allt, jaga allt och
bajsa överallt. Ta dig hem med en glad hund och en ren trottoar!

- **Välj hund** på startskärmen (tryck på ett kort, eller använd
  piltangenterna):
  - **🐕 Hunden:** lagom på allt. Bra att börja med.
  - **🌭 Taxen:** kort och snabb, drar inte så hårt och gräver gropar
    överallt. Ibland hittar den ett ben.
  - **🐩 Pudeln:** fin och lugn. Blir inte lika vild, bajsar mer sällan och
    vägrar gå i pölar. Blir den blöt är den förolämpad. Influencern kallar
    den "en kollega".
  - **🦮 Sankt Bernhard:** jättestor och långsam, men drar dig överallt.
    Jättestora bajs som det går åt två påsar till. Låses upp när man fått
    800 poäng.
  - **🐈 Katten:** går inte i koppel. Eller? Lyssnar inte alltid på "Fot!",
    lägger sig ibland och vägrar gå, jagar inte katter och apporterar inte.
    Hundägarna undrar om det är en katt. Låses upp när man kommit hem en
    gång.
- **Dra med fingret** (eller använd piltangenterna/WASD) så går barnet dit.
  Hunden sitter i kopplet och drar åt sitt eget håll. När den drar riktigt
  hårt blir barnet släpat efter ("Wiiiii!").
- **Tryck på hunden** (eller mellanslag) så säger barnet **"Fot!"** och
  hunden kommer tillbaka. Sedan dröjer det en liten stund innan man kan säga
  det igen (ringen runt hunden visar när). När hunden fått syn på något
  visas ett ❗ – säger man "Fot!" precis då får man extra poäng.
- **💩 Bajs:** Hunden bajsar ibland. Gå över bajset för att plocka upp det,
  så går det åt en påse 🛍️. Påsar finns i påsautomaterna och ibland på
  marken. Lämnar man bajset dyker en granne upp. Har man inga påsar kvar
  kliver man i det. Ibland kommer ett glittrande **🌈 regnbågsbajs** som
  ger 250 poäng.
- **Hundmätaren** högst upp visar hur hunden mår, från 🥱 till 🤪. Hunden
  får tråkigt om den bara går, så låt den nosa på träd och stolpar och hälsa
  på andra hundar. Men jagar den katter, ekorrar och ankor blir den vild,
  och når mätaren 🤪 smiter den. Då måste man springa ikapp. Smiter hunden
  3 gånger är promenaden slut.
- **❗ Oväntade händelser** dyker upp då och då, på alla banor:
  - **📮 Brevbäraren** kommer springande med ett paket. Hunden HATAR
    brevbärare och ser honom på långt håll. Hinner man säga "Fot!" innan
    hunden jagar honom blir han glad, och man får utmärkelsen
    **Brevbärarens vän**.
  - **🌧️ Regnskur!** "Det var väl skönt med lite friskluft?" Det blir mörkt
    och regnar, det blir nya pölar, och hunden vill hem NU och drar barnet
    framåt som en galning. Efteråt är hunden blöt och skakar sig på folk.
  - **🚒 Brandbilen** kör förbi med sirenen på, och hunden sätter sig och
    ylar. (Katten bryr sig inte.)
  - **🍦 Glassbilen** kör fram och stannar och spelar sin melodi. Familjeregeln
    säger att glassen är slut när glassbilen spelar musik (barnet tror inte på
    det). Hunden springer dit och tigger. Ställer man sig vid luckan köper man
    en glass, och på stranden tar måsen den.
- **Trassel:** Jagar hunden en ekorre runt ett träd trasslar kopplet sig.
  Gå runt trädet åt det håll som pilen visar för att få loss det.
- Promenaden går genom fyra banor och sedan hem:
  - **🏘️ Kvarteret:** lyktstolpar med lappar, katter på staketen och en sur
    gubbe med en perfekt gräsmatta som hunden gärna vill bajsa på.
  - **🌳 Parken:** dammen med ankor, ekorrar, korvkiosken, hundrastgården och
    en pappa på en parkbänk.
  - **🏙️ Stan:** butiker med skyltar, bilar på gatan, en fontän med duvor,
    lattepappan på caféet, gatumusikanten som spelar "sin egen" låt
    Wonderwall (hunden ylar med), brevbäraren som hunden HATAR och cykelbud
    som vill ha fem stjärnor.
  - **🏖️ Stranden:** badhytter, parasoller, krabbor som nyper, måsar,
    flickan med sandslottet (håll i hunden!), solbadaren, mannen med
    metalldetektorn, kallbadaren som lockar ut hunden i vattnet och en
    glasskiosk. Köper man en glass tar måsen den.
- Förlorar man på en senare bana kan man **försöka igen från den banan**, med
  poängen man hade när banan började.
- **📱 Influencern** dyker upp på alla banor: med pudeln Coco i matchande
  rosett, när hon vill filma din "autentiska" hund, med Coco i handväskan,
  när hon gör en fika-reel i stan och när hon mediterar live på stranden. När hon filmar lyser en röd **REC**-lampa. Händer något
  pinsamt framför kameran (barnet släpas, hunden bajsar, plaskar, smiter
  eller man kliver i bajs) går det **viralt**: man får poäng och nya
  följare, som syns högst upp och när man kommer hem. Plockar man upp bajs
  på film blir det bara 3 likes.
- **🎾 Padelgrannen** frågar om man har testat padel och tappar bollen över
  staketet. Hunden springer efter den och kommer tillbaka med den
  (**apport**), och då blir den lugn och nöjd. Man kan också plocka upp
  bollen själv.
- **🛴 Elsparkcyklar** ligger slängda mitt i vägen. Hunden vill gärna nosa
  på dem, och kissar alltid på dem ("Rättvisa.").
- **👀 Grannarna ser allt.** Kliver man i bajs i kvarteret, eller lämnar
  det, rör sig en gardin och ett par ögon tittar ut.
- **Fler figurer man möter:**
  - **💼 Fastighetsmäklaren** (kvarteret) har visning: ljust och fräscht,
    bara lite fukt i källaren. Varje gång hunden skäller nära honom räknar
    han det som ett bud, och priset går upp. Kissar hunden på TILL
    SALU-skylten står det "husdjursvänligt" i annonsen, och bajs kallar han
    "lantlig charm".
  - **🌿 Homeopaten** (kvarteret) ger hunden en droppe för lugn, utspädd en
    miljon gånger. Effekt: ingen.
  - **🏋️ Alfahannen** (parken) vaknar 04.30 och tar isbad. Springer hunden
    fram till honom skriker han, men han blev inte rädd. Det var uppvärmning.
  - **🤵 Matskribenten** (vid korvkiosken) recenserar korven, och bajsar
    hunden i närheten recenserar han det också. Två av fem.
  - **🕴️ Tech-investeraren** (stan) disruptar hundpromenader. Plockar man upp
    bajs framför honom investerar han (Riskkapital!).
  - **🛋️ Psykologen** (stan) undrar hur det känns när hunden drar, och
    släpas barnet förbi har det en otrygg anknytning. Det blir 1 200 kr.
  - **📚 Läraren med värdegrund** (parken) går med sin klass i reflexvästar
    och sätter ord på känslor. Hunden vill hälsa på barnen ("HUNDEN!!"), och
    alla hundar är olika och lika värda. Håller man i hunden får man en
    guldstjärna, och bajsar hunden i närheten hamnar det i veckobrevet.
  - **🦺 Ordningsvakten** (stan) stoppar barnet för kontroll: har hunden
    legitimation? Han visslar om barnet släpas förbi och skriver en rapport
    om hunden bajsar i närheten.
- På vägen möter man folk som säger saker, och ibland får man en
  🏆 utmärkelse. När man kommer fram får man ⭐⭐⭐ för en glad hund och en
  ren trottoar.

Testa att ändra i `hund/game.js`:

- hundarna man kan välja (`hundar`): hur snabba, stora och vilda de är, hur
  hårt de drar och vad som krävs för att låsa upp dem

- vad folk säger (`pratbubblor`), till exempel vad influencern säger när
  något går viralt (`influencerViral`), lapparna på lyktstolparna
  (`lappar`) och betygen när man kommer hem (`betyg`)
- hur mycket poäng det blir när något går viralt eller hunden apporterar
  (`poang`)
- hur ofta hunden bajsar (`bajsTakt`) och hur ofta det blir regnbågsbajs
  (`regnbage`)
- hur många påsar man har (`pasarStart`, `pasarMax`)
- hur ofta det händer något oväntat, vilka händelser som finns och hur länge
  det regnar (`handelser`)
- hur långt kopplet är (`koppel`) och hur fort barnet och hunden går
  (`fart`, `hundFart`, `jaktFart`)
- hur fort hunden får tråkigt eller blir vild (`humor`)
- vilka godsaker som finns och hur mycket poäng de ger (`godsaker`)
- vilka hundar och katter man möter (`andraHundar`, `katter`)
- vilka banor promenaden går genom, i vilken ordning och hur långa de är
  (`banor`)
- lapparna i stan (`lapparStan`), butikernas skyltar (`butiker`) och
  skyltarna på stranden (`skyltarStrand`)
- promenadvisslan: längst ner i `game.js` finns `MUSIK`

## Lagom tryck 💨

Pappa har ätit bönor. Han ska fisa så mycket som möjligt, men får inte
trycka så hårt att han bajsar på sig.

- **Håll fingret** på skärmen så krystar pappa. Ju längre man håller,
  desto större fis och desto mer poäng. På datorn håller man inne
  mellanslag.
- **Släpp** så kommer fisen. Små fisar heter t.ex. *Pipet*, stora heter
  *Trumpeten* eller *Tubakonserten*.
- Någonstans finns en **gräns** där pappa bajsar på sig. Den flyttar sig
  varje gång, så man får titta efter tecknen:
  1. magen kurrar (*kurr*)
  2. pappa svettas 💧
  3. ögonen spärras upp, han håller sig för baken och det säger *blubb*
- Släpper man precis innan gränsen blir det **bromsspår**: 1,5 gånger
  poängen, men underbyxorna får en brun fläck. Två bromsspår och
  underbyxorna är slut. Bajsar pappa på sig går ett helt par åt direkt.
  Pappa har 3 par 🩲. När alla är slut är spelet slut.
- **Ljudmätaren** högst upp: det blå är hur mycket det låter i rummet.
  Medan man håller åker pappas ansikte med mätaren. Släpper man när
  ansiktet är i det blå hör ingen fisen, och då blir det dubbla poäng.
  Hör någon den blir de andra i rummet generade.
- **Skyll på hunden** 🐕: hör någon fisen lyser knappen nere till höger i
  3 sekunder. Trycker man då får hunden skulden och man får lite extra
  poäng. Det går 2 gånger per bana. På datorn trycker man H.
- Fyra banor, med olika ljud runt omkring:
  - 🛗 **Hissen:** hissmusik, pling, någon nyser. Ibland tystnar musiken.
  - 📚 **Biblioteket:** nästan helt tyst. Vänta på stämpeln, bebisen
    eller boken som tappas.
  - 🎂 **Mormor fyller 80:** alla sjunger, och då är det fritt fram. Mormor
    hör ändå inte så bra.
  - 💒 **Bröllopet:** orgeln är din bästa vän. Akta dig för *"Om någon har
    något att invända…"*. Här finns ingen hund…
- Efter alla fyra banorna börjar en ny dag. Då krystar pappa fortare och
  gränsen kan komma tidigare.
- När spelet är slut får man en titel, från *Pruttpraktikant* till
  *Klimatbov*.

**👥 Två spelare:** På startskärmen väljer man 1 eller 2 spelare. Med två
spelare står två pappor bredvid varandra, blå och röd. Man håller tummen
på sin halva av skärmen (blå till vänster, röd till höger, på datorn A och
L), och båda krystar samtidigt.

- Båda papporna har en egen hemlig gräns. Man får släppa en fis per runda.
- Den som släpper **närmast sin gräns** utan att bajsa på sig vinner rundan
  och får en ⭐. Efter rundan ser man hur nära gränsen var och en kom.
- Bajsar man på sig, eller inte vågar krysta inom 8 sekunder, förlorar man
  rundan.
- Varje runda är i ett nytt rum. Den som först får 3 ⭐ vinner.
- Bäst är att hålla iPaden eller telefonen liggande, med en tumme var.

Testa att ändra i `fis/game.js`:

- hur många underbyxor pappa har (`underbyxor`)
- två spelare (`tvaSpelare`): hur många rundor man ska vinna, hur länge man
  får vänta, och spelarnas namn, färger och tangenter
- hur fort trycket ökar och var gränsen hamnar (`krystFart`, `grans`)
- hur tidigt varningarna kommer (`varningar`)
- fisarnas namn och ljud (`fisar`)
- tipsen, texterna när det går fel och titlarna (`tips`, `olyckor`, `titlar`)
- banorna: varje bana har en `tidslinje` där man bestämmer hur mycket
  det låter och när. Man kan också göra en helt egen bana.
- musiken: längst ner i `game.js` finns `MUSIK`

## Bordsplaceringen 🍽️

Ett pusselspel. Släkten ska på fest. Placera gästerna runt borden så att
alla blir nöjda. Det finns två fester:

- **🎂 Mormor fyller 80:** ett långt bord, fem banor.
- **💒 Bröllopet:** kusin Linnea gifter sig med Viktor. Brudparet sitter
  vid brudbordet, och gästerna sitter vid runda bord. Åtta banor, från ett
  runt bord till tre. Brudens katt Göran ska förstås sitta bredvid
  bruden.

- **Dra en gäst** från bänken till en stol. Man kan också **trycka på en
  gäst och sedan på en stol**. Sitter någon redan där byter de plats. Drar
  man en gäst tillbaka till bänken reser hen sig.
- På första banan visar en **hand 👆** hur man gör med det första
  önskemålet. Sedan får man klura själv.
- **Gästernas önskemål** står i listan bredvid bordet, med bilder så att
  man inte behöver kunna läsa:
  - 💕 vill sitta **bredvid** någon
  - 🚫 vill **inte** sitta bredvid någon
  - ↕️ vill sitta **mittemot** någon
  - ➡️ ska sitta vid en **stol med en bild**, till exempel 👑 (hedersplatsen),
    🪟 (fönstret), 🚪 (dörren), 🎤 (talarplatsen), 📶 (wifi:n) eller 💍
    (brudparets platser)
  - 🤝 vill sitta vid **samma bord** som någon
  - 🙅 vill sitta vid ett **annat bord** än någon

  Vid ett runt bord sitter alla i en ring. Man sitter bredvid de två på
  var sida, och har bordet ett jämnt antal stolar sitter man mittemot den
  på andra sidan.

  Önskemålen blir gröna när det stämmer och röda när det inte gör det. Vid
  bordet har varje gäst ett litet 😊 eller 😟, och 💢 syns mellan två som
  inte vill sitta bredvid varandra.
- **Tryck på en gäst** så får man veta vem det är och vad hen önskar.
  **Tryck på ett önskemål** så lyser gästerna det gäller. Här finns också
  skämten för de vuxna.
- **👵 Fråga mormor** om man kör fast. Då flyttar mormor en gäst till rätt
  plats. Man får fråga 2 gånger på varje bana.
- **🍽️ Servera!** när alla sitter. Då ser man direkt hur många stjärnor det
  blev.
- Stjärnor:
  - ⭐ Alla sitter vid bordet (då kan man gå vidare till nästa bana).
  - ⭐⭐ Alla önskemål stämmer.
  - ⭐⭐⭐ Någon har dessutom en **hemlig önskan**. Den dyker upp när man
    har klarat banan en gång. Gästen som har den har en liten 💭, och då
    och då syns en tankebubbla med vad hen tänker på, till exempel 💗👵
    (vill sitta bredvid mormor). Trycker man på kortet "en hemlig önskan"
    eller på gästen syns tankebubblan direkt.
- Banorna:
  - 🎂 Mormor fyller 80: ☕ Fikat, 🥗 Förrätten, 🍖 Varmrätten, 🎤 Talet
    och 🎂 Tårtan.
  - 💒 Bröllopet: 💍 Brudbordet, 📸 Fotografen, 🍝 Middagen, 🎸 Bestmannens
    låt, 🎤 Talen, 💃 Dansen, 🎂 Bröllopstårtan och 🌭 Nattkorven.

  Det blir fler gäster, bord och önskemål för varje bana. Varje fest börjar
  med sin första bana öppen.
- Mysig musik spelar i bakgrunden: en vals på mormors fest och en lugn
  melodi på bröllopet. Den kan stängas av i pausmenyn.

**Om skämten:** Spelet ska gå att spela för barn, men det finns lite extra
för de vuxna i det gästerna säger. De vuxna skämten handlar om vuxnas
fåniga vanor (morbror Bengts pärmar, kusinens katt Göran som är med
överallt, tant Gunnel som ger råd om allt), aldrig om vuxna saker. Allt som står ska gå att
läsa högt för en sjuåring vid middagsbordet.

Testa att ändra i `bord/game.js`:

- gästerna (`folk`): namn, ansikte, sak, färg och vad de säger. Är det en
  pojke som spelar kan "Du" få ansiktet `"👦"`.
- banorna (`banor`): borden (`bord`, ett långbord eller en lista med flera
  bord, både långa och runda), bilderna vid stolarna
  (`markeringar`), vilka gäster som är med (`gaster`), önskemålen (`regler`)
  och den hemliga önskan (`hemlig`)
- vad mormor säger när man frågar henne (`mormorSager`) och hur många
  gånger man får fråga på varje bana (`mormorFragor`)
- titlarna man får efter sista banan på en fest (`titlar`)
- festerna (`fester`): man kan lägga till en helt egen fest med egna banor
- `guide: true` på en bana gör att handen visar hur man gör med det första önskemålet
- `visaGrona: false` gör spelet svårare: då blir önskemålen inte gröna
  förrän man serverar
- musiken: längst ner i `game.js` finns `MUSIK`, där varje siffra är en
  ton, och `ACKORD`. Varje fest väljer sin melodi med `musik`.

Hur man skriver en egen bana står längst upp i `game.js`. Går en bana inte
att lösa kan mormor inte hjälpa till, så prova att lösa den själv först.

## Bus eller godis 🎃

Det är Halloween! Klä ut dig och ring på hos grannarna i kvarteret. Man får
samla godis mellan klockan 18 och 20, vilket är 5 minuter på riktigt.

- **Välj dräkt** på startskärmen: spöke, häxa, pumpa, skelett eller svart
  katt. Katten landar alltid på fötterna och tappar inget godis på
  bananskal, men hundarna ser den på längre håll och vill gärna jaga den.
- **Dra med fingret** (eller tryck någonstans, eller använd
  piltangenterna/WASD) så går barnet dit. Man får gå vart man vill i
  kvarteret, som har 36 hus på fyra gator. Man hinner inte alla på en kväll.
- **Gå fram till en dörr med en lysande pumpa 🎃** så ringer man på. Den som
  öppnar säger något och ger godis (eller något konstigt). Det man får syns
  en stund bredvid dörren. Sedan flyger godiset in i hinken och de konstiga
  sakerna (morötter, russin, tandborstar ...) in i ryggsäcken 🎒 uppe till
  vänster. Har man varit där syns en grön bock. Pumpor vid kanten av skärmen
  visar var de närmaste husen med godis finns.
- **Stanna vid dörren tills du får godiset!** Går man innan blir det inget
  ("Hallå? ...Barn nu för tiden."), men pumpan lyser kvar så att man kan
  komma tillbaka.
- **Andra rundan:** några grannar tänder pumpan igen senare på kvällen
  (tant Majken hittar mer i skafferiet, skämtpappan har ett nytt skämt och
  influencern vill göra en ny video). Studenterna vaknar först halv åtta.
- **Hinken** högst upp visar hur mycket godis man har. Strecken och ⭐ på
  hinken visar hur mycket som behövs för varje stjärna.
- **Klockan** uppe till höger visar hur dags det är. Den röda biten är
  tiden som är kvar till 20. Vissa hus stänger tidigt (Sture lägger sig
  kvart i sju) och pumpafamiljen öppnar först klockan 19.
- **Man kan tappa godis:**
  - 🍌 halkar man på ett bananskal ramlar godis ur hinken
  - 🐕 hundarna i flexikoppel springer fram och snor godis (spring ifrån dem!).
    Man ser godiset flyga ur hinken och in i munnen på hunden.
  - 🍂 en vindpust blåser iväg lite godis
  - 💀 spökhuset skrämmer en så att man tappar godis (men man får mer sedan)
- **Tappat godis** ligger kvar en stund, så man hinner plocka upp det igen.
- **Klockan 20** (eller om man går hem efter 19:30) går man hem. Där tar
  pappa **pappaskatt**. Den är olika varje kväll: procenten snurrar först
  och stannar sedan någonstans mellan 0 % (pappa somnade i soffan) och
  30 %. På resultatsidan flyger godiset från hinken till pappas skål, en
  stapel visar hur mycket var och en fick, och uträkningen står under
  (till exempel 🍬 57 − 👨 17 = 😋 40). Stjärnorna ⭐⭐⭐ och rekordet
  räknas på hela hinken, så det blir inte färre stjärnor för att pappa
  var hungrig.
- På gatorna går folk som säger saker: bananpappan (som tappar bananskal),
  hundägarna, tonåringen och barnen som tipsar om var det bästa godiset
  finns. Mamma och pappa skickar sms under kvällen.

**👥 Två spelare:** På startskärmen väljer man 1 eller 2 spelare, och med
två spelare väljer båda en dräkt (Blå och Röd).

- Skärmen delas i två halvor, en för varje barn. Liggande skärm delas på
  bredden, stående skärm på höjden. Man styr sitt barn med fingret på sin
  halva (på datorn Blå med WASD och Röd med piltangenterna).
- Varje barn har en ring i sin färg runt fötterna. En pil i kanten visar åt
  vilket håll det andra barnet är, och syns det andra barnet står namnet
  ovanför.
- **Samma hus:** står båda vid dörren när godiset delas ut delar de lika.
  Den som ringde på får det som blir över. Kommer det andra barnet efter
  att godiset är utdelat är det för sent.
- **Ensam vid dörren** får man allt, och sedan är huset tomt även för den
  andra.
- Går ett barn hem efter 19.30 väntar det hemma tills det andra kommer.
  Kvällen tar slut när båda är hemma eller klockan 20.
- Den som har mest godis vinner och får skriva in sig på topplistan. I
  tvåspelarläget tar pappa ingen skatt.

Testa att ändra i `godis/game.js`:

- hur lång kvällen är (`speltid`, i sekunder) och hur fort barnet går
  (`fart`)
- pappaskatten (`pappaskatt`): vilka procent det kan bli, hur ofta (`vikt`)
  och vad pappa säger
- hur mycket godis som behövs för stjärnorna (`stjarnor`)
- husen (`hus`): vem som bor där, vad de säger, hur mycket godis de ger, när
  de öppnar och stänger, vad det står på lappen på dörren och om de tänder
  pumpan igen senare (`igen`)
- vad grannarna säger om man går för tidigt (`gickForTidigt`)
- dräkterna (`drakter`) och vad folket på gatorna säger (`folk`)
- två spelare (`tvaSpelare`): namn, färger och tangenter för Blå och Röd
- hur länge det man får syns vid dörren (`visaGodis`) och hur fort det
  flyger iväg (`flygTid`)
- hur många bananskal det finns (`bananskal`), hur länge tappat godis ligger
  kvar (`tappatKvar`) och hur busiga hundarna är (`hundKoppel`, `hundSer`,
  `hundJagar`, `hundVila`)
- sms:en (`sms`), vad man säger om de konstiga sakerna (`skrap`) och vad
  pappa säger (`pappa`)
- musiken: längst ner i `game.js` finns `MUSIK`

## Bajsbyn 💩

Morfar tappar sina guldbajsar hela tiden. De hamnar på nya ställen varje
gång, och några ligger uppe på lådtornen. Den gula pilen visar vägen till
närmaste bajs.

| Läge | Hur det går till |
|---|---|
| 🗺️ Banor | Uppdrag från Morfar, bland annat dimma, kväll, första snön och en robotgräsklippare som flyttar bajsarna. 1–3 ⭐ beroende på hur mycket tid som är kvar. Nästa bana låses upp när man klarar en. När man klarar sista banan kommer alla stjärnor med på topplistan. |
| ⏱️ Jakten | 100 bajsar. Hur många poäng hinner du ta på 90 sekunder? Egen topplista. |
| 🔗 Kedjan | En bajs i taget. Varje bajs ger mer tid, men de hamnar längre bort. Egen topplista. |
| 🌼 Lugnt läge | Ingen tid. Bajsis hejar. Bra för de minsta. |

🟡 Guldbajs = 1 poäng, 💎 diamantbajs (en bajskorv av diamant) = 5 poäng,
⏰ klocka = 5 sekunder extra. Banorna och tiderna finns i `BANOR` och
`LAGEN` högst upp i `bajsbyn/game.js`. Nya banor läggs till sist i `BANOR`. Stjärnorna och rekorden sparas på enheten.

Styrning: joystick + HOPP på iPad, piltangenter/WASD + mellanslag på
datorn, och vänster spak + A på Xbox-handkontrollen (höger spak vrider
kameran, menyknappen pausar).

## Det går utför med Morfar ⛷️

Morfar från Bajsbyn har åkt på skidsemester. Man ser backen framifrån,
som en åskådare: Morfar kommer uppifrån och åker nedåt på skärmen. Han
åker av sig själv, och man styr bara höger och vänster. Rakt ner går
fortast, och en skarp sväng bromsar.

| Backe | Vad som finns där |
|---|---|
| 🟢 Barnbacken | Bred och långsam. Plocka guldbajsarna som Morfar har tappat. Kör man på något reser han sig bara igen. |
| 🔵 Slalombacken | Portar. Åk mellan pinnarna. Flera portar i rad ger en serie (×2, ×3 … upp till ×5). En miss börjar om serien. |
| 🔴 Hoppbacken | Hopp, stenar, stubbar och isfläckar. Sväng i luften för att snurra, men släpp spaken före landningen. |
| ⚫ Skogsbacken | Smal och snabb: portar, hopp över bäcken, pistmaskiner, andra åkare och snöfall. Morfar tål tre vurpor. I full fart ger allt dubbla poäng. |
| ♾️ Oändliga backen | Öppnas när man har klarat Skogsbacken. Ny varje gång, och det går fortare och fortare. Egen topplista. |

Varje backe ger 1–3 ⭐ efter hur många av backens poäng man tog. Nästa
backe låses upp när man klarar den förra. När alla fyra är klarade kommer
summan av de bästa åken med på topplistan. Stjärnorna och rekorden sparas
på enheten.

🟡 Guldbajs = 10 poäng, 💎 diamantbajs = 50, port = 50 × serien, hopp =
20–100 (mer i hög fart), ett varv i luften = 100. I backe 2–4 får man
också tidsbonus i mål. Poängen finns i `INSTALLNINGAR` och backarna i
`BANOR` högst upp i `skidor/game.js`. De fyra backarna ser likadana ut
varje gång, så att man kan lära sig dem.

Spelet har en egen sportig trudelutt med bas och trummor. Noterna finns i
`MUSIK` i `skidor/game.js`.

Styrning: spaken nere till vänster på iPad (samma som i Bajsbyn),
piltangenterna eller A/D på datorn, och vänster spak eller styrkorset på
Xbox-handkontrollen (A väljer i menyerna, menyknappen pausar).

## Katten Görans matteresa 🐱🎓

Ett lugnt mattespel för barn som är 5–12 år. Katten Göran (från
Bordsplaceringen) har tappat sin guldbjällra, och man följer honom på en
karta med en ny plats för varje nivå.

- **Välj ålder** på startskärmen (5–12 år). Man får välja en annan ålder
  än sin egen. Varje ålder har en fast trappa med 20 nivåer på två
  kartor, och de sista nivåerna leder mjukt mot nästa ålder. Frågorna slumpas,
  men alla med samma ålder får lika svåra frågor.
- **Sluta och spara:** när en nivå är klar kan man sluta och ändå skriva in
  sin poäng på topplistan.
- **En nivå:** samla 8 ⭐ (8 rätt). Man har 3 🐟 (Görans fiskar), och ett
  fel kostar en fisk. Det finns ingen tidsgräns, och antalet fel visas
  aldrig. Vid fel visas rätt svar med en bild, och nästa fråga av samma
  sort får en hjälpbild.
- **Första gången** en ny sorts fråga kommer visar Göran hur man gör.
  👓-knappen visar det igen.
- **Svar:** de minsta trycker på stora knappar med bilder, de äldre skriver
  på en sifferknappsats (eller tangentbordet på datorn).
- **Tredje fisken borta:** *Försök igen* (nivån börjar om från noll
  stjärnor) eller *Skriv in mig* på topplistan.
- **Poäng:** varje rätt svar ger 10 × nivån och en klarad nivå ger en
  bonus på 20 × nivån. Poängen är de klarade nivåerna plus de rätt svaren
  på nivån man slutade på.
- **Topplista per ålder**, som visar namn, högsta klarade nivå och poäng.
- **Röst:** frågan läses upp av sig själv för barn upp till 8 år, och 🔊
  läser upp den igen. Det kan stängas av i pausmenyn. Rösten är enhetens
  egen (på iPad finns en svensk röst).
- Lugn bakgrundsmusik (`musik.js`), som kan stängas av i pausmenyn.

Nivåtrappan och frågorna finns i `matte/fragor.js` (`NIVAER` och `TYPER`).
Kartan, Görans repliker och poängen finns högst upp i `matte/game.js`
(`PLATSER`, `REPLIKER`, `INSTALLNINGAR`). Vilken del av Skolverkets
kursplan varje nivå bygger på står i `matte/SPEC.md`.

Testa frågorna med `node matte/test.js`. Testlänkar (resultaten kommer
inte med på topplistan): `matte/?alder=9&niva=7` börjar på en nivå,
`?fro=42` ger samma frågor varje gång och `?test` visar rätt svar i ett
hörn.

**Supabase:** topplistan sparar nu också nivån. Kör hela `supabase.sql`
igen i Supabase (SQL Editor → New query → klistra in → Run). Tills dess
sparas resultaten ändå, men utan nivå.

## Ensamma hemma på lördag 🏠

Ett äventyr i 3D (kapitel 1–3). Storyn finns i `aventyr/STORY.md`. Man
väljer två syskon och spelar en eller två.

| | Xbox-handkontroll | iPad | Dator (spelare 1 / spelare 2) |
|---|---|---|---|
| Gå | Vänster spak eller styrkorset | Joysticken | WASD / piltangenterna |
| Hoppa | A | HOPP | Mellanslag / höger Shift |
| Gör något, prata | X | Knappen i mitten | F eller T / Enter |
| Byt barn (en spelare) | Y | 🔄 | C |
| Vrid kameran | Höger spak | Dra med fingret | Q och E |
| Paus | Menyknappen (☰) | ⏸ | P eller Esc |
| Välja i menyerna | Styrkorset och A | Tryck | Mus eller Tab och Enter |

Med två spelare har man en handkontroll var på Xboxen (den första är
spelare 1 🔵). På iPaden har spelare 1 joysticken till vänster och
spelare 2 den till höger. Flyttar spaken en muspekare på Xboxen ska
handkontrollen ställas in som spelkontroll i Edge.

## Tomtens verkstad AB 🎅

Tomten är sjukskriven (”akut julutmattning”), så nu är det du som är chef
för verkstaden. Spelet är gjort för att räcka hela december: man spelar en
stund varje dag, och nissarna jobbar vidare när man inte spelar.

- **Tryck på klappmaskinen** (den stora röda knappen mitt på varje våning)
  så blir det klappar 🎁. Siffran högst upp är alla klappar man har, och
  under den står hur många nissarna gör i sekunden.
- **Dagens leverans** 🛷: varje dag i december ska släden till ett nytt
  ställe (Kiruna, Göteborg, London, Kairo, Rio, Månen ... och hela världen
  på julafton). Kortet högst upp visar dagen, stället och hur många klappar
  som behövs. Målet är ungefär en kvarts klappar, och bara nya klappar som
  görs medan man spelar räknas (klapparna man redan har räknas inte, dem
  köper man saker för). Kortet visar hur många nya som är kvar att göra. När målet är nått hoppar släden nere vid marken:
  tryck på den och **kör släden själv** över hustaken. Släden flyger av sig
  själv, och man trycker när en skorsten är under den. Banan ser ut som
  stället man åker till (by, stad, strand, öken, nordpol eller månen).
  Guldskorstenar ger guldstjärnor. Sedan flyger släden över verkstaden,
  dagen får en stämpel och man ser vart släden ska i morgon. Man får
  **julstjärnor** ⭐ (10 för leveransen, 25 på julafton, en för var tredje
  klapp i en skorsten och en för varje guldskorsten), och varje stjärna gör
  allt 5 % fortare för alltid. Släden åker en gång per dag, men verkstaden
  börjar aldrig om. Turen går att köra igen på skoj. Julstjärnorna kommer
  med på topplistan.
- **Missade dagar** 📅: har man inte spelat några dagar kan man ta igen dem.
  När dagens leverans är klar trycker man på leveranskortet och väljer en
  missad dag. Den blir dagens leverans (med ett nytt mål efter hur fort
  verkstaden går nu), och man kör släden dit och får julstjärnor som vanligt.
  Varje dag kan levereras en gång.
- **Uppgradera** med den gröna knappen på varje våning (grå = inte råd än).
  Vid nivå 10, 25, 50, 100 ... går våningen **dubbelt så fort** och en ny
  nisse börjar. Stapeln på skylten visar hur långt det är kvar.
  Skylten visar också hur stor del av verkstadens klappar våningen gör
  (🎁 38 %, utan boostar). Ett jobb gör mest nytta på den största våningen.
  Under knappen står hur mycket fler klappar i sekunden köpet ger, alltså
  hur mycket siffran högst upp ökar.
  Knappen **×1** nere till höger byter till ×10 och Max.
- **Nya våningar** öppnas längst ner, där byggnadsställningen står:
  Inslagningen, Pepparkaksfabriken, Strumpstickeriet, Renstallet,
  Black Friday-lagret, IT-avdelningen, Konsultfirman, Poddstudion och
  Rymdbasen. De får öppnas efter hand i december (1, 1, 2, 3, 5, 7, 10, 13,
  16 och 19 december, `oppnarDag` i `game.js`). Innan dess väntar de på
  bygglov.
- **Dagens order** 📦 är ett mål i taget. Är den klar blir kortet gult, och
  man trycker på det för att få belöningen. **Extrauppdrag:** varje klar
  order ger också en julstjärna ⭐, högst 5 om dagen
  (`orderStjarnorPerDag` i `game.js`). Så kan man fortsätta samla stjärnor
  efter att släden har åkt.
  En order om att uppgradera väljer bara våningar som gör minst 10 % av
  klapparna (`orderMinAndel`), och kräver aldrig fler nivåer än man kan köpa
  för 20 minuters klappar (`orderMaxMinuter`). Så blir den aldrig en dyr
  spärr. En gammal order som inte uppfyller det byts ut när spelet startar.
- **Julkalendern** 📅: varje dag i december öppnas en ny lucka (de man har
  missat går att öppna i efterhand, och resten av året är alla öppna). I
  varje lucka händer något, till exempel att Nissefacket strejkar för gröt,
  att konsulten vill ”effektivisera julglädjen” eller att renarna kräver
  friskvårdsbidrag. Man väljer mellan två saker, och det man väljer gör att
  det går fortare eller långsammare en stund, eller ger något för alltid.
- **Nisseposten** 🧝: i brev från ordrar, luckor och guldrenen finns nissar
  att samla. Det finns 26 nissar (vanliga, ovanliga, sällsynta och
  legendariska), och var och en ger en bonus. Får man samma nisse igen går
  den upp i nivå: 1, 3, 6, 10 och 15 kort ger nivå 1–5. Kortet visar hur
  många som behövs till nästa nivå, och **MAX** på nivå 5. När man öppnar
  nisseposten står det om kortet gav en ny nivå ("Förut: …") eller ingen
  ökning den här gången (och vad nästa nivå ger). Nissar som har MAX kommer
  inte längre i nisseposten; är en hel grupp klar fördelas dess chans på de
  andra. Ger en lucka ett kort på en nisse med MAX får man klappar för 10
  minuter i stället. Medan kortet visas står den gamla takten kvar högst
  upp; när man stänger det hoppar siffran upp, blinkar grönt och visar hur
  mycket mer det blev (samma sak för luckor som ger något för alltid).
  Klapparna från ett MAX-kort räknas direkt men syns högst upp först när
  kortet stängs: då blinkar antalet grönt, "+X 🎁" glider fram och det
  plingar.
  Alla nissar finns i **nisseregistret**.
- **Jobb på våningarna** ⭐: bredvid klappmaskinen finns ibland en gul knapp.
  Trycker man på den får man göra ett kort jobb (15–20 sekunder): hamra
  spikar, slå in paket med papper, snöre, etikett och rosett, baka
  pepparkakor tills de är gyllene, fånga garn, mata renarna, fånga paket,
  laga buggar, fånga idéer, pipa bort svordomarna i podden eller styra
  raketen mellan stjärnor och meteoriter. Man får 1–3 stjärnor, och våningen går 2–4 gånger fortare i tre
  minuter. Sedan dröjer det fyra minuter innan våningen har ett nytt jobb.
  På en dator med mus eller styrplatta är spelytan bara 70 % av skärmens
  bredd (aldrig smalare än den är hög), så att pekaren hinner över.
  Bakgrunden fyller ändå hela skärmen. Korgen
  i fångstspelen följer musen utan att man behöver hålla in knappen.
- **Önskebrev** 📮: var fjärde minut kommer ett brev från ett barn (högst tre
  väntar i brevlådan, också när man inte spelar). Barnet har ritat vad hen
  önskar sig, så man behöver inte kunna läsa. Sedan bygger man leksaken
  själv: vad det är (robot, bil, nalle eller raket), färgen och något extra
  (vingar, krona, rosett eller stjärnor). Barnet blir alltid glatt, men ju
  mer som stämmer, desto fler klappar. Stämmer allt blir det nissepost också.
- **Besök i receptionen** 🔔: var femte till nionde minut står någon och vill
  göra affärer. Riskkapitalisten Viktor Växt (Hockeyklubban Ventures, i
  fleeceväst) ger massor av klappar direkt men vill ha en bit av allt ni gör,
  vill att kurvan ska se ut som en hockeyklubba eller att Påskharen ska köpa
  verkstaden. Säljaren Sixten Sälj säljer synergikaffe, klappar på blockkedjan,
  AI-nissen och Rudolfmynt, och lovar alltid enorm avkastning (ROI). Köper man
  något räknar revisorn Rut ut den riktiga avkastningen efteråt och jämför med
  vad Sixten lovade. Vissa köp lönar sig, andra inte alls. Besökaren väntar
  en och en halv minut.
- **Det händer saker i verkstaden**: en nisse somnar 💤, det börjar brinna 🔥,
  en maskin går sönder 🔧, konsulten Kenneth smyger iväg med en säck klappar
  💼 eller en ren rymmer 🦌. Våningen gör hälften så många klappar tills man
  har fixat det. Tryck på det som händer (elden och maskinen behöver flera
  tryck, Kenneth och renen måste man hinna fånga). Den som fixar får klappar
  och en rolig replik. Händer det på en våning man inte ser kommer en röd
  knapp längst ner som scrollar dit.
- **Guldrenen** 🦌 flyger förbi ibland. Fångar man den blir det guldrush
  (allt går 5 gånger fortare, även ovanpå jobb och andra boostar), klappar
  (lika många som verkstaden gör på 5 minuter i den takt som gäller just då)
  eller nissepost. Den börjar utanför skärmen, så den syns inte i förväg.
- **När man kommer tillbaka** står det vad nissarna har gjort medan man var
  borta (högst 8 timmar, fler med vissa nissar), och lite nyheter från
  verkstaden.
- **Nya nissar**: när en våning får en ny nisse säger Gunnel något om den
  nyanställda (”Hon har många paket i luften”), och när det går dubbelt så
  fort har Kenneth en förklaring (”Synergierna har slagit in”).

Spelet sparas på enheten (`localStorage`, nyckeln `jul`). Siffrorna för
våningarna står högst upp i `jul/game.js`, och alla texter (luckor,
nissar, ordrar och nyheter) står i `jul/texter.js`. Grafiken finns i
`jul/grafik.js`, slädturen i `jul/sladtur.js`, jobben på
våningarna i `jul/jobb.js` och önskebreven i `jul/brev.js`.

**Spelare:** varje person på enheten har en egen verkstad. Startskärmen
frågar *Vem spelar?*; man trycker på sitt namn eller på *➕ Ny spelare* (namn
och ett djur). Två spelare på samma enhet får inte heta likadant. *Ändra
spelare* byter namn eller tar bort en spelare, och *👤 Byt spelare* finns i
pausmenyn. *🔄 Börja om* i pausmenyn gäller bara den som spelar (spelet frågar
först). Ett gammalt sparat spel blir den första spelaren.

**Ljud:** i pausmenyn kan man stänga av ♪ musiken, 🗣️ rösterna och 🔔
effekterna (tryck, pling, fanfarer, minispelen och slädturen) var för sig.
Valen gäller hela enheten.

På topplistan står spelarens djur och namn (till exempel *🦊 Andreas*), och
varje spelare har bara en rad som uppdateras efter varje leverans. Spelaren har
ett hemligt id, så två som heter likadant på olika enheter blandas inte ihop
(djuret gör att man ser skillnad). Finns det bara en spelare och webbläsaren
får spela ljud direkt börjar spelet med en gång.

**Ström:** varje gång något rör sig i en SVG-bild får webbläsaren räkna om
och rita om sidan. Därför rör sig spelet bara 20 gånger i sekunden
(`BILDER_PER_SEK` i `jul/game.js`), inte 60–120 som skärmen: huvudloopen går
i den takten, och de ständiga animationerna (nissar, maskiner, ljusslingor,
blinkande ögon) pausas och flyttas fram av loopen (`flyttaAnimationer`).
Korta engångsrörelser, guldrenen, slädturen och jobben går i full fart.
Våningar som inte syns på skärmen står helt still, liksom allt under
pausmenyn, slädturen, jobben och startskärmen. Slädturen och jobben ritas
högst cirka 60 gånger i sekunden och med högst runt 4 miljoner pixlar.
Staplarna i HUD:en flyttas med `transform`. Står spelet öppet utan att någon
rör musen, trycker eller skriver på en minut (`VILA_EFTER`), eller ligger
fönstret bakom ett annat, står nissarna och snön still tills någon rör spelet
igen (siffrorna räknas upp ändå). Utan det här blir en dator varm och
batteriet tar slut fort.

**Supabase:** topplistan sparar nu också nivån. Kör hela `supabase.sql`
igen i Supabase (SQL Editor → New query → klistra in → Run). Tills dess
sparas resultaten ändå, men utan nivå.

## Ensamma hemma på lördag 🏠

Ett äventyr i 3D (kapitel 1–3). Storyn finns i `aventyr/STORY.md`. Man
väljer två syskon och spelar en eller två.

| | Xbox-handkontroll | iPad | Dator (spelare 1 / spelare 2) |
|---|---|---|---|
| Gå | Vänster spak eller styrkorset | Joysticken | WASD / piltangenterna |
| Hoppa | A | HOPP | Mellanslag / höger Shift |
| Gör något, prata | X | Knappen i mitten | F eller T / Enter |
| Byt barn (en spelare) | Y | 🔄 | C |
| Vrid kameran | Höger spak | Dra med fingret | Q och E |
| Paus | Menyknappen (☰) | ⏸ | P eller Esc |
| Välja i menyerna | Styrkorset och A | Tryck | Mus eller Tab och Enter |

Med två spelare har man en handkontroll var på Xboxen (den första är
spelare 1 🔵). På iPaden har spelare 1 joysticken till vänster och
spelare 2 den till höger. Flyttar spaken en muspekare på Xboxen ska
handkontrollen ställas in som spelkontroll i Edge.

## Tomtens verkstad AB 🎅

Tomten är sjukskriven (”akut julutmattning”), så nu är det du som är chef
för verkstaden. Spelet är gjort för att räcka hela december: man spelar en
stund varje dag, och nissarna jobbar vidare när man inte spelar.

- **Tryck på klappmaskinen** (den stora röda knappen mitt på varje våning)
  så blir det klappar 🎁. Siffran högst upp är alla klappar man har, och
  under den står hur många nissarna gör i sekunden.
- **Dagens leverans** 🛷: varje dag i december ska släden till ett nytt
  ställe (Kiruna, Göteborg, London, Kairo, Rio, Månen ... och hela världen
  på julafton). Kortet högst upp visar dagen, stället och hur många klappar
  som behövs. Målet är ungefär en kvarts klappar, och bara nya klappar som
  görs medan man spelar räknas (klapparna man redan har räknas inte, dem
  köper man saker för). Kortet visar hur många nya som är kvar att göra. När målet är nått hoppar släden nere vid marken:
  tryck på den och **kör släden själv** över hustaken. Släden flyger av sig
  själv, och man trycker när en skorsten är under den. Banan ser ut som
  stället man åker till (by, stad, strand, öken, nordpol eller månen).
  Guldskorstenar ger guldstjärnor. Sedan flyger släden över verkstaden,
  dagen får en stämpel och man ser vart släden ska i morgon. Man får
  **julstjärnor** ⭐ (10 för leveransen, 25 på julafton, en för var tredje
  klapp i en skorsten och en för varje guldskorsten), och varje stjärna gör
  allt 5 % fortare för alltid. Släden åker en gång per dag, men verkstaden
  börjar aldrig om. Turen går att köra igen på skoj. Julstjärnorna kommer
  med på topplistan.
- **Missade dagar** 📅: har man inte spelat några dagar kan man ta igen dem.
  När dagens leverans är klar trycker man på leveranskortet och väljer en
  missad dag. Den blir dagens leverans (med ett nytt mål efter hur fort
  verkstaden går nu), och man kör släden dit och får julstjärnor som vanligt.
  Varje dag kan levereras en gång.
- **Uppgradera** med den gröna knappen på varje våning (grå = inte råd än).
  Vid nivå 10, 25, 50, 100 ... går våningen **dubbelt så fort** och en ny
  nisse börjar. Stapeln på skylten visar hur långt det är kvar.
  Skylten visar också hur stor del av verkstadens klappar våningen gör
  (🎁 38 %, utan boostar). Ett jobb gör mest nytta på den största våningen.
  Under knappen står hur mycket fler klappar i sekunden köpet ger, alltså
  hur mycket siffran högst upp ökar.
  Knappen **×1** nere till höger byter till ×10 och Max.
- **Nya våningar** öppnas längst ner, där byggnadsställningen står:
  Inslagningen, Pepparkaksfabriken, Strumpstickeriet, Renstallet,
  Black Friday-lagret, IT-avdelningen, Konsultfirman, Poddstudion och
  Rymdbasen. De får öppnas efter hand i december (1, 1, 2, 3, 5, 7, 10, 13,
  16 och 19 december, `oppnarDag` i `game.js`). Innan dess väntar de på
  bygglov.
- **Dagens order** 📦 är ett mål i taget. Är den klar blir kortet gult, och
  man trycker på det för att få belöningen. **Extrauppdrag:** varje klar
  order ger också en julstjärna ⭐, högst 5 om dagen
  (`orderStjarnorPerDag` i `game.js`). Så kan man fortsätta samla stjärnor
  efter att släden har åkt.
  En order om att uppgradera väljer bara våningar som gör minst 10 % av
  klapparna (`orderMinAndel`), och kräver aldrig fler nivåer än man kan köpa
  för 20 minuters klappar (`orderMaxMinuter`). Så blir den aldrig en dyr
  spärr. En gammal order som inte uppfyller det byts ut när spelet startar.
- **Julkalendern** 📅: varje dag i december öppnas en ny lucka (de man har
  missat går att öppna i efterhand, och resten av året är alla öppna). I
  varje lucka händer något, till exempel att Nissefacket strejkar för gröt,
  att konsulten vill ”effektivisera julglädjen” eller att renarna kräver
  friskvårdsbidrag. Man väljer mellan två saker, och det man väljer gör att
  det går fortare eller långsammare en stund, eller ger något för alltid.
- **Nisseposten** 🧝: i brev från ordrar, luckor och guldrenen finns nissar
  att samla. Det finns 26 nissar (vanliga, ovanliga, sällsynta och
  legendariska), och var och en ger en bonus. Får man samma nisse igen går
  den upp i nivå: 1, 3, 6, 10 och 15 kort ger nivå 1–5. Kortet visar hur
  många som behövs till nästa nivå, och **MAX** på nivå 5. När man öppnar
  nisseposten står det om kortet gav en ny nivå ("Förut: …") eller ingen
  ökning den här gången (och vad nästa nivå ger). Nissar som har MAX kommer
  inte längre i nisseposten; är en hel grupp klar fördelas dess chans på de
  andra. Ger en lucka ett kort på en nisse med MAX får man klappar för 10
  minuter i stället. Medan kortet visas står den gamla takten kvar högst
  upp; när man stänger det hoppar siffran upp, blinkar grönt och visar hur
  mycket mer det blev (samma sak för luckor som ger något för alltid).
  Klapparna från ett MAX-kort räknas direkt men syns högst upp först när
  kortet stängs: då blinkar antalet grönt, "+X 🎁" glider fram och det
  plingar.
  Alla nissar finns i **nisseregistret**.
- **Jobb på våningarna** ⭐: bredvid klappmaskinen finns ibland en gul knapp.
  Trycker man på den får man göra ett kort jobb (15–20 sekunder): hamra
  spikar, slå in paket med papper, snöre, etikett och rosett, baka
  pepparkakor tills de är gyllene, fånga garn, mata renarna, fånga paket,
  laga buggar, fånga idéer, pipa bort svordomarna i podden eller styra
  raketen mellan stjärnor och meteoriter. Man får 1–3 stjärnor, och våningen går 2–4 gånger fortare i tre
  minuter. Sedan dröjer det fyra minuter innan våningen har ett nytt jobb.
  På en dator med mus eller styrplatta är spelytan bara 70 % av skärmens
  bredd (aldrig smalare än den är hög), så att pekaren hinner över.
  Bakgrunden fyller ändå hela skärmen. Korgen
  i fångstspelen följer musen utan att man behöver hålla in knappen.
- **Önskebrev** 📮: var fjärde minut kommer ett brev från ett barn (högst tre
  väntar i brevlådan, också när man inte spelar). Barnet har ritat vad hen
  önskar sig, så man behöver inte kunna läsa. Sedan bygger man leksaken
  själv: vad det är (robot, bil, nalle eller raket), färgen och något extra
  (vingar, krona, rosett eller stjärnor). Barnet blir alltid glatt, men ju
  mer som stämmer, desto fler klappar. Stämmer allt blir det nissepost också.
- **Besök i receptionen** 🔔: var femte till nionde minut står någon och vill
  göra affärer. Riskkapitalisten Viktor Växt (Hockeyklubban Ventures, i
  fleeceväst) ger massor av klappar direkt men vill ha en bit av allt ni gör,
  vill att kurvan ska se ut som en hockeyklubba eller att Påskharen ska köpa
  verkstaden. Säljaren Sixten Sälj säljer synergikaffe, klappar på blockkedjan,
  AI-nissen och Rudolfmynt, och lovar alltid enorm avkastning (ROI). Köper man
  något räknar revisorn Rut ut den riktiga avkastningen efteråt och jämför med
  vad Sixten lovade. Vissa köp lönar sig, andra inte alls. Besökaren väntar
  en och en halv minut.
- **Det händer saker i verkstaden**: en nisse somnar 💤, det börjar brinna 🔥,
  en maskin går sönder 🔧, konsulten Kenneth smyger iväg med en säck klappar
  💼 eller en ren rymmer 🦌. Våningen gör hälften så många klappar tills man
  har fixat det. Tryck på det som händer (elden och maskinen behöver flera
  tryck, Kenneth och renen måste man hinna fånga). Den som fixar får klappar
  och en rolig replik. Händer det på en våning man inte ser kommer en röd
  knapp längst ner som scrollar dit.
- **Guldrenen** 🦌 flyger förbi ibland. Fångar man den blir det guldrush
  (allt går 5 gånger fortare, även ovanpå jobb och andra boostar), klappar
  (lika många som verkstaden gör på 5 minuter i den takt som gäller just då)
  eller nissepost. Den börjar utanför skärmen, så den syns inte i förväg.
- **När man kommer tillbaka** står det vad nissarna har gjort medan man var
  borta (högst 8 timmar, fler med vissa nissar), och lite nyheter från
  verkstaden.
- **Nya nissar**: när en våning får en ny nisse säger Gunnel något om den
  nyanställda (”Hon har många paket i luften”), och när det går dubbelt så
  fort har Kenneth en förklaring (”Synergierna har slagit in”).

Spelet sparas på enheten (`localStorage`, nyckeln `jul`). Siffrorna för
våningarna står högst upp i `jul/game.js`, och alla texter (luckor,
nissar, ordrar och nyheter) står i `jul/texter.js`. Grafiken finns i
`jul/grafik.js`, slädturen i `jul/sladtur.js`, jobben på
våningarna i `jul/jobb.js` och önskebreven i `jul/brev.js`.

**Spelare:** varje person på enheten har en egen verkstad. Startskärmen
frågar *Vem spelar?*; man trycker på sitt namn eller på *➕ Ny spelare* (namn
och ett djur). Två spelare på samma enhet får inte heta likadant. *Ändra
spelare* byter namn eller tar bort en spelare, och *👤 Byt spelare* finns i
pausmenyn. *🔄 Börja om* i pausmenyn gäller bara den som spelar (spelet frågar
först). Ett gammalt sparat spel blir den första spelaren.

**Ljud:** i pausmenyn kan man stänga av ♪ musiken, 🗣️ rösterna och 🔔
effekterna (tryck, pling, fanfarer, minispelen och slädturen) var för sig.
Valen gäller hela enheten.

På topplistan står spelarens djur och namn (till exempel *🦊 Andreas*), och
varje spelare har bara en rad som uppdateras efter varje leverans. Spelaren har
ett hemligt id, så två som heter likadant på olika enheter blandas inte ihop
(djuret gör att man ser skillnad). Finns det bara en spelare och webbläsaren
får spela ljud direkt börjar spelet med en gång.

**Ström:** animationerna i verkstaden (nissar, maskiner, ljusslingor) står
still på våningar som inte syns på skärmen och när pausmenyn, slädturen, ett
jobb eller startskärmen täcker verkstaden. Snön ritas högst 30 gånger i
sekunden, och slädturen och jobben ritas högst cirka 60 gånger i sekunden och
med högst runt 4 miljoner pixlar. Annars blir en dator med stor skärm varm och
batteriet tar slut fort.

**Supabase:** för att varje spelare ska ha en enda rad på topplistan på nätet
måste hela `supabase.sql` köras igen i Supabase (SQL Editor → New query →
klistra in → Run). Tills dess läggs varje leverans till som en ny rad, som förut.

Testa saker med adressen (fungerar bara när spelet körs på den egna datorn,
t.ex. `http://localhost:8000/jul/?alla`, inte på den riktiga sidan, så att
ingen kan skicka en länk som raderar någons sparade spel): `jul/?nollstall` börjar om, `?alla` ger massor
av klappar, `?dag=12` låtsas att det är 12 december, `?borta=7200`
låtsas att man har varit borta i två timmar och `?guldren` gör att
guldrenen kommer var tionde sekund. `?besok` gör att en besökare kommer var
20:e sekund, och `?besok=s-kaffe` visar en viss besökare (id:n står i `BESOK`
i `texter.js`). `?sladtur` startar en provtur med
släden direkt (det sparade spelet ändras inte), och `?sladtur=rymd` provar
en viss bana (`by`, `stad`, `strand`, `oken`, `nordpol`, `rymd` eller `alla`).

Webbläsare spelar inget ljud förrän man har tryckt någonstans på sidan. Därför
visar spelet en startskärm med en Spela-knapp när ljudet inte får starta av sig
självt. Öppnar man spelet med ett tryck från menyn får ljudet oftast starta
direkt (i Chrome, till exempel), och då hoppas startskärmen över.

### Riktiga röster 🗣️

Utan ljudfiler pratar figurerna nissebabbel. Med ElevenLabs gratiskonto
kan man göra riktiga röster på datorn (det går inte från molnet):

1. Skapa ett konto på elevenlabs.io och en API-nyckel med behörigheten
   *Text to Speech* (och *Voices: read* om du vill lista rösterna).
2. Öppna Terminalen i mappen `TestGame` och skriv (nyckeln syns inte när
   du klistrar in den, tryck sedan Enter):

   ```bash
   read -s ELEVENLABS_API_KEY && export ELEVENLABS_API_KEY
   ```

3. Gör rösterna:

   ```bash
   node jul/roster/skapa-roster.mjs
   ```

Ljudfilerna hamnar i `jul/ljud/sv/` och listan i `jul/ljud/finns.js`.
Gratiskvoten räcker till ungefär all svenska på en månad. Tar den slut kan
man köra skriptet igen senare, så fortsätter det där det slutade. Engelska
gör man med `--sprak en`. Vem som har vilken röst står i `ROSTER` högst
upp i skriptet (`--roster` listar rösterna man kan välja).

Skriptet tar med jobben, händelserna, slädturen, dagens leverans, de nya
nissarna och önskebreven också. Ändrar man en replik i texterna gör
skriptet om den nästa gång (det sparar vad varje fil säger i
`jul/ljud/sv/texter.json`).
Önskebreven är flest (en fil per önskan, 96 stycken), så de görs sist. Tar
kvoten slut innan dess babblar barnen i de brev som saknar fil. Med
`--prova` ser man vad som saknas och hur många tecken det blir.

## Lägga till ett nytt spel

1. Kopiera en av spelmapparna, till exempel `stjarnor/`, och ge den ett nytt namn.
2. Ändra `<title>` i den nya mappens `index.html`.
3. Lägg till ett nytt kort i menyn i `index.html` i roten (kopiera ett av
   `<a class="kort ...">` och ändra länk, emoji och text, även den
   engelska i `data-en`).
4. Lägg till mappen i `FILER` i `sw.js`, så att spelet fungerar utan internet.
5. Har spelet poäng: lägg till det i `SPELEN` i `topplista.js` och anropa
   `Topplista.nyttResultat(...)` när spelet är slut (se Topplista ovan).

Spelet behöver också två bilder: `dela/kort/<spel>.jpg` (800 × 450, visas på
startsidan) och `dela/<spel>.jpg` (1200 × 630, visas när man delar länken).
Kopiera `og:`-raderna från ett annat spels `index.html` och byt namn, text och
adress. De nyaste spelen ligger överst på startsidan.

## Köra spelet

### På datorn

Dubbelklicka på `index.html` i någon av spelmapparna, till exempel `stjarnor/index.html` eller `bord/index.html`.

Menyn länkar till mappar, och det fungerar bara när sidan ligger på en
webbserver. Vill du testa menyn på datorn, kör `python3 -m http.server 8000`
i projektmappen och öppna `http://localhost:8000`.

### På iPad eller telefon (lägg upp det på nätet gratis)

Det enklaste sättet är GitHub Pages:

1. Lägg in ändringarna på `main`-grenen.
2. Gå till repots **Settings → Pages** på GitHub.
3. Under *Build and deployment*, välj **Deploy from a branch**, sedan
   `main` och `/ (root)`, och tryck **Save**.
4. Efter någon minut ligger spelet på
   `https://svanburger.github.io/TestGame/`.

Varje gång ni pushar till `main` uppdateras spelet där automatiskt.

**Tips:** Öppna sidan i Safari på iPaden, tryck på dela-knappen och välj
**Lägg till på hemskärmen**. Då får spelet en egen ikon och startar i
helskärm som en riktig app. Har man öppnat spelen en gång med internet
fungerar de sedan även utan.

### Testa på iPaden utan att lägga upp på nätet

Om datorn och iPaden är på samma wifi, kör detta i projektmappen på datorn:

```sh
python3 -m http.server 8000
```

Öppna sedan `http://<datorns-ip>:8000` i Safari på iPaden.

### Hörs inget ljud?

På iPad och iPhone hörs inget ljud om ljudlöst-läget är på. Ljudet
startar först när man tryckt på skärmen en gång (det kräver Safari).

## Idéer på vad spelet kan bli

Alla spelen är byggda på samma sätt: reglerna finns i `uppdatera()` och
det som syns på skärmen ritas i `rita()`. Några idéer på fler spel:

- **Hoppspel:** figuren hoppar över hinder när man trycker
- **Labyrint:** dra figuren genom en labyrint utan att nudda väggarna
- **Memory:** vänd kort och hitta par
- **Rita och gissa:** en ritapp där man ritar med fingret
- **Rymdspel:** skjut ner asteroider genom att trycka på dem
