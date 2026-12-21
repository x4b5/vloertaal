# De klantmanager: het gesprek bij de gemeente, je inburgering, werk zoeken en een wijziging doorgeven

*Gebouwd op 21 december 2026, als onderwerp "De klantmanager" (`u.caseworker`) in het thema "Leven in
Nederland", na "Feestdagen en geloof".*

## Waarom

Veel mensen die hier Nederlands leren, hebben een klantmanager bij de gemeente. Vooral statushouders
met een bijstandsuitkering. In dat gesprek gaat het om veel: je uitkering, je taallessen en je eerste
baan. Wie de woorden niet kent, zegt vaak ja zonder het te begrijpen, of komt niet opdagen omdat het
rooster verandert.

De app had al de regels, maar niet de taal voor het gesprek zelf:

- *Werk kwijt* heeft de WW en het UWV;
- de Werkregels leggen uit dat je nieuw werk meteen doorgeeft (`r.l.geld.2`).

Woorden die al in de app staan, zijn niet opnieuw opgenomen: *de afspraak*, *verzetten*, *de tolk*, *het
examen*, *het diploma*, *de route*, *parttime*, *de loonstrook*, *doorgeven*, *de wijziging*, *het
bezwaar* en *terugbetalen*. Een deel komt terug in de zinnen en tips.

## Het idee in één plaatje: één tafel, vier onderwerpen

```
                     ┌──────────────────────┐
   💌 uitnodiging ──▶│   jij  ◀──▶ klant-   │──▶ 🛤 je inburgering: leerroute, taalschool, plan
   (kun je niet?     │             manager  │──▶ 🧰 aan het werk: werkervaringsplek, proefplaatsing
    bel vóór de      └──────────────────────┘──▶ 📮 er verandert iets: meteen doorgeven
    afspraak)                                        niet eens met een brief? bezwaar op tijd
```

De Werkregels zijn het verkeersboek: wat mag en wat moet. Deze unit is de rijles: wat je zegt als je
daar aan tafel zit.

## De vier lessen

| Les | Titel | Woorden | Werksituatie |
|---|---|---|---|
| `citytalk` | Een gesprek bij de gemeente | de klantmanager, de uitnodiging, de wachtkamer, meenemen, de kopie, afzeggen | "Waarom was u er vorige week niet?" |
| `langroute` | Je inburgering | de taalschool, de avondles, de leerroute, de leerbaarheidstoets, het taalniveau, het plan | "Hoe gaat het op de taalschool?" |
| `towork` | Van uitkering naar werk | de bijstand, de branche, de jobcoach, de werkervaringsplek, de proefplaatsing, bijverdienen | "In welke branche zoekt u werk?" |
| `passon` | Doorgeven en bezwaar | de inkomsten, het spaargeld, de partner, samenwonen, de termijn, opsturen | "Is er iets veranderd sinds de vorige keer?" |

Elke les heeft een tip van "Zo werkt het hier". Alle vier gaan ze over rechten en plichten (⚖️):

- kun je niet komen? Bel vóór de afspraak (art. 18 Participatiewet);
- je taalplan: zeg wat je wilt, en houd je aan de afspraken (Wet inburgering 2021);
- werk zoeken met een uitkering: zeg wat je kunt en wilt, en vraag om afspraken op papier (art. 9
  Participatiewet);
- verandert er iets? Geef het meteen door. Niet eens met een besluit? Bezwaar, meestal binnen 6 weken
  (art. 17 Participatiewet, art. 6:7 Awb).

### Let op: 1 januari 2027

Op 1 januari 2027 gaan het grootste deel van de *Participatiewet in balans* en de *Wet handhaving
sociale zekerheid* in. De boete voor te laat doorgeven wordt dan veel lager, en de regels voor
terugbetalen en bijverdienen veranderen. De tips noemen daarom geen bedragen of percentages, en zeggen
"kan" en "misschien". Alleen via zoekresultaten bekeken, niet in de wettekst: de jurist moet dit nakijken.

In België loopt dit via het OCMW (leefloon), VDAB en het Agentschap Integratie en Inburgering. De hele
unit krijgt daar de regel "Dit gaat over Nederland. In België is het anders."; een Belgische versie kan
later (`src/content/taalBe/units/caseworker.ts`).

In de cursus staat het onderwerp aan het einde van de basisonderwerpen, zodat de volgorde van bestaande
cursussen niet verandert.

## Plaatjes

22 woorden hebben een tekening (`src/pictures/caseworker`). Dertien daarvan zijn geheugenplaatjes, alleen
op de kennismakingskaart: *meenemen*, *afzeggen*, *de leerroute*, *de leerbaarheidstoets*, *het
taalniveau*, *het plan*, *de jobcoach*, *de werkervaringsplek*, *de proefplaatsing*, *bijverdienen*, *de
inkomsten*, *samenwonen* en *de termijn*. *De bijstand* en *de branche* hebben geen tekening: net als *de
uitkering* zijn ze niet in één beeld te vangen.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`). Tot dan
  zegt de stem van de telefoon ze.
- De vertalingen laten nalezen door moedertaalsprekers (gemarkeerd met "nieuw, nalezen").
  Het meest onzeker zijn de woorden zonder vaste vertaling: *de klantmanager* (in elke taal onze eigen
  keuze), *de leerbaarheidstoets*, *de proefplaatsing* en *de werkervaringsplek*, vooral in het Somalisch
  en het Tigrinya.
- De vier tips (⚖️) laten nakijken door een jurist, met de regels van 2027 erbij
  (`docs/juridische-check.md`, *c.citytalk*, *c.langroute*, *c.towork* en *c.passon*).
- Een Belgische versie, met Belgische bronnen.
