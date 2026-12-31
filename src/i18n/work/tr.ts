import type { CultureTranslation } from '../culture/types';

/** Work-and-rights units (src/content/work.ts): lessons, words, sentences, chats and tips. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'u.apply': 'İşe başvurmak',
    'l.cv': 'CV’n ve mektubun',
    'w.cv': 'CV (özgeçmiş)',
    'w.motivatie': 'motivasyon (bu işi neden istediğin)',
    'w.ervaring': 'deneyim',
    'w.opleiding': 'eğitim, öğrenim',
    'w.vaardigheden': 'beceriler',
    'w.referentie': 'referans (işin hakkında bilgi verebilecek biri)',
    's.cv.1': 'İşte CV’m.',
    's.cv.2': 'İnşaatta deneyimim var.',
    's.cv.3': 'Üç dil konuşuyorum.',
    'c.cv.q': 'Referansın var mı?',
    'c.cv.a': 'Evet, önceki patronum referansım.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.interview': 'İş görüşmesi',
    'w.sollicitatiegesprek': 'iş görüşmesi',
    'w.begroeten': 'selamlamak',
    'w.vertellen': 'anlatmak',
    'w.vraagstellen': 'soru sormak',
    'w.salaris': 'maaş',
    'w.functie': 'iş, pozisyon',
    's.interview.1': 'Bir iş görüşmem var.',
    's.interview.2': 'Hâlâ Hollandaca öğreniyorum.',
    's.interview.3': 'Sizden ne zaman haber alırım?',
    'c.interview.q': 'Bana biraz kendinden bahset.',
    'c.interview.a': 'Beş yıl bir depoda çalıştım.',
    'u.contract': 'İş ve sözleşmeler',
    'l.findwork': 'İş bulmak',
    'w.vacature': 'iş ilanı',
    'w.uitzendbureau': 'geçici iş ajansı',
    'w.solliciteren': 'işe başvurmak',
    'w.contract': 'sözleşme',
    'w.tekenen': 'imzalamak',
    'w.tijdelijk': 'geçici',
    's.findwork.1': 'Bir işe başvurmak istiyorum.',
    's.findwork.2': 'Sözleşme geçici mi, süresiz mi?',
    's.findwork.3': 'Sözleşmenin bir kopyasını alabilir miyim?',
    'c.findwork.q': 'Nasıl bir iş arıyorsun?',
    'c.findwork.a': 'Depoda iş arıyorum.',
    'l.contract': 'Sözleşmen',
    'w.werkgever': 'işveren',
    'w.uren': 'saatler',
    'w.oproepkracht': 'çağrı üzerine çalışan',
    'w.proeftijd': 'deneme süresi',
    'w.opzegtermijn': 'ihbar süresi',
    'w.cao': 'toplu iş sözleşmesi',
    's.contract.1': 'Haftada kaç saat çalışıyorum?',
    's.contract.2': 'Deneme süresi ne kadar?',
    's.contract.3': 'Benim için hangi toplu iş sözleşmesi geçerli?',
    'c.contract.q': 'Yarın işe gelebilir misin?',
    'c.contract.a': 'Evet, saat kaçta orada olmalıyım?',
    'l.agency': 'Ajans üzerinden çalışmak',
    'w.uitzendkracht': 'geçici işçi (ajans üzerinden çalışan)',
    'w.intercedent': 'ajanstaki irtibat kişisi',
    'w.urenbriefje': 'çalışma saatleri formu',
    'w.opdracht': 'görevlendirme (bir şirketteki iş)',
    'w.verlengen': 'uzatmak',
    'w.uitbetalen': 'ödemek (parayı vermek)',
    's.agency.1': 'Geçici iş ajansı üzerinden çalışıyorum.',
    's.agency.2': 'Görevlendirmem uzatılacak mı?',
    's.agency.3': 'Görevlendirmem ne zaman bitiyor?',
    'c.agency.q': 'Saatlerini bildirdin mi?',
    'c.agency.a': 'Evet, dün uygulamadan bildirdim.', // nieuw, nalezen // nagelezen AI 15 dec
    'u.papers': 'Konut ve belgeler',
    'l.bsn': 'BSN’in ve belgelerin',
    'w.bsn': 'vatandaş hizmet numarası',
    'w.identiteitsbewijs': 'kimlik belgesi',
    'w.gemeente': 'belediye',
    'w.inschrijven': 'kaydolmak',
    'w.adres': 'adres',
    'w.zorgverzekering': 'sağlık sigortası',
    's.bsn.1': 'Belediyeye kaydoluyorum.',
    's.bsn.2': 'Adresim değişti.',
    's.bsn.3': 'DigiD ile giriş yapıyorum.',
    'c.bsn.q': 'Kimliğini görebilir miyim?',
    'c.bsn.a': 'Evet, işte pasaportum.',
    'l.housing': 'Konut',
    'w.kamer': 'oda',
    'w.huur': 'kira',
    'w.huurcontract': 'kira sözleşmesi',
    'w.borg': 'depozito',
    'w.huisbaas': 'ev sahibi',
    'w.inhouden': '(maaştan) kesmek',
    's.housing.1': 'Haftalık kira ne kadar?',
    's.housing.2': 'Depozitoyu geri alır mıyım?',
    's.housing.3': 'Ayrı bir kira sözleşmesi istiyorum.',
    'c.housing.q': 'Kirayı maaşından kesiyoruz.',
    'c.housing.a': 'O zaman bunu yazılı istiyorum.',
    'u.pay': 'Maaş',
    'l.payslip': 'Maaş bordron',
    'w.loon': 'ücret, maaş',
    'w.bruto': 'brüt (vergiden önce)',
    'w.netto': 'net (eline geçen)',
    'w.loonstrook': 'maaş bordrosu',
    'w.belasting': 'vergi',
    'w.uurloon': 'saatlik ücret',
    's.payslip.1': 'Saatlik ücretim ne kadar?',
    's.payslip.2': 'Maaş bordrom doğru değil.',
    's.payslip.3': 'Net, brütten az.',
    'c.payslip.q': 'Maaş bordronu aldın mı?',
    'c.payslip.a': 'Evet, ama bazı saatler eksik.',
    'l.extra': 'Ek para',
    'w.vakantiegeld': 'tatil parası (yılda bir ödenen yasal ek ücret)',
    'w.overuren': 'fazla mesai saatleri',
    'w.toeslag': 'ek ödeme',
    'w.minimumloon': 'asgari ücret',
    'w.bankrekening': 'banka hesabı',
    'w.betalen': 'ödemek',
    's.extra.1': 'Gece çalışması için ek ödeme alır mıyım?',
    's.extra.2': 'Fazla mesai saatleri ödeniyor mu?',
    's.extra.3': 'Maaşım banka hesabıma yatıyor.',
    'c.extra.q': 'Bugün iki saat daha kalabilir misin?',
    'c.extra.a': 'Evet, fazla mesaiyi not eder misin?',
    'u.house': 'İş yeri kuralları',
    'l.phone': 'İş yerinde telefonun',
    'w.telefoon': 'telefon',
    'w.appen': 'mesaj atmak (uygulamayla)',
    'w.kluisje': 'kilitli dolap',
    'w.uitzetten': 'kapatmak',
    'w.prive': 'özel, kişisel',
    'w.foto': 'fotoğraf',
    's.phone.1': 'Telefonum dolabımda.',
    's.phone.2': 'Telefonumu kapatıyorum.',
    's.phone.3': 'Burada fotoğraf çekebilir miyim?',
    'c.phone.q': 'Makinenin yanında telefon kullanma, tamam mı?', // nieuw, nalezen // nagelezen AI 15 dec
    'c.phone.a': 'Tamam, mesajları molada atarım.',
    'l.smoking': 'Sigara içmek',
    'w.roken': 'sigara içmek',
    'w.rookplek': 'sigara içme yeri',
    'w.verboden': 'yasak',
    'w.buiten': 'dışarıda',
    'w.esigaret': 'elektronik sigara (vape)',
    'w.brandbaar': 'kolay yanar (yanıcı)',
    's.smoking.1': 'Burada sigara içmek yasak.',
    's.smoking.2': 'Sigara içme yeri nerede?',
    's.smoking.3': 'Sadece molada dışarıda sigara içiyorum.',
    'c.smoking.q': 'Sigara içmeye geliyor musun?',
    'c.smoking.a': 'Hayır, henüz molam yok.',
    'l.clock': 'Kart basmak ve zamanında olmak',
    'w.inklokken': 'giriş kaydı yapmak (kart basmak)',
    'w.uitklokken': 'çıkış kaydı yapmak (kart basmak)',
    'w.pasje': '(personel) kartı',
    'w.prikklok': 'kart basma saati',
    'w.optijd': 'zamanında',
    'w.rooster': 'çalışma planı',
    's.clock.1': 'Saat altıda giriş kaydı yapıyorum.',
    's.clock.2': 'Kartımı unuttum.',
    's.clock.3': 'Çalışma planı nerede?',
    'c.clock.q': 'Benim yerime giriş kaydı yapar mısın?',
    'c.clock.a': 'Hayır, buna izin yok.',
    'l.hygiene': 'Alkol, uyuşturucu ve hijyen',
    'w.alcohol': 'alkol',
    'w.medicijn': 'ilaç',
    'w.handenwassen': 'el yıkamak',
    'w.werkkleding': 'iş kıyafeti',
    'w.haarnetje': 'bone (saç filesi)',
    'w.schoon': 'temiz',
    's.hygiene.1': 'İşten önce ellerini yıka.',
    's.hygiene.2': 'Alkol ve uyuşturucu yasak.',
    's.hygiene.3': 'İş kıyafetlerim temiz.',
    'c.hygiene.q': 'Boneni taktın mı?',
    'c.hygiene.a': 'Evet, yüzüğümü de çıkardım.',
    'u.social': 'İyi geçinmek',
    'l.smalltalk': 'Sohbet ve molalar',
    'w.weekend': 'hafta sonu',
    'w.koffie': 'kahve',
    'w.gezellig': 'keyifli, samimi',
    'w.weer': 'hava',
    'w.verjaardag': 'doğum günü',
    'w.gefeliciteerd': 'tebrikler',
    's.smalltalk.1': 'Hafta sonun nasıl geçti?',
    's.smalltalk.2': 'Yanınıza oturabilir miyim?',
    's.smalltalk.3': 'Bugün hava güzel.',
    'c.smalltalk.q': 'Bu hafta sonu ne yaptın?',
    'c.smalltalk.a': 'Arkadaşlarla futbol oynadım.',
    'l.mistakes': 'Geri bildirim ve hatalar',
    'w.fout': 'hata',
    'w.compliment': 'övgü, iltifat',
    'w.feedback': "geri bildirim (birinin işin hakkında söyledikleri)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitleggen': 'açıklamak',
    'w.leren': 'öğrenmek',
    'w.verbeteren': 'iyileştirmek, düzeltmek',
    's.mistakes.1': 'Pardon, bir hata yaptım.',
    's.mistakes.2': 'Açıklayabilir misin?',
    's.mistakes.3': 'Övgün için teşekkürler!',
    'c.mistakes.q': 'Çok iyi iş çıkardın!', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'c.mistakes.a': 'Teşekkürler, bunu duymak güzel.',
    'l.respect': 'Herkese saygı',
    'w.respect': 'saygı',
    'w.gelijk': 'eşit',
    'w.grens': 'sınır',
    'w.neezeggen': 'hayır demek',
    'w.pesten': 'zorbalık yapmak',
    'w.vertrouwenspersoon': 'güven danışmanı (sorunlarını gizlice anlatabileceğin kişi)',
    's.respect.1': 'Burada herkes eşittir.',
    's.respect.2': 'Bunu doğru bulmuyorum.',
    's.respect.3': 'Dur, sınırım bu.',
    'c.respect.q': 'Ne oldu? Üzgün görünüyorsun.',
    'c.respect.a': 'Bir iş arkadaşım bana zorbalık yapıyor.',
    'u.rights': 'Kurallar ve haklar',
    'l.health': 'Güvenli ve sağlıklı çalışmak',
    'w.arbowet': 'iş sağlığı ve güvenliği yasası',
    'w.veilig': 'güvenli',
    'w.werktijden': 'çalışma saatleri',
    'w.rust': 'dinlenme',
    'w.beschermingsmiddelen': 'koruyucu ekipman',
    'w.arbeidsinspectie': 'Çalışma Müfettişliği',
    's.health.1': 'Mola hakkım var.',
    's.health.2': 'İş güvenli olmalı.',
    's.health.3': 'Bunu Çalışma Müfettişliğine bildiriyorum.',
    'c.health.q': 'Şimdi mola vermen lazım.',
    'c.health.a': 'Tamam, biraz oturayım.',
    'l.rights': 'Hakların',
    'w.recht': 'hak',
    'w.discriminatie': 'ayrımcılık',
    'w.vakbond': 'sendika',
    'w.juridischloket': 'ücretsiz hukuki yardım masası',
    'w.klacht': 'şikâyet',
    'w.ontslag': 'işten çıkarılma',
    's.rights.1': 'Şikâyette bulunmak istiyorum.',
    's.rights.2': 'Sendika üyesiyim.',
    's.rights.3': 'Bu ayrımcılık.',
    'c.rights.q': 'İşten çıkarılman için buraya imza at.',
    'c.rights.a': 'Hayır, henüz imzalamıyorum.',
    'l.mustmay': 'Zorunda mısın, yoksa seçebilir misin?',
    'w.moeten': 'zorunda olmak, -meli',
    'w.niethoeven': 'zorunda olmamak',
    'w.nodig': 'gerekli',
    'w.vrijwillig': 'gönüllü, isteğe bağlı',
    'w.keuze': 'seçim',
    'w.regel': 'kural',
    's.mustmay.1': 'Bunu imzalamak zorunda mıyım?',
    's.mustmay.2': 'Hayır, imzalamak zorunda değilsin.',
    's.mustmay.3': 'Kural bu: kask zorunludur.',
    'c.mustmay.q': 'Cumartesi fazla mesai yapmak zorunda mıyım?',
    'c.mustmay.a': 'Hayır, gerekli değil. Gönüllüdür.',
    'u.leave': "İzin", // nieuw, nalezen // nagelezen AI 22 nov
    'l.leave': 'İzin günleri',
    'w.vakantiedagen': 'izin günleri (tatil)',
    'w.verlof': 'izin',
    'w.aanvragen': 'istemek, başvurmak',
    'w.feestdag': 'resmî tatil',
    'w.vrij': 'izinli, çalışmıyor',
    'w.calamiteitenverlof': 'acil durum izni',
    's.leave.1': 'İzin istiyorum.',
    's.leave.2': 'Resmî tatilde izinli miyim?',
    's.leave.3': 'Evde acil bir durum var.',
    'c.leave.q': 'Ne zaman tatile gitmek istiyorsun?',
    'c.leave.a': 'Temmuzda üç hafta tatile gitmek istiyorum.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.illness': 'Evde hasta',
    'w.ziekmelden': 'hastalık bildirmek',
    'w.betermelden': 'iyileştiğini bildirmek',
    'w.bedrijfsarts': 'işyeri hekimi',
    'w.ziekte': 'hastalık',
    'w.doorbetalen': 'ödemeye devam etmek',
    'w.wachtdag': 'bekleme günü (ücretsiz)',
    's.illness.1': 'Hasta olduğumu bildiriyorum.',
    's.illness.2': 'İşyeri hekimiyle randevum var.',
    's.illness.3': 'Yarın işe geri geliyorum.',
    'c.illness.q': 'Tam olarak neyin var?',
    'c.illness.a': 'Bunu işyeri hekimiyle konuşacağım.',
    'u.exploit': 'Haklarını bil: sömürü',
    'l.warning': 'Uyarı işaretleri',
    'w.uitbuiting': 'sömürü',
    'w.paspoort': 'pasaport',
    'w.schuld': 'borç',
    'w.dreigen': 'tehdit etmek',
    'w.onderbetaald': 'çok az ücret alan',
    'w.afpakken': 'elinden almak',
    's.warning.1': 'Pasaportum patronumda.',
    's.warning.2': 'Maaş bordrosu almıyorum.',
    's.warning.3': 'Bir borcu geri ödemem gerekiyor.',
    'c.warning.q': 'Pasaportunu bana ver.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.warning.a': 'Hayır, sadece bir kopyasını alabilirsiniz.',
    'l.gethelp': 'Yardım almak',
    'w.politie': 'polis',
    'w.anoniem': 'adını vermeden (anonim)',
    'w.melden': 'bildirmek',
    'w.hulp': 'yardım',
    'w.gevaar': 'tehlike',
    'w.bang': 'korkmuş',
    's.gethelp.1': 'Bir şey bildirmek istiyorum.',
    's.gethelp.2': 'Bunu adımı vermeden yapabilir miyim?',
    's.gethelp.3': 'Patronumdan korkuyorum.',
    'c.gethelp.q': 'Sana nasıl yardım edebilirim?',
    'c.gethelp.a': 'İş yerinde bana kötü davranılıyor.',
    'u.contact': 'İş yerini aramak ve mesaj atmak',
    'l.callin': 'Telefonla haber vermek',
    'w.telefoontje': 'telefon görüşmesi',
    'w.terugbellen': 'geri aramak',
    'w.bereikbaar': 'ulaşılabilir (telefonla)',
    'w.reden': 'sebep',
    'w.overmorgen': 'öbür gün',
    'w.inspreken': 'sesli mesaj bırakmak',
    's.callin.1': 'Merhaba, ben Bram.',
    's.callin.2': 'Sanırım öbür gün geri gelirim.',
    's.callin.3': 'Beni geri arayabilir misiniz?',
    'c.callin.q': 'Ne zaman geri geleceksin?',
    'c.callin.a': 'Sanırım pazartesi.',
    'l.texting': 'Mesajlar ve vardiya uygulaması',
    'w.bericht': 'mesaj',
    'w.app': 'uygulama',
    'w.reageren': 'cevap vermek',
    'w.ruilen': 'değiş tokuş etmek',
    'w.kijken': 'bakmak, kontrol etmek',
    'w.groet': 'selam (mesajın sonunda)',
    's.texting.1': 'On dakika geç kalacağım.',
    's.texting.2': 'Benimle vardiya değiştirmek isteyen var mı?',
    's.texting.3': 'Uygulamaya her gün bakıyorum.',
    'c.texting.q': 'Cumartesi fazladan bir vardiya yapabilir misin?',
    'c.texting.a': 'Evet, uygulamadan hemen cevap veririm.',
    'u.grow': 'Diplomalar ve ilerlemek',
    'l.certs': 'Sertifikalar',
    'w.certificaat': 'sertifika',
    'w.cursus': 'kurs',
    'w.examen': 'sınav',
    'w.slagen': '(sınavı) geçmek',
    'w.heftruckcertificaat': 'forklift sertifikası',
    'w.halen': '(sertifika) almak',
    's.certs.1': 'VCA güvenlik sertifikam var.',
    's.certs.2': 'Bir kursa gitmek istiyorum.',
    's.certs.3': 'Kursun parasını işveren mi ödüyor?',
    'c.certs.q': 'Forklift sertifikan var mı?',
    'c.certs.a': 'Hayır, ama almak isterim.',
    'l.diploma': 'Diploman ve eğitimin',
    'w.diploma': 'diploma',
    'w.waarderen': '(diplomayı) değerlendirtmek',
    'w.training': 'eğitim',
    'w.verplicht': 'zorunlu',
    'w.werktijd': 'çalışma süresi',
    'w.verderkomen': 'ilerlemek',
    's.diploma.1': 'Kendi ülkemden bir diplomam var.',
    's.diploma.2': 'Bu eğitim zorunlu mu?',
    's.diploma.3': 'İşimde ilerlemek istiyorum.',
    'c.diploma.q': 'Bir eğitim almak ister misin?',
    'c.diploma.a': 'Evet, lütfen! Parasını kim ödüyor?',
    'u.health': 'Sağlık',
    'l.doctor': 'Doktor mu, 112 mi?',
    'w.huisarts': 'aile hekimi',
    'w.huisartsenpost': 'akşam, gece ve hafta sonu için nöbetçi aile hekimi',
    'w.apotheek': 'eczane',
    'w.recept': 'reçete',
    'w.spoed': 'acil',
    'w.ambulance': 'ambulans',
    's.doctor.1': 'Aile hekiminden randevu istiyorum.',
    's.doctor.2': 'Eczane nerede?',
    's.doctor.3': 'Acil.',
    'c.doctor.q': 'Nöbetçi aile hekimi, size nasıl yardım edebilirim?',
    'c.doctor.a': 'Oğlumun ateşi yüksek.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'l.insurance': 'Sağlık sigortası',
    'w.premie': 'prim (aylık ödeme)',
    'w.eigenrisico': 'kendi payın (önce senin ödediğin masraflar)',
    'w.zorgtoeslag': 'sağlık yardımı (devletten)',
    'w.verzekeraar': 'sigorta şirketi',
    'w.permaand': 'aylık',
    'w.vergoeden': '(masrafları) karşılamak',
    's.insurance.1': 'Her ay prim ödüyorum.',
    's.insurance.2': 'Bu karşılanıyor mu?',
    's.insurance.3': 'Sağlık yardımına başvuruyorum.',
    'c.insurance.q': 'Hangi sigorta şirketindesin?',
    'c.insurance.a': 'Sağlık sigortası kartımda yazıyor.',
    'u.money': 'Para ve mektuplar',
    'l.letters': 'Resmî mektuplar',
    'w.brief': 'mektup',
    'w.post': 'posta',
    'w.belastingdienst': 'Vergi Dairesi',
    'w.aangifte': 'vergi beyannamesi',
    'w.inkomen': 'gelir',
    'w.terugbetalen': 'geri ödemek',
    's.letters.1': 'Bu mektubu anlamıyorum.',
    's.letters.2': 'Bu mektupta bana yardım eder misin?',
    's.letters.3': 'Gelirim değişti.',
    'c.letters.q': 'Vergi beyannameni verdin mi?',
    'c.letters.a': 'Hayır, 1 Mayıs’tan önce vereceğim.',
    'l.scams': 'Dolandırıcılığa dikkat',
    'w.pincode': 'PIN kodu',
    'w.link': 'bağlantı (link)',
    'w.oplichter': 'dolandırıcı',
    'w.sms': 'kısa mesaj (SMS)',
    'w.controleren': 'kontrol etmek',
    'w.nep': 'sahte',
    's.scams.1': 'PIN kodumu asla vermem.',
    's.scams.2': 'Bağlantıya tıklamıyorum.',
    's.scams.3': 'Bu mesaj sahte.',
    'c.scams.q': 'Burası banka. PIN kodunuz ne?',
    'c.scams.a': 'Vermiyorum. Telefonu kapatıyorum.',
    'u.travel': 'İşe gitmek',
    'l.bike': 'Bisikletle',
    'w.fiets': 'bisiklet',
    'w.fietspad': 'bisiklet yolu',
    'w.licht': 'lamba, ışık',
    'w.slot': 'kilit',
    'w.stoplicht': 'trafik ışığı',
    'w.bel': 'zil',
    's.bike.1': 'İşe bisikletle gidiyorum.',
    's.bike.2': 'Lambanı yak!',
    's.bike.3': 'Bisikletini kilitle.',
    'c.bike.q': 'İşe nasıl gidiyorsun?',
    'c.bike.a': 'Bisikletle geliyorum. Yirmi dakika sürüyorum.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.transit': 'Toplu taşıma ve yol masrafları',
    'w.bus': 'otobüs',
    'w.trein': 'tren',
    'w.inchecken': 'giriş yapmak (kart okutmak)',
    'w.uitchecken': 'çıkış yapmak (kart okutmak)',
    'w.bankpas': 'banka kartı',
    'w.reiskosten': 'yol parası',
    's.transit.1': 'Banka kartımı okutuyorum.', // nieuw, nalezen (4 nov 2026) // nagelezen AI 28 nov
    's.transit.2': 'İnerken kartını okutmayı unutma.', // nieuw, nalezen (4 nov 2026) // nagelezen AI 28 nov
    's.transit.3': 'Otobüs durağı nerede?',
    'c.transit.q': 'Trenle mi geliyorsun?',
    'c.transit.a': 'Hayır, otobüsle. Kapının önünde duruyor.',
    'u.lost': 'İşini kaybetmek',
    'l.ww': 'İşsizlik maaşı',
    'w.uitkering': 'ödenek (devletten gelen para)',
    'w.ww': 'işsizlik maaşı',
    'w.werkloos': 'işsiz',
    'w.uwv': 'UWV (iş ve sosyal yardım kurumu)',
    'w.ontslagnemen': 'işten ayrılmak (istifa etmek)',
    'w.werkzoekende': 'iş arayan',
    's.ww.1': 'UWV’ye işsizlik maaşı için başvuruyorum.',
    's.ww.2': 'İşsizim.',
    's.ww.3': 'Sözleşmem bitiyor.',
    'c.ww.q': 'Sözleşmen bittiğine göre şimdi ne yapacaksın?',
    'c.ww.a': 'Hemen işsizlik maaşına başvuracağım.',
    'l.newjob': 'Yeni iş aramak',
    'w.baan': 'iş',
    'w.zoeken': 'aramak',
    'w.bewaren': 'saklamak',
    'w.bijwerken': 'güncellemek',
    'w.gratis': 'ücretsiz',
    'w.nooit': 'asla, hiçbir zaman',
    's.newjob.1': 'Yeni bir iş arıyorum.',
    's.newjob.2': 'Maaş bordrolarımı saklıyorum.',
    's.newjob.3': 'İş aramak ücretsizdir.',
    'c.newjob.q': 'İş olunca seni arayabilir miyiz?',
    'c.newjob.a': 'Evet, lütfen. İşte numaram.',
    'u.build': 'İnşaat alanında',
    'l.tools': 'Aletler ve malzemeler',
    'w.steiger': 'iskele',
    'w.ladder': 'el merdiveni',
    'w.boor': 'matkap',
    'w.hamer': 'çekiç',
    'w.beton': 'beton',
    'w.kraan': 'vinç',
    's.tools.1': 'Çekici bir saniye bana ver.',
    's.tools.2': 'Merdiven iskeleye dayalı.',
    's.tools.3': 'Beton hâlâ ıslak.',
    'c.tools.q': 'Matkap nerede?',
    'c.tools.a': 'Matkap kamyonette, arkada.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.site': 'Şantiyede güvenlik',
    'w.valbeveiliging': 'düşme koruması (emniyet kemeri)',
    'w.last': 'yük',
    'w.gat': 'delik',
    'w.vallen': 'düşmek',
    'w.risico': 'risk',
    'w.weigeren': 'reddetmek',
    's.site.1': 'Dikkat, başının üstünde yük var!',
    's.site.2': 'Düşme korumanı tak.',
    's.site.3': 'İşe başlamadan önce risk kontrolü (LMRA) yapıyorum.',
    'c.site.q': 'Bir saniye çatıda yardım edebilir misin?',
    'c.site.a': 'Evet, ama önce düşme korumamı takıyorum.', // nieuw, nalezen // nagelezen AI 15 dec
    'u.factory': 'Fabrikada',
    'l.line': 'Bant ve makineler',
    'w.lopendeband': 'yürüyen bant, üretim hattı',
    'w.machine': 'makine',
    'w.storing': 'arıza',
    'w.noodstop': 'acil durdurma düğmesi',
    'w.inpakken': 'paketlemek',
    'w.productie': 'üretim',
    's.line.1': 'Bant durdu.',
    's.line.2': 'Bir arıza var.',
    's.line.3': 'Ürünleri paketliyorum.',
    'c.line.q': 'Bantta işler nasıl?',
    'c.line.a': 'İyi, ama makine çok yavaş.',
    'l.quality': 'Kalite',
    'w.kwaliteit': 'kalite',
    'w.product': 'ürün',
    'w.afkeuren': 'reddetmek (kusurlu diye ayırmak)',
    'w.beschadigd': 'hasarlı',
    'w.etiket': 'etiket',
    'w.lijst': 'liste',
    's.quality.1': 'Bu ürün hasarlı.',
    's.quality.2': 'Etiket doğru değil.',
    's.quality.3': 'Bunu reddetmem mi gerekiyor?',
    'c.quality.q': 'Bu neden kenara konmuş?',
    'c.quality.a': 'Etiket eğri.',
    'u.care': 'Bakım işinde',
    'l.client': 'Danışan ve günlük bakım',
    'w.client': 'bakımını yaptığın kişi', // nieuw, nalezen (4 nov 2026) // nagelezen AI 28 nov
    'w.wassen': 'yıkamak',
    'w.aankleden': 'giyinmek, birini giydirmek',
    'w.eten': 'yemek',
    'w.rolstoel': 'tekerlekli sandalye',
    'w.verpleegkundige': 'hemşire',
    's.client.1': 'İyi uyudunuz mu?',
    's.client.2': 'Giyinmenize yardım edeceğim.',
    's.client.3': 'Biraz daha yemek ister misiniz?',
    'c.client.q': 'Montumu giymeme yardım edebilir misiniz?',
    'c.client.a': 'Tabii, size yardım edeyim.',
    'l.privacy': 'Bakımda gizlilik ve güvenlik',
    'w.privacy': 'gizlilik',
    'w.hygiene': 'hijyen',
    'w.doorgeven': '(bilgiyi) iletmek',
    'w.geheim': 'gizli',
    'w.toestemming': 'izin',
    'w.gevallen': 'düşmüş',
    's.privacy.1': 'Hanımefendi düştü.',
    's.privacy.2': 'Bunu hemşireye ileteceğim.',
    's.privacy.3': 'Evde danışanlardan bahsetmem.',
    'c.privacy.q': 'Bay Jansen’e haplarını verebilir misin?',
    'c.privacy.a': 'Hayır, buna iznim yok. Hemşireyi çağırırım.',
    'u.horeca': 'Otel ve restoranda',
    'l.kitchen': 'Mutfakta',
    'w.keuken': 'mutfak',
    'w.snijden': 'kesmek',
    'w.pan': 'tava',
    'w.koelcel': 'soğuk oda',
    'w.allergie': 'alerji',
    'w.datum': 'tarih',
    's.kitchen.1': 'Eti soğuk odaya koy.',
    's.kitchen.2': 'Soğanları küçük doğra.',
    's.kitchen.3': 'Bunun içinde kuruyemiş var mı?',
    'c.kitchen.q': 'Bir misafirin kuruyemiş alerjisi var.',
    'c.kitchen.a': 'Şefe soracağım.',
    'l.service': 'Misafirlere servis',
    'w.gast': 'misafir',
    'w.bestelling': 'sipariş',
    'w.rekening': 'hesap',
    'w.menu': 'menü',
    'w.afruimen': '(masayı) toplamak',
    'w.fooi': 'bahşiş',
    's.service.1': 'Ne içmek istersiniz?',
    's.service.2': 'Siparişinizi alabilir miyim?',
    's.service.3': 'Masayı topluyorum.',
    'c.service.q': 'Hesabı alabilir miyiz?',
    'c.service.a': 'Tabii, geliyorum.',
    'u.clean': 'Temizlik',
    'l.cleaning': 'Temizlik malzemeleri',
    'w.dweil': 'paspas (yer silmek için)',
    'w.emmer': 'kova',
    'w.schoonmaakmiddel': 'temizlik ürünü',
    'w.stofzuiger': 'elektrikli süpürge',
    'w.stoffen': 'toz almak',
    'w.prullenbak': 'çöp kutusu',
    's.cleaning.1': 'Kova nerede?',
    's.cleaning.2': 'Koridoru süpüreceğim.',
    's.cleaning.3': 'Çöp kutusunu boşalt.',
    'c.cleaning.q': 'Tuvaletleri bitirdin mi?',
    'c.cleaning.a': 'Neredeyse. İki tane daha yapmam lazım.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.cleansafe': 'Güvenli temizlik',
    'w.glad': 'kaygan',
    'w.bordje': 'uyarı levhası',
    'w.mengen': 'karıştırmak',
    'w.damp': 'buhar, zehirli duman',
    'w.luchten': 'havalandırmak',
    'w.spoelen': 'durulamak',
    's.cleansafe.1': 'Dikkat, kaygan!',
    's.cleansafe.2': 'Uyarı levhasını koy.',
    's.cleansafe.3': 'Temizlik ürünlerini asla karıştırma.',
    'c.cleansafe.q': 'Buradan geçebilir miyim?',
    'c.cleansafe.a': 'Dikkat, zemin hâlâ kaygan.',
    'c.cv': 'Kısa bir CV', // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.b': 'Burada CV kısadır: 1 veya 2 sayfa. İletişim bilgilerini, iş deneyimini, eğitimini, dillerini ve becerilerini yaz. Fotoğraf gerekmez. Dinini, yaşını veya medeni durumunu yazmak zorunda değilsin. Neler yapabildiğin konusunda dürüst ol. Hollandacanı birine kontrol ettir.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.p': 'CV’mi okur musun? Hollandacam doğru mu?',
    'c.cv.s': 'Kendi ülkende 3 yıl bir fabrikada çalıştın ama diploman yok. CV’ne ne yazarsın?',
    'c.cv.o1': 'İşi ve orada ne yaptığını dürüstçe yazarsın.',
    'c.cv.o2': 'Diploman olmadığı için hiçbir şey yazmazsın.',
    'c.cv.o3': 'Daha iyi görünmek için diploman olduğunu yazarsın.',
    'c.cv.w': 'İş deneyimi önemlidir, yurt dışındaki de. Dürüst olmak önemlidir: işverenler bunu kontrol edebilir.',
    'c.interview': 'İş görüşmesi',
    'c.interview.b': 'Zamanında gel: 5-10 dakika erken. Kibarca selam ver ve kişinin yüzüne bak. Neler yapabildiğini kısaca anlat. Senin de soru sorman normal ve olumludur, örneğin çalışma saatleri, iş veya eğitim hakkında. Sonunda ne zaman haber alacağını sorabilirsin. Hâlâ Hollandaca öğrendiğini söylemek sorun değil. İşveren sana dinini, hamilelik durumunu veya sağlığını soramaz. Cevap vermek zorunda değilsin: kibarca cevap vermemeyi tercih ettiğini söyleyebilirsin. Sağlığın nedeniyle bu işin bir kısmını yapamıyor musun? O zaman bunu söylemen gerekir.', // nieuw, nalezen
    'c.interview.p': 'Ben de bir şey sorabilir miyim? İş haftada kaç saat?',
    'c.interview.s': 'Görüşmenin sonunda işveren soruyor: “Heb je nog vragen?” Ne yaparsın?',
    'c.interview.o1': 'Çalışma saatleri veya eğitim hakkında bir soru sorarsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.interview.o2': 'Soru sormak kibar olmadığı için hayır dersin.',
    'c.interview.o3': 'İyi çalıştığını göstermek için kendinden daha çok bahsedersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.interview.w': 'Sorular işle ilgilendiğini gösterir. Burada işverenler genelde soru bekler.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.findwork': 'Sözleşmeni yazılı al',
    'c.findwork.b': 'Her zaman yazılı bir sözleşme ve kendin için bir kopya iste. İmzalamadan önce oku veya güvendiğin birinden yardım iste. Google Translate kamerasıyla onu kendi dilinde okuyabilirsin. Önce BSN numaranı kapat. Uygulama hata yapar, bu yüzden bir kişiden de açıklamasını iste. Geçici iş ajansı (uitzendbureau) sana iş bulmak için senden para isteyemez. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.findwork.p': 'Sözleşmeyi önce okuyabilir miyim?',
    'c.findwork.s': 'Yeni bir işveren diyor ki: “Hemen buraya imza at. Sonra okursun.” Ne yaparsın?',
    'c.findwork.o1': 'Okumak için zaman veya bir kopya istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.findwork.o2': 'İşi kaybetmemek için hemen imzalarsın.',
    'c.findwork.o3': 'İmzalar, sonra bir kopya istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.findwork.w': 'Sözleşmen ne kazandığını ve hakların neler olduğunu söyler. İyi bir işveren sana okuman için zaman verir. Anlamadığın her şeyi sorabilirsin.',
    'c.contract': 'Deneme süresi ve çağrı üzerine çalışma',
    'c.contract.b': 'Deneme süresi (proeftijd) yazılı olmalıdır. 6 ay veya daha kısa bir sözleşmede deneme süresine izin yoktur. Daha uzun ama 2 yıldan kısa bir sözleşmede en fazla 1 aydır. 2 yıl veya daha uzun ya da süresiz bir sözleşmede en fazla 2 aydır. Çağrı üzerine mi çalışıyorsun (oproepkracht)? İşveren seni genelde en az 4 gün önceden çağırmalı. Daha geç çağırırsa gelmek zorunda değilsin. Bir cao bu 4 günü kısaltabilir, ama 1 günden kısa olamaz. İşini bundan daha geç iptal ederlerse yine de ücretini alırsın. Seni 3 saatten az bir iş için çağırırlarsa genelde 3 saatlik ücret alırsın. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.', // nalezen: feit gelijk getrokken // nagelezen AI 22 nov
    'c.contract.p': 'Deneme süresi sözleşmemde var mı?',
    'c.contract.s': 'Sözleşmen 3 aylık. İçinde şöyle yazıyor: “Proeftijd: 1 maand”. Ne yaparsın?',
    'c.contract.o1': 'Bunu sorarsın: bu deneme süresi geçerli değil.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.contract.o2': 'Hiçbir şey yapmazsın. Her sözleşmede deneme süresi vardır.',
    'c.contract.o3': 'İmzalarsın ve hiç sormazsın, çünkü patron en iyisini bilir.',
    'c.contract.w': '6 ay veya daha kısa bir sözleşmedeki deneme süresi geçerli değildir. Sakince sormak normaldir. Cevap net değilse sendikadan veya Juridisch Loket’ten tavsiye al.',
    'c.agency': 'İşverenin ajanstır',
    'c.agency.b': 'Geçici iş ajansı (uitzendbureau) üzerinden çalışıyorsan, işverenin ajanstır, çalıştığın şirket değil. Sözleşmen ve maaşın ajanstan gelir ve geçici işçiler için bir cao (uitzend-cao) vardır. Aynı işi yapan şirket çalışanlarıyla aynı ücreti alma hakkın var. Diğer çalışma koşulların da genel olarak en az onlarınki kadar iyi olmalıdır. Ayrıca tatil parası (vakantiegeld) alırsın ve izin günleri biriktirirsin. Çalıştığın saatlerin kendi listesini tut ve bunları maaş bordronda kontrol et. 2027’den itibaren her geçici iş ajansı izin (toelating) için başvurmak zorundadır. 2028’den itibaren bir şirket yalnızca bu izne sahip bir ajansla çalışabilir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.', // 2027-zin: nieuw, nalezen // zin over gelijkwaardige afspraken (31 dec 2026): nieuw, nalezen
    'c.agency.x': 'Başka bir ülkedeki işveren seni bir süreliğine buraya mı gönderdi? O zaman görevlendirilmiş (gedetacheerd) çalışıyorsun. İşverenden A1 belgesini iste: nerede sigortalı olduğunu gösterir. Burada yine de en az Hollanda asgari ücretini alırsın.', // nieuw, nalezen (uit een ander land, 10 nov 2026) // nagelezen AI 22 nov
    'c.agency.p': 'Maaş bordromda saatler eksik.',
    'c.agency.s': 'Maaş bordronda 32 saat yazıyor, ama sen 38 saat çalıştın. Ne yaparsın?',
    'c.agency.o1': 'Kendi saat listeni ajansa gösterir ve düzeltmesini istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.agency.o2': 'Sadece 6 saat olduğu için hiçbir şey söylemezsin.',
    'c.agency.o3': 'Çalıştığın şirketteki patrondan bu 6 saati ödemesini istersin.',
    'c.agency.w': 'Sana ajans ödeme yapıyor, bu yüzden hatayı ajans düzeltmeli. Tarih ve saatlerin olduğu kendi listen yardımcı olur. Bunu sormak senin hakkın.',
    'c.bsn': 'BSN’ini güvende tut',
    'c.bsn.b': 'Belediyeye (gemeente) kaydolduğunda bir BSN (burgerservicenummer) alırsın. Burada sadece kısa bir süre mi kalıyorsun? O zaman bir RNI masasına kaydolursun. BSN’in çalışmak, vergi, sağlık sigortası ve banka hesabı için gerekir. İşverenin kimliğine ve BSN’ine ihtiyaç duyar. BSN’ini veya kimliğinin kopyasını herkese verme. Önce neden ihtiyaç duyduklarını sor. Taşınıyor musun? Yeni adresini 5 gün içinde gemeente’ye kaydettir. DigiD, devlet sitelerine giriş bilgindir: onu asla başkasına verme. Burada yaşıyor veya çalışıyor musun? O zaman genelde Hollanda sağlık sigortası (zorgverzekering) yaptırman gerekir. Bunu çabuk hallet. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.bsn.p': 'BSN’ime neden ihtiyacınız var?',
    'c.bsn.s': 'Tanımadığın biri sana WhatsApp’tan iş teklif ediyor. Pasaport fotoğrafını ve DigiD giriş bilgilerini istiyor. Ne yaparsın?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.o1': 'DigiD giriş bilgilerini asla vermezsin. Kim olduğunu kontrol edersin.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.o2': 'İşi almak için her şeyi hemen gönderirsin.',
    'c.bsn.o3': 'Sadece pasaport fotoğrafını gönderirsin.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.bsn.w': 'DigiD’in veya kimliğinin kopyasıyla başkaları senin adını kullanabilir, örneğin kredi veya sosyal yardım almak için. Gerçek bir işverenin kimliğine ve BSN’ine ihtiyacı vardır, ama DigiD giriş bilgilerine asla.',
    'c.housing': 'İşverenden konut',
    'c.housing.b': 'Konutunu işverenin veya ajansın mı ayarlıyor? O zaman kira sözleşmesi iş sözleşmenden ayrı olmalıdır. Yazılı bir kira sözleşmesi ve ne ödediğine dair bir belge iste. Kira maaşından ancak yazılı olarak kabul ettiysen ve yasal sınırlar içinde kesilebilir: bunu maaş bordronda kontrol et. Depozito (borg) en fazla 2 aylık temel kiradır. Ayrıldığında, gerçek hasar düşüldükten sonra geri alırsın. Adresine gemeente’de kaydol. Güvensiz konut, tehdit veya haksız masraflar mı var? Bunu gemeente’ye (meldpunt) bildir ve Juridisch Loket’ten veya bir konut danışma hizmetinden ücretsiz tavsiye al. Kira fiyatı veya hizmet giderleriyle ilgili bir sorun için Huurcommissie vardır. İşin mi bitiyor? Evden ayrılmadan önce tavsiye al. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.',
    'c.housing.p': 'Ödediğime dair bir belge alabilir miyim?',
    'c.housing.s': 'İşin bitiyor. Ajans diyor ki: “Yarın evden çıkmalısın.” Ne yaparsın?',
    'c.housing.o1': 'Önce Juridisch Loket’ten tavsiye alırsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.housing.o2': 'Hemen çıkar ve depozitonu unutursun.',
    'c.housing.o3': 'Kalırsın ve ajansa artık cevap vermezsin.',
    'c.housing.w': 'Kira sözleşmenin işinden ayrı, kendi kuralları vardır. Ücretsiz tavsiye haklarını bilmene yardım eder, örneğin ne zaman çıkman gerektiği ve depozito hakkında.',
    'c.payslip': 'Maaş bordronu kontrol et',
    'c.payslip.b': 'Bruto, vergiden önceki maaşındır. Netto, banka hesabına yatan paradır: bruto eksi vergi ve primler (loonheffing). İşveren sana bir maaş bordrosu (loonstrook) vermek zorundadır. Her bordroda saatleri ve ücreti kontrol et, çalıştığın saatleri de not et. İki işin mi var? Vergi indirimini (loonheffingskorting) sadece bir işverende kullan. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.payslip.p': 'Daha fazla saat çalıştım. Kontrol edebilir misin?',
    'c.payslip.s': 'Maaş bordronda çalıştığından daha az saat görünüyor. Ne yaparsın?',
    'c.payslip.o1': 'Notlarını gösterir ve amirinden kontrol etmesini istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.payslip.o2': 'Sorun istemediğin için hiçbir şey söylemezsin.',
    'c.payslip.o3': 'Bir ay beklersin: bir sonraki bordroda düzelir.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.payslip.w': 'Maaş bordrosunda hatalar olur. Bunu sormak normaldir ve senin hakkındır. Tarih ve saatlerle ilgili kendi notların çok yardımcı olur.',
    'c.extra': 'Tatil parası ve asgari ücret',
    'c.extra.b': 'Tatil parası (vakantiegeld) alırsın: brüt maaşının en az %8’i. Çoğu işveren bunu yılda bir kez, mayıs veya haziranda öder. Maaşın asla yasal asgari ücretten (minimumloon) düşük olamaz; 21 yaşından küçükler için asgari ücret daha düşüktür. Miktar her yıl ocak ve temmuz aylarında değişir: rijksoverheid.nl sitesinden kontrol et. Bir cao çoğu zaman fazla mesai veya gece çalışması için ek ücret verir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.', // nieuw, nalezen
    'c.extra.p': 'Tatil paramı ne zaman alırım?',
    'c.extra.s': 'Bir iş arkadaşın diyor ki: “Mayısta patrondan ekstra para alırsın.” Bu nedir?',
    'c.extra.o1': 'Tatil parası: brüt maaşının en az %8’i.',
    'c.extra.o2': 'Sadece en iyi çalışanlara verilen bir hediye.',
    'c.extra.o3': '13. maaş: herkese bir aylık ek maaş.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.extra.w': 'Tatil parası senin hakkındır, hediye değil. Çalıştığın her saatle birikir. İşinden daha erken ayrılırsan son maaşınla birlikte alırsın.',
    'c.phone': 'İş yerinde telefonun',
    'c.phone.b': 'Birçok iş yerinde çalışırken telefona izin verilmez, özellikle makinelerin ve forkliftlerin yanında veya gıda üretiminde. Bu güvensiz veya hijyene aykırı olabilir. Telefonunu molada kullan. Ailenden acil bir arama mı bekliyorsun? Önce amirine söyle. İzin almadan iş yerinde fotoğraf veya video çekme: iş arkadaşlarının gizliliğini ve şirket sırlarını düşün. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.phone.p': 'Çocuğum hasta. Telefonum açık kalabilir mi?',
    'c.phone.s': 'Annen hastanede ve bugün arayabilir. Çalışma alanında telefona izin yok. Ne yaparsın?',
    'c.phone.o1': 'Amirine söyler ve sana nasıl ulaşılabileceğini sorarsın.',
    'c.phone.o2': 'Telefonu cebinde tutar ve makinenin başında gizlice cevap verirsin.',
    'c.phone.o3': 'Kimseye nedenini söylemeden evde kalırsın.',
    'c.phone.w': 'Amirler ailedeki acil durumları genelde anlar. Bildiklerinde güvenli bir çözüm bulabilirler, örneğin telefonuna bakman için belirli bir saat.',
    'c.smoking': 'Sigara sadece dışarıda',
    'c.smoking.b': 'Hollanda’da iş yerinin içinde sigara içmek yasayla yasaktır. Bu elektronik sigaralar (vape) için de geçerlidir. 2022’den beri şirketlerin içinde sigara odalarına da izin yoktur. Sadece dışarıda, işverenin izin verdiği yerde ve genelde sadece molanda sigara iç. Ekstra sigara molaları bir hak değildir: bunları amirinle konuşup kararlaştır. Yakıt veya depodaki kutular gibi kolay yanan şeylerin yanında asla sigara içme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.smoking.p': 'Molamda dışarıda sigara içebilir miyim?',
    'c.smoking.s': 'Hava soğuk ve yağmurlu. Bir iş arkadaşın diyor ki: “Depo odasında iç gitsin, kimse görmez.” Ne yaparsın?',
    'c.smoking.o1': 'Hayır der ve molanda dışarıda içersin.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.smoking.o2': 'Bu seferlik depo odasında hızlıca içersin.',
    'c.smoking.o3': 'Onun yerine içeride vape kullanırsın, çünkü buna izin var.',
    'c.smoking.w': 'İçeride sigara içmek yasaya aykırıdır ve yangın çıkarabilir. İçeride vape de yasaktır. Kurala uymak herkesi güvende tutar.',
    'c.clock': 'Kartını kendin bas',
    'c.clock.b': 'Giriş ve çıkış kaydını kendin yap, işe gerçekten başladığın ve bıraktığın anda. Asla bir iş arkadaşın için giriş veya çıkış kaydı yapma ve kartını asla başkasına kullandırma. Bu sahtekârlık sayılır ve işten çıkarılmana yol açabilir. Geç mi kalacaksın? Vardiyan başlamadan önce ara. Kayıtlı saatlerinin maaş bordronla uyuştuğunu kontrol et. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.clock.p': 'Çıkış kaydı yapmayı unuttum. Düzeltebilir misin?',
    'c.clock.s': 'Bir iş arkadaşın sana kartını veriyor: “Benim yerime giriş kaydı yap, 20 dakika geç kalacağım.” Ne yaparsın?',
    'c.clock.o1': 'Hayır der ve amiri aramasını söylersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.clock.o2': 'Arkadaşın olduğu için bir kereliğine yaparsın.',
    'c.clock.o3': 'Onun yerine giriş kaydı yapar ve amire sonra söylersin.',
    'c.clock.w': 'Başkası yerine giriş kaydı yapmak ikiniz için de sahtekârlık sayılır. Hayır demek hem iş arkadaşını hem kendi işini korur.',
    'c.hygiene': 'Ayık kafa, temiz eller',
    'c.hygiene.b': 'İş yerinde alkol ve uyuşturucu kullanmak veya bunları kullandıktan sonra işe gelmek neredeyse tüm şirketlerde yasaktır. Makinelerin ve forkliftlerin yanında çok tehlikelidir ve işten çıkarılmana yol açabilir. Bir ilaç uykunu getiriyor veya başını döndürüyor mu? Amirine söyle, böylece güvenli bir iş yapabilirsin. Hangi ilaç olduğunu söylemek zorunda değilsin. Gıda üretiminde hijyen kuralları sıkıdır: ellerini yıka, temiz iş kıyafeti giy, gerekirse bone tak ve takı takma. Kusma veya ishal mi var? Başlamadan önce bildir. Çalışma yerini düzenli tut. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.hygiene.p': 'Bir ilaç kullanıyorum. Uykumu getiriyor.',
    'c.hygiene.s': 'Doktorun sana uyku yapan bir ilaç veriyor. Yarın forklift kullanman gerekiyor. Ne yaparsın?',
    'c.hygiene.o1': 'Başlamadan önce amirine söylersin.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.hygiene.o2': 'Hiçbir şey söylemez ve çok yavaş sürersin.',
    'c.hygiene.o3': 'Doktoruna sormadan ilacı bırakırsın.',
    'c.hygiene.w': 'Amirinin hangi ilaç olduğunu bilmesi gerekmez, sadece şu an araç süremeyeceğini veya makinelerle çalışamayacağını bilmesi yeter. Bu seni ve iş arkadaşlarını güvende tutar.',
    'c.smalltalk': 'Molada sohbet',
    'c.smalltalk.b': 'Molada kısa sohbetler normaldir. Ekibin bir parçası gibi hissetmene yardım eder. Kahve veya öğle yemeği masasında hoş karşılanırsın. Kolay konular hafta sonu, hava, spor ve tatillerdir. Maaş, din veya birinin özel hayatı hakkındaki sorular başta çoğu zaman fazla kişiseldir. İnsanlar doğum günlerinde çoğu zaman ekibe pasta gibi bir ikramda bulunur (trakteren). Bir iş arkadaşının doğum günü mü? “Gefeliciteerd!” de.',
    'c.smalltalk.p': 'Doğum günün kutlu olsun!',
    'c.smalltalk.s': 'Molada iş arkadaşların bir masada birlikte oturuyor. Onları henüz iyi tanımıyorsun. Ne yaparsın?',
    'c.smalltalk.o1': '“Mag ik bij jullie zitten?” diye sorar ve kısa bir sohbetle aralarına katılırsın.',
    'c.smalltalk.o2': 'Onları rahatsız etmemek için her gün dışarıda yalnız yersin.',
    'c.smalltalk.o3': 'Her iş arkadaşına ne kadar kazandığını sorarsın.',
    'c.smalltalk.w': 'Masaya katılmak hoş karşılanır ve ekibi tanımana yardım eder. “Hoe was je weekend?” gibi basit bir soru iyi bir başlangıçtır.',
    'c.mistakes': 'Hata yapmak normaldir',
    'c.mistakes.b': 'İş yerinde herkes hata yapar. Düzeltilebilmesi için hemen söyle: “Sorry, ik heb een fout gemaakt.” Bir hatayı saklamak, hatanın kendisinden çok daha kötü görülür. Geri bildirim işle ilgilidir, bir insan olarak seninle değil. Övgü mü aldın? Sadece teşekkür et. Neyi daha iyi yapacağın belli değil mi? Sor: “Kun je het uitleggen?”',
    'c.mistakes.p': 'Pardon, bir hata yaptım. Nasıl düzeltebilirim?',
    'c.mistakes.s': '20 kutuyu yanlış palete koydun. Henüz kimse görmedi. Ne yaparsın?',
    'c.mistakes.o1': 'Amirine söyler ve düzeltmeye yardım edersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.mistakes.o2': 'Hiçbir şey söylemez ve kimsenin fark etmemesini umarsın.',
    'c.mistakes.o3': 'Bir iş arkadaşının yaptığını söylersin.',
    'c.mistakes.w': 'Erken söylenen bir hata kolay düzeltilir. Dürüst olmak güven oluşturur ve bu, hiç hata yapmamaktan daha önemlidir.',
    'c.respect': 'Herkese saygı',
    'c.respect.b': 'İş yerinde herkes eşittir ve cinsiyeti, kökeni, dini veya cinsel yönelimi ne olursa olsun herkese saygıyla davranılır. Fiziksel temas konusunda sen karar verirsin. Tokalaşmak yaygındır. Ama başka kibar bir şekilde de selam verebilirsin, örneğin başını sallayıp gülümseyerek. Sonra bunu kısaca açıkla. Birinin kökeni veya diniyle ilgili şakalar, tehditler, zorbalık (pesten) ve istenmeyen cinsel davranış kabul edilmez. Bunu amirine veya şirketinde varsa bir güven danışmanına (vertrouwenspersoon) bildirebilirsin.',
    'c.respect.p': 'Tokalaşmamayı tercih ederim, ama seni selamlamaktan memnuniyet duyarım.',
    'c.respect.s': 'Bir iş arkadaşın sık sık dininle ilgili şakalar yapıyor. Durmasını istedin ama devam ediyor. Ne yaparsın?',
    'c.respect.o1': 'Amirine veya vertrouwenspersoon’a söylersin.',
    'c.respect.o2': 'Sorun çıkmasın diye onunla birlikte gülersin.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.respect.o3': 'Sen de onun kökeniyle ilgili şakalar yaparsın.',
    'c.respect.w': 'Böyle şakalar iş yerinde kabul edilmez. Bildirmek normaldir: şirket iş yerini herkes için güvenli tutmak zorundadır.',
    'c.health': 'Molalar ve çalışma saatleri',
    'c.health.b': 'Yasa sağlığını korur. 5,5 saatten fazla mı çalışıyorsun? O zaman en az 30 dakika mola hakkın var (2 kez 15 dakika olabilir). 10 saatten fazla mı? O zaman en az 45 dakika. Bir cao’da biraz farklı mola kuralları olabilir. Bir vardiyada en fazla 12 saat, bir haftada en fazla 60 saat çalışabilirsin. 18 yaşından küçük müsün? O zaman çalışabileceğin en fazla saat daha azdır. İşveren sana iş ayakkabısı veya eldiven gibi koruyucu ekipmanı ücretsiz vermek zorundadır. Güvensiz iş veya çok düşük ücret mi var? Bunu Nederlandse Arbeidsinspectie’ye bildirebilirsin, adını vermeden de. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.health.p': 'Henüz mola vermedim.',
    'c.health.s': '6 saattir molasız çalışıyorsun. Amirin devam etmeni istiyor. Ne yaparsın?',
    'c.health.o1': 'Şimdi molaya ihtiyacın olduğunu söylersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.health.o2': 'Devam eder, sonra daha uzun bir mola verirsin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.health.o3': 'Tek kelime etmeden işi bırakıp eve gidersin.',
    'c.health.w': '5,5 saatten fazla çalıştığında mola yasal bir haktır, bir iyilik değil. Dinlenmek güvenli çalışmana da yardım eder.',
    'c.rights': 'Ayrımcılık ve işten çıkarılma',
    'c.rights.b': 'İş yerinde ayrımcılık yasaktır, örneğin kökenin, dinin veya cinsiyetin yüzünden. İşveren seni öylece işten çıkaramaz: normalde UWV’den veya bir hâkimden izin ya da senin onayın gerekir. (Deneme süresinde veya geçici bir sözleşmenin sonunda başka kurallar geçerlidir.) İşten çıkarılmanla ilgili anlamadığın bir kâğıdı imzalama. İş sözleşmeni sona erdiren bir anlaşma (vaststellingsovereenkomst) mı imzaladın? O zaman genelde 14 gün içinde yazılı olarak iptal edebilirsin. Önce yardım al. Sendikaya (örneğin FNV), bir ayrımcılık danışma merkezine veya Juridisch Loket’e git. Juridisch Loket ücretsiz hukuki tavsiye verir. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.',
    'c.rights.p': 'Önce tavsiye almak istiyorum.',
    'c.rights.s': 'Patronun sana bir kâğıt veriyor: “Bugün imzala, anlaşmayla ayrılırsın.” Tam anlamıyorsun. Ne yaparsın?',
    'c.rights.o1': 'Henüz imzalamazsın. Önce tavsiye alırsın.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.rights.o2': 'Patron sorun olmadığını söylediği için imzalarsın.',
    'c.rights.o3': 'Kâğıdı kaldırır ve bu konuda bir daha hiç konuşmazsın.',
    'c.rights.w': 'İçinde yanlış bir şey var mı? O zaman haklarını kaybedebilirsin, örneğin işsizlik maaşı (WW) hakkını. Tavsiye almak için zaman istemek normaldir ve buna izin vardır.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.mustmay': 'Moet, hoeft niet, mag niet',
    'c.mustmay.b': 'Hollandacada “moeten” kelimesinin tersi “niet hoeven” olur. “Je moet tekenen” şu demek: seçeneğin yok. “Je hoeft niet te tekenen” şu demek: seçebilirsin. “Je mag niet tekenen” şu demek: yasak. Dikkat: İngilizcede “must not”, “mag niet” demektir. Türkçede “zorunda değilsin”, “hoeft niet” demektir. Emin değil misin? Sor.',
    'c.mustmay.p': 'Zorunlu mu, yoksa seçme hakkım var mı?',
    'c.mustmay.s': 'Ekip liderin diyor ki: “Je hoeft zaterdag niet te komen.” Ne demek istiyor?',
    'c.mustmay.o1': 'Cumartesi gelmek zorunda değilsin. Seçebilirsin.',
    'c.mustmay.o2': 'Cumartesi gelmen yasak.',
    'c.mustmay.o3': 'Cumartesi gelmek zorundasın.',
    'c.mustmay.w': '“Niet hoeven” zorunlu olmadığı anlamına gelir: seçebilirsin. “Niet mogen” yasak anlamına gelirdi.',
    'c.leave': 'Tatil ve acil durum izni',
    'c.leave.b': 'Yasaya göre ücretli izin günlerin vardır: haftada çalıştığın gün sayısının en az 4 katı. Tam zamanlı, haftada 5 gün mü çalışıyorsun? O zaman yılda en az 20 gün. Bir cao daha fazlasını verebilir. İzni zamanında ve yazılı olarak iste. Ailende kaza veya hastalık gibi ani bir acil durum mu var? O zaman ücretli kısa izin alabilirsin (calamiteitenverlof). İşverenine hemen haber ver. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.leave.p': 'Temmuz için izin istiyorum.',
    'c.leave.s': 'Yazın üç hafta yurt dışındaki aileni ziyaret etmek istiyorsun. Ne yaparsın?',
    'c.leave.o1': 'İşverenden erkenden, yazılı olarak izin istersin.',
    'c.leave.o2': 'Öylece gider ve döndüğünde patronuna söylersin.',
    'c.leave.o3': 'Bir iş arkadaşından patrona bir gün önce söylemesini istersin.',
    'c.leave.w': 'İşveren genellikle evet demek zorundadır. Sadece çok önemli bir sebeple hayır diyebilir, o zaman da 2 hafta içinde yazılı olarak. Erken sormak “evet” cevabı için en iyi şansı verir.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.illness': 'Hastayken hakların',
    'c.illness.b': 'Hasta olduğunda işveren 2 yıla kadar maaşının en az %70’ini ödemek zorundadır. Bir cao çoğu zaman daha fazlasını verir. Ücretsiz en fazla 2 bekleme günü (wachtdagen) olabilir, ama sadece sözleşmende veya cao’da yazıyorsa. Patronun hangi hastalığın olduğunu soramaz. Sağlığını ve işini işyeri hekimiyle (bedrijfsarts) konuşursun. İyileşince işverenini ara (betermelden). İlk yıl en az asgari ücret alırsın. Süreli bir sözleşme, hasta olsan da bitiş tarihinde biter. ABU veya NBBU üyesi bir ajans üzerinden mi çalışıyorsun? O zaman sözleşmen hasta olduğun için bitmez, sadece bitiş tarihinde biter. Başka bir ajansta, sözleşmende ajans maddesi (uitzendbeding) varsa bitebilir. Sözleşmen bitti ve hâlâ hasta mısın? Ajansa veya UWV’ye Ziektewet’i sor veya sendikaya sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.', // nieuw, nalezen
    'c.illness.x': 'Hastasın ve kendi ülkene gitmek mi istiyorsun? Önce işverenine veya ajansa sor. İzinsiz gidersen maaşın kesilebilir. Oradaki adresini ver ve telefonu aç.', // nieuw, nalezen (uit een ander land, 10 nov 2026) // nagelezen AI 22 nov
    'c.illness.p': 'İyileştim. Yarın işe geliyorum.',
    'c.illness.s': 'Bir haftadır hastasın. İşverenin seni işyeri hekimine gönderiyor. Ne yaparsın?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.o1': 'Gider, sağlığın ve işin hakkında konuşursun.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.o2': 'Gitmezsin: kendi doktorun var.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.o3': 'Hâlâ hastayken işe dönersin.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.illness.w': 'İşyeri hekimi sağlıklı bir şekilde işe dönmene yardım eder. Hekim patronuna tıbbi bilgilerini söylemez, sadece hangi işleri yapabileceğini söyler.',
    'c.warning': 'Sömürü işaretleri',
    'c.warning.b': 'Bu işaretlere dikkat et. İşveren pasaportunu veya kimliğini elinde tutuyor. Buna izin yok: kimliğini kendin saklarsın. İşveren sadece kopyasını alabilir. Anlaşılandan çok daha az ücret alıyorsun veya maaş bordron yok. İşverene veya ajansa büyük bir borç ödemek zorundasın. Başka seçeneğin olmadan aşırı uzun saatler çalışmak zorundasın. Biri seni tehdit ediyor veya konutunu sana baskı yapmak için kullanıyor. Bu normal değildir ve yasaktır. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.',
    'c.warning.p': 'Pasaportumu geri istiyorum.',
    'c.warning.s': 'İlk gününde ajans diyor ki: “Güvenlik için pasaportunu biz saklıyoruz.” Ne yaparsın?',
    'c.warning.o1': 'Pasaportu kendin saklarsın. Kopyasını alabilirler.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.warning.o2': 'Ajans kuralları bildiği için verirsin.',
    'c.warning.o3': 'Verirsin, ama önce fotoğrafını çekersin.',
    'c.warning.w': 'Pasaportun senindir. Onu elde tutmak, çalışanları kontrol etmenin bir yoludur. İşverenin dosyalar için sadece bir kopyaya ihtiyacı vardır.',
    'c.gethelp': 'Nereden yardım alırsın',
    'c.gethelp.b': 'Kendinde veya başkasında sömürü işaretleri mi görüyorsun? Yardım al. Bunu Nederlandse Arbeidsinspectie’ye, istersen adını vermeden, veya polise bildirebilirsin. Meld Misdaad Anoniem: 0800-7000. Ücretsiz hukuki tavsiye: Juridisch Loket. Tehlikede misin? 112’yi ara. Hollanda’da çalışan herkes yardım alabilir, göçmenler de. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.',
    'c.gethelp.p': 'Yardıma ihtiyacım var. Sömürülüyorum.',
    'c.gethelp.s': 'Bir arkadaşın neredeyse hiç ücret almadan günde 14 saat çalışıyor. Patronundan korkuyor. Ne yapabilirsin?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.gethelp.o1': 'Arbeidsinspectie veya Juridisch Loket ile iletişime geçmesine yardım edersin.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.gethelp.o2': 'Ona bunun yeni çalışanlar için normal olduğunu söylersin.',
    'c.gethelp.o3': 'Sözleşmesi bitene kadar beklemesini, sonra ayrılmasını söylersin.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.gethelp.w': 'Hollanda’da çalışan herkes için yardım vardır. Bildirim isim vermeden de yapılabilir.',
    'c.callin': 'Amirini aramak',
    'c.callin.b': 'Amirini aradığında adını, sebebi ve ne zaman geri gelmeyi düşündüğünü söyle. Hasta mısın? Sadece hasta olduğunu söylemen yeterli, hangi hastalığın olduğunu değil. Telefonla ara: şirketin mesajın yeterli olduğunu söylemiyorsa sadece mesaj atma. Cevap yok mu? Sesli mesaj bırak ve tekrar dene. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.callin.p': 'Merhaba, ben Henk. Bugün gelemiyorum.',
    'c.callin.s': 'Çocuğun hasta ve işe gelemiyorsun. Şirketin aramanı istiyor. Ne yaparsın?',
    'c.callin.o1': 'Vardiyandan önce amirini ararsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.callin.o2': 'Vardiyanın başında kısa bir mesaj atarsın.',
    'c.callin.o3': 'Komşundan senin yerine aramasını istersin.',
    'c.callin.w': 'Telefonla aramak açık ve hızlıdır, amirin de soru sorabilir. Ne zaman döneceğini düşündüğünü söylemek plan yapmasına yardım eder. Adını ve sebebi de söyle.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.texting': 'İşe mesaj: kısa ve kibar',
    'c.texting.b': 'İşe attığın mesajları kısa ve kibar tut. Kim olduğunu ve ne olduğunu söyle, sonunda selam ver. Örneğin: “Hoi Mark, ik ben 10 minuten te laat. Sorry! Groet, Ali”. Uygulamadaki çalışma planına (rooster) sık sık bak. Vardiya isteklerine zamanında cevap ver. Vardiya değiştirmek için önce amirinin ya da planlamacının onay vermesi gerekir, bu yüzden sor: “Mag ik mijn dienst ruilen?” Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.texting.p': 'Merhaba Mark, 10 dakika geç kalacağım. Pardon! Selamlar, Ali',
    'c.texting.s': '10 dakika geç kalacaksın. Amirine hangi mesaj en iyisi?',
    'c.texting.o1': '“Hoi Mark, ik ben 10 minuten te laat. Sorry! Groet, Ali”',
    'c.texting.o2': '“Sorry, ik ben er zo!” (adın olmadan, saat olmadan).', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.texting.o3': 'Trafik hakkında üç dakikalık bir sesli mesaj.',
    'c.texting.w': 'İyi bir mesaj birkaç kelimeyle kim olduğunu ve ne olduğunu söyler. Böylece amirin durumu hemen anlar.',
    'c.certs': 'Sertifikalar sana yardım eder',
    'c.certs.b': 'İnşaatta, sanayide ve geçici işlerde çoğu zaman VCA sertifikası (güvenlik) gerekir. Forklift kullanmak için genelde forklift sertifikası (heftruckcertificaat) gerekir. İşverenine kursun ve sınavın parasını ödeyip ödemediğini sor.',
    'c.certs.p': 'Burada VCA kursu yapabilir miyim?',
    'c.certs.s': 'Bir iş için VCA sertifikası isteniyor. Henüz sende yok. Ne yaparsın?',
    'c.certs.o1': 'İşverenden veya ajanstan sertifikayı almana yardım etmesini istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.certs.o2': 'İşi asla alamayacağını düşündüğün için başvurmazsın.',
    'c.certs.o3': 'Sende olduğunu söyler ve kimsenin kontrol etmemesini umarsın.',
    'c.certs.w': 'Birçok işveren ve ajans VCA için yardım eder. Sormak öğrenmek istediğini gösterir.',
    'c.diploma': 'Diploman değerlidir',
    'c.diploma.b': 'Başka bir ülkeden diploman mı var? Onu IDW’de (Internationale Diplomawaardering) değerlendirtebilirsin. Böylece işverenler buradaki değerini görebilir. İşin için bir eğitim zorunlu mu? O zaman parasını işveren ödemek zorundadır ve çalışma süresinden sayılır. Kurslar hakkında amirine sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.diploma.p': 'Benim için kurslar var mı?',
    'c.diploma.s': 'İşverenin, cumartesi ücretsiz olarak zorunlu bir güvenlik eğitimi yapman gerektiğini söylüyor. Hangisi doğru?',
    'c.diploma.o1': 'Parasını işveren öder ve çalışma süresi sayılır.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.diploma.o2': 'Eğitim her zaman kendi boş zamanındadır.',
    'c.diploma.o3': 'Eğitimin parasını kendin ödemelisin.',
    'c.diploma.w': 'Bir eğitim işin için zorunluysa parasını işveren öder ve çalışma süresinden sayılır. Net değilse tavsiye al.',
    'c.doctor': 'Doktor mu, 112 mi?',
    'c.doctor.b': 'Evine yakın bir aile hekimine (huisarts) kaydol. Akşam, gece veya hafta sonu acil tedaviye mi ihtiyacın var? O zaman huisartsenpost’u ara. 112’yi sadece acil durumda ara: hayati tehlike, yangın veya şu anda işlenen bir suç. İlaçları eczaneden (apotheek) alırsın.',
    'c.doctor.p': 'Aile hekimine kaydolmak istiyorum.',
    'c.doctor.s': 'Cumartesi gecesi. Çocuğunun ateşi yüksek ama uyanık ve normal nefes alıyor. Ne yaparsın?',
    'c.doctor.o1': 'Huisartsenpost’u ararsın.',
    'c.doctor.o2': '112’yi ararsın.',
    'c.doctor.o3': 'Pazartesiye kadar bekler ve hiçbir şey yapmazsın.',
    'c.doctor.w': 'Huisartsenpost mesai saatleri dışında acil tedavi için yardım eder. 112 acil durumlar içindir: hayati tehlike, yangın veya şu anda işlenen bir suç.',
    'c.insurance': 'Sağlık sigortası',
    'c.insurance.b': 'Hollanda’da yaşıyor veya çalışıyorsan genelde temel sağlık sigortası zorunludur. Her ay prim ödersin. Her yıl bir kendi payı (eigen risico) vardır: ilk masrafları kendin ödersin. Miktar değişir: sigorta şirketine sor. Aile hekimine (huisarts) gitmek kendi payına sayılmaz. Gelirin düşükse sağlık yardımı (zorgtoeslag) alabilirsin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.insurance.p': 'Sağlık sigortasına ihtiyacım var. Bana yardım edebilir misiniz?',
    'c.insurance.s': 'İki hafta önce burada çalışmaya başladın ve henüz sağlık sigortan yok. Ne yaparsın?',
    'c.insurance.o1': 'Hemen sağlık sigortası yaptırırsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.insurance.o2': 'Beklersin: kendi ülkendeki sigortan yeterli.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.insurance.o3': 'Bir arkadaşının sigorta kartını kullanırsın.',
    'c.insurance.w': 'Sigortan yoksa doktor veya hastane çok pahalıya mal olabilir ve ceza alabilirsin. Bunu hemen halletmek seni korur. İşverenin veya ajansın sana yardım edebilir.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.letters': 'Mektupları görmezden gelme',
    'c.letters.b': 'Belastingdienst, gemeente veya UWV’den gelen mektupları görmezden gelme. Okumak için güvendiğin birinden yardım iste. Geçen yılın vergi beyannamesi (aangifte) genelde 1 Mayıs’tan önce verilmelidir. Ek süre isteyebilirsin. Zorgtoeslag ve huurtoeslag gibi yardımlar (toeslagen) gelirine bağlıdır. Fazla alırsan geri ödemen gerekir, bu yüzden gelir bilgilerini güncel tut. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.letters.p': 'Bir mektup aldım. Bana yardım edebilir misin?',
    'c.letters.s': 'Belastingdienst’ten bir mektup alıyorsun. Anlamıyorsun. Ne yaparsın?',
    'c.letters.o1': 'Güvendiğin birinden okumana yardım etmesini istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.letters.o2': 'Bir çekmeceye koyar ve beklersin.',
    'c.letters.o3': 'Muhtemelen reklam olduğu için atarsın.',
    'c.letters.w': 'Resmî mektupların çoğu zaman bir son tarihi vardır. Zamanında cevap verirsen sorunlar genelde daha kolay çözülür.',
    'c.scams': 'Dolandırıcılığa dikkat',
    'c.scams.b': 'Bankan kodlarını veya PIN’ini asla telefonla, SMS’le veya e-postayla istemez. Beklemediğin mesajlardaki bağlantılara tıklama. Biri seni hemen ödeme yapman için mi sıkıştırıyor? Dur ve önce kontrol et. Bankanı resmî numarasından ara, örneğin banka kartının üstündeki veya bankanın sitesindeki numaradan.',
    'c.scams.p': 'Bankayı kendim geri arayacağım.',
    'c.scams.s': 'Bir SMS alıyorsun: “Banka hesabın bloke edilecek. Hemen bu bağlantıya tıkla.” Ne yaparsın?',
    'c.scams.o1': 'Tıklamazsın. Bankanı resmî numarasından ararsın.',
    'c.scams.o2': 'Hesabın bloke olmasın diye hemen tıklarsın.',
    'c.scams.o3': 'SMS’e cevap verir ve gerçek olup olmadığını sorarsın.',
    'c.scams.w': 'Dolandırıcılar baskı ve sahte bağlantılar kullanır. Bankan kodlarını asla bir bağlantı veya mesajla istemez.',
    'c.bike': 'İşe bisikletle gitmek',
    'c.bike.b': 'Hava karanlıkken lambalarını yak. Bisiklet yolunda git, trafik ışıklarına ve işaretlere uy. Bisikletini her zaman kilitle. Bisiklet sürerken telefonu elinde tutmak yasaktır.',
    'c.bike.p': 'Bisikletimi nereye park edebilirim?',
    'c.bike.s': 'Hava karanlık ve gece vardiyana bisikletle gidiyorsun. Telefonun çalıyor. Ne yaparsın?',
    'c.bike.o1': 'Cevap vermeden önce güvenli bir yerde durursun.',
    'c.bike.o2': 'Bisiklet sürerken telefon elinde cevap verirsin.',
    'c.bike.o3': 'Devam eder ve telefonuna hızlıca bakarsın.',
    'c.bike.w': 'Bisiklet sürerken elde telefon yasak ve tehlikelidir. Önce durmak sadece bir an sürer.',
    'c.transit': 'Otobüs, tren ve yol masrafları',
    'c.transit.b': 'Çoğu otobüs ve trende banka kartınla ödeyebilirsin (OVpay). Aynı kartla hem giriş HEM çıkış yap, yoksa fazla ödersin. Yol parası (reiskostenvergoeding) yasal bir hak değildir: işverenine veya cao’ya bağlıdır. Bunu sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.transit.p': 'Yol masraflarım için para alıyor muyum?',
    'c.transit.s': 'Her gün otobüsle işe gidiyorsun. Bir iş arkadaşın yol parası alıyor, sen almıyorsun. Ne yaparsın?',
    'c.transit.o1': 'Amirine şirketinde veya cao’nda kuralların ne olduğunu sorarsın.',
    'c.transit.o2': 'Muhtemelen senin için olmadığından hiçbir şey söylemezsin.',
    'c.transit.o3': 'Amirine şunu söylersin: kanuna göre sana da verilmesi gerekir.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.transit.w': 'Yol parası işverene veya cao’ya bağlıdır. Bunu sormak normaldir ve haklarını bilmene yardım eder.',
    'c.ww': 'İşsizlik maaşı (WW)',
    'c.ww.b': 'İşini mi kaybettin? WW için mümkün olan en kısa sürede, işsiz kaldığın ilk günden sonraki bir hafta içinde UWV’ye başvur. Genelde son 36 haftanın en az 26’sında çalışmış olman gerekir. İşinden kendin ayrılırsan genelde WW alamazsın. İş arayan olarak werk.nl sitesinde kaydol. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.ww.x': 'Başka bir AB ülkesinde iş mi arıyorsun? WW’yi bazen yanında götürebilirsin. Gitmeden önce UWV’den U2 formunu iste. U2 olmadan WW’n kesilir.', // nieuw, nalezen (uit een ander land, 10 nov 2026) // nagelezen AI 22 nov
    'c.ww.p': 'İşsizlik maaşına başvurmak istiyorum. Ne yapmalıyım?',
    'c.ww.s': 'İşine kızgınsın ve bugün istifa etmek istiyorsun. Akıllıca olan ne?',
    'c.ww.o1': 'Ayrılmadan önce tavsiye alırsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.ww.o2': 'Bugün istifa edersin: nasılsa WW alırsın.',
    'c.ww.o3': 'Hiçbir şey söylemeden işe gitmeyi bırakırsın.',
    'c.ww.w': 'İstifa etmek, işsizlik maaşını kaybetmene yol açabilir. Önce amirinle, sendikayla veya Juridisch Loket ile konuşmak daha iyi bir yol bulmana yardım edebilir.',
    'c.newjob': 'Yeni iş aramak',
    'c.newjob.b': 'Ayrılmadan önce bir referans (referentie) iste. Maaş bordrolarını ve sözleşmeni sakla. CV’ni güncelle. Geçici iş ajanslarında (uitzendbureaus) ve werk.nl sitesinde iş ara. İş bulmak için asla para ödeme. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.',
    'c.newjob.p': 'Adınızı referans olarak verebilir miyim?',
    'c.newjob.s': 'Biri sana iş teklif ediyor, ama önce “iş için” 300 euro ödemen gerekiyor. Ne yaparsın?',
    'c.newjob.o1': 'Ödemezsin. Gerçek bir ajans ararsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.newjob.o2': 'İyi bir iş buna değer diye ödersin.',
    'c.newjob.o3': 'Yarısını şimdi, kalanını sonra ödersin.',
    'c.newjob.w': 'Bir iş için para istemek bir uyarı işaretidir. Geçici iş ajansı sana iş bulduğu için senden para alamaz. İş aramak için werk.nl’ye de bakabilirsin.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.tools': 'Toolbox toplantısı',
    'c.tools.b': 'Birçok inşaat alanında düzenli olarak kısa bir güvenlik toplantısı yapılır: toolbox toplantısı. Riskler ve yeni kurallar hakkında bilgi alırsın. Toplantıya git, dinle ve anlamadığın bir şey olursa soru sor. Aletlerini kullanmadan önce kontrol et. Bir alet bozuk mu? Amirine söyle.',
    'c.tools.p': 'Bu matkap bozuk. Başka bir tane var mı?',
    'c.tools.s': 'Bir toolbox toplantısı var, ama Hollandacan henüz iyi değil. Ne yaparsın?',
    'c.tools.o1': 'Gider, kaçırdığını sonra bir arkadaşa sorarsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.tools.o2': 'Nasılsa anlamayacağın için gitmezsin.',
    'c.tools.o3': 'Gitmeden katılım listesini imzalarsın.',
    'c.tools.w': 'Güvenlik bilgisi herkes içindir. Orada telefona izin varsa, bir çeviri uygulaması toplantıyı takip etmene yardım edebilir. Sonra bir iş arkadaşına sormak normaldir ve doğru anlayıp anlamadığını kontrol etmeni sağlar.',
    'c.site': 'Dur ve kontrol et: LMRA',
    'c.site.b': 'Bir işe başlamadan önce bir an dur ve kontrol et: burada ne ters gidebilir? Buna LMRA (işe başlamadan hemen önce yapılan risk analizi) denir. Her zaman baretini tak, yüksekte çalışırken düşme korumanı da. Asla asılı bir yükün altında durma. İş gerçekten tehlikeli mi? O zaman durabilirsin ve hemen amirine söylemelisin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.site.p': 'Henüz başlamıyorum. Bu güvenli değil.',
    'c.site.s': 'Bir iskelede çalışman gerekiyor ama bir korkuluk eksik. Bir iş arkadaşın diyor ki: “Dikkatli ol, yeter.” Ne yaparsın?',
    'c.site.o1': 'Başlamazsın ve amirine söylersin.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.site.o2': 'Başlarsın ama çok dikkatli olursun.',
    'c.site.o3': 'Korkuluğu biraz iple kendin tamir edersin.',
    'c.site.w': 'Yüksekten düşmek çok ağır yaralanmalara yol açabilir. Tehlikeli işi durdurabilirsin ve bildirmek bütün ekibi korur.',
    'c.line': 'Elini çalışan makinelerden uzak tut',
    'c.line.b': 'Çalışan bir makinenin içine asla elini sokma, bir saniyeliğine bile. Arıza (storing) olduğunda acil durdurma düğmesine (noodstop) bas ve amirini çağır. Bakım ve onarım sadece makine kilitlenmişken (lock-out) ve sadece eğitimli kişiler tarafından yapılır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.line.p': 'Bir arıza var. Acil durdurma düğmesine bastım.',
    'c.line.s': 'Bir ürün makineye sıkıştı. Makine hâlâ çalışıyor. Ne yaparsın?',
    'c.line.o1': 'Acil durdurma düğmesine basar ve amirini çağırırsın.',
    'c.line.o2': 'Bozulmadan önce hızlıca elinle çekip çıkarırsın.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.line.o3': 'Bırakır ve makinenin kendiliğinden düzelmesini umarsın.',
    'c.line.w': 'Çalışan makineler bir saniyede ağır kazalara yol açabilir. Makineyi durdurmana her zaman izin vardır ve bu her zaman daha iyidir.',
    'c.quality': 'Kalite: gördüğünü söyle',
    'c.quality.b': 'Bir üründe hasar veya yanlış etiket gibi bir sorun mu görüyorsun? Bildir ve ürünü kenara koy. Sırf bant çalışmaya devam etsin diye geçmesine izin verme. Bir sorunu erken bulmak çok iş ve para kazandırır. Amirin bunu söylediğin için memnun olur.',
    'c.quality.p': 'Bence bu ürünlerde bir sorun var.',
    'c.quality.s': 'Birçok ürünün etiketinde yanlış tarih olduğunu görüyorsun. Bant çok yoğun. Ne yaparsın?',
    'c.quality.o1': 'Hemen amirine veya kalite sorumlusuna söylersin.',
    'c.quality.o2': 'Senin işin olmadığı için geçmelerine izin verirsin.',
    'c.quality.o3': 'Sessizce çöpe atarsın.',
    'c.quality.w': 'Yanlış bir etiket, bütün ürünlerin mağazalardan geri toplanması gerektiği anlamına gelebilir. Bunu erken söylemek iyi bir ekip arkadaşının işidir.',
    'c.client': 'Danışana saygı',
    'c.client.b': 'Bir danışanın odasına girmeden önce kapıyı çal. Kim olduğunu söyle, ne yapacağını açıkla ve izin iste. Danışanlara “u” de, senden “je” demeni istemedikleri sürece. Danışanların kendi yapabildikleri şeyleri kendilerinin yapmasına izin ver.',
    'c.client.p': 'Girebilir miyim? Yıkanmanıza yardım etmeye geldim.',
    'c.client.s': 'Bir danışanın yıkanmasına yardım etmen gerekiyor. Odasının kapısı kapalı. Ne yaparsın?',
    'c.client.o1': 'Çalar, bekler, kim olduğunu ve neden geldiğini söylersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.client.o2': 'Meşgul olduğun için hızlıca içeri girersin.',
    'c.client.o3': 'Onu rahatsız etmemek için yıkamayı atlarsın.',
    'c.client.w': 'Oda, danışanın evidir. Kapıyı çalmak ve açıklamak saygı gösterir ve bakımı daha sakin yapar.',
    'c.privacy': 'Gizlilik, hijyen ve ilaçlar',
    'c.privacy.b': 'Danışanlar hakkında gördüğün ve duyduğun şeyler iş yerinde kalır. İş dışında danışanlardan bahsetme ve asla onların fotoğraflarını paylaşma. Bakımdan önce ve sonra ellerini temizle. Bir danışanda ağrı veya düşme gibi bir değişiklik mi fark ediyorsun? Hemen hemşireye söyle. Eğitimin ve iznin yoksa asla ilaç verme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.privacy.p': 'Beyefendinin dünden daha fazla ağrısı var.',
    'c.privacy.s': 'Bir danışan senden haplarını istiyor. İlaç vermek için eğitimin yok. Ne yaparsın?',
    'c.privacy.o1': 'Kibarca hemşireyi çağıracağını söylersin.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.privacy.o2': 'Neye ihtiyacı olduğunu bildiği için hapları verirsin.',
    'c.privacy.o3': 'Hayır der ve gidersin.',
    'c.privacy.w': 'Yanlış ilaç tehlikeli olabilir. Doğru kişiyi hemen çağırmak danışana yardım eder ve herkesi güvende tutar.',
    'c.kitchen': 'Gıda güvenliği',
    'c.kitchen.b': 'Ellerini sık sık yıka, tuvaletten sonra ve çiğ ete dokunduktan sonra da. Soğuk yiyecekleri soğuk, sıcak yiyecekleri sıcak tut. Sakladığın yiyeceklere tarihli bir etiket koy. Bu kurallara HACCP denir. Alerjiler ciddidir: bir yemekte ne olduğundan emin değil misin? Her zaman şefe sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.kitchen.p': 'Şef, bu sosta gluten var mı?',
    'c.kitchen.s': 'Bir misafir bir yemekte kuruyemiş olup olmadığını soruyor. Emin değilsin. Ne yaparsın?',
    'c.kitchen.o1': 'Kontrol edeceğini söyler ve şefe sorarsın.',
    'c.kitchen.o2': 'Misafir memnun olsun diye “hayır” dersin.',
    'c.kitchen.o3': 'Misafire kuruyemişleri ayıklamasını söylersin.',
    'c.kitchen.w': 'Alerjisi olan bir misafir için küçük bir hata çok tehlikeli olabilir. Şefe sormak her zaman doğrudur.',
    'c.service': 'Misafirlere karşı kibar ol',
    'c.service.b': 'Misafirlere “u” de, sana “je” demeni istemedikleri sürece. Yoğun olduğunda da güler yüzlü ve sakin ol. Bir sorudan emin değil misin? Kontrol edeceğini söyle. Bahşiş (fooi): kurallar yerden yere değişir. Çalıştığın yerde bahşişlerin nasıl paylaşıldığını sor.',
    'c.service.p': 'Bir dakika, hemen yanınızdayım.',
    'c.service.s': 'Çok yoğun. Bir misafir seni çağırıyor ama sen başka bir masaya tabak taşıyorsun. Ne yaparsın?',
    'c.service.o1': 'Misafire bakar ve “Een moment, ik kom zo bij u.” dersin.',
    'c.service.o2': 'Vaktin olana kadar misafiri görmezden gelirsin.',
    'c.service.o3': 'Tabakları boş bir masaya bırakır ve önce misafire gidersin.',
    'c.service.w': 'Kısa bir işaret misafire onu gördüğünü gösterir. Sonra işini sakince bitirebilirsin.',
    'c.cleaning': 'Etiketi oku',
    'c.cleaning.b': 'Her temizlik ürününün bir etiketi vardır. Piktogramlar (kırmızı bir eşkenar dörtgen içindeki küçük resimler) tehlikeyi gösterir, örneğin cildin, gözlerin veya ciğerlerin için. Etiketi oku ya da ürünün ne için olduğunu ve nasıl kullanılacağını sor. İşverenin verdiği eldivenleri tak. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.cleaning.p': 'Bu ürün ne için?',
    'c.cleaning.s': 'Yeni bir temizlik ürünü alıyorsun. Etiketi iyi okuyamıyorsun. Ne yaparsın?',
    'c.cleaning.o1': 'Nasıl güvenli kullanılacağını sorarsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.cleaning.o2': 'Bol bol kullanırsın, o zaman daha iyi işe yarar.',
    'c.cleaning.o3': 'Eldivensiz denersin.',
    'c.cleaning.w': 'Yanlış ürün veya fazlası cildine, gözlerine veya ciğerlerine zarar verebilir. Sormak bir dakika sürer.',
    'c.cleansafe': 'Ürünleri asla karıştırma',
    'c.cleansafe.b': 'Temizlik ürünlerini asla karıştırma, örneğin çamaşır suyu ve tuvalet temizleyicisini. Bu tehlikeli gazlar oluşturabilir. Ortamı havalandır. Yer mi siliyorsun? Kimse kaymasın diye ıslak zemin levhasını (Pas op, glad!) koy. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.cleansafe.p': 'Levhayı koyuyorum. Zemin ıslak.',
    'c.cleansafe.s': 'Tuvalet çok kirli. Bir iş arkadaşın diyor ki: “İki ürünü karıştır, daha iyi işe yarar.” Ne yaparsın?',
    'c.cleansafe.o1': 'Karıştırmazsın. Tek bir ürün kullanırsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.cleansafe.o2': 'Karıştırırsın, ama bir pencere açarsın.',
    'c.cleansafe.o3': 'Hızlıca karıştırır ve odadan çıkarsın.',
    'c.cleansafe.w': 'Ürünleri karıştırmak, pencere açık olsa bile zehirli gaz oluşturabilir. İyi kullanılan tek bir ürün yeterlidir.',
    'u.tools': 'Akıllı araçlar',
    'l.translate': 'Telefonunla çevir',
    'w.vertaalapp': 'çeviri uygulaması',
    'w.vertalen': 'çevirmek',
    'w.camera': 'kamera',
    'w.briefje': 'not kâğıdı (küçük bir kâğıt)',
    'w.spreken': 'konuşmak',
    'w.vertaling': 'çeviri',
    's.translate.1': 'Telefonumla çeviriyorum.',
    's.translate.2': 'Bunu hızlıca çevirebilir miyim?',
    's.translate.3': 'Bir saniye telefonuma konuşur musunuz?',
    'c.translate.q': 'O notta ne yazıyor?',
    'c.translate.a': 'Bir dakika, çeviriyorum.',
    'l.understood': 'Anlamak ve anlaşılmak',
    'w.herhalen': 'tekrarlamak',
    'w.opschrijven': 'yazmak, not etmek',
    'w.latenzien': 'göstermek',
    'w.ondertiteling': 'altyazı (konuşmanın yazısı)',
    'w.instructie': 'talimat',
    'w.plaatje': 'resim',
    's.understood.1': 'Bunu yazar mısınız?',
    's.understood.2': 'Gösterebilir misiniz?',
    's.understood.3': 'Resimli bir talimat var mı?',
    'c.understood.q': 'Önce ortalığı toplaman, sonra paketlemen gerekiyor.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.understood.a': 'Yani önce toparlamam mı gerekiyor?',
    'l.keeplearning': 'Öğrenmeye devam et',
    'w.bibliotheek': 'kütüphane (halk kütüphanesi)',
    'w.taalhuis': 'Taalhuis (Hollandaca için ücretsiz yardım)',
    'w.oefenen': 'pratik yapmak',
    'w.luisteren': 'dinlemek',
    'w.elkedag': 'her gün',
    'w.woord': 'kelime',
    's.keeplearning.1': 'Her gün on dakika pratik yapıyorum.',
    's.keeplearning.2': 'Bu kelime ne demek?',
    's.keeplearning.3': 'Benimle Hollandaca konuşur musun?',
    'c.keeplearning.q': 'İngilizce konuşayım mı?',
    'c.keeplearning.a': 'Hayır, Hollandaca lütfen. Pratik yapmak istiyorum.',
    'c.translate': 'Çeviri uygulamaları: akıllı, ama kontrol et',
    'c.translate.b': 'Google Translate gibi bir çeviri uygulaması çok yardımcı olur. Yazabilir, konuşabilir veya bir iş arkadaşınla konuşmak için sohbet modunu kullanabilirsin. Kamerayla tabelaları, notları ve talimatları çevirebilirsin. Birçok telefonda WhatsApp da mesajları çevirebilir. Telefonunu sadece güvenli ve izin verilen yerlerde kullan. Makinelerin ve forkliftlerin yanında asla kullanma. Her zaman önce sor. Uygulamalar hata yapar. Sözleşmen, bir mektup veya bir güvenlik talimatı gibi önemli şeyleri bir kişiye de açıklat. İzin almadan gizli iş belgelerinin fotoğrafını çekme.',
    'c.translate.p': 'Çeviri için telefonumu kullanabilir miyim?',
    'c.translate.s': 'Amirin sana Hollandaca güvenlik talimatları veriyor. Sadece birkaç kelime anlıyorsun. Ne yaparsın?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.o1': 'Bir açıklama ister ve uygulama kullanıp kullanamayacağını sorarsın.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.o2': '“ja, ja” der ve işe başlarsın.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.o3': 'Fotoğrafını çeker ve arkadaşlarına gönderirsin, onlar çevirsin diye.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.translate.w': 'Çeviri uygulaması hızlı anlamana yardım eder, ama hata yapabilir. Güvenlik için en iyi kontrol, bir kişinin açıklamasıdır. İş belgeleri gizli olabilir, bu yüzden onları izinsiz paylaşma.',
    'c.understood': 'Anladığını kontrol et',
    'c.understood.b': 'Telefonun konuşmayı yazıya çevirebilir (canlı altyazı): Android’de Live Transcribe, iPhone’da Live Captions. Telefonunun hangi dilleri desteklediğini kontrol et. Birinden bunu yazmasını, göstermesini veya yavaş konuşmasını da isteyebilirsin. Resimli veya senin dilinde bir talimat olup olmadığını sor. Sonra anladığını tekrar söyle: “Dus ik moet eerst …?” Burada bu normaldir ve hataları önler.',
    'c.understood.p': 'Yani önce kutuları saymam mı gerekiyor?',
    'c.understood.s': 'Bir iş arkadaşın yeni bir makinenin nasıl çalıştığını anlatıyor. Hızlı konuşuyor ve bazı kelimeleri kaçırıyorsun. Ne yaparsın?',
    'c.understood.o1': 'Ondan göstermesini veya yazmasını istersin, sonra tekrar söylersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.understood.o2': 'Başını sallar ve “ja, ja” dersin, zaman kaybetmesin diye.',
    'c.understood.o3': 'Makineyi sonra tek başına dener ve ne olacağını görürsün.',
    'c.understood.w': 'Göstermek, yazmak ve tekrar söylemek hızlı kontrollerdir. İş arkadaşın, bir şey ters gitmeden seni düzeltebilir. Burada bu yavaşlık olarak değil, dikkat olarak görülür.',
    'c.keeplearning': 'Öğrenmeye devam et, her gün biraz',
    'c.keeplearning.b': 'Her gün birkaç dakika, haftada bir uzun saatten daha çok yardımcı olur. İşteki yeni kelimeleri telefonundaki bir not uygulamasına kaydet. Kolay Hollandaca dinle, örneğin NOS Jeugdjournaal (çocuklar için haberler) veya yavaş Hollandaca bir podcast. Birçok halk kütüphanesinde bir Taalhuis var: Hollandaca için ücretsiz yardım, çoğu zaman bir taalcafé (konuşma pratiği yapılan bir yer) veya bir dil arkadaşı (taalmaatje) ile. İş arkadaşların sana yardım etmek için çoğu zaman İngilizceye geçer. Onlardan kibarca seninle Hollandaca konuşmalarını iste: çoğu insan yardım etmeyi sever.',
    'c.keeplearning.p': 'Benimle sadece Hollandaca konuş, böylece daha hızlı öğrenirim.',
    'c.keeplearning.s': 'İş arkadaşların seninle konuşurken hep İngilizceye geçiyor. Hollandaca öğrenmek istiyorsun. Ne yaparsın?',
    'c.keeplearning.o1': 'Onlara teşekkür eder ve seninle Hollandaca konuşmalarını istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.keeplearning.o2': 'Hiçbir şey söylemezsin. Hollandaca kendiliğinden gelir.',
    'c.keeplearning.o3': 'Daha kibar olduğu için sen de İngilizce cevap verirsin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.keeplearning.w': 'İş arkadaşları kibar olmak için çoğu zaman İngilizceye geçer. Hollandaca istediğinde çoğu yardım etmekten mutlu olur. İş yerinde her gün biraz konuşmak, öğrenmenin en hızlı yollarından biridir.',
    'l.gossip': "Dedikodu ve sosyal medya",
    'w.roddelen': "dedikodu yapmak",
    'w.posten': "paylaşmak (internette), gönderi atmak",
    'w.groepsapp': "grup sohbeti",
    'w.socialemedia': "sosyal medya",
    'w.delen': "paylaşmak",
    'w.screenshot': "ekran görüntüsü",
    's.gossip.1': "İş arkadaşlarım hakkında dedikodu yapmam.",
    's.gossip.2': "İşten fotoğrafları internete koymam.",
    's.gossip.3': "Bunu bana kendin söylemeni tercih ederim.",
    'c.gossip.q': "Mark’ın ne yaptığını duydun mu?",
    'c.gossip.a': "Hayır, ve onun hakkında konuşmamayı tercih ederim.",
    'l.boundaries': "Sınırı aşmak",
    'w.aanraken': "dokunmak",
    'w.ongewenst': "istenmeyen",
    'w.opmerking': "söz, yorum",
    'w.intimidatie': "taciz, yıldırma",
    'w.getuige': "tanık",
    'w.grapje': "şaka",
    's.boundaries.1': "Bana dokunma.", // nieuw, nalezen ("Blijf van me af.", 4 nov 2026) // nagelezen AI 28 nov
    's.boundaries.2': "Bu sözü komik bulmuyorum.",
    's.boundaries.3': "Güven danışmanına bir şey bildirmek istiyorum.",
    'c.boundaries.q': "Bu kadar zorluk çıkarma, sadece bir şakaydı.",
    'c.boundaries.a': "Benim için şaka değildi. Durmanı istiyorum.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'c.gossip': "Dedikodu ve sosyal medya",
    'c.gossip.b': "Bir iş arkadaşının arkasından konuşmak (roddelen) ekipteki güvene zarar verir. Biriyle bir sorunun mu var? O kişiyle veya amirinle konuş. İnternette de işteki kurallar geçerlidir. İzin almadan iş arkadaşların, müşteriler veya şirket hakkında hiçbir şey paylaşma. Buna fotoğraflar, videolar ve mesajlar da dahildir. Patronun ne paylaştığını görebilir ve bu yıllarca internette kalabilir. Birçok ekibin iş için bir grup sohbeti (groepsapp) vardır: orada sadece işten konuş ve ekran görüntülerini başkalarıyla paylaşma. Bir iş arkadaşının özel şeylerini paylaşmak veya internette biriyle alay etmek de zorbalıktır.",
    'c.gossip.p': "Bunun internette olmasını istemiyorum.",
    'c.gossip.s': "Islak zeminde kaydığında bir iş arkadaşın seni videoya çekiyor. Videoyu TikTok’a koymak istiyor. Ne yaparsın?",
    'c.gossip.o1': '“Nee, dat wil ik niet” der ve videoyu silmesini istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.gossip.o2': "Zorluk çıkarmamak için güler ve paylaşmasına izin verirsin.",
    'c.gossip.o3': 'Videoyu adın olmadan paylaşmasını istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.gossip.w': 'Genelde kimse senin iznin olmadan videonu internete koyamaz. Hayır demek normaldir ve iş arkadaşları internette birbirleriyle alay ettiğinde işverenin harekete geçmek zorundadır. Yine de paylaşırsa amirine söyle.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.boundaries': "Sınırı aşmak",
    'c.boundaries.b': "Grensoverschrijdend gedrag, birinin sınırını aşan davranıştır. Örneğin: istenmeyen dokunma, cinsel sözler veya şakalar, dik dik bakmak, istenmeyen resimler, tehdit veya bağırmak. Diğer kişinin bunu “şaka olarak” söylemiş olması önemli değildir: önemli olan senin nasıl hissettiğindir. Yapabiliyorsan, durmasını istediğini açıkça söyle. Ne olduğunu, ne zaman olduğunu ve kimin gördüğünü yaz. Amirine, güven danışmanına (vertrouwenspersoon, varsa) veya HR’a söyle. İşverenin seni korumak zorundadır ve bildirdiğin için cezalandırılamazsın. Bunun bir iş arkadaşının başına geldiğini mi gördün? İyi olup olmadığını sor ve tanık olmayı teklif et.",
    'c.boundaries.p': "Durmanı istiyorum.",
    'c.boundaries.s': "Ekip liderin sık sık elini sırtına koyuyor ve “güzel” göründüğünü söylüyor. Bu seni rahatsız ediyor. Vardiyalarına o karar veriyor. Ne yaparsın?",
    'c.boundaries.o1': 'Olanları yazar ve vertrouwenspersoon ile konuşursun.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.boundaries.o2': "Vardiyalarına o karar verdiği için hiçbir şey söylemezsin.",
    'c.boundaries.o3': "Kimseye nedenini söylemeden işten ayrılırsın.",
    'c.boundaries.w': 'Bu istenmeyen bir davranıştır ve senin suçun değildir. Güven danışmanı seni gizlilik içinde dinler ve sonraki adımı seçmene yardım eder. Bildirdiğinde korunursun. HR ile de konuşabilirsin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'u.shop': 'Mağazada',
    'l.shelves': 'Raflar ve stok',
    'w.schap': 'raf (mağazada)',
    'w.vakkenvullen': 'rafları doldurmak',
    'w.voorraad': 'stok',
    'w.houdbaarheidsdatum': 'son kullanma tarihi',
    'w.prijskaartje': 'fiyat etiketi',
    'w.achteraan': 'arkada, arkaya',
    's.shelves.1': 'Yeni ürünleri arkaya koy.',
    's.shelves.2': 'Bu ürünün tarihi geçmiş.',
    's.shelves.3': 'Hâlâ stok var mı?',
    'c.shelves.q': 'Pirinci nerede bulabilirim?',
    'c.shelves.a': 'Dördüncü koridorda. Sizinle geleyim.',
    'l.checkout': 'Kasada',
    'w.klant': 'müşteri',
    'w.kassa': 'kasa',
    'w.wisselgeld': 'para üstü',
    'w.bonnetje': 'fiş',
    'w.pinnen': 'kartla ödemek',
    'w.contant': 'nakit',
    's.checkout.1': 'Kartla mı, nakit mi ödemek istersiniz?',
    's.checkout.2': 'Buyurun, para üstünüz.',
    's.checkout.3': 'Kimliğinizi görebilir miyim?',
    'c.checkout.q': 'Burada kartla ödeyebilir miyim?',
    'c.checkout.a': 'Evet, tabii, olur.',
    'u.numbers': 'Zaman, para ve ölçüler',
    'l.counting': 'Sayılar', // nieuw, nalezen // nagelezen AI 28 nov
    'w.dertien': 'on üç (13)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.dertig': 'otuz (30)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeventien': 'on yedi (17)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeventig': 'yetmiş (70)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.zevenenveertig': 'kırk yedi (47)', // nieuw, nalezen // nagelezen AI 28 nov
    'w.vierenzeventig': 'yetmiş dört (74)', // nieuw, nalezen // nagelezen AI 28 nov
    's.counting.1': 'On üç kutum var, otuz değil.', // nieuw, nalezen // nagelezen AI 28 nov
    's.counting.2': 'Yetmiş dört numaralı yer boş.', // nieuw, nalezen // nagelezen AI 28 nov
    's.counting.3': 'Rakam rakam söyleyebilir misiniz?', // nieuw, nalezen // nagelezen AI 28 nov
    'c.counting.q': 'Kaç kutu kaldı?', // nieuw, nalezen // nagelezen AI 28 nov
    'c.counting.a': 'Yetmiş. Yedi, sıfır.', // nieuw, nalezen // nagelezen AI 28 nov
    'l.hours': 'Saatler ve zaman',
    'w.uur': 'saat (60 dakika)',
    'w.minuut': 'dakika',
    'w.kwartier': 'çeyrek saat (15 dakika)',
    'w.halfuur': 'yarım saat (30 dakika)',
    'w.duren': 'sürmek',
    'w.optellen': 'toplamak (sayıları)',
    's.hours.1': 'Yedi buçukta (7.30) başlıyorum.',
    's.hours.2': 'Bugün sekiz saat çalışıyorum.',
    's.hours.3': 'Mola yarım saat sürüyor.',
    'c.hours.q': 'Saat kaçta bitiriyorsun?',
    'c.hours.a': 'Dördü çeyrek geçe bitiriyorum.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.measures': 'Para ve ölçüler',
    'w.euro': 'euro',
    'w.cent': 'sent',
    'w.kilo': 'kilo',
    'w.liter': 'litre',
    'w.meter': 'metre',
    'w.tellen': 'saymak',
    's.measures.1': 'Fiyatı altı euro elli sent.',
    's.measures.2': 'Bu kutu on kilo geliyor.',
    's.measures.3': 'Kırk kutu saydım.',
    'c.measures.q': 'O tahta ne kadar uzun?',
    'c.measures.a': 'Tahta tam iki metre uzunluğunda.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.shelves': 'Eskiler öne',
    'c.shelves.b': 'Rafları doldururken ürünlerin üzerindeki tarihe bak. Tarihi daha yakın olan ürünleri öne, yenileri arkaya koy. Müşteriler önden alır, böylece eski ürünler önce satılır. Bir ürünün tarihi geçmiş mi, ya da hasarlı mı? Onu raftan al ve ne yapacağını sor. Koridorları kutulardan ve arabalardan boş tut. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.shelves.p': 'Tarihi geçmiş ürünlerle ne yapayım?',
    'c.shelves.s': 'Rafa yeni süt koyuyorsun. Önde tarihi daha yakın olan süt var. Ne yaparsın?', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.o1': 'Yeni süt arkaya, eski süt öne.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.o2': 'Yeni süt öne, çünkü daha taze.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.o3': 'Eski sütü atarsın.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.shelves.w': 'Müşteriler önden alır. Eski ürünler önce satılınca daha az yiyecek atılır.',
    'c.checkout': 'Alkol ve tütün için kimlik',
    'c.checkout.b': '18 yaşından küçük birine alkol veya tütün satamazsın: kanun böyle. Müşterinin kaç yaşında olduğundan emin değil misin? Kimliğini iste. Birçok mağaza 25 yaşından genç görünen herkesten kimlik ister. Kimlik yok mu, ya da 18 yaşından küçük mü? O zaman satmazsın ve kibar kalırsın. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.checkout.p': 'Kimlik olmadan bunu satamam.',
    'c.checkout.s': 'Genç bir adam bira almak istiyor. Yaklaşık 17 yaşında görünüyor. 19 yaşında olduğunu söylüyor ama yanında kimliği yok. Ne yaparsın?',
    'c.checkout.o1': 'Kimlik olmadan satamayacağını söylersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.checkout.o2': '19 yaşında olduğunu söylediği için satarsın.',
    'c.checkout.o3': 'Satarsın, ama sadece bir kutu.',
    'c.checkout.w': 'Kimlik olmadan yaşını bilemezsin. 18 yaşından küçük birine alkol satmak kanuna aykırıdır ve mağaza para cezası alabilir.',
    'c.counting': 'Vijfentwintig: önce 5, sonra 20', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.b': 'Hollandacada 0’dan 12’ye kadar her sayının kendi kelimesi var: nul, een, twee, drie, vier, vijf, zes, zeven, acht, negen, tien, elf, twaalf. 13’ten 19’a kadar olan sayılar -tien ile biter: dertien, veertien, vijftien, zestien, zeventien, achttien, negentien. Onluklar -tig ile biter: twintig, dertig, veertig, vijftig, zestig, zeventig, tachtig, negentig. 21’den 99’a kadar önce son rakam söylenir: 25, vijfentwintig yani “beş ve yirmi” olur. Yani 47 zevenenveertig, 74 de vierenzeventig. Dertien ve dertig neredeyse aynı duyulur: sonuna dikkat et. Emin değil misin? Rakamları tek tek tekrar et.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.p': 'Dört, yedi? Yani kırk yedi?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.s': 'Amirin diyor ki: “Ga naar gang zevenenveertig.” Hangi koridor?', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.o1': '47 numaralı koridor.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.o2': '74 numaralı koridor.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.o3': '40 numaralı koridor.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.counting.w': '“Zevenenveertig”, “yedi ve kırk” demek: önce 7, sonra 40. Yani 47 numaralı koridor. Birçok yeni gelen 74 duyar ve yanlış koridora gider.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.hours': '“Half acht” 7.30 demek',
    'c.hours.b': 'Hollandacada “half” bir sonraki saate göre söylenir: half acht 7.30 demektir, 8.30 değil. Kwart over acht 8.15, kwart voor acht ise 7.45 demektir. Saatlerini kendin kontrol et: bitiş saati eksi başlangıç saati, eksi mola. Mola çoğu zaman ücretli değildir. Saatlerini her gün not et.',
    'c.hours.p': '“Half acht” mı? Yani sekizden yarım saat önce mi?',
    'c.hours.s': 'Amirin diyor ki: “Morgen begin je om half negen.” Yarın saat kaçta başlıyorsun?',
    'c.hours.o1': '8.30’da.',
    'c.hours.o2': '9.30’da.',
    'c.hours.o3': '8.00’de.',
    'c.hours.w': '“Half negen”, dokuza yarım saat var demektir: 8.30. Birçok yeni gelen bunun 9.30 olduğunu sanır ve bir saat geç gelir.',
    'c.measures': 'Akıllıca say, ölç, tahmin etme',
    'c.measures.b': 'Saymak için çok kutu mu var? Bir kattaki kutuları say, sonra kat sayısını. Sonra çarp: bir katta 8 kutu ve 5 kat, 40 kutu eder. Temizlik ürünlerinde, etikette yazan miktarı ölç. Fazlası daha iyi değil: cildine zarar verebilir ve para israfıdır. Bir sayıdan emin değil misin? Tekrar say ya da sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.measures.p': 'İki kere saydım.',
    'c.measures.s': 'Bir palette 6 kat var. Her katta 8 kutu var. Amirin kaç kutu olduğunu soruyor. Ne dersin?',
    'c.measures.o1': '48 kutu.',
    'c.measures.o2': '14 kutu.',
    'c.measures.o3': 'Galiba 50 civarı.',
    'c.measures.w': '8 kutuluk 6 kat, 6 çarpı 8 demek: 48. Bir katı sayıp çarpmak hızlıdır ve gerçek bir sayı tahminden iyidir.',
    'u.ai': 'Akıllı uygulamalar ve yapay zekâ',
    'l.aihelp': 'Yardımcı olarak yapay zekâ',
    'w.ai': 'yapay zekâ (AI)',
    'w.chatbot': 'sohbet robotu, chatbot (yazışabildiğin uygulama)',
    'w.antwoord': 'cevap',
    'w.meekijken': 'biriyle birlikte bakmak, birlikte kontrol etmek',
    'w.kloppen': 'doğru olmak',
    'w.zeker': 'emin, kesin',
    's.aihelp.1': 'Bu mektubu açıklayabilir misin?',
    's.aihelp.2': 'Bu cevap doğru mu?',
    's.aihelp.3': 'Benimle birlikte bir bakabilir misiniz?',
    'c.aihelp.q': 'Bunu kendin mi yazdın?',
    'c.aihelp.a': 'Evet, yapay zekânın yardımıyla yazdım.', // nieuw, nalezen // nagelezen AI 15 dec
    'l.aiprivate': 'Paylaşmadıkların',
    'w.persoonlijk': 'kişisel',
    'w.gegevens': 'bilgiler, veriler (ad, adres, numara)',
    'w.wachtwoord': 'şifre',
    'w.typen': 'yazmak (klavyeyle)',
    'w.opslaan': 'kaydetmek, saklamak',
    'w.inloggen': 'giriş yapmak (hesaba)',
    's.aiprivate.1': 'Müşterilerin isimlerini paylaşmam.',
    's.aiprivate.2': 'İşim için yapay zekâ kullanabilir miyim?',
    's.aiprivate.3': 'Şifrem gizli.',
    'c.aiprivate.q': 'Bunu sohbet robotuna yaz.',
    'c.aiprivate.a': 'Yazmasam daha iyi, içinde müşteri isimleri var.',
    'l.aifake': 'Sahte mi, gerçek mi?',
    'w.echt': 'gerçek',
    'w.stem': 'ses',
    'w.filmpje': 'video, kısa film',
    'w.ophangen': 'telefonu kapatmak',
    'w.nummer': '(telefon) numarası',
    'w.haast': 'acele',
    's.aifake.1': 'Bu gerçek mi, sahte mi?',
    's.aifake.2': 'Telefonu kapatıp kendim geri ararım.',
    's.aifake.3': 'Para göndermem.',
    'c.aifake.q': 'Merhaba, bu benim yeni numaram. Hemen biraz para gönderebilir misin?',
    'c.aifake.a': 'Önce eski numaranı arayacağım.',
    'l.aiplan': 'Bir uygulama karar verince',
    'w.planning': 'planlama, çalışma planı',
    'w.mens': 'insan',
    'w.computer': 'bilgisayar',
    'w.tempo': '(çalışma) hızı, tempo',
    'w.automatisch': 'otomatik',
    'w.besluit': 'karar',
    's.aiplan.1': 'Bu kararı kim verdi?',
    's.aiplan.2': 'Bir insanla konuşmak istiyorum.',
    's.aiplan.3': 'Çalışma planımda neden daha az saatim var?',
    'c.aiplan.q': 'Çalışma planını uygulama yaptı.',
    'c.aiplan.a': 'Bunu bir insanla konuşabilir miyim?',
    'c.aihelp': 'Yapay zekâ yardım eder, bir insan kontrol eder',
    'c.aihelp.b': 'ChatGPT gibi yapay zekâ uygulamaları ve sohbet robotları çeviri yapabilir, bir mektubu açıklayabilir ya da mesaj yazmana yardım edebilir. Bu faydalı. Ama yapay zekâ bazen hata yapar ve yine de çok emin konuşur. Konu sözleşmen, maaşın, ilaçlar ya da iş güvenliği mi? O zaman cevabı mutlaka bir insanla kontrol et. Örneğin amirinle, insan kaynaklarıyla (HR) ya da Juridisch Loket’le.',
    'c.aihelp.p': 'Bu doğru mu? Benimle birlikte bir bakabilir misiniz?',
    'c.aihelp.s': 'Bir sohbet robotuna sözleşmeni soruyorsun. Tatil parası (vakantiegeld) almadığını söylüyor. Ne yaparsın?',
    'c.aihelp.o1': 'HR’dan veya Juridisch Loket’ten kontrol etmelerini istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aihelp.o2': 'İnanırsın: sohbet robotu çok emin konuşuyor.',
    'c.aihelp.o3': 'Hiçbir şey söylemez, unutursun.',
    'c.aihelp.w': 'Sohbet robotu kurallar ve sözleşmeler konusunda yanılabilir. Hollanda’da neredeyse her çalışan tatil parası alır. Kuralları bilen bir insan bunu kontrol edebilir.',
    'c.aiprivate': 'Yazmadan önce düşün',
    'c.aiprivate.b': 'Bir sohbet robotuna yazdıkların, onu yapan şirket tarafından kaydedilip kullanılabilir. Bu yüzden BSN’ini, şifreni ya da banka bilgilerini asla yazma. Müşterilerin, hastaların ya da iş arkadaşlarının isimlerini veya fotoğraflarını, iş belgelerini de girme. Birçok işverenin yapay zekâ hakkında kuralları var. Önce işin için kullanıp kullanamayacağını sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.',
    'c.aiprivate.p': 'Bunun için yapay zekâ kullanabilir miyim?',
    'c.aiprivate.s': 'Bir sohbet robotunun bir müşteri hakkında rapor yazmasını istiyorsun. Raporda müşterinin adı ve adresi var. Ne yaparsın?',
    'c.aiprivate.o1': 'Önce sorar, adı ve adresi çıkarırsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aiprivate.o2': 'Her şeyi sohbet robotuna yazarsın: daha hızlı.',
    'c.aiprivate.o3': 'Raporu kontrol etsin diye bir arkadaşına gönderirsin.',
    'c.aiprivate.w': 'İsimler ve adresler kişisel verilerdir. Öylece başka bir şirkete gidemezler. İşverenin hangi uygulamalara izin verildiğini bilir.',
    'c.aifake': 'Sahte sesler ve videolar',
    'c.aifake.b': 'Yapay zekâyla dolandırıcılar bir sesi taklit edebilir, sahte fotoğraf ve videolar yapabilir. Patronun, bankan ya da ailenden biri gibi gelen bir arama veya mesaj sahte olabilir. Acele, para ve yeni bir numara bir aradaysa dikkatli ol. Telefonu kapat ve bildiğin numarayı kendin geri ara. Gerçek bir banka, işveren ya da polis kodlarını asla istemez.',
    'c.aifake.p': 'Telefonu kapatıp kendim geri ararım.',
    'c.aifake.s': 'Telefonun çalıyor. Tıpkı patronunun sesi gibi bir ses “Bu faturayı hemen öde, acil.” diyor. Ne yaparsın?',
    'c.aifake.o1': 'Telefonu kapatır, patronunu kendin ararsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aifake.o2': 'Hemen ödersin: sonuçta patronun.',
    'c.aifake.o3': 'Patronun ödeyebilsin diye banka kodunu verirsin.',
    'c.aifake.w': 'Bir ses yapay zekâyla taklit edilebilir. Acele ve para bir aradaysa bu bir uyarı işaretidir. Bildiğin bir numarayı geri aramak hızlı ve güvenli bir kontroldür.',
    'c.aiplan': 'Buna kim karar verdi?',
    'c.aiplan.b': 'Gittikçe daha fazla şirket kararları bir uygulamaya ya da bilgisayara bırakıyor. Örneğin çalışma planını o yapıyor ya da hızını el tarayıcısıyla ölçüyor. Hakkında hangi bilgilerin toplandığını sorabilirsin. Hakkında büyük bir karar mı var, örneğin daha az saat, bir uyarı ya da işten çıkarılma? Kimin karar verdiğini sor. Bu kararı tek başına bir bilgisayar mı verdi? O zaman bir insanın tekrar kontrol etmesini ve açıklamasını isteyebilirsin. Kendi saatlerini not et. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.',
    'c.aiplan.p': 'Bir insan buna bir bakabilir mi?',
    'c.aiplan.s': 'Planlama uygulaması gelecek ay sana çok daha az saat veriyor. Kimse nedenini söylemiyor. Ne yaparsın?',
    'c.aiplan.o1': 'Bir insanın bunu açıklamasını istersin.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aiplan.o2': 'Kabul edersin: uygulama hep haklıdır.',
    'c.aiplan.o3': 'Uygulamadaki sohbet robotuna nedenini sorarsın.', // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.aiplan.w': 'Uygulamalar hata yapar ve senin hakkında her şeyi bilmez. Açıklama isteyebilirsin, bir insan da buna tekrar bakabilir.',
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'u.kas': "Serada", // nagelezen (2e lezing)
    'l.harvest': "Hasat ve ayıklama", // nagelezen (2e lezing)
    'w.kas': "sera", // nagelezen (2e lezing)
    'w.gewas': "ürün (yetişen bitkiler)", // nagelezen (2e lezing)
    'w.rij': "sıra (bitki sırası)", // nagelezen (2e lezing)
    'w.oogsten': "hasat etmek", // nagelezen (2e lezing)
    'w.sorteren': "ayıklamak, sınıflandırmak", // nagelezen (2e lezing)
    'w.krat': "kasa", // nagelezen (2e lezing)
    's.harvest.1': "Serada çalışıyorum.", // nagelezen (2e lezing)
    's.harvest.2': "Hangi sıradan başlıyorum?", // nagelezen (2e lezing)
    's.harvest.3': "Kasa dolu.", // nagelezen (2e lezing)
    'c.harvest.q': "Kaç sıra yaptın?", // nagelezen (2e lezing)
    'c.harvest.a': "Dört sıra yaptım. İki tane daha yapmam lazım.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.greensafe': "Serada güvenlik", // nagelezen (2e lezing)
    'w.spuitmiddelen': "tarım ilaçları (bitkiler için kimyasallar)", // nagelezen (2e lezing)
    'w.bespoten': "ilaçlanmış (tarım ilacıyla)", // nagelezen (2e lezing)
    'w.plukkar': "toplama arabası", // nagelezen (2e lezing)
    'w.bukken': "eğilmek", // nagelezen (2e lezing)
    'w.drinken': "içmek", // nagelezen (2e lezing)
    'w.hitte': "sıcak (hava çok sıcak olduğunda)", // nagelezen (2e lezing)
    's.greensafe.1': "Bu sera ilaçlandı mı?", // nagelezen (2e lezing)
    's.greensafe.2': "Biraz su içmeye gidiyorum.", // nagelezen (2e lezing)
    's.greensafe.3': "Toplama arabası nerede?", // nagelezen (2e lezing)
    'c.greensafe.q': "Üç numaralı serada çalışabilir miyim?", // nagelezen (2e lezing)
    'c.greensafe.a': "Hayır, henüz değil. Az önce ilaçlandı.", // nagelezen (2e lezing)
    'c.harvest': "Tempo ve parça başı ücret", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.harvest.b': "Serada çoğu zaman sabit bir tempoda (tempo) çalışırsın. Bazı işverenler kasa, sıra veya kilo başına öder: buna parça başı ücret (stukloon) denir. Parça başı ücrette bile çalıştığın her saat için en az asgari ücreti kazanmalısın. Tutarı rijksoverheid.nl sitesinden kontrol et. Her gün saatlerini ve kasalarını not et ve maaş bordronla karşılaştır. Hızlı çalışmak iyidir, ama güvenli çalışmak önce gelir. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.harvest.p': "Bugün kaç kasa yaptım?", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.harvest.s': "Sana kasa başına ödeme yapılıyor. Bu hafta saat başına asgari ücretten daha az kazanıyorsun. Ne yaparsın?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.o1': "Kendi saat ve kasa listeni gösterirsin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.o2': "Hiçbir şey söylemez, daha hızlı çalışırsın.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.o3': "Kabul edersin: parça başı ücrette bu normaldir.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.harvest.w': "Parça başı ücrette de çalıştığın her saat için en az asgari ücreti almalısın. Kendi saat ve kasa listen, ne yaptığını göstermene yardım eder. Düzeltilmezse yardım iste.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe': "Sıcak ve tarım ilaçları", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.b': "Serada hava çok sıcak olabilir, ilkbaharda da. Sık sık su iç, susamadan önce de, ve molalarını serin bir yerde ver. Başın mı dönüyor, miden mi bulanıyor ya da başın mı ağrıyor? Dur ve birine söyle. Bitkiler bazen kimyasallarla ilaçlanır (spuitmiddelen). Az önce ilaçlanmış bir seranın kapısında çoğu zaman bir uyarı levhası olur. Amirin tekrar güvenli olduğunu söyleyene kadar içeri girme. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.p': "Bu serada artık çalışabilir miyim?", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.s': "Bu sabah bir sera ilaçlandı. Kapıda bir uyarı levhası var. Bir iş arkadaşın diyor ki: “Hadi, sadece bir dakika.” Ne yaparsın?", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.o1': "Girmez, ne zaman güvenli olacağını sorarsın.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.o2': "Hızlıca girer ve nefesini tutarsın.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.o3': "Girersin, sonra ellerini iyice yıkarsın.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.w': "Tarım ilaçları hiçbir koku almasan da cildine, gözlerine ve akciğerlerine zarar verebilir. İlaçlamadan sonra tekrar içeri girmeden önce bir bekleme süresi vardır. Bu sürenin ne zaman bittiğini amirin bilir.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): Getallen en gegevens (u.data), l.permit, l.kids, l.body, l.jobends and their tips (30 October 2026).
    'u.data': "Sayılar ve bilgiler",
    'l.details': "Kişisel bilgilerin",
    'w.voornaam': "ad",
    'w.achternaam': "soyadı",
    'w.spellen': "harf harf söylemek (harfleri tek tek söylemek)",
    'w.telefoonnummer': "telefon numarası",
    'w.geboortedatum': "doğum tarihi",
    'w.formulier': "form (doldurulacak bir kâğıt veya sayfa)",
    's.details.1': "Bunu harf harf söyleyebilir misiniz?",
    's.details.2': "Yeni telefon numaramı bildiriyorum.",
    's.details.3': "Bu form Vergi Dairesi (Belastingdienst) için.",
    'c.details.q': "Soyadın ne?",
    'c.details.a': "Haddad. Harf harf söyleyeyim mi?",
    'l.dates': "Günler ve tarihler",
    'w.maandag': "pazartesi",
    'w.week': "hafta",
    'w.maand': "ay",
    'w.volgendeweek': "gelecek hafta",
    'w.vorigeweek': "geçen hafta",
    'w.totenmet': "… dahil (son gün de sayılır)",
    's.dates.1': "Pazartesiden perşembeye kadar (perşembe dahil) çalışabilirim.",
    's.dates.2': "Gelecek hafta dört gün çalışıyorum.",
    's.dates.3': "Geçen hafta kırk saat çalıştım.",
    'c.dates.q': "Bugün tarih ne?",
    'c.dates.a': "Bugün 3 Haziran Pazartesi.",
    'l.permit': "Belgeler, uyum ve işin", // nagelezen AI 22 nov
    'w.papieren': "belgeler (evraklar)", // nagelezen AI 22 nov
    'w.werkvergunning': "çalışma izni", // nagelezen AI 22 nov
    'w.werknemer': "işçi, çalışan (bir işveren için çalışırsın)", // nagelezen AI 22 nov
    'w.zzper': "serbest çalışan (kendi hesabına çalışırsın)", // nagelezen AI 22 nov
    'w.inburgering': "uyum süreci (yeni gelenler için kurs ve sınavlar)", // nagelezen AI 22 nov
    'w.taalles': "dil dersi", // nagelezen AI 22 nov
    's.permit.1': "Belgelerimle burada çalışabilir miyim?", // nagelezen AI 22 nov
    's.permit.2': "Ben işçi miyim, serbest çalışan mı?", // nagelezen AI 22 nov
    's.permit.3': "Çağrı üzerine çalışıyorum.", // nagelezen AI 22 nov
    'c.permit.q': "Salı günü çalışabilir misin?", // nagelezen AI 22 nov
    'c.permit.a': "Hayır, o gün dil dersim var. Çarşamba olur.", // nagelezen AI 22 nov
    'l.kids': "Çocuklar ve iş", // nagelezen AI 22 nov
    'w.zwanger': "hamile", // nagelezen AI 22 nov
    'w.kinderopvang': "çocuk bakımı, kreş", // nagelezen AI 22 nov
    'w.ophalen': "almak (gidip birini almak)", // nagelezen AI 22 nov
    'w.ziekkind': "hasta bir çocuk", // nagelezen AI 22 nov
    'w.ouderschapsverlof': "ebeveyn izni", // nagelezen AI 22 nov
    'w.zorgverlof': "bakım izni (hasta bir aile üyesine bakmak için izin)", // nagelezen AI 22 nov
    's.kids.1': "Çocuğum hasta. Onu almaya gitmem gerekiyor.", // nagelezen AI 22 nov
    's.kids.2': "Acil durum izni alabilir miyim?", // nagelezen AI 22 nov
    's.kids.3': "İşverenim maaşımı ödemeye devam ediyor mu?", // nagelezen AI 22 nov
    'c.kids.q': "Neden şimdi gitmen gerekiyor?", // nagelezen AI 22 nov
    'c.kids.a': "Kreş aradı. Oğlumun ateşi var.", // nagelezen AI 22 nov
    'l.body': "Vücut ve ağrı", // nagelezen AI 22 nov
    'w.hoofd': "baş, kafa", // nagelezen AI 22 nov
    'w.rug': "sırt", // nagelezen AI 22 nov
    'w.arm': "kol", // nagelezen AI 22 nov
    'w.hand': "el", // nagelezen AI 22 nov
    'w.buik': "karın", // nagelezen AI 22 nov
    'w.oog': "göz", // nagelezen AI 22 nov
    's.body.1': "Elim ağrıyor.", // nagelezen AI 22 nov
    's.body.2': "Kendimi iyi hissetmiyorum.", // nagelezen AI 22 nov
    's.body.3': "Kolumun üstüne düştüm.", // nagelezen AI 22 nov
    'c.body.q': "Neren ağrıyor?", // nagelezen AI 22 nov
    'c.body.a': "Sırtım. Ağır bir koli kaldırdım.", // nagelezen AI 22 nov
    'l.jobends': "İşin bittiğinde", // nagelezen AI 22 nov
    'w.eindafrekening': "son hesap (iş bittiğinde aldığın son ödeme)", // nagelezen AI 22 nov
    'w.opzeggen': "feshetmek (bir sözleşmeyi), iptal etmek", // nagelezen AI 22 nov
    'w.uitschrijven': "kaydını sildirmek (adını bir listeden çıkarmak)", // nagelezen AI 22 nov
    'w.sleutel': "anahtar", // nagelezen AI 22 nov
    'w.verhuizen': "taşınmak (başka bir eve)", // nagelezen AI 22 nov
    'w.busje': "minibüs", // nagelezen AI 22 nov
    's.jobends.1': "Tatil param ve izin günlerimin parası bana ödenecek mi?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    's.jobends.2': "Juridisch Loket’ten tavsiye alıyorum.", // nagelezen AI 22 nov
    's.jobends.3': "Yeni sağlık sigortamı kendim ayarlıyorum.", // nagelezen AI 22 nov
    'c.jobends.q': "İşin cuma günü bitiyor. O zaman evden de çıkman gerekiyor.", // nagelezen AI 22 nov
    'c.jobends.a': "Kira sözleşmemin ihbar süresi ne kadar?", // nagelezen AI 22 nov
    'c.details': "Bilgilerini doğru ver", // nagelezen AI 22 nov
    'c.details.b': "Bir işe başlarken bilgilerini verirsin. Yani adını, adresini, telefon numaranı, doğum tarihini ve BSN’ni. Adını yavaşça, harf harf söyle. Sonra adını sözleşmende ve maaş bordronda kontrol et. Adında veya BSN’nde bir hata, maaşında veya vergide sorun çıkarabilir. Yeni adres ya da telefon numarası mı? İşverenine söyle.", // nagelezen AI 22 nov
    'c.details.p': "Harf harf söyleyeyim: A, L, I.", // nagelezen AI 22 nov
    'c.details.s': "Ajans telefonda soyadını yazıyor. Yanlış yazdıklarını duyuyorsun. Ne yaparsın?", // nagelezen AI 22 nov
    'c.details.o1': "Adını yavaşça harf harf söyler ve geri okumalarını istersin.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.details.o2': "Hiçbir şey söylemezsin: adındaki küçük bir hata önemli değil.", // nagelezen AI 22 nov
    'c.details.o3': "Telefonu kapatır ve hatayı sonra bulmalarını umarsın.", // nagelezen AI 22 nov
    'c.details.w': "Adın sözleşmende, maaş bordronda ve kimliğinde aynı olmalı. O zaman maaşın ve vergin doğru olur. Harf harf söylemek ve geri okutmak hızlı bir kontroldür.", // nagelezen AI 22 nov
    'c.dates': "Tarihler: önce gün gelir", // nagelezen AI 22 nov
    'c.dates.b': "Hollandacada gün aydan önce gelir: 3-6, 3 Haziran demektir, 6 Mart değil. “Tot en met”, son günün de sayıldığı anlamına gelir. Günler ve aylar küçük harfle yazılır: maandag, juni. Bir tarihten emin değil misin? Sor ve tekrar et.", // nagelezen AI 22 nov
    'c.dates.p': "3 Haziran’ı mı kastediyorsun?", // nagelezen AI 22 nov
    'c.dates.s': "Çalışma programında şöyle yazıyor: “Vrij: 3-6 tot en met 5-6”. Ne zaman izinlisin?", // nagelezen AI 22 nov
    'c.dates.o1': "3, 4 ve 5 Haziran’da.", // nagelezen AI 22 nov
    'c.dates.o2': "Sadece 3 ve 4 Haziran’da.", // nagelezen AI 22 nov
    'c.dates.o3': "6 Mart’tan 6 Mayıs’a kadar.", // nagelezen AI 22 nov
    'c.dates.w': "Önce gün, sonra ay gelir: 3-6, 3 Haziran demektir. “Tot en met”, 5 Haziran’ın da sayıldığı anlamına gelir, yani üç gün izinlisin.", // nagelezen AI 22 nov
    'c.permit': "İş ve uyum", // nagelezen AI 22 nov
    'c.permit.b': "Uyum sürecini (inburgering) yapman mı gerekiyor? İşverenine söyle ve belediyeye (gemeente) çalıştığını bildir. Dil derslerinin çalışma programına uyup uymayacağını erkenden sor. Burada çalışıp çalışamayacağından emin değil misin? Başlamadan önce kontrol et, örneğin IND’de, UWV’de veya VluchtelingenWerk’te. Bu iş için serbest çalışan (zzp’er) olarak kayıt olmanı mı istiyorlar? Önce tavsiye al. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nagelezen AI 22 nov
    'c.permit.p': "Salı günleri dil dersim var. Bunu çalışma programımda dikkate alabilir misiniz?", // nagelezen AI 22 nov
    'c.permit.s': "Dil dersin salı sabahı. Yeni programına göre o saatte çalışıyorsun. Ne yaparsın?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.o1': "Amirinden programı değiştirmesini istersin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.o2': "Derse gitmezsin: iş önce gelir.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.o3': "Salı günleri evde kalır ve hiçbir şey söylemezsin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.permit.w': "Uyum süreci de bir yükümlülüktür. Birçok işveren erkenden öğrenirse yardım eder. Belediye (gemeente) de planını işine göre ayarlamana yardım edebilir.", // nagelezen AI 22 nov
    'c.kids': "Çocuğun hasta", // nagelezen AI 22 nov
    'c.kids.b': "Çocuğun aniden mi hastalandı? Hemen işverenine söyle. İlk saatler veya günler için acil durum izni (calamiteitenverlof) alabilirsin ve işverenin maaşını ödemeye devam eder. Çocuğunun daha uzun süre bakıma mı ihtiyacı var? O zaman bakım izni (zorgverlof) isteyebilirsin. Hamile misin? İşverenin seni bu yüzden işten çıkaramaz. Doğum izni ve ebeveyn izni (ouderschapsverlof) hakkında zamanında bilgi al. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nagelezen AI 22 nov
    'c.kids.p': "Çocuğum hasta. Bugün erken çıkabilir miyim?", // nagelezen AI 22 nov
    'c.kids.s': "Kreş (kinderopvang) seni işte arıyor. Çocuğunun ateşi var ve eve gitmesi gerekiyor. Ne yaparsın?", // nagelezen AI 22 nov
    'c.kids.o1': "Amirine söyler, acil durum izni istersin.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.kids.o2': "Tek kelime etmeden çıkar, yarın açıklarsın.", // nagelezen AI 22 nov
    'c.kids.o3': "İşte kalır, çocuğunu vardiyan bitene kadar bekletirsin.", // nagelezen AI 22 nov
    'c.kids.w': "Hasta bir çocuk evde acil bir durumdur. Önce amirine söylersen işi planlayabilir. Acil durum izni böyle anlar içindir.", // nagelezen AI 22 nov
    'c.body': "Ne olduğunu ve neresinin ağrıdığını söyle", // nagelezen AI 22 nov
    'c.body.b': "Doktorda ne olduğunu ve neresinin ağrıdığını söyle. Örneğin: “Ik ben gevallen. Mijn arm doet pijn.” Ağrının ne zamandır olduğunu da söyle. Neyin olduğunu tahmin etmek zorunda değilsin: bunu doktor kontrol eder. İşte mi oldu? Aynı gün amirine de söyle.", // nagelezen AI 22 nov
    'c.body.p': "Düştüm. Kolum ağrıyor.", // nagelezen AI 22 nov
    'c.body.s': "İşte ağır bir koli kaldırdın. Şimdi sırtın çok ağrıyor. Aile hekimindesin (huisarts). Ne söylersin?", // nagelezen AI 22 nov
    'c.body.o1': "Neresinin ağrıdığını ve ne olduğunu: ağır bir koli kaldırdığını.", // nagelezen AI 22 nov
    'c.body.o2': "Sadece kendini kötü hissettiğini, başka bir şey değil.", // nagelezen AI 22 nov
    'c.body.o3': "İnternette bulduğun bir hastalığın adını.", // nagelezen AI 22 nov
    'c.body.w': "Neresinin ağrıdığını ve ne olduğunu söylersen doktor seni daha hızlı anlar. Ne olduğunu doktor kontrol eder. İşte mi oldu? Amirine de söyle.", // nagelezen AI 22 nov
    'c.jobends': "İşin bitiyor: başka ne bitiyor?", // nagelezen AI 22 nov
    'c.jobends.b': "İşin bittiğinde son hesabını (eindafrekening) kontrol et. Kullanmadığın izin günleri ve tatil paran genelde bununla birlikte ödenir. Ajans üzerinden olan konut, sağlık sigortası veya minibüs aynı anda bitebilir. Kendi sağlık sigortanı zamanında ayarla. Kira sözleşmenin kendi kuralları var: evden çıkmadan önce tavsiye al. Taşınıyor musun ya da Hollanda’dan mı ayrılıyorsun? Belediyeye (gemeente) bildir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nagelezen AI 22 nov
    'c.jobends.p': "Son hesabımı ne zaman alırım?", // nagelezen AI 22 nov
    'c.jobends.s': "İşin cuma günü bitiyor. Sağlık sigortan ajans üzerinden. Ne yaparsın?", // nagelezen AI 22 nov
    'c.jobends.o1': "Ne zaman bittiğini sorar, zamanında kendi sigortanı yaptırırsın.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.jobends.o2': "Hiçbir şey: sigorta kendiliğinden devam eder.", // nagelezen AI 22 nov
    'c.jobends.o3': "Hastalanana kadar bekler, o zaman ayarlarsın.", // nagelezen AI 22 nov
    'c.jobends.w': "Ajans üzerinden olan sigorta çoğu zaman işin bittiğinde biter. Hollanda’da yaşıyor veya çalışıyorsan genelde sağlık sigortası yaptırman zorunludur. Zamanında ayarlarsan sigortasız kalmazsın.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026): nieuw, nalezen.
    'u.finish': "İşini bitirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'l.workorder': "İş emri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkbon': "iş emri (görevinin yazılı olduğu kâğıt ya da uygulama)", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.lezen': "okumak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aantal': "sayı, adet (kaç tane)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.materiaal': "malzeme (iş için gereken şeyler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klaarleggen': "hazırlamak (gereken şeyleri hazır koymak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handtekening': "imza", // nieuw, nalezen // nagelezen AI 28 nov
    's.workorder.1': "Önce iş emrini okuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workorder.2': "Bu sayı doğru mu?", // nieuw, nalezen // nagelezen AI 28 nov
    's.workorder.3': "Malzemeyi hazırlıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workorder.q': "Ne yapman gerektiğini biliyor musun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workorder.a': "Neredeyse. İş emrindeki bu kelime ne demek?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.handover': "Bitti mi, daha bitmedi mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opruimen': "toplamak, ortalığı düzeltmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nakijken': "kontrol etmek (işe bir kez daha bakmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afmelden': "işi bitirdiğini bildirmek (işin bittiğini söyleyip çıkmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kapot': "bozuk, kırık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opslot': "kilitli", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijzonderheid': "kapı", // nieuw, nalezen // nagelezen AI 28 nov
    's.handover.1': "Yerimi topluyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.handover.2': "İşimi kontrol edebilir misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.handover.3': "Patronuma işi bitirdiğimi bildiriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handover.q': "Her şey bitti mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.handover.a': "Neredeyse. Dört numaralı oda kilitliydi.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.tech': "Atölyede", // nieuw, nalezen // nagelezen AI 28 nov
    'l.workshop': "Atölye aletleri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gereedschap': "aletler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zagen': "testereyle kesmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slijpen': "taşlamak (metali makineyle düzeltmek ya da kesmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vonk': "kıvılcım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gehoorbescherming': "kulak koruyucu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lawaai': "gürültü (çok yüksek ses)", // nieuw, nalezen // nagelezen AI 28 nov
    's.workshop.1': "Aletler nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    's.workshop.2': "Taşlama yaparken kulak koruyucu takıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workshop.3': "Kıvılcımlara dikkat et!", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workshop.q': "Neden gözlük takıyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workshop.a': "Testereyle keserken gözüme parçacıklar kaçabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.power': "Önce elektriği kes", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stroom': "elektrik, akım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kabel': "kablo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stekker': "fiş", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderspanning': "gerilim altında (elektrik var)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spanningsloos': "gerilimsiz, güvenli (elektrik yok)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.elektricien': "elektrikçi", // nieuw, nalezen // nagelezen AI 28 nov
    's.power.1': "Burada hâlâ elektrik var mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.power.2': "Bu kablo bozuk.", // nieuw, nalezen // nagelezen AI 28 nov
    's.power.3': "Elektrik kesilene kadar bekliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.power.q': "Şu lambayı değiştirebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.power.a': "Elektrik kesik mi? Değilse elektrikçiyi beklerim.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.garage': "Oto serviste", // nieuw, nalezen // nagelezen AI 28 nov
    'l.garage': "Lastik, yağ ve lift", // nieuw, nalezen // nagelezen AI 28 nov
    'w.band': "lastik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.olie': "yağ", // nieuw, nalezen // nagelezen AI 28 nov
    'w.accu': "akü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.monteur': "tamirci, oto teknisyeni", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hefbrug': "araç lifti (arabayı yukarı kaldırır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lek': "patlak, sızdıran (hava ya da su kaçıyor)", // nieuw, nalezen // nagelezen AI 28 nov
    's.garage.1': "Lastik patlak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.garage.2': "Yeni yağ nerede duruyor?", // nieuw, nalezen // nagelezen AI 28 nov
    's.garage.3': "Araba liftte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.garage.q': "Bu arabanın lastiklerini değiştirebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.garage.a': "Evet. Kış lastikleri nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.carjob': "Karar müşterinin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.proefrit': "test sürüşü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rijbewijs': "ehliyet", // nieuw, nalezen // nagelezen AI 28 nov
    'w.akkoord': "kabul, tamam (bir şeye evet diyorsun)", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.kosten': "masraflar (ödenmesi gereken para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.repareren': "tamir etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderdeel': "parça (araba ya da makine parçası)", // nieuw, nalezen // nagelezen AI 28 nov
    's.carjob.1': "Müşteri masrafları onaylıyor mu?", // nieuw, nalezen // nagelezen AI 28 nov
    's.carjob.2': "Bu parça bozuk.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carjob.3': "Test sürüşü yapabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carjob.q': "Frenler de kötü. Onları hemen yapar mısın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carjob.a': "Önce şefe sorarım. Müşterinin onay vermesi lazım.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.stage': "Staj yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'l.placement': "Stajın", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stage': "staj (bir şirkette öğreniyorsun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.praktijkopleider': "işyeri eğitmeni (şirkette sana yol gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stagebegeleider': "okulun staj danışmanı (okul adına sana yol gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pok': "staj sözleşmesi (sen, okul ve şirket imzalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.school': "okul", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leerbedrijf': "eğitim veren işyeri (öğrencilerin öğrenebildiği şirket)", // nieuw, nalezen // nagelezen AI 28 nov
    's.placement.1': "Stajımı bir depoda yapıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.placement.2': "İşyeri eğitmenim kim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.placement.3': "Staj sözleşmesini daha imzalamadım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.placement.q': "Stajına ne zaman başlıyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.placement.a': "Pazartesi. Önce staj sözleşmesini imzalıyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.review': "Stajın hakkında geri bildirim", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beoordeling': "değerlendirme (ne kadar iyi yaptığın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leerdoel': "öğrenme hedefi (öğrenmek istediğin şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorbeeld': "örnek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.portfolio': "portfolyo (işlerini ve kanıtlarını koyduğun dosya)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cijfer': "not", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verslag': "rapor (işin hakkında bir yazı)", // nieuw, nalezen // nagelezen AI 28 nov
    's.review.1': "Neyi daha iyi yapabilirim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.review.2': "Bir örnek verebilir misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.review.3': "Değerlendirmem gelecek hafta.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.review.q': "Daha hızlı çalışman lazım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.review.a': "Tamam. Nasıl daha hızlı olacağını gösterebilir misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    'u.society': "Hollanda’da hayata katılmak", // nieuw, nalezen // nagelezen AI 28 nov
    'l.council': "Belediye ve oy vermek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stemmen': "oy vermek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verkiezing': "seçim", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gemeenteraad': "belediye meclisi (şehrin hakkında karar verir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parlement': "parlamento (yasaları yapar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stempas': "oy kartı (oy vermek için gereken kart)", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.burgemeester': "belediye başkanı", // nieuw, nalezen // nagelezen AI 28 nov
    's.council.1': "Oy verebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.council.2': "Oy kartım postayla geldi.", // nieuw, nalezen // nagelezen AI 28 nov
    's.council.3': "Belediye meclisi mahallem hakkında karar veriyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.council.q': "Çarşamba günü oy vermeye gidiyor musun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.council.a': "Evet. Oy kartım ve kimliğim yanımda.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.police': "Polis ve hakların", // nieuw, nalezen // nagelezen AI 28 nov
    'w.agent': "polis memuru", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boete': "para cezası (ceza olarak ödemen gereken para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezwaar': "itiraz (katılmadığını yazılı olarak söylüyorsun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rechter': "hâkim", // nieuw, nalezen // nagelezen AI 28 nov
    'w.advocaat': "avukat", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wet': "yasa, kanun", // nieuw, nalezen // nagelezen AI 28 nov
    's.police.1': "Para cezası aldım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.police.2': "İtiraz etmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.police.3': "Bir avukatla konuşmak istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.police.q': "Kimlik belgenizi görebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.police.a': "Evet, buyurun. Ne oldu?", // nieuw, nalezen // nagelezen AI 28 nov
    'u.online': "İş yerinde internet", // nieuw, nalezen // nagelezen AI 31 okt
    'l.login': "Giriş yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitloggen': "çıkış yapmak (hesaptan)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.account': "hesap", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherm': "ekran", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vergrendelen': "kilitlemek (ekranı ya da telefonu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gebruikersnaam': "kullanıcı adı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inlogcode': "giriş kodu (SMS ya da uygulamayla gelen kod)", // nieuw, nalezen // nagelezen AI 28 nov
    's.login.1': "Şifremi unuttum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.login.2': "Her zaman çıkış yapıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.login.3': "DigiD’mi kimseye vermem.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.login.q': "Giriş yapabiliyor musun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.login.a': "Hayır, şifrem çalışmıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.phish': "Sahte e-postalar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afzender': "gönderen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klikken': "tıklamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijlage': "ek dosya", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verdacht': "şüpheli", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ictafdeling': "bilgi işlem bölümü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wijzigen': "değiştirmek", // nieuw, nalezen // nagelezen AI 28 nov
    's.phish.1': "Bu e-posta şüpheli.", // nieuw, nalezen // nagelezen AI 28 nov
    's.phish.2': "Ek dosyayı açmıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.phish.3': "Şifremi hemen değiştiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phish.q': "Bağlantıya tıkladın mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phish.a': "Evet. Bilgi işlemi arıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mychoice': "Neyde iyiyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'w.goedin': "bir şeyde iyi olmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kiezen': "seçmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beroep': "meslek, iş türü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijbaan': "yan iş (okulun yanında küçük bir iş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nauwkeurig': "dikkatli ve titiz", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meeloopdag': "gözlem günü (birinin yanında bir gün işe gittiğin gün)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mychoice.1': "Ellerimle iyi çalışabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mychoice.2': "İnsanlarla çalışmayı severim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mychoice.3': "İşi görmek için bir gün yanınızda olabilir miyim?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'c.mychoice.q': "Neyde iyisin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mychoice.a': "İnsanlara iyi bakabilirim. Evde anneme bakıyorum.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'l.nextstep': "Entree’den sonra", // nieuw, nalezen // nagelezen AI 28 nov
    'w.niveau2': "seviye 2 (mbo’nun bir sonraki seviyesi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.startkwalificatie': "temel yeterlilik (mbo seviye 2 ya da daha yüksek diploma)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bbl': "bbl (bir şirkette çalışıp haftada yaklaşık bir gün okula gidiyorsun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorstromen': "devam etmek (daha yüksek bir seviyeye)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanmelden': "kaydolmak (bir okula ya da kursa)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opendag': "açık gün (bir okulu ziyaret edebilirsin)", // nieuw, nalezen // nagelezen AI 28 nov
    's.nextstep.1': "Entree’den sonra seviye 2’ye geçmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nextstep.2': "Hem çalışmak hem okumak istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nextstep.3': "Açık gün ne zaman?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nextstep.q': "Entree’den sonra ne yapacaksın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nextstep.a': "bbl yapmak istiyorum. Böylece hem çalışırım hem öğrenirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.email': "İş yerine yazmak", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'w.mail': "e-posta", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderwerp': "konu (e-postanın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beste': "sevgili, sayın (mektubun ya da e-postanın başında)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beleefd': "kibar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nalezen': "tekrar okumak (göndermeden önce kontrol etmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.versturen': "göndermek", // nieuw, nalezen // nagelezen AI 28 nov
    's.email.1': "Konu kısmına ne yazayım?", // nieuw, nalezen // nagelezen AI 28 nov
    's.email.2': "E-postamı bir kez daha okuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.email.3': "E-postayı yarın gönderiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.email.q': "İzin günün hakkındaki e-postayı gönderdin mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.email.a': "Daha değil. Önce bir daha okuyacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.budget': "Her ay paran", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastelasten': "sabit giderler (kira, sigorta, telefon: her ay)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sparen': "para biriktirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.abonnement': "abonelik (her ay ödüyorsun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterafbetalen': "sonra ödemek (şimdi al, sonra öde)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedenktijd': "cayma süresi (fikrini değiştirme süresi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.garantie': "garanti (çalışmalı, yoksa tamir edilir)", // nieuw, nalezen // nagelezen AI 28 nov
    's.budget.1': "Önce sabit giderleri ödüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.budget.2': "Her ay biraz para biriktiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.budget.3': "Bu aboneliği iptal ediyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.budget.q': "Bu telefonu şimdi al, sonra öde!", // nieuw, nalezen // nagelezen AI 28 nov
    'c.budget.a': "Hayır, teşekkürler. Sonra ödemek de borçtur.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.healthy': "İşe hazır ve formda", // nieuw, nalezen // nagelezen AI 22 nov
    'w.slapen': "uyumak", // nieuw, nalezen // nagelezen AI 22 nov
    'w.ontbijt': "kahvaltı", // nieuw, nalezen // nagelezen AI 22 nov
    'w.bewegen': "hareket etmek, aktif olmak", // nieuw, nalezen // nagelezen AI 22 nov
    'w.moe': "yorgun", // nieuw, nalezen // nagelezen AI 22 nov
    'w.drugs': "uyuşturucu", // nieuw, nalezen // nagelezen AI 22 nov
    'w.somber': "moralsiz, çökkün (uzun süre üzgün)", // nieuw, nalezen // nagelezen AI 22 nov
    's.healthy.1': "Bugün çok yorgunum.", // nieuw, nalezen // nagelezen AI 22 nov
    's.healthy.2': "Her zaman önce kahvaltı yaparım.", // nieuw, nalezen // nagelezen AI 22 nov
    's.healthy.3': "Molada biraz yürüyüş yapıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.q': "Hap ister misin? Uyanık kalırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.a': "Hayır, teşekkürler. Bir şeyin etkisi altında çalışmam.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder': "Önce oku, sonra başla", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.b': "Başlamadan önce iş emrini (werkbon) ya da uygulamadaki görevi oku. Adresi, görevi ve şeylerin sayısını kontrol et. Bir şey net değil mi? Başlamadan önce sor, yarıda değil. Sonra aletlerini ve malzemeyi hazırla. Bu zaman kazandırır ve daha az hata yaparsın. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.p': "İş emrinde on koli yazıyor. Doğru mu?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.s': "İş emrinde şöyle yazıyor: 3 numaralı odayı boya. İş arkadaşın 5 numaralı oda olduğunu söylüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.o1': "Amirine hangi odanın doğru olduğunu sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.o2': "3 numaralı odayı boyarsın, çünkü iş emrinde öyle yazıyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.o3': "İki odayı da boyarsın, böylece emin olursun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workorder.w': "İki şey birbirini tutmuyorsa, başlamadan önce kontrol edersin. Kısa bir soru, işi baştan yapmaktan daha az zaman alır.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover': "Neyin bittiğini, neyin bitmediğini söyle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.b': "Durduğunda işin bitmiş olmaz. Önce yerini ve aletlerini topla. Sonra birinden işini kontrol etmesini iste. Amirine neyin bittiğini, neyin bitmediğini söyle. Bir şey ters mi gitti ya da bir şey mi bozuk? Bunu şimdi söyle, yarın değil. İşi bitirdiğini bildirmek de işinin bir parçası. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.p': "Dört numaralı oda daha bitmedi. Kapı kilitliydi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.s': "Beş oda temizledin. 4 numaralı oda kilitliydi. Vardiyan bitiyor. Ne yaparsın?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.o1': "Amirine 4 numaralı odanın bitmediğini söylersin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.o2': "Eve gidersin: 4 numaralı oda kilitliydi, bu senin suçun değil.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.o3': "Listeye “hepsi bitti” yazarsın.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.handover.w': "Amirin işi planlar. 4 numaralı odanın bitmediğini bilirse, başka birini gönderebilir. Böylece hiçbir müşteri kirli bir oda bulmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop': "Gözler, kulaklar ve yangın", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.b': "Taşlama, kesme ve delme kıvılcım, küçük parçalar ve çok gürültü yapar. Kısa bir iş için bile koruyucu gözlük ve kulak koruyucu tak. Çok gürültü olduğunda, işverenin sana kulak koruyucu vermek zorundadır. Kıvılcımlar yangın çıkarabilir. Kaynak için ya da yanabilen şeylerin yakınında taşlama için ek kurallar var (heet werk): başlamadan önce sor. İşten sonra metal parçalarını topla. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.p': "Taşlama yapacağım. Kulak koruyucu nerede?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.s': "Küçük bir metal parçasını taşlaman gerekiyor. Bir dakika sürüyor. Koruyucu gözlüğün diğer odada. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.o1': "Bir dakika da olsa önce gözlüğünü alırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.o2': "Gözlerin yarı kapalı taşlarsın, nasılsa çabuk biter.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.o3': "Öbür elini gözlerinin önüne tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.w': "Gözüne giren bir kıvılcım ya da metal parçası gözüne kalıcı zarar verebilir. Bu bir saniyede olabilir. Koruyucu gözlük kısa bir işte bile yardımcı olur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power': "Elektrik: asla öylece değil", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.b': "Gerilim altındaki (onder spanning) bir şeyde asla çalışma. Önce eğitimli bir iş arkadaşı orayı güvenli hâle getirir: elektriği keser ve kontrol eder. Bunu sadece doğru eğitimi alan kişiler yapabilir. Bozuk bir kablo ya da fiş mi görüyorsun? Onu kullanma ve hemen amirine söyle. Elektriğin kesik olduğundan emin değil misin? O zaman elektrik vardır. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.p': "Bozuk bir kablo görüyorum. Kim bakabilir?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.s': "Bir lamba asman gerekiyor. Bir iş arkadaşın diyor ki: “Elektrik kesik, sanırım.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.o1': "Eğitimli bir iş arkadaşından elektriğin kesik olduğunu kontrol etmesini istersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.o2': "Başlarsın, ama kablolara dokunurken kalın eldiven giyersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.o3': "Elektriğin kesik olduğunu kontrol etmek için ışığı açıp kapatırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.w': "Elektrikte “sanırım” yeterli değildir. Elektrik çarpması seni öldürebilir. Eğitimli bir iş arkadaşı elektrik olmadığını kontrol eder, sonra başlayabilirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage': "Arabanın altında güvenlik", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.b': "Sadece kriko üzerinde duran bir arabanın altına asla girme. Araba liftte ya da sehpalar üzerinde sağlam durmalı. Dökülen yağ zemini kaygan yapar: hemen temizle. Eski yağ, aküler ve temizlik ürünleri tehlikeli atıktır. Bunlar özel bir yere gider, asla normal çöpe ya da gidere değil. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.p': "Yerde yağ var. Temizliyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.s': "Sadece kriko üzerinde duran bir arabanın altına bakman gerekiyor. Bir iş arkadaşın diyor ki: “Sorun yok, çabuk ol.” Ne yaparsın?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.o1': "Lifti ya da sehpaları beklersin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.o2': "Altına hızlıca girersin, bacakların dışarıda.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.o3': "İş arkadaşından arabayı tutmasını istersin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.garage.w': "Kriko kayabilir. Araba çok ağırdır ve altından hızlı çıkamazsın. Sehpalar ya da lift arabayı yerinde tutar.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob': "Ek iş mi? Önce müşteriye sor", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.b': "İş emrinde yazandan fazla sorun mu buluyorsun? Onları öylece tamir etme. Müşteri önce ek işi ve masrafları onaylamalı. Amirin ya da servis danışmanı müşteriyi arar. Test sürüşü sadece izinle ve sadece geçerli bir ehliyetle yapılır. Ne yaptığını ve hangi parçaları kullandığını yaz. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.p': "Bir sorun daha görüyorum. Müşteriyi kim arayacak?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.s': "Bir arabanın yağını değiştiriyorsun. Frenler de kötü. Bir saat içinde hazır olmalı. Ne yaparsın?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.carjob.o1': "Müşteriyi araması için amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.o2': "Güvenlik için frenleri de tamir edersin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.carjob.o3': "Hiçbir şey söylemezsin: iş emrinde yoklar.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.carjob.w': "Müşteri öder, bu yüzden müşteri karar verir. Onun onayı olmadan servis öylece ek iş yapamaz. Kötü frenler tehlikelidir, bu yüzden söylemek önemlidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement': "Önce imzala, sonra başla", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.b': "Entree’de bir şirkette çok şey öğrenirsin: bu senin stajındır (stage ya da bpv). Başlamadan önce sen, okul ve şirket bir sözleşme imzalarsınız: POK. Şirkette işyeri eğitmenin (praktijkopleider) sana yardım eder. Okulda staj danışmanın (stagebegeleider) sana yardım eder. Hasta mısın? Başlama saatinden önce şirketi ara ve okula da haber ver. Kurallar okuldan okula değişir: staj danışmanına sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.p': "Ancak staj sözleşmesi imzalanınca başlarım.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.s': "Şirket yarın başlamanı istiyor. POK daha imzalanmadı. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.o1': "Staj danışmanından önce POK’u halletmesini istersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.o2': "Yarın başlarsın, POK’u vaktin olunca imzalarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.o3': "Başlarsın, ama şimdilik okula bir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.w': "POK’ta ne öğrendiğin ve sana kimin yardım ettiği yazar. İmzalı bir POK olmadan stajın diploman için sayılmayabilir. Bu yüzden başlamadan önce imzalarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review': "Geri bildirim iste, bir de örnek", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.b': "Stajda insanlar sana neyin iyi gittiğini ve neyin daha iyi olabileceğini söyler: geri bildirim (feedback). Bu normaldir ve öğrenmene yardım eder. Anlamadın mı? Bir örnek iste. Sen de geri bildirim iste, örneğin haftada bir. Stajında gerçekten bir sorun mu var? Önce işyeri eğitmeninle konuş. İşe yaramıyor mu? O zaman okuldaki staj danışmanına git.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.p': "Ne iyi gitti, ne daha iyi olabilir?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.s': "İşyeri eğitmenin diyor ki: “Daha dikkatli çalışman lazım.” Ne demek istediğini bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.o1': "Neyi farklı yapman gerektiğine dair bir örnek istersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.o2': "Evet dersin ve kendin anlayacağını umarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.o3': "Hiçbir şey ters gitmesin diye bundan sonra çok daha yavaş çalışırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.w': "Bir örnekle neyi değiştireceğini bilirsin. Sormak, öğrenmek istediğini gösterir. Eğitmenler bunu sever.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council': "Kim oy verebilir?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.b': "Hollanda’da kimin karar vereceğini oy vererek seçersin. Belediye meclisi (gemeenteraad) senin şehrin hakkında karar verir. Tweede Kamer bütün ülke için yasaları yapar. Hollanda vatandaşlığın varsa 18 yaşından itibaren bütün seçimlerde oy verebilirsin. Belediye meclisi için daha çok kişi oy verebilir. Burada yaşayan başka bir AB ülkesinden insanlar oy verebilir. AB dışından insanlar 5 yıl yasal oturumdan sonra oy verebilir. Belediye (gemeente) sana bir oy kartı (stempas) gönderir. Onu kimliğinle birlikte götür. Oy verip veremeyeceğinden emin değil misin? Belediyeye sor.", // nagelezen AI 22 nov
    'c.council.p': "Belediye meclisi için oy verebilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.s': "Faslısın ve altı yıldır Hollanda vatandaşlığı olmadan burada yasal olarak yaşıyorsun. Hangisi doğru?", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.council.o1': "Belediye meclisi için oy verebilirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.o2': "Tweede Kamer için de oy verebilirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.o3': "Hollanda pasaportu olmadan oy veremezsin.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.council.w': "5 yıl yasal oturumdan sonra belediye meclisi için oy verebilirsin. Tweede Kamer için Hollanda vatandaşlığı gerekir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police': "Kimliğin ve hakların", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.b': "14 yaşından itibaren polis isterse kimliğini göstermek zorundasın. Bu yüzden onu hep yanında taşı. Örneğin belediyeden ya da UWV’den bir mektup mu aldın? İçindeki karara katılmıyor musun? O zaman yazılı olarak itiraz edebilirsin (bezwaar maken). Bunu mektuptaki tarihten önce yap. Polis ve hâkim herkese eşit davranmak zorundadır. Gözaltına mı alındın? Avukat isteyebilirsin. Juridisch Loket ücretsiz danışmanlık verir.", // nagelezen AI 22 nov
    'c.police.p': "Bu karara katılmıyorum. İtiraz ediyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.s': "Belediyeden bir mektup alıyorsun. Onların kararına katılmıyorsun. Mektupta altı haftan olduğu yazıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.o1': "Tarihten önce bir itiraz mektubu yazarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.o2': "Onları bir kez ararsın ve seni geri aramalarını beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.o3': "Beklersin: altı hafta sonra kendiliğinden biter.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.w': "İtiraz yazılı olarak, mektuptaki tarihten önce yapılır. O tarihten sonra çoğu zaman çok geçtir. Juridisch Loket onu yazmana yardım edebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login': "Girişin sadece senin", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.b': "Şifren ve DigiD’n sadece senin için. Onları kimseye verme, işverenine ya da bir iş arkadaşına bile. Ortak bir bilgisayarda işin bitince her zaman çıkış yap. Kısa bir süre mi uzaklaşıyorsun? Ekranını kilitle. Şifreni mi unuttun? Bilgi işlem bölümünden (ICT-afdeling) yenisini iste. Bilgisayar kuralları şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu bilgi işlem bölümüne sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.p': "Biraz uzaklaşıyorum. Ekranımı kilitliyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.s': "Amirin, evraklarını hızlıca halletmek için DigiD’ni ve şifreni istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.o1': "Hayır dersin, o yardım ederken girişi kendin yaparsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.o2': "Bu seferlik verirsin, çünkü o senin şefin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.o3': "Sonra kullanabilsin diye bir kâğıda yazarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.w': "DigiD’nle biri vergilerini, yardımlarını ve sağlık belgelerini görüp değiştirebilir. O sadece senin için. Girişi kendin yapıp birinin sana yardım etmesine izin verebilirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish': "Acele ve bir düğme mi? Tıklama", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.b': "Sahte bir e-posta (phishing) çoğu zaman gerçek gibi görünür. Hızlı davranmanı ister: “Hesabınız bugün kapatılacak!” Göndereni kontrol et. Beklemediğin bir bağlantıya tıklama ve beklemediğin bir eki açma. Gerçek siteye ya da uygulamaya kendin git. Yine de tıkladın mı? Şifreni hemen değiştir ve bilgi işlem bölümünü ara. Bu utanılacak bir şey değil: ne kadar erken bilirlerse o kadar iyi. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.p': "Şüpheli bir bağlantıya tıkladım.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.s': "Bir e-postadaki bağlantıya tıkladın ve şifreni yazdın. Sonra e-postanın sahte olduğunu görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.o1': "Şifreni değiştirir ve bilgi işlem bölümünü ararsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.o2': "Başka kimse tıklamasın diye e-postayı silersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.o3': "Bir şey ters gidecek mi diye bir gün beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.w': "Şifrenle başka biri işinin sistemlerine girebilir. Şifreni hızlıca değiştirip bilgi işlem bölümüne haber verirsen, bunu zamanında durdurabilirler.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice': "Güçlü yönlerin önemli", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.b': "Neyde iyisin? İşi, okulu ve evi düşün. Ailene bakmak, bir yan iş ya da gönüllü çalışma da sayılır. Neyi seversin, neyi sevmezsin? Hangi işin sana uyduğunu bilmiyor musun? Bir gün birinin yanında işe gitmek iste (meeloopdag). Okuldaki danışmanın seçmene yardım edebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.p': "İnsanlarla iyi geçinebilirim. Evde çok yardım ederim.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.s': "Okulda sana soruyorlar: “Neyde iyisin?” Hiç maaşlı bir işin olmadı. Ne dersin?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.o1': "Evde iyi yaptığın şeyleri, örneğin başkalarına bakmayı.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.o2': "Henüz bilmediğini, çünkü hiç işin olmadığını.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.o3': "Her işi yapabileceğini, gerçekten her şeyi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.w': "Evde kazandığın beceriler de sayılır. Bakım, planlama ve yardım, işverenlerin ihtiyaç duyduğu becerilerdir. Ne yaptığını bir örnekle anlat.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep': "Entree’den sonra: seviye 2 ya da iş", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.b': "Entree diplomasıyla mbo’nun seviye 2’sine geçebilirsin. Seviye 2 ya da daha yüksek bir diploma, temel yeterliliktir (startkwalificatie). İş bulmana ve işini korumana yardım eder. Bbl’de bir şirkette çalışır ve haftada yaklaşık bir gün okula gidersin. Bunun için bir işe ya da bir çalış-öğren yerine (leerwerkbaan) ihtiyacın var. Bir açık güne git ve okuldaki danışmanınla konuş.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nextstep.p': "Entree’den sonra seviye 2’ye geçebilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.s': "Entree diploman var. Bir şirket sana eğitimsiz bir iş teklif ediyor. Sen de öğrenmeye devam etmek istiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.o1': "Şirkete bbl yeri olup olmadığını sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.o2': "İşi alırsın ve öğrenmeyi tamamen bırakırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.o3': "Bir okul seni arayana kadar evde beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.w': "bbl ile hem çalışır hem öğrenirsin. Para kazanırsın ve seviye 2 diploması alırsın. Birçok şirket bunu sever.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email': "Kısa bir e-posta: kim, ne, ne zaman", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.b': "İşe yazılan e-posta kısa ve kibardır. Bir selamla başla, örneğin “Beste Karin,”. Sonra ne istediğini ve ne zaman istediğini yaz. Bir selam ve tam adınla bitir. Kısa bir konu yaz, örneğin “Vrij op vrijdag”. Göndermeden önce e-postanı tekrar oku.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.p': "Sevgili Karin, cuma günü izin alabilir miyim? Selamlar, Ali Haddad", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.s': "Gelecek cuma izin istiyorsun. Amirine hangi e-posta en iyisi?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.o1': "“Beste Karin, mag ik vrijdag vrij? Groet, Ali Haddad”", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.o2': "“Vrijdag ben ik er niet.” (selamsız ve adın olmadan).", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.o3': "Haftan hakkında uzun bir e-posta, soru en sonda.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.w': "İyi bir e-postada bir selam, net bir soru ve adın olur. Böylece amirin hızlıca cevap verebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget': "Önce sabit giderler", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.b': "Maaşını aldığında önce sabit giderleri öde: kira, sigorta ve telefon. Her ay küçük bir miktar biriktirmeye çalış, 10 euro bile olsa. Şimdi al, sonra öde de bir borçtur. İnternetten bir şey mi aldın? O zaman genelde 14 gün içinde vazgeçebilirsin. Fişi sakla: garanti için ona ihtiyacın var.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.p': "Şimdi ödemeyi tercih ederim. Böylece borcum olmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.s': "Bugün maaşını alıyorsun. Yeni ayakkabı istiyorsun, kiran da daha ödenmedi. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.o1': "Önce kirayı ödersin, sonra ne kaldığına bakarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.o2': "Ayakkabıları alırsın, kirayı sonra ödersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.o3': "Ayakkabıları “şimdi al, sonra öde” ile alırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.w': "Kira, sigorta ve telefon her ay tekrar gelir. Önce bunları ödersen, ne kadar paran kaldığını bilirsin. Böylece borca girmezsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy': "Uyku, beslenme ve uyuşturucuya hayır", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.healthy.b': "Yeterince uyuduğunda daha iyi ve daha güvenli çalışırsın, geç bir vardiyadan sonra da. Kahvaltı yap ve gün içinde su iç. Molada hareket et, örneğin kısa bir yürüyüş yap. Alkol ya da uyuşturucunun etkisi altında çalışmak tehlikelidir ve çoğu işveren bunu yasaklar. Uzun süredir moralin mi bozuk, ya da içmeyi veya kullanmayı bırakamıyor musun? Aile hekiminle (huisarts) konuş. Sana yardım edebilir ve bunu gizli tutar.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.p': "Uzun süredir moralim bozuk. Randevu alabilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.s': "Bu gece gece vardiyan var. Bir iş arkadaşın uyanık kalman için sana bir hap veriyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.o1': "Hayır dersin ve vardiyadan önce birkaç saat uyursun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.o2': "Yarım hap alırsın, bu tehlikeli değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.o3': "Alırsın, ama işte kimseye söylemezsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.w': "Bir iş arkadaşından gelen haplar uyuşturucu olabilir. Seni hasta edebilir ya da işte hata yaptırabilir. Uyku, uyanık kalmanın güvenli yoludur.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.food': "Gıdayla çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mes': "bıçak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snijhandschoen': "kesilmeye dayanıklı eldiven (kesiklere karşı bir eldiven)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vriescel': "dondurucu oda (çok soğuk bir oda)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sieraden': "takılar (yüzük, saat, küpe)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pleister': "yara bandı (küçük bir kesik için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vlees': "et", // nieuw, nalezen // nagelezen AI 28 nov
    's.food.1': "Takılarımı çıkarıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.food.2': "Kesilmeye dayanıklı eldivenler nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    's.food.3': "Dondurucu odada kalın bir mont giyiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.food.q': "Bandı neden şimdi temizliyoruz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.food.a': "Sırada kuruyemişsiz bir ürün var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.food': "Temiz eller, güvenli gıda", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.b': "Gıdayla çalışmanın sıkı hijyen kuralları vardır: bone, temiz iş kıyafeti, yıkanmış eller ve takı yok. Bu kurallar herkes için aynıdır. Senin hakkında bir şey söylemezler: yiyeceği, onu yiyecek insanlar için güvenli tutarlar. Bıçakla çalışırken her zaman kesilmeye dayanıklı eldivenini tak. Soğuk bir odada veya dondurucu odada sana verilen sıcak kıyafetleri giy ve molanda ısın. Hasta mısın, ya da elinde bir yara mı var? İşe başlamadan önce bunu bildir. O zaman özel bir yara bandı ya da bir süreliğine başka bir iş alabilirsin. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.p': "Elimde küçük bir kesik var. Bir yara bandı alabilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.s': "Evde parmağını biraz kestin. Bugün etle çalışıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.o1': "Amirine söyler ve bir yara bandı istersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.o2': "Hiçbir şey söylemezsin: sadece küçük bir kesik.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.o3': "Kimse görmesin diye üstüne eldiven giyersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.w': "Küçük bir yara yiyeceğe mikrop bulaştırabilir. Bildirdiğinde özel bir yara bandı ya da bir süreliğine başka bir iş alabilirsin. Bildirmek normaldir: kimse seni bunun için suçlamaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.delivery': "Taşımacılık ve teslimat", // nieuw, nalezen // nagelezen AI 28 nov
    'l.parcel': "Paket teslimatı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pakket': "paket", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestelbus': "kamyonet (dağıtım aracı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezorgen': "teslim etmek (müşteriye götürmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inladen': "yüklemek (eşyaları araca koymak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanbellen': "kapı zilini çalmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewijs': "kanıt (ne olduğunu gösteren bir şey)", // nieuw, nalezen // nagelezen AI 28 nov
    's.parcel.1': "Her paketi okutuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.parcel.2': "Müşteri evde değil.", // nieuw, nalezen // nagelezen AI 28 nov
    's.parcel.3': "Komşularınız için bir paket alır mısınız?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.parcel.q': "Bu paket benim mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.parcel.a': "Evet. Buraya imza atar mısınız lütfen?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.road': "Yolda güvenli ve adil", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rijden': "araç sürmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwaar': "ağır", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steekwagen': "yük arabası (ağır kutular için iki tekerlekli el arabası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.route': "güzergâh (gittiğin yol)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loondienst': "maaşlı çalışan (bir patron için çalışır ve maaş alırsın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bepalen': "belirlemek (nasıl yapılacağını söylemek)", // nieuw, nalezen // nagelezen AI 28 nov
    's.road.1': "Bu paket çok ağır. Yük arabasını getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.road.2': "Yol kaygan. Yavaş sürüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.road.3': "Güzergâhımı ve saatlerimi kim belirliyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.road.q': "Bugün bir sefer daha yapabilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.road.a': "Hayır, o zaman molama vaktim kalmaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.parcel': "Evde yok ya da paket hasarlı", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.b': "Müşteri evde değil mi? Şirketinin kurallarına uy: komşuları dene ya da paketi geri götür. Müşteri istemediyse paketi öylece kapının önüne bırakma. Bir paket hasarlı ya da ıslak mı? Hiçbir sorun yokmuş gibi teslim etme. Kanıt olarak bir fotoğraf çek ve bunu barkod okuyucuda ya da uygulamada bildir. Bir sorun hakkında dürüst olmak, onu saklamaktan her zaman daha iyidir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.p': "Bu paket hasarlı. İşte bir fotoğraf.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.s': "Müşteri evde değil, komşular da yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.o1': "“Evde yok” diye okutur ve paketi geri götürürsün.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.o2': "“Teslim edildi” diye okutur ve kapının önüne bırakırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.o3': "Kimse görmesin diye çöp kutusunun arkasına saklarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.w': "“Teslim edildi” diye okutulan bir paket gerçekten müşteride olmalıdır. Gerçekte ne olduysa onu okutursan, müşteri paketi sonra alabilir ve kimse onu kaybettiğini düşünmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road': "Yolda güvenlik ve adil çalışma", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.b': "Araç sürerken telefonunu asla elinde tutma: bu yasaktır. Navigasyon için bir telefon tutucu kullan. Yoğun bir günde de molalarını ver. Ağır bir paket mi? Yük arabasını kullan ya da birlikte kaldırın. Buz ya da kar mı var? Yavaş sür: geç varmak kazadan iyidir. Bazı şirketler serbest çalışan (zelfstandig) olarak çalıştığını söyler. Ama saatlerini, güzergâhını ve kıyafetlerini kim belirliyor? Bunların hepsini şirket belirliyorsa, aslında maaşlı çalışan (in loondienst) olabilirsin. O zaman çoğu zaman daha fazla hakkın olur, örneğin hastayken ücret almak. Bu konuda daha fazlası “Belgeler, uyum ve işin” dersinde. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.p': "Şimdi molamı veriyorum. Sonra yoluma devam edeceğim.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.s': "Şirket sana serbest çalışan diyor. Ama saatlerini, güzergâhını ve kıyafetlerini o belirliyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.o1': "Tavsiye istersin: belki de maaşlı çalışansın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.o2': "Hiçbir şey yapmazsın: sözleşmede serbest çalışan yazıyor, o hâlde öyledir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.o3': "Aynı parayı kazanmak için daha çok saat çalışırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.w': "Önemli olan, sadece sözleşmedeki kelime değil, gerçekte nasıl çalıştığındır. Şirket nasıl, ne zaman ve nerede çalışacağını belirliyorsa, çoğu zaman maaşlı çalışansın. O zaman daha fazla hakkın olur.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.feelwell': "İşte iyi hissetmek", // nieuw, nalezen // nagelezen AI 22 nov
    'w.werkdruk': "iş yükü baskısı (az zamanda çok iş)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.wakkerliggen': "uyanık yatmak (uyuyamıyorsun)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.ploegendienst': "vardiyalı çalışma (sırayla sabah, akşam ve gece vardiyası)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.heimwee': "sıla hasreti (evini özlemek)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.familie': "aile", // nieuw, nalezen // nagelezen AI 22 nov
    'w.alleen': "yalnız", // nieuw, nalezen // nagelezen AI 22 nov
    's.feelwell.1': "Vardiyalı çalışma yüzünden kötü uyuyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    's.feelwell.2': "Çok fazla. Tek başıma başaramıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    's.feelwell.3': "Memleketimi özledim. Ailem çok uzakta.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.q': "İyi misin?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a': "Pek iyi değil. Geceleri sık sık uyuyamıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell': "Çok mu fazla? Tek başına yapmak zorunda değilsin", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.b': "Herkes bazen yorgun, stresli ya da üzgün hisseder. Çok fazla iş (werkdruk), vardiyalı çalışma yüzünden kötü uyku ya da aileni özlemek her şeyi ağırlaştırabilir. Bunu tek başına taşımak zorunda değilsin ve “bu çok fazla” demek zayıflık değildir. Güvendiğin biriyle konuş. Örneğin amirin, işyeri hekimi (bedrijfsarts) ya da aile hekimin (huisarts). Ya da şirketinde varsa güven danışmanı (vertrouwenspersoon). İşyeri hekimiyle bir görüşmeyi kendin de isteyebilirsin. Doktorlar ne söylediğini patronuna anlatmaz. İntihar etmeyi mi düşünüyorsun, ya da biri için endişeleniyor musun? 113’ü ara (ücretsiz, gece gündüz) ya da 113.nl’de sohbet et.", // nagelezen AI 22 nov
    'c.feelwell.p': "Pek iyi değilim. Seninle biraz konuşabilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.s': "Haftalardır kötü uyuyorsun ve iş çok fazla. Kendini çok yorgun hissediyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.o1': "Amirine ya da işyeri hekimine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.o2': "Hiçbir şey söylemez, daha çok ve daha hızlı çalışırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.o3': "Evde kalır, kimseye nedenini söylemezsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.w': "Bunu erken söylemek zayıflık değildir. O zaman birlikte bir çıkış yolu arayabilirsiniz, örneğin başka vardiyalar. Bunu tek başına yapmak zorunda değilsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.sick': "Hastalık", // nieuw, nalezen // nagelezen AI 22 nov
    'l.backtowork': "Hastalıktan sonra işe dönüş", // nieuw, nalezen // nagelezen AI 22 nov
    'w.opbouwen': "kademeli artırmak (yavaş yavaş, adım adım)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.halvedagen': "yarım günler (günün sadece bir kısmında çalışırsın)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.lichtwerk': "hafif iş (ağır olmayan)", // nieuw, nalezen // nagelezen AI 22 nov
    'w.zwaarwerk': "ağır iş", // nieuw, nalezen // nagelezen AI 22 nov
    'w.herstellen': "iyileşmek, yeniden sağlığına kavuşmak", // nieuw, nalezen // nagelezen AI 22 nov
    'w.welkomterug': "tekrar hoş geldin", // nieuw, nalezen // nagelezen AI 22 nov
    's.backtowork.1': "Yarım günlerle başlıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    's.backtowork.2': "Hafif işi artık yapabiliyorum. Ağır işi henüz değil.", // nieuw, nalezen // nagelezen AI 22 nov
    's.backtowork.3': "İşyeri hekimi diyor ki: yavaş yavaş artır.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.q': "Tekrar hoş geldin! Daha iyi misin?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a': "Evet, daha iyiyim. Kendimi zorlamıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork': "Adım adım geri dönmek", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.b': "İyileştin mi? İşverenine yeniden çalışabileceğini bildir (betermelden). Daha uzun bir hastalıktan sonra çoğu zaman adım adım başlarsın: önce daha az saat ya da daha hafif iş. İşyeri hekimi (bedrijfsarts) neler yapabileceğin konusunda tavsiye verir. Daha uzun süre mi hastaydın? O zaman sen ve işverenin dönüşün için birlikte bir plan yaparsınız. Bu yasadır (Wet verbetering poortwachter). Neler yapabildiğini ve neleri henüz yapamadığını açıkça söyle. Hangi hastalığı geçirdiğini iş arkadaşlarına söylemek zorunda değilsin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.p': "Bunu artık yapabiliyorum. Şunu henüz yapamıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.s': "Üç hafta hastaydın. Döndüğün ilk gün amirin senden ağır kutuları kaldırmanı istiyor. İşyeri hekimi dedi ki: şimdilik sadece hafif iş. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.o1': "Şimdi hafif iş yapabildiğini ve neyi henüz yapamadığını sakince söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.o2': "Yine de kutuları kaldırırsın: zorluk çıkarmak istemiyorsun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.o3': "Tek kelime etmeden eve gidersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.w': "Amirin geri dönmeni istiyor, hem de sağlıklı olarak. Neler yapabildiğini açıkça söylersen, işi planlayabilir. Çok erken çok fazla iş yapmak seni yeniden hasta edebilir.", // nieuw, nalezen // nagelezen AI 22 nov

    'l.measure': "Ölçmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolmaat': "şerit metre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.waterpas': "su terazisi (bir şeyin düz olup olmadığını gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meten': "ölçmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rechtlijn': "düz (eğri değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plank': "tahta, kalas", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schroef': "vida", // nieuw, nalezen // nagelezen AI 28 nov
    's.measure.1': "Bu tahta ne kadar uzun?", // nieuw, nalezen // nagelezen AI 28 nov
    's.measure.2': "Duvar düz değil.", // nieuw, nalezen // nagelezen AI 28 nov
    's.measure.3': "İki kez ölçüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.measure.q': "Genişliği ne kadar olmalı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.measure.a': "Doksan santimetre. Not alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.measure': "İki kez ölç, bir kez kes", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.b': "Şantiyede ölçüler çoğu zaman milimetre olarak söylenir. Yani “dokuz yüz”, 90 santimetre demek olabilir. Emin değil misin? Sor: “Bu milimetre mi, santimetre mi?” Sayıyı tekrar et ve yaz. Kesmeden ya da delmeden önce iki kez ölç: kısa kesilen tahta kısa kalır. Hata mı yaptın? Hemen söyle. O zaman ekip bunu hâlâ düzeltebilir ve daha ucuza gelir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.p': "Bu milimetre mi, santimetre mi?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.s': "İş arkadaşın bir ölçü söylüyor. İyi duymadın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.o1': "Sayıyı tekrar eder ve doğru mu diye sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.o2': "Tahtayı, duyduğunu sandığın ölçüye göre kesersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.o3': "Kendisi gelip bakana kadar beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.w': "Yanlış bir ölçü malzeme ve zaman kaybettirir. Sayıyı tekrar etmek iki saniye sürer ve şantiyede herkes bunu yapar.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.siteday': "Düzenli bir şantiye", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bouwplaats': "şantiye", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitvoerder': "şantiye şefi (şantiyedeki amir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.keet': "şantiye barakası (mola ve toplantılar için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afval': "atık, çöp", // nieuw, nalezen // nagelezen AI 28 nov
    'w.container': "konteyner (atık için çok büyük bir kutu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.struikelen': "tökezlemek (bir şeye takılıp düşmek)", // nieuw, nalezen // nagelezen AI 28 nov
    's.siteday.1': "Atık konteynere atılır.", // nieuw, nalezen // nagelezen AI 28 nov
    's.siteday.2': "Şantiye şefi barakada.", // nieuw, nalezen // nagelezen AI 28 nov
    's.siteday.3': "Dikkat, burada ayağın takılabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.siteday.q': "Bu tahtalar nereye gidecek?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.siteday.a': "Bu tahtalar girişteki konteynere gidecek.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.siteday': "Düzenli şantiye, güvenli şantiyedir", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.b': "Şantiyede ortalığı toplamak işin bir parçasıdır, herkes için. Ortada duran tahtalar, kablolar ve atıklar insanların takılıp düşmesine yol açar. Bu yüzden kendi yerini sadece gün sonunda değil, gün içinde de topla. Atıklar ayrılır: ahşap, taş ve metal çoğu zaman ayrı konteynerlere gider. Hangisi olduğundan emin değil misin? Sor. Dışarı çıkmış bir çivi ya da kapağı olmayan bir çukur mu görüyorsun? Güvenli bir şekilde yapabiliyorsan düzelt, ya da şantiye şefine (de uitvoerder) söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.p': "Burayı topluyorum. Böylece kimse takılıp düşmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.s': "Yolun üstünde çivili tahtalar duruyor. Senin değiller. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.o1': "Onları kenara çekersin ya da şantiye şefine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.o2': "Üstlerinden atlarsın: senin tahtaların değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.o3': "Beklersin: başka biri toplar.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.w': "Herkes aynı yolları kullanır. Tehlikeyi gören bir şey yapar: şantiyede bu normaldir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.shifts': "Vardiyanı devretmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vroegedienst': "sabah vardiyası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.latedienst': "akşam vardiyası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nachtdienst': "gece vardiyası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overdracht': "devir teslim (sonraki vardiyaya ne olduğunu anlatırsın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aflossen': "birinin yerini almak (sıradaki kişi gelir, sen gidebilirsin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teamleider': "ekip lideri", // nieuw, nalezen // nagelezen AI 28 nov
    's.shifts.1': "Bu hafta akşam vardiyasındayım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shifts.2': "Benim yerimi kim alacak?", // nieuw, nalezen // nagelezen AI 28 nov
    's.shifts.3': "İki numaralı makine arıza yaptı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shifts.q': "Vardiyanda bir şey oldu mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shifts.a': "Evet. Bant yarım saat durdu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shifts': "Sonraki vardiyaya anlat", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.b': "Bir fabrika çoğu zaman gece gündüz, vardiyalarla çalışır. Vardiyanın sonunda yerini bir iş arkadaşın alır. Öylece gitme: iş arkadaşın gelene kadar bekle. Ne olduğunu birkaç kelimeyle anlat: bir arıza, hatalı bir ürün, bitmemiş bir iş. Birçok şirkette bunun için bir liste ya da ekran da vardır. Aktarmadığın bir sorun sonraki vardiyada geri gelir ve o zaman kimse nedenini bilmez. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.p': "Makine arıza yaptı. Şimdi yine çalışıyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.s': "Vardiyan bitti. İş arkadaşın beş dakika gecikti. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.o1': "Beklersin ve ekip liderine haber verirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.o2': "Eve gidersin: vardiyan bitti.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.o3': "Makineyi durdurur ve gidersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.w': "Çalışan bir makine tek başına bırakılamaz. Bekleyip haber verirsen iş güvenli şekilde devam eder ve ekip lideri sorunu çözebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.signals': "Gördüğünü söyle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.duizelig': "başı dönen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.misselijk': "midesi bulanan (kusacak gibi hissedersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.benauwd': "nefesi daralan", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koorts': "ateş (yüksek vücut ısısı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verward': "kafası karışık (kişi nerede olduğunu bilmiyor)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.anders': "farklı (normaldeki gibi değil)", // nieuw, nalezen // nagelezen AI 28 nov
    's.signals.1': "Hanımefendinin başı dönüyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.signals.2': "Beyefendi bugün yemek yemiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.signals.3': "Gelip bir bakabilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.signals.q': "Bay Jansen nasıl?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.signals.a': "Kafası karışık. Bu dünkünden farklı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.signals': "Danışanı her gün sen görürsün", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.b': "Çoğu zaman bir danışanı en çok gören kişi sensin. Bu yüzden bir şey farklı olduğunda ilk sen fark edersin: daha az yemek, daha çok ağrı, kafa karışıklığı, nefes darlığı. Ne olduğunu bilmek zorunda değilsin. Ne gördüğünü ve ne zaman gördüğünü söyle. Aynı gün hemşireye anlat ve görevinse yaz. Ciddi mi görünüyor? Bekleme: hemen hemşireyi ara. Bir kez fazla haber vermek, bir kez eksik haber vermekten iyidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.p': "Hanımefendi yemek yemiyor ve başı dönüyor. Bu normalden farklı.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.s': "Bir danışan bugün sessiz ve yemek yemek istemiyor. Normalde çok konuşur. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.o1': "Gördüğünü bugün hemşireye söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.o2': "Birkaç gün beklersin: belki geçer.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.o3': "Ona dolaptan bir hap verirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.w': "Küçük bir değişiklik bir hastalığın ilk işareti olabilir. Ne olduğuna sen karar vermezsin: hemşire karar verir. Ama ancak sen söylersen bir şey yapabilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.transfer': "Birinin kalkmasına yardım etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tillift': "kaldırma lifti (insanı kaldıran bir makine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rollator': "tekerlekli yürüteç", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bed': "yatak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opstaan': "kalkmak, ayağa kalkmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gaanzitten': "oturmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorzichtig': "dikkatli, nazik", // nieuw, nalezen // nagelezen AI 28 nov
    's.transfer.1': "Kalkmanıza yardım edeceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.transfer.2': "Biraz oturmak ister misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.transfer.3': "Önce kaldırma liftini getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.transfer.q': "Hanımefendiyi yataktan kaldırabilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.transfer.a': "Tek başıma olmaz. Kaldırma liftini getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.transfer': "Önce söyle, sonra yardım et", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.b': "Bir danışana dokunmadan önce ne yapacağını söyle: “Ik help u nu met opstaan.” O zaman danışan korkmaz ve sana yardımcı olabilir. Danışanın hâlâ yapabildiği şeyleri kendisinin yapmasına izin ver: bu onu güçlü tutar. Bir insanı tek başına kaldırma. Orada bulunan yardımcı araçları, örneğin kaldırma liftini kullan ve sana gösterildiği gibi çalış. Henüz gösterilmedi mi? Önce sor. Belin bütün çalışma hayatın boyunca sana lazım. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.p': "Şimdi kalkmanıza yardım edeceğim. Hazır mısınız?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.s': "Bir danışan yataktan kalkmak istiyor. Kaldırma liftini kullanmayı henüz öğrenmedin. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.o1': "Lifti bilen bir iş arkadaşına sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.o2': "Onu kendin kaldırırsın: ağır değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.o3': "Lifti denersin: zor olamaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.w': "Bir insanı yanlış kaldırmak danışana da senin beline de zarar verebilir. Bir iş arkadaşına sormak birkaç dakika sürer. Bir düşme aylar sürebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.dishes': "Bulaşık yıkamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwas': "bulaşık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vaatwasser': "bulaşık makinesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bord': "tabak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glas': "bardak, cam", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestek': "çatal bıçak takımı (bıçak, çatal ve kaşık)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afdrogen': "kurulamak (bezle)", // nieuw, nalezen // nagelezen AI 28 nov
    's.dishes.1': "Bulaşık makinesi bitti.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dishes.2': "Dikkat, bir bardak kırıldı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dishes.3': "Temiz çatal bıçak kalmadı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dishes.q': "Temiz bardak kaldı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dishes.a': "Evet, hemen getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dishes': "Cam kırıldı: hemen söyle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.b': "Mutfakta cam kırılır. Bu normaldir ve kimse buna kızmaz. Ama hemen, yüksek sesle ve açıkça söyle: “Glas!” Parçaları çıplak elle toplama: fırça kullan. Cam yiyeceğin yakınına ya da buzun içine mi düştü? O zaman o yiyecek ya da o buz atılmalıdır, hepsi. Yemeğin içindeki küçük bir cam parçası misafir için çok tehlikelidir. Cam kendi kutusuna atılır, birinin kaldıracağı bir torbaya değil. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.p': "Dikkat, cam! Hemen topluyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.s': "İçecekler için olan buzun üstünde bir bardak kırılıyor. Çok yoğun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.o1': "Söylersin ve bütün buzu atarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.o2': "Görebildiğin parçaları çıkarırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.o3': "Hiçbir şey söylemezsin: şimdi çok yoğun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.w': "Buzun içindeki küçük cam parçalarını göremezsin. Yeni buz az paraya mal olur. İçeceğinde cam olan bir misafir ciddi şekilde yaralanabilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.rush': "İş yoğunken", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heet': "sıcak, kızgın", // nieuw, nalezen // nagelezen AI 28 nov
    'w.chef': "şef (mutfağın amiri)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terras': "teras (dışarıdaki masalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tafel': "masa", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dienblad': "tepsi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wachten': "beklemek", // nieuw, nalezen // nagelezen AI 28 nov
    's.rush.1': "Sıcak! Arkandan geçiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rush.2': "Altı numaralı masa yemeği bekliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rush.3': "Bunu terasa götürüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rush.q': "Dört numaralı masaya bakabilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rush.a': "Evet, şef. Geliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rush': "İş yoğunken kısa sözler", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.b': "İş yoğunken mutfakta insanlar kısa sözlerle konuşur: “Heet!”, “Achter!”, “Tafel zes!” Bu kabalık değildir. Hızlı ve güvenlidir: herkes sıcak tavaların ve bıçakların nerede olduğunu bilir. Birinin arkasından geçerken sen de “Heet!” ya da “Achter!” diye seslen. Sana bir iş mi söylendi? Tekrar et: “Ja, chef.” O zaman şef duyduğunu bilir. Yoğunlukta biri sana sert mi konuştu? Çoğu zaman bu, servis bitince geçer. Tatsızlık devam mı ediyor? O zaman sakin bir anda bunu konuş.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.p': "Arkandayım! Elimde sıcak bir tava var.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.s': "Çok yoğun. Şef sesleniyor: “Tafel zes, nu!” Lütfen demiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.o1': "“Ja, chef” der ve yaparsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.o2': "Durur ve ona kaba olduğunu söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.o3': "Yaparsın, ama karşılık olarak hiçbir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.w': "Yoğunlukta kısa konuşmak normaldir ve kişisel değildir. Tekrar etmek, duyduğunu gösterir. Bu, mutfağı hızlı ve güvenli tutar.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.rounds': "Temizlik turun", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kantoor': "ofis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verdieping': "kat (bir binanın 1. ya da 2. katı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gang': "koridor", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toiletpapier': "tuvalet kâğıdı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeep': "sabun", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijvullen': "yeniden doldurmak, tamamlamak", // nieuw, nalezen // nagelezen AI 28 nov
    's.rounds.1': "İkinci kattan başlıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rounds.2': "Tuvalet kâğıdı bitti.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rounds.3': "Sabunu dolduruyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rounds.q': "Üç numaralı ofisi yaptın mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rounds.a': "Hayır, orada hâlâ biri çalışıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rounds': "İnsanların çalıştığı yerde temizlik", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.b': "Çoğu zaman başkaları hâlâ çalışırken temizlik yaparsın. Onlara selam ver ve sor: “Mag ik hier even schoonmaken?” Çoğu kişi evet der. Biri toplantıda ya da telefonda mı? O zaman sonra tekrar gel. Masadaki kâğıtların yerini değiştirme ve onları okuma: etraflarını temizle. Turun için belirli bir süren var. Süre işi iyi yapmak için çok mu kısa? Kimseye söylemeden oda atlama. Neyi yapamadığını ve nedenini amirine söyle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.p': "İyi günler. Burayı temizleyebilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.s': "Turun bugün daha uzun sürüyor: bir oda çok kirliydi. İki ofis yapılmadı. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.o1': "Amirine hangi iki ofis olduğunu ve nedenini söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.o2': "Eve gidersin ve kimsenin fark etmemesini umarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.o3': "Onları çok hızlı yaparsın, yerleri silmeden.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.w': "Kirli bir ofis bulan müşteri şikâyet eder. Durumu bilen bir amir bunu açıklayabilir ya da sana daha fazla süre verebilir. Söylemek başarısızlık değildir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.colours': "Renkler ve bezler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doek': "bez", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spons': "sünger", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rood': "kırmızı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blauw': "mavi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geel': "sarı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.groen': "yeşil", // nieuw, nalezen // nagelezen AI 28 nov
    's.colours.1': "Kırmızı bez tuvalet içindir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.colours.2': "Temiz bir bez al.", // nieuw, nalezen // nagelezen AI 28 nov
    's.colours.3': "Burada hangi rengi kullanayım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.colours.q': "Bu bezi çalışma masası için kullanabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.colours.a': "Hayır, kırmızı olan sadece tuvalet için.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.colours': "Her rengin bir yeri var", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.b': "Birçok temizlik şirketi renklerle çalışır. Bezin, süngerin ve kovanın her rengi tek bir yer içindir. Çoğu zaman kırmızı tuvalet için, mavi ise çalışma masaları ve masalar içindir. Böylece tuvaletteki kir bir masaya ya da mutfağa taşınmaz. Renkler her şirkette farklı olabilir, bu yüzden ilk gününde sor. Bir bez kirli mi, ya da yere mi düştü? Temiz bir tane al. Kullanılmış bezler çamaşır torbasına konur, arabaya geri değil. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.p': "Burada tuvalet için hangi renk kullanılıyor?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.s': "Mavi bezlerin bitti. Daha üç masa temizlemen gerekiyor. Sadece kırmızı bezlerin var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.o1': "Önce yeni mavi bezler alırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.o2': "Kırmızı bir bez kullanırsın: temiz temizdir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.o3': "Üçü için de aynı mavi bezi yeniden kullanırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.w': "Bir renk sistemi ancak herkes ona her zaman uyarsa işe yarar. O zaman kimse bir bezin nerede kullanıldığını merak etmek zorunda kalmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.shophelp': "Müşteriye yardım etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanbieding': "kampanya (kısa bir süre için daha ucuz)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.korting': "indirim (daha az ödersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitverkocht': "tükendi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.magazijn': "depo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tas': "çanta, poşet", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestellen': "sipariş vermek", // nieuw, nalezen // nagelezen AI 28 nov
    's.shophelp.1': "Maalesef o tükendi.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shophelp.2': "Yanında bir poşet ister misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.shophelp.3': "Bu kahve kampanyada.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shophelp.q': "Süt kaldı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shophelp.a': "Sizin için depoya bir bakayım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shophelp': "“Bilmiyorum” son söz değildir", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.b': "Bir müşteri bir şey soruyor ve sen cevabı bilmiyorsun. Sorun değil: kimse her şeyi bilmez. Ama sadece “nee” ya da “weet ik niet” deme ve çekip gitme. Şöyle de: “Ik vraag het even voor u”, ve bir iş arkadaşını çağır. Bir ürün tükendi mi? Ne zaman yeniden geleceğini söyle ya da ona benzer bir şey göster. Rafları doldurmakla meşgulken de müşteriye bak ve selam ver. Soruyu anlamadın mı? Müşteriden yavaşça tekrar söylemesini iste.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.p': "Bunu bilmiyorum. Sizin için sorayım.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.s': "Bir müşteri bir ürün soruyor. Kelimeyi bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.o1': "Şöyle dersin: “Ik vraag het even voor u.”", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.o2': "“Nee” der ve çalışmaya devam edersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.o3': "Gitsin diye rastgele bir yeri gösterirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.w': "Müşteri yeni olmana ya da hâlâ Hollandaca öğrenmene aldırmaz. Ama yardım alamamak müşteriyi rahatsız eder. Bir iş arkadaşını çağırmak iyi hizmettir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.shoptrouble': "Zor anlar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrijfsleider': "mağaza müdürü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beveiliger': "güvenlik görevlisi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dief': "hırsız", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stelen': "çalmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schreeuwen': "bağırmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geldterug': "para iadesi (paranı geri alırsın)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoptrouble.1': "Mağaza müdürünü çağırıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoptrouble.2': "Lütfen bağırmayın.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoptrouble.3': "Sanırım biri bir şey çalıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoptrouble.q': "Paramı hemen geri istiyorum!", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoptrouble.a': "Anlıyorum. İş arkadaşımı çağırıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoptrouble': "Kızgın müşteri ya da hırsız: önce sen gelirsin", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.b': "Bazen bir müşteri kızar ya da birinin bir şey çaldığını görürsün. Senin güvenliğin önce gelir, her zaman. Kızgın bir müşteride: sakin kal, karşılık olarak bağırma ve mağaza müdürünü çağır. Bunu tek başına çözmek zorunda değilsin. Bir hırsız mı görüyorsun? Peşinden koşma, onu tutma ve kapının önünü kesme. Ne gördüğüne iyi bak ve hemen müdüre ya da güvenlik görevlisine söyle. Eşyaların yerine yenisi konabilir. Senin yerine konamaz. Sonrasında korktun mu? Bunu amirinle konuş. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.p': "Birinin çantasına bir şey koyduğunu görüyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.s': "Bir adam montunun altına bir şişe koyuyor ve çıkışa yürüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.o1': "Müdüre ya da güvenlik görevlisine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.o2': "Peşinden koşar ve kolunu tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.o3': "Kapının önünde durursun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.w': "Durdurulan bir hırsız şiddete başvurabilir. Müdür ve güvenlik görevlisi ne yapılacağını bilir. Hiçbir ürün yaralanmana değmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.plantcare': "Bitkiye bakmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plantblad': "yaprak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stengel': "sap, gövde", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bloem': "çiçek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.knippen': "kesmek (makasla)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tomaat': "domates", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rijp': "olgun (toplanmaya hazır)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantcare.1': "Bu domates henüz olgun değil.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantcare.2': "Yaprağı kesip alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantcare.3': "Sap kırılmış.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantcare.q': "Hangi domatesleri toplayayım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantcare.a': "Sadece kırmızıları. Yeşiller henüz olgun değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantcare': "Temiz eller, sağlıklı bitkiler", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.b': "Bitkiler de hastalanabilir. Bir virüs eller, eldivenler, bıçaklar ve kıyafetlerle bitkiden bitkiye geçer. Bir serada tek bir hasta bitki, binlerce bitkinin atılması anlamına gelebilir. Bu yüzden kapıda sıkı kurallar vardır: ellerini yıka, şirketin iş kıyafetlerini giy ve ayak dezenfektan havuzundan geç. Birçok sera, öğle yemeğinde kendi domatesini, biberini ya da salatalığını getirmene izin vermez. Garip görünen bir bitki mi görüyorsun? Ona dokunma. Hangi sırada olduğunu amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.p': "On ikinci sırada hasta bir bitki var.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.s': "Garip sarı lekeleri olan bir bitki görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.o1': "Dokunmazsın ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.o2': "Onu söker ve yanında götürürsün.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.o3': "Lekeli yaprakları kesersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.w': "Hasta bir bitkiye dokunduğunda virüs seninle birlikte sonraki bitkilere gider. Amirin onu güvenli şekilde nasıl kaldıracağını bilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.outdoors': "Dışarıda çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.land': "tarla (bitkilerin dışarıda yetiştiği yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.regen': "yağmur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zon': "güneş", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laarzen': "çizmeler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.regenpak': "yağmurluk takımı (yağmura karşı ceket ve pantolon)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onweer': "gök gürültülü fırtına", // nieuw, nalezen // nagelezen AI 28 nov
    's.outdoors.1': "Yağmur yağıyor. Yağmurluk takımımı giyiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.outdoors.2': "Çizmelerim ıslak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.outdoors.3': "Bugün güneş çok güçlü.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.outdoors.q': "Gök gürültülü fırtına geliyor. Ne yapacağız?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.outdoors.a': "Duruyoruz ve içeri giriyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.outdoors': "Güneş, yağmur ve gök gürültüsü", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.b': "Dışarıda her türlü havada çalışırsın. Güneşte: başını ve cildini ört, güneş kremi kullan ve sık sık su iç. Yağmurda: yağmurluk takımını ve çizmelerini giy, molada da kuru kıyafetler giy. Islaklık ve soğuk seni hasta eder ve yavaşlatır. Gök mü gürlüyor? O zaman dur ve içeri gir, ya da bir arabaya veya minibüse bin. Ağacın altına değil, açık tarlaya da değil. İş için yağmurluk ya da çizme mi lazım? Kendin satın almadan önce işverenine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.p': "Fırtına geliyor. İçeri girelim mi?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.s': "Tarladasın. Yakında gök gürültüsü duyuyorsun. Sıran neredeyse bitti. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.o1': "Durur ve içeri ya da minibüse girersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.o2': "Önce sırayı çabucak bitirirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.o3': "Büyük ağacın altında beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.w': "Yıldırım en yüksek noktaya düşer, düz bir tarlada bu sensin. Sıra bir çeyrek saat bekleyebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.drawing': "Çizim ve ölçü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tekening': "çizim (parçanın nasıl olması gerektiğini gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.maat': "ölçü, boyut", // nieuw, nalezen // nagelezen AI 28 nov
    'w.millimeter': "milimetre", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuifmaat': "kumpas (çok hassas ölçer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.passen': "uymak, yerine oturmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bout': "cıvata", // nieuw, nalezen // nagelezen AI 28 nov
    's.drawing.1': "Çizimdeki ölçü ne?", // nieuw, nalezen // nagelezen AI 28 nov
    's.drawing.2': "Bu parça uymuyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.drawing.3': "İki milimetre fazla büyük.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.drawing.q': "Cıvata uyuyor mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.drawing.a': "Hayır. Bir kez daha ölçüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.drawing': "Çizim ne diyorsa o", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.b': "Atölyede çizimde ne yazıyorsa onu yaparsın, göze aşağı yukarı doğru görüneni değil. Ölçüler milimetredir ve bir milimetre bile fazla olabilir. Bir parça uymuyor mu? Zorlama ve deliği “azıcık” büyütme. Yeniden ölç ve çizime bak. Çizimi okuyamıyor musun, ya da bir ölçü mü eksik? Başlamadan önce sor. Bir soru bir dakikanı alır. Yanlış bir parça malzemeye ve saatlere mal olur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.p': "Bu ölçüyü okuyamıyorum. Bir bakabilir misin?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.s': "Bir parça uymuyor: bir milimetre fazla büyük. Çekiçle vurursan girer. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.o1': "Yeniden ölçer ve ne yapman gerektiğini sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.o2': "Çekiçle vurarak sokarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.o3': "Biraz taşlarsın ve hiçbir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.w': "Zorla giren bir parça sonradan, müşterideyken kırılabilir. Bildirirsen sebep bulunabilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.weld': "Kaynak ve sıcak iş", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lassen': "kaynak yapmak (metali çok yüksek ısıyla birleştirmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laskap': "kaynak maskesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rook': "duman", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afzuiging': "duman emme sistemi (dumanı uzaklaştırır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkoelen': "soğumak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandwond': "yanık (sıcaktan olan yara)", // nieuw, nalezen // nagelezen AI 28 nov
    's.weld.1': "Kaynak maskemi takıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weld.2': "Duman emme sistemini çalıştır.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weld.3': "Dikkat, metal hâlâ sıcak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weld.q': "Bunu şimdi alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weld.a': "Hayır, bekle. Önce soğuması lazım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weld': "Sıcak metal soğuk görünür", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.b': "Kaynak çok parlak bir ışık verir. Kaynak maskesi olmadan ona bakma, uzaktan bile: gözlerin yanabilir ve bunu ancak saatler sonra hissedersin. Yakınında bir iş arkadaşın mı kaynak yapıyor? Başka yöne bak ya da paravanın arkasında dur. Yeni kaynak yapılmış ya da taşlanmış metal normal görünür, ama çok sıcaktır. Onu çıplak elle tutma. Kaynak dumanı akciğerlerine zararlıdır: duman emme sistemini çalıştır. Yanık mı oldu? Hemen suyla soğut, en az on dakika, ve bildir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.p': "Bu soğudu mu?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.s': "Yanında bir iş arkadaşın kaynak yapıyor. Sende kaynak maskesi yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.o1': "Başka yöne bakar ve paravanın arkasında durursun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.o2': "Biraz izlersin: bundan bir şey öğrenebilirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.o3': "Gözlerini yarı kapatırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.w': "Kaynak ışığı gözlerini yakar, yandan ve uzaktan da. Acıyı ancak sonra hissedersin, çoğu zaman gece.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.carparts': "Arabanın parçaları", // nieuw, nalezen // nagelezen AI 28 nov
    'w.motor': "motor", // nieuw, nalezen // nagelezen AI 28 nov
    'w.motorkap': "kaput (motorun üstündeki kapak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rem': "fren", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lamp': "lamba, far", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ruitenwisser': "silecek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoel': "koltuk, sandalye", // nieuw, nalezen // nagelezen AI 28 nov
    's.carparts.1': "Kaputu aç.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carparts.2': "Sol ön lamba bozuk.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carparts.3': "Frenler ses yapıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carparts.q': "Ne duyuyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carparts.a': "Motor garip bir ses çıkarıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carparts': "Araba müşterinindir", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.b': "Tamirhanedeki araba senin değildir: müşterinindir. Binmeden önce koltuğa ve direksiyona kılıf geçir, içeride de temiz ellerle çalış. Koltuğu, aynaları ve radyoyu olduğu gibi bırak. Koltuğu oynatman mı gerekti? Eski yerine getir. Arabadaki kişisel eşyalara dokunma. Bir çizik ya da leke mi yaptın? Hemen amirine söyle. Bunu evde fark eden müşteri bir daha gelmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.p': "Bir çizik yaptım. Özür dilerim.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.s': "Bir müşterinin araba kapısında küçük bir çizik yapıyorsun. Kimse görmedi. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.o1': "Hemen amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.o2': "Hiçbir şey söylemezsin: çok küçük.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.o3': "Bir bezle silersin ve geçmesini umarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.w': "Herkes bazen hata yapar. Bir tamirhane çiziği onarabilir ya da müşteriye dürüstçe söyleyebilir. Saklanan bir çizik tamirhanenin iyi adını zedeler.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.carsafe': "Benzin, gaz ve elektrik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.krik': "kriko (arabanın bir tarafını kaldırır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.benzine': "benzin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.elektrischeauto': "elektrikli araba", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oranje': "turuncu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.morsen': "dökmek (yanlışlıkla)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lap': "iş bezi (kirli işler için bez)", // nieuw, nalezen // nagelezen AI 28 nov
    's.carsafe.1': "Benzin kokusu alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carsafe.2': "Yağ dökülmüş. Bir bez getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carsafe.3': "Turuncu kablolara dokunmuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carsafe.q': "Bu arabada çalışabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carsafe.a': "Henüz değil. Bu elektrikli bir araba.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carsafe': "Turuncu kablolar ve çalışan motorlar", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.b': "Elektrikli ya da hibrit bir arabada çok yüksek gerilimli bir batarya vardır. Bunun kabloları turuncudur. Onlara dokunma ve onları sökme: önce özel eğitimli bir tamirci arabayı güvenli hâle getirmelidir. Arabanın yanında bir levha ya da koni mi var? O zaman uzak dur. Kapalı yerde çalışan bir motor, koklayamadığın ve göremediğin bir gaz çıkarır ve bu gaz öldürebilir. Yani: egzoz hortumunu tak ya da kapıları aç. Benzin kokusu mu alıyorsun? Kıvılcım yok, sigara yok. Hemen amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.p': "Bu araba güvenli hâle getirildi mi?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.s': "Elektrikli bir arabada tekerlek değiştirmen gerekiyor. Arabanın altında gevşek bir turuncu kablo görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.o1': "Hiçbir şeye dokunmaz ve eğitimli tamirciyi çağırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.o2': "Kabloyu elinle geri itersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.o3': "Kuru bir bezle geri itersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.w': "Elektrikli bir arabanın bataryasında, araba kapalıyken bile öldürecek kadar elektrik vardır. Bu parçalara sadece eğitimi olan kişi dokunabilir.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'l.vancheck': "Kamyoneti kontrol etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schade': "hasar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deuk': "göçük", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spiegel': "ayna", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tanken': "yakıt almak (kamyonete yakıt koymak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opladen': "şarj etmek (elektrikli bir kamyonet, bir telefon)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parkeren': "park etmek", // nieuw, nalezen // nagelezen AI 28 nov
    's.vancheck.1': "Kapıda bir göçük var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vancheck.2': "Bu hasar zaten vardı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vancheck.3': "Önce daha yakıt almam gerekiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vancheck.q': "Kamyonette her şey yolunda mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vancheck.a': "Hayır, ayna kırık.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vancheck': "Sürmeden önce bak", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.b': "İlk seferinden önce kamyonetin etrafında bir tur at. Bir göçük, bir çizik ya da kırık bir ayna mı görüyorsun? Bir fotoğraf çek ve yola çıkmadan önce bildir. Böylece herkes hasarın zaten orada olduğunu bilir. Seferin sırasında bir şey mi oldu? Küçük olsa bile aynı gün bildir. Hasarı saklamak sonra daha büyük sorunlar çıkarır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.p': "Kamyonette hasar var. İşte bir fotoğraf.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.s': "Sabah kamyonette yeni bir göçük görüyorsun. Onu sen yapmadın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.o1': "Bir fotoğraf çeker ve sürmeden önce bildirirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.o2': "Hiçbir şey söylemezsin: bu senin göçüğün değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.o3': "Bekler ve birinin sorup sormayacağına bakarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.w': "Sürmeden önce bildirirsen, kimse bunu senin yaptığını düşünemez. Saati olan bir fotoğraf herkes için açıktır.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.delay': "Yolda gecikmeler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.file': "trafik sıkışıklığı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vertraging': "gecikme (planlanandan daha geç kalırsın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.omleiding': "alternatif güzergâh (yol kapalı olduğu için başka bir yol)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.navigatie': "navigasyon (yolu gösteren uygulama)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.planner': "planlamacı (güzergâhları yapan kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.retour': "iade (geri giden bir paket)", // nieuw, nalezen // nagelezen AI 28 nov
    's.delay.1': "Trafik sıkışıklığındayım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.delay.2': "Yarım saat gecikmem var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.delay.3': "Bu paket iade olarak geri gidiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.delay.q': "Şimdi neredesin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.delay.a': "Alternatif güzergâhtayım. On dakika geç kalacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.delay': "Geç mi kalıyorsun? Zamanında söyle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.b': "Trafik sıkışıklığı ya da kapalı bir yol senin suçun değil. Ama geç kalacağını öğrenir öğrenmez planlamacıya söyle. O zaman planlamacı müşterilere haber verebilir ya da güzergâhı değiştirebilir. Önce güvenli bir yerde dur: araç sürerken telefon elindeyken arama yapma. Ve zamanı geri kazanmak için daha hızlı sürme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.p': "Trafik sıkışıklığındayım. Yarım saat geç kalacağım.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.s': "Bir yol kapalı. Alternatif güzergâh sana otuz dakika kaybettiriyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.o1': "Güvenli şekilde durabildiğin anda planlamacıya söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.o2': "Zamanı geri kazanmak için daha hızlı sürersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.o3': "Hiçbir şey söylemezsin: belki kimse fark etmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.w': "Planlamacı bunu erken öğrenirse, müşteriler haber alır ve kimse boşuna beklemez. Daha hızlı sürmek tehlikelidir ve neredeyse hiç zaman kazandırmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'u.do': "Talimatlar", // nieuw, nalezen // nagelezen AI 28 nov
    'l.putdown': "Onu oraya koy", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zetten': "koymak (dik duran bir şey: kutu, kova)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leggen': "koymak, yatırmak (düz yatan bir şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brengen': "getirmek, götürmek (bir yere ya da bir kişiye)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geven': "vermek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vasthouden': "tutmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loslaten': "bırakmak", // nieuw, nalezen // nagelezen AI 28 nov
    's.putdown.1': "Onu oraya koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.putdown.2': "Bunu yemekhaneye götür.", // nieuw, nalezen // nagelezen AI 28 nov
    's.putdown.3': "Bunu bir saniye tut.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.putdown.q': "Bunu bir saniye tutar mısın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.putdown.a': "Evet. Nereye koyayım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.putdown': "Tuttuğunu söyle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.b': "Bir şeyi birlikte mi taşıyorsunuz, ya da bir iş arkadaşın sana ağır bir şey mi veriyor? Onu iyi tuttuğunda “Ik heb hem” de. O zaman iş arkadaşın bırakmanın güvenli olduğunu bilir. Kendin mi bırakmak istiyorsun? Önce sor: “Heb je hem?” Ve cevabı bekle. Bu her iş yerinde normaldir. Böylece eşyalar ayaklara ve ellere düşmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.p': "Tuttum. Bırakabilirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.s': "Bir iş arkadaşın sana ağır bir kutu veriyor. Onu henüz iyi tutmuyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.o1': "“wacht” der ve önce daha iyi tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.o2': "Hiçbir şey söylemezsin: o görür.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.o3': "Hızlıca alırsın, o beklemesin diye.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.putdown.w': "İş arkadaşın, senin tuttuğunu düşündüğünde bırakır. Tek bir kelime sana iyi tutman için zaman verir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.onoff': "Çalıştır ve durdur, aç ve kapat", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanzetten': "çalıştırmak, açmak (bir makineyi, ışığı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opendoen': "açmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dichtdoen': "kapatmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukken': "basmak (bir düğmeye)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draaien': "çevirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoppen': "durmak, durdurmak", // nieuw, nalezen // nagelezen AI 28 nov
    's.onoff.1': "Kapıyı kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.onoff.2': "Düğmeye bas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.onoff.3': "Dur! Onu kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.onoff.q': "Kapı kapalı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.onoff.a': "Hayır. Şimdi kapatıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.onoff': "Dur demek dur demektir", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.b': "Biri “Stop!” diye mi bağırıyor? Hemen dur, nedenini bilmesen bile. Sonra sor. Kısa ve yüksek sesli bir kelime burada öfke değildir: iş arkadaşları birbirini böyle güvende tutar. Kendin mi tehlikeli bir şey görüyorsun? Sen de “Stop!” diye bağır, yıllardır burada çalışan birine bile. Kimse bunu garip bulmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.p': "Dur! Bir saniye bekle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.s': "Bir makineyi çalıştırıyorsun. Bir iş arkadaşın “Stop!” diye bağırıyor. Sen bir sorun görmüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.o1': "Hemen durursun ve nedenini sonra sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.o2': "Devam edersin: bir sorun görmüyorsun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.o3': "Önce neden durman gerektiğini sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.w': "İş arkadaşın senin görmediğin bir şeyi görüyor olabilir. Önce dur, sonra konuş: bu herkesi güvende tutar.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.fillempty': "İt, çek, doldur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.duwen': "itmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.trekken': "çekmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vullen': "doldurmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leegmaken': "boşaltmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schoonmaken': "temizlemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vol': "dolu", // nieuw, nalezen // nagelezen AI 28 nov
    's.fillempty.1': "İtme, çek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fillempty.2': "Bu dolu. Onu boşalt.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fillempty.3': "Bunu bir temizle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fillempty.q': "Doldu mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fillempty.a': "Evet. Boşaltıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fillempty': "Bitti mi? Söyle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.b': "Bir işi bitirdin mi? Söyle: “Ik ben klaar.” Ve sonra ne yapabileceğini sor. Biri seni görene kadar sessizce beklemek, doğru olmasa bile, çalışmak istemiyormuşsun gibi görünebilir. Sıradaki işi soran iş arkadaşları bir süre sonra çoğu zaman daha ilginç işler alır. Yeni bir şey öğrenmek mi istiyorsun? Onu da sor: “Mag ik dat ook leren?”", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.p': "Bitirdim. Başka ne yapabilirim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.s': "İşini bitirdin. Amirin başka bir şeyle meşgul. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.o1': "Bitirdiğini söyler ve sırada ne olduğunu sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.o2': "Amirin seni görene kadar beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.o3': "Mola verirsin: işin bitti.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.w': "Bir amir her şeyi göremez. Bitirdiğini söylediğinde iş devam eder ve daha fazlasını yapmak istediğini gösterirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.order': "Önce bu, sonra şu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nu': "şimdi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dan': "sonra", // nieuw, nalezen // nagelezen AI 28 nov
    'w.altijd': "her zaman", // nieuw, nalezen // nagelezen AI 28 nov
    'w.genoeg': "yeterli, yeter", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meer': "daha fazla", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alles': "her şey", // nieuw, nalezen // nagelezen AI 28 nov
    's.order.1': "Önce bu, sonra şu.", // nieuw, nalezen // nagelezen AI 28 nov
    's.order.2': "Bu kadar yeter.", // nieuw, nalezen // nagelezen AI 28 nov
    's.order.3': "Bunu her zaman böyle yap.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.order.q': "Bunu şimdi yapabilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.order.a': "Evet. Önce bu, peki sonra?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.order': "Aynı anda çok iş mi? Önce hangisi, sor", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.b': "Bazen tek bir cümlede üç iş alırsın. Bunu akılda tutmak zordur, Hollandacayı iyi konuşanlar için bile. Hangisinin önce geldiğini sor: “Wat moet ik eerst doen?” İşleri yazabilir, ya da parmaklarınla sayıp geri söyleyebilirsin. Birini mi unuttun? Geri dön ve sor. Bu, tahmin etmekten daha iyidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.p': "Bu çok fazla. Önce ne yapayım?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.s': "Amirin sana çok hızlı üç iş veriyor. Sadece ilkini hatırlıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.o1': "Hemen işleri bir kez daha söylemesini istersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.o2': "İlkini yapar ve gerisini hatırlamayı umarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.o3': "Hiçbir şey yapmazsın: üçünü de bilmiyorsun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.w': "Hemen sormak on saniye sürer. Sonra amirin gitmiş olabilir, o zaman ya beklersin ya da tahmin edersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.afbouw': "Fayans, sıva ve boya", // nieuw, nalezen // nagelezen AI 28 nov
    'l.tiletools': "Fayansçının aletleri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lijmkam': "dişli mala, tarak (fayans yapıştırıcısını çizgi çizgi yayar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.troffel': "mala", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegelsnijder': "fayans kesici", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nijptang': "kerpeten (fayanstan küçük parçalar koparmak için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mixer': "mikser, karıştırıcı (kovada yapıştırıcı ya da sıva karıştırır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.duimstok': "katlanır metre", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiletools.1': "Bana dişli malayı bir ver.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiletools.2': "Fayansı fayans kesiciyle kesiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiletools.3': "Önce katlanır metreyle ölç.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiletools.q': "Mikser nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiletools.a': "Mikser kovanın orada, kapının yanında.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.tiletools': "Yapıştırıcı sertleşmeden aletlerini temizle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.b': "Fayans yapıştırıcısı ve sıva çabuk sertleşir, aletlerinin üstünde de. Bu yüzden dişli malayı, malayı ve mikseri hemen bir kova suda temizle, moladan önce de. Sertleşmiş yapıştırıcı çıkmaz ve üstünde sert yapıştırıcı olan dişli mala kötü çizgiler yapar. Kirli suyu lavaboya ya da gidere dökme: tıkanır. Suyun nereye dökülebileceğini sor. Mikser: iki elinle tut ve yavaş çalıştır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.p': "Dişli malayı bir temizliyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.s': "Mola zamanı. Dişli malan ıslak yapıştırıcıyla dolu. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.o1': "Suda temizler, sonra molaya çıkarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.o2': "Bırakırsın: iş bitince temizlersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.o3': "Yapıştırıcı kovasına koyarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiletools.w': "Fayans yapıştırıcısı molada da sertleşir. Temiz bir dişli mala iyi çizgiler yapar ve fayanslar iyi yapışır. Üstünde sertleşmiş yapıştırıcı olursa çok iş çıkar, ya da yeni bir alet gerekir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.tiling': "Fayans, yapıştırıcı ve orta çizgi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegel': "fayans, karo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegellijm': "fayans yapıştırıcısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegelkruisje': "derz artısı (fayansların arasına konan küçük artı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hartlijn': "orta çizgi, aks (fayansa ondan başlanır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegelplaat': "fayans levhası (fayans döşemeyi çalışmak için bir levha)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.potlood': "kurşun kalem", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiling.1': "Fayans yapıştırıcısı hâlâ ıslak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiling.2': "Fayansların arasına derz artısı koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tiling.3': "Önce kurşun kalemle orta çizgiyi çiz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiling.q': "Fayanslara nereden başlıyorum?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tiling.a': "Ortadan, orta çizgiden başlıyorsun.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.tiling': "Orta çizgiden başla, az yapıştırıcıyla", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.b': "Fayansçı bir köşeden başlamaz. Önce kurşun kalem ve su terazisiyle orta çizgiyi çizersin ve oradan başlarsın. O zaman iki uçtaki kesik fayanslar aynı boyda olur. Sadece kısa sürede fayansla kapatabileceğin kadar yapıştırıcı sür. Çok uzun bekleyen yapıştırıcının üstünde kuru bir kabuk oluşur ve o zaman fayanslar iyi yapışmaz. Her kesişme noktasına bir derz artısı koy, böylece bütün derzler aynı olur. Sık sık su terazisiyle kontrol et: eğri bir fayansı şimdi düzeltmek kolay, yarın zor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.p': "Bir seferde çok fazla yapıştırıcı sürmüyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.s': "Uzun bir telefon konuşmasından sonra duvardaki yapıştırıcının üstünde kuru bir kabuk var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.o1': "Kazıyıp alır, taze yapıştırıcı sürersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.o2': "Fayansları yine de üstüne bastırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.o3': "Süngerle ıslatır ve devam edersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.w': "Üstünde kuru kabuk olan yapıştırıcı fayansı iyi tutmaz. Sonra fayans yerinden çıkabilir ve o zaman iş yeniden yapılmalıdır.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.plaster': "Sıva yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stucspaan': "perdah malası (sıvayı düzlemek için düz çelik mala)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oplegspaan': "sıvacı tablası (üstünde sıva tutulan düz levha)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spackmes': "spatula (geniş, düz bir bıçak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rei': "mastar (sıvayı düzlemek için uzun, düz bir çubuk)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sponsspaan': "sünger mala", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoekprofiel': "köşe profili (düz bir köşe için metal şerit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plaster.1': "Önce köşe profilini köşeye koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plaster.2': "Duvarı perdah malasıyla pürüzsüz yap.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plaster.3': "Mastarı duvarın üstünden çek.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plaster.q': "Duvar kurudu mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plaster.a': "Hayır, bir gün daha bekle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plaster': "Sıvanın kuruması zaman alır", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.b': "Yeni sıva uzun süre ıslak kalır. Islak bir duvar, kuru bir duvardan daha koyudur. Boyacı ancak duvar her yerde kuruyunca başlayabilir ve bu günler ya da haftalar sürebilir. Isıtıcıyla daha hızlı kurutma: o zaman sıva çatlayabilir. Biri çok erken mi boyamak istiyor? Duvarın henüz kurumadığını söyle. Başlamadan önce de zemini, pencereleri ve prizleri ört: sıva zor çıkar.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.p': "Duvar hâlâ ıslak. Henüz boyayamazsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.s': "Boyacı yarın başlamak istiyor. Yeni sıvada hâlâ koyu lekeler var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.o1': "Boyacıya söylersin: duvar henüz kuru değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.o2': "Bu gece önüne bir ısıtıcı koyarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.o3': "Bir şey söylemezsin: boyacı görür.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.w': "Koyu lekeler, sıvanın hâlâ ıslak olduğunu gösterir. Islak duvardaki boya kalkabilir ve ısıtıcı çatlak yapabilir. Beklemek, işi yeniden yapmaktan daha ucuzdur.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint and l.prep (u.afbouw), "Metselen, hout en vastmaken" (u.ruwbouw), three lessons of Rekenen (u.numbers) and "Machines en gereedschap" (u.machines), 20-21 November 2026.
    'u.ruwbouw': "Duvar örmek, ahşap ve sabitlemek", // nieuw, nalezen // nagelezen AI 28 nov
    'u.machines': "Makineler ve aletler", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shapes': "Şekiller", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vierkant': "kare", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rechthoek': "dikdörtgen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.driehoek': "üçgen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cirkel': "daire", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kubus': "küp", // nieuw, nalezen // nagelezen AI 28 nov
    'w.balk': "blok, dikdörtgen prizma (uzun bir kutu şekli)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shapes.1': "Fayans bir kare.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shapes.2': "Bu oda bir dikdörtgen.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shapes.3': "Bir tuğlanın şekli dikdörtgen prizmadır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shapes.q': "Bu bir kare mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shapes.a': "Hayır, bir dikdörtgen. Boyu eninden uzun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shapes': "Dikdörtgeni iki çapraz çizgiyle kontrol et", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.b': "Bir oda, bir zemin ya da bir çerçeve çoğu zaman dikdörtgendir. Ama köşeler gerçekten dik mi? Bunun kolay bir kontrolü var. Bir köşeden karşı köşeye ölç. Sonra diğer iki köşenin arasını ölç. İki uzunluk aynı mı? O zaman köşeler doğru. Aynı değil mi? O zaman şekil biraz eğik ve fayanslar ya da zemin iyi oturmaz. Başlamadan önce amirine söyle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.p': "Bu iki ölçü aynı değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.s': "Bir zemini köşeden köşeye, iki yönde ölçüyorsun. Biri daha uzun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.o1': "Başlamadan önce amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.o2': "Bir köşeden başlarsın, olur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.o3': "Sadece bir tarafı yeniden ölçersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shapes.w': "İki farklı uzunluk, köşelerin dik olmadığı anlamına gelir. O zaman fayanslar ya da tahtalar oturmaz. Bunu başlamadan önce bilmek daha iyidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.angles': "Açılar ve yuvarlak şekiller", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoek': "açı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.graad': "derece (°)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geodriehoek': "iletkili gönye (açıölçerli üçgen cetvel)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boog': "kemer, kavis", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cilinder': "silindir", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parallellogram': "paralelkenar", // nieuw, nalezen // nagelezen AI 28 nov
    's.angles.1': "Bu açı doksan derece.", // nieuw, nalezen // nagelezen AI 28 nov
    's.angles.2': "Açıyı iletkili gönyeyle ölç.", // nieuw, nalezen // nagelezen AI 28 nov
    's.angles.3': "Borunun şekli silindirdir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.angles.q': "Bu açı kaç derece?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.angles.a': "Bu açı kırk beş derece. Bu, dik açının yarısı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.angles': "Büyük bir köşeyi 3, 4 ve 5 ile kontrol et", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.b': "Şantiyede çoğu zaman dik açıyı kontrol edersin: zemindeki bir duvar, bir odanın köşesi. Küçük bir köşeyi gönyeyle ya da iletkili gönyeyle kontrol edersin. Büyük bir köşe için eski bir yöntem var. Bir tarafta 3 metre, öbür tarafta 4 metre ölç ve ikisine de bir işaret koy. İşaretten işarete tam 5 metre mi? O zaman açı 90 derecedir. Daha küçük de olur: 30, 40 ve 50 santimetre.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.p': "Bu açı dik değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.s': "Yeni bir duvarın büyük bir köşesini kontrol etmen gerekiyor. Gönyen çok küçük. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.o1': "3, 4 ve 5 metre ölçersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.o2': "Uzaktan bakarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.o3': "Yine de küçük gönyeyi kullanırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.w': "3, 4 ve 5 ile büyük bir köşeyi sadece bir şerit metreyle tam olarak kontrol edebilirsin. Gözle bakınca bir köşe doğru görünebilir ama yine de yanlış olabilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.size': "Uzunluk, alan ve hacim", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lengte': "uzunluk", // nieuw, nalezen // nagelezen AI 28 nov
    'w.breedte': "genişlik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoogte': "yükseklik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oppervlakte': "alan (uzunluk çarpı genişlik, metrekare olarak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inhoud': "hacim (uzunluk çarpı genişlik çarpı yükseklik)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.centimeter': "santimetre", // nieuw, nalezen // nagelezen AI 28 nov
    's.size.1': "Alan, uzunluk çarpı genişliktir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.size.2': "Hacim, uzunluk çarpı genişlik çarpı yüksekliktir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.size.3': "On milimetre bir santimetredir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.size.q': "Zemin kaç metrekare?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.size.a': "Zemin dörde beş metre. Bu da yirmi metrekare eder.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.size': "Ne kadar gerektiğini hesapla, biraz da ekle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.b': "Kaç fayans, ne kadar boya, ne kadar kum? Bunu alanla ya da hacimle hesaplarsın. Alan: uzunluk çarpı genişlik, metrekare olarak. Hacim: uzunluk çarpı genişlik çarpı yükseklik, metreküp olarak. Her şeyi aynı birimle ölç: hepsi metre ya da hepsi santimetre. Ölçüleri yaz, aklında tutma. Sonra kesilen parçalar ve hatalar için biraz fazlasını ekle. Emin değil misin? Bir iş arkadaşından hesabını kontrol etmesini iste.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.p': "Ölçüleri yazıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.s': "Zemini ölçtün. Fayansları bugün sipariş etmen gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.o1': "Alanı hesaplar ve biraz eklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.o2': "Tam alan kadar sipariş edersin, bir fayans bile fazla değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.o3': "Tahmin edersin: zemini gördün.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.w': "Bazı fayansları her zaman kesersin, bazıları da kırılır. Biraz fazlası olursa yarıda durup yeniden sipariş etmen gerekmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.paint': "Boya yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verf': "boya", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwast': "boya fırçası (geniş bir fırça)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.penseel': "ince fırça (köşeler ve kenarlar için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.roerstok': "karıştırma çubuğu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tape': "maskeleme bandı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.strijkvaatje': "boya kabı (boya yaparken elinde tuttuğun küçük kap)", // nieuw, nalezen // nagelezen AI 28 nov
    's.paint.1': "Önce boyayı iyice karıştır.", // nieuw, nalezen // nagelezen AI 28 nov
    's.paint.2': "Kenarı bantla kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.paint.3': "Boya kabına biraz boya koy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.paint.q': "Hangi fırçayı alayım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.paint.a': "Duvar için geniş fırçayı, köşeler için ince fırçayı al.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.paint': "İyice karıştır ve yukarıdan aşağı boya", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.b': "Bir süre bekleyen boya, kutunun dibinde koyu olur. Bu yüzden önce karıştırma çubuğuyla, renk her yerde aynı olana kadar iyice karıştır. Büyük kutudan boyama: boya kabına biraz boya koy ve kutuyu yeniden kapat. O zaman boya bozulmaz. Yukarıdan aşağı boya, böylece damlalar ıslak boyanın üstüne düşer ve onları hâlâ fırçayla düzeltebilirsin. Duvar için geniş fırçayı, köşeler için ince fırçayı kullan. Sonunda fırçaları hemen temizle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.p': "Önce boyayı iyice karıştırıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.s': "Eski bir boya kutusu açıyorsun. Üstü sulu, dibi koyu. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.o1': "Önce çubukla iyice karıştırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.o2': "Üstteki sulu boyayla boyarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.o3': "Her yeri sulu olana kadar su eklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.w': "Rengin bir kısmı kutunun dibindedir. Karıştırmazsan duvarda lekeler ve çizgiler olur.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.prep': "Boyaya hazırlık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plamuurmes': "macun spatulası (delikleri doldurmak için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuurpapier': "zımpara kâğıdı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verfkrabber': "boya kazıyıcı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoffertje': "küçük süpürge fırçası (toz süpürmek için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuren': "zımparalamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afplakken': "bantlamak (bir kenarı bantla kapatmak)", // nieuw, nalezen // nagelezen AI 28 nov
    's.prep.1': "Önce eski boyayı kazı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.prep.2': "Ahşabı zımparalayıp pürüzsüz yap.", // nieuw, nalezen // nagelezen AI 28 nov
    's.prep.3': "Tozu küçük süpürge fırçasıyla süpür.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.prep.q': "Artık boyayabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.prep.a': "Hayır, önce zımparalaman ve deliği kapatman gerekiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.prep': "İyi boya işi boyadan önce başlar", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.b': "Boya kirin, tozun ya da gevşek eski boyanın üstüne iyi yapışmaz. Bu yüzden önce gevşek boyayı boya kazıyıcıyla kazı. Delikleri macun ve macun spatulasıyla doldur ve macunun kurumasını bekle. Sonra zımparalayıp pürüzsüz yap. Zımparadan sonra tozu küçük süpürge fırçasıyla süpür, kenarlardan da. En son, temiz kalması gereken yerleri bantla kapat, mesela pencereleri ve prizleri. Zımpara ince toz yapar: toz maskesi tak ve hangisi olduğunu sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.p': "Önce zımpara, sonra boya.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.s': "Kapıyı zımparaladın. Üstünde hâlâ toz var. İş arkadaşın şimdi boyamak istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.o1': "Önce tozu fırçayla süpürürsün.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.o2': "Boyamasına izin verirsin: boya tozu kapatır.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.o3': "Tozu elinle silersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.w': "Tozun üstündeki boya iyi yapışmaz. Sonra pul pul kalkar ve bütün iş yeniden yapılmalıdır.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.brick': "Duvar örmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.speciekuip': "harç teknesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.metseltroffel': "duvarcı malası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.baksteen': "tuğla", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cement': "çimento", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voegijzer': "derz demiri (tuğlaların arasındaki derzleri düzlemek için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handveger': "el fırçası", // nieuw, nalezen // nagelezen AI 28 nov
    's.brick.1': "Harç teknesinde hâlâ çimento var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brick.2': "Derzi derz demiriyle düzle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brick.3': "Duvarı el fırçasıyla temizle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brick.q': "Kaç tuğlan kaldı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brick.a': "Bir paletim daha var. Bugün için yeter.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.brick': "Çalışırken duvarı temiz tut", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.b': "Tuğlaları dizerken harç ıslaktır ve birkaç saatte sertleşir. Bu yüzden temiz çalış. Derzden taşan harcı hemen malayla kazı. Derzleri, harç biraz katılaşınca derz demiriyle düzle, harç hâlâ ıslakken değil. Sonra duvarı el fırçasıyla fırçala. Tuğlanın önündeki sert harcı çıkarmak çok zordur. Gün sonunda duvarın üstünü ört, böylece yağmur harcı yıkamaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.p': "Derzleri düzlüyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.s': "Gün sonunda tuğlaların önünde harç var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.o1': "Sertleşmeden şimdi fırçayla temizlersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.o2': "Bırakırsın: gelecek hafta temizlersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.o3': "Duvarı bol suyla yıkarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.w': "Taze harç fırçayla kolayca çıkar. Sert harç tuğlada kalır ve o zaman duvar güzel görünmez.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.wall': "Düz bir duvar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.metseltouw': "duvarcı ipi (düz bir sıra için ip)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klos': "ip takozu (ipi köşede tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lagenmaatlat': "sıra cetveli (her sıranın yüksekliğini gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.profiel': "köşe dikmesi (duvarın ucunda düz bir direk)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kop': "baş (tuğlanın kısa ucu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.strek': "boy (tuğlanın uzun yanı)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wall.1': "Duvarcı ipini gergin çek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wall.2': "Köşe dikmesi düz durmalı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wall.3': "Tuğlayı uzun yanı dışarı bakacak şekilde koy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wall.q': "Bu sıra ne kadar yüksek olmalı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wall.a': "Sıra cetveline bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wall': "İp duvarı düz tutar", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.b': "Duvarcı gözle örmez. Önce duvarın iki ucunda köşe dikmeleri düz durur. Aralarına, bir sonraki sıranın yüksekliğinde duvarcı ipini gergin çekersin. Her tuğlayı ipe göre koy, ama ipi itme. Sıra cetveli her sıranın ne kadar yüksek olması gerektiğini gösterir. Sık sık su terazisiyle kontrol et. Eğri bir tuğlayı harç ıslakken düzeltmek kolay, yarın düzeltmek çok zor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.p': "Duvarcı ipi gergin mi?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.s': "Duvarcı ipi gevşek ve ortada biraz sarkıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.o1': "Önce gergin çeker, sonra devam edersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.o2': "Tuğlaları yine de altına dizersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.o3': "Tuğlaları gözle dizersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.w': "Gevşek bir ip ortada sarkar, o zaman sıra da sarkar. Gergin bir ip düz bir sıra verir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.wood': "Ahşapla çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handzaag': "el testeresi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kapzaag': "sırtlı testere (sert sırtı olan küçük bir testere)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.houtbeitel': "ağaç keskisi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handschaaf': "el rendesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.timmermanshamer': "marangoz çekici", // nieuw, nalezen // nagelezen AI 28 nov
    'w.houtenhamer': "tokmak (tahta bir çekiç)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wood.1': "Tahtayı ölçüsüne göre kes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wood.2': "Kenarı rendeleyip pürüzsüz yap.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wood.3': "Keskiye tokmakla vur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wood.q': "Hangi testere lazım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wood.a': "Bu küçük parça için sırtlı testere lazım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.wood': "Kısa kalan düzeltilemez", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.b': "Çok kısa kesilen ahşap yeniden uzatılamaz. Bu yüzden iki kez ölç ve kesmeden önce çizgiyi çiz. Çizginin yanından, ihtiyacın olmayan parçanın tarafından kes. Ahşabı sabit tut: tezgâhta ya da bir işkenceyle, dizinin üstünde değil. Bırak işi testere yapsın, uzun ve sakin hareketlerle. Keskiyi vücudundan ve öbür elinden uzağa doğru it. Keskiyi ve rendeyi keskin tut: kör bir alet daha kolay kayar.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.p': "Bir kez daha ölçüyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.s': "Bir tahtayı ölçüsüne göre kesmen gerekiyor. Bir kez, hızlıca ölçtün. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.o1': "Yeniden ölçer, sonra çizgiyi çizersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.o2': "Şimdi kesersin: büyük ihtimalle doğrudur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.o3': "Çizgi çizmeden, gözle kesersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.w': "Çok uzunsa yeniden kesebilirsin, çok kısayı düzeltemezsin. Yeniden ölçmek bir dakika sürer; yeni bir tahta çok daha fazlasını.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.square': "İşaretlemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.winkelhaak': "gönye (dik açıyı gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verstekhaak': "açılı gönye (45 derece)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwaaihaak': "ayarlı gönye (açıyı kendin ayarlarsın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruishout': "çizecek (kenar boyunca çizgi çizer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.passer': "pergel (daire çizer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aftekenen': "işaretlemek (keseceğin yeri çizmek)", // nieuw, nalezen // nagelezen AI 28 nov
    's.square.1': "Çizgiyi gönyeyle işaretle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.square.2': "Ayarlı gönyeyi doğru açıya getir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.square.3': "Pergelle bir daire çiz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.square.q': "Açı dik mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.square.a': "Evet, gönye tam oturuyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.square': "Tek bir düz kenardan işaretle", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.b': "Kesmeden ya da delmeden önce yerini işaretlersin. Sivri bir kurşun kalem kullan: kalın bir çizgi tam değildir. Ahşabın düz bir kenarını seç ve her şeyi o kenardan ölç. Gönyenin kalın kısmını kenara sıkıca dayat ve çizgiyi çeliğin boyunca çiz. Kullanmayacağın parçaya küçük bir çarpı çiz. Sonra çizginin yanından, çarpının olduğu taraftan kesersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.p': "Önce işaretliyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.s': "Kurşun kalemin kör ve kalın bir çizgi çiziyor. Bir tahtayı işaretlemek istiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.o1': "Önce kalemi açar, sonra çizersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.o2': "Çizgiyi yine de çizersin, olur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.o3': "Tırnağınla işaretlersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.w': "Kalın bir çizgi birkaç milimetre genişliğindedir. O zaman nereden keseceğini bilemezsin ve parça tam olmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.screw': "Matkaplar ve vidalar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.accuboor': "akülü matkap", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boormachine': "elektrikli matkap (kablolu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bitje': "tornavida ucu, bits", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plug': "dübel", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schroevendraaier': "tornavida", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spijker': "çivi", // nieuw, nalezen // nagelezen AI 28 nov
    's.screw.1': "Bir delik del ve içine dübel tak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.screw.2': "Bu vidaya hangi uç uyar?", // nieuw, nalezen // nagelezen AI 28 nov
    's.screw.3': "Çiviyi ahşaba çak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.screw.q': "Akülü matkap nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.screw.a': "Şarj aletinde, neredeyse dolu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.screw': "Delmeden önce bak", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.b': "Bir duvarı delmeden önce arkasında ne olduğunu düşün. Borular ve kablolar çoğu zaman bir prizden ya da bir anahtardan dümdüz yukarı, aşağı ya da yana gider. Nerede olduklarını sor ya da bir dedektörle kontrol et. Dübelle aynı boyda bir matkap ucu seç ve deliği dübelden biraz daha derin del. Vidaya uygun ucu kullan: yanlış uç kayar ve vidanın başını bozar. Delerken koruyucu gözlük tak.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.p': "Burayı delebilir miyim?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.s': "Bir prizin tam üstüne delik delmen gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.o1': "Önce kablonun nereden geçtiğini sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.o2': "Delersin: orada asla kablo olmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.o3': "Yavaş delersin, o zaman güvenlidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.w': "Bir prizden çoğu zaman dümdüz yukarı bir kablo gider. Kabloyu delmek tehlikelidir ve onarımı çok iş çıkarır.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.fix': "Bir şeyleri sabitlemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bevestigen': "sabitlemek (bir şeyi duvara sağlam takmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastzetten': "sıkmak (sıkı olana kadar çevirmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lijmen': "yapıştırmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inbussleutel': "alyan anahtarı (altıgen anahtar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruisschroevendraaier': "yıldız tornavida (artı uçlu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.platteschroevendraaier': "düz tornavida", // nieuw, nalezen // nagelezen AI 28 nov
    's.fix.1': "Rafı duvara sabitle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fix.2': "Cıvatayı alyan anahtarıyla sık.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fix.3': "Düz tornavidayı al, yıldızı değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fix.q': "Bu rafı nasıl sabitlerim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fix.a': "İki dübel ve iki vidayla sabitlersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fix': "Sıkı, ama fazla sıkı değil", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.b': "Bir vida ya da cıvata sıkı olmalı, ama fazla sıkı değil. Çok sert çevirirsen diş bozulur ya da ahşap yarılır. Artık dönmeyene kadar çevir, sonra dur. Akülü matkapta önce numaralı halkayı düşük bir sayıya getir. Duvardaki bir raf, duvara uygun dübel ister: taş duvar, ince bir levha duvardan başka dübel ister. Yapıştırıcı zaman ister: parçaları birbirine bastır, bir işkenceyle tut ve yapıştırıcı kuruyana kadar bekle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.p': "Raf iyi sabitlendi mi?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.s': "İki ahşap parçayı yapıştırdın. İş arkadaşın onu hemen kullanmak istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.o1': "Söylersin: önce yapıştırıcının kuruması lazım.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.o2': "Kullanmasına izin verirsin: yapıştırıcı çabuktur.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.o3': "Bir dakika elinde tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.w': "Islak yapıştırıcı henüz tutmaz. Çok erken kullanırsan parçalar yine ayrılır. O zaman baştan başlaman gerekir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.atmachine': "Makinenin başında", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedieningspaneel': "kontrol paneli (bir makinenin düğmeleri ve ekranı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.startknop': "başlatma düğmesi (yeşil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hendel': "kol, manivela", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afscherming': "makine koruması (hareketli parçaların üstündeki kapak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sensor': "sensör (orada bir şey olup olmadığını görür)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.signaallamp': "sinyal lambası (makinenin üstündeki renkli ışıklar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.atmachine.1': "Yeşil başlatma düğmesine bas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.atmachine.2': "Sinyal lambası kırmızı. Bir arıza var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.atmachine.3': "Makine korumasını asla çıkarma.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.atmachine.q': "Makine neden sürekli duruyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.atmachine.a': "Sensör kutuyu iyi görmüyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.atmachine': "Koruma yerinde kalır", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.b': "Bir makinenin hareketli parçaları bir eli, bir giysi kolunu ya da saçı bir saniyeden kısa sürede içeri çekebilir. Koruma bunun için vardır. Onu asla çıkarma ve makine çalışırken asla arkasına uzanma. Bir koruma ya da sensör çalışmıyor mu? O zaman makine güvenli değildir: makineyi durdur ve ekip liderine söyle. Bir şey mi sıkıştı? Önce makineyi durdur ve sen çalışırken kimsenin onu çalıştıramayacağından emin ol. Bunun nasıl yapıldığı şirketten şirkete değişir: başlamadan önce açıklama iste. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.p': "Makine koruması kırık.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.s': "Bir kutu makineye, korumanın hemen arkasına sıkıştı. Makine çalışıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.o1': "Önce makineyi durdurur, sonra yardım çağırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.o2': "Hızlıca uzanıp kutuyu çekip çıkarırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.o3': "Makine çalışırken korumayı açarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.w': "Çalışan bir makine, sen tepki veremeden elini içeri çekebilir. Durdurmak bir an sürer; yaralı bir el aylar sürer.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.inspect': "Ölçmek ve kontrol etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weegschaal': "terazi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meetklok': "komparatör (çok küçük farkları ölçer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loep': "büyüteç", // nieuw, nalezen // nagelezen AI 28 nov
    'w.monster': "numune (kontrol etmek için aldığın bir ürün)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkeurbak': "hatalı ürün kutusu (iyi olmayan ürünler için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teller': "sayaç (ürünleri sayar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspect.1': "Ürünü teraziye koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspect.2': "Bu ürün hasarlı. Hatalı ürün kutusuna gidiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspect.3': "Etikete büyüteçle bakıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspect.q': "Ne sıklıkla numune alıyorum?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspect.a': "Her saat bir tane. Listeye yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspect': "Kontrol ettiğin şeyi yaz", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.b': "Fabrikada iş sırasında ürünleri kontrol edersin: tartarsın, ölçersin ya da yakından bakarsın. Her kontrolü hemen saatiyle birlikte listeye yaz. Sonra, akıldan değil. Bir ürün doğru değil mi? Onu hatalı ürün kutusuna koy ve sonrakilere dikkatle bak. Daha fazla ürün mü yanlış? O zaman makinede bir sorun var. Hemen ekip liderine söyle. Erken bulunan bir sorun çok ürünü kurtarır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.p': "Daha fazla ürün yanlış.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.s': "Terazi, art arda üç ürünün çok hafif olduğunu gösteriyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.o1': "Hemen ekip liderine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.o2': "Onları yeniden banta koyarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.o3': "Bir şey söylemezsin: olur böyle şeyler.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.w': "Art arda üç yanlış ürün, makinede bir sorun olduğunu gösterir. Ne kadar erken söylersen o kadar az ürün boşa gider.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.packing': "Paketleme", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verpakking': "ambalaj", // nieuw, nalezen // nagelezen AI 28 nov
    'w.krimpfolie': "shrink folyo (ısıyla sıkılaşan plastik film)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sealmachine': "kapatma makinesi (paketi ısıyla kapatır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vulmateriaal': "dolgu malzemesi (kutudaki hava yastıkları ya da kâğıt)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afbreekmes': "maket bıçağı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tapepistool': "koli bandı tabancası", // nieuw, nalezen // nagelezen AI 28 nov
    's.packing.1': "Kutuya dolgu malzemesi koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.packing.2': "Kutuyu koli bandı tabancasıyla kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.packing.3': "Kapatma makinesi sıcak. Dikkat et!", // nieuw, nalezen // nagelezen AI 28 nov
    'c.packing.q': "Bir kutuya kaç ürün giriyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.packing.a': "On iki. Listede yazıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.packing': "Vücudundan uzağa doğru kes", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.b': "Paketleme hızlı bir iştir ve maket bıçağı çok keskindir. Her zaman vücudundan ve öbür elinden uzağa doğru kes. Her kesimden sonra bıçağı geri it, bıçağı bir anlığına bıraktığında da. Kör bir parçayı dikkatle kır ve eski bıçaklar için olan kutuya at, normal çöpe değil. Kapatma makinesi ve shrink folyo için sıcak hava tabancası çok ısınır: sıcak parçalara dokunma. Her kutuyu da kontrol et: doğru ürün, doğru sayı ve etiket düz mü. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.p': "Önce bıçağı geri itiyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.s': "Maket bıçağını bir anlığına masaya koyuyorsun. Bıçak hâlâ dışarıda. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.o1': "Önce bıçağı geri itersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.o2': "Bırakırsın: birazdan yine lazım olacak.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.o3': "Böyle cebine koyarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.w': "Masada ya da cepte açık bir bıçak seni ya da bir iş arkadaşını kesebilir. Geri itmek bir saniye sürer.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.upkeep': "Bakım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.persluchtpistool': "hava tabancası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steeksleutel': "açık ağızlı anahtar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oliekannetje': "yağdanlık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.smeerpistool': "gres pompası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lekbak': "damlama tavası (sızan yağı toplar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.poetsdoek': "temizlik bezi", // nieuw, nalezen // nagelezen AI 28 nov
    's.upkeep.1': "Yağ sızıyor. Altına damlama tavasını koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.upkeep.2': "Yağı temizlik beziyle sil.", // nieuw, nalezen // nagelezen AI 28 nov
    's.upkeep.3': "Hava tabancasını asla birine doğru tutma.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.upkeep.q': "Makineyi ne zaman yağlıyoruz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.upkeep.a': "Makineyi her pazartesi, ilk vardiyadan önce yağlıyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.upkeep': "Temiz bir makine sorunlarını gösterir", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.b': "Küçük bakım çoğu zaman işin bir parçasıdır: silmek, yağlamak ve gres yapmak. Bunu sadece makine kapalıyken ve nasıl yapıldığını öğrendiysen yap. Temiz bir makineyi kontrol etmek kolaydır: bir sızıntıyı ya da gevşek bir parçayı hemen görürsün. Yerdeki yağ kaygandır. Sızıntının altına bir damlama tavası koy, yeri sil ve ekip liderine söyle. Yağlı bezleri özel çöp kutusuna at. Hava tabancasını asla bir insana doğru tutma ve onunla asla giysilerini ya da cildini temizleme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.p': "Makine yağ sızdırıyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.s': "Makinenin altında küçük bir yağ birikintisi görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.o1': "Altına bir damlama tavası koyar ve bildirirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.o2': "Bırakırsın: sadece biraz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.o3': "Üstüne biraz kâğıt koyar ve devam edersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.w': "Bir sızıntı büyür ve yerdeki yağ insanları kaydırır. Erken bulunursa küçük bir onarımdır.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'u.install': "Elektrik, borular ve metal", // nieuw, nalezen // nagelezen AI 28 nov
    'l.wiring': "Kablo bağlantısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draad': "tel (bir kablonun içindeki tek tel)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stopcontact': "priz (duvarda)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schakelaar': "anahtar (ışık için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lasklem': "klemens (telleri birleştirir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.striptang': "kablo sıyırma pensesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kabelgoot': "kablo kanalı (kablolar için bir kanal)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wiring.1': "Telin ucundan bir santimetre sıy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wiring.2': "Telleri klemense sabitle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wiring.3': "Kablolar kablo kanalına girer.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wiring.q': "Hangi tel nereye gidiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wiring.a': "Kahverengi kahverengiye, mavi maviye gider.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.wiring': "Renkler telin ne yaptığını söyler", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.b': "Bir binada tellerin sabit renkleri vardır. Kahverengi (bazen siyah ya da gri) elektriği getirir. Mavi geri döner. Yeşil-sarı topraktır: insanları korur ve asla başka bir şey için kullanılmaz. Aynı rengi aynı renge bağla. Teli sadece klemense sığacak kadar soy: dışarıda hiç çıplak bakır kalmamalı. Teli içeri it, sonra sabit olduğunu kontrol etmek için hafifçe çek. Hangi telin hangisi olduğundan emin değil misin? Dur ve sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.p': "Toprak hangi renk?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.s': "Bir lamba bağlıyorsun. Klemensten bir parça bakır dışarı çıkıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.o1': "Teli kısaltır ve yeniden bağlarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.o2': "Bırakırsın: lamba çalışıyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.o3': "Etrafına bir parça bant sararsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wiring.w': "Klemensin dışındaki çıplak bakır bir şeye değebilir. Bu, elektrik çarpmasına ya da kısa devreye yol açabilir, aylar sonra bile.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.testing': "Ölçmek ve güvenli çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.multimeter': "multimetre (voltajı ve akımı ölçer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spanningzoeker': "kontrol kalemi (küçük lambalı bir tornavida)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meterkast': "sigorta kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zekering': "sigorta (bir sorun olduğunda elektriği keser)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hangslot': "asma kilit", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aardedraad': "toprak teli (yeşil-sarı)", // nieuw, nalezen // nagelezen AI 28 nov
    's.testing.1': "Sigorta attı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.testing.2': "Şaltere bir asma kilit tak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.testing.3': "Önce multimetreyle ölç.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.testing.q': "Sigorta kutusunu açabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.testing.a': "Hayır, onu elektrikçi yapar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.testing': "Kapalı, kilitli, ölçülmüş", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.b': "Elektrik işine başlamadan önce üç adım at. Kapat: sigorta kutusundaki doğru sigortayı, sadece duvardaki anahtarı değil. Kilitle: üstüne kendi asma kilidini tak ve anahtarı yanında tut, böylece kimse onu yeniden açamaz. Ölç: bir kontrol kalemi ya da multimetreyle gerçekten elektrik olmadığını kontrol et. Ancak ondan sonra başlarsın. Bir sigorta tekrar tekrar mı atıyor? Onu açmaya devam etme: amirine söyle. Elektrik işini sadece sana izin verildiyse yap. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.p': "Artık üzerinde elektrik yok.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.s': "Sigortayı kapattın. Bir iş arkadaşın diyor ki: “Şimdi başla, kapalı.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.o1': "Kilitler ve önce ölçersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.o2': "Başlarsın: iş arkadaşın biliyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.o3': "Kontrol etmek için tele hızlıca dokunursun.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.w': "Bazen yanlış sigorta kapalıdır ya da biri onu yeniden açar. Bir kilit ve bir ölçüm, gerçekten güvenli olduğunu gösterir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.pipes': "Borular ve su", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buis': "boru", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koppeling': "rakor (iki boruyu birleştirir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pijpsnijder': "boru kesici", // nieuw, nalezen // nagelezen AI 28 nov
    'w.waterpomptang': "papağan pense", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afsluiter': "vana (suyu keser)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teflontape': "teflon bant (borunun dişi için beyaz bant)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pipes.1': "Vanayı kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pipes.2': "Boruyu boru kesiciyle kes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pipes.3': "Dişin etrafına teflon bant sar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pipes.q': "Rakor hâlâ sızdırıyor mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pipes.a': "Biraz. Biraz daha sıkacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pipes': "Önce su kapalı, bir de kova hazır", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.b': "Bir su borusunu açmadan önce vanayı kapat. Sonra daha aşağıdaki bir musluğu aç, böylece boru boşalır. Çalıştığın yerin altına bir kova ve bir bez koy. Bakır boruyu testereyle değil, boru kesiciyle kes: uç yuvarlak ve temiz kalır. Rakoru sıkıca sık, ama fazla sert değil. İşin bitince suyu yavaşça aç ve damla olup olmadığına bak. Bıraktığın küçük bir sızıntı su hasarına dönüşür.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.p': "Su kapalı mı?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.s': "Yeni bir rakor taktın. Suyu açıyorsun. Her dakika küçük bir damla düşüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.o1': "Suyu kapatır, rakoru sıkar ya da yeniden yaparsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.o2': "Bırakırsın: sadece bir damla.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.o3': "Altına bir kova koyar ve eve gidersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.w': "Dakikada bir damla, haftada birçok litre eder. Su, yere ya da alttaki tavana zarar verebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.metalwork': "Metal işleme", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bankschroef': "mengene (bir parçayı tezgâhta sıkıca tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vijl': "eğe (metali elle düzeltmek için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ijzerzaag': "demir testeresi (metal için bir testere)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kolomboormachine': "sütunlu matkap (ayaklı büyük bir matkap)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draadtap': "kılavuz (bir deliğe diş açar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.braam': "çapak (metali kestikten sonra kalan keskin kenar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.metalwork.1': "Metali mengeneye sıkıştır.", // nieuw, nalezen // nagelezen AI 28 nov
    's.metalwork.2': "Çapağı eğeyle al.", // nieuw, nalezen // nagelezen AI 28 nov
    's.metalwork.3': "Ellerini matkaptan uzak tut.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.metalwork.q': "Kenar neden bu kadar keskin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.metalwork.a': "Üstünde hâlâ çapak var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.metalwork': "Sıkıştır, asla elle tutma", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.b': "Sütunlu matkapta küçük bir parçayı asla elinde tutma. Matkap onu yakalayıp çok hızlı döndürebilir. Onu mengeneye sıkıştır. Uzun saçını bağla ve dönen bir matkapta eldiven giyme: eldiveni içeri çekebilir. Koruyucu gözlük tak. Testereyle kestikten ya da deldikten sonra metalde çapak olur: keskin bir kenar. Parçayı eline almadan ya da birine vermeden önce onu eğeyle al. Metal talaşlarını elinle değil, bir fırçayla süpür.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.p': "Önce onu sıkıştırıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.s': "Küçük bir metal parçasına delik delmen gerekiyor. Mengene başka bir tezgâhta. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.o1': "Mengeneyi getirir ve parçayı sıkıştırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.o2': "Elinle sıkıca tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.o3': "Eldiven giyer ve tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.w': "Matkap küçük bir parçayı yakalayıp döndürebilir. O zaman parça eline çarpar. Mengenede ise yerinde durur.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'u.montage': "Montaj", // nieuw, nalezen // nagelezen AI 28 nov
    'l.assembly': "Montaj hattında", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkinstructie': "iş talimatı (adımların yazılı olduğu bir kâğıt)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderdelenbak': "parça kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mal': "fikstür (parçayı doğru yerde tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolbaan': "makaralı konveyör", // nieuw, nalezen // nagelezen AI 28 nov
    'w.montagetafel': "montaj tezgâhı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voetpedaal': "ayak pedalı (ayağınla bastığın bir düğme)", // nieuw, nalezen // nagelezen AI 28 nov
    's.assembly.1': "Önce iş talimatını oku.", // nieuw, nalezen // nagelezen AI 28 nov
    's.assembly.2': "Parça kutusu neredeyse boş.", // nieuw, nalezen // nagelezen AI 28 nov
    's.assembly.3': "Parçayı fikstüre koy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.assembly.q': "Şimdi hangi adım geliyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.assembly.a': "Dördüncü adım. İş talimatına bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.assembly': "Adımları izle, hep aynı sırayla", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.b': "Montaj hattında her adımın kendi yeri ve sırası vardır. İş talimatı bunları gösterir, çoğu zaman resimlerle. Adımları her seferinde aynı sırayla yap, daha hızlı bir yol bildiğini düşündüğünde de. Başka bir sıra, iyi görünen ama çalışmayan bir ürün çıkarabilir. Bir kutu neredeyse boş mu? Zamanında söyle, böylece hat durmaz. Daha iyi olabilecek bir adım mı görüyorsun? Ekip liderine söyle: o zaman herkes için değişebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.p': "Yeni parçalara ihtiyacım var.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.s': "Üçüncü adımı yapmanın daha hızlı bir yolunu buldun. İş talimatı başka bir şey söylüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.o1': "Önce ekip liderine sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.o2': "Bundan sonra kendi bildiğin gibi yaparsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.o3': "İş arkadaşlarına kendi yolunu öğretirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.assembly.w': "Sıranın çoğu zaman göremediğin bir nedeni vardır. Senin yolun daha iyiyse, herkes için değişebilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.fastening': "Sıkma ve bağlama", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schroefmachine': "vidalama makinesi (hattın üstünde asılı durur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.momentsleutel': "tork anahtarı (cıvata yeterince sıkı olunca tık eder)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tiewrap': "kablo bağı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sluitring': "pul", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klinknagel': "perçin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.popnageltang': "perçin tabancası", // nieuw, nalezen // nagelezen AI 28 nov
    's.fastening.1': "Cıvatayı tork anahtarıyla sık.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fastening.2': "Pulu unutma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.fastening.3': "Kabloları bir kablo bağıyla birbirine bağla.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fastening.q': "Bu cıvata ne kadar sıkı olmalı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fastening.a': "Tork anahtarı tık edene kadar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.fastening': "Tık sesi yeterli", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.b': "Tork anahtarı, cıvata yeterince sıkı olunca tık eder. Tık sesinde dur: daha fazla çevirme. Fazla sıkı, cıvatayı ya da parçayı kırabilir; fazla gevşek ise yerinden çıkabilir. Vidalama makinesi de aynı şekilde çalışır: kendiliğinden durur. Her pulu yerine tak: eksik bir pul sonradan zor görülür. Cıvatalarını say. Bir tane artıyor mu, ya da bir tane daha mı lazım? O zaman bir şey yanlış: ekip liderine söyle.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.p': "Bir cıvata arttı.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.s': "Tork anahtarın tık etti. Cıvata sana hâlâ biraz gevşek geliyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.o1': "Durur ve ekip liderine sorarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.o2': "Elinle biraz daha çevirirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.o3': "Daha uzun bir anahtar kullanırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.w': "Tık sesi doğru kuvvete ayarlıdır. Yanlış geliyorsa anahtarın kontrol edilmesi gerekebilir. Daha fazla çevirmek cıvatayı kırabilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.handling': "Kaldırmak ve taşımak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.takel': "caraskal (ağır parçaları zincirle kaldırır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hijshaak': "kaldırma kancası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tilhulp': "kaldırma yardımcısı (parçayı vakumla tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderdelenkar': "parça arabası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draaitafel': "döner tabla (kendini değil, parçayı döndürürsün)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolcontainer': "tekerlekli kafes (tekerlekler üstünde yüksek bir kafes)", // nieuw, nalezen // nagelezen AI 28 nov
    's.handling.1': "Bunu tek başına kaldırma. Caraskalı kullan.", // nieuw, nalezen // nagelezen AI 28 nov
    's.handling.2': "Kaldırma kancası iyice kapandı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.handling.3': "Parça arabasını it, çekme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.handling.q': "Caraskalın altında durabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.handling.a': "Hayır, asılı bir yükün altında asla durmamalısın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handling': "Ağır işi caraskal yapsın", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.b': "Ağır parçalar sırtınla değil, bir caraskal ya da kaldırma yardımcısıyla kaldırılır. Kaldırmadan önce kancayı kontrol et: emniyet mandalı kapanmalı. Yavaş kaldır ve ellerini ve ayaklarını yükten uzak tut. Asılı bir yükün altında asla durma ya da yürüme. Bir parçayı döndürmek için döner tablayı kullan: o zaman sırtını bükmen gerekmez. Bir arabayı ya da tekerlekli kafesi it: nereye gittiğini görürsün ve sırtın daha az yorulur. Caraskalı sadece nasıl kullanılacağını öğrendiysen kullan. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.p': "Caraskalı kullanıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.s': "Bir parça çok ağır. Caraskal on dakika daha dolu. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.o1': "Caraskalı beklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.o2': "Tek başına, hızlıca kaldırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.o3': "Yerde sürüklersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.w': "Ağır bir parça sırtını bir saniyede sakatlayabilir. On dakika beklemek, aylarca ağrı çekmekten iyidir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.finalcheck': "Son kontrol", // nieuw, nalezen // nagelezen AI 28 nov
    'w.typeplaatje': "tip plakası (tipi ve numarası yazan küçük metal bir plaka)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stempel': "damga", // nieuw, nalezen // nagelezen AI 28 nov
    'w.testbank': "test tezgâhı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.goedkeursticker': "onay etiketi (yeşil bir etiket: ürün iyi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kras': "çizik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.barst': "çatlak", // nieuw, nalezen // nagelezen AI 28 nov
    's.finalcheck.1': "Tip plakası eğri.", // nieuw, nalezen // nagelezen AI 28 nov
    's.finalcheck.2': "Bu üründe bir çizik var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.finalcheck.3': "Onay etiketi olmadan gitmez.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.finalcheck.q': "Bu ürün iyi mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.finalcheck.a': "Hayır, içinde bir çatlak var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.finalcheck': "Etiketi sadece iyi ürünler alır", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.b': "Son kontrol, müşteri bulmadan önce bir hatayı bulmak için son şanstır. Listedeki her maddeyi kontrol et, iş yoğunken de. Küçük bir çizik ya da çatlak kolayca gözden kaçar: iyi ışıkta ve birden fazla taraftan bak. Onay etiketini ya da damgayı sadece her madde iyiyse koy. Emin değil misin? Ürünü kenara koy ve sor. Burada bulunan bir hata az tutar, müşteride bulunan bir hata ise çok pahalıya mal olur. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.p': "Bu ürün kenara gidiyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.s': "Hat çok yoğun. Bir üründe, etiketin altında küçük bir çizik görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.o1': "Kenara koyar ve ekip liderine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.o2': "Onay etiketini yapıştırırsın: çizik küçük.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.o3': "Etiketi çiziğin üstüne kaydırırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.w': "Küçük bir çizik, üretim hattında bir sorunun işareti olabilir. Onu saklamak, sorunu sadece müşteriye taşır.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'u.kweek': "Yetiştirme, ayıklama ve sera", // nieuw, nalezen // nagelezen AI 28 nov
    'l.sowing': "Ekim ve çelik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaad': "tohumlar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaaibak': "fide viyolü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stek': "çelik (yeni kök salan bir bitki parçası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.potgrond': "saksı toprağı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kweekpot': "fide saksısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gieter': "sulama kabı", // nieuw, nalezen // nagelezen AI 28 nov
    's.sowing.1': "Her göze iki tohum koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sowing.2': "Çeliği saksı toprağına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sowing.3': "Genç bitkilere biraz su ver.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sowing.q': "Tohum ne kadar derine girmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sowing.a': "Tohum yarım santimetre derine girmeli, daha derine değil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sowing': "Küçük bitkiler nazik bir el ister", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.b': "Genç bitkiler zayıftır. Bir çeliği ya da fideyi saptan değil, yapraktan tut: yaprak yeniden büyür, kırık bir sap büyümez. Toprağı sert değil, hafifçe bastır. Tohumlar akıp gitmesin diye suyu yavaşça, ince bir püskürtmeyle ver. Temiz ellerle ve temiz viyollerle çalış: genç bitkiler kolayca hastalanır. Herkes içinde ne olduğunu bilsin diye her viyolün üstüne tarihi ve bitki çeşidini yaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.p': "Onu yapraktan tutuyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.s': "Küçük bir fideyi bir saksıya taşıman gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.o1': "Onu nazikçe bir yapraktan tutarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.o2': "Onu saptan çekip çıkarırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.o3': "Onu toprakla birlikte sıkarak çıkarırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sowing.w': "Bir yaprak yeniden büyüyebilir. Kırık bir sap büyüyemez ve o zaman bitki ölür.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.sorting': "Ayıklama ve paketleme", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tros': "salkım (tek bir sapta bir demet domates)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bakje': "kutu (meyve için küçük bir kutu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sorteermachine': "ayıklama makinesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.etiketpistool': "etiket tabancası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kleurenkaart': "renk kartı (meyvenin ne kadar olgun olması gerektiğini gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tomatenschaar': "hasat makası", // nieuw, nalezen // nagelezen AI 28 nov
    's.sorting.1': "Salkımları kasaya dikkatlice koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sorting.2': "Bu domates fazla olgun. Kenara gidiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sorting.3': "Renk kartına bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sorting.q': "Bu domates yeterince olgun mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sorting.a': "Hayır, hâlâ fazla yeşil. Bitkide bırak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sorting': "Her meyve önemlidir", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.b': "Meyve ve sebze kolayca ezilir. Onları yavaşça bırak, düşürme ya da fırlatma. Bugün bir ezik görmezsin, ama yarın meyve yumuşak ve kahverengidir. Hangi rengin nereye gittiğini bilmek için renk kartına bak. Hasarlı ya da çürük bir meyveyi kenara koy: bir kutudaki tek bir kötü meyve diğerlerini bozabilir. Kutuları ve kasaları temiz tut ve onları asla yere koyma.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.p': "Bu hasarlı.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.s': "Kutu dolduruyorsun. Bir domateste yumuşak, kahverengi bir leke var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.o1': "Onu kenara koyarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.o2': "Onu kutunun dibine saklarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.o3': "Onu yine de paketlersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.w': "Çürük bir domates diğerlerinin daha hızlı çürümesine yol açar. Müşteri onu bulur ve bütün kutu geri gelir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.greenhouse': "Sera ve iklimi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buisrailkar': "boru ray arabası (ısıtma borularının üstünde gider)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.druppelaar': "damlatıcı (suyu damla damla verir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.luchtraam': "çatı penceresi (çatıdaki bir pencere)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kasscherm': "sera perdesi (çatının altındaki bir bez)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ventilator': "vantilatör", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thermometer': "termometre", // nieuw, nalezen // nagelezen AI 28 nov
    's.greenhouse.1': "Boru ray arabasını sıranın sonuna sür.", // nieuw, nalezen // nagelezen AI 28 nov
    's.greenhouse.2': "Damlatıcı gevşek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.greenhouse.3': "Hava sıcak. Çatı pencereleri açılıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.greenhouse.q': "Serada neden bu kadar sıcak?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.greenhouse.a': "Perde kapalı, pencereler de.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.greenhouse': "İklimi bilgisayara bırak", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.b': "Serada iklimi bir bilgisayar ayarlar: pencereleri, perdeyi, ısıtmayı ve suyu. Bir pencereyi kendin açma ya da bir ayarı kendin değiştirme. Sızdıran bir damlatıcı ya da kapanmayan bir pencere gibi garip bir şey mi görüyorsun? Amirine söyle. Boru ray arabası ısıtma borularının üstünde gider: onu sadece nasıl kullanılacağını öğrendiysen kullan. Ayaklarını platformda tut ve borulara asla dokunma: sıcak olabilirler. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.p': "Bu damlatıcı sızdırıyor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.s': "Bir damlatıcı gevşemiş. Su yere akıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.o1': "Onu yerine takar ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.o2': "Bırakırsın: sadece su.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.o3': "Bütün sıranın suyunu kapatırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.w': "Gevşek bir damlatıcı su israf eder, bitki çok az su alır ve ıslak zemin kaygandır.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.pests': "Zararlılar ve temiz çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.luis': "yaprak biti (bitkilerin üstünde küçük yeşil bir böcek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vangplaat': "yapışkan tuzak (böcekleri yakalayan sarı bir kart)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rups': "tırtıl", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sluipwesp': "parazit eşek arısı (zararlıları öldüren küçük bir eşek arısı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schimmel': "küf", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontsmettingsmat': "dezenfeksiyon paspası (kapıda üstüne basarsın)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pests.1': "Bu yaprakta yaprak bitleri var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pests.2': "Yapışkan tuzağı bitkilerin üstüne as.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pests.3': "Dezenfeksiyon paspasının üstünden yürü.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pests.q': "Bu eşek arısını öldürebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pests.a': "Hayır, o bir parazit eşek arısı. Bize yardım ediyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pests': "Hastalıkları sıradan sıraya taşıma", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.b': "Serada bir hastalık ya da zararlı hızla yayılır. Onu ellerinde, kıyafetlerinde ve aletlerinde taşıyabilirsin. Bu yüzden her kapıda dezenfeksiyon paspasının üstünden yürü ve seranın başka bir bölümüne geçerken ellerini yıka. İşine sağlıklı sıralarda başla ve hasta sıralarda bitir. Bir bitkide böcek, leke ya da küf mü görüyorsun? Ona dokunma, ama nerede olduğunu amirine söyle. Seradaki bazı böcekler yardımcıdır: onları rahat bırak. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.p': "Burada küf var.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.s': "Sırandaki birkaç bitkide gri küf görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.o1': "Nerede olduğunu amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.o2': "Kötü yaprakları koparır ve devam edersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.o3': "Hiçbir şey söylemezsin: sadece birkaç bitki.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.w': "Küf hızla yayılır. Amirin ne yapılacağını ve nereden başlanacağını bilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'u.carservice': "Lastik, yağ ve frenler", // nieuw, nalezen // nagelezen AI 28 nov
    'l.tyres': "Lastik değiştirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wielbout': "bijon cıvatası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slagmoersleutel': "darbeli somun anahtarı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bandenspanningsmeter': "lastik basınç ölçer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bandenprofiel': "lastik dişi (lastikteki oluklar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.velg': "jant", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bandenwisselaar': "lastik sökme makinesi (lastiği janttan çıkaran bir makine)", // nieuw, nalezen // nagelezen AI 28 nov
    's.tyres.1': "Bijon cıvatalarını çapraz sırayla sık.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tyres.2': "Lastik dişi çok az.", // nieuw, nalezen // nagelezen AI 28 nov
    's.tyres.3': "Basıncı lastik basınç ölçerle ölç.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tyres.q': "Bu lastiklerin çıkması lazım mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tyres.a': "Evet, diş neredeyse bitti.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.tyres': "Elle tak, tork anahtarıyla sık", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.b': "Darbeli somun anahtarı hızlı ve çok güçlüdür. Onu bijon cıvatalarını sökmek için kullan, ama sıkıca sıkmak için değil. Önce cıvataları elle tak. Sonra onları tork anahtarıyla, o arabanın kuvvetine göre çapraz sırayla sık. Sıkı olmayan bir tekerlek yolda giderken çıkabilir. Eline aldığın her lastiğin dişini ve basıncını kontrol et. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.p': "Önce onları elle takıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.s': "Bir tekerleği geri takıyorsun. Bir iş arkadaşın diyor ki: “Darbeli somun anahtarını kullan, daha hızlı.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.o1': "Elle takar, sonra tork anahtarını kullanırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.o2': "Darbeli somun anahtarıyla sıkıca sıkarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.o3': "Elle takar ve öyle bırakırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.w': "Darbeli somun anahtarı bir cıvatayı fazla sıkabilir ya da yeterince sıkmayabilir. Doğru kuvveti sadece tork anahtarı verir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.oilchange': "Yağ değiştirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oliefilter': "yağ filtresi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oliepeilstok': "yağ çubuğu (ne kadar yağ olduğunu gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opvangbak': "yağ toplama kabı (eski yağı toplar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.trechter': "huni", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aftapplug': "boşaltma tapası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.olievat': "yağ varili", // nieuw, nalezen // nagelezen AI 28 nov
    's.oilchange.1': "Yağ toplama kabını motorun altına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.oilchange.2': "Boşaltma tapasını sök.", // nieuw, nalezen // nagelezen AI 28 nov
    's.oilchange.3': "Yağ çubuğuna bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.oilchange.q': "Ne kadar yağ girmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.oilchange.a': "Dört litre. Sonra yağ çubuğuna bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.oilchange': "Eski yağ varile gider, gidere değil", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.b': "Eski yağ suya ve toprağa zararlıdır. Biraz yağ bile çok fazla suyu kirletebilir. Bu yüzden bütün eski yağı yağ toplama kabında topla ve eski yağ variline dök. Onu asla bir gidere ya da lavaboya dökme. Eski filtreler ve yağlı bezler kendi çöp kutularına gider. Sıcak yağ cildini yakabilir: önce motoru biraz soğumaya bırak ve eldiven giy. Dökülen yağı hemen temizle: yerdeki yağ kaygandır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.p': "Eski yağ nereye gidiyor?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.s': "Yağ toplama kabı eski yağla dolu. Varil atölyenin öbür ucunda. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.o1': "Onu dikkatlice varile taşırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.o2': "Onu dışarıdaki gidere dökersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.o3': "Sonra için arabanın altında bırakırsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.w': "Gidere dökülen eski yağ suyu kirletir. Arabanın altında duran dolu bir kaba birisi çarpar ve kap devrilir.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.brakes': "Frenler ve lambalar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remschijf': "fren diski", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remblok': "fren balatası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koplamp': "far", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remvloeistof': "fren hidroliği", // nieuw, nalezen // nagelezen AI 28 nov
    'w.remklauw': "fren kaliperi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterlamp': "arka lamba", // nieuw, nalezen // nagelezen AI 28 nov
    's.brakes.1': "Fren balataları aşınmış.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brakes.2': "Fren hidroliğini kontrol et.", // nieuw, nalezen // nagelezen AI 28 nov
    's.brakes.3': "Sol arka lamba çalışmıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brakes.q': "Fren diskinin de değişmesi lazım mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brakes.a': "Evet, çok ince.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.brakes': "Frenler: iki kez kontrol et", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.b': "Frenler insanları hayatta tutar. Bu yüzden sakin çalış ve işini iki kez kontrol et. Yeni balata ya da diskten sonra, araba hareket etmeden önce fren pedalına birkaç kez bas: ilk basış çoğu zaman fazla derine gider. Fren hidroliği cildine ve boyaya zararlıdır: eldiven giy ve damlaları hemen sil. Fren tozunu basınçlı havayla üfleme: onu fren temizleyiciyle ve bir bezle temizle. Araba çıkmadan önce her lambayı kontrol et, fren lambalarını da.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.p': "Fren pedalına birkaç kez basıyorum.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.s': "Yeni fren balataları taktın. Arabanın dışarı çıkması gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.o1': "Fren pedalına birkaç kez basarsın.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.o2': "Onu hemen dışarı sürersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.o3': "Kontrol etmeden dışarı itersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.w': "Yeni balatalardan sonra pedal ilk seferde fazla derine gidebilir. O zaman araba durmaz.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.diagnosis': "Arıza okumak ve iş emri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.diagnosecomputer': "arıza tespit cihazı (arabanın arızalarını okur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.waarschuwingslampje': "uyarı lambası (gösterge panelinde)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkorder': "iş emri (arabada ne yapılması gerektiği)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kentekenplaat': "plaka", // nieuw, nalezen // nagelezen AI 28 nov
    'w.autosleutel': "araba anahtarı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoelhoes': "koltuk kılıfı (koltuğu temiz tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.diagnosis.1': "Arıza tespit cihazını bağla.", // nieuw, nalezen // nagelezen AI 28 nov
    's.diagnosis.2': "Uyarı lambası yanıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.diagnosis.3': "Koltuğa bir koltuk kılıfı geçir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.diagnosis.q': "Bu arabada ne yapılması gerekiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.diagnosis.a': "İş emrine bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.diagnosis': "Arabaya kendi araban gibi davran", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.b': "Bir müşteri sana arabasını ve anahtarını verir. İkisine de özenle davran. Binmeden önce koltuğa bir koltuk kılıfı geçir ve yere bir paspas koy. Sadece iş emrinde yazanı yap. Başka bozuk bir şey mi buluyorsun? Not al ve amirine söyle: karar müşterinindir. Anahtarı etiketiyle birlikte yerinde tut. Radyoyu, telefonu ya da arabadaki eşyaları kullanma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.p': "Bu iş emrinde yok.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.s': "Yağ değiştiriyorsun. Bir lastiğin dişi neredeyse bitmiş. Bu iş emrinde yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.o1': "Not alır ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.o2': "Lastiği hemen değiştirirsin.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.o3': "Hiçbir şey söylemezsin: bu senin işin değil.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.w': "Neyin yapılıp ödeneceğine müşteri karar verir. Ama lastiğin tehlikeli olduğunu bilmesi gerekir.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang, two units each (23 November 2026).
    'u.mowing': "Çim biçmek ve budamak", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mowing': "Çimleri biçmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gras': "çim", // nieuw, nalezen // nagelezen AI 28 nov
    'w.maaien': "biçmek (çimi kesmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grasmaaier': "çim biçme makinesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zitmaaier': "binmeli çim biçme makinesi (üstüne oturduğun bir makine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bosmaaier': "tırpan makinesi (uzun bir sapın ucunda bir biçme makinesi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gelaatsscherm': "yüz siperi", // nieuw, nalezen // nagelezen AI 28 nov
    's.mowing.1': "Önce kenar boyundaki çimi biç.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mowing.2': "Çim fazla ıslak. Yarın biçeceğiz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mowing.3': "Yüz siperini tak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.q': "Binmeli makineyi alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.a': "Evet, ama önce taşları topla.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing': "Taşlar uzağa fırlar", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.b': "Bir çim biçme makinesi ya da tırpan makinesi bir taşı çok uzağa ve çok sert fırlatabilir. Bu yüzden önce çimin üstünden yürü ve taşları, camları ve dalları topla. Yüz siperini ya da koruyucu gözlüğünü, kulak koruyucunu ve güvenlik ayakkabılarını tak. Başka insanları uzak tut. Biri yaklaşıyor mu? Makineyi durdur. Motor çalışırken elini asla bir biçme makinesinin altına sokma: motoru kapat ve bıçak tamamen durana kadar bekle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.p': "Biraz uzak durur musunuz lütfen?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.s': "Tırpan makinesini kullanıyorsun. Köpekli bir adam sana doğru yürüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.o1': "O geçene kadar makineyi durdurursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.o2': "Devam edersin: seni görebiliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.o3': "Ona sırtını döner ve devam edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mowing.w': "Tırpan makinesinden fırlayan bir taş, uzaktan bile birini ağır yaralayabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.pruning': "Budamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeien': "budamak (bir bitkinin dallarını kesmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeischaar': "budama makası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tak': "dal", // nieuw, nalezen // nagelezen AI 28 nov
    'w.struik': "çalı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boom': "ağaç", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeizaag': "budama testeresi", // nieuw, nalezen // nagelezen AI 28 nov
    's.pruning.1': "Yolun kenarındaki çalıları buda.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pruning.2': "Bu dal kuru. Onu testereyle kes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pruning.3': "Dalları bir yığına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.q': "Hangi dallar kesilmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a': "Sadece kuru dallar kesilmeli.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pruning': "Temiz bir kesik en iyi iyileşir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.b': "Keskin ve temiz bir makasla buda. Temiz bir kesik hızla iyileşir; yırtılmış bir dal hastalanır. Bir tomurcuğun ya da yan dalın hemen üstünden kes ve uzun bir parça bırakma. Önce kuru ve kırık dalları kes. Öbür elini bıçaklardan uzak tut. Eldiven giy: bazı bitkilerin dikeni vardır ya da cildini kızartır. İşten sonra makası temizle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.p': "Nereden kesmem gerekiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.s': "Budama makasın kör. Dalları yırtıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.o1': "Keskin bir makas istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.o2': "Dalı daha sert çekersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.o3': "Devam edersin: sadece bir çalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.w': "Kör bir makas dalı yırtar. Bitki hastalanır ve sen daha çok yorulursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hedge': "Çit budamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heg': "çit (canlı çit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heggenschaar': "çit budama makinesi (bir çiti kesen makine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruiwagen': "el arabası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hark': "tırmık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snoeiafval': "bahçe atığı (kesilmiş dallar ve yapraklar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zeil': "branda (büyük bir plastik örtü)", // nieuw, nalezen // nagelezen AI 28 nov
    's.hedge.1': "Brandayı çitin altına ser.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hedge.2': "Çiti güzel ve düz kes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hedge.3': "Bahçe atığını el arabasıyla götür.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.q': "Çit ne kadar yüksek kalmalı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a': "Çit ipe kadar kalmalı, daha alçak değil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hedge': "Önce yuva var mı bak", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.b': "İlkbaharda ve yazın kuşlar çitlere ve çalılara yuva yapar. Kuşların kullandığı yuvalar koruma altındadır. Bu yüzden kesmeden önce çitin içine bak. Yumurtalı ya da yavru kuşlu bir yuva mı görüyorsun? Orayı kesme ve amirine söyle. Çit budama makinesini iki elinle tut. Yerde ya da sağlam bir merdivende dur, asla bir sandalyede ya da bir kovanın üstünde durma. Kabloyu arkanda tut.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.p': "Burada bir yuva var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.s': "Mayıs ayında bir çit buduyorsun. Yavru kuşlu bir yuva görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hedge.o1': "Orada durur ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.o2': "Etrafını dikkatlice kesersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.o3': "Yuvayı çıkarır ve devam edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.w': "Kuşların kullandığı yuvalar koruma altındadır. Çitin bu kısmına ne olacağına amirin karar verir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.chainsaw': "Motorlu testere ve yaprak üfleyici", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kettingzaag': "motorlu testere", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stam': "gövde (bir ağacın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaagbroek': "testere pantolonu (zinciri durdurur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bladblazer': "yaprak üfleyici", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bladeren': "yapraklar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.jerrycan': "bidon (yakıt için bir kap)", // nieuw, nalezen // nagelezen AI 28 nov
    's.chainsaw.1': "Testere pantolonunu giy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.chainsaw.2': "Yaprakları bir yığına üfle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.chainsaw.3': "Yakıtı sadece motor soğukken doldur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.q': "Motorlu testereyle çalışabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a': "Henüz değil. Önce bir kurs alacaksın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw': "Motorlu testere sadece eğitimle", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.b': "Motorlu testere, yeşil alan işindeki en tehlikeli aletlerden biridir. Onunla sadece bir kurs aldıysan ve amirin izin verirse çalış. Her zaman testere pantolonu, yüz siperli bir kask, kulak koruyucu, eldiven ve güvenlik botları giy. Motorlu testereyle asla tek başına çalışma. Onu iki elinle tut ve asla omuzlarının üstünde kesme. Yaprak üfleyiciyle: asla insanlara, arabalara ya da açık pencerelere doğru üfleme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.p': "Bunun için henüz kurs almadım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.s': "Bir iş arkadaşın diyor ki: “Motorlu testereyi al, kolay.” Hiç kurs almadın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.o1': "Henüz kurs almadığını söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.o2': "Dikkatlice, sadece bir kez denersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.o3': "Alırsın ve önce bir video izlersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.w': "Motorlu testere bacağını bir saniyede kesebilir. Eğitim almadan onun nasıl geri tepebileceğini bilemezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.planting': "Dikim, yabani otlar ve sokak", // nieuw, nalezen // nagelezen AI 28 nov
    'l.weeding': "Ot ayıklamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onkruid': "yabani ot (gitmesi gereken bitkiler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wieden': "ot ayıklamak (yabani otları çekip çıkarmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schoffel': "çapa", // nieuw, nalezen // nagelezen AI 28 nov
    'w.perk': "çiçek tarhı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onkruidbrander': "ot yakma aleti (yabani otları ısıyla öldürür)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wortel': "kök (bir bitkinin)", // nieuw, nalezen // nagelezen AI 28 nov
    's.weeding.1': "Yabani otları köküyle birlikte çek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weeding.2': "Girişin yanındaki çiçek tarhını çapala.", // nieuw, nalezen // nagelezen AI 28 nov
    's.weeding.3': "Dikkat: ot yakma aleti sıcak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.q': "Bu bir yabani ot mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a': "Hayır, o bir bitki. Onu bırak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding': "Yabani ot: kök gitmeli", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.b': "Kök toprakta kalırsa yabani ot yeniden büyür. Bu yüzden onu köküyle çek ya da toprağın hemen altından çapala. Toprak biraz ıslakken çalış: o zaman kök kolayca çıkar. Yabani otlara karşı ilaç püskürtme, nasıl yapıldığını öğrenmediysen ve amirin söylemediyse. Ot yakma aleti çok sıcaktır: onu kuru çimden, yapraklardan, çitlerden, arabalardan ve çöp kutularından uzak tut. Yanarken onu asla yere bırakma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.p': "Bu yabani ot mu, bitki mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.s': "Ot yakma aletini kullanıyorsun. Yolun yanında kuru bir çit var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.o1': "Oradaki otları elle çekersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.o2': "Hızlıca yakar ve yürümeye devam edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.o3': "Yakar ve bir kez arkana bakarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.w': "Kuru bir çit hızla tutuşur. Evlerin ya da arabaların yakınında bir yangın çok tehlikelidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.planting': "Dikim yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.planten': "dikmek (bitki dikmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schep': "kürek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plantgat': "dikim çukuru", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kluit': "kök topu (köklerin etrafındaki toprak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.compost': "kompost", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boompaal': "ağaç kazığı (genç bir ağacı tutan direk)", // nieuw, nalezen // nagelezen AI 28 nov
    's.planting.1': "Ağaç için bir dikim çukuru kaz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.planting.2': "Ağacı kazığın yanına dik olarak koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.planting.3': "Yeni bitkilere bol su ver.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.q': "Bu bitki nereye gidiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a': "Bu bitki çiçek tarhının arkasına, duvarın yanına gidiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.planting': "Toprağın altında: kablolar ve borular", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.b': "Çimin ve kaldırımın altında çoğu zaman kablolar ve borular vardır: elektrik, gaz, su ve internet için. Bu yüzden dikkatlice kaz. Toprakta renkli bir şerit ya da plastik bir levha mı görüyorsun, ya da sert bir şeye mi çarpıyorsun? Kazmayı durdur ve amirine söyle. Asla zorla kazmaya devam etme. Ağır bir ağacı ya da büyük bir kök topunu birlikte ve dizlerini bükerek kaldırın. Yeni bir bitkiye aynı gün su ver. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.p': "Sert bir şeye çarpıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.s': "Bir dikim çukuru kazıyorsun. Küreğin kırmızı plastik bir şeride çarpıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.o1': "Kazmayı durdurur ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.o2': "Şeridin yanında dikkatlice kazmaya devam edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.o3': "Şeridi çekip çıkarır ve devam edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.w': "Topraktaki bir şerit, altında bir kablo ya da boru olduğunu haber verir. Bir gaz borusu ya da elektrik kablosu çok tehlikelidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.roadside': "Yolun kenarında çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pion': "trafik konisi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verkeer': "trafik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoep': "kaldırım (yolun yanındaki yaya yolu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fietser': "bisikletli", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pijlwagen': "ok römorku (sürücüleri uyaran büyük oklu bir römork)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.berm': "yol kenarı (yolun yanındaki çimenlik)", // nieuw, nalezen // nagelezen AI 28 nov
    's.roadside.1': "Yeleğini giy. Yolun kenarında çalışıyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.roadside.2': "Konileri kamyonetin arkasına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.roadside.3': "Bisikletlilere dikkat et.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.q': "Şimdi karşıya geçebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a': "Hayır, bekle. Bir kamyon geliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside': "Yolun kenarında: görünür ol, konilerin arkasında kal", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.b': "Yolun kenarında çalışmak tehlikelidir: sürücüler telefonlarına bakar ya da çok hızlı gider. Bu yüzden kısa bir iş için bile her zaman reflektörlü yeleğini giy. Başlamadan önce konileri ve tabelaları koy ve en son onları topla. Kamyoneti seninle trafik arasında bir kalkan olarak park et. Konilerin arkasında kal. Bakmadan asla geri adım atma ve yapabildiğinde yüzün trafiğe dönük çalış. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.p': "Önce konileri koyuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.s': "Yolun kenarında küçük bir çalıyı kesmen gerekiyor. Beş dakika sürer. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.o1': "Yeleği giyer ve konileri koyarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.o2': "Konisiz, hızlıca yaparsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.o3': "Bir iş arkadaşından arabalara bakmasını istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.w': "Bir kaza sadece bir saniye sürer. Konisiz beş dakika, korumasız beş dakikadır.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.litter': "Sokaktaki çöpler ve mahalle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwerfafval': "sokak çöpü (sokakta kalan çöp)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grijper': "çöp toplama maşası (çöpü tutan bir çubuk)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vuilniszak': "çöp torbası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherven': "cam kırıkları (keskin parçalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanhanger': "römork", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewoner': "mahalle sakini (burada oturan biri)", // nieuw, nalezen // nagelezen AI 28 nov
    's.litter.1': "Sokak çöpünü çöp toplama maşasıyla topla.", // nieuw, nalezen // nagelezen AI 28 nov
    's.litter.2': "Dikkat, burada cam kırıkları var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.litter.3': "Çöp torbalarını römorkun yanına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.q': "Bu ağaç ne zaman budanacak?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a': "Bilmiyorum. Belediyeye sorun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter': "Bir iğneye asla dokunma", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.b': "Parklarda ve çalılıklarda bazen bir şırınga iğnesi bulursun. Onu asla elinle alma, eldivenle de alma. Çöp toplama maşasını kullan ve iğneyi kapaklı sert bir kutuya ya da şişeye koy, asla bir çöp torbasına koyma. Amirine söyle. Bir iğne sana battı mı? Yarayı bol suyla yıka ve hemen bir doktoru ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.p': "Burada bir iğne var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.s': "Çimenlerde, bir bankın yanında bir iğne görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.o1': "Onu çöp toplama maşasıyla alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.o2': "Onu eldivenle alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.o3': "Onu çöp torbasına koyarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.w': "Bir iğne hastalık taşıyabilir. Eldiven bir iğneyi durdurmaz, sert bir kutu ise başkalarını güvende tutar.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.frontdesk': "Resepsiyon, posta ve toplantılar", // nieuw, nalezen // nagelezen AI 28 nov
    'l.reception': "Danışma bankosunda", // nieuw, nalezen // nagelezen AI 28 nov
    'w.balie': "danışma bankosu, tezgâh", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezoeker': "ziyaretçi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.intercom': "diyafon (kapıdaki biriyle konuşursun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorverbinden': "bağlamak (bir telefon görüşmesini)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toestel': "dahili hat (binanın içindeki bir telefon numarası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wachtruimte': "bekleme alanı", // nieuw, nalezen // nagelezen AI 28 nov
    's.reception.1': "Günaydın, size yardımcı olabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.reception.2': "Sizi bağlıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.reception.3': "Lütfen bekleme alanında oturun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.q': "Bayan Jansen ile randevum var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a': "Bir dakika. Onu arıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception': "İlk gördükleri yüz sensin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.b': "Danışma bankosunda bir ziyaretçinin karşılaştığı ilk kişi sensin. Başını kaldır, gülümse ve selam ver, telefonla meşgulken de. Ziyaretçilere “u” de. Telefonu şirketin adıyla ve kendi adınla aç. Cevabı bilmiyor musun? Bunu söyle ve bilen birini bul. Tanımadığın insanlara personelin adlarını, telefon numaralarını ya da odalarını asla verme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.p': "Günaydın, size nasıl yardımcı olabilirim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.s': "Telefondasın. Bir ziyaretçi bankoya geliyor ve bekliyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.o1': "Başını kaldırır ve birazdan geleceğini gösterirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.o2': "Başını kaldırmadan görüşmeni bitirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.o3': "Telefonu hemen kapatırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.w': "Görüldüğünü bilen bir ziyaretçi sakince bekler. Görülmeyen bir ziyaretçi istenmediğini hisseder.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.visitors': "Ziyaretçi karşılamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bezoekerspasje': "ziyaretçi kartı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lift': "asansör", // nieuw, nalezen // nagelezen AI 28 nov
    'w.garderobe': "vestiyer (montunu astığın yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parkeerplaats': "park yeri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hal': "hol (girişteki büyük salon)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begeleiden': "eşlik etmek (biriyle bir yere kadar yürümek)", // nieuw, nalezen // nagelezen AI 28 nov
    's.visitors.1': "Adınızı buraya yazar mısınız?", // nieuw, nalezen // nagelezen AI 28 nov
    's.visitors.2': "Buyurun, ziyaretçi kartınız.", // nieuw, nalezen // nagelezen AI 28 nov
    's.visitors.3': "Sizi asansöre götüreyim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.q': "Montumu nereye bırakabilirim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a': "Montunuzu vestiyere, asansörün yanına bırakabilirsiniz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.visitors': "Her ziyaretçi kayıt yaptırır", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.b': "Her ziyaretçi adını listeye yazar ya da ekranda kayıt yaptırır ve bir ziyaretçi kartı alır. Böylece binada kimin olduğunu bilirsin. Yangın olduğunda bu önemlidir: herkes dışarı çıkmalıdır ve biri listeyi kontrol eder. Ziyaretin sonunda ziyaretçi kartı geri verir. Tanımadığın insanları arkandan içeri alma: kime geldiklerini kibarca sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.p': "Kime geldiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.s': "Bir adam bir iş arkadaşının arkasından içeri giriyor. Kartı yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.o1': "Ona kime geldiğini kibarca sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.o2': "Geçmesine izin verirsin: personelle birlikte girdi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.o3': "Hemen polisi ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.w': "Acil bir durumda içeride kimin olduğunu bilmen gerekir. Ve içeri giren herkesin orada olmak için bir nedeni yoktur.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mailroom': "Posta ve paketler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postkamer': "posta odası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koerier': "kurye (paket getiren biri)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postvak': "posta gözü (posta için bir göz, her kişiye bir tane)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.envelop': "zarf", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afdeling': "bölüm", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postkar': "posta arabası", // nieuw, nalezen // nagelezen AI 28 nov
    's.mailroom.1': "Kurye bir paket getiriyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mailroom.2': "Mektupları doğru posta gözüne koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mailroom.3': "Bu paket hasarlı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.q': "Bu paket kimin için?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a': "Bu paket mali işler için, ikinci katta.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mailroom': "Posta özeldir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.b': "Posta ve paketler özeldir. Başkası için gelen bir mektubu ya da paketi asla açma. Her parçanın üstündeki adı ve bölümü kontrol et ve onu doğru posta gözüne koy. Bir kurye paket getirdiğinde, imzalamadan önce ona bak: hasarlı mı? Bunu not et. Bir paket garip mi: kokuyor mu, sızdırıyor mu ya da göndereni yok mu? Onu açma ve amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.p': "Kutu ıslak ve yırtık.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.s': "Bir kurye bir paket getiriyor. Bir köşesi ıslak ve yırtık. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.o1': "İmzalamadan önce hasarı yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.o2': "İmzalarsın ve kimseye söylemezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.o3': "Her şey var mı diye onu açarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.w': "İmzaladıktan sonra paket sağlammış gibi görünür. O zaman hasarı kimse ödemez.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.meetingroom': "Toplantı odasını hazırlamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vergaderzaal': "toplantı odası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beamer': "projektör", // nieuw, nalezen // nagelezen AI 28 nov
    'w.whiteboard': "beyaz tahta", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thermoskan': "termos (kahveyi sıcak tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kopje': "fincan", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koffieautomaat': "kahve makinesi", // nieuw, nalezen // nagelezen AI 28 nov
    's.meetingroom.1': "Masanın etrafına on sandalye koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.meetingroom.2': "Kahve ve çay hazırla.", // nieuw, nalezen // nagelezen AI 28 nov
    's.meetingroom.3': "Projektör çalışmıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.q': "Toplantı saat kaçta başlıyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a': "Onda. Her şeyin hazır olmasını sağla.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom': "İlk misafirden önce hazır", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.b': "Bir toplantı odası, ilk kişi içeri girmeden önce hazır olmalıdır. Sandalyeleri, masayı, projektörü ve kabloları kontrol et. Fincanlar ve sütle birlikte kahve, çay ve su koy. Sıcak içecekleri dikkatlice taşı ve asla insanların üstünden geçirme. Toplantıdan sonra masayı temizle ve her şeyi geri götür. Bir toplantı odasında duyduklarını kendine saklarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.p': "Oda hazır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.s': "Toplantı beş dakika sonra başlıyor. Projektör çalışmıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.o1': "Bunu hemen düzenleyen kişiye söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.o2': "Beklersin: belki kimsenin ihtiyacı olmaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.o3': "Masaya bir not bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.w': "Beş dakika, onu tamir etmek ya da başka bir oda bulmak için hâlâ yeterli bir süredir. Sonra herkes bekler.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.maintenance': "Arızalar, onarımlar ve taşınma", // nieuw, nalezen // nagelezen AI 28 nov
    'l.faults': "Arıza bildirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.melding': "bildirim (bir şeyin yanlış olduğunu söylersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lekkage': "sızıntı (su dışarı geliyor)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verwarming': "kalorifer, ısıtma", // nieuw, nalezen // nagelezen AI 28 nov
    'w.airco': "klima", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afvoer': "gider", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verstopt': "tıkalı (hiçbir şey geçmiyor)", // nieuw, nalezen // nagelezen AI 28 nov
    's.faults.1': "Arızayı bildiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.faults.2': "Mutfakta bir sızıntı var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.faults.3': "Tuvaletin gideri tıkalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.q': "Burası neden bu kadar soğuk?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a': "Kalorifer bozuk. Teknisyen yarın geliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults': "Bildir, tek başına tamir etme", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.b': "Sızıntı, yanmayan bir lamba ya da kapanmayan bir kapı gibi bozuk bir şey mi görüyorsun? Küçük olsa bile bildir: sisteme ya da amirine. Nerede olduğunu, ne gördüğünü ve ne zamandan beri olduğunu söyle. Elektriği, gazı ya da ısıtmayı kendin tamir etme. Gaz kokusu mu alıyorsun? Yakınında bir düğme ya da telefon kullanma, pencereleri aç, insanları dışarı çıkar ve dışarıda yardım çağır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.p': "Bir arıza bildirmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.s': "Koridorda tavandan su damlıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.o1': "Bildirir ve altına bir kova koyarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.o2': "Beklersin: belki kendiliğinden durur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.o3': "Bakmak için tavanı açarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.w': "Küçük bir sızıntı büyük bir hasara dönüşebilir. Kova zemini kuru tutar, böylece kimse kaymaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.repairs': "Küçük onarımlar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vervangen': "değiştirmek (yenisini takmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deurklink': "kapı kolu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scharnier': "menteşe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gereedschapskist': "alet kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rookmelder': "duman dedektörü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.batterij': "pil", // nieuw, nalezen // nagelezen AI 28 nov
    's.repairs.1': "Koridordaki lambayı değiştir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.repairs.2': "Kapı kolu gevşek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.repairs.3': "Sandalyeyi değil, merdiveni al.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.q': "Duman dedektörü ötüyor mu?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.repairs.a': "Evet, pil neredeyse bitti.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs': "Merdiven, asla sandalye değil", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.b': "Bir lamba ya da yüksek bir raf için merdiven kullan, asla bir sandalye, masa ya da kutu kullanma. Onu düz bir zemine koy, tamamen aç ve en üst basamakta durma. Bir lambayı değiştirmeden önce ışığı kapat ve eski lambayı soğumaya bırak. Sadece öğrendiğin onarımları yap. İşin bitince aletlerini alet kutusuna geri koy, böylece kimse onlara takılıp düşmez. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.p': "Merdiveni getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.s': "Ofiste bir lamba bozuk. Merdiven başka bir katta. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.o1': "Merdiveni getirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.o2': "Bir ofis sandalyesinin üstüne çıkarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.o3': "Masanın üstüne çıkarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.w': "Bir sandalye kayabilir ya da devrilebilir. Sandalyeden düşmek seni ağır yaralayabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.moving': "Bir çalışma yerini taşımak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verhuisdoos': "taşınma kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bureau': "çalışma masası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bureaustoel': "ofis sandalyesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkplek': "çalışma yeri (birinin çalıştığı masa)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kamernummer': "oda numarası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plattegrond': "kat planı (binanın bir haritası)", // nieuw, nalezen // nagelezen AI 28 nov
    's.moving.1': "Her kutunun üstüne oda numarasını yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.moving.2': "Kutuları yük arabasına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.moving.3': "Çalışma yerini boşalt.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.q': "Bu masa nereye gitmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a': "On iki numaralı odaya. Kat planına bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving': "Taşınma: akıllıca kaldır, her şeyi etiketle", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.b': "Taşınma ağır bir iştir. Bir kutuyu fazla doldurma: kitaplar ve dosyalar ağırdır. Dizlerini bükerek, sırtın düz ve yük vücuduna yakın şekilde kaldır. Daha çok kutu için yük arabasını kullan ve bir masayı birlikte kaldırın. Her kutunun, sandalyenin ve bilgisayarın üstüne yeni oda numarasını yaz. Önce kabloları çıkar. Kutuları asla bir koridora ya da bir acil çıkışın önüne koyma.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.p': "Bunu kaldırmama yardım edebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.s': "Ağır bir masayı taşıman gerekiyor. İş arkadaşın molada. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.o1': "Yardım beklersin ve onu birlikte kaldırırsınız.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.o2': "Onu tek başına sürüklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.o3': "Onu tek başına, çok dikkatlice kaldırırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.w': "Ağır bir masayı tek başına kaldırırsan sırtını sakatlayabilirsin. Birlikte kolay ve güvenlidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.closing': "Binayı açmak ve kapatmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sleutelbos': "anahtar destesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afsluiten': "kilitlemek (her yeri kapatmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ronde': "tur (her odanın önünden geçen bir yürüyüş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.raam': "pencere", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmcode': "alarm kodu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nachtslot': "gece kilidi (gece için ek kilit)", // nieuw, nalezen // nagelezen AI 28 nov
    's.closing.1': "Binanın son turunu yapıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.closing.2': "Bütün pencereler kapalı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.closing.3': "Kapıyı gece kilidine al.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.q': "İçeride hâlâ biri var mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a': "Hayır, herkes gitti. Her yeri kilitliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing': "Alarm kodu gizlidir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.b': "Günün sonunda son turu atarsın. İçeride kimsenin kalmadığını, pencerelerin kapalı ve ışıkların sönük olduğunu kontrol et. Acil çıkışlar boş kalır. Anahtarları yanında tut, asla bir çekmecede bırakma. Alarm kodu gizlidir: onu asla kimseye verme, telefonda da verme. Alarm mı çalıyor? Şirketinin adımlarını izle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.p': "Alarm kodunu kimseye vermem.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.s': "Biri arıyor: “Alarm şirketindenim. Kodunuz ne?” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.o1': "Hayır der ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.o2': "Kodu verirsin: sesi kibar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.o3': "Kodun sadece yarısını verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.w': "Gerçek bir alarm şirketi telefonda kodunu sormaz. Bir hırsız sorabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.guarding': "Devriye ve giriş kontrolü", // nieuw, nalezen // nagelezen AI 28 nov
    'l.patrol': "Tur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.surveilleren': "devriye gezmek (etrafta dolaşıp gözlemek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zaklamp': "el feneri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terrein': "arazi (bir binanın etrafındaki alan)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hek': "çit, kapı (bahçe kapısı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inbraak': "hırsızlık (biri çalmak için içeri girer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.openstaan': "açık olmak (kapalı olması gereken bir kapı ya da pencere)", // nieuw, nalezen // nagelezen AI 28 nov
    's.patrol.1': "Her iki saatte bir tur atıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.patrol.2': "Salonun arkasındaki kapı açık.", // nieuw, nalezen // nagelezen AI 28 nov
    's.patrol.3': "El fenerini yanına al.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.q': "Turunda bir şey gördün mü?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a': "Evet. Arka kapının yanında bir pencere açıktı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol': "Bak ve bildir, kahramanlık yapma", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.b': "Turunda bakarsın: kapılar ve pencereler kapalı mı, çit sağlam mı, orada olmaması gereken biri var mı? Gördüklerini saatiyle birlikte yaz. Kırık bir pencere ya da gece bir insan gibi garip bir şey mi görüyorsun? Tek başına içeri girme. Telsizle ya da telefonla kontrol merkezini ya da polisi ara ve güvenli bir yerde bekle. Önce kendi güvenliğin gelir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.p': "Çitin yanında birini görüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.s': "Gece zorla açılmış bir kapı görüyorsun. İçeriden ses duyuyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.o1': "Dışarıda kalır ve yardım çağırırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.o2': "Hızlıca içeri girer ve bakarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.o3': "İçeriye geldiğini bağırırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.w': "İçerideki bir hırsız tehlikeli olabilir. Polis ne yapacağını bilir; senin işin görmek ve bildirmek.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.access': "Giriş kontrolü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slagboom': "bariyer (yolun üstünde yukarı kalkan bir çubuk)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toegangspas': "giriş kartı (kapıyı açan bir kart)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.legitimatie': "kimlik belgesi (pasaport ya da kimlik kartı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.draaihek': "turnike (aynı anda tek kişi için dönen bir geçit)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kenteken': "plaka numarası (bir arabanın harfleri ve rakamları)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toegang': "giriş izni (içeri girebilirsin)", // nieuw, nalezen // nagelezen AI 28 nov
    's.access.1': "Kimliğinizi görebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.access.2': "Kartınız çalışmıyor. Bir telefon edeceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.access.3': "Bariyeri açıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.q': "İçeri girebilir miyim? Kartımı unuttum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a': "Üzgünüm, kartsız içeri giremezsiniz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access': "Kart yoksa giriş yok", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.b': "Kapıda ya da bankoda içeri kimin girdiğini kontrol edersin. Herkesin bir kartı olmalı ya da adı listede olmalı. Biri kızgın ya da aceleci olduğunda da güler yüzlü ol. Biri patron olduğunu söylediği için istisna yapma: kontrol et. Kendi kartını asla kimseye ödünç verme ve asla birinin arkandan içeri girmesine izin verme. Kaybolan bir kart hemen bildirilmelidir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.p': "Kartınızı görebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.s': "Takım elbiseli bir adam diyor ki: “Ben yeni müdürüm. Henüz kartım yok.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.o1': "İçeri almadan önce kontrol edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.o2': "İçeri alırsın: önemli birine benziyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.o3': "Ona kendi kartını verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.w': "Herkes müdür olduğunu söyleyebilir. Kısa bir kontrol binayı güvende tutar ve gerçek bir müdür bunu anlar.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.cameras': "Kameralar ve kontrol merkezi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meldkamer': "kontrol merkezi (insanların kameraları izlediği ve çağrılara baktığı yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beeldscherm': "ekran, monitör", // nieuw, nalezen // nagelezen AI 28 nov
    'w.camerabeelden': "kamera görüntüleri (kameranın kaydettikleri)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inzoomen': "yakınlaştırmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewegingsmelder': "hareket sensörü (bir şey hareket edince bunu görür)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verdachte': "şüpheli", // nieuw, nalezen // nagelezen AI 28 nov
    's.cameras.1': "Üç numaralı kamerada çitin yanında birini görüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cameras.2': "Yakınlaştırıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cameras.3': "Kontrol merkezi polisi arıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.q': "Ekranda ne görüyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a': "Çitin yanında bir adam. Bir iş arkadaşımı gönderiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras': "Kamera görüntüleri özeldir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.b': "Kameralar insanları kaydeder: personeli, ziyaretçileri ve oradan geçen insanları. Ekranlarda gördüklerin özeldir. Sadece işin için izle ve ekranı asla telefonunla çekme. Görüntüleri asla arkadaşlarına gönderme ya da internete koyma. Bir olay mı var? Kamerayı ve saati yaz ve amirine söyle. Görüntüleri kimin alacağına, örneğin polise, sadece şirketin karar verir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.p': "Bunu göstermeye iznim yok.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.s': "Bir iş arkadaşın kameralardan komik bir klip göndermeni istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.o1': "Hayır dersin: görüntüler özeldir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.o2': "Sadece ona gönderirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.o3': "Ekranı telefonunla çekersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.w': "Görüntülerdeki insanlar paylaşılmayı kabul etmedi. Göndermek işine mal olabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.report': "Telsiz ve rapor", // nieuw, nalezen // nagelezen AI 28 nov
    'w.portofoon': "telsiz", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rapport': "rapor (olanların yazılı hâli)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.incident': "olay (ters giden bir şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tijdstip': "saat (bir şeyin olduğu an)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.logboek': "kayıt defteri (her şeyi yazdığın bir defter ya da uygulama)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oproepen': "çağırmak (telsizle)", // nieuw, nalezen // nagelezen AI 28 nov
    's.report.1': "Olayın raporunu yazıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.report.2': "Saat tam olarak kaçtı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.report.3': "Seni iyi duyamıyorum. Tekrar söyle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.q': "Rapora ne yazılmalı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a': "Ne olduğu, nerede ve saat kaçta olduğu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report': "Hemen yaz", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.b': "Raporu bir olaydan hemen sonra, hâlâ iyi hatırlarken yaz. Kendi gördüğünü ve duyduğunu yaz: ne oldu, nerede, saat kaçta ve orada kim vardı. Düşündüklerini değil, gerçekleri yaz. Telsizde kısa ve açık konuş ve karşındaki bitirene kadar bekle. Kim olduğunu ve nerede olduğunu söyle. İyi bir rapor polise, şirketine ve sana yardım eder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.p': "Hemen yazıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.s': "Yoğun bir geceden sonra çok yorgunsun. Küçük bir olay oldu. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.o1': "Eve gitmeden önce raporu yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.o2': "Yarın, iyi bir uykudan sonra yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.o3': "Yazmazsın: sadece küçük bir şeydi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.w': "Yarın ayrıntıları unutursun. Saati ya da yeri olmayan bir rapor kimseye yardım etmez.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.incidents': "Acil durumlar ve mağaza", // nieuw, nalezen // nagelezen AI 28 nov
    'l.evacuation': "Yangın ve tahliye", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandmelder': "yangın alarm butonu (yangın olunca bastığın kırmızı bir kutu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandweer': "itfaiye", // nieuw, nalezen // nagelezen AI 28 nov
    'w.branddeur': "yangın kapısı (ateşi ve dumanı durdurur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandmeldcentrale': "yangın alarm paneli (alarmın nerede olduğunu gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontruimingsplan': "tahliye planı (herkes dışarı çıkmak zorunda kalınca kimin ne yapacağı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sirene': "siren", // nieuw, nalezen // nagelezen AI 28 nov
    's.evacuation.1': "İkinci salonda yangın alarmı var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.evacuation.2': "Yangın kapılarını kapalı tut.", // nieuw, nalezen // nagelezen AI 28 nov
    's.evacuation.3': "İtfaiyeyi girişte bekliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.q': "Herkes dışarıda mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a': "Hayır, listedeki iki kişi hâlâ eksik.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation': "Yangın: önce alarm, sonra dışarı", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.b': "Ateş ya da duman mı görüyorsun? Yangın alarm butonuna bas ya da 112’yi ara. Sonra insanların kaçış yollarından dışarı çıkmasına yardım et, asla asansörle değil. Arkandan kapıları kapat, ama kilitleme. Bir yangını sadece küçükse ve nasıl yapıldığını öğrendiysen söndürmeye çalış. Toplanma noktasına git ve orada kimin olduğunu say. İtfaiyeyi girişte karşıla ve onlara bildiklerini anlat. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.p': "Herkes dışarı, toplanma noktasına.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.s': "Yangın alarmı çalıyor. Bir adam asansöre binmek istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.o1': "Onu merdivenlere yönlendirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.o2': "Binmesine izin verirsin: asansör daha hızlı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.o3': "Onunla birlikte asansöre binersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.w': "Yangında asansör durabilir ya da dumanla dolabilir. Merdivenler güvenli çıkış yoludur.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.firstaid': "İlk yardım ve 112", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ehbo': "ilk yardım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aed': "AED (duran bir kalbe yardım eden bir cihaz)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reanimeren': "kalp masajı yapmak (bir hayat kurtarmak için göğse bastırmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bewusteloos': "bilinçsiz (kişi uyanmıyor)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ademen': "nefes almak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmnummer': "acil durum numarası (112)", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstaid.1': "112’yi ara. Ambulans iste.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstaid.2': "AED’yi resepsiyondan getir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstaid.3': "Nefes almıyor. Kalp masajı yapacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.q': "AED nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a': "AED girişte, asansörün yanında.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.firstaid': "112’yi ara, kalp masajına başla, AED’yi getir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.b': "Biri yere düşüyor ve tepki vermiyor mu? Hemen 112’yi ara ya da başka birine arat. Kişinin normal nefes alıp almadığını kontrol et. Almıyorsa: kalp masajına başla ve birine AED’yi getirt. AED konuşur ve sana ne yapacağını söyler; yanlış yapamazsın. Ambulans devralana kadar devam et. İlk yardım kursun var mı? İş arkadaşlarına söyle, böylece kimi çağıracaklarını bilirler.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.p': "112’yi ara ve AED’yi getir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.s': "Bir adam holde yere düşüyor. Kıpırdamıyor ve nefes almıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.o1': "112’yi arar ve kalp masajına başlarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.o2': "Uyanacak mı diye beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.o3': "Onu kaldırır ve bir sandalyeye oturtursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.w': "Kalp durduğunda her dakika önemlidir. Kalp masajı ve AED, ambulans gelmeden önce bir hayat kurtarabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shoplifting': "Mağaza hırsızlığı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.winkeldiefstal': "mağazadan hırsızlık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.heterdaad': "suçüstü (olurken görürsün)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanhouden': "alıkoymak (polis gelene kadar birini tutmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.detectiepoortje': "güvenlik kapısı (kapıda öter)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmlabel': "alarm etiketi (kapının ötmesini sağlar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verstoppen': "saklamak", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoplifting.1': "Çıkıştaki kapı ötüyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoplifting.2': "Onu suçüstü yakaladım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shoplifting.3': "Polis gelene kadar onu tutuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.q': "Çantasını arayabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a': "Hayır. Bunu polis yapar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting': "Mağaza hırsızlığı: izle, bildir, kaba kuvvet yok", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.b': "Birinin çaldığını mı gördün? Sakin kal ve hemen polisi ara. Bazı mağazalar bir güvenlik görevlisinin hırsızı polis gelene kadar tutmasına izin verir; başkaları der ki: sadece izle, bildir ve kişinin neye benzediğini aklında tut. Asla vurma ya da tekmeleme ve asla birini boğazından tutma. Bir insanı, ceplerini ya da çantasını asla arama: bu polisin işidir. Gördüklerini yaz ve kamera görüntülerini sakla. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.p': "Benimle gelir misiniz lütfen?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.s': "Bir kadının çantasına bir şişe koyduğunu gördün. Dışarı çıkıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.o1': "Onu sakince durdurur ve polisi ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.o2': "Kapıda çantasını hızlıca ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.o3': "Onu sertçe yere itersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.w': "Bir insanı aramak polisin işidir ve kaba kuvvet birini yaralayabilir ve senin başını belaya sokabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.aggression': "Zor insanlar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.agressie': "saldırganlık (kızgın, şiddetli davranış)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schelden': "küfretmek (birine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kalmeren': "sakinleşmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afstand': "mesafe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisverbod': "giriş yasağı (artık buraya giremezsin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bodycam': "yaka kamerası (üniformandaki küçük bir kamera)", // nieuw, nalezen // nagelezen AI 28 nov
    's.aggression.1': "Sakin olun beyefendi. Size yardım etmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.aggression.2': "Mesafeni koru ve sakin kal.", // nieuw, nalezen // nagelezen AI 28 nov
    's.aggression.3': "Giriş yasağınız var. Şimdi gitmeniz gerekiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.q': "Neden içeri giremiyorum?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a': "Burada giriş yasağınız var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression': "Sakin kal, mesafeni koru", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.b': "Kızgın bir insan, sen sakin kaldığında daha hızlı sakinleşir. Yavaş ve sessizce konuş ve kişiye “u” de. Aranızda bir kol boyu ya da daha fazla mesafe bırak ve arkanda bir çıkış yolu tut. Kişiye dokunma ve sen de bağırma. Tehlikeli mi oluyor? Geri çekil ve bir iş arkadaşını ya da polisi çağır. Sonra bunu yaz. Kötü bir olaydan sonra bunu biriyle konuş. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.p': "Sakin olun. Size yardım etmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.s': "Bir adam sana bağırıyor ve çok yaklaşıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.o1': "Geri çekilir ve sakince konuşursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.o2': "Ondan daha yüksek sesle bağırırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.o3': "Onu kendinden uzağa itersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.w': "Sakin sözler ve mesafe gerginliği azaltır. Bağırmak ya da itmek durumu daha kötü yapar.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.foodhygiene': "Hijyen ve soğuk", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hygienelock': "Hijyen kabini", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hygienesluis': "hijyen kabini (içeri girmeden önce temizlendiğin oda)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.baardnetje': "sakal filesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laarzenwasser': "çizme yıkayıcı (çizmelerini temizleyen fırçalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.desinfecteren': "dezenfekte etmek (mikropları öldürmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkjas': "iş önlüğü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bacterie': "mikrop, bakteri", // nieuw, nalezen // nagelezen AI 28 nov
    's.hygienelock.1': "Ellerini yıka ve dezenfekte et.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hygienelock.2': "Boneni ve sakal fileni tak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hygienelock.3': "Çizme yıkayıcıdan geç.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.q': "Saatimi takılı tutabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a': "Hayır, bütün takılar çıkarılır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock': "Her seferinde temiz gir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.b': "Bir gıda fabrikasında yiyecek için en büyük tehlike sensin: mikroplar ellerinden, saçından ve kıyafetlerinden gelir. Bu yüzden her içeri girişinde hijyen kabininden geç, moladan ya da tuvaletten sonra da. Bone takılı, sakalın varsa sakal filesi takılı, temiz iş kıyafeti, bütün takılar çıkarılmış. Ellerini sabunla yıka, kurula ve dezenfekte et. Hasta mısın, ishalin ya da kusman mı var? Başlamadan önce amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.p': "İshalim var. Bugün çalışabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.s': "Tuvaletten dönüyorsun. İş arkadaşın diyor ki: “Kabini atla, işimiz çok.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.o1': "Yine de kabinden geçersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.o2': "Sadece bu sefer atlarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.o3': "Sadece yeni eldiven giyersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.w': "Tuvaletten gelen mikroplar birçok müşteriyi hasta edebilir. Kabinde birkaç dakika bunu önler.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.allergens': "Alerjenler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.allergeen': "alerjen (bazı insanları çok hasta eden yiyecek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.noten': "kuruyemiş (fındık, ceviz gibi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pinda': "yer fıstığı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gluten': "gluten (buğdayda, yani ekmekte ve kekte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sesam': "susam (küçük tohumlar, örneğin ekmeğin üstünde)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kruisbesmetting': "çapraz bulaşma (bir şey olmaması gereken bir yiyeceğe karışır)", // nieuw, nalezen // nagelezen AI 28 nov
    's.allergens.1': "Bu ürün kuruyemiş içerir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.allergens.2': "İçinde hangi alerjenlerin olduğuna etikette bak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.allergens.3': "Yer fıstığından sonra her şeyi iyice temizle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.q': "Bu kap ötekilerle birlikte gidebilir mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a': "Hayır, içinde kuruyemiş var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens': "Bir iz bile yeter", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.b': "Bazı insanlar için çok az miktarda kuruyemiş, yer fıstığı, süt, yumurta, gluten ya da susam hayati tehlike yaratabilir. Bu yüzden etiket bir üründe tam olarak ne olduğunu söylemelidir. Alerjenleri ayrı tut: kendi kapları, aletleri ve renkleri. Alerjenli bir üründen sonra, bir sonraki üründen önce hat temizlenir. Bir malzemeyi asla değiştirme, aynı görünse bile. Emin değil misin? Sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.p': "Bunun içinde kuruyemiş var mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.s': "Bademler bitti. Bir iş arkadaşın diyor ki: “Fındık kullan, kimse fark etmez.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.o1': "Hayır der ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.o2': "Kullanırsın: kuruyemiş kuruyemiştir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.o3': "Kullanırsın ve etikette hiçbir şeyi değiştirmezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.w': "Etiket içinde ne olduğunu söylemelidir. Yanlış bir kuruyemiş, alerjisi olan birini çok hasta edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.coldroom': "Soğuk oda ve dondurucu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.temperatuur': "sıcaklık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.graden': "derece (°C)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bevroren': "donmuş", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontdooien': "çözdürmek (buzunu çözmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koelketen': "soğuk zincir (yiyecek baştan sona soğuk kalır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thermokleding': "termal kıyafet (soğuk için sıcak kıyafetler)", // nieuw, nalezen // nagelezen AI 28 nov
    's.coldroom.1': "Dondurucu odada eksi on sekiz derece.", // nieuw, nalezen // nagelezen AI 28 nov
    's.coldroom.2': "Eti hemen soğuk odaya koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.coldroom.3': "Sıcaklığı listeye yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.q': "Soğuk oda neden ötüyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a': "Kapı açık. Hemen kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom': "Soğukta çalışmak: sıcak giyin, ürünü soğuk tut", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.b': "Yiyecek baştan sona soğuk kalmalıdır: kamyondan soğuk odaya, oradan da mağazaya. Bu yüzden soğuk ürünleri hemen kaldır ve soğuk odanın ve dondurucunun kapılarını kapalı tut. Sıcaklığı kontrol et ve yaz. Dondurucuda termal kıyafetini, eldivenlerini ve bir bere giy ve zamanında sıcak bir mola ver. Kapıyı içeriden her zaman açabildiğinden emin ol. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.p': "Burası fazla sıcak. Soğutma çalışmıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.s': "Soğuk odanın termometresi normalden çok daha yüksek bir sayı gösteriyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.o1': "Hemen amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.o2': "Beklersin: yeniden soğur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.o3': "Listeye normal sayıyı yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.w': "Fazla sıcak, mikropların ürediği anlamına gelir. Yiyeceğin hâlâ güvenli olup olmadığına amirin karar verir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.foreignbody': "Yiyecekte cam, metal ve plastik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.metaaldetector': "metal dedektörü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glasbreuk': "cam kırılması (kırılan cam)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.splinter': "kıymık (küçük, keskin bir parça)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vreemdvoorwerp': "yabancı madde (yiyecekte olmaması gereken bir şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vervuild': "kirlenmiş (içine kirli bir şey girmiş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ploegleider': "vardiya şefi", // nieuw, nalezen // nagelezen AI 28 nov
    's.foreignbody.1': "Metal dedektörü ötüyor. Hattı durdur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.foreignbody.2': "İkinci hatta cam kırıldı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.foreignbody.3': "Ürünü hatalı ürün kutusuna koy.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.foreignbody.q': "Bu plastik parçasıyla ne yapayım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a': "Onu vardiya şefine göster.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody': "Yiyecekte bir şey mi var? Durdur ve bildir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.b': "Cam, metal, plastik, yara bandı ya da saç asla yiyeceğe karışmamalıdır. Metal dedektörü ötüyor mu ya da garip bir şey mi buluyorsun? Ürünü kenara koy ve vardiya şefine söyle. Cam mı kırıldı? Yakınındaki hattı durdur: neyin atılması gerektiğine vardiya şefi karar verir. Sadece mavi yara bandı kullan, böylece kolayca görülürler. İş alanına asla cam, kalem ya da açıkta duran eşyalar götürme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.p': "Üründe bir şey buldum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.s': "Hattın üstünde cam bir lamba kırılıyor. Ürünler akmaya devam ediyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.o1': "Hattı durdurur ve vardiya şefini çağırırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.o2': "Görebildiğin camları toplarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.o3': "Devam edersin: dedektör camı bulur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.w': "Bir metal dedektörü camı bulmaz. Göremediğin küçük parçalar bir müşteriyi ağır yaralayabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.foodline': "Üretim hattı", // nieuw, nalezen // nagelezen AI 28 nov
    'l.cutting': "Kesmek ve tartmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitbenen': "kemiğini ayırmak (etin kemiklerini kesip çıkarmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fileren': "fileto yapmak (balığı ya da eti yassı parçalara kesmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.portie': "porsiyon", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wegen': "tartmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gewicht': "ağırlık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snijplank': "kesme tahtası", // nieuw, nalezen // nagelezen AI 28 nov
    's.cutting.1': "Her porsiyonu tart.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cutting.2': "Ağırlık fazla düşük.", // nieuw, nalezen // nagelezen AI 28 nov
    's.cutting.3': "Başlamadan önce bıçağını bile.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.q': "Bir kaba ne kadar girmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a': "Beş yüz gram. Teraziye bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting': "Keskin bıçak, güvenli el", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.b': "Keskin bir bıçak kör bir bıçaktan daha güvenlidir: daha az kuvvet gerekir, bu yüzden daha az kayar. Öbür elinde her zaman kesilmeye dayanıklı eldivenini giy. Vücudundan dışarı doğru kes. Bir bıçağı tahtanın üstüne düz bırak, asla bir lavaboya ya da etin altına koyma. Düşen bir bıçağı yakalamaya çalışma: geri çekil. Bıçağı ucu aşağıda, bacağına yakın taşı. Küçük bir kesik bile kapatılmalı ve bildirilmelidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.p': "Bıçağım kör.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.s': "Bıçağın elinden kayıyor ve düşüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.o1': "Geri çekilir ve düşmesine izin verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.o2': "Onu hızlıca yakalarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.o3': "Onu ayağınla durdurursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.w': "Düşen bir bıçağı tutarsan derin keser. Yerde hiçbir zarar veremez.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.labels': "Paketleme ve etiketler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.etiketteren': "etiketlemek (etiket yapıştırmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lotnummer': "parti numarası (bir parti ürün için tek bir numara)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vacuum': "vakumlu (bütün hava çıkmış)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schaal': "tabak (yiyecek için düz bir kap)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.printer': "yazıcı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.omdoos': "dış koli (küçük paketlerin etrafındaki büyük kutu)", // nieuw, nalezen // nagelezen AI 28 nov
    's.labels.1': "Etiketteki tarihin doğru olup olmadığını kontrol et.", // nieuw, nalezen // nagelezen AI 28 nov
    's.labels.2': "Bu paket vakumlu değil. Onu yeniden paketle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.labels.3': "Parti numarasını listeye yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.q': "Üstüne hangi tarih gelmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a': "On gün sonrası. Listeye bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels': "Yanlış bir etiket tehlikelidir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.b': "Etiket müşteriye içinde ne olduğunu, ne kadar ağır olduğunu ve ne zamana kadar iyi olduğunu söyler. Yanlış bir tarih ya da yanlış bir etiket insanları hasta edebilir, örneğin bir alerjen eksik olduğunda. Bu yüzden her yeni üretimin ilk etiketlerini kontrol et: ürünü, tarihi ve parti numarasını. Bir şey yanlış mı? Dur ve amirine söyle. Yanlış etiketli ürünler kenara konur, asla satılmaz. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.p': "Etiket doğru değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.s': "Etiketlerdeki tarihin bir hafta fazla ileri olduğunu görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.o1': "Paketlemeyi durdurur ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.o2': "Devam edersin: bir hafta önemli değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.o3': "Tarihi bir kalemle değiştirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.w': "Yanlış bir tarih, insanların artık güvenli olmayan yiyecekleri yemesine yol açabilir. Şimdi durmak, sonra geri çağırmaktan iyidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.linecleaning': "Hattı temizlemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuim': "köpük", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hogedrukspuit': "basınçlı yıkama makinesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naspoelen': "durulamak (temiz suyla yıkamak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.demonteren': "sökmek (parçalarına ayırmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.borstel': "fırça", // nieuw, nalezen // nagelezen AI 28 nov
    'w.restjes': "artıklar (küçük yiyecek parçaları)", // nieuw, nalezen // nagelezen AI 28 nov
    's.linecleaning.1': "Önce makineyi kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.linecleaning.2': "Köpüğü bandın üstüne püskürt.", // nieuw, nalezen // nagelezen AI 28 nov
    's.linecleaning.3': "Sonra her şeyi temiz suyla durula.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.q': "Bant temizlendi mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a': "Henüz değil. Daha durulamam gerekiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning': "Temizlemeden önce elektriği kes", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.b': "Çalışan bir makineyi asla temizleme. Onu kapat ve kimsenin onu yeniden çalıştıramayacağından emin ol: şirketinin adımlarını izle. Doğru eldiveni, gözlüğü ve çizmeleri giy: temizlik ürünleri cildini ve gözlerini yakabilir. Ürünleri asla karıştırma. Önce artıkları al, sonra köpükle, fırçala ve durula. Elektrik kutularına ya da fişlere su püskürtme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.p': "Makine kapalı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.s': "Bantta biraz et sıkışmış. Makine hâlâ çalışıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.o1': "Önce kapatır, sonra çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.o2': "Elinle hızlıca çekip çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.o3': "Bir bıçakla itip çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.w': "Çalışan bir bant elini bir saniyede içeri çekebilir. Kapatmak sadece bir an sürer.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.haccp': "Kontrol etmek ve yazmak (HACCP)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.controlepunt': "kontrol noktası (bir şeyi kontrol etmen gereken bir adım)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kerntemperatuur': "iç sıcaklık (yiyeceğin içindeki sıcaklık)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.prikthermometer': "batırma termometresi (yiyeceğin içine batırırsın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwijking': "sapma (bir şey olması gerektiği gibi değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steekproef': "numune kontrolü (birkaç ürünü test edersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwaliteitsdienst': "kalite bölümü (QA)", // nieuw, nalezen // nagelezen AI 28 nov
    's.haccp.1': "İç sıcaklığı batırma termometresiyle ölç.", // nieuw, nalezen // nagelezen AI 28 nov
    's.haccp.2': "Her şeyi listeye yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.haccp.3': "Bir şey mi yanlış? Hemen bildir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.q': "Neden her şeyi yazmam gerekiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a': "Böylece yiyeceğin güvenli olduğunu biliriz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp': "HACCP: kontrol et, yaz, bildir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.b': "Her gıda şirketi bir gıda güvenliği planıyla (HACCP) çalışır. Bu plan, soğuk odanın sıcaklığı ya da pişmiş etin iç sıcaklığı gibi, hangi adımlarda bir şeyi kontrol etmen gerektiğini söyler. Kontrol edersin, yazarsın ve imzalarsın. Gerçekten ölçtüğünü yaz, yanlış olduğunda da. Yanlış bir sayı senin suçun değildir, ama onu saklamak tehlikelidir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.p': "Sıcaklık fazla yüksek.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.s': "Saat onda ölçmeyi unuttun. İş arkadaşın diyor ki: “İyi bir sayı yaz geç.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.o1': "Şimdi ölçer ve gerçek saati yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.o2': "Saat on için iyi bir sayı yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.o3': "O satırı boş bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.w': "Liste gerçekte ne olduğunu göstermelidir. Uydurulmuş bir sayı, insanları hasta edebilecek bir sorunu saklar.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.collection': "Çöp toplamak", // nieuw, nalezen // nagelezen AI 28 nov
    'l.binlorry': "Çöp kamyonu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vuilniswagen': "çöp kamyonu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kliko': "tekerlekli çöp kutusu (tekerlekli bir çöp bidonu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kieplift': "kutu kaldırıcı (kutuyu kaldırır ve boşaltır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.treeplank': "arka basamak (kamyonun arkasındaki basamak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijplaatsing': "fazladan çöp (kutunun yanına bırakılan torbalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ophaaldag': "çöp toplama günü", // nieuw, nalezen // nagelezen AI 28 nov
    's.binlorry.1': "Tekerlekli çöp kutusunu kutu kaldırıcıya koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.binlorry.2': "Konteynerin yanında torbalar var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.binlorry.3': "Tekerlekli çöp kutusu fazla ağır. Onu bırak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.q': "Arkada gidebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a': "Hayır, kabine bin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry': "Görünür ol ve içeride git", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.b': "Her turda reflektörlü kıyafetini giy. Kamyona kaldırım tarafından in ve bin, asla trafik tarafından değil. Kamyonun arkasında değil, kabinde git: arkada sadece şirketin buna açıkça izin veriyorsa dur, kamyon geri giderken ya da hızlı giderken ise asla. Kutu kaldırıcı hareket ederken ondan uzak dur. Bir kutu fazla mı ağır ya da içinden bir şey mi çıkıyor? Onu bırak ve bildir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.p': "Bu tekerlekli çöp kutusu fazla ağır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.s': "Bir sonraki sokak çok yakın. Şoför diyor ki: “Arka basamağa çık.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.o1': "Yine de kabine binersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.o2': "Basamağa çıkarsın: yakın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.o3': "Kamyonun arkasından yürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.w': "Hareket eden bir kamyondan düşmek bu işin en büyük tehlikelerinden biridir. Kabinde güvendesin.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.reversing': "Güvenli geri manevra", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achteruitrijden': "geri gitmek (geriye doğru sürmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dodehoek': "kör nokta (şoförün seni göremediği yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanwijzer': "yönlendirici (şoföre yol gösteren kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oogcontact': "göz teması", // nieuw, nalezen // nagelezen AI 28 nov
    'w.piepen': "ötmek, bip sesi çıkarmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.cabine': "kabin (şoförün oturduğu yer)", // nieuw, nalezen // nagelezen AI 28 nov
    's.reversing.1': "Asla kamyonun arkasında durma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.reversing.2': "Seni aynada göremiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.reversing.3': "Şoförle göz teması kur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.q': "Geri gitmeme yardım edebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a': "Evet, soldayım. Aynana bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing': "Geri giden bir kamyonun arkasında asla durma", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.b': "Çöp kamyonlarıyla olan kazaların çoğu, kamyonlar geri giderken olur. Şoför kamyonun tam arkasını göremez: kör nokta. Bu yüzden geri gidebilecek bir kamyonun arkasında asla durma ya da yürüme. Şoförü yandan, birbirinizi aynada görebileceğiniz yerden yönlendir. Göz teması mı kayboldu? Şoför durur. Başlamadan önce açık işaretler üzerinde anlaşın. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.p': "Dur! Seni artık göremiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.s': "Kamyon geri gidiyor. Bir torbayı almak için arkasından yürüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.o1': "Kamyon durana kadar beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.o2': "Hızlı yürürsün: sadece bir saniye.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.o3': "Şoföre el sallar ve gidersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.w': "Bir şoför seni kamyonun arkasında göremez. Bir kaza için bir saniye yeter.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.wastesorting': "Çöp ayırmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.papier': "kâğıt", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plastic': "plastik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gft': "organik atık (meyve, sebze ve bitkiler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.restafval': "evsel atık (ayrılamayan çöp)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.karton': "karton", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blik': "teneke kutu", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesorting.1': "Cam, cam kumbarasına gider.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesorting.2': "Bu evsel atığa gider.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesorting.3': "Kartonu katlayıp düzleştir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.q': "Pizza kutusu nereye gider?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a': "Kâğıtla. Önce yemeği çıkar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting': "İyi ayırmak iş kazandırır", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.b': "Ayrılmış çöp yeniden kullanılabilir: kâğıt kâğıt olur, cam cam olur. Ama yanlış tek bir şey bütün bir yükü bozabilir. Bu yüzden boşaltmadan önce kutunun içine bak. Kâğıdın içinde bir torba evsel atık gibi, oraya ait olmayan bir şey mi var? Onu bırak ya da şirketinin kurallarını izle. Hangi çöpün nereye gittiği şehirden şehire değişir: bölgenin kurallarını öğren. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.p': "Bu buraya ait değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.s': "Bir kâğıt kutusu siyah çöp torbalarıyla dolu. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.o1': "Onu bırakır ve bildirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.o2': "Onu kâğıdın içine boşaltırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.o3': "Torbaları elle çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.w': "Kâğıdın içindeki çöp bütün yükü bozar. Torbalarda keskin ya da kirli şeyler de olabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.wastesafety': "Keskin şeyler ve kaldırmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snijwond': "kesik (keskin bir şeyden olan yara)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.prikken': "batmak (keskin bir uç cildine girer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naald': "iğne", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherp': "keskin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rugpijn': "sırt ağrısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tetanusprik': "tetanos aşısı (yaradaki kirden gelen bir hastalığa karşı iğne)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesafety.1': "Bir torbayı asla altından tutma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesafety.2': "Dikkat, bu torbada cam var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wastesafety.3': "Bana bir iğne battı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.q': "Elimi kestim. Ne yapmalıyım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a': "Yarayı iyice yıka. Ve bana söyle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety': "Bir torbayı asla sıkma", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.b': "Bir çöp torbasında cam, bıçak ya da iğne olabilir. Bu yüzden bir torbayı asla vücuduna bastırma, asla sıkma ve asla bacağına dayayarak taşıma: onu üstünden, senden uzakta tut. Eldivenlerini giy. Dizlerini bükerek ve sırtını düz tutarak kaldır; çöp konteynerini taşıma, it. Bir şey sana battı mı ya da seni kesti mi? Yarayı suyla iyice yıka ve aynı gün amirine söyle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.p': "Bana bir şey battı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.s': "Bir torba yırtılıyor. İçinde bir iğne görüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.o1': "Ona dokunmaz ve bildirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.o2': "Eldivenle alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.o3': "Torbanın içine geri itersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.w': "Eldiven bir iğneyi durdurmaz. Bir iğne hastalık taşıyabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.recycling': "Atık getirme merkezi", // nieuw, nalezen // nagelezen AI 28 nov
    'l.yard': "Atık getirme merkezinde", // nieuw, nalezen // nagelezen AI 28 nov
    'w.milieustraat': "atık getirme merkezi (insanların büyük ya da özel atıklarını getirdiği yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grofvuil': "büyük atık (kanepe gibi büyük eşyalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.puin': "moloz (kırık taşlar ve tuğlalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.matras': "yatak (şilte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weegbrug': "kantar (arabalar ve kamyonlar için bir terazi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afvalpas': "atık kartı (sakinler onu girişte gösterir)", // nieuw, nalezen // nagelezen AI 28 nov
    's.yard.1': "Moloz dört numaralı konteynere gider.", // nieuw, nalezen // nagelezen AI 28 nov
    's.yard.2': "Atık kartınızı görebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.yard.3': "Önce kantarın üstünden geçin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.q': "Bu yatak nereye gider?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a': "Bu yatak arkadaki büyük atık konteynerine gider.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yard': "Yardım et, ama alanı güvenli tut", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.b': "Atık getirme merkezinde ziyaretçilere atıklarının nereye gittiğini söylersin ve iyi ayrılıp ayrılmadığını kontrol edersin. Güler yüzlü ol: birçok insan yılda sadece birkaç kez gelir ve kuralları bilmez. Çocukları ve ziyaretçileri makinelerden ve yüksek konteynerlerin kenarından uzak tut. Ağır şeyleri birlikte kaldırın ya da ziyaretçinin kendi eşyasını taşımasına izin ver. Biri tanımadığın bir şey mi getiriyor? İçeri girmeden önce sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.p': "Bu dört numaralı konteynere gider.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.s': "Bir adam dolu bir torbayı tahta konteynerine atmak istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.o1': "Torbada ne olduğunu sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.o2': "Atmasına izin verirsin: onun çöpü.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.o3': "Onun yerine sen atarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.w': "Yanlış tek bir şey dolu bir konteyneri bozabilir. Güler yüzlü bir soru atığı temiz tutar.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hazardous': "Kimyasal atık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.chemischafval': "kimyasal atık (boya ve yağ gibi tehlikeli atık)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spuitbus': "sprey kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.asbest': "asbest (eski binalarda bulunan tehlikeli bir malzeme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lekken': "sızdırmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gevarensymbool': "tehlike işareti (tehlikeye karşı uyaran bir resim)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vat': "varil", // nieuw, nalezen // nagelezen AI 28 nov
    's.hazardous.1': "Boyayı kimyasal atığın yanına koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hazardous.2': "Bu şişe sızdırıyor. Onu eldivenle al.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hazardous.3': "Asbest iyi paketlenmiş olmalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.q': "Bu şişede ne var?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a': "Bilmiyorum. Onu kenara koy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous': "Bilinmiyor mu? Açma, koklama", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.b': "Boya, yağ, temizlik ürünleri, piller ve sprey kutuları gibi kimyasal atıklar yakabilir, zehirleyebilir ya da patlayabilir. Tehlike işaretlerine bak. Eldiven ve koruyucu gözlük tak. İçinde ne olduğunu koklamak için bir şişeyi asla açma ve ürünleri asla karıştırma. Sızdıran bir şişeyi dik tut ve bir tepsiye koy. Asbest sadece iyi paketlenmişse içeri alınabilir: onu asla kırma ve paketinden çıkarma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.p': "Bunun içinde ne var?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.s': "Bir kadın etiketsiz bir şişe getiriyor. Keskin bir kokusu var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.o1': "Onu ayrı koyar ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.o2': "Onu açar ve ne olduğunu koklarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.o3': "Onu boya variline dökersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.w': "Bilinmeyen ürünler başkalarıyla tepkimeye girebilir. Nereye güvenle gidebileceğini amirin bilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.baler': "Balya presi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.balenpers': "balya presi (atığı bloklar hâlinde sıkıştıran bir makine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.baal': "balya (sıkıştırılmış bir kâğıt ya da plastik bloğu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.persen': "sıkıştırmak, preslemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastlopen': "sıkışmak, takılmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.binddraad': "balya teli", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vulopening': "doldurma ağzı (atığın içeri girdiği yer)", // nieuw, nalezen // nagelezen AI 28 nov
    's.baler.1': "Pres sıkıştı. Acil durdurma düğmesine bas.", // nieuw, nalezen // nagelezen AI 28 nov
    's.baler.2': "Elini asla presin içine sokma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.baler.3': "Balyayı iyice bağla.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.q': "Pres takılıyor. Bir bakabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a': "Hayır. Önce elektrik kesilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler': "Balya presinin içine asla uzanma", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.b': "Bir balya presi çok büyük bir kuvvetle sıkıştırır. Onu sadece nasıl kullanılacağını öğrendiysen kullan. Doldurma ağzına asla elini, kolunu ya da ayağını sokma, makine duruyor gibi görünse de. Takılıyor mu? Acil durdurma düğmesine bas, makineyi kapat ve kimsenin onu açamayacağından emin ol: şirketinin adımlarını izle. Ancak ondan sonra bak. Bir balya presinin ya da konteynerin içine asla tırmanma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.p': "Pres sıkıştı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.s': "Doldurma ağzında bir karton parçası sıkışmış. Makine duruyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.o1': "Makineyi tamamen kapatır, sonra kartonu çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.o2': "Elinle hızlıca çekip çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.o3': "Ayağınla içeri itersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.w': "Duran bir makine yeniden çalışabilir. Elektrik kesilmeden elin tehlikededir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shovel': "Alandaki kepçe", // nieuw, nalezen // nagelezen AI 28 nov
    'w.shovel': "kepçe (önünde bir kova olan büyük bir makine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwaailamp': "döner lamba (bir makinenin üstündeki turuncu ışık)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bunker': "bölme (tek tür atık için büyük, betondan bir alan)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.looppad': "yaya yolu (sadece insanlar için bir yol)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toeteren': "korna çalmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opscheppen': "küreklemek, kepçeyle almak", // nieuw, nalezen // nagelezen AI 28 nov
    's.shovel.1': "Yaya yolunda kal.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shovel.2': "Kepçe geri gidiyor. Dikkat!", // nieuw, nalezen // nagelezen AI 28 nov
    's.shovel.3': "Döner lamba yanıyor. Makine hareket ediyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.q': "Kepçenin yanından geçebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a': "Sadece şoför seni görüyorsa.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel': "Kepçenin yolundan uzak dur", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.b': "Bir kepçe büyüktür ve şoförü etrafında az şey görür, özellikle arkasında. Bu yüzden yaya yollarında kal ve reflektörlü kıyafetini giy. Hareket eden bir makinenin arkasından asla yürüme. Geçmek mi istiyorsun? Şoför seni görüp bir işaret verene kadar bekle. Döner lamba şu anlama gelir: bu makine çalışıyor. Ziyaretçileri ondan çok uzak tut. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.p': "Beni gördün mü?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.s': "Çalışan bir kepçenin yanından geçmen gerekiyor. Şoför başka tarafa bakıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.o1': "O seni görene kadar beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.o2': "Hızlıca yanından geçersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.o3': "Makinenin arkasından yürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.w': "Seni görmemiş bir şoför senin için duramaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.toddlers': "Çocuklar", // nieuw, nalezen // nagelezen AI 28 nov
    'l.nappies': "Bez değiştirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.luier': "bez (çocuk bezi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verschonen': "değiştirmek (bezi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.commode': "alt değiştirme masası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.billendoekje': "ıslak mendil (bebek için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.potje': "lazımlık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zindelijk': "tuvalet eğitimini almış (çocuk tuvaleti kullanabiliyor)", // nieuw, nalezen // nagelezen AI 28 nov
    's.nappies.1': "Sem’in bezini değiştireceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nappies.2': "Bez değiştirdikten sonra ellerini yıka.", // nieuw, nalezen // nagelezen AI 28 nov
    's.nappies.3': "Bir çocuğu alt değiştirme masasında asla yalnız bırakma.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.q': "Noor’un bezini ne zaman değiştirdin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a': "Saat onda. Uygulamada yazıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies': "Bir elin çocuğun üstünde", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.b': "Bir çocuğu alt değiştirme masasına koymadan önce her şeyi hazırla: temiz bir bez, ıslak mendiller ve kıyafetler. Sonra bir elini her zaman çocuğun üstünde tut. Asla uzaklaşma, bir saniyeliğine bile. Her bez değişiminden sonra ellerini yıka ve masayı temizle. Bezi ne zaman değiştirdiğini yaz, böylece anne baba bilir. Bir pişik ya da bir yara mı görüyorsun? Bunu yaz ve bir iş arkadaşına söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.p': "Şu an bezini değiştiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.s': "Bir bebeğin bezini değiştiriyorsun. Islak mendilleri unuttun; odanın öbür tarafındalar. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.o1': "Bebeği yanına alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.o2': "Hızlıca alırsın: yakında.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.o3': "Bebeği bırakır ve seslenirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.w': "Bir bebek bir saniyede alt değiştirme masasından yuvarlanıp düşebilir. Bir çocuğu orada asla yalnız bırakma.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mealtime': "Yemek ve içmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fles': "biberon (bebek için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slabbetje': "mama önlüğü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beker': "kupa (kulplu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kinderstoel': "mama sandalyesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fruithap': "meyve püresi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boertje': "gaz çıkarma (geğirme)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mealtime.1': "Yemekten önce ellerini yıka.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mealtime.2': "Lisa’ya biberonunu saat on ikide ver.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mealtime.3': "Herkes masaya oturur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.q': "Daan bir bisküvi yiyebilir mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a': "Hayır, alerjisi var. Listeye bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime': "Yiyecek vermeden önce listeye bak", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.b': "Bir çocuğa yiyecek ya da içecek vermeden önce listeye bak: bazı çocukların alerjisi var, bazıları da sağlıkları ya da inançları yüzünden belirli yiyecekleri yiyemez. Yemekten önce kendi ellerini ve çocukların ellerini yıka. Çocuklar yiyip içerken otursunlar, asla yürümesinler ya da koşmasınlar. Küçük çocuklar için yiyecekleri küçük kes, örneğin üzümleri parçalara. Bir çocuğa başka bir çocuğun evden getirdiği bir şeyi asla verme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.p': "Bunu yiyebilir mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.s': "Bir çocuk bisküvi için ağlıyor. Bu çocuğu iyi tanımıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.o1': "Önce listeye bakarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.o2': "Verirsin: sadece bir bisküvi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.o3': "Yarım bisküvi verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.w': "Bir bisküvide kuruyemiş, süt ya da yumurta olabilir. Alerjisi olan bir çocuk için bu çok tehlikeli olabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.naptime': "Uyumak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedje': "bebek karyolası (bebek için küçük bir yatak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slaapkamer': "yatak odası, uyku odası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.knuffel': "peluş oyuncak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.speen': "emzik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.babyfoon': "bebek telsizi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slaapzak': "bebek uyku tulumu", // nieuw, nalezen // nagelezen AI 28 nov
    's.naptime.1': "Bebeği sırtüstü yatır.", // nieuw, nalezen // nagelezen AI 28 nov
    's.naptime.2': "Uyku odasına sık sık bakıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.naptime.3': "İşte peluş oyuncağın. İyi uykular.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.q': "Mila uyudu mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a': "Evet, saat birden beri. Birazdan yine bakacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime': "Bebekler sırtüstü uyur", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.b': "Bir bebek en güvenli şekilde sırtüstü, bir uyku tulumunda, kendi karyolasında uyur. Karyolada yastık, açıkta battaniye ve büyük oyuncaklar olmaz. Odayı serin ve havadar tut. Uyuyan çocuklara sık sık bak: bebek telsizi açıkken de bak ve dinle. Bir anne ya da baba bebeğini başka bir şekilde uyutmanı mı istiyor? Önce amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.p': "Gidip uyku odasına bakacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.s': "Bir bebek karyolada yüzüstü uyumuş. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.o1': "Onu nazikçe sırtüstü çevirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.o2': "Uyumaya bırakırsın: artık uyuyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.o3': "Yanına bir yastık koyarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.w': "Sırtüstü yatan bir bebek rahatça nefes alabilir. Bir yastık yüzünü kapatabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.playtime': "Oyun oynamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spelen': "oynamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.speelgoed': "oyuncaklar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zandbak': "kum havuzu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glijbaan': "kaydırak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.puzzel': "yapboz", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buitenspelen': "dışarıda oynamak", // nieuw, nalezen // nagelezen AI 28 nov
    's.playtime.1': "Dışarıda oynayacağız. Montlar giyilsin!", // nieuw, nalezen // nagelezen AI 28 nov
    's.playtime.2': "Oyuncakları topla.", // nieuw, nalezen // nagelezen AI 28 nov
    's.playtime.3': "Kaydırağa aynı anda tek çocuk çıkabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.playtime.q': "Yapbozla oynayabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.a': "Evet, masada. Sonra onu toplarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime': "Güvenli oyun: bak, say, kontrol et", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.b': "Çocuklar oynayarak öğrenir, bu yüzden bir şeyleri denemelerine izin ver. Ama onları her zaman gözünün önünde tut, dışarıda da. Dışarı çıkarken ve içeri dönerken çocukları say. Önce oyun alanını kontrol et: kapı kapalı mı, cam ya da çöp var mı? Küçük parçalı oyuncaklar üç yaşından küçük çocuklar için değildir: boğazlarına kaçabilir. Ağza giren oyuncakları sık sık temizle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.p': "Herkes burada mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.s': "Oyun alanından içeri dönüyorsun. Saydığında bir çocuk eksik çıkıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.o1': "Bir iş arkadaşına söyler ve hemen ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.o2': "Beklersin: çocuk kendisi içeri gelir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.o3': "Yarın yeniden sayarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.w': "Dışarıda yalnız kalan bir çocuk yaralanabilir ya da uzaklaşabilir. Her dakika önemlidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.daycare': "Anne babalar, güvenlik ve grup", // nieuw, nalezen // nagelezen AI 28 nov
    'l.pickup': "Getirmek ve almak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ouder': "anne ya da baba (veli)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afscheid': "vedalaşma", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oppas': "bakıcı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schriftje': "defter (anne babalarla personel arasındaki notlar için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ouderapp': "veli uygulaması (anne babalara fotoğraflar ve mesajlar için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wennen': "alışmak (yeni bir yere alışmak)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pickup.1': "Bunu deftere yazacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pickup.2': "Babana bay bay de.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pickup.3': "Veli uygulamasına bir fotoğraf koyuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.q': "Sem’i bugün kim alacak?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a': "Büyükannesi. O listede var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup': "Sadece listedeki kişilere", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.b': "Bir çocuğu sadece anne ya da babasına ya da anne babanın sana haber verdiği birine teslim et. Kişiyi tanımıyor musun? Kim olduğunu sor, kimliğine bak ve anne babayla ya da amirinle kontrol et. Alırken anne ya da babaya günün nasıl geçtiğini anlat: yemek, uyku, oyun ve özel bir şey varsa. Önemli şeyleri deftere ya da uygulamaya yaz. Başka çocuklar hakkında sadece kendi anne babalarıyla konuş. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.p': "Siz kimsiniz? Anne babayı arayacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.s': "Tanımadığın bir adam Sem’i almaya geliyor. Listede yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.o1': "Sem gitmeden önce anne babayı ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.o2': "Sem’in gitmesine izin verirsin: adını biliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.o3': "Sem’e onu tanıyıp tanımadığını sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.w': "Anne babanın seçtiği biri devralana kadar çocuktan sen sorumlusun.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.childsafety': "Grupta güvenlik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.traphekje': "merdiven kapısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vingerstrip': "parmak koruyucu (kapıda, parmaklar sıkışmasın diye)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verslikken': "boğazına kaçmak (yiyecek yanlış yere gider)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bult': "şişlik (başta)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schaafwond': "sıyrık (cilt sıyrılmış)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toezicht': "gözetim (çocuklara göz kulak olursun)", // nieuw, nalezen // nagelezen AI 28 nov
    's.childsafety.1': "Merdiven kapısını her zaman kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    's.childsafety.2': "Şişliğe biraz buz koyuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.childsafety.3': "Sem’in boğazına bir şey kaçtı. Ona yardım ediyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.q': "Bo düştü mü?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a': "Evet, başında bir şişlik var. Annesini arıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety': "Etrafa bir çocuğun gözüyle bak", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.b': "Küçük çocuklar her şeyi ağızlarına koyar ve her şeye tırmanır. Bu yüzden merdiven kapısını kapalı tut, temizlik ürünlerini ve ilaçları ulaşamayacakları yere koy ve sıcak içecekleri çocuklardan uzak tut. Odayı her gün kontrol et. Bir çocuk yaralanıyor mu? İlk yardım yap, çocuğu teselli et, anne babaya söyle ve bunu yaz. Ciddi mi? 112’yi ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.p': "Merdiven kapısı açık.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.s': "Sıcak kahveni alçak bir masaya koydun. Küçük bir çocuk ona doğru yürüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.o1': "Kahveyi hemen yükseğe koyarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.o2': "Çocuğa ona dokunmamasını söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.o3': "Onu hızlıca içersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.w': "Sıcak kahve küçük bir çocuğu kötü yakabilir. Tek güvenli yer, ulaşamayacağı bir yerdir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.sickchild': "Hasta bir çocuk ve alerjiler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huiduitslag': "döküntü (ciltte kırmızı lekeler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.diarree': "ishal", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overgeven': "kusmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.allergielijst': "alerji listesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.adrenalinepen': "adrenalin kalemi (güçlü bir alerji için ilaç kalemi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.temperaturen': "ateşini ölçmek", // nieuw, nalezen // nagelezen AI 28 nov
    's.sickchild.1': "Sem’in ateşi var. Babasını arıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sickchild.2': "Yemekten önce alerji listesine bak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sickchild.3': "İzin olmadan asla ilaç verme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.q': "Jip nasıl?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a': "Çok sıcak. Ateşini ölçeceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild': "Hasta bir çocuk: tahmin etme, söyle", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.b': "Çocukların nasıl olduğuna dikkat et. Bir çocuk sıcak mı, çok yorgun mu, kusuyor mu ya da döküntüsü mü var? Ateşini ölç, iş arkadaşına söyle ve anne babayı ara. Bir ilacı sadece anne babanın yazılı izniyle ver ve neyi ne zaman verdiğini yaz. Hangi çocukların alerjisi olduğunu ve ilaçlarının nerede olduğunu bil. Güçlü bir alerjik tepki gösteren bir çocuk: öğrendiysen adrenalin kalemini kullan ve 112’yi ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.p': "Çocuğunuz hasta. Gelip onu alabilir misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.s': "Bir anne diyor ki: “Ona saat ikide ateş şurubu ver.” Form yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.o1': "Önce formu imzalamasını istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.o2': "Verirsin: anne istedi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.o3': "Güvenli olsun diye yarısını verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.w': "Yazılı izin olmadan ilaç veremezsin. Form çocuğu da seni de korur.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.grouprules': "Grup ve kurallar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pedagogischmedewerker': "çocuk bakım görevlisi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mentor': "mentor (bir çocuğu yakından takip eden görevli)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vierogenprincipe': "dört göz ilkesi (başka bir yetişkin seni her zaman görebilir ya da duyabilir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.observeren': "gözlemlemek (dikkatle izlemek ve yazmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.peuter': "küçük çocuk (iki ya da üç yaşında bir çocuk)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.groep': "grup (her gün birlikte olan çocuklar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.grouprules.1': "Lisa’nın mentoru benim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.grouprules.2': "Bir iş arkadaşı bizi her zaman görebilir ya da duyabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.grouprules.3': "Daan için endişeleniyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.q': "Grupla tek başıma dışarı çıkabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a': "Evet, ama önce bir iş arkadaşına söyle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules': "Asla gözden uzakta yalnız kalma", // nieuw, nalezen // nagelezen AI 15 dec
    'c.grouprules.b': "Çocuk bakımında, çocuklarla birlikteyken başka bir yetişkin seni her zaman görebilmeli ya da duyabilmelidir. Bu, çocukları ve seni korur. Her çocuğun bir mentoru vardır: o çocuğu yakından takip eden ve anne babayla konuşan bir görevli. Bir çocuk için evdeki durum yüzünden, örneğin morluklar ya da korku yüzünden endişeleniyor musun? Çocuğa fazla soru sorma: adımları bilen amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.p': "Bu çocuk için endişeleniyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.s': "Bir çocukta yine morluklar görüyorsun. Çocuk sessiz. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.o1': "Aynı gün amirine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.o2': "Çocuğa çok soru sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.o3': "Anne babayı arar ve nedenini sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.w': "Bir çocukla ilgili endişelerde amirin adımları bilir. Çok soru çocuğu korkutabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and "Werken via een uitzendbureau" (23 November 2026).
    'u.housekeeping': "Tuvaletler, otel odaları ve makineler", // nieuw, nalezen // nagelezen AI 28 nov
    'l.sanitary': "Tuvaletler ve lavabolar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wastafel': "lavabo (banyoda ya da tuvalette el yıkanan yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toiletpot': "klozet", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toiletborstel': "tuvalet fırçası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.urinoir': "pisuar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kalk': "kireç (musluklarda ve fayanslarda sudan kalan beyaz şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontstopper': "pompa (tıkanmış bir tuvalet ya da gider için bir alet)", // nieuw, nalezen // nagelezen AI 28 nov
    's.sanitary.1': "Önce lavaboları, sonra tuvaletleri yapıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sanitary.2': "Muslukta kireç var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.sanitary.3': "Birinci kattaki tuvalet tıkalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.q': "Tuvaletler bitti mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.a': "Henüz değil. Bir tuvalet tıkalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary': "Temizden kirliye", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.b': "Tuvaletlerde temizden kirliye doğru çalışırsın: önce aynalar ve lavabolar, sonra tuvaletler, en son da zemin. Böylece tuvaletteki kiri lavaboya taşımazsın. Tuvalet için olan renkteki bezleri kullan ve eldiven giy. Tuvalet fırçasını da temizle ve kurumaya bırak. Bir tuvalet tıkalı ya da bozuk mu? Kapıya bir levha as ve bunu bildir. İşin bitince ellerini yıka, eldiven giydiysen de. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.p': "Bu tuvalet tıkalı. Üstüne bir levha asıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.s': "Bir tuvaleti temizledin. Sırada lavabo var. Elinde hâlâ aynı bez var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.o1': "Lavabo için olan renkte bir bez alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.o2': "Aynı bezi kullanırsın: hâlâ temiz görünüyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.o3': "Bezi önce tuvalette çalkalarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sanitary.w': "Tuvaletteki mikroplar bezin üzerindedir, görmesen bile. Yeni bir bez onları ellerden ve yüzlerden uzak tutar.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hotelroom': "Otel odaları", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laken': "çarşaf (yatakta)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kussensloop': "yastık kılıfı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dekbed': "yorgan", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handdoek': "havlu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kamerlijst': "oda listesi (bugün yapman gereken odalar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opmaken': "(yatağı) yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    's.hotelroom.1': "Yatağı temiz çarşaflarla yapıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hotelroom.2': "Banyoya iki temiz havlu koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hotelroom.3': "On iki numaralı oda bitti. On üçe gidiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.q': "Kaç odan kaldı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a': "Dört tane daha. Sonra listem bitiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom': "Kapıyı çal, kim olduğunu söyle ve bekle", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.b': "Bir otel odasına girmeden önce kapıyı çal ve kim olduğunu söyle, örneğin “Housekeeping!”. Biraz bekle ve tekrar çal. Kapıda “Niet storen” levhası mı var? O zaman içeri girme ve bunu oda listene yaz. Misafir odada mı? Şimdi temizleyip temizleyemeyeceğini sor ya da daha sonra gel. Misafirin eşyaları oldukları yerde kalır. Bir misafir bir şey mi unuttu? Onu resepsiyona götür. Hiçbir şeyi asla kendine alma, küçük bir şeyi bile. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.p': "Günaydın. Odayı şimdi temizleyebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.s': "Boş bir odada yatağın altında bir telefon buluyorsun. Misafir gitmiş. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.o1': "Onu resepsiyona götürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.o2': "Kendine alırsın: misafir gitti.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.o3': "Yatağın altında bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.w': "Kayıp eşyalar hâlâ misafire aittir. Resepsiyon onları geri verebilir. Onları almak hırsızlıktır ve işini kaybetmene yol açabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.dosing': "Ürünler ve makineler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doseren': "dozlamak (bir üründen doğru miktarı kullanmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.maatbeker': "ölçü kabı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sprayflacon': "sprey şişesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.concentraat': "konsantre (suyla karıştırdığın güçlü bir ürün)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.veiligheidsblad': "güvenlik bilgi formu (bir ürünün tehlikelerini ve ne yapılacağını söyler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schrobzuigmachine': "zemin yıkama makinesi (zemini fırçalayan ve emerek kurutan bir makine)", // nieuw, nalezen // nagelezen AI 28 nov
    's.dosing.1': "Bir kova suya bir kapak koy.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dosing.2': "Önce etiketi oku.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dosing.3': "Zemin yıkama makinesi şarja takılmalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.q': "Biraz daha ürün koy. O zaman daha temiz olur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a': "Hayır, fazlası daha iyi değil. Ölçü kabını kullanıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing': "Doğru doz, fazlası değil", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.b': "Daha fazla ürün daha iyi temizlemez. Fazlası yapışkan bir tabaka bırakır, böylece zemin daha çabuk kirlenir ve kaygan olabilir. Cildin ve ciğerlerin için de daha kötüdür. Ölçü kabını ya da dozaj pompasını kullan ve etikete uy. Önce su, sonra ürün: böylece sıçramaz. Zemin yıkama makinesini kullanmadan önce şarjlı olduğunu ve deposunda temiz su olduğunu kontrol et. Sonunda kirli su deposunu boşalt ve çalkala. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.p': "Ne kadar koymam gerekiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.s': "Zemin yapışkan kalıyor. Bir iş arkadaşın diyor ki: “İki kat ürün kullan.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.o1': "Etiketteki dozu kullanır ve sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.o2': "İki katını kullanırsın: o zaman temiz olur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.o3': "Ürünü doğrudan zemine dökersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.w': "Yapışkan bir zemin genelde ürünün az değil, fazla olduğunu gösterir. Doğru doz en iyi temizler ve en güvenlisidir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.officenight': "Ofisler, sabah erken ya da akşam geç", // nieuw, nalezen // nagelezen AI 28 nov
    'w.toetsenbord': "klavye", // nieuw, nalezen // nagelezen AI 28 nov
    'w.papierbak': "kâğıt kutusu (eski kâğıtlar için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lichtschakelaar': "ışık düğmesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pantry': "çay ocağı (ofisteki küçük mutfak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deurmat': "kapı paspası (girişteki paspas)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alleenwerken': "tek başına çalışmak (binada başka kimse yok)", // nieuw, nalezen // nagelezen AI 28 nov
    's.officenight.1': "Çöp kutularını ve kâğıt kutusunu boşaltıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.officenight.2': "Masadaki kâğıtlara dokunmuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.officenight.3': "İşim bitince ışığı kapatıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.q': "Bu akşam binada tek başına mı çalışıyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.a': "Evet. İşim bitince sana mesaj atacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight': "Binada tek başına", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.b': "Sabah erken ya da akşam geç bir ofisi genelde tek başına temizlersin. Bir şey olursa ne yapacağını bil: kimi ararsın ve ilk yardım çantası nerede? Telefonunu yanında tut. Amirinle ya da bir iş arkadaşınla, başladığında ve bitirdiğinde mesaj atacağın konusunda anlaş. Tanımadığın kimseyi içeri alma. Kâğıtlara, ekranlara ya da klavyelere temizlik için gerekenden fazla dokunma ve üzerlerinde yazanları asla okuma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.p': "İşim bitti, şimdi eve gidiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.s': "Gece bir adam cam kapıyı çalıyor. Burada çalıştığını ve anahtarını unuttuğunu söylüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.o1': "Açmazsın. Amirini ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.o2': "Onu içeri alırsın: güler yüzlü görünüyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.o3': "Ona kendi anahtarını verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.w': "Herkes orada çalıştığını söyleyebilir. Amirin bunu kontrol edebilir. Senin güvenliğin ve bina önce gelir.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.cooking': "Mutfak ve servis", // nieuw, nalezen // nagelezen AI 28 nov
    'l.knives': "Bıçaklar ve kesmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koksmes': "şef bıçağı (büyük bir mutfak bıçağı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dunschiller': "sebze soyacağı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schillen': "soymak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hakken': "kıymak (çok küçük kesmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.raspen': "rendelemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blokjes': "küpler (küçük kare parçalar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.knives.1': "Havuçları küp küp kes.", // nieuw, nalezen // nagelezen AI 28 nov
    's.knives.2': "Bıçağı lavaboya koyma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.knives.3': "Maydanozu ince kıy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.q': "Soğanları kesebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.a': "Evet, şef. Halka mı, küp mü?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives': "Bıçak bir alettir, oyuncak değil", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.b': "Bıçağını keskin tut: kör bir bıçak daha kolay kayar. Kaymayan bir tahtada kes: altına ıslak bir bez koy. Parmaklarını bir pençe gibi içe doğru bük. Ucu aşağıda, bacağına yakın yürü ve birinin yanından geçerken “Mes!” de. Bir bıçağı asla suyla dolu bir lavaboya koyma: biri onu görmeden tutabilir. Bir bıçak mı düşüyor? Geri çekil, yakalamaya çalışma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.p': "Bıçak! Arkandan geçiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.s': "Kesiyorsun. Bıçağın tahtadan kayıyor ve düşüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.o1': "Geri çekilir ve düşmesine izin verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.o2': "Hızlıca elinle yakalarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.o3': "Ayağınla durdurursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.w': "Düşen bir bıçak elini ya da ayağını derin kesebilir. Yerdeki bir bıçağın sadece yıkanması gerekir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.rawcooked': "Çiğ, pişmiş ve alerjenler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rauw': "çiğ (pişmemiş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gaar': "pişmiş (yemeye hazır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afdekken': "üstünü örtmek (bir kapak ya da folyoyla)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kleurcode': "renk kodu (her yiyecek türü için tek renk tahta ve bıçak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.allergenenlijst': "alerjen listesi (her yemekte ne olduğunu söyler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glutenvrij': "glutensiz (gluten içermeyen)", // nieuw, nalezen // nagelezen AI 28 nov
    's.rawcooked.1': "Çiğ et buzdolabının en altına konur.", // nieuw, nalezen // nagelezen AI 28 nov
    's.rawcooked.2': "Tavuk pişti mi?", // nieuw, nalezen // nagelezen AI 28 nov
    's.rawcooked.3': "Soğuk odadaki kapların üstünü ört.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.q': "Bu sos glutensiz mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a': "Emin değilim. Alerjen listesine bakacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked': "Çiğ ve hazır yiyecek asla birbirine değmez", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.b': "Çiğ et, balık ve yumurta mikrop taşıyabilir. Onları yemeye hazır yiyeceklerden uzak tut. Ayrı bir tahta ve bıçak ya da mutfağının renk kodunu kullan ve çiğ yiyeceğe dokunduktan sonra ellerini yıka. Çiğ et buzdolabının en altına konur, böylece başka yiyeceklerin üstüne hiçbir şey damlamaz. Yiyeceklerin üstünü ört ve üzerine tarih koy. Alerjilerde bir iz bile yeterli olabilir: temiz aletler kullan. Bir restoran, misafirlere bir yemekte hangi alerjenlerin olduğunu söyleyebilmek zorundadır: alerjen listesine bak. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.p': "Çiğ et için hangi tahta?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.s': "Çiğ tavuk kestin. Şimdi bir salata için domates kesmen gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.o1': "Temiz bir tahta ve temiz bir bıçak alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.o2': "Tahtayı bir bezle siler ve devam edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.o3': "Domatesleri aynı tahtada kesersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.w': "Çiğ tavuktaki mikroplar domateslere geçer ve salata bir daha pişirilmez. Temiz bir tahta bunu önler.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.pass': "Bulaşıkhane ve pass", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pass': "pass (tabakların garsonu beklediği tezgâh)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bon': "sipariş fişi (garsondan mutfağa giden sipariş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.spoelkeuken': "bulaşıkhane (bulaşıkların yıkandığı yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vaatwaskorf': "bulaşık sepeti (bulaşık makinesine giren sepet)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorspoelen': "ön durulama yapmak (makineden önce durulamak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.warmhoudlamp': "ısıtma lambası (tabakları sıcak tutar)", // nieuw, nalezen // nagelezen AI 28 nov
    's.pass.1': "Sekiz numaralı masa pass’te.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pass.2': "İki yeni sipariş fişi geliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.pass.3': "Önce tabakları ön durula.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.q': "On iki numaralı masa nerede kaldı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.a': "Pass’te. Şimdi getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass': "Pass: tabaklar beklemez", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.b': "Mutfak, garson için tabakları pass’e koyar. Sıcak yemek misafire çabuk gitmeli, bu yüzden bir tabak pass’te uzun beklemez. Fişi kontrol et: doğru masa, doğru yemekler, tabağın kenarı temiz mi? O zaman al. Bulaşıkhanede: ön durula, her şeyi sepetlere koy ve gerisini makineye bırak. Makine çalışırken açma: buhar çok sıcaktır. Makinenin ürünlerini doldururken eldiven giy. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.p': "Bu hangi masa?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.s': "Pass’te iki tabak var. Hangi masa için olduklarını bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.o1': "Fişe bakar ya da şefe sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.o2': "Onları bekleyen bir masaya götürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.o3': "Başka biri alana kadar beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.w': "Yanlış masaya giden bir tabak, bekleyen iki misafir ve soğuk yemek demektir. Kısa bir soru daha hızlıdır.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.bill': "Yemekler ve hesap", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorgerecht': "başlangıç (ilk yemek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoofdgerecht': "ana yemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nagerecht': "tatlı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reservering': "rezervasyon (önceden ayrılmış bir masa)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pinapparaat': "kart makinesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.apartbetalen': "ayrı ödemek (herkes kendi payını öder)", // nieuw, nalezen // nagelezen AI 28 nov
    's.bill.1': "Rezervasyonunuz var mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.bill.2': "Birlikte mi, ayrı mı ödemek istersiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.bill.3': "Ana yemeği şimdi getireyim mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.q': "Ayrı ödeyebilir miyiz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.a': "Evet, tabii. Kart makinesini alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill': "Masada para: iki kez say", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.b': "Bir misafir öderken tutarı açıkça söyle ve misafirin kart makinesini görmesine izin ver. Nakitte parayı aldığında say, para üstünü verirken bir kez daha say. Para kasaya ya da garson cüzdanına gider, asla kendi cebine değil. Bahşişler (fooi) şirketinin söylediği yere gider, örneğin bahşiş kutusuna. Bir misafir ödemeden mi gitti? Arkasından koşma: müdürüne söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.p': "Kırk beş euro, lütfen.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.s': "Bir misafir sana para veriyor ve diyor ki: “Doğru, tamam.” Parayı saymadın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.o1': "Misafir oradayken sayarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.o2': "Parayı kaldırır, sonra sayarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.o3': "Misafire güvenir ve teşekkür edersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.w': "Sonra sayarsan ve para eksikse, kimse ne olduğunu kontrol edemez. Masada saymak hem misafiri hem de seni korur.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.carework': "Kişisel bakım ve evde bakım", // nieuw, nalezen // nagelezen AI 28 nov
    'l.washing': "Yıkamak ve giydirmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.washandje': "yıkama eldiveni (eldiven gibi küçük bir bez)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.douchestoel': "duş sandalyesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tandenpoetsen': "dişlerini fırçalamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kammen': "taramak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scheren': "tıraş etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.steunkous': "destek çorabı (bacaklar için sıkı bir çorap)", // nieuw, nalezen // nagelezen AI 28 nov
    's.washing.1': "Su yeterince sıcak mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.washing.2': "Yüzünüzü kendiniz yıkamak ister misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.washing.3': "Şimdi destek çoraplarınızı giydiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.q': "Bugün duş almak istemiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.a': "Olur. Lavaboda size yardım edeyim mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing': "Önce sor, ört ve seçmesine izin ver", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.b': "Birini yıkamak çok özel bir şeydir. Ne yapacağını söyle ve önce sor. Yıkamadığın vücut bölümlerini bir havluyla ört. Kapıyı ya da perdeyi kapat. Danışanın seçmesine izin ver: duş mu, lavaboda yıkanmak mı ve hangi kıyafetleri giyeceği. Danışanın hâlâ yapabildiği şeyleri kendisinin yapmasına izin ver, daha yavaş olsa bile. Bir danışan hayır mı diyor? Zorlama. Daha sonra tekrar dene, başka bir şey öner ve hemşireye söyle.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.p': "Bugün ne giymek istersiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.s': "Bir danışan bugün yıkanmak istemediğini söylüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.o1': "Kabul eder ve hemşireye söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.o2': "Yine de yıkarsın: listede var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.o3': "Atlarsın ve hiçbir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.w': "Bir danışan hayır diyebilir. Bakımı zorlamak güveni zedeler. Hemşire nedenine ve neler yapılabileceğine bakabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.observing': "Gözlemlemek ve rapor yazmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rapporteren': "rapor yazmak (gördüğünü bakım dosyasına yazmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zorgdossier': "bakım dosyası (bir danışanın bakımıyla ilgili her şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukplek': "bası yarası (uzun süre yatmaktan ya da oturmaktan oluşan kırmızı bir yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huid': "cilt", // nieuw, nalezen // nagelezen AI 28 nov
    'w.plassen': "çiş yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vochtlijst': "sıvı listesi (bir danışanın ne kadar içtiği)", // nieuw, nalezen // nagelezen AI 28 nov
    's.observing.1': "Hanımefendinin topuğunda kırmızı bir yer var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.observing.2': "Beyefendi bugün az içti.", // nieuw, nalezen // nagelezen AI 28 nov
    's.observing.3': "Bunu bakım dosyasına yazıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.q': "Bayan Jansen’le ilgili özel bir şey var mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.a': "Evet. Bugün neredeyse hiç çiş yapmadı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing': "Düşündüğünü değil, gördüğünü yaz", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.b': "Bakım dosyasına yazdığını bir sonraki iş arkadaşın okur. Gerçekleri yaz: ne gördüğünü, duyduğunu ya da ölçtüğünü ve ne zaman. “Mevrouw is lastig” değil, “Mevrouw wilde niet eten en duwde het bord weg.” Aynı gün, kısa cümlelerle yaz. Hollandaca nasıl yazacağından emin değil misin? Hemşireye söyle ve birlikte yazın. Birini yıkarken cildine bak: geçmeyen kırmızı bir yer bir bası yarasının başlangıcı olabilir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.p': "Gördüğümü yazıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.s': "Bir danışan yıkama sırasında kızgındı. Bunu dosyaya yazman gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.o1': "Ne dediğini, ne yaptığını ve ne zaman olduğunu yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.o2': "Şunu yazarsın: “Zor bir kadın, her zamanki gibi.”", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.o3': "Hiçbir şey yazmazsın: bu normal.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.w': "Gerçekler, bir sonraki iş arkadaşının ve hemşirenin harekete geçmesine yardım eder. Bir fikir ne olduğunu söylemez.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.homecare': "Evde bakım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.thuiszorg': "evde bakım (danışanın kendi evinde bakım)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sleutelkluis': "anahtar kasası (içinde ev anahtarı olan, şifreli küçük bir kutu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zorgplan': "bakım planı (bir danışanın hangi bakımı nasıl aldığı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wijkverpleegkundige': "bölge hemşiresi (evde bakım ekibinin hemşiresi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mantelzorger': "aile bakıcısı (danışana bakan bir akraba ya da arkadaş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmknop': "alarm düğmesi (danışan yardım çağırmak için üzerinde taşır)", // nieuw, nalezen // nagelezen AI 28 nov
    's.homecare.1': "Önce zili çalıyorum. Sonra anahtarı alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.homecare.2': "Bakım planında ne yazıyor?", // nieuw, nalezen // nagelezen AI 28 nov
    's.homecare.3': "Bugün çeyrek saat geç geleceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.q': "Kim o?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a': "Günaydın, evde bakımdan geliyorum. İçeri girebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare': "Birinin evinde misafirsin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.b': "Evde bakımda danışanın kendi evinde çalışırsın. Orada misafirsin: anahtarın olsa bile zili çal ve kim olduğunu söyle. Anahtar kasasının şifresi gizlidir. Onu asla başkalarının görebileceği bir yere yazma ve anahtar kasasını her zaman tekrar kapat. Bakım planına uy: ne yapacağın orada yazar. Bir şey farklı mı, ya da danışan kapıyı açmıyor mu? Öylece gitme. Ekibini ya da bölge hemşiresini ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.p': "Günaydın, evde bakımdan geliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.s': "Zili çalıyorsun. Danışan açmıyor. Arabası orada. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.o1': "Ekibini arar ve beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.o2': "Bir sonraki danışana geçersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.o3': "Bir kez daha çalar, sonra gidersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.w': "Danışan düşmüş ya da hasta olabilir. Ekibin ne yapılacağını ve kimde anahtar olduğunu bilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.liftaids': "Kaldırma aletleri ve güvenlik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glijlaken': "kaydırma çarşafı (danışanı yatakta hareket ettirmek için kaygan bir çarşaf)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tilband': "kaldırma askısı (lift için danışanın altına konur)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stalift': "ayağa kaldırma lifti (danışanın ayağa kalkmasına yardım eder)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkhoogte': "çalışma yüksekliği (yatak kalçanın hizasında)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedhek': "yatak korkuluğu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.transferplank': "transfer tahtası (yataktan sandalyeye kaymak için bir tahta)", // nieuw, nalezen // nagelezen AI 28 nov
    's.liftaids.1': "Yatağı çalışma yüksekliğine getir.", // nieuw, nalezen // nagelezen AI 28 nov
    's.liftaids.2': "Tekerlekli sandalyenin freni çekili mi?", // nieuw, nalezen // nagelezen AI 28 nov
    's.liftaids.3': "Bunu iki kişi yapıyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.q': "Hanımefendiyi tek başına çevirebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a': "Kaydırma çarşafıyla yapabilirim. Hemen alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids': "Kaldırmayı alet yapsın", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.b': "Bir lift kullanmadan önce kontrol et: pil şarjlı mı, askı doğru boyda mı ve yırtık değil mi? Yatağın ve tekerlekli sandalyenin frenlerini çek. Eğilmemek için yatağı kalçanın hizasına getir. Danışana her adımı söyle. Bakım planı bir danışanın hangi alete ihtiyacı olduğunu söyler. Bir alet bozuk ya da eksik mi? Onsuz idare etmeye çalışma: bildir ve bir iş arkadaşından yardım iste. Bir aletin nasıl çalıştığı sana gösterilmedi mi? Başlamadan önce sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.p': "Askı bozuk. Başka bir tane alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.s': "Lifti kullanmak istiyorsun. Askıda küçük bir yırtık var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.o1': "Başka bir askı alır ve yırtığı bildirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.o2': "Kullanırsın: yırtık çok küçük.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.o3': "Askıya bir düğüm atarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.w': "Küçük bir yırtık bir insanın ağırlığı altında büyüyebilir. Liftten düşmek danışanı ağır yaralayabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.shopfloor': "Kasa, stok ve kapanış", // nieuw, nalezen // nagelezen AI 28 nov
    'l.returns': "İadeler ve kasa", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terugbrengen': "geri getirmek (bir ürünü mağazaya)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klantenkaart': "müşteri kartı (puan biriktirmek için bir kart)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.statiegeld': "depozito (boş bir şişe ya da kutu için geri alınan para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kassalade': "kasa çekmecesi (paranın durduğu çekmece)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.streepjescode': "barkod", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tegoedbon': "alışveriş kuponu (daha sonra mağazada harcamak için bir kâğıt)", // nieuw, nalezen // nagelezen AI 28 nov
    's.returns.1': "Müşteri kartıyla puan biriktiriyor musunuz?", // nieuw, nalezen // nagelezen AI 28 nov
    's.returns.2': "Barkod okumuyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.returns.3': "Paranızı geri mi istersiniz, yoksa bir alışveriş kuponu mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.q': "Bu kazağı geri getirmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.a': "Olur. Fişiniz hâlâ duruyor mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns': "İadeler: mağazanın kurallarına uy", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.b': "Her mağazanın iadeler için kendi kuralları vardır: kaç gün, fişle ya da fişsiz, para iadesi ya da alışveriş kuponu. Bunları öğren ve her müşteri için uygula. Emin değil misin? Bir iş arkadaşına ya da müdüre sor ve tek başına karar verme. Vardiyanın sonunda kasa çekmeceni say, mağazan böyle yapıyorsa bir iş arkadaşınla birlikte. Kasadan asla kendin için para alma, bir anlığına ödünç almak için bile. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.p': "Hemen mağaza müdürüne soracağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.s': "Bir müşteri ayakkabılar için parasını geri istiyor. Fişi yok. Kuralı bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.o1': "Müdüre ne yapılacağını sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.o2': "Parayı geri verirsin: kadın kibar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.o3': "Hayır der ve onu gönderirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.w': "Müdür kuralları bilir ve karar verebilir. O zaman müşteri adil bir cevap alır ve suç sende olmaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.facing': "Raf düzeni ve soğuk ürünler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.facen': "rafı düzeltmek (ürünleri öne çekmek, etiketi önde)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afprijzen': "fiyat düşürmek (daha düşük bir fiyat vermek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koelvak': "soğutma rafı (mağazadaki soğuk raf)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.diepvries': "dondurucu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitpakken': "paketten çıkarmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schapkaartje': "raf etiketi (raftaki fiyat kartı)", // nieuw, nalezen // nagelezen AI 28 nov
    's.facing.1': "Önce soğutma rafını, sonra geri kalanı yap.", // nieuw, nalezen // nagelezen AI 15 dec
    's.facing.2': "Her şeyi düzgünce öne çek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.facing.3': "Bugünkü ürünlerin fiyatını düşür.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.q': "Soğutma rafıyla işin bitti mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a': "Neredeyse. Hâlâ rafı düzeltmem gerekiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing': "Önce soğuk, raf dolu görünsün", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.b': "Soğuk ve dondurulmuş ürünler her şeyden önce buzdolabına ya da dondurucuya gider. Uzun süre sıcakta kalmamalılar. Sonra geri kalanı. Rafı düzeltmek şu demektir: ürünleri öne çek, etiketi müşteriye dönük olsun. O zaman raf dolu ve düzenli görünür. Raf etiketini kontrol et: fiyat bu ürün için doğru mu? Kutuları açarken vücudundan dışarı doğru kes ve çok derin kesme: ürüne zarar verebilirsin. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.p': "Önce soğuk ürünler, sonra geri kalanı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.s': "Bir palet süt ve bir palet cips geliyor. Yalnızsın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.o1': "Önce sütü buzdolabına koyarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.o2': "Cipsle başlarsın: daha hafif.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.o3': "Bir iş arkadaşın gelene kadar ikisini de bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.w': "Çok uzun süre sıcakta kalan süt müşterileri hasta edebilir ve atılması gerekir. Cips bekleyebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shrink': "Hasar ve hırsızlık", // nieuw, nalezen // nagelezen AI 28 nov
    'w.derving': "fire (mağazanın kaybı: kırık, eski ya da çalınmış ürünler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afschrijven': "kayıttan düşmek (bir ürünü kayıp olarak kaydetmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.personeelsaankoop': "personel alışverişi (kendi mağazandan aldıkların)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tassencontrole': "çanta kontrolü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kassamedewerker': "kasiyer", // nieuw, nalezen // nagelezen AI 28 nov
    'w.winkelwagen': "alışveriş arabası", // nieuw, nalezen // nagelezen AI 28 nov
    's.shrink.1': "Bu kavanoz kırık. Onu kayıttan düşüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shrink.2': "Alışverişimi bir iş arkadaşımın kasasında ödüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shrink.3': "Çıkışın yanında dolu bir alışveriş arabası duruyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.q': "Çantana bir bakabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a': "Evet, tabii. İşte fişim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink': "Kendi alışverişin: müşteri gibi öde", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.b': "Bir mağaza kırık ürünler, eski ürünler ve hırsızlık yüzünden çok şey kaybeder. Bunu düşük tutmaya yardım et. Kırık ya da hasarlı bir ürün mü? Rafa geri koyma: mağazanın yaptığı gibi kayıttan düş. Kendi alışverişin: her müşteri gibi kasada öde ve fişi sakla. Birçok mağazada kendi alışverişini kendin kasadan geçiremezsin: bunu bir iş arkadaşın yapar. Ödemeden asla bir ürün yeme ya da alma, küçük bir şey bile. Bazı mağazalar çantaları kontrol eder: bu bir mağaza kuralıdır, sana güvenilmediğinin işareti değil. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.p': "Önce öderim ve fişi saklarım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.s': "Vardiyanın sonunda acıkmışsın. Bir sandviçin tarihi bugün geçmiş. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.o1': "Müdüre kuralın ne olduğunu sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.o2': "Yersin: nasılsa atılacak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.o3': "Çantana koyup eve götürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.w': "Birçok mağazada bir ürünü ödemeden almak hırsızlıktır, eski olsa bile. Önce sormak seni güvende tutar.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shopclose': "Mağazayı kapatmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sluitingstijd': "kapanış saati", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rolluik': "kepenk", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kasverschil': "kasa farkı (kasada olması gerekenden fazla ya da az para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kluis': "çelik kasa (para için sağlam bir kutu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overval': "soygun (birinin tehditle para alması)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterdeur': "arka kapı", // nieuw, nalezen // nagelezen AI 28 nov
    's.shopclose.1': "On dakika sonra kapatıyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shopclose.2': "Kasayı iki kişi sayıyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shopclose.3': "Arka kapı kilitli mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.q': "Hızlıca içeri girebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.a': "Üzgünüm, kapalıyız. Yarın saat sekizde açıyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose': "Soygun: ver ve güvende kal", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.b': "Kapanış saatinde kasada çok para olur, bu yüzden mağazaların kuralları vardır: iki kişi say, parayı çelik kasaya götür ve önce arka kapıyı kilitle. Bir soygun mu (overval)? Hayatın paradan daha değerlidir. Sakin kal, söylediklerini yap ve karşı koyma ya da arkalarından koşma. Hatırlayabildiklerini aklında tut: kıyafet, boy, ses. Gittiklerinde: kapıyı kilitle, 112’yi ara ve hiçbir şeye dokunma. Sonra bunu müdürünle ya da güvendiğin biriyle konuş. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.p': "Kapatıyoruz. Kapıyı kilitliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.s': "Bıçaklı bir adam kasandaki parayı istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.o1': "Sakin kalır ve parayı ona verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.o2': "Onunla kavga edersin: para onun değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.o3': "Arkaya koşar ve kendini kilitlersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.w': "Kavga etmek ya da kaçmak bir soyguncuyu sinirli ve daha tehlikeli yapar. Paranın yerine yenisi konabilir. Senin yerine kimse konamaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'u.uitzend': "Geçici iş ajansı üzerinden çalışmak", // nieuw, nalezen // nagelezen AI 28 nov
    'l.hirer': "Ajans ve kullanıcı şirket", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inlener': "kullanıcı şirket (ajansın seni çalışmaya gönderdiği şirket)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vestiging': "şube (ajansın senin şehrindeki ofisi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.intakegesprek': "ilk görüşme (ajansta yapılan ilk konuşma)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opstapplaats': "biniş noktası (ajansın otobüsünün seni aldığı yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrijfsregels': "şirket kuralları (kullanıcı şirketin kuralları)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanspreekpunt': "irtibat kişisi (sorularınla gittiğin kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    's.hirer.1': "Yarın yeni bir kullanıcı şirkette çalışıyorsun.", // nieuw, nalezen // nagelezen AI 28 nov
    's.hirer.2': "Burada irtibat kişim kim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.hirer.3': "Otobüs biniş noktasından saat altıda kalkıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.q': "Yarın yeni bir kullanıcı şirkette başlayabilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.a': "Evet. Saat kaçta orada olmalıyım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer': "İki şirket: kim ne yapar?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.b': "Bir ajans (uitzendbureau) üzerinden çalışırsın, ama işi başka bir şirkette yaparsın: kullanıcı şirket (inlener). Ajans senin işverenindir: sözleşmen, maaşın, maaş bordron ve izin günlerin ajanstan gelir. Kullanıcı şirket iş yerinde sana ne yapacağını söyler ve tıpkı kendi çalışanları için olduğu gibi işinin güvenli olmasını sağlamak zorundadır. Hastalığını ajansının söylediği şekilde bildir: genelde hem ajansa hem kullanıcı şirkete. Ajanstaki irtibat kişinin adını ve telefon numarasını telefonunda sakla. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.p': "Ajansta irtibat kişim kim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.s': "Kullanıcı şirkette bir makineyle çalışman gerekiyor. Kimse sana nasıl yapılacağını göstermedi. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.o1': "Kullanıcı şirketten önce sana göstermesini istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.o2': "Denersin: sorumlu olan ajans.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.o3': "Eve gider ve hiçbir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.w': "Kullanıcı şirket, kendi çalışanlarına olduğu gibi sana da güvenli çalışmayı göstermek zorundadır. Bunu istemek senin hakkın.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.phases': "Sözleşmen ve aşamalar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fase': "aşama (ajans sözleşmendeki bir adım: A, B ya da C)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitzendbeding': "ajans maddesi (kullanıcı şirketin sana artık ihtiyacı olmadığında işin bitebilir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aflopen': "bitmek, sona ermek (bir sözleşme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorwerken': "çalışmaya devam etmek (aynı yerde)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastecontract': "süresiz sözleşme (bitiş tarihi olmayan bir sözleşme)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderbreking': "ara (iki sözleşme arasında işsiz geçen süre)", // nieuw, nalezen // nagelezen AI 28 nov
    's.phases.1': "Şimdi hangi aşamadayım?", // nieuw, nalezen // nagelezen AI 28 nov
    's.phases.2': "Sözleşmem gelecek hafta bitiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.phases.3': "Burada çalışmaya devam edebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.q': "Görevlendirmen cuma günü bitiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a': "Tamam. Benim için başka bir işiniz var mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases': "A, B ve C aşamaları", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.b': "Geçici işçilerin çoğu, geçici işçiler için bir cao’ya (uitzend-cao) göre çalışır. Bu cao’da aşamalar vardır. A aşamasında, kullanıcı şirketin sana artık ihtiyacı olmadığında işin genelde bitebilir (uitzendbeding). B aşamasında belirli süreli sözleşmeler alırsın. C aşamasında ajansla süresiz bir sözleşme alırsın. Her aşamanın ne kadar sürdüğü cao’nda yazar. Ajansa hangi aşamada olduğunu sor ve bütün sözleşmelerini sakla. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.p': "A aşaması benim için ne kadar sürüyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.s': "Uzun süredir aynı ajans için çalışıyorsun. Hâlâ kısa sözleşmeler alıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.o1': "Ajansa hangi aşamada olduğunu sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.o2': "Hiçbir şey: ajans işi her zaman kısadır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.o3': "Bırakır ve başka bir ajans ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.w': "Yeterli süreden sonra cao sana daha fazla güvence verir. Ajans sana nerede olduğunu söyleyebilir ve sendika bunu seninle birlikte kontrol edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.deductions': "Maaş ve kesintiler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inhouding': "kesinti (maaşından düşülen para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastekracht': "kadrolu çalışan (kullanıcı şirketin kendi çalışanı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vervoer': "ulaşım (işe giden otobüs ya da minibüs)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schriftelijk': "yazılı (kâğıt üzerinde ya da bir e-postada)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.navragen': "sorup öğrenmek (bir şeyin doğru olup olmadığını öğrenmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brutoloon': "brüt maaş (vergi ve kesintilerden önceki maaşın)", // nieuw, nalezen // nagelezen AI 28 nov
    's.deductions.1': "Maaş bordromdaki bu kesinti ne?", // nieuw, nalezen // nagelezen AI 28 nov
    's.deductions.2': "Kadrolu çalışanlarla aynı parayı mı kazanıyorum?", // nieuw, nalezen // nagelezen AI 28 nov
    's.deductions.3': "Bunu önce kâğıt üzerinde görmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.q': "Otobüsün masrafını maaşından kesiyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.a': "Buna izin var mı? Önce bunu sorup öğreneceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions': "Maaşından ne kesilebilir?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.b': "Aynı işi yapan kullanıcı şirket çalışanlarıyla en az aynı ücreti alma hakkın var. Maaşından kesilen para (inhouding) maaş bordronda yazmalıdır. Vergi ve primler kanunen kesilir. Bunların dışında ajans asgari ücretten sadece iki masraf kesebilir: konutunun kirası ve sağlık sigortası primi, ve bu da sadece buna yazılı olarak onay verdiysen. Ulaşım, iş kıyafeti, para cezaları ya da sana iş bulma ücreti gibi başka masraflar asgari ücretten kesilemez. Bir kesintiyi anlamıyor musun? Ajanstan bunu yazılı olarak açıklamasını iste. Sağlık sigortası her zaman işle birlikte gelmez. Ajansa onun üzerinden sigortalı olup olmadığını sor ve poliçeyi (Hollandaca: polis) iste. Sigortalı değil misin? Hemen kendin sağlık sigortası yaptır. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen
    'c.deductions.p': "Ajans üzerinden sigortalı mıyım?", // nieuw, nalezen
    'c.deductions.s': "Ajans işe giden otobüs için maaşından para kesiyor. Asgari ücret alıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.o1': "Bunu sorarsın: buna izin yok.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.o2': "Hiçbir şey: her gün otobüse biniyorsun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.o3': "Otobüse binmeyi bırakır ve yürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.w': "Asgari ücretten sadece kira ve sağlık sigortası kesilebilir, ve sadece yazılı onayınla. Sendika ya da Juridisch Loket sana yardım edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.breaking': "Bir şey kırıyorsun", // nieuw, nalezen
    'w.latenvallen': "elinden düşürmek", // nieuw, nalezen
    'w.metopzet': "bilerek (bunu yapmak istedin)", // nieuw, nalezen
    'w.kapotmaken': "kırmak, bozmak", // nieuw, nalezen
    'w.aansprakelijk': "sorumlu (zararı ödemen gerekir)", // nieuw, nalezen
    'w.aansprakelijkheidsverzekering': "sorumluluk sigortası (boş zamanında başkasının bir eşyasını bozarsan öder)", // nieuw, nalezen
    'w.verstandig': "akıllıca (iyi bir fikir)", // nieuw, nalezen
    's.breaking.1': "Yanlışlıkla bir şey kırdım.", // nieuw, nalezen
    's.breaking.2': "Hasarı hemen bildirmek istiyorum.", // nieuw, nalezen
    's.breaking.3': "Hasarı kim ödüyor?", // nieuw, nalezen
    'c.breaking.q': "Ne oldu?", // nieuw, nalezen
    'c.breaking.a': "Barkod okuyucu düştü. Bozuldu.", // nieuw, nalezen
    'c.breaking': "Bir şey kırıldı: kim öder?", // nieuw, nalezen
    'c.breaking.b': "İşte yanlışlıkla bir şey mi kırdın? Hemen bildir. Hasarı genellikle sen değil, işverenin öder. Bunu bilerek yaptıysan ya da çok tehlikeli olduğunu biliyorsan durum farklı olabilir. Boş zamanında başkasının bir eşyasını mı bozdun? O zaman çoğu zaman kendin ödemen gerekir. Sorumluluk sigortası (aansprakelijkheidsverzekering) bunun içindir. Zorunlu değildir ama akıllıcadır. İşverenin hasar için maaşından para mı kesmek istiyor? Hemen imzalama. Önce yardım iste, örneğin Juridisch Loket’ten. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen
    'c.breaking.p': "Bu hasarı kendim mi ödemeliyim?", // nieuw, nalezen
    'c.breaking.s': "İşte bir barkod okuyucuyu düşürüyorsun. Bozuldu. Ne yaparsın?", // nieuw, nalezen
    'c.breaking.o1': "Bunu hemen amirine bildirirsin.", // nieuw, nalezen
    'c.breaking.o2': "Barkod okuyucuyu yerine koyar ve hiçbir şey söylemezsin.", // nieuw, nalezen
    'c.breaking.o3': "Bunu iş arkadaşının yaptığını söylersin.", // nieuw, nalezen
    'c.breaking.w': "Herkesin başına bir kaza gelebilir. Hemen bildir: hasarı genellikle sen değil, işverenin öder.", // nieuw, nalezen
    'l.agencyhome': "Konut ve yardım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisvesting': "konut (ajansın ayarladığı, yaşanacak bir yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisgenoot': "ev arkadaşı (aynı evde yaşayan kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisregels': "ev kuralları (yaşadığın evin kuralları)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huismeester': "ev sorumlusu (eve bakan kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meldpunt': "bildirim noktası (bir sorunu bildirebileceğin yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.advies': "tavsiye", // nieuw, nalezen // nagelezen AI 28 nov
    's.agencyhome.1': "Kendime ait bir kira sözleşmesi istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.agencyhome.2': "Banyoda küf var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.agencyhome.3': "Tavsiye için sendikayı arıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.q': "Cuma günü evden çıkmalısın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.a': "Bu çok kısa. Önce tavsiye alacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome': "Evin ve nereden yardım alacağın", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.b': "Konutunu ajans mı ayarlıyor? O zaman iş sözleşmenden ayrı, yazılı ve sana ait bir kira sözleşmesi alırsın. Bir kopyasını sakla. Sözleşmede ne ödediğin ve kiranın nasıl ve ne zaman bittiği yazar. İşin mi bitiyor? Kira sözleşmen her zaman aynı gün bitmez: ayrılmadan önce tavsiye al. Güvensiz ya da çok kalabalık konut, tehdit ya da çok düşük maaş mı? Yardım al: sendika, Juridisch Loket (ücretsiz hukuki tavsiye), FairWork ya da isimsiz olarak da bildirimde bulunabileceğin Nederlandse Arbeidsinspectie. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.agencyhome.p': "Kira sözleşmemin bir kopyasını alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.s': "İşin bitiyor. Ev sorumlusu bugün evden çıkman gerektiğini söylüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.o1': "Önce sendikaya ya da Juridisch Loket’e sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.o2': "Bugün çıkar ve bir arkadaşında kalırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.o3': "Çantanı toplar ve dışarıda uyursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.agencyhome.w': "Kira sözleşmenin işinden ayrı, kendi kuralları vardır. Tavsiye, gerçekten ne zaman çıkman gerektiğini bilmene yardım eder.", // nieuw, nalezen // nagelezen AI 28 nov
    // The basis units at four lessons (23 November 2026): two new lessons each in Solliciteren, Wonen en papieren, Loon, Verlof, Ziekte, Uitbuiting herkennen, Naar je werk, Je werk afronden, Stage lopen, Meedoen in Nederland and Online op je werk.
    'l.vacancy': "Bir iş ilanını okumak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.advertentie': "ilan (bir iş ya da bir şey sunan metin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eis': "şart (sahip olman ya da yapabilmen gereken şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.parttime': "yarı zamanlı (haftada daha az saat)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.fulltime': "tam zamanlı (tam bir çalışma haftası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sollicitatiebrief': "başvuru mektubu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.contactpersoon': "irtibat kişisi (arayabileceğin ya da yazabileceğin kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    's.vacancy.1': "İlanınızı internette gördüm.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vacancy.2': "İş yarı zamanlı mı, tam zamanlı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.vacancy.3': "Şartlar neler?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.q': "Neden arıyorsunuz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.a': "İş ilanınız için arıyorum. Hâlâ açık mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.result': "İş görüşmesinden sonra", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aangenomen': "işe alınmış (işi aldın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwijzing': "ret (işi alamadın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanbod': "teklif (sana işi öneriyorlar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.proefdag': "deneme günü (denemek için bir günlük iş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nabellen': "tekrar aramak (durumun nasıl olduğunu sormak için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teleurgesteld': "hayal kırıklığına uğramış", // nieuw, nalezen // nagelezen AI 28 nov
    's.result.1': "İşe alındınız!", // nieuw, nalezen // nagelezen AI 15 dec
    's.result.2': "Ret cevabı aldım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.result.3': "Deneme günü ücretli mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.q': "Maalesef başka birini seçiyoruz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a': "Ne yazık. Nedenini sorabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.residence': "Oturma belgelerin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verblijfsvergunning': "oturma izni", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pasfoto': "vesikalık fotoğraf", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vingerafdruk': "parmak izi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geldig': "geçerli (hâlâ kullanılabilir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verloopdatum': "son geçerlilik tarihi (geçerli olduğu son gün)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.volgnummer': "sıra numarası (sıranı gösteren fiş)", // nieuw, nalezen // nagelezen AI 28 nov
    's.residence.1': "Oturma iznim bir yıl daha geçerli.", // nieuw, nalezen // nagelezen AI 28 nov
    's.residence.2': "Pasaportunun son geçerlilik tarihi ne?", // nieuw, nalezen // nagelezen AI 28 nov
    's.residence.3': "Belediyede randevum var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.q': "Oturma izninizin süresi neredeyse doldu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.residence.a': "O zaman hemen yenisine başvuracağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.newhome': "Taşınmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brievenbus': "posta kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meterstand': "sayaç değeri (gaz, elektrik ya da su sayacındaki rakamlar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naambordje': "isim tabelası (kapıdaki adın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.woning': "konut (bir ev ya da bir daire)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.doorsturen': "yönlendirmek (yeni bir adrese göndermek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verhuisdag': "taşınma günü", // nieuw, nalezen // nagelezen AI 28 nov
    's.newhome.1': "Gelecek hafta taşınıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.newhome.2': "Adım posta kutusunda yazmıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.newhome.3': "Yeni adresimi bildiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.q': "Şimdi nerede oturuyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.a': "Yeni bir evde. İşte yeni adresim.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.payparts': "Maaş bordronda neler var", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pensioen': "emeklilik (yaşlandığın zaman için para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.periode': "dönem (bu maaşın haftaları ya da ayı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrag': "tutar (para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.totaal': "toplam", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkorting': "kısaltma (bir kelimenin kısa hâli)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.personeelsnummer': "personel numarası (şirketteki numaran)", // nieuw, nalezen // nagelezen AI 28 nov
    's.payparts.1': "Bu kısaltma ne demek?", // nieuw, nalezen // nagelezen AI 28 nov
    's.payparts.2': "Bu tutar emekliliğime gidiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.payparts.3': "Bu maaş hangi dönem için?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.q': "Personel numaran ne?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a': "En üstte, adımın yanında.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.latepay': "Geç, eksik ya da nakit maaş", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zwartwerken': "kayıt dışı çalışmak (sözleşme yok, vergi yok, kâğıt üzerinde hak yok)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voorschot': "avans (maaş gününden önce maaşının bir kısmı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nabetaling': "geriye dönük ödeme (maaşını düzeltmek için sonra aldığın para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tekort': "eksik (eksik olan para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.betaaldag': "maaş günü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bankafschrift': "banka hesap dökümü (giren ve çıkan paranın listesi)", // nieuw, nalezen // nagelezen AI 28 nov
    's.latepay.1': "Maaşım gecikti.", // nieuw, nalezen // nagelezen AI 28 nov
    's.latepay.2': "Kayıt dışı çalışmıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.latepay.3': "Avans alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.q': "Eksik parayı gelecek ay alacaksın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a': "Bunu yazılı olarak alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.holiday': "Tatilini planlamak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.saldo': "kalan gün (daha kaç günün olduğu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.goedkeuren': "onaylamak (evet demek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verlopen': "süresi dolmak (artık geçerli değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zomervakantie': "yaz tatili", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukte': "yoğun dönem (çok iş)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanvraag': "talep, başvuru (bir şey istersin, çoğu zaman bir formla)", // nieuw, nalezen // nagelezen AI 28 nov
    's.holiday.1': "Daha kaç izin günüm var?", // nieuw, nalezen // nagelezen AI 28 nov
    's.holiday.2': "İznim onaylandı.", // nieuw, nalezen // nagelezen AI 28 nov
    's.holiday.3': "Formu dolduruyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.q': "Yazın iş yoğun. Mayısta tatile gidebilir misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.a': "Temmuzda gitmeyi tercih ederim. O zaman ailem evde.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.special': "Özel izin günleri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bruiloft': "düğün", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begrafenis': "cenaze", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geboorteverlof': "doğum izni (bebek doğduğunda partner için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijzonderverlof': "özel izin (örneğin bir düğün ya da cenaze için)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kerstdagen': "Noel (iki Noel günü)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijvragen': "izin günü istemek", // nieuw, nalezen // nagelezen AI 28 nov
    's.special.1': "Erkek kardeşim evleniyor. İzin günü isteyebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.special.2': "Amcam öldü. Cenaze cuma günü.", // nieuw, nalezen // nagelezen AI 28 nov
    's.special.3': "Noel’de çalışmak zorunda mıyım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.q': "Bebeğin için tebrikler! Doğum izni alıyor musun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a': "Evet, ilk hafta evdeyim.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.unwell': "Kendini iyi hissetmemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoofdpijn': "baş ağrısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.griep': "grip", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verkouden': "nezle olmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.nietlekker': "iyi değil (kendini biraz hasta hissediyorsun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naarhuis': "eve gitmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitzieken': "iyileşene kadar evde kalmak", // nieuw, nalezen // nagelezen AI 28 nov
    's.unwell.1': "Kendimi iyi hissetmiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.unwell.2': "Başım ağrıyor ve nezleyim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.unwell.3': "Eve gidiyorum. Hastayım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.q': "Solgun görünüyorsun. İyi misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a': "Hayır, kendimi iyi hissetmiyorum. Eve gidebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.injury': "İşte yaralanmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedrijfsongeval': "iş kazası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verzekering': "sigorta", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schadevergoeding': "tazminat (zarar için para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oorzaak': "sebep (neden olduğu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.letsel': "yaralanma (vücuduna gelen zarar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verklaring': "ifade (ne olduğu hakkında yazdığın ya da söylediğin)", // nieuw, nalezen // nagelezen AI 28 nov
    's.injury.1': "İş kazası geçirdim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.injury.2': "Sebebi neydi?", // nieuw, nalezen // nagelezen AI 28 nov
    's.injury.3': "İş arkadaşım gördü.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.q': "İfadeni buraya yazar mısın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a': "Evet. Bir kopyasını alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.debt': "Patrona ya da ajansa borç", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lening': "kredi, ödünç para", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lenen': "ödünç almak, ödünç vermek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vastzitten': "sıkışıp kalmak (gidemiyorsun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tussenpersoon': "aracı (para karşılığında iş ayarlayan kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rente': "faiz (bir kredi için ödediğin ek para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.belofte': "söz, vaat", // nieuw, nalezen // nagelezen AI 28 nov
    's.debt.1': "Bu iş için para ödemek zorunda kaldım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.debt.2': "Borcum her ay artıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.debt.3': "Pasaportum aracıda.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.q': "Ancak borcun ödenince gidebilirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.a': "Buna izin yok. Yardım istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.inspection': "Denetim ve başka yardımlar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.inspectie': "denetim (işin adil ve güvenli olup olmadığını kontrol eden kişiler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.controle': "kontrol", // nieuw, nalezen // nagelezen AI 28 nov
    'w.slachtoffer': "mağdur", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mensenhandel': "insan ticareti (insanlar iş ya da seks için kullanılır ve satılır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vertrouwen': "güvenmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tolk': "tercüman", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspection.1': "Yarın denetim geliyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspection.2': "Bir tercüman alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.inspection.3': "Bu adama güvenmiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.q': "Müfettişlerle konuşmak ister misin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.a': "Evet, ama patronum bunu duymamalı.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.carpool': "Araç paylaşımı ve iş minibüsü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.carpoolen': "araç paylaşmak (tek arabayla birlikte işe gitmek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meerijden': "birinin arabasıyla gitmek (başkasının arabasında)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gordel': "emniyet kemeri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.instappen': "binmek (bir arabaya, otobüse ya da trene)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitstappen': "inmek (bir arabadan, otobüsten ya da trenden)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijrijder': "ön yolcu (sürücünün yanında)", // nieuw, nalezen // nagelezen AI 28 nov
    's.carpool.1': "Seninle gelebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.carpool.2': "Emniyet kemerini tak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.carpool.3': "İstasyonda iniyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.q': "Yarın kim sürüyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a': "Ben sürüyorum. Saat altıda seni alırım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.train': "Tren, gecikmeler ve geç kalmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.station': "istasyon", // nieuw, nalezen // nagelezen AI 28 nov
    'w.perron': "peron (trene bindiğin yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overstappen': "aktarma yapmak (başka bir trene ya da otobüse)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitvallen': "iptal olmak (tren gitmiyor)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kaartje': "bilet", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reisplanner': "yolculuk planlayıcı (trenleri ve otobüsleri gösteren bir uygulama)", // nieuw, nalezen // nagelezen AI 28 nov
    's.train.1': "Trenim iptal oldu.", // nieuw, nalezen // nagelezen AI 28 nov
    's.train.2': "Bir kez aktarma yapmam gerekiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.train.3': "Tren hangi perondan kalkıyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.q': "Neden bu kadar geç kaldın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.a': "Trenim iptal oldu. Sana mesaj attım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.checklist': "Bitirmeden önce kontrol et", // nieuw, nalezen // nagelezen AI 28 nov
    'w.checklist': "kontrol listesi (kontrol edilecek şeylerin listesi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afvinken': "işaretlemek (bir görevin yanına tik koymak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overdoen': "yeniden yapmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.compleet': "tam (hiçbir şey eksik değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vergeten': "unutmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.resultaat': "sonuç", // nieuw, nalezen // nagelezen AI 28 nov
    's.checklist.1': "Kontrol listesindeki her şeyi işaretliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.checklist.2': "Sipariş tam mı?", // nieuw, nalezen // nagelezen AI 28 nov
    's.checklist.3': "Bunu yeniden yapmam gerekiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.q': "Hiçbir şeyi unutmadın mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.a': "Kontrol listesine bir kez daha bakacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.leavesite': "İş yerinden ayrılmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.terugzetten': "geri koymak (yerine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vegen': "süpürmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vloer': "zemin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitdoen': "kapatmak (ışığı, bir makineyi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alslaatste': "en son", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterlaten': "bırakmak (yerini nasıl bıraktığın)", // nieuw, nalezen // nagelezen AI 28 nov
    's.leavesite.1': "Yerimi düzenli bırakıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.leavesite.2': "En son kim çıkıyor?", // nieuw, nalezen // nagelezen AI 28 nov
    's.leavesite.3': "Işığı söndür ve kapıyı kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.q': "Bugün en son sen mi çıkıyorsun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.a': "Evet. Her şeyi kapatıyorum ve kapıyı kilitliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.stagedays': "Stajında her gün", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stageplek': "staj yeri (stajını yaptığın şirket)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwezig': "yok, gelmemiş (orada değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanwezig': "mevcut, hazır (orada)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stagevergoeding': "staj ücreti (stajında alabileceğin para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begeleiding': "rehberlik (danışmanından aldığın yardım)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leerling': "öğrenci (okulda)", // nieuw, nalezen // nagelezen AI 28 nov
    's.stagedays.1': "Yarın gelmeyeceğim. Hastayım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.stagedays.2': "Staj ücreti alıyor muyum?", // nieuw, nalezen // nagelezen AI 28 nov
    's.stagedays.3': "Staj yerimde dört gün çalışıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.q': "Dün neden yoktun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a': "Hastaydım. Okulu ve şirketi aradım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.stageend': "Stajının sonu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eindgesprek': "son görüşme (stajının sonunda)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geslaagd': "geçti, başarılı (yeterince iyi yaptın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gezakt': "kaldı, başarısız (bu sefer yeterince iyi değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.herkansing': "telafi (yeni bir şans)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedanken': "teşekkür etmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.trakteren': "ikram etmek (herkese yiyecek güzel bir şey getirmek)", // nieuw, nalezen // nagelezen AI 28 nov
    's.stageend.1': "Yarın son görüşmem var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.stageend.2': "Stajımı geçtim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.stageend.3': "Herkese teşekkür etmek istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.q': "Son günün! Şimdi ne yapacaksın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.a': "Önce diplomamı alacağım. Sonra iş arayacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.neighbours': "Mahallen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buurt': "mahalle", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buurthuis': "mahalle evi (mahallendeki etkinlikler için bir yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.straat': "sokak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kennismaken': "tanışmak (biriyle ilk kez karşılaşmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overlast': "rahatsızlık (başkaları için gürültü ya da sorun)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.buurvrouw': "komşu (bir kadın)", // nieuw, nalezen // nagelezen AI 28 nov
    's.neighbours.1': "Kısa süredir bu sokakta oturuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.neighbours.2': "Kütüphanede Hollandaca pratik yapıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.neighbours.3': "Rahatsızlık için özür dilerim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.q': "Merhaba, ben yeni komşunum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.neighbours.a': "Tanıştığımıza memnun oldum! Ben Ali.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.join': "Okul, spor ve gönüllülük", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijwilliger': "gönüllü (para almadan yardım eden kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijwilligerswerk': "gönüllü iş", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sportclub': "spor kulübü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ouderavond': "veli toplantısı (okulda)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.leraar': "öğretmen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.basisschool': "ilkokul", // nieuw, nalezen // nagelezen AI 28 nov
    's.join.1': "Oğlum ilkokula gidiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.join.2': "Bir spor kulübünde futbol oynuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.join.3': "Cumartesi günleri gönüllü çalışıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.q': "Veli toplantısına geliyor musun?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.a': "Evet. Öğretmenle konuşmak istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.workphotos': "Fotoğraflar ve veriler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gezicht': "yüz", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klantgegevens': "müşteri bilgileri (bir müşterinin adı, adresi, telefonu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onlinezetten': "internete koymak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wissen': "silmek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werktelefoon': "iş telefonu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bestand': "dosya (bilgisayarda)", // nieuw, nalezen // nagelezen AI 28 nov
    's.workphotos.1': "İşle ilgili fotoğrafları internete koymam.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workphotos.2': "Fotoğrafı hemen siliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.workphotos.3': "Onun yüzü fotoğrafta.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.q': "Senin bir fotoğrafını çekebilir miyim? İnternet için.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.a': "Hayır, istemem. İnternette olmak istemiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.device': "Güvenli bir telefon ve bilgisayar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.update': "güncelleme (bir uygulamanın ya da programın yeni sürümü)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.virus': "virüs (bilgisayarına zarar veren bir program)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wifi': "wifi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.usbstick': "USB bellek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.installeren': "yüklemek", // nieuw, nalezen // nagelezen AI 28 nov
    'w.openbaar': "herkese açık (herkes için)", // nieuw, nalezen // nagelezen AI 28 nov
    's.device.1': "Güncellemeyi bu akşam yüklüyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.device.2': "Bu USB bellek yerde duruyordu.", // nieuw, nalezen // nagelezen AI 28 nov
    's.device.3': "Bu wifi güvenli mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.q': "Bu uygulamayı iş telefonuna yükleyebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a': "Önce bilgi işlem bölümüne sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy': "Ara ya da kısa bir mesaj gönder", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.b': "İlanı iyi oku: saatler, yer ve ehliyet ya da sertifika gibi sahip olman gerekenler. Her şeye sahip olman gerekmez: çoğuna sahipsen yine de dene. Ara ya da kısa bir mesaj yaz: adını, hangi iş olduğunu ve onu neden istediğini söyle. Bir iş almak için asla para ödeme ve bir ilan için asla giriş kodlarını gönderme.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.p': "Diplomam yok, ama çok deneyimim var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.s': "Bir ilan 3 yıl deneyim istiyor. Senin 2 yıl deneyimin var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.o1': "Yine de başvurursun ve neler yapabildiğini söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.o2': "Başvurmazsın: deneyimin çok az.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.o3': "3 yıl yazarsın: kimse kontrol etmez.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vacancy.w': "Bir ilan çoğu zaman işin gerçekten gerektirdiğinden fazlasını ister. Neler yapabildiğin konusunda dürüst olmak, yalan söylemekten daha iyi sonuç verir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result': "Bir hayır son değildir", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.b': "Bir hafta sonra hiç haber alamadın mı? Arayıp kibarca sorabilirsin. Hayır cevabı mı aldın? Bir dahaki sefere neyi daha iyi yapabileceğini sor: birçok işveren bunu söyler. Sonra yeniden dene: çoğu insan önce birkaç hayır cevabı alır. Evet cevabı mı aldın? Ne zaman başlayacağını sor ve başlamadan önce sözleşmeni iste. Deneme gününe mi davet edildin? Önceden ne kadar süreceğini ve ücretli olup olmadığını sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.p': "Bir dahaki sefere neyi daha iyi yapabilirim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.s': "Bir iş görüşmesinden sonra e-postayla hayır cevabı alıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.o1': "Neyi daha iyi yapabileceğini kibarca sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.o2': "Hata yaptıklarını yazarak cevap verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.o3': "Başvurmayı bırakırsın: işe yaramıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.w': "Geri bildirim bir sonraki görüşmende sana yardım eder. Kibar bir soru da senin hakkında iyi bir izlenim bırakır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence': "Belgelerin: tarihi kontrol et", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.b': "AB’den misin? O zaman geçerli bir pasaport ya da kimlik kartıyla burada yaşayabilir ve çalışabilirsin: izne ihtiyacın yok. AB dışından mısın? O zaman geçerli bir oturma iznine ihtiyacın var. Kartın üzerinde çalışıp çalışamayacağın yazar. Belgelerinin son geçerlilik tarihini kontrol et. Yeni bir izne IND’de zamanında başvur: tarihten aylar önce, son haftada değil. Her mektubun bir kopyasını sakla. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.p': "İznimin süresi yakında doluyor. Ne yapmam gerekiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.s': "Oturma izninin süresi iki ay sonra doluyor. İşte çok yoğunsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.o1': "Hemen şimdi yenisine başvurursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.o2': "Son haftaya kadar beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.o3': "Hiçbir şey yapmazsın: önce iş gelir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.w': "Geçerli bir izin olmadan çalışmana izin verilmeyebilir. Yeni bir izin zaman alır, bu yüzden erken başlarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome': "Yeni adres mi? Herkese söyle", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.b': "Taşınıyor musun? Yeni adresini hemen belediyeye (gemeente) bildir: bunu yapmak zorundasın. İşverenine, bankana, sigortana ve doktoruna da söyle. Adını posta kutusuna yaz, yoksa mektuplar sana ulaşmaz. Taşınma günü sayaç değerlerini not et ve fotoğraflarını çek. O zaman sadece kullandığının parasını ödersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.p': "Taşındım. Bu benim yeni adresim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.s': "İki hafta önce taşındın. Mektupların hâlâ eski adresine gidiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.o1': "Yeni adresini hemen belediyeye verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.o2': "Beklersin: posta seni bulur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.o3': "Eski komşundan mektuplarını saklamasını istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.w': "Para cezaları ya da vergi mektupları gibi önemli mektupların tarihleri vardır. Yanlış adrese giderlerse onları kaçırabilirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts': "Her satırı oku", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.b': "Maaş bordronda çok satır ve kısa kelimeler var. En üstte: adın, personel numaran ve dönem. Sonra brüt maaşın, saatlerin ve varsa ek ödemeler. Sonra kesilenler: vergi ve primler. Birçok işte emekliliğin için hem sen hem işverenin ödersiniz: kendi payını maaş bordronda görürsün. En altta: net maaşın. Bir satırı anlamıyor musun? İşverenden bunu açıklamasını iste. Bütün maaş bordrolarını sakla. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.p': "Maaş bordromdaki bu satır ne demek?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.s': "Maaş bordronda bir miktar para \"pensioen\" kalemine gidiyor. Nedenini bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.o1': "İşverenden bunu açıklamasını istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.o2': "Şimdi daha çok para almak için bunun durdurulmasını istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.o3': "Görmezden gelirsin: o kadar uzun kalmayacaksın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.w': "Emeklilik parası senin için, ileriye yönelik biriktirilir. İş değiştirdiğinde onu genelde kaybetmezsin. Sormak neyin sana ait olduğunu bilmene yardım eder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay': "Geç ya da nakit maaş mı? Zamanında harekete geç", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.b': "Maaşın sözleşmende ya da cao’nda yazan günde gelmek zorundadır. Gecikti mi, ya da eksik para mı var? Bunu yazılı olarak sor, örneğin bir e-postayla. Banka hesap dökümlerini ve kendi saat listeni sakla. Maaş bordrosu olmadan nakit mi ödeniyorsun? O zaman bu çoğu zaman kayıt dışıdır (zwart): saatlerin kaydedilmez ve sonra işini kanıtlamak ya da bir ödenek almak zordur. Maaş bordrosu iste. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.p': "Maaşım henüz yatmadı. Ne zaman gelecek?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.s': "Patronun diyor ki: \"Bundan sonra sana nakit ödeyeceğim. Bordro yok, böylesi daha kolay.\" Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.o1': "Hayır der ve maaş bordrosu istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.o2': "Evet dersin: nakit daha çok para demek.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.o3': "Evet dersin, ama sadece bu ay için.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.w': "Maaş bordrosu olmadan işin kâğıt üzerinde görünmez. O zaman haklarını kaybedebilirsin, örneğin işini kaybettiğinde bir ödenek hakkını.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday': "İzin günlerin: zamanında kullan", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.b': "Daha kaç izin günün kaldığını kontrol et: çoğu zaman maaş bordronda ya da uygulamada yazar. Tatilini erkenden planla ve yazılı olarak iste. Yasal izin günlerinin süresi yılın bitiminden 6 ay sonra dolar, ama onları kullanamadıysan dolmaz. Cao’ndan ya da sözleşmenden gelen ek günler daha uzun geçerli kalır, genelde 5 yıl. İşin bitiyor mu? O zaman kullanmadığın günler için para alırsın. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.p': "İzin günlerimi bu yıl kullanmak istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.s': "Kasım ayındayız. Bu yıldan hâlâ 12 izin günün var. Amirin bu konuda hiçbir şey söylemiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.o1': "Onları ne zaman kullanabileceğini sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.o2': "Hiçbir şey yapmazsın: sonsuza kadar kalırlar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.o3': "Onları unutursun: artık gittiler.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.w': "İzin günleri dinlenmek içindir ve süreleri dolabilir. Zamanında sorarsan onları hâlâ planlayabilirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special': "Bir düğün, bir cenaze, bir bebek", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.b': "Bebeğin doğdu mu ve sen partner misin? O zaman ilk 4 hafta içinde ücretli 1 hafta doğum izni alırsın. Ondan sonra, doğumdan sonraki 6 ay içinde 5 haftaya kadar ek izin alabilirsin. O zaman UWV ücretinin en fazla %70’ini öder. Cao’n çoğu zaman düğünün için ya da ailende bir cenaze için özel izin (bijzonder verlof) verir. Noel gibi resmî tatiller: hiçbir yasa izinli olduğunu söylemez. İzinli olup olmadığını ya da ek ücret alıp almadığını sözleşmen ya da cao’n söyler. İzin günlerini zamanında iste. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.special.p': "Eşim bebek bekliyor. Doğum iznini nasıl isterim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.s': "Baban yurt dışında vefat etti. Cenazeye gitmek istiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.o1': "İşverenine söyler ve hangi izni alabileceğini sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.o2': "Öylece gidersin ve döndüğünde onlara söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.o3': "Gitmezsin: hiç izin günün kalmadı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.w': "İşverenin bunun çok önemli olduğunu anlar. Birçok cao özel izin verir ve izin günlerini de kullanabilirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell': "İşte ya da tatilde hasta", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.b': "İşte kendini hasta mı hissediyorsun? Eve gitmeden önce amirine söyle: bu senin hastalık bildirimindir. Öylece çekip gitme. Tatilde mi hastalandın? İşverenine evdeki gibi aynı şekilde bildir, yurt dışından da. O zaman hasta günler genelde izin günü sayılmaz. Oradaki bir doktordan bir belge gerekebilir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.p': "Tatilde hastalandım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.s': "Memleketinde tatildesin. Grip oluyorsun ve 5 gün yatakta kalıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.o1': "Hemen işverenine bildirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.o2': "Hiçbir şey: nasılsa tatildesin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.o3': "Döndüğünde işverenine söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.w': "Zamanında bildirirsen hasta günler genelde izin günü sayılmaz. O zaman o günleri daha sonra kullanabilirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury': "İşte yaralandın mı? Not al", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.b': "İşte mi yaralandın? Ne olduğunu, ne zaman ve nerede olduğunu ve kimin gördüğünü yaz. Fotoğraf çek ve doktordan gelen bütün kâğıtları sakla. Kaza raporunun bir kopyasını iste. İş güvenli olmadığı için mi yaralandın? O zaman işverenin genelde zararını ödemek zorundadır. Bunun onların suçu olduğunu kanıtlamak zorunda değilsin: işveren, güvenliğin için yeterince şey yaptığını göstermek zorundadır. Bir şey imzalamadan önce tavsiye al. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.p': "Raporun bir kopyasını alabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.s': "Korumasız bir makinede elini yaralıyorsun. Sonra patronun bir kâğıt imzalamanı istiyor: \"Kendi hatamdı.\" Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.o1': "İmzalamazsın. Önce tavsiye alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.o2': "Sorun çıkmasın diye imzalarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.o3': "İmzalarsın, ama bir fotoğrafını saklarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.w': "İmzaladığın şey sonra önemli olabilir, örneğin tazminat istediğinde. Önce sendikadan ya da Juridisch Loket’ten tavsiye al.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt': "Hiç bitmeyen bir borç", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.b': "Hollanda’da bir ajans sana iş bulduğu için senden para isteyemez. Yolculuk ya da iş için borç para almak zorunda kaldın mı ve borç sürekli artıyor mu? Borç ödenene kadar kalmak zorunda mısın? Bu bir sömürü işaretidir. Bir borç asla çalışmaya devam etmek zorunda olduğun anlamına gelmez: bırakabilirsin. Borçla ilgili her kâğıdı ve mesajı sakla. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.p': "Daha ne kadar ödemem gerekiyor? Bunu yazılı olarak istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.s': "Ajans otobüs biletini ödedi. Şimdi her hafta maaşından para kesiyor ve borç azalmıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.o1': "Yazılı bir liste ister ve yardım alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.o2': "Daha hızlı ödemek için daha çok saat çalışırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.o3': "Hiçbir şey söylemezsin: ajans sana yardım etti.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.w': "Azalmayan bir borç seni sıkışmış hâlde tutar. Listeyle sendika ya da FairWork bunun adil olup olmadığını kontrol edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection': "Denetim senin için var", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.b': "Nederlandse Arbeidsinspectie işin güvenli ve adil olup olmadığını kontrol eder: maaş, saatler ve sömürü. Müfettişler iş yerine gelip çalışanlarla konuşabilir. Onlara gerçeği söyleyebilirsin: bir şeyi kimin bildirdiğini patronuna söylemezler. Kendi dilinde yardıma mı ihtiyacın var? Bir tercüman iste. FairWork sömürü mağdurlarına ücretsiz yardım eder, geçerli belgesi olmayan insanlara da. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.p': "Bir şey anlatmak istiyorum, ama patronum orada olmadan.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.s': "Bir müfettiş çalışma saatlerini soruyor. Patronun sana 8 saat demeni söyledi. Sen 12 saat çalışıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.o1': "Müfettişe gerçeği söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.o2': "Patronunun dediği gibi 8 saat dersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.o3': "Hiçbir şey söylemez ve uzaklaşırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.w': "Müfettiş ancak gerçeği bilirse yardım edebilir. Söylediklerin sana yardım eder, iş arkadaşlarına da.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool': "Arabada: kemer takılı ve masraflarda anlaşın", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.b': "Arabadaki herkes emniyet kemeri takar, arkada da. Sürücünün geçerli bir ehliyeti olmalı ve sürmeden önce alkol içmemeli. Minibüste çok fazla insan mı var, ya da sürücü tehlikeli mi sürüyor? Bunu söyle ve binme. İş arkadaşlarınla araç mı paylaşıyorsun? Yakıt masraflarını nasıl paylaşacağınızda önce anlaşın. Ajansın iş minibüsünde misin? Bunun sana neye mal olduğunu sor ve bunu yazılı olarak al.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.p': "Minibüste çok fazla insan var. Binmiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.s': "İş minibüsünde 9 koltuk var. Bu sabah 11 kişi binmek istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.o1': "Binmezsin ve amirini ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.o2': "Arkada yere oturursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.o3': "Sıkışıp binersin: sadece 20 dakika.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.w': "Koltuk ve kemer olmadan küçük bir kaza çok ciddi olabilir. İşverenin ya da ajansın başka bir yol bulabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train': "Tren mi gecikti? Hemen mesaj at", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.b': "Çıkmadan önce yolculuk planlayıcısına bak: trenler ve otobüsler gecikebilir ya da iptal olabilir. Trenin mi gecikti? Amirine hemen, varacağın saati de yazarak bir mesaj at. Fırtınalı günlerde ya da hatta çalışma olduğunda daha erken bir trene bin. Uzun bir gecikmeden sonra çoğu zaman paranı geri alabilirsin: tren şirketinin web sitesine bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.p': "Trenim gecikti. Saat dokuzda orada olacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.s': "Trenin iptal oldu. Bir sonraki 30 dakika sonra kalkıyor. Vardiyan 40 dakika sonra başlıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.o1': "Geç kalacağını şimdi mesajla bildirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.o2': "Beklersin ve oraya varınca açıklarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.o3': "Eve gidersin: senin suçun değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.w': "Amirin erkenden bilirse daha iyi planlayabilir. Gecikme senin suçun değil, ama bunu haber vermek senin işin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist': "Önce kendin kontrol et", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.b': "\"Klaar\" demeden önce kendi işini kontrol et. Varsa kontrol listesini kullan ve her adımı işaretle. İşine sanki müşteriymişsin gibi bak. Bir şey iyi değil mi? Şimdi yeniden yap: bu, sonradan yapmaktan daha hızlıdır. Emin değil misin? Bir iş arkadaşından bakmasını iste. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.p': "Bitirdim. Bir bakar mısın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.s': "İşin bitti. Kontrol listesinde bir adım işaretlenmemiş. Onu yaptığını düşünüyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.o1': "O adımı tekrar kontrol eder, sonra işaretlersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.o2': "İşaretlersin: muhtemelen yapmışsındır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.o3': "Boş bırakırsın: listeyi kimse okumuyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.w': "Kontrol listesi ancak doğruysa işe yarar. Bir kez daha bakmak bir dakika sürer. Bir hata saatler alabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite': "Bulmak istediğin gibi bırak", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.b': "İşinin sonunda yerini temiz ve güvenli bırak. Aletleri ve malzemeleri yerine koy ve zemini süpür. Kullandığın makineleri ve ışıkları kapat. En son sen mi çıkıyorsun? Pencereleri ve kapıları kontrol et ve şirketinin söylediği şekilde kilitle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.p': "En son ben çıkıyorum. Kapıyı kilitlemem gerekiyor mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.s': "İş yerinde en son sen kaldın. Alarmı nasıl kuracağını bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.o1': "Amirini arar ve sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.o2': "Alarmı kurmadan çıkarsın: geç oldu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.o3': "Bip sesi gelene kadar düğmelere basarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.w': "Alarmı kurulmamış bir bina güvenli değildir. Amirin yarın bir sorunla karşılaşmaktansa bir telefon almayı tercih eder.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays': "Bir öğrenci ve bir iş arkadaşı", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.b': "Staj yerinde öğrenmek için oradasın, ama bir iş arkadaşı gibi çalışırsın: zamanında, iş yerinin kurallarına uyarak ve hasta olduğunda arayarak. Çok soru sorabilirsin: zaten bunun için oradasın. İşin öğrenmene yardım etmeli, bütün gün sadece temizlik ya da taşıma değil. Böyle olmuyor mu? Okuldaki staj danışmanınla konuş. Staj ücreti her zaman verilmez: başlamadan önce bunu sor. Kurallar okuldan okula değişir: staj danışmanına sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.p': "Bunu da öğrenmek istiyorum. İzleyebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.s': "Stajında üç hafta boyunca her gün sadece kantini temizliyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.o1': "Bunu staj danışmanınla konuşursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.o2': "Yaparsın ve hiçbir şey söylemezsin: sen bir öğrencisin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.o3': "Sana başka iş verene kadar evde kalırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.w': "Staj, mesleğini öğrenmek içindir. Danışmanın daha iyi görevler için şirketle konuşabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend': "İyi bitir ve referans iste", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.b': "Son görüşmede neyin iyi gittiğini ve neyin daha iyi olabileceğini duyarsın. Örnekler iste ve bir sonraki işin için not al. İyi geçti mi? Onların adını referans olarak verip veremeyeceğini sor. Son gününde iş arkadaşlarına teşekkür et: burada birçok kişi pasta ya da şeker gibi yiyecek küçük bir şey getirir. Kurallar okuldan okula değişir: staj danışmanına sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.p': "Adınızı referans olarak verebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.s': "Stajının son günü. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.o1': "İş arkadaşlarına teşekkür eder ve vedalaşırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.o2': "Hiçbir şey söylemeden sessizce çıkarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.o3': "Şirketten bir hediye istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.w': "İyi bir veda iyi bir izlenim bırakır. Belki sonra orada çalışmak istersin ya da onlara referans olarak ihtiyacın olur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours': "Komşularına merhaba de", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.b': "Bir sokakta yeni misin? Komşularına merhaba de ve adını söyle. Bu, sonra sorunları çözmeyi kolaylaştırır. Gece mi çalışıyorsun, ya da çok kişiyle mi yaşıyorsun? Akşam geç saatlerde ve gece sessiz ol. Çöpünü doğru günde dışarı çıkar. Kütüphanede ve mahalle evinde çoğu zaman Hollandaca pratik yapabilirsin, bazen ücretsiz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.p': "Merhaba, ben Ali. Yan tarafta oturuyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.s': "Beş iş arkadaşınla yaşıyorsun. Bir komşu, geceleri sık sık gürültü olduğunu söylüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.o1': "Özür dilersin ve sessiz olmak için anlaşırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.o2': "Hepinizin çalıştığını ve dinlenmeniz gerektiğini söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.o3': "Hiçbir şey söylemez ve kapıyı kapatırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.w': "Erken yapılan iyi bir konuşma daha büyük sorunları önler. Seni tanıyan komşular çoğu zaman daha cana yakın ve daha yardımseverdir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join': "Katıl: Hollandacayı daha hızlı öğrenirsin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.b': "İş dışında Hollandacayı en hızlı, insanlarla bir şeyler yaparak öğrenirsin: spor, bir kulüp ya da gönüllü iş. Çocuğun okula mı gidiyor? Hollandacan mükemmel olmasa da veli toplantısına git: öğretmen seninle tanışmak ister. Yavaş Hollandaca konuşulmasını isteyebilir ya da bir çeviri uygulaması kullanabilirsin. Gönüllü iş CV’nde de iyi görünür.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.p': "Biraz daha yavaş konuşur musunuz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.s': "Veli toplantısına davet edildin. Hollandacan henüz iyi değil. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.o1': "Gidersin ve basit Hollandaca ya da bir uygulama kullanırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.o2': "Gitmezsin: öğretmen seni anlamaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.o3': "Meşgul olduğunu söyleyen kısa bir mesaj atarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.w': "Öğretmen senin Hollandacan hakkında değil, çocuğun hakkında konuşmak istiyor. Gelmek, önem verdiğini gösterir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos': "Önce sor, sonra paylaş", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.b': "İşte çekilen bir fotoğraf düşündüğünden fazlasını gösterebilir: bir müşteri, bir danışan, bir ekran ya da üzerinde isimler olan bir kâğıt. İşle ilgili fotoğrafları işvereninin izni olmadan internete koyma ve insanların fotoğraflarını onların onayı olmadan asla koyma. Müşteri bilgileri iş yerinde kalır: onları kendi telefonuna ya da e-postana gönderme. Yanlışlıkla bir şey mi gönderdin? Hemen amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.p': "Önce izin isteyeceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.s': "Bir iş arkadaşın ekip uygulamasına bir müşterinin komik bir fotoğrafını koyuyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.o1': "Bunun doğru olmadığını söyler ve paylaşmazsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.o2': "Paylaşırsın: sadece ekip uygulamasında.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.o3': "Beğenirsin, ama paylaşmazsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.w': "Müşteri bu fotoğrafa evet demedi. Bir uygulamadaki fotoğraflar hızla her yere gidebilir. Bunu kibarca söylemek müşteriyi ve iş arkadaşını korur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device': "Güncellemelere evet, garip belleklere hayır", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.b': "Telefonuna ve bilgisayarına güncellemeleri yükle: hackerların kullandığı açıkları kapatırlar. Bir USB bellek mi buldun? Bilgisayarına takma: bilgi işlem bölümüne ver. İş telefonuna ya da iş bilgisayarına sadece iş yerinin izin verdiği uygulamaları yükle. Herkese açık wifi’de bankana ya da işine giriş yapma. Telefonunu bir kodla kilitle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.p': "Bir USB bellek buldum. Onunla ne yapmalıyım?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.s': "Otoparkta bir USB bellek buluyorsun. Üzerinde \"Salaris\" yazıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.o1': "Bilgi işlem bölümüne verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.o2': "Kimin olduğunu görmek için bilgisayarına takarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.o3': "Eve götürür ve orada bakarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.w': "Bir bellekte virüs olabilir, ilginç görünse bile. Bilgi işlem bölümü onu güvenli bir şekilde kontrol edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" (four lessons) and the VOG lesson of "Werken via een uitzendbureau" (23 November 2026).
    'u.safework': "İş yerinde güvenlik", // nieuw, nalezen // nagelezen AI 28 nov
    'l.vog': "Geçmişin: VOG", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vog': "iyi hal belgesi (VOG: devletten gelen ve geçmişinin bu iş için sorun olmadığını söyleyen bir belge)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.strafblad': "sabıka kaydı (adalet sisteminin, cezalandırıldığın veya şüphelenildiğin suçlar hakkındaki dosyası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.screening': "geçmiş kontrolü (işe başlamadan önce geçmişinin kontrol edilmesi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.personenregister': "çocuk bakımı sicili (çocuk bakımında çalışan herkes bu sicilde olmalıdır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beveiligerspas': "güvenlik görevlisi kartı (güvenlik görevlisi olarak çalışmak için gereken kart)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verleden': "geçmiş", // nieuw, nalezen // nagelezen AI 28 nov
    's.vog.1': "Bakım işlerinde neredeyse her zaman VOG isterler.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vog.2': "VOG’um var ve çocuk bakımı sicilindeyim.", // nieuw, nalezen // nagelezen AI 28 nov
    's.vog.3': "Güvenlik görevlisi kartımı geçmiş kontrolünden sonra alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.q': "Ajans bir VOG istiyor. Onu aldın mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.a': "Hayır. Hâlâ Justis’ten gelecek e-postayı bekliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.safetysigns': "Güvenlik işaretleri", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verbodentoegang': "girmek yasak (bir kapı ya da çit üzerinde kırmızı yuvarlak bir işaret: içeri giremezsin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oordoppen': "kulak tıkaçları (kulaklı mavi yuvarlak bir işaret der ki: burada tak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hoogspanning': "yüksek gerilim (siyah şimşekli sarı bir işaret: tehlike, elektrik)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pijl': "ok (yeşil bir işarette dışarı çıkış yolunu gösterir)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.alleenpersoneel': "sadece personel (kapıda bir yazı: yalnızca burada çalışanlar girebilir)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pictogram': "piktogram (kelimeler olmadan bir şey söyleyen basit bir resim)", // nieuw, nalezen // nagelezen AI 28 nov
    's.safetysigns.1': "Kırmızı yuvarlak bir işaret şu demektir: buna izin yok.", // nieuw, nalezen // nagelezen AI 28 nov
    's.safetysigns.2': "Mavi bir işaret ne yapman gerektiğini söyler.", // nieuw, nalezen // nagelezen AI 28 nov
    's.safetysigns.3': "Acil çıkışa kadar yeşil okları takip et.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safetysigns.q': "Bu sarı işaret ne demek?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.a': "Dikkat, yüksek gerilim. Dokunma.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.substances': "Tehlikeli maddeler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stofmasker': "toz maskesi (burnunu ve ağzını kapatır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.giftig': "zehirli", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bijtend': "aşındırıcı (cildini yakar ya da metali aşındırır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drinkfles': "içecek şişesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opbergen': "kaldırmak, yerine koymak (kendi yerine, örneğin kilitlenen bir dolaba)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.dop': "kapak (bir şişenin ya da bidonun)", // nieuw, nalezen // nagelezen AI 28 nov
    's.substances.1': "Önce etiketteki tehlike işaretine bak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.substances.2': "Onu asla bir içecek şişesine dökme.", // nieuw, nalezen // nagelezen AI 28 nov
    's.substances.3': "Burada toz maskesi takmak zorundasın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.q': "Bu ürün zehirli mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a': "Bu, güvenlik bilgi formunda yazıyor. Ona bakacağım.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.firefight': "Yangın", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ruiken': "koklamak, kokusunu almak (örneğin duman)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zuurstof': "oksijen (havada bulunur; yangının ona ihtiyacı vardır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blussen': "söndürmek (bir yangını)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blusdeken': "yangın battaniyesi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.openvuur': "açık ateş (bir alev, örneğin bir çakmaktan ya da bir gaz brülöründen)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.brandslang': "yangın hortumu (duvardaki bir makarada)", // nieuw, nalezen // nagelezen AI 28 nov
    's.firefight.1': "Yanan yağın üzerine asla su atma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firefight.2': "Sadece küçük bir yangını kendin söndürürsün.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firefight.3': "Yangın battaniyesini tavanın üzerine ört.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.q': "Çöp kutusunda yangın var!", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a': "Küçük. Yangın söndürücüyü getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.permitwork': "İş güvenliği izni, kapalı alanlar ve yük kaldırma", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkvergunningveilig': "iş güvenliği izni (tehlikeli işler için bir güvenlik belgesi: ne, nerede ve hangi tehlikeler; oturma ya da çalışma belgelerin değil)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beslotenruimte': "kapalı alan (bir tank, bir çukur ya da bir kanalizasyon: küçük ve az temiz havalı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gasmeting': "gaz ölçümü (içeri girmeden önce havayı ölçersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mangatwacht': "giriş gözcüsü (girişte dışarıda kalan, irtibatı sürdüren ve alarm veren kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.signaalgever': "işaretçi (vinç operatörüne el işaretleri veren kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hijsen': "kaldırmak (bir yükü vinçle)", // nieuw, nalezen // nagelezen AI 28 nov
    's.permitwork.1': "İş güvenliği izni olmadan başlamayız.", // nieuw, nalezen // nagelezen AI 28 nov
    's.permitwork.2': "Önce gaz ölçümü yapıyoruz. Ancak ondan sonra kapalı alana giriyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    's.permitwork.3': "İşaretçiye bak: kaldır, indir, dur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.q': "Tankın yanında dışarıda kim kalıyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a': "Ben. Giriş gözcüsü benim.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog': "VOG: geçmişinin kontrolü", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.b': "Bazı işler için ajans ya da işveren bir VOG (Verklaring Omtrent het Gedrag) ister. Bu, devletten gelen bir belgedir: geçmişinin bu iş için sorun olmadığını söyler. Bakım, çocuk bakımı ve güvenlik işlerinde neredeyse her zaman buna ihtiyacın olur. Başvuruyu genelde işveren internetten başlatır. Justis’ten bir e-posta alırsın, başvuruyu DigiD ile tamamlar ve ücreti ödersin. Önce kimin ödeyeceğini sor: çoğu zaman işveren parayı geri öder. Çocuklarla ya da korunmasız kişilerle çalışan gönüllüler için çoğu zaman ücretsizdir. Sabıka kaydın mı var? Bu her zaman VOG alamayacağın anlamına gelmez: Justis bu iş için neyin önemli olduğuna bakar. Emin değil misin? Juridisch Loket’e sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.p': "VOG’u kendim mi ödemem gerekiyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.s': "Bir bakımevindeki yeni işin senden VOG istiyor. Yıllar önce polisle bir sorunun olmuştu. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.o1': "Başvurursun ve endişeliysen Juridisch Loket’e sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.o2': "Başvurmazsın: onu asla alamazsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.o3': "Vaktin olmadığını söyler ve başka iş ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.vog.w': "Justis sadece iş için neyin önemli olduğuna bakar. Geçmişinde bir şey olan birçok kişi yine de VOG alır. Emin değilsen tavsiye almak yardımcı olur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns': "VCA nedir?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.b': "VCA bir iş güvenliği sertifikasıdır. Birçok şirket, ajans üzerinden çalışsan da, bunu ister, örneğin inşaatta ve sanayide. Çoğu işçi B-VCA (VCA Basis) yapar; bir amir VOL-VCA yapar. Bir kursa gidersin ve tanınmış bir sınav merkezinde çoktan seçmeli sorularla bir sınava girersin. Sınava çoğu zaman birkaç dilde, örneğin İngilizce ya da Lehçe girebilirsin: sınav merkezine sor. Diploma 10 yıl geçerlidir. Çoğu zaman işveren ya da ajans öder: kendin ödemeden önce sor. Bir ajans her masrafı maaşından kesemez (ajans üzerinden çalışma konusuna bak). Bu derslerde güvenli çalışmada ve VCA’da karşılaştığın bazı kelimeleri öğrenirsin. VCA için bir kursa gidersin ve bir sınava girersin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.p': "VCA kursunu kim ödüyor?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.s': "Bir ajans diyor ki: “VCA’ya ihtiyacın var. Kursu sen ödersin, ya da parasını maaşından keseriz.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.o1': "Kimin ödediğini sorarsın ve bunu yazılı olarak alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.o2': "İşi almak için hemen ödersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.o3': "Hiçbir şey demezsin ve imzalarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.safetysigns.w': "VCA’yı çoğu zaman işveren ya da ajans öder. Bir şey ödemen gerekiyorsa bunu önceden, yazılı olarak bilmek istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances': "Önce etiketi oku, sonra çalış", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.b': "Tehlikeli bir ürünün etiketinde, içinde siyah bir resim olan kırmızı bir baklava şekli vardır: tehlike işareti. Resim tehlikeyi gösterir, örneğin ateş, zehir ya da cildini yakan bir ürün. Etiket ve güvenlik bilgi formu (veiligheidsblad), onunla nasıl güvenli çalışacağını ve bir şey ters giderse ne yapacağını söyler. Onların söylediklerini giy ve tak: eldiven, koruyucu gözlük ya da maske. Kapağı kapat ve ürünü kendi yerine kaldır. Onu asla bir içecek şişesine dökme: biri onu içebilir. Onunla çalışırken yemek yeme, bir şey içme ya da sigara içme ve sonra ellerini yıka. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.p': "Bu ürünün güvenlik bilgi formu nerede?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.s': "Bir iş arkadaşın, yanında götürmek için bir temizlik ürününü boş bir su şişesine döküyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.o1': "Bunun tehlikeli olduğunu söylersin: biri onu içebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.o2': "Hiçbir şey: bu onun kendi şişesi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.o3': "Şişeye küçük bir etiket yapıştırırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.w': "Bir içecek şişesinde ürün su ya da limonata gibi görünür. Biri onu yanlışlıkla içebilir. Ürün kendi ambalajında, etiketiyle birlikte kalır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight': "Küçük yangın mı, büyük yangın mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.b': "Yangının üç şeye ihtiyacı vardır: yakıt, hava ve ısı. Buna yangın üçgeni denir. Birini ortadan kaldırırsan yangın söner. Yangın battaniyesi havayı keser. Su ısıyı alır, ama yanan sıvı yağa ya da katı yağa veya elektrikli şeylere asla su kullanma. Yangın söndürücüye bak: ne için olduğu üzerinde yazar. Köpük ve toz birçok yangında işe yarar; CO2 elektrik yangınları için iyidir. Kıvılcımları ve açık ateşi kolay yanan ürünlerden uzak tut. Sadece küçük bir yangını kendin söndür, ve sadece güvenliyse. Daha mı büyük? Dışarı çık, kapıyı arkandan kapat ve alarm ver. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.p': "Yangın battaniyesi nerede asılı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.s': "Kantinde bir tavadaki yağ alev alıyor. Alevler hâlâ küçük. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.o1': "Yangın battaniyesini tavanın üzerine örtersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.o2': "Üzerine bir bardak su atarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.o3': "Tavayı dışarı taşırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.w': "Yanan yağa su atmak büyük bir ateş topu oluşturur. Battaniye havayı keser ve yangın söner. Yapabiliyorsan ocağı kapat.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork': "Tehlikeli iş: önce izin", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.b': "Yanabilen şeylerin yakınında kaynak yapmak ya da bir tankta veya çukurda çalışmak gibi tehlikeli işler için şirket çoğu zaman bir iş güvenliği izni (werkvergunning) kullanır. Bu bir güvenlik belgesidir, oturma ya da çalışma belgelerin değil. Ne yaptığını, nerede yaptığını, hangi tehlikeler olduğunu ve onlara karşı ne yapılacağını söyler. Onu oku ve ancak imzalandığında başla. Kapalı bir alanda çok az hava ya da tehlikeli bir gaz olabilir: önce gaz ölçümü yapılır ve bir giriş gözcüsü dışarıda kalır. İçeride biri zor durumda mı? Alarm ver: korunmadan asla içeri girme. Vinçle çalışırken işaretleri tek bir kişi verir: işaretçi. Asla asılı bir yükün altında durma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.p': "İş güvenliği izni imzalandı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.s': "Tanktaki iş arkadaşın cevap vermiyor. Giriş gözcüsü sensin. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.o1': "Alarm verirsin ve dışarıda kalırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.o2': "Ona yardım etmek için hızla içeri tırmanırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.o3': "Birkaç dakika beklersin, sonra bakarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.w': "İş arkadaşına zarar veren gaz sana da zarar verebilir. Tanklardaki kurbanların birçoğu yardıma koşan kişilerdi. Alarmdan sonra koruyucu donanımla yardım gelir.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'l.height': "Yüksekte çalışma", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klimmen': "tırmanmak (merdivene ya da iskeleye)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.trede': "basamak (merdivende üstüne bastığın yer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.leuning': "korkuluk (tutunursun, düşmeni de önler)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wiebelen': "sallanmak (hareket ediyor, sağlam durmuyor)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rand': "kenar (çatının, katın ya da deliğin: oradan düşebilirsin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hoogwerker': "yükseltici platform (seni sepetle yukarı kaldıran makine)", // nieuw, nalezen // nagelezen AI 15 dec
    's.height.1': "En üst basamaklarda durma.", // nieuw, nalezen // nagelezen AI 15 dec
    's.height.2': "Burada korkuluk yok. Kenardan uzak dur.", // nieuw, nalezen // nagelezen AI 15 dec
    's.height.3': "Bu iş uzun sürüyor. Yükseltici platformu alıyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.q': "Merdiven sallanıyor. Biraz tutar mısın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.a': "Evet. Sen aşağı inene kadar tutarım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height': "Merdiven kısa işler içindir", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.b': "Yüksekten düşmek, işteki ağır kazaların en sık nedenlerinden biridir. Merdiven kısa ve hafif işler içindir. Daha uzun işler için şirket sana bir iskele ya da yükseltici platform (hoogwerker) verir. Merdiveni düz ve sağlam bir zemine koy. Sallanıyor mu? Aşağı in ve düzgün yerleştir. Hâlâ sağlam durmuyor mu? Bir iş arkadaşından tutmasını iste. Yüzün merdivene dönük tırman ve üç nokta temasını koru: iki ayak ve bir el ya da iki el ve bir ayak. En üst basamaklarda durma. Düşebileceğin bir kenarın yakınında korkuluk olmalı ya da düşme koruması takarsın. Güvensiz mi geliyor? Yukarı çıkmadan önce bunu söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.p': "Merdiveni kim tutacak?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.s': "İki saat boyunca bir duvarda yüksekte çalışman gerekiyor. Sadece bir merdiven var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.o1': "İskele ya da yükseltici platform istersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.o2': "Merdiveni alırsın: daha hızlı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.o3': "Daha yükseğe ulaşmak için merdiveni bir masanın üstüne koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.height.w': "Merdiven kısa ve hafif bir iş içindir. Merdivende iki saat seni yorar ve yorgun insanlar düşer. İskele ya da yükseltici platform daha güvenlidir.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie", the fourth own unit of Productie (23 November 2026).
    'u.process': "Proses endüstrisinde operatör", // nieuw, nalezen // nagelezen AI 28 nov
    'l.plantround': "Tur ve kontrol odası", // nieuw, nalezen // nagelezen AI 28 nov
    'w.controlekamer': "kontrol odası (operatörlerin bütün tesisi ekranlardan izlediği yer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.operator': "operatör (bir tesisin makinelerini çalıştıran ve izleyen kişi)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.drukmeter': "basınç göstergesi, manometre (ibreli yuvarlak bir gösterge)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.niveau': "seviye (bir tankın ya da silonun ne kadar dolu olduğu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snelheid': "hız (bir hattın ya da makinenin ne kadar hızlı çalıştığı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alarmmelding': "alarm mesajı (ekranda bir şeyin yanlış olduğunu söyleyen bir uyarı)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantround.1': "Turumu atıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantround.2': "Basınç çok yüksek.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantround.3': "Değeri yazıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.q': "Ekranda neden bir alarm var?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.a': "İki numaralı tankta seviye çok yüksek.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.plantfault': "Bir arıza", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stilstand': "duruş (hat durur ve hiçbir şey üretilmez)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opstarten': "çalıştırmak, devreye almak (bir makineyi ya da hattı, adım adım)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stilzetten': "durdurmak (bir makineyi doğru şekilde durdurmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.technischedienst': "bakım bölümü (TD: makineleri onarırlar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderhoudsmonteur': "bakım teknisyeni", // nieuw, nalezen // nagelezen AI 28 nov
    'w.resetten': "resetlemek, sıfırlamak (ekrandaki ya da paneldeki bir arızayı silmek)", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantfault.1': "Arıza olduğunda vardiya şefini ararım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantfault.2': "Çalışan bir makinenin içine asla uzanma.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plantfault.3': "Bakım bölümü yolda.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.q': "Hattı yeniden çalıştırabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a': "Hayır, bekle. Teknisyenin kilidi hâlâ üzerinde.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.shiftwork': "Vardiyalar ve geceler", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ploeg': "vardiya ekibi (aynı vardiyalarda çalışan grup)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ploegwissel': "vardiya değişimi (bir ekip eve gider, sonraki ekip başlar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.volcontinu': "kesintisiz, gece gündüz (tesis haftanın her günü gece gündüz çalışır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.overdagslapen': "gündüz uyumak (bir gece vardiyasından sonra)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.broodtrommel': "yemek kutusu", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aflosser': "nöbeti devralan kişi (senin yerini alan iş arkadaşı)", // nieuw, nalezen // nagelezen AI 28 nov
    's.shiftwork.1': "Fabrikamız kesintisiz çalışıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shiftwork.2': "Bunu sonraki vardiya ekibi için kayıt defterine yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.shiftwork.3': "Devir teslim için zamanındayım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.q': "Dün gece ne oldu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a': "Üç numaralı pompa durdu. Kayıt defterinde yazıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.heatdust': "Isı, buhar ve toz", // nieuw, nalezen // nagelezen AI 28 nov
    'w.smeltoven': "ergitme fırını (camı ya da metali eriten çok sıcak bir fırın)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoom': "buhar (çok sıcak su buharı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.stoomleiding': "buhar borusu (buhar görmesen de sıcaktır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hittekleding': "ısıya dayanıklı koruyucu giysi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwartsstof': "kuvars tozu (kilden, kumdan ya da taştan çıkan çok ince toz; akciğerlerine zarar verir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.explosiegevaar': "patlama tehlikesi (havadaki toz ya da buhar patlayabilir; üzerinde EX yazan sarı bir işaret)", // nieuw, nalezen // nagelezen AI 28 nov
    's.heatdust.1': "Ergitme fırınının yanında sık sık su iç.", // nieuw, nalezen // nagelezen AI 28 nov
    's.heatdust.2': "Kuvars tozunu göremezsin. Toz maskeni tak.", // nieuw, nalezen // nagelezen AI 28 nov
    's.heatdust.3': "Burada patlama tehlikesi var: kıvılcım olmaz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.q': "Telefonum bu bölgeye girebilir mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a': "Hayır. Burada patlama tehlikesi var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround': "Turunu at, değerleri yaz", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.b': "Gece gündüz çalışan bir tesisin gözlere ve kulaklara ihtiyacı vardır. Turunda bakar, dinler ve koklarsın: yeni bir ses, bir sızıntı ya da garip bir koku bir sorunun ilk işareti olabilir. Göstergeleri okursun: sıcaklık, basınç, hız ve seviye. Her değeri hemen, saatiyle birlikte listeye ya da sisteme yaz. Sonradan, ezberden değil. Bir değer çok mu yüksek ya da çok mu düşük? Hemen kontrol odasına ya da vardiya şefine söyle. Ekrandaki bir alarm asla “sadece bir alarm” değildir: neden çaldığını bilmeden onu kapatma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.p': "Sıcaklık çok yüksek.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.s': "Turunda basınç biraz fazla yüksek. Vardiyan neredeyse bitiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.o1': "Hemen kontrol odasına söylersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.o2': "Yazarsın ve kimseye söylemezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.o3': "Sonraki vardiyaya bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantround.w': "Bir tesiste küçük bir değişiklik hızla büyüyebilir. Kontrol odası bunu erken öğrenirse, bir şey ters gitmeden önce müdahale edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault': "Durdur, kilitle, sonra onar", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.b': "Arıza olduğunda hat durur ve herkes onun hızla yeniden çalışmasını ister. Ama birçok kaza tam o zaman olur. Çalışan bir makinenin içine asla uzanma, “sadece bir anlığına” bile. Vardiya şefini ya da bakım bölümünü ara. Biri makinede çalışmadan önce makine durdurulur ve kilitlenir, böylece kimse onu çalıştıramaz. Çoğu zaman makinede çalışan herkes üzerine kendi kilidini takar. Ancak bütün kilitler çıkarıldığında ve vardiya şefin güvenli olduğunu söylediğinde yeniden çalıştır. Öğrendiğin şekilde, adım adım çalıştır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.p': "Üzerinde hâlâ bir kilit var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.s': "Makineye bir ürün sıkıştı. Makine hâlâ çalışıyor. Bir iş arkadaşın diyor ki: “Hızlıca çekip çıkar.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.o1': "İçine uzanmazsın: vardiya şefini ararsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.o2': "Elinle hızlıca çekip çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.o3': "Makine çalışırken bir sopayla iterek çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.w': "Hâlâ çalışan bir makine her an hareket edebilir. Durdurulmuş ve kilitlenmiş bir makine sana zarar veremez.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork': "Geceler: uyu, ye, zamanında ol", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.b': "Birçok tesis haftanın her günü gece gündüz çalışır. Sırayla sabah, akşam ve gece vardiyalarında çalışırsın, çoğu zaman üç ya da beş vardiya ekibiyle. Gece vardiyasından sonra karanlık ve sessiz bir odada uyu ve ailene ne zaman uyuduğunu söyle. Belli saatlerde ye ve kendi yemeğini getir: gece yemekhane çoğu zaman kapalıdır. Devir teslim için zamanında ol: iş arkadaşın bekliyor ve tesis yalnız bırakılamaz. Gece vardiyaları için yasada ve çoğu zaman cao’da ek kurallar vardır, örneğin gece vardiyalarından sonraki dinlenme hakkında. Çalıştığın yerde kuralların ne olduğunu sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.p': "Gece vardiyaları için kurallar neler?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.s': "Dört geceden sonra vardiya şefin senden bir gece daha çalışmanı istiyor. Çok yorgunsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.o1': "Çok yorgun olduğunu söyler ve kuralları sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.o2': "Evet der ve bol kahve içersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.o3': "Evet der ve molanda biraz uyursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.w': "Yorgun insanlar daha çok hata yapar ve bir tesiste bir hata tehlikeli olabilir. Gece vardiyalarından sonra dinlenmeyle ilgili kurallar vardır.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust': "Isı, toz ve kıvılcımlar", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.b': "Bir ergitme fırınının, bir pişirme fırınının ya da buharın yakınında çok sıcaktır. Sık sık su iç, susamadan önce de. Isıya dayanıklı koruyucu giysiyi giy ve boruları ya da parçaları eldivensiz tutma: buhar ve sıcak metal yakar, onları görmesen de. Başın mı dönüyor ya da miden mi bulanıyor? Dur, serin bir yere git ve birine söyle. Kilden, kumdan ya da taştan çıkan toz kuvars tozu (kwartsstof) içerebilir. Onu görmezsin, ama akciğerlerine zarar verir. Toz emme sistemini kullan, toz maskeni tak ve tozu asla basınçlı havayla üfleme. Bazı bölgelerde toz ya da buhar patlayabilir: bunu üzerinde EX yazan sarı bir işaret gösterir. Orada: kıvılcım yok, ateş yok ve çoğu zaman normal telefon yok. Her bölgede neye izin verildiğini sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.p': "Kendimi iyi hissetmiyorum. Serin bir yere gidiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.s': "Makinende ince kil tozu var. Bir iş arkadaşın diyor ki: “Hava tabancasıyla üfle.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.o1': "Islak bezle ya da elektrikli süpürgeyle temizlersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.o2': "Üflersin: daha hızlı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.o3': "Sonraki vardiyaya bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.w': "Üflemek tozu havalandırır, havaya ve akciğerlerine. Islak bir bez ya da elektrikli süpürge tozu aşağıda tutar.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (debts, taxes, discrimination, the union, kiln, mixing lab, first weeks, order picking) (26 November 2026).
    'l.discrimination': "Ayrımcılık ve taciz", // nieuw, nalezen // nagelezen AI 28 nov
    'w.andersbehandelen': "farklı davranmak (başkalarından daha kötü)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afkomst': "köken (senin ya da ailenin geldiği ülke ya da grup)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geloof': "din, inanç", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitschelden': "hakaret etmek, sövmek (birine çirkin sözler söylemek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bedreigen': "tehdit etmek (birine zarar vereceğini söylemek)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.geweld': "şiddet", // nieuw, nalezen // nagelezen AI 28 nov
    's.discrimination.1': "Dinim yüzünden bana farklı davranılıyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.discrimination.2': "Beni tehdit ediyor. Kendimi güvende hissetmiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.discrimination.3': "Hayır diyebilirim, patronuma da.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.q': "İyi misin? Sana sürekli hakaret ediyorlar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.a': "Hayır, iyi değilim. Bunu bildireceğim.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.union': "Sendika ve işletme konseyi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lidworden': "üye olmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.contributie': "üyelik aidatı (her ay ödersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opkomenvoor': "savunmak, arkasında durmak (birinin çıkarlarını korumak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onderhandelen': "müzakere etmek, pazarlık etmek (iki taraf anlaşana kadar konuşmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.loonsverhoging': "maaş artışı, zam", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ondernemingsraad': "işletme konseyi (OR: müdürle konuşmak için seçilen iş arkadaşları)", // nieuw, nalezen // nagelezen AI 28 nov
    's.union.1': "Sendikaya üye oluyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.union.2': "Sendika cao hakkında müzakere ediyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.union.3': "İşletme konseyinde kimler var?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.q': "Neden sendika üyesisin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.a': "Bir sorun olduğunda beni savunuyorlar.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.debthelp': "Borçlar ve yardım", // nieuw, nalezen // nagelezen AI 28 nov
    'w.herinnering': "hatırlatma (bir mektup: henüz ödemedin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanmaning': "son ihtar (bir tarihten önce öde, yoksa ek masraflar gelebilir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.betalingsregeling': "ödeme planı (bir borcu küçük parçalar hâlinde ödersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deurwaarder': "icra memuru (borç tahsil eden bir görevli, çoğu zaman bir hâkim karar verdikten sonra)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.schuldhulp': "borç yardımı (belediyeden borçların için ücretsiz yardım)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterstand': "birikmiş borç (çoktan ödemiş olman gereken para)", // nieuw, nalezen // nagelezen AI 28 nov
    's.debthelp.1': "Son ihtar aldım.", // nieuw, nalezen // nagelezen AI 28 nov
    's.debthelp.2': "Taksitle ödeyebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    's.debthelp.3': "Borçlarım için yardım istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.q': "Faturayı henüz ödemediniz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.a': "Doğru. Ödeme planı yapabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.taxes': "Vergi ve yardımlar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.jaaropgave': "yıllık gelir belgesi (işvereninden, bütün yılın maaşının yazılı olduğu bir kâğıt)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blauweenvelop': "mavi zarf (Belastingdienst’ten gelen mektuplar bunun içinde gelir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.teruggave': "iade (geri aldığın vergi parası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitstel': "ek süre (bunu daha sonra yapabilirsin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huurtoeslag': "kira yardımı (kiranı ödemene yardım etmek için devletten gelen para)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.belastingtelefoon': "Belastingdienst’in ücretsiz telefon hattı", // nieuw, nalezen // nagelezen AI 28 nov
    's.taxes.1': "Vergi beyannamesi için yıllık gelir belgeme ihtiyacım var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.taxes.2': "Artık daha çok kazanıyorum. Bunu hemen bildiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.taxes.3': "Belastingdienst’ten para geri alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.q': "Senin için mavi bir zarf var.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a': "Teşekkürler. Hemen açıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.kiln': "Fırın, cam ve seramik", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pers': "pres (kili ya da tozu bir şekle bastıran makine)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.glazuur': "sır (bir fayansın ya da fincanın üstündeki parlak, cam gibi katman)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tunneloven': "tünel fırın (uzun bir fırın; ürünler içinden yavaşça geçer)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scherf': "kırık parça (kırık cam ya da fayanstan keskin bir parça)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gloeiend': "kızgın, akkor (o kadar sıcak ki kırmızı parlar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.armbeschermer': "kol koruyucu (kolunu kesiklere karşı koruyan bir kılıf)", // nieuw, nalezen // nagelezen AI 28 nov
    's.kiln.1': "Fayanslar tünel fırından yavaşça geçiyor.", // nieuw, nalezen // nagelezen AI 28 nov
    's.kiln.2': "Bu fayansta bir çatlak var. Bu ıskarta.", // nieuw, nalezen // nagelezen AI 28 nov
    's.kiln.3': "Camın yanında kol koruyucularını tak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.q': "Kırık parçaları elimle toplayabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a': "Hayır. El süpürgesi ve faraş kullan.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mixlab': "Karıştırma salonu ve laboratuvar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.batch': "parti (tek bir tarifle bir seferde yapılan miktar)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.afwegen': "tartmak (tarif ne diyorsa tam o kadar tartmak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mengvat': "karıştırma tankı (içinde karıştırıcı olan büyük bir tank)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.labjas': "laboratuvar önlüğü", // nieuw, nalezen // nagelezen AI 28 nov
    'w.laboratorium': "laboratuvar (lab: burada ürünü test ederler)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.grondstof': "hammadde (ürünü ondan yaptığın şey)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mixlab.1': "Hammaddeleri tam olarak tart.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mixlab.2': "Laboratuvar için numune alıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mixlab.3': "Bu hangi parti? Etikete bak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.q': "Parti onaylandı mı?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a': "Henüz değil. Laboratuvar numuneyi test ediyor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination': "Haksız muamele mi? Bu senin suçun değil", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.b': "Ayrımcılık, kim olduğun yüzünden sana farklı ya da daha kötü davranılmasıdır: kökenin, ten rengin, dinin, cinsiyetin, yaşın, bir engelin ya da kimi sevdiğin yüzünden. Taciz ise örneğin istenmeyen dokunma, cinsel sözler, tehditler ya da sana hakaret edilmesidir. İkisi de iş yerinde yasaktır ve bu asla senin suçun değildir. Hayır diyebilirsin, patronuna da. Ne olduğunu, ne zaman olduğunu ve kimin gördüğünü yaz. Amirinle konuş, ya da şirketinde varsa vertrouwenspersoon ile. İşinin dışında, şehrindeki ayrımcılıkla mücadele bürosu ücretsiz yardım eder (discriminatie.nl). College voor de Rechten van de Mens de ücretsiz olarak bir karar verebilir. Şiddet ya da tehdit mi? Polise git. Tehlikedeysen: 112’yi ara. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.p': "Bir şey bildirmek istiyorum. Sizinle gizli olarak konuşabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.s': "Bir iş arkadaşın nereden geldiğin için sana sık sık hakaret ediyor. Diğerleri gülüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.o1': "Bunu yazar ve güvendiğin birine anlatırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.o2': "Hiçbir şey söylemezsin: bu işin bir parçası.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.o3': "İşi bırakırsın ve nedenini kimseye söylemezsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.w': "Kökenin yüzünden hakaret etmek ayrımcılıktır ve buna izin yoktur. Bunu yazıp anlattığında, biri bunu durdurman için sana yardım edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union': "Birlikte daha güçlüsünüz", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.b': "Bir sendika (vakbond), örneğin FNV ya da CNV, çalışanları savunur. İşverenlerle maaş ve iş hakkında anlaşmalar yapar: cao. Birçok cao bir sektördeki herkes için geçerlidir, üye olmasan da. Üyeler her ay bir aidat (contributie) öder ve tavsiye ve yardım alır, örneğin maaşla ya da işten çıkarılmayla ilgili bir sorunda. Zamanında üye ol: sendika çoğu zaman sadece üye olduktan sonra başlayan bir sorunda yardım eder. Üye olmak senin kendi seçimindir ve işverenin bunun için seni cezalandırması yasaktır. 50 ya da daha fazla çalışanı olan bir şirketin bir işletme konseyi (ondernemingsraad, OR) olmak zorundadır: çalışanların seçtiği iş arkadaşları. OR müdürle örneğin çalışma saatleri ve güvenlik hakkında konuşur. Daha küçük bir şirketin bir personel temsilciliği (personeelsvertegenwoordiging) olabilir. Soruların mı var? OR’daki bir iş arkadaşına sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.p': "Yeni çalışma planlarıyla ilgili bir sorum var. OR bu konuda bir şey yapabilir mi?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.s': "Şirketin çok daha fazla akşam vardiyası planlıyor. Birçok iş arkadaşın bundan memnun değil. Ne yapabilirsin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.o1': "Bunu OR’daki bir iş arkadaşına sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.o2': "Akşamları işe gelmeyi bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.o3': "Hiçbir şey söylemezsin: hiçbir şey değişmez.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.w': "OR’un çalışma saatleriyle ilgili kurallarda söz hakkı vardır. Bunları bütün çalışanlar adına, birlikte, müdürle konuşabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp': "Her mektubu aç ve erkenden yardım iste", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.b': "Bir faturayı zamanında ödemedin mi? O zaman önce bir hatırlatma (herinnering), sonra bir son ihtar (aanmaning) alırsın. Bir şirket bunun için senden ek masraf almadan önce, ödemen için sana 14 gün vermek zorundadır. Bu yüzden her mektubu aç, ondan korksan bile. Hepsini bir kerede ödeyemiyor musun? Ara ya da yaz ve bir ödeme planı (betalingsregeling) iste. Deurwaarder (icra memuru), çoğu zaman bir hâkim karar verdikten sonra borçları tahsil eden bir görevlidir. Örneğin maaşının bir kısmını alabilir, ama sana her zaman geçinmeye yetecek kadar bırakmak zorundadır. Borçların mı var? Borçlar daha küçükken erkenden yardım iste. Gemeente ücretsiz borç yardımı (schuldhulp) verir. Ücretsiz bir test yapmak ve yakınında yardım bulmak için geldfit.nl’ye bakabilirsin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.p': "Hepsini bir kerede ödeyemiyorum. Taksitle ödeyebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.s': "Telefon faturan için bir son ihtar alıyorsun. Bu ay paran yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.o1': "Şirketi arar ve bir ödeme planı istersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.o2': "Mektubu kaldırır ve beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.o3': "“Şimdi al, sonra öde” ile hızlıca borçlanırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debthelp.w': "Zamanında söylediğinde şirket çoğu zaman küçük ödemelere razı olabilir. Kaldırdığın bir mektup ortadan kalkmaz: masraflar sadece artar.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes': "Vergi beyannamen ve yardımların", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.b': "Geçen yılın vergi beyannamesi (aangifte) 1 Mayıs’tan önce verilmelidir. Bunu yapmanı isteyen bir mektup mu aldın? O zaman yapmak zorundasın. Bazen para geri alırsın. İşvereninden yıllık gelir belgesine (jaaropgave) ihtiyacın var. Zamanın yok mu? Ek süre (uitstel) isteyebilirsin. Zorgtoeslag ve huurtoeslag gibi yardımlar (toeslagen) bir avanstır: bu yıl ne kazanacağına bağlıdır. Daha çok mu kazanıyorsun, ya da başka bir şey mi değişiyor? Bunu hemen Mijn toeslagen’de bildir. Bildirmezsen, sonra çok para geri ödemen gerekebilir. Geri ödemen mi gerekiyor? Bir ödeme planı isteyebilirsin. Ücretsiz yardım: BelastingTelefoon, bir Belastingdienst ofisi (önce randevu al) ya da kütüphane. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.p': "Gelirim değişti. Bunu nasıl bildiririm?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.s': "Yeni bir iş buluyorsun ve her ay daha çok kazanıyorsun. Huurtoeslag alıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.o1': "Yeni gelirini Mijn toeslagen’de bildirirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.o2': "Belastingdienst sorana kadar beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.o3': "Kiranı ödemeyi bırakırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.w': "Yardımın ne kazandığına göre hesaplanır. Değişikliği zamanında bildirdiğinde doğru miktarı alırsın ve sonra çok para geri ödemek zorunda kalmazsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln': "Keskin, sıcak ve ağır", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.b': "Bir fayans ya da cam fabrikasında ürünler bir şekle preslenir, sır alır ve uzun bir fırından yavaşça geçer. Fırından sonra soğumaları gerekir: sıcakken onlara dokunma ya da ısıya dayanıklı eldiven giy. Cam ve kırık fayanslar çok keskindir. Kesilmeye dayanıklı eldiven, kol koruyucu ve koruyucu gözlük tak. Düşen bir cam levhayı asla tutmaya çalışma: geri çekil. Kırık parçaları el süpürgesi ve faraşla topla, asla elinle değil, ve doğru çöp kutusuna at. Sır ve toz zararlı maddeler içerebilir: yemeden ya da içmeden önce ellerini yıka. Preste, pres çalışırken asla içine uzanma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.p': "Dikkat, kırık parçalar! El süpürgesi ve faraş getiriyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.s': "Bir cam levha raftan kayıyor ve düşmeye başlıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.o1': "Geri çekilir ve düşmesine izin verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.o2': "Ellerinle tutarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.o3': "Bacağınla durdurursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.w': "Düşen bir levha, eldivenin içinden bile çok derin kesebilir. Kırık bir levha sadece paraya mal olur.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab': "Tarife tam olarak uy", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.b': "Bir karıştırma salonunda bir tarife göre bir parti yaparsın: hangi hammaddeler, ne kadar ve hangi sırayla. Her şeyi tam olarak tart ve ne eklediğini parti numarasıyla birlikte yaz. Emin değil misin? Sor, tahmin etme. Bir varil ya da çuval kullanmadan önce etiketi oku: içinde ne olduğu, parti numarası ve tehlike işaretleri. Bir varile ya da çuvala, içine ait olmayan bir şeyi asla koyma. Numune için temiz bir kepçe ve temiz bir kap kullan ve hemen üstüne etiket yapıştır. Toz ve buhar zararlı olabilir: emme sistemini kullan ve gerekeni giy, örneğin laboratuvar önlüğü, koruyucu gözlük, eldiven ya da maske. Gıda sektöründe ayrıca bone takarsın ve ellerini sık sık yıkarsın. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.p': "Emin değilim. İçine ne kadar girmeli?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.s': "Tarifte 25 kilo yazıyor. Yanlışlıkla 26 kilo koyuyorsun ve bu zaten karıştırma tankında. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.o1': "Vardiya şefine söyler ve bunu yazarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.o2': "Hiçbir şey söylemezsin: bir kilo çok değil.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.o3': "Elinle biraz çıkarırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.w': "Tek bir yanlış miktar bütün partiyi bozabilir. Vardiya şefi bunu zamanında öğrenirse, parti devam etmeden önce laboratuvar kontrol edebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    // four new lessons (performance review, forms, voicemail, the dentist) (27 November 2026).
    'l.forms': "Form doldurmak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.invullen': "doldurmak (bir formu)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vakje': "kutucuk (bir formdaki küçük kare)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aankruisen': "işaretlemek (bir kutucuğa çarpı koymak)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verplichtveld': "zorunlu alan (doldurman gerekir; çoğu zaman * ile işaretlidir)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.postcode': "posta kodu (sokağın ya da şehrin için kısa bir kod, adresinin bir parçası)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoofdletters': "büyük harfler (A, B, C)", // nieuw, nalezen // nagelezen AI 28 nov
    's.forms.1': "Adını büyük harflerle yaz.", // nieuw, nalezen // nagelezen AI 28 nov
    's.forms.2': "Doğru kutucuğu işaretle.", // nieuw, nalezen // nagelezen AI 28 nov
    's.forms.3': "Bu formda bana yardım edebilir misiniz?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.q': "Formu doldurdun mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a': "Neredeyse. İmzam nereye gelecek?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.voicemail': "Sesli mesaj ve geri aramak", // nieuw, nalezen // nagelezen AI 28 nov
    'w.piep': "bip sesi (kısa ses; ondan sonra mesajını söylersin)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beluisteren': "dinlemek (bir mesajı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.boodschap': "mesaj (birinin sesli mesajına söylediğin şey)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.noemen': "söylemek, belirtmek (adını, numaranı)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zosnelmogelijk': "mümkün olan en kısa sürede", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opnieuw': "tekrar (bir kez daha)", // nieuw, nalezen // nagelezen AI 28 nov
    's.voicemail.1': "Ben Ali Haddad. Çalışma planım hakkında arıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.voicemail.2': "Sesli mesajlarımı her gün dinliyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.voicemail.3': "Daha sonra tekrar ararım.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.q': "Bip sesinden sonra adınızı ve numaranızı bırakın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a': "Ben Ali. Beni mümkün olan en kısa sürede geri arar mısınız?", // nieuw, nalezen // nagelezen AI 28 nov
    'l.dentist': "Diş hekimi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tandarts': "diş hekimi", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kiespijn': "diş ağrısı", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gaatje': "çürük (dişte küçük bir delik)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vulling': "dolgu (diş hekimi dişteki deliği kapatır)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.gebit': "dişler (bütün dişlerin birlikte)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanvullendeverzekering': "ek sigorta (temel sağlık sigortasının üstüne seçebilirsin)", // nieuw, nalezen // nagelezen AI 28 nov
    's.dentist.1': "İki gündür diş ağrım var.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dentist.2': "Dişimde bir çürük var. Dolgu yaptırıyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    's.dentist.3': "Bir dolgu ne kadar tutar?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.q': "En son ne zaman diş hekimine gittin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a': "Bir yıl önce. Bir kontrol istiyorum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms': "Form: açık yaz ve BSN’ini koru", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.b': "Bir form çoğu zaman adını, doğum tarihini, adresini ve posta kodunu sorar. Açık yaz, çoğu zaman büyük harflerle. Yıldızlı (*) bir alan zorunludur: onu doldurman gerekir. Doğru kutucuğu işaretle. Bir soruyu anlamıyor musun? İmzalamadan önce yardım iste. Anlamadığın bir şeyi asla imzalama. BSN’in: bunu sadece bazı kurumların istemesine izin vardır, örneğin işverenin, gemeente, Belastingdienst, sağlık sigortası şirketin, doktorun ve bankan. Bir mağazanın ya da spor kulübünün buna izni yoktur. BSN’ini asla bir yabancıya, bir uygulamada ya da telefonda verme. Emin değil misin? Neden ihtiyaç duyduklarını sor. Birçok kütüphane formlar için ücretsiz yardım eder, çoğu zaman randevusuz gidebildiğin bir saatte. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.p': "BSN’im burada zorunlu mu?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.s': "Bir spor kulübüne kaydoluyorsun. Form BSN’ini istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.o1': "Boş bırakırsın ve neden ihtiyaç duyduklarını sorarsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.o2': "Doldurursun: her form bunu isteyebilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.o3': "Onun yerine DigiD giriş bilgilerini verirsin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.w': "Bir spor kulübünün BSN’ini kullanmasına izin yoktur. Sadece bazı kurumların izni vardır, örneğin işverenin, gemeente ve sağlık sigortası şirketin. Nedenini sorduğunda numaranı korursun.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail': "Bir mesaj: kim, neden, numaran", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.b': "Cevap yok mu? Bip sesinden (piep) sonra kısa bir mesaj (boodschap) bırak. Adını, neden aradığını ve telefon numaranı söyle. Yavaş konuş ve numaranı iki kez söyle. Bir aramayı mı kaçırdın? Önce sesli mesajını dinle, sonra mümkün olan en kısa sürede geri ara. Bir mesajı anlamıyor musun? Tekrar dinle ya da bir iş arkadaşından seninle birlikte dinlemesini iste. Sesli mesajını kur ve her gün dinle. Hastalık mı bildiriyorsun? Birçok şirkette bir mesaj yeterli değildir: biriyle konuşana kadar tekrar ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.p': "Bir mesaj bırakabilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.s': "Geç kalacaksın ve amirini arıyorsun. Onun sesli mesajını duyuyorsun. Bip sesinden sonra ne söylersin?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.o1': "Adını, neden aradığını ve numaranı.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.o2': "Sadece “Bel me terug” der ve kapatırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.o3': "Hiçbir şey: kapatır ve beklersin.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.w': "Adınla, sebeple ve numaranla amirin neler olduğunu bilir ve seni hemen geri arayabilir.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist': "Diş hekimi: kontrol ve önce fiyatı sor", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.b': "Evine yakın bir diş hekimine (tandarts) kaydol ve düzenli olarak kontrole (controle) git, çoğu zaman yılda bir kez. Diş ağrısı mı? Diş hekimini ara ve çok acıdığını söyle: o zaman çoğu zaman kısa sürede randevu alırsın. Gece ya da hafta sonu kendi diş hekimini ara: telefondaki mesaj sana şu an hangi diş hekiminin yardım ettiğini söyler. Yetişkinler için temel sağlık sigortası diş hekiminde çok az şey öder: genelde kontrolü ya da dolguyu ödemez. Diş hekimi için bir ek sigorta (aanvullende verzekering) seçebilirsin: neleri ödediğini kontrol et. 18 yaşından küçük çocuklar için temel sigorta diş bakımının çoğunu öder. Bir tedavinin ne kadar tuttuğunu tedavi başlamadan önce sor. Büyük bir tedavide diş hekimi sana önce fiyatı yazılı olarak vermek zorundadır. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.p': "Çok ağrım var. Bugün gelebilir miyim?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.s': "Cumartesi akşamı. Çok kötü bir diş ağrın var ve ağrı kesici işe yaramıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.o1': "Diş hekimini ararsın: mesaj şu an kimin yardım ettiğini söyler.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.o2': "112’yi ararsın: bu acil bir durum.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.o3': "Pazartesiye kadar bekler ve daha çok ağrı kesici alırsın.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.w': "Mesai saatleri dışında nöbetçi bir diş hekimi acil ağrıya yardım eder. 112 sadece acil durumlar içindir, örneğin hayati tehlike.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'u.past': "Ne oldu?", // nieuw, nalezen // nagelezen AI 15 dec
    'l.donetoday': "Bitti! Ne yaptın?", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gedaan': "yaptı, yapılmış (doen fiilinden: yapmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.opgeruimd': "topladı, toplanmış (opruimen fiilinden: toplamak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schoongemaakt': "temizledi, temizlenmiş (schoonmaken fiilinden: temizlemek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gecontroleerd': "kontrol etti, kontrol edilmiş (controleren fiilinden: kontrol etmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.al': "zaten, çoktan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afgemaakt': "bitirdi, bitirilmiş (afmaken fiilinden: bir işi bitirmek)", // nieuw, nalezen // nagelezen AI 15 dec
    's.donetoday.1': "Koridoru temizledim.", // nieuw, nalezen // nagelezen AI 15 dec
    's.donetoday.2': "Her şeyi kontrol ettim.", // nieuw, nalezen // nagelezen AI 15 dec
    's.donetoday.3': "Tuvaletleri henüz yapmadım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.q': "Zemini bitirdin mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.a': "Evet. Yemekhaneyi de topladım.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'l.happened': "Bir şey oldu", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebeurd': "oldu (gebeuren fiilinden: olmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebroken': "kırdı, kırılmış (breken fiilinden: kırmak, kırılmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gestopt': "durdu (stoppen fiilinden: durmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gezien': "gördü, görülmüş (zien fiilinden: görmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gemeld': "bildirdi, bildirilmiş (melden fiilinden: bildirmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.perongeluk': "yanlışlıkla (bilerek değil)", // nieuw, nalezen // nagelezen AI 15 dec
    's.happened.1': "Ne oldu?", // nieuw, nalezen // nagelezen AI 15 dec
    's.happened.2': "Makine durdu.", // nieuw, nalezen // nagelezen AI 15 dec
    's.happened.3': "Yanlışlıkla bir düğmeyi kırdım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.q': "Kim gördü?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a': "Ben. Hemen bildirdim.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.yesterday': "Dün", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gisteren': "dün", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geleden': "önce (“twee dagen geleden” = iki gün önce)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.was': "idi (zijn fiilinden: olmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geweest': "bulundu, gitti (zijn fiilinden: olmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebeld': "aradı (telefonla) (bellen fiilinden: aramak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gestuurd': "gönderdi, gönderilmiş (sturen fiilinden: göndermek)", // nieuw, nalezen // nagelezen AI 15 dec
    's.yesterday.1': "Dün hastaydım.", // nieuw, nalezen // nagelezen AI 15 dec
    's.yesterday.2': "Doktora gittim.", // nieuw, nalezen // nagelezen AI 15 dec
    's.yesterday.3': "İki gün önce bir fotoğraf gönderdim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.q': "Dün neredeydin?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a': "Hastaydım. Saat yedide aradım.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.howwasit': "Nasıl geçti?", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vanochtend': "bu sabah", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ging': "gitti, geçti (gaan fiilinden: gitmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gewerkt': "çalıştı (werken fiilinden: çalışmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geholpen': "yardım etti (helpen fiilinden: yardım etmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gewacht': "bekledi (wachten fiilinden: beklemek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.elkaar': "birbiri (birbirimize, birbirlerine)", // nieuw, nalezen // nagelezen AI 15 dec
    's.howwasit.1': "Bugün yoğundu.", // nieuw, nalezen // nagelezen AI 15 dec
    's.howwasit.2': "Birbirimize yardım ettik.", // nieuw, nalezen // nagelezen AI 15 dec
    's.howwasit.3': "Kamyonu bir saat bekledim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.q': "Bu sabah nasıl geçti?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a': "İyi. Çok çalıştık.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday': "Bitti mi, daha bitmedi mi? Dürüstçe söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.b': "Bir işin ya da vardiyanın sonunda amirine ya da sonraki iş arkadaşına ne yaptığını anlat. Henüz neyi yapmadığını ve nedenini de söyle. “Heb je de vloer al gedaan?” normal bir sorudur: planlama için buna ihtiyaçları var. Bu, sana güvenmedikleri anlamına gelmez. Dürüst cevap ver: “nog niet”, doğru olmayan bir “ja”dan daha iyidir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.p': "Bunu yaptım. Bunu henüz yapmadım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.s': "Amirin soruyor: “Heb je de kantine al gedaan?” Henüz buna vaktin olmadı. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.o1': "“nog niet” der ve ne zaman yapacağını söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.o2': "“ja” der ve şimdi hızlıca yaparsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.o3': "Hiçbir şey söylemez ve unutmalarını umarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.donetoday.w': "Dürüst bir “nog niet” planlamaya yardım eder. Doğru olmayan bir “ja” sonra hem sana hem ekibine sorun çıkarır.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened': "Ne olduğunu anlat, sen yapmış olsan bile", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.b': "İş yerinde bir şey ters mi gitti? Bir şey kırıldı ya da düştü mü, ya da bir makine mi durdu? Hemen amirine söyle, kendi hatan olsa bile. Gerçeklere bağlı kal: ne oldu, nerede ve ne zaman. Kimseyi suçlamak zorunda değilsin. Birçok şirkette bunu bildirmek için bir form ya da bir uygulama vardır. Biri yaralandı mı? Önce yardım çağır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.p': "Bir şey oldu. Bir dakika gelebilir misiniz?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.s': "Yanlışlıkla bir kutu düşürdün. İçindeki bir şişe kırıldı. Kimse görmedi. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.o1': "Güvenli hale getirir, amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.o2': "Temizler ve hiçbir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.o3': "Öyle bırakırsın: başka biri bulur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.w': "Herkes bazen hata yapar. Söylediğinde hata düzeltilebilir ve dürüst olduğunu gösterirsin. Saklanan bir hata büyür.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday': "Bir günlük aradan sonra mı döndün? Neyi kaçırdığını sor", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.yesterday.b': "Dün hasta mıydın ya da izinli miydin? Döndüğünde günaydın de ve neyi kaçırdığını sor: “Wat heb ik gemist?” Belki planlama değişti ya da yeni bir talimat var. Ekip uygulamasındaki mesajları da oku. Günün başında tek bir soru, sonradan olacak hataları önler.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.p': "Neyi kaçırdım?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.s': "İki gün yoktun. Sabah iş yerinde her şey farklı görünüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.o1': "Ekibine neyi kaçırdığını sorarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.o2': "Eskisi gibi çalışırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.o3': "Biri sana söyleyene kadar beklersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.w': "İş yerinde her şey hızla değişir. Sorarsan, hata yapmadan önce yeni yolu öğrenirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit': "Nasıl geçti? Zor olduğunda da anlat", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.b': "Günün ya da haftanın sonunda amirin sorabilir: “Hoe ging het?” Bu gerçek bir sorudur. Neyin iyi gittiğini ve neyin zor olduğunu söyle: çok yoğundu, beklemek zorunda kaldın ya da bir şey eksikti. Bunu sakin bir şekilde, bir örnekle söyle. O zaman amirin bir dahaki sefere işleri daha iyi hale getirebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.p': "İyi geçti ama uzun süre bekledik.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.s': "Amirin soruyor: “Hoe ging het vandaag?” Bir teslimatı bir saat bekledin ve çalışamadın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.o1': "İyi geçtiğini ama bir saat beklediğini söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.o2': "“goed” der, başka bir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.o3': "On dakika boyunca teslimattan şikâyet edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.w': "Bir örnekle kısa ve dürüst bir cevap, amirinin daha iyi plan yapmasına yardım eder. Bu şikâyet etmek değildir.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'u.reason': "Neden? Sebep söylemek", // nieuw, nalezen // nagelezen AI 15 dec
    'l.because': "Geç mi kaldın? Nedenini söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'w.want': "çünkü", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waarom': "neden, niçin", // nieuw, nalezen // nagelezen AI 15 dec
    'w.staking': "grev (işçiler çalışmayı bırakır, örneğin otobüslerde)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.lekkeband': "patlak lastik", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verslapen': "uyuyakalmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wekker': "çalar saat", // nieuw, nalezen // nagelezen AI 15 dec
    's.because.1': "Geç kaldım, çünkü lastiğim patlak.", // nieuw, nalezen // nagelezen AI 15 dec
    's.because.2': "Uyuyakaldım, çünkü çalar saatim çalmadı.", // nieuw, nalezen // nagelezen AI 15 dec
    's.because.3': "Gelmiyorum, çünkü hastayım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.q': "Neden arıyorsun?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.a': "Geç kalacağım, çünkü grev var.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.safereason': "Kuralın bir sebebi var", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omdat': "çünkü (fiil sona gider)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschermen': "korumak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voorkomen': "önlemek (olmamasını sağlamak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitglijden': "kaymak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veiligheid': "güvenlik", // nieuw, nalezen // nagelezen AI 15 dec
    'w.nat': "ıslak", // nieuw, nalezen // nagelezen AI 15 dec
    's.safereason.1': "Eldiven takıyorum, çünkü tehlikeli.", // nieuw, nalezen // nagelezen AI 15 dec
    's.safereason.2': "Yavaş yürüyorum, çünkü zemin ıslak.", // nieuw, nalezen // nagelezen AI 15 dec
    's.safereason.3': "Kutuyu birlikte kaldırıyoruz, çünkü ağır.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.q': "Kapı neden kapalı?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a': "Çünkü zemin ıslak. Böylece kaymazsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.thatswhy': "Bu yüzden", // nieuw, nalezen // nagelezen AI 15 dec
    'w.daarom': "bu yüzden, o yüzden", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afzetten': "kapatmak (bir yerin etrafına şerit ya da çit koymak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.opvegen': "süpürüp toplamak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omlopen': "etrafından dolaşmak (başka yoldan gitmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voorlopig': "şimdilik (değişene kadar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gevolg': "sonuç", // nieuw, nalezen // nagelezen AI 15 dec
    's.thatswhy.1': "Yerde çöp var. Bu yüzden onu hemen süpürüyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.thatswhy.2': "Makine bozuk. Bu yüzden onu kapatıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.thatswhy.3': "Sırtım ağrıyor. Bu yüzden bir mola istiyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.q': "Koridor neden kapatıldı?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a': "Yerde su var. Bu yüzden etrafından dolaşman gerekiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.askwhy': "Nedenini sorabilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zodat': "böylece, -sın diye (fiil sona gider)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bedoeling': "amaç, niyet (birinin olmasını istediği şey)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.snappen': "anlamak, kavramak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.logisch': "mantıklı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.nut': "fayda, anlam (bir şeyin ne işe yaradığı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voorstel': "öneri (verdiğin bir fikir)", // nieuw, nalezen // nagelezen AI 15 dec
    's.askwhy.1': "Nedenini sorabilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    's.askwhy.2': "Bu formun amacı ne?", // nieuw, nalezen // nagelezen AI 15 dec
    's.askwhy.3': "Şimdi anladım. Bu mantıklı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.q': "Burada neden yelek giyiyoruz?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a': "Şoför bizi iyi görsün diye.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because': "Geç mi kalıyorsun? Sebebi ve saati söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.b': "Geç mi kalıyorsun, ya da gelemiyor musun? Başlama saatinden önce ara ya da mesaj gönder. Sebebi kısa bir cümleyle, “want” ile söyle: “Ik ben later, want ik heb een lekke band.” Sonra ne zaman orada olacağını söyle. Açık bir sebep yeter: uzun bir hikâye anlatmana gerek yok. Bu daha sık olacak mı, örneğin bir otobüs grevi sırasında? Amirine erkenden haber ver ve ne yapabileceğini sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.p': "Yarım saat geç geleceğim, çünkü otobüs çalışmıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.s': "Trenin iptal oldu. 40 dakika geç kalacaksın. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.o1': "Hemen ararsın: sebebi ve varış saatini.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.o2': "Geç gelirsin ve o zaman açıklarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.o3': "Evde kalırsın: senin suçun değil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.because.w': "Sebebi ve saati bilince amirin işi planlayabilir. İşe başlamadan önce kısa bir telefon yeter.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason': "Güvenlik kuralının bir sebebi var", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.b': "Her güvenlik kuralının bir sebebi vardır: bıçak keskin olduğu için eldiven, zemin ıslak olduğu için yavaş yürümek. Sebebi bilirsen kuralı daha iyi hatırlarsın. Sebebi yeni bir iş arkadaşına da “omdat” ile açıkla. Bir kuralın neden var olduğunu bilmiyor musun? Amirine sor. Daha hızlı diye bir kuralı asla atlama. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.safereason.p': "Burada sakin yürüyoruz, çünkü yer kaygan.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.s': "Yeni bir iş arkadaşın soruyor: “Waarom moet ik deze bril op? Ik zie niks gevaarlijks.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.o1': "Sebebini söylersin: gözüne parça kaçabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.o2': "“Kural bu” dersin, başka bir şey demezsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.o3': "Hak verirsin ve gözlüğü çıkarmasına izin verirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.w': "Sebebi olan bir kurala uymak daha kolaydır. İş arkadaşın nedenini bilirse, sen orada olmadığında da kurala uyar.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy': "Sorunu ve ne yaptığını söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.b': "Bir sorunu bildirirken iki şey söyle: ne yanlış ve bunun için ne yaptın. Örneğin: “De machine lekt olie. Daarom heb ik hem uitgezet.” O zaman amirin şimdilik güvenli olduğunu ve daha neler yapılması gerektiğini bilir. Henüz bir şey yapmadın mı? Bunu da söyle ve ne yapman gerektiğini sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.p': "Makine sızdırıyor. Bu yüzden onu kapattım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.s': "Koridorda kırık cam buluyorsun ve onu süpürüyorsun. Amirine ne söylersin?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.o1': "Camı ve onu süpürdüğünü söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.o2': "Hiçbir şey: artık temiz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.o3': "Sadece kırık cam olduğunu söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.w': "Belki daha fazla cam düştü ya da biri yaralandı. Amirin ne olduğunu ve senin ne yaptığını bilirse, gerisini kontrol edebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy': "“Neden?” diye sormak serbest", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.b': "Burada işte “waarom?” diye sorabilirsin. Sakin ve kibar bir şekilde sor: “Mag ik vragen waarom?” Amirin genellikle açıklar. Bu kabalık değil: birlikte düşündüğünü gösterir. Daha iyi bir fikrin mi var? Şöyle de: “Mag ik een voorstel doen?” Konu güvenlik olduğunda önce isteneni yap, sonra nedenini sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.p': "Bunun neden böyle yapılması gerektiğini sorabilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.s': "Amirin diyor ki: “Vanaf morgen beginnen we om zeven uur.” Nedenini anlamıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.o1': "Sakince sorarsın: “Mag ik vragen waarom?”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.o2': "Hiçbir şey demez, iş arkadaşlarına şikâyet edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.o3': "“Bu kötü bir fikir” dersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.w': "Sakin bir soruya cevap gelir. İş arkadaşlarına şikâyet etmek hiçbir şeyi değiştirmez ve amirin ne düşündüğünü bilmez.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.lastday': "Son iş günün", // nieuw, nalezen // nagelezen AI 15 dec
    'w.inleveren': "teslim etmek (geri vermek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laatstewerkdag': "son iş günü", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontvangstbewijs': "alındı belgesi, kanıt (onu senden aldıklarını gösteren kâğıt)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.spullen': "eşyalar, eşyaların", // nieuw, nalezen // nagelezen AI 15 dec
    'w.samenwerking': "birlikte çalışma, iş birliği", // nieuw, nalezen // nagelezen AI 15 dec
    'w.missen': "(birini) özlemek", // nieuw, nalezen // nagelezen AI 15 dec
    's.lastday.1': "Kartımı ve iş kıyafetlerimi nereye teslim etmeliyim?", // nieuw, nalezen // nagelezen AI 15 dec
    's.lastday.2': "Birlikte çalıştığımız güzel zaman için teşekkürler.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lastday.3': "Depozitomu geri alacak mıyım?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.q': "Bugün son iş günün, değil mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.a': "Evet. Hepinizi özleyeceğim!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday': "Son günün: eşyaları geri ver ve vedalaş", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.b': "Son gününde şirkete ait olanları teslim et: kartını, anahtarları, iş kıyafetlerini ve aletleri. Bir alındı belgesi (ontvangstbewijs) ya da her şeyin geri verildiğini yazan kısa bir e-posta iste. Depozito (borg) ödedin mi? Onu ne zaman geri alacağını sor. İş arkadaşlarınla ve amirinle vedalaş. Kısa bir teşekkür güzel bir anı bırakır ve ileride bir referansa ihtiyacın olabilir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.p': "Her şeyi teslim ettiğime dair bir belge alabilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.s': "Son günün. Anahtarlarını ve iş kıyafetlerini teslim ediyorsun. Kimse bir şey yazmıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.o1': "Alındı belgesi ya da kısa bir e-posta istersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.o2': "Hiçbir şey: nasılsa hatırlarlar.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.o3': "Çıkıp gidersin: kontrol etmek onların işi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lastday.w': "Bazen şirket sonradan bir şeyin eksik olduğunu söyler ve bunun için para ister. Alındı belgesi her şeyi teslim ettiğini gösterir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.photo': "Fotoğrafla göster", // nieuw, nalezen // nagelezen AI 15 dec
    'w.fotomaken': "fotoğraf çekmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschadiging': "hasarlı yer (örneğin bir göçük ya da çizik)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.knipperen': "yanıp sönmek (bir ışık)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wazig': "bulanık (net değil)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.scheur': "çatlak, yırtık", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vastleggen': "belgelemek, kayda geçirmek (fotoğrafla ya da yazıyla, unutulmasın diye)", // nieuw, nalezen // nagelezen AI 15 dec
    's.photo.1': "Hasarın fotoğrafını çekiyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.photo.2': "Fotoğraf bulanık. Bir tane daha çekeceğim.", // nieuw, nalezen // nagelezen AI 15 dec
    's.photo.3': "Burada fotoğraf çekebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.q': "Makinenin nesi var?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a': "Kırmızı bir ışık yanıp sönüyor. Sana bir fotoğraf göndereceğim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo': "Sorunu bir fotoğrafla göster", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.b': "Bir şey kırık ya da hasarlı mı ve bunu Hollandaca anlatmak zor mu? Bir fotoğraf çek ve kısa bir cümleyle amirine gönder: ne ve nerede. Önce fotoğraf çekmenin serbest olup olmadığını sor. Bazı yerlerde serbest değildir, örneğin hastaların, çocukların ya da gizli ürünlerin olduğu yerlerde. Bir kişinin fotoğrafını asla sormadan çekme ve iş fotoğraflarını asla internette paylaşma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.p': "Sana sorunun bir fotoğrafını göndereceğim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.s': "Kırık bir kutuyla bir teslimat geliyor. Amirin orada değil. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.o1': "Fotoğraf çeker ve amirine gönderirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.o2': "Kutuyu diğerleriyle birlikte rafa koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.o3': "Amirin bunu sorana kadar beklersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.w': "Fotoğraf neyin yanlış olduğunu hemen gösterir. Amirin hızlı karar verebilir ve fotoğraf hasarın geldiğinde zaten olduğunu gösterir. Şoför hâlâ orada mı? O zaman ondan hasarı irsaliyeye de yazmasını iste.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'u.customers': "Müşterilere yardım etmek", // nieuw, nalezen // nagelezen AI 15 dec
    'l.greetvisitor': "Bir ziyaretçi sana bir şey soruyor", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wegwijzen': "yol göstermek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aanspreken': "seslenmek (konuşmaya başlamak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rechtdoor': "dümdüz", // nieuw, nalezen // nagelezen AI 15 dec
    'w.linksaf': "sola (sola dönmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rechtsaf': "sağa (sağa dönmek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verdwalen': "kaybolmak (yolu bulamamak)", // nieuw, nalezen // nagelezen AI 15 dec
    's.greetvisitor.1': "Günaydın, size yardımcı olabilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    's.greetvisitor.2': "Asansör orada, koridorun sonunda.", // nieuw, nalezen // nagelezen AI 15 dec
    's.greetvisitor.3': "Bunu bilmiyorum. Resepsiyona sorabilirsiniz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.q': "Affedersiniz, toplantı odası nerede?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.a': "İkinci katta. Asansöre binin, sonra sola dönün.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor': "Bir ziyaretçi sana yolu soruyor", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.b': "Müşteriler ve ziyaretçiler çoğu zaman gördükleri ilk kişiye sorar, sen temizlik, inşaat ya da teslimat yaparken de. Bir an dur, onlara bak ve selam ver. Yolu biliyor musun? Kısa adımlarla söyle: “Rechtdoor, dan linksaf.” Bilmiyor musun? Bunu söyle ve onları bilen birine gönder: resepsiyona, danışmaya ya da bir iş arkadaşına. Müşterilere ve ziyaretçilere “u” de, sana “je” demeni istemedikleri sürece.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.p': "Bunu bilmiyorum, ama resepsiyon size yardımcı olabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.s': "Bir ofisin girişini temizliyorsun. Bir ziyaretçi sana toplantı odasının nerede olduğunu soruyor. Bilmiyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.o1': "Bunu söyler, onu resepsiyona gönderirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.o2': "Çalışmaya devam eder, duymamış gibi yaparsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.o3': "Bir kapıyı gösterir, doğru olmasını umarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.greetvisitor.w': "Kısa, dürüst bir cevap ve bilen bir kişi ziyaretçiye en çok yardım eder. Tahmin etmek onu yanlış yere gönderebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.checkfirst': "Emin değil misin? Önce sor", // nieuw, nalezen // nagelezen AI 15 dec
    'w.momentje': "bir saniye (lütfen bekleyin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.terugkomen': "geri gelmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beloven': "söz vermek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.prijs': "fiyat", // nieuw, nalezen // nagelezen AI 15 dec
    'w.levertijd': "teslim süresi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vandaagnog': "bugün içinde", // nieuw, nalezen // nagelezen AI 15 dec
    's.checkfirst.1': "Bir saniye, sorup öğreneyim.", // nieuw, nalezen // nagelezen AI 15 dec
    's.checkfirst.2': "Emin değilim. Bunun sözünü veremem.", // nieuw, nalezen // nagelezen AI 15 dec
    's.checkfirst.3': "Biraz bekler misiniz? Hemen geri geliyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.q': "Bugün içinde hazır olabilir mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a': "Emin değilim. Patronuma bir sorayım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst': "Emin olmadığın bir şeyin asla sözünü verme", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.checkfirst.b': "Bir müşteri soruyor: “Bugün hazır olur mu?” ya da “İndirim alabilir miyim?” Emin değil misin? O zaman evet deme. Şunu söyle: “Een momentje, ik vraag het na.” Amirine sor ve cevapla geri gel. Daha uzun mu sürüyor? Yine de geri gel ve hâlâ sorduğunu söyle. Yanlış bir söz, kısa bir beklemeden daha çok sorun çıkarır.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.p': "Sorup öğreneyim. Hemen geri geliyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.s': "Bir müşteri, siparişinin yarın teslim edilip edilemeyeceğini soruyor. Olur diye düşünüyorsun, ama emin değilsin. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.o1': "Önce sorup öğreneceğini söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.o2': "Müşteri memnun olsun diye evet dersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.o3': "Garanti olsun diye hayır dersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.w': "Tutamayacağın bir söz, müşteriyi sonra kızdırır. Önce sormak bir dakika sürer ve doğru bir cevap verir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.complaint': "Bir müşteri şikâyet ediyor", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klagen': "şikâyet etmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.excuses': "özür (“mijn excuses” = özür dilerim)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontevreden': "memnun değil, hoşnutsuz", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vervelend': "can sıkıcı, tatsız", // nieuw, nalezen // nagelezen AI 15 dec
    'w.agressief': "saldırgan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.weglopen': "uzaklaşmak, çekip gitmek", // nieuw, nalezen // nagelezen AI 15 dec
    's.complaint.1': "Bunu duyduğuma üzüldüm.", // nieuw, nalezen // nagelezen AI 15 dec
    's.complaint.2': "Memnun olmadığınızı anlıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.complaint.3': "Şikâyetinizi patronuma ileteceğim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.q': "Bu zaten ikinci kez ters gitti!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a': "Bunu duyduğuma üzüldüm. Patronumu çağırıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint': "Şikâyet sana karşı değil", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.b': "Kızgın bir müşteri sana değil, soruna kızgındır. Sakin kal, dinle ve sözünü bitirmesine izin ver. Şunu söyle: “Wat vervelend voor u.” Sorunu kendin çözmek zorunda değilsin: amirine ilet. Bir müşteri sana küfür ediyor ya da seni tehdit ediyor mu? O zaman uzaklaşabilir ve yardım çağırabilirsin. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.p': "Amirimi çağırıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.s': "Bir müşteri, teslimatı geciktiği için kızgın. Seninle yüksek sesle konuşuyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.o1': "Sakin kalır, dinler, amirini çağırırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.o2': "Sen de onun kadar yüksek sesle konuşursun.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.o3': "Tek kelime etmeden çekip gidersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.w': "Dinlemek çoğu müşteriyi sakinleştirir. Sorunla ilgili ne yapılacağına amirin karar verebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.athome': "Müşterinin evinde", // nieuw, nalezen // nagelezen AI 15 dec
    'w.binnenkomen': "içeri girmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.overschoen': "galoş (ayakkabı kılıfı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.woonkamer': "oturma odası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stofzuigen': "süpürge çekmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stof': "toz", // nieuw, nalezen // nagelezen AI 15 dec
    'w.reparatie': "tamir, onarım", // nieuw, nalezen // nagelezen AI 15 dec
    's.athome.1': "İçeri girebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    's.athome.2': "Hemen galoş giyiyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.athome.3': "İşim bitti. İş emrini imzalar mısınız?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.q': "Daha ne kadar sürecek?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a': "Yaklaşık bir saat. Sonra her yeri düzgünce toplayacağım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome': "Müşterinin evinde misafirsin", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.b': "Birinin evinde mi çalışıyorsun, örneğin tamir, temizlik, teslimat ya da bakım için? Zili çal ve kim olduğunu ve hangi şirketten geldiğini söyle. Şirket kartını göster, istemeseler bile. Eşyalarını nereye koyabileceğini sor. Ortalığı temiz tut ve sormadan başka odalara girme. İşin bitince ne yaptığını göster ve hoşça kal de. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.p': "Günaydın, tamir için geldim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.s': "Bir müşterinin mutfağında bir şey tamir ediyorsun. Tuvalete gitmen gerekiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.o1': "Kullanabilir miyim diye kibarca sorarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.o2': "Tuvaleti kendin ararsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.o3': "Minibüse geri dönene kadar beklersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.w': "Orası onların evi. Önce sormak kibarlıktır ve çoğu müşteri evet der.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'u.livestock': "Çiftlik hayvanlarıyla çalışmak", // nieuw, nalezen // nagelezen AI 15 dec
    'l.feeding': "Hayvanları beslemek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voer': "yem", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voeren': "yemlemek, beslemek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.drinkbak': "suluk", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hooi': "kuru ot", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stro': "saman", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kalf': "buzağı", // nieuw, nalezen // nagelezen AI 15 dec
    's.feeding.1': "Buzağılara günde iki kez süt ver.", // nieuw, nalezen // nagelezen AI 15 dec
    's.feeding.2': "Suluk boş mu? Hemen doldur.", // nieuw, nalezen // nagelezen AI 15 dec
    's.feeding.3': "Buzağıların altına taze saman ser.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.q': "Buzağıları besledin mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.a': "Evet, sulukları da kontrol ettim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding': "Önce su, her turda", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.b': "Bir hayvan bir süre yemsiz kalabilir, ama susuz kalamaz. Her turda her suluğa bak, hava soğukken de. Bir suluk boş, kirli ya da bozuk mu? Hemen doldur ya da temizle ve bozuk olanı amirine söyle. Bir hayvan yemeye gelmiyor mu? Bunu not et ve söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.p': "Suluk bozuk. Kim tamir edebilir?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.s': "Turun sırasında buzağı ahırındaki bir suluğun su vermediğini görüyorsun. Vardiyan on dakika sonra bitiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.o1': "Onlara başka yoldan su verir, amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.o2': "Bir sonraki vardiya görsün diye bırakırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.o3': "Buzağılara yarın sabah su verirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.feeding.w': "Susuz kalan hayvanlar birkaç saat içinde acı çeker. Çıkmadan önce kısa bir mesaj, birinin bunu bugün tamir etmesini sağlar.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.mucking': "Ahırın gübresini temizlemek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stal': "ahır", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitmesten': "gübreyi temizlemek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mest': "gübre", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mestkelder': "gübre çukuru", // nieuw, nalezen // nagelezen AI 15 dec
    'w.trekker': "traktör", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ventilatie': "havalandırma", // nieuw, nalezen // nagelezen AI 15 dec
    's.mucking.1': "Her sabah ahırın gübresini temizliyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mucking.2': "Asla gübre çukuruna girme.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mucking.3': "Dikkat, traktör geri geri gidiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.q': "Neden bütün kapılar açık?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a': "Gübreyi karıştıracağız. O zaman tehlikeli gaz çıkıyor. Dışarıda kal.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking': "Gübre gazı: içeri girme", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.b': "Gübre gazlar çıkarır. Bazılarının kokusunu alamazsın ve seni saniyeler içinde bayıltabilirler. Asla bir gübre çukuruna, gübre tankına ya da kapalı bir siloya girme, birine yardım etmek için bile. Gübre karıştırılmadan önce kapıları aç ve ahırdan çık. İş bitene kadar dışarıda kal. Biri gübrenin yanında yere mi düştü? Arkasından içeri girme: yardım çağır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.mucking.p': "Gübre çukurunun yanında biri yatıyor. 112'yi ara!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.s': "Bir iş arkadaşının telefonu gübre çukuruna düşüyor. Kendisi içeri inerken merdiveni tutmanı istiyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.o1': "Hayır der ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.o2': "Merdiveni tutarsın, bir dakika sürer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.o3': "Kendin inersin, sen daha hızlısın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.w': "Gübre çukurundaki gaz saniyeler içinde öldürebilir ve yardım edenler de çoğu zaman ölür. Bir telefon buna asla değmez.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.milking': "Sağım", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koe': "inek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.melken': "sağmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.melkrobot': "sağım robotu", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uier': "meme (ineğin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.melktank': "süt tankı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oormerk': "kulak küpesi", // nieuw, nalezen // nagelezen AI 15 dec
    's.milking.1': "İnekleri saat beşte sağıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.milking.2': "Önce kulak küpesine bak.", // nieuw, nalezen // nagelezen AI 15 dec
    's.milking.3': "Bu ineğin sütü tanka konamaz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.q': "Hangi inek ilaç alıyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a': "312 numara. Onun sütü süt tankına gitmiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking': "İlaçlı süt tanka girmez", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.b': "Antibiyotik gibi ilaç alan bir ineğin sütü birkaç gün süt tankına konamaz. Çoğu çiftlikte böyle bir ineğin bir işareti vardır: bacağında bir bant, bir levha ya da sağım robotunda bir not. Sağmadan önce her zaman kulak küpesine ve işarete bak. Emin değil misin? Önce sor. Tek bir hata, bütün bir tank sütü değersiz yapabilir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.p': "Bu inek ilaç alıyor mu?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.s': "Sağım yapıyorsun. Bir ineğin bacağında kırmızı bir bant var. Kimse sana nedenini söylemedi. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.o1': "Sağmadan önce sorarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.o2': "Onu diğer inekler gibi sağarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.o3': "Onu atlar ve bir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.w': "Bant, sütünün tanka girmemesi gerektiği anlamına gelebilir. Sormak bir dakika sürer; bozulan bir tank çiftliğe çok pahalıya patlar.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.farmhygiene': "Temiz gir, temiz çık", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontsmetten': "dezenfekte etmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bedrijfskleding': "iş yeri kıyafeti", // nieuw, nalezen // nagelezen AI 15 dec
    'w.varken': "domuz", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kip': "tavuk", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dierziekte': "hayvan hastalığı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.douchen': "duş almak", // nieuw, nalezen // nagelezen AI 15 dec
    's.farmhygiene.1': "Domuzların yanına gitmeden önce duş alıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.farmhygiene.2': "Önce iş yeri kıyafetini giy.", // nieuw, nalezen // nagelezen AI 15 dec
    's.farmhygiene.3': "Kapıda botlarını dezenfekte et.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.q': "Arkadaşım ahıra kısaca bakabilir mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a': "Hayır, buna izin yok. Böylece içeri hayvan hastalığı girmez.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene': "Temiz gir, temiz çık", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.b': "Hayvan hastalıkları botlar, kıyafetler ve eller yoluyla hızla yayılır. Birçok çiftlikte temiz bir taraf ve kirli bir taraf vardır. İş yeri kıyafetini ve botlarını giy, bazı çiftliklerde önce duş da alırsın. Kapıda botlarını dezenfekte et. Arkadaşlarını ya da aileni ahırlara sokma. Evde domuzun ya da tavuğun var mı? İşverenine söyle: bazı çiftliklerin bununla ilgili kuralları var. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.p': "İş yeri kıyafetini nerede giyeceğim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.s': "Bir domuz çiftliğinde ilk günün. Acelen var ve evden temiz iş kıyafetlerini giyip geldin. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.o1': "Yine de iş yeri kıyafetini giyersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.o2': "Kendi kıyafetinle içeri girersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.o3': "İş yeri kıyafetini kendi kıyafetinin üstüne giyersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.w': "Dışarıdan gelen kıyafetler bir hastalık getirebilir. İş yeri kıyafeti çiftlikte kalır, böylece hayvanlar sağlıklı kalır.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.animalcare': "Hayvan bakımı", // nieuw, nalezen // nagelezen AI 15 dec
    'l.kennel': "Kafesler ve kulübeler", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hond': "köpek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kat': "kedi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kooi': "kafes", // nieuw, nalezen // nagelezen AI 15 dec
    'w.voerbak': "mama kabı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitlaten': "(köpeği) gezdirmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.riem': "tasma kayışı", // nieuw, nalezen // nagelezen AI 15 dec
    's.kennel.1': "Köpekleri saat sekizde gezdiriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.kennel.2': "Kafesi her gün temizle.", // nieuw, nalezen // nagelezen AI 15 dec
    's.kennel.3': "Kafesin kapısını iyice kapat.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.q': "Hangi köpeğin daha dışarı çıkması gerekiyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.a': "Max. Kısa bir tasma kayışı al, çok çekiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel': "Her kapıyı kapat, iki kez kontrol et", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.b': "Kaçan bir hayvan kaybolabilir, yolda yaralanabilir ya da başka bir hayvanla kavga edebilir. Her kafesi, kulübeyi ve bahçe kapısını arkandan kapat, bir anlığına gitsen bile. İki kez kontrol et: mandal gerçekten kapalı mı? Bir hayvan kaçtı mı? Hemen bir iş arkadaşına söyle ve peşinden koşma: bu çoğu zaman onun daha da uzağa kaçmasına yol açar. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.kennel.p': "Bir köpek kaçtı!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.s': "Bir köpeği kulübesine geri götürüyorsun. Ofiste telefon çalıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.o1': "Önce kulübeyi kapatır, sonra telefonu açarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.o2': "Telefonu açarsın, köpek bekler.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.o3': "Kapıyı açık bırakırsın, hemen dönersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.w': "Bir köpek saniyeler içinde kaybolabilir. Telefon bir an bekleyebilir; bir hayvanın kaybolması ya da yaralanması geri alınamaz.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'l.animalsafe': "Hayvanlarla güvenli çalışma", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bijten': "ısırmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.krabben': "tırmalamak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.muilkorf': "ağızlık", // nieuw, nalezen // nagelezen AI 15 dec
    'w.grommen': "hırlamak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aaien': "okşamak, sevmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.trappen': "tekme atmak", // nieuw, nalezen // nagelezen AI 15 dec
    's.animalsafe.1': "Atın arkasında durma.", // nieuw, nalezen // nagelezen AI 15 dec
    's.animalsafe.2': "Bu köpek ısırır. Önce ağızlığı tak.", // nieuw, nalezen // nagelezen AI 15 dec
    's.animalsafe.3': "Isırıldım. Ne yapmalıyım?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.q': "Kediyi sevebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a': "Sevmesen daha iyi. Korkuyor ve hemen tırmalıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe': "Isırık ya da tırmık: her zaman söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.b': "Dost canlısı bir hayvan bile korktuğunda ya da bir yeri ağrıdığında ısırabilir, tırmalayabilir ya da tekme atabilir. Sakin hareket et, alçak sesle konuş ve yandan yaklaş, asla arkadan değil. Isırıldın ya da tırmalandın mı? Yarayı su ve sabunla yıka ve amirine söyle. Isırık deriyi deldi mi? Aynı gün doktoru ara. Bir tırmık: şişerse, acırsa ya da kızarırsa doktora git. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.p': "Isırıldım. Yarayı yıkadım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.s': "Bir kedi elini tırmalıyor. Biraz kanıyor. Çok işin var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.o1': "İyice yıkar ve amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.o2': "Boş verirsin, sadece bir tırmık.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.o3': "Yara bandı yapıştırır, bir şey söylemezsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.w': "Hayvan ısırıkları ve tırmıkları kolayca mikrop kapar. Yıkamak işe yarar ve amirin sonra ne yapılacağını bilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.sickanimal': "Hasta bir hayvan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dierenarts': "veteriner", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mank': "topal", // nieuw, nalezen // nagelezen AI 15 dec
    'w.eetlust': "iştah", // nieuw, nalezen // nagelezen AI 15 dec
    'w.lusteloos': "halsiz, durgun", // nieuw, nalezen // nagelezen AI 15 dec
    'w.apartzetten': "ayırmak (diğerlerinden)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gedrag': "davranış", // nieuw, nalezen // nagelezen AI 15 dec
    's.sickanimal.1': "Bu köpek topallıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    's.sickanimal.2': "Kedi yemek yemiyor. Veteriner gelsin mi?", // nieuw, nalezen // nagelezen AI 15 dec
    's.sickanimal.3': "Hasta hayvanı ayrı bir yere koy.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.q': "Bello'ya ne oldu?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a': "Yemek yemiyor ve bütün gün kıpırdamadan yatıyor. Bunu not ettim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal': "Gördüğünü söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.b': "Hayvanları her gün görüyorsun, bu yüzden bir şeylerin yolunda olmadığını çoğu zaman ilk sen fark edersin. Bir hayvan daha az mı yiyor, topallıyor mu, hareketsiz mi yatıyor ya da farklı mı davranıyor? Ne gördüğünü, hangi hayvan olduğunu ve ne zamandan beri olduğunu yaz. Amirine ya da veterinere söyle. Asla kendi başına ilaç verme, başka bir hayvana iyi gelen bir ilacı bile. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.p': "12 numara bu sabahtan beri yemiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.s': "Bir tavşan dünden beri yemini yemedi. Rafta başka bir tavşana iyi gelen bir ilaç var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.o1': "Gördüğünü amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.o2': "O ilacı tavşana kendin verirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.o3': "Birkaç gün bekler, yiyecek mi diye bakarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.w': "İlaca sadece veteriner karar verir. Ne gördüğün ve ne zamandan beri olduğu, veterinere en çok yardım eder.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.petowner': "Hayvan sahibi ve evcil hayvan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.eigenaar': "sahip (hayvan sahibi)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.huisdier': "evcil hayvan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vaccinatie': "aşı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.chip': "mikroçip", // nieuw, nalezen // nagelezen AI 15 dec
    'w.borstelen': "fırçalamak, taramak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vacht': "tüyler, post", // nieuw, nalezen // nagelezen AI 15 dec
    's.petowner.1': "Bello'yu saat beşte alabilirsiniz.", // nieuw, nalezen // nagelezen AI 15 dec
    's.petowner.2': "Köpeğinizin bütün aşıları var mı?", // nieuw, nalezen // nagelezen AI 15 dec
    's.petowner.3': "Bugün onun tüylerini fırçaladım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.q': "Luna'yla nasıl geçti?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a': "İyi geçti. İyi yemek yedi ve çok oynadı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner': "Sahibine nasıl geçtiğini anlat", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.b': "Birçok insan için evcil hayvan ailenin bir parçasıdır. Sahibi hayvanı getirdiğinde ya da almaya geldiğinde hem hayvanı hem de sahibini selamla. Sahibine “u” de. Nasıl geçtiğini kısaca anlat: yedi mi, oynadı mı, uyudu mu? Bir yara ya da iştahsızlık gibi bir şey fark ettin mi? Bunu sakince söyle ve kime sorabileceklerini de söyle.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.p': "İyi yemek yedi ve çok oynadı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.s': "Bir hayvan sahibi köpeğini almaya geliyor. Köpeğin kulağını çok kaşıdığını fark ettin. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.o1': "Gördüğünü ona sakince anlatırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.o2': "Bir şey demezsin, kendisi görür.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.o3': "Ona köpeğin hasta olduğunu söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.w': "Sahibi, hayvanının nasıl olduğunu bilmek ister. Gördüğün şey, veterinere gidip gitmemeye karar vermesine yardım eder.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'u.hotel': "Otelde çalışmak", // nieuw, nalezen // nagelezen AI 15 dec
    'l.buffet': "Kahvaltı büfesi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.buffet': "açık büfe", // nieuw, nalezen // nagelezen AI 15 dec
    'w.roerei': "çırpılmış yumurta", // nieuw, nalezen // nagelezen AI 15 dec
    'w.servet': "peçete", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dekken': "sofra kurmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koffiekan': "kahve sürahisi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.op': "bitti (hiç kalmadı)", // nieuw, nalezen // nagelezen AI 15 dec
    's.buffet.1': "Çırpılmış yumurta neredeyse bitti. Yenisini getiriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.buffet.2': "Kahvaltı için masaları kuruyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.buffet.3': "Büfe on buçukta kapanıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.q': "Hiç kahve kaldı mı?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.a': "Evet, hemen yeni bir kahve sürahisi getiriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet': "Önce misafirler, koridorda da", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.b': "Otelde misafirler önce gelir: koridorda, asansörde ve büfede. Dur, kenara çekil ve selam ver: “Goedemorgen”. Misafirlerin duyabileceği yerde iş arkadaşlarınla ya da telefonda yüksek sesle konuşma. Büfeyi dolu ve düzenli tut, boş tabakları hemen kaldır. Amirin izin vermedikçe büfeden kendin yeme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.p': "Günaydın. Buyurun, önce siz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.s': "Dar bir koridorda dolu bir tepsi taşıyorsun. Bir misafir sana doğru geliyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.o1': "Durur, kenara çekilir ve misafiri selamlarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.o2': "Hızlıca yürümeye devam edersin, tepsi ağır.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.o3': "Misafirden senin için kenara çekilmesini istersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.buffet.w': "Misafirler, çalışanların onlara nasıl davrandığını fark eder. Kısa bir duruş ve bir selam, iyi bir otelin beklediği şeydir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.linen': "Çarşaf ve havlu odası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wasgoed': "çamaşır (yıkanacak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.linnenkamer': "çarşaf ve havlu odası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vouwen': "katlamak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vlek': "leke", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wasmachine': "çamaşır makinesi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.droger': "kurutma makinesi", // nieuw, nalezen // nagelezen AI 15 dec
    's.linen.1': "Havluları böyle katla, kenarı öne gelecek şekilde.", // nieuw, nalezen // nagelezen AI 15 dec
    's.linen.2': "Bu çarşafta leke var. Onu ayırıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.linen.3': "Kurutma makinesi bitti. Çamaşırları çıkar.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.q': "O çarşafı neden ayırıyorsun?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a': "Üzerinde leke var. Onu misafire vermeyiz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen': "Islak çamaşır ağırdır", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.b': "Bir yük ıslak çarşaf ve havlu düşündüğünden daha ağır olabilir. Arabayı kullan ve çok yüksek doldurma: üstünden görebilmelisin. Makineden çamaşır çıkarırken dizlerini bük. Hâlâ dönen bir makineye asla elini sokma. Lekeli ya da delik bir çarşaf ayrı bir torbaya gider, bir odaya geri gitmez. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.p': "Araba fazla dolu. İki kez gideceğim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.s': "Çamaşır arabası çok dolu ve üstünden göremiyorsun. Asansör koridorun sonunda. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.o1': "Bir kısmını indirir, iki kez gidersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.o2': "Yine de yavaşça ve dikkatlice itersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.o3': "Görebilmek için arkandan çekersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.w': "Üstünden göremediğin bir araba bir misafire ya da iş arkadaşına çarpabilir. Onu çekmek de daha iyi değil: sırtın için kötü ve arkanda ne olduğunu görmezsin. İki sefer birkaç dakika sürer; bir kaza çok daha uzun sürer.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.knock': "Önce kapıyı çal", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aankloppen': "kapıyı çalmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.nietstoren': "rahatsız etmeyin (kapı kartı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schoonmaakkar': "temizlik arabası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.minibar': "minibar (odadaki küçük buzdolabı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sleutelkaart': "kart anahtar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.later': "sonra", // nieuw, nalezen // nagelezen AI 15 dec
    's.knock.1': "İki kez kapıyı çal ve kim olduğunu söyle.", // nieuw, nalezen // nagelezen AI 15 dec
    's.knock.2': "Kapıda rahatsız etmeyin levhası mı asılı? O zaman içeri girme.", // nieuw, nalezen // nagelezen AI 15 dec
    's.knock.3': "Kart anahtarım bu kapıda çalışmıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.q': "Odamı daha sonra yapabilir misiniz?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a': "Tabii. Saat kaçta sizin için uygun?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock': "Kapıyı çal, bekle, kim olduğunu söyle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.b': "Bir misafirin odasına girmeden önce: iki kez kapıyı çal, kim olduğunu söyle (“Schoonmaak” ya da “Housekeeping”) ve biraz bekle. Tekrar çal. Ancak ondan sonra kapıyı aç ve çalışırken kapıyı açık tut. Misafir hâlâ içeride mi? Ne zaman geri gelebileceğini sor. “Niet storen” kartı şu demektir: içeri girme. Kart bütün gün orada mı asılı? Amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.p': "Günaydın, kat hizmetleri. İçeri girebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.s': "Kapıyı çalıp kim olduğunu söylüyorsun. Kimse cevap vermiyor ama banyoda akan su sesi duyuyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.o1': "Sonra gelir, önce başka bir oda yaparsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.o2': "Sessizce girer, yataktan başlarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.o3': "Banyo kapısını çalıp sorarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.w': "Misafir odada ve seni beklemiyor. Sonra gelmek misafirin mahremiyetini korur, seninkini de.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.lostfound': "Bir şey mi buldun? Teslim et", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gevonden': "kayıp eşya (bulunan şey)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.portemonnee': "cüzdan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afgeven': "teslim etmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oplader': "şarj aleti", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sieraad': "takı, mücevher", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zonnebril': "güneş gözlüğü", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostfound.1': "108 numaralı odada bir cüzdan buldum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostfound.2': "Onu resepsiyona teslim et.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostfound.3': "Onu nerede ve ne zaman bulduğunu yaz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.q': "O şarj aletiyle ne yapıyorsun?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a': "12 numaralı odadaydı. Resepsiyona teslim ediyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound': "Buldun mu? Her zaman teslim et", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.b': "Misafirler bir şeyler unutur: şarj aleti, gözlük, yüzük, para. Ne bulursan bul, küçük ya da ucuz bir şey bile olsa, hemen resepsiyona ya da amirine teslim et. Hangi odada ve ne zaman bulduğunu söyle ya da yaz. Hiçbir şeyi kendine saklama ve onun kendisine ait olduğunu söyleyen birine asla verme: bunu resepsiyon kontrol eder. Bulunan bir şeyi saklamak işine mal olabilir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.p': "Bunu 12 numaralı odada buldum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.s': "Bir odada yatağın altında 20 euroluk bir banknot buluyorsun. Misafir çoktan gitti. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.o1': "Teslim eder, hangi oda olduğunu söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.o2': "Saklarsın, misafir onu aramaz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.o3': "Sonraki misafir için orada bırakırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.w': "Para da kayıp eşyadır. Teslim etmek seni korur: kimse sonra senin aldığını söyleyemez.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.recreation': "Kamp alanı, park ve etkinlikler", // nieuw, nalezen // nagelezen AI 15 dec
    'l.campsite': "Kamp alanında", // nieuw, nalezen // nagelezen AI 15 dec
    'w.camping': "kamp alanı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tent': "çadır", // nieuw, nalezen // nagelezen AI 15 dec
    'w.caravan': "karavan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sanitairgebouw': "tuvalet ve duş binası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.standplaats': "kamp yeri (çadır, karavan)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bungalow': "tatil evi, bungalov", // nieuw, nalezen // nagelezen AI 15 dec
    's.campsite.1': "Tuvalet ve duş binasını günde üç kez temizliyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.campsite.2': "Yeriniz 45 numara, çimenliğin yanında.", // nieuw, nalezen // nagelezen AI 15 dec
    's.campsite.3': "Bungalov saat onda boş olmalı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.q': "Çöpümü nereye atabilirim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a': "Çöp konteynerleri girişte. Sizinle oraya kadar yürüyeyim.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite': "Onlar tatilde, sen işte", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.b': "Kamp alanında ya da tatil köyünde misafirler rahattır, bazen de gürültülü. Güler yüzlü ol, ama kurallar herkes için geçerli: gece sessizlik, çimenlerde araba yok, çöp konteynere. Tartışmaya girme. Kuralı sakince açıkla ve bir misafir dinlemezse bir iş arkadaşını ya da güvenliği çağır. Geceleri gürültülü bir gruba asla yalnız gitme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.p': "Müziği biraz kısar mısınız? Gece sessizliği saati.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.s': "Gece on bir buçukta bir grup misafir yüksek sesle müzik çalıyor. Diğer misafirler sana şikâyet ediyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.o1': "Bir iş arkadaşınla gider, kibarca rica edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.o2': "Onların müziğini kendin kapatırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.o3': "Beklersin, nasılsa kendileri dururlar.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.w': "Kibar bir rica çoğu zaman işe yarar ve bir iş arkadaşınla yalnız değilsin. Devam ederse güvenlik devralır: bu onların işi, senin kavgan değil.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.themepark': "Eğlence aracının başında", // nieuw, nalezen // nagelezen AI 15 dec
    'w.attractie': "eğlence aracı (lunaparkta)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wachtrij': "sıra, kuyruk", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beugel': "güvenlik barı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.meetlat': "boy ölçme tahtası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.draaimolen': "atlıkarınca", // nieuw, nalezen // nagelezen AI 15 dec
    'w.groot': "boyu yeterli", // nieuw, nalezen // nagelezen AI 15 dec
    's.themepark.1': "Klik sesi duyana kadar güvenlik barını aşağı çekin.", // nieuw, nalezen // nagelezen AI 15 dec
    's.themepark.2': "Bu eğlence aracı için daha çok küçüksün. Üzgünüm.", // nieuw, nalezen // nagelezen AI 15 dec
    's.themepark.3': "Araç tamamen durana kadar oturun.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.q': "Oğlum yine de binebilir mi? Boyu neredeyse yetiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a': "Hayır, üzgünüm. Bu onun güvenliği için.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark': "Güvenlik kuralı asla esnemez", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.b': "Bir eğlence aracında güvenlik, memnun bir misafirden önce gelir. Her güvenlik barını kendin kontrol et, misafir kapalı olduğunu söylese de. Boy ölçme tahtası kesin bir kuraldır: çizginin altı hayır demektir, bir anne ya da baba kızsa bile. Aracı ancak herkes oturduğunda ve alan boş olduğunda çalıştır. Araç çalışırken garip bir şey mi görüyorsun? Durdurma düğmesine bas ve amirini çağır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.p': "Üzgünüm, gerçekten olmaz. Bu onun güvenliği için.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.s': "Bir çocuk boy ölçme tahtasındaki çizginin biraz altında. Babası diyor ki: “Hadi ama, sadece bir santim.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.o1': "Kibarca hayır der, nedenini açıklarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.o2': "Binmesine izin verirsin, bir santim bir şey değil.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.o3': "Babası yanına oturursa binmesine izin verirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.w': "Güvenlik barı belli bir boydaki bir vücut için yapılmıştır. Çizginin altındaki bir çocuk kayıp düşebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.festival': "Bir festivalde", // nieuw, nalezen // nagelezen AI 15 dec
    'w.festival': "festival", // nieuw, nalezen // nagelezen AI 15 dec
    'w.podium': "sahne", // nieuw, nalezen // nagelezen AI 15 dec
    'w.polsbandje': "bileklik (bilet)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afbouwen': "sökmek (sahne, çadır)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dranghek': "kalabalık bariyeri", // nieuw, nalezen // nagelezen AI 15 dec
    'w.menigte': "kalabalık", // nieuw, nalezen // nagelezen AI 15 dec
    's.festival.1': "Lütfen bilekliğinizi gösterin.", // nieuw, nalezen // nagelezen AI 15 dec
    's.festival.2': "Festivalden sonra sahneyi sökeriz.", // nieuw, nalezen // nagelezen AI 15 dec
    's.festival.3': "Acil çıkışı her zaman boş tut.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.q': "Bilekliğimi kaybettim. Yine de girebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a': "Buna ben karar veremem. Lütfen girişteki gişeye gidin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival': "Su, kulak tıkacı ve kalabalığa bir göz", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.b': "Festival günleri uzun, sıcak ve gürültülüdür. Sık sık su iç ve sana verilen kulak tıkaçlarını tak. Acil çıkışların ve ilk yardım noktasının nerede olduğunu bil. Çıkışları ve yolları boş tut. Kötü görünen birini ya da bariyerde bir sıkışma mı görüyorsun? Hemen telsizle bildir ve yardım gelene kadar o kişinin yanında kal. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.p': "Sahnenin yanında biri iyi değil. İlk yardım gönderin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.s': "Sahnenin önünde bir kız çok solgun görünüyor. Yere oturuyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.o1': "Yanında kalır, telsizle ilk yardım çağırırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.o2': "Ona biraz suyundan verir, yürümeye devam edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.o3': "Arkadaşlarına onu dışarı çıkarmalarını söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.w': "Kalabalıkta yardımın gelmesi uzun sürebilir. Telsizle haber vermen ve yanında olman fark yaratır.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.lostchild': "Bir çocuk kayboldu", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verdwaald': "kaybolmuş (yolu bilmiyor)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontmoetingspunt': "buluşma noktası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omroepen': "anons etmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.jas': "mont, ceket", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pet': "kasket, şapka", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschrijving': "tarif (nasıl göründüğü)", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostchild.1': "Adın ne? Annenle baban nerede?", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostchild.2': "Üzerinde ne var? Kırmızı bir mont ve mavi bir şapka.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lostchild.3': "Hadi, benimle buluşma noktasına gel.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.q': "Oğlumu artık göremiyorum!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a': "Sakin olun. Üzerinde ne var? Hemen bildiriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild': "Kayıp çocuk: kal, tarif et, haber ver", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.b': "Kaybolan bir çocuk korkar. Çocuğun yanında kal, onun boyuna eğil ve sakince konuş. Önce haber ver: telsizle buluşma noktasını ya da amirini ara. Sonra onların dediğini yap: çoğu zaman çocuğu kalabalık yollardan buluşma noktasına götürürsün. Bir çocukla parktan ya da alandan asla çıkma. Çocuğun nasıl göründüğünü söyle: yaşı, kıyafetleri, saç rengi. Çocuğunu arayan bir anne ya da babaya da aynı şeyleri sor ve hemen bildir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.p': "Bir çocuk buldum, yaklaşık beş yaşında bir oğlan, kırmızı montlu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.s': "Atlıkarıncanın yanında küçük bir kız ağlıyor. Annesini bulamıyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.o1': "Yanında kalır, buluşma noktasını ararsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.o2': "Elinden tutar, parkta etrafa bakarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.o3': "Burada beklemesini söyler, gidip ararsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.w': "Anne ve baba da arıyor. Önce haber ver: o zaman park bilir ve anne babayı aynı yere gönderir.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'u.homeinstall': "Müşterinin evinde: kalorifer ve güneş panelleri", // nieuw, nalezen // nagelezen AI 15 dec
    'l.housecall': "Müşterinin evinde", // nieuw, nalezen // nagelezen AI 15 dec
    'w.deurbel': "kapı zili", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bedrijfspas': "şirket kartı (adın ve fotoğrafın olan kart)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afdekfolie': "koruyucu örtü (zemini ya da mobilyaları örtmek için naylon)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tapijt': "halı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.meubels': "mobilyalar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kruipruimte': "döşeme altı boşluğu (bir evin zemininin altındaki alçak boşluk)", // nieuw, nalezen // nagelezen AI 15 dec
    's.housecall.1': "Zili çalıyorum ve şirket kartımı gösteriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.housecall.2': "Halının üstüne koruyucu örtü seriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.housecall.3': "Mobilyaları biraz kenara çekebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.q': "Ne yapacaksınız?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.a': "Önce döşeme altına bakacağım. Sonra size anlatacağım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall': "Zemini ört, temiz bırak", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.b': "Müşterinin evinde, onun evinde çalışırsın. Zili çal, kim olduğunu söyle ve şirket kartını göster. Ayakkabılarına galoş giy ya da ayakkabılarını çıkarman gerekip gerekmediğini sor. Başlamadan önce, çalışacağın yerin yakınındaki zemini ve mobilyaları koruyucu örtüyle ört. Müşteriye ne yapacağını ve ne kadar süreceğini söyle. İşin bitince temizle, çöplerini ve eski parçaları yanında götür ve ne yaptığını göster. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.p': "Önce zemine bir örtü seriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.s': "İşin bitti. Yerde toz ve eski bir boru parçası var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.o1': "Temizler, eski boruyu da yanında götürürsün.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.o2': "Öyle bırakırsın: müşteri temizleyebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.o3': "Müşterinin çöp kutusuna atarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.housecall.w': "Müşteri evini nasıl bıraktığını görür. Temiz bir ev, iyi işin bir parçasıdır.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.boiler': "Kombi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.cvketel': "kombi (kalorifer kazanı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.radiator': "radyatör, petek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waterdruk': "su basıncı (kaloriferin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontluchten': "havasını almak (bir radyatörden havayı çıkarmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.thermostaat': "termostat (evin ne kadar sıcak olacağını ayarlar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gasleiding': "gaz borusu", // nieuw, nalezen // nagelezen AI 15 dec
    's.boiler.1': "Su basıncı çok düşük. Kombiye su basıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.boiler.2': "Önce peteklerin havasını alıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.boiler.3': "Gaz borusunda çalışmıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.q': "Kombim arıza gösteriyor. Açabilir misiniz?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a': "Hayır, onu servis teknisyeni yapar. Şimdi onu arıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler': "Gaz tarafı servis teknisyeninin işi", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.b': "Su basıncını tamamlamak ya da bir radyatörün havasını almak normal iştir. Kombiyi açmak ya da gaz borusunda çalışmak değildir: bunu sadece eğitimli ve yetkili bir teknisyen yapabilir. Kombi arıza mı gösteriyor? Kodu not et ve amirine söyle. Gaz kokusu mu alıyorsun? Kıvılcım çıkarma: ışık düğmesine, kapı ziline ya da çakmağa dokunma. Pencereleri ve kapıları aç, herkesi dışarı çıkar ve dışarıdan ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.p': "Gaz kokuyor. Herkes dışarı!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.s': "Bir kombi arıza gösteriyor. Müşteri soruyor: “Şöyle bir açıp bakamaz mısınız?” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.o1': "Hayır der, servis teknisyenini ararsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.o2': "Açarsın: sadece bakmak istiyorsun.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.o3': "Kapağı çıkarırsın ama hiçbir şeye dokunmazsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.w': "Kapağın arkasında gaz ve ateş var. Güvenli kalsın diye onu sadece eğitimli bir teknisyen açabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.solar': "Güneş panelleri ve havalandırma", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zonnepaneel': "güneş paneli", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omvormer': "invertör (güneş panellerinin elektriğini evin kullanacağı elektriğe çevirir)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zolder': "çatı katı (çatının altındaki oda)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ventilatiebox': "havalandırma ünitesi (evin içinde temiz hava dolaştıran kutu)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.filter': "filtre (havadaki tozu tutar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schaduw': "gölge", // nieuw, nalezen // nagelezen AI 15 dec
    's.solar.1': "İnvertör çatı katında asılı.", // nieuw, nalezen // nagelezen AI 15 dec
    's.solar.2': "Filtre kirli. Yenisini takıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.solar.3': "Bu güneş paneli gölgede.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.q': "İnvertörde neden kırmızı ışık yanıyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a': "Bir arıza var. Patronumu arıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar': "Güneş panelleri hep elektrik üretir", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.b': "Bir güneş paneli ışık olur olmaz elektrik üretir, kapalı bir günde de, invertör kapalıyken de. Yani paneller ile invertör arasındaki kablolarda elektrik olabilir. İnvertörü açma ve kablolarını çekme: bu, eğitimli bir tesisatçının işidir. Bir havalandırma ünitesinin filtresini temizlemek ya da değiştirmek daha basittir: önce üniteyi kapat ve çok toz varsa toz maskesi tak. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.p': "Önce havalandırma ünitesini kapatıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.s': "Güneş panellerinin bir kablosu invertörün yanında gevşek sallanıyor. Hava kapalı. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.o1': "Hiçbir şeye dokunmaz, eğitimli bir tesisatçı çağırırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.o2': "Geri takarsın: güneş yok.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.o3': "İnvertörü kapatır, sonra geri takarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.w': "Paneller en az ışıkta bile elektrik üretir. İnvertörü kapatmak o kabloları güvenli yapmaz.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.roof': "Çatıda çalışmak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dak': "çatı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dakpan': "kiremit", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dakgoot': "yağmur oluğu (çatının kenarında yağmuru toplar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ankerpunt': "ankraj noktası (güvenlik halatını oraya takarsın)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.harnas': "emniyet kemeri (paraşüt tipi)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wind': "rüzgâr", // nieuw, nalezen // nagelezen AI 15 dec
    's.roof.1': "Emniyet kemerini ankraj noktasına tak.", // nieuw, nalezen // nagelezen AI 15 dec
    's.roof.2': "Rüzgâr çok sert. Bugün çatıya çıkmıyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    's.roof.3': "Kiremitlerin üstünde yürüme. Kırılabilirler.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.q': "Çatıya tek başıma çıkabilir miyim? Sadece beş dakika sürer.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a': "Hayır, çatıya asla tek başına çıkmazsın. Önce de emniyet kemerini tak.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof': "Çatıda: kemer takılı, asla tek başına", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.b': "Çatıdan düşmek seni öldürebilir. Çıkmadan önce emniyet kemerini kontrol et ve onu sürekli bir ankraj noktasına ya da güvenlik halatına takılı tut. Merdiveni sağlam zemine koy, üstten bağla ve çatının kenarından yukarı taşmasını sağla. Çatıda asla tek başına çalışma. Rüzgâr, yağmur ve don çatıyı tehlikeli yapar: sert rüzgârda ya da kaygan bir çatıda aşağıda kalırsın. Ne zaman güvenli olduğuna amirin karar verir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.roof.p': "Rüzgâr çok sert. Yukarı çıkmıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.s': "Çatı ıslak ve rüzgâr var. Bir iş arkadaşın diyor ki: “Hadi, hızlıca çıkalım.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.o1': "Aşağıda kalır, amirine sorarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.o2': "Çıkarsın ama çok dikkatli yürürsün.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.o3': "Tek başına çıkarsın, çabuk biter.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.w': "Islak ve rüzgârlı bir çatıda kayabilirsin ya da rüzgâr seni kenardan itebilir. Ne zaman yeniden güvenli olduğuna amirin karar verir.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.evbike': "Elektrikli araçlar, araç muayenesi ve bisikletler", // nieuw, nalezen // nagelezen AI 15 dec
    'l.evcar': "Elektrikli araba", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laadpaal': "şarj istasyonu (elektrikli araba için)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laadkabel': "şarj kablosu", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hybride': "hibrit araba (motoru ve büyük bir aküsü var)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bevoegd': "yetkili (eğitimin var ve bunu yapmana izin var)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.isolatiehandschoen': "yalıtkan eldivenler (elektrik çarpmasına karşı korur)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waarschuwingsbord': "uyarı levhası", // nieuw, nalezen // nagelezen AI 15 dec
    's.evcar.1': "Önce şarj kablosunu arabadan çıkar.", // nieuw, nalezen // nagelezen AI 15 dec
    's.evcar.2': "Yüksek gerilimde sadece yetkili bir tamirci çalışır.", // nieuw, nalezen // nagelezen AI 15 dec
    's.evcar.3': "Arabanın üstünde uyarı levhası var. Dokunma!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.q': "Şu turuncu kabloyu sökebilir misin?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a': "Hayır, yetkili değilim. Bunu sadece Mark yapabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar': "Yüksek gerilim: sadece doğru eğitimle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.b': "Elektrikli ya da hibrit bir arabanın çok yüksek gerilimli bir aküsü vardır. Arabayı güvenli hâle getirmeyi ya da turuncu parçalarda çalışmayı sadece özel eğitimi olan ve şirketin yetki verdiği bir tamirci yapabilir. Eğitimin yok mu? O zaman turuncu kablolara dokunmazsın, eldivenle bile. Arabanın üstünde uyarı levhası mı var? O zaman hiçbir şeye dokunma. Aküsü hasarlı bir araba çok ısınabilir ya da yanmaya başlayabilir, günler sonra bile: uzak dur ve amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.p': "Yetkili değilim. Bunu kim yapabilir?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.s': "Bir iş arkadaşın turuncu bir kabloyu sökmek için yardım istiyor. Yüksek gerilim eğitimin yok. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.o1': "Hayır der, yetkili bir tamirci getirirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.o2': "Yardım edersin: arkadaşın nasıl yapılacağını biliyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.o3': "Yardım edersin ama kalın eldiven takarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.w': "Yüksek gerilim öldürebilir, araba kapalıyken de. Bunu sadece eğitimi ve doğru ekipmanı olan biri yapabilir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.apk': "Araç muayenesi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.apk': "araç muayenesi (bir arabanın yolda güvenli olduğunu gösteren resmî kontrol)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.keurmeester': "muayene uzmanı (araç muayenesini yapar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.goedgekeurd': "geçti (araba sağlam)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.afgekeurd': "kaldı (araba sağlam değil)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.profielmeter': "diş derinliği ölçer (lastikteki oyukları ölçer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.knipperlicht': "sinyal lambası (dönerken yanıp sönen ışık)", // nieuw, nalezen // nagelezen AI 15 dec
    's.apk.1': "Bu araba yarın muayeneye girecek.", // nieuw, nalezen // nagelezen AI 15 dec
    's.apk.2': "Sağ sinyal lambası çalışmıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    's.apk.3': "Lastik dişini diş derinliği ölçerle ölç.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.q': "Araba muayeneden geçti mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a': "Hayır, kaldı. Lastiklerin dişi çok az.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk': "Karar muayene uzmanının, müşterinin değil", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.b': "Araç muayenesinden önce arabayı kontrol edersin: bütün ışıkları, lastikleri, frenleri, silecekleri ve kornayı. Neyin bozuk olduğunu not et ve sadece müşteri kabul ederse onar. Muayenede arabanın geçip geçmediğine muayene uzmanı karar verir. Bir arızayı asla saklama ve sadece muayene için işe yarayan bir tamir asla yapma: muayene, yoldaki arabalar güvenli olsun diye vardır. Araba kaldı mı? Raporda neyin onarılması gerektiği yazar. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.p': "Raporda ne yazıyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.s': "Muayeneden önce bir müşteri diyor ki: “Siz geçmesini sağlayın yeter. Kimse görmez.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.o1': "Hayır der, amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.o2': "Arızayı saklarsın, sadece muayene için.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.o3': "Yaparsın: parayı müşteri ödüyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.w': "Araç muayenesi bir arabanın güvenli olup olmadığını kontrol eder. Saklanan bir arıza sürücüyü ve başka insanları tehlikeye atar.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.carready': "Bir arabayı hazırlamak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wasstraat': "oto yıkama", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vloermat': "paspas (arabada)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.beschermhoes': "koruyucu kılıf (koltuk ya da direksiyon için)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ruit': "cam (arabanın camı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.sleutelkast': "anahtar dolabı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kilometerstand': "kilometre (arabanın kaç kilometre yaptığı)", // nieuw, nalezen // nagelezen AI 15 dec
    's.carready.1': "Paspasları çıkar ve arabayı süpür.", // nieuw, nalezen // nagelezen AI 15 dec
    's.carready.2': "Camları içeriden temizle.", // nieuw, nalezen // nagelezen AI 15 dec
    's.carready.3': "Kilometreyi iş emrine yaz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.q': "Araba hazır mı? Müşteri saat dörtte geliyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a': "Neredeyse. Koruyucu kılıfları çıkarıyorum hâlâ.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready': "Müşteri önce arabayı görür", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.b': "Müşteriler arabalarını almaya gelince önce ne kadar temiz olduğunu görürler. Koltuk kılıflarını ve koruyucu kılıfları çıkar, paspasları geri koy. Koltuklarda, direksiyonda ve kapılarda kirli parmak izi ya da yağ var mı diye bak. Araba geldiğinde ve gittiğinde kilometreyi not et. Müşterinin eşyalarını oldukları yerde bırak. Anahtarı etiketiyle birlikte anahtar dolabına geri koy. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.p': "Araba hazır. Buyurun anahtar.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.s': "Bir arabayı süpürüyorsun. Koltukların arasında bir yüzük ve biraz para buluyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.o1': "Amirine verirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.o2': "Torpido gözüne koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.o3': "Parayı alırsın: bahşiş sayılır.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.w': "Müşteri onları arayabilir. Amirin müşteriye haber verir ve kimse senin aldığını söyleyemez.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.ebike': "Bisikletler ve elektrikli bisikletler", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ebike': "elektrikli bisiklet (motoru ve bataryası olan bisiklet)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ketting': "zincir (bisikletin)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.binnenband': "iç lastik (dış lastiğin içindeki havalı lastik halka)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.plakken': "yamamak (lastikteki deliği kapatmak)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.fietspomp': "bisiklet pompası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bandenlichter': "lastik sökme levyesi (lastiği janttan çıkarmak için)", // nieuw, nalezen // nagelezen AI 15 dec
    's.ebike.1': "Elektrikli bisiklette çalışmadan önce bataryayı çıkar.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ebike.2': "İç lastikte bir delik var. Onu yamayacağım.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ebike.3': "Zincir kuru. Biraz yağ sür.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.q': "Bu lastiği yamayabilir misin?", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.ebike.a': "Evet. Önce şişiriyorum, sonra deliği arıyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike': "Hasarlı batarya: ayrı koy", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.b': "Elektrikli bir bisiklette çalışmadan önce onu kapat ve bataryayı çıkar. Düşmüş, ıslanmış ya da çatlamış bir batarya ısınabilir ve yanmaya başlayabilir, saatler sonra bile. Onu şarj etme. Atölyenin bunun için ayırdığı güvenli yere koy ve amirine söyle. Bir bataryayı sadece o bisikletin şarj aletiyle şarj et. Ve biri pedalları çevirirken parmaklarını zincirden uzak tut. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.p': "Bu batarya düştü. Nereye koymam gerekiyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.s': "Bir müşteri elektrikli bisiklet getiriyor. Batarya düşmüş ve çatlamış. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.o1': "Şarj etmez, amirine söylersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.o2': "Hâlâ çalışıyor mu diye şarj edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.o3': "Diğerleriyle birlikte rafa koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.w': "Hasarlı bir batarya saatler sonra bile yanmaya başlayabilir. Amirin onun güvenle nerede durabileceğini bilir.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'u.foodintake': "Mal kabul, fırın ve et", // nieuw, nalezen // nagelezen AI 15 dec
    'l.goodsin': "Mal kabul etmek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ontvangst': "mal kabul (teslimatların geldiği ve kontrol edildiği yer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.leverancier': "tedarikçi (malı gönderen firma)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.levering': "teslimat (gelen mal)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.pakbon': "irsaliye (teslimatta ne olduğunu yazan kâğıt)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koelwagen': "frigorifik kamyon (yiyeceği soğuk tutan kamyon)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.terugsturen': "geri göndermek", // nieuw, nalezen // nagelezen AI 15 dec
    's.goodsin.1': "Tedarikçinin frigorifik kamyonu mal kabulde.", // nieuw, nalezen // nagelezen AI 15 dec
    's.goodsin.2': "Teslimatın sıcaklığını ölçüyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.goodsin.3': "Teslimat irsaliyeye uyuyor mu?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.q': "Teslimat fazla sıcak. Kabul ediyor muyuz?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.a': "Hayır, geri gönderiyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin': "Önce kontrol et, sonra imzala", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.b': "Mal kabulde yiyecekleri ilk kontrol eden sensin. Şoför gitmeden önce teslimatı kontrol et: yeterince soğuk mu, ambalaj sağlam ve temiz mi, tarih iyi mi ve irsaliyeye uyuyor mu? Sıcaklığı şirketin nasıl yapıyorsa öyle ölç ve yaz. Bir şey yanlış mı? Kabul etme: vardiya şefine söyle ve irsaliyeye yaz. Ancak her şey doğruysa imzala. Soğuk ve donmuş yiyecek hemen soğuk odaya gider: kapıda beklemez. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.goodsin.p': "Ancak her şey doğruysa imzalarım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.s': "Bir et teslimatı geliyor. Şoför acele ediyor: “İmzala gitsin, sorun yok.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.o1': "Önce kontrol eder, sonra imzalarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.o2': "İmzalarsın: şoför biliyordur.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.o3': "Şimdi imzalar, sonra kontrol edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.goodsin.w': "İmzaladıktan sonra geri göndermek zordur. Sıcak ya da hasarlı bir teslimat şoförle geri gider.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.dough': "Hamur ve fırın", // nieuw, nalezen // nagelezen AI 15 dec
    'w.deeg': "hamur", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kneedmachine': "hamur yoğurma makinesi (hamuru yoğuran makine)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rijzen': "mayalanmak (hamur büyür)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.oven': "fırın", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bakplaat': "fırın tepsisi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ovenwanten': "fırın eldivenleri", // nieuw, nalezen // nagelezen AI 15 dec
    's.dough.1': "Hamurun bir saat mayalanması gerekiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    's.dough.2': "Hamuru almadan önce yoğurma makinesini kapat.", // nieuw, nalezen // nagelezen AI 15 dec
    's.dough.3': "Fırın tepsisini fırın eldivenleriyle al.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.q': "Bu tepsiyi alabilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a': "Hayır, fırından yeni çıktı. Sıcak.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough': "Sıcak tepsiler, eller makineden uzak", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.b': "Bir fırında büyük tehlikeler fırın ve yoğurma makinesidir. Sıcak tepsileri sadece kuru fırın eldivenleriyle al: ıslak bir eldivenden sıcaklık geçer. Sıcak bir tepsiyi çalıştığın fırında nasıl yapılıyorsa öyle işaretle ve bir yere bırakırken “Heet!” de. Fırın kapağını aç ve bir an geri çekil: sıcak buhar çıkar. Çalışan bir yoğurma makinesine asla elini sokma: kapat ve tamamen durana kadar bekle. Un tozu ciğerlerine zararlıdır: üfleme ve çuvalları sert silkeleme. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.dough.p': "Dikkat, sıcak!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.s': "Yoğurma makinesi çalışıyor. Biraz hamur kazanın kenarına yapışmış. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.o1': "Kapatır, bekler, sonra kazırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.o2': "Dönerken hızlıca kazırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.o3': "Bir kaşıkla aşağı itersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.w': "Yoğurma makinesi güçlüdür. Elini ya da giysinin kolunu bir saniyede içine çekebilir.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'l.meat': "Et: çelik eldiven ve kıyma makinesi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.malienhandschoen': "çelik örgü eldiven (elini bıçaktan koruyan, çelik halkalardan bir eldiven)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.aanzetstaal': "masat (bıçağı keskin tutan çelik çubuk)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.messenhouder': "bıçaklık (bıçakların sabit yeri)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vleeshaak': "et kancası", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gehaktmolen': "kıyma makinesi (eti çeken makine)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vleeszaag': "et testeresi (eti ve kemiği kesen bıçaklı makine)", // nieuw, nalezen // nagelezen AI 15 dec
    's.meat.1': "Çelik eldiveni öbür eline tak.", // nieuw, nalezen // nagelezen AI 15 dec
    's.meat.2': "Bıçağı bıçaklığa geri as.", // nieuw, nalezen // nagelezen AI 15 dec
    's.meat.3': "Ellerini et testeresinden uzak tut.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.q': "Et kıyma makinesinde sıkıştı.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a': "Önce kapat. Asla elini sokma!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat': "Et makineleri: asla elle", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.b': "Kıyma makinesi ve et testeresi eti ve kemiği bir saniyede keser, bir eli de. Onlarla ancak sana nasıl yapıldığı gösterildikten sonra çalış. Eti kıyma makinesine itici ile it, asla parmaklarınla değil. Testerede ellerini bıçaktan uzak tut ve korumayı kullan. Bir şey mi sıkıştı, ya da makineyi mi temizlemek istiyorsun? Kapat, kimsenin açamayacağından emin ol ve tamamen durana kadar bekle. Elle keserken çelik eldiveni tak ve her bıçağı bıçaklığa geri koy. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.p': "Bekle, makine hâlâ çalışıyor!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.s': "Et testeresini temizlemek istiyorsun. Kapalı, ama bıçak hâlâ yavaşça dönüyor. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.o1': "Bıçak tamamen durana kadar beklersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.o2': "Bıçağı bir bezle durdurursun.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.o3': "Bıçağın etrafını dikkatlice temizlersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.w': "Yavaş dönen bir bıçak da derin keser. Tamamen durana kadar bekle.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.fifo': "İlk giren ilk çıkar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.fifo': "FIFO: ilk giren ilk çıkar (önce gelen önce çıkar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vooraan': "önde", // nieuw, nalezen // nagelezen AI 15 dec
    'w.opslag': "depo (stoğun durduğu yer)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geopend': "açılmış", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tgt': "son tüketim tarihi (bu tarihten sonra artık kullanma)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tht': "tavsiye edilen tüketim tarihi (bu tarihe kadar kalite iyidir)", // nieuw, nalezen // nagelezen AI 15 dec
    's.fifo.1': "Yeni kolileri arkaya, eskileri öne koy.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fifo.2': "Bu poşet açılmış. Üstüne tarihi yaz.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fifo.3': "Depoda FIFO ile çalışıyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.q': "Önce hangi koliyi alayım?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a': "En eskisini. Önde duruyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo': "İki tarih ve önce en eskisi", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.b': "FIFO şu demek: önce gelen önce çıkar. Yeni stoğu eskinin arkasına koy ve önce en eskisini kullan. Her kolinin, poşetin ya da kabın üstündeki tarihe bak. “Te gebruiken tot” (son tüketim tarihi) güvenlikle ilgilidir: bu tarihten sonra yiyecek artık güvenli değildir. “Ten minste houdbaar tot” (tavsiye edilen tüketim tarihi) kaliteyle ilgilidir. Bir şeyin tarihi geçmiş mi? Kullanma: ayrı koy ve vardiya şefine söyle. Bir poşeti ya da kabı açtığında üstüne tarihi yaz. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.p': "Bunun tarihi geçmiş. Kenara koyuyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.s': "Yeni peynir kolileri getiriyorsun. Rafta hâlâ aynı peynirin eski kolileri var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.o1': "Yeni kolileri eskilerin arkasına koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.o2': "Yeni kolileri eskilerin önüne koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.o3': "Yer olan bir yere koyarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.w': "Böylece eski peynir, tarihi geçmeden önce kullanılır.", // nieuw, nalezen // nagelezen AI 15 dec
    'u.stock': "Stok, iadeler ve soğuk oda", // nieuw, nalezen // nagelezen AI 15 dec
    'l.restock': "İadeler", // nieuw, nalezen // nagelezen AI 15 dec
    'w.retourbon': "iade formu (geri gönderilen bir koliden çıkan, sebebi yazan kâğıt)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ongeopend': "açılmamış (hâlâ kapalı, yeni gibi)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gebruikt': "kullanılmış (biri kullanmış)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.defect': "arızalı (çalışmıyor)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.handleiding': "kullanım kılavuzu (nasıl çalıştığını anlatan kitapçık)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verzegeling': "mühür (kutunun hiç açılmadığını gösteren etiket ya da bant)", // nieuw, nalezen // nagelezen AI 15 dec
    's.restock.1': "Önce iade formunu oku. Sebep ne?", // nieuw, nalezen // nagelezen AI 15 dec
    's.restock.2': "Bu kutu açılmamış. Stoğa geri dönebilir.", // nieuw, nalezen // nagelezen AI 15 dec
    's.restock.3': "Kullanım kılavuzu eksik.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.q': "Bu ayakkabılar giyilmiş. Bunları ne yapayım?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a': "Stoğa geri konmaz. Ekip liderine soracağım.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.restock': "İade: geri gitmeden önce kontrol et", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.b': "İade, bir müşterinin geri gönderdiği üründür. Stoğa geri gitmeden önce kontrol et: eksiksiz, kullanılmamış ve temiz mi, ambalajı sağlam mı? İade formundaki sebebi oku. Sadece yeni gibi olan bir ürün yerine geri gider. Kullanılmış, arızalı ya da eksik mi? İadeler için olan yere koy ve şirketinde bununla ne yapılıyorsa onu uygula. Kolide garip bir şey mi var, mesela sızdıran bir şişe ya da sıcak veya şişmiş bir pil? Daha fazla açma ve ekip liderini çağır. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.restock.p': "Bu kullanılmış. Geri gidemez.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.s': "Geri gelen bir telefon kutusu açık. Telefon yeni görünüyor ama şarj aleti eksik. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.o1': "Ayrı koyar, neyin eksik olduğunu bildirirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.o2': "Geri koyarsın: telefon yeni.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.o3': "Başka bir telefon kutusundan şarj aleti alırsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.w': "Sonraki müşteri eksiksiz bir ürün almalı. Bununla ne olacağına şirketin karar verir.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.stockcount': "Stok saymak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.inventarisatie': "envanter sayımı (herkes bütün stoğu sayar)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hertellen': "yeniden saymak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.verschil': "fark", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stuk': "adet (tek bir ürün: “twaalf stuks” on iki adet demek)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.laag': "kat (palette: bir sıra koli)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.stapel': "yığın (üst üste duran şeyler)", // nieuw, nalezen // nagelezen AI 15 dec
    's.stockcount.1': "Palette onar koliden beş kat var.", // nieuw, nalezen // nagelezen AI 15 dec
    's.stockcount.2': "Her kolide on iki adet var.", // nieuw, nalezen // nagelezen AI 15 dec
    's.stockcount.3': "Bir fark var. Yeniden sayacağım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.q': "Bu yerde kaç koli var?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a': "Kırk. Ama listede elli yazıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount': "Gördüğünü say", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.b': "Envanter sayımında, dolu ya da boş görünse bile her yeri sayarsın. Listenin ya da okuyucunun söylediğini değil, gerçekten gördüğünü say. Bir paleti kat kat say: bir kattaki koliler çarpı kat sayısı. Sonra ortada boşluk var mı diye kontrol et. Bir fark mı var? Yeniden say, sonra bildir. Tutsun diye bir sayıyı asla değiştirme. Ekip liderin istemedikçe sayım sırasında stoğu yerinden oynatma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.p': "İki kez saydım.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.s': "38 koli sayıyorsun. Listede 40 yazıyor. Bir iş arkadaşın diyor ki: “40 yaz gitsin.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.o1': "Yeniden sayar, sonra gördüğünü yazarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.o2': "Listedeki gibi 40 yazarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.o3': "Ortasını bulup 39 yazarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.w': "Sayım ancak doğruysa işe yarar. Bir fark saklanmamalı, bulunmalı.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.handscanner': "El okuyucu ve sistem", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ringscanner': "yüzük okuyucu (parmağına taktığın küçük bir barkod okuyucu)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.foutmelding': "hata mesajı", // nieuw, nalezen // nagelezen AI 15 dec
    'w.systeem': "sistem (bütün stoğu bilen bilgisayar programı)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.order': "sipariş (bir müşterinin sipariş ettiği)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.handmatig': "elle (okuyucuyla değil)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.overslaan': "atlamak (şimdilik bırakmak)", // nieuw, nalezen // nagelezen AI 15 dec
    's.handscanner.1': "Okuyucum bir hata mesajı gösteriyor.", // nieuw, nalezen // nagelezen AI 15 dec
    's.handscanner.2': "Barkod hasarlı. Elle girebilir miyim?", // nieuw, nalezen // nagelezen AI 15 dec
    's.handscanner.3': "Sistem gözün boş olduğunu söylüyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.q': "Siparişin neden hâlâ açık?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a': "Bir ürünü atladım. Göz boştu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner': "Sistem sadece okuttuğunu bilir", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.b': "Sistem sadece okuttuğunu bilir. Acelen olsa bile her ürünü ve her yeri okut: yanlış bir okutma, bir müşteri için yanlış sipariş ya da yanlış stok demektir. Okuyucu bir hata mı gösteriyor? Oku ve hemen OK’e basma. Anlamıyor musun? Sor ve ekranı göster. Bir kodu ancak şirketin izin veriyorsa elle gir. Kendi kodunla giriş yap, asla bir iş arkadaşınınkiyle değil: sistem kimin ne yaptığını kaydeder. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.p': "Bu hata mesajını anlamıyorum. Bir bakabilir misin?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.s': "Okuyucun bir hata gösteriyor. Acelen var. Bir iş arkadaşın diyor ki: “OK’e bas gitsin.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.o1': "Okur, anlaşılır değilse sorarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.o2': "OK’e basar, devam edersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.o3': "Okuyucuyu kapatıp yeniden açarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.w': "Hata, bir şeyin yanlış olduğunu söyler: yanlış ürün ya da yanlış yer. OK’e basmak hatayı saklar.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.freezer': "Dondurucu oda ve tehlikeli maddeler", // nieuw, nalezen // nagelezen AI 15 dec
    'w.noodknop': "acil durum düğmesi (soğuk odanın içinde: yardıma ihtiyacın olunca basarsın)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ijs': "buz", // nieuw, nalezen // nagelezen AI 15 dec
    'w.muts': "bere (sıcak tutan bir bere)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.gevaarlijkestoffen': "tehlikeli maddeler (yanabilen, zehirleyebilen ya da cildine zarar verebilen şeyler)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veiligheidskast': "güvenlik dolabı (tehlikeli maddeler için sağlam bir dolap)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geur': "koku", // nieuw, nalezen // nagelezen AI 15 dec
    's.freezer.1': "Dondurucu odadaki acil durum düğmesinin nerede olduğunu biliyor musun?", // nieuw, nalezen // nagelezen AI 15 dec
    's.freezer.2': "Dikkat, yerde buz var.", // nieuw, nalezen // nagelezen AI 15 dec
    's.freezer.3': "Bu koliden garip bir koku geliyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.q': "Tehlikeli maddelerin yanında bir şişe sızdırıyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a': "Dokunma. Hemen bildiriyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer': "Sızıntı ya da dondurucu oda: ne yapacağını bil", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.b': "Tehlikeli maddelerin kolisinde bir piktogram vardır: tehlikeyi gösterir, mesela ateş, zehir ya da cildi yakan bir sıvı. Kendi yerleri vardır. Bir şey sızdırıyor mu, ya da garip bir koku mu var? Dokunma ve koklama. Uzak dur, başkalarını da uzak tut ve hemen bildir. Dondurucu odaya girmeden önce acil durum düğmesinin nerede olduğunu ve kapının içeriden nasıl açıldığını bil. Girerken bir iş arkadaşına söyle. Sana verilen sıcak giysileri, eldivenleri ve bereyi giy, zamanında ısınmaya çık ve yerdeki buza dikkat et. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.p': "Bir şey sızdırıyor. Uzak durun!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.s': "Üstünde alev piktogramı olan bir koli alttan ıslak. Garip bir koku var. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.o1': "Uzak durur, hemen bildirirsin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.o2': "Bir bezle silersin.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.o3': "Ne olduğunu anlamak için koklarsın.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.w': "Ne olduğunu bilmiyorsun. Eğitimi ve doğru ekipmanı olan kişiler temizler.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'u.weather': "Hava ve iş", // nieuw, nalezen
    'l.heatwork': "Sıcakta çalışmak", // nieuw, nalezen
    'w.hittegolf': "sıcak hava dalgası (çok sıcak geçen birçok gün)", // nieuw, nalezen
    'w.dorst': "susuzluk (“ik heb dorst” = susadım)", // nieuw, nalezen
    'w.zweten': "terlemek", // nieuw, nalezen
    'w.waterfles': "su şişesi", // nieuw, nalezen
    'w.zonnebrand': "güneş kremi (güneşe karşı bir krem)", // nieuw, nalezen
    'w.zonnesteek': "güneş çarpması (çok fazla güneş ve sıcaktan hastalanmak)", // nieuw, nalezen
    's.heatwork.1': "Bugün hava sıcak. Sık sık biraz su iç.", // nieuw, nalezen
    's.heatwork.2': "Çok terliyorum. Su şişemi dolduruyorum.", // nieuw, nalezen
    's.heatwork.3': "Boynuna ve kollarına güneş kremi sür.", // nieuw, nalezen
    'l.coldwork': "Soğuk, buz ve kar", // nieuw, nalezen
    'w.kou': "soğuk", // nieuw, nalezen
    'w.vriezen': "donmak (“het vriest” = hava sıfırın altında)", // nieuw, nalezen
    'w.sneeuw': "kar", // nieuw, nalezen
    'w.gladheid': "kaygan yollar (yerde buz ya da kar var)", // nieuw, nalezen
    'w.strooien': "tuz serpmek (buzun üstüne tuz atmak)", // nieuw, nalezen
    'w.winterjas': "kışlık mont", // nieuw, nalezen
    's.coldwork.1': "Bu gece hava donacak. Yarın yerler kaygan olacak.", // nieuw, nalezen
    's.coldwork.2': "Girişe tuz serpiyorum.", // nieuw, nalezen
    's.coldwork.3': "Kışlık mont, bere ve eldiven giy.", // nieuw, nalezen
    'l.windrain': "Rüzgâr, yağmur ve gök gürültüsü", // nieuw, nalezen
    'w.waaien': "esmek (“het waait” = rüzgâr var)", // nieuw, nalezen
    'w.storm': "fırtına (çok kuvvetli rüzgâr)", // nieuw, nalezen
    'w.bui': "sağanak (kısa ve kuvvetli yağmur)", // nieuw, nalezen
    'w.bliksem': "şimşek, yıldırım", // nieuw, nalezen
    'w.schuilen': "sığınmak (bitene kadar güvenli bir yerde beklemek)", // nieuw, nalezen
    'w.wegwaaien': "rüzgârla uçup gitmek", // nieuw, nalezen
    's.windrain.1': "Rüzgâr çok sert esiyor. Levhaları iyice sabitle.", // nieuw, nalezen
    's.windrain.2': "Sağanak geliyor. Biraz içeride bekliyoruz.", // nieuw, nalezen
    's.windrain.3': "Şimşek görüyorum. Çalışmayı bırakıyoruz.", // nieuw, nalezen
    'l.weatheralert': "Hava uyarıları", // nieuw, nalezen
    'w.weerbericht': "hava durumu", // nieuw, nalezen
    'w.weerapp': "hava durumu uygulaması", // nieuw, nalezen
    'w.waarschuwing': "uyarı", // nieuw, nalezen
    'w.codeoranje': "turuncu kod (tehlikeli hava için bir uyarı)", // nieuw, nalezen
    'w.doorgaan': "yapılmak (yine de olur)", // nieuw, nalezen
    'w.afgelast': "iptal edildi (olmuyor)", // nieuw, nalezen
    's.weatheralert.1': "Hava durumunu gördün mü?", // nieuw, nalezen
    's.weatheralert.2': "Yarın fırtına için turuncu kod var.", // nieuw, nalezen
    's.weatheralert.3': "Her sabah hava durumu uygulamasına bakarım.", // nieuw, nalezen
    'c.heatwork.q': "İyi misin? Yüzün kıpkırmızı.", // nieuw, nalezen
    'c.heatwork.a': "Başım dönüyor. Gölgede biraz serinleyeceğim.", // nieuw, nalezen
    'c.coldwork.q': "Neden bu kadar yavaş yürüyorsun?", // nieuw, nalezen
    'c.coldwork.a': "Yer kaygan. Kaymak istemiyorum.", // nieuw, nalezen
    'c.windrain.q': "Bu gök gürültülü fırtınada çalışmaya devam ediyor muyuz?", // nieuw, nalezen
    'c.windrain.a': "Hayır. Bitene kadar minibüse sığınıyoruz.", // nieuw, nalezen
    'c.weatheralert.q': "Yarın iş yapılacak mı?", // nieuw, nalezen
    'c.weatheralert.a': "Hayır, iptal edildi. Şiddetli bir fırtına geliyor.", // nieuw, nalezen
    'c.heatwork': "Sıcak: su iç, gölgede dinlen ve söyle", // nieuw, nalezen
    'c.heatwork.b': "Sıcak günlerde vücudun çok su kaybeder. Susamadan önce de sık sık biraz su iç. Molalarını gölgede ver, kasket tak ve güneş kremi sür. Başın mı ağrıyor, başın mı dönüyor ya da kendini hasta mı hissediyorsun? Dur, amirine söyle ve gölgede serinle. Bir iş arkadaşının kafası mı karışık, ya da biri mi bayılıyor? 112’yi ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.heatwork.p': "Kendimi iyi hissetmiyorum. Biraz serinlemem lazım.", // nieuw, nalezen
    'c.heatwork.s': "Hava çok sıcak. Dışarıda çalışıyorsun ve başın dönmeye başlıyor. İş arkadaşların çalışmaya devam ediyor. Ne yaparsın?", // nieuw, nalezen
    'c.heatwork.o1': "Durur, amirine söyler, gölgede dinlenirsin.", // nieuw, nalezen
    'c.heatwork.o2': "Zayıf görünmemek için çalışmaya devam edersin.", // nieuw, nalezen
    'c.heatwork.o3': "Bir enerji içeceği içer, devam edersin.", // nieuw, nalezen
    'c.heatwork.w': "Baş dönmesi, vücudunun fazla ısındığının bir işaretidir. Dinlenmek, gölge ve su yardımcı olur. Devam edersen tehlikeli olabilir.", // nieuw, nalezen
    'c.coldwork': "Soğuk ve buz: küçük adımlar, kat kat sıcak giysiler", // nieuw, nalezen
    'c.coldwork.b': "Kışın hava donabilir, o zaman zeminler, basamaklar ve yollar kayganlaşır. Küçük adımlarla yürü ve korkuluğa tutun. Kat kat sıcak giysiler, bere ve eldiven giy, giysilerini de kuru tut. Molalarında içeride ısın. Girişte ya da bir yolda buz mu görüyorsun? Bildir ki biri üstüne tuz serpebilsin. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.coldwork.p': "Giriş kaygan. Biri tuz serpebilir mi?", // nieuw, nalezen
    'c.coldwork.s': "İşe erken geliyorsun. Girişteki basamaklar buzla kaplı. Ne yaparsın?", // nieuw, nalezen
    'c.coldwork.o1': "Dikkatli yürür ve buzu hemen bildirirsin.", // nieuw, nalezen
    'c.coldwork.o2': "Hiçbir şey söylemezsin: buz sonra erir.", // nieuw, nalezen
    'c.coldwork.o3': "Basamaklardan hızla koşarak çıkarsın.", // nieuw, nalezen
    'c.coldwork.w': "Bir iş arkadaşı ya da bir ziyaretçi buzda kayabilir. Bildirirsen, biri düşmeden önce üstüne tuz serpilebilir.", // nieuw, nalezen
    'c.windrain': "Gök gürültüsü ve fırtına: dur ve sığın", // nieuw, nalezen
    'c.windrain.b': "Şimşek mi görüyorsun ya da gök gürültüsü mü duyuyorsun? Dışarıda çalışmayı bırak, özellikle yüksekte: çatıda, iskelede, vinçte ya da metalin yakınında. Bir binaya, bir arabaya ya da bir minibüse gir ve gök gürültülü fırtına bitene kadar bekle. Fırtınada gevşek şeyler uçup gidebilir: levhaları, aletleri ve malzemeleri kaldır ya da iyice sabitle. Rüzgâr çok kuvvetli olunca vinçler ve yükseltici platformlar durur. İşin ne zaman yeniden başlayacağına amirin karar verir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.windrain.p': "Gök gürültülü fırtına geliyor. Nereye sığınabiliriz?", // nieuw, nalezen
    'c.windrain.s': "Bir iskelede çalışıyorsun. Uzaktan gök gürültüsü duyuyorsun. Bir iş arkadaşın diyor ki: “Daha çok uzakta.” Ne yaparsın?", // nieuw, nalezen
    'c.windrain.o1': "Aşağı iner, içeride sığınırsın.", // nieuw, nalezen
    'c.windrain.o2': "Yağmur başlayana kadar çalışmaya devam edersin.", // nieuw, nalezen
    'c.windrain.o3': "Metal iskeleye tutunursun.", // nieuw, nalezen
    'c.windrain.w': "Yıldırım yağmurdan önce düşebilir ve yüksek, metal bir yer en tehlikeli yerdir. Bir binanın ya da bir aracın içinde güvendesin.", // nieuw, nalezen
    'c.weatheralert': "Hava uyarısı: yola çıkmadan önce kontrol et", // nieuw, nalezen
    'c.weatheralert.b': "Tehlikeli hava geldiğinde meteoroloji servisi renklerle uyarı verir: sarı, turuncu ya da kırmızı. Turuncu ya da kırmızı kodda yollar tehlikeli olabilir, iş daha geç başlayabilir ya da durabilir. Akşam ve sabah hava durumu uygulamasına ya da haberlere bak. İşe güvenli bir şekilde gidemiyor musun? Vardiyan başlamadan önce amirini ara. Şirketinin kötü havada ne yaptığını zamanında sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.weatheralert.p': "Turuncu kod var. Yarın ne yapıyoruz?", // nieuw, nalezen
    'c.weatheralert.s': "Akşam haberlerde şöyle deniyor: “Yarın sabah kaygan yollar için turuncu kod.” İşe bisikletle gidiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.weatheralert.o1': "Yarın ne yapacağını bu akşam amirine sorarsın.", // nieuw, nalezen
    'c.weatheralert.o2': "Yarın her zamanki saatte çıkar, bakarsın.", // nieuw, nalezen
    'c.weatheralert.o3': "Kimseye söylemeden evde kalırsın.", // nieuw, nalezen
    'c.weatheralert.w': "Amirin, şirketin kötü havada ne yaptığını bilir. Zamanında sorarsan yolculuğunu planlayabilir ya da daha geç başlayabilirsin.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'u.future': "Birazdan ve yarın", // nieuw, nalezen
    'l.goingto': "Ne yapacaksın?", // nieuw, nalezen
    'w.gaan': "gitmek; başka bir fiille: -ecek, -acak (“ik ga werken”: çalışacağım)", // nieuw, nalezen
    'w.zometeen': "birazdan, az sonra", // nieuw, nalezen
    'w.vanmiddag': "bugün öğleden sonra", // nieuw, nalezen
    'w.vanavond': "bu akşam", // nieuw, nalezen
    'w.aanvullen': "doldurmak, tamamlamak (kullanılanı yeniden doldurmak)", // nieuw, nalezen
    'w.klaarzetten': "hazır koymak, hazırlamak (sonraki iş için)", // nieuw, nalezen
    's.goingto.1': "Birazdan rafları dolduracağım.", // nieuw, nalezen
    's.goingto.2': "Bugün öğleden sonra paletleri hazırlayacağız.", // nieuw, nalezen
    's.goingto.3': "Bu akşam ne yapacaksın?", // nieuw, nalezen
    'l.nextweek': "Yarın ve gelecek hafta", // nieuw, nalezen
    'w.morgenvroeg': "yarın sabah (erkenden)", // nieuw, nalezen
    'w.binnenkort': "yakında", // nieuw, nalezen
    'w.volgendemaand': "gelecek ay", // nieuw, nalezen
    'w.vanplan': "niyetinde olmak, planlamak (“ik ben van plan om ...”: ... planlıyorum)", // nieuw, nalezen
    'w.inplannen': "plana koymak (birini çalışma planına yazmak)", // nieuw, nalezen
    'w.verzetten': "değiştirmek (bir randevuyu başka bir zamana almak)", // nieuw, nalezen
    's.nextweek.1': "Yarın sabah saat altıda başlıyorum.", // nieuw, nalezen
    's.nextweek.2': "Bir kursa gitmeyi planlıyorum.", // nieuw, nalezen
    's.nextweek.3': "Randevumu başka bir zamana alabilir miyim?", // nieuw, nalezen
    'l.compare': "Daha ağır, daha uzun, aynı büyüklükte", // nieuw, nalezen
    'w.groter': "daha büyük (groot kelimesinden: büyük)", // nieuw, nalezen
    'w.kleiner': "daha küçük (klein kelimesinden: küçük)", // nieuw, nalezen
    'w.zwaarder': "daha ağır (zwaar kelimesinden: ağır)", // nieuw, nalezen
    'w.langer': "daha uzun (lang kelimesinden: uzun)", // nieuw, nalezen
    'w.sneller': "daha hızlı (snel kelimesinden: hızlı)", // nieuw, nalezen
    'w.netzo': "tam ... kadar (“net zo groot als”: tam ... kadar büyük)", // nieuw, nalezen
    's.compare.1': "Bu koli şundan daha ağır.", // nieuw, nalezen
    's.compare.2': "Daha uzun bir merdivene ihtiyacım var.", // nieuw, nalezen
    's.compare.3': "Bu araba tam şunun kadar büyük.", // nieuw, nalezen
    'l.prefer': "Tercihen ve en çok", // nieuw, nalezen
    'w.liever': "tercihen, daha çok (“ik werk liever ...”: ... çalışmayı tercih ederim)", // nieuw, nalezen
    'w.hetliefst': "en çok (“ik werk het liefst ...”: en çok ... çalışmayı severim)", // nieuw, nalezen
    'w.voorkeur': "tercih (daha çok sevdiğin)", // nieuw, nalezen
    'w.hetzelfde': "aynı (“het is mij hetzelfde”: benim için fark etmez)", // nieuw, nalezen
    'w.minder': "daha az", // nieuw, nalezen
    'w.weekenddienst': "hafta sonu vardiyası", // nieuw, nalezen
    's.prefer.1': "Sabahları çalışmayı tercih ederim.", // nieuw, nalezen
    's.prefer.2': "Bir tercihim yok. Benim için fark etmez.", // nieuw, nalezen
    's.prefer.3': "Tercihen daha az hafta sonu vardiyası istiyorum.", // nieuw, nalezen
    'c.goingto.q': "Şimdi ne yapacaksın?", // nieuw, nalezen
    'c.goingto.a': "Önce mola vereceğim. Sonra rafları dolduracağım.", // nieuw, nalezen
    'c.nextweek.q': "Gelecek hafta da çalışıyor musun?", // nieuw, nalezen
    'c.nextweek.a': "Evet. Pazartesi ve salı için plana yazıldım.", // nieuw, nalezen
    'c.compare.q': "Hangi merdiveni alayım?", // nieuw, nalezen
    'c.compare.a': "Büyüğünü. O, küçüğünden daha uzun.", // nieuw, nalezen
    'c.prefer.q': "Sabah vardiyasını mı istiyorsun, akşam vardiyasını mı?", // nieuw, nalezen
    'c.prefer.a': "Mümkünse sabah vardiyasını. O zaman eve zamanında varırım.", // nieuw, nalezen
    'c.goingto': "Nereye gittiğini söyle", // nieuw, nalezen
    'c.goingto.b': "Yerinden ayrılıyor musun, mesela malzeme almak, mola vermek ya da tuvalete gitmek için? Bir iş arkadaşına ya da amirine kısa bir cümleyle söyle: “Ik ga even naar het magazijn.” O zaman nerede olduğunu bilirler ve kimse seni aramak zorunda kalmaz. Daha uzun mu sürecek? Ne zaman döneceğini söyle. Acil bir durumda ekip, içeride hâlâ kimin olduğunu bilmelidir. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.goingto.p': "Depoya bir uğruyorum.", // nieuw, nalezen
    'c.goingto.s': "Depodan yeni kolilere ihtiyacın var. İş arkadaşın telefonla meşgul. Ne yaparsın?", // nieuw, nalezen
    'c.goingto.o1': "İşaret eder, sonra söylersin.", // nieuw, nalezen
    'c.goingto.o2': "Gidiverirsin: nasılsa çabuk dönersin.", // nieuw, nalezen
    'c.goingto.o3': "Telefon görüşmesi bitene kadar beklersin.", // nieuw, nalezen
    'c.goingto.w': "Ekibin nerede olduğunu bildiğinde kimse seni aramak zorunda kalmaz ve acil bir durumda kimin nerede olduğunu bilirler.", // nieuw, nalezen
    'c.nextweek': "Çalışma planı: kontrol et ve zamanında söyle", // nieuw, nalezen
    'c.nextweek.b': "Birçok şirket çalışma planını (planlamayı) bir hafta ya da daha önceden yapar. Çıkar çıkmaz ona bak, mesela uygulamada ya da panoda, ve vardiyalarını telefonuna yaz. Bir randevun olduğunu şimdiden biliyor musun, mesela belediyede ya da doktorda? Öğrenir öğrenmez amirine ya da planlamacıya söyle, bir gün önce değil. Ne kadar erken söylersen, yerine başka birini bulmak o kadar kolay olur. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.nextweek.p': "Gelecek hafta cuma günü bir randevum var.", // nieuw, nalezen
    'c.nextweek.s': "Üç hafta sonra, vardiyan sırasında belediyede bir randevun var. Ne yaparsın?", // nieuw, nalezen
    'c.nextweek.o1': "Planlamacıya şimdi söylersin.", // nieuw, nalezen
    'c.nextweek.o2': "Çalışma planı çıkana kadar beklersin.", // nieuw, nalezen
    'c.nextweek.o3': "O gün hastalık bildirirsin.", // nieuw, nalezen
    'c.nextweek.w': "Planlamacı ne kadar erken bilirse, planı değiştirmek ya da başka birini bulmak o kadar kolay olur.", // nieuw, nalezen
    'c.compare': "Çok kısa ya da çok ağır mı? Eldekiyle idare etme", // nieuw, nalezen
    'c.compare.b': "Doğru alet işi daha güvenli yapar: yeterince uzun bir merdiven, yeterince büyük bir araba, bir kişinin kaldırabileceği bir koli. Bir şey çok mu kısa, çok mu küçük ya da çok mu ağır? Eldekiyle idare etme. Bunu söyle ve daha uzun, daha büyük ya da daha hafif bir tane iste, ya da yardım iste. “Het gaat zo ook wel” diye diye kazalar olur. Daha iyi bir alet yok mu? Amirine söyle. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.compare.p': "Bu merdiven çok kısa. Daha uzunu var mı?", // nieuw, nalezen
    'c.compare.s': "En üst rafa ulaşman gerekiyor. Buradaki merdiven çok kısa ve daha uzunu diğer salonda. Ne yaparsın?", // nieuw, nalezen
    'c.compare.o1': "Daha uzun merdiveni getirirsin.", // nieuw, nalezen
    'c.compare.o2': "En üst basamağa çıkarsın.", // nieuw, nalezen
    'c.compare.o3': "Raflara tırmanırsın.", // nieuw, nalezen
    'c.compare.w': "Çok kısa bir merdivende uzanırsın ve dengeni kaybedersin. Diğer salona yürümek birkaç dakika sürer; bir düşüş ise aylarını alabilir.", // nieuw, nalezen
    'c.prefer': "Neyi tercih ettiğini söyleyebilirsin", // nieuw, nalezen
    'c.prefer.b': "Planlamacı ya da amirin neyi tercih ettiğini soruyor mu: sabah mı akşam mı, hangi iş, hangi günler? Söyle, kibarca ve kısa bir sebeple: “Ik werk liever vroeg, want ik haal mijn kinderen op.” Burada insanlar senin söylemeni bekler: kimse tahmin edemez. Her zaman mümkün olmaz, ama sormak normaldir ve kabalık değildir. Gerçekten fark etmiyor mu? Bunu da söyle: “Het is mij hetzelfde.”", // nieuw, nalezen
    'c.prefer.p': "Mümkünse erken çalışmayı tercih ederim.", // nieuw, nalezen
    'c.prefer.s': "Planlamacı soruyor: “Wil je vroege of late diensten?” Erken çalışmayı tercih ediyorsun, ama zorluk çıkarmak istemiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.prefer.o1': "Neyi tercih ettiğini ve nedenini kibarca söylersin.", // nieuw, nalezen
    'c.prefer.o2': "“Alles is goed” der, sonra şikâyet edersin.", // nieuw, nalezen
    'c.prefer.o3': "Hiçbir şey söylemez, sabah vardiyalarını umarsın.", // nieuw, nalezen
    'c.prefer.w': "Planlamacı bilmek istediği için sorar. Söylediğinde bunu dikkate alabilir, sen de hayatını planlayabilirsin.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'u.field': "Tarlada", // nieuw, nalezen
    'l.fruitpick': "Meyve toplamak", // nieuw, nalezen
    'w.aardbei': "çilek", // nieuw, nalezen
    'w.appel': "elma", // nieuw, nalezen
    'w.boomgaard': "meyve bahçesi (meyve ağaçları olan bir arazi)", // nieuw, nalezen
    'w.plukken': "toplamak (meyveyi, elle)", // nieuw, nalezen
    'w.kist': "kasa (meyve için tahta ya da plastik bir kutu)", // nieuw, nalezen
    'w.rot': "çürük (bozuk, yenmez)", // nieuw, nalezen
    's.fruitpick.1': "Sadece kırmızı çilekleri topla.", // nieuw, nalezen
    's.fruitpick.2': "Bu elma çürük. Kasaya girmez.", // nieuw, nalezen
    's.fruitpick.3': "Kasam dolu. Onu nereye koyayım?", // nieuw, nalezen
    'l.vegetables': "Tarladan sebzeler", // nieuw, nalezen
    'w.asperge': "kuşkonmaz (toprakta yetişen beyaz ya da yeşil bir sebze)", // nieuw, nalezen
    'w.steken': "kesip çıkarmak (kuşkonmazı, uzun bir bıçakla)", // nieuw, nalezen
    'w.prei': "pırasa", // nieuw, nalezen
    'w.kool': "lahana", // nieuw, nalezen
    'w.aardappel': "patates", // nieuw, nalezen
    'w.modder': "çamur", // nieuw, nalezen
    's.vegetables.1': "Kuşkonmazları uzun bir bıçakla kesip çıkarıyorum.", // nieuw, nalezen
    's.vegetables.2': "Lahanayı kesip ayır ve kasaya koy.", // nieuw, nalezen
    's.vegetables.3': "Çizmelerimde çok çamur var.", // nieuw, nalezen
    'l.fieldbody': "Diz çökmek, çömelmek, esnemek", // nieuw, nalezen
    'w.knielen': "diz çökmek", // nieuw, nalezen
    'w.kniebeschermer': "dizlikler", // nieuw, nalezen
    'w.hurken': "çömelmek (ayaklarının üstünde alçakta oturmak)", // nieuw, nalezen
    'w.blaar': "su kabarcığı (sürtünmeden deride çıkan bir kabarcık)", // nieuw, nalezen
    'w.uitrekken': "esnetmek, germek (sırtını, kollarını)", // nieuw, nalezen
    'w.afwisselen': "sırayla yapmak, değiştirmek (bir işten başka bir işe geçmek)", // nieuw, nalezen
    's.fieldbody.1': "Dizliklerimin üstünde diz çöküyorum.", // nieuw, nalezen
    's.fieldbody.2': "Elimde bir su kabarcığı var.", // nieuw, nalezen
    's.fieldbody.3': "Sırtımı biraz esnetiyorum. Sırtım tutuldu.", // nieuw, nalezen
    'l.season': "Sezon", // nieuw, nalezen
    'w.seizoen': "sezon (tarlada çok iş olan haftalar)", // nieuw, nalezen
    'w.seizoenswerker': "mevsimlik işçi (sadece yoğun haftalarda çalışır)", // nieuw, nalezen
    'w.stukloon': "parça başı ücret (kasa, kilo ya da sıra başına ödeme)", // nieuw, nalezen
    'w.bijhouden': "not tutmak, takip etmek (her gün yazmak)", // nieuw, nalezen
    'w.ploegbaas': "ekip başı (tarlada bir grup toplayıcıyı yönetir)", // nieuw, nalezen
    'w.rustdag': "dinlenme günü (haftada işin olmadığı gün)", // nieuw, nalezen
    's.season.1': "Sezon sekiz hafta sürer.", // nieuw, nalezen
    's.season.2': "Parça başı ücret mi alıyorum, saatlik ücret mi?", // nieuw, nalezen
    's.season.3': "Her gün kaç kasa topladığımı not ediyorum.", // nieuw, nalezen
    'c.fruitpick.q': "Elmaları nasıl toplayayım?", // nieuw, nalezen
    'c.fruitpick.a': "Elmayı yavaşça çevirerek daldan kopar. Çekme.", // nieuw, nalezen
    'c.vegetables.q': "Ne kadar kuşkonmaz kestin?", // nieuw, nalezen
    'c.vegetables.a': "İki kasa. Yavaş gidiyor, toprak sert.", // nieuw, nalezen
    'c.fieldbody.q': "Sırayla yapalım mı? Sen kasaları taşı, ben toplayayım.", // nieuw, nalezen
    'c.fieldbody.a': "Evet, iyi olur. Diz çökmekten dizlerim ağrıyor.", // nieuw, nalezen
    'c.season.q': "Yarın tarlaya nasıl giderim?", // nieuw, nalezen
    'c.season.a': "Minibüs seni saat altıda kaldığın yerden alır.", // nieuw, nalezen
    'c.fruitpick': "Sana gösterildiği gibi topla", // nieuw, nalezen
    'c.fruitpick.b': "Her çiftliğin kendi toplama şekli vardır: sadece olgun meyve, saplı ya da sapsız, kasaya yavaşça. Deneyimli bir iş arkadaşının nasıl yaptığına bak ve emin olmadığında sor. Çürük ya da zarar görmüş meyve çoğu zaman ayrı bir kasaya gider. Ezilmiş ya da yere düşmüş meyve satılamaz. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.fruitpick.p': "Sap üstünde kalmalı mı?", // nieuw, nalezen
    'c.fruitpick.s': "Bugün çilek toplamada ilk günün. Açık renkli olanları da toplaman gerekip gerekmediğini bilmiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.fruitpick.o1': "Hangilerini toplayacağını amirine sorarsın.", // nieuw, nalezen
    'c.fruitpick.o2': "Daha hızlı olmak için hepsini toplarsın.", // nieuw, nalezen
    'c.fruitpick.o3': "O sırayı atlar, bir şey söylemezsin.", // nieuw, nalezen
    'c.fruitpick.w': "Her çiftlik farklı bir şey ister. Sormak bir an sürer; yanlış meyve toplamak ise çiftliğe para, sana da zaman kaybettirir.", // nieuw, nalezen
    'c.vegetables': "Keskin bir bıçağın kendi yeri vardır", // nieuw, nalezen
    'c.vegetables.b': "Tarlada çoğu zaman keskin bir bıçakla çalışırsın: lahana, marul ya da kuşkonmaz için. Her zaman vücudundan ve diğer elinden uzağa doğru kes. Bıçağı ucu aşağıda ya da kılıfında taşı. Durduğunda onu kılıfına ya da amirinin gösterdiği yere koy, asla yere ya da cebine koyma. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.vegetables.p': "Molada bıçağı nereye bırakayım?", // nieuw, nalezen
    'c.vegetables.s': "Lahana kesiyorsun. Dolu bir kasayı kaldırmak için iki elin de lazım. Bıçağını nereye koyarsın?", // nieuw, nalezen
    'c.vegetables.o1': "Kılıfına ya da kendi yerine koyarsın.", // nieuw, nalezen
    'c.vegetables.o2': "Yakında olsun diye cebine koyarsın.", // nieuw, nalezen
    'c.vegetables.o3': "Kasanın yanına, yere koyarsın.", // nieuw, nalezen
    'c.vegetables.w': "Cebindeki ya da yerdeki bir bıçak seni ya da bir iş arkadaşını kesebilir. Kendi yerinde güvenlidir ve onu yine bulursun.", // nieuw, nalezen
    'c.fieldbody': "Duruşunu sık sık değiştir", // nieuw, nalezen
    'c.fieldbody.b': "Tarlada çalışmak sırtını ve dizlerini zorlar: saatlerce eğilir, diz çöker ve çömelirsin. Duruşunu sık sık değiştir: dizliklerle diz çök, sonra çömel, sonra bir an ayağa kalk. Kısa molalarda sırtını esnet. Ağrı geçmiyor mu? Amirine söyle: belki bir süre başka bir iş yapabilirsin. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.fieldbody.p': "Sırtım ağrıyor. Bir süre başka bir şey yapabilir miyim?", // nieuw, nalezen
    'c.fieldbody.s': "Bütün sabah çileklerin arasında diz çöktün. Sırtın ve dizlerin çok ağrıyor. Ne yaparsın?", // nieuw, nalezen
    'c.fieldbody.o1': "Amirine söyler, başka bir iş istersin.", // nieuw, nalezen
    'c.fieldbody.o2': "Devam eder, bir şey söylemezsin.", // nieuw, nalezen
    'c.fieldbody.o3': "Kimseye söylemeden eve gidersin.", // nieuw, nalezen
    'c.fieldbody.w': "Görmezden geldiğin ağrı kötüleşebilir ve o zaman hiç çalışamazsın. Kısa bir iş değişikliği çoğu zaman yardım eder ve amirin bunu ancak sen söylersen ayarlayabilir.", // nieuw, nalezen
    'c.season': "Parça başı ücret: kendi sayını tut", // nieuw, nalezen
    'c.season.b': "Sezonda birçok çiftlik kasa, kilo ya da sıra başına öder: parça başı ücret (stukloon). Parça başı ücrette bile çalıştığın her saat için en az asgari ücreti kazanmalısın. Her gün ne zaman başladığını, ne zaman bitirdiğini ve kaç kasa doldurduğunu yaz. Listeni maaş bordronla karşılaştır. İşveren konaklamanı ya da ulaşımını da ayarlıyor mu? Bunun sana kaça mal olduğunu sor. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen
    'c.season.p': "Numaramda kaç kasa var?", // nieuw, nalezen
    'c.season.s': "Sana kasa başına ödeme yapılıyor. Maaş bordronda, kendi yazdığından daha az kasa var. Ne yaparsın?", // nieuw, nalezen
    'c.season.o1': "Listeni gösterir, kontrol edilmesini istersin.", // nieuw, nalezen
    'c.season.o2': "Bir şey söylemezsin: çiftlik doğru sayar.", // nieuw, nalezen
    'c.season.o3': "Yazmayı bırakırsın: hiçbir işe yaramaz.", // nieuw, nalezen
    'c.season.w': "Kendi listen ne yaptığını gösterir. Hatalar olur ve listenle bunların düzeltilmesini isteyebilirsin. Düzeltilmezse yardım iste.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'u.truck': "Kamyonda", // nieuw, nalezen
    'l.truckload': "Yükü sabitlemek", // nieuw, nalezen
    'w.oplegger': "dorse (büyük bir tırın arkadaki uzun kısmı)", // nieuw, nalezen
    'w.lading': "yük (kamyonun içindeki her şey)", // nieuw, nalezen
    'w.laadklep': "yük asansörü (arkada inip çıkan platform)", // nieuw, nalezen
    'w.spanband': "spanzet (yükü tutmak için sağlam bir kayış)", // nieuw, nalezen
    'w.verschuiven': "kaymak (yerinden oynamak)", // nieuw, nalezen
    'w.antislipmat': "kaydırmaz mat (yük kaymasın diye lastik bir mat)", // nieuw, nalezen
    's.truckload.1': "Yükü spanzetlerle sabitliyorum.", // nieuw, nalezen
    's.truckload.2': "Yük kaydı. Kısa bir süre duruyorum.", // nieuw, nalezen
    's.truckload.3': "Yük asansörü yukarı çıkmıyor.", // nieuw, nalezen
    'c.truckload.q': "Yola çıkabilir misin?", // nieuw, nalezen
    'c.truckload.a': "Henüz değil. Önce spanzetleri kontrol ediyorum.", // nieuw, nalezen
    'l.drivetimes': "Sürüş ve dinlenme süreleri", // nieuw, nalezen
    'w.rijtijd': "sürüş süresi (araç sürebileceğin saatler)", // nieuw, nalezen
    'w.tachograaf': "takograf (sürüşünü ve dinlenmeni kaydeden cihaz)", // nieuw, nalezen
    'w.chauffeurskaart': "sürücü kartı (takograf için kendi kartın)", // nieuw, nalezen
    'w.rustplaats': "dinlenme tesisi (otoyol kenarında durup dinlenecek bir yer)", // nieuw, nalezen
    'w.overnachten': "geceyi geçirmek (evde değil, başka bir yerde uyumak)", // nieuw, nalezen
    'w.rit': "sefer (A’dan B’ye bir sürüş)", // nieuw, nalezen
    's.drivetimes.1': "Bir saat daha sürüş sürem var.", // nieuw, nalezen
    's.drivetimes.2': "Dört buçuk saat sürdükten sonra mola veriyorum.", // nieuw, nalezen
    's.drivetimes.3': "Sürücü kartımı takografa takıyorum.", // nieuw, nalezen
    'c.drivetimes.q': "Bu seferi de yapabilir misin?", // nieuw, nalezen
    'c.drivetimes.a': "Hayır, sürüş sürem neredeyse doldu. Şimdi dinlenmem lazım.", // nieuw, nalezen
    'l.timeslot': "Dağıtım merkezinde", // nieuw, nalezen
    'w.tijdslot': "randevu saati (varman beklenen saat)", // nieuw, nalezen
    'w.wachttijd': "bekleme süresi", // nieuw, nalezen
    'w.afleveradres': "teslimat adresi", // nieuw, nalezen
    'w.portier': "kapı görevlisi (kapıda seni içeri alan kişi)", // nieuw, nalezen
    'w.dockdeur': "rampa kapısı (bir kamyonun yüklendiği ya da boşaltıldığı büyük kapı)", // nieuw, nalezen
    'w.palletruil': "palet değişimi (dolu paletler yerine boş paletleri geri verirsin)", // nieuw, nalezen
    's.timeslot.1': "Randevu saatim saat onda.", // nieuw, nalezen
    's.timeslot.2': "Hangi rampa kapısında boşaltmam gerekiyor?", // nieuw, nalezen
    's.timeslot.3': "İki palet eksik. Bunu taşıma senedine yazıyorum.", // nieuw, nalezen
    'c.timeslot.q': "Geç kaldınız. Randevu saatiniz saat sekizdi.", // nieuw, nalezen
    'c.timeslot.a': "Özür dilerim, trafiğe takıldım. Hâlâ boşaltabilir miyim?", // nieuw, nalezen
    'l.breakdown': "Yolda arıza", // nieuw, nalezen
    'w.pech': "arıza (“ik heb pech”: aracım bozuldu, çalışmıyor)", // nieuw, nalezen
    'w.alarmlichten': "dörtlüler (bütün sinyaller aynı anda yanıp söner)", // nieuw, nalezen
    'w.vluchtstrook': "emniyet şeridi (otoyolun kenarındaki şerit)", // nieuw, nalezen
    'w.vangrail': "bariyer (yol boyunca uzanan metal korkuluk)", // nieuw, nalezen
    'w.gevarendriehoek': "üçgen reflektör (aracın arkasına koyduğun kırmızı bir üçgen)", // nieuw, nalezen
    'w.takelwagen': "çekici (bozulan bir aracı götürür)", // nieuw, nalezen
    's.breakdown.1': "Otoyolda aracım arızalandı.", // nieuw, nalezen
    's.breakdown.2': "Dörtlüleri yakıyorum ve yeleğimi giyiyorum.", // nieuw, nalezen
    's.breakdown.3': "Bariyerin arkasında çekiciyi bekliyorum.", // nieuw, nalezen
    'c.breakdown.q': "Tam olarak neredesin?", // nieuw, nalezen
    'c.breakdown.a': "Emniyet şeridinde, çıkıştan hemen sonra. Dörtlüler yanıyor.", // nieuw, nalezen
    'c.truckload': "Yola çıkmadan önce yükü kontrol et", // nieuw, nalezen
    'c.truckload.b': "Kayan bir yük kamyonu devirebilir ya da kapılar açılınca dışarı düşebilir. Yola çıkmadan önce yükün sabitlendiğini kontrol et: spanzetlerle, kaydırmaz matlarla ya da dorsenin duvarlarına dayayarak. İlk kilometrelerden sonra ve bir şey yüklenen ya da boşaltılan her duraktan sonra tekrar kontrol et. Sağlam olduğundan emin değil misin? Yolda değil, yola çıkmadan önce sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.truckload.p': "Yük iyi sabitlendi mi?", // nieuw, nalezen
    'c.truckload.s': "Depo dorseni yükledi. Arkadaki paletlerin spanzetle bağlanmadığını görüyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.truckload.o1': "Önce onları bağlar, sonra yola çıkarsın.", // nieuw, nalezen
    'c.truckload.o2': "Yola çıkarsın: yükü depo yükledi.", // nieuw, nalezen
    'c.truckload.o3': "Yavaş sürersin, bir şey olmaz.", // nieuw, nalezen
    'c.truckload.w': "Yoldan önce yükü son gören sensin. Birkaç dakika spanzet bağlamak, yola dökülen bir yükten daha az iştir.", // nieuw, nalezen
    'c.drivetimes': "Sürüş süren bir kuraldır, bir istek değil", // nieuw, nalezen
    'c.drivetimes.b': "3,5 tonun üstündeki kamyonlar için Avrupa kuralları ne kadar sürebileceğini belirler. Dört buçuk saat sürdükten sonra en az 45 dakika mola verirsin. Takograf, sürücü kartınla birlikte sürüşünü ve dinlenmeni kaydeder. Şirket, seferlerini bu kurallara uyabileceğin şekilde planlamalıdır. Takografı asla kimsenin değiştirmesine izin verme ve asla başkasının kartıyla sürme. Genel bilgi. Kendi durumun için sendikaya, Juridisch Loket’e veya FairWork’e sor.", // nieuw, nalezen
    'c.drivetimes.p': "Şimdi önce mola vermem lazım.", // nieuw, nalezen
    'c.drivetimes.s': "Planlamacı arıyor: “Bir saat daha sür, sonra varmış olursun.” Dört buçuk saattir sürüyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.drivetimes.o1': "Önce molanı verir, sonra devam edersin.", // nieuw, nalezen
    'c.drivetimes.o2': "Devam edersin: sadece bir saat.", // nieuw, nalezen
    'c.drivetimes.o3': "Kartını çıkarır ve devam edersin.", // nieuw, nalezen
    'c.drivetimes.w': "Yorgun sürücüler kazaya yol açar. Mola kuraldır ve şirket seferini mola verebileceğin şekilde planlamalıdır.", // nieuw, nalezen
    'c.timeslot': "İmzalamadan önce taşıma senedine yaz", // nieuw, nalezen
    'c.timeslot.b': "Dağıtım merkezinde getirdiklerini kontrol ederler. Bir şey eksik ya da hasarlı mı? Kimse imzalamadan önce bunu taşıma senedine (vrachtbrief) yaz ve teslim alan kişiden de imzalamasını iste. Şirketin izin veriyorsa bir fotoğraf çek. Not olmadan, bir şeyin yanlış olduğunu sonradan göstermek zordur. Randevu saatine geç mi kalıyorsun? Öğrenir öğrenmez planlamacını ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.timeslot.p': "Hasarı taşıma senedine yazıyorum.", // nieuw, nalezen
    'c.timeslot.s': "Boşaltmada bir palet kırık. Teslim alan kişi diyor ki: “Sen imzala, sonra hallederiz.” Ne yaparsın?", // nieuw, nalezen
    'c.timeslot.o1': "Taşıma senedine yazar, sonra imzalarsın.", // nieuw, nalezen
    'c.timeslot.o2': "İmzalarsın: onlar halleder.", // nieuw, nalezen
    'c.timeslot.o3': "Hiçbir şey söylemeden paleti geri alırsın.", // nieuw, nalezen
    'c.timeslot.w': "Taşıma senedindeki bir not, teslimatta neyin yanlış olduğunu gösterir. Not olmadan bunu sonradan göstermek zordur.", // nieuw, nalezen
    'c.breakdown': "Arıza: bariyerin arkasına geç", // nieuw, nalezen
    'c.breakdown.b': "Aracın arızalanırsa emniyet şeridine ya da bir dinlenme tesisine gitmeye çalış. Dörtlüleri yak ve araçtan inmeden önce reflektörlü yeleğini giy. Trafikten uzak taraftan in ve kamyonun içinde ya da yanında değil, bariyerin arkasında bekle. Üçgen reflektörü sadece güvenle koyabiliyorsan koy. Sonra planlamacını ya da yol yardım servisini ara. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.breakdown.p': "Aracım arızalandı. Emniyet şeridindeyim.", // nieuw, nalezen
    'c.breakdown.s': "Kamyonun otoyolda duruyor. Emniyet şeridindesin. Ne yaparsın?", // nieuw, nalezen
    'c.breakdown.o1': "Dörtlüleri yakar, yeleği giyer, bariyerin arkasında beklersin.", // nieuw, nalezen
    'c.breakdown.o2': "Kabinde kalır ve beklersin.", // nieuw, nalezen
    'c.breakdown.o3': "Kamyonun yanında durur ve telefon edersin.", // nieuw, nalezen
    'c.breakdown.w': "Bir otomobil emniyet şeridindeki bir araca çarpabilir. Bariyerin arkasında onun yolundan uzaktasın.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'u.parent': "Ebeveyn ve iş", // nieuw, nalezen
    'l.callschool': "Çocuğun hasta: okula haber ver", // nieuw, nalezen
    'w.juf': "öğretmen (kadın, ilkokulda)", // nieuw, nalezen
    'w.meester': "öğretmen (erkek, ilkokulda)", // nieuw, nalezen
    'w.thuisblijven': "evde kalmak", // nieuw, nalezen
    'w.besmettelijk': "bulaşıcı (başkalarına geçebilir)", // nieuw, nalezen
    'w.luizen': "bit (saçta yaşayan çok küçük böcekler)", // nieuw, nalezen
    'w.beterschap': "geçmiş olsun (hasta birine söylenir)", // nieuw, nalezen
    's.callschool.1': "Günaydın, ben Sara’nın annesi.", // nieuw, nalezen
    's.callschool.2': "Sara hasta. Bugün evde kalıyor.", // nieuw, nalezen
    's.callschool.3': "Öğretmenine iletir misiniz?", // nieuw, nalezen
    'c.callschool.q': "Nesi var?", // nieuw, nalezen
    'c.callschool.a': "Ateşi var. İyileşince ararım.", // nieuw, nalezen
    'l.schoolapp': "Okuldan mesajlar", // nieuw, nalezen
    'w.schoolapp': "okul uygulaması (okul bununla mesaj gönderir)", // nieuw, nalezen
    'w.nieuwsbrief': "bülten (okuldan haberler)", // nieuw, nalezen
    'w.studiedag': "eğitim günü (çocuklar için okul yok; öğretmenler eğitim alır)", // nieuw, nalezen
    'w.schoolreisje': "okul gezisi", // nieuw, nalezen
    'w.gymspullen': "spor eşyaları (okulda spor için kıyafet ve ayakkabı)", // nieuw, nalezen
    'w.meegeven': "yanına vermek (çocuğuna götürmesi için bir şey vermek)", // nieuw, nalezen
    's.schoolapp.1': "Cuma günü eğitim günü var. O gün okul yok.", // nieuw, nalezen
    's.schoolapp.2': "Salı günü spor eşyalarını çocuğunuzun yanına verin.", // nieuw, nalezen
    's.schoolapp.3': "Bülteni okul uygulamasında okuyorum.", // nieuw, nalezen
    'c.schoolapp.q': "Neden telefonuna bakıyorsun?", // nieuw, nalezen
    'c.schoolapp.a': "Okuldan bir mesaj var. Yarın çocuklar okul gezisine gidiyor.", // nieuw, nalezen
    'l.teachertalk': "Öğretmenle görüşme", // nieuw, nalezen
    'w.oudergesprek': "veli görüşmesi (okulda çocuğun hakkında kısa bir görüşme)", // nieuw, nalezen
    'w.klas': "sınıf (çocuklar ve odaları)", // nieuw, nalezen
    'w.huiswerk': "ödev", // nieuw, nalezen
    'w.rekenen': "hesap yapmak (okulda matematik)", // nieuw, nalezen
    'w.meedoen': "katılmak", // nieuw, nalezen
    'w.ontwikkeling': "gelişim (çocuğunun nasıl büyüdüğü ve öğrendiği)", // nieuw, nalezen
    's.teachertalk.1': "Omar sınıfta nasıl?", // nieuw, nalezen
    's.teachertalk.2': "Görüşmeye tercüman getirebilir miyim?", // nieuw, nalezen
    's.teachertalk.3': "Beşe kadar çalışıyorum. Görüşme ondan sonra olabilir mi?", // nieuw, nalezen
    'c.teachertalk.q': "Başka sorunuz var mı?", // nieuw, nalezen
    'c.teachertalk.a': "Evet. Evde okumaya nasıl yardım edebilirim?", // nieuw, nalezen
    'l.schooltimes': "Okul saatleri ve çalışma planın", // nieuw, nalezen
    'w.schooltijden': "okul saatleri (okulun başladığı ve bittiği saatler)", // nieuw, nalezen
    'w.bso': "okul sonrası bakım (çocuklar okuldan sonra oraya gider)", // nieuw, nalezen
    'w.gastouder': "çocuk bakıcısı (çocuklara kendi evinde bakar)", // nieuw, nalezen
    'w.schoolvakantie': "okul tatili", // nieuw, nalezen
    'w.leerplicht': "zorunlu eğitim (çocuğun okula gitmek zorunda)", // nieuw, nalezen
    'w.directeur': "müdür (okulun)", // nieuw, nalezen
    's.schooltimes.1': "Okuldan sonra kızım okul sonrası bakıma gidiyor.", // nieuw, nalezen
    's.schooltimes.2': "Okul tatilinde izinli olmak istiyorum.", // nieuw, nalezen
    's.schooltimes.3': "Çarşamba günü oğlumu saat on ikide alıyorum.", // nieuw, nalezen
    'c.schooltimes.q': "Gelecek hafta erken başlayabilir misin?", // nieuw, nalezen
    'c.schooltimes.a': "Henüz bilmiyorum. Önce çocuk bakımı ayarlamam lazım.", // nieuw, nalezen
    'c.callschool': "Çocuğun hasta: okul başlamadan önce okula haber ver", // nieuw, nalezen
    'c.callschool.b': "Çocuğun hasta mı? Okul başlamadan önce okula haber ver: ara ya da okul uygulamasından mesaj gönder. Adını, çocuğunun adını, sınıfını ve nesi olduğunu söyle. Bit gibi bulaşıcı bir şey mi? Okula söyle, böylece diğer veliler de dikkat edebilir. Kendin de evde kalmak zorunda mısın? O zaman işini de ara.", // nieuw, nalezen
    'c.callschool.p': "Oğlum hasta. Bugün gelmiyor.", // nieuw, nalezen
    'c.callschool.s': "Kızının ateşi var. Okul sekiz buçukta başlıyor. Ne yaparsın?", // nieuw, nalezen
    'c.callschool.o1': "Sekiz buçuktan önce okula haber verirsin.", // nieuw, nalezen
    'c.callschool.o2': "Hiçbir şey söylemezsin: öğretmen onun gelmediğini görür.", // nieuw, nalezen
    'c.callschool.o3': "Onu yine de okula gönderirsin.", // nieuw, nalezen
    'c.callschool.w': "Bir çocuk haber verilmeden gelmezse okul endişelenir. Kısa bir mesaj yeterlidir ve hasta bir çocuk evde daha çabuk iyileşir.", // nieuw, nalezen
    'c.schoolapp': "Okul uygulamasına her gün bak", // nieuw, nalezen
    'c.schoolapp.b': "Çoğu okul haberlerini bir uygulamayla gönderir: bir eğitim günü, bir gezi, spor günü, imzalanacak bir form. Bildirimleri aç ve iş günlerinde de her gün bak. Bir mesajı anlamadın mı? Öğretmene sor ya da başka bir veliden açıklamasını iste. Bir çeviri uygulaması da yardımcı olabilir.", // nieuw, nalezen
    'c.schoolapp.p': "Bu mesajı anlamıyorum. Açıklayabilir misiniz?", // nieuw, nalezen
    'c.schoolapp.s': "Okul uygulamasında zor bir Hollandacayla yazılmış uzun bir mesaj var. Yarınla ilgili olabilir. Ne yaparsın?", // nieuw, nalezen
    'c.schoolapp.o1': "Öğretmene ya da başka bir veliye ne anlama geldiğini sorarsın.", // nieuw, nalezen
    'c.schoolapp.o2': "Boş verirsin: muhtemelen önemli değildir.", // nieuw, nalezen
    'c.schoolapp.o3': "Çocuğun sana söyleyene kadar beklersin.", // nieuw, nalezen
    'c.schoolapp.w': "Bir mesaj çoğu zaman çocuğunun yarın neye ihtiyacı olduğunu ya da ne zaman okul olmadığını söyler. Sormak bir dakika sürer; kaçırmak sana bir izin gününe mal olabilir.", // nieuw, nalezen
    'c.teachertalk': "Veli görüşmesine git: öğretmen seni de dinlemek ister", // nieuw, nalezen
    'c.teachertalk.b': "Buradaki okullar velilerin katılmasını ister. Yılda birkaç kez öğretmen seni çocuğun hakkında kısa bir görüşmeye çağırır. Hollandacan mükemmel olmasa da git: güvendiğin birini getirebilirsin ya da okula tercüman mümkün mü diye sorabilirsin. Saat iş saatine mi denk geliyor? Başka bir saat iste. Öğretmene evde ne gördüğünü anlat ve nasıl yardım edebileceğini sor.", // nieuw, nalezen
    'c.teachertalk.p': "Görüşmeyi başka bir saatte yapabilir miyiz?", // nieuw, nalezen
    'c.teachertalk.s': "Öğretmen seni salı günü saat üçte çağırıyor. Sen beşe kadar çalışıyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.teachertalk.o1': "Öğretmenden işten sonra bir saat istersin.", // nieuw, nalezen
    'c.teachertalk.o2': "Gitmezsin: iş önce gelir.", // nieuw, nalezen
    'c.teachertalk.o3': "Amirine haber vermeden işten çıkıp gidersin.", // nieuw, nalezen
    'c.teachertalk.w': "Öğretmenlerin çoğu zaman başka saatleri de vardır. Sorarsan hem görüşmeye gidebilir hem de işini koruyabilirsin.", // nieuw, nalezen
    'c.schooltimes': "Tatil: okul tatillerinde planla", // nieuw, nalezen
    'c.schooltimes.b': "Çocuğun beş yaşından itibaren okula gitmek zorundadır. Okul tatilleri dışında bir tatil, okul müdürünün izni olmadan yasaktır ve bu izin nadiren verilir. Bu yüzden iznini okul tatillerinde planla ve işte zamanında iste: birçok iş arkadaşın aynı haftaları ister. Okuldan önce ya da sonra veya bir eğitim gününde bakıma ihtiyacın var mı? Bunu erken ayarla: okul sonrası bakım, bir çocuk bakıcısı ya da aile. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.schooltimes.p': "İznimi okul tatilinde kullanmak istiyorum.", // nieuw, nalezen
    'c.schooltimes.s': "Memleketine biletler okul tatilinden önceki hafta daha ucuz. Bir iş arkadaşın diyor ki: “Çocuğunu okuldan bir hafta erken alıver.” Ne yaparsın?", // nieuw, nalezen
    'c.schooltimes.o1': "Tatil içinde rezervasyon yaparsın ya da önce müdüre sorarsın.", // nieuw, nalezen
    'c.schooltimes.o2': "Bir hafta erken gidersin ve bir şey söylemezsin.", // nieuw, nalezen
    'c.schooltimes.o3': "O hafta çocuğunu hasta diye bildirirsin.", // nieuw, nalezen
    'c.schooltimes.w': "İzin olmadan çocuk okula devamsız sayılır ve okul bunu bildirmek zorundadır. Müdüre zamanında sor ya da yolculuğu okul tatili içinde tut.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'u.feast': "Bayramlar ve inanç", // nieuw, nalezen
    'l.feastdays': "Hollanda’da resmî tatiller", // nieuw, nalezen
    'w.koningsdag': "Kral Günü (27 Nisan, kralın doğum günü)", // nieuw, nalezen
    'w.pasen': "Paskalya", // nieuw, nalezen
    'w.pinksteren': "Pentekost (mayıs ya da haziranda bir Hristiyan bayramı)", // nieuw, nalezen
    'w.hemelvaartsdag': "Göğe Yükseliş Günü (bir Hristiyan bayramı, her zaman perşembe günü)", // nieuw, nalezen
    'w.bevrijdingsdag': "Kurtuluş Günü (5 Mayıs, 1945’te savaşın sonu)", // nieuw, nalezen
    'w.oudennieuw': "yılbaşı gecesi ve yılbaşı günü", // nieuw, nalezen
    's.feastdays.1': "Kral Günü’nde ofis kapalı.", // nieuw, nalezen
    's.feastdays.2': "Paskalya’nın ikinci günü çalışıyor muyum?", // nieuw, nalezen
    's.feastdays.3': "Pentekost’ta mağaza çok kalabalık.", // nieuw, nalezen
    'c.feastdays.q': "Göğe Yükseliş Günü’nde çalışıyor musun?", // nieuw, nalezen
    'c.feastdays.a': "Evet, ama ertesi gün izinliyim.", // nieuw, nalezen
    'l.ownfeast': "Kendi bayramın", // nieuw, nalezen
    'w.ramadan': "Ramazan (İslam’da oruç ayı)", // nieuw, nalezen
    'w.vasten': "oruç tutmak (bir süre yememek ve içmemek)", // nieuw, nalezen
    'w.suikerfeest': "Ramazan Bayramı (Ramazan’ın sonundaki bayram)", // nieuw, nalezen
    'w.offerfeest': "Kurban Bayramı (kurban kesilen bayram)", // nieuw, nalezen
    'w.moskee': "cami", // nieuw, nalezen
    'w.kerk': "kilise", // nieuw, nalezen
    's.ownfeast.1': "Gelecek hafta Ramazan Bayramı. Bir izin günü alabilir miyim?", // nieuw, nalezen
    's.ownfeast.2': "Ramazan’da gündüz yemek yemiyorum.", // nieuw, nalezen
    's.ownfeast.3': "Bizim Noel’imiz Ocak’ın yedisinde.", // nieuw, nalezen
    'c.ownfeast.q': "Neden bizimle yemiyorsun?", // nieuw, nalezen
    'c.ownfeast.a': "Oruçluyum. Bu akşam, güneş batınca yiyeceğim.", // nieuw, nalezen
    'l.faithwork': "İşte inanç", // nieuw, nalezen
    'w.bidden': "dua etmek, namaz kılmak", // nieuw, nalezen
    'w.stilteruimte': "sessiz oda (sessizce dua etmek ya da dinlenmek için bir oda)", // nieuw, nalezen
    'w.hoofddoek': "başörtüsü", // nieuw, nalezen
    'w.halal': "helal (İslam’da yenmesine izin verilen)", // nieuw, nalezen
    'w.varkensvlees': "domuz eti", // nieuw, nalezen
    'w.vegetarisch': "vejetaryen (et ya da balık olmadan)", // nieuw, nalezen
    's.faithwork.1': "Molamda dua edebilir miyim?", // nieuw, nalezen
    's.faithwork.2': "Dua etmek için sakin bir yer var mı?", // nieuw, nalezen
    's.faithwork.3': "Domuz eti yemiyorum. Bu helal mi?", // nieuw, nalezen
    'c.faithwork.q': "Cuma günü saat birde başlayabilir misin?", // nieuw, nalezen
    'c.faithwork.a': "Bir buçukta başlamayı tercih ederim. Önce camiye gidiyorum.", // nieuw, nalezen
    'l.colleagueparty': "İş arkadaşlarıyla kutlamak", // nieuw, nalezen
    'w.jarig': "doğum günü olmak (bugün doğum günün)", // nieuw, nalezen
    'w.taart': "pasta", // nieuw, nalezen
    'w.borrel': "içki buluşması (iş arkadaşlarıyla, işten sonra)", // nieuw, nalezen
    'w.kerstpakket': "Noel paketi (işvereninden bir hediye)", // nieuw, nalezen
    'w.verjaardagskalender': "doğum günü takvimi (herkesin doğum günüyle)", // nieuw, nalezen
    'w.alcoholvrij': "alkolsüz (alkol olmadan)", // nieuw, nalezen
    's.colleagueparty.1': "Yarın doğum günüm. Pasta getiriyorum.", // nieuw, nalezen
    's.colleagueparty.2': "Doğum günün kutlu olsun!", // nieuw, nalezen
    's.colleagueparty.3': "Alkolsüz bir şey de var mı?", // nieuw, nalezen
    'c.colleagueparty.q': "Cuma günü içki buluşmasına geliyor musun?", // nieuw, nalezen
    'c.colleagueparty.a': "Evet, biraz. Alkol içmiyorum.", // nieuw, nalezen
    'c.feastdays': "Resmî tatiller: çalışma planına zamanında bak", // nieuw, nalezen
    'c.feastdays.b': "Resmî tatillerde birçok ofis kapalıdır, ama mağazalar, hastaneler, oteller, restoranlar ve ulaşım çoğu zaman devam eder. Çalışıp çalışmadığını bilmek için çalışma planına zamanında bak. Bir tatilin etrafında izin günü mü istiyorsun? Erken sor: birçok iş arkadaşın aynı günleri ister. Şirketin bir tatilde ne yaptığından emin değil misin? Amirine sor. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.feastdays.p': "Kral Günü’nde çalışmak zorunda mıyım?", // nieuw, nalezen
    'c.feastdays.s': "Çalışma planına göre Paskalya’nın ikinci günü çalışıyorsun. Aileni ziyaret etmeyi planlamıştın. Ne yaparsın?", // nieuw, nalezen
    'c.feastdays.o1': "Hemen amirine günü değiştirip değiştiremeyeceğini sorarsın.", // nieuw, nalezen
    'c.feastdays.o2': "O gün öylece işe gelmezsin.", // nieuw, nalezen
    'c.feastdays.o3': "O gün hasta olduğunu bildirirsin.", // nieuw, nalezen
    'c.feastdays.w': "Bir çalışma planı haftalar önceden yapılır. Erken sorarsan değişiklik çoğu zaman mümkündür.", // nieuw, nalezen
    'c.ownfeast': "Kendi bayramın: izin gününü zamanında iste", // nieuw, nalezen
    'c.ownfeast.b': "Bayram, Ortodoks Noeli ya da inancının başka bir bayramı burada çoğu zaman resmî tatil değildir. Bunun için izin günlerinden birini kullanmak isteyebilirsin. Zamanında ve yazılı olarak iste. İşverenin isteğine uyar, ama buna karşı ciddi bir sebep varsa uymayabilir, örneğin o gün çok fazla iş arkadaşın izinliyse. Ramazan’da molanın başka bir saatte olup olamayacağını sorabilirsin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.ownfeast.p': "Ramazan Bayramı’nda izin günü alabilir miyim?", // nieuw, nalezen
    'c.ownfeast.s': "Bayram üç hafta sonra. O gün izinli olmak istiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.ownfeast.o1': "İzin gününü şimdi, yazılı olarak istersin.", // nieuw, nalezen
    'c.ownfeast.o2': "Bayramdan önceki güne kadar beklersin.", // nieuw, nalezen
    'c.ownfeast.o3': "Sormadan evde kalırsın.", // nieuw, nalezen
    'c.ownfeast.w': "Erken sorarsan işverenin buna göre plan yapabilir ve hayır demek için ciddi bir sebep gerekir.", // nieuw, nalezen
    'c.faithwork': "İşte dua etmek: sor ve birlikte bir çözüm bul", // nieuw, nalezen
    'c.faithwork.b': "Her iş yerinde sessiz oda yoktur, ama çoğu zaman molanda kullanabileceğin bir yer vardır. Amirine sor ve neye ihtiyacın olduğunu söyle: örneğin belli bir saatte kısa bir mola ya da cuma günü vardiya değişimi. İş arkadaşların merak ettikleri için inancın hakkında soru sorabilir. Ne kadar anlatacağına sen karar verirsin. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen
    'c.faithwork.p': "Dua edebileceğim sakin bir yer var mı?", // nieuw, nalezen
    'c.faithwork.s': "İşte molanda dua etmek istiyorsun, ama nerede edeceğini bilmiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.faithwork.o1': "Amirinden sakin bir yer istersin.", // nieuw, nalezen
    'c.faithwork.o2': "Yerde, makinelerin arasında dua edersin.", // nieuw, nalezen
    'c.faithwork.o3': "Kimseye söylemeden işini bırakıp gidersin.", // nieuw, nalezen
    'c.faithwork.w': "Amirin binayı ve güvenlik kurallarını bilir. Birlikte bir yer ve bir zaman bulabilirsiniz.", // nieuw, nalezen
    'c.colleagueparty': "Doğum günün: pastayı sen getirirsin", // nieuw, nalezen
    'c.colleagueparty.b': "Burada birçok iş yerinde doğum gününde iş arkadaşlarına ikram edersin: paylaşmak için pasta, bisküvi ya da başka bir şey getirirsin. İş arkadaşların seni tebrik eder ve çoğu zaman bir doğum günü takvimi vardır. Bir borrel’de, yani işten sonraki içki buluşmasında, alkol içmek zorunda değilsin: genelde su, meşrubat ya da alkolsüz bira vardır. “Hayır, teşekkürler” demek normaldir.", // nieuw, nalezen
    'c.colleagueparty.p': "Hayır, teşekkürler. Alkol içmiyorum.", // nieuw, nalezen
    'c.colleagueparty.s': "Borrel’de bir iş arkadaşın sana bir bira veriyor. Sen alkol içmiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.colleagueparty.o1': "“Hayır, teşekkürler” der ve su istersin.", // nieuw, nalezen
    'c.colleagueparty.o2': "Göze batmamak için içersin.", // nieuw, nalezen
    'c.colleagueparty.o3': "Bir şey söylemeden eve gidersin.", // nieuw, nalezen
    'c.colleagueparty.w': "Burada birçok insan da alkol içmez. Kibar bir hayır yeterlidir; bir sebep söylemen gerekmez.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'u.caseworker': "Belediyedeki danışmanın", // nieuw, nalezen
    'l.citytalk': "Belediyede bir görüşme", // nieuw, nalezen
    'w.klantmanager': "danışman (iş ve ödenek için belediyede görüştüğün kişi)", // nieuw, nalezen
    'w.uitnodiging': "davet mektubu (ne zaman gelmen gerektiğini söyleyen mektup)", // nieuw, nalezen
    'w.wachtkamer': "bekleme odası", // nieuw, nalezen
    'w.meenemen': "yanında getirmek, yanına almak", // nieuw, nalezen
    'w.kopie': "kopya, fotokopi (aynı sayfanın bir tane daha)", // nieuw, nalezen
    'w.afzeggen': "iptal etmek (gelmeyeceğini söylemek)", // nieuw, nalezen
    's.citytalk.1': "Danışmanımdan bir davet mektubu aldım.", // nieuw, nalezen
    's.citytalk.2': "Randevuyu değiştirebilir miyim? O saatte çalışmam gerekiyor.", // nieuw, nalezen
    's.citytalk.3': "Görüşmede bir tercüman olabilir mi?", // nieuw, nalezen
    'c.citytalk.q': "Geçen hafta neden gelmediniz?", // nieuw, nalezen
    'c.citytalk.a': "Hastaydım. Randevuyu o sabah iptal ettim.", // nieuw, nalezen
    'l.langroute': "Uyum sürecin", // nieuw, nalezen
    'w.taalschool': "dil okulu", // nieuw, nalezen
    'w.avondles': "akşam dersi", // nieuw, nalezen
    'w.leerroute': "öğrenme yolu (hangi dersleri aldığın ve hangi seviyeye kadar)", // nieuw, nalezen
    'w.leerbaarheidstoets': "öğrenme testi (hangi öğrenme yolunun sana uygun olduğunu gösterir)", // nieuw, nalezen
    'w.taalniveau': "dil seviyesi (dili ne kadar iyi bildiğin)", // nieuw, nalezen
    'w.plan': "plan (adım adım ne yapacağın)", // nieuw, nalezen
    's.langroute.1': "Akşam dersi de var mı? Gündüz çalışıyorum.", // nieuw, nalezen
    's.langroute.2': "Hangi öğrenme yolu bana uygun?", // nieuw, nalezen
    's.langroute.3': "Dil dersimin yanında çalışabilir miyim?", // nieuw, nalezen
    'c.langroute.q': "Dil okulunda nasıl gidiyor?", // nieuw, nalezen
    'c.langroute.a': "İyi. Konuşmam daha iyi oluyor ama yazmak hâlâ zor.", // nieuw, nalezen
    'l.towork': "Ödenekten işe", // nieuw, nalezen
    'w.bijstand': "sosyal yardım (gelirin çok az olduğunda belediyeden gelen para)", // nieuw, nalezen
    'w.branche': "sektör (işin türü, örneğin bakım ya da inşaat)", // nieuw, nalezen
    'w.jobcoach': "iş koçu (yeni işinde sana yardım eden kişi)", // nieuw, nalezen
    'w.werkervaringsplek': "iş deneyimi yeri (bir şirkette öğrenirsin, genelde ücretsiz çalışırsın)", // nieuw, nalezen
    'w.proefplaatsing': "deneme yerleştirmesi (bir şirkette ne yapabildiğini gösterirsin, genelde ücretsiz çalışırsın)", // nieuw, nalezen
    'w.bijverdienen': "ek para kazanmak (ödeneğinin yanında)", // nieuw, nalezen
    's.towork.1': "Bakım sektöründe çalışmak istiyorum.", // nieuw, nalezen
    's.towork.2': "Deneme yerleştirmesi sırasında ücret alır mıyım?", // nieuw, nalezen
    's.towork.3': "Ne kadar ek para kazanabilirim?", // nieuw, nalezen
    'c.towork.q': "Hangi sektörde iş arıyorsunuz?", // nieuw, nalezen
    'c.towork.a': "Teknik işlerde. Ülkemde elektrikçiydim.", // nieuw, nalezen
    'l.passon': "Değişiklik bildirmek ve itiraz etmek", // nieuw, nalezen
    'w.inkomsten': "gelirler (örneğin işten gelen bütün para)", // nieuw, nalezen
    'w.spaargeld': "birikim (kenara koyduğun para)", // nieuw, nalezen
    'w.partner': "partner (kocan, karın, erkek arkadaşın ya da kız arkadaşın)", // nieuw, nalezen
    'w.samenwonen': "birlikte yaşamak (aynı evde, çift olarak)", // nieuw, nalezen
    'w.termijn': "süre (bunu bu tarihten önce yapman gerekir)", // nieuw, nalezen
    'w.opsturen': "göndermek (postayla ya da internetten)", // nieuw, nalezen
    's.passon.1': "İş buldum. Bunu hemen bildiriyorum.", // nieuw, nalezen
    's.passon.2': "Bu mektuba katılmıyorum.", // nieuw, nalezen
    's.passon.3': "İtiraz için süre ne kadar?", // nieuw, nalezen
    'c.passon.q': "Geçen seferden beri bir şey değişti mi?", // nieuw, nalezen
    'c.passon.a': "Evet. Pazartesiden beri haftada on saat çalışıyorum.", // nieuw, nalezen
    'c.citytalk': "Gelemiyor musun? Randevudan önce ara", // nieuw, nalezen
    'c.citytalk.b': "Belediyedeki danışman (klantmanager) sana ödeneğin, dil derslerin ve iş bulman konusunda yardım eder. Davet mektubunda görüşmenin ne zaman ve nerede olduğu ve yanında ne getirmen gerektiği yazar. Örneğin hasta olduğun ya da çalışman gerektiği için gelemiyor musun? Randevudan önce ara ve başka bir saat iste. Geçerli bir sebep olmadan gelmezsen belediye ödeneğini bir süre için düşürebilir. Mektubu anlamıyor musun? Zamanında yardım iste ya da bir tercüman olup olamayacağını sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.citytalk.p': "Yarın gelemiyorum. Başka bir gün olabilir mi?", // nieuw, nalezen
    'c.citytalk.s': "Yarın sabah belediyede bir görüşmen var. Şimdi çalışman gerekiyor. Ne yaparsın?", // nieuw, nalezen
    'c.citytalk.o1': "Bugün arar ve başka bir saat istersin.", // nieuw, nalezen
    'c.citytalk.o2': "İşe gider ve bu konuda hiçbir şey söylemezsin.", // nieuw, nalezen
    'c.citytalk.o3': "Belediyeden yeni bir mektup beklersin.", // nieuw, nalezen
    'c.citytalk.w': "Zamanında ararsan randevu çoğu zaman değiştirilebilir. Haber vermeden gelmemek sana paraya mal olabilir.", // nieuw, nalezen
    'c.langroute': "Dil planın: derslerle işin nasıl bir arada olacağını sor", // nieuw, nalezen
    'c.langroute.b': "Uyum sürecini (inburgering) yapman mı gerekiyor? O zaman belediye önce seninle bir görüşme yapar ve sen bir öğrenme testi yaparsın. Ondan sonra belediye seninle birlikte bir plan yapar. Planda hangi öğrenme yolunun sana uygun olduğu ve ne yapacağın yazar. Bu yüzden ne istediğini ve senin için neyin zor olduğunu söyle, örneğin gündüz çalıştığını. Plandaki anlaşmalara uy, çünkü yoksa para cezası alabilirsin. Bir şey mi değişiyor? Hemen danışmanına söyle. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.langroute.p': "Dil derslerini işimle birlikte yürütebilir miyim?", // nieuw, nalezen
    'c.langroute.s': "Bir işe başlayabilirsin ama dil derslerin aynı saatte. Ne yaparsın?", // nieuw, nalezen
    'c.langroute.o1': "Danışmanından başka ders saatleri istersin.", // nieuw, nalezen
    'c.langroute.o2': "Derslere gitmeyi bırakır ve hiçbir şey söylemezsin.", // nieuw, nalezen
    'c.langroute.o3': "Kimseye sormadan işe hayır dersin.", // nieuw, nalezen
    'c.langroute.w': "İş ve dersler çoğu zaman bir arada olabilir, örneğin akşam dersleriyle. Öylece bırakırsan para cezası alabilirsin.", // nieuw, nalezen
    'c.towork': "Ödenek alırken iş aramak: ne yapabildiğini ve ne istediğini söyle", // nieuw, nalezen
    'c.towork.b': "Sosyal yardım (bijstand) alıyorsan genelde iş araman ve yapabileceğin işi kabul etmen gerekir. Danışmanın sana bu konuda yardım eder. Bu yüzden daha önce hangi işi yaptığını, neyi iyi yaptığını ve ne öğrenmek istediğini anlat. Bazen bir iş deneyimi yeriyle ya da bir deneme yerleştirmesiyle başlayabilirsin. O zaman genelde ödeneğin devam eder ve ücret almazsın. Ne kadar sürdüğünü, ne öğreneceğini ve sonrasında sözleşme şansın olup olmadığını sor. Anlaşmaları yazılı olarak iste. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.towork.p': "Ondan sonra sözleşme şansım var mı?", // nieuw, nalezen
    'c.towork.s': "Danışmanın sana bir fırında deneme yerleştirmesi teklif ediyor. Ne yaparsın?", // nieuw, nalezen
    'c.towork.o1': "Ne kadar sürdüğünü ve sonrasında iş olup olamayacağını sorarsın.", // nieuw, nalezen
    'c.towork.o2': "Hiçbir şey söylemezsin. Öylece başlar, bekler ve görürsün.", // nieuw, nalezen
    'c.towork.o3': "Ücret olmadığı için hemen hayır dersin.", // nieuw, nalezen
    'c.towork.w': "Deneme yerleştirmesinin amacı bir işe götürmesidir. Kâğıt üzerinde net anlaşmalar olursa neyle karşılaşacağını bilirsin.", // nieuw, nalezen
    'c.passon': "Bir şey mi değişiyor? Hemen bildir", // nieuw, nalezen
    'c.passon.b': "Sosyal yardım alıyorsan değişiklikleri hemen bildirmek zorundasın: iş, gelir, birikim, yeni bir adres ya da yanına taşınan bir partner. Bunu kimse sormasa da yap. Yapmazsan para geri ödemen gerekebilir ve para cezası alabilirsin. Katılmadığın bir karar mı aldın? O zaman yazılı olarak itiraz edebilirsin, genelde 6 hafta içinde. Nasıl yapacağın mektupta yazar. Juridisch Loket sana ücretsiz yardım edebilir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.passon.p': "Bir değişiklik bildirmek istiyorum.", // nieuw, nalezen
    'c.passon.s': "Ödenek alıyorsun. Şimdi haftada on saatlik bir iş buldun. Ne yaparsın?", // nieuw, nalezen
    'c.passon.o1': "Bunu hemen belediyeye bildirirsin.", // nieuw, nalezen
    'c.passon.o2': "Belediye sorana kadar beklersin.", // nieuw, nalezen
    'c.passon.o3': "İlk çalışma ayından sonra bildirirsin.", // nieuw, nalezen
    'c.passon.w': "O zaman belediye doğru tutarı zamanında hesaplayabilir ve sonra geri ödemen gerekmez.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'u.family': "Sen ve ailen", // nieuw, nalezen
    'l.aboutme': "Kendini anlat", // nieuw, nalezen
    'w.wonen': "oturmak, yaşamak (bir yerde)", // nieuw, nalezen
    'w.taal': "dil (konuşulan)", // nieuw, nalezen
    'w.hobby': "hobi (boş zamanında yapmayı sevdiğin şey)", // nieuw, nalezen
    'w.muziek': "müzik", // nieuw, nalezen
    'w.voetballen': "futbol oynamak", // nieuw, nalezen
    'w.leeftijd': "yaş (kaç yaşındasın)", // nieuw, nalezen
    's.aboutme.1': "Utrecht’te oturuyorum.", // nieuw, nalezen
    's.aboutme.2': "İki dil konuşuyorum.", // nieuw, nalezen
    's.aboutme.3': "Hobim müzik.", // nieuw, nalezen
    'c.aboutme.q': "Nerelisin?", // nieuw, nalezen
    'c.aboutme.a': "Faslıyım. Şimdi Breda’da oturuyorum.", // nieuw, nalezen
    'c.aboutme': "Sen de bir soru sor", // nieuw, nalezen
    'c.aboutme.b': "Tanıştığın insanlar sık sık nereli olduğunu ya da ne yapmayı sevdiğini sorar. Bu, sohbete başlamanın dostça bir yoludur. Kısa bir cevap ver, sonra sen de bir şey sor. Böylece birbirinizi tanırsınız.", // nieuw, nalezen
    'c.aboutme.p': "Ya sen? Sen ne yapmayı seversin?", // nieuw, nalezen
    'c.aboutme.s': "Molada biri hobinin ne olduğunu soruyor. Ne yaparsın?", // nieuw, nalezen
    'c.aboutme.o1': "Kısaca anlatır ve aynısını sorarsın.", // nieuw, nalezen
    'c.aboutme.o2': "Sadece “evet” der ve yine telefonuna bakarsın.", // nieuw, nalezen
    'c.aboutme.o3': "Bunun normal bir soru olmadığını söylersin.", // nieuw, nalezen
    'c.aboutme.w': "Soru sormak ilgi gösterir. O zaman sohbet kendiliğinden devam eder.", // nieuw, nalezen
    'l.myfamily': "Ailen", // nieuw, nalezen
    'w.moeder': "anne", // nieuw, nalezen
    'w.vader': "baba", // nieuw, nalezen
    'w.broer': "erkek kardeş", // nieuw, nalezen
    'w.zus': "kız kardeş", // nieuw, nalezen
    'w.zoon': "oğul", // nieuw, nalezen
    'w.dochter': "kız (evlat)", // nieuw, nalezen
    's.myfamily.1': "Kız kardeşim Polonya’da oturuyor.", // nieuw, nalezen
    's.myfamily.2': "Erkek kardeşim inşaatta çalışıyor.", // nieuw, nalezen
    's.myfamily.3': "Kızım beş yaşında.", // nieuw, nalezen
    'c.myfamily.q': "Kardeşin var mı?", // nieuw, nalezen
    'c.myfamily.a': "Evet, bir erkek ve iki kız kardeşim var.", // nieuw, nalezen
    'c.myfamily': "Ne anlatacağını sen seçersin", // nieuw, nalezen
    'c.myfamily.b': "Birçok insan molada ailesinden konuşur. Ailenle ilgili soru çoğu zaman iyi niyetlidir. Ama her şeyi anlatmak zorunda değilsin. Özel mi ya da canını mı acıtıyor? O zaman bunu nazikçe söyle.", // nieuw, nalezen
    'c.myfamily.p': "Bundan konuşmamayı tercih ederim.", // nieuw, nalezen
    'c.myfamily.s': "Biri aileni soruyor. Bundan konuşmak istemiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.myfamily.o1': "Nazikçe, konuşmamayı tercih ettiğini söylersin.", // nieuw, nalezen
    'c.myfamily.o2': "Kızarsın, çünkü bu kimseyi ilgilendirmez.", // nieuw, nalezen
    'c.myfamily.o3': "Her şeyi anlatırsın, çünkü cevap vermen gerekir.", // nieuw, nalezen
    'c.myfamily.w': "Ne paylaşacağına sen karar verirsin. Nazik bir cümle yeter ve insanlar buna saygı duyar.", // nieuw, nalezen
    'l.together': "Eş, çocuklar ve arkadaşlar", // nieuw, nalezen
    'w.getrouwd': "evli", // nieuw, nalezen
    'w.gescheiden': "boşanmış", // nieuw, nalezen
    'w.vriend': "arkadaş (ayrıca: erkek arkadaş)", // nieuw, nalezen
    'w.kinderen': "çocuklar", // nieuw, nalezen
    'w.baby': "bebek", // nieuw, nalezen
    'w.oma': "büyükanne", // nieuw, nalezen
    's.together.1': "Evliyim.", // nieuw, nalezen
    's.together.2': "Üç çocuğumuz var.", // nieuw, nalezen
    's.together.3': "Büyükannem bizimle oturuyor.", // nieuw, nalezen
    'c.together.q': "Bu hafta sonu ne yapıyorsun?", // nieuw, nalezen
    'c.together.a': "Bir arkadaşıma gidiyorum. Bebeği oldu.", // nieuw, nalezen
    'c.together': "Bebek doğdu: kutla ve ne zaman gelebileceğini sor", // nieuw, nalezen
    'c.together.b': "Birinin bebeği mi oldu? “Gefeliciteerd” de ya da bir kart gönder. Hollanda’da habersiz gidilmez: önce ne zaman gelebileceğini sor. Çoğu zaman sana üstünde pembe, mavi ya da beyaz küçük şekerler olan bir peksimet verirler. Küçük bir hediye hoştur ama şart değildir.", // nieuw, nalezen
    'c.together.p': "Tebrikler! Ne zaman uğrayabilirim?", // nieuw, nalezen
    'c.together.s': "Bir arkadaşının dün bebeği oldu. Bebeği görmek istiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.together.o1': "Kutlar ve ne zaman uygun olduğunu sorarsın.", // nieuw, nalezen
    'c.together.o2': "Bu akşam bütün ailenle oraya gidersin.", // nieuw, nalezen
    'c.together.o3': "Tekrar görüşene kadar hiçbir şey söylemezsin.", // nieuw, nalezen
    'c.together.w': "İlk günler yoğun ve yorucudur. Randevulaşırsanız sana gerçekten vakit ayırabilirler.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'u.groceries': "Alışveriş ve giysiler", // nieuw, nalezen
    'l.foodday': "Her günkü yemek", // nieuw, nalezen
    'w.brood': "ekmek", // nieuw, nalezen
    'w.melk': "süt", // nieuw, nalezen
    'w.kaas': "peynir", // nieuw, nalezen
    'w.groente': "sebze", // nieuw, nalezen
    'w.fruit': "meyve", // nieuw, nalezen
    'w.rijst': "pirinç, pilav", // nieuw, nalezen
    's.foodday.1': "Ben ekmek getiririm.", // nieuw, nalezen
    's.foodday.2': "Meyve de ister misin?", // nieuw, nalezen
    's.foodday.3': "Süt kalmadı.", // nieuw, nalezen
    'c.foodday.q': "Molada ne yiyorsun?", // nieuw, nalezen
    'c.foodday.a': "Peynirli ekmek. Ya sen?", // nieuw, nalezen
    'c.foodday': "Burada öğle yemeği çoğu zaman soğuktur", // nieuw, nalezen
    'c.foodday.b': "Hollanda’da birçok insan öğlen ekmek yer, çoğu zaman peynirle. Sıcak yemek genellikle akşam, saat altı civarındadır. Tabii istediğini yiyebilirsin. Yemekten önce insanlar birbirine “eet smakelijk” der.", // nieuw, nalezen
    'c.foodday.p': "Afiyet olsun!", // nieuw, nalezen
    'c.foodday.s': "Bir masaya oturuyorsun. Diğerleri yeni yemeye başlıyor. Ne yaparsın?", // nieuw, nalezen
    'c.foodday.o1': "“Eet smakelijk” der, sonra yersin.", // nieuw, nalezen
    'c.foodday.o2': "Herkes yemeğini bitirene kadar beklersin.", // nieuw, nalezen
    'c.foodday.o3': "Yemeğini alır ve ayrı bir yere oturursun.", // nieuw, nalezen
    'c.foodday.w': "Bu küçük ve dostça bir alışkanlıktır. Çoğu zaman “jij ook” ya da “dank je” cevabını duyarsın.", // nieuw, nalezen
    'l.supermarket': "Süpermarkette", // nieuw, nalezen
    'w.supermarkt': "süpermarket", // nieuw, nalezen
    'w.boodschappen': "alışveriş (ev için aldıkların)", // nieuw, nalezen
    'w.boodschappenlijstje': "alışveriş listesi", // nieuw, nalezen
    'w.mandje': "sepet", // nieuw, nalezen
    'w.zelfscankassa': "self servis kasa (kendin okutur ve ödersin)", // nieuw, nalezen
    'w.goedkoop': "ucuz", // nieuw, nalezen
    's.supermarket.1': "Pirinç nerede?", // nieuw, nalezen
    's.supermarket.2': "İşten sonra alışveriş yapıyorum.", // nieuw, nalezen
    's.supermarket.3': "Bu peynir ucuz.", // nieuw, nalezen
    'c.supermarket.q': "Fişi ister misiniz?", // nieuw, nalezen
    'c.supermarket.a': "Evet, lütfen. Bir de poşet lütfen.", // nieuw, nalezen
    'c.supermarket': "Self servis kasada kontrol normaldir", // nieuw, nalezen
    'c.supermarket.b': "Birçok süpermarkette ürünleri kendin okutup ödeyebilirsin. Bazen bir çalışan birkaç ürününe bakar. Bu rastgeledir ve herkesin başına gelir. Okuturken bir şey ters mi gitti? Hemen söyle, birlikte çözersiniz.", // nieuw, nalezen
    'c.supermarket.p': "Okuturken bana yardım eder misiniz?", // nieuw, nalezen
    'c.supermarket.s': "Self servis kasada bir ürünü okutmadığını görüyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.supermarket.o1': "Ödemeden önce bir çalışandan yardım istersin.", // nieuw, nalezen
    'c.supermarket.o2': "Öder ve gidersin, çünkü sadece bir ürün.", // nieuw, nalezen
    'c.supermarket.o3': "Bütün eşyalarını bırakır ve gidersin.", // nieuw, nalezen
    'c.supermarket.w': "Herkes bazen hata yapar. Kendin söylersen sorun olmaz.", // nieuw, nalezen
    'l.clothes': "Giysi almak", // nieuw, nalezen
    'w.kleren': "giysiler", // nieuw, nalezen
    'w.broek': "pantolon", // nieuw, nalezen
    'w.trui': "kazak", // nieuw, nalezen
    'w.schoenen': "ayakkabılar", // nieuw, nalezen
    'w.sokken': "çoraplar", // nieuw, nalezen
    'w.shirt': "tişört", // nieuw, nalezen
    's.clothes.1': "Siyah bir pantolon arıyorum.", // nieuw, nalezen
    's.clothes.2': "Bu kazağın bir beden büyüğü var mı?", // nieuw, nalezen
    's.clothes.3': "Bu ayakkabılar çok küçük.", // nieuw, nalezen
    'c.clothes.q': "Yardımcı olabilir miyim?", // nieuw, nalezen
    'c.clothes.a': "Evet, sıcak tutan bir kazak arıyorum.", // nieuw, nalezen
    'c.clothes': "Ödemeden önce değişimi sor", // nieuw, nalezen
    'c.clothes.b': "Evde olmadı mı? Birçok mağazada giysiyi değiştirebilirsin, ama üründe kusur yoksa mağaza buna mecbur değildir. O yüzden ödemeden önce sor. Fişi sakla ve fiyat etiketini koparma. İnternetten mi alıyorsun? O zaman genellikle 14 gün düşünme süren vardır.", // nieuw, nalezen
    'c.clothes.p': "Olmazsa bunu değiştirebilir miyim?", // nieuw, nalezen
    'c.clothes.s': "Oğluna pantolon alıyorsun. Bedenden emin değilsin. Ne yaparsın?", // nieuw, nalezen
    'c.clothes.o1': "Değiştirilip değiştirilmediğini sorar, fişi saklarsın.", // nieuw, nalezen
    'c.clothes.o2': "Etiketi keser ve fişi atarsın.", // nieuw, nalezen
    'c.clothes.o3': "Üç beden alırsın, çünkü her mağaza geri alır.", // nieuw, nalezen
    'c.clothes.w': "Her mağazanın kendi kuralları vardır. Fişle nerede ve ne zaman aldığını gösterirsin.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'u.clock': "Saat, aylar ve sayılar", // nieuw, nalezen
    'l.clocktime': "Saat kaç?", // nieuw, nalezen
    'w.klok': "saat (duvardaki)", // nieuw, nalezen
    'w.kwartover': "sekizi çeyrek geçe (8:15)", // nieuw, nalezen
    'w.kwartvoor': "dokuza çeyrek kala (8:45)", // nieuw, nalezen
    'w.halfacht': "yedi buçuk (7:30)", // nieuw, nalezen
    'w.ochtend': "sabah", // nieuw, nalezen
    'w.avond': "akşam", // nieuw, nalezen
    's.clocktime.1': "Saat kaç?", // nieuw, nalezen
    's.clocktime.2': "Saat yedi buçuk.", // nieuw, nalezen
    's.clocktime.3': "Sekizi çeyrek geçe başlıyorum.", // nieuw, nalezen
    'c.clocktime.q': "Yarın saat kaçta başlıyorsun?", // nieuw, nalezen
    'c.clocktime.a': "Yedi buçukta. Otobüsle geliyorum.", // nieuw, nalezen
    'c.clocktime': "“Half acht” 7:30’dur, 8:30 değil", // nieuw, nalezen
    'c.clocktime.b': "Hollandaca “half acht” şu demek: saat sekize giden yolun yarısı, yani 7:30. Türkçede tam tersidir. Bu yüzden insanlar bazen bir saat geç gelir. Emin değil misin? Saati rakamla söyle ve doğru mu diye sor.", // nieuw, nalezen
    'c.clocktime.p': "Half acht, yani yedi otuz mu?", // nieuw, nalezen
    'c.clocktime.s': "Biri “We beginnen om half negen” diyor. Saat kaçta başlarsın?", // nieuw, nalezen
    'c.clocktime.o1': "8:30’da.", // nieuw, nalezen
    'c.clocktime.o2': "9:30’da.", // nieuw, nalezen
    'c.clocktime.o3': "9:00’da.", // nieuw, nalezen
    'c.clocktime.w': "“Half negen” saat dokuza giden yolun yarısıdır. Yani 8:30.", // nieuw, nalezen
    'l.months1': "Ocaktan hazirana", // nieuw, nalezen
    'w.januari': "ocak", // nieuw, nalezen
    'w.februari': "şubat", // nieuw, nalezen
    'w.maart': "mart", // nieuw, nalezen
    'w.april': "nisan", // nieuw, nalezen
    'w.mei': "mayıs", // nieuw, nalezen
    'w.juni': "haziran", // nieuw, nalezen
    's.months1.1': "Doğum günüm martta.", // nieuw, nalezen
    's.months1.2': "Mayısta bir hafta izinliyim.", // nieuw, nalezen
    's.months1.3': "Sözleşmem bir haziranda başlıyor.", // nieuw, nalezen
    'c.months1.q': "Doğum günün hangi ayda?", // nieuw, nalezen
    'c.months1.a': "Nisanda. Ya seninki?", // nieuw, nalezen
    'c.months1': "Önce gün, sonra ay", // nieuw, nalezen
    'c.months1.b': "Hollanda’da önce gün, sonra ay, sonra yıl yazılır. Yani 3-5 üç mayıstır, beş mart değil. Hollandacada aylar küçük harfle yazılır. Bir tarihten emin değil misin? Ayı kelimeyle söyle.", // nieuw, nalezen
    'c.months1.p': "Bu üç mayıs mı, beş mart mı?", // nieuw, nalezen
    'c.months1.s': "Bir mektupta randevunun 4-6’da olduğu yazıyor. Ne zaman?", // nieuw, nalezen
    'c.months1.o1': "Dört haziranda.", // nieuw, nalezen
    'c.months1.o2': "Altı nisanda.", // nieuw, nalezen
    'c.months1.o3': "Saat dörtle altı arasında.", // nieuw, nalezen
    'c.months1.w': "Burada gün hep önce gelir. Yani 4-6 dört hazirandır.", // nieuw, nalezen
    'l.months2': "Temmuzdan aralığa", // nieuw, nalezen
    'w.juli': "temmuz", // nieuw, nalezen
    'w.augustus': "ağustos", // nieuw, nalezen
    'w.september': "eylül", // nieuw, nalezen
    'w.oktober': "ekim", // nieuw, nalezen
    'w.november': "kasım", // nieuw, nalezen
    'w.december': "aralık", // nieuw, nalezen
    's.months2.1': "Ağustosta tatile çıkıyorum.", // nieuw, nalezen
    's.months2.2': "Aralıkta iş çok yoğun.", // nieuw, nalezen
    's.months2.3': "Sözleşmem ekimde bitiyor.", // nieuw, nalezen
    'c.months2.q': "Ne zaman tatile çıkıyorsun?", // nieuw, nalezen
    'c.months2.a': "Temmuzda, iki hafta.", // nieuw, nalezen
    'c.months2': "“Week 32” ne demek?", // nieuw, nalezen
    'c.months2.b': "Hollandalılar sık sık hafta numarasıyla konuşur. Yılın her haftasının bir numarası vardır, 1’den 52 ya da 53’e kadar. Bunu işte, okulda ve bir paket ya da tamir planlanırken duyarsın. Numara telefonundaki takvimdedir. Ya da sadece tarihi sor.", // nieuw, nalezen
    'c.months2.p': "Bu hangi tarih?", // nieuw, nalezen
    'c.months2.s': "Biri “Ik kom in week 32” diyor. Ne zaman olduğunu bilmiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.months2.o1': "Hangi tarih olduğunu sorarsın.", // nieuw, nalezen
    'c.months2.o2': "Bugünden 32 gün sayarsın.", // nieuw, nalezen
    'c.months2.o3': "Evet der ve beklersin.", // nieuw, nalezen
    'c.months2.w': "Hollandalılar da hafta numaralarına bakar. Tarihi sormak çok normaldir.", // nieuw, nalezen
    'l.bignumbers': "Büyük sayılar", // nieuw, nalezen
    'w.veertig': "kırk (40)", // nieuw, nalezen
    'w.vijftig': "elli (50)", // nieuw, nalezen
    'w.zestig': "altmış (60)", // nieuw, nalezen
    'w.negentig': "doksan (90)", // nieuw, nalezen
    'w.honderd': "yüz (100)", // nieuw, nalezen
    'w.duizend': "bin (1000)", // nieuw, nalezen
    's.bignumbers.1': "Orada yüz kutu var.", // nieuw, nalezen
    's.bignumbers.2': "Bu elli euro.", // nieuw, nalezen
    's.bignumbers.3': "Bin kişi geldi.", // nieuw, nalezen
    'c.bignumbers.q': "Kaç tane var?", // nieuw, nalezen
    'c.bignumbers.a': "Seksen. İki kez saydım.", // nieuw, nalezen
    'c.bignumbers': "45: önce beş, sonra kırk", // nieuw, nalezen
    'c.bignumbers.b': "Hollandacada önce son rakam söylenir: 45 “vijfenveertig” demektir. Bu yüzden 45 ile 54 kolayca karışır. Para, saat ya da adres mi söz konusu? Sayıyı yaz ve göster. Ya da karşındaki kişiden yazmasını iste.", // nieuw, nalezen
    'c.bignumbers.p': "Sayıyı yazar mısınız?", // nieuw, nalezen
    'c.bignumbers.s': "Şunu duyuyorsun: “Het kost vijfenzestig euro.” Bu kaç?", // nieuw, nalezen
    'c.bignumbers.o1': "65 euro.", // nieuw, nalezen
    'c.bignumbers.o2': "56 euro.", // nieuw, nalezen
    'c.bignumbers.o3': "560 euro.", // nieuw, nalezen
    'c.bignumbers.w': "Önce beşi, sonra altmışı duyarsın. İkisi birlikte 65 eder.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'u.peoplebody': "İnsanlar, duygular ve vücut", // nieuw, nalezen
    'l.peoplearound': "Çevrendeki insanlar", // nieuw, nalezen
    'w.jongen': "erkek çocuk", // nieuw, nalezen
    'w.meisje': "kız çocuk", // nieuw, nalezen
    'w.vrouw': "kadın", // nieuw, nalezen
    'w.vriendin': "kız arkadaş", // nieuw, nalezen
    'w.buurman': "komşu (erkek)", // nieuw, nalezen
    'w.heten': "adı ... olmak", // nieuw, nalezen
    's.peoplearound.1': "Çocuk dışarıda oynuyor.", // nieuw, nalezen
    's.peoplearound.2': "Komşum iyi biri.", // nieuw, nalezen
    's.peoplearound.3': "Onun adı Sara.", // nieuw, nalezen
    'c.peoplearound.q': "Şu kadın kim?", // nieuw, nalezen
    'c.peoplearound.a': "O benim arkadaşım. Adı Dewi.", // nieuw, nalezen
    'l.feelings': "Nasıl hissediyorsun?", // nieuw, nalezen
    'w.blij': "mutlu", // nieuw, nalezen
    'w.verdrietig': "üzgün", // nieuw, nalezen
    'w.honger': "açlık", // nieuw, nalezen
    'w.lachen': "gülmek", // nieuw, nalezen
    'w.voelen': "hissetmek", // nieuw, nalezen
    'w.denken': "düşünmek", // nieuw, nalezen
    's.feelings.1': "Kızım mutlu.", // nieuw, nalezen
    's.feelings.2': "Karnım aç.", // nieuw, nalezen
    's.feelings.3': "Ailemi düşünüyorum.", // nieuw, nalezen
    'c.feelings.q': "Neden gülüyorsunuz?", // nieuw, nalezen
    'c.feelings.a': "Mutluyuz. İş bitti.", // nieuw, nalezen
    'l.headtotoe': "Vücudun", // nieuw, nalezen
    'w.neus': "burun", // nieuw, nalezen
    'w.oor': "kulak", // nieuw, nalezen
    'w.mond': "ağız", // nieuw, nalezen
    'w.tand': "diş", // nieuw, nalezen
    'w.been': "bacak", // nieuw, nalezen
    'w.voet': "ayak", // nieuw, nalezen
    's.headtotoe.1': "Ayağım ağrıyor.", // nieuw, nalezen
    's.headtotoe.2': "Bu kulağımla hiçbir şey duymuyorum.", // nieuw, nalezen
    's.headtotoe.3': "Çocuğun yeni bir dişi var.", // nieuw, nalezen
    'c.headtotoe.q': "Bacağın kırık mı?", // nieuw, nalezen
    'c.headtotoe.a': "Hayır, ama ağrıyor.", // nieuw, nalezen
    'l.howitlooks': "Nasıl görünüyor?", // nieuw, nalezen
    'w.mooi': "güzel", // nieuw, nalezen
    'w.lelijk': "çirkin", // nieuw, nalezen
    'w.klein': "küçük", // nieuw, nalezen
    'w.vuil': "kirli", // nieuw, nalezen
    'w.dik': "kalın, şişman", // nieuw, nalezen
    'w.dun': "ince, zayıf", // nieuw, nalezen
    's.howitlooks.1': "Ne güzel bir ev!", // nieuw, nalezen
    's.howitlooks.2': "Bu ceket çok küçük.", // nieuw, nalezen
    's.howitlooks.3': "Yer kirli.", // nieuw, nalezen
    'c.howitlooks.q': "Bu kazak yeterince kalın mı?", // nieuw, nalezen
    'c.howitlooks.a': "Hayır, çok ince. Dışarısı soğuk.", // nieuw, nalezen
    'l.whatcolour': "Beyaz, siyah ve gri", // nieuw, nalezen
    'w.wit': "beyaz", // nieuw, nalezen
    'w.zwart': "siyah", // nieuw, nalezen
    'w.grijs': "gri", // nieuw, nalezen
    'w.bruin': "kahverengi", // nieuw, nalezen
    'w.jurk': "elbise", // nieuw, nalezen
    'w.hemd': "gömlek", // nieuw, nalezen
    's.whatcolour.1': "Duvar beyaz.", // nieuw, nalezen
    's.whatcolour.2': "Siyah bir pantolon arıyorum.", // nieuw, nalezen
    's.whatcolour.3': "O güzel bir elbise giyiyor.", // nieuw, nalezen
    'c.whatcolour.q': "Araba ne renk?", // nieuw, nalezen
    'c.whatcolour.a': "Gri, bir kapısı beyaz.", // nieuw, nalezen
    'u.dayandtown': "Gün, şehir ve boş zaman", // nieuw, nalezen
    'l.daynight': "Gündüz ve gece", // nieuw, nalezen
    'w.dag': "gün", // nieuw, nalezen
    'w.middag': "öğleden sonra", // nieuw, nalezen
    'w.nacht': "gece", // nieuw, nalezen
    'w.jaar': "yıl", // nieuw, nalezen
    'w.soms': "bazen", // nieuw, nalezen
    'w.vaak': "sık sık", // nieuw, nalezen
    's.daynight.1': "Bazen gece çalışıyorum.", // nieuw, nalezen
    's.daynight.2': "Öğleden sonra evdeyim.", // nieuw, nalezen
    's.daynight.3': "Bir yıldır burada oturuyorum.", // nieuw, nalezen
    'c.daynight.q': "Sık sık gece çalışır mısın?", // nieuw, nalezen
    'c.daynight.a': "Hayır, sık sık öğleden sonra çalışırım.", // nieuw, nalezen
    'l.seasons': "Dört mevsim", // nieuw, nalezen
    'w.lente': "ilkbahar", // nieuw, nalezen
    'w.zomer': "yaz", // nieuw, nalezen
    'w.herfst': "sonbahar", // nieuw, nalezen
    'w.winter': "kış", // nieuw, nalezen
    'w.warm': "sıcak, ılık", // nieuw, nalezen
    'w.droog': "kuru", // nieuw, nalezen
    's.seasons.1': "Yazın hava sıcak.", // nieuw, nalezen
    's.seasons.2': "Sonbaharda sık sık yağmur yağar.", // nieuw, nalezen
    's.seasons.3': "Çamaşır kuru.", // nieuw, nalezen
    'c.seasons.q': "Burası kışın soğuk mu?", // nieuw, nalezen
    'c.seasons.a': "Evet, bazen karlı.", // nieuw, nalezen
    'l.intown': "Şehirde", // nieuw, nalezen
    'w.kopen': "satın almak", // nieuw, nalezen
    'w.winkel': "dükkân, mağaza", // nieuw, nalezen
    'w.markt': "pazar", // nieuw, nalezen
    'w.stad': "şehir", // nieuw, nalezen
    'w.dorp': "köy", // nieuw, nalezen
    'w.fietsen': "bisiklet sürmek", // nieuw, nalezen
    's.intown.1': "Pazardan meyve alıyorum.", // nieuw, nalezen
    's.intown.2': "Küçük bir köyde oturuyorum.", // nieuw, nalezen
    's.intown.3': "Şehre bisikletle gidiyoruz.", // nieuw, nalezen
    'c.intown.q': "İyi bir dükkân nerede?", // nieuw, nalezen
    'c.intown.a': "Şehirde, pazarın yanında.", // nieuw, nalezen
    'l.lunchtime': "Yemek pişirmek ve öğle yemeği", // nieuw, nalezen
    'w.koken': "yemek pişirmek", // nieuw, nalezen
    'w.water': "su", // nieuw, nalezen
    'w.thee': "çay", // nieuw, nalezen
    'w.suiker': "şeker", // nieuw, nalezen
    'w.zout': "tuz", // nieuw, nalezen
    'w.lunch': "öğle yemeği", // nieuw, nalezen
    's.lunchtime.1': "Bu akşam pilav pişiriyorum.", // nieuw, nalezen
    's.lunchtime.2': "Su çok sıcak.", // nieuw, nalezen
    's.lunchtime.3': "İçinde çok fazla tuz var.", // nieuw, nalezen
    'c.lunchtime.q': "Çay şekerli mi olsun?", // nieuw, nalezen
    'c.lunchtime.a': "Hayır, şekersiz, teşekkürler.", // nieuw, nalezen
    'l.freetime': "Boş zaman", // nieuw, nalezen
    'w.boek': "kitap", // nieuw, nalezen
    'w.film': "film", // nieuw, nalezen
    'w.sport': "spor", // nieuw, nalezen
    'w.vogel': "kuş", // nieuw, nalezen
    'w.tuin': "bahçe", // nieuw, nalezen
    'w.wandelen': "yürüyüş yapmak", // nieuw, nalezen
    's.freetime.1': "Bu kitap güzel.", // nieuw, nalezen
    's.freetime.2': "Film izliyoruz.", // nieuw, nalezen
    's.freetime.3': "Bahçede bir kuş var.", // nieuw, nalezen
    'c.freetime.q': "En sevdiğin spor ne?", // nieuw, nalezen
    'c.freetime.a': "Futbol. Yürüyüş yapmayı da severim.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'u.doctor': "Doktorda", // nieuw, nalezen
    'l.symptoms': "Neyin olduğunu söylemek", // nieuw, nalezen
    'w.hoesten': "öksürmek", // nieuw, nalezen
    'w.keelpijn': "boğaz ağrısı", // nieuw, nalezen
    'w.oorpijn': "kulak ağrısı", // nieuw, nalezen
    'w.jeuk': "kaşıntı", // nieuw, nalezen
    'w.pijnstiller': "ağrı kesici", // nieuw, nalezen
    'w.allergisch': "alerjik (vücudun bir şeye kötü tepki verir)", // nieuw, nalezen
    's.symptoms.1': "İki haftadır öksürüyorum.", // nieuw, nalezen
    's.symptoms.2': "Kolum kaşınıyor.", // nieuw, nalezen
    's.symptoms.3': "Fındık ve cevize alerjim var.", // nieuw, nalezen
    'c.symptoms.q': "Ne zamandan beri şikâyetiniz var?", // nieuw, nalezen
    'c.symptoms.a': "Üç gündür. Kötüleşiyor.", // nieuw, nalezen
    'c.symptoms': "Asistan neden aradığını sorar", // nieuw, nalezen
    'c.symptoms.b': "Çoğu şikâyette önce kendi aile hekimini (huisarts) ararsın. Asistan neyin olduğunu ve ne zamandan beri olduğunu sorar. Bu normaldir: böylece ne kadar acil olduğunu bilir. O da bunu gizli tutmak zorundadır. Telefonda her şeyi anlatmak istemiyorsan bunun özel olduğunu söyle.", // nieuw, nalezen
    'c.symptoms.p': "Aile hekiminden randevu almak istiyorum.", // nieuw, nalezen
    'c.symptoms.s': "Doktoru arıyorsun. Asistan neyin olduğunu soruyor. Ne yaparsın?", // nieuw, nalezen
    'c.symptoms.o1': "Neyin olduğunu ve ne zamandır sürdüğünü kısaca söylersin.", // nieuw, nalezen
    'c.symptoms.o2': "Telefonu kapatır ve doğrudan hastaneye gidersin.", // nieuw, nalezen
    'c.symptoms.o3': "Bunun onu ilgilendirmediğini söylersin.", // nieuw, nalezen
    'c.symptoms.w': "Kısa bir cevapla sana daha iyi yardım edebilir ve ne kadar çabuk gelmen gerektiğini görür.", // nieuw, nalezen
    'l.gpvisit': "Aile hekiminde", // nieuw, nalezen
    'w.doktersassistente': "doktor asistanı", // nieuw, nalezen
    'w.verwijzing': "sevk (aile hekiminden hastane için mektup)", // nieuw, nalezen
    'w.specialist': "uzman doktor (hastanede tek bir alana bakan doktor)", // nieuw, nalezen
    'w.bloedprikken': "kan almak (tahlil için)", // nieuw, nalezen
    'w.bijsluiter': "prospektüs (ilaç kutusundaki kâğıt)", // nieuw, nalezen
    'w.onderzoek': "muayene (doktor neyin olduğuna bakar)", // nieuw, nalezen
    's.gpvisit.1': "Sevke ihtiyacım var mı?", // nieuw, nalezen
    's.gpvisit.2': "Bu ilacı ne sıklıkla almalıyım?", // nieuw, nalezen
    's.gpvisit.3': "Bir kez daha açıklar mısınız?", // nieuw, nalezen
    'c.gpvisit.q': "İlaç kullanıyor musunuz?", // nieuw, nalezen
    'c.gpvisit.a': "Evet, her sabah bir hap.", // nieuw, nalezen
    'c.gpvisit': "Önce aile hekimin, sonra hastane", // nieuw, nalezen
    'c.gpvisit.b': "Hastanedeki bir uzman için genellikle aile hekiminden sevk gerekir. Aile hekimine gitmek kendi payına (eigen risico) sayılmaz. Ama kan tahlili, ilaç ya da hastane, kendi payın bitene kadar sana para ödetebilir. Bu yüzden önceden sor. Acil bir durum mu? O zaman sevk gerekmez.", // nieuw, nalezen
    'c.gpvisit.p': "Bu benim kendi payıma sayılır mı?", // nieuw, nalezen
    'c.gpvisit.s': "Dizin haftalardır ağrıyor ve bir uzmana gitmek istiyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.gpvisit.o1': "Önce aile hekiminden randevu alırsın.", // nieuw, nalezen
    'c.gpvisit.o2': "Gece acil servise gidersin.", // nieuw, nalezen
    'c.gpvisit.o3': "112’yi arar ve bir uzman istersin.", // nieuw, nalezen
    'c.gpvisit.w': "Aile hekimi çoğu zaman zaten yardım edebilir, edemezse sevk verir.", // nieuw, nalezen
    'l.pregnancy': "Bebek beklemek", // nieuw, nalezen
    'w.zwangerschap': "gebelik", // nieuw, nalezen
    'w.verloskundige': "ebe (gebelikte ve doğumda sana yardım eder)", // nieuw, nalezen
    'w.echo': "ultrason (karındaki bebeğin görüntüsü)", // nieuw, nalezen
    'w.bevallen': "doğum yapmak", // nieuw, nalezen
    'w.kraamzorg': "doğumdan sonra evde bakım (ilk günlerde)", // nieuw, nalezen
    'w.consultatiebureau': "bebek sağlığı merkezi (bebeğinin nasıl büyüdüğüne bakarlar)", // nieuw, nalezen
    's.pregnancy.1': "Eşim hamile.", // nieuw, nalezen
    's.pregnancy.2': "Bir sonraki ultrason ne zaman?", // nieuw, nalezen
    's.pregnancy.3': "Doğum sonrası bakımı nasıl ayarlarım?", // nieuw, nalezen
    'c.pregnancy.q': "Bebek ne zaman geliyor?", // nieuw, nalezen
    'c.pregnancy.a': "Eylülde. Bu ilk çocuğumuz.", // nieuw, nalezen
    'c.pregnancy': "Bebek mi bekliyorsunuz? Ebeyi erken ara", // nieuw, nalezen
    'c.pregnancy.b': "Hollanda’da normal bir gebelikte ebeye (verloskundige) gidilir. Onu doğrudan arayabilirsin, sevk gerekmez. Doğumdan sonraki ilk günlerde evine yardım için biri gelir (kraamzorg). Bunu erken ayarla, çünkü yer kalmayabilir. Sonra bebeğinle consultatiebureau’ya gidersin.", // nieuw, nalezen
    'c.pregnancy.p': "Ebeden randevu almak istiyorum.", // nieuw, nalezen
    'c.pregnancy.s': "Sen ya da eşin hamile. Önce ne yaparsın?", // nieuw, nalezen
    'c.pregnancy.o1': "Bir ebeyi arar ve randevu alırsın.", // nieuw, nalezen
    'c.pregnancy.o2': "Bebek neredeyse gelene kadar beklersin.", // nieuw, nalezen
    'c.pregnancy.o3': "Hemen consultatiebureau’ya gidersin.", // nieuw, nalezen
    'c.pregnancy.w': "Ebe her şeyin iyi olup olmadığına erken bakar ve ne ayarlaman gerektiğini söyler.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'u.findhome': "Ev bulmak ve evini korumak", // nieuw, nalezen
    'l.homesearch': "Ev aramak", // nieuw, nalezen
    'w.appartement': "daire, apartman dairesi", // nieuw, nalezen
    'w.woningcorporatie': "konut kurumu (uygun fiyatlı ev kiralar)", // nieuw, nalezen
    'w.socialehuur': "sosyal konut (kirası daha düşük evler)", // nieuw, nalezen
    'w.wachtlijst': "bekleme listesi", // nieuw, nalezen
    'w.makelaar': "emlakçı (ev satar ya da kiralar)", // nieuw, nalezen
    'w.bezichtiging': "ev gezme (eve bakmaya gidersin)", // nieuw, nalezen
    's.homesearch.1': "İki odalı bir daire arıyorum.", // nieuw, nalezen
    's.homesearch.2': "Bekleme listesi ne kadar uzun?", // nieuw, nalezen
    's.homesearch.3': "Eve ne zaman bakabilirim?", // nieuw, nalezen
    'c.homesearch.q': "Bekleme listesinde misiniz?", // nieuw, nalezen
    'c.homesearch.a': "Evet, geçen yıldan beri.", // nieuw, nalezen
    'c.homesearch': "Bugün kaydol, evi görmeden asla ödeme", // nieuw, nalezen
    'c.homesearch.b': "Sosyal konut için çoğu zaman yıllarca beklenir. Bu yüzden henüz taşınmak istemesen bile olabildiğince erken kaydol. Her bölgenin kendi sitesi vardır. Sosyal medyadaki evlere dikkat et: evi görmeden ve sözleşme olmadan asla ödeme. Önce para isteyen kişi çoğu zaman dolandırıcıdır.", // nieuw, nalezen
    'c.homesearch.p': "Ev arayan olarak kaydolmak istiyorum.", // nieuw, nalezen
    'c.homesearch.s': "İnternette ucuz bir daire görüyorsun. Depozitoyu bugün, evi görmeden ödemen gerekiyor. Ne yaparsın?", // nieuw, nalezen
    'c.homesearch.o1': "Hiçbir şey ödemez, önce evi görmek istersin.", // nieuw, nalezen
    'c.homesearch.o2': "Çabuk ödersin, yoksa başkası alır.", // nieuw, nalezen
    'c.homesearch.o3': "Yarısını şimdi, kalanını evi görünce ödersin.", // nieuw, nalezen
    'c.homesearch.w': "Gerçek bir ev sahibi evi önce gösterir. Önceden ödersen paran çoğu zaman gider.", // nieuw, nalezen
    'l.rentproblem': "Evinle ilgili bir sorun", // nieuw, nalezen
    'w.verhuurder': "ev sahibi (evi sana kiralayan kişi ya da şirket)", // nieuw, nalezen
    'w.huurverhoging': "kira artışı", // nieuw, nalezen
    'w.huurcommissie': "kira komisyonu (sen ve ev sahibi anlaşamazsanız karar verir)", // nieuw, nalezen
    'w.servicekosten': "aidat (kiranın dışında ödenen para, örneğin merdiven temizliği için)", // nieuw, nalezen
    'w.onderhoud': "bakım (bir şeyi iyi durumda tutmak)", // nieuw, nalezen
    'w.buren': "komşular", // nieuw, nalezen
    's.rentproblem.1': "Isıtma çalışmıyor.", // nieuw, nalezen
    's.rentproblem.2': "Tamir etmeye ne zaman geliyorsunuz?", // nieuw, nalezen
    's.rentproblem.3': "Kira artışını anlamıyorum.", // nieuw, nalezen
    'c.rentproblem.q': "Evdeki sorun nedir?", // nieuw, nalezen
    'c.rentproblem.a': "Yatak odasında küf var. Fotoğraflarım var.", // nieuw, nalezen
    'c.rentproblem': "Bir şey mi bozuldu? Ev sahibine yazılı bildir", // nieuw, nalezen
    'c.rentproblem.b': "Küf, su sızıntısı ya da bozuk ısıtma mı var? Ev sahibine e-posta ya da mektupla, fotoğraf ve tarihle bildir. Bir kopyasını sakla. Altı hafta içinde, acilse daha çabuk tamir iste. Hiçbir şey olmuyor mu? Birçok evde Huurcommissie’ye gidebilirsin. Kirayı ödemeyi öylece bırakma, çünkü evini kaybedebilirsin. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.rentproblem.p': "Bugün size fotoğraflı bir e-posta gönderiyorum.", // nieuw, nalezen
    'c.rentproblem.s': "Isıtma bir haftadır bozuk. Aradın ama hiçbir şey olmuyor. Ne yaparsın?", // nieuw, nalezen
    'c.rentproblem.o1': "Tarihli bir e-posta gönderir, kopyasını saklarsın.", // nieuw, nalezen
    'c.rentproblem.o2': "Ev tekrar ısınana kadar kira ödemezsin.", // nieuw, nalezen
    'c.rentproblem.o3': "Baharı beklersin, çünkü hava ısınacak.", // nieuw, nalezen
    'c.rentproblem.w': "Yazılı olunca ne zaman bildirdiğini kanıtlayabilirsin. Daha sonra yardım istersen buna ihtiyacın olur.", // nieuw, nalezen
    'l.energybill': "Enerji faturası", // nieuw, nalezen
    'w.energierekening': "enerji faturası (elektrik ve gaz için)", // nieuw, nalezen
    'w.gas': "gaz (yemek pişirmek ve ısınmak için)", // nieuw, nalezen
    'w.energiecontract': "enerji sözleşmesi", // nieuw, nalezen
    'w.termijnbedrag': "aylık ön ödeme (her ay önceden ödediğin tutar)", // nieuw, nalezen
    'w.verbruik': "tüketim (ne kadar kullandığın)", // nieuw, nalezen
    'w.zuinig': "tutumlu (sadece gerektiği kadar kullanan)", // nieuw, nalezen
    's.energybill.1': "Işığı kapat, tasarruf olur.", // nieuw, nalezen
    's.energybill.2': "Aylık ön ödemem çok yüksek.", // nieuw, nalezen
    's.energybill.3': "Ne kadar gaz kullanıyoruz?", // nieuw, nalezen
    'c.energybill.q': "Faturan neden bu kadar yüksek?", // nieuw, nalezen
    'c.energybill.a': "Soğuk bir kıştı.", // nieuw, nalezen
    'c.energybill': "Ödeyemediğin bir fatura mı var? Hemen ara", // nieuw, nalezen
    'c.energybill.b': "Gaz ve elektrik için her ay sabit bir tutar ödersin. Yılda bir kez gerçekte ne kadar kullandığını görürsün. O zaman para geri alırsın ya da ek ödeme yaparsın. Bir kerede çok mu fazla? Hemen enerji şirketini ara ve taksitle ödeyip ödeyemeyeceğini sor. Belediye de sana ücretsiz yardım edebilir.", // nieuw, nalezen
    'c.energybill.p': "Taksitle ödeyebilir miyim?", // nieuw, nalezen
    'c.energybill.s': "Enerji için 400 euro daha ödemen gerekiyor. O kadar paran yok. Ne yaparsın?", // nieuw, nalezen
    'c.energybill.o1': "Hemen arar ve taksitle ödemeyi sorarsın.", // nieuw, nalezen
    'c.energybill.o2': "Mektubu kaldırır ve sonrakini açmazsın.", // nieuw, nalezen
    'c.energybill.o3': "İnternette birinden çabucak borç alırsın.", // nieuw, nalezen
    'c.energybill.w': "Şirketler taksidi çoğu zaman kabul eder. Beklersen üstüne masraf eklenir.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'u.digid': "DigiD ve yardımlar", // nieuw, nalezen
    'l.digidlogin': "DigiD’in", // nieuw, nalezen
    'w.digid': "DigiD (devlet kurumları için giriş hesabın)", // nieuw, nalezen
    'w.activeren': "etkinleştirmek (çalışır hale getirmek)", // nieuw, nalezen
    'w.activeringscode': "etkinleştirme kodu (mektupla gelir)", // nieuw, nalezen
    'w.machtigen': "yetki vermek (birinin senin yerine iş yapmasına izin vermek)", // nieuw, nalezen
    'w.loket': "gişe (bir kurumda sana yardım edilen yer)", // nieuw, nalezen
    'w.berichtenbox': "mesaj kutusu (devletten gelen dijital postayı okuduğun yer)", // nieuw, nalezen
    's.digidlogin.1': "DigiD başvurusu yapmak istiyorum.", // nieuw, nalezen
    's.digidlogin.2': "Etkinleştirme kodu henüz gelmedi.", // nieuw, nalezen
    's.digidlogin.3': "Hangi gişeye gitmeliyim?", // nieuw, nalezen
    'c.digidlogin.q': "DigiD’ini biraz kullanabilir miyim?", // nieuw, nalezen
    'c.digidlogin.a': "Hayır, o sadece benim.", // nieuw, nalezen
    'c.digidlogin': "Yardım mı lazım? Yetki ver, DigiD’ini paylaşma", // nieuw, nalezen
    'c.digidlogin.b': "DigiD ile devlet kurumlarına, vergi dairesine ve sağlık sigortana giriş yaparsın. DigiD’in kimdeyse yardımlarını değiştirebilir ve bilgilerini görebilir. Bu yüzden onu kimseye verme, ailene bile. Birinin yardım etmesini mi istiyorsun? O kişiye yetki verebilirsin (machtigen): o zaman kendi DigiD’ini kullanır. Birçok kütüphane de ücretsiz yardım eder.", // nieuw, nalezen
    'c.digidlogin.p': "DigiD’imi kimseye vermem.", // nieuw, nalezen
    'c.digidlogin.s': "Bir arkadaşın senin için form doldurmak istiyor ve DigiD şifreni soruyor. Ne yaparsın?", // nieuw, nalezen
    'c.digidlogin.o1': "Kendin giriş yaparsın ve birlikte yaparsınız.", // nieuw, nalezen
    'c.digidlogin.o2': "Şifreyi mesajla gönderirsin.", // nieuw, nalezen
    'c.digidlogin.o3': "Sonrası için bir kâğıda yazarsın.", // nieuw, nalezen
    'c.digidlogin.w': "Böylece bilgilerin senin kontrolünde kalır ve yine de yardım alırsın.", // nieuw, nalezen
    'l.childmoney': "Çocuk parası ve yardımlar", // nieuw, nalezen
    'w.kinderbijslag': "çocuk parası (SVB’nin anne babalara verdiği para)", // nieuw, nalezen
    'w.kinderopvangtoeslag': "çocuk bakımı yardımı (masrafların bir kısmı için)", // nieuw, nalezen
    'w.kwartaal': "üç aylık dönem", // nieuw, nalezen
    'w.schatten': "tahmin etmek (aşağı yukarı ne kadar olduğunu söylemek)", // nieuw, nalezen
    'w.stopzetten': "durdurmak, iptal etmek (bir yardımı ya da aboneliği)", // nieuw, nalezen
    'w.ouders': "anne baba", // nieuw, nalezen
    's.childmoney.1': "Yardım alma hakkım var mı?", // nieuw, nalezen
    's.childmoney.2': "Çocuk parası için başvurmak istiyorum.", // nieuw, nalezen
    's.childmoney.3': "Gelirim arttı.", // nieuw, nalezen
    'c.childmoney.q': "Bu yıl ne kadar kazanıyorsunuz?", // nieuw, nalezen
    'c.childmoney.a': "Tam bilmiyorum. Tahmin ediyorum.", // nieuw, nalezen
    'c.childmoney': "Gelirin mi arttı? Bildir, yoksa sonra geri ödersin", // nieuw, nalezen
    'c.childmoney.b': "Yardım (toeslag), kira, sağlık sigortası ya da çocuk bakımı gibi masraflar içindir. Ne kadar aldığın gelirine ve seninle kimin oturduğuna bağlıdır. Daha çok mu kazanacaksın ya da yanına biri mi taşınıyor? Bunu dört hafta içinde bildir, yoksa sonra çok para geri ödemen gerekebilir. Çocuk parası başkadır: ona SVB’den başvurursun ve gelirine bağlı değildir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.childmoney.p': "Yeni gelirimi bildirmek istiyorum.", // nieuw, nalezen
    'c.childmoney.s': "Daha çok saat çalışacaksın. Kira yardımı alıyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.childmoney.o1': "Yeni gelirini hemen bildirirsin.", // nieuw, nalezen
    'c.childmoney.o2': "Vergi dairesinden mektup beklersin.", // nieuw, nalezen
    'c.childmoney.o3': "Bunu yılın sonunda bildirirsin.", // nieuw, nalezen
    'c.childmoney.w': "O zaman tutar yine doğru olur ve sonra yüksek bir fatura gelmez.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'u.safehome': "Evde güvende", // nieuw, nalezen
    'l.homesafe': "Ev güvenli değilse", // nieuw, nalezen
    'w.ruzie': "kavga, tartışma", // nieuw, nalezen
    'w.slaan': "vurmak, dövmek", // nieuw, nalezen
    'w.verbieden': "yasaklamak (bir şeye izin olmadığını söylemek)", // nieuw, nalezen
    'w.opsluiten': "birini kilitlemek", // nieuw, nalezen
    'w.huilen': "ağlamak", // nieuw, nalezen
    'w.huiselijkgeweld': "ev içi şiddet (eşinden ya da ailenden gelen şiddet)", // nieuw, nalezen
    's.homesafe.1': "Eve gitmeye korkuyorum.", // nieuw, nalezen
    's.homesafe.2': "Bu benim suçum değil.", // nieuw, nalezen
    's.homesafe.3': "Biriyle konuşabilir miyim?", // nieuw, nalezen
    'c.homesafe.q': "Evde her şey yolunda mı?", // nieuw, nalezen
    'c.homesafe.a': "Hayır, iyi değil. Konuşmak istiyorum.", // nieuw, nalezen
    'c.homesafe': "Evde güvende değil misin? Veilig Thuis gece gündüz dinler", // nieuw, nalezen
    'c.homesafe.b': "Vurmak, tehdit etmek, birini kilitlemek ya da parasını almak asla yasal değildir, bunu yapan eşin ya da ailen olsa bile. Bu senin suçun değil. Veilig Thuis’i gece gündüz ücretsiz arayabilirsin: 0800-2000. Adını söylemek zorunda değilsin. Şu anda tehlike mi var? 112’yi ara.", // nieuw, nalezen
    'c.homesafe.p': "Yardıma ihtiyacım var. Güvende değilim.", // nieuw, nalezen
    'c.homesafe.s': "Bir kadın arkadaşın, eşinin onu dövdüğünü anlatıyor. Ne yaparsın?", // nieuw, nalezen
    'c.homesafe.o1': "Dinler ve ona Veilig Thuis’ten söz edersin.", // nieuw, nalezen
    'c.homesafe.o2': "Bunun özel bir konu olduğunu söylersin.", // nieuw, nalezen
    'c.homesafe.o3': "Eşine gider ve ona kızarsın.", // nieuw, nalezen
    'c.homesafe.w': "Ne yapacağına o karar verir. Dinleyerek ve yardımın nerede olduğunu bilerek yardım edersin. Sen de danışmak için arayabilirsin.", // nieuw, nalezen
    'l.safehelp': "Yardım almak", // nieuw, nalezen
    'w.wijkteam': "mahalle ekibi (evdeki sorunlarda ücretsiz yardım eder)", // nieuw, nalezen
    'w.maatschappelijkwerker': "sosyal hizmet uzmanı", // nieuw, nalezen
    'w.opvang': "sığınma evi (bir süre için güvenli yer)", // nieuw, nalezen
    'w.scheiding': "boşanma", // nieuw, nalezen
    'w.aangiftedoen': "şikâyetçi olmak (poliste)", // nieuw, nalezen
    'w.steunen': "destek olmak", // nieuw, nalezen
    's.safehelp.1': "Bu görüşme gizli mi?", // nieuw, nalezen
    's.safehelp.2': "Şikâyetçi olmak istiyorum.", // nieuw, nalezen
    's.safehelp.3': "Bu gece nerede uyuyabilirim?", // nieuw, nalezen
    'c.safehelp.q': "Birinin sizinle gelmesini ister misiniz?", // nieuw, nalezen
    'c.safehelp.a': "Evet, lütfen. Yalnız gitmek istemem.", // nieuw, nalezen
    'c.safehelp': "Oturma iznin için mi korkuyorsun? Önce danış", // nieuw, nalezen
    'c.safehelp.b': "Bazı insanlar, oturma izinleri ona bağlı olduğu için şiddet uygulayan eşiyle kalır. Ev içi şiddet mağdurları için özel kurallar vardır: bazen kendi iznini alabilirsin. Bu yüzden bununla seni korkutmalarına izin verme. Senin için neyin geçerli olduğunu Veilig Thuis’e ya da bir avukata sor. Sığınma evi sana, çocuklarınla birlikte de, güvenli bir uyuma yeri verebilir. Genel bilgi. Kendi durumun için işverenine, sendikaya veya Juridisch Loket’e sor.", // nieuw, nalezen
    'c.safehelp.p': "Bir avukatla konuşabilir miyim?", // nieuw, nalezen
    'c.safehelp.s': "Evde biri “Gidersen seni ülkeden atarlar” diyor. Ne yaparsın?", // nieuw, nalezen
    'c.safehelp.o1': "Doğru mu diye Veilig Thuis’e ya da avukata sorarsın.", // nieuw, nalezen
    'c.safehelp.o2': "Buna inanır ve artık bundan söz etmezsin.", // nieuw, nalezen
    'c.safehelp.o3': "Huzur olsun diye pasaportunu verirsin.", // nieuw, nalezen
    'c.safehelp.w': "Tehdit, yasa demek değildir. Kuralları bilen biri sana ne yapabileceğini söyler.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'u.alert': "Acil durumda", // nieuw, nalezen
    'l.nlalert': "Telefonunda bir uyarı", // nieuw, nalezen
    'w.nlalert': "NL-Alert (telefonuna gelen devlet uyarısı)", // nieuw, nalezen
    'w.binnenblijven': "içeride kalmak", // nieuw, nalezen
    'w.nieuws': "haberler", // nieuw, nalezen
    'w.evacueren': "tahliye etmek (tehlikeli bir yerden çıkmak)", // nieuw, nalezen
    'w.ramp': "felaket", // nieuw, nalezen
    'w.overstroming': "sel, su baskını", // nieuw, nalezen
    's.nlalert.1': "İçeride kalın ve pencereleri kapatın.", // nieuw, nalezen
    's.nlalert.2': "Mesajda ne yazıyor?", // nieuw, nalezen
    's.nlalert.3': "Komşuları da uyar.", // nieuw, nalezen
    'c.nlalert.q': "Telefonum çok ses çıkarıyor. Bu ne?", // nieuw, nalezen
    'c.nlalert.a': "Bu bir NL-Alert. Mesajı oku.", // nieuw, nalezen
    'c.nlalert': "NL-Alert ne olduğunu ve ne yapacağını söyler", // nieuw, nalezen
    'c.nlalert.b': "Yakınında tehlike mi var, örneğin büyük bir yangından duman mı? O zaman telefonun yüksek bir ses çıkarır ve bir mesaj gösterir: NL-Alert. Mesajda ne olduğu ve ne yapman gerektiği yazar. Bunu hemen yap ve okuyamayan insanlara yardım et. Bazen bu bir testtir: o zaman bir şey yapmana gerek olmadığı yazar.", // nieuw, nalezen
    'c.nlalert.p': "Şimdi ne yapmalıyız?", // nieuw, nalezen
    'c.nlalert.s': "NL-Alert alıyorsun ama Hollandacayı anlamıyorsun. Ne yaparsın?", // nieuw, nalezen
    'c.nlalert.o1': "Hemen birine sorar ya da çevirirsin.", // nieuw, nalezen
    'c.nlalert.o2': "Kapatırsın, çünkü kesin reklamdır.", // nieuw, nalezen
    'c.nlalert.o3': "112’yi arar ve mesajın anlamını sorarsın.", // nieuw, nalezen
    'c.nlalert.w': "Mesaj güvenliğin için önemli olabilir. 112 yalnızca birinin hemen yardıma ihtiyacı olduğunda içindir.", // nieuw, nalezen
    'l.emergencykit': "Üç gün için hazırlık", // nieuw, nalezen
    'w.noodpakket': "acil durum çantası (elektrik ya da su olmadığında gereken şeyler)", // nieuw, nalezen
    'w.stroomuitval': "elektrik kesintisi", // nieuw, nalezen
    'w.radio': "radyo", // nieuw, nalezen
    'w.deken': "battaniye", // nieuw, nalezen
    'w.houdbaar': "uzun süre dayanan (çabuk bozulmayan)", // nieuw, nalezen
    'w.powerbank': "taşınabilir şarj cihazı (telefonu prizsiz şarj eder)", // nieuw, nalezen
    's.emergencykit.1': "Elektrik kesildi.", // nieuw, nalezen
    's.emergencykit.2': "El fenerin var mı?", // nieuw, nalezen
    's.emergencykit.3': "Üç günlük suyumuz var.", // nieuw, nalezen
    'c.emergencykit.q': "Evinde acil durum çantası var mı?", // nieuw, nalezen
    'c.emergencykit.a': "Evet, içinde su, yemek ve radyo var.", // nieuw, nalezen
    'c.emergencykit': "Üç günlük su ve yemek", // nieuw, nalezen
    'c.emergencykit.b': "Devlet herkesten elektriksiz ya da susuz üç güne hazır olmasını istiyor. Evde şunları hazırla: su (kişi başı günde üç litre), uzun süre dayanan yiyecek, el feneri, pilli radyo, sıcak battaniyeler ve biraz nakit para. Hepsini bir kerede almak zorunda değilsin. Ailenle nerede buluşacağınızı da kararlaştır.", // nieuw, nalezen
    'c.emergencykit.p': "Evde yeterince suyumuz var mı?", // nieuw, nalezen
    'c.emergencykit.s': "Acil durum çantası hazırlamak istiyorsun ama paran az. Ne yaparsın?", // nieuw, nalezen
    'c.emergencykit.o1': "Suyla başlar ve her hafta bir şey alırsın.", // nieuw, nalezen
    'c.emergencykit.o2': "Borç alır ve bu hafta her şeyi alırsın.", // nieuw, nalezen
    'c.emergencykit.o3': "Hiçbir şey yapmazsın, çünkü burada olmaz.", // nieuw, nalezen
    'c.emergencykit.w': "Çoğu zaman evinde zaten çok şey vardır. Her küçük adım işe yarar.", // nieuw, nalezen
  },
};

export default t;
