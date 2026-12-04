# Klanten helpen: bezoekers, beloftes, klachten en werken bij iemand thuis

*Gebouwd op 4 december 2026, als onderwerp "Klanten helpen" (`u.customers`).*

## Waarom

Veel werk op de vloer gebeurt waar klanten of bezoekers rondlopen: een schoonmaker in een kantoor,
een monteur bij iemand thuis, een vakkenvuller in de winkel, een bezorger aan de deur. Een klant
vraagt iets aan de eerste persoon die hij ziet, en die persoon ben jij. De cursus had al veel over
collega's en de leidinggevende, maar bijna niets over klanten.

## Het idee in één plaatje: jij bent de wegwijzer, niet de baas

```
Klant vraagt iets
      │
      ├── Weet je het zeker?    → zeg het kort ("Rechtdoor, dan linksaf.")
      ├── Weet je het niet?     → "Een momentje, ik vraag het na."  → kom altijd terug
      └── Is de klant boos?     → luister, "Wat vervelend voor u."  → geef het door
```

Vergelijk het met een wegwijzer langs de weg: een wegwijzer hoeft de stad niet te besturen, alleen
de goede kant op te wijzen. Jij hoeft niet alles te weten of op te lossen; je helpt de klant naar
iemand die het wel kan.

Tegen klanten zeg je *u* (tenzij ze zelf *je* vragen). Daarom staan alle zinnen tegen klanten in de
u-vorm: *Kan ik u helpen?*, *Wilt u even wachten?*, *Wat vervelend voor u.* Een korte opdracht mag ook
tegen een klant: *Neem de lift en ga dan linksaf.*

## De vier lessen

| Les | Titel | Woorden | Werksituatie |
|---|---|---|---|
| `greetvisitor` | Een bezoeker vraagt iets | de weg wijzen, rechtdoor, linksaf, rechtsaf | een bezoeker zoekt de vergaderzaal |
| `checkfirst` | Niet zeker? Vraag het na | een momentje, terugkomen, beloven, de levertijd | "Kan het vandaag nog klaar zijn?" |
| `complaint` | Een klant klaagt | klagen, excuses, ontevreden, weglopen | een klant is boos over een fout |
| `athome` | Bij de klant thuis | binnenkomen, overschoen, stofzuigen, reparatie | een reparatie in de woonkamer |

Elke les heeft een tip van "Zo werkt het hier": stoppen en groeten, niets beloven wat je niet zeker
weet, een boze klant is boos op het probleem (niet op jou; bij schelden of dreigen mag je weglopen),
en bij iemand thuis ben je te gast.

Het onderwerp staat na "Waarom? Een reden geven", achteraan de basisonderwerpen, zodat de volgorde
van bestaande cursussen niet verandert.

## Kwaliteitsronde (4 december 2026)

Een onafhankelijke review vond geen fouten in de woordvolgorde of de u-vorm. Verbeterd:

- *Ik beloof niets* klonk bot tegen een klant; nu: *Dat kan ik niet beloven.*
- *Vraag het even bij de receptie* is nu *U kunt het vragen bij de receptie* (beleefder).
- "Wat vervelend" is in het Engels *I am sorry to hear that* (meeleven), niet *I am sorry* (schuld
  bekennen).
- De tip "Bij de klant thuis": laat je pasje altijd zien, ook als de klant er niet om vraagt.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`).
- De vertalingen laten nalezen door moedertaalsprekers (punten in
  [`vertaalcontrole.md`](vertaalcontrole.md)).
- Een NT2-docent laten kijken naar de u-vorm en de beleefde zinnen.
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.customers*).
