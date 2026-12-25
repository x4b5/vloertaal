import type { JSX } from 'react';
import { PAL, SKIN, Shade } from '../kit';

const [SK, SKS] = SKIN.henk;

export default {
  // "de drukplek": the pressure sore — a client's leg lying on the mattress, seen from the side: the
  // leg in purple pyjama trousers stretched out from the left, the bare foot at the right end, toes up,
  // the heel resting on the mattress. Where the heel presses on it, a big round red spot with a light
  // ring round it.
  'w.drukplek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The mattress, seen a little from above */}
      <path d="M2 84L14 74H118V92Q118 95 115 95H2Z" fill="#dfe7ec" />
      <path d="M2 86H112Q115 86 115 89V103Q115 106 112 106H2Z" fill={PAL.mist} />
      <path d="M2 86H112Q115 86 115 89V91H2Z" fill={PAL.paper} />
      {/* The other toes, behind the big one */}
      {[[78.4, 36.4, -20, 0.8], [80, 32.4, -14, 0.9], [82.6, 28.4, -8, 1]].map(([x, y, a, k]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
          <path d="M-3.4 9V-1Q-3.4 -6 .4 -6Q4.4 -6 4.4 -1V9Z" fill={SK} stroke={SKS} strokeWidth="1" />
          <path d="M-2.4 -2.2Q-2 -5 .4 -5.2Q1 -3 -.4 -1.4Z" fill="#fbe6da" />
        </g>
      ))}
      {/* The bare shin and the foot, toes up, the heel on the mattress (25 December 2026: a real foot, with its
          toes, its arch and its heel) */}
      <Shade color={SKS} opacity={0.85} at={[106, 62, 11, 44]}>
        <path d="M30 60Q52 60 66 55C73 51 77 40 81 29C83 22 88 18 93 19C97.6 20 99.4 24 99 30C98.6 36 99.6 39 98.6 45C97.4 52 94 57 94.6 64C95 70 98.6 73 97.6 80C96.4 87 88 89 80 87.6C70 86 60 85.6 30 88Z" fill={SK} />
      </Shade>
      <path d="M86 32C87 25 89 19.6 93.4 19.4C98 20 99.4 24.6 98.8 30Q98 36 92 37Q86.6 37 86 32Z" fill={SK} />
      <path className="pic-fine" d="M86 33Q87 37.4 92 37.2Q96.6 36.8 98.4 33" fill="none" stroke={SKS} strokeWidth="1.3" />
      <path d="M87.4 25.6Q89 20.4 92.4 20.2Q92.6 24 90.4 27.6Q88.4 28 87.4 25.6Z" fill="#fbe6da" stroke={SKS} strokeWidth=".7" />
      {/* The ankle bone, the tendon, the line of the arch */}
      <path className="pic-fine" d="M70 65Q74 61.6 78 65Q79.6 69 76 71.4M72 53Q79 46 83 36M91 50Q87.6 58 90 68" fill="none" stroke={SKS} strokeWidth="1.4" opacity=".75" />
      {/* The pyjama leg */}
      <Shade color={PAL.purpleShade} opacity={1} at={[20, 88, 60, 12]}>
        <path d="M-4 48Q24 50 46 54Q50 70 47 91Q24 92 -4 94Z" fill={PAL.purple} />
      </Shade>
      <path d="M42 53.4L47 54.2Q51 71 48 91L42.6 91.2Q46 71 42 53.4Z" fill={PAL.purpleShade} />
      <path className="pic-fine" d="M8 58Q22 62 32 60M14 78Q24 74 36 76" fill="none" stroke={PAL.purpleShade} strokeWidth="1.8" />
      {/* The sore on the heel, where it presses: red skin, darker in the middle */}
      <ellipse cx="89" cy="78" rx="10.4" ry="9.4" fill={PAL.red} opacity=".28" />
      <ellipse cx="89.6" cy="78.4" rx="7.4" ry="6.8" fill={PAL.red} opacity=".75" />
      <ellipse cx="90" cy="78.8" rx="3.8" ry="3.4" fill={PAL.redShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
