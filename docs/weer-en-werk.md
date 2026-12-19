# Weer en werk: hitte, kou, storm en code oranje

*Gebouwd op 19 december 2026, als onderwerp "Weer en werk" (`u.weather`).*

## Waarom

Veel werk op de vloer gebeurt buiten of half buiten: in de bouw, op het land, in de groenvoorziening,
op de fiets naar de fabriek, aan de laaddeur van een magazijn. Het weer bepaalt daar of je veilig
werkt. Een hittegolf, ijs bij de ingang, onweer boven een steiger of een weerwaarschuwing voor de
volgende ochtend: in al die gevallen moet je iets kunnen zeggen of vragen. De cursus had losse woorden
(*glad*, *onweer*, *heet*), maar geen onderwerp dat ze bij elkaar brengt.

## Het idee in één plaatje: het weer is een verkeerslicht

```
Groen   → gewoon werken (drink, smeer in, kleed je warm aan)
Oranje  → let op en vraag het na  ("Er is code oranje. Wat doen we morgen?")
Rood    → stop en schuil          ("Er komt onweer. Waar kunnen we schuilen?")
```

Vergelijk het met een verkeerslicht: je hoeft het weer niet te voorspellen, alleen te zien welke kleur
het is en dan het goede te doen. Twijfel je? Dan vraag je het je leidinggevende, op tijd.

## De vier lessen

| Les | Titel | Woorden | Werksituatie |
|---|---|---|---|
| `heatwork` | Werken in de hitte | de hittegolf, de dorst, zweten, de waterfles, de zonnebrand, de zonnesteek | duizelig worden buiten |
| `coldwork` | Kou, ijs en sneeuw | de kou, vriezen, de sneeuw, de gladheid, strooien, de winterjas | ijs op de trap bij de ingang |
| `windrain` | Wind, regen en onweer | waaien, de storm, de bui, de bliksem, schuilen, wegwaaien | donder horen op een steiger |
| `weatheralert` | Weerwaarschuwingen | het weerbericht, de weerapp, de waarschuwing, code oranje, doorgaan, afgelast | code oranje voor morgenochtend |

Elke les heeft een tip van "Zo werkt het hier": bij hitte drinken, rusten in de schaduw en het
zeggen; bij ijs kleine stappen en het melden; bij onweer stoppen en schuilen (ook als het nog ver weg
lijkt); bij een weerwaarschuwing op tijd je leidinggevende vragen wat je doet. De tips zeggen "de
weerdienst", zodat ze ook in België kloppen (KNMI en KMI hebben allebei geel, oranje en rood).

Het onderwerp staat in het thema "Veilig werken", achter "Veiligheid op het werk". In de cursus komt
het na "Klanten helpen" (met een eigen sector) of achteraan (zonder sector), zodat de volgorde van
bestaande cursussen niet verandert.

## Plaatjes

Elk woord heeft een tekening (`src/pictures/weather`). Acht woorden zijn abstract en krijgen een
geheugenplaatje, alleen op de introductiekaart: *de dorst*, *de zonnesteek*, *vriezen*, *de gladheid*,
*schuilen*, *code oranje*, *doorgaan* en *afgelast*. *Waaien* en *wegwaaien* hebben een bewegend plaatje,
ook alleen op de introductiekaart.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`). Tot dan
  zegt de stem van de telefoon ze.
- De vertalingen laten nalezen door moedertaalsprekers (gemarkeerd met "nieuw, nalezen").
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.weather*).
