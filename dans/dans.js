/* antikyol dans ana sayfası. Veri: dans-veri.js (etkinlikler), dans-kure.js (kürenin aynaları). */
{
const $ = i => document.getElementById(i), E = window.DANS, GUN = 864e5;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v } catch { return v } };
const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const POSTA = 'tasdemirsimge@gmail.com'; // başvuruların gideceği adres (gizlilik sayfasındakiyle aynı)

/* ---------- Dil ---------- */
const TR = {}, EN = {
  n1: 'Calendar', n2: 'Passport', n3: 'Add an event', n4: 'Philosophy', h1: 'The world’s dance calendar',
  alt: 'Festivals, congresses, battles and social nights on one globe. Spin it, tap a light, open the event.',
  takvim: 'Calendar', ara: 'Search', ulke: 'Country', benim: 'Only the ones I’m going to',
  pas: 'Your dance passport', pasalt: 'Every night you go to becomes a stamp, and each dance style has its own.', ad: 'Your name',
  gecmis: 'Add a night from the past', fad: 'Event name', fsehir: 'City', ftur: 'Dance style', ftarih: 'Date', damgala: 'Stamp it', saklanir: 'For now your passport is kept in this browser only.',
  ekle: 'Add your event to the calendar', eklealt: 'Running a social, a workshop, a milonga or a battle? Listing is free. We check the details, then publish.',
  fsehirulke: 'City and country', fbas: 'Starts', fson: 'Ends', fmekan: 'Venue', flink: 'Event page', hazirla: 'Prepare my submission', hazir: 'Your submission is ready. Send it by e-mail or copy the text to', posta: 'Send by e-mail', kopya: 'Copy text',
  fel: 'The philosophy routes are on antikyol.com', felalt: 'antikyol began in ancient cities. The maps, guides and Philosophy Passport are on the main site.', f1: 'World Philosophy Route', f2: 'Philosophy Map of Türkiye', f3: 'Philosophy Passport', f4: 'Privacy',
};
const S = {
  tr: { hepsi: 'Hepsi', latin: 'Latin', tango: 'Tango', sahne: 'Bale ve çağdaş', sokak: 'Sokak', git: 'Gideceğim', gidiyor: 'Gidiyorum', hafta: 'Her hafta', her: g => 'Her ' + g, bekle: 'Tarih bekleniyor', butun: 'Bütün ülkeler', sirada: 'Sıradaki', bugun: 'Bu gece', sayi: (n, u) => `${n} etkinlik, ${u} ülke`, bos: 'Bu seçimle etkinlik yok. Türü ya da ülkeyi değiştir.', bosBenim: 'Henüz bir etkinlik seçmedin. Listede “Gideceğim”e bas, burada birikir.', ne: 'Ne zaman', nerede: 'Nerede', ucret: 'Ücret', kaynak: 'Kaynak', sayfa: 'Etkinliğin sayfasını aç', takvime: 'Google Takvim’e ekle', damga: 'Gittim, damgala', kontrol: t => `Tarihler ${t} günü kaynaklarından kontrol edildi. Yola çıkmadan önce etkinliğin kendi sayfasına bak.`, oz: ['damga', 'şehir', 'dans türü'], plan: 'Gideceklerin', sonra: t => t + ' günü damgalanır', bekleyen: 'İlk damganı bekliyor', sil: 'Damgayı sil', kopyalandi: 'Kopyalandı', arayer: 'Şehir, etkinlik ya da mekân', kac: n => n + ' etkinlik', kapat: 'Kapat' },
  en: { hepsi: 'All', latin: 'Latin', tango: 'Tango', sahne: 'Ballet and contemporary', sokak: 'Street', git: 'I’m going', gidiyor: 'Going', hafta: 'Every week', her: g => 'Every ' + g, bekle: 'Date to come', butun: 'All countries', sirada: 'Next up', bugun: 'Tonight', sayi: (n, u) => `${n} events, ${u} countries`, bos: 'Nothing matches. Try another style or country.', bosBenim: 'You haven’t picked an event yet. Press “I’m going” in the list and it shows up here.', ne: 'When', nerede: 'Where', ucret: 'Price', kaynak: 'Source', sayfa: 'Open the event page', takvime: 'Add to Google Calendar', damga: 'I went, stamp it', kontrol: t => `Dates were checked against their sources on ${t}. Look at the event’s own page before you travel.`, oz: ['stamps', 'cities', 'styles'], plan: 'You’re going to', sonra: t => 'Can be stamped on ' + t, bekleyen: 'Waiting for its first stamp', sil: 'Remove stamp', kopyalandi: 'Copied', arayer: 'City, event or venue', kac: n => n + ' events', kapat: 'Close' },
};
const TURLER = ['latin', 'tango', 'sahne', 'sokak'];
const RENK = { latin: '#ffc21a', tango: '#ff86b0', sahne: '#7cc7f2', sokak: '#a996ff' }, MUREKKEP = { latin: '#b8480a', tango: '#b3124f', sahne: '#1668a6', sokak: '#5636c2' };
let D = document.documentElement.dataset.dil || oku('dans-dil', null) || ((navigator.language || 'tr').startsWith('tr') ? 'tr' : 'en');
const s = () => S[D], sec = a => a ? (D === 'tr' ? a[0] : a[1] ?? a[0]) : '';
document.querySelectorAll('[data-t]').forEach(e => TR[e.dataset.t] = e.textContent);

/* ---------- Tarih ---------- */
const gun = x => { const [y, m, d] = x.split('-').map(Number); return new Date(y, m - 1, d || 1) };
const f = (d, o) => new Intl.DateTimeFormat(D === 'tr' ? 'tr-TR' : 'en-GB', o).format(d);
const uzun = x => f(gun(x), { day: 'numeric', month: 'long', year: 'numeric' }), kisa = x => f(gun(x), { day: 'numeric', month: 'short' });
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const simdi = new Date(), BUGUN = iso(simdi);
const haftaninGunu = n => f(new Date(2027, 0, 3 + n), { weekday: 'long' }); // 3 Ocak 2027 pazar
const sonraki = e => { if (e.hafta == null) return e.bas || e.bekle + '-28'; const d = new Date(simdi); d.setDate(d.getDate() + (e.hafta - d.getDay() + 7) % 7); return iso(d) };
const ulkeAd = k => { try { return new Intl.DisplayNames(D === 'tr' ? 'tr' : 'en', { type: 'region' }).of(k) } catch { return k } };
const zaman = e => e.hafta != null ? `${s().her(haftaninGunu(e.hafta).toLocaleLowerCase(D === 'tr' ? 'tr' : 'en').replace(/^./, c => D === 'en' ? c.toUpperCase() : c))}, ${e.saat}` : !e.bas ? `${s().bekle} (${f(gun(e.bekle), { month: 'long', year: 'numeric' })})` : e.bas === e.son ? uzun(e.bas) : `${e.bas.slice(0, 7) === e.son.slice(0, 7) ? gun(e.bas).getDate() : kisa(e.bas)} – ${uzun(e.son)}`;
const kisaZaman = e => e.hafta != null ? (D === 'tr' ? 'her ' + haftaninGunu(e.hafta).toLocaleLowerCase('tr') : 'every ' + haftaninGunu(e.hafta)) : !e.bas ? f(gun(e.bekle), { month: 'long' }) : e.bas === e.son ? kisa(e.bas) : `${e.bas.slice(0, 7) === e.son.slice(0, 7) ? gun(e.bas).getDate() : kisa(e.bas)} – ${kisa(e.son)}`;

/* ---------- Durum ---------- */
let tur = 'hepsi', kayit = Object.assign({ ad: '', plan: [], damga: [] }, oku('dans-kayit', {}));
const sakla = () => yaz('dans-kayit', kayit);
const canli = () => E.filter(e => e.hafta != null || !e.bas || e.son >= BUGUN);
const uyar = e => tur === 'hepsi' || e.tur.includes(tur);
const suzulmus = () => { const q = $('ara').value.trim().toLocaleLowerCase('tr'), u = $('ulke').value, b = $('benim').ariaPressed === 'true';
  return canli().filter(e => uyar(e) && (!u || e.ulke === u) && (!b || kayit.plan.includes(e.id)) && (!q || [e.ad, ...e.sehir, e.mekan, ulkeAd(e.ulke)].join(' ').toLocaleLowerCase('tr').includes(q))) };
const etiket = e => e.tur.map(t => `<span><i class="ayna" style="--r:${RENK[t]}"></i>${s()[t]}</span>`).join('');
const gitDugme = e => { const v = kayit.plan.includes(e.id); return `<button type="button" class="dugme cizgi git" data-git="${e.id}" aria-pressed="${v}">${v ? s().gidiyor : s().git}</button>` };

/* ---------- Liste ---------- */
function satir(e) {
  const g = e.hafta != null ? `<div class="gun yazi">${haftaninGunu(e.hafta)}<br>${e.saat.split(' ')[0]}</div>` : !e.bas ? `<div class="gun yazi">${s().bekle}</div>` : `<div class="gun">${gun(e.bas).getDate()}<small>${e.bas === e.son ? f(gun(e.bas), { weekday: 'long' }) : '– ' + kisa(e.son)}</small></div>`;
  const m = D === 'en' && e.mekanEn || e.mekan;
  return `<li class="e">${g}<div><h4><button type="button" data-ac="${e.id}">${esc(e.ad)}</button></h4><p>${esc(sec(e.sehir))}, ${esc(ulkeAd(e.ulke))}${m ? `. ${esc(m)}` : ''}</p></div><div class="tur">${etiket(e)}</div>${gitDugme(e)}</li>`;
}
function liste() {
  const L = suzulmus(), ay = {};
  L.filter(e => e.hafta == null).sort((a, b) => sonraki(a) < sonraki(b) ? -1 : 1).forEach(e => { const k = (e.bas && e.bas > BUGUN ? e.bas : e.bas ? BUGUN : e.bekle).slice(0, 7); (ay[k] ??= []).push(e) });
  const h = L.filter(e => e.hafta != null), grup = (ad, alt, x) => `<div class="ay"><h3>${ad}<small>${alt}</small></h3><ul>${x.map(satir).join('')}</ul></div>`;
  $('liste').innerHTML = (h.length ? grup(s().hafta, s().kac(h.length).replace('1 events', '1 event'), h) : '') + Object.keys(ay).sort().map(k => grup(f(gun(k), { month: 'long' }), k.slice(0, 4), ay[k])).join('') || `<p class="bos">${$('benim').ariaPressed === 'true' && !kayit.plan.length ? s().bosBenim : s().bos}</p>`;
  $('sayi').textContent = s().sayi(L.length, new Set(L.map(e => e.ulke)).size).replace('1 events', '1 event').replace(', 1 countries', ', 1 country');
}
function siradaki() {
  const e = canli().filter(e => uyar(e) && (e.bas || e.hafta != null)).sort((a, b) => sonraki(a) < sonraki(b) ? -1 : 1)[0];
  $('siradaki').innerHTML = e ? `<button type="button" data-ac="${e.id}">${sonraki(e) === BUGUN ? s().bugun : s().sirada}<b>${esc(e.ad)}</b>${esc(sec(e.sehir))}, ${e.hafta != null ? e.saat : kisaZaman(e)}</button>` : '';
}
function turlar() { $('turler').innerHTML = ['hepsi', ...TURLER].map(t => `<button type="button" data-tur="${t}" aria-pressed="${t === tur}">${t === 'hepsi' ? '' : `<i class="ayna" style="--r:${RENK[t]}"></i>`}${s()[t]}</button>`).join('') }

/* ---------- Damga ---------- */
const IZ = { // ayak izleri: x, y, açı. Her tür için küçük bir adım şeması
  latin: [[-9, 16, -8], [9, 16, 8], [-10, -14, -8], [12, -10, 14]], tango: [[-15, 14, -4], [-2, -12, 30], [12, 12, 4], [14, -16, -14]],
  sahne: [[-9, 4, -62], [9, 4, 62], [0, -18, 0]], sokak: [[-17, 4, -28], [17, 4, 28], [-6, -16, 10], [7, 18, -12]] };
const SEKIL = { latin: r => `<circle r="${r}"/>`, tango: r => `<ellipse rx="${r}" ry="${r * .8}"/>`, sahne: r => `<path d="${[...Array(8)].map((_, i) => { const a = (i + .5) * Math.PI / 4; return (i ? 'L' : 'M') + (r * 1.04 * Math.cos(a)).toFixed(1) + ' ' + (r * 1.04 * Math.sin(a)).toFixed(1) }).join('')}Z"/>`, sokak: r => `<rect x="${-r}" y="${-r * .82}" width="${2 * r}" height="${1.64 * r}" rx="5"/>` };
function damga(t, ust, alt, aci, bos) {
  const c = bos ? '#3a0718' : MUREKKEP[t], b = String(ust).toLocaleUpperCase(D === 'tr' ? 'tr' : 'en'), oval = t === 'tango', bp = Math.min(14, (oval ? 118 : 146) / Math.max(b.length, 1));
  return `<svg viewBox="-80 -80 160 160" role="img" aria-label="${esc(ust)}, ${esc(alt)}"><g transform="rotate(${aci})" fill="none" stroke="${c}" ${bos ? 'opacity=".42" stroke-dasharray="5 6"' : ''}><g stroke-width="3.500">${SEKIL[t](70)}</g>${bos ? '' : `<g stroke-width="1.200">${SEKIL[t](63)}</g>`}<g stroke="none" fill="${c}">${IZ[t].map(([x, y, a]) => `<g transform="translate(${x} ${y - 2}) rotate(${a}) scale(.72)"><ellipse cx="0" cy="-6" rx="6.500" ry="10"/><ellipse cx="0" cy="11" rx="4.600" ry="5"/></g>`).join('')}<text y="${oval ? -31 : -37}" text-anchor="middle" font-family="Anybody,sans-serif" font-weight="800" font-size="${bp}">${esc(b)}</text><text y="${oval ? 39 : 45}" text-anchor="middle" font-family="Instrument Sans,sans-serif" font-weight="700" font-size="11.500">${esc(alt)}</text></g></g></svg>`;
}
function pasaport() {
  const x = kayit.damga, say = [x.length, new Set(x.map(d => d.sehir.toLocaleLowerCase('tr'))).size, new Set(x.map(d => d.tur)).size];
  $('ozet').innerHTML = s().oz.map((a, i) => `<div><dt>${a}</dt><dd>${say[i]}</dd></div>`).join('');
  const eksik = TURLER.filter(t => !x.some(d => d.tur === t));
  $('damgalar').innerHTML = x.map((d, i) => `<figure class="damga">${damga(d.tur, d.sehir, f(gun(d.tarih), { day: 'numeric', month: 'short', year: 'numeric' }), (d.sehir.length * 7 + i * 11) % 25 - 12)}<button type="button" data-sil="${i}" aria-label="${s().sil}: ${esc(d.sehir)}">×</button></figure>`).join('') + eksik.map((t, i) => `<figure class="damga">${damga(t, t === 'sahne' ? (D === 'tr' ? 'Bale, çağdaş' : 'Stage') : s()[t], D === 'tr' ? 'ilk damga' : 'first stamp', [-7, 5, -3, 8][i], true)}</figure>`).join('');
  const p = kayit.plan.map(id => E.find(e => e.id === id)).filter(Boolean).sort((a, b) => sonraki(a) < sonraki(b) ? -1 : 1);
  $('plan').innerHTML = p.length ? `<h3>${s().plan}</h3><ul>${p.map(e => `<li><span><b>${esc(e.ad)}</b>${esc(sec(e.sehir))}, ${kisaZaman(e)}</span>${sonraki(e) <= BUGUN || e.hafta != null ? `<button type="button" class="dugme" data-damga="${e.id}">${s().damga}</button>` : e.bas ? `<small>${s().sonra(kisa(e.bas))}</small>` : ''}</li>`).join('')}</ul>` : '';
}

/* ---------- Ayrıntı ---------- */
function ac(id) {
  const e = E.find(x => x.id === id); if (!e) return;
  const m = D === 'en' && e.mekanEn || e.mekan, son = e.son && iso(new Date(+gun(e.son) + GUN * 1.5));
  const g = e.bas && 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: e.ad, dates: e.bas.replace(/-/g, '') + '/' + son.replace(/-/g, ''), location: [m, e.sehir[0], ulkeAd(e.ulke)].filter(Boolean).join(', '), details: e.link });
  $('d').style.setProperty('--r', RENK[e.tur[0]]);
  $('d-ic').innerHTML = `<div class="d-bas"><h2 id="d-ad">${esc(e.ad)}</h2><p>${esc(sec(e.sehir))}, ${esc(ulkeAd(e.ulke))}</p></div><div class="d-govde"><p>${esc(e[D])}</p><dl><div><dt>${s().ne}</dt><dd>${zaman(e)}</dd></div>${m ? `<div><dt>${s().nerede}</dt><dd>${esc(m)}</dd></div>` : ''}${e.fiyat ? `<div><dt>${s().ucret}</dt><dd>${esc(sec(e.fiyat))}</dd></div>` : ''}<div><dt>${s().kaynak}</dt><dd>${esc(D === 'en' && e.kaynakEn || e.kaynak)}, ${uzun(window.DANS_KONTROL)}</dd></div></dl><div class="sira"><a class="dugme" href="${esc(e.link)}" target="_blank" rel="noopener">${s().sayfa}</a>${gitDugme(e)}${g ? `<a class="dugme cizgi" href="${esc(g)}" target="_blank" rel="noopener">${s().takvime}</a>` : ''}</div></div>`;
  if (!$('d').open) $('d').showModal();
  hedef(e);
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
}
$('d').addEventListener('close', () => { if (E.some(e => '#' + e.id === location.hash)) history.replaceState(null, '', location.pathname + location.search) });

/* ---------- Aynalı küre ---------- */
const cv = $('isik'), cx2 = cv.getContext('2d'), az = matchMedia('(prefers-reduced-motion:reduce)'), R = Math.PI / 180;
const vek = (la, lo) => [Math.cos(la * R) * Math.sin(lo * R), Math.sin(la * R), Math.cos(la * R) * Math.cos(lo * R)];
let tohum = 7; const ras = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
const AYNA = [], satirIlk = [];
window.DANS_KURE.forEach((x, i, t) => { satirIlk.push(AYNA.length); const n = x.length, dl = 180 / t.length, dn = 360 / n, b = .06;
  for (let j = 0; j < n; j++) { const u = 90 - i * dl, a = -180 + j * dn, o = vek(u - dl / 2, a + dn / 2), nr = o.map(k => k + (ras() - .5) * .3), l = Math.hypot(...nr);
    AYNA.push({ o, n: nr.map(k => k / l), k: [[u - dl * b, a + dn * b], [u - dl * b, a + dn * (1 - b)], [u - dl * (1 - b), a + dn * (1 - b)], [u - dl * (1 - b), a + dn * b]].map(p => vek(...p)), kara: x[j] === '1', e: [] }) } });
E.forEach(e => { const T = window.DANS_KURE, i = Math.min(T.length - 1, Math.floor((90 - e.lat) / (180 / T.length))), n = T[i].length; e.a = AYNA[satirIlk[i] + Math.floor((e.lon + 180) / 360 * n) % n]; e.a.e.push(e) });
const ISIK = [...Array(380)].map(() => { const z = ras() * 2 - 1; return { la: Math.asin(z * .92) / R, lo: ras() * 360, w: .5 + ras() * .7, r: ras() < .14 ? Object.values(RENK)[Math.floor(ras() * 4)] : '#ffd9d6' } });
let W = 0, H = 0, K = { x: 0, y: 0, r: 1 }, yaw = -28 * R, egim = 24 * R, hiz = 0, amac = null, tut = null, gorunur = true, fe = null, feZaman = 0;
const L1 = [-.42, .58, .7], L2 = [.78, .12, .61], yarim = l => { const v = [l[0], l[1], l[2] + 1], n = Math.hypot(...v); return v.map(k => k / n) }, H1 = yarim(L1), H2 = yarim(L2), nok = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function olc() { const q = Math.min(2, devicePixelRatio || 1), k = $('salon').getBoundingClientRect(), t = $('top').getBoundingClientRect(); W = k.width; H = k.height; cv.width = W * q; cv.height = H * q; cx2.setTransform(q, 0, 0, q, 0, 0);
  const dar = W <= 640, r = dar ? W * .43 : Math.min(t.width * .5, t.height * .47); K = { x: t.left - k.left + t.width / 2 + (dar ? 0 : Math.min(24, W * .015)), y: t.top - k.top + (dar ? r + 34 : t.height / 2), r, tx: t.left - k.left, ty: t.top - k.top, tw: t.width, th: t.height } }
function ciz() {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), ce = Math.cos(egim), se = Math.sin(egim), c = cx2, { x: X, y: Y, r } = K;
  const don = v => { const x = v[0] * cy + v[2] * sy, z = v[2] * cy - v[0] * sy; return [x, v[1] * ce - z * se, v[1] * se + z * ce] };
  c.clearRect(0, 0, W, H);
  // duvardaki ışık benekleri: aynalardan yansıyan ışık arkadaki duvara vurur
  const uz = Math.max(W, H) * .42;
  for (const b of ISIK) { const lo = b.lo * R + yaw * 1.6, la = b.la * R, dz = Math.cos(la) * Math.cos(lo); if (dz < .2) continue; const px = X + uz * Math.cos(la) * Math.sin(lo) / dz, py = Y - uz * Math.sin(la) / dz; if (px < -60 || px > W + 60 || py < -60 || py > H + 60) continue;
    const an = Math.atan2(py - Y, px - X), g = 11 * b.w, uzat = Math.min(3, 1 / dz); c.save(); c.translate(px, py); c.rotate(an); c.globalAlpha = .4 * Math.min(1, (dz - .2) * 3) / Math.sqrt(uzat); c.fillStyle = b.r; c.beginPath(); c.moveTo(-g * uzat * .5, -g * .42); c.lineTo(g * uzat * .5, -g * .55); c.lineTo(g * uzat * .5, g * .55); c.lineTo(-g * uzat * .5, g * .42); c.fill(); c.restore() }
  c.globalAlpha = 1;
  // askı
  c.strokeStyle = '#3a0718'; c.lineWidth = Math.max(2, r * .012); c.beginPath(); c.moveTo(X, W <= 640 ? K.ty - 6 : 0); c.lineTo(X, Y - r); c.stroke(); c.fillStyle = '#3a0718'; c.fillRect(X - r * .085, Y - r * 1.055, r * .17, r * .09);
  c.fillStyle = '#25030f'; c.beginPath(); c.arc(X, Y, r * 1.004, 0, 7); c.fill();
  const isikli = [];
  for (const a of AYNA) { const o = don(a.o); if (o[2] < -.02) continue;
    const n = don(a.n), d = Math.max(0, nok(n, L1)), p1 = Math.max(0, nok(n, H1)) ** 60, p2 = Math.max(0, nok(n, H2)) ** 34, kenar = .55 + .45 * o[2], ev = a.e.filter(e => uyar(e) && (!e.son || e.son >= BUGUN));
    let C;
    if (ev.length) { C = RENK[tur === 'hepsi' ? ev[0].tur[0] : tur]; isikli.push([o, C]) }
    else { const m = a.kara ? [150 + 92 * d, 92 + 118 * d, 104 + 110 * d] : [52 + 66 * d, 8 + 16 * d, 26 + 30 * d], ek = a.kara ? 90 * p1 + 40 * p2 : 170 * p1 + 90 * p2; C = `rgb(${m.map(k => Math.min(255, (k + ek) * kenar) | 0)})` }
    c.fillStyle = C; c.beginPath(); a.k.forEach((v, i) => { const q = don(v); c[i ? 'lineTo' : 'moveTo'](X + q[0] * r, Y - q[1] * r) }); c.fill() }
  // etkinlik parıltıları
  for (const [o, C] of isikli) { const px = X + o[0] * r, py = Y - o[1] * r, g = r * (.05 + .075 * Math.max(0, o[2])), gu = Math.max(.25, o[2]); c.fillStyle = C; c.globalAlpha = .26 * gu; c.beginPath(); c.arc(px, py, g, 0, 7); c.fill(); c.globalAlpha = .95 * gu; for (const [k, renk] of [[1.15, C], [.6, '#fff']]) { c.fillStyle = renk; c.beginPath(); for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, u = (i % 2 ? g * .2 : g) * k; c.lineTo(px + Math.cos(an) * u, py + Math.sin(an) * u) } c.fill() } }
  c.globalAlpha = 1;
  return don;
}
function fener(don, t) { // kürenin önündeki etkinliğin adı
  const on = canli().filter(uyar).map(e => [e, don(e.a.o)]).filter(([, o]) => o[2] > .35);
  const su = on.find(([e]) => e === fe);
  if (!su || su[1][2] < .72 && t - feZaman > 2600) { const y = on.sort((a, b) => (b[1][2] - Math.abs(b[1][1]) * .2) - (a[1][2] - Math.abs(a[1][1]) * .2))[0]; const ilk = y && canli().filter(x => uyar(x) && x.sehir[0] === y[0].sehir[0]).sort((a, b) => sonraki(a) < sonraki(b) ? -1 : 1)[0]; if (y && ilk !== fe || !y) { fe = ilk || null; feZaman = t; $('fener').hidden = !fe; if (fe) { $('fener').innerHTML = `<b>${esc(sec(fe.sehir))}, ${kisaZaman(fe)}</b>${esc(fe.ad)}`; $('fener').dataset.ac = fe.id } } }
  if (!fe) return; const o = don(fe.a.o), b = $('fener'), px = K.x + o[0] * K.r - K.tx, py = K.y - o[1] * K.r - K.ty, w = b.offsetWidth, sol = Math.max(8, Math.min(K.tw - w - 8, px - w / 2));
  b.style.transform = `translate(${sol.toFixed(1)}px,${(py - b.offsetHeight - 18).toFixed(1)}px)`; b.style.setProperty('--ok', Math.max(8, Math.min(w - 22, px - sol - 7)).toFixed(1) + 'px');
}
function hedef(e) { fe = null; amac = { y: -e.lon * R, e: Math.max(-.6, Math.min(.9, e.lat * R * .8)) } }
let once = 0;
function kare(t) { requestAnimationFrame(kare); if (!gorunur) return; const dt = Math.min(.05, (t - once) / 1000); if (dt < .015) return; once = t;
  if (amac && !tut) { let d = (amac.y - yaw) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const k = az.matches ? 1 : 1 - Math.exp(-dt * 4); yaw += d * k; egim += (amac.e - egim) * k; if (Math.abs(d) < .01) { amac = null; bekle = t + 5000 } }
  else if (!tut) { yaw += hiz * dt; hiz *= Math.exp(-dt * 2); if (!az.matches && t > bekle && !$('d').open) { yaw += .11 * dt; egim += (24 * R - egim) * dt * .3 } }
  fener(ciz(), t) }
let bekle = 0;
$('top').addEventListener('pointerdown', e => { if (e.target.closest('.fener')) return; tut = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp }; amac = null; hiz = 0; $('top').setPointerCapture(e.pointerId) });
$('top').addEventListener('pointermove', e => { if (!tut) return; const dx = (e.clientX - tut.x) / K.r, dt = Math.max(8, e.timeStamp - tut.t); yaw += dx; egim = Math.max(-1.1, Math.min(1.1, egim + (e.clientY - tut.y) / K.r)); hiz = dx / dt * 1000; tut.x = e.clientX; tut.y = e.clientY; tut.t = e.timeStamp });
const birak = e => { if (!tut) return; const tik = Math.hypot(e.clientX - tut.x0, e.clientY - tut.y0) < 7; tut = null; bekle = performance.now() + 2500; if (!tik || e.type === 'pointercancel') return; hiz = 0;
  const k = $('salon').getBoundingClientRect(), mx = e.clientX - k.left, my = e.clientY - k.top, don = ciz(), y = canli().filter(uyar).map(x => { const o = don(x.a.o); return [x, o[2] > 0 ? Math.hypot(K.x + o[0] * K.r - mx, K.y - o[1] * K.r - my) : 1e9] }).sort((a, b) => a[1] - b[1])[0];
  if (!y || y[1] > 34) return; const ay = canli().filter(x => uyar(x) && x.sehir[0] === y[0].sehir[0]);
  if (ay.length > 1) { $('ara').value = sec(y[0].sehir); $('ulke').value = ''; liste(); $('takvim').scrollIntoView() } else ac(y[0].id) };
$('top').addEventListener('pointerup', birak); $('top').addEventListener('pointercancel', birak);
const ro = new ResizeObserver(olc); ro.observe($('salon')); ro.observe($('top'));
const io = new IntersectionObserver(x => gorunur = x[0].isIntersecting); io.observe($('salon'));

/* ---------- Bağlantılar ---------- */
function hepsi() {
  document.documentElement.lang = D; document.querySelectorAll('[data-t]').forEach(e => e.textContent = (D === 'tr' ? TR : EN)[e.dataset.t]);
  document.querySelectorAll('[data-dil]').forEach(b => b.ariaPressed = b.dataset.dil === D);
  const u = $('ulke').value, k = [...new Set(canli().map(e => e.ulke))].map(x => [x, ulkeAd(x)]).sort((a, b) => a[1].localeCompare(b[1], D));
  $('ulke').innerHTML = `<option value="">${s().butun}</option>` + k.map(([x, a]) => `<option value="${x}">${esc(a)}</option>`).join(''); $('ulke').value = u;
  document.querySelectorAll('.tursec').forEach(x => { const v = x.value; x.innerHTML = TURLER.map(t => `<option value="${t}">${s()[t]}</option>`).join(''); if (v) x.value = v });
  $('ara').placeholder = s().arayer; $('kontrol').textContent = s().kontrol(uzun(window.DANS_KONTROL)); $('kapat').ariaLabel = s().kapat; $('g-tarih').max = BUGUN; $('ad').value = kayit.ad; fe = null;
  turlar(); siradaki(); liste(); pasaport();
}
document.addEventListener('click', e => { const h = e.target.closest('button,a'); if (!h) { if (e.target === $('d')) $('d').close(); return } const v = h.dataset;
  if (v.ac) ac(v.ac);
  else if (v.tur) { tur = v.tur; fe = null; turlar(); siradaki(); liste(); const i = canli().filter(uyar).sort((a, b) => sonraki(a) < sonraki(b) ? -1 : 1)[0]; if (tur !== 'hepsi' && i) hedef(i); $('turler').querySelector(`[data-tur=${tur}]`).focus() }
  else if (v.git) { const i = kayit.plan.indexOf(v.git); i < 0 ? kayit.plan.push(v.git) : kayit.plan.splice(i, 1); sakla(); document.querySelectorAll(`[data-git="${v.git}"]`).forEach(b => { b.ariaPressed = i < 0; b.textContent = i < 0 ? s().gidiyor : s().git }); if ($('benim').ariaPressed === 'true') liste(); pasaport() }
  else if (v.damga) { const x = E.find(y => y.id === v.damga); kayit.damga.push({ ad: x.ad, sehir: sec(x.sehir), tur: x.tur[0], tarih: x.bas || BUGUN }); if (x.hafta == null) kayit.plan = kayit.plan.filter(y => y !== x.id); sakla(); liste(); pasaport() }
  else if (v.sil) { kayit.damga.splice(+v.sil, 1); sakla(); pasaport() }
  else if (v.dil) { D = v.dil; yaz('dans-dil', D); hepsi() }
  else if (h.id === 'kapat') $('d').close();
  else if (h.id === 'benim') { h.ariaPressed = h.ariaPressed !== 'true'; liste() } });
$('ara').addEventListener('input', liste); $('ulke').addEventListener('change', liste);
$('ad').addEventListener('input', () => { kayit.ad = $('ad').value; sakla() });
$('fg').addEventListener('submit', e => { e.preventDefault(); kayit.damga.push({ ad: $('g-ad').value.trim(), sehir: $('g-sehir').value.trim(), tur: $('g-tur').value, tarih: $('g-tarih').value }); sakla(); $('fg').reset(); pasaport(); $('damgalar').scrollIntoView({ block: 'center' }) });
$('fe').addEventListener('submit', e => { e.preventDefault(); const y = i => $('e-' + i).value.trim(), a = [['fad', y('ad')], ['ftur', s()[y('tur')]], ['fbas', uzun(y('bas'))], ['fson', y('son') ? uzun(y('son')) : ''], ['fsehirulke', y('sehir')], ['fmekan', y('mekan')], ['flink', y('link')]].filter(x => x[1]).map(([k, v]) => `${(D === 'tr' ? TR : EN)[k]}: ${v}`).join('\n');
  $('adres').textContent = POSTA; $('metin').textContent = a; $('posta').href = `mailto:${POSTA}?subject=${encodeURIComponent('antikyol: ' + y('ad'))}&body=${encodeURIComponent(a)}`; $('hazir').hidden = false; $('hazir').scrollIntoView({ block: 'nearest' }) });
$('kopya').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('metin').textContent); $('kopya').textContent = s().kopyalandi } catch { getSelection().selectAllChildren($('metin')) } });
addEventListener('hashchange', () => ac(location.hash.slice(1)));
hepsi(); olc(); requestAnimationFrame(kare); if (location.hash) ac(location.hash.slice(1));
}
