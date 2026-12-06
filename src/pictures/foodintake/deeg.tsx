import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN } from '../kit';
import { DoughBall } from './parts';

export default {
  // "het deeg": the dough — a big soft ball of dough on a floured wooden board, a flat hand pressing
  // down on it to knead it, flour dusted round it, and the steel dough scraper beside it.
  'w.deeg': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={52} ry={4} />
      {/* The board */}
      <path d="M8 96L20 72H112L100 96Z" fill={PAL.wood} />
      <path d="M8 96H100V102H8Z" fill={PAL.woodShade} />
      <path d="M100 96L112 72V78L100 102Z" fill={PAL.woodShade} />
      {/* Flour on it */}
      <path d="M22 88Q40 80 70 84Q92 80 98 84L96 90H20Z" fill={PAL.paper} opacity=".8" />
      <g fill={PAL.paper}>
        <circle cx="26" cy="80" r="1.6" /><circle cx="94" cy="76" r="1.6" /><circle cx="86" cy="92" r="1.4" /><circle cx="34" cy="92" r="1.4" />
      </g>
      <DoughBall cx={56} foot={90} w={84} h={50} />
      {/* A hand kneading it: the flat hand pressing down on its top */}
      <Hand pose="side" x={24} y={40} rotate={106} scale={0.9} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} />
      {/* The dough scraper */}
      <path d="M94 74L106 70L108 80L96 84Z" fill={PAL.mist} />
      <path d="M104 68L112 65L114 76L106 79Z" fill={PAL.slate} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
