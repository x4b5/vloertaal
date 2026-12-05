import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** A fence post at (x, y) (its foot), `h` tall. */
const post = (x: number, y: number, h: number) => <rect key={`${x}-${y}`} x={x - 1.8} y={y - h} width="3.6" height={h} rx="1" fill={PAL.slate} />;

export default {
  // "het terrein": the grounds (the land around a building) — a company building seen a little from the
  // front, standing on one plain green plot of land, and a steel fence with a gate round the whole plot:
  // the land inside the fence is the grounds.
  'w.terrein': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The plot: one green plane, its front edge */}
      <path d="M6 100L22 62H98L114 100Z" fill={PAL.leaf} />
      <path d="M6 100H114V104H6Z" fill={PAL.leafShade} />
      {/* The building at the back, in the middle */}
      <path d="M36 72V36H76V72Z" fill={PAL.paper} />
      <path d="M76 72V36L90 30V66Z" fill={PAL.mist} />
      <path d="M34 36H76L90 30H48Z" fill={PAL.slate} />
      <g fill={PAL.sky}>
        <rect x="41" y="42" width="9" height="8" rx="1" />
        <rect x="62" y="42" width="9" height="8" rx="1" />
        <rect x="41" y="56" width="9" height="8" rx="1" />
      </g>
      <rect x="56" y="56" width="10" height="16" rx="1" fill={PAL.cardDark} />
      {/* The fence round the plot: the back and side wires, then the front with its open gate */}
      <path d="M22 62H98M22 54H98" stroke={PAL.steel} strokeWidth="1.6" />
      {[22, 40, 80, 98].map((x) => post(x, 63, 11))}
      <path d="M6 100L22 62M6 88L22 54M114 100L98 62M114 88L98 54" stroke={PAL.steelDark} strokeWidth="2" />
      {post(14, 82, 14)}
      {post(106, 82, 14)}
      <path d="M6 100H48M6 86H48M72 100H114M72 86H114" stroke={PAL.steelDark} strokeWidth="2.4" />
      <g stroke={PAL.line} strokeWidth="1.3" className="pic-fine">
        <path d="M10 98L20 88M20 98L30 88M30 98L40 88M76 98L86 88M86 98L96 88M96 98L106 88" />
      </g>
      {[6, 20, 34, 48, 72, 86, 100, 114].map((x) => post(x, 102, 20))}
      {/* The gate, standing open */}
      <path d="M48 100L60 92M48 86L60 78M60 78V92" stroke={PAL.steelDark} strokeWidth="2.4" />
      <Shine d="M40 40V48" width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
