# Bronnen bij tips en werkregels

*Wens van de eigenaar, 23 december 2026. Stand: 23 december 2026.*

Onder een tip ("Zo werkt het hier") of een werkregel staat het woord **Bron**. Wie erop tikt, ziet
de officiële pagina, de link en twee datums:

- **Pagina bijgewerkt**: de datum die de pagina zelf geeft. Veel Belgische pagina's geven er geen; dan staat hij er niet.
- **Door ons nagekeken**: de dag waarop wij onze tekst met de pagina vergeleken.

Een bron vervangt de deskundige niet. De disclaimer en "nog niet nagekeken door een expert" blijven staan.

## Afspraken

1. **Alleen officiële pagina's**: de overheid, een inspectie, een uitkeringsinstantie. Een nieuwe site komt in de lijst in `tests/sources.test.ts`.
2. **Alleen een pagina die is geopend** en die zegt wat onze tekst zegt. Nooit een gok, nooit een bron uit het hoofd.
3. **Geen officiële pagina? Dan geen "Bron".** De app toont dan niets.
4. **Eén land per bron**: een Nederlandse tip die ook in België speelt, toont daar alleen Belgische pagina's.

## Waar staat het?

| Bestand | Wat |
|---|---|
| `src/content/sources/sources.json` | de pagina's, elk één keer |
| `src/content/sources/sourceOf.json` | welke pagina's bij welke tip of regel horen, de belangrijkste eerst |
| `src/components/SourceNote.tsx` | "Bron" op het scherm |
| `scripts/check-sources.mjs` | de controle |
| `scripts/sources-fingerprints.json` | een vingerafdruk van de tekst, voor pagina's zonder datum |

## De maandelijkse controle

1. `npm run sources` opent alle pagina's (ongeveer een halve minuut) en noemt wat veranderd, verdwenen of niet bereikbaar is.
2. Lees elke veranderde pagina en vergelijk onze tekst ermee, ook de vertalingen. Klopt onze tekst niet meer, pas hem aan.
3. `npm run sources -- --read SLEUTEL …` zet de nieuwe datum erbij. **Alleen na het lezen**: "Door ons nagekeken" moet waar zijn.
4. Zet alles klaar in een pull request. Er gaat niets vanzelf live.

Een pagina zonder datum kan ook "veranderd" heten door een nieuw menu of een andere knop. Dan is er niets aan de hand.
Deze controle ziet alleen of bekende pagina's veranderen. Nieuwe wetten zoeken blijft de maandcheck uit [`logboek.md`](logboek.md).

## Zonder bron, en waarom

**Omgangsvormen en vakkennis** (pauzeren met collega's, "je" of "u", handgebaren, tillen van een fles): daar bestaat geen officiële pagina voor.

**Uitspraken over rechten of regels waarbij geen passende pagina is gevonden.** Deze eerst laten nakijken:

| Land | Uitspraak |
|---|---|
| NL | uitzendfases A, B en C (staan in de cao, `c.phases`) |
| NL | beveiliger: fouilleren en iemand tegenhouden (`r.l.beveiliging.1` en `.2`) |
| NL | geheimhouding over cliënten (`r.l.care.2`) |
| NL | extra werk in de garage pas na een ja van de klant (`r.l.werkplaats.2`) |
| BE | pauze na 6 uur werk (`r.be.l.tijd.2`) |
| BE | alcohol en tabak, leeftijden (`r.be.l.winkel.3`) |
| BE | 14 dagen bedenktijd bij online kopen (`r.be.l.geld.7`) |
| BE | niet betalen voor werk (`r.be.l.zoeken.1`), je paspoort nooit afgeven (`r.be.l.rechten.3`) |
| BE | hygiëne in keuken en voedingsfabriek: de site van het FAVV laat geen automatische controle toe |
| BE | afval sorteren, graven bij leidingen, sproeien: de aparte sites van Vlaanderen waren niet bereikbaar |
| BE | bewakingsagent (`r.be.l.beveiliging.1` en `.2`) |

De rest van de lijst zonder bron zijn veiligheidsgewoonten en rekenregels.

wetten.overheid.nl weigert automatische bezoeken. Daarom staan er pagina's met uitleg en geen wetsartikelen; de artikelen staan in [`werkregels-bronnen.md`](werkregels-bronnen.md) en [`juridische-check.md`](juridische-check.md).
