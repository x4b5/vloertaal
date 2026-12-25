import type { JSX, ReactNode } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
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
  // "reageren": to reply, to react — the phone of "het bericht" with the message that came in (white,
  // on the left) and under it your answer (green, on the right); the arrow goes from the message to
  // the answer.
  'w.reageren': () => (
    <g>
      <Phone x={14} y={10} w={62} h={98}>
        <Bubble x={21} y={20} w={40} h={23} tail="left" fill={PAL.white} depth={PAL.mist}>
          <path d="M28 27.5H54M28 35.5H46" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
        </Bubble>
        <Bubble x={29} y={61} w={40} h={23} tail="right" fill={PAL.lime} depth={PAL.leaf}>
          <path d="M36 68.5H62M36 76.5H54" stroke={PAL.leafShade} strokeWidth="3.2" strokeLinecap="round" />
        </Bubble>
      </Phone>
      <CurveArrow from={[82, 30]} to={[84, 74]} bend={22} color={PAL.sky} width={7} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
