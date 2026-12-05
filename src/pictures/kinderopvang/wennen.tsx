import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN } from '../kit';
import { Child } from '../child';
import { Bust, Figure } from '../bust';

/** A small teddy bear, centred on (x, y). */
const teddy = (x: number, y: number) => (
  <g>
    <circle cx={x - 6} cy={y - 9} r="3.6" fill={PAL.cardShade} />
    <circle cx={x + 6} cy={y - 9} r="3.6" fill={PAL.cardShade} />
    <ellipse cx={x} cy={y + 8} rx="8" ry="8" fill={PAL.card} />
    <circle cx={x} cy={y - 3} r="8" fill={PAL.card} />
    <ellipse cx={x} cy={y} rx="3.6" ry="2.6" fill="#f0c48a" />
    <circle cx={x - 3} cy={y - 5} r="1.3" fill={PAL.ink} />
    <circle cx={x + 3} cy={y - 5} r="1.3" fill={PAL.ink} />
  </g>
);

export default {
  // "wennen": to settle in, to get used to a new place — a toddler (the style-B child of child.tsx) lets
  // go of its parent (Henk, standing at the left) and goes to the childcare worker (Amina), who kneels
  // and holds out a teddy bear.
  // On the intro card the toddler comes away from the parent to her, once (a first step in a new place).
  'w.wennen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={105} rx={50} ry={4} />
      {/* The parent (Henk), standing at the left, his hand still low where the child let go */}
      <Figure who="henk" x={17} y={105} s={0.94} step={0} expr="pleased" near={[[14, -57], [19, -45]]} />
      {/* The worker (Amina), kneeling, the teddy in her hand */}
      <Bust who="amina" x={88} y={112} scale={0.5} expr="pleased" bold />
      {/* The teddy on her flat hand, held out to the child */}
      <g transform="translate(72 82) scale(0.9) translate(-72 -82)">{teddy(72, 82)}</g>
      <Hand pose="side" x={85} y={97.6} rotate={-96} scale={0.34} skin={SKIN.amina} sleeve={[PAL.greenShade, '#2a5e38']} arm={12} />
      {/* The toddler (child.tsx), going from the parent to her */}
      <Move kind="from" dx={-20} once>
        <Child
          x={50} y={104} s={1.16} age="toddler" step={0.5} skin={SKIN.bram} hair="short" tone="light"
          top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.blue, PAL.blueShade]} shoes={PAL.red} expr="neutral"
          near={[[10.4, -24], [14.6, -19]]} far={[[-10, -24], [-13.4, -19.4]]}
        />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
