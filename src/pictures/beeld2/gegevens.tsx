import type { JSX } from 'react';
import { PAL } from '../kit';

/** Row icons of the contact card, centred on (x, y), about 14 units: a head, a house, a phone. */
const ICON = {
  head: (x: number, y: number) => (
    <g fill={PAL.slate}>
      <circle cx={x} cy={y - 3.4} r="4" />
      <path d={`M${x - 7} ${y + 7}Q${x - 7} ${y + 1} ${x} ${y + 1}Q${x + 7} ${y + 1} ${x + 7} ${y + 7}Z`} />
    </g>
  ),
  house: (x: number, y: number) => (
    <g>
      <path d={`M${x - 7.5} ${y - 0.5}L${x} ${y - 7.5}L${x + 7.5} ${y - 0.5}V${y + 7}H${x - 7.5}Z`} fill={PAL.slate} strokeLinejoin="round" stroke={PAL.slate} strokeWidth="1" />
      <rect x={x - 2} y={y + 1.6} width="4" height="5.4" fill={PAL.white} />
    </g>
  ),
  phone: (x: number, y: number) => (
    <g>
      <rect x={x - 4.6} y={y - 7.5} width="9.2" height="15" rx="1.8" fill={PAL.slate} />
      <rect x={x - 3} y={y - 5.4} width="6" height="9.4" rx="0.8" fill={PAL.ice} />
    </g>
  ),
};

/**
 * The contact card of "de gegevens" (shared with "de klantgegevens", keep identical): a white card
 * with a sky-blue edge on the left and three rows, each an icon (a head, a house, a phone) followed
 * by a grey line: the name, the address, the number. (x, y) = top left, w x h.
 */
export function ContactCard({ x, y, w, h, first }: { x: number; y: number; w: number; h: number; first?: JSX.Element }) {
  const rows: ['head' | 'house' | 'phone', number][] = [['head', 0.22], ['house', 0.52], ['phone', 0.8]];
  return (
    <g strokeLinecap="round">
      <rect x={x} y={y + 4} width={w} height={h} rx="4" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill={PAL.white} />
      <path d={`M${x + 4} ${y}H${x + 9}V${y + h}H${x + 4}A4 4 0 0 1 ${x} ${y + h - 4}V${y + 4}A4 4 0 0 1 ${x + 4} ${y}Z`} fill={PAL.sky} />
      {rows.map(([k, f], i) => {
        const cy = y + h * f;
        const ix = x + 24;
        return (
          <g key={k}>
            {i === 0 && first ? first : ICON[k](ix, cy)}
            <path d={`M${ix + 14} ${cy}H${x + w - (i === 1 ? 10 : i === 2 ? 22 : 16)}`} stroke={PAL.line} strokeWidth="4" />
          </g>
        );
      })}
    </g>
  );
}

export default {
  // "de gegevens": the details, the data — a contact card with three rows: a head, a house and a
  // phone, each followed by a grey line (the name, the address, the number; no letters or digits).
  // The same card holds the customer's details in "de klantgegevens". A memory picture ('hook').
  'w.gegevens': () => <ContactCard x={12} y={22} w={96} h={72} />,
} as Record<string, () => JSX.Element>;
