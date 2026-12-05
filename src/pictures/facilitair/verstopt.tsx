import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "verstopt": blocked (nothing goes through) — a sink cut through: the basin is full of grey water up to
  // the rim and does not run away, because the drain pipe under it is stopped by a brown clog; the pipe
  // after the clog is empty.
  'w.verstopt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The tap */}
      <path d="M86 18H96V30H92V24H78V18Z" fill={PAL.steel} />
      <path d="M76 16H90V20H76Z" fill={PAL.mist} />
      {/* The counter and the basin, cut through */}
      <rect x="6" y="30" width="108" height="8" rx="1" fill={PAL.mist} />
      <path d="M18 38H102L96 70Q95 74 90 74H30Q25 74 24 70Z" fill={PAL.steel} />
      <path d="M23 38H97L92 66Q91 69 87 69H33Q29 69 28 66Z" fill={PAL.slate} />
      {/* The water, standing up to the rim */}
      <path d="M23 38H97L92 66Q91 69 87 69H33Q29 69 28 66Z" fill={PAL.blueLight} opacity=".9" />
      <path d="M30 44H58" stroke={PAL.ice} strokeWidth="3" />
      {/* The drain pipe and the trap under it, with the clog in it */}
      <rect x="54" y="72" width="12" height="16" fill={PAL.steel} />
      <path d="M54 86V96Q54 104 62 104H76Q84 104 84 96V92H96V96Q96 114 76 114H62Q44 114 44 96V86Z" fill={PAL.steel} />
      <path d="M57 74V96Q57 101 62 101H76Q81 101 81 96V89H109V95H96" fill="none" stroke={PAL.slateDark} strokeWidth="3" />
      <path d="M56 74H64V86H56Z" fill={PAL.blueLight} />
      <path d="M53 84Q60 80 67 84Q70 92 66 99Q58 102 53 97Q50 90 53 84Z" fill={PAL.brown} />
      <path d="M56 88Q60 90 62 94" fill="none" stroke="#8a5530" strokeWidth="2" />
      <Shine d="M10 33H30" width={2.4} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
