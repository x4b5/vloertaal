import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SectorCards, SectorGroupHead, SectorGroupList } from '../src/components/Sector';
import { askedRules, dutchFirst, guessHelpLang } from '../src/lib/langGuess';
import { Onboarding } from '../src/components/Screens';
import { sectorGroupOf, sectorGroups, sectors, type SectorChoice } from '../src/content/sectors';
import { SETTINGS_PARENT, settingsDepth, settingsRows, voiceChoiceOf, voiceRefs, type SettingsContext } from '../src/lib/settingsMenu';
import { helpLanguages, languageMeta } from '../src/i18n/all';
import { GENDERED_LANGS } from '../src/i18n/types';
import { uiEn } from '../src/i18n/types';

describe('the first-run language guess', () => {
  it('takes the first phone language that is a help language', () => {
    expect(guessHelpLang(['pl-PL', 'en-US'])).toBe('pl');
    expect(guessHelpLang(['nl-NL', 'en', 'uk-UA'])).toBe('uk');
    expect(guessHelpLang(['ar-SY'])).toBe('ar');
    expect(guessHelpLang(['ti-ER'])).toBe('ti');
    expect(guessHelpLang(['tr'])).toBe('tr');
    expect(guessHelpLang(['ro_RO'])).toBe('ro');
    expect(guessHelpLang(['bg'])).toBe('bg');
  });
  it('reads Persian set for Afghanistan as Dari, other Persian as Persian', () => {
    expect(guessHelpLang(['fa-AF'])).toBe('prs');
    expect(guessHelpLang(['prs'])).toBe('prs');
    expect(guessHelpLang(['fa-IR'])).toBe('fa');
    expect(guessHelpLang(['fa'])).toBe('fa');
  });
  it('guesses Spanish, Portuguese, French and German from any country (es-MX, pt-BR, fr-BE, de-CH)', () => {
    expect(guessHelpLang(['es-MX'])).toBe('es');
    expect(guessHelpLang(['pt-BR'])).toBe('pt');
    expect(guessHelpLang(['fr-BE'])).toBe('fr');
    expect(guessHelpLang(['de-CH'])).toBe('de');
  });
  it('gives no guess for Dutch, English or anything else (the list shows at once)', () => {
    expect(guessHelpLang(['nl-NL'])).toBeNull();
    expect(guessHelpLang(['en-GB', 'it'])).toBeNull();
    expect(guessHelpLang([])).toBeNull();
    expect(guessHelpLang(undefined)).toBeNull();
  });
  it('shows the list at once (no guess page) only when Dutch comes before any help language', () => {
    expect(dutchFirst(['nl-NL'])).toBe(true);
    expect(dutchFirst(['nl-BE', 'fr-BE'])).toBe(true);
    // English is passed over, as in the guess: a Dutch speaker with an English phone.
    expect(dutchFirst(['en-GB', 'nl-NL'])).toBe(true);
    // A help language first: its own guess ("Polski?"), Dutch stays at the bottom.
    expect(dutchFirst(['pl-PL', 'nl-NL'])).toBe(false);
    expect(dutchFirst(['en-US'])).toBe(false);
    expect(dutchFirst([])).toBe(false);
    expect(dutchFirst(undefined)).toBe(false);
  });
  it('a phone set to Dutch: the list at once, "Ik spreek al wat Nederlands" under it, as on every other phone', () => {
    const page = renderToStaticMarkup(createElement(Onboarding, { onDone: () => {}, guess: 'pl', dutch: true, rulesTop: false }));
    // "Ik spreek al wat Nederlands" under the list (the owner, 19 December 2026).
    expect(page).toContain('lang-btn-dutch');
    // Every language in the list, in its own script; no guess page in between.
    expect(page).toContain('Polski');
    expect(page).toContain('العربية');
    expect(page.indexOf('lang-btn-dutch')).toBeGreaterThan(page.indexOf('Polski'));
    // The first page: no back arrow.
    expect(page).not.toContain('chrome-back');
    // Without Dutch first the same list.
    const plain = renderToStaticMarkup(createElement(Onboarding, { onDone: () => {}, guess: null, dutch: false, rulesTop: false }));
    expect(plain.indexOf('lang-btn-dutch')).toBeGreaterThan(plain.indexOf('Polski'));
  });
  it('the link vloertaal.nl/?taal=nl asked for Werkregels: straight to "Hoe goed spreek je Nederlands?"', () => {
    expect(askedRules('?taal=nl')).toBe(true);
    expect(askedRules('?taal=NL')).toBe(true);
    expect(askedRules('?taal=pl')).toBe(false);
    expect(askedRules('?les=u.do')).toBe(false);
    expect(askedRules('')).toBe(false);
    const page = renderToStaticMarkup(createElement(Onboarding, { onDone: () => {}, guess: 'pl', dutch: false, rulesTop: true }));
    expect(page).toContain('dutch-level');
    expect(page).toContain('Hoe goed spreek je Nederlands?');
    expect(page.match(/class="max3-card /g)).toHaveLength(3);
    // Back goes to the list of languages.
    expect(page).toContain('chrome-back');
  });
  it('every guess can be asked in its own language', () => {
    for (const l of helpLanguages) {
      expect(l.ui.langGuessYes, l.code).toBeTruthy();
      expect(l.ui.langGuessOther, l.code).toBeTruthy();
    }
  });
  it('the language list (loaded before any pack) matches the packs', () => {
    expect(languageMeta.map((m) => m.code)).toEqual(helpLanguages.map((l) => l.code));
    for (const l of helpLanguages) {
      const m = languageMeta.find((x) => x.code === l.code)!;
      expect({ name: m.name, nativeName: m.nativeName, dir: m.dir, reviewed: m.reviewed, gendered: m.gendered }, l.code)
        .toEqual({ name: l.name, nativeName: l.nativeName, dir: l.dir, reviewed: l.reviewed, gendered: (GENDERED_LANGS as readonly string[]).includes(l.code) });
      expect(m.ui, l.code).toEqual({ chooseLanguage: l.ui.chooseLanguage, langGuessYes: l.ui.langGuessYes, langGuessOther: l.ui.langGuessOther, langGuessDutch: l.ui.langGuessDutch, privacyLink: l.ui.privacyLink, appTagline: l.ui.appTagline, loadFailed: l.ui.loadFailed, retry: l.ui.retry, routeTitle: l.ui.routeTitle, routeLearn: l.ui.routeLearn, routeRules: l.ui.routeRules });
    }
  });
  it('the route page asks a question in every language ("Wat wil je leren?", not "leerroute")', () => {
    for (const m of languageMeta) expect(m.ui.routeTitle, m.code).toMatch(/[?؟፧]\s*$/);
  });
});

describe('the sector in two steps', () => {
  // Since 30 October 2026 (owner's decision): step 1 is a list of one kind of row, the three
  // kinds of work and "Weet ik nog niet" (the list exception of max 3); step 2 the three sectors
  // of a group. "Iets anders" is gone.
  // With Winkel (31 October 2026) a fourth group: "Winkel en horeca"; "Winkel, horeca en recreatie"
  // since Hotel en recreatie (4 December 2026). At most 3 sectors per group (max-3 on step 2).
  // Groen and Facilitair (23 November 2026, the owner's choice): Facilitair joined "Zorg en service",
  // Groen had a fifth group, "Buiten werken". With Beveiliging, Voedingsindustrie, Afval en recycling
  // and Kinderopvang (the same day, the owner's table) six groups: Tuinbouw moved to "Buiten werken",
  // "Zorg en service" became "Zorg en kinderen", and "Service en veiligheid" is new. Dieren (4 December
  // 2026) joined it: "Zorg, kinderen en dieren".
  it('puts every sector in exactly one of six groups, at most three per group', () => {
    const all = sectorGroups.flatMap((g) => g.sectors);
    expect(sectorGroups.map((g) => g.id)).toEqual(['build', 'make', 'outdoor', 'care', 'service', 'shop']);
    expect(all).toHaveLength(new Set(all).size);
    expect([...all].sort()).toEqual(sectors.map((s) => s.id).sort());
    for (const g of sectorGroups) {
      expect(g.sectors.length, g.id).toBeGreaterThanOrEqual(2);
      expect(g.sectors.length, g.id).toBeLessThanOrEqual(3);
    }
    expect(sectorGroups.find((g) => g.id === 'build')!.sectors).toEqual(['construction', 'technical', 'garage']);
    expect(sectorGroups.find((g) => g.id === 'make')!.sectors).toEqual(['production', 'food', 'logistics']);
    expect(sectorGroups.find((g) => g.id === 'outdoor')!.sectors).toEqual(['green', 'horticulture', 'waste']);
    expect(sectorGroups.find((g) => g.id === 'care')!.sectors).toEqual(['care', 'childcare', 'animals']);
    expect(sectorGroups.find((g) => g.id === 'service')!.sectors).toEqual(['cleaning', 'facility', 'security']);
    expect(sectorGroups.find((g) => g.id === 'shop')!.sectors).toEqual(['retail', 'hospitality', 'recreation']);
    expect(sectorGroups.map((g) => g.nl)).toEqual(['Bouw en techniek', 'Maken en verplaatsen', 'Buiten werken', 'Zorg, kinderen en dieren', 'Service en veiligheid', 'Winkel, horeca en recreatie']);
    for (const g of sectorGroups) expect(uiEn[g.key]).toBeTruthy();
    expect(Object.keys(uiEn)).not.toContain('sectorGroupOther');
  });
  const rows = (html: string) => html.match(/class="set-row sector-group-row/g)?.length ?? 0;
  it('shows step 1 as one list of seven rows of one kind, "Weet ik nog niet" last', () => {
    const html = renderToStaticMarkup(createElement(SectorGroupList, { onGroup: () => {}, onNotSure: () => {} }));
    expect(html.match(/<ul /g)).toHaveLength(1);
    expect(rows(html)).toBe(7);
    expect(html.match(/<button/g)).toHaveLength(7);
    expect(html).not.toContain('max3-card');
    for (const nl of ['Bouw en techniek', 'Maken en verplaatsen', 'Buiten werken', 'Zorg, kinderen en dieren', 'Service en veiligheid', 'Winkel, horeca en recreatie']) expect(html).toContain(nl);
    expect([...html.matchAll(/data-group="(\w+)"/g)].map((m) => m[1])).toEqual(['build', 'make', 'outdoor', 'care', 'service', 'shop', 'none']);
    // The six groups lead on (a chevron), "Weet ik nog niet" does not.
    expect(html.match(/set-row-chev/g)).toHaveLength(6);
    // The Dutch labels carry their language.
    expect(html).toContain('<span class="set-row-nl" lang="nl">Weet ik nog niet</span>');
  });
  it('marks the current choice on step 1: its group, or "Weet ik nog niet" for none', () => {
    const marked = (current?: SectorChoice) => {
      const html = renderToStaticMarkup(createElement(SectorGroupList, { current, onGroup: () => {}, onNotSure: () => {} }));
      return [...html.matchAll(/data-group="(\w+)" aria-current="true"/g)].map((m) => m[1]);
    };
    expect(marked('none')).toEqual(['none']);
    expect(marked('construction')).toEqual(['build']);
    expect(marked('technical')).toEqual(['build']);
    expect(marked('garage')).toEqual(['build']);
    expect(marked('production')).toEqual(['make']);
    expect(marked('logistics')).toEqual(['make']);
    // Tuinbouw moved to "Buiten werken" (23 November 2026): a learner who chose it keeps the sector.
    expect(marked('horticulture')).toEqual(['outdoor']);
    expect(marked('cleaning')).toEqual(['service']);
    expect(marked('facility')).toEqual(['service']);
    expect(marked('green')).toEqual(['outdoor']);
    expect(marked('food')).toEqual(['make']);
    expect(marked('waste')).toEqual(['outdoor']);
    expect(marked('care')).toEqual(['care']);
    expect(marked('childcare')).toEqual(['care']);
    expect(marked('security')).toEqual(['service']);
    expect(marked(undefined)).toEqual([]);
  });
  it('offers the three sectors of a group on step 2, with the current one picked', () => {
    const html = renderToStaticMarkup(createElement(SectorCards, { group: 'build', current: 'garage', onPick: () => {} }));
    expect(html.match(/class="max3-card /g)).toHaveLength(3);
    for (const nl of ['Bouw', 'Techniek', 'Garage']) expect(html).toContain(`lang="nl">${nl}<`);
    expect(html.match(/aria-checked="true"/g)).toHaveLength(1);
    expect(html).not.toContain('Weet ik nog niet');
  });
  it('gives step 2 a heading that can take the focus', () => {
    const html = renderToStaticMarkup(createElement(SectorGroupHead, { group: 'make' }));
    expect(html).toMatch(/^<h3 tabindex="-1" class="max3-crumb sector-group-head">/);
    expect(html).toContain('Making &amp; moving');
    expect(renderToStaticMarkup(createElement(SectorGroupHead, { group: 'build', level: 2 }))).toMatch(/^<h2 /);
  });
  it('finds the group of a sector, none for "not sure yet"', () => {
    expect(sectorGroupOf('construction')).toBe('build');
    expect(sectorGroupOf('technical')).toBe('build');
    expect(sectorGroupOf('garage')).toBe('build');
    expect(sectorGroupOf('production')).toBe('make');
    expect(sectorGroupOf('horticulture')).toBe('outdoor');
    expect(sectorGroupOf('cleaning')).toBe('service');
    expect(sectorGroupOf('childcare')).toBe('care');
    expect(sectorGroupOf('none')).toBeUndefined();
    expect(sectorGroupOf(undefined)).toBeUndefined();
  });
});

describe('Settings as a menu of three', () => {
  const ctx: SettingsContext = { helpLang: true, gender: true, preview: false, install: false, offline: true };
  it('has three lists, each setting one level below its list, the second sector step below the first', () => {
    expect(settingsDepth(undefined)).toBe(0);
    expect(settingsDepth('me')).toBe(1);
    expect(settingsDepth('voice')).toBe(2);
    expect(settingsDepth('sector-make')).toBe(3);
    expect(settingsDepth('sector-build')).toBe(3);
    const roots = Object.entries(SETTINGS_PARENT).filter(([, p]) => p === null).map(([k]) => k);
    expect(roots.sort()).toEqual(['lessons', 'me', 'phone']);
  });
  it('lists the owner\'s settings per row', () => {
    expect(settingsRows('me', ctx)).toEqual(['language', 'gender', 'sector', 'country', 'english', 'certificates', 'kaart']);
    expect(settingsRows('lessons', ctx)).toEqual(['sound', 'reading', 'text', 'voice', 'tempo', 'wordtime', 'speaking', 'writing', 'theme', 'sfeer', 'toets']);
    expect(settingsRows('phone', ctx)).toEqual(['offline', 'reminder', 'backup', 'counting', 'reset']);
  });
  it('leaves out what does not apply, and offers unlocking in the preview', () => {
    const none = { helpLang: false, gender: false, preview: true, install: true, offline: false };
    expect(settingsRows('me', none)).toEqual(['language', 'sector', 'country', 'certificates', 'kaart']);
    expect(settingsRows('phone', none)).toEqual(['unlock', 'reminder', 'install', 'backup', 'counting', 'reset']);
  });
  it('offers the voice as Automatic, a woman or a man', () => {
    const rec = [{ key: 'thijmen', gender: 'male' }, { key: 'daniel', gender: 'male' }, { key: 'ariel', gender: 'female' }];
    expect(voiceRefs(rec)).toEqual({ f: 'piper:ariel', m: 'piper:thijmen' });
    expect(voiceChoiceOf(null, rec)).toBe('auto');
    expect(voiceChoiceOf('piper:daniel', rec)).toBe('m');
    expect(voiceChoiceOf('piper:ariel', rec)).toBe('f');
    expect(voiceChoiceOf('Google Nederlands', rec)).toBeNull();
    expect(voiceRefs([])).toEqual({});
  });
});

describe('the language list', () => {
  it('shows the help languages in alphabetical order of their English name, before English and Nederlands', async () => {
    const { LanguagePicker } = await import('../src/components/Screens');
    const html = renderToStaticMarkup(createElement(LanguagePicker, { onPick: () => {} }));
    const byEnglish = [...languageMeta].sort((a, b) => a.name.localeCompare(b.name, 'en'));
    const at = byEnglish.map((m) => html.indexOf(`>${m.nativeName}<`));
    expect(at.every((x) => x > 0)).toBe(true);
    expect(at).toEqual([...at].sort((a, b) => a - b));
    expect(byEnglish[0].code).toBe('ar');
    expect(byEnglish[1].code).toBe('bg');
  });
});
