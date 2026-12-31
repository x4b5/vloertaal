import type { ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import { Figure, type FigureClothes } from './bust';
import { PAL, limb } from './kit';

/**
 * Someone lying on their back on the floor, head on the left, toes up (23 December 2026): the cast's
 * whole `Figure` turned on its side, so the legs, the arms and the body keep an adult's proportions.
 * The head is a little larger than standing, so a small picture still shows the eyes open or closed.
 * The floor is at y; the body is about 24 high and runs from x to x + 104.
 */
export function Lying({ who, x = 8, y = 104, clothes, head }: { who: CharacterId; x?: number; y?: number; clothes?: FigureClothes; head: ReactNode }) {
  return (
    <g transform={`translate(${x + 104} ${y - 13}) rotate(-90)`}>
      <Figure who={who} x={0} y={0} step={0.1} clothes={clothes} head={head} headSize={0.4} far={[[-15, -58], [-14, -45]]} near={[[13.5, -58.5], [4, -50]]} />
    </g>
  );
}

/** The folded legs of someone who kneels on the floor behind something, seen from the front left: the
 *  hips at (x, y), the knees on the floor at `floor`, the feet out behind to the right. */
export function KneelingLegs({ x, y, floor, cloth }: { x: number; y: number; floor: number; cloth: [string, string] }) {
  return (
    <g>
      <path d={limb([x + 6, floor - 5], [x + 25, floor - 4], 8, 6.4)} fill={cloth[1]} />
      <path d={`M${x + 22} ${floor - 7.6}L${x + 27} ${floor - 8}Q${x + 31} ${floor - 5} ${x + 30} ${floor}H${x + 25}Z`} fill={PAL.slateDark} />
      <path d={limb([x + 8, y], [x + 2, floor - 6], 16, 11)} fill={cloth[1]} />
      <path d={limb([x - 6, y], [x - 12, floor - 6], 16, 11)} fill={cloth[0]} />
    </g>
  );
}
