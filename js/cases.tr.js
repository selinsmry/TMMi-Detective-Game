/* The Assessor's Desk — Turkish overlay for cases.js (machine-assisted draft: the team must review it).
   Each clue's `find` must appear in a line of the Turkish evidence in content.tr.js. Ids and answers do not change. */
(function () {
  const I = window.I18N;
  if (I.lang !== "tr") return;
  I.overlay(window.CASES, {
    T1: { title: "Kayıp Departman", goal: "Test merkezi gerçek mi? Onu kimin desteklediğini, nasıl örgütlendiğini ve işleyip işlemediğini bul.",
      place: "Mühendislik katı",
      clues: [
        { id: "signed", ask: "Test merkezini üst düzey biri onayladı mı?", find: "Onaylayan ve imzalayan", note: "Tüzükte CTO'nun imzası var." },
        { id: "model", ask: "Testçiler nasıl örgütlenmiş?", find: "Model:", note: "Testçiler ekiplerde oturuyor ve aynı zamanda bir loncaya üyeler." },
        { id: "guild", ask: "Bir testçi bunun gerçekten işlediğini söylüyor mu?", find: "lonca toplantısı", note: "Bir testçi loncayı ve koçluğu anlatıyor." }
      ],
      confront: { who: "Mert Aydın, Mühendislik Başkanı",
        claim: "O \"test merkezi\" mi? Resmî hiçbir yanı yok. Güzel isimli bir sohbet grubu.",
        win: "...CTO imzalamış mı? Bütçesiyle mi? Peki. Resmîymiş." } },
    T2: { title: "Kusursuz Sayı", goal: "\"%100 eğitildi\" mi? Eğitim kayıtlarının göstermediği şeyi bul.",
      place: "Genel toplantı",
      clues: [
        { id: "waived", ask: "Gerçekten herkes katıldı mı?", find: "Muaf tutulan", note: "2 testçi muaf tutulmuş. Gerekçe yazılmamış." },
        { id: "exams", ask: "Tüm sınav sonuçları orada mı?", find: "Kaydedilen sınav sonuçları", note: "14 sınav sonucundan yalnızca 9'u kaydedilmiş." },
        { id: "post", ask: "Eğitimin işlerini değiştirip değiştirmediğini kontrol eden oldu mu?", find: "Eğitim sonrası değerlendirme", note: "Eğitim sonrası sütunu boş." }
      ],
      confront: { who: "Ece, Kalite Güvence Başkanı",
        claim: "Testçilerin her biri kursu aldı. Slaytımda açıkça %100 yazıyor!",
        win: "Muaf... evet. Biraz yukarı yuvarlamış olabilirim." } },
    T3: { title: "Sessiz Ekip", goal: "Ekipler yaşam döngüsü belgesinin söylediğini yapıyor mu?",
      place: "Ekip odaları",
      clues: [
        { id: "refine", ask: "Süreç testçiler hakkında ne vaat ediyor?", find: "Testçiler her", note: "Yaşam döngüsü testçileri her refinement'a koyuyor." },
        { id: "late", ask: "Hangi ekip farklı bir şey yapıyor?", find: "\"kod tamamlandı\" sonrasında", note: "Triage-AI'ın testçisi kod tamamlandıktan sonra katılıyor." },
        { id: "check", ask: "Bunu kim fark etmeliydi ve en son ne zaman baktılar?", find: "uyum kontrolü", note: "Muafiyet yok. Ocaktan beri uyum kontrolü yok." }
      ],
      confront: { who: "Mert Aydın, Mühendislik Başkanı",
        claim: "Beş ekibin beşi de tam olarak yaşam döngüsünün dediği gibi çalışıyor. Olmasa bilirdim.",
        win: "Altı sprintin beşinde mi? Kimse bana söylemedi." } },
    T4: { title: "Grip Pazartesisi",
      chain: ["Yoğun randevu performansı risk kaydında \"Düşük\" olarak puanlanıyor.",
        "Sürüm test planı yalnızca 50 sanal kullanıcıyla yük testi yapıyor.",
        "180.000 hastaya kampanya SMS'i gidiyor.",
        "3.200 kullanıcı aynı anda geliyor.",
        "Veritabanı bağlantı havuzu sınırına dayanıyor.",
        "Randevuların %22'si başarısız oluyor."],
      goal: "Kesintiye yol açan olaylar zincirini ilk karardan son hasara kadar yeniden kur.",
      place: "Olay müdahale odası",
      clues: [
        { id: "low", ask: "Tepe yükü ne kadar riskli sanıyorlardı?", find: "Yoğun randevu altında performans", note: "Tepe performansı Düşük puanlanmış: \"otomatik ölçekleme halleder\"." },
        { id: "peak", ask: "Gerçekte kaç kullanıcı geldi?", find: "3.200", note: "Gerçek tepe: aynı anda 3.200 kullanıcı." },
        { id: "smoke", ask: "Kaç kullanıcıyla test ettiler?", find: "50 sanal kullanıcı", note: "Yük testi çıkış kriteri olmadan 50 kullanıcıyla yapılmış." }
      ],
      confront: { who: "Yiğit Yıldız, geliştirme lideri",
        claim: "Sürümden önce performansı test ettik. Geçti. Grip Pazartesisi tamamen şanssızlıktı.",
        win: "Elli kullanıcı. 3.200'ün yanında söyleyince... evet." } },
    T5: { title: "Görmezden Gelinen Uyarı",
      witnesses: [
        { who: "Ece, Kalite Güvence Başkanı", qs: [
          { q: "İncelemeler nasıl gidiyor?", a: "Harika. Birleştirilen pull request'lerin %96'sı bir inceleyici tarafından onaylandı." },
          { q: "Yazılı bir prosedür var mı?", a: "Elbette. Sürüm 1.4, Confluence'ta, bir sorun kaydı şablonuyla." } ] },
        { who: "Ege, testçi (Randevu ekibi)", qs: [
          { q: "Kullanıcı hikâyelerini inceliyor musunuz?", a: "Evet, refinement'ta, bir kontrol listesiyle. Test edilebilirliğe bakıyoruz." },
          { q: "Bir uyarın hiç görmezden gelindi mi?", a: "CQ-412. \"Hangi yük?\" diye sordum. Hâlâ açık ama hikâye Bitti'ye taşındı." } ] },
        { who: "Yiğit Yıldız, geliştirme lideri", qs: [
          { q: "Bir incelemenin ne kadar derin olacağına kim karar veriyor?", a: "Hikâyenin risk sınıfına bağlı." },
          { q: "İnceleme bulgularına sonra ne oluyor?", a: "Dürüst olayım mı? Bu çeyrekteki 20 test edilebilirlik hatasının 6'sı açık ve sahipsiz." } ] }
      ],
      goal: "Üç tanığı sorgula. İncelemeler panoda harika görünüyor, ama buldukları sorunlar düzeltiliyor mu?",
      place: "Kod inceleme arşivi",
      clues: [
        { id: "rate", ask: "Hangi inceleme sayısı etkileyici görünüyor?", find: "%96", note: "Pull request'lerin %96'sı onaylanmış." },
        { id: "cq", ask: "Bitti'den önce hangi uyarı görmezden gelindi?", find: "Bitti durumuna taşındı", note: "CQ-412 \"hangi yük?\" diye sordu. Cevaplanmadan Bitti'ye gitti." },
        { id: "open", ask: "Kaç sorunun sahibi yok?", find: "6'sı açık", note: "6 test edilebilirlik hatası açık ve sahipsiz." }
      ],
      confront: { who: "Ece, Kalite Güvence Başkanı",
        claim: "Bir inceleme ne bulursa, hikâyeye Bitti demeden önce düzeltiriz.",
        win: "O biri gözden kaçmış. Görünüşe göre yalnızca o değil." } },

    T6: { title: "Kestirme Yol", place: "Yönetim kurulu odası",
      goal: "CTO sertifikasını hızlıca istiyor. Planında TAMAR kurallarını çiğneyen satırı bul.",
      witness: { who: "Cem Çelik, CTO" },
      testimony: [
        { text: "Hastane grubu şubat ihalesinden önce bir TMMi Seviye 3 sertifikası istiyor.", press: "İhale kurallarında var. Sertifika yoksa sözleşme de yok." },
        { text: "O yüzden hafif tutalım: değerlendiricilerinizden biri, hızlı ve resmî olmayan bir kontrol, ve seviyemizi alalım." },
        { text: "Selin Kaya ihtiyacınız olan herkesle görüşme ayarlayacak.", press: "Testçiler, ekip liderleri, ürün ekibi. Kimi istediğinizi söyleyin yeter." },
        { text: "Seviye 2 sertifikamız 2025'ten, o alanları atlayabilirsiniz." }
      ],
      win: "Resmî bir değerlendirme o zaman. İki akredite değerlendirici. Peki. Düzgünce planlayın." },
    T7: { title: "Unvan Savunması", place: "Görüşme odası",
      goal: "Kalite Güvence Başkanı sözünün rapora yazılmasını istiyor. Kayıtlarının desteklemediği iddiayı bul.",
      witness: { who: "Ece, Kalite Güvence Başkanı" },
      testimony: [
        { text: "Pinecrest'te kalite güvenceyi altı yıldır ben yönetiyorum.", press: "Lonca daha kurulmadan önceden beri." },
        { text: "Bütün testçilerimiz eğitimli. Slaytımı gördünüz." },
        { text: "Her ekip yaşam döngüsünü izliyor. Olmasa bilirdim." },
        { text: "Benim dediğim gibi yazın. Ben Kalite Güvence Başkanıyım." }
      ],
      win: "...Yani slaytım yeterli değil. Peki. Kayıtlarla karşılaştırın." },
    T8: { title: "Ortalama", place: "Yönetim kurulu odası",
      goal: "CTO duvar tablosunda kendi hesabını yapmış. Puanlama kurallarını çiğneyen adımı bul.",
      witness: { who: "Cem Çelik, CTO" },
      testimony: [
        { text: "Duvar tablosuna bakın: Seviye 3 hedeflerimizin çoğu L ya da F.", press: "Yeşil, yeşil, yeşil. Kurulun göreceği bu." },
        { text: "Ortalamasını alın, Büyük Ölçüde Başarıldı oluruz. Bu da Seviye 3 demek." },
        { text: "Birkaç P puanı rapora istisna olarak girebilir." },
        { text: "Zaten kimse sertifikanın küçük yazılarını okumaz.", press: "Hastane grubu yalnızca üzerindeki sayıya bakar." }
      ],
      win: "En zayıf halka... Yani tek bir P bütün seviyeyi geride tutuyor." },
    T9: { title: "Büyük Harcama", place: "Yönetim kurulu odası",
      goal: "CTO'nun bir harcama planı var. Pinecrest'in Seviye 3'e ulaşmasına yardım etmeyecek kalemi bul.",
      witness: { who: "Cem Çelik, CTO" },
      testimony: [
        { text: "Size 12 iyileştirme puanı verebilirim. Bir fazlası olmaz.", press: "İhale şubatta. Önemli olan yere harcayın." },
        { text: "Önce bağımsız bir test departmanı için 8 puan. Seviye 3 bunu şart koşuyor." },
        { text: "Sonra öne geçmek için bir Seviye 4 ölçüm panosu başlatıyoruz." },
        { text: "Ne kalırsa o yapay zekâlı test aracına gider.", press: "Her satıcı testi düzelttiğini söylüyor." }
      ],
      win: "Departman yok, pano yok. O zaman paranın nereye gitmesi gerektiğini gösterin." }
  });

  /* Rulebook cards: matched by id. */
  window.RULES.forEach(r => I.overlay(r, ({
    "r-formal": { title: "Resmî ve resmî olmayan", text: "Yalnızca resmî bir değerlendirme bir olgunluk puanıyla sonuçlanır." },
    "r-levels": { title: "Seviyeler seviyelerin üzerine kurulur", text: "Seviye 3 her Seviye 2 hedefini de gerektirir. Önceki süreç alanları hâlâ karşılanmalıdır." },
    "r-corrob": { title: "Doğrulanmış kanıt", text: "Görüşmeler belgelerle desteklenmeli ve kanıt diğer kaynaklarla uyuşmalıdır." },
    "r-anon": { title: "Gizli kaynaklar", text: "Veriler gizlidir ve asla tek bir kişiye atfedilemez." },
    "r-weak": { title: "En zayıf halka", text: "Süreç alanı = en düşük hedef. Olgunluk seviyesi = en düşük süreç alanı." },
    "r-except": { title: "İstisnalar", text: "\"İstisnalarla\" yalnızca Uygulanamaz olarak puanlanmış bir süreç alanı içindir." },
    "r-org": { title: "Test organizasyonunun biçimleri", text: "Bağımsız bir test departmanı bir seçenektir. Bir yetkinlik merkezi ya da lonca da uyumludur." },
    "r-staged": { title: "Seviye atlamak yok", text: "TMMi aşamalıdır. Mevcut seviyeden önce daha yüksek bir seviyede çalışmak ters etki yapar." }
  })[r.id]));

  window.CHATS = {
    1: [{ who: "Dr. Buse Morgan", face: "ada", text: "Günaydın. Pinecrest akşam 6'ya kadar masalara erişim verdi. Mühendislik ve Kalite Güvence'den başla." },
        { who: "Mert Aydın · #eng-leads", face: "mert", leak: true, text: "Değerlendiriciler bugün burada. Onlara test merkezinin gayriresmî olduğunu, resmî hiçbir şey olmadığını söyleyin yeter." },
        { who: "Dr. Buse Morgan", face: "ada", text: "Birinci kural: güzel bir unvan kanıt değildir. Yazılı olarak bul ya da birden fazla kişiden duy." }],
    2: [{ who: "Dr. Buse Morgan", face: "ada", text: "Yukarıda iyi iş çıkardın. Şimdi Grip Pazartesisi'nin yaşandığı oda." },
        { who: "Yiğit Yıldız · #carequeue-dev", face: "ozan", leak: true, text: "R7 yük testinin neden sadece 50 kullanıcı olduğunu hatırlayan var mı?" },
        { who: "Ege · #carequeue-dev", face: "ege", leak: true, text: "çünkü kimse \"tepe\"nin ne demek olduğunu hiç söylemedi 🙃" },
        { who: "Dr. Buse Morgan", face: "ada", text: "Biri hikâyeyi toparlamadan önce olanları yeniden kur." }],
    3: [{ who: "Cem Çelik, CTO", face: "cto", text: "Dr. Morgan, kurul bir saat sonra toplanıyor. Seviye 3 sertifikamız için bir tarih istiyorum." },
        { who: "Dr. Buse Morgan", face: "ada", text: "Bastıracak. Her iddiayı TAMAR'a ya da Oda 1 ve 2'de bulduklarına karşı kontrol et." },
        { who: "Dr. Buse Morgan", face: "ada", text: "🗂️ Dosya Defteri'n bulduğun her ipucunu tutuyor. Orada onları kanıt olarak sunarsın." }]
  };

  window.TIMELINE = [
    ["2 Mayıs", "Yoğun randevu performansı kimsenin incelemediği taslak bir kayıtta \"Düşük\" puanlanıyor.", "T4.low"],
    ["Sürüm 7", "Plan 50 sanal kullanıcıyı test ediyor ve hiçbir performans çıkış kriteri koymuyor.", "T4.smoke"],
    ["2 Eylül", "Bir testçi CQ-412'ye yazıyor: \"Hangi yük? Hangi yanıt süresi?\"", "T5.cq"],
    ["9 Eylül", "CQ-412 Bitti'ye taşınıyor. Soru hâlâ açık.", "T5.cq"],
    ["13 Ekim", "3.200 kullanıcı geliyor. Randevuların %22'si 47 dakika boyunca başarısız oluyor.", null]
  ];
})();
