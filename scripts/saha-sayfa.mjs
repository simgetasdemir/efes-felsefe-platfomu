#!/usr/bin/env node
/* Saha rehberi sayfalarını üretir: /field/<slug> (ören yerinde durak durak gezi) ve /field/ dizini.
   İçerik saha-veri.js'te; yer adı, renk ve adres (SLUG) turkey.html'den, fotoğraflar foto-veri.js'ten gelir.
   Etkileşim (kapı seçimi, sesli anlatım, not, mühür) /saha.js, görünüm /saha.css.
   Kullanım: node scripts/saha-sayfa.mjs   (saha-veri.js değişince yeniden çalıştır; sonra python3 scripts/sitemap.py) */
import fs from 'fs'; import path from 'path'; import vm from 'vm'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
const KOK = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ALAN = 'https://antikyol.com';
const html = fs.readFileSync(path.join(KOK, 'turkey.html'), 'utf8');
function blok(ad){
  const i = html.indexOf('var ' + ad + ' = '); if (i < 0) throw new Error(ad);
  let j = i + ('var ' + ad + ' = ').length, d = 0, q = null; const bas = j;
  for (; j < html.length; j++){
    const c = html[j];
    if (q){ if (c === '\\'){ j++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`'){ q = c; continue; }
    if (c === '{' || c === '['){ d++; } else if (c === '}' || c === ']'){ d--; if (d === 0){ j++; break; } }
  }
  return vm.runInNewContext('(' + html.slice(bas, j) + ')');
}
const YERLER = blok('YERLER'), RENK = blok('RENK'), SLUG = blok('SLUG');
const kum = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'saha-veri.js'), 'utf8'), kum);
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'foto-veri.js'), 'utf8'), kum);
const SAHA = kum.window.SAHA, FOTOLAR = kum.window.FOTOLAR || {};
const surum = f => crypto.createHash('md5').update(fs.readFileSync(path.join(KOK, f))).digest('hex').slice(0, 8);
const JS_S = surum('saha.js'), CSS_S = surum('saha.css');

const e = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* Aynı öğe iki dilde: CSS, <html data-dil> değerine göre birini gizler (JS yoksa İngilizce görünür). */
const iki = (etiket, tr, en, ek = '') => `<${etiket} data-l="en"${ek}>${en}</${etiket}><${etiket} data-l="tr" lang="tr"${ek}>${tr}</${etiket}>`;

const IK = {
  bak: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  dinle: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  dusun: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/></svg>',
  muhur: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" stroke-dasharray="2 2"/></svg>'
};

const ust = () => `<header class="ust"><a class="marka" href="/"><img src="/logo.svg" alt="" width="34" height="34"><span>Antikyol</span></a><nav class="ust-nav"><a href="/places/">${iki('span', 'Mekânlar', 'Places')}</a><a href="/passport">${iki('span', 'Pasaport', 'Passport')}</a><span class="sh-dil" role="group" aria-label="Language"><button type="button" data-dil-sec="en">EN</button><button type="button" data-dil-sec="tr">TR</button></span></nav></header>`;
function bas(baslik, aciklama, adres, ld, gorsel){
  return `<!doctype html>
<html lang="en" data-dil="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="/logo.svg" type="image/svg+xml">
<title>${e(baslik)}</title>
<meta name="description" content="${e(aciklama)}">
<link rel="canonical" href="${ALAN}${adres}">
<meta property="og:url" content="${ALAN}${adres}">
<meta property="og:type" content="article">
<meta property="og:title" content="${e(baslik)}">
<meta property="og:description" content="${e(aciklama)}">
<meta property="og:image" content="${ALAN}${gorsel || '/og-harita.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14202E">
<link rel="manifest" href="/manifest.webmanifest">
<script>try{var d=JSON.parse(localStorage.getItem('fh-dil'));if(d==='tr'||d==='en')document.documentElement.setAttribute('data-dil',d);else if((navigator.language||'').toLowerCase().indexOf('tr')===0)document.documentElement.setAttribute('data-dil','tr');}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/guides/rehber.css">
<link rel="stylesheet" href="/saha.css?v=${CSS_S}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<!-- Vercel Web Analytics (çerezsiz sayfa görüntüleme sayacı) -->
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/analitik.js"></script>
</head>
<body class="saha-govde">
${ust()}`;
}
const SON = `<footer>${iki('span', 'Metinler sitenin kendi sözleriyle, antik kaynaklardan ve Stanford Felsefe Ansiklopedisi’nden özetlenmiştir. Gezmeden önce açılış saatlerini ve biletleri kontrol et. Mühürlerin ve notların yalnızca bu cihazda saklanır.', 'Texts are summarised in this site’s own words from ancient sources and the Stanford Encyclopedia of Philosophy. Check opening hours and tickets before you go. Your stamps and notes are stored only on this device.')} <a href="/privacy">${iki('span', 'Gizlilik', 'Privacy')}</a></footer>
<script src="/saha.js?v=${JS_S}"></script>
<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});</script>
</body>
</html>
`;

function fotoHTML(yerId, n){
  const ft = n == null ? null : (FOTOLAR[yerId] || [])[n];
  if (!ft) return '';
  return `<figure class="sh-foto"><img src="${e(ft.kucuk || ft.src)}" width="640" height="${Math.round(640 * (ft.h || 900) / (ft.w || 1600))}" alt="" loading="lazy" decoding="async"><figcaption>Photo: <a href="${e(ft.kaynak)}" target="_blank" rel="noopener">${e(ft.yazar)}</a> · ${ft.lisansUrl ? `<a href="${e(ft.lisansUrl)}" target="_blank" rel="noopener">${e(ft.lisans)}</a>` : e(ft.lisans)}</figcaption></figure>`;
}
function adimHTML(no, ik, trBaslik, enBaslik, icerik){
  return `<div class="sh-adim"><div class="sh-adim-bas"><span class="sh-adim-no">${no}</span>${ik}${iki('b', trBaslik, enBaslik)}</div>${icerik}</div>`;
}
function durakHTML(yerId, d, no, toplam){
  const T = d.tr, N = d.en;
  return `<section class="sh-durak${d.ayri ? ' ayri' : ''}" id="${e(d.id)}" data-durak="${e(d.id)}">
${fotoHTML(yerId, d.foto)}<div class="sh-durak-ic">
<small class="sh-no">${d.ayri ? iki('span', 'Ayrı durak', 'Extra stop') : `${iki('span', 'Durak', 'Stop')} <span class="sh-sira">${no}</span> / ${toplam}`}</small>
${iki('h2', e(T.ad), e(N.ad))}
${iki('p', e(T.alt), e(N.alt), ' class="sh-alt"')}
${adimHTML(1, IK.bak, 'Bak', 'Look', iki('p', e(T.bak), e(N.bak)))}
${adimHTML(2, IK.dinle, 'Dinle', 'Listen', iki('p', e(T.dinle), e(N.dinle), ' class="sh-dinle-metin"') + `<button type="button" class="sh-btn sh-ses" data-ses="${e(d.id)}" hidden>${IK.dinle}${iki('span', 'Sesli dinle', 'Play audio')}</button>`)}
${adimHTML(3, IK.dusun, 'Düşün', 'Think', iki('p', e(T.soru), e(N.soru), ' class="sh-soru"') + `<label class="sh-not-etiket">${iki('span', 'İstersen bir not bırak (yalnızca bu cihazda kalır)', 'Leave a note if you like (it stays on this device)')}<textarea class="sh-not" data-not="${e(d.id)}" rows="2"></textarea></label>`)}
${adimHTML(4, IK.muhur, 'Mühür al', 'Get your stamp', `<div class="sh-muhur-satir"><span class="sh-muhur" data-muhur-goster="${e(d.id)}" aria-hidden="true"><span>${iki('span', e(T.ad), e(N.ad))}</span><small></small></span><button type="button" class="sh-btn sh-muhur-btn" data-muhur="${e(d.id)}">${iki('span', 'Mührü bas', 'Stamp it')}</button></div>`)}
<a class="sh-sonraki" href="#" data-sonraki hidden></a>
</div></section>`;
}

const yerBul = id => YERLER.find(y => y.id === id);
fs.mkdirSync(path.join(KOK, 'field'), { recursive: true });
const liste = [];
for (const anahtar of Object.keys(SAHA)){
  const S = SAHA[anahtar], yer = yerBul(S.yer); if (!yer) throw new Error('yer yok: ' + S.yer);
  const slug = SLUG[yer.id], adres = '/field/' + slug, renk = RENK[yer.id];
  const ana = S.duraklar.filter(d => !d.ayri), ayri = S.duraklar.filter(d => d.ayri);
  const baslik = `${S.en.ad} free audio guide: a self-guided walk with ${S.en.kisi}`;
  const aciklama = `A free, self-guided ${S.en.ad} audio tour for your phone: ${ana.length} stops on site, each with something to look at, a short story to listen to, one question to think about and a stamp for your passport. Works offline, in English and Turkish.`;
  const kapak = (FOTOLAR[yer.id] || [])[0];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'TouristTrip', name: baslik, description: aciklama, inLanguage: ['en', 'tr'], isAccessibleForFree: true,
      itinerary: { '@type': 'ItemList', itemListElement: ana.map((d, k) => ({ '@type': 'ListItem', position: k + 1, name: d.en.ad })) },
      touristType: 'Self-guided visitors' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Antikyol', item: ALAN + '/' }, { '@type': 'ListItem', position: 2, name: 'Field guides', item: ALAN + '/field/' }, { '@type': 'ListItem', position: 3, name: S.en.ad, item: ALAN + adres }] } ] };
  const kapilar = S.kapilar ? `<fieldset class="sh-kapi"><legend>${iki('span', 'Hangi kapıdan giriyorsun?', 'Which gate are you entering by?')}</legend>${[0, 1].map(k => `<label><input type="radio" name="kapi" value="${k}"${k ? '' : ' checked'}><span>${iki('b', e(S.kapilar.tr[k][0]), e(S.kapilar.en[k][0]))}${iki('small', e(S.kapilar.tr[k][1]), e(S.kapilar.en[k][1]))}</span></label>`).join('')}</fieldset>` : '';
  const sayfa = bas(baslik + ' | Antikyol', aciklama, adres, ld, kapak && kapak.src) + `
<section class="sh-kapak" style="--r:${renk}">${kapak ? `<img class="sh-kapak-foto" src="${e(kapak.src)}"${kapak.kucuk ? ` srcset="${e(kapak.kucuk)} 640w, ${e(kapak.src)} ${kapak.w || 1600}w" sizes="100vw"` : ''} alt="" fetchpriority="high" decoding="async">` : ''}<div class="sh-kapak-ic">
<nav class="kirinti" aria-label="Breadcrumb"><a href="/places/">${iki('span', 'Mekânlar', 'Places')}</a> › <a href="/places/${slug}">${iki('span', e(yer.tr.ad), e(yer.en.ad))}</a> › ${iki('span', 'Saha rehberi', 'Field guide')}</nav>
<div class="etiket">${iki('span', 'Ücretsiz saha rehberi', 'Free field guide')} · ${e(yer.yunan)}</div>
<h1>${iki('span', e(S.tr.ad) + ': ' + e(S.tr.kisi) + ' ile yürü', e(S.en.ad) + ': walk with ' + e(S.en.kisi))}</h1>
${iki('p', e(S.tr.giris), e(S.en.giris), ' class="sh-giris"')}
<ul class="sh-dort">${[['Bak', 'Look'], ['Dinle', 'Listen'], ['Düşün', 'Think'], ['Mühür al', 'Stamp']].map(([t, n], k) => `<li><span>${k + 1}</span>${iki('b', t, n)}</li>`).join('')}</ul>
</div></section>
<main class="saha" style="--r:${renk}" data-saha="${e(anahtar)}" data-yer="${e(yer.id)}" data-ana="${e(ana.map(d => d.id).join(','))}">
${kapilar}
<div class="sh-ilerleme"><div class="sh-sayac"><b data-sayac>0</b> / ${ana.length} ${iki('span', 'mühür', 'stamps')}</div><div class="sh-cubuk" aria-hidden="true"><span data-cubuk></span></div><a class="sh-btn sh-devam" href="#${e(ana[0].id)}" data-devam>${iki('span', 'Başla', 'Start')} ↓</a></div>
<div class="sh-rota" data-rota>
${ana.map((d, k) => durakHTML(yer.id, d, k + 1, ana.length)).join('\n')}
</div>
${ayri.length ? `${iki('h2', e(S.tr.ayriBaslik), e(S.en.ayriBaslik), ' class="sh-ayri-baslik"')}\n${ayri.map(d => durakHTML(yer.id, d, 0, 0)).join('\n')}` : ''}
<section class="sh-bitis" data-bitis>
${iki('h2', 'Pasaportun', 'Your passport')}
${iki('p', `İlk mührü bastığında ${e(yer.tr.ad)}, Felsefe Pasaportu’na da işlenir. Türkiye’deki 30 yeri ve rozetleri pasaportunda görebilirsin.`, `Your first stamp here also adds ${e(yer.en.ad)} to your Philosophy Passport. See all 30 places in Türkiye and your badges there.`)}
<div class="sh-bitis-linkler"><a class="sh-btn" href="/passport">${iki('span', 'Pasaportu aç', 'Open your passport')} →</a><a href="/places/${slug}">${iki('span', e(yer.tr.ad) + ' ve ' + e(yer.tr.kim), e(yer.en.ad) + ' and ' + e(yer.en.kim))} →</a><a href="/walk/${slug}">${iki('span', 'Evden sanal yürüyüş', 'Virtual walk from home')} →</a><a href="/field/">${iki('span', 'Diğer saha rehberleri', 'Other field guides')} →</a></div>
</section>
</main>
<div class="sh-bildirim" role="status" aria-live="polite" data-bildirim></div>
` + SON;
  fs.writeFileSync(path.join(KOK, 'field', slug + '.html'), sayfa);
  liste.push({ adres, yer, S, ana: ana.length, kapak });
}

/* Dizin: /field/ (Efes uygulamasının Gezi sekmesi de burada listelenir) */
const efes = yerBul('efes'), efesFoto = (FOTOLAR.efes || [])[0];
const kart = (adres, ad, kisi, n, ft) => `<a class="sh-kart" href="${adres}">${ft ? `<img src="${e(ft.kucuk || ft.src)}" alt="" loading="lazy" decoding="async" width="640" height="360">` : ''}<span class="sh-kart-ic"><b>${ad}</b><small>${kisi} · ${n}</small></span></a>`;
const dizin = bas('Free audio guides for ancient sites in Türkiye | Antikyol', 'Free, self-guided audio tours for Ephesus, Hierapolis and Pamukkale, Troy and Pergamon: stop by stop on site, with a philosopher as your guide. Works offline on your phone, in English and Turkish.', '/field/',
  { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Antikyol field guides', url: ALAN + '/field/' }, null) + `
<main class="saha sh-dizin">
<div class="etiket">${iki('span', 'Ücretsiz saha rehberleri', 'Free field guides')}</div>
${iki('h1', 'Ören yerinde, bir filozofla yürü', 'Walk the site with a philosopher')}
${iki('p', 'Telefonun yeter: her durakta bak, dinle, düşün ve pasaportuna mühür al. Ücretsiz, kayıt yok, sayfa bir kez açıldıktan sonra internetsiz çalışır.', 'All you need is your phone: at each stop, look, listen, think and stamp your passport. Free, no sign-up, and it works offline once the page has loaded.', ' class="giris"')}
<div class="sh-kartlar">
${kart('/efes', iki('span', 'Efes', 'Ephesus'), iki('span', 'Herakleitos', 'Heraclitus'), iki('span', '6 durak', '6 stops'), efesFoto)}
${liste.map(x => kart(x.adres, iki('span', e(x.S.tr.ad), e(x.S.en.ad)), iki('span', e(x.S.tr.kisi), e(x.S.en.kisi)), iki('span', x.ana + ' durak', x.ana + ' stops'), x.kapak)).join('\n')}
</div>
</main>
` + SON;
fs.writeFileSync(path.join(KOK, 'field', 'index.html'), dizin);
console.log('field:', liste.length, '+ index');
