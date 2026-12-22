import type { CharacterId } from '../components/Characters';
import type { ThemeId } from './themes';

/**
 * "Het verhaal": ten short parts, one a day, after the day's first lesson or "Herhaal vandaag"
 * (src/lib/verhaal.ts; the screens: src/components/Verhaal.tsx; the plan: docs/verhaal.md).
 *
 * The learner is the new colleague and finds a note without a name. Every part ends on a question
 * that is answered the next day. The clues are fair: a blue pen, someone with glasses, a list of
 * sizes (Henk is the one of the cast with glasses).
 *
 * Rules (tests/verhaal.test.ts): sentences of at most 9 words, everyday words, 3 or 4 lines, then
 * one thing the learner says (3 options, 1 right). The learner speaks with the voice of Bram (a
 * man) or Amina (src/lib/voices.ts), so what they say is always said to Henk or Jada, who also
 * gives the reply. "You" is never he or she.
 *
 * The help languages: src/i18n/verhaal/<lang>.ts, by id (v.<part>.<line>, .t title, .a .b .c
 * options, .r the reply). `en` is the source and the fallback.
 */
export interface VerhaalTekst {
  id: string;
  nl: string;
  en: string;
}

export interface VerhaalRegel extends VerhaalTekst {
  /** Who says it; 'briefje': the note itself, read in the learner's own voice (it has no name on it). */
  wie: CharacterId | 'briefje';
}

export interface Aflevering {
  n: number;
  titel: VerhaalTekst;
  /** Where it happens: the backdrop (src/components/ThemeScene.tsx). */
  plek: ThemeId;
  regels: VerhaalRegel[];
  opties: [VerhaalTekst, VerhaalTekst, VerhaalTekst];
  /** The right option's place. */
  goed: 0 | 1 | 2;
  /** The learner writes it on a note (the last part) instead of saying it. */
  schrijft?: true;
  /** The reply, and the open end. */
  slot: VerhaalRegel;
}

type T = [nl: string, en: string];
const deel = (
  n: number, plek: ThemeId, titel: T, regels: [VerhaalRegel['wie'], ...T][], opties: [T, T, T], goed: 0 | 1 | 2,
  slot: [CharacterId, ...T], meer: { schrijft?: true } = {},
): Aflevering => ({
  n,
  plek,
  titel: { id: `v.${n}.t`, nl: titel[0], en: titel[1] },
  regels: regels.map(([wie, nl, en], i) => ({ id: `v.${n}.${i + 1}`, wie, nl, en })),
  opties: opties.map(([nl, en], i) => ({ id: `v.${n}.${'abc'[i]}`, nl, en })) as Aflevering['opties'],
  goed,
  slot: { id: `v.${n}.r`, wie: slot[0], nl: slot[1], en: slot[2] },
  ...meer,
});

export const VERHAAL: Aflevering[] = [
  deel(1, 'theme.start', ['Het briefje', 'The note'], [
    ['henk', 'Goedemorgen! Welkom bij het team.', 'Good morning! Welcome to the team.'],
    ['henk', 'Dit is jouw kluisje, nummer zeven.', 'This is your locker, number seven.'],
    ['briefje', 'Welkom! Kijk morgen in de kantine.', 'Welcome! Look in the canteen tomorrow.'],
    ['jada', 'Een briefje? Wie heeft dat geschreven?', 'A note? Who wrote that?'],
  ], [['Ik weet het niet.', 'I don’t know.'], ['Tot morgen.', 'See you tomorrow.'], ['Nee, dank je.', 'No, thank you.']], 0,
  ['jada', 'Spannend! Morgen kijken we in de kantine.', 'Exciting! Tomorrow we will look in the canteen.']),

  deel(2, 'theme.together', ['De koffie', 'The coffee'], [
    ['jada', 'Kijk, er staat een kopje op tafel.', 'Look, there is a cup on the table.'],
    ['briefje', 'Dit is voor jou. Fijne dag!', 'This is for you. Have a nice day!'],
    ['jada', 'Is deze koffie voor jou?', 'Is this coffee for you?'],
  ], [['Nee, het is maandag.', 'No, it is Monday.'], ['Ja, deze is voor mij.', 'Yes, this one is for me.'], ['Ja, ik kom morgen.', 'Yes, I am coming tomorrow.']], 1,
  ['jada', 'De koffie is nog warm. Wie was hier net?', 'The coffee is still warm. Who was just here?']),

  deel(3, 'theme.job', ['Is het Bram?', 'Is it Bram?'], [
    ['jada', 'Ik denk dat het Bram is.', 'I think it is Bram.'],
    ['bram', 'Ik? Nee, ik schrijf nooit briefjes.', 'Me? No, I never write notes.'],
    ['bram', 'Kijk, iemand schrijft met een blauwe pen.', 'Look, someone writes with a blue pen.'],
    ['jada', 'Heb jij een blauwe pen?', 'Do you have a blue pen?'],
  ], [['Nee, mijn pen is zwart.', 'No, my pen is black.'], ['Nee, ik ga met de bus.', 'No, I go by bus.'], ['Ja, tot vijf uur.', 'Yes, until five o’clock.']], 0,
  ['jada', 'Wacht! Daar ligt een blauwe pen. Van wie is die?', 'Wait! There is a blue pen over there. Whose is it?']),

  deel(4, 'theme.together', ['De blauwe pen', 'The blue pen'], [
    ['amina', 'Hé, dat is mijn pen!', 'Hey, that is my pen!'],
    ['jada', 'Schrijf jij de briefjes, Amina?', 'Do you write the notes, Amina?'],
    ['amina', 'Nee. Iemand heeft mijn pen geleend.', 'No. Someone borrowed my pen.'],
    ['jada', 'Wat wil jij aan Amina vragen?', 'What do you want to ask Amina?'],
  ], [['Hoe laat is de pauze?', 'What time is the break?'], ['Waar is de uitgang?', 'Where is the exit?'], ['Wie heeft jouw pen geleend?', 'Who borrowed your pen?']], 2,
  ['jada', 'Amina zegt: iemand met een bril!', 'Amina says: someone with glasses!']),

  deel(5, 'theme.job', ['Iemand met een bril', 'Someone with glasses'], [
    ['bram', 'Jada, jij hebt een bril!', 'Jada, you have glasses!'],
    ['jada', 'Dit is een veiligheidsbril. Ik was het niet.', 'These are safety glasses. It wasn’t me.'],
    ['briefje', 'Kom morgen naar de grote deur. Om tien uur.', 'Come to the big door tomorrow. At ten o’clock.'],
    ['jada', 'Hoe laat moet je daar zijn?', 'What time do you have to be there?'],
  ], [['Om twee uur.', 'At two o’clock.'], ['Om tien uur.', 'At ten o’clock.'], ['Om twaalf uur.', 'At twelve o’clock.']], 1,
  ['jada', 'Goed. Dan ga ik met je mee.', 'Good. Then I will come with you.']),

  deel(6, 'theme.start', ['Bij de grote deur', 'At the big door'], [
    ['jada', 'Het is tien uur. Ik zie niemand.', 'It is ten o’clock. I see nobody.'],
    ['henk', 'Wat doen jullie hier?', 'What are you doing here?'],
    ['henk', 'Er staat een doos. Is die van jou?', 'There is a box. Is it yours?'],
  ], [['Ik weet het niet. Ik kijk even.', 'I don’t know. I will have a look.'], ['Ja, ik heb honger.', 'Yes, I am hungry.'], ['Nee, het regent buiten.', 'No, it is raining outside.']], 0,
  ['jada', 'Kijk, jouw naam staat op de doos!', 'Look, your name is on the box!']),

  deel(7, 'theme.job', ['De doos', 'The box'], [
    ['bram', 'Doe de doos maar open!', 'Go on, open the box!'],
    ['bram', 'Handschoenen! Die zijn mooi.', 'Gloves! They are nice.'],
    ['jada', 'Passen ze goed?', 'Do they fit well?'],
  ], [['Ja, ze komen morgen.', 'Yes, they are coming tomorrow.'], ['Nee, het is vrijdag.', 'No, it is Friday.'], ['Ja, ze passen heel goed.', 'Yes, they fit very well.']], 2,
  ['jada', 'Precies goed? Wie weet dan jouw maat?', 'Exactly right? Then who knows your size?']),

  deel(8, 'theme.together', ['Wie weet mijn maat?', 'Who knows my size?'], [
    ['amina', 'Henk heeft een lijst met alle maten.', 'Henk has a list with all the sizes.'],
    ['bram', 'En Henk heeft een bril!', 'And Henk has glasses!'],
    ['jada', 'Daar komt hij. Wat vraag jij aan Henk?', 'There he comes. What do you ask Henk?'],
  ], [['Ben jij ook nieuw, Henk?', 'Are you new too, Henk?'], ['Schrijf jij de briefjes, Henk?', 'Do you write the notes, Henk?'], ['Waar is de bus, Henk?', 'Where is the bus, Henk?']], 1,
  ['henk', 'Kom morgen vroeg. Dan vertel ik alles.', 'Come early tomorrow. Then I will tell you everything.']),

  deel(9, 'theme.start', ['Het verhaal van Henk', 'Henk’s story'], [
    ['henk', 'Ja, ik schrijf de briefjes.', 'Yes, I write the notes.'],
    ['henk', 'Dertig jaar geleden was ik hier nieuw.', 'Thirty years ago I was new here.'],
    ['henk', 'Niemand praatte met mij. Dat was moeilijk.', 'Nobody talked to me. That was hard.'],
    ['henk', 'Toen kreeg ik een briefje van een collega.', 'Then I got a note from a colleague.'],
  ], [['Wat mooi. Dank je wel, Henk.', 'How nice. Thank you, Henk.'], ['Wat jammer. Ik heb geen tijd.', 'What a pity. I have no time.'], ['Wat duur. Nee, dank je.', 'How expensive. No, thank you.']], 0,
  ['henk', 'Morgen komt hier iemand nieuw. Help jij mij?', 'Someone new is coming here tomorrow. Will you help me?']),

  deel(10, 'theme.together', ['Jouw briefje', 'Your note'], [
    ['henk', 'Vandaag begint Sara. Zij is nieuw.', 'Sara starts today. She is new.'],
    ['henk', 'Hier is de blauwe pen.', 'Here is the blue pen.'],
    ['henk', 'Schrijf jij vandaag het briefje?', 'Will you write the note today?'],
  ], [['Sorry! Ik kan morgen niet.', 'Sorry! I can’t tomorrow.'], ['Pas op! De vloer is nat.', 'Careful! The floor is wet.'], ['Welkom! Kijk morgen in de kantine.', 'Welcome! Look in the canteen tomorrow.']], 2,
  ['henk', 'Heel goed! Nu schrijf jij de briefjes.', 'Very good! Now you write the notes.'], { schrijft: true }),
];

/** The few texts of the screens themselves: no UiKey, so the app's start file does not carry them. */
export const VERHAAL_UI = {
  titel: { id: 'v.u.titel', nl: 'Het verhaal', en: 'The story' },
  deel: { id: 'v.u.deel', nl: 'Deel {n} van {m}', en: 'Part {n} of {m}' },
  vorige: { id: 'v.u.vorige', nl: 'Vorige keer', en: 'Last time' },
  morgen: { id: 'v.u.morgen', nl: 'Morgen gaat het verhaal verder.', en: 'Tomorrow the story goes on.' },
  uit: { id: 'v.u.uit', nl: 'Het verhaal is uit. Goed gedaan!', en: 'The story is finished. Well done!' },
  schrijf: { id: 'v.u.schrijf', nl: 'Wat schrijf jij?', en: 'What do you write?' },
} as const satisfies Record<string, VerhaalTekst>;

/** Every text of a part: what is read, said or tapped. */
export const tekstenVan = (a: Aflevering): VerhaalTekst[] => [a.titel, ...a.regels, ...a.opties, a.slot];

/** Every id with a translation in each help language (tests/i18n.test.ts). */
export const verhaalIds = (): string[] => [...Object.values(VERHAAL_UI), ...VERHAAL.flatMap(tekstenVan)].map((t) => t.id);
