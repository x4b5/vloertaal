import { Telefoon } from '../echt/vast';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';

/** The progress bar under the app: a grey track, filled for `part`. */
function Progress({ x, y, w, part }: { x: number; y: number; w: number; part: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="7" rx="2" fill={PAL.mist} />
      <rect x={x} y={y} width={w * part} height="7" rx="2" fill={PAL.sky} />
    </g>
  );
}

export default {
  // "installeren": to install — the phone of "de update"; the app is not on it yet (a dashed tile, not
  // there yet) and a big arrow comes down into it; the bar under it is half full.
  'w.installeren': () => (
    <g strokeLinejoin="round">
      <Telefoon x={28} y={10} w={64} h={98}>
        <rect x={47} y={56} width={26} height={26} rx="6" fill={PAL.white} stroke={PAL.line} strokeWidth="3" strokeDasharray="5 4" />
        <Arrow from={[60, 21]} to={[60, 52]} color={PAL.sky} width={8} head={13} />
        <Progress x={40} y={89} w={40} part={0.6} />
      </Telefoon>
    </g>
  ),
} as Record<string, () => JSX.Element>;
