# Contrast: leest elke tekening op de witte én de donkere kaart?

Huisregel (`docs/tekenstijl.md`): een tekening staat op een witte kaart (licht) of een donkergrijze
kaart (donker, `#1f2b33`) en moet op allebei te lezen zijn. Zwarte en donkerblauwe dingen krijgen
een lichtere rand; witte dingen een grijze schaduwkant.

Dit script tekent elke woordtekening als klein icoon (48 px) op de witte en op de donkere kaart en
telt de pixels die duidelijk afsteken. Het noemt eerst de tekeningen die in het donker het meest
verliezen, dan die op wit het meest verliezen. Het meet alleen: kijk zelf naar wat het noemt
voordat je een tekening verandert. Het telt de hoeveelheid tekening die afsteekt, niet de omtrek:
een dunne lichtere rand maakt de vorm in het donker wel duidelijk, maar telt maar weinig pixels.
Een tekening met een rand kan dus nog hoog in de lijst staan; kijk dan naar de donkere tegel.

    npx vite                                          # dev-server op :5173
    node scripts/contrast/check.cjs                   # alle tekeningen, de 20 zwakste per kant
    node scripts/contrast/check.cjs --top 40
    node scripts/contrast/check.cjs w.hek,w.zwaar     # alleen deze
    node scripts/contrast/check.cjs --base http://localhost:5180

Bekijken: `http://localhost:5173/?shot=pictures&ids=w.hek,w.zwaar` (groot, middel, klein en op
de donkere tegel).

Gebruik het na een tekenronde. Op 5 december 2026 vond het de vuilniszak, het hek, de portofoon,
het gewicht van "zwaar", de schaal, de telefoon van "uitzetten", de zonnebril, de bureaustoel en
het pak (bijna weg op de donkere kaart), en het dekbed, de kies en het schuim (bijna weg op wit).

Nodig: Playwright met Chromium.
