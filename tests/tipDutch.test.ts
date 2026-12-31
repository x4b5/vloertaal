import { beforeAll, describe, expect, it } from 'vitest';
import { ABROAD } from '../src/content/abroad';
import { cultureTips, chatWhy } from '../src/content/culture';
import { cutDutch, DUTCH_WORDS } from '../src/content/tipDutch';
import type { CultureTip } from '../src/content/tipTypes';
import { allRegionTips, anyRegionLoaded, ensureRegion } from '../src/content/regio';
import { beTaalTips, loadBeTaal } from '../src/content/taalBe';
import { helpLanguages } from '../src/i18n/all';
import { gloss } from '../src/i18n';
import { helpParts, type HelpPart } from '../src/lib/helpParts';

/**
 * The phone says the Dutch in a tip with its Dutch voice (the owner, 23 December 2026: 'Nu wordt
 * ook de Nederlandse zin in het Engels uitgesproken'). A new tip that quotes Dutch which is not in
 * src/content/tipDutch.ts yet fails here, with the words to add.
 */
interface Line { id: string; en: string; tip?: CultureTip }
let lines: Line[] = [];
const ar = helpLanguages.find((l) => l.code === 'ar')!;
const cut = (text: string, tip?: CultureTip): HelpPart[] => cutDutch(text, { tip });
const dutchOf = (parts: HelpPart[]) => parts.filter((p) => p.nl).map((p) => p.text.toLowerCase().replace(/[.,;:!?…]+$/, ''));
const restOf = (parts: HelpPart[]) => parts.filter((p) => !p.nl).map((p) => p.text).join(' | ');

beforeAll(async () => {
  await loadBeTaal();
  await ensureRegion('zl');
  const tips = [...cultureTips, ...beTaalTips, ...allRegionTips()];
  lines = tips.flatMap((tip): Line[] => [
    { id: `${tip.id}.b`, en: tip.body, tip },
    { id: tip.situation.id, en: tip.situation.en, tip },
    { id: tip.why.id, en: tip.why.en, tip },
    ...tip.options.map((o) => ({ id: o.id, en: o.en, tip })),
    ...(ABROAD[tip.id] ? [{ id: `${tip.id}.x`, en: ABROAD[tip.id], tip }] : []),
    // A chat's why: the reply's id is the tip's, with ".a".
    ...[chatWhy(`${tip.id}.a`)].flatMap((w) => (w ? [{ id: w.id, en: w.en }] : [])),
  ]);
});

describe('the Dutch in the tips is said by the Dutch voice', () => {
  it('has every tip, the Belgian and the region\'s too', () => {
    expect(beTaalTips.length).toBeGreaterThan(0);
    expect(anyRegionLoaded()).toBe(true);
    expect(lines.length).toBeGreaterThan(2500);
  });

  it('the first tip, as the owner heard it', () => {
    const tip = cultureTips.find((t) => t.id === 'c.je')!;
    expect(cut(tip.situation.en, tip)).toEqual([
      { text: 'Your new supervisor says:', nl: false },
      { text: 'Zeg maar jij, hoor!', nl: true },
      { text: 'What does she mean?', nl: false },
    ]);
  });

  it('the Dutch line of every situation, in English and in every help language', () => {
    const missed: string[] = [];
    for (const { id, en, tip } of lines) {
      const said = tip?.situation.id === id ? tip.situation.nl : undefined;
      if (!said) continue;
      const bare = said.toLowerCase().replace(/[.,;:!?…]+$/, '');
      for (const [code, text] of [['en', en], ...helpLanguages.map((l) => [l.code, gloss(id, en, l).help ?? ''])]) {
        if (text.toLowerCase().includes(bare) && !dutchOf(cut(text, tip)).includes(bare)) missed.push(`${code} ${id}: ${said}`);
      }
    }
    expect(missed).toEqual([]);
  });

  it('every quote that stays the same in the translations is Dutch (add it to DUTCH_QUOTES)', () => {
    const missed = new Set<string>();
    for (const { id, en, tip } of lines) {
      const helps = helpLanguages.map((l) => (gloss(id, en, l).help ?? '').toLowerCase());
      for (const [, q] of restOf(cut(en, tip)).matchAll(/"([^"|]+)"/g)) {
        const bare = q.toLowerCase().replace(/[\s.,;:!?…]+$/, '');
        // English on purpose: the tip on "must not" (c.mustmay).
        if (bare !== 'must not' && helps.filter((h) => h.includes(bare)).length > helps.length / 2) missed.add(`${id}: ${q}`);
      }
    }
    expect([...missed]).toEqual([]);
  });

  it('every word in Latin letters in the Arabic text is Dutch, or listed here as said the same everywhere', () => {
    // Names, abbreviations and web words the voices of all languages know.
    const same = new Set(['abonnement', 'A', 'A1', 'AED', 'AI', 'Android', 'B', 'C', 'C4', 'ChatGPT', 'CO', 'CO2', 'CV', 'eID', 'Entree', 'EX', 'feedback', 'FIFO', 'GDPR', 'Gent', 'Google Translate', 'HACCP', 'HR', 'iPhone', 'IT', 'Live Captions', 'Live Transcribe', 'lock-out', 'mentor', 'must not', 'MyMinfin', 'OK', 'OR', 'PAG-ASA', 'phishing', 'PIN', 'reachtruck', 'Sem', 'SMS', 'stage', 'Sürya', 'tempo', 'TikTok', 'toolbox', 'U2', 'USB', 'vapes', 'WhatsApp']);
    const missed = new Set<string>();
    for (const { id, en, tip } of lines) {
      const rest = restOf(cut(gloss(id, en, ar).help ?? '', tip)).replace(/[\w-]+(?:\.[\w-]+)+/g, ' ');
      for (const [w] of rest.matchAll(/[A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f0-9’'-]*(?: [A-Za-z\u00c0-\u024f0-9’'-]+)*/g)) {
        if (/\p{L}/u.test(w) && !same.has(w.replace(/-$/, ''))) missed.add(`${id}: ${w}`);
      }
    }
    expect([...missed]).toEqual([]);
  });

  it('no listed word is a word of a help language: it stands in a translation only where it is Dutch', () => {
    // Short words only: not in the English, and in one translation alone, is a word of that language.
    const alone: string[] = [];
    for (const { id, en } of lines) {
      const texts = helpLanguages.map((l) => [l.code, gloss(id, en, l).help ?? ''] as const);
      const found = texts.map(([code, t]) => [code, new Set(dutchOf(helpParts(t, DUTCH_WORDS)))] as const);
      const enHas = new Set(dutchOf(helpParts(en, DUTCH_WORDS)));
      for (const [code, words] of found) for (const w of words) {
        if (!enHas.has(w) && !DUTCH_WORDS.some((x) => x.length > 5 && x.toLowerCase() === w) && found.filter(([, o]) => o.has(w)).length < 2) alone.push(`${code} ${id}: ${w}`);
      }
    }
    expect(alone).toEqual([]);
  });
});
