# Klistermärken från Bajskorv Studios

Här finns klistermärken som går att skriva ut hemma, på en vanlig skrivare.
Det här är ett första förslag. Säg till vad ni gillar och vad som ska bort!

## Arken

Färdiga A4-ark finns i mappen `ark/`. Varje ark finns som PDF (den skriver
man ut) och som PNG (en bild att titta på först).

| Fil | Vad det är |
| --- | --- |
| `ark-1-blandat.pdf` | 15 olika märken i färg, 4–7 cm stora. Loggan, bajskorven, Göran, Parkourkatten, taxen, pappa och ett märke med QR-kod till spelen. |
| `ark-2-farglagg.pdf` | 10 av märkena som svarta linjer, plus ett QR-märke. Färglägg själv med tuschpennor! Drar nästan inget bläck. |
| `ark-3-runda.pdf` | 24 små runda "bra jobbat"-märken på 40 mm (12 olika, två av varje). |
| `ark-4-qr.pdf` | 16 QR-märken att dela ut. 6 stycken leder till menyn med alla spel, och varje spel har ett eget märke som leder rakt in i spelet. |

## Skriv ut så här

1. Köp **klistermärkespapper i A4** (heter ofta "etikettark, hel A4" eller
   "sticker paper"). Matt papper är bäst om man ska färglägga. Kolla att
   papperet passar skrivaren: bläckstråle eller laser.
2. Öppna PDF-filen och välj **skriv ut**.
3. Välj skala **100 %** eller **"Verklig storlek"**. Välj *inte* "Anpassa
   till sidan", för då blir märkena mindre.
4. Välj gärna "Bästa kvalitet" och papperstypen "Etiketter" eller "Fotopapper".
5. Testa först på ett vanligt papper. Längst ner på varje ark finns en
   linje som ska vara **50 mm** lång. Mät den med linjal. Stämmer det är
   skalan rätt.
6. Klipp längs den tunna grå linjen. Den vita kanten runt varje märke gör
   att det inte gör något om man klipper lite snett.

**Tips:** Vill man att märkena ska tåla vatten kan man sätta genomskinlig
bokplast eller bred tejp över arket innan man klipper.

## Märkena ett och ett

I mappen `klistermarken/` finns varje märke som en egen SVG-fil, om man
vill ha ett enda märke eller göra ett eget ark.

- `klistermarken/` – de 15 märkena i färg
- `klistermarken/farglagg/` – samma märken som svarta linjer
- `klistermarken/runda/` – de 12 små runda märkena
- `klistermarken/qr/` – QR-märkena: `qr-spela` och ett för varje spel

All text i filerna är omgjord till former. Därför ser märkena likadana ut
på alla datorer, även om typsnittet inte finns där.

## QR-koderna

Märkena `spela-har` och `qr-spela` leder till menyn med alla spel:
`https://svanburger.github.io/TestGame/` (adressen står i stora README,
i avsnittet om GitHub Pages).

Märkena för varje spel leder till spelets mapp, till exempel
`https://svanburger.github.io/TestGame/hund/`. Mapparna och namnen är
samma som på korten i `index.html`.

Färglägg gärna runt koden, men **inte i den vita rutan med koden**. Den
måste vara svart på vitt för att telefonen ska kunna läsa den.

Flyttar spelen till en annan adress ändrar man `ADRESS` högst upp i
`design.js` och bygger om. Kommer det ett nytt spel lägger man till en rad
i listan `QRMARKEN` (och en liten ikon i `IKONER`) i samma fil.

Testa alltid en ny kod med telefonen innan ni skriver ut många ark.

## Ändra och bygg om

Märkena ritas med kod i `design.js`. Texter, färger och storlekar står i
listan `MARKEN` längst ner i filen. Vilka märken som hamnar på vilket ark
står i listan `ARK` i `bygg.js`.

När du har ändrat något, kör:

```
node merch/bygg.js
```

Då görs alla SVG-filer, PDF-ark och förhandsbilder om. Skriptet behöver
Node och Playwright (med Chromium). Det säger ifrån om ett märke hamnar
utanför arket eller ovanpå ett annat.

## Lånade saker

- Typsnittet **Baloo 2** (ExtraBold) ligger i `typsnitt/`. Det är fritt
  att använda, se `typsnitt/OFL.txt`.
- `verktyg/opentype.min.js` gör om text till former och
  `verktyg/qrcode.js` gör QR-koden. Båda har MIT-licens.

## Skärmaskin (Silhouette Studio) ✂️

Alla ark har genomskinlig bakgrund. Bara märkena själva är ifyllda, med
sin vita kant. Då kan skärmaskinens program hitta kanterna av sig självt.

I mappen `ark/skarmaskin/` finns samma ark en gång till, men utan rubrik
och linjal längst ner. Använd dem till skärmaskinen, så försöker den inte
skära ut texten.

- `.png` fungerar i alla versioner av Silhouette Studio. Öppna bilden och
  använd Trace (kalkera) på ytterkanten.
- `.pdf` går att öppna i de versioner av programmet som läser PDF.

PNG-bilderna är gjorda för 300 punkter per tum, som programmet räknar
med. Kolla måttet när du har öppnat bilden: märkena på QR-arket ska
tillsammans vara 174 mm breda och 235 mm höga. Blir de mindre, dra i
bilden tills måttet stämmer.

På de här arken är märkena ungefär 15 % mindre än på de vanliga arken.
De ligger en bit in från kanterna och hörnen, så att de inte krockar med
programmets passmärken. Ytan står som `SKARYTA` högst upp i `bygg.js`.
