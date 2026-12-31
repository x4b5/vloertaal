import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Ukrainian (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Історія', // nieuw, nalezen
    'v.u.deel': 'Частина {n} з {m}', // nieuw, nalezen
    'v.u.vorige': 'Минулого разу', // nieuw, nalezen
    'v.u.morgen': 'Завтра історія продовжиться.', // nieuw, nalezen
    'v.u.uit': 'Історія закінчилася. Чудова робота!', // nieuw, nalezen
    'v.u.schrijf': 'Що ти пишеш?', // nieuw, nalezen
    'v.1.t': 'Записка', // nieuw, nalezen
    'v.1.1': 'Добрий ранок! Вітаємо в команді.', // nieuw, nalezen
    'v.1.2': 'Це твоя шафка, номер сім.', // nieuw, nalezen
    'v.1.3': 'Вітаю! Зазирни завтра до їдальні.', // nieuw, nalezen
    'v.1.4': 'Записка? Хто це написав?', // nieuw, nalezen
    'v.1.a': 'Я не знаю.', // nieuw, nalezen
    'v.1.b': 'До завтра.', // nieuw, nalezen
    'v.1.c': 'Ні, дякую.', // nieuw, nalezen
    'v.1.r': 'Цікаво! Завтра зазирнемо до їдальні.', // nieuw, nalezen
    'v.2.t': 'Кава', // nieuw, nalezen
    'v.2.1': 'Дивись, на столі стоїть чашка.', // nieuw, nalezen
    'v.2.2': 'Це для тебе. Гарного дня!', // nieuw, nalezen
    'v.2.3': 'Ця кава для тебе?', // nieuw, nalezen
    'v.2.a': 'Ні, сьогодні понеділок.', // nieuw, nalezen
    'v.2.b': 'Так, ця для мене.', // nieuw, nalezen
    'v.2.c': 'Так, я прийду завтра.', // nieuw, nalezen
    'v.2.r': 'Кава ще тепла. Хто тут щойно був?', // nieuw, nalezen
    'v.3.t': 'Це Bram?', // nieuw, nalezen
    'v.3.1': 'Я думаю, що це Bram.', // nieuw, nalezen
    'v.3.2': 'Я? Ні, я ніколи не пишу записок.', // nieuw, nalezen
    'v.3.3': 'Дивись, хтось пише синьою ручкою.', // nieuw, nalezen
    'v.3.4': 'У тебе є синя ручка?', // nieuw, nalezen
    'v.3.a': 'Ні, моя ручка чорна.', // nieuw, nalezen
    'v.3.b': 'Ні, я їду автобусом.', // nieuw, nalezen
    'v.3.c': 'Так, до п’ятої години.', // nieuw, nalezen
    'v.3.r': 'Чекай! Там лежить синя ручка. Чия вона?', // nieuw, nalezen
    'v.4.t': 'Синя ручка', // nieuw, nalezen
    'v.4.1': 'Гей, це моя ручка!', // nieuw, nalezen
    'v.4.2': 'Це ти пишеш записки, Amina?', // nieuw, nalezen
    'v.4.3': 'Ні. Хтось позичив мою ручку.', // nieuw, nalezen
    'v.4.4': 'Що ти хочеш запитати в Amina?', // nieuw, nalezen
    'v.4.a': 'О котрій перерва?', // nieuw, nalezen
    'v.4.b': 'Де вихід?', // nieuw, nalezen
    'v.4.c': 'Хто позичив твою ручку?', // nieuw, nalezen
    'v.4.r': 'Amina каже: хтось в окулярах!', // nieuw, nalezen
    'v.5.t': 'Хтось в окулярах', // nieuw, nalezen
    'v.5.1': 'Jada, у тебе є окуляри!', // nieuw, nalezen
    'v.5.2': 'Це захисні окуляри. Це була не я.', // nieuw, nalezen
    'v.5.3': 'Приходь завтра до великих дверей. О десятій.', // nieuw, nalezen
    'v.5.4': 'О котрій ти маєш там бути?', // nieuw, nalezen
    'v.5.a': 'О другій.', // nieuw, nalezen
    'v.5.b': 'О десятій.', // nieuw, nalezen
    'v.5.c': 'О дванадцятій.', // nieuw, nalezen
    'v.5.r': 'Добре. Тоді я піду з тобою.', // nieuw, nalezen
    'v.6.t': 'Біля великих дверей', // nieuw, nalezen
    'v.6.1': 'Десята година. Я нікого не бачу.', // nieuw, nalezen
    'v.6.2': 'Що ви тут робите?', // nieuw, nalezen
    'v.6.3': 'Тут стоїть коробка. Вона твоя?', // nieuw, nalezen
    'v.6.a': 'Я не знаю. Зараз подивлюся.', // nieuw, nalezen
    'v.6.b': 'Так, я хочу їсти.', // nieuw, nalezen
    'v.6.c': 'Ні, надворі дощ.', // nieuw, nalezen
    'v.6.r': 'Дивись, на коробці твоє ім’я!', // nieuw, nalezen
    'v.7.t': 'Коробка', // nieuw, nalezen
    'v.7.1': 'Давай, відкривай коробку!', // nieuw, nalezen
    'v.7.2': 'Рукавиці! Гарні.', // nieuw, nalezen
    'v.7.3': 'Вони добре підходять?', // nieuw, nalezen
    'v.7.a': 'Так, вони прийдуть завтра.', // nieuw, nalezen
    'v.7.b': 'Ні, сьогодні п’ятниця.', // nieuw, nalezen
    'v.7.c': 'Так, вони дуже добре підходять.', // nieuw, nalezen
    'v.7.r': 'Саме впору? Хто ж тоді знає твій розмір?', // nieuw, nalezen
    'v.8.t': 'Хто знає мій розмір?', // nieuw, nalezen
    'v.8.1': 'Henk має список з усіма розмірами.', // nieuw, nalezen
    'v.8.2': 'І Henk носить окуляри!', // nieuw, nalezen
    'v.8.3': 'Ось він іде. Що ти запитаєш у Henk?', // nieuw, nalezen
    'v.8.a': 'Ти теж новенький, Henk?', // nieuw, nalezen
    'v.8.b': 'Це ти пишеш записки, Henk?', // nieuw, nalezen
    'v.8.c': 'Де автобус, Henk?', // nieuw, nalezen
    'v.8.r': 'Приходь завтра рано. Тоді я все розповім.', // nieuw, nalezen
    'v.9.t': 'Історія Henk', // nieuw, nalezen
    'v.9.1': 'Так, це я пишу записки.', // nieuw, nalezen
    'v.9.2': 'Тридцять років тому я був тут новеньким.', // nieuw, nalezen
    'v.9.3': 'Ніхто зі мною не розмовляв. Було важко.', // nieuw, nalezen
    'v.9.4': 'Тоді я отримав записку від колеги.', // nieuw, nalezen
    'v.9.a': 'Як гарно. Дякую, Henk.', // nieuw, nalezen
    'v.9.b': 'Шкода. Я не маю часу.', // nieuw, nalezen
    'v.9.c': 'Як дорого. Ні, дякую.', // nieuw, nalezen
    'v.9.r': 'Завтра прийде хтось новий. Допоможеш мені?', // nieuw, nalezen
    'v.10.t': 'Твоя записка', // nieuw, nalezen
    'v.10.1': 'Сьогодні починає Сара. Вона новенька.', // nieuw, nalezen
    'v.10.2': 'Ось синя ручка.', // nieuw, nalezen
    'v.10.3': 'Напишеш сьогодні записку?', // nieuw, nalezen
    'v.10.a': 'Вибач! Завтра я не можу.', // nieuw, nalezen
    'v.10.b': 'Обережно! Підлога мокра.', // nieuw, nalezen
    'v.10.c': 'Вітаю! Зазирни завтра до їдальні.', // nieuw, nalezen
    'v.10.r': 'Дуже добре! Тепер записки пишеш ти.', // nieuw, nalezen
  },
};

export default t;
