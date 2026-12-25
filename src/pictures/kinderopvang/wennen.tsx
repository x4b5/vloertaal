import type { JSX } from 'react';
import { Ground, Move, PAL, SKIN } from '../kit';
import { Child } from '../child';
import { Figure } from '../bust';

export default {
  // "wennen": to settle in, to get used to a new place — at the door of the day care a toddler (child.tsx)
  // holds Amina's hand, a little unsure, and looks back; in the doorway behind it the parent (Henk) waves a
  // small goodbye.
  // On the intro card the toddler comes a few steps in, to her, once (a first step in a new place).
  'w.wennen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The doorway, the parent in it waving a small goodbye */}
      <rect x="6" y="22" width="32" height="84" rx="2" fill={PAL.cardShade} />
      <rect x="10" y="26" width="24" height="80" fill={PAL.ice} />
      <Figure who="henk" x={22} y={104} s={0.62} step={0} expr="pleased" near={[[17, -80], [19, -94]]} open />
      {/* The door leaf, open towards us */}
      <path d="M38 23L47 28V109L38 106Z" fill={PAL.card} />
      <circle cx="44" cy="68" r="1.8" fill={PAL.yellow} />
      {/* The toddler, holding her hand, looking back at the door */}
      <Move kind="from" dx={-12} once>
        <Child
          x={54} y={104} s={1.2} age="toddler" step={0.3} skin={SKIN.bram} hair="short" tone="light"
          top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.blue, PAL.blueShade]} shoes={PAL.red} emotion="worried" look={[-1, 0]}
          near={[[10, -25], [13, -30]]}
        />
      </Move>
      {/* Amina, facing the child, her hand down to hold its hand */}
      <Figure who="amina" x={88} y={104} s={0.84} step={0} left expr="pleased" gaze={[1, 0.4]} near={[[14, -58], [21, -44]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
