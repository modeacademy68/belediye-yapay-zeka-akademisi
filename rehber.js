/* Başkan: açılışta sahnenin ortasına gelir, kaydırmayla kare kare oynar,
   sonra köşeye yerleşip sayfanın sonuna kadar her bölümde duruşunu değiştirir. */
(() => {
  const A = window.SAYFA || {};
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);
  const aktor = $('#rehberAktor'), tuval = $('#rehberTuval'), balon = $('#rehberBalon');
  const acilis = $('#acilis'), hero = $('#baskan'), heroBalon = $('#balon'), metin = $('.acilis-metin');
  const sahne = $('#sahne'), disk = $('#sahneDisk'), video = $('#baskanVideo'), ray = $('#adimlar');
  if (!aktor || !tuval || !acilis || !hero || !sahne) return;

  /* Kareler: yeşil fonu önceden temizlenmiş 96 kare (12 kare/sn) */
  const N = 96, kareler = new Array(N), ctx = tuval.getContext('2d');
  const iste = (i) => {
    if (!kareler[i]) { const im = new Image(); im.decoding = 'async'; im.src = 'img/baskan-kare/' + String(i).padStart(3, '0') + '.webp'; kareler[i] = im; }
    return kareler[i];
  };
  let cizilen = -1;
  function ciz(f) {
    const i = Math.max(0, Math.min(N - 1, Math.round(f)));
    for (let d = 0; d < N; d++) {
      for (const j of [i - d, i + d]) {
        const im = kareler[j];
        if (im && im.complete && im.naturalWidth) {
          if (j !== cizilen) { cizilen = j; ctx.clearRect(0, 0, 360, 640); ctx.drawImage(im, 0, 0, 360, 640); }
          return;
        }
      }
    }
  }

  /* Bölümler: ad ve o bölümde başkanın duruşu (kare no) */
  const BOLUM = [
    ['yolculuk', 'Çubuk', 84], ['egitimler', 'Kurs grupları', 40], ['ornek', 'Örnek dersler', 24],
    ['sertifika', 'Sertifika', 67], ['yol', 'Yol haritası', 88], ['robot', 'Robot atölyesi', 40],
    ['ussu', 'Proje Üssü', 8], ['egitmen', 'Eğitmenler', 67], ['belediye', 'Belediye', 40],
    ['takvim', 'Takvim', 24], ['aile', 'Aileler', 67], ['sss', 'Sorular', 56], ['kapanis', 'Başvuru', 88],
  ].map((b) => ({ id: b[0], ad: b[1], poz: b[2], el: $('[data-rehber="' + b[0] + '"]') })).filter((b) => b.el);
  [0, 8, 24, 40, 56, 67, 84, 88].forEach(iste);
  const hepsiniYukle = () => { let i = 0; const t = setInterval(() => { for (let k = 0; k < 8 && i < N; k++, i++) iste(i); if (i >= N) clearInterval(t); }, 90); };
  if (document.readyState === 'complete') hepsiniYukle(); else addEventListener('load', hepsiniYukle);

  /* Adım rayı */
  const noktalar = BOLUM.map((b, i) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.innerHTML = '<i></i><span>' + String(i + 1).padStart(2, '0') + ' · ' + b.ad + '</span>';
    d.setAttribute('aria-label', b.ad + ' bölümüne git');
    d.addEventListener('click', () => b.el.scrollIntoView({ behavior: az ? 'auto' : 'smooth' }));
    ray.appendChild(d);
    return d;
  });

  /* Balon: sözcükler sırayla belirir, [köşeli] sözcükler vurgulanır */
  const kacis = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  let aktif = -1;
  function soyle(m) {
    if (!m || balon.dataset.m === m) return;
    balon.dataset.m = m;
    const etiket = aktif >= 0 ? String(aktif + 1).padStart(2, '0') + ' / ' + String(BOLUM.length).padStart(2, '0') + ' · ' + BOLUM[aktif].ad : '';
    let n = 0, h = etiket ? '<span class="rb-adim">' + kacis(etiket) + '</span>' : '';
    m.split(/(\[[^\]]+\])/).forEach((p) => {
      const v = p[0] === '[';
      (v ? [p.slice(1, -1)] : p.trim().split(/\s+/)).forEach((w) => {
        if (!w) return;
        h += '<span class="rb-k' + (v ? ' vurgu' : '') + '" style="animation-delay:' + (n++ * 50) + 'ms">' + kacis(w) + '</span> ';
      });
    });
    balon.innerHTML = h;
  }
  window.rehberSoyle = soyle;

  /* Sahne yazıları sözcüklere bölünür */
  const sozcukler = (el) => {
    const s = el.textContent.trim().split(/\s+/);
    el.innerHTML = s.map((w) => '<span class="sk">' + kacis(w) + '</span>').join(' ');
    return [...el.querySelectorAll('.sk')];
  };
  const solK = sozcukler($('#sahneSol b')), sagK = sozcukler($('#sahneSag b'));
  const solAlt = $('#sahneSol small'), sagAlt = $('#sahneSag small');

  /* Sabitleme: açılış ekranı kaydırma boyunca yerinde kalır */
  let st = null;
  if (!az && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    st = ScrollTrigger.create({ trigger: acilis, start: 'top top', end: '+=170%', pin: true, refreshPriority: 10 });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }

  const ss = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const kar = (a, b, t) => a + (b - a) * t;
  let balonAn = 0, Ps = 0, kare = 0, yon = 1, sonSy = scrollY, sonHareket = 0, hedef = 84, ucustaydi = false, basKare = 0, G = null;

  function olc() {
    const vw = innerWidth, vh = innerHeight, dar = vw < 820;
    const dh = dar ? Math.max(150, Math.min(210, vh * 0.25)) : Math.max(260, Math.min(440, vh * 0.47));
    const dw = dh * 9 / 16;
    const ch = dar ? vh * 0.56 : Math.min(vh * 0.8, 800), cw = ch * 9 / 16;
    G = {
      vw, vh, dar, dh, dw,
      dock: { x: vw - dw + (dar ? 26 : 18), y: vh - dh, h: dh },
      orta: { x: (vw - cw) / 2, y: vh - ch - vh * (dar ? 0.05 : 0.02), h: ch },
    };
    aktor.style.width = dw + 'px'; aktor.style.height = dh + 'px';
    balon.style.right = Math.round(dw * 0.64 + (dar ? -26 : -18)) + 'px';
    balon.style.bottom = Math.round(dh * 0.6) + 'px';
    const ds = Math.min(vh * (dar ? 0.5 : 0.66), vw * 0.92);
    disk.style.width = disk.style.height = ds + 'px';
    disk.style.left = (vw - ds) / 2 + 'px';
    disk.style.top = (G.orta.y + ch * 0.4 - ds / 2) + 'px';
    sahne.style.setProperty('--bosluk', Math.round(ds / 2 + 28) + 'px');
  }
  olc();
  addEventListener('resize', olc);

  function bolumBul() {
    const cizgi = G.vh * 0.55;
    let bulunan = -1;
    for (let i = 0; i < BOLUM.length; i++) { const r = BOLUM[i].el.getBoundingClientRect(); if (r.top <= cizgi) bulunan = i; }
    if (bulunan < 0 || bulunan === aktif) return;
    aktif = bulunan; hedef = BOLUM[aktif].poz;
    noktalar.forEach((d, i) => { d.classList.toggle('aktif', i === aktif); d.classList.toggle('gecti', i < aktif); });
    soyle((A.rehber || {})[BOLUM[aktif].id]);
    balonAn = performance.now();
  }

  function kur() {
    const sy = scrollY, simdi = performance.now();
    let yerlesti, p = 1;

    if (st) {
      const P = st.progress;
      Ps += (P - Ps) * 0.16; if (Math.abs(P - Ps) < 0.0004) Ps = P;
      p = Ps;
      const ucusta = sy > 2;
      if (ucusta && !ucustaydi) basKare = hero.classList.contains('video-modu') && video ? Math.round(video.currentTime * 12) % N : 0;
      if (ucusta !== ucustaydi) { ucustaydi = ucusta; hero.classList.toggle('ucusta', ucusta); aktor.classList.toggle('acik', ucusta); if (!ucusta) { metin.style.opacity = ''; metin.style.transform = ''; if (heroBalon.style.opacity !== '') heroBalon.style.opacity = 1; } }
      yerlesti = p > 0.995;
      if (ucusta) {
        const r = hero.getBoundingClientRect();
        const hw = r.height * 9 / 16, bas = { x: r.left + (r.width - hw) / 2, y: r.top, h: r.height };
        const a = ss(p, 0, 0.32), c = ss(p, 0.82, 1);
        const x = kar(kar(bas.x, G.orta.x, a), G.dock.x, c), y = kar(kar(bas.y, G.orta.y, a), G.dock.y, c), h = kar(kar(bas.h, G.orta.h, a), G.dock.h, c);
        aktor.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + (h / G.dh).toFixed(4) + ')';
        const sol = 1 - ss(p, 0, 0.18);
        metin.style.opacity = sol; metin.style.transform = 'translate3d(' + (-90 * (1 - sol)).toFixed(1) + 'px,0,0)';
        if (heroBalon.style.opacity !== '') heroBalon.style.opacity = sol;
        sahne.classList.toggle('acik', p > 0.002);
        sahne.style.setProperty('--w', (ss(p, 0.03, 0.4) * 150).toFixed(2) + '%');
        sahne.style.setProperty('--cx', (x + (h * 9 / 16) / 2).toFixed(0) + 'px');
        sahne.style.setProperty('--cy', (y + h * 0.45).toFixed(0) + 'px');
        const cik = 1 - ss(p, 0.74, 0.82);
        disk.style.transform = 'scale(' + (ss(p, 0.16, 0.42) * (1 - ss(p, 0.76, 0.88))).toFixed(3) + ')';
        const yaz = (ks, s, e) => ks.forEach((k, i) => { const o = ss(p, s + (e - s) * i / ks.length, s + (e - s) * (i + 1) / ks.length) * cik; k.style.opacity = o.toFixed(3); k.style.transform = 'translate3d(0,' + ((1 - o) * 0.45).toFixed(3) + 'em,0)'; });
        yaz(solK, 0.34, 0.52); yaz(sagK, 0.52, 0.72);
        solAlt.style.opacity = (ss(p, 0.44, 0.54) * cik).toFixed(3); sagAlt.style.opacity = (ss(p, 0.68, 0.76) * cik).toFixed(3);
        if (!yerlesti) kare = kar(basKare, 88, ss(p, 0.06, 0.72));
      } else sahne.classList.remove('acik');
    } else {
      yerlesti = sy > acilis.offsetHeight * 0.45;
      aktor.classList.toggle('acik', yerlesti);
      aktor.style.transform = 'translate3d(' + G.dock.x + 'px,' + G.dock.y + 'px,0)';
    }

    if (yerlesti) {
      bolumBul();
      if (az) kare = hedef;
      else {
        const dy = sy - sonSy, alt = Math.max(0, hedef - 9), ust = Math.min(N - 1, hedef + 9);
        if (Math.abs(dy) > 0.5) {
          kare += yon * Math.min(1.1, Math.abs(dy) / 18);
          if (kare > ust) { kare = ust; yon = -1; } else if (kare < alt) { kare = alt; yon = 1; }
          sonHareket = simdi;
        } else if (simdi - sonHareket > 140) {
          const d = hedef + Math.sin(simdi / 1200) * 1.5 - kare;
          kare += Math.abs(d) < 0.04 ? d : Math.sign(d) * Math.min(Math.abs(d), Math.max(0.1, Math.abs(d) * 0.08));
        }
      }
    }
    const goster = yerlesti && aktif >= 0;
    balon.classList.toggle('acik', goster && (!G.dar || simdi - balonAn < 4200));
    ray.classList.toggle('acik', goster);
    ciz(kare);
    sonSy = sy;
    requestAnimationFrame(kur);
  }
  requestAnimationFrame(kur);
})();
