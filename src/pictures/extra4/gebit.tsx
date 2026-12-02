import type { JSX } from 'react';
import { PAL, Shine, Sparkle } from '../kit';

export default {
  // "het gebit": the teeth (all your teeth together) — style B (2 December 2026): the set of teeth
  // itself, as on a dentist's model, no longer a cartoon mouth with lips: the pink upper gum with
  // its row of white teeth, the lower gum with its row, the bite closed, and a sparkle (clean).
  'w.gebit': () => {
    // Upper teeth: x of each tooth's left edge, width, and how far it hangs down.
    const upper: [number, number, number][] = [
      [16, 10, 16], [27, 11, 19], [39, 10, 21], [50, 10, 23], [60, 10, 23], [71, 10, 21], [82, 11, 19], [94, 10, 16],
    ];
    const lower: [number, number, number][] = [
      [22, 10, 14], [33, 10, 16], [44, 7.6, 17], [52.2, 7.6, 17], [60.2, 7.6, 17], [68.2, 7.6, 17], [76.4, 10, 16], [87.4, 10, 14],
    ];
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Behind the teeth: the dark of the mouth (no lips: the set of teeth itself) */}
        <path d="M14 40Q60 26 106 40L106 84Q60 96 14 84Z" fill={PAL.mouth} />
        {/* The upper gum and its teeth */}
        {upper.map(([x, w, h]) => {
          const top = 40 - Math.abs(x + w / 2 - 60) * 0.22;
          return (
            <g key={`u${x}`}>
              <rect x={x} y={top - 4} width={w} height={h + 4} rx="2" fill={PAL.white} />
              <rect x={x + w * 0.64} y={top} width={w * 0.36} height={h - 1} rx="1.4" fill={PAL.paperShade} />
            </g>
          );
        })}
        <path d="M10 32Q60 14 110 32L108 42Q60 26 12 42Z" fill={PAL.redLight} />
        <path d="M86 23.4Q99 26.4 110 32L108 42Q99 37 86 33Z" fill={PAL.red} opacity=".22" />
        {/* The lower gum and its teeth, the bite closed */}
        {lower.map(([x, w, h]) => {
          const base = 84 - Math.abs(x + w / 2 - 60) * 0.16;
          return (
            <g key={`l${x}`}>
              <rect x={x} y={base - h} width={w} height={h + 4} rx="2" fill={PAL.white} />
              <rect x={x + w * 0.64} y={base - h + 1} width={w * 0.36} height={h - 1} rx="1.4" fill={PAL.paperShade} />
            </g>
          );
        })}
        <path d="M12 80Q60 92 108 80L110 92Q60 108 10 92Z" fill={PAL.redLight} />
        <path d="M86 86.4Q98 84 108 80L110 92Q99 97.6 86 99Z" fill={PAL.red} opacity=".22" />
        <Shine d="M24 44V54" width={2.6} opacity={0.6} color={PAL.paperShade} />
        <Sparkle x={104} y={110} r={7} />
        <Sparkle x={14} y={108} r={4.4} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
