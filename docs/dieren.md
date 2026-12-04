# Dieren: de veehouderij en de dierverzorging

*Gebouwd op 4 december 2026, als sector "Dieren" (`animals` in `src/content/sectors.ts`), met de
Taal-onderwerpen "Werken met vee" (`u.livestock`) en "Dierverzorging" (`u.animalcare`) en de
werkregels "Werken met dieren" (`r.dieren`).*

## Waarom

Veel nieuwkomers werken op een melkveebedrijf, bij varkens of kippen, in een dierenpension, een
asiel of een dierenwinkel. Het is werk waar je snel kunt beginnen, met weinig Nederlands. Maar er
zijn twee echte gevaren: **mestgas** (het doodt elk jaar mensen, vaak iemand die een ander wil
redden) en **beten en ziektes** van dieren. De cursus had er nog niets over.

## Het idee in één plaatje: de stal is een werkplek, met een gevaarlijke kelder

```
            de stal (werkplek)
   ┌──────────────────────────────────┐
   │  🐄  voeren · uitmesten · melken  │   ← hier leer je de woorden
   ╞══════ roostervloer ══════════════╡
   │  ☠  mestkelder: gas               │   ← hier ga je NOOIT in
   └──────────────────────────────────┘
```

Vergelijk de mestkelder met een zwembad zonder water maar vol onzichtbare rook: je ziet niets, je
ruikt soms niets, en na twee ademhalingen val je flauw. Daarom zegt de cursus overal hetzelfde: *ga
er nooit in, ook niet om te helpen. Bel 112.*

## Waar staat het?

In "Waar werk je?" is de groep "Zorg en kinderen" nu **"Zorg, kinderen en dieren"**: Zorg,
Kinderopvang en Dieren. Wie Dieren kiest, krijgt de twee onderwerpen op de plek van de eigen sector
(na Veiligheid en Als het misgaat), en in Werkregels "Werken met dieren".

## De acht lessen

| Onderwerp | Les | Woorden | Tip van "Zo werkt het hier" |
|---|---|---|---|
| Werken met vee | `feeding` Voeren | het voer, de drinkbak, het hooi, het kalf | eerst water, elke ronde |
| | `mucking` Uitmesten | de stal, de mest, de mestkelder, de trekker | mestgas: blijf eruit |
| | `milking` Melken | de koe, de uier, de melkrobot, het oormerk | melk met medicijnen blijft uit de tank |
| | `farmhygiene` Schoon erin, schoon eruit | ontsmetten, de bedrijfskleding, douchen | schoon erin, schoon eruit (tegen dierziektes) |
| Dierverzorging | `kennel` Hokken en kooien | de hond, de kat, de kooi, de riem | elke deur dicht, en twee keer checken |
| | `animalsafe` Veilig met dieren | bijten, krabben, de muilkorf, grommen | een beet of krab: wassen en melden; een beet door de huid: dezelfde dag de huisarts |
| | `sickanimal` Een ziek dier | de dierenarts, mank, lusteloos, apart zetten | opschrijven wat je ziet |
| | `petowner` De eigenaar en het huisdier | de eigenaar, de vaccinatie, de chip, de vacht | vriendelijk en kort vertellen hoe het ging (u-vorm) |

Drie geluidsscènes (`src/content/geluidsscenes.ts`): het mestgas (met de regel), de koe met
medicijnen, en de hond die ontsnapt.

## Werkregels: "Werken met dieren"

- **D.1 Mest, gas en grote dieren:** nooit in een mestkelder of silo; uit de stal bij het mixen;
  rustig bij grote dieren.
- **D.2 Een ziek dier, een beet en jij:** melden, geen eigen medicijnen, nooit slaan; een krab
  wassen en zeggen; zwanger? Zeg het op je werk.

Met een Belgische versie (mestput, de Codex welzijn op het werk, het Vlaams Dierenwelzijnswetboek).
Details: [`werkregels-curriculum.md`](werkregels-curriculum.md), deel 10, en de bronnen in
[`werkregels-bronnen.md`](werkregels-bronnen.md), §8.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`).
- De vertalingen laten nalezen door moedertaalsprekers (punten in
  [`vertaalcontrole.md`](vertaalcontrole.md)).
- Een deskundige laten kijken naar de bronnen van de werkregels (§8 van werkregels-bronnen.md).
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.livestock* en *u.animalcare*).
