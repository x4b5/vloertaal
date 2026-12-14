import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { hurryRate } from '../src/components/GoFill';
import { Result } from '../src/components/Screens';
import { getHelpLanguage } from '../src/i18n';
import { GO_DELAY_MS, GO_HOLD_MAX_MS } from '../src/lib/goHold';

describe('a button that waits fills up like a progress bar (src/components/GoFill.tsx)', () => {
  it('hurries from where it is, so it is full exactly when the wait turns out shorter', () => {
    // "Zeg het hardop" showed after 1 s of the longest wait (3 s): Continue comes 0.8 s later.
    const rate = hurryRate(GO_HOLD_MAX_MS, 1000, GO_DELAY_MS);
    expect((GO_HOLD_MAX_MS - 1000) / rate).toBeCloseTo(GO_DELAY_MS);
    // Almost full already: no hurry (never slower).
    expect(hurryRate(GO_HOLD_MAX_MS, 2500, GO_DELAY_MS)).toBe(1);
  });

  it('is grey and filling on the result screen first, not invisible', () => {
    const html = renderToStaticMarkup(createElement(Result, { right: 5, total: 6, newWords: 3, words: 9, lang: getHelpLanguage('pl'), onDone: () => {} }));
    expect(html).toMatch(/class="[^"]*result-go[^"]*btn-filling[^"]*"[^>]*aria-disabled="true"/);
    expect(html).toContain('class="go-fill"');
  });
});
