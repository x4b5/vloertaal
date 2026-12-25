import { Slag } from '../kitMeer';
import type { JSX } from 'react';
import { Ground, PAL, Shine, limb } from '../kit';

/**
 * A carousel horse, side view, head to the left, in its own units (the middle of its back at (0, 0),
 * about 32 wide): a white body with a red saddle, a brown mane and tail, the front legs lifted.
 */
function Horse({ saddle = PAL.red }: { saddle?: string }) {
  return (
    <g>
      <path d="M10 -1Q18 0 17 10" fill="none" stroke={PAL.brown} strokeWidth="3" />
      {/* The far legs */}
      <path d={limb([7, 4], [9, 15], 3.6, 3)} fill={PAL.mist} />
      <path d={limb([-7, 4], [-13, 8], 3.6, 3)} fill={PAL.mist} />
      {/* Body, neck and head */}
      <path d="M-11 0Q-11 -5 -5 -5H8Q13 -5 13 1Q13 7 7 7H-6Q-11 7 -11 0Z" fill={PAL.paper} />
      <path d="M-6 7H7Q13 7 13 1Q13 4 8 5H-6Z" fill={PAL.paperShade} />
      <path d="M-5 -3L-12 -14Q-14 -17 -17 -15L-23 -10Q-25 -8 -23 -6.6L-21 -6L-14 -8L-9 2Z" fill={PAL.paper} />
      <path d="M-5 -4L-11 -14Q-12 -17 -9 -17L-3 -4Z" fill={PAL.brown} />
      <path d="M-16 -15.4L-15 -19.4L-13 -15Z" fill={PAL.paper} />
      <circle cx="-16.6" cy="-11.6" r="1.1" fill={PAL.ink} />
      <rect x="-2" y="-7" width="9" height="5" rx="1" fill={saddle} />
      {/* The near legs: the front leg lifted and bent, the hind leg down */}
      <path d={limb([-6, 4], [-12, 9], 4, 3.2)} fill={PAL.paper} />
      <path d={limb([-12, 9], [-8, 13], 3.2, 3)} fill={PAL.paper} />
      <path d={limb([8, 4], [7, 15], 4, 3.2)} fill={PAL.paper} />
    </g>
  );
}

export default {
  // "de draaimolen": the merry-go-round, the carousel — a round tent roof in red and white stripes
  // with a scalloped edge and a pennant on top, a gold centre column, and white horses with red and
  // blue saddles on gold poles, on a round platform.
  'w.draaimolen': () => {
    // The stripes of the roof: segments of the cone from the tip (60, 16) to its edge at y 44
    const edge = Array.from({ length: 9 }, (_, i) => 12 + i * 12);
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={60} cy={104} rx={52} ry={4} />
        {/* The pennant on the top */}
        <path d="M60 18V6" stroke={PAL.steelDark} strokeWidth="2" />
        <path d="M60 6L70 9L60 12Z" fill={PAL.yellow} />
        {/* The centre column and the poles */}
        <rect x="52" y="44" width="16" height="50" fill={PAL.yellow} />
        <rect x="62" y="44" width="6" height="50" fill={PAL.yellowShade} />
        <path d="M54 58H66M54 76H66" stroke={PAL.yellowDark} strokeWidth="1.6" />
        <path d="M30 46V94M90 46V94" stroke={PAL.yellowShade} strokeWidth="2.6" />
        {/* The horses on their poles */}
        <g transform="translate(31 70) scale(0.95)"><Horse /></g>
        <g transform="translate(91 64) scale(0.95)"><Horse saddle={PAL.blue} /></g>
        <path d="M30 46V58M90 46V52" stroke={PAL.yellowShade} strokeWidth="2.6" />
        {/* The platform */}
        <path d="M10 92H110V97Q110 101 106 101H14Q10 101 10 97Z" fill={PAL.red} />
        <path d="M86 92H110V97Q110 101 106 101H86Z" fill={PAL.redShade} />
        <path d="M10 92H110" stroke={PAL.redLight} strokeWidth="1.6" />
        {/* The roof in stripes, the scalloped edge */}
        {edge.slice(0, -1).map((x, i) => (
          <path key={x} d={`M60 16L${x} 42H${x + 12}Z`} fill={i % 2 ? PAL.paper : PAL.red} />
        ))}
        <Slag d="M60 16L84 42H108Z" />
        {edge.slice(0, -1).map((x, i) => (
          <path key={x} d={`M${x} 41.6H${x + 12}V44A6 5 0 0 1 ${x} 44Z`} fill={i % 2 ? PAL.red : PAL.paperShade} />
        ))}
        <Shine d="M54 24L44 34" width={2.4} opacity={0.6} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
