import type { JSX } from 'react';
import { Bubble, PAL } from '../kit';
import { Bust } from '../bust';
import { CastHead } from '../../components/Characters';

export default {
  // "noemen": to say, to name (your name, your number) — Jada talks; in her speech bubble is a small
  // card with her own face and a line for her name: she says who she is.
  'w.noemen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bubble x={46} y={10} w={64} h={50} tail="left">
        {/* Her card: her face, and a line for the name */}
        <rect x="52" y="16" width="52" height="38" rx="3" fill={PAL.white} />
        <rect x="55" y="19" width="23" height="32" rx="2" fill={PAL.yellowLight} />
        <g transform={`translate(55 19) scale(${23 / 106}) translate(-7 6)`}>
          <CastHead who="jada" expr="pleased" />
        </g>
        <path d="M83 28H99M83 38H95" stroke={PAL.line} strokeWidth="3.4" />
      </Bubble>
      <Bust who="jada" x={40} y={130} scale={0.82} expr="pleased" talk bold />
    </g>
  ),
} as Record<string, () => JSX.Element>;
