import { KalenderBlad } from '../kitMeer';
import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** The calendar sheet of group27: white paper with a depth edge, a red top band and two rings. */
const Sheet = ({ y, h }: { y: number; h: number }) => <KalenderBlad x={8} y={y} w={104} h={h} kop={12} cols={0} />;

/** Twelve month columns across the sheet (x 14–106). */
const X0 = 14.4;
const STEP = 7.7;
const CW = 6.6;
const colX = (m: number) => X0 + m * STEP;
const BASE = 96;
const CRATE = 6.6;
/** Crates of harvest per month: none outside the season, a tall pile in the summer weeks. */
const PILE = [0, 0, 0, 0, 3, 6, 6, 4, 0, 0, 0, 0];

export default {
  // "het seizoen": the season (the weeks with a lot of work in the field) — a year on one
  // calendar sheet, twelve thin month columns side by side (no names or digits): most stay a low
  // empty strip, but a run of summer months is piled high with crates of strawberries, the sun
  // over them. A memory picture ('hook').
  'w.seizoen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Sheet y={16} h={88} />
      {PILE.map((n, m) =>
        n === 0 ? (
          <rect key={m} x={colX(m)} y={BASE - 6} width={CW} height="6" rx="1.4" fill={PAL.mist} />
        ) : (
          <g key={m}>
            {Array.from({ length: n }, (_, k) => {
              const y = BASE - (k + 1) * CRATE;
              return (
                <g key={k}>
                  <rect x={colX(m)} y={y} width={CW} height={CRATE} rx="1" fill={PAL.cardShade} />
                  <rect x={colX(m)} y={y} width={CW} height={CRATE - 1.6} rx="1" fill={PAL.card} />
                </g>
              );
            })}
            {/* The strawberries heaped on the top crate */}
            <circle cx={colX(m) + CW * 0.28} cy={BASE - n * CRATE - 1} r="2" fill={PAL.red} />
            <circle cx={colX(m) + CW * 0.72} cy={BASE - n * CRATE - 1} r="2" fill={PAL.red} />
          </g>
        ),
      )}
      <Zon cx={colX(5) + STEP / 2 + CW / 2 - 0.5} cy={41} r={4.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
