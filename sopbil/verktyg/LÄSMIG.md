# Så gör du en ny figur

1. Kopiera en mall i `figurer/`: `bo.py` (kavaj, slips, glasögon), `viveka.py` (dräkt, page), `borje.py` (keps, väst), `idris.py` (kort afro, huva) eller `tuva.py` (flätor) till `figurer/<namn>.py`. **Skriv bara i din egen figurfil och i dina egna nya filer i `delar/`.** Saknas en möjlighet i en gemensam del: gör en ny del, ändra inte den gamla.
2. Bygg: `python bygg.py <namn>` här i `verktyg/` (behöver Blenders pythonmodul `bpy` och numpy, 3–8 s). Skriver `fig/<namn>.json` + `.bin`. Spelet hittar dem själv; figurer som saknas lånar utseende via `RESERV` i `figur.js`. Ny figur: lägg också till den i listan i `sw.js`.
3. Titta på figuren i spelet: framifrån, trekvart, sida, bak, liten, medan den pratar och i vila.

## Mått
Allt mäts som för en vuxen: fötterna på y = 0, höjd ca 2,2, ansiktet mot +z, **+x = figurens vänstra sida**. `H` = (0, 1.70, 0) är huvudets mitt; huvudets mått räknas därifrån. Barn: rita som vuxen och sätt `barn=(kroppens skala, huvudets extra skala)`, t.ex. `(.74, 1.22)`.

## FIG
- `delar`: lista på filer i `delar/`, i valfri ordning (`hud` och `armar` läggs alltid till). Varje fils första rader säger vilka fält den läser.
- `kranie, kake, kinder, nasa, vingar, ora`: (mitt, halva måtten). Bredare käke = rundare person. `hals`, `kakmjuk`, `nasmjuk`.
- `bal`: klot som smälts ihop till överkroppen, `hofter`, `armtj` (axel, armbåge, handled), `bentj`, `fot`.
- `armar`: v/h = (axel, armbåge, handled, fingrarnas riktning, handflatans riktning, grepp). Grepp: lugn, oppen, grepp, mugg, peka, tumme, haller. `gest` = hur mycket v/h rör sig i tal (0–1,4; litet om handen håller i något).
- `vila` (valfritt): armar med greppen oppen, peka, tumme (och en lyft knytnäve) hänger ner av sig själva med lugnt böjda fingrar och lyfts till gesten i `armar` när figuren pratar eller jublar (`g.userData.glad = 1`). Armar som håller i något, eller har greppet lugn, mugg eller haller, står kvar som de är ritade. `vila=dict(v=0)` stänger av en arm, `dict(h=1)` tvingar på, `dict(v=((.3,-.95,0),(.1,-.97,.2)))` bestämmer överarmens och underarmens riktning. Ge gesten med lite framåt (+z) i underarmen, då svänger armen framåt och inte genom kroppen. Titta med `./vilaark.sh <namn> <ut.png> <port>`.
- `plagg`: färger. `har`/`har2` = hår och fårornas färg.
- `ansikte` (allt om teckningen, hamnar i json):
  - `ogon`: x, y, rx, ry, `ir` iris (minst .62 × rx, annars stirrar figuren), `lock` 0–.4 hur mycket ögonlocket hänger, `bage` lockets rundning (.12 butter, .3 vänlig), `vinkel`, `lut`, `glad` 0–.4 (nedre locket upp), `pase`, `frans`, `linje`, `lockf`.
  - `bryn`: form = buskig, bage, rak, tjock eller en egen SVG-bana i 256 × 160; `vinkel` minus = insidan upp (snäll).
  - `mun`: y, b, `farg` (lapp, under, bred, smink=1 för läppstift), `lagen` = egna former för vila, m, e, a, o, u, i, skratt (se `LAGEN` i `ansikte.js`).
  - `kind`, `alder` 0–.7 (diskreta linjer), `text` (kepsens och västens tryck), `fade` (tonade sidor: nederkant, överkant, tinningens z), `vast`.

## Skriva en del
`delar/<sak>.py` har `def bygg(s, f)`. `s.add(namn, form, låda_min, låda_max, nät, trianglar, färg, klass, blankhet, ben, dolj, farg2=, ton=, fast=)`.
- `form(p)` tar punkter (N,3) och ger avstånd till ytan. Byggklossar i `form.py`: `ell, kap, lada, led, bana, ringr, ror, poly`, blanda med `smin/ihop`, skär med `smax(d, -hål, mjukhet)`, `spegla`, `mjuk`, `vrid`. Lådan måste rymma hela formen med ca 2 cm marginal.
- Tunna, svarvade eller spetsiga saker: gör färdiga nät med `slinga` (rör), `svarva`, `slingor` (platta hårslingor med spets) och ge dem som `fast=`; då blir kanterna jämna.
- Hjälpare: `s.kran(p)`, `s.hud(p)`, `s.bal(p)` (former), `s.pa(az, el, ut)` punkt på skallen från H, `s.yta(u, v, ut)` punkt på ansiktet, `s.fram(x, y, ut)` punkt på bålens framsida, `s.arm['v']`.
- Klasser: SLAT, HUD, KRULL (små lockar), VAST, KEPS, HAR (ritade fåror), METALL, HAND, GYMPA, FICKA. Leder: ROT, BAL, HUV, HAKA, MUST, VO, VU, VH, HO, HU, HH. Hår, hatt och glasögon hör till `(HUV,)`.
- Namnen `har`, `keps`, `sjal` gömmer huden under sig; kalla ditt hår `har`. `farg2=f['har2'], ton=lambda p: lockton(form, p)` ger mörkare fåror.

## Kontrollista
- [ ] Högst 9 000 trianglar och 150 kB (`bygg.py` bantar själv lite om det blir för mycket och säger till; under 80 % ska du ta bort något), allt i ett ritanrop.
- [ ] Sett från fram, båda trekvarten, sida och bak: inga svävande kanter, inget hår som sticker ut som hjälm.
- [ ] Hårfäste och panna är mjuka, ögonen täcks inte av hår eller bågar, blicken är vänlig.
- [ ] Alla åtta munnar ryms mellan näsa och haka. Blink ser ut som en ren båge.
- [ ] Går att känna igen på 100 px och skiljer sig från de andra.
- [ ] Prat (`"prat":40`, `90`): händerna går inte in i kroppen.
- [ ] Lika snygg som de andra. Vi skojar aldrig om hur någon ser ut.
