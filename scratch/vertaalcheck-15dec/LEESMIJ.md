# Vertaalcheck 15 december 2026: tussenstand (gepauzeerd)

Werkmap, niet om te mergen. De AI-nalezing van de teksten die sinds 28 november nieuw zijn
(status `nieuw, nalezen`, ±1.850 teksten per taal) is op verzoek van de eigenaar gepauzeerd.

- Basis: `main` op commit 88a809a87. De leeslijsten komen uit `npm run review:export`
  (alleen de rijen met status `nieuw, nalezen`), per taal in 3 of 4 stukken (`plan.json`).
- `out/<taal>-<n>.json`: wat een lezer vond in stuk n (changes, vragen, opvallend).
  Klaar: pl 1-3, ro 1-2, uk 1-2, fr 1, ar 2. Nog te lezen: 39 stukken.
- Nog niets is door een tweede lezer gecontroleerd, en er is nog niets in `src/i18n` veranderd.
- `workflow.js`: de opdracht voor de lezers en de tweede lezers. `apply.ts`: zet goedgekeurde
  wijzigingen in `src/i18n` en markeert wat gelezen is.
