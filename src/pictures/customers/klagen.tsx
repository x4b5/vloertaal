import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "klagen": to complain — a customer (Amina) talks angrily, her bubble a red zigzag; Bram, the
  // worker, listens with a worried face. Two people (not "boos": one man alone, arms crossed).
  'w.klagen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="bram" x={88} y={122} scale={0.5} emotion="worried" flip />
      <Bust who="amina" x={38} y={122} scale={0.62} emotion="angry" talk bold />
      <Bubble x={54} y={10} w={52} h={34} fill="#ffe3e3" depth={PAL.redLight} naar={[49.8, 84.3, 64]} zak={12.5}>
        <path d="M64 33L70 20L76 33L82 20L88 33L94 20L98 27" fill="none" stroke={PAL.redShade} strokeWidth="4.6" />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
