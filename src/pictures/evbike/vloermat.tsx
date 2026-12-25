import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de vloermat": the floor mat — the open driver's door of a red car (the door swung open on the right,
  // the seat and the pedals inside), and a black rubber floor mat with ridges being pulled out over the
  // sill by a hand.
  'w.vloermat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The footwell of a car, seen from the open door (25 December 2026): the dashboard, the wheel, the seat's
          edge, the pedals and the carpet */}
      <path d="M4 8H116V112H4Z" fill="#2b343a" />
      <path d="M4 8H116V30Q92 38 60 36Q28 36 4 40Z" fill="#465159" />
      <path d="M4 26Q30 34 60 33Q92 34 116 27V31Q92 39 60 37Q28 37 4 41Z" fill="#1b2227" />
      <rect x="80" y="14" width="26" height="9" rx="2" fill="#20282d" />
      <path d="M83 16.6H103M83 20H103" stroke="#5b676f" strokeWidth="1.4" />
      <path d="M14 8Q18 27 40 27Q62 27 66 8" fill="none" stroke="#12171b" strokeWidth="7" strokeLinecap="butt" />
      <path d="M14 8Q18 27 40 27Q62 27 66 8" fill="none" stroke="#5b676f" strokeWidth="2" strokeLinecap="butt" />
      <path d="M4 40Q60 38 116 32V84L104 90H16L4 84Z" fill="#353f46" />
      {/* The pedals */}
      <path d="M34 34L31 50M52 34L52 50M70 34L72 46" stroke="#7d8a93" strokeWidth="3" />
      <path d="M25 48H37L36 57H24ZM46 48H58V57H46Z" fill="#aab6bd" /><path d="M68 44H77L79 64H70Z" fill="#aab6bd" />
      <path d="M26 51H36M26 54H35.6M47 51H57M47 54H57M70 49H77M70.6 53H77.6M71 57H78M71.4 61H78.4" stroke="#5b676f" strokeWidth="1.3" />
      {/* The sill */}
      <path d="M4 96L16 90H104L116 96V112H4Z" fill="#b92a21" />
      <path d="M4 96L16 90H104L116 96V100H4Z" fill="#d85c50" />
      {/* The rubber mat, coming out over the sill: its front edge bent up in the hand */}
      <path d="M28 64H88L98 94Q100 104 92 107H66Q52 107 44 103L20 97Z" fill="#0c1013" opacity=".5" transform="translate(2 3)" />
      <path d="M28 62H88L98 92Q101 103 92 106H26Q16 104 19 92Z" fill="#8f9ba3" />
      <path d="M31 65H85.4L94.4 92Q96.6 100.6 90 102.6H28.6Q21.4 101 23.4 92Z" fill="#3c474e" />
      <path d="M34 71H84M32.6 77H86M30.6 83H88M29 89H89.6M28 95H90" stroke="#74828b" strokeWidth="2.2" />
      {/* The hand that pulls it out by its edge: the fingers under it, the thumb on top */}
      <Hand pose="grip" x={60} y={117} rotate={0} scale={0.72} skin={SKIN.jada} sleeve={[PAL.navyLight, PAL.navyShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
