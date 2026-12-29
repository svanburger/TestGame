// =====================================================================
//  GRUND – de tomma listor som resten av innehållet fyller på, och vilka
//  som jobbar här. Läs VARLDEN.md för format, ton och vem som är vem.
// =====================================================================
const POST = {}, SENARE = {}, SCENER = {}, DAGPLAN = {}, FIKA = {};
const AFFARER = [], LEKTIONER = [], OGONBLICK = [];
// Avsändare i mejlen och vilken relation de hör till
const FRAN = {
  "Pernilla, HR": "pernilla", "Chefen": "chef", "Sassa": "stjarnan", "Niklas": "bastisen", "Vidar": "vidar", "Dima N.": "dimman", "Jonas": "jonas", "Elsa": "elsa",
  "Birgitta": "birgitta", "Madeleine, vd": "vd", "Gunnar, Ekonomi": "ekonomi", "Leila, Juridik": "juridik", "Tommy, IT": "it", "Fanny, Marknad": "marknad", "Adrian, konsult": "konsult", "Mamma": "mamma",
};
Object.assign(NAMN, { elsa: "Elsa", birgitta: "Birgitta", vd: "Madeleine, vd", ekonomi: "Gunnar, Ekonomi", juridik: "Leila, Juridik", it: "Tommy, IT", marknad: "Fanny, Marknad", konsult: "Adrian, konsult", mamma: "Mamma" });
Object.assign(SIGNATUR, {
  "Elsa": ["Tack på förhand!", "Praktikant"], "Birgitta": ["B.", "Divisionschef"], "Madeleine, vd": ["Varmt", "Vd · Välkommen vidare."], "Gunnar, Ekonomi": ["Vänligen", "Ekonomi · Spara miljön, skriv inte ut kvittot"],
  "Leila, Juridik": ["Med reservation", "Det här mejlet innebär inget åtagande."], "Tommy, IT": ["Mvh", "IT · Jag är hela avdelningen"], "Fanny, Marknad": ["Kram", "Marknad · Vi berättar din historia"],
  "Adrian, konsult": ["Bästa hälsningar", "Associate · Faktureras per påbörjat mejl"], "Mamma": ["Kram", ""],
});
// Det som hände efter ett svar läses upp av berättaren. Nyckeln räknas fram ur texten, så en ändrad text får aldrig den gamla rösten.
const HANNINTE = "Du hann inte svara. Det syns att du har läst.";
const efterNyckel = (text) => { let h = 5381; for (const b of text) h = (h * 33 ^ b.codePointAt(0)) >>> 0; return "efter/" + h.toString(36); };
