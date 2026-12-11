// Örnek eğitmen sayfası ve öğrenci takip paneli (örnek veri)
(() => {
  const A = window.SAYFA || {};
  const yol = (id) => (A.yollar || []).find((y) => y.id === id);

  /* Atölyeler */
  const atolyeler = [
    { ad: 'Robotik ve Elektronik', yol: 'robotik', gun: 'Salı ve Perşembe · 17.00', bicim: 'Online', dolu: 18, kontenjan: 20 },
    { ad: 'Yapay Zekâ', yol: 'yz', gun: 'Cumartesi · 11.00', bicim: 'Hibrit', dolu: 14, kontenjan: 20 },
  ];
  document.getElementById('atolyeler').innerHTML = atolyeler.map((a) => {
    const y = yol(a.yol);
    const kurslar = y ? y.kurslar.slice(0, 4) : [];
    return `
    <article class="eg-atolye">
      <div class="eg-atolye-ust">
        <div><h3>${a.ad}</h3><p>${a.gun} · ${a.bicim} · ${y ? y.yas : ''} yaş</p></div>
        <span class="eg-kontenjan"><b>${a.dolu}/${a.kontenjan}</b> kontenjan</span>
      </div>
      <div class="eg-dolu"><i style="width:${(a.dolu / a.kontenjan) * 100}%"></i></div>
      <ol class="eg-akis">${kurslar.map((k, i) => `<li><img src="img/yol/${k.g}.webp" alt="" loading="lazy"><span><em>${i + 1}. ders</em>${k.ad}</span></li>`).join('')}</ol>
      <a class="bag" href="https://modeacademy.tr/atolyeler/">Atölyeye başvur</a>
    </article>`;
  }).join('');

  /* Örnek öğrenciler (tutarlı sahte veri) */
  const adlar = ['Ayşe K.', 'Mehmet D.', 'Zeynep A.', 'Emir T.', 'Elif S.', 'Yusuf B.', 'Defne Ç.', 'Ömer Y.', 'Ecrin G.', 'Kerem O.', 'Nehir A.', 'Alperen K.', 'Duru E.', 'Berat Ş.', 'Asya M.', 'Eymen U.',
    'Zehra P.', 'Mustafa İ.', 'Ela N.', 'Hamza R.', 'Meryem Ö.', 'Kuzey H.', 'Lina C.', 'Burak V.', 'Sude F.', 'Arda L.', 'Esila T.', 'Efe Z.', 'İrem B.', 'Taha G.', 'Nisa D.', 'Yiğit A.'];
  let tohum = 7;
  const rnd = () => ((tohum = (tohum * 9301 + 49297) % 233280) / 233280);
  const ogrenciler = adlar.map((ad, i) => {
    const atolye = i < 18 ? 0 : 1;
    const y = yol(atolyeler[atolye].yol);
    const toplam = Math.min(4, y.kurslar.length);
    const devam = Math.round(68 + rnd() * 32) - (i % 9 === 4 ? 20 : 0);
    const ilerleme = Math.round(18 + rnd() * 78);
    const gun = Math.floor(rnd() * (i % 7 === 3 ? 20 : 6));
    const odevT = Math.round(4 + rnd() * 8), odevB = rnd() < 0.35 ? 1 : 0;
    const dikkat = devam < 70 || gun >= 10;
    return { ad, atolye, devam, ilerleme, kurs: Math.min(toplam, 1 + Math.floor(ilerleme / (100 / toplam))), toplam, kursAd: y.kurslar[Math.min(toplam, 1 + Math.floor(ilerleme / (100 / toplam))) - 1].ad, gun, odevT, odevB, dikkat, sinif: ['7A', '8B', '9C', '10A', '11B'][i % 5] };
  });

  /* Özet kartları */
  const ort = (k) => Math.round(ogrenciler.reduce((t, o) => t + o[k], 0) / ogrenciler.length);
  const dikkatSay = ogrenciler.filter((o) => o.dikkat).length;
  document.getElementById('ozet').innerHTML = [
    ['Öğrenci', ogrenciler.length, '2 atölyede'],
    ['Ortalama devam', '%' + ort('devam'), 'son 4 hafta'],
    ['Ortalama ilerleme', '%' + ort('ilerleme'), 'kurs yolunda'],
    ['Dikkat isteyen', dikkatSay, 'devam, giriş ya da ilerleme düşük'],
  ].map(([b, d, a], i) => `<div class="eg-ozet-kart${i === 3 ? ' uyari' : ''}"><span>${b}</span><b>${d}</b><small>${a}</small></div>`).join('');

  /* Haftalık devam grafiği */
  const haftalar = [82, 85, 79, 88, 84, 90, 86, 89];
  document.getElementById('grafik').innerHTML = haftalar.map((v, i) => `<div class="eg-sutun"><span class="eg-deger">%${v}</span><i style="height:${(v - 50) * 2}%"></i><small>${i === 7 ? 'Bu hafta' : (8 - i) + '. hf'}</small></div>`).join('');

  /* Bugün yapılacaklar */
  const devamsiz = ogrenciler.filter((o) => o.gun >= 10);
  document.getElementById('yapilacak').innerHTML = [
    `<b>17.00</b> Robotik ve Elektronik canlı dersi · yoklama derse girişte kendiliğinden alınır`,
    `<b>${ogrenciler.reduce((t, o) => t + o.odevB, 0)} ödev</b> değerlendirmeni bekliyor`,
    `<b>${devamsiz.length} öğrenci</b> 10 günden uzun süredir girmedi: ${devamsiz.map((o) => o.ad).join(', ') || '—'}`,
    `<b>3 başvuru</b> Yapay Zekâ atölyesinde onay bekliyor`,
  ].map((t) => `<li>${t}</li>`).join('');

  /* Tablo */
  const sec = document.getElementById('atolyeSec');
  sec.innerHTML = '<option value="">Tüm atölyeler</option>' + atolyeler.map((a, i) => `<option value="${i}">${a.ad}</option>`).join('');
  const ara = document.getElementById('ara'), dikkat = document.getElementById('dikkat'), govde = document.getElementById('satirlar');
  const sonGiris = (g) => (g === 0 ? 'Bugün' : g === 1 ? 'Dün' : g + ' gün önce');
  const ton = (v) => (v >= 85 ? 'iyi' : v >= 70 ? 'orta' : 'dusuk');
  function ciz() {
    const q = ara.value.trim().toLocaleLowerCase('tr');
    const liste = ogrenciler.map((o, i) => ({ ...o, i })).filter((o) => (sec.value === '' || o.atolye === +sec.value) && (!dikkat.checked || o.dikkat) && (!q || o.ad.toLocaleLowerCase('tr').includes(q)));
    govde.innerHTML = liste.map((o) => `
      <tr data-i="${o.i}" tabindex="0">
        <td><div class="eg-ad"><span class="eg-mini-av">${o.ad[0]}</span><b>${o.ad}</b><small>${o.sinif}</small></div></td>
        <td>${atolyeler[o.atolye].ad}</td>
        <td><span class="eg-yuzde ${ton(o.devam)}">%${o.devam}</span></td>
        <td><div class="eg-cubuk"><i style="width:${o.ilerleme}%"></i></div><small>${o.kurs}/${o.toplam}. ders · %${o.ilerleme}</small></td>
        <td>${o.odevT} teslim${o.odevB ? ` · <em>${o.odevB} bekliyor</em>` : ''}</td>
        <td class="${o.gun >= 10 ? 'gec' : ''}">${sonGiris(o.gun)}</td>
        <td>${o.dikkat ? '<span class="eg-durum dikkat">Dikkat</span>' : '<span class="eg-durum">Yolunda</span>'}</td>
        <td><button type="button" class="eg-veli" data-veli="${o.i}">Veliye yaz</button></td>
      </tr>`).join('') || '<tr><td colspan="8" class="eg-bos">Bu süzgeçle öğrenci yok.</td></tr>';
  }
  [ara, sec, dikkat].forEach((e) => e.addEventListener('input', ciz));
  ciz();

  /* Öğrenci ayrıntısı ve veli mesajı */
  const cekmece = document.getElementById('cekmece'), icerik = document.getElementById('cekIcerik');
  const ac = (html) => { icerik.innerHTML = html; cekmece.hidden = false; document.getElementById('kapat').focus(); };
  const kapat = () => { cekmece.hidden = true; };
  document.getElementById('kapat').addEventListener('click', kapat);
  cekmece.addEventListener('click', (e) => { if (e.target === cekmece) kapat(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') kapat(); });

  function veliMesaji(o) {
    const metin = `Merhaba, ben Çubuk Gençlik Bilişim Atölyesi eğitmeni Selin Aydın. ${o.ad.split(' ')[0]} ${atolyeler[o.atolye].ad} atölyesinde ${o.kurs}. derste (${o.kursAd}). Son 4 haftada devam oranı %${o.devam}.${o.gun >= 10 ? ` ${o.gun} gündür derse girmedi; desteğinizi rica ederim.` : ' Emeği için teşekkür ederiz.'}`;
    ac(`<h2 id="cekBaslik">Veliye mesaj · ${o.ad}</h2>
      <p class="eg-not">Mesaj hazır gelir; göndermeden önce düzenleyebilirsin.</p>
      <textarea class="eg-mesaj" id="mesaj" rows="6">${metin}</textarea>
      <div class="eg-mesaj-dugme"><a class="dugme" id="waGonder" href="#" target="_blank" rel="noopener">WhatsApp ile aç</a><a class="bag" id="smsGonder" href="#">SMS ile aç</a></div>`);
    const m = document.getElementById('mesaj');
    const guncelle = () => { document.getElementById('waGonder').href = 'https://wa.me/?text=' + encodeURIComponent(m.value); document.getElementById('smsGonder').href = 'sms:?body=' + encodeURIComponent(m.value); };
    m.addEventListener('input', guncelle); guncelle();
  }
  function ayrinti(o) {
    const y = yol(atolyeler[o.atolye].yol);
    const son = Array.from({ length: 8 }, (_, i) => (i * 13 + o.devam) % 100 < o.devam);
    ac(`<h2 id="cekBaslik">${o.ad} <small>${o.sinif}</small></h2>
      <p class="eg-not">${atolyeler[o.atolye].ad} · ${o.dikkat ? '<span class="eg-durum dikkat">Dikkat</span>' : '<span class="eg-durum">Yolunda</span>'}</p>
      <h3>Kurs yolu</h3>
      <ol class="eg-yol">${y.kurslar.slice(0, o.toplam).map((k, i) => `<li class="${i + 1 < o.kurs ? 'bitti' : i + 1 === o.kurs ? 'simdi' : ''}">${k.ad}</li>`).join('')}</ol>
      <h3>Son 8 ders yoklaması</h3>
      <div class="eg-yoklama">${son.map((v) => `<span class="${v ? 'geldi' : 'gelmedi'}" title="${v ? 'Geldi' : 'Gelmedi'}">${v ? '✓' : '–'}</span>`).join('')}</div>
      <dl class="eg-sayi"><div><dt>Devam</dt><dd>%${o.devam}</dd></div><div><dt>İlerleme</dt><dd>%${o.ilerleme}</dd></div><div><dt>Ödev</dt><dd>${o.odevT}</dd></div></dl>
      <button type="button" class="dugme eg-veli-ac" data-veli="${o.i ?? ogrenciler.indexOf(o)}">Veliye yaz</button>`);
  }
  document.addEventListener('click', (e) => {
    const v = e.target.closest('[data-veli]');
    if (v) { veliMesaji(ogrenciler[+v.dataset.veli]); return; }
    const tr = e.target.closest('tr[data-i]');
    if (tr) ayrinti(ogrenciler[+tr.dataset.i]);
  });
  govde.addEventListener('keydown', (e) => { const tr = e.target.closest('tr[data-i]'); if (tr && e.key === 'Enter') ayrinti(ogrenciler[+tr.dataset.i]); });
})();
