import { Strijkt } from './film';
import { stofhoop, handveger } from './echt/werkplaats';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { Ground, Hand, Move, PAL, SKIN, Shade, Shine } from './kit';

/**
 * Word pictures, group 57 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The lesson "Getting ready to paint" (u.afbouw): four things and two actions of the painter
 * before the paint goes on.
 *
 *  - the putty knife (het plamuurmes): lying on the floor, seen at a slant: a wide, thin steel
 *    blade with a white dab of filler on it, a short ferrule and a thick orange handle.
 *  - the sandpaper (het schuurpapier): a red-brown roll standing on its end (its top shows the
 *    rolled-up layers) with a strip unrolled in front of it, both covered in fine grit.
 *  - the paint scraper (de verfkrabber): lying on the floor at a slant: a steel triangle with a hole
 *    on a thin shaft and a blue handle, flakes of old green paint at its edge.
 *  - the hand brush (het stoffertje): a wooden brush with yellow bristles, tilted as it sweeps, and
 *    the grey heap of dust it sweeps together.
 *  - to sand (schuren): a hand on a sanding block with thick red-brown sandpaper under it, on a
 *    grey board, dust at both ends, under a double arrow (back and forth).
 *  - to mask off (afplakken): a wall next to a white window frame; a strip of blue painter's tape
 *    runs along the frame up to its roll, and the green paint on the wall runs onto the tape, so the
 *    frame stays clean (redrawn by hand on 20 November 2026; round 7, 5 December 2026: a clear window,
 *    blue tape).
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour:
 * a wide steel blade on an orange handle, a red-brown roll, a steel triangle on a blue handle,
 * a tilted wooden brush with yellow bristles, a hand on a block under an arrow, and a wall with green
 * paint, a blue tape strip and a white window. Only the brush is wooden.
 */

/** Sandpaper (schuurpapier, schuren): grit face, its shade, the grains and the pale paper back. */
const GRIT = { base: PAL.clay, shade: PAL.clayShade, grain: '#a8471f', fleck: PAL.clayLight, back: '#f6dcae' } as const;

/**
 * Fine grit: a fixed, uneven scatter of small grains in the box (x, y, w, h), dark and light,
 * with `keep` to leave out grains outside a shape. Not a grid, so it reads as a rough surface.
 */
function Grit({ x, y, w, h, step = 5.2, keep }: { x: number; y: number; w: number; h: number; step?: number; keep?: (px: number, py: number) => boolean }) {
  const dark: string[] = [];
  const light: string[] = [];
  let k = 0;
  for (let gy = y + step / 2; gy < y + h; gy += step * 0.86) {
    for (let gx = x + step / 2; gx < x + w; gx += step) {
      k += 1;
      const px = Math.round((gx + (((k * 7919) % 17) / 17 - 0.5) * step * 0.9) * 10) / 10;
      const py = Math.round((gy + (((k * 104729) % 13) / 13 - 0.5) * step * 0.7) * 10) / 10;
      if (keep && !keep(px, py)) continue;
      (k % 3 === 0 ? light : dark).push(`M${px} ${py}h0.01`);
    }
  }
  return (
    <g>
      <path d={dark.join('')} stroke={GRIT.grain} strokeWidth="2.2" strokeLinecap="round" />
      <path d={light.join('')} stroke={GRIT.fleck} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** The sandpaper roll standing on its end: the body, then the unrolled strip in front. */
const ROLL = { cx: 42, top: 26, bottom: 84, rx: 26, ry: 10 } as const;
const STRIP = 'M30 92L96 80Q100 79.5 102 82L108 96Q109 99 105 99.6L34 104Z';

export default {
  // "het schuurpapier": the sandpaper — a red-brown roll standing on its end (the top shows the
  // rolled-up layers) with a strip unrolled in front of it, both covered in fine grit.
  'w.schuurpapier': () => (
    <g strokeLinejoin="round">
      <Ground cx={64} cy={100} rx={46} ry={7} />
      {/* The roll's body with its grit, darker on the right */}
      <Shade color={GRIT.shade} opacity={1} at={[ROLL.cx + 34, 60, 16, 50]}>
        <path d={`M${ROLL.cx - ROLL.rx} ${ROLL.top}V${ROLL.bottom}A${ROLL.rx} ${ROLL.ry} 0 0 0 ${ROLL.cx + ROLL.rx} ${ROLL.bottom}V${ROLL.top}Z`} fill={GRIT.base} />
      </Shade>
      <Grit x={17} y={30} w={44} h={60} keep={(px, py) => py < ROLL.bottom + 8 * Math.sqrt(Math.max(0, 1 - ((px - ROLL.cx) / ROLL.rx) ** 2))} />
      {/* The top: the rolled-up layers (pale back and grit in turns), the hollow core */}
      <ellipse cx={ROLL.cx} cy={ROLL.top} rx={ROLL.rx} ry={ROLL.ry} fill={GRIT.back} />
      <ellipse cx={ROLL.cx} cy={ROLL.top} rx={ROLL.rx - 5} ry={ROLL.ry - 2} fill={GRIT.shade} />
      <ellipse cx={ROLL.cx} cy={ROLL.top} rx={ROLL.rx - 8} ry={ROLL.ry - 3.2} fill={GRIT.back} />
      <ellipse cx={ROLL.cx} cy={ROLL.top} rx={ROLL.rx - 13} ry={ROLL.ry - 5} fill={PAL.slate} />
      {/* The strip unrolled in front: its pale edge, then its gritty face */}
      <path d={STRIP} fill={GRIT.back} transform="translate(0 3)" />
      <path d={STRIP} fill={GRIT.base} />
      <Grit x={30} y={80} w={78} h={24} step={4.8} keep={(px, py) => py > 92 - (px - 30) * 0.17 + 1.5 && py < 104 - (px - 34) * 0.06 - 1.5 && px > 33 && px < 104} />
      <Shine d="M21 36V58" color={PAL.clayLight} width={3.4} opacity={1} />
    </g>
  ),

  'w.stoffertje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-2 -6)">{stofhoop()}</g>
      <Strijkt dx={24} n={3} ms={3000} op={[2, -7]}>
        <g transform="translate(-60 -55) scale(1.5)">{handveger()}</g>
      </Strijkt>
    </g>
  ),
  'w.schuren': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={102} rx={50} ry={4} />
      {/* The board: front, side, top */}
      <polygon points="10,90 88,90 88,98 10,98" fill={PAL.line} />
      <polygon points="88,90 110,74 110,82 88,98" fill={PAL.steel} />
      <polygon points="10,90 88,90 110,74 32,74" fill={PAL.mist} />
      {/* Dust at both ends of the block */}
      <Move kind="show">
        <path d="M18 88Q19 81 25 82Q29 79 32 84L33 88Z" fill={PAL.paper} />
        <path d="M86 81Q87 75 92 76Q96 74 98 79L98 81Z" fill={PAL.paper} />
      </Move>
      {/* The sandpaper: thick, its grit on the front edge, then the block on it */}
      <Strijkt dx={-16} n={4} ms={3000} zaag>
      <polygon points="34,78 80,78 92,69 92,76 80,86 34,86" fill={GRIT.shade} />
      <polygon points="34,78 80,78 80,86 34,86" fill={GRIT.base} />
      <Grit x={34} y={78} w={46} h={8} step={4.4} />
      <polygon points="80,78 92,69 92,57 80,66" fill={PAL.slateDark} />
      <rect x="36" y="66" width="44" height="12" fill={PAL.slate} />
      <polygon points="36,66 80,66 92,57 48,57" fill={PAL.steel} />
      {/* The hand flat on the block, seen from the side (5 December 2026, pose "side", palm down),
          the fingers forward, the sleeve to the right */}
      <Hand pose="side" x={98} y={55} rotate={-97} scale={0.84} skin={SKIN.amina} sleeve={[PAL.orange, PAL.orangeShade]} mirror />
      </Strijkt>
      {/* Back and forth */}
      <Arrow from={[52, 22]} to={[14, 22]} color={PAL.sky} width={7} head={12} />
      <Arrow from={[48, 22]} to={[86, 22]} color={PAL.sky} width={7} head={12} />
    </g>
  ),

} as Record<string, () => JSX.Element>;
