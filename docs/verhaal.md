# Het verhaal

*22 december 2026. Een vervolgverhaal in tien delen, zodat leerlingen morgen terug willen komen.*

Jij bent de nieuwe collega. Op je eerste dag ligt er een briefje bij je kluisje, zonder naam. Wie
schrijft de briefjes? Elk deel eindigt open; het antwoord komt op je volgende oefendag.

- **De tekst:** [`src/content/verhaal.ts`](../src/content/verhaal.ts). De vertalingen:
  `src/i18n/verhaal/<taal>.ts` (nieuw, nog na te lezen door een moedertaalspreker).
- **Wanneer:** [`src/lib/verhaal.ts`](../src/lib/verhaal.ts). Alleen in Taal, één deel per dag, na de
  eerste les of "Herhaal vandaag" van die dag. Vlak vóór "Dagen op rij": op dag 1 volgt dus na
  "Morgen gaat het verhaal verder" het aanbod van een herinnering.
- **Het scherm:** [`src/components/Verhaal.tsx`](../src/components/Verhaal.tsx). Teruglezen: Hulp › Het verhaal.

## De regels

- Een dag niet geoefend? Het verhaal wacht. Er gaat niets verloren en niemand krijgt een waarschuwing.
- "Later" slaat een dag over. Hetzelfde deel komt op de volgende oefendag terug.
- Geen punten. Na een andere keuze zie en hoor je gewoon de zin die past.
- Eerlijke aanwijzingen: een blauwe pen, iemand met een bril, een lijst met maten.
- "Je" is nooit hij of zij. De leerling praat alleen met Henk en Jada, want Bram en Amina hebben de
  stem van de leerling zelf (`src/lib/voices.ts`).
- Zinnen van hooguit 9 woorden, 3 of 4 regels per deel (`tests/verhaal.test.ts`).

## De delen

| Deel | Titel | Open eind |
|---|---|---|
| 1 | Het briefje | Wat ligt er in de kantine? |
| 2 | De koffie | Wie was hier net? |
| 3 | Is het Bram? | Van wie is de blauwe pen? |
| 4 | De blauwe pen | Iemand met een bril |
| 5 | Iemand met een bril | Wie is er morgen bij de deur? |
| 6 | Bij de grote deur | Jouw naam staat op de doos |
| 7 | De doos | Wie weet jouw maat? |
| 8 | Wie weet mijn maat? | Henk vertelt morgen alles |
| 9 | Het verhaal van Henk | Er komt iemand nieuw. Help jij mij? |
| 10 | Jouw briefje | Uit: nu schrijf jij de briefjes |

## De stemmen

De zinnen staan in de opnamelijst (`scripts/list-clips.ts`), elk alleen in de stem van wie hem zegt;
het briefje en de zin van de leerling in de stem van Bram en van Amina. Opnemen: Actions › Record
ElevenLabs voices, clips `^v\.`. Tot die tijd leest de telefoon ze voor, als die een Nederlandse stem
heeft. Zonder Nederlandse stem is er geen luidspreker en blijft het verhaal te lezen.
