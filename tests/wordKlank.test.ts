import { beforeEach, describe, expect, it } from 'vitest';
import '../src/i18n/all';
import { units } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n';
import { hardKlank, klankTip, klankTipDue, TIP_TIMES } from '../src/lib/wordKlank';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  };
});

const letters = (nl: string) => hardKlank(nl)?.letters;

describe('the hard sound of a word (src/lib/wordKlank.ts)', () => {
  it('finds the letters and their place', () => {
    expect(hardKlank('het ziekenhuis')).toEqual({ sound: 'ui', letters: 'ui', at: 11 });
    expect(hardKlank('de handschoenen')).toEqual({ sound: 'g', letters: 'ch', at: 8 });
    expect(letters('de keuken')).toBe('eu');
    expect(letters('de muur')).toBe('uu');
    expect(letters('de pijn')).toBe('ij');
    expect(letters('veilig')).toBe('ei');
    expect(letters('goed')).toBe('g');
    expect(letters('tegelijk')).toBe('ij');
  });

  it('gives no tip where the letters are another sound', () => {
    for (const w of ['nieuw', 'moeilijk', 'makkelijk', 'snoeien', 'bang', 'de training', 'de machine', 'de chef', 'de douche', 'de stage', 'de lekkage', 'de lunchpauze', 'medisch', 'het museum', 'de helm']) {
      expect(hardKlank(w), w).toBeUndefined();
    }
    // The weak ij of -lijk is not the sound to point at; the g before it is.
    for (const w of ['gevaarlijk', 'mogelijk', 'dagelijks']) expect(letters(w), w).toBe('g');
  });

  it('points at the letters themselves in every word of the course', () => {
    const words = units.flatMap((u) => u.lessons.flatMap((l) => l.words));
    for (const w of words) {
      const k = hardKlank(w.nl);
      if (k) expect(w.nl.toLowerCase().slice(k.at, k.at + k.letters.length), w.nl).toBe(k.letters);
    }
  });
});

describe('the tip on the word card', () => {
  it('shows on the first word cards of a sound, each sound on its own', () => {
    for (let i = 0; i < TIP_TIMES; i++) expect(klankTipDue('het huis')?.sound).toBe('ui');
    expect(klankTipDue('de trui')).toBeUndefined();
    expect(klankTipDue('de deur')?.sound).toBe('eu');
  });

  it('names the letters of this word, in the help language', () => {
    const tip = klankTip(hardKlank('de trein')!, getHelpLanguage('pl'));
    expect(tip.en).toContain('"ei"');
    expect(tip.help).toContain('„ei”');
  });
});
