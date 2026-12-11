/* Robot atölyesi: çizgi izleyen araba benzetimi (köprülü sekiz pist), örnek projeler ve yarışma */
(() => {
  const kodYaz = (ad, o, s, d) => `// ${ad}
void setup() {
  Serial.begin(9600);
  Serial.println("${ad} hazir!");
}

void loop() {
  if (cizgiOrta()) {
    motorlar(${o[0]}, ${o[1]});
  } else if (cizgiSol()) {
    motorlar(${s[0]}, ${s[1]});
  } else {
    motorlar(${d[0]}, ${d[1]});
  }
}`;
  const PROJELER = [
    { id: 'guvenli', ad: 'Güvenli Sürüş', renk: '#22c55e', ozet: 'Yavaş ama pistten hiç çıkmaz. Yarışı bitirmek isteyenlere.', etiket: 'Kolay', k: [[100, 100], [0, 110], [110, 0]] },
    { id: 'dengeli', ad: 'Dengeli Yarışçı', renk: '#3b82f6', ozet: 'Düzlükte hızlı, virajda kontrollü. Kürsü için iyi bir başlangıç.', etiket: 'Orta', k: [[140, 140], [0, 150], [150, 0]] },
    { id: 'hizli', ad: 'Hız Tutkunu', renk: '#ef4444', ozet: 'Çok hızlı; virajlarda savrulur ve ceza alır. Sayıları sen dengele.', etiket: 'Zor', k: [[200, 200], [40, 200], [200, 40]] },
  ];
  const RAKIPLER = [
    { ad: 'Karagöl Takımı', renk: '#a855f7', k: [[150, 150], [50, 160], [160, 50]] },
    { ad: 'Aydos Robotik', renk: '#f59e0b', k: [[170, 170], [60, 180], [180, 60]] },
    { ad: 'Vişne Takımı', renk: '#ec4899', k: [[120, 120], [20, 130], [130, 20]] },
    { ad: 'Baraj Takımı', renk: '#14b8a6', k: [[90, 90], [30, 100], [100, 30]] },
  ];
  const TUR = 3;
  const $ = (s) => document.querySelector(s);
  const kod = $('#rbKod');
  const mon = $('#rbMonitor');
  const tuval = $('#rbTuval');
  const c = tuval.getContext('2d');
  const W = tuval.width; const H = tuval.height;
  let proje = PROJELER[1];

  /* Pist: sekiz (lemniskat) */
  const N = 600;
  const yol = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    yol.push({ x: W / 2 + (360 * Math.cos(t)) / d, y: H / 2 + (360 * Math.sin(t) * Math.cos(t)) / d });
  }
  const CIZGI = 9; // çizgi yarı genişliği (px)
  const ADIM = 1 / 240; // sabit benzetim adımı (sn)
  const TAU = 0.16; // motorların hedef hıza ulaşma gecikmesi: hızlı araba virajda savrulur
  function enYakin(x, y, ipucu) {
    let en = 1e9; let ei = 0;
    for (let k = 0; k < 81; k++) { const i = (ipucu - 40 + k + N) % N; const p = yol[i]; const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < en) { en = d; ei = i; } }
    return { i: ei, d: Math.sqrt(en) };
  }

  /* Arabalar */
  function yeniAraba(ad, renk, k, ben) {
    const p = yol[0]; const q = yol[3];
    return { ad, renk, k, ben: !!ben, x: p.x, y: p.y, yon: Math.atan2(q.y - p.y, q.x - p.x), vl: 0, vr: 0, sol: 0, sag: 0, idx: 0, ilerle: 0, tur: 0, sure: 0, carp: 0, disari: 0, bitti: false, iz: [], ir: [0, 1, 0], v: 0 };
  }
  function algila(a) {
    const nokta = (o) => ({ x: a.x + Math.cos(a.yon) * 16 + Math.cos(a.yon + Math.PI / 2) * o, y: a.y + Math.sin(a.yon) * 16 + Math.sin(a.yon + Math.PI / 2) * o });
    return [-11, 0, 11].map((o) => { const p = nokta(o); return enYakin(p.x, p.y, a.idx).d < CIZGI; });
  }
  function adim(a, sessiz) {
    if (a.bitti) return;
    const dt = ADIM;
    const [s, o, g] = algila(a);
    a.ir = [s, o, g];
    const [l, r] = o ? a.k[0] : s ? a.k[1] : a.k[2];
    a.sol = l; a.sag = r;
    const kk = Math.min(1, dt / TAU);
    a.vl += (l * 0.75 - a.vl) * kk; a.vr += (r * 0.75 - a.vr) * kk;
    const v = (a.vl + a.vr) / 2; const w = (a.vr - a.vl) / 30;
    a.yon -= w * dt; // tuvalde y aşağı: sağ teker hızlıysa sola döner
    a.x += Math.cos(a.yon) * v * dt; a.y += Math.sin(a.yon) * v * dt;
    a.v = v;
    const y = enYakin(a.x, a.y, a.idx);
    let fark = y.i - a.idx; if (fark > N / 2) fark -= N; if (fark < -N / 2) fark += N;
    a.ilerle += fark; a.idx = y.i;
    a.sure += dt;
    if (a.ilerle >= N) {
      a.ilerle -= N; a.tur++;
      if (a.ben && !sessiz) log(`Tur ${a.tur} tamam · ${zaman(a.sure)}`);
      if (a.tur >= TUR) { a.bitti = true; return; }
    }
    if (!s && !o && !g && y.d > CIZGI * 2.2) a.disari += dt; else a.disari = 0;
    if (a.disari > 0.6 || a.x < -20 || a.x > W + 20 || a.y < -20 || a.y > H + 20) {
      a.carp++; a.disari = 0;
      if (a.ben && !sessiz) log('Pist dışı! Araba çizgiye geri konuldu (+2 sn).');
      const p = yol[a.idx]; const q = yol[(a.idx + 3) % N];
      a.x = p.x; a.y = p.y; a.yon = Math.atan2(q.y - p.y, q.x - p.x); a.vl = 0; a.vr = 0;
      a.sure += 2;
    }
    if (!sessiz) { a.iz.push([a.x, a.y]); if (a.iz.length > 160) a.iz.shift(); }
    if (a.sure > 300) a.bitti = true; // güvenlik sınırı
  }

  let ben; let rakipler = []; let kip = 'antrenman'; let calisiyor = false; let hiz = 1; let enIyi = null; let sonYazi = 0; let birikim = 0;
  function sifirla() {
    ben = yeniAraba(proje.ad, proje.renk, proje.k, true);
    rakipler = kip === 'yaris' ? RAKIPLER.map((r) => yeniAraba(r.ad, r.renk, r.k)) : [];
    birikim = 0;
    $('#rbSonuc').hidden = true;
    yaz(); ciz(); siraYaz();
  }
  function log(s) { mon.textContent += s + '\n'; mon.scrollTop = mon.scrollHeight; }
  function derle() {
    const m = [...kod.value.matchAll(/motorlar\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g)].map((x) => [+x[1], +x[2]]);
    if (m.length < 3) { log('Derleme hatası: üç motorlar(sol, sağ) komutu bekleniyor.'); return null; }
    if (m.some(([l, r]) => Math.abs(l) > 255 || Math.abs(r) > 255)) { log('Derleme hatası: motor değeri −255 ile 255 arasında olmalı.'); return null; }
    const yazi = kod.value.match(/Serial\.println\("([^"]*)"\)/);
    return { k: [m[0], m[1], m[2]], yazi: yazi ? yazi[1] : '' };
  }
  function zaman(t) { const m = Math.floor(t / 60); return String(m).padStart(2, '0') + ':' + (t - m * 60).toFixed(1).padStart(4, '0'); }
  const konum = (a) => (a.bitti ? 1e6 - a.sure : a.tur * N + a.ilerle);

  function bitir() {
    calisiyor = false;
    if (ben.tur >= TUR && (enIyi == null || ben.sure < enIyi)) enIyi = ben.sure;
    log('Yarış bitti. Süre: ' + zaman(ben.sure));
    if (kip === 'yaris') {
      rakipler.forEach((r) => { let n = 0; while (!r.bitti && n++ < 80000) adim(r, true); });
      const hepsi = [ben, ...rakipler].sort((x, y) => x.sure - y.sure);
      const sira = hepsi.indexOf(ben) + 1;
      $('#rbSonucBaslik').textContent = sira === 1 ? '🏆 Birinci oldun!' : sira <= 3 ? `🏁 ${sira}. oldun, kürsüdesin!` : `🏁 ${sira}. oldun`;
      $('#rbSonucYazi').textContent = `Süren ${zaman(ben.sure)} · pist dışı ${ben.carp} kez. ` + (sira === 1 ? 'Kupa senin.' : `Birinci: ${hepsi[0].ad} (${zaman(hepsi[0].sure)}). Sayıları değiştir, yeniden dene.`);
      siraYaz(hepsi);
    } else {
      $('#rbSonucBaslik').textContent = '🏁 Antrenman tamamlandı!';
      $('#rbSonucYazi').textContent = `Süre ${zaman(ben.sure)} · pist dışı ${ben.carp} kez (her biri +2 sn). Hazırsan yarışmaya katıl.`;
    }
    $('#rbSonuc').hidden = false;
    yaz();
  }
  function siraYaz(son) {
    const kutu = $('#rbSira'); if (!kutu) return;
    const liste = son || (kip === 'yaris' ? [ben, ...rakipler].sort((x, y) => konum(y) - konum(x)) : [yeniAraba(proje.ad, proje.renk, proje.k, true), ...RAKIPLER.map((r) => yeniAraba(r.ad, r.renk, r.k))]);
    const basladi = kip === 'yaris' && (ben.sure > 0 || son);
    kutu.innerHTML = liste.map((a, i) => `<li${a.ben ? ' class="ben"' : ''}><span class="rb-sira-no">${basladi ? i + 1 : '–'}</span><i style="background:${a.renk}"></i><b>${a.ad}${a.ben ? ' (sen)' : ''}</b><em>${son ? zaman(a.sure) + (a.carp ? ' · ' + a.carp + ' ceza' : '') : basladi ? (a.bitti ? zaman(a.sure) : 'Tur ' + Math.min(TUR, a.tur + 1) + '/' + TUR) : 'Hazır'}</em></li>`).join('');
  }
  function yaz() {
    $('#rbTur').textContent = Math.min(TUR, ben.tur) + '/' + TUR;
    $('#rbSure').textContent = zaman(ben.sure);
    $('#rbCarp').textContent = ben.carp;
    $('#rbEnIyi').textContent = enIyi == null ? '—' : zaman(enIyi);
    $('#tmSol').textContent = ben.sol; $('#tmSag').textContent = ben.sag;
    $('#tmHiz').textContent = Math.round(Math.abs(ben.v || 0) / 3) + ' cm/s';
    ['irS', 'irO', 'irG'].forEach((id, i) => $('#' + id).classList.toggle('yan', !!ben.ir[i]));
  }
  function arabaCiz(a) {
    c.save(); c.globalAlpha = a.ben ? 1 : 0.8; c.translate(a.x, a.y); c.rotate(a.yon);
    c.fillStyle = '#18181b'; c.fillRect(-10, -16, 12, 6); c.fillRect(-10, 10, 12, 6);
    c.fillStyle = a.renk; c.strokeStyle = a.ben ? '#fff' : 'rgba(255,255,255,.45)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-16, -11); c.lineTo(10, -11); c.lineTo(18, 0); c.lineTo(10, 11); c.lineTo(-16, 11); c.closePath(); c.fill(); c.stroke();
    if (a.ben) {
      c.fillStyle = '#facc15'; c.fillRect(-8, -6, 10, 12);
      a.ir.forEach((v, i) => { c.fillStyle = v ? '#22c55e' : '#ef4444'; c.beginPath(); c.arc(16, (i - 1) * 11, 3, 0, 7); c.fill(); });
    }
    c.restore();
  }
  function ciz() {
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#0f1d3a'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,.04)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    const yolCiz = (gen, renk) => { c.beginPath(); yol.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.closePath(); c.lineWidth = gen; c.strokeStyle = renk; c.lineJoin = 'round'; c.stroke(); };
    yolCiz(70, '#dfe6f1'); yolCiz(CIZGI * 2, '#111827');
    c.fillStyle = 'rgba(242,140,40,.85)'; c.fillRect(W / 2 - 46, H / 2 - 8, 92, 16);
    c.fillStyle = '#0a1733'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.fillText('KÖPRÜ', W / 2, H / 2 + 4);
    const p = yol[0]; c.save(); c.translate(p.x, p.y);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#111' : '#fff'; c.fillRect(-36 + i * 12, -6 + j * 6, 12, 6); }
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); ben.iz.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    rakipler.forEach(arabaCiz);
    arabaCiz(ben);
  }
  let onceki = 0;
  function dongu(t) {
    const dt = Math.min(0.05, (t - (onceki || t)) / 1000); onceki = t;
    if (calisiyor) {
      birikim += dt * hiz;
      while (birikim >= ADIM && calisiyor) {
        birikim -= ADIM;
        adim(ben); rakipler.forEach((r) => adim(r));
        if (ben.bitti) bitir();
      }
      if (t - sonYazi > 90) { yaz(); if (kip === 'yaris' && calisiyor) siraYaz(); sonYazi = t; }
    }
    ciz();
    requestAnimationFrame(dongu);
  }

  function baslat(yeniKip) {
    const d = derle(); if (!d) return false;
    if (yeniKip !== kip || ben.bitti) { kip = yeniKip; sifirla(); }
    ben.k = d.k;
    if (ben.sure === 0) { if (d.yazi) log(d.yazi); if (kip === 'yaris') log('Çubuk Robot Kupası başladı: 5 araç, ' + TUR + ' tur.'); }
    calisiyor = true;
    return true;
  }
  function projeSec(id, sessiz) {
    proje = PROJELER.find((p) => p.id === id) || proje;
    kod.value = kodYaz(proje.ad, ...proje.k);
    document.querySelectorAll('#rbProjeler button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.proje === proje.id));
    calisiyor = false; kip = 'antrenman'; sifirla();
    if (!sessiz) log('Proje yüklendi: ' + proje.ad);
  }

  $('#rbProjeler').innerHTML = PROJELER.map((p) => `<button type="button" data-proje="${p.id}" aria-pressed="false">
    <span class="rb-pr-ust"><i style="background:${p.renk}"></i><em>${p.etiket}</em></span>
    <b>${p.ad}</b><span>${p.ozet}</span>
    <small>düz: motorlar(${p.k[0].join(', ')}) · dönüş: motorlar(${p.k[1].join(', ')})</small></button>`).join('');
  $('#rbProjeler').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) projeSec(b.dataset.proje); });

  $('#rbBaslat').addEventListener('click', () => baslat(kip === 'yaris' && !ben.bitti && ben.sure > 0 ? 'yaris' : 'antrenman'));
  $('#rbYaris').addEventListener('click', () => {
    calisiyor = false; kip = 'antrenman'; // yarış her zaman baştan başlar
    if (baslat('yaris')) $('.rb-tuval-kutu').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#rbDurdur').addEventListener('click', () => { calisiyor = false; yaz(); });
  $('#rbSifirla').addEventListener('click', () => { calisiyor = false; kip = 'antrenman'; sifirla(); });
  $('#rbTekrar').addEventListener('click', () => { const k = kip; calisiyor = false; kip = 'antrenman'; baslat(k); });
  $('#kodOrnek').addEventListener('click', () => { kod.value = kodYaz(proje.ad, ...proje.k); log('Proje kodu geri yüklendi.'); });
  $('#monTemizle').addEventListener('click', () => { mon.textContent = ''; });
  document.querySelectorAll('.rb-hiz button').forEach((b) => b.addEventListener('click', () => {
    hiz = +b.dataset.hiz;
    document.querySelectorAll('.rb-hiz button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  }));
  kod.addEventListener('keydown', (e) => { if (e.key === 'Tab') { e.preventDefault(); kod.setRangeText('  ', kod.selectionStart, kod.selectionEnd, 'end'); } });

  /* Parça kütüphanesi sekmeleri */
  const PARCA = {
    'Beyin ve güç': ['Uno R3', 'Uno R4 WiFi', 'Nano', 'Mega 2560', 'ESP32', 'Breadboard', 'Pil 7.4V', 'Pil 9V', 'LiPo', 'Anahtar'],
    'Hareket': ['DC motor', 'L298N sürücü', 'L293D sürücü', 'Servo SG90', 'Kıskaç MG90S', 'Step motor', 'Buzzer', 'LED', 'RGB LED', 'Trafik lambası'],
    'Sensörler': ['HC-SR04 mesafe', 'IR çizgi ×3', 'IR engel', 'LDR ışık', 'GPS NEO-6M', 'Pusula', 'INA219 akım', 'MPU6050 ivme', 'DHT11 sıcaklık', 'Toprak nem', 'Ses'],
    'Haberleşme': ['HC-05 Bluetooth', 'IR alıcı', 'RC522 RFID'],
    'Ekranlar': ['LCD 16×2', 'OLED', '7 segment'],
    'Tasarım': ['Potansiyometre', 'Buton', 'Şasi', 'Palet'],
  };
  const sekme = $('#rbParcaSekme'); const pliste = $('#rbParcaListe');
  if (sekme) {
    const adlar = Object.keys(PARCA);
    const goster = (ad) => {
      sekme.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === ad));
      pliste.innerHTML = PARCA[ad].map((p) => `<li>${p}</li>`).join('');
    };
    sekme.innerHTML = adlar.map((a) => `<button type="button" aria-pressed="false">${a}</button>`).join('');
    sekme.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) goster(b.textContent); });
    goster(adlar[0]);
    $('#rbParcaSayi').textContent = Object.values(PARCA).reduce((t, x) => t + x.length, 0);
  }

  projeSec('dengeli', true);
  log('Pist hazır. Bir proje seç, BAŞLAT ile dene ya da yarışmaya katıl.');
  requestAnimationFrame(dongu);
})();
