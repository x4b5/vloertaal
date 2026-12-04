import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "binnenkomen": to come in — a front door standing open inwards, the hall behind it lit; Bram
  // steps in over the threshold, his front foot already inside.
  'w.binnenkomen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={3.4} />
      {/* The door frame (white, with a shade side) and the lit hall inside */}
      <rect x="47" y="12" width="56" height="94" rx="1.2" fill={PAL.paperShade} />
      <rect x="47" y="12" width="50" height="94" rx="1.2" fill={PAL.white} />
      <rect x="54" y="19" width="42" height="85" fill={PAL.yellowShine} />
      <path d="M54 92H96V104H54Z" fill={PAL.cardLight} />
      {/* The door leaf, swung in on its hinges on the right: its inside face, the knob */}
      <path d="M96 19L82 25V98L96 104Z" fill={PAL.green} />
      <path d="M90 21.6L96 19V104L90 101.4Z" fill={PAL.greenShade} />
      <circle cx="85.4" cy="64" r="1.9" fill={PAL.brass} />
      {/* The threshold and a mat outside */}
      <rect x="50" y="102" width="50" height="4" rx="1" fill={PAL.woodShade} />
      <rect x="18" y="102.5" width="30" height="3.4" rx="1" fill={PAL.brown} />
      <Shine d="M51 20V60" width={2.4} opacity={0.5} />
      {/* Bram stepping in */}
      <Figure who="bram" x={54} y={104} s={0.86} step={0.95} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
