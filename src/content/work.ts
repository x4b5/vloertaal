import { ADVICE_LINE } from './adviceLine';
import type { ChatLine, Dialogue, Lesson, Unit } from './types';
import { sayingsUnit } from './sayings';

/**
 * Work and rights in the Netherlands: contracts, papers and housing, pay, house rules, rights,
 * leave and sickness.
 * Still language units first (Dutch words and sentences learners will hear and see); the
 * "Zo werkt het hier" tip of each lesson carries the practical information.
 *
 * Only stable, general facts. No amounts that change every year (like the minimum wage in
 * euros): we say where to check instead. Every tip ends with the same "ask for advice" line
 * (house rules: "ask your supervisor").
 * Also the basis unit "Smart tools" (toolsUnit: translation apps, captions, keep learning),
 * which curriculum.ts places right after "Asking for help".
 * Every id is also a translation key in src/i18n/work/<lang>.ts.
 */

const line = (id: string, nl: string, en: string): ChatLine => ({ id, nl, en });
const chat = (prompt: ChatLine, reply: ChatLine): Dialogue => ({ prompt, reply });

/** Closing line of most tips: this is general information, not advice for one person (src/content/adviceLine.ts). */
export { ADVICE_LINE };

const coreUnits: Unit[] = [
  {
    id: 'u.contract',
    title: 'Work and contracts',
    titleNl: 'Werk en contract',
    emoji: '📝',
    color: '#2f6db5',
    lessons: [
      {
        id: 'l.findwork',
        title: 'Finding work',
        words: [
          { id: 'w.vacature', nl: 'de vacature', en: 'the job opening', emoji: '📢' },
          { id: 'w.uitzendbureau', nl: 'het uitzendbureau', en: 'the temp agency', emoji: '🏢' },
          { id: 'w.solliciteren', nl: 'solliciteren', en: 'to apply for a job', emoji: '🙋' },
          { id: 'w.contract', nl: 'het contract', en: 'the contract', emoji: '📄' },
          { id: 'w.tekenen', nl: 'tekenen', en: 'to sign', emoji: '✍️' },
          { id: 'w.tijdelijk', nl: 'tijdelijk', en: 'temporary', emoji: '⏳', picture: 'hook' },
        ],
        sentences: [
          { id: 's.findwork.1', nl: 'Ik wil solliciteren.', en: 'I want to apply for a job.' },
          { id: 's.findwork.2', nl: 'Is het contract tijdelijk of vast?', en: 'Is the contract temporary or permanent?' },
          { id: 's.findwork.3', nl: 'Mag ik een kopie van het contract?', en: 'May I have a copy of the contract?' },
        ],
        dialogues: [
          chat(
            line('c.findwork.q', 'Wat voor werk zoek je?', 'What kind of work are you looking for?'),
            line('c.findwork.a', 'Ik zoek werk in een magazijn.', 'I am looking for work in a warehouse.'),
          ),
        ],
      },
      {
        id: 'l.contract',
        title: 'Your contract',
        words: [
          { id: 'w.werkgever', nl: 'de werkgever', en: 'the employer', emoji: '🏭' },
          { id: 'w.uren', nl: 'de uren', en: 'the hours', emoji: '🕐' },
          { id: 'w.oproepkracht', nl: 'de oproepkracht', en: 'the on-call worker', emoji: '📲' },
          { id: 'w.proeftijd', nl: 'de proeftijd', en: 'the trial period', emoji: '🧪', picture: 'hook' },
          { id: 'w.opzegtermijn', nl: 'de opzegtermijn', en: 'the notice period', emoji: '📆', picture: 'hook' },
          { id: 'w.cao', nl: 'de cao', en: 'the collective agreement', emoji: '📘', picture: false },
        ],
        sentences: [
          { id: 's.contract.1', nl: 'Hoeveel uur werk ik per week?', en: 'How many hours do I work per week?' },
          { id: 's.contract.2', nl: 'Hoe lang is de proeftijd?', en: 'How long is the trial period?' },
          { id: 's.contract.3', nl: 'Welke cao geldt voor mij?', en: 'Which collective agreement applies to me?' },
        ],
        dialogues: [
          chat(
            line('c.contract.q', 'Kun je morgen komen werken?', 'Can you come to work tomorrow?'),
            line('c.contract.a', 'Ja, hoe laat moet ik er zijn?', 'Yes, what time must I be there?'),
          ),
        ],
      },
      {
        // "het uitzendbureau" (w.uitzendbureau, l.findwork), "de uren" (w.uren, l.contract),
        // "doorgeven" (w.doorgeven, l.privacy) and "de loonstrook" (w.loonstrook, l.payslip) are
        // already words of other lessons: here they come in the sentences, the chat and the tip.
        // "verlengen" has a moving picture on its intro card only (`picture: 'motion'`, the second
        // round, 5 November 2026): the contract's bar on a row of weeks grows past its old end.
        id: 'l.agency',
        title: 'Working through an agency',
        words: [
          { id: 'w.uitzendkracht', nl: 'de uitzendkracht', en: 'the temp worker', emoji: '👷' },
          { id: 'w.intercedent', nl: 'de intercedent', en: 'the agency contact person', emoji: '🧑‍💼' },
          { id: 'w.urenbriefje', nl: 'het urenbriefje', en: 'the timesheet', emoji: '🗒️' },
          { id: 'w.opdracht', nl: 'de opdracht', en: 'the assignment (the job at a company)', emoji: '📋', picture: 'hook' },
          { id: 'w.verlengen', nl: 'verlengen', en: 'to extend (make longer)', emoji: '⏩', picture: 'motion' },
          { id: 'w.uitbetalen', nl: 'uitbetalen', en: 'to pay out', emoji: '💰', picture: 'hook' },
        ],
        sentences: [
          { id: 's.agency.1', nl: 'Ik werk via een uitzendbureau.', en: 'I work through a temp agency.' },
          { id: 's.agency.2', nl: 'Wordt mijn opdracht verlengd?', en: 'Will my assignment be extended?' },
          { id: 's.agency.3', nl: 'Wanneer stopt mijn opdracht?', en: 'When does my assignment end?' },
        ],
        dialogues: [
          chat(
            line('c.agency.q', 'Heb je je uren doorgegeven?', 'Have you handed in your hours?'),
            line('c.agency.a', 'Ja, ik heb ze gisteren doorgegeven in de app.', 'Yes, I submitted them yesterday in the app.'),
          ),
        ],
      },
    ],
  },
  {
    id: 'u.papers',
    title: 'Housing and papers',
    titleNl: 'Wonen en papieren',
    emoji: '🪪',
    color: '#a35a2a',
    lessons: [
      {
        id: 'l.bsn',
        title: 'Your BSN and papers',
        words: [
          { id: 'w.bsn', nl: 'het BSN', en: 'the citizen service number', emoji: '🔢', picture: false },
          { id: 'w.identiteitsbewijs', nl: 'het identiteitsbewijs', en: 'the ID document', emoji: '🪪' },
          { id: 'w.gemeente', nl: 'de gemeente', en: 'the town hall, the municipality', emoji: '🏘️' },
          { id: 'w.inschrijven', nl: 'inschrijven', en: 'to register', emoji: '🖊️' },
          { id: 'w.adres', nl: 'het adres', en: 'the address', emoji: '📮' },
          { id: 'w.zorgverzekering', nl: 'de zorgverzekering', en: 'the health insurance', emoji: '🏥', picture: 'hook' },
        ],
        sentences: [
          { id: 's.bsn.1', nl: 'Ik schrijf me in bij de gemeente.', en: 'I register at the town hall.' },
          { id: 's.bsn.2', nl: 'Mijn adres is veranderd.', en: 'My address has changed.' },
          { id: 's.bsn.3', nl: 'Ik log in met DigiD.', en: 'I log in with DigiD.' },
        ],
        dialogues: [
          chat(
            line('c.bsn.q', 'Mag ik je identiteitsbewijs zien?', 'May I see your ID?'),
            line('c.bsn.a', 'Ja, hier is mijn paspoort.', 'Yes, here is my passport.'),
          ),
        ],
      },
      {
        id: 'l.housing',
        title: 'Housing',
        words: [
          { id: 'w.kamer', nl: 'de kamer', en: 'the room', emoji: '🛏️' },
          { id: 'w.huur', nl: 'de huur', en: 'the rent', emoji: '🔑', picture: 'hook' },
          { id: 'w.huurcontract', nl: 'het huurcontract', en: 'the rental contract', emoji: '📑' },
          { id: 'w.borg', nl: 'de borg', en: 'the deposit', emoji: '💰', picture: 'hook' },
          { id: 'w.huisbaas', nl: 'de huisbaas', en: 'the landlord', emoji: '🧑‍💼' },
          { id: 'w.inhouden', nl: 'inhouden', en: 'to take off (from your pay)', emoji: '✂️', picture: 'hook' },
        ],
        sentences: [
          { id: 's.housing.1', nl: 'Hoeveel is de huur per week?', en: 'How much is the rent per week?' },
          { id: 's.housing.2', nl: 'Krijg ik de borg terug?', en: 'Do I get the deposit back?' },
          { id: 's.housing.3', nl: 'Ik wil een apart huurcontract.', en: 'I want a separate rental contract.' },
        ],
        dialogues: [
          chat(
            line('c.housing.q', 'De huur houden we in op je loon.', 'We take the rent off your pay.'),
            line('c.housing.a', 'Dan wil ik dat op papier.', 'Then I want that on paper.'),
          ),
        ],
      },
    ],
  },
  {
    id: 'u.pay',
    title: 'Pay',
    titleNl: 'Loon',
    emoji: '💶',
    color: '#2c7a7b',
    lessons: [
      {
        id: 'l.payslip',
        title: 'Your payslip',
        words: [
          { id: 'w.loon', nl: 'het loon', en: 'the pay, the wage', emoji: '💶' },
          { id: 'w.bruto', nl: 'bruto', en: 'gross (before tax)', emoji: '🧾', picture: 'hook' },
          { id: 'w.netto', nl: 'netto', en: 'net (what you get)', emoji: '👛', picture: 'hook' },
          { id: 'w.loonstrook', nl: 'de loonstrook', en: 'the payslip', emoji: '📃' },
          { id: 'w.belasting', nl: 'de belasting', en: 'the tax', emoji: '🏛️', picture: 'hook' },
          { id: 'w.uurloon', nl: 'het uurloon', en: 'the pay per hour', emoji: '⏱️' },
        ],
        sentences: [
          { id: 's.payslip.1', nl: 'Wat is mijn uurloon?', en: 'What is my pay per hour?' },
          { id: 's.payslip.2', nl: 'Mijn loonstrook klopt niet.', en: 'My payslip is not right.' },
          { id: 's.payslip.3', nl: 'Netto is minder dan bruto.', en: 'Net is less than gross.' },
        ],
        dialogues: [
          chat(
            line('c.payslip.q', 'Heb je je loonstrook gekregen?', 'Did you get your payslip?'),
            line('c.payslip.a', 'Ja, maar er missen uren.', 'Yes, but some hours are missing.'),
          ),
        ],
      },
      {
        id: 'l.extra',
        title: 'Extra money',
        words: [
          { id: 'w.vakantiegeld', nl: 'het vakantiegeld', en: 'the holiday pay', emoji: '🏖️' },
          { id: 'w.overuren', nl: 'de overuren', en: 'the overtime hours', emoji: '🕘' },
          { id: 'w.toeslag', nl: 'de toeslag', en: 'the extra pay', emoji: '➕', picture: 'hook' },
          { id: 'w.minimumloon', nl: 'het minimumloon', en: 'the minimum wage', emoji: '📏', picture: 'hook' },
          { id: 'w.bankrekening', nl: 'de bankrekening', en: 'the bank account', emoji: '🏦' },
          { id: 'w.betalen', nl: 'betalen', en: 'to pay', emoji: '💳' },
        ],
        sentences: [
          { id: 's.extra.1', nl: 'Krijg ik toeslag voor nachtwerk?', en: 'Do I get extra pay for night work?' },
          { id: 's.extra.2', nl: 'Worden de overuren betaald?', en: 'Are the overtime hours paid?' },
          { id: 's.extra.3', nl: 'Mijn loon komt op mijn bankrekening.', en: 'My pay goes into my bank account.' },
        ],
        dialogues: [
          chat(
            line('c.extra.q', 'Kun je vandaag twee uur langer blijven?', 'Can you stay two hours longer today?'),
            line('c.extra.a', 'Ja, schrijf je de overuren op?', 'Yes, will you write down the overtime?'),
          ),
        ],
      },
    ],
  },
  {
    id: 'u.house',
    title: 'House rules',
    titleNl: 'Huisregels',
    emoji: '🏠',
    color: '#8a6d1f',
    lessons: [
      {
        id: 'l.phone',
        title: 'Your phone at work',
        words: [
          { id: 'w.telefoon', nl: 'de telefoon', en: 'the phone', emoji: '📱' },
          { id: 'w.appen', nl: 'appen', en: 'to send a message (app)', emoji: '💬' },
          { id: 'w.kluisje', nl: 'het kluisje', en: 'the locker', emoji: '🔐' },
          { id: 'w.uitzetten', nl: 'uitzetten', en: 'to switch off', emoji: '📴' },
          { id: 'w.prive', nl: 'privé', en: 'private, personal', emoji: '🏠', picture: false },
          { id: 'w.foto', nl: 'de foto', en: 'the photo', emoji: '📷' },
        ],
        sentences: [
          { id: 's.phone.1', nl: 'Mijn telefoon ligt in mijn kluisje.', en: 'My phone is in my locker.' },
          { id: 's.phone.2', nl: 'Ik zet mijn telefoon uit.', en: 'I switch off my phone.' },
          { id: 's.phone.3', nl: 'Mag ik hier een foto maken?', en: 'May I take a photo here?' },
        ],
        dialogues: [
          chat(
            line('c.phone.q', 'Gebruik geen telefoon bij de machine, oké?', 'Do not use a phone near the machine, okay?'),
            line('c.phone.a', 'Oké, ik app in de pauze.', 'Okay, I will send messages in the break.'),
          ),
        ],
      },
      {
        id: 'l.smoking',
        title: 'Smoking',
        words: [
          { id: 'w.roken', nl: 'roken', en: 'to smoke', emoji: '🚬' },
          { id: 'w.rookplek', nl: 'de rookplek', en: 'the smoking area', emoji: '📍' },
          { id: 'w.verboden', nl: 'verboden', en: 'not allowed, forbidden', emoji: '🚫' },
          { id: 'w.buiten', nl: 'buiten', en: 'outside', emoji: '🌳' },
          { id: 'w.esigaret', nl: 'de e-sigaret', en: 'the e-cigarette (vape)', emoji: '💨' },
          { id: 'w.brandbaar', nl: 'brandbaar', en: 'can burn easily (flammable)', emoji: '🛢️' },
        ],
        sentences: [
          { id: 's.smoking.1', nl: 'Roken is hier verboden.', en: 'Smoking is not allowed here.' },
          { id: 's.smoking.2', nl: 'Waar is de rookplek?', en: 'Where is the smoking area?' },
          { id: 's.smoking.3', nl: 'Ik rook alleen buiten in de pauze.', en: 'I only smoke outside in the break.' },
        ],
        dialogues: [
          chat(
            line('c.smoking.q', 'Ga je mee roken?', 'Are you coming to smoke?'),
            line('c.smoking.a', 'Nee, ik heb nog geen pauze.', 'No, I do not have my break yet.'),
          ),
        ],
      },
    ],
  },
  {
    id: 'u.rights',
    title: 'Rules and rights',
    titleNl: 'Regels en rechten',
    emoji: '⚖️',
    color: '#6b4fa0',
    lessons: [
      {
        id: 'l.health',
        title: 'Safe and healthy work',
        words: [
          { id: 'w.arbowet', nl: 'de Arbowet', en: 'the health and safety law', emoji: '📜', picture: false },
          { id: 'w.veilig', nl: 'veilig', en: 'safe', emoji: '🛡️', picture: 'hook' },
          { id: 'w.werktijden', nl: 'de werktijden', en: 'the working hours', emoji: '🕗' },
          { id: 'w.rust', nl: 'de rust', en: 'the rest', emoji: '😌' },
          { id: 'w.beschermingsmiddelen', nl: 'de beschermingsmiddelen', en: 'the protective equipment', emoji: '🦺' },
          { id: 'w.arbeidsinspectie', nl: 'de Arbeidsinspectie', en: 'the Labour Inspectorate', emoji: '🔍', picture: false },
        ],
        sentences: [
          { id: 's.health.1', nl: 'Ik heb recht op pauze.', en: 'I have a right to a break.' },
          { id: 's.health.2', nl: 'Werken moet veilig zijn.', en: 'Work must be safe.' },
          { id: 's.health.3', nl: 'Ik meld het bij de Arbeidsinspectie.', en: 'I report it to the Labour Inspectorate.' },
        ],
        dialogues: [
          chat(
            line('c.health.q', 'Je moet nu pauze nemen.', 'You must take a break now.'),
            line('c.health.a', 'Oké, ik ga even zitten.', 'Okay, I will sit down for a bit.'),
          ),
        ],
      },
      {
        id: 'l.rights',
        title: 'Your rights',
        words: [
          { id: 'w.recht', nl: 'het recht', en: 'the right', emoji: '✅', picture: false },
          { id: 'w.discriminatie', nl: 'de discriminatie', en: 'the discrimination', emoji: '🚫', picture: false },
          { id: 'w.vakbond', nl: 'de vakbond', en: 'the union', emoji: '✊', picture: false },
          { id: 'w.juridischloket', nl: 'het Juridisch Loket', en: 'the free legal help desk', emoji: '⚖️', picture: false },
          { id: 'w.klacht', nl: 'de klacht', en: 'the complaint', emoji: '📣', picture: false },
          { id: 'w.ontslag', nl: 'het ontslag', en: 'the dismissal', emoji: '🚪', picture: 'hook' },
        ],
        sentences: [
          { id: 's.rights.1', nl: 'Ik wil een klacht indienen.', en: 'I want to make a complaint.' },
          { id: 's.rights.2', nl: 'Ik ben lid van de vakbond.', en: 'I am a member of the union.' },
          { id: 's.rights.3', nl: 'Dit is discriminatie.', en: 'This is discrimination.' },
        ],
        dialogues: [
          chat(
            line('c.rights.q', 'Teken hier voor je ontslag.', 'Sign here for your dismissal.'),
            line('c.rights.a', 'Nee, ik teken nog niet.', 'No, I am not signing yet.'),
          ),
        ],
      },
      // "Moet het of mag het?" (8 November 2026, the NT2 review): the opposite of "moeten" is "niet
      // hoeven", not "niet moeten" (a classic trap: German "muss nicht", English "must not"). At the
      // end of the unit, so no existing lesson changes place. "mogen", "verboden", "verplicht", "kiezen"
      // and "overwerken" were taught before: the sentences use them, the words here are new.
      {
        id: 'l.mustmay',
        title: 'Must, or may you choose?',
        words: [
          { id: 'w.moeten', nl: 'moeten', en: 'to have to, must', emoji: '🟥', picture: 'hook' },
          { id: 'w.niethoeven', nl: 'niet hoeven', en: 'not to have to', emoji: '⬜', picture: false },
          { id: 'w.nodig', nl: 'nodig', en: 'needed, necessary', emoji: '❗', picture: false },
          { id: 'w.vrijwillig', nl: 'vrijwillig', en: 'voluntary, by choice', emoji: '🙋', picture: false },
          { id: 'w.keuze', nl: 'de keuze', en: 'the choice', emoji: '🤔', picture: 'hook' },
          { id: 'w.regel', nl: 'de regel', en: 'the rule', emoji: '📜', picture: false },
        ],
        sentences: [
          { id: 's.mustmay.1', nl: 'Moet ik dit tekenen?', en: 'Do I have to sign this?' },
          { id: 's.mustmay.2', nl: 'Nee, je hoeft niet te tekenen.', en: 'No, you do not have to sign.' },
          { id: 's.mustmay.3', nl: 'Dat is de regel: een helm is verplicht.', en: 'That is the rule: a helmet is compulsory.' },
        ],
        dialogues: [
          chat(
            line('c.mustmay.q', 'Moet ik zaterdag overwerken?', 'Do I have to work overtime on Saturday?'),
            line('c.mustmay.a', 'Nee, dat is niet nodig. Het is vrijwillig.', 'No, that is not necessary. It is voluntary.'),
          ),
        ],
      },
    ],
  },
  // "Verlof" and "Ziekte" were one unit, "Verlof en ziekte" (u.leave), until 5 November 2026 (the
  // owner's request: two topics, and a new lesson about coming back after an illness). u.leave keeps
  // its id (progress and certificates stay): Days off and Children and work (leaveMore below).
  // "Sick at home" (l.illness, same id) moved to the new unit u.sick, with "Back to work after
  // illness" (sickMore below). Course order: Ziekte right after Verlof (workUnits).
  {
    id: 'u.leave',
    title: 'Leave',
    titleNl: 'Verlof',
    emoji: '🌴',
    color: '#b5487a',
    lessons: [
      {
        id: 'l.leave',
        title: 'Days off',
        words: [
          { id: 'w.vakantiedagen', nl: 'de vakantiedagen', en: 'the days off (holiday)', emoji: '🏝️' },
          { id: 'w.verlof', nl: 'het verlof', en: 'the leave', emoji: '🌴', picture: 'hook' },
          { id: 'w.aanvragen', nl: 'aanvragen', en: 'to ask for, to apply for', emoji: '📝', picture: 'hook' },
          { id: 'w.feestdag', nl: 'de feestdag', en: 'the public holiday', emoji: '🎉', picture: 'hook' },
          { id: 'w.vrij', nl: 'vrij', en: 'free, not working', emoji: '🆓', picture: 'hook' },
          { id: 'w.calamiteitenverlof', nl: 'het calamiteitenverlof', en: 'the emergency leave', emoji: '🚨', picture: 'hook' },
        ],
        sentences: [
          { id: 's.leave.1', nl: 'Ik wil verlof aanvragen.', en: 'I want to ask for leave.' },
          { id: 's.leave.2', nl: 'Ben ik vrij op de feestdag?', en: 'Am I free on the public holiday?' },
          { id: 's.leave.3', nl: 'Ik heb een noodgeval thuis.', en: 'I have an emergency at home.' },
        ],
        dialogues: [
          chat(
            line('c.leave.q', 'Wanneer wil je op vakantie?', 'When do you want to go on holiday?'),
            line('c.leave.a', 'Ik wil in juli drie weken op vakantie.', 'I want to go on holiday for three weeks in July.'),
          ),
        ],
      },
    ],
  },
  {
    id: 'u.sick',
    title: 'Illness',
    titleNl: 'Ziekte',
    emoji: '🩹',
    color: '#2f7f6f',
    lessons: [
      {
        id: 'l.illness',
        title: 'Sick at home',
        words: [
          { id: 'w.ziekmelden', nl: 'ziekmelden', en: 'to call in sick', emoji: '🤒' },
          { id: 'w.betermelden', nl: 'betermelden', en: 'to say you are better', emoji: '🙂' },
          { id: 'w.bedrijfsarts', nl: 'de bedrijfsarts', en: 'the company doctor', emoji: '👩‍⚕️' },
          { id: 'w.ziekte', nl: 'de ziekte', en: 'the illness', emoji: '🦠' },
          { id: 'w.doorbetalen', nl: 'doorbetalen', en: 'to keep paying', emoji: '💶', picture: false },
          { id: 'w.wachtdag', nl: 'de wachtdag', en: 'the waiting day (no pay)', emoji: '⏸️', picture: 'hook' },
        ],
        sentences: [
          { id: 's.illness.1', nl: 'Ik meld me ziek.', en: 'I am calling in sick.' },
          { id: 's.illness.2', nl: 'Ik heb een afspraak met de bedrijfsarts.', en: 'I have an appointment with the company doctor.' },
          { id: 's.illness.3', nl: 'Morgen kom ik weer werken.', en: 'Tomorrow I will come back to work.' },
        ],
        dialogues: [
          chat(
            line('c.illness.q', 'Wat heb je precies?', 'What exactly is wrong with you?'),
            line('c.illness.a', 'Dat bespreek ik met de bedrijfsarts.', 'I will talk about that with the company doctor.'),
          ),
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------------------------------
 * More units, written with small helpers: lesson slug "x" gives l.x, s.x.1-3, c.x.q/a and tip c.x
 * (options c.x.o1-3, the first is the best one; shuffled when shown). Word ids are w.<id>.
 * ---------------------------------------------------------------------------------------- */

/** A word row; a fifth `false` marks an abstract word (no picture, see Word.picture). */
/**
 * The fifth field: `false` for an abstract word, `'hook'` for a memory picture, `'motion'` for a
 * moving picture on the intro card only (Word.picture), or the picture's own look (Word.look).
 */
type WordRow = [id: string, nl: string, en: string, emoji: string, picture?: false | 'hook' | 'motion' | { look: string }];
type Pair = [nl: string, en: string];
/** A sentence; `alt`: other word orders that are also right when building it (Sentence.alt). */
type SentenceRow = [nl: string, en: string, alt?: string[]];

const lesson = (slug: string, title: string, words: WordRow[], sentences: SentenceRow[], [q, a]: [Pair, Pair]): Lesson => ({
  id: `l.${slug}`,
  title,
  words: words.map(([id, nl, en, emoji, picture]) => ({ id: `w.${id}`, nl, en, emoji, ...(picture === false || picture === 'hook' || picture === 'motion' ? { picture } : picture ?? {}) })),
  sentences: sentences.map(([nl, en, alt], i) => ({ id: `s.${slug}.${i + 1}`, nl, en, ...(alt ? { alt } : {}) })),
  dialogues: [chat(line(`c.${slug}.q`, ...q), line(`c.${slug}.a`, ...a))],
});

const unit = (slug: string, title: string, titleNl: string, emoji: string, color: string, lessons: Lesson[]): Unit => ({
  id: `u.${slug}`,
  title,
  titleNl,
  emoji,
  color,
  lessons,
});

// ---- Applying for a job (before "Work and contracts") ----

const applyUnit = unit('apply', 'Applying for a job', 'Solliciteren', '📨', '#4a6fa5', [
  lesson(
    'cv',
    'Your CV and letter',
    [
      ['cv', 'het cv', 'the CV', '🗂️'],
      ['motivatie', 'de motivatie', 'the motivation (why you want the job)', '💡', false],
      ['ervaring', 'de ervaring', 'the experience', '🧰', false],
      ['opleiding', 'de opleiding', 'the education, the training', '🎓'],
      ['vaardigheden', 'de vaardigheden', 'the skills', '🤹', false],
      ['referentie', 'de referentie', 'the reference (someone who can tell about your work)', '👍', 'hook'],
    ],
    [
      ['Hier is mijn cv.', 'Here is my CV.'],
      ['Ik heb ervaring in de bouw.', 'I have experience in construction.'],
      ['Ik spreek drie talen.', 'I speak three languages.'],
    ],
    [['Heb je een referentie?', 'Do you have a reference?'], ['Ja, mijn vorige baas is mijn referentie.', 'Yes, my previous boss is my reference.']],
  ),
  lesson(
    'interview',
    'The job interview',
    [
      ['sollicitatiegesprek', 'het sollicitatiegesprek', 'the job interview', '🪑'],
      ['begroeten', 'begroeten', 'to greet', '👋'],
      ['vertellen', 'vertellen', 'to tell', '💬'],
      ['vraagstellen', 'een vraag stellen', 'to ask a question', '🙋'],
      ['salaris', 'het salaris', 'the salary', '💶'],
      ['functie', 'de functie', 'the job, the position', '💼', false],
    ],
    [
      ['Ik heb een sollicitatiegesprek.', 'I have a job interview.'],
      ['Ik leer nog Nederlands.', 'I am still learning Dutch.'],
      ['Wanneer hoor ik iets van u?', 'When will I hear from you?'],
    ],
    [
      ['Vertel eens iets over jezelf.', 'Tell me something about yourself.'],
      ['Ik heb vijf jaar in een magazijn gewerkt.', 'I worked in a warehouse for five years.'],
    ],
  ),
]);

// ---- House rules: lessons 3 and 4 ----

const houseMore: Lesson[] = [
  lesson(
    'clock',
    'Clocking in and on time',
    [
      ['inklokken', 'inklokken', 'to clock in', '🟢'],
      ['uitklokken', 'uitklokken', 'to clock out', '🔴'],
      ['pasje', 'het pasje', 'the (staff) card', '💳'],
      ['prikklok', 'de prikklok', 'the time clock', '⏲️'],
      ['optijd', 'op tijd', 'on time', '⏰'],
      ['rooster', 'het rooster', 'the work schedule', '🗓️'],
    ],
    [
      ['Ik klok in om zes uur.', 'I clock in at six o’clock.'],
      ['Ik ben mijn pasje vergeten.', 'I forgot my card.'],
      ['Waar hangt het rooster?', 'Where is the work schedule?'],
    ],
    [['Wil je even voor mij inklokken?', 'Will you clock in for me?'], ['Nee, dat mag niet.', 'No, that is not allowed.']],
  ),
  lesson(
    'hygiene',
    'Alcohol, drugs and hygiene',
    [
      ['alcohol', 'de alcohol', 'the alcohol', '🍺'],
      ['medicijn', 'het medicijn', 'the medicine', '💊'],
      ['handenwassen', 'handen wassen', 'to wash hands', '🧼'],
      ['werkkleding', 'de werkkleding', 'the work clothes', '👕'],
      ['haarnetje', 'het haarnetje', 'the hairnet', '🧢'],
      ['schoon', 'schoon', 'clean', '✨'],
    ],
    [
      ['Was je handen voor het werk.', 'Wash your hands before work.'],
      ['Alcohol en drugs zijn verboden.', 'Alcohol and drugs are not allowed.'],
      ['Mijn werkkleding is schoon.', 'My work clothes are clean.'],
    ],
    [['Heb je je haarnetje op?', 'Are you wearing your hairnet?'], ['Ja, en ik heb mijn ring afgedaan.', 'Yes, and I took off my ring.']],
  ),
];

// ---- Getting along (after "House rules") ----

const socialUnit = unit('social', 'Getting along', 'Omgang met collega’s', '☕', '#3a7d5c', [
  lesson(
    'smalltalk',
    'Small talk and breaks',
    [
      ['weekend', 'het weekend', 'the weekend', '🛋️', { look: 'kalender/weekend' }],
      ['koffie', 'de koffie', 'the coffee', '☕'],
      ['gezellig', 'gezellig', 'cosy, nice together', '🥰', 'hook'],
      ['weer', 'het weer', 'the weather', '🌦️'],
      ['verjaardag', 'de verjaardag', 'the birthday', '🎂'],
      ['gefeliciteerd', 'gefeliciteerd', 'congratulations', '🥳'],
    ],
    [
      ['Hoe was je weekend?', 'How was your weekend?'],
      ['Mag ik bij jullie zitten?', 'May I sit with you?'],
      ['Het is lekker weer vandaag.', 'The weather is nice today.'],
    ],
    [['Wat heb je dit weekend gedaan?', 'What did you do this weekend?'], ['Ik heb gevoetbald met vrienden.', 'I played football with friends.']],
  ),
  lesson(
    'mistakes',
    'Feedback and mistakes',
    [
      ['fout', 'de fout', 'the mistake', '❌'],
      ['compliment', 'het compliment', 'the compliment', '👏'],
      // "de feedback" says on its card what it is (5 November 2026, with "Feedback en overleg",
      // u.feedback, whose tip c.getfeedback explains it further): what someone says about your work.
      ['feedback', 'de feedback', 'the feedback (what someone says about your work)', '🗨️', false],
      ['uitleggen', 'uitleggen', 'to explain', '🧑‍🏫'],
      ['leren', 'leren', 'to learn', '📚'],
      ['verbeteren', 'verbeteren', 'to improve, to correct', '🔧', 'motion'],
    ],
    [
      ['Sorry, ik heb een fout gemaakt.', 'Sorry, I made a mistake.'],
      ['Kun je het uitleggen?', 'Can you explain it?'],
      ['Bedankt voor het compliment!', 'Thank you for the compliment!'],
    ],
    [['Goed gedaan, zeg!', 'Well done!'], ['Dank je, dat is fijn om te horen.', 'Thank you, that is nice to hear.']],
  ),
  lesson(
    'respect',
    'Respect for everyone',
    [
      ['respect', 'het respect', 'the respect', '🤝', false],
      ['gelijk', 'gelijk', 'equal', '🟰', false],
      ['grens', 'de grens', 'the limit, the boundary', '🚧', false],
      ['neezeggen', 'nee zeggen', 'to say no', '🙅'],
      ['pesten', 'pesten', 'to bully', '😣'],
      ['vertrouwenspersoon', 'de vertrouwenspersoon', 'the confidential adviser', '🫂'],
    ],
    [
      ['Iedereen is hier gelijk.', 'Everyone is equal here.'],
      ['Dit vind ik niet oké.', 'I am not okay with this.'],
      ['Stop, dit is mijn grens.', 'Stop, this is my limit.'],
    ],
    [['Wat is er? Je kijkt verdrietig.', 'What is wrong? You look sad.'], ['Een collega pest mij.', 'A colleague is bullying me.']],
  ),
  lesson(
    'gossip',
    'Gossip and social media',
    [
      ['roddelen', 'roddelen', 'to gossip', '🤫'],
      ['posten', 'posten', 'to post (online)', '📤'],
      ['groepsapp', 'de groepsapp', 'the group chat', '💭'],
      ['socialemedia', 'de sociale media', 'social media', '🌐', 'hook'],
      ['delen', 'delen', 'to share', '↗️'],
      ['screenshot', 'de screenshot', 'the screenshot', '🖼️'],
    ],
    [
      ['Ik roddel niet over collega’s.', 'I do not gossip about colleagues.'],
      ['Ik zet geen foto’s van het werk online.', 'I do not put photos of work online.'],
      ['Zeg het liever direct tegen mij.', 'I would rather you say it to me directly.'],
    ],
    [['Heb je gehoord wat Mark heeft gedaan?', 'Did you hear what Mark did?'], ['Nee, en ik praat liever niet over hem.', 'No, and I would rather not talk about him.']],
  ),
  lesson(
    'boundaries',
    'Crossing the line',
    [
      ['aanraken', 'aanraken', 'to touch', '✋'],
      ['ongewenst', 'ongewenst', 'unwanted', '🚫', false],
      ['opmerking', 'de opmerking', 'the remark, the comment', '🗯'],
      ['intimidatie', 'de intimidatie', 'the harassment, the intimidation', '😰', false],
      ['getuige', 'de getuige', 'the witness', '👀'],
      ['grapje', 'het grapje', 'the joke', '😜', 'hook'],
    ],
    [
      // A boundary is said firmly, not as a polite request ("Raak me niet aan, alstublieft."), the
      // owner's request, 4 November 2026. Its clip is to be recorded again (tests: PENDING_RECORDING).
      ['Blijf van me af.', 'Do not touch me.'],
      ['Die opmerking vind ik niet grappig.', 'I do not find that remark funny.'],
      ['Ik wil iets melden bij de vertrouwenspersoon.', 'I want to report something to the confidential adviser.'],
    ],
    [['Doe niet zo moeilijk, het was maar een grapje.', 'Do not be so difficult, it was only a joke.'], ['Voor mij niet. Ik wil dat je stopt.', 'Not for me. I want you to stop.']],
  ),
]);

// ---- After "Leave" and "Illness": exploitation, calling work, diplomas, health, money, travel, losing your job ----

const laterUnits: Unit[] = [
  unit('exploit', 'Know your rights: exploitation', 'Uitbuiting herkennen', '🛑', '#9b2c2c', [
    lesson(
      'warning',
      'Warning signs',
      [
        ['uitbuiting', 'de uitbuiting', 'the exploitation', '⛓️', false],
        ['paspoort', 'het paspoort', 'the passport', '📕'],
        ['schuld', 'de schuld', 'the debt', '💸', false],
        ['dreigen', 'dreigen', 'to threaten', '🗯️', false],
        ['onderbetaald', 'onderbetaald', 'paid too little', '📉', false],
        ['afpakken', 'afpakken', 'to take away', '🫳'],
      ],
      [
        ['Mijn baas heeft mijn paspoort.', 'My boss has my passport.'],
        ['Ik krijg geen loonstrook.', 'I do not get a payslip.'],
        ['Ik moet een schuld terugbetalen.', 'I must pay back a debt.'],
      ],
      [['Geef je paspoort maar aan mij.', 'Just give your passport to me.'], ['Nee, u mag alleen een kopie maken.', 'No, you may only make a copy.']],
    ),
    lesson(
      'gethelp',
      'Getting help',
      [
        ['politie', 'de politie', 'the police', '🚓'],
        ['anoniem', 'anoniem', 'without your name (anonymous)', '🕶️', 'hook'],
        ['melden', 'melden', 'to report', '🔔', false],
        ['hulp', 'de hulp', 'the help', '🆘'],
        ['gevaar', 'het gevaar', 'the danger', '⚠️'],
        ['bang', 'bang', 'afraid', '😨'],
      ],
      [
        ['Ik wil iets melden.', 'I want to report something.'],
        ['Kan dat anoniem?', 'Can I do that without my name?'],
        ['Ik ben bang voor mijn baas.', 'I am afraid of my boss.'],
      ],
      [['Waarmee kan ik je helpen?', 'How can I help you?'], ['Ik word slecht behandeld op mijn werk.', 'I am treated badly at work.']],
    ),
  ]),
  unit('contact', 'Calling and texting work', 'Bellen en appen met je werk', '📞', '#3b6e8f', [
    lesson(
      'callin',
      'Calling in',
      [
        ['telefoontje', 'het telefoontje', 'the phone call', '☎️'],
        ['terugbellen', 'terugbellen', 'to call back', '↩️'],
        ['bereikbaar', 'bereikbaar', 'can be reached (by phone)', '📶', 'hook'],
        ['reden', 'de reden', 'the reason', '❔', false],
        ['overmorgen', 'overmorgen', 'the day after tomorrow', '⏩', { look: 'kalender/overmorgen' }],
        ['inspreken', 'inspreken', 'to leave a voice message', '🎙️'],
      ],
      [
        ['Hallo, met Bram.', 'Hello, this is Bram.'],
        ['Ik denk dat ik overmorgen weer kom.', 'I think I will be back the day after tomorrow.'],
        ['Kunt u mij terugbellen?', 'Can you call me back?'],
      ],
      [['Wanneer ben je er weer?', 'When will you be back?'], ['Ik denk maandag.', 'I think on Monday.']],
    ),
    lesson(
      'texting',
      'Messages and the roster app',
      [
        ['bericht', 'het bericht', 'the message', '✉️'],
        ['app', 'de app', 'the app', '📲'],
        ['reageren', 'reageren', 'to reply, to react', '↪️', 'hook'],
        ['ruilen', 'ruilen', 'to swap', '🔄', 'motion'],
        ['kijken', 'kijken', 'to look, to check', '👀'],
        ['groet', 'de groet', 'the greeting (at the end of a message)', '💌', 'hook'],
      ],
      [
        ['Ik ben tien minuten te laat.', 'I am ten minutes late.'],
        ['Wil iemand mijn dienst ruilen?', 'Does someone want to swap shifts with me?'],
        ['Ik kijk elke dag in de app.', 'I check the app every day.'],
      ],
      [
        ['Kun je zaterdag een extra dienst draaien?', 'Can you do an extra shift on Saturday?'],
        ['Ja, ik reageer meteen in de app.', 'Yes, I will reply in the app right away.'],
      ],
    ),
  ]),
  unit('grow', 'Diplomas and growing', 'Diploma’s en verder komen', '🎓', '#5b5ea6', [
    lesson(
      'certs',
      'Certificates',
      [
        ['certificaat', 'het certificaat', 'the certificate', '🏅'],
        ['cursus', 'de cursus', 'the course', '📖'],
        ['examen', 'het examen', 'the exam', '✏️'],
        ['slagen', 'slagen', 'to pass (an exam)', '✅', 'hook'],
        ['heftruckcertificaat', 'het heftruckcertificaat', 'the forklift certificate', '🚜'],
        ['halen', 'halen', 'to get (a certificate)', '🏆', 'hook'],
      ],
      [
        ['Ik heb een VCA-certificaat.', 'I have a VCA safety certificate.'],
        ['Ik wil een cursus volgen.', 'I want to take a course.'],
        ['Betaalt de werkgever de cursus?', 'Does the employer pay for the course?'],
      ],
      [['Heb je een heftruckcertificaat?', 'Do you have a forklift certificate?'], ['Nee, maar ik wil het graag halen.', 'No, but I would like to get it.']],
    ),
    lesson(
      'diploma',
      'Your diploma and training',
      [
        ['diploma', 'het diploma', 'the diploma', '📜'],
        ['waarderen', 'laten waarderen', 'to have (a diploma) assessed', '🔎', 'hook'],
        ['training', 'de training', 'the training', '🏋️'],
        ['verplicht', 'verplicht', 'required, compulsory', '❗', 'hook'],
        ['werktijd', 'de werktijd', 'the working time', '🕰️'],
        ['verderkomen', 'verder komen', 'to get ahead', '📈', 'hook'],
      ],
      [
        ['Ik heb een diploma uit mijn land.', 'I have a diploma from my country.'],
        ['Is deze training verplicht?', 'Is this training required?'],
        ['Ik wil verder komen in mijn werk.', 'I want to get ahead in my work.'],
      ],
      [['Wil je een opleiding volgen?', 'Do you want to take a training course?'], ['Ja, graag! Wie betaalt dat?', 'Yes, please! Who pays for it?']],
    ),
  ]),
  unit('health', 'Health', 'Gezondheid', '🩺', '#c0392b', [
    lesson(
      'doctor',
      'Doctor or 112?',
      [
        ['huisarts', 'de huisarts', 'the family doctor (GP)', '🧑‍⚕️'],
        ['huisartsenpost', 'de huisartsenpost', 'the GP service for evening, night and weekend', '🌙'],
        ['apotheek', 'de apotheek', 'the pharmacy', '⚕️'],
        ['recept', 'het recept', 'the prescription', '📋'],
        ['spoed', 'spoed', 'urgent', '⚡', 'hook'],
        ['ambulance', 'de ambulance', 'the ambulance', '🚑'],
      ],
      [
        ['Ik wil een afspraak bij de huisarts.', 'I want an appointment with the GP.'],
        ['Waar is de apotheek?', 'Where is the pharmacy?'],
        ['Het heeft spoed.', 'It is urgent.'],
      ],
      [
        ['Huisartsenpost, wat kan ik voor u doen?', 'GP service, what can I do for you?'],
        ['Mijn zoon heeft hoge koorts.', 'My son has a high fever.'],
      ],
    ),
    lesson(
      'insurance',
      'Health insurance',
      [
        ['premie', 'de premie', 'the premium (monthly payment)', '🪙', 'hook'],
        ['eigenrisico', 'het eigen risico', 'the own risk (costs you pay first)', '🧮', false],
        ['zorgtoeslag', 'de zorgtoeslag', 'the healthcare allowance', '🤲', false],
        ['verzekeraar', 'de verzekeraar', 'the insurer', '☂️', false],
        ['permaand', 'per maand', 'per month', '📅', 'hook'],
        ['vergoeden', 'vergoeden', 'to pay for (cover) costs', '💱', false],
      ],
      [
        ['Ik betaal elke maand premie.', 'I pay a premium every month.'],
        ['Wordt dit vergoed?', 'Is this paid for (covered)?'],
        ['Ik vraag zorgtoeslag aan.', 'I apply for healthcare allowance.'],
      ],
      [['Bij welke verzekeraar zit je?', 'Which insurer are you with?'], ['Dat staat op mijn zorgpas.', 'That is on my health insurance card.']],
    ),
    // Lichaam en klachten (30 October 2026): the body words for calling in sick, an accident and
    // the GP. "de pijn" (w.pijn, l.sick), "tillen" (w.tillen, l.directions) and "de doos" (w.doos,
    // l.things) are already words of other lessons: here they come in the sentences and the chat.
    // "het hoofd", "de rug" and "de buik" are drawn as three cast members holding the sore part,
    // each seen another way (src/pictures/group26.tsx).
    lesson(
      'body',
      'Body and pain',
      [
        ['hoofd', 'het hoofd', 'the head', '👤'],
        ['rug', 'de rug', 'the back (of your body)', '🧍'],
        ['arm', 'de arm', 'the arm', '💪'],
        ['hand', 'de hand', 'the hand', '🖐️'],
        ['buik', 'de buik', 'the belly, the stomach', '😖'],
        ['oog', 'het oog', 'the eye', '👁️'],
      ],
      [
        ['Ik heb pijn in mijn hand.', 'I have pain in my hand.'],
        ['Ik voel me niet goed.', 'I do not feel well.'],
        ['Ik ben op mijn arm gevallen.', 'I fell on my arm.'],
      ],
      [['Waar doet het pijn?', 'Where does it hurt?'], ['In mijn rug. Ik heb een zware doos getild.', 'In my back. I lifted a heavy box.']],
    ),
  ]),
  unit('money', 'Money and letters', 'Geld en post', '✉️', '#7a6a1e', [
    lesson(
      'letters',
      'Official letters',
      [
        ['brief', 'de brief', 'the letter', '📨'],
        ['post', 'de post', 'the mail', '📬'],
        ['belastingdienst', 'de Belastingdienst', 'the Tax Office', '🏛️', false],
        ['aangifte', 'de aangifte', 'the tax return', '🧾', false],
        ['inkomen', 'het inkomen', 'the income', '📊', 'hook'],
        ['terugbetalen', 'terugbetalen', 'to pay back', '🔙', 'hook'],
      ],
      [
        ['Ik begrijp deze brief niet.', 'I do not understand this letter.'],
        ['Wil je me helpen met deze brief?', 'Will you help me with this letter?'],
        ['Mijn inkomen is veranderd.', 'My income has changed.'],
      ],
      [['Heb je je aangifte al gedaan?', 'Have you done your tax return yet?'], ['Nee, ik doe het voor 1 mei.', 'No, I will do it before 1 May.']],
    ),
    lesson(
      'scams',
      'Watch out for scams',
      [
        ['pincode', 'de pincode', 'the PIN', '#️⃣'],
        ['link', 'de link', 'the link', '🔗'],
        ['oplichter', 'de oplichter', 'the scammer', '🦹'],
        ['sms', 'de sms', 'the text message (SMS)', '📩'],
        ['controleren', 'controleren', 'to check', '✔️', 'hook'],
        ['nep', 'nep', 'fake', '🎭', false],
      ],
      [
        ['Ik geef mijn pincode nooit.', 'I never give my PIN.'],
        ['Ik klik niet op de link.', 'I do not click on the link.'],
        ['Dit bericht is nep.', 'This message is fake.'],
      ],
      [['Met de bank. Wat is uw pincode?', 'This is the bank. What is your PIN?'], ['Die geef ik niet. Ik hang op.', 'I will not give it. I am hanging up.']],
    ),
  ]),
  unit('travel', 'Getting to work', 'Naar je werk', '🚲', '#2e7d32', [
    lesson(
      'bike',
      'By bike',
      [
        ['fiets', 'de fiets', 'the bike', '🚲'],
        ['fietspad', 'het fietspad', 'the bike path', '🛣️'],
        ['licht', 'het licht', 'the light', '🔦'],
        ['slot', 'het slot', 'the lock', '🔒'],
        ['stoplicht', 'het stoplicht', 'the traffic light', '🚦'],
        ['bel', 'de bel', 'the bell', '🛎️'],
      ],
      [
        ['Ik fiets naar mijn werk.', 'I cycle to work.'],
        ['Doe je licht aan!', 'Turn on your light!'],
        ['Zet je fiets op slot.', 'Lock your bike.'],
      ],
      [['Hoe kom je naar je werk?', 'How do you get to work?'], ['Ik kom met de fiets. Ik fiets twintig minuten.', 'I come by bike. I cycle for twenty minutes.']],
    ),
    lesson(
      'transit',
      'Public transport and travel costs',
      [
        ['bus', 'de bus', 'the bus', '🚌'],
        ['trein', 'de trein', 'the train', '🚆'],
        ['inchecken', 'inchecken', 'to check in', '📥'],
        ['uitchecken', 'uitchecken', 'to check out', '📤'],
        ['bankpas', 'de bankpas', 'the bank card', '🏧'],
        ['reiskosten', 'de reiskostenvergoeding', 'the travel allowance', '🎫', 'hook'],
      ],
      [
        ['Ik check in met mijn bankpas.', 'I check in with my bank card.'],
        ['Vergeet niet uit te checken.', 'Do not forget to check out.'],
        ['Waar is de bushalte?', 'Where is the bus stop?'],
      ],
      [['Kom je met de trein?', 'Are you coming by train?'], ['Nee, met de bus. Die stopt bij de deur.', 'No, by bus. It stops at the door.']],
    ),
  ]),
  unit('lost', 'Losing your job', 'Werk kwijt', '🧭', '#555b6e', [
    lesson(
      'ww',
      'Unemployment benefit',
      [
        ['uitkering', 'de uitkering', 'the benefit (money from the government)', '💶', false],
        ['ww', 'de WW', 'the unemployment benefit', '🛟', false],
        ['werkloos', 'werkloos', 'unemployed', '😔', 'hook'],
        ['uwv', 'het UWV', 'UWV (the office for work and benefits)', '🏢', false],
        ['ontslagnemen', 'ontslag nemen', 'to quit your job', '🚶', 'hook'],
        ['werkzoekende', 'de werkzoekende', 'the job seeker', '🔭'],
      ],
      [
        ['Ik vraag WW aan bij het UWV.', 'I apply for unemployment benefit at UWV.'],
        ['Ik ben werkloos.', 'I am unemployed.'],
        ['Mijn contract stopt.', 'My contract ends.'],
      ],
      [
        ['Wat ga je doen nu je contract stopt?', 'What will you do now that your contract ends?'],
        ['Ik vraag meteen WW aan.', 'I will apply for unemployment benefit right away.'],
      ],
    ),
    // Je werk stopt (30 October 2026): what else stops with the job when work, house, insurance
    // and transport come from one agency. "het vakantiegeld" (w.vakantiegeld, l.extra),
    // "uitbetalen" (w.uitbetalen, l.agency), "het Juridisch Loket" (w.juridischloket, l.rights),
    // "de zorgverzekering" (w.zorgverzekering, l.bsn), "de opzegtermijn" (w.opzegtermijn,
    // l.contract) and "het huurcontract" (w.huurcontract, l.housing) are words of other lessons:
    // here they come in the sentences and the chat.
    lesson(
      'jobends',
      'When your job ends',
      [
        ['eindafrekening', 'de eindafrekening', 'the final pay (your last pay when a job ends)', '🧾', 'hook'],
        ['opzeggen', 'opzeggen', 'to end (a contract), to cancel', '✂️', 'hook'],
        ['uitschrijven', 'uitschrijven', 'to deregister (take your name off a list)', '🗂️', 'hook'],
        ['sleutel', 'de sleutel', 'the key', '🗝️'],
        ['verhuizen', 'verhuizen', 'to move (to another home)', '🚚'],
        ['busje', 'het busje', 'the van (a small bus)', '🚐'],
      ],
      [
        ['Krijg ik mijn vakantiegeld en mijn vrije dagen uitbetaald?', 'Do I get my holiday pay and my days off paid out?'],
        ['Ik vraag advies bij het Juridisch Loket.', 'I ask for advice at the Juridisch Loket.'],
        ['Ik regel zelf een nieuwe zorgverzekering.', 'I arrange new health insurance myself.'],
      ],
      [
        ['Je werk stopt vrijdag. Dan moet je ook uit het huis.', 'Your work ends on Friday. Then you must leave the house too.'],
        ['Wat is de opzegtermijn van mijn huurcontract?', 'What is the notice period of my rental contract?'],
      ],
    ),
    lesson(
      'newjob',
      'Looking for new work',
      [
        ['baan', 'de baan', 'the job', '👷', 'hook'],
        ['zoeken', 'zoeken', 'to look for', '🔍'],
        ['bewaren', 'bewaren', 'to keep', '🗄️'],
        ['bijwerken', 'bijwerken', 'to update', '🔃', 'hook'],
        ['gratis', 'gratis', 'free (no cost)', '🎁'],
        ['nooit', 'nooit', 'never', '⛔', 'hook'],
      ],
      [
        ['Ik zoek een nieuwe baan.', 'I am looking for a new job.'],
        ['Ik bewaar mijn loonstroken.', 'I keep my payslips.'],
        ['Werk zoeken is gratis.', 'Looking for work is free.'],
      ],
      [['Kunnen we je bellen als er werk is?', 'Can we call you when there is work?'], ['Ja, graag. Hier is mijn nummer.', 'Yes, please. Here is my number.']],
    ),
    // Je laatste werkdag (4 December 2026, the fourth lesson of the unit): hand in what belongs to the
    // company, with a receipt, and say goodbye. "het pasje" (w.pasje), "de werkkleding"
    // (w.werkkleding) and "de borg" (w.borg) are words of other lessons: here they come in the
    // sentences and the tip. The same in Belgium (no law, no body).
    lesson(
      'lastday',
      'Your last working day',
      [
        ['inleveren', 'inleveren', 'to hand in (give back)', '📥'],
        ['laatstewerkdag', 'de laatste werkdag', 'the last working day', '🗓️'],
        ['ontvangstbewijs', 'het ontvangstbewijs', 'the receipt, the proof (a paper that says they got it from you)', '🧾'],
        ['spullen', 'de spullen', 'the things, your stuff', '🎒'],
        ['samenwerking', 'de samenwerking', 'working together, the cooperation', '🤝', 'hook'],
        ['missen', 'missen', 'to miss (someone)', '🥲', 'hook'],
      ],
      [
        ['Waar moet ik mijn pasje en mijn werkkleding inleveren?', 'Where must I hand in my card and my work clothes?'],
        ['Bedankt voor de fijne samenwerking.', 'Thank you for the nice time working together.'],
        ['Krijg ik mijn borg terug?', 'Do I get my deposit back?'],
      ],
      [['Vandaag is je laatste werkdag, toch?', 'Today is your last working day, right?'], ['Ja. Ik ga jullie missen!', 'Yes. I will miss you all!']],
    ),
  ]),
];

// ---- Sector units (at the end): building site, factory, care, hospitality, cleaning ----

const sectorUnits: Unit[] = [
  unit('build', 'On the building site', 'Op de bouw', '🏗️', '#d97706', [
    lesson(
      'tools',
      'Tools and materials',
      [
        ['steiger', 'de steiger', 'the scaffold', '🏗️'],
        ['ladder', 'de ladder', 'the ladder', '🪜'],
        ['boor', 'de boor', 'the drill', '🔩'],
        ['hamer', 'de hamer', 'the hammer', '🔨'],
        ['beton', 'het beton', 'the concrete', '🧱'],
        ['kraan', 'de kraan', 'the crane', '🪝'],
      ],
      [
        ['Geef me de hamer even.', 'Give me the hammer for a moment.'],
        ['De ladder staat tegen de steiger.', 'The ladder is against the scaffold.'],
        ['Het beton is nog nat.', 'The concrete is still wet.'],
      ],
      [['Waar ligt de boor?', 'Where is the drill?'], ['De boor ligt in de bus, achterin.', 'The drill is in the van, in the back.']],
    ),
    lesson(
      'site',
      'Safety on site',
      [
        ['valbeveiliging', 'de valbeveiliging', 'the fall protection (harness)', '🪢'],
        ['last', 'de last', 'the load', '🏋️'],
        ['gat', 'het gat', 'the hole', '🕳️'],
        ['vallen', 'vallen', 'to fall', '⬇️'],
        ['risico', 'het risico', 'the risk', '🎲', false],
        ['weigeren', 'weigeren', 'to refuse', '🙅‍♀️'],
      ],
      [
        ['Pas op, last boven je hoofd!', 'Watch out, load above your head!'],
        ['Draag je valbeveiliging.', 'Wear your fall protection.'],
        ['Ik doe eerst een LMRA.', 'First I do a last-minute risk check.'],
      ],
      [['Kun je even op het dak helpen?', 'Can you help on the roof for a moment?'], ['Ja, maar ik doe eerst mijn valbeveiliging aan.', 'Yes, but I am putting on my fall protection first.']],
    ),
    // "Measuring" (l.measure, 14 November 2026, the owner's request: every sector unit grows to four lessons).
    lesson(
      'measure',
      'Measuring',
      [
        ['rolmaat', 'de rolmaat', 'the tape measure', '📏'],
        ['waterpas', 'de waterpas', 'the spirit level (it shows if something is straight)', '⚖️'],
        ['meten', 'meten', 'to measure', '📐'],
        ['rechtlijn', 'recht', 'straight (not crooked)', '➖'],
        ['plank', 'de plank', 'the plank, the board', '🪵'],
        ['schroef', 'de schroef', 'the screw', '🪛'],
      ],
      [
        ['Hoe lang is deze plank?', 'How long is this plank?'],
        ['De muur is niet recht.', 'The wall is not straight.'],
        ['Ik meet het twee keer.', 'I measure it twice.'],
      ],
      [['Hoe breed moet het zijn?', 'How wide must it be?'], ['Negentig centimeter. Ik schrijf het op.', 'Ninety centimetres. I am writing it down.']],
    ),
    lesson(
      'siteday',
      'A tidy building site',
      [
        ['bouwplaats', 'de bouwplaats', 'the building site', '🚧'],
        ['uitvoerder', 'de uitvoerder', 'the site manager (the boss on the building site)', '👷'],
        ['keet', 'de keet', 'the site cabin (for breaks and meetings)', '🏠'],
        ['afval', 'het afval', 'the waste, the rubbish', '🗑️'],
        ['container', 'de container', 'the skip (a very big bin for waste)', '🚛'],
        ['struikelen', 'struikelen', 'to trip (fall over something)', '🤸'],
      ],
      [
        ['Het afval gaat in de container.', 'The waste goes in the skip.'],
        ['De uitvoerder is in de keet.', 'The site manager is in the cabin.'],
        ['Pas op, hier kun je struikelen.', 'Careful, you can trip here.'],
      ],
      [['Waar moet dit hout naartoe?', 'Where must this wood go?'], ['Het hout moet in de container bij de ingang.', 'The wood goes in the skip at the entrance.']],
    ),
  ]),
  unit('factory', 'In the factory', 'In de productie', '🏭', '#4b5563', [
    lesson(
      'line',
      'The line and machines',
      [
        ['lopendeband', 'de lopende band', 'the conveyor belt, the line', '🛤️'],
        ['machine', 'de machine', 'the machine', '⚙️'],
        ['storing', 'de storing', 'the fault, the breakdown', '🔧'],
        ['noodstop', 'de noodstop', 'the emergency stop', '🛑'],
        ['inpakken', 'inpakken', 'to pack', '📦'],
        ['productie', 'de productie', 'the production', '🏭'],
      ],
      [
        ['De band staat stil.', 'The line has stopped.'],
        ['Er is een storing.', 'There is a fault.'],
        ['Ik pak de producten in.', 'I pack the products.'],
      ],
      [['Hoe gaat het aan de band?', 'How is it going on the line?'], ['Goed, maar de machine is erg langzaam.', 'Fine, but the machine is very slow.']],
    ),
    lesson(
      'quality',
      'Quality',
      [
        ['kwaliteit', 'de kwaliteit', 'the quality', '⭐', false],
        ['product', 'het product', 'the product', '🧴'],
        ['afkeuren', 'afkeuren', 'to reject', '👎'],
        ['beschadigd', 'beschadigd', 'damaged', '💔'],
        ['etiket', 'het etiket', 'the label', '🏷️'],
        ['lijst', 'de lijst', 'the list', '📋'],
      ],
      [
        ['Dit product is beschadigd.', 'This product is damaged.'],
        ['Het etiket klopt niet.', 'The label is not right.'],
        ['Moet ik dit afkeuren?', 'Must I reject this?'],
      ],
      [['Waarom ligt dit apart?', 'Why is this put aside?'], ['Het etiket zit scheef.', 'The label is crooked.']],
    ),
    // "Voedselverwerking" (the owner's request, 5 November 2026): working with food, in the
    // factory's own unit, before its mixed review. "het haarnetje", "handen wassen", "de
    // werkkleding" and "schoon" (l.hygiene), "de koelcel", "snijden" and "de allergie"
    // (l.kitchen), "de lopende band" (l.line) and "de hand" (l.body) are already words of other
    // lessons: here they come in the sentences, the chat and the tip. Six new concrete words, each
    // with a drawing (src/pictures/group36.tsx).
    lesson(
      'food',
      'Working with food',
      [
        ['mes', 'het mes', 'the knife', '🔪'],
        ['snijhandschoen', 'de snijhandschoen', 'the cut-resistant glove (a glove against cuts)', '🧤'],
        ['vriescel', 'de vriescel', 'the freezer room (a very cold room)', '🥶'],
        ['sieraden', 'de sieraden', 'the jewellery (a ring, a watch, earrings)', '💍'],
        ['pleister', 'de pleister', 'the plaster (for a small cut)', '🩹'],
        ['vlees', 'het vlees', 'the meat', '🥩'],
      ],
      [
        ['Ik doe mijn sieraden af.', 'I am taking off my jewellery.'],
        ['Waar zijn de snijhandschoenen?', 'Where are the cut-resistant gloves?'],
        ['In de vriescel draag ik een warme jas.', 'In the freezer room I wear a warm coat.', ['Ik draag een warme jas in de vriescel.']],
      ],
      [['Waarom maken we de band nu schoon?', 'Why are we cleaning the line now?'], ['Hierna komt een product zonder noten.', 'Next comes a product without nuts.']],
    ),
    // "Handing over your shift" (l.shifts, 14 November 2026, the owner's request: every sector unit grows to four lessons).
    lesson(
      'shifts',
      'Handing over your shift',
      [
        ['vroegedienst', 'de vroege dienst', 'the early shift', '🌅'],
        ['latedienst', 'de late dienst', 'the late shift', '🌇'],
        ['nachtdienst', 'de nachtdienst', 'the night shift', '🌙'],
        ['overdracht', 'de overdracht', 'the handover (you tell the next shift what happened)', '🤝', 'hook'],
        ['aflossen', 'aflossen', 'to take over from (the next person comes, and you can go)', '🔄', 'hook'],
        ['teamleider', 'de teamleider', 'the team leader', '🧑‍💼'],
      ],
      [
        ['Ik heb deze week late dienst.', 'I have the late shift this week.'],
        ['Wie lost mij af?', 'Who takes over from me?'],
        ['Machine twee had een storing.', 'Machine two had a fault.'],
      ],
      [['Is er iets gebeurd in jouw dienst?', 'Did anything happen in your shift?'], ['Ja. De band stond een half uur stil.', 'Yes. The line stood still for half an hour.']],
    ),
  ]),
  unit('care', 'In care', 'In de zorg', '🧓', '#9d4edd', [
    lesson(
      'client',
      'The client and daily care',
      [
        ['client', 'de cliënt', 'the client (the person you care for)', '🧓'],
        ['wassen', 'wassen', 'to wash', '🛁'],
        ['aankleden', 'aankleden', 'to get dressed, to dress someone', '👗'],
        ['eten', 'het eten', 'the food', '🍽️'],
        ['rolstoel', 'de rolstoel', 'the wheelchair', '🦽'],
        ['verpleegkundige', 'de verpleegkundige', 'the nurse', '💉'],
      ],
      [
        ['Hebt u goed geslapen?', 'Did you sleep well?'],
        ['Ik help u met aankleden.', 'I will help you get dressed.'],
        ['Wilt u nog wat eten?', 'Would you like something more to eat?'],
      ],
      [['Kunt u mij helpen met mijn jas?', 'Can you help me with my coat?'], ['Natuurlijk, ik help u even.', 'Of course, I will help you.']],
    ),
    lesson(
      'privacy',
      'Privacy and safety in care',
      [
        ['privacy', 'de privacy', 'the privacy', '🤫', 'hook'],
        ['hygiene', 'de hygiëne', 'the hygiene', '🫧', 'hook'],
        ['doorgeven', 'doorgeven', 'to pass on (information)', '📨', 'motion'],
        ['geheim', 'geheim', 'secret', '🤐', 'hook'],
        ['toestemming', 'de toestemming', 'the permission', '👌', 'hook'],
        ['gevallen', 'gevallen', 'fallen', '🤕'],
      ],
      [
        ['Mevrouw is gevallen.', 'The lady has fallen.'],
        ['Ik geef het door aan de verpleegkundige.', 'I will pass it on to the nurse.'],
        ['Ik praat thuis niet over cliënten.', 'At home I do not talk about clients.'],
      ],
      [
        ['Kun je meneer Jansen zijn pillen geven?', 'Can you give Mr Jansen his pills?'],
        ['Nee, dat mag ik niet. Ik haal de verpleegkundige.', 'No, I am not allowed to. I will get the nurse.'],
      ],
    ),
    // "Say what you see" (l.signals, 14 November 2026, the owner's request: every sector unit grows to four lessons).
    lesson(
      'signals',
      'Say what you see',
      [
        ['duizelig', 'duizelig', 'dizzy', '😵‍💫'],
        ['misselijk', 'misselijk', 'sick (you feel you must throw up)', '🤢'],
        ['benauwd', 'benauwd', 'short of breath', '😮‍💨'],
        ['koorts', 'de koorts', 'the fever', '🤒'],
        ['verward', 'verward', 'confused (the person does not know where they are)', '😕', 'hook'],
        ['anders', 'anders', 'different (not as normal)', '🔀', false],
      ],
      [
        ['Mevrouw is duizelig.', 'The lady is dizzy.'],
        ['Meneer eet vandaag niet.', 'The gentleman is not eating today.'],
        ['Kun je even komen kijken?', 'Can you come and have a look?'],
      ],
      [['Hoe gaat het met meneer Jansen?', 'How is Mr Jansen doing?'], ['Hij is verward. Dat is anders dan gisteren.', 'He is confused. That is different from yesterday.']],
    ),
    lesson(
      'transfer',
      'Helping someone get up',
      [
        ['tillift', 'de tillift', 'the hoist (a machine that lifts a person)', '🏗️'],
        ['rollator', 'de rollator', 'the walking frame with wheels', '🦯'],
        ['bed', 'het bed', 'the bed', '🛏️'],
        ['opstaan', 'opstaan', 'to get up, to stand up', '🧍'],
        ['gaanzitten', 'gaan zitten', 'to sit down', '🪑'],
        ['voorzichtig', 'voorzichtig', 'careful, gentle', '🫶', 'hook'],
      ],
      [
        ['Ik help u met opstaan.', 'I will help you get up.'],
        ['Wilt u even gaan zitten?', 'Would you like to sit down for a moment?'],
        ['Ik pak eerst de tillift.', 'First I will get the hoist.'],
      ],
      [['Kun je mevrouw even uit bed tillen?', 'Can you lift the lady out of bed?'], ['Niet alleen. Ik pak de tillift.', 'Not on my own. I will get the hoist.']],
    ),
  ]),
  unit('horeca', 'In hospitality', 'In de horeca', '🍽️', '#b45309', [
    lesson(
      'kitchen',
      'In the kitchen',
      [
        ['keuken', 'de keuken', 'the kitchen', '🍳'],
        ['snijden', 'snijden', 'to cut', '🔪'],
        ['pan', 'de pan', 'the pan', '🥘'],
        ['koelcel', 'de koelcel', 'the cold store (walk-in fridge)', '🧊'],
        ['allergie', 'de allergie', 'the allergy', '🥜', 'hook'],
        ['datum', 'de datum', 'the date', '📆'],
      ],
      [
        ['Zet het vlees in de koelcel.', 'Put the meat in the cold store.'],
        ['Snijd de uien klein.', 'Cut the onions small.'],
        ['Zitten hier noten in?', 'Are there nuts in this?'],
      ],
      [['Een gast heeft een allergie voor noten.', 'A guest has a nut allergy.'], ['Ik vraag het aan de chef.', 'I will ask the chef.']],
    ),
    lesson(
      'service',
      'Serving guests',
      [
        ['gast', 'de gast', 'the guest', '🧑'],
        ['bestelling', 'de bestelling', 'the order', '📝'],
        ['rekening', 'de rekening', 'the bill', '🧾'],
        ['menu', 'het menu', 'the menu', '📋'],
        ['afruimen', 'afruimen', 'to clear (the table)', '🍽️'],
        ['fooi', 'de fooi', 'the tip (extra money from a guest)', '🪙'],
      ],
      [
        ['Wat wilt u drinken?', 'What would you like to drink?'],
        ['Mag ik de bestelling opnemen?', 'May I take your order?'],
        ['Ik ruim de tafel af.', 'I am clearing the table.'],
      ],
      [['Mogen we de rekening?', 'May we have the bill?'], ['Natuurlijk, ik kom eraan.', 'Of course, I am coming.']],
    ),
    // "Washing up" (l.dishes, 14 November 2026, the owner's request: every sector unit grows to four lessons).
    lesson(
      'dishes',
      'Washing up',
      [
        ['afwas', 'de afwas', 'the washing-up, the dishes', '🧽'],
        ['vaatwasser', 'de vaatwasser', 'the dishwasher', '🫧'],
        ['bord', 'het bord', 'the plate', '🍽️'],
        ['glas', 'het glas', 'the glass', '🥛'],
        ['bestek', 'het bestek', 'the cutlery (knife, fork and spoon)', '🍴'],
        ['afdrogen', 'afdrogen', 'to dry (with a cloth)', '🧻'],
      ],
      [
        ['De vaatwasser is klaar.', 'The dishwasher is finished.'],
        ['Pas op, er is een glas gebroken.', 'Careful, a glass has broken.'],
        ['Er is geen schoon bestek meer.', 'There is no clean cutlery left.'],
      ],
      [['Zijn er nog schone glazen?', 'Are there any clean glasses left?'], ['Ja, ik breng ze meteen.', 'Yes, I will bring them right away.']],
    ),
    lesson(
      'rush',
      'When it is busy',
      [
        ['heet', 'heet', 'hot', '♨️'],
        ['chef', 'de chef', 'the chef (the boss of the kitchen)', '👨‍🍳'],
        ['terras', 'het terras', 'the terrace (tables outside)', '⛱️'],
        ['tafel', 'de tafel', 'the table', '🪑'],
        ['dienblad', 'het dienblad', 'the tray', '🍱'],
        ['wachten', 'wachten', 'to wait', '⏳', 'hook'],
      ],
      [
        ['Heet! Ik kom achter je langs.', 'Hot! I am passing behind you.'],
        ['Tafel zes wacht op het eten.', 'Table six is waiting for the food.'],
        ['Ik breng dit naar het terras.', 'I am taking this to the terrace.'],
      ],
      [['Kun je tafel vier doen?', 'Can you do table four?'], ['Ja, chef. Ik kom eraan.', 'Yes, chef. I am coming.']],
    ),
  ]),
  unit('clean', 'Cleaning', 'Schoonmaken', '🧽', '#0e7490', [
    lesson(
      'cleaning',
      'Cleaning materials',
      [
        ['dweil', 'de dweil', 'the mop', '🧹'],
        ['emmer', 'de emmer', 'the bucket', '🪣'],
        ['schoonmaakmiddel', 'het schoonmaakmiddel', 'the cleaning product', '🧴'],
        ['stofzuiger', 'de stofzuiger', 'the vacuum cleaner', '🌀'],
        ['stoffen', 'stoffen', 'to dust', '🪶'],
        ['prullenbak', 'de prullenbak', 'the bin', '🗑️'],
      ],
      [
        ['Waar staat de emmer?', 'Where is the bucket?'],
        ['Ik ga de gang stofzuigen.', 'I am going to vacuum the hallway.'],
        ['Leeg de prullenbak.', 'Empty the bin.'],
      ],
      [['Ben je klaar met de wc’s?', 'Are you finished with the toilets?'], ['Bijna. Ik moet er nog twee doen.', 'Almost. I still have to do two.']],
    ),
    lesson(
      'cleansafe',
      'Safe cleaning',
      [
        ['glad', 'glad', 'slippery', '⛸️'],
        ['bordje', 'het bordje', 'the sign', '🪧'],
        ['mengen', 'mengen', 'to mix', '🥣'],
        ['damp', 'de damp', 'the fumes', '😶‍🌫️'],
        ['luchten', 'luchten', 'to let fresh air in', '🪟'],
        ['spoelen', 'spoelen', 'to rinse', '🚿'],
      ],
      [
        ['Pas op, glad!', 'Careful, slippery!'],
        ['Zet het bordje neer.', 'Put the sign down.'],
        ['Meng nooit schoonmaakmiddelen.', 'Never mix cleaning products.'],
      ],
      [['Mag ik hier lopen?', 'May I walk here?'], ['Pas op, de vloer is nog glad.', 'Careful, the floor is still slippery.']],
    ),
    // "Your round" (l.rounds, 14 November 2026, the owner's request: every sector unit grows to four lessons).
    lesson(
      'rounds',
      'Your round',
      [
        ['kantoor', 'het kantoor', 'the office', '🏢'],
        ['verdieping', 'de verdieping', 'the floor (the 1st or 2nd floor of a building)', '🔢'],
        ['gang', 'de gang', 'the hallway, the corridor', '🚪'],
        ['toiletpapier', 'het toiletpapier', 'the toilet paper', '🧻'],
        ['zeep', 'de zeep', 'the soap', '🧼'],
        ['bijvullen', 'bijvullen', 'to refill, to top up', '➕'],
      ],
      [
        ['Ik begin op de tweede verdieping.', 'I start on the second floor.'],
        ['Het toiletpapier is op.', 'The toilet paper has run out.'],
        ['Ik vul de zeep bij.', 'I am refilling the soap.'],
      ],
      [['Heb je kantoor drie al gedaan?', 'Have you done office three yet?'], ['Nee, daar werkt nog iemand.', 'No, someone is still working there.']],
    ),
    lesson(
      'colours',
      'Colours and cloths',
      [
        ['doek', 'de doek', 'the cloth', '🧣'],
        ['spons', 'de spons', 'the sponge', '🧽'],
        ['rood', 'rood', 'red', '🟥'],
        ['blauw', 'blauw', 'blue', '🟦'],
        ['geel', 'geel', 'yellow', '🟨'],
        ['groen', 'groen', 'green', '🟩'],
      ],
      [
        ['De rode doek is voor de wc.', 'The red cloth is for the toilet.'],
        ['Pak een schone doek.', 'Take a clean cloth.'],
        ['Welke kleur gebruik ik hier?', 'Which colour do I use here?'],
      ],
      [['Mag ik deze doek voor het bureau gebruiken?', 'May I use this cloth for the desk?'], ['Nee, de rode is alleen voor de wc.', 'No, the red one is only for the toilet.']],
    ),
  ]),
];

// ---- Tiles, plaster and paint (the owner's request, 20 November 2026) ----
// The second own unit of the sector Bouw (src/content/sectors.ts): the finishing work after the
// building site of "Op de bouw". In the path of a learner who chose Bouw it comes right after "Op
// de bouw"; in every other course it is appended at the very end (workUnits below), so no
// existing course changes. Its lessons stand in their own list, in course order, each with its tip
// in src/content/workTips.ts (afbouwTips).
// Already words of other lessons, used here in a sentence or the chat only: "de emmer"
// (l.cleaning), "de deur" and "de muur" (u.sounds), "snijden" and "wachten". The drawings:
// src/pictures/group53.tsx (l.tiletools), group54.tsx (l.tiling), group55.tsx (l.plaster),
// group56.tsx (l.paint) and group57.tsx (l.prep).

const afbouwLessons: Lesson[] = [
  lesson(
    'tiletools',
    'The tiler’s tools',
    [
      ['lijmkam', 'de lijmkam', 'the notched trowel (spreads tile glue in ridges)', '🪮'],
      ['troffel', 'de troffel', 'the trowel', '🧱'],
      ['tegelsnijder', 'de tegelsnijder', 'the tile cutter', '✂️'],
      ['nijptang', 'de nijptang', 'the pincers (to nip small bits off a tile)', '🗜️'],
      ['mixer', 'de mixer', 'the paddle mixer (stirs glue or plaster in a bucket)', '🌀'],
      ['duimstok', 'de duimstok', 'the folding ruler', '📏'],
    ],
    [
      ['Geef me de lijmkam even.', 'Give me the notched trowel for a moment.', ['Geef me even de lijmkam.']],
      ['Ik snijd de tegel met de tegelsnijder.', 'I cut the tile with the tile cutter.'],
      ['Meet eerst met de duimstok.', 'Measure with the folding ruler first.'],
    ],
    [['Waar is de mixer?', 'Where is the mixer?'], ['De mixer staat bij de emmer, naast de deur.', 'The mixer is by the bucket, next to the door.']],
  ),
  lesson(
    'tiling',
    'Tiles, glue and the centre line',
    [
      ['tegel', 'de tegel', 'the tile', '🔲'],
      ['tegellijm', 'de tegellijm', 'the tile glue', '🪣'],
      ['tegelkruisje', 'het tegelkruisje', 'the tile spacer (a small cross between the tiles)', '➕'],
      ['hartlijn', 'de hartlijn', 'the centre line (you start tiling from it)', '↕️'],
      ['tegelplaat', 'de tegelplaat', 'the tiling board (a board to practise setting tiles)', '🟦'],
      ['potlood', 'het potlood', 'the pencil', '✏️'],
    ],
    [
      ['De tegellijm is nog nat.', 'The tile glue is still wet.'],
      ['Zet een tegelkruisje tussen de tegels.', 'Put a tile spacer between the tiles.'],
      ['Teken eerst de hartlijn met het potlood.', 'First draw the centre line with the pencil.'],
    ],
    [['Waar begin ik met de tegels?', 'Where do I start with the tiles?'], ['Je begint in het midden, op de hartlijn.', 'You start in the middle, on the centre line.']],
  ),
  lesson(
    'plaster',
    'Plastering',
    [
      ['stucspaan', 'de stucspaan', 'the plastering trowel (a flat steel float to smooth plaster)', '🔳'],
      ['oplegspaan', 'de oplegspaan', 'the hawk (a flat board you hold the plaster on)', '🟫'],
      ['spackmes', 'het spackmes', 'the filling knife (a wide flat knife)', '🔪'],
      ['rei', 'de rei', 'the straightedge (a long straight bar to level plaster)', '📐'],
      ['sponsspaan', 'de sponsspaan', 'the sponge float', '🧽'],
      ['hoekprofiel', 'het hoekprofiel', 'the corner bead (a metal strip for a straight corner)', '📎'],
    ],
    [
      ['Zet eerst het hoekprofiel op de hoek.', 'First put the corner bead on the corner.'],
      ['Maak de muur glad met de stucspaan.', 'Make the wall smooth with the plastering trowel.'],
      ['Trek de rei over de muur.', 'Pull the straightedge over the wall.'],
    ],
    [['Is de muur al droog?', 'Is the wall dry yet?'], ['Nee, wacht nog een dag.', 'No, wait another day.']],
  ),
  lesson(
    'paint',
    'Painting',
    [
      ['verf', 'de verf', 'the paint', '🎨'],
      ['kwast', 'de kwast', 'the paintbrush (a wide brush)', '🖌️'],
      ['penseel', 'het penseel', 'the small brush (for corners and edges)', '🖍️'],
      ['roerstok', 'de roerstok', 'the stirring stick', '🥢'],
      ['tape', 'de tape', 'the masking tape', '🩹'],
      ['strijkvaatje', 'het strijkvaatje', 'the paint kettle (a small pot you hold while painting)', '🫙'],
    ],
    [
      ['Roer de verf eerst goed om.', 'Stir the paint well first.'],
      ['Plak de rand af met tape.', 'Mask the edge with tape.'],
      ['Doe een beetje verf in het strijkvaatje.', 'Put a little paint in the paint kettle.'],
    ],
    [['Welke kwast pak ik?', 'Which brush do I take?'], ['Pak de brede kwast voor de muur en het penseel voor de hoekjes.', 'Take the wide brush for the wall and the small brush for the corners.']],
  ),
  // "het plamuurmes" and "het spackmes" (l.plaster) are nearly the same tool: the same emoji, so a
  // picture choice never offers the two side by side.
  lesson(
    'prep',
    'Getting ready to paint',
    [
      ['plamuurmes', 'het plamuurmes', 'the putty knife (to fill holes)', '🔪'],
      ['schuurpapier', 'het schuurpapier', 'the sandpaper', '🧻'],
      ['verfkrabber', 'de verfkrabber', 'the paint scraper', '🪒'],
      ['stoffertje', 'het stoffertje', 'the small brush (to sweep dust)', '🧹'],
      ['schuren', 'schuren', 'to sand', '🤚'],
      ['afplakken', 'afplakken', 'to mask off (cover an edge with tape)', '🪟'],
    ],
    [
      ['Krab eerst de oude verf eraf.', 'First scrape off the old paint.'],
      ['Schuur het hout glad.', 'Sand the wood smooth.'],
      ['Veeg het stof weg met het stoffertje.', 'Sweep the dust away with the small brush.'],
    ],
    [['Mag ik al verven?', 'May I paint already?'], ['Nee, je moet eerst schuren en het gat dichtmaken.', 'No, you must first sand and fill the hole.']],
  ),
];

const afbouwUnit = unit('afbouw', 'Tiles, plaster and paint', 'Tegels, stuc en verf', '🖌️', '#0f6e8c', afbouwLessons);

// ---- Bricks, wood and fixing (the owner's request, 20 November 2026) ----
// The third own unit of the sector Bouw (src/content/sectors.ts): bricklaying, wood and fixing
// things. In the path of a learner who chose Bouw it comes right after "Tegels, stuc en verf"; in
// every other course it is appended at the very end (workUnits below), so no existing course
// changes. The drawings: src/pictures/group58.tsx to group63.tsx. Two screwdrivers (l.screw,
// l.fix) and the hand brushes (de handveger, het stoffertje of l.prep) share an emoji on purpose:
// they look alike, so a picture choice never offers them side by side.

const ruwbouwUnit = unit('ruwbouw', 'Bricks, wood and fixing', 'Metselen, hout en vastmaken', '🧱', '#a4452c', [
  lesson(
    'brick',
    'Bricklaying',
    [
      ['speciekuip', 'de speciekuip', 'the mortar tub', '🛁'],
      ['metseltroffel', 'de metseltroffel', 'the brick trowel', '🥄'],
      ['baksteen', 'de baksteen', 'the brick', '🧱'],
      ['cement', 'het cement', 'the cement', '🪨'],
      ['voegijzer', 'het voegijzer', 'the jointer (to smooth the joints between bricks)', '〰️'],
      ['handveger', 'de handveger', 'the hand brush', '🧹'],
    ],
    [
      ['Er zit nog cement in de speciekuip.', 'There is still cement in the mortar tub.'],
      ['Maak de voeg glad met het voegijzer.', 'Make the joint smooth with the jointer.'],
      ['Veeg de muur schoon met de handveger.', 'Brush the wall clean with the hand brush.'],
    ],
    [['Hoeveel bakstenen heb je nog?', 'How many bricks do you have left?'], ['Ik heb nog één pallet. Dat is genoeg voor vandaag.', 'I have one more pallet. That is enough for today.']],
  ),
  lesson(
    'wall',
    'A straight wall',
    [
      ['metseltouw', 'het metseltouw', 'the brick line (a string for a straight row)', '🧵'],
      ['klos', 'de klos', 'the line block (holds the string at the corner)', '🪵'],
      ['lagenmaatlat', 'de lagenmaatlat', 'the gauge rod (shows the height of each row)', '📏'],
      ['profiel', 'het profiel', 'the corner profile (a straight post at the end of the wall)', '🪧'],
      ['kop', 'de kop', 'the header (the short end of a brick)', '◾'],
      ['strek', 'de strek', 'the stretcher (the long side of a brick)', '↔️'],
    ],
    [
      ['Span het metseltouw strak.', 'Pull the brick line tight.'],
      ['Het profiel moet recht staan.', 'The corner profile must stand straight.'],
      ['Leg de steen met de strek naar buiten.', 'Lay the brick with the long side facing out.'],
    ],
    [['Hoe hoog moet deze laag?', 'How high must this row be?'], ['Kijk op de lagenmaatlat.', 'Look at the gauge rod.']],
  ),
  lesson(
    'wood',
    'Working with wood',
    [
      ['handzaag', 'de handzaag', 'the handsaw', '🪚'],
      ['kapzaag', 'de kapzaag', 'the tenon saw (a small saw with a stiff back)', '🗡️'],
      ['houtbeitel', 'de houtbeitel', 'the wood chisel', '🪓'],
      ['handschaaf', 'de handschaaf', 'the hand plane', '🧈'],
      ['timmermanshamer', 'de timmermanshamer', 'the carpenter’s hammer', '🔨'],
      ['houtenhamer', 'de houten hamer', 'the mallet (a wooden hammer)', '🥁'],
    ],
    [
      ['Zaag de plank op maat.', 'Saw the plank to size.'],
      ['Schaaf de rand glad.', 'Plane the edge smooth.'],
      ['Sla met de houten hamer op de beitel.', 'Hit the chisel with the mallet.'],
    ],
    [['Welke zaag moet ik hebben?', 'Which saw do I need?'], ['Je hebt de kapzaag nodig voor dit kleine stuk.', 'You need the tenon saw for this small piece.']],
  ),
  lesson(
    'square',
    'Marking out',
    [
      ['winkelhaak', 'de winkelhaak', 'the try square (shows a right angle)', '📐'],
      ['verstekhaak', 'de verstekhaak', 'the mitre square (45 degrees)', '↘️'],
      ['zwaaihaak', 'de zwaaihaak', 'the sliding bevel (you set the angle yourself)', '🔄'],
      ['kruishout', 'het kruishout', 'the marking gauge (draws a line along the edge)', '🎚️'],
      ['passer', 'de passer', 'the compasses (draw a circle)', '⭕'],
      ['aftekenen', 'aftekenen', 'to mark out (draw where you will cut)', '✏️'],
    ],
    [
      ['Teken de lijn af met de winkelhaak.', 'Mark the line with the try square.'],
      ['Zet de zwaaihaak op de goede hoek.', 'Set the sliding bevel to the right angle.'],
      ['Teken een cirkel met de passer.', 'Draw a circle with the compasses.'],
    ],
    [['Is de hoek recht?', 'Is the angle square?'], ['Ja, de winkelhaak past precies.', 'Yes, the try square fits exactly.']],
  ),
  lesson(
    'screw',
    'Drills and screws',
    [
      ['accuboor', 'de accuboor', 'the cordless drill', '🔋'],
      ['boormachine', 'de boormachine', 'the power drill (with a cable)', '🔌'],
      ['bitje', 'het bitje', 'the screwdriver bit', '✴️'],
      ['plug', 'de plug', 'the wall plug', '🧷'],
      ['schroevendraaier', 'de schroevendraaier', 'the screwdriver', '🪛'],
      ['spijker', 'de spijker', 'the nail', '📌'],
    ],
    [
      ['Boor een gat en doe er een plug in.', 'Drill a hole and put a wall plug in it.'],
      ['Welk bitje hoort bij deze schroef?', 'Which bit goes with this screw?'],
      ['Sla de spijker in het hout.', 'Hammer the nail into the wood.'],
    ],
    [['Waar is de accuboor?', 'Where is the cordless drill?'], ['Aan de lader, hij is bijna vol.', 'On the charger, it is almost full.']],
  ),
  lesson(
    'fix',
    'Fixing things',
    [
      ['bevestigen', 'bevestigen', 'to fix (attach something firmly to a wall)', '🖼️'],
      ['vastzetten', 'vastzetten', 'to tighten (turn until it is tight)', '🔩'],
      ['lijmen', 'lijmen', 'to glue', '🧴'],
      ['inbussleutel', 'de inbussleutel', 'the Allen key (hex key)', '🗝️'],
      ['kruisschroevendraaier', 'de kruisschroevendraaier', 'the Phillips screwdriver (cross tip)', '🪛'],
      ['platteschroevendraaier', 'de platte schroevendraaier', 'the flat screwdriver', '➖'],
    ],
    [
      ['Bevestig de plank aan de muur.', 'Fix the shelf to the wall.'],
      ['Zet de bout vast met de inbussleutel.', 'Tighten the bolt with the Allen key.'],
      ['Pak de platte schroevendraaier, niet de kruis.', 'Take the flat screwdriver, not the cross one.'],
    ],
    [['Hoe maak ik deze plank vast?', 'How do I fix this shelf?'], ['Je maakt hem vast met twee pluggen en twee schroeven.', 'You fix it with two wall plugs and two screws.']],
  ),
]);

// ---- Machines and tools (the owner's request, 21 November 2026) ----
// The second own unit of the sector Productie (src/content/sectors.ts): working at the machine,
// checking the products, packing and small maintenance. In the path of a learner who chose
// Productie it comes right after "In de productie"; in every other course it is appended at the
// very end (workUnits below), so no existing course changes. Already words of other lessons, used
// here in a sentence or the chat only: "de machine", "de storing", "inpakken", "het product",
// "beschadigd", "het etiket" and "de lijst" (u.factory), "de doos" (l.things), "de dienst"
// (l.shift) and "de olie". The drawings: src/pictures/groupMaken.tsx (one file per word in
// src/pictures/maken). The snap-off knife shares the emoji of "het mes" (l.food) on purpose: they
// look alike, so a picture choice never offers them side by side.

const machinesUnit = unit('machines', 'Machines and tools', 'Machines en gereedschap', '🎛️', '#3f6e8c', [
  lesson(
    'atmachine',
    'At the machine',
    [
      ['bedieningspaneel', 'het bedieningspaneel', 'the control panel (the buttons and screen of a machine)', '🎛️'],
      ['startknop', 'de startknop', 'the start button (green)', '🟢'],
      ['hendel', 'de hendel', 'the lever', '🕹️'],
      ['afscherming', 'de afscherming', 'the machine guard (a cover over the moving parts)', '🛡️'],
      ['sensor', 'de sensor', 'the sensor (it sees if something is there)', '📡'],
      ['signaallamp', 'de signaallamp', 'the signal light (coloured lights on top of a machine)', '🚨'],
    ],
    [
      ['Druk op de groene startknop.', 'Press the green start button.'],
      ['De signaallamp is rood. Er is een storing.', 'The signal light is red. There is a fault.'],
      ['Haal de afscherming nooit weg.', 'Never take the machine guard away.'],
    ],
    [['Waarom stopt de machine steeds?', 'Why does the machine keep stopping?'], ['De sensor ziet de doos niet goed.', 'The sensor does not see the box well.']],
  ),
  lesson(
    'inspect',
    'Measuring and checking',
    [
      ['weegschaal', 'de weegschaal', 'the scales', '⚖️'],
      ['meetklok', 'de meetklok', 'the dial gauge (measures very small differences)', '⏱️'],
      ['loep', 'de loep', 'the magnifying glass', '🔍'],
      ['monster', 'het monster', 'the sample (one product you take out to check)', '🫙'],
      ['afkeurbak', 'de afkeurbak', 'the reject bin (for products that are not good)', '🗑️'],
      ['teller', 'de teller', 'the counter (it counts the products)', '🔢'],
    ],
    [
      ['Leg het product op de weegschaal.', 'Put the product on the scales.'],
      ['Dit product is beschadigd. Het gaat in de afkeurbak.', 'This product is damaged. It goes in the reject bin.'],
      ['Ik kijk met de loep naar het etiket.', 'I look at the label with the magnifying glass.'],
    ],
    [['Hoe vaak neem ik een monster?', 'How often do I take a sample?'], ['Elk uur één. Schrijf het op de lijst.', 'One every hour. Write it on the list.']],
  ),
  lesson(
    'packing',
    'Packing',
    [
      ['verpakking', 'de verpakking', 'the packaging', '🎁'],
      ['krimpfolie', 'de krimpfolie', 'the shrink wrap (plastic film that gets tight with heat)', '🌯'],
      ['sealmachine', 'de sealmachine', 'the sealing machine (closes a pack with heat)', '♨️'],
      ['vulmateriaal', 'het vulmateriaal', 'the filling material (air cushions or paper in a box)', '☁️'],
      ['afbreekmes', 'het afbreekmes', 'the snap-off knife', '🔪'],
      ['tapepistool', 'het tapepistool', 'the tape gun', '🎞️'],
    ],
    [
      ['Doe vulmateriaal in de doos.', 'Put filling material in the box.'],
      ['Sluit de doos met het tapepistool.', 'Close the box with the tape gun.'],
      ['De sealmachine is heet. Pas op!', 'The sealing machine is hot. Watch out!'],
    ],
    [['Hoeveel producten gaan er in een doos?', 'How many products go in a box?'], ['Twaalf. Dat staat op de lijst.', 'Twelve. It says so on the list.']],
  ),
  lesson(
    'upkeep',
    'Maintenance',
    [
      ['persluchtpistool', 'het persluchtpistool', 'the air blow gun', '💨'],
      ['steeksleutel', 'de steeksleutel', 'the open-end spanner', '🔧'],
      ['oliekannetje', 'het oliekannetje', 'the oil can', '🛢️'],
      ['smeerpistool', 'het smeerpistool', 'the grease gun', '🧈'],
      ['lekbak', 'de lekbak', 'the drip tray (it catches leaking oil)', '💧'],
      ['poetsdoek', 'de poetsdoek', 'the cleaning rag', '🧣'],
    ],
    [
      ['Er lekt olie. Zet de lekbak eronder.', 'Oil is leaking. Put the drip tray under it.'],
      ['Veeg de olie weg met een poetsdoek.', 'Wipe the oil away with a cleaning rag.'],
      ['Richt het persluchtpistool nooit op iemand.', 'Never point the air blow gun at someone.'],
    ],
    [['Wanneer smeren we de machine?', 'When do we grease the machine?'], ['We smeren de machine elke maandag, voor de eerste dienst.', 'We grease the machine every Monday, before the first shift.']],
  ),
]);

// ---- Electrics, pipes and metal (the owner's request, 21 November 2026) ----
// The second own unit of the sector Techniek (src/content/sectors.ts): wiring, measuring and
// working safely on power, pipes and water, and metalwork. In the path of a learner who chose
// Techniek it comes right after "In de werkplaats"; in every other course it is appended at the
// very end (workUnits below), so no existing course changes. Already words of other lessons, used
// here in a sentence or the chat only: "de kabel", "de stroom" and "de elektricien" (l.power),
// "de boor" and "lekken". The drawings: src/pictures/groupTechniek.tsx (one file per word in
// src/pictures/techniek).

const installUnit = unit('install', 'Electrics, pipes and metal', 'Elektra, leidingen en metaal', '⚡', '#5b4a9e', [
  lesson(
    'wiring',
    'Wiring',
    [
      ['draad', 'de draad', 'the wire (one wire, inside a cable)', '🧶'],
      ['stopcontact', 'het stopcontact', 'the socket (in the wall)', '🔌'],
      ['schakelaar', 'de schakelaar', 'the switch (for the light)', '💡'],
      ['lasklem', 'de lasklem', 'the lever connector (joins wires)', '🟧'],
      ['striptang', 'de striptang', 'the wire stripper', '✂️'],
      ['kabelgoot', 'de kabelgoot', 'the cable duct (a channel for cables)', '🗄️'],
    ],
    [
      ['Strip de draad een centimeter.', 'Strip one centimetre off the wire.'],
      ['Zet de draden vast in de lasklem.', 'Fix the wires in the lever connector.'],
      ['De kabels gaan in de kabelgoot.', 'The cables go in the cable duct.'],
    ],
    [['Welke draad gaat waar?', 'Which wire goes where?'], ['Bruin gaat bij bruin en blauw gaat bij blauw.', 'Brown goes to brown and blue goes to blue.']],
  ),
  lesson(
    'testing',
    'Measuring and working safely',
    [
      ['multimeter', 'de multimeter', 'the multimeter (it measures voltage and current)', '📟'],
      ['spanningzoeker', 'de spanningzoeker', 'the voltage tester (a screwdriver with a small lamp)', '🖊️'],
      ['meterkast', 'de meterkast', 'the fuse box', '🗃️'],
      ['zekering', 'de zekering', 'the circuit breaker (it switches off the power when something is wrong)', '🔘'],
      ['hangslot', 'het hangslot', 'the padlock', '🔒'],
      ['aardedraad', 'de aardedraad', 'the earth wire (green and yellow)', '🟩'],
    ],
    [
      ['De zekering is eruit.', 'The circuit breaker has tripped.'],
      ['Doe een hangslot op de schakelaar.', 'Put a padlock on the switch.'],
      ['Meet eerst met de multimeter.', 'First measure with the multimeter.'],
    ],
    [['Mag ik de meterkast openmaken?', 'May I open the fuse box?'], ['Nee, dat doet de elektricien.', 'No, the electrician does that.']],
  ),
  lesson(
    'pipes',
    'Pipes and water',
    [
      ['buis', 'de buis', 'the pipe', '➖'],
      ['koppeling', 'de koppeling', 'the fitting (it joins two pipes)', '🔗'],
      ['pijpsnijder', 'de pijpsnijder', 'the pipe cutter', '⭕'],
      ['waterpomptang', 'de waterpomptang', 'the slip-joint pliers', '🦀'],
      ['afsluiter', 'de afsluiter', 'the stopcock (it shuts off the water)', '🚰'],
      ['teflontape', 'de teflontape', 'the thread tape (white tape for the thread of a pipe)', '⚪'],
    ],
    [
      ['Draai de afsluiter dicht.', 'Close the stopcock.'],
      ['Snijd de buis met de pijpsnijder.', 'Cut the pipe with the pipe cutter.'],
      ['Wikkel teflontape om de schroefdraad.', 'Wrap thread tape around the thread.'],
    ],
    [['Lekt de koppeling nog?', 'Is the fitting still leaking?'], ['Een beetje. Ik draai hem nog wat vaster.', 'A little. I will tighten it a bit more.']],
  ),
  lesson(
    'metalwork',
    'Working metal',
    [
      ['bankschroef', 'de bankschroef', 'the vice (it holds a part tight on the workbench)', '🗜️'],
      ['vijl', 'de vijl', 'the file (to make metal smooth by hand)', '🪒'],
      ['ijzerzaag', 'de ijzerzaag', 'the hacksaw (a saw for metal)', '🪚'],
      ['kolomboormachine', 'de kolomboormachine', 'the pillar drill (a big drill on a stand)', '🛠️'],
      ['draadtap', 'de draadtap', 'the tap (it cuts a thread in a hole)', '🔩'],
      ['braam', 'de braam', 'the burr (a sharp edge after cutting metal)', '⚠️'],
    ],
    [
      ['Zet het metaal vast in de bankschroef.', 'Clamp the metal in the vice.'],
      ['Vijl de braam eraf.', 'File the burr off.'],
      ['Houd je handen weg van de boor.', 'Keep your hands away from the drill.'],
    ],
    [['Waarom is de rand zo scherp?', 'Why is the edge so sharp?'], ['Er zit nog een braam aan.', 'There is still a burr on it.']],
  ),
]);

// ---- Assembly (the owner's request, 21 November 2026) ----
// The third own unit of the sector Productie (src/content/sectors.ts): assembly work in the
// manufacturing industry: the line, fastening, lifting heavy parts and the final check. In the
// path of a learner who chose Productie it comes right after "Machines en gereedschap"; in every
// other course it is appended at the very end (workUnits below), so no existing course changes.
// Already words of other lessons, used here in a sentence or the chat only: "het onderdeel", "de
// bout", "het product", "de last" and "de lijst". The drawings: src/pictures/groupMontage.tsx (one
// file per word in src/pictures/montage).

const montageUnit = unit('montage', 'Assembly', 'Assemblage en montage', '🔧', '#2f7d6d', [
  lesson(
    'assembly',
    'At the assembly line',
    [
      ['werkinstructie', 'de werkinstructie', 'the work instruction (a sheet with the steps)', '🗒️'],
      ['onderdelenbak', 'de onderdelenbak', 'the parts bin', '🧺'],
      ['mal', 'de mal', 'the jig (it holds the part in the right place)', '⬛'],
      ['rolbaan', 'de rolbaan', 'the roller conveyor', '🛼'],
      ['montagetafel', 'de montagetafel', 'the assembly bench', '🪑'],
      ['voetpedaal', 'het voetpedaal', 'the foot pedal (a switch you press with your foot)', '🦶'],
    ],
    [
      ['Lees eerst de werkinstructie.', 'Read the work instruction first.'],
      ['De onderdelenbak is bijna leeg.', 'The parts bin is almost empty.'],
      ['Leg het onderdeel in de mal.', 'Put the part in the jig.'],
    ],
    [['Welke stap komt nu?', 'Which step comes now?'], ['Stap vier. Kijk op de werkinstructie.', 'Step four. Look at the work instruction.']],
  ),
  lesson(
    'fastening',
    'Fastening',
    [
      ['schroefmachine', 'de schroefmachine', 'the power screwdriver (it hangs above the line)', '🪛'],
      ['momentsleutel', 'de momentsleutel', 'the torque wrench (it clicks when the bolt is tight enough)', '🔧'],
      ['tiewrap', 'de tie-wrap', 'the cable tie', '🎗️'],
      ['sluitring', 'de sluitring', 'the washer', '🍩'],
      ['klinknagel', 'de klinknagel', 'the rivet', '📍'],
      ['popnageltang', 'de popnageltang', 'the rivet gun', '🗜️'],
    ],
    [
      ['Draai de bout vast met de momentsleutel.', 'Tighten the bolt with the torque wrench.'],
      ['Vergeet de sluitring niet.', 'Do not forget the washer.'],
      ['Bind de kabels samen met een tie-wrap.', 'Tie the cables together with a cable tie.'],
    ],
    [['Hoe vast moet deze bout?', 'How tight must this bolt be?'], ['Tot de momentsleutel klikt.', 'Until the torque wrench clicks.']],
  ),
  lesson(
    'handling',
    'Lifting and moving',
    [
      ['takel', 'de takel', 'the hoist (it lifts heavy parts with a chain)', '⛓️'],
      ['hijshaak', 'de hijshaak', 'the lifting hook', '🪝'],
      ['tilhulp', 'de tilhulp', 'the lifting aid (it holds a part with suction)', '🫳'],
      ['onderdelenkar', 'de onderdelenkar', 'the parts trolley', '🛒'],
      ['draaitafel', 'de draaitafel', 'the turntable (you turn the part, not yourself)', '💿'],
      ['rolcontainer', 'de rolcontainer', 'the roll cage (a tall cage on wheels)', '🗳️'],
    ],
    [
      ['Til dit niet alleen. Gebruik de takel.', 'Do not lift this alone. Use the hoist.'],
      ['Is de hijshaak goed dicht?', 'Is the lifting hook closed properly?'],
      ['Duw de onderdelenkar, trek hem niet.', 'Push the parts trolley, do not pull it.'],
    ],
    [['Mag ik onder de takel staan?', 'May I stand under the hoist?'], ['Nee, je mag nooit onder een hangende last staan.', 'No, you must never stand under a hanging load.']],
  ),
  lesson(
    'finalcheck',
    'The final check',
    [
      ['typeplaatje', 'het typeplaatje', 'the rating plate (a small metal plate with the type and number)', '🪪'],
      ['stempel', 'de stempel', 'the stamp', '🔖'],
      ['testbank', 'de testbank', 'the test bench', '🧪'],
      ['goedkeursticker', 'de goedkeursticker', 'the OK sticker (a green sticker: the product is good)', '☑️'],
      ['kras', 'de kras', 'the scratch', '〽️'],
      ['barst', 'de barst', 'the crack', '💥'],
    ],
    [
      ['Het typeplaatje zit scheef.', 'The rating plate is crooked.'],
      ['Er zit een kras op dit product.', 'There is a scratch on this product.'],
      ['Zonder goedkeursticker gaat het niet weg.', 'Without the OK sticker it does not leave.'],
    ],
    [['Is dit product goed?', 'Is this product good?'], ['Nee, er zit een barst in.', 'No, there is a crack in it.']],
  ),
]);

// ---- Growing, sorting and the greenhouse (the owner's request, 22 November 2026) ----
// The second own unit of the sector Tuinbouw (src/content/sectors.ts): sowing and cuttings,
// sorting and packing, the greenhouse and its climate, and pests and working clean. In the path of
// a learner who chose Tuinbouw it comes right after "In de kas"; in every other course it is
// appended at the very end (workUnits below), so no existing course changes. Already words of
// other lessons, used here in a sentence or the chat only: "de krat", "de rij", "het blad", "de
// tomaat" (u.kas) and "beschadigd". The drawings: src/pictures/groupKweek.tsx.

const kweekUnit = unit('kweek', 'Growing, sorting and the greenhouse', 'Kweken, sorteren en de kas', '🌱', '#4a7c2a', [
  lesson(
    'sowing',
    'Sowing and cuttings',
    [
      ['zaad', 'het zaad', 'the seeds', '🫘'],
      ['zaaibak', 'de zaaibak', 'the seed tray', '🌱'],
      ['stek', 'de stek', 'the cutting (a piece of a plant that grows new roots)', '🌿'],
      ['potgrond', 'de potgrond', 'the potting soil', '🟤'],
      ['kweekpot', 'de kweekpot', 'the growing pot', '🪴'],
      ['gieter', 'de gieter', 'the watering can', '🚿'],
    ],
    [
      ['Leg twee zaadjes in elk vakje.', 'Put two seeds in each cell.'],
      ['Zet de stek in de potgrond.', 'Put the cutting in the potting soil.'],
      ['Geef de jonge planten een beetje water.', 'Give the young plants a little water.'],
    ],
    [['Hoe diep moet het zaad?', 'How deep must the seed go?'], ['Het zaad moet een halve centimeter diep, niet dieper.', 'The seed must go half a centimetre deep, not deeper.']],
  ),
  lesson(
    'sorting',
    'Sorting and packing',
    [
      ['tros', 'de tros', 'the truss (a bunch of tomatoes on one stem)', '🍅'],
      ['bakje', 'het bakje', 'the punnet (a small box for fruit)', '🥡'],
      ['sorteermachine', 'de sorteermachine', 'the sorting machine', '🔀'],
      ['etiketpistool', 'het etiketpistool', 'the label gun', '🏷️'],
      ['kleurenkaart', 'de kleurenkaart', 'the colour chart (it shows how ripe the fruit must be)', '🌈'],
      ['tomatenschaar', 'de tomatenschaar', 'the harvest scissors', '✂️'],
    ],
    [
      ['Leg de trossen voorzichtig in de krat.', 'Put the trusses carefully in the crate.'],
      ['Deze tomaat is te rijp. Hij gaat apart.', 'This tomato is too ripe. It goes aside.'],
      ['Kijk op de kleurenkaart.', 'Look at the colour chart.'],
    ],
    [['Is deze tomaat rijp genoeg?', 'Is this tomato ripe enough?'], ['Nee, nog te groen. Laat hem hangen.', 'No, still too green. Leave it on the plant.']],
  ),
  lesson(
    'greenhouse',
    'The greenhouse and its climate',
    [
      ['buisrailkar', 'de buisrailkar', 'the pipe-rail trolley (it rides on the heating pipes)', '🛤️'],
      ['druppelaar', 'de druppelaar', 'the dripper (it gives water drop by drop)', '💧'],
      ['luchtraam', 'het luchtraam', 'the roof vent (a window in the roof)', '🪟'],
      ['kasscherm', 'het kasscherm', 'the greenhouse screen (a cloth under the roof)', '⛱️'],
      ['ventilator', 'de ventilator', 'the fan', '🌀'],
      ['thermometer', 'de thermometer', 'the thermometer', '🌡️'],
    ],
    [
      ['Rijd de buisrailkar naar het eind van de rij.', 'Ride the pipe-rail trolley to the end of the row.'],
      ['De druppelaar zit los.', 'The dripper is loose.'],
      ['Het is warm. De luchtramen gaan open.', 'It is warm. The roof vents are opening.'],
    ],
    [['Waarom is het zo warm in de kas?', 'Why is it so warm in the greenhouse?'], ['Het scherm is dicht, en de ramen ook.', 'The screen is closed, and the vents too.']],
  ),
  lesson(
    'pests',
    'Pests and working clean',
    [
      ['luis', 'de luis', 'the aphid (a small green insect on plants)', '🦗'],
      ['vangplaat', 'de vangplaat', 'the sticky trap (a yellow card that catches insects)', '🟨'],
      ['rups', 'de rups', 'the caterpillar', '🐛'],
      ['sluipwesp', 'de sluipwesp', 'the parasitic wasp (a small wasp that kills pests)', '🐝'],
      ['schimmel', 'de schimmel', 'the mould', '🍄'],
      ['ontsmettingsmat', 'de ontsmettingsmat', 'the disinfection mat (you step on it at the door)', '🧼'],
    ],
    [
      ['Er zitten luizen op dit blad.', 'There are aphids on this leaf.'],
      ['Hang de vangplaat boven de planten.', 'Hang the sticky trap above the plants.'],
      ['Loop over de ontsmettingsmat.', 'Walk over the disinfection mat.'],
    ],
    [['Mag ik deze wesp doodmaken?', 'May I kill this wasp?'], ['Nee, dat is een sluipwesp. Die helpt ons.', 'No, that is a parasitic wasp. It helps us.']],
  ),
]);

// ---- Tyres, oil and brakes (the owner's request, 22 November 2026) ----
// The second own unit of the sector Garage (src/content/sectors.ts): changing tyres, changing the
// oil, brakes and lights, and reading faults with the job card. In the path of a learner who chose
// Garage it comes right after "In de garage"; in every other course it is appended at the very end
// (workUnits below), so no existing course changes. Already words of other lessons, used here in a
// sentence or the chat only: "de band", "de olie", "de motor", "de stoel" (u.garage) and "de rem".
// The drawings: src/pictures/groupAutoservice.tsx.

const carserviceUnit = unit('carservice', 'Tyres, oil and brakes', 'Banden, olie en remmen', '🛞', '#8a3b2e', [
  lesson(
    'tyres',
    'Changing tyres',
    [
      ['wielbout', 'de wielbout', 'the wheel bolt', '🔩'],
      ['slagmoersleutel', 'de slagmoersleutel', 'the impact wrench', '🔧'],
      ['bandenspanningsmeter', 'de bandenspanningsmeter', 'the tyre pressure gauge', '⏲️'],
      ['bandenprofiel', 'het bandenprofiel', 'the tyre tread (the grooves in the tyre)', '〰️'],
      ['velg', 'de velg', 'the wheel rim', '⭕'],
      ['bandenwisselaar', 'de bandenwisselaar', 'the tyre changer (a machine to take a tyre off the rim)', '⚙️'],
    ],
    [
      ['Draai de wielbouten kruislings vast.', 'Tighten the wheel bolts crosswise.'],
      ['Het bandenprofiel is te laag.', 'The tyre tread is too low.'],
      ['Meet de druk met de bandenspanningsmeter.', 'Measure the pressure with the tyre pressure gauge.'],
    ],
    [['Moeten deze banden eraf?', 'Must these tyres come off?'], ['Ja, het profiel is bijna weg.', 'Yes, the tread is almost gone.']],
  ),
  lesson(
    'oilchange',
    'Changing the oil',
    [
      ['oliefilter', 'het oliefilter', 'the oil filter', '🛢️'],
      ['oliepeilstok', 'de oliepeilstok', 'the dipstick (it shows how much oil there is)', '📏'],
      ['opvangbak', 'de opvangbak', 'the drain pan (it catches the old oil)', '🫗'],
      ['trechter', 'de trechter', 'the funnel', '🔻'],
      ['aftapplug', 'de aftapplug', 'the drain plug', '🔩'],
      ['olievat', 'het olievat', 'the oil drum', '🛢️'],
    ],
    [
      ['Zet de opvangbak onder de motor.', 'Put the drain pan under the engine.'],
      ['Draai de aftapplug los.', 'Undo the drain plug.'],
      ['Kijk op de oliepeilstok.', 'Look at the dipstick.'],
    ],
    [['Hoeveel olie moet erin?', 'How much oil must go in?'], ['Vier liter. Kijk daarna op de peilstok.', 'Four litres. Then look at the dipstick.']],
  ),
  lesson(
    'brakes',
    'Brakes and lights',
    [
      ['remschijf', 'de remschijf', 'the brake disc', '⚪'],
      ['remblok', 'het remblok', 'the brake pad', '🟫'],
      ['koplamp', 'de koplamp', 'the headlight', '🔦'],
      ['remvloeistof', 'de remvloeistof', 'the brake fluid', '🧴'],
      ['remklauw', 'de remklauw', 'the brake caliper', '🦞'],
      ['achterlamp', 'de achterlamp', 'the rear light', '🔴'],
    ],
    [
      ['De remblokken zijn versleten.', 'The brake pads are worn.'],
      ['Controleer de remvloeistof.', 'Check the brake fluid.'],
      ['De linkerachterlamp doet het niet.', 'The left rear light does not work.'],
    ],
    [['Moet de remschijf ook nieuw?', 'Does the brake disc need replacing too?'], ['Ja, hij is te dun.', 'Yes, it is too thin.']],
  ),
  lesson(
    'diagnosis',
    'Reading faults and the job card',
    [
      ['diagnosecomputer', 'de diagnosecomputer', 'the diagnostic tester (it reads the faults of the car)', '💻'],
      ['waarschuwingslampje', 'het waarschuwingslampje', 'the warning light (on the dashboard)', '🟠'],
      ['werkorder', 'de werkorder', 'the job card (what must be done on the car)', '📋'],
      ['kentekenplaat', 'de kentekenplaat', 'the number plate', '🚘'],
      ['autosleutel', 'de autosleutel', 'the car key', '🗝️'],
      ['stoelhoes', 'de stoelhoes', 'the seat cover (it keeps the seat clean)', '💺'],
    ],
    [
      ['Sluit de diagnosecomputer aan.', 'Connect the diagnostic tester.'],
      ['Het waarschuwingslampje brandt.', 'The warning light is on.'],
      ['Leg een stoelhoes op de stoel.', 'Put a seat cover on the seat.'],
    ],
    [['Wat moet er aan deze auto gebeuren?', 'What must be done on this car?'], ['Kijk op de werkorder.', 'Look at the job card.']],
  ),
]);

// ---- Mowing and pruning, and Planting, weeds and the street (the owner's request, 23 November 2026) ----
// The two own units of the new sector Groen (green-space work: hoveniers, groenvoorziening, the
// plantsoenendienst; src/content/sectors.ts): mowing, pruning, the hedge and the machines; weeding,
// planting, work by the road and litter. In the path of a learner who chose Groen they come in the
// sector slot; in every other course they are appended at the very end (workUnits below), so no
// existing course changes. Already words of other lessons, used here in a sentence or the chat
// only: "het hesje", "de vrachtwagen", "tanken", "de ingang", "de gemeente" and "de motor". The
// drawings (placeholders for now): src/pictures/groupGroen.tsx.

const mowingUnit = unit('mowing', 'Mowing and pruning', 'Maaien en snoeien', '🌳', '#4f7a28', [
  lesson(
    'mowing',
    'Mowing the grass',
    [
      ['gras', 'het gras', 'the grass', '🌱'],
      ['maaien', 'maaien', 'to mow (to cut grass)', '🌾'],
      ['grasmaaier', 'de grasmaaier', 'the lawnmower', '🚜'],
      ['zitmaaier', 'de zitmaaier', 'the ride-on mower (a mower you sit on)', '🏎️'],
      ['bosmaaier', 'de bosmaaier', 'the brush cutter (a mower on a long stick)', '🪓'],
      ['gelaatsscherm', 'het gelaatsscherm', 'the face shield', '🥽'],
    ],
    [
      ['Maai eerst het gras langs de rand.', 'First mow the grass along the edge.'],
      ['Het gras is te nat. We maaien morgen.', 'The grass is too wet. We will mow tomorrow.'],
      ['Zet je gelaatsscherm op.', 'Put on your face shield.'],
    ],
    [['Mag ik de zitmaaier pakken?', 'May I take the ride-on mower?'], ['Ja, maar haal eerst de stenen weg.', 'Yes, but first take the stones away.']],
  ),
  lesson(
    'pruning',
    'Pruning',
    [
      ['snoeien', 'snoeien', 'to prune (to cut branches off a plant)', '🌿'],
      ['snoeischaar', 'de snoeischaar', 'the pruning shears', '✂️'],
      ['tak', 'de tak', 'the branch', '🎋'],
      ['struik', 'de struik', 'the bush, the shrub', '🌳'],
      ['boom', 'de boom', 'the tree', '🌲'],
      ['snoeizaag', 'de snoeizaag', 'the pruning saw', '🪚'],
    ],
    [
      ['Snoei de struiken langs het pad.', 'Prune the bushes along the path.'],
      ['Deze tak is dood. Zaag hem eraf.', 'This branch is dead. Saw it off.'],
      ['Leg de takken op een hoop.', 'Put the branches on a pile.'],
    ],
    [['Welke takken moeten eraf?', 'Which branches must come off?'], ['Alleen de dode takken moeten eraf.', 'Only the dead branches must come off.']],
  ),
  lesson(
    'hedge',
    'Trimming the hedge',
    [
      ['heg', 'de heg', 'the hedge', '🟩'],
      ['heggenschaar', 'de heggenschaar', 'the hedge trimmer (a machine that cuts a hedge)', '⚡'],
      ['kruiwagen', 'de kruiwagen', 'the wheelbarrow', '🛺'],
      ['hark', 'de hark', 'the rake', '🔱'],
      ['snoeiafval', 'het snoeiafval', 'the green waste (cut branches and leaves)', '♻️'],
      ['zeil', 'het zeil', 'the tarp (a big plastic sheet)', '⛺'],
    ],
    [
      ['Leg het zeil onder de heg.', 'Put the tarp under the hedge.'],
      ['Knip de heg mooi recht.', 'Cut the hedge nice and straight.'],
      ['Breng het snoeiafval weg met de kruiwagen.', 'Take the green waste away with the wheelbarrow.'],
    ],
    [['Hoe hoog moet de heg blijven?', 'How high must the hedge stay?'], ['De heg moet tot het touw blijven, niet lager.', 'The hedge must stay up to the line, not lower.']],
  ),
  lesson(
    'chainsaw',
    'The chainsaw and the leaf blower',
    [
      ['kettingzaag', 'de kettingzaag', 'the chainsaw', '⛓️'],
      ['stam', 'de stam', 'the trunk (of a tree)', '🪵'],
      ['zaagbroek', 'de zaagbroek', 'the chainsaw trousers (they stop the chain)', '👖'],
      ['bladblazer', 'de bladblazer', 'the leaf blower', '🌬️'],
      ['bladeren', 'de bladeren', 'the leaves', '🍂'],
      ['jerrycan', 'de jerrycan', 'the jerrycan (a can for fuel)', '⛽'],
    ],
    [
      ['Trek je zaagbroek aan.', 'Put on your chainsaw trousers.'],
      ['Blaas de bladeren op een hoop.', 'Blow the leaves onto a pile.'],
      ['Tank pas als de motor koud is.', 'Only fill up when the engine is cold.'],
    ],
    [['Mag ik met de kettingzaag werken?', 'May I work with the chainsaw?'], ['Nog niet. Eerst krijg je een cursus.', 'Not yet. First you get a course.']],
  ),
]);

const plantingUnit = unit('planting', 'Planting, weeds and the street', 'Planten, onkruid en de straat', '🌷', '#6a8f2a', [
  lesson(
    'weeding',
    'Weeding',
    [
      ['onkruid', 'het onkruid', 'the weeds (plants that must go)', '🥀'],
      ['wieden', 'wieden', 'to weed (to pull out weeds)', '🤏'],
      ['schoffel', 'de schoffel', 'the hoe', '⛏️'],
      ['perk', 'het perk', 'the flower bed', '🌷'],
      ['onkruidbrander', 'de onkruidbrander', 'the weed burner (it kills weeds with heat)', '🔥'],
      ['wortel', 'de wortel', 'the root (of a plant)', '🫚'],
    ],
    [
      ['Trek het onkruid eruit, met de wortel.', 'Pull the weeds out, with the root.'],
      ['Schoffel het perk bij de ingang.', 'Hoe the flower bed by the entrance.'],
      ['Pas op: de onkruidbrander is heet.', 'Careful: the weed burner is hot.'],
    ],
    [['Is dit onkruid?', 'Is this a weed?'], ['Nee, dat is een plant. Laat hem staan.', 'No, that is a plant. Leave it.']],
  ),
  lesson(
    'planting',
    'Planting',
    [
      ['planten', 'planten', 'to plant', '🪴'],
      ['schep', 'de schep', 'the shovel, the spade', '🪏'],
      ['plantgat', 'het plantgat', 'the planting hole', '🕳️'],
      ['kluit', 'de kluit', 'the root ball (the soil around the roots)', '🥔'],
      ['compost', 'de compost', 'the compost', '🪱'],
      ['boompaal', 'de boompaal', 'the tree stake (a pole that holds a young tree)', '📍'],
    ],
    [
      ['Graaf een plantgat voor de boom.', 'Dig a planting hole for the tree.'],
      ['Zet de boom recht, naast de boompaal.', 'Put the tree straight, next to the stake.'],
      ['Geef de nieuwe planten veel water.', 'Give the new plants a lot of water.'],
    ],
    [['Waar moet deze plant?', 'Where does this plant go?'], ['De plant moet achter in het perk, bij de muur.', 'The plant goes at the back of the flower bed, by the wall.']],
  ),
  lesson(
    'roadside',
    'Working by the road',
    [
      ['pion', 'de pion', 'the traffic cone', '🔶'],
      ['verkeer', 'het verkeer', 'the traffic', '🚦'],
      ['stoep', 'de stoep', 'the pavement (the path next to the road)', '⬜'],
      ['fietser', 'de fietser', 'the cyclist', '🚴'],
      ['pijlwagen', 'de pijlwagen', 'the arrow trailer (a trailer with a big arrow that warns drivers)', '➡️'],
      ['berm', 'de berm', 'the verge (the grass next to the road)', '🛣️'],
    ],
    [
      ['Trek je hesje aan. We werken langs de weg.', 'Put on your vest. We are working by the road.'],
      ['Zet de pionnen achter de bus.', 'Put the cones behind the van.'],
      ['Kijk uit voor de fietsers.', 'Watch out for the cyclists.'],
    ],
    [['Kan ik nu oversteken?', 'Can I cross now?'], ['Nee, wacht. Er komt een vrachtwagen.', 'No, wait. A truck is coming.']],
  ),
  lesson(
    'litter',
    'Litter and the neighbourhood',
    [
      ['zwerfafval', 'het zwerfafval', 'the litter (rubbish on the street)', '🥤'],
      ['grijper', 'de grijper', 'the litter picker (a stick that grabs rubbish)', '🦾'],
      ['vuilniszak', 'de vuilniszak', 'the rubbish bag', '🛍️'],
      ['scherven', 'de scherven', 'the broken glass (sharp pieces)', '💔'],
      ['aanhanger', 'de aanhanger', 'the trailer', '🔗'],
      ['bewoner', 'de bewoner', 'the resident (someone who lives here)', '🏠'],
    ],
    [
      ['Pak het zwerfafval met de grijper.', 'Pick up the litter with the litter picker.'],
      ['Pas op, hier liggen scherven.', 'Careful, there is broken glass here.'],
      ['Zet de vuilniszakken bij de aanhanger.', 'Put the rubbish bags by the trailer.'],
    ],
    [['Wanneer wordt deze boom gesnoeid?', 'When will this tree be pruned?'], ['Dat weet ik niet. Vraag het aan de gemeente.', 'I do not know. Ask the municipality.']],
  ),
]);

// ---- Reception, post and meetings, and Faults, repairs and moving (the owner's request, 23 November 2026) ----
// The two own units of the new sector Facilitair (facility services; src/content/sectors.ts; the
// cleaning work stays the sector Schoonmaak): the front desk, visitors, post and parcels, the meeting
// room and the coffee; reporting faults, small repairs, moving a workplace, and opening and closing
// the building. In the path of a learner who chose Facilitair they come in the sector slot; in
// every other course they are appended at the very end (workUnits below). Already words of other
// lessons, used here in a sentence or the chat only: "de afspraak", "het pakket", "beschadigd",
// "de verdieping", "de koffie", "de tafel", "de stoel", "de storing", "de monteur", "kapot", "de
// lamp", "de gang", "de trap", "de doos", "de steekwagen" and "leegmaken". The drawings
// (placeholders for now): src/pictures/groupFacilitair.tsx.

const frontdeskUnit = unit('frontdesk', 'Reception, post and meetings', 'Receptie, post en vergaderen', '🛎️', '#3d5a80', [
  lesson(
    'reception',
    'At the front desk',
    [
      ['balie', 'de balie', 'the front desk, the counter', '🛎️'],
      ['bezoeker', 'de bezoeker', 'the visitor', '🧍'],
      ['intercom', 'de intercom', 'the intercom (you talk to someone at the door)', '📟'],
      ['doorverbinden', 'doorverbinden', 'to put through (a phone call)', '↔️'],
      ['toestel', 'het toestel', 'the extension (a phone number inside the building)', '☎️'],
      ['wachtruimte', 'de wachtruimte', 'the waiting area', '🛋️'],
    ],
    [
      ['Goedemorgen, kan ik u helpen?', 'Good morning, can I help you?'],
      ['Ik verbind u door.', 'I will put you through.'],
      ['Neemt u even plaats in de wachtruimte.', 'Please take a seat in the waiting area.'],
    ],
    [['Ik heb een afspraak met mevrouw Jansen.', 'I have an appointment with Mrs Jansen.'], ['Een moment. Ik bel haar even.', 'One moment. I will call her.']],
  ),
  lesson(
    'visitors',
    'Receiving visitors',
    [
      ['bezoekerspasje', 'het bezoekerspasje', 'the visitor pass', '📛'],
      ['lift', 'de lift', 'the lift, the elevator', '🛗'],
      ['garderobe', 'de garderobe', 'the cloakroom (where you hang your coat)', '🧣'],
      ['parkeerplaats', 'de parkeerplaats', 'the parking space', '🚙'],
      ['hal', 'de hal', 'the hall (the big room at the entrance)', '🏛️'],
      ['begeleiden', 'begeleiden', 'to take someone somewhere (to walk with them)', '🚶'],
    ],
    [
      ['Wilt u hier uw naam schrijven?', 'Would you write your name here?'],
      ['Hier is uw bezoekerspasje.', 'Here is your visitor pass.'],
      ['Ik breng u naar de lift.', 'I will take you to the lift.'],
    ],
    [['Waar kan ik mijn jas laten?', 'Where can I leave my coat?'], ['Uw jas kan in de garderobe, naast de lift.', 'Your coat can go in the cloakroom, next to the lift.']],
  ),
  lesson(
    'mailroom',
    'Post and parcels',
    [
      ['postkamer', 'de postkamer', 'the post room', '📮'],
      ['koerier', 'de koerier', 'the courier (someone who brings parcels)', '🛵'],
      ['postvak', 'het postvak', 'the pigeonhole (a box for post, one per person)', '📫'],
      ['envelop', 'de envelop', 'the envelope', '✉️'],
      ['afdeling', 'de afdeling', 'the department', '🏬'],
      ['postkar', 'de postkar', 'the post trolley', '🛒'],
    ],
    [
      ['De koerier brengt een pakket.', 'The courier brings a parcel.'],
      ['Leg de brieven in het goede postvak.', 'Put the letters in the right pigeonhole.'],
      ['Dit pakket is beschadigd.', 'This parcel is damaged.'],
    ],
    [['Voor wie is dit pakket?', 'Who is this parcel for?'], ['Het pakket is voor Financiën, op de tweede verdieping.', 'The parcel is for Finance, on the second floor.']],
  ),
  lesson(
    'meetingroom',
    'Setting up a meeting room',
    [
      ['vergaderzaal', 'de vergaderzaal', 'the meeting room', '🪑'],
      ['beamer', 'de beamer', 'the projector', '📽️'],
      ['whiteboard', 'het whiteboard', 'the whiteboard', '⬜'],
      ['thermoskan', 'de thermoskan', 'the thermos jug (it keeps coffee hot)', '🫖'],
      ['kopje', 'het kopje', 'the cup', '☕'],
      ['koffieautomaat', 'de koffieautomaat', 'the coffee machine', '🎛️'],
    ],
    [
      ['Zet tien stoelen rond de tafel.', 'Put ten chairs around the table.'],
      ['Zet koffie en thee klaar.', 'Get coffee and tea ready.'],
      ['De beamer doet het niet.', 'The projector does not work.'],
    ],
    [['Hoe laat begint de vergadering?', 'What time does the meeting start?'], ['Om tien uur. Zorg dat alles klaarstaat.', 'At ten. Make sure everything is ready.']],
  ),
]);

const maintenanceUnit = unit('maintenance', 'Faults, repairs and moving', 'Storingen, onderhoud en verhuizen', '🧰', '#7a5a2e', [
  lesson(
    'faults',
    'Reporting a fault',
    [
      ['melding', 'de melding', 'the report (you tell that something is wrong)', '📢'],
      ['lekkage', 'de lekkage', 'the leak (water comes out)', '🚿'],
      ['verwarming', 'de verwarming', 'the heating', '♨️'],
      ['airco', 'de airco', 'the air conditioning', '❄️'],
      ['afvoer', 'de afvoer', 'the drain', '🚽'],
      ['verstopt', 'verstopt', 'blocked (nothing goes through)', '🚫'],
    ],
    [
      ['Ik maak een melding van de storing.', 'I am reporting the fault.'],
      ['Er is een lekkage in de keuken.', 'There is a leak in the kitchen.'],
      ['De afvoer van de wc is verstopt.', 'The toilet drain is blocked.'],
    ],
    [['Waarom is het hier zo koud?', 'Why is it so cold here?'], ['De verwarming is kapot. De monteur komt morgen.', 'The heating is broken. The technician comes tomorrow.']],
  ),
  lesson(
    'repairs',
    'Small repairs',
    [
      ['vervangen', 'vervangen', 'to replace (to put a new one in)', '🔄'],
      ['deurklink', 'de deurklink', 'the door handle', '🚪'],
      ['scharnier', 'het scharnier', 'the hinge', '📎'],
      ['gereedschapskist', 'de gereedschapskist', 'the toolbox', '🧰'],
      ['rookmelder', 'de rookmelder', 'the smoke alarm', '🔔'],
      ['batterij', 'de batterij', 'the battery', '🔋'],
    ],
    [
      ['Vervang de lamp in de gang.', 'Replace the lamp in the corridor.'],
      ['De deurklink zit los.', 'The door handle is loose.'],
      ['Pak de trap, niet een stoel.', 'Take the stepladder, not a chair.'],
    ],
    [['Piept de rookmelder?', 'Is the smoke alarm beeping?'], ['Ja, de batterij is bijna leeg.', 'Yes, the battery is almost empty.']],
  ),
  lesson(
    'moving',
    'Moving a workplace',
    [
      ['verhuisdoos', 'de verhuisdoos', 'the moving box', '📦'],
      ['bureau', 'het bureau', 'the desk', '🗄️'],
      ['bureaustoel', 'de bureaustoel', 'the office chair', '💺'],
      ['werkplek', 'de werkplek', 'the workplace (the desk where someone works)', '💻'],
      ['kamernummer', 'het kamernummer', 'the room number', '🔢'],
      ['plattegrond', 'de plattegrond', 'the floor plan (a map of the building)', '🗺️'],
    ],
    [
      ['Schrijf het kamernummer op elke doos.', 'Write the room number on every box.'],
      ['Zet de dozen op de steekwagen.', 'Put the boxes on the hand truck.'],
      ['Maak de werkplek leeg.', 'Clear the workplace.'],
    ],
    [['Waar moet dit bureau naartoe?', 'Where must this desk go?'], ['Naar kamer twaalf. Kijk op de plattegrond.', 'To room twelve. Look at the floor plan.']],
  ),
  lesson(
    'closing',
    'Opening and closing the building',
    [
      ['sleutelbos', 'de sleutelbos', 'the bunch of keys', '🗝️'],
      ['afsluiten', 'afsluiten', 'to lock up', '🔐'],
      ['ronde', 'de ronde', 'the round (a walk past every room)', '🔁'],
      ['raam', 'het raam', 'the window', '🪟'],
      ['alarmcode', 'de alarmcode', 'the alarm code', '🚨'],
      ['nachtslot', 'het nachtslot', 'the deadlock (the extra lock for the night)', '🌙'],
    ],
    [
      ['Ik loop de laatste ronde door het gebouw.', 'I am doing the last round of the building.'],
      ['Zijn alle ramen dicht?', 'Are all the windows closed?'],
      ['Doe de deur op het nachtslot.', 'Put the door on the deadlock.'],
    ],
    [['Is er nog iemand binnen?', 'Is anyone still inside?'], ['Nee, iedereen is weg. Ik sluit af.', 'No, everyone has gone. I am locking up.']],
  ),
]);

// ---- Patrols and access, and Emergencies and the shop (the owner's request, 23 November 2026) ----
// The two own units of the new sector Beveiliging (security guards; src/content/sectors.ts): the
// round, access control, the cameras and the control room, the radio and the report; fire and
// evacuation, first aid and 112, shop theft, and difficult people. In the path of a learner who
// chose Beveiliging they come in the sector slot; in every other course they are appended at the
// very end (workUnits below), so no existing course changes. Already words of other lessons, used
// here in a sentence or the chat only: "de beveiliger", "het pasje", "de camera", "het alarm",
// "verdacht", "melden", "de getuige", "de brand", "ontruimen", "de verzamelplaats", "de
// brandblusser", "de ambulance", "de politie", "de dief", "de tas", "het bewijs", "de aangifte",
// "dreigen", "de ronde", "de EHBO-doos" and "de BHV’er". The drawings (placeholders for now):
// src/pictures/groupBeveiliging.tsx.

const guardingUnit = unit('guarding', 'Patrols and access', 'Ronde en toegang', '🛡️', '#2c3e66', [
  lesson(
    'patrol',
    'The round',
    [
      ['surveilleren', 'surveilleren', 'to patrol (to walk around and watch)', '👮'],
      ['zaklamp', 'de zaklamp', 'the torch, the flashlight', '🔦'],
      ['terrein', 'het terrein', 'the grounds (the land around a building)', '🏞️'],
      ['hek', 'het hek', 'the fence, the gate', '🔒'],
      ['inbraak', 'de inbraak', 'the break-in (someone gets in to steal)', '🥷'],
      ['openstaan', 'openstaan', 'to be open (a door or window that should be closed)', '🚪'],
    ],
    [
      ['Ik loop elke twee uur een ronde.', 'I do a round every two hours.'],
      ['Het hek achter de hal staat open.', 'The gate behind the hall is open.'],
      ['Neem je zaklamp mee.', 'Take your torch with you.'],
    ],
    [['Heb je iets gezien tijdens je ronde?', 'Did you see anything during your round?'], ['Ja. Er stond een raam open bij de achterdeur.', 'Yes. A window was open by the back door.']],
  ),
  lesson(
    'access',
    'Access control',
    [
      ['slagboom', 'de slagboom', 'the barrier (a bar across the road that goes up)', '🚧'],
      ['toegangspas', 'de toegangspas', 'the access card (a card that opens the door)', '💳'],
      ['legitimatie', 'de legitimatie', 'the ID (a passport or an ID card)', '🪪'],
      ['draaihek', 'het draaihek', 'the turnstile (a gate that turns, for one person at a time)', '🔄'],
      ['kenteken', 'het kenteken', 'the registration number (the letters and numbers of a car)', '🚗'],
      ['toegang', 'de toegang', 'the access (you may go in)', '🔑'],
    ],
    [
      ['Mag ik uw legitimatie zien?', 'May I see your ID?'],
      ['Uw pas werkt niet. Ik bel even.', 'Your card does not work. I will make a call.'],
      ['Ik doe de slagboom open.', 'I will open the barrier.'],
    ],
    [['Mag ik even naar binnen? Ik ben mijn pas vergeten.', 'May I go in? I forgot my card.'], ['Sorry, zonder pas mag u niet naar binnen.', 'Sorry, without a card you may not go in.']],
  ),
  lesson(
    'cameras',
    'Cameras and the control room',
    [
      ['meldkamer', 'de meldkamer', 'the control room (where people watch the cameras and take calls)', '🖥️'],
      ['beeldscherm', 'het beeldscherm', 'the monitor, the screen', '📺'],
      ['camerabeelden', 'de camerabeelden', 'the camera footage (what the camera has filmed)', '📹'],
      ['inzoomen', 'inzoomen', 'to zoom in', '🔍'],
      ['bewegingsmelder', 'de bewegingsmelder', 'the motion sensor (it sees when something moves)', '📡'],
      ['verdachte', 'de verdachte', 'the suspect', '🕵️'],
    ],
    [
      ['Op camera drie zie ik iemand bij het hek.', 'On camera three I see someone by the fence.'],
      ['Ik zoom even in.', 'I will zoom in.'],
      ['De meldkamer belt de politie.', 'The control room calls the police.'],
    ],
    [['Wat zie je op het scherm?', 'What do you see on the screen?'], ['Een man bij het hek. Ik stuur een collega.', 'A man by the fence. I am sending a colleague.']],
  ),
  lesson(
    'report',
    'The radio and the report',
    [
      ['portofoon', 'de portofoon', 'the two-way radio, the walkie-talkie', '📻'],
      ['rapport', 'het rapport', 'the report (what happened, written down)', '📝'],
      ['incident', 'het incident', 'the incident (something that went wrong)', '⚠️'],
      ['tijdstip', 'het tijdstip', 'the time (when something happened)', '🕒'],
      ['logboek', 'het logboek', 'the logbook (a book or an app where you write down everything)', '📓'],
      ['oproepen', 'oproepen', 'to call (on the radio)', '🗣️'],
    ],
    [
      ['Ik schrijf een rapport van het incident.', 'I am writing a report of the incident.'],
      ['Hoe laat was het precies?', 'What time was it exactly?'],
      ['Ik hoor je niet goed. Herhaal het even.', 'I cannot hear you well. Say it again.'],
    ],
    [['Wat moet er in het rapport?', 'What must go in the report?'], ['Wat er gebeurde, waar en hoe laat.', 'What happened, where and at what time.']],
  ),
]);

const incidentsUnit = unit('incidents', 'Emergencies and the shop', 'Noodgevallen en de winkel', '🚨', '#8c2f39', [
  lesson(
    'evacuation',
    'Fire and evacuation',
    [
      ['brandmelder', 'de brandmelder', 'the fire alarm button (a red box you press when there is a fire)', '🟥'],
      ['brandweer', 'de brandweer', 'the fire brigade', '🚒'],
      ['branddeur', 'de branddeur', 'the fire door (it stops fire and smoke)', '🚪'],
      ['brandmeldcentrale', 'de brandmeldcentrale', 'the fire alarm panel (it shows where the alarm is)', '🎛️'],
      ['ontruimingsplan', 'het ontruimingsplan', 'the evacuation plan (who does what when everyone must go out)', '🗺️'],
      ['sirene', 'de sirene', 'the siren', '🔊'],
    ],
    [
      ['Er is brandalarm in hal twee.', 'There is a fire alarm in hall two.'],
      ['Houd de branddeuren dicht.', 'Keep the fire doors closed.'],
      ['Ik wacht op de brandweer bij de ingang.', 'I am waiting for the fire brigade at the entrance.'],
    ],
    [['Is iedereen buiten?', 'Is everyone outside?'], ['Nee, ik mis nog twee mensen van de lijst.', 'No, two people on the list are still missing.']],
  ),
  lesson(
    'firstaid',
    'First aid and 112',
    [
      ['ehbo', 'de EHBO', 'first aid', '⛑️'],
      ['aed', 'de AED', 'the AED (a machine that helps a heart that stopped)', '❤️‍🩹'],
      ['reanimeren', 'reanimeren', 'to do CPR (to press on the chest to save a life)', '🫀'],
      ['bewusteloos', 'bewusteloos', 'unconscious (the person does not wake up)', '😵'],
      ['ademen', 'ademen', 'to breathe', '😮‍💨'],
      ['alarmnummer', 'het alarmnummer', 'the emergency number (112)', '☎️'],
    ],
    [
      ['Bel 112. Vraag om een ambulance.', 'Call 112. Ask for an ambulance.'],
      ['Haal de AED bij de receptie.', 'Get the AED from the reception.'],
      ['Hij ademt niet. Ik ga reanimeren.', 'He is not breathing. I am going to do CPR.'],
    ],
    [['Waar hangt de AED?', 'Where is the AED?'], ['De AED hangt bij de ingang, naast de lift.', 'The AED is at the entrance, next to the lift.']],
  ),
  lesson(
    'shoplifting',
    'Shop theft',
    [
      ['winkeldiefstal', 'de winkeldiefstal', 'the shoplifting', '🛍️'],
      ['heterdaad', 'op heterdaad', 'in the act (you see it happen)', '👁️'],
      ['aanhouden', 'aanhouden', 'to hold someone (until the police come)', '✋'],
      ['detectiepoortje', 'het detectiepoortje', 'the security gate (it beeps at the door)', '🚥'],
      ['alarmlabel', 'het alarmlabel', 'the security tag (it makes the gate beep)', '🏷️'],
      ['verstoppen', 'verstoppen', 'to hide', '🫣'],
    ],
    [
      ['Het poortje piept bij de uitgang.', 'The gate beeps at the exit.'],
      ['Ik heb hem op heterdaad betrapt.', 'I caught him in the act.'],
      ['Ik houd hem aan tot de politie komt.', 'I am holding him until the police come.'],
    ],
    [['Mag ik zijn tas doorzoeken?', 'May I search his bag?'], ['Nee. Dat doet de politie.', 'No. The police do that.']],
  ),
  lesson(
    'aggression',
    'Difficult people',
    [
      ['agressie', 'de agressie', 'the aggression (angry, violent behaviour)', '😡'],
      ['schelden', 'schelden', 'to swear at someone', '🤬'],
      ['kalmeren', 'kalmeren', 'to calm down', '😌'],
      ['afstand', 'de afstand', 'the distance', '↔️'],
      ['huisverbod', 'het huisverbod', 'the ban (you may not come in here any more)', '⛔'],
      ['bodycam', 'de bodycam', 'the body camera (a small camera on your uniform)', '📷'],
    ],
    [
      ['Rustig, meneer. Ik wil u helpen.', 'Calm down, sir. I want to help you.'],
      ['Houd afstand en blijf kalm.', 'Keep your distance and stay calm.'],
      ['U hebt een huisverbod. U moet nu weggaan.', 'You are banned. You must leave now.'],
    ],
    [['Waarom mag ik niet naar binnen?', 'Why may I not go in?'], ['U hebt hier een huisverbod.', 'You are banned here.']],
  ),
]);

// ---- Hygiene and the cold, and The production line (the owner's request, 23 November 2026) ----
// The two own units of the new sector Voedingsindustrie (food production: meat, fish, bakery and
// food packing; src/content/sectors.ts): the hygiene lock, allergens, the cold room and the
// freezer, glass and metal in the food; cutting and weighing, packing and labels, cleaning the line
// and HACCP in simple words. In the path of a learner who chose Voedingsindustrie they come in the
// sector slot; in every other course they are appended at the very end (workUnits below). Already
// words of other lessons (many of "Werken met voedsel", l.food), used here in a sentence or the
// chat only: "het haarnetje", "de sieraden", "handen wassen", "de koelcel", "de vriescel", "de
// thermometer", "de pleister", "afkeuren", "de afkeurbak", "snijden", "het mes", "de
// snijhandschoen", "slijpen", "de weegschaal", "het etiket", "de houdbaarheidsdatum", "het bakje",
// "de sealmachine", "spoelen", "het schoonmaakmiddel", "aftekenen", "de lijst" and "de kwaliteit".
// The drawings (placeholders for now): src/pictures/groupVoeding.tsx.

const foodhygieneUnit = unit('foodhygiene', 'Hygiene and the cold', 'Hygiëne en kou', '🧼', '#2f7f8a', [
  lesson(
    'hygienelock',
    'The hygiene lock',
    [
      ['hygienesluis', 'de hygiënesluis', 'the hygiene lock (the room where you get clean before you go in)', '🚿'],
      ['baardnetje', 'het baardnetje', 'the beard net', '🧔'],
      ['laarzenwasser', 'de laarzenwasser', 'the boot washer (brushes that clean your boots)', '👢'],
      ['desinfecteren', 'desinfecteren', 'to disinfect (to kill germs)', '🧴'],
      ['werkjas', 'de werkjas', 'the work coat', '🥼'],
      ['bacterie', 'de bacterie', 'the germ, the bacteria', '🦠'],
    ],
    [
      ['Was je handen en desinfecteer ze.', 'Wash your hands and disinfect them.'],
      ['Zet je haarnetje en je baardnetje op.', 'Put on your hair net and your beard net.'],
      ['Loop door de laarzenwasser.', 'Walk through the boot washer.'],
    ],
    [['Mag mijn horloge om?', 'May I keep my watch on?'], ['Nee, alle sieraden gaan af.', 'No, all jewellery comes off.']],
  ),
  lesson(
    'allergens',
    'Allergens',
    [
      ['allergeen', 'het allergeen', 'the allergen (food that makes some people very ill)', '⚠️'],
      ['noten', 'de noten', 'the nuts', '🌰'],
      ['pinda', 'de pinda', 'the peanut', '🥜'],
      ['gluten', 'de gluten', 'the gluten (in wheat, so in bread and cake)', '🌾'],
      ['sesam', 'de sesam', 'the sesame (small seeds, for example on bread)', '🥯'],
      ['kruisbesmetting', 'de kruisbesmetting', 'the cross-contamination (something gets into food where it should not be)', '🔀'],
    ],
    [
      ['Dit product bevat noten.', 'This product contains nuts.'],
      ['Kijk op het etiket welke allergenen erin zitten.', 'Look on the label which allergens are in it.'],
      ['Maak alles goed schoon na de pinda’s.', 'Clean everything well after the peanuts.'],
    ],
    [['Mag dit bakje bij de andere?', 'May this tub go with the others?'], ['Nee, daar zitten noten in.', 'No, there are nuts in it.']],
  ),
  lesson(
    'coldroom',
    'The cold room and the freezer',
    [
      ['temperatuur', 'de temperatuur', 'the temperature', '🌡️'],
      ['graden', 'de graden', 'the degrees (°C)', '🔢'],
      ['bevroren', 'bevroren', 'frozen', '🧊'],
      ['ontdooien', 'ontdooien', 'to thaw, to defrost', '💧'],
      ['koelketen', 'de koelketen', 'the cold chain (food stays cold all the way)', '⛓️'],
      ['thermokleding', 'de thermokleding', 'the thermal clothes (warm clothes for the cold)', '🧥'],
    ],
    [
      ['Het is min achttien graden in de vriescel.', 'It is minus eighteen degrees in the freezer room.'],
      ['Zet het vlees meteen in de koelcel.', 'Put the meat in the cold room at once.'],
      ['Schrijf de temperatuur op de lijst.', 'Write the temperature on the list.'],
    ],
    [['Waarom piept de koelcel?', 'Why is the cold room beeping?'], ['De deur staat open. Doe hem snel dicht.', 'The door is open. Close it quickly.']],
  ),
  lesson(
    'foreignbody',
    'Glass, metal and plastic in the food',
    [
      ['metaaldetector', 'de metaaldetector', 'the metal detector', '🧲'],
      ['glasbreuk', 'de glasbreuk', 'the glass breakage (glass that broke)', '🔨'],
      ['splinter', 'de splinter', 'the splinter (a small sharp piece)', '🪵'],
      ['vreemdvoorwerp', 'het vreemde voorwerp', 'the foreign body (something in the food that does not belong there)', '🔩'],
      ['vervuild', 'vervuild', 'contaminated (something dirty got in)', '🚱'],
      ['ploegleider', 'de ploegleider', 'the shift leader', '🧑‍🏭'],
    ],
    [
      ['De metaaldetector piept. Zet de band stil.', 'The metal detector beeps. Stop the line.'],
      ['Er is glasbreuk bij lijn twee.', 'Glass has broken at line two.'],
      ['Leg het product in de afkeurbak.', 'Put the product in the reject bin.'],
    ],
    [['Wat doe ik met dit stukje plastic?', 'What do I do with this bit of plastic?'], ['Laat het aan de ploegleider zien.', 'Show it to the shift leader.']],
  ),
]);

const foodlineUnit = unit('foodline', 'The production line', 'De productielijn', '🥩', '#a0522d', [
  lesson(
    'cutting',
    'Cutting and weighing',
    [
      ['uitbenen', 'uitbenen', 'to bone (to cut the bones out of meat)', '🍖'],
      ['fileren', 'fileren', 'to fillet (to cut fish or meat into flat pieces)', '🐟'],
      ['portie', 'de portie', 'the portion', '🍱'],
      ['wegen', 'wegen', 'to weigh', '⚖️'],
      ['gewicht', 'het gewicht', 'the weight', '🏋️'],
      ['snijplank', 'de snijplank', 'the cutting board', '🟫'],
    ],
    [
      ['Weeg elke portie.', 'Weigh every portion.'],
      ['Het gewicht is te laag.', 'The weight is too low.'],
      ['Slijp je mes voor je begint.', 'Sharpen your knife before you start.'],
    ],
    [['Hoeveel moet er in een bakje?', 'How much must go in a tub?'], ['Vijfhonderd gram. Kijk op de weegschaal.', 'Five hundred grams. Look at the scales.']],
  ),
  lesson(
    'labels',
    'Packing and labels',
    [
      ['etiketteren', 'etiketteren', 'to label (to put labels on)', '🏷️'],
      ['lotnummer', 'het lotnummer', 'the batch number (one number for one batch of products)', '#️⃣'],
      ['vacuum', 'vacuüm', 'vacuum-packed (all the air is out)', '🫙'],
      ['schaal', 'de schaal', 'the tray (a flat dish for food)', '🍽️'],
      ['printer', 'de printer', 'the printer', '🖨️'],
      ['omdoos', 'de omdoos', 'the outer box (the big box around the small packs)', '📦'],
    ],
    [
      ['Kijk of de datum op het etiket klopt.', 'Check that the date on the label is right.'],
      ['Dit pak is niet vacuüm. Pak het opnieuw in.', 'This pack is not vacuum-packed. Pack it again.'],
      ['Schrijf het lotnummer op de lijst.', 'Write the batch number on the list.'],
    ],
    [['Welke datum moet erop?', 'Which date must go on it?'], ['Over tien dagen. Kijk op de lijst.', 'In ten days. Look at the list.']],
  ),
  lesson(
    'linecleaning',
    'Cleaning the line',
    [
      ['schuim', 'het schuim', 'the foam', '🫧'],
      ['hogedrukspuit', 'de hogedrukspuit', 'the pressure washer', '💦'],
      ['naspoelen', 'naspoelen', 'to rinse (to wash off with clean water)', '🚿'],
      ['demonteren', 'demonteren', 'to take apart', '🔧'],
      ['borstel', 'de borstel', 'the brush', '🪥'],
      ['restjes', 'de restjes', 'the leftovers (small bits of food)', '🍞'],
    ],
    [
      ['Zet eerst de machine uit.', 'First turn the machine off.'],
      ['Spuit het schuim op de band.', 'Spray the foam onto the belt.'],
      ['Spoel daarna alles na met schoon water.', 'Then rinse everything with clean water.'],
    ],
    [['Is de band al schoon?', 'Is the belt clean yet?'], ['Nog niet. Ik moet nog naspoelen.', 'Not yet. I still have to rinse it.']],
  ),
  lesson(
    'haccp',
    'Checking and writing down (HACCP)',
    [
      ['controlepunt', 'het controlepunt', 'the check point (a step where you must check something)', '📍'],
      ['kerntemperatuur', 'de kerntemperatuur', 'the core temperature (the temperature inside the food)', '🔥'],
      ['prikthermometer', 'de prikthermometer', 'the probe thermometer (you stick it into the food)', '🌡️'],
      ['afwijking', 'de afwijking', 'the deviation (something is not as it should be)', '📉'],
      ['steekproef', 'de steekproef', 'the spot check (you test a few products)', '🎯'],
      ['kwaliteitsdienst', 'de kwaliteitsdienst', 'the quality department (QA)', '🧪'],
    ],
    [
      ['Meet de kerntemperatuur met de prikthermometer.', 'Measure the core temperature with the probe thermometer.'],
      ['Schrijf alles op de lijst.', 'Write everything on the list.'],
      ['Is er een afwijking? Meld het meteen.', 'Is something wrong? Report it at once.'],
    ],
    [['Waarom moet ik alles opschrijven?', 'Why must I write everything down?'], ['Zo weten we dat het eten veilig is.', 'That way we know the food is safe.']],
  ),
]);

// ---- Collecting waste, and The recycling yard (the owner's request, 23 November 2026) ----
// The two own units of the new sector Afval en recycling (src/content/sectors.ts): the bin lorry,
// reversing safely, sorting waste, and sharp things and lifting; the recycling yard, chemical
// waste, the baler and the wheel loader. In the path of a learner who chose Afval en recycling
// they come in the sector slot; in every other course they are appended at the very end (workUnits
// below). Already words of other lessons, used here in a sentence or the chat only: "de
// container", "ophalen", "de route", "de spiegel", "het glas", "de accu", "de batterij", "de
// noodstop", "tillen", "de lekbak", "het hesje", "gevaarlijk", "de vuilniszak", "de chauffeur",
// "de verf" and "de handschoenen". The drawings (placeholders for now): src/pictures/groupAfval.tsx.

const collectionUnit = unit('collection', 'Collecting waste', 'Afval ophalen', '🚛', '#4d6b3c', [
  lesson(
    'binlorry',
    'The bin lorry',
    [
      ['vuilniswagen', 'de vuilniswagen', 'the bin lorry, the garbage truck', '🚛'],
      ['kliko', 'de kliko', 'the wheelie bin (a bin on wheels)', '🗑️'],
      ['kieplift', 'de kieplift', 'the bin lift (it lifts the bin and tips it out)', '🏗️'],
      ['treeplank', 'de treeplank', 'the back step (a step at the back of the lorry)', '🪜'],
      ['bijplaatsing', 'de bijplaatsing', 'the extra rubbish (bags left next to the bin)', '🛍️'],
      ['ophaaldag', 'de ophaaldag', 'the collection day', '📅'],
    ],
    [
      ['Zet de kliko aan de kieplift.', 'Put the wheelie bin on the bin lift.'],
      ['Er staan zakken naast de container.', 'There are bags next to the container.'],
      ['De kliko is te zwaar. Laat hem staan.', 'The wheelie bin is too heavy. Leave it.'],
    ],
    [['Mag ik achterop meerijden?', 'May I ride on the back?'], ['Nee, je stapt in de cabine.', 'No, you get into the cab.']],
  ),
  lesson(
    'reversing',
    'Reversing safely',
    [
      ['achteruitrijden', 'achteruitrijden', 'to reverse (to drive backwards)', '🔙'],
      ['dodehoek', 'de dode hoek', 'the blind spot (where the driver cannot see you)', '🙈'],
      ['aanwijzer', 'de aanwijzer', 'the banksman (the person who guides the driver)', '🙋'],
      ['oogcontact', 'het oogcontact', 'the eye contact', '👀'],
      ['piepen', 'piepen', 'to beep', '🔊'],
      ['cabine', 'de cabine', 'the cab (where the driver sits)', '🚚'],
    ],
    [
      ['Ga nooit achter de wagen staan.', 'Never stand behind the lorry.'],
      ['Ik zie je niet in de spiegel.', 'I cannot see you in the mirror.'],
      ['Maak oogcontact met de chauffeur.', 'Make eye contact with the driver.'],
    ],
    [['Kun je mij helpen met achteruitrijden?', 'Can you help me reverse?'], ['Ja, ik sta links. Kijk in je spiegel.', 'Yes, I am on the left. Look in your mirror.']],
  ),
  lesson(
    'wastesorting',
    'Sorting waste',
    [
      ['papier', 'het papier', 'the paper', '📰'],
      ['plastic', 'het plastic', 'the plastic', '🧴'],
      ['gft', 'het gft', 'the food and garden waste (fruit, vegetables and plants)', '🍂'],
      ['restafval', 'het restafval', 'the general waste (what cannot be sorted)', '🚮'],
      ['karton', 'het karton', 'the cardboard', '📦'],
      ['blik', 'het blik', 'the can, the tin', '🥫'],
    ],
    [
      ['Het glas gaat in de glasbak.', 'The glass goes in the bottle bank.'],
      ['Dit hoort bij het restafval.', 'This belongs with the general waste.'],
      ['Vouw het karton plat.', 'Fold the cardboard flat.'],
    ],
    [['Waar moet een pizzadoos heen?', 'Where does a pizza box go?'], ['Bij het papier. Haal er eerst het eten uit.', 'With the paper. Take the food out first.']],
  ),
  lesson(
    'wastesafety',
    'Sharp things and lifting',
    [
      ['snijwond', 'de snijwond', 'the cut (a wound from something sharp)', '🩸'],
      ['prikken', 'prikken', 'to prick (a sharp point goes into your skin)', '📌'],
      ['naald', 'de naald', 'the needle', '📍'],
      ['scherp', 'scherp', 'sharp', '🔪'],
      ['rugpijn', 'de rugpijn', 'the back pain', '🤕'],
      ['tetanusprik', 'de tetanusprik', 'the tetanus jab (an injection against an illness from dirt in a wound)', '💉'],
    ],
    [
      ['Pak een zak nooit van onderen vast.', 'Never hold a bag from below.'],
      ['Pas op, er zit glas in deze zak.', 'Careful, there is glass in this bag.'],
      ['Ik heb me geprikt aan een naald.', 'I pricked myself on a needle.'],
    ],
    [['Ik heb me gesneden. Wat moet ik doen?', 'I have cut myself. What must I do?'], ['Was de wond goed. En zeg het tegen mij.', 'Wash the wound well. And tell me.']],
  ),
]);

const recyclingUnit = unit('recycling', 'The recycling yard', 'De milieustraat', '♻️', '#3b7d5c', [
  lesson(
    'yard',
    'At the recycling yard',
    [
      ['milieustraat', 'de milieustraat', 'the recycling yard (where people bring big or special waste)', '♻️'],
      ['grofvuil', 'het grofvuil', 'the bulky waste (big things, like a sofa)', '🛋️'],
      ['puin', 'het puin', 'the rubble (broken stones and bricks)', '🧱'],
      ['matras', 'de matras', 'the mattress', '🛏️'],
      ['weegbrug', 'de weegbrug', 'the weighbridge (a scale for cars and lorries)', '⚖️'],
      ['afvalpas', 'de afvalpas', 'the waste pass (residents show it at the gate)', '💳'],
    ],
    [
      ['Het puin gaat in container vier.', 'The rubble goes in container four.'],
      ['Mag ik uw afvalpas zien?', 'May I see your waste pass?'],
      ['Rijd eerst over de weegbrug.', 'First drive over the weighbridge.'],
    ],
    [['Waar moet deze matras heen?', 'Where does this mattress go?'], ['De matras moet in de container voor grofvuil, achteraan.', 'The mattress goes in the container for bulky waste, at the back.']],
  ),
  lesson(
    'hazardous',
    'Chemical waste',
    [
      ['chemischafval', 'het chemisch afval', 'the chemical waste (dangerous waste, like paint and oil)', '☣️'],
      ['spuitbus', 'de spuitbus', 'the spray can', '🧯'],
      ['asbest', 'het asbest', 'the asbestos (a dangerous material in old buildings)', '☠️'],
      ['lekken', 'lekken', 'to leak', '💧'],
      ['gevarensymbool', 'het gevarensymbool', 'the hazard symbol (a picture that warns of danger)', '🔶'],
      ['vat', 'het vat', 'the drum, the barrel', '🛢️'],
    ],
    [
      ['Zet de verf bij het chemisch afval.', 'Put the paint with the chemical waste.'],
      ['Deze fles lekt. Pak hem met handschoenen.', 'This bottle is leaking. Pick it up with gloves.'],
      ['Asbest moet goed ingepakt zijn.', 'Asbestos must be packed well.'],
    ],
    [['Wat zit er in deze fles?', 'What is in this bottle?'], ['Ik weet het niet. Zet hem apart.', 'I do not know. Put it aside.']],
  ),
  lesson(
    'baler',
    'The baler',
    [
      ['balenpers', 'de balenpers', 'the baler (a machine that presses waste into blocks)', '🗜️'],
      ['baal', 'de baal', 'the bale (a pressed block of paper or plastic)', '🟫'],
      ['persen', 'persen', 'to press', '⬇️'],
      ['vastlopen', 'vastlopen', 'to get stuck, to jam', '⛔'],
      ['binddraad', 'het binddraad', 'the baling wire', '➰'],
      ['vulopening', 'de vulopening', 'the loading opening (where the waste goes in)', '⬛'],
    ],
    [
      ['De pers zit vast. Druk op de noodstop.', 'The press is stuck. Push the emergency stop.'],
      ['Steek nooit je hand in de pers.', 'Never put your hand into the press.'],
      ['Bind de baal goed vast.', 'Tie the bale well.'],
    ],
    [['De pers loopt vast. Mag ik even kijken?', 'The press is jamming. May I take a look?'], ['Nee. Eerst gaat de stroom eraf.', 'No. First the power goes off.']],
  ),
  lesson(
    'shovel',
    'The wheel loader on the yard',
    [
      ['shovel', 'de shovel', 'the wheel loader (a big machine with a bucket in front)', '🚜'],
      ['zwaailamp', 'de zwaailamp', 'the flashing light (an orange light on top of a machine)', '🟠'],
      ['bunker', 'de bunker', 'the bay (a big concrete space for one kind of waste)', '🏗️'],
      ['looppad', 'het looppad', 'the walkway (a path only for people)', '🚶'],
      ['toeteren', 'toeteren', 'to sound the horn', '📯'],
      ['opscheppen', 'opscheppen', 'to scoop up', '🪏'],
    ],
    [
      ['Blijf op het looppad.', 'Stay on the walkway.'],
      ['De shovel rijdt achteruit. Pas op!', 'The wheel loader is reversing. Careful!'],
      ['De zwaailamp brandt. De machine rijdt.', 'The flashing light is on. The machine is moving.'],
    ],
    [['Mag ik even langs de shovel lopen?', 'May I walk past the wheel loader?'], ['Alleen als de chauffeur je ziet.', 'Only if the driver sees you.']],
  ),
]);

// ---- The children, and Parents, safety and the group (the owner's request, 23 November 2026) ----
// The two own units of the new sector Kinderopvang (day care and after-school care;
// src/content/sectors.ts): nappies, eating and drinking, sleeping and playing; bringing and picking
// up, safety in the group, a sick child and allergies, and the group and its rules. In the path
// of a learner who chose Kinderopvang they come in the sector slot; in every other course they are
// appended at the very end (workUnits below). Already words of other lessons, used here in a
// sentence or the chat only: "de kinderopvang", "ophalen", "brengen", "halen", "slapen",
// "opruimen", "de overdracht", "de koorts", "de allergie", "het medicijn", "het stopcontact",
// "handen wassen", "de EHBO-doos", "de pleister", "de thermometer" and "de toestemming". The
// drawings (placeholders for now): src/pictures/groupKinderopvang.tsx.

const toddlersUnit = unit('toddlers', 'The children', 'De kinderen', '🧸', '#c0628a', [
  lesson(
    'nappies',
    'Changing nappies',
    [
      ['luier', 'de luier', 'the nappy, the diaper', '🧷'],
      ['verschonen', 'verschonen', 'to change (a nappy)', '🔄'],
      ['commode', 'de commode', 'the changing table', '🚼'],
      ['billendoekje', 'het billendoekje', 'the baby wipe', '🧻'],
      ['potje', 'het potje', 'the potty', '🚽'],
      ['zindelijk', 'zindelijk', 'potty-trained (the child can use the toilet)', '🙌'],
    ],
    [
      ['Ik verschoon Sem even.', 'I am going to change Sem.'],
      ['Was na het verschonen je handen.', 'Wash your hands after changing a nappy.'],
      ['Laat een kind nooit alleen op de commode.', 'Never leave a child alone on the changing table.'],
    ],
    [['Wanneer heb je Noor verschoond?', 'When did you change Noor?'], ['Om tien uur. Het staat in de app.', 'At ten. It is in the app.']],
  ),
  lesson(
    'mealtime',
    'Eating and drinking',
    [
      ['fles', 'de fles', 'the bottle (for a baby)', '🍼'],
      ['slabbetje', 'het slabbetje', 'the bib', '🧣'],
      ['beker', 'de beker', 'the cup (with a handle)', '🥤'],
      ['kinderstoel', 'de kinderstoel', 'the high chair', '🪑'],
      ['fruithap', 'de fruithap', 'the fruit mash', '🍎'],
      ['boertje', 'het boertje', 'the burp', '😮'],
    ],
    [
      ['Was je handen voor het eten.', 'Wash your hands before the meal.'],
      ['Geef Lisa haar fles om twaalf uur.', 'Give Lisa her bottle at twelve.'],
      ['Iedereen zit aan tafel.', 'Everyone sits at the table.'],
    ],
    [['Mag Daan een koekje?', 'May Daan have a biscuit?'], ['Nee, hij heeft een allergie. Kijk op de lijst.', 'No, he has an allergy. Look at the list.']],
  ),
  lesson(
    'naptime',
    'Sleeping',
    [
      ['bedje', 'het bedje', 'the cot (a small bed for a baby)', '🛏️'],
      ['slaapkamer', 'de slaapkamer', 'the bedroom', '🌙'],
      ['knuffel', 'de knuffel', 'the cuddly toy', '🧸'],
      ['speen', 'de speen', 'the dummy, the pacifier', '🍭'],
      ['babyfoon', 'de babyfoon', 'the baby monitor', '🎧'],
      ['slaapzak', 'de slaapzak', 'the baby sleeping bag', '💤'],
    ],
    [
      ['Leg de baby op zijn rug.', 'Lay the baby on its back.'],
      ['Ik kijk vaak even in de slaapkamer.', 'I often look into the bedroom.'],
      ['Hier is je knuffel. Slaap lekker.', 'Here is your cuddly toy. Sleep well.'],
    ],
    [['Slaapt Mila al?', 'Is Mila asleep yet?'], ['Ja, sinds één uur. Ik kijk zo weer even.', 'Yes, since one o’clock. I will look again soon.']],
  ),
  lesson(
    'playtime',
    'Playing',
    [
      ['spelen', 'spelen', 'to play', '⚽'],
      ['speelgoed', 'het speelgoed', 'the toys', '🪀'],
      ['zandbak', 'de zandbak', 'the sandpit', '🏖️'],
      ['glijbaan', 'de glijbaan', 'the slide', '🛝'],
      ['puzzel', 'de puzzel', 'the puzzle', '🧩'],
      ['buitenspelen', 'buitenspelen', 'to play outside', '🌳'],
    ],
    [
      ['We gaan buitenspelen. Jassen aan!', 'We are going to play outside. Coats on!'],
      ['Ruim het speelgoed op.', 'Tidy up the toys.'],
      ['Er mag één kind tegelijk op de glijbaan.', 'Only one child at a time may go on the slide.'],
    ],
    [['Mag ik met de puzzel spelen?', 'May I play with the puzzle?'], ['Ja, aan tafel. Daarna ruim je hem op.', 'Yes, at the table. Then you tidy it up.']],
  ),
]);

const daycareUnit = unit('daycare', 'Parents, safety and the group', 'Ouders, veiligheid en de groep', '👪', '#7a4f9a', [
  lesson(
    'pickup',
    'Bringing and picking up',
    [
      ['ouder', 'de ouder', 'the parent', '👪'],
      ['afscheid', 'het afscheid', 'the goodbye', '🙋'],
      ['oppas', 'de oppas', 'the babysitter', '🧑‍🍼'],
      ['schriftje', 'het schriftje', 'the notebook (for notes between parents and staff)', '📒'],
      ['ouderapp', 'de ouderapp', 'the parent app (for photos and messages to parents)', '📱'],
      ['wennen', 'wennen', 'to settle in (to get used to a new place)', '🌱'],
    ],
    [
      ['Ik schrijf het in het schriftje.', 'I will write it in the notebook.'],
      ['Zeg maar dag tegen papa.', 'Say bye-bye to daddy.'],
      ['Ik zet een foto in de ouderapp.', 'I am putting a photo in the parent app.'],
    ],
    [['Wie haalt Sem vandaag op?', 'Who is picking Sem up today?'], ['Zijn oma. Ze staat op de lijst.', 'His grandma. She is on the list.']],
  ),
  lesson(
    'childsafety',
    'Safety in the group',
    [
      ['traphekje', 'het traphekje', 'the stair gate', '🚧'],
      ['vingerstrip', 'de vingerstrip', 'the finger guard (on a door, so fingers do not get stuck)', '🖐️'],
      ['verslikken', 'zich verslikken', 'to choke (food goes the wrong way)', '😣'],
      ['bult', 'de bult', 'the bump (on the head)', '🤕'],
      ['schaafwond', 'de schaafwond', 'the graze (the skin is scraped)', '🩹'],
      ['toezicht', 'het toezicht', 'the supervision (you watch the children)', '👀'],
    ],
    [
      ['Doe het traphekje altijd dicht.', 'Always close the stair gate.'],
      ['Ik leg wat ijs op de bult.', 'I am putting some ice on the bump.'],
      ['Sem verslikt zich. Ik help hem.', 'Sem is choking. I am helping him.'],
    ],
    [['Is Bo gevallen?', 'Did Bo fall?'], ['Ja, ze heeft een bult. Ik bel haar moeder.', 'Yes, she has a bump. I am calling her mother.']],
  ),
  lesson(
    'sickchild',
    'A sick child and allergies',
    [
      ['huiduitslag', 'de huiduitslag', 'the rash (red spots on the skin)', '🔴'],
      ['diarree', 'de diarree', 'the diarrhoea', '🚾'],
      ['overgeven', 'overgeven', 'to throw up, to vomit', '🤮'],
      ['allergielijst', 'de allergielijst', 'the allergy list', '📋'],
      ['adrenalinepen', 'de adrenalinepen', 'the adrenaline pen (a medicine pen for a strong allergy)', '💉'],
      ['temperaturen', 'temperaturen', 'to take the temperature', '🌡️'],
    ],
    [
      ['Sem heeft koorts. Ik bel zijn vader.', 'Sem has a fever. I am calling his father.'],
      ['Kijk voor het eten op de allergielijst.', 'Look at the allergy list before the meal.'],
      ['Geef nooit een medicijn zonder toestemming.', 'Never give a medicine without permission.'],
    ],
    [['Hoe gaat het met Jip?', 'How is Jip?'], ['Hij is erg warm. Ik ga hem temperaturen.', 'He is very warm. I am going to take his temperature.']],
  ),
  lesson(
    'grouprules',
    'The group and the rules',
    [
      ['pedagogischmedewerker', 'de pedagogisch medewerker', 'the childcare worker', '🧑‍🏫'],
      ['mentor', 'de mentor', 'the mentor (the worker who follows one child closely)', '🤝'],
      ['vierogenprincipe', 'het vierogenprincipe', 'the four-eyes rule (another adult can always see or hear you)', '👁️'],
      ['observeren', 'observeren', 'to observe (to watch carefully, and write it down)', '🔍'],
      ['peuter', 'de peuter', 'the toddler (a child of two or three)', '🧒'],
      ['groep', 'de groep', 'the group (the children who are together every day)', '🧑‍🧒'],
    ],
    [
      ['Ik ben de mentor van Lisa.', 'I am Lisa’s mentor.'],
      ['Een collega kan ons altijd zien of horen.', 'A colleague can always see or hear us.'],
      ['Ik maak me zorgen over Daan.', 'I am worried about Daan.'],
    ],
    [['Mag ik alleen met de groep naar buiten?', 'May I go outside alone with the group?'], ['Ja, maar zeg het eerst tegen een collega.', 'Yes, but tell a colleague first.']],
  ),
]);

// ---- Toilets, hotel rooms and machines (the owner's request, 23 November 2026) ----
// The second own unit of the sector Schoonmaak (src/content/sectors.ts): toilets and washbasins,
// hotel rooms (the bed, the towels, the room list), products and machines (the dose, the label,
// the scrubber-dryer), and offices early or late, alone in the building. In the path of a learner
// who chose Schoonmaak it comes right after "Schoonmaken"; in every other course it is appended at
// the very end (workUnits below), so no existing course changes. Already words of other lessons,
// used here in a sentence or the chat only: "de wc", "verstopt", "de verdieping", "de kraan",
// "het etiket", "de emmer", "de prullenbak", "het bureau" and "het licht". The drawings
// (placeholders for now): src/pictures/groupSchoonmaak2.tsx.

const housekeepingUnit = unit('housekeeping', 'Toilets, hotel rooms and machines', 'Sanitair, hotel en machines', '🛁', '#16808f', [
  lesson(
    'sanitary',
    'Toilets and washbasins',
    [
      ['wastafel', 'de wastafel', 'the washbasin (the sink in a bathroom or toilet)', '🚰'],
      ['toiletpot', 'de toiletpot', 'the toilet bowl', '🚽'],
      ['toiletborstel', 'de toiletborstel', 'the toilet brush', '🪥'],
      ['urinoir', 'het urinoir', 'the urinal', '🚹'],
      ['kalk', 'de kalk', 'the limescale (white stuff from water on taps and tiles)', '⚪'],
      ['ontstopper', 'de ontstopper', 'the plunger (a tool for a blocked toilet or drain)', '🪠'],
    ],
    [
      ['Ik doe eerst de wastafels, dan de toiletten.', 'I do the washbasins first, then the toilets.'],
      ['Er zit kalk op de kraan.', 'There is limescale on the tap.'],
      ['Het toilet op de eerste verdieping is verstopt.', 'The toilet on the first floor is blocked.'],
    ],
    [['Zijn de toiletten klaar?', 'Are the toilets done?'], ['Nog niet. Er is een toilet verstopt.', 'Not yet. One toilet is blocked.']],
  ),
  lesson(
    'hotelroom',
    'Hotel rooms',
    [
      ['laken', 'het laken', 'the sheet (on a bed)', '⬜'],
      ['kussensloop', 'de kussensloop', 'the pillowcase', '☁️'],
      ['dekbed', 'het dekbed', 'the duvet', '🛏️'],
      ['handdoek', 'de handdoek', 'the towel', '🧖'],
      ['kamerlijst', 'de kamerlijst', 'the room list (the rooms you must do today)', '📋'],
      ['opmaken', 'opmaken', 'to make (a bed)', '🛌'],
    ],
    [
      ['Ik maak het bed op met schone lakens.', 'I make the bed with clean sheets.'],
      ['Leg twee schone handdoeken in de badkamer.', 'Put two clean towels in the bathroom.'],
      ['Kamer twaalf is klaar. Ik ga naar dertien.', 'Room twelve is done. I am going to thirteen.'],
    ],
    [['Hoeveel kamers heb je nog?', 'How many rooms do you have left?'], ['Nog vier. Dan is mijn lijst klaar.', 'Four more. Then my list is done.']],
  ),
  lesson(
    'dosing',
    'Products and machines',
    [
      ['doseren', 'doseren', 'to measure out (to use the right amount of a product)', '⚖️'],
      ['maatbeker', 'de maatbeker', 'the measuring cup', '🥄'],
      ['sprayflacon', 'de sprayflacon', 'the spray bottle', '💦'],
      ['concentraat', 'het concentraat', 'the concentrate (a strong product that you mix with water)', '🫙'],
      ['veiligheidsblad', 'het veiligheidsblad', 'the safety data sheet (it says the dangers of a product, and what to do)', '📄'],
      ['schrobzuigmachine', 'de schrobzuigmachine', 'the scrubber-dryer (a machine that scrubs the floor and sucks it dry)', '🚜'],
    ],
    [
      ['Doe één dop in een emmer water.', 'Put one capful in a bucket of water.'],
      ['Lees eerst het etiket.', 'Read the label first.'],
      ['De schrobzuigmachine moet aan de lader.', 'The scrubber-dryer must go on the charger.'],
    ],
    [['Doe er wat meer middel in. Dan wordt het schoner.', 'Put a bit more product in. Then it gets cleaner.'], ['Nee, meer is niet beter. Ik gebruik de maatbeker.', 'No, more is not better. I use the measuring cup.']],
  ),
  lesson(
    'officenight',
    'Offices, early or late',
    [
      ['toetsenbord', 'het toetsenbord', 'the keyboard', '⌨️'],
      ['papierbak', 'de papierbak', 'the paper bin (for old paper)', '📰'],
      ['lichtschakelaar', 'de lichtschakelaar', 'the light switch', '💡'],
      ['pantry', 'de pantry', 'the pantry (the small kitchen in an office)', '🫖'],
      ['deurmat', 'de deurmat', 'the doormat (the mat at the entrance)', '🟫'],
      ['alleenwerken', 'alleen werken', 'to work alone (nobody else is in the building)', '🧍'],
    ],
    [
      ['Ik leeg de prullenbakken en de papierbak.', 'I empty the bins and the paper bin.'],
      ['Ik raak de papieren op het bureau niet aan.', 'I do not touch the papers on the desk.'],
      ['Ik doe het licht uit als ik klaar ben.', 'I switch off the light when I am finished.'],
    ],
    [['Werk je vanavond alleen in het gebouw?', 'Are you working alone in the building tonight?'], ['Ja. Ik stuur je een bericht als ik klaar ben.', 'Yes. I will send you a message when I am done.']],
  ),
]);

// ---- The kitchen and service (the owner's request, 23 November 2026) ----
// The second own unit of the sector Horeca: knives and cutting (the chef's orders), raw and cooked
// food and the allergen list, the dish room and the pass, and the courses and the bill. In the path
// of a learner who chose Horeca it comes right after "In de horeca"; in every other course it is
// appended at the very end. Already words of other lessons, used here in a sentence or the chat
// only: "het mes", "snijden", "de chef", "de koelcel", "de gluten", "het bord", "de tafel", "de
// gast", "de rekening" and "pinnen". The drawings (placeholders for now): src/pictures/groupHoreca2.tsx.

const cookingUnit = unit('cooking', 'The kitchen and service', 'De keuken en de bediening', '🧑‍🍳', '#a55a1c', [
  lesson(
    'knives',
    'Knives and cutting',
    [
      ['koksmes', 'het koksmes', 'the chef’s knife (a big kitchen knife)', '🔪'],
      ['dunschiller', 'de dunschiller', 'the vegetable peeler', '🥕'],
      ['schillen', 'schillen', 'to peel', '🥔'],
      ['hakken', 'hakken', 'to chop (to cut very small)', '🧅'],
      ['raspen', 'raspen', 'to grate', '🧀'],
      ['blokjes', 'de blokjes', 'the cubes (small square pieces)', '🎲'],
    ],
    [
      ['Snijd de wortels in blokjes.', 'Cut the carrots into cubes.'],
      ['Leg het mes niet in de gootsteen.', 'Do not put the knife in the sink.'],
      ['Hak de peterselie fijn.', 'Chop the parsley finely.'],
    ],
    [['Kun je de uien snijden?', 'Can you cut the onions?'], ['Ja, chef. In ringen of in blokjes?', 'Yes, chef. In rings or in cubes?']],
  ),
  lesson(
    'rawcooked',
    'Raw, cooked and allergens',
    [
      ['rauw', 'rauw', 'raw (not cooked)', '🍣'],
      ['gaar', 'gaar', 'cooked, done (ready to eat)', '🍗'],
      ['afdekken', 'afdekken', 'to cover (with a lid or foil)', '🫕'],
      ['kleurcode', 'de kleurcode', 'the colour code (one colour of board and knife for each kind of food)', '🎨'],
      ['allergenenlijst', 'de allergenenlijst', 'the allergen list (it says what is in each dish)', '📑'],
      ['glutenvrij', 'glutenvrij', 'gluten-free (without gluten)', '🌾'],
    ],
    [
      ['Rauw vlees gaat onderin de koelkast.', 'Raw meat goes at the bottom of the fridge.'],
      ['Is de kip al gaar?', 'Is the chicken done yet?'],
      ['Dek de bakken af in de koelcel.', 'Cover the containers in the cold store.'],
    ],
    [['Is deze saus glutenvrij?', 'Is this sauce gluten-free?'], ['Dat weet ik niet zeker. Ik kijk op de allergenenlijst.', 'I am not sure. I will check the allergen list.']],
  ),
  lesson(
    'pass',
    'The dish room and the pass',
    [
      ['pass', 'de pass', 'the pass (the counter where the plates wait for the waiter)', '🔔'],
      ['bon', 'de bon', 'the order ticket (the order from the waiter to the kitchen)', '🎫'],
      ['spoelkeuken', 'de spoelkeuken', 'the dish room (where the washing-up is done)', '🚿'],
      ['vaatwaskorf', 'de vaatwaskorf', 'the dish rack (the basket that goes into the dishwasher)', '🧺'],
      ['voorspoelen', 'voorspoelen', 'to pre-rinse (to rinse before the machine)', '💧'],
      ['warmhoudlamp', 'de warmhoudlamp', 'the heat lamp (it keeps the plates warm)', '🔆'],
    ],
    [
      ['Tafel acht staat op de pass.', 'Table eight is on the pass.'],
      ['Er komen twee nieuwe bonnen binnen.', 'Two new order tickets are coming in.'],
      ['Spoel de borden eerst voor.', 'Pre-rinse the plates first.'],
    ],
    [['Waar blijft tafel twaalf?', 'Where is table twelve?'], ['Het staat op de pass. Ik breng het nu.', 'It is on the pass. I am bringing it now.']],
  ),
  lesson(
    'bill',
    'Courses and the bill',
    [
      ['voorgerecht', 'het voorgerecht', 'the starter (the first course)', '🥗'],
      ['hoofdgerecht', 'het hoofdgerecht', 'the main course', '🍝'],
      ['nagerecht', 'het nagerecht', 'the dessert', '🍰'],
      ['reservering', 'de reservering', 'the reservation (a table booked before)', '📖'],
      ['pinapparaat', 'het pinapparaat', 'the card machine', '💳'],
      ['apartbetalen', 'apart betalen', 'to pay separately (each person pays for himself)', '➗'],
    ],
    [
      ['Heeft u gereserveerd?', 'Do you have a reservation?'],
      ['Wilt u samen of apart betalen?', 'Would you like to pay together or separately?'],
      ['Zal ik het hoofdgerecht nu brengen?', 'Shall I bring the main course now?'],
    ],
    [['Mogen we apart betalen?', 'May we pay separately?'], ['Ja hoor. Ik pak het pinapparaat.', 'Yes, sure. I will get the card machine.']],
  ),
]);

// ---- Personal care and home care (the owner's request, 23 November 2026) ----
// The second own unit of the sector Zorg: washing and dressing (dignity, asking first), observing
// and reporting (facts in the care file), home care (the key safe, the care plan) and lifting aids
// and safety. In the path of a learner who chose Zorg it comes right after "In de zorg"; in every
// other course it is appended at the very end. Already words of other lessons, used here in a
// sentence or the chat only: "wassen", "de cliënt", "de verpleegkundige", "de tillift", "het bed",
// "de rolstoel", "de rem" and "de sleutel". The drawings (placeholders for now):
// src/pictures/groupZorg2.tsx.

const careworkUnit = unit('carework', 'Personal care and home care', 'Verzorgen en thuiszorg', '🤲', '#8e44ad', [
  lesson(
    'washing',
    'Washing and dressing',
    [
      ['washandje', 'het washandje', 'the washcloth (a small cloth like a glove)', '🧤'],
      ['douchestoel', 'de douchestoel', 'the shower chair', '🚿'],
      ['tandenpoetsen', 'tandenpoetsen', 'to brush your teeth', '🪥'],
      ['kammen', 'kammen', 'to comb', '💇'],
      ['scheren', 'scheren', 'to shave', '🪒'],
      ['steunkous', 'de steunkous', 'the support stocking (a tight stocking for the legs)', '🧦'],
    ],
    [
      ['Is het water warm genoeg?', 'Is the water warm enough?'],
      ['Wilt u zelf uw gezicht wassen?', 'Would you like to wash your face yourself?'],
      ['Ik doe nu uw steunkousen aan.', 'I am putting on your support stockings now.'],
    ],
    [['Ik wil vandaag niet douchen.', 'I do not want to shower today.'], ['Dat is goed. Zal ik u aan de wastafel helpen?', 'That is fine. Shall I help you at the washbasin?']],
  ),
  lesson(
    'observing',
    'Observing and reporting',
    [
      ['rapporteren', 'rapporteren', 'to report (to write down what you saw, in the care file)', '🖊️'],
      ['zorgdossier', 'het zorgdossier', 'the care file (everything about the care of one client)', '📓'],
      ['drukplek', 'de drukplek', 'the pressure sore (a red spot from lying or sitting long)', '🔴'],
      ['huid', 'de huid', 'the skin', '✋'],
      ['plassen', 'plassen', 'to pee', '🚻'],
      ['vochtlijst', 'de vochtlijst', 'the fluid chart (how much a client drinks)', '💧'],
    ],
    [
      ['Mevrouw heeft een rode plek op haar hiel.', 'The lady has a red spot on her heel.'],
      ['Meneer heeft vandaag weinig gedronken.', 'The gentleman drank little today.'],
      ['Ik schrijf het in het zorgdossier.', 'I am writing it in the care file.'],
    ],
    [['Is er iets bijzonders met mevrouw Jansen?', 'Is there anything special about Mrs Jansen?'], ['Ja. Ze heeft vandaag bijna niet geplast.', 'Yes. She has hardly peed today.']],
  ),
  lesson(
    'homecare',
    'Home care',
    [
      ['thuiszorg', 'de thuiszorg', 'home care (care in the client’s own home)', '🏠'],
      ['sleutelkluis', 'de sleutelkluis', 'the key safe (a small box with a code, with the house key in it)', '🔐'],
      ['zorgplan', 'het zorgplan', 'the care plan (what care a client gets, and how)', '📋'],
      ['wijkverpleegkundige', 'de wijkverpleegkundige', 'the district nurse (the nurse of the home care team)', '👩‍⚕️'],
      ['mantelzorger', 'de mantelzorger', 'the family carer (a relative or friend who looks after the client)', '🫂'],
      ['alarmknop', 'de alarmknop', 'the alarm button (the client wears it, to call for help)', '🆘'],
    ],
    [
      ['Ik bel eerst aan. Dan pak ik de sleutel.', 'First I ring the bell. Then I take the key.'],
      ['Wat staat er in het zorgplan?', 'What is in the care plan?'],
      ['Ik ben vandaag een kwartier later.', 'I am a quarter of an hour late today.'],
    ],
    [['Wie is daar?', 'Who is there?'], ['Goedemorgen, de thuiszorg. Mag ik binnenkomen?', 'Good morning, it is home care. May I come in?']],
  ),
  lesson(
    'liftaids',
    'Lifting aids and safety',
    [
      ['glijlaken', 'het glijlaken', 'the slide sheet (a smooth sheet to move a client in bed)', '🛷'],
      ['tilband', 'de tilband', 'the sling (it goes under the client, for the hoist)', '🎗️'],
      ['stalift', 'de stalift', 'the standing hoist (it helps a client to stand up)', '🧍'],
      ['werkhoogte', 'de werkhoogte', 'the working height (the bed at the height of your hips)', '📏'],
      ['bedhek', 'het bedhek', 'the bed rail', '🚧'],
      ['transferplank', 'de transferplank', 'the transfer board (a board to slide from the bed to a chair)', '🪵'],
    ],
    [
      ['Zet het bed op werkhoogte.', 'Put the bed at working height.'],
      ['Staat de rolstoel op de rem?', 'Is the brake on the wheelchair?'],
      ['We doen dit met z’n tweeën.', 'We do this with two people.'],
    ],
    [['Kun je mevrouw even alleen omdraaien?', 'Can you turn the lady over on your own?'], ['Met het glijlaken lukt dat. Ik pak het even.', 'With the slide sheet I can. I will get it.']],
  ),
]);

// ---- Till, stock and closing (the owner's request, 23 November 2026) ----
// The second own unit of the sector Winkel: returns and the till, facing and the cold products,
// damage and theft (writing off, your own shopping, the bag check) and closing the shop (counting,
// the safe, a robbery). In the path of a learner who chose Winkel it comes right after "In de
// winkel"; in every other course it is appended at the very end. Already words of other lessons,
// used here in a sentence or the chat only: "het bonnetje", "geld terug", "kapot", "de
// houdbaarheidsdatum", "op slot" and "tellen". The drawings (placeholders for now):
// src/pictures/groupWinkel2.tsx.

const shopfloorUnit = unit('shopfloor', 'Till, stock and closing', 'Kassa, voorraad en sluiten', '🏪', '#1f8a70', [
  lesson(
    'returns',
    'Returns and the till',
    [
      ['terugbrengen', 'terugbrengen', 'to bring back (a product to the shop)', '🔄'],
      ['klantenkaart', 'de klantenkaart', 'the customer card (a card to save points)', '🎴'],
      ['statiegeld', 'het statiegeld', 'the deposit (money back for an empty bottle or can)', '🍾'],
      ['kassalade', 'de kassalade', 'the till drawer (the drawer with the money)', '🗄️'],
      ['streepjescode', 'de streepjescode', 'the barcode', '📟'],
      ['tegoedbon', 'de tegoedbon', 'the credit note (a paper to spend in the shop later)', '🎟️'],
    ],
    [
      ['Spaart u met de klantenkaart?', 'Do you collect points with the customer card?'],
      ['De streepjescode doet het niet.', 'The barcode does not work.'],
      ['Wilt u het geld terug of een tegoedbon?', 'Would you like the money back or a credit note?'],
    ],
    [['Ik wil deze trui terugbrengen.', 'I want to bring this jumper back.'], ['Dat kan. Heeft u het bonnetje nog?', 'That is possible. Do you still have the receipt?']],
  ),
  lesson(
    'facing',
    'Facing and the cold products',
    [
      ['facen', 'facen', 'to face up (to pull the products to the front, label forward)', '🔝'],
      ['afprijzen', 'afprijzen', 'to mark down (to give a lower price)', '🏷️'],
      ['koelvak', 'het koelvak', 'the fridge shelf (the cold shelf in a shop)', '🧊'],
      ['diepvries', 'de diepvries', 'the freezer', '❄️'],
      ['uitpakken', 'uitpakken', 'to unpack', '📦'],
      ['schapkaartje', 'het schapkaartje', 'the shelf label (the price card on the shelf)', '💲'],
    ],
    [
      ['Doe eerst het koelvak en dan de rest.', 'Do the fridge shelf first and then the rest.'],
      ['Zet alles netjes naar voren.', 'Put everything neatly to the front.'],
      ['Prijs de producten van vandaag af.', 'Mark down today’s products.'],
    ],
    [['Ben je klaar met het koelvak?', 'Are you done with the fridge shelf?'], ['Bijna. Ik moet nog facen.', 'Almost. I still have to face up.']],
  ),
  lesson(
    'shrink',
    'Damage and theft',
    [
      ['derving', 'de derving', 'the shrink (what the shop loses: broken, old or stolen products)', '📉'],
      ['afschrijven', 'afschrijven', 'to write off (to register a product as lost)', '✍️'],
      ['personeelsaankoop', 'de personeelsaankoop', 'the staff purchase (what you buy in your own shop)', '🧾'],
      ['tassencontrole', 'de tassencontrole', 'the bag check', '👜'],
      ['kassamedewerker', 'de kassamedewerker', 'the cashier', '🧑‍💼'],
      ['winkelwagen', 'de winkelwagen', 'the shopping trolley', '🛒'],
    ],
    [
      ['Deze pot is kapot. Ik schrijf hem af.', 'This jar is broken. I am writing it off.'],
      ['Ik reken mijn boodschappen af bij een collega.', 'I pay for my shopping at a colleague’s till.'],
      ['Er staat een volle winkelwagen bij de uitgang.', 'There is a full trolley by the exit.'],
    ],
    [['Mag ik even in je tas kijken?', 'May I have a look in your bag?'], ['Ja hoor. Hier is mijn bonnetje.', 'Yes, sure. Here is my receipt.']],
  ),
  lesson(
    'shopclose',
    'Closing the shop',
    [
      ['sluitingstijd', 'de sluitingstijd', 'the closing time', '🕘'],
      ['rolluik', 'het rolluik', 'the roller shutter', '🔽'],
      ['kasverschil', 'het kasverschil', 'the cash difference (more or less money in the till than there should be)', '❓'],
      ['kluis', 'de kluis', 'the safe (a strong box for money)', '🏦'],
      ['overval', 'de overval', 'the robbery (someone takes money with threats)', '🦹'],
      ['achterdeur', 'de achterdeur', 'the back door', '🚪'],
    ],
    [
      ['Over tien minuten gaan we dicht.', 'We close in ten minutes.'],
      ['We tellen de kassa met z’n tweeën.', 'We count the till with two people.'],
      ['Is de achterdeur op slot?', 'Is the back door locked?'],
    ],
    [['Mag ik nog even snel naar binnen?', 'May I quickly come in?'], ['Sorry, we zijn gesloten. Morgen zijn we om acht uur open.', 'Sorry, we are closed. Tomorrow we open at eight.']],
  ),
]);

// ---- Temp agency work (the owner's request, 23 November 2026) ----
// A basis unit for everyone (most learners work through an agency), in the theme "Werk vinden",
// right after "Werk en contract" (workUnits below): the agency and the hirer (de inlener), the
// contract and its phases (A, B and C of the uitzend-cao), pay and deductions (the same pay as the
// hirer's own workers; from the minimum wage only rent and health insurance), and housing through
// the agency and where to get help. Its tips state rights: each claim has its ⚖️ note in
// src/content/workTips.ts and a section in docs/juridische-check.md. Belgium: uitzendwerk is
// regulated otherwise there (interimkantoor, PC 322, no phases): the unit is C in
// src/content/taalBe/inventory.ts, NL-only until a Belgian version is written. Already words of
// other lessons, used here in a sentence or the chat only: "het uitzendbureau", "de
// uitzendkracht", "de intercedent", "de opdracht", "het contract", "de loonstrook", "het
// minimumloon", "de huur", "het huurcontract", "de vakbond" and "anoniem". The drawings
// (placeholders for now): src/pictures/groupUitzend.tsx.

const uitzendUnit = unit('uitzend', 'Temp agency work', 'Werken via een uitzendbureau', '🔁', '#2e5c9a', [
  lesson(
    'hirer',
    'The agency and the hirer',
    [
      ['inlener', 'de inlener', 'the hirer (the company where the agency sends you to work)', '🏭'],
      ['vestiging', 'de vestiging', 'the branch (the office of the agency in your town)', '🏢'],
      ['intakegesprek', 'het intakegesprek', 'the intake interview (the first talk at the agency)', '🗣️'],
      ['opstapplaats', 'de opstapplaats', 'the pick-up point (where the agency’s bus picks you up)', '🚏'],
      ['bedrijfsregels', 'de bedrijfsregels', 'the company rules (the rules of the hirer)', '📜'],
      ['aanspreekpunt', 'het aanspreekpunt', 'the contact person (the person you go to with questions)', '☝️'],
    ],
    [
      ['Morgen werk je bij een nieuwe inlener.', 'Tomorrow you work at a new hirer.'],
      ['Wie is hier mijn aanspreekpunt?', 'Who is my contact person here?'],
      ['De bus vertrekt om zes uur bij de opstapplaats.', 'The bus leaves the pick-up point at six.'],
    ],
    [['Kun je morgen bij een nieuwe inlener beginnen?', 'Can you start at a new hirer tomorrow?'], ['Ja. Hoe laat moet ik er zijn?', 'Yes. What time must I be there?']],
  ),
  lesson(
    'phases',
    'Your contract and the phases',
    [
      ['fase', 'de fase', 'the phase (a step in your agency contract: A, B or C)', '🅰️'],
      ['uitzendbeding', 'het uitzendbeding', 'the agency clause (your work can stop when the hirer no longer needs you)', '✂️'],
      ['aflopen', 'aflopen', 'to end, to run out (a contract)', '⌛'],
      ['doorwerken', 'doorwerken', 'to keep working (at the same place)', '▶️'],
      ['vastecontract', 'het vaste contract', 'the permanent contract (a contract without an end date)', '🖊️'],
      ['onderbreking', 'de onderbreking', 'the break (a time without work between two contracts)', '⏸️'],
    ],
    [
      ['In welke fase zit ik nu?', 'Which phase am I in now?'],
      ['Mijn contract loopt volgende week af.', 'My contract ends next week.'],
      ['Kan ik hier blijven doorwerken?', 'Can I keep working here?'],
    ],
    [['Je opdracht stopt vrijdag.', 'Your assignment stops on Friday.'], ['Oké. Heeft u ander werk voor mij?', 'Okay. Do you have other work for me?']],
  ),
  lesson(
    'deductions',
    'Pay and deductions',
    [
      ['inhouding', 'de inhouding', 'the deduction (money taken off your pay)', '➖'],
      ['vastekracht', 'de vaste kracht', 'the permanent worker (a worker employed by the hirer itself)', '🧑‍🏭'],
      ['vervoer', 'het vervoer', 'the transport (the bus or van to work)', '🚐'],
      ['schriftelijk', 'schriftelijk', 'in writing (on paper or in an email)', '📝'],
      ['navragen', 'navragen', 'to check, to ask about (to find out if something is right)', '🔍'],
      ['brutoloon', 'het brutoloon', 'the gross pay (your pay before tax and deductions)', '💰'],
    ],
    [
      ['Wat is deze inhouding op mijn loonstrook?', 'What is this deduction on my payslip?'],
      ['Verdien ik hetzelfde als de vaste krachten?', 'Do I earn the same as the permanent workers?'],
      ['Dat wil ik eerst op papier zien.', 'I want to see that on paper first.'],
    ],
    [['We houden de kosten van de bus in op je loon.', 'We take the cost of the bus off your pay.'], ['Mag dat? Dat vraag ik eerst na.', 'Is that allowed? I will check that first.']],
  ),
  // "You break something" (l.breaking, 28 December 2026, the owner's request): who pays for damage at
  // work, and what liability insurance is for in your own time. Right after l.deductions, which is full
  // (pay, costs and health insurance). Already words of other lessons, used here in a sentence or the
  // chat only: "de schade" (l.vancheck), "per ongeluk" and "gebeurd" (l.happened), "kapot", "melden",
  // "de scanner" and "gevallen". Belgium: other rules (Arbeidsovereenkomstenwet art. 18), so NL-only.
  lesson(
    'breaking',
    'You break something',
    [
      ['latenvallen', 'laten vallen', 'to drop (something falls out of your hands)', '🫳'],
      ['metopzet', 'met opzet', 'on purpose (you wanted to do it)', '😈', false],
      ['kapotmaken', 'kapotmaken', 'to break (make something broken)', '🔨', false],
      ['aansprakelijk', 'aansprakelijk', 'liable (you must pay for the damage)', '⚖️', false],
      ['aansprakelijkheidsverzekering', 'de aansprakelijkheidsverzekering', 'the liability insurance (it pays if you break something of someone else in your free time)', '☂️', 'hook'],
      ['verstandig', 'verstandig', 'sensible (a good idea)', '💡', false],
    ],
    [
      ['Ik heb per ongeluk iets kapotgemaakt.', 'I have broken something by accident.'],
      ['Ik wil de schade meteen melden.', 'I want to report the damage straight away.'],
      ['Wie betaalt de schade?', 'Who pays for the damage?'],
    ],
    [['Wat is er gebeurd?', 'What has happened?'], ['De scanner is gevallen. Hij is kapot.', 'The scanner fell. It is broken.']],
  ),
  lesson(
    'agencyhome',
    'Housing and help',
    [
      ['huisvesting', 'de huisvesting', 'the housing (a place to live, arranged by the agency)', '🏘️'],
      ['huisgenoot', 'de huisgenoot', 'the housemate (a person who lives in the same house)', '🧑‍🤝‍🧑'],
      ['huisregels', 'de huisregels', 'the house rules (the rules of the house where you live)', '📃'],
      ['huismeester', 'de huismeester', 'the housing manager (the person who looks after the house)', '🧑‍🔧'],
      ['meldpunt', 'het meldpunt', 'the reporting point (a place where you can report a problem)', '📣'],
      ['advies', 'het advies', 'the advice', '💬'],
    ],
    [
      ['Ik wil een eigen huurcontract.', 'I want my own rental contract.'],
      ['Er is schimmel in de badkamer.', 'There is mould in the bathroom.'],
      ['Ik bel de vakbond voor advies.', 'I am calling the union for advice.'],
    ],
    [['Je moet vrijdag uit de woning.', 'You must leave the house on Friday.'], ['Dat is heel kort. Ik vraag eerst advies.', 'That is very short. I will ask for advice first.']],
  ),
  // The VOG (Verklaring Omtrent het Gedrag), 23 November 2026 (the owner's request): a fifth lesson,
  // because the agency or the hirer is where most learners first meet it, and a new lesson keeps every
  // translated text of the unit as it is (five lessons are allowed: u.social, u.health and u.afbouw
  // have five too). Not a safety topic, so not in "Veiligheid op het werk" (u.safework). Its three
  // sentences are where a worker meets the VOG: care, child care (with the personenregister) and
  // security (the beveiligerspas). They are not a fourth sentence in a lesson of u.carework,
  // u.daycare or u.guarding: a lesson there would get 22 exercises (at most 21, tests/workTurn.test.ts),
  // and replacing a sentence would drop a translated id. Belgium: no VOG (an uittreksel
  // uit het strafregister); the unit is NL-only there (src/content/taalBe/inventory.ts). The tip
  // c.vog has its ⚖️ notes in src/content/workTips.ts and a section in docs/juridische-check.md.
  lesson(
    'vog',
    'Your past: the VOG',
    [
      ['vog', 'de VOG', 'the certificate of conduct (VOG: a paper from the government that says your past is no problem for this job)', '📜'],
      ['strafblad', 'het strafblad', 'the criminal record (the file of the justice system about crimes you were punished for or suspected of)', '📁', false],
      ['screening', 'de screening', 'the background check (a check of your past before you start)', '🔎', false],
      ['personenregister', 'het personenregister', 'the register for child care (everyone who works in child care must be in it)', '🗂️', false],
      ['beveiligerspas', 'de beveiligerspas', 'the security guard pass (the card you need to work as a guard)', '🪪'],
      ['verleden', 'het verleden', 'the past', '⏮️', false],
    ],
    [
      // ⚖️ check: a care provider asks a new worker with client contact for a VOG ⚖️ (Wkkgz art. 4
      // lid 1 onder c; "bijna altijd" because there are exceptions).
      ['In de zorg vragen ze bijna altijd een VOG.', 'In care work they almost always ask for a VOG.'],
      // ⚖️ check: in child care you need a VOG and must be in the personenregister kinderopvang before
      // you start ⚖️ (Wet kinderopvang art. 1.48d and 1.50 lid 2; the same as r.l.kinderopvang.1).
      ['Ik heb een VOG en ik sta in het personenregister.', 'I have a VOG and I am in the register for child care.'],
      // ⚖️ check: a guard works only with a beveiligerspas, given after a screening by the police ⚖️
      // (Wpbr art. 7; the same as r.l.beveiliging.1 in src/content/regels/units/sector2.ts).
      ['Ik krijg mijn beveiligerspas na de screening.', 'I get my security guard pass after the screening.'],
    ],
    [['Het uitzendbureau vraagt een VOG. Heb je die al?', 'The agency asks for a VOG. Do you have one yet?'], ['Nee. Ik wacht nog op de mail van Justis.', 'No. I am still waiting for the e-mail from Justis.']],
  ),
]);

// ---- Safety at work (the owner's request, 23 November 2026) ----
// A basis unit for everyone, in the theme "Veilig werken" next to "Veiligheid" and "Als het misgaat"
// (src/content/themes.ts), appended at the very end of the course (workUnits below) so that no
// existing course changes. It teaches some of the words a learner meets in safe work and on a VCA
// course that the course did not have yet: the safety signs (colour and shape), hazardous
// substances, fire, and the permit to work, the confined space and lifting. It is NOT a VCA course
// and says so (the owner's rule: no promise to pass, no "practise for the exam"): the tip of
// l.safetysigns explains what VCA is and says that these lessons teach words, and that VCA is a
// course and an exam. Already words of other lessons, used here in a sentence or the chat only:
// "de nooduitgang" (l.danger), "het gevarensymbool" (l.hazardous), "het etiket" (l.quality),
// "het veiligheidsblad" (l.dosing), "de olie" (l.carjob), "de brandblusser" (l.alarm) and "de
// prullenbak"; "de tank" and "zakken" in a line only. "de werkvergunning" is a word twice: the
// work permit for foreign workers (w.werkvergunning, l.permit) and here the permit to work for
// dangerous work (w.werkvergunningveilig): its English says it is not your papers. The signs are the
// same all over the EU, so the unit is A in Belgium (src/content/taalBe/inventory.ts). The drawings
// (placeholders for now): src/pictures/groupVeilig2.tsx.
// 29 November 2026 (feedback of a coach of MaastrichtMaakt, 26 November): l.safetysigns no longer
// teaches the names of the kinds of sign (verbodsbord, gebodsbord, waarschuwingsbord, reddingsbord,
// brandbord), which nobody says on the work floor, but words a learner sees on the signs and hears:
// verboden toegang, de oordoppen, hoogspanning, de pijl, alleen voor personeel. The words of the
// green signs (de nooduitgang, de EHBO, de AED, de verzamelplaats, de oogdouche) are already words of
// other lessons. In l.firefight "ruiken" ("Ik ruik brand.") replaced "de branddriehoek", a VCA-exam
// word; the tip still explains the fire triangle.

const safeworkUnit = unit('safework', 'Safety at work', 'Veiligheid op het werk', '⚠️', '#b7791f', [
  lesson(
    'safetysigns',
    'Safety signs',
    [
      ['verbodentoegang', 'verboden toegang', 'no entry (a red round sign on a door or a fence: you may not go in)', '⛔'],
      ['oordoppen', 'de oordoppen', 'the earplugs (a blue round sign with ears says: wear them here)', '🔇'],
      ['hoogspanning', 'hoogspanning', 'high voltage (a yellow sign with a black lightning bolt: danger, electricity)', '⚡'],
      ['pijl', 'de pijl', 'the arrow (on a green sign it shows the way out)', '➡️'],
      ['alleenpersoneel', 'alleen voor personeel', 'staff only (a sign on a door: only people who work here may go in)', '🚪', 'hook'],
      ['pictogram', 'het pictogram', 'the pictogram (a simple picture that says something without words)', '🖼️', 'hook'],
    ],
    [
      ['Een rood rond bord betekent: dat mag niet.', 'A red round sign means: that is not allowed.'],
      ['Een blauw bord zegt wat je moet doen.', 'A blue sign says what you must do.'],
      ['Volg de groene pijlen naar de nooduitgang.', 'Follow the green arrows to the emergency exit.'],
    ],
    [['Wat betekent dit gele bord?', 'What does this yellow sign mean?'], ['Pas op, hoogspanning. Niet aankomen.', 'Watch out, high voltage. Do not touch.']],
  ),
  lesson(
    'substances',
    'Hazardous substances',
    [
      ['stofmasker', 'het stofmasker', 'the dust mask (it covers your nose and mouth)', '😷'],
      ['giftig', 'giftig', 'toxic, poisonous', '💀'],
      ['bijtend', 'bijtend', 'corrosive (it burns your skin or eats into metal)', '🫗'],
      ['drinkfles', 'de drinkfles', 'the drinks bottle', '🥤'],
      ['opbergen', 'opbergen', 'to put away (in its own place, for example a cupboard that locks)', '📦'],
      ['dop', 'de dop', 'the cap (of a bottle or a can)', '🔘'],
    ],
    [
      ['Kijk eerst naar het gevarensymbool op het etiket.', 'First look at the hazard symbol on the label.'],
      ['Giet het nooit in een drinkfles.', 'Never pour it into a drinks bottle.'],
      ['Hier moet je een stofmasker dragen.', 'You must wear a dust mask here.'],
    ],
    [['Is dit middel giftig?', 'Is this product toxic?'], ['Dat staat op het veiligheidsblad. Ik zoek het op.', 'That is on the safety data sheet. I will look it up.']],
  ),
  lesson(
    'firefight',
    'Fire',
    [
      ['ruiken', 'ruiken', 'to smell (for example smoke)', '👃'],
      ['zuurstof', 'de zuurstof', 'the oxygen (in the air; fire needs it)', '🫧', 'hook'],
      ['blussen', 'blussen', 'to put out (a fire)', '💦'],
      ['blusdeken', 'de blusdeken', 'the fire blanket', '🧣'],
      ['openvuur', 'open vuur', 'open fire (a flame, for example from a lighter or a gas burner)', '🔥'],
      ['brandslang', 'de brandslang', 'the fire hose (on a reel in the wall)', '🚒'],
    ],
    [
      ['Gooi nooit water op brandende olie.', 'Never throw water on burning oil.'],
      ['Alleen een klein brandje blus je zelf.', 'You only put out a small fire yourself.'],
      ['Leg de blusdeken over de pan.', 'Put the fire blanket over the pan.'],
    ],
    [['Er is brand in de prullenbak!', 'There is a fire in the bin!'], ['Het is klein. Ik pak de brandblusser.', 'It is small. I will get the fire extinguisher.']],
  ),
  lesson(
    'permitwork',
    'Permits, confined spaces and lifting',
    [
      ['werkvergunningveilig', 'de werkvergunning', 'the permit to work (a safety paper for dangerous work: what, where and which dangers; not your residence or work papers)', '📋'],
      ['beslotenruimte', 'de besloten ruimte', 'the confined space (a tank, a pit or a sewer: small, with little fresh air)', '🛢️'],
      ['gasmeting', 'de gasmeting', 'the gas test (you measure the air before you go in)', '📟'],
      ['mangatwacht', 'de mangatwacht', 'the hole watch (the person who stays outside at the opening, keeps contact and raises the alarm)', '🧍'],
      ['signaalgever', 'de signaalgever', 'the banksman (the person who gives the crane driver hand signs)', '🙋'],
      ['hijsen', 'hijsen', 'to lift (a load with a crane)', '🏗️'],
    ],
    [
      ['Zonder werkvergunning beginnen we niet.', 'We do not start without a permit to work.'],
      ['We doen eerst een gasmeting. Dan pas gaan we de besloten ruimte in.', 'We do a gas test first. Only then do we go into the confined space.'],
      ['Kijk naar de signaalgever: hijsen, zakken, stop.', 'Watch the banksman: lift, lower, stop.'],
    ],
    [['Wie blijft er buiten bij de tank?', 'Who stays outside at the tank?'], ['Ik. Ik ben de mangatwacht.', 'Me. I am the hole watch.']],
  ),
  // "Working at height" (l.height, 5 December 2026, the owner's request: more on safety). Falling from
  // a height is one of the biggest causes of serious accidents at work. The words of climbing a
  // ladder safely and of the edge. Already words of other lessons, used here in a sentence or the
  // chat only: "de ladder" and "de steiger" (l.tools), "de valbeveiliging" (l.site), "vasthouden"
  // (l.putdown). "de trap" (the stepladder) is in the tip of l.repairs, which says "never a chair":
  // this lesson is about the ladder at work and the edge. The drawings: src/pictures/groupHoogte.tsx.
  lesson(
    'height',
    'Working at height',
    [
      ['klimmen', 'klimmen', 'to climb (up a ladder or a scaffold)', '🧗'],
      ['trede', 'de trede', 'the step (of a ladder: the part you stand on)', '🪜'],
      ['leuning', 'de leuning', 'the railing (you hold on to it, and it stops you from falling)', '🚧'],
      ['wiebelen', 'wiebelen', 'to wobble (it moves, it does not stand firm)', '〰️'],
      ['rand', 'de rand', 'the edge (of a roof, a floor or a hole: you can fall off it)', '⬇️'],
      ['hoogwerker', 'de hoogwerker', 'the aerial work platform (a machine with a basket that lifts you up)', '🏗️'],
    ],
    [
      ['Sta niet op de bovenste treden.', 'Do not stand on the top steps.'],
      ['Hier is geen leuning. Blijf weg van de rand.', 'There is no railing here. Stay away from the edge.'],
      ['Dit werk duurt lang. We nemen de hoogwerker.', 'This work takes long. We take the aerial work platform.'],
    ],
    [['De ladder wiebelt. Houd je hem even vast?', 'The ladder wobbles. Will you hold it for a moment?'], ['Ja. Ik houd hem vast tot je beneden bent.', 'Yes. I will hold it until you are down.']],
  ),
]);

// ---- Operator in the process industry (the owner's request, 23 November 2026) ----
// The fourth own unit of the sector Productie (src/content/sectors.ts), for the plants that run
// day and night: a paper machine, a kiln, a glass furnace, a mixing hall, a steel line. The owner
// looked at the manufacturers of Maastricht Maakt and their dual track for status holders: they
// look most for operators and maintenance staff. The round and the control room, a fault, shifts
// and nights, and heat, steam and dust. General on purpose (no company names), so every plant
// recognises it. In the path of a learner who chose Productie it comes right after "Assemblage en
// montage"; in every other course it is appended at the very end (workUnits below), so no
// existing course changes. Already words of other lessons, used here in a sentence or the chat
// only: "de ronde", "de temperatuur", "het scherm", "het alarm" and "opschrijven" (l.plantround);
// "de storing", "de ploegleider", "het slot", "de monteur" and "draaien" (l.plantfault); "de
// nachtdienst", "de overdracht", "het logboek", "op tijd" and "gebeuren" (l.shiftwork); "de
// hitte", "het stofmasker", "de afzuiging", "de vonk" and "de drinkfles" (l.heatdust). The safety
// facts of the sentences and the tips have a ⚖️ note in ./workTips.ts and a section in
// docs/juridische-check.md. The drawings (placeholders for now): src/pictures/groupProces.tsx.

const processUnit = unit('process', 'Operator in the process industry', 'Operator in de procesindustrie', '🏭', '#5b6770', [
  lesson(
    'plantround',
    'The round and the control room',
    [
      ['controlekamer', 'de controlekamer', 'the control room (where operators watch the whole plant on screens)', '🖥️'],
      ['operator', 'de operator', 'the operator (the person who runs and watches the machines of a plant)', '🧑‍🏭'],
      ['drukmeter', 'de drukmeter', 'the pressure gauge (a round meter with a needle)', '🧭'],
      ['niveau', 'het niveau', 'the level (how full a tank or a silo is)', '📶'],
      ['snelheid', 'de snelheid', 'the speed (how fast a line or a machine runs)', '🏎️'],
      ['alarmmelding', 'de alarmmelding', 'the alarm message (a warning on the screen that something is wrong)', '🚨'],
    ],
    [
      ['Ik loop mijn ronde.', 'I am walking my round.'],
      ['De druk is te hoog.', 'The pressure is too high.'],
      ['Ik schrijf de waarde op.', 'I write down the value.'],
    ],
    [['Waarom staat er een alarm op het scherm?', 'Why is there an alarm on the screen?'], ['Het niveau in tank twee is te hoog.', 'The level in tank two is too high.']],
  ),
  lesson(
    'plantfault',
    'A fault',
    [
      ['stilstand', 'de stilstand', 'the standstill (the line stops, and nothing is made)', '⏸️'],
      ['opstarten', 'opstarten', 'to start up (a machine or a line, step by step)', '▶️'],
      ['stilzetten', 'stilzetten', 'to shut down (to stop a machine the right way)', '⏹️'],
      ['technischedienst', 'de technische dienst', 'the maintenance department (the TD: they repair the machines)', '🛠️'],
      ['onderhoudsmonteur', 'de onderhoudsmonteur', 'the maintenance technician', '🧑‍🔧'],
      ['resetten', 'resetten', 'to reset (to clear a fault on the screen or the panel)', '🔃'],
    ],
    [
      ['Bij een storing bel ik de ploegleider.', 'When there is a fault, I call the shift leader.'],
      ['Grijp nooit in een draaiende machine.', 'Never reach into a running machine.'],
      ['De technische dienst komt eraan.', 'The maintenance department is on its way.'],
    ],
    [['Mag ik de lijn weer opstarten?', 'May I start up the line again?'], ['Nee, wacht. Het slot van de monteur zit er nog op.', 'No, wait. The mechanic’s lock is still on it.']],
  ),
  lesson(
    'shiftwork',
    'Shifts and nights',
    [
      ['ploeg', 'de ploeg', 'the shift team (the group that works the same shifts)', '👥'],
      ['ploegwissel', 'de ploegwissel', 'the shift change (one team goes home, the next team starts)', '🔀'],
      ['volcontinu', 'volcontinu', 'around the clock (the plant runs day and night, every day of the week)', '🕛'],
      ['overdagslapen', 'overdag slapen', 'to sleep in the daytime (after a night shift)', '😴'],
      ['broodtrommel', 'de broodtrommel', 'the lunch box', '🍱'],
      ['aflosser', 'de aflosser', 'the relief (the colleague who takes over your place)', '🚶'],
    ],
    [
      ['Onze fabriek draait volcontinu.', 'Our plant runs around the clock.'],
      ['Schrijf het in het logboek voor de volgende ploeg.', 'Write it in the logbook for the next shift team.'],
      ['Ik ben op tijd voor de overdracht.', 'I am on time for the handover.'],
    ],
    [['Wat is er vannacht gebeurd?', 'What happened last night?'], ['Pomp drie viel uit. Het staat in het logboek.', 'Pump three stopped. It is in the logbook.']],
  ),
  lesson(
    'heatdust',
    'Heat, steam and dust',
    [
      ['smeltoven', 'de smeltoven', 'the furnace (a very hot oven that melts glass or metal)', '🌋'],
      ['stoom', 'de stoom', 'the steam (very hot water vapour)', '♨️'],
      ['stoomleiding', 'de stoomleiding', 'the steam pipe (it is hot, also when you see no steam)', '〰️'],
      ['hittekleding', 'de hittekleding', 'the heat-protective clothing', '🧑‍🚒'],
      ['kwartsstof', 'het kwartsstof', 'the quartz dust (very fine dust from clay, sand or stone; it damages your lungs)', '🌫️'],
      ['explosiegevaar', 'het explosiegevaar', 'the danger of explosion (dust or vapour in the air can explode; a yellow sign with EX)', '🧨'],
    ],
    [
      ['Drink vaak water bij de smeltoven.', 'Drink water often near the furnace.'],
      ['Kwartsstof zie je niet. Zet je stofmasker op.', 'You cannot see quartz dust. Put on your dust mask.'],
      ['Hier is explosiegevaar: geen vonken.', 'There is a danger of explosion here: no sparks.'],
    ],
    [['Mag mijn telefoon mee in deze zone?', 'May my phone come into this zone?'], ['Nee. Hier is explosiegevaar.', 'No. There is a danger of explosion here.']],
  ),
]);

// ---- In the shop, and Time, money and measures (docs/entree-aanvulling.md, part 5) ----
// Basis units (no sector of their own), after the sector units: the course of every existing
// sector keeps its order, the two units come at the end of it.

const shopUnit = unit('shop', 'In the shop', 'In de winkel', '🛒', '#2a9d8f', [
  lesson(
    'shelves',
    'Shelves and stock',
    [
      ['schap', 'het schap', 'the shelf (in a shop)', '🗃️'],
      ['vakkenvullen', 'vakken vullen', 'to stock the shelves', '🥫'],
      ['voorraad', 'de voorraad', 'the stock', '📦'],
      ['houdbaarheidsdatum', 'de houdbaarheidsdatum', 'the best-before date', '📅'],
      ['prijskaartje', 'het prijskaartje', 'the price tag', '🏷️'],
      ['achteraan', 'achteraan', 'at the back', '🔙', 'hook'],
    ],
    [
      ['Zet de nieuwe producten achteraan.', 'Put the new products at the back.'],
      ['Dit product is over de datum.', 'This product is past its date.'],
      ['Is er nog voorraad?', 'Is there any stock left?'],
    ],
    [['Waar vind ik de rijst?', 'Where can I find the rice?'], ['In gang vier. Ik loop even met u mee.', 'In aisle four. I will walk there with you.']],
  ),
  lesson(
    'checkout',
    'At the checkout',
    [
      ['klant', 'de klant', 'the customer', '🛍️'],
      ['kassa', 'de kassa', 'the checkout, the till', '🏪'],
      ['wisselgeld', 'het wisselgeld', 'the change (money you give back)', '🫴'],
      ['bonnetje', 'het bonnetje', 'the receipt', '🧾'],
      ['pinnen', 'pinnen', 'to pay by card', '💳'],
      ['contant', 'contant', 'in cash', '💶'],
    ],
    [
      ['Wilt u pinnen of contant betalen?', 'Would you like to pay by card or in cash?'],
      ['Hier is uw wisselgeld.', 'Here is your change.'],
      ['Mag ik even uw ID zien?', 'May I see your ID, please?'],
    ],
    [['Kan ik hier pinnen?', 'Can I pay by card here?'], ['Ja hoor, dat kan.', 'Yes, sure, you can.']],
  ),
  // "Helping a customer" (l.shophelp, 14 November 2026, the owner's request: every sector unit grows to four lessons).
  lesson(
    'shophelp',
    'Helping a customer',
    [
      ['aanbieding', 'de aanbieding', 'the special offer (cheaper for a short time)', '🔖'],
      ['korting', 'de korting', 'the discount (you pay less)', '💸'],
      ['uitverkocht', 'uitverkocht', 'sold out', '🚫'],
      ['magazijn', 'het magazijn', 'the stockroom, the warehouse', '📦'],
      ['tas', 'de tas', 'the bag', '🛍️'],
      ['bestellen', 'bestellen', 'to order', '📝'],
    ],
    [
      ['Dat is helaas uitverkocht.', 'Sorry, that is sold out.'],
      ['Wilt u er een tas bij?', 'Would you like a bag with it?'],
      ['Deze koffie is in de aanbieding.', 'This coffee is on special offer.'],
    ],
    [['Hebt u nog melk?', 'Do you have any milk left?'], ['Ik kijk even voor u in het magazijn.', 'I will have a look in the stockroom for you.']],
  ),
  lesson(
    'shoptrouble',
    'Difficult moments',
    [
      ['bedrijfsleider', 'de bedrijfsleider', 'the store manager', '🧑‍💼'],
      ['beveiliger', 'de beveiliger', 'the security guard', '💂'],
      ['dief', 'de dief', 'the thief', '🥷'],
      ['stelen', 'stelen', 'to steal', '🫳'],
      ['schreeuwen', 'schreeuwen', 'to shout', '🗣️'],
      ['geldterug', 'geld terug', 'money back', '↩️'],
    ],
    [
      ['Ik haal de bedrijfsleider erbij.', 'I will get the store manager.'],
      ['Wilt u niet schreeuwen, alstublieft?', 'Please do not shout.'],
      ['Ik denk dat iemand iets steelt.', 'I think someone is stealing something.'],
    ],
    [['Ik wil nu mijn geld terug!', 'I want my money back now!'], ['Ik begrijp het. Ik haal even mijn collega.', 'I understand. I will get my colleague.']],
  ),
]);

/**
 * Words that sound alike (Word.pair, as in src/content/sounds.ts): each knows the other, so a
 * choice about one of them ("What do you hear?", the picture choice) always offers the other too.
 */
const withPairs = (l: Lesson, pairs: [string, string][]): Lesson => ({
  ...l,
  words: l.words.map((w) => {
    const p = pairs.find(([a, b]) => `w.${a}` === w.id || `w.${b}` === w.id);
    return p ? { ...w, pair: `w.${p[0]}` === w.id ? `w.${p[1]}` : `w.${p[0]}` } : w;
  }),
});

// "Getallen" (the owner's plan, phase 2, 4 November 2026): numbers were only ever in sentences.
// The six words are three listening pairs that are easy to mix up at work (13/30, 17/70, 47/74);
// the tip gives 0 to 20 and the tens, and the order of "vijfentwintig" (the last digit first).
// Each number is drawn as a label with its digits, as on a rack or a box (src/pictures/group35.tsx):
// at work the learner sees "47" and hears "zevenenveertig". First in the unit: the times and the
// money after it need the numbers.
const countingLesson = withPairs(
  lesson(
    'counting',
    'Numbers',
    [
      ['dertien', 'dertien', 'thirteen (13)', '1️⃣3️⃣'],
      ['dertig', 'dertig', 'thirty (30)', '3️⃣0️⃣'],
      ['zeventien', 'zeventien', 'seventeen (17)', '1️⃣7️⃣'],
      ['zeventig', 'zeventig', 'seventy (70)', '7️⃣0️⃣'],
      ['zevenenveertig', 'zevenenveertig', 'forty-seven (47)', '4️⃣7️⃣'],
      ['vierenzeventig', 'vierenzeventig', 'seventy-four (74)', '7️⃣4️⃣'],
    ],
    [
      ['Ik heb dertien dozen, niet dertig.', 'I have thirteen boxes, not thirty.'],
      ['Locatie vierenzeventig is leeg.', 'Location seventy-four is empty.'],
      ['Kunt u het cijfer voor cijfer zeggen?', 'Can you say it digit by digit?'],
    ],
    [['Hoeveel dozen zijn er nog?', 'How many boxes are left?'], ['Zeventig. Zeven, nul.', 'Seventy. Seven, zero.']],
  ),
  [['dertien', 'dertig'], ['zeventien', 'zeventig'], ['zevenenveertig', 'vierenzeventig']],
);

const numbersUnit = unit('numbers', 'Time, money and measures', 'Rekenen: tijd, geld, maten', '🔢', '#6d597a', [
  lesson(
    'hours',
    'Hours and times',
    [
      ['uur', 'het uur', 'the hour', '🕐'],
      ['minuut', 'de minuut', 'the minute', '⏱️'],
      ['kwartier', 'het kwartier', 'a quarter of an hour (15 minutes)', '🕒'],
      ['halfuur', 'een half uur', 'half an hour (30 minutes)', '🕧'],
      ['duren', 'duren', 'to last, to take (time)', '⏳'],
      ['optellen', 'optellen', 'to add up', '➕'],
    ],
    [
      ['Ik begin om half acht.', 'I start at half past seven (7:30).'],
      ['Ik werk vandaag acht uur.', 'I work eight hours today.'],
      ['De pauze duurt een half uur.', 'The break lasts half an hour.'],
    ],
    [['Hoe laat ben je klaar?', 'What time do you finish?'], ['Ik ben om kwart over vier klaar.', 'I am done at a quarter past four.']],
  ),
  lesson(
    'measures',
    'Money and measures',
    [
      ['euro', 'de euro', 'the euro', '💶'],
      ['cent', 'de cent', 'the cent', '🪙'],
      ['kilo', 'de kilo', 'the kilo', '🏋️'],
      ['liter', 'de liter', 'the litre', '🥛'],
      ['meter', 'de meter', 'the metre', '📏'],
      ['tellen', 'tellen', 'to count', '🔢', 'motion'],
    ],
    [
      ['Het kost zes euro vijftig.', 'It costs six euros fifty.'],
      ['Deze doos weegt tien kilo.', 'This box weighs ten kilos.'],
      ['Ik heb veertig dozen geteld.', 'I counted forty boxes.'],
    ],
    [['Hoe lang is die plank?', 'How long is that plank?'], ['De plank is precies twee meter lang.', 'The plank is exactly two metres long.']],
  ),
  // Shapes, angles and sizes (the owner's request, 20 November 2026): three lessons before the
  // mixed review, drawn as the shapes themselves (src/pictures/group64.tsx to group66.tsx). "de
  // meter" (l.measures) and "de centimeter" share an emoji: they look alike (a ruler).
  lesson(
    'shapes',
    'Shapes',
    [
      ['vierkant', 'het vierkant', 'the square', '🟥'],
      ['rechthoek', 'de rechthoek', 'the rectangle', '🟩'],
      ['driehoek', 'de driehoek', 'the triangle', '🔺'],
      ['cirkel', 'de cirkel', 'the circle', '🟠'],
      ['kubus', 'de kubus', 'the cube', '🧊'],
      ['balk', 'de balk', 'the block, the cuboid (a long box shape)', '🟨'],
    ],
    [
      ['De tegel is een vierkant.', 'The tile is a square.'],
      ['Deze kamer is een rechthoek.', 'This room is a rectangle.'],
      ['Een baksteen heeft de vorm van een balk.', 'A brick has the shape of a cuboid.'],
    ],
    [['Is het een vierkant?', 'Is it a square?'], ['Nee, een rechthoek. Hij is langer dan breed.', 'No, a rectangle. It is longer than it is wide.']],
  ),
  lesson(
    'angles',
    'Angles and round shapes',
    [
      ['hoek', 'de hoek', 'the angle', '📐'],
      ['graad', 'de graad', 'the degree (°)', '🌗'],
      ['geodriehoek', 'de geodriehoek', 'the set square with a protractor', '🔻'],
      ['boog', 'de boog', 'the arch, the curve', '🌈'],
      ['cilinder', 'de cilinder', 'the cylinder', '🛢️'],
      ['parallellogram', 'het parallellogram', 'the parallelogram', '🔶'],
    ],
    [
      ['Deze hoek is negentig graden.', 'This angle is ninety degrees.'],
      ['Meet de hoek met de geodriehoek.', 'Measure the angle with the set square.'],
      ['De buis heeft de vorm van een cilinder.', 'The pipe has the shape of a cylinder.'],
    ],
    [['Hoeveel graden is deze hoek?', 'How many degrees is this angle?'], ['De hoek is vijfenveertig graden. Dat is de helft van een rechte hoek.', 'The angle is forty-five degrees. That is half a right angle.']],
  ),
  lesson(
    'size',
    'Length, area and volume',
    [
      ['lengte', 'de lengte', 'the length', '↔️'],
      ['breedte', 'de breedte', 'the width', '↗️'],
      ['hoogte', 'de hoogte', 'the height', '↕️'],
      ['oppervlakte', 'de oppervlakte', 'the area (length times width, in square metres)', '🏁'],
      ['inhoud', 'de inhoud', 'the volume (length times width times height)', '🫗'],
      ['centimeter', 'de centimeter', 'the centimetre', '📏'],
    ],
    [
      ['De oppervlakte is de lengte keer de breedte.', 'The area is the length times the width.'],
      ['De inhoud is lengte keer breedte keer hoogte.', 'The volume is length times width times height.'],
      ['Tien millimeter is één centimeter.', 'Ten millimetres is one centimetre.'],
    ],
    [['Hoeveel vierkante meter is de vloer?', 'How many square metres is the floor?'], ['De vloer is vier bij vijf meter. Dat is twintig vierkante meter.', 'The floor is four by five metres. That is twenty square metres.']],
  ),
]);

// ---- AI and smart apps (19 October 2026) ----
// A basis unit appended after "Rekenen", as "In de winkel" and "Rekenen" were: every existing course
// keeps its order. Full version only (not in the preview).

const aiUnit = unit('ai', 'AI and smart apps', 'Slimme apps en AI', '🤖', '#5a4fcf', [
  lesson(
    'aihelp',
    'AI as a helper',
    [
      ['ai', 'de AI', 'AI (artificial intelligence)', '🤖'],
      ['chatbot', 'de chatbot', 'the chatbot (an app you can chat with)', '📲'],
      ['antwoord', 'het antwoord', 'the answer', '💡'],
      ['meekijken', 'meekijken', 'to look at it together with someone', '🧐'],
      ['kloppen', 'kloppen', 'to be right, to be correct', '✔️', false],
      ['zeker', 'zeker', 'sure, certain', '💯', false],
    ],
    [
      ['Kun je deze brief uitleggen?', 'Can you explain this letter?'],
      ['Klopt dit antwoord?', 'Is this answer right?'],
      ['Kunt u even meekijken?', 'Could you have a look with me?'],
    ],
    [['Heb je dit zelf geschreven?', 'Did you write this yourself?'], ['Ja, ik heb het geschreven met hulp van AI.', 'Yes, I wrote it with help from AI.']],
  ),
  lesson(
    'aiprivate',
    'What you do not share',
    [
      ['persoonlijk', 'persoonlijk', 'personal', '🙋', false],
      ['gegevens', 'de gegevens', 'the details, the data (name, address, number)', '📇', 'hook'],
      ['wachtwoord', 'het wachtwoord', 'the password', '🔐'],
      ['typen', 'typen', 'to type', '⌨️'],
      ['opslaan', 'opslaan', 'to save, to store', '💾'],
      ['inloggen', 'inloggen', 'to log in', '🔓'],
    ],
    [
      ['Ik deel geen namen van klanten.', 'I do not share names of customers.'],
      ['Mag ik AI gebruiken voor mijn werk?', 'May I use AI for my work?', ['Mag ik voor mijn werk AI gebruiken?']],
      ['Mijn wachtwoord is geheim.', 'My password is secret.'],
    ],
    [['Zet dit even in de chatbot.', 'Just put this in the chatbot.'], ['Liever niet, er staan namen van klanten in.', 'I would rather not, it has names of customers in it.']],
  ),
  lesson(
    'aifake',
    'Fake or real?',
    [
      ['echt', 'echt', 'real', '✅', false],
      ['stem', 'de stem', 'the voice', '👄'],
      ['filmpje', 'het filmpje', 'the (short) video', '🎬'],
      ['ophangen', 'ophangen', 'to hang up (the phone)', '📵'],
      ['nummer', 'het nummer', 'the (phone) number', '📇'],
      ['haast', 'de haast', 'the hurry, the rush', '⏰', 'hook'],
    ],
    [
      ['Is dit echt of nep?', 'Is this real or fake?'],
      ['Ik hang op en bel zelf terug.', 'I hang up and call back myself.'],
      ['Ik stuur geen geld.', 'I do not send money.'],
    ],
    [
      ['Hoi, dit is mijn nieuwe nummer. Kun je snel geld sturen?', 'Hi, this is my new number. Can you quickly send money?'],
      ['Ik bel je eerst op je oude nummer.', 'First I will call you on your old number.'],
    ],
  ),
  lesson(
    'aiplan',
    'When an app decides',
    [
      ['planning', 'de planning', 'the planning, the schedule', '📊'],
      ['mens', 'de mens', 'the human, the person', '🧑'],
      ['computer', 'de computer', 'the computer', '💻'],
      ['tempo', 'het tempo', 'the (work) speed', '⚡'],
      ['automatisch', 'automatisch', 'automatic, by itself', '⚙️', 'motion'],
      ['besluit', 'het besluit', 'the decision', '⚖️', false],
    ],
    [
      ['Wie heeft dit besluit genomen?', 'Who made this decision?'],
      ['Ik wil met een mens praten.', 'I want to talk to a person.', ['Ik wil praten met een mens.']],
      ['Waarom heb ik minder uren in mijn rooster?', 'Why do I have fewer hours in my schedule?', ['Waarom heb ik in mijn rooster minder uren?']],
    ],
    [['De app heeft je rooster gemaakt.', 'The app made your schedule.'], ['Kan ik er met een mens over praten?', 'Can I talk to a person about it?']],
  ),
]);

// ---- In the greenhouse (sector tuinbouw, 30 October 2026) ----
// A sector unit appended at the very end, so every existing course keeps its order. In the path
// of a learner who chose "Tuinbouw" it sits in the sector slot (src/content/sectors.ts).

const kasUnit = unit('kas', 'In the greenhouse', 'In de kas', '🌱', '#4d7c0f', [
  lesson(
    'harvest',
    'Harvesting and sorting',
    [
      ['kas', 'de kas', 'the greenhouse', '🌿'],
      ['gewas', 'het gewas', 'the crop (the plants that grow)', '🌱'],
      ['rij', 'de rij', 'the row (of plants)', '🌾'],
      ['oogsten', 'oogsten', 'to harvest', '🍅'],
      ['sorteren', 'sorteren', 'to sort', '🔀'],
      ['krat', 'de krat', 'the crate', '🧺'],
    ],
    [
      ['Ik werk in de kas.', 'I work in the greenhouse.'],
      ['In welke rij begin ik?', 'Which row do I start in?'],
      ['De krat is vol.', 'The crate is full.'],
    ],
    [['Hoeveel rijen heb je gedaan?', 'How many rows have you done?'], ['Ik heb vier rijen gedaan. Ik moet er nog twee doen.', 'I have done four rows. I still have to do two.']],
  ),
  lesson(
    'greensafe',
    'Safe in the greenhouse',
    [
      ['spuitmiddelen', 'de spuitmiddelen', 'the crop sprays (chemicals for plants)', '🧪'],
      ['bespoten', 'bespoten', 'sprayed (with crop sprays)', '💨'],
      ['plukkar', 'de plukkar', 'the picking trolley', '🛒'],
      ['bukken', 'bukken', 'to bend down', '🙇'],
      ['drinken', 'drinken', 'to drink', '🚰'],
      ['hitte', 'de hitte', 'the heat (when it is very hot)', '🥵'],
    ],
    [
      ['Is deze kas bespoten?', 'Has this greenhouse been sprayed?'],
      ['Ik ga even water drinken.', 'I am going to drink some water.'],
      ['Waar staat de plukkar?', 'Where is the picking trolley?'],
    ],
    [['Mag ik in kas drie werken?', 'May I work in greenhouse three?'], ['Nee, nog niet. Die is net bespoten.', 'No, not yet. It was just sprayed.']],
  ),
  // "Caring for the plant" (l.plantcare, 14 November 2026, the owner's request: every sector unit grows to four lessons).
  lesson(
    'plantcare',
    'Caring for the plant',
    [
      // The id is not 'blad': that is the saying "geen blad voor de mond nemen" (l.plain).
    ['plantblad', 'het blad', 'the leaf', '🍃'],
      ['stengel', 'de stengel', 'the stem', '🌿'],
      ['bloem', 'de bloem', 'the flower', '🌼'],
      ['knippen', 'knippen', 'to cut (with scissors)', '✂️'],
      ['tomaat', 'de tomaat', 'the tomato', '🍅'],
      ['rijp', 'rijp', 'ripe (ready to pick)', '🔴'],
    ],
    [
      ['Deze tomaat is nog niet rijp.', 'This tomato is not ripe yet.'],
      ['Ik knip het blad weg.', 'I am cutting the leaf away.'],
      ['De stengel is gebroken.', 'The stem is broken.'],
    ],
    [['Welke tomaten pluk ik?', 'Which tomatoes do I pick?'], ['Alleen de rode. De groene zijn nog niet rijp.', 'Only the red ones. The green ones are not ripe yet.']],
  ),
  lesson(
    'outdoors',
    'Working outside',
    [
      ['land', 'het land', 'the field (where plants grow outside)', '🌾'],
      ['regen', 'de regen', 'the rain', '🌧️'],
      ['zon', 'de zon', 'the sun', '☀️'],
      ['laarzen', 'de laarzen', 'the boots', '🥾'],
      ['regenpak', 'het regenpak', 'the rain suit (a jacket and trousers against rain)', '🧥'],
      ['onweer', 'het onweer', 'the thunderstorm', '⛈️'],
    ],
    [
      ['Het regent. Ik trek mijn regenpak aan.', 'It is raining. I am putting on my rain suit.'],
      ['Mijn laarzen zijn nat.', 'My boots are wet.'],
      ['De zon is fel vandaag.', 'The sun is strong today.'],
    ],
    [['Er komt onweer. Wat doen we?', 'A thunderstorm is coming. What do we do?'], ['We stoppen en gaan naar binnen.', 'We stop and go inside.']],
  ),
]);

// ---- Instructions (14 November 2026): a basis unit right after "Asking for help", before "Smart
// tools", spliced in by curriculum.ts. The app's own problem starts with "does not understand an
// instruction", and the plain verbs of an instruction (zetten, leggen, duwen, trekken, opendoen,
// stoppen) were a word in no lesson: only nouns per sector. The spoken forms, as a colleague says
// them: "opendoen" and "dichtdoen" (not "openen", "sluiten"), "leegmaken" (not "legen"). The
// sentences have "het", "dit" and "hem" where a later unit names the thing (the box, the machine).
// Already words of other lessons, used here in a sentence or the chat only: "daar", "zo" and "de
// kantine" (earlier lessons), "eerst" (l.task), "uitzetten" (l.phone), "klaar" (l.shift) and "de
// deur" (l.roundsounds).

export const doUnit = unit('do', 'Instructions', 'Instructies', '👉', '#b45309', [
  lesson(
    'putdown',
    'Put it there',
    [
      ['zetten', 'zetten', 'to put (something that stands: a box, a bucket)', '📥'],
      ['leggen', 'leggen', 'to put, to lay (something that lies flat)', '📄'],
      ['brengen', 'brengen', 'to bring, to take (to a place or a person)', '🚶'],
      ['geven', 'geven', 'to give', '🤲'],
      ['vasthouden', 'vasthouden', 'to hold', '✊'],
      ['loslaten', 'loslaten', 'to let go', '🖐️'],
    ],
    [
      ['Zet het daar neer.', 'Put it down there.'],
      ['Breng dit naar de kantine.', 'Take this to the canteen.'],
      ['Hou dit even vast.', 'Hold this for a moment.'],
    ],
    [['Kun je dit even vasthouden?', 'Can you hold this for a moment?'], ['Ja. Waar moet ik het zetten?', 'Yes. Where must I put it?']],
  ),
  lesson(
    'onoff',
    'On and off, open and closed',
    [
      ['aanzetten', 'aanzetten', 'to switch on', '🔛'],
      ['opendoen', 'opendoen', 'to open', '📂'],
      ['dichtdoen', 'dichtdoen', 'to close', '📁'],
      ['drukken', 'drukken', 'to press (a button)', '👇'],
      ['draaien', 'draaien', 'to turn', '🔄'],
      ['stoppen', 'stoppen', 'to stop', '🛑', 'hook'],
    ],
    [
      ['Doe de deur dicht.', 'Close the door.'],
      ['Druk op de knop.', 'Press the button.'],
      ['Stop! Zet het uit.', 'Stop! Switch it off.'],
    ],
    [['Is de deur dicht?', 'Is the door closed?'], ['Nee. Ik doe hem nu dicht.', 'No. I am closing it now.']],
  ),
  lesson(
    'fillempty',
    'Push, pull, fill',
    [
      ['duwen', 'duwen', 'to push', '➡️'],
      ['trekken', 'trekken', 'to pull', '⬅️'],
      ['vullen', 'vullen', 'to fill', '🚰'],
      ['leegmaken', 'leegmaken', 'to empty', '🗑️'],
      ['schoonmaken', 'schoonmaken', 'to clean', '🧽'],
      ['vol', 'vol', 'full', '🪣'],
    ],
    [
      ['Niet duwen, maar trekken.', 'Do not push, pull.'],
      ['Deze is vol. Maak hem leeg.', 'This one is full. Empty it.'],
      ['Maak dit even schoon.', 'Clean this, please.'],
    ],
    [['Is hij al vol?', 'Is it full already?'], ['Ja. Ik maak hem leeg.', 'Yes. I am emptying it.']],
  ),
  lesson(
    'order',
    'First this, then that',
    [
      ['nu', 'nu', 'now', '⏰', 'hook'],
      ['dan', 'dan', 'then', '⏩', false],
      ['altijd', 'altijd', 'always', '♾️', 'hook'],
      ['genoeg', 'genoeg', 'enough', '👌', 'hook'],
      ['meer', 'meer', 'more', '➕', 'hook'],
      ['alles', 'alles', 'everything', '💯', 'hook'],
    ],
    [
      ['Eerst dit, dan dat.', 'First this, then that.'],
      ['Dat is genoeg.', 'That is enough.'],
      ['Doe dit altijd zo.', 'Always do this like this.'],
    ],
    [['Kun je dit nu doen?', 'Can you do this now?'], ['Ja. Eerst dit, en dan?', 'Yes. First this, and then?']],
  ),
]);

// ---- Smart tools (a basis unit right after "Asking for help", spliced in by curriculum.ts) ----

export const toolsUnit = unit('tools', 'Smart tools', 'Slimme hulpmiddelen', '📱', '#d1495b', [
  lesson(
    'translate',
    'Translate with your phone',
    [
      ['vertaalapp', 'de vertaalapp', 'the translation app', '📱'],
      ['vertalen', 'vertalen', 'to translate', '🔤'],
      ['camera', 'de camera', 'the camera', '📸'],
      ['briefje', 'het briefje', 'the note (a small paper)', '🗒️'],
      ['spreken', 'spreken', 'to speak', '🗣️'],
      ['vertaling', 'de vertaling', 'the translation', '📝'],
    ],
    [
      ['Ik vertaal het met mijn telefoon.', 'I translate it with my phone.'],
      ['Mag ik dit even vertalen?', 'May I quickly translate this?'],
      ['Wilt u even tegen mijn telefoon praten?', 'Could you talk to my phone for a moment?'],
    ],
    [['Wat staat er op dat briefje?', 'What does that note say?'], ['Wacht even, ik vertaal het.', 'Wait a moment, I will translate it.']],
  ),
  lesson(
    'understood',
    'Understand and be understood',
    [
      ['herhalen', 'herhalen', 'to repeat', '🔁'],
      ['opschrijven', 'opschrijven', 'to write down', '✏️'],
      ['latenzien', 'laten zien', 'to show', '👉'],
      ['ondertiteling', 'de ondertiteling', 'the captions (speech as text)', '💬'],
      ['instructie', 'de instructie', 'the instruction', '📋'],
      ['plaatje', 'het plaatje', 'the picture', '🖼️'],
    ],
    [
      ['Wilt u het opschrijven?', 'Will you write it down?'],
      ['Kunt u het laten zien?', 'Can you show it?'],
      ['Is er een instructie met plaatjes?', 'Is there an instruction with pictures?'],
    ],
    // A whole sentence (docs/taal-drie-regels-niveau1.md, rule A): was "Eerst opruimen, dan inpakken."
    // The reply says it back with "ik moet". Translated 12 December 2026 (marked "nieuw, nalezen");
    // still to be recorded.
    [['Je moet eerst opruimen en dan inpakken.', 'You must first tidy up and then pack.'], ['Dus ik moet eerst opruimen?', 'So I must tidy up first?']],
  ),
  lesson(
    'keeplearning',
    'Keep learning',
    [
      ['bibliotheek', 'de bibliotheek', 'the (public) library', '📚'],
      ['taalhuis', 'het Taalhuis', 'the Taalhuis (free help with Dutch)', '🗨️', 'hook'],
      ['oefenen', 'oefenen', 'to practise', '🎯', 'hook'],
      ['luisteren', 'luisteren', 'to listen', '👂'],
      ['elkedag', 'elke dag', 'every day', '📆', { look: 'kalender/elkedag' }],
      ['woord', 'het woord', 'the word', '🔡', false],
    ],
    [
      ['Ik oefen elke dag tien minuten.', 'I practise ten minutes every day.'],
      ['Wat betekent dit woord?', 'What does this word mean?'],
      ['Wil je Nederlands met mij praten?', 'Will you speak Dutch with me?'],
    ],
    [['Zal ik Engels praten?', 'Shall I speak English?'], ['Nee, liever Nederlands. Ik wil oefenen.', 'No, Dutch please. I want to practise.']],
  ),
  // Laat het zien met een foto (4 December 2026, the fourth lesson of the unit): a photo of a problem
  // says what is hard to say in Dutch. "het lampje" (w.lampje), "de bijlage" (w.bijlage) and
  // "geheim" (w.geheim) are words of other lessons.
  lesson(
    'photo',
    'Show it with a photo',
    [
      ['fotomaken', 'een foto maken', 'to take a photo', '📸'],
      ['beschadiging', 'de beschadiging', 'the damage (a damaged spot, for example a dent or a scratch)', '💥'],
      ['knipperen', 'knipperen', 'to flash, to blink (a light)', '💡'],
      ['wazig', 'wazig', 'blurry (not sharp)', '🌫️'],
      ['scheur', 'de scheur', 'the crack, the tear', '⚡'],
      ['vastleggen', 'vastleggen', 'to record (in a photo or in writing, so it is not forgotten)', '📌', 'hook'],
    ],
    [
      ['Ik maak een foto van de beschadiging.', 'I take a photo of the damage.'],
      ['De foto is wazig. Ik maak er nog een.', 'The photo is blurry. I will take another one.'],
      ["Mag ik hier foto's maken?", 'May I take photos here?'],
    ],
    [['Wat is er mis met de machine?', 'What is wrong with the machine?'], ['Er knippert een rood lampje. Ik stuur je een foto.', 'A red light is flashing. I will send you a photo.']],
  ),
]);

// ---- Numbers and details (30 October 2026): a basis unit right before "Time and schedule",
// spliced in by curriculum.ts (A1 core of the Taalprofiel werk: give your details, spell your
// name, days and dates). "het adres" is taught in l.bsn (w.adres). "doorgeven" (w.doorgeven,
// l.privacy), "de Belastingdienst" (w.belastingdienst, l.letters) and "de datum" (w.datum,
// l.kitchen) are already words of other lessons: here they come in a sentence or a chat. ----

export const dataUnit = unit('data', 'Numbers and details', 'Getallen en gegevens', '📇', '#3d7f8c', [
  // Getallen first: needed from day 1 (locations, amounts, times), so in Starten and not late in
  // the path with Rekenen (4 November 2026).
  countingLesson,
  lesson(
    'details',
    'Your details',
    [
      ['voornaam', 'de voornaam', 'the first name', '🧑'],
      ['achternaam', 'de achternaam', 'the last name, the family name', '👨‍👩‍👧'],
      ['spellen', 'spellen', 'to spell (say the letters one by one)', '🔠'],
      ['telefoonnummer', 'het telefoonnummer', 'the phone number', '📞'],
      ['geboortedatum', 'de geboortedatum', 'the date of birth', '🎂'],
      ['formulier', 'het formulier', 'the form (a paper or page to fill in)', '📋'],
    ],
    [
      ['Kunt u dat spellen?', 'Can you spell that?'],
      ['Ik geef mijn nieuwe telefoonnummer door.', 'I am passing on my new phone number.'],
      ['Dit formulier is voor de Belastingdienst.', 'This form is for the Tax Office.'],
    ],
    [['Wat is je achternaam?', 'What is your last name?'], ['Haddad. Zal ik het spellen?', 'Haddad. Shall I spell it?']],
  ),
  lesson(
    'dates',
    'Days and dates',
    [
      ['maandag', 'maandag', 'Monday', '📅', 'hook'],
      ['week', 'de week', 'the week', '🗓️', { look: 'kalender/week' }],
      ['maand', 'de maand', 'the month', '🌙', { look: 'kalender/maand' }],
      ['volgendeweek', 'volgende week', 'next week', '⏭️', { look: 'kalender/volgendeweek' }],
      ['vorigeweek', 'vorige week', 'last week', '⏮️', { look: 'kalender/vorigeweek' }],
      ['totenmet', 'tot en met', 'up to and including (the last day counts too)', '↔️', { look: 'kalender/totenmet' }],
    ],
    [
      ['Ik kan maandag tot en met donderdag.', 'I can work Monday to Thursday (Thursday too).'],
      ['Volgende week werk ik vier dagen.', 'Next week I work four days.', ['Ik werk volgende week vier dagen.']],
      ['Vorige week werkte ik veertig uur.', 'Last week I worked forty hours.', ['Ik werkte vorige week veertig uur.']],
    ],
    [['Welke datum is het vandaag?', 'What is the date today?'], ['Het is maandag drie juni.', 'It is Monday, 3 June.']],
  ),
  // "Een formulier invullen" (l.forms, 27 November 2026, the owner's choice: four new lessons in
  // existing units), before the mixed review. Writing in capital letters, ticking a box, the
  // required field, the signature, and the BSN only where it belongs. Already words of other
  // lessons, used here in a sentence, the chat or the tip only: "het formulier" and "de
  // geboortedatum" (l.details), "de handtekening" (l.workorder), "het adres" and "het BSN" (l.bsn)
  // and "verplicht" (l.diploma). Drawn: filling in, the box and ticking it (an empty box; a pen
  // making a cross in one: illustrators, keep the two apart); the postcode and the capital letters
  // would need text in the picture, and the required field is abstract. The tip is in workTips.ts
  // (c.forms); its facts have a ⚖️ note there and a section in docs/juridische-check.md. It names
  // the BSN: NL-only in Belgium for now (BE_LESSON_TODO in src/content/taalBe).
  lesson(
    'forms',
    'Filling in a form',
    [
      ['invullen', 'invullen', 'to fill in (a form)', '🖊️'],
      ['vakje', 'het vakje', 'the box (a small square on a form)', '⬜'],
      ['aankruisen', 'aankruisen', 'to tick (to put a cross in a box)', '☑️'],
      ['verplichtveld', 'het verplichte veld', 'the required field (you must fill it in; often marked with a *)', '✳️', 'hook'],
      ['postcode', 'de postcode', 'the postcode (a short code for your street or town, part of your address)', '🏷️', 'hook'],
      ['hoofdletters', 'de hoofdletters', 'the capital letters (A, B, C)', '🔠', 'hook'],
    ],
    [
      ['Schrijf je naam in hoofdletters.', 'Write your name in capital letters.'],
      ['Kruis het goede vakje aan.', 'Tick the right box.'],
      ['Kunt u mij helpen met dit formulier?', 'Can you help me with this form?'],
    ],
    [['Heb je het formulier al ingevuld?', 'Have you filled in the form yet?'], ['Bijna. Waar moet mijn handtekening?', 'Almost. Where does my signature go?']],
  ),
]);

// ---- Work and contracts: lesson 4 (30 October 2026) ----
// Papers, integration and self-employment. "de oproepkracht" (w.oproepkracht, l.contract) and
// "het rooster" (w.rooster, l.clock) are already words of other lessons: here they come in a
// sentence and the tip.

const contractMore: Lesson[] = [
  lesson(
    'permit',
    'Papers, integration and your job',
    [
      ['papieren', 'de papieren', 'the papers (documents)', '📂'],
      ['werkvergunning', 'de werkvergunning', 'the work permit', '📃', 'hook'],
      ['werknemer', 'de werknemer', 'the employee (you work for an employer)', '🧑‍🏭'],
      ['zzper', 'de zzp’er', 'the self-employed worker (you work for yourself)', '🧰', false],
      ['inburgering', 'de inburgering', 'the civic integration (the course and exams for newcomers)', '🧭', false],
      ['taalles', 'de taalles', 'the language class', '🧑‍🏫'],
    ],
    [
      ['Mag ik hier werken met mijn papieren?', 'May I work here with my papers?'],
      ['Ben ik werknemer of zzp’er?', 'Am I an employee or self-employed?'],
      ['Ik werk als oproepkracht.', 'I work as an on-call worker.'],
    ],
    [['Kun je dinsdag werken?', 'Can you work on Tuesday?'], ['Nee, dan heb ik taalles. Woensdag kan ik wel.', 'No, then I have a language class. Wednesday is fine.']],
  ),
];

// ---- Leave: lesson 2 (30 October 2026; lesson 3 of "Verlof en ziekte" until 5 November 2026) ----
// Children and work. "het calamiteitenverlof" (w.calamiteitenverlof, l.leave) and "doorbetalen"
// (w.doorbetalen, l.illness, now in "Ziekte") are words of other lessons: here they come in the
// sentences and the tip.

const leaveMore: Lesson[] = [
  lesson(
    'kids',
    'Children and work',
    [
      ['zwanger', 'zwanger', 'pregnant', '🤰'],
      ['kinderopvang', 'de kinderopvang', 'the childcare, the daycare', '🧸'],
      ['ophalen', 'ophalen', 'to pick up (go and get someone)', '🚸'],
      ['ziekkind', 'een ziek kind', 'a sick child', '🧒'],
      ['ouderschapsverlof', 'het ouderschapsverlof', 'the parental leave', '👨‍👧', 'hook'],
      ['zorgverlof', 'het zorgverlof', 'the care leave (time off to care for a sick family member)', '🫶', 'hook'],
    ],
    [
      ['Mijn kind is ziek. Ik moet het ophalen.', 'My child is sick. I have to pick my child up.'],
      ['Mag ik calamiteitenverlof opnemen?', 'May I take emergency leave?'],
      ['Betaalt mijn werkgever mijn loon door?', 'Does my employer keep paying my wage?'],
    ],
    [['Waarom moet je nu weg?', 'Why do you have to leave now?'], ['De kinderopvang belde. Mijn zoon heeft koorts.', 'The daycare called. My son has a fever.']],
  ),
];

// ---- Illness: lesson 2 (5 November 2026) ----
// Back to work after illness (the owner's request): betermelden, the company doctor, building up
// calmly (fewer hours or lighter work first), saying what you can and cannot do yet, and coming
// back to your colleagues. About coming back well, not about staying home: calm, no guilt.
// "betermelden" and "de bedrijfsarts" (l.illness), "rustig" (l.clear) and "nog niet" (l.notyet)
// are words of other lessons: here they come in the sentences, the chat and the tip. "licht
// werk" and "zwaar werk" are a pair with drawings; "opbouwen" and "halve dagen" have a memory
// picture; "herstellen" has none.

const sickMore: Lesson[] = [
  lesson(
    'backtowork',
    'Back to work after illness',
    [
      ['opbouwen', 'opbouwen', 'to build up (slowly, step by step)', '📈', 'hook'],
      ['halvedagen', 'halve dagen', 'half days (you work part of the day)', '🌗', 'hook'],
      ['lichtwerk', 'licht werk', 'light work (not heavy)', '🪶'],
      ['zwaarwerk', 'zwaar werk', 'heavy work', '🏋️'],
      ['herstellen', 'herstellen', 'to recover, to get well again', '🌱', 'hook'],
      ['welkomterug', 'welkom terug', 'welcome back', '🤗'],
    ],
    [
      ['Ik begin met halve dagen.', 'I am starting with half days.'],
      ['Licht werk kan ik al. Zwaar werk nog niet.', 'I can already do light work. Heavy work not yet.'],
      ['De bedrijfsarts zegt: rustig opbouwen.', 'The company doctor says: build up slowly.'],
    ],
    [['Welkom terug! Gaat het weer?', 'Welcome back! Are you feeling better?'], ['Ja, het gaat beter. Ik doe het rustig aan.', 'Yes, it is going better. I am taking it easy.']],
  ),
];

// ---- Entree in the Taal track (30 October 2026): the top 10 gaps of the Entree report ----
// Six new units, appended after "In de kas" at the very end of the course, so every existing
// course keeps its order. Four are basis units, so they come after everything a learner already
// had; "In de werkplaats" (u.tech) and "In de garage" (u.garage) are the own units of the sectors
// Techniek and Garage (src/content/sectors.ts), so they go to "Andere sectoren" for other sectors. Five more lessons go at the end of an existing unit, as
// l.permit, l.kids and l.body did: l.mychoice and l.nextstep (u.grow), l.email (u.contact),
// l.budget (u.money) and l.healthy (u.health).
// Already words of other lessons, used here in a sentence, a chat or a tip only: "de werkbon"
// is new, but "de opdracht" (l.agency), "de taak" (l.task), "tekenen" (l.contract), "melden"
// (l.gethelp), "het wachtwoord" and "inloggen" (l.aiprivate), "de link" (l.scams), "de schuld"
// (l.warning), "opzeggen" (l.jobends), "het identiteitsbewijs" (l.bsn), "het besluit" (l.aiplan)
// and "de veiligheidsbril" (l.gear). "de Tweede Kamer" is only in the tip: as a word or in a
// sentence its "Kamer" would count as a name (lib/exercises.ts courseNames) and give "de kamer"
// (l.housing) a capital, so l.council teaches "het parlement".

const finishUnit = unit('finish', 'Finishing your work', 'Je werk afronden', '🏁', '#8a5a44', [
  lesson(
    'workorder',
    'The work order',
    [
      ['werkbon', 'de werkbon', 'the work order (a paper or app with your task)', '📝'],
      ['lezen', 'lezen', 'to read', '👓'],
      ['aantal', 'het aantal', 'the number (how many)', '#️⃣', 'hook'],
      ['materiaal', 'het materiaal', 'the materials (what you need for the work)', '🧱', 'hook'],
      ['klaarleggen', 'klaarleggen', 'to put ready (put out what you need)', '🗂️', 'hook'],
      ['handtekening', 'de handtekening', 'the signature', '🖋️'],
    ],
    [
      ['Ik lees eerst de werkbon.', 'I read the work order first.'],
      ['Klopt dit aantal?', 'Is this number right?'],
      ['Ik leg het materiaal klaar.', 'I am putting the materials ready.'],
    ],
    [['Weet je wat je moet doen?', 'Do you know what you have to do?'], ['Bijna. Wat betekent dit woord op de werkbon?', 'Almost. What does this word on the work order mean?']],
  ),
  lesson(
    'handover',
    'Done, or not yet?',
    [
      ['opruimen', 'opruimen', 'to tidy up, to put things away', '🧽'],
      ['nakijken', 'nakijken', 'to check (look at the work again)', '🔎', 'hook'],
      ['afmelden', 'afmelden', 'to sign off (say that you are done and leave)', '📣', 'hook'],
      ['kapot', 'kapot', 'broken', '🪫'],
      ['opslot', 'op slot', 'locked', '🔐'],
      // "de bijzonderheid" (B1) became "de deur", the door of the tip's "De deur zat op slot."; the id stays.
      ['bijzonderheid', 'de deur', 'the door', '🚪'],
    ],
    [
      ['Ik ruim mijn plek op.', 'I am tidying up my place.'],
      ['Kunt u mijn werk even nakijken?', 'Could you check my work?'],
      ['Ik meld me af bij de baas.', 'I am signing off with the boss.'],
    ],
    [['Is alles klaar?', 'Is everything done?'], ['Bijna. Kamer vier zat op slot.', 'Almost. Room four was locked.']],
  ),
]);

const techUnit = unit('tech', 'In the workshop', 'In de werkplaats', '🔩', '#52606d', [
  lesson(
    'workshop',
    'Workshop tools',
    [
      ['gereedschap', 'het gereedschap', 'the tools', '🪛'],
      ['zagen', 'zagen', 'to saw', '🪚'],
      ['slijpen', 'slijpen', 'to grind (make metal smooth or cut it with a machine)', '⚙️'],
      ['vonk', 'de vonk', 'the spark', '🎇'],
      ['gehoorbescherming', 'de gehoorbescherming', 'the hearing protection (for your ears)', '🎧'],
      ['lawaai', 'het lawaai', 'the noise (a lot of loud sound)', '🔊'],
    ],
    [
      ['Waar ligt het gereedschap?', 'Where are the tools?'],
      ['Ik draag gehoorbescherming bij het slijpen.', 'I wear hearing protection when I grind.'],
      ['Pas op voor de vonken!', 'Watch out for the sparks!'],
    ],
    [['Waarom draag je een bril?', 'Why are you wearing glasses?'], ['Bij het zagen kunnen er stukjes in mijn oog komen.', 'When I saw, small bits can get in my eye.']],
  ),
  lesson(
    'power',
    'Power off first',
    [
      ['stroom', 'de stroom', 'the power, electricity', '⚡'],
      ['kabel', 'de kabel', 'the cable', '➰'],
      ['stekker', 'de stekker', 'the plug', '🔌'],
      ['onderspanning', 'onder spanning', 'live (with power on it)', '⚡', 'hook'],
      ['spanningsloos', 'spanningsloos', 'dead, safe (with no power on it)', '🚫', 'hook'],
      ['elektricien', 'de elektricien', 'the electrician', '🧑‍🔧'],
    ],
    [
      ['Staat hier nog stroom op?', 'Is there still power on this?'],
      ['Deze kabel is kapot.', 'This cable is broken.'],
      ['Ik wacht tot het spanningsloos is.', 'I wait until there is no power on it.'],
    ],
    [['Kun je die lamp even vervangen?', 'Can you replace that lamp?'], ['Is de stroom eraf? Anders wacht ik op de elektricien.', 'Is the power off? If not, I will wait for the electrician.']],
  ),
  // "The drawing and the measure" (l.drawing, 14 November 2026, the owner's request: every sector unit grows to four lessons).
  lesson(
    'drawing',
    'The drawing and the measure',
    [
      ['tekening', 'de tekening', 'the drawing (it shows how the part must be)', '📐'],
      ['maat', 'de maat', 'the measure, the size', '📏'],
      ['millimeter', 'de millimeter', 'the millimetre', '🔬', 'hook'],
      ['schuifmaat', 'de schuifmaat', 'the caliper (it measures very exactly)', '🗜️'],
      ['passen', 'passen', 'to fit', '🧩'],
      ['bout', 'de bout', 'the bolt', '🔩'],
    ],
    [
      ['Wat is de maat op de tekening?', 'What is the measure on the drawing?'],
      ['Dit onderdeel past niet.', 'This part does not fit.'],
      ['Het is twee millimeter te groot.', 'It is two millimetres too big.'],
    ],
    [['Past de bout?', 'Does the bolt fit?'], ['Nee. Ik meet het nog een keer.', 'No. I will measure it one more time.']],
  ),
  lesson(
    'weld',
    'Welding and hot work',
    [
      ['lassen', 'lassen', 'to weld (join metal with great heat)', '🔥'],
      ['laskap', 'de laskap', 'the welding helmet', '🥽'],
      ['rook', 'de rook', 'the smoke', '🌫️'],
      ['afzuiging', 'de afzuiging', 'the extraction (it takes the smoke away)', '🌬️'],
      ['afkoelen', 'afkoelen', 'to cool down', '❄️'],
      ['brandwond', 'de brandwond', 'the burn (a wound from heat)', '🩹'],
    ],
    [
      ['Ik zet mijn laskap op.', 'I am putting on my welding helmet.'],
      ['Zet de afzuiging aan.', 'Switch on the extraction.'],
      ['Pas op, het metaal is nog heet.', 'Careful, the metal is still hot.'],
    ],
    [['Mag ik dit al pakken?', 'May I pick this up already?'], ['Nee, wacht. Het moet eerst afkoelen.', 'No, wait. It must cool down first.']],
  ),
]);

const garageUnit = unit('garage', 'In the garage', 'In de garage', '🚗', '#1f6f8b', [
  lesson(
    'garage',
    'Tyres, oil and the lift',
    [
      ['band', 'de band', 'the tyre', '🛞'],
      ['olie', 'de olie', 'the oil', '🫗'],
      ['accu', 'de accu', 'the car battery', '🔋'],
      ['monteur', 'de monteur', 'the mechanic', '👨‍🔧'],
      ['hefbrug', 'de hefbrug', 'the car lift (it lifts the car up)', '🏗️'],
      ['lek', 'lek', 'flat, leaking (air or water gets out)', '💧'],
    ],
    [
      ['De band is lek.', 'The tyre is flat.'],
      ['Waar staat de nieuwe olie?', 'Where is the new oil?'],
      ['De auto staat op de hefbrug.', 'The car is on the lift.'],
    ],
    [['Kun je de banden van deze auto wisselen?', 'Can you change the tyres of this car?'], ['Ja. Waar liggen de winterbanden?', 'Yes. Where are the winter tyres?']],
  ),
  lesson(
    'carjob',
    'The customer decides',
    [
      ['proefrit', 'de proefrit', 'the test drive', '🚗'],
      ['rijbewijs', 'het rijbewijs', 'the driving licence', '🪪'],
      ['akkoord', 'akkoord', 'agreed, OK (you say yes to it)', '👌', false],
      ['kosten', 'de kosten', 'the costs (what you must pay)', '💰', 'hook'],
      ['repareren', 'repareren', 'to repair, to fix', '🔧'],
      ['onderdeel', 'het onderdeel', 'the part (of a car or machine)', '⚙️'],
    ],
    [
      ['Is de klant akkoord met de kosten?', 'Does the customer agree to the costs?'],
      ['Dit onderdeel is kapot.', 'This part is broken.'],
      ['Mag ik een proefrit maken?', 'May I take a test drive?'],
    ],
    [['De remmen zijn ook slecht. Doe je die meteen?', 'The brakes are bad too. Will you do them right away?'], ['Eerst vraag ik het aan de chef. De klant moet akkoord zijn.', 'First I ask my supervisor. The customer must agree.']],
  ),
  // "Parts of the car" (l.carparts, 14 November 2026, the owner's request: every sector unit grows to four lessons).
  lesson(
    'carparts',
    'Parts of the car',
    [
      ['motor', 'de motor', 'the engine', '⚙️'],
      ['motorkap', 'de motorkap', 'the bonnet (the cover over the engine)', '🚘'],
      ['rem', 'de rem', 'the brake', '🛑'],
      ['lamp', 'de lamp', 'the light, the lamp', '💡'],
      ['ruitenwisser', 'de ruitenwisser', 'the windscreen wiper', '🌧️'],
      ['stoel', 'de stoel', 'the seat, the chair', '💺'],
    ],
    [
      ['Doe de motorkap open.', 'Open the bonnet.'],
      ['De lamp linksvoor is kapot.', 'The front left light is broken.'],
      ['De remmen maken lawaai.', 'The brakes are making noise.'],
    ],
    [['Wat hoor je?', 'What do you hear?'], ['De motor maakt een raar geluid.', 'The engine makes a strange sound.']],
  ),
  lesson(
    'carsafe',
    'Petrol, gas and power',
    [
      ['krik', 'de krik', 'the jack (it lifts one side of the car)', '🔧'],
      ['benzine', 'de benzine', 'the petrol', '⛽'],
      ['elektrischeauto', 'de elektrische auto', 'the electric car', '🚙'],
      ['oranje', 'oranje', 'orange', '🟧'],
      ['morsen', 'morsen', 'to spill', '💦'],
      ['lap', 'de lap', 'the rag (a cloth for dirty work)', '🧽'],
    ],
    [
      ['Ik ruik benzine.', 'I smell petrol.'],
      ['Er is olie gemorst. Ik pak een lap.', 'Oil has been spilled. I am getting a rag.'],
      ['De oranje kabels raak ik niet aan.', 'I do not touch the orange cables.'],
    ],
    [['Mag ik aan deze auto werken?', 'May I work on this car?'], ['Nog niet. Het is een elektrische auto.', 'Not yet. It is an electric car.']],
  ),
]);

const stageUnit = unit('stage', 'Your work placement', 'Stage lopen', '🎒', '#7b4fa0', [
  lesson(
    'placement',
    'Your placement',
    [
      ['stage', 'de stage', 'the work placement (you learn at a company)', '🎒'],
      ['praktijkopleider', 'de praktijkopleider', 'the workplace trainer (your guide at the company)', '🧭', 'hook'],
      ['stagebegeleider', 'de stagebegeleider', 'the placement coach (your guide from school)', '🧑‍🎓', 'hook'],
      ['pok', 'de POK', 'the placement agreement (you, the school and the company sign it)', '📑', false],
      ['school', 'de school', 'the school', '🏫'],
      ['leerbedrijf', 'het leerbedrijf', 'the training company (a company where students may learn)', '🏭', 'hook'],
    ],
    [
      ['Ik loop stage in een magazijn.', 'I do my placement in a warehouse.'],
      ['Wie is mijn praktijkopleider?', 'Who is my workplace trainer?'],
      ['Ik heb de POK nog niet getekend.', 'I have not signed the placement agreement yet.'],
    ],
    [['Wanneer begin je met je stage?', 'When do you start your placement?'], ['Maandag. Eerst tekenen we de POK.', 'On Monday. First we sign the placement agreement.']],
  ),
  lesson(
    'review',
    'Feedback on your placement',
    [
      ['beoordeling', 'de beoordeling', 'the assessment (how well you do it)', '📊', 'hook'],
      ['leerdoel', 'het leerdoel', 'the learning goal (what you want to learn)', '🎯'],
      ['voorbeeld', 'het voorbeeld', 'the example', '🔍', 'hook'],
      ['portfolio', 'het portfolio', 'the portfolio (a folder with your work and proof)', '📁'],
      ['cijfer', 'het cijfer', 'the mark, the grade', '🔟'],
      ['verslag', 'het verslag', 'the report (a text about your work)', '🗞️', 'hook'],
    ],
    [
      ['Wat kan ik beter doen?', 'What can I do better?'],
      ['Kunt u een voorbeeld geven?', 'Could you give an example?'],
      ['Mijn beoordeling is volgende week.', 'My assessment is next week.'],
    ],
    [['Je moet sneller werken.', 'You have to work faster.'], ['Oké. Kunt u laten zien hoe het sneller kan?', 'OK. Could you show me how to do it faster?']],
  ),
]);

const societyUnit = unit('society', 'Taking part in the Netherlands', 'Meedoen in Nederland', '🏛️', '#2b5c8a', [
  lesson(
    'council',
    'The municipality and voting',
    [
      ['stemmen', 'stemmen', 'to vote', '🗳️'],
      ['verkiezing', 'de verkiezing', 'the election', '📆', 'hook'],
      ['gemeenteraad', 'de gemeenteraad', 'the municipal council (it decides about your town)', '🏘️', 'hook'],
      ['parlement', 'het parlement', 'the parliament (it makes the laws)', '🏛️', 'hook'],
      ['stempas', 'de stempas', 'the voting pass (the card you need to vote)', '🎫', 'hook'],
      ['burgemeester', 'de burgemeester', 'the mayor', '🎖️', 'hook'],
    ],
    [
      ['Mag ik stemmen?', 'Am I allowed to vote?'],
      ['Mijn stempas kwam met de post.', 'My voting pass came in the post.'],
      ['De gemeenteraad beslist over mijn buurt.', 'The municipal council decides about my neighbourhood.'],
    ],
    [['Ga je woensdag stemmen?', 'Are you going to vote on Wednesday?'], ['Ja. Ik heb mijn stempas en mijn ID.', 'Yes. I have my voting pass and my ID.']],
  ),
  lesson(
    'police',
    'Police and your rights',
    [
      ['agent', 'de agent', 'the police officer', '👮'],
      ['boete', 'de boete', 'the fine (money you must pay as a punishment)', '💸', 'hook'],
      ['bezwaar', 'het bezwaar', 'the objection (you say in writing that you do not agree)', '✋', false],
      ['rechter', 'de rechter', 'the judge', '👩‍⚖️'],
      ['advocaat', 'de advocaat', 'the lawyer', '💼', 'hook'],
      ['wet', 'de wet', 'the law', '📜', false],
    ],
    [
      ['Ik heb een boete gekregen.', 'I got a fine.'],
      ['Ik wil bezwaar maken.', 'I want to object.'],
      ['Ik wil met een advocaat praten.', 'I want to talk to a lawyer.'],
    ],
    [['Mag ik uw identiteitsbewijs zien?', 'May I see your ID?'], ['Ja, hier is het. Wat is er aan de hand?', 'Yes, here it is. What is going on?']],
  ),
]);

// Unit Taal-C of docs/entree-aanvulling.md (part 5), with two words changed: "inloggen" and "het
// wachtwoord" are already words of l.aiprivate (they stay in the sentences and the chat), so
// "de gebruikersnaam" and "de inlogcode" take their place.
const onlineUnit = unit('online', 'Online at work', 'Online op je werk', '💻', '#3d5a80', [
  lesson(
    'login',
    'Logging in',
    [
      ['uitloggen', 'uitloggen', 'to log out', '🚪', 'motion'],
      ['account', 'het account', 'the account', '👤', 'hook'],
      ['scherm', 'het scherm', 'the screen', '🖥️'],
      ['vergrendelen', 'vergrendelen', 'to lock (a screen or a phone)', '🔒'],
      ['gebruikersnaam', 'de gebruikersnaam', 'the username', '🔤', 'hook'],
      ['inlogcode', 'de inlogcode', 'the login code (a code you get by text or in an app)', '🔢', 'hook'],
    ],
    [
      ['Ik ben mijn wachtwoord vergeten.', 'I forgot my password.'],
      ['Ik log altijd uit.', 'I always log out.'],
      ['Mijn DigiD geef ik aan niemand.', 'I give my DigiD to no one.'],
    ],
    [['Kun je inloggen?', 'Can you log in?'], ['Nee, mijn wachtwoord werkt niet.', 'No, my password does not work.']],
  ),
  lesson(
    'phish',
    'Fake e-mails',
    [
      ['afzender', 'de afzender', 'the sender', '👤'],
      ['klikken', 'klikken', 'to click', '🖱️'],
      ['bijlage', 'de bijlage', 'the attachment', '📎'],
      ['verdacht', 'verdacht', 'suspicious', '🤨', 'hook'],
      ['ictafdeling', 'de ICT-afdeling', 'the IT department', '🧑‍💻'],
      ['wijzigen', 'wijzigen', 'to change', '✏️', 'hook'],
    ],
    [
      ['Deze mail is verdacht.', 'This e-mail is suspicious.'],
      ['Ik open de bijlage niet.', 'I do not open the attachment.'],
      ['Ik wijzig mijn wachtwoord meteen.', 'I am changing my password right away.'],
    ],
    [['Heb je op de link geklikt?', 'Did you click on the link?'], ['Ja. Ik bel de ICT-afdeling.', 'Yes. I am calling the IT department.']],
  ),
]);

/** Lessons added at the end of an existing unit (Entree, 30 October 2026; l.feelwell in u.health, 5 November 2026). */
const entreeMore: Record<string, Lesson[]> = {
  'u.grow': [
    lesson(
      'mychoice',
      'What I am good at',
      [
        ['goedin', 'goed in', 'good at', '🌟', false],
        ['kiezen', 'kiezen', 'to choose', '🤔', 'motion'],
        ['beroep', 'het beroep', 'the profession, the kind of work', '🧑‍🍳', false],
        ['bijbaan', 'de bijbaan', 'the side job (a small job next to school)', '🛵', 'hook'],
        ['nauwkeurig', 'nauwkeurig', 'careful and exact', '🎯', 'hook'],
        ['meeloopdag', 'de meeloopdag', 'the job shadow day (a day you join someone at work)', '👣', 'hook'],
      ],
      [
        ['Ik kan goed met mijn handen werken.', 'I can work well with my hands.'],
        ['Ik werk graag met mensen.', 'I like working with people.'],
        ['Mag ik een dag meelopen?', 'May I join you for a day, to see the work?'],
      ],
      [['Waar ben je goed in?', 'What are you good at?'], ['Ik kan goed voor mensen zorgen. Thuis zorg ik voor mijn moeder.', 'I am good at caring for people. At home I care for my mother.']],
    ),
    lesson(
      'nextstep',
      'After Entree',
      [
        ['niveau2', 'niveau 2', 'level 2 (the next level of the mbo)', '2️⃣', 'hook'],
        ['startkwalificatie', 'de startkwalificatie', 'the basic qualification (a diploma at mbo level 2 or higher)', '🎓', 'hook'],
        ['bbl', 'de bbl', 'the bbl (you work at a company and go to school about one day a week)', '🔁', 'hook'],
        ['doorstromen', 'doorstromen', 'to go on (to a higher level)', '⏩', 'hook'],
        ['aanmelden', 'aanmelden', 'to sign up (for a school or a course)', '🖊️', 'hook'],
        ['opendag', 'de open dag', 'the open day (you can visit a school)', '🎈', 'hook'],
      ],
      [
        ['Na Entree wil ik naar niveau 2.', 'After Entree I want to go to level 2.'],
        ['Ik wil werken en leren tegelijk.', 'I want to work and learn at the same time.'],
        ['Wanneer is de open dag?', 'When is the open day?'],
      ],
      [['Wat ga je doen na Entree?', 'What are you going to do after Entree?'], ['Ik wil de bbl doen. Dan werk ik en leer ik.', 'I want to do the bbl. Then I work and I learn.']],
    ),
  ],
  'u.contact': [
    lesson(
      'email',
      'Writing to work',
      [
        ['mail', 'de mail', 'the e-mail', '📧'],
        ['onderwerp', 'het onderwerp', 'the subject (of an e-mail)', '🏷️', 'hook'],
        ['beste', 'beste', 'dear (at the start of a letter or e-mail)', '👋', 'hook'],
        ['beleefd', 'beleefd', 'polite', '🎩', 'hook'],
        ['nalezen', 'nalezen', 'to read again (to check before you send it)', '🔍', 'hook'],
        ['versturen', 'versturen', 'to send', '📤', 'motion'],
      ],
      [
        ['Wat zet ik bij het onderwerp?', 'What do I put as the subject?'],
        ['Ik lees mijn mail nog een keer na.', 'I read my e-mail once more.'],
        ['Ik verstuur de mail morgen.', 'I will send the e-mail tomorrow.'],
      ],
      [['Heb je de mail over je vrije dag gestuurd?', 'Did you send the e-mail about your day off?'], ['Nog niet. Ik lees hem eerst na.', 'Not yet. I am reading it again first.']],
    ),
  ],
  'u.money': [
    lesson(
      'budget',
      'Your money each month',
      [
        ['vastelasten', 'de vaste lasten', 'the fixed costs (rent, insurance, phone: every month)', '🧾', 'hook'],
        ['sparen', 'sparen', 'to save (money)', '🐷'],
        ['abonnement', 'het abonnement', 'the subscription (you pay for it every month)', '🔁', 'hook'],
        ['achterafbetalen', 'achteraf betalen', 'to pay later (buy now, pay later)', '⏳', 'hook'],
        ['bedenktijd', 'de bedenktijd', 'the cooling-off period (time to change your mind)', '🤔', false],
        ['garantie', 'de garantie', 'the guarantee (it must work, or you get it fixed)', '🛡️', 'hook'],
      ],
      [
        ['Eerst betaal ik de vaste lasten.', 'First I pay the fixed costs.'],
        ['Ik spaar elke maand een beetje.', 'I save a little every month.'],
        ['Ik zeg dit abonnement op.', 'I am cancelling this subscription.'],
      ],
      [['Koop die telefoon nu en betaal later!', 'Buy that phone now and pay later!'], ['Nee, dank je. Achteraf betalen is ook een schuld.', 'No, thank you. Paying later is also a debt.']],
    ),
  ],
  'u.health': [
    lesson(
      'healthy',
      'Fit for work',
      [
        ['slapen', 'slapen', 'to sleep', '😴'],
        ['ontbijt', 'het ontbijt', 'the breakfast', '🍞'],
        ['bewegen', 'bewegen', 'to move, to be active', '🚶'],
        ['moe', 'moe', 'tired', '🥱'],
        ['drugs', 'de drugs', 'the drugs', '🚷', false],
        ['somber', 'somber', 'low, down (sad for a long time)', '🌫️', 'hook'],
      ],
      [
        ['Ik ben erg moe vandaag.', 'I am very tired today.'],
        // "Ik eet een ontbijt" is not how Dutch says it (4 November 2026); not recorded yet either way.
        ['Ik ontbijt altijd eerst.', 'I always have breakfast first.'],
        ['In de pauze ga ik even wandelen.', 'In the break I go for a short walk.'],
      ],
      [['Wil je een pilletje? Dan blijf je wakker.', 'Do you want a pill? Then you stay awake.'], ['Nee, dank je. Ik werk niet onder invloed.', 'No, thank you. I do not work under the influence.']],
    ),
    // "Je goed voelen op het werk" (the owner's request, 5 November 2026): tired, too much work,
    // bad sleep from shift work, homesickness, and who to talk to. In Gezondheid, after "Fit for
    // work" (l.healthy: slapen, moe, somber), not in "Omgang met collega's": it goes on from sleep
    // and the huisarts, and it is about how you feel, not about a colleague. "slapen", "moe" and
    // "somber" (l.healthy), "te veel" (l.clear), "praten" (l.speakup), "de huisarts" (l.doctor),
    // "de bedrijfsarts" (l.illness) and "de vertrouwenspersoon" (l.respect) are already words of
    // other lessons: here they come in the sentences, the chat and the tip. Drawn: "wakker liggen"
    // (Amina awake in bed, a clock at night) and "de familie" (a family under a heart); the other
    // four are feelings or arrangements without one plain scene (picture: false).
    lesson(
      'feelwell',
      'Feeling good at work',
      [
        ['werkdruk', 'de werkdruk', 'the pressure of work (too much work in too little time)', '😮‍💨', 'hook'],
        ['wakkerliggen', 'wakker liggen', 'to lie awake (you cannot sleep)', '🛏️'],
        ['ploegendienst', 'de ploegendienst', 'shift work (early, late and night shifts in turn)', '🔄', 'hook'],
        ['heimwee', 'het heimwee', 'homesickness (you miss home)', '🧳', 'hook'],
        ['familie', 'de familie', 'the family', '👨‍👩‍👧'],
        ['alleen', 'alleen', 'alone', '🧍', 'hook'],
      ],
      [
        ['Ik slaap slecht door de ploegendienst.', 'I sleep badly because of the shift work.'],
        ['Het is te veel. Ik red het niet alleen.', 'It is too much. I cannot manage it alone.'],
        ['Ik heb heimwee. Mijn familie is ver weg.', 'I am homesick. My family is far away.'],
      ],
      [['Gaat het wel met je?', 'Are you doing okay?'], ['Niet zo goed. Ik lig vaak wakker.', 'Not so good. I often lie awake.']],
    ),
  ],
};

// ---- Transport and delivery (the owner's request, 5 November 2026) ----
// A sector unit appended at the very end, so every existing course keeps its order. It is the
// second own unit of the sector Logistiek (src/content/sectors.ts): in the path of a learner who
// chose it, it comes right after "In het magazijn"; for the other sectors it waits with the other
// sectors' units. Already words of other lessons, used here in a sentence, the chat or a tip
// only: "de scanner" (l.things), "het adres" (l.bsn), "de klant" (l.checkout), "de handtekening"
// (l.workorder), "tekenen" (l.contract), "de foto" (l.phone), "kapot" (l.handover), "de buur"
// (l.roundsounds, as "de buren"), "tillen" (l.directions), "de pauze" (l.shift), "glad"
// (l.cleansafe), "rustig" (l.clear), "het weer" (l.smalltalk), "de telefoon" (l.phone) and "de
// zzp’er" and "de werknemer" (l.permit). "het busje" (l.jobends) is the van that brings workers;
// here the delivery van is "de bestelbus".

const deliveryUnit = unit('delivery', 'Transport and delivery', 'Vervoer en bezorging', '🚚', '#9a3412', [
  lesson(
    'parcel',
    'Delivering parcels',
    [
      ['pakket', 'het pakket', 'the parcel', '📦'],
      ['bestelbus', 'de bestelbus', 'the delivery van', '🚚'],
      ['bezorgen', 'bezorgen', 'to deliver (bring to the customer)', '📬'],
      ['inladen', 'inladen', 'to load (put things into the van)', '📥'],
      ['aanbellen', 'aanbellen', 'to ring the doorbell', '🔔'],
      ['bewijs', 'het bewijs', 'the proof (something that shows what happened)', '🧾', 'hook'],
    ],
    [
      ['Ik scan elk pakket.', 'I scan every parcel.'],
      ['De klant is niet thuis.', 'The customer is not at home.'],
      ['Wilt u een pakket voor de buren aannemen?', 'Would you take in a parcel for the neighbours?'],
    ],
    [['Is dit pakket voor mij?', 'Is this parcel for me?'], ['Ja. Wilt u hier even tekenen?', 'Yes. Would you sign here, please?']],
  ),
  lesson(
    'road',
    'Safe and fair on the road',
    [
      ['rijden', 'rijden', 'to drive', '🛣️'],
      ['zwaar', 'zwaar', 'heavy', '🏋️'],
      ['steekwagen', 'de steekwagen', 'the hand truck (a trolley for heavy boxes)', '🛒'],
      ['route', 'de route', 'the route (the way you drive)', '🗺️'],
      ['loondienst', 'in loondienst', 'employed (you work for a boss and get a wage)', '🧑‍💼', false],
      ['bepalen', 'bepalen', 'to decide (say how it must be done)', '👉', false],
    ],
    [
      ['Dit pakket is te zwaar. Ik pak de steekwagen.', 'This parcel is too heavy. I am getting the hand truck.'],
      ['Het is glad. Ik rij rustig.', 'It is slippery. I am driving slowly.'],
      ['Wie bepaalt mijn route en mijn tijden?', 'Who decides my route and my times?', ['Wie bepaalt mijn tijden en mijn route?']],
    ],
    [['Kun je vandaag nog een rit doen?', 'Can you do one more run today?'], ['Nee, dan heb ik geen tijd voor mijn pauze.', 'No, then I have no time for my break.']],
  ),
  // "Checking the van" and "Delays on the road" (l.vancheck, l.delay, 14 November 2026, the owner's
  // request: the two units of Logistiek grow to four lessons as well). Already words of other
  // lessons, used here in a sentence or the chat only: "de deur", "kapot" (l.handover), "de
  // bestelbus" and "het pakket" (l.parcel).
  lesson(
    'vancheck',
    'Checking the van',
    [
      ['schade', 'de schade', 'the damage', '💥'],
      ['deuk', 'de deuk', 'the dent', '🚗'],
      ['spiegel', 'de spiegel', 'the mirror', '🪞'],
      ['tanken', 'tanken', 'to fill up (put fuel in the van)', '⛽'],
      ['opladen', 'opladen', 'to charge (an electric van, a phone)', '🔌'],
      ['parkeren', 'parkeren', 'to park', '🅿️'],
    ],
    [
      ['Er zit een deuk in de deur.', 'There is a dent in the door.'],
      ['Deze schade was er al.', 'This damage was already there.'],
      ['Ik moet eerst nog tanken.', 'I still have to fill up first.'],
    ],
    [['Is alles goed met de bestelbus?', 'Is everything fine with the van?'], ['Nee, de spiegel is kapot.', 'No, the mirror is broken.']],
  ),
  lesson(
    'delay',
    'Delays on the road',
    [
      ['file', 'de file', 'the traffic jam', '🚗'],
      ['vertraging', 'de vertraging', 'the delay (you are later than planned)', '⏳'],
      ['omleiding', 'de omleiding', 'the diversion (another road, because the road is closed)', '↪️'],
      ['navigatie', 'de navigatie', 'the navigation (the app that shows the way)', '🧭'],
      ['planner', 'de planner', 'the planner (the person who makes the routes)', '🗓️'],
      ['retour', 'het retour', 'the return (a parcel that goes back)', '↩️'],
    ],
    [
      ['Ik sta in de file.', 'I am in a traffic jam.'],
      ['Ik heb een half uur vertraging.', 'I have a delay of half an hour.'],
      ['Dit pakket gaat retour.', 'This parcel goes back.'],
    ],
    [['Waar ben je nu?', 'Where are you now?'], ['Bij de omleiding. Ik ben tien minuten later.', 'At the diversion. I will be ten minutes later.']],
  ),
]);

// ---- The basis units at four lessons (23 November 2026) ----
// The owner's request ("Ga door met de basisonderwerpen naar 4 lessen"): eleven basis units of this
// file had two lessons; each gets two more, at the end of the unit (before its mixed review, which
// picks the new words by itself). "Tijd en rooster" and "Als het misgaat" are in curriculum.ts.
// Words that are already words of other lessons come in a sentence or the chat only: "de loonstrook"
// is avoided in the lines (a Belgian learner says "de loonbrief"). The tips are in workTips.ts; the
// rights in them have a ⚖️ note there and a section in docs/juridische-check.md. Translations follow
// (src/content/translationPending.ts), and so do the drawings (placeholders in src/pictures/basis).

const basisFour: Record<string, Lesson[]> = {
  // Solliciteren: the vacancy, and after the interview. "de vacature" (l.findwork), "het
  // diploma" (l.diploma) and "de ervaring" (l.cv) come in a sentence or the tip only.
  'u.apply': [
    lesson(
      'vacancy',
      'Reading a vacancy',
      [
        ['advertentie', 'de advertentie', 'the ad (a text that offers a job or a thing)', '📰'],
        ['eis', 'de eis', 'the requirement (what you must have or can do)', '📌', false],
        ['parttime', 'parttime', 'part-time (fewer hours a week)', '🌗', 'hook'],
        ['fulltime', 'fulltime', 'full-time (a whole working week)', '🌕', 'hook'],
        ['sollicitatiebrief', 'de sollicitatiebrief', 'the application letter', '💌'],
        ['contactpersoon', 'de contactpersoon', 'the contact person (the person you can call or write to)', '📇', 'hook'],
      ],
      [
        ['Ik zag uw advertentie op internet.', 'I saw your ad on the internet.'],
        ['Is de baan parttime of fulltime?', 'Is the job part-time or full-time?'],
        ['Wat zijn de eisen?', 'What are the requirements?'],
      ],
      [['Waarom belt u?', 'Why are you calling?'], ['Ik bel over uw vacature. Is die nog open?', 'I am calling about your vacancy. Is it still open?']],
    ),
    lesson(
      'result',
      'After the interview',
      [
        ['aangenomen', 'aangenomen', 'hired (you got the job)', '🥳'],
        ['afwijzing', 'de afwijzing', 'the rejection (you did not get the job)', '🙁', 'hook'],
        ['aanbod', 'het aanbod', 'the offer (they offer you the job)', '🤲', 'hook'],
        ['proefdag', 'de proefdag', 'the trial day (one day of work, to try)', '🧪'],
        ['nabellen', 'nabellen', 'to call back (to ask how it is going)', '📞'],
        ['teleurgesteld', 'teleurgesteld', 'disappointed', '😞'],
      ],
      [
        ['U bent aangenomen!', 'You are hired!'],
        ['Ik heb een afwijzing gekregen.', 'I got a rejection.'],
        ['Is de proefdag betaald?', 'Is the trial day paid?'],
      ],
      [['Helaas, we kiezen voor iemand anders.', 'Unfortunately, we are choosing someone else.'], ['Jammer. Mag ik vragen waarom?', 'Too bad. May I ask why?']],
    ),
  ],
  // Wonen en papieren: residence papers, and moving house. "verlopen" (l.holiday), "verhuizen"
  // (l.jobends), "het adres" (l.bsn), "doorgeven" (l.privacy) and "het paspoort" (l.warning) come in
  // a sentence or the chat only.
  'u.papers': [
    lesson(
      'residence',
      'Your residence papers',
      [
        ['verblijfsvergunning', 'de verblijfsvergunning', 'the residence permit', '📇'],
        ['pasfoto', 'de pasfoto', 'the passport photo', '🖼️'],
        ['vingerafdruk', 'de vingerafdruk', 'the fingerprint', '👆'],
        ['geldig', 'geldig', 'valid (still good to use)', '✔️', 'hook'],
        ['verloopdatum', 'de verloopdatum', 'the expiry date (the last day it is valid)', '📆', 'hook'],
        ['volgnummer', 'het volgnummer', 'the queue number (the ticket with your turn)', '🎟️'],
      ],
      [
        ['Mijn verblijfsvergunning is nog een jaar geldig.', 'My residence permit is valid for one more year.'],
        ['Wat is de verloopdatum van je paspoort?', 'What is the expiry date of your passport?'],
        ['Ik heb een afspraak bij de gemeente.', 'I have an appointment at the town hall.'],
      ],
      [['Uw verblijfsvergunning is bijna verlopen.', 'Your residence permit has almost expired.'], ['Dan vraag ik meteen een nieuwe aan.', 'Then I will apply for a new one right away.']],
    ),
    lesson(
      'newhome',
      'Moving house',
      [
        ['brievenbus', 'de brievenbus', 'the letterbox', '📪'],
        ['meterstand', 'de meterstand', 'the meter reading (the numbers on the meter for gas, power or water)', '⏲️'],
        ['naambordje', 'het naambordje', 'the name sign (your name at the door)', '🏷️'],
        ['woning', 'de woning', 'the home (a house or a flat)', '🏠'],
        ['doorsturen', 'doorsturen', 'to forward (send on to a new address)', '➡️', 'hook'],
        ['verhuisdag', 'de verhuisdag', 'the moving day', '🛻'],
      ],
      [
        ['Ik verhuis volgende week.', 'I am moving next week.'],
        ['Mijn naam staat niet op de brievenbus.', 'My name is not on the letterbox.'],
        ['Ik geef mijn nieuwe adres door.', 'I am passing on my new address.'],
      ],
      [['Waar woon je nu?', 'Where do you live now?'], ['In een nieuwe woning. Hier is mijn nieuwe adres.', 'In a new home. Here is my new address.']],
    ),
  ],
  // Loon: the parts of the payslip, and late, missing or cash pay. "de loonstrook" (l.payslip),
  // "het loon" (l.payslip), "de schuld" (l.warning) and "de bankrekening" (l.extra) come in a
  // sentence, the chat or the tip only.
  'u.pay': [
    lesson(
      'payparts',
      'What is on your payslip',
      [
        ['pensioen', 'het pensioen', 'the pension (money for when you are old)', '👵'],
        ['periode', 'de periode', 'the period (the weeks or the month of this pay)', '🗓️', false],
        ['bedrag', 'het bedrag', 'the amount (of money)', '🔢', 'hook'],
        ['totaal', 'het totaal', 'the total', '🧮', 'hook'],
        ['afkorting', 'de afkorting', 'the abbreviation (a short form of a word)', '🔤', 'hook'],
        ['personeelsnummer', 'het personeelsnummer', 'the staff number (your number at the company)', '#️⃣', 'hook'],
      ],
      [
        ['Wat betekent deze afkorting?', 'What does this abbreviation mean?'],
        ['Dit bedrag gaat naar mijn pensioen.', 'This amount goes to my pension.'],
        ['Over welke periode is dit loon?', 'Which period is this pay for?'],
      ],
      [['Wat is je personeelsnummer?', 'What is your staff number?'], ['Dat staat bovenaan, naast mijn naam.', 'It is at the top, next to my name.']],
    ),
    lesson(
      'latepay',
      'Late, missing or cash pay',
      [
        ['zwartwerken', 'zwart werken', 'to work off the books (no contract, no tax, no rights on paper)', '🕶️', false],
        ['voorschot', 'het voorschot', 'the advance (part of your pay before payday)', '💵'],
        ['nabetaling', 'de nabetaling', 'the back pay (money you get later, to correct your pay)', '🔙', 'hook'],
        ['tekort', 'het tekort', 'the shortfall (money that is missing)', '🕳️', 'hook'],
        ['betaaldag', 'de betaaldag', 'the payday', '🗓️'],
        ['bankafschrift', 'het bankafschrift', 'the bank statement (a list of the money in and out)', '📄'],
      ],
      [
        ['Mijn loon is te laat.', 'My pay is late.'],
        ['Ik werk niet zwart.', 'I do not work off the books.'],
        ['Kan ik een voorschot krijgen?', 'Can I get an advance?'],
      ],
      [['Je krijgt het tekort volgende maand.', 'You will get the missing money next month.'], ['Kan ik dat op papier krijgen?', 'Can I get that on paper?']],
    ),
  ],
  // Verlof: planning your holiday, and special days off. "de vakantiedagen" and "het verlof"
  // (l.leave) and "het formulier" (l.details) come in a sentence or the chat only.
  'u.leave': [
    lesson(
      'holiday',
      'Planning your holiday',
      [
        ['saldo', 'het saldo', 'the balance (how many days you still have)', '⚖️', false],
        ['goedkeuren', 'goedkeuren', 'to approve (to say yes to it)', '✅', 'hook'],
        ['verlopen', 'verlopen', 'to expire (it is no longer valid)', '⌛', 'hook'],
        ['zomervakantie', 'de zomervakantie', 'the summer holiday', '☀️'],
        ['drukte', 'de drukte', 'the busy time (a lot of work)', '🐝', 'hook'],
        ['aanvraag', 'de aanvraag', 'the request (you ask for something, often on a form)', '🗒️', 'hook'],
      ],
      [
        ['Hoeveel vakantiedagen heb ik nog?', 'How many days off do I still have?'],
        ['Mijn verlof is goedgekeurd.', 'My leave is approved.'],
        ['Ik vul het formulier in.', 'I am filling in the form.'],
      ],
      [['In de zomer is het druk. Kun je in mei op vakantie?', 'In summer it is busy. Can you go on holiday in May?'], ['Liever in juli. Dan is mijn familie thuis.', 'I would rather go in July. Then my family is at home.']],
    ),
    lesson(
      'special',
      'Special days off',
      [
        ['bruiloft', 'de bruiloft', 'the wedding', '💒'],
        ['begrafenis', 'de begrafenis', 'the funeral', '🕯️'],
        ['geboorteverlof', 'het geboorteverlof', 'the birth leave (for the partner, when a baby is born)', '👶', 'hook'],
        ['bijzonderverlof', 'het bijzonder verlof', 'the special leave (for example for a wedding or a funeral)', '📅', false],
        ['kerstdagen', 'de kerstdagen', 'Christmas (the two Christmas days)', '🎄'],
        ['vrijvragen', 'vrij vragen', 'to ask for a day off', '🙋', 'hook'],
      ],
      [
        ['Mijn broer gaat trouwen. Kan ik vrij vragen?', 'My brother is getting married. Can I ask for a day off?'],
        ['Mijn oom is overleden. De begrafenis is vrijdag.', 'My uncle has died. The funeral is on Friday.'],
        ['Moet ik werken met de kerstdagen?', 'Do I have to work at Christmas?'],
      ],
      [['Gefeliciteerd met je baby! Neem je geboorteverlof?', 'Congratulations on your baby! Are you taking birth leave?'], ['Ja, de eerste week ben ik thuis.', 'Yes, the first week I am at home.']],
    ),
  ],
  // Ziekte: unwell at work or on holiday, and hurt by your work. "ziek" and "de dokter" (l.sick),
  // "naar huis" (in the chat), "het rapport" (l.report) and "de foto" (l.phone) come in a sentence,
  // the chat or the tip only.
  'u.sick': [
    lesson(
      'unwell',
      'Feeling unwell',
      [
        ['hoofdpijn', 'de hoofdpijn', 'the headache', '😣'],
        ['griep', 'de griep', 'the flu', '🤧'],
        ['verkouden', 'verkouden', 'having a cold', '😷'],
        ['nietlekker', 'niet lekker', 'not well (you feel a bit sick)', '😕', 'hook'],
        ['naarhuis', 'naar huis gaan', 'to go home', '🚶‍♀️'],
        ['uitzieken', 'uitzieken', 'to stay home until you are well', '🛏️', 'hook'],
      ],
      [
        ['Ik voel me niet lekker.', 'I do not feel well.'],
        ['Ik heb hoofdpijn en ik ben verkouden.', 'I have a headache and I have a cold.'],
        ['Ik ga naar huis. Ik ben ziek.', 'I am going home. I am sick.'],
      ],
      [['Je ziet bleek. Gaat het?', 'You look pale. Are you okay?'], ['Nee, ik voel me niet lekker. Mag ik naar huis?', 'No, I do not feel well. May I go home?']],
    ),
    lesson(
      'injury',
      'Hurt by your work',
      [
        ['bedrijfsongeval', 'het bedrijfsongeval', 'the accident at work', '🚧'],
        ['verzekering', 'de verzekering', 'the insurance', '☂️', false],
        ['schadevergoeding', 'de schadevergoeding', 'the compensation (money for the damage)', '💷', false],
        ['oorzaak', 'de oorzaak', 'the cause (why it happened)', '❓', false],
        ['letsel', 'het letsel', 'the injury (harm to your body)', '🦴', 'hook'],
        ['verklaring', 'de verklaring', 'the statement (what you write or say about what happened)', '🖊️', 'hook'],
      ],
      [
        ['Ik heb een bedrijfsongeval gehad.', 'I have had an accident at work.'],
        ['Wat was de oorzaak?', 'What was the cause?'],
        ['Mijn collega heeft het gezien.', 'My colleague saw it.'],
      ],
      [['Wil je hier je verklaring opschrijven?', 'Will you write down your statement here?'], ['Ja. Mag ik een kopie?', 'Yes. May I have a copy?']],
    ),
  ],
  // Uitbuiting herkennen: a debt that keeps you stuck, and the inspection. "de schuld" and "het
  // paspoort" (l.warning) and "betalen" (l.extra) come in a sentence or the chat only.
  'u.exploit': [
    lesson(
      'debt',
      'A debt to the boss or the agency',
      [
        ['lening', 'de lening', 'the loan', '🪙', 'hook'],
        ['lenen', 'lenen', 'to borrow, to lend', '🤝', 'hook'],
        ['vastzitten', 'vastzitten', 'to be stuck (you cannot leave)', '🪤', false],
        ['tussenpersoon', 'de tussenpersoon', 'the middleman (someone who arranges work for money)', '🕴️'],
        ['rente', 'de rente', 'the interest (extra money you pay on a loan)', '📈', 'hook'],
        ['belofte', 'de belofte', 'the promise', '🤞', false],
      ],
      [
        ['Ik moest betalen voor deze baan.', 'I had to pay for this job.'],
        ['Mijn schuld wordt elke maand hoger.', 'My debt gets higher every month.'],
        ['De tussenpersoon heeft mijn paspoort.', 'The middleman has my passport.'],
      ],
      [['Je mag pas weg als je schuld betaald is.', 'You may only leave when your debt is paid.'], ['Dat mag niet. Ik vraag hulp.', 'That is not allowed. I am asking for help.']],
    ),
    lesson(
      'inspection',
      'The inspection and other help',
      [
        ['inspectie', 'de inspectie', 'the inspection (people who check if work is fair and safe)', '🕵️'],
        ['controle', 'de controle', 'the check', '☑️', 'hook'],
        ['slachtoffer', 'het slachtoffer', 'the victim', '🧎', false],
        ['mensenhandel', 'de mensenhandel', 'human trafficking (people are used and sold for work or sex)', '⛓️', false],
        ['vertrouwen', 'vertrouwen', 'to trust', '🫱', false],
        ['tolk', 'de tolk', 'the interpreter', '🗣️'],
      ],
      [
        ['Morgen komt de inspectie.', 'Tomorrow the inspection is coming.'],
        ['Mag ik een tolk?', 'May I have an interpreter?'],
        ['Ik vertrouw deze man niet.', 'I do not trust this man.'],
      ],
      [['Wil je met de inspectie praten?', 'Do you want to talk to the inspection?'], ['Ja, maar mijn baas mag het niet horen.', 'Yes, but my boss may not hear it.']],
    ),
  ],
  // Naar je werk: carpool and the work van, and the train. "het rijbewijs" (l.carjob), "de
  // vertraging" (l.delay), "het bericht" (l.texting) and "ophalen" (l.kids) come in a sentence,
  // the chat or the tip only.
  'u.travel': [
    lesson(
      'carpool',
      'Carpool and the work van',
      [
        ['carpoolen', 'carpoolen', 'to carpool (drive to work together in one car)', '🚙'],
        ['meerijden', 'meerijden', 'to ride along (in someone else’s car)', '🚘'],
        ['gordel', 'de gordel', 'the seat belt', '🪢'],
        ['instappen', 'instappen', 'to get in (a car, a bus or a train)', '⤴️'],
        ['uitstappen', 'uitstappen', 'to get out (of a car, a bus or a train)', '⤵️'],
        ['bijrijder', 'de bijrijder', 'the passenger (next to the driver)', '🧑‍✈️', 'hook'],
      ],
      [
        ['Mag ik met jou meerijden?', 'May I ride along with you?'],
        ['Doe je gordel om.', 'Put on your seat belt.'],
        ['Ik stap uit bij het station.', 'I get out at the station.'],
      ],
      [['Wie rijdt er morgen?', 'Who is driving tomorrow?'], ['Ik rij. Om zes uur haal ik je op.', 'I am driving. At six I will pick you up.']],
    ),
    lesson(
      'train',
      'Train, delays and being late',
      [
        ['station', 'het station', 'the station', '🚉'],
        ['perron', 'het perron', 'the platform (where you get on the train)', '🛤️'],
        ['overstappen', 'overstappen', 'to change (to another train or bus)', '🔁'],
        ['uitvallen', 'uitvallen', 'to be cancelled (the train does not go)', '🚫'],
        ['kaartje', 'het kaartje', 'the ticket', '🎫'],
        ['reisplanner', 'de reisplanner', 'the journey planner (an app that shows trains and buses)', '🗺️', 'hook'],
      ],
      [
        ['Mijn trein valt uit.', 'My train is cancelled.'],
        ['Ik moet één keer overstappen.', 'I have to change once.'],
        ['Van welk perron gaat de trein?', 'From which platform does the train leave?'],
      ],
      [['Waarom ben je zo laat?', 'Why are you so late?'], ['Mijn trein viel uit. Ik heb je een bericht gestuurd.', 'My train was cancelled. I sent you a message.']],
    ),
  ],
  // Je werk afronden: your own check, and leaving your workplace. "nakijken" and "op slot"
  // (l.handover), "netjes" (l.givefeedback), "het licht" (l.bike) and "dichtdoen" (l.onoff) come in a
  // sentence or the chat only.
  'u.finish': [
    lesson(
      'checklist',
      'Check before you finish',
      [
        ['checklist', 'de checklist', 'the checklist (a list of things to check)', '📋'],
        ['afvinken', 'afvinken', 'to tick off (put a tick behind a task)', '✔️'],
        ['overdoen', 'overdoen', 'to do again', '🔂', 'hook'],
        ['compleet', 'compleet', 'complete (nothing is missing)', '🧩', 'hook'],
        ['vergeten', 'vergeten', 'to forget', '🤦', 'hook'],
        ['resultaat', 'het resultaat', 'the result', '🏆', false],
      ],
      [
        ['Ik vink alles af op de checklist.', 'I tick off everything on the checklist.'],
        ['Is de bestelling compleet?', 'Is the order complete?'],
        ['Dit moet ik overdoen.', 'I have to do this again.'],
      ],
      [['Ben je niets vergeten?', 'Have you not forgotten anything?'], ['Ik kijk nog één keer op de checklist.', 'I will look at the checklist one more time.']],
    ),
    lesson(
      'leavesite',
      'Leaving your workplace',
      [
        ['terugzetten', 'terugzetten', 'to put back (in its place)', '🔙'],
        ['vegen', 'vegen', 'to sweep', '🧹'],
        ['vloer', 'de vloer', 'the floor', '🟫'],
        ['uitdoen', 'uitdoen', 'to switch off (the light, a machine)', '💡'],
        ['alslaatste', 'als laatste', 'as the last one', '🔚', 'hook'],
        ['achterlaten', 'achterlaten', 'to leave behind (how you leave your place)', '🧳', 'hook'],
      ],
      [
        ['Ik laat mijn plek netjes achter.', 'I leave my place tidy.'],
        ['Wie gaat er als laatste weg?', 'Who leaves last?'],
        ['Doe het licht uit en de deur dicht.', 'Switch off the light and close the door.'],
      ],
      [['Ga jij als laatste weg vandaag?', 'Are you the last one to leave today?'], ['Ja. Ik doe alles uit en de deur op slot.', 'Yes. I switch everything off and lock the door.']],
    ),
  ],
  // Stage lopen: every day at your placement, and its end. "de stage" and "de school"
  // (l.placement), "ziek" (l.sick), "halen" (l.certs) and "het diploma" (l.diploma) come in a
  // sentence, the chat or the tip only.
  'u.stage': [
    lesson(
      'stagedays',
      'Every day at your placement',
      [
        ['stageplek', 'de stageplek', 'the placement (the company where you do your placement)', '🏢'],
        ['afwezig', 'afwezig', 'absent (not there)', '🚷', 'hook'],
        ['aanwezig', 'aanwezig', 'present (there)', '🙌', 'hook'],
        ['stagevergoeding', 'de stagevergoeding', 'the placement allowance (money you may get at your placement)', '💴', 'hook'],
        ['begeleiding', 'de begeleiding', 'the guidance (help from your guide)', '🧑‍🏫', 'hook'],
        ['leerling', 'de leerling', 'the student (at school)', '✏️'],
      ],
      [
        ['Ik ben morgen afwezig. Ik ben ziek.', 'I am absent tomorrow. I am sick.'],
        ['Krijg ik een stagevergoeding?', 'Do I get a placement allowance?'],
        ['Op mijn stageplek werk ik vier dagen.', 'At my placement I work four days.'],
      ],
      [['Waarom was je gisteren afwezig?', 'Why were you absent yesterday?'], ['Ik was ziek. Ik heb de school en het bedrijf gebeld.', 'I was sick. I called the school and the company.']],
    ),
    lesson(
      'stageend',
      'The end of your placement',
      [
        ['eindgesprek', 'het eindgesprek', 'the final talk (at the end of your placement)', '🗨️'],
        ['geslaagd', 'geslaagd', 'passed (you did it well enough)', '🏅'],
        ['gezakt', 'gezakt', 'failed (not good enough this time)', '📉', 'hook'],
        ['herkansing', 'de herkansing', 'the resit (a new chance)', '🎲', 'hook'],
        ['bedanken', 'bedanken', 'to thank', '💐'],
        ['trakteren', 'trakteren', 'to treat (bring something nice to eat for everyone)', '🍰'],
      ],
      [
        ['Morgen heb ik mijn eindgesprek.', 'Tomorrow I have my final talk.'],
        ['Ik ben geslaagd voor mijn stage.', 'I passed my placement.'],
        ['Ik wil iedereen bedanken.', 'I want to thank everyone.'],
      ],
      [['Je laatste dag! Wat ga je nu doen?', 'Your last day! What are you going to do now?'], ['Eerst mijn diploma halen. Dan zoek ik werk.', 'First get my diploma. Then I will look for work.']],
    ),
  ],
  // Meedoen in Nederland: your neighbourhood, and school, sports and volunteering. "praten"
  // (l.speakup), "de bibliotheek" (l.keeplearning) and "de school" (l.placement) come in a sentence,
  // the chat or the tip only.
  'u.society': [
    lesson(
      'neighbours',
      'Your neighbourhood',
      [
        ['buurt', 'de buurt', 'the neighbourhood', '🏙️'],
        ['buurthuis', 'het buurthuis', 'the community centre (a house for activities in your neighbourhood)', '🏬'],
        ['straat', 'de straat', 'the street', '🏘️'],
        ['kennismaken', 'kennismaken', 'to get to know (meet someone for the first time)', '🤗', 'hook'],
        ['overlast', 'de overlast', 'the nuisance (noise or trouble for others)', '🔊', 'hook'],
        ['buurvrouw', 'de buurvrouw', 'the neighbour (a woman)', '👩'],
      ],
      [
        ['Ik woon sinds kort in deze straat.', 'I have lived in this street for a short time.'],
        ['In de bibliotheek oefen ik Nederlands.', 'In the library I practise Dutch.'],
        ['Sorry voor de overlast.', 'Sorry for the nuisance.'],
      ],
      [['Hallo, ik ben je nieuwe buurvrouw.', 'Hello, I am your new neighbour.'], ['Leuk om kennis te maken! Ik ben Ali.', 'Nice to meet you! I am Ali.']],
    ),
    lesson(
      'join',
      'School, sports and volunteering',
      [
        ['vrijwilliger', 'de vrijwilliger', 'the volunteer (someone who helps without pay)', '🙋‍♂️'],
        ['vrijwilligerswerk', 'het vrijwilligerswerk', 'the volunteer work', '🫶', 'hook'],
        ['sportclub', 'de sportclub', 'the sports club', '⚽'],
        ['ouderavond', 'de ouderavond', 'the parents’ evening (at school)', '👪'],
        ['leraar', 'de leraar', 'the teacher', '👨‍🏫'],
        ['basisschool', 'de basisschool', 'the primary school', '🖍️'],
      ],
      [
        ['Mijn zoon gaat naar de basisschool.', 'My son goes to primary school.'],
        ['Ik speel voetbal bij een sportclub.', 'I play football at a sports club.'],
        ['Op zaterdag doe ik vrijwilligerswerk.', 'On Saturday I do volunteer work.'],
      ],
      [['Kom je naar de ouderavond?', 'Are you coming to the parents’ evening?'], ['Ja. Ik wil graag met de leraar praten.', 'Yes. I would like to talk to the teacher.']],
    ),
  ],
  // Online op je werk: photos and data, and a safe phone and computer. "de foto" (l.phone), "de
  // privacy" and "de toestemming" (l.privacy), "de camera" (l.translate), "de app" (l.texting) and "de
  // ICT-afdeling" (l.phish) come in a sentence, the chat or the tip only.
  'u.online': [
    lesson(
      'workphotos',
      'Photos and data',
      [
        ['gezicht', 'het gezicht', 'the face', '🧑'],
        ['klantgegevens', 'de klantgegevens', 'the customer details (name, address, phone of a customer)', '🗃️', 'hook'],
        ['onlinezetten', 'online zetten', 'to post online', '🌐', 'hook'],
        ['wissen', 'wissen', 'to delete', '❎', 'hook'],
        ['werktelefoon', 'de werktelefoon', 'the work phone', '📟'],
        ['bestand', 'het bestand', 'the file (on a computer)', '🗄️', 'hook'],
      ],
      [
        ['Ik zet geen foto’s van het werk online.', 'I do not post photos of work online.'],
        ['Ik wis de foto meteen.', 'I delete the photo right away.'],
        ['Zijn gezicht staat op de foto.', 'His face is in the photo.'],
      ],
      [['Mag ik een foto van je maken? Voor internet.', 'May I take a photo of you? For the internet.'], ['Nee, liever niet. Ik wil niet online.', 'No, I would rather not. I do not want to be online.']],
    ),
    lesson(
      'device',
      'A safe phone and computer',
      [
        ['update', 'de update', 'the update (a new version of an app or a program)', '⬆️', 'hook'],
        ['virus', 'het virus', 'the virus (a program that harms your computer)', '👾'],
        ['wifi', 'de wifi', 'the wifi', '📶'],
        ['usbstick', 'de usb-stick', 'the USB stick', '💾'],
        ['installeren', 'installeren', 'to install', '⬇️', 'hook'],
        ['openbaar', 'openbaar', 'public (for everyone)', '🌍', false],
      ],
      [
        ['Ik installeer de update vanavond.', 'I am installing the update tonight.'],
        ['Deze usb-stick lag op de grond.', 'This USB stick was lying on the floor.'],
        ['Is deze wifi veilig?', 'Is this wifi safe?'],
      ],
      [['Mag ik deze app op de werktelefoon zetten?', 'May I put this app on the work phone?'], ['Vraag het eerst aan de ICT-afdeling.', 'Ask the IT department first.']],
    ),
  ],
};

/** A unit with its two lessons of 23 November 2026 at the end (basisFour above), or the unit itself. */
const withFour = (u: Unit): Unit => (basisFour[u.id] ? { ...u, lessons: [...u.lessons, ...basisFour[u.id]] } : u);

// ---- Eight new lessons in existing units (26 November 2026, the owner's choice) ----
// Six of the eight are here: two each in "Geld en post" (u.money), "Regels en rechten" (u.rights)
// and "Operator in de procesindustrie" (u.process); "Inwerken" (u.firstday) and "Orderpicken en de
// heftruck" (u.warehouse) are in curriculum.ts. Each comes at the end of its unit, before the mixed
// review (which picks the new words by itself). Words that are already words of other lessons come
// in a sentence, the chat or the tip only. The tips are in workTips.ts; the rights and facts in
// them have a ⚖️ note there and a section in docs/juridische-check.md. The four rights lessons are
// about the Netherlands (BE_LESSON_TODO in src/content/taalBe). Translations follow
// (src/content/translationPending.ts), and so do the drawings (placeholders in src/pictures/top8).

const topEight: Record<string, Lesson[]> = {
  // Geld en post: debts, and tax and allowances. "de brief", "de post", "de Belastingdienst", "de
  // aangifte", "het inkomen" and "terugbetalen" (l.letters), "de zorgtoeslag" (l.insurance), "de
  // toeslag" (l.extra), "de schuld" (l.warning), "de rekening" (l.service), "de gemeente" (l.bsn),
  // "doorgeven" (l.privacy) and "het voorschot" (l.latepay) come in a sentence, the chat or the tip only.
  'u.money': [
    lesson(
      'debthelp',
      'Debts and help',
      [
        ['herinnering', 'de herinnering', 'the reminder (a letter: you have not paid yet)', '🔔'],
        ['aanmaning', 'de aanmaning', 'the final reminder (pay before a date, or extra costs may come)', '📮'],
        ['betalingsregeling', 'de betalingsregeling', 'the payment plan (you pay a debt in small parts)', '🗓️', 'hook'],
        ['deurwaarder', 'de deurwaarder', 'the bailiff (an official who collects a debt, often after a judge has decided)', '🧑‍💼'],
        ['schuldhulp', 'de schuldhulp', 'the debt help (free help with your debts, from the town council)', '🤝', false],
        ['achterstand', 'de achterstand', 'the arrears (money you should have paid already)', '📉', 'hook'],
      ],
      [
        ['Ik heb een aanmaning gekregen.', 'I got a final reminder.'],
        ['Kan ik in delen betalen?', 'Can I pay in parts?'],
        ['Ik wil hulp bij mijn schulden.', 'I want help with my debts.'],
      ],
      [['U heeft de rekening nog niet betaald.', 'You have not paid the bill yet.'], ['Dat klopt. Mag ik een betalingsregeling?', 'That is right. May I have a payment plan?']],
    ),
    lesson(
      'taxes',
      'Tax and allowances',
      [
        ['jaaropgave', 'de jaaropgave', 'the annual statement (a paper from your employer with your pay of the whole year)', '📄'],
        ['blauweenvelop', 'de blauwe envelop', 'the blue envelope (letters from the Belastingdienst come in it)', '✉️'],
        ['teruggave', 'de teruggave', 'the refund (tax money you get back)', '💰', 'hook'],
        ['uitstel', 'het uitstel', 'the extra time (you may do it later)', '⏳', false],
        ['huurtoeslag', 'de huurtoeslag', 'the rent benefit (money from the government to help you pay the rent)', '🏠', false],
        ['belastingtelefoon', 'de BelastingTelefoon', 'the free phone line of the Belastingdienst', '☎️', false],
      ],
      [
        ['Ik heb mijn jaaropgave nodig voor de aangifte.', 'I need my annual statement for the tax return.'],
        ['Ik verdien nu meer. Dat geef ik meteen door.', 'I earn more now. I pass that on right away.'],
        ['Ik krijg geld terug van de Belastingdienst.', 'I am getting money back from the Belastingdienst.'],
      ],
      [['Er ligt een blauwe envelop voor je.', 'There is a blue envelope for you.'], ['Dank je. Ik maak hem meteen open.', 'Thank you. I will open it right away.']],
    ),
  ],
  // Regels en rechten: discrimination and intimidation, and the union and the works council. "de
  // discriminatie", "de vakbond", "de klacht" and "het Juridisch Loket" (l.rights), "de cao" (l.contract),
  // "de intimidatie", "aanraken" and "ongewenst" (l.boundaries), "de vertrouwenspersoon" and "nee
  // zeggen" (l.respect), "melden" (l.gethelp), "veilig" (l.health) and "de verkiezing" (l.council)
  // come in a sentence, the chat or the tip only.
  'u.rights': [
    lesson(
      'discrimination',
      'Discrimination and intimidation',
      [
        ['andersbehandelen', 'anders behandelen', 'to treat differently (worse than others)', '↔️', false],
        ['afkomst', 'de afkomst', 'the origin (the country or the group you or your family come from)', '🌍', false],
        ['geloof', 'het geloof', 'the religion, the faith', '🕊️', false],
        ['uitschelden', 'uitschelden', 'to call someone names (to say ugly words to someone)', '🤬', false],
        ['bedreigen', 'bedreigen', 'to threaten (to say you will hurt someone)', '⚠️', false],
        ['geweld', 'het geweld', 'the violence', '🚨', false],
      ],
      [
        ['Ik word anders behandeld vanwege mijn geloof.', 'I am treated differently because of my religion.'],
        ['Hij bedreigt mij. Ik voel me niet veilig.', 'He is threatening me. I do not feel safe.'],
        ['Ik mag nee zeggen, ook tegen mijn baas.', 'I may say no, also to my boss.'],
      ],
      [['Gaat het? Ze schelden je steeds uit.', 'Are you okay? They keep calling you names.'], ['Nee, het gaat niet. Ik ga het melden.', 'No, I am not okay. I am going to report it.']],
    ),
    lesson(
      'union',
      'The union and the works council',
      [
        ['lidworden', 'lid worden', 'to join, to become a member', '🙋', 'hook'],
        ['contributie', 'de contributie', 'the membership fee (you pay it every month)', '💶', false],
        ['opkomenvoor', 'opkomen voor', 'to stand up for (to defend someone’s interests)', '🛡️', false],
        ['onderhandelen', 'onderhandelen', 'to negotiate (to talk until both sides agree)', '🤝', 'hook'],
        ['loonsverhoging', 'de loonsverhoging', 'the pay rise', '📈', 'hook'],
        ['ondernemingsraad', 'de ondernemingsraad', 'the works council (the OR: colleagues chosen to talk with the director)', '🗣️'],
      ],
      [
        ['Ik word lid van de vakbond.', 'I am joining the union.'],
        ['De vakbond onderhandelt over de cao.', 'The union negotiates about the cao.'],
        ['Wie zit er in de ondernemingsraad?', 'Who is on the works council?'],
      ],
      [['Waarom ben je lid van de vakbond?', 'Why are you a member of the union?'], ['Ze komen voor mij op als er een probleem is.', 'They stand up for me when there is a problem.']],
    ),
  ],
  // Operator in de procesindustrie: tile and glass plants, and the mixing hall and the lab. "de
  // tegel" (l.tiling), "de barst" (l.finalcheck), "het glas" (l.dishes), "het stoffertje" (l.prep),
  // "afkeuren" (l.quality), "de glasbreuk" (l.foreignbody), "afkoelen" (l.weld), "de handschoenen"
  // (l.gear), "het recept" (l.doctor), "het monster" and "de weegschaal" (l.inspect), "mengen"
  // (l.cleansafe), "het etiket" (l.quality), "het vat" (l.hazardous) and "goedkeuren" (l.holiday)
  // come in a sentence, the chat or the tip only.
  'u.process': [
    lesson(
      'kiln',
      'Kiln, glass and ceramics',
      [
        ['pers', 'de pers', 'the press (a machine that presses clay or powder into a shape)', '🗜️'],
        ['glazuur', 'het glazuur', 'the glaze (a shiny, glassy layer on a tile or a cup)', '✨'],
        ['tunneloven', 'de tunneloven', 'the tunnel kiln (a long oven; the products ride slowly through it)', '🚇'],
        ['scherf', 'de scherf', 'the shard (a sharp piece of broken glass or tile)', '🔺'],
        ['gloeiend', 'gloeiend', 'glowing hot (so hot that it shines red)', '🟠'],
        ['armbeschermer', 'de armbeschermer', 'the arm guard (a sleeve that protects your arm against cuts)', '🦾'],
      ],
      [
        ['De tegels gaan langzaam door de tunneloven.', 'The tiles go slowly through the tunnel kiln.'],
        ['Er zit een barst in deze tegel. Die is afkeur.', 'There is a crack in this tile. It is a reject.'],
        ['Draag je armbeschermers bij het glas.', 'Wear your arm guards near the glass.'],
      ],
      [['Mag ik de scherven met mijn hand oprapen?', 'May I pick up the shards with my hand?'], ['Nee. Gebruik stoffer en blik.', 'No. Use a brush and dustpan.']],
    ),
    lesson(
      'mixlab',
      'The mixing hall and the lab',
      [
        ['batch', 'de batch', 'the batch (one amount that is made at once, by one recipe)', '🧪', 'hook'],
        ['afwegen', 'afwegen', 'to weigh out (to weigh exactly as much as the recipe says)', '⚖️'],
        ['mengvat', 'het mengvat', 'the mixing tank (a big tank with a mixer in it)', '🌀'],
        ['labjas', 'de labjas', 'the lab coat', '🥼'],
        ['laboratorium', 'het laboratorium', 'the laboratory (the lab: here they test the product)', '🔬'],
        ['grondstof', 'de grondstof', 'the raw material (what you make the product from)', '🪣'],
      ],
      [
        ['Weeg de grondstoffen precies af.', 'Weigh out the raw materials exactly.'],
        ['Ik neem een monster voor het lab.', 'I am taking a sample for the lab.'],
        ['Welke batch is dit? Kijk op het etiket.', 'Which batch is this? Look at the label.'],
      ],
      [['Is de batch goedgekeurd?', 'Has the batch been approved?'], ['Nog niet. Het lab test het monster.', 'Not yet. The lab is testing the sample.']],
    ),
  ],
};

/** A unit with its new lessons of 26 November 2026 at the end (topEight above), or the unit itself. */
const withTopEight = (u: Unit): Unit => (topEight[u.id] ? { ...u, lessons: [...u.lessons, ...topEight[u.id]] } : u);

// ---- Four new lessons in existing units (27 November 2026, the owner's choice) ----
// Two of the four are here: "De voicemail en terugbellen" (u.contact) and "De tandarts" (u.health,
// its sixth teaching lesson). "Een formulier invullen" is at the end of dataUnit above (u.data is not
// one of workUnits) and "Het functioneringsgesprek" in cultureUnits.ts (u.feedback). Each comes at
// the end of its unit, before the mixed review. Words that are already words of other lessons come
// in a sentence, the chat or the tip only. The tips are in workTips.ts; the facts in them have a ⚖️
// note there and a section in docs/juridische-check.md. The dentist's costs are about Dutch
// insurance (BE_LESSON_TODO in src/content/taalBe). Translations follow
// (src/content/translationPending.ts), and so do the drawings (placeholders in src/pictures/extra4).

const extraFour: Record<string, Lesson[]> = {
  // Bellen en appen: leaving a short message, listening to your voicemail, calling back. "de
  // voicemail", "de gemiste oproep" and "opnemen" (l.reachable), "terugbellen" and "inspreken"
  // (l.callin), "langzaam" (l.understand), "het nummer" (l.aifake), "achterlaten" (l.leavesite) and
  // "het rooster" (l.clock) come in a sentence, the chat or the tip only. Drawn: the beep (a phone
  // that gives a short tone) and listening to a message (a phone at the ear, a voicemail sign);
  // the other four are abstract.
  'u.contact': [
    lesson(
      'voicemail',
      'Voicemail and calling back',
      [
        ['piep', 'de piep', 'the beep (the short sound; after it you speak your message)', '🔔'],
        ['beluisteren', 'beluisteren', 'to listen to (a message)', '🎧'],
        ['boodschap', 'de boodschap', 'the message (what you say on someone’s voicemail)', '💬', 'hook'],
        ['noemen', 'noemen', 'to say, to name (your name, your number)', '🗣️', 'hook'],
        ['zosnelmogelijk', 'zo snel mogelijk', 'as soon as possible', '⏱️', false],
        ['opnieuw', 'opnieuw', 'again (one more time)', '🔁', 'hook'],
      ],
      [
        ['Met Ali Haddad. Ik bel over mijn rooster.', 'This is Ali Haddad. I am calling about my roster.'],
        ['Ik beluister mijn voicemail elke dag.', 'I listen to my voicemail every day.', ['Elke dag beluister ik mijn voicemail.']],
        ['Ik bel later opnieuw.', 'I will call again later.'],
      ],
      [['Spreek uw naam en nummer in na de piep.', 'Leave your name and number after the beep.'], ['Met Ali. Wilt u mij zo snel mogelijk terugbellen?', 'This is Ali. Would you call me back as soon as possible?']],
    ),
  ],
  // Gezondheid: the dentist. Toothache, an appointment, the check-up, a filling, the costs and the
  // dentist on duty at night or in the weekend. "de controle" (l.inspection), "de pijn" (l.sick),
  // "vergoeden" (l.insurance), "de zorgverzekering" and "inschrijven" (l.bsn), "de huisartsenpost"
  // (l.doctor) and "de afspraak" (l.agree) come in a sentence, the chat or the tip only. Drawn: the
  // dentist, toothache (a hand on a swollen cheek), the cavity and the filling (one tooth with a
  // dark hole, one with a light patch: illustrators, keep the two apart) and the teeth (a row of
  // teeth); the supplementary insurance is abstract.
  'u.health': [
    lesson(
      'dentist',
      'The dentist',
      [
        ['tandarts', 'de tandarts', 'the dentist', '🦷'],
        ['kiespijn', 'de kiespijn', 'the toothache', '😣'],
        ['gaatje', 'het gaatje', 'the cavity (a small hole in a tooth)', '🕳️'],
        ['vulling', 'de vulling', 'the filling (the dentist closes the hole in a tooth)', '🩹'],
        ['gebit', 'het gebit', 'the teeth (all your teeth together)', '😁'],
        ['aanvullendeverzekering', 'de aanvullende verzekering', 'the extra insurance (you can choose it on top of the basic health insurance)', '➕', false],
      ],
      [
        ['Ik heb al twee dagen kiespijn.', 'I have had toothache for two days.'],
        ['Ik heb een gaatje. Ik krijg een vulling.', 'I have a cavity. I am getting a filling.'],
        ['Wat kost een vulling?', 'What does a filling cost?'],
      ],
      [['Wanneer was je voor het laatst bij de tandarts?', 'When were you last at the dentist?'], ['Een jaar geleden. Ik wil graag een controle.', 'A year ago. I would like a check-up.']],
    ),
  ],
};

/** A unit with its new lessons of 27 November 2026 at the end (extraFour above), or the unit itself. */
const withExtraFour = (u: Unit): Unit => (extraFour[u.id] ? { ...u, lessons: [...u.lessons, ...extraFour[u.id]] } : u);

// "Wat is er gebeurd?" (u.past, 4 December 2026, docs/verleden-tijd.md step 1): the past tense on
// the work floor, for an A2 learner. Saying what you have done (the perfect: "heb" or "ben" in place
// 2 and the done form at the end), what has happened, where you were yesterday ("was", the one past
// form everybody needs), and how it went ("ging"). Each word is a done form with its verb in the
// English ("gedaan: done (from doen)"), so a learner sees the pair; the rule itself is the exercise
// "Zeg dat het klaar is" (src/lib/exercises.ts pastExercise). Already words of other lessons, used
// here in a sentence or the chat only: "nog niet" (l.notyet), "druk"
// (l.calm), "ziek", "de dokter" and "vandaag" (l.sick), "melden" (l.gethelp), "de knop" (l.onoff) and
// "de foto" (l.photo): since the unit came to the start of the route (5 December 2026) a button
// breaks and a photo is sent, not a glass and an e-mail, words taught much later (tests/newForms.test.ts). A basis unit right
// after "Je werk afronden" in the theme "Je baan" (src/content/themes.ts). The drawings
// src/pictures/groupPast.tsx; what has no picture is a time word or a verb
// form you cannot draw. Belgium: the same Dutch (src/content/taalBe/inventory.ts).
const pastUnit = unit('past', 'What happened?', 'Wat is er gebeurd?', '⏪', '#6b5b95', [
  lesson(
    'donetoday',
    'Done! What did you do?',
    [
      ['gedaan', 'gedaan', 'done (from doen: to do)', '✅', false],
      ['opgeruimd', 'opgeruimd', 'tidied up (from opruimen: to tidy up)', '🧹'],
      ['schoongemaakt', 'schoongemaakt', 'cleaned (from schoonmaken: to clean)', '🧽'],
      ['gecontroleerd', 'gecontroleerd', 'checked (from controleren: to check)', '☑️'],
      ['al', 'al', 'already', '⏱️', 'hook'],
      ['afgemaakt', 'afgemaakt', 'finished (from afmaken: to finish a task)', '🏁', false],
    ],
    [
      ['Ik heb de gang schoongemaakt.', 'I have cleaned the corridor.'],
      ['Ik heb alles gecontroleerd.', 'I have checked everything.'],
      ['Ik heb de wc’s nog niet gedaan.', 'I have not done the toilets yet.'],
    ],
    [['Heb je de vloer al gedaan?', 'Have you done the floor yet?'], ['Ja. En ik heb de kantine ook opgeruimd.', 'Yes. And I have tidied up the canteen too.']],
  ),
  lesson(
    'happened',
    'Something has happened',
    [
      ['gebeurd', 'gebeurd', 'happened (from gebeuren: to happen)', '❗', false],
      ['gebroken', 'gebroken', 'broken (from breken: to break)', '💔'],
      ['gestopt', 'gestopt', 'stopped (from stoppen: to stop)', '🛑'],
      ['gezien', 'gezien', 'seen (from zien: to see)', '👀', false],
      ['gemeld', 'gemeld', 'reported (from melden: to report)', '📣', false],
      ['perongeluk', 'per ongeluk', 'by accident (not on purpose)', '🫢', 'hook'],
    ],
    [
      ['Wat is er gebeurd?', 'What has happened?'],
      ['De machine is gestopt.', 'The machine has stopped.'],
      ['Ik heb per ongeluk een knop gebroken.', 'I have broken a button by accident.'],
    ],
    [['Wie heeft het gezien?', 'Who saw it?'], ['Ik. Ik heb het meteen gemeld.', 'Me. I reported it straight away.']],
  ),
  lesson(
    'yesterday',
    'Yesterday',
    [
      ['gisteren', 'gisteren', 'yesterday', '📅', 'hook'],
      ['geleden', 'geleden', 'ago ("twee dagen geleden" = two days ago)', '⏳', 'hook'],
      ['was', 'was', 'was (from zijn: to be)', '🔙', false],
      ['geweest', 'geweest', 'been (from zijn: to be)', '🚶', false],
      ['gebeld', 'gebeld', 'called, phoned (from bellen: to call)', '📞'],
      ['gestuurd', 'gestuurd', 'sent (from sturen: to send)', '📨'],
    ],
    [
      ['Ik was gisteren ziek.', 'I was ill yesterday.'],
      ['Ik ben bij de dokter geweest.', 'I have been to the doctor.'],
      ['Ik heb twee dagen geleden een foto gestuurd.', 'I sent a photo two days ago.'],
    ],
    [['Waar was je gisteren?', 'Where were you yesterday?'], ['Ik was ziek. Ik heb om zeven uur gebeld.', 'I was ill. I called at seven o’clock.']],
  ),
  lesson(
    'howwasit',
    'How did it go?',
    [
      ['vanochtend', 'vanochtend', 'this morning', '🌅', 'hook'],
      ['ging', 'ging', 'went (from gaan: to go)', '↩️', false],
      ['gewerkt', 'gewerkt', 'worked (from werken: to work)', '👷'],
      ['geholpen', 'geholpen', 'helped (from helpen: to help)', '🤝'],
      ['gewacht', 'gewacht', 'waited (from wachten: to wait)', '🪑'],
      ['elkaar', 'elkaar', 'each other', '👥', false],
    ],
    [
      ['Het was druk vandaag.', 'It was busy today.'],
      ['We hebben elkaar geholpen.', 'We helped each other.'],
      ['Ik heb een uur op de vrachtwagen gewacht.', 'I waited an hour for the lorry.'],
    ],
    [['Hoe ging het vanochtend?', 'How did it go this morning?'], ['Goed. We hebben hard gewerkt.', 'Good. We worked hard.']],
  ),
]);

// "Straks en morgen" (u.future, 19 December 2026, the owner's choice): the course has the past tense
// (u.past) and reasons (u.reason), but no way yet to say what you are going to do, to talk about the
// rota for next week, to compare two things or to say what you prefer. Four lessons: "gaan" + a verb
// for a plan, the days ahead ("morgenvroeg", "volgende maand", "van plan zijn"), comparing ("zwaarder
// dan", "net zo groot als") and "liever" / "het liefst". Time and grammar words have no picture; the
// drawings are in src/pictures/future. A basis unit at the very end of the theme "Je baan"
// (src/content/themes.ts), so the order of existing courses does not change. Belgium: the same Dutch
// (src/content/taalBe/inventory.ts).
const futureUnit = unit('future', 'Later and tomorrow', 'Straks en morgen', '⏩', '#4a6fa5', [
  lesson(
    'goingto',
    'What are you going to do?',
    [
      ['gaan', 'gaan', 'to go; with another verb, to be going to ("ik ga werken": I am going to work)', '➡️', false],
      ['zometeen', 'zo meteen', 'in a moment, very soon', '⏱️', 'hook'],
      ['vanmiddag', 'vanmiddag', 'this afternoon', '🌇', 'hook'],
      ['vanavond', 'vanavond', 'this evening, tonight', '🌙', 'hook'],
      ['aanvullen', 'aanvullen', 'to top up, to restock (fill up what has been used)', '📦'],
      ['klaarzetten', 'klaarzetten', 'to set out, to put ready (for the next job)', '🧰'],
    ],
    [
      ['Ik ga zo meteen de schappen aanvullen.', 'I am going to restock the shelves in a moment.'],
      ['Vanmiddag gaan we de pallets klaarzetten.', 'This afternoon we are going to set out the pallets.'],
      ['Wat ga je vanavond doen?', 'What are you going to do this evening?'],
    ],
    [['Wat ga je nu doen?', 'What are you going to do now?'], ['Eerst ga ik pauze nemen. Daarna ga ik aanvullen.', 'First I am going to take a break. Then I am going to restock.']],
  ),
  lesson(
    'nextweek',
    'Tomorrow and next week',
    [
      ['morgenvroeg', 'morgenvroeg', 'tomorrow morning (early)', '🌅', 'hook'],
      ['binnenkort', 'binnenkort', 'soon', '🔜', 'hook'],
      ['volgendemaand', 'volgende maand', 'next month', '🗓️', 'hook'],
      ['vanplan', 'van plan zijn', 'to plan, to intend ("ik ben van plan om ...": I plan to ...)', '🗒️', false],
      ['inplannen', 'inplannen', 'to schedule (put someone on the rota)', '📅'],
      ['verzetten', 'verzetten', 'to move (an appointment) to another time', '🔁'],
    ],
    [
      ['Morgenvroeg begin ik om zes uur.', 'Tomorrow morning I start at six o’clock.'],
      ['Ik ben van plan om een cursus te doen.', 'I plan to do a course.'],
      ['Kan ik mijn afspraak verzetten?', 'Can I move my appointment?'],
    ],
    [['Werk je volgende week ook?', 'Are you working next week too?'], ['Ja. Ik ben op maandag en dinsdag ingepland.', 'Yes. I am on the rota on Monday and Tuesday.']],
  ),
  lesson(
    'compare',
    'Heavier, longer, just as big',
    [
      ['groter', 'groter', 'bigger (from groot: big)', '🔼', 'hook'],
      ['kleiner', 'kleiner', 'smaller (from klein: small)', '🔽', 'hook'],
      ['zwaarder', 'zwaarder', 'heavier (from zwaar: heavy)', '🏋️'],
      ['langer', 'langer', 'longer (from lang: long)', '📏'],
      ['sneller', 'sneller', 'faster (from snel: fast)', '⏩', 'hook'],
      ['netzo', 'net zo ... als', 'just as ... as ("net zo groot als": just as big as)', '🟰', 'hook'],
    ],
    [
      ['Deze doos is zwaarder dan die.', 'This box is heavier than that one.'],
      ['Ik heb een langere ladder nodig.', 'I need a longer ladder.'],
      ['Deze kar is net zo groot als die.', 'This trolley is just as big as that one.'],
    ],
    [['Welke ladder neem ik?', 'Which ladder shall I take?'], ['De grote. Die is langer dan de kleine.', 'The big one. It is longer than the small one.']],
  ),
  lesson(
    'prefer',
    'Rather, and most of all',
    [
      ['liever', 'liever', 'rather ("ik werk liever ...": I would rather work ...)', '👍', false],
      ['hetliefst', 'het liefst', 'most of all ("ik werk het liefst ...": I like working ... best)', '❤️', false],
      ['voorkeur', 'de voorkeur', 'the preference (what you like better)', '⭐', false],
      ['hetzelfde', 'hetzelfde', 'the same ("het is mij hetzelfde": I do not mind)', '🔁', 'hook'],
      ['minder', 'minder', 'less, fewer', '➖', 'hook'],
      ['weekenddienst', 'de weekenddienst', 'the weekend shift', '📆'],
    ],
    [
      ['Ik werk liever in de ochtend.', 'I would rather work in the morning.'],
      ['Ik heb geen voorkeur. Het is mij hetzelfde.', 'I have no preference. I do not mind.'],
      ['Ik wil liever minder weekenddiensten.', 'I would rather have fewer weekend shifts.'],
    ],
    [['Wil je de vroege of de late dienst?', 'Do you want the early or the late shift?'], ['Het liefst de vroege. Dan ben ik op tijd thuis.', 'The early one, if I can. Then I am home in time.']],
  ),
]);

// "Op het land" (u.field, 19 December 2026, the owner's choice): the third own unit of Tuinbouw,
// seasonal work in the open field. "In de kas" (u.kas) already has the greenhouse, the row, the
// crate, the picking trolley, harvesting and the sprays; here: picking fruit in the field and the
// orchard, vegetables from the ground (asparagus, leek, cabbage), the body (kneeling, knee pads,
// blisters, stretching) and the season (piece rate or an hourly wage, your own count, the crew
// leader and the rest day). Already words of other lessons, used here in a sentence or the
// chat only: for example "de tak", "de laarzen", "het mes", "de rug", "het uurloon", "het busje" and
// "de huisvesting". In the path of a learner who chose Tuinbouw it comes in the sector slot; in every
// other course it is appended at the very end (workUnits below). The drawings: src/pictures/field.
// Belgium: the same Dutch; the tip of l.season has a Belgian version (src/content/taalBe/units/field.ts).
const fieldUnit = unit('field', 'In the field', 'Op het land', '🍓', '#6f8a1e', [
  lesson(
    'fruitpick',
    'Picking fruit',
    [
      ['aardbei', 'de aardbei', 'the strawberry', '🍓'],
      ['appel', 'de appel', 'the apple', '🍎'],
      ['boomgaard', 'de boomgaard', 'the orchard (a field with fruit trees)', '🌳'],
      ['plukken', 'plukken', 'to pick (fruit, by hand)', '🤏'],
      ['kist', 'de kist', 'the box (a wooden or plastic box for fruit)', '📦'],
      ['rot', 'rot', 'rotten (bad, you cannot eat it)', '🤢'],
    ],
    [
      ['Pluk alleen de rode aardbeien.', 'Only pick the red strawberries.'],
      ['Deze appel is rot. Hij gaat niet in de kist.', 'This apple is rotten. It does not go in the box.'],
      ['Mijn kist is vol. Waar zet ik hem neer?', 'My box is full. Where do I put it down?'],
    ],
    [['Hoe pluk ik de appels?', 'How do I pick the apples?'], ['Draai de appel zachtjes van de tak. Niet trekken.', 'Turn the apple gently off the branch. Do not pull.']],
  ),
  lesson(
    'vegetables',
    'Vegetables from the field',
    [
      ['asperge', 'de asperge', 'the asparagus (a white or green vegetable that grows in the ground)', '🌱'],
      ['steken', 'steken', 'to cut out (asparagus, with a long knife)', '🔪'],
      ['prei', 'de prei', 'the leek', '🥬'],
      ['kool', 'de kool', 'the cabbage', '🥬'],
      ['aardappel', 'de aardappel', 'the potato', '🥔'],
      ['modder', 'de modder', 'the mud', '🟫'],
    ],
    [
      ['Ik steek de asperges met een lang mes.', 'I cut out the asparagus with a long knife.'],
      ['Snijd de kool los en leg hem in de kist.', 'Cut the cabbage loose and put it in the box.'],
      ['Er zit veel modder aan mijn laarzen.', 'There is a lot of mud on my boots.'],
    ],
    [['Hoeveel asperges heb je gestoken?', 'How much asparagus have you cut?'], ['Twee kisten. Het gaat langzaam, de grond is hard.', 'Two boxes. It is going slowly, the ground is hard.']],
  ),
  lesson(
    'fieldbody',
    'Kneeling, squatting, stretching',
    [
      ['knielen', 'knielen', 'to kneel', '🧎'],
      ['kniebeschermer', 'de kniebeschermers', 'the knee pads', '🦵'],
      ['hurken', 'hurken', 'to squat (sit low on your feet)', '🧍'],
      ['blaar', 'de blaar', 'the blister (a bubble of skin from rubbing)', '🫧'],
      ['uitrekken', 'uitrekken', 'to stretch (your back, your arms)', '🙆'],
      ['afwisselen', 'afwisselen', 'to take turns, to change (from one task to another)', '🔁'],
    ],
    [
      ['Ik kniel op mijn kniebeschermers.', 'I am kneeling on my knee pads.'],
      ['Ik heb een blaar op mijn hand.', 'I have a blister on my hand.'],
      ['Ik rek even mijn rug uit. Hij is stijf.', 'I am just stretching my back. It is stiff.'],
    ],
    [['Zullen we afwisselen? Jij draagt de kisten, ik pluk.', 'Shall we take turns? You carry the boxes, I pick.'], ['Graag. Mijn knieën doen pijn van het knielen.', 'Yes, please. My knees hurt from kneeling.']],
  ),
  lesson(
    'season',
    'The season',
    [
      ['seizoen', 'het seizoen', 'the season (the weeks with a lot of work in the field)', '📆', 'hook'],
      ['seizoenswerker', 'de seizoenswerker', 'the seasonal worker (works only in the busy weeks)', '👷'],
      ['stukloon', 'het stukloon', 'the piece rate (pay per box, per kilo or per row)', '🧮'],
      ['bijhouden', 'bijhouden', 'to keep track (write it down every day)', '📝'],
      ['ploegbaas', 'de ploegbaas', 'the crew leader (leads a group of pickers in the field)', '🧑‍🌾'],
      ['rustdag', 'de rustdag', 'the rest day (the day in the week without work)', '🛌', 'hook'],
    ],
    [
      ['Het seizoen duurt acht weken.', 'The season lasts eight weeks.'],
      ['Krijg ik stukloon of uurloon?', 'Do I get piece rate or an hourly wage?'],
      ['Ik houd elke dag bij hoeveel kisten ik pluk.', 'Every day I keep track of how many boxes I pick.'],
    ],
    [['Hoe kom ik morgen bij het land?', 'How do I get to the field tomorrow?'], ['Het busje haalt je om zes uur op bij de huisvesting.', 'The minibus picks you up at six at the housing.']],
  ),
]);

// "Op de vrachtwagen" (u.truck, 19 December 2026, the owner's choice): the fourth own unit of
// Logistiek, for the lorry driver. The warehouse lesson "Loading and unloading" (l.loading) already
// has the lorry, the driver, unloading and the waybill; "Collecting waste" has reversing and the
// blind spot; "Vervoer en bezorging" has the van, traffic jams and the planner. Here: securing the
// load, driving and rest times (the EU rules, ⚖️ in the tip), arriving at a distribution centre with
// a time slot, and a breakdown on the motorway. Already words of other lessons, used here in a
// sentence or the chat only: for example "de vrachtwagen", "lossen", "de vrachtbrief", "de pauze",
// "de file", "de pallet" and "het hesje". In the path of a learner who chose Logistiek it comes in the
// sector slot; in every other course it is appended at the very end (workUnits below). The drawings:
// src/pictures/truck. Belgium: the same Dutch and the same EU rules (src/content/taalBe/inventory.ts).
const truckUnit = unit('truck', 'On the lorry', 'Op de vrachtwagen', '🚛', '#7c3f1d', [
  lesson(
    'truckload',
    'Securing the load',
    [
      ['oplegger', 'de oplegger', 'the trailer (the long back part of a big lorry)', '🚛'],
      ['lading', 'de lading', 'the load (everything that is in the lorry)', '📦'],
      ['laadklep', 'de laadklep', 'the tail lift (the platform at the back that goes up and down)', '⬆️'],
      ['spanband', 'de spanband', 'the ratchet strap (a strong band to hold the load)', '🎗️'],
      ['verschuiven', 'verschuiven', 'to shift (move out of its place)', '↔️'],
      ['antislipmat', 'de antislipmat', 'the anti-slip mat (a rubber mat so the load does not slide)', '🟫'],
    ],
    [
      ['Ik zet de lading vast met spanbanden.', 'I am securing the load with ratchet straps.'],
      ['De lading is verschoven. Ik stop even.', 'The load has shifted. I am stopping for a moment.'],
      ['De laadklep gaat niet omhoog.', 'The tail lift does not go up.'],
    ],
    [['Kun je vertrekken?', 'Can you leave?'], ['Nog niet. Ik controleer eerst de spanbanden.', 'Not yet. I am checking the ratchet straps first.']],
  ),
  lesson(
    'drivetimes',
    'Driving and rest times',
    [
      ['rijtijd', 'de rijtijd', 'the driving time (the hours you may drive)', '⏱️', 'hook'],
      ['tachograaf', 'de tachograaf', 'the tachograph (the device that records your driving and rest)', '📟'],
      ['chauffeurskaart', 'de chauffeurskaart', 'the driver card (your own card for the tachograph)', '💳'],
      ['rustplaats', 'de rustplaats', 'the rest area (a place along the motorway to stop and rest)', '🅿️'],
      ['overnachten', 'overnachten', 'to stay the night (sleep somewhere, not at home)', '🌙'],
      ['rit', 'de rit', 'the trip (one drive from A to B)', '🛣️'],
    ],
    [
      ['Ik heb nog een uur rijtijd.', 'I have one more hour of driving time.'],
      ['Na vierenhalf uur rijden neem ik pauze.', 'After four and a half hours of driving I take a break.'],
      ['Ik steek mijn chauffeurskaart in de tachograaf.', 'I am putting my driver card into the tachograph.'],
    ],
    [['Kun je deze rit er nog bij doen?', 'Can you do this trip as well?'], ['Nee, mijn rijtijd is bijna op. Ik moet nu rusten.', 'No, my driving time is almost up. I must rest now.']],
  ),
  lesson(
    'timeslot',
    'At the distribution centre',
    [
      ['tijdslot', 'het tijdslot', 'the time slot (the time you are expected to arrive)', '🕙'],
      ['wachttijd', 'de wachttijd', 'the waiting time', '⏳'],
      ['afleveradres', 'het afleveradres', 'the delivery address', '📍'],
      ['portier', 'de portier', 'the gatekeeper (the person at the gate who lets you in)', '💂'],
      ['dockdeur', 'de dockdeur', 'the dock door (the big door where a lorry is loaded or unloaded)', '🚪'],
      ['palletruil', 'de palletruil', 'the pallet exchange (you give empty pallets back for full ones)', '🔄'],
    ],
    [
      ['Mijn tijdslot is om tien uur.', 'My time slot is at ten o’clock.'],
      ['Bij welke dockdeur moet ik lossen?', 'At which dock door must I unload?'],
      ['Er ontbreken twee pallets. Ik schrijf het op de vrachtbrief.', 'Two pallets are missing. I am writing it on the waybill.'],
    ],
    [['U bent te laat. Uw tijdslot was om acht uur.', 'You are late. Your time slot was at eight o’clock.'], ['Sorry, ik stond in de file. Kan ik nog lossen?', 'Sorry, I was in a traffic jam. Can I still unload?']],
  ),
  lesson(
    'breakdown',
    'A breakdown on the road',
    [
      ['pech', 'de pech', 'the breakdown ("ik heb pech": my vehicle has stopped working)', '🛠️'],
      ['alarmlichten', 'de alarmlichten', 'the hazard lights (all the indicators blink at once)', '🚨'],
      ['vluchtstrook', 'de vluchtstrook', 'the hard shoulder (the strip at the side of the motorway)', '🛣️'],
      ['vangrail', 'de vangrail', 'the guardrail (the metal fence along the road)', '🚧'],
      ['gevarendriehoek', 'de gevarendriehoek', 'the warning triangle (a red triangle you put behind the vehicle)', '🔺'],
      ['takelwagen', 'de takelwagen', 'the tow truck (it takes a broken vehicle away)', '🚚'],
    ],
    [
      ['Ik heb pech op de snelweg.', 'I have broken down on the motorway.'],
      ['Ik zet de alarmlichten aan en trek mijn hesje aan.', 'I am turning on the hazard lights and putting on my vest.'],
      ['Ik wacht achter de vangrail op de takelwagen.', 'I am waiting behind the guardrail for the tow truck.'],
    ],
    [['Waar sta je precies?', 'Where exactly are you?'], ['Op de vluchtstrook, vlak na de afrit. De alarmlichten staan aan.', 'On the hard shoulder, just after the exit. The hazard lights are on.']],
  ),
]);

// "Ouder en werk" (u.parent, 21 December 2026, the owner's choice): working parents and the school
// of their child. Calling the school when your child is sick, the messages in the school app, a
// talk with the teacher, and fitting the school hours and the holidays into your roster. "Kinderen
// en werk" (l.kids, Verlof en ziekte) has the sick child at work and the leave; "School, sports and
// volunteering" (l.join) has de basisschool, de leraar and de ouderavond. Already words of other
// lessons, used here in a sentence or the chat only: for example "de koorts", "ophalen", "brengen",
// "het formulier", "inleveren", "de tolk" and "het rooster". A basis unit in the theme "Leven in
// Nederland", after "Meedoen" (src/content/themes.ts). The drawings: src/pictures/parent.
const parentUnit = unit('parent', 'Parent and work', 'Ouder en werk', '🎒', '#b5651d', [
  lesson(
    'callschool',
    'Your child is sick: tell the school',
    [
      ['juf', 'de juf', 'the teacher (a woman, at primary school)', '👩‍🏫'],
      ['meester', 'de meester', 'the teacher (a man, at primary school)', '🧑‍🏫'],
      ['thuisblijven', 'thuisblijven', 'to stay at home', '🛋️'],
      ['besmettelijk', 'besmettelijk', 'contagious (others can catch it)', '🦠', 'hook'],
      ['luizen', 'de luizen', 'the head lice (tiny insects in the hair)', '🪲'],
      ['beterschap', 'beterschap', 'get well soon (you say it to someone who is sick)', '💐', 'hook'],
    ],
    [
      ['Goedemorgen, met de moeder van Sara.', 'Good morning, this is Sara’s mother.'],
      ['Sara is ziek. Ze blijft vandaag thuis.', 'Sara is sick. She is staying at home today.'],
      ['Wilt u het aan de juf doorgeven?', 'Will you pass it on to the teacher?'],
    ],
    [['Wat heeft hij?', 'What is wrong with him?'], ['Hij heeft koorts. Ik bel als hij weer beter is.', 'He has a fever. I will call when he is better.']],
  ),
  lesson(
    'schoolapp',
    'Messages from school',
    [
      ['schoolapp', 'de schoolapp', 'the school app (the school sends messages in it)', '📲'],
      ['nieuwsbrief', 'de nieuwsbrief', 'the newsletter (news from the school)', '📰'],
      ['studiedag', 'de studiedag', 'the study day (no school for the children; the teachers learn)', '📚', 'hook'],
      ['schoolreisje', 'het schoolreisje', 'the school trip', '🚌'],
      ['gymspullen', 'de gymspullen', 'the gym things (clothes and shoes for sport at school)', '👟'],
      ['meegeven', 'meegeven', 'to give (your child) something to take along', '🎒', 'hook'],
    ],
    [
      ['Vrijdag is er een studiedag. Dan is er geen school.', 'On Friday there is a study day. Then there is no school.'],
      ['Geef op dinsdag de gymspullen mee.', 'Give your child the gym things on Tuesday.'],
      ['Ik lees de nieuwsbrief in de schoolapp.', 'I read the newsletter in the school app.'],
    ],
    [['Waarom kijk je op je telefoon?', 'Why are you looking at your phone?'], ['Er is een bericht van school. Morgen gaan de kinderen op schoolreisje.', 'There is a message from school. Tomorrow the children are going on a school trip.']],
  ),
  lesson(
    'teachertalk',
    'A talk with the teacher',
    [
      ['oudergesprek', 'het oudergesprek', 'the parent talk (a short meeting about your child at school)', '🗣️'],
      ['klas', 'de klas', 'the class (the children, and their room)', '🪑'],
      ['huiswerk', 'het huiswerk', 'the homework', '📒'],
      ['rekenen', 'rekenen', 'to do sums (maths at school)', '🧮'],
      ['meedoen', 'meedoen', 'to take part, to join in', '🙋', 'hook'],
      ['ontwikkeling', 'de ontwikkeling', 'the development (how your child grows and learns)', '🌱', 'hook'],
    ],
    [
      ['Hoe gaat het met Omar in de klas?', 'How is Omar doing in class?'],
      ['Mag ik een tolk meenemen naar het gesprek?', 'May I bring an interpreter to the talk?'],
      ['Ik werk tot vijf uur. Kan het gesprek daarna?', 'I work until five. Can the talk be after that?'],
    ],
    [['Heeft u nog vragen?', 'Do you have any questions?'], ['Ja. Hoe kan ik thuis helpen met lezen?', 'Yes. How can I help with reading at home?']],
  ),
  lesson(
    'schooltimes',
    'School hours and your roster',
    [
      ['schooltijden', 'de schooltijden', 'the school hours (when school starts and ends)', '🕗', 'hook'],
      ['bso', 'de bso', 'the after-school care (children go there after school)', '🧩'],
      ['gastouder', 'de gastouder', 'the childminder (looks after children in their own home)', '🏡', 'hook'],
      ['schoolvakantie', 'de schoolvakantie', 'the school holiday', '🏖️', 'hook'],
      ['leerplicht', 'de leerplicht', 'compulsory school (your child must go to school)', '🏫', 'hook'],
      ['directeur', 'de directeur', 'the head (of the school)', '👔'],
    ],
    [
      ['Na school gaat mijn dochter naar de bso.', 'After school my daughter goes to the after-school care.'],
      ['In de schoolvakantie wil ik graag vrij.', 'In the school holiday I would like to be off.'],
      ['Op woensdag haal ik mijn zoon om twaalf uur.', 'On Wednesday I pick up my son at twelve.'],
    ],
    [['Kun je volgende week vroeg beginnen?', 'Can you start early next week?'], ['Dat weet ik nog niet. Ik moet eerst opvang regelen.', 'I do not know yet. I first have to arrange childcare.']],
  ),
]);

// "Feestdagen en geloof" (u.feast, 21 December 2026, the owner's choice): the public holidays of the
// Netherlands and your roster, the feasts of your own faith and a day off for them, faith at work
// (praying, food), and celebrating with colleagues (a birthday, the borrel). "Bijzonder verlof"
// (l.special) has de kerstdagen, vrij vragen and de bruiloft; "Planning your holiday" (l.holiday) has
// de feestdag. Already words of other lessons, used here in a sentence or the chat only: for example
// "trakteren", "gefeliciteerd", "de alcohol", "het geloof", "de pauze" and "ruilen". A basis unit in
// the theme "Leven in Nederland", after "Ouder en werk" (src/content/themes.ts). The drawings:
// src/pictures/feast.
const feastUnit = unit('feast', 'Holidays and faith', 'Feestdagen en geloof', '🎉', '#8e44ad', [
  lesson(
    'feastdays',
    'Public holidays in the Netherlands',
    [
      ['koningsdag', 'Koningsdag', 'King’s Day (27 April, the birthday of the king)', '👑'],
      ['pasen', 'Pasen', 'Easter', '🥚'],
      ['pinksteren', 'Pinksteren', 'Whitsun, Pentecost (a Christian feast in May or June)', '🕊️', 'hook'],
      ['hemelvaartsdag', 'Hemelvaartsdag', 'Ascension Day (a Christian feast, always on a Thursday)', '☁️', 'hook'],
      ['bevrijdingsdag', 'Bevrijdingsdag', 'Liberation Day (5 May, the end of the war in 1945)', '🇳🇱', 'hook'],
      ['oudennieuw', 'oud en nieuw', 'New Year’s Eve and New Year’s Day', '🎆'],
    ],
    [
      ['Op Koningsdag is het kantoor dicht.', 'On King’s Day the office is closed.'],
      ['Werk ik op tweede paasdag?', 'Do I work on Easter Monday?'],
      ['Met Pinksteren is het druk in de winkel.', 'At Whitsun it is busy in the shop.'],
    ],
    [['Werk je op Hemelvaartsdag?', 'Do you work on Ascension Day?'], ['Ja, maar de dag erna ben ik vrij.', 'Yes, but the day after I am off.']],
  ),
  lesson(
    'ownfeast',
    'Your own feast',
    [
      ['ramadan', 'de ramadan', 'Ramadan (the month of fasting in Islam)', '🌙'],
      ['vasten', 'vasten', 'to fast (not eat or drink for a time)', '🍽️', 'hook'],
      ['suikerfeest', 'het suikerfeest', 'Eid al-Fitr (the feast at the end of Ramadan)', '🍬', 'hook'],
      ['offerfeest', 'het offerfeest', 'Eid al-Adha (the feast of the sacrifice)', '🐑', 'hook'],
      ['moskee', 'de moskee', 'the mosque', '🕌'],
      ['kerk', 'de kerk', 'the church', '⛪'],
    ],
    [
      ['Volgende week is het suikerfeest. Mag ik een vakantiedag opnemen?', 'Next week is Eid. May I take a day off?'],
      ['In de ramadan eet ik overdag niet.', 'During Ramadan I do not eat in the daytime.'],
      ['Ons kerstfeest is op zeven januari.', 'Our Christmas is on the seventh of January.'],
    ],
    [['Waarom eet je niet mee?', 'Why are you not eating with us?'], ['Ik vast. Ik eet vanavond, als de zon onder is.', 'I am fasting. I will eat tonight, when the sun has set.']],
  ),
  lesson(
    'faithwork',
    'Faith at work',
    [
      ['bidden', 'bidden', 'to pray', '🙏'],
      ['stilteruimte', 'de stilteruimte', 'the quiet room (a room to pray or rest in silence)', '🤫', 'hook'],
      ['hoofddoek', 'de hoofddoek', 'the headscarf', '🧕'],
      ['halal', 'halal', 'halal (allowed to eat in Islam)', '✅', false],
      ['varkensvlees', 'het varkensvlees', 'the pork', '🥓'],
      ['vegetarisch', 'vegetarisch', 'vegetarian (without meat or fish)', '🥗'],
    ],
    [
      ['Mag ik in mijn pauze bidden?', 'May I pray during my break?'],
      ['Is er een rustige plek om te bidden?', 'Is there a quiet place to pray?'],
      ['Ik eet geen varkensvlees. Is dit halal?', 'I do not eat pork. Is this halal?'],
    ],
    [['Kun je vrijdag om één uur beginnen?', 'Can you start at one o’clock on Friday?'], ['Liever om half twee. Ik ga eerst naar de moskee.', 'I would rather start at half past one. I am going to the mosque first.']],
  ),
  lesson(
    'colleagueparty',
    'Celebrating with colleagues',
    [
      ['jarig', 'jarig', 'having your birthday (today is your birthday)', '🥳'],
      ['taart', 'de taart', 'the cake', '🍰'],
      ['borrel', 'de borrel', 'the drinks (with colleagues, after work)', '🥂'],
      ['kerstpakket', 'het kerstpakket', 'the Christmas box (a gift from your employer)', '🎁'],
      ['verjaardagskalender', 'de verjaardagskalender', 'the birthday calendar (with everyone’s birthday)', '📆', 'hook'],
      ['alcoholvrij', 'alcoholvrij', 'alcohol-free (without alcohol)', '🧃', 'hook'],
    ],
    [
      ['Ik ben morgen jarig. Ik trakteer op taart.', 'It is my birthday tomorrow. I am bringing cake.'],
      ['Gefeliciteerd met je verjaardag!', 'Happy birthday!'],
      ['Is er ook iets zonder alcohol?', 'Is there also something without alcohol?'],
    ],
    [['Kom je vrijdag naar de borrel?', 'Are you coming to the drinks on Friday?'], ['Ja, even. Ik drink geen alcohol.', 'Yes, for a while. I do not drink alcohol.']],
  ),
]);

// "De klantmanager" (u.caseworker, 21 December 2026, the owner's choice): the talk with the caseworker
// of the municipality, mostly for people with a residence permit and a social assistance benefit: the
// invitation and moving the appointment, the civic integration (the learning route, lessons next to
// work), from benefit to work (a work experience place, a trial placement), and passing on changes and
// objecting. "Werk kwijt" (u.lost) has the WW and the UWV, and the work-rules track (r.l.geld.2) the
// rule about new work and bijstand. Already words of other lessons, used here in a sentence, the chat
// or the tip only: for example "de afspraak", "verzetten", "de tolk", "het examen", "de taalles", "de
// loonstrook", "doorgeven", "de wijziging" and "het bezwaar". A basis unit in the theme "Leven in
// Nederland", after "Feestdagen en geloof" (src/content/themes.ts). The drawings: src/pictures/caseworker.
const caseworkerUnit = unit('caseworker', 'Your caseworker', 'De klantmanager', '🗂️', '#3a6b7e', [
  lesson(
    'citytalk',
    'A talk at the town hall',
    [
      ['klantmanager', 'de klantmanager', 'the caseworker (your contact at the town hall for work and benefits)', '🧑‍💼'],
      ['uitnodiging', 'de uitnodiging', 'the invitation (the letter that says when you must come)', '💌'],
      ['wachtkamer', 'de wachtkamer', 'the waiting room', '🪑'],
      ['meenemen', 'meenemen', 'to bring along, to take with you', '🎒', 'hook'],
      ['kopie', 'de kopie', 'the copy (the same page once more)', '📑'],
      ['afzeggen', 'afzeggen', 'to cancel (to say that you are not coming)', '📵', 'hook'],
    ],
    [
      ['Ik heb een uitnodiging van mijn klantmanager.', 'I have an invitation from my caseworker.'],
      ['Kan ik de afspraak verzetten? Ik moet dan werken.', 'Can I move the appointment? I have to work then.'],
      ['Mag er een tolk bij het gesprek zijn?', 'Can there be an interpreter at the talk?'],
    ],
    [['Waarom was u er vorige week niet?', 'Why were you not here last week?'], ['Ik was ziek. Ik heb de afspraak die ochtend afgezegd.', 'I was sick. I cancelled the appointment that morning.']],
  ),
  lesson(
    'langroute',
    'Your civic integration',
    [
      ['taalschool', 'de taalschool', 'the language school', '🏫'],
      ['avondles', 'de avondles', 'the evening class', '🌙'],
      ['leerroute', 'de leerroute', 'the learning route (which lessons you take, and up to which level)', '🛤️', 'hook'],
      ['leerbaarheidstoets', 'de leerbaarheidstoets', 'the learning test (it shows which learning route fits you)', '🧩', 'hook'],
      ['taalniveau', 'het taalniveau', 'the language level (how well you know the language)', '🪜', 'hook'],
      ['plan', 'het plan', 'the plan (what you are going to do, step by step)', '📝', 'hook'],
    ],
    [
      ['Is er ook avondles? Overdag werk ik.', 'Is there an evening class too? I work in the daytime.'],
      ['Welke leerroute past bij mij?', 'Which learning route fits me?'],
      ['Mag ik werken naast mijn taalles?', 'May I work next to my language class?'],
    ],
    [['Hoe gaat het op de taalschool?', 'How is it going at the language school?'], ['Goed. Spreken gaat al beter, maar schrijven is nog moeilijk.', 'Good. Speaking is going better, but writing is still difficult.']],
  ),
  lesson(
    'towork',
    'From benefit to work',
    [
      ['bijstand', 'de bijstand', 'the social assistance benefit (money from the town hall when you have too little income)', '💶', false],
      ['branche', 'de branche', 'the sector (the kind of work, for example care or construction)', '🏭', false],
      ['jobcoach', 'de jobcoach', 'the job coach (someone who helps you at your new work)', '🧑‍🏫', 'hook'],
      ['werkervaringsplek', 'de werkervaringsplek', 'the work experience place (you learn at a company, usually without a wage)', '🧰', 'hook'],
      ['proefplaatsing', 'de proefplaatsing', 'the trial placement (you show at a company what you can do, usually without a wage)', '🧪', 'hook'],
      ['bijverdienen', 'bijverdienen', 'to earn something extra (next to your benefit)', '➕', 'hook'],
    ],
    [
      ['Ik wil graag in de zorg werken.', 'I would like to work in care.'],
      ['Krijg ik loon tijdens de proefplaatsing?', 'Do I get a wage during the trial placement?'],
      ['Hoeveel mag ik bijverdienen?', 'How much may I earn extra?'],
    ],
    [['In welke branche zoekt u werk?', 'In which sector are you looking for work?'], ['In de techniek. In mijn land was ik elektricien.', 'In technical work. In my country I was an electrician.']],
  ),
  lesson(
    'passon',
    'Passing on changes, and objecting',
    [
      ['inkomsten', 'de inkomsten', 'the earnings (all the money that comes in, for example from work)', '💰', 'hook'],
      ['spaargeld', 'het spaargeld', 'the savings (money you have put aside)', '🐷'],
      ['partner', 'de partner', 'the partner (your husband, wife, boyfriend or girlfriend)', '💑'],
      ['samenwonen', 'samenwonen', 'to live together (in one home, as partners)', '🏠', 'hook'],
      ['termijn', 'de termijn', 'the time limit (you must do it before this date)', '⌛', 'hook'],
      ['opsturen', 'opsturen', 'to send in (by post or online)', '📮'],
    ],
    [
      ['Ik heb werk gevonden. Ik geef het meteen door.', 'I have found work. I am passing it on right away.'],
      ['Ik ben het niet eens met deze brief.', 'I do not agree with this letter.'],
      ['Wat is de termijn voor bezwaar?', 'What is the time limit for an objection?'],
    ],
    [['Is er iets veranderd sinds de vorige keer?', 'Has anything changed since last time?'], ['Ja. Sinds maandag werk ik tien uur per week.', 'Yes. Since Monday I work ten hours a week.']],
  ),
]);

// The eight topics that were still missing (23 December 2026, the owner's choice): everyday Dutch
// next to the work floor. "Jezelf en je familie", "Boodschappen en kleren" and "Tijd, maanden en
// getallen" come early in the course (after "Feedback en overleg"), because beginners need them
// first; "Bij de dokter", "Een huis zoeken en houden", "DigiD en toeslagen", "Veilig thuis" and
// "Noodsituaties" at the end of the basis units. Words that other lessons already teach (the numbers
// 1 to 20, "de huisarts", "de apotheek", "de huur", "de borg", "112") come back in the sentences and
// tips only. The drawings: src/pictures/<unit>; the plan: docs/dagelijks-leven.md.
// Jezelf en je familie (u.family): who you are, your family, and your partner, children and friends.
const familyUnit = unit('family', 'You and your family', 'Jezelf en je familie', '👪', '#b0506a', [
  lesson(
    'aboutme',
    'About you',
    [
      ['wonen', 'wonen', 'to live (somewhere)', '🏘️', 'hook'],
      ['taal', 'de taal', 'the language', '🗣️', 'hook'],
      ['hobby', 'de hobby', 'the hobby (what you like to do in your free time)', '🎨', 'hook'],
      ['muziek', 'de muziek', 'the music', '🎵'],
      ['voetballen', 'voetballen', 'to play football', '⚽'],
      ['leeftijd', 'de leeftijd', 'the age (how old you are)', '🎂', 'hook'],
    ],
    [
      ['Ik woon in Utrecht.', 'I live in Utrecht.'],
      ['Ik spreek twee talen.', 'I speak two languages.'],
      ['Mijn hobby is muziek.', 'My hobby is music.'],
    ],
    [['Waar kom je vandaan?', 'Where do you come from?'], ['Uit Marokko. Nu woon ik in Breda.', 'From Morocco. Now I live in Breda.']],
  ),
  lesson(
    'myfamily',
    'Your family',
    [
      ['moeder', 'de moeder', 'the mother', '👩'],
      ['vader', 'de vader', 'the father', '👨'],
      ['broer', 'de broer', 'the brother', '👦', 'hook'],
      ['zus', 'de zus', 'the sister', '👧', 'hook'],
      ['zoon', 'de zoon', 'the son', '🧒', 'hook'],
      ['dochter', 'de dochter', 'the daughter', '👧🏽', 'hook'],
    ],
    [
      ['Mijn zus woont in Polen.', 'My sister lives in Poland.'],
      ['Mijn broer werkt in de bouw.', 'My brother works in construction.'],
      ['Mijn dochter is vijf jaar.', 'My daughter is five years old.'],
    ],
    [['Heb je broers of zussen?', 'Do you have brothers or sisters?'], ['Ja, één broer en twee zussen.', 'Yes, one brother and two sisters.']],
  ),
  lesson(
    'together',
    'Partner, children and friends',
    [
      ['getrouwd', 'getrouwd', 'married', '💍'],
      ['gescheiden', 'gescheiden', 'divorced', '💔', 'hook'],
      ['vriend', 'de vriend', 'the friend (a man; also: the boyfriend)', '🧑‍🤝‍🧑', 'hook'],
      ['kinderen', 'de kinderen', 'the children', '🧒👧'],
      ['baby', 'de baby', 'the baby', '👶'],
      ['oma', 'de oma', 'the grandmother', '👵'],
    ],
    [
      ['Ik ben getrouwd.', 'I am married.'],
      ['Wij hebben drie kinderen.', 'We have three children.'],
      ['Mijn oma woont bij ons.', 'My grandmother lives with us.'],
    ],
    [['Wat ga je dit weekend doen?', 'What are you going to do this weekend?'], ['Ik ga naar een vriend. Hij heeft een baby.', 'I am going to see a friend. He has a baby.']],
  ),
]);

// Boodschappen en kleren (u.groceries): food, the supermarket and clothes, as a customer.
const groceriesUnit = unit('groceries', 'Food and clothes', 'Boodschappen en kleren', '🧺', '#5a8f3c', [
  lesson(
    'foodday',
    'Food every day',
    [
      ['brood', 'het brood', 'the bread', '🍞'],
      ['melk', 'de melk', 'the milk', '🥛'],
      ['kaas', 'de kaas', 'the cheese', '🧀'],
      ['groente', 'de groente', 'the vegetables', '🥦'],
      ['fruit', 'het fruit', 'the fruit', '🍎'],
      ['rijst', 'de rijst', 'the rice', '🍚'],
    ],
    [
      ['Ik neem brood mee.', 'I am bringing bread.'],
      ['Wil je ook wat fruit?', 'Would you like some fruit too?'],
      ['Er is geen melk meer.', 'There is no milk left.'],
    ],
    [['Wat eet jij in de pauze?', 'What do you eat in the break?'], ['Brood met kaas. En jij?', 'Bread with cheese. And you?']],
  ),
  lesson(
    'supermarket',
    'In the supermarket',
    [
      ['supermarkt', 'de supermarkt', 'the supermarket', '🏪'],
      ['boodschappen', 'de boodschappen', 'the groceries (the things you buy for at home)', '🛍️'],
      ['boodschappenlijstje', 'het boodschappenlijstje', 'the shopping list', '📝'],
      ['mandje', 'het mandje', 'the basket', '🧺'],
      ['zelfscankassa', 'de zelfscankassa', 'the self-checkout (you scan and pay yourself)', '🤖'],
      ['goedkoop', 'goedkoop', 'cheap', '🪙', 'hook'],
    ],
    [
      ['Waar ligt de rijst?', 'Where is the rice?'],
      ['Ik doe boodschappen na mijn werk.', 'I do the shopping after work.'],
      ['Deze kaas is goedkoop.', 'This cheese is cheap.'],
    ],
    [['Wilt u de bon mee?', 'Would you like the receipt?'], ['Ja, graag. En een tas, alstublieft.', 'Yes, please. And a bag, please.']],
  ),
  lesson(
    'clothes',
    'Buying clothes',
    [
      ['kleren', 'de kleren', 'the clothes', '👚'],
      ['broek', 'de broek', 'the trousers', '👖'],
      ['trui', 'de trui', 'the sweater', '🧶'],
      ['schoenen', 'de schoenen', 'the shoes', '👞'],
      ['sokken', 'de sokken', 'the socks', '🧦'],
      ['shirt', 'het shirt', 'the shirt, the T-shirt', '👕'],
    ],
    [
      ['Ik zoek een zwarte broek.', 'I am looking for black trousers.'],
      ['Heeft u deze trui een maat groter?', 'Do you have this sweater one size bigger?'],
      ['Deze schoenen zijn te klein.', 'These shoes are too small.'],
    ],
    [['Kan ik u ergens mee helpen?', 'Can I help you with something?'], ['Ja, ik zoek een warme trui.', 'Yes, I am looking for a warm sweater.']],
  ),
]);

// Tijd, maanden en getallen (u.clock): the clock, the months and the numbers above twenty.
const clockUnit = unit('clock', 'Time, months and numbers', 'Tijd, maanden en getallen', '🕗', '#3f6fa8', [
  lesson(
    'clocktime',
    'What time is it?',
    [
      ['klok', 'de klok', 'the clock', '🕰️'],
      ['kwartover', 'kwart over acht', 'a quarter past eight (8:15)', '🕣'],
      ['kwartvoor', 'kwart voor negen', 'a quarter to nine (8:45)', '🕘'],
      ['halfacht', 'half acht', 'half past seven (7:30)', '🕢'],
      ['ochtend', 'de ochtend', 'the morning', '🌅'],
      ['avond', 'de avond', 'the evening', '🌆'],
    ],
    [
      ['Hoe laat is het?', 'What time is it?'],
      ['Het is half acht.', 'It is half past seven.'],
      ['Ik begin om kwart over acht.', 'I start at a quarter past eight.'],
    ],
    [['Hoe laat begin je morgen?', 'What time do you start tomorrow?'], ['Om half acht. Ik kom met de bus.', 'At half past seven. I am coming by bus.']],
  ),
  lesson(
    'months1',
    'January to June',
    [
      ['januari', 'januari', 'January', '❄️', 'hook'],
      ['februari', 'februari', 'February', '⛸️', 'hook'],
      ['maart', 'maart', 'March', '🌱', 'hook'],
      ['april', 'april', 'April', '🌷', 'hook'],
      ['mei', 'mei', 'May', '🌳', 'hook'],
      ['juni', 'juni', 'June', '☀️', 'hook'],
    ],
    [
      ['Ik ben jarig in maart.', 'My birthday is in March.'],
      ['In mei heb ik een week vrij.', 'In May I have a week off.'],
      ['Mijn contract begint op één juni.', 'My contract starts on the first of June.'],
    ],
    [['In welke maand ben je jarig?', 'In which month is your birthday?'], ['In april. En jij?', 'In April. And you?']],
  ),
  lesson(
    'months2',
    'July to December',
    [
      ['juli', 'juli', 'July', '🏖️', 'hook'],
      ['augustus', 'augustus', 'August', '🌻', 'hook'],
      ['september', 'september', 'September', '🍂', 'hook'],
      ['oktober', 'oktober', 'October', '🎃', 'hook'],
      ['november', 'november', 'November', '🌧️', 'hook'],
      ['december', 'december', 'December', '🎄', 'hook'],
    ],
    [
      ['In augustus ga ik op vakantie.', 'In August I am going on holiday.'],
      ['In december is het druk.', 'In December it is busy.'],
      ['Mijn contract stopt in oktober.', 'My contract ends in October.'],
    ],
    [['Wanneer ga je op vakantie?', 'When are you going on holiday?'], ['In juli, twee weken.', 'In July, for two weeks.']],
  ),
  lesson(
    'bignumbers',
    'Big numbers',
    [
      ['veertig', 'veertig', 'forty (40)', '4️⃣', 'hook'],
      ['vijftig', 'vijftig', 'fifty (50)', '5️⃣', 'hook'],
      ['zestig', 'zestig', 'sixty (60)', '6️⃣', 'hook'],
      ['negentig', 'negentig', 'ninety (90)', '9️⃣', 'hook'],
      ['honderd', 'honderd', 'hundred (100)', '💯', 'hook'],
      ['duizend', 'duizend', 'thousand (1,000)', '🔢', 'hook'],
    ],
    [
      ['Er staan honderd dozen.', 'There are a hundred boxes.'],
      ['Dat kost vijftig euro.', 'That costs fifty euros.'],
      ['Er kwamen duizend mensen.', 'A thousand people came.'],
    ],
    [['Hoeveel zijn het er?', 'How many are there?'], ['Tachtig. Ik heb ze twee keer geteld.', 'Eighty. I counted them twice.']],
  ),
]);

// Mensen, gevoel en lichaam (u.peoplebody, 24 December 2026): common words that no lesson had yet.
const peoplebodyUnit = unit('peoplebody', 'People, feelings and body', 'Mensen, gevoel en lichaam', '🙂', '#a8562f', [
  lesson(
    'peoplearound',
    'People around you',
    [
      ['jongen', 'de jongen', 'the boy', '👦'],
      ['meisje', 'het meisje', 'the girl', '👧'],
      ['vrouw', 'de vrouw', 'the woman', '👩'],
      ['vriendin', 'de vriendin', 'the friend (a woman), the girlfriend', '👭'],
      ['buurman', 'de buurman', 'the neighbour (a man)', '🧔'],
      ['heten', 'heten', 'to be called', '🏷️'],
    ],
    [
      ['De jongen speelt buiten.', 'The boy is playing outside.'],
      ['Mijn buurman is aardig.', 'My neighbour is nice.'],
      ['Zij heet Sara.', 'Her name is Sara.'],
    ],
    [['Wie is die vrouw?', 'Who is that woman?'], ['Dat is mijn vriendin. Zij heet Dewi.', 'That is my friend. Her name is Dewi.']],
  ),
  lesson(
    'feelings',
    'How do you feel?',
    [
      ['blij', 'blij', 'happy', '😊'],
      ['verdrietig', 'verdrietig', 'sad', '😢'],
      ['honger', 'de honger', 'the hunger', '🍽️'],
      ['lachen', 'lachen', 'to laugh', '😄'],
      ['voelen', 'voelen', 'to feel', '✋'],
      ['denken', 'denken', 'to think', '💭'],
    ],
    [
      ['Mijn dochter is blij.', 'My daughter is happy.'],
      ['Ik heb honger.', 'I am hungry.'],
      ['Ik denk aan mijn familie.', 'I am thinking of my family.'],
    ],
    [['Waarom lachen jullie?', 'Why are you laughing?'], ['We zijn blij. Het werk is klaar.', 'We are happy. The work is done.']],
  ),
  lesson(
    'headtotoe',
    'Your body',
    [
      ['neus', 'de neus', 'the nose', '👃'],
      ['oor', 'het oor', 'the ear', '👂'],
      ['mond', 'de mond', 'the mouth', '👄'],
      ['tand', 'de tand', 'the tooth', '🦷'],
      ['been', 'het been', 'the leg', '🦵'],
      ['voet', 'de voet', 'the foot', '🦶'],
    ],
    [
      ['Mijn voet doet pijn.', 'My foot hurts.'],
      ['Ik hoor niets met dit oor.', 'I hear nothing with this ear.'],
      ['Het kind heeft een nieuwe tand.', 'The child has a new tooth.'],
    ],
    [['Is je been gebroken?', 'Is your leg broken?'], ['Nee, maar het doet wel pijn.', 'No, but it does hurt.']],
  ),
  lesson(
    'howitlooks',
    'What does it look like?',
    [
      ['mooi', 'mooi', 'beautiful', '🌹'],
      ['lelijk', 'lelijk', 'ugly', '👹'],
      ['klein', 'klein', 'small', '🐭'],
      ['vuil', 'vuil', 'dirty', '🟤'],
      ['dik', 'dik', 'thick, fat', '📕'],
      ['dun', 'dun', 'thin', '📄'],
    ],
    [
      ['Wat een mooi huis!', 'What a beautiful house!'],
      ['Deze jas is te klein.', 'This jacket is too small.'],
      ['De vloer is vuil.', 'The floor is dirty.'],
    ],
    [['Is deze trui dik genoeg?', 'Is this sweater thick enough?'], ['Nee, hij is te dun. Buiten is het koud.', 'No, it is too thin. It is cold outside.']],
  ),
  lesson(
    'whatcolour',
    'White, black and grey',
    [
      ['wit', 'wit', 'white', '⚪'],
      ['zwart', 'zwart', 'black', '⚫'],
      ['grijs', 'grijs', 'grey', '🐘'],
      ['bruin', 'bruin', 'brown', '🟤'],
      ['jurk', 'de jurk', 'the dress', '👗'],
      ['hemd', 'het hemd', 'the shirt', '👔'],
    ],
    [
      ['De muur is wit.', 'The wall is white.'],
      ['Ik zoek een zwarte broek.', 'I am looking for black trousers.'],
      ['Zij draagt een mooie jurk.', 'She is wearing a beautiful dress.'],
    ],
    [['Welke kleur heeft de auto?', 'What colour is the car?'], ['Grijs, met een witte deur.', 'Grey, with a white door.']],
  ),
]);

// Dag, stad en vrije tijd (u.dayandtown, 24 December 2026): common words that no lesson had yet.
const dayandtownUnit = unit('dayandtown', 'Day, town and free time', 'Dag, stad en vrije tijd', '🏙️', '#2f7a8f', [
  lesson(
    'daynight',
    'Day and night',
    [
      ['dag', 'de dag', 'the day', '☀️'],
      ['middag', 'de middag', 'the afternoon', '🌤️'],
      ['nacht', 'de nacht', 'the night', '🌙'],
      ['jaar', 'het jaar', 'the year', '📅'],
      ['soms', 'soms', 'sometimes', '🔹'],
      ['vaak', 'vaak', 'often', '🔁'],
    ],
    [
      ['Ik werk soms in de nacht.', 'I sometimes work at night.'],
      ['In de middag ben ik thuis.', 'In the afternoon I am at home.'],
      ['Ik woon hier al een jaar.', 'I have lived here for a year.'],
    ],
    [['Werk je vaak in de nacht?', 'Do you often work at night?'], ['Nee, ik werk vaak in de middag.', 'No, I often work in the afternoon.']],
  ),
  lesson(
    'seasons',
    'The four seasons',
    [
      ['lente', 'de lente', 'the spring', '🌷'],
      ['zomer', 'de zomer', 'the summer', '🏖️'],
      ['herfst', 'de herfst', 'the autumn', '🍂'],
      ['winter', 'de winter', 'the winter', '⛄'],
      ['warm', 'warm', 'warm', '🌡️'],
      ['droog', 'droog', 'dry', '🏜️'],
    ],
    [
      ['In de zomer is het warm.', 'In the summer it is warm.'],
      ['In de herfst regent het vaak.', 'In the autumn it often rains.'],
      ['De was is droog.', 'The laundry is dry.'],
    ],
    [['Is het hier koud in de winter?', 'Is it cold here in the winter?'], ['Ja, soms met sneeuw.', 'Yes, sometimes with snow.']],
  ),
  lesson(
    'intown',
    'In town',
    [
      ['kopen', 'kopen', 'to buy', '💶'],
      ['winkel', 'de winkel', 'the shop', '🏪'],
      ['markt', 'de markt', 'the market', '🍎'],
      ['stad', 'de stad', 'the town, the city', '🏙️'],
      ['dorp', 'het dorp', 'the village', '🏘️'],
      ['fietsen', 'fietsen', 'to cycle', '🚴'],
    ],
    [
      ['Ik koop fruit op de markt.', 'I buy fruit at the market.'],
      ['Ik woon in een klein dorp.', 'I live in a small village.'],
      ['We fietsen naar de stad.', 'We cycle to the town.'],
    ],
    [['Waar is een goede winkel?', 'Where is a good shop?'], ['In de stad, naast de markt.', 'In the town, next to the market.']],
  ),
  lesson(
    'lunchtime',
    'Cooking and lunch',
    [
      ['koken', 'koken', 'to cook', '🍳'],
      ['water', 'het water', 'the water', '💧'],
      ['thee', 'de thee', 'the tea', '🍵'],
      ['suiker', 'de suiker', 'the sugar', '🍬'],
      ['zout', 'het zout', 'the salt', '🧂'],
      ['lunch', 'de lunch', 'the lunch', '🥪'],
    ],
    [
      ['Ik kook vanavond rijst.', 'I am cooking rice tonight.'],
      ['Het water is heet.', 'The water is hot.'],
      ['Er zit te veel zout in.', 'There is too much salt in it.'],
    ],
    [['Thee met suiker?', 'Tea with sugar?'], ['Nee, zonder suiker, dank je.', 'No, without sugar, thank you.']],
  ),
  lesson(
    'freetime',
    'Free time',
    [
      ['boek', 'het boek', 'the book', '📖'],
      ['film', 'de film', 'the film', '🎬'],
      ['sport', 'de sport', 'the sport', '⚽'],
      ['vogel', 'de vogel', 'the bird', '🐦'],
      ['tuin', 'de tuin', 'the garden', '🌳'],
      ['wandelen', 'wandelen', 'to go for a walk', '🚶'],
    ],
    [
      ['Dit boek is leuk.', 'This book is nice.'],
      ['We kijken een film.', 'We are watching a film.'],
      ['Er zit een vogel in de tuin.', 'There is a bird in the garden.'],
    ],
    [['Wat is jouw favoriete sport?', 'What is your favourite sport?'], ['Voetbal. En ik wandel graag.', 'Football. And I like to go for walks.']],
  ),
]);

// Bij de dokter (u.doctor): what is wrong, the GP, and having a baby.
const doctorUnit = unit('doctor', 'At the doctor\'s', 'Bij de dokter', '🩺', '#2f8f8a', [
  lesson(
    'symptoms',
    'Saying what is wrong',
    [
      ['hoesten', 'hoesten', 'to cough', '😷'],
      ['keelpijn', 'de keelpijn', 'the sore throat', '🧣'],
      ['oorpijn', 'de oorpijn', 'the earache', '👂'],
      ['jeuk', 'de jeuk', 'the itch', '🐜'],
      ['pijnstiller', 'de pijnstiller', 'the painkiller (a medicine against pain)', '💊'],
      ['allergisch', 'allergisch', 'allergic (your body reacts badly to something)', '🤧', 'hook'],
    ],
    [
      ['Ik hoest al twee weken.', 'I have been coughing for two weeks.'],
      ['Ik heb jeuk aan mijn arm.', 'I have an itch on my arm.'],
      ['Ik ben allergisch voor noten.', 'I am allergic to nuts.'],
    ],
    [['Sinds wanneer heeft u last?', 'Since when has it bothered you?'], ['Sinds drie dagen. Het wordt erger.', 'For three days. It is getting worse.']],
  ),
  lesson(
    'gpvisit',
    'At the GP\'s',
    [
      ['doktersassistente', 'de doktersassistente', 'the doctor\'s assistant', '👩‍⚕️'],
      ['verwijzing', 'de verwijzing', 'the referral (a letter from your GP for the hospital)', '📨', 'hook'],
      ['specialist', 'de specialist', 'the specialist (a doctor in the hospital for one kind of problem)', '🫀', 'hook'],
      ['bloedprikken', 'bloed prikken', 'to take blood (for a test)', '🩸'],
      ['bijsluiter', 'de bijsluiter', 'the leaflet (the paper in the box of medicine)', '📃'],
      ['onderzoek', 'het onderzoek', 'the examination (the doctor looks what is wrong)', '🔬'],
    ],
    [
      ['Heb ik een verwijzing nodig?', 'Do I need a referral?'],
      ['Hoe vaak moet ik dit medicijn nemen?', 'How often must I take this medicine?'],
      ['Kunt u het nog een keer uitleggen?', 'Could you explain it once more?'],
    ],
    [['Gebruikt u medicijnen?', 'Do you use any medicines?'], ['Ja, elke ochtend één pil.', 'Yes, one pill every morning.']],
  ),
  lesson(
    'pregnancy',
    'Having a baby',
    [
      ['zwangerschap', 'de zwangerschap', 'the pregnancy', '🤰'],
      ['verloskundige', 'de verloskundige', 'the midwife (she helps you in the pregnancy and at the birth)', '👩‍🍼'],
      ['echo', 'de echo', 'the ultrasound (a picture of the baby in the belly)', '🖥️'],
      ['bevallen', 'bevallen', 'to give birth', '🏥', 'hook'],
      ['kraamzorg', 'de kraamzorg', 'the maternity care (help at home in the first days after the birth)', '🍼', 'hook'],
      ['consultatiebureau', 'het consultatiebureau', 'the child health centre (they check how your baby is growing)', '⚖️', 'hook'],
    ],
    [
      ['Mijn vrouw is zwanger.', 'My wife is pregnant.'],
      ['Wanneer is de volgende echo?', 'When is the next ultrasound?'],
      ['Hoe regel ik kraamzorg?', 'How do I arrange maternity care?'],
    ],
    [['Wanneer komt de baby?', 'When is the baby due?'], ['In september. Het is onze eerste.', 'In September. It is our first.']],
  ),
]);

// Een huis zoeken en houden (u.findhome): looking for a home, a problem with it, and the energy bill.
const findhomeUnit = unit('findhome', 'Finding and keeping a home', 'Een huis zoeken en houden', '🔑', '#8a6a3f', [
  lesson(
    'homesearch',
    'Looking for a home',
    [
      ['appartement', 'het appartement', 'the flat, the apartment', '🏢'],
      ['woningcorporatie', 'de woningcorporatie', 'the housing association (an organisation that rents out affordable homes)', '🏘️', false],
      ['socialehuur', 'de sociale huur', 'the social housing (homes with a lower rent)', '🏠', false],
      ['wachtlijst', 'de wachtlijst', 'the waiting list', '📋', 'hook'],
      ['makelaar', 'de makelaar', 'the estate agent (someone who sells or rents out homes)', '🤵'],
      ['bezichtiging', 'de bezichtiging', 'the viewing (you go and look at the home)', '👀'],
    ],
    [
      ['Ik zoek een appartement met twee kamers.', 'I am looking for a flat with two rooms.'],
      ['Hoe lang is de wachtlijst?', 'How long is the waiting list?'],
      ['Wanneer is de bezichtiging?', 'When is the viewing?'],
    ],
    [['Staat u al op de wachtlijst?', 'Are you on the waiting list already?'], ['Ja, sinds vorig jaar.', 'Yes, since last year.']],
  ),
  lesson(
    'rentproblem',
    'A problem with your home',
    [
      ['verhuurder', 'de verhuurder', 'the landlord (the person or company you rent from)', '🧑‍💼', 'hook'],
      ['huurverhoging', 'de huurverhoging', 'the rent increase', '📈', 'hook'],
      ['huurcommissie', 'de Huurcommissie', 'the rent tribunal (it decides when you and your landlord disagree)', '⚖️', false],
      ['servicekosten', 'de servicekosten', 'the service costs (money on top of the rent, for example for cleaning the stairs)', '🧹', false],
      ['onderhoud', 'het onderhoud', 'the maintenance (keeping something in good condition)', '🔧'],
      ['buren', 'de buren', 'the neighbours', '👋🏠'],
    ],
    [
      ['De verwarming doet het niet.', 'The heating is not working.'],
      ['Wanneer komt u het repareren?', 'When are you coming to repair it?'],
      ['Ik begrijp de huurverhoging niet.', 'I do not understand the rent increase.'],
    ],
    [['Wat is het probleem met de woning?', 'What is the problem with the home?'], ['Er is schimmel in de slaapkamer. Ik heb foto\'s.', 'There is mould in the bedroom. I have photos.']],
  ),
  lesson(
    'energybill',
    'The energy bill',
    [
      ['energierekening', 'de energierekening', 'the energy bill (for electricity and gas)', '🧾'],
      ['gas', 'het gas', 'the gas (for cooking and heating)', '🔥'],
      ['energiecontract', 'het energiecontract', 'the energy contract', '🖊️', false],
      ['termijnbedrag', 'het termijnbedrag', 'the monthly amount (what you pay in advance each month)', '💶', 'hook'],
      ['verbruik', 'het verbruik', 'the usage (how much you use)', '📊', 'hook'],
      ['zuinig', 'zuinig', 'economical (you use only what you need)', '💡', 'hook'],
    ],
    [
      ['Doe het licht uit, dat is zuinig.', 'Turn off the light, that saves energy.'],
      ['Mijn termijnbedrag is te hoog.', 'My monthly amount is too high.'],
      ['Hoeveel gas verbruiken wij?', 'How much gas do we use?'],
    ],
    [['Waarom is je rekening zo hoog?', 'Why is your bill so high?'], ['Het was een koude winter.', 'It was a cold winter.']],
  ),
]);

// DigiD en toeslagen (u.digid): the DigiD, child benefit and the allowances.
const digidUnit = unit('digid', 'DigiD and allowances', 'DigiD en toeslagen', '🔐', '#c4622d', [
  lesson(
    'digidlogin',
    'Your DigiD',
    [
      ['digid', 'de DigiD', 'the DigiD (your login for the government)', '🔐', 'hook'],
      ['activeren', 'activeren', 'to activate (to make it work)', '▶️', 'hook'],
      ['activeringscode', 'de activeringscode', 'the activation code (it comes in a letter)', '🔢✉️', 'hook'],
      ['machtigen', 'machtigen', 'to authorise (to let someone arrange something for you)', '🤝📄', 'hook'],
      ['loket', 'het loket', 'the counter (where you get help at an office)', '🏛️'],
      ['berichtenbox', 'de Berichtenbox', 'the message box (where you read digital mail from the government)', '📥', 'hook'],
    ],
    [
      ['Ik wil DigiD aanvragen.', 'I want to apply for DigiD.'],
      ['De activeringscode is nog niet binnen.', 'The activation code has not come yet.'],
      ['Bij welk loket moet ik zijn?', 'Which counter do I need?'],
    ],
    [['Mag ik jouw DigiD even gebruiken?', 'May I use your DigiD for a moment?'], ['Nee, die is alleen van mij.', 'No, that is only mine.']],
  ),
  lesson(
    'childmoney',
    'Child benefit and allowances',
    [
      ['kinderbijslag', 'de kinderbijslag', 'the child benefit (money for parents from the SVB)', '👧💶', false],
      ['kinderopvangtoeslag', 'de kinderopvangtoeslag', 'the childcare allowance (help with the costs of childcare)', '🧸', false],
      ['kwartaal', 'het kwartaal', 'the quarter (three months)', '📆', 'hook'],
      ['schatten', 'schatten', 'to estimate (to say about how much it is)', '🤔', 'hook'],
      ['stopzetten', 'stopzetten', 'to stop (an allowance or a subscription)', '⏹️', 'hook'],
      ['ouders', 'de ouders', 'the parents', '👨‍👩‍👧'],
    ],
    [
      ['Heb ik recht op een toeslag?', 'Do I have a right to an allowance?'],
      ['Ik wil kinderbijslag aanvragen.', 'I want to apply for child benefit.'],
      ['Mijn inkomen is hoger geworden.', 'My income has gone up.'],
    ],
    [['Hoeveel verdient u dit jaar?', 'How much do you earn this year?'], ['Ik weet het niet precies. Ik schat het.', 'I do not know exactly. I am estimating it.']],
  ),
]);

// Veilig thuis (u.safehome): violence at home and where to get help.
const safehomeUnit = unit('safehome', 'Safe at home', 'Veilig thuis', '🏡', '#7a5a9e', [
  lesson(
    'homesafe',
    'When home is not safe',
    [
      ['ruzie', 'de ruzie', 'the argument, the fight (with words)', '🗯️'],
      ['slaan', 'slaan', 'to hit', '✋', false],
      ['verbieden', 'verbieden', 'to forbid (to say that something is not allowed)', '🚫', 'hook'],
      ['opsluiten', 'opsluiten', 'to lock someone in', '🔒', false],
      ['huilen', 'huilen', 'to cry', '😢'],
      ['huiselijkgeweld', 'het huiselijk geweld', 'the domestic violence (violence by your partner or family)', '🏚️', false],
    ],
    [
      ['Ik ben bang om naar huis te gaan.', 'I am afraid to go home.'],
      ['Het is niet mijn schuld.', 'It is not my fault.'],
      ['Kan ik met iemand praten?', 'Can I talk to someone?'],
    ],
    [['Gaat het wel goed thuis?', 'Is everything all right at home?'], ['Nee, niet goed. Ik wil graag praten.', 'No, not good. I would like to talk.']],
  ),
  lesson(
    'safehelp',
    'Getting help',
    [
      ['wijkteam', 'het wijkteam', 'the neighbourhood team (it helps with problems at home, for free)', '🫂', false],
      ['maatschappelijkwerker', 'de maatschappelijk werker', 'the social worker (someone who helps you with problems)', '🧑‍💻', 'hook'],
      ['opvang', 'de opvang', 'the shelter (a safe place to stay for some time)', '🛏️', 'hook'],
      ['scheiding', 'de scheiding', 'the divorce, the separation', '✂️', 'hook'],
      ['aangiftedoen', 'aangifte doen', 'to report a crime (to the police)', '👮'],
      ['steunen', 'steunen', 'to support', '🤗', 'hook'],
    ],
    [
      ['Is dit gesprek geheim?', 'Is this talk secret?'],
      ['Ik wil aangifte doen.', 'I want to report a crime.'],
      ['Waar kan ik vannacht slapen?', 'Where can I sleep tonight?'],
    ],
    [['Wilt u dat er iemand meegaat?', 'Would you like someone to come with you?'], ['Ja, graag. Ik ga liever niet alleen.', 'Yes, please. I would rather not go alone.']],
  ),
]);

// Noodsituaties (u.alert): the NL-Alert and the emergency kit.
const alertUnit = unit('alert', 'In an emergency', 'Noodsituaties', '📢', '#c0392b', [
  lesson(
    'nlalert',
    'A warning on your phone',
    [
      ['nlalert', 'de NL-Alert', 'the NL-Alert (a warning from the government on your phone)', '📳'],
      ['binnenblijven', 'binnenblijven', 'to stay inside', '🏠⬅️', 'hook'],
      ['nieuws', 'het nieuws', 'the news', '📰📺'],
      ['evacueren', 'evacueren', 'to evacuate (to leave a dangerous area)', '🚌💨', 'hook'],
      ['ramp', 'de ramp', 'the disaster', '🌋', 'hook'],
      ['overstroming', 'de overstroming', 'the flood', '🌊'],
    ],
    [
      ['Blijf binnen en doe de ramen dicht.', 'Stay inside and close the windows.'],
      ['Wat staat er in het bericht?', 'What does the message say?'],
      ['Waarschuw ook de buren.', 'Warn the neighbours too.'],
    ],
    [['Mijn telefoon maakt veel lawaai. Wat is dat?', 'My phone is making a lot of noise. What is that?'], ['Dat is een NL-Alert. Lees het bericht.', 'That is an NL-Alert. Read the message.']],
  ),
  lesson(
    'emergencykit',
    'Ready for three days',
    [
      ['noodpakket', 'het noodpakket', 'the emergency kit (things for when there is no power or water)', '🎒🔦'],
      ['stroomuitval', 'de stroomuitval', 'the power cut', '🔌'],
      ['radio', 'de radio', 'the radio', '📻'],
      ['deken', 'de deken', 'the blanket', '🧣🛌'],
      ['houdbaar', 'houdbaar', 'that keeps for a long time (it does not go bad quickly)', '🥫', 'hook'],
      ['powerbank', 'de powerbank', 'the power bank (it charges your phone without a socket)', '🔋'],
    ],
    [
      ['De stroom is uitgevallen.', 'The power has gone out.'],
      ['Heb jij een zaklamp?', 'Do you have a torch?'],
      ['We hebben water voor drie dagen.', 'We have water for three days.'],
    ],
    [['Heb je thuis een noodpakket?', 'Do you have an emergency kit at home?'], ['Ja, met water, eten en een radio.', 'Yes, with water, food and a radio.']],
  ),
]);

// "Waarom? Een reden geven" (u.reason, 4 December 2026): the course asks "waarom?" 36 times, but
// until now no line had "want", "omdat" or "daarom", so a learner could not give a reason. Four
// lessons, from easy to harder word order: "want" keeps the order of a normal sentence; "omdat" and
// "zodat" send the verb to the end (the same "klem" as "Zeg dat het klaar is", docs/verleden-tijd.md);
// "daarom" pulls the verb right after it (as "Zet het vooraan"). And asking why yourself. Already words
// of other lessons, used here in a sentence or the chat only: "zwaar" (l.road), "de pauze"
// (l.shift), "het hesje" (l.gear), "de chauffeur" (l.loading). Since the unit came to the start of
// the route (5 December 2026, after the didactics review) its lines use words met before it
// (gevaarlijk, de deur, het afval, kapot, de rug, het formulier, tests/newForms.test.ts), not words
// taught much later (de file, de bus, het mes, scherp, de pion, de olie, moe, het glas, de regel).
// A basis unit in the theme "Samenwerken",
// after "Goed communiceren" (src/content/themes.ts). Drawings: src/pictures/groupReason.tsx.
const reasonUnit = unit('reason', 'Why? Giving a reason', 'Waarom? Een reden geven', '💡', '#3d7a6e', [
  lesson(
    'because',
    'Late? Say why',
    [
      ['want', 'want', 'because, for', '➡️', false],
      ['waarom', 'waarom', 'why', '❓', false],
      ['staking', 'de staking', 'the strike (workers stop working, for example on the buses)', '🪧'],
      ['lekkeband', 'de lekke band', 'the flat tyre', '🛞'],
      ['verslapen', 'zich verslapen', 'to oversleep', '😴'],
      ['wekker', 'de wekker', 'the alarm clock', '⏰'],
    ],
    [
      ['Ik ben te laat, want ik heb een lekke band.', 'I am late, because I have a flat tyre.'],
      ['Ik heb me verslapen, want mijn wekker ging niet af.', 'I overslept, because my alarm clock did not go off.'],
      ['Ik kom niet, want ik ben ziek.', 'I am not coming, because I am ill.'],
    ],
    [['Waarom bel je?', 'Why are you calling?'], ['Ik ben te laat, want er is een staking.', 'I am late, because there is a strike.']],
  ),
  lesson(
    'safereason',
    'A rule has a reason',
    [
      ['omdat', 'omdat', 'because (the verb goes to the end)', '🔚', false],
      ['beschermen', 'beschermen', 'to protect', '🛡️', 'hook'],
      ['voorkomen', 'voorkomen', 'to prevent (make sure it does not happen)', '🚫', 'hook'],
      ['uitglijden', 'uitglijden', 'to slip', '🫨'],
      ['veiligheid', 'de veiligheid', 'safety', '🦺', 'hook'],
      ['nat', 'nat', 'wet', '💧'],
    ],
    [
      ['Ik draag handschoenen, omdat het gevaarlijk is.', 'I wear gloves, because it is dangerous.'],
      ['Ik loop langzaam, omdat de vloer nat is.', 'I walk slowly, because the floor is wet.'],
      ['We tillen de doos samen, omdat hij zwaar is.', 'We lift the box together, because it is heavy.'],
    ],
    [['Waarom is de deur dicht?', 'Why is the door closed?'], ['Omdat de vloer nat is. Zo glijd je niet uit.', 'Because the floor is wet. That way you do not slip.']],
  ),
  lesson(
    'thatswhy',
    'That is why',
    [
      ['daarom', 'daarom', 'that is why, so', '⤵️', false],
      ['afzetten', 'afzetten', 'to close off (put tape or a fence around a place)', '🚧'],
      ['opvegen', 'opvegen', 'to sweep up', '🧹'],
      ['omlopen', 'omlopen', 'to walk around (take another way)', '↪️'],
      ['voorlopig', 'voorlopig', 'for now (until it changes)', '⏳', false],
      ['gevolg', 'het gevolg', 'the result, the consequence', '🔗', false],
    ],
    [
      ['Er ligt afval op de vloer. Daarom veeg ik het meteen op.', 'There is rubbish on the floor. That is why I sweep it up straight away.'],
      ['De machine is kapot. Daarom zet ik hem uit.', 'The machine is broken. That is why I switch it off.'],
      ['Mijn rug doet pijn. Daarom vraag ik om een pauze.', 'My back hurts. That is why I ask for a break.'],
    ],
    [['Waarom is de gang afgezet?', 'Why is the corridor closed off?'], ['Er ligt water op de vloer. Daarom moet je even omlopen.', 'There is water on the floor. So you have to walk around.']],
  ),
  lesson(
    'askwhy',
    'May I ask why?',
    [
      ['zodat', 'zodat', 'so that (the verb goes to the end)', '🎯', false],
      ['bedoeling', 'de bedoeling', 'the idea, the purpose (what someone wants to happen)', '🧭', false],
      ['snappen', 'snappen', 'to get it, to understand', '💡'],
      ['logisch', 'logisch', 'logical, it makes sense', '🧩', false],
      ['nut', 'het nut', 'the use, the point (what something is good for)', '🔧', false],
      ['voorstel', 'het voorstel', 'the suggestion (an idea you give)', '🗣️', false],
    ],
    [
      ['Mag ik vragen waarom?', 'May I ask why?'],
      ['Wat is de bedoeling van dit formulier?', 'What is the idea behind this form?'],
      ['Nu snap ik het. Dat is logisch.', 'Now I get it. That makes sense.'],
    ],
    [['Waarom dragen we hier een hesje?', 'Why do we wear a vest here?'], ['Zodat de chauffeur ons goed ziet.', 'So that the driver can see us well.']],
  ),
]);

// "Klanten helpen" (u.customers, 4 December 2026, the owner's choice): in the Entree coverage
// "Omgaan met klanten" was only partly there (the sector lessons l.service, l.shophelp, l.client).
// A basis unit for every sector: also whoever cleans, builds, delivers or repairs meets customers and
// visitors. Four lessons: a visitor asks you the way, not sure? check first (no promises), a customer
// complains, and working in a customer's home. Already words of other lessons, used here in a
// sentence or the chat: "de lift", "de gang", "de vergaderzaal", "de receptie", "de verdieping", "navragen",
// "zeker", "wachten", "de klacht", "de werkbon" and "netjes". A basis unit in the theme
// "Samenwerken", after "Waarom? Een reden geven" (src/content/themes.ts).
const customersUnit = unit('customers', 'Helping customers', 'Klanten helpen', '🛎️', '#8a5a2b', [
  lesson(
    'greetvisitor',
    'A visitor asks you something',
    [
      ['wegwijzen', 'de weg wijzen', 'to show the way', '🧭'],
      ['aanspreken', 'aanspreken', 'to speak to someone (start talking to them)', '🗨️', 'hook'],
      ['rechtdoor', 'rechtdoor', 'straight on', '⬆️'],
      ['linksaf', 'linksaf', 'to the left (turn left)', '⬅️'],
      ['rechtsaf', 'rechtsaf', 'to the right (turn right)', '➡️'],
      ['verdwalen', 'verdwalen', 'to get lost (not find the way)', '🌀', 'hook'],
    ],
    [
      ['Goedemorgen, kan ik u helpen?', 'Good morning, can I help you?'],
      ['De lift is daar, aan het eind van de gang.', 'The lift is there, at the end of the corridor.'],
      ['Dat weet ik niet. U kunt het vragen bij de receptie.', 'I do not know. You can ask at the reception.'],
    ],
    [['Sorry, waar is de vergaderzaal?', 'Excuse me, where is the meeting room?'], ['Op de tweede verdieping. Neem de lift en ga dan linksaf.', 'On the second floor. Take the lift and then turn left.']],
  ),
  lesson(
    'checkfirst',
    'Not sure? Check first',
    [
      ['momentje', 'een momentje', 'one moment (please wait)', '⏳', 'hook'],
      ['terugkomen', 'terugkomen', 'to come back', '↩️'],
      ['beloven', 'beloven', 'to promise', '🤞', false],
      ['prijs', 'de prijs', 'the price', '🏷️'],
      ['levertijd', 'de levertijd', 'the delivery time (how long until it arrives)', '🚚'],
      ['vandaagnog', 'vandaag nog', 'still today, before the end of today', '📆', 'hook'],
    ],
    [
      ['Een momentje, ik vraag het na.', 'One moment, I will check.'],
      ['Ik weet het niet zeker. Dat kan ik niet beloven.', 'I am not sure. I cannot promise that.'],
      ['Wilt u even wachten? Ik kom zo terug.', 'Would you wait a moment? I will be right back.'],
    ],
    [['Kan het vandaag nog klaar zijn?', 'Can it be ready today?'], ['Dat weet ik niet zeker. Ik vraag het even aan mijn baas.', 'I am not sure. I will ask my boss.']],
  ),
  lesson(
    'complaint',
    'A customer complains',
    [
      ['klagen', 'klagen', 'to complain', '😤'],
      ['excuses', 'de excuses', 'the apologies ("mijn excuses": I am sorry)', '🙏', 'hook'],
      ['ontevreden', 'ontevreden', 'not happy, dissatisfied', '🙁', 'hook'],
      ['vervelend', 'vervelend', 'annoying, unpleasant', '😣', false],
      ['agressief', 'agressief', 'aggressive (angry and wanting to hurt)', '😡', 'hook'],
      ['weglopen', 'weglopen', 'to walk away', '🚶'],
    ],
    [
      ['Wat vervelend voor u.', 'I am sorry to hear that.'],
      ['Ik begrijp dat u ontevreden bent.', 'I understand that you are not happy.'],
      ['Ik geef uw klacht door aan mijn baas.', 'I will pass your complaint on to my boss.'],
    ],
    [['Dit is al de tweede keer dat het fout gaat!', 'This is already the second time it has gone wrong!'], ['Wat vervelend. Ik haal mijn baas erbij.', 'I am sorry to hear that. I will get my boss.']],
  ),
  lesson(
    'athome',
    "At the customer's home",
    [
      ['binnenkomen', 'binnenkomen', 'to come in', '🚪'],
      ['overschoen', 'de overschoen', 'the shoe cover (worn over your shoes inside)', '🥿'],
      ['woonkamer', 'de woonkamer', 'the living room', '🛋️'],
      ['stofzuigen', 'stofzuigen', 'to vacuum', '🧹'],
      ['stof', 'het stof', 'the dust', '🌫️'],
      ['reparatie', 'de reparatie', 'the repair', '🔧'],
    ],
    [
      ['Mag ik binnenkomen?', 'May I come in?'],
      ['Ik trek even overschoenen aan.', 'I will just put on shoe covers.'],
      ['Ik ben klaar. Wilt u de werkbon tekenen?', 'I am finished. Would you sign the work order?'],
    ],
    [['Hoe lang duurt het nog?', 'How much longer will it take?'], ['Ongeveer een uur. Daarna ruim ik alles netjes op.', 'About an hour. After that I will tidy everything up.']],
  ),
]);

// "Weer en werk" (u.weather, 19 December 2026, the owner's choice): heat, cold and ice, wind, rain
// and thunder, and the weather warnings (code oranje). The weather was only a few words in sector
// lessons ("Working outside" in the greenhouse, "Working on the roof"); here it is a basis unit for
// everyone who works outside, drives or cycles to work. Already words of other lessons, used here in
// a sentence or the chat: for example "heet", "de schaduw", "duizelig", "afkoelen", "glad", "de muts",
// "de handschoenen", "uitglijden", "het onweer" and "vastzetten". A basis unit in the theme
// "Veilig werken", after "Veiligheid op het werk" (src/content/themes.ts).
const weatherUnit = unit('weather', 'Weather and work', 'Weer en werk', '🌦️', '#3f7f9e', [
  lesson(
    'heatwork',
    'Working in the heat',
    [
      ['hittegolf', 'de hittegolf', 'the heatwave (many very hot days)', '🌡️'],
      ['dorst', 'de dorst', 'the thirst ("ik heb dorst": I am thirsty)', '🥤', 'hook'],
      ['zweten', 'zweten', 'to sweat', '💦'],
      ['waterfles', 'de waterfles', 'the water bottle', '🍶'],
      ['zonnebrand', 'de zonnebrand', 'the sunscreen (a cream against the sun)', '🧴'],
      ['zonnesteek', 'de zonnesteek', 'the sunstroke (ill from too much sun and heat)', '🤕', 'hook'],
    ],
    [
      ['Het is heet vandaag. Drink vaak een beetje water.', 'It is hot today. Drink a little water often.'],
      ['Ik zweet veel. Ik vul mijn waterfles.', 'I am sweating a lot. I am filling my water bottle.'],
      ['Smeer zonnebrand op je nek en je armen.', 'Put sunscreen on your neck and your arms.'],
    ],
    [['Gaat het? Je hoofd is helemaal rood.', 'Are you all right? Your face is all red.'], ['Ik ben duizelig. Ik ga even afkoelen in de schaduw.', 'I am dizzy. I am going to cool down in the shade.']],
  ),
  lesson(
    'coldwork',
    'Cold, ice and snow',
    [
      ['kou', 'de kou', 'the cold', '🥶'],
      ['vriezen', 'vriezen', 'to freeze ("het vriest": it is below zero)', '🌡️', 'hook'],
      ['sneeuw', 'de sneeuw', 'the snow', '❄️'],
      ['gladheid', 'de gladheid', 'the slippery roads (ice or snow on the ground)', '🧊', 'hook'],
      ['strooien', 'strooien', 'to grit (put salt on ice)', '🧂'],
      ['winterjas', 'de winterjas', 'the winter coat', '🧥'],
    ],
    [
      ['Het vriest vannacht. Morgen is het glad.', 'It will freeze tonight. Tomorrow it will be slippery.'],
      ['Ik strooi zout bij de ingang.', 'I am putting salt by the entrance.'],
      ['Draag een winterjas, een muts en handschoenen.', 'Wear a winter coat, a hat and gloves.'],
    ],
    [['Waarom loop je zo langzaam?', 'Why are you walking so slowly?'], ['Het is glad. Ik wil niet uitglijden.', 'It is slippery. I do not want to slip.']],
  ),
  lesson(
    'windrain',
    'Wind, rain and thunder',
    [
      ['waaien', 'waaien', 'to blow ("het waait": it is windy)', '💨', 'motion'],
      ['storm', 'de storm', 'the storm (very strong wind)', '🌪️'],
      ['bui', 'de bui', 'the shower (a short, heavy rain)', '☔'],
      ['bliksem', 'de bliksem', 'the lightning', '⚡'],
      ['schuilen', 'schuilen', 'to take shelter (wait in a safe place until it is over)', '🏠', 'hook'],
      ['wegwaaien', 'wegwaaien', 'to blow away', '🍃', 'motion'],
    ],
    [
      ['Het waait hard. Zet de borden goed vast.', 'It is very windy. Fix the boards well.'],
      ['Er komt een bui. We wachten even binnen.', 'A shower is coming. We will wait inside for a moment.'],
      ['Ik zie bliksem. We stoppen met werken.', 'I see lightning. We are stopping work.'],
    ],
    [['Werken we door met dit onweer?', 'Do we keep working in this thunderstorm?'], ['Nee. We schuilen in de bus tot het over is.', 'No. We will take shelter in the van until it is over.']],
  ),
  lesson(
    'weatheralert',
    'Weather warnings',
    [
      ['weerbericht', 'het weerbericht', 'the weather forecast', '📺'],
      ['weerapp', 'de weerapp', 'the weather app', '📱'],
      ['waarschuwing', 'de waarschuwing', 'the warning', '⚠️'],
      ['codeoranje', 'code oranje', 'code orange (a warning for dangerous weather)', '🟧', 'hook'],
      ['doorgaan', 'doorgaan', 'to go ahead (it still happens)', '✅', 'hook'],
      ['afgelast', 'afgelast', 'cancelled (it does not happen)', '❌', 'hook'],
    ],
    [
      ['Heb je het weerbericht gezien?', 'Have you seen the weather forecast?'],
      ['Morgen is er code oranje voor storm.', 'Tomorrow there is code orange for a storm.'],
      ['Ik kijk elke ochtend in de weerapp.', 'I check the weather app every morning.'],
    ],
    [['Gaat het werk morgen door?', 'Is work going ahead tomorrow?'], ['Nee, het is afgelast. Er komt een zware storm.', 'No, it has been cancelled. A heavy storm is coming.']],
  ),
]);

// ---- Animals: the farm and animal care (the owner's choice, 4 December 2026) ----
// The two own units of the new sector Dieren (src/content/sectors.ts `animals`, in the group "Zorg,
// kinderen en dieren"): livestock farming (feeding, mucking out, milking, hygiene between farm and
// outside) and animal care (kennels and cages, safe handling, a sick animal, the owner of a pet).
// In the path of a learner who chose Dieren they come in the sector slot; in every other course they
// are appended at the very end (workUnits below), so no existing course changes. Already words of
// other lessons, used here in a sentence or the chat only: "de laarzen", "het medicijn" and "ophalen". The drawings (placeholders for now): src/pictures/groupDieren.tsx.

const livestockUnit = unit('livestock', 'Working with livestock', 'Werken met vee', '🐄', '#7d6a2e', [
  lesson(
    'feeding',
    'Feeding the animals',
    [
      ['voer', 'het voer', 'the feed (food for animals)', '🌾'],
      ['voeren', 'voeren', 'to feed (animals)', '🥣'],
      ['drinkbak', 'de drinkbak', 'the drinking trough', '💧'],
      ['hooi', 'het hooi', 'the hay', '🌿'],
      ['stro', 'het stro', 'the straw', '🟨'],
      ['kalf', 'het kalf', 'the calf', '🐮'],
    ],
    [
      ['Geef de kalveren twee keer per dag melk.', 'Give the calves milk twice a day.'],
      ['Is de drinkbak leeg? Vul hem meteen.', 'Is the drinking trough empty? Fill it at once.'],
      ['Leg vers stro bij de kalveren.', 'Put fresh straw down for the calves.'],
    ],
    [['Heb je de kalveren al gevoerd?', 'Have you fed the calves yet?'], ['Ja, en ik heb de drinkbakken gecontroleerd.', 'Yes, and I checked the drinking troughs.']],
  ),
  lesson(
    'mucking',
    'Cleaning out the stable',
    [
      ['stal', 'de stal', 'the stable, the cowshed', '🏚️'],
      ['uitmesten', 'uitmesten', 'to muck out (clean the dung out of a stable)', '🧹'],
      ['mest', 'de mest', 'the dung, the manure', '💩'],
      ['mestkelder', 'de mestkelder', 'the manure pit (under the stable floor)', '🕳️'],
      ['trekker', 'de trekker', 'the tractor', '🚜'],
      ['ventilatie', 'de ventilatie', 'the ventilation (fresh air in and out)', '🌬️'],
    ],
    [
      ['Ik mest de stal elke ochtend uit.', 'I muck out the stable every morning.'],
      ['Ga nooit in de mestkelder.', 'Never go into the manure pit.'],
      ['Pas op, de trekker rijdt achteruit.', 'Watch out, the tractor is reversing.'],
    ],
    [['Waarom staan alle deuren open?', 'Why are all the doors open?'], ['We gaan de mest mixen. Dan komt er gevaarlijk gas vrij. Blijf buiten.', 'We are going to mix the manure. Then dangerous gas comes out. Stay outside.']],
  ),
  lesson(
    'milking',
    'Milking',
    [
      ['koe', 'de koe', 'the cow', '🐄'],
      ['melken', 'melken', 'to milk', '🥛'],
      ['melkrobot', 'de melkrobot', 'the milking robot', '🤖'],
      ['uier', 'de uier', 'the udder', '🍼'],
      ['melktank', 'de melktank', 'the milk tank', '🛢️'],
      ['oormerk', 'het oormerk', 'the ear tag (the number in the ear of an animal)', '🏷️'],
    ],
    [
      ['Ik melk de koeien om vijf uur.', 'I milk the cows at five o’clock.'],
      ['Kijk eerst naar het oormerk.', 'Look at the ear tag first.'],
      ['De melk van deze koe mag niet in de tank.', 'The milk of this cow may not go into the tank.'],
    ],
    [['Welke koe krijgt medicijnen?', 'Which cow is getting medicine?'], ['Nummer 312. Haar melk gaat niet in de melktank.', 'Number 312. Her milk does not go into the milk tank.']],
  ),
  lesson(
    'farmhygiene',
    'Clean in, clean out',
    [
      ['ontsmetten', 'ontsmetten', 'to disinfect', '🧴'],
      ['bedrijfskleding', 'de bedrijfskleding', 'the farm clothes (clothes that stay at work)', '👕'],
      ['varken', 'het varken', 'the pig', '🐖'],
      ['kip', 'de kip', 'the chicken', '🐔'],
      ['dierziekte', 'de dierziekte', 'the animal disease', '🦠', 'hook'],
      ['douchen', 'douchen', 'to shower', '🚿'],
    ],
    [
      ['Ik douche voor ik naar de varkens ga.', 'I shower before I go to the pigs.'],
      ['Trek eerst de bedrijfskleding aan.', 'Put on the farm clothes first.'],
      ['Ontsmet je laarzen bij de deur.', 'Disinfect your boots at the door.'],
    ],
    [['Mag mijn vriend even in de stal kijken?', 'May my friend have a quick look in the stable?'], ['Nee, dat mag niet. Zo komt er geen dierziekte binnen.', 'No, that is not allowed. That way no animal disease gets in.']],
  ),
]);

const animalcareUnit = unit('animalcare', 'Animal care', 'Dierverzorging', '🐕', '#a0612b', [
  lesson(
    'kennel',
    'Cages and kennels',
    [
      ['hond', 'de hond', 'the dog', '🐕'],
      ['kat', 'de kat', 'the cat', '🐈'],
      ['kooi', 'de kooi', 'the cage', '🐾'],
      ['voerbak', 'de voerbak', 'the food bowl', '🥣'],
      ['uitlaten', 'uitlaten', 'to walk (a dog)', '🦮'],
      ['riem', 'de riem', 'the lead, the leash', '🪢'],
    ],
    [
      ['Ik laat de honden om acht uur uit.', 'I walk the dogs at eight o’clock.'],
      ['Maak de kooi elke dag schoon.', 'Clean the cage every day.'],
      ['Doe de deur van de kooi goed dicht.', 'Close the cage door properly.'],
    ],
    [['Welke hond moet nog uit?', 'Which dog still has to go out?'], ['Max. Neem een korte riem, hij trekt hard.', 'Max. Take a short lead, he pulls hard.']],
  ),
  lesson(
    'animalsafe',
    'Safe with animals',
    [
      ['bijten', 'bijten', 'to bite', '🦷'],
      ['krabben', 'krabben', 'to scratch', '🐾'],
      ['muilkorf', 'de muilkorf', 'the muzzle', '😷'],
      ['grommen', 'grommen', 'to growl', '😠'],
      ['aaien', 'aaien', 'to stroke, to pet', '🤚'],
      ['trappen', 'trappen', 'to kick (an animal kicks)', '🐴'],
    ],
    [
      ['Ga niet achter het paard staan.', 'Do not stand behind the horse.'],
      ['Deze hond bijt. Doe eerst de muilkorf om.', 'This dog bites. Put the muzzle on first.'],
      ['Ik ben gebeten. Wat moet ik doen?', 'I have been bitten. What should I do?'],
    ],
    [['Mag ik de kat aaien?', 'May I stroke the cat?'], ['Liever niet. Ze is bang en krabt snel.', 'Better not. She is scared and scratches quickly.']],
  ),
  lesson(
    'sickanimal',
    'A sick animal',
    [
      ['dierenarts', 'de dierenarts', 'the vet', '🩺'],
      ['mank', 'mank', 'lame (walks badly)', '🦿'],
      ['eetlust', 'de eetlust', 'the appetite', '🍽️', 'hook'],
      ['lusteloos', 'lusteloos', 'listless (tired, no energy)', '😔', 'hook'],
      ['apartzetten', 'apart zetten', 'to put apart (away from the others)', '↔️'],
      ['gedrag', 'het gedrag', 'the behaviour', '👀', false],
    ],
    [
      ['Deze hond loopt mank.', 'This dog is limping.'],
      ['De kat eet niet. Moet de dierenarts komen?', 'The cat is not eating. Should the vet come?'],
      ['Zet het zieke dier apart.', 'Put the sick animal apart.'],
    ],
    [['Wat is er met Bello?', 'What is wrong with Bello?'], ['Hij eet niet en ligt de hele dag stil. Ik heb het opgeschreven.', 'He does not eat and lies still all day. I wrote it down.']],
  ),
  lesson(
    'petowner',
    'The owner and the pet',
    [
      ['eigenaar', 'de eigenaar', 'the owner', '🧑'],
      ['huisdier', 'het huisdier', 'the pet', '🐹'],
      ['vaccinatie', 'de vaccinatie', 'the vaccination', '💉'],
      ['chip', 'de chip', 'the microchip (under the skin of an animal)', '🔖'],
      ['borstelen', 'borstelen', 'to brush', '🪮'],
      ['vacht', 'de vacht', 'the coat, the fur (of an animal)', '🧶'],
    ],
    [
      ['U kunt Bello om vijf uur ophalen.', 'You can pick Bello up at five o’clock.'],
      ['Heeft uw hond alle vaccinaties?', 'Has your dog had all its vaccinations?'],
      ['Ik heb zijn vacht vandaag geborsteld.', 'I brushed his coat today.'],
    ],
    [['Hoe ging het met Luna?', 'How did it go with Luna?'], ['Goed. Ze heeft goed gegeten en veel gespeeld.', 'Fine. She ate well and played a lot.']],
  ),
]);

// ---- Hotel and recreation: the hotel, the campsite, the park, the festival (the owner's choice, 4 December 2026) ----
// The two own units of the new sector Hotel en recreatie (src/content/sectors.ts `recreation`, in the
// group "Winkel en horeca"): the hotel behind the scenes (the breakfast buffet, the linen room,
// knocking at a guest's room, lost property; cleaning a hotel room is in housekeepingUnit) and
// recreation (a campsite, an attraction, a festival, a lost child). In the path of a learner who
// chose this sector they come in the sector slot; in every other course they are appended at the
// very end (workUnits below), so no existing course changes. Already words of other lessons, used
// here in a sentence or the chat only: "de gast", "de receptie", "de kamer", "het laken", "de
// handdoek", "de gang", "de ingang", "de portofoon" and "de ouder". The drawings (placeholders for
// now): src/pictures/groupHotel.tsx.

const hotelUnit = unit('hotel', 'Working in a hotel', 'Werken in een hotel', '🏨', '#7a4d8a', [
  lesson(
    'buffet',
    'The breakfast buffet',
    [
      ['buffet', 'het buffet', 'the buffet (food on a table, guests take it themselves)', '🥐'],
      ['roerei', 'het roerei', 'the scrambled eggs', '🍳'],
      ['servet', 'het servet', 'the napkin', '🧻'],
      ['dekken', 'de tafel dekken', 'to lay the table', '🍽️'],
      ['koffiekan', 'de koffiekan', 'the coffee pot', '☕'],
      ['op', 'op', 'used up, finished (nothing left)', '🫙', 'hook'],
    ],
    [
      ['Het roerei is bijna op. Ik haal nieuw.', 'The scrambled eggs are almost finished. I will get new ones.'],
      ['Ik dek de tafels voor het ontbijt.', 'I lay the tables for breakfast.'],
      ['Het buffet sluit om half elf.', 'The buffet closes at half past ten.'],
    ],
    [['Is er nog koffie?', 'Is there any coffee left?'], ['Ja, ik breng meteen een nieuwe koffiekan.', 'Yes, I will bring a new coffee pot right away.']],
  ),
  lesson(
    'linen',
    'The linen room',
    [
      ['wasgoed', 'het wasgoed', 'the laundry (things to wash)', '🧺'],
      ['linnenkamer', 'de linnenkamer', 'the linen room (where sheets and towels are kept)', '🗄️'],
      ['vouwen', 'vouwen', 'to fold', '👕'],
      ['vlek', 'de vlek', 'the stain', '🟤'],
      ['wasmachine', 'de wasmachine', 'the washing machine', '🫧'],
      ['droger', 'de droger', 'the dryer', '🌀'],
    ],
    [
      ['Vouw de handdoeken zo, met de rand naar voren.', 'Fold the towels like this, with the edge to the front.'],
      ['Dit laken heeft een vlek. Ik leg het apart.', 'This sheet has a stain. I put it aside.'],
      ['De droger is klaar. Haal het wasgoed eruit.', 'The dryer has finished. Take the laundry out.'],
    ],
    [['Waarom leg je dat laken apart?', 'Why are you putting that sheet aside?'], ['Er zit een vlek in. Dat geven we niet aan een gast.', 'There is a stain on it. We do not give that to a guest.']],
  ),
  lesson(
    'knock',
    'Knock first',
    [
      ['aankloppen', 'aankloppen', 'to knock (on a door)', '✋'],
      ['nietstoren', 'niet storen', 'do not disturb (the sign on a door)', '🔕'],
      ['schoonmaakkar', 'de schoonmaakkar', 'the cleaning trolley', '🛒'],
      ['minibar', 'de minibar', 'the minibar (a small fridge in a hotel room)', '🧃'],
      ['sleutelkaart', 'de sleutelkaart', 'the key card', '💳'],
      ['later', 'later', 'later', '⏳', 'hook'],
    ],
    [
      ['Klop twee keer aan, en zeg wie je bent.', 'Knock twice, and say who you are.'],
      ['Hangt het bordje niet storen aan de deur? Ga dan niet naar binnen.', 'Is the do not disturb sign on the door? Then do not go in.'],
      ['Mijn sleutelkaart werkt niet op deze deur.', 'My key card does not work on this door.'],
    ],
    [['Kunt u mijn kamer later doen?', 'Can you do my room later?'], ['Natuurlijk. Hoe laat past het u?', 'Of course. What time suits you?']],
  ),
  lesson(
    'lostfound',
    'Found something? Hand it in',
    [
      ['gevonden', 'het gevonden voorwerp', 'the lost property (a thing someone found)', '🔎'],
      ['portemonnee', 'de portemonnee', 'the wallet, the purse', '👛'],
      ['afgeven', 'afgeven', 'to hand in, to hand over', '🤲'],
      ['oplader', 'de oplader', 'the charger (for a phone)', '🔌'],
      ['sieraad', 'het sieraad', 'the piece of jewellery', '💍'],
      ['zonnebril', 'de zonnebril', 'the sunglasses', '🕶️'],
    ],
    [
      ['Ik heb een portemonnee gevonden in kamer 108.', 'I found a wallet in room 108.'],
      ['Geef het af bij de receptie.', 'Hand it in at the reception.'],
      ['Schrijf op waar en wanneer je het vond.', 'Write down where and when you found it.'],
    ],
    [['Wat doe je met die oplader?', 'What are you doing with that charger?'], ['Die lag in kamer 12. Ik geef hem af bij de receptie.', 'It was in room 12. I am handing it in at the reception.']],
  ),
]);

const recreationUnit = unit('recreation', 'Campsite, park and events', 'Recreatie en evenementen', '🎡', '#2b7a8a', [
  lesson(
    'campsite',
    'At the campsite',
    [
      ['camping', 'de camping', 'the campsite', '⛺'],
      ['tent', 'de tent', 'the tent', '🏕️'],
      ['caravan', 'de caravan', 'the caravan', '🚐'],
      ['sanitairgebouw', 'het sanitairgebouw', 'the toilet and shower block', '🚻'],
      ['standplaats', 'de standplaats', 'the pitch (the place for a tent or caravan)', '🅿️'],
      ['bungalow', 'de bungalow', 'the holiday cottage', '🏡'],
    ],
    [
      ['Ik maak het sanitairgebouw drie keer per dag schoon.', 'I clean the toilet and shower block three times a day.'],
      ['Uw standplaats is nummer 45, bij het grasveld.', 'Your pitch is number 45, by the lawn.'],
      ['De bungalow moet om tien uur leeg zijn.', 'The cottage must be empty by ten o’clock.'],
    ],
    [['Waar kan ik mijn afval kwijt?', 'Where can I put my rubbish?'], ['Bij de ingang staan de containers. Ik loop even met u mee.', 'The bins are by the entrance. I will walk there with you.']],
  ),
  lesson(
    'themepark',
    'At the attraction',
    [
      ['attractie', 'de attractie', 'the ride (in a theme park)', '🎢'],
      ['wachtrij', 'de wachtrij', 'the queue', '🧍'],
      ['beugel', 'de beugel', 'the safety bar (on a ride)', '🔒'],
      ['meetlat', 'de meetlat', 'the height board (how tall you must be)', '📏'],
      ['draaimolen', 'de draaimolen', 'the merry-go-round', '🎠'],
      ['groot', 'groot genoeg', 'tall enough', '🧒', 'hook'],
    ],
    [
      ['Doe de beugel naar beneden, tot u een klik hoort.', 'Pull the safety bar down until you hear a click.'],
      ['Je bent nog te klein voor deze attractie. Sorry.', 'You are still too small for this ride. Sorry.'],
      ['Blijf zitten tot de attractie helemaal stilstaat.', 'Stay seated until the ride has stopped completely.'],
    ],
    [['Mag mijn zoon er toch in? Hij is bijna groot genoeg.', 'May my son go on it anyway? He is almost tall enough.'], ['Nee, sorry. Het is voor zijn veiligheid.', 'No, sorry. It is for his safety.']],
  ),
  lesson(
    'festival',
    'At a festival',
    [
      ['festival', 'het festival', 'the festival', '🎪'],
      ['podium', 'het podium', 'the stage', '🎤'],
      ['polsbandje', 'het polsbandje', 'the wristband (your ticket)', '🎟️'],
      ['afbouwen', 'afbouwen', 'to take down (a stage, a tent)', '🔧'],
      ['dranghek', 'het dranghek', 'the crowd barrier', '🚧'],
      ['menigte', 'de menigte', 'the crowd', '👥'],
    ],
    [
      ['Laat uw polsbandje even zien, alstublieft.', 'Please show your wristband.'],
      ['Na het festival bouwen we het podium af.', 'After the festival we take down the stage.'],
      ['Houd de nooduitgang altijd vrij.', 'Always keep the emergency exit clear.'],
    ],
    [['Ik ben mijn polsbandje kwijt. Mag ik toch naar binnen?', 'I have lost my wristband. May I come in anyway?'], ['Dat mag ik niet beslissen. Ga even naar de kassa bij de ingang.', 'I am not allowed to decide that. Please go to the ticket office at the entrance.']],
  ),
  lesson(
    'lostchild',
    'A child is lost',
    [
      ['verdwaald', 'verdwaald', 'lost (does not know the way)', '😢'],
      ['ontmoetingspunt', 'het ontmoetingspunt', 'the meeting point', '📍'],
      ['omroepen', 'omroepen', 'to announce (over the speakers)', '📢'],
      ['jas', 'de jas', 'the coat', '🧥'],
      ['pet', 'de pet', 'the cap', '🧢'],
      ['beschrijving', 'de beschrijving', 'the description (what someone looks like)', '📝', 'hook'],
    ],
    [
      ['Hoe heet je? Waar zijn je ouders?', 'What is your name? Where are your parents?'],
      ['Wat heeft hij aan? Een rode jas en een blauwe pet.', 'What is he wearing? A red coat and a blue cap.'],
      ['Kom maar mee naar het ontmoetingspunt.', 'Come with me to the meeting point.'],
    ],
    [['Ik zie mijn zoon niet meer!', 'I cannot see my son any more!'], ['Blijf rustig. Wat heeft hij aan? Ik meld het meteen.', 'Stay calm. What is he wearing? I will report it right away.']],
  ),
]);

// ---- At the customer's: heating and solar panels (the owner's request, 6 December 2026) ----
// The third own unit of the sector Techniek (src/content/sectors.ts `technical`): the installer at a
// customer's home: ringing the bell, covering the floor and leaving it clean, the central-heating
// boiler (water pressure, bleeding a radiator; the gas side is for the service engineer), solar
// panels and ventilation, and working on the roof (harness, anchor point, never alone, not in
// strong wind). In the path of a learner who chose Techniek it comes right after "Elektra,
// leidingen en metaal"; in every other course it is appended at the very end (workUnits below), so
// no existing course changes. Already words of other lessons, used here in a sentence, the chat or
// the tip only: "aanbellen", "de overschoen", "uitleggen", "de storing", "de monteur", "de
// leidinggevende", "het lampje" and "de ladder". The drawings (placeholders for now):
// src/pictures/groupHomeinstall.tsx.

const homeinstallUnit = unit('homeinstall', 'At the customer’s: heating and solar panels', 'Bij de klant: verwarming en zonnepanelen', '🏠', '#b5532a', [
  lesson(
    'housecall',
    'At the customer’s home',
    [
      ['deurbel', 'de deurbel', 'the doorbell', '🔔'],
      ['bedrijfspas', 'de bedrijfspas', 'the company ID card (with your name and photo)', '🪪'],
      ['afdekfolie', 'de afdekfolie', 'the protective sheet (plastic to cover the floor or the furniture)', '🧻'],
      ['tapijt', 'het tapijt', 'the carpet', '🟥'],
      ['meubels', 'de meubels', 'the furniture', '🛋️'],
      ['kruipruimte', 'de kruipruimte', 'the crawl space (the low space under the floor of a house)', '🕳️'],
    ],
    [
      ['Ik bel aan en laat mijn bedrijfspas zien.', 'I ring the bell and show my company ID card.'],
      ['Ik leg afdekfolie op het tapijt.', 'I put a protective sheet on the carpet.'],
      ['Mag ik de meubels even opzij zetten?', 'May I move the furniture aside for a moment?'],
    ],
    [['Wat gaat u doen?', 'What are you going to do?'], ['Eerst kijk ik in de kruipruimte. Daarna leg ik het uit.', 'First I look in the crawl space. Then I will explain it.']],
  ),
  lesson(
    'boiler',
    'The central-heating boiler',
    [
      ['cvketel', 'de cv-ketel', 'the central-heating boiler', '🔥'],
      ['radiator', 'de radiator', 'the radiator', '♨️'],
      ['waterdruk', 'de waterdruk', 'the water pressure (of the heating)', '⏲️'],
      ['ontluchten', 'ontluchten', 'to bleed (to let the air out of a radiator)', '💨'],
      ['thermostaat', 'de thermostaat', 'the thermostat (it sets how warm the house is)', '🌡️'],
      ['gasleiding', 'de gasleiding', 'the gas pipe', '🟨'],
    ],
    [
      ['De waterdruk is te laag. Ik vul de cv-ketel bij.', 'The water pressure is too low. I top up the boiler.'],
      ['Ik ontlucht eerst de radiatoren.', 'First I bleed the radiators.'],
      ['Aan de gasleiding werk ik niet.', 'I do not work on the gas pipe.'],
    ],
    [['Mijn cv-ketel geeft een storing. Kunt u hem openmaken?', 'My boiler shows a fault. Can you open it?'], ['Nee, dat doet de monteur. Ik bel hem nu.', 'No, the service engineer does that. I will call him now.']],
  ),
  lesson(
    'solar',
    'Solar panels and ventilation',
    [
      ['zonnepaneel', 'het zonnepaneel', 'the solar panel', '🔆'],
      ['omvormer', 'de omvormer', 'the inverter (it turns the power of the solar panels into power for the house)', '🔲'],
      ['zolder', 'de zolder', 'the attic (the room under the roof)', '🏚️'],
      ['ventilatiebox', 'de ventilatiebox', 'the ventilation unit (a box that moves fresh air through the house)', '🌀'],
      ['filter', 'het filter', 'the filter (it catches the dust in the air)', '🧽'],
      ['schaduw', 'de schaduw', 'the shade, the shadow', '🌥️'],
    ],
    [
      ['De omvormer hangt op zolder.', 'The inverter hangs in the attic.'],
      ['Het filter is vies. Ik zet er een nieuw in.', 'The filter is dirty. I am putting a new one in.'],
      ['Dit zonnepaneel ligt in de schaduw.', 'This solar panel is in the shade.'],
    ],
    [['Waarom brandt er een rood lampje op de omvormer?', 'Why is there a red light on the inverter?'], ['Er is een storing. Ik bel mijn baas.', 'There is a fault. I will call my boss.']],
  ),
  lesson(
    'roof',
    'Working on the roof',
    [
      ['dak', 'het dak', 'the roof', '🏠'],
      ['dakpan', 'de dakpan', 'the roof tile', '🧱'],
      ['dakgoot', 'de dakgoot', 'the gutter (it catches the rain at the edge of the roof)', '🌧️'],
      ['ankerpunt', 'het ankerpunt', 'the anchor point (you hook your safety line to it)', '⚓'],
      ['harnas', 'het harnas', 'the safety harness', '🦺'],
      ['wind', 'de wind', 'the wind', '🌬️'],
    ],
    [
      ['Haak je harnas vast aan het ankerpunt.', 'Hook your harness onto the anchor point.'],
      ['Er is te veel wind. Vandaag gaan we het dak niet op.', 'There is too much wind. Today we are not going on the roof.'],
      ['Loop niet op de dakpannen. Ze kunnen breken.', 'Do not walk on the roof tiles. They can break.'],
    ],
    [['Mag ik even alleen het dak op? Het duurt maar vijf minuten.', 'May I go on the roof alone? It only takes five minutes.'], ['Nee, je gaat nooit alleen het dak op. En doe eerst je harnas aan.', 'No, you never go onto the roof alone. And put your harness on first.']],
  ),
]);

// ---- Electric cars, the MOT and bikes (the owner's request, 6 December 2026) ----
// The third own unit of the sector Garage (src/content/sectors.ts `garage`): the electric car (high
// voltage: only an authorised, trained mechanic; never touch an orange cable), the MOT (de APK:
// passed or failed, the lights, the tread, the report), getting a car ready for the customer, and
// bikes and e-bikes (the battery off first, a damaged battery apart). In the path of a learner who
// chose Garage it comes right after "Banden, olie en remmen"; in every other course it is appended
// at the very end (workUnits below), so no existing course changes. Already words of other
// lessons, used here in a sentence, the chat or the tip only: "de elektrische auto", "oranje", "de
// kabel", "hoogspanning", "de monteur", "het profiel", "de band", "de werkorder", "stofzuigen",
// "de accu", "het gat" and "de olie" (u.travel has "de fiets"). The drawings
// (placeholders for now): src/pictures/groupEvbike.tsx.

const evbikeUnit = unit('evbike', 'Electric cars, the MOT and bikes', 'Elektrisch, APK en de fiets', '🚲', '#2f6e4f', [
  lesson(
    'evcar',
    'The electric car',
    [
      ['laadpaal', 'de laadpaal', 'the charging point (for an electric car)', '🔌'],
      ['laadkabel', 'de laadkabel', 'the charging cable', '🪢'],
      ['hybride', 'de hybride auto', 'the hybrid car (it has an engine and a big battery)', '🚙'],
      ['bevoegd', 'bevoegd', 'authorised (you have the training, and you may do it)', '🎓'],
      ['isolatiehandschoen', 'de isolatiehandschoenen', 'the insulating gloves (they protect against an electric shock)', '🧤'],
      ['waarschuwingsbord', 'het waarschuwingsbord', 'the warning sign', '🪧'],
    ],
    [
      ['Haal eerst de laadkabel uit de auto.', 'First take the charging cable out of the car.'],
      ['Alleen een bevoegde monteur werkt aan de hoogspanning.', 'Only an authorised mechanic works on the high voltage.'],
      ['Er staat een waarschuwingsbord op de auto. Niet aanraken!', 'There is a warning sign on the car. Do not touch!'],
    ],
    [['Kun jij deze oranje kabel losmaken?', 'Can you undo this orange cable?'], ['Nee, ik ben niet bevoegd. Dat mag alleen Mark.', 'No, I am not authorised. Only Mark may do that.']],
  ),
  lesson(
    'apk',
    'The MOT',
    [
      ['apk', 'de APK', 'the MOT (the official test that a car is safe on the road)', '📃'],
      ['keurmeester', 'de keurmeester', 'the inspector (he does the MOT test)', '🕵️'],
      ['goedgekeurd', 'goedgekeurd', 'passed (the car is OK)', '✅'],
      ['afgekeurd', 'afgekeurd', 'failed (the car is not OK)', '❌'],
      ['profielmeter', 'de profielmeter', 'the tread depth gauge (it measures the grooves in a tyre)', '📏'],
      ['knipperlicht', 'het knipperlicht', 'the indicator (the light that blinks when you turn)', '↔️'],
    ],
    [
      ['Deze auto moet morgen voor de APK.', 'This car is due for the MOT tomorrow.'],
      ['Het rechter knipperlicht doet het niet.', 'The right indicator does not work.'],
      ['Meet het profiel met de profielmeter.', 'Measure the tread with the tread depth gauge.'],
    ],
    [['Is de auto goedgekeurd?', 'Has the car passed?'], ['Nee, afgekeurd. Het profiel van de banden is te laag.', 'No, it failed. The tread of the tyres is too low.']],
  ),
  lesson(
    'carready',
    'Getting a car ready',
    [
      ['wasstraat', 'de wasstraat', 'the car wash', '🫧'],
      ['vloermat', 'de vloermat', 'the floor mat (in a car)', '🟫'],
      ['beschermhoes', 'de beschermhoes', 'the protective cover (for a seat or the steering wheel)', '🛡️'],
      ['ruit', 'de ruit', 'the window (the glass of a car)', '🪟'],
      ['sleutelkast', 'de sleutelkast', 'the key cabinet', '🔑'],
      ['kilometerstand', 'de kilometerstand', 'the mileage (how many kilometres the car has driven)', '🔢'],
    ],
    [
      ['Haal de vloermatten eruit en stofzuig de auto.', 'Take the floor mats out and vacuum the car.'],
      ['Maak de ruiten van binnen schoon.', 'Clean the windows on the inside.'],
      ['Schrijf de kilometerstand op de werkorder.', 'Write the mileage on the job card.'],
    ],
    [['Is de auto klaar? De klant komt om vier uur.', 'Is the car ready? The customer is coming at four.'], ['Bijna. Ik haal de beschermhoezen er nog af.', 'Almost. I am still taking off the protective covers.']],
  ),
  lesson(
    'ebike',
    'Bikes and e-bikes',
    [
      ['ebike', 'de e-bike', 'the e-bike (a bike with a motor and a battery)', '🚲'],
      ['ketting', 'de ketting', 'the chain (of a bike)', '⛓️'],
      ['binnenband', 'de binnenband', 'the inner tube (the rubber ring with air inside a tyre)', '🛟'],
      ['plakken', 'plakken', 'to patch (to close a hole in a tyre)', '🩹'],
      ['fietspomp', 'de fietspomp', 'the bike pump', '🎈'],
      ['bandenlichter', 'de bandenlichter', 'the tyre lever (to get a tyre off the rim)', '🥄'],
    ],
    [
      ['Haal de accu eraf voor je aan de e-bike werkt.', 'Take the battery off before you work on the e-bike.'],
      ['Er zit een gat in de binnenband. Ik plak hem.', 'There is a hole in the inner tube. I will patch it.'],
      ['De ketting is droog. Doe er een beetje olie op.', 'The chain is dry. Put a little oil on it.'],
    ],
    [['Kun je deze band plakken?', 'Can you patch this tyre?'], ['Ja. Eerst pomp ik hem op, dan zoek ik het gat.', 'Yes. First I pump it up, then I look for the hole.']],
  ),
]);

// ---- Goods in, baking and meat (the owner's request, 6 December 2026) ----
// The third own unit of the sector Voedingsindustrie (src/content/sectors.ts `food`): receiving goods
// (the refrigerated truck, the packing slip, sending a warm delivery back), the bakery (the dough, the
// dough mixer, the oven and oven gloves), meat machines (the chain-mail glove, the mincer, the meat
// saw; knife safety itself is in l.cutting and l.knives already, so this lesson is about the
// machines and the knife holder), and first in, first out with the two dates on a label. In the path
// of a learner who chose Voedingsindustrie it comes right after "De productielijn"; in every other
// course it is appended at the very end (workUnits below), so no existing course changes. Already
// words of other lessons, used here in a sentence, the chat or the tip only: "de temperatuur", "de
// koelcel", "het vlees", "het mes", "de datum", "de doos", "achteraan" and "heet". The drawings
// (placeholders for now): src/pictures/groupFoodintake.tsx.

const foodintakeUnit = unit('foodintake', 'Goods in, baking and meat', 'Ontvangst, bakken en vlees', '🥖', '#9c6b2f', [
  lesson(
    'goodsin',
    'Receiving goods',
    [
      ['ontvangst', 'de ontvangst', 'goods in (the place where deliveries come in and are checked)', '📥'],
      ['leverancier', 'de leverancier', 'the supplier (the company that sends the goods)', '🏢'],
      ['levering', 'de levering', 'the delivery (the goods that come in)', '📦'],
      ['pakbon', 'de pakbon', 'the packing slip (the paper that says what is in the delivery)', '🧾'],
      ['koelwagen', 'de koelwagen', 'the refrigerated truck (a truck that keeps the food cold)', '🚚'],
      ['terugsturen', 'terugsturen', 'to send back', '↩️'],
    ],
    [
      ['De koelwagen van de leverancier staat bij de ontvangst.', 'The supplier’s refrigerated truck is at goods in.'],
      ['Ik meet de temperatuur van de levering.', 'I measure the temperature of the delivery.'],
      ['Klopt de levering met de pakbon?', 'Does the delivery match the packing slip?'],
    ],
    [['De levering is te warm. Nemen we hem aan?', 'The delivery is too warm. Do we accept it?'], ['Nee, die sturen we terug.', 'No, we send it back.']],
  ),
  lesson(
    'dough',
    'Dough and the oven',
    [
      ['deeg', 'het deeg', 'the dough', '🫓'],
      ['kneedmachine', 'de kneedmachine', 'the dough mixer (a machine that kneads the dough)', '🌀'],
      ['rijzen', 'rijzen', 'to rise (the dough gets bigger)', '⏫'],
      ['oven', 'de oven', 'the oven', '🍞'],
      ['bakplaat', 'de bakplaat', 'the baking tray', '🍪'],
      ['ovenwanten', 'de ovenwanten', 'the oven gloves', '🧤'],
    ],
    [
      ['Het deeg moet een uur rijzen.', 'The dough must rise for an hour.'],
      ['Zet de kneedmachine uit voor je het deeg pakt.', 'Switch off the dough mixer before you take the dough.'],
      ['Pak de bakplaat met de ovenwanten.', 'Take the baking tray with the oven gloves.'],
    ],
    [['Kan ik deze bakplaat pakken?', 'Can I take this baking tray?'], ['Nee, die komt net uit de oven. Hij is heet.', 'No, it has just come out of the oven. It is hot.']],
  ),
  lesson(
    'meat',
    'Meat: chain mail and the mincer',
    [
      ['malienhandschoen', 'de maliënhandschoen', 'the chain-mail glove (a glove of steel rings that protects your hand from the knife)', '🛡️'],
      ['aanzetstaal', 'de aanzetstaal', 'the sharpening steel (a steel rod that keeps a knife sharp)', '🗡️'],
      ['messenhouder', 'de messenhouder', 'the knife holder (the fixed place for the knives)', '🔪'],
      ['vleeshaak', 'de vleeshaak', 'the meat hook', '🪝'],
      ['gehaktmolen', 'de gehaktmolen', 'the mincer (a machine that grinds meat)', '⚙️'],
      ['vleeszaag', 'de vleeszaag', 'the meat saw (a machine with a blade that cuts through meat and bone)', '🪚'],
    ],
    [
      ['Doe de maliënhandschoen aan je andere hand.', 'Put the chain-mail glove on your other hand.'],
      ['Hang het mes terug in de messenhouder.', 'Hang the knife back in the knife holder.'],
      ['Blijf met je handen weg van de vleeszaag.', 'Keep your hands away from the meat saw.'],
    ],
    [['Het vlees zit vast in de gehaktmolen.', 'The meat is stuck in the mincer.'], ['Zet hem eerst uit. Nooit met je hand erin!', 'Switch it off first. Never put your hand in!']],
  ),
  lesson(
    'fifo',
    'First in, first out',
    [
      ['fifo', 'FIFO', 'FIFO: first in, first out (what came in first, goes out first)', '🔄'],
      ['vooraan', 'vooraan', 'at the front', '🔜', 'hook'],
      ['opslag', 'de opslag', 'the storage (the place where the stock is kept)', '🏬'],
      ['geopend', 'geopend', 'opened', '📭'],
      ['tgt', 'te gebruiken tot', 'use by (after this date, do not use it any more)', '⛔'],
      ['tht', 'ten minste houdbaar tot', 'best before (until this date the quality is good)', '📆'],
    ],
    [
      ['Zet de nieuwe dozen achteraan en de oude vooraan.', 'Put the new boxes at the back and the old ones at the front.'],
      ['Deze zak is geopend. Schrijf de datum erop.', 'This bag has been opened. Write the date on it.'],
      ['In de opslag werken we met FIFO.', 'In the storage we work with FIFO.'],
    ],
    [['Welke doos pak ik eerst?', 'Which box do I take first?'], ['De oudste. Die staat vooraan.', 'The oldest. It is at the front.']],
  ),
]);

// ---- Stock, returns and the cold store (the owner's request, 6 December 2026) ----
// The third own unit of the sector Logistiek (src/content/sectors.ts `logistics`): returns (checking
// a returned product before it goes back into stock), counting stock (layers, pieces, a difference,
// counting again), the scanner and the system (an error message, an order, typing a code by hand,
// skipping an item), and the freezer and dangerous goods (the emergency button, ice, a leak: keep
// away and report). Order picking, the reach truck, the scanner itself and the thermal clothes are
// in "In het magazijn" already; the hazard symbols in "Veiligheid op het werk". In the path of a
// learner who chose Logistiek it comes right after "Vervoer en bezorging"; in every other course it
// is appended at the very end (workUnits below), so no existing course changes. Already words of
// other lessons, used here in a sentence, the chat or the tip only: "de voorraad", "de reden",
// "ontbreken", "de pallet", "de locatie", "de lijst", "de streepjescode", "kapot", "het vak", "het
// artikel", "de vriescel", "lekken" and "aanraken". The drawings (placeholders for now):
// src/pictures/groupStock.tsx.

const stockUnit = unit('stock', 'Stock, returns and the cold store', 'Voorraad, retouren en de koelcel', '📊', '#3c6e91', [
  lesson(
    'restock',
    'Returns',
    [
      ['retourbon', 'de retourbon', 'the returns slip (the paper in a returned parcel, with the reason)', '🧾'],
      ['ongeopend', 'ongeopend', 'unopened (still closed, as new)', '📦'],
      ['gebruikt', 'gebruikt', 'used (someone has used it)', '👟'],
      ['defect', 'defect', 'faulty (it does not work)', '🔧'],
      ['handleiding', 'de handleiding', 'the manual (the booklet that says how it works)', '📖'],
      ['verzegeling', 'de verzegeling', 'the seal (a sticker or tape that shows the box was never opened)', '🔒'],
    ],
    [
      ['Lees eerst de retourbon. Wat is de reden?', 'First read the returns slip. What is the reason?'],
      ['Deze doos is ongeopend. Hij kan terug op voorraad.', 'This box is unopened. It can go back into stock.'],
      ['De handleiding ontbreekt.', 'The manual is missing.'],
    ],
    [['Deze schoenen zijn gebruikt. Wat doe ik ermee?', 'These shoes have been used. What do I do with them?'], ['Niet terug op voorraad. Ik vraag het aan de teamleider.', 'Not back into stock. I will ask the team leader.']],
  ),
  lesson(
    'stockcount',
    'Counting stock',
    [
      ['inventarisatie', 'de inventarisatie', 'the stocktake (everybody counts all the stock)', '📋'],
      ['hertellen', 'hertellen', 'to count again', '🔁'],
      ['verschil', 'het verschil', 'the difference', '↔️'],
      ['stuk', 'het stuk', 'the piece (one item: “twaalf stuks” is twelve pieces)', '🧩'],
      ['laag', 'de laag', 'the layer (on a pallet: one level of boxes)', '🥞'],
      ['stapel', 'de stapel', 'the stack (things on top of each other)', '📚'],
    ],
    [
      ['Op de pallet staan vijf lagen van tien dozen.', 'On the pallet there are five layers of ten boxes.'],
      ['In elke doos zitten twaalf stuks.', 'There are twelve pieces in every box.'],
      ['Er is een verschil. Ik ga hertellen.', 'There is a difference. I am going to count again.'],
    ],
    [['Hoeveel dozen staan er op deze locatie?', 'How many boxes are there at this location?'], ['Veertig. Maar op de lijst staat vijftig.', 'Forty. But the list says fifty.']],
  ),
  lesson(
    'handscanner',
    'The scanner and the system',
    [
      ['ringscanner', 'de ringscanner', 'the ring scanner (a small scanner you wear on your finger)', '💍'],
      ['foutmelding', 'de foutmelding', 'the error message', '⚠️'],
      ['systeem', 'het systeem', 'the system (the computer program that knows all the stock)', '🖥️'],
      ['order', 'de order', 'the order (what one customer ordered)', '🗒️'],
      ['handmatig', 'handmatig', 'by hand (not with the scanner)', '✍️'],
      ['overslaan', 'overslaan', 'to skip (to leave out for now)', '⏭️'],
    ],
    [
      ['Mijn scanner geeft een foutmelding.', 'My scanner shows an error message.'],
      ['De streepjescode is kapot. Mag ik hem handmatig intypen?', 'The barcode is damaged. May I type it in by hand?'],
      ['Het systeem zegt dat het vak leeg is.', 'The system says that the slot is empty.'],
    ],
    [['Waarom staat jouw order nog open?', 'Why is your order still open?'], ['Ik heb een artikel overgeslagen. Het vak was leeg.', 'I skipped an item. The slot was empty.']],
  ),
  lesson(
    'freezer',
    'The freezer and dangerous goods',
    [
      ['noodknop', 'de noodknop', 'the emergency button (inside the cold store: you press it when you need help)', '🆘'],
      ['ijs', 'het ijs', 'the ice', '🧊'],
      ['muts', 'de muts', 'the hat (a warm hat)', '🧢'],
      ['gevaarlijkestoffen', 'de gevaarlijke stoffen', 'the dangerous goods (things that can burn, poison or hurt your skin)', '☣️'],
      ['veiligheidskast', 'de veiligheidskast', 'the safety cabinet (a strong cupboard for dangerous goods)', '🗄️'],
      ['geur', 'de geur', 'the smell', '👃'],
    ],
    [
      ['Weet je waar de noodknop in de vriescel zit?', 'Do you know where the emergency button in the freezer is?'],
      ['Pas op, er ligt ijs op de vloer.', 'Careful, there is ice on the floor.'],
      ['Er komt een vreemde geur uit deze doos.', 'A strange smell is coming out of this box.'],
    ],
    [['Er lekt een fles bij de gevaarlijke stoffen.', 'A bottle is leaking by the dangerous goods.'], ['Niet aanraken. Ik meld het meteen.', 'Don’t touch it. I will report it at once.']],
  ),
]);

// ---- Course order of everything in this file ----

const byId = (id: string) => coreUnits.find((u) => u.id === id)!;

export const workUnits: Unit[] = [
  // "Wat is er gebeurd?" and "Waarom? Een reden geven" (4 December 2026) first: the course puts them
  // right after "Samenwerken" (src/content/curriculum.ts), not after the units of this list. Telling
  // what happened and giving a reason are core tasks on the work floor (the owner's choice, 5
  // December 2026, after the didactics review); before, they came at the very end of the path.
  // Only their place changed: their ids, and so saved progress, are the same.
  pastUnit,
  reasonUnit,
  // Everyday Dutch for beginners (23 December 2026): yourself, shopping, and time and numbers.
  familyUnit,
  groceriesUnit,
  clockUnit,
  // Common words that were missing (24 December 2026).
  peoplebodyUnit,
  dayandtownUnit,
  applyUnit,
  { ...byId('u.contract'), lessons: [...byId('u.contract').lessons, ...contractMore] },
  // "Werken via een uitzendbureau" (23 November 2026, the owner's request): a basis unit right after
  // "Werk en contract", because most learners work through an agency (see "Temp agency work" above).
  uitzendUnit,
  byId('u.papers'),
  byId('u.pay'),
  { ...byId('u.house'), lessons: [...byId('u.house').lessons, ...houseMore] },
  socialUnit,
  // Sayings right after "Omgang met collega's": the later lessons each show one saying after it
  // (src/content/sayings.ts lessonSayings), so it comes before them.
  sayingsUnit,
  byId('u.rights'),
  { ...byId('u.leave'), lessons: [...byId('u.leave').lessons, ...leaveMore] },
  // "Ziekte" right after "Verlof": they were one unit until 5 November 2026 (see u.leave above).
  { ...byId('u.sick'), lessons: [...byId('u.sick').lessons, ...sickMore] },
  // The Entree lessons in existing units (l.mychoice, l.nextstep, l.email, l.budget, l.healthy)
  // come at the end of their unit.
  ...laterUnits.map((u) => (entreeMore[u.id] ? { ...u, lessons: [...u.lessons, ...entreeMore[u.id]] } : u)),
  ...sectorUnits,
  // After the sector units, so no existing course changes (see "In the shop" above).
  shopUnit,
  numbersUnit,
  // After "Rekenen", appended the same way (see "AI and smart apps" above).
  aiUnit,
  // The newest sector unit, at the very end (see "In the greenhouse" above).
  kasUnit,
  // Entree in the Taal track (30 October 2026): basis units appended after everything else, so
  // every existing course keeps its order (see "Entree in the Taal track" above).
  finishUnit,
  techUnit,
  garageUnit,
  stageUnit,
  societyUnit,
  onlineUnit,
  // The newest sector unit (5 November 2026), at the very end (see "Transport and delivery" above).
  deliveryUnit,
  // Bouw's second own unit (20 November 2026), at the very end (see "Tiles, plaster and paint" above).
  afbouwUnit,
  // Bouw's third own unit (20 November 2026), at the very end (see "Bricks, wood and fixing" above).
  ruwbouwUnit,
  // Productie's second own unit (21 November 2026), at the very end (see "Machines and tools" above).
  machinesUnit,
  // Techniek's second own unit (21 November 2026), at the very end (see "Electrics, pipes and metal" above).
  installUnit,
  // Productie's third own unit (21 November 2026), at the very end (see "Assembly" above).
  montageUnit,
  // Tuinbouw's and Garage's second own units (22 November 2026), at the very end (see "Growing,
  // sorting and the greenhouse" and "Tyres, oil and brakes" above).
  kweekUnit,
  carserviceUnit,
  // The own units of the new sectors Groen and Facilitair (23 November 2026), at the very end (see
  // "Mowing and pruning" and "Reception, post and meetings" above).
  mowingUnit,
  plantingUnit,
  frontdeskUnit,
  maintenanceUnit,
  // The own units of the new sectors Beveiliging, Voedingsindustrie, Afval en recycling and
  // Kinderopvang (23 November 2026), at the very end (see "Patrols and access" and the units after it above).
  guardingUnit,
  incidentsUnit,
  foodhygieneUnit,
  foodlineUnit,
  collectionUnit,
  recyclingUnit,
  toddlersUnit,
  daycareUnit,
  // The second own units of Schoonmaak, Horeca, Zorg and Winkel (23 November 2026), at the very end
  // (see "Toilets, hotel rooms and machines" and the units after it above).
  housekeepingUnit,
  cookingUnit,
  careworkUnit,
  shopfloorUnit,
  // "Veiligheid op het werk" (23 November 2026), a basis unit at the very end (see "Safety at work" above).
  safeworkUnit,
  // Productie's fourth own unit (23 November 2026), at the very end (see "Operator in the process industry" above).
  processUnit,
  // "Klanten helpen" (4 December 2026), a basis unit at the very end (see "Helping customers" above).
  customersUnit,
  // The own units of the new sector Dieren (4 December 2026), at the very end (see "Animals: the
  // farm and animal care" above).
  livestockUnit,
  animalcareUnit,
  // The own units of the new sector Hotel en recreatie (4 December 2026), at the very end (see
  // "Hotel and recreation" above).
  hotelUnit,
  recreationUnit,
  // The third own units of Techniek and Garage (6 December 2026), at the very end (see "At the
  // customer's: heating and solar panels" and "Electric cars, the MOT and bikes" above).
  homeinstallUnit,
  evbikeUnit,
  // The third own units of Voedingsindustrie and Logistiek (6 December 2026), at the very end (see
  // "Goods in, baking and meat" and "Stock, returns and the cold store" above).
  foodintakeUnit,
  stockUnit,
  // "Weer en werk" (19 December 2026), a basis unit at the very end (see "Weather and work" above).
  weatherUnit,
  // "Straks en morgen" (19 December 2026), a basis unit at the very end (see "Later and tomorrow" above).
  futureUnit,
  // "Op het land" (19 December 2026), the third own unit of Tuinbouw, at the very end (see "In the field" above).
  fieldUnit,
  // "Op de vrachtwagen" (19 December 2026), the fourth own unit of Logistiek, at the very end (see "On the lorry" above).
  truckUnit,
  // "Ouder en werk" (21 December 2026), a basis unit at the very end (see "Parent and work" above).
  parentUnit,
  // "Feestdagen en geloof" (21 December 2026), a basis unit at the very end (see "Holidays and faith" above).
  feastUnit,
  // "De klantmanager" (21 December 2026), a basis unit at the very end (see "Your caseworker" above).
  caseworkerUnit,
  // Daily life in the Netherlands (23 December 2026), five basis units at the very end.
  doctorUnit,
  findhomeUnit,
  digidUnit,
  safehomeUnit,
  alertUnit,
  // The basis units at four lessons (23 November 2026): their two new lessons at the end (basisFour above).
  // The eight new lessons of 26 November 2026 (topEight above): at the end of their unit too.
  // The four new lessons of 27 November 2026 (extraFour above): the same.
].map(withFour).map(withTopEight).map(withExtraFour);


/** This file's address (saved with the app for offline use, src/content/lessonTexts.ts). */
export const url: string = import.meta.url;
