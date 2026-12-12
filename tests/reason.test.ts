import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ReasonCard } from '../src/components/ReasonCard';
import { getHelpLanguage } from '../src/i18n/all';
import { ui } from '../src/i18n';
import { MAX_REASONS, OWN_MAX, REASON_AFTER, REASONS, reasonDue, withReasons } from '../src/lib/reason';
import { emptyProgress, progressFrom } from '../src/lib/progress';

/**
 * "Waarom leer jij Nederlands?" (src/lib/reason.ts; the owner's request, 8 November 2026): the
 * learner's own reason, in the spirit of motivational interviewing, asked once after a few lessons.
 */

const pl = getHelpLanguage('pl', 'f');

describe('when the reason card comes', () => {
  it(`comes after ${REASON_AFTER} lessons, not before`, () => {
    expect(reasonDue(emptyProgress, REASON_AFTER - 1)).toBe(false);
    expect(reasonDue(emptyProgress, REASON_AFTER)).toBe(true);
  });

  it('never comes back once answered or put off', () => {
    expect(reasonDue(withReasons(emptyProgress, ['kids']), 10)).toBe(false);
    expect(reasonDue(withReasons(emptyProgress, []), 10)).toBe(false);
  });
});

describe('the chosen reasons', () => {
  it('keeps all six if chosen (the owner, 12 December 2026), each once, known ones only', () => {
    expect(MAX_REASONS).toBe(REASONS.length);
    const p = withReasons(emptyProgress, ['kids', 'kids', 'nonsense' as never, 'work', 'home']);
    expect(p.reasons).toEqual(['kids', 'work', 'home']);
    expect(withReasons(emptyProgress, REASONS.map((r) => r.id)).reasons).toHaveLength(REASONS.length);
    expect(p.reasonAsked).toBe(true);
  });

  it('keeps a reason of one\'s own, trimmed and not too long; an empty one is none', () => {
    expect(withReasons(emptyProgress, [], '  Mijn opleiding  ').reasonOwn).toBe('Mijn opleiding');
    expect(withReasons(emptyProgress, ['work'], 'x'.repeat(OWN_MAX + 50)).reasonOwn).toHaveLength(OWN_MAX);
    expect('reasonOwn' in withReasons(emptyProgress, ['work'], '   ')).toBe(false);
    expect(progressFrom({ ...emptyProgress, reasonOwn: ' Mijn opleiding ', reasonAsked: true }).reasonOwn).toBe('Mijn opleiding');
    expect(progressFrom({ ...emptyProgress, reasonOwn: 42 as never }).reasonOwn).toBeUndefined();
  });

  it('leaves no empty list behind ("Later")', () => {
    expect('reasons' in withReasons(emptyProgress, [])).toBe(false);
  });

  it('survives a reload, and drops what it cannot read', () => {
    const back = progressFrom({ ...emptyProgress, reasons: ['work', 'x', 'work', 'home', 'kids'], reasonAsked: true });
    expect(back.reasons).toEqual(['work', 'home', 'kids']);
    expect(back.reasonAsked).toBe(true);
  });
});

describe('the reason card', () => {
  const html = renderToStaticMarkup(createElement(ReasonCard, { lang: pl, onDone: () => {} }));

  it('offers every reason as a toggle, in Dutch and in the help language', () => {
    for (const r of REASONS) {
      expect(html).toContain(`data-reason="${r.id}"`);
      expect(html).toContain(r.nl);
      expect(html).toContain(ui(r.key, pl).help!);
    }
    expect(html.match(/aria-pressed="false"/g)?.length).toBe(REASONS.length);
  });

  it('says to choose what fits (no "one or two"), and has a field for a reason of one\'s own', () => {
    expect(html).toContain('Kies wat bij je past.');
    expect(html).not.toContain('één of twee');
    expect(html).toMatch(/<input[^>]*class="reason-own-input"/);
    expect(html).toContain('Of schrijf je eigen reden:');
    expect(html).toContain(ui('reasonOwnLabel', pl).help!);
  });

  it('asks the question and has "Later"', () => {
    expect(html).toContain('Waarom leer jij Nederlands?');
    expect(html).toContain('Later');
  });
});
