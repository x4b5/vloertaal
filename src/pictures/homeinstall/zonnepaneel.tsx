import type { JSX } from 'react';
import { RoofFace, SolarPanels, Sun } from './parts';

export default {
  // "het zonnepaneel": the solar panel — a red tiled roof face with six dark blue solar panels on it (a
  // silver frame, the grid of cells), and the sun shining above it on the left.
  'w.zonnepaneel': () => (
    <g>
      <Sun cx={24} cy={24} r={11} />
      <RoofFace>
        <SolarPanels />
      </RoofFace>
    </g>
  ),
} as Record<string, () => JSX.Element>;
