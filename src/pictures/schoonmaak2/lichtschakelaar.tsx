import { lampAan, schakelaarGroot } from '../echt/bijdingen';
import { Hand, PAL, r1, SKIN } from '../kit';
import type { JSX } from 'react';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de lichtschakelaar": the light switch — a white switch plate on a light wall, a finger on the lower half of its rocker (on), and
  // above it a ceiling lamp that is lit, with yellow rays: this switch is for the light. (The lamp keeps it
  // apart from "de schakelaar", the plain rocker switch.)
  'w.lichtschakelaar': () => (
    <Film ms={3000} draw={(t) => {
      // First the finger pushes, only then there is light
      const [x, y] = [14 * (1 - zacht(t, 0.08, 0.36)), 10 * (1 - zacht(t, 0.08, 0.36))];
      const duw = t < 0.4 ? 0 : zacht(t, 0.4, 0.46) - zacht(t, 0.6, 0.75);
      return (
        <g strokeLinejoin="round">
          {/* The lamp: cord, shade, bulb and rays */}
          {lampAan(t >= 0.46)}
          <g transform="translate(2 -9) skewY(5) scale(.92)">{schakelaarGroot()}</g>
          {/* Bram's finger on the lower half of the rocker */}
          <Hand pose="press" x={r1(76 + x - 1.5 * duw)} y={r1(106 + y - 1.5 * duw)} rotate={-34} scale={0.95} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={40} />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
