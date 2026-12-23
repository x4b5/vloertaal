import { communicateUnit, feedbackUnit, teamworkUnit } from './cultureUnits';
import { workSkeleton } from './workSkeleton';
import { skeletonUnit, whenLessonTexts } from './lessonTexts';
import { soundsUnit } from './sounds';
import { addMixLessons, isMixLesson, mixLessonFor } from './review';
import type { ChatLine, Dialogue, Lesson, Sentence, Unit, Word } from './types';
import { rulesCourseUnits } from './rulesCourse';
import { countryOfUnit, crossBorder, learnerCountry } from './country';
import { beTaalCourse, beTaalLoaded, taalBeActive } from './taalBe';
import { allRegionUnits, regionTaalLessons } from './regio';
import type { Track } from '../lib/track';

/**
 * The course: Dutch for the work floor, explained in English.
 * Every id here is also a translation key in src/i18n/<lang>.ts.
 *
 * The units of ./work.ts come from its skeleton (names and ids): their words, sentences and chats
 * load right after the start (src/content/lessonTexts.ts), and the lists of all words, chats and
 * replies below are filled then.
 */
// The first two of work.ts's workUnits: "Wat is er gebeurd?" and "Waarom? Een reden geven" (below).
const [doUnit, toolsUnit, dataUnit, pastUnit, reasonUnit, ...workUnits] = workSkeleton.map(skeletonUnit);
export const units: Unit[] = [
  {
    id: 'u.firstday',
    title: 'First day at work',
    titleNl: 'Eerste werkdag',
    emoji: '👋',
    color: '#ff7a00',
    lessons: [
      {
        id: 'l.hello',
        title: 'Say hello',
        words: [
          { id: 'w.hallo', nl: 'hallo', en: 'hello', emoji: '👋' },
          { id: 'w.goedemorgen', nl: 'goedemorgen', en: 'good morning', emoji: '🌅' },
          { id: 'w.dankjewel', nl: 'dank je wel', en: 'thank you', emoji: '🙏' },
          { id: 'w.ja', nl: 'ja', en: 'yes', emoji: '✅' },
          { id: 'w.nee', nl: 'nee', en: 'no', emoji: '❌' },
          { id: 'w.totmorgen', nl: 'tot morgen', en: 'see you tomorrow', emoji: '👋📅' },
        ],
        sentences: [
          { id: 's.hello.1', nl: 'Hallo, ik ben nieuw.', en: 'Hello, I am new.' },
          { id: 's.hello.2', nl: 'Goedemorgen, ik ben Amina.', en: 'Good morning, I am Amina.' },
          { id: 's.hello.3', nl: 'Dank je wel, tot morgen!', en: 'Thank you, see you tomorrow!' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.hello.q', nl: 'Fijne avond!', en: 'Have a nice evening!' },
            reply: { id: 'c.hello.a', nl: 'Tot morgen!', en: 'See you tomorrow!' },
          },
        ],
      },
      {
        id: 'l.people',
        title: 'People at work',
        words: [
          { id: 'w.collega', nl: 'de collega', en: 'the colleague', emoji: '🧑‍🤝‍🧑' },
          { id: 'w.baas', nl: 'de baas', en: 'the boss', emoji: '👔' },
          { id: 'w.leidinggevende', nl: 'de leidinggevende', en: 'the supervisor', emoji: '📋' },
          { id: 'w.werk', nl: 'het werk', en: 'the work', emoji: '🛠️' },
          { id: 'w.naam', nl: 'de naam', en: 'the name', emoji: '🪪' },
          { id: 'w.nieuw', nl: 'nieuw', en: 'new', emoji: '🆕' },
        ],
        sentences: [
          { id: 's.people.1', nl: 'Mijn naam is Henk.', en: 'My name is Henk.' },
          { id: 's.people.2', nl: 'Wie is de baas?', en: 'Who is the boss?' },
          { id: 's.people.3', nl: 'Ik ben een nieuwe collega.', en: 'I am a new colleague.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.people.q', nl: 'Hoe heet je?', en: 'What is your name?' },
            reply: { id: 'c.people.a', nl: 'Ik heet Sara.', en: 'My name is Sara.' },
          },
        ],
      },
      {
        // "melden" (w.melden, l.gethelp: "to report") and "nieuw" (w.nieuw, l.people) are already
        // words of other lessons: here they come in the sentences and the chat ("me melden" is
        // "to check in" here). "de ingang" is the building's front (🏢), not a door: 🚪 is the
        // emergency exit's (w.nooduitgang), and two emoji side by side wrap on a choice card.
        id: 'l.arrive',
        title: 'Finding your way on day one',
        words: [
          { id: 'w.ingang', nl: 'de ingang', en: 'the entrance', emoji: '🏢' },
          { id: 'w.receptie', nl: 'de receptie', en: 'the reception (desk)', emoji: '💁' },
          { id: 'w.kantine', nl: 'de kantine', en: 'the canteen', emoji: '🥪' },
          { id: 'w.kleedkamer', nl: 'de kleedkamer', en: 'the changing room', emoji: '🧥' },
          { id: 'w.buddy', nl: 'de buddy', en: 'the buddy (a colleague who helps you at the start)', emoji: '🤗' },
          { id: 'w.vinden', nl: 'vinden', en: 'to find', emoji: '🗺️' },
        ],
        sentences: [
          { id: 's.arrive.1', nl: 'Bij wie moet ik me melden?', en: 'Who do I check in with?' },
          { id: 's.arrive.2', nl: 'Ik kan de kleedkamer niet vinden.', en: 'I cannot find the changing room.' },
          { id: 's.arrive.3', nl: 'Wie is mijn buddy vandaag?', en: 'Who is my buddy today?', alt: ['Wie is vandaag mijn buddy?'] },
        ],
        dialogues: [
          {
            prompt: { id: 'c.arrive.q', nl: 'Goedemorgen, waar komt u voor?', en: 'Good morning, what are you here for?' },
            reply: { id: 'c.arrive.a', nl: 'Ik ben nieuw. Ik begin vandaag.', en: 'I am new. I start today.' },
          },
        ],
      },
      // "Inwerken" (l.firstweeks, 26 November 2026, the owner's choice: eight new lessons in existing
      // units). The first weeks: the tour, the colleague who guides you, asking to be shown again, and
      // the trial period in plain words (the tip: "some contracts", which holds in Belgium too). Already
      // words of other lessons, used here in a sentence, the chat or the tip only: "laten zien" and
      // "opschrijven" (l.understood), "nog een keer" (l.understand), "de kantine" and "de buddy"
      // (l.arrive), "voordoen" (l.notyet), "inwerken" and "nadoen" (l.newcolleague) and "de proeftijd"
      // (l.contract). The tip is in cultureTipsBase.ts (c.firstweeks).
      {
        id: 'l.firstweeks',
        title: 'Your first weeks',
        words: [
          { id: 'w.rondleiding', nl: 'de rondleiding', en: 'the tour (someone shows you around the building)', emoji: '🚶' },
          { id: 'w.begeleider', nl: 'de begeleider', en: 'the guide (the colleague who helps you in your first weeks)', emoji: '🧑‍🏫' },
          { id: 'w.notitieboekje', nl: 'het notitieboekje', en: 'the notebook', emoji: '📒' },
          { id: 'w.meelopen', nl: 'meelopen', en: 'to go along with a colleague (and watch how they work)', emoji: '👣' },
          { id: 'w.onthouden', nl: 'onthouden', en: 'to remember', emoji: '🧠', picture: 'hook' },
          { id: 'w.zelfstandig', nl: 'zelfstandig', en: 'on your own (without help)', emoji: '🧍', picture: 'hook' },
        ],
        sentences: [
          { id: 's.firstweeks.1', nl: 'Wil je het nog een keer laten zien?', en: 'Will you show it once more?' },
          { id: 's.firstweeks.2', nl: 'Vandaag loop ik mee met Sara.', en: 'Today I am going along with Sara.', alt: ['Ik loop vandaag mee met Sara.'] },
          { id: 's.firstweeks.3', nl: 'Ik schrijf het op in mijn notitieboekje.', en: 'I write it down in my notebook.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.firstweeks.q', nl: 'Weet je alles nog van de rondleiding?', en: 'Do you remember everything from the tour?' },
            reply: { id: 'c.firstweeks.a', nl: 'Bijna alles. Waar was de kantine ook alweer?', en: 'Almost everything. Where was the canteen again?' },
          },
        ],
      },
    ],
  },
  {
    id: 'u.help',
    title: 'Asking for help',
    titleNl: 'Hulp vragen',
    emoji: '🙋',
    color: '#c8955b',
    lessons: [
      {
        id: 'l.understand',
        title: 'I don’t understand',
        words: [
          { id: 'w.begrijpniet', nl: 'ik begrijp het niet', en: 'I don’t understand', emoji: '🤷' },
          { id: 'w.nogeenkeer', nl: 'nog een keer', en: 'one more time', emoji: '🔁' },
          { id: 'w.langzaam', nl: 'langzaam', en: 'slowly', emoji: '🐢' },
          { id: 'w.helpen', nl: 'helpen', en: 'to help', emoji: '🤝' },
          { id: 'w.waar', nl: 'waar', en: 'where', emoji: '📍' },
          { id: 'w.wc', nl: 'de wc', en: 'the toilet', emoji: '🚻' },
        ],
        sentences: [
          { id: 's.understand.1', nl: 'Kunt u dat herhalen?', en: 'Can you repeat that?' },
          { id: 's.understand.2', nl: 'Kunt u langzamer praten?', en: 'Could you speak more slowly?' },
          { id: 's.understand.3', nl: 'Waar is de wc?', en: 'Where is the toilet?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.understand.q', nl: 'Begrijp je het?', en: 'Do you understand?' },
            reply: { id: 'c.understand.a', nl: 'Nee, nog een keer graag.', en: 'No, one more time please.' },
          },
        ],
      },
      // "How do I do this?", "May I ask something?" and "Where is it?" (l.howto, l.mayask, l.whereis,
      // 14 November 2026, the owner's request: the basis units grow to four lessons, one unit at a
      // time). Already words of earlier lessons, used here in a sentence or the chat only: "helpen"
      // and "de wc" (l.understand), "de kantine" and "vinden" (l.arrive).
      {
        id: 'l.howto',
        title: 'How do I do this?',
        words: [
          { id: 'w.hoe', nl: 'hoe', en: 'how', emoji: '❓', picture: false },
          { id: 'w.zo', nl: 'zo', en: 'like this, this way', emoji: '👆', picture: false },
          { id: 'w.moeilijk', nl: 'moeilijk', en: 'difficult', emoji: '😓', picture: 'hook' },
          { id: 'w.makkelijk', nl: 'makkelijk', en: 'easy', emoji: '😌', picture: 'hook' },
          { id: 'w.weten', nl: 'weten', en: 'to know', emoji: '💡', picture: false },
          { id: 'w.klopt', nl: 'dat klopt', en: 'that is right', emoji: '✅', picture: 'hook' },
        ],
        sentences: [
          { id: 's.howto.1', nl: 'Hoe moet dit?', en: 'How do I do this?' },
          { id: 's.howto.2', nl: 'Dit is moeilijk voor mij.', en: 'This is difficult for me.' },
          { id: 's.howto.3', nl: 'Doe ik het zo goed?', en: 'Am I doing it right like this?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.howto.q', nl: 'Weet je hoe dit moet?', en: 'Do you know how to do this?' },
            reply: { id: 'c.howto.a', nl: 'Nee, dat weet ik nog niet.', en: 'No, I do not know that yet.' },
          },
        ],
      },
      {
        id: 'l.mayask',
        title: 'May I ask something?',
        words: [
          { id: 'w.vragen', nl: 'vragen', en: 'to ask', emoji: '🙋' },
          { id: 'w.wie', nl: 'wie', en: 'who', emoji: '🧑' },
          { id: 'w.even', nl: 'even', en: 'for a moment', emoji: '⏱️', picture: false },
          { id: 'w.tijd', nl: 'de tijd', en: 'the time', emoji: '🕐' },
          { id: 'w.storen', nl: 'storen', en: 'to disturb (someone who is busy)', emoji: '✋' },
          { id: 'w.twijfelen', nl: 'twijfelen', en: 'to doubt (you are not sure)', emoji: '🤔', picture: 'hook' },
        ],
        sentences: [
          { id: 's.mayask.1', nl: 'Mag ik iets vragen?', en: 'May I ask something?' },
          { id: 's.mayask.2', nl: 'Sorry dat ik stoor.', en: 'Sorry to disturb you.' },
          { id: 's.mayask.3', nl: 'Wie kan mij helpen?', en: 'Who can help me?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.mayask.q', nl: 'Heb je een vraag?', en: 'Do you have a question?' },
            reply: { id: 'c.mayask.a', nl: 'Ja. Heb je even tijd?', en: 'Yes. Do you have a moment?' },
          },
        ],
      },
      {
        id: 'l.whereis',
        title: 'Where is it?',
        words: [
          { id: 'w.hier', nl: 'hier', en: 'here', emoji: '📌' },
          { id: 'w.daar', nl: 'daar', en: 'there', emoji: '👉' },
          { id: 'w.kwijt', nl: 'kwijt', en: 'lost (you cannot find it)', emoji: '🔍' },
          { id: 'w.uitgang', nl: 'de uitgang', en: 'the exit', emoji: '🚪' },
          { id: 'w.aanwijzen', nl: 'aanwijzen', en: 'to point at (show where it is)', emoji: '☝️' },
          { id: 'w.naast', nl: 'naast', en: 'next to', emoji: '↔️' },
        ],
        sentences: [
          { id: 's.whereis.1', nl: 'Ik ben de weg kwijt.', en: 'I have lost my way.' },
          { id: 's.whereis.2', nl: 'Waar is de uitgang?', en: 'Where is the exit?' },
          { id: 's.whereis.3', nl: 'De wc is daar, naast de kantine.', en: 'The toilet is there, next to the canteen.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.whereis.q', nl: 'Kun je het vinden?', en: 'Can you find it?' },
            reply: { id: 'c.whereis.a', nl: 'Nee. Kun je het aanwijzen?', en: 'No. Can you point at it?' },
          },
        ],
      },
    ],
  },
  // "Basis" (u.basis, 5 December 2026, the owner's choice after the didactics review): the small
  // words that every sentence of the course uses (ik, jij, wij, ze; ik ben, ik heb, ik moet, ik kan,
  // ik wil, ik mag; niet, geen, veel, meer dan) and the numbers 1 to 20 as words, in lessons of four
  // new words (not six: the start of the route was too full). Right after "Hulp vragen": the first
  // day and asking for help come first, then the building blocks, before the instructions, Safety,
  // the sector's own unit and "om zeven uur" in "Tijd en rooster". The verbs are taught as "ik"
  // forms (a fixed chunk a learner can use at once), so "mogen" (w.mogen, l.notyet) and "moeten"
  // (w.moeten, l.mustmay) keep their own lessons; "meer dan" next to "meer" (w.meer, l.order).
  // "dertien" and "zeventien" stay in l.counting (heard against dertig and zeventig). The sentences
  // and chats use only these words and words of "Eerste werkdag" and "Hulp vragen", with "uur" and
  // "oud" new (tests/newForms.test.ts). A number is its yellow label with the digits as strokes
  // (src/pictures/group35.tsx); the small words have no picture, "veel" a memory picture.
  // Belgium: the same Dutch (src/content/taalBe/inventory.ts).
  {
    id: 'u.basis',
    // "(Herhaal)": for many learners these words are easy, but repeating them is never wasted (the owner, 6 December 2026).
    title: '(Repeat) the basics',
    titleNl: '(Herhaal) de basis',
    emoji: '🧱',
    color: '#5b6abf',
    lessons: [
      {
        id: 'l.pronouns',
        title: 'I, you, we, they',
        words: [
          { id: 'w.ik', nl: 'ik', en: 'I', emoji: '🙋', picture: 'hook' },
          { id: 'w.jij', nl: 'jij', en: 'you (also: je)', emoji: '👉', picture: 'hook' },
          { id: 'w.wij', nl: 'wij', en: 'we (also: we)', emoji: '👥', picture: 'hook' },
          // "zij" as the form to learn, "ze" as the short one (the owner, 12 December 2026), as jij/je and wij/we.
          { id: 'w.ze', nl: 'zij', en: 'they (also: ze)', emoji: '👫', picture: 'hook' },
        ],
        sentences: [
          { id: 's.pronouns.1', nl: 'Ik ben Jada. Wie ben jij?', en: 'I am Jada. Who are you?' },
          { id: 's.pronouns.2', nl: 'Wij zijn collega’s.', en: 'We are colleagues.' },
          { id: 's.pronouns.3', nl: 'Zij helpen mij.', en: 'They help me.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.pronouns.q', nl: 'Zijn zij nieuw?', en: 'Are they new?' },
            reply: { id: 'c.pronouns.a', nl: 'Ja. Wij helpen ze.', en: 'Yes. We are helping them.' },
          },
        ],
      },
      {
        id: 'l.haveandbe',
        title: 'I am, I have',
        words: [
          { id: 'w.ikben', nl: 'ik ben', en: 'I am (from zijn: to be)', emoji: '🧍', picture: false },
          { id: 'w.ikheb', nl: 'ik heb', en: 'I have (from hebben: to have)', emoji: '🤲', picture: false },
          { id: 'w.niet', nl: 'niet', en: 'not', emoji: '🚫', picture: false },
          { id: 'w.geen', nl: 'geen', en: 'no, not a (before a thing: geen tijd = no time)', emoji: '0️⃣', picture: false },
        ],
        sentences: [
          { id: 's.haveandbe.1', nl: 'Ik heb geen tijd.', en: 'I have no time.' },
          { id: 's.haveandbe.2', nl: 'Ik ben niet de baas.', en: 'I am not the boss.' },
          { id: 's.haveandbe.3', nl: 'Ik ben nieuw. Ik heb nog geen buddy.', en: 'I am new. I do not have a buddy yet.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.haveandbe.q', nl: 'Heb je even tijd?', en: 'Do you have a moment?' },
            // A whole sentence (docs/taal-drie-regels-niveau1.md, rule A): was "Nee, sorry. Nu niet."
            // Translated 12 December 2026 (marked "nieuw, nalezen"); still to be recorded.
            reply: { id: 'c.haveandbe.a', nl: 'Nee, sorry. Ik heb nu geen tijd.', en: 'No, sorry. I have no time now.' },
          },
        ],
      },
      {
        id: 'l.onetofour',
        title: 'One to four',
        words: [
          { id: 'w.een', nl: 'één', en: 'one (1)', emoji: '1️⃣' },
          { id: 'w.twee', nl: 'twee', en: 'two (2)', emoji: '2️⃣' },
          { id: 'w.drie', nl: 'drie', en: 'three (3)', emoji: '3️⃣' },
          { id: 'w.vier', nl: 'vier', en: 'four (4)', emoji: '4️⃣' },
        ],
        sentences: [
          { id: 's.onetofour.1', nl: 'Ik heb twee collega’s.', en: 'I have two colleagues.' },
          { id: 's.onetofour.2', nl: 'Wij hebben één baas.', en: 'We have one boss.' },
          { id: 's.onetofour.3', nl: 'Eén, twee, drie, vier: dat klopt.', en: 'One, two, three, four: that is right.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.onetofour.q', nl: 'Zijn jullie met drie?', en: 'Are there three of you?' },
            reply: { id: 'c.onetofour.a', nl: 'Nee, wij zijn met vier.', en: 'No, there are four of us.' },
          },
        ],
      },
      {
        id: 'l.mustcan',
        title: 'I must, I can',
        words: [
          { id: 'w.ikmoet', nl: 'ik moet', en: 'I must, I have to (from moeten)', emoji: '❗', picture: 'hook' },
          { id: 'w.ikkan', nl: 'ik kan', en: 'I can (from kunnen)', emoji: '💪', picture: false },
          { id: 'w.ikwil', nl: 'ik wil', en: 'I want (from willen)', emoji: '🙏', picture: false },
          { id: 'w.ikmag', nl: 'ik mag', en: 'I may, I am allowed to (from mogen)', emoji: '🆗', picture: 'hook' },
        ],
        sentences: [
          { id: 's.mustcan.1', nl: 'Ik moet naar de wc.', en: 'I have to go to the toilet.' },
          { id: 's.mustcan.2', nl: 'Ik kan het niet vinden.', en: 'I cannot find it.' },
          { id: 's.mustcan.3', nl: 'Ik wil helpen. Mag dat?', en: 'I want to help. Is that allowed?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.mustcan.q', nl: 'Kun je mij helpen?', en: 'Can you help me?' },
            reply: { id: 'c.mustcan.a', nl: 'Ja, dat kan. Wat moet ik doen?', en: 'Yes, I can. What do I have to do?' },
          },
        ],
      },
      {
        id: 'l.fivetoeight',
        title: 'Five to eight',
        words: [
          { id: 'w.vijf', nl: 'vijf', en: 'five (5)', emoji: '5️⃣' },
          { id: 'w.zes', nl: 'zes', en: 'six (6)', emoji: '6️⃣' },
          { id: 'w.zeven', nl: 'zeven', en: 'seven (7)', emoji: '7️⃣' },
          { id: 'w.acht', nl: 'acht', en: 'eight (8)', emoji: '8️⃣' },
        ],
        sentences: [
          { id: 's.fivetoeight.1', nl: 'Ik begin om zeven uur.', en: 'I start at seven o’clock.' },
          { id: 's.fivetoeight.2', nl: 'Zes en twee is acht.', en: 'Six and two is eight.' },
          { id: 's.fivetoeight.3', nl: 'Nog vijf keer.', en: 'Five more times.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.fivetoeight.q', nl: 'Hoeveel collega’s zijn er vandaag?', en: 'How many colleagues are there today?' },
            // A whole sentence (docs/taal-drie-regels-niveau1.md, rule A): was "Acht: zeven collega’s en ik."
            // "Wij zijn met …" is the pattern of c.onetofour.a. Translated 12 December 2026; still to be recorded.
            reply: { id: 'c.fivetoeight.a', nl: 'Wij zijn met acht: zeven collega’s en ik.', en: 'There are eight of us: seven colleagues and me.' },
          },
        ],
      },
      {
        id: 'l.ninetotwelve',
        title: 'Nine to twelve',
        words: [
          { id: 'w.negen', nl: 'negen', en: 'nine (9)', emoji: '9️⃣' },
          { id: 'w.tien', nl: 'tien', en: 'ten (10)', emoji: '🔟' },
          { id: 'w.elf', nl: 'elf', en: 'eleven (11)', emoji: '1️⃣1️⃣' },
          { id: 'w.twaalf', nl: 'twaalf', en: 'twelve (12)', emoji: '1️⃣2️⃣' },
        ],
        sentences: [
          { id: 's.ninetotwelve.1', nl: 'Om twaalf uur ben ik hier.', en: 'At twelve o’clock I am here.', alt: ['Ik ben om twaalf uur hier.'] },
          { id: 's.ninetotwelve.2', nl: 'Elf of twaalf? Nog een keer graag.', en: 'Eleven or twelve? Once more, please.' },
          { id: 's.ninetotwelve.3', nl: 'Wij zijn met tien.', en: 'There are ten of us.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.ninetotwelve.q', nl: 'Begin je om tien uur?', en: 'Do you start at ten o’clock?' },
            // A whole sentence (docs/taal-drie-regels-niveau1.md, rule A): was "Nee, om negen uur."
            // "Ik begin om … uur" is s.fivetoeight.1. Translated 12 December 2026; still to be recorded.
            reply: { id: 'c.ninetotwelve.a', nl: 'Nee, ik begin om negen uur.', en: 'No, I start at nine o’clock.' },
          },
        ],
      },
      {
        id: 'l.fourteen',
        title: 'Fourteen to eighteen',
        words: [
          { id: 'w.veertien', nl: 'veertien', en: 'fourteen (14)', emoji: '1️⃣4️⃣' },
          { id: 'w.vijftien', nl: 'vijftien', en: 'fifteen (15)', emoji: '1️⃣5️⃣' },
          { id: 'w.zestien', nl: 'zestien', en: 'sixteen (16)', emoji: '1️⃣6️⃣' },
          { id: 'w.achttien', nl: 'achttien', en: 'eighteen (18)', emoji: '1️⃣8️⃣' },
        ],
        sentences: [
          { id: 's.fourteen.1', nl: 'Ik werk vijftien uur.', en: 'I work fifteen hours.' },
          { id: 's.fourteen.2', nl: 'Nee, niet zestien: veertien.', en: 'No, not sixteen: fourteen.' },
          { id: 's.fourteen.3', nl: 'Wij zijn met zestien collega’s.', en: 'We are sixteen colleagues.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.fourteen.q', nl: 'Hoe oud ben je?', en: 'How old are you?' },
            reply: { id: 'c.fourteen.a', nl: 'Ik ben achttien.', en: 'I am eighteen.' },
          },
        ],
      },
      {
        id: 'l.twenty',
        title: 'Twenty, many, more',
        words: [
          { id: 'w.negentien', nl: 'negentien', en: 'nineteen (19)', emoji: '1️⃣9️⃣' },
          { id: 'w.twintig', nl: 'twintig', en: 'twenty (20)', emoji: '2️⃣0️⃣' },
          { id: 'w.veel', nl: 'veel', en: 'a lot, many, much', emoji: '📦', picture: 'hook' },
          { id: 'w.meerdan', nl: 'meer dan', en: 'more than', emoji: '⚖️', picture: 'hook' },
        ],
        sentences: [
          { id: 's.twenty.1', nl: 'Twintig is meer dan tien.', en: 'Twenty is more than ten.' },
          { id: 's.twenty.2', nl: 'Ik heb veel vragen.', en: 'I have a lot of questions.' },
          { id: 's.twenty.3', nl: 'Ik ben negentien, niet twintig.', en: 'I am nineteen, not twenty.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.twenty.q', nl: 'Is het veel werk?', en: 'Is it a lot of work?' },
            reply: { id: 'c.twenty.a', nl: 'Ja, veel. Maar het is niet moeilijk.', en: 'Yes, a lot. But it is not difficult.' },
          },
        ],
      },
    ],
  },
  // Instructions (the plain verbs of an instruction, 14 November 2026): right after "Asking for help".
  doUnit,
  // Smart tools (translation apps, captions, keep learning): right after "Instructions".
  toolsUnit,
  {
    id: 'u.safety',
    title: 'Safety first',
    titleNl: 'Veiligheid',
    emoji: '🦺',
    color: '#ffc414',
    lessons: [
      {
        id: 'l.gear',
        title: 'Protective gear',
        words: [
          { id: 'w.helm', nl: 'de helm', en: 'the helmet', emoji: '⛑️' },
          { id: 'w.handschoenen', nl: 'de handschoenen', en: 'the gloves', emoji: '🧤' },
          { id: 'w.veiligheidsschoenen', nl: 'de veiligheidsschoenen', en: 'the safety shoes', emoji: '🥾' },
          { id: 'w.hesje', nl: 'het hesje', en: 'the safety vest', emoji: '🦺' },
          { id: 'w.bril', nl: 'de veiligheidsbril', en: 'the safety glasses', emoji: '🥽' },
          { id: 'w.dragen', nl: 'dragen', en: 'to wear', emoji: '👕' },
        ],
        sentences: [
          { id: 's.gear.1', nl: 'Draag altijd je helm.', en: 'Always wear your helmet.' },
          { id: 's.gear.2', nl: 'Waar zijn de handschoenen?', en: 'Where are the gloves?' },
          { id: 's.gear.3', nl: 'Ik draag mijn hesje.', en: 'I am wearing my safety vest.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.gear.q', nl: 'Heb je je helm?', en: 'Do you have your helmet?' },
            reply: { id: 'c.gear.a', nl: 'Ja, ik draag hem.', en: 'Yes, I am wearing it.' },
          },
        ],
      },
      {
        id: 'l.danger',
        title: 'Danger!',
        words: [
          { id: 'w.pasop', nl: 'pas op', en: 'watch out', emoji: '⚠️' },
          { id: 'w.stop', nl: 'stop', en: 'stop', emoji: '🛑' },
          { id: 'w.help', nl: 'help', en: 'help', emoji: '🆘' },
          { id: 'w.brand', nl: 'de brand', en: 'the fire', emoji: '🔥' },
          { id: 'w.nooduitgang', nl: 'de nooduitgang', en: 'the emergency exit', emoji: '🚪' },
          { id: 'w.ongeluk', nl: 'het ongeluk', en: 'the accident', emoji: '🚑' },
        ],
        sentences: [
          { id: 's.danger.1', nl: 'Pas op, de vloer is nat!', en: 'Watch out, the floor is wet!' },
          { id: 's.danger.2', nl: 'Waar is de nooduitgang?', en: 'Where is the emergency exit?' },
          { id: 's.danger.3', nl: 'Er is een ongeluk!', en: 'There is an accident!' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.danger.q', nl: 'Is er een ongeluk?', en: 'Is there an accident?' },
            reply: { id: 'c.danger.a', nl: 'Ja, bel 112!', en: 'Yes, call 112!' },
          },
        ],
      },
      {
        // "leren" (w.leren, l.mistakes) and "de heftruck" (w.heftruck, l.things) are already words
        // of other lessons: here they come in the sentences, the tip and its situation. No picture
        // for "proberen" (🤞 says "hope it goes well", the situation's wrong answer). No still
        // picture for "voordoen" (🧑‍🔧 reads as "mechanic"): since 5 November 2026 (the second
        // round of moving pictures) a moving one on its intro card only (`picture: 'motion'`): Henk
        // puts a box on his stack, then Jada does the same. "de uitleg" is the word of s.notyet.2.
        id: 'l.notyet',
        title: 'I have not learned this yet',
        words: [
          { id: 'w.nogniet', nl: 'nog niet', en: 'not yet', emoji: '⏳', picture: 'hook' },
          { id: 'w.mogen', nl: 'mogen', en: 'to be allowed to, may', emoji: '🆗', picture: 'hook' },
          { id: 'w.proberen', nl: 'proberen', en: 'to try', emoji: '🤞', picture: 'hook' },
          { id: 'w.voordoen', nl: 'voordoen', en: 'to show how (by doing it first)', emoji: '🧑‍🔧', picture: 'motion' },
          { id: 'w.gevaarlijk', nl: 'gevaarlijk', en: 'dangerous', emoji: '☠️' },
          { id: 'w.uitleg', nl: 'de uitleg', en: 'the explanation', emoji: '💬', picture: 'hook' },
        ],
        sentences: [
          { id: 's.notyet.1', nl: 'Dit heb ik nog niet geleerd.', en: 'I have not learned this yet.', alt: ['Ik heb dit nog niet geleerd.'] },
          { id: 's.notyet.2', nl: 'Ik heb nog geen uitleg gehad.', en: 'I have not had an explanation yet.' },
          { id: 's.notyet.3', nl: 'Mag ik dit al alleen doen?', en: 'Am I allowed to do this alone yet?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.notyet.q', nl: 'Probeer het maar, het is makkelijk.', en: 'Just try it, it is easy.' },
            reply: { id: 'c.notyet.a', nl: 'Kun je het eerst voordoen?', en: 'Can you show me how first?' },
          },
        ],
      },
      // "Veiligheid" at five lessons (5 December 2026, the owner's request: "Veiligheid mag nog wel
      // wat lessen hebben"). Lifting safely (l.lift), and warning and reporting what is unsafe
      // (l.nearmiss). At the end, so progress and a certificate already earned stay. Already words of
      // other lessons, used here in a sentence or the chat only: "tillen" (l.directions), "de doos"
      // (l.things), "zwaar" (l.road), "samen" (l.speakup), "pas op" (l.danger), "melden" (l.gethelp),
      // "bijna" (l.task) and "gewond" (l.accident). Its own words: "het ongeluk" (l.danger) comes
      // back in "het bijna-ongeluk".
      {
        id: 'l.lift',
        title: 'Lifting safely',
        words: [
          { id: 'w.knieen', nl: 'de knieën', en: 'the knees', emoji: '🦵' },
          { id: 'w.buigen', nl: 'buigen', en: 'to bend', emoji: '🙇' },
          { id: 'w.rechtop', nl: 'rechtop', en: 'upright (with your back straight)', emoji: '🧍' },
          { id: 'w.dichtbij', nl: 'dichtbij', en: 'close (near you)', emoji: '🤲' },
          { id: 'w.hulpmiddel', nl: 'het hulpmiddel', en: 'the aid (a trolley or a lift that does the heavy work)', emoji: '🛒' },
          { id: 'w.tegelijk', nl: 'tegelijk', en: 'at the same time', emoji: '👥' },
        ],
        sentences: [
          { id: 's.lift.1', nl: 'Buig door je knieën. Houd je rug recht.', en: 'Bend your knees. Keep your back straight.' },
          { id: 's.lift.2', nl: 'Houd de doos dicht bij je lichaam.', en: 'Keep the box close to your body.' },
          { id: 's.lift.3', nl: 'Deze doos is te zwaar. Wil je even helpen?', en: 'This box is too heavy. Will you help for a moment?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.lift.q', nl: 'Tillen we hem samen?', en: 'Shall we lift it together?' },
            reply: { id: 'c.lift.a', nl: 'Ja. Op drie tillen we tegelijk.', en: 'Yes. On three we lift at the same time.' },
          },
        ],
      },
      {
        id: 'l.nearmiss',
        title: 'Warn and report',
        words: [
          { id: 'w.onveilig', nl: 'onveilig', en: 'unsafe', emoji: '🚫', picture: 'hook' },
          { id: 'w.waarschuwen', nl: 'waarschuwen', en: 'to warn', emoji: '📢' },
          { id: 'w.bijnaongeluk', nl: 'het bijna-ongeluk', en: 'the near-accident (it almost went wrong, nobody was hurt)', emoji: '😮' },
          { id: 'w.snoer', nl: 'het snoer', en: 'the cord (the cable of a machine or a lamp)', emoji: '🔌' },
          { id: 'w.plas', nl: 'de plas', en: 'the puddle (water or oil on the floor)', emoji: '💧' },
          { id: 'w.omvallen', nl: 'omvallen', en: 'to fall over', emoji: '📦' },
        ],
        sentences: [
          { id: 's.nearmiss.1', nl: 'Pas op, er ligt een snoer op de grond.', en: 'Watch out, there is a cord on the floor.' },
          { id: 's.nearmiss.2', nl: 'Die stapel valt bijna om.', en: 'That stack is about to fall over.' },
          { id: 's.nearmiss.3', nl: 'Ik wil een bijna-ongeluk melden.', en: 'I want to report a near-accident.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.nearmiss.q', nl: 'Is er iemand gewond?', en: 'Is anyone hurt?' },
            reply: { id: 'c.nearmiss.a', nl: 'Nee, maar het ging bijna mis.', en: 'No, but it almost went wrong.' },
          },
        ],
      },
    ],
  },
  // "Veiligheid" was one topic of six lessons until 8 November 2026 (at most four per topic):
  // fire alarm and reporting an accident moved to "Als het misgaat" (u.emergency), straight after.
  // The lesson ids stay, so progress and the Belgian version (src/content/taalBe) carry over.
  {
    id: 'u.emergency',
    title: 'When something goes wrong',
    titleNl: 'Als het misgaat',
    emoji: '🚨',
    color: '#ffc414',
    lessons: [
      {
        // Fire alarm and evacuation (the owner's plan, phase 2, 4 November 2026): part of every
        // tour on the first day, and l.danger had no room for it. "de brand" and "de nooduitgang"
        // (l.danger) are already words of another lesson; "buiten" (l.smoking) comes in the chat.
        // No BHV’er here: Belgium has none (src/content/taalBe), so the lesson and its tip stay the
        // same in both countries. No still picture for "ontruimen": people leaving a building would look like the
        // emergency exit or the escape route. Since 5 November 2026 (the owner's trial of moving
        // pictures) it has a moving one on its intro card only (`picture: 'motion'`): two people go
        // out through the door to the flag; it is never in a picture choice, so it never stands
        // next to "de vluchtroute", "de verzamelplaats" or "de nooduitgang". "de trap" shares the
        // ladder's emoji (🪜), so the two drawings never stand side by side in a picture choice.
        id: 'l.alarm',
        title: 'Fire alarm and evacuation',
        words: [
          { id: 'w.alarm', nl: 'het alarm', en: 'the alarm', emoji: '🚨' },
          { id: 'w.ontruimen', nl: 'ontruimen', en: 'to evacuate (everyone leaves the building)', emoji: '🚶‍➡️', picture: 'motion' },
          { id: 'w.vluchtroute', nl: 'de vluchtroute', en: 'the escape route', emoji: '🏃‍➡️' },
          { id: 'w.trap', nl: 'de trap', en: 'the stairs', emoji: '🪜' },
          { id: 'w.verzamelplaats', nl: 'de verzamelplaats', en: 'the assembly point (where everyone meets outside)', emoji: '🚩' },
          { id: 'w.brandblusser', nl: 'de brandblusser', en: 'the fire extinguisher', emoji: '🧯' },
        ],
        sentences: [
          { id: 's.alarm.1', nl: 'Waar hangt de brandblusser?', en: 'Where is the fire extinguisher?' },
          { id: 's.alarm.2', nl: 'We moeten het gebouw ontruimen.', en: 'We must evacuate the building.' },
          { id: 's.alarm.3', nl: 'Neem de trap, niet de lift.', en: 'Take the stairs, not the lift.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.alarm.q', nl: 'Is iedereen buiten?', en: 'Is everyone outside?' },
            reply: { id: 'c.alarm.a', nl: 'Nee, mijn collega is er nog niet.', en: 'No, my colleague is not here yet.' },
          },
        ],
      },
      {
        // "vallen" (w.vallen, l.site) and "melden" (w.melden, l.gethelp) are already words of
        // other lessons: here they come in the sentences and the chat.
        id: 'l.accident',
        title: 'Report an accident',
        words: [
          { id: 'w.gewond', nl: 'gewond', en: 'hurt', emoji: '🩹' },
          { id: 'w.bloeden', nl: 'bloeden', en: 'to bleed', emoji: '🩸' },
          { id: 'w.ehbodoos', nl: 'de EHBO-doos', en: 'the first-aid kit', emoji: '🧰' },
          { id: 'w.bhver', nl: 'de BHV’er', en: 'the company emergency helper (first aid, fire, evacuation)', emoji: '🧑‍🚒' },
          { id: 'w.ziekenhuis', nl: 'het ziekenhuis', en: 'the hospital', emoji: '🏥' },
          { id: 'w.gebeuren', nl: 'gebeuren', en: 'to happen', emoji: '💥', picture: false },
        ],
        sentences: [
          { id: 's.accident.1', nl: 'Mijn collega is gevallen.', en: 'My colleague has fallen.' },
          { id: 's.accident.2', nl: 'Ik heb me gesneden.', en: 'I have cut myself.' },
          { id: 's.accident.3', nl: 'Ik wil een ongeluk melden.', en: 'I want to report an accident.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.accident.q', nl: 'Wat is er gebeurd?', en: 'What happened?' },
            reply: { id: 'c.accident.a', nl: 'Hij is gevallen. Hij bloedt.', en: 'He fell. He is bleeding.' },
          },
        ],
      },
      // "Als het misgaat" at four lessons (23 November 2026, the owner's request: the basis units to
      // four lessons). Small wounds and burns, and calling 112. Already words of other lessons, used
      // here in a sentence or the chat only: "de brandwond" (l.weld), "drukken" (l.onoff), "de
      // ambulance" (l.doctor), "de ingang" (l.arrive) and "reageren" (l.texting). No BHV’er (Belgium has none, see l.alarm): the
      // lessons and their tips are the same in both countries.
      {
        id: 'l.wound',
        title: 'Small wounds and burns',
        words: [
          { id: 'w.wond', nl: 'de wond', en: 'the wound', emoji: '❤️‍🩹' },
          { id: 'w.verband', nl: 'het verband', en: 'the bandage', emoji: '🧻' },
          { id: 'w.koelen', nl: 'koelen', en: 'to cool (with cold water)', emoji: '🚿' },
          { id: 'w.snee', nl: 'de snee', en: 'the cut (a small wound from a knife or something sharp)', emoji: '✂️' },
          { id: 'w.flauwvallen', nl: 'flauwvallen', en: 'to faint', emoji: '😵' },
          { id: 'w.oogdouche', nl: 'de oogdouche', en: 'the eye wash (water to rinse your eyes)', emoji: '💧' },
        ],
        sentences: [
          { id: 's.wound.1', nl: 'Koel de brandwond met water.', en: 'Cool the burn with water.' },
          { id: 's.wound.2', nl: 'Het is een kleine snee. Druk op de wond.', en: 'It is a small cut. Press on the wound.' },
          { id: 's.wound.3', nl: 'Waar is de oogdouche?', en: 'Where is the eye wash?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.wound.q', nl: 'Mijn collega valt bijna flauw.', en: 'My colleague is about to faint.' },
            reply: { id: 'c.wound.a', nl: 'Laat hem even gaan liggen. Ik haal hulp.', en: 'Let him lie down for a moment. I will get help.' },
          },
        ],
      },
      {
        id: 'l.callhelp',
        title: 'Calling 112',
        words: [
          { id: 'w.hulpdiensten', nl: 'de hulpdiensten', en: 'the emergency services (ambulance, fire brigade, police)', emoji: '🚑' },
          { id: 'w.straatnaam', nl: 'de straatnaam', en: 'the street name', emoji: '🪧' },
          { id: 'w.huisnummer', nl: 'het huisnummer', en: 'the house number', emoji: '🏡' },
          { id: 'w.aanspreekbaar', nl: 'aanspreekbaar', en: 'responsive (the person reacts when you talk to them)', emoji: '👂', picture: 'hook' },
          { id: 'w.opwachten', nl: 'opwachten', en: 'to wait for and meet (someone at the door)', emoji: '🧍' },
          { id: 'w.aandelijn', nl: 'aan de lijn blijven', en: 'to stay on the line (you do not hang up)', emoji: '☎️' },
        ],
        sentences: [
          { id: 's.callhelp.1', nl: 'Ik bel 112. Ik heb een ambulance nodig.', en: 'I am calling 112. I need an ambulance.' },
          { id: 's.callhelp.2', nl: 'Wat is de straatnaam en het huisnummer?', en: 'What is the street name and the house number?' },
          { id: 's.callhelp.3', nl: 'Ik wacht de ambulance op bij de ingang.', en: 'I will wait for the ambulance at the entrance.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.callhelp.q', nl: 'Is hij aanspreekbaar?', en: 'Does he respond when you talk to him?' },
            reply: { id: 'c.callhelp.a', nl: 'Nee. Hij reageert niet.', en: 'No. He does not respond.' },
          },
        ],
      },
    ],
  },
  {
    id: 'u.warehouse',
    title: 'In the warehouse',
    titleNl: 'In het magazijn',
    emoji: '📦',
    color: '#7e5428',
    lessons: [
      {
        id: 'l.things',
        title: 'Warehouse things',
        words: [
          { id: 'w.doos', nl: 'de doos', en: 'the box', emoji: '📦' },
          { id: 'w.pallet', nl: 'de pallet', en: 'the pallet', emoji: '🪵' },
          { id: 'w.heftruck', nl: 'de heftruck', en: 'the forklift', emoji: '🚜' },
          { id: 'w.kar', nl: 'de kar', en: 'the cart', emoji: '🛒' },
          { id: 'w.stelling', nl: 'de stelling', en: 'the shelving rack', emoji: '🗄️' },
          { id: 'w.scanner', nl: 'de scanner', en: 'the scanner', emoji: '📟' },
        ],
        sentences: [
          { id: 's.things.1', nl: 'Zet de doos op de pallet.', en: 'Put the box on the pallet.' },
          { id: 's.things.2', nl: 'Waar is de scanner?', en: 'Where is the scanner?' },
          { id: 's.things.3', nl: 'De heftruck komt eraan.', en: 'The forklift is coming.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.things.q', nl: 'Waar moet de doos heen?', en: 'Where does the box go?' },
            reply: { id: 'c.things.a', nl: 'De doos moet op de pallet.', en: 'The box goes on the pallet.' },
          },
        ],
      },
      {
        id: 'l.directions',
        title: 'Directions and actions',
        words: [
          { id: 'w.links', nl: 'links', en: 'left', emoji: '⬅️' },
          { id: 'w.rechts', nl: 'rechts', en: 'right', emoji: '➡️' },
          { id: 'w.boven', nl: 'boven', en: 'up, above', emoji: '⬆️' },
          { id: 'w.beneden', nl: 'beneden', en: 'down, below', emoji: '⬇️' },
          { id: 'w.tillen', nl: 'tillen', en: 'to lift', emoji: '🏋️' },
          { id: 'w.pakken', nl: 'pakken', en: 'to take', emoji: '✋' },
        ],
        sentences: [
          { id: 's.directions.1', nl: 'De doos staat links.', en: 'The box is on the left.' },
          { id: 's.directions.2', nl: 'Til met je benen.', en: 'Lift with your legs.' },
          { id: 's.directions.3', nl: 'Ga naar rechts.', en: 'Go to the right.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.directions.q', nl: 'Is het links of rechts?', en: 'Is it left or right?' },
            reply: { id: 'c.directions.a', nl: 'Het is rechts, bij de stelling.', en: 'It is on the right, by the rack.' },
          },
        ],
      },
      // "Collecting orders" and "Loading and unloading" (l.picking, l.loading, 14 November 2026, the
      // owner's request: the two units of Logistiek grow to four lessons as well). Already words of
      // other lessons, used here in a sentence or the chat only: "de bestelling" (l.service), "de
      // doos" and "de pallet" (l.things), "leeg" and "de deur".
      {
        id: 'l.picking',
        title: 'Collecting orders',
        words: [
          { id: 'w.artikel', nl: 'het artikel', en: 'the item (one product)', emoji: '🏷️' },
          { id: 'w.vak', nl: 'het vak', en: 'the slot (one place in the rack)', emoji: '🔲' },
          { id: 'w.sticker', nl: 'de sticker', en: 'the sticker, the label', emoji: '🔖' },
          { id: 'w.verzamelen', nl: 'verzamelen', en: 'to collect, to pick', emoji: '🧺' },
          { id: 'w.ontbreken', nl: 'ontbreken', en: 'to be missing (it is not there)', emoji: '❓' },
          { id: 'w.locatie', nl: 'de locatie', en: 'the location (the code of the place, like A-12)', emoji: '📍' },
        ],
        sentences: [
          { id: 's.picking.1', nl: 'Ik verzamel de artikelen voor deze bestelling.', en: 'I am collecting the items for this order.' },
          { id: 's.picking.2', nl: 'Dit artikel ontbreekt. Het vak is leeg.', en: 'This item is missing. The slot is empty.' },
          { id: 's.picking.3', nl: 'De sticker moet op de doos.', en: 'The sticker must go on the box.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.picking.q', nl: 'Welke locatie is het?', en: 'Which location is it?' },
            reply: { id: 'c.picking.a', nl: 'Het is gang drie, vak twaalf.', en: 'It is aisle three, slot twelve.' },
          },
        ],
      },
      {
        id: 'l.loading',
        title: 'Loading and unloading',
        words: [
          { id: 'w.vrachtwagen', nl: 'de vrachtwagen', en: 'the truck, the lorry', emoji: '🚛' },
          { id: 'w.chauffeur', nl: 'de chauffeur', en: 'the driver', emoji: '🧑‍✈️' },
          { id: 'w.lossen', nl: 'lossen', en: 'to unload (take things out of the truck)', emoji: '📤' },
          { id: 'w.pompwagen', nl: 'de pompwagen', en: 'the pallet truck (a hand cart that lifts a pallet)', emoji: '🛒' },
          { id: 'w.folie', nl: 'de folie', en: 'the wrap (thin plastic around a pallet)', emoji: '🎞️' },
          { id: 'w.vrachtbrief', nl: 'de vrachtbrief', en: 'the waybill (the paper that says what is in the truck)', emoji: '📄' },
        ],
        sentences: [
          { id: 's.loading.1', nl: 'De vrachtwagen staat bij deur vier.', en: 'The truck is at door four.' },
          { id: 's.loading.2', nl: 'We lossen eerst deze pallets.', en: 'We unload these pallets first.' },
          { id: 's.loading.3', nl: 'De chauffeur wacht op de vrachtbrief.', en: 'The driver is waiting for the waybill.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.loading.q', nl: 'Is deze pallet klaar?', en: 'Is this pallet ready?' },
            reply: { id: 'c.loading.a', nl: 'Nee, er moet nog folie om.', en: 'No, it still needs wrap around it.' },
          },
        ],
      },
      // "Orderpicken en de heftruck" (l.orderpick, 26 November 2026, the owner's choice: eight new
      // lessons in existing units): the fifth lesson of the unit. The pick list and the scanner, the
      // reach truck (only with training), walkways, and the cold store. Already words of other lessons,
      // used here in a sentence, the chat or the tip only: "de pallet", "de scanner" and "de heftruck"
      // (l.things), "het artikel" (l.picking), "het looppad" (l.shovel), "de thermokleding"
      // (l.coldroom), "de vriescel" (l.food), "de koelcel" (l.kitchen), "het heftruckcertificaat"
      // (l.certs) and "de opleiding" (l.cv). The tip is in cultureTipsBase.ts (c.orderpick); its facts
      // have a ⚖️ note there and a section in docs/juridische-check.md.
      {
        id: 'l.orderpick',
        title: 'Order picking and the reach truck',
        words: [
          { id: 'w.orderpicker', nl: 'de orderpicker', en: 'the order picker (the worker who collects the orders; also the small truck you stand on to pick up high)', emoji: '🙋' },
          { id: 'w.reachtruck', nl: 'de reachtruck', en: 'the reach truck (a forklift for very high racks; its forks reach forward)', emoji: '🏗️' },
          { id: 'w.picklijst', nl: 'de picklijst', en: 'the pick list (the list of items you must collect)', emoji: '📋' },
          { id: 'w.scannen', nl: 'scannen', en: 'to scan', emoji: '📲' },
          { id: 'w.voetganger', nl: 'de voetganger', en: 'the pedestrian (a person on foot)', emoji: '🚶' },
          { id: 'w.opwarmen', nl: 'opwarmen', en: 'to warm up (in a warm place, after working in the cold)', emoji: '♨️' },
        ],
        sentences: [
          { id: 's.orderpick.1', nl: 'Ik scan elk artikel van de picklijst.', en: 'I scan every item on the pick list.' },
          { id: 's.orderpick.2', nl: 'Voetgangers lopen op het looppad.', en: 'Pedestrians walk on the walkway.' },
          { id: 's.orderpick.3', nl: 'In de vriescel draag ik thermokleding.', en: 'In the freezer I wear thermal clothing.', alt: ['Ik draag thermokleding in de vriescel.'] },
        ],
        dialogues: [
          {
            prompt: { id: 'c.orderpick.q', nl: 'Kun jij even met de reachtruck rijden?', en: 'Can you drive the reach truck for a moment?' },
            reply: { id: 'c.orderpick.a', nl: 'Nee, dat mag ik niet. Ik heb er geen opleiding voor.', en: 'No, I am not allowed to. I have no training for it.' },
          },
        ],
      },
    ],
  },
  // Numbers and details (your name spelled, phone number, days and dates): right before "Time and
  // schedule", which needs them. On All topics it sits under Starten (src/content/themes.ts).
  dataUnit,
  {
    id: 'u.time',
    title: 'Time and schedule',
    titleNl: 'Tijd en rooster',
    emoji: '⏰',
    color: '#c2412d',
    lessons: [
      {
        id: 'l.shift',
        title: 'My shift',
        words: [
          { id: 'w.dienst', nl: 'de dienst', en: 'the shift', emoji: '🗓️' },
          { id: 'w.pauze', nl: 'de pauze', en: 'the break', emoji: '☕' },
          { id: 'w.beginnen', nl: 'beginnen', en: 'to start', emoji: '▶️' },
          { id: 'w.klaar', nl: 'klaar', en: 'finished', emoji: '🏁' },
          { id: 'w.telaat', nl: 'te laat', en: 'late', emoji: '⏳' },
          { id: 'w.morgen', nl: 'morgen', en: 'tomorrow', emoji: '📅' },
        ],
        sentences: [
          { id: 's.shift.1', nl: 'Mijn dienst begint om zeven uur.', en: 'My shift starts at seven o’clock.' },
          { id: 's.shift.2', nl: 'Wanneer is de pauze?', en: 'When is the break?' },
          { id: 's.shift.3', nl: 'Sorry, ik ben te laat.', en: 'Sorry, I am late.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.shift.q', nl: 'Wanneer begint je dienst?', en: 'When does your shift start?' },
            reply: { id: 'c.shift.a', nl: 'Mijn dienst begint morgen om zeven uur.', en: 'My shift starts tomorrow at seven o’clock.' },
          },
        ],
      },
      {
        id: 'l.sick',
        title: 'Calling in sick',
        words: [
          { id: 'w.ziek', nl: 'ziek', en: 'sick', emoji: '🤒' },
          { id: 'w.bellen', nl: 'bellen', en: 'to call (phone)', emoji: '📞' },
          { id: 'w.dokter', nl: 'de dokter', en: 'the doctor', emoji: '🩺' },
          { id: 'w.pijn', nl: 'de pijn', en: 'the pain', emoji: '🤕' },
          { id: 'w.vandaag', nl: 'vandaag', en: 'today', emoji: '📆' },
          { id: 'w.beter', nl: 'beter', en: 'better', emoji: '💪' },
        ],
        sentences: [
          { id: 's.sick.1', nl: 'Ik ben vandaag ziek.', en: 'I am sick today.' },
          { id: 's.sick.2', nl: 'Ik heb pijn in mijn rug.', en: 'I have pain in my back.' },
          { id: 's.sick.3', nl: 'Ik bel de dokter.', en: 'I am calling the doctor.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.sick.q', nl: 'Ben je ziek?', en: 'Are you sick?' },
            reply: { id: 'c.sick.a', nl: 'Ja, ik blijf vandaag thuis.', en: 'Yes, I am staying home today.' },
          },
        ],
      },
      // "Tijd en rooster" at four lessons (23 November 2026, the owner's request: the basis units to
      // four lessons). The roster and its changes, and hours and breaks. Already words of other
      // lessons, used here in a sentence or the chat only: "het rooster" (l.clock), "ruilen"
      // (l.texting), "zaterdag" (l.agree) and "de dokter" (l.sick). The break rules of the law are in
      // c.health (unit Regels en rechten): the tip here is about writing down your hours.
      {
        id: 'l.roster',
        title: 'Your roster',
        words: [
          { id: 'w.weekrooster', nl: 'het weekrooster', en: 'the weekly roster (who works when this week)', emoji: '📅' },
          { id: 'w.roosterapp', nl: 'de rooster-app', en: 'the roster app (your shifts on your phone)', emoji: '📲' },
          { id: 'w.beschikbaar', nl: 'beschikbaar', en: 'available (you can work then)', emoji: '🙆', picture: 'hook' },
          { id: 'w.wijziging', nl: 'de wijziging', en: 'the change', emoji: '🔀', picture: 'hook' },
          { id: 'w.invallen', nl: 'invallen', en: 'to fill in (work for someone who is away)', emoji: '🔄' },
          { id: 'w.vrijedag', nl: 'de vrije dag', en: 'the day off', emoji: '🛋️' },
        ],
        sentences: [
          { id: 's.roster.1', nl: 'Het nieuwe rooster staat in de app.', en: 'The new roster is in the app.' },
          { id: 's.roster.2', nl: 'Ben je zaterdag beschikbaar?', en: 'Are you available on Saturday?' },
          { id: 's.roster.3', nl: 'Kun je morgen voor Sara invallen?', en: 'Can you fill in for Sara tomorrow?' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.roster.q', nl: 'Er is een wijziging in je rooster.', en: 'There is a change in your roster.' },
            reply: { id: 'c.roster.a', nl: 'Oké. Welke dag moet ik werken?', en: 'OK. Which day must I work?' },
          },
        ],
      },
      {
        id: 'l.breaks',
        title: 'Hours and breaks',
        words: [
          { id: 'w.lunchpauze', nl: 'de lunchpauze', en: 'the lunch break', emoji: '🥪' },
          { id: 'w.rusttijd', nl: 'de rusttijd', en: 'the rest time (time off between two shifts)', emoji: '🛌', picture: 'hook' },
          { id: 'w.werkdag', nl: 'de werkdag', en: 'the working day', emoji: '🌇', picture: 'hook' },
          { id: 'w.urenlijst', nl: 'de urenlijst', en: 'the list of hours (where you write the hours you worked)', emoji: '📝' },
          { id: 'w.eerderweg', nl: 'eerder weg', en: 'to leave early', emoji: '🏃' },
          { id: 'w.achterelkaar', nl: 'achter elkaar', en: 'in a row (one after the other)', emoji: '⛓️', picture: 'hook' },
        ],
        sentences: [
          { id: 's.breaks.1', nl: 'Ik schrijf mijn uren op de urenlijst.', en: 'I write my hours on the list of hours.' },
          { id: 's.breaks.2', nl: 'Mag ik vandaag een uur eerder weg?', en: 'May I leave an hour early today?' },
          { id: 's.breaks.3', nl: 'Ik heb zes dagen achter elkaar gewerkt.', en: 'I have worked six days in a row.' },
        ],
        dialogues: [
          {
            prompt: { id: 'c.breaks.q', nl: 'Wanneer is je lunchpauze?', en: 'When is your lunch break?' },
            reply: { id: 'c.breaks.a', nl: 'Mijn lunchpauze is om twaalf uur. Ik heb een half uur.', en: 'My lunch break is at twelve o’clock. I have half an hour.' },
          },
        ],
      },
    ],
  },
  // Dutch sounds (word pairs: man – maan, pak – bak): after "Time and roster", so Safety and the
  // learner's own sector stay early. On All topics it sits under Starten (src/content/themes.ts).
  soundsUnit,
  teamworkUnit,
  // "Wat is er gebeurd?" (u.past: the past tense, "heb … gedaan") and "Waarom? Een reden geven"
  // (u.reason: want, omdat) right after "Samenwerken" since 5 December 2026 (the owner's choice
  // after the didactics review): telling what happened and giving a reason are core tasks on the
  // work floor, and at the very end of the path most learners never got there. Their ids are
  // the same, so saved progress keeps working.
  pastUnit,
  reasonUnit,
  // "Goed communiceren" and "Feedback en overleg" (5 November 2026): right after "Samenwerken",
  // on All topics and on the path: teamwork, communicate, feedback.
  communicateUnit,
  feedbackUnit,
  ...workUnits,
];

/** Emergency lines that are only in the phrasebook, not practised in a lesson. */
export const phrasebookExtras: Sentence[] = [
  { id: 'p.call112', nl: 'Bel 112!', en: 'Call 112!' },
  { id: 'p.hurt', nl: 'Ik ben gewond.', en: 'I am hurt.' },
];

/** Ids of the phrases shown on the always-available "Emergency phrases" page. */
export const phrasebookIds = [
  'w.help',
  'w.pasop',
  's.danger.3',
  'p.call112',
  'p.hurt',
  's.danger.2',
  'w.begrijpniet',
  's.understand.1',
  's.understand.2',
  's.sick.1',
  's.understand.3',
];

// Every unit ends with a "Mixed review" lesson of earlier items (src/content/review.ts).
addMixLessons(units);

/* ---- The course per country (docs/taal-belgie.md) ---- */

let beCourse: Unit[] | null = null;
/**
 * The Belgian language course (src/content/taalBe): the Dutch one with the Belgian units and lines.
 * Until the Belgian lessons' own file is here (src/content/taalBe loadBeTaal), the Dutch one.
 */
export function beTaalUnits(): Unit[] {
  if (!beTaalLoaded()) return units;
  return (beCourse ??= beTaalCourse(units));
}

/**
 * The language course of the learner's country: the Belgian one in Belgium (while it is switched
 * on, src/content/taalBe/live.ts), the Dutch one (`units`) otherwise. A unit or lesson that is the
 * same in both is the same object.
 */
export function taalCourseUnits(): Unit[] {
  if (!taalBeActive()) return units;
  const be = beTaalUnits();
  if (!crossBorder()) return be;
  // Lives in one country, works in the other: each unit from its own country (same order in both).
  return (mixedCourses[learnerCountry()] ??= units.map((u, i) => (countryOfUnit(u.id) === 'be' ? be[i] : u)));
}
const mixedCourses: { nl?: Unit[]; be?: Unit[] } = {};

/** Both countries' language units, each once: the course that plays now first (lookups by id). */
export function allCountriesTaalUnits(): Unit[] {
  const here = taalCourseUnits();
  const seen = new Set(here);
  return [...here, ...[...units, ...beTaalUnits()].filter((u) => !seen.has(u) && (seen.add(u), true))];
}

/** The lessons of the Belgian course that the Dutch one does not have (Belgian or changed lessons). */
export function beOnlyTaalLessons(): Lesson[] {
  const nl = new Set(allLessonsOf(units));
  return allLessonsOf(beTaalUnits()).filter((l) => !nl.has(l));
}
function allLessonsOf(list: Unit[]): Lesson[] {
  return list.flatMap((u) => u.lessons);
}

export const allLessons: Lesson[] = units.flatMap((u) => u.lessons);
/** The lessons that teach new items; mixed reviews only repeat them. */
export const teachingLessons: Lesson[] = allLessons.filter((l) => !isMixLesson(l));
/** Every word of the course: filled when the lesson texts are here (src/content/lessonTexts.ts). */
export const allWords: Word[] = [];
/** Every chat of the course (filled with the lesson texts, as allWords). */
export const allDialogues: Dialogue[] = [];
/** Every learner reply; wrong options in a chat exercise come from here (filled as allWords). */
export const allReplies: ChatLine[] = [];
whenLessonTexts(() => {
  allWords.push(...teachingLessons.flatMap((l) => l.words));
  allDialogues.push(...teachingLessons.flatMap((l) => l.dialogues ?? []));
  allReplies.push(...allDialogues.map((d) => d.reply));
});

/**
 * Words learned: every distinct word of the lessons the learner has finished (each finished
 * lesson showed and practised all its words). Counted from progress, so nothing new is stored.
 */
export function learnedWords(completed: Record<string, unknown>): Set<string> {
  // A region's lessons (src/content/regio) teach words too.
  // The course of the learner's country (a Belgian lesson of the other course counts too).
  const here = taalCourseUnits().flatMap((u) => u.lessons);
  const ids = new Set(here.map((l) => l.id));
  const other = allCountriesTaalUnits().flatMap((u) => u.lessons).filter((l) => !ids.has(l.id));
  return new Set([...here, ...other, ...regionTaalLessons()].filter((l) => completed[l.id]).flatMap((l) => l.words.map((w) => w.id)));
}

/**
 * A lesson and its unit. With a track, only in that track's course; without one in either course
 * (the Dutch course first): ids never clash, so a Dutch-course id finds what it always found.
 */
export function findLesson(id: string, track?: Track): { unit: Unit; lesson: Lesson } | undefined {
  // A region's units (src/content/regio) are found too: their ids never clash either ("rg.").
  // The language course of the learner's country first, then the other country's (a Belgian lesson).
  const where = [...(track === 'taal' ? allCountriesTaalUnits() : track === 'regels' ? rulesCourseUnits() : [...allCountriesTaalUnits(), ...rulesCourseUnits()]), ...allRegionUnits(track)];
  for (const unit of where) {
    const lesson = unit.lessons.find((l) => l.id === id);
    if (lesson) return { unit, lesson };
  }
  return undefined;
}

/**
 * A lesson as the learner plays it: a mixed review only brings items of lessons they finished
 * (see mixLessonFor), and on another day other words of the unit; every other lesson is as
 * written. `turn`: the day (dayNumber in lib/spaced.ts), 0 without it.
 */
export function playLesson(id: string, completed: Record<string, unknown>, turn = 0): { unit: Unit; lesson: Lesson } | undefined {
  const found = findLesson(id);
  if (!found || !isMixLesson(found.lesson)) return found;
  // (The course that plays now, or the Belgian one for a Belgian unit that is not in it.)
  const here = taalCourseUnits();
  const course = here.includes(found.unit) || units.includes(found.unit) ? here : beTaalUnits();
  return { unit: found.unit, lesson: mixLessonFor(found.unit, course, completed, turn) };
}

/** Look up any word or sentence by id (used by the phrasebook). */
export function findItem(id: string): { id: string; nl: string; en: string; emoji?: string } | undefined {
  for (const lesson of allLessons) {
    const item = lesson.words.find((w) => w.id === id) ?? lesson.sentences.find((s) => s.id === id);
    if (item) return item;
  }
  return phrasebookExtras.find((p) => p.id === id);
}
