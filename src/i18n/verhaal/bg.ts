import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Bulgarian (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Историята', // nieuw, nalezen
    'v.u.deel': 'Част {n} от {m}', // nieuw, nalezen
    'v.u.vorige': 'Миналия път', // nieuw, nalezen
    'v.u.morgen': 'Утре историята продължава.', // nieuw, nalezen
    'v.u.uit': 'Историята свърши. Браво!', // nieuw, nalezen
    'v.u.schrijf': 'Какво пишеш?', // nieuw, nalezen
    'v.1.t': 'Бележката', // nieuw, nalezen
    'v.1.1': 'Добро утро! Добре дошли в екипа.', // nieuw, nalezen
    'v.1.2': 'Това е твоето шкафче, номер седем.', // nieuw, nalezen
    'v.1.3': 'Добре дошли! Погледни утре в стола.', // nieuw, nalezen
    'v.1.4': 'Бележка? Кой е написал това?', // nieuw, nalezen
    'v.1.a': 'Не знам.', // nieuw, nalezen
    'v.1.b': 'До утре.', // nieuw, nalezen
    'v.1.c': 'Не, благодаря.', // nieuw, nalezen
    'v.1.r': 'Интересно! Утре ще погледнем в стола.', // nieuw, nalezen
    'v.2.t': 'Кафето', // nieuw, nalezen
    'v.2.1': 'Виж, на масата има чаша.', // nieuw, nalezen
    'v.2.2': 'Това е за теб. Приятен ден!', // nieuw, nalezen
    'v.2.3': 'Това кафе за теб ли е?', // nieuw, nalezen
    'v.2.a': 'Не, понеделник е.', // nieuw, nalezen
    'v.2.b': 'Да, това е за мен.', // nieuw, nalezen
    'v.2.c': 'Да, идвам утре.', // nieuw, nalezen
    'v.2.r': 'Кафето още е топло. Кой беше тук преди малко?', // nieuw, nalezen
    'v.3.t': 'Дали е Bram?', // nieuw, nalezen
    'v.3.1': 'Мисля, че е Bram.', // nieuw, nalezen
    'v.3.2': 'Аз ли? Не, аз никога не пиша бележки.', // nieuw, nalezen
    'v.3.3': 'Виж, някой пише със синя химикалка.', // nieuw, nalezen
    'v.3.4': 'Имаш ли синя химикалка?', // nieuw, nalezen
    'v.3.a': 'Не, моята химикалка е черна.', // nieuw, nalezen
    'v.3.b': 'Не, пътувам с автобуса.', // nieuw, nalezen
    'v.3.c': 'Да, до пет часа.', // nieuw, nalezen
    'v.3.r': 'Чакай! Там има синя химикалка. Чия е?', // nieuw, nalezen
    'v.4.t': 'Синята химикалка', // nieuw, nalezen
    'v.4.1': 'Хей, това е моята химикалка!', // nieuw, nalezen
    'v.4.2': 'Ти ли пишеш бележките, Amina?', // nieuw, nalezen
    'v.4.3': 'Не. Някой взе назаем моята химикалка.', // nieuw, nalezen
    'v.4.4': 'Какво искаш да попиташ Amina?', // nieuw, nalezen
    'v.4.a': 'В колко часа е почивката?', // nieuw, nalezen
    'v.4.b': 'Къде е изходът?', // nieuw, nalezen
    'v.4.c': 'Кой взе назаем твоята химикалка?', // nieuw, nalezen
    'v.4.r': 'Amina казва: някой с очила!', // nieuw, nalezen
    'v.5.t': 'Някой с очила', // nieuw, nalezen
    'v.5.1': 'Jada, ти имаш очила!', // nieuw, nalezen
    'v.5.2': 'Това са предпазни очила. Не бях аз.', // nieuw, nalezen
    'v.5.3': 'Ела утре при голямата врата. В десет часа.', // nieuw, nalezen
    'v.5.4': 'В колко часа трябва да си там?', // nieuw, nalezen
    'v.5.a': 'В два часа.', // nieuw, nalezen
    'v.5.b': 'В десет часа.', // nieuw, nalezen
    'v.5.c': 'В дванадесет часа.', // nieuw, nalezen
    'v.5.r': 'Добре. Тогава идвам с теб.', // nieuw, nalezen
    'v.6.t': 'При голямата врата', // nieuw, nalezen
    'v.6.1': 'Десет часа е. Не виждам никого.', // nieuw, nalezen
    'v.6.2': 'Какво правите тук?', // nieuw, nalezen
    'v.6.3': 'Тук има кашон. Твой ли е?', // nieuw, nalezen
    'v.6.a': 'Не знам. Ей сега ще видя.', // nieuw, nalezen
    'v.6.b': 'Да, гладно ми е.', // nieuw, nalezen
    'v.6.c': 'Не, навън вали.', // nieuw, nalezen
    'v.6.r': 'Виж, твоето име е на кашона!', // nieuw, nalezen
    'v.7.t': 'Кашонът', // nieuw, nalezen
    'v.7.1': 'Хайде, отвори кашона!', // nieuw, nalezen
    'v.7.2': 'Ръкавици! Хубави са.', // nieuw, nalezen
    'v.7.3': 'Стават ли ти добре?', // nieuw, nalezen
    'v.7.a': 'Да, идват утре.', // nieuw, nalezen
    'v.7.b': 'Не, петък е.', // nieuw, nalezen
    'v.7.c': 'Да, стават ми много добре.', // nieuw, nalezen
    'v.7.r': 'Точно по мярка? Кой тогава знае твоя размер?', // nieuw, nalezen
    'v.8.t': 'Кой знае моя размер?', // nieuw, nalezen
    'v.8.1': 'Henk има списък с всички размери.', // nieuw, nalezen
    'v.8.2': 'И Henk има очила!', // nieuw, nalezen
    'v.8.3': 'Ето го, идва. Какво ще попиташ Henk?', // nieuw, nalezen
    'v.8.a': 'И ти ли си нов, Henk?', // nieuw, nalezen
    'v.8.b': 'Ти ли пишеш бележките, Henk?', // nieuw, nalezen
    'v.8.c': 'Къде е автобусът, Henk?', // nieuw, nalezen
    'v.8.r': 'Ела утре рано. Тогава ще разкажа всичко.', // nieuw, nalezen
    'v.9.t': 'Историята на Henk', // nieuw, nalezen
    'v.9.1': 'Да, аз пиша бележките.', // nieuw, nalezen
    'v.9.2': 'Преди тридесет години аз бях нов тук.', // nieuw, nalezen
    'v.9.3': 'Никой не говореше с мен. Беше трудно.', // nieuw, nalezen
    'v.9.4': 'Тогава получих бележка от колега.', // nieuw, nalezen
    'v.9.a': 'Колко хубаво. Благодаря, Henk.', // nieuw, nalezen
    'v.9.b': 'Жалко. Нямам време.', // nieuw, nalezen
    'v.9.c': 'Колко скъпо. Не, благодаря.', // nieuw, nalezen
    'v.9.r': 'Утре идва някой нов. Ще ми помогнеш ли?', // nieuw, nalezen
    'v.10.t': 'Твоята бележка', // nieuw, nalezen
    'v.10.1': 'Днес започва Сара. Тя е нова.', // nieuw, nalezen
    'v.10.2': 'Ето синята химикалка.', // nieuw, nalezen
    'v.10.3': 'Ще напишеш ли днес бележката?', // nieuw, nalezen
    'v.10.a': 'Съжалявам! Утре не мога.', // nieuw, nalezen
    'v.10.b': 'Внимавай! Подът е мокър.', // nieuw, nalezen
    'v.10.c': 'Добре дошли! Погледни утре в стола.', // nieuw, nalezen
    'v.10.r': 'Много добре! Сега ти пишеш бележките.', // nieuw, nalezen
  },
};

export default t;
