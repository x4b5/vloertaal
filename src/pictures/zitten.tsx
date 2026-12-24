import { PAL, limb } from './kit';

/**
 * The legs of someone who sits facing us (24 December 2026, the owner on "de baas": he seems to sit on a
 * chair, but it does not look like it): the thighs come towards us and end in the knees, the shins go down
 * to the shoes on the floor. (x, y) is the middle between the knees.
 */
export function SittingLegs({ x, y, floor, s = 1, cloth, shoe = PAL.brown }: { x: number; y: number; floor: number; s?: number; cloth: [string, string]; shoe?: string }) {
  return (
    <g strokeLinejoin="round">
      {[-1, 1].map((k) => {
        const kx = x + k * 9 * s;
        const fx = x + k * 8.6 * s;
        return (
          <g key={k}>
            <path d={limb([kx, y + 2], [fx, floor - 4 * s], 11.4 * s, 8.6 * s)} fill={cloth[1]} />
            <path d={`M${fx - 6 * s} ${floor}Q${fx - 6.4 * s} ${floor - 8 * s} ${fx} ${floor - 8 * s}Q${fx + 6.4 * s} ${floor - 8 * s} ${fx + 6 * s} ${floor}Z`} fill={shoe} />
            <path d={limb([x + k * 7.6 * s, y - 7 * s], [kx, y], 14 * s, 13.4 * s)} fill={cloth[0]} />
          </g>
        );
      })}
    </g>
  );
}
