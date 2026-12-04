import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de koffiekan": the coffee pot — a round-bellied steel coffee jug as on a breakfast buffet: a black
  // lid with a push lever, a beak spout on the left with steam coming out, a black handle on the right;
  // a cup of coffee on its saucer in front. Not "de thermoskan", the tall slim pump jug.
  'w.koffiekan': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={46} ry={4} />
      {/* Steam from the spout */}
      <path d="M24 28Q20 22 24 16Q28 10 24 4" fill="none" stroke={PAL.line} strokeWidth="3" opacity=".75" />
      <path d="M33 26Q29 20 33 14" fill="none" stroke={PAL.line} strokeWidth="3" opacity=".75" />
      {/* The handle */}
      <path d="M84 40Q100 40 100 56Q100 74 86 82" fill="none" stroke={PAL.slateDark} strokeWidth="8" />
      <path d="M84 40Q100 40 100 56Q100 74 86 82" fill="none" stroke={PAL.slate} strokeWidth="5" />
      {/* The body: a neck widening to a round belly */}
      <Shade color={PAL.steel} opacity={1} at={[92, 76, 12, 40]}>
        <path d="M44 38H80Q80 48 86 58Q92 68 92 82Q92 104 74 104H50Q32 104 32 82Q32 68 38 58Q44 48 44 38Z" fill={PAL.mist} />
      </Shade>
      <path d="M33 92H91" stroke={PAL.steel} strokeWidth="2" />
      <Shine d="M40 66Q37 74 38 84" width={4} opacity={0.9} />
      {/* The beak spout */}
      <path d="M45 40L28 30L30 38L44 50Z" fill={PAL.steel} />
      <path d="M28 30L30 38L36 41Z" fill={PAL.steelDark} />
      {/* The lid with its push lever */}
      <path d="M42 40Q42 30 62 30Q82 30 82 40Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
      <rect x="66" y="22" width="16" height="7" rx="1.6" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
      <rect x="40" y="38" width="44" height="5" rx="1.2" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      {/* The cup of coffee on its saucer */}
      <ellipse cx="22" cy="101" rx="15" ry="4" fill={PAL.paperShade} />
      <path d="M9 84H35V92Q35 100 27 100H17Q9 100 9 92Z" fill={PAL.white} />
      <path d="M29 84H35V92Q35 100 27 100H25Q29 98 29 92Z" fill={PAL.paperShade} />
      <ellipse cx="22" cy="84" rx="13" ry="3" fill={PAL.brown} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
