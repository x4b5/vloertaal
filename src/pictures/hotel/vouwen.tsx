import type { JSX } from 'react';
import { CurveArrow, Hand, PAL, SKIN, Shade } from '../kit';

export default {
  // "vouwen": to fold — a white towel with blue stripes on a table: its near half lies flat, the far half
  // is lifted by two hands at its corners and folded over towards us (we see its grey underside). A
  // curved arrow shows the fold.
  'w.vouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The near half, flat on the table, in perspective; its stripes near both ends */}
      <path d="M12 102L22 74H98L108 102Z" fill={PAL.paperShade} transform="translate(0 3)" />
      <path d="M12 102L22 74H98L108 102Z" fill={PAL.paper} />
      <path d="M22 102L30 74M27.6 102L35 74M98 102L90 74M92.4 102L85 74" stroke={PAL.sky} strokeWidth="2.6" />
      {/* The far half, lifted up from the fold and coming over towards us */}
      <Shade color={PAL.mist} opacity={1} at={[110, 50, 22, 40]}>
        <path d="M22 74L16 28Q60 22 104 28L98 74Z" fill={PAL.paperShade} />
      </Shade>
      <path d="M26.6 73.6L21.6 27M31.6 73.6L27 26.4M93.4 73.6L98.4 27M88.4 73.6L93 26.4" stroke={PAL.skyShade} strokeWidth="2" opacity=".5" />
      <path d="M22 74H98" stroke={PAL.mist} strokeWidth="2" />
      {/* The fold */}
      <CurveArrow from={[60, 34]} to={[60, 66]} bend={-10} color={PAL.sky} width={5} head={10} />
      {/* The two hands at the lifted corners */}
      <Hand pose="hold" x={6} y={30} rotate={90} scale={0.56} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
      <Hand pose="hold" x={114} y={30} rotate={-90} scale={0.56} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
