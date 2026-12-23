import { allMatches } from './matches';

/** A piece of a help-language text: `nl` for a Dutch word in it. */
export interface HelpPart { text: string; nl: boolean }

/**
 * A help-language text cut at its Dutch key terms ("ask for a reference (referentie)."), so the
 * phone can say each in its own language: an Arabic voice cannot say "referentie", or skips it.
 * Whole words only, any case, as they are shown in bold (src/components/Bi.tsx withTerms). The
 * brackets and quotes around a term are left out, and pieces with nothing to say.
 */
export function helpParts(text: string, terms: readonly string[]): HelpPart[] {
  if (!terms.length) return [{ text, nl: false }];
  const esc = [...terms].sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(^|[^\\p{L}\\p{N}])(${esc.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  const parts: HelpPart[] = [];
  const add = (t: string, nl: boolean) => {
    const said = nl ? t : t.replace(/^[\s).,;:!?»”"’،؛؟።፣]+/u, '').replace(/[\s(«„“"‘]+$/u, '');
    if (/[\p{L}\p{N}]/u.test(said)) parts.push({ text: said, nl });
  };
  let last = 0;
  for (const m of allMatches(text, re)) {
    const at = (m.index ?? 0) + m[1].length;
    add(text.slice(last, at), false);
    add(m[2], true);
    last = at + m[2].length;
  }
  if (!last) return [{ text, nl: false }];
  add(text.slice(last), false);
  return parts;
}
