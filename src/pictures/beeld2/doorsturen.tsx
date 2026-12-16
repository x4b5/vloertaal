import type { JSX } from 'react';
import { CurveArrow, Ground, PAL } from '../kit';

/** A house as in "verhuizen" (group24): wall with its shade side, a pitched roof, the door; (x, y) = bottom left. */
function House({ x, y, w, wall = PAL.paper, roof = PAL.clay, roofShade = PAL.clayShade }: {
  x: number; y: number; w: number; wall?: string; roof?: string; roofShade?: string;
}) {
  const h = w * 0.78;
  return (
    <g>
      <rect x={x + 2} y={y - h} width={w - 4} height={h} fill={wall} />
      <rect x={x + w * 0.62} y={y - h} width={w * 0.38 - 2} height={h} fill={PAL.paperShade} />
      <path d={`M${x - 3} ${y - h + 2}L${x + w / 2} ${y - h - w * 0.5}L${x + w + 3} ${y - h + 2}Z`} fill={roof} stroke={roof} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x + w / 2} ${y - h - w * 0.5}L${x + w + 3} ${y - h + 2}H${x + w / 2}Z`} fill={roofShade} />
      <rect x={x + w * 0.38} y={y - h * 0.55} width={w * 0.26} height={h * 0.55} rx="1.5" fill={PAL.wood} />
    </g>
  );
}

/** A white envelope seen from the front, its flap as a V; (x, y) = top left. */
function Envelope({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`} strokeLinejoin="round">
      <rect x={x} y={y + 3} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x + 2} ${y + 2}L${x + w / 2} ${y + h * 0.58}L${x + w - 2} ${y + 2}`} fill="none" stroke={PAL.mist} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "doorsturen": to forward (the post to your new address) — the template of "verhuizen": the old
  // house (grey) and the new one, the arrow from one to the other; but what travels is not the
  // moving box but a letter: the post goes on to the new house.
  'w.doorsturen': () => (
    <g>
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <House x={11} y={104} w={36} wall={PAL.mist} roof={PAL.steel} roofShade={PAL.slate} />
      <House x={73} y={104} w={36} />
      <CurveArrow from={[29, 50]} to={[91, 50]} bend={24} color={PAL.sky} width={7} head={12} />
      <Envelope x={43} y={16} w={34} h={23} rot={-6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
