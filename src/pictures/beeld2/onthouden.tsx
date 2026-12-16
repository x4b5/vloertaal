import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A thought cloud (light tint, a depth edge under it), its box from (x, y), w x h. */
function Cloud({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const sx = w / 60;
  const sy = h / 40;
  const d = 'M10 40Q0 40 0 30Q0 21 9 20Q9 8 22 8Q28 0 38 3Q48 0 52 10Q60 12 60 22Q60 30 54 32Q56 40 46 40Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
      <path d={d} fill={PAL.ice} transform="translate(0 3)" />
      <path d={d} fill="#e3f5ff" />
    </g>
  );
}

export default {
  // "onthouden": to remember — Jada, the new worker, smiles: she still knows it. Over her head a
  // thought cloud with the control panel that her guide showed her (de begeleider): the green
  // start button, the red stop button. A memory picture ('hook'). No finger on the temple: in the
  // Netherlands a tap on the head means "crazy".
  'w.onthouden': () => (
    <g>
      <Bust who="jada" x={40} y={134} scale={0.84} expr="pleased" bold />
      {/* The small thought circles, from her head up to the cloud */}
      <circle cx="61" cy="51" r="3.4" fill="#e3f5ff" stroke={PAL.ice} strokeWidth="1.8" />
      <circle cx="68" cy="43" r="4.8" fill="#e3f5ff" stroke={PAL.ice} strokeWidth="1.8" />
      <Cloud x={56} y={6} w={54} h={38} />
      {/* In the cloud: the machine's control panel */}
      <rect x="68" y="14" width="32" height="22" rx="2" fill={PAL.slateDark} transform="translate(1 2)" />
      <rect x="68" y="14" width="32" height="22" rx="2" fill={PAL.slate} />
      <rect x="72" y="17.6" width="14" height="6.4" rx="1.4" fill={PAL.ice} />
      <circle cx="76" cy="29.6" r="3.6" fill={PAL.ok} />
      <circle cx="88" cy="29.6" r="3.6" fill={PAL.red} />
      <circle cx="94" cy="20.6" r="2.8" fill={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
