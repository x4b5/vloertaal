# Op het land: fruit plukken, groente, je lijf en het seizoen

*Gebouwd op 19 december 2026, als onderwerp "Op het land" (`u.field`), het derde eigen onderwerp van de
sector Tuinbouw.*

## Waarom

Veel nieuwkomers beginnen in Nederland en België met seizoenswerk buiten: aardbeien en appels plukken,
asperges steken, prei en kool snijden. "In de kas" (`u.kas`) gaat over werk binnen, in een kas. Buiten
is het anders: je zit urenlang op je knieën, je werkt met een scherp mes, je krijgt vaak stukloon en je
wordt met een busje vanaf je huisvesting naar het land gebracht. Wie de woorden niet kent, kan niet
vragen hoe het fruit geplukt moet worden, en kan niet controleren of het loon klopt.

## Het idee in één plaatje: een dag op het land

```
  06:00  busje bij de huisvesting ──▶  het land  ──▶  plukken / steken  ──▶  kisten tellen
                                         │                 │                    │
                                     de ploegbaas      knielen, hurken,     bijhouden:
                                     zegt hoe          uitrekken,           begin, eind,
                                                       afwisselen           aantal kisten
```

Vergelijk het met een kassabon: de werkgever telt je kisten, en jij houdt je eigen bonnetje bij.
Klopt het niet met je loonstrook, dan heb je je eigen lijst om te laten zien.

## De vier lessen

| Les | Titel | Woorden | Werksituatie |
|---|---|---|---|
| `fruitpick` | Fruit plukken | de aardbei, de appel, de boomgaard, plukken, de kist, rot | "Hoe pluk ik de appels?" |
| `vegetables` | Groente van het land | de asperge, steken, de prei, de kool, de aardappel, de modder | "Hoeveel asperges heb je gestoken?" |
| `fieldbody` | Knielen, hurken, uitrekken | knielen, de kniebeschermers, hurken, de blaar, uitrekken, afwisselen | "Zullen we afwisselen?" |
| `season` | Het seizoen | het seizoen, de seizoenswerker, het stukloon, bijhouden, de ploegbaas, de rustdag | "Hoe kom ik morgen bij het land?" |

Elke les heeft een tip van "Zo werkt het hier":

- pluk zoals het bedrijf het je laat zien, en vraag het als je het niet weet;
- een scherp mes heeft een eigen plek (nooit in je zak of op de grond);
- wissel vaak van houding, en zeg het als de pijn niet overgaat;
- ⚖️ stukloon: ook met stukloon moet je voor elk uur minstens het minimumloon verdienen. Houd zelf bij
  hoeveel je doet, en vergelijk het met je loonstrook. Dezelfde zin als in de tip van "In de kas"
  (Wet minimumloon en minimumvakantiebijslag).

De eerste drie tips zeggen "hier" en kloppen ook in België. De stukloontip heeft een Belgische versie
(`src/content/taalBe/units/field.ts`): daar is het het barema van paritair comité 145, en werken veel
mensen als gelegenheidsarbeider.

In de cursus staat het onderwerp in de sectorplek van Tuinbouw, na "In de kas" en "Kweken, sorteren en
de kas". Bij een andere sector of zonder sector komt het helemaal achteraan, zodat de volgorde van
bestaande cursussen niet verandert.

## Plaatjes

22 woorden hebben een tekening (`src/pictures/field`). *Het seizoen* en *de rustdag* hebben er geen: een
tekening zou een ander woord laten zien.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`). Tot dan
  zegt de stem van de telefoon ze.
- De vertalingen laten nalezen door moedertaalsprekers (gemarkeerd met "nieuw, nalezen").
- De stukloonzin (⚖️) laten nakijken door een jurist, in Nederland en in België (PC 145).
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.field*): bijvoorbeeld *de kist*
  (in Vlaanderen vaak *de bak*) en *de modder* (*het slijk*).
