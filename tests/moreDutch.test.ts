import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it } from 'vitest';
import { MoreDutch, MoreDutchLink } from '../src/components/MoreDutch';
import { MORE_DUTCH, moreDutchRows } from '../src/content/moreDutch';
import { getHelpLanguage, registerPack } from '../src/i18n/all';
import nlPack from '../src/i18n/packs/nl';

/**
 * "Meer Nederlands, buiten de app" (src/content/moreDutch.ts, src/components/MoreDutch.tsx): the
 * rows follow the country, the sites open safely in a new tab, and the Dutch stays short (A2).
 */
const html = (el: ReactElement) => renderToStaticMarkup(el).replace(/&#x27;/g, '’').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const pl = () => getHelpLanguage('pl')!;
const nl = () => getHelpLanguage('nl')!;
beforeAll(() => registerPack(nlPack));

describe('Meer Nederlands, buiten de app', () => {
  it('IK DOE MEE (Flanders) only in Belgium; the other rows everywhere', () => {
    expect(moreDutchRows().map((r) => r.id)).not.toContain('ikdoemee');
    expect(moreDutchRows('nl').map((r) => r.id)).not.toContain('ikdoemee');
    expect(moreDutchRows('be').map((r) => r.id)).toContain('ikdoemee');
    expect(moreDutchRows('be')).toHaveLength(MORE_DUTCH.length);
  });

  it('every site is https and opens in a new tab with rel="noopener"', () => {
    const m = html(createElement(MoreDutch, { lang: pl(), country: 'be', onBack: () => {} }));
    const links = [...m.matchAll(/<a [^>]*>/g)].map((x) => x[0]);
    const sites = MORE_DUTCH.filter((r) => r.url);
    expect(links).toHaveLength(sites.length);
    for (const r of sites) expect(r.url, r.id).toMatch(/^https:\/\//);
    for (const a of links) {
      expect(a).toContain('target="_blank"');
      expect(a).toContain('rel="noopener"');
    }
  });

  it('rows without a site have a speaker instead of a tap', () => {
    const m = html(createElement(MoreDutch, { lang: pl(), onBack: () => {} }));
    expect(m.match(/class="rh-card rh-say"/g)).toHaveLength(MORE_DUTCH.filter((r) => !r.url && !r.country).length);
  });

  it('shows the Dutch with the help language under it; Werkregels only the Dutch', () => {
    const p = html(createElement(MoreDutch, { lang: pl(), onBack: () => {} }));
    expect(p).toContain('Meer Nederlands, buiten de app');
    expect(p).toContain('Więcej niderlandzkiego, poza aplikacją');
    expect(p).toContain('Zing mee, ook als je niet alles snapt.');
    const d = html(createElement(MoreDutch, { lang: nl(), onBack: () => {} }));
    expect(d).toContain('Zing mee, ook als je niet alles snapt.');
    expect(d).not.toContain('lang="en"');
    expect(d).not.toContain('Sing along');
  });

  it('the Dutch lines are A2: sentences of at most about 12 words', () => {
    for (const r of MORE_DUTCH) {
      for (const s of r.what.split(/(?<=[.?!])\s+/)) expect(s.split(/\s+/).length, `${r.id}: ${s}`).toBeLessThanOrEqual(12);
    }
  });

  it('the link on the Hulp tab: one card, with a Dutch line in Werkregels', () => {
    expect(html(createElement(MoreDutchLink, { lang: pl(), onOpen: () => {} })).match(/class="hub-card/g)).toHaveLength(1);
    expect(html(createElement(MoreDutchLink, { lang: nl(), onOpen: () => {} }))).toContain('Zo oefen je ook buiten de app.');
  });
});
