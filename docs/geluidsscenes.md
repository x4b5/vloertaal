# Geluidsscènes: opnameplan (Werkvloer-luisteren)

*Fase 2, stap 2.3. Opgesteld 30 oktober 2026. Voor de eigenaar.*

Een leerling hoort op de werkvloer geen nette lesstem. Een collega praat op gewoon tempo, er rijdt
een heftruck, er draait een machine. In deze stap komen per sector **drie korte geluidsscènes**:
een instructie of een kort gesprek, met omgevingsgeluid erachter. Daarna 1 of 2 vragen over de kern
(wat moet je doen, hoe laat, welk nummer) en één zin uitleg.

- **De teksten** staan in [`src/content/geluidsscenes.ts`](../src/content/geluidsscenes.ts).
- **Het scherm** "Luister op de werkvloer" staat in [`src/components/Scene.tsx`](../src/components/Scene.tsx)
  (zie [In de app](#in-de-app)). De leerling ziet een scène **alleen als de mix er is**. Zolang er
  geen mixen zijn, verandert er voor de leerling niets.
- **De controle** staat in [`tests/geluidsscenes.test.ts`](../tests/geluidsscenes.test.ts): 3 scènes
  per sector, 3 tot 6 beurten, 25 tot 60 woorden, zinnen van hoogstens 12 woorden, de A2-regels
  van [`taal-a2.md`](taal-a2.md), alleen woorden uit de cursus (of een korte lijst gewone woorden),
  3 opties met 1 goed antwoord, en antwoorden die niet door hun lengte of plek verraden worden.
  "Hè" staat in hoogstens een derde van de scènes, zodat het geen tic wordt.
- **De zinnen voor de opname** maak je met `npm run scenes:lines` (zie hieronder).

## Sprekers en stemmen

Dezelfde personages en stemmen als in de lessen (`src/lib/voices.ts`):

| Personage | Rol in de scènes | Stem (ElevenLabs) |
|---|---|---|
| Henk | leidinggevende, ploegleider | Daniel |
| Jada | collega, soms leidinggevende | Noa |
| Bram | collega | Thijmen |
| Amina | collega (kas) | Ariël |
| Leerling ("ik") | zegt soms kort iets terug | Thijmen **én** Ariël |

De leerling praat in de app met de stem van Bram (man) of Amina (vrouw of niets gekozen). Daarom
wordt een beurt van de leerling in beide stemmen opgenomen, en spreken in een scène met de
leerling alleen Henk en Jada. Zo hoort niemand zijn eigen stem als collega. Een scène met de
leerling krijgt dus twee mixen (`.thijmen.mp3` en `.ariel.mp3`); een scène zonder leerling één.

## Overzicht

"Na" is het onderwerp (unit) waarna de scène past: het sectoronderwerp, of een onderwerp uit de
tweede helft van het pad. De woorden zijn dan bekend. "Woorden" telt alleen de gesproken tekst.

| # | Id | Sector | Titel | Na | Sprekers | Woorden | Geluid | ⚖️ |
|---|---|---|---|---|---|---|---|---|
| 1 | `g.bouw.steiger` | Bouw | Op de steiger | `u.build` | Henk, leerling | 31 | midden | ⚖️ |
| 2 | `g.bouw.beton` | Bouw | Het beton is nat | `u.build` | Bram, Jada | 34 | zacht |  |
| 3 | `g.bouw.last` | Bouw | Last boven je hoofd | `u.build` | Henk, leerling | 29 | midden | ⚖️ |
| 4 | `g.techniek.slijpen` | Techniek | Slijpen in de werkplaats | `u.tech` | Henk, leerling | 29 | midden | ⚖️ |
| 5 | `g.techniek.stroom` | Techniek | Staat er stroom op? | `u.tech` | Jada, leerling | 30 | zacht | ⚖️ |
| 6 | `g.techniek.werkbon` | Techniek | Klopt de werkbon? | `u.finish` | Henk, leerling | 27 | zacht |  |
| 7 | `g.garage.band` | Garage | Een lekke band | `u.garage` | Henk, leerling | 28 | midden |  |
| 8 | `g.garage.klant` | Garage | Eerst moet de klant akkoord zijn | `u.garage` | Jada, leerling | 36 | zacht |  |
| 9 | `g.garage.proefrit` | Garage | De proefrit | `u.garage` | Henk, leerling | 29 | midden | ⚖️ |
| 10 | `g.productie.storing` | Productie | Storing aan de band | `u.factory` | Henk, leerling | 35 | midden | ⚖️ |
| 11 | `g.productie.etiket` | Productie | Het etiket klopt niet | `u.factory` | Jada, Bram | 34 | zacht |  |
| 12 | `g.productie.dienst` | Productie | Je dienst aan band twee | `u.factory` | Henk, leerling | 36 | midden |  |
| 13 | `g.logistiek.heftruck` | Logistiek | De heftruck komt eraan | `u.warehouse` | Jada, leerling | 29 | midden | ⚖️ |
| 14 | `g.logistiek.scanner` | Logistiek | Waar is de scanner? | `u.warehouse` | Bram, Jada | 33 | zacht |  |
| 15 | `g.logistiek.extra` | Logistiek | Een extra dienst | `u.warehouse` | Henk, leerling | 30 | zacht |  |
| 16 | `g.tuinbouw.bespoten` | Tuinbouw | Kas drie is bespoten | `u.kas` | Henk, leerling | 27 | zacht | ⚖️ |
| 17 | `g.tuinbouw.oogst` | Tuinbouw | Hoeveel rijen? | `u.kas` | Amina, Bram | 32 | zacht |  |
| 18 | `g.tuinbouw.hitte` | Tuinbouw | Warm in de kas | `u.kas` | Henk, leerling | 31 | midden | ⚖️ |
| 19 | `g.zorg.gevallen` | Zorg | Mevrouw is gevallen | `u.care` | Jada, leerling | 29 | zacht | ⚖️ |
| 20 | `g.zorg.pillen` | Zorg | De pillen | `u.care` | Jada, leerling | 34 | zacht | ⚖️ |
| 21 | `g.zorg.ochtend` | Zorg | De ochtend | `u.care` | Jada, leerling | 36 | zacht |  |
| 22 | `g.horeca.allergie` | Horeca | Een allergie | `u.horeca` | Jada, leerling | 32 | midden | ⚖️ |
| 23 | `g.horeca.koelcel` | Horeca | In de koelcel | `u.horeca` | Henk, leerling | 29 | zacht | ⚖️ |
| 24 | `g.horeca.rekening` | Horeca | De rekening | `u.horeca` | Bram, Jada | 33 | midden |  |
| 25 | `g.schoonmaak.glad` | Schoonmaak | De vloer is glad | `u.clean` | Jada, leerling | 30 | zacht | ⚖️ |
| 26 | `g.schoonmaak.mengen` | Schoonmaak | Niet mengen | `u.clean` | Henk, leerling | 33 | zacht | ⚖️ |
| 27 | `g.schoonmaak.klaar` | Schoonmaak | Bijna klaar | `u.finish` | Jada, leerling | 29 | zacht |  |
| 28 | `g.winkel.datum` | Winkel | Over de datum | `u.shop` | Henk, leerling | 34 | zacht | ⚖️ |
| 29 | `g.winkel.klant` | Winkel | Een klant wil rijst | `u.shop` | Jada, leerling | 29 | zacht |  |
| 30 | `g.winkel.kassa` | Winkel | Op de kassa | `u.shop` | Henk, leerling | 37 | midden | ⚖️ |
| 31 | `g.groen.bosmaaier` | Groen | Met de bosmaaier | `u.mowing` | Henk, leerling | 30 | midden | ⚖️ |
| 32 | `g.groen.weg` | Groen | Langs de weg | `u.planting` | Jada, leerling | 30 | midden | ⚖️ |
| 33 | `g.groen.heg` | Groen | De heg bij de school | `u.mowing` | Henk, Bram | 36 | zacht |  |
| 34 | `g.facilitair.bezoek` | Facilitair | Een bezoeker aan de balie | `u.frontdesk` | Henk, leerling | 34 | zacht |  |
| 35 | `g.facilitair.lekkage` | Facilitair | Een lekkage in de gang | `u.maintenance` | Jada, leerling | 37 | zacht | ⚖️ |
| 36 | `g.facilitair.afsluiten` | Facilitair | Jij sluit vandaag af | `u.maintenance` | Henk, leerling | 30 | zacht | ⚖️ |
| 37 | `g.beveiliging.hek` | Beveiliging | Iemand bij het hek | `u.guarding` | Henk, leerling | 37 | midden | ⚖️ |
| 38 | `g.beveiliging.pas` | Beveiliging | Zonder pas | `u.guarding` | Jada, leerling | 31 | zacht |  |
| 39 | `g.beveiliging.winkel` | Beveiliging | Het poortje piept | `u.incidents` | Henk, leerling | 30 | midden | ⚖️ |
| 40 | `g.voeding.sluis` | Voedingsindustrie | Door de hygiënesluis | `u.foodhygiene` | Jada, leerling | 26 | zacht | ⚖️ |
| 41 | `g.voeding.koelcel` | Voedingsindustrie | De koelcel piept | `u.foodhygiene` | Henk, leerling | 35 | zacht | ⚖️ |
| 42 | `g.voeding.etiket` | Voedingsindustrie | De verkeerde datum | `u.foodline` | Jada, Bram | 40 | zacht |  |
| 43 | `g.afval.achteruit` | Afval en recycling | Achteruitrijden | `u.collection` | Henk, leerling | 30 | midden | ⚖️ |
| 44 | `g.afval.kliko` | Afval en recycling | Een zware kliko | `u.collection` | Jada, Bram | 31 | midden |  |
| 45 | `g.afval.pers` | Afval en recycling | De pers zit vast | `u.recycling` | Henk, leerling | 30 | midden | ⚖️ |
| 46 | `g.kinderopvang.ophalen` | Kinderopvang | Wie haalt Sem op? | `u.daycare` | Jada, leerling | 32 | zacht | ⚖️ |
| 47 | `g.kinderopvang.slapen` | Kinderopvang | Slaapt Mila al? | `u.toddlers` | Jada, leerling | 27 | zacht |  |
| 48 | `g.kinderopvang.bult` | Kinderopvang | Bo is gevallen | `u.daycare` | Jada, leerling | 30 | midden |  |
| 49 | `g.dieren.mestgas` | Dieren | We mixen de mest | `u.livestock` | Henk, leerling | 35 | midden | ⚖️ |
| 50 | `g.dieren.koe` | Dieren | Koe 312 krijgt medicijnen | `u.livestock` | Jada, leerling | 33 | zacht |  |
| 51 | `g.dieren.hond` | Dieren | Max moet nog uit | `u.animalcare` | Henk, leerling | 31 | midden |  |
| 52 | `g.recreatie.ontbijt` | Hotel en recreatie | Het roerei is bijna op | `u.hotel` | Henk, leerling | 33 | midden |  |
| 53 | `g.recreatie.beugel` | Hotel en recreatie | Kijk bij elk kind naar de beugel | `u.recreation` | Jada, leerling | 40 | midden | ⚖️ |
| 54 | `g.recreatie.kind` | Hotel en recreatie | Een jongen is kwijt | `u.recreation` | Henk, leerling | 34 | midden |  |

## De scènes

### Bouw

#### 1. Op de steiger ⚖️ · `g.bouw.steiger`

Na `u.build`. Geluid (midden, -18 dB): Bouwplaats buiten: wind, in de verte een boor en een hamer, af en toe een kraan die piept.

| Clip | Stem | Tekst |
|---|---|---|
| `g.bouw.steiger.1` | Henk (Daniel) | Goedemorgen. Jij gaat vandaag mee de steiger op, hè. |
| `g.bouw.steiger.2` | Henk (Daniel) | Eerst je valbeveiliging. Zonder ga je niet naar boven. |
| `g.bouw.steiger.3` | Leerling (Thijmen én Ariël) | Oké. Waar ligt die? |
| `g.bouw.steiger.4` | Henk (Daniel) | In de bus, achterin. Om half acht beginnen we. |

- **Wat moet je doen voor je naar boven gaat?** De ladder bij de steiger zetten. · **Je valbeveiliging dragen.** ✔ · Je hamer uit de bus pakken.  
  Uitleg: Henk zegt: zonder valbeveiliging ga je niet naar boven. *(Henk says: without fall protection you do not go up.)*
- **Hoe laat beginnen jullie?** **Om half acht.** ✔ · Om zeven uur. · Om half negen.  
  Uitleg: Henk zegt: om half acht beginnen we. *(Henk says: we start at half past seven.)*

#### 2. Het beton is nat · `g.bouw.beton`

Na `u.build`. Geluid (zacht, -24 dB): Bouwplaats: een betonmolen draait ver weg, vogels, een radio heel zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.bouw.beton.1` | Bram (Thijmen) | Hé, loop daar even niet. Het beton is nog nat. |
| `g.bouw.beton.2` | Jada (Noa) | Oké. Hoe lang nog? |
| `g.bouw.beton.3` | Bram (Thijmen) | Tot morgen. Morgen om zeven uur kun je erop. |
| `g.bouw.beton.4` | Bram (Thijmen) | Pak jij de boor even? Die ligt links bij de ladder. |

- **Waar ligt de boor?** Rechts bij de steiger. · In de bus, achterin. · **Links bij de ladder.** ✔  
  Uitleg: Bram zegt: de boor ligt links bij de ladder. *(Bram says: the drill is on the left, by the ladder.)*
- **Wanneer kun je op het beton lopen?** Vandaag om vier uur. · **Morgen om zeven uur.** ✔ · Over een half uur.  
  Uitleg: Het beton is pas morgen om zeven uur droog. *(The concrete is only dry tomorrow at seven.)*

#### 3. Last boven je hoofd ⚖️ · `g.bouw.last`

Na `u.build`. Geluid (midden, -18 dB): Bouwplaats: een kraan zoemt en piept, een ketting rammelt, wind.

| Clip | Stem | Tekst |
|---|---|---|
| `g.bouw.last.1` | Henk (Daniel) | Stop! Pas op, de kraan komt met een last. |
| `g.bouw.last.2` | Henk (Daniel) | Ga even bij de bus staan. Tien meter weg. |
| `g.bouw.last.3` | Leerling (Thijmen én Ariël) | Oké. Hoe lang duurt het? |
| `g.bouw.last.4` | Henk (Daniel) | Vijf minuten. Ik roep je wel. |

- **Wat moet je doen?** De kraan even helpen. · Naar het dak gaan. · **Wachten bij de bus.** ✔  
  Uitleg: Je loopt of staat niet onder een last van de kraan. *(You do not walk or stand under a load from the crane.)*
- **Hoe lang moet je wachten?** Tien minuten. · **Vijf minuten.** ✔ · Een half uur.  
  Uitleg: Henk zegt: vijf minuten, en tien meter weg. *(Henk says: five minutes, and ten metres away.)*

### Techniek

#### 4. Slijpen in de werkplaats ⚖️ · `g.techniek.slijpen`

Na `u.tech`. Geluid (midden, -18 dB): Metaalwerkplaats: een slijpmachine ver weg, vonken sissen, een compressor slaat aan.

| Clip | Stem | Tekst |
|---|---|---|
| `g.techniek.slijpen.1` | Henk (Daniel) | Ga jij zo even slijpen? Die tien stukken hier. |
| `g.techniek.slijpen.2` | Henk (Daniel) | Draag je bril en je gehoorbescherming. Er komen veel vonken. |
| `g.techniek.slijpen.3` | Leerling (Thijmen én Ariël) | Oké. Waar ligt het gereedschap? |
| `g.techniek.slijpen.4` | Henk (Daniel) | Rechts, in de grote kast. |

- **Wat draag je bij het slijpen?** Handschoenen en een hesje. · Een helm en een hesje. · **Bril en gehoorbescherming.** ✔  
  Uitleg: De bril is voor je ogen, de gehoorbescherming voor je oren. *(The glasses are for your eyes, the ear protection for your ears.)*
- **Hoeveel stukken moet je slijpen?** Twee. · Twaalf. · **Tien.** ✔  
  Uitleg: Henk zegt: die tien stukken hier. *(Henk says: those ten pieces here.)*

#### 5. Staat er stroom op? ⚖️ · `g.techniek.stroom`

Na `u.tech`. Geluid (zacht, -24 dB): Gebouw binnen: lampen zoemen zacht, ver weg een boor, voetstappen in een gang.

| Clip | Stem | Tekst |
|---|---|---|
| `g.techniek.stroom.1` | Jada (Noa) | Kun je die lamp in gang twee even vervangen? |
| `g.techniek.stroom.2` | Leerling (Thijmen én Ariël) | Staat er nog stroom op? |
| `g.techniek.stroom.3` | Jada (Noa) | Ja. Wacht even op de elektricien. Hij komt om tien uur. |
| `g.techniek.stroom.4` | Jada (Noa) | Eerst moet het spanningsloos zijn. |

- **Wat doe je nu?** **Je wacht op de elektricien.** ✔ · Je vervangt de lamp meteen. · Je pakt een nieuwe kabel.  
  Uitleg: Je werkt pas aan een lamp als de stroom eraf is. *(You only work on a lamp when the power is off.)*
- **Hoe laat komt de elektricien?** Om twee uur. · **Om tien uur.** ✔ · Om twaalf uur.  
  Uitleg: Jada zegt: hij komt om tien uur. *(Jada says: he comes at ten.)*

#### 6. Klopt de werkbon? · `g.techniek.werkbon`

Na `u.finish`. Geluid (zacht, -24 dB): Werkplaats: een radio zacht, iemand legt gereedschap neer, een ventilator.

| Clip | Stem | Tekst |
|---|---|---|
| `g.techniek.werkbon.1` | Henk (Daniel) | Klopt het aantal op de werkbon? |
| `g.techniek.werkbon.2` | Leerling (Thijmen én Ariël) | Nee. Ik heb acht kabels, geen twaalf. |
| `g.techniek.werkbon.3` | Henk (Daniel) | Oké, schrijf acht op. Ik bestel er vier bij. |
| `g.techniek.werkbon.4` | Henk (Daniel) | En zet je handtekening onderaan. |

- **Hoeveel kabels heb je?** Twaalf. · **Acht.** ✔ · Vier.  
  Uitleg: Er staan er twaalf op de werkbon, maar je hebt er acht. *(The work order says twelve, but you have eight.)*
- **Wat moet je nog doen?** Vier kabels bestellen. · De werkbon opnieuw lezen. · **Je handtekening zetten.** ✔  
  Uitleg: Henk bestelt de kabels; jij zet je handtekening. *(Henk orders the cables; you sign.)*

### Garage

#### 7. Een lekke band · `g.garage.band`

Na `u.garage`. Geluid (midden, -18 dB): Garage: een luchtsleutel ratelt kort, een compressor, een radio zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.garage.band.1` | Henk (Daniel) | Die blauwe auto op de hefbrug, die band is lek. |
| `g.garage.band.2` | Henk (Daniel) | Wissel jij hem even? De banden liggen achterin. |
| `g.garage.band.3` | Leerling (Thijmen én Ariël) | Oké. Hoeveel banden? |
| `g.garage.band.4` | Henk (Daniel) | Eén. De klant komt om vier uur. |

- **Wat moet je doen?** De olie wisselen. · **Een band wisselen.** ✔ · Een proefrit maken.  
  Uitleg: De band van de blauwe auto is lek. *(The tyre of the blue car is flat.)*
- **Hoe laat komt de klant?** **Om vier uur.** ✔ · Om één uur. · Om vijf uur.  
  Uitleg: Henk zegt: de klant komt om vier uur. *(Henk says: the customer comes at four.)*

#### 8. Eerst moet de klant akkoord zijn · `g.garage.klant`

Na `u.garage`. Geluid (zacht, -24 dB): Garage: een auto rijdt langzaam binnen, gereedschap op een kar, een deur.

| Clip | Stem | Tekst |
|---|---|---|
| `g.garage.klant.1` | Jada (Noa) | De remmen van deze auto zijn ook slecht. |
| `g.garage.klant.2` | Leerling (Thijmen én Ariël) | Doe ik die meteen? |
| `g.garage.klant.3` | Jada (Noa) | Nee, de klant moet eerst akkoord zijn met de kosten. |
| `g.garage.klant.4` | Jada (Noa) | Het is driehonderd euro. Vraag het even aan de chef. Hij belt de klant. |

- **Waarom wacht je?** De monteur is nog in de pauze. · Het onderdeel is er nog niet. · **De klant moet eerst akkoord zijn.** ✔  
  Uitleg: Extra werk doe je pas als de klant akkoord is. *(You only do extra work when the customer agrees.)*
- **Wat kosten de remmen?** Tweehonderd euro. · Dertig euro. · **Driehonderd euro.** ✔  
  Uitleg: Jada zegt: het is driehonderd euro. *(Jada says: it is three hundred euros.)*

#### 9. De proefrit ⚖️ · `g.garage.proefrit`

Na `u.garage`. Geluid (midden, -18 dB): Garage: een motor loopt stationair, een hefbrug zoemt, verderop een luchtsleutel.

| Clip | Stem | Tekst |
|---|---|---|
| `g.garage.proefrit.1` | Henk (Daniel) | Ik ben klaar met de accu. Maak jij even een proefrit? |
| `g.garage.proefrit.2` | Leerling (Thijmen én Ariël) | Ik heb nog geen rijbewijs. |
| `g.garage.proefrit.3` | Henk (Daniel) | O, oké. Dan doe ik het. |
| `g.garage.proefrit.4` | Henk (Daniel) | Pak jij de olie voor auto drie? |

- **Wie maakt de proefrit?** Jij maakt hem. · De klant maakt hem. · **Henk maakt hem.** ✔  
  Uitleg: Een proefrit op de weg maak je alleen met een rijbewijs. *(You only take a test drive on the road with a driving licence.)*
- **Voor welke auto is de olie?** **Auto drie.** ✔ · Auto twee. · Auto tien.  
  Uitleg: Henk zegt: de olie voor auto drie. *(Henk says: the oil for car three.)*

### Productie

#### 10. Storing aan de band ⚖️ · `g.productie.storing`

Na `u.factory`. Geluid (midden, -18 dB): Fabriekshal: machines draaien gelijkmatig, een alarm piept kort, een lopende band ratelt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.productie.storing.1` | Henk (Daniel) | De band staat stil. Er is een storing bij machine vier. |
| `g.productie.storing.2` | Henk (Daniel) | Niet zelf repareren, hè. Ik bel de monteur. |
| `g.productie.storing.3` | Leerling (Thijmen én Ariël) | Oké. Wat doe ik nu? |
| `g.productie.storing.4` | Henk (Daniel) | Pak even de producten in. Over twintig minuten draait hij weer. |

- **Wat doe je nu?** De machine repareren. · **Producten inpakken.** ✔ · De monteur bellen.  
  Uitleg: Een storing repareer je niet zelf: dat doet de monteur. *(You do not repair a breakdown yourself: the mechanic does that.)*
- **Bij welke machine is de storing?** Bij machine twee. · Bij machine tien. · **Bij machine vier.** ✔  
  Uitleg: Henk zegt: een storing bij machine vier. *(Henk says: a breakdown at machine four.)*

#### 11. Het etiket klopt niet · `g.productie.etiket`

Na `u.factory`. Geluid (zacht, -24 dB): Productiehal: een lopende band, een machine sist zacht, stemmen ver weg.

| Clip | Stem | Tekst |
|---|---|---|
| `g.productie.etiket.1` | Jada (Noa) | Kijk even. Dit etiket zit scheef. |
| `g.productie.etiket.2` | Bram (Thijmen) | Ja, en de doos is beschadigd. |
| `g.productie.etiket.3` | Jada (Noa) | Leg hem maar apart. Die keuren we af. |
| `g.productie.etiket.4` | Bram (Thijmen) | Oké. Dat is de derde vandaag, hè. |
| `g.productie.etiket.5` | Jada (Noa) | Ja. Ik zet het op de lijst. |

- **Wat doen ze met de doos?** **Ze leggen hem apart.** ✔ · Ze sturen hem naar de klant. · Ze pakken hem opnieuw in.  
  Uitleg: Een beschadigd product leg je apart en keur je af. *(You put a damaged product aside and reject it.)*
- **Hoeveel slechte dozen zijn er vandaag?** Twee. · **Drie.** ✔ · Vier.  
  Uitleg: Bram zegt: dat is de derde vandaag. *(Bram says: that is the third one today.)*

#### 12. Je dienst aan band twee · `g.productie.dienst`

Na `u.factory`. Geluid (midden, -18 dB): Fabriekshal: machines draaien, af en toe sist een pers.

| Clip | Stem | Tekst |
|---|---|---|
| `g.productie.dienst.1` | Henk (Daniel) | Goedemiddag. Jij staat vandaag aan band twee. |
| `g.productie.dienst.2` | Henk (Daniel) | De pauze is om kwart over zes. Die duurt een half uur. |
| `g.productie.dienst.3` | Leerling (Thijmen én Ariël) | Oké. En hoe laat ben ik klaar? |
| `g.productie.dienst.4` | Henk (Daniel) | Om tien uur. Dan meld je je af bij mij. |

- **Hoe laat is de pauze?** Om kwart voor zes. · Om half zeven. · **Om kwart over zes.** ✔  
  Uitleg: Henk zegt: de pauze is om kwart over zes. *(Henk says: the break is at quarter past six.)*
- **Wat doe je om tien uur?** **Je meldt je af bij Henk.** ✔ · Je gaat naar band twee. · Je begint met je pauze.  
  Uitleg: Om tien uur ben je klaar en meld je je af. *(At ten you are done and you sign off.)*

### Logistiek

#### 13. De heftruck komt eraan ⚖️ · `g.logistiek.heftruck`

Na `u.warehouse`. Geluid (midden, -18 dB): Magazijn: een heftruck piept achteruit, ver weg pallets die neergezet worden, een scanner piept.

| Clip | Stem | Tekst |
|---|---|---|
| `g.logistiek.heftruck.1` | Jada (Noa) | Pas op, de heftruck komt eraan. Even stoppen. |
| `g.logistiek.heftruck.2` | Jada (Noa) | Oké, loop maar. Pallet twaalf moet naar rechts, bij de stelling. |
| `g.logistiek.heftruck.3` | Leerling (Thijmen én Ariël) | Rechts? Bij stelling vier? |
| `g.logistiek.heftruck.4` | Jada (Noa) | Ja. En til met je benen. |

- **Waar moet pallet twaalf heen?** Naar links, bij de deur. · **Naar rechts, bij de stelling.** ✔ · Naar boven, bij de scanner.  
  Uitleg: Jada zegt: naar rechts, bij stelling vier. *(Jada says: to the right, by rack four.)*
- **Wat doe je als de heftruck komt?** Je loopt snel door. · Je roept naar hem. · **Je stopt even.** ✔  
  Uitleg: Je wacht tot de heftruck weg is; dan loop je verder. *(You wait until the forklift has gone; then you walk on.)*

#### 14. Waar is de scanner? · `g.logistiek.scanner`

Na `u.warehouse`. Geluid (zacht, -24 dB): Magazijn: een roldeur gaat open, een kar rolt voorbij, scanners piepen zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.logistiek.scanner.1` | Bram (Thijmen) | Hé Jada, waar is de scanner? Ik heb hem nodig. |
| `g.logistiek.scanner.2` | Jada (Noa) | Die ligt op de kar, bij gang drie. |
| `g.logistiek.scanner.3` | Bram (Thijmen) | Oké. Hoeveel dozen moeten er nog weg? |
| `g.logistiek.scanner.4` | Jada (Noa) | Nog veertig. De vrachtwagen komt om twee uur. |

- **Waar ligt de scanner?** Op de pallet, bij gang twee. · **Op de kar, bij gang drie.** ✔ · In de stelling, boven.  
  Uitleg: Jada zegt: op de kar, bij gang drie. *(Jada says: on the trolley, by aisle three.)*
- **Hoe laat komt de vrachtwagen?** Om twaalf uur. · Om drie uur. · **Om twee uur.** ✔  
  Uitleg: Jada zegt: de vrachtwagen komt om twee uur. *(Jada says: the lorry comes at two.)*

#### 15. Een extra dienst · `g.logistiek.extra`

Na `u.warehouse`. Geluid (zacht, -24 dB): Magazijn: heftrucks ver weg, een kar rolt voorbij.

| Clip | Stem | Tekst |
|---|---|---|
| `g.logistiek.extra.1` | Henk (Daniel) | Hé, kun je zaterdag een extra dienst draaien? |
| `g.logistiek.extra.2` | Leerling (Thijmen én Ariël) | Hoe laat? |
| `g.logistiek.extra.3` | Henk (Daniel) | Van zes tot twee. Het is erg druk, hè. |
| `g.logistiek.extra.4` | Leerling (Thijmen én Ariël) | Oké, dat is goed. |
| `g.logistiek.extra.5` | Henk (Daniel) | Top. Ik zet het in de app. |

- **Wanneer is de extra dienst?** **Zaterdag van zes tot twee.** ✔ · Zondag van zes tot twee. · Zaterdag van twee tot zes.  
  Uitleg: Henk zegt: zaterdag, van zes tot twee. *(Henk says: Saturday, from six to two.)*
- **Waar staat de dienst straks?** Op de werkbon. · **In de app.** ✔ · In de mail.  
  Uitleg: Henk zet de extra dienst in de app. *(Henk puts the extra shift in the app.)*

### Tuinbouw

#### 16. Kas drie is bespoten ⚖️ · `g.tuinbouw.bespoten`

Na `u.kas`. Geluid (zacht, -24 dB): Kas: ventilatoren zoemen, water druppelt, ver weg rolt een plukkar.

| Clip | Stem | Tekst |
|---|---|---|
| `g.tuinbouw.bespoten.1` | Henk (Daniel) | Niet in kas drie, hè. Die is net bespoten. |
| `g.tuinbouw.bespoten.2` | Leerling (Thijmen én Ariël) | Oké. Wanneer mag ik erin? |
| `g.tuinbouw.bespoten.3` | Henk (Daniel) | Morgen pas. Vandaag werk je in kas vijf. |
| `g.tuinbouw.bespoten.4` | Henk (Daniel) | Begin maar bij rij acht. |

- **Waar werk je vandaag?** In kas drie. · In kas acht. · **In kas vijf.** ✔  
  Uitleg: Kas drie is bespoten, dus je werkt in kas vijf. *(Greenhouse three has been sprayed, so you work in greenhouse five.)*
- **Waarom mag je niet in kas drie?** **Hij is net bespoten.** ✔ · Hij is te warm. · Er is geen werk.  
  Uitleg: In een kas die net bespoten is, mag je nog niet werken. *(You may not work yet in a greenhouse that has just been sprayed.)*

#### 17. Hoeveel rijen? · `g.tuinbouw.oogst`

Na `u.kas`. Geluid (zacht, -24 dB): Kas: ventilatoren, plastic kratten die op elkaar gezet worden, een radio heel zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.tuinbouw.oogst.1` | Amina (Ariël) | Hoeveel rijen heb je gedaan, Bram? |
| `g.tuinbouw.oogst.2` | Bram (Thijmen) | Vier. Nog twee te gaan. |
| `g.tuinbouw.oogst.3` | Amina (Ariël) | Goed. Je krat is vol. Zet hem bij de plukkar. |
| `g.tuinbouw.oogst.4` | Bram (Thijmen) | Oké. Om half tien is de pauze, toch? |
| `g.tuinbouw.oogst.5` | Amina (Ariël) | Ja, een kwartier. |

- **Hoeveel rijen moet Bram nog doen?** Vier. · **Twee.** ✔ · Zes.  
  Uitleg: Bram heeft er vier gedaan; er zijn er nog twee. *(Bram has done four; two are left.)*
- **Hoe lang duurt de pauze?** Een half uur. · Tien minuten. · **Een kwartier.** ✔  
  Uitleg: Amina zegt: een kwartier, dat is vijftien minuten. *(Amina says: a quarter of an hour, that is fifteen minutes.)*

#### 18. Warm in de kas ⚖️ · `g.tuinbouw.hitte`

Na `u.kas`. Geluid (midden, -18 dB): Kas: ventilatoren zoemen, sproeiers sissen kort, vogels buiten.

| Clip | Stem | Tekst |
|---|---|---|
| `g.tuinbouw.hitte.1` | Henk (Daniel) | Het is vandaag dertig graden in de kas. |
| `g.tuinbouw.hitte.2` | Henk (Daniel) | Drink elk uur water. Ook als je geen dorst hebt. |
| `g.tuinbouw.hitte.3` | Leerling (Thijmen én Ariël) | Oké. Mag ik ook even naar buiten? |
| `g.tuinbouw.hitte.4` | Henk (Daniel) | Ja, om elf uur. Tien minuten. |

- **Wat moet je elk uur doen?** Naar buiten gaan. · **Water drinken.** ✔ · Een krat halen.  
  Uitleg: Bij hitte drink je elk uur water, ook zonder dorst. *(In the heat you drink water every hour, even without thirst.)*
- **Hoe laat mag je naar buiten?** **Om elf uur.** ✔ · Om tien uur. · Om twaalf uur.  
  Uitleg: Henk zegt: om elf uur, tien minuten. *(Henk says: at eleven, for ten minutes.)*

### Zorg

#### 19. Mevrouw is gevallen ⚖️ · `g.zorg.gevallen`

Na `u.care`. Geluid (zacht, -24 dB): Zorginstelling: een gang, ergens een tv, een rolstoel rijdt voorbij, een bel van een cliënt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.zorg.gevallen.1` | Jada (Noa) | Mevrouw in kamer twaalf is gevallen. |
| `g.zorg.gevallen.2` | Leerling (Thijmen én Ariël) | O nee. Is ze gewond? |
| `g.zorg.gevallen.3` | Jada (Noa) | Ik weet het niet. Til haar niet op, hè. |
| `g.zorg.gevallen.4` | Jada (Noa) | Ik haal de verpleegkundige. Blijf jij even bij haar? |

- **Wat doe jij?** Je tilt mevrouw op. · **Je blijft bij mevrouw.** ✔ · Je belt de dokter.  
  Uitleg: Is een cliënt gevallen, dan til je haar niet op. *(If a client has fallen, you do not lift her up.)*
- **In welke kamer is mevrouw?** In kamer elf. · In kamer twintig. · **In kamer twaalf.** ✔  
  Uitleg: Jada zegt: kamer twaalf. *(Jada says: room twelve.)*

#### 20. De pillen ⚖️ · `g.zorg.pillen`

Na `u.care`. Geluid (zacht, -24 dB): Zorg: een gang, een deur gaat zacht dicht, een karretje met bekers rammelt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.zorg.pillen.1` | Jada (Noa) | Het is negen uur. Tijd voor de pillen. |
| `g.zorg.pillen.2` | Jada (Noa) | Kun je meneer in kamer vier zijn pillen geven? |
| `g.zorg.pillen.3` | Leerling (Thijmen én Ariël) | Nee, dat mag ik niet. Ik haal de verpleegkundige. |
| `g.zorg.pillen.4` | Jada (Noa) | O ja, goed. Ze is in kamer zeven. |

- **Waarom geef je de pillen niet?** Meneer slaapt nog. · **Dat mag je niet doen.** ✔ · De pillen zijn op.  
  Uitleg: Pillen geven mag je alleen als dat jouw taak is. *(You may only give pills when that is your task.)*
- **Waar is de verpleegkundige?** **In kamer zeven.** ✔ · In kamer vier. · In de keuken.  
  Uitleg: Jada zegt: ze is in kamer zeven. *(Jada says: she is in room seven.)*

#### 21. De ochtend · `g.zorg.ochtend`

Na `u.care`. Geluid (zacht, -24 dB): Zorg, vroeg in de ochtend: een kraan loopt, zacht gepraat op de gang.

| Clip | Stem | Tekst |
|---|---|---|
| `g.zorg.ochtend.1` | Jada (Noa) | Goedemorgen. Jij helpt vandaag in kamer drie en vijf. |
| `g.zorg.ochtend.2` | Jada (Noa) | Eerst wassen en aankleden. Om half negen is het eten. |
| `g.zorg.ochtend.3` | Leerling (Thijmen én Ariël) | Oké. Meneer in kamer vijf heeft een rolstoel, hè? |
| `g.zorg.ochtend.4` | Jada (Noa) | Ja. Bel mij als je hulp nodig hebt. |

- **Hoe laat is het eten?** Om acht uur. · **Om half negen.** ✔ · Om half tien.  
  Uitleg: Jada zegt: om half negen is het eten. *(Jada says: breakfast is at half past eight.)*
- **Wat doe je eerst?** **Wassen en aankleden.** ✔ · Het eten brengen. · De rolstoel halen.  
  Uitleg: Eerst wassen en aankleden, daarna het eten. *(First washing and dressing, then breakfast.)*

### Horeca

#### 22. Een allergie ⚖️ · `g.horeca.allergie`

Na `u.horeca`. Geluid (midden, -18 dB): Restaurantkeuken: pannen, de afzuiging zoemt, borden worden neergezet.

| Clip | Stem | Tekst |
|---|---|---|
| `g.horeca.allergie.1` | Jada (Noa) | Tafel zes. Een gast heeft een allergie voor noten. |
| `g.horeca.allergie.2` | Leerling (Thijmen én Ariël) | Oké. Zitten er noten in de soep? |
| `g.horeca.allergie.3` | Jada (Noa) | Ik weet het niet. Vraag het even aan de chef. |
| `g.horeca.allergie.4` | Jada (Noa) | En schrijf het op de bestelling. |

- **Waar heeft de gast een allergie voor?** Voor vlees. · **Voor noten.** ✔ · Voor melk.  
  Uitleg: De gast aan tafel zes heeft een allergie voor noten. *(The guest at table six is allergic to nuts.)*
- **Aan wie vraag je het?** De gast. · De baas. · **De chef.** ✔  
  Uitleg: Bij een allergie vraag je het altijd aan de chef. *(With an allergy you always ask the chef.)*

#### 23. In de koelcel ⚖️ · `g.horeca.koelcel`

Na `u.horeca`. Geluid (zacht, -24 dB): Keuken: de koelcel zoemt, een mes op een plank, de afzuiging.

| Clip | Stem | Tekst |
|---|---|---|
| `g.horeca.koelcel.1` | Henk (Daniel) | Zet het vlees even in de koelcel. |
| `g.horeca.koelcel.2` | Leerling (Thijmen én Ariël) | Oké. Op welke plank? |
| `g.horeca.koelcel.3` | Henk (Daniel) | Onderaan. En schrijf de datum erop. |
| `g.horeca.koelcel.4` | Henk (Daniel) | Daarna snijd je de uien. Om vijf uur komen de eerste gasten. |

- **Wat schrijf je op het vlees?** **De datum.** ✔ · De prijs. · Je naam.  
  Uitleg: Op eten in de koelcel staat altijd de datum. *(Food in the cold room always has the date on it.)*
- **Hoe laat komen de eerste gasten?** Om vier uur. · **Om vijf uur.** ✔ · Om zes uur.  
  Uitleg: Henk zegt: om vijf uur komen de eerste gasten. *(Henk says: the first guests come at five.)*

#### 24. De rekening · `g.horeca.rekening`

Na `u.horeca`. Geluid (midden, -18 dB): Restaurant: gasten praten zacht, bestek tikt op borden, een koffiemachine.

| Clip | Stem | Tekst |
|---|---|---|
| `g.horeca.rekening.1` | Bram (Thijmen) | Jada, tafel acht wil de rekening. |
| `g.horeca.rekening.2` | Jada (Noa) | Oké, ik kom eraan. Ruim jij tafel twee even af? |
| `g.horeca.rekening.3` | Bram (Thijmen) | Ja. De fooi gaat in de pot, hè? |
| `g.horeca.rekening.4` | Jada (Noa) | Ja, achter de bar. Die delen we op vrijdag. |

- **Wie wil de rekening?** Tafel twee. · Tafel tien. · **Tafel acht.** ✔  
  Uitleg: Tafel acht wil de rekening; tafel twee ruimt Bram af. *(Table eight wants the bill; Bram clears table two.)*
- **Waar gaat de fooi heen?** **In de pot achter de bar.** ✔ · In de kassa bij de deur. · In de zak van Bram.  
  Uitleg: De fooi gaat in de pot; op vrijdag delen ze hem. *(The tips go in the jar; they share them on Friday.)*

### Schoonmaak

#### 25. De vloer is glad ⚖️ · `g.schoonmaak.glad`

Na `u.clean`. Geluid (zacht, -24 dB): Kantoorgang: een stofzuiger in een andere kamer, een deur, ver weg een lift.

| Clip | Stem | Tekst |
|---|---|---|
| `g.schoonmaak.glad.1` | Jada (Noa) | Ben je klaar met de gang? Zet het bordje neer. |
| `g.schoonmaak.glad.2` | Jada (Noa) | De vloer is nog glad. Een half uur ongeveer. |
| `g.schoonmaak.glad.3` | Leerling (Thijmen én Ariël) | Oké. Waar staat het bordje? |
| `g.schoonmaak.glad.4` | Jada (Noa) | Bij de emmers, in kast twee. |

- **Wat doe je eerst?** Je leegt de prullenbak. · Je haalt een nieuwe emmer. · **Je zet het bordje neer.** ✔  
  Uitleg: Bij een natte vloer zet je het bordje neer. *(With a wet floor you put the sign down.)*
- **Waar staat het bordje?** **In kast twee.** ✔ · In kast drie. · Op de wc.  
  Uitleg: Jada zegt: bij de emmers, in kast twee. *(Jada says: by the buckets, in cupboard two.)*

#### 26. Niet mengen ⚖️ · `g.schoonmaak.mengen`

Na `u.clean`. Geluid (zacht, -24 dB): Toiletruimte: een kraan loopt, een emmer vult zich, galm van tegels.

| Clip | Stem | Tekst |
|---|---|---|
| `g.schoonmaak.mengen.1` | Henk (Daniel) | Gebruik voor de wc’s alleen het blauwe middel. |
| `g.schoonmaak.mengen.2` | Henk (Daniel) | Meng het nooit met een ander middel. Dan krijg je giftige damp. |
| `g.schoonmaak.mengen.3` | Leerling (Thijmen én Ariël) | Oké. Hoeveel doe ik in de emmer? |
| `g.schoonmaak.mengen.4` | Henk (Daniel) | Een half kopje op tien liter water. |

- **Welk middel gebruik je voor de wc’s?** Het groene middel. · **Het blauwe middel.** ✔ · Twee middelen samen.  
  Uitleg: Henk zegt: alleen het blauwe middel. *(Henk says: only the blue product.)*
- **Waarom meng je de middelen niet?** Dan is het te duur. · Dan ruikt het niet. · **Dan krijg je giftige damp.** ✔  
  Uitleg: Schoonmaakmiddelen mengen kan gevaarlijke damp geven. *(Mixing cleaning products can give off dangerous fumes.)*

#### 27. Bijna klaar · `g.schoonmaak.klaar`

Na `u.finish`. Geluid (zacht, -24 dB): Kantoor in de avond: stil, de airco zoemt, een stofzuiger ver weg.

| Clip | Stem | Tekst |
|---|---|---|
| `g.schoonmaak.klaar.1` | Jada (Noa) | Ben je klaar met de wc’s? |
| `g.schoonmaak.klaar.2` | Leerling (Thijmen én Ariël) | Bijna, nog twee. |
| `g.schoonmaak.klaar.3` | Jada (Noa) | Oké. Daarna stofzuigen in kamer tien en elf. |
| `g.schoonmaak.klaar.4` | Jada (Noa) | Om negen uur gaat alles op slot. Meld je dan even af. |

- **Hoeveel wc’s moet je nog doen?** **Twee.** ✔ · Tien. · Elf.  
  Uitleg: Je zegt: bijna, nog twee. *(You say: almost, two more.)*
- **Wat gebeurt er om negen uur?** De pauze begint. · **Alles gaat op slot.** ✔ · Je begint in kamer tien.  
  Uitleg: Om negen uur gaat alles op slot; dan meld je je af. *(At nine everything is locked; then you sign off.)*

### Winkel

#### 28. Over de datum ⚖️ · `g.winkel.datum`

Na `u.shop`. Geluid (zacht, -24 dB): Supermarkt: koelvakken zoemen, een winkelwagen rolt voorbij, mensen praten zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.winkel.datum.1` | Henk (Daniel) | Kijk even naar de producten in gang drie. |
| `g.winkel.datum.2` | Henk (Daniel) | Is een product over de datum? Dan haal je het weg. |
| `g.winkel.datum.3` | Leerling (Thijmen én Ariël) | Oké. Waar laat ik die producten? |
| `g.winkel.datum.4` | Henk (Daniel) | In de bak achterin. Niet terug in het schap. |

- **Wat doe je met een product over de datum?** Je zet het achteraan in het schap. · **Je doet het in de bak achterin.** ✔ · Je zet het bij de kassa.  
  Uitleg: Een product over de datum haal je uit het schap. *(You take a product past its date off the shelf.)*
- **In welke gang zijn de producten?** **In gang drie.** ✔ · In gang twee. · In gang tien.  
  Uitleg: Henk zegt: de producten in gang drie. *(Henk says: the products in aisle three.)*

#### 29. Een klant wil rijst · `g.winkel.klant`

Na `u.shop`. Geluid (zacht, -24 dB): Supermarkt: een scanner piept bij de kassa, een winkelwagen, mensen praten zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.winkel.klant.1` | Jada (Noa) | Die klant wil rijst. Weet jij waar die ligt? |
| `g.winkel.klant.2` | Leerling (Thijmen én Ariël) | Nee, dat weet ik niet zeker. |
| `g.winkel.klant.3` | Jada (Noa) | In gang vier, onderaan. |
| `g.winkel.klant.4` | Jada (Noa) | Loop even met de klant mee. Dat vinden klanten fijn. |

- **Waar ligt de rijst?** In gang vijf, achteraan. · Bij de kassa, achterin. · **In gang vier, onderaan.** ✔  
  Uitleg: Jada zegt: in gang vier, onderaan. *(Jada says: in aisle four, at the bottom.)*
- **Wat doe je met de klant?** **Je loopt met de klant mee.** ✔ · Je zegt: in gang vier. · Je belt de chef even.  
  Uitleg: Jada zegt: loop even met de klant mee. *(Jada says: walk along with the customer.)*

#### 30. Op de kassa ⚖️ · `g.winkel.kassa`

Na `u.shop`. Geluid (midden, -18 dB): Supermarkt bij de kassa: scanners piepen, een lade met geld gaat open, een kar.

| Clip | Stem | Tekst |
|---|---|---|
| `g.winkel.kassa.1` | Henk (Daniel) | Jij zit vandaag op kassa twee, tot drie uur. |
| `g.winkel.kassa.2` | Henk (Daniel) | Wil iemand alcohol? Vraag dan even om een ID. |
| `g.winkel.kassa.3` | Henk (Daniel) | Onder de achttien mag dat niet. |
| `g.winkel.kassa.4` | Leerling (Thijmen én Ariël) | Oké. En mijn pauze? |
| `g.winkel.kassa.5` | Henk (Daniel) | Om half één. Dan zit Jada op jouw kassa. |

- **Wat doe je als iemand alcohol wil?** Je zegt: dat kan niet. · **Je vraagt om een ID.** ✔ · Je belt eerst de chef.  
  Uitleg: Henk zegt: onder de achttien mag dat niet. *(Henk says: under eighteen that is not allowed.)*
- **Hoe laat is je pauze?** Om half twee. · Om drie uur. · **Om half één.** ✔  
  Uitleg: Henk zegt: je pauze is om half één. *(Henk says: your break is at half past twelve.)*

### Groen

#### 31. Met de bosmaaier ⚖️ · `g.groen.bosmaaier`

Na `u.mowing`. Geluid (midden, -18 dB): Park buiten: wind in de bomen, vogels, ver weg een grasmaaier en een auto.

| Clip | Stem | Tekst |
|---|---|---|
| `g.groen.bosmaaier.1` | Henk (Daniel) | Vandaag maai jij het gras langs het pad. |
| `g.groen.bosmaaier.2` | Henk (Daniel) | Eerst je gelaatsscherm op. En je gehoorbescherming. |
| `g.groen.bosmaaier.3` | Leerling (Thijmen én Ariël) | Oké. En als er iemand komt? |
| `g.groen.bosmaaier.4` | Henk (Daniel) | Dan stop je de bosmaaier. Pas op voor stenen. |

- **Wat doe je als er iemand komt?** **Je stopt de bosmaaier.** ✔ · Je gaat snel verder. · Je roept naar hem.  
  Uitleg: De bosmaaier kan stenen wegschieten: dat is gevaarlijk voor iemand dichtbij. *(The brush cutter can throw stones: that is dangerous for someone nearby.)*
- **Waar maai je vandaag?** Bij de heg. · **Langs het pad.** ✔ · Langs de weg.  
  Uitleg: Henk zegt: het gras langs het pad. *(Henk says: the grass along the path.)*

#### 32. Langs de weg ⚖️ · `g.groen.weg`

Na `u.planting`. Geluid (midden, -18 dB): Langs een drukke weg: auto’s rijden voorbij, een fietsbel, een bus die remt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.groen.weg.1` | Jada (Noa) | We werken vandaag langs de weg. Trek je hesje aan. |
| `g.groen.weg.2` | Leerling (Thijmen én Ariël) | Oké. Waar zet ik de pionnen? |
| `g.groen.weg.3` | Jada (Noa) | Achter de bus. Pas daarna beginnen we. |
| `g.groen.weg.4` | Jada (Noa) | En kijk goed uit voor de fietsers. |

- **Wat trek je aan?** Je regenpak. · Je laarzen. · **Je hesje.** ✔  
  Uitleg: Langs de weg draag je altijd je hesje. *(By the road you always wear your vest.)*
- **Waar zet je de pionnen?** **Achter de bus.** ✔ · Op de stoep. · In de berm.  
  Uitleg: Jada zegt: achter de bus. *(Jada says: behind the van.)*

#### 33. De heg bij de school · `g.groen.heg`

Na `u.mowing`. Geluid (zacht, -24 dB): Bij een school: kinderen spelen ver weg, een heggenschaar zoemt kort, vogels.

| Clip | Stem | Tekst |
|---|---|---|
| `g.groen.heg.1` | Henk (Daniel) | Bram, knip jij vandaag de heg bij de school? |
| `g.groen.heg.2` | Bram (Thijmen) | Ja. Hoe hoog moet hij blijven? |
| `g.groen.heg.3` | Henk (Daniel) | Tot het touw. Leg eerst het zeil eronder. |
| `g.groen.heg.4` | Bram (Thijmen) | Oké. En het snoeiafval? |
| `g.groen.heg.5` | Henk (Daniel) | Dat breng je met de kruiwagen naar de aanhanger. |

- **Wat moet Bram eerst onder de heg leggen?** De hark. · **Het zeil.** ✔ · Een krat.  
  Uitleg: Henk zegt: leg eerst het zeil eronder. *(Henk says: first put the tarp under it.)*
- **Waar gaat het snoeiafval naartoe?** Naar de school. · In de container. · **Naar de aanhanger.** ✔  
  Uitleg: Het snoeiafval gaat met de kruiwagen naar de aanhanger. *(The green waste goes to the trailer in the wheelbarrow.)*

### Facilitair

#### 34. Een bezoeker aan de balie · `g.facilitair.bezoek`

Na `u.frontdesk`. Geluid (zacht, -24 dB): Hal van een kantoor: een deur die open en dicht schuift, een telefoon, zachte stemmen.

| Clip | Stem | Tekst |
|---|---|---|
| `g.facilitair.bezoek.1` | Henk (Daniel) | Goedemorgen. Ik heb om tien uur een afspraak met mevrouw Jansen. |
| `g.facilitair.bezoek.2` | Leerling (Thijmen én Ariël) | Een moment. Ik bel haar even. |
| `g.facilitair.bezoek.3` | Henk (Daniel) | Moet ik hier mijn naam schrijven? |
| `g.facilitair.bezoek.4` | Leerling (Thijmen én Ariël) | Ja, graag. Hier is uw bezoekerspasje. |
| `g.facilitair.bezoek.5` | Henk (Daniel) | Goed. Dan wacht ik even. |

- **Hoe laat is de afspraak?** **Om tien uur.** ✔ · Om elf uur. · Om twaalf uur.  
  Uitleg: De bezoeker zegt: om tien uur. *(The visitor says: at ten.)*
- **Wat geef je de bezoeker?** Een kopje koffie. · **Een bezoekerspasje.** ✔ · Een plattegrond.  
  Uitleg: Elke bezoeker moet een bezoekerspasje hebben. *(Every visitor must have a visitor pass.)*

#### 35. Een lekkage in de gang ⚖️ · `g.facilitair.lekkage`

Na `u.maintenance`. Geluid (zacht, -24 dB): Gang van een kantoor: water druppelt in een emmer, een lift gaat open, voetstappen.

| Clip | Stem | Tekst |
|---|---|---|
| `g.facilitair.lekkage.1` | Jada (Noa) | Er is een lekkage in de gang, bij de lift. |
| `g.facilitair.lekkage.2` | Leerling (Thijmen én Ariël) | Oké. Ik zet er een emmer onder. |
| `g.facilitair.lekkage.3` | Jada (Noa) | Goed. En maak een melding. De vloer is nat. |
| `g.facilitair.lekkage.4` | Jada (Noa) | Zet er ook een geel bord bij. Dan valt er niemand. |

- **Waar is de lekkage?** In de keuken. · In de lift. · **In de gang.** ✔  
  Uitleg: Jada zegt: in de gang, bij de lift. *(Jada says: in the corridor, by the lift.)*
- **Wat moet je ook doen?** **Een melding maken.** ✔ · De lift stoppen. · De monteur bellen.  
  Uitleg: Je maakt een melding en zet een bord bij de natte vloer. *(You report it and put a sign by the wet floor.)*

#### 36. Jij sluit vandaag af ⚖️ · `g.facilitair.afsluiten`

Na `u.maintenance`. Geluid (zacht, -24 dB): Leeg kantoor in de avond: een printer zoemt nog, een sleutelbos rinkelt, een deur valt dicht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.facilitair.afsluiten.1` | Henk (Daniel) | Jij sluit vandaag af. Loop eerst de laatste ronde. |
| `g.facilitair.afsluiten.2` | Henk (Daniel) | Kijk of alle ramen dicht zijn. |
| `g.facilitair.afsluiten.3` | Leerling (Thijmen én Ariël) | Oké. En de alarmcode? |
| `g.facilitair.afsluiten.4` | Henk (Daniel) | Die krijg je van mij. Geef hem nooit aan iemand anders. |

- **Wat doe je eerst?** Het alarm aanzetten. · **De laatste ronde lopen.** ✔ · De sleutelbos halen.  
  Uitleg: Henk zegt: loop eerst de laatste ronde. *(Henk says: first walk the last round.)*
- **Aan wie geef je de alarmcode?** Aan de bezoeker. · Aan een collega. · **Aan niemand.** ✔  
  Uitleg: Geef de alarmcode aan niemand. *(Give the alarm code to nobody.)*

### Beveiliging

#### 37. Iemand bij het hek ⚖️ · `g.beveiliging.hek`

Na `u.guarding`. Geluid (midden, -18 dB): Bedrijfsterrein in de nacht: wind, een hek dat tikt, ver weg een auto.

| Clip | Stem | Tekst |
|---|---|---|
| `g.beveiliging.hek.1` | Henk (Daniel) | Op camera drie zie ik iemand bij het hek. |
| `g.beveiliging.hek.2` | Henk (Daniel) | Loop jij er even heen? Neem je zaklamp mee. |
| `g.beveiliging.hek.3` | Leerling (Thijmen én Ariël) | Oké. En als er iemand binnen is? |
| `g.beveiliging.hek.4` | Henk (Daniel) | Dan ga je niet alleen naar binnen. Bel mij met de portofoon. |

- **Waar ziet Henk iemand?** Bij de ingang. · **Bij het hek.** ✔ · Bij de slagboom.  
  Uitleg: Henk ziet iemand op camera drie, bij het hek. *(Henk sees someone on camera three, by the fence.)*
- **Wat doe je als er iemand binnen is?** Je gaat alleen naar binnen. · Je wacht bij de slagboom. · **Je belt Henk met de portofoon.** ✔  
  Uitleg: Alleen naar binnen gaan is te gevaarlijk. *(Going in alone is too dangerous.)*

#### 38. Zonder pas · `g.beveiliging.pas`

Na `u.guarding`. Geluid (zacht, -24 dB): Hal van een bedrijf: een draaihek klikt, een deur schuift open, zachte stemmen.

| Clip | Stem | Tekst |
|---|---|---|
| `g.beveiliging.pas.1` | Jada (Noa) | Goedemorgen. Ik ben mijn pas vergeten. |
| `g.beveiliging.pas.2` | Leerling (Thijmen én Ariël) | Mag ik uw legitimatie zien? |
| `g.beveiliging.pas.3` | Jada (Noa) | Ja, hier. Ik werk op de tweede verdieping. |
| `g.beveiliging.pas.4` | Leerling (Thijmen én Ariël) | Een moment. Ik bel uw afdeling even. |
| `g.beveiliging.pas.5` | Jada (Noa) | Goed. Dan wacht ik hier. |

- **Wat is de vrouw vergeten?** **Haar pas.** ✔ · Haar tas. · Haar jas.  
  Uitleg: Ze zegt: ik ben mijn pas vergeten. *(She says: I forgot my card.)*
- **Wat vraag je eerst?** Haar naam en afdeling. · Haar telefoonnummer. · **Haar legitimatie.** ✔  
  Uitleg: Zonder pas vraag je om legitimatie. *(Without a card you ask for ID.)*

#### 39. Het poortje piept ⚖️ · `g.beveiliging.winkel`

Na `u.incidents`. Geluid (midden, -18 dB): Supermarkt bij de uitgang: een poortje piept, karren rijden, stemmen.

| Clip | Stem | Tekst |
|---|---|---|
| `g.beveiliging.winkel.1` | Henk (Daniel) | Het poortje piept. Die man loopt snel naar buiten. |
| `g.beveiliging.winkel.2` | Leerling (Thijmen én Ariël) | Mag ik in zijn tas kijken? |
| `g.beveiliging.winkel.3` | Henk (Daniel) | Nee, dat mag niet. Vraag hem rustig om terug te komen. |
| `g.beveiliging.winkel.4` | Henk (Daniel) | Ik bel de politie. |

- **Mag je in zijn tas kijken?** Ja, dat mag altijd. · **Nee, dat mag niet.** ✔ · Ja, als hij snel loopt.  
  Uitleg: In een tas kijken doet de politie. *(Looking in a bag is for the police.)*
- **Wie belt de politie?** **Henk.** ✔ · De man. · Jij.  
  Uitleg: Henk zegt: ik bel de politie. *(Henk says: I will call the police.)*

### Voedingsindustrie

#### 40. Door de hygiënesluis ⚖️ · `g.voeding.sluis`

Na `u.foodhygiene`. Geluid (zacht, -24 dB): Een hygiënesluis: water stroomt, een laarzenwasser borstelt, een deur piept.

| Clip | Stem | Tekst |
|---|---|---|
| `g.voeding.sluis.1` | Jada (Noa) | Eerst je haarnetje en je baardnetje op. |
| `g.voeding.sluis.2` | Leerling (Thijmen én Ariël) | Oké. Mag mijn horloge om? |
| `g.voeding.sluis.3` | Jada (Noa) | Nee, alle sieraden gaan af. |
| `g.voeding.sluis.4` | Jada (Noa) | Was dan je handen en loop door de laarzenwasser. |

- **Mag je horloge om?** Ja, onder de jas. · Ja, als het schoon is. · **Nee, het gaat af.** ✔  
  Uitleg: Alle sieraden gaan af, ook je horloge. *(All jewellery comes off, your watch too.)*
- **Wat doe je na het handen wassen?** **Door de laarzenwasser lopen.** ✔ · Naar de koelcel lopen. · Naar de kantine gaan.  
  Uitleg: Jada zegt: was je handen en loop door de laarzenwasser. *(Jada says: wash your hands and walk through the boot washer.)*

#### 41. De koelcel piept ⚖️ · `g.voeding.koelcel`

Na `u.foodhygiene`. Geluid (zacht, -24 dB): Een gang bij de koelcel: een koelmachine zoemt, een alarm piept, een deur valt dicht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.voeding.koelcel.1` | Henk (Daniel) | Hoor je dat? De koelcel piept. |
| `g.voeding.koelcel.2` | Leerling (Thijmen én Ariël) | Ja. De deur staat nog open. |
| `g.voeding.koelcel.3` | Henk (Daniel) | Doe hem snel dicht. Wat is de temperatuur? |
| `g.voeding.koelcel.4` | Leerling (Thijmen én Ariël) | Tien graden. |
| `g.voeding.koelcel.5` | Henk (Daniel) | Dat is te warm. Schrijf het op de lijst en bel de ploegleider. |

- **Waarom piept de koelcel?** Het licht is uit. · **De deur staat open.** ✔ · Hij is te koud.  
  Uitleg: De deur van de koelcel stond nog open. *(The door of the cold room was still open.)*
- **Wie bel je?** **De ploegleider.** ✔ · De monteur. · De chauffeur.  
  Uitleg: Henk zegt: bel de ploegleider. *(Henk says: call the shift leader.)*

#### 42. De verkeerde datum · `g.voeding.etiket`

Na `u.foodline`. Geluid (zacht, -24 dB): Een inpakhal: een printer ratelt, een sealmachine sist, een band loopt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.voeding.etiket.1` | Jada (Noa) | Bram, kijk naar dit etiket. |
| `g.voeding.etiket.2` | Bram (Thijmen) | De datum klopt niet. Hij is een week te laat. |
| `g.voeding.etiket.3` | Jada (Noa) | Zet de printer stil. Ik haal de ploegleider. |
| `g.voeding.etiket.4` | Bram (Thijmen) | En de producten die al klaar zijn? |
| `g.voeding.etiket.5` | Jada (Noa) | Die zetten we apart. Die gaan niet naar de klant. |

- **Wat is er mis met het etiket?** De naam. · De prijs. · **De datum.** ✔  
  Uitleg: De datum op het etiket is een week te laat. *(The date on the label is a week too late.)*
- **Wat doen ze met de producten?** Ze gaan naar de klant. · **Ze zetten ze apart.** ✔ · Ze pakken ze opnieuw in.  
  Uitleg: Jada zegt: die zetten we apart. *(Jada says: we put them aside.)*

### Afval en recycling

#### 43. Achteruitrijden ⚖️ · `g.afval.achteruit`

Na `u.collection`. Geluid (midden, -18 dB): Een smalle straat: een vrachtwagen piept achteruit, een motor bromt, een fiets rijdt voorbij.

| Clip | Stem | Tekst |
|---|---|---|
| `g.afval.achteruit.1` | Henk (Daniel) | Ik moet hier achteruitrijden. Help je mij? |
| `g.afval.achteruit.2` | Leerling (Thijmen én Ariël) | Ja. Waar moet ik staan? |
| `g.afval.achteruit.3` | Henk (Daniel) | Links, naast de wagen. Niet achter de wagen. |
| `g.afval.achteruit.4` | Henk (Daniel) | Zie ik je niet in de spiegel? Dan stop ik. |

- **Waar sta je?** Achter de wagen. · **Links, naast de wagen.** ✔ · Rechts, in de cabine.  
  Uitleg: Achter de wagen kan de chauffeur je niet zien. *(Behind the lorry the driver cannot see you.)*
- **Wat doet Henk als hij je niet ziet?** **Hij stopt.** ✔ · Hij belt je. · Hij rijdt door.  
  Uitleg: Henk zegt: dan stop ik. *(Henk says: then I stop.)*

#### 44. Een zware kliko · `g.afval.kliko`

Na `u.collection`. Geluid (midden, -18 dB): Een straat in de ochtend: de vuilniswagen bromt, een kieplift ratelt, een kliko rolt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.afval.kliko.1` | Jada (Noa) | Bram, deze kliko is veel te zwaar. |
| `g.afval.kliko.2` | Bram (Thijmen) | Er zit puin in. Dat mag niet. |
| `g.afval.kliko.3` | Jada (Noa) | Laat hem staan. Ik doe er een sticker op. |
| `g.afval.kliko.4` | Bram (Thijmen) | Goed. Ik meld het ook in de app. |

- **Wat zit er in de kliko?** **Puin.** ✔ · Papier. · Glas.  
  Uitleg: Bram zegt: er zit puin in. *(Bram says: there is rubble in it.)*
- **Wat doen ze met de kliko?** Ze maken hem leeg. · Ze nemen hem mee. · **Ze laten hem staan.** ✔  
  Uitleg: Puin mag niet in de kliko. *(Rubble may not go in the wheelie bin.)*

#### 45. De pers zit vast ⚖️ · `g.afval.pers`

Na `u.recycling`. Geluid (midden, -18 dB): Een milieustraat: een balenpers bromt en stopt, een shovel rijdt, een container bonkt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.afval.pers.1` | Leerling (Thijmen én Ariël) | Henk, de pers zit vast. |
| `g.afval.pers.2` | Henk (Daniel) | Druk eerst op de noodstop. |
| `g.afval.pers.3` | Leerling (Thijmen én Ariël) | Oké. Er zit karton in de vulopening. |
| `g.afval.pers.4` | Henk (Daniel) | Pak het niet. Eerst gaat de stroom eraf. |
| `g.afval.pers.5` | Henk (Daniel) | Dan haal ik het eruit. |

- **Wat zit er in de vulopening?** Plastic. · Hout. · **Karton.** ✔  
  Uitleg: Er zit karton in de vulopening. *(There is cardboard in the loading opening.)*
- **Wat moet er eerst gebeuren?** **De stroom gaat eraf.** ✔ · Jij pakt het karton. · De pers gaat weer aan.  
  Uitleg: Zonder stroom gaat de pers niet aan. *(Without power the press cannot start.)*

### Kinderopvang

#### 46. Wie haalt Sem op? ⚖️ · `g.kinderopvang.ophalen`

Na `u.daycare`. Geluid (zacht, -24 dB): De hal van een kinderdagverblijf: kinderen spelen ver weg, een deur gaat open, een jas ritselt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.kinderopvang.ophalen.1` | Jada (Noa) | Hallo. Ik kom Sem ophalen. Ik ben de oppas. |
| `g.kinderopvang.ophalen.2` | Leerling (Thijmen én Ariël) | U staat niet op de lijst. |
| `g.kinderopvang.ophalen.3` | Jada (Noa) | Klopt. Zijn moeder kan vandaag niet. |
| `g.kinderopvang.ophalen.4` | Leerling (Thijmen én Ariël) | Een moment. Ik bel even zijn moeder. |
| `g.kinderopvang.ophalen.5` | Jada (Noa) | Goed, ik wacht wel. |

- **Wie komt Sem ophalen?** Zijn moeder. · **De oppas.** ✔ · Zijn oma.  
  Uitleg: Jada zegt: ik ben de oppas. *(Jada says: I am the babysitter.)*
- **Wat doe je?** **Je belt zijn moeder.** ✔ · Sem gaat met haar mee. · Je vraagt het aan Sem.  
  Uitleg: De oppas staat niet op de lijst, dus je belt eerst. *(The babysitter is not on the list, so you call first.)*

#### 47. Slaapt Mila al? · `g.kinderopvang.slapen`

Na `u.toddlers`. Geluid (zacht, -24 dB): Een slaapkamer van een kinderdagverblijf: zachte muziek, een baby zucht, een deur gaat zacht dicht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.kinderopvang.slapen.1` | Jada (Noa) | Slaapt Mila al? |
| `g.kinderopvang.slapen.2` | Leerling (Thijmen én Ariël) | Ja, sinds één uur. Op haar rug. |
| `g.kinderopvang.slapen.3` | Jada (Noa) | Goed. Kijk over tien minuten nog even. |
| `g.kinderopvang.slapen.4` | Jada (Noa) | En Daan wil zijn knuffel. Die ligt in zijn tas. |

- **Hoe ligt Mila?** Op haar buik. · Bij het raam. · **Op haar rug.** ✔  
  Uitleg: Op de rug slaapt een baby veilig. *(On its back a baby sleeps safely.)*
- **Waar is de knuffel van Daan?** **In zijn tas.** ✔ · In zijn bedje. · Op de tafel.  
  Uitleg: Jada zegt: die ligt in zijn tas. *(Jada says: it is in his bag.)*

#### 48. Bo is gevallen · `g.kinderopvang.bult`

Na `u.daycare`. Geluid (midden, -18 dB): Een speelplaats: kinderen roepen, een schommel piept, iemand huilt zacht.

| Clip | Stem | Tekst |
|---|---|---|
| `g.kinderopvang.bult.1` | Jada (Noa) | Bo is van de glijbaan gevallen. |
| `g.kinderopvang.bult.2` | Leerling (Thijmen én Ariël) | Heeft ze pijn? |
| `g.kinderopvang.bult.3` | Jada (Noa) | Ze heeft een bult op haar hoofd. Leg er wat ijs op. |
| `g.kinderopvang.bult.4` | Jada (Noa) | Ik bel straks haar moeder. En schrijf het op. |

- **Waar is Bo van gevallen?** Van de trap. · **Van de glijbaan.** ✔ · Van haar stoel.  
  Uitleg: Jada zegt: van de glijbaan. *(Jada says: from the slide.)*
- **Wat doe je op de bult?** Wat water. · Wat zeep. · **Wat ijs.** ✔  
  Uitleg: IJs op een bult helpt tegen de pijn. *(Ice on a bump helps against the pain.)*

### Dieren

#### 49. We mixen de mest ⚖️ · `g.dieren.mestgas`

Na `u.livestock`. Geluid (midden, -18 dB): Een koeienstal: koeien loeien zacht, een trekker draait buiten, een grote ventilator zoemt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.dieren.mestgas.1` | Henk (Daniel) | We gaan zo de mest mixen. |
| `g.dieren.mestgas.2` | Henk (Daniel) | Doe alle deuren van de stal open. En ga dan naar buiten. |
| `g.dieren.mestgas.3` | Leerling (Thijmen én Ariël) | Hoe lang moet ik buiten blijven? |
| `g.dieren.mestgas.4` | Henk (Daniel) | Tot twaalf uur. Ga nooit in de stal als we mixen. |

- **Wat doe je eerst?** **Je doet de deuren open.** ✔ · Je mest eerst de stal uit. · Je gaat naar de kalveren.  
  Uitleg: Henk zegt: doe alle deuren van de stal open. *(Henk says: open all the doors of the stable.)*
- **Tot hoe laat blijf je buiten?** Tot tien uur. · Tot half twaalf. · **Tot twaalf uur.** ✔  
  Uitleg: Henk zegt: tot twaalf uur. *(Henk says: until twelve o’clock.)*

#### 50. Koe 312 krijgt medicijnen · `g.dieren.koe`

Na `u.livestock`. Geluid (zacht, -24 dB): Een melkstal: een melkmachine pompt, een koe loeit, water spat op de vloer.

| Clip | Stem | Tekst |
|---|---|---|
| `g.dieren.koe.1` | Jada (Noa) | Koe 312 krijgt medicijnen. Ze heeft een rode band. |
| `g.dieren.koe.2` | Jada (Noa) | Haar melk gaat niet in de melktank. Doe die in de emmer. |
| `g.dieren.koe.3` | Leerling (Thijmen én Ariël) | Oké. Tot wanneer? |
| `g.dieren.koe.4` | Jada (Noa) | Tot vrijdag. Kijk ook altijd even naar het oormerk. |

- **Wat heeft koe 312?** Een groene band. · **Een rode band.** ✔ · Een blauwe band.  
  Uitleg: Jada zegt: ze heeft een rode band. *(Jada says: she has a red band.)*
- **Waar mag haar melk niet in?** **In de melktank.** ✔ · In de grote emmer. · In de fles.  
  Uitleg: Haar melk mag niet in de melktank. *(Her milk may not go into the milk tank.)*

#### 51. Max moet nog uit · `g.dieren.hond`

Na `u.animalcare`. Geluid (midden, -18 dB): Een dierenpension: honden blaffen ver weg, een hek gaat open, een riem rammelt.

| Clip | Stem | Tekst |
|---|---|---|
| `g.dieren.hond.1` | Henk (Daniel) | Max moet nog uit. Neem de korte riem, hij trekt hard. |
| `g.dieren.hond.2` | Henk (Daniel) | En doe de deur goed dicht achter je. |
| `g.dieren.hond.3` | Leerling (Thijmen én Ariël) | Moet hij een muilkorf om? |
| `g.dieren.hond.4` | Henk (Daniel) | Ja. Hij bijt als hij bang is. |

- **Welke riem neem je?** De groene riem. · **De korte riem.** ✔ · De rode riem.  
  Uitleg: Henk zegt: neem de korte riem. *(Henk says: take the short lead.)*
- **Waarom moet Max een muilkorf om?** **Hij bijt.** ✔ · Hij trekt. · Hij eet.  
  Uitleg: Henk zegt: hij bijt als hij bang is. *(Henk says: he bites when he is scared.)*

### Hotel en recreatie

#### 52. Het roerei is bijna op · `g.recreatie.ontbijt`

Na `u.hotel`. Geluid (midden, -18 dB): Een ontbijtzaal in een hotel: borden en bestek tikken, gasten praten zacht, een koffiemachine sist.

| Clip | Stem | Tekst |
|---|---|---|
| `g.recreatie.ontbijt.1` | Henk (Daniel) | Het roerei is bijna op. Wil jij nieuw roerei halen in de keuken? |
| `g.recreatie.ontbijt.2` | Henk (Daniel) | En zet een nieuwe koffiekan bij het raam. |
| `g.recreatie.ontbijt.3` | Leerling (Thijmen én Ariël) | Hoe laat sluit het buffet? |
| `g.recreatie.ontbijt.4` | Henk (Daniel) | Om half elf. Daarna ruimen we samen af. |

- **Wat haal je in de keuken?** Een nieuw servet. · **Nieuw roerei.** ✔ · Nieuwe melk.  
  Uitleg: Henk zegt: het roerei is bijna op. *(Henk says: the scrambled eggs are almost finished.)*
- **Hoe laat sluit het buffet?** Om tien uur. · **Om half elf.** ✔ · Om elf uur.  
  Uitleg: Henk zegt: om half elf. *(Henk says: at half past ten.)*

#### 53. Kijk bij elk kind naar de beugel ⚖️ · `g.recreatie.beugel`

Na `u.recreation`. Geluid (midden, -18 dB): Een pretpark: een achtbaan dendert voorbij, kinderen gillen en lachen, een bel gaat.

| Clip | Stem | Tekst |
|---|---|---|
| `g.recreatie.beugel.1` | Jada (Noa) | Vandaag sta jij bij de grote attractie. |
| `g.recreatie.beugel.2` | Jada (Noa) | Kijk bij elk kind naar de beugel. Trek eraan. Zit hij vast? Dan is het goed. |
| `g.recreatie.beugel.3` | Leerling (Thijmen én Ariël) | En als een kind te klein is? |
| `g.recreatie.beugel.4` | Jada (Noa) | Dan mag het er niet in. Ook niet met een ouder erbij. |

- **Waar sta je vandaag?** Bij de draaimolen. · **Bij de grote attractie.** ✔ · Bij de kleine attractie.  
  Uitleg: Jada zegt: vandaag sta jij bij de grote attractie. *(Jada says: today you are at the big ride.)*
- **Mag een kind dat te klein is erin, met een ouder?** Ja, met een ouder mag het. · **Nee, dan mag het niet.** ✔ · Ja, als het stil zit.  
  Uitleg: Jada zegt: ook niet met een ouder erbij. *(Jada says: not with a parent either.)*

#### 54. Een jongen is kwijt · `g.recreatie.kind`

Na `u.recreation`. Geluid (midden, -18 dB): Een portofoon kraakt, op de achtergrond een drukke camping met kinderen en muziek.

| Clip | Stem | Tekst |
|---|---|---|
| `g.recreatie.kind.1` | Henk (Daniel) | Er is een jongen kwijt. Hij is vijf jaar. |
| `g.recreatie.kind.2` | Henk (Daniel) | Hij heeft een rode jas en een blauwe pet. |
| `g.recreatie.kind.3` | Leerling (Thijmen én Ariël) | Waar moet ik hem naartoe brengen? |
| `g.recreatie.kind.4` | Henk (Daniel) | Naar het ontmoetingspunt bij de ingang. Zijn moeder wacht daar. |

- **Wat heeft de jongen aan?** Een blauwe jas en een rode pet. · **Een rode jas en een blauwe pet.** ✔ · Een rode jas en een rode pet.  
  Uitleg: Henk zegt: een rode jas en een blauwe pet. *(Henk says: a red coat and a blue cap.)*
- **Waar breng je hem naartoe?** Naar de receptie. · **Naar het ontmoetingspunt.** ✔ · Naar de parkeerplaats.  
  Uitleg: Henk zegt: naar het ontmoetingspunt bij de ingang. *(Henk says: to the meeting point by the entrance.)*

## Zo maak je het met ElevenLabs

### 1. De stemmen (het bestaande opnamescript)

`scripts/voices/elevenlabs.mjs` leest `public/audio/clips.json` en neemt elke clip op die nog geen
mp3 heeft. Een clip met `"voices": [...]` wordt alleen in die stemmen opgenomen. Dat gebruiken de
scènes: elke beurt is één clip (`g.bouw.steiger.1`, `.2`, ...) in de stem van zijn spreker.

```sh
npm run clips                         # de gewone lijst (geen sleutel nodig)
npm run scenes:lines -- --merge       # zet de 111 scène-clips achter in clips.json
export ELEVENLABS_API_KEY=jouw-sleutel
node scripts/voices/elevenlabs.mjs check   # wat het kost; er wordt niets opgenomen
node scripts/voices/elevenlabs.mjs all     # neemt op wat ontbreekt
```

- `npm run scenes:lines` zonder `--merge` schrijft alleen `public/audio/scene-lines.json` (zelfde
  formaat) en telt de tekens per stem. Zo kun je eerst kijken.
- Ontbreken er ook nog gewone clips? Dan neemt `all` die ook op. Wil je alleen de scènes, draai
  dan eerst de gewone opnames, of beperk de run met `VOICES=daniel` en `MAX_CREDITS`.
- De GitHub-workflow (*Record ElevenLabs voices*) draait `--merge` niet. Neem de scènes daarom op je
  eigen computer op, of voeg die stap later aan de workflow toe.
- De mp3's komen in `public/audio-el/<stem>/g.*.mp3`, en de teksten in `public/audio-el/voices.json`,
  net als de andere clips. Luister ze na: het tempo moet gewoon zijn, niet langzaam.
- Het script geeft elke zin als context "Dit is een les Nederlands." mee. Klinkt een scène te
  netjes, dan kun je bij de scène-clips later een andere context kiezen (bijvoorbeeld de beurt
  ervoor). Dat is een kleine aanpassing in `elevenlabs.mjs`; die is nu niet gedaan.

### 2. Het omgevingsgeluid (ElevenLabs Sound Effects)

Per scène één geluid van 10 tot 15 seconden dat je kunt herhalen (loop). Gebruik de beschrijving
uit de tabel hierboven, in het Engels werkt het meestal beter. Zet er "no speech, no voices,
background ambience, seamless loop" bij, zodat er geen stemmen in het geluid zitten.

In de website: *Sound Effects*, beschrijving plakken, duur 15 s, *Loop* aan. Of met de API:

```sh
curl -s https://api.elevenlabs.io/v1/sound-generation \
  -H "xi-api-key: $ELEVENLABS_API_KEY" -H "content-type: application/json" \
  -d '{"text":"warehouse ambience: forklift beeping while reversing, pallets set down far away, a scanner beeps. No speech, no voices. Seamless loop.","duration_seconds":15,"loop":true}' \
  -o public/audio-scenes/geluid/g.logistiek.heftruck.mp3
```

Veel scènes kunnen hetzelfde geluid delen (de drie garagescènes, de drie kasscènes). Kopieer het
bestand dan onder de andere scène-ids. Dat scheelt credits.

### 3. Mixen met ffmpeg

De stem op 0 dB, het geluid eronder: **midden ≈ -18 dB**, **zacht ≈ -24 dB**. Het geluid is nooit
harder dan de stem: een beginner moet elk woord kunnen verstaan. Tussen de beurten 0,5 s stilte,
1,5 s geluid voor en na, in- en uitfaden, en daarna even luid als de andere clips (-16 LUFS).

Voor één scène met drie beurten (de bestanden in deze volgorde):

```sh
ffmpeg -y -i beurt1.mp3 -i beurt2.mp3 -i beurt3.mp3 -stream_loop -1 -i geluid.mp3 \
  -filter_complex "[0:a]apad=pad_dur=0.5[a0];[1:a]apad=pad_dur=0.5[a1];[2:a]anull[a2];\
[a0][a1][a2]concat=n=3:v=0:a=1,adelay=1500:all=1,apad=pad_dur=1.5[v];\
[3:a]volume=-18dB,afade=t=in:d=1[bg];\
[v][bg]amix=inputs=2:duration=first:normalize=0,areverse,afade=t=in:d=1,areverse,loudnorm=I=-16:TP=-1.5[out]" \
  -map "[out]" -ac 1 -ar 44100 -b:a 64k scene.mp3
```

(`-stream_loop -1` herhaalt het geluid; `amix ... duration=first` stopt als de stem klaar is;
`areverse,afade,areverse` is de uitfade. Nodig: ffmpeg 4.4 of nieuwer.) Getest met ffmpeg 6.1.

Alle 54 scènes in één keer, met de goede bestanden en het goede niveau per scène:

```sh
npm run scenes:lines -- --mix         # schrijft public/audio/scene-mix.sh
bash public/audio/scene-mix.sh        # maakt public/audio-scenes/<id>[.thijmen|.ariel].mp3
                                      # en als laatste public/audio-scenes/scenes.json
```

Het script stopt bij het eerste bestand dat ontbreekt (een stemclip of een geluid). Neem dus eerst
alles op, en mix daarna. De laatste stap (`npm run scenes:lines -- --manifest`) schrijft de lijst
`public/audio-scenes/scenes.json`: welke mixen er echt zijn. Alleen die scènes toont de app. Mix je
later één scène opnieuw? Draai dan zelf nog een keer `npm run scenes:lines -- --manifest`.

Getest op 31 oktober 2026 met nepclips (een toon en ruis) in een aparte map: 55 mixen in ongeveer
30 seconden. Een scène duurt ongeveer 9 tot 12 seconden en is zo'n 80 kB groot.

## Stap voor stap: van opname tot de app

Voor de eigenaar. Doe alles in de map van Vloertaal, op je eigen computer. De GitHub-workflow doet
`--merge` en het mixen niet. Nodig: Node, ffmpeg 4.4 of nieuwer, en je ElevenLabs-sleutel.

1. **De lijst met zinnen.**
   ```sh
   npm run clips
   npm run scenes:lines -- --merge       # zet de 124 scène-clips achter in public/audio/clips.json
   ```
2. **De stemmen opnemen** (ongeveer 5.500 credits, zie [Wat het kost](#wat-het-kost)).
   ```sh
   export ELEVENLABS_API_KEY=jouw-sleutel
   node scripts/voices/elevenlabs.mjs check   # alleen de prijs; er wordt niets opgenomen
   node scripts/voices/elevenlabs.mjs all     # neemt op wat ontbreekt
   ```
   Ontbreken er ook gewone clips? Dan neemt `all` die mee. Wil je dat niet, begrens de run dan met
   `MAX_CREDITS=6000`. Luister een paar scène-clips na: het tempo moet gewoon zijn, niet langzaam.
3. **Het omgevingsgeluid.** Per scène één bestand `public/audio-scenes/geluid/<scène-id>.mp3`, van
   15 s, als loop (zie stap 2 hierboven). Is één geluid voor meer scènes? Kopieer het dan onder elke
   scène-id. Deze map gaat **niet** mee in de commit (hij staat in `.gitignore`).
4. **Mixen.**
   ```sh
   npm run scenes:lines -- --mix
   bash public/audio/scene-mix.sh
   ```
   Je krijgt 55 mixen: 25 scènes met de leerling in twee stemmen (`<id>.thijmen.mp3` en
   `<id>.ariel.mp3`) en 5 scènes zonder leerling (`<id>.mp3`). Daarbij komt
   `public/audio-scenes/scenes.json`.
5. **Luister na.** Is bij elke scène elk woord te verstaan? Is het geluid niet harder dan de stem?
   Is één mix niet goed? Haal dat mp3'tje weg en draai `npm run scenes:lines -- --manifest`. Dan
   toont de app die scène niet. Een scène met de leerling krijgt dan alleen wie de andere stem heeft.
6. **Controleer en commit.**
   ```sh
   npx vitest run tests/scenes.test.ts tests/geluidsscenes.test.ts
   ```
   Deze bestanden moeten in `public/` komen en mee in de commit:
   - `public/audio-el/<stem>/g.*.mp3` en `public/audio-el/voices.json`: de losse stemclips en de
     lijst ervan, net als bij de andere opnames. `voices.json` noemt ze, dus ze horen erbij.
   - `public/audio-scenes/*.mp3`: de mixen.
   - `public/audio-scenes/scenes.json`: de lijst voor de app.

   Niet mee: `public/audio/` (de lijsten en het mixscript) en `public/audio-scenes/geluid/`.
   Samen is het ongeveer 8 MB: de mixen ongeveer 4 MB, de losse clips nog eens zoveel.

## In de app

- **Waar.** Op de onderwerppagina van het onderwerp in `naUnit` (Alle onderwerpen › het
  onderwerp). Onder de lessen staat dan een extra rij "Luister op de werkvloer", met de titel van
  de scène. De rij komt pas als het onderwerp klaar is: dan kent de leerling de woorden.
- **Waarom daar, en niet in de les.** De lessen hebben al 19 tot 21 oefeningen, en "Wat zeg je?"
  zit er nu ook in. Een scène van 10 seconden met 2 vragen maakt een les langer. Op de
  onderwerppagina is de scène een vrije extra: je kunt hem vaker beluisteren. Hij staat in de
  lijst van het onderwerp, dus er komt geen vierde knop bij (hooguit 3 dingen om op te tikken).
- **Hoe.** Eerst speelt de mix (de knop Luisteren); pas daarna komt Verder. Dan komen de 1 of 2
  vragen, in het Nederlands, met 3 antwoorden en een luidspreker. Na het antwoord: goed of fout,
  de uitleg in het Nederlands met de vertaling, en Verder. De vertaling is nu nog Engels (`gloss`,
  id `<scène-id>.<n>.why`). Er wordt niets bewaard en niets geteld.
- **Alleen met een mix.** De app vraagt `audio-scenes/scenes.json` op (`src/lib/scenes.ts`). Is er
  geen lijst, is hij kapot, is de telefoon offline, of is er geen mix in de stem van de leerling?
  Dan is er geen rij. Nooit de stem van de telefoon: het lawaai is juist het punt.

## Wat het kost

| Onderdeel | Hoeveel | Credits (ongeveer) |
|---|---|---|
| Stemmen, één opname van elke zin | 124 clips, 5.526 tekens (Daniel 1.971, Noa 1.622, Thijmen 1.127, Ariël 806) | **5.500** |
| Stemmen, met een tweede poging voor zinnen die niet goed klinken | | 7.000 tot 10.000 |
| Omgevingsgeluid, één loop per plek (± 12 plekken × 15 s) | | 5.000 tot 8.000 |
| Omgevingsgeluid, een eigen loop per scène (30 × 15 s) | | 12.000 tot 16.000 |

De stem kost 1 credit per teken (`eleven_multilingual_v2`; `npm run scenes:lines` telt het precies).
Sound Effects rekent per gegenereerde seconde; de prijs verandert soms, dus kijk hem na op de
prijspagina van ElevenLabs voordat je begint. Reken samen op **10.000 tot 15.000 credits** als je
geluiden deelt. Dat past in één maand van het Starter- of Creator-plan, naast de gewone opnames.

## Alternatief: opnemen met echte collega's

Echte stemmen en echt geluid klinken het meest als de werkvloer. Dat kan bij een partnerbedrijf
(bijvoorbeeld een bedrijf uit de pilot, zie [`pilot.md`](pilot.md)):

- **Toestemming.** Vraag vooraf schriftelijk toestemming van het bedrijf en van iedereen die praat.
  Leg uit waarvoor de opname is (een leerapp, openbaar te horen) en dat ze altijd mogen stoppen.
- **Zonder namen.** Geen echte namen, bedrijfsnamen of klantgegevens in de opname. De collega's
  lezen de tekst uit dit plan voor; in de app heten ze gewoon Henk, Jada, Bram of Amina.
- **Geen herkenbare dingen.** Let op omroepberichten, radio met reclame of muziek (auteursrecht)
  en namen op de achtergrond.
- **Zo neem je op.** Een telefoon of kleine recorder op 30 tot 50 cm van de mond. Neem de stem en
  het geluid apart op (eerst de zinnen in een rustige hoek, dan 30 s geluid op de werkplek), dan kun
  je ze met het ffmpeg-commando hierboven mengen en blijft de stem goed te verstaan.
- **Wat het kost.** Geen credits, wel een ochtend tijd en een afspraak met het bedrijf. Een
  gemengde aanpak kan ook: echte geluiden van de werkplek, stemmen van ElevenLabs.

## Keuzes voor de eigenaar

1. **ElevenLabs of echte collega's** (of gemengd: echt geluid, ElevenLabs-stemmen).
2. **Eén geluid per plek of per scène.** Delen is goedkoper en klinkt vaak net zo goed.
3. **De leerling in twee stemmen**, of de leerling-beurten weglaten in de mix (dan horen ze alleen
   de collega, en volstaat één mix per scène).
4. **Waar de scène komt.** Nu: op de onderwerppagina van `naUnit`, als het onderwerp klaar is (zie
   [In de app](#in-de-app)). Later kan de scène ook in de herhaling komen.
5. **De ⚖️-scènes** noemen een veiligheidsregel of rechtenfeit (valbeveiliging, last van de kraan,
   spanningsloos werken, rijbewijs, storing aan een machine, heftruck, bespoten kas, hitte, gevallen cliënt, pillen,
   allergie, datum in de koelcel, natte vloer, middelen mengen, vlees over de datum, alcohol onder de 18,
   stoppen met de bosmaaier, hesje en pionnen langs de weg, een natte gang, de alarmcode geheim,
   niet alleen naar binnen, niet in een tas kijken, sieraden af, een warme koelcel, achteruitrijden,
   de stroom eraf bij de pers, een kind alleen mee met wie op de lijst staat). Laat ze nalezen zoals de andere
   ⚖️-teksten.
