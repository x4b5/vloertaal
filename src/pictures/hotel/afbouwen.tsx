import { tentDoek, tentFrame } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "afbouwen": to take down, to dismantle (round 8, 5 December 2026) — after the event a big blue and
  // white party tent is half taken down: its left half still has the canvas roof and wall, its right
  // half is only the bare steel frame. Bram stands under the bare half and lifts a roof bar off, a
  // big arrow beside him points down. Before, thin bars and a small figure: empty at 48 px.
  'w.afbouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {tentFrame()}
      {tentDoek()}
      {/* Bram under the bare half, lifting a roof bar down */}
      <Figure who="bram" x={78} y={104} s={0.82} step={0.2} expr="neutral" near={[[14, -87], [15, -101]]} far={[[-12, -87], [-13, -101]]}>
        <path d="M-26 -103H30" stroke={PAL.steel} strokeWidth="5.4" />
        <path d="M-26 -104.6H30" stroke={PAL.mist} strokeWidth="1.5" />
      </Figure>
      <Arrow from={[107, 34]} to={[107, 82]} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
