import type { JSX } from 'react';
import { PAL, limb, type Pt } from '../kit';

/**
 * One festival-goer seen from behind, head and shoulders, at (x, y) the middle of the shoulders'
 * bottom edge, `s` the size: a shirt, hair, and an arm up (`arm`: -1 the left, 1 the right, 0 none).
 */
function Fan({ x, y, s = 1, shirt, hair, rim, arm = 0, skin = PAL.clayLight }: {
  x: number; y: number; s?: number; shirt: [string, string]; hair: string; rim?: string; arm?: number; skin?: string;
}) {
  const sh: Pt = [arm * 9, -16];
  const hand: Pt = [arm * 13, -36];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {arm !== 0 && (
        <>
          <path d={limb(sh, hand, 5.6, 4.6)} fill={shirt[1]} />
          <circle cx={hand[0] + arm * 0.6} cy={hand[1] - 2.6} r="3" fill={skin} />
        </>
      )}
      <path d="M-13 0V-8Q-13 -16 -5 -17H5Q13 -16 13 -8V0Z" fill={shirt[0]} />
      <path d="M6 -16.8Q13 -15.6 13 -8V0H7Z" fill={shirt[1]} />
      <rect x="-3" y="-21" width="6" height="5" fill={skin} />
      <circle cx="0" cy="-25" r="7" fill={hair} stroke={rim ?? 'none'} strokeWidth="1.6" paintOrder="stroke" />
    </g>
  );
}

export default {
  // "het festival": the festival — a field with a big stage at the back under a dark arched roof,
  // its lights shining, flags on tall poles on both sides, and in front the crowd seen from
  // behind, some with their arms up.
  'w.festival': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The field */}
      <path d="M6 72Q60 66 114 72V104Q114 108 110 108H10Q6 108 6 104Z" fill={PAL.leaf} />
      {/* The flag poles with their flags */}
      <path d="M14 76V20M106 76V20" stroke={PAL.steel} strokeWidth="2.4" />
      <path d="M14 20L28 25L14 30Z" fill={PAL.red} />
      <path d="M14 33L26 37L14 41Z" fill={PAL.yellow} />
      <path d="M106 20L92 25L106 30Z" fill={PAL.sky} />
      <path d="M106 33L94 37L106 41Z" fill={PAL.orange} />
      {/* The stage: the arched roof, the back wall, the floor, the lights */}
      <path d="M28 70V34Q60 16 92 34V70Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
      <path d="M33 66V38Q60 24 87 38V66Z" fill={PAL.purpleShade} />
      <path d="M40 34L32 64H50ZM60 30L52 64H68ZM80 34L70 64H88Z" fill={PAL.yellowShine} opacity=".8" />
      <path d="M38 36H82" stroke={PAL.steelDark} strokeWidth="2" />
      {[40, 60, 80].map((x) => <circle key={x} cx={x} cy={x === 60 ? 31 : 35} r="2.6" fill={PAL.yellow} />)}
      <rect x="26" y="64" width="68" height="8" rx="1" fill={PAL.steelDark} />
      {/* The crowd, from behind */}
      <Fan x={26} y={96} s={0.7} shirt={[PAL.blueLight, PAL.blue]} hair={PAL.cardDark} arm={-1} />
      <Fan x={46} y={94} s={0.66} shirt={[PAL.lime, PAL.leafShade]} hair={PAL.yellowShade} />
      <Fan x={66} y={95} s={0.68} shirt={[PAL.orangeLight, PAL.orange]} hair={PAL.brown} arm={1} />
      <Fan x={88} y={96} s={0.7} shirt={[PAL.purpleLight, PAL.purple]} hair={PAL.ink} rim={PAL.steelDark} />
      <Fan x={16} y={120} s={0.9} shirt={[PAL.red, PAL.redShade]} hair={PAL.brown} />
      <Fan x={38} y={120} s={0.9} shirt={[PAL.green, PAL.greenShade]} hair={PAL.ink} rim={PAL.steelDark} arm={1} />
      <Fan x={62} y={120} s={0.9} shirt={[PAL.yellow, PAL.yellowShade]} hair={PAL.cardDark} />
      <Fan x={84} y={120} s={0.9} shirt={[PAL.sky, PAL.skyShade]} hair={PAL.yellowShade} arm={-1} />
      <Fan x={104} y={120} s={0.9} shirt={[PAL.clay, PAL.clayShade]} hair={PAL.brown} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
