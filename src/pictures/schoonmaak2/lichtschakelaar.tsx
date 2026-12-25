import { lampAan, schakelaarGroot } from '../echt/bijdingen';
import type { JSX } from 'react';

export default {
  // "de lichtschakelaar": the light switch — a white switch plate on a light wall, its rocker down (on), and
  // above it a ceiling lamp that is lit, with yellow rays: this switch is for the light. (The lamp keeps it
  // apart from "de schakelaar", the plain rocker switch.)
  'w.lichtschakelaar': () => (
    <g strokeLinejoin="round">
      {/* The lamp: cord, shade, bulb and rays */}
      {lampAan()}
      {schakelaarGroot()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
