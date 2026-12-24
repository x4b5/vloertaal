import type { JSX } from 'react';
import { Motion, PAL, SKIN, Shine } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de bult": the bump on the head — a toddler's head and shoulders (the style-B child of child.tsx), a
  // little sad; on its forehead, at the edge of the hair, a round red-pink bump with a shine, and short
  // lines round it (it hurts a bit). Toddler proportions: the head is drawn again a size bigger and a
  // little lower over the bust's own head, so it sits big and round on small shoulders with hardly any
  // neck (a small child, not a teenager).
  'w.bult': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={58} y={116} scale={0.96} age="toddler" skin={SKIN.henk} hair="short" tone="blond" shirt={[PAL.sky, PAL.skyShade]} emotion="sad" />
      {/* The bump */}
      <circle cx="69" cy="40" r="8.6" fill={PAL.red} />
      <circle cx="67.8" cy="38.8" r="6.6" fill={PAL.redLight} />
      <circle cx="69" cy="40" r="4.2" fill={PAL.red} opacity=".55" />
      <Shine d="M64.4 36.4Q65.4 34.4 67.4 34" width={2} opacity={0.9} />
      <Motion x={69} y={40} dir={-50} spread={80} n={3} len={6} gap={12.4} color={PAL.red} width={2.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
