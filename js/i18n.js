/* The Assessor's Desk — languages (English / Türkçe).
   L("English text", { var }) returns the text in the chosen language. English is the key, so a missing
   translation simply shows English. Content files are translated by overlays (content.tr.js, cases.tr.js);
   ids, answers and scoring are never translated, so results stay comparable across languages. */
(function () {
  "use strict";
  const KEY = "assessorsDesk_lang", LANGS = ["en", "tr"];
  const q = (new URLSearchParams(location.search)).get("lang");
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  const lang = LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : "en";

  const TR = {
    /* top bar, footer, notepad */
    "The Assessor's Desk": "Değerlendiricinin Masası", "Casebook": "Dosya Defteri", "Notes": "Notlar", "Start over": "Baştan başla", "Sound on or off": "Ses açık / kapalı",
    "Field Guide": "Saha Rehberi", "Case map": "Vaka haritası", "Progress": "İlerleme",
    "TMMi Learning Material · CO1 G05 · Case and company are fictional · References: TMMi Framework v2.0, TAMAR R1.3":
      "TMMi Öğrenme Materyali · CO1 G05 · Vaka ve şirket kurgusaldır · Kaynaklar: TMMi Framework v2.0, TAMAR R1.3",
    "Instructor view": "Eğitmen görünümü", "Open": "Aç", "wrong PIN": "yanlış PIN",
    "My notes": "Notlarım", "Close notes": "Notları kapat", "+ Add where I am": "+ Bulunduğum yeri ekle", "Clear": "Temizle",
    "Saved": "Kaydedildi", "Saving…": "Kaydediliyor…",
    "Write anything you want to remember: suspects, clues, ratings, questions for later…":
      "Hatırlamak istediğin her şeyi yaz: şüpheliler, ipuçları, puanlar, sonraya kalan sorular…",
    "Clear all your notes?": "Tüm notların silinsin mi?",
    "Switch to Turkish": "Türkçeye geç", "Switch to English": "İngilizceye geç",

    /* progress and navigation */
    "Start": "Başlangıç", "Entrance check (pre-test)": "Giriş kontrolü (ön test)", "Exit check (post-test)": "Çıkış kontrolü (son test)",
    "Training desk": "Eğitim masası", "Results": "Sonuçlar", "Room {n}": "Oda {n}", "Room {r} · Task {t} of {n}": "Oda {r} · Görev {t} / {n}",
    "Room": "Oda", "Task": "Görev", "Case": "Vaka", "Back": "Geri", "Next": "İleri", "Continue": "Devam", "Close": "Kapat",
    "Cancel": "Vazgeç", "Done": "Tamam", "Copy": "Kopyala", "Copied ✓": "Kopyalandı ✓",
    "Select the text and press Ctrl+C": "Metni seçip Ctrl+C'ye bas",

    /* ratings and words from data */
    "Not Achieved": "Başarılamadı", "Partially Achieved": "Kısmen Başarıldı", "Largely Achieved": "Büyük Ölçüde Başarıldı", "Fully Achieved": "Tamamen Başarıldı",
    "Document": "Belge", "Email": "E-posta", "Fact sheet": "Bilgi föyü", "Incident report": "Olay raporu", "Interview note": "Görüşme notu",
    "Metric": "Metrik", "Record": "Kayıt", "Slide": "Slayt", "Note": "Not",
    "Understand": "Anlama", "Analyze": "Analiz", "Evaluate": "Değerlendirme", "Apply": "Uygulama",
    "Trainee": "Stajyer", "Junior Assessor": "Yardımcı Değerlendirici", "Assessor": "Değerlendirici", "Senior Assessor": "Kıdemli Değerlendirici", "Lead Assessor": "Baş Değerlendirici",
    "The board trusts your word.": "Yönetim kurulu sözüne güveniyor.", "Buse trusts your judgement.": "Buse muhakemene güveniyor.",
    "Buse is double-checking your work.": "Buse işini iki kez kontrol ediyor.", "The client is questioning our findings.": "Müşteri bulgularımızı sorguluyor.",
    "Answer quality": "Cevap kalitesi", "Perfect file": "Kusursuz dosya", "Clues found": "Bulunan ipuçları", "Broke the suspect's story": "Şüphelinin hikâyesini çürüttün",
    "Objection sustained": "İtiraz kabul edildi", "Asked Buse for a hint": "Buse'den ipucu istedin", "Streak": "Seri",

    /* start screen */
    "INCIDENT INC-2291 · 13 OCT 2026 · 09:00": "OLAY INC-2291 · 13 EKİM 2026 · 09:00", "14.2 s": "14,2 sn", "per page (p95)": "sayfa başına (p95)",
    "of bookings failed": "randevu başarısız", "47 min": "47 dk", "of chaos": "süren kaos", "Confidential": "Gizli", "Case file": "Vaka dosyası",
    "Detective, Flu Monday broke our client's app and nobody can say why. You are my junior assessor at <b>Pinecrest Health Tech</b>. Search their desks, catch the stories that do not add up, and tell me if they deserve <b>TMMi Level 3</b>.":
      "Dedektif, Grip Pazartesisi müşterimizin uygulamasını çökertti ve kimse nedenini söyleyemiyor. <b>Pinecrest Health Tech</b>'te benim yardımcı değerlendiricimsin. Masalarını ara, tutarsız hikâyeleri yakala ve <b>TMMi Seviye 3</b>'ü hak edip etmediklerini söyle.",
    "🏢 3 rooms · 🗂️ 9 cases · ⏱️ about {m} minutes · everything you need is inside the game": "🏢 3 oda · 🗂️ 9 vaka · ⏱️ yaklaşık {m} dakika · ihtiyacın olan her şey oyunun içinde",
    "Your learner code": "Öğrenci kodun", "Not your name. Use the code your facilitator gives you, for example P1.": "Adın değil. Eğitmeninin verdiği kodu kullan, örneğin P1.",
    "e.g. P1": "örn. P1", "Case briefing, how to play and learning outcomes (optional)": "Vaka özeti, nasıl oynanır ve öğrenme çıktıları (isteğe bağlı)",
    "How to play": "Nasıl oynanır",
    "Earn <b>XP</b> and <b>stars</b>, keep a <b>streak</b>, and climb from Trainee to Lead Assessor.": "<b>XP</b> ve <b>yıldız</b> kazan, <b>serini</b> koru ve Stajyerlikten Baş Değerlendiriciliğe yüksel.",
    "Stuck? You have <b>{n} hints</b> for the whole case. Each one costs {c} XP.": "Takıldın mı? Tüm vaka için <b>{n} ipucu</b> hakkın var. Her biri {c} XP'ye mal olur.",
    "What you will be able to do": "Neler yapabileceksin", "Continue the case": "Vakaya devam et", "Open the case": "Vakayı aç",

    /* tests */
    "Before I send you in, I need to know where you stand. {n} quick questions. No feedback, no XP, and guessing is fine.":
      "Seni içeri göndermeden önce nerede durduğunu bilmem gerek. {n} kısa soru. Geri bildirim yok, XP yok; tahmin etmek serbest.",
    "You take the same check when the case is closed, so you can see how much sharper you got.": "Vaka kapanınca aynı kontrolü tekrar yapacaksın; böylece ne kadar keskinleştiğini göreceksin.",
    "Case closed. Same {n} questions as this morning. Let us see what the case taught you. Then I show you your report.":
      "Vaka kapandı. Bu sabahki {n} sorunun aynısı. Bakalım vaka sana ne öğretti. Sonra raporunu göstereceğim.",
    "Northgate entrance check · pre-test": "Northgate giriş kontrolü · ön test", "Northgate exit check · post-test": "Northgate çıkış kontrolü · son test",
    "Entrance check: what do you know already?": "Giriş kontrolü: şu an ne biliyorsun?", "Exit check: what do you know now?": "Çıkış kontrolü: şimdi ne biliyorsun?",
    "Question": "Soru", "answered": "cevaplandı", "{a} of {b}": "{a} / {b}", "Previous": "Önceki", "Next question": "Sonraki soru",
    "{a} of {b} answered": "{a} / {b} cevaplandı", "Submit test": "Testi gönder",

    /* rooms and tasks */
    "Your cases": "Vakaların", "Tip: open the 📘 Field Guide to see the goals of each process area.": "İpucu: her süreç alanının hedeflerini görmek için 📘 Saha Rehberi'ni aç.",
    "Enter room": "Odaya gir", "Ask Buse for a hint ({n} left · −{c} XP)": "Buse'den ipucu iste ({n} kaldı · −{c} XP)",
    "Press <b>one</b> of the four ratings.": "Dört puandan <b>birine</b> bas.", "Choose <b>one</b> answer.": "<b>Bir</b> cevap seç.",
    "Tick <b>every</b> answer that applies.": "Uyan <b>her</b> cevabı işaretle.", "Tie <b>every card</b> to a box with string.": "<b>Her kartı</b> iple bir kutuya bağla.",
    "Type a <b>number</b>.": "Bir <b>sayı</b> yaz.", "Pick the action cards you recommend, within the budget.": "Bütçe içinde önerdiğin eylem kartlarını seç.",
    "not asked: read its goals in the table above": "sorulmuyor: hedeflerini yukarıdaki tabloda oku",
    "Your maturity chart": "Olgunluk tablon", "The board's wall chart: press a box to rate it": "Kurulun duvar tablosu: puanlamak için bir kutuya bas",
    "Test Organization": "Test Organizasyonu", "Test Training Program": "Test Eğitim Programı", "Test Process and Integration": "Test Süreci ve Entegrasyonu",
    "Non-Functional Testing": "Fonksiyonel Olmayan Test", "Peer Reviews": "Akran İncelemeleri", "Level 3": "Seviye 3", "Level 2": "Seviye 2",
    "All Level 2 areas": "Tüm Seviye 2 alanları", "Final verdict: Pinecrest's maturity level": "Son karar: Pinecrest'in olgunluk seviyesi", "Result": "Sonuç",
    "🔎 <b>Search.</b> Read the papers pinned to the board, pin the clues, then catch the person who is stretching the truth.":
      "🔎 <b>Ara.</b> Panoya iğnelenmiş kâğıtları oku, ipuçlarını iğnele, sonra gerçeği esneten kişiyi yakala.",
    "🧩 <b>Reconstruct and interrogate.</b> No desk this time: rebuild the outage step by step, then question witnesses.":
      "🧩 <b>Yeniden kur ve sorgula.</b> Bu kez masa yok: kesintiyi adım adım yeniden kur, sonra tanıkları sorgula.",
    "⚖️ <b>The board hearing.</b> No more searching. Each case opens with testimony: object to the false line with a TAMAR rule or a clue from your Casebook, then plan, weigh the evidence and defend your verdict.":
      "⚖️ <b>Kurul oturumu.</b> Artık arama yok. Her vaka bir ifadeyle açılır: yanlış satıra bir TAMAR kuralıyla ya da Dosya Defteri'ndeki bir ipucuyla itiraz et, sonra planla, kanıtları tart ve kararını savun.",
    "Buse's briefing: what you need to know": "Buse'nin brifingi: bilmen gerekenler", "Rate the box you picked on the chart": "Tabloda seçtiğin kutuyu puanla",
    "Deduction": "Çıkarım", "Deduction {a} of {b}": "Çıkarım {a} / {b}", "Stamp &amp; close the case": "Mühürle ve vakayı kapat", "Next deduction": "Sonraki çıkarım",
    "Click a card on the left, then the box it belongs to. A string ties them. Click a tied card again to re-tie it.":
      "Soldaki bir karta, sonra ait olduğu kutuya tıkla. Bir ip ikisini bağlar. Yeniden bağlamak için bağlı karta tekrar tıkla.",
    "Type here": "Buraya yaz", "Budget used:": "Kullanılan bütçe:",
    "{n} answer still needed": "{n} cevap daha gerekli", "{n} answers still needed": "{n} cevap daha gerekli", "Ready to stamp ✓": "Mühürlemeye hazır ✓",

    /* feedback */
    "Buse's feedback": "Buse'nin geri bildirimi", "points": "puan", "You:": "Sen:", "Expert:": "Uzman:", "Your choice:": "Seçimin:",
    "value {a} of {b}": "değer {a} / {b}", "chosen": "seçildi", "expert pick": "uzman seçimi", "Common misconception": "Yaygın yanılgı",
    "The belief:": "İnanış:", "Why it is wrong:": "Neden yanlış:", "Why? Read Buse's full reasoning (optional)": "Neden? Buse'nin tüm gerekçesini oku (isteğe bağlı)",
    "TMMi / TAMAR basis (optional: where this rule comes from)": "TMMi / TAMAR dayanağı (isteğe bağlı: bu kural nereden geliyor)", "{n} of 3 stars": "3 yıldızdan {n}",

    /* verdict */
    "Reopen the file": "Dosyayı yeniden aç", "Partly there": "Kısmen oldu", "Solid work": "Sağlam iş", "Case closed!": "Vaka kapandı!",
    "Credibility": "Güvenilirlik", "Promoted to": "Terfi:",
    "This plan does not get us there. I cannot fund it.": "Bu plan bizi oraya götürmez. Bunu finanse edemem.",
    "Some of this helps, but will it unblock Level 3? I am not convinced.": "Bir kısmı işe yarar ama Seviye 3'ün önünü açar mı? İkna olmadım.",
    "Close. Tighten the plan and you have my budget.": "Yaklaştın. Planı sıkılaştır, bütçe senin.",
    "Not the certificate I wanted today, but a plan I can fund. Approved.": "Bugün istediğim sertifika değil ama finanse edebileceğim bir plan. Onaylandı.",
    "See Buse's feedback": "Buse'nin geri bildirimini gör",

    /* HUD */
    "{n} XP to {r}": "{r} için {n} XP", "Top rank": "En üst rütbe", "Experience points": "Deneyim puanı", "Strong answers in a row": "Art arda güçlü cevaplar", "Hints left": "Kalan ipucu",

    /* results */
    "Results · learner": "Sonuçlar · öğrenci", "Your assessment report": "Değerlendirme raporun", "stars": "yıldız", "best streak": "en iyi seri",
    "Mystery solved: who broke Flu Monday?": "Gizem çözüldü: Grip Pazartesisi'ni kim bozdu?",
    "No single culprit. The warning signs were written down, and the process let each one pass.": "Tek bir suçlu yok. Uyarı işaretleri yazılıydı ve süreç her birinin geçmesine izin verdi.",
    "Badges": "Rozetler", "Pre-test": "Ön test", "Post-test": "Son test", "Learning gain": "Öğrenme kazancı", "Task points": "Görev puanı", "min": "dk", "Total time": "Toplam süre",
    "Your path vs the expert path": "Senin yolun ve uzmanın yolu", "Points": "Puan", "Time": "Süre", "Misconceptions met": "Karşılaşılan yanılgılar",
    "Misconceptions to remember": "Akılda tutulacak yanılgılar", "You avoided all built-in misconceptions. Well done!": "Oyundaki tüm yanılgılardan kaçındın. Tebrikler!",
    "The final assessment result": "Nihai değerlendirme sonucu",
    "Pinecrest stays at <b>TMMi Level 2</b> (ML2 = L). Level 3 is <b>Partially Achieved</b> because TTP, NFT and PR are rated P. The recommended path: fix NFT risk analysis and peak-load testing, resolve review issues before Done, and measure training effectiveness.":
      "Pinecrest <b>TMMi Seviye 2</b>'de kalıyor (ML2 = L). TTP, NFT ve PR P aldığı için Seviye 3 <b>Kısmen Başarıldı</b>. Önerilen yol: NFT risk analizini ve tepe yük testini düzelt, inceleme bulgularını Bitti'den önce çöz ve eğitimin etkinliğini ölç.",
    "Export JSON": "JSON dışa aktar", "Export CSV": "CSV dışa aktar", "New learner": "Yeni öğrenci",
    "Facilitator: Export downloads all sessions completed in this browser (anonymous codes only).": "Eğitmen: Dışa aktarma bu tarayıcıda tamamlanan tüm oturumları indirir (yalnızca anonim kodlar).",
    "If the file did not download (some viewers block downloads), copy the text below and paste it into a file or a spreadsheet.":
      "Dosya inmediyse (bazı görüntüleyiciler indirmeyi engeller) aşağıdaki metni kopyalayıp bir dosyaya ya da tabloya yapıştır.",

    /* objective bar */
    "Next:": "Sıradaki:", "Instructor view. Close it to return to the case.": "Eğitmen görünümü. Vakaya dönmek için kapat.",
    "Press Continue the case to pick up where you left off.": "Kaldığın yerden sürdürmek için Vakaya devam et'e bas.",
    "Type your learner code, then open the case.": "Öğrenci kodunu yaz, sonra vakayı aç.", "Check submitted. Press Continue.": "Kontrol gönderildi. Devam'a bas.",
    "Answer question {q}. {k} of {n} answered.": "{q}. soruyu cevapla. {k} / {n} cevaplandı.", "All answered. Submit the check.": "Hepsi cevaplandı. Kontrolü gönder.",
    "Read the messages, then enter the room.": "Mesajları oku, sonra odaya gir.",
    "Case closed. Read your report, export the results or start a new learner.": "Vaka kapandı. Raporunu oku, sonuçları dışa aktar ya da yeni öğrenci başlat.",
    "Read Buse's feedback and compare it with yours, then press Next.": "Buse'nin geri bildirimini oku ve seninkiyle karşılaştır, sonra İleri'ye bas.",
    "Press a box on the wall chart and rate it. {n} still to rate.": "Duvar tablosunda bir kutuya bas ve puanla. {n} tane kaldı.",
    "All answered. Press Stamp & close the case.": "Hepsi cevaplandı. Mühürle ve vakayı kapat'a bas.",
    "🕰️ New piece of the Flu Monday timeline. Open your 🗂️ Casebook.": "🕰️ Grip Pazartesisi zaman çizelgesinin yeni bir parçası. 🗂️ Dosya Defteri'ni aç.",

    /* instructor */
    "Answer key and navigation": "Cevap anahtarı ve gezinme", "Jump to any screen:": "Herhangi bir ekrana atla:",
    "Alignment table (generated from content)": "Hizalama tablosu (içerikten üretildi)", "Learning outcome": "Öğrenme çıktısı", "TMMi / TAMAR basis": "TMMi / TAMAR dayanağı",
    "Feedback &amp; misconception": "Geri bildirim ve yanılgı", "Test question": "Test sorusu", "Expert answers": "Uzman cevapları", "Sources:": "Kaynaklar:",
    "Test answer key": "Test cevap anahtarı", "Close instructor view": "Eğitmen görünümünü kapat",
    "Export all sessions (JSON)": "Tüm oturumları dışa aktar (JSON)", "Export all sessions (CSV)": "Tüm oturumları dışa aktar (CSV)",
    "Start over?": "Baştan başlansın mı?", "Your clues, answers, XP and test answers for this run will be cleared. Your notes stay.":
      "Bu oyundaki ipuçların, cevapların, XP'n ve test cevapların silinecek. Notların kalır.", "Yes, start over": "Evet, baştan başla",
    "TMMi reference card": "TMMi başvuru kartı",

    /* detective layer */
    "Evidence": "Kanıt", "Evidence on your desk": "Masandaki kanıtlar", "read": "okundu", "new": "yeni",
    "Your mission:": "Görevin:", "Case files": "Vaka dosyaları", "Open the evidence": "Kanıtları aç", "Read again": "Tekrar oku", "Read it": "Oku",
    "found": "bulundu", "clue": "ipucu", "Nothing to find on this paper.": "Bu kâğıtta bulunacak bir şey yok.",
    "Click the line that answers a question, then press Done.": "Bir soruyu cevaplayan satıra tıkla, sonra Tamam'a bas.",
    "Click the line that answers a question.": "Bir soruyu cevaplayan satıra tıkla.", "Line": "Satır",
    "Pinned to the board:": "Panoya iğnelendi:", "Already on the board.": "Zaten panoda.", "That line does not answer any of your questions.": "Bu satır sorularından hiçbirini cevaplamıyor.",
    "The torch picks out a line.": "El feneri bir satırı aydınlatıyor.", "Stuck? Use the torch (no XP for that clue)": "Takıldın mı? El fenerini kullan (o ipucu için XP yok)",
    "Click a pinned paper to read it, then click the line that answers a question. Each clue is pinned to the board as a note.":
      "Okumak için iğnelenmiş bir kâğıda tıkla, sonra bir soruyu cevaplayan satıra tıkla. Her ipucu panoya bir not olarak iğnelenir.",
    "Confront the suspect": "Şüpheliyle yüzleş", "Skip search (instructor)": "Aramayı atla (eğitmen)", "Skip (instructor)": "Atla (eğitmen)", "Skip hearing (instructor)": "Oturumu atla (eğitmen)",
    "One note on the board breaks this claim. Click it to tie it to {who}.": "Panodaki bir not bu iddiayı çürütüyor. {who} ile bağlamak için ona tıkla.",
    "Contradiction!": "Çelişki!", "\"And what does that prove?\" The string snaps. Try another note.": "\"Peki bu neyi kanıtlıyor?\" İp kopuyor. Başka bir not dene.",
    "And what does that prove?": "Peki bu neyi kanıtlıyor?", "The string shows your reasoning: the clue that breaks the claim.": "İp, akıl yürütmeni gösteriyor: iddiayı çürüten ipucu.",
    "Make your deductions": "Çıkarımlarını yap", "Wrong tries:": "Yanlış denemeler:", "Break the story.": "Hikâyeyi çürüt.", "No clues yet.": "Henüz ipucu yok.",
    "Story broken. Now make your deductions.": "Hikâye çürütüldü. Şimdi çıkarımlarını yap.",
    "Tap the events in the order they happened. Tap a placed event to take it back. The evidence below can help.":
      "Olaylara gerçekleştikleri sırayla dokun. Geri almak için yerleştirilmiş bir olaya dokun. Aşağıdaki kanıtlar yardımcı olabilir.",
    "The first {n} fit. Something goes wrong after that.": "İlk {n} tanesi doğru. Sonrasında bir şey ters gidiyor.",
    "The start is wrong. What was decided first, long before the outage?": "Başlangıç yanlış. Kesintiden çok önce ilk olarak ne kararlaştırıldı?",
    "That is the chain. Three clues pinned to your notebook.": "Zincir bu. Üç ipucu not defterine iğnelendi.",
    "Put the {n} events in order ({k} placed).": "{n} olayı sıraya koy ({k} yerleştirildi).", "Chain rebuilt. Continue to the suspect.": "Zincir yeniden kuruldu. Şüpheliye geç.",
    "Pick a question. Useful answers go into your notebook. A question that leads nowhere costs 5 XP.":
      "Bir soru seç. İşe yarar cevaplar not defterine girer. Hiçbir yere varmayan bir soru 5 XP'ye mal olur.",
    "Pinned to your notebook.": "Not defterine iğnelendi.", "Interesting, but it does not help the case.": "İlginç ama vakaya yardımı yok.",
    "Find the answers": "Cevapları bul",
    "Question the witnesses: {n} useful answer still to find.": "Tanıkları sorgula: bulunacak {n} işe yarar cevap kaldı.",
    "Question the witnesses: {n} useful answers still to find.": "Tanıkları sorgula: bulunacak {n} işe yarar cevap kaldı.",
    "All answers found. Continue to the suspect.": "Tüm cevaplar bulundu. Şüpheliye geç.",
    "Find {n} more clue: click a pinned paper and pick the line that answers a question.": "{n} ipucu daha bul: iğnelenmiş bir kâğıda tıkla ve bir soruyu cevaplayan satırı seç.",
    "Find {n} more clues: click a pinned paper and pick the line that answers a question.": "{n} ipucu daha bul: iğnelenmiş bir kâğıda tıkla ve bir soruyu cevaplayan satırı seç.",
    "All clues found. Continue to the suspect.": "Tüm ipuçları bulundu. Şüpheliye geç.",
    "Click the note on the board that breaks {who}'s claim.": "Panoda {who} kişisinin iddiasını çürüten nota tıkla.",
    "Click a line of testimony. <b>Press</b> it to hear more, or <b>present</b> the rule or clue that proves it false. A wrong objection costs credibility.":
      "Bir ifade satırına tıkla. Daha fazlasını duymak için <b>üstele</b> ya da yanlış olduğunu kanıtlayan kuralı veya ipucunu <b>sun</b>. Yanlış bir itiraz güvenilirliğe mal olur.",
    "Click the line in {who}'s testimony that you think is false.": "{who} kişisinin ifadesinde yanlış olduğunu düşündüğün satıra tıkla.",
    "Press the line for more, or raise an objection.": "Daha fazlası için satırda üstele ya da itiraz et.", "Press for more": "Üstele",
    "Objection! Present evidence": "İtiraz! Kanıt sun", "Pick the rule or clue that contradicts this line.": "Bu satırla çelişen kuralı ya da ipucunu seç.",
    "Rulebook (TAMAR / TMMi)": "Kural kitabı (TAMAR / TMMi)", "Clues from your Casebook": "Dosya Defteri'ndeki ipuçları", "Choose your evidence": "Kanıtını seç",
    "That does not contradict this line. Try other evidence.": "Bu, bu satırla çelişmiyor. Başka bir kanıt dene.",
    "This line may be true. Look for a line that breaks a rule.": "Bu satır doğru olabilir. Bir kuralı çiğneyen satırı ara.",
    "Objection sustained!": "İtiraz kabul edildi!", "Objection sustained. Now make your deductions.": "İtiraz kabul edildi. Şimdi çıkarımlarını yap.",
    "Wrong objections:": "Yanlış itirazlar:", "Go on, assessor. I am listening.": "Devam et, değerlendirici. Dinliyorum.",

    /* story layer: casebook, chats, training */
    "Messages": "Mesajlar", "leaked": "sızdırıldı", "Broken with a clue from your notebook": "Not defterindeki bir ipucuyla çürütüldü", "Rule:": "Kural:",
    "Everything you have found": "Bulduğun her şey",
    "Clues, broken stories and your ratings collect here as you play. In Room 3 you present them as evidence.":
      "Oynadıkça ipuçları, çürütülen hikâyeler ve puanların burada toplanır. Oda 3'te bunları kanıt olarak sunarsın.",
    "Flu Monday: what happened": "Grip Pazartesisi: ne oldu", "Not found yet. Keep investigating in Room 2.": "Henüz bulunmadı. Oda 2'de araştırmaya devam et.",
    "Clues": "İpuçları", "Broken stories": "Çürütülen hikâyeler", "None yet. Catch a suspect stretching the truth.": "Henüz yok. Gerçeği esneten bir şüpheliyi yakala.",
    "Your ratings": "Puanların", "Goal or practice": "Hedef ya da uygulama", "You": "Sen", "Expert": "Uzman",
    "Close a task to file its ratings here.": "Puanlarını buraya kaydetmek için bir görevi kapat.", "Rulebook": "Kural kitabı",
    "Pinecrest visit: Monday 09:00, main entrance.": "Pinecrest ziyareti: Pazartesi 09:00, ana giriş.", "Bring your laptop, badge and notebook.": "Dizüstü bilgisayarını, kartını ve not defterini getir.",
    "Interviews are organized by Selin Kaya (Pinecrest PMO).": "Görüşmeleri Selin Kaya (Pinecrest PMO) düzenliyor.", "Lunch is in the canteen, 3rd floor.": "Öğle yemeği kantinde, 3. kat.",
    "When is the visit?": "Ziyaret ne zaman?", "The visit is on Monday at 09:00.": "Ziyaret pazartesi saat 09:00'da.",
    "Who organizes the interviews?": "Görüşmeleri kim düzenliyor?", "Selin Kaya organizes the interviews.": "Görüşmeleri Selin Kaya düzenliyor.",
    "Nobody told us who organizes the interviews. We will just have to guess.": "Görüşmeleri kimin düzenlediğini kimse söylemedi. Tahmin etmek zorunda kalacağız.",
    "Click the line on the note that answers a question ({n}/2 found).": "Nottaki, bir soruyu cevaplayan satıra tıkla ({n}/2 bulundu).",
    "Click the sticky note on the desk to read it.": "Okumak için masadaki yapışkan nota tıkla.", "Present the clue that proves Deniz wrong.": "Deniz'in yanıldığını kanıtlayan ipucunu sun.",
    "Learn your tools, then enter Room 1.": "Araçlarını öğren, sonra Oda 1'e gir.", "Skip training": "Eğitimi atla", "Your notebook": "Not defterin",
    "<b>🎯 Step 1 of 3: Search.</b> Every case starts at a desk. Open an item, then click the <b>line</b> that answers a question in your notebook.":
      "<b>🎯 Adım 1 / 3: Ara.</b> Her vaka bir masada başlar. Bir öğeyi aç, sonra not defterindeki bir soruyu cevaplayan <b>satıra</b> tıkla.",
    "Buse's desk": "Buse'nin masası", "Sticky note": "Yapışkan not", "Click the sticky note to read it.": "Okumak için yapışkan nota tıkla.",
    "Next: catch a story": "Sıradaki: bir hikâye yakala",
    "<b>🎯 Step 2 of 3: Confront.</b> Some people stretch the truth. Present the clue that breaks their claim. A wrong clue costs nothing here, but in the case it costs <b>credibility</b>.":
      "<b>🎯 Adım 2 / 3: Yüzleş.</b> Bazı insanlar gerçeği esnetir. İddialarını çürüten ipucunu sun. Yanlış ipucu burada bir şeye mal olmaz ama vakada <b>güvenilirliğe</b> mal olur.",
    "Deniz, Northgate intern": "Deniz, Northgate stajyeri", "Oh. Selin. Right, I will call her.": "Ha. Selin. Doğru, onu arayacağım.", "Next: your tools": "Sıradaki: araçların",
    "<b>🎯 Step 3 of 3: Your tools.</b> These stay at the top of the screen for the whole case.": "<b>🎯 Adım 3 / 3: Araçların.</b> Bunlar vaka boyunca ekranın üstünde kalır.",
    "<b>Objective bar</b> Under the case map. It always tells you what to do next.": "<b>Hedef çubuğu</b> Vaka haritasının altında. Sıradaki adımı her zaman söyler.",
    "<b>Credibility</b> Buse's trust in your judgement. Wrong objections and weak ratings lower it, and sharp work raises it.":
      "<b>Güvenilirlik</b> Buse'nin muhakemene güveni. Yanlış itirazlar ve zayıf puanlar düşürür, keskin iş yükseltir.",
    "<b>Casebook</b> Every clue, broken story and rating you file. The Flu Monday timeline fills in as you find the facts.":
      "<b>Dosya Defteri</b> Kaydettiğin her ipucu, çürütülen hikâye ve puan. Gerçekleri buldukça Grip Pazartesisi zaman çizelgesi dolar.",
    "<b>Notes</b> Your own notepad. Write down anything you want to remember; it saves by itself.": "<b>Notlar</b> Kendi not defterin. Hatırlamak istediğin her şeyi yaz; kendi kendine kaydedilir.",
    "<b>XP and rank</b> Climb from Trainee to Lead Assessor. Stars show how well you closed each case.":
      "<b>XP ve rütbe</b> Stajyerlikten Baş Değerlendiriciliğe yüksel. Yıldızlar her vakayı ne kadar iyi kapattığını gösterir.",
    "<b>Hints</b> Three for the whole case. Each costs XP.": "<b>İpuçları</b> Tüm vaka için üç tane. Her biri XP'ye mal olur.",
    "<b>Field Guide</b> A one-page TMMi reference card, open at any time.": "<b>Saha Rehberi</b> Her an açılabilen tek sayfalık TMMi başvuru kartı.",
    "<b>TR / EN</b> Switch the whole game between Turkish and English. Your progress stays.": "<b>TR / EN</b> Oyunun tamamını Türkçe ile İngilizce arasında değiştir. İlerlemen korunur.",
    "That is all you need. After each case I show you my answer and my reasoning next to yours.": "İhtiyacın olan bu kadar. Her vakadan sonra kendi cevabımı ve gerekçemi seninkinin yanında göstereceğim.",
    "Enter Room 1": "Oda 1'e gir", "Learn the job in one minute": "İşi bir dakikada öğren", "Clue pinned:": "İpucu iğnelendi:",
    "Already in your notebook.": "Zaten not defterinde.", "That line does not answer a question in your notebook.": "Bu satır not defterindeki bir soruyu cevaplamıyor.",
    "That is the move. In the case, the right clue breaks the story and earns XP and credibility.": "İşte hamle bu. Vakada doğru ipucu hikâyeyi çürütür; XP ve güvenilirlik kazandırır.",
    "\"The time? That does not tell us who organizes anything.\" Try the other clue.": "\"Saat mi? Bu, kimin neyi düzenlediğini söylemiyor.\" Diğer ipucunu dene."
  };

  function L(s, vars) {
    let out = lang === "tr" && TR[s] != null ? TR[s] : s;
    if (vars) out = String(out).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return out;
  }
  /* Merge a translation into content. Objects merge key by key; arrays of objects merge by id (or by position);
     any other array (strings, tuples) is replaced whole. */
  function overlay(base, patch) {
    if (lang !== "tr" || !base || !patch) return base;
    Object.keys(patch).forEach(k => {
      const b = base[k], p = patch[k];
      if (Array.isArray(p) && Array.isArray(b) && p.length && p[0] && typeof p[0] === "object" && !Array.isArray(p[0])) {
        p.forEach((item, i) => { const t = item.id != null ? b.find(x => x && x.id === item.id) : b[i]; if (t) overlay(t, item); });
      } else if (p && typeof p === "object" && !Array.isArray(p) && b && typeof b === "object" && !Array.isArray(b)) overlay(b, p);
      else base[k] = p;
    });
    return base;
  }
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    const u = new URL(location.href); u.searchParams.delete("lang");
    if (u.href === location.href) location.reload(); else location.href = u.href;
  }
  /* Static page text marked with data-l / data-l-aria / data-l-title. */
  function staticText() {
    document.documentElement.lang = lang;
    if (lang === "tr") document.title = "Değerlendiricinin Masası — TMMi Seviye 3 ve TAMAR";
    document.querySelectorAll("[data-l]").forEach(el => { el.textContent = L(el.dataset.l); });
    document.querySelectorAll("[data-l-aria]").forEach(el => el.setAttribute("aria-label", L(el.dataset.lAria)));
    document.querySelectorAll("[data-l-title]").forEach(el => el.setAttribute("title", L(el.dataset.lTitle)));
  }
  window.L = L;
  window.I18N = { lang, L, setLang, overlay, TR };
  staticText();
})();
