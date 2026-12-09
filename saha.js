/* Saha rehberi (/field/<slug>): dil, kapı seçimi, sesli anlatım, not, mühür.
   Kayıt yalnızca bu tarayıcıda: 'saha' = { <saha>: { kapi, muhur:{durak:tarih}, not:{durak:metin} } },
   ilk mühürde yer pasaporta da işlenir ('fh-muhur', passport.html ile ortak). Dil 'fh-dil' ile sitenin geri kalanıyla ortak. */
(function(){
  var kok = document.documentElement, ana = document.querySelector('main.saha[data-saha]'), K = null;
  function oku(k, v){ try { var x = JSON.parse(localStorage.getItem(k)); return x == null ? v : x; } catch(e){ return v; } }
  function yaz(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function dil(){ return kok.getAttribute('data-dil') === 'tr' ? 'tr' : 'en'; }
  var T = {
    tr: { basla:'Başla', devam:'Sıradaki durak', bitti:'Rota tamam', sonraki:'Sonraki durak: ', bas:'Mührü bas', basildi:'Mühürlendi', bildir:'Mühür basıldı', pasaport:'Pasaportuna işlendi: ', dinle:'Sesli dinle', durdur:'Durdur', sesYok:'Bu tarayıcı sesli okumayı desteklemiyor.' },
    en: { basla:'Start', devam:'Next stop', bitti:'Route complete', sonraki:'Next stop: ', bas:'Stamp it', basildi:'Stamped', bildir:'Stamped', pasaport:'Added to your passport: ', dinle:'Play audio', durdur:'Stop', sesYok:'This browser cannot read aloud.' }
  };
  function t(k){ return T[dil()][k]; }

  /* Dil düğmeleri (her sayfada) */
  function dilKur(d){ kok.setAttribute('data-dil', d); kok.setAttribute('lang', d); yaz('fh-dil', d);
    [].forEach.call(document.querySelectorAll('[data-dil-sec]'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-dil-sec') === d ? 'true' : 'false'); });
    sesDurdur(); if (K) ciz(); }
  [].forEach.call(document.querySelectorAll('[data-dil-sec]'), function(b){ b.addEventListener('click', function(){ dilKur(b.getAttribute('data-dil-sec')); }); });
  dilKur(dil());
  if (!ana) return;

  var sahaId = ana.getAttribute('data-saha'), yerId = ana.getAttribute('data-yer');
  var anaSira = ana.getAttribute('data-ana').split(',');
  var hepsi = oku('saha', {}); K = hepsi[sahaId] = hepsi[sahaId] || {};
  K.muhur = K.muhur || {}; K.not = K.not || {}; K.kapi = K.kapi || 0;
  function kaydet(){ hepsi[sahaId] = K; yaz('saha', hepsi); }
  var rota = ana.querySelector('[data-rota]');
  function durak(id){ return document.getElementById(id); }
  function ad(id){ var s = durak(id).querySelector('h2[data-l="' + dil() + '"]'); return s ? s.textContent : id; }
  function sira(){ return K.kapi ? anaSira.slice().reverse() : anaSira; }
  function bugun(){ return new Date().toLocaleDateString(dil() === 'tr' ? 'tr-TR' : 'en-GB'); }

  function ciz(){
    var s = sira();
    s.forEach(function(id, k){ var d = durak(id); rota.appendChild(d); d.querySelector('.sh-sira').textContent = k + 1; });
    var n = 0, siradaki = null;
    s.forEach(function(id){ if (K.muhur[id]) n++; else if (!siradaki) siradaki = id; });
    ana.querySelector('[data-sayac]').textContent = n;
    ana.querySelector('[data-cubuk]').style.width = (100 * n / s.length) + '%';
    var dv = ana.querySelector('[data-devam]');
    dv.setAttribute('href', '#' + (siradaki || 'son'));
    dv.textContent = (siradaki ? (n ? t('devam') : t('basla')) : t('bitti')) + ' ↓';
    [].forEach.call(ana.querySelectorAll('.sh-durak'), function(d){
      var id = d.getAttribute('data-durak'), m = K.muhur[id];
      d.classList.toggle('muhurlu', !!m); d.classList.toggle('siradaki', id === siradaki);
      var g = d.querySelector('[data-muhur-goster]'); g.classList.toggle('basili', !!m); g.querySelector('small').textContent = m || '';
      var b = d.querySelector('[data-muhur]'); b.disabled = !!m; b.textContent = m ? t('basildi') + ' ✓' : t('bas');
      var not = d.querySelector('[data-not]'); if (document.activeElement !== not) not.value = K.not[id] || '';
      var a = d.querySelector('[data-sonraki]'), i = s.indexOf(id);
      if (i >= 0 && i < s.length - 1){ a.hidden = false; a.href = '#' + s[i + 1]; a.textContent = t('sonraki') + ad(s[i + 1]) + ' ↓'; } else a.hidden = true;
    });
    [].forEach.call(ana.querySelectorAll('[name="kapi"]'), function(r){ r.checked = +r.value === K.kapi; });
  }
  var bildirim = document.querySelector('[data-bildirim]'), bz;
  function bildir(m){ bildirim.textContent = m; bildirim.classList.add('acik'); clearTimeout(bz); bz = setTimeout(function(){ bildirim.classList.remove('acik'); }, 2600); }

  ana.addEventListener('change', function(e){ if (e.target.name === 'kapi'){ K.kapi = +e.target.value; kaydet(); ciz(); } });
  ana.addEventListener('input', function(e){ var id = e.target.getAttribute('data-not'); if (id){ var v = e.target.value.trim(); if (v) K.not[id] = e.target.value; else delete K.not[id]; kaydet(); } });
  ana.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    var mid = b.getAttribute('data-muhur'), sid = b.getAttribute('data-ses');
    if (mid && !K.muhur[mid]){
      K.muhur[mid] = bugun(); kaydet(); sesDurdur(); ciz();
      var pas = oku('fh-muhur', {}), yeni = !pas[yerId];
      if (yeni){ pas[yerId] = K.muhur[mid]; yaz('fh-muhur', pas); }
      bildir(yeni ? t('pasaport') + document.querySelector('.sh-kapak h1 [data-l="' + dil() + '"]').textContent.split(':')[0] : t('bildir') + ': ' + ad(mid));
      if (navigator.vibrate) try { navigator.vibrate(30); } catch(x){}
    }
    if (sid) sesCal(sid, b);
  });

  /* Sesli anlatım: telefonun kendi sesi (internetsiz de çalışır) */
  var calan = null;
  function sesBtnYaz(b, acik){ var s = b.querySelector('span[data-l="' + dil() + '"]'); if (s) s.textContent = acik ? t('durdur') : t('dinle'); b.classList.toggle('caliyor', acik); }
  function sesDurdur(){ try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch(e){} if (calan) sesBtnYaz(calan, false); calan = null; }
  function sesCal(id, b){
    if (calan === b){ sesDurdur(); return; }
    sesDurdur();
    if (!('speechSynthesis' in window)){ bildir(t('sesYok')); return; }
    var d = durak(id), metin = d.querySelector('.sh-dinle-metin[data-l="' + dil() + '"]').textContent;
    var u = new SpeechSynthesisUtterance(metin); u.lang = dil() === 'tr' ? 'tr-TR' : 'en-GB'; u.rate = .95;
    try { var sesler = speechSynthesis.getVoices().filter(function(v){ return v.lang && v.lang.toLowerCase().indexOf(dil()) === 0; }); if (sesler.length) u.voice = sesler[0]; } catch(e){}
    u.onend = u.onerror = function(){ if (calan === b) sesDurdur(); };
    speechSynthesis.speak(u); calan = b; sesBtnYaz(b, true);
  }
  if ('speechSynthesis' in window) [].forEach.call(ana.querySelectorAll('[data-ses]'), function(b){ b.hidden = false; });
  ana.querySelector('[data-bitis]').id = 'son';
  ciz();
})();
