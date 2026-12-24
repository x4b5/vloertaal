import type { UiKey } from '../i18n/types';
import type { ThemeId } from './themes';
import { THEME_UNITS } from './themes';
import { nlId } from './regels/be/ids';
import { beTaalOf, taalBeUnit } from './taalBe';

/**
 * "Wat kun je nu?": per onderwerp 2 of 3 korte can-do-zinnen in de ik-vorm (werkplan stap 2.6,
 * "Uitlijnen op A2/1F"). Ze staan op het certificaat-scherm, op het certificaat zelf als het past
 * (src/lib/certCanvas.ts certKunFits), als aantal op de begeleiderskaart (src/lib/kaart.ts) en
 * als tabel op de pagina voor begeleiders (src/content/pro.ts) en in docs/kun-je-nu.md.
 *
 * CONCEPT: een NT2-docent moet deze zinnen en de niveaus nog nakijken. De zinnen zeggen alleen
 * wat de lessen van het onderwerp echt oefenen (de woorden, zinnen, gesprekjes en
 * spreekopdrachten; in Werkregels de verhalen, regelkaarten, kaartjes en "Zo zeg je het").
 *
 * "Past bij": elke zin heeft een niveau en een vaardigheid waar hij bij **past**. Taal: A1 of A2
 * van het ERK; een A2-zin heet op het scherm "op weg naar A2" (niveauLabel), want de Taal-route
 * gaat van A0 naar A1, op weg naar A2. Werkregels: 1F (Referentiekader taal, ongeveer A2). Dat is
 * een richtlijn voor begeleiders, geen officieel niveau en geen toets: zeg altijd "past bij",
 * nooit "officieel".
 *
 * Vertalingen (alleen het spoor Taal; Werkregels is alleen Nederlands): de `id` van een zin is
 * zijn sleutel in src/i18n/kunjenu/<taal>.ts, zoals een unit-id in src/i18n/<taal>.ts. Verplicht
 * voor de onderwerpen van de thema's in KUN_VERTAALD (tests/kunJeNu.test.ts, tests/i18n.test.ts):
 * sinds 31 oktober 2026 alle acht thema's. De Engelse zin (`en`) is de hulptaal Engels.
 */

/** Het niveau waar een zin bij past: A1 of A2 (ERK), of 1F (Werkregels). */
export type KunNiveau = 'A1' | 'A2' | '1F';
/** De vaardigheid waar een zin bij past. */
export type KunVaardigheid = 'luisteren' | 'spreken' | 'lezen' | 'schrijven' | 'gesprekken';

export interface KunZin {
  /** "kjn.u.time.1": ook de sleutel van de vertaling (Taal). */
  id: string;
  nl: string;
  /** Engels (alleen Taal): de hulptaal Engels, en de terugval als een vertaling ontbreekt. */
  en?: string;
  niveau: KunNiveau;
  vaardigheid: KunVaardigheid;
}

export interface KunOnderwerp {
  /** Het id van de unit ("u.time", "r.loon"). */
  unit: string;
  /** De Nederlandse titel van het onderwerp (tests/kunJeNu.test.ts: gelijk aan de unit). */
  titel: string;
  zinnen: KunZin[];
}

type Rij = [nl: string, niveau: KunNiveau, vaardigheid: KunVaardigheid, en?: string];

const onderwerp = (unit: string, titel: string, rijen: Rij[]): KunOnderwerp => ({
  unit,
  titel,
  zinnen: rijen.map(([nl, niveau, vaardigheid, en], i) => ({ id: `kjn.${unit}.${i + 1}`, nl, ...(en ? { en } : {}), niveau, vaardigheid })),
});

/** Spoor Taal: per onderwerp, in de volgorde van de thema's. */
export const KUN_TAAL: KunOnderwerp[] = [
  // Starten
  onderwerp('u.firstday', 'Eerste werkdag', [
    ['Ik kan mezelf voorstellen aan een collega.', 'A1', 'gesprekken', 'I can introduce myself to a colleague.'],
    ['Ik kan vragen bij wie ik me moet melden.', 'A1', 'spreken', 'I can ask who I need to report to.'],
  ]),
  onderwerp('u.help', 'Hulp vragen', [
    ['Ik kan zeggen dat ik het niet begrijp.', 'A1', 'gesprekken', 'I can say that I do not understand.'],
    ['Ik kan vragen of iemand langzamer praat.', 'A1', 'spreken', 'I can ask someone to speak more slowly.'],
  ]),
  // "Basis" (5 December 2026): the small words and the numbers 1 to 20.
  onderwerp('u.basis', '(Herhaal) de basis', [
    ['Ik kan de getallen tot twintig verstaan en zeggen.', 'A1', 'luisteren', 'I can understand and say the numbers up to twenty.'],
    ['Ik kan zeggen wie ik ben en wat ik heb.', 'A1', 'spreken', 'I can say who I am and what I have.'],
    ['Ik kan zeggen wat ik moet, mag en wil.', 'A1', 'gesprekken', 'I can say what I must, may and want to do.'],
  ]),
  onderwerp('u.do', 'Instructies', [
    ['Ik kan een korte opdracht verstaan, zoals "Zet het neer".', 'A1', 'luisteren', 'I can understand a short instruction, like "Zet het neer".'],
    ['Ik kan zeggen dat ik klaar ben met een taak.', 'A1', 'gesprekken', 'I can say that I am done with a task.'],
  ]),
  onderwerp('u.tools', 'Slimme hulpmiddelen', [
    ['Ik kan vragen of iemand het opschrijft of laat zien.', 'A1', 'spreken', 'I can ask someone to write it down or show me.'],
    ['Ik kan een opdracht herhalen om te checken.', 'A2', 'gesprekken', 'I can repeat an instruction to check I understood.'],
    ['Ik kan zeggen dat ik Nederlands wil oefenen.', 'A1', 'gesprekken', 'I can say that I want to practise Dutch.'],
  ]),
  onderwerp('u.data', 'Getallen en gegevens', [
    ['Ik kan mijn naam spellen.', 'A1', 'spreken', 'I can spell my name.'],
    ['Ik kan zeggen op welke dagen ik kan werken.', 'A1', 'gesprekken', 'I can say on which days I can work.'],
    ['Ik kan een datum verstaan.', 'A1', 'luisteren', 'I can understand a date.'],
  ]),
  onderwerp('u.sounds', 'Klanken', [
    ['Ik kan woorden als man en maan uit elkaar houden.', 'A1', 'luisteren', 'I can hear the difference between words like man and maan.'],
    ['Ik kan korte zinnen met lastige klanken nazeggen.', 'A1', 'spreken', 'I can repeat short sentences with difficult sounds.'],
  ]),
  // Veilig werken
  // "Veiligheid" became two topics on 8 November 2026: the accident sentence went to "Als het
  // misgaat" (was kjn.u.safety.2, now kjn.u.emergency.2), so the not-yet one is kjn.u.safety.2;
  // the translations moved along. kjn.u.emergency.1 is new (l.alarm, s.alarm.1).
  onderwerp('u.safety', 'Veiligheid', [
    ['Ik kan een waarschuwing als "Pas op!" verstaan.', 'A1', 'luisteren', 'I can understand a warning like "Pas op!".'],
    ['Ik kan zeggen dat ik iets nog niet geleerd heb.', 'A2', 'gesprekken', 'I can say that I have not learned something yet.'],
    // l.lift and l.nearmiss (5 December 2026): at most three lines a topic.
    ['Ik kan om hulp vragen als iets te zwaar is.', 'A1', 'spreken', 'I can ask for help when something is too heavy.'],
  ]),
  onderwerp('u.emergency', 'Als het misgaat', [
    ['Ik kan vragen waar de brandblusser hangt.', 'A1', 'spreken', 'I can ask where the fire extinguisher is.'],
    ['Ik kan een ongeluk melden.', 'A2', 'spreken', 'I can report an accident.'],
  ]),
  // Veiligheid op het werk (23 November 2026): two lines. Modest on purpose (the owner's rule): some
  // words, no promise about VCA.
  onderwerp('u.safework', 'Veiligheid op het werk', [
    ['Ik kan een aantal woorden over veiligheidsborden en brand herkennen.', 'A2', 'lezen', 'I can recognise some words about safety signs and fire.'],
    ['Ik kan vragen of een middel giftig is.', 'A2', 'gesprekken', 'I can ask if a product is toxic.'],
    // l.height (5 December 2026): at most three lines a topic.
    ['Ik kan een collega vragen de ladder vast te houden.', 'A1', 'spreken', 'I can ask a colleague to hold the ladder.'],
  ]),
  // Weer en werk (19 December 2026): two lines.
  onderwerp('u.weather', 'Weer en werk', [
    ['Ik kan zeggen dat ik last heb van de hitte.', 'A2', 'spreken', 'I can say that the heat is bothering me.'],
    ['Ik kan vragen of het werk doorgaat bij slecht weer.', 'A2', 'gesprekken', 'I can ask if work goes ahead in bad weather.'],
  ]),
  // Werk vinden
  onderwerp('u.apply', 'Solliciteren', [
    ['Ik kan vertellen welke ervaring ik heb.', 'A2', 'spreken', 'I can say what experience I have.'],
    ['Ik kan in een sollicitatiegesprek iets over mezelf vertellen.', 'A2', 'gesprekken', 'I can talk about myself in a job interview.'],
  ]),
  onderwerp('u.contract', 'Werk en contract', [
    ['Ik kan vragen hoeveel uur ik per week werk.', 'A2', 'spreken', 'I can ask how many hours a week I work.'],
    ['Ik kan vragen of mijn contract tijdelijk of vast is.', 'A2', 'spreken', 'I can ask if my contract is temporary or permanent.'],
    ['Ik kan zeggen wanneer ik wel en niet kan werken.', 'A2', 'gesprekken', 'I can say when I can and cannot work.'],
  ]),
  // Werken via een uitzendbureau (23 November 2026): two lines.
  onderwerp('u.uitzend', 'Werken via een uitzendbureau', [
    ['Ik kan vragen in welke fase ik zit.', 'A1', 'gesprekken', 'I can ask which phase I am in.'],
    ['Ik kan vragen waarvoor een inhouding op mijn loon is.', 'A2', 'gesprekken', 'I can ask what a deduction from my pay is for.'],
  ]),
  onderwerp('u.grow', 'Diploma’s en verder komen', [
    ['Ik kan vertellen welke diploma’s en certificaten ik heb.', 'A2', 'spreken', 'I can say which diplomas and certificates I have.'],
    ['Ik kan zeggen waar ik goed in ben.', 'A2', 'gesprekken', 'I can say what I am good at.'],
  ]),
  onderwerp('u.lost', 'Werk kwijt', [
    ['Ik kan zeggen dat mijn contract stopt.', 'A2', 'spreken', 'I can say that my contract is ending.'],
    ['Ik kan vragen of mijn vakantiegeld wordt uitbetaald.', 'A2', 'gesprekken', 'I can ask if my holiday pay will be paid out.'],
  ]),
  onderwerp('u.stage', 'Stage lopen', [
    ['Ik kan vragen wie mijn praktijkopleider is.', 'A2', 'spreken', 'I can ask who my workplace trainer is.'],
    ['Ik kan om feedback en een voorbeeld vragen.', 'A2', 'gesprekken', 'I can ask for feedback and an example.'],
  ]),
  // Je baan
  onderwerp('u.time', 'Tijd en rooster', [
    ['Ik kan zeggen hoe laat mijn dienst begint.', 'A1', 'gesprekken', 'I can say what time my shift starts.'],
    ['Ik kan zeggen dat ik ziek ben.', 'A1', 'spreken', 'I can say that I am sick.'],
  ]),
  onderwerp('u.pay', 'Loon', [
    ['Ik kan zeggen dat mijn loonstrook niet klopt.', 'A2', 'spreken', 'I can say that my payslip is not right.'],
    ['Ik kan woorden als bruto en netto lezen.', 'A2', 'lezen', 'I can read words like bruto and netto.'],
  ]),
  // "Verlof en ziekte" became two topics on 5 November 2026: the first sentence stays with Verlof
  // (same id), the second goes to Ziekte (now kjn.u.sick.1); kjn.u.leave.2 is new (l.kids).
  onderwerp('u.leave', 'Verlof', [
    ['Ik kan verlof aanvragen.', 'A2', 'spreken', 'I can ask for leave.'],
    ['Ik kan zeggen dat mijn kind ziek is.', 'A2', 'gesprekken', 'I can say that my child is sick.'],
  ]),
  onderwerp('u.sick', 'Ziekte', [
    ['Ik kan me ziek melden en beter melden.', 'A2', 'gesprekken', 'I can call in sick and report back when I am better.'],
    // l.backtowork "Weer aan het werk na ziekte" (5 November 2026).
    ['Ik kan zeggen wat ik nog niet kan.', 'A2', 'spreken', 'I can say what I cannot do yet.'],
    ['Ik kan zeggen dat ik eerst halve dagen werk.', 'A2', 'gesprekken', 'I can say that I work half days at first.'],
  ]),
  onderwerp('u.contact', 'Bellen en appen met je werk', [
    ['Ik kan bellen en zeggen wie ik ben.', 'A1', 'gesprekken', 'I can call and say who I am.'],
    ['Ik kan vragen of iemand mij terugbelt.', 'A2', 'spreken', 'I can ask someone to call me back.'],
    ['Ik kan een kort bericht aan mijn werk schrijven.', 'A2', 'schrijven', 'I can write a short message to work.'],
  ]),
  onderwerp('u.house', 'Huisregels', [
    ['Ik kan regels als "Roken verboden" lezen.', 'A1', 'lezen', 'I can read rules like "Roken verboden".'],
    ['Ik kan vragen waar ik mag roken.', 'A1', 'spreken', 'I can ask where I am allowed to smoke.'],
    ['Ik kan zeggen dat iets niet mag.', 'A2', 'gesprekken', 'I can say that something is not allowed.'],
  ]),
  onderwerp('u.numbers', 'Rekenen: tijd, geld, maten', [
    ['Ik kan tijden als "kwart over vier" verstaan.', 'A1', 'luisteren', 'I can understand times like "kwart over vier".'],
    ['Ik kan zeggen hoeveel iets kost of weegt.', 'A1', 'spreken', 'I can say how much something costs or weighs.'],
    // l.counting "Getallen" (4 November 2026): the listening pairs 13/30, 17/70, 47/74.
    ['Ik kan getallen als 13 en 30 uit elkaar houden.', 'A1', 'luisteren', 'I can tell numbers like 13 and 30 apart.'],
  ]),
  onderwerp('u.shop', 'In de winkel', [
    ['Ik kan vragen of een klant wil pinnen.', 'A2', 'gesprekken', 'I can ask a customer if they want to pay by card.'],
    ['Ik kan een klant de weg in de winkel wijzen.', 'A2', 'gesprekken', 'I can show a customer the way in the shop.'],
  ]),
  onderwerp('u.ai', 'Slimme apps en AI', [
    ['Ik kan vragen of een antwoord klopt.', 'A2', 'spreken', 'I can ask if an answer is right.'],
    ['Ik kan zeggen dat ik met een mens wil praten.', 'A2', 'gesprekken', 'I can say that I want to talk to a person.'],
  ]),
  onderwerp('u.finish', 'Je werk afronden', [
    ['Ik kan vragen wat een woord op de werkbon betekent.', 'A2', 'gesprekken', 'I can ask what a word on the work order means.'],
    ['Ik kan zeggen wat klaar is en wat niet.', 'A2', 'spreken', 'I can say what is finished and what is not.'],
  ]),
  // Wat is er gebeurd? (4 December 2026): the past tense, two lines.
  onderwerp('u.past', 'Wat is er gebeurd?', [
    ['Ik kan zeggen wat ik gedaan heb.', 'A2', 'spreken', 'I can say what I have done.'],
    ['Ik kan vertellen wat er gebeurd is.', 'A2', 'gesprekken', 'I can tell someone what has happened.'],
  ]),
  // Straks en morgen (19 December 2026): plans and preferences, two lines.
  onderwerp('u.future', 'Straks en morgen', [
    ['Ik kan zeggen wat ik straks ga doen.', 'A2', 'spreken', 'I can say what I am going to do later.'],
    ['Ik kan zeggen wat ik liever doe.', 'A2', 'gesprekken', 'I can say what I would rather do.'],
  ]),
  onderwerp('u.online', 'Online op je werk', [
    ['Ik kan zeggen dat mijn wachtwoord niet werkt.', 'A2', 'gesprekken', 'I can say that my password does not work.'],
    ['Ik kan een verdachte mail herkennen.', 'A2', 'lezen', 'I can recognise a suspicious e-mail.'],
  ]),
  // Samenwerken
  onderwerp('u.teamwork', 'Samenwerken', [
    ['Ik kan zeggen dat ik ergens mee zit.', 'A2', 'gesprekken', 'I can say that something is bothering me.'],
    ['Ik kan rustig nee zeggen tegen extra werk.', 'A2', 'gesprekken', 'I can calmly say no to extra work.'],
    ['Ik kan vragen wat ik eerst moet doen.', 'A1', 'spreken', 'I can ask what I need to do first.'],
  ]),
  // "Goed communiceren" (5 November 2026): l.explain, l.listen and l.talkintime (at most three: no
  // sentence for l.calm and l.reachable).
  onderwerp('u.communicate', 'Goed communiceren', [
    ['Ik kan uitleggen wat er mis is.', 'A2', 'spreken', 'I can explain what is wrong.'],
    ['Ik kan zeggen wat ik heb gehoord.', 'A2', 'gesprekken', 'I can say what I heard.'],
    ['Ik kan op tijd vragen om een gesprek.', 'A2', 'gesprekken', 'I can ask for a talk in time.'],
  ]),
  // Waarom? Een reden geven (4 December 2026): two lines.
  onderwerp('u.reason', 'Waarom? Een reden geven', [
    ['Ik kan zeggen waarom ik te laat ben.', 'A2', 'spreken', 'I can say why I am late.'],
    ['Ik kan vragen waarom iets moet.', 'A2', 'gesprekken', 'I can ask why something must be done.'],
  ]),
  // Klanten helpen (4 December 2026): two lines.
  onderwerp('u.customers', 'Klanten helpen', [
    ['Ik kan een bezoeker de weg wijzen.', 'A2', 'spreken', 'I can show a visitor the way.'],
    ['Ik kan rustig reageren als een klant klaagt.', 'A2', 'gesprekken', 'I can react calmly when a customer complains.'],
  ]),
  // "Feedback en overleg" (5 November 2026): getting feedback, giving it, the team meeting.
  onderwerp('u.feedback', 'Feedback en overleg', [
    ['Ik kan om een voorbeeld vragen bij feedback.', 'A2', 'gesprekken', 'I can ask for an example when I get feedback.'],
    ['Ik kan vriendelijk zeggen wat beter kan.', 'A2', 'spreken', 'I can say kindly what can be better.'],
    ['Ik kan in een werkoverleg een vraag stellen.', 'A2', 'gesprekken', 'I can ask a question in a team meeting.'],
  ]),
  onderwerp('u.social', 'Omgang met collega’s', [
    ['Ik kan een praatje maken in de pauze.', 'A2', 'gesprekken', 'I can make small talk during the break.'],
    ['Ik kan zeggen dat ik een fout heb gemaakt.', 'A2', 'spreken', 'I can say that I made a mistake.'],
    ['Ik kan zeggen dat iets over mijn grens gaat.', 'A2', 'spreken', 'I can say that something crosses my line.'],
  ]),
  onderwerp('u.sayings', 'Uitdrukkingen en gezegden', [
    ['Ik kan een paar gewone uitdrukkingen verstaan.', 'A2', 'luisteren', 'I can understand a few common expressions.'],
    ['Ik kan zeggen dat iets een eitje is.', 'A2', 'spreken', 'I can say that something is a piece of cake.'],
  ]),
  // Je rechten
  onderwerp('u.rights', 'Regels en rechten', [
    ['Ik kan zeggen dat ik recht heb op pauze.', 'A2', 'spreken', 'I can say that I have a right to a break.'],
    ['Ik kan zeggen dat ik een klacht wil indienen.', 'A2', 'spreken', 'I can say that I want to make a complaint.'],
    // l.discrimination (26 November 2026).
    ['Ik kan zeggen dat ik anders behandeld word.', 'A2', 'spreken', 'I can say that I am treated differently.'],
  ]),
  onderwerp('u.exploit', 'Uitbuiting herkennen', [
    ['Ik kan zeggen dat ik mijn paspoort zelf houd.', 'A2', 'gesprekken', 'I can say that I keep my passport myself.'],
    ['Ik kan vragen of ik iets anoniem kan melden.', 'A2', 'spreken', 'I can ask if I can report something anonymously.'],
  ]),
  // Leven in Nederland
  onderwerp('u.papers', 'Wonen en papieren', [
    ['Ik kan zeggen dat mijn adres is veranderd.', 'A2', 'spreken', 'I can say that my address has changed.'],
    ['Ik kan vragen hoeveel de huur is.', 'A2', 'spreken', 'I can ask how much the rent is.'],
  ]),
  onderwerp('u.health', 'Gezondheid', [
    ['Ik kan zeggen waar ik pijn heb.', 'A1', 'spreken', 'I can say where it hurts.'],
    ['Ik kan een afspraak bij de huisarts vragen.', 'A2', 'gesprekken', 'I can ask for an appointment with the GP.'],
    // l.feelwell "Je goed voelen op het werk" (5 November 2026): "Het is te veel.", and asking to talk.
    ['Ik kan zeggen dat het werk me te veel wordt.', 'A2', 'spreken', 'I can say that the work is getting too much for me.'],
  ]),
  onderwerp('u.money', 'Geld en post', [
    ['Ik kan zeggen dat ik een brief niet begrijp.', 'A2', 'spreken', 'I can say that I do not understand a letter.'],
    ['Ik kan nee zeggen tegen een oplichter aan de telefoon.', 'A2', 'gesprekken', 'I can say no to a scammer on the phone.'],
    // l.debthelp (26 November 2026).
    ['Ik kan om een betalingsregeling vragen.', 'A2', 'gesprekken', 'I can ask for a payment plan.'],
  ]),
  onderwerp('u.travel', 'Naar je werk', [
    ['Ik kan vertellen hoe ik naar mijn werk kom.', 'A1', 'gesprekken', 'I can say how I get to work.'],
    ['Ik kan vragen waar de bushalte is.', 'A1', 'spreken', 'I can ask where the bus stop is.'],
  ]),
  onderwerp('u.society', 'Meedoen in Nederland', [
    ['Ik kan vragen of ik mag stemmen.', 'A2', 'spreken', 'I can ask if I am allowed to vote.'],
    ['Ik kan zeggen dat ik bezwaar wil maken.', 'A2', 'spreken', 'I can say that I want to object.'],
  ]),
  // Jouw sector
  onderwerp('u.warehouse', 'In het magazijn', [
    ['Ik kan korte opdrachten in het magazijn verstaan.', 'A1', 'luisteren', 'I can understand short instructions in the warehouse.'],
    ['Ik kan zeggen waar iets staat: links of rechts.', 'A1', 'gesprekken', 'I can say where something is: left or right.'],
    // l.orderpick (26 November 2026).
    ['Ik kan zeggen dat ik zonder opleiding geen reachtruck rijd.', 'A2', 'gesprekken', 'I can say that I do not drive a reach truck without training.'],
  ]),
  onderwerp('u.build', 'Op de bouw', [
    ['Ik kan een waarschuwing op de bouw verstaan.', 'A1', 'luisteren', 'I can understand a warning on the building site.'],
    ['Ik kan om gereedschap vragen.', 'A1', 'spreken', 'I can ask for a tool.'],
  ]),
  onderwerp('u.factory', 'In de productie', [
    ['Ik kan zeggen dat er een storing is.', 'A1', 'spreken', 'I can say that there is a breakdown.'],
    ['Ik kan zeggen wat er mis is met een product.', 'A2', 'gesprekken', 'I can say what is wrong with a product.'],
    // Voedselverwerking (l.food, 5 November 2026).
    ['Ik kan melden dat ik een wondje heb.', 'A1', 'spreken', 'I can report that I have a small cut.'],
  ]),
  onderwerp('u.care', 'In de zorg', [
    ['Ik kan een cliënt vragen of ik mag helpen.', 'A2', 'gesprekken', 'I can ask a client if I may help.'],
    ['Ik kan iets doorgeven aan de verpleegkundige.', 'A2', 'spreken', 'I can pass something on to the nurse.'],
  ]),
  onderwerp('u.horeca', 'In de horeca', [
    ['Ik kan gasten vragen wat ze willen drinken.', 'A1', 'gesprekken', 'I can ask guests what they would like to drink.'],
    ['Ik kan zeggen dat ik het aan de chef vraag.', 'A2', 'gesprekken', 'I can say that I will ask the chef.'],
  ]),
  onderwerp('u.clean', 'Schoonmaken', [
    ['Ik kan vragen waar de schoonmaakspullen staan.', 'A1', 'spreken', 'I can ask where the cleaning things are.'],
    ['Ik kan iemand waarschuwen dat de vloer glad is.', 'A1', 'spreken', 'I can warn someone that the floor is slippery.'],
  ]),
  onderwerp('u.kas', 'In de kas', [
    ['Ik kan vragen in welke rij ik begin.', 'A1', 'spreken', 'I can ask which row I start in.'],
    ['Ik kan vragen of een kas bespoten is.', 'A2', 'gesprekken', 'I can ask if a greenhouse has been sprayed.'],
  ]),
  onderwerp('u.tech', 'In de werkplaats', [
    ['Ik kan vragen of er nog stroom op staat.', 'A2', 'spreken', 'I can ask if the power is still on.'],
    ['Ik kan zeggen dat een kabel kapot is.', 'A1', 'spreken', 'I can say that a cable is broken.'],
  ]),
  onderwerp('u.garage', 'In de garage', [
    ['Ik kan zeggen dat een band lek is.', 'A1', 'spreken', 'I can say that a tyre is flat.'],
    ['Ik kan zeggen dat de klant eerst akkoord moet zijn.', 'A2', 'gesprekken', 'I can say that the customer must agree first.'],
  ]),
  // Vervoer en bezorging (5 November 2026).
  onderwerp('u.delivery', 'Vervoer en bezorging', [
    ['Ik kan zeggen dat de klant niet thuis is.', 'A1', 'spreken', 'I can say that the customer is not at home.'],
    ['Ik kan de buren vragen een pakket aan te nemen.', 'A2', 'gesprekken', 'I can ask the neighbours to take in a parcel.'],
    ['Ik kan vragen wie mijn route en mijn tijden bepaalt.', 'A2', 'spreken', 'I can ask who decides my route and my times.'],
  ]),
  // Voorraad, retouren en de koelcel (6 December 2026, the third own unit of Logistiek): two lines;
  // the translations follow with those of its lessons (src/content/translationPending.ts).
  onderwerp('u.stock', 'Voorraad, retouren en de koelcel', [
    ['Ik kan zeggen dat de voorraad niet klopt.', 'A1', 'spreken', 'I can say that the stock is not right.'],
    ['Ik kan vragen wat een foutmelding betekent.', 'A1', 'gesprekken', 'I can ask what an error message means.'],
  ]),
  // Tegels, stuc en verf (20 November 2026): one line per lesson, the next lessons add theirs.
  onderwerp('u.afbouw', 'Tegels, stuc en verf', [
    ['Ik kan om de lijmkam of de troffel vragen.', 'A1', 'spreken', 'I can ask for the notched trowel or the trowel.'],
    ['Ik kan vragen waar ik met de tegels begin.', 'A1', 'gesprekken', 'I can ask where I start with the tiles.'],
    ['Ik kan zeggen dat de muur nog niet droog is.', 'A1', 'spreken', 'I can say that the wall is not dry yet.'],
  ]),
  // Metselen, hout en vastmaken (20 November 2026): two lines for now; the translations follow
  // with those of its lessons (src/content/translationPending.ts).
  onderwerp('u.ruwbouw', 'Metselen, hout en vastmaken', [
    ['Ik kan om de handzaag of de accuboor vragen.', 'A1', 'spreken', 'I can ask for the handsaw or the cordless drill.'],
    ['Ik kan vragen hoe ik een plank vastmaak.', 'A1', 'gesprekken', 'I can ask how I fix a plank.'],
  ]),
  // Machines en gereedschap (21 November 2026): two lines; the translations follow with those of
  // its lessons (src/content/translationPending.ts).
  onderwerp('u.machines', 'Machines en gereedschap', [
    ['Ik kan zeggen dat de afscherming kapot is.', 'A1', 'spreken', 'I can say that the machine guard is broken.'],
    ['Ik kan vragen hoe vaak ik een monster neem.', 'A1', 'gesprekken', 'I can ask how often I take a sample.'],
  ]),
  // Elektra, leidingen en metaal (21 November 2026): two lines.
  onderwerp('u.install', 'Elektra, leidingen en metaal', [
    ['Ik kan vragen of ik de meterkast mag openmaken.', 'A1', 'gesprekken', 'I can ask if I may open the fuse box.'],
    ['Ik kan zeggen dat een koppeling lekt.', 'A1', 'spreken', 'I can say that a fitting is leaking.'],
  ]),
  // Assemblage en montage (21 November 2026): two lines.
  onderwerp('u.montage', 'Assemblage en montage', [
    ['Ik kan zeggen dat de onderdelenbak bijna leeg is.', 'A1', 'spreken', 'I can say that the parts bin is almost empty.'],
    ['Ik kan vragen hoe vast een bout moet.', 'A1', 'gesprekken', 'I can ask how tight a bolt must be.'],
  ]),
  // Ouder en werk (21 December 2026): two lines.
  onderwerp('u.parent', 'Ouder en werk', [
    ['Ik kan mijn kind ziek melden bij school.', 'A2', 'spreken', 'I can let the school know that my child is sick.'],
    ['Ik kan de juf vragen hoe het op school gaat.', 'A2', 'gesprekken', 'I can ask the teacher how my child is doing.'],
  ]),
  // Feestdagen en geloof (21 December 2026): two lines.
  onderwerp('u.feast', 'Feestdagen en geloof', [
    ['Ik kan een vrije dag vragen voor mijn feest.', 'A2', 'spreken', 'I can ask for a day off for my feast.'],
    ['Ik kan vriendelijk nee zeggen tegen alcohol.', 'A1', 'gesprekken', 'I can say no to alcohol in a friendly way.'],
  ]),
  // De klantmanager (21 December 2026): two lines.
  onderwerp('u.caseworker', 'De klantmanager', [
    ['Ik kan een afspraak bij de gemeente verzetten.', 'A2', 'spreken', 'I can move an appointment at the town hall.'],
    ['Ik kan vertellen in welke branche ik werk zoek.', 'A2', 'gesprekken', 'I can say in which sector I am looking for work.'],
  ]),
  // Jezelf en je familie (23 December 2026).
  onderwerp('u.family', 'Jezelf en je familie', [
    ['Ik kan mijn land en mijn woonplaats noemen.', 'A1', 'spreken', 'I can say where I come from and where I live.'],
    ['Ik kan iets vertellen over mijn familie.', 'A1', 'gesprekken', 'I can say something about my family.'],
  ]),
  // Boodschappen en kleren (23 December 2026).
  onderwerp('u.groceries', 'Boodschappen en kleren', [
    ['Ik kan in de winkel vragen waar iets ligt.', 'A1', 'spreken', 'I can ask in a shop where something is.'],
    ['Ik kan vragen om een andere maat.', 'A1', 'gesprekken', 'I can ask for another size.'],
  ]),
  // Tijd, maanden en getallen (23 December 2026).
  onderwerp('u.clock', 'Tijd, maanden en getallen', [
    ['Ik kan zeggen hoe laat het is.', 'A1', 'spreken', 'I can say what time it is.'],
    ['Ik kan een datum met dag en maand verstaan.', 'A1', 'luisteren', 'I can understand a date with the day and the month.'],
    ['Ik kan getallen tot duizend verstaan.', 'A1', 'luisteren', 'I can understand numbers up to a thousand.'],
  ]),
  // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
  onderwerp('u.peoplebody', 'Mensen, gevoel en lichaam', [
    ['Ik kan vertellen wie iemand is.', 'A1', 'spreken', 'I can say who someone is.'],
    ['Ik kan zeggen waar het pijn doet.', 'A1', 'spreken', 'I can say where it hurts.'],
  ]),
  onderwerp('u.dayandtown', 'Dag, stad en vrije tijd', [
    ['Ik kan zeggen wanneer ik werk: dag, middag of nacht.', 'A1', 'spreken', 'I can say when I work: in the day, in the afternoon or at night.'],
    ['Ik kan zeggen wat ik in mijn vrije tijd doe.', 'A1', 'spreken', 'I can tell what I like to do in my free time.'],
  ]),
  // Bij de dokter (23 December 2026).
  onderwerp('u.doctor', 'Bij de dokter', [
    ['Ik kan bij de dokter zeggen wat mijn klacht is.', 'A2', 'spreken', 'I can tell the doctor what is wrong.'],
    ['Ik kan een afspraak met de huisarts maken.', 'A2', 'gesprekken', 'I can make an appointment with the GP.'],
  ]),
  // Een huis zoeken en houden (23 December 2026).
  onderwerp('u.findhome', 'Een huis zoeken en houden', [
    ['Ik kan zeggen wat er kapot is in mijn woning.', 'A2', 'spreken', 'I can say what is broken in my home.'],
    ['Ik kan vragen of ik in delen mag betalen.', 'A2', 'gesprekken', 'I can ask if I can pay in parts.'],
  ]),
  // DigiD en toeslagen (23 December 2026).
  onderwerp('u.digid', 'DigiD en toeslagen', [
    ['Ik kan vertellen dat mijn inkomen is veranderd.', 'A2', 'spreken', 'I can say that my income has changed.'],
    ['Ik kan zeggen dat ik mijn code niet deel.', 'A2', 'gesprekken', 'I can say that I do not share my code.'],
  ]),
  // Veilig thuis (23 December 2026).
  onderwerp('u.safehome', 'Veilig thuis', [
    ['Ik kan zeggen dat ik hulp nodig heb.', 'A1', 'spreken', 'I can say that I need help.'],
    ['Ik kan vragen of een gesprek geheim is.', 'A2', 'gesprekken', 'I can ask if a talk is secret.'],
  ]),
  // Noodsituaties (23 December 2026).
  onderwerp('u.alert', 'Noodsituaties', [
    ['Ik kan vragen wat er in een waarschuwing staat.', 'A2', 'spreken', 'I can ask what a warning says.'],
    ['Ik kan zeggen wat er in een noodpakket zit.', 'A2', 'gesprekken', 'I can say what is in an emergency kit.'],
  ]),
  // Op de vrachtwagen (19 December 2026, the fourth own unit of Logistiek): two lines.
  onderwerp('u.truck', 'Op de vrachtwagen', [
    ['Ik kan zeggen dat mijn rijtijd op is.', 'A1', 'spreken', 'I can say that my driving time is up.'],
    ['Ik kan zeggen waar ik met pech sta.', 'A1', 'spreken', 'I can say where I have broken down.'],
  ]),
  // Op het land (19 December 2026, the third own unit of Tuinbouw): two lines.
  onderwerp('u.field', 'Op het land', [
    ['Ik kan vragen hoe ik het fruit moet plukken.', 'A1', 'gesprekken', 'I can ask how I must pick the fruit.'],
    ['Ik kan vragen of ik stukloon of uurloon krijg.', 'A1', 'gesprekken', 'I can ask if I get piece rate or an hourly wage.'],
  ]),
  // Kweken, sorteren en de kas (22 November 2026): two lines.
  onderwerp('u.kweek', 'Kweken, sorteren en de kas', [
    ['Ik kan zeggen dat er schimmel op een plant zit.', 'A1', 'spreken', 'I can say that there is mould on a plant.'],
    ['Ik kan vragen of een tomaat rijp genoeg is.', 'A1', 'gesprekken', 'I can ask if a tomato is ripe enough.'],
  ]),
  // Banden, olie en remmen (22 November 2026): two lines.
  onderwerp('u.carservice', 'Banden, olie en remmen', [
    ['Ik kan zeggen dat het waarschuwingslampje brandt.', 'A1', 'spreken', 'I can say that the warning light is on.'],
    ['Ik kan vragen hoeveel olie erin moet.', 'A1', 'gesprekken', 'I can ask how much oil must go in.'],
  ]),
  // Bij de klant: verwarming en zonnepanelen and Elektrisch, APK en de fiets (6 December 2026): two
  // lines each; the translations follow with those of their lessons (src/content/translationPending.ts).
  onderwerp('u.homeinstall', 'Bij de klant: verwarming en zonnepanelen', [
    ['Ik kan een klant uitleggen wat ik ga doen.', 'A1', 'gesprekken', 'I can explain to a customer what I am going to do.'],
    ['Ik kan zeggen dat de waterdruk te laag is.', 'A1', 'spreken', 'I can say that the water pressure is too low.'],
  ]),
  onderwerp('u.evbike', 'Elektrisch, APK en de fiets', [
    ['Ik kan zeggen dat ik niet bevoegd ben.', 'A1', 'spreken', 'I can say that I am not authorised.'],
    ['Ik kan vragen of een auto is goedgekeurd.', 'A1', 'gesprekken', 'I can ask if a car has passed the MOT.'],
  ]),
  // Maaien en snoeien (23 November 2026, the new sector Groen): two lines.
  onderwerp('u.mowing', 'Maaien en snoeien', [
    ['Ik kan zeggen dat het gras te nat is.', 'A1', 'spreken', 'I can say that the grass is too wet.'],
    ['Ik kan vragen welke takken eraf moeten.', 'A1', 'gesprekken', 'I can ask which branches must come off.'],
  ]),
  // Planten, onkruid en de straat (23 November 2026): two lines.
  onderwerp('u.planting', 'Planten, onkruid en de straat', [
    ['Ik kan zeggen dat er scherven liggen.', 'A1', 'spreken', 'I can say that there is broken glass.'],
    ['Ik kan vragen of ik mag oversteken.', 'A1', 'gesprekken', 'I can ask if I may cross the road.'],
  ]),
  // Receptie, post en vergaderen (23 November 2026, the new sector Facilitair): two lines.
  onderwerp('u.frontdesk', 'Receptie, post en vergaderen', [
    ['Ik kan een bezoeker begroeten en helpen.', 'A1', 'gesprekken', 'I can greet and help a visitor.'],
    ['Ik kan vragen voor wie een pakket is.', 'A1', 'gesprekken', 'I can ask who a parcel is for.'],
  ]),
  // Storingen, onderhoud en verhuizen (23 November 2026): two lines.
  onderwerp('u.maintenance', 'Storingen, onderhoud en verhuizen', [
    ['Ik kan een storing melden.', 'A1', 'spreken', 'I can report a fault.'],
    ['Ik kan vragen waar een bureau naartoe moet.', 'A1', 'gesprekken', 'I can ask where a desk must go.'],
  ]),
  // Ronde en toegang (23 November 2026, the new sector Beveiliging): two lines.
  onderwerp('u.guarding', 'Ronde en toegang', [
    ['Ik kan vragen of ik iemands legitimatie mag zien.', 'A1', 'gesprekken', 'I can ask to see someone’s ID.'],
    ['Ik kan via de portofoon zeggen wat ik zie.', 'A1', 'spreken', 'I can say on the radio what I see.'],
  ]),
  // Noodgevallen en de winkel (23 November 2026): two lines.
  onderwerp('u.incidents', 'Noodgevallen en de winkel', [
    ['Ik kan 112 bellen en zeggen wat er is.', 'A1', 'spreken', 'I can call 112 and say what is wrong.'],
    ['Ik kan een boze klant rustig toespreken.', 'A1', 'gesprekken', 'I can speak calmly to an angry customer.'],
  ]),
  // Hygiëne en kou (23 November 2026, the new sector Voedingsindustrie): two lines.
  onderwerp('u.foodhygiene', 'Hygiëne en kou', [
    ['Ik kan zeggen dat de koelcel te warm is.', 'A1', 'spreken', 'I can say that the cold room is too warm.'],
    ['Ik kan vragen of er noten in zitten.', 'A1', 'gesprekken', 'I can ask if there are nuts in it.'],
  ]),
  // De productielijn (23 November 2026): two lines.
  onderwerp('u.foodline', 'De productielijn', [
    ['Ik kan zeggen dat het etiket niet klopt.', 'A1', 'spreken', 'I can say that the label is not right.'],
    ['Ik kan vragen hoeveel er in een bakje moet.', 'A1', 'gesprekken', 'I can ask how much must go in a tub.'],
  ]),
  // Ontvangst, bakken en vlees (6 December 2026, the third own unit of Voedingsindustrie): two lines;
  // the translations follow with those of its lessons (src/content/translationPending.ts).
  onderwerp('u.foodintake', 'Ontvangst, bakken en vlees', [
    ['Ik kan vragen of een levering klopt met de pakbon.', 'A1', 'gesprekken', 'I can ask if a delivery matches the packing slip.'],
    ['Ik kan zeggen dat een machine eerst uit moet.', 'A1', 'spreken', 'I can say that a machine must be switched off first.'],
  ]),
  // Afval ophalen (23 November 2026, the new sector Afval en recycling): two lines.
  onderwerp('u.collection', 'Afval ophalen', [
    ['Ik kan de chauffeur helpen met achteruitrijden.', 'A1', 'gesprekken', 'I can help the driver reverse.'],
    ['Ik kan zeggen dat een kliko te zwaar is.', 'A1', 'spreken', 'I can say that a wheelie bin is too heavy.'],
  ]),
  // De milieustraat (23 November 2026): two lines.
  onderwerp('u.recycling', 'De milieustraat', [
    ['Ik kan een bezoeker vertellen waar zijn afval heen moet.', 'A1', 'gesprekken', 'I can tell a visitor where their waste goes.'],
    ['Ik kan zeggen dat de pers vastzit.', 'A1', 'spreken', 'I can say that the press is stuck.'],
  ]),
  // De kinderen (23 November 2026, the new sector Kinderopvang): two lines.
  onderwerp('u.toddlers', 'De kinderen', [
    ['Ik kan zeggen dat ik een kind ga verschonen.', 'A1', 'spreken', 'I can say that I am going to change a child.'],
    ['Ik kan vragen of een kind al slaapt.', 'A1', 'gesprekken', 'I can ask if a child is asleep yet.'],
  ]),
  // Ouders, veiligheid en de groep (23 November 2026): two lines.
  onderwerp('u.daycare', 'Ouders, veiligheid en de groep', [
    ['Ik kan een ouder vertellen hoe de dag ging.', 'A1', 'gesprekken', 'I can tell a parent how the day went.'],
    ['Ik kan vragen wie een kind komt ophalen.', 'A1', 'gesprekken', 'I can ask who is coming to pick up a child.'],
  ]),
  // Werken met vee and Dierverzorging (4 December 2026, the new sector Dieren): two lines each.
  onderwerp('u.livestock', 'Werken met vee', [
    ['Ik kan zeggen dat een drinkbak kapot is.', 'A1', 'spreken', 'I can say that a drinking trough is broken.'],
    ['Ik kan vragen welke koe medicijnen krijgt.', 'A1', 'gesprekken', 'I can ask which cow is getting medicine.'],
  ]),
  onderwerp('u.animalcare', 'Dierverzorging', [
    ['Ik kan zeggen wat ik zie aan een ziek dier.', 'A1', 'spreken', 'I can say what I see in a sick animal.'],
    ['Ik kan een eigenaar vertellen hoe het ging.', 'A1', 'gesprekken', 'I can tell an owner how it went.'],
  ]),
  // Hotel en recreatie (4 December 2026): two lines each.
  onderwerp('u.hotel', 'Werken in een hotel', [
    ['Ik kan een gast vragen wanneer ik de kamer doe.', 'A1', 'gesprekken', 'I can ask a guest when to do their room.'],
    ['Ik kan zeggen waar ik iets gevonden heb.', 'A1', 'spreken', 'I can say where I found something.'],
  ]),
  onderwerp('u.recreation', 'Recreatie en evenementen', [
    ['Ik kan een bezoeker vriendelijk uitleggen dat iets niet mag.', 'A1', 'gesprekken', 'I can kindly explain to a visitor that something is not allowed.'],
    ['Ik kan zeggen wat een kind aanheeft.', 'A1', 'spreken', 'I can say what a child is wearing.'],
  ]),
  // The second own units of Schoonmaak, Horeca, Zorg and Winkel (23 November 2026): two lines each.
  onderwerp('u.housekeeping', 'Sanitair, hotel en machines', [
    ['Ik kan zeggen dat een toilet verstopt is.', 'A1', 'spreken', 'I can say that a toilet is blocked.'],
    ['Ik kan vragen hoeveel middel in de emmer moet.', 'A1', 'gesprekken', 'I can ask how much product goes in the bucket.'],
  ]),
  onderwerp('u.cooking', 'De keuken en de bediening', [
    ['Ik kan de chef vragen hoe ik iets moet snijden.', 'A1', 'gesprekken', 'I can ask the chef how to cut something.'],
    ['Ik kan een gast vragen of hij apart wil betalen.', 'A1', 'gesprekken', 'I can ask a guest if they want to pay separately.'],
  ]),
  onderwerp('u.carework', 'Verzorgen en thuiszorg', [
    ['Ik kan een cliënt vragen wat hij wil aantrekken.', 'A1', 'gesprekken', 'I can ask a client what they want to wear.'],
    ['Ik kan de verpleegkundige vertellen wat ik heb gezien.', 'A1', 'spreken', 'I can tell the nurse what I saw.'],
  ]),
  onderwerp('u.shopfloor', 'Kassa, voorraad en sluiten', [
    ['Ik kan een klant naar het bonnetje vragen.', 'A1', 'gesprekken', 'I can ask a customer for the receipt.'],
    ['Ik kan zeggen dat de winkel bijna dichtgaat.', 'A1', 'spreken', 'I can say that the shop is closing soon.'],
  ]),
  // Operator in de procesindustrie (23 November 2026, the fourth own unit of Productie): two lines.
  onderwerp('u.process', 'Operator in de procesindustrie', [
    ['Ik kan zeggen dat de druk te hoog is.', 'A1', 'spreken', 'I can say that the pressure is too high.'],
    ['Ik kan bij de overdracht vertellen wat er is gebeurd.', 'A2', 'gesprekken', 'I can tell at the handover what happened.'],
    // l.mixlab (26 November 2026).
    ['Ik kan vragen hoeveel er van een grondstof in moet.', 'A2', 'spreken', 'I can ask how much of a raw material must go in.'],
  ]),
];

/** Spoor Werkregels (alleen Nederlands): per onderwerp, in de volgorde van de thema's. */
export const KUN_REGELS: KunOnderwerp[] = [
  // Starten
  onderwerp('r.start', 'Je eerste dag', [
    ['Ik kan zeggen dat ik te laat kom.', '1F', 'gesprekken'],
    ['Ik kan terugzeggen wat ik heb begrepen.', '1F', 'gesprekken'],
  ]),
  // Veilig werken
  onderwerp('r.veilig', 'Veilig en gezond werken', [
    ['Ik kan zeggen dat iets niet veilig is.', '1F', 'gesprekken'],
    ['Ik kan een ongeluk melden, ook een klein ongeluk.', '1F', 'spreken'],
    ['Ik kan zeggen dat ik te moe ben.', '1F', 'gesprekken'],
  ]),
  // Werk vinden
  onderwerp('r.zoeken', 'Werk zoeken en solliciteren', [
    ['Ik kan een echte vacature van nepwerk onderscheiden.', '1F', 'lezen'],
    ['Ik kan in een gesprek vragen stellen over de baan.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.contract', 'Contract en soorten werk', [
    ['Ik kan de belangrijkste afspraken in mijn contract lezen.', '1F', 'lezen'],
    ['Ik kan nee zeggen als ik te laat word opgeroepen.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.stage', 'Stage lopen', [
    ['Ik kan zelf om feedback vragen.', '1F', 'gesprekken'],
    ['Ik kan zeggen dat het niet goed gaat op stage.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.loopbaan', 'Jouw weg: kiezen en verder leren', [
    ['Ik kan zeggen wat ik goed kan.', '1F', 'gesprekken'],
    ['Ik kan vertellen wat ik na Entree wil doen.', '1F', 'spreken'],
  ]),
  // Je baan
  onderwerp('r.loon', 'Loon en loonstrook', [
    ['Ik kan mijn loonstrook lezen en checken.', '1F', 'lezen'],
    ['Ik kan vragen naar uren die missen.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.tijd', 'Werktijden, pauze en vrij', [
    ['Ik kan lezen wanneer ik recht heb op pauze.', '1F', 'lezen'],
    ['Ik kan nee zeggen tegen extra uren.', '1F', 'gesprekken'],
    ['Ik kan op tijd vrij vragen.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.ziek', 'Ziek zijn', [
    ['Ik kan mij op tijd ziek melden.', '1F', 'gesprekken'],
    ['Ik kan met de bedrijfsarts praten over mijn herstel.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.rekenen', 'Rekenen op je werk', [
    ['Ik kan op een rooster uitrekenen hoeveel uur ik werk.', '1F', 'lezen'],
    ['Ik kan mijn loon per uur narekenen.', '1F', 'lezen'],
  ]),
  onderwerp('r.afronden', 'Je werk goed afronden', [
    ['Ik kan een werkbon lezen.', '1F', 'lezen'],
    ['Ik kan zeggen wat klaar is en wat niet.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.duurzaam', 'Duurzaam werken', [
    ['Ik kan lezen hoe ik afval scheid.', '1F', 'lezen'],
    ['Ik kan een lek of verspilling melden.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.winkel', 'Werken in de winkel', [
    ['Ik kan eerlijk zeggen dat ik iets niet weet.', '1F', 'gesprekken'],
    ['Ik kan vragen om een ID bij alcohol.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.schrijven', 'Schrijven op je werk', [
    ['Ik kan een korte mail aan mijn werk schrijven.', '1F', 'schrijven'],
    ['Ik kan kiezen wat in een sollicitatiemail hoort.', '1F', 'schrijven'],
  ]),
  // Samenwerken
  onderwerp('r.samen', 'Samenwerken: de ongeschreven regels', [
    ['Ik kan rustig zeggen dat ik het oneens ben.', '1F', 'gesprekken'],
    ['Ik kan op tijd zeggen dat iets niet lukt.', '1F', 'gesprekken'],
    // 8.5 "Feedback geven en rustig blijven" and the new step of 8.1 (5 November 2026).
    ['Ik kan feedback rustig aannemen en vriendelijk geven.', '1F', 'gesprekken'],
  ]),
  // Je rechten
  onderwerp('r.rechten', 'Problemen en je rechten', [
    ['Ik kan discriminatie herkennen en melden.', '1F', 'lezen'],
    ['Ik kan stop zeggen als iemand over mijn grens gaat.', '1F', 'gesprekken'],
  ]),
  // Leven in Nederland
  onderwerp('r.geld', 'Uitkering, werk en geld', [
    ['Ik kan een brief van de overheid lezen.', '1F', 'lezen'],
    ['Ik kan op tijd hulp vragen bij geldzorgen.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.digitaal', 'Digitaal op je werk', [
    ['Ik kan een nepbericht herkennen.', '1F', 'lezen'],
    ['Ik kan mijn DigiD veilig gebruiken.', '1F', 'lezen'],
  ]),
  onderwerp('r.meedoen', 'Meedoen in Nederland', [
    ['Ik kan nieuws checken voor ik het doorstuur.', '1F', 'lezen'],
    ['Ik kan mijn mening geven met respect.', '1F', 'gesprekken'],
  ]),
  // Jouw sector
  onderwerp('r.warehouse', 'Werken in de logistiek', [
    ['Ik kan zeggen dat ik geen heftruckopleiding heb.', '1F', 'gesprekken'],
    ['Ik kan vragen hoe de norm werkt.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.build', 'Werken in de bouw', [
    ['Ik kan lezen welke beschermende spullen verplicht zijn.', '1F', 'lezen'],
    ['Ik kan de uitleg in de toolbox volgen.', '1F', 'luisteren'],
  ]),
  onderwerp('r.factory', 'Werken in de productie', [
    ['Ik kan uitleggen waarom een machine eerst stil moet.', '1F', 'spreken'],
    ['Ik kan lezen welke rust ik krijg na nachtwerk.', '1F', 'lezen'],
  ]),
  onderwerp('r.care', 'Werken in de zorg', [
    ['Ik kan de hygiëneregels in de zorg lezen.', '1F', 'lezen'],
    ['Ik kan zeggen dat ik geen medicijnen mag geven.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.horeca', 'Werken in de horeca', [
    ['Ik kan de regels voor schoon werken lezen.', '1F', 'lezen'],
    ['Ik kan in de keuken naar allergieën vragen.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.clean', 'Werken in de schoonmaak', [
    ['Ik kan het etiket van een schoonmaakmiddel lezen.', '1F', 'lezen'],
    ['Ik kan op tijd zeggen dat ik pijn heb.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.kas', 'Werken in de tuinbouw', [
    ['Ik kan vragen of ik een bespoten kas in mag.', '1F', 'gesprekken'],
    ['Ik kan lezen hoeveel ik bij stukloon minstens krijg.', '1F', 'lezen'],
  ]),
  onderwerp('r.techniek', 'Werken in de techniek', [
    ['Ik kan vragen of de stroom eraf is.', '1F', 'gesprekken'],
    ['Ik kan een kapotte kabel melden.', '1F', 'spreken'],
  ]),
  onderwerp('r.werkplaats', 'Werken in de garage', [
    ['Ik kan een werkorder lezen.', '1F', 'lezen'],
    ['Ik kan zeggen dat de klant eerst ja moet zeggen.', '1F', 'gesprekken'],
  ]),
  // De zes sectoren van 23 november 2026 (curriculum, deel 9).
  onderwerp('r.groen', 'Werken in het groen', [
    ['Ik kan zeggen dat ik nog geen cursus heb gehad.', '1F', 'gesprekken'],
    ['Ik kan een lint in de grond melden.', '1F', 'spreken'],
  ]),
  onderwerp('r.facilitair', 'Werken in de facilitaire dienst', [
    ['Ik kan beleefd zeggen dat ik geen nummer geef.', '1F', 'gesprekken'],
    ['Ik kan een lek of storing melden.', '1F', 'spreken'],
  ]),
  onderwerp('r.beveiliging', 'Werken in de beveiliging', [
    ['Ik kan aan de meldkamer zeggen wat ik zie.', '1F', 'spreken'],
    ['Ik kan een kort verslag van een incident schrijven.', '1F', 'schrijven'],
  ]),
  onderwerp('r.voeding', 'Werken in de voedingsindustrie', [
    ['Ik kan een wond of ziekte melden voor mijn dienst.', '1F', 'gesprekken'],
    ['Ik kan een etiket met allergenen lezen.', '1F', 'lezen'],
  ]),
  onderwerp('r.afval', 'Werken in afval en recycling', [
    ['Ik kan tegen de chauffeur zeggen waar ik sta.', '1F', 'spreken'],
    ['Ik kan zeggen dat ik onbekend afval apart zet.', '1F', 'gesprekken'],
  ]),
  onderwerp('r.kinderopvang', 'Werken in de kinderopvang', [
    ['Ik kan een ouder vragen een formulier te tekenen.', '1F', 'gesprekken'],
    ['Ik kan opschrijven wat ik bij een kind zie.', '1F', 'schrijven'],
  ]),
  // Werken met dieren (4 december 2026, de sector Dieren).
  onderwerp('r.dieren', 'Werken met dieren', [
    ['Ik kan nee zeggen als iemand de mestkelder in wil.', '1F', 'gesprekken'],
    ['Ik kan melden dat een dier ziek is.', '1F', 'spreken'],
  ]),
  // Werken in hotel en recreatie (4 december 2026, de sector Hotel en recreatie).
  onderwerp('r.recreatie', 'Werken in hotel en recreatie', [
    ['Ik kan zeggen dat ik nog geen instructie heb gehad.', '1F', 'gesprekken'],
    ['Ik kan een gevonden ring afgeven bij de receptie.', '1F', 'spreken'],
  ]),
];

const byUnit = new Map([...KUN_TAAL, ...KUN_REGELS].map((o) => [o.unit, o] as const));

/** Een rij van "Wat kun je nu?" zoals een Belgische unit hem meebrengt (src/content/regels/be). */
export type KunRij = [nl: string, niveau: KunNiveau, vaardigheid: KunVaardigheid];

/**
 * De zinnen van de Belgische units (ids "r.be.…", docs/werkregels-belgie.md): elke unit brengt ze
 * zelf mee (`kun` in src/content/regels/be/units/<naam>.ts), src/content/regels/be/index.ts zet ze
 * hier. Zonder eigen zinnen krijgt een Belgische unit de zinnen van de Nederlandse.
 */
const byUnitBe = new Map<string, KunOnderwerp>();
export function addKunBe(unit: string, titel: string, rijen: KunRij[]): void {
  byUnitBe.set(unit, onderwerp(unit, titel, rijen));
}

/** De zinnen van een onderwerp ([] voor een onderwerp zonder zinnen, zoals dat van een regio). */
export function kunJeNu(unitId: string): KunZin[] {
  // A Belgian unit of the language track ("be.u.society", src/content/taalBe) has its Dutch twin's lines.
  const be = unitId.startsWith('r.be.') ? byUnitBe.get(unitId) ?? byUnit.get(`r.${unitId.slice(5)}`) : unitId.startsWith('be.u.') ? byUnit.get(unitId.slice(3)) : undefined;
  return beKun(unitId, (be ?? byUnit.get(unitId))?.zinnen ?? []);
}

/**
 * The topics of a track as the learner's country plays them (the coaches' page, src/components/
 * Coaches.tsx): `lijst` is KUN_TAAL or KUN_REGELS, `cursus` the course that plays now
 * (taalCourseUnits(), rulesCourseUnits()). A Belgian unit in it ("be.u.society", "r.be.meedoen")
 * gives its own id and title ("Meedoen in België") and its own sentences; every topic gets the
 * sentences of its country (a B unit's Flemish line, `kun` in src/content/taalBe). In the
 * Netherlands this is the list itself.
 */
export function kunOnderwerpenNu(lijst: KunOnderwerp[], cursus: { id: string; titleNl: string }[]): KunOnderwerp[] {
  const byNl = new Map(cursus.filter((u) => nlId(u.id) !== u.id).map((u) => [nlId(u.id), u] as const));
  return lijst.map((o) => {
    const be = byNl.get(o.unit);
    if (be) return { unit: be.id, titel: be.titleNl, zinnen: kunJeNu(be.id) };
    const zinnen = kunJeNu(o.unit);
    // A B unit with a Belgian Dutch title ("Elektrisch, de keuring en de fiets", `titleNl` in
    // src/content/taalBe) keeps its id and shows that title.
    const titel = (!o.unit.startsWith('r.') && taalBeUnit(o.unit) && beTaalOf(o.unit)?.titleNl) || o.titel;
    return zinnen.some((z, i) => z !== o.zinnen[i]) || titel !== o.titel ? { ...o, titel, zinnen } : o;
  });
}

/** "past bij A2 · spreken" */
/**
 * Het niveau zoals het er staat. Een Taal-zin met A2 heet "op weg naar A2": de Taal-route gaat van
 * A0 naar A1, op weg naar A2 (stap 3, eerlijk niveau). Zo'n zin is een stap in die richting; de
 * leerling heeft daarmee nog geen A2.
 */
export const niveauLabel = (z: Pick<KunZin, 'niveau'>): string => (z.niveau === 'A2' ? 'op weg naar A2' : z.niveau);

/** "past bij A1 · spreken", "op weg naar A2 · spreken", "past bij 1F · lezen". */
export const pastBij = (z: Pick<KunZin, 'niveau' | 'vaardigheid'>): string => `${z.niveau === 'A2' ? niveauLabel(z) : `past bij ${z.niveau}`} · ${z.vaardigheid}`;

/** De vaardigheid in de hulptaal (een ui-sleutel): op het certificaat-scherm na het Nederlands, "(pisanie)". */
export const KUN_VAARDIGHEID_UI: Record<KunVaardigheid, UiKey> = {
  luisteren: 'kunLuisteren',
  spreken: 'kunSpreken',
  lezen: 'kunLezen',
  schrijven: 'kunSchrijven',
  gesprekken: 'kunGesprekken',
};

/** Hoeveel zinnen bij deze onderwerpen horen (de begeleiderskaart). */
export function kunAantal(unitIds: string[]): number {
  return unitIds.reduce((n, id) => n + kunJeNu(id).length, 0);
}

/**
 * De thema's waarvan de zinnen (spoor Taal) in alle 13 hulptalen vertaald moeten zijn: alle acht.
 */
export const KUN_VERTAALD: ThemeId[] = [
  'theme.start',
  'theme.safe',
  'theme.find',
  'theme.job',
  'theme.together',
  'theme.rights',
  'theme.life',
  'theme.sector',
];

/** De ids van de zinnen die vertaald moeten zijn (src/i18n/kunjenu/<taal>.ts). */
export function kunGlossIds(): string[] {
  const units = new Set(KUN_VERTAALD.flatMap((t) => THEME_UNITS[t].taal));
  return KUN_TAAL.filter((o) => units.has(o.unit)).flatMap((o) => o.zinnen.map((z) => z.id));
}

/**
 * In the Belgian language course (src/content/taalBe), a can-do line of a B unit said otherwise in
 * Flanders (`kun` in its file: "loonstrook" → "loonbrief"): the same id and translation, the
 * Flemish sentence. Read at call time, so the Belgian files load first.
 */
function beKun(unitId: string, zinnen: KunZin[]): KunZin[] {
  if (unitId.startsWith('r.') || !taalBeUnit(unitId)) return zinnen;
  const kun = beTaalOf(unitId)?.kun;
  return kun ? zinnen.map((z) => (kun[z.id] ? { ...z, nl: kun[z.id] } : z)) : zinnen;
}
