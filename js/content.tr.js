/* The Assessor's Desk — Turkish overlay for content.js (machine-assisted draft: the team must review it).
   Only text is translated. Ids, correct answers, scores and references (refs) stay as in content.js,
   so results are comparable between languages. Clue lines in cases.tr.js must match words in these evidence bodies. */
window.I18N.overlay(window.CONTENT, {
  meta: { title: "Değerlendiricinin Masası", subtitle: "Pinecrest Health Tech'te bir TMMi Seviye 3 değerlendirme bulmacası" },

  game: {
    badges: {
      first: { name: "İlk Mühür", how: "İlk görevini kapat" },
      perfect: { name: "Kusursuz Dosya", how: "Bir görevde 3 yıldız al" },
      reader: { name: "Keskin Göz", how: "4 vakada el feneri kullanmadan tüm ipuçlarını bul" },
      streak: { name: "Seri Başladı", how: "Art arda 3 güçlü cevap" },
      myth: { name: "Efsane Avcısı", how: "Bir odayı hiç yanılgıya düşmeden bitir" },
      budget: { name: "Bütçe Ustası", how: "İyileştirme bütçesini kusursuz harca" },
      solo: { name: "Yardıma Gerek Yok", how: "Tüm görevleri ipucu almadan bitir" }
    },
    ada: {
      3: ["Olağanüstü. Bu puanı ben de imzalardım.", "Temiz, doğrulanmış, savunulabilir. Aferin."],
      2: ["İyi iş. Sıkılaştırılacak bir iki ayrıntı var.", "Çok yakınsın. Kaçırdığın noktalara bak."],
      1: ["Bunun bir kısmı ayakta duruyor. Gel, gerisine bakalım.", "Sponsor buna itiraz ederdi. Okumaya devam et."],
      0: ["Her değerlendiricinin başına böyle bir tane gelir. İşte olan bu.", "Bu sefer olmadı. Aşağıdaki gerekçe yardımcı olacak."]
    },
    hint: {
      T1: "Beklediğin organizasyon şemasına değil, modelin ne istediğine bak. Her uygulama hem bir belgeyle HEM de insanlarla destekleniyor mu?",
      T2: "Bir kursu vermek yalnızca bir uygulamadır. Kurs bittikten sonra başka ne var olmalı?",
      T3: "Her bulgu için sor: süreci yazmakla mı, onaylamakla mı, yoksa insanların onu kullandığını kontrol etmekle mi ilgili?",
      T4: "Bir riski fark etmeyi onu analiz etmekten ayır. Sonra test yükünü olaydaki gerçek yükle karşılaştır.",
      T5: "Bir sorun bulan inceleme işin yalnızca yarısıdır. CQ-412'yi sonuna kadar takip et.",
      T6: "Herkese açık bir sertifikanın ne gerektirdiğini düşün. Örneklem için üç faktör sayısını ve proje sayısının log10'unu topla.",
      T7: "Her öğeyi diğer kayıtlarla karşılaştır. Ayrıca kimsenin kimliğinin belli olup olmadığını kontrol et.",
      T8: "Ortalama alma. Her adımda en zayıf halkayı al.",
      T9: "Bugün Seviye 3'ü hangi hedefler durduruyor? Önce oraya harca."
    },
    lesson: {
      T1: ["TMMi'de <b>hedefler zorunludur</b>. Uygulamalar onlara ulaşmanın beklenen yoludur ve kabul edilebilir bir alternatife izin verilir.",
           "Test organizasyonu, test yetkinliğinin sahibi olan gruptur. Birkaç biçimde olabilir: bağımsız bir test departmanı, bir test yetkinlik merkezi ya da bir test loncası.",
           "Hedef 1 üç şey bekler: organizasyon <b>tanımlanmıştır</b>, yönetim ona <b>bağlıdır</b> ve gerçekten <b>uygulanmaktadır</b>."],
      T2: ["Test eğitimi sağlamanın üç uygulaması vardır: eğitimi <b>vermek</b>, <b>kayıt</b> tutmak (katılım, sınav sonuçları, muafiyet gerekçeleri; iş atayanların erişebileceği biçimde) ve <b>etkinliğini değerlendirmek</b>.",
           "Uygulamalarında önemli zayıflıklar varsa bir hedef Kısmen Başarıldı olur."],
      T3: ["Üç farklı şey: standart süreci ve uyarlama kurallarını <b>oluşturmak</b> (Hedef 1), testi geliştirme yaşam döngüsüne <b>entegre etmek</b> ve bağlılık almak (Hedef 2) ve onu <b>yaygınlaştırmak</b>: kullanımı izlemek ve uyumu kontrol etmek (Hedef 3)."],
      T4: ["Fonksiyonel olmayan test risklerle başlar: önce onları <b>belirle</b>, sonra <b>analiz et</b> (olasılık, etki, öncelik, paydaşlarla uzlaşma, gereksinimlere bağlantı).",
           "Test yaklaşımı ve çıkış kriterleri bu riskleri izlemelidir."],
      T5: ["Akran İncelemelerinin iki hedefi vardır: bir inceleme <b>yaklaşımı</b> kurmak ve incelemeleri <b>yapmak</b>. Yapmak; incelemeyi, testçilerin test temelini kontrol etmesini ve bulunan sorunların <b>çözülmesini</b> kapsar.",
           "Büyük Ölçüde Başarıldı yalnızca zayıflıklar hedefin amacına ciddi zarar vermiyorsa verilebilir."],
      T6: ["<b>Resmî olmayan</b> bir değerlendirme olgunluk puanı vermez; yalnızca <b>resmî</b> bir değerlendirme verir. Resmî bir değerlendirme akredite bir Baş Değerlendirici ile en az bir akredite değerlendirici daha ve belgelerle desteklenen personel görüşmeleri gerektirir.",
           "Daha yüksek bir olgunluk seviyesi tüm alt seviyeleri kapsar.",
           "Asgari örneklem proje sayısı = 2 ile [alan sayısı + geliştirme yöntemi sayısı + proje büyüklüğü sayısı + log10(proje sayısı)] arasından büyük olan, normal yuvarlamayla. Burada log10(18) ≈ 1,26."],
      T7: ["Kanıt <b>nesnel</b> olmalı ve diğer kaynaklarla uyuşmalıdır. Görüşmelerin belgelerle desteklenmesi gerekir.",
           "Kaynaklar gizlidir: bir bulgu asla tek bir kişiyi işaret etmemelidir."],
      T8: ["Bir süreç alanı <b>en düşük hedefinin</b> puanını alır. Bir olgunluk seviyesi <b>en düşük süreç alanının</b> puanını alır.",
           "Bir seviyeye ancak kapsamdaki her süreç alanı Büyük Ölçüde ya da Tamamen Başarıldı ise ulaşılır."],
      T9: ["İyileştirmeleri şunlara göre önceliklendir: iş hedefleri, modelin aşamalı sırası (seviye atlamak yok), açık fayda, maliyet ve emek, risk azaltımı."]
    }
  },

  learningOutcomes: [
    { id: "LO1", text: "Beş TMMi Seviye 3 süreç alanının (TO, TTP, TPI, NFT, PR) amacını ve bir hedef (zorunlu) ile bir uygulama (beklenen) arasındaki farkı açıklamak." },
    { id: "LO2", text: "Bir vakadaki kanıtları (belgeler, görüşme notları, metrikler) doğru TMMi v2.0 süreç alanı, hedef ve uygulamasıyla eşleştirmek." },
    { id: "LO3", text: "Bir hedefi kanıtlara dayanarak TAMAR N/P/L/F ölçeğinde puanlamak, kısmi başarıyı tam başarıdan ayırmak ve puanı gerekçelendirmek." },
    { id: "LO4", text: "Resmî bir TAMAR değerlendirmesini (tür, ekip, kanıt, örneklem büyüklüğü) planlamak ve en zayıf halka kuralıyla süreç alanı ve olgunluk seviyesi puanlarını çıkarmak." },
    { id: "LO5", text: "Bütçe içinde, olgunluk seviyesini engelleyen hedefleri hedefleyen iyileştirmeleri önermek ve önceliklendirmek." }
  ],

  intro: {
    story: `
      <p>Akredite bir TMMi değerlendirme kuruluşu olan <b>Northgate Assurance</b>'ta <b>yardımcı değerlendiricisin</b>.
      Baş Değerlendiricin <b>Dr. Buse Morgan</b>, yeni bir müşteride kendisine yardım etmeni istedi.</p>
      <p><b>Pinecrest Health Tech</b>, 40 klinikte kullanılan, yapay zekâ destekli bir randevu ve triyaj uygulaması olan <b>CareQueue</b>'yu geliştiriyor.
      Pinecrest, Kasım 2025'te resmî olarak <b>TMMi Seviye 2</b> ile değerlendirildi.
      Şimdi CTO bir <b>Seviye 3</b> sertifikası istiyor, çünkü büyük bir hastane grubu bir ihalede bunu şart koşuyor.</p>
      <p>Bir ay önce bir şeyler ters gitti. <b>"Grip Pazartesisi"</b>nde (13 Ekim 2026) bir aşı kampanyası 180.000 hastaya SMS gönderdi.
      CareQueue sayfa başına 14 saniyeye kadar yavaşladı ve randevuların %22'si başarısız oldu.</p>
      <p>Görevin: masandaki kanıtları okumak, onları TMMi ile eşleştirmek, hedefleri puanlamak, değerlendirmeyi planlamak,
      olgunluk seviyesine karar vermek ve iyileştirmeler önermek. Buse her görevden sonra sana uzman cevabını gösterecek.</p>`,
    howToPlay: [
      "3 oda var: Oda 1 (K4 Organizasyon), Oda 2 (K5 İncelemeler ve Fonksiyonel Olmayan Test), Oda 3 (K6 Değerlendirme).",
      "Her oda farklı oynanır: masaları <b>ara</b>, olanları <b>yeniden kur</b> ve tanıkları sorgula, sonra <b>kurulun karşısına çık</b>.",
      "Bazı şüpheliler gerçeği esnetir. Hikâyelerini çürüten <b>ipucunu sun</b>.",
      "Sonra çıkarımlarını yap ve vakayı kapat. Gönderdikten sonra uzman cevabını ve gerekçesini görürsün. İhtiyacın olan her şey oyunun içinde.",
      "<b>Saha Rehberi</b> düğmesi her an kısa bir TMMi başvuru kartı açar.",
      "Önce kısa bir test (8 soru, yaklaşık 4 dakika). Aynı test sonda tekrar gelir; böylece ne öğrendiğini görürsün.",
      "Toplam süre: yaklaşık 35–45 dakika. İlerlemen bu tarayıcıda kaydedilir."
    ]
  },

  fieldGuide: `
    <h3>Bu oyunda kullanılan kelimeler</h3>
    <p><b>TMMi</b>, bir organizasyonun testinin ne kadar olgun olduğunu ölçen bir modeldir. <b>TAMAR</b> ise onu değerlendirmenin kural kitabıdır.
    Bir <b>süreç alanı</b>, testin bir konusudur (örneğin Akran İncelemeleri). Her birinin <b>hedefleri</b> (ulaşılması gerekenler) vardır ve her hedefin <b>uygulamaları</b> (ona ulaştıran olağan etkinlikler) vardır.</p>
    <h3>Bir dakikada TMMi</h3>
    <p>TMMi'nin 5 olgunluk seviyesi vardır. Seviye 1'de süreç alanı yoktur. Her üst seviyenin süreç alanları (PAs) vardır.
    Üst seviye alt seviyeleri kapsar: Seviye 3'e ulaşmak için Seviye 2'ye de ulaşılmış olmalıdır (TAMAR p.8, 2.2.2.2).
    Seviye 4 ve 5 bu materyalin dışındadır.</p>
    <p><b>Zorunlu olan tek bileşen hedeflerdir.</b> Uygulamalar beklenen bileşenlerdir: uygulamalar ya da kabul edilebilir alternatifleri yerindeyse
    hedefe ulaşılmış olur. Alt uygulamalar ve örnek iş ürünleri yalnızca bilgilendiricidir
    (TMMi p.21; "TMMi bir kontrol listesi değildir", p.15).</p>

    <h3>Seviye 3 "Tanımlı" süreç alanları (TMMi p.72)</h3>
    <div class="fg-pa"><b>3.1 Test Organizasyonu (TO)</b> — p.73–81<br>
      Amaç: organizasyon genelinde test yetkinliği oluşturan ve test süreci iyileştirmeyi yöneten, yetenekli test profesyonellerinden bir grup kurmak.<br>
      G1 Bir Test Organizasyonu Kurmak · G2 Test Uzmanları için Test İşlevleri Kurmak · G3 Test Kariyer Yolları Kurmak · G4 Test Süreci İyileştirmelerini Belirlemek, Planlamak ve Uygulamak</div>
    <div class="fg-pa"><b>3.2 Test Eğitim Programı (TTP)</b> — p.82–86<br>
      Amaç: insanların test görev ve rollerini etkili ve verimli yapabilmesi için bir eğitim programı.<br>
      G1 Bir Test Eğitim Kapasitesi ve Kurumsal Test Eğitim Planı Oluşturmak · G2 Test Eğitimi Sağlamak</div>
    <div class="fg-pa"><b>3.3 Test Süreci ve Entegrasyonu (TPI)</b> — p.87–94<br>
      Amaç: kurumsal test süreçlerini ve varlıklarını kurmak, sürdürmek, yaygınlaştırmak ve testi geliştirme yaşam döngüsüyle entegre etmek (erken katılım).<br>
      G1 Kurumsal Test Sürecini ve Test Süreci Varlıklarını Geliştirmek · G2 Kurumsal Test Sürecini Geliştirme Yaşam Döngüsü Modeliyle Entegre Etmek · G3 Kurumsal Test Sürecini ve Test Süreci Varlıklarını Yaygınlaştırmak</div>
    <div class="fg-pa"><b>3.4 Fonksiyonel Olmayan Test (NFT)</b> — p.95–102<br>
      Amaç: fonksiyonel olmayan ürün risklerine dayanarak fonksiyonel olmayan testi planlamaya, tasarıma ve koşuma dahil etmek.<br>
      G1 Fonksiyonel Olmayan Ürün Risk Değerlendirmesi Yapmak · G2 Fonksiyonel Olmayan Test Yaklaşımı Kurmak · G3 Fonksiyonel Olmayan Test Analizi ve Tasarımı Yapmak · G4 Fonksiyonel Olmayan Test Gerçekleştirimi Yapmak · G5 Fonksiyonel Olmayan Test Koşumu Yapmak</div>
    <div class="fg-pa"><b>3.5 Akran İncelemeleri (PR)</b> — p.103–106<br>
      Amaç: seçilen iş ürünlerindeki hataları erken ve verimli biçimde bulmak ve çözmek.<br>
      G1 Bir Akran İncelemesi Yaklaşımı Kurmak · G2 Akran İncelemeleri Yapmak</div>

    <h3>TAMAR puanlama ölçeği (TAMAR p.13–15)</h3>
    <table class="fg-table">
      <tr><th>N</th><td>Başarılamadı</td><td>çok az kanıt ya da hiç yok; uygulama %0–15</td></tr>
      <tr><th>P</th><td>Kısmen Başarıldı</td><td>bir miktar kanıt; eksik, yaygın değil ya da tutarsız; &gt;%15–50</td></tr>
      <tr><th>L</th><td>Büyük Ölçüde Başarıldı</td><td>önemli kanıt; sistematik ve yaygın, yalnızca küçük zayıflıklar; &gt;%50–85</td></tr>
      <tr><th>F</th><td>Tamamen Başarıldı</td><td>tutarlı ve ikna edici kanıt; belirgin zayıflık yok; &gt;%85–100</td></tr>
    </table>
    <p>Yüzdeler yalnızca uygulamalar için geçerlidir. Bir hedef, uygulamalarından ortalamayla değil muhakemeyle puanlanır.
    Bir hedef en düşük uygulamasından <i>daha yüksek</i> puanlanırsa açık bir gerekçe yazılmalıdır (p.14–15).
    <b>Süreç alanı = en düşük hedef. Olgunluk seviyesi = en düşük süreç alanı.</b> Kapsamdaki tüm süreç alanları L ya da F olduğunda seviyeye ulaşılır (p.15).</p>`,

  evidence: [
    { id: "E1", title: "Test Yetkinlik Merkezi Tüzüğü v1.2",
      body: `<p><b>Pinecrest Health Tech — Test Yetkinlik Merkezi (TCC) Tüzüğü v1.2</b><br>
      Onaylayan ve imzalayan: Cem Çelik, CTO — 14 Mart 2025</p>
      <ul>
        <li><b>Model:</b> Test yetkinlik merkezi + test loncası. Testçiler günlük olarak ürün ekiplerinin içinde çalışır ve aynı zamanda TCC loncasına üyedir.</li>
        <li><b>Görevler:</b> standart test sürecinin ve şablonlarının sahibi olmak; test otomasyon stratejisini tanımlamak; ekiplere koçluk yapmak; test süreci iyileştirmeyi yürütmek.</li>
        <li><b>Raporlama hattı:</b> TCC Müdürü (Selin Kaya) doğrudan CTO'ya raporlar.</li>
        <li><b>Kadro:</b> 3 tam zamanlı (müdür, test mimarı, otomasyon lideri). Yıllık bütçe onaylandı.</li>
      </ul>
      <p><i>Ek:</i> TCC uygulama durum raporları, 2026 Ç1–Ç3. 12 uygulama eyleminin 11'i kapandı; açık eylemin ("kariyer yolu çerçevesi") bir sahibi ve teslim tarihi var.</p>` },
    { id: "E2", title: "E-posta — Mühendislik Başkanı",
      body: `<p><b>Kimden:</b> Mert Aydın, Mühendislik Başkanı<br><b>Kime:</b> Değerlendirme ekibi<br><b>Tarih:</b> 2 Kasım 2026</p>
      <p>"Açıkçası Test Organizasyonu'ndan kalacağımızı düşünüyorum. Hiç bağımsız bir test departmanı kurmadık —
      testçilerimiz ekiplerin içinde oturuyor. Siz başlamadan önce hemen ayrı bir test departmanı mı kursak?"</p>` },
    { id: "E3", title: "Görüşme — testçi (T-2, Randevu ekibi)",
      body: `<p><b>Görüşülen kodu:</b> T-2 (testçi, Randevu ekibi). İsimler kaydedilmez.</p>
      <p>"Her gün kendi ekibimde çalışıyorum. TCC iki haftada bir lonca toplantısı yapıyor. TCC bize test planı şablonunu
      ve otomasyon yönergelerini verdi; mimar da geçen bahar ekibimize koçluk yaptı. Yeni bir regresyon kontrol listesi önerdiğimde
      TCC onu inceledi ve varlık kütüphanesine ekledi."</p>` },
    { id: "E4", title: "Eğitim kaydı — Risk Tabanlı Test kursu 2026",
      body: `<p><b>TrainingLog_2026.xlsx</b> (eğitmenin kişisel sürücüsünde tutuluyor)</p>
      <table class="ev-table">
        <tr><th>Kalem</th><th>Değer</th></tr>
        <tr><td>Kurs</td><td>Risk Tabanlı Test (Mart–Haziran 2026), kurumsal eğitim planından</td></tr>
        <tr><td>Hedeflenen testçi</td><td>16</td></tr>
        <tr><td>Katılan</td><td>14</td></tr>
        <tr><td>Muaf tutulan</td><td>2 — sütunda "muaf" yazıyor, gerekçe yok</td></tr>
        <tr><td>Kaydedilen sınav sonuçları</td><td>14 kişiden 9'u ("5 tanesi henüz yüklenmedi")</td></tr>
        <tr><td>Kurs değerlendirme formları</td><td>14 toplandı, ortalama 4,6 / 5</td></tr>
        <tr><td>Eğitim sonrası değerlendirme</td><td><i>(boş sütun)</i></td></tr>
        <tr><td>Ekip liderleriyle / yetkinlik matrisiyle paylaşıldı mı</td><td>Hayır</td></tr>
      </table>` },
    { id: "E5", title: "Genel toplantı slaytı — Kalite Güvence Başkanı",
      body: `<div class="slide"><div class="slide-h">Ç3'te Kalite ⭐</div>
      <div class="slide-b">Eğitim: <b>testçilerin %100'ü eğitildi!</b><br>Memnuniyet 4,6 / 5 🎉</div></div>
      <p class="muted">2026 Ç3 genel toplantısında sunuldu.</p>` },
    { id: "E6", title: "Kurumsal Test Eğitim Planı 2026",
      body: `<p>Sahibi: TCC. İK ve ekip liderleriyle gözden geçirildi, Ocak 2026.</p>
      <ul><li>Ç1–Ç2: Risk Tabanlı Test (tüm testçiler)</li>
      <li>Ç3: Keşif testi senaryoları (tüm testçiler + ürün sahipleri)</li>
      <li>Ç4: Performans testinin temelleri (testçiler + arka uç geliştiricileri) — <i>planlandı, henüz verilmedi</i></li></ul>
      <p>Toplanacak veriler: katılım, sınav sonucu, değerlendirme formu, 6 hafta sonra ekip lideri tarafından eğitim sonrası kontrol.</p>` },
    { id: "E7", title: "Entegre Teslimat Yaşam Döngüsü (IDL) v2.0",
      body: `<p><b>Onaylayanlar:</b> Mühendislik Başkanı ve her iki Ürün Direktörü. 12 Şubat 2026 tarihli inceleme kaydı, yorumlar kapandı.</p>
      <ul>
        <li>Testçiler her iş listesi iyileştirme (refinement) oturumuna katılır.</li>
        <li>Hazır Tanımı: kabul kriterleri bir testçi tarafından incelenir.</li>
        <li>Her aşama için giriş ve çıkış kriterleri tanımlıdır (iyileştirme → geliştirme → test → sürüm).</li>
        <li>Uyarlama: süreçten sapması gereken bir ekip, TCC tarafından onaylanan bir <b>muafiyet formu</b> doldurur.</li>
      </ul>` },
    { id: "E8", title: "Refinement katılım ve muafiyet kaydı (Tem–Eki 2026)",
      body: `<table class="ev-table">
        <tr><th>Ekip</th><th>Refinement'ta testçi var mı</th></tr>
        <tr><td>Randevu</td><td>12 oturumun 11'i</td></tr>
        <tr><td>Ödemeler</td><td>12 / 12</td></tr>
        <tr><td>Mobil</td><td>12 oturumun 11'i</td></tr>
        <tr><td>Klinik Yönetimi</td><td>12 / 12</td></tr>
        <tr><td>Triage-AI</td><td>6 sprintin 5'inde testçi "kod tamamlandı" sonrasında katılıyor</td></tr>
      </table>
      <p>Muafiyet kaydı: Triage-AI hiç muafiyet formu doldurmamış.<br>
      TCC süreç uyum kontrolü: son olarak Ocak 2026'da yapıldı. O zamandan beri yok.</p>` },

    { id: "E9", title: "Fonksiyonel olmayan ürün risk kaydı v0.3",
      body: `<p><b>CareQueue — fonksiyonel olmayan riskler.</b> Yazan: Yiğit Yıldız (geliştirme lideri), 2 Mayıs 2026. Durum: <i>taslak, incelenmedi</i>.</p>
      <table class="ev-table">
        <tr><th>Risk</th><th>Seviye</th><th>Not</th></tr>
        <tr><td>Hasta verilerinin güvenliği</td><td>Yüksek</td><td>sağlık verisi, mevzuat</td></tr>
        <tr><td>Yaşlı hastalar için kullanılabilirlik</td><td>Orta</td><td>—</td></tr>
        <tr><td>Yoğun randevu altında performans</td><td>Düşük</td><td>"bulut otomatik ölçekleme halleder"</td></tr>
      </table>
      <p>Olasılık ya da etki sütunu yok. Gereksinimlere bağlantı yok. Klinik operasyonlarına ve bir performans uzmanına danışılmadı.</p>` },
    { id: "E10", title: "INC-2291 — \"Grip Pazartesisi\"",
      body: `<p><b>Tarih:</b> 13 Ekim 2026, 09:00–09:47</p>
      <ul><li>180.000 hastaya kampanya SMS'i → 3.200 eşzamanlı kullanıcı.</li>
      <li>p95 yanıt süresi 14,2 sn; randevuların %22'si 47 dakika boyunca başarısız oldu.</li>
      <li>Kök neden: veritabanı bağlantı havuzu sınırı ve hız sınırlamasının olmaması. Otomatik ölçekleme uygulama sunucusu ekledi ama darboğaz veritabanıydı.</li></ul>` },
    { id: "E11", title: "CareQueue R7 test planı — fonksiyonel olmayan bölüm",
      body: `<ul>
        <li><b>Güvenlik:</b> CI hattında statik analiz (SAST); yılda bir harici sızma testi. Çıkış kriteri: açık kritik/yüksek güvenlik açığı sıfır.</li>
        <li><b>Performans:</b> "sürümden önce 50 sanal kullanıcıyla duman yük testi". Çıkış kriterleri: <i>tanımlanmamış</i>.</li>
        <li><b>Kullanılabilirlik:</b> kapsam dışı (gerekçe verilmemiş).</li>
      </ul>` },
    { id: "E12", title: "Akran incelemesi prosedürü v1.4 (Confluence)",
      body: `<ul>
        <li>Her pull request en az bir onaylayan kod incelemesi gerektirir.</li>
        <li>Kullanıcı hikâyeleri refinement'ta INVEST kontrol listesiyle incelenir; testçiler test edilebilirliği kontrol eder.</li>
        <li>İnceleme türü ve derinliği hikâyenin risk sınıfına göre seçilir (ürün risk kaydından). Bir inceleme bir riski karşılıyorsa dinamik test yaklaşımı buna göre ayarlanır.</li>
        <li>Adımlar: planlama, hazırlık, toplantı, yeniden işleme, takip. Sorun kaydı şablonu sağlanmıştır.</li>
      </ul>` },
    { id: "E13", title: "İnceleme panosu 2026 Ç3",
      body: `<ul><li>Birleştirilen 1.240 pull request — <b>%96</b>'sı en az 1 inceleyici tarafından onaylandı; ortanca inceleme süresi 4 sa.</li>
      <li>Refinement'ta 58 kullanıcı hikâyesi incelendi.</li>
      <li>Testçiler tarafından 20 test edilebilirlik hatası kaydedildi.</li></ul>` },
    { id: "E14", title: "İnceleme sorun kaydından alıntı",
      body: `<p><b>CQ-412 "Randevu API hız sınırı"</b> — testçi yorumu, 2 Eylül 2026:<br>
      "'Sistem tepe yükü kaldırmalı' kabul kriteri test edilemez. Hangi yük? Hangi yanıt süresi?"<br>
      Durum: <b>Açık</b>, sahibi yok. Hikâye 9 Eylül 2026'da <b>Bitti</b> durumuna taşındı.</p>
      <p>Ç3'teki 20 test edilebilirlik hatasının özeti: 14'ü çözüldü, <b>6'sı açık ve sahipsiz</b> (CQ-412 dahil).</p>` },

    { id: "E15", title: "Değerlendirme talebi — CTO",
      body: `<p><b>Kimden:</b> Cem Çelik, CTO (Değerlendirme Sponsoru)</p>
      <p>"Şubat 2027'deki hastane ihalesinden önce herkese açık bir TMMi Seviye 3 sertifikasına ihtiyacımız var.
      Seviye 2 sertifikamız Kasım 2025 tarihli. Lütfen değerlendirmeyi planlayın. Görüşmeleri Selin Kaya düzenleyecek."</p>` },
    { id: "E16", title: "Organizasyon birimi bilgileri",
      body: `<table class="ev-table">
        <tr><th>Faktör</th><th>Değer</th></tr>
        <tr><td>Alanlar</td><td>2 (Hasta uygulamaları, Klinik arka ofis)</td></tr>
        <tr><td>Geliştirme yöntemleri</td><td>2 (Scrum, Kanban)</td></tr>
        <tr><td>Proje büyüklükleri</td><td>2 (Küçük, Orta)</td></tr>
        <tr><td>Son 12 ayda teslim edilen proje</td><td>18</td></tr>
        <tr><td>Lokasyon</td><td>1</td></tr>
      </table>` },
    { id: "E17", title: "Görüşme — Kalite Güvence Başkanı (Q-1)",
      body: `<p><b>Görüşülen kodu:</b> Q-1.</p>
      <p>"Bütün testçilerimiz eğitimli ve her ekip yaşam döngüsünü izliyor. Bunu yazabilirsiniz — ben Kalite Güvence Başkanıyım."</p>` }
  ],

  rooms: [
    { id: 1, title: "Oda 1 — Organizasyon ve test süreci altyapısı",
      intro: `<p>Seviye 3, organizasyon çapında bir test yapma biçimi kurar. Bu odada üç süreç alanına bakıyorsun:
      <b>Test Organizasyonu</b> (test yetkinliğinin sahibi kim), <b>Test Eğitim Programı</b> (insanlar nasıl öğreniyor) ve
      <b>Test Süreci ve Entegrasyonu</b> (yaşam döngüsüyle entegre edilmiş ve gerçekten yaygınlaştırılmış tek bir standart süreç).</p>` },
    { id: 2, title: "Oda 2 — İncelemeler ve fonksiyonel olmayan test",
      intro: `<p>Seviye 3 aynı zamanda <b>hataları erken bulmak</b> ve ürünün yalnızca <b>ne</b> yaptığını değil, <b>nasıl</b> çalıştığını test etmek demektir.
      Bu odada <b>Fonksiyonel Olmayan Test</b>'e ve <b>Akran İncelemeleri</b>'ne bakıyorsun — ve Grip Pazartesisi'nin neden yaşandığını buluyorsun.</p>` },
    { id: 3, title: "Oda 3 — Değerlendirme ve iyileştirme (TAMAR)",
      intro: `<p>Artık bir değerlendirici gibi çalışıyorsun. Resmî bir değerlendirme planlıyor, kanıtın yeterince iyi olup olmadığını kontrol ediyor,
      puanları bir olgunluk seviyesinde topluyor ve bütçe içinde iyileştirmeler seçiyorsun.
      Tüm kurallar <b>TAMAR Sürüm 1.3</b>'ten gelir.</p>` }
  ],

  tasks: [
    { id: "T1", title: "Pinecrest'in bir test organizasyonu var mı?",
      tmmi: { pa: "3.1 Test Organizasyonu" },
      brief: `<b>E1</b>, <b>E2</b> ve <b>E3</b>'ü oku. Mühendislik Başkanı, Pinecrest'in Test Organizasyonu'ndan kalacağını düşünüyor. <b>"Bir Test Organizasyonu Kurmak"</b> hedefini puanla ve en iyi gerekçeyi seç.`,
      parts: [
        { id: "t1r", label: 'Test Organizasyonu, Hedef 1: "Bir Test Organizasyonu Kurmak"', desc: "Test becerilerinin sahibi olan bir grup var mı ve gerçekten çalışıyor mu?",
          explain: "F — test organizasyonu tanımlanmış (P1.1), üst yönetim tarafından taahhüt edilmiş (P1.2) ve durum raporlarıyla uygulanmış (P1.3)." },
        { id: "t1w", prompt: "Puanına en iyi uyan gerekçe hangisi?",
          options: [
            { id: "a", text: "TMMi Seviye 3 bağımsız bir test departmanı gerektirir. Pinecrest'te yok, bu yüzden G1 Başarılamadı." },
            { id: "b", text: "Tüzük var ama testçiler ekiplerine raporluyor, bu yüzden test organizasyonu gerçek değil." },
            { id: "c", text: "Loncası olan bir test yetkinlik merkezi kabul gören bir modeldir. Tanımlanmış, CTO tarafından imzalanmış ve uygulanıyor (durum raporları, lonca toplantıları, koçluk)." },
            { id: "d", text: "Tüzük iyi ama Pinecrest yine de garanti olsun diye ayrı bir test departmanı kurmalı." }
          ],
          explain: "TMMi bu süreç alanının sık yanlış anlaşıldığını söyler: bağımsız bir test departmanı yalnızca bir seçenektir. Bir test yetkinlik merkezi ya da lonca da uyumludur." }
      ],
      why: `<p>TMMi, pek çok kişinin Test Organizasyonu'nu "bağımsız bir test departmanına ihtiyacın var" diye yanlış okuduğu konusunda uyarır.
      Bu yalnızca bir seçenektir. Bir <b>test yetkinlik merkezi</b> ya da bir <b>test loncası</b> da uyumludur ve Çevik ortamlarda çoğu zaman tercih edilir.
      Testçiler her gün ekiplerde oturup yine de test organizasyonuna ait olabilir (p.73).</p>
      <p>Kanıt, G1'in üç uygulamasını da kapsar: tüzük türü, görevleri, raporlama hattını ve kadroyu tanımlar (<b>P1.1</b>, p.74–75);
      CTO imzalamış ve bütçe onaylamış (<b>P1.2</b>, p.75); durum raporları ve lonca bunun işlediğini gösterir (<b>P1.3</b>, p.75).
      E3, E1'i farklı bir rolden doğrular. Sahibi olan tek bir açık eylem önemsiz bir zayıflıktır, bu yüzden en iyi puan <b>F</b>'dir.</p>` },

    { id: "T2", title: "\"%100 eğitildi\" — eğitim gerçekten sağlanıyor mu?",
      tmmi: { pa: "3.2 Test Eğitim Programı" },
      brief: `<b>E4</b>, <b>E5</b> ve <b>E6</b>'yı oku. <b>"Test Eğitimi Sağlamak"</b> hedefinin her uygulamasını puanla, sonra hedefi bütün olarak puanla.`,
      parts: [
        { id: "t2p1", label: "P2.1 Test eğitimini vermek",
          explain: "F — kurs seçilen kişilere planlandığı gibi verildi; değerlendirme formları toplandı; muafiyete izin verilir (p.85)." },
        { id: "t2p2", label: "P2.2 Test eğitimi kayıtlarını oluşturmak",
          explain: "P — katılım kaydedilmiş, ama 5 kişinin sınav sonucu eksik, muafiyetlerin gerekçesi yok ve kayıtlar iş atamaları için erişilebilir değil, kişisel bir sürücüde duruyor (p.86, alt uygulamalar 2, 3, 5)." },
        { id: "t2p3", label: "P2.3 Test eğitiminin etkinliğini değerlendirmek",
          explain: "P — yalnızca memnuniyet formları ve bazı sınavlar var. Planlanan eğitim sonrası kontrol boş ve programın etkinliği hiç değerlendirilmemiş (p.86)." },
        { id: "t2g", label: 'Test Eğitim Programı, Hedef 2: "Test Eğitimi Sağlamak" (genel puan)', desc: "Üç uygulama birlikte düşünüldüğünde eğitim gerçekten sağlanıyor mu?",
          explain: "P — bir uygulama güçlü, ikisinde önemli zayıflıklar var. Destekleyen uygulamaların çoğu P, bu yüzden hedef Kısmen Başarıldı (TAMAR p.14)." }
      ],
      why: `<p>Bir kursu vermek üç uygulamadan yalnızca biridir. G2 ayrıca <b>kayıtlar</b> (kim katıldı, sınav sonuçları,
      <i>gerekçeli</i> muafiyetler, iş atayan kişilerin erişebileceği biçimde — p.86) ve bir <b>etkinlik değerlendirmesi</b> ister
      (eğitim insanların işini iyileştirdi mi? program etkili mi? — p.86).</p>
      <p>E5'teki slayt "%100 eğitildi" diyor, ama kayıtlara göre 16 kişiden 14'ü katılmış ve 2'si gerekçesiz muaf tutulmuş.
      4,6'lık memnuniyet puanı insanların kursu sevdiğini söyler, işe yaradığını değil. E6'daki plan 6 hafta sonra bir eğitim sonrası
      kontrol bile vaat ediyordu — o sütun boş.</p>
      <p>TAMAR: destekleyen uygulamaları önemli zayıflıklar gösterdiğinde, tipik olarak çoğu P ya da L olduğunda hedef <b>P</b> olur (p.14).
      Burada: F, P, P → <b>P</b>.</p>` },

    { id: "T3", title: "Harika bir yaşam döngüsü belgesi — ama kullanılıyor mu?",
      tmmi: { pa: "3.3 Test Süreci ve Entegrasyonu" },
      brief: `<b>E7</b> ve <b>E8</b>'i oku. Her bulguyu kanıtı olduğu TPI hedefi ve uygulamasıyla eşleştir. Sonra zayıflığın nerede olduğuna karar ver.`,
      parts: [
        { id: "t3m", prompt: "Her bulguyu bir uygulamayla eşleştir",
          items: [
            { id: "f1", text: "IDL v2.0, testçilerin refinement'a katıldığını söylüyor ve her aşama için giriş/çıkış kriterleri tanımlıyor." },
            { id: "f2", text: "IDL inceleme kaydı Mühendislik Başkanı ve her iki Ürün Direktörü tarafından imzalanmış." },
            { id: "f3", text: "IDL'de bir uyarlama kuralı var: sapmalar TCC onaylı bir muafiyet formu gerektiriyor." },
            { id: "f4", text: "Triage-AI'da testçinin geç katılması 5 sprint boyunca fark edilmedi." },
            { id: "f5", text: "Son TCC süreç uyum kontrolü Ocak 2026'daydı." }
          ],
          targets: [
            { id: "g1p13", text: "G1 · P1.3 Uyarlama kriterleri ve yönergeleri geliştirmek ve kullanmak (p.89–90)" },
            { id: "g2p21", text: "G2 · P2.1 Entegre bir yaşam döngüsü modeli geliştirmek (p.91)" },
            { id: "g2p22", text: "G2 · P2.2 Entegre yaşam döngüsü modelini incelemek ve taahhüt almak (p.91)" },
            { id: "g3p32", text: "G3 · P3.2 Yaygınlaştırmayı izlemek (p.92–93)" },
            { id: "g3p33", text: "G3 · P3.3 Süreç uyumunu değerlendirmek (p.93)" }
          ],
          explain: "f1→P2.1, f2→P2.2, f3→P1.3, f4→P3.2, f5→P3.3." },
        { id: "t3w", prompt: "Zayıflık nerede?",
          options: [
            { id: "a", text: "G2 Başarılamadı, çünkü bir ekip yaşam döngüsü modelini görmezden geliyor." },
            { id: "b", text: "G2 iyi destekleniyor (model tanımlı ve taahhüt edilmiş). Zayıflık G3'te: yaygınlaştırma izlenmiyor ve uyum değerlendirilmiyor." },
            { id: "c", text: "G2 ve G3'ün ikisi de Tamamen Başarıldı, çünkü yaşam döngüsü belgesi onaylanmış." },
            { id: "d", text: "Zayıflık yok — yaşam döngüsü entegrasyonu bir Seviye 2 konusu, yani kapsam dışı." }
          ],
          explain: "Modele sahip olmak ve onu taahhüt etmek G2'dir. Ekiplerin onu gerçekten kullandığından emin olmak G3'tür." }
      ],
      why: `<p>TPI üç şeyi ayırır. <b>G1</b> standart süreci ve varlıkları, uyarlama kuralları ve muafiyetler dahil, oluşturur (P1.3, p.89–90).
      <b>G2</b> testi yaşam döngüsüne entegre eder ve taahhüt alır (P2.1, P2.2, p.91). <b>G3</b> onu yaygınlaştırır ve insanların
      gerçekten kullandığını kontrol eder: sapmaları gerekçelendirmek için uyarlamanın kullanımı dahil yaygınlaştırmayı izler (P3.2, p.92–93) ve süreç uyumunu değerlendirir (P3.3, p.93).</p>
      <p>Onaylı bir belge G2'nin kanıtıdır, G3'ün değil. Beş ekipten biri muafiyet olmadan sapıyor ve kimse fark etmemiş,
      çünkü uyum kontrolü ocaktan beri yapılmamış. Bu yüzden bulgu <b>G3</b>'e aittir. Bu bir yaygınlık zayıflığıdır
      (5 ekipten 1'i), bu yüzden Buse daha sonra TPI G3'ü N değil <b>L</b> olarak puanlar.</p>` },

    { id: "T4", title: "Grip Pazartesisi neden yaşandı?",
      tmmi: { pa: "3.4 Fonksiyonel Olmayan Test" },
      brief: `<b>E9</b>, <b>E10</b> ve <b>E11</b>'i oku. Gerçek bir zayıflık gösteren uygulamaları seç. Sonra Fonksiyonel Olmayan Test'in ilk iki hedefini (risk değerlendirmesi ve test yaklaşımı) puanla.`,
      parts: [
        { id: "t4m", prompt: "Hangi uygulamalar zayıflık gösteriyor? (uyanların hepsini seç)",
          options: [
            { id: "p11", text: "P1.1 Fonksiyonel olmayan ürün risklerini belirlemek" },
            { id: "p12", text: "P1.2 Fonksiyonel olmayan ürün risklerini analiz etmek (olasılık, etki, öncelik, paydaş uzlaşması)" },
            { id: "p22", text: "P2.2 Fonksiyonel olmayan test yaklaşımını tanımlamak" },
            { id: "p23", text: "P2.3 Fonksiyonel olmayan çıkış kriterlerini tanımlamak" },
            { id: "p52", text: "P5.2 Fonksiyonel olmayan test olaylarını raporlamak" }
          ],
          explain: "P1.2, P2.2 ve P2.3. Risk belirlenmiş (P1.1 yerinde) ama kötü analiz edilmiş; yaklaşım ve çıkış kriterleri tepe yükü kapsamıyor. INC-2291 bir üretim olayıdır, P5.2 aleyhine kanıt değildir." },
        { id: "t4g1", label: 'Fonksiyonel Olmayan Test, Hedef 1: "Fonksiyonel olmayan ürün risklerini değerlendirmek"', desc: "Riskleri (hız, güvenlik, kullanılabilirlik) buldular mı ve ne kadar ciddi olduklarını düzgünce değerlendirdiler mi?",
          explain: "P — riskler listelenmiş (P1.1 büyük ölçüde), ama olasılık ve etki için analiz edilmemiş, gereksinimlere izlenmemiş ve paydaşlarla uzlaşılmamış (P1.2 zayıf)." },
        { id: "t4g2", label: 'Fonksiyonel Olmayan Test, Hedef 2: "Fonksiyonel olmayan test yaklaşımı kurmak"', desc: "Bu riskleri nasıl test edeceklerine ve testin ne zaman yeterli olduğuna karar verdiler mi?",
          explain: "P — güvenliğin iyi bir yaklaşımı ve çıkış kriteri var, ama performansta yalnızca 50 kullanıcılık bir duman testi var ve çıkış kriteri yok." }
      ],
      why: `<p>Performans risk listesinde <i>vardı</i>, yani belirleme yapılmış (P1.1, p.96). Başarısızlık <b>analizde</b> (P1.2, p.97):
      bir geliştirici bulut yüzünden onu "Düşük" olarak puanlamış; olasılık ya da etki yok, gereksinimlere bağlantı yok ve klinik operasyonları
      ya da bir performans uzmanı gibi paydaşlarla inceleme yok. Kayıt hâlâ taslak.</p>
      <p>Risk düşük puanlandığı için <b>yaklaşımda</b> (P2.2, p.97–98) yalnızca 50 kullanıcılık bir duman testi var; oysa gerçek tepe noktası 3.200 kullanıcı.
      TMMi performans verimliliği için yük, stres ve hacim testini listeler. Ve <b>performans çıkış kriteri yok</b> (P2.3, p.98);
      örneğin ortalama yanıt süresi. Öte yandan güvenlik iyi ele alınmış — bu yüzden her iki hedef de N değil <b>P</b>.</p>` },

    { id: "T5", title: "Pull request'lerin %96'sı incelendi — iş tamam mı?",
      tmmi: { pa: "3.5 Akran İncelemeleri" },
      brief: `<b>E12</b>, <b>E13</b> ve <b>E14</b>'ü oku. Akran İncelemeleri'nin iki hedefini (bir inceleme yaklaşımına sahip olmak ve incelemeleri yapmak) puanla, sonra en güçlü bulguyu seç.`,
      parts: [
        { id: "t5g1", label: 'Akran İncelemeleri, Hedef 1: "Bir akran incelemesi yaklaşımı kurmak"', desc: "İncelemelerin nasıl yapılacağına karar verip bunu yazdılar mı?",
          explain: "F — prosedürler, kontrol listeleri, adımlar, iş ürünlerinin ve inceleme türlerinin risk tabanlı seçimi ve dinamik test yaklaşımıyla koordinasyon yerinde." },
        { id: "t5g2", label: 'Akran İncelemeleri, Hedef 2: "Akran incelemeleri yapmak"', desc: "İncelemeler gerçekten yapılıyor mu ve buldukları sorunlar düzeltiliyor mu?",
          explain: "P — incelemeler yapılıyor (P2.1) ve testçiler test temelini inceliyor (P2.2), ama sorunlar çözülmüyor (P2.3). Çözülmemiş CQ-412 doğrudan Grip Pazartesisi'ne yol açtı, yani zayıflık hedefin amacını vuruyor." },
        { id: "t5w", prompt: "Rapor için en güçlü bulgu hangisi?",
          options: [
            { id: "a", text: "Güçlü yön: pull request'lerin %96'sı onaylanıyor, dolayısıyla akran incelemeleri tamamen kurumsallaşmış." },
            { id: "b", text: "Zayıflık: incelemelerde bulunan sorunlar iş ilerlemeden önce çözülmüyor (20 test edilebilirlik hatasından 6'sı açık; CQ-412 açık bir sorunla Bitti olarak kapatılmış)." },
            { id: "c", text: "Zayıflık: akran incelemesi prosedürü yok." },
            { id: "d", text: "Zayıflık: testçiler kullanıcı hikâyelerini incelemiyor." }
          ],
          explain: "Sorun bulmak G2'nin yalnızca yarısıdır. P2.3 onları çözmeyi ve tüm sorunların ve eylem maddelerinin ele alındığını doğrulamayı gerektirir." }
      ],
      why: `<p>G1 güçlü: E12'de prosedürler ve destekleyici materyaller (P1.1, p.104), iş ürünlerinin ve inceleme türünün riske göre seçimi ve
      dinamik test yaklaşımıyla koordinasyon (P1.2, p.104–105) var.</p>
      <p>G2 için incelemeler yapılıyor (P2.1, p.105) ve testçiler kullanıcı hikâyelerini test edilebilirlik açısından inceliyor — tam da sorunu bulmuşlar (P2.2, p.105–106).
      Ama <b>P2.3 "Akran incelemelerinde belirlenen sorunları çözmek"</b> (p.106) zayıf: test edilebilirlik hatalarının %30'u açık ve sahipsiz, CQ-412 ise
      sorunu açıkken kapatılmış. Akran incelemelerinin amacı hataları erken <i>bulmak ve çözmektir</i> (p.103).</p>
      <p>F, F, P uygulamaları "L" gibi görünebilir. Ama TAMAR L'ye yalnızca zayıflıkların <b>hedefin amacı üzerinde önemli bir olumsuz etkisi yoksa</b> izin verir (p.14).
      Burada çözülmemiş sorun bir üretim kesintisine yol açtı, bu yüzden değerlendiriciler onu önemli sayar → <b>P</b>. Bu matematik değil, muhakemedir (TAMAR p.34).</p>` },

    { id: "T6", title: "Değerlendirmeyi planla",
      tmmi: { pa: "TAMAR — Planlama ve Ek 1" },
      brief: `<b>E15</b> ve <b>E16</b>'yı oku. Beş planlama sorusunu cevapla.`,
      parts: [
        { id: "t6a", prompt: "1. Hangi tür değerlendirme?",
          options: [
            { id: "a", text: "Resmî olmayan — daha hızlı ve ucuz, yine de bir olgunluk seviyesi verir." },
            { id: "b", text: "Resmî — TMMi'ye göre olgunluk puanını yalnızca resmî bir değerlendirme verebilir." }
          ],
          explain: "Sponsorun herkese açık bir sertifikaya ihtiyacı var. Olgunluk puanını yalnızca resmî bir değerlendirme verir (TAMAR p.6–7)." },
        { id: "t6b", prompt: "2. Asgari değerlendirme ekibi?",
          options: [
            { id: "a", text: "Deneyimli tek bir değerlendirici" },
            { id: "b", text: "Tek başına akredite bir Baş Değerlendirici" },
            { id: "c", text: "Akredite bir Baş Değerlendirici + en az bir akredite değerlendirici daha" },
            { id: "d", text: "Pinecrest'in kendi kalite ekibinden üç kişi" }
          ],
          explain: "Resmî: akredite Baş Değerlendirici artı en az bir akredite değerlendirici daha; ekip en az 2 kişi (TAMAR p.7–8)." },
        { id: "t6c", prompt: "3. Hangi kanıt zorunlu?",
          options: [
            { id: "a", text: "Tüm testçilere gönderilen çevrim içi bir anket" },
            { id: "b", text: "Yalnızca belgeler" },
            { id: "c", text: "Belgelerle doğrulanan personel görüşmeleri" },
            { id: "d", text: "Bir müşteri anketi" }
          ],
          explain: "Resmî değerlendirmeler personel görüşmeleri toplamalı ve bunları belgelerle doğrulamalıdır. Başka kanıtlar eklenebilir (TAMAR p.7–8, p.13)." },
        { id: "t6d", prompt: "4. Örneklemdeki asgari proje sayısı? (Buse'nin brifingindeki formülü ve E16'daki bilgileri kullan)",
          explain: "max(2, alanlar + yöntemler + büyüklükler + log10(projeler)) = max(2, 2 + 2 + 2 + log10(18)) = 6 + 1,26 = 7,26 → 7 (TAMAR p.26)." },
        { id: "t6e", prompt: "5. Hangi süreç alanları kapsamda?",
          options: [
            { id: "a", text: "Yalnızca beş Seviye 3 süreç alanı — Seviye 2 zaten sertifikalı." },
            { id: "b", text: "Seviye 2 ve Seviye 3 süreç alanları — Seviye 3, Seviye 2'yi gerektirir ve değerlendirici Seviye 2'nin hâlâ karşılandığını göstermelidir." }
          ],
          explain: "Üst seviyeler alt seviyeleri kapsar. Bir üst seviyeye geçerken daha önce değerlendirilmiş süreç alanları dikkate alınmalıdır (TAMAR p.8)." }
      ],
      why: `<p>Her şeyi amaç belirler (TAMAR p.10, 3.2.2.2). Herkese açık bir sertifika <b>resmî</b> bir değerlendirme gerektirir, çünkü resmî olmayan bir değerlendirme
      "resmî bir olgunluk puanıyla sonuçlanmaz" (p.6). Resmî bir değerlendirme <b>akredite bir Baş Değerlendirici ve en az bir akredite değerlendirici daha</b>
      (p.8, 2.2.3.2) ve <b>belgelerle doğrulanan personel görüşmeleri</b> (p.8, 2.2.3.5.1) gerektirir.</p>
      <p>Örneklem büyüklüğü (Ek 1, p.26): 2 ile [alanlar + geliştirme yöntemleri + proje büyüklükleri + log10(proje sayısı)] arasından büyük olanı.
      2 + 2 + 2 + log10(18) = 7,26, normal yuvarlama → <b>7 proje</b>.</p>
      <p>Kapsam: "Seviye 3 başarısı elde etmek için tüm Seviye 2 uygulamaları ve hedefleri de karşılanmalıdır" (p.8, 2.2.2.2) ve bir sonraki seviyeye geçerken
      Baş Değerlendirici önceki süreç alanlarının hâlâ karşılandığını göstermelidir (p.8, 2.2.3.7.4). Bu yüzden Seviye 2 ve 3'ün <b>11</b> süreç alanının tamamı kapsamdadır.</p>` },

    { id: "T7", title: "Bu kanıt yeterince iyi mi?",
      tmmi: { pa: "TAMAR — Veri yönetimi" },
      brief: `TTP ve TPI için veri topluyorsun. Her öğeyi doğru kategoriye ayır.`,
      parts: [
        { id: "t7m", prompt: "Kanıtları ayır",
          items: [
            { id: "i1", text: "Q-1'in görüşmesi: \"Bütün testçiler eğitimli ve her ekip yaşam döngüsünü izliyor.\" (E17)" },
            { id: "i2", text: "Eğitim kaydı (E4) ve testçi T-2 görüşmede kursa ve sınava girdiğini doğruluyor." },
            { id: "i3", text: "Genel toplantı slaytı: \"Testçilerin %100'ü eğitildi!\" (E5)" },
            { id: "i4", text: "Refinement katılım kaydı (E8), iki ekip testçisi tarafından görüşmelerde doğrulandı." },
            { id: "i5", text: "Taslak bir bulgu: \"Triage-AI'dan Beyza Demir, yöneticisinin refinement'ı atladığını söyledi.\" — son rapora kopyalanacak." }
          ],
          targets: [
            { id: "use", text: "Kullan — nesnel ve doğrulanmış" },
            { id: "check", text: "Henüz güvenme — doğrulanmamış ya da diğer verilerle çelişiyor" },
            { id: "fix", text: "Yazıldığı haliyle kabul edilemez — gizliliği ihlal ediyor (kişiye atfedilemez olmalı)" }
          ],
          explain: "i1 ve i3, E4 ve E8 ile çelişiyor; i2 ve i4 kaynaklar arasında doğrulanmış; i5 bir kişinin adını veriyor." }
      ],
      why: `<p>TAMAR, <b>diğer kaynaklarla tutarlı</b> <b>nesnel kanıt</b> ister (p.13, 3.3.2.1 ve 3.3.2.3). Resmî bir değerlendirmede
      görüşmeler belgelerle doğrulanmalıdır (p.8). Kalite Güvence Başkanı'nın iddiası ve genel toplantı slaytı yalnızca doğrulanmamış değil —
      eğitim kaydıyla (2 muaf) ve katılım kaydıyla (Triage-AI) <b>çelişiyor</b>. Kıdemli bir unvan bir iddiayı doğru yapmaz.</p>
      <p>Başka rollerle yapılan görüşmelerle doğrulanan kayıtlar iyi kanıttır (p.8, 2.2.3.6).</p>
      <p>Tüm veriler, kaynaklar <b>gizli</b> ve <b>hiçbir bireye atfedilemez</b> olacak şekilde toplanmalıdır (p.12–13, 3.3.1.1).
      Bulgu kalabilir ama isim olmadan: "Bir ekipte testçiler refinement'a dahil edilmiyor."</p>` },

    { id: "T8", title: "Olgunluk seviyesine karar ver",
      tmmi: { pa: "TAMAR — Puanlama" },
      brief: `Buse'nin ekibi tüm hedef puanlarında uzlaştı (önceki cevapların da burada). Bunları yukarı topla.<div class="board">
        <table class="ev-table">
          <tr><th colspan="2">Seviye 2 (yeniden teyit edildi)</th></tr>
          <tr><td>2.1 TPS · 2.3 TMC · 2.4 TDE · 2.5 TEV</td><td>F</td></tr>
          <tr><td>2.2 TPL · 2.6 IH</td><td>L</td></tr>
          <tr><th colspan="2">Seviye 3 hedef puanları</th></tr>
          <tr><td>TO</td><td>G1 F · G2 L · G3 L · G4 F</td></tr>
          <tr><td>TTP</td><td>G1 L · G2 P</td></tr>
          <tr><td>TPI</td><td>G1 F · G2 F · G3 L</td></tr>
          <tr><td>NFT</td><td>G1 P · G2 P · G3 L · G4 L · G5 F</td></tr>
          <tr><td>PR</td><td>G1 F · G2 P</td></tr>
        </table></div>`,
      parts: [
        { id: "t8to", label: "Süreç alanı puanı — TO", explain: "En düşük hedef L → L." },
        { id: "t8tpi", label: "Süreç alanı puanı — TPI", explain: "En düşük hedef L (G3) → L." },
        { id: "t8nft", label: "Süreç alanı puanı — NFT", explain: "En düşük hedefler P → P; G3–G5 L ya da F olsa bile." },
        { id: "t8ml2", label: "Olgunluk Seviyesi 2 puanı", explain: "En düşük Seviye 2 süreç alanı L → L. Seviye 2'ye ulaşılmış." },
        { id: "t8c", prompt: "Pinecrest'in TMMi olgunluk seviyesi nedir?",
          options: [
            { id: "a", text: "Seviye 3 — Seviye 3 süreç alanlarının çoğu L ya da F, yani ortalamada Büyük Ölçüde Başarıldı." },
            { id: "b", text: "İstisnalarla Seviye 3 — P puanları istisna olarak listelenebilir." },
            { id: "c", text: "Seviye 2 — TTP, NFT ve PR P olduğu için Seviye 3 P alır. Bir seviye, kapsamdaki tüm süreç alanlarının L ya da F olmasını gerektirir." },
            { id: "d", text: "Seviye 1 — herhangi bir yerdeki tek bir P puanı organizasyonu Seviye 1'e düşürür." }
          ],
          explain: "ML3 = en düşük Seviye 3 süreç alanı = P → ulaşılmadı. ML2 = L → ulaşıldı. Pinecrest Seviye 2'de kalıyor." }
      ],
      why: `<p>TAMAR: "Her Süreç Alanının puanı, Hedeflerin <b>en düşük puanına</b> eşit olacaktır" ve "her Olgunluk Seviyesinin puanı
      Süreç Alanlarının en düşük puanına eşit olacaktır" (p.15, 3.4.3.4–3.4.3.5). Bu kuralın adı "ancak en zayıf halkası kadar güçlü"dür (p.28–29).</p>
      <p>Seviye 3 süreç alanları: TO L, TTP P, TPI L, NFT P, PR P → <b>ML3 = P, ulaşılmadı</b>. Seviye 2 süreç alanlarının hepsi L ya da F → <b>ML2 = L, ulaşıldı</b>.
      "İstisnalarla" yalnızca <i>Uygulanamaz</i> olarak puanlanmış bir süreç alanı içindir (Ek 1, p.27) — zayıf puanlar için değil.</p>` },

    { id: "T9", title: "İyileştirmeler öner (bütçe: 12 puan)",
      tmmi: { pa: "3.1 Test Organizasyonu G4 + TAMAR raporlama" },
      brief: `Sponsor hâlâ Şubat 2027'ye kadar Seviye 3 istiyor. <b>12 iyileştirme puanın</b> var. Önerdiğin eylemleri seç. Bütçeyi aşamazsın.`,
      parts: [
        { id: "t9b",
          cards: [
            { id: "A", title: "Fonksiyonel olmayan risk çalıştayı",
              desc: "Klinik operasyonları ve bir performans uzmanıyla çalıştay; olasılık/etki ekle, gereksinimlere bağla, onay al.",
              fb: "Yüksek değer — P puanlı NFT G1'i (P1.2) düzeltir." },
            { id: "B", title: "Gerçek tepe yük testi + çıkış kriterleri",
              desc: "CI'da gerçekçi bir tepe noktasında (3.500 kullanıcı) yük/stres testi; çıkış kriteri örn. p95 < 2 sn.",
              fb: "Yüksek değer — P puanlı NFT G2'yi (P2.2, P2.3) ve Grip Pazartesisi'nin nedenini düzeltir." },
            { id: "C", title: "İnceleme sorunlarını Bitti'den önce çöz",
              desc: "Bitti Tanımı: açık bir test edilebilirlik hatası olan hiçbir hikâye Bitti olamaz; inceleme sorun listesinin haftalık triyajı.",
              fb: "Yüksek değer — P puanlı PR G2'yi (P2.3) düzeltir." },
            { id: "D", title: "Eğitim etkinliği ve kayıtları",
              desc: "6 hafta sonra eğitim sonrası kontrol; paylaşılan yetkinlik matrisi; muafiyet gerekçesinin kaydı.",
              fb: "Yüksek değer — P puanlı TTP G2'yi (P2.2, P2.3) düzeltir." },
            { id: "E", title: "TCC uyum kontrollerini yeniden başlat",
              desc: "Triage-AI dahil tüm ekiplerde üç ayda bir süreç uyum kontrolü.",
              fb: "Yararlı (TPI G3 L), ama L zaten geçiyor. P hedeflerinden sonra yapılması iyi olur." },
            { id: "F", title: "Bağımsız bir test departmanı kur",
              desc: "Tüm testçileri 8 kişilik yeni bir departmana taşı.",
              fb: "Puana katkısı yok — TO G1 zaten F. Bağımsız bir departman gerekli değil (TMMi p.73)." },
            { id: "G", title: "Yapay zekâlı bir test üretim aracı satın al",
              desc: "Yeni bir aracın lisansı ve yaygınlaştırılması.",
              fb: "Zayıf hiçbir hedefle bağlantılı değil. Araçlar eksik risk analizini ya da çözülmemiş sorunları düzeltmez." },
            { id: "H", title: "Seviye 4 test ölçüm panosu",
              desc: "Şimdi nicel bir ölçüm programı kur.",
              fb: "Seviye 4 işi. TMMi aşamalıdır; seviye atlamak genellikle ters etki yapar (TMMi p.16)." },
            { id: "I", title: "16 testçinin hepsine ISTQB İleri Seviye",
              desc: "Harici sertifika programı.",
              fb: "Bir miktar eğitim değeri var, ama pahalı ve eksik etkinlik kontrolünü (TTP P2.3) düzeltmez." }
          ],
          explain: "En iyi set: A + B + C + D = 11 puan. P puanlı her hedef ele alınıyor. Daha fazla bütçe çıkarsa sıradaki öncelik E." }
      ],
      why: `<p>Olgunluk seviyesi = en zayıf süreç alanı. Seviye 3'ü yalnızca <b>P puanlı hedefler</b> engelliyor: TTP G2, NFT G1, NFT G2 ve PR G2.
      Bunları en az L'ye çıkarmak iş hedefine (ihaleye) giden en kısa yoldur.</p>
      <p>TMMi iyileştirmeleri önceliklendirmek için faktörler listeler (TO P4.3, p.79): iş hedefleriyle uyum, modelin aşamalı öncelikleri,
      açık iş faydası, maliyet ve emek, risk azaltımı. H seçeneği bir seviyeyi atlıyor; F seçeneği bir yanılgıya dayanıyor;
      G seçeneği çözecek bir süreç sorunu olmayan bir araç. TAMAR vaka çalışması da zayıflıkları gidermek için önerilerle biter (p.35).
      Ardından iyileştirmeler IDEAL'i izler: bir plan oluştur, harekete geç (pilot, eğitim, yaygınlaştırma), öğren (TMMi p.14–15).</p>` }
  ],

  misconceptions: [
    { id: "M1", belief: "TMMi Seviye 3 bağımsız bir test departmanı gerektirir.",
      truth: "Bağımsız bir test grubu yalnızca bir seçenektir. Bir test yetkinlik merkezi ya da test loncası da uyumludur ve testçiler çevik ekiplerin içinde çalışabilir." },
    { id: "M2", belief: "(Neredeyse) herkes eğitime katıldıysa ve beğendiyse eğitim hedefine tamamen ulaşılmıştır.",
      truth: "Test Eğitimi Sağlamak ayrıca eksiksiz kayıtlar (muafiyet gerekçesi dahil, iş atamaları için erişilebilir) ve eğitimin etkinliğinin değerlendirilmesini gerektirir." },
    { id: "M3", belief: "Onaylı bir süreç belgesi, sürecin yaygınlaştırıldığını ve izlendiğini kanıtlar.",
      truth: "Yaşam döngüsünü tanımlamak ve taahhüt etmek (G2), onu yaygınlaştırmaktan, izlemekten ve uyumu kontrol etmekten (G3) farklıdır." },
    { id: "M4", belief: "Risk, risk listesinde var; demek ki fonksiyonel olmayan risk değerlendirmesi yapılmış (ve bulut performans riskini düşük yapar).",
      truth: "Riskler olasılık ve etki açısından analiz edilmeli, önceliklendirilmeli, gereksinimlere izlenmeli ve paydaşlarla uzlaşılmalıdır. Tek kişinin tahmini bir analiz değildir." },
    { id: "M5", belief: "Yüksek sayıda inceleme (pull request'lerin %96'sı onaylı), akran incelemelerine tamamen ulaşıldığı anlamına gelir.",
      truth: "Akran incelemeleri sorunları bulmalı VE çözmelidir. Etkinlik sayıları sorunların çözüldüğünü göstermez." },
    { id: "M6", belief: "Hızlı, resmî olmayan bir kontrol (tek değerlendirici, tek tür kanıt) bir olgunluk seviyesi verebilir.",
      truth: "Olgunluk puanını yalnızca resmî bir değerlendirme verir. Akredite bir Baş Değerlendirici ile bir akredite değerlendirici daha ve belgelerle doğrulanan görüşmeler gerekir." },
    { id: "M7", belief: "Üst düzey bir yöneticinin beyanı yeterli kanıttır.",
      truth: "Kanıt nesnel ve diğer kaynaklarla tutarlı olmalıdır. Kayıtlarla çelişen bir iddia kullanılamaz." },
    { id: "M8", belief: "Puanların ortalaması alınabilir: süreç alanlarının çoğu iyiyse seviyeye ulaşılmıştır.",
      truth: "Süreç alanı = en düşük hedef; olgunluk seviyesi = en düşük süreç alanı. Kapsamdaki tüm süreç alanları L ya da F olmalıdır." }
  ],

  test: [
    { id: "Q1", q: "Testçiler ürün ekiplerinde çalışıyor ve aynı zamanda bütçesi olan bir test loncasına üyeler. Bu bir test organizasyonu sayılabilir mi?",
      options: ["Hayır, yalnızca ayrı bir test departmanı sayılır.", "Evet, lonca tanımlanmış, destekleniyor ve gerçekten çalışıyorsa.",
                "Evet, testçilerin herhangi bir düzenli toplantısı yeterlidir.", "Hayır, çevik şirketlerin buna ihtiyacı yoktur."] },
    { id: "Q2", q: "Refinement'ta bir testçi diyor ki: \"'Ödeme hızlı olmalı' test edilemez.\" Bu esas olarak neyin kanıtıdır…",
      options: ["Test Eğitim Programı", "Fonksiyonel Olmayan Test: test koşumu", "Test Organizasyonu", "Akran İncelemeleri: testçiler test temelini inceler"] },
    { id: "Q3", q: "\"Test ancak sayfalar 5.000 kullanıcıyla 2 saniyenin altında yüklendiğinde biter.\" Bu…",
      options: ["bir ürün riskidir", "fonksiyonel olmayan bir çıkış kriteridir", "bir giriş kriteridir", "bir inceleme kontrol listesi maddesidir"] },
    { id: "Q4", q: "Tüm testçiler bir kursu geçti ve beğendi. Artık farklı test edip etmedikleri bilinmiyor. Eksik olan ne?",
      options: ["Eğitimin verilmesi", "Katılım kayıtları", "Eğitimin etkisinin kontrolü", "Daha yüksek bir memnuniyet puanı"] },
    { id: "Q5", q: "Bir hedefin kanıtı güçlü ve yaygın. Birkaç küçük zayıflık gerçek bir zarar vermiyor. Puanın?",
      options: ["Başarılamadı", "Kısmen Başarıldı", "Büyük Ölçüde Başarıldı", "Tamamen Başarıldı"] },
    { id: "Q6", q: "Bir şirketin resmî bir olgunluk puanına ihtiyacı var. Bunu kim verebilir?",
      options: ["Yalnızca belgeleri okuyan tek bir akredite Baş Değerlendirici", "Anket kullanan iç kalite ekibi",
                "Akreditasyonu olmayan iki danışman", "Akredite bir Baş Değerlendirici artı bir akredite değerlendirici daha"] },
    { id: "Q7", q: "Tüm Seviye 2 alanları geçiyor. Seviye 3'te dört alan geçiyor, biri Kısmen Başarıldı. Şirketin seviyesi…",
      options: ["Seviye 3", "Bir istisnayla Seviye 3", "Seviye 2", "Seviye 1"] },
    { id: "Q8", q: "İki hedef Seviye 3'ü engelliyor ve para sınırlı. Önce neyi finanse edersin?",
      options: ["Yeni bir test aracı", "Engelleyen iki hedefin düzeltmeleri", "Zaten geçen hedeflerin cilalanması", "Bir Seviye 4 ölçüm programı"] }
  ]
});
