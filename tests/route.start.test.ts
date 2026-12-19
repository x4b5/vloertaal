import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { LanguagePicker, Onboarding } from '../src/components/Screens';
import { settingsRows } from '../src/lib/settingsMenu';
import { setRulesTrack } from '../src/lib/track';

const html = (el: ReturnType<typeof createElement>) => renderToStaticMarkup(el);
afterEach(() => setRulesTrack(null));

/** The two learning routes (owner's choice, 31 October 2026). Since 2 November 2026 the first run
 *  has no page "Wat wil je leren?": "Ik spreek al (een beetje) Nederlands" is the last card of the language list. */
describe('the first page: the language, with "Ik spreek al (een beetje) Nederlands" in the list', () => {
  it('opens on the language page, also while the track is on', () => {
    setRulesTrack(true);
    const first = html(createElement(Onboarding, { onDone: () => {}, guess: null }));
    expect(first).toContain('onb-lang-list');
    expect(first).not.toContain('route-page');
    expect(first).not.toContain('Wat wil je leren?');
    setRulesTrack(false);
    expect(html(createElement(Onboarding, { onDone: () => {}, guess: null }))).not.toContain('lang-btn-dutch');
  });

  it('"Nederlands" on top of the list while the track is on (C2, 19 December 2026)', () => {
    setRulesTrack(true);
    const m = html(createElement(Onboarding, { onDone: () => {}, guess: null }));
    expect(m.indexOf('lang-btn-dutch')).toBeGreaterThan(0);
    expect(m.indexOf('lang-btn-dutch')).toBeLessThan(m.indexOf('>English<'));
  });

  // The UX round, 19 December 2026: on a phone in Polish this page comes, not the list with
  // "Nederlands" on top, so it has its own way to "Hoe goed spreek je Nederlands?".
  it('the guess page: yes, "I already speak some Dutch", other language (three, never more)', () => {
    setRulesTrack(true);
    const m = html(createElement(Onboarding, { onDone: () => {}, guess: 'pl' }));
    expect(m).toContain('lang-guess');
    expect(m.match(/class="max3-card /g)).toHaveLength(3);
    expect(m).toContain('Mówię już trochę po niderlandzku');
    expect(m.indexOf('Mówię już')).toBeLessThan(m.indexOf('Inny język'));
    setRulesTrack(false);
    const off = html(createElement(Onboarding, { onDone: () => {}, guess: 'pl' }));
    expect(off.match(/class="max3-card /g)).toHaveLength(2);
    setRulesTrack(true);
  });

  it('Settings keeps the help languages only (no Werkregels card)', () => {
    setRulesTrack(true);
    expect(html(createElement(LanguagePicker, { onPick: () => {} }))).not.toContain('Werkregels');
  });

  it('Settings › Taal en ik: the route first; in Werkregels no help-language row', () => {
    const base = { helpLang: true, gender: false, preview: false, install: false, offline: false };
    expect(settingsRows('me', { ...base, routes: true }).slice(0, 2)).toEqual(['route', 'language']);
    expect(settingsRows('me', { ...base, routes: true, rules: true })[0]).toBe('route');
    expect(settingsRows('me', { ...base, routes: true, rules: true })).not.toContain('language');
    expect(settingsRows('me', base)[0]).toBe('language');
  });
});
