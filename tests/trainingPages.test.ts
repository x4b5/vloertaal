import { describe, expect, it } from 'vitest';
import { llmsTxt } from '../src/lib/geoPages';
import { COACH_PATH } from '../src/lib/paths';
import { sitemap } from '../src/lib/sitemap';
import { coachPage } from '../src/lib/coachPage';
import { SECTOR_PAGES, sectorPage } from '../src/lib/sectorPages';
import { TRAINING_FAQ, TRAINING_PAGES, trainingPage, trainingSectorPage } from '../src/lib/trainingPages';

describe('language training pages for employers', () => {
  for (const p of TRAINING_PAGES) {
    const html = p.id ? trainingSectorPage(p.id) : trainingPage();
    it(`${p.path} is a complete page that can be found`, () => {
      expect(html).toContain(`<link rel="canonical" href="https://vloertaal.nl${p.path}" />`);
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(/<title>(.*?)<\/title>/.exec(html)![1].length).toBeLessThanOrEqual(60);
      expect(/<meta name="description" content="(.*?)"/.exec(html)![1].length).toBeLessThanOrEqual(160);
      expect(html).toContain(`href="${COACH_PATH}"`);
      expect(sitemap()).toContain(`<loc>https://vloertaal.nl${p.path}</loc>`);
      expect(llmsTxt()).toContain(`https://vloertaal.nl${p.path})`);
      for (const other of TRAINING_PAGES) expect(html).toContain(`href="${other.path}"`);
    });
    it(`${p.path} is honest: no trainer, no certificate, and progress stays with the learner`, () => {
      expect(html).toContain('een trainer, een lesgroep of een officieel diploma');
      expect(html).toContain('Laten zien is vrijwillig');
      for (const f of TRAINING_FAQ) expect(html).toContain(f.q);
    });
    if (p.id) {
      it(`${p.path} has a plan of four different topics, and the sector page links to it`, () => {
        const plan = /<h2 id="plan">[\s\S]*?<\/section>/.exec(html)![0];
        const topics = [...plan.matchAll(/In de app:<\/strong> <a href="([^"]+)"/g)].map((m) => m[1]);
        expect(topics).toHaveLength(4);
        expect(new Set(topics).size).toBe(4);
        const sector = SECTOR_PAGES.find((s) => s.id === p.id)!;
        expect(html).toContain(`href="${sector.path}"`);
        expect(sectorPage(sector.id)).toContain(`href="${p.path}"`);
      });
    }
  }
  it('the page for coaches links to them', () => expect(coachPage()).toContain('href="/taaltraining/"'));
});
