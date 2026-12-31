import type { JSX, ReactNode } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, Shine } from '../kit';
import { Coin } from './lening';

/** A day page of the wall calendar (the frame of kit's CalPage, "vandaag"), with one thing on it instead of the days. */
function DayPage({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="6" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="6" fill={PAL.white} />
      <path d={`M${x} ${y + 6}A6 6 0 0 1 ${x + 6} ${y}H${x + w - 6}A6 6 0 0 1 ${x + w} ${y + 6}V${y + 14}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 6}A6 6 0 0 1 ${x + w} ${y + 6}V${y + 14}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 5} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      {children}
    </g>
  );
}

export default {
  // "achteraf betalen": to pay later (buy now, pay later) — two day pages of the calendar: on today's
  // page (left) the shopping bag of "de tas", on a later page (right) the coin, and an arrow from the
  // one to the other: you take it home now, the money goes later. A memory picture ('hook'); "per maand"
  // is two month sheets with a coin on each.
  'w.achterafbetalen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <DayPage x={8} y={26} w={46} h={56}>
        {/* The purple bag of "de tas" (group46), small */}
        <path d="M24 56Q23 44 31 44Q39 44 38 56" fill="none" stroke={PAL.yellow} strokeWidth="3" />
        <path d="M44 55L46 75H16L18 55Z" fill={PAL.purple} stroke={PAL.purple} strokeWidth="1.5" />
        <path d="M38 55H44L46 75H40Z" fill={PAL.purpleShade} />
        <Shine d="M21 59L20 70" width={2.4} opacity={0.4} />
      </DayPage>
      <DayPage x={66} y={26} w={46} h={56}>
        <Coin cx={89} cy={62} r={14} />
      </DayPage>
      <Arrow from={[24, 100]} to={[96, 100]} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
