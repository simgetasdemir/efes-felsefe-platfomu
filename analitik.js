/* ==========================================================================
   GOOGLE ANALYTICS 4: TEK AYAR YERİ
   --------------------------------------------------------------------------
   Tüm sayfalar bu dosyayı Vercel Web Analytics satırının hemen ardından yükler.
   olcum boşken hiçbir şey yüklenmez.

   Çerez onayı (Consent Mode v2): AEA, Birleşik Krallık ve İsviçre ziyaretçileri için
   varsayılan "reddedildi"dir; GA çerez yazmaz, yalnızca kimliksiz sayım sinyali gönderir.
   Bu ziyaretçiler AdSense'in Google onay penceresinde (reklamlı sayfalarda) izin verirse
   onay güncellenir. Diğer ülkelerde ölçüm normal çalışır.
   ========================================================================== */
window.ANALITIK = { olcum: 'G-CS8GE3LZ57' };

(function(A){
  if (!A.olcum || !/^G-[A-Z0-9]{6,12}$/.test(A.olcum)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  var AEA = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL',
             'PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
  gtag('consent', 'default', { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied', region: AEA, wait_for_update: 500 });
  gtag('consent', 'default', { ad_storage:'granted', ad_user_data:'granted', ad_personalization:'granted', analytics_storage:'granted' });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + A.olcum;
  document.head.appendChild(s);

  gtag('js', new Date());
  gtag('config', A.olcum, { anonymize_ip: true });
})(window.ANALITIK);
