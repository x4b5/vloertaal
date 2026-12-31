import { bureautoestel, hoorn } from '../echt/figspul3';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Motion, Move, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "doorverbinden": to put a call through — the call goes from the reception's desk phone (left) along a
  // big curved arrow to Henk (right), who has the handset at his ear.
  // On the intro card the arrow grows from the phone to Henk, then his ring lines appear. Once and slowly
  // (one call is put through).
  'w.doorverbinden': () => (
    <g strokeLinejoin="round">
      {/* Henk with the handset at his ear */}
      <Bust who="henk" look="l" x={83} y={124} scale={0.62} expr="pleased" bold reach={[{ side: 'r', pose: 'hold', x: 99, y: 93, rotate: -4, scale: 0.5, elbow: [109, 116], keep: true, hold: (
        <g transform="rotate(14 97 76) translate(-3 6)">
          {hoorn()}
        </g>
      ) }]} />
      <Move kind="show">
        <Motion x={104} y={50} dir={-60} spread={50} n={3} len={8} gap={5} color={PAL.sky} width={3.4} />
      </Move>
      {/* The desk phone at the reception */}
      {bureautoestel()}
      {/* The call goes through */}
      <Move kind="grow" grow={0.15} once>
        <CurveArrow from={[26, 60]} to={[90, 36]} bend={24} color={PAL.sky} width={8} head={14} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
