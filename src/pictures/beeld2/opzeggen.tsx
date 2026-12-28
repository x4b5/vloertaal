import { useId, type JSX } from 'react';
import { PAL, r1 } from '../kit';
import group10 from '../group10';
import { Film } from '../film';
import { zacht } from '../gang';

/** Open red scissors (as in "knippen", group47), the pivot at (x, y), blades pointing along `rot`. */
function Scissors({ x, y, rot = 0, s = 1, open = 16 }: { x: number; y: number; rot?: number; s?: number; open?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g transform={`rotate(${r1(open)}) scale(1 -1)`}>
        <path d="M-4 0L-24 12" stroke={PAL.redShade} strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="-31" cy="16" r="10" fill="none" stroke={PAL.redShade} strokeWidth="7.5" />
        <path d="M-8 -6L40 -3L47 1L-8 7Z" fill={PAL.steel} strokeLinejoin="round" stroke={PAL.steel} strokeWidth="2" />
      </g>
      <g transform={`rotate(${r1(-open)})`}>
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
 *  the left half turns a little left, the right half a little right.
 *  `los`: how far the halves are apart, 0 (one sheet) to 1. */
function CutContract({ los }: { los: number }) {
  const id = `oz-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const draw = group10['w.contract'];
  return (
    <g>
      <defs>
        <clipPath id={`${id}l`}><path d="M0 0H60L56 120H0Z" /></clipPath>
        <clipPath id={`${id}r`}><path d="M60 0H120V120H56Z" /></clipPath>
      </defs>
      <g transform={`translate(${r1(-10 * los)} ${r1(4 * los)}) rotate(${r1(-6 * los)} 30 100)`}>
        <g clipPath={`url(#${id}l)`}>{draw()}</g>
      </g>
      <g transform={`translate(${r1(10 * los)} ${r1(6 * los)}) rotate(${r1(7 * los)} 90 100)`}>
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
    <Film ms={4000} draw={(t) => {
      // The scissors cut down through the contract, open and shut, and only then does it come apart
      const knip = zacht(t, 0.08, 0.6);
      const terug = zacht(t, 0.72, 0.96);
      const y = 4 + 78 * knip - 43 * terug;
      const open = t < 0.62 ? 10 + 8 * Math.cos(t * Math.PI * 16) : 6 + 10 * terug;
      return (
        <g>
          <g transform="translate(60 112) scale(0.86) translate(-60 -108)">
            <CutContract los={zacht(t, 0.62, 0.86)} />
          {t < 0.64 && <path d={`M60 8V${r1(Math.max(8, y + 20))}`} stroke={PAL.slate} strokeWidth="1.2" />}
          </g>
          <Scissors x={60} y={r1(y)} rot={90} s={0.64} open={open} />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
