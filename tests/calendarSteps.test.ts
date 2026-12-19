import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CalendarSteps } from '../src/components/Keep';
import { getHelpLanguage } from '../src/i18n/all';
import { keepNext } from '../src/lib/keep';

/**
 * Android: before the jump to Google Calendar's page, one page with what happens there (UX report
 * R5, C-a): "Je agenda gaat open", "Tik op Opslaan", "Kom terug naar Vloertaal", and the button
 * "Open mijn agenda". Before, a time opened the calendar at once, and learners did not know they
 * had to tap Save there, or how to get back.
 */

describe('the calendar steps come between the time and Google Calendar (Android)', () => {
  it('a time leads to the calendar page first, then on as before', () => {
    expect(keepNext('ask', 'yes', true, true)).toBe('calendar');
    expect(keepNext('times', 'time', false, true)).toBe('calendar');
    expect(keepNext('calendar', 'next', true, true)).toBe('install');
    expect(keepNext('calendar', 'next', false, true)).toBe('added');
  });

  it('elsewhere (the .ics file) nothing changes, and "Other time" and "No" never show it', () => {
    expect(keepNext('ask', 'yes', true)).toBe('install');
    expect(keepNext('times', 'time', false)).toBe('added');
    expect(keepNext('ask', 'other', true, true)).toBe('times');
    expect(keepNext('ask', 'no', false, true)).toBe('done');
  });

  it('shows the three numbered steps and the button with the time', () => {
    const ar = getHelpLanguage('ar');
    const html = renderToStaticMarkup(createElement(CalendarSteps, { time: '18:00', lang: ar, onOpen: () => {} }));
    expect(html.match(/class="ios-num"/g)).toHaveLength(3);
    expect(html).toContain('Opslaan');
    expect(html).toContain('Open mijn agenda');
    expect(html).toContain('18:00');
    expect(html).toContain('dir="rtl"');
  });

  it('the calendar opens only from the button (in the tap, so the phone allows the new page)', () => {
    const keep = readFileSync('src/components/Keep.tsx', 'utf8');
    // KeepFlow: on Android a time only remembers it; the button adds it.
    expect(keep).toMatch(/if \(viaCalendar\) \{ setPending\(time\); setFrom\(step\); go\(action\); return; \}/);
    expect(keep).toMatch(/onOpen=\{guard\(\(\) => \{ addReminder\(pending, lang\);/);
    // Settings → reminder: the same steps before the jump.
    const settings = readFileSync('src/components/Settings.tsx', 'utf8');
    expect(settings).toMatch(/if \(adds && isAndroid\(\)\) \{ setPending\(time\); return; \}/);
    expect(settings).toMatch(/<CalendarSteps time=\{pending\}/);
  });
});
