import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { Ground, PAL, Shade } from '../kit';

/**
 * The ballot box of "stemmen" (group25), standing still, with a folded ballot paper half in its slot;
 * drawn in the 120 box (the box from x 16 to 104, its foot at y 106), place it with a transform.
 */
export function BallotBox({ paper = true }: { paper?: boolean }) {
  return (
    <g>
      {paper && (
        <g>
          <rect x="48" y="30" width="26" height="36" rx="2" fill={PAL.paperShade} />
          <rect x="46" y="28" width="26" height="36" rx="2" fill={PAL.white} />
          <rect x="51" y="42" width="8" height="8" rx="1" fill={PAL.red} />
          <path d="M51 35H67" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      <path d="M22 62H98L104 70H16Z" fill={PAL.mist} />
      <rect x="40" y="63" width="40" height="4" rx="2" fill={PAL.slateDark} />
      <Shade color={PAL.steel} opacity={1} at={[112, 88, 14, 30]}>
        <rect x="16" y="68" width="88" height="38" rx="4" fill={PAL.paperShade} />
      </Shade>
      <rect x="16" y="68" width="88" height="6" fill={PAL.mist} />
      <rect x="48" y="80" width="24" height="16" rx="3" fill={PAL.orange} />
    </g>
  );
}

export default {
  // "de verkiezing": the election — the calendar with one day ringed, and in front of it the ballot
  // box of "stemmen": the day on which everyone votes. A memory picture ('hook'): the ballot box is
  // also "stemmen", the calendar any day; only the gloss says it is the election.
  'w.verkiezing': () => (
    <g>
      <Calendar x={10} y={14} w={58} h={60} mark={6} />
      <Ground cx={77} cy={106} rx={36} ry={4} />
      <g transform="translate(33 27.6) scale(0.74)">
        <BallotBox />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
