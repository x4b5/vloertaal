import type { JSX, ReactNode } from 'react';
import { Box, Motion, PAL, Sparkle } from '../kit';

/** The smartphone of "de telefoon" (group12, kept identical): (x, y) = top left. */
function Phone({ x, y, w = 44, h = 80, screen, children }: {
  x: number; y: number; w?: number; h?: number; screen: string; children?: ReactNode;
}) {
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAL.slate} />
      <rect x={x + 4} y={y + 7} width={w - 8} height={h - 14} rx="4" fill={screen} />
      <rect x={x + w / 2 - 5} y={y + 2.4} width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {children}
    </g>
  );
}

export default {
  // "het bewijs": the proof — the courier's phone has just taken a photo (the flash) of the parcel
  // left at the front door: the photo on the screen shows that it was delivered. Not "bezorgen" (the
  // door and the parcel with an arrow): here it is the photo on the phone. A memory picture ('hook').
  'w.bewijs': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Phone x={26} y={10} w={62} h={98} screen={PAL.paperShade}>
        {/* The photo: the wall, the front door, the parcel on the step */}
        <rect x={30} y={17} width={54} height={70} rx="2" fill={PAL.clayLight} />
        <path d="M30 34H84M30 52H84M30 70H84" stroke={PAL.clay} strokeWidth="1.4" opacity=".6" />
        <rect x={38} y={24} width={26} height={58} rx="1" fill={PAL.navy} />
        <rect x={42} y={29} width={18} height={14} rx="1" fill={PAL.ice} />
        <rect x={57} y={56} width={5} height={2.6} rx="1" fill={PAL.yellow} />
        <rect x={30} y={82} width={54} height={5} fill={PAL.steel} />
        <Box x={56} y={66} w={20} h={16} depth={7} />
        {/* The shutter button */}
        <circle cx={57} cy={95} r={5.6} fill={PAL.white} />
        <circle cx={57} cy={95} r={3.6} fill="none" stroke={PAL.steel} strokeWidth="1.4" />
      </Phone>
      {/* The flash: the photo is taken now */}
      <Sparkle x={98} y={16} r={9} color={PAL.yellow} />
      <Motion x={98} y={16} dir={45} spread={90} n={3} len={6} gap={11} color={PAL.yellow} width={2.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
