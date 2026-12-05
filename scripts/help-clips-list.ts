// The short lines of the first pages to record in every help language (src/lib/helpAudio.ts): the
// questions and their short hints, not every text. Then what "Voorlezen" (src/lib/readAloud.ts)
// reads aloud in a lesson: its own question, the questions of the exercises and the meanings of the
// words of the first topics (READ_ALOUD_MEANING_UNITS). Used by scripts/list-help-clips.ts (which
// writes public/audio-help/clips.json) and by tests/helpAudio.test.ts.
// The lesson texts first (src/content/lessonTextsNode.ts): the course is read below.
import '../src/content/lessonTextsNode';
import { units } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n/all';
import { languageMeta } from '../src/i18n/meta';
import type { Gender, LangCode, UiKey } from '../src/i18n/types';

/** Which page a line is on (for the person who records it). The first pages, then "Voorlezen":
 *  its question ('lezen'), the questions of a lesson ('les') and the meanings of words ('woord'). */
export type HelpClipPage = 'route' | 'raad' | 'vrouw-man' | 'werk' | 'land' | 'lezen' | 'les' | 'woord';

/** The pages of the first run (short: tests/helpAudio.test.ts keeps them under 20 lines a language). */
export const FIRST_PAGES: readonly HelpClipPage[] = ['route', 'raad', 'vrouw-man', 'werk', 'land'];

/** The lines, in the order of the pages. `langAsk` is "Polski?": the language's own name as a question. */
export const HELP_CLIP_KEYS: readonly { key: UiKey | 'langAsk'; page: HelpClipPage }[] = [
  { key: 'routeTitle', page: 'route' },
  { key: 'routeLearn', page: 'route' },
  { key: 'routeRules', page: 'route' },
  { key: 'langAsk', page: 'raad' },
  { key: 'langGuessYes', page: 'raad' },
  { key: 'langGuessOther', page: 'raad' },
  { key: 'genderTitle', page: 'vrouw-man' },
  { key: 'genderHint', page: 'vrouw-man' },
  { key: 'chooseSector', page: 'werk' },
  { key: 'sectorHint', page: 'werk' },
  { key: 'countryTitle', page: 'land' },
  { key: 'countryHint', page: 'land' },
];

/**
 * "Voorlezen" (src/lib/readAloud.ts): its question in the first run and in Settings, then the
 * questions of the exercises (src/components/Exercises.tsx Prompt), each with a listen button in
 * the mode and said by itself the first time its kind comes in a lesson. ("Welke is …?" has the
 * word in it: not one fixed text, so the phone's voice says it.)
 */
export const READ_ALOUD_CLIP_KEYS: readonly { key: UiKey; page: HelpClipPage }[] = [
  { key: 'readEasyTitle', page: 'lezen' },
  { key: 'readEasyHint', page: 'lezen' },
  { key: 'readEasyYes', page: 'lezen' },
  { key: 'readEasyNo', page: 'lezen' },
  ...([
    'tapToHear', 'whatDoesThisMean', 'whichPicture', 'whatDoYouHear', 'typeWhatYouHear',
    'buildSentence', 'buildListen', 'buildFront', 'buildPast', 'completeChat', 'chatWhichQuestion',
    'whatDoYouDo', 'whatDoYouSay', 'whatIsRight',
  ] as const).map((key) => ({ key, page: 'les' as const })),
];

/**
 * The meanings on the word cards and in "Wat betekent dit?" of the first topics of the course
 * (src/content/curriculum.ts units): a learner in "Voorlezen" meets them first. Every word of the
 * course would be about 40,000 characters a language; more topics can follow once these are heard.
 * 4 (was 3) since "Basis" (u.basis, 5 December 2026) came in as the third topic: its short meanings
 * (ik, jij, the numbers) are added, and "Instructies" keeps its own.
 */
export const READ_ALOUD_MEANING_UNITS = 4;

/** The words whose meaning is recorded, in course order, each once. */
export function meaningWords(): { id: string }[] {
  const seen = new Set<string>();
  return units.slice(0, READ_ALOUD_MEANING_UNITS).flatMap((u) => u.lessons.flatMap((l) => l.words)).filter((w) => !seen.has(w.id) && Boolean(seen.add(w.id)));
}

/** A word's clip name: its id without dots ("w.hallo" → "w_hallo"; a gender form keeps ".f"). */
export const meaningClipId = (wordId: string) => wordId.replace(/[^A-Za-z0-9]/g, '_');

export interface HelpClip {
  /** The file name without .mp3: the key, plus ".f", ".m" or ".x" for a form that differs by gender. */
  id: string;
  text: string;
  page: HelpClipPage;
}

/** Before the gender is known (the default form), then each gender's own form where it differs. */
const GENDERS: (Gender | undefined)[] = [undefined, 'f', 'm', 'x'];

/** The lines of one help language: each distinct text once (a form the same for all genders: one file). */
export function helpClipsFor(code: LangCode): HelpClip[] {
  const meta = languageMeta.find((l) => l.code === code);
  if (!meta) throw new Error(`Unknown help language ${code}`);
  const out: HelpClip[] = [];
  const seen = new Set<string>();
  const add = (id: string, text: string | undefined, page: HelpClipPage) => {
    const t = text?.trim();
    if (!t || seen.has(t)) return;
    seen.add(t);
    out.push({ id, text: t, page });
  };
  const langFor = (g: Gender | undefined) => {
    const lang = getHelpLanguage(code, g);
    if (!lang) throw new Error(`The pack of ${code} is not loaded`);
    return lang;
  };
  for (const { key, page } of [...HELP_CLIP_KEYS, ...READ_ALOUD_CLIP_KEYS]) {
    if (key === 'langAsk') {
      // As the guess page writes it (src/components/Screens.tsx): an Arabic question mark in right to left.
      add('langAsk', `${meta.nativeName}${meta.dir === 'rtl' ? '؟' : '?'}`, page);
      continue;
    }
    for (const g of GENDERS) add(g ? `${key}.${g}` : key, langFor(g).ui[key], page);
  }
  for (const w of meaningWords()) {
    for (const g of GENDERS) add(g ? `${meaningClipId(w.id)}.${g}` : meaningClipId(w.id), langFor(g).gloss[w.id], 'woord');
  }
  return out;
}

/** Every help language's lines. */
export function helpClipList(): Record<LangCode, HelpClip[]> {
  return Object.fromEntries(languageMeta.map((l) => [l.code, helpClipsFor(l.code)])) as Record<LangCode, HelpClip[]>;
}
