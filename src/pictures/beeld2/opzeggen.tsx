import { useId, type JSX } from 'react';
import { PAL } from '../kit';
import group10 from '../group10';

/** Open red scissors (as in "knippen", group47), the pivot at (x, y), blades pointing along `rot`. */
function Scissors({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g transform="rotate(16) scale(1 -1)">
        <path d="M-4 0L-24 12" stroke={PAL.redShade} strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="-31" cy="16" r="10" fill="none" stroke={PAL.redShade} strokeWidth="7.5" />
        <path d="M-8 -6L40 -3L47 1L-8 7Z" fill={PAL.steel} strokeLinejoin="round" stroke={PAL.steel} strokeWidth="2" />
      </g>
      <g transform="rotate(-16)">
        <path d="M-4 0L-24 12" stroke={PAL.red} strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="-31" cy="16" r="10" fill="none" stroke={PAL.red} strokeWidth="7.5" />
        <path d="M-8 -6L40 -3L47 1L-8 7Z" fill={PAL.mist} strokeLinejoin="round" stroke={PAL.mist} strokeWidth="2" />
        <path d="M0 -3L36 -1" stroke={PAL.white} strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
      </g>
      <circle cx="0" cy="0" r="4" fill={PAL.slate} />
    </g>
  );
}

/** The contract of "het contract" (group10: two pages clipped together, signed by both) cut in two along a line from (cx0, 0) to (cx1, 120):
 *  the left half turns a little left, the right half a little right. */
function CutContract() {
  const id = `oz-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const draw = group10['w.contract'];
  return (
    <g>
      <defs>
        <clipPath id={`${id}l`}><path d="M0 0H60L56 120H0Z" /></clipPath>
        <clipPath id={`${id}r`}><path d="M60 0H120V120H56Z" /></clipPath>
      </defs>
      <g transform="translate(-10 4) rotate(-6 30 100)">
        <g clipPath={`url(#${id}l)`}>{draw()}</g>
      </g>
      <g transform="translate(10 6) rotate(7 90 100)">
        <g clipPath={`url(#${id}r)`}>{draw()}</g>
      </g>
    </g>
  );
}

export default {
  // "opzeggen": to end (a contract) — the contract of "het contract" (two signed pages) cut
  // in two, the red scissors at the top of the cut: the contract stops. A memory picture ('hook'):
  // the gloss says the meaning (you end it with a letter, not with scissors).
  'w.opzeggen': () => (
    <g>
      <g transform="translate(60 112) scale(0.86) translate(-60 -108)">
        <CutContract />
      </g>
      <Scissors x={60} y={39} rot={90} s={0.64} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
