import { createElement, type JSX } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

/** A picture as text, to see whether its drawing changed (scripts/ink/make-ink.cjs, tests/inkStyle.test.ts).
 *  Numbers in three decimals: a browser and Node differ in the last digit of a sine. */
export const pictureMarkup = (draw: () => JSX.Element): string =>
  renderToStaticMarkup(createElement('svg', null, createElement(draw))).replace(/-?\d+\.\d{4,}/g, (n) => String(Number(Number(n).toFixed(3))));
