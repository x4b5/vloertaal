import type { JSX, ReactNode } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';

const SCREEN = '#e3f5ff';

/**
 * The smartphone of "het bericht" (group11); the screen is x+4..x+w-4, y+7..y+h-7. Its slate body has
 * a rim one step lighter (steelDark), so it reads on the dark card.
 */
function Phone({ x, y, w = 44, h = 80, children }: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <rect x={x} y={y} width={w} height={h} rx="8" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAL.slate} />
      <rect x={x + 4} y={y + 7} width={w - 8} height={h - 14} rx="4" fill={SCREEN} />
      <rect x={x + w / 2 - 5} y={y + 2.4} width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {children}
    </g>
  );
}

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
      <Phone x={28} y={10} w={64} h={98}>
        <rect x={47} y={56} width={26} height={26} rx="6" fill={PAL.white} stroke={PAL.line} strokeWidth="3" strokeDasharray="5 4" />
        <Arrow from={[60, 21]} to={[60, 52]} color={PAL.sky} width={8} head={13} />
        <Progress x={40} y={89} w={40} part={0.6} />
      </Phone>
    </g>
  ),
} as Record<string, () => JSX.Element>;
