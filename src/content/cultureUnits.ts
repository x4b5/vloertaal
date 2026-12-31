import type { ChatLine, Dialogue, Lesson, Unit } from './types';

/**
 * The units about working together (Samenwerken, Goed communiceren, Feedback en overleg): still
 * language units first. Their "Zo werkt het hier" tips are in src/content/cultureTipsBase.ts.
 * They stood in culture.ts until 14 November 2026.
 */

const line = (id: string, nl: string, en: string): ChatLine => ({ id, nl, en });
const chat = (prompt: ChatLine, reply: ChatLine): Dialogue => ({ prompt, reply });

/** New unit: working together and speaking up (still a language unit first). */
export const teamworkUnit: Unit = {
  id: 'u.teamwork',
  title: 'Working together',
  titleNl: 'Samenwerken',
  emoji: '🤝',
  color: '#1e2226',
  lessons: [
    {
      id: 'l.speakup',
      title: 'Something bothers me',
      words: [
        { id: 'w.probleem', nl: 'het probleem', en: 'the problem', emoji: '❓' },
        { id: 'w.praten', nl: 'praten', en: 'to talk', emoji: '🗣️' },
        { id: 'w.nietfijn', nl: 'niet fijn', en: 'not nice', emoji: '😕' },
        { id: 'w.eerlijk', nl: 'eerlijk', en: 'fair, honest', emoji: '⚖️', picture: false },
        { id: 'w.boos', nl: 'boos', en: 'angry', emoji: '😠' },
        { id: 'w.samen', nl: 'samen', en: 'together', emoji: '👥' },
      ],
      sentences: [
        { id: 's.speakup.1', nl: 'Ik zit ergens mee.', en: 'Something is bothering me.' },
        { id: 's.speakup.2', nl: 'Kunnen we even praten?', en: 'Can we talk for a moment?' },
        { id: 's.speakup.3', nl: 'Ik vind dat niet eerlijk.', en: 'I do not think that is fair.' },
      ],
      dialogues: [
        chat(line('d.speakup.q', 'Is er iets?', 'Is something wrong?'), line('d.speakup.a', 'Ja, ik zit ergens mee.', 'Yes, something is bothering me.')),
      ],
    },
    {
      id: 'l.agree',
      title: 'Agreements and saying no',
      words: [
        { id: 'w.afspraak', nl: 'de afspraak', en: 'the agreement', emoji: '🤝' },
        { id: 'w.lukken', nl: 'lukken', en: 'to work out, to manage', emoji: '👍', picture: false },
        { id: 'w.oneens', nl: 'het oneens zijn', en: 'to disagree', emoji: '🙅' },
        { id: 'w.zaterdag', nl: 'zaterdag', en: 'Saturday', emoji: '🗓️', look: 'kalender/zaterdag', picture: 'hook' },
        { id: 'w.overwerken', nl: 'overwerken', en: 'to work overtime', emoji: '🌙' },
        { id: 'w.misschien', nl: 'misschien', en: 'maybe', emoji: '🤔', picture: false },
      ],
      sentences: [
        { id: 's.agree.1', nl: 'Nee, dat lukt vandaag niet.', en: 'No, that does not work today.' },
        { id: 's.agree.2', nl: 'Ik ben het niet met je eens.', en: 'I do not agree with you.' },
        { id: 's.agree.3', nl: 'Afspraak is afspraak.', en: 'An agreement is an agreement.' },
      ],
      dialogues: [
        chat(
          line('d.agree.q', 'Kun je zaterdag overwerken?', 'Can you work overtime on Saturday?'),
          line('d.agree.a', 'Nee, dat lukt niet. Zondag wel.', 'No, that does not work. Sunday I can.'),
        ),
      ],
    },
    {
      // "klaar" (w.klaar, l.shift), "laten zien" (w.latenzien, l.understood) and "nog een keer"
      // (w.nogeenkeer, l.understand) are already words of other lessons: here they come in the
      // sentences, the chat and the tip. "bijna" has a moving picture on its intro card only
      // (`picture: 'motion'`, the owner's trial of 5 November 2026): a bar fills and stops just
      // before the end. Standing still, a nearly full bar would be read as "afmaken" (a full bar
      // with a tick) in the same lesson, so it is never in a picture choice. "eerst" and "daarna"
      // have one too (the second round, 5 November 2026): a list of two jobs, the hand at the top
      // one and its tick, or the hand going on to the bottom one and its tick. Still, the two
      // lists would only differ in a tick, so they are never in a picture choice either.
      id: 'l.task',
      title: 'Instructions from your supervisor',
      words: [
        { id: 'w.taak', nl: 'de taak', en: 'the task', emoji: '📌' },
        { id: 'w.eerst', nl: 'eerst', en: 'first', emoji: '1️⃣', picture: 'motion' },
        { id: 'w.daarna', nl: 'daarna', en: 'after that', emoji: '⏭️', picture: 'motion' },
        { id: 'w.afmaken', nl: 'afmaken', en: 'to finish', emoji: '✅' },
        { id: 'w.snel', nl: 'snel', en: 'fast', emoji: '🏃' },
        { id: 'w.bijna', nl: 'bijna', en: 'almost', emoji: '🤏', picture: 'motion' },
      ],
      sentences: [
        { id: 's.task.1', nl: 'Wat moet ik eerst doen?', en: 'What must I do first?' },
        { id: 's.task.2', nl: 'Ik ben klaar met deze taak.', en: 'I am done with this task.' },
        { id: 's.task.3', nl: 'Kunt u het nog een keer laten zien?', en: 'Can you show it one more time?' },
      ],
      dialogues: [
        chat(line('d.task.q', 'Ben je klaar?', 'Are you done?'), line('d.task.a', 'Bijna. Ik heb nog vijf minuten nodig.', 'Almost. I need five more minutes.')),
      ],
    },
    {
      // "Kort en duidelijk" (the owner's request, 4 November 2026: new colleagues and candidates
      // who say a lot, fast, so it only gets unclear; in many languages the polite order is the
      // whole story first and the point last). Here the Dutch order: the point first, then the
      // reason, then a question. At work and in a talk such as a job interview (the tip). "eerst"
      // and "snel" (l.task) and "kapot" are words of other lessons: here they come in the
      // sentences. All six words are abstract (no picture).
      id: 'l.clear',
      title: 'Short and clear',
      words: [
        { id: 'w.kort', nl: 'kort', en: 'short', emoji: '✂️', picture: false },
        { id: 'w.duidelijk', nl: 'duidelijk', en: 'clear', emoji: '🔍', picture: false },
        { id: 'w.belangrijkste', nl: 'het belangrijkste', en: 'the most important thing', emoji: '⭐', picture: false },
        { id: 'w.rustig', nl: 'rustig', en: 'calm, calmly', emoji: '😌', picture: 'hook' },
        { id: 'w.teveel', nl: 'te veel', en: 'too much', emoji: '➕', picture: 'hook' },
        { id: 'w.vraag', nl: 'de vraag', en: 'the question', emoji: '🙋', picture: 'hook' },
      ],
      sentences: [
        { id: 's.clear.1', nl: 'Ik zeg het kort: de machine is kapot.', en: 'I will keep it short: the machine is broken.' },
        { id: 's.clear.2', nl: 'Eerst het belangrijkste: ik ben ziek.', en: 'The most important thing first: I am ill.' },
        { id: 's.clear.3', nl: 'Sorry, ik praat te snel en te veel.', en: 'Sorry, I talk too fast and too much.' },
      ],
      dialogues: [
        chat(line('d.clear.q', 'Is het duidelijk?', 'Is it clear?'), line('d.clear.a', 'Ja. Ik heb nog één vraag.', 'Yes. I have one more question.')),
      ],
    },
    // "Inwerken" (l.firstweeks, 26 November 2026, the owner's choice: eight new lessons in existing
    // units). The first weeks: the tour, the colleague who guides you, asking to be shown again, and
    // the trial period in plain words (the tip: "some contracts", which holds in Belgium too). Already
    // words of other lessons, used here in a sentence, the chat or the tip only: "laten zien" and
    // "opschrijven" (l.understood), "nog een keer" (l.understand), "de kantine" and "de buddy"
    // (l.arrive), "voordoen" (l.notyet), "inwerken" and "nadoen" (l.newcolleague) and "de proeftijd"
    // (l.contract). The tip is in cultureTipsBase.ts (c.firstweeks).
    // In "Eerste werkdag" until 24 December 2026: its words were too hard for a fourth lesson.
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
    {
      // "Een nieuwe collega helpen" (the owner's request, 5 November 2026): welcome a new colleague,
      // show a task in steps ("eerst … dan …"), let them copy it, check that it works ("Laat eens
      // zien"), be patient and say where things are. Right after "Kort en duidelijk", whose order it
      // uses. "eerst" and "daarna" (l.task), "voordoen" (l.notyet), "laten zien" (l.understood),
      // "uitleggen" (l.mistakes), "de collega" and "nieuw" (l.people), "de buddy" (l.arrive) and
      // "de handschoenen" (l.gear) are already words of other lessons: here they come in the
      // sentences, the chat and the tip. Drawn: "de kast" (a cupboard, one door open); the other
      // five have no one plain scene ("nadoen" would look like "voordoen", which has no picture
      // either).
      id: 'l.newcolleague',
      title: 'Helping a new colleague',
      words: [
        { id: 'w.welkom', nl: 'welkom', en: 'welcome', emoji: '🙌', picture: 'hook' },
        { id: 'w.inwerken', nl: 'inwerken', en: 'to show a new colleague the work (in the first days)', emoji: '🧭', picture: 'hook' },
        { id: 'w.stap', nl: 'de stap', en: 'the step (one small part of a task)', emoji: '👣', picture: 'hook' },
        { id: 'w.nadoen', nl: 'nadoen', en: 'to copy (do what someone showed you)', emoji: '🪞', picture: 'hook' },
        { id: 'w.geduld', nl: 'het geduld', en: 'the patience', emoji: '⏳', picture: 'hook' },
        { id: 'w.kast', nl: 'de kast', en: 'the cupboard', emoji: '🗄️' },
      ],
      sentences: [
        { id: 's.newcolleague.1', nl: 'Welkom! Ik werk je vandaag in.', en: 'Welcome! Today I will show you the work.' },
        { id: 's.newcolleague.2', nl: 'Kijk eerst. Dan doe je het na.', en: 'Watch first. Then you copy it.' },
        { id: 's.newcolleague.3', nl: 'De handschoenen liggen in die kast.', en: 'The gloves are in that cupboard.' },
      ],
      dialogues: [
        chat(line('d.newcolleague.q', 'Ik snap het, denk ik.', 'I get it, I think.'), line('d.newcolleague.a', 'Mooi. Laat eens zien.', 'Good. Show me.')),
      ],
    },
  ] satisfies Lesson[],
};

/**
 * "Goed communiceren" (the owner's request, 5 November 2026: explaining what is going on, staying
 * calm, listening well, saying when you do not understand; and, asked the same day, talking about
 * a problem in time). In the theme Samenwerken, right after
 * "Samenwerken" (u.teamwork), in the path too. "Bereikbaar zijn" (the phone) is here, the owner's
 * choice: "Bellen en appen met je werk" (u.contact: calling in, "terugbellen", "bereikbaar",
 * "inspreken", messages) is related, and its words come back in the sentences and the tip.
 */
export const communicateUnit: Unit = {
  id: 'u.communicate',
  title: 'Communicating well',
  titleNl: 'Goed communiceren',
  emoji: '💬',
  color: '#245a5e',
  lessons: [
    {
      // "Uitleggen wat er is": the same three steps every time, what is wrong, where, and what you
      // need ("De band staat stil. Bij lijn twee. Kun je komen?"). Goes on from "Kort en duidelijk"
      // (l.clear: the point first) and does not repeat "Een ongeluk melden" (l.accident). "De band
      // staat stil." is also a line of "The line and machines" (l.line, u.factory), here with where
      // and what you need. "kapot" (l.handover), "gevaarlijk" (l.danger), "de machine" and "de
      // scanner" are words of other lessons: here they come in the sentences, the chat and the tip.
      // Drawn (group39): "stilstaan" (a belt with its boxes and a pause sign), "het lampje" (a red
      // warning light that is on) and "komen" (a hand that says "come here" and an arrow to it).
      id: 'l.explain',
      title: 'Saying what is wrong',
      words: [
        { id: 'w.ietsmis', nl: 'er is iets mis', en: 'something is wrong', emoji: '❗', picture: 'hook' },
        { id: 'w.stilstaan', nl: 'stilstaan', en: 'to stand still, to have stopped (a machine, a belt)', emoji: '⏸️' },
        { id: 'w.lampje', nl: 'het lampje', en: 'the (warning) light', emoji: '🚨' },
        { id: 'w.komen', nl: 'komen', en: 'to come', emoji: '🫴' },
        { id: 'w.nodighebben', nl: 'nodig hebben', en: 'to need', emoji: '🤲', picture: false },
        { id: 'w.meteen', nl: 'meteen', en: 'right away, at once', emoji: '⚡', picture: 'hook' },
      ],
      sentences: [
        { id: 's.explain.1', nl: 'De band staat stil. Bij lijn twee. Kun je komen?', en: 'The belt has stopped. At line two. Can you come?' },
        { id: 's.explain.2', nl: 'Er brandt een rood lampje op de machine.', en: 'A red light is on, on the machine.' },
        { id: 's.explain.3', nl: 'Het is gevaarlijk. Kun je meteen komen?', en: 'It is dangerous. Can you come right away?' },
      ],
      dialogues: [
        chat(line('d.explain.q', 'Wat is er mis?', 'What is wrong?'), line('d.explain.a', 'De scanner doet het niet. Ik heb een nieuwe nodig.', 'The scanner is not working. I need a new one.')),
      ],
    },
    {
      // "Goed luisteren": let someone finish (uitpraten), do not interrupt, look at them, say back
      // what you heard ("Dus eerst …, en dan …?"), ask on ("Wat bedoel je met …?") and ask when
      // you are not sure it was a joke. "luisteren" (l.keeplearning), "herhalen" (l.understood)
      // and "het grapje" (l.boundaries) are words of other lessons: here they come in the
      // sentences, the chat and the tip. Drawn: "aankijken" (eyes that look straight at you, and
      // the bubble of the one who talks). The other five have no one plain scene.
      id: 'l.listen',
      title: 'Listening well',
      words: [
        { id: 'w.uitpraten', nl: 'uitpraten', en: 'to finish talking (let someone finish)', emoji: '🤐', picture: 'hook' },
        { id: 'w.onderbreken', nl: 'onderbreken', en: 'to interrupt', emoji: '✋', picture: 'hook' },
        { id: 'w.aankijken', nl: 'aankijken', en: 'to look at (someone)', emoji: '👀' },
        { id: 'w.bedoelen', nl: 'bedoelen', en: 'to mean', emoji: '💭', picture: false },
        { id: 'w.dus', nl: 'dus', en: 'so (to check what you heard)', emoji: '🔁', picture: false },
        { id: 'w.doorvragen', nl: 'doorvragen', en: 'to ask more (until it is clear)', emoji: '❓', picture: 'hook' },
      ],
      sentences: [
        { id: 's.listen.1', nl: 'Dus ik moet eerst de dozen tellen en dan inpakken?', en: 'So I must first count the boxes and then pack?' },
        { id: 's.listen.2', nl: 'Wat bedoel je met dat woord?', en: 'What do you mean by that word?' },
        { id: 's.listen.3', nl: 'Sorry, praat maar uit.', en: 'Sorry, please finish what you were saying.' },
      ],
      dialogues: [
        chat(line('d.listen.q', 'Morgen begin je al om vier uur.', 'Tomorrow you start at four already.'), line('d.listen.a', 'Echt? Of was dat een grapje?', 'Really? Or was that a joke?')),
      ],
    },
    {
      // "Lichaamstaal" (the owner's request, 12 December 2026: lessons on gestures and body
      // language, such as eye contact). Right after "Goed luisteren", which has "aankijken": here a
      // nod means "I hear you" and not "I understand", a serious face or crossed arms are not
      // anger, and a handshake and a smile greet. Not shaking hands is left out (the owner's choice,
      // 12 December 2026). "aankijken" (l.listen) and "boos" (l.speakup) come back in the
      // sentences, the chat and the tip; "beleefd" is a word of work.ts. Drawn (bodylang): the
      // first five; "de lichaamstaal" has no one plain scene.
      id: 'l.bodylang',
      title: 'Body language',
      words: [
        { id: 'w.handgeven', nl: 'een hand geven', en: 'to shake hands', emoji: '🤝' },
        { id: 'w.knikken', nl: 'knikken', en: 'to nod', emoji: '🙂' },
        { id: 'w.glimlachen', nl: 'glimlachen', en: 'to smile', emoji: '😊' },
        { id: 'w.armenoverelkaar', nl: 'de armen over elkaar', en: 'arms crossed', emoji: '🧍' },
        { id: 'w.serieus', nl: 'serieus', en: 'serious (a serious face)', emoji: '😐' },
        { id: 'w.lichaamstaal', nl: 'de lichaamstaal', en: 'body language', emoji: '🧍', picture: 'hook' },
      ],
      sentences: [
        { id: 's.bodylang.1', nl: 'Ik kijk je aan, want ik luister.', en: 'I look at you, because I am listening.' },
        { id: 's.bodylang.2', nl: 'Ik kijk serieus, maar ik ben niet boos.', en: 'I look serious, but I am not angry.' },
        { id: 's.bodylang.3', nl: 'Ik geef haar een hand en zeg mijn naam.', en: 'I shake her hand and say my name.' },
      ],
      dialogues: [
        chat(line('d.bodylang.q', 'Ben je boos?', 'Are you angry?'), line('d.bodylang.a', 'Nee hoor. Ik denk even na.', 'No, not at all. I am just thinking.')),
      ],
    },
    {
      // "Gebaren op de werkvloer" (the owner's request, 12 December 2026): talking with your hands
      // where it is noisy or with ear protection. "stop", "langzaam" (l.understand), "komen"
      // (l.explain), "het lawaai" and "de heftruck" are words of other lessons: here they come in
      // the sentences and the tip. The official crane signals (w.signaalgever, l.permitwork) are
      // apart: the tip says each workplace can have its own signs and to ask. Drawn (bodylang):
      // all but "het gebaar", which has no one plain scene.
      id: 'l.handsigns',
      title: 'Hand signs at work',
      words: [
        { id: 'w.gebaar', nl: 'het gebaar', en: 'the hand sign, the gesture', emoji: '🤟', picture: 'hook' },
        { id: 'w.duimomhoog', nl: 'de duim omhoog', en: 'thumbs up (OK, all good)', emoji: '👍' },
        { id: 'w.zwaaien', nl: 'zwaaien', en: 'to wave', emoji: '👋' },
        { id: 'w.verstaan', nl: 'verstaan', en: 'to hear (what someone says)', emoji: '👂' },
        { id: 'w.omhoog', nl: 'omhoog', en: 'up', emoji: '⬆️' },
        { id: 'w.omlaag', nl: 'omlaag', en: 'down', emoji: '⬇️' },
      ],
      sentences: [
        { id: 's.handsigns.1', nl: 'Hier is veel lawaai. We praten met gebaren.', en: 'It is very noisy here. We talk with hand signs.' },
        { id: 's.handsigns.2', nl: 'Ik versta je niet. Kun je het laten zien?', en: 'I cannot hear you. Can you show me?' },
        { id: 's.handsigns.3', nl: 'Hand omhoog is stop. Duim omhoog is: alles goed.', en: 'A raised hand is stop. Thumbs up is: all good.' },
      ],
      dialogues: [
        chat(
          line('d.handsigns.q', 'Welke gebaren gebruiken jullie hier?', 'Which hand signs do you use here?'),
          line('d.handsigns.a', 'Hand omhoog is stop. De rest laat ik zo zien.', 'A raised hand is stop. I will show you the rest in a moment.'),
        ),
      ],
    },
    {
      // "Rustig blijven": someone is angry at you, you get angry yourself, it is very busy. "boos"
      // (l.speakup), "rustig" (l.clear) and "praten" (l.speakup) are words of other lessons: here
      // they come in the sentences, the chat and the tip. Drawn: "nadenken" (Jada thinking, a
      // thought bubble) and "ademhalen" (Bram, eyes closed, a slow breath going out). The other
      // four have no one plain scene (a busy day, later, a misunderstanding, to solve).
      id: 'l.calm',
      title: 'Staying calm',
      words: [
        { id: 'w.nadenken', nl: 'nadenken', en: 'to think (about something)', emoji: '🤔' },
        { id: 'w.ademhalen', nl: 'ademhalen', en: 'to breathe', emoji: '🌬️' },
        { id: 'w.oplossen', nl: 'oplossen', en: 'to solve, to sort out', emoji: '🧩', picture: 'hook' },
        { id: 'w.druk', nl: 'druk', en: 'busy (a lot to do)', emoji: '🐝', picture: 'hook' },
        { id: 'w.straks', nl: 'straks', en: 'later (today), in a moment', emoji: '⏳', picture: 'hook' },
        { id: 'w.misverstand', nl: 'het misverstand', en: 'the misunderstanding', emoji: '🔀', picture: 'hook' },
      ],
      sentences: [
        { id: 's.calm.1', nl: 'Ik wil het rustig oplossen.', en: 'I want to sort it out calmly.' },
        { id: 's.calm.2', nl: 'Mag ik even nadenken?', en: 'May I think about it for a moment?' },
        { id: 's.calm.3', nl: 'Kunnen we straks praten?', en: 'Can we talk later?' },
      ],
      dialogues: [
        chat(line('d.calm.q', 'Waarom is dit nog niet klaar?', 'Why is this not done yet?'), line('d.calm.a', 'Sorry, het is erg druk. Wat moet eerst?', 'Sorry, it is very busy. What must come first?')),
      ],
    },
    {
      // "Praat er op tijd over" (the owner's request, 5 November 2026): a problem you carry around
      // for a long time and do not talk about, until you suddenly decide (stop, stay away) or get
      // openly angry. After "Rustig blijven" (l.calm: anger at the moment itself); this lesson is
      // about what comes before. "Ik zit ergens mee." is a line of l.speakup (how to say what
      // bothers you); here it comes with asking for a moment. "het besluit" (l.aiplan), "opzeggen"
      // (l.jobends), "het probleem" (l.speakup) and "praten" are words of other lessons: here they
      // come in the sentences, the chat and the tip. "de zorg" is not a word here (also "the
      // care", of the sector Zorg): "je zorgen maken" is. Drawn: "het gesprek" (a table with two
      // mugs and two bubbles: sitting down to talk; not "praten", two people talking). The other
      // five have no one plain scene.
      id: 'l.talkintime',
      title: 'Talk about it in time',
      words: [
        { id: 'w.gesprek', nl: 'het gesprek', en: 'the talk, the conversation', emoji: '☕' },
        { id: 'w.bespreken', nl: 'bespreken', en: 'to talk about, to discuss', emoji: '🗨️', picture: 'hook' },
        { id: 'w.zorgenmaken', nl: 'je zorgen maken', en: 'to worry', emoji: '😟', picture: 'hook' },
        { id: 'w.oplossing', nl: 'de oplossing', en: 'the solution', emoji: '💡', picture: 'hook' },
        { id: 'w.ineens', nl: 'ineens', en: 'suddenly, all at once', emoji: '💥', picture: 'hook' },
        { id: 'w.wegblijven', nl: 'wegblijven', en: 'to stay away (not come to work)', emoji: '🚪', picture: 'hook' },
      ],
      sentences: [
        { id: 's.talkintime.1', nl: 'Ik zit ergens mee. Heb je even tijd?', en: 'Something is bothering me. Do you have a moment?' },
        { id: 's.talkintime.2', nl: 'Ik wil iets met je bespreken.', en: 'I want to discuss something with you.' },
        { id: 's.talkintime.3', nl: 'Ik denk erover om te stoppen. Kunnen we eerst praten?', en: 'I am thinking about quitting. Can we talk first?' },
      ],
      dialogues: [
        chat(line('d.talkintime.q', 'Heb je even tijd? Ik zit ergens mee.', 'Do you have a moment? Something is bothering me.'), line('d.talkintime.a', 'Ja hoor. Wat is er?', 'Sure. What is it?')),
      ],
    },
    {
      // "Bereikbaar zijn" (the phone): pick up, the missed call, the voicemail, call back, the
      // number, the credit, and sentences that make the phone less scary ("Kunt u langzaam
      // praten?", "Kunt u het ook appen?"). "terugbellen", "bereikbaar" and "inspreken"
      // (l.callin), "het nummer" (l.aifake), "appen" (l.phone) and "langzaam" (l.understand) are
      // words of other lessons: here they come in the sentences, the chat and the tip. Drawn: to
      // pick up (a finger on the green button, the twin of "ophangen"), the missed call (a red
      // handset on the screen with a bent arrow), the voicemail (its tape sign on the screen), the
      // credit (coins beside a phone) and the signal (bars). "onbekend" has no picture.
      id: 'l.reachable',
      title: 'Being reachable',
      words: [
        { id: 'w.opnemen', nl: 'opnemen', en: 'to answer (the phone), to pick up', emoji: '📲' },
        { id: 'w.gemisteoproep', nl: 'de gemiste oproep', en: 'the missed call', emoji: '☎️' },
        { id: 'w.voicemail', nl: 'de voicemail', en: 'the voicemail', emoji: '📼' },
        { id: 'w.beltegoed', nl: 'het beltegoed', en: 'the phone credit (prepaid)', emoji: '💳' },
        { id: 'w.bereik', nl: 'het bereik', en: 'the signal (on your phone)', emoji: '📶' },
        { id: 'w.onbekend', nl: 'onbekend', en: 'unknown (an unknown number)', emoji: '❔', picture: 'hook' },
      ],
      sentences: [
        { id: 's.reachable.1', nl: 'Mijn Nederlands is nog niet goed. Kunt u langzaam praten?', en: 'My Dutch is not good yet. Can you speak slowly?' },
        { id: 's.reachable.2', nl: 'Kunt u het ook appen?', en: 'Can you also send it as a message?' },
        { id: 's.reachable.3', nl: 'Ik heb een nieuw nummer.', en: 'I have a new number.' },
      ],
      dialogues: [
        chat(
          line('d.reachable.q', 'Goedemorgen, met de planning.', 'Good morning, this is the planning office.'),
          line('d.reachable.a', 'Goedemorgen. U belde mij? Sorry, ik heb het gemist.', 'Good morning. You called me? Sorry, I missed it.'),
        ),
      ],
    },
  ] satisfies Lesson[],
};

/**
 * "Feedback en overleg" (the owner's request, 5 November 2026: communication more firmly in the
 * course, and getting feedback and the word "feedback" itself were missing). In the theme
 * "Samenwerken", right after "Samenwerken" (u.teamwork) in the course; "Goed communiceren"
 * (u.communicate, built at the same time) goes in between when the two are merged: teamwork,
 * communicate, feedback. Three lessons: getting feedback, giving it, speaking up in a team meeting;
 * a fourth since 27 November 2026: the performance review (l.appraisal).
 *
 * "de feedback" itself is a word of "Feedback and mistakes" (w.feedback, l.mistakes, Omgang met
 * collega's): its card says what it means, and here the word comes back in the chat of the first
 * lesson, in the tip that explains it (c.getfeedback) and in the mixed review (src/content/review.ts).
 */
export const feedbackUnit: Unit = {
  id: 'u.feedback',
  title: 'Feedback and team meetings',
  titleNl: 'Feedback en overleg',
  emoji: '💬',
  color: '#5a4a8a',
  lessons: [
    {
      // Getting feedback: listen, ask for an example, say thank you, try it. "het voorbeeld" (l.review,
      // u.stage) and "beter" (l.sick) are words of other lessons: here they come in the sentences.
      // "Wat kan ik beter doen?" is also a sentence of "Feedback on your placement" (s.review.1, the
      // same recording); here at the work floor, with "je" ("Kun je een voorbeeld geven?") where the
      // placement lesson says "u". "nadenken" is a word of "Rustig blijven" (l.calm), so "positief" here. All six are abstract.
      id: 'l.getfeedback',
      title: 'Getting feedback',
      words: [
        { id: 'w.tip', nl: 'de tip', en: 'the tip (a short piece of advice)', emoji: '💡', picture: false },
        { id: 'w.verbeterpunt', nl: 'het verbeterpunt', en: 'the point to improve (what can be better)', emoji: '🎯', picture: 'hook' },
        { id: 'w.goedbedoeld', nl: 'goed bedoeld', en: 'well meant (to help you)', emoji: '💛', picture: false },
        { id: 'w.kritiek', nl: 'de kritiek', en: 'the criticism (what someone thinks is not good)', emoji: '🗯️', picture: 'hook' },
        { id: 'w.normaal', nl: 'normaal', en: 'normal', emoji: '🆗', picture: false },
        { id: 'w.positief', nl: 'positief', en: 'positive (about what goes well)', emoji: '👍', picture: false },
      ],
      sentences: [
        { id: 's.getfeedback.1', nl: 'Bedankt, dat is goed om te weten.', en: 'Thanks, that is good to know.' },
        { id: 's.getfeedback.2', nl: 'Kun je een voorbeeld geven?', en: 'Can you give an example?' },
        { id: 's.getfeedback.3', nl: 'Wat kan ik beter doen?', en: 'What can I do better?' },
      ],
      dialogues: [
        chat(line('d.getfeedback.q', 'Mag ik je wat feedback geven?', 'May I give you some feedback?'), line('d.getfeedback.a', 'Ja, graag. Ik wil het goed doen.', 'Yes, please. I want to do it well.')),
      ],
    },
    {
      // Giving feedback: first what goes well, then concrete and kind, at a good moment, alone, with
      // an "ik zie dat"-sentence. "de doos" (l.things) and "goed" are words of other lessons: here they
      // come in the sentences. "netjes" and "scheef" are a pair of drawings (a straight stack, a
      // leaning one), "dichtplakken" a box with the tape going over it; the other three are abstract.
      id: 'l.givefeedback',
      title: 'Giving feedback',
      words: [
        { id: 'w.dichtplakken', nl: 'dichtplakken', en: 'to tape shut', emoji: '📦' },
        { id: 'w.netjes', nl: 'netjes', en: 'neat, tidy', emoji: '✨' },
        { id: 'w.scheef', nl: 'scheef', en: 'crooked, not straight', emoji: '📐' },
        { id: 'w.vriendelijk', nl: 'vriendelijk', en: 'friendly, kind', emoji: '🙂', picture: 'hook' },
        { id: 'w.concreet', nl: 'concreet', en: 'concrete, specific (with a clear example)', emoji: '🔎', picture: false },
        { id: 'w.ondervierogen', nl: 'onder vier ogen', en: 'in private (just the two of you)', emoji: '👥', picture: 'hook' },
      ],
      sentences: [
        { id: 's.givefeedback.1', nl: 'Dat doe je goed.', en: 'You do that well.' },
        { id: 's.givefeedback.2', nl: 'Kun je de dozen ook dichtplakken?', en: 'Can you also tape the boxes shut?' },
        { id: 's.givefeedback.3', nl: 'Ik zie dat de dozen scheef staan.', en: 'I see that the boxes are not straight.' },
      ],
      dialogues: [
        chat(line('d.givefeedback.q', 'Hoe vind je mijn werk?', 'What do you think of my work?'), line('d.givefeedback.a', 'Netjes! Alleen de dozen staan scheef.', 'Neat! Only the boxes are not straight.')),
      ],
    },
    {
      // Speaking up in the team meeting (het werkoverleg; on a building site the toolbox meeting,
      // c.tools): wait for your turn, ask something, give an idea. "de vraag" (l.clear), "zeggen" and
      // "het rooster" (l.clock) are words of other lessons: here they come in the sentences and the
      // chat. Drawn: the meeting (two at a table), the idea (a lamp that lights up) and raising your
      // hand; "de beurt", "de mening" and "de agenda" are abstract ("onderbreken" is a word of l.listen).
      id: 'l.meeting',
      title: 'Speaking up in a team meeting',
      words: [
        { id: 'w.werkoverleg', nl: 'het werkoverleg', en: 'the team meeting (about the work)', emoji: '🪑' },
        { id: 'w.beurt', nl: 'de beurt', en: 'the turn (your moment to speak)', emoji: '🔁', picture: 'hook' },
        { id: 'w.idee', nl: 'het idee', en: 'the idea', emoji: '💡' },
        { id: 'w.mening', nl: 'de mening', en: 'the opinion (what you think about it)', emoji: '💭', picture: false },
        { id: 'w.handopsteken', nl: 'je hand opsteken', en: 'to raise your hand', emoji: '✋' },
        { id: 'w.agenda', nl: 'de agenda', en: 'the agenda (the list of points for the meeting)', emoji: '📋', picture: 'hook' },
      ],
      sentences: [
        { id: 's.meeting.1', nl: 'Mag ik iets zeggen?', en: 'May I say something?' },
        { id: 's.meeting.2', nl: 'Ik heb een vraag over het rooster.', en: 'I have a question about the roster.' },
        { id: 's.meeting.3', nl: 'Ik heb een idee.', en: 'I have an idea.' },
      ],
      dialogues: [
        chat(line('d.meeting.q', 'Heeft iemand nog een vraag?', 'Does anyone have a question?'), line('d.meeting.a', 'Ja. Wanneer komt het nieuwe rooster?', 'Yes. When does the new roster come?')),
      ],
    },
    {
      // "Het functioneringsgesprek" (l.appraisal, 27 November 2026, the owner's choice: four new
      // lessons in existing units), before the mixed review. The yearly talk about your work and the
      // appraisal: preparing it, what goes well, what you want to learn, the agreements, and the
      // report you read and sign ("voor gezien" when you do not agree). Already words of other
      // lessons, used here in a sentence, the chat or the tip only: "leren" (l.mistakes), "het
      // verslag" (l.review), "de afspraak" (l.agree), "de cursus" and "het heftruckcertificaat" and
      // "halen" (l.certs), "het gesprek" (l.talkintime) and "tekenen" (l.findwork). Drawn: the
      // review itself (two at a table, a sheet between them) and preparing it (writing a list at
      // home); the other four are abstract. The tip is in cultureTipsBase.ts (c.appraisal); its facts
      // have a ⚖️ note there and a section in docs/juridische-check.md.
      id: 'l.appraisal',
      title: 'The performance review',
      words: [
        { id: 'w.functioneringsgesprek', nl: 'het functioneringsgesprek', en: 'the performance review (a talk with your supervisor about how your work goes and what you want to learn)', emoji: '🗂️' },
        { id: 'w.beoordelingsgesprek', nl: 'het beoordelingsgesprek', en: 'the appraisal (a talk where your supervisor gives a judgement about your work)', emoji: '📊', picture: 'hook' },
        { id: 'w.voorbereiden', nl: 'voorbereiden', en: 'to prepare (to get ready for something)', emoji: '📝' },
        { id: 'w.goedgaan', nl: 'goed gaan', en: 'to go well', emoji: '👍', picture: false },
        { id: 'w.doel', nl: 'het doel', en: 'the goal (what you want to reach)', emoji: '🎯', picture: false },
        { id: 'w.voorgezien', nl: 'voor gezien tekenen', en: 'to sign "as seen" (you have read it; it does not mean that you agree)', emoji: '👁️', picture: 'hook' },
      ],
      sentences: [
        { id: 's.appraisal.1', nl: 'Ik bereid het gesprek goed voor.', en: 'I prepare the talk well.' },
        { id: 's.appraisal.2', nl: 'Ik wil graag iets nieuws leren.', en: 'I would like to learn something new.' },
        { id: 's.appraisal.3', nl: 'Mag ik het verslag eerst lezen?', en: 'May I read the report first?' },
      ],
      dialogues: [
        chat(line('d.appraisal.q', 'Wat is jouw doel voor volgend jaar?', 'What is your goal for next year?'), line('d.appraisal.a', 'Ik wil graag mijn heftruckcertificaat halen.', 'I would like to get my forklift certificate.')),
      ],
    },
  ] satisfies Lesson[],
};
