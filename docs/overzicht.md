# Overzicht van de app

> Dit document maakt de app zelf: `npm run overzicht`. Verander het niet met de hand.
> De bron staat in `src/overzicht/`. Komt er een scherm, een schakelaar of een opslagsleutel bij
> zonder regel hier, dan falen de tests.

Vijf lijsten, in gewone taal:

1. [Wat staat aan en uit](#1-wat-staat-aan-en-uit): 7 schakelaars
2. [Wie krijgt wat](#2-wie-krijgt-wat): 3 soorten leerlingen
3. [Wat de app uit zichzelf laat zien](#3-wat-de-app-uit-zichzelf-laat-zien): 20 momenten
4. [Alle schermen](#4-alle-schermen): 38 schermen
5. [Wat de telefoon onthoudt](#5-wat-de-telefoon-onthoudt): 55 plekken

## 1. Wat staat aan en uit

| Schakelaar | Nu | Wat dat betekent | Proberen op één telefoon | Waar |
| --- | --- | --- | --- | --- |
| Alles open voor iedereen | **aan** | Geen codepagina. Elke telefoon heeft de volledige versie. | kan niet | `src/lib/access.ts (OPEN_TO_ALL)` |
| Spoor Werkregels | **aan** | Wie "Nederlands" kiest, krijgt de Werkregels. | kan niet | `src/lib/track.ts (RULES_TRACK)` |
| Eén app | **uit** | Taal en Werkregels zijn twee aparte sporen. | vloertaal.nl/?nieuw=1 (uit met ?nieuw=0) | `src/lib/oneApp.ts (ONE_APP_LIVE)` |
| Tekenstijl "Inkt en kleur" | **aan** | De tekeningen hebben een inktlijn, warmere kleuren en geen glans. Veiligheidsborden blijven zoals ze zijn. | vloertaal.nl/?inkt=0 (weer aan met ?inkt=1) | `src/lib/inkStyle.ts (INK_LIVE)` |
| België: spoor Taal | **aan** | Wie België kiest, krijgt Vlaamse woorden en tips. | kan niet | `src/content/taalBe/live.ts (BE_TAAL_LIVE)` |
| België: spoor Werkregels | **aan** | Wie België kiest, krijgt de Belgische regels. | kan niet | `src/content/regels/be/live.ts (BE_RULES_LIVE)` |
| Regio Zuid-Limburg | **aan** | In Instellingen is de regio te kiezen, met de sociale kaart. | kan niet | `src/content/regio/index.ts (REGIONS_LIVE)` |

Omzetten: verander `true` of `false` in het bestand uit de laatste kolom, en zet een regel in het logboek (`src/content/updates.ts`).

### Wat een adres kan doen

| Adres op vloertaal.nl | Wat het doet |
| --- | --- |
| `?test` | Zet de knop Melden aan op deze telefoon. Uit met ?test=0. |
| `?nieuw=1` | Zet "Eén app" aan op deze telefoon. Uit met ?nieuw=0. |
| `?inkt=1` | Zet de tekenstijl "Inkt en kleur" aan op deze telefoon. Uit met ?inkt=0. |
| `?taal=nl` | Opent de start meteen op "Hoe goed spreek je Nederlands?" (Werkregels). |
| `?unit=pay` | Opent het lespad bij één onderwerp (een link van de begeleider). |
| `#begeleiders` | Opent de pagina voor begeleiders. |
| `#beheer` | Opent de beheerpagina (met wachtwoord). |

## 2. Wie krijgt wat

De hulptaal bepaalt de cursus. Deze tabel is het antwoord van de app zelf: één functie (`learnerOf` in `src/lib/learner.ts`) zegt per leerling wat die krijgt.

|  | **Taal** | **Werkregels** | **Taal met "Eén app" aan** |
| --- | --- | --- | --- |
| Kiest bij de start | een hulptaal (of alleen Engels) | "Ik spreek al wat Nederlands" (gokpagina of onder de lijst), daarna "Een beetje" of "Goed" | een hulptaal, op een telefoon met ?nieuw=1 |
| Welke cursus (lespad, onderwerpen, voortgang) | Taal | Werkregels | Taal |
| Leert Nederlands: woorden, zinnen, gesprekjes, met spreken, tempo en "Oefen samen" | ja | nee | ja |
| De cursus is de werkregels: verhalen, regelkaarten, "wat doe je?" | nee | ja | nee |
| Leest de app alleen in het Nederlands | nee | ja | nee |
| "Zo werkt het hier" bij de Taal-onderwerpen: de lessen van Werkregels erbij | nee | nee | ja |
| Wat "Herhaal vandaag" terugbrengt | woorden | regelvragen | woorden en regelvragen |
| Het tabblad Hulp | noodzinnen en tips | "Wie bel je?" en de regelkaarten | noodzinnen en tips |

Wat een leerling krijgt, vragen de schermen aan deze functie. Een test houdt tegen dat een bestand het rechtstreeks uit het spoor afleidt. Wat wel overal mag: de cursus als lijst opvragen ("geef de onderwerpen van Taal").

## 3. Wat de app uit zichzelf laat zien

Alles wat de leerling niet zelf opzoekt: een kaart, een vraag, een aanbod. Per plek staat wat voorgaat.

### Bij het openen van de app

In plaats van Route, één keer.

|  | Wat de leerling leest | Wanneer | Hoe vaak | In de code |
| --- | --- | --- | --- | --- |
| 1 | **Welkom terug** | Na een echte pauze (Bram zwaait: "Welkom terug!", de geleerde woorden en het record; sinds 19 december 2026 niet meer "Je reeks is gestopt"): de reeks was 3 dagen of langer, en de leerling oefende op minder dan 3 van de laatste 7 dagen. | Eén keer per gestopte reeks. | `stoppedToTell, src/lib/progress.ts` |

### Op Route: een vraag, als regel onder de volgende les

Hooguit één per dag (losse sleutel vloertaal:home-asked). De bovenste in deze lijst gaat voor. Een tik opent de vraag op een eigen pagina; de volgende les blijft altijd staan.

|  | Wat de leerling leest | Wanneer | Hoe vaak | In de code |
| --- | --- | --- | --- | --- |
| 1 | **Er is iets veranderd** | Een verandering in rechten, loon, ziekte, uitkering of veiligheid die na de eerste dag van de leerling in het logboek kwam. | Eén keer per melding (in de voortgang). | `noticeFor, src/lib/notice.ts` |
| 2 | **Wil je ook de werkregels leren?** | Alleen in Taal, als 80% van het eigen lespad af is. | Eén keer (in de voortgang). | `bridgeDue, src/lib/bridge.ts` |
| 3 | **Bewaar je voortgang** | Alleen op een telefoon die de voortgang kan kwijtraken, na 3 lessen. Daarna pas weer na 30 lessen. | Losse sleutel vloertaal:backup-nudge. | `nudgeDue, src/lib/backupNudge.ts` |
| 4 | **Waarom leer jij Nederlands?** | Na 3 lessen, tot de leerling antwoordt of het wegzet. | Eén keer (in de voortgang). | `reasonDue, src/lib/reason.ts` |

### Op Route: een oefening, als regel onder de volgende les

Alleen zolang er plek is: hooguit drie dingen om op te tikken. Niet als er al een vraag staat.

|  | Wat de leerling leest | Wanneer | Hoe vaak | In de code |
| --- | --- | --- | --- | --- |
| 1 | **Gelukt?** | De dag na "Probeer het vandaag op je werk" (niet na "Onthoud deze zin"). Na "Nog niet" de dag erna nog één keer. Ook als eerste kaart van "Herhaal vandaag" (dan is er op de startpagina vaak geen plek voor de regel). | Losse sleutel vloertaal:work-try-ask. | `geluktDue, src/lib/workTry.ts` |
| 2 | **Wat ken je al?** | De eerste toets: vanaf 1 les tot en met 3 lessen. De tweede: na 28 dagen of 3 onderwerpen. Ook na de uitslag van "Herhaal vandaag", als één vraag (anders is op dag 2 geen plek op de startpagina). | In de voortgang. | `toetsOffer, src/lib/toets.ts` |

### Op de uitslag na een les

Hooguit één vraag per scherm: van de vragen gaat de bovenste voor. De rijen eronder zijn geen vragen; bij elke rij staat voor welke vraag ze plaatsmaakt.

|  | Wat de leerling leest | Wanneer | Hoe vaak | In de code |
| --- | --- | --- | --- | --- |
| 1 | **Wil je sneller?** | Alleen in Taal, na 3 lessen achter elkaar zonder fout. | Eén keer (in de voortgang). | `paceAfterLesson, src/lib/pace.ts` |
| 2 | **Wat vind je van Vloertaal?** | Na de 3e en 15e les, met drie gezichtjes. | Losse sleutel vloertaal:gevoel. | `feelDue, src/lib/feel.ts` |
| 3 | **Oefen samen** | Alleen in Taal, na een les met gesprekjes. Maakt plaats voor "Wat vind je van Vloertaal?". | Elke keer. | `hasSamen, src/lib/samen.ts` |
| 4 | **Probeer het vandaag op je werk** | Na een les die de leerling voor het eerst doet. Past de zin niet op een gewone werkdag (ziek, brand, ontslag), dan staat er "Onthoud deze zin voor als het nodig is". Maakt plaats voor "Wil je sneller?" en "Wat vind je van Vloertaal?". | Hooguit één keer per dag (losse sleutel vloertaal:work-try). | `workTryFor, src/lib/workTry.ts` |

### Na de uitslag

Achter elkaar, in deze volgorde. Daarna terug naar Route.

|  | Wat de leerling leest | Wanneer | Hoe vaak | In de code |
| --- | --- | --- | --- | --- |
| 1 | **Een gesprek** | Alleen in Taal: de les maakte een onderwerp af dat een gesprek heeft. Het verhaal wacht dan op de volgende les. | Eén keer per onderwerp; daarna op de pagina van het onderwerp. | `hasGesprek, src/lib/gesprek.ts` |
| 2 | **Certificaat behaald** | De les maakte een onderwerp af. Daarna het certificaat of het spiekkaartje; bij het eerste certificaat in Taal "Voor je collega". | Eén keer per onderwerp (in de voortgang). | `afterLessonSteps, src/lib/afterLesson.ts` |
| 3 | **Het verhaal** | Alleen in Taal, vanaf de tweede oefendag: na de eerste les of herhaling van de dag een nieuw deel, 10 delen in totaal. "Later": hetzelfde deel op de volgende oefendag. | Eén deel per dag (in de voortgang). | `storyDue, src/lib/verhaal.ts` |
| 4 | **Dagen op rij** | Na de eerste les van de dag, als de reeks omhoog ging. Bij 3, 7, 14 en 30 dagen met een "Wist je dat?". Niet met "Rustig scherm". | Elke dag hooguit één keer. | `afterLessonSteps, src/lib/afterLesson.ts` |
| 5 | **Zo blijf je oefenen** | Het aanbod van een herinnering en de app op het beginscherm: na de eerste les, en nog een keer vanaf de 3e oefendag of bij een certificaat. Niet als er al een herinnering in de agenda staat. | Hooguit drie keer. "Nee, dank je" op de eerste dag is "nu niet"; daarna is het voorgoed (losse sleutel vloertaal.keepOffered). | `keepDueNow, src/lib/keepOffered.ts` |

### In een les of op een onderwerp

Kleine hulp, op het moment zelf.

|  | Wat de leerling leest | Wanneer | Hoe vaak | In de code |
| --- | --- | --- | --- | --- |
| 1 | **Doorgaan of klaar voor vandaag** | Alleen in Taal, halverwege "Herhaal vandaag": na alle woorden (minstens 4), als er daarna nog 3 of meer stappen zijn. Wie stopt, is klaar: de dag telt mee. | Elke herhaling één keer. | `breatherIn, src/lib/breather.ts` |
| 2 | **Zeg het samen** | Voor het opnemen: bij de eerste spreekoefening ooit, of als de leerling 2 spreekoefeningen achter elkaar oversloeg. | In de voortgang. | `chorusDue, src/lib/chorus.ts` |
| 3 | **Het handje doet het voor** | De eerste keer bij zin bouwen, paren verbinden en typen. Ook op de eerste klankkaart in een les: daar wijst het naar de luidspreker bij het woord, tot je hebt geluisterd. | Eén keer per soort oefening (losse sleutel vloertaal:shown-how). | `src/components/ShowHow.tsx` |
| 4 | **Ik ken dit al: korte check** | Op de pagina van een onderwerp: alleen in Taal, bij een deel van de thema's, na een goede eerste toets, als er nog lessen open zijn. | Eén check per onderwerp (in de voortgang). | `checkOffered, src/lib/instapCheck.ts` |

Wat voorgaat staat op twee plekken in de code, en de app leest ze zelf: `src/lib/momentOrder.ts` (de kaarten op Route, en de vragen en rijen op de uitslag) en `src/lib/afterLesson.ts` (na de uitslag). Deze lijst volgt die volgorde vanzelf.

Niet in deze lijst, want altijd aanwezig: de zin van Bram, de herhaling van vandaag, en in Werkregels de regel "Over deze regels".

## 4. Alle schermen

### De vier tabbladen onderaan

- Route: het lespad met de volgende les.
- Hulp: noodzinnen, tips, klanken, "Voor je begeleider", en meer Nederlands buiten de app.
- Instellingen.
- Over: wie erachter zit, privacy, wat is er nieuw.

### De start, één vraag per pagina

1. Kies je taal. Een telefoon in een hulptaal vraagt eerst "Polski?": Ja, "Ik spreek al wat Nederlands" of Andere taal. Onder de lijst staat de kaart "Ik spreek al wat Nederlands". Beide gaan naar "Hoe goed spreek je Nederlands?". "Een beetje" of "Goed" opent Werkregels, "Nog niet" gaat terug.
2. Man of vrouw: alleen in talen waar de aanspreekvorm verschilt.
3. Lees je makkelijk in je eigen taal? Alleen met een hulptaal die de telefoon kan voorlezen. "Nee" zet Voorlezen aan (ook in Instellingen > Lessen). Voorlezen werkt ook buiten de les: bij sector, land, herinnering, Gelukt?, Probeer het vandaag en Welkom terug zegt de app de vraag één keer vanzelf, en elk antwoord heeft een voorleesknop.
4. De code. Staat uit zolang alles open is voor iedereen.
5. In welke sector werk je (of wil je werken)? Onder de sectoren staat ook "Ik leer voor het dagelijks leven": dan komen eerst de lessen over je familie, de dokter, boodschappen en huis zoeken. Bij "Weet ik nog niet" staan de lessen van losse sectoren niet in de route, maar bij Andere sectoren.
6. In welk land werk je: Nederland of België? Wie voor het dagelijks leven leert, krijgt "Waar woon je?" (Nederland, Zuid-Limburg of België). Wie voor werk leert, krijgt die vraag één keer vlak voor de eerste les over wonen
7. Geen vraag maar een mededeling met één knop: wat je leert, staat alleen op deze telefoon.
8. Klaar: de app opent het lespad.

### Leren

| Scherm | Wat er staat | Hoe je er komt |
| --- | --- | --- |
| **Route (thuis)** | De volgende les, de herhaling van vandaag, en daaronder hooguit één regel met een vraag of aanbod. | De app opent hier. |
| **Een vraag van de startpagina** | Er is iets veranderd, De werkregels, Bewaar je voortgang of Waarom leer jij Nederlands?, op een eigen pagina. | De regel onder de volgende les op Route. |
| **Alle onderwerpen** | Elk onderwerp, op thema of op volgorde. | De link onderaan Route. |
| **Een onderwerp** | De lessen van één onderwerp. | Alle onderwerpen, of een link van de begeleider. |
| **Een les** | De oefeningen van één les, of de herhaling van vandaag. | Route of een onderwerp. |
| **Ik ken dit al: korte check** | Vijf vragen over een onderwerp. | De pagina van een onderwerp. |
| **Uitslag van de korte check** | Genoeg goed: de lessen van het onderwerp zijn afgevinkt. | Na de korte check. |
| **Luister op de werkvloer** | Een geluidsscène om naar te luisteren. | De pagina van een onderwerp. |
| **Mijn woorden** | De woorden van je lessen per onderwerp: plaatje, betekenis, het woord met luidspreker, en een rondje voor nieuw, bijna of zeker (het vakje in Herhaal vandaag). Alleen lezen. | Een tik op "N woorden" bovenaan de startpagina (taalcursus). |
| **Gelukt?** | Heb je de zin van gisteren op je werk gezegd? | De regel onder de volgende les op Route, of een tik op "Herhaal vandaag" (eerst Gelukt?, dan de herhaling). |
| **Gelukt!** | Bram zegt hoeveel zinnen je al op je werk hebt gezegd. | Na "Ja, gelukt". |

### Na de les

| Scherm | Wat er staat | Hoe je er komt |
| --- | --- | --- |
| **Uitslag** | Hoeveel goed, nieuwe woorden, de volgende les, en hooguit één vraag of aanbod. | Na elke les. |
| **Oefen samen** | De gesprekjes van de les, met z'n tweeën op één telefoon. | De uitslag. |
| **Een gesprek** | Een gesprek van 4 tot 6 zinnen uit de lessen. De ander zegt een zin, jij zegt jouw zin hardop. De tweede keer uit je hoofd. Er wordt niets opgenomen. | Na de uitslag van de laatste les van een onderwerp, of onderaan de pagina van een onderwerp dat af is. |
| **Certificaat behaald** | Het onderwerp is af. | Na de uitslag van de laatste les van een onderwerp. |
| **Certificaat** | Het certificaat van één onderwerp, om te laten zien of te delen. Vanuit Certificaat behaald met een gele Verder. | Certificaat behaald, of Instellingen. |
| **Spiekkaartje** | De vijf handigste zinnen van een onderwerp. | Certificaat behaald. |
| **Voor je collega** | Een kaart om aan een collega te laten zien. | Het eerste certificaat, of Hulp. |
| **Het verhaal** | Een kort deel van een vervolgverhaal, met een open eind. | Vanaf de tweede oefendag, na de eerste les of herhaling van de dag (alleen Taal). |
| **Dagen op rij** | De reeks ging omhoog. Bij 3, 7, 14 en 30 dagen met een "Wist je dat?". | Na de eerste les van de dag. |
| **Zo blijf je oefenen** | Het aanbod van een herinnering en de app op het beginscherm. Op Android eerst drie plaatjes voor de agenda: hij gaat open, tik op Opslaan, kom terug. | Eén keer, na een les. |

### Hulp

| Scherm | Wat er staat | Hoe je er komt |
| --- | --- | --- |
| **Hulp** | Het begin van het tabblad Hulp. In Werkregels: "Wie bel je?". | Het tabblad Hulp. |
| **Werkvloer-tips** | Hoe het hier gaat op het werk, en je rechten. | Hulp. |
| **Hoe zeg je het?** | Alle klankkaarten. | Hulp. |
| **Eén klank** | Eén klankkaart, met de mond. | Hoe zeg je het? |
| **Sociale kaart** | Instanties in de regio. Alleen met een regio gekozen. | Hulp. |
| **Het verhaal: de delen** | De delen die je al las, om terug te lezen. | Hulp, na het eerste deel. |
| **Meer Nederlands, buiten de app** | Tips om ook buiten de app Nederlands te oefenen, met links naar sites. In België ook IK DOE MEE. | Hulp. |

### Toets

| Scherm | Wat er staat | Hoe je er komt |
| --- | --- | --- |
| **Wat ken je al? (het aanbod)** | Doe de toets, of later. | De regel onder de volgende les op Route, of na de uitslag van "Herhaal vandaag" (als één vraag). |
| **Wat ken je al? (de toets)** | Ongeveer tien minuten. ✕ of terug opent eerst Pauze. | Het aanbod, of Instellingen. |
| **Uitslag van de toets** | Drie balken, voor en na. | Na de toets. |
| **De toets in Instellingen** | De uitslagen terugzien, of de toets doen. Tussen de eerste en de tweede toets: geen knop, de tweede komt later op de startpagina. | Instellingen. |

### Instellingen en over

| Scherm | Wat er staat | Hoe je er komt |
| --- | --- | --- |
| **Instellingen** | Het menu en alle pagina's eronder: taal, sector, geluid, tekst, voortgang bewaren. | Het tabblad Instellingen. |
| **Over** | Wie erachter zit, privacy, contact, de versie. | Het tabblad Over. |
| **Wat is er nieuw?** | Het logboek van veranderingen. | Onderaan Over. |

### Voor begeleiders

| Scherm | Wat er staat | Hoe je er komt |
| --- | --- | --- |
| **Laat zien hoe het gaat** | De begeleiderskaart: onderwerpen af, dagen geoefend, de toets. | Hulp of Instellingen. |
| **Voor begeleiders** | Een link per onderwerp om te sturen, en de demo. | Over, of vloertaal.nl/#begeleiders. |
| **Beheer** | Voor de eigenaar, met wachtwoord: het tegoed voor de stemmen, en elke les bekijken. | vloertaal.nl/#beheer. |

## 5. Wat de telefoon onthoudt

Alles blijft op de telefoon. Er gaat niets naar een server.

**In de reservekopie zit alleen de voortgang** (`vloertaal:v1`). De andere 54 plekken gaan niet mee naar een nieuwe telefoon.

### De voortgang (1)

| Wat de telefoon onthoudt | Hoe lang | Sleutel | Waar |
| --- | --- | --- | --- |
| Alles van de leerling in één bestand: hulptaal, sector, land, lessen die af zijn, woorden om te herhalen, dagen op rij, certificaten, de toets, en de meeste instellingen (kleur, lettergrootte, stem, tempo, rustig scherm). | blijft staan | `vloertaal:v1` | `src/lib/progress.ts` |

### Keuzes van de leerling (16)

| Wat de telefoon onthoudt | Hoe lang | Sleutel | Waar |
| --- | --- | --- | --- |
| De naam op het certificaat. | blijft staan | `vloertaal:cert-name` | `src/lib/certificate.ts` |
| Spreken oefenen aan of uit. | blijft staan | `vloertaal:speaking` | `src/lib/speaking.ts` |
| Tijd per woord: hoeveel tijd een nieuw woord krijgt (stap 0 tot 4; leeg = Normaal). | blijft staan | `vloertaal:word-time` | `src/lib/wordTime.ts` |
| "Laat de telefoon luisteren (proef)" aan of uit. | blijft staan | `vloertaal:listen` | `src/lib/listen.ts` |
| "Ik wil ook leren schrijven" aan of uit. | blijft staan | `vloertaal:learn-writing` | `src/lib/writing.ts` |
| Schrijven met lettertegels of met het toetsenbord. | blijft staan | `vloertaal:writing-input` | `src/lib/writing.ts` |
| Ook Engels laten zien naast de hulptaal. | blijft staan | `vloertaal:show-english` | `src/lib/english.ts` |
| Alle onderwerpen: op thema of op volgorde. | blijft staan | `vloertaal:topicsOrder` | `src/lib/topicsOrder.ts` |
| De pagina Over in eenvoudig Nederlands lezen. | blijft staan | `vloertaal:aboutNl` | `src/lib/aboutDutch.ts` |
| In de les ook de Nederlandse tekst tonen, voor de begeleider die meeleest. | blijft staan | `vloertaal:coach-nl` | `src/lib/coachDutch.ts` |
| De luisterknoppen voor de hulptaal verbergen (de knop bovenaan de les en de tips). | blijft staan | `vloertaal:say-off` | `src/components/HelpSay.tsx` |
| Oefen samen: de vertaling onder elke zin aan of uit. | blijft staan | `vloertaal:samen-help` | `src/components/Samen.tsx` |
| Het tijdstip van de herinnering in de agenda. | blijft staan | `vloertaal:reminder-time` | `src/lib/reminder.ts` |
| "Lessen op deze telefoon" aan of uit. | blijft staan | `vloertaal:offline-auto` | `src/lib/offline.ts` |
| De anonieme telling uitgezet. | blijft staan | `vloertaal:count-off` | `src/lib/count.ts` |
| Het niveau van de ingevulde code (volledig, proef of sneak preview). | blijft staan | `vloertaal.access` | `src/lib/access.ts` |

### Al gezien of al gevraagd (14)

| Wat de telefoon onthoudt | Hoe lang | Sleutel | Waar |
| --- | --- | --- | --- |
| De dag waarop Bram voor het laatst groette. | blijft staan | `vloertaal:greeted` | `src/lib/greeting.ts` |
| De dag waarop het welkomstgeluid voor het laatst klonk. | blijft staan | `vloertaal:welkom` | `src/lib/welcome.ts` |
| Bij welke lessen "Wat vind je van Vloertaal?" al is gevraagd. | blijft staan | `vloertaal:gevoel` | `src/lib/feel.ts` |
| Hoe vaak het aanbod van de herinnering en het beginscherm is getoond, of dat de leerling het niet meer wil. | blijft staan | `vloertaal.keepOffered` | `src/lib/keepOffered.ts` |
| De dag waarop de leerling voor het laatst een vraag op de startpagina beantwoordde (hooguit één per dag). | blijft staan | `vloertaal:home-asked` | `src/lib/momentOrder.ts` |
| Wanneer "Bewaar je voortgang" is getoond, en of het is weggetikt. | blijft staan | `vloertaal:backup-nudge` | `src/lib/backupNudge.ts` |
| De dag waarop "Probeer het vandaag op je werk" voor het laatst stond. | blijft staan | `vloertaal:work-try` | `src/lib/workTry.ts` |
| De zin waar "Gelukt?" nog naar vraagt, en van welke dag. | blijft staan | `vloertaal:work-try-ask` | `src/lib/workTry.ts` |
| Hoe vaak elke tip al is getoond (een tip staat er alleen de eerste paar keer). | blijft staan | `vloertaal:first-times` | `src/lib/firstTimes.ts` |
| Bij welke oefeningen het handje al heeft voorgedaan hoe het moet. | blijft staan | `vloertaal:shown-how` | `src/components/ShowHow.tsx` |
| De knop "Verder" is al een keer gebruikt (daarna staat er alleen een pijl). | blijft staan | `vloertaal:go-known` | `src/lib/goKnown.ts` |
| De regel "deze telefoon heeft geen Nederlandse stem" is getoond. | blijft staan | `vloertaal:no-voice-noted` | `src/components/RulesHelp.tsx` |
| De uitleg bij de knop Melden is getoond. | blijft staan | `vloertaal:report-hint` | `src/lib/report.ts` |
| Wanneer de browser voor het laatst is gevraagd de voortgang te bewaren. | blijft staan | `vloertaal:persist-asked` | `src/lib/install.ts` |

### Techniek (13)

| Wat de telefoon onthoudt | Hoe lang | Sleutel | Waar |
| --- | --- | --- | --- |
| Een les die halverwege is gestopt, om verder te gaan (hooguit een week). | blijft staan | `vloertaal:resume` | `src/lib/resume.ts` |
| Het onderwerp uit een link van de begeleider, tot het lespad het heeft getoond. | blijft staan | `vloertaal.linkedUnit` | `src/lib/unitLink.ts` |
| De les uit een link (de woordposters, ?les=), tot de app die heeft geopend. | blijft staan | `vloertaal:linked-lesson` | `src/lib/unitLink.ts` |
| Lessen die via een link zijn geopend: die blijven open, ook als de lessen ervoor nog niet gedaan zijn. | blijft staan | `vloertaal:link-opened` | `src/lib/unitLink.ts` |
| De lijst van onderwerpen die op de telefoon staan. | blijft staan | `vloertaal:offline` | `src/lib/offline.ts` |
| Het antwoord van de browser op de vraag om de voortgang te bewaren. | blijft staan | `vloertaal:persist` | `src/lib/install.ts` |
| Het nummer van de afspraak in de agenda. | blijft staan | `vloertaal:reminder-uid` | `src/lib/reminder.ts` |
| De versie van de afspraak in de agenda. | blijft staan | `vloertaal:reminder-seq` | `src/lib/reminder.ts` |
| Voor welke nieuwe versie de app al opnieuw is geladen. | tot het tabblad sluit | `vloertaal:update-for` | `src/lib/appUpdate.ts` |
| Wanneer de app voor het laatst opnieuw is geladen na een fout bij het laden. | tot het tabblad sluit | `vloertaal:update-reload` | `src/lib/appUpdate.ts` |
| De lessen en opnames die op de telefoon staan. | blijft staan (bestanden) | `vloertaal-offline-v1` | `src/lib/offline.ts` |
| De zin die de leerling insprak bij de toets, toen en nu. | blijft staan (opnames) | `vloertaal-toets` | `src/lib/toetsVoice.ts` |
| De eerste opname van een zin, voor "Toen en nu". | blijft staan (opnames) | `vloertaal-stem` | `src/lib/firstVoice.ts` |

### Anonieme telling (2)

| Wat de telefoon onthoudt | Hoe lang | Sleutel | Waar |
| --- | --- | --- | --- |
| Welke oefendagen (1, 2, 7, 14, 28) al zijn geteld. | blijft staan | `vloertaal:count-dagen` | `src/lib/count.ts` |
| Of "voor het eerst geopend" en "start af" al zijn geteld. | blijft staan | `vloertaal:count-eerste` | `src/lib/count.ts` |

### Voor testers en begeleiders (9)

| Wat de telefoon onthoudt | Hoe lang | Sleutel | Waar |
| --- | --- | --- | --- |
| De knop Melden aan (met ?test). | blijft staan | `vloertaal:tester` | `src/lib/report.ts` |
| "Eén app" aan op deze telefoon (met ?nieuw=1). | blijft staan | `vloertaal:nieuw` | `src/lib/oneApp.ts` |
| De tekenstijl "Inkt en kleur" aan op deze telefoon (met ?inkt=1). | blijft staan | `vloertaal:inkt` | `src/lib/inkStyle.ts` |
| De beheerpagina is geopend met het wachtwoord. | blijft staan | `vloertaal:admin` | `src/lib/adminLock.ts` |
| België aan tijdens het ontwikkelen (met ?be=1). | tot het tabblad sluit | `vloertaal:be` | `src/content/regels/be/live.ts` |
| Werkregels aan tijdens het ontwikkelen (met ?rules=1). | tot het tabblad sluit | `vloertaal:rules` | `src/lib/track.ts` |
| De demo voor begeleiders staat aan. | blijft staan | `vloertaal-demo:on` | `src/lib/demo.ts` |
| De eigen voortgang van de begeleider, weggezet tijdens de demo. | blijft staan | `vloertaal-demo:own` | `src/lib/demo.ts` |
| De demo is net gestopt. | tot het tabblad sluit | `vloertaal-demo:stopped` | `src/lib/demo.ts` |
