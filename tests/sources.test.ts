import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { SourceNote } from '../src/components/SourceNote';
import { setRulesCountry } from '../src/content/rulesCourse';
import { cultureTips, sourcesHere } from '../src/content/culture';
import { rulesUnits, sectorRulesUnits } from '../src/content/regels';
import { beRulesUnits, beSectorRulesUnits } from '../src/content/regels/be';
import { isBelgian, SOURCE_OF, SOURCES } from '../src/content/sources';
import { beTaalTips, loadBeTaal } from '../src/content/taalBe';
import { loadTips } from '../src/lib/tips';

/** "Bron": the official page behind a tip or a rule card (src/content/sources, docs/bronnen.md). */

const json = (x: unknown): string => JSON.stringify(x);
/** Every id written in the content: a source may only belong to something the learner can see. */
const written = (): string => json([cultureTips, beTaalTips, rulesUnits, sectorRulesUnits, beRulesUnits, beSectorRulesUnits]);

/** Government, inspectorates and benefits offices only: a new site needs a look at who runs it. */
const OFFICIAL = [
  'werk.belgie.be',
  'www.arboportaal.nl',
  'www.autoriteitpersoonsgegevens.nl',
  'www.belastingdienst.nl',
  'www.digid.nl',
  'www.huurcommissie.nl',
  'www.nlarbeidsinspectie.nl',
  'www.nvwa.nl',
  'www.rijksoverheid.nl',
  'www.rivm.nl',
  'www.riziv.fgov.be',
  'www.rva.be',
  'www.socialsecurity.be',
  'www.unia.be',
  'www.uwv.nl',
  'www.vdab.be',
  'www.vlaanderen.be',
];

const DAY = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

beforeAll(() => Promise.all([loadTips(), loadBeTaal()]));
afterAll(() => setRulesCountry('nl'));

describe('the list of sources', () => {
  it('gives sources only to tips and rules that exist', () => {
    const all = written();
    expect(Object.keys(SOURCE_OF).filter((id) => !all.includes(`"id":"${id}"`))).toEqual([]);
  });

  it('names only pages in the list, each page is used, and no statement names a page twice', () => {
    const used = Object.values(SOURCE_OF).flat();
    expect(used.filter((key) => !SOURCES[key])).toEqual([]);
    expect(Object.keys(SOURCES).filter((key) => !used.includes(key))).toEqual([]);
    for (const [id, keys] of Object.entries(SOURCE_OF)) {
      expect(keys.length, id).toBeGreaterThan(0);
      expect(new Set(keys).size, id).toBe(keys.length);
    }
  });

  it('has official pages only, each once, with a title and real dates', () => {
    const urls = Object.values(SOURCES).map((s) => s.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const [key, s] of Object.entries(SOURCES)) {
      expect(s.url, key).toMatch(/^https:\/\//);
      expect(OFFICIAL, key).toContain(new URL(s.url).hostname);
      expect(s.org && s.title, key).toBeTruthy();
      expect(s.checked, key).toMatch(DAY);
      if (s.updated) {
        expect(s.updated, key).toMatch(DAY);
        expect(s.updated <= s.checked, key).toBe(true);
      }
    }
  });

  it('gives Belgian rules and tips Belgian pages, and Dutch rules Dutch pages', () => {
    for (const [id, keys] of Object.entries(SOURCE_OF)) {
      if (id.startsWith('c.')) continue;
      for (const key of keys) expect(isBelgian(SOURCES[key]), `${id}: ${key}`).toBe(/^(be\.|r\.be\.)/.test(id));
    }
  });
});

describe('the country of the learner', () => {
  it('shows a Dutch tip with the pages of the country the learner works in', () => {
    const both = Object.entries(SOURCE_OF).find(([id, keys]) =>
      id.startsWith('c.') && new Set(keys.map((k) => isBelgian(SOURCES[k]))).size === 2 && id !== 'c.permit')![0];
    setRulesCountry('nl');
    expect(sourcesHere(both).length).toBeGreaterThan(0);
    expect(sourcesHere(both).some(isBelgian)).toBe(false);
    setRulesCountry('be');
    expect(sourcesHere(both).length).toBeGreaterThan(0);
    expect(sourcesHere(both).every(isBelgian)).toBe(true);
    setRulesCountry('nl');
  });
});

describe('"Bron" on the screen', () => {
  const show = (id: string): string => renderToStaticMarkup(createElement(SourceNote, { id }));

  it('is closed at first, and holds the page, the link and the dates', () => {
    const html = show('r.l.horeca.2.ru1');
    expect(html).toMatch(/^<details class="[^"]*source-note"><summary/);
    expect(html).toContain('href="https://www.rijksoverheid.nl/');
    expect(html).toContain('target="_blank"');
    expect(html).not.toContain('{date}');
  });

  it('is not there when a statement has no official page', () => {
    expect(cultureTips.some((t) => t.id === 'c.names')).toBe(true);
    expect(show('c.names')).toBe('');
    expect(show('not-a-tip')).toBe('');
  });
});
