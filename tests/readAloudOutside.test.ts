import { readFileSync } from 'node:fs';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { countryOptions } from '../src/components/Country';
import { GeluktCard } from '../src/components/GeluktCard';
import { ModeSay, SayRow } from '../src/components/HelpSay';
import { getHelpLanguage } from '../src/i18n/all';
import { readAloudNow, setReadAloudNow } from '../src/lib/readAloud';
import { workTryLine } from '../src/lib/workTry';
import { cultureTips } from '../src/content/culture';

/**
 * "Voorlezen" outside a lesson (the UX round, 19 December 2026: "Lees het me voor" stopped at the
 * lesson's door). In the mode a listen button beside each answer of "Waar werk je?", "In welk
 * land?", the reminder and "Gelukt?", and the question said by itself once; out of the mode the
 * screens stay exactly as they were.
 */
const html = (el: ReactElement) => renderToStaticMarkup(el);
const ar = getHelpLanguage('ar');
// A real sentence of "Probeer het vandaag op je werk", with its meaning in Arabic.
const line = workTryLine(cultureTips.find((t) => workTryLine(t.lessonId)?.en)!.lessonId)!;

beforeEach(() => {
  // A voice for Arabic, so a listen button can be there (HelpSay shows none without a way to say it).
  vi.stubGlobal('window', { speechSynthesis: { getVoices: () => [{ lang: 'ar-SA', name: 'ar', voiceURI: 'ar', localService: true, default: false }], addEventListener() {}, removeEventListener() {}, speak() {}, cancel() {} } });
});
afterEach(() => { setReadAloudNow(false); vi.unstubAllGlobals(); });

describe('the mode as App sets it', () => {
  it('is off until App says otherwise', () => {
    expect(readAloudNow()).toBe(false);
    setReadAloudNow(true);
    expect(readAloudNow()).toBe(true);
  });
  it('App sets it on every render, beside the quiet mode', () => {
    expect(readFileSync('src/App.tsx', 'utf8')).toMatch(/setQuietAudio\(Boolean\(progress\.quiet\)\);\s*setReadAloudNow\(readAloudOn\(progress\)\);/);
  });
});

describe('out of the mode: nothing changes', () => {
  it('ModeSay and SayRow add nothing', () => {
    expect(html(createElement(ModeSay, { text: 'مرحبا', lang: ar, auto: true }))).toBe('');
    expect(html(createElement(SayRow, { text: 'مرحبا', lang: ar, children: createElement('button', null, 'x') }))).toBe('<button>x</button>');
  });
  it('the country cards have no extra (their layout stays as it was)', () => {
    expect(countryOptions(ar).every((o) => o.extra === undefined)).toBe(true);
  });
  it('"Gelukt?" has no listen buttons for its answers', () => {
    expect(html(createElement(GeluktCard, { line, lang: ar, onAnswer: () => {} }))).not.toContain('say-row');
  });
});

describe('in the mode', () => {
  beforeEach(() => setReadAloudNow(true));
  it('each country has its own listen button', () => {
    const out = countryOptions(ar);
    expect(out.every((o) => o.extra !== undefined)).toBe(true);
  });
  it('"Gelukt?": the question, the meaning and both answers can be heard', () => {
    const out = html(createElement(GeluktCard, { line, lang: ar, onAnswer: () => {} }));
    expect(out.match(/class="say-row /g)).toHaveLength(2);
    // The question, the meaning, and the two answers: four listen buttons.
    expect(out.match(/class="help-say"/g)).toHaveLength(4);
  });
  it('the reminder question, its three answers, the sector and the country say the question by themselves', () => {
    const keep = readFileSync('src/components/Keep.tsx', 'utf8');
    expect(keep).toContain('<ModeSay text={ui(\'remindAsk\', lang).help} lang={lang} auto wrap="say-title" />');
    expect(keep.match(/<SayRow text=\{ui\('remind(Yes|Own|No)', lang\)\.help\}/g)).toHaveLength(3);
    expect(readFileSync('src/components/Sector.tsx', 'utf8').match(/ say auto lang=\{lang\}/g)).toHaveLength(1);
    expect(readFileSync('src/components/Country.tsx', 'utf8')).toContain(' say auto lang={lang}');
  });
});
