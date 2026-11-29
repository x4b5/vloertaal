import { afterEach, describe, expect, it } from 'vitest';
import { cultureTips } from '../src/content/culture';
import { beTaalTips } from '../src/content/taalBe';
import { setBeTaal } from '../src/content/taalBe/live';
import { setRulesCountry } from '../src/content/rulesCourse';
import { translationPending } from '../src/content/translationPending';
import { ABUSE_LINE, ADVICE_LINE } from '../src/content/adviceLine';
import { getHelpLanguage, helpLanguageSources } from '../src/i18n/all';
import { GENDERED_LANGS, type Gender } from '../src/i18n/types';
import { BE_ABUSE_LINE, BE_ADVICE_LINE, splitClosing, tipBody } from '../src/lib/tipText';

/**
 * The closing line of a rights tip in a gendered help language (pl uk ro bg es pt fr ar ti), per
 * gender. Arabic and Tigrinya write it by gender ({ m, f, x }); x is the neutral form for "Zeg ik
 * liever niet" (and for a learner who was not asked). Before 29 November 2026 the Dutch abuse line
 * (be.closing.abuse.nl) had no x form, so the x forms of six abuse tips ended with the masculine
 * line, and the Belgian swap could only find the line in the learner's own form.
 */

const kindOf = (en: string): 'advice' | 'abuse' | undefined =>
  en.endsWith(ADVICE_LINE) || en.endsWith(BE_ADVICE_LINE) ? 'advice' : en.endsWith(ABUSE_LINE) || en.endsWith(BE_ABUSE_LINE) ? 'abuse' : undefined;
const GENDERS: (Gender | undefined)[] = ['m', 'f', 'x', undefined];
const rightsTips = cultureTips.filter((t) => kindOf(t.body) && !translationPending(`${t.id}.b`));

afterEach(() => {
  setRulesCountry('nl');
  setBeTaal(null);
});

describe('the closing line by gender', () => {
  it('has rights tips to check', () => {
    expect(rightsTips.filter((t) => kindOf(t.body) === 'abuse').length).toBeGreaterThan(5);
    expect(rightsTips.filter((t) => kindOf(t.body) === 'advice').length).toBeGreaterThan(5);
  });

  for (const code of GENDERED_LANGS) {
    it(`${code}: in Belgium every gender gets the Belgian line in its own form (x: the neutral one)`, () => {
      setRulesCountry('be');
      setBeTaal(true);
      const off: string[] = [];
      for (const g of GENDERS) {
        const lang = getHelpLanguage(code, g)!;
        // The Dutch tips (their line swapped) for every gender; the Belgian tips (their line written
        // in) for x: a Belgian tip that is one plain string is neutral as a whole, its line too.
        const tips = g === 'm' || g === 'f' ? rightsTips : [...rightsTips, ...beTaalTips.filter((t) => kindOf(t.body))];
        for (const t of tips) {
          const text = tipBody(t, lang);
          if (text.help === undefined) continue;
          const want = lang.gloss[`be.closing.${kindOf(t.body)}`];
          if (!text.help.endsWith(want)) off.push(`${code}/${g ?? '-'} ${t.id}: …${text.help.slice(-60)}`);
          // The line also comes off on its own (the tip's ⓘ in a lesson).
          if (splitClosing(text, lang).closing?.help !== want) off.push(`${code}/${g ?? '-'} ${t.id}: closing not split off`);
        }
      }
      expect(off).toEqual([]);
    });

    it(`${code}: an x form never ends with the masculine closing line where the language has a neutral one`, () => {
      const src = helpLanguageSources.find((s) => s.code === code)!;
      const masculine = ['be.closing.advice.nl', 'be.closing.abuse.nl', 'be.closing.advice', 'be.closing.abuse'].flatMap((id) => {
        const t = src.gloss[id];
        return t && typeof t !== 'string' && t.x !== undefined && t.x !== t.m ? [t.m] : [];
      });
      const off = Object.entries(src.gloss).flatMap(([id, t]) => (t && typeof t !== 'string' && t.x && masculine.some((m) => t.x!.endsWith(m)) ? [id] : []));
      expect(off).toEqual([]);
    });
  }

  it('gives the Arabic and Tigrinya abuse line a neutral x form of its own', () => {
    for (const code of ['ar', 'ti'] as const) {
      const src = helpLanguageSources.find((s) => s.code === code)!;
      for (const id of ['be.closing.abuse.nl', 'be.closing.abuse', 'be.closing.advice']) {
        const t = src.gloss[id];
        expect(typeof t === 'object' && t.x && t.x !== t.m && t.x !== t.f, `${code} ${id}`).toBe(true);
      }
    }
  });

  it('finds the line in a tip with no x form of its own (an x learner reads its masculine form)', () => {
    // ar c.housing has m and f only: the x learner reads m, closing line included.
    const src = helpLanguageSources.find((s) => s.code === 'ar')!;
    const raw = src.gloss['c.housing.b'];
    expect(typeof raw === 'object' && raw.x === undefined).toBe(true);
    const t = cultureTips.find((x) => x.id === 'c.housing')!;
    const x = getHelpLanguage('ar', 'x')!;
    const m = getHelpLanguage('ar', 'm')!;
    // The Netherlands: the line comes off as written (masculine, like the rest of the tip).
    expect(splitClosing(tipBody(t, x), x).closing?.help).toBe(m.gloss['be.closing.abuse.nl']);
    // Belgium: the Belgian line in the neutral form.
    setRulesCountry('be');
    setBeTaal(true);
    expect(tipBody(t, x).help?.endsWith(x.gloss['be.closing.abuse'])).toBe(true);
    expect(x.gloss['be.closing.abuse']).not.toBe(m.gloss['be.closing.abuse']);
  });
});
