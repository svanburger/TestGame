// =====================================================================
//  TURER – en rad per gata. Här bestämmer man utseende, antal kärl,
//  hinder och väder. Vill man ha en ny gata kopierar man en rad.
// =====================================================================
export const TURER = [
  {
    namn: 'Skolvägen', text: 'Lugnt och fint. Mycket energidryck.', sopor: 'skola', lista: 'sopskola',
    himmel: [[1, .74, .5], [.62, .8, .95], [.2, .46, .8]], dimma: 0xf0cfae, sol: [0xffdcae, 3.3], fyll: [0xcfe2ff, 0xb79a70, 1.35], miljo: .95,
    lov: [0x5f8f3c, 0x7da544, 0x4c7d3a, 0xd08a2c, 0xc85f2a], gras: '#86a552', vag: '#5d5d61', gang: '#b5a894', fonster: .6,
    karl: [4, 4, 4, 4, 4], hinder: ['', '', 'gass', 'arbete'], omorg: 3,
  },
  {
    namn: 'Nattskiftet', text: 'Affärerna har stängt. Kvar är kvittona.', sopor: 'affar', lista: 'sopnatt', lat: 'manen-gar-pa-ta',
    himmel: [[.42, .3, .5], [.13, .16, .36], [.03, .05, .15]], dimma: 0x34365c, sol: [0xb4c8ff, 2.1], fyll: [0x93a4e0, 0x45405a, 1.9], miljo: .9, natt: true,
    lov: [0x3d6a4a, 0x4f7a4a, 0x35593f, 0x8a6a3c, 0x7d4a3a], gras: '#5f7f58', vag: '#55565f', gang: '#8f8a8c', fonster: 2.2,
    karl: [3, 5, 4, 5, 5], blanda: true, trafik: true, hinder: ['bil', 'gass', 'bil', 'arbete'], omorg: 3,
  },
  {
    namn: 'Snögatan', text: 'Halt på vägen, och kärlen blåser runt.', sopor: 'vinter', lista: 'sopsno', lat: 'alla-har-samma-vita-hatt',
    himmel: [[.93, .9, .92], [.72, .82, .92], [.42, .6, .8]], dimma: 0xe3e8ee, sol: [0xfff0dc, 2.3], fyll: [0xe6f0ff, 0xb9c4d4, 1.35], miljo: .85, sno: true, halt: true, vind: 2.6,
    lov: [0xdfe8ee, 0xc9d8dc, 0xf1f5f8, 0x9db8a8, 0xd5e0e6], gras: '#eef3f7', vag: '#a4abb4', gang: '#dfe5ea', fonster: 1.1, tak: 0xf3f6f9,
    karl: [4, 5, 3, 5, 5], blanda: true, hinder: ['driva', 'slalom', 'gass', 'slalom'], omorg: 2,
  },
  {
    namn: 'Strandvägen', text: 'Sol, hav och allt på en gång.', sopor: 'strand', lista: 'sopstrand', lat: 'sopor-i-solen',
    himmel: [[.86, .95, 1], [.4, .75, .98], [.1, .45, .88]], dimma: 0xcfeafb, sol: [0xfff3d6, 3.9], fyll: [0xd4ecff, 0xd9c79a, 1.5], miljo: 1.05, hav: true,
    lov: [0x4f9a3f, 0x6cb54a, 0x3f8a4a, 0x8cc255, 0x5aa646], gras: '#8fbf55', vag: '#6b6a6a', gang: '#e0cfa4', fonster: .2,
    karl: [5, 4, 5, 5, 5], blanda: true, trafik: true, vind: 1.2, hinder: ['bil', 'arbete', 'gass', 'bil'], omorg: 2,
  },
  { // finalens sista uppdrag. Har ingen topplista, och finns därför inte bland gatorna man väljer.
    namn: 'Paradgatan', text: 'Sista uppdraget: sortera priset.', sopor: 'pris', stopp: 1, sorter: ['papper', 'plast', 'metall', 'kanske'], lat: 'plats-for-en-till', // kommunsången sparas till festen efteråt
   
    himmel: [[1, .8, .6], [.66, .82, .96], [.24, .5, .84]], dimma: 0xf3d8ba, sol: [0xffe4b8, 3.5], fyll: [0xd6e6ff, 0xb79a70, 1.4], miljo: 1,
    lov: [0x5f8f3c, 0x7da544, 0xe8518a, 0xffb51f, 0x2f8fe0], gras: '#8fae58', vag: '#8d8378', gang: '#c4b59c', fonster: .8,
    karl: [4], hinder: [''], omorg: 9,
  },
];
export const GATOR = TURER.filter(t => t.lista).length, TORGET = TURER.length - 1;
