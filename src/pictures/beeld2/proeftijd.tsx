import type { JSX } from 'react';
import { PAL } from '../kit';
import group10 from '../group10';
import { MonthSheet } from './lening';

export default {
  // "de proeftijd": the trial period — the signed contract of "het contract", and over its corner
  // the first month of it, a month sheet in the yellow glow (what is meant: the first weeks): in
  // these weeks you both see whether the job fits. No tick
  // or cross: nothing is decided yet. A memory picture ('hook').
  'w.proeftijd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-4 28) scale(0.66)">{group10['w.contract']()}</g>
      <ellipse cx="74" cy="38" rx="36" ry="32" fill={PAL.yellowLight} opacity=".85" />
      <MonthSheet x={48} y={16} w={52} h={46} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
