// Belediye Yapay Zekâ Akademisi — örnek site
// Belediye adı adresten verilebilir: index.html?b=Çubuk  →  "Çubuk Belediyesi"
(function () {
  'use strict';

  /* 1. Belediye adı */
  var b = new URLSearchParams(location.search).get('b');
  if (b) {
    b = b.trim().slice(0, 40);
    if (b) {
      var ad = /belediye/i.test(b) ? b : b + ' Belediyesi';
      document.querySelectorAll('[data-b]').forEach(function (e) { e.textContent = ad; });
      var arma = document.querySelector('[data-arma]');
      if (arma) arma.textContent = b.charAt(0).toLocaleUpperCase('tr');
      document.title = ad + ' Yapay Zekâ Akademisi · Örnek site';
      document.querySelectorAll('[data-bag]').forEach(function (a) {
        var u = a.getAttribute('href').split('#');
        a.setAttribute('href', u[0] + '?b=' + encodeURIComponent(b) + (u[1] ? '#' + u[1] : ''));
      });
    }
  }

  /* 2. Eğitim yolları */
  var YOLLAR = [
    {
      ad: 'Makine Öğrenmesi', no: '01', hedef: '5 milyon vatandaşa eğitim',
      ozet: 'Rehberin Harezmî ile yapay zekânın nasıl gördüğünü, duyduğunu ve öğrendiğini deneyerek kavra.',
      kazanim: 'Yapay zekânın ne yapıp ne yapamadığını açıklar, kendi modelini eğitir.',
      k: [
        ['87', 'Makinenin Gözü · Görüntü ve Yüz Tanıma', 64, 1251090962],
        ['100', 'Makinenin Kulağı · Ses, Dil ve Hareket', 147, 1251090976],
        ['101', 'Model Atölyesi · Kendi Yapay Zekânı Eğit', 49, 1251090987]
      ]
    },
    {
      ad: 'Üretken yapay zekâ', no: '02', hedef: '100 bin uygulama profesyoneli',
      ozet: 'Doğru istemi yazmayı öğren; görsel, video, müzik, çizgi roman, oyun ve web sitesi üret.',
      kazanim: 'Bir fikri istemle görsele, videoya ve sese dönüştürür; işini portfolyoya koyar.',
      k: [
        ['58', 'Prompt Yazımı · Görsel Tasarım Atölyesi', 115, 1176668336],
        ['60', 'Video Üretim Atölyesi', 88, 1175992553],
        ['56', 'Müzik ve Ses Atölyesi', 52, 1222505881],
        ['72', 'Animasyon Filmi Üretim Atölyesi', 47, 1188067703],
        ['hikaye', 'Hikâye ve Çizgi Roman Atölyesi', 0, 1219496211],
        ['yzoyun', 'Oyun Geliştirme', 0, 1226771545],
        ['yzweb', 'Web Sitesi Kurma', 0, 1244411653]
      ]
    },
    {
      ad: 'Otomasyon ve asistanlar', no: '03', hedef: '100 bin uygulama profesyoneli',
      ozet: 'Tekrarlayan işleri yapay zekâya devret; kendi sohbet asistanını ve iş akışını kur.',
      kazanim: 'Bir işi baştan sona yürüten yapay zekâ asistanı kurar ve yayına alır.',
      k: [
        ['54', 'Herkes İçin n8n: Temel Otomasyon', 62, 1207766520],
        ['55', 'n8n ile Kendi Chatbot’unu ve API’ni Tasarla', 88, 1208162230],
        ['78', 'n8n ve Yapay Zekâ ile Otonom İçerik Üretimi', 102, 1208793877]
      ]
    },
    {
      ad: 'Yapay zekâ mühendisliği', no: '04', hedef: '10 bin ileri düzey uzman',
      ozet: 'Python ile başla, veriden öğrenen modeller kur. Üniversitede bu alanı seçecek gençler için.',
      kazanim: 'Python ile veri hazırlar, makine öğrenmesi modeli eğitir ve sonucunu yorumlar.',
      k: [
        ['20', 'Python', 286, 1042660732],
        ['79', 'Python OOP Yapıları', 134, 1211634834],
        ['py89', 'Python’da Bir Üst Seviye', 129, 1236887331],
        ['94', 'Python ile Makine Öğrenmesi', 268, 1244751283],
        ['104', 'Temel Seviye Pekiştirmeli Öğrenme', 193, 1251073854],
        ['dl', 'Derin Öğrenme', 0],
        ['nlp', 'Doğal Dil İşleme', 0],
        ['llm', 'Büyük Dil Modelleri', 0]
      ]
    },
    {
      ad: 'YZ ile 2B-3B Oyun Geliştirme', no: '05', hedef: '100 bin uygulama profesyoneli',
      ozet: 'Yapay zekâ ile oyun tasarla; kod yazarak ya da kodsuz, oynanabilir 2B ve 3B oyunlar üret.',
      kazanim: 'Kendi 2B ya da 3B oyununu tasarlar, oynanabilir hâle getirir ve yayınlar.',
      k: [
        ['claude3d-1', 'Claude ile 3B Oyun Geliştirme 1 · Oyunun Dünyası', 44, 1251578312],
        ['claude3d-2', 'Claude ile 3B Oyun Geliştirme 2 · Web’de Oyun', 45, 1251579626],
        ['claude3d-3', 'Claude ile 3B Oyun Geliştirme 3 · Unity’ye Taşı', 18, 1251743102],
        ['unity', 'Kodsuz Unity ile Oyun Geliştirme', 0, 1224293960]
      ]
    }
  ];

  // Sıra: Üretken yapay zekâ, Oyun geliştirme, Makine öğrenmesi, Otomasyon, Mühendislik
  YOLLAR = [YOLLAR[1], YOLLAR[4], YOLLAR[0], YOLLAR[2], YOLLAR[3]];
  var HEDEFLER = ['5 milyon vatandaşa eğitim', '100 bin uygulama profesyoneli',
    '100 bin uygulama profesyoneli', '100 bin uygulama profesyoneli', '10 bin ileri düzey uzman'];
  YOLLAR.forEach(function (y, i) { y.no = '0' + (i + 1); y.hedef = HEDEFLER[i]; });
  var SEVIYE = { 'Üretken yapay zekâ': 'Başlangıç', 'YZ ile 2B-3B Oyun Geliştirme': 'Başlangıç → Orta',
    'Makine Öğrenmesi': 'Başlangıç', 'Otomasyon ve asistanlar': 'Orta', 'Yapay zekâ mühendisliği': 'Orta → İleri' };


  /* Kurslarda kullanılan araçlar (Mode Academy ders başlıkları ve kurs açıklamalarından) */
  var ARACLAR = {
    '87': ['PictoBlox'], '100': ['PictoBlox'], '101': ['PictoBlox', 'Teachable Machine'],
    '58': ['Gemini', 'Google Flow'], '60': ['Google Flow', 'Gemini', 'Dreamina'],
    '56': ['ElevenLabs', 'Suno', 'CapCut', 'Pixabay'], '72': ['Gemini', 'ElevenLabs', 'CapCut'],
    'hikaye': ['Gemini', 'NotebookLM', 'Google Flow', 'Canva'], 'yzoyun': ['Gemini Canvas'],
    'yzweb': ['HTML', 'CSS', 'JavaScript'],
    '54': ['n8n', 'Docker', 'Google Sheets', 'Gmail'], '55': ['n8n', 'OpenRouter', 'Supabase', 'Google Sheets'],
    '78': ['n8n', 'OpenRouter', 'Apify', 'Telegram', 'Google Drive', 'YouTube'],
    '20': ['Python'], '79': ['Python'], 'py89': ['Python', 'Antigravity', 'Flask', 'GitHub'],
    '94': ['Python', 'Jupyter', 'pandas', 'scikit-learn'], '104': ['Python', 'Gymnasium'],
    'claude3d-1': ['Claude', 'Google Flow', 'Blender', 'Tripo', 'Mixamo', 'Git'],
    'claude3d-2': ['Claude', 'Three.js', 'Rapier', 'ElevenLabs', 'itch.io'],
    'claude3d-3': ['Claude', 'Unity', 'Cinemachine'],
    'unity': ['Unity', 'Antigravity', 'VS Code', 'Gemini', 'ChatGPT']
  };
  function yolAraclari(y) {
    var hepsi = [];
    y.k.forEach(function (k) { (ARACLAR[k[0]] || []).forEach(function (a) { if (hepsi.indexOf(a) < 0) hepsi.push(a); }); });
    return hepsi;
  }

  var sekme = document.getElementById('yolSekme'), panel = document.getElementById('yolPanel');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function yolGoster(i) {
    var y = YOLLAR[i];
    sekme.querySelectorAll('button').forEach(function (d, n) {
      d.setAttribute('aria-selected', n === i ? 'true' : 'false');
      d.tabIndex = n === i ? 0 : -1;
    });
    panel.textContent = '';
    panel.setAttribute('aria-labelledby', 'yolSekme' + i);
    var ust = el('div', 'yol-ust');
    var sol = el('div', 'yol-sol');
    sol.appendChild(el('h3', '', y.ad));
    sol.appendChild(el('p', 'yol-ozet', y.ozet));
    var kaz = el('p', 'yol-kazanim');
    kaz.appendChild(el('b', '', 'Yolun sonunda: '));
    kaz.appendChild(document.createTextNode(y.kazanim));
    sol.appendChild(kaz);
    ust.appendChild(sol);

    // Ulusal hedef kartı: sayı büyük, açıklama altında
    var hp = y.hedef.match(/^([\d.,]+ (?:milyon|bin))\s+(.*)$/) || [null, y.hedef, ''];
    var hk = el('div', 'yol-hedefkart');
    hk.appendChild(el('small', '', 'Ulusal hedef'));
    hk.appendChild(el('b', '', hp[1]));
    hk.appendChild(el('span', '', hp[2]));
    ust.appendChild(hk);

    // Tek satırlık özet şerit: seviye, kurs, ders, ön bilgi + araçlar
    var serit = el('div', 'yol-serit');
    var toplam = y.k.reduce(function (t, k) { return t + (k[2] || 0); }, 0);
    var bilgi = el('ul', 'yol-bilgi');
    [['Seviye', SEVIYE[y.ad] || 'Başlangıç'], ['Kurs', y.k.length], ['Ders', toplam ? toplam + '+' : 'Yakında'], ['Ön bilgi', 'Gerekmez']].forEach(function (s) {
      var li = el('li'); li.appendChild(el('small', '', s[0])); li.appendChild(el('b', '', String(s[1]))); bilgi.appendChild(li);
    });
    serit.appendChild(bilgi);
    var ya = yolAraclari(y);
    if (ya.length) {
      var ar = el('div', 'yol-araclar');
      ar.appendChild(el('small', '', 'Araçlar'));
      var ul = el('ul');
      ya.forEach(function (a) { ul.appendChild(el('li', '', a)); });
      ar.appendChild(ul);
      serit.appendChild(ar);
    }
    ust.appendChild(serit);
    panel.appendChild(ust);

    var liste = el('ol', 'kurslar');
    y.k.forEach(function (k, n) {
      var li = el('li', 'kurs');
      var img = document.createElement('img');
      img.src = 'img/kurs/' + k[0] + '.webp';
      img.alt = '';
      img.loading = 'lazy';
      img.width = 480; img.height = 270;
      var kapak = el('span', 'kurs-kapak');
      kapak.appendChild(img);
      kapak.appendChild(el('i', '', String(n + 1)));
      li.appendChild(kapak);
      li.appendChild(el('b', '', k[1]));
      li.appendChild(el('small', '', k[2] ? k[2] + ' ders · sertifikalı' : 'Sertifikalı'));
      if (ARACLAR[k[0]]) li.appendChild(el('span', 'kurs-arac', ARACLAR[k[0]].join(' · ')));
      if (k[3]) {
        li.classList.add('videolu');
        kapak.appendChild(el('span', 'oynat-isaret', 'Tanıtımı izle'));
        li.tabIndex = 0;
        li.setAttribute('role', 'button');
        li.setAttribute('aria-label', k[1] + ' tanıtım videosunu izle');
        li.addEventListener('click', function () { videoAc(k[3], k[1]); });
        li.addEventListener('keydown', function (o) { if (o.key === 'Enter' || o.key === ' ') { o.preventDefault(); videoAc(k[3], k[1]); } });
      }
      liste.appendChild(li);
    });
    panel.appendChild(liste);
  }


  /* Kurs tanıtım videosu (Mode Academy derslerinden, Vimeo) */
  var vPen = document.getElementById('kursVideo');
  function videoAc(id, ad) {
    if (!vPen) return;
    var bv = document.getElementById('baskanVideo');
    if (bv && !bv.paused) bv.pause();
    vPen.querySelector('h3').textContent = ad;
    var f = document.createElement('iframe');
    f.src = 'https://player.vimeo.com/video/' + id + '?autoplay=1&title=0&byline=0&portrait=0&dnt=1';
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    f.title = ad + ' tanıtım videosu';
    var kutu = vPen.querySelector('.kv-oynatici');
    kutu.textContent = '';
    kutu.appendChild(f);
    vPen.showModal();
  }
  if (vPen) {
    vPen.addEventListener('close', function () { vPen.querySelector('.kv-oynatici').textContent = ''; });
    vPen.addEventListener('click', function (o) { if (o.target === vPen || o.target.closest('.kv-kapat')) vPen.close(); });
  }

  if (sekme && panel) {
    YOLLAR.forEach(function (y, i) {
      var d = el('button', 'sekme');
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.id = 'yolSekme' + i;
      d.setAttribute('aria-controls', 'yolPanel');
      d.appendChild(el('i', '', y.no));
      d.appendChild(el('b', '', y.ad));
      d.appendChild(el('small', '', y.k.length + ' kurs'));
      d.addEventListener('click', function () { yolGoster(i); });
      d.addEventListener('keydown', function (o) {
        if (o.key !== 'ArrowRight' && o.key !== 'ArrowLeft') return;
        var s = (i + (o.key === 'ArrowRight' ? 1 : YOLLAR.length - 1)) % YOLLAR.length;
        yolGoster(s);
        sekme.querySelectorAll('button')[s].focus();
      });
      sekme.appendChild(d);
    });
    yolGoster(0);
  }

  /* 3. Menü (telefon) */
  var ac = document.getElementById('menuAc'), menu = document.getElementById('menu');
  if (ac && menu) {
    ac.addEventListener('click', function () {
      var acik = menu.classList.toggle('acik');
      ac.setAttribute('aria-expanded', acik ? 'true' : 'false');
    });
    menu.addEventListener('click', function (o) {
      if (o.target.tagName === 'A') { menu.classList.remove('acik'); ac.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* 4. Görününce beliren bölümler */
  var hedefler = document.querySelectorAll('.bolum-ust, .hedefler li, .adimlar li, .kazanc li, .pano, .yol-sekme, details');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('hareket');
    var g = new IntersectionObserver(function (kayit) {
      kayit.forEach(function (k) {
        if (k.isIntersecting) { k.target.classList.add('gorundu'); g.unobserve(k.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    hedefler.forEach(function (e) { g.observe(e); });
  }

  /* 5. Başkanın konuşması: sayfa açılınca başlar. Tarayıcı sesli başlatmaya izin vermezse
     sessiz başlar; ziyaretçinin ilk tıklamasında ses açılır ve konuşma baştan alınır. */
  (function () {
    var fig = document.getElementById('baskan'), vid = document.getElementById('baskanVideo'),
      tuval = document.getElementById('baskanTuval'), ses = document.getElementById('sesDugme');
    if (!fig || !vid || !ses) return;
    var az = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var BEKLE = 'video/baskan-3b.mp4?v=1', KONUSMA = vid.getAttribute('src');
    var konusuyor = true, ilkDokunus = false;

    function dugme() {
      var yazi = !konusuyor ? 'Tekrar dinle' : vid.muted ? 'Sesi aç' : 'Sesi kapat';
      ses.querySelector('.ses-yazi').textContent = yazi;
      ses.setAttribute('aria-pressed', konusuyor && !vid.muted ? 'true' : 'false');
      ses.classList.toggle('sessiz', konusuyor && vid.muted);
    }
    function oynat() { var p = vid.play(); return p && p.catch ? p : { catch: function () {} }; }
    function konus(sesli) {
      konusuyor = true;
      vid.loop = false;
      if (vid.getAttribute('src') !== KONUSMA) { vid.src = KONUSMA; vid.load(); } else vid.currentTime = 0;
      vid.muted = !sesli;
      oynat().catch(function () { vid.muted = true; oynat(); dugme(); });
      dugme();
    }
    function bekle() {
      konusuyor = false;
      vid.muted = true; vid.loop = true; vid.src = BEKLE; vid.load(); oynat();
      dugme();
    }
    vid.addEventListener('ended', function () { if (konusuyor) bekle(); });
    vid.addEventListener('volumechange', dugme);

    ses.addEventListener('click', function () {
      ilkDokunus = true;
      if (!konusuyor) return konus(true);
      if (vid.muted) { vid.muted = false; if (vid.currentTime > 2) vid.currentTime = 0; oynat(); }
      else vid.muted = true;
      dugme();
    });
    // İlk etkileşimde ses açılır (tarayıcı kuralı gereği sesi ancak ziyaretçi bir şeye dokununca açabiliriz)
    function ilk() {
      if (ilkDokunus) return;
      ilkDokunus = true;
      if (konusuyor && vid.muted) { vid.muted = false; vid.currentTime = 0; oynat(); dugme(); }
    }
    ['pointerdown', 'keydown'].forEach(function (o) { addEventListener(o, ilk, { once: true, capture: true }); });

    // Sesli başlatmayı dene; olmazsa sessiz başlar
    vid.muted = false;
    oynat().catch(function () { vid.muted = true; oynat(); dugme(); });
    dugme();

    // Yeşil fon tarayıcıda kaldırılır; çizilemezse duran görsel kalır
    if (!tuval || az) return;
    var c2 = tuval.getContext('2d', { willReadFrequently: true }), calisiyor = false;
    function kare() {
      if (!calisiyor) return;
      if (vid.readyState >= 2) {
        if (tuval.width !== 405) { tuval.width = 405; tuval.height = 720; }
        c2.drawImage(vid, 0, 0, 405, 720);
        var d = c2.getImageData(0, 0, 405, 720), p = d.data;
        for (var i = 0; i < p.length; i += 4) {
          var m = Math.max(p[i], p[i + 2]), fark = p[i + 1] - m;
          if (fark > 40) p[i + 3] = 0;
          else if (fark > 12) { p[i + 3] = Math.round(255 * (1 - (fark - 12) / 28)); p[i + 1] = m; }
          else if (fark > 0) p[i + 1] = m;
          // akşam ışığı: stüdyo ışığını soğuk alacakaranlığa çek
          p[i] = p[i] * 0.8; p[i + 1] = p[i + 1] * 0.84; p[i + 2] = p[i + 2] * 0.9 + 10;
        }
        c2.putImageData(d, 0, 0);
      }
      if (vid.requestVideoFrameCallback) vid.requestVideoFrameCallback(kare); else requestAnimationFrame(kare);
    }
    vid.addEventListener('canplay', function () {
      if (calisiyor) return;
      calisiyor = true; tuval.hidden = false; fig.classList.add('video-modu');
      var p = vid.play(); if (p && p.catch) p.catch(function () {});
      kare();
    }, { once: true });
    vid.addEventListener('error', function () { calisiyor = false; tuval.hidden = true; fig.classList.remove('video-modu'); });
    new IntersectionObserver(function (g) {
      if (!calisiyor || konusuyor) return;
      if (g[0].isIntersecting) oynat(); else vid.pause();
    }).observe(fig);
  })();

  /* 6. Kaydırmayla oynayan kare dizisi: sokaktan pencereye */
  (function () {
    var bolum = document.getElementById('yolculuk'), tuval = document.getElementById('kareTuval');
    if (!bolum || !tuval || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ctx = tuval.getContext('2d'), SAYI = 120, kareler = [], son = -1, istendi = false;
    var metin = bolum.querySelectorAll('.ym'), cubuk = document.getElementById('ilerlemeCubuk');
    var PENCERE = [[0.04, 0.30], [0.36, 0.62], [0.70, 1.01]];
    function adres(i) { return 'kare/k' + String(i).padStart(3, '0') + '.webp'; }
    for (var i = 1; i <= SAYI; i++) kareler.push(new Image());
    kareler[0].onload = function () { ciz(0, true); };
    kareler[0].src = adres(1);
    function yukle() {
      if (istendi) return; istendi = true;
      kareler.forEach(function (img, n) { if (n) { img.onload = function () { if (n === son) ciz(n, true); }; img.src = adres(n + 1); } });
    }
    new IntersectionObserver(function (g) { if (g[0].isIntersecting) yukle(); }, { rootMargin: '60% 0px' }).observe(bolum);
    function ciz(n, zorla) {
      var img = kareler[n];
      for (var d = 1; img && !img.complete && d < SAYI; d++) img = kareler[n - d] || kareler[n + d];
      if (!img || !img.complete || !img.naturalWidth || (!zorla && n === son)) return;
      son = n;
      var W = tuval.width, H = tuval.height, r = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      var w = img.naturalWidth * r, h = img.naturalHeight * r;
      ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    }
    function boyutla() {
      var o = Math.min(window.devicePixelRatio || 1, 2);
      tuval.width = tuval.clientWidth * o; tuval.height = tuval.clientHeight * o;
      ciz(son < 0 ? 0 : son, true);
    }
    var bekliyor = false;
    function guncelle() {
      bekliyor = false;
      var k = bolum.getBoundingClientRect(), yol = bolum.offsetHeight - window.innerHeight;
      var p = Math.min(1, Math.max(0, -k.top / yol));
      ciz(Math.round(p * (SAYI - 1)));
      cubuk.style.width = (p * 100) + '%';
      metin.forEach(function (m, i) {
        var a = PENCERE[i][0], b = PENCERE[i][1], g = 0.06, sonMetin = i === metin.length - 1, o;
        if (p < a) o = 0; else if (p < a + g) o = (p - a) / g; else if (sonMetin || p < b - g) o = 1; else if (p < b) o = (b - p) / g; else o = 0;
        var y = p < a + g ? (1 - o) * 40 : (sonMetin ? 0 : -(1 - o) * 40);
        m.style.opacity = o; m.style.transform = 'translateY(calc(-50% + ' + y + 'px))';
      });
    }
    document.documentElement.classList.add('kare-acik');
    addEventListener('scroll', function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(guncelle); } }, { passive: true });
    addEventListener('resize', function () { boyutla(); guncelle(); });
    boyutla(); guncelle();
  })();

  /* 7. Örnek form: hiçbir şey gönderilmez. Yaş 14–20 denetlenir; 18 yaşından küçüklerde veli bilgisi istenir. */
  var form = document.getElementById('form'), not = document.getElementById('formNot'),
    veliAlan = document.getElementById('veliAlan');
  if (form) {
    var buYil = new Date().getFullYear();
    function yas() { var y = parseInt(form.yil.value, 10); return (y > 1900 && y <= buYil) ? buYil - y : null; }
    function veliGuncelle() {
      var a = yas(), gerek = a !== null && a < 18;
      veliAlan.hidden = !gerek; veliAlan.disabled = !gerek;
    }
    form.yil.addEventListener('input', veliGuncelle);
    function hata(m, alan) {
      not.textContent = m; not.className = 'form-not hata';
      if (alan) alan.focus();
    }
    form.addEventListener('submit', function (o) {
      o.preventDefault();
      veliGuncelle();
      var a = yas();
      if (!form.ad.value.trim()) return hata('Lütfen adını ve soyadını yaz.', form.ad);
      if (a === null) return hata('Doğum yılını dört rakamla yaz (örn. 2009).', form.yil);
      if (a < 14 || a > 20) return hata('Akademi 14–20 yaş arası gençler içindir. Bu yıl ' + a + ' yaşına giriyorsun.', form.yil);
      if (!form.eposta.checkValidity()) return hata('Geçerli bir e-posta adresi yaz.', form.eposta);
      if (form.tel.value.replace(/\D/g, '').length < 10) return hata('Telefon numaranı 10 ya da 11 rakamla yaz.', form.tel);
      if (!form.mahalle.value.trim()) return hata('Oturduğun mahalleyi yaz.', form.mahalle);
      if (!veliAlan.disabled) {
        if (!form.veliAd.value.trim()) return hata('18 yaşından küçük olduğun için velinin adını yaz.', form.veliAd);
        if (form.veliTel.value.replace(/\D/g, '').length < 10) return hata('Velinin telefon numarasını yaz.', form.veliTel);
        if (!form.veliOnay.checked) return hata('Velinin onay kutusunu işaretlemesi gerekiyor.', form.veliOnay);
      }
      if (!form.kvkk.checked) return hata('Aydınlatma metnini onaylaman gerekiyor.', form.kvkk);
      not.textContent = 'Örnek formdur: başvuru gönderilmedi. Gerçek sitede bu adımda belediyeye iletilir' +
        (veliAlan.disabled ? '.' : ' ve veliye onay mesajı gönderilir.');
      not.className = 'form-not tamam';
    });
  }
})();
