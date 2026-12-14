// Çubuk Belediyesi sayfası ayarları — metinler buradan değişir.
window.SAYFA = {
  belediye: 'Çubuk Belediyesi',
  // Belediye logosu (ör. 'img/cubuk-logo.png'). Boşsa yer tutucu.
  logo: 'img/cubuk-logo.webp',

  // Açılış: temsilî başkan Çubuk'ta yürürken konuşur (sırayla)
  konusma: [
    'Merhaba Çubuklu gençler!',
    'Cumhurbaşkanımızın gösterdiği hedefte Çubuk yerini alıyor.',
    'Hedef Türkiye’nin, adım Çubuk’tan!',
    'Cumhurbaşkanımızın Yapay Zekâ Eylem Planı’ndaki hedef çok açık:',
    '81 ilde açılacak atölyelerle iki yılda 5 milyon vatandaşa yapay zekâ eğitimi.',
    '10 bin ileri düzey yapay zekâ uzmanı, 100 bin uygulama profesyoneli.',
    'Çubuk olarak bu hedefe kendi bilişim atölyemizle katkı veriyoruz.',
    'Kodlama, yapay zekâ, robotik ve tasarım eğitimleri artık her mahallemizde.',
    'Haydi gençler, aşağıdan size uygun eğitimi seçin!',
  ],

  // "Başkanı dinle" konuşmasının balondaki cümleleri: [saniye, metin]
  konusmaTam: [
    [0, 'Değerli gençler, kıymetli Çubuklular.'],
    [2.8, 'Cumhurbaşkanımız, Türkiye’yi yapay zekâ çağının öncü ülkeleri arasına taşıma hedefini ortaya koydu.'],
    [7.6, 'Yol haritası belli:'],
    [9.4, '81 ilde yapay zekâ okuryazarlığı atölyeleri,'],
    [13.2, 'iki yılda 5 milyon vatandaşımıza eğitim.'],
    [16.0, 'Cumhurbaşkanımızın gösterdiği bu hedef, bizim için bir görevdir.'],
    [20.4, 'Çubuk olarak bu seferberlikte ilk adımı atanlardan olmak istiyoruz.'],
    [24.7, 'Mode Academy iş birliğiyle Gençlik Bilişim Atölyemizi açıyoruz.'],
    [28.5, 'Yazılım, yapay zekâ, oyun geliştirme, üç boyutlu tasarım;'],
    [31.6, 'hepsi ücretsiz, hepsi evinizden.'],
    [34.8, 'Gençler, siz öğrenin, siz üretin.'],
    [38.3, 'Cumhurbaşkanımızın işaret ettiği yolda biz arkanızdayız.'],
    [42.0, 'Hedef Türkiye’nin, adım Çubuk’tan.'],
  ],

  // Kaydırırken köşedeki rehber başkanın bölüm bölüm söyledikleri
  rehber: {
    yolculuk: 'Şimdi Çubuk’un üzerinden bir [pencereye] uçalım.',
    egitimler: 'Bir [grup seç]; hangi kursu hangi sırayla alacağını göstereyim.',
    ornek: '[Derslerin içi] böyle görünüyor. Bir göz at!',
    belediye: 'Belediyemiz duyurur, öğretmenlerimiz atölye açar; sonuçları [tek ekrandan] izleriz.',
    sss: 'Aklına takılanı [sor]; yanıtı burada.',
    egitmen: 'Öğretmenlerimiz de burada; her öğrenci [yakından] takip ediliyor.',
    ussu: 'Takımını Proje Üssü’nde [kendin kur], yarışmaya hazırlan.',
    robot: '[Robotunu kur], takımını Proje Üssü’nde topla, yarışmaya hazırlan.',
    sertifika: 'Başarıyla bitirdiğin her kurs için [sertifikan] hazır.',
    yol: 'Lise yıllarını bir [portfolyoya] dönüştürmenin yolu bu.',
    takvim: 'Bu dönemin [takvimi] burada. Kaçırma!',
    aile: 'Aileler için de her şeyi düşündük.',
    kapanis: 'Başvuru [ücretsiz]. Seni aramızda görmek istiyorum!',
  },

  // Alanlara göre sıralı kurs yolları
  yollar: [ { "id": "oyun", "ad": "Oyun Geliştirme", "yas": "12–18", "ozet": "Oyun motorunu tanı, kodla, kendi 3B oyununu web’de ve Unity’de yayınla.", "kariyer": "Oyun programcılığı · Yazılım mühendisliği", "kurslar": [ { "g": 42, "ad": "Unity ile Oyun Programlama (Seyyah 1)", "slug": "unity-ile-oyun-programlama-seyyah-1-42", "seviye": "Başlangıç" }, { "g": 47, "ad": "Unity ile Oyun Programlama (Kaşif 1)", "slug": "unity-ile-oyun-programlama-ka%C5%9Fif-1-47", "seviye": "Başlangıç" }, { "g": 7, "ad": "C# Programlama", "slug": "c-programlama-7", "seviye": "Orta" }, { "g": "ug", "ad": "Unity ile Oyun Geliştirme", "slug": "unity-ile-oyun-gelistirme-egitimi", "seviye": "Orta" }, { "g": 105, "ad": "Claude ile 3D Oyun Yapımı 1 · Oyunun Dünyası", "slug": "claude-ile-3d-oyun-yap%C4%B1m%C4%B1-1--oyunun-d%C3%BCnyas%C4%B1-105", "seviye": "İleri" }, { "g": 106, "ad": "Claude ile 3D Oyun Yapımı 2 · Web’de Oyun", "slug": "claude-ile-3d-oyun-yap%C4%B1m%C4%B1-2--webde-oyun-106", "seviye": "İleri" }, { "g": 107, "ad": "Claude ile 3D Oyun Yapımı 3 · Unity’ye Taşı", "slug": "claude-ile-3d-oyun-yap%C4%B1m%C4%B1-3--unityye-ta%C5%9F%C4%B1-107", "seviye": "İleri" } ] }, { "id": "robotik", "ad": "Robotik ve Elektronik", "yas": "10–18", "ozet": "Sanal devre laboratuvarından gerçek Arduino kartına; robot yarışlarına hazırlık.", "kariyer": "Elektrik-elektronik · Mekatronik mühendisliği", "kurslar": [ { "g": 46, "ad": "Tinkercad Devrelere Giriş", "slug": "tinkercad-devrelere-giri%C5%9F-46", "seviye": "Başlangıç" }, { "g": 49, "ad": "Tinkercad ile Temel Devre Elemanları", "slug": "tinkercad-ile-temel-devre-elemanlar%C4%B1-49", "seviye": "Başlangıç" }, { "g": 86, "ad": "Tinkercad Devre Projeleri", "slug": "tinkercad-devre-projeleri-86", "seviye": "Orta" }, { "g": 103, "ad": "Arduino ile Robotik Kodlama", "slug": "arduino-ile-robotik-kodlama-103", "seviye": "İleri" } ] }, { "id": "yz", "ad": "Yapay Zekâ", "yas": "10–18", "ozet": "Gören, duyan ve öğrenen makinelerden Python ile makine öğrenmesine.", "kariyer": "Bilgisayar mühendisliği · Veri bilimi", "kurslar": [ { "g": 87, "ad": "Harezmî ile Yapay Zekâ 1 · Görmek", "slug": "pictoblox-yz-zeka-87", "seviye": "Başlangıç" }, { "g": 100, "ad": "Harezmî ile Yapay Zekâ 2 · Duymak ve Hareket", "slug": "harezmi-ile-yapay-zeka-2-duymak-ve-hareket-100", "seviye": "Başlangıç" }, { "g": 101, "ad": "Harezmî ile Yapay Zekâ 3 · Öğrenen Makineler", "slug": "harezmi-ile-yapay-zeka-3-ogrenen-makineler-101", "seviye": "Orta" }, { "g": 28, "ad": "Yapay Zekâ 1 [Bilgi İşleme]", "slug": "yapay-zeka-1-bilgi-i%CC%87%C5%9Fleme-28", "seviye": "Orta" }, { "g": 93, "ad": "Prompt Mühendisliği", "slug": "prompt-m%C3%BChendisli%C4%9Fi-93", "seviye": "Orta" }, { "g": 94, "ad": "Python ile Makine Öğrenmesi", "slug": "python-ile-makine-%C3%B6%C4%9Frenmesi-94", "seviye": "İleri" }, { "g": 104, "ad": "Temel Seviye Pekiştirmeli Öğrenme", "slug": "temel-seviye-peki%C5%9Ftirmeli-%C3%B6%C4%9Frenme-104", "seviye": "İleri" } ] }, { "id": "yazilim", "ad": "Yazılım", "yas": "12–18", "ozet": "Python’la algoritma kur, nesneye yönelik düşün, web’de kendi uygulamanı yayınla.", "kariyer": "Yazılım geliştirme · Bilgisayar mühendisliği", "kurslar": [ { "g": 20, "ad": "Python", "slug": "python-20", "seviye": "Başlangıç" }, { "g": 79, "ad": "Python OOP Yapıları", "slug": "python-opp-yap%C4%B1lar%C4%B1-79", "seviye": "Orta" }, { "g": 91, "ad": "Web Geliştirme I", "slug": "web-geli%C5%9Ftirme-i-91", "seviye": "Orta" }, { "g": 92, "ad": "Web Geliştirme II", "slug": "web-geli%C5%9Ftirme-ii-92", "seviye": "İleri" } ] }, { "id": "tasarim", "ad": "3B Tasarım ve Üretim", "yas": "10–18", "ozet": "Tinkercad’de ilk modelden Fusion’da elektrikli araç tasarımına.", "kariyer": "Makine · Endüstriyel tasarım", "kurslar": [ { "g": 44, "ad": "Tinkercad ile 3D Tasarıma Giriş", "slug": "tinkercad-ile-3d-tasar%C4%B1ma-giri%C5%9F-44", "seviye": "Başlangıç" }, { "g": 48, "ad": "Tinkercad Temel Şekiller ile Tasarım", "slug": "tinkercad-temel-%C5%9Fekiller-i%CC%87le-tasar%C4%B1m-48", "seviye": "Başlangıç" }, { "g": 84, "ad": "Tinkercad 3B Modelleme Projeleri", "slug": "tinkercad-3b-modelleme-projeleri-84", "seviye": "Orta" }, { "g": 90, "ad": "Autodesk Fusion ile 3B Tasarım", "slug": "autodesk-fusion-ile-3b-tasar%C4%B1m-90", "seviye": "Orta" }, { "g": 102, "ad": "Autodesk Fusion ile Elektrikli Araç Tasarımı", "slug": "autodesk-fusion-ile-elektrikli-ara%C3%A7-tasar%C4%B1m%C4%B1-102", "seviye": "İleri" } ] }, { "id": "animasyon", "ad": "Animasyon ve Sanal Gerçeklik", "yas": "13–18", "ozet": "Blender’da modelle, Unreal Engine’de sahne kur, sanal gerçeklikte sun.", "kariyer": "Animasyon · Görsel efekt · Mimari görselleştirme", "kurslar": [ { "g": 38, "ad": "Blender ile Temel Tasarım (Seyyah)", "slug": "blender-ile-temel-tasar%C4%B1m-seyyah-38", "seviye": "Başlangıç" }, { "g": 9, "ad": "Blender 4.3 Giriş", "slug": "blender-43-giri%C5%9F-9", "seviye": "Başlangıç" }, { "g": 41, "ad": "Blender 4.5 ile Modelleme (Kaşif 1)", "slug": "blender-45-i%CC%87le-modelleme-ka%C5%9Fi%CC%87f-1-41", "seviye": "Orta" }, { "g": 8, "ad": "Unreal Engine ile Animasyon", "slug": "Unreal-Engine-ile-Animasyon-E%C4%9Fitimi-8", "seviye": "Orta" }, { "g": 15, "ad": "Unreal Engine ile Animasyon · İkinci Kur", "slug": "unreal-engine-ile-animasyon-e%C4%9Fitimi-ikinci-kur-15", "seviye": "İleri" }, { "g": 12, "ad": "Unreal Engine Çevre Tasarımı", "slug": "unreal-engine-%C3%A7evre-tasar%C4%B1m-e%C4%9Fitimi-12", "seviye": "İleri" }, { "g": 6, "ad": "Twinmotion ile Sanal Gerçeklik", "slug": "twinmotion-ile-sanal-ger%C3%A7eklik-6", "seviye": "İleri" } ] } ],

  // Örnek ders sayfaları (giriş yapınca açılır)
  ornekDersler: [ { "ad": "Arduino ile Robotik Kodlama", "ders": "1.1 İlk kod: yanıp sönen LED", "img": "arduino", "url": "egitimler.html#kurs=ar103", "etiket": "Robotik" }, { "ad": "Claude ile 3D Oyun Yapımı 1", "ders": "1.1 Kurs ve oyun tanıtımı", "img": "claude-oyun", "url": "egitimler.html#kurs=c105", "etiket": "Oyun" }, { "ad": "Blender 4.3 Giriş", "ders": "Arayüz ve temel araçlar", "img": "blender", "url": "egitimler.html#kurs=b9", "etiket": "3B Animasyon" }, { "ad": "Tinkercad Devrelere Giriş", "ders": "1.1 Tinkercad Devreler Giriş", "img": "tinkercad", "url": "egitimler.html#kurs=tc46", "etiket": "Elektronik" } ],
};
