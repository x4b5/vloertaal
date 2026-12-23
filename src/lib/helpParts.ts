import { allMatches } from './matches';

/** A piece of a help-language text: `nl` for a Dutch word in it. */
export interface HelpPart { text: string; nl: boolean }

const esc = (words: readonly string[]) =>
  [...words].sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
/** A letter Dutch is written with, or a digit: an Arabic article may stand against a Dutch word ("الـWW"). */
const LATIN = 'A-Za-z\\u00c0-\\u024f0-9';

/**
 * A help-language text cut at the Dutch in it ("ask for a reference (referentie)."), so the
 * phone can say each in its own language: an Arabic voice cannot say "referentie", or skips it.
 * `terms`: whole words, any case, but not in a web address (werk.nl). `quotes`: only between
 * quotation marks, with their end mark: 'He says: "Kun je komen?"'. The brackets and quotes
 * around the Dutch are left out, and pieces with nothing to say.
 */
export function helpParts(text: string, terms: readonly string[], quotes: readonly string[] = []): HelpPart[] {
  const kinds: string[] = [];
  if (quotes.length) kinds.push(`(?:[«‹]\\s*|[„“”"'‘’])(?<quote>(?:${esc(quotes)})(?:\\s*[.,;:!?…]+)?)(?=\\s*[»›]|[“”"'’])`);
  if (terms.length) kinds.push(`(?<term>${esc(terms)})(?!\\.?[${LATIN}])`);
  if (!kinds.length) return [{ text, nl: false }];
  const re = new RegExp(`(?:^|[^${LATIN}])(?:${kinds.join('|')})`, 'giu');
  const parts: HelpPart[] = [];
  const add = (t: string, nl: boolean) => {
    const said = nl ? t : t.replace(/^[\s).,;:!?»”"’،؛؟።፣]+/u, '').replace(/[\s(«„“"‘]+$/u, '');
    if (/[\p{L}\p{N}]/u.test(said)) parts.push({ text: said, nl });
  };
  let last = 0;
  for (const m of allMatches(text, re)) {
    const dutch = m.groups?.quote ?? m.groups?.term ?? '';
    const end = (m.index ?? 0) + m[0].length;
    add(text.slice(last, end - dutch.length), false);
    add(dutch, true);
    last = end;
  }
  if (!last) return [{ text, nl: false }];
  add(text.slice(last), false);
  return parts;
}
