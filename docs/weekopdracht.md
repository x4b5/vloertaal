# Weekopdracht

*22 december 2026. Een begeleider zet de groep samen aan het werk: één les, één zin, één week.*

Samen volhouden is makkelijker dan alleen. De begeleider kiest een onderwerp en een zin, en stuurt
de link in de groepsapp. Iedereen doet dezelfde les en zegt de zin op het werk. Aan het eind van de
week praat de groep erover.

## De begeleider

Over › Voor begeleiders en werkgevers › Zo zet je het in › **Weekopdracht voor je groep**
([`src/components/WeekMaker.tsx`](../src/components/WeekMaker.tsx)). Kies een onderwerp, kies een
zin, tik op "Deel de weekopdracht". Het bericht staat er vooraf zoals het verstuurd wordt.

De zin is die van "Probeer het vandaag op je werk" (`src/lib/workTry.ts`): die is al vertaald, en
er staat nooit iemands naam in. Een onderwerp zonder zo'n zin (Klanken, de herhaling) staat niet in
de lijst.

## De leerling

De link (`vloertaal.nl/?week=payslip&via=week`) opent één scherm, in de eigen taal
([`src/components/Week.tsx`](../src/components/Week.tsx)):

1. **Doe de les.** Hij is meteen open, ook als de lessen ervoor nog niet gedaan zijn.
2. **Zeg de zin op je werk.** Daarna: "Heb je dit op je werk gezegd?", met "Nog niet" en "Ja, gelukt".
   Bij "Ja, gelukt" komt de zin ook bij "Gelukt op het werk".
3. **Vertel het je groep.** De telefoon opent zelf het deelmenu, met een tekst die de leerling
   verstuurt of niet.

De opdracht staat 7 dagen: als regel op Route (als daar plek is) en altijd bij Hulp. Wie nieuw is,
doet eerst de start (taal, werk, land) en komt dan bij de opdracht. In Werkregels is er geen les bij:
alleen de zin en de vraag.

## De regels

- **Vrijwillig.** Vraag wat lukte, niet wie het niet deed. Geen lijst van wie meedoet.
- **Geen server.** De opdracht staat alleen op de telefoon van de leerling (`vloertaal:week-task`).
  De begeleider ziet alleen wat iemand vertelt of stuurt.
- **Tellen:** alleen dát zo'n link geopend is (`/e/via/week`) en dat iemand "Ja, gelukt" tikte
  (`/e/gelukt/ja`), zonder welke zin of welke groep.

## Wat het niet kan

Een iPhone houdt de app op het beginscherm en de browser apart. Daar opent de link in de browser,
zonder de eigen voortgang. Dat staat ook bij de begeleider.
