import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Bulgarian (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "Какво можеш сега?", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "Нивото до всяко изречение е ориентир, а не официално ниво.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "Колко изречения „Мога …“ имаш от завършените теми", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "слушане", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "говорене", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "четене", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "писане", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "разговори", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "Мога да се представя на колега.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "Мога да попитам при кого да се явя.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "Мога да кажа, че не разбирам.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "Мога да помоля някого да говори по-бавно.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "Мога да разбирам и казвам числата до двайсет.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "Мога да кажа кой съм и какво имам.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "Мога да кажа какво трябва, какво ми е разрешено и какво искам да правя.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'kjn.u.do.1': "Мога да разбера кратко указание като „Zet het neer“.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': { m: "Мога да кажа, че съм приключил със задача.", f: "Мога да кажа, че съм приключила със задача.", x: "Мога да кажа, че задачата е готова." }, // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "Мога да помоля някого да го запише или да го покаже.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "Мога да повторя указанието, за да проверя дали разбирам.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "Мога да кажа, че искам да упражнявам нидерландски.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "Мога да кажа името си буква по буква.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "Мога да кажа в кои дни мога да работя.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "Мога да разбера дата, когато я чуя.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "Мога да различа думи като man и maan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "Мога да повторя кратки изречения с трудни звуци.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "Мога да разбера предупреждение като „Pas op!“.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "Мога да кажа, че още не са ме научили на нещо.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "Мога да помоля за помощ, когато нещо е твърде тежко.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "Мога да попитам къде е пожарогасителят.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "Мога да съобщя за злополука.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "Мога да кажа какъв опит имам.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "Мога да разкажа за себе си на интервю за работа.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "Мога да попитам колко часа седмично работя.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "Мога да попитам дали договорът ми е временен или постоянен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "Мога да кажа кога мога и кога не мога да работя.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "Мога да кажа какви дипломи и сертификати имам.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "Мога да кажа какво ми се удава.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "Мога да кажа, че договорът ми свършва.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "Мога да попитам дали ще ми платят парите за отпуск.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "Мога да попитам кой е наставникът ми във фирмата.", // nieuw, nalezen // nagelezen AI 31 okt
    'kjn.u.stage.2': "Мога да поискам обратна връзка и пример.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "Мога да кажа в колко часа започва смяната ми.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': { m: "Мога да кажа, че съм болен.", f: "Мога да кажа, че съм болна.", x: "Мога да кажа, че се разболях." }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.pay.1': "Мога да кажа, че фишът ми за заплата не е верен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "Мога да прочета думи като bruto и netto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "Мога да поискам отпуск.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "Мога да кажа, че детето ми е болно.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.1': "Мога да съобщя за болест и за връщане на работа.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "Мога да кажа какво още не мога.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "Мога да кажа, че отначало работя половин ден.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "Мога да се обадя и да се представя.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.contact.2': "Мога да помоля някого да ми се обади.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "Мога да напиша кратко съобщение до работата.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "Мога да прочета правила като „Roken verboden“.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "Мога да попитам къде може да се пуши.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "Мога да кажа, че нещо не е позволено.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "Мога да разбера часове като „kwart over vier“.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "Мога да кажа колко струва или тежи нещо.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "Мога да различавам числа като 13 и 30.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "Мога да попитам клиент дали иска да плати с карта.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "Мога да покажа на клиент пътя в магазина.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "Мога да попитам дали един отговор е верен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "Мога да кажа, че искам да говоря с човек.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "Мога да попитам какво значи дума в работната поръчка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "Мога да кажа кое е готово и кое не.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "Мога да кажа, че паролата ми не работи.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "Мога да позная подозрителен имейл.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "Мога да кажа, че нещо ме притеснява.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "Мога спокойно да откажа допълнителна работа.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "Мога да попитам какво да направя първо.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "Мога да си побъбря с колегите в почивката.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "Мога да кажа, че сгреших.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "Мога да кажа, че нещо нарушава личните ми граници.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.sayings.1': "Мога да разбера няколко често срещани израза.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "Мога да кажа, че нещо е много лесно (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "Мога да кажа, че имам право на почивка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "Мога да кажа, че искам да подам оплакване.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "Мога да кажа, че паспортът остава при мен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "Мога да попитам дали мога да съобщя нещо, без да казвам името си.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "Мога да кажа, че адресът ми се промени.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "Мога да попитам колко е наемът.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "Мога да кажа къде ме боли.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "Мога да поискам час при личния лекар.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "Мога да кажа, че работата ми идва в повече.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "Мога да кажа, че не разбирам едно писмо.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "Мога да откажа на измамник по телефона.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "Мога да кажа как стигам до работа.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "Мога да попитам къде е автобусната спирка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "Мога да попитам дали имам право да гласувам.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.society.2': "Мога да кажа, че искам да подам възражение.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.1': "Мога да разбера кратки указания в склада.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "Мога да кажа къде е нещо: отляво или отдясно.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "Мога да разбера предупреждение на строежа.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "Мога да поискам инструменти.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "Мога да кажа, че има повреда.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "Мога да кажа какво не е наред с един продукт.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "Мога да съобщя, че имам малко порязване.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "Мога да попитам клиент дали може да му помогна.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.care.2': "Мога да предам нещо на медицинската сестра.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "Мога да попитам гостите какво ще пият.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "Мога да кажа, че ще попитам главния готвач.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "Мога да попитам къде са нещата за почистване.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "Мога да предупредя някого, че подът е хлъзгав.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "Мога да попитам от кой ред да започна.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "Мога да попитам дали една оранжерия е пръскана.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "Мога да попитам дали още има ток.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "Мога да кажа, че един кабел е повреден.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "Мога да кажа, че една гума е спукана.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "Мога да кажа, че клиентът първо трябва да е съгласен.", // nieuw, nalezen // nagelezen AI 28 nov
    // Vervoer en bezorging (5 november 2026).
    'kjn.u.delivery.1': "Мога да кажа, че клиентът не е вкъщи.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "Мога да помоля съседите да приемат пратка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "Мога да попитам кой решава маршрута и часовете ми.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "Мога да поискам назъбената маламашка или мистрията.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "Мога да попитам откъде да започна с плочките.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "Мога да кажа, че стената още не е суха.", // nieuw, nalezen // nagelezen AI 28 nov
    // Goed communiceren en Feedback en overleg (5 november 2026).
    'kjn.u.communicate.1': "Мога да обясня какво не е наред.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': "Мога да повторя чутото.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': "Мога навреме да помоля за разговор.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': "Мога да помоля за пример, когато получавам обратна връзка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': "Мога любезно да кажа какво може да е по-добре.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': "Мога да задам въпрос на екипна среща.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "Мога да поискам ръчния трион или акумулаторния винтоверт.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "Мога да попитам как да закрепя дъска.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "Мога да кажа, че предпазният капак е счупен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "Мога да попитам колко често да взимам проба.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "Мога да попитам дали може да отворя електрическото табло.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "Мога да кажа, че една връзка тече.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "Мога да кажа, че кутията за части е почти празна.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "Мога да попитам колко здраво трябва да е затегнат един болт.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "Мога да кажа, че по растение има плесен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "Мога да попитам дали един домат е достатъчно узрял.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "Мога да кажа, че предупредителната лампичка свети.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "Мога да попитам колко масло трябва да се сложи.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "Мога да кажа, че тревата е твърде мокра.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "Мога да попитам кои клони трябва да се махнат.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "Мога да кажа, че има счупени стъкла.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "Мога да попитам дали може да пресека пътя.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "Мога да поздравя посетител и да му помогна.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "Мога да попитам за кого е колетът.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "Мога да съобщя за повреда.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "Мога да попитам къде трябва да отиде едно бюро.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "Мога да поискам да видя документа за самоличност на някого.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "Мога да кажа по радиостанцията какво виждам.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "Мога да се обадя на 112 и да кажа какво се е случило.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "Мога да говоря спокойно с ядосан клиент.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "Мога да кажа, че в хладилната камера е твърде топло.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "Мога да попитам дали има ядки в него.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "Мога да кажа, че етикетът не е верен.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "Мога да попитам колко трябва да има в една кутийка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "Мога да помогна на шофьора да даде на заден ход.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "Мога да кажа, че кофата на колела е твърде тежка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "Мога да кажа на посетител къде отиват отпадъците му.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "Мога да кажа, че пресата е заседнала.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "Мога да кажа, че ще сменя памперса на дете.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "Мога да попитам дали детето вече е заспало.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "Мога да кажа на родител как е минал денят.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "Мога да попитам кой ще дойде да вземе детето.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "Мога да попитам в коя фаза съм.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "Мога да попитам за какво е удръжка от заплатата ми.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "Мога да кажа, че тоалетна е запушена.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "Мога да попитам колко препарат се слага в кофата.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "Мога да попитам главния готвач как да нарежа нещо.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "Мога да попитам гост дали иска да плати поотделно.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "Мога да попитам клиент какво иска да облече.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "Мога да кажа на медицинската сестра какво видях.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "Мога да поискам от клиент касовата бележка.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "Мога да кажа, че магазинът скоро затваря.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "Мога да разпозная някои думи за знаците за безопасност и пожара.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "Мога да попитам дали препаратът е отровен.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "Мога да помоля колега да държи стълбата.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "Мога да кажа, че налягането е твърде високо.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "Мога да разкажа при предаването на смяната какво е станало.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "Мога да кажа, че се отнасят с мен различно.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "Мога да поискам разсрочено плащане.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "Мога да кажа, че не карам ричтрак без обучение.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "Мога да попитам колко от една суровина трябва да се сложи.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "Мога да кажа какво направих.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "Мога да разкажа какво се е случило.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "Мога да кажа защо закъснявам.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "Мога да попитам защо нещо трябва да се прави.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "Мога да покажа пътя на посетител.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "Мога да реагирам спокойно, когато клиент се оплаква.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "Мога да кажа, че една поилка е счупена.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "Мога да попитам коя крава получава лекарства.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "Мога да кажа какво виждам при болно животно.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "Мога да разкажа на собственик как е минало.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "Мога да попитам гост кога да почистя стаята му.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "Мога да кажа къде намерих нещо.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "Мога любезно да обясня на посетител, че нещо не е позволено.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "Мога да кажа с какво е облечено едно дете.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "Мога да обясня на клиент какво ще правя.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "Мога да кажа, че налягането на водата е твърде ниско.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': { m: "Мога да кажа, че не съм упълномощен.", f: "Мога да кажа, че не съм упълномощена.", x: "Мога да кажа, че нямам разрешение." }, // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "Мога да попитам дали една кола е минала техническия преглед.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "Мога да попитам дали доставката съвпада със стоковата разписка.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "Мога да кажа, че първо трябва да се изключи машината.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "Мога да кажа, че наличността не съвпада.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "Мога да попитам какво означава едно съобщение за грешка.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "Мога да кажа, че жегата ми пречи.", // nieuw, nalezen
    'kjn.u.weather.2': "Мога да попитам дали работата ще се проведе при лошо време.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "Мога да кажа какво ще правя по-късно.", // nieuw, nalezen
    'kjn.u.future.2': "Мога да кажа какво предпочитам да правя.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "Мога да попитам как трябва да бера плодовете.", // nieuw, nalezen
    'kjn.u.field.2': "Мога да попитам дали ще получавам заплащане на бройка или почасово.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "Мога да кажа, че времето ми за каране свърши.", // nieuw, nalezen
    'kjn.u.truck.2': "Мога да кажа къде се е повредил камионът ми.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "Мога да съобщя на училището, че детето ми е болно.", // nieuw, nalezen
    'kjn.u.parent.2': "Мога да попитам учителката как се справя детето ми.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "Мога да поискам почивен ден за моя празник.", // nieuw, nalezen
    'kjn.u.feast.2': "Мога учтиво да откажа алкохол.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "Мога да преместя час в общината.", // nieuw, nalezen
    'kjn.u.caseworker.2': "Мога да кажа в кой бранш търся работа.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "Мога да кажа откъде съм и къде живея.", // nieuw, nalezen
    'kjn.u.family.2': "Мога да разкажа нещо за семейството си.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "Мога да попитам в магазин къде е нещо.", // nieuw, nalezen
    'kjn.u.groceries.2': "Мога да поискам друг размер.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "Мога да кажа колко е часът.", // nieuw, nalezen
    'kjn.u.clock.2': "Мога да разбера дата с ден и месец.", // nieuw, nalezen
    'kjn.u.clock.3': "Мога да разбера числа до хиляда.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "Мога да кажа кой е някой.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "Мога да кажа къде боли.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "Мога да кажа кога работя: през деня, следобед или през нощта.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "Мога да разкажа какво обичам да правя в свободното време.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "Мога да кажа на лекаря какво ми е.", // nieuw, nalezen
    'kjn.u.doctor.2': "Мога да си запиша час при лекаря.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "Мога да кажа какво е счупено в жилището ми.", // nieuw, nalezen
    'kjn.u.findhome.2': "Мога да попитам дали може да плащам на части.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "Мога да кажа, че доходът ми се е променил.", // nieuw, nalezen
    'kjn.u.digid.2': "Мога да кажа, че не давам своя код.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "Мога да кажа, че ми трябва помощ.", // nieuw, nalezen
    'kjn.u.safehome.2': "Мога да попитам дали един разговор е таен.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "Мога да попитам какво пише в едно предупреждение.", // nieuw, nalezen
    'kjn.u.alert.2': "Мога да кажа какво има в авариен пакет.", // nieuw, nalezen
  },
};

export default t;
