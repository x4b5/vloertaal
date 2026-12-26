import { peilbuis } from '../echt/achttiende';
import { motor } from '../echt/alledag';
import { oliedruppel, peilstok } from '../echt/gieten';
import type { JSX } from 'react';
import { Move, r1 } from '../kit';

/** The dipstick lies along a line falling to the bottom right: from under the handle to the tip. */
const A: [number, number] = [32, 22];
const B: [number, number] = [104, 70];
const LEN = Math.hypot(B[0] - A[0], B[1] - A[1]);
const UX = (B[0] - A[0]) / LEN;
const UY = (B[1] - A[1]) / LEN;

export default {
  // "de oliepeilstok": the dipstick — just pulled out of the car's engine (the dark engine block at the
  // bottom left, with its ribbed cover and the dipstick's tube): a long thin steel dipstick, a yellow
  // ring handle with a dark stopper at the top left; the flat tip at the right has two dark min-max
  // notches with a golden oil film between them, and a drop of oil falls from it.
  'w.oliepeilstok': () => (
    <g>
      <g transform="translate(-6 46) scale(.6)">{motor()}</g>
      {peilbuis()}
      <Move kind="from" dx={r1(UX * 22)} dy={r1(UY * 22)}>
        <g transform="translate(24 15) rotate(37)">{peilstok()}</g>
      </Move>
      <Move kind="show">{oliedruppel()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
