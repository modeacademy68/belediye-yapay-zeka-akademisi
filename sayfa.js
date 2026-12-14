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
  /* Grup kartı: kapak + kurs sayısı + seviye çizgisi; karta tıklayınca sıralı kurslar aşağıda açılır */
  const KAPAK = { oyun: 'u47', 'c-ailesi': 'cpp108', n8n: 'n54', 'elektrikli-araba': 'f102', pictoblox: 'h101', python: 'py79' };
  const svNo = (k) => (k.seviye === 'Başlangıç' ? 1 : k.seviye === 'Orta' ? 2 : 3);
  sekme.innerHTML = yollar.map((y, i) => {
    const ilk = y.kurslar[0], son = y.kurslar[y.kurslar.length - 1];
    const kapak = (EK[KAPAK[y.id]] || ilk).g;
    return `<button type="button" role="tab" class="gk${i ? '' : ' secili'}" aria-selected="${!i}" data-i="${i}">
      <span class="gk-kapak"><img src="img/yol/${kapak}.webp" alt="" loading="lazy"><span class="gk-say">${y.kurslar.length} kurs</span></span>
      <b>${y.ad}</b>
      <span class="gk-ozet">${y.ozet}</span>
      <span class="gk-adim" aria-hidden="true">${y.kurslar.map((k) => `<i class="s-${svNo(k)}"></i>`).join('')}</span>
      <span class="gk-alt"><i>${y.yas} yaş</i><i>${ilk.seviye === son.seviye ? ilk.seviye : ilk.seviye + ' → ' + son.seviye}</i></span>
    </button>`;
  }).join('');
  if (yollar.length > 6) {
    sekme.classList.add('kisa');
    const t = document.createElement('button');
    t.type = 'button'; t.className = 'gk-tumu'; t.textContent = 'Tüm grupları göster (' + yollar.length + ')';
    t.addEventListener('click', () => { sekme.classList.remove('kisa'); t.remove(); });
    sekme.after(t);
  }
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
      <p class="yol-alt"><span>Gruptaki kursları sırayla al: her kurs bir sonrakinin temelidir.</span> <span class="yol-eylem"><a class="bag yol-don" href="#egitimler">Gruplara dön</a> <a class="bag" href="egitimler.html#kurs-gruplari">Eğitim haritası</a></span></p>`;
    if (!ilk && window.gsap && !azHareket) gsap.from(panel.querySelectorAll('.adim'), { opacity: 0, x: -24, duration: 0.4, stagger: 0.05, ease: 'power2.out' });
  }
  sekme.addEventListener('click', (e) => {
    const d = e.target.closest('.gk'); if (!d) return;
    sekme.querySelectorAll('.gk').forEach((x) => { x.classList.toggle('secili', x === d); x.setAttribute('aria-selected', x === d); });
    yolGoster(+d.dataset.i);
    const pr = panel.getBoundingClientRect();
    if (pr.top > innerHeight * 0.62 || pr.top < 80) panel.scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth', block: 'start' });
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

  /* Açılışta başkanın konuşma balonu: yazı daktilo gibi akar, sırayla döner */
  const balon = document.getElementById('balon');
  const balonYazi = document.getElementById('balonYazi');
  const satirlar = A.konusma || [];
  let satirNo = 0, yaziZaman, sonrakiZaman;

  /* Ses: yalnız videonun kendi sesi (tarayıcı seslendirmesi yok) */
  const dinle = document.getElementById('dinle');
  const bv = document.getElementById('baskanVideo');
  let sesli = false, acilisBitti = true;
  function konus(metin, bitince) { bitince && bitince(false); }
  function sesDurum(acik) {
    sesli = acik;
    dinle.setAttribute('aria-pressed', acik);
    dinle.querySelector('.dinle-yazi').textContent = acik ? 'Sesi kapat' : 'Başkanı dinle';
    if (bv) bv.muted = !acik;
  }
  if (!bv) dinle.hidden = true;
  /* Başkanı dinle: tam konuşma videosu oynar, balonda cümleler konuşmayla birlikte ilerler */
  const KISA = bv ? bv.getAttribute('src') : '';
  const KONUSMA = 'video/baskan-konusma.mp4?v=1';
  const ALTYAZI = A.konusmaTam || [];
  let altNo = -1;
  function altyaziGuncelle() {
    if (!sesli) return;
    let n = -1;
    for (let i = 0; i < ALTYAZI.length; i++) if (bv.currentTime >= ALTYAZI[i][0]) n = i;
    if (n !== altNo && n >= 0) { altNo = n; balonYazi.textContent = ALTYAZI[n][1]; }
  }
  function konusmaBitir() {
    if (!sesli) return;
    sesDurum(false);
    bv.removeEventListener('timeupdate', altyaziGuncelle);
    bv.loop = true; bv.src = KISA; bv.load(); bv.play().catch(() => {});
    satirNo = 0; altNo = -1;
    satirYaz();
  }
  dinle.addEventListener('click', () => {
    if (sesli) { konusmaBitir(); return; }
    clearInterval(yaziZaman); clearTimeout(sonrakiZaman);
    balon.style.opacity = 1;
    sesDurum(true);
    altNo = -1;
    bv.loop = false; bv.src = KONUSMA; bv.load();
    bv.addEventListener('timeupdate', altyaziGuncelle);
    bv.play().catch(() => {});
    if (ALTYAZI.length) balonYazi.textContent = ALTYAZI[0][1];
  });
  if (bv) bv.addEventListener('ended', konusmaBitir);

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

  /* Köşedeki rehber başkan: rehber.js */
  const rehberSoyle = (m) => window.rehberSoyle && window.rehberSoyle(m);

  if (azHareket || !window.gsap) {
    balon.style.opacity = 1; satirYaz();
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

  gsap.to('.acilis-zemin', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#acilis', start: 'top top', end: 'bottom top', scrub: true } });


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

  /* Kaydırmayla oynayan kare dizisi: Çubuk üzerinden pencereye uçuş */
  const tuval = document.getElementById('kareTuval');
  const ctx = tuval.getContext('2d');
  const KARE_SAYISI = window.KARE_SAYISI || 1;
  const kareler = [];
  let sonCizilen = -1;
  const durum = { kare: 0 };
  const kareAdres = (i) => `kare/k${String(i).padStart(3, '0')}.webp`;
  for (let i = 1; i <= KARE_SAYISI; i++) {
    const img = new Image();
    img.decoding = 'async';
    if (i === 1) { img.onload = () => ciz(0, true); img.src = kareAdres(1); }
    kareler.push(img);
  }
  /* Kalan kareler sahne yaklaşınca indirilir: açılış 5 MB beklemez */
  let karelerIstendi = false;
  function kareleriYukle() {
    if (karelerIstendi) return;
    karelerIstendi = true;
    kareler.forEach((img, n) => { if (n) { img.onload = () => { if (Math.round(durum.kare) === n) ciz(n, true); }; img.src = kareAdres(n + 1); } });
  }
  if ('IntersectionObserver' in window) {
    const goz = new IntersectionObserver((g) => { if (g.some((x) => x.isIntersecting)) { kareleriYukle(); goz.disconnect(); } }, { rootMargin: '40% 0px' });
    goz.observe(document.getElementById('yolculuk'));
  } else kareleriYukle();
  function boyutla() {
    const o = Math.min(devicePixelRatio || 1, 2);
    tuval.width = tuval.clientWidth * o;
    tuval.height = tuval.clientHeight * o;
    ciz(sonCizilen < 0 ? 0 : sonCizilen, true);
  }
  function ciz(n, zorla) {
    n = Math.round(n);
    let img = kareler[n];
    for (let d = 1; img && !img.complete && d < kareler.length; d++) img = kareler[n - d] || kareler[n + d];
    if (!img || !img.complete || (!zorla && n === sonCizilen)) return;
    sonCizilen = n;
    const W = tuval.width, H = tuval.height;
    const r = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const w = img.naturalWidth * r, h = img.naturalHeight * r;
    ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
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
  zaman.to(durum, { kare: KARE_SAYISI - 1, duration: 1, onUpdate: () => ciz(durum.kare) }, 0);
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
  gsap.from('.yol-liste li', { y: 60, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.yol-liste', start: 'top 80%' } });
  gsap.from('.vitrin .one-cikan', { y: 50, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.vitrin', start: 'top 78%' } });
  gsap.from('.ok', { y: 50, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.ortak-izgara', start: 'top 82%' } });
  gsap.fromTo('.kapanis-zemin', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.kapanis', start: 'top bottom', end: 'bottom bottom', scrub: true } });
})();
