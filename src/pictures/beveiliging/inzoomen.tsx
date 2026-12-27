import { zoomloep, zoomscherm } from '../echt/negenentwintigste';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** One corner bracket of the zoom frame: its corner at (x, y), its arms going (sx, sy). */
const corner = (x: number, y: number, sx: number, sy: number) => (
  <path d={`M${x} ${y + sy * 11}V${y}H${x + sx * 11}`} fill="none" stroke={PAL.white} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
);

export default {
  // "inzoomen": to zoom in — a screen with a person on it, big, from the waist up; four white corner
  // brackets close in round the head, and a magnifying glass with a plus sits at the bottom right of
  // the screen.
  // Three rounds: the four brackets close in on the head from the corners of the screen.
  'w.inzoomen': () => (
    <g strokeLinejoin="round">
      {zoomscherm()}
      {/* The brackets close in on the head */}
      <Move kind="from" dx={-16} dy={-10}>{corner(39, 29, 1, 1)}</Move>
      <Move kind="from" dx={16} dy={-10}>{corner(73, 29, -1, 1)}</Move>
      <Move kind="from" dx={-16} dy={18}>{corner(39, 64, 1, -1)}</Move>
      <Move kind="from" dx={16} dy={18}>{corner(73, 64, -1, -1)}</Move>
      {zoomloep()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
