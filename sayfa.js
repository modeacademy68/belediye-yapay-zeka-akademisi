(() => {
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = window.SAYFA || {};

  /* Üst çubuk: açılıştan sonra zemin alır */
  const ust = document.querySelector('.ust');
  const ustGuncelle = () => ust.classList.toggle('dolu', scrollY > 40);
  addEventListener('scroll', ustGuncelle, { passive: true });
  ustGuncelle();


  /* Sayfa içi bağlantılar yumuşak kaydırılır (CSS smooth ScrollTrigger ölçümünü bozar) */
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const h = document.querySelector(a.getAttribute('href'));
    if (!h) return;
    e.preventDefault();
    h.scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth' });
  }));

  /* Alanlara göre sıralı kurs yolları */
  const EK = (window.EGITIM && window.EGITIM.kurslar) || {};
  const kursAnahtar = (g) => Object.keys(EK).find((k) => EK[k].g === String(g));
  const kursBag = (k) => { const a = kursAnahtar(k.g); return a ? 'egitimler.html#kurs=' + a : 'egitimler.html'; };
  const seviye = (r) => (!r ? 'Başlangıç' : r[0] <= 1 ? 'Başlangıç' : r[0] <= 3 ? 'Orta' : 'İleri');
  const yollar = ((window.EGITIM && window.EGITIM.kursGruplari) || []).map((g) => ({
    ...g, kurslar: g.k.map((id) => ({ id, ...EK[id], seviye: seviye(EK[id].r) })),
  }));
  const sekme = document.getElementById('alanSekme');
  const panel = document.getElementById('yolPanel');
  sekme.innerHTML = yollar.map((y, i) => `<button type="button" role="tab" class="alan-dugme${i ? '' : ' secili'}" aria-selected="${!i}" data-i="${i}"><b>${y.ad}</b><span>${y.kurslar.length} kurs · ${y.yas} yaş</span></button>`).join('');
  function yolGoster(i, ilk) {
    const y = yollar[i];
    const ders = y.kurslar.reduce((t, k) => t + (k.ders || 0), 0);
    panel.innerHTML = `
      <div class="yol-bas">
        <div><h3>${y.ad}</h3><p>${y.ozet}</p></div>
        <dl><div><dt>Yaş</dt><dd>${y.yas}</dd></div><div><dt>Kurs</dt><dd>${y.kurslar.length}</dd></div><div><dt>Ders</dt><dd>${ders.toLocaleString('tr-TR')}</dd></div></dl>
      </div>
      <ol class="adimlar">${y.kurslar.map((k, n) => `
        <li class="adim">
          <a href="egitimler.html#kurs=${k.id}">
            <span class="adim-no">${n + 1}</span>
            <span class="adim-gorsel"><img src="img/yol/${k.g}.webp" alt="" loading="lazy"></span>
            <span class="adim-seviye s-${k.seviye === 'Başlangıç' ? 1 : k.seviye === 'Orta' ? 2 : 3}">${k.seviye}</span>
            <b>${k.ad}</b>
            <small class="adim-ders">${k.ders ? k.ders + ' ders' : ''}</small>
          </a>
        </li>`).join('')}
      </ol>
      <p class="yol-alt"><span>Gruptaki kursları sırayla al: her kurs bir sonrakinin temelidir.</span> <a class="bag" href="egitimler.html#kurs-gruplari">Tüm kurs grupları</a></p>`;
    if (!ilk && window.gsap && !azHareket) gsap.from(panel.querySelectorAll('.adim'), { opacity: 0, x: -24, duration: 0.4, stagger: 0.05, ease: 'power2.out' });
  }
  sekme.addEventListener('click', (e) => {
    const d = e.target.closest('.alan-dugme'); if (!d) return;
    sekme.querySelectorAll('.alan-dugme').forEach((x) => { x.classList.toggle('secili', x === d); x.setAttribute('aria-selected', x === d); });
    yolGoster(+d.dataset.i);
    rehberSoyle(yollar[+d.dataset.i].ad + ' grubunda ' + yollar[+d.dataset.i].kurslar.length + ' kurs var. 1’den başla!');
  });
  yolGoster(0, true);

  /* Örnek dersler ve yarışlar */
  document.getElementById('ornekIzgara').innerHTML = (A.ornekDersler || []).map((o) => `
    <a class="ornek-kart" href="${o.url}">
      <span class="ornek-ekran"><img src="img/ornek/${o.img}.webp" alt="${o.ad} dersinden bir ekran" loading="lazy"><i class="ornek-oynat" aria-hidden="true"></i></span>
      <span class="ornek-etiket">${o.etiket}</span>
      <b>${o.ad}</b><span class="ornek-ders">${o.ders}</span>
    </a>`).join('');
  document.getElementById('yarisIzgara').innerHTML = (A.yarislar || []).map((y) => `
    <article class="yaris-kart">
      <img src="img/yaris/${y.img}.webp" alt="" loading="lazy">
      <div><h3>${y.ad}</h3><p>${y.ozet}</p><span class="yaris-hazirlik">Hazırlık: ${y.hazirlik}</span></div>
    </article>`).join('');

  /* Açılışta başkanın konuşma balonu: yazı daktilo gibi akar, sırayla döner */
  const balon = document.getElementById('balon');
  const balonYazi = document.getElementById('balonYazi');
  const satirlar = A.konusma || [];
  let satirNo = 0, yaziZaman, sonrakiZaman;

  /* Sesli anlatım: tarayıcının Türkçe sesi (temsilî başkan; gerçek kişinin sesi değil) */
  const dinle = document.getElementById('dinle');
  const sesVar = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let sesli = false, acilisBitti = false, trSes = null;
  function sesSec() {
    const tr = speechSynthesis.getVoices().filter((v) => /^tr/i.test(v.lang));
    trSes = tr.find((v) => /tolga|ahmet|erkek|male/i.test(v.name)) || tr.find((v) => /google/i.test(v.name)) || tr[0] || null;
  }
  if (sesVar) { sesSec(); speechSynthesis.addEventListener('voiceschanged', sesSec); }
  function konus(metin, bitince) {
    if (!sesli || !sesVar) { bitince && bitince(false); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(metin.replace(/[’']/g, ''));
    u.lang = 'tr-TR'; if (trSes) u.voice = trSes; u.rate = 1; u.pitch = 0.95;
    let bitti = false; const son = () => { if (!bitti) { bitti = true; bitince && bitince(true); } };
    u.onend = son; u.onerror = son;
    speechSynthesis.speak(u);
  }
  function sesDurum(acik) {
    sesli = acik;
    dinle.setAttribute('aria-pressed', acik);
    dinle.querySelector('.dinle-yazi').textContent = acik ? 'Sesi kapat' : 'Başkanı dinle';
    if (!acik && sesVar) speechSynthesis.cancel();
  }
  if (!sesVar) dinle.hidden = true;
  dinle.addEventListener('click', () => {
    if (sesli) { sesDurum(false); return; }
    sesDurum(true);
    acilisBitti = false; satirNo = 0;
    clearInterval(yaziZaman); clearTimeout(sonrakiZaman);
    balon.style.opacity = 1;
    satirYaz();
  });

  /* Yürüyüş: konuşma ilk kez okunurken başkan yürür, Çubuk görüntüleri akar */
  const acilisEl = document.getElementById('acilis');
  let yuruTl = null;
  function yuruBasla() {
    if (document.getElementById('baskan').classList.contains('video-modu')) return;
    acilisEl.classList.remove('durdu');
    if (!window.gsap || azHareket || yuruTl) return;
    yuruTl = gsap.timeline({ repeat: -1 })
      .to('#baskanImg', { y: -12, rotation: 1.4, duration: 0.32, ease: 'sine.out' })
      .to('#baskanImg', { y: 0, rotation: 0, duration: 0.32, ease: 'sine.in' })
      .to('#baskanImg', { y: -12, rotation: -1.4, duration: 0.32, ease: 'sine.out' })
      .to('#baskanImg', { y: 0, rotation: 0, duration: 0.32, ease: 'sine.in' });
  }
  function yuruDur() {
    acilisEl.classList.add('durdu');
    if (yuruTl) { yuruTl.kill(); yuruTl = null; gsap.to('#baskanImg', { y: 0, rotation: 0, duration: 0.4 }); }
  }

  function satirYaz() {
    const sira = satirNo % satirlar.length;
    const metin = satirlar[sira];
    satirNo++;
    const sesle = sesli && !acilisBitti;
    let yaziBitti = false, sesBitti = !sesle;
    if (satirNo === 1) yuruBasla();
    const ilerle = () => { if (!(yaziBitti && sesBitti)) return; if (sira === satirlar.length - 1) yuruDur(); sonrakiZaman = setTimeout(satirYaz, sesle ? 700 : 2600); };
    if (sesle) konus(metin, () => { sesBitti = true; if (sira === satirlar.length - 1) acilisBitti = true; ilerle(); });
    if (azHareket) { balonYazi.textContent = metin; yaziBitti = true; ilerle(); return; }
    let i = 0;
    clearInterval(yaziZaman);
    yaziZaman = setInterval(() => {
      i++;
      balonYazi.innerHTML = metin.slice(0, i) + '<span class="imlec"></span>';
      if (i >= metin.length) { clearInterval(yaziZaman); yaziBitti = true; ilerle(); }
    }, 32);
  }

  /* Köşedeki rehber başkan */
  const rehber = document.getElementById('rehber');
  const rehberBalon = document.getElementById('rehberBalon');
  let sonBolum = '';
  function rehberSoyle(metin) {
    if (!metin) metin = (A.rehber || {})[sonBolum];
    if (!metin || rehberBalon.textContent === metin) return;
    rehberBalon.textContent = metin;
    if (sesli) { acilisBitti = true; konus(metin); }
    if (window.gsap && !azHareket) gsap.fromTo(rehberBalon, { opacity: 0, y: 10, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(2)' });
  }
  document.getElementById('rehberYuz').addEventListener('click', () => {
    document.getElementById('acilis').scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth' });
  });

  if (azHareket || !window.gsap) {
    balon.style.opacity = 1; satirYaz();
    rehber.classList.add('acik');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* Başkan sahneye girer, sonra hafifçe nefes alır gibi salınır */
  const baskanImg = document.getElementById('baskanImg');
  gsap.timeline({ delay: 0.3 })
    .from('#baskan', { x: 220, opacity: 0, duration: 1.6, ease: 'power2.out' })
    .from('.acilis-metin > *', { y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' }, 0.1)
    .to(balon, { opacity: 1, duration: 0.4, onStart: satirYaz }, 0.9);
  yuruBasla();
  gsap.to(balon, { y: -8, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  // Fare ile hafif derinlik (masaüstü)
  if (matchMedia('(pointer:fine)').matches) {
    const bx = gsap.quickTo('#baskan', 'x', { duration: 0.8, ease: 'power3' });
    const zx = gsap.quickTo('.acilis-zemin', 'x', { duration: 1.2, ease: 'power3' });
    document.getElementById('acilis').addEventListener('pointermove', (e) => {
      const n = e.clientX / innerWidth - 0.5;
      bx(n * -26); zx(n * 18);
    });
  }

  // Kaydırınca başkan açılıştan çekilir, köşedeki rehbere dönüşür
  gsap.to('#baskan', {
    y: -80, scale: 0.85, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '#acilis', start: 'top top', end: 'bottom 35%', scrub: true },
  });
  gsap.to('.acilis-zemin', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#acilis', start: 'top top', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({
    trigger: '#acilis', start: 'bottom 45%',
    onEnter: () => { rehber.classList.add('acik'); gsap.to(rehber, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.8)' }); },
    onLeaveBack: () => { rehber.classList.remove('acik'); gsap.to(rehber, { opacity: 0, y: 30, duration: 0.3 }); },
  });
  document.querySelectorAll('[data-rehber]').forEach((b) => {
    ScrollTrigger.create({
      trigger: b, start: 'top 55%', end: 'bottom 55%',
      onToggle: (st) => { if (st.isActive) { sonBolum = b.dataset.rehber; rehberSoyle(); } },
    });
  });
  // Rehber, sayfa ilerledikçe hafifçe zıplar
  gsap.to('.rehber-yuz', { y: -5, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });


  /* 3B başkan videosu: yeşil fon tarayıcıda kaldırılır */
  (() => {
    const v = document.getElementById('baskanVideo');
    const tv = document.getElementById('baskanTuval');
    const fig = document.getElementById('baskan');
    if (!v || !tv || azHareket) return;
    const c2 = tv.getContext('2d', { willReadFrequently: true });
    let calisiyor = false;
    function kare() {
      if (!calisiyor) return;
      if (v.readyState >= 2) {
        if (tv.width !== 405) { tv.width = 405; tv.height = 720; }
        c2.drawImage(v, 0, 0, tv.width, tv.height);
        const d = c2.getImageData(0, 0, tv.width, tv.height);
        const p = d.data;
        for (let i = 0; i < p.length; i += 4) {
          const r = p[i], g = p[i + 1], b = p[i + 2];
          const m = Math.max(r, b);
          const fark = g - m;
          if (fark > 40) p[i + 3] = 0;
          else if (fark > 12) { p[i + 3] = Math.round(255 * (1 - (fark - 12) / 28)); p[i + 1] = m; }
          else if (fark > 0) p[i + 1] = m;
        }
        c2.putImageData(d, 0, 0);
      }
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(kare); else requestAnimationFrame(kare);
    }
    v.addEventListener('canplay', () => {
      if (calisiyor) return;
      calisiyor = true;
      tv.hidden = false;
      fig.classList.add('video-modu');
      v.play().catch(() => {});
      kare();
    }, { once: true });
    v.addEventListener('error', () => { calisiyor = false; tv.hidden = true; fig.classList.remove('video-modu'); });
    new IntersectionObserver(([g]) => { if (!calisiyor) return; if (g.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(fig);
    v.hidden = true;
    v.load();
  })();

  /* Kaydırmayla Çubuk'ta yürüyüş: ilçe fotoğrafları yavaşça yakınlaşıp birbirine geçer */
  const tuval = document.getElementById('kareTuval');
  const ctx = tuval.getContext('2d');
  const SAHNE = [
    { src: 'img/cubuk-ilce.webp', x0: 0.5, y0: 0.55, x1: 0.42, y1: 0.5, z0: 1.05, z1: 1.35 },
    { src: 'img/cubuk-tarihi-evler.webp', x0: 0.45, y0: 0.5, x1: 0.55, y1: 0.5, z0: 1.0, z1: 1.1 },
    { src: 'img/cubuk-park.webp', x0: 0.5, y0: 0.45, x1: 0.5, y1: 0.38, z0: 1.3, z1: 1.05 },
  ];
  SAHNE.forEach((k, i) => { k.img = new Image(); k.img.decoding = 'async'; k.img.src = k.src; k.img.onload = () => ciz(sonP, true); });
  let sonP = 0;
  const durum = { p: 0 };
  function boyutla() {
    const o = Math.min(devicePixelRatio || 1, 2);
    tuval.width = tuval.clientWidth * o;
    tuval.height = tuval.clientHeight * o;
    ciz(sonP, true);
  }
  function kareCiz(k, t, alfa) {
    const img = k.img;
    if (!img.complete || !img.naturalWidth || alfa <= 0) return;
    const W = tuval.width, H = tuval.height;
    const z = k.z0 + (k.z1 - k.z0) * t;
    const r = Math.max(W / img.naturalWidth, H / img.naturalHeight) * z;
    const w = img.naturalWidth * r, h = img.naturalHeight * r;
    const cx = k.x0 + (k.x1 - k.x0) * t, cy = k.y0 + (k.y1 - k.y0) * t;
    const x = Math.min(0, Math.max(W - w, W / 2 - cx * w));
    const y = Math.min(0, Math.max(H - h, H / 2 - cy * h));
    ctx.globalAlpha = alfa;
    ctx.drawImage(img, x, y, w, h);
    ctx.globalAlpha = 1;
  }
  function ciz(p, zorla) {
    if (!zorla && Math.abs(p - sonP) < 0.001) return;
    sonP = p;
    const n = SAHNE.length, gecis = 0.12;
    ctx.fillStyle = '#0a1733';
    ctx.fillRect(0, 0, tuval.width, tuval.height);
    SAHNE.forEach((k, i) => {
      const bas = i / n, son = (i + 1) / n;
      const t = Math.min(1, Math.max(0, (p - bas + gecis) / (son - bas + gecis)));
      let alfa = 1;
      if (i > 0) alfa = Math.min(1, Math.max(0, (p - bas + gecis / 2) / gecis));
      if (p < bas - gecis / 2) alfa = 0;
      kareCiz(k, t, alfa);
    });
  }
  addEventListener('resize', boyutla);
  addEventListener('load', () => ScrollTrigger.refresh());
  boyutla();

  const zaman = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '#yolculuk', start: 'top top', end: 'bottom bottom', scrub: 0.6,
      onUpdate: (st) => { document.getElementById('ilerlemeCubuk').style.width = (st.progress * 100) + '%'; },
    },
  });
  zaman.to(durum, { p: 1, duration: 1, onUpdate: () => ciz(durum.p) }, 0);
  const pencere = [[0.04, 0.30], [0.36, 0.62], [0.70, 0.98]];
  gsap.utils.toArray('.ym').forEach((m, i, hepsi) => {
    const [a, b] = pencere[i];
    const son = i === hepsi.length - 1;
    zaman.fromTo(m, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, a)
      .to(m, { opacity: son ? 1 : 0, y: son ? 0 : -40, duration: 0.08 }, b - 0.08);
  });

  /* Bölüm girişleri */
  gsap.from('.adim', { y: 40, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: '#yolPanel', start: 'top 80%' } });
  gsap.from('.ornek-kart', { y: 50, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '#ornekIzgara', start: 'top 80%' } });
  gsap.from('.yaris-kart', { y: 50, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '#yarisIzgara', start: 'top 80%' } });
  gsap.from('.yol-liste li', { y: 60, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.yol-liste', start: 'top 80%' } });
  gsap.from('.takvim-liste li', { x: -40, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '.takvim-liste', start: 'top 80%' } });
  gsap.fromTo('.kapanis-zemin', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.kapanis', start: 'top bottom', end: 'bottom bottom', scrub: true } });
})();
