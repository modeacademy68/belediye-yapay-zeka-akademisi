/* Robot atölyesi: çizgi izleyen araba benzetimi (köprülü sekiz pist) */
(() => {
  const ORNEK = `// Takım A — başlangıç programı
void setup() {
  Serial.begin(9600);
  Serial.println("Takim A hazir!");
}

void loop() {
  if (cizgiOrta()) {
    motorlar(140, 140);
  } else if (cizgiSol()) {
    motorlar(0, 150);
  } else {
    motorlar(150, 0);
  }
}`;
  const $ = (s) => document.querySelector(s);
  const kod = $('#rbKod');
  const mon = $('#rbMonitor');
  const tuval = $('#rbTuval');
  const c = tuval.getContext('2d');
  const W = tuval.width; const H = tuval.height;
  kod.value = ORNEK;

  /* Pist: sekiz (lemniskat) */
  const N = 600;
  const yol = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    yol.push({ x: W / 2 + (360 * Math.cos(t)) / d, y: H / 2 + (360 * Math.sin(t) * Math.cos(t)) / d });
  }
  const CIZGI = 9; // çizgi yarı genişliği (px)
  function enYakin(x, y, ipucu) {
    let en = 1e9; let ei = 0;
    const ara = ipucu == null ? [...Array(N).keys()] : Array.from({ length: 81 }, (_, k) => (ipucu - 40 + k + N) % N);
    for (const i of ara) { const p = yol[i]; const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < en) { en = d; ei = i; } }
    return { i: ei, d: Math.sqrt(en) };
  }

  /* Araba */
  let a; let calisiyor = false; let hiz = 1; let sure = 0; let tur = 0; let carp = 0; let disari = 0; let enIyi = null; let kural = null; let sonYazi = 0;
  function sifirla() {
    const p = yol[0]; const q = yol[3];
    a = { x: p.x, y: p.y, yon: Math.atan2(q.y - p.y, q.x - p.x), sol: 0, sag: 0, idx: 0, ilerle: 0, iz: [] };
    sure = 0; tur = 0; carp = 0; disari = 0;
    $('#rbSonuc').hidden = true;
    yaz(); ciz();
  }
  function log(s) { mon.textContent += s + '\n'; mon.scrollTop = mon.scrollHeight; }
  function derle() {
    const m = [...kod.value.matchAll(/motorlar\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g)].map((x) => [+x[1], +x[2]]);
    if (m.length < 3) { log('Derleme hatası: üç motorlar(sol, sağ) komutu bekleniyor.'); return null; }
    if (m.some(([l, r]) => Math.abs(l) > 255 || Math.abs(r) > 255)) { log('Derleme hatası: motor değeri −255 ile 255 arasında olmalı.'); return null; }
    const yazi = kod.value.match(/Serial\.println\("([^"]*)"\)/);
    return { orta: m[0], sol: m[1], diger: m[2], yazi: yazi ? yazi[1] : '' };
  }
  function algila() {
    const ileri = 16; const yan = 11;
    const nokta = (o) => ({ x: a.x + Math.cos(a.yon) * ileri + Math.cos(a.yon + Math.PI / 2) * o, y: a.y + Math.sin(a.yon) * ileri + Math.sin(a.yon + Math.PI / 2) * o });
    return [-yan, 0, yan].map((o) => { const p = nokta(o); return enYakin(p.x, p.y, a.idx).d < CIZGI; });
  }
  function adim(dt) {
    const [s, o, g] = algila();
    a.ir = [s, o, g];
    const [l, r] = o ? kural.orta : s ? kural.sol : kural.diger;
    a.sol = l; a.sag = r;
    const k = 0.75; const iz = 30;
    const vl = l * k; const vr = r * k;
    const v = (vl + vr) / 2; const w = (vr - vl) / iz;
    a.yon -= w * dt; // tuvalde y aşağı: sağ teker hızlıysa sola döner
    a.x += Math.cos(a.yon) * v * dt; a.y += Math.sin(a.yon) * v * dt;
    a.v = v;
    const y = enYakin(a.x, a.y, a.idx);
    let fark = y.i - a.idx; if (fark > N / 2) fark -= N; if (fark < -N / 2) fark += N;
    a.ilerle += fark; a.idx = y.i;
    if (a.ilerle >= N) { a.ilerle -= N; tur++; log(`Tur ${tur} tamam · ${zaman(sure)}`); if (tur >= 3) bitir(); }
    if (!s && !o && !g && y.d > CIZGI * 2.2) disari += dt; else disari = 0;
    if (disari > 0.6 || a.x < -20 || a.x > W + 20 || a.y < -20 || a.y > H + 20) {
      carp++; disari = 0; log('Pist dışı! Araba son çizgi noktasına geri konuldu.');
      const p = yol[a.idx]; const q = yol[(a.idx + 3) % N];
      a.x = p.x; a.y = p.y; a.yon = Math.atan2(q.y - p.y, q.x - p.x);
      sure += 2;
    }
    a.iz.push([a.x, a.y]); if (a.iz.length > 160) a.iz.shift();
  }
  function zaman(t) { const m = Math.floor(t / 60); return String(m).padStart(2, '0') + ':' + (t - m * 60).toFixed(1).padStart(4, '0'); }
  function bitir() {
    calisiyor = false;
    if (enIyi == null || sure < enIyi) enIyi = sure;
    $('#rbSonucYazi').textContent = `Süre ${zaman(sure)} · pist dışı ${carp} kez (her biri +2 sn).`;
    $('#rbSonuc').hidden = false;
    log('Yarış bitti. Süre: ' + zaman(sure));
  }
  function yaz() {
    $('#rbTur').textContent = tur + '/3';
    $('#rbSure').textContent = zaman(sure);
    $('#rbCarp').textContent = carp;
    $('#rbEnIyi').textContent = enIyi == null ? '—' : zaman(enIyi);
    $('#tmSol').textContent = a.sol; $('#tmSag').textContent = a.sag;
    $('#tmHiz').textContent = Math.round(Math.abs(a.v || 0) / 3) + ' cm/s';
    ['irS', 'irO', 'irG'].forEach((id, i) => $('#' + id).classList.toggle('yan', !!(a.ir && a.ir[i])));
  }
  function ciz() {
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#0f1d3a'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,.04)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    const yolCiz = (gen, renk) => { c.beginPath(); yol.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.closePath(); c.lineWidth = gen; c.strokeStyle = renk; c.lineJoin = 'round'; c.stroke(); };
    yolCiz(70, '#dfe6f1'); yolCiz(CIZGI * 2, '#111827');
    // köprü
    c.fillStyle = 'rgba(242,140,40,.85)'; c.fillRect(W / 2 - 46, H / 2 - 8, 92, 16);
    c.fillStyle = '#0a1733'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.fillText('KÖPRÜ', W / 2, H / 2 + 4);
    // başlangıç
    const p = yol[0]; c.save(); c.translate(p.x, p.y); c.fillStyle = '#fff';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#111' : '#fff'; c.fillRect(-36 + i * 12, -6 + j * 6, 12, 6); }
    c.restore();
    // iz
    c.strokeStyle = 'rgba(242,140,40,.5)'; c.lineWidth = 3; c.beginPath(); a.iz.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    // araba
    c.save(); c.translate(a.x, a.y); c.rotate(a.yon);
    c.fillStyle = '#18181b'; c.fillRect(-10, -16, 12, 6); c.fillRect(-10, 10, 12, 6);
    c.fillStyle = '#3b82f6'; c.strokeStyle = '#93c5fd'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-16, -11); c.lineTo(10, -11); c.lineTo(18, 0); c.lineTo(10, 11); c.lineTo(-16, 11); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#facc15'; c.fillRect(-8, -6, 10, 12);
    (a.ir || [0, 0, 0]).forEach((v, i) => { c.fillStyle = v ? '#22c55e' : '#ef4444'; c.beginPath(); c.arc(16, (i - 1) * 11, 3, 0, 7); c.fill(); });
    c.restore();
  }
  let onceki = 0;
  function dongu(t) {
    const dt = Math.min(0.05, (t - (onceki || t)) / 1000); onceki = t;
    if (calisiyor) {
      const parca = 4 * hiz;
      for (let i = 0; i < parca && calisiyor; i++) { adim(dt / 4); sure += dt / 4; }
      if (t - sonYazi > 80) { yaz(); sonYazi = t; }
    }
    ciz();
    requestAnimationFrame(dongu);
  }

  $('#rbBaslat').addEventListener('click', () => {
    kural = derle(); if (!kural) return;
    if (tur >= 3) sifirla();
    if (!calisiyor && sure === 0 && kural.yazi) log(kural.yazi);
    calisiyor = true;
  });
  $('#rbDurdur').addEventListener('click', () => { calisiyor = false; yaz(); });
  $('#rbSifirla').addEventListener('click', () => { calisiyor = false; sifirla(); });
  $('#rbTekrar').addEventListener('click', () => { sifirla(); $('#rbBaslat').click(); });
  $('#kodOrnek').addEventListener('click', () => { kod.value = ORNEK; log('Örnek kod yüklendi.'); });
  $('#monTemizle').addEventListener('click', () => { mon.textContent = ''; });
  document.querySelectorAll('.rb-hiz button').forEach((b) => b.addEventListener('click', () => {
    hiz = +b.dataset.hiz;
    document.querySelectorAll('.rb-hiz button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  }));
  kod.addEventListener('keydown', (e) => { if (e.key === 'Tab') { e.preventDefault(); kod.setRangeText('  ', kod.selectionStart, kod.selectionEnd, 'end'); } });

  sifirla();
  log('Pist hazır. BAŞLAT’a bas.');
  requestAnimationFrame(dongu);
})();
