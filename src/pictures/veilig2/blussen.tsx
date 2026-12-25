import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "blussen": to put out a fire — the red extinguisher stands on the left; a hand holds its black hose up
  // and aims the nozzle down, and a white cloud of powder shoots from it to the base of a small fire on the
  // floor on the right.
  // The powder shoots out from the nozzle to the fire (three rounds: the extinguisher at work).
  'w.blussen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The small fire on the floor */}
      <path d="M88 48C96 58 108 64 108 82C108 96 99 104 88 104C77 104 68 96 68 84C68 74 74 70 76 62C80 70 82 72 84 74C84 64 84 56 88 48Z" fill={PAL.orange} />
      <path d="M88 76C94 82 97 86 97 92C97 98 93 103 88 103C83 103 79 98 79 92C79 87 83 82 88 76Z" fill={PAL.yellow} />
      {/* The extinguisher */}
      <Shade color={PAL.redShade} opacity={1} at={[44, 76, 7, 34]}>
        <rect x="14" y="44" width="28" height="62" rx="12" fill={PAL.red} />
      </Shade>
      <rect x="19" y="60" width="18" height="18" rx="2" fill={PAL.paper} />
      <Shine d="M18 54V96" width={3.2} opacity={0.5} />
      <rect x="22" y="34" width="12" height="11" rx="2" fill={PAL.slate} />
      <path d="M24 34L12 28M26 31L14 22" stroke={PAL.slate} strokeWidth="4.5" />
      {/* The hose up to the nozzle, held in the hand and aimed down at the fire */}
      <path d="M34 40Q56 42 50 66Q46 76 48 80" fill="none" stroke={PAL.ink} strokeWidth="5" />
      <path d="M42 77.7L65 85.4" stroke={PAL.slateDark} strokeWidth="7" />
      {/* The fist round the nozzle, the thumb over it (5 December 2026, pose "grip") */}
      <Hand pose="grip" x={49.2} y={89.6} rotate={18} scale={0.6} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} arm={73} />
      {/* The powder, from the nozzle to the base of the fire */}
      <Move kind="grow" grow={0.12}>
        {/* A cone that widens into a cloud, grey at its edge so that it shows on the light card */}
        <path d="M65 82.6C72 80 78 76 84 75Q92 73 96 78Q104 76 108 82Q115 84 114 91Q118 97 112 102Q104 107 94 105Q84 107 78 101C73 97 69 91 63.6 88Z" fill="#c9d4db" />
        <path d="M65 83.6C72 82 79 78.6 85 77.6Q91 76.6 95 80.6Q102 78.6 106 84Q112 86 111 91.6Q113.6 97 108 100.4Q101 104 93 102Q85 103.6 80 98.6C75 95 70 90 64.4 87Z" fill="#eef3f6" />
        <path d="M84 82Q88 79 92 83.6Q86 86 88 91M100 85Q105 87 102 92M88 97Q93 94 98 97.6" fill="none" stroke="#b9c7d0" strokeWidth="2" />
        <path d="M68 85L82 87M70 88L80 93" stroke="#fff" strokeWidth="2" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
