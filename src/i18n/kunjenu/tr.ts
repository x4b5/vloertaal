import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Turkish (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "Şimdi neler yapabilirsin?", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "Her cümlenin yanındaki seviye bir yol göstericidir, resmî bir seviye değildir.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "Bitirdiğin konulardaki “… yapabilirim” cümlelerinin sayısı", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "dinleme", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "konuşma", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "okuma", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "yazma", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "karşılıklı konuşma", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "Kendimi bir iş arkadaşıma tanıtabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "Geldiğimde kime haber vermem gerektiğini sorabilirim.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.help.1': "Anlamadığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "Birinden daha yavaş konuşmasını isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "Yirmiye kadar sayıları anlayıp söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "Kim olduğumu ve neyim olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "Ne yapmam gerektiğini, neye iznim olduğunu ve ne istediğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "“Zet het neer” gibi kısa bir talimatı anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "Bir işi bitirdiğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "Birinden yazmasını ya da göstermesini isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "Anladığımı kontrol etmek için bir talimatı tekrar edebilirim.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "Hollandaca pratik yapmak istediğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "Adımı harf harf söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "Hangi günler çalışabileceğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "Duyduğum bir tarihi anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "“man” ve “maan” gibi kelimeleri ayırt edebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "Zor sesler içeren kısa cümleleri tekrar edebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "“Pas op!” gibi bir uyarıyı anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "Bir şeyi henüz öğrenmediğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "Bir şey çok ağır olduğunda yardım isteyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "Yangın söndürücünün nerede olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "Bir kazayı bildirebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "Ne tür deneyimim olduğunu anlatabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "İş görüşmesinde kendimden bahsedebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "Haftada kaç saat çalıştığımı sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "Sözleşmemin geçici mi yoksa süresiz mi olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "Ne zaman çalışabileceğimi ve ne zaman çalışamayacağımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "Hangi diplomalarım ve sertifikalarım olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "Neyi iyi yaptığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "Sözleşmemin bittiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "Tatil paramın ödenip ödenmeyeceğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "İşyeri eğitmenimin kim olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 31 okt
    'kjn.u.stage.2': "Geri bildirim ve bir örnek isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "Vardiyamın saat kaçta başladığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': "Hasta olduğumu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.1': "Maaş bordromun doğru olmadığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "“bruto” ve “netto” gibi kelimeleri okuyabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "İzin isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "Çocuğumun hasta olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "Arayıp kim olduğumu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "Birinden beni geri aramasını isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "İşe kısa bir mesaj yazabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "“Roken verboden” gibi kuralları okuyabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "Nerede sigara içilebileceğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "Bir şeyin yasak olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "“kwart over vier” gibi saatleri anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "Bir şeyin kaç para olduğunu ya da kaç kilo geldiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "13 ile 30 gibi sayıları ayırt edebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "Bir müşteriye kartla ödemek isteyip istemediğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "Bir müşteriye mağazada yolu gösterebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "Bir cevabın doğru olup olmadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "Bir insanla konuşmak istediğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "İş emrindeki bir kelimenin ne anlama geldiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "Neyin bittiğini, neyin bitmediğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "Şifremin çalışmadığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "Şüpheli bir e-postayı tanıyabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "Bir şeyin beni rahatsız ettiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "Fazladan işe sakin bir şekilde hayır diyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "Önce ne yapmam gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.1': "Neyin yanlış olduğunu anlatabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': "Duyduğumu tekrar söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': "Zamanında bir görüşme isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': "Geri bildirim aldığımda bir örnek isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': "Neyin daha iyi olabileceğini nazikçe söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': "Ekip toplantısında bir soru sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "Molada biraz sohbet edebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "Bir hata yaptığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "Bir şeyin sınırımı aştığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.1': "Birkaç yaygın deyimi anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "Bir şeyin çok kolay olduğunu (een eitje) söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "Mola hakkım olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "Şikâyette bulunmak istediğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "Pasaportumu kendimde tuttuğumu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "Bir şeyi adımı vermeden bildirip bildiremeyeceğimi sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "Adresimin değiştiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "Kiranın ne kadar olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "Neremin ağrıdığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "Aile hekiminden randevu isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "Bir mektubu anlamadığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "Telefonda bir dolandırıcıya hayır diyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "İşe nasıl gittiğimi anlatabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "Otobüs durağının nerede olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "Oy verip veremeyeceğimi sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "İtiraz etmek istediğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.1': "Depoda kısa talimatları anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "Bir şeyin nerede olduğunu söyleyebilirim: solda ya da sağda.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "İnşaatta bir uyarıyı anlayabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "Alet isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "Bir arıza olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "Bir üründe neyin yanlış olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "Bakımını yaptığım bir kişiye yardım edip edemeyeceğimi sorabilirim.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.care.2': "Bir şeyi hemşireye iletebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "Misafirlere ne içmek istediklerini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "Şefe soracağımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "Temizlik malzemelerinin nerede olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "Birini zeminin kaygan olduğu konusunda uyarabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "Hangi sıradan başlayacağımı sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "Bir seranın ilaçlanıp ilaçlanmadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "Hâlâ elektrik olup olmadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "Bir kablonun bozuk olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "Bir lastiğin patlak olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "Müşterinin önce onay vermesi gerektiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.1': "Hastalık bildirimi yapabilir, iyileşince de bildirebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "Neyi henüz yapamadığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "İlk başta yarım gün çalıştığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "İşin bana fazla gelmeye başladığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "Küçük bir yaram olduğunu bildirebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.1': "Müşterinin evde olmadığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "Komşulardan bir paketi teslim almalarını isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "Güzergâhımı ve saatlerimi kimin belirlediğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "Dişli malayı ya da malayı isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "Fayanslara nereden başlayacağımı sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "Duvarın henüz kurumadığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "El testeresini ya da akülü matkabı isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "Bir tahtayı nasıl sabitleyeceğimi sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "Makine korumasının kırık olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "Ne sıklıkla numune alacağımı sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "Sigorta kutusunu açıp açamayacağımı sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "Bir rakorun sızdırdığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "Parça kutusunun neredeyse boş olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "Bir cıvatanın ne kadar sıkı olması gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "Bir bitkide küf olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "Bir domatesin yeterince olgun olup olmadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "Uyarı lambasının yandığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "Ne kadar yağ girmesi gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "Çimin fazla ıslak olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "Hangi dalların kesilmesi gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "Cam kırıkları olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "Yolun karşısına geçip geçemeyeceğimi sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "Bir ziyaretçiyi karşılayıp ona yardım edebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "Bir paketin kimin için olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "Bir arızayı bildirebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "Bir masanın nereye gitmesi gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "Birinin kimliğini görmek isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "Telsizde ne gördüğümü söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "112’yi arayıp ne olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.incidents.2': "Kızgın bir müşteriyle sakince konuşabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "Soğuk odanın fazla sıcak olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "İçinde kuruyemiş olup olmadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "Etiketin doğru olmadığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "Bir kaba ne kadar girmesi gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "Şoförün geri gitmesine yardım edebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "Tekerlekli bir çöp kutusunun fazla ağır olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "Bir ziyaretçiye atığının nereye gittiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "Presin sıkıştığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "Bir çocuğun bezini değiştireceğimi söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "Bir çocuğun uyuyup uyumadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "Bir anneye ya da babaya günün nasıl geçtiğini anlatabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "Bir çocuğu kimin almaya geleceğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "Hangi aşamada olduğumu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "Maaşımdan yapılan bir kesintinin ne için olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "Bir tuvaletin tıkalı olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "Kovaya ne kadar ürün konacağını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "Şefe bir şeyi nasıl keseceğimi sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "Bir misafire ayrı ödemek isteyip istemediğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "Bir danışana ne giymek istediğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "Hemşireye ne gördüğümü anlatabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "Bir müşteriden fişi isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "Mağazanın birazdan kapanacağını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "Güvenlik işaretleri ve yangınla ilgili bazı kelimeleri tanıyabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "Bir ürünün zehirli olup olmadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "Bir iş arkadaşımdan merdiveni tutmasını isteyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "Basıncın çok yüksek olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "Devir teslimde ne olduğunu anlatabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "Bana farklı davranıldığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "Bir ödeme planı isteyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "Eğitim almadan reach truck kullanmadığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "Bir hammaddeden ne kadar girmesi gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "Ne yaptığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "Ne olduğunu anlatabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "Neden geç kaldığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "Bir şeyin neden yapılması gerektiğini sorabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "Bir ziyaretçiye yol gösterebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "Bir müşteri şikâyet ettiğinde sakin tepki verebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "Bir suluğun bozuk olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "Hangi ineğin ilaç aldığını sorabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "Hasta bir hayvanda ne gördüğümü söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "Bir hayvan sahibine nasıl geçtiğini anlatabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "Bir misafire odasını ne zaman yapacağımı sorabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "Bir şeyi nerede bulduğumu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "Bir ziyaretçiye bir şeyin yasak olduğunu kibarca açıklayabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "Bir çocuğun üzerinde ne olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "Bir müşteriye ne yapacağımı anlatabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "Su basıncının çok düşük olduğunu söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': "Yetkili olmadığımı söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "Bir arabanın muayeneden geçip geçmediğini sorabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "Bir teslimatın irsaliyeye uyup uymadığını sorabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "Bir makinenin önce kapanması gerektiğini söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "Stoğun tutmadığını söyleyebilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "Bir hata mesajının ne demek olduğunu sorabilirim.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "Sıcaktan rahatsız olduğumu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.weather.2': "Kötü havada işin yapılıp yapılmayacağını sorabilirim.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "Birazdan ne yapacağımı söyleyebilirim.", // nieuw, nalezen
    'kjn.u.future.2': "Neyi tercih ettiğimi söyleyebilirim.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "Meyveyi nasıl toplamam gerektiğini sorabilirim.", // nieuw, nalezen
    'kjn.u.field.2': "Parça başı ücret mi, saatlik ücret mi alacağımı sorabilirim.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "Sürüş süremin dolduğunu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.truck.2': "Aracımın nerede arızalandığını söyleyebilirim.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "Okula çocuğumun hasta olduğunu bildirebilirim.", // nieuw, nalezen
    'kjn.u.parent.2': "Öğretmene çocuğumun nasıl olduğunu sorabilirim.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "Bayramım için izin günü isteyebilirim.", // nieuw, nalezen
    'kjn.u.feast.2': "Alkole kibarca hayır diyebilirim.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "Belediyedeki bir randevuyu değiştirebilirim.", // nieuw, nalezen
    'kjn.u.caseworker.2': "Hangi sektörde iş aradığımı söyleyebilirim.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "Nereli olduğumu ve nerede oturduğumu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.family.2': "Ailem hakkında bir şey anlatabilirim.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "Mağazada bir şeyin nerede olduğunu sorabilirim.", // nieuw, nalezen
    'kjn.u.groceries.2': "Başka bir beden isteyebilirim.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "Saatin kaç olduğunu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.clock.2': "Gün ve ay yazan bir tarihi anlayabilirim.", // nieuw, nalezen
    'kjn.u.clock.3': "Bine kadar sayıları anlayabilirim.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "Birinin kim olduğunu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "Neresinin ağrıdığını söyleyebilirim.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "Ne zaman çalıştığımı söyleyebilirim: gündüz, öğleden sonra ya da gece.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "Boş zamanımda ne yapmayı sevdiğimi anlatabilirim.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "Doktora neyim olduğunu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.doctor.2': "Doktordan randevu alabilirim.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "Evimde neyin bozuk olduğunu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.findhome.2': "Taksitle ödeyip ödeyemeyeceğimi sorabilirim.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "Gelirimin değiştiğini söyleyebilirim.", // nieuw, nalezen
    'kjn.u.digid.2': "Kodumu paylaşmadığımı söyleyebilirim.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "Yardıma ihtiyacım olduğunu söyleyebilirim.", // nieuw, nalezen
    'kjn.u.safehome.2': "Bir görüşmenin gizli olup olmadığını sorabilirim.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "Bir uyarıda ne yazdığını sorabilirim.", // nieuw, nalezen
    'kjn.u.alert.2': "Acil durum çantasında ne olduğunu söyleyebilirim.", // nieuw, nalezen
  },
};

export default t;
