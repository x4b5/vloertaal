import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createElement, type JSX } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it } from 'vitest';
import { loadPictures } from '../src/pictures';
import handen from '../src/pictures/mens/handen.json';
import { handenIn, type GemetenHand } from './handenMeten';

/*
 * The hands are locked (step 5 of the owner's plan for better hands, 29 December 2026: "de handen zijn echt nog niet
 * goed! dat moet echt beter. ik denk dat we dit meer planmatig moeten gaan aanpakken"). Every traced hand of every
 * word picture is written down in tests/fixtures/handen.json: which grip, mirrored or not, how big. A picture whose
 * hand changes, and every new picture with a hand, fails here until somebody has looked at it with the measuring rod
 * of docs/tekenstijl.md ("Grips": size against the thing, task, grip, sleeve, fingers, arm) and writes it down again:
 *
 *   HANDEN=schrijf npx vitest run tests/handenMeetlat.test.ts
 *
 * Three rules no picture may break, new or old:
 *  - the grips that were traced from behind, where the fingers disappear (the plan, "Waarom er zo veel fout gaat"),
 *    do not spread: only the pictures that still have one may use it, and that list only gets shorter;
 *  - two hands of one person show two sides (the owner, 29 December 2026: "als de dorsale zijde van de ene hand wordt
 *    getoond moet de andere de ventrale zijde zijn"): the same grip twice, the same way round, is one side twice;
 *  - a hand is never smaller than the smallest whole figure's (the owner: "DAT DE HANDEN OVER HET ALGEMEEN TE KLEIN
 *    ZIJN TEN OPZICHTE VAN HET VOORWERP") and never bigger than the biggest close-up.
 */

const FIXTURE = 'tests/fixtures/handen.json';
/** Grips looked at from behind: no new picture may use one. */
const OUD = ['sleutel', 'mes', 'zaag', 'bol', 'fles', 'plat'];
/** The pictures that still have such a grip; taken off this list when they get a new one, never added to. */
const OUD_NOG = new Set(JSON.parse(readFileSync('tests/fixtures/handenOud.json', 'utf8')) as string[]);
/**
 * The same grip twice the same way round, and right: "nadoen" (two people, each with a spanner) and "klimmen" (the
 * far hand is drawn twice, once behind the rail and once cut to the fingers over it).
 */
const TWEE_GELIJK = new Set(['w.nadoen', 'w.klimmen']);
const [KLEINST, GROOTST] = [0.13, 1.9];

const kort = (h: GemetenHand): string => `${h.greep}${h.spiegel ? '*' : ''} ${h.maat}`;

let nu: Record<string, GemetenHand[]>;
beforeAll(async () => {
  await loadPictures();
  const words: Record<string, () => JSX.Element> = (await import('../src/pictures/words')).default;
  nu = {};
  for (const [id, draw] of Object.entries(words)) {
    const h = handenIn(renderToStaticMarkup(createElement(draw)), handen);
    if (h.length) nu[id] = h;
  }
  if (process.env.HANDEN === 'schrijf') {
    const rij = Object.keys(nu).sort().map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(nu[id].map(kort))}`);
    writeFileSync(FIXTURE, `{\n${rij.join(',\n')}\n}\n`);
  }
});

describe('the hands are locked', () => {
  it('every traced hand is the one that was looked at', () => {
    expect(existsSync(FIXTURE), FIXTURE).toBe(true);
    const vast = JSON.parse(readFileSync(FIXTURE, 'utf8')) as Record<string, string[]>;
    const anders = [...new Set([...Object.keys(vast), ...Object.keys(nu)])].sort().filter((id) => JSON.stringify(vast[id] ?? []) !== JSON.stringify((nu[id] ?? []).map(kort)));
    expect(anders, 'look at these pictures with the measuring rod (docs/tekenstijl.md, "Grips"), then: HANDEN=schrijf npx vitest run tests/handenMeetlat.test.ts').toEqual([]);
  });

  it('there are hands to look at, and every grip is used', () => {
    expect(Object.keys(nu).length).toBeGreaterThan(120);
    const gebruikt = new Set(Object.values(nu).flat().map((h) => h.greep));
    expect(Object.keys(handen).filter((g) => !gebruikt.has(g)), 'a grip nobody uses costs space').toEqual([]);
  });

  it('the grips seen from behind do not spread', () => {
    const fout = Object.entries(nu).filter(([id, h]) => !OUD_NOG.has(id) && h.some((x) => OUD.includes(x.greep))).map(([id]) => id);
    expect(fout, 'use a grip that shows the fingers').toEqual([]);
    const weg = [...OUD_NOG].filter((id) => !nu[id]?.some((x) => OUD.includes(x.greep)));
    expect(weg, 'take these off tests/fixtures/handenOud.json: they have a new grip now').toEqual([]);
  });

  it('two hands of one person show two sides', () => {
    const fout = Object.entries(nu).filter(([id, h]) => !TWEE_GELIJK.has(id) && h.some((a, i) => h.some((b, j) => j > i && a.greep === b.greep && a.spiegel === b.spiegel && a.maat === b.maat && a.maat < 0.45))).map(([id]) => id);
    expect(fout).toEqual([]);
  });

  it('no hand is tiny or huge', () => {
    const fout = Object.entries(nu).filter(([, h]) => h.some((x) => x.maat < KLEINST || x.maat > GROOTST)).map(([id]) => id);
    expect(fout).toEqual([]);
  });
});
