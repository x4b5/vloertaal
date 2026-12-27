import { Film } from '../film';
import { loop } from '../gang';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "binnenkomen": to come in — a front door standing open inwards, the hall behind it lit; Bram
  // steps in from the mat outside, his front foot already on the threshold.
  // On the intro card he walks up to the door and steps in.
  'w.binnenkomen': () => (
    <Film ms={2600} draw={(t) => <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={3.4} />
      {/* The door frame (white, with a shade side) and the lit hall inside */}
      <rect x="53" y="12" width="57" height="94" rx="1.2" fill={PAL.paperShade} />
      <rect x="53" y="12" width="51" height="94" rx="1.2" fill={PAL.white} />
      <rect x="60" y="19" width="42" height="85" fill={PAL.yellowShine} />
      <path d="M60 92H102V104H60Z" fill={PAL.cardLight} />
      {/* The door leaf, swung in on its hinges on the right: its inside face, the knob */}
      <path d="M102 19L88 25V98L102 104Z" fill={PAL.green} />
      <path d="M96 21.6L102 19V104L96 101.4Z" fill={PAL.greenShade} />
      <circle cx="91.4" cy="64" r="1.9" fill={PAL.brass} />
      {/* The threshold and a mat outside */}
      <rect x="56" y="102" width="50" height="4" rx="1" fill={PAL.woodShade} />
      <rect x="16" y="102.5" width="38" height="3.4" rx="1" fill={PAL.brown} />
      {/* Bram stepping in */}
      <Figure who="bram" y={104} s={0.9} step={1} expr="pleased" {...loop(t, { x: 42, s: 0.9, n: 4 })} />
    </g>} />
  ),
} as Record<string, () => JSX.Element>;
