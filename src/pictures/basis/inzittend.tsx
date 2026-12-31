import { useId } from 'react';
import { Kop } from '../leven/kop';
import { PAL } from '../kit';

/** Someone inside a car, seen through `raam` (the outline of the window in card units); (x, y) is the chin. */
const TOP = { amina: PAL.green, henk: PAL.navy, jada: PAL.yellow, bram: PAL.blue };
export function Inzittend({ who, raam, x, y, s, links = false }: { who: 'amina' | 'bram' | 'henk' | 'jada'; raam: string; x: number; y: number; s: number; links?: boolean }) {
  const id = `raam-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g>
      <clipPath id={id}><path d={raam} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x} ${y}) scale(${links ? -s : s} ${s}) translate(-60 -92)`}>
          <path d="M20 140Q22 104 44 96H76Q98 104 100 140Z" fill={TOP[who]} />
          <Kop who={who} expr="pleased" gaze={[0.6, 0]} bare />
        </g>
        <path d={raam} fill="#dff2fb" opacity=".16" />
      </g>
    </g>
  );
}
