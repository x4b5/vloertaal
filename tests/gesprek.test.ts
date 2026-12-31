import '../src/content/lessonTextsNode';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Gesprek, gesprekSteps, type GesprekAt } from '../src/components/Gesprek';
import { units } from '../src/content/curriculum';
import { GESPREKKEN } from '../src/content/gesprekken';
import { BY_NL } from '../src/content/taalBe/files';
import { beTaalCourse } from '../src/content/taalBe';
import { getHelpLanguage } from '../src/i18n';
import { hasGesprek } from '../src/lib/gesprek';
import { gesprekTurns } from '../src/lib/gesprekTurns';

const belgium = beTaalCourse(units, BY_NL);
const ids = Object.keys(GESPREKKEN);

describe('the conversations', () => {
  it('src/lib/gesprek.ts offers exactly the topics that have one', () => {
    expect(units.filter((u) => hasGesprek(u.id)).map((u) => u.id).sort()).toEqual([...ids].sort());
    expect(belgium.filter((u) => hasGesprek(u.id)).every((u) => gesprekTurns(u.id, belgium).length > 0)).toBe(true);
    expect(hasGesprek('r.u.contract')).toBe(false);
  });

  for (const [course, all] of [['Nederland', units], ['België', belgium]] as const) {
    it(`${course}: every line exists; 4 to 6 turns, both people speak, no line twice`, () => {
      for (const id of ids) {
        const turns = gesprekTurns(id, all);
        expect(turns.length, id).toBeGreaterThanOrEqual(4);
        expect(turns.length, id).toBeLessThanOrEqual(6);
        expect(turns.filter((t) => t.role === 'me').length, id).toBeGreaterThanOrEqual(2);
        expect(turns.filter((t) => t.role === 'them').length, id).toBeGreaterThanOrEqual(2);
        expect(new Set(turns.map((t) => t.line.id)).size, id).toBe(turns.length);
      }
    });
  }

  it('only lines of the topic itself or of an earlier one', () => {
    const unitOf = new Map(units.flatMap((u, i) => u.lessons.flatMap((l) => [...l.sentences, ...(l.dialogues ?? []).flatMap((d) => [d.prompt, d.reply])].map((s) => [s.id, i] as const))).reverse());
    units.forEach((u, i) => gesprekTurns(u.id, units).forEach((t) => expect(unitOf.get(t.line.id)!, `${u.id} ${t.line.id}`).toBeLessThanOrEqual(i)));
  });

  it('every line is recorded, in all four voices of the Dutch cast (no new recordings needed)', () => {
    const index = JSON.parse(readFileSync('public/audio-el/voices.json', 'utf8')) as { voices: { key: string; said: Record<string, string> }[] };
    const lines = [...new Set(ids.flatMap((id) => gesprekTurns(id, units)).map((t) => t.line.nl))];
    for (const voice of ['thijmen', 'daniel', 'ariel', 'noa']) {
      const said = new Set(Object.values(index.voices.find((v) => v.key === voice)!.said));
      expect(lines.filter((l) => !said.has(l)), voice).toEqual([]);
    }
  });
});

describe('the steps on the screen', () => {
  it('one line of the other person with the answer to it, never more', () => {
    for (const id of ids) {
      const turns = gesprekTurns(id, units);
      const steps = gesprekSteps(turns);
      expect(steps.flat()).toEqual(turns);
      for (const s of steps) expect(s.map((t) => t.role).join(' ')).toMatch(/^(them|me|them me)$/);
    }
  });
});

describe('the screen', () => {
  const turns = gesprekTurns('u.help', units);
  const draw = (at: GesprekAt, code: 'ar' | 'pl' | 'ti' = 'pl', byHeart = false) =>
    renderToStaticMarkup(createElement(Gesprek, { unitId: 'u.help', turns, lang: getHelpLanguage(code, 'x'), onBack: () => {}, onDone: () => {}, start: at, byHeart }));
  const buttons = (html: string) => (html.match(/<button[^>]*>/g) ?? []).filter((b) => !b.includes('chrome-back')).length;

  it('at most 3 things to tap, in both rounds', () => {
    for (const code of ['ar', 'pl', 'ti'] as const) for (const heart of [false, true]) for (const at of ['intro', 0, 1, 2, 'end'] as GesprekAt[]) {
      expect(buttons(draw(at, code, heart)), `${code} ${at} ${heart}`).toBeLessThanOrEqual(3);
    }
  });

  it('what was said before stays above; what comes next is not there yet', () => {
    const html = draw(1);
    expect(html).toContain('gp-past');
    expect(html).toContain('Weet je hoe dit moet?');
    expect(html).not.toContain('Begrijp je het?');
  });

  it('from memory: the own line is hidden (only its meaning), the other one is not', () => {
    const html = draw(0, 'pl', true);
    expect(html).toContain('Heb je een vraag?');
    expect(html).not.toContain('Heb je even tijd?');
    expect(html).toContain('gp-help-only');
    // A second round has no third: only Done.
    expect(buttons(draw('end', 'pl', true))).toBe(1);
  });
});
