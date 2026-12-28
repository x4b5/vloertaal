import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Bubble } from '../kitMeer';
import { Langs } from '../film';

export default {
  // "controleren": to check — the phone of "de sms" with a text message on it, and the magnifying
  // glass of "de inspectie" over it: one line of the message lies in the yellow glow (what is meant)
  // under the glass. You read it again, line by line, before you do anything. A memory picture
  // ('hook'): "nep" and "de oplichter" of the same lesson are the scam itself.
  'w.controleren': () => (
    <g strokeLinejoin="round">
      {/* The phone */}
      <rect x="14" y="10" width="58" height="98" rx="9" fill={PAL.slateDark} transform="translate(3 3)" />
      <rect x="14" y="10" width="58" height="98" rx="9" fill={PAL.slate} />
      <rect x="19" y="18" width="48" height="80" rx="4" fill="#e3f5ff" />
      <rect x="37" y="101" width="12" height="3" rx="1.5" fill={PAL.steel} />
      {/* The message: four lines, the third in the glow */}
      <Bubble x={23} y={26} w={40} h={52} tail="left" fill={PAL.white} depth={PAL.paperShade}>
        <rect x="25" y="53" width="36" height="10" rx="2" fill={PAL.yellowLight} />
        <path d="M29 36H57M29 46H53M29 58H57M29 70H47" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
      </Bubble>
      {/* The magnifying glass over the third line */}
      <Langs ms={4200} weg={[[0, -6, -22], [0.08, -6, -22], [0.26, 5, -22], [0.36, -6, -12], [0.54, 5, -12], [0.64, -6, 0], [0.86, 3, 0]]}>
      <path d="M68 74L96 102" stroke={PAL.slateDark} strokeWidth="10" strokeLinecap="round" />
      <path d="M70 76L94 100" stroke={PAL.steelDark} strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <circle cx="54" cy="58" r="21" fill={PAL.ice} opacity=".4" />
      <circle cx="54" cy="58" r="21" fill="none" stroke={PAL.slate} strokeWidth="6" />
      <circle cx="54" cy="58" r="24" fill="none" stroke={PAL.steel} strokeWidth="1.4" />
      <Shine d="M40 52Q42 43 50 40" width={3} opacity={0.85} />
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
