import type { Unit, Word } from '../content/types';
import type { HelpLanguage } from '../i18n/types';
import { searchKey, SEARCH_MIN } from './topicSearch';

/** At most this many words: the topics under them stay in sight. */
export const MAX_FOUND_WORDS = 5;

/** The Dutch article is not what someone looks up ("helm" finds "de helm" as an exact match). */
const noArticle = (key: string) => key.replace(/^(?:de|het|een) (?=.)/, '');
/** A text without its explanation: "the kettle (for tea)" is "the kettle". */
const plain = (text: string) => text.replace(/\([^)]*\)/g, ' ');

/** 3: the text is the word looked for; 2: one of its words is; 1: one of its words begins like it; 0: no match. */
function textScore(text: string | undefined, q: string): number {
  if (!text) return 0;
  // "to stop, to end": each meaning on its own.
  const parts = plain(text).split(/[,;/،؛]/).map((p) => noArticle(searchKey(p)).replace(/^(?:the|to|a|an) (?=.)/, ''));
  if (parts.some((p) => p === q)) return 3;
  if (parts.some((p) => ` ${p} `.includes(` ${q} `))) return 2;
  return parts.some((p) => ` ${p}`.includes(` ${q}`)) ? 1 : 0;
}

/**
 * The words of the course that match a search on "Alle onderwerpen", best first: in Dutch, in the
 * help language or in English, with or without accents and capitals. Only from the start of a word
 * ("man" does not find "maandag" before "de man", and never "handleiding"). A word that is in two
 * lessons shows once.
 */
export function searchWords(units: readonly Unit[], query: string, lang?: HelpLanguage, max = MAX_FOUND_WORDS): Word[] {
  const q = noArticle(searchKey(query));
  if (q.length < SEARCH_MIN) return [];
  const seen = new Set<string>();
  const hits: { word: Word; score: number; i: number }[] = [];
  for (const unit of units) for (const lesson of unit.lessons) for (const word of lesson.words) {
    const nl = searchKey(word.nl);
    if (seen.has(nl)) continue;
    const score = Math.max(textScore(word.nl, q) * 2, textScore(lang?.gloss[word.id], q) * 2, textScore(word.en, q) * 2 - 1);
    if (score <= 0) continue;
    seen.add(nl);
    hits.push({ word, score, i: hits.length });
  }
  return hits.sort((a, b) => b.score - a.score || a.i - b.i).slice(0, max).map((h) => h.word);
}
