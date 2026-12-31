import { HENK, Vat } from './vak/delen';
import { Strijkt } from './film';
import { stofhoop, handveger } from './echt/werkplaats';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from './kit';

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
      <g transform="translate(118 -6) scale(-1 1)">{stofhoop()}</g>
      <Strijkt dx={-16} n={3} ms={3000} op={[-1, -7]}>
        <g transform="translate(-6 12) scale(.88)">
          <g transform="translate(164 -24) scale(-1.25 1.25)">{handveger()}</g>
          <Vat v="veger" op={[33, 79]} as={200} s={1.15} arm={[-34, -60]} wie={HENK} />
        </g>
      </Strijkt>
    </g>
  ),

} as Record<string, () => JSX.Element>;
