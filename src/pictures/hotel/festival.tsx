import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "het festival": the festival — an open-air stage on a green field: a big dark arched roof, its
  // lights shining down on the stage and three coloured beams shining up into the sky, a string of
  // pennants over it from pole to pole and a flag on top of each pole; in front, a row of people
  // seen from behind, dark heads and shoulders, some with their hands raised (round 8, 5 December
  // 2026: without them the stage alone read as "het podium").
  'w.festival': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The light beams, up into the sky */}
      <path d="M46 40L18 6H34ZM60 34L53 2H67ZM74 40L86 6H102Z" fill={PAL.yellowLight} opacity=".55" />
      {/* The field */}
      <path d="M6 88Q60 82 114 88V102Q114 106 110 106H10Q6 106 6 102Z" fill={PAL.leaf} />
      <path d="M6 98Q60 93 114 98V102Q114 106 110 106H10Q6 106 6 102Z" fill={PAL.leafShade} />
      {/* The flag poles with their flags */}
      <path d="M12 92V24M108 92V24" stroke={PAL.steel} strokeWidth="2.8" />
      <path d="M12 24L30 30.5L12 37Z" fill={PAL.red} />
      <path d="M108 24L90 30.5L108 37Z" fill={PAL.sky} />
      {/* The stage: the arched roof, the back wall, the lights, the floor */}
      <path d="M22 90V44Q60 20 98 44V90Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M29 84V48Q60 30 91 48V84Z" fill={PAL.purpleShade} />
      <path d="M43 48L34 82H52ZM60 42L52 82H68ZM77 48L68 82H86Z" fill={PAL.yellowShine} opacity=".7" />
      {[43, 60, 77].map((x) => <circle key={x} cx={x} cy={x === 60 ? 41 : 47} r="3.4" fill={PAL.yellow} />)}
      <rect x="20" y="82" width="80" height="10" rx="1.2" fill={PAL.steelDark} />
      <rect x="20" y="82" width="80" height="2.4" fill={PAL.steel} />
      <Shine d="M28 47Q38 38 50 34" color={PAL.steel} width={2.4} opacity={0.9} />
      {/* The string of pennants from pole to pole, over the stage */}
      <path d="M12 44Q60 62 108 44" fill="none" stroke={PAL.mist} strokeWidth="1.8" />
      <path d="M22 47.4L29 49.6L24.6 57.6ZM42 53.8L50 55L46 63.4ZM66 55L74 53.6L70.8 62.2ZM88 50.2L95.4 47.6L93.6 56.2Z" fill={PAL.orange} />
      <path d="M32 51L39.4 52.6L35 60.8ZM54 55.6L62 55.8L58 64.2ZM77 52.8L85 50.8L82.6 59.4ZM98 46.8L104.6 44.8L104 52.4Z" fill={PAL.yellow} />
      {/* The crowd in front, seen from behind: heads and shoulders, a few hands up */}
      <g fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke">
        {[[14, 0], [32, 1], [50, 0], [68, 1], [86, 0], [104, 1]].map(([x, up]) => (
          <g key={x}>
            {up ? <path d={`M${x + 6} 96L${x + 10} 72`} stroke={PAL.slateDark} strokeWidth="4.4" /> : null}
            {up ? <circle cx={x + 10.4} cy={70} r="3.4" /> : null}
            <path d={`M${x - 11} 112V100Q${x - 11} 94 ${x - 4} 94H${x + 4}Q${x + 11} 94 ${x + 11} 100V112Z`} />
            <circle cx={x} cy={86} r="7" />
          </g>
        ))}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
