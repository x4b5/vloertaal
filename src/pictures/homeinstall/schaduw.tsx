import type { JSX } from 'react';
import { useId } from 'react';
import { PAL } from '../kit';
import { RoofFace, SolarPanels, Sun } from './parts';
import { Kruin } from '../echt/groen';

export default {
  // "de schaduw": the shade — the roof with solar panels of "het zonnepaneel", but with a tree in front of
  // it on the right and the sun behind the tree: the tree casts a dark shadow over part of the panels.
  'w.schaduw': () => {
    const id = `sc-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Sun cx={100} cy={20} r={10} />
        <defs>
          <clipPath id={id}><path d="M24 50H96L112 104H8Z" /></clipPath>
        </defs>
        <RoofFace>
          <SolarPanels />
          {/* The shadow of the tree, over the panels to the left of it */}
          <ellipse cx="62" cy="80" rx="34" ry="22" fill="#000" opacity=".42" clipPath={`url(#${id})`} />
        </RoofFace>
        {/* The tree in front, on the right */}
        <path d="M94 110Q98 96 96 78H104Q102 96 108 110Z" fill={PAL.wood} />
        <Kruin bollen={[[98, 53, 14], [86, 65, 12], [107, 67, 11], [97, 73, 12]]} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
