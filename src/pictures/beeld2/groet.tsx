import { Telefoon } from '../echt/vast';
import type { JSX } from 'react';
import { HandRug } from '../handrug';
import { Motion, BUST_SLEEVE, PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';

export default {
  // "de groet": the greeting (at the end of a message) — the phone of "het bericht" with one long
  // message: three lines of text and, after a gap, the short closing line ("Groet, Ali"). A yellow
  // glow lies behind that last line and runs out to a hand waving goodbye beside the phone. A memory
  // picture ('hook'): "beste" (l.email) is the same glow and wave on the first line of an e-mail.
  'w.groet': () => (
    <g strokeLinecap="round">
      <Telefoon x={12} y={8} w={64} h={102}>
        <Bubble x={19} y={20} w={50} h={64} tail="left" fill={PAL.white} depth={PAL.mist}>
          <path d="M25 30H63M25 39H60M25 48H52" stroke={PAL.mist} strokeWidth="4" />
        </Bubble>
      </Telefoon>
      <rect x="19" y="61" width="91" height="16" rx="3" fill={PAL.yellowLight} opacity=".85" />
      <path d="M25 69H46" stroke={PAL.slate} strokeWidth="5" />
      <HandRug mirror x={98} y={106} rotate={-6} scale={0.72} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={60} />
      <Motion x={97} y={60} dir={-90} spread={110} n={3} len={5} gap={14} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
