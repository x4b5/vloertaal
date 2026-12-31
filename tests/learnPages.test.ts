import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import IMAGES from '../src/content/wordImages.json';
import { LEARN } from '../src/content/learn';
import { langPage, LANG_PAGES } from '../src/lib/langPages';
import { LEARN_PAGES, learnFaq, learnPage, learnPath, pictureWords, WORD_PAGES, wordsPage, wordsPath } from '../src/lib/learnPages';
import { SECTOR_PAGES, sectorPage } from '../src/lib/sectorPages';
import { sitemap } from '../src/lib/sitemap';
import { TOPIC_PAGES, topicPage } from '../src/lib/topicPages';
import { unitFromSearch } from '../src/lib/unitLink';
import { SITE_CSS } from '../src/lib/plainPage';
import { PAGE_TIPS, tipPage, tipsIndexPage } from '../src/lib/tipPages';
import { SAY_JS_FILE, useRecordings, wordImage } from '../src/lib/wordMedia';
import { WORD_TOPICS } from '../src/lib/wordTopics';

useRecordings(JSON.parse(readFileSync('public/audio-el/voices.json', 'utf8')));

/* Learn or improve Dutch, in every help language (docs/seo-plan.md, 23 December 2026). */

const len = (s: string) => [...s].length;
const unesc = (s: string) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const title = (html: string) => unesc(html.match(/<title>([^<]*)<\/title>/)![1]);
const desc = (html: string) => unesc(html.match(/<meta name="description" content="([^"]*)"/)![1]);
const data = (html: string) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]) as Record<string, unknown>[];
const alternates = (html: string) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/vloertaal\.nl([^"]+)"/g)].map((m) => `${m[1]} ${m[2]}`);
const levels = (html: string) => [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));

describe.each(LEARN_PAGES)('learn Dutch: $path', ({ code, path }) => {
  const html = learnPage(code);
  const t = LEARN[code];

  it('fits a search result and is in its own language', () => {
    expect(len(t.title)).toBeLessThanOrEqual(48);
    expect(title(html)).toBe(`${t.title} | Vloertaal`);
    expect(len(desc(html))).toBeGreaterThanOrEqual(70);
    expect(len(desc(html))).toBeLessThanOrEqual(160);
    const page = LANG_PAGES.find((p) => p.code === code);
    expect(html).toContain(`<html lang="${page?.tag ?? 'nl'}" dir="${page?.dir ?? 'ltr'}">`);
    expect(html).toContain(`<link rel="canonical" href="https://vloertaal.nl${path}" />`);
  });

  it('answers the same six questions, as text and as data, with the names of the buttons filled in', () => {
    const faq = learnFaq(code);
    expect(faq).toHaveLength(6);
    const page = unesc(html);
    for (const f of faq) {
      expect(`${f.q}${f.a}`).not.toMatch(/[{}]/);
      expect(page).toContain(`<h3>${f.q}</h3><p>${f.a}</p>`);
    }
    const d = data(html).find((x) => x['@type'] === 'FAQPage') as { mainEntity: unknown[] };
    expect(d.mainEntity).toHaveLength(6);
  });

  it('is honest about the level and that a course is still needed', () => {
    const level = learnFaq(code)[2].a;
    expect(level).toContain('A1');
    expect(level).toContain('A2');
    expect(level).toContain('inburgering');
    expect(learnFaq(code)[5].a).toContain('taalcafé');
  });

  it('has one h1 and skips no heading level; opens the app in its language', () => {
    const l = levels(html);
    expect(l.filter((x) => x === 1)).toHaveLength(1);
    for (let i = 1; i < l.length; i++) expect(l[i]).toBeLessThanOrEqual(l[i - 1] + 1);
    expect(html).toContain(code === 'en' || code === 'nl' ? 'class="cta" href="/"' : `class="cta" href="/?taal=${code}"`);
  });
});

describe('the word lists', () => {
  it('have an address of their own, and a Dutch page about the same words', () => {
    expect(new Set(WORD_TOPICS.map((t) => t.slug)).size).toBe(WORD_TOPICS.length);
    for (const t of WORD_TOPICS) {
      const dutch = 'unit' in t ? TOPIC_PAGES.find((p) => p.unit.id === t.unit)?.path : SECTOR_PAGES.find((p) => p.id === t.sector)?.path;
      expect(t.nlPath, t.slug).toBe(dutch);
    }
    expect(WORD_PAGES).toHaveLength(WORD_TOPICS.length * LANG_PAGES.length);
  });

  it('leave out the topics about rights', () => {
    for (const t of WORD_TOPICS) if ('unit' in t) expect(['u.rights', 'u.exploit', 'u.lost', 'u.caseworker']).not.toContain(t.unit);
  });

  it.each(LANG_PAGES)('$code: every page has a title, a search line, one h1 and a way into the topic', ({ code }) => {
    const titles = new Set<string>();
    for (const t of WORD_TOPICS) {
      const html = wordsPage(code, t);
      titles.add(title(html));
      expect(len(title(html)), t.slug).toBeLessThanOrEqual(75);
      expect(len(desc(html)), t.slug).toBeGreaterThanOrEqual(70);
      expect(len(desc(html)), t.slug).toBeLessThanOrEqual(160);
      expect(levels(html).filter((x) => x === 1)).toHaveLength(1);
      const slug = html.match(/class="cta" href="\/\?(?:taal=[a-z]+&amp;)?unit=([a-z]+)"/)?.[1];
      expect(unitFromSearch(`?unit=${slug}`), t.slug).not.toBeNull();
      expect(html).not.toContain('undefined');
    }
    expect(titles.size).toBe(WORD_TOPICS.length);
  });

  it('show the Dutch beside the translation, not the English', () => {
    const health = WORD_TOPICS.find((t) => t.slug === 'health')!;
    const pl = wordsPage('pl', health);
    expect(pl).toMatch(/<strong><span lang="nl" dir="ltr">de apotheek<\/span>.*<\/strong><br \/>apteka<\/p>/);
    expect(pl).not.toContain('the pharmacy');
    expect(wordsPage('en', health)).toContain('the pharmacy');
    expect(wordsPage('ar', health)).toContain('<html lang="ar" dir="rtl">');
  });
});

describe('the pictures and the sound of the word lists', () => {
  const health = WORD_TOPICS.find((t) => t.slug === 'health')!;
  const files = (html: string, re: RegExp) => [...html.matchAll(re)].map((m) => `public${m[1]}`);

  it('names each picture in the words of the page, and every picture and recording is there', () => {
    const missing = new Set<string>();
    for (const t of WORD_TOPICS) {
      const html = wordsPage('ar', t);
      for (const f of [...files(html, /<img src="([^"?]+)\?v=\d+" alt="[^"]+ – [^"]+"/g), ...files(html, /data-say="([^"?]+)\?v=\d+"/g)]) if (!existsSync(f)) missing.add(f);
    }
    expect([...missing]).toEqual([]);
    const pl = wordsPage('pl', health);
    expect(pl).toContain('alt="de apotheek – apteka"');
    expect(pl).toMatch(/data-say="\/audio-el\/ariel\/[^"]+" aria-label="[^"]+: de apotheek"/);
    expect(pl).toContain(`<script src="/${SAY_JS_FILE.fileName}" defer></script>`);
    // Only the word lists have the script.
    expect(learnPage('pl')).not.toContain(SAY_JS_FILE.fileName);
  });

  it('has no picture nobody asks for, and leaves a new word without one', () => {
    const list = Object.values(IMAGES);
    expect(new Set(list).size).toBe(list.length);
    expect(readdirSync('public/woorden').sort()).toEqual(list.map((s) => `${s}.webp`).sort());
    // (A new word may still wait for scripts/icons/make-woorden.cjs; most have their picture.)
    expect(pictureWords().filter((w) => wordImage(w)).length).toBeGreaterThan(pictureWords().length * 0.9);
    expect(wordImage({ id: 'w.bestaat-niet' })).toBeUndefined();
  });
});

describe('what search results and chat apps show', () => {
  it.each(LANG_PAGES)('$code: a share picture in the language, and a tip names the country', ({ code }) => {
    const own = `https://vloertaal.nl/delen/${code}.png`;
    expect(existsSync(`public/delen/${code}.png`)).toBe(true);
    const tip = PAGE_TIPS[0];
    for (const html of [langPage(code), learnPage(code), tipPage(code, tip), wordsPage(code, WORD_TOPICS[0])]) expect(html).toContain(`property="og:image" content="${own}`);
    expect(LEARN[code].hereNl).not.toBe('');
    expect(title(tipPage(code, tip))).toContain(` – ${LEARN[code].hereNl}`);
    expect(title(tipsIndexPage(code))).toContain(LEARN[code].hereNl);
  });

  it('keeps the Dutch share picture on the Dutch pages', () => {
    for (const html of [learnPage('nl'), sectorPage('construction')]) expect(html).toContain('content="https://vloertaal.nl/og-image.png');
    expect(SITE_CSS.source).toContain('ul.cards');
  });
});

describe('the versions of a page', () => {
  it('name each other the same way in every language (hreflang), the Dutch page too', () => {
    const learn = alternates(learnPage('nl'));
    expect(learn).toHaveLength(LANG_PAGES.length + 2);
    for (const p of LEARN_PAGES) expect(alternates(learnPage(p.code))).toEqual(learn);
    const t = WORD_TOPICS.find((x) => x.slug === 'pay')!;
    const dutch = alternates(topicPage(TOPIC_PAGES.find((p) => p.path === t.nlPath)!));
    expect(dutch).toContain('nl /onderwerpen/loon/');
    expect(dutch).toContain('pl /pl/learn-dutch/pay/');
    for (const p of LANG_PAGES) expect(alternates(wordsPage(p.code, t))).toEqual(dutch);
    const build = WORD_TOPICS.find((x) => x.slug === 'construction')!;
    expect(alternates(sectorPage('construction'))).toEqual(alternates(wordsPage('ro', build)));
    // A Dutch topic without word lists names no other versions.
    expect(alternates(topicPage(TOPIC_PAGES.find((p) => p.unit.id === 'u.rights')!))).toEqual([]);
  });

  it('are in the sitemap and linked from their language page', () => {
    const map = sitemap();
    for (const p of [...LEARN_PAGES, ...WORD_PAGES]) expect(map).toContain(`<loc>https://vloertaal.nl${p.path}</loc>`);
    for (const p of LANG_PAGES) {
      expect(langPage(p.code)).toContain(`href="${learnPath(p.code)}"`);
      for (const t of WORD_TOPICS) expect(learnPage(p.code)).toContain(`href="${wordsPath(p.code, t)}"`);
    }
  });
});

describe('the search titles of the language pages', () => {
  it.each(LANG_PAGES)('$code: fit a search result and differ from the page about learning Dutch', ({ code }) => {
    const t = LEARN[code];
    expect(len(t.workTitle)).toBeLessThanOrEqual(48);
    expect(len(t.workDesc)).toBeLessThanOrEqual(160);
    expect(t.workTitle).not.toBe(t.title);
  });
});
