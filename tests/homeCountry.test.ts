import { afterEach, describe, expect, it } from 'vitest';
import { borderLesson, countryOfUnit, homeOf, isLivingUnit, LIVING_UNITS } from '../src/content/country';
import { courseUnits, registerRulesCourse } from '../src/content/courses';
import { playLesson, taalCourseUnits, units } from '../src/content/curriculum';
import { sourcesHere, taalTips, tipForLesson } from '../src/content/culture';
import { isBeId, nlId } from '../src/content/regels/be/ids';
import { beCourseUnits } from '../src/content/regels/be';
import { rulesUnits, sectorRulesUnits } from '../src/content/regels';
import { toCourseUnits } from '../src/content/regels/course';
import { setRulesCountry } from '../src/content/rulesCourse';
import { lessonNlOnly, lifeThemeHere, taalBeLesson, tipNlOnly, unitNlOnly } from '../src/content/taalBe';
import { isTaalBeId } from '../src/content/taalBe/ids';
import { THEME_UNITS } from '../src/content/themes';
import { asksHome, homeChoiceOf, homeFields, lessonHere } from '../src/lib/home';
import { emptyProgress, type Progress } from '../src/lib/progress';
import { tipBody } from '../src/lib/tipText';

/**
 * Living in one country and working in the other (the owner, 23 December 2026: lives in
 * Zuid-Limburg, works in Belgium, and got every lesson about living in Belgium). Lessons about work
 * follow the country of work, lessons about living the country of living; Zuid-Limburg is Dutch.
 */
registerRulesCourse(toCourseUnits([...rulesUnits, ...sectorRulesUnits]), beCourseUnits());
afterEach(() => setRulesCountry('nl'));

const living = (id: string) => isLivingUnit(id);
const PAIRS = [['nl', 'nl'], ['nl', 'be'], ['be', 'nl'], ['be', 'be']] as const;

describe('two countries: work and living', () => {
  it('the units about living are the theme "Leven in Nederland", without the region', () => {
    const theme = [...THEME_UNITS['theme.life'].taal, ...THEME_UNITS['theme.life'].regels].filter((id) => !id.startsWith('rg.'));
    expect([...LIVING_UNITS].sort()).toEqual(theme.sort());
    expect(living('be.u.society')).toBe(true);
    expect(living('r.be.geld')).toBe(true);
    expect(living('u.contract')).toBe(false);
  });

  it.each(PAIRS)('works in %s, lives in %s: every unit comes from its own country', (work, home) => {
    // Each country's whole course, to compare with.
    setRulesCountry('nl', 'nl');
    const nl = { taal: courseUnits('taal'), regels: courseUnits('regels') };
    setRulesCountry('be', 'be');
    const be = { taal: courseUnits('taal'), regels: courseUnits('regels') };
    setRulesCountry(work, home);
    for (const track of ['taal', 'regels'] as const) {
      const here = courseUnits(track);
      expect(here.map((u) => nlId(u.id))).toEqual(nl[track].map((u) => u.id));
      here.forEach((u, i) => expect(u, u.id).toBe(((living(u.id) ? home : work) === 'be' ? be : nl)[track][i]));
      // The same list on every call (the caches of today's review compare it).
      expect(courseUnits(track)).toBe(here);
    }
  });

  it('lives in Zuid-Limburg, works in Belgium: no Belgian lesson about living, Belgian lessons about work', () => {
    const p: Progress = { ...emptyProgress, country: 'be', region: 'zl' };
    // Also when it was chosen before the question existed: nothing to ask again.
    expect(homeOf(p)).toBe('nl');
    expect(asksHome(p, 'l.bsn')).toBe(false);
    setRulesCountry(p.country, homeOf(p));
    const all = [...courseUnits('taal'), ...courseUnits('regels')];
    for (const u of all.filter((x) => living(x.id))) {
      expect(isTaalBeId(u.id) || isBeId(u.id), u.id).toBe(false);
      for (const x of u.lessons.flatMap((l) => [...l.words, ...l.sentences])) expect(isTaalBeId(x.id), x.id).toBe(false);
      expect(unitNlOnly(u.id), u.id).toBe(false);
      for (const l of u.lessons) expect(lessonNlOnly(l.id), l.id).toBe(false);
    }
    expect(all.some((u) => u.id === 'r.be.loon')).toBe(true);
    expect(taalCourseUnits().find((u) => u.id === 'u.pay')!.lessons[0].words.some((w) => isTaalBeId(w.id))).toBe(true);
    expect(lifeThemeHere()).toBe('nl');
    expect(countryOfUnit('rg.zl.u')).toBe('nl');
  });

  it('the tips, their closing line and their sources follow their lesson', () => {
    setRulesCountry('be', 'nl');
    expect(tipForLesson('l.bsn')!.id).toBe('c.bsn');
    expect(tipForLesson('l.payslip')!.id).toBe('be.c.payslip');
    for (const t of taalTips()) {
      if (t.lessonId.startsWith('be.')) continue;
      if (!taalBeLesson(t.lessonId)) {
        expect(isTaalBeId(t.id), t.id).toBe(false);
        expect(tipBody(t).en, t.id).toBe(t.body);
        expect(tipNlOnly(t), t.id).toBe(false);
      } else if (!tipNlOnly(t)) expect(tipBody(t).en, t.id).not.toContain('Juridisch Loket');
    }
    const forNl = sourcesHere('c.scams');
    setRulesCountry('nl', 'nl');
    expect(sourcesHere('c.scams')).toEqual(forNl);
    // And the other way round: living in Belgium.
    setRulesCountry('nl', 'be');
    expect(tipForLesson('l.bsn')!.id).toBe('be.c.bsn');
    expect(tipForLesson('l.payslip')!.id).toBe('c.payslip');
    expect(lifeThemeHere()).toBe('be');
    expect(unitNlOnly('u.findhome')).toBe(true);
    expect(lessonNlOnly('l.ww')).toBe(false);
  });

  it('every lesson of a mixed course plays, its mixed reviews too', () => {
    for (const [work, home] of PAIRS) {
      setRulesCountry(work, home);
      const lessons = taalCourseUnits().flatMap((u) => u.lessons);
      const done = Object.fromEntries(lessons.map((l) => [l.id, true]));
      for (const l of lessons) expect(playLesson(l.id, done)?.lesson.words.length, `${work}/${home} ${l.id}`).toBeGreaterThan(0);
    }
    expect(units.length).toBe(taalCourseUnits().length);
  });
});

describe('"Waar woon je?"', () => {
  it('comes before a lesson about living, once, and never before one about work', () => {
    const p: Progress = { ...emptyProgress, country: 'be' };
    for (const id of ['l.bsn', 'be.l.council', 'l.groceries', 'r.l.geld.1', 'r.be.l.geld.1'].filter((x) => playLesson(x, {}))) expect(asksHome(p, id), id).toBe(true);
    for (const id of ['l.hello', 'l.payslip', 'r.l.loon.1']) expect(asksHome(p, id), id).toBe(false);
    for (const c of ['nl', 'zl', 'be'] as const) expect(asksHome({ ...p, ...homeFields(c) }, 'l.bsn'), c).toBe(false);
  });

  it('Zuid-Limburg is a part of the Netherlands, and Belgium takes the region away', () => {
    expect(homeFields('zl')).toEqual({ home: 'nl', region: 'zl' });
    expect(homeFields('be')).toEqual({ home: 'be', region: 'none' });
    expect(homeOf({ country: 'be', home: 'be', region: 'zl' })).toBe('nl');
    expect(homeOf({ country: 'be' })).toBe('be');
    expect(homeOf({ country: 'be', home: 'nl', region: 'none' })).toBe('nl');
    expect(homeOf({})).toBe('nl');
    for (const c of ['nl', 'zl', 'be'] as const) expect(homeChoiceOf(homeFields(c))).toBe(c);
    expect(homeChoiceOf({ country: 'be', region: 'none' })).toBeUndefined();
  });

  it('after the answer the lesson is the one of that country', () => {
    setRulesCountry('nl', 'be');
    expect(lessonHere('l.council')).toBe('be.l.council');
    expect(lessonHere('r.l.geld.1')).toBe('r.be.l.geld.1');
    expect(lessonHere('l.hello')).toBe('l.hello');
    setRulesCountry('be', 'nl');
    expect(lessonHere('be.l.council')).toBe('l.council');
  });
});

describe('the line to the GrensInfoPunt', () => {
  it('only for who lives in one country and works in the other, at lessons that exist', () => {
    const lessons = () => [...courseUnits('taal'), ...courseUnits('regels')].flatMap((u) => u.lessons).filter((l) => borderLesson(l.id)).map((l) => nlId(l.id));
    expect(lessons()).toEqual([]);
    setRulesCountry('be', 'be');
    expect(lessons()).toEqual([]);
    for (const [work, home] of [['be', 'nl'], ['nl', 'be']] as const) {
      setRulesCountry(work, home);
      expect(lessons().sort()).toEqual(['l.childmoney', 'l.dentist', 'l.insurance', 'l.letters', 'l.taxes', 'l.ww', 'r.l.geld.1', 'r.l.geld.2', 'r.l.geld.3', 'r.l.geld.5', 'r.l.geld.8']);
    }
  });
});
