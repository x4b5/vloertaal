import type { JSX, ReactNode } from 'react';
import { HandRug } from '../handrug';
import { Motion, BUST_SLEEVE, PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';

const SCREEN = '#e3f5ff';

/** The smartphone of "het bericht" (group11); the screen is x+4..x+w-4, y+7..y+h-7. */
function Phone({ x, y, w = 44, h = 80, children }: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAL.slate} />
      <rect x={x + 4} y={y + 7} width={w - 8} height={h - 14} rx="4" fill={SCREEN} />
      <rect x={x + w / 2 - 5} y={y + 2.4} width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {children}
    </g>
  );
}

export default {
  // "de groet": the greeting (at the end of a message) — the phone of "het bericht" with one long
  // message: three lines of text and, after a gap, the short closing line ("Groet, Ali"). A yellow
  // glow lies behind that last line and runs out to a hand waving goodbye beside the phone. A memory
  // picture ('hook'): "beste" (l.email) is the same glow and wave on the first line of an e-mail.
  'w.groet': () => (
    <g strokeLinecap="round">
      <Phone x={12} y={8} w={64} h={102}>
        <Bubble x={19} y={20} w={50} h={64} tail="left" fill={PAL.white} depth={PAL.mist}>
          <path d="M25 30H63M25 39H60M25 48H52" stroke={PAL.mist} strokeWidth="4" />
        </Bubble>
      </Phone>
      <rect x="19" y="61" width="91" height="16" rx="3" fill={PAL.yellowLight} opacity=".85" />
      <path d="M25 69H46" stroke={PAL.slate} strokeWidth="5" />
      <HandRug mirror x={98} y={106} rotate={-6} scale={0.72} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={60} />
      <Motion x={97} y={60} dir={-90} spread={110} n={3} len={5} gap={14} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
