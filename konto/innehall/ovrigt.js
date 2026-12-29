// =====================================================================
//  ÖVRIGT – helgerna och hyran, det som hör till motorn
// =====================================================================
const HELGER = {
  1: { text: "Du är ledig. Telefonen ligger med skärmen nedåt. Du vet precis var den ligger.", val: [
    { k: "Vila", text: "Du sov till elva. Du drömde att du svarade på ett mejl. Du svarade fel.", e: { E: 18 } },
    { k: "Ringa mamma", text: "Hon frågade vad du gör på jobbet. Du berättade i tio minuter. Hon sa: så spännande. Ingen av er förstod.", e: { E: 10 }, r: { mamma: 1 } },
    { k: "Läsa in dig på Säljsystemet", text: "Du läste hela handboken. Sidan 40 saknas. Det är den alla hänvisar till.", e: { E: -4 }, kan: { system: 1 } },
    { k: "Svara på Vidars meddelande", text: "Vidar ville bara höra hur du mår. Sedan ville han höra hur Sassa mår. Sedan ville han höra vad hon sa.", e: { E: 4 }, r: { vidar: 1 } } ] },
  2: { text: "Fredagen är över. Någon har redan bokat ett möte på måndag klockan åtta. Det heter ”Du”.", val: [
    { k: "Vila", text: "Du promenerade i en skog. Det fanns täckning överallt.", e: { E: 18 } },
    { k: "Förbereda måndagen", text: "Du gjorde tolv bilder. Mötet på måndag flyttades. Det handlade om parkeringen.", e: { E: -6, F: 4 }, kan: { pres: 1 } },
    { k: "Padel med Niklas och chefen", text: "Du släppte in den sista bollen. Niklas såg det. Han nickade, som man gör till en kollega.", e: { E: 2, K: -280 }, r: { bastisen: 1, chef: 1 } },
    { k: "Fira med gamla vänner", text: "Alla frågade hur nya jobbet är. Du sa: jättebra. Du sa det fyra gånger. En av dem tittade länge.", e: { E: 13, K: -420 } } ] },
  3: { text: "Du har varit här i tre veckor. Ditt namn står på dörren nu. Det är nästan rättstavat.", val: [
    { k: "Vila", text: "Du stängde av telefonen i sex timmar. När du satte på den hade inget hänt. Det var nästan värre.", e: { E: 18 } },
    { k: "Läsa avtalen Leila skickade", text: "Fyrtio sidor. På sidan 31 står det att ingen har läst hit. Du skickade det till Leila. Hon svarade med ett hjärta.", e: { E: -5 }, kan: { avtal: 1 }, r: { juridik: 1 } },
    { k: "Hjälpa Elsa med hennes uppsats", text: "Den handlar om hur beslut fattas i stora bolag. Den är en sida lång. Hon hittar inga fler exempel.", e: { E: 5 }, r: { elsa: 2 } },
    { k: "Söndagsmiddag hos mamma", text: "Grannen var där. Hon hade hört allt om dig. Du kände inte igen personen, men det lät som att det gick bra.", e: { E: 13 }, r: { mamma: 1 } } ] },
  4: { text: "Nytt organisationsschema. Du finns med på två ställen. Det ena är en streckad linje.", val: [
    { k: "Vila", text: "Du låg på soffan. Du räknade streckade linjer.", e: { E: 18 } },
    { k: "Gå igenom rapporterna", text: "Du läste tolv månaders rapporter i ordning. Det är samma rapport. Bara datumet har fått jobba.", e: { E: -6 }, kan: { rapport: 1 } },
    { k: "Öl med Sassa", text: "Hon sa: det kommer en lista. Hon sa inte vilken. Hon betalade.", e: { E: 6 }, r: { stjarnan: 1 } },
    { k: "Lunch med Birgitta", text: "Hon åt soppa och ställde tre frågor. När du kom hem förstod du den andra.", e: { E: 2, K: -240 }, r: { birgitta: 1 } } ] },
  5: { text: "Kontoret är halvtomt. Lampan i taket går på rörelse. Den har börjat släckas på eftermiddagarna.", val: [
    { k: "Vila", text: "Du sov. Det var första gången på länge. Du vaknade av att det var tyst.", e: { E: 22 } },
    { k: "Ringa dem som fick gå", text: "Två svarade. En skrattade. Den andra frågade hur du mår, och väntade på svaret.", e: { E: -3, F: -1 }, r: { stjarnan: 1, vidar: 1, elsa: 1 } },
    { k: "Sitta med Dima N. på kontoret", text: "Ni sa ingenting på fyra timmar. Sedan visade Dima en rad i makrot. Du förstod den.", e: { E: -6 }, r: { dimman: 1 }, kan: { makro: 1 } },
    { k: "Åka hem till mamma", text: "Hon frågade om du är lycklig där. Du svarade att det är mycket just nu. Hon packade ner matlådor.", e: { E: 16 }, r: { mamma: 1 } } ] },
};
Object.assign(MANUS, {
  "hyra/b2-klar": ["berattare", "Hyran drogs. Den här gången fanns pengarna. Det kändes märkligt likt trygghet."],
  "hyra/b2-nekad": ["berattare", "Hyran gick inte igenom. Vår hjälte hade nu en titel, ett passerkort och en resväska."],
  "ovr/niklas-ertappad": ["bastisen", "Jag såg inget. Fast nu är jag ju chef, så jag måste nog ha sett det."],
  "ovr/niklas-ertappad-2": ["bastisen", "Jag brukade också göra så där. Sedan blev jag befordrad."],
});
// Hyresvärden, efter en obetald hyra
const HYRES_MEJL = {
  11: { fran: "Hyresvärden", amne: "Pengarna", text: "Hyran kom inte. Jag har varit hyresvärd i trettio år och jag har hört alla ursäkter. Vilken blir det?", val: [
    { k: "Provisionen är på väg", s: "Den är på väg! Min kund ska bara betala först.", e: { E: -3 }, efter: "Han svarade att han också väntar på en kund." },
    { k: "Jag har inte råd. Kan jag dela upp den?", s: "Jag har inte råd just nu. Kan jag betala i två delar?", e: { K: -1500, E: 2 }, efter: "Han sa ja. Han sa också att det var första gången någon frågade." } ] },
  21: { fran: "Hyresvärden", amne: "Nycklarna", text: "Det här är andra gången. Jag har en annan person som vill flytta in. De har också nytt jobb. Samma ställe, tror jag.", val: [
    { k: "Be om en vecka till", s: "Ge mig en vecka. Det är väldigt mycket på gång.", e: { E: -6 }, efter: "Du fick en vecka. Han skrev att det sista lät inövat." },
    { k: "Sova på kontoret så länge", s: "Hyr ut den. Jag löser det.", e: { E: -10, F: 3 }, f: { bor_kontoret: 1 }, efter: "Pernilla såg att du var först på plats. Hon har lagt in det som ett gott exempel." } ] },
};

// =====================================================================
//  SPARKEN – båda kommer in samtidigt och är överlyckliga. Beskedet göms
//  i berömmet. Sedan är de redan på väg till lunchen.
// =====================================================================
Object.assign(MANUS, {
  "sparken/p-hej": ["pernilla", "Hej hej! Vi kommer in båda två, för det här ville ingen av oss missa!"],
  "sparken/c-hjartat": ["chef", "Superstjärna! Jag sa det till ledningen i morse. Du är hjärtat i det här teamet."],
  "sparken/n-hjartat": ["bastisen", "Tjena! Jag sa det till ledningen i morse. Du är typ hjärtat i det här teamet."],
  "sparken/p-lyfter": ["pernilla", "Du lyfter alla runt omkring dig! Vi har pratat om dig hela veckan."],
  "sparken/c-resa": ["chef", "Vilken resa du har gjort. Energin. Modet. Nyfikenheten. Jag blir faktiskt rörd."],
  "sparken/n-resa": ["bastisen", "Och vilken resa! Energin. Modet. Det stod en sak till på lappen, men den var också bra."],
  "sparken/du-tack": ["du", "Tack! Det betyder jättemycket."],
  "sparken/p-tack": ["pernilla", "Åh, vad fint att du tar det så bra!"],
  "sparken/du-vad": ["du", "Vad är det som händer?"],
  "sparken/p-vad": ["pernilla", "Bara roliga saker! Du ska få något som nästan ingen annan här får. Tid."],
  "sparken/c-vaxa": ["chef", "Vi tror så mycket på dig att vi vill ge dig utrymme att växa. Fullt ut. Någon annanstans."],
  "sparken/n-vaxa": ["bastisen", "Vi tror så mycket på dig att du ska få växa. Fast inte här. Det var det som stod på lappen."],
  "sparken/p-kort": ["pernilla", "Från och med nu! Ditt passerkort slutade gälla för tio minuter sedan, så vi följer dig ut."],
  "sparken/du-sparken": ["du", "Får jag sparken?"],
  "sparken/c-sparken": ["chef", "Det ordet använder vi inte här. Vi säger att du har blivit klar."],
  "sparken/n-sparken": ["bastisen", "Vi får inte säga så. Men om du gissar en gång till så nickar jag."],
  "sparken/du-fel": ["du", "Vad gjorde jag för fel?"],
  "sparken/c-fel": ["chef", "Ingenting! Du var fantastisk. Det var siffrorna som inte orkade med dig."],
  "sparken/n-fel": ["bastisen", "Inget! Alla gillar dig. Det var bara alla som bestämde."],
  "sparken/du-sista": ["du", "Ni sa att jag kunde komma med precis allt."],
  "sparken/p-sista": ["pernilla", "Och det menade vi! Då. Min dörr står alltid öppen, men det behövs ett passerkort."],
  "sparken/p-stolta": ["pernilla", "Vi är så stolta över dig! Lämna datorn på stolen. Den börjar någon på i morgon."],
  "sparken/c-lunch": ["chef", "Strålande. Då hinner vi till lunchen. Vad var det personen hette, Pernilla?"],
  "sparken/n-lunch": ["bastisen", "Bra jobbat, allihop. Är det tacos i dag?"],
  "sparken/b-slut": ["berattare", "De skrattade i korridoren. Det handlade inte om vår hjälte. Det gjorde ingenting längre."],
});
{
  const vem = (k) => ({ om: (S) => S.dag > 15, da: ["sparken/n-" + k], annars: ["sparken/c-" + k] });
  SCENER.sparken = { fri: true, steg: ["sparken/p-hej", vem("hjartat"), "sparken/p-lyfter", vem("resa"),
    { val: [["Tack!", { sag: ["sparken/du-tack", "sparken/p-tack"] }], ["Vad är det som händer?", { sag: ["sparken/du-vad", "sparken/p-vad"] }]] },
    vem("vaxa"), "sparken/p-kort",
    { val: [["Får jag sparken?", { sag: ["sparken/du-sparken", vem("sparken")] }], ["Vad gjorde jag för fel?", { sag: ["sparken/du-fel", vem("fel")] }], ["Ni sa att ni ställer upp", { sag: ["sparken/du-sista", "sparken/p-sista"] }]] },
    "sparken/p-stolta", vem("lunch"), "sparken/b-slut"] };
}

// När Luften går över 85 börjar någon undra. Högst var tredje dag, i den här ordningen.
const LUFT_MEJL = [
  { id: "luft-1", fran: "Gunnar, Ekonomi", amne: "En siffra som svävar", text: "God dag. Jag har lagt ihop det du har rapporterat och det som har kommit in på kontot. Den ena siffran är mycket större. Den andra är riktig. Vilken ska jag använda?", val: [
    { k: "Den riktiga. Skriv ner resten.", s: "Använd den riktiga. Resten var hoppfullt.", e: { F: -7, L: -24 }, r: { ekonomi: 1, chef: -1 }, efter: "Gunnar tackade. Chefen har bokat ett möte som heter ”Hopp”." },
    { k: "Den större. Det är timing.", s: "Den större. Det är bara en fråga om timing.", e: { F: 3, L: 5 }, r: { ekonomi: -1 }, sen: [4, "luft-igen"], efter: "Gunnar skrev upp ordet timing. Han satte ett frågetecken efter." } ] },
  { id: "luft-2", fran: "Birgitta", amne: "Dina kunder", text: "Jag ringde tre av dem. En fanns inte. En var ett gym. Den tredje sa att du verkade trevlig. Vad vill du att jag ska göra med det?", val: [
    { k: "Ta bort dem, det blev fel", s: "Ta bort alla tre. Det är jag som har gjort fel.", e: { F: -6, L: -25 }, r: { birgitta: 1 }, efter: "Hon svarade: ”Bra.” Det var det längsta någon har fått." },
    { k: "Gymmet är en lång process", s: "Gymmet är en lång process.", e: { F: 2, L: 6, E: -6 }, r: { birgitta: -1 }, sen: [3, "luft-igen"], efter: "Birgitta svarade inte. Hon har skrivit in sig på gymmet." } ] },
  { id: "luft-3", fran: "Tommy, IT", amne: "Systemet säger ifrån", text: "Din pipeline är nu större än landets samlade marknad. Systemet har en spärr för det. Jag kan ta bort den. Eller så tar jag bort din pipeline. Båda tar en minut.", val: [
    { k: "Ta bort pipelinen", s: "Ta bort det som inte finns.", e: { F: -8, L: -25 }, r: { it: 1 }, efter: "Tommy sa att systemet blev märkbart snabbare." },
    { k: "Ta bort spärren", s: "Ta bort spärren. Vi tänker större än landet.", e: { F: 4, L: 6 }, f: { sparren: 1 }, sen: [3, "luft-igen"], efter: "Spärren är borta. Det var den sista." } ] },
];
Object.assign(SENARE, { "luft-igen": { fran: "Gunnar, Ekonomi", amne: "Jag har räknat en gång till", text: "Det blev samma sak. Jag är ledsen. Jag har bett internkontrollen att titta på det. Det är också jag. Jag är väldigt noggrann då.", val: [
  { k: "Lägg korten på bordet", s: "Du har rätt. Jag går igenom det med dig i dag.", e: { F: -8, L: -25, E: -4 }, r: { ekonomi: 2 }, efter: "Ni satt i två timmar. Han bjöd på en skorpa. Den bokfördes." },
  { k: "Be om mer tid", s: "Ge mig till kvartalsslutet.", e: { F: -6, L: 3 }, r: { ekonomi: -1 }, efter: "Han gav dig till kvartalsslutet. Han vet exakt när det är." },
  { k: "Peka på Sassas siffror", s: "Har du tittat på Sassas siffror?", e: { F: -2 }, r: { stjarnan: -2, ekonomi: -1 }, efter: "Sassas siffror stämde. De har alltid stämt. Hon vet att du frågade." } ] } });
