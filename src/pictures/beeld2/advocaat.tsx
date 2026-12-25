import { ArmErbij } from '../handen';
import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust, StrangerBust } from '../bust';

/** A lawyer's briefcase: brown leather, a handle on top, a flap with two brass clasps; (x, y) = top left of the body. */
function Briefcase({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g strokeLinejoin="round">
      <path d={`M${x + w * 0.36} ${y}V${y - 6}Q${x + w * 0.36} ${y - 9} ${x + w * 0.4} ${y - 9}H${x + w * 0.6}Q${x + w * 0.64} ${y - 9} ${x + w * 0.64} ${y - 6}V${y}`} fill="none" stroke={PAL.clay} strokeWidth="4" />
      <Shade color="#4f2d18" opacity={1} at={[x + w + 4, y + h / 2, w * 0.2, h]}>
        <rect x={x} y={y} width={w} height={h} rx="2.5" fill={PAL.clayShade} />
      </Shade>
      <path d={`M${x} ${y + h * 0.38}H${x + w}`} stroke="#4f2d18" strokeWidth="2" />
      <rect x={x + w * 0.22} y={y + h * 0.3} width="6" height="6" rx="1" fill={PAL.brass} />
      <rect x={x + w * 0.78 - 6} y={y + h * 0.3} width="6" height="6" rx="1" fill={PAL.brass} />
      <Shine d={`M${x + 4} ${y + 5}H${x + w * 0.3}`} opacity={0.35} width={3} />
    </g>
  );
}

export default {
  // "de advocaat": the lawyer — a man in a suit (the stranger: not one of the cast) with his briefcase,
  // beside Bram, who needs his help. A memory picture ('hook'): "de agent" and "de rechter" of the same
  // lesson are the same stranger in a uniform or a gown; here he is in his suit with his briefcase.
  'w.advocaat': () => (
    <g>
      <Bust who="bram" x={28} y={118} scale={0.68} expr="thinking" bold />
      <StrangerBust x={80} y={118} scale={0.68} />
      <Briefcase x={64} y={103} w={30} h={20} />
      <ArmErbij from={[100, 101]} elbow={[108, 116]} to={[92, 113]} w={13} rotate={-80} scale={0.48} mirror sleeve={[PAL.slate, PAL.slateDark]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
