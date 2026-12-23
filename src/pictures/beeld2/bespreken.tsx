import type { JSX } from 'react';
import { Box, PAL } from '../kit';
import { Bust } from '../bust';

/**
 * One bubble shared by two speakers: a rounded box with a tail down to each of them, the depth edge
 * under it (as the kit's Bubble). The tails end at (lx, ty) and (rx, ty).
 */
function SharedBubble({ x, y, w, h, lx, rx, ty }: { x: number; y: number; w: number; h: number; lx: number; rx: number; ty: number }) {
  const r = 4;
  const b = y + h;
  const d = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${x + w - r} ${b}` +
    `H${rx + 4}L${rx} ${ty}L${rx - 12} ${b}H${lx + 12}L${lx} ${ty}L${lx - 4} ${b}` +
    `H${x + r}A${r} ${r} 0 0 1 ${x} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  return (
    <g strokeLinejoin="round">
      <path d={d} fill={PAL.ice} stroke={PAL.ice} strokeWidth="1.2" transform="translate(0 3)" />
      <path d={d} fill="#e3f5ff" stroke="#e3f5ff" strokeWidth="1.2" />
    </g>
  );
}

export default {
  // "bespreken": to talk about, to discuss — the Gesprek template (Bram left, Henk right; as in
  // "de vraag" and "het misverstand"), both talking, and ONE bubble over the two of them with a tail
  // to each: in it the box of the family (the thing, the work). They talk together about one thing
  // (not "het gesprek", the table with two mugs; not "het misverstand", two bubbles that differ).
  'w.bespreken': () => (
    <g>
      <Bust who="henk" x={93.28} y={127.6} scale={0.7} flip bold talk />
      <Bust who="bram" x={26.72} y={127.6} scale={0.7} bold talk />
      <g transform="translate(9 0.3) scale(0.85)">
        <SharedBubble x={18} y={4} w={84} h={36} lx={38} rx={82} ty={52} />
        <Box x={46} y={12} w={24} h={19} depth={8} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
