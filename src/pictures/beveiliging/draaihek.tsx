import { draaihekKast, draaihekArmen } from '../echt/metaal';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "het draaihek": the turnstile (a gate that turns, for one person at a time) — a steel post cabinet
  // with a dark top, and on its side the round hub with three steel arms, one of them across the way;
  // a blue arrow on the floor shows the way through.
  // Three rounds: the arms turn on the hub, as when someone pushes through.
  'w.draaihek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      
      <Arrow from={[40, 108]} to={[104, 108]} color={PAL.sky} width={6} head={11} />
      {draaihekKast()}
      {/* The three arms on the hub */}
      <Move kind="turn" turn={-60} at={[56, 62]}>
        {draaihekArmen()}
      </Move>
      
    </g>
  ),
} as Record<string, () => JSX.Element>;
