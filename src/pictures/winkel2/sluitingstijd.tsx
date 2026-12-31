import { winkeldeur } from '../echt/drieentwintigste';
import { Figure } from '../bust';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "de sluitingstijd": the closing time — a clock at nine over the shop door, on the door a red sign with a cross,
  // and Jada who locks it. On the intro card the hands run on to nine (Clock `ran`), then the red sign appears on
  // the door: once (the shop closes once a day).
  'w.sluitingstijd': () => (
    <g strokeLinejoin="round">
      <ellipse cx="54" cy="107" rx="48" ry="4" fill="#000" opacity=".14" />
      {winkeldeur()}
      {/* The closed sign */}
      <Move kind="show" once>
        <path d="M28 64L37 56L46 64" fill="none" stroke={PAL.slateDark} strokeWidth="1.8" strokeLinecap="round" />
        <rect x="22" y="64" width="30" height="16" rx="3" fill={PAL.redShade} />
        <rect x="22" y="62" width="30" height="16" rx="3" fill={PAL.red} />
        <path d="M33 66L41 74M41 66L33 74" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
      </Move>
      {/* The clock at nine */}
      <Clock cx={38} cy={22} r={17} hour={9} minute={0} ran={60} />
      {/* She locks the door */}
      <Figure who="jada" left x={77} y={107} s={0.86} step={0.2} expr="neutral" gaze={[1, 0.8]} near={[[10.500, -56], [20.500, -48]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
