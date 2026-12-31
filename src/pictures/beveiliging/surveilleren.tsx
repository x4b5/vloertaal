import { pakt } from '../mens/meet';
import { Loopt } from '../loopt';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';

/** Her hand round the torch: we see its back. */
const TORCH = pakt('jada', 'rug', [26, -52.8], 188);

export default {
  // "surveilleren": to patrol (to walk around and watch) — a guard (Jada, in a navy uniform with a peaked
  // cap and a yellow badge) walks along with her torch lit in front of her; a dashed blue route runs
  // behind her and on past her, ending in an arrow: she walks her round.
  // Once and slowly: she walks in from the left along the route.
  'w.surveilleren': () => (
    <g strokeLinejoin="round" transform="translate(-6 -8) scale(1.1)">
      <Ground cx={56} cy={105} rx={40} ry={4} />
      <path d="M16 104H82" fill="none" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" strokeDasharray="7 6" />
      <Arrow from={[84, 104]} to={[105, 104]} color={PAL.sky} width={6} head={11} />
      {/* The guard: the cast's whole figure in a navy uniform, the badge on her chest, the near arm out */}
      <Loopt n={3} who="jada" x={52} y={105} s={0.89} step={0.9} mee={/* the beam of the torch */ <path d="M85 60L110 48V80Z" fill={PAL.yellowShine} opacity=".85" />} hand={false} near={[[12, -63], TORCH.pols]} clothes={[PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, PAL.slate, PAL.slateDark]}
        wear={<rect x="-7.6" y="-69" width="6" height="7" rx="1.6" fill={PAL.yellow} />}
        head={(
          <>
            <Kop who="jada" expr="neutral" gaze={[0.6, 0]} collar />
            <path d="M33 42Q34 18 60 18Q86 18 87 42Z" fill={PAL.navy} />
            <path d="M32 41H92Q100 43 100 50H34Z" fill={PAL.slateDark} />
            <rect x="54" y="24" width="13" height="11" rx="3" fill={PAL.yellow} />
          </>
        )}
      >
        {/* The torch in her hand */}
        <g transform="translate(27 -52.6) rotate(8)">
          <rect x="-5" y="-3" width="12" height="6" rx="2" fill={PAL.slate} />
          <path d="M6 -3L11 -4.8V4.8L6 3Z" fill={PAL.yellow} />
        </g>
        {TORCH.hand}
      </Loopt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
