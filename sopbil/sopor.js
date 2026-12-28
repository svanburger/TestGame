// =====================================================================
//  SOPOR – vad som ligger i kärlen på varje gata.
//  [vad det är, varför det hör dit]. Sorteringen följer svenska kommuners
//  guider. Lägg inte till sådant som sorteras olika i olika kommuner
//  (presentpapper, sand, ljusstumpar).
// =====================================================================
export const SOPOR = {
  skola: {
    mat: [['Halvätna bananer', 'Skalet också. Det blir biogas.'], ['Fiskgratäng, orörd', 'All mat räknas, även den ingen ville ha.'], ['Äppelskruttar', 'De blir biogas och jord.']],
    papper: [['Mjölkkartonger', 'Skölj, platta till och skruva av korken.'], ['Kartongen från nya skrivaren', 'Platta till den. Skrivaren fungerar inte.'], ['Papperspåsar från bageriet', 'Smulorna är matavfall.']],
    plast: [['Chipspåsar', 'De är av plast, fast de glittrar.'], ['Godispåsar från i lördags', 'Tomma påsar är plastförpackningar.'], ['Schampoflaskor från gympan', 'Oöppnade. Töm dem först.']],
    rest: [['Pennor utan bläck', 'Pennan är av plast men ingen förpackning.'], ['Tuggummi från bänkarna', 'Går inte att återvinna. Vi har frågat.'], ['Plastfickor', 'Plast, men ingen förpackning. Alltså restavfall.']],
    pant: true, // burkar på vägen
    lardom: 'Burkar med pant ska aldrig i soporna. Panta dem.',
  },
  affar: {
    mat: [['Lunchlådor från i måndags', 'Maten hit. Lådan för sig.'], ['Kaffesump, 40 liter', 'Bokslut. Kaffesump är matavfall.'], ['Frukt från fruktkorgen', 'Ingen tar den sista. Eller den första.']],
    papper: [['Skokartonger', 'Platta till dem, så ryms fler.'], ['Papperskassar', 'De är förpackningar. Använd dem gärna igen först.'], ['Pizzakartonger', 'Skrapa ur resterna först.']],
    plast: [['Bubbelplast', 'Poppa klart först. Sedan plast.'], ['Plastpåsar från rean', 'Mjuk plast räknas också.'], ['Salladslådor', 'Töm dem. Dressingen också.']],
    rest: [['Söndermalda kvitton', 'Kvitton är inte vanligt papper. De är restavfall.'], ['Post-it-lappar', '"RING YNGVE". Klistret gör dem till restavfall.'], ['Kuvert', 'Klistret igen. Kuvert är restavfall.']],
    lardom: 'Kvitton, kuvert och post-it-lappar är restavfall, inte papper.',
  },
  vinter: {
    mat: [['Clementinskal', 'Elva kilo. Allt är matavfall.'], ['Julskinka från i fjol', 'Matavfall. Håll andan.'], ['Pepparkakshus, rasat', 'Det saknade bygglov. Matavfall.']],
    papper: [['Paketkartonger', 'Platta till dem och ta bort snöret.'], ['Glöggkartonger', 'Skölj, platta till och skruva av korken.'], ['Äggkartonger', 'De av papper hör hit.']],
    plast: [['Bubbelplast från julklappar', 'Den skyddade ett par strumpor.'], ['Skumgodispåsar', 'Tomma. Såklart.'], ['Frigolit från teven', 'Det är plast, fast det ser ut som snö.']],
    rest: [['Presentsnören', 'De trasslar in sig i maskinerna. Alltså restavfall.'], ['Blöjor', 'Restavfall. Alltid restavfall.'], ['Årets tandborstar', 'Plast, men ingen förpackning. Alltså restavfall.']],
    lardom: 'Presentsnören är restavfall. De fastnar i sorteringsmaskinen.',
  },
  strand: {
    pant: true,
    mat: [['Räkskal', 'Matavfall. Gärna snabbt.'], ['Vattenmelonskal', 'Tungt, men det blir biogas.'], ['Korv som blev svart', 'Grillat eller kolat, det är matavfall.']],
    papper: [['Glasskartonger', 'Skölj och platta till.'], ['Pappersmuggar', 'De är förpackningar, om de är tomma.'], ['Pizzakartonger', 'Skrapa ur resterna. Måsarna hjälper till.']],
    plast: [['Solkrämsflaskor', 'Tomma flaskor är plastförpackningar.'], ['Chipspåsar', 'Skaka ur sanden.'], ['Bärkassar', 'Tomma plastpåsar hör hit.']],
    rest: [['En badboll med hål', 'En leksak är ingen förpackning. Alltså restavfall.'], ['Snus och tuggummi', 'Restavfall. Inte i sanden.'], ['En spade utan skaft', 'Leksak av plast. Ingen förpackning, alltså restavfall.']],
    lardom: 'Bara förpackningar är plaståtervinning. Badbollen är restavfall.',
  },
};

// Kärlen som kommer till senare har samma innehåll på alla gator. Samma ordning som ljud/sopor/glas-0.mp3 och framåt.
export const NYASOPOR = {
  glas: [['Syltburkar', 'Skölj dem. Locket är metall.'], ['Saftflaskor', 'Glas kan återvinnas hur många gånger som helst.'], ['Gurkburkar', 'Gurkan är matavfall. Spadet häller du ut.'], ['Parfymflaskor', 'Tomma. Det luktar kommunalråd.']],
  metall: [['Konservburkar', 'Vik in locket, så skär sig ingen.'], ['Kaviartuber', 'Kläm ur det sista. Skruva av korken.'], ['Kapsyler och lock', 'Små, men de räknas. Vi har räknat.'], ['En bit av konstverket Riktning', 'Den pekade mot kiosken.']],
  kanske: [['En sladd till något', 'Egentligen elavfall. Men tänk om den behövs.'], ['En ensam strumpa', 'Egentligen textil. Men den andra kan komma hem.'], ['Ett spel utan tärning', 'Egentligen restavfall. Men det finns ju tärningar.'], ['En bruksanvisning till något annat', 'Vi bestämmer på torsdag.']],
  ek: [['En nalle', 'Inget skräp. Någon har önskat sig en.'], ['En lampa som lyser', 'Den ska inte slängas. Den ska flytta.'], ['En cykel', 'För liten för den som växte. Lagom för någon annan.'], ['En gungstol', 'Den gungar fortfarande. Det räcker.']],
};
// Sista uppdraget: priset kommer inpackat
SOPOR.pris = {papper: [['Kartongen som priset kom i', 'Platta till den. Den var större än priset.']], plast: [['Frigolit runt priset', 'Det är plast, fast det ser ut som snö.']], metall: [['Metallband, fyra stycken', 'Priset hade kunnat rymma.']], kanske: [['Själva priset', 'Var ska det stå? Vi bestämmer på torsdag.']], lardom: 'Även framtiden kommer inpackad i frigolit.'};

// Gerd på gatan. Samma ordning som ljud/gerd/undan-0.mp3 och framåt.
export const GERD = {
  undan: ['Hoppsan, raring!', 'Oj oj oj! Så stor bil, och så liten vägen är.', 'Ingen fara, lilla vän. Jag har dansat hela livet.', 'Tut du bara, jag flyttar mig.'],
  hej: ['Hej, lilla vän! Har du ätit något i dag?', 'Vad fint du kör, raring!', 'Jag har bakat bullar till hela sopbilen.', 'Hälsa Börje. Han glömde sin matlåda.', 'Åh, vad roligt att du kom!'],
  riv: ['Häcken växer ut igen, raring.', 'Det gör inget. Det blev så luftigt.', 'Oj då. Vill du ha en bulle?', 'Du gör så gott du kan, lilla vän.'],
};
