import { firstSentence } from '../../src/lib/langPages';
import { packText } from '../../src/lib/pageTexts';
import { languageMeta } from '../../src/i18n/meta';
import type { LangCode } from '../../src/i18n/types';

/**
 * A poster's words in a help language: only strings the app already has in that language
 * (src/i18n/packs via packText), so a poster adds no translation of its own and a correction in
 * the app corrects the next poster too. A missing string throws: a poster must not show English
 * or Dutch by surprise.
 */
export interface PosterTexts {
  /** "Learn Dutch for work, and how work goes here" (the first-run route button). */
  title: string;
  /** "You learn Dutch with help in your own language …" (About, first sentence). */
  sub: string;
  /** The four points beside the QR code: help language, a little every day, tips, no account. */
  points: [string, string, string, string];
  /** The button text under the QR code: "Start". */
  scan: string;
  /** Over the list of topics: "What do you want to learn?" */
  learn: string;
  /** A unit's title (u.firstday …) in this language. */
  unit: (id: string) => string;
}

/** The first n sentences of a text ("No account. No name."), for Latin, Arabic and Ethiopic stops. */
export function sentences(text: string, n: number): string {
  const all = text.match(/[^.!?؟።]+[.!?؟።]+\s*/g) ?? [text];
  return all.slice(0, n).join('').trim();
}

export function nativeName(code: LangCode): string {
  const meta = languageMeta.find((l) => l.code === code);
  if (!meta) throw new Error(`posters: no language ${code}`);
  return meta.nativeName;
}

export function posterTexts(code: LangCode): PosterTexts {
  const p = packText(code);
  const gloss = (id: string) => {
    const t = p.gloss(id);
    if (t === undefined) throw new Error(`posters: ${code} has no text for ${id}`);
    return t;
  };
  return {
    title: p.ui('routeLearn'),
    sub: firstSentence(gloss('a.how.b')),
    points: [
      `${p.ui('helpLanguage')}: ${nativeName(code)}`,
      firstSentence(p.ui('toetsKeepGoing')),
      p.ui('cultureTips'),
      sentences(p.ui('gateTrust'), 2),
    ],
    scan: p.ui('start'),
    learn: p.ui('routeTitle'),
    unit: gloss,
  };
}
