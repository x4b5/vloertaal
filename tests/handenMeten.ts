/** One traced hand (src/pictures/mens/hand.tsx `HandEcht`) as it stands in a picture's markup. */
export type GemetenHand = { greep: string; spiegel: boolean; maat: number };

const SCHAAL = /scale\((-?[\d.]+)(?:[ ,]+(-?[\d.]+))?\)/g;

/**
 * Every traced hand in the markup of one picture: which grip, mirrored or not, and how big it is drawn in the units of
 * the picture (its own scale times that of every group round it). A loose hand is drawn at 0.6 to 1.8, the hand of a
 * bust at about 0.5, that of a whole figure at 0.13 to 0.36.
 */
export function handenIn(html: string, grepen: Record<string, { vorm: string }>): GemetenHand[] {
  const naam = new Map(Object.entries(grepen).map(([k, v]) => [v.vorm, k]));
  const uit: GemetenHand[] = [];
  const stapel: number[] = [1];
  const tag = /<(\/?)([a-zA-Z]+)((?:[^>"]|"[^"]*")*?)(\/?)>/g;
  let m: RegExpExecArray | null;
  let wacht: { maat: number; spiegel: boolean } | undefined;
  while ((m = tag.exec(html))) {
    const [, sluit, , attrs, zelf] = m;
    if (sluit) { stapel.pop(); continue; }
    const t = /transform="([^"]*)"/.exec(attrs)?.[1] ?? '';
    let k = 1;
    let om = false;
    for (const s of t.matchAll(SCHAAL)) { k *= Math.abs(+s[1]); if (+s[1] < 0 !== (s[2] !== undefined && +s[2] < 0)) om = !om; }
    const hier = stapel[stapel.length - 1] * k;
    if (wacht) {
      const d = /\sd="([^"]*)"/.exec(attrs)?.[1];
      const greep = d === undefined ? undefined : naam.get(d);
      if (greep) { uit.push({ greep, spiegel: wacht.spiegel, maat: Math.round(wacht.maat * 100) / 100 }); wacht = undefined; }
    }
    if (/class="echt"/.test(attrs)) wacht = { maat: hier, spiegel: om };
    if (!zelf) stapel.push(hier);
  }
  return uit;
}
