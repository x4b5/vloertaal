import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A steel chafing dish seen from the front, standing on `base`: the dish in its frame on two feet, two
 *  side handles and a big domed lid with a dark knob. 36 wide (with the handles 42), 32 tall. */
const chafer = (cx: number, base: number) => (
  <g>
    {/* Side handles */}
    <rect x={cx - 21} y={base - 14} width="6" height="5" rx="1" fill={PAL.steelDark} />
    <rect x={cx + 15} y={base - 14} width="6" height="5" rx="1" fill={PAL.steelDark} />
    {/* The dish in its frame, on two short feet */}
    <rect x={cx - 15} y={base - 4.5} width="5" height="4.5" rx=".8" fill={PAL.steelDark} />
    <rect x={cx + 10} y={base - 4.5} width="5" height="4.5" rx=".8" fill={PAL.steelDark} />
    <rect x={cx - 17} y={base - 16} width="34" height="12" rx="1.2" fill={PAL.steel} />
    <rect x={cx + 7} y={base - 16} width="10" height="12" rx="1.2" fill={PAL.steelDark} opacity=".55" />
    {/* The domed lid */}
    <Shade color={PAL.steel} opacity={1} at={[cx + 19, base - 26, 10, 18]}>
      <path d={`M${cx - 18} ${base - 15}Q${cx - 18} ${base - 37} ${cx} ${base - 37}Q${cx + 18} ${base - 37} ${cx + 18} ${base - 15}Z`} fill={PAL.mist} />
    </Shade>
    <rect x={cx - 4} y={base - 42} width="8" height="6" rx="1.2" fill={PAL.slate} />
    <Shine d={`M${cx - 12} ${base - 20}Q${cx - 12} ${base - 30} ${cx - 5} ${base - 32}`} width={3} opacity={0.9} />
  </g>
);

export default {
  // "het buffet": the breakfast buffet — a long table with a white cloth to the floor; on it, at the
  // back, two steel chafing dishes with domed lids and a glass jug of orange juice; at the front a
  // stack of plates on the left and a big wicker basket with two rolls and a croissant.
  'w.buffet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={55} ry={3.4} />
      {/* The table: the cloth's top seen a little from above, then its long skirt with a few folds */}
      <path d="M12 56H108L113 78H7Z" fill={PAL.paper} />
      <Shade color={PAL.mist} opacity={1} at={[118, 92, 18, 24]}>
        <path d="M7 78H113V100Q105 103 97 100Q89 103 81 100Q73 103 65 100Q57 103 49 100Q41 103 33 100Q25 103 17 100Q12 102 7 100Z" fill={PAL.paperShade} />
      </Shade>
      <path d="M25 84V97M47 84V97M73 84V97M95 84V97" stroke={PAL.mist} strokeWidth="1.8" />
      <path d="M8 78.6H112" stroke={PAL.mist} strokeWidth="1.6" />
      {/* Two chafing dishes at the back */}
      {chafer(30, 64)}
      {chafer(71, 64)}
      {/* The juice jug: glass, orange juice, a spout on the left, the handle on the right */}
      <path d="M104 34H107Q111 34 111 38V52Q111 56 107 56H104" fill="none" stroke={PAL.ice} strokeWidth="3.6" />
      <path d="M93 24H104L105 60Q105 65 100 65H95Q90 65 90 60L91 29L88 24Z" fill={PAL.ice} />
      <path d="M91 36H104.4L105 60Q105 65 100 65H95Q90 65 90 60Z" fill={PAL.orange} />
      <path d="M100 36H104.4L105 60Q105 65 100 65H100Z" fill={PAL.orangeShade} />
      <path d="M93.6 40V58" stroke={PAL.orangeLight} strokeWidth="2.2" />
      {/* A stack of plates at the front left: four white plates, each a little wider at its rim */}
      <path d="M9 62.4H37L34.6 66H11.4Z" fill={PAL.white} />
      <path d="M9 66.4H37L34.6 70H11.4Z" fill={PAL.paper} />
      <path d="M9 70.4H37L34.6 74H11.4Z" fill={PAL.paper} />
      <path d="M9 74.4H37L34.6 78H11.4Z" fill={PAL.paperShade} />
      <path d="M11.4 66.2H34.6M11.4 70.2H34.6M11.4 74.2H34.6" stroke={PAL.steel} strokeWidth="1.3" />
      {/* The bread basket at the front: two round rolls and a croissant over a wicker basket */}
      <circle cx="53" cy="62" r="8.6" fill={PAL.card} />
      <path d="M48.4 58Q53 56 57.6 58" fill="none" stroke={PAL.cardDark} strokeWidth="1.6" />
      <circle cx="83" cy="62" r="8.6" fill={PAL.card} />
      <path d="M78.4 58Q83 56 87.6 58" fill="none" stroke={PAL.cardDark} strokeWidth="1.6" />
      {/* The croissant: a golden crescent, its tips curling down, with its rolled bands */}
      <path d="M53 67Q52 47 68 46Q84 47 83 67Q81 60 76 58.6Q68 57 60 58.6Q55 60 53 67Z" fill={PAL.yellowShade} />
      <path d="M60.4 50.6Q63.4 54 62.4 58.6M68 46.4V57.8M75.6 50.6Q72.6 54 73.6 58.6" fill="none" stroke={PAL.yellowDark} strokeWidth="1.6" />
      <Shine d="M56 58Q57 52 62 49.4" color={PAL.yellowShine} width={2.4} opacity={0.7} />
      {/* The wicker basket: a low tapering basket with a woven band */}
      <path d="M43 66H93L89 80H47Z" fill={PAL.wood} />
      <path d="M81 66H93L89 80H79Z" fill={PAL.woodShade} />
      <path d="M42 66H94" stroke={PAL.woodShade} strokeWidth="3" />
      <path d="M45 73H91" stroke={PAL.woodShade} strokeWidth="1.6" />
      <path d="M56 69V78M68 69V78M80 69V78" stroke={PAL.woodShade} strokeWidth="1.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
