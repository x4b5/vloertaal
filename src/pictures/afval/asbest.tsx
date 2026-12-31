import { vezelstof } from '../echt/tweeentwintigste';
import { golfplaat } from '../echt/thuis';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het asbest": the asbestos (a dangerous material in old buildings) — a broken piece of a grey
  // corrugated roof sheet (the old asbestos-cement "golfplaat"), its broken corner giving off a low haze
  // of pale dust and fibres (the danger: the dust that comes off when it breaks).
  // On the intro card: the dust rises from the broken corner, three rounds (it keeps coming off).
  'w.asbest': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {golfplaat()}
      {/* The dust from the broken corner */}
      <Move kind="slow" dx={-8} dy={22}>
        {vezelstof()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
