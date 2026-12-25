import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

/** A steel bar of the tent frame as a thick stroke with a light top edge. */
const bar = (d: string, w = 4.4) => (
  <g>
    <path d={d} stroke={PAL.steel} strokeWidth={w} fill="none" />
    <path d={d} stroke={PAL.mist} strokeWidth="1.2" fill="none" transform="translate(-.6 -1)" />
  </g>
);

export default {
  // "afbouwen": to take down, to dismantle (round 8, 5 December 2026) — after the event a big blue and
  // white party tent is half taken down: its left half still has the canvas roof and wall, its right
  // half is only the bare steel frame. Bram stands under the bare half and lifts a roof bar off, a
  // big arrow beside him points down. Before, thin bars and a small figure: empty at 48 px.
  'w.afbouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={56} ry={3.4} />
      {/* The bare right half: legs, roof bars and the ridge */}
      {bar('M54 103V48', 5)}
      {bar('M100 103V48', 5)}
      {bar('M54 48L77 26L100 48', 5)}
      {bar('M54 48H100', 3.6)}
      {/* The left half, still covered: the white wall and the roof canvas over its frame */}
      <path d="M8 50L31 26H56L56 104H8Z" fill={PAL.skyShade} />
      <rect x="8" y="54" width="48" height="50" fill={PAL.ice} />
      <path d="M24 54V104M40 54V104" stroke={PAL.sky} strokeWidth="2.4" />
      <path d="M4 54L31 22L58 50V58L31 30L4 62Z" fill={PAL.sky} />
      <path d="M31 22L58 50V58L31 30Z" fill={PAL.skyShade} />
      {/* Bram under the bare half, lifting a roof bar down */}
      <Figure who="bram" x={78} y={104} s={0.82} step={0.2} expr="neutral" near={[[14, -82], [15, -96]]} far={[[-12, -82], [-13, -96]]}>
        <path d="M-26 -97H30" stroke={PAL.steel} strokeWidth="5.4" />
        <path d="M-26 -98.6H30" stroke={PAL.mist} strokeWidth="1.5" />
      </Figure>
      <Arrow from={[107, 34]} to={[107, 82]} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
