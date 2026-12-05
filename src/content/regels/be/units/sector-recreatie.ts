import type { BeUnit } from '../types';

/**
 * Sector recreatie (België) · Werken in hotel en recreatie: de Belgische versie van de sectorunit
 * r.recreatie (src/content/regels/units/sector3.ts, `recreatieUnit`). Dezelfde regels; anders zijn
 * de wetten (het KB over attractietoestellen, de wet op gevonden voorwerpen, de Wet welzijn en de
 * Codex over psychosociale risico's) en de hulp. Een hotel valt meestal onder paritair comité 302
 * (horeca), een pretpark of camping vaak onder een ander comité. Dat staat niet in de les.
 *
 * `// ⚖️ check:` = een feit dat de deskundige nakijkt, met de bron. Opgezocht op 4 december 2026
 * uit kennis van de regels; economie.fgov.be, werk.belgie.be en de wetteksten zijn niet geopend.
 */
export const be: BeUnit = {
  unit: {
    id: 'r.be.recreatie',
    title: 'Werken in hotel en recreatie',
    emoji: '🎡',
    color: '#2b7a8a',
    lessons: [
      {
        // Les RC.1 · Attracties en het zwembad
        id: 'r.be.l.recreatie.1',
        title: 'Attracties en het zwembad',
        goal: 'Je bedient een attractie alleen na instructie. Bij gevaar in het water roep je meteen hulp.',
        remember: 'Bedien een attractie alleen na instructie. Bij gevaar: stop hem, en meld het.',
        // Wie kan je helpen: je leidinggevende of de verantwoordelijke van de attractie · een ervaren
        //   collega · de preventieadviseur.
        help: ['leidinggevende', 'collega', 'tsw'],
        steps: [
          {
            kind: 'scene',
            id: 'r.be.l.recreatie.1.sc1',
            picture: 'Omar bij de ingang van een attractie in een pretpark. Zijn collega wijst naar het bedieningspaneel en loopt weg.',
            lines: [
              'Omar werkt in een pretpark.',
              'Hij helpt bij de wachtrij van een attractie.',
              'Zijn collega moet even naar het toilet.',
              'Ze zegt: "Doe jij de knoppen even? Het is niet moeilijk."',
            ],
          },
          // ⚖️ check: een attractietoestel moet veilig zijn en geregeld nagekeken worden door een erkend organisme; de uitbater zorgt dat het personeel opgeleid is (KB van 18 juni 2001 betreffende de uitbating van attractietoestellen; FOD Economie; niet geopend) — TWIJFEL: of het KB sindsdien vervangen is
          // ⚖️ check: je werkgever geeft je informatie en opleiding over de gevaren (Wet welzijn 4 augustus 1996, art. 5; Codex boek I, titel 2)
          {
            kind: 'rule',
            id: 'r.be.l.recreatie.1.ru1',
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
            id: 'r.be.l.recreatie.1.wd1',
            situation: 'Omar heeft nog nooit instructie gehad. Wat kan Omar het beste doen?',
            options: [
              { id: 'a', text: 'Hij doet het. Hij heeft zijn collega vaak zien werken.', best: false, feedback: 'Dat snap ik. Maar kijken is geen instructie.' },
              { id: 'b', text: 'Hij zegt nee, en laat de wachtrij even wachten.', best: true, feedback: 'Goed. Even wachten is beter dan een ongeluk.' },
              { id: 'c', text: 'Hij laat de gasten zelf hun beugel dichtdoen.', best: false, feedback: 'Iemand van het park moet elke beugel controleren.' },
            ],
            why: 'Een attractie bedien je alleen na instructie. Eén fout kan iemand zwaar verwonden. Je werkgever moet je leren hoe de attractie werkt, en wat je doet bij gevaar.',
          },
          // ⚖️ check: zelf elke beugel nakijken staat in de veiligheidsinstructies van de uitbater (KB van 18 juni 2001 betreffende de uitbating van attractietoestellen: de uitbater zorgt voor een veilige werking; een huisregel van elk park)
          {
            kind: 'truefalse',
            id: 'r.be.l.recreatie.1.tf1',
            statement: 'Een gast zegt dat zijn beugel dicht is. Dan hoef je niet meer te kijken.',
            answer: false,
            why: 'Je kijkt zelf naar elke beugel, ook als de gast zegt dat hij dicht is. Een gast weet niet altijd hoe de beugel goed dicht zit.',
          },
          // ⚖️ check: verdrinken gaat snel en stil; eerst alarm (112), dan iets dat drijft, en alleen zelf het water in als het veilig is (geen wet: een veilige werkwijze; Rode Kruis Vlaanderen, eerste hulp bij verdrinking; niet geopend)
          {
            kind: 'whatdo',
            id: 'r.be.l.recreatie.1.wd2',
            situation: 'Omar maakt het zwembad van het park schoon. Een kind spartelt in het water. Er is geen redder. Wat kan Omar het beste doen?',
            options: [
              { id: 'a', text: 'Hij roept hard om hulp, en gooit iets dat drijft.', best: true, feedback: 'Goed. Zo helpt hij snel, en blijft hij zelf veilig.' },
              { id: 'b', text: 'Hij kijkt eerst even of het kind alleen speelt.', best: false, feedback: 'Verdrinken gaat snel en stil. Wacht niet.' },
              { id: 'c', text: 'Hij springt erin, ook al kan hij niet goed zwemmen.', best: false, feedback: 'Goed bedoeld. Maar dan zijn er twee mensen in gevaar.' },
            ],
            why: 'Verdrinken gaat snel en stil. Roep hulp, laat iemand 112 bellen, en gooi iets dat drijft. Ga alleen het water in als je goed kunt zwemmen, en het veilig is.',
          },
          {
            kind: 'whoask',
            id: 'r.be.l.recreatie.1.wa1',
            question: 'Je moet morgen een nieuwe attractie bedienen. Je hebt nog geen instructie gehad. Tegen wie zeg je het?',
            options: [
              { id: 'a', who: 'collega', best: false, feedback: 'Een collega kan helpen, maar niet beslissen. Zeg het je leidinggevende.' },
              { id: 'b', who: 'tsw', best: false, feedback: 'Die controleren bedrijven. Zeg het eerst op je werk.' },
              { id: 'c', who: 'leidinggevende', best: true, feedback: 'Goed. Je leidinggevende regelt de instructie.' },
            ],
            why: 'Je werkgever moet je leren hoe je veilig werkt, voordat je begint. Dat moet in een taal die je begrijpt. Snap je het niet? Vraag het nog een keer.',
          },
          { kind: 'model', id: 'r.be.l.recreatie.1.mo1', context: 'Een collega zegt: "Doe jij de attractie even? Ik moet naar het toilet."', nl: 'Dat kan ik niet. Ik heb nog geen instructie voor deze attractie.' },
        ],
      },
      {
        // Les RC.2 · Gevonden spullen en lastige gasten
        id: 'r.be.l.recreatie.2',
        title: 'Gevonden spullen en lastige gasten',
        goal: 'Je geeft gevonden spullen altijd af. Valt een gast je lastig, dan zeg je het.',
        remember: 'Gevonden spullen geef je altijd af. Valt een gast je lastig? Zeg het.',
        // Wie kan je helpen: je leidinggevende · de vertrouwenspersoon of de preventieadviseur
        //   psychosociale aspecten · de vakbond.
        help: ['leidinggevende', 'vertrouwenspersoon'],
        steps: [
          {
            kind: 'scene',
            id: 'r.be.l.recreatie.2.sc1',
            picture: 'Lina in een hotelkamer, bij het bed. Ze houdt een gouden ring omhoog. Haar collega staat in de deur met de poetskar.',
            lines: [
              'Lina werkt in de schoonmaak van een hotel.',
              'In een kamer vindt ze een gouden ring.',
              'De gast is al weg.',
              'Haar collega zegt: "Neem hem mee. Die gast komt toch niet terug."',
            ],
          },
          // ⚖️ check: wie iets vindt, geeft het af (wet van 30 december 1975 betreffende goederen gevonden buiten private eigendommen; in een hotel neemt de werkgever dat over) — TWIJFEL: of de wet ook in een hotel geldt
          // ⚖️ check: iets houden dat je vindt, is strafbaar (Strafwetboek art. 508, verduistering van gevonden zaken; nakijken: het nieuwe Strafwetboek van 2024 en de datum waarop het geldt)
          // ⚖️ check: je werkgever moet je beschermen tegen geweld en ongewenst seksueel gedrag, ook van gasten (Wet welzijn 4 augustus 1996, hoofdstuk Vbis; Codex boek I, titel 3: psychosociale risico's)
          {
            kind: 'rule',
            id: 'r.be.l.recreatie.2.ru1',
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
            id: 'r.be.l.recreatie.2.wd1',
            situation: 'Wat kan Lina het beste doen met de ring?',
            options: [
              { id: 'a', text: 'Ze geeft hem af bij de receptie, en zegt welke kamer.', best: true, feedback: 'Goed. Zo krijgt de gast hem terug.' },
              { id: 'b', text: 'Ze legt hem in de lade van het nachtkastje.', best: false, feedback: 'Dan kan hij zoekraken. Of iemand denkt dat jij hem nam.' },
              { id: 'c', text: 'Ze neemt hem mee. De gast komt toch niet terug.', best: false, feedback: 'Iets houden dat je vindt, is strafbaar. Je kunt je job verliezen.' },
            ],
            why: 'Gevonden spullen geef je altijd af. Dat beschermt de gast, en jou. Het hotel schrijft op wat er gevonden is. De gast kan het terugvragen.',
          },
          // ⚖️ check: wat er later met een gevonden voorwerp gebeurt, beslist de werkgever of de gemeente, niet de vinder (wet van 30 december 1975; een huisregel van het hotel)
          {
            kind: 'truefalse',
            id: 'r.be.l.recreatie.2.tf1',
            statement: 'Een gevonden telefoon mag je houden als niemand hem na een maand ophaalt.',
            answer: false,
            why: 'Je geeft gevonden spullen af, ook als niemand ze ophaalt. Het hotel beslist wat ermee gebeurt. Wil je iets houden? Vraag het. Soms mag het, maar alleen met toestemming.',
          },
          {
            kind: 'whatdo',
            id: 'r.be.l.recreatie.2.wd2',
            situation: 'Een gast zegt steeds dingen over het lichaam van Lina. Hij wacht haar op in de gang. Wat kan Lina het beste doen?',
            options: [
              { id: 'a', text: 'Ze lacht het weg. Het is maar een gast.', best: false, feedback: 'Dat snap ik. Maar dit hoeft ze niet te aanvaarden.' },
              { id: 'b', text: 'Ze doet zijn kamer niet meer, en zegt niks.', best: false, feedback: 'Dan weet niemand waarom. En het gaat misschien door.' },
              { id: 'c', text: 'Ze zegt het meteen tegen haar leidinggevende.', best: true, feedback: 'Goed. Haar leidinggevende moet haar beschermen.' },
            ],
            why: 'Je werkgever moet je beschermen tegen ongewenst gedrag, ook van gasten. Schrijf op wat er gebeurde, en wanneer. Ga niet alleen naar zijn kamer.',
          },
          {
            kind: 'whoask',
            id: 'r.be.l.recreatie.2.wa1',
            question: 'Lina heeft het gezegd. Maar haar leidinggevende doet niks. Wie kan haar helpen?',
            options: [
              { id: 'a', who: 'collega', best: false, feedback: 'Een collega kan luisteren. Maar die kan niets veranderen.' },
              { id: 'b', who: 'vertrouwenspersoon', best: true, feedback: 'Goed. De vertrouwenspersoon luistert, en helpt verder.' },
              { id: 'c', who: 'ziekenfonds', best: false, feedback: 'Je ziekenfonds helpt met geld als je ziek bent. Niet met dit.' },
            ],
            why: 'De vertrouwenspersoon helpt je. Wat je vertelt, blijft tussen jullie. Is er geen vertrouwenspersoon? Dan helpt de preventieadviseur psychosociale aspecten, of de vakbond.',
          },
          { kind: 'model', id: 'r.be.l.recreatie.2.mo1', context: 'Je vond een ring in een hotelkamer. Je loopt naar de receptie.', nl: 'Ik heb deze ring gevonden in een kamer. Hij lag naast het bed.' },
        ],
      },
    ],
  },
  zegHet: {
    'r.be.l.recreatie.1.mo1': [
      { text: 'Oké, ik doe het wel. Ik heb het vaak gezien.', feedback: 'Kijken is geen instructie. Zeg nee, en wacht.' },
      { text: 'Ga maar. Ik laat de gasten wel zelf instappen.', feedback: 'Dan kijkt niemand naar de beugels. Zeg nee.' },
    ],
    'r.be.l.recreatie.2.mo1': [
      { text: 'Hier is een ring. Ik weet niet meer waar ik hem vond.', feedback: 'Zeg welke kamer, en waar hij lag.' },
      { text: 'Ik vond een ring. Mag ik hem houden als niemand komt?', feedback: 'Geef hem eerst af. Het hotel beslist.' },
    ],
  },
  advice: {
    'r.be.l.recreatie.1.ru1': 'advice',
    'r.be.l.recreatie.2.ru1': 'advice',
  },
};
