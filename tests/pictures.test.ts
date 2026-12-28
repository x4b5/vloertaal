import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { allLessons, allWords, findLesson } from '../src/content/curriculum';
import type { JSX } from 'react';
import { buildLesson, dutchExercise, type Exercise } from '../src/lib/exercises';
import { createRng } from '../src/lib/random';
import { hasPicture, lookKey, looksAlike, samePicture } from '../src/lib/wordPicture';

const SEEDS = [1, 2, 3, 7, 42, 99, 2026, 31337];
/**
 * Every lesson built 32 ways, once for the three checks that walk them (buildLesson gives the same
 * lesson for the same options, and the checks only read it): built anew for each check, this file
 * took some 50 s of the suite.
 */
let built: { exercises: Exercise[]; label: string }[] | undefined;
const runs = (fn: (exercises: Exercise[], label: string) => void) => {
  if (!built) {
    built = [];
    for (const lesson of allLessons) {
      for (const review of [false, true]) {
        for (const quiet of [false, true]) {
          for (const seed of SEEDS) built.push({ exercises: buildLesson(lesson, { review, seed, quiet }), label: `${lesson.id} review=${review} quiet=${quiet} seed=${seed}` });
        }
      }
    }
  }
  for (const { exercises, label } of built) fn(exercises, label);
};

// Each check builds every lesson 32 times: room for a busy machine.
// 40 s since 4 November 2026: two lessons more, and in the full suite a check took just over 20 s.
describe('abstract words (no picture)', { timeout: 40000 }, () => {
  it('are flagged in the content', () => {
    const abstract = allWords.filter((w) => !hasPicture(w)).map((w) => w.id);
    expect(abstract).toContain('w.recht');
    expect(abstract).toContain('w.premie');
    expect(abstract).toContain('w.eerlijk');
    // 105: the six words of l.hours (u.numbers) got pictures (drawn clocks, ⏱️ ⏳ ➕).
    // 106: "gebeuren" (to happen, l.accident) has no picture.
    expect(abstract).toContain('w.gebeuren');
    // 109: "de opdracht", "verlengen" and "uitbetalen" (l.agency) have no picture.
    for (const id of ['w.opdracht', 'w.verlengen', 'w.uitbetalen']) expect(abstract).toContain(id);
    // 112: "eerst", "daarna" and "bijna" (l.task) have no picture.
    for (const id of ['w.eerst', 'w.daarna', 'w.bijna']) expect(abstract).toContain(id);
    // 117: "nog niet", "mogen", "proberen", "voordoen" and "de uitleg" (l.notyet) have no picture
    // (🤞 would say "hope it goes well", 🧑‍🔧 "mechanic"); l.arrive has a picture for every word.
    for (const id of ['w.nogniet', 'w.mogen', 'w.voordoen', 'w.uitleg']) expect(abstract).toContain(id);
    // 125: kloppen, zeker, persoonlijk, de gegevens, echt, de haast, automatisch and het besluit (u.ai,
    // "Slimme apps en AI") have no picture.
    for (const id of ['w.kloppen', 'w.zeker', 'w.persoonlijk', 'w.gegevens', 'w.echt', 'w.haast', 'w.automatisch', 'w.besluit']) expect(abstract).toContain(id);
    // 143 (30 October 2026): 18 new abstract words. "de geboortedatum" (l.details), the six words
    // of l.dates (days, weeks, "tot en met"), "het hoofd", "de rug" and "de buik" (l.body), "het
    // ouderschapsverlof" and "het zorgverlof" (l.kids), "de eindafrekening", "opzeggen" and
    // "uitschrijven" (l.jobends), "de werkvergunning", "de zzp’er" and "de inburgering" (l.permit).
    // ("het hoofd", "de rug" and "de buik" have since been drawn: see 199 below.)
    // (The six of l.dates have since been drawn as a week strip: see 189 below.)
    // ("de geboortedatum" has since been drawn, 16 December 2026: a calendar and a baby.)
    for (const id of ['w.zorgverlof', 'w.eindafrekening', 'w.zzper', 'w.inburgering']) expect(abstract).toContain(id);
    // 209 (30 October 2026, Entree in the Taal track): 66 new abstract words in 17 lessons, among
    // them "het aantal" and "klaarleggen" (l.workorder), "nakijken" and "op slot" (l.handover),
    // "onder spanning" (l.power), "de POK" (l.placement), all six of l.mychoice and l.nextstep, "de
    // bedenktijd" (l.budget), "somber" (l.healthy) and "de verkiezing" (l.council).
    for (const id of ['w.aantal', 'w.klaarleggen', 'w.nakijken', 'w.onderspanning', 'w.pok', 'w.goedin', 'w.startkwalificatie', 'w.bedenktijd', 'w.somber', 'w.verkiezing']) expect(abstract).toContain(id);
    // 2 November 2026: five of them are one plain thing and got a simple drawing (src/pictures/group33.tsx).
    for (const id of ['w.opslot', 'w.bijzonderheid', 'w.onderdeel', 'w.cijfer', 'w.houdbaarheidsdatum']) expect(abstract).not.toContain(id);
    // 199 (30 October 2026, group26): ten of them were concrete after all and got a drawing: "het
    // hoofd", "de rug", "de buik" (l.body), "slijpen", "de kabel", "de stroom", "de hefbrug", "lek",
    // "kapot" and "de rechter".
    for (const id of ['w.hoofd', 'w.rug', 'w.buik', 'w.slijpen', 'w.kabel', 'w.stroom', 'w.hefbrug', 'w.lek', 'w.kapot', 'w.rechter']) expect(abstract).not.toContain(id);
    // 189 (30 October 2026, group27): ten time words got a week strip (Monday first, the weekend
    // in a warm tint): the six of l.dates, "het weekend", "zaterdag", "overmorgen" and "elke dag".
    // "zaterdag" is a memory picture since the drawing review of 20 December 2026 (the sixth column is
    // not Saturday in every country): see tests/hookPictures.test.ts.
    const weekWords = ['w.week', 'w.weekend', 'w.elkedag', 'w.totenmet', 'w.volgendeweek', 'w.vorigeweek', 'w.overmorgen', 'w.maand'];
    for (const id of weekWords) expect(abstract).not.toContain(id);
    // 184 (2 November 2026, group33): "de deur", "op slot", "het onderdeel", "het cijfer" and "de
    // houdbaarheidsdatum" got a simple drawing.
    // 185 (4 November 2026): "ontruimen" (l.alarm) has no picture; the numbers of l.counting are
    // drawn as labels with their digits (group35).
    expect(abstract).toContain('w.ontruimen');
    // 191 (4 November 2026): the six words of "Kort en duidelijk" (l.clear) are abstract.
    for (const id of ['w.kort', 'w.duidelijk', 'w.belangrijkste', 'w.rustig', 'w.teveel', 'w.vraag']) expect(abstract).toContain(id);
    // 194 (5 November 2026): "het bewijs" (l.parcel), "in loondienst" and "bepalen" (l.road) are
    // abstract; the other fifteen words of l.parcel, l.road and l.food are drawn (group36).
    for (const id of ['w.bewijs', 'w.loondienst', 'w.bepalen']) expect(abstract).toContain(id);
        // 203 with the three of l.parcel/l.road above (5 November 2026): four words of "Je goed voelen op het werk" (l.feelwell) and five of
    // "Een nieuwe collega helpen" (l.newcolleague) are abstract; wakker liggen, de familie and de
    // kast are drawn (src/pictures/groupWelzijn.tsx).
    for (const id of ['w.werkdruk', 'w.ploegendienst', 'w.heimwee', 'w.alleen', 'w.welkom', 'w.inwerken', 'w.stap']) expect(abstract).toContain(id);
    for (const id of ['w.wakkerliggen', 'w.familie', 'w.kast']) expect(abstract).not.toContain(id);
        // 206 with the twelve above (5 November 2026): "herstellen" (l.backtowork) is abstract, and "opbouwen" and "halve
    // dagen" have a memory picture only (they count here, as w.verlof does); "licht werk", "zwaar
    // werk" and "welkom terug" have a drawing (group38).
    for (const id of ['w.herstellen', 'w.opbouwen', 'w.halvedagen']) expect(abstract).toContain(id);
    // "Feedback en overleg" (u.feedback, 5 November 2026): twelve words are abstract; dichtplakken, netjes, scheef, het werkoverleg, het idee and je hand opsteken are drawn (group40).
    for (const id of ['w.tip', 'w.goedbedoeld', 'w.normaal', 'w.concreet', 'w.ondervierogen', 'w.mening', 'w.positief']) expect(abstract).toContain(id);
    for (const id of ['w.dichtplakken', 'w.netjes', 'w.scheef', 'w.werkoverleg', 'w.idee', 'w.handopsteken']) expect(abstract).not.toContain(id);
    // 236 with both (5 November 2026): "Goed communiceren" (u.communicate): 18 of its 30 words are abstract;
    // stilstaan, het lampje, komen, aankijken, nadenken, ademhalen, het gesprek, opnemen, de
    // gemiste oproep, de voicemail, het beltegoed and het bereik are drawn (group39).
    for (const id of ['w.nodighebben', 'w.meteen', 'w.uitpraten', 'w.onderbreken', 'w.bedoelen', 'w.dus', 'w.doorvragen', 'w.oplossen', 'w.straks', 'w.misverstand', 'w.bespreken']) expect(abstract).toContain(id);
    for (const id of ['w.stilstaan', 'w.lampje', 'w.komen', 'w.aankijken', 'w.nadenken', 'w.ademhalen', 'w.gesprek', 'w.opnemen', 'w.gemisteoproep', 'w.voicemail', 'w.beltegoed', 'w.bereik']) expect(abstract).not.toContain(id);
    // 242 with "Moet het of mag het?" (l.mustmay, 8 November 2026): its 6 words are abstract.
    // 249 with the sector lessons of 14 November 2026: de overdracht, aflossen, verward, anders,
    // voorzichtig, wachten and de millimeter.
    // 257 with "Hulp vragen" at four lessons (l.howto, l.mayask, l.whereis, 14 November 2026): hoe, zo,
    // weten, dat klopt, even and twijfelen have no picture; moeilijk and makkelijk a memory picture
    // only. The other ten words are drawn (group51).
    for (const id of ['w.hoe', 'w.zo', 'w.weten', 'w.klopt', 'w.even', 'w.moeilijk', 'w.makkelijk']) expect(abstract).toContain(id);
    for (const id of ['w.vragen', 'w.wie', 'w.tijd', 'w.storen', 'w.hier', 'w.daar', 'w.kwijt', 'w.uitgang', 'w.aanwijzen', 'w.naast']) expect(abstract).not.toContain(id);
    // 264 with "Instructies" (u.do, 14 November 2026): the six words of l.order (nu, dan, altijd,
    // genoeg, meer, alles) have no picture: function words, and as pictured words they would take
    // over the pictures of other lessons' sentences (sentencePicture). "stoppen" has a memory
    // picture only (it also means to quit). The other seventeen words are drawn (group52).
    for (const id of ['w.nu', 'w.dan', 'w.altijd', 'w.genoeg', 'w.meer', 'w.alles', 'w.stoppen']) expect(abstract).toContain(id);
    for (const id of ['w.zetten', 'w.leggen', 'w.brengen', 'w.geven', 'w.vasthouden', 'w.loslaten', 'w.aanzetten', 'w.opendoen', 'w.dichtdoen', 'w.drukken', 'w.draaien', 'w.duwen', 'w.trekken', 'w.vullen', 'w.leegmaken', 'w.schoonmaken', 'w.vol']) expect(abstract).not.toContain(id);
    // 337 with the basis units at four lessons (23 November 2026): 73 of the 156 words of their 26 new
    // lessons have no picture (function words, feelings, rules and amounts); the other 83 have a
    // placeholder until they are drawn (src/pictures/basis).
    for (const id of ['w.saldo', 'w.geboorteverlof', 'w.mensenhandel', 'w.update']) expect(abstract).toContain(id);
    for (const id of ['w.wond', 'w.pensioen', 'w.gordel', 'w.usbstick']) expect(abstract).not.toContain(id);
    // 343 with "Veiligheid op het werk" and the VOG lesson (23 November 2026): 6 of their 30 new words
    // have no picture (pictogram, zuurstof; strafblad, screening, personenregister, verleden).
    // 377 with the sign words of 29 November 2026: "alleen voor personeel" (text on a door) has no picture.
    for (const id of ['w.pictogram', 'w.zuurstof', 'w.alleenpersoneel', 'w.strafblad', 'w.verleden']) expect(abstract).toContain(id);
    for (const id of ['w.verbodentoegang', 'w.blusdeken', 'w.vog', 'w.beveiligerspas']) expect(abstract).not.toContain(id);
    // 364 with the eight new lessons of 26 November 2026: 21 of their 48 words have no picture (rights,
    // feelings and amounts: the discrimination lesson has none); the other 27 have a placeholder until
    // they are drawn (src/pictures/top8).
    for (const id of ['w.betalingsregeling', 'w.huurtoeslag', 'w.afkomst', 'w.contributie', 'w.batch', 'w.onthouden']) expect(abstract).toContain(id);
    for (const id of ['w.aanmaning', 'w.blauweenvelop', 'w.ondernemingsraad', 'w.tunneloven', 'w.labjas', 'w.rondleiding', 'w.reachtruck']) expect(abstract).not.toContain(id);
    // 376 with the four new lessons of 27 November 2026: 12 of their 24 words have no picture (rules,
    // amounts and words that would need text in the picture); the other 12 have a placeholder until
    // they are drawn (src/pictures/extra4).
    for (const id of ['w.beoordelingsgesprek', 'w.voorgezien', 'w.postcode', 'w.hoofdletters', 'w.zosnelmogelijk', 'w.aanvullendeverzekering']) expect(abstract).toContain(id);
    for (const id of ['w.functioneringsgesprek', 'w.vakje', 'w.piep', 'w.tandarts', 'w.gaatje', 'w.vulling']) expect(abstract).not.toContain(id);
    // 391 with "Wat is er gebeurd?" (4 December 2026): 14 of its 24 words have no picture (time words
    // and verb forms you cannot draw); the other 10 are drawn (src/pictures/past).
    for (const id of ['w.gedaan', 'w.gisteren', 'w.geweest', 'w.ging', 'w.elkaar', 'w.perongeluk']) expect(abstract).toContain(id);
    for (const id of ['w.opgeruimd', 'w.gebroken', 'w.gebeld', 'w.geholpen', 'w.gewacht']) expect(abstract).not.toContain(id);
    // 405 with "Waarom? Een reden geven" (4 December 2026): 14 of its 24 words have no picture (the
    // linking words want, omdat, daarom, zodat and other abstract words); the other 10 are drawn.
    for (const id of ['w.want', 'w.omdat', 'w.daarom', 'w.zodat', 'w.bedoeling']) expect(abstract).toContain(id);
    for (const id of ['w.lekkeband', 'w.wekker', 'w.nat', 'w.opvegen', 'w.snappen']) expect(abstract).not.toContain(id);
    // 408 with the four new lessons of 4 December 2026: 3 of their 24 words have no picture
    // (samenwerking, missen, vastleggen); the 12 sayings are drawn as what their words say.
    for (const id of ['w.samenwerking', 'w.missen', 'w.vastleggen']) expect(abstract).toContain(id);
    for (const id of ['w.inleveren', 'w.fotomaken', 'w.tandje', 'w.zand']) expect(abstract).not.toContain(id);
    // 417 with "Klanten helpen" (4 December 2026): 9 of its 24 words have no picture.
    for (const id of ['w.aanspreken', 'w.momentje', 'w.excuses', 'w.agressief']) expect(abstract).toContain(id);
    for (const id of ['w.wegwijzen', 'w.overschoen', 'w.klagen']) expect(abstract).not.toContain(id);
    // 421 with Dieren (4 December 2026): eetlust, lusteloos, dierziekte and gedrag.
    for (const id of ['w.eetlust', 'w.lusteloos', 'w.dierziekte', 'w.gedrag']) expect(abstract).toContain(id);
    // 425 with Hotel en recreatie (4 December 2026): op, later, groot (genoeg) and beschrijving.
    for (const id of ['w.op', 'w.later', 'w.groot', 'w.beschrijving']) expect(abstract).toContain(id);
    // 426 with "Veiligheid" at five lessons (5 December 2026): onveilig. The other 11 words of
    // l.lift and l.nearmiss are drawn.
    expect(abstract).toContain('w.onveilig');
    for (const id of ['w.knieen', 'w.snoer', 'w.bijnaongeluk', 'w.omvallen']) expect(abstract).not.toContain(id);
    // 440 with "Basis" (u.basis, 5 December 2026; owner's choice, 5 December 2026, after the
    // didactics review): its 13 small words have no picture (ik, jij, wij, ze, the six "ik" forms,
    // niet, geen, meer dan) and "veel" a memory picture; its 18 numbers are drawn as labels.
    // Since 9 December 2026 (the owner: "work out all families") ik, jij, wij, ze, ik moet, ik mag
    // and meer dan have a memory picture too (src/pictures/groupAbstract.tsx); niet and geen still none.
    for (const id of ['w.ik', 'w.ikben', 'w.niet', 'w.meerdan', 'w.veel']) expect(abstract).toContain(id);
    for (const id of ['w.een', 'w.twaalf', 'w.twintig']) expect(abstract).not.toContain(id);
    // 441 with "Ontvangst, bakken en vlees" (6 December 2026): vooraan, like achteraan.
    expect(abstract).toContain('w.vooraan');
    // 439 with more words with a picture (the owner, 9 December 2026, src/pictures/groupBeeld.tsx):
    // de hulpdiensten and uitvallen are drawn; 17 others got a memory picture and stay here.
    for (const id of ['w.hulpdiensten', 'w.uitvallen']) expect(abstract).not.toContain(id);
    // Abstract words in five families (the owner, 9 December 2026, src/pictures/groupAbstract.tsx):
    // 31 got a memory picture (wie, borden, gesprek, tijd, hoeveelheid) and stay here; grammar words
    // (dus, want, omdat, niet, geen) and rights stay without.
    for (const id of ['w.ik', 'w.moeten', 'w.klopt', 'w.nu', 'w.genoeg']) expect(abstract).toContain(id);
    for (const id of ['w.niet', 'w.geen', 'w.want', 'w.recht']) expect(allWords.find((w) => w.id === id)?.picture, id).toBe(false);
    // 441 with "Lichaamstaal" and "Gebaren op de werkvloer" (12 December 2026): de lichaamstaal and het gebaar.
    // 440 (16 December 2026): "de geboortedatum" drawn (portie 3); the memory pictures stay here.
    // 450 (19 December 2026): "Weer en werk" (u.weather), eight memory pictures and two moving-only words.
    // 467 (19 December 2026): "Straks en morgen" (u.future), 17 time and grammar words without a picture.
    // 469 (19 December 2026): "Op het land" (u.field): "het seizoen" and "de rustdag".
    // 470 (19 December 2026): "Op de vrachtwagen" (u.truck): "de rijtijd".
    // 471 (20 December 2026, drawing review): "zaterdag" became a memory picture; 472: "maandag" too.
    // 482 (21 December 2026): "Ouder en werk" (u.parent), ten memory pictures.
    // 492 (21 December 2026): "Feestdagen en geloof" (u.feast), nine memory pictures and "halal".
    // 507 (21 December 2026): "De klantmanager" (u.caseworker), 13 memory pictures, "de bijstand" and "de branche".
    // 576 (23 December 2026): daily life (eight units), 58 memory pictures and 11 without a picture.
    // 581 (28 December 2026): "Je maakt iets kapot" (l.breaking), one memory picture and four without a picture.
    expect(abstract.length).toBe(581);
    // Of the 191 (5 November 2026, the owner's trial of moving pictures, tests/motionPictures.test.ts):
    // 178 with no picture at all, 11 memory pictures ('hook') and 2 moving pictures ('motion':
    // "ontruimen" and "bijna", which were abstract). The 2 still never stand in a picture choice.
    // The second round (5 November 2026): 11 more abstract words got a moving picture only, and
    // in the last round "kiezen" (l.mychoice): 166 with no picture at all, 11 memory pictures and
    // 14 moving pictures (still 191 abstract). With the new lessons of 5 November 2026 (above):
    // 179 with no picture, 13 memory pictures (with opbouwen, halve dagen), 14 moving: 206. With
    // "Goed communiceren" 18 and "Feedback en overleg" 12 more with no picture: 209, and 236 in all.
    // "Moet het of mag het?" (8 November 2026) 6 more: 215, and 242 in all.
    // The sector lessons of 14 November 2026: 7 more, 222. "Hulp vragen" at four lessons: 6 more
    // with no picture (228) and 2 more memory pictures (moeilijk, makkelijk: 15). "Instructies":
    // 6 more with no picture (234) and 1 more memory picture (stoppen: 16).
    // The basis units at four lessons (23 November 2026): 73 more with no picture (307).
    // "Veiligheid op het werk" and the VOG lesson (23 November 2026): 6 more with no picture (313).
    // The eight new lessons of 26 November 2026: 21 more with no picture (334).
    // The four new lessons of 27 November 2026: 12 more with no picture (346).
    // "Wat is er gebeurd?" (4 December 2026): 14 more with no picture (time words and verb forms: 361).
    // "Waarom? Een reden geven" (4 December 2026): 14 more (375).
    // The four new lessons of 4 December 2026: 3 more (378).
    // "Klanten helpen" (4 December 2026): 9 more (387). Dieren (4 December 2026): 4 more (391).
    // Hotel en recreatie (4 December 2026): 4 more (395). "Veiligheid" at five lessons (5 December
    // 2026): 1 more, onveilig (396). "Basis" (5 December 2026; owner's choice, 5 December 2026,
    // after the didactics review): 13 more with no picture (409) and 1 more memory picture (veel: 17).
    // "Ontvangst, bakken en vlees" (6 December 2026): vooraan, like achteraan (410).
    // More words with a picture (the owner, 9 December 2026): 2 drawn, 17 memory pictures (391, 34).
    // Abstract words in five families (the owner, 9 December 2026): 31 more memory pictures (360, 65).
    // Memory pictures for abstract words with one plain scene (the owner, 12 December 2026, "maak zelf
    // de afweging"): 24 more (src/pictures/groupHookA-D.tsx), so 336 without and 89 with.
    // "Lichaamstaal" and "Gebaren op de werkvloer" (12 December 2026): de lichaamstaal and het gebaar (338).
    // Every drawable word, in portions (the owner, 16 December 2026): portie 1, 24 memory pictures (314, 113); portie 2, 19 more (295, 132);
    // portie 3, 24 more and one drawn, de geboortedatum (270, 156); portie 4, 19 more (251, 175);
    // portie 5, 21 more (230, 196); portie 6, the last 19 (211, 215).
    for (const id of ['w.zorgenmaken', 'w.ineens', 'w.twijfelen', 'w.vriendelijk', 'w.geduld', 'w.druk', 'w.proberen', 'w.oplossing', 'w.kritiek', 'w.verbeterpunt', 'w.agenda', 'w.beurt', 'w.nadoen', 'w.onveilig', 'w.veilig', 'w.ietsmis', 'w.onbekend', 'w.wegblijven', 'w.keuze', 'w.wijziging', 'w.beschikbaar', 'w.aanvragen', 'w.tijdelijk', 'w.vrij']) expect(allWords.find((w) => w.id === id)?.picture, id).toBe('hook');
    // "Weer en werk" (u.weather, 19 December 2026): 8 more (223).
    // Drawing review (20 December 2026): "zaterdag" (224) and "maandag" (225).
    // Round 7 (21 December 2026): 79 more memory pictures (304).
    // "Ouder en werk" (u.parent, 21 December 2026): 10 more (314).
    // "Feestdagen en geloof" (u.feast, 21 December 2026): 9 more (323).
    expect(allWords.filter((w) => w.picture === 'hook')).toHaveLength(395); // daily life (23 December 2026): 58 more; with "De klantmanager" (u.caseworker, 21 December 2026): 13 more
    // "Straks en morgen" (u.future, 19 December 2026): 17 more (228).
    // "Op het land" (u.field, 19 December 2026): 2 more (230).
    // "Op de vrachtwagen" (u.truck, 19 December 2026): 1 more (231).
    // Round 7 (21 December 2026): 79 of them got a memory picture (152).
    // "Feestdagen en geloof" (u.feast, 21 December 2026): "halal" (153).
    expect(allWords.filter((w) => w.picture === false)).toHaveLength(170); // daily life (23 December 2026): 11 more; with "de bijstand" and "de branche" (u.caseworker, 21 December 2026)
    expect(allWords.filter((w) => w.picture === 'motion').map((w) => w.id).sort()).toEqual([
      'w.automatisch', 'w.bijna', 'w.daarna', 'w.doorgeven', 'w.eerst', 'w.kiezen', 'w.ontruimen', 'w.ruilen',
      'w.tellen', 'w.uitloggen', 'w.verbeteren', 'w.verlengen', 'w.versturen', 'w.voordoen', 'w.waaien', 'w.wegwaaien',
    ]);
    const { lesson: hours } = findLesson('l.hours')!;
    expect(hours.words.every(hasPicture)).toBe(true);
    // Every word still has its emoji (data compatibility).
    for (const w of allWords) expect(w.emoji, w.id).toBeTruthy();
  });

  it('no picture choice ever targets or offers an abstract word', () => {
    runs((exercises, label) => {
      for (const ex of exercises) {
        if (ex.kind !== 'dutch' || ex.textOnly) continue;
        expect(hasPicture(ex.word), label).toBe(true);
        for (const o of ex.options) expect(hasPicture(o), `${label}: ${o.id}`).toBe(true);
      }
    });
  });

  it('never shows two options with the same or a look-alike picture', () => {
    runs((exercises, label) => {
      for (const ex of exercises) {
        if (ex.kind !== 'dutch' || ex.textOnly) continue;
        for (const [i, a] of ex.options.entries()) {
          for (const b of ex.options.slice(i + 1)) {
            expect(samePicture(a, b), `${label}: ${a.id} ${b.id}`).toBe(false);
            expect(looksAlike(a, b), `${label}: ${a.id} ${b.id}`).toBe(false);
          }
        }
        expect(new Set(ex.options.map((o) => o.id)).size, label).toBe(ex.options.length);
      }
    });
  });

  it('always has the right answer among the options, once', () => {
    runs((exercises, label) => {
      for (const ex of exercises) {
        if (ex.kind === 'meaning' || ex.kind === 'dutch' || ex.kind === 'listen') {
          expect(ex.options.filter((o) => o.id === ex.word.id), label).toHaveLength(1);
          expect(new Set(ex.options.map((o) => o.nl)).size, label).toBe(ex.options.length);
          expect(new Set(ex.options.map((o) => o.en)).size, label).toBe(ex.options.length);
        }
      }
    });
  });

  it('uses a picture word as the target whenever the lesson has one', () => {
    for (const lesson of allLessons) {
      if (!lesson.words.some(hasPicture)) continue;
      for (const seed of SEEDS) {
        // The picture choice comes after the match board (a review asks "which one is …" before it).
        const list = buildLesson(lesson, { review: false, seed });
        // Stap 3: in the second half of the path "Zet het vooraan" takes the picture choice's place.
        if (list.some((e) => e.kind === 'build' && (e.front || e.past))) continue;
        const ex = list.slice(list.findIndex((e) => e.kind === 'match')).find((e) => e.kind === 'dutch');
        expect(ex && hasPicture(ex.word), `${lesson.id} seed ${seed}`).toBe(true);
      }
    }
  });

  it('falls back to text cards for an abstract word or a lesson without pictures', () => {
    const { lesson: rights } = findLesson('l.rights')!;
    expect(rights.words.every((w) => !hasPicture(w))).toBe(true);
    for (const seed of SEEDS) {
      for (const quiet of [false, true]) {
        const dutch = buildLesson(rights, { review: false, seed, quiet }).filter((e) => e.kind === 'dutch');
        expect(dutch.length).toBeGreaterThan(0);
        for (const ex of dutch) expect(ex.kind === 'dutch' && ex.textOnly).toBe(true);
      }
    }
    const abstract = rights.words[0];
    const ex = dutchExercise(abstract, rights, createRng(5));
    expect(ex.textOnly).toBe(true);
    expect(ex.options.map((o) => o.id)).toContain(abstract.id);
    // At most three answers on a screen (the "at most 3" rule).
    expect(ex.options).toHaveLength(3);
  });

  it('keeps match pairs and quiet replacements on the same words', () => {
    for (const lesson of allLessons) {
      for (const seed of [1, 42]) {
        const loud = buildLesson(lesson, { review: false, seed });
        const quiet = buildLesson(lesson, { review: false, seed, quiet: true });
        expect(quiet).toHaveLength(loud.length);
        // The listening tasks became reading ones on the same words.
        const listened = loud.filter((e) => e.kind === 'listen' || e.kind === 'type').map((e) => (e as { word: { id: string } }).word.id);
        const quietWords = quiet.filter((e) => 'word' in e).map((e) => (e as { word: { id: string } }).word.id);
        for (const id of listened) expect(quietWords, `${lesson.id} ${id}`).toContain(id);
      }
    }
  });
});

describe('time words (group 27, the week strip)', { timeout: 20000 }, () => {
  const byId = (id: string) => allWords.find((w) => w.id === id)!;
  const calendars = ['w.vandaag', 'w.morgen', 'w.datum', 'w.rooster', 'w.dienst'].map(byId);
  const timeWords = allWords.filter((w) => w.look?.startsWith('kalender/'));
  const svg = (draw: () => JSX.Element) => renderToStaticMarkup(createElement(draw));

  it('each have their own look and a drawing of their own', async () => {
    const { default: words } = await import('../src/pictures/words');
    // 9: "maandag" is a memory picture since the drawing review of 20 December 2026 (no `look` any more).
    expect(timeWords).toHaveLength(9);
    expect(new Set(timeWords.map(lookKey)).size).toBe(timeWords.length);
    const drawn = timeWords.map((w) => svg(words[w.id]));
    expect(new Set(drawn).size).toBe(timeWords.length);
  });

  it('can stand side by side, but never next to another calendar picture', () => {
    for (const a of timeWords) {
      for (const b of timeWords) if (a !== b) expect(looksAlike(a, b), `${a.id} ${b.id}`).toBe(false);
      for (const c of calendars) expect(looksAlike(a, c), `${a.id} ${c.id}`).toBe(true);
    }
  });

  it('a real picture choice offers two time words side by side (l.dates)', () => {
    let seen = 0;
    for (const lesson of allLessons.filter((l) => l.words.some((w) => w.look))) {
      for (const seed of SEEDS) {
        for (const ex of buildLesson(lesson, { review: false, seed })) {
          if (ex.kind !== 'dutch' || ex.textOnly) continue;
          // Never a time word next to another calendar page.
          if (ex.options.some((o) => o.look)) for (const c of calendars) expect(ex.options.map((o) => o.id)).not.toContain(c.id);
          if (ex.options.filter((o) => o.look?.startsWith('kalender/')).length >= 2) seen++;
        }
      }
    }
    expect(seen).toBeGreaterThan(0);
  });

  it('two different days can be offered together, with different drawings', async () => {
    const { default: words } = await import('../src/pictures/words');
    const { lesson: dates } = findLesson('l.dates')!;
    // maandag (l.dates) and zaterdag (l.agree) are in different units; put them in one lesson.
    const days = ['w.maandag', 'w.zaterdag', 'w.weekend'].map(byId);
    // Since the drawing review of 20 December 2026 "maandag" and "zaterdag" are memory pictures (a column of
    // the week is not the same day in every country): never an option of a picture choice.
    for (const seed of SEEDS) {
      const ex = dutchExercise(days[2], { ...dates, words: days }, createRng(seed));
      expect(ex.options.map((o) => o.id), `seed ${seed}`).not.toContain('w.zaterdag');
      expect(ex.options.map((o) => o.id), `seed ${seed}`).not.toContain('w.maandag');
    }
    const drawn = days.map((d) => svg(words[d.id]));
    expect(new Set(drawn).size).toBe(days.length);
    // Their emoji differ from a plain calendar's look only by `look`: without it they would clash.
    expect(looksAlike({ emoji: days[0].emoji }, { emoji: days[1].emoji })).toBe(true);
  });
});

describe('drawn pictures (group 24)', () => {
  it('the 33 words that had only an emoji have a drawing', async () => {
    const { default: words } = await import('../src/pictures/words');
    const ids = [
      'w.voornaam', 'w.achternaam', 'w.spellen', 'w.telefoonnummer', 'w.formulier', 'w.papieren', 'w.werknemer',
      'w.taalles', 'w.zwanger', 'w.kinderopvang', 'w.ophalen', 'w.ziekkind', 'w.mail', 'w.arm', 'w.hand', 'w.oog',
      'w.slapen', 'w.ontbijt', 'w.bewegen', 'w.moe', 'w.sparen', 'w.sleutel', 'w.verhuizen', 'w.busje', 'w.gewas',
      'w.rij', 'w.oogsten', 'w.sorteren', 'w.krat', 'w.spuitmiddelen', 'w.bespoten', 'w.plukkar', 'w.bukken',
    ];
    expect(ids).toHaveLength(33);
    for (const id of ids) expect(typeof words[id], id).toBe('function');
  });
});

describe('drawn pictures', () => {
  it('the Entree words of group 25 have a drawing (no longer only an emoji)', async () => {
    const { default: words } = await import('../src/pictures/words');
    const ids = [
      'w.drinken', 'w.hitte', 'w.werkbon', 'w.lezen', 'w.handtekening', 'w.opruimen', 'w.gereedschap', 'w.zagen',
      'w.vonk', 'w.gehoorbescherming', 'w.lawaai', 'w.stekker', 'w.elektricien', 'w.band', 'w.olie', 'w.accu',
      'w.monteur', 'w.proefrit', 'w.rijbewijs', 'w.repareren', 'w.stage', 'w.school', 'w.leerdoel', 'w.portfolio',
      'w.stemmen', 'w.agent', 'w.scherm', 'w.vergrendelen', 'w.afzender', 'w.klikken', 'w.bijlage', 'w.ictafdeling',
    ];
    expect(ids).toHaveLength(32);
    for (const id of ids) {
      expect(allWords.some((w) => w.id === id), id).toBe(true);
      expect(typeof words[id], id).toBe('function');
    }
  });
});

describe('unit icons', () => {
  it('every unit has a drawn icon next to its title', async () => {
    const { units } = await import('../src/content/curriculum');
    const { unitIcons } = await import('../src/content/unitIcons');
    const { loadPictures, iconPictures } = await import('../src/pictures');
    await loadPictures();
    const { pictures } = await import('../src/pictures');
    for (const u of units) {
      const id = unitIcons[u.id];
      expect(id, u.id).toBeTruthy();
      expect(Boolean(pictures[id] ?? iconPictures[id]), `${u.id}: ${id}`).toBe(true);
    }
    // One picture per unit, so the path never shows the same icon twice.
    expect(new Set(Object.values(unitIcons)).size).toBe(Object.keys(unitIcons).length);
  });

  it('every work-rules unit has a drawn icon too, Dutch and Belgian, one per unit within the track', async () => {
    const { rulesUnits, sectorRulesUnits } = await import('../src/content/regels');
    const { beRulesUnits, beSectorRulesUnits } = await import('../src/content/regels/be');
    const { rulesUnitIcons, unitIcon } = await import('../src/content/unitIcons');
    const { loadPictures, iconPictures } = await import('../src/pictures');
    await loadPictures();
    const { pictures } = await import('../src/pictures');
    for (const u of [...rulesUnits, ...sectorRulesUnits, ...beRulesUnits, ...beSectorRulesUnits]) {
      const id = unitIcon(u.id);
      expect(id, u.id).toBeTruthy();
      expect(Boolean(pictures[id] ?? iconPictures[id]), `${u.id}: ${id}`).toBe(true);
    }
    expect(Object.keys(rulesUnitIcons).sort()).toEqual([...rulesUnits, ...sectorRulesUnits].map((u) => u.id).sort());
    expect(new Set(Object.values(rulesUnitIcons)).size).toBe(Object.keys(rulesUnitIcons).length);
  });
});
