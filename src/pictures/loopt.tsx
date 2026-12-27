import type { ComponentProps, ReactNode } from 'react';
import { Figure } from './bust';
import { CAST_SIZE } from './bustBody';
import { Film } from './film';
import { loop } from './gang';
import { r1 } from './kit';

/**
 * A `Figure` that walks up to where it is drawn, in `n` steps (./gang.ts `loop`). What it carries goes in as its
 * children; `mee` is what goes along beside it in the picture's own coordinates (the beam of a torch).
 */
export function Loopt({ n = 3, ms = n * 620, mee, ...figure }: ComponentProps<typeof Figure> & { n?: number; ms?: number; mee?: ReactNode }) {
  const { x, s = 1, step = 0.7, left } = figure;
  return (
    <Film ms={ms} draw={(t) => {
      const gaat = loop(t, { x, s, step, n, left });
      return (
        <>
          {mee && <g transform={`translate(${r1(gaat.x - x)} ${r1(-(gaat.gang?.hop ?? 0))})`}>{mee}</g>}
          <Figure {...figure} {...gaat} />
        </>
      );
    }} />
  );
}

CAST_SIZE.set(Loopt, (p) => (p.s ?? 1) / 2);
