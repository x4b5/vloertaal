# Drie taalregels op het begin van de hoofdroute

*12 december 2026. Een voorstel op de lokale tak `taal/drie-regels-niveau1`, om op te beslissen.
Niet samengevoegd, niet uitgerold, niets opgenomen. Naar aanleiding van feedback van een
NT2-docent op niveau 1 van Werkregels (zie [`taal-a2.md`](taal-a2.md), regel 8 en 9).*

De hoofdroute is de route Taal: Nederlands leren met hulp in de eigen taal. Werkregels is hier
niet aangeraakt.

## In het kort

- **Vier zinnen gewijzigd**, alle vier om regel A, alle vier een regel uit een gesprekje.
- **Twaalf twijfelgevallen** niet gewijzigd: tien om regel A (samen 14 zinnen), twee om regel C
  (2 woorden). Ze staan hieronder met een nummer, zodat een antwoord "3 ja, 5 nee" kan zijn.
  Daarnaast één groep apart: de Nederlandse tekst voor de begeleider.
- **Regel B: niets.** De Nederlandse zinnen van de leerling zijn dingen die je zegt, geen regels.
  De regels staan in de tips, en die leest de leerling in de eigen taal.
- **De tak is zo niet klaar om samen te voegen.** Bij elke gewijzigde zin staat nog de oude
  vertaling (15 talen) en de oude opname speelt niet meer. Zie "Wat een wijziging raakt".

## De drie regels

- **A. Kort, maar wel een hele zin.** Een starter heeft het onderwerp en het werkwoord nodig.
  Toets: staat er een onderwerp en een werkwoord in? "Duidelijk?" wordt "Is het duidelijk voor
  jou?". Niet langer dan nodig, geen bijzin erbij. Een opdracht in de gebiedende wijs ("Zet het
  daar neer.") telt als hele zin: het goede voorbeeld bij regel B is er zelf een.
- **B. Zeg wat je doet,** niet de regel in het algemeen. "Laat het weten vóór je dienst begint"
  wordt "Bel of app je baas vóór je dienst begint."
- **C. Het woord dat de leerling al kent.** Eerst het woord dat in veel talen te herkennen is,
  daarna het gewoonste woord: dokter boven arts, factuur boven rekening, visite boven bezoek,
  respect boven beleefd, baas boven leidinggevende. De betekenis per zin telt: een rekening kan
  een bankrekening zijn. De vertalingen in de app zijn de toets.

Regel A en B staan als regel 8 en 9 in de meetlat. Regel C is nieuwer dan regel 2 daar ("gewone
woorden"); de meetlat is in deze ronde niet aangepast.

## Wat is niveau 1 in de hoofdroute?

"Niveau 1 · Starter" is in de app een spelniveau op punten: 0 tot 150 punten
(`src/lib/play.ts`, `LEVELS`). Het is geen groep lessen. Een goed antwoord geeft 10 tot 30
punten: na zeven goede antwoorden op rij, of vijftien zonder reeks, is niveau 1 voorbij. In de
hoofdroute is dat al in de eerste lessen. De docent liep in Werkregels als "niveau 1" het
onderwerp "Je eerste dag" na; daar zijn les 2.1 tot en met 2.3 op aangepast.

Daarom is hier genomen wat een beginner als eerste krijgt: **de eerste vijf onderwerpen van de
route**. Ze staan vooraan in de volgorde van `src/content/curriculum.ts`, vóór Veiligheid, en
horen alle vijf bij het thema "Starten" (`src/content/themes.ts`). Een nieuwe leerling begint
altijd met "Eerste werkdag" en kiest daarna zelf uit de volgende onderwerpen; met een sector
raadt de app Veiligheid of het eigen sectoronderwerp eerder aan.

| Onderwerp | Lessen |
|---|---|
| Eerste werkdag (`u.firstday`) | `l.hello`, `l.people`, `l.arrive`, `l.firstweeks` |
| Hulp vragen (`u.help`) | `l.understand`, `l.howto`, `l.mayask`, `l.whereis` |
| (Herhaal) de basis (`u.basis`) | `l.pronouns`, `l.haveandbe`, `l.onetofour`, `l.mustcan`, `l.fivetoeight`, `l.ninetotwelve`, `l.fourteen`, `l.twenty` |
| Instructies (`u.do`) | `l.putdown`, `l.onoff`, `l.fillempty`, `l.order` |
| Slimme hulpmiddelen (`u.tools`) | `l.translate`, `l.understood`, `l.keeplearning`, `l.photo` |

Dat zijn 24 lessen met 266 Nederlandse regels voor de leerling: 128 woorden, 72 zinnen om te
bouwen, 48 regels uit gesprekjes, 16 zinnen "Zeg het zo" en 2 citaten in een tip. Alle 266 zijn
langs de drie regels gelegd. De herhaallessen ("Alles door elkaar") hebben geen eigen tekst.

Niet meegenomen: "Getallen en gegevens" en "Klanken". Die horen ook bij het thema Starten, maar
komen pas later in de route (plaats 9 en 11).

## Wat een wijziging raakt

**De vertaling hangt aan de sleutel.** Elke zin heeft een id (`c.ninetotwelve.a`). De vertaling
staat onder dat id in `src/i18n/<taal>.ts` (de onderwerpen van `curriculum.ts`) of
`src/i18n/work/<taal>.ts` (die van `work.ts`), in 14 talen. Het Engels staat bij de zin zelf.
Verandert de Nederlandse tekst, dan blijft de oude vertaling staan. De app merkt dat niet: de
leerling leest de oude betekenis onder de nieuwe zin.

**De opname hangt aan de tekst.** Een opname heet naar het id
(`public/audio-el/<stem>/<id>.mp3`), maar de app zoekt hem op de exacte Nederlandse tekst
(`src/lib/audio.ts`, `clipFor`; de tekst per opname staat in `voices.json`). Verandert de tekst
en blijft de opname, dan:

```
nieuwe tekst ──> geen opname met die tekst
                     │
                     ├─ telefoon heeft een Nederlandse stem ──> de telefoonstem leest de zin
                     └─ geen Nederlandse stem ──> geen geluid; de luidspreker verdwijnt
```

De oude opname speelt dus nooit bij de nieuwe tekst. Wel hoort de leerling midden in een
gesprekje één regel van de telefoonstem, tussen de opgenomen stemmen. `npm run voices:missing`
noemt zo'n regel *outdated*, en de eerstvolgende opnameronde neemt hem opnieuw op.

Twee tests bewaken dat elke regel een opname heeft. Ze hebben een wachtlijst voor regels die nog
opgenomen moeten worden; de vier nieuwe zinnen staan daar nu op
(`tests/g4b3Clips.test.ts`, `tests/learnerVoice.test.ts`).

## Gewijzigde zinnen

Alle vier: regel A. De oude zin had geen onderwerp en geen werkwoord; de nieuwe gebruikt een zin
die de leerling in dezelfde of een eerdere les al bouwt.

| # | Bestand | Sleutel | Oud | Nieuw | Regel | Oude zin opgenomen? | Klopt de vertaling nog? |
|---|---|---|---|---|---|---|---|
| 1 | `src/content/curriculum.ts` | `c.haveandbe.a` | Nee, sorry. Nu niet. | Nee, sorry. Ik heb nu geen tijd. | A | ja, 4 stemmen | nakijken |
| 2 | `src/content/curriculum.ts` | `c.fivetoeight.a` | Acht: zeven collega’s en ik. | Wij zijn met acht: zeven collega’s en ik. | A | ja, 4 stemmen | nakijken |
| 3 | `src/content/curriculum.ts` | `c.ninetotwelve.a` | Nee, om negen uur. | Nee, ik begin om negen uur. | A | ja, 4 stemmen | nakijken |
| 4 | `src/content/work.ts` | `c.understood.q` | Eerst opruimen, dan inpakken. | Je moet eerst opruimen en dan inpakken. | A | ja, 4 stemmen en 2 Vlaamse | nakijken |

Bij elke zin:

1. Antwoord op "Heb je even tijd?". De les leert "ik heb" en "geen"; de nieuwe zin is
   "Ik heb geen tijd." uit dezelfde les, met "nu". De vertalingen zeggen nog "Nee, sorry. Nu
   niet." De strekking is gelijk, de woorden niet.
2. Antwoord op "Hoeveel collega’s zijn er vandaag?". "Wij zijn met …" leert de leerling twee
   lessen eerder ("Nee, wij zijn met vier."). De vertalingen missen "wij zijn met".
3. Antwoord op "Begin je om tien uur?". "Ik begin om zeven uur." is een zin van de les ervoor.
   De vertalingen missen "ik begin".
4. Dit zegt de collega, en de leerling moet het volgen. Het antwoord zegt het terug met "ik moet"
   ("Dus ik moet eerst opruimen?"); dat past nu op de vraag. De vertalingen geven de korte
   opdracht ("Eerst opruimen, dan inpakken"). De les is dezelfde in de Belgische route, dus de
   zin verandert daar mee.

De uitleg na het antwoord (`c.….a.why`, "De vraag is of je om tien uur begint: nee, en de goede
tijd.") past bij alle vier nog. Geen van de vier oude teksten staat elders letterlijk in de code,
behalve in lijsten van tests. Een antwoord komt ook als fout antwoord in andere gesprekjes voor;
dat loopt via het id, dus de nieuwe tekst gaat vanzelf mee. De tegels van de bouwzinnen
veranderen niet, want het zijn regels uit gesprekjes.

**Nodig vóór samenvoegen:** 4 zinnen × 15 talen = 60 vertaalregels nakijken (14 hulptalen en het
Engels bij de zin zelf), en 18 opnames opnieuw (4 zinnen × 4 Nederlandse stemmen, plus zin 4 in
de 2 Vlaamse stemmen die hem hebben).

## Twijfellijst

Niet gewijzigd. Bij elk geval staat de reden, en een voorstel waar dat er is.

**Regel A**

| # | Sleutel | Zin | Waarom twijfel | Voorstel |
|---|---|---|---|---|
| 1 | `s.fivetoeight.3` | Nog vijf keer. | Losse woorden. Maar wie doet het? Dat staat nergens; een onderwerp erbij is een keuze. | Ik doe het nog vijf keer. |
| 2 | `s.ninetotwelve.2` | Elf of twaalf? Nog een keer graag. | Een vraag-opstapje met daarna geen hele zin. De vorm oefent het verschil tussen elf en twaalf. | Is het elf of twaalf? Kunt u dat herhalen? |
| 3 | `s.fourteen.2` | Nee, niet zestien: veertien. | De vorm oefent het verschil tussen zestien en veertien. | Nee, het is niet zestien. Het is veertien. |
| 4 | `s.fillempty.1` | Niet duwen, maar trekken. | Zo staat het op een deur en zo zegt een collega het. Is dat een vorm die de leerling moet leren herkennen? | Je moet niet duwen, maar trekken. |
| 5 | `s.order.1` | Eerst dit, dan dat. | Het is ook de naam van de les, en het antwoord in het gesprekje herhaalt het ("Ja. Eerst dit, en dan?", `c.order.a`). Wie de een wijzigt, moet de ander ook wijzigen. | Doe eerst dit en dan dat. |
| 6 | `c.understand.a` | Nee, nog een keer graag. | "nog een keer" is een woord van deze les, en de hele zin staat al in de tip ("Wil je het nog een keer uitleggen?"). De tekst staat letterlijk in een test als vast fout antwoord (`tests/seenFirst.test.ts`). | Nee. Wil je het nog een keer zeggen? |
| 7 | `s.hello.3`, `c.hello.q`, `c.hello.a` | Dank je wel, tot morgen! · Fijne avond! · Tot morgen! | Groeten. Een groet heeft geen onderwerp en werkwoord, en "dank je wel" en "tot morgen" zijn de woorden van de les. | Laten staan. |
| 8 | `c.firstweeks.a` | Bijna alles. Waar was de kantine ook alweer? | Een kort antwoord van twee woorden, daarna een hele zin. Hetzelfde patroon als het vraag-opstapje, maar dan als antwoord. ("ook alweer" is voor een starter ook lastig.) | Ik weet bijna alles. Waar was de kantine? |
| 9 | `c.twenty.a`, `c.keeplearning.a` | Ja, veel. Maar het is niet moeilijk. · Nee, liever Nederlands. Ik wil oefenen. | Zelfde patroon als 8. De tweede staat ook letterlijk in `src/components/ColleagueCard.tsx`. | Ja, het is veel werk. Maar het is niet moeilijk. · Nee, ik wil Nederlands praten. Ik wil oefenen. |
| 10 | `s.onetofour.3` | Eén, twee, drie, vier: dat klopt. | Het eerste deel is tellen, geen zin; het tweede deel is wel een zin. De vorm is de oefening. | Laten staan. |

Alle zinnen op deze lijst hebben een opname in de vier Nederlandse stemmen. Bij 1 tot en met 5
veranderen ook de tegels waarmee de leerling de zin bouwt.

**Regel C**

| # | Sleutel | Woord | Waarom twijfel |
|---|---|---|---|
| 11 | `w.leidinggevende` | de leidinggevende | Les 2 leert dit woord, naast "de baas". Volgens regel C kent de leerling "baas". Maar het is een woord om te leren, geen woord in een uitleg: op het werk hoort de leerling het. De tips zeggen in alle talen "supervisor". Laten staan, naar een latere les, of weg? In de hele hoofdroute staat het woord in 7 regels voor de leerling, in dit blok alleen hier. |
| 12 | `w.twijfelen` | twijfelen | Les 7 leert dit woord. De meetlat noemt het zelf te moeilijk ("Kevin twijfelt" wordt "Kevin weet niet wat hij moet doen"). Het staat in geen zin van de les. |

De andere woorden uit de feedback komen in dit blok niet voor. In de hele hoofdroute, in de
regels voor de leerling: arts 11 keer, alleen in samenstellingen (huisarts, bedrijfsarts,
tandarts), rekening 8, bezoek 3, beleefd 1. Die liggen buiten deze ronde.

**Regel B**

Geen gevallen in de zinnen van de leerling.

**De tekst voor de begeleider (de knop NL)**

Bij de 16 tips van deze lessen hoort Nederlandse tekst voor de begeleider die meeleest
(`src/i18n/coach/`, 112 teksten: per tip de titel, de tekst, de situatie, drie antwoorden en de
uitleg). Die is niet gewijzigd, als één twijfelgeval:

- De lezer is de begeleider, niet de starter.
- De tekst volgt het Engels zin voor zin (`tests/coachTips.test.ts`). De leerling leest hetzelfde
  in de eigen taal. Wijzigt alleen het Nederlands, dan lezen begeleider en leerling iets anders.
- De regels raken hem wel: "leidinggevende" staat er 18 keer, "beleefd" 3 keer. Van de 48
  antwoorden zijn er 45 een losse handeling zonder onderwerp ("Een hand geven en je naam
  zeggen."). Er staan spreuken in ("Stop is stop", "Beter twee keer vragen dan een fout maken.").
- Hier hangen geen opnames en geen vertalingen aan. Wijzigen kost dus weinig, maar het is een
  keuze over de tips zelf, in alle talen.

De 13 zinnen "Ik kan …" van deze onderwerpen (`src/content/kunJeNu.ts`) hebben alle een onderwerp
en een werkwoord. Niets gewijzigd.

## Vraag-opstapjes

Een korte vraag van één tot drie woorden, met daarna een zin. Niet gewijzigd: de docent liet er
zelf een staan ("Te laat? Bel of app …"). Vier in dit blok:

| Waar | Tekst |
|---|---|
| `s.ninetotwelve.2`, zin van de leerling | Elf of twaalf? Nog een keer graag. (ook twijfel 2: wat volgt is geen hele zin) |
| `c.whereis`, titel van een tip | De weg kwijt? Vraag het gewoon |
| `c.fillempty`, titel van een tip | Klaar? Zeg het |
| `c.order`, titel van een tip | Veel taken tegelijk? Vraag wat eerst komt |

De drie titels zijn de Nederlandse tekst voor de begeleider. De leerling leest ze in de eigen
taal, naar het Engels ("Lost? Just ask", "Done? Say it", "Many tasks at once? Ask what comes
first").

## Titels en knoppen

Niet gewijzigd. Deze hebben geen onderwerp en werkwoord:

- **Het thema:** Starten.
- **De vijf onderwerpen** (de Nederlandse naam staat naast de vertaalde): Eerste werkdag · Hulp
  vragen · (Herhaal) de basis · Instructies · Slimme hulpmiddelen.
- **Titels van tips**, in de tekst voor de begeleider: "Jij" of "u"? · Voornamen en een hand ·
  Het goede moment om iets te vragen · Stop is stop · Vertaalapps: slim, maar check het · en de
  drie vraag-opstapjes hierboven. De andere acht titels hebben een werkwoord ("Vragen stellen is
  goed", "Zeg dat je hem hebt").
- **Titels van lessen:** die bestaan in de hoofdroute alleen in het Engels en de hulptalen
  ("Say hello"), niet in het Nederlands.
- **Knoppen en opdrachtregels:** de leerling ziet ze in de eigen taal. Het Nederlands erbij komt
  alleen met de knop NL, uit `src/i18n/nl.ts`. Dat is het bestand van Werkregels en is hier niet
  aangeraakt. Zonder onderwerp en werkwoord zijn daar onder meer: Verder · Volgende · Goed zo! ·
  Het goede antwoord · Nu niet.

## Controles

Gedraaid op deze tak, en ter vergelijking op `origin/main` zonder de wijzigingen.

| Controle | Uitkomst |
|---|---|
| `npx tsc -b` | geslaagd |
| `npx vitest run` | 5067 geslaagd, 4 mislukt. Dezelfde 4 mislukken op `origin/main`: `route.start`, `rustigBegin`, `voicesIndex`, `workSectors`. |
| `npm run build` (zonder sleutel) | geslaagd |
| `npm run taal` | mislukt, ook zonder deze wijzigingen: het script zoekt `src/content/regels/units/dieren.ts`, dat niet bestaat. Het controleert alleen Werkregels, niet de hoofdroute. |

Zonder de wachtlijst in de twee tests mislukken er 6: de twee extra zijn de tests die zeggen dat
de vier nieuwe zinnen geen opname hebben.

## Als de eigenaar ja zegt

1. De 60 vertaalregels laten nakijken en aanpassen, het Engels eerst.
2. De opnames laten maken in een opnameronde (`docs/opnames.md`), en de vier zinnen daarna van de
   wachtlijst in de twee tests halen.
3. Per twijfelgeval beslissen. Elke zin die erbij komt, kost hetzelfde: 15 vertaalregels en 4
   opnames, en bij een bouwzin nieuwe tegels.
