import type { JSX } from 'react';
import { Sparkle, Ground, Hand, PAL, Shade, Shine } from '../kit';

/** Blue disposable (nitrile) gloves: the kit's hand in glove colours [base, shade]. */
const GLOVE: [string, string] = [PAL.blueLight, PAL.blue];

export default {
  // "de hygiëne": the hygiene — two hands in blue disposable gloves held up clean, out of the white
  // sleeves of a care tunic, a pump bottle of hand gel between them and yellow sparkles: clean work
  // in care. Not "handen wassen" (the soapy hands under the tap) or "desinfecteren" (the drop into
  // the bare hand). A memory picture ('hook').
  'w.hygiene': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={14} ry={3} />
      {/* The pump bottle of hand gel: clear, the gel inside, a white pump */}
      <rect x="57" y="62" width="6" height="10" rx="1" fill={PAL.white} stroke={PAL.paperShade} strokeWidth="1.2" />
      <path d="M53 61H66Q70 61 71 64" fill="none" stroke={PAL.steel} strokeWidth="4" strokeLinecap="round" />
      <rect x="54" y="70" width="12" height="4" rx="1" fill={PAL.white} stroke={PAL.paperShade} strokeWidth="1.2" />
      <Shade color={PAL.sky} opacity={0.5} at={[72, 90, 6, 20]}>
        <rect x="50" y="73" width="20" height="33" rx="5" fill={PAL.ice} />
      </Shade>
      <rect x="52" y="80" width="16" height="24" rx="3.5" fill={PAL.sky} opacity=".55" />
      <Shine d="M53 78V86" width={2.4} opacity={0.85} />
      {/* The two gloved hands, palms out, in the white sleeves */}
      <Hand pose="open" x={30} y={86} rotate={-8} scale={0.98} skin={GLOVE} sleeve={[PAL.paper, PAL.mist]} arm={40} />
      <Hand pose="open" x={90} y={86} rotate={8} scale={0.98} skin={GLOVE} sleeve={[PAL.paper, PAL.mist]} arm={40} mirror />
      <Sparkle x={60} y={34} r={8} />
      <Sparkle x={12} y={24} r={5.4} />
      <Sparkle x={108} y={22} r={5.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
