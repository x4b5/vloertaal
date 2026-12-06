import type { JSX } from 'react';
import { PAL, Hand, SKIN } from '../kit';

/** A flat ventilation filter, top left at (x, y), w by h: a frame round folded (pleated) material. */
const Filter = ({ x, y, w, h, dirty }: { x: number; y: number; w: number; h: number; dirty: boolean }) => {
  const n = 7;
  const step = (w - 8) / n;
  const pleats = Array.from({ length: n }, (_, i) => `M${x + 4 + i * step} ${y + 4}V${y + h - 4}`).join('');
  return (
    <g>
      <rect x={x + 2} y={y + 3} width={w} height={h} rx="1.6" fill={dirty ? PAL.slate : PAL.steel} />
      <rect x={x} y={y} width={w} height={h} rx="1.6" fill={dirty ? PAL.steelDark : PAL.steel} />
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill={dirty ? PAL.coat : PAL.white} />
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x + 4 + i * step + step / 2} y={y + 4} width={step / 2} height={h - 8} fill={dirty ? PAL.coatShade : PAL.paperShade} />
      ))}
      <path d={pleats} stroke={dirty ? PAL.coatLight : PAL.mist} strokeWidth="1.2" />
      {dirty && (
        // Dust in clumps on the dirty one
        <g fill={PAL.brown} opacity=".55">
          <circle cx={x + w * 0.3} cy={y + h * 0.4} r="3" />
          <circle cx={x + w * 0.62} cy={y + h * 0.6} r="3.6" />
          <circle cx={x + w * 0.8} cy={y + h * 0.3} r="2.4" />
          <circle cx={x + w * 0.45} cy={y + h * 0.75} r="2.4" />
        </g>
      )}
    </g>
  );
};

export default {
  // "het filter": the filter — a dusty grey ventilation filter (a frame round folded material, clumps of
  // dust on it) held up in two hands, and behind it a clean white one, the new filter.
  'w.filter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Filter x={50} y={10} w={60} h={38} dirty={false} />
      <Filter x={12} y={40} w={76} h={46} dirty />
      <Hand pose="grip" x={24} y={99} rotate={-4} scale={0.66} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      <Hand pose="grip" x={76} y={99} rotate={4} scale={0.66} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
