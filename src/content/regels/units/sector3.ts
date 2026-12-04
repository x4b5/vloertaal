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
        // ⚖️ check: Je werkgever geeft deze spullen gratis ⚖️ (Arbobesluit art. 8.2 en 8.3).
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
            'Beschermende spullen krijg je gratis van je werkgever.',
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
      goal: 'Je meldt meteen als een dier ziek of gewond is. Na een beet was je de wond, en je zegt het.',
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
        // Redactie: een beet of krab wassen en melden is een huisregel en goede zorg (RIVM over
        //   kattenkrab en beten); een arbeidsongeval melden staat in r.veilig.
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
          whyMore: 'Wordt de wond rood, dik of warm? Ga dan naar de huisarts.',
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
          why: 'Sommige ziektes van dieren zijn gevaarlijk voor een baby. Je werkgever moet je werk dan veilig maken.',
          whyMore: 'Je mag het al vroeg zeggen. Vraag het ook aan je huisarts.',
        },
        { kind: 'model', id: 'r.l.dieren.2.mo1', context: 'Bello eet al twee dagen niet. Je belt je leidinggevende.', nl: 'Bello eet al twee dagen niet. Hij ligt de hele dag stil.' },
      ],
    },
  ],
};
