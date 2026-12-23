import list from './sources.json';
import sourceOf from './sourceOf.json';

/**
 * Where a statement of the app can be read: the official page behind a tip ("Zo werkt het hier")
 * or a rule (Werkregels). The owner's request, 23 December 2026: a source with every statement
 * that has one, with its date, so a learner or coach can see whether it is still up to date.
 *
 * - sources.json: the pages, each once. `updated` is the date the page itself gives (left out
 *   when it gives none), `checked` the day we last compared our text with the page.
 * - sourceOf.json: which pages belong to which tip (`c.contract`) or rule card
 *   (`r.l.contract.2.ru1`), the most important one first.
 *
 * Only official pages (the government, a law, an inspectorate, a benefits office), and only a
 * page that was opened and says what our text says: never a guess. A custom ("the birthday person
 * brings the cake") has no official page, and then the app shows no source.
 * `npm run sources` says which pages changed since `updated` (scripts/check-sources.mjs).
 */
export interface Source {
  org: string;
  /** The page's own title, in the page's language. */
  title: string;
  url: string;
  /** YYYY-MM-DD, the page's own date. */
  updated?: string;
  /** YYYY-MM-DD, the day we compared our text with it. */
  checked: string;
}

export const SOURCES: Record<string, Source> = list;
export const SOURCE_OF: Record<string, string[]> = sourceOf;

/** A Belgian page (.be): the national sites say what counts in one country only. */
export const isBelgian = (source: Source): boolean => new URL(source.url).hostname.endsWith('.be');

/**
 * The pages of a tip or a rule card, or none. A Dutch tip that plays in Belgium too (most tips do)
 * can have pages of both countries: `country` keeps those of the country the learner works in.
 */
export const sourcesOf = (id: string, country?: 'nl' | 'be'): Source[] => {
  const all = (SOURCE_OF[id] ?? []).flatMap((key) => SOURCES[key] ?? []);
  return country ? all.filter((s) => isBelgian(s) === (country === 'be')) : all;
};
