import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Pose } from '../poses';

export default {
  // "de rugpijn": the back pain — Bram, the loader in his hi-vis vest, seen from the side (facing left),
  // bent a little forward with his knees bent, one hand pressed on the small of his back and the other on
  // his knee, his face in pain; red pain lines at his back, and the heavy black rubbish bag he just put
  // down in front of him. The figure of ./poses.tsx (the cast's own head and clothes).
  'w.rugpijn': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={104.4} rx={46} ry={4} />
      {/* The bag, tied at the top; a lighter rim so it reads on the dark card */}
      <g stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke">
        <path d="M10 103.6Q6 86 17 80Q22 77.6 25 77L23.4 72.6H30.6L29 77Q33 77.6 37 80Q47 87 43 103.6Z" fill={PAL.slate} />
        <path d="M22.6 72.8L18.4 66.4L25.4 69.4L27 64.6L29.6 70.6L35.4 67.4L31.4 72.8Z" fill={PAL.slate} />
      </g>
      <path d="M33 79.4Q45 87 42 103.6H34Q38 89 30 79Z" fill={PAL.slateDark} />
      <path d="M17 86Q19 82 23 81" fill="none" stroke={PAL.steel} strokeWidth="2.4" opacity=".6" />
      <Pose who="bram" x={64} y={59} s={1.05} left lean={26} emotion="pain" gaze={[1, 0.3]}
        near={[[8.4, 18], [1.6, 38.6]]} far={[[4.4, 18.6], [-2.6, 38.6]]}
        nearArm={[[18, -7], [13.6, 4.6]]}
        farArm={[[-11.4, -24], [-10.4, -12.4]]}
      />
      {/* The pain: red lines out from the small of his back, by his hand */}
      <path d="M84 42L93 35M86 50H97M84 58L93 65" stroke={PAL.red} strokeWidth="3.8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
