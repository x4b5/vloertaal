import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN, Shade, Shine } from '../kit';
import { ChildBust } from '../child';

export default {
  // "temperaturen": to take the temperature — an adult's hand holds a white ear thermometer to a
  // toddler's ear (the style-B child of child.tsx); on its little screen a red bar rises.
  // On the intro card the red bar on the screen rises (measuring: three rounds).
  'w.temperaturen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The toddler (child.tsx): head and shoulders, its ear to the thermometer */}
      <ChildBust x={73} y={131} scale={1.05} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.green, PAL.greenShade]} expr="neutral" look={[-1, 0]} />
      {/* The ear thermometer: tip at the ear, body, screen */}
      <path d="M40 60L50 62L50 70L40 72Z" fill={PAL.paperShade} />
      {/* A grey depth edge, so the white body reads on the white card */}
      <path d="M16 54Q16 50 20 50H38Q44 50 44 56V76Q44 82 38 82H34V110H20V82Q16 82 16 76Z" fill={PAL.steel} transform="translate(2.4 2.4)" />
      <Shade color={PAL.paperShade} opacity={1} at={[42, 80, 6, 30]}>
        <path d="M16 54Q16 50 20 50H38Q44 50 44 56V76Q44 82 38 82H34V110H20V82Q16 82 16 76Z" fill={PAL.white} />
      </Shade>
      <rect x="20" y="56" width="18" height="12" rx="2" fill={PAL.slate} />
      <Move kind="grow" grow={0.15}>
        <rect x="22" y="59" width="14" height="6" rx="1.5" fill={PAL.red} />
      </Move>
      <Shine d="M19 72V78" width={2.4} opacity={0.8} />
      {/* The adult's fist round the handle, the arm in from the left (5 December 2026, pose "grip") */}
      <Hand pose="grip" x={17.7} y={96} rotate={90} scale={0.62} skin={SKIN.bram} sleeve={[PAL.purple, PAL.purpleShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
