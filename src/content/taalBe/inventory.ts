/**
 * The inventory of the language track for Belgium (Vlaanderen), docs/taal-belgie.md: every unit,
 * lesson and tip of the Dutch course, with what changes in Belgium.
 *
 *   A  holds in Belgium too: nothing changes (the tips say "here", not "Dutch").
 *   B  a few words or one fact differ (loonstrook → loonbrief, DigiD → itsme, uitzendbureau →
 *      interimkantoor): a B change in the unit's file (`lines`, and a Belgian tip).
 *   C  wholly different (Meedoen in Nederland, DigiD, toeslagen, Entree): a new lesson or unit.
 *
 * Per lesson two marks: its items (words, sentences, the chat) and its "Zo werkt het hier" tip
 * ('-': a lesson without a tip). A tip whose only Dutch part is the closing line ("… or the
 * Juridisch Loket") is A: the Belgian course swaps that line by itself (src/content/taalBe/index.ts
 * beClosing). This table drives the line "Dit gaat over Nederland. In België is het anders." for a
 * lesson or tip that has no Belgian version yet, and tests/taalBe.test.ts checks that a written
 * unit file covers every B and C of its unit.
 */
export type BeKind = 'A' | 'B' | 'C';

export interface BeLessonInventory {
  items: BeKind;
  tip: BeKind | '-';
  why: string;
}

export interface BeUnitInventory {
  /** C: the unit itself is about the Netherlands (its title too); else the most of its lessons. */
  kind: BeKind;
  lessons: Record<string, BeLessonInventory>;
}

const L = (items: BeKind, tip: BeKind | '-', why = ''): BeLessonInventory => ({ items, tip, why });

export const TAAL_BE_INVENTORY: Record<string, BeUnitInventory> = {
  'u.firstday': { kind: 'B', lessons: {
    'l.hello': L('A', 'B', 'tip "Je of u": in Vlaanderen zeg je op het werk vaker "u" (en tussen collega’s soms "ge")'),
    'l.people': L('A', 'A'),
    'l.pronouns': L('A', '-'),
    'l.arrive': L('B', 'A', 'de kantine heet in Vlaanderen vaak de refter (zelfde plaatje)'),
    'l.haveandbe': L('A', '-'),
  } },
  'u.help': { kind: 'A', lessons: {
    'l.understand': L('A', 'A', 'de tip zegt "Supervisors here" (was "Dutch supervisors")'),
    'l.howto': L('A', 'A'),
    'l.mayask': L('A', 'A'),
    'l.whereis': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: in Vlaanderen zegt men ook "de refter" (de kantine; de zin en de tip noemen de kantine)'),
  } },
  // "Basis" (5 December 2026): the small words and the numbers 1 to 20, the same in Belgium. No tips.
  'u.basis': { kind: 'A', lessons: {
    'l.onetofour': L('A', '-'),
    'l.mustcan': L('A', '-'),
    'l.fivetoeight': L('A', '-'),
    'l.ninetotwelve': L('A', '-'),
    'l.fourteen': L('A', '-'),
    'l.twenty': L('A', '-'),
  } },
  'u.do': { kind: 'A', lessons: {
    'l.putdown': L('A', 'A'),
    'l.onoff': L('A', 'A'),
    'l.fillempty': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: "kuisen" naast "schoonmaken"'),
    'l.order': L('A', 'A'),
  } },
  'u.tools': { kind: 'B', lessons: {
    'l.translate': L('A', 'A'),
    'l.understood': L('A', 'A'),
    'l.keeplearning': L('B', 'B', 'het Taalhuis → de praattafel; een cursus Nederlands via het Agentschap Integratie en Inburgering (in Brussel het Huis van het Nederlands); NOS Jeugdjournaal → Karrewiet (VRT)'),
    // 4 December 2026: a photo of a problem, the same in Belgium (no law, no body).
    'l.photo': L('A', 'A', 'nakijken: de bijlage, wazig ("onscherp")'),
  } },
  // "Veiligheid" became "Veiligheid" (u.safety) and "Als het misgaat" (u.emergency) on 8 November 2026.
  'u.safety': { kind: 'A', lessons: {
    'l.gear': L('A', 'A'),
    'l.danger': L('A', 'A'),
    'l.notyet': L('A', 'A'),
    // "Veiligheid" at five lessons (5 December 2026): lifting and near-accidents, the same in Belgium.
    'l.lift': L('A', 'A'),
    'l.nearmiss': L('A', 'A', 'in Vlaanderen hoor je vaker "het bijna-ongeval" (nakijken door een Vlaamse NT2-docent)'),
  } },
  'u.emergency': { kind: 'B', lessons: {
    'l.alarm': L('A', 'A', 'geen BHV’er in de les of de tip; in Vlaanderen hoor je ook evacueren en de vluchtweg (nakijken door een Vlaamse NT2-docent)'),
    'l.accident': L('B', 'B', 'de BHV’er → de EHBO’er; Nederlandse Arbeidsinspectie → Toezicht op het Welzijn op het Werk; arbeidsongevallenverzekeraar'),
    // First aid and 112 (23 November 2026): the same in Belgium (112 is the European number); no BHV’er.
    'l.wound': L('A', 'A'),
    'l.callhelp': L('A', 'A'),
  } },
  'u.warehouse': { kind: 'B', lessons: {
    'l.things': L('A', 'B', 'tip "Direct is not rude": Vlaamse collega’s zijn vaak minder direct'),
    'l.directions': L('A', 'A'),
    'l.picking': L('A', 'A'),
    'l.loading': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: in Vlaanderen zegt men vaak "de transpallet" (de pompwagen) en "de camion" (de vrachtwagen wordt begrepen)'),
    // 26 November 2026: training for the reach truck, walkways and the cold: the same in Belgium
    // (codex welzijn op het werk boek IV titel 2 en boek III).
    'l.orderpick': L('A', 'A', 'nakijken: de reachtruck, de orderpicker, de picklijst, het looppad ("de looproute"), de thermokleding ("de koudekledij")'),
  } },
  'u.data': { kind: 'B', lessons: {
    'l.counting': L('A', 'A', 'getallen zijn in Vlaanderen dezelfde'),
    'l.details': L('B', 'B', 'de Belastingdienst → FOD Financiën; BSN → rijksregisternummer; payslip → loonbrief'),
    'l.dates': L('A', 'A'),
    // 27 November 2026: the words, sentences and chat hold in Belgium too (no BSN in them); the tip
    // names the BSN and who may ask for it: NL-only for now (BE_LESSON_TODO).
    'l.forms': L('A', 'B', 'het BSN → het rijksregisternummer (wie het mag vragen: de Belgische regels, de Gegevensbeschermingsautoriteit); de Belastingdienst → FOD Financiën; het Informatiepunt Digitale Overheid → de bibliotheek, het digipunt; nakijken: het vakje ("het hokje"), aankruisen; nog te schrijven (BE_LESSON_TODO)'),
  } },
  'u.time': { kind: 'B', lessons: {
    'l.shift': L('A', 'A'),
    'l.sick': L('A', 'B', 'vaak een ziektebriefje, soms vanaf de eerste dag (het arbeidsreglement zegt wanneer)'),
    // The basis units at four lessons (23 November 2026): how it goes at work, the same in Belgium.
    'l.roster': L('A', 'A', 'nakijken: "de rooster-app" en "invallen" (ook "vervangen")'),
    'l.breaks': L('A', 'A'),
  } },
  'u.sounds': { kind: 'A', lessons: {
    // The sound cards of "Hoe zeg je het?" at the start (src/content/klankMond.ts) hold in Vlaanderen too: the same vowels.
    'l.shortlong': L('A', '-', 'klankkaarten a en aa: dezelfde klinkers'),
    'l.roundsounds': L('A', '-', 'klankkaarten uu en oe: dezelfde klinkers'),
    'l.pbgk': L('A', '-'),
    'l.vowels': L('A', '-', 'in Vlaanderen zegt men vaker "de wortel" dan "de peen" (nakijken door een Vlaamse NT2-docent)'),
  } },
  'u.teamwork': { kind: 'B', lessons: {
    'l.speakup': L('A', 'B', '"Dutch colleagues prefer to hear it directly": in Vlaanderen vaker voorzichtig'),
    'l.agree': L('A', 'A'),
    'l.task': L('A', 'B', '"In the Netherlands a supervisor …"'),
    'l.clear': L('A', 'A', 'de tip zegt "At work here" (niet "in the Netherlands"): eerst de kern geldt ook in Vlaanderen, al verpakt men het daar vaak wat voorzichtiger (nakijken door een Vlaamse NT2-docent)'),
    // 26 November 2026: the first weeks. The tip says "some contracts start with a trial period":
    // true in Belgium too (no proeftijd for most contracts since 2014, but still for a student
    // contract and interim work).
    'l.firstweeks': L('A', 'A', 'nakijken: de rondleiding, de begeleider, het notitieboekje ("het notaboekje"), meelopen'),
    'l.newcolleague': L('A', 'A', 'inwerken en de kast zeg je in Vlaanderen ook; de tip noemt geen land (nakijken door een Vlaamse NT2-docent)'),
  } },
  // "Goed communiceren" (5 November 2026): no country in the lessons or the tips ("here", "the agency").
  'u.communicate': { kind: 'A', lessons: {
    'l.explain': L('A', 'A'),
    'l.listen': L('A', 'A', 'de tip zegt "in many countries" en "here", zonder land'),
    'l.bodylang': L('A', 'A', 'de tip zegt "here", zonder land; een hand geven en de afstand gelden in Vlaanderen ook'),
    'l.handsigns': L('A', 'A', 'de tip zegt "here" en "every workplace", zonder land of regel; de duim omhoog betekent in Vlaanderen ook: goed'),
    'l.calm': L('A', 'A', 'de tip verwijst naar de lessen over respect en grenzen (in België met de preventieadviseur)'),
    'l.talkintime': L('A', 'A', 'de tip zegt "your benefit" en "a notice period" zonder wet of land (in België: de werkloosheidsuitkering bij vrijwillig ontslag, RVA; de opzegtermijn), en eindigt op de slotregel die de Belgische cursus zelf wisselt; de vertrouwenspersoon bestaat in België ook (naast de preventieadviseur psychosociale aspecten)'),
    'l.reachable': L('A', 'A', 'de tip zegt "the agency" (geen uitzendbureau of interimkantoor); "appen" en "het beltegoed" zeg je in Vlaanderen ook, al hoor je ook "sms’en" en "belkrediet" (nakijken door een Vlaamse NT2-docent)'),
  } },
  // Waarom? Een reden geven (4 December 2026): want, omdat and daarom are the same in Flanders; the
  // tips say "here", no country, law or body. Flemish words to check.
  'u.reason': { kind: 'A', lessons: {
    'l.because': L('A', 'A', 'nakijken: de lekke band ("de platte band" is in Vlaanderen gewoner), zich verslapen ("zich overslapen"), de file'),
    'l.safereason': L('A', 'A', 'nakijken: de pion ("de kegel" of "de pylon"), uitglijden ("uitschuiven")'),
    'l.thatswhy': L('A', 'A', 'nakijken: afzetten ("afsluiten"), omlopen ("omlopen" of "een omweg maken"), opvegen ("opkeren")'),
    'l.askwhy': L('A', 'A', 'nakijken: snappen ("snappen" of "verstaan"), het hesje ("het fluohesje"), de chauffeur'),
  } },
  // Klanten helpen (4 December 2026): the tips say "here", no country, law or body. Flemish words to check.
  'u.customers': { kind: 'A', lessons: {
    'l.greetvisitor': L('A', 'A', 'nakijken: de vergaderzaal ("de vergaderzaal" of "het vergaderlokaal"), de verdieping ("het verdiep"), de lift'),
    'l.checkfirst': L('A', 'A', 'nakijken: een momentje ("een momentje" of "een ogenblikje"), navragen'),
    'l.complaint': L('A', 'A', 'nakijken: vervelend ("vervelend" of "spijtig"), ontevreden'),
    'l.athome': L('A', 'A', 'nakijken: de werkbon, de overschoenen, stofzuigen ("stofzuigen" of "de stofzuiger doen")'),
  } },
  // "Feedback en overleg" (5 November 2026): no tip names a country ("at work here"), no rule.
  'u.feedback': { kind: 'A', lessons: {
    'l.getfeedback': L('A', 'A', 'de tip zegt "At work here": feedback is goed bedoeld, ook in Vlaanderen, al klinkt die daar vaak voorzichtiger (zie Werkregels r.be.l.samen.1; nakijken door een Vlaamse NT2-docent)'),
    'l.givefeedback': L('A', 'A', 'dichtplakken, netjes en scheef zeg je in Vlaanderen ook (nakijken door een Vlaamse NT2-docent)'),
    'l.meeting': L('A', 'A', 'het werkoverleg kent men in Vlaanderen ook, vaker zegt men de (team)vergadering of het overleg (nakijken door een Vlaamse NT2-docent)'),
    // 27 November 2026: the tip names no law, body or country (a copy of the report: the GDPR, in
    // both countries) and ends on the closing line the Belgian course swaps by itself.
    'l.appraisal': L('A', 'A', 'het beoordelingsgesprek heet in Vlaanderen vaak het evaluatiegesprek; "voor gezien tekenen" zegt men ook (of "voor ontvangst"); nakijken door een Vlaamse NT2-docent'),
  } },
  'u.apply': { kind: 'A', lessons: {
    'l.cv': L('A', 'A', 'de tip zegt "A CV here" (was "A Dutch CV")'),
    'l.interview': L('A', 'A', 'de tip zegt "Employers here" (was "Dutch employers")'),
    'l.vacancy': L('A', 'A'),
    'l.result': L('A', 'A'),
  } },
  'u.contract': { kind: 'B', lessons: {
    'l.findwork': L('B', 'B', 'het uitzendbureau → het interimkantoor'),
    'l.contract': L('C', 'C', 'geen proeftijd meer (eenheidsstatuut); oproepkracht en cao anders: variabel uurrooster, paritair comité'),
    'l.agency': L('B', 'C', 'de intercedent → de consulent; uitzend-cao en 8% vakantiegeld → dagcontracten, PC 322'),
    'l.permit': L('B', 'C', 'de zzp’er → de zelfstandige; IND, UWV, VluchtelingenWerk → DVZ, VDAB, Vluchtelingenwerk Vlaanderen; inburgering via het Agentschap Integratie en Inburgering'),
  } },
  // Werken via een uitzendbureau (23 November 2026): the Dutch system of agency work (the inlener,
  // phases A, B and C of the uitzend-cao, the minimum-wage rule on deductions, housing through the
  // agency, Juridisch Loket, FairWork, Arbeidsinspectie). In Belgium uitzendwerk is regulated
  // otherwise (interimkantoor, de gebruiker, dagcontracten, PC 322, Uitzendarbeidswet): C, NL-only
  // until a Belgian version is written (./units/uitzend.ts, BE_TAAL_TODO).
  'u.uitzend': { kind: 'C', lessons: {
    'l.hirer': L('C', 'C', 'het uitzendbureau → het interimkantoor; de inlener → de gebruiker; de intercedent → de consulent; ziekmelden en veiligheid volgens het Belgische recht'),
    'l.phases': L('C', 'C', 'geen fasen A, B en C en geen uitzendbeding in België: interimcontracten (ook dagcontracten) volgens de Uitzendarbeidswet en PC 322'),
    'l.deductions': L('C', 'C', 'de loonstrook → de loonbrief; de Nederlandse regel over inhoudingen op het minimumloon geldt niet; Belgische regels over inhoudingen (Loonbeschermingswet)'),
    'l.breaking': L('C', 'C', 'schade op het werk: Arbeidsovereenkomstenwet art. 18 (bedrog, zware schuld, lichte schuld die vaak voorkomt) in plaats van het Nederlandse recht; de familiale verzekering in plaats van de aansprakelijkheidsverzekering'),
    'l.agencyhome': L('C', 'C', 'Wet goed verhuurderschap, Juridisch Loket, FairWork en de Nederlandse Arbeidsinspectie → Vlaamse huurregels, justitiehuis, Payoke, Toezicht op de Sociale Wetten'),
    // The VOG (23 November 2026): Belgium has no VOG, no Justis, no personenregister and no beveiligerspas.
    'l.vog': L('C', 'C', 'de VOG en Justis → het uittreksel uit het strafregister (model 1, model 2 voor werk met kinderen), aan te vragen bij de gemeente of online; het personenregister kinderopvang bestaat niet; de beveiligerspas → de identificatiekaart (FOD Binnenlandse Zaken); DigiD → itsme'),
  } },
  'u.papers': { kind: 'B', lessons: {
    'l.bsn': L('C', 'C', 'ook de titel; BSN, DigiD, zorgverzekering → rijksregisternummer, eID en itsme, ziekenfonds'),
    'l.housing': L('B', 'C', 'de borg → de huurwaarborg; Huurcommissie en Juridisch Loket → Vlaamse huurregels, justitiehuis'),
    // 23 November 2026. l.residence: its tip is about Dutch rules (IND, EU citizens): NL-only for now
    // (BE_LESSON_TODO in ./index.ts). l.newhome: its tip names no Dutch term (the gemeente, quickly).
    'l.residence': L('A', 'C', 'de IND en de Nederlandse regels → de Dienst Vreemdelingenzaken (DVZ), de verblijfskaart bij de gemeente; nog te schrijven (BE_LESSON_TODO)'),
    'l.newhome': L('A', 'A', 'de tip zegt "quickly" (in België binnen 8 werkdagen, in Nederland binnen 5 dagen: geen getal); nakijken: de meterstand ("de meterstand" of "de tellerstand")'),
  } },
  'u.pay': { kind: 'B', lessons: {
    'l.payslip': L('B', 'C', 'de loonstrook → de loonbrief; loonheffing → RSZ en bedrijfsvoorheffing'),
    'l.extra': L('B', 'C', 'de toeslag → de premie; 8% vakantiegeld → enkel en dubbel vakantiegeld, eindejaarspremie'),
    // 23 November 2026. l.payparts: the tip (and its phrase with "de loonstrook") are Dutch: NL-only
    // for now (BE_LESSON_TODO). l.latepay: its tip holds in Belgium too (pay on the agreed day, cash
    // without a payslip is often zwart); only the closing line changes.
    'l.payparts': L('A', 'B', 'de loonstrook → de loonbrief (zin van de tip); pensioen: in België het aanvullend pensioen, meestal door de werkgever betaald; nog te schrijven (BE_LESSON_TODO)'),
    'l.latepay': L('A', 'A', 'alleen de slotregel'),
  } },
  'u.house': { kind: 'B', lessons: {
    'l.phone': L('A', 'A'),
    'l.smoking': L('A', 'B', 'rookverbod: een andere wet en andere data ("Since 2022 …")'),
    'l.clock': L('A', 'A'),
    'l.hygiene': L('A', 'A'),
  } },
  'u.social': { kind: 'B', lessons: {
    'l.smalltalk': L('A', 'A'),
    'l.mistakes': L('A', 'A'),
    'l.respect': L('A', 'B', 'vertrouwenspersoon "if your company has one"; in België moet elke werkgever een preventieadviseur psychosociale aspecten hebben'),
    'l.gossip': L('A', 'A'),
    'l.boundaries': L('A', 'B', 'vertrouwenspersoon "if there is one" en HR; in België ook de preventieadviseur psychosociale aspecten (verplicht)'),
  } },
  'u.sayings': { kind: 'B', lessons: {
    'l.easy': L('A', 'A', 'de tip zegt "Here, people" (was "Dutch people")'),
    'l.plain': L('A', 'B', '"Dutch colleagues often say directly": Vlamingen zijn vaak minder direct'),
    // 4 December 2026: two lessons more. The sayings are Dutch; most are known in Flanders too.
    'l.busyday': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: "een tandje bijsteken" is in Vlaanderen gewoner dan "bijzetten"; "de kantjes ervan aflopen" kent men minder; "op rolletjes lopen" is in Vlaanderen "op wieltjes lopen"'),
    'l.oops': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: "zand erover" en "door de mand vallen" kent men ook; "buiten je boekje gaan" minder'),
  } },
  'u.rights': { kind: 'B', lessons: {
    'l.health': L('C', 'C', 'Arbowet, Arbeidsinspectie, pauze na 5,5 uur → Welzijnswet, Arbeidswet, pauze na 6 uur, Toezicht op de Sociale Wetten'),
    'l.rights': L('B', 'C', 'het Juridisch Loket → het justitiehuis; ontslag via UWV, vaststellingsovereenkomst, FNV, WW → opzegtermijn, C4, ABVV/ACV/ACLVB'),
    'l.mustmay': L('A', 'A', 'moeten, niet hoeven, mogen: dezelfde taal in Vlaanderen'),
    // 26 November 2026: both tips name Dutch places and rules: NL-only for now (BE_LESSON_TODO).
    'l.discrimination': L('A', 'C', 'discriminatie.nl, het College voor de Rechten van de Mens, de vertrouwenspersoon "if your company has one" → Unia, het Instituut voor de gelijkheid van vrouwen en mannen, de vertrouwenspersoon en de preventieadviseur psychosociale aspecten (verplicht); nog te schrijven (BE_LESSON_TODO)'),
    'l.union': L('B', 'C', 'FNV en CNV → ACV, ABVV en ACLVB; de contributie → het lidgeld; de ondernemingsraad vanaf 50 werknemers → in België vanaf 100 (en het CPBW vanaf 50, de vakbondsafvaardiging); de personeelsvertegenwoordiging; de vakbond betaalt in België ook de werkloosheidsuitkering uit; nog te schrijven (BE_LESSON_TODO)'),
  } },
  // "Verlof en ziekte" became "Verlof" (u.leave) and "Ziekte" (u.sick) on 5 November 2026.
  'u.leave': { kind: 'B', lessons: {
    'l.leave': L('B', 'B', 'het calamiteitenverlof → het verlof om dwingende redenen (zonder loon)'),
    'l.kids': L('B', 'B', 'calamiteitenverlof; ouderschapsverlof en zorgverlof anders geregeld (RVA)'),
    // 23 November 2026: both tips are about Dutch law (the days off that expire, birth leave, special
    // leave in the cao): NL-only for now (BE_LESSON_TODO).
    'l.holiday': L('A', 'B', 'verval van vakantiedagen (6 maanden, 5 jaar) → in België: vakantie nemen in het jaar zelf, met uitzonderingen; enkel en dubbel vakantiegeld; nog te schrijven (BE_LESSON_TODO)'),
    'l.special': L('B', 'B', 'het bijzonder verlof → het klein verlet; geboorteverlof: in België 20 dagen; feestdagen: in België 10 betaalde wettelijke feestdagen; nog te schrijven (BE_LESSON_TODO)'),
  } },
  'u.sick': { kind: 'B', lessons: {
    'l.illness': L('B', 'C', 'de bedrijfsarts → de arbeidsarts; 70% voor 2 jaar, wachtdag → gewaarborgd loon, dan het ziekenfonds'),
    'l.backtowork': L('B', 'C', 'de bedrijfsarts → de arbeidsarts (zin 3); Wet verbetering poortwachter → het re-integratietraject met de arbeidsarts; deeltijds werken met een uitkering: eerst het ziekenfonds vragen. "herstellen" is in Vlaanderen ook "repareren" (de vertaling zegt "recover"; nakijken door een Vlaamse NT2-docent)'),
    // 23 November 2026: both tips are about Dutch law (sick on holiday, BW 7:637; the employer's
    // liability, BW 7:658): NL-only for now (BE_LESSON_TODO).
    'l.unwell': L('A', 'B', 'ziek op vakantie: in België ook later op te nemen, met een ziektebriefje; nog te schrijven (BE_LESSON_TODO)'),
    'l.injury': L('A', 'B', 'het bedrijfsongeval → het arbeidsongeval; de verplichte arbeidsongevallenverzekering betaalt (geen bewijs van schuld nodig); Juridisch Loket → justitiehuis; nog te schrijven (BE_LESSON_TODO)'),
  } },
  'u.exploit': { kind: 'B', lessons: {
    'l.warning': L('B', 'A', 'zin "Ik krijg geen loonstrook." → loonbrief; de tip: alleen de slotregel'),
    'l.gethelp': L('A', 'C', 'Arbeidsinspectie, Meld Misdaad Anoniem, Juridisch Loket → Toezicht op de Sociale Wetten, Payoke, justitiehuis'),
    // 23 November 2026: both tips name Dutch places and rules (Waadi, FairWork, the Nederlandse
    // Arbeidsinspectie): NL-only for now (BE_LESSON_TODO); the Belgian tip of l.gethelp is the start.
    'l.debt': L('A', 'B', 'Waadi en FairWork → Belgische regels voor uitzendbureaus en private bemiddeling, Payoke; nog te schrijven (BE_LESSON_TODO)'),
    'l.inspection': L('A', 'B', 'Nederlandse Arbeidsinspectie en FairWork → Toezicht op de Sociale Wetten, Payoke, PAG-ASA, Sürya; nog te schrijven (BE_LESSON_TODO)'),
  } },
  'u.contact': { kind: 'A', lessons: {
    'l.callin': L('A', 'A'),
    'l.texting': L('A', 'A'),
    'l.email': L('A', 'A', '"Groet" mag, "Groeten" is in Vlaanderen gewoner'),
    // 27 November 2026: a voicemail and calling back, the same in Belgium.
    'l.voicemail': L('A', 'A', 'nakijken: de piep ("de biep"), beluisteren, de boodschap ("het bericht")'),
  } },
  'u.grow': { kind: 'B', lessons: {
    'l.certs': L('A', 'A', 'VCA bestaat ook in België'),
    'l.diploma': L('B', 'B', 'laten waarderen → laten erkennen; IDW → NARIC-Vlaanderen'),
    'l.mychoice': L('B', 'B', 'de bijbaan → de studentenjob, de meeloopdag → de snuffelstage; de coach op school → het CLB, de VDAB'),
    'l.nextstep': L('C', 'C', 'Entree, niveau 2, startkwalificatie, bbl → duaal leren, volwassenenonderwijs, VDAB-opleiding'),
  } },
  'u.health': { kind: 'B', lessons: {
    'l.doctor': L('B', 'B', 'de huisartsenpost → de huisartsenwachtpost (1733)'),
    'l.insurance': L('C', 'C', 'zorgverzekering, eigen risico, zorgtoeslag → ziekenfonds, remgeld, verhoogde tegemoetkoming'),
    'l.body': L('A', 'A'),
    'l.healthy': L('A', 'A'),
    'l.feelwell': L('A', 'B', 'de tip: de bedrijfsarts → de arbeidsarts, ook de preventieadviseur psychosociale aspecten, 113 → 1813; de ploegendienst heet in Vlaanderen ook ploegenwerk (nakijken door een Vlaamse NT2-docent)'),
    // 27 November 2026: the words hold in Belgium too (the dentist, a filling, an extra insurance at
    // the ziekenfonds); the tip is about Dutch health insurance: NL-only for now (BE_LESSON_TODO).
    'l.dentist': L('A', 'C', 'de basisverzekering en de aanvullende verzekering → het ziekenfonds (de mutualiteit): de tandarts wordt in België voor een deel terugbetaald, ook voor volwassenen (de jaarlijkse controle telt mee, remgeld), de geconventioneerde tandarts, de tandartsenwachtdienst van de regio (nakijken); nog te schrijven (BE_LESSON_TODO)'),
  } },
  'u.money': { kind: 'B', lessons: {
    'l.letters': L('C', 'C', 'Belastingdienst, aangifte voor 1 mei, toeslagen → FOD Financiën, MyMinfin, Groeipakket'),
    'l.scams': L('A', 'A'),
    'l.budget': L('A', 'A'),
    // 26 November 2026: debts and tax are about Dutch rules and bodies: NL-only for now (BE_LESSON_TODO).
    'l.debthelp': L('B', 'C', 'de deurwaarder → de gerechtsdeurwaarder; de 14-dagenbrief, schuldhulp bij de gemeente en Geldfit → de Belgische regels voor een aanmaning, schuldbemiddeling via het OCMW of een erkende schuldbemiddelaar, de collectieve schuldenregeling; nog te schrijven (BE_LESSON_TODO)'),
    'l.taxes': L('C', 'C', 'de Belastingdienst, de blauwe envelop, de jaaropgave, de BelastingTelefoon, toeslagen (zorgtoeslag, huurtoeslag) → FOD Financiën, MyMinfin, de fiscale fiche (281.10), het voorstel van vereenvoudigde aangifte, de Vlaamse huurpremie en huurtoelage, het Groeipakket; nog te schrijven (BE_LESSON_TODO)'),
  } },
  'u.travel': { kind: 'B', lessons: {
    'l.bike': L('A', 'A'),
    'l.transit': L('C', 'C', 'inchecken, OVpay, reiskostenvergoeding → De Lijn en NMBS, de werkgever betaalt mee aan de trein'),
    // 23 November 2026: the seat belt, the costs of a lift, a late train: the same in Belgium.
    'l.carpool': L('A', 'A'),
    'l.train': L('A', 'A', 'geld terug bij vertraging: in België vooral voor abonnees van de NMBS ("often" in de tip); nakijken: het perron ("het perron" of "het spoor")'),
  } },
  'u.lost': { kind: 'B', lessons: {
    'l.ww': L('C', 'C', 'WW, UWV, werk.nl → werkloosheidsuitkering, RVA, C4, VDAB'),
    'l.jobends': L('B', 'B', 'zinnen met het Juridisch Loket en de zorgverzekering; tip: gemeente, zorgverzekering'),
    'l.newjob': L('B', 'B', 'loonstroken → loonbrieven; werk.nl en uitzendbureaus → VDAB en interimkantoren'),
    // 4 December 2026: hand in, a receipt, a deposit and a goodbye; no law and no body, the same in Belgium.
    'l.lastday': L('A', 'A', 'nakijken: het pasje ("de badge"), de werkkleding ("de werkkledij"), de borg ("de waarborg"), inleveren (vaak "binnenbrengen" of "teruggeven")'),
  } },
  'u.build': { kind: 'A', lessons: {
    'l.tools': L('A', 'A'),
    'l.site': L('A', 'A', 'LMRA bestaat ook in België; alleen de slotregel'),
    'l.measure': L('A', 'A'),
    'l.siteday': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: de uitvoerder heet in Vlaanderen vaak de werfleider, de bouwplaats de werf'),
  } },
  'u.factory': { kind: 'A', lessons: {
    'l.line': L('A', 'A'),
    'l.quality': L('A', 'A'),
    'l.food': L('A', 'A', 'de meldplicht bij ziekte of een wond komt uit de EU-hygiëneverordening (852/2004): ook in België'),
    'l.shifts': L('A', 'A', 'nakijken: in Vlaanderen zegt men vaak de vroege, de late en de nachtploeg'),
  } },
  'u.care': { kind: 'A', lessons: {
    'l.client': L('A', 'A'),
    'l.privacy': L('A', 'A'),
    'l.signals': L('A', 'A'),
    'l.transfer': L('A', 'A'),
  } },
  'u.horeca': { kind: 'A', lessons: {
    'l.kitchen': L('A', 'A', 'HACCP en de autocontrole gelden ook in België'),
    'l.service': L('A', 'A'),
    'l.dishes': L('A', 'A'),
    'l.rush': L('A', 'A'),
  } },
  'u.clean': { kind: 'A', lessons: {
    'l.cleaning': L('A', 'A'),
    'l.cleansafe': L('A', 'A'),
    'l.rounds': L('A', 'A'),
    'l.colours': L('A', 'A', 'nakijken: in Vlaanderen zegt men vaak de vod of de dweil voor de doek'),
  } },
  'u.shop': { kind: 'B', lessons: {
    'l.shelves': L('A', 'A'),
    'l.checkout': L('B', 'B', 'pinnen → met de kaart betalen, het bonnetje → het kasticket; bier en wijn vanaf 16, sterke drank en tabak vanaf 18'),
    'l.shophelp': L('A', 'A', 'nakijken: de aanbieding heet in Vlaanderen vaak de promotie of de actie'),
    'l.shoptrouble': L('A', 'A', 'nakijken: de bedrijfsleider heet in Vlaanderen vaak de winkelverantwoordelijke of de gerant'),
  } },
  'u.numbers': { kind: 'A', lessons: {
    'l.hours': L('A', 'A'),
    'l.measures': L('A', 'A'),
    // Shapes, angles and sizes (20 November 2026): the same words in Belgium.
    'l.shapes': L('A', 'A'),
    'l.angles': L('A', 'A'),
    'l.size': L('A', 'A'),
  } },
  'u.ai': { kind: 'B', lessons: {
    'l.aihelp': L('A', 'B', 'het Juridisch Loket; "In the Netherlands almost every worker gets holiday pay"'),
    'l.aiprivate': L('A', 'B', 'het BSN → het rijksregisternummer'),
    'l.aifake': L('A', 'A'),
    'l.aiplan': L('A', 'A', 'alleen de slotregel'),
  } },
  'u.kas': { kind: 'B', lessons: {
    'l.harvest': L('A', 'B', 'stukloon en minimumloon (rijksoverheid.nl) → seizoensarbeid, PC 145'),
    'l.greensafe': L('A', 'A', 'alleen de slotregel'),
    'l.plantcare': L('A', 'A'),
    'l.outdoors': L('A', 'A'),
  } },
  'u.finish': { kind: 'A', lessons: {
    'l.workorder': L('A', 'A'),
    'l.handover': L('A', 'A'),
    'l.checklist': L('A', 'A'),
    'l.leavesite': L('A', 'A'),
  } },
  // Wat is er gebeurd? (4 December 2026): the past tense, the same Dutch in Flanders; the tips name
  // no place, law or body. Flemish words to check.
  'u.past': { kind: 'A', lessons: {
    'l.donetoday': L('A', 'A', 'nakijken: de gang ("de gang"), de wc’s ("de toiletten"); "Heb je de vloer al gedaan?" zegt men ook'),
    'l.happened': L('A', 'A', 'nakijken: per ongeluk ("per ongeluk" of "zonder het te willen"), gemeld'),
    'l.yesterday': L('A', 'A', 'nakijken: een mail ("een mail" of "een e-mail")'),
    'l.howwasit': L('A', 'A', 'nakijken: vanochtend ("vanmorgen" is in Vlaanderen gewoner), de vrachtwagen ("de camion")'),
  } },
  // Straks en morgen (19 December 2026): the future and comparing, the same Dutch in Flanders; the tips
  // name no place, law or body. Flemish words to check.
  'u.future': { kind: 'A', lessons: {
    'l.goingto': L('A', 'A', 'nakijken: de schappen ("de rekken"), de pallets'),
    'l.nextweek': L('A', 'A', 'nakijken: morgenvroeg ("morgenvroeg" of "morgen in de vroegte"), ingepland'),
    'l.compare': L('A', 'A', 'nakijken: de kar ("de kar" of "het karretje")'),
    'l.prefer': L('A', 'A', 'nakijken: het liefst, de weekenddienst ("het weekendwerk")'),
  } },
  'u.tech': { kind: 'A', lessons: {
    'l.workshop': L('A', 'A', 'alleen de slotregel'),
    'l.power': L('A', 'A', 'alleen de slotregel'),
    'l.drawing': L('A', 'A'),
    'l.weld': L('A', 'A', 'alleen de slotregel'),
  } },
  'u.garage': { kind: 'A', lessons: {
    'l.garage': L('A', 'A'),
    'l.carjob': L('A', 'A', 'alleen de slotregel'),
    'l.carparts': L('A', 'A'),
    'l.carsafe': L('A', 'A', 'alleen de slotregel; de opleiding voor werk aan hoogspanning in een auto heet in België anders (geen norm in de tekst)'),
  } },
  'u.stage': { kind: 'B', lessons: {
    'l.placement': L('C', 'C', 'POK, praktijkopleider, stagebegeleider, bpv → stageovereenkomst, mentor, school'),
    'l.review': L('A', 'B', 'tip: "workplace trainer" (praktijkopleider) → de mentor, zoals in l.placement'),
    // 23 November 2026: the tips say "placement coach" (stagebegeleider, in Vlaanderen ook) and name no
    // Dutch term; a placement allowance is not always given in either country.
    'l.stagedays': L('A', 'A'),
    'l.stageend': L('A', 'A'),
  } },
  'u.society': { kind: 'C', lessons: {
    'l.council': L('C', 'C', 'gemeenteraad, Tweede Kamer, stempas → gemeenteraad, opkomstplicht, oproepingsbrief'),
    'l.police': L('C', 'C', 'identificatieplicht, bezwaar, Juridisch Loket → identiteitskaart, bezwaar, justitiehuis'),
    // 23 November 2026: the neighbourhood, school, sports and volunteering are the same in Flanders;
    // the Belgian unit (./units/society.ts) has the same two lessons with "be." ids.
    'l.neighbours': L('A', 'A', 'dezelfde les in "Meedoen in België" (be.l.neighbours)'),
    'l.join': L('A', 'A', 'dezelfde les in "Meedoen in België" (be.l.join); in Vlaanderen ook "het oudercontact" (de ouderavond)'),
  } },
  'u.online': { kind: 'B', lessons: {
    'l.login': L('B', 'B', 'DigiD → itsme'),
    'l.phish': L('A', 'A'),
    'l.workphotos': L('A', 'A'),
    'l.device': L('A', 'A'),
  } },
  'u.delivery': { kind: 'A', lessons: {
    'l.parcel': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: in Vlaanderen zegt men vaak "de bestelwagen" (de bestelbus wordt begrepen)'),
    'l.road': L('A', 'A', 'de tip zegt "zelfstandig" en "in loondienst" (niet "zzp’er"); telefoon in de hand verboden ook in België (Wegverkeersreglement art. 8.4); alleen de slotregel; nakijken: in Vlaanderen vaak "de steekkar"'),
    'l.vancheck': L('A', 'A', 'alleen de slotregel; nakijken: in Vlaanderen vaak "de bestelwagen" en "de bluts" (de deuk wordt begrepen)'),
    'l.delay': L('A', 'A', 'telefoon in de hand verboden ook in België (Wegverkeersreglement art. 8.4); alleen de slotregel; nakijken: in Vlaanderen ook "de wegomlegging" (de omleiding) en "de gps" (de navigatie)'),
  } },
  // Voorraad, retouren en de koelcel (6 December 2026): how the work is done, the same in Belgium; the
  // tips name no rule, right, amount or body. Flemish words to check (Belgians say "de stock" and
  // "het order").
  'u.stock': { kind: 'A', lessons: {
    'l.restock': L('A', 'A', 'nakijken: de retourbon ("het retourformulier"), de verzegeling ("de zegel"), de voorraad ("de stock")'),
    'l.stockcount': L('A', 'A', 'nakijken: de inventarisatie ("de inventaris"), hertellen, de stapel'),
    'l.handscanner': L('A', 'A', 'nakijken: de order (in Vlaanderen "het order"), de ringscanner, de foutmelding'),
    'l.freezer': L('A', 'A', 'nakijken: de noodknop, de muts, de veiligheidskast; de vriescel ("de diepvriescel")'),
  } },
  // Op het land (19 December 2026, the third own unit of Tuinbouw): how the work is done, the same in
  // Belgium, except the piece-rate tip of l.season: the barema of paritair comité 145 (tuinbouw:
  // fruit and vegetables), src/content/taalBe/units/field.ts. Flemish words to check.
  'u.field': { kind: 'B', lessons: {
    'l.fruitpick': L('A', 'A', 'nakijken: de kist ("de bak", "het plukbakje" bij aardbeien), de boomgaard'),
    'l.vegetables': L('A', 'A', 'nakijken: asperges steken, de prei, de kool; de modder ("het slijk")'),
    'l.fieldbody': L('A', 'A', 'nakijken: de kniebeschermers, de blaar, afwisselen'),
    'l.season': L('A', 'B', 'stukloon en minimumloon → het barema van PC 145, en seizoenswerk als gelegenheidsarbeid; nakijken: het busje, de huisvesting'),
  } },
  // Ouder en werk (21 December 2026): school and home, the same words in Flanders (de juf, de meester,
  // de studiedag); the school holidays tip (⚖️): compulsory school from five is the same in Flanders
  // (since 1 September 2020), and a holiday is no valid reason for absence there; only the closing line
  // changes. Flemish words to check.
  // Feestdagen en geloof (21 December 2026): the public holidays of the Netherlands (Koningsdag,
  // Bevrijdingsdag) are not those of Belgium (1 May, 21 July, 11 July in Flanders): lesson C, with no
  // Belgian lesson yet (BE_TAAL_TODO). The other lessons hold in Flanders; the own feast tip (⚖️, a
  // day of your holiday in agreement with the employer) gets the Belgian closing line only (nakijken).
  'u.feast': { kind: 'B', lessons: {
    'l.feastdays': L('C', 'A', 'Belgische feestdagen anders: geen Koningsdag of Bevrijdingsdag, wel 1 mei, 21 juli (nationale feestdag) en 11 juli (Vlaamse feestdag); de tip (rooster) geldt wel'),
    'l.ownfeast': L('A', 'A', 'vakantiedag in overleg met de werkgever (nakijken); alleen de slotregel'),
    'l.faithwork': L('A', 'A', 'nakijken: de stilteruimte'),
    'l.colleagueparty': L('A', 'A', 'nakijken: de borrel ("de receptie", "het drankje"), het kerstpakket (in Vlaanderen minder gewoon), trakteren'),
  } },
  // De klantmanager (21 December 2026): wholly about the Netherlands, with no Belgian version yet (BE_TAAL_TODO).
  'u.caseworker': { kind: 'C', lessons: {
    'l.citytalk': L('C', 'C', 'de klantmanager van de gemeente → de maatschappelijk werker van het OCMW, of de bemiddelaar van VDAB; andere regels bij een gemiste afspraak'),
    'l.langroute': L('C', 'C', 'Wet inburgering 2021, leerroute en leerbaarheidstoets → de Vlaamse inburgering (Agentschap Integratie en Inburgering, Atlas, Amal), met een eigen traject en eigen boetes'),
    'l.towork': L('C', 'C', 'de bijstand → het leefloon (OCMW); proefplaatsing en werkervaringsplek → de beroepsverkennende stage, de IBO, tewerkstelling via artikel 60'),
    'l.passon': L('C', 'C', 'Participatiewet en Awb → de RMI-wet (leefloon); beroep bij de arbeidsrechtbank in plaats van bezwaar binnen zes weken; Juridisch Loket → justitiehuis'),
  } },
  // Daily life (23 December 2026): the everyday units are neutral; the other five are about Dutch offices and rules, with no Belgian version yet (BE_TAAL_TODO).
  'u.family': { kind: 'A', lessons: {
    'l.aboutme': L('A', 'A'),
    'l.myfamily': L('A', 'A'),
    'l.together': L('A', 'A', 'nakijken: "de vriend" (in Vlaanderen ook "de lief")'),
  } },
  'u.groceries': { kind: 'A', lessons: {
    'l.foodday': L('A', 'A'),
    'l.supermarket': L('A', 'A', 'nakijken: "de bon" ("het kasticket"), "de zelfscankassa"'),
    'l.clothes': L('A', 'A', 'nakijken: "de trui", "de sokken" ("de kousen"); bedenktijd bij online kopen is ook 14 dagen'),
  } },
  'u.clock': { kind: 'A', lessons: {
    'l.clocktime': L('A', 'A'),
    'l.months1': L('A', 'A'),
    'l.months2': L('A', 'A', 'nakijken: "week 32" is in Vlaanderen minder gewoon'),
    'l.bignumbers': L('A', 'A'),
  } },
  'u.peoplebody': { kind: 'A', lessons: {
    'l.peoplearound': L('A', '-'),
    'l.feelings': L('A', '-'),
    'l.headtotoe': L('A', '-'),
    'l.howitlooks': L('A', '-'),
    'l.whatcolour': L('A', '-'),
  } },
  'u.dayandtown': { kind: 'A', lessons: {
    'l.daynight': L('A', '-'),
    'l.seasons': L('A', '-'),
    'l.intown': L('A', '-'),
    'l.lunchtime': L('A', '-'),
    'l.freetime': L('A', '-'),
  } },
  'u.doctor': { kind: 'C', lessons: {
    'l.symptoms': L('B', 'B', 'de assistente aan de telefoon: in Vlaanderen neemt de huisarts vaak zelf op'),
    'l.gpvisit': L('C', 'C', 'verwijzing verplicht en eigen risico → geen verplichte verwijzing, remgeld en de derdebetaler'),
    'l.pregnancy': L('C', 'C', 'verloskundige, kraamzorg, consultatiebureau → vroedvrouw of gynaecoloog, kraamzorg via het ziekenhuis, Kind en Gezin'),
  } },
  'u.findhome': { kind: 'C', lessons: {
    'l.homesearch': L('C', 'C', 'woningcorporatie en inschrijven → de woonmaatschappij'),
    'l.rentproblem': L('C', 'C', 'Huurcommissie → de vrederechter; het Vlaams Woninghuurdecreet'),
    'l.energybill': L('B', 'B', 'leverancier of gemeente → leverancier, OCMW of CAW; "de energierekening" ("de factuur")'),
  } },
  'u.digid': { kind: 'C', lessons: {
    'l.digidlogin': L('C', 'C', 'DigiD en Berichtenbox → itsme, eID en de eBox'),
    'l.childmoney': L('C', 'C', 'toeslagen en kinderbijslag van de SVB → het Groeipakket en de sociale toeslag'),
  } },
  'u.safehome': { kind: 'C', lessons: {
    'l.homesafe': L('B', 'C', 'Veilig Thuis → 1712'),
    'l.safehelp': L('C', 'C', 'wijkteam en Veilig Thuis → CAW en 1712; de eigen verblijfsregels voor slachtoffers in België'),
  } },
  'u.alert': { kind: 'C', lessons: {
    'l.nlalert': L('C', 'C', 'NL-Alert → BE-Alert'),
    'l.emergencykit': L('B', 'B', 'de regels en de lijst van het noodpakket: Nationaal Crisiscentrum'),
  } },
  'u.parent': { kind: 'A', lessons: {
    'l.callschool': L('A', 'A', 'nakijken: thuisblijven, de luizen, beterschap; "de klas" van je kind ("de klasgroep")'),
    'l.schoolapp': L('A', 'A', 'nakijken: de schoolapp (vaak "Smartschool"), de nieuwsbrief, de studiedag ("de pedagogische studiedag"), het schoolreisje ("de schooluitstap"), de gymspullen ("de turnzak")'),
    'l.teachertalk': L('A', 'A', 'nakijken: het oudergesprek ("het oudercontact"), rekenen ("wiskunde")'),
    'l.schooltimes': L('A', 'A', 'leerplicht vanaf vijf jaar ook in Vlaanderen; vakantie buiten de schoolvakanties is daar geen geldige afwezigheid (nakijken); alleen de slotregel; nakijken: de bso ("de naschoolse opvang"), de gastouder ("de onthaalouder"), de directeur'),
  } },
  // Op de vrachtwagen (19 December 2026, the fourth own unit of Logistiek): the driving and rest
  // times, the tachograph and the driver card are EU rules (Regulations 561/2006 and 165/2014), the
  // same in Belgium; the other tips name no rule, right or amount. Flemish words to check.
  'u.truck': { kind: 'A', lessons: {
    'l.truckload': L('A', 'A', 'nakijken: de oplegger, de spanband ("de sjorband"), de antislipmat'),
    'l.drivetimes': L('A', 'A', 'dezelfde Europese regels (Verordening 561/2006); alleen de slotregel; nakijken: de chauffeurskaart ("de bestuurderskaart"), de rustplaats ("de parking")'),
    'l.timeslot': L('A', 'A', 'nakijken: het tijdslot, de dockdeur ("de laadkade"), de palletruil, de portier'),
    'l.breakdown': L('A', 'A', 'nakijken: het hesje ("het fluohesje"), de vluchtstrook ("de pechstrook"), de takelwagen ("de takeldienst")'),
  } },
  // Tegels, stuc en verf (20 November 2026): how the work is done, the same in Belgium. The tips
  // name no rule, right or amount. Flemish words to check, by a Flemish NT2 teacher.
  'u.afbouw': { kind: 'A', lessons: {
    'l.tiletools': L('A', 'A', 'nakijken door een Vlaamse NT2-docent: de tegelzetter heet in Vlaanderen ook zo, de lijmkam wordt begrepen; de troffel heet vaak "het truweel", de duimstok vaak "de plooimeter"'),
    'l.tiling': L('A', 'A', 'nakijken: de tegel, de tegellijm en de hartlijn zijn hetzelfde; het tegelkruisje heet soms "het voegkruisje"'),
    'l.plaster': L('A', 'A', 'nakijken: stukadoren heet in Vlaanderen vaak "plafonneren" of "pleisteren" (de stukadoor: de plafonneerder); "stuc" in de titel wordt begrepen; het spackmes heet ook "het plamuurmes"'),
    'l.paint': L('A', 'A', 'nakijken: de kwast en het penseel zijn hetzelfde; het strijkvaatje wordt begrepen'),
    'l.prep': L('A', 'A', 'nakijken: het schuurpapier en schuren zijn hetzelfde; het plamuurmes heet ook "het spackmes"'),
  } },
  // Metselen, hout en vastmaken (20 November 2026): how the work is done, the same in Belgium. The
  // tips name no rule, right or amount. Flemish words to check.
  'u.ruwbouw': { kind: 'A', lessons: {
    'l.brick': L('A', 'A', 'nakijken: de metseltroffel heet in Vlaanderen vaak "het truweel"; ook het Vlaamse woord voor de speciekuip'),
    'l.wall': L('A', 'A', 'nakijken: de Vlaamse woorden voor het metseltouw, de klos en de lagenmaatlat'),
    'l.wood': L('A', 'A', 'nakijken: de Vlaamse woorden voor de kapzaag en de handschaaf'),
    'l.square': L('A', 'A', 'nakijken: de Vlaamse woorden voor de winkelhaak, de zwaaihaak en het kruishout'),
    'l.screw': L('A', 'A', 'nakijken: de Vlaamse woorden voor de accuboor en de plug'),
    'l.fix': L('A', 'A', 'nakijken: het Vlaamse woord voor de inbussleutel'),
  } },
  // Machines en gereedschap (21 November 2026): how the work is done, the same in Belgium. The
  // tips name no rule, right or amount. Flemish words to check.
  'u.machines': { kind: 'A', lessons: {
    'l.atmachine': L('A', 'A', 'nakijken: de Vlaamse woorden voor het bedieningspaneel en de afscherming ("de beveiliging"?)'),
    'l.inspect': L('A', 'A', 'nakijken: de meetklok en de afkeurbak; "het staal" voor het monster'),
    'l.packing': L('A', 'A', 'nakijken: het afbreekmes heet in Vlaanderen vaak "de cutter"; het tapepistool, de sealmachine'),
    'l.upkeep': L('A', 'A', 'nakijken: de steeksleutel, het smeerpistool ("de vetspuit"?), de poetsdoek ("de poetslap")'),
  } },
  // Elektra, leidingen en metaal (21 November 2026): how the work is done, the same in Belgium. The
  // tips name no rule, right or amount. Flemish words to check.
  'u.install': { kind: 'A', lessons: {
    'l.wiring': L('A', 'A', 'nakijken: het stopcontact heet in Vlaanderen ook zo (vaktaal: "de contactdoos"; "de stekkerdoos" is de verdeeldoos met meer stopcontacten); de lasklem ("de Wago-klem"?), de kabelgoot'),
    'l.testing': L('A', 'A', 'nakijken: de meterkast heet in Vlaanderen "de zekeringkast" of "het verdeelbord"; de zekering, de spanningzoeker'),
    'l.pipes': L('A', 'A', 'nakijken: de afsluiter ("de stopkraan"), de waterpomptang ("de waterpomptang"/"de pijptang")'),
    'l.metalwork': L('A', 'A', 'nakijken: de kolomboormachine ("de kolomboor"), de draadtap'),
  } },
  // Assemblage en montage (21 November 2026): how the work is done, the same in Belgium. The tips
  // name no rule, right or amount. Flemish words to check.
  'u.montage': { kind: 'A', lessons: {
    'l.assembly': L('A', 'A', 'nakijken: de werkinstructie, de mal, de rolbaan ("de rollenbaan")'),
    'l.fastening': L('A', 'A', 'nakijken: de momentsleutel, de tie-wrap ("de kabelbinder", "de serre-câble"), de popnageltang ("de blindklinktang")'),
    'l.handling': L('A', 'A', 'nakijken: de takel, de tilhulp, de rolcontainer'),
    'l.finalcheck': L('A', 'A', 'nakijken: het typeplaatje ("het kenplaatje"), de goedkeursticker'),
  } },
  // Kweken, sorteren en de kas (22 November 2026): how the work is done, the same in Belgium. The
  // tips name no rule, right or amount. Flemish words to check.
  'u.kweek': { kind: 'A', lessons: {
    'l.sowing': L('A', 'A', 'nakijken: de zaaibak ("de zaaitray"), de stek, de potgrond'),
    'l.sorting': L('A', 'A', 'nakijken: de tros, het bakje ("het schaaltje"), het etiketpistool'),
    'l.greenhouse': L('A', 'A', 'nakijken: de buisrailkar, het luchtraam ("het luchtvenster"), het kasscherm'),
    'l.pests': L('A', 'A', 'nakijken: de vangplaat, de sluipwesp, de ontsmettingsmat'),
  } },
  // Banden, olie en remmen (22 November 2026): how the work is done, the same in Belgium. Flemish words to check.
  'u.carservice': { kind: 'A', lessons: {
    'l.tyres': L('A', 'A', 'nakijken: de wielbout, de slagmoersleutel, de velg'),
    'l.oilchange': L('A', 'A', 'nakijken: de oliepeilstok ("de peilstok"), de aftapplug ("de aftapbout")'),
    'l.brakes': L('A', 'A', 'nakijken: het remblok ("de remblok"), de remklauw, de achterlamp ("het achterlicht")'),
    'l.diagnosis': L('A', 'A', 'nakijken: de werkorder ("de werkfiche"), de kentekenplaat ("de nummerplaat"; in België wit met rode letters)'),
  } },
  // Bij de klant: verwarming en zonnepanelen (6 December 2026): how the work is done, the same in
  // Belgium; the tips name no rule, right, amount or Dutch body. Flemish words to check.
  'u.homeinstall': { kind: 'A', lessons: {
    'l.housecall': L('A', 'A', 'nakijken: de bedrijfspas ("de badge"), de afdekfolie ("het afdekzeil"), de kruipruimte ("de kruipkelder")'),
    'l.boiler': L('A', 'A', 'nakijken: de cv-ketel ("de verwarmingsketel", "de chaudière"), ontluchten, de waterdruk'),
    'l.solar': L('A', 'A', 'nakijken: de omvormer, de ventilatiebox ("het ventilatiesysteem", "systeem D"), de zolder'),
    'l.roof': L('A', 'A', 'nakijken: de dakgoot ("de goot"), het ankerpunt, het harnas ("het valharnas")'),
  } },
  // Elektrisch, APK en de fiets (6 December 2026): how the work is done is the same in Belgium, but
  // the MOT is not: Belgium has no APK. A car goes to the technische keuring ("de keuring", "de
  // autokeuring") at a keuringscentrum, where "de keurder" of the keuringscentrum does the test, not
  // a garage. So l.apk is B (6 December 2026: ./units/evbike.ts, with the unit's Dutch title "Elektrisch,
  // de keuring en de fiets" and the lesson's title "The car inspection"). The other lessons and tips
  // name no Dutch body, law or word. Flemish words to check.
  'u.evbike': { kind: 'B', lessons: {
    'l.evcar': L('A', 'A', 'nakijken: de laadpaal, de laadkabel, de hybride auto ("de hybride wagen")'),
    'l.apk': L('B', 'B', 'de APK heet in België de (technische) keuring, in een keuringscentrum: de keuring, de keurder, de pinker (zelfde plaatjes); tip: keuringscentrum, keuringsbewijs, herkeuring'),
    'l.carready': L('A', 'A', 'nakijken: de wasstraat ("de carwash"), de kilometerstand, de sleutelkast'),
    'l.ebike': L('A', 'A', 'nakijken: de e-bike ("de elektrische fiets"), de binnenband, plakken'),
  } },
  // Maaien en snoeien and Planten, onkruid en de straat (Groen, 23 November 2026): how the work is
  // done, the same in Belgium. The tips name no rule, right, amount or Dutch body. Flemish words to check.
  'u.mowing': { kind: 'A', lessons: {
    'l.mowing': L('A', 'A', 'nakijken: de zitmaaier, de bosmaaier ("de bosmaaier" of "de kantenmaaier"), het gelaatsscherm ("het vizier")'),
    'l.pruning': L('A', 'A', 'nakijken: de snoeischaar, de snoeizaag'),
    'l.hedge': L('A', 'A', 'nakijken: de heggenschaar ("de haagschaar"), de heg ("de haag"), het snoeiafval ("het snoeisel")'),
    'l.chainsaw': L('A', 'A', 'nakijken: de zaagbroek ("de kettingzaagbroek"), de jerrycan ("de bidon")'),
  } },
  'u.planting': { kind: 'A', lessons: {
    'l.weeding': L('A', 'A', 'nakijken: de schoffel, het perk ("het bloemperk"), de onkruidbrander'),
    'l.planting': L('A', 'A', 'nakijken: de schep ("de spade"), de kluit, de boompaal'),
    'l.roadside': L('A', 'A', 'nakijken: de pion ("de kegel", "de verkeerskegel"), de stoep ("het voetpad"), de pijlwagen ("de pijlkar")'),
    'l.litter': L('A', 'A', 'nakijken: het zwerfafval ("het zwerfvuil"), de grijper ("de afvalgrijper"), de aanhanger ("de aanhangwagen")'),
  } },
  // Receptie, post en vergaderen and Storingen, onderhoud en verhuizen (Facilitair, 23 November
  // 2026): how the work is done, the same in Belgium. Flemish words to check.
  'u.frontdesk': { kind: 'A', lessons: {
    'l.reception': L('A', 'A', 'nakijken: de balie ("het onthaal"), de wachtruimte ("de wachtzaal"), het toestel ("het toestelnummer")'),
    'l.visitors': L('A', 'A', 'nakijken: het bezoekerspasje ("de bezoekersbadge"), de garderobe ("de vestiaire")'),
    'l.mailroom': L('A', 'A', 'nakijken: de postkamer, het postvak, de koerier'),
    'l.meetingroom': L('A', 'A', 'nakijken: de beamer ("de projector"), de vergaderzaal, de thermoskan'),
  } },
  'u.maintenance': { kind: 'A', lessons: {
    'l.faults': L('A', 'A', 'nakijken: de lekkage ("het lek"), de verwarming ("de chauffage"), de wc ("het toilet")'),
    'l.repairs': L('A', 'A', 'nakijken: de deurklink, de gereedschapskist ("de gereedschapskoffer"), de trap ("de ladder")'),
    'l.moving': L('A', 'A', 'nakijken: de plattegrond ("het grondplan"), de steekwagen ("de steekkar")'),
    'l.closing': L('A', 'A', 'nakijken: het nachtslot, de sleutelbos'),
  } },
  // The second own units of Schoonmaak, Horeca, Zorg and Winkel (23 November 2026): how the work is
  // done, the same in Belgium; the tips name no rule, right or amount (the allergen list of
  // l.rawcooked is an EU rule, the same in Belgium). Flemish words to check.
  'u.housekeeping': { kind: 'A', lessons: {
    'l.sanitary': L('A', 'A', 'nakijken: de wastafel ("de lavabo"), de toiletpot ("de wc-pot"), de ontstopper ("de ontstopper" of "de zuignap")'),
    'l.hotelroom': L('A', 'A', 'nakijken: het dekbed ("het donsdeken"), de kussensloop ("de kussensloop" of "de kussenovertrek")'),
    'l.dosing': L('A', 'A', 'nakijken: de sprayflacon ("het sprayflesje"), het veiligheidsblad ("de veiligheidsfiche"), de schrobzuigmachine'),
    'l.officenight': L('A', 'A', 'nakijken: de lichtschakelaar ("de lichtknop"), de pantry ("de kitchenette"), de deurmat'),
  } },
  'u.cooking': { kind: 'A', lessons: {
    'l.knives': L('A', 'A', 'nakijken: de dunschiller ("de dunschiller" of "de schiller"), de blokjes ("de blokjes" of "de brunoise")'),
    'l.rawcooked': L('A', 'A', 'nakijken: gaar ("gaar" of "doorbakken"), de allergenenlijst ("de allergenenfiche")'),
    'l.pass': L('A', 'A', 'nakijken: de pass, de bon ("het bonnetje"), de spoelkeuken ("de afwasruimte" of "de plonge")'),
    'l.bill': L('A', 'A', 'nakijken: het pinapparaat ("de bancontactterminal", "het betaaltoestel"), apart betalen ("apart betalen" of "elk apart")'),
  } },
  'u.carework': { kind: 'A', lessons: {
    'l.washing': L('A', 'A', 'nakijken: het washandje, de steunkous ("de steunkous" of "de compressiekous")'),
    'l.observing': L('A', 'A', 'nakijken: het zorgdossier, de drukplek ("de doorligwonde"), de vochtlijst ("de vochtbalans")'),
    'l.homecare': L('A', 'A', 'nakijken: de thuiszorg, de wijkverpleegkundige ("de thuisverpleegkundige"), de mantelzorger, de sleutelkluis, de alarmknop ("het noodoproepsysteem")'),
    'l.liftaids': L('A', 'A', 'nakijken: het glijlaken, de stalift ("de sta-lift"), de transferplank'),
  } },
  'u.shopfloor': { kind: 'A', lessons: {
    'l.returns': L('A', 'A', 'nakijken: het statiegeld ("het leeggoed"), de tegoedbon ("de waardebon"), de kassalade ("de kassaschuif")'),
    'l.facing': L('A', 'A', 'nakijken: facen ("vooruitzetten", "facen"), afprijzen ("afprijzen" of "in prijs verlagen"), de diepvries'),
    'l.shrink': L('A', 'A', 'nakijken: de derving ("het verlies"), afschrijven, de personeelsaankoop'),
    'l.shopclose': L('A', 'A', 'nakijken: het rolluik, de kluis ("de brandkast"), het kasverschil'),
  } },
  // Ronde en toegang and Noodgevallen en de winkel (Beveiliging, 23 November 2026): how the work is
  // done, the same in Belgium (112 too). The shop-theft tip names no law (holding a thief is a
  // house rule; never search, little force). Flemish words to check.
  'u.guarding': { kind: 'A', lessons: {
    'l.patrol': L('A', 'A', 'nakijken: surveilleren ("patrouilleren"), de zaklamp ("de zaklantaarn"), het hek ("de poort", "de omheining")'),
    'l.access': L('A', 'A', 'nakijken: de legitimatie ("de identiteitskaart"), het kenteken ("de nummerplaat")'),
    'l.cameras': L('A', 'A', 'nakijken: de meldkamer ("de meldkamer" of "de controlekamer"), het beeldscherm'),
    'l.report': L('A', 'A', 'nakijken: de portofoon ("de walkietalkie"), het rapport ("het verslag")'),
  } },
  'u.incidents': { kind: 'A', lessons: {
    'l.evacuation': L('A', 'A', 'nakijken: de brandmelder ("de brandmeldknop"), het ontruimingsplan ("het evacuatieplan"), de branddeur ("de brandwerende deur")'),
    'l.firstaid': L('A', 'A', 'nakijken: de EHBO ("de eerste hulp"), de AED (ook in België), 112 (ook in België)'),
    'l.shoplifting': L('A', 'A', 'nakijken: aanhouden ("vasthouden"), het detectiepoortje ("het detectiepoortje" of "de antidiefstalpoort")'),
    'l.aggression': L('A', 'A', 'nakijken: het huisverbod ("het winkelverbod"), schelden ("uitschelden")'),
  } },
  // Hygiëne en kou and De productielijn (Voedingsindustrie, 23 November 2026): how the work is done,
  // the same in Belgium (HACCP too). Flemish words to check.
  'u.foodhygiene': { kind: 'A', lessons: {
    'l.hygienelock': L('A', 'A', 'nakijken: de hygiënesluis, de laarzenwasser ("de laarzenwasmachine"), de werkjas ("de stofjas")'),
    'l.allergens': L('A', 'A', 'nakijken: de pinda ("de nootjes", "de aardnoot"), het allergeen'),
    'l.coldroom': L('A', 'A', 'nakijken: de koelketen, de thermokleding ("de koelcelkledij")'),
    'l.foreignbody': L('A', 'A', 'nakijken: de ploegleider ("de ploegbaas"), de glasbreuk'),
  } },
  'u.foodline': { kind: 'A', lessons: {
    'l.cutting': L('A', 'A', 'nakijken: uitbenen ("uitbenen" of "ontbenen"), de portie, de snijplank'),
    'l.labels': L('A', 'A', 'nakijken: het lotnummer, de omdoos ("de buitendoos"), de schaal ("de schotel")'),
    'l.linecleaning': L('A', 'A', 'nakijken: de hogedrukspuit ("de hogedrukreiniger"), naspoelen'),
    'l.haccp': L('A', 'A', 'nakijken: de kwaliteitsdienst ("de kwaliteitsafdeling"), de prikthermometer ("de insteekthermometer")'),
  } },
  // Ontvangst, bakken en vlees (6 December 2026): how the work is done, the same in Belgium. The
  // tips name no rule, right, amount or body (no NVWA, no FAVV); "te gebruiken tot" and "ten minste
  // houdbaar tot" are the words on a label in Belgium too. Flemish words to check.
  'u.foodintake': { kind: 'A', lessons: {
    'l.goodsin': L('A', 'A', 'nakijken: de pakbon ("de leveringsbon", "de afleveringsbon"), de koelwagen ("de frigowagen", "de koelcamion"), de ontvangst'),
    'l.dough': L('A', 'A', 'nakijken: de kneedmachine ("de deegmenger"), de bakplaat, de ovenwanten ("de ovenhandschoenen")'),
    'l.meat': L('A', 'A', 'nakijken: de gehaktmolen ("de vleesmolen"), de vleeszaag ("de beenderzaag"), de aanzetstaal ("het aanzetstaal", "de slijpstaal")'),
    'l.fifo': L('A', 'A', 'nakijken: FIFO, de opslag ("de stockage"); te gebruiken tot en ten minste houdbaar tot staan in België ook zo op het etiket'),
  } },
  // Afval ophalen and De milieustraat (Afval en recycling, 23 November 2026): how the work is done,
  // the same in Belgium; the names of the bins and the sorting differ (PMD), so these are words to check.
  'u.collection': { kind: 'A', lessons: {
    'l.binlorry': L('A', 'A', 'nakijken: de vuilniswagen ("de vuilniskar"), de kliko ("de container", "de rolcontainer"), de bijplaatsing'),
    'l.reversing': L('A', 'A', 'nakijken: de aanwijzer ("de begeleider"), de dode hoek'),
    'l.wastesorting': L('A', 'A', 'nakijken: het gft ("het gft-afval"), het plastic ("de PMD-zak" in Vlaanderen), het restafval'),
    'l.wastesafety': L('A', 'A', 'nakijken: de tetanusprik ("de tetanusvaccinatie"), de snijwond'),
  } },
  'u.recycling': { kind: 'A', lessons: {
    'l.yard': L('A', 'A', 'nakijken: de milieustraat ("het recyclagepark", "het containerpark"), het grofvuil ("het grofhuisvuil"), de afvalpas'),
    'l.hazardous': L('A', 'A', 'nakijken: het chemisch afval ("het klein gevaarlijk afval", KGA), de spuitbus'),
    'l.baler': L('A', 'A', 'nakijken: de balenpers, het binddraad ("de binddraad")'),
    'l.shovel': L('A', 'A', 'nakijken: de shovel ("de wiellader"), de bunker ("het vak", "de box")'),
  } },
  // De kinderen and Ouders, veiligheid en de groep (Kinderopvang, 23 November 2026): how the work is
  // done; the tips name no law (the four-eyes rule as a house rule). Flemish words to check.
  'u.toddlers': { kind: 'A', lessons: {
    'l.nappies': L('A', 'A', 'nakijken: de luier ("de pamper"), de commode ("de verzorgingstafel"), de billendoekjes'),
    'l.mealtime': L('A', 'A', 'nakijken: het slabbetje ("de slab"), de fruithap ("de fruitpap")'),
    'l.naptime': L('A', 'A', 'nakijken: de speen ("de fopspeen", "de tutter"), de babyfoon'),
    'l.playtime': L('A', 'A', 'nakijken: de zandbak, de glijbaan ("de schuifaf")'),
  } },
  'u.daycare': { kind: 'A', lessons: {
    'l.pickup': L('A', 'A', 'nakijken: het schriftje ("het heen-en-weerschriftje"), de oppas ("de babysit")'),
    'l.childsafety': L('A', 'A', 'nakijken: het traphekje ("het traphekje" of "het veiligheidshekje"), de bult ("de buil")'),
    'l.sickchild': L('A', 'A', 'nakijken: de adrenalinepen, temperaturen ("de temperatuur nemen")'),
    'l.grouprules': L('A', 'A', 'nakijken: de pedagogisch medewerker ("de kinderbegeleider"), het vierogenprincipe, de mentor'),
  } },
  // Werken met vee and Dierverzorging (Dieren, 4 December 2026): how the work is done; the tips name
  // no law (manure gas, medicine milk and hygiene as the farm's own rules). Flemish words to check.
  'u.livestock': { kind: 'A', lessons: {
    'l.feeding': L('A', 'A', 'nakijken: de drinkbak ("de drinkbak", "de drinknippel"), het voer'),
    'l.mucking': L('A', 'A', 'nakijken: de mestkelder ("de mestput", "de mestkelder"), de trekker ("de tractor")'),
    'l.milking': L('A', 'A', 'nakijken: de melkrobot, het oormerk ("het oormerk", "de oormerk")'),
    'l.farmhygiene': L('A', 'A', 'nakijken: de bedrijfskleding ("de bedrijfskledij"), ontsmetten'),
  } },
  'u.animalcare': { kind: 'A', lessons: {
    'l.kennel': L('A', 'A', 'nakijken: de riem ("de leiband"), de kooi, uitlaten ("uitlaten", "wandelen met de hond")'),
    'l.animalsafe': L('A', 'A', 'nakijken: de muilkorf, aaien ("aaien", "strelen")'),
    'l.sickanimal': L('A', 'A', 'nakijken: de dierenarts ("de veearts" voor vee), mank ("mank", "kreupel")'),
    'l.petowner': L('A', 'A', 'nakijken: de chip, de vaccinatie ("de inenting"), het baasje'),
  } },
  // Hotel en recreatie (4 December 2026): how the work is done, the same in Belgium; the tips name
  // no Dutch place, law or amount. Flemish words to check.
  'u.hotel': { kind: 'A', lessons: {
    'l.buffet': L('A', 'A', 'nakijken: de koffiekan ("de koffiepot"), de tafel dekken, het roerei'),
    'l.linen': L('A', 'A', 'nakijken: de linnenkamer ("de linnenkamer", "de lingerie"), de droger ("de droogkast")'),
    'l.knock': L('A', 'A', 'nakijken: de schoonmaakkar ("de kuiskar"), de sleutelkaart'),
    'l.lostfound': L('A', 'A', 'nakijken: het gevonden voorwerp, de portemonnee ("de portefeuille", "de beurs"), de oplader ("de lader")'),
  } },
  'u.recreation': { kind: 'A', lessons: {
    'l.campsite': L('A', 'A', 'nakijken: het sanitairgebouw ("het sanitaire blok"), de standplaats, de bungalow ("het vakantiehuisje")'),
    'l.themepark': L('A', 'A', 'nakijken: de attractie, de beugel ("de veiligheidsbeugel"), de draaimolen ("de paardenmolen", "de carrousel")'),
    'l.festival': L('A', 'A', 'nakijken: het dranghek ("het nadarhek", "de nadar"), het polsbandje'),
    'l.lostchild': L('A', 'A', 'nakijken: het ontmoetingspunt, omroepen, de pet'),
  } },
  // Veiligheid op het werk (23 November 2026): the same in Belgium. The safety signs (EU-richtlijn
  // 92/58/EEG), the hazard pictograms (CLP, an EU regulation), the fire classes (EN 2) and the hand
  // signals for lifting are EU-wide; VCA exists in Belgium too (BeSaCC-VCA: B-VCA and VOL-VCA, valid
  // 10 years); the tips name no Dutch place or law, and the closing line is swapped by itself.
  // Flemish words to check.
  // Weer en werk (19 December 2026): heat, ice, storm and the colour codes are the same in Belgium (the
  // tip says "the weather service": the KMI there, the KNMI here). Flemish words to check.
  'u.weather': { kind: 'A', lessons: {
    'l.heatwork': L('A', 'A', 'nakijken: de zonnebrand ("de zonnecrème"), de waterfles ("de drinkbus")'),
    'l.coldwork': L('A', 'A', 'nakijken: strooien, de gladheid ("de ijzel" of "gladde wegen"), de winterjas'),
    'l.windrain': L('A', 'A', 'nakijken: de bui ("de regenbui"), schuilen; "de bus" voor de bestelwagen ("de camionette")'),
    'l.weatheralert': L('A', 'A', 'nakijken: het weerbericht, code oranje (het KMI gebruikt dezelfde kleuren), afgelast'),
  } },
  'u.safework': { kind: 'A', lessons: {
    'l.safetysigns': L('A', 'A', 'nakijken: verboden toegang, alleen voor personeel, de oordoppen, hoogspanning, de pijl (29 nov 2026: de namen van de soorten borden eruit); de tip over VCA geldt ook in België (BeSaCC-VCA)'),
    'l.substances': L('A', 'A', 'nakijken: het veiligheidsblad ("de veiligheidsinformatiefiche", VIB), de drinkfles ("de drinkbus"), de dop'),
    'l.firefight': L('A', 'A', 'nakijken: de blusdeken, de brandslang ("de brandhaspel"), de prullenbak ("de vuilbak")'),
    'l.permitwork': L('A', 'A', 'nakijken: de werkvergunning (in België ook de vergunning om als buitenlander te werken: de Engelse uitleg zegt "permit to work"), de mangatwacht, de signaalgever'),
    'l.height': L('A', 'A', 'nakijken: de hoogwerker (in België ook "de hoogtewerker"), de leuning'),
  } },
  // Operator in de procesindustrie (23 November 2026): how the work in a plant is done, the same in
  // Belgium. The tips name no Dutch place, law or amount: the Ex sign and the zones are EU-wide
  // (richtlijn 1999/92/EG, in Belgium codex boek III titel 4), quartz dust is a carcinogen there too
  // (codex boek VI titel 2), and c.shiftwork says only that the law and the cao have rules for night
  // work (in Belgium: the Arbeidswet and cao nr. 46); its closing line is swapped by itself. Flemish
  // words to check.
  'u.process': { kind: 'A', lessons: {
    'l.plantround': L('A', 'A', 'nakijken: de controlekamer ("de controlezaal"), de operator ("de operator" of "de procesoperator"), de drukmeter ("de manometer")'),
    'l.plantfault': L('A', 'A', 'nakijken: de technische dienst ("de onderhoudsdienst"), de onderhoudsmonteur ("de onderhoudstechnieker"), stilzetten ("stilleggen")'),
    'l.shiftwork': L('A', 'A', 'nakijken: de ploeg, de ploegwissel, volcontinu ("volcontinu" of "continu"), de broodtrommel ("de brooddoos"), de aflosser'),
    'l.heatdust': L('A', 'A', 'nakijken: de smeltoven, de hittekleding ("de hittebeschermende kledij"), het kwartsstof ("het kwartsstof" of "het silicastof")'),
    // 26 November 2026: the kiln and the mixing hall, how the work is done: the same in Belgium.
    'l.kiln': L('A', 'A', 'nakijken: de tunneloven, het glazuur, de armbeschermer ("de armbescherming"), stoffer en blik ("borstel en blik")'),
    'l.mixlab': L('A', 'A', 'nakijken: de batch ("de batch" of "de charge"), het mengvat ("de mengkuip"), de labjas ("de labojas"), het lab ("het labo")'),
  } },
};

/** The units of the inventory that need a Belgian version (B or C). */
export const BE_TAAL_UNITS: string[] = Object.entries(TAAL_BE_INVENTORY).filter(([, u]) => u.kind !== 'A').map(([id]) => id);
