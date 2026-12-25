import { lijmkam, mixer } from './echt/apparaten';
import { Slag } from './kitMeer';
import { useId, type JSX } from 'react';
import { Ground, Move, PAL, Shine, r1 } from './kit';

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

/** Darker steel (the back of a pair of jaws, the far side of a spiral): one step under PAL.steel. */
const STEEL_DARK = '#5d6a75';
/** The dark side of the blue base: one step under PAL.blueShade. */
const BLUE_DEEP = '#0e5690';
/** The dark side of the red slide: one step under PAL.redShade. */
const RED_DEEP = '#8f2a19';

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

/** A flat face of a box, as a path. */
const face = (d: string, fill: string) => <path d={d} fill={fill} />;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** The trowel's blade seen from above: a point on the left, a straight back on the right. */
const TROWEL = 'M12 82Q38 60 68 60Q73 60 74.5 65L79 82Q80 87 75 88Q42 94 12 82Z';

/** The marks on one length of the folding ruler, its top edge at y: a long mark every fifth. */
const rulerMarks = (y: number) =>
  range(13)
    .map((i) => `M${24 + i * 6} ${r1(y + 0.8)}V${r1(y + (i % 5 === 0 ? 5.5 : 3.2))}`)
    .join('');

/** One length of the folding ruler, its top edge at y, with marks and a steel end. */
const rulerLength = (y: number, tipX: number) => (
  <g>
    <rect x="14" y={y} width="92" height="13" rx="2" fill={PAL.yellowShade} />
    <rect x="14" y={y} width="92" height="9.8" rx="2" fill={PAL.yellow} />
    {line(rulerMarks(y), PAL.brown, 1.4)}
    <rect x={tipX} y={y} width="4.5" height="13" rx="1.5" fill={PAL.steel} />
  </g>
);

/** A steel hinge of the folding ruler. */
const hinge = (cx: number, cy: number) => (
  <g>
    <circle cx={cx} cy={cy} r="5.6" fill={PAL.steel} />
    <circle cx={cx} cy={cy} r="2.2" fill={PAL.slate} />
  </g>
);

export default {
  // "de lijmkam": the notched trowel — a steel blade with square teeth and a wooden grip, standing
  // on a white glue plate combed into ridges.
  'w.lijmkam': lijmkam,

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

  // "de tegelsnijder": the tile cutter — big: a long blue base with a white tile on it, a steel rail on
  // posts over it, and a red slide whose big orange lever is pressed down to score and snap the tile.
  'w.tegelsnijder': () => (
    <g transform="translate(60 64) scale(1.22) translate(-60 -64)">
      <Slag d="M15.1 88.8L90.1 88.8L104.9 69.4L29.9 69.4Z" />
      {/* The base */}
      {face('M17.7 86.3L88 86.3L88 81.2L17.7 81.2Z', PAL.blueShade)}
      {face('M88 86.3L101.1 69.1L101.1 64L88 81.2Z', BLUE_DEEP)}
      {face('M17.7 81.2L88 81.2L101.1 64L30.8 64Z', PAL.blue)}
      {/* The tile */}
      {face('M36.2 79.5L72.1 79.5L72.1 77.6L36.2 77.6Z', PAL.mist)}
      {face('M72.1 79.5L82.6 65.8L82.6 63.8L72.1 77.6Z', PAL.line)}
      {face('M36.2 77.6L72.1 77.6L82.6 63.8L46.7 63.8Z', PAL.paper)}
      {/* The scored line: on the intro card it is drawn as the slide runs along the tile */}
      <Move kind="grow" grow={0.1}>
        {line('M41.4 70.6L63.3 70.6', PAL.line, 1.2)}
      </Move>
      {/* The posts and the rail */}
      {face('M23 75.2L28.5 75.2L28.5 60.4L23 60.4Z', PAL.steel)}
      {face('M28.5 75.2L32.4 70.1L32.4 55.2L28.5 60.4Z', PAL.slate)}
      {face('M23 60.4L28.5 60.4L32.4 55.2L27 55.2Z', PAL.mist)}
      {face('M86.3 75.2L91.8 75.2L91.8 60.4L86.3 60.4Z', PAL.steel)}
      {face('M91.8 75.2L95.7 70.1L95.7 55.2L91.8 60.4Z', PAL.slate)}
      {face('M86.3 60.4L91.8 60.4L95.7 55.2L90.3 55.2Z', PAL.mist)}
      {line('M27.7 56.6L91 56.6', PAL.steel, 4.3)}
      {line('M28.9 55.6L89.8 55.6', PAL.mist, 1.4)}
      {/* The slide and its lever: on the intro card it runs along the rail over the tile */}
      <Move kind="from" dx={-22}>
        {face('M60.2 63.9L70.4 63.9L70.4 56.1L60.2 56.1Z', PAL.redShade)}
        {face('M70.4 63.9L75 57.9L75 50.1L70.4 56.1Z', RED_DEEP)}
        {face('M60.2 56.1L70.4 56.1L75 50.1L64.8 50.1Z', PAL.red)}
        {line('M68 53.1L96 46', PAL.slate, 3.9)}
        {line('M84 49L96 46', PAL.orange, 7.4)}
        {line('M85 47.6L95 45', PAL.orangeLight, 1.9)}
      </Move>
    </g>
  ),

  // "de nijptang": the pincers — a closed round head of two steel half rings meeting at the
  // cutting edge, a dark pivot, two red handles opening downwards.
  // On the intro card the two halves turn shut round the pivot: the handles squeeze, the jaws close.
  'w.nijptang': () => (
    <g transform="translate(60 60) scale(0.92) rotate(-14) translate(-60 -61)">
      <Move kind="turn" turn={25} at={[60, 42.5]}>{line('M62 42Q52 70 49 106', STEEL_DARK, 8)}</Move>
      <Move kind="turn" turn={-25} at={[60, 42.5]}>{line('M58 42Q68 70 71 106', PAL.steel, 8)}</Move>
      {/* The handles, slightly open */}
      <Move kind="turn" turn={25} at={[60, 42.5]}>
        {line('M55.9 62.5Q50.95 82.6 49 106', PAL.red, 11.5)}
        {line('M54.3 66Q50.2 84 48.6 102', PAL.redLight, 2, { opacity: 0.75 })}
      </Move>
      <Move kind="turn" turn={-25} at={[60, 42.5]}>
        {line('M64.1 62.5Q69.05 82.6 71 106', PAL.redShade, 11.5)}
        {line('M63.2 64Q67.8 83 69.6 105', PAL.red, 6.5)}
      </Move>
      {/* The round head: two half rings whose cutting edges meet at the top, and the pivot */}
      <Move kind="turn" turn={25} at={[60, 42.5]}>{line('M62.5 41C78 38 77 17 60.9 17', STEEL_DARK, 9.5, { cap: 'butt' })}</Move>
      <Move kind="turn" turn={-25} at={[60, 42.5]}>
        {line('M57.5 41C42 38 43 17 59.1 17', PAL.steel, 9.5, { cap: 'butt' })}
        <Shine d="M45.5 33C44.5 27 47 22 52 19.5" width={2.2} opacity={0.55} />
      </Move>
      <circle cx="60" cy="42.5" r="5.2" fill={PAL.slate} />
      <circle cx="60" cy="42.5" r="1.9" fill={PAL.mist} />
    </g>
  ),

  // "de mixer": the paddle mixer — a grey bucket of mortar; the steel shaft comes down into it, its
  // flat spiral paddle half out of the mortar, and a curved arrow round it on the surface: it stirs.
  'w.mixer': mixer,

  'w.duimstok': () => (
    <g>
      <Ground cx={60} cy={100} rx={48} ry={4} />
      {/* The folded middle length: same yellow, shade edge and marks as the others */}
      <g transform="translate(60 60.25) rotate(-33.24)">
        <rect x="-44.25" y="-6" width="88.5" height="12" fill={PAL.yellowShade} />
        <rect x="-44.25" y="-6" width="88.5" height="9" fill={PAL.yellow} />
        {line(range(13).map((i) => `M${-36 + i * 6} -5.2V${i % 5 === 0 ? -0.5 : -2.8}`).join(''), PAL.brown, 1.4)}
      </g>
      {rulerLength(23.5, 14)}
      {/* The bottom length: on the intro card it folds open around its hinge, off the middle length */}
      <Move kind="turn" turn={-32} at={[20, 88.5]}>
        {rulerLength(82, 101.5)}
      </Move>
      {hinge(100, 30)}
      {hinge(20, 88.5)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
