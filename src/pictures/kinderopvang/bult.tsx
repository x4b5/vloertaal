import type { JSX } from 'react';
import { Motion, PAL, SKIN, Shine } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de bult": the bump on the head — a toddler's head and shoulders (the style-B child of child.tsx), a
  // little sad; on its forehead, at the edge of the hair, a round red-pink bump with a shine, and short
  // lines round it (it hurts a bit).
  'w.bult': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={58} y={116} scale={1.08} age="toddler" skin={SKIN.henk} hair="short" tone="blond" shirt={[PAL.sky, PAL.skyShade]} emotion="sad" />
      {/* The bump */}
      <circle cx="71" cy="29" r="8" fill={PAL.red} />
      <circle cx="69.8" cy="27.8" r="6.2" fill={PAL.redLight} />
      <circle cx="71" cy="29" r="4" fill={PAL.red} opacity=".55" />
      <Shine d="M66.6 25.6Q67.6 23.8 69.4 23.4" width={2} opacity={0.9} />
      <Motion x={71} y={29} dir={-50} spread={80} n={3} len={6} gap={12} color={PAL.red} width={2.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
