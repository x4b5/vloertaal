import type { JSX } from 'react';
import { Arrow, PAL, Shade, Shine } from '../kit';

/** A door in its steel frame, the leaf's left edge at x: `fill` / `shade` the leaf, `glass` a small window in it. */
const door = (x: number, fill: string, shade: string, glass: boolean) => (
  <g>
    <rect x={x - 3} y="20" width="30" height="82" rx="1.5" fill={PAL.steel} />
    <Shade color={shade} opacity={1} at={[x + 26, 60, 6, 44]}>
      <rect x={x} y="24" width="24" height="78" rx="1.2" fill={fill} />
    </Shade>
    {glass && <rect x={x + 6} y="32" width="12" height="16" rx="1.2" fill={PAL.ice} />}
    <rect x={x + 3} y="62" width="3.4" height="11" rx="1.2" fill={PAL.slateDark} />
  </g>
);

export default {
  // "de hygiënesluis": the hygiene lock (the room where you get clean before you go in) — two doors one
  // after the other in a light wall: the grey door you come in by on the left, the green door to the
  // production hall on the right, and between them the wash basin with its tap on the wall and the
  // blue brushes of the boot washer on the floor; a blue arrow runs through it all, from the first
  // door to the second.
  'w.hygienesluis': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wall and the floor */}
      <rect x="8" y="16" width="104" height="88" rx="2" fill={PAL.paper} />
      <rect x="8" y="98" width="104" height="8" rx="1.5" fill={PAL.mist} />
      {door(14, PAL.mist, PAL.steel, false)}
      {door(82, PAL.green, PAL.greenShade, true)}
      {/* The wash basin and the tap */}
      <path d="M50 36V30Q50 27 54 27H60" fill="none" stroke={PAL.steel} strokeWidth="3.6" />
      <path d="M44 42H76L72 54H48Z" fill={PAL.paperShade} />
      <path d="M44 42H76L74.4 46.6H45.6Z" fill={PAL.white} />
      <rect x="57" y="54" width="6" height="10" rx="1.2" fill={PAL.mist} />
      <path d="M50 36.6V39.6" stroke={PAL.sky} strokeWidth="2.4" />
      {/* The boot washer's brushes on the floor */}
      <rect x="46" y="82" width="28" height="16" rx="2" fill={PAL.steel} />
      <rect x="49" y="86" width="22" height="10" rx="1.6" fill={PAL.blue} />
      <path d="M53 88V94M58 88V94M63 88V94M68 88V94" stroke={PAL.blueLight} strokeWidth="1.6" />
      <Shine d="M12 22H28" width={2.4} opacity={0.8} color={PAL.white} />
      {/* The way through: in at the first door, past the basin and the brushes, out at the second */}
      <Arrow from={[16, 74]} to={[108, 74]} color={PAL.sky} width={6.4} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
