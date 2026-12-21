# Ouder en werk: je kind ziek melden, de schoolapp, de juf en de schooltijden

*Gebouwd op 21 december 2026, als onderwerp "Ouder en werk" (`u.parent`) in het thema "Leven in
Nederland", na "Meedoen in Nederland".*

## Waarom

Veel nieuwkomers werken en hebben een kind op de basisschool. Dan moet je 's ochtends snel de school
bellen als je kind ziek is, berichten in de schoolapp begrijpen, naar een gesprek met de juf, en je
rooster laten passen bij de schooltijden en de schoolvakantie. Wie de woorden niet kent, mist een
studiedag, weet niet wat er mee moet naar school, of neemt vakantie op een moment dat niet mag.

Woorden die al in de app staan, zijn niet opnieuw opgenomen: *de basisschool*, *de leraar*, *de
ouderavond*, *de oppas*, *de kinderopvang*, *ophalen*, *brengen*, *de koorts*, *de tolk*, *beter* en
*overgeven*. Ze komen wel terug in de zinnen.

## Het idee in één plaatje: één schoolweek naast je werk

```
  ma            di             wo              do            vr
  🤒 ziek?      👟 gymspullen   🕛 om twaalf     🗣 gesprek     📚 studiedag:
  bel de school  meegeven       uur ophalen      met de juf     geen school
  voor half 9                   → bso            na je werk     → opvang regelen
        │                                                          │
        └──────────── alles staat in de 📲 schoolapp ──────────────┘

  ⛱ vakantie? alleen in de schoolvakantie (leerplicht vanaf vijf jaar)
```

Vergelijk de schoolapp met het rooster op je werk: daar staat wat er morgen anders is. Wie er niet
in kijkt, staat voor een dichte deur.

## De vier lessen

| Les | Titel | Woorden | Werksituatie |
|---|---|---|---|
| `callschool` | Je kind is ziek: meld het bij school | de juf, de meester, thuisblijven, besmettelijk, de luizen, beterschap | "Wat heeft hij?" |
| `schoolapp` | Berichten van school | de schoolapp, de nieuwsbrief, de studiedag, het schoolreisje, de gymspullen, meegeven | "Waarom kijk je op je telefoon?" |
| `teachertalk` | Een gesprek met de juf | het oudergesprek, de klas, het huiswerk, rekenen, meedoen, de ontwikkeling | "Heeft u nog vragen?" |
| `schooltimes` | Schooltijden en je rooster | de schooltijden, de bso, de gastouder, de schoolvakantie, de leerplicht, de directeur | "Kun je volgende week vroeg beginnen?" |

Elke les heeft een tip van "Zo werkt het hier":

- je kind is ziek: meld het voor school begint, en zeg het als het besmettelijk is;
- kijk elke dag in de schoolapp, en vraag het als je een bericht niet begrijpt;
- ga naar het oudergesprek, en vraag om een andere tijd als het tijdens je werk is;
- ⚖️ vakantie: plan die in de schoolvakantie. Je kind moet vanaf vijf jaar naar school; vrij buiten de
  schoolvakantie mag alleen met toestemming van de directeur (Leerplichtwet 1969, art. 2, 11, 13a, 14
  en 21).

In België geldt de leerplicht ook vanaf vijf jaar (sinds 1 september 2020). Daarom heeft dit onderwerp
geen eigen Belgische versie; alleen de slotregel van de vakantietip wordt Belgisch.

In de cursus staat het onderwerp aan het einde van de basisonderwerpen, zodat de volgorde van bestaande
cursussen niet verandert.

## Plaatjes

24 woorden hebben een tekening (`src/pictures/parent`). Tien daarvan zijn geheugenplaatjes, alleen op
de kennismakingskaart: *besmettelijk*, *beterschap*, *de studiedag*, *meegeven*, *meedoen*, *de
ontwikkeling*, *de schooltijden*, *de gastouder*, *de schoolvakantie* en *de leerplicht*.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`). Tot dan
  zegt de stem van de telefoon ze.
- De vertalingen laten nalezen door moedertaalsprekers (gemarkeerd met "nieuw, nalezen").
- De vakantietip (⚖️) laten nakijken door een jurist (`docs/juridische-check.md`, *c.schooltimes*).
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.parent*): bijvoorbeeld *het
  oudercontact*, *de schooluitstap*, *de turnzak*, *de naschoolse opvang* en *de onthaalouder*.
