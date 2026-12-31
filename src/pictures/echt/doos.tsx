import { bovenop, voor, zij, type Plek } from './ruimte';
import { blok, tint, type Teken } from './teken';

/** A solid box with tape, in the space of `r` with its front at `x + l`. */
export function doos(p: Teken, r: Plek, x: number, y: number, z: number, l: number, b: number, h: number, kleur = '#d3a067', tape = true): void {
  const S = zij(r, z + h, y);
  const V = voor(r, z + h, x + l);
  const T = bovenop(r, z + h);
  p.op(T, () => p.p(blok(x, y, l, b), p.lin(x, y, x + l, y + b, [0, tint(kleur, 0.3)], [1, tint(kleur, 0.5)])));
  p.op(V, () => p.p(blok(y, 0, b, h), p.lin(y, 0, y + b, h, [0, tint(kleur, -0.2)], [1, tint(kleur, -0.42)])));
  p.op(S, () => p.p(blok(x, 0, l, h), p.lin(x, 0, x + l, h, [0, tint(kleur, 0.12)], [1, tint(kleur, -0.12)])));
  if (!tape) return;
  const m = x + l / 2;
  const w = l * 0.07;
  p.op(T, () => p.p(blok(m - w, y, w * 2, b), '#f0dcb8', { o: 0.75 }));
  p.op(S, () => p.p(blok(m - w, 0, w * 2, h * 0.3), '#f0dcb8', { o: 0.75 }));
}
/** A pallet: three blocks and the boards on them. */
export function pallet(p: Teken, r: Plek, x: number, y: number, z: number, l: number, b: number): void {
  const hout = '#c08a4e';
  p.op(voor(r, z + 24, x + l), () => p.p(blok(y, 0, b, 22), '#33200f'));
  p.op(zij(r, z + 24, y), () => p.p(blok(x, 0, l, 22), '#3f2812'));
  for (const i of [0, 0.42, 0.84]) {
    p.op(voor(r, z + 18, x + l), () => p.p(blok(y + b * i, 0, b * 0.16, 18), tint(hout, -0.4)));
    p.op(zij(r, z + 18, y), () => p.p(blok(x + l * i, 0, l * 0.16, 18), tint(hout, -0.1)));
  }
  doos(p, r, x, y, z + 16, l, b, 9, hout, false);
}
