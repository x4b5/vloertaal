import { remklauw } from '../echt/dagelijks';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, r1 } from '../kit';

/** The disc: centre and radii (it stands up, seen a little from the left), its thickness to the right. */
const CX = 50;
const CY = 64;
const RX = 34;
const RY = 40;
const T = 6;
/** A point at radius fraction f and angle a (degrees, 0 = right, clockwise) on the disc's face. */
const on = (f: number, a: number): [number, number] => {
  const t = (a * Math.PI) / 180;
  return [r1(CX + RX * f * Math.cos(t)), r1(CY + RY * f * Math.sin(t))];
};
/** A band round the disc from angle a0 to a1, between radius fractions f0 and f1, as a path. */
const band = (f0: number, f1: number, a0: number, a1: number) => {
  const n = 12;
  const out: string[] = [];
  for (let i = 0; i <= n; i++) out.push(on(f1, a0 + ((a1 - a0) * i) / n).join(' '));
  for (let i = n; i >= 0; i--) out.push(on(f0, a0 + ((a1 - a0) * i) / n).join(' '));
  return `M${out.join('L')}Z`;
};

export default {
  // "de remklauw": the brake caliper — a big red caliper clamped over the top-right edge of a steel brake
  // disc (seen in 3/4 view), with its two steel mounting bolts and the bleed nipple on top.
  'w.remklauw': remklauw,
} as Record<string, () => JSX.Element>;
