import { remschijf } from '../echt/dagelijks';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, r1 } from '../kit';

/** The disc stands up and is seen a little from the left: a tall ellipse, its rim (thickness) to the right. */
const CX = 54;
const CY = 58;
const RX = 34;
const RY = 44;
/** How far the back face lies to the right (the disc's thickness in the slanted view). */
const T = 7;
/** A point on the disc's face at radius fraction f and angle a (degrees, 0 = right, clockwise). */
const on = (f: number, a: number): [number, number] => {
  const t = (a * Math.PI) / 180;
  return [r1(CX + RX * f * Math.cos(t)), r1(CY + RY * f * Math.sin(t))];
};

export default {
  // "de remschijf": the brake disc — a big steel disc standing up in 3/4 view, its thick rim on the right,
  // a shiny friction ring with cross-drilled holes, and the raised dark hub (the hat) with five bolt holes and the centre hole.
  'w.remschijf': remschijf,
} as Record<string, () => JSX.Element>;
