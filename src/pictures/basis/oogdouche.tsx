import type { JSX } from 'react';
import { Move, PAL, Shine } from '../kit';

export default {
  // "de oogdouche": the eye wash — drawing review 20 December 2026: before, Bram stood over the bowl with his
  // eyes squeezed shut and the water ran down his cheeks, so the picture read as "crying" (and the water did
  // not come from anywhere). Now it is the green eye wash sign of ISO 7010 (E011) that hangs over every eye
  // wash on the work floor: a white head in profile, bent forward, and a jet of water that rises from the
  // nozzle below UP into the open eye, with a little spray where it hits. A sign learners really see at work,
  // and the water clearly goes into the eye, not out of it.
  // On the intro card the water keeps rising along the jet (three rounds).
  'w.oogdouche': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge and the green plate (as "de EHBO") */}
      <rect x="12" y="12" width="96" height="96" rx="3" fill={PAL.okShade} transform="translate(0 4)" />
      <rect x="12" y="12" width="96" height="96" rx="3" fill={PAL.ok} />
      {/* Shoulders, cut off by the plate's lower edge */}
      <path d="M16 108V100Q18 86 34 82L50 80Q60 84 66 94L72 108Z" fill={PAL.white} />
      {/* The head in profile, facing right, bent forward over the jet; the open eye a green almond */}
      <g transform="rotate(22 56 58)">
        <path d="M42 90V78C32 74 26 64 26 52C26 34 40 22 56 22C70 22 78 30 80 40L81 45L89 55Q89.6 57.4 86 58.4V61.6L84 63.4L86 66.4Q86 74 78 75L66 76L64 90Z" fill={PAL.white} />
        <path d="M71 46.4Q76.4 42.6 81.6 46Q76.6 50.6 71 46.4Z" fill={PAL.ok} />
        <circle cx="77.4" cy="46.2" r="2.1" fill={PAL.okShade} />
        <path d="M71.4 40.6Q76.4 38.2 81.2 40.4" fill="none" stroke={PAL.ok} strokeWidth="1.8" />
      </g>
      {/* The nozzle below, and the jet rising from it, round the nose and into the eye; spray bursts out
          where it hits */}
      <rect x="93" y="100" width="14" height="5" rx="1" fill={PAL.white} />
      <rect x="98" y="93" width="4" height="8" rx="1" fill={PAL.white} />
      <path d="M100 92Q101.4 57 86 54.4" fill="none" stroke={PAL.white} strokeWidth="4.2" />
      <path d="M89.6 49.6L92.6 45.4M93 53L98 51.2" stroke={PAL.white} strokeWidth="2.4" />
      <Move kind="from" dy={18}>
        <circle cx="99" cy="70" r="1.5" fill={PAL.ok} />
      </Move>
      <Shine d="M18 22V40" width={3} opacity={0.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
