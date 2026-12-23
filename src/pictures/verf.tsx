import { Shine, PAL, limb, r1, type Pt } from './kit';

/** The arms of the splash: the direction, how far the drop at its end lies, and how big that drop is. */
const ARMS: [number, number, number][] = [
  [-98, 41, 11], [-58, 33, 9], [-30, 48, 7], [8, 35, 10], [40, 46, 9], [78, 36, 9], [101, 50, 6], [140, 38, 12], [178, 50, 6], [212, 37, 11], [240, 34, 9],
];

/**
 * A splash of paint: a round middle with thin arms that end in a drop, and two drops that flew off. The same
 * shape for every colour word, so only the colour differs (with fat lobes, green read as a bush: 23 December 2026).
 */
export function Splash({ color, shade, shine = PAL.white }: { color: string; shade: string; shine?: string }) {
  const at = (deg: number, r: number): Pt => [r1(60 + Math.cos((deg * Math.PI) / 180) * r), r1(60 + Math.sin((deg * Math.PI) / 180) * r)];
  const shape = (
    <>
      <circle cx="60" cy="60" r="31" />
      {ARMS.map(([deg, r, s]) => <path key={deg} d={limb(at(deg, 26), at(deg, r - s / 2), 24, s)} />)}
      {ARMS.map(([deg, r, s]) => <circle key={deg} cx={at(deg, r)[0]} cy={at(deg, r)[1]} r={s} />)}
      <circle cx="95" cy="15" r="5" />
      <circle cx="14" cy="98" r="4.4" />
    </>
  );
  return (
    <g>
      <g fill={shade} transform="translate(1.4 2.6)">{shape}</g>
      <g fill={color} transform="translate(-1 -1.4)">{shape}</g>
      <Shine d="M38 56Q40 42 54 38" color={shine} width={5} opacity={0.6} />
    </g>
  );
}
