import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { allLessons } from '../src/content/curriculum';
import { allRegionUnits } from '../src/content/regio';
// The region's own file (in the app loaded only for a learner of the region): its units, tips and map.
import './regionLoaded';
import { tipForLesson } from '../src/content/culture';
import { clipUrl, setRecordedIndex } from '../src/lib/audio';
import { learnerCharacter, learnerVoice, voiceFor } from '../src/lib/voices';
import { colleaguesOf, tipCast } from '../src/components/Characters';

const elevenIndex = JSON.parse(readFileSync('public/audio-el/voices.json', 'utf8'));
const gender = Object.fromEntries((elevenIndex.voices as { key: string; gender: string }[]).map((v) => [v.key, v.gender]));
// With the chats of the regions' units (src/content/regio).
const chats = [...allLessons, ...allRegionUnits('taal').flatMap((u) => u.lessons)].flatMap((l) => l.dialogues ?? []);
/** Chat replies of the new units u.shop and u.numbers, and of the region unit "Jouw regio:
 *  Zuid-Limburg": recorded on the next 'Record ElevenLabs voices' run (the phone voice says them meanwhile). */
const PENDING_RECORDING = new Set<string>([
  // Add a new reply here until the next 'Record ElevenLabs voices' run.
  // Whole sentences in the rest of the route (docs/taal-drie-regels-niveau1.md, 12 December 2026):
  // changed lines, their old clips no longer play. Not recorded yet.
  'De doos moet op de pallet.',
  'Het is rechts, bij de stelling.',
  'Ja, mijn vorige baas is mijn referentie.',
  'Ik wil in juli drie weken op vakantie.',
  'Ik kom met de fiets. Ik fiets twintig minuten.',
  'De boor ligt in de bus, achterin.',
  'Ja, maar ik doe eerst mijn valbeveiliging aan.',
  'Bijna. Ik moet er nog twee doen.',
  'Ik ben om kwart over vier klaar.',
  'De plank is precies twee meter lang.',
  // Whole sentences at the start of the route (docs/taal-drie-regels-niveau1.md, 12 December 2026):
  // three replies changed. Not recorded: the owner decides first.
  'Nee, sorry. Ik heb nu geen tijd.',
  'Wij zijn met acht: zeven collega’s en ik.',
  'Nee, ik begin om negen uur.',
  // Every sector unit at four lessons (17 new lessons, 14 November 2026):
  'Negentig centimeter. Ik schrijf het op.',
  'Het hout moet in de container bij de ingang.',
  'Ja. De band stond een half uur stil.',
  'Hij is verward. Dat is anders dan gisteren.',
  'Niet alleen. Ik pak de tillift.',
  'Ja, ik breng ze meteen.',
  'Ja, chef. Ik kom eraan.',
  'Nee, daar werkt nog iemand.',
  'Nee, de rode is alleen voor de wc.',
  'Ik kijk even voor u in het magazijn.',
  'Ik begrijp het. Ik haal even mijn collega.',
  'Alleen de rode. De groene zijn nog niet rijp.',
  'We stoppen en gaan naar binnen.',
  'Nee. Ik meet het nog een keer.',
  'Nee, wacht. Het moet eerst afkoelen.',
  'De motor maakt een raar geluid.',
  'Nog niet. Het is een elektrische auto.',
  'Ik kijk even voor u in het magazijn.',
  'Ik begrijp het. Ik haal even mijn collega.',
  // Replies with "app": said "epp" from take 9 (src/lib/sayAs.ts APP_TAKE, 10 November 2026); the
  // older clips do not play until they are recorded again.
  'Oké, ik app in de pauze.',
  'Ja, ik reageer meteen in de app.',
  // New lesson "Moet het of mag het?" (l.mustmay, 8 November 2026):
  'Nee, dat is niet nodig. Het is vrijwillig.',
  'Ik ben het niet met je eens.',
  'Mijn dienst begint morgen om zeven uur.',
  // New lesson "Een ongeluk melden" (l.accident, 17 October 2026):
  'Hij is gevallen. Hij bloedt.',
  // New lesson "Werken via een uitzendbureau" (l.agency, 17 October 2026):
  'Ja, ik heb ze gisteren doorgegeven in de app.',
  // New lesson "Opdrachten van je leidinggevende" (l.task, 17 October 2026):
  'Bijna. Ik heb nog vijf minuten nodig.',
  // New lessons "De eerste dag: je weg vinden" (l.arrive) and "Dit heb ik nog niet geleerd" (l.notyet), 18 October 2026:
  'Ik ben nieuw. Ik begin vandaag.',
  'Kun je het eerst voordoen?',
  // New unit "Slimme apps en AI" (u.ai, 19 October 2026):
  'Ja, ik heb het geschreven met hulp van AI.',
  'Liever niet, er staan namen van klanten in.',
  'Ik bel je eerst op je oude nummer.',
  'Kan ik er met een mens over praten?',
  // New sector unit "In de kas" (u.kas, 30 October 2026):
  'Ik heb vier rijen gedaan. Ik moet er nog twee doen.',
  'Nee, nog niet. Die is net bespoten.',
  // New unit "Getallen en gegevens" (u.data) and the lessons l.permit, l.kids, l.body and
  // l.jobends (30 October 2026):
  'Haddad. Zal ik het spellen?',
  'Het is maandag drie juni.',
  'Nee, dan heb ik taalles. Woensdag kan ik wel.',
  'De kinderopvang belde. Mijn zoon heeft koorts.',
  'In mijn rug. Ik heb een zware doos getild.',
  'Wat is de opzegtermijn van mijn huurcontract?',
  // Entree in the Taal track (30 October 2026): the replies of the 17 new lessons.
  'Bijna. Wat betekent dit woord op de werkbon?',
  'Bijna. Kamer vier zat op slot.',
  'Bij het zagen kunnen er stukjes in mijn oog komen.',
  'Is de stroom eraf? Anders wacht ik op de elektricien.',
  'Ja. Waar liggen de winterbanden?',
  'Eerst vraag ik het aan de chef. De klant moet akkoord zijn.',
  'Maandag. Eerst tekenen we de POK.',
  'Oké. Kunt u laten zien hoe het sneller kan?',
  'Ja. Ik heb mijn stempas en mijn ID.',
  'Ja, hier is het. Wat is er aan de hand?',
  'Nee, mijn wachtwoord werkt niet.',
  'Ja. Ik bel de ICT-afdeling.',
  'Ik kan goed voor mensen zorgen. Thuis zorg ik voor mijn moeder.',
  'Ik wil de bbl doen. Dan werk ik en leer ik.',
  'Nog niet. Ik lees hem eerst na.',
  'Nee, dank je. Achteraf betalen is ook een schuld.',
  'Nee, dank je. Ik werk niet onder invloed.',
  // New lessons "Brandalarm en ontruimen" (l.alarm) and "Getallen" (l.counting), 4 November 2026:
  'Nee, mijn collega is er nog niet.',
  'Zeventig. Zeven, nul.',
  // New lesson "Kort en duidelijk" (l.clear), 4 November 2026:
  'Ja. Ik heb nog één vraag.',
  // New sector unit "Vervoer en bezorging" (u.delivery) and "Voedselverwerking" (l.food), 5 November 2026:
  'Ja. Wilt u hier even tekenen?',
  'Nee, dan heb ik geen tijd voor mijn pauze.',
  'Hierna komt een product zonder noten.',
  // New lessons "Je goed voelen op het werk" (l.feelwell) and "Een nieuwe collega helpen" (l.newcolleague), 5 November 2026:
  'Niet zo goed. Ik lig vaak wakker.',
  'Mooi. Laat eens zien.',
  // New lesson "Weer aan het werk na ziekte" (l.backtowork), 5 November 2026:
  'Ja, het gaat beter. Ik doe het rustig aan.',
  // New unit "Goed communiceren" (u.communicate), 5 November 2026:
  'De scanner doet het niet. Ik heb een nieuwe nodig.',
  'Echt? Of was dat een grapje?',
  'Sorry, het is erg druk. Wat moet eerst?',
  'Goedemorgen. U belde mij? Sorry, ik heb het gemist.',
  'Ja hoor. Wat is er?',
  // New unit "Feedback en overleg" (u.feedback), 5 November 2026:
  'Ja, graag. Ik wil het goed doen.',
  'Netjes! Alleen de dozen staan scheef.',
  'Ja. Wanneer komt het nieuwe rooster?',
  // Logistiek at four lessons per unit (l.picking, l.loading, l.vancheck, l.delay, 14 November 2026):
  'Het is gang drie, vak twaalf.',
  'Nee, er moet nog folie om.',
  'Nee, de spiegel is kapot.',
  'Bij de omleiding. Ik ben tien minuten later.',
  // "Hulp vragen" at four lessons (l.howto, l.mayask, l.whereis, 14 November 2026):
  'Nee, dat weet ik nog niet.',
  'Ja. Heb je even tijd?',
  'Nee. Kun je het aanwijzen?',
  // "Instructies", a new basis unit (u.do: l.putdown, l.onoff, l.fillempty, l.order, 14 November 2026):
  'Ja. Waar moet ik het zetten?',
  'Nee. Ik doe hem nu dicht.',
  'Ja. Ik maak hem leeg.',
  'Ja. Eerst dit, en dan?',
  // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026):
  'De mixer staat bij de emmer, naast de deur.',
  'Je begint in het midden, op de hartlijn.',
  'Nee, wacht nog een dag.',
  // l.paint, l.prep, "Metselen, hout en vastmaken" and three lessons of Rekenen (20 November 2026):
  'Pak de brede kwast voor de muur en het penseel voor de hoekjes.',
  'Nee, je moet eerst schuren en het gat dichtmaken.',
  'Ik heb nog één pallet. Dat is genoeg voor vandaag.',
  'Kijk op de lagenmaatlat.',
  'Je hebt de kapzaag nodig voor dit kleine stuk.',
  'Ja, de winkelhaak past precies.',
  'Aan de lader, hij is bijna vol.',
  'Je maakt hem vast met twee pluggen en twee schroeven.',
  'Nee, een rechthoek. Hij is langer dan breed.',
  'De hoek is vijfenveertig graden. Dat is de helft van een rechte hoek.',
  'De vloer is vier bij vijf meter. Dat is twintig vierkante meter.',
  // "Machines en gereedschap" (u.machines, 21 November 2026):
  'De sensor ziet de doos niet goed.',
  'Elk uur één. Schrijf het op de lijst.',
  'Twaalf. Dat staat op de lijst.',
  'We smeren de machine elke maandag, voor de eerste dienst.',
  // "Elektra, leidingen en metaal" (u.install, 21 November 2026):
  'Bruin gaat bij bruin en blauw gaat bij blauw.',
  'Nee, dat doet de elektricien.',
  'Een beetje. Ik draai hem nog wat vaster.',
  'Er zit nog een braam aan.',
  // "Assemblage en montage" (u.montage, 21 November 2026):
  'Stap vier. Kijk op de werkinstructie.',
  'Tot de momentsleutel klikt.',
  'Nee, je mag nooit onder een hangende last staan.',
  'Nee, er zit een barst in.',
  // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026):
  'Het zaad moet een halve centimeter diep, niet dieper.',
  'Nee, nog te groen. Laat hem hangen.',
  'Het scherm is dicht, en de ramen ook.',
  'Nee, dat is een sluipwesp. Die helpt ons.',
  'Ja, het profiel is bijna weg.',
  'Vier liter. Kijk daarna op de peilstok.',
  'Ja, hij is te dun.',
  'Kijk op de werkorder.',
  // The new sectors Groen and Facilitair (23 November 2026):
  'Ja, maar haal eerst de stenen weg.',
  'Alleen de dode takken moeten eraf.',
  'De heg moet tot het touw blijven, niet lager.',
  'Nog niet. Eerst krijg je een cursus.',
  'Nee, dat is een plant. Laat hem staan.',
  'De plant moet achter in het perk, bij de muur.',
  'Nee, wacht. Er komt een vrachtwagen.',
  'Dat weet ik niet. Vraag het aan de gemeente.',
  'Een moment. Ik bel haar even.',
  'Uw jas kan in de garderobe, naast de lift.',
  'Het pakket is voor Financiën, op de tweede verdieping.',
  'Om tien uur. Zorg dat alles klaarstaat.',
  'De verwarming is kapot. De monteur komt morgen.',
  'Ja, de batterij is bijna leeg.',
  'Naar kamer twaalf. Kijk op de plattegrond.',
  'Nee, iedereen is weg. Ik sluit af.',
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026):
  'Ja. Er stond een raam open bij de achterdeur.',
  'Sorry, zonder pas mag u niet naar binnen.',
  'Een man bij het hek. Ik stuur een collega.',
  'Wat er gebeurde, waar en hoe laat.',
  'Nee, ik mis nog twee mensen van de lijst.',
  'De AED hangt bij de ingang, naast de lift.',
  'Nee. Dat doet de politie.',
  'U hebt hier een huisverbod.',
  'Nee, alle sieraden gaan af.',
  'Nee, daar zitten noten in.',
  'De deur staat open. Doe hem snel dicht.',
  'Laat het aan de ploegleider zien.',
  'Vijfhonderd gram. Kijk op de weegschaal.',
  'Over tien dagen. Kijk op de lijst.',
  'Nog niet. Ik moet nog naspoelen.',
  'Zo weten we dat het eten veilig is.',
  'Nee, je stapt in de cabine.',
  'Ja, ik sta links. Kijk in je spiegel.',
  'Bij het restafval. Er zit vet op.',
  'Was de wond goed. En zeg het tegen mij.',
  'De matras moet in de container voor grofvuil, achteraan.',
  'Ik weet het niet. Zet hem apart.',
  'Nee. Eerst gaat de stroom eraf.',
  'Alleen als de chauffeur je ziet.',
  'Om tien uur. Het staat in de app.',
  'Nee, hij heeft een allergie. Kijk op de lijst.',
  'Ja, sinds één uur. Ik kijk zo weer even.',
  'Ja, aan tafel. Daarna ruim je hem op.',
  'Zijn oma. Ze staat op de lijst.',
  'Ja, ze heeft een bult. Ik bel haar moeder.',
  'Hij is erg warm. Ik ga hem temperaturen.',
  'Ja, maar zeg het eerst tegen een collega.',
  // The five units of 23 November 2026 (Schoonmaak, Horeca, Zorg, Winkel, uitzendwerk):
  'Nog niet. Er is een toilet verstopt.',
  'Nog vier. Dan is mijn lijst klaar.',
  'Nee, meer is niet beter. Ik gebruik de maatbeker.',
  'Ja. Ik stuur je een bericht als ik klaar ben.',
  'Ja, chef. In ringen of in blokjes?',
  'Dat weet ik niet zeker. Ik kijk op de allergenenlijst.',
  'Het staat op de pass. Ik breng het nu.',
  'Ja hoor. Ik pak het pinapparaat.',
  'Dat is goed. Zal ik u aan de wastafel helpen?',
  'Ja. Ze heeft vandaag bijna niet geplast.',
  'Goedemorgen, de thuiszorg. Mag ik binnenkomen?',
  'Met het glijlaken lukt dat. Ik pak het even.',
  'Dat kan. Heeft u het bonnetje nog?',
  'Bijna. Ik moet nog facen.',
  'Ja hoor. Hier is mijn bonnetje.',
  'Sorry, we zijn gesloten. Morgen zijn we om acht uur open.',
  'Ja. Hoe laat moet ik er zijn?',
  'Oké. Heeft u ander werk voor mij?',
  'Mag dat? Dat vraag ik eerst na.',
  'Dat is heel kort. Ik vraag eerst advies.',
  // The basis units at four lessons (23 November 2026): their 26 new lessons.
  'Laat hem even liggen. Ik haal hulp.',
  'Nee. Hij reageert niet.',
  'Oké. Welke dag moet ik werken?',
  'Mijn lunchpauze is om twaalf uur. Ik heb een half uur.',
  'Ik bel over uw vacature. Is die nog open?',
  'Jammer. Mag ik vragen waarom?',
  'Dan vraag ik meteen een nieuwe aan.',
  'In een nieuwe woning. Hier is mijn nieuwe adres.',
  'Dat staat bovenaan, naast mijn naam.',
  'Kan ik dat op papier krijgen?',
  'Liever in juli. Dan is mijn familie thuis.',
  'Ja, de eerste week ben ik thuis.',
  'Nee, ik voel me niet lekker. Mag ik naar huis?',
  'Ja. Mag ik een kopie?',
  'Dat mag niet. Ik vraag hulp.',
  'Ja, maar mijn baas mag het niet horen.',
  'Ik rij. Om zes uur haal ik je op.',
  'Mijn trein viel uit. Ik heb je een bericht gestuurd.',
  'Ik kijk nog één keer op de checklist.',
  'Ja. Ik doe alles uit en de deur op slot.',
  'Ik was ziek. Ik heb de school en het bedrijf gebeld.',
  'Eerst mijn diploma halen. Dan zoek ik werk.',
  'Leuk om kennis te maken! Ik ben Ali.',
  'Ja. Ik wil graag met de leraar praten.',
  'Nee, liever niet. Ik wil niet online.',
  'Vraag het eerst aan de ICT-afdeling.',
  // "Veiligheid op het werk" and the VOG lesson (23 November 2026).
  'Dat staat op het veiligheidsblad. Ik zoek het op.',
  'Het is klein. Ik pak de brandblusser.',
  'Ik. Ik ben de mangatwacht.',
  'Nee. Ik wacht nog op de mail van Justis.',
  // "Operator in de procesindustrie" (u.process, 23 November 2026):
  'Het niveau in tank twee is te hoog.',
  'Nee, wacht. Het slot van de monteur zit er nog op.',
  'Pomp drie viel uit. Het staat in het logboek.',
  'Nee. Hier is explosiegevaar.',
  // The eight new lessons of 26 November 2026:
  'Dat klopt. Mag ik een betalingsregeling?',
  'Dank je. Ik maak hem meteen open.',
  'Nee, het gaat niet. Ik ga het melden.',
  'Ze komen voor mij op als er een probleem is.',
  'Nee. Gebruik stoffer en blik.',
  'Nog niet. Het lab test het monster.',
  'Bijna alles. Waar was de kantine ook alweer?',
  'Nee, dat mag ik niet. Ik heb er geen opleiding voor.',
  // The four new lessons of 27 November 2026:
  'Bijna. Waar moet mijn handtekening?',
  'Met Ali. Wilt u mij zo snel mogelijk terugbellen?',
  'Ik wil graag mijn heftruckcertificaat halen.',
  'Een jaar geleden. Ik wil graag een controle.',
  // "Wat is er gebeurd?" (u.past, 4 December 2026):
  'Ja. En ik heb de kantine ook opgeruimd.',
  'Ik. Ik heb het meteen gemeld.',
  'Ik was ziek. Ik heb om zeven uur gebeld.',
  'Goed. We hebben hard gewerkt.',
  // "Waarom? Een reden geven" (u.reason, 4 December 2026):
  'Ik ben te laat, want er is een staking.',
  'Omdat de vloer nat is. Zo glijd je niet uit.',
  'Er ligt water op de vloer. Daarom moet je even omlopen.',
  'Zodat de chauffeur ons goed ziet.',
  // "Basis" (u.basis, 5 December 2026): words, sentences and chats.
  'Ja. Wij helpen ze.',
  'Nee, sorry. Nu niet.',
  'Nee, wij zijn met vier.',
  'Ja, dat kan. Wat moet ik doen?',
  'Acht: zeven collega’s en ik.',
  'Nee, om negen uur.',
  'Ik ben achttien.',
  'Ja, veel. Maar het is niet moeilijk.',
  // The four new lessons of 4 December 2026:
  'Ja. Ik ga jullie missen!',
  'Er knippert een rood lampje. Ik stuur je een foto.',
  'Ja hoor. Wat moet ik nu eerst doen?',
  'Dank je. Volgende keer let ik beter op.',
  // "Klanten helpen" (u.customers, 4 December 2026):
  'Op de tweede verdieping. Neem de lift en ga dan linksaf.',
  'Dat weet ik niet zeker. Ik vraag het even aan mijn baas.',
  'Wat vervelend. Ik haal mijn baas erbij.',
  'Ongeveer een uur. Daarna ruim ik alles netjes op.',
  // Dieren (u.livestock and u.animalcare, 4 December 2026):
  'Ja, en ik heb de drinkbakken gecontroleerd.',
  'We gaan de mest mixen. Dan komt er gevaarlijk gas vrij. Blijf buiten.',
  'Nummer 312. Haar melk gaat niet in de melktank.',
  'Nee, dat mag niet. Zo komt er geen dierziekte binnen.',
  'Max. Neem een korte riem, hij trekt hard.',
  'Liever niet. Ze is bang en krabt snel.',
  'Hij eet niet en ligt de hele dag stil. Ik heb het opgeschreven.',
  'Goed. Ze heeft goed gegeten en veel gespeeld.',
  // Hotel en recreatie (u.hotel and u.recreation, 4 December 2026):
  'Ja, ik breng meteen een nieuwe koffiekan.',
  'Er zit een vlek in. Dat geven we niet aan een gast.',
  'Natuurlijk. Hoe laat past het u?',
  'Die lag in kamer 12. Ik geef hem af bij de receptie.',
  'Bij de ingang staan de containers. Ik loop even met u mee.',
  'Nee, sorry. Het is voor zijn veiligheid.',
  'Dat mag ik niet beslissen. Ga even naar de kassa bij de ingang.',
  'Blijf rustig. Wat heeft hij aan? Ik meld het meteen.',
  // "Veiligheid" at five lessons (l.lift, l.nearmiss, 5 December 2026):
  'Ja. Op drie tillen we tegelijk.',
  'Nee, maar het ging bijna mis.',
  // The fourth lesson of "Klanken" (l.vowels, 5 December 2026):
  'We eten vis met peen en aardappels.',
  // "Werken op hoogte" (l.height, 5 December 2026):
  'Ja. Ik houd hem vast tot je beneden bent.',
  // The language critic of the whole course (5 December 2026):
  'Laat hem even gaan liggen. Ik haal hulp.',
  'Bij het papier. Haal er eerst het eten uit.',
  // The third own units of Techniek and Garage (u.homeinstall and u.evbike, 6 December 2026):
  'Eerst kijk ik in de kruipruimte. Daarna leg ik het uit.',
  'Nee, dat doet de monteur. Ik bel hem nu.',
  'Er is een storing. Ik bel mijn baas.',
  'Nee, je gaat nooit alleen het dak op. En doe eerst je harnas aan.',
  'Nee, ik ben niet bevoegd. Dat mag alleen Mark.',
  'Nee, afgekeurd. Het profiel van de banden is te laag.',
  'Bijna. Ik haal de beschermhoezen er nog af.',
  'Ja. Eerst pomp ik hem op, dan zoek ik het gat.',
  // The third own units of Voedingsindustrie and Logistiek (u.foodintake and u.stock, 6 December 2026):
  'Nee, die sturen we terug.',
  'Nee, die komt net uit de oven. Hij is heet.',
  'Zet hem eerst uit. Nooit met je hand erin!',
  'De oudste. Die staat vooraan.',
  'Niet terug op voorraad. Ik vraag het aan de teamleider.',
  'Veertig. Maar op de lijst staat vijftig.',
  'Ik heb een artikel overgeslagen. Het vak was leeg.',
  'Niet aanraken. Ik meld het meteen.',
]);


describe('"you" in the chats follow the gender question', () => {
  beforeAll(() => setRecordedIndex(elevenIndex, null));

  it('is a man (Bram, a male voice) for "man", Amina (a female voice) otherwise', () => {
    expect(learnerCharacter('m')).toBe('bram');
    for (const g of ['f', 'x', undefined, null] as const) expect(learnerCharacter(g)).toBe('amina');
    expect(learnerVoice('m')).toBe('piper:thijmen');
    expect(learnerVoice('f')).toBe('piper:ariel');
    expect(learnerVoice('x')).toBe('piper:ariel');
    expect(learnerVoice(undefined)).toBe(voiceFor('amina'));
  });

  it('plays every chat reply in a voice of the learner\'s gender (a missing clip falls back to the same gender)', () => {
    expect(chats.length).toBeGreaterThan(20);
    for (const [g, want] of [['m', 'male'], ['f', 'female'], ['x', 'female']] as const) {
      for (const d of chats) {
        if (PENDING_RECORDING.has(d.reply.nl)) continue;
        const url = clipUrl(d.reply.nl, learnerVoice(g));
        expect(url, `${g} ${d.reply.id}`).toBeDefined();
        expect(gender[url!.split('/')[2]], `${g} ${d.reply.id} ${url}`).toBe(want);
      }
    }
    // Thijmen lacks the harvest lines: another male voice says them.
    expect(clipUrl('Tot morgen!', learnerVoice('m'))).toContain('/thijmen/');
  });

  it('never makes the learner the colleague they talk to', () => {
    expect(colleaguesOf(undefined)).toEqual(['bram', 'henk', 'jada']);
    expect(colleaguesOf('f')).toEqual(['bram', 'henk', 'jada']);
    expect(colleaguesOf('m')).not.toContain('bram');
    for (const l of allLessons) {
      const tip = tipForLesson(l.id);
      if (!tip) continue;
      expect(tipCast(tip, 'm'), tip.id).not.toBe('bram');
      expect(tipCast(tip, 'f'), tip.id).not.toBe('amina');
      expect(tipCast(tip, undefined), tip.id).toBe(tipCast(tip, 'x'));
    }
  });
});
