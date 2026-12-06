import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';
import { Jerrycan } from './parts';

export default {
  // "de geur": the smell — a jerrycan has a leak and a small puddle under it; green wavy smell lines
  // rise from it. Jada notices the smell and keeps her distance, worried.
  'w.geur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The puddle and the can */}
      <ellipse cx="36" cy="103" rx="30" ry="5" fill={PAL.leaf} opacity=".55" />
      <Jerrycan x={32} y={101} s={1.12} />
      <path d="M50 62Q55 68 52 76" fill="none" stroke={PAL.leaf} strokeWidth="2.6" />
      {/* The smell lines */}
      <g fill="none" stroke={PAL.green} strokeWidth="3.4">
        <path d="M20 36Q14 30 20 24Q26 18 20 10" />
        <path d="M36 34Q30 28 36 22Q42 16 36 8" />
        <path d="M52 38Q46 32 52 26Q58 20 52 12" />
      </g>
      <Bust who="jada" x={90} y={120} scale={0.58} emotion="worried" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
