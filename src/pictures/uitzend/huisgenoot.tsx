import { openHuisBlauw } from '../echt/gebouwen';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de huisgenoot": the housemate (a person who lives in the same house) — Bram and Jada side by side,
  // together under one roof (a big clay roof with a chimney over both of them).
  'w.huisgenoot': () => (
    <g strokeLinejoin="round">
      {/* The house, open at the front: one roof over both */}
      {openHuisBlauw()}
      <Bust who="bram" bare trui={[PAL.red, PAL.redShade]} x={35.8} y={122} scale={0.56} expr="pleased" bold />
      <Bust who="jada" x={84.2} y={122} scale={0.56} expr="pleased" flip bold />
    </g>
  ),
} as Record<string, () => JSX.Element>;
