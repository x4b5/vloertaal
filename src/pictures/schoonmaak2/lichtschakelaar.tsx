import { lampAan, schakelaarGroot } from '../echt/bijdingen';
import { Hand, PAL, SKIN } from '../kit';
import type { JSX } from 'react';

export default {
  // "de lichtschakelaar": the light switch — a white switch plate on a light wall, a finger on the lower half of its rocker (on), and
  // above it a ceiling lamp that is lit, with yellow rays: this switch is for the light. (The lamp keeps it
  // apart from "de schakelaar", the plain rocker switch.)
  'w.lichtschakelaar': () => (
    <g strokeLinejoin="round">
      {/* The lamp: cord, shade, bulb and rays */}
      {lampAan()}
      <g transform="translate(2 -9) skewY(5) scale(.92)">{schakelaarGroot()}</g>
      {/* Bram's finger on the lower half of the rocker */}
      <Hand pose="press" x={76} y={106} rotate={-34} scale={0.95} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={40} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
