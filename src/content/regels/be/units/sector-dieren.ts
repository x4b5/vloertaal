import type { BeUnit } from '../types';

/**
 * Sector dieren (België) · Werken met dieren: de Belgische versie van de sectorunit r.dieren
 * (src/content/regels/units/sector3.ts, `dierenUnit`). Dezelfde regels; anders zijn de wetten (de
 * Codex welzijn op het werk, het Vlaams Dierenwelzijnswetboek, de moederschapsbescherming) en de
 * hulp. Vlaamse woorden: mestput (in Nederland: mestkelder), landbouwbedrijf, arbeidsarts. Een
 * landbouwbedrijf valt meestal onder paritair comité 144 (landbouw); een dierenpension of asiel
 * vaak onder een ander comité. Dat staat niet in de les.
 *
 * `// ⚖️ check:` = een feit dat de deskundige nakijkt, met de bron. Opgezocht op 4 december 2026
 * uit kennis van de regels; werk.belgie.be, vlaanderen.be/dierenwelzijn en het FAGG zijn niet
 * geopend.
 */
export const be: BeUnit = {
  unit: {
    id: 'r.be.dieren',
    title: 'Werken met dieren',
    emoji: '🐄',
    color: '#7d6a2e',
    lessons: [
      {
        // Les D.1 · Mest, gas en grote dieren
        id: 'r.be.l.dieren.1',
        title: 'Mest, gas en grote dieren',
        goal: 'Je gaat nooit in een mestput. Bij grote dieren blijf je rustig, en je staat er nooit vlak achter.',
        remember: 'Mest geeft gevaarlijk gas. Ga nooit in een mestput of silo.',
        // Wie kan je helpen: je leidinggevende of de boer · een ervaren collega · de
        //   preventieadviseur · Toezicht op het Welzijn op het Werk.
        help: ['leidinggevende', 'collega'],
        steps: [
          {
            kind: 'scene',
            id: 'r.be.l.dieren.1.sc1',
            picture: 'Ivan in een koeienstal. Zijn collega staat bij een open luik in de vloer. Onder het luik ligt mest.',
            lines: [
              'Ivan werkt op een melkveebedrijf.',
              'Zijn collega Kees laat zijn telefoon vallen.',
              'De telefoon valt door een luik in de mestput.',
              'Kees zegt: "Hou jij de ladder even vast?"',
            ],
          },
          // ⚖️ check: mest geeft gassen af (onder meer zwavelwaterstof); sommige ruik je niet, en ze kunnen je in seconden laten flauwvallen (Codex welzijn op het werk, boek VI, titel 1: chemische agentia; de risicoanalyse van de werkgever; Preventagri en de landbouwsector over mestgassen; niet geopend 4 dec 2026)
          // ⚖️ check: een mestput of silo is een besloten ruimte: er alleen in met een meting, een werkvergunning en een wacht buiten (Codex boek III: arbeidsplaatsen, en de risicoanalyse; nakijken welk artikel besloten ruimten regelt) — TWIJFEL: de precieze bron in de Codex
          // Redactie: ook met beschermende spullen nooit erin (een filtermasker helpt niet tegen te weinig zuurstof). Gratis PBM staat in r.be.veilig.
          {
            kind: 'rule',
            id: 'r.be.l.dieren.1.ru1',
            emoji: '🕳️',
            title: 'Mest geeft gevaarlijk gas. Ga nooit in een mestput of silo.',
            body: [
              'Mest geeft gas af. Sommig gas ruik je niet.',
              'Het gas kan je in een paar seconden laten flauwvallen.',
              'Ga nooit in een mestput, een mestsilo of een voedersilo.',
              'Mixen jullie de mest? Blijf dan uit de stal.',
              'Ook met beschermende spullen ga je er nooit in.',
            ],
            rule: 'geschreven',
          },
          {
            kind: 'whatdo',
            id: 'r.be.l.dieren.1.wd1',
            situation: 'Kees wil de mestput in. Wat kan Ivan het beste doen?',
            options: [
              { id: 'a', text: 'Hij houdt de ladder vast. Het duurt maar even.', best: false, feedback: 'Dat snap ik. Maar het gas kan Kees in seconden laten flauwvallen.' },
              { id: 'b', text: 'Hij gaat zelf naar beneden. Hij is sneller.', best: false, feedback: 'Dan is het gas net zo gevaarlijk voor Ivan.' },
              { id: 'c', text: 'Hij zegt nee, en belt zijn leidinggevende.', best: true, feedback: 'Goed. Een telefoon is nooit je leven waard.' },
            ],
            // ⚖️ check: 112 is het noodnummer voor ambulance en brandweer, ook in België (112.be)
            why: 'In een mestput kan gas zitten dat je niet ruikt. Ga er nooit in, ook niet even. Valt iemand flauw bij de mest? Ga er niet achteraan. Bel 112, en roep hulp.',
          },
          // ⚖️ check: bij het mixen van mest komt veel gas vrij; blijf uit de stal tot het klaar is (de risicoanalyse van de werkgever; Preventagri over mest mixen; niet geopend)
          {
            kind: 'truefalse',
            id: 'r.be.l.dieren.1.tf1',
            statement: 'Staan de deuren open? Dan mag je in de stal blijven als jullie de mest mixen.',
            answer: false,
            why: 'Bij het mixen komt veel gas vrij, ook met open deuren. Blijf buiten tot het klaar is. Je leidinggevende zegt wanneer je weer naar binnen mag.',
          },
          {
            kind: 'whatdo',
            id: 'r.be.l.dieren.1.wd2',
            situation: 'Ivan moet een koe naar een ander hok brengen. De koe is onrustig. Wat kan Ivan het beste doen?',
            options: [
              { id: 'a', text: 'Hij loopt vlak achter de koe, en duwt haar.', best: false, feedback: 'Een koe kan hard naar achteren trappen.' },
              { id: 'b', text: 'Hij praat rustig, en loopt schuin achter haar.', best: true, feedback: 'Goed. Zo ziet de koe hem, en schrikt ze niet.' },
              { id: 'c', text: 'Hij roept hard, zodat ze snel gaat lopen.', best: false, feedback: 'Dat snap ik. Maar dan schrikt de koe, en kan ze trappen.' },
            ],
            why: 'Grote dieren schrikken snel. Blijf rustig, en sta nooit vlak achter een koe of paard. Zorg dat je altijd weg kunt.',
          },
          // ⚖️ check: je werkgever vertelt je wat de gevaren zijn, in een taal die je begrijpt (Wet welzijn 4 augustus 1996, art. 5; Codex boek I, titel 2: informatie en opleiding van de werknemers)
          {
            kind: 'whoask',
            id: 'r.be.l.dieren.1.wa1',
            question: 'Je moet in de stal werken. Je weet niet of het gas gevaarlijk is. Wie vraag je het?',
            options: [
              { id: 'a', who: 'collega', best: false, feedback: 'Een collega weet het misschien niet goed. Vraag het je leidinggevende.' },
              { id: 'b', who: 'leidinggevende', best: true, feedback: 'Goed. Je leidinggevende moet je vertellen wat de gevaren zijn.' },
              { id: 'c', who: 'tsw', best: false, feedback: 'Die controleren loon en uren. Vraag het eerst op je werk.' },
            ],
            why: 'Je werkgever vertelt je wat de gevaren zijn, en wat je moet doen. Dat moet in een taal die je begrijpt.',
          },
          { kind: 'model', id: 'r.be.l.dieren.1.mo1', context: 'Een collega zegt: "Hou jij de ladder vast? Ik ga de mestput in."', nl: 'Nee, ga daar niet in. Daar kan gas zitten. Ik bel de leidinggevende.' },
        ],
      },
      {
        // Les D.2 · Een ziek dier, een beet en jij
        id: 'r.be.l.dieren.2',
        title: 'Een ziek dier, een beet en jij',
        goal: 'Je meldt meteen als een dier ziek of gewond is. Na een beet was je de wond, je zegt het, en je belt de huisarts.',
        remember: 'Een ziek of gewond dier? Meld het meteen. Geef nooit zelf medicijnen.',
        // Wie kan je helpen: je leidinggevende · de dierenarts (via je leidinggevende) · bij een beet
        //   die ontsteekt: de huisarts of de huisartsenwachtpost · bij zwangerschap: de arbeidsarts.
        help: ['leidinggevende', 'huisarts'],
        steps: [
          {
            kind: 'scene',
            id: 'r.be.l.dieren.2.sc1',
            picture: 'Sara in een dierenpension, bij een hok. Een hond ligt stil in de hoek. Zijn voederbak is nog vol.',
            lines: [
              'Sara werkt in een dierenpension.',
              'De hond Bello eet al twee dagen niet.',
              'Hij ligt de hele dag in de hoek.',
              'Een collega zegt: "Geef hem die pil maar. Die hielp de vorige hond ook."',
            ],
          },
          // ⚖️ check: een dier dat ziek of gewond is, moet de nodige zorg krijgen; je mag een dier geen pijn of letsel geven zonder noodzaak (Vlaams Dierenwelzijnswetboek, 2024, dat de wet van 14 augustus 1986 vervangt; nakijken: datum van inwerkingtreding en artikelnummers) — TWIJFEL: welke tekst op 4 dec 2026 geldt
          // ⚖️ check: alleen de dierenarts beslist over medicijnen (Verordening (EU) 2019/6 diergeneesmiddelen; wet van 28 augustus 1991 op de uitoefening van de diergeneeskunde; FAGG; niet geopend)
          {
            kind: 'rule',
            id: 'r.be.l.dieren.2.ru1',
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
            id: 'r.be.l.dieren.2.wd1',
            situation: 'Wat kan Sara het beste doen met de pil?',
            options: [
              { id: 'a', text: 'Ze geeft Bello de pil. Die hielp de vorige hond ook.', best: false, feedback: 'Een medicijn voor de ene hond kan de andere ziek maken.' },
              { id: 'b', text: 'Ze wacht nog een paar dagen. Misschien gaat het over.', best: false, feedback: 'Dat snap ik. Maar Bello eet al twee dagen niet.' },
              { id: 'c', text: 'Ze schrijft op wat ze ziet, en belt haar leidinggevende.', best: true, feedback: 'Goed. Dan kan de dierenarts snel kijken.' },
            ],
            why: 'Alleen de dierenarts beslist over medicijnen. Wat jij ziet, helpt de dierenarts. Schrijf op welk dier het is, wat je ziet, en sinds wanneer.',
          },
          // ⚖️ check: een dier slaan mag nooit; dierenmishandeling is strafbaar (Vlaams Dierenwelzijnswetboek; nakijken: artikel)
          {
            kind: 'truefalse',
            id: 'r.be.l.dieren.2.tf1',
            statement: 'Een hond die bijt, mag je een klap geven. Dan leert hij het.',
            answer: false,
            why: 'Een dier slaan mag nooit. Het maakt een dier ook banger. Bijt een dier? Ga rustig weg, en zeg het tegen je leidinggevende. Misschien heeft het pijn.',
          },
          // ⚖️ check: een beet door de huid: dezelfde dag de huisarts bellen (RIVM en Gezondheid en Wetenschap, beet van een dier; kans op ontsteking en tetanus). Geen wet: medisch advies.
          {
            kind: 'whatdo',
            id: 'r.be.l.dieren.2.wd2',
            situation: 'Een kat krabt Sara in haar hand. Het bloedt een beetje. Wat kan Sara het beste doen?',
            options: [
              { id: 'a', text: 'Ze wast de wond goed, en zegt het tegen haar leidinggevende.', best: true, feedback: 'Goed. Een krab van een dier kan snel ontsteken.' },
              { id: 'b', text: 'Ze doet er niks aan. Het is maar een krabje.', best: false, feedback: 'Dat snap ik. Maar een kleine wond kan toch ontsteken.' },
              { id: 'c', text: 'Ze doet er een pleister op, en werkt snel door.', best: false, feedback: 'Goed bedoeld. Maar was de wond eerst, en zeg het.' },
            ],
            why: 'Een beet of krab van een dier kan ontsteken. Was de wond met water en zeep. Een beet door de huid? Bel dezelfde dag de huisarts. Een krab die rood, dik of warm wordt? Ook.',
          },
          // ⚖️ check: ben je zwanger? Dan moet je werkgever de risico's bekijken, met de arbeidsarts; sommige ziektes van dieren zijn gevaarlijk voor een ongeboren kind (Codex boek X, titel 5: moederschapsbescherming; boek VII: biologische agentia; nakijken: welke dieren en ziektes in de bijlagen staan)
          {
            kind: 'whoask',
            id: 'r.be.l.dieren.2.wa1',
            question: 'Je bent zwanger. Je werkt met schapen en katten. Tegen wie zeg je het op je werk?',
            options: [
              { id: 'a', who: 'collega', best: false, feedback: 'Een collega kan je werk niet veranderen. Zeg het je leidinggevende.' },
              { id: 'b', who: 'ziekenfonds', best: false, feedback: 'Je ziekenfonds helpt met geld. Maar je werk verandert dan niet. Zeg het op je werk.' },
              { id: 'c', who: 'leidinggevende', best: true, feedback: 'Goed. Je werkgever moet dan kijken of je werk veilig is.' },
            ],
            why: 'Sommige ziektes van dieren zijn gevaarlijk voor de baby in je buik. Je werkgever moet je werk dan veilig maken, met de arbeidsarts. Je mag het al vroeg zeggen.',
          },
          { kind: 'model', id: 'r.be.l.dieren.2.mo1', context: 'Bello eet al twee dagen niet. Je belt je leidinggevende.', nl: 'Bello eet al twee dagen niet. Hij ligt de hele dag stil.' },
        ],
      },
    ],
  },
  zegHet: {
    'r.be.l.dieren.1.mo1': [
      { text: 'Oké, ik hou de ladder vast. Wel snel zijn, hè.', feedback: 'In de mestput kan gas zitten. Houd hem tegen.' },
      { text: 'Doe maar. Ik ga ondertussen de koeien voederen.', feedback: 'Dan is Kees alleen bij het gas. Zeg nee, en bel.' },
    ],
    'r.be.l.dieren.2.mo1': [
      { text: 'Bello doet raar. Ik geef hem wel even een pil.', feedback: 'Geef geen medicijn zelf. Zeg wat je ziet.' },
      { text: 'Er is iets met een hond, denk ik. Weet ik niet precies.', feedback: 'Dat is vaag. Zeg welk dier, wat je ziet en sinds wanneer.' },
    ],
  },
  // "Wat kun je nu?": de Nederlandse zinnen, met mestput in plaats van mestkelder.
  kun: [
    ['Ik kan nee zeggen als iemand de mestput in wil.', '1F', 'gesprekken'],
    ['Ik kan melden dat een dier ziek is.', '1F', 'spreken'],
  ],
  advice: {
    'r.be.l.dieren.1.ru1': 'advice',
    'r.be.l.dieren.2.ru1': 'advice',
  },
};
