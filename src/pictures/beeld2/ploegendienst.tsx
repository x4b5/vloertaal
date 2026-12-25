import type { JSX, ReactNode } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { HardHat } from '../kitMeer';

/** One shift as a tile, as in "de dienst" (group11): a paper tile, its centre at (cx, cy). */
function Tile({ cx, cy, children }: { cx: number; cy: number; children: ReactNode }) {
  return (
    <g>
      <rect x={cx - 17} y={cy - 17} width="34" height="34" rx="2" fill={PAL.paperShade} transform="translate(0 3)" />
      <rect x={cx - 17} y={cy - 17} width="34" height="34" rx="2" fill={PAL.paper} />
      <g transform={`translate(${cx} ${cy}) scale(1.2) translate(${-cx} ${-cy})`}>{children}</g>
    </g>
  );
}

/** The sun half over the horizon, as in "de dienst"; `up` puts a chevron up (morning) or down (evening). */
function Sun({ cx, cy, up }: { cx: number; cy: number; up: boolean }) {
  const y = cy + 6;
  return (
    <g>
      <path d={`M${cx - 10} ${y}H${cx + 10}`} stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      <path d={`M${cx - 7} ${y}A7 7 0 0 1 ${cx + 7} ${y}Z`} fill={PAL.yellow} />
      <path d={`M${cx} ${y - 10}V${y - 12.4}M${cx - 8} ${y - 6.6}L${cx - 9.6} ${y - 8.2}M${cx + 8} ${y - 6.6}L${cx + 9.6} ${y - 8.2}`} stroke={PAL.yellowShade} strokeWidth="2" strokeLinecap="round" />
      <path d={up ? `M${cx - 4} ${cy - 8}L${cx} ${cy - 12}L${cx + 4} ${cy - 8}` : `M${cx - 4} ${cy - 12}L${cx} ${cy - 8}L${cx + 4} ${cy - 12}`} fill="none" stroke={PAL.orangeShade} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "de ploegendienst": shift work (early, late and night shifts in turn) — the three shift tiles of
  // "de dienst" (the sun coming up, the sun going down, the moon) in a ring, joined by arrows that
  // go round and round; Bram's hard hat in the middle: your work moves through all three.
  // A memory picture ('hook').
  'w.ploegendienst': () => {
    const c: [number, number] = [60, 64];
    const r = 40;
    const at = (deg: number): [number, number] => [c[0] + Math.cos((deg * Math.PI) / 180) * r, c[1] + Math.sin((deg * Math.PI) / 180) * r];
    const [e, l, n] = [at(-90), at(30), at(150)];
    const arc = (a: number, b: number) => <CurveArrow from={at(a)} to={at(b)} bend={-9} color={PAL.sky} width={5} head={9} />;
    return (
      <g>
        {arc(-62, 2)}
        {arc(58, 122)}
        {arc(178, 242)}
        <Tile cx={e[0]} cy={e[1]}><Sun cx={e[0]} cy={e[1]} up /></Tile>
        <Tile cx={l[0]} cy={l[1]}><Sun cx={l[0]} cy={l[1]} up={false} /></Tile>
        <Tile cx={n[0]} cy={n[1]}>
          <path d={`M${n[0] - 2} ${n[1] - 10}A10 10 0 1 0 ${n[0] + 8} ${n[1] + 5}A8 8 0 0 1 ${n[0] - 2} ${n[1] - 10}Z`} fill={PAL.slate} />
        </Tile>
        <HardHat x={60} y={73} s={0.32} worn />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
