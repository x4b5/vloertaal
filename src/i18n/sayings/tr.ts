import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Böyle söylerler',
    tagSaying: 'Deyim',
    literally: 'Kelimesi kelimesine:',
    itMeans: 'Anlamı:',
  },
  gloss: {
    'u.sayings': 'Deyimler ve sözler',
    'l.easy': 'İş iyi gidince',
    'w.eitje': 'çok kolay',
    'w.eitje.lit': 'küçük bir yumurta',
    'w.alseentrein': 'çok iyi, sorunsuz',
    'w.alseentrein.lit': 'tren gibi',
    'w.mouwen': 'sıkı çalışmaya başlamak',
    'w.mouwen.lit': 'eller kolların dışına',
    'w.handje': 'biraz yardım etmek',
    'w.handje.lit': 'küçük bir elle yardım etmek',
    'w.knie': 'bir işi iyi yapmayı bilmek',
    'w.knie.lit': 'onu dizinin altında tutmak',
    'w.bakker': 'tamam, halloldu',
    'w.bakker.lit': 'fırıncı için',
    's.easy.1': 'O küçük iş çok kolay.',
    's.easy.2': 'İş çok iyi gidiyor.',
    's.easy.3': 'Hadi, işe koyulalım.',
    'c.easy.q': 'Biraz yardım edebilir misin?',
    'c.easy.a': 'Evet, tabii, geliyorum.',
    'c.easy.a.why': '“Een handje helpen” yardım istemektir: evet deyip yanına gidersin.',
    'l.plain': 'Olanı söylemek',
    'w.aandebel': 'bir sorun olduğunu başkalarına haber vermek',
    'w.aandebel.lit': 'zili çekmek',
    'w.tandvlees': 'çok yorgun olmak',
    'w.tandvlees.lit': 'diş etlerinin üstünde yürümek',
    'w.deur': 'uzun bir giriş yapmadan hemen söylemek',
    'w.deur.lit': 'kapıyla birlikte eve düşmek',
    'w.blad': 'ne düşündüğünü dürüstçe söylemek',
    'w.blad.lit': 'ağzının önüne yaprak koymamak',
    'w.pijpenstelen': 'çok şiddetli yağmur yağıyor',
    'w.pijpenstelen.lit': 'pipo sapları yağıyor',
    'w.hart': 'cesaret veren güzel sözler',
    'w.hart.lit': 'kemerin altında bir kalp',
    's.plain.1': 'Güvenli değilse söyle.',
    's.plain.2': 'Gerçekten çok yorgunum.',
    's.plain.3': 'Hemen sadede geleyim.',
    'c.plain.q': 'Çok şiddetli yağmur yağıyor!',
    'c.plain.a': 'O zaman bugün otobüse binerim.',
    'c.plain.a.why': 'Çok şiddetli yağmur var: otobüste ıslanmazsın.',
    'c.easy': 'Deyimler: kelimeler başka bir şey anlatır',
    'c.easy.b': 'Burada insanlar sık sık deyim kullanır, iş yerinde de. Kelimeler bir şey söyler, ama başka bir şey anlatır. “Een eitje” küçük bir yumurtadır, ama anlamı: çok kolay. Senin deyim kullanman gerekmez. Bir deyimi anlamadın mı? O zaman ne demek olduğunu sor.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Bununla ne demek istiyorsun?',
    'c.easy.s': 'İş arkadaşın yeni işe bakıyor ve diyor ki: “Dat is een eitje!” Ne demek istiyor?',
    'c.easy.o1': 'İş çok kolay.',
    'c.easy.o2': 'Yumurta yemek istiyor.',
    'c.easy.o3': 'İş çok zor.',
    'c.easy.w': '“Een eitje” şu demek: çok kolay. İş arkadaşın bu işin çabuk biteceğini düşünüyor.',
    'c.plain': 'Açıkça söylemek',
    'c.plain.b': 'Hollandalı iş arkadaşları ne düşündüklerini çoğu zaman doğrudan söyler. Bazen bir deyimle başlarlar: “Ik neem geen blad voor de mond.” Bu şu demek: ne düşündüğümü dürüstçe söyleyeceğim. Bu kabalık olsun diye söylenmez. Sen de ne düşündüğünü sakin bir şekilde dürüstçe söyleyebilirsin.',
    'c.plain.p': 'Ne düşündüğümü dürüstçe söyleyebilir miyim?',
    'c.plain.s': 'Amirin diyor ki: “Ik neem geen blad voor de mond.” Ne demek istiyor?',
    'c.plain.o1': 'Ne düşündüğünü dürüstçe söyleyecek.',
    'c.plain.o2': 'Konuşmak istemiyor.',
    'c.plain.o3': 'Bir yaprak yiyor.',
    'c.plain.w': '“Geen blad voor de mond nemen” şu demek: ne düşündüğünü dürüstçe ve doğrudan söylemek. Birçok Hollandalı bunu iş yerinde normal bulur.',
    'zg.zeil.lit': 'Yelkenin üstünde küçük bir göz tutar mısın?',
    'zg.zeil.m': 'Her şeyin iyi ve güvenli gitmesine dikkat eder misin?',
    'zg.zeil.s': 'Amirin kısa bir süre gitmek zorunda. Diyor ki: “Hou je een oogje in het zeil?” Ne demek istiyor?',
    'zg.zeil.o1': "O yokken göz kulak ol.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Git bir tekneye bak.',
    'zg.zeil.o3': 'Bir an gözlerini kapat.',
    'zg.zeil.w': '“Een oogje in het zeil houden” şu demek: her şeyin iyi gitmesine dikkat etmek. Neye dikkat edeceğinden emin değil misin? O gitmeden önce ona sor.',
    'zg.lekker.lit': 'Kendimi lezzetli hissetmiyorum.',
    'zg.lekker.m': 'Kendimi biraz hasta hissediyorum.',
    'zg.lekker.s': 'Bir iş arkadaşın sabah seni arıyor: “Ik voel me niet lekker.” Ne demek istiyor?',
    'zg.lekker.o1': 'Kendini hasta hissediyor.',
    'zg.lekker.o2': 'Kahvaltısını beğenmedi.',
    'zg.lekker.o3': 'Çok mutlu.',
    'zg.lekker.w': '“Lekker” yemek için de kullanılır, ama burada “niet lekker” şu demek: biraz hasta. Hastalık bildirmek için ararken sen de bunu söyleyebilirsin.',
    'zg.batterij.lit': 'Pilimi şarj edeceğim.',
    'zg.batterij.m': 'Dinleneceğim, sonra yine enerjim olur.',
    'zg.batterij.s': 'İzin günlerinden önce iş arkadaşın diyor ki: “Ik ga even mijn batterij opladen.” Ne demek istiyor?',
    'zg.batterij.o1': 'Dinlenecek.',
    'zg.batterij.o2': 'Telefonunun şarjı bitti.',
    'zg.batterij.o3': 'Fazladan saat çalışacak.',
    'zg.batterij.w': 'Bu sözde insanlar telefon gibidir: dinlendikten sonra yine enerjin olur. İzin günleri bunun içindir.',
    'zg.pluis.lit': 'Bir şey tüylü değil.',
    'zg.pluis.m': 'Bir şey yanlış ya da güvenilmez.',
    'zg.pluis.s': 'Bir arkadaşına bir işten bahsediyorsun: sözleşme yok, maaş elden nakit ve pasaportunu vermen gerekiyor. Arkadaşın diyor ki: “Er is iets niet pluis.” Ne demek istiyor?',
    'zg.pluis.o1': 'Bu işte bir şey yanlış.',
    'zg.pluis.o2': 'İş yumuşak ve güzel.',
    'zg.pluis.o3': 'Yeni kıyafet alman gerekiyor.',
    'zg.pluis.w': '“Niet pluis” şu demek: doğru değil, güvenilmez. Sözleşme olmaması ve pasaportunu vermek tehlike işaretidir.',
    'zg.oefening.lit': 'Alıştırma sanat doğurur.',
    'zg.oefening.m': 'Çok alıştırma yaparsan, o işte iyi olursun.',
    'zg.oefening.s': 'Kursu zor buluyorsun. Öğretmenin diyor ki: “Oefening baart kunst.” Ne demek istiyor?',
    'zg.oefening.o1': 'Alıştırma yapmaya devam et, o zaman iyi olursun.',
    'zg.oefening.o2': 'Bir sanat dersine gitmen gerekiyor.',
    'zg.oefening.o3': 'Bırak, bu senin için çok zor.',
    'zg.oefening.w': 'Bu bir atasözüdür: alıştırma yaptıkça daha iyi olursun. Hollandaca öğrenmek için de bu doğrudur.',
    'zg.zwartwit.lit': "Elinde beyaz üstüne siyah olmasını sağla.", // nagelezen (2e lezing)
    'zg.zwartwit.m': "Kâğıt üzerinde, yazılı olarak elinde olmasını sağla.", // nagelezen (2e lezing)
    'zg.zwartwit.s': 'Patronun sana daha fazla maaş sözü veriyor. İş arkadaşın diyor ki: “Zorg dat je het zwart op wit hebt.” Ne demek istiyor?',
    'zg.zwartwit.o1': 'Bu sözü yazılı olarak iste.',
    'zg.zwartwit.o2': 'Siyah ve beyaz kâğıt iste.',
    'zg.zwartwit.o3': 'Hiçbir şey isteme.',
    'zg.zwartwit.w': 'Yazılı bir şey kanıttır. Maaş, çalışma saatleri ve sözleşmen için bunu “zwart op wit” iste.',
    'zg.temooi.lit': 'Bu, gerçek olamayacak kadar güzel.',
    'zg.temooi.m': 'Kulağa o kadar iyi geliyor ki muhtemelen doğru değil.',
    'zg.temooi.s': 'Bir mesaj alıyorsun: “1.000 euro kazandın! Banka bilgilerini gönder.” Komşun diyor ki: “Dat is te mooi om waar te zijn.” Ne demek istiyor?',
    'zg.temooi.o1': 'Bu muhtemelen bir dolandırıcılık.',
    'zg.temooi.o2': 'Şanslısın: hemen gönder.',
    'zg.temooi.o3': 'Mesaj çok güzel.',
    'zg.temooi.w': 'Fazla iyi görünen teklifler çoğu zaman dolandırıcılıktır. Banka bilgilerini asla gönderme.',
    'zg.haast.lit': 'Aceleci hız nadiren iyidir.',
    'zg.haast.m': 'Acele edince işler çoğu zaman kötü gider.',
    'zg.haast.s': 'Geç kaldın ve kırmızı ışıkta bisikletle geçmek istiyorsun. İş arkadaşın diyor ki: “Haastige spoed is zelden goed.” Ne demek istiyor?',
    'zg.haast.o1': 'Acele etme: bu güvenli değil.',
    'zg.haast.o2': 'Daha hızlı bisiklet sür.',
    'zg.haast.o3': 'Bir dahaki sefere trene bin.',
    'zg.haast.w': 'Bu atasözü şu demek: acele edince işler çoğu zaman kötü gider. Birkaç dakika geç kalmak bir kazadan iyidir.',
    'zg.waagt.lit': 'Cesaret etmeyen kazanmaz.',
    'zg.waagt.m': 'Denemen gerekir, yoksa asla başaramazsın.',
    'zg.waagt.s': 'Bir iş ilanı görüyorsun, ama Hollandacanın yeterince iyi olmadığını düşünüyorsun. Koçun diyor ki: “Wie niet waagt, die niet wint.” Ne demek istiyor?',
    'zg.waagt.o1': 'Başvur: ancak denersen alabilirsin.',
    'zg.waagt.o2': 'Bu işe başvurma.',
    'zg.waagt.o3': 'Kazanmak için bir oyun oynaman gerekiyor.',
    'zg.waagt.w': 'Bu atasözü sana denemeni söyler. Başvurmak az şey kaybettirir ve her denemeden bir şey öğrenirsin.',
    'zg.koning.lit': 'Müşteri kraldır.',
    'zg.koning.m': 'Müşteri çok önemlidir: ona iyi ve kibar bir şekilde yardım et.',
    'zg.koning.s': 'Bir müşteri biraz kaba. Amirin diyor ki: “De klant is koning.” Ne demek istiyor?',
    'zg.koning.o1': 'Kibar kal ve müşteriye iyi yardım et.',
    'zg.koning.o2': 'Müşteri gerçek bir kral.',
    'zg.koning.o3': 'Müşteriden gitmesini iste.',
    'zg.koning.w': 'Bir mağazada müşteri önce gelir, bu yüzden kibar kalırsın. Müşteri kaba mı ya da tehdit mi ediyor? O zaman amirini çağır.',
    'zg.tijdgeld.lit': 'Zaman paradır.',
    'zg.tijdgeld.m': 'Zaman değerlidir: onu boşa harcama.',
    'zg.tijdgeld.s': 'Patronun kamyonun çabuk yüklenmesini istiyor. Diyor ki: “Tijd is geld.” Ne demek istiyor?',
    'zg.tijdgeld.o1': "Hızlı çalış, zaman kaybetme.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Geç geldiğin için para alırsın.',
    'zg.tijdgeld.o3': 'Saat çok pahalı.',
    'zg.tijdgeld.w': 'Bu söz zamanın değerli olduğunu anlatır. Bu, güvensiz çalışma ya da ücretsiz saatler için asla bir sebep değildir.',
    'zg.eindjes.lit': 'Küçük uçları birbirine bağlamak zor.',
    'zg.eindjes.m': 'Elindeki parayla her şeyi ödemek zor.',
    'zg.eindjes.s': 'Bir iş arkadaşın diyor ki: “Het is moeilijk om de eindjes aan elkaar te knopen.” Ne demek istiyor?',
    'zg.eindjes.o1': 'Her şey için parası çok az.',
    'zg.eindjes.o2': 'Ayakkabılarını bağlayamıyor.',
    'zg.eindjes.o3': 'Dikiş dikmeyi öğreniyor.',
    'zg.eindjes.w': 'Birçok kişi bunu bilir. Para sorunların mı var? Erkenden yardım iste, örneğin belediyende (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "İş yoğunlaşınca", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "biraz daha hızlı çalışmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "(bir dişliye) küçük bir diş eklemek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "kontrolden çıkmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "elden dışarı yürümek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "yeni bir şeye hızla uyum sağlamak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "hızlı vites değiştirmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "sorunsuz gitmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "küçük tekerlekler üstünde yürümek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "olabildiğince az iş yapmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "küçük kenarlarını yürüyerek ondan koparmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "gece gündüz, durmadan çalışmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "saat yuvarlak çalışmak", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Biraz daha hızlı çalışmalıyız.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "İş kontrolden çıkıyor. Yardıma ihtiyacım var.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Neyse ki her şey yine sorunsuz gidiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Plan değişti. Hızla uyum sağlayabilir misin?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Evet, tabii. Şimdi önce ne yapmalıyım?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Yoğun zamanlar için deyimler", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "İş yoğunken hızla ilgili deyimler sık duyarsın. “Een tandje bijzetten” şu demek: biraz daha hızlı çalış. “Het loopt uit de hand” şu demek: iş kontrolden çıkıyor. Sana fazla mı geliyor? Bunu zamanında söyle. Daha hızlı çalışmak işi asla daha az güvenli yapmamalı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Bu bana fazla geliyor. Bana yardım edebilir misin?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Amirin diyor ki: “We moeten een tandje bijzetten.” Ne demek istiyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Biraz daha hızlı çalışmalıyız.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Bir makineyi tamir etmeliyiz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Erken eve gidebiliriz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "“Een tandje bijzetten” muhtemelen bir makinenin ya da bisikletin dişlilerinden gelir. Anlamı: biraz daha hızlı git.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Değişime hazır ve önce ne yapacağını soruyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Bir şey ters gidince", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "küçük bir hata yapmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "küçük bir ilmek düşürmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "unutalım, affedildi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "üstüne kum", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "yalanı ya da hilesi ortaya çıkmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "sepetin içinden düşmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "çözüm bulmak için birlikte konuşmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "kafaları bir araya koymak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "izin verilenden fazlasını yapmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "küçük kitabının dışına çıkmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "bir karışıklığı düzeltmek (çoğu zaman başkasının yaptığı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "moloz temizlemek", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Özür dilerim, küçük bir hata yaptım.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Bir çözüm bulmak için birlikte konuşalım.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Buna ben kendim karar vermem. Bu, izin verilenden fazlası olur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "İyi bitti. Unutalım!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Teşekkürler. Bir dahaki sefere daha dikkatli olacağım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Bir hatadan sonra: “zand erover”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Herkes işte hata yapar. Hemen söyle ve özür dile. Cevap çoğu zaman bir deyimdir: “Zand erover.” Bu şu demek: affedildi, unutalım. “Een steekje laten vallen” şu demek: küçük bir hata yapmak. Burada bir hatadan utanmana gerek yok. Saklamak daha kötüdür.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Özür dilerim, o benim hatamdı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': "Bir hata yaptın ve özür diledin. Amirin diyor ki: “Zand erover.” Ne demek istiyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "Affedildi, unutalım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Yeri süpürmelisin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Sana hâlâ kızgın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "“Zand erover” şu demek: artık bundan bahsetmiyoruz. Hatan affedildi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Teşekkür ediyor ve daha dikkatli olacağına söz veriyor.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
