import { useId, type JSX } from 'react';
import { Ground, PAL, Shine } from './kit';

/**
 * Word pictures, group 53 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "The tiler's tools" (u.afbouw), ported faithfully from the drawings approved by the owner
 * on 20 November 2026:
 *  - the notched trowel: a grey steel blade with square teeth and a wooden grip, standing on a
 *    white glue plate that its teeth have combed into ridges;
 *  - the trowel: a flat pointed steel blade with a straight back and a dark depth edge, a bent neck
 *    up to a wooden handle with a steel ferrule;
 *  - the tile cutter: a long blue base with a white tile on it, a steel rail on posts over it and a
 *    red slide with a big orange lever;
 *  - the pincers: a round head of two steel half rings whose cutting edges nearly meet at the top,
 *    a dark pivot, two red handles slightly open downwards;
 *  - the paddle mixer: a blue bucket of grey mortar; the steel shaft with a dark chuck comes down
 *    into it, its flat spiral paddle half out of the mortar, an orange arrow stirring round it
 *    (redrawn 20 November 2026 at the owner's yes: the old one read as a coil spring);
 *  - the folding ruler: three yellow lengths with brown marks, folded into a zigzag, steel hinges
 *    at the corners.
 * Six silhouettes and colours: grey blade on white ridges, grey point with a wood handle, blue
 * long base, grey ring on red handles, blue bucket with a spiral, yellow zigzag.
 */

/** A line with round ends: a handle, a rail, a strand. */
const line = (d: string, stroke: string, w: number, extra: { opacity?: number; clip?: string; cap?: 'round' | 'butt' } = {}) => (
  <path
    d={d}
    fill="none"
    stroke={stroke}
    strokeWidth={w}
    strokeLinecap={extra.cap ?? 'round'}
    strokeLinejoin="round"
    opacity={extra.opacity}
    clipPath={extra.clip}
  />
);

/** The trowel's blade seen from above: a point on the left, a straight back on the right. */
const TROWEL = 'M12 82Q38 60 68 60Q73 60 74.5 65L79 82Q80 87 75 88Q42 94 12 82Z';

export default {
  'w.troffel': () => {
    const id = `tf-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g>
        <Ground cx={50} cy={94} rx={42} ry={4.5} />
        <path d={TROWEL} fill={PAL.slate} transform="translate(0 3)" />
        <clipPath id={id}>
          <path d={TROWEL} />
        </clipPath>
        <path d={TROWEL} fill={PAL.steel} />
        <ellipse cx="84" cy="78" rx="20" ry="26" fill={PAL.slate} opacity="0.3" clipPath={`url(#${id})`} />
        <Shine d="M24 78Q40 67 58 65" width={3} opacity={0.6} />
        {/* The neck and the handle */}
        {line('M72 75L77 56Q78 51 83 48L88 45', PAL.slate, 6)}
        {line('M88 45L102 31', PAL.cardDark, 14)}
        {line('M86.8 43.8L100.8 29.8', PAL.wood, 9)}
        {line('M88 40L96 32', PAL.card, 2.4)}
        {line('M84.5 48.5L89 44', PAL.steel, 14.5, { cap: 'butt' })}
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
