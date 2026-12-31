import { readFileSync, readdirSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Cross, Tick } from '../src/pictures/kitMeer';
import { PAL } from '../src/pictures/kit';

/**
 * The tick and the cross in pictures are not the app's "right" and "not quite" (UX report R3): a
 * red cross next to "nee" in lesson 1 read as "this answer is wrong" before any answer.
 */
describe('tick and cross badges in pictures', () => {
  it('the cross is slate and the tick blue, never red or green', () => {
    const cross = renderToStaticMarkup(createElement('svg', null, createElement(Cross)));
    const tick = renderToStaticMarkup(createElement('svg', null, createElement(Tick)));
    expect(cross).toContain(PAL.slate);
    expect(tick).toContain(PAL.blue);
    for (const c of [PAL.red, PAL.redShade, PAL.ok, PAL.green, PAL.leaf]) {
      expect(cross).not.toContain(c);
      expect(tick).not.toContain(c);
    }
  });

  it('no picture paints a cross badge red again', () => {
    const files = readdirSync('src/pictures', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.tsx'));
    expect(files.length).toBeGreaterThan(50);
    for (const f of files) {
      const src = readFileSync(`src/pictures/${f}`, 'utf8');
      expect(src, f).not.toMatch(/<Cross\b[^>]*color=\{PAL\.(red|ok|green|leaf)/);
    }
  });
});
