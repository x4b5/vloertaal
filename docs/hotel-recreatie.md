# Hotel en recreatie: het hotel, de camping, het pretpark en het festival

*Gebouwd op 4 december 2026, als sector "Hotel en recreatie" (`recreation` in
`src/content/sectors.ts`), met de Taal-onderwerpen "Werken in een hotel" (`u.hotel`) en
"Recreatie en evenementen" (`u.recreation`) en de werkregels "Werken in hotel en recreatie"
(`r.recreatie`).*

## Waarom

Hotels, campings, vakantieparken, pretparken en festivals nemen veel nieuwkomers aan: in de
schoonmaak, het ontbijt, de wasserij, bij een attractie of bij de ingang van een festival. Vaak is
het seizoenswerk of oproepwerk, en je praat de hele dag met gasten. De horeca had al een sector
(de keuken en de bediening), maar niet het werk achter de hotelkamer of op het terrein van een park.

## Het idee in één plaatje: één plek, twee kanten

```
      de gast ziet                          jij doet
  ┌──────────────────┐            ┌──────────────────────────┐
  │ 🛏️  een schone kamer │  ←──────  │ kloppen · schoonmaken · afgeven │
  │ 🎢  een leuke rit    │  ←──────  │ beugels checken · meetlat       │
  │ 🎪  een feest         │  ←──────  │ polsbandjes · dranghekken       │
  └──────────────────┘            └──────────────────────────┘
```

Vergelijk het met een toneelstuk: de gast ziet het podium, jij werkt achter de coulissen. De cursus
leert de woorden van achter de coulissen, en de korte zinnen die je zegt als je even op het podium
staat ("Goedemorgen, schoonmaak. Mag ik binnenkomen?").

## Waar staat het?

In "Waar werk je?" is de groep "Winkel en horeca" nu **"Winkel, horeca en recreatie"**: Winkel,
Horeca en Hotel en recreatie. Wie Hotel en recreatie kiest, krijgt de twee onderwerpen op de plek
van de eigen sector, met "Klanten helpen" en "Als het misgaat" als extra nadruk, en in Werkregels
"Werken in hotel en recreatie". De sectorpagina is vloertaal.nl/recreatie/.

## De acht lessen

| Onderwerp | Les | Woorden | Tip van "Zo werkt het hier" |
|---|---|---|---|
| Werken in een hotel | `buffet` Het ontbijtbuffet | het buffet, het roerei, de tafel dekken, de koffiekan | de gast gaat voor, ook in de gang |
| | `linen` De linnenkamer | het wasgoed, vouwen, de vlek, de droger | nat wasgoed is zwaar (til slim) |
| | `knock` Eerst kloppen | aankloppen, niet storen, de schoonmaakkar, de sleutelkaart | kloppen, wachten, zeggen wie je bent |
| | `lostfound` Iets gevonden? Afgeven | het gevonden voorwerp, de portemonnee, afgeven, het sieraad | altijd afgeven, ook geld |
| Recreatie en evenementen | `campsite` Op de camping | de tent, de caravan, het sanitairgebouw, de standplaats | vriendelijk, maar de huisregels gelden |
| | `themepark` Bij de attractie | de attractie, de wachtrij, de beugel, de meetlat | de veiligheidsregel buigt nooit |
| | `festival` Op een festival | het podium, het polsbandje, het dranghek, de menigte | water, oordopjes en een oog op de menigte |
| | `lostchild` Een kind kwijt | verdwaald, het ontmoetingspunt, omroepen, de jas | blijf bij het kind, beschrijf het, bel |

Drie geluidsscènes (`src/content/geluidsscenes.ts`): het ontbijtbuffet, de beugel van een attractie
(met de regel: kijk bij elk kind, en trek eraan), en een verdwaald kind.

## Kwaliteitsronde (4 december 2026)

Twee onafhankelijke reviews lazen Dieren en Hotel en recreatie na. Verbeterd onder meer:

- **Een beet door de huid:** dezelfde dag de huisarts bellen (eerst stond er: als de wond rood
  wordt). In de tip, de werkregels (NL en BE) en de tipzin ("Ik heb de wond gewassen").
- **Een verdwaald kind:** eerst melden, dan doen wat het ontmoetingspunt zegt (vaak het kind daar
  naartoe brengen). De tip zei eerst "blijf staan", de les en de geluidsscène "breng hem".
- **Een luidruchtige groep 's nachts:** ga erheen met een collega (de tip zei zelf: nooit alleen).
- **De beugel:** de check is kijken en eraan trekken, niet "hoor je een klik?"; de scène speelt
  bij een grote attractie, niet bij de draaimolen.
- **Mest mixen:** eerst de deuren open en de stal uit, en in het gesprekje "Blijf buiten."
- Tipzinnen die bij hun situatie passen ("Gaat u maar voor.", "De kar is te vol. Ik ga twee keer."),
  natuurlijker zinnen ("werkt niet op deze deur", "eet sinds vanochtend niet meer") en de
  vertalingen van de veranderde teksten.

## Werkregels: "Werken in hotel en recreatie"

- **RC.1 Attracties en het zwembad:** een attractie alleen na instructie; zelf elke beugel
  nakijken; bij gevaar de noodstop. Een kind in nood in het water: hulp roepen, iets gooien dat
  drijft.
- **RC.2 Gevonden spullen en lastige gasten:** altijd afgeven en zeggen waar en wanneer; houden is
  strafbaar. Valt een gast je lastig? Je werkgever moet je beschermen. Zeg het, en ga naar de
  vertrouwenspersoon als er niets gebeurt.

Oproepwerk (een hotel is daar het voorbeeld) stond al in "Je contract", fooi in "Werken in de
horeca": die herhaalt deze unit niet. Met een Belgische versie (het KB over attractietoestellen, de
wet op de gevonden voorwerpen, de Wet welzijn). Details:
[`werkregels-curriculum.md`](werkregels-curriculum.md), deel 11, en de bronnen in
[`werkregels-bronnen.md`](werkregels-bronnen.md), §9.

## Grenzen

Met deze sector gingen twee groottegrenzen omhoog, op keuze van de eigenaar
(`scripts/bundle-size.mjs`): de hele build tot 7000 kB, de tip-pagina's tot 14500 kB.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`).
- De vertalingen laten nalezen door moedertaalsprekers (punten in
  [`vertaalcontrole.md`](vertaalcontrole.md)).
- Een deskundige laten kijken naar de bronnen van de werkregels (§9 van werkregels-bronnen.md).
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.hotel* en *u.recreation*).
