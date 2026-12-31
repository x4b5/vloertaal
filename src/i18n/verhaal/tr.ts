import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Turkish (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Hikâye', // nieuw, nalezen
    'v.u.deel': 'Bölüm {n} / {m}', // nieuw, nalezen
    'v.u.vorige': 'Geçen sefer', // nieuw, nalezen
    'v.u.morgen': 'Hikâye yarın devam ediyor.', // nieuw, nalezen
    'v.u.uit': 'Hikâye bitti. Aferin!', // nieuw, nalezen
    'v.u.schrijf': 'Ne yazıyorsun?', // nieuw, nalezen
    'v.1.t': 'Not', // nieuw, nalezen
    'v.1.1': 'Günaydın! Ekibe hoş geldin.', // nieuw, nalezen
    'v.1.2': 'Bu senin dolabın, yedi numara.', // nieuw, nalezen
    'v.1.3': 'Hoş geldin! Yarın yemekhaneye bak.', // nieuw, nalezen
    'v.1.4': 'Bir not mu? Bunu kim yazdı?', // nieuw, nalezen
    'v.1.a': 'Bilmiyorum.', // nieuw, nalezen
    'v.1.b': 'Yarın görüşürüz.', // nieuw, nalezen
    'v.1.c': 'Hayır, teşekkür ederim.', // nieuw, nalezen
    'v.1.r': 'Ne heyecanlı! Yarın yemekhaneye bakarız.', // nieuw, nalezen
    'v.2.t': 'Kahve', // nieuw, nalezen
    'v.2.1': 'Bak, masada bir fincan var.', // nieuw, nalezen
    'v.2.2': 'Bu senin için. İyi günler!', // nieuw, nalezen
    'v.2.3': 'Bu kahve senin için mi?', // nieuw, nalezen
    'v.2.a': 'Hayır, bugün pazartesi.', // nieuw, nalezen
    'v.2.b': 'Evet, bu benim için.', // nieuw, nalezen
    'v.2.c': 'Evet, yarın geliyorum.', // nieuw, nalezen
    'v.2.r': 'Kahve hâlâ sıcak. Az önce burada kim vardı?', // nieuw, nalezen
    'v.3.t': 'Bram mı?', // nieuw, nalezen
    'v.3.1': 'Bence bu Bram.', // nieuw, nalezen
    'v.3.2': 'Ben mi? Hayır, ben hiç not yazmam.', // nieuw, nalezen
    'v.3.3': 'Bak, birisi mavi kalemle yazıyor.', // nieuw, nalezen
    'v.3.4': 'Mavi kalemin var mı?', // nieuw, nalezen
    'v.3.a': 'Hayır, benim kalemim siyah.', // nieuw, nalezen
    'v.3.b': 'Hayır, otobüsle gidiyorum.', // nieuw, nalezen
    'v.3.c': 'Evet, saat beşe kadar.', // nieuw, nalezen
    'v.3.r': 'Bekle! Orada mavi bir kalem var. Kimin o?', // nieuw, nalezen
    'v.4.t': 'Mavi kalem', // nieuw, nalezen
    'v.4.1': 'Hey, o benim kalemim!', // nieuw, nalezen
    'v.4.2': 'Notları sen mi yazıyorsun, Amina?', // nieuw, nalezen
    'v.4.3': 'Hayır. Birisi kalemimi ödünç aldı.', // nieuw, nalezen
    'v.4.4': 'Amina’ya ne sormak istiyorsun?', // nieuw, nalezen
    'v.4.a': 'Mola saat kaçta?', // nieuw, nalezen
    'v.4.b': 'Çıkış nerede?', // nieuw, nalezen
    'v.4.c': 'Kalemini kim ödünç aldı?', // nieuw, nalezen
    'v.4.r': 'Amina diyor ki: gözlüklü biri!', // nieuw, nalezen
    'v.5.t': 'Gözlüklü biri', // nieuw, nalezen
    'v.5.1': 'Jada, senin gözlüğün var!', // nieuw, nalezen
    'v.5.2': 'Bu bir iş güvenliği gözlüğü. Ben değildim.', // nieuw, nalezen
    'v.5.3': 'Yarın büyük kapıya gel. Saat onda.', // nieuw, nalezen
    'v.5.4': 'Saat kaçta orada olman gerekiyor?', // nieuw, nalezen
    'v.5.a': 'Saat ikide.', // nieuw, nalezen
    'v.5.b': 'Saat onda.', // nieuw, nalezen
    'v.5.c': 'Saat on ikide.', // nieuw, nalezen
    'v.5.r': 'Tamam. O zaman seninle geliyorum.', // nieuw, nalezen
    'v.6.t': 'Büyük kapıda', // nieuw, nalezen
    'v.6.1': 'Saat on. Kimseyi görmüyorum.', // nieuw, nalezen
    'v.6.2': 'Burada ne yapıyorsunuz?', // nieuw, nalezen
    'v.6.3': 'Burada bir kutu var. Senin mi?', // nieuw, nalezen
    'v.6.a': 'Bilmiyorum. Bir bakayım.', // nieuw, nalezen
    'v.6.b': 'Evet, karnım aç.', // nieuw, nalezen
    'v.6.c': 'Hayır, dışarıda yağmur yağıyor.', // nieuw, nalezen
    'v.6.r': 'Bak, kutunun üstünde senin adın yazıyor!', // nieuw, nalezen
    'v.7.t': 'Kutu', // nieuw, nalezen
    'v.7.1': 'Hadi, kutuyu aç!', // nieuw, nalezen
    'v.7.2': 'Eldivenler! Çok güzeller.', // nieuw, nalezen
    'v.7.3': 'Sana tam oluyor mu?', // nieuw, nalezen
    'v.7.a': 'Evet, yarın geliyorlar.', // nieuw, nalezen
    'v.7.b': 'Hayır, bugün cuma.', // nieuw, nalezen
    'v.7.c': 'Evet, çok iyi oluyorlar.', // nieuw, nalezen
    'v.7.r': 'Tam mı oldu? O zaman bedenini kim biliyor?', // nieuw, nalezen
    'v.8.t': 'Bedenimi kim biliyor?', // nieuw, nalezen
    'v.8.1': 'Henk’te bütün bedenlerin listesi var.', // nieuw, nalezen
    'v.8.2': 'Ve Henk gözlüklü!', // nieuw, nalezen
    'v.8.3': 'İşte geliyor. Henk’e ne soruyorsun?', // nieuw, nalezen
    'v.8.a': 'Sen de mi yenisin, Henk?', // nieuw, nalezen
    'v.8.b': 'Notları sen mi yazıyorsun, Henk?', // nieuw, nalezen
    'v.8.c': 'Otobüs nerede, Henk?', // nieuw, nalezen
    'v.8.r': 'Yarın erken gel. O zaman her şeyi anlatırım.', // nieuw, nalezen
    'v.9.t': 'Henk’in hikâyesi', // nieuw, nalezen
    'v.9.1': 'Evet, notları ben yazıyorum.', // nieuw, nalezen
    'v.9.2': 'Otuz yıl önce ben burada yeniydim.', // nieuw, nalezen
    'v.9.3': 'Kimse benimle konuşmuyordu. Çok zordu.', // nieuw, nalezen
    'v.9.4': 'Sonra bir iş arkadaşımdan not aldım.', // nieuw, nalezen
    'v.9.a': 'Ne güzel. Teşekkür ederim, Henk.', // nieuw, nalezen
    'v.9.b': 'Ne yazık. Vaktim yok.', // nieuw, nalezen
    'v.9.c': 'Ne pahalı. Hayır, teşekkür ederim.', // nieuw, nalezen
    'v.9.r': 'Yarın buraya yeni biri geliyor. Bana yardım eder misin?', // nieuw, nalezen
    'v.10.t': 'Senin notun', // nieuw, nalezen
    'v.10.1': 'Bugün Sara başlıyor. O yeni.', // nieuw, nalezen
    'v.10.2': 'İşte mavi kalem.', // nieuw, nalezen
    'v.10.3': 'Bugün notu sen yazar mısın?', // nieuw, nalezen
    'v.10.a': 'Özür dilerim! Yarın gelemem.', // nieuw, nalezen
    'v.10.b': 'Dikkat! Zemin ıslak.', // nieuw, nalezen
    'v.10.c': 'Hoş geldin! Yarın yemekhaneye bak.', // nieuw, nalezen
    'v.10.r': 'Çok iyi! Artık notları sen yazıyorsun.', // nieuw, nalezen
  },
};

export default t;
