import type { ReactNode } from 'react';
import { pose, zacht } from '../gang';
import { PAL, SKIN, r1, type Pt } from '../kit';
import { Onderarm, omDing, type Greep } from '../mens/hand';

/*
 * Trades (Xavier, 28 December 2026: "let er op dat de handelingen ook technisch correct in beweging worden gebracht. Dus
 * bijvoorbeeld metselen moet dan ook technisch kloppen"). Every film here is the job as somebody who learned it does it:
 * in that order, in that direction, the tool on the work with the right edge. What it leaves behind comes from the tool.
 */

export const HENK = { skin: SKIN.henk, kleur: [PAL.paper, PAL.paperShade] as [string, string] };
export const BRAM = { skin: SKIN.bram, kleur: [PAL.blueLight, PAL.blue] as [string, string] };
export const JADA = { skin: SKIN.jada, kleur: [PAL.yellow, PAL.yellowShade] as [string, string] };
export const AMINA = { skin: SKIN.amina, kleur: [PAL.green, PAL.greenShade] as [string, string] };
type Wie = typeof HENK;

/** Moved, and turned about `at`. */
export const zet = (x: number, y: number, h = 0, at: Pt = [0, 0]) => `translate(${r1(x)} ${r1(y)})${h ? ` rotate(${r1(h)} ${at.join(' ')})` : ''}`;

/**
 * A hand with its forearm round a handle at `op`, whose axis runs at `as` from the working end to the free end. `arm` is
 * where the elbow is from the wrist: off the card, where the person stands.
 */
export function Vat({ v = 'sleutel', op, as, s = 0.9, arm, wie, spiegel, vrij }: { v?: Greep; op: Pt; as: number; s?: number; arm: Pt; wie: Wie; spiegel?: boolean; vrij?: boolean }) {
  const m = omDing(v, op, as, s, spiegel);
  const k = Math.max(1, 125 / Math.hypot(...arm));
  return <Onderarm v={v} {...m} scale={s} spiegel={spiegel} vrij={vrij} el={[m.x + arm[0] * k, m.y + arm[1] * k]} {...wie} />;
}

/** Numbers along moments, `[moment, ...numbers]`: see `pose`. */
export const langs = (t: number, ...rij: number[][]): number[] => pose(t, ...rij.map(([m, ...p]) => [m, { p }] as [number, { p: number[] }])).p;

/** A number between 0 and 1 that is always the same for `i`: for lumps and grains. */
export const los = (i: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1);

/** Shows what is left of (right of) `x`, or above (below) `y`: a cut-out that follows the tool. */
export function Tot({ id, x = -20, y = -20, w = 160, h = 160, children }: { id: string; x?: number; y?: number; w?: number; h?: number; children: ReactNode }) {
  return (
    <>
      <clipPath id={`vak-${id}`}><rect x={r1(x)} y={r1(y)} width={r1(Math.max(0, w))} height={r1(Math.max(0, h))} /></clipPath>
      <g clipPath={`url(#vak-${id})`}>{children}</g>
    </>
  );
}
export { zacht };
