// Vitrin — gençlerin eserleri: beğeni, yorum, paylaşım, yayınlama (örnek; veriler tarayıcıda saklanır)
(function () {
  'use strict';

  /* 1. Belediye adı ve etiketler */
  var b = (new URLSearchParams(location.search).get('b') || '').trim().slice(0, 40);
  var BELEDIYE = b ? (/belediye/i.test(b) ? b : b + ' Belediyesi') : 'Belediyemiz';
  function etiketYap(s) {
    return '#' + s.split(/[^0-9A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû]+/).filter(Boolean)
      .map(function (k) { return k.charAt(0).toLocaleUpperCase('tr') + k.slice(1); }).join('');
  }
  var ETIKETLER = [etiketYap(BELEDIYE), '#YapayZekaAkademisi', '#GençlerÜretiyor'];
  if (b) {
    document.querySelectorAll('[data-b]').forEach(function (e) { e.textContent = BELEDIYE; });
    var arma = document.querySelector('[data-arma]');
    if (arma) arma.textContent = b.charAt(0).toLocaleUpperCase('tr');
    document.title = 'Vitrin · ' + BELEDIYE + ' Yapay Zekâ Akademisi';
    document.querySelectorAll('[data-bag]').forEach(function (a) {
      var u = a.getAttribute('href').split('#');
      a.setAttribute('href', u[0] + '?b=' + encodeURIComponent(b) + (u[1] ? '#' + u[1] : ''));
    });
  }
  document.querySelectorAll('[data-etiket]').forEach(function (e) { e.textContent = ETIKETLER[0]; });
  document.querySelectorAll('[data-etiketler]').forEach(function (e) { e.textContent = ETIKETLER.join(' '); });

  /* 2. Menü (telefon) */
  var menuAc = document.getElementById('menuAc'), menu = document.getElementById('menu');
  menuAc.addEventListener('click', function () {
    var acik = menu.classList.toggle('acik');
    menuAc.setAttribute('aria-expanded', acik ? 'true' : 'false');
  });

  /* 3. Örnek eserler */
  var TURLER = ['Proje', 'Görsel', 'Çizgi roman', 'Oyun', 'Kısa film', 'Müzik', 'Web sitesi'];
  var ORNEK = [
    { id: 'p1', img: 'img/vitrin/proje-c.webp', ad: 'Akıllı Sulama Sistemi', tur: 'Proje', yazar: 'C. A.', yas: 17, gun: 1, b: 71, p: 26,
      aciklama: 'Toprak nem sensörü kuruyunca pompayı çalıştıran bir saksı sistemi. Yapay zekâ hava tahminine bakıp yağmur bekleniyorsa sulamayı erteliyor. Mahalle bahçesinde iki hafta denedik, su kullanımı yaklaşık üçte bir azaldı.',
      y: [['Eğitmen', 'Ölçüm tablonu da ekle, jüriler sayıları sever.'], ['M. A.', 'Okul bahçesine de kuralım.']] },
    { id: 'p2', img: 'img/vitrin/proje-a.webp', ad: 'Otonom Gözlem Dronu', tur: 'Proje', yazar: 'U. K.', yas: 18, gun: 3, b: 58, p: 17,
      aciklama: 'Gövdesini 3B yazıcıda bastığımız dron, kamerasıyla parklardaki kırık bankları ve taşan çöp kutularını tanıyıp haritada işaretliyor. Görüntü tanıma modelini 1.200 fotoğrafla eğittim.',
      y: [['Y. D.', 'Uçuş süresi kaç dakika?'], ['U. K.', 'Şu an 14 dakika, daha hafif pil deniyorum.']] },
    { id: 'p3', img: 'img/vitrin/proje-b.webp', ad: 'Yaprak Doktoru', tur: 'Proje', yazar: 'Ö. S.', yas: 16, gun: 5, b: 44, p: 21,
      aciklama: 'Domates yaprağının fotoğrafını çekince hastalığı tanıyan telefon uygulaması. Seradaki üreticilerle denedik; erken yaprak yanıklığını yüzde 90 doğrulukla buluyor.',
      y: [['Eğitmen', 'Üreticilerin yorumlarını sunuma koymayı unutma.']] },
    { id: 'e1', img: 'img/vitrin/sehir-a.webp', ad: '2040’ta Mahallemiz', tur: 'Görsel', yazar: 'E. K.', yas: 17, gun: 1, b: 48, p: 12,
      aciklama: 'Mahallemizin meydanını güneş panelli çatılar ve elektrikli otobüslerle hayal ettim. İstemi 14 kez düzelttim.',
      y: [['M. A.', 'Çeşmenin ışıkları çok güzel olmuş.'], ['Eğitmen', 'İstemdeki ışık tarifini paylaşırsan arkadaşların da dener.']] },
    { id: 'e2', img: 'img/vitrin/oyun-a.webp', ad: 'Kristal Adaları', tur: 'Oyun', yazar: 'Y. D.', yas: 18, gun: 2, b: 63, p: 19,
      aciklama: 'Uçan adalar arasında kristal toplayan bir keşif aracı. Bölümleri yapay zekâ ile tasarladım, kodu kendim yazdım.',
      y: [['B. T.', 'Üçüncü bölümde köprüden düştüm, zor ama güzel.'], ['K. S.', 'Müziğini de eklersen harika olur.']] },
    { id: 'e3', img: 'img/vitrin/cizgi-a.webp', ad: 'Tohum', tur: 'Çizgi roman', yazar: 'A. Ö.', yas: 16, gun: 3, b: 37, p: 8,
      aciklama: 'Tozlu bir şehirde tohum bulan küçük bir robotun hikâyesi. Dört karede anlatmaya çalıştım.',
      y: [['E. K.', 'Son kare çok etkileyici.']] },
    { id: 'e4', img: 'img/vitrin/anim-a.webp', ad: 'Fener', tur: 'Kısa film', yazar: 'S. Y.', yas: 17, gun: 4, b: 52, p: 15,
      aciklama: 'Ormanda kaybolan bir tilki yavrusu eski bir köprüyü buluyor. 90 saniyelik kısa filmimin bir karesi.',
      y: [['Y. D.', 'Işıklar sinema filmi gibi.'], ['Eğitmen', 'Kurgu temposu çok iyi, ses tasarımına da bakalım.']] },
    { id: 'e5', img: 'img/vitrin/muzik-a.webp', ad: 'Gece Nehri', tur: 'Müzik', yazar: 'K. S.', yas: 18, gun: 5, b: 29, p: 6,
      aciklama: 'Şehrin gece sesleriyle başlayan sakin bir parça. Albüm kapağını da yapay zekâ ile hazırladım.',
      y: [['A. Ö.', 'Ders çalışırken dinliyorum.']] },
    { id: 'e6', img: 'img/vitrin/web-a.webp', ad: 'Geri Dönüşüm Haritası', tur: 'Web sitesi', yazar: 'M. A.', yas: 17, gun: 6, b: 41, p: 22,
      aciklama: 'Mahalledeki geri dönüşüm kutularını haritada gösteren site. Kutu doluysa kullanıcılar bildirebiliyor.',
      y: [['S. Y.', 'Belediyeye önerilmeli bence.'], ['Eğitmen', 'Telefonda da çok rahat çalışıyor, tebrikler.']] },
    { id: 'e7', img: 'img/vitrin/sehir-b.webp', ad: 'Güneşli Çarşı', tur: 'Görsel', yazar: 'B. T.', yas: 16, gun: 7, b: 24, p: 4,
      aciklama: 'Eski çarşıyı yeşil çatılarla yeniden düşündüm.', y: [] },
    { id: 'e13', img: 'img/vitrin/oyun-c.webp', ad: 'Kale Yolu', tur: 'Oyun', yazar: 'B. Ç.', yas: 17, gun: 4, b: 39, p: 9,
      aciklama: 'Claude ile 3B Oyun Geliştirme kursunda yaptığım oyun: uçurumdaki kaleye giden yolda tuzaklardan kaçıyorsun. Kodu yapay zekâyla birlikte yazdım, bölümleri kendim tasarladım.',
      y: [['K. S.', 'Kale gece çok güzel görünüyor.']] },
    { id: 'e8', img: 'img/vitrin/oyun-b.webp', ad: 'Bulutların Üstünde', tur: 'Oyun', yazar: 'T. E.', yas: 17, gun: 8, b: 33, p: 7,
      aciklama: 'Üç canla bulutların arasında ilerleyen bir platform oyunu.', y: [['Y. D.', 'Kristal sayacı çok iyi düşünülmüş.']] },
    { id: 'e9', img: 'img/vitrin/cizgi-b.webp', ad: 'Çatıdaki Bahçe', tur: 'Çizgi roman', yazar: 'R. B.', yas: 18, gun: 9, b: 21, p: 3,
      aciklama: 'Aynı hikâyeyi farklı bir çizim tarzıyla denedim.', y: [] },
    { id: 'e10', img: 'img/vitrin/anim-b.webp', ad: 'Taş Köprü', tur: 'Kısa film', yazar: 'O. C.', yas: 16, gun: 10, b: 18, p: 2,
      aciklama: 'Animasyon kursunun bitirme projesi.', y: [] },
    { id: 'e11', img: 'img/vitrin/web-b.webp', ad: 'Atık Noktası Rehberi', tur: 'Web sitesi', yazar: 'H. N.', yas: 18, gun: 11, b: 15, p: 5,
      aciklama: 'İlçedeki atık toplama noktalarını türüne göre süzen bir site.', y: [] },
    { id: 'e12', img: 'img/vitrin/muzik-b.webp', ad: 'Şehir Frekansı', tur: 'Müzik', yazar: 'D. Ç.', yas: 17, gun: 12, b: 12, p: 1,
      aciklama: 'Elektronik bir deneme parçası.', y: [] }
  ];

  /* 4. Tarayıcıda saklanan durum */
  var ANAHTAR = 'yzVitrin1';
  var durum;
  try { durum = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { durum = {}; }
  durum.begen = durum.begen || {};
  durum.yorum = durum.yorum || {};
  durum.paylas = durum.paylas || {};
  durum.eser = durum.eser || [];
  function kaydet() {
    try { localStorage.setItem(ANAHTAR, JSON.stringify(durum)); }
    catch (e) { durum.eser.pop(); try { localStorage.setItem(ANAHTAR, JSON.stringify(durum)); } catch (e2) {} }
  }
  function hepsi() { return durum.eser.concat(ORNEK); }
  function bul(id) { return hepsi().filter(function (x) { return x.id === id; })[0]; }
  function begeniSay(e) { return e.b + (durum.begen[e.id] ? 1 : 0); }
  function yorumlar(e) { return e.y.concat(durum.yorum[e.id] || []); }
  function paylasSay(e) { return e.p + (durum.paylas[e.id] || 0); }
  function zaman(g) { return g === 0 ? 'Bugün' : g === 1 ? 'Dün' : g + ' gün önce'; }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* 5. Süzgeç ve ızgara */
  var secili = 'Tümü', sira = 'yeni';
  var suzgec = document.getElementById('suzgec'), izgara = document.getElementById('izgara');
  ['Tümü'].concat(TURLER).forEach(function (t) {
    var d = el('button', 'v-cip', t);
    d.type = 'button';
    d.setAttribute('aria-pressed', t === secili ? 'true' : 'false');
    d.addEventListener('click', function () {
      secili = t;
      suzgec.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === d ? 'true' : 'false'); });
      ciz();
    });
    suzgec.appendChild(d);
  });
  document.getElementById('sirala').addEventListener('change', function () { sira = this.value; ciz(); });

  function sayilar() {
    var h = hepsi();
    document.getElementById('sayEser').textContent = h.length;
    document.getElementById('sayBegeni').textContent = h.reduce(function (t, e) { return t + begeniSay(e); }, 0).toLocaleString('tr');
    document.getElementById('sayPaylas').textContent = h.reduce(function (t, e) { return t + paylasSay(e); }, 0).toLocaleString('tr');
  }

  function kart(e) {
    var k = el('article', 'v-kart');
    var dugme = el('button', 'v-kart-ac');
    dugme.type = 'button';
    dugme.setAttribute('aria-label', e.ad + ' eserini aç');
    var gorsel = el('div', 'v-kart-gorsel');
    var img = el('img');
    img.src = e.img; img.alt = e.ad; img.loading = 'lazy'; img.width = 880; img.height = 491;
    gorsel.appendChild(img);
    gorsel.appendChild(el('span', 'v-tur', e.tur));
    if (e.yeni) gorsel.appendChild(el('span', 'v-yeni', 'Senin eserin'));
    dugme.appendChild(gorsel);
    var govde = el('div', 'v-kart-govde');
    govde.appendChild(el('h3', null, e.ad));
    govde.appendChild(el('p', 'v-yazar', e.yazar + ' · ' + e.yas + ' yaş · ' + zaman(e.gun)));
    dugme.appendChild(govde);
    dugme.addEventListener('click', function () { ac(e.id); });
    k.appendChild(dugme);

    var alt = el('div', 'v-kart-alt');
    var begen = el('button', 'v-begen kucuk');
    begen.type = 'button';
    begen.setAttribute('aria-pressed', durum.begen[e.id] ? 'true' : 'false');
    begen.setAttribute('aria-label', 'Beğen');
    begen.appendChild(el('span', 'v-kalp'));
    begen.appendChild(el('b', null, String(begeniSay(e))));
    begen.addEventListener('click', function () { begenDegis(e.id); });
    alt.appendChild(begen);
    var yr = el('button', 'v-mini');
    yr.type = 'button';
    yr.textContent = yorumlar(e).length + ' yorum';
    yr.addEventListener('click', function () { ac(e.id, 'yorum'); });
    alt.appendChild(yr);
    var py = el('button', 'v-mini');
    py.type = 'button';
    py.textContent = 'Paylaş';
    py.addEventListener('click', function () { ac(e.id, 'paylas'); });
    alt.appendChild(py);
    k.appendChild(alt);
    return k;
  }

  function ciz() {
    var liste = hepsi().filter(function (e) { return secili === 'Tümü' || e.tur === secili; });
    liste.sort(function (a, c) {
      if (sira === 'begeni') return begeniSay(c) - begeniSay(a);
      if (sira === 'yorum') return yorumlar(c).length - yorumlar(a).length;
      return a.gun - c.gun;
    });
    izgara.textContent = '';
    liste.forEach(function (e) { izgara.appendChild(kart(e)); });
    document.getElementById('bos').hidden = liste.length > 0;
    sayilar();
  }

  function begenDegis(id) {
    durum.begen[id] = !durum.begen[id];
    kaydet();
    ciz();
    if (acikId === id) pencereDoldur();
  }

  /* 6. Eser penceresi */
  var pencere = document.getElementById('eserPencere'), acikId = null;
  var paylasKutu = document.getElementById('ePaylas'), paylasMetin = document.getElementById('ePaylasMetin');

  function paylasimMetni(e) {
    return '“' + e.ad + '” — ' + BELEDIYE + ' Yapay Zekâ Akademisi’nde yapay zekâ ile ürettiğim ' + e.tur.toLocaleLowerCase('tr') + '. ' + ETIKETLER.join(' ');
  }
  function eserAdresi(e) { return location.href.split('#')[0] + '#' + e.id; }
  function aglariGuncelle() {
    var e = bul(acikId), metin = paylasMetin.value, url = eserAdresi(e);
    var etiketSiz = ETIKETLER.map(function (t) { return t.slice(1); }).join(',');
    var duz = metin.replace(/#\S+/g, '').trim();
    document.getElementById('agWa').href = 'https://wa.me/?text=' + encodeURIComponent(metin + ' ' + url);
    document.getElementById('agX').href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(duz) + '&url=' + encodeURIComponent(url) + '&hashtags=' + encodeURIComponent(etiketSiz);
    document.getElementById('agFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '&hashtag=' + encodeURIComponent(ETIKETLER[0]);
    document.getElementById('agLi').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
  }
  paylasMetin.addEventListener('input', aglariGuncelle);

  function paylasildi(ag) {
    durum.paylas[acikId] = (durum.paylas[acikId] || 0) + 1;
    kaydet();
    document.getElementById('ePaylasDurum').textContent = ag + ' paylaşımı açıldı. Etiketler metinde hazır.';
    ciz();
  }
  ['agWa', 'agX', 'agFb', 'agLi'].forEach(function (id) {
    document.getElementById(id).addEventListener('click', function () { paylasildi(this.textContent); });
  });
  function kopyala(sonra) {
    var m = paylasMetin.value + ' ' + eserAdresi(bul(acikId));
    var bitti = function () { sonra(); };
    if (navigator.clipboard) navigator.clipboard.writeText(m).then(bitti, function () { paylasMetin.select(); document.execCommand('copy'); bitti(); });
    else { paylasMetin.select(); document.execCommand('copy'); bitti(); }
  }
  document.getElementById('agKopya').addEventListener('click', function () {
    kopyala(function () { document.getElementById('ePaylasDurum').textContent = 'Metin ve bağlantı kopyalandı.'; });
  });
  document.getElementById('agIg').addEventListener('click', function () {
    var e = bul(acikId), durumP = document.getElementById('ePaylasDurum');
    // Telefonda: görsel ve metin cihazın paylaşım menüsüne gider (Instagram seçilebilir)
    if (navigator.share && navigator.canShare) {
      fetch(e.img).then(function (r) { return r.blob(); }).then(function (bl) {
        var dosya = new File([bl], e.id + '.' + (bl.type.split('/')[1] || 'jpg'), { type: bl.type });
        var veri = { files: [dosya], text: paylasMetin.value };
        if (!navigator.canShare(veri)) throw new Error('dosya');
        return navigator.share(veri);
      }).then(function () { paylasildi('Instagram'); })
        .catch(function () { kopyala(function () { durumP.textContent = 'Metin kopyalandı. Instagram’da görseli yükleyip açıklamaya yapıştır.'; }); });
    } else {
      kopyala(function () { durumP.textContent = 'Metin kopyalandı. Instagram’da görseli yükleyip açıklamaya yapıştır.'; });
    }
  });

  function pencereDoldur() {
    var e = bul(acikId);
    var g = document.getElementById('eGorsel');
    g.src = e.img; g.alt = e.ad;
    document.getElementById('eTur').textContent = e.tur;
    document.getElementById('eBaslik').textContent = e.ad;
    document.getElementById('eYazar').textContent = e.yazar + ' · ' + e.yas + ' yaş · ' + zaman(e.gun);
    document.getElementById('eAciklama').textContent = e.aciklama || '';
    var bg = document.getElementById('eBegen');
    bg.setAttribute('aria-pressed', durum.begen[e.id] ? 'true' : 'false');
    document.getElementById('eBegeniSay').textContent = begeniSay(e);
    var ul = document.getElementById('eYorumlar');
    ul.textContent = '';
    var ys = yorumlar(e);
    document.getElementById('eYorumSay').textContent = ys.length;
    ys.forEach(function (y) {
      var li = el('li');
      li.appendChild(el('b', y[0] === 'Eğitmen' ? 'v-egitmen' : null, y[0]));
      li.appendChild(el('span', null, y[1]));
      ul.appendChild(li);
    });
  }

  function ac(id, bolum) {
    acikId = id;
    paylasKutu.hidden = bolum !== 'paylas';
    paylasMetin.value = paylasimMetni(bul(id));
    document.getElementById('ePaylasDurum').textContent = '';
    aglariGuncelle();
    pencereDoldur();
    if (!pencere.open) pencere.showModal();
    if (bolum === 'yorum') document.getElementById('eYorumMetin').focus();
    if (bolum === 'paylas') paylasMetin.focus();
    history.replaceState(null, '', '#' + id);
  }
  document.getElementById('eBegen').addEventListener('click', function () { begenDegis(acikId); });
  document.getElementById('ePaylasAc').addEventListener('click', function () {
    paylasKutu.hidden = !paylasKutu.hidden;
    if (!paylasKutu.hidden) paylasMetin.focus();
  });
  document.getElementById('eYorumForm').addEventListener('submit', function (o) {
    o.preventDefault();
    if (!acikId) return;
    var g = document.getElementById('eYorumMetin'), m = g.value.trim();
    if (!m) return;
    (durum.yorum[acikId] = durum.yorum[acikId] || []).push(['Sen', m.slice(0, 280)]);
    kaydet();
    g.value = '';
    pencereDoldur();
    ciz();
  });

  /* Pencereleri kapatma */
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (o) { if (o.target === d || o.target.hasAttribute('data-kapat')) d.close(); });
    d.addEventListener('close', function () {
      if (d === pencere) { acikId = null; history.replaceState(null, '', location.pathname + location.search); }
    });
  });

  /* 7. Yayınlama */
  var yayin = document.getElementById('yayinPencere'), yTur = document.getElementById('yTur');
  TURLER.forEach(function (t) { yTur.appendChild(el('option', null, t)); });
  var yGorsel = null;
  document.getElementById('yayinlaAc').addEventListener('click', function () {
    document.getElementById('yNot').textContent = 'Örnek sitede eser yalnız bu tarayıcıda görünür.';
    yayin.showModal();
  });
  document.getElementById('yDosya').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f || !/^image\//.test(f.type)) return;
    var img = new Image();
    img.onload = function () {
      var oran = Math.min(1, 880 / img.naturalWidth);
      var c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * oran); c.height = Math.round(img.naturalHeight * oran);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      yGorsel = c.toDataURL('image/jpeg', 0.8);
      var on = document.getElementById('yOnizleme');
      on.src = yGorsel; on.hidden = false;
      document.getElementById('dosyaYazi').textContent = f.name;
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(f);
  });
  document.getElementById('yayinForm').addEventListener('submit', function (o) {
    o.preventDefault();
    var ad = document.getElementById('yAd').value.trim(), not = document.getElementById('yNot');
    if (!yGorsel || !ad) { not.textContent = 'Bir görsel seç ve eserine ad ver.'; return; }
    var oto = [].slice.call(this.querySelectorAll('input[name=oto]:checked')).map(function (x) { return x.value; });
    var e = { id: 's' + Date.now(), img: yGorsel, ad: ad.slice(0, 60), tur: yTur.value, yazar: 'Sen', yas: 17, gun: 0, b: 0, p: oto.length,
      aciklama: document.getElementById('yAciklama').value.trim().slice(0, 400), y: [], yeni: true };
    durum.eser.unshift(e);
    kaydet();
    this.reset();
    yGorsel = null;
    document.getElementById('yOnizleme').hidden = true;
    document.getElementById('dosyaYazi').textContent = 'Görsel seç: kapak, ekran görüntüsü ya da afiş';
    yayin.close();
    secili = 'Tümü';
    suzgec.querySelectorAll('button').forEach(function (x, i) { x.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); });
    document.getElementById('sirala').value = sira = 'yeni';
    ciz();
    ac(e.id, 'paylas');
    if (oto.length) document.getElementById('ePaylasDurum').textContent =
      'Gerçek portalda bu eser ' + oto.join(', ') + ' hesaplarında ' + ETIKETLER[0] + ' etiketiyle kendiliğinden paylaşılır.';
  });

  /* 8. Başlat */
  ciz();
  if (location.hash && bul(location.hash.slice(1))) ac(location.hash.slice(1));
})();
