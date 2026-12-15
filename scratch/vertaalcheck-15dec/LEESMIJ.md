# Vertaalcheck 15 december 2026: tussenstand

Werkmap, niet om te mergen. De AI-nalezing van de teksten die sinds 28 november nieuw zijn
(status `nieuw, nalezen`, ±1.850 teksten per taal) is op verzoek van de eigenaar gepauzeerd.

- Basis: `main` op commit 88a809a87. De leeslijsten komen uit `npm run review:export`
  (alleen de rijen met status `nieuw, nalezen`), per taal in 3 of 4 stukken (`plan.json`).
- `out/<taal>-<n>.json`: wat een lezer vond in stuk n (changes, vragen, opvallend).
  Gelezen: pl, ro, uk, fr, ar (alle stukken). Nog te lezen: ti, fa, prs, so, tr, bg, es, pt, de (31 stukken).
- **Af: Pools, Roemeens, Oekraïens, Frans, Arabisch**: tweede lezing in `verify/<taal>.json`,
  doorgevoerd in `src/i18n` met `npx tsx apply.ts <repo> <werkmap> --lang <taal> --write`,
  verslag in `docs/vertaalcontrole.md`. De andere 9 talen zijn nog niet veranderd.
- `workflow.js`: de opdracht voor de lezers en de tweede lezers. `apply.ts`: zet goedgekeurde
  wijzigingen in `src/i18n` en markeert wat gelezen is.
