import { jerrycan } from '../echt/gerei';
import type { JSX } from 'react';
import { PAL, Move } from '../kit';
import { Bust } from '../bust';

export default {
  // "de geur": the smell — a jerrycan has a leak and a small puddle under it; green wavy smell lines
  // rise from it. Jada notices the smell and keeps her distance, worried.
  // On the intro card the smell keeps rising.
  'w.geur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The puddle and the can */}
      <path d="M4 103Q8 98 24 99Q44 96 60 99Q74 101 69 105Q56 109 38 107Q10 109 4 103Z" fill={PAL.leaf} opacity=".6" />
      <g transform="translate(-10 28) scale(.7)">{jerrycan()}</g>
      {/* The smell lines */}
      <g fill="none" stroke={PAL.green} strokeWidth="3.4">
        <Move kind="rise" dy={10}><path d="M20 36Q14 30 20 24Q26 18 20 10" /></Move>
        <Move kind="rise" dy={10} late><path d="M36 34Q30 28 36 22Q42 16 36 8" /></Move>
        <Move kind="rise" dy={10}><path d="M52 38Q46 32 52 26Q58 20 52 12" /></Move>
      </g>
      <Bust who="jada" x={88} y={124} scale={0.72} emotion="worried" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
