import type { RuleUnit } from '../types';

/**
 * Sectorlessen, vierde ronde (4 december 2026): de sector Dieren (src/content/sectors.ts `animals`,
 * in de groep "Zorg, kinderen en dieren"). 2 korte lessen, zelfde vorm en niveau als de sectorunits
 * in ./sector2.ts. Uit docs/werkregels-curriculum.md, deel 10; pas eerst het curriculum aan, dan
 * dit bestand. De Taal-tweelingen: u.livestock en u.animalcare (src/content/work.ts), met hun tips
 * in src/content/workTips.ts.
 *
 * "Wat zeg je?" staat in ../zegHetData.ts, de adviesregel in ../disclaimer.ts en "Wat kun je nu?" in
 * src/content/kunJeNu.ts, zoals bij de andere units.
 *
 * `// ⚖️ check:` markeert een feit dat de deskundige nakijkt (docs/werkregels-bronnen.md, §8). De
 * markering wordt nooit getoond of voorgelezen. `// Redactie:` is alleen voor de makers. Opgezocht
 * op 4 december 2026 uit kennis van de wet; overheidssites zelf zijn niet geopend.
 */

// Sector dieren · Werken met dieren (les D.1, D.2). Veehouderij (melkvee, varkens, kippen) en
// dierverzorging (dierenpension, asiel, dierenwinkel, de praktijk van de dierenarts). Sector Dieren
// (sectors.ts `animals`), Taal u.livestock en u.animalcare.
export const dierenUnit: RuleUnit = {
  id: 'r.dieren',
  title: 'Werken met dieren',
  emoji: '🐄',
  color: '#7d6a2e',
  lessons: [
    {
      // Les D.1 · Mest, gas en grote dieren
      id: 'r.l.dieren.1',
      title: 'Mest, gas en grote dieren',
      goal: 'Je gaat nooit in een mestkelder. Bij grote dieren blijf je rustig, en je staat er nooit vlak achter.',
      remember: 'Mest geeft gevaarlijk gas. Ga nooit in een mestkelder of silo.',
      // Wie kan je helpen: je leidinggevende of de boer · een ervaren collega · de
      //   preventiemedewerker · de Nederlandse Arbeidsinspectie.
      help: ['leidinggevende', 'collega', 'arbeidsinspectie'],
      steps: [
        {
          kind: 'scene',
          id: 'r.l.dieren.1.sc1',
          picture: 'Ivan in een koeienstal. Zijn collega staat bij een open luik in de vloer. Onder het luik ligt mest.',
          lines: [
            'Ivan werkt op een melkveebedrijf.',
            'Zijn collega Kees laat zijn telefoon vallen.',
            'De telefoon valt door een luik in de mestkelder.',
            'Kees zegt: "Hou jij de ladder even vast?"',
          ],
        },
        // ⚖️ check: Mest geeft gassen af (onder meer zwavelwaterstof); sommige ruik je niet, en ze
        //   kunnen je in seconden laten flauwvallen ⚖️ (Arbocatalogus Melkveehouderij en
        //   Varkenshouderij, mestgassen; RIVM en Arbeidsinspectie over ongevallen met mestgas).
        // ⚖️ check: Ga nooit in een mestkelder of silo ⚖️ (Arbobesluit, werken in besloten ruimten:
        //   art. 3.5e en 4.? nakijken; een besloten ruimte alleen met meting, een vergunning en een
        //   wacht; de Arbocatalogus zegt: nooit een mestkelder in). Redactie: geen gasnaam in de tekst.
        // Redactie: ook met beschermende spullen nooit erin (de Arbocatalogus; adembescherming met een
        //   filter helpt niet tegen te weinig zuurstof). Gratis PBM staat in r.veilig.
        {
          kind: 'rule',
          id: 'r.l.dieren.1.ru1',
          emoji: '🕳️',
          title: 'Mest geeft gevaarlijk gas. Ga nooit in een mestkelder of silo.',
          body: [
            'Mest geeft gas af. Sommig gas ruik je niet.',
            'Het gas kan je in een paar seconden laten flauwvallen.',
            'Ga nooit in een mestkelder, een mestsilo of een voersilo.',
            'Mixen jullie de mest? Blijf dan uit de stal.',
            'Ook met beschermende spullen ga je er nooit in.',
          ],
          rule: 'geschreven',
        },
        {
          kind: 'whatdo',
          id: 'r.l.dieren.1.wd1',
          situation: 'Kees wil de mestkelder in. Wat kan Ivan het beste doen?',
          options: [
            { id: 'a', text: 'Hij houdt de ladder vast. Het duurt maar even.', best: false, feedback: 'Dat snap ik. Maar het gas kan Kees in seconden laten flauwvallen.' },
            { id: 'b', text: 'Hij gaat zelf naar beneden. Hij is sneller.', best: false, feedback: 'Dan is het gas net zo gevaarlijk voor Ivan.' },
            { id: 'c', text: 'Hij zegt nee, en belt zijn leidinggevende.', best: true, feedback: 'Goed. Een telefoon is nooit je leven waard.' },
          ],
          why: 'In een mestkelder kan gas zitten dat je niet ruikt. Ga er nooit in, ook niet even.',
          whyMore: 'Valt iemand flauw bij de mest? Ga er niet achteraan. Bel 112, en roep hulp.',
        },
        // ⚖️ check: Bij het mixen van mest komt veel gas vrij; blijf uit de stal tot het klaar is ⚖️
        //   (Arbocatalogus Melkveehouderij, mest mixen: deuren open, niemand in de stal).
        {
          kind: 'truefalse',
          id: 'r.l.dieren.1.tf1',
          statement: 'Staan de deuren open? Dan mag je in de stal blijven als jullie de mest mixen.',
          answer: false,
          why: 'Bij het mixen komt veel gas vrij, ook met open deuren. Blijf buiten tot het klaar is.',
          whyMore: 'Je leidinggevende zegt wanneer je weer naar binnen mag.',
        },
        // Redactie: rustig bij grote dieren is een ongeschreven regel (Arbocatalogus: omgaan met vee).
        {
          kind: 'whatdo',
          id: 'r.l.dieren.1.wd2',
          situation: 'Ivan moet een koe naar een ander hok brengen. De koe is onrustig. Wat kan Ivan het beste doen?',
          options: [
            { id: 'a', text: 'Hij loopt vlak achter de koe, en duwt haar.', best: false, feedback: 'Een koe kan hard naar achteren trappen.' },
            { id: 'b', text: 'Hij praat rustig, en loopt schuin achter haar.', best: true, feedback: 'Goed. Zo ziet de koe hem, en schrikt ze niet.' },
            { id: 'c', text: 'Hij roept hard, zodat ze snel gaat lopen.', best: false, feedback: 'Dat snap ik. Maar dan schrikt de koe, en kan ze trappen.' },
          ],
          why: 'Grote dieren schrikken snel. Blijf rustig, en sta nooit vlak achter een koe of paard.',
          whyMore: 'Zorg dat je altijd weg kunt. Ga niet tussen een dier en de muur staan.',
        },
        // ⚖️ check: Je werkgever vertelt je wat de gevaren zijn, in een taal die je begrijpt ⚖️ (Arbowet
        //   art. 8: voorlichting en onderricht; de RI&E, art. 5).
        {
          kind: 'whoask',
          id: 'r.l.dieren.1.wa1',
          question: 'Je moet in de stal werken. Je weet niet of het gas gevaarlijk is. Wie vraag je het?',
          options: [
            { id: 'a', who: 'collega', best: false, feedback: 'Een collega weet het misschien niet goed. Vraag het je leidinggevende.' },
            { id: 'b', who: 'leidinggevende', best: true, feedback: 'Goed. Je leidinggevende moet je vertellen wat de gevaren zijn.' },
            { id: 'c', who: 'arbeidsinspectie', best: false, feedback: 'De Arbeidsinspectie controleert bedrijven. Vraag het eerst op je werk.' },
          ],
          why: 'Je werkgever vertelt je wat de gevaren zijn, en wat je moet doen.',
          whyMore: 'Dat moet in een taal die je begrijpt. Snap je het niet? Vraag het nog een keer.',
        },
        { kind: 'model', id: 'r.l.dieren.1.mo1', context: 'Een collega zegt: "Hou jij de ladder vast? Ik ga de mestkelder in."', nl: 'Nee, ga daar niet in. Daar kan gas zitten. Ik bel de leidinggevende.' },
      ],
    },
    {
      // Les D.2 · Een ziek dier, een beet en jij
      id: 'r.l.dieren.2',
      title: 'Een ziek dier, een beet en jij',
      goal: 'Je meldt meteen als een dier ziek of gewond is. Na een beet was je de wond, je zegt het, en je belt de huisarts.',
      remember: 'Een ziek of gewond dier? Meld het meteen. Geef nooit zelf medicijnen.',
      // Wie kan je helpen: je leidinggevende · de dierenarts (via je leidinggevende) · bij een beet
      //   die ontsteekt: de huisarts.
      help: ['leidinggevende', 'huisarts'],
      steps: [
        {
          kind: 'scene',
          id: 'r.l.dieren.2.sc1',
          picture: 'Sara in een dierenpension, bij een hok. Een hond ligt stil in de hoek. Zijn voerbak is nog vol.',
          lines: [
            'Sara werkt in een dierenpension.',
            'De hond Bello eet al twee dagen niet.',
            'Hij ligt de hele dag in de hoek.',
            'Een collega zegt: "Geef hem die pil maar. Die hielp de vorige hond ook."',
          ],
        },
        // ⚖️ check: Een dier dat ziek of gewond is, moet de nodige zorg krijgen; je mag een dier geen
        //   pijn of letsel geven zonder redelijk doel ⚖️ (Wet dieren art. 2.1, verbod, en art. 2.2,
        //   zorgplicht).
        // ⚖️ check: Alleen de dierenarts beslist over medicijnen ⚖️ (Wet dieren, hoofdstuk 2
        //   diergeneesmiddelen; Verordening (EU) 2019/6; Besluit diergeneesmiddelen: een middel op
        //   recept alleen zoals de dierenarts het voorschrijft). Redactie: "pil", geen soort middel.
        {
          kind: 'rule',
          id: 'r.l.dieren.2.ru1',
          emoji: '🩺',
          title: 'Een ziek of gewond dier? Meld het meteen. Geef nooit zelf medicijnen.',
          body: [
            'Een dier dat ziek of gewond is, moet zorg krijgen.',
            'Eet een dier niet, loopt het mank of ligt het stil? Meld het meteen.',
            'Alleen de dierenarts beslist over medicijnen.',
            'Een dier slaan of schoppen mag nooit.',
          ],
          rule: 'geschreven',
        },
        {
          kind: 'whatdo',
          id: 'r.l.dieren.2.wd1',
          situation: 'Wat kan Sara het beste doen met de pil?',
          options: [
            { id: 'a', text: 'Ze geeft Bello de pil. Die hielp de vorige hond ook.', best: false, feedback: 'Een medicijn voor de ene hond kan de andere ziek maken.' },
            { id: 'b', text: 'Ze wacht nog een paar dagen. Misschien gaat het over.', best: false, feedback: 'Dat snap ik. Maar Bello eet al twee dagen niet.' },
            { id: 'c', text: 'Ze schrijft op wat ze ziet, en belt haar leidinggevende.', best: true, feedback: 'Goed. Dan kan de dierenarts snel kijken.' },
          ],
          why: 'Alleen de dierenarts beslist over medicijnen. Wat jij ziet, helpt de dierenarts.',
          whyMore: 'Schrijf op welk dier het is, wat je ziet, en sinds wanneer.',
        },
        // ⚖️ check: Een dier slaan mag nooit ⚖️ (Wet dieren art. 2.1: geen pijn of letsel zonder
        //   redelijk doel; dierenmishandeling is strafbaar, art. 8.11).
        {
          kind: 'truefalse',
          id: 'r.l.dieren.2.tf1',
          statement: 'Een hond die bijt, mag je een klap geven. Dan leert hij het.',
          answer: false,
          why: 'Een dier slaan mag nooit. Het maakt een dier ook banger.',
          whyMore: 'Bijt een dier? Ga rustig weg, en zeg het tegen je leidinggevende. Misschien heeft het pijn.',
        },
        // Redactie: een beet of krab wassen en melden is een huisregel en goede zorg; een
        //   arbeidsongeval melden staat in r.veilig.
        // ⚖️ check: een beet door de huid: dezelfde dag de huisarts bellen (RIVM, ziek door dier: kat en
        //   hond; kans op ontsteking en tetanus). Geen wet: medisch advies.
        {
          kind: 'whatdo',
          id: 'r.l.dieren.2.wd2',
          situation: 'Een kat krabt Sara in haar hand. Het bloedt een beetje. Wat kan Sara het beste doen?',
          options: [
            { id: 'a', text: 'Ze wast de wond goed, en zegt het tegen haar leidinggevende.', best: true, feedback: 'Goed. Een krab van een dier kan snel ontsteken.' },
            { id: 'b', text: 'Ze doet er niks aan. Het is maar een krabje.', best: false, feedback: 'Dat snap ik. Maar een kleine wond kan toch ontsteken.' },
            { id: 'c', text: 'Ze doet er een pleister op, en werkt snel door.', best: false, feedback: 'Goed bedoeld. Maar was de wond eerst, en zeg het.' },
          ],
          why: 'Een beet of krab van een dier kan ontsteken. Was de wond met water en zeep.',
          whyMore: 'Een beet door de huid? Bel dezelfde dag de huisarts. Een krab die rood, dik of warm wordt? Ook.',
        },
        // ⚖️ check: Ben je zwanger? Dan moet je werkgever kijken of je werk veilig is; sommige ziektes
        //   van dieren zijn gevaarlijk voor een ongeboren kind ⚖️ (Arbobesluit art. 1.40 en 1.42:
        //   risico's voor zwangere werkneemsters; biologische agentia, art. 4.85 en verder; RIVM over
        //   toxoplasmose en Q-koorts). Redactie: geen namen van ziektes in de tekst.
        {
          kind: 'whoask',
          id: 'r.l.dieren.2.wa1',
          question: 'Je bent zwanger. Je werkt met schapen en katten. Tegen wie zeg je het op je werk?',
          options: [
            { id: 'a', who: 'collega', best: false, feedback: 'Een collega kan je werk niet veranderen. Zeg het je leidinggevende.' },
            { id: 'b', who: 'huisarts', best: false, feedback: 'De huisarts helpt je goed. Maar je werk verandert dan niet. Zeg het ook op je werk.' },
            { id: 'c', who: 'leidinggevende', best: true, feedback: 'Goed. Je werkgever moet dan kijken of je werk veilig is.' },
          ],
          why: 'Sommige ziektes van dieren zijn gevaarlijk voor de baby in je buik. Je werkgever moet je werk dan veilig maken.',
          whyMore: 'Je mag het al vroeg zeggen. Vraag het ook aan je huisarts.',
        },
        { kind: 'model', id: 'r.l.dieren.2.mo1', context: 'Bello eet al twee dagen niet. Je belt je leidinggevende.', nl: 'Bello eet al twee dagen niet. Hij ligt de hele dag stil.' },
      ],
    },
  ],
};

// Sector recreatie · Werken in hotel en recreatie (les RC.1, RC.2). Hotels, vakantieparken,
// campings, pretparken en evenementen. Sector Hotel en recreatie (sectors.ts `recreation`), Taal
// u.hotel en u.recreation. Oproepwerk staat al in r.contract, fooi in r.horeca (H.2).
export const recreatieUnit: RuleUnit = {
  id: 'r.recreatie',
  title: 'Werken in hotel en recreatie',
  emoji: '🎡',
  color: '#2b7a8a',
  lessons: [
    {
      // Les RC.1 · Attracties en het zwembad
      id: 'r.l.recreatie.1',
      title: 'Attracties en het zwembad',
      goal: 'Je bedient een attractie alleen na instructie. Bij gevaar in het water roep je meteen hulp.',
      remember: 'Bedien een attractie alleen na instructie. Bij gevaar: stop hem, en meld het.',
      // Wie kan je helpen: je leidinggevende of de chef van de attractie · een ervaren collega · de
      //   Nederlandse Arbeidsinspectie.
      help: ['leidinggevende', 'collega', 'arbeidsinspectie'],
      steps: [
        {
          kind: 'scene',
          id: 'r.l.recreatie.1.sc1',
          picture: 'Omar bij de ingang van een attractie in een pretpark. Zijn collega wijst naar het bedieningspaneel en loopt weg.',
          lines: [
            'Omar werkt in een pretpark.',
            'Hij helpt bij de wachtrij van een attractie.',
            'Zijn collega moet even naar de wc.',
            'Ze zegt: "Doe jij de knoppen even? Het is niet moeilijk."',
          ],
        },
        // ⚖️ check: Elke attractie moet gekeurd zijn ⚖️ (Warenwetbesluit attractie- en
        //   speeltoestellen: een attractie alleen in gebruik met een geldig certificaat van een
        //   aangewezen keuringsinstelling; artikel nakijken).
        // ⚖️ check: Je bedient een attractie alleen als je instructie hebt gehad ⚖️ (Warenwetbesluit
        //   attractie- en speeltoestellen: gebruiksvoorschriften en deskundig bedieningspersoneel;
        //   Arbowet art. 8: voorlichting en onderricht).
        {
          kind: 'rule',
          id: 'r.l.recreatie.1.ru1',
          emoji: '🎢',
          title: 'Bedien een attractie alleen na instructie. Bij gevaar: stop hem, en meld het.',
          body: [
            'Elke attractie moet gekeurd zijn.',
            'Je bedient een attractie alleen als je instructie hebt gehad.',
            'Kijk vóór elke rit of alle beugels dicht zijn.',
            'Zie of hoor je iets vreemds? Druk op de noodstop, en meld het.',
          ],
          rule: 'geschreven',
        },
        {
          kind: 'whatdo',
          id: 'r.l.recreatie.1.wd1',
          situation: 'Omar heeft nog nooit instructie gehad. Wat kan Omar het beste doen?',
          options: [
            { id: 'a', text: 'Hij doet het. Hij heeft zijn collega vaak zien werken.', best: false, feedback: 'Dat snap ik. Maar kijken is geen instructie.' },
            { id: 'b', text: 'Hij zegt nee, en laat de wachtrij even wachten.', best: true, feedback: 'Goed. Even wachten is beter dan een ongeluk.' },
            { id: 'c', text: 'Hij laat de gasten zelf hun beugel dichtdoen.', best: false, feedback: 'Iemand van het park moet elke beugel controleren.' },
          ],
          why: 'Een attractie bedien je alleen na instructie. Eén fout kan iemand zwaar verwonden.',
          whyMore: 'Je werkgever moet je leren hoe de attractie werkt, en wat je doet bij gevaar.',
        },
        // Redactie: zelf elke beugel nakijken is de huisregel van elk park (de gebruiksvoorschriften).
        {
          kind: 'truefalse',
          id: 'r.l.recreatie.1.tf1',
          statement: 'Een gast zegt dat zijn beugel dicht is. Dan hoef je niet meer te kijken.',
          answer: false,
          why: 'Je kijkt zelf naar elke beugel, ook als de gast zegt dat hij dicht is.',
          whyMore: 'Een gast weet niet altijd hoe de beugel goed dicht zit.',
        },
        // ⚖️ check: Verdrinken gaat snel en stil; eerst alarm (112 ⚖️), dan iets dat drijft, en alleen
        //   zelf het water in als het veilig is (Reddingsbrigade Nederland, "redden in vier stappen";
        //   geen wet: een veilige werkwijze).
        {
          kind: 'whatdo',
          id: 'r.l.recreatie.1.wd2',
          situation: 'Omar maakt het zwembad van het park schoon. Een kind spartelt in het water. Er is geen badmeester. Wat kan Omar het beste doen?',
          options: [
            { id: 'a', text: 'Hij roept hard om hulp, en gooit iets dat drijft.', best: true, feedback: 'Goed. Zo helpt hij snel, en blijft hij zelf veilig.' },
            { id: 'b', text: 'Hij kijkt eerst even of het kind alleen speelt.', best: false, feedback: 'Verdrinken gaat snel en stil. Wacht niet.' },
            { id: 'c', text: 'Hij springt erin, ook al kan hij niet goed zwemmen.', best: false, feedback: 'Goed bedoeld. Maar dan zijn er twee mensen in gevaar.' },
          ],
          why: 'Verdrinken gaat snel en stil. Roep hulp, laat iemand 112 bellen, en gooi iets dat drijft.',
          whyMore: 'Ga alleen het water in als je goed kunt zwemmen, en het veilig is.',
        },
        // ⚖️ check: Je werkgever vertelt je wat de gevaren zijn, in een taal die je begrijpt ⚖️ (Arbowet
        //   art. 8: voorlichting en onderricht).
        {
          kind: 'whoask',
          id: 'r.l.recreatie.1.wa1',
          question: 'Je moet morgen een nieuwe attractie bedienen. Je hebt nog geen instructie gehad. Tegen wie zeg je het?',
          options: [
            { id: 'a', who: 'collega', best: false, feedback: 'Een collega kan helpen, maar niet beslissen. Zeg het je leidinggevende.' },
            { id: 'b', who: 'arbeidsinspectie', best: false, feedback: 'De Arbeidsinspectie controleert bedrijven. Zeg het eerst op je werk.' },
            { id: 'c', who: 'leidinggevende', best: true, feedback: 'Goed. Je leidinggevende regelt de instructie.' },
          ],
          why: 'Je werkgever moet je leren hoe je veilig werkt, voordat je begint.',
          whyMore: 'Dat moet in een taal die je begrijpt. Snap je het niet? Vraag het nog een keer.',
        },
        { kind: 'model', id: 'r.l.recreatie.1.mo1', context: 'Een collega zegt: "Doe jij de attractie even? Ik moet naar de wc."', nl: 'Dat kan ik niet. Ik heb nog geen instructie voor deze attractie.' },
      ],
    },
    {
      // Les RC.2 · Gevonden spullen en lastige gasten
      id: 'r.l.recreatie.2',
      title: 'Gevonden spullen en lastige gasten',
      goal: 'Je geeft gevonden spullen altijd af. Valt een gast je lastig, dan zeg je het.',
      remember: 'Gevonden spullen geef je altijd af. Valt een gast je lastig? Zeg het.',
      // Wie kan je helpen: je leidinggevende · de vertrouwenspersoon, als je bedrijf die heeft · de
      //   vakbond.
      help: ['leidinggevende', 'vertrouwenspersoon'],
      steps: [
        {
          kind: 'scene',
          id: 'r.l.recreatie.2.sc1',
          picture: 'Lina in een hotelkamer, bij het bed. Ze houdt een gouden ring omhoog. Haar collega staat in de deur met de schoonmaakkar.',
          lines: [
            'Lina werkt in de schoonmaak van een hotel.',
            'In een kamer vindt ze een gouden ring.',
            'De gast is al weg.',
            'Haar collega zegt: "Neem hem mee. Die gast komt toch niet terug."',
          ],
        },
        // ⚖️ check: Wie iets vindt, moet het afgeven of melden ⚖️ (BW art. 5:5: de vinder geeft het
        //   aan de eigenaar of meldt het bij de gemeente; in een hotel neemt de werkgever dat over).
        // ⚖️ check: Iets houden dat je vindt, is strafbaar ⚖️ (Wetboek van Strafrecht art. 321,
        //   verduistering; nakijken of "verduistering van gevonden goed" een eigen artikel heeft).
        // ⚖️ check: Je werkgever moet je beschermen tegen ongewenst gedrag, ook van gasten ⚖️ (Arbowet
        //   art. 3 lid 2: psychosociale arbeidsbelasting, ook seksuele intimidatie en agressie door
        //   derden; Arbobesluit art. 2.15).
        {
          kind: 'rule',
          id: 'r.l.recreatie.2.ru1',
          emoji: '💍',
          title: 'Gevonden spullen geef je altijd af. Valt een gast je lastig? Zeg het.',
          body: [
            'Vind je iets van een gast? Geef het af bij de receptie of je leidinggevende.',
            'Zeg waar en wanneer je het vond.',
            'Iets houden dat je vindt, is strafbaar.',
            'Valt een gast je lastig? Je werkgever moet je beschermen, ook tegen gasten.',
          ],
          rule: 'geschreven',
        },
        {
          kind: 'whatdo',
          id: 'r.l.recreatie.2.wd1',
          situation: 'Wat kan Lina het beste doen met de ring?',
          options: [
            { id: 'a', text: 'Ze geeft hem af bij de receptie, en zegt welke kamer.', best: true, feedback: 'Goed. Zo krijgt de gast hem terug.' },
            { id: 'b', text: 'Ze legt hem in de la van het nachtkastje.', best: false, feedback: 'Dan kan hij zoekraken. Of iemand denkt dat jij hem nam.' },
            { id: 'c', text: 'Ze neemt hem mee. De gast komt toch niet terug.', best: false, feedback: 'Iets houden dat je vindt, is strafbaar. Je kunt je baan verliezen.' },
          ],
          why: 'Gevonden spullen geef je altijd af. Dat beschermt de gast, en jou.',
          whyMore: 'Het hotel schrijft op wat er gevonden is. De gast kan het terugvragen.',
        },
        // Redactie: wat het hotel later met een gevonden voorwerp doet, is een huisregel.
        {
          kind: 'truefalse',
          id: 'r.l.recreatie.2.tf1',
          statement: 'Een gevonden telefoon mag je houden als niemand hem na een maand ophaalt.',
          answer: false,
          why: 'Je geeft gevonden spullen af, ook als niemand ze ophaalt. Het hotel beslist wat ermee gebeurt.',
          whyMore: 'Wil je iets houden? Vraag het. Soms mag het, maar alleen met toestemming.',
        },
        {
          kind: 'whatdo',
          id: 'r.l.recreatie.2.wd2',
          situation: 'Een gast zegt steeds dingen over het lichaam van Lina. Hij wacht haar op in de gang. Wat kan Lina het beste doen?',
          options: [
            { id: 'a', text: 'Ze lacht het weg. Het is maar een gast.', best: false, feedback: 'Dat snap ik. Maar dit hoeft ze niet te accepteren.' },
            { id: 'b', text: 'Ze doet zijn kamer niet meer, en zegt niks.', best: false, feedback: 'Dan weet niemand waarom. En het gaat misschien door.' },
            { id: 'c', text: 'Ze zegt het meteen tegen haar leidinggevende.', best: true, feedback: 'Goed. Haar leidinggevende moet haar beschermen.' },
          ],
          why: 'Je werkgever moet je beschermen tegen ongewenst gedrag, ook van gasten.',
          whyMore: 'Schrijf op wat er gebeurde, en wanneer. Ga niet alleen naar zijn kamer.',
        },
        {
          kind: 'whoask',
          id: 'r.l.recreatie.2.wa1',
          question: 'Lina heeft het gezegd. Maar haar leidinggevende doet niks. Wie kan haar helpen?',
          options: [
            { id: 'a', who: 'collega', best: false, feedback: 'Een collega kan luisteren. Maar die kan niets veranderen.' },
            { id: 'b', who: 'vertrouwenspersoon', best: true, feedback: 'Goed. De vertrouwenspersoon luistert, en helpt verder.' },
            { id: 'c', who: 'uwv', best: false, feedback: 'Het UWV gaat over uitkeringen, niet over je werk.' },
          ],
          why: 'De vertrouwenspersoon helpt je. Wat je vertelt, blijft tussen jullie.',
          whyMore: 'Heeft je bedrijf geen vertrouwenspersoon? Vraag het bij de vakbond.',
        },
        { kind: 'model', id: 'r.l.recreatie.2.mo1', context: 'Je vond een ring in een hotelkamer. Je loopt naar de receptie.', nl: 'Ik heb deze ring gevonden in een kamer. Hij lag naast het bed.' },
      ],
    },
  ],
};
