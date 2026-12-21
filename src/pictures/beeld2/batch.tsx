import type { JSX } from 'react';
import { useId } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A small white tub with a lid, filled from the batch, and its tag; (x, y) = bottom centre. */
function Tub({ x, y, open = false }: { x: number; y: number; open?: boolean }) {
  return (
    <g>
      <Shade color={PAL.paperShade} opacity={1} at={[x + 12, y - 12, 5, 16]}>
        <path d={`M${x - 9} ${y - 24}H${x + 9}L${x + 8} ${y - 1}Q${x + 8} ${y} ${x + 7} ${y}H${x - 7}Q${x - 8} ${y} ${x - 8} ${y - 1}Z`} fill={PAL.white} />
      </Shade>
      {open ? (
        <ellipse cx={x} cy={y - 24} rx="9" ry="2.6" fill={PAL.yellow} />
      ) : (
        <rect x={x - 10.5} y={y - 27.5} width="21" height="5" rx="1.4" fill={PAL.yellowShade} />
      )}
      {/* The tag of the batch: the same on every tub */}
      <rect x={x - 6} y={y - 17} width="12" height="9" rx="1" fill={PAL.purple} />
      <path d={`M${x - 3} ${y - 12.5}H${x + 3}`} stroke={PAL.white} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de batch": the batch — the mixing tank of "het mengvat" (smaller, a tap at the bottom) fills a
  // row of identical tubs, each with the same purple tag: one amount, made at one time, with one
  // recipe. A memory picture ('hook'); "het mengvat" of the same lesson is the tank alone.
  'w.batch': () => {
    const id = `bt-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={72} cy={106} rx={44} ry={4} />
        {/* The tank, on legs, with a tap at the bottom */}
        <path d="M22 54L19 70M54 54L57 70" stroke={PAL.slate} strokeWidth="3.6" />
        <path d="M64 24V10H48" fill="none" stroke={PAL.slate} strokeWidth="3.6" />
        <Shade color={PAL.steel} opacity={1} at={[66, 40, 9, 26]}>
          <path d="M16 24V50Q16 58 38 58Q60 58 60 50V24Z" fill={PAL.mist} />
        </Shade>
        <ellipse cx="38" cy="24" rx="22" ry="7" fill={PAL.steel} />
        <ellipse cx="38" cy="24.6" rx="19" ry="5.4" fill={PAL.yellow} />
        <clipPath id={id}><ellipse cx="38" cy="24.6" rx="19" ry="5.4" /></clipPath>
        <path d="M30 24Q38 20 46 24Q38 29 32 26" fill="none" stroke={PAL.orange} strokeWidth="2.4" clipPath={`url(#${id})`} />
        <rect x="36.5" y="10" width="3" height="15" fill={PAL.slateDark} />
        <rect x="30" y="4" width="16" height="10" rx="2.4" fill={PAL.blue} />
        <Shine d="M20 30V48" width={2.6} opacity={0.7} />
        {/* The tap and the stream into the first tub */}
        <path d="M38 58V66" stroke={PAL.steelDark} strokeWidth="5" />
        <rect x="33" y="62" width="10" height="4" rx="1.4" fill={PAL.slate} />
        <path d="M38 67V78" stroke={PAL.yellow} strokeWidth="4" />
        {/* The batch: four tubs, all alike */}
        <Tub x={38} y={104} open />
        <Tub x={61} y={104} />
        <Tub x={84} y={104} />
        <Tub x={107} y={104} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
