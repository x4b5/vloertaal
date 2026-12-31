import { Handje } from './leven/lijf';
import { diep } from './hand';
import type { FigureArm } from './bust';

/**
 * The closed far hand of a `Figure` (or `Pose`) once more, over the handle it holds: a tool drawn as `children` lies over
 * the far arm, so without this the fingers are behind it. `arm` is the same `far`; `skin` the shade of an arm in the
 * background (both hands in front) or the skin itself; `s` 0.88 for Amina and Jada.
 */
export const Vuist = ({ arm: [e, h], skin, s = 1 }: { arm: FigureArm; skin: string; s?: number }) => (
  <Handje at={h} dir={(Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI - 90} skin={skin} shade={diep(skin)} grip scale={s} />
);

/** The thumb of a hand whose fingers are behind a board or a tablet, on its front, the wrist left of (x, y). In a `Figure`'s units. */
export const DuimVoor = ({ x, y, skin }: { x: number; y: number; skin: [string, string] }) => (
  <path transform={`translate(${x} ${y})`} d="M-2.400 -1.600C-.6 -3.300 1.600 -4 3.200 -3.500C4.600 -3 4.400 -1.300 3 -1C1 -.6 -.4 .6 -1.600 1.800Z" fill={skin[0]} stroke={diep(skin[1])} strokeWidth=".35" />
);
