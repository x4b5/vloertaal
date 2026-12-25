import { existsSync, readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Splash } from '../src/components/Splash';
import { dayOf } from '../src/lib/welcome';

const count = (html: string, s: string) => html.split(s).length - 1;

describe('start screen: the four colleagues behind the name', () => {
  it('draws Amina, Bram, Jada and Henk before the label, and the label holds only the name', () => {
    const html = renderToStaticMarkup(createElement(Splash, { lang: null }));
    expect(count(html, 'class="crew-one"')).toBe(4);
    expect(html.lastIndexOf('crew-one')).toBeLessThan(html.indexOf('boot-label'));
    const label = html.slice(html.indexOf('boot-label'));
    expect(label).not.toContain('<svg');
  });

  it('has the same four in the static splash of index.html (shown before any script runs)', () => {
    const page = readFileSync('index.html', 'utf8');
    const root = page.slice(page.indexOf('<main id="root">'), page.indexOf('<script type="module"'));
    expect(count(root, 'class="crew-one"')).toBe(4);
    expect(root.slice(root.indexOf('boot-label'))).not.toContain('<svg');
  });

  it('names only drawings that are there (public/welkom, public/icon*.svg)', () => {
    const files = [...readFileSync('index.html', 'utf8').matchAll(/(?:src|href)="\.\/((?:welkom\/|icon|favicon)[^"?]+)/g)].map((m) => m[1]);
    expect(files.filter((f) => f.startsWith('welkom/')).length).toBe(11);
    expect(files.filter((f) => !existsSync(`public/${f}`))).toEqual([]);
  });

  it('only the static splash lets them come up: React takes over with everyone standing', () => {
    const page = readFileSync('index.html', 'utf8');
    expect(page).toContain('class="crew crew-enter"');
    expect(renderToStaticMarkup(createElement(Splash, { lang: null }))).not.toContain('crew-enter');
  });
});

describe('the first open of the day, where sound waits for a tap (index.html data-tap)', () => {
  const page = readFileSync('index.html', 'utf8');
  const script = /<script>(try \{ \(function \(d, s, a\)[\s\S]*?)<\/script>/.exec(page)![1];
  const today = new Date().toLocaleDateString('sv');
  /** Runs the page's own script with this storage, address and sound. */
  const tap = ({ store = {} as Record<string, string>, hash = '', search = '', state = 'suspended' }) => {
    const dataset: Record<string, string> = {};
    const Ctx = function () { return { state, close() {} }; };
    new Function('document', 'location', 'localStorage', 'AudioContext', script)(
      { documentElement: { dataset } }, { hash, search }, { getItem: (k: string) => store[k] ?? null }, Ctx);
    return dataset.tap === '1';
  };

  it('waits for the start button only when the sound is due and held back', () => {
    expect(tap({})).toBe(true);
    expect(tap({ state: 'running' })).toBe(false);
    expect(tap({ store: { 'vloertaal:welkom': today } })).toBe(false);
    expect(tap({ store: { 'vloertaal:v1': '{"quiet":true}' } })).toBe(false);
    expect(tap({ hash: '#beheer' })).toBe(false);
    expect(tap({ search: '?taal=nl' })).toBe(false);
  });

  it('writes the day as the app does (src/lib/welcome.ts)', () => {
    expect(dayOf(new Date())).toBe(today);
  });
});
