import { describe, expect, it } from 'vitest';
import { bootPreloadScript } from '../vite.config';

const chunk = (fileName: string, facadeModuleId: string) => ({ type: 'chunk', fileName, facadeModuleId });

describe('index.html asks for a returning learner’s files at once (vite.config.ts)', () => {
  const bundle = {
    'assets/index-a.js': chunk('assets/index-a.js', '/app/index.html'),
    'assets/pl-b.js': chunk('assets/pl-b.js', '/app/src/i18n/packs/pl.ts'),
    'assets/ar-c.js': chunk('assets/ar-c.js', '/app/src/i18n/packs/ar.ts'),
    'assets/regio-pl-d.js': chunk('assets/regio-pl-d.js', '/app/src/i18n/packs/regio-pl.ts'),
    'assets/wordsFirst-d.js': chunk('assets/wordsFirst-d.js', '/app/src/pictures/wordsFirst.ts'),
    'assets/words-e.js': chunk('assets/words-e.js', '/app/src/pictures/wordsRest.ts'),
  };
  const script = bootPreloadScript(bundle);
  const run = (saved: unknown) => {
    const links: string[] = [];
    const doc = { createElement: () => ({}) as { rel?: string; href?: string }, head: { appendChild: (l: { href: string }) => links.push(l.href) }, documentElement: { dataset: {} }, querySelectorAll: () => [] };
    const store = { getItem: () => (saved === undefined ? null : JSON.stringify(saved)) };
    new Function('localStorage', 'document', script.replace(/^<script>|<\/script>$/g, ''))(store, doc);
    return links;
  };

  it('names this build’s language files and the pictures', () => {
    expect(script).toContain('"pl":"./assets/pl-b.js"');
    expect(script).toContain('"./assets/words-e.js"');
    expect(script).not.toContain('regio');
  });

  it('asks for the learner’s language and the pictures, and nothing for a new visitor', () => {
    expect(run({ onboarded: true, helpLang: 'pl' })).toEqual(['./assets/pl-b.js', './assets/wordsFirst-d.js', './assets/words-e.js']);
    expect(run({ onboarded: true, helpLang: null })).toEqual(['./assets/wordsFirst-d.js', './assets/words-e.js']);
    expect(run(undefined)).toEqual([]);
    expect(run({ onboarded: false, helpLang: 'ar' })).toEqual([]);
  });

  it('puts the saved look and text size on the page before it is drawn', () => {
    const look = (saved: unknown) => {
      const root = { dataset: {} as Record<string, string> };
      const metas: string[] = [];
      const doc = { createElement: () => ({}), head: { appendChild: () => 0 }, documentElement: root, querySelectorAll: () => [{ setAttribute: (_: string, v: string) => metas.push(v) }, { setAttribute: (_: string, v: string) => metas.push(v) }] };
      new Function('localStorage', 'document', script.replace(/^<script>|<\/script>$/g, ''))({ getItem: () => JSON.stringify(saved) }, doc);
      return { ...root.dataset, metas: metas.join(' ') };
    };
    expect(look({ theme: 'dark', textSize: 'xl' })).toEqual({ theme: 'dark', text: 'xl', metas: '#1b1916 #1b1916' });
    // 'auto' from before light became the default: light; chosen since (themeVersion 3): follows the phone.
    expect(look({ theme: 'auto', textSize: 'normal' })).toEqual({ theme: 'light', metas: '#eee1cc #eee1cc' });
    expect(look({ theme: 'auto', themeVersion: 3, textSize: 'normal' })).toEqual({ metas: '' });
    // A save from before the choice: light, as the app reads it.
    expect(look({})).toEqual({ theme: 'light', metas: '#eee1cc #eee1cc' });
    // The colours from Settings > Weergave; an unknown one is the default (Zand).
    expect(look({ theme: 'haven', themeVersion: 3 })).toEqual({ theme: 'haven', metas: '#d0e9e8 #d0e9e8' });
    expect(look({ theme: 'werkjas', themeVersion: 3 })).toEqual({ theme: 'werkjas', metas: '#d9e4f3 #d9e4f3' });
    expect(look({ theme: 'constructor', themeVersion: 3 })).toEqual({ theme: 'light', metas: '#eee1cc #eee1cc' });
  });
});
