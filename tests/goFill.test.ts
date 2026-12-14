import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { fillStartAt } from '../src/components/GoFill';
import { Result } from '../src/components/Screens';
import { getHelpLanguage } from '../src/i18n';
import { GO_DELAY_MS, GO_HOLD_MAX_MS } from '../src/lib/goHold';

describe('a button that waits fills up like a progress bar (src/components/GoFill.tsx)', () => {
  it('on a say-it card: grey until "Zeg het hardop" is done, and when it is late the fill still ends exactly when Continue opens', () => {
    // "Zeg het hardop" is done: the fill runs GO_DELAY_MS (half a second), the time Continue waits then.
    // Not done yet at the longest wait: the fill starts by itself GO_DELAY_MS before it is over.
    expect(fillStartAt(GO_HOLD_MAX_MS, GO_DELAY_MS) + GO_DELAY_MS).toBe(GO_HOLD_MAX_MS);
    expect(fillStartAt(500, GO_DELAY_MS)).toBe(0);
  });

  it('is grey and filling on the result screen first, not invisible', () => {
    const html = renderToStaticMarkup(createElement(Result, { right: 5, total: 6, newWords: 3, words: 9, lang: getHelpLanguage('pl'), onDone: () => {} }));
    expect(html).toMatch(/class="[^"]*result-go[^"]*btn-filling[^"]*"[^>]*aria-disabled="true"/);
    expect(html).toContain('class="go-fill"');
  });
});
