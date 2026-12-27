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
      <Pose who="bram" x={64} y={62.4} s={1.05} left lean={34} emotion="pain" gaze={[1, 0.3]}
        near={[[13.4, 16.6], [3.4, 35.4]]} far={[[10, 18], [-1.4, 35.4]]}
        nearArm={[[26, -4.6], [17.4, 7]]}
        farArm={[[-9, -26], [-10, -13]]}
      />
      {/* The pain: red lines out from the small of his back, by his hand */}
      <path d="M84 42L93 35M86 50H97M84 58L93 65" stroke={PAL.red} strokeWidth="3.8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
