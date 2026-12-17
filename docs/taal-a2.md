# Meetlat: teksten op A2-niveau

*Opgesteld 29 oktober 2026, naar aanleiding van feedback van een NT2-docent. Bouwt voort op de
schrijfregels in [`werkregels-curriculum.md`](werkregels-curriculum.md#schrijfregels-checklist-voor-redactie).
Concept: de docent kijkt deze meetlat nog na.*

*Aangevuld 9 december 2026 (regel 1, 2 en 7, nieuw: regel 8 tot en met 10), nadat dezelfde docent
niveau 1 van Werkregels zin voor zin had nagelopen. Het patroon in haar opmerkingen: ze maakte onze
zinnen niet korter, maar vollediger.*

Vloertaal gaat uit van A2. Op dat niveau moet een tekst te volgen zijn zonder woordenboek. Deze
meetlat zegt wanneer een zin goed genoeg is, en wanneer hij korter of eenvoudiger moet.

Let op: deze meetlat gaat over hoe we teksten schrijven (vooral Werkregels, op 1F, ongeveer A2).
De Taal-route zelf gaat van A0 naar A1, op weg naar A2. Wie Taal afmaakt, heeft nog geen A2.
Daarom staat bij een A2-zin van "Wat kun je nu?" in de app "op weg naar A2"
([`kun-je-nu.md`](kun-je-nu.md)).

## De regels

1. **Korte zinnen.** Hooguit ongeveer 12 woorden per zin. Eén idee per zin. Twee ideeën? Twee zinnen.
   Kort is niet hetzelfde als eenvoudig: een hele zin van 9 woorden is makkelijker dan een halve
   van 5 (regel 8).
2. **Gewone woorden.** Geen woorden boven A2 als er een gewoon alternatief is. Liever een paar
   woorden meer dan één moeilijk woord.

   | Niet | Wel |
   |---|---|
   | Kevin twijfelt. | Kevin weet niet wat hij moet doen. |
   | Echt werk kost jou nooit geld. | Voor echt werk hoef jij zelf niet te betalen. |
   | eventueel, indien, mits | misschien, als, alleen als |
   | echter, desondanks | maar |
   | betreffende, inzake | over |
   | leidinggevende | baas |
   | beleefd, beleefder | met respect |

3. **Een vakwoord mag, met uitleg.** Hoort een woord bij het onderwerp (cao, loonstrook,
   proeftijd), dan blijft het staan. De eerste keer in een les staat er één korte uitlegzin bij.
4. **Zeg wat er gebeurt, niet wat er niet gebeurt.** Een zin met "nooit" of "geen" plus een
   abstract woord wordt een gewone zin over wat iemand doet (zie het voorbeeld hierboven).
5. **Eén persoon per vraag.** Het verhaal gaat over de leerling ("je")? Dan gaan de vraag en de
   antwoorden ook over "je". Gaat het verhaal over Kevin? Dan: "Wat kan Kevin het beste doen?" en
   antwoorden met "hij". De uitleg (waarom) blijft "je": dat is de regel voor de lezer zelf.
   `tests/rulesPerson.test.ts` controleert dit.
6. **Bedrijvende vorm.** "De baas betaalt je loon", niet "Je loon wordt betaald".
7. **Woorden die de stem slecht uitspreekt, vermijden.** Bijvoorbeeld "appje" klinkt als
   "eepeetje". Is er een gewoon alternatief ("bericht"), gebruik dat.
   Schrijf ook verder voor het oor. Een woord dat los staat, krijgt de vorm met klemtoon: "Zeg
   maar jij", niet "Zeg maar je". Een vraag is een hele zin, dan gaat de stem omhoog: "Is het
   duidelijk voor jou?", niet "Duidelijk?". Luister een nieuwe zin een keer af op een telefoon.
8. **Hele zinnen.** Geen kop, spreuk of losse woorden. In een zin staat wie wat doet, in de
   gewone volgorde. Een lezer die de taal al kent, vult een weggelaten woord vanzelf in; wie
   leert, kan dat nog niet.

   | Niet | Wel |
   |---|---|
   | Op tijd, en alles bij je | Ben je op tijd en heb je alles bij je? |
   | Je ID geef je nooit af. | Je baas mag je ID niet houden. |
   | Duidelijk? | Is het duidelijk voor jou? |

9. **Zeg wat je doet of zegt.** Niet de regel in het algemeen, maar de handeling, of de zin die
   de leerling zelf kan uitspreken.

   | Niet | Wel |
   |---|---|
   | Laat het weten vóór je dienst begint. | Bel of app je baas vóór je dienst begint. |
   | Knikken zonder te snappen geeft fouten. | Zeg gewoon: sorry, ik snap het nog niet. |

10. **Eén lijn per les.** Eén onderwerp tegelijk, niet door elkaar. De laatste zin van het
    verhaaltje stelt de vraag die de regelkaart beantwoordt, en de eerste vraag gaat over die
    kaart.

## Wat niet verandert

- **De feiten.** Een regel, bedrag, termijn of telefoonnummer blijft precies zoals hij is.
  Alles met ⚖️ blijft ongewijzigd, ook de opmerkingen in de code.
- **De vorm van een vraag.** Hetzelfde goede antwoord, op dezelfde plek (A, B of C). De foute
  antwoorden blijven geloofwaardig en ongeveer even lang als het goede.
- **De ids, de volgorde en de opbouw** van lessen en stappen.
- **De toon.** Rustig en volwassen, niet kinderachtig, niet belerend.

## Waar het geldt

Voorlopig alleen **Werkregels**: `src/content/regels/units/*.ts`. Dat spoor is alleen Nederlands
en heeft geen opgenomen stemmen, dus een zin aanpassen raakt niets anders.

**Niet** het taalspoor (`src/content/curriculum.ts`, `src/content/work.ts`, `src/i18n/`): daar hangt
aan elke zin een vertaling in tien hulptalen en vaak een opname. Een zin daar aanpassen is een
eigen besluit.

## Werkwijze per ronde

1. Eén bestand in `src/content/regels/units/` per ronde, één pull request per bestand.
2. Loop elke tekst langs de regels hierboven: `title`, `goal`, `remember`, scène, `situation`,
   `quote`, `options`, `feedback`, `body`, `why`.
3. Verander alleen wat een regel overtreedt. Een zin die al goed is, blijft staan.
4. Twijfel je of een nieuwe zin hetzelfde betekent? Verander hem niet, maar zet hem als vraag in
   de pull request.
5. Draai `npx tsc -b` en `npx vitest run`. Alles moet slagen. Pas geen test aan om hem te laten
   slagen, behalve als die test letterlijk een tekst controleert die je hebt veranderd.
6. In de pull request: een tabel **oud → nieuw → welke regel**, en apart de twijfelgevallen.
   Nooit zelf samenvoegen.

## Besluiten over de twijfelgevallen (16 december 2026, issue #124)

De eigenaar besliste over de twijfels van de eerste taalronde. Dit geldt ook voor latere rondes.

- **⚖️-zinnen:** alleen de woorden mogen anders, nooit het feit. Een ander voornaamwoord ("ik" → "je")
  of een gewoner woord ("instemming" → "akkoord gaan") mag. Een zin korter maken die daardoor iets
  anders kan betekenen, mag niet: lange ⚖️-zinnen wachten op een jurist.
- **"app" en "groepsapp"** blijven: zo zeggen mensen het. Het werkwoord **"appt"** niet, want de stem
  van de telefoon zegt het raar: schrijf "stuurt een bericht".
- **Een vakwoord: één uitleg per unit**, bij de eerste keer in die unit, niet in elke les.
  Voor cao: "In een cao staan afspraken over loon voor jouw soort werk." Voor loonstrook: "het
  overzicht van je loon".
- **Lijdende vorm mag** in een modelzin die je zo echt zegt ("Ik word anders behandeld") en in een
  kort label ("wordt nagekeken").
- **"niet"-zinnen mogen** als een positieve zin iets anders zegt ("Ze bedoelen het meestal niet
  onaardig") of als de wet het zo zegt ("De reden mag geen discriminatie zijn").
- **"in principe"** blijft in ⚖️-zinnen: "bijna altijd" is juridisch iets anders.
- **Een eenwoordzin als "Riskant." of "Begrijpelijk."** wordt een hele, gewone zin ("Pas op.",
  "Dat snap ik.").
- **Elke vraag eindigt met een vraagzin** ("Wat klopt?", "Wat kan Esra het beste doen?"), behalve
  als er een citaat na de situatie komt.
- **Een fout antwoord is ongeveer even lang als het goede** (`npm run taal`, "vorm · lengte
  antwoord"): niet korter dan twee derde, niet langer dan anderhalf keer.
- **Het taalspoor** (`work.ts`, `curriculum.ts`) blijft buiten deze regels: daar hangen vertalingen
  en opnames aan.
- **De oude concepten** (`werkregels-curriculum.md`, `entree-aanvulling.md`, `regio-zuid-limburg.md`)
  zijn historisch: de app zelf is de bron.
