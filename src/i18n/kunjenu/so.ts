import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Somali (src/content/kunJeNu.ts): the heading, the note, the coach card's line and the can-do sentences of all themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "Maxaad hadda samayn kartaa?", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "Heerka ku qoran jumlad kasta waa tilmaan, ma aha heer rasmi ah.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "Inta jumladood ee “Waan … karaa” aad haysato, mawduucyada aad dhammaysay", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "dhegeysi", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "hadal", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "akhris", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "qoris", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "wada-hadallo", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "Waan is barin karaa saaxiib shaqo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "Waan weydiin karaa cidda aan u tagayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "Waan sheegi karaa inaanan fahmin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "Waan ka codsan karaa qof inuu si tartiib ah u hadlo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "Waan fahmi karaa oo dhihi karaa tirooyinka ilaa labaatan.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "Waan sheegi karaa cidda aan ahay iyo waxa aan haysto.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "Waan sheegi karaa waxa ay tahay inaan sameeyo, waxa la ii oggol yahay iyo waxa aan rabo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "Waan fahmi karaa tilmaan gaaban sida “Zet het neer”.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "Waan sheegi karaa inaan hawl dhammeeyay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "Waan ka codsan karaa qof inuu qoro ama i tuso.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "Waan ku celin karaa amar si aan u hubiyo inaan fahmay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.3': "Waan sheegi karaa inaan rabo inaan ku tababarto Af-Holandiis.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "Waan higgaadin karaa magacayga.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "Waan sheegi karaa maalmaha aan shaqayn karo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "Waan fahmi karaa taariikh.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "Waan maqli karaa farqiga u dhexeeya ereyada sida man iyo maan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "Waan ku celin karaa jumlado gaagaaban oo leh codad adag.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "Waan fahmi karaa digniin sida “Pas op!”.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "Waan sheegi karaa inaanan weli wax baran.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "Waan weydiisan karaa caawimaad marka wax aad u culus yihiin.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "Waan weydiin karaa meesha dab-demiyuhu yaal.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "Waan sheegi karaa shil dhacay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "Waan sheegi karaa waayo-aragnimada aan leeyahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "Waan ka hadli karaa naftayda wareysiga shaqada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "Waan weydiin karaa immisa saacadood ayaan toddobaadkii shaqaynayaa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "Waan weydiin karaa in qandaraaskaygu ku meel gaar yahay ama joogto yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "Waan sheegi karaa goorta aan shaqayn karo iyo goorta aanan shaqayn karin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "Waan sheegi karaa shahaadooyinka iyo warqadaha aqoonta ee aan haysto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "Waan sheegi karaa waxa aan ku fiicnahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "Waan sheegi karaa in qandaraaskaygu dhammaanayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "Waan weydiin karaa in lacagta fasaxa (vakantiegeld) la i siin doono.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "Waan weydiin karaa cidda tababaraha shaqada ii ah.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.2': "Waan codsan karaa faallo (feedback) iyo tusaale.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "Waan sheegi karaa saacadda uu shiftkaygu bilaabmayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': "Waan sheegi karaa inaan xanuunsanahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.1': "Waan sheegi karaa in warqadda mushaharkaygu aanay sax ahayn.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "Waan akhrin karaa ereyada sida bruto iyo netto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "Waan codsan karaa fasax.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "Waan sheegi karaa in ilmahaygu xanuunsan yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "Waan wici karaa oo sheegi karaa cidda aan ahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "Waan ka codsan karaa qof inuu dib ii soo waco.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "Waan u qori karaa fariin gaaban shaqada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "Waan akhrin karaa xeerarka sida “Roken verboden”.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "Waan weydiin karaa meesha la ii oggol yahay inaan sigaar ku cabbo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "Waan sheegi karaa in wax aan la oggolayn.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "Waan fahmi karaa waqtiyada sida “kwart over vier”.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "Waan sheegi karaa inta wax ku kacayaan ama culayskooda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "Waan kala garan karaa lambarrada sida 13 iyo 30.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "Waan weydiin karaa macmiil inuu rabo inuu kaar ku bixiyo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "Waan tusi karaa macmiil jidka dukaanka dhexdiisa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "Waan weydiin karaa in jawaab sax tahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "Waan sheegi karaa inaan rabo inaan la hadlo qof.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "Waan weydiin karaa waxa erey ku qoran amarka shaqada (werkbon) macnihiisu yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "Waan sheegi karaa waxa dhammaaday iyo waxa aan dhammaan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "Waan sheegi karaa in furahayga sirta ah (password) aanu shaqaynayn.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "Waan garan karaa iimayl laga shakiyo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "Waan sheegi karaa in wax i dhibayaan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "Waan si deggan ugu dhihi karaa maya shaqo dheeraad ah.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "Waan weydiin karaa waxa aan marka hore samaynayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.1': "Waan sharxi karaa waxa qaldan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': "Waan sheegi karaa waxa aan maqlay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': "Waan waqtigeeda ku codsan karaa wada-hadal.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': "Waan codsan karaa tusaale marka faallo (feedback) la i siiyo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': "Waan si naxariis leh u sheegi karaa waxa ka sii fiicnaan kara.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': "Waan su'aal ka weydiin karaa shirka kooxda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "Waan sheekaysan karaa xilliga nasashada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "Waan sheegi karaa inaan khalad sameeyay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "Waan sheegi karaa in wax xadkayga dhaafayaan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.1': "Waan fahmi karaa dhowr oraahood oo caan ah.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "Waan sheegi karaa in wax aad u fudud yihiin (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "Waan sheegi karaa inaan xaq u leeyahay nasasho.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "Waan sheegi karaa inaan rabo inaan cabasho gudbiyo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "Waan sheegi karaa inaan baasaboorkayga anigu hayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "Waan weydiin karaa inaan wax u sheegi karo anigoo magacayga qarinaya.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "Waan sheegi karaa in cinwaankaygu isbeddelay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "Waan weydiin karaa inta uu kirada yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "Waan sheegi karaa meesha i xanuunaysa.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "Waan ballan ka codsan karaa dhakhtarka qoyska (huisarts).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "Waan sheegi karaa inaanan fahmin warqad.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "Taleefanka waan ugu dhihi karaa maya qofka khiyaanada sameeya.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.travel.1': "Waan sheegi karaa sida aan shaqada u imaado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "Waan weydiin karaa meesha uu joogsiga baska yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "Waan weydiin karaa in la ii oggol yahay inaan codeeyo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "Waan sheegi karaa inaan rabo inaan diido go'aan (bezwaar maken).", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.warehouse.1': "Waan fahmi karaa amarro gaagaaban oo bakhaarka ah.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "Waan sheegi karaa meesha wax yaallaan: bidix ama midig.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "Waan fahmi karaa digniin goobta dhismaha.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "Waan codsan karaa qalab.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "Waan sheegi karaa in cillad jirto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "Waan sheegi karaa waxa ka qaldan badeecad.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "Waan weydiin karaa macmiil (cliënt) inaan caawin karo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.2': "Waan u gudbin karaa wax kalkaaliyaha caafimaadka.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.horeca.1': "Waan weydiin karaa martida waxay rabaan inay cabbaan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "Waan sheegi karaa inaan weydiinayo shefka.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.clean.1': "Waan weydiin karaa meesha ay yaallaan alaabta nadiifinta.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "Waan uga digi karaa qof in dhulku simbiriirix yahay.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.kas.1': "Waan weydiin karaa safka aan ka bilaabayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "Waan weydiin karaa in aqalka dhirta (kas) la buufiyay.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.tech.1': "Waan weydiin karaa in korontadu weli shidan tahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "Waan sheegi karaa in fiilo jabtay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "Waan sheegi karaa in taayir dabaysha ka baxday.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "Waan sheegi karaa in macmiilku ay tahay inuu marka hore oggolaado.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.sick.1': "Waan sheegi karaa inaan xanuunsanahay, oo waan sheegi karaa marka aan fiicnaado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "Waan sheegi karaa waxa aanan weli samayn karin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "Waan sheegi karaa inaan bilowga shaqaynayo badh maalmeed.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "Waan sheegi karaa in shaqadu igu badanayso.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "Waan sheegi karaa inaan leeyahay goos yar.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.1': "Waan sheegi karaa in macmiilku aanu guriga joogin.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "Waan ka codsan karaa deriska inay baakad ii qaataan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "Waan weydiin karaa cidda go'aamisa jidkayga iyo waqtiyadayda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "Waan weydiisan karaa malqaacadda ilkaha leh ama malqaacadda dhismaha.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "Waan weydiin karaa meesha aan jaajuurka ka bilaabo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "Waan sheegi karaa in derbigu aanu weli qallalin.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "Waan weydiisan karaa miinshaarka gacanta ama dariilka baytariga.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "Waan weydiin karaa sida aan looxa u xiro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "Waan sheegi karaa in daboolka ilaalintu jaban yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "Waan weydiin karaa intee jeer ayaan muunad qaataa.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "Waan weydiin karaa inaan furi karo sanduuqa fiyuusyada.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "Waan sheegi karaa in isku-xiraha tuubadu daadanayo.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "Waan sheegi karaa in weelka qaybuhu ku dhowaad madhan yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "Waan weydiin karaa intee le'eg in bool la adkeeyo.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "Waan sheegi karaa in caarad geed ku taal.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "Waan weydiin karaa in yaanyo si ku filan u bislaatay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "Waan sheegi karaa in nalka digniintu shidan yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "Waan weydiin karaa immisa saliid ah oo la gelinayo.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "Waan sheegi karaa in cawsku aad u qoyan yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "Waan weydiin karaa laamaha la jarayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "Waan sheegi karaa in dhalo jabtay ay taal.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "Waan weydiin karaa inaan waddada tallaabi karo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "Waan salaami karaa oo caawin karaa booqde.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "Waan weydiin karaa cidda baakad iska leh.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "Waan sheegi karaa cillad.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "Waan weydiin karaa meesha miis aadayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "Waan weydiisan karaa inaan arko aqoonsiga qof.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "Waan ku sheegi karaa raadiyaha waxa aan arko.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "Waan wici karaa 112 oo sheegi karaa waxa khaldan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "Waan si deggan ula hadli karaa macmiil xanaaqsan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "Waan sheegi karaa in qolka qabow aad u kulul yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "Waan weydiin karaa in loos ku jiro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "Waan sheegi karaa in calaamaddu aanay sax ahayn.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "Waan weydiin karaa immisa ayaa weel galaya.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "Waan caawin karaa darawalka inuu dib u wado.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "Waan sheegi karaa in weel qashin aad u culus yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "Waan u sheegi karaa booqde meesha qashinkiisu galayo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "Waan sheegi karaa in mashiinka cadaadisku xannibmay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "Waan sheegi karaa inaan ilmo xafaayadda u beddelayo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.toddlers.2': "Waan weydiin karaa in ilmo seexday.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "Waan u sheegi karaa waalid sida maalintu u dhacday.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "Waan weydiin karaa cidda imanaysa inay ilmo qaaddo.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "Waan weydiin karaa heerka aan ku jiro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "Waan weydiin karaa waxa jarid mushaharkayga laga jaray u tahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "Waan sheegi karaa in musqul xiran tahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "Waan weydiin karaa inta alaab ah ee baaldiga lagu shubo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "Waan weydiin karaa shefka sida aan wax u jaro.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "Waan weydiin karaa marti inay rabto inay gooni u bixiso.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "Waan weydiin karaa macmiil waxa uu rabo inuu xirto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "Waan u sheegi karaa kalkaaliyaha caafimaadka waxa aan arkay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "Waan weydiin karaa macmiil rasiidhka.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "Waan sheegi karaa in dukaanku dhowaan xiranayo.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "Waan garan karaa erayo ka mid ah calaamadaha badbaadada iyo dabka.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "Waan weydiin karaa in alaab sun tahay.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "Waan weydiisan karaa saaxiib shaqo inuu jaranjarada qabto.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "Waan sheegi karaa in cadaadisku xad-dhaafay.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "Wareejinta waan ka sheegi karaa wixii dhacay.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "Waan sheegi karaa in si ka duwan la iila dhaqmo.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "Waan weydiisan karaa qorshe lacag-bixineed.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "Waan sheegi karaa inaanan reachtruck kaxayn tababar la'aan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "Waan weydiin karaa inta alaab ceeriin ah ee la gelinayo.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "Waan sheegi karaa waxa aan sameeyay.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "Waan ka sheekayn karaa waxa dhacay.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "Waan sheegi karaa sababta aan u daahay.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "Waan weydiin karaa sababta ay tahay in wax la sameeyo.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "Waan tusi karaa booqde jidka.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "Si deggan ayaan uga jawaabi karaa marka macmiil cabanayo.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "Waan sheegi karaa in berkedda biyuhu jaban tahay.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "Waan weydiin karaa sacdee daawo qaadanaysa.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "Waan sheegi karaa waxa aan ku arko xayawaan buka.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "Milkiile waan u sheegi karaa sida ay ahayd.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "Waan weydiin karaa marti goorta aan qolkiisa nadiifiyo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "Waan sheegi karaa meesha aan wax ka helay.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "Booqde waan si edeb leh ugu sharxi karaa in wax aan la oggolayn.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "Waan sheegi karaa waxa ilmo xiran yahay.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "Waxaan u sharxi karaa macmiil waxa aan samaynayo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "Waxaan odhan karaa cadaadiska biyuhu aad buu u hooseeyaa.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': "Waxaan odhan karaa ogolaansho ma lihi.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "Waxaan weydiin karaa in baabuur uu ka gudbay baaritaanka farsamada.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "Waxaan weydiin karaa in alaabta la keenay ay la mid tahay warqadda alaabta.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "Waxaan odhan karaa in mashiin marka hore la damiyo.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "Waxaan odhan karaa in kaydku aanu sax ahayn.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "Waxaan weydiin karaa waxa fariinta khaladku ka dhigan tahay.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "Waxaan odhan karaa in kulaylku i dhibayo.", // nieuw, nalezen
    'kjn.u.weather.2': "Waxaan weydiin karaa in shaqadu sii socoto marka cimiladu xun tahay.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "Waan sheegi karaa waxa aan hadhow samayn doono.", // nieuw, nalezen
    'kjn.u.future.2': "Waan sheegi karaa waxa aan doorbido.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "Waan weydiin karaa sida aan miraha u guro.", // nieuw, nalezen
    'kjn.u.field.2': "Waan weydiin karaa inaan helayo mushahar xabbadkiiba mise mushahar saacaddii.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "Waan sheegi karaa in waqtiga wadiddaydu dhammaaday.", // nieuw, nalezen
    'kjn.u.truck.2': "Waan sheegi karaa meesha baabuurku iga xumaaday.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "Waan u sheegi karaa dugsiga in ilmahaygu xanuunsan yahay.", // nieuw, nalezen
    'kjn.u.parent.2': "Waan weydiin karaa macallimadda sida ilmahaygu u socdo.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "Waan codsan karaa maalin fasax ah ciiddayda.", // nieuw, nalezen
    'kjn.u.feast.2': "Waan si edeb leh u diidi karaa aalkolada.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "Waan u wareejin karaa ballan dowladda hoose waqti kale.", // nieuw, nalezen
    'kjn.u.caseworker.2': "Waan sheegi karaa qaybta shaqada ee aan shaqo ka raadinayo.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "Waan sheegi karaa meesha aan ka imid iyo meesha aan deggenahay.", // nieuw, nalezen
    'kjn.u.family.2': "Wax ayaan ka sheegi karaa qoyskayga.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "Dukaanka waan ku weydiin karaa meesha wax yaallo.", // nieuw, nalezen
    'kjn.u.groceries.2': "Cabbir kale waan codsan karaa.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "Waan sheegi karaa saacadda.", // nieuw, nalezen
    'kjn.u.clock.2': "Waan fahmi karaa taariikh leh maalin iyo bil.", // nieuw, nalezen
    'kjn.u.clock.3': "Waan fahmi karaa tirooyinka ilaa kun.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "Waan sheegi karaa cidda uu qof yahay.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "Waan sheegi karaa meesha i xanuunaysa.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "Waan sheegi karaa goorta aan shaqeeyo: maalintii, galabtii ama habeenkii.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "Waan ka sheekayn karaa waxa aan jeclahay waqtigayga firaaqada.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "Dhakhtarka waan u sheegi karaa waxa i haya.", // nieuw, nalezen
    'kjn.u.doctor.2': "Dhakhtarka qoyska ballan waan ka samaysan karaa.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "Waan sheegi karaa waxa gurigayga ka jaban.", // nieuw, nalezen
    'kjn.u.findhome.2': "Waan weydiin karaa inaan qayb-qayb u bixin karo.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "Waan sheegi karaa in dakhligaygu isbeddelay.", // nieuw, nalezen
    'kjn.u.digid.2': "Waan sheegi karaa inaanan koodhkayga cidna siin.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "Waan sheegi karaa inaan caawimo u baahanahay.", // nieuw, nalezen
    'kjn.u.safehome.2': "Waan weydiin karaa in sheekadu qarsoodi tahay.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "Waan weydiin karaa waxa digniin ku qoran.", // nieuw, nalezen
    'kjn.u.alert.2': "Waan sheegi karaa waxa ku jira xidhmada degdegga.", // nieuw, nalezen
  },
};
export default t;
