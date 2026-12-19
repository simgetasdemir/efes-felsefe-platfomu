# Antikyol (antikyol.com): Efes — felsefe platformu (bağımsız site)

Antik Efes’i canlandıran felsefe platformu: Celsus’ta oku, Büyük Tiyatro’da bir filozofla tartış, Artemis’te düşün.
Bu paket, Claude dışında kendi alan adında, herkese açık yayınlamak içindir.

## Paketin içi

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa: Dünya Felsefe Rotası küresi (`node scripts/dunya-sayfa.mjs` üretir, elle düzenleme). |
| `turkey.html` | Türkiye Felsefe Haritası (`/turkey`). |
| `efes.html` | Efes uygulaması (`/efes` adresinde): ekranlar, metinler, görseller. |
| `harita-veri.js`, `felsefe-veri.js` | Harita çizgileri ve Düşünce sekmesi içerikleri. |
| `vercel.json` | Kısa adresler (`/efes`), eski `/turkiye/` adresinin ana sayfaya yönlendirilmesi, önbellek ayarları. |
| `robots.txt`, `og-harita.jpg`, `harita.webmanifest` | Arama motorları, harita paylaşım görseli, haritayı telefona ekleme. |
| `api/katip.js` | Kâtip’i Anthropic API’ye bağlayan küçük sunucu fonksiyonu. API anahtarı yalnızca burada, sunucuda durur. |
| `package.json` | Proje bilgisi. Ek paket kurulumu gerekmez. |
| `og.jpg`, `og-kare.png` | Paylaşım önizleme görseli ve telefon ana ekranı ikonu. |
| `manifest.webmanifest`, `ikon-192.png`, `ikon-512.png` | Siteyi telefona uygulama gibi eklemek için. |
| `sw.js` | İnternetsiz çalışma: site bir kez açılınca telefona kaydedilir. |

## Gezi rehberi (ören yeri için)

- **Gezi** sekmesi, Efes'i gezen ziyaretçi içindir. Kişi hangi kapıdan girdiğini seçer, altı duraklık rota ona göre sıralanır. Artemis Tapınağı ve Matematik Köyü "ayrı bir günde" bölümündedir.
- Her durakta dört adım var: **Bak**, **Dinle** (telefonun kendi yapay sesiyle, internetsiz de çalışır), **Düşün** (tek soru, isteğe bağlı not) ve **Mühür al**.
- Mühürler **Efes Pasaportu**'nda toplanır, pasaport paylaşılabilir bir görsel karta dönüşür.
- Gezi ekranları Türkçe ve İngilizcedir; sitenin geri kalanı şimdilik Türkçedir.
- Durak metinleri `efes.html` içindeki `DURAKLAR` listesindedir. Yayından önce sahada yürünüp bir uzmana okutulmalıdır.
- `sw.js` içindeki `KAYIT` adını (ör. `efes-v2`) her büyük güncellemede değiştir; böylece eski kopyalar temizlenir.

## Saha rehberleri (/field)

- Efes'teki Gezi'nin aynısı Hierapolis-Pamukkale, Troya ve Bergama için de var: `/field/hierapolis-pamukkale`, `/field/troy`, `/field/pergamon`, dizin `/field/`.
- Metinler (TR + EN) `saha-veri.js` içinde. Değiştirince `node scripts/saha-sayfa.mjs`, ardından `node scripts/sayfalar.mjs`, `python3 scripts/rehber-sayfalari.py` ve `python3 scripts/sitemap.py` çalıştır. Sayfaları elle düzenleme.
- Yeni bir yer eklemek için `saha-veri.js`'e bir giriş, `scripts/rehber-sayfalari.py` içindeki `SAHA` listesine bir satır ve `sw.js` `TEMEL` listesine sayfanın adresini ekle.
- Etkileşim `saha.js`, görünüm `saha.css`. İlk mühür, yeri Felsefe Pasaportu'na (`fh-muhur`) da işler.
- Durak metinleri yayından önce sahada yürünüp bir uzmana okutulmalıdır.

## Nasıl çalışıyor?

- **Kâtip:** Tarayıcı, sorularını `/api/katip` adresine gönderir. Sunucu fonksiyonu bunları senin API anahtarınla Anthropic’e iletir ve cevabı geri döndürür.
- **İlerleme ve defter:** Her kullanıcının kendi tarayıcısında (localStorage) saklanır. Giriş gerekmez. Kullanıcı başka bir cihaza geçerse ilerlemesi oraya taşınmaz. Bu, ilk pilot için yeterlidir. Hesap ve ortak tartışma (Odeion, Agora) için sonraki adım Supabase eklemektir.

## Yayınlama (yaklaşık 20 dakika)

### 1. Anthropic API anahtarı al
1. https://console.anthropic.com adresinde hesap aç.
2. **Billing** bölümünden ödeme yöntemi ekle ve küçük bir bakiye yükle. Kullanım kadar ödersin.
3. **Settings → Limits** bölümünden aylık harcama sınırı koy. Pilot için düşük bir sınır yeterli, sürpriz faturayı bu önler.
4. **API Keys** bölümünden yeni bir anahtar oluştur ve kopyala. Bu anahtarı kimseyle paylaşma, koda yazma.

### 2. Siteyi Vercel’de yayınla
1. https://vercel.com adresinde ücretsiz hesap aç (GitHub hesabıyla girmek en kolayı).
2. Bu klasörü bir GitHub deposuna yükle (GitHub’da **New repository → uploading an existing file**; tüm dosyaları sürükle bırak).
3. Vercel’de **Add New → Project** de, depoyu seç.
4. **Environment Variables** bölümüne ekle:
   - `ANTHROPIC_API_KEY` = 1. adımda kopyaladığın anahtar
5. **Deploy**’a bas. Bir dakika içinde `https://proje-adin.vercel.app` gibi bir adres alırsın.

### 3. Dene
- Siteyi aç, Liman’dan geç, Büyük Tiyatro’da bir argüman sun.
- Hakem notu geliyorsa her şey çalışıyor.
- Gelmiyorsa Vercel’de projeyi aç → **Logs** bölümüne bak. “ANTHROPIC_API_KEY ayarlanmamış” ya da “Anthropic API hatası” satırları sorunu gösterir.

### 4. (İsteğe bağlı) Kendi alan adın
Vercel’de **Settings → Domains** bölümünden kendi alan adını (ör. `efes.org.tr`) bağlayabilirsin.

### 5. Paylaşım önizlemesini tamamla
Site WhatsApp, X ya da Instagram’da paylaşılınca `og.jpg` görseli çıkar. Bazı uygulamalar görselin tam adresini ister. Adresin belli olunca `turkey.html` içinde `<meta property="og:image" content="og.jpg">` satırını `https://senin-adresin/og.jpg` olarak değiştir.

## Ayarlar (Vercel ortam değişkenleri)

| Değişken | Varsayılan | Açıklama |
|---|---|---|
| `ANTHROPIC_API_KEY` | — | Zorunlu. |
| `KATIP_MODEL` | `claude-sonnet-5-5` | Kâtip’in kullandığı model. Maliyeti düşürmek için `claude-haiku-5-5` yapılabilir. |
| `KATIP_MAX_TOKENS` | `900` | Bir cevabın en fazla uzunluğu. |
| `KATIP_IP_LIMIT` | `40` | Bir IP adresinin 10 dakikada gönderebileceği en fazla istek. Kötüye kullanımı sınırlar. |

## Maliyet hakkında

Her Kâtip cevabı birkaç kuruşluk API kullanımıdır. Bir münazara turu, bir okuma sorusu ya da bir tutanak birer istektir.
Gerçek maliyeti ilk günlerde Anthropic Console’daki **Usage** ekranından izle ve harcama sınırını buna göre ayarla.

## Bilmen gerekenler

- Görseller yapay zekâyla üretildi; bazı mimari ayrıntılar gerçek kalıntılardan farklıdır.
- Okuma odalarındaki bağlam ve yorum bölümleri Stanford Encyclopedia of Philosophy maddelerine dayanır ve kaynaklar uygulamada gösterilir. Tarih ve arkeoloji hikâyeleri ise ayrıca bir uzmanca kontrol edilmemiştir.
- Kâtip bir yapay zekâdır ve hata yapabilir. Herkese açık yayında, uygunsuz bir cevabı bildirmek için bir iletişim adresi eklemen iyi olur.
- Kişisel veri toplanmaz; ilerleme yalnızca kullanıcının tarayıcısında durur. Kâtip’e yazılanlar cevap üretmek için Anthropic’e gönderilir. Bunu bir gizlilik notunda belirtmelisin (Play Store için de gerekecek).

## Türkiye Felsefe Haritası (ana sayfa `/`)

- `turkey.html` (`/turkey`): Göbeklitepe'den Mevlânâ'ya yirmi iki mekânlık harita (Ege'deki 10 felsefe durağına ek olarak İstanbul, Kapadokya, Antalya, Şanlıurfa, Gaziantep, Bodrum, İznik, Mardin, Troya, Nemrut Dağı, Likya ve Priene-Didim). Varsayılan dil İngilizce. Her mekânda filozof, söz kartı (indirilebilir PNG), yürüyüş rotası, pasaport mührü, çevre otelleri ve kaynaklar var. TR + EN.
- Mekân metinleri aynı dosyadaki `YERLER` listesindedir. Kaynak dosyası: proje klasöründeki `efes/turkiye-felsefe-mekanlari.md`. Sitedeki tüm sözler kaynakta doğrulandı; `dogrulandi:false` yapılan bir söz sayfada "kontrol ediliyor" diye etiketlenir. Birincil metin bağlantıları `birincil` alanındadır.
- `DERIN`: her mekânın sesli anlatımı (Dinle, cihazın yapay sesiyle) ve düşünme sorusu (Düşün). Notlar yalnızca kullanıcının tarayıcısında saklanır.
- `felsefe-veri.js`: her mekânın Düşünce sekmesi (temel fikirler, hayat çizgisi, bilmediklerimiz, mirası). Stanford Encyclopedia of Philosophy maddelerinin kendi sözlerimizle özetidir; her fikir ilgili SEP bölümüne bağlanır. SEP maddesi olmayan Diogenes için IEP, Mevlânâ için SEP'in İslam mistisizmi maddesi ve Britannica kullanıldı. Yeni mekânlarda SEP (Bizans felsefesi, Arapçaya Yunan kaynakları), IEP, MacTutor, Britannica, UNESCO ve birincil metinler kullanıldı. Tartışmalı iddialar (ör. Harran'ın "ilk üniversite" olduğu) "Bilmediklerimiz" bölümünde kaynaklarla birlikte açıkça belirtilir.
- Haritadaki ırmaklar ve göller (`IRMAKLAR`, `GOLLER`) elle yerleştirilmiş üsluplu çizimlerdir; atlas doğruluğunda değildir. Kalabalık bölgelerde harita etiketleri `HARITA_AD` (kısa ad), `ETIKET_KONUM` ve telefon için `ETIKET_DAR` ile ayarlanır.
- `SANAT`: her mekânın görülecek eserleri (tiyatro, heykel, mozaik, müze); panelin "Gezi ve sanat" sekmesinde görünür.
- `ROTALAR`: çok günlük hazır rotalar. Her gün bir durak ve o gece kalınacak kasaba (`YER_ARAMA` anahtarı ya da doğrudan bir kasaba adı, ör. `'Side'`) yazılır; gece kartı o kasabanın otel bağlantısını açar. Sürüş süreleri yaklaşıktır.
- `BAGLAR`: filozoflar arası hoca-öğrenci (düz çizgi) ve etki (kesikli çizgi) ilişkileri. Yeni bir bağ eklemek için listeye bir satır yeterli.
- Harita çizgisi Natural Earth (kamu malı) verisinden `scripts/harita-ciz.mjs` ile bir kez üretildi (`harita-veri.js`). Tüm amblem ve mühür çizimleri bu site için özgün SVG'dir.

### Gelir ve ortaklıklar (tek ayar yeri: `ortaklik.js`)

Haritadaki ve rehber sayfalarındaki tüm otel ve tur düğmeleri `ortaklik.js` dosyasından beslenir. Bir kimlik boşsa bağlantı yine çalışır, yalnızca komisyon gelmez. İlk kimlik eklendiğinde sayfalar ortaklık açıklamasını kendiliğinden gösterir.

| Program | Nereden başvurulur | `ortaklik.js` içinde nereye yazılır |
|---|---|---|
| Booking.com (Haziran 2025'ten beri Awin üzerinden) | awin.com → yayıncı kaydı → "Booking.com" programına katıl | `booking.awinaffid` (Awin yayıncı kimliği) ve `booking.awinmid` (Booking'in Awin kimliği) |
| Hotels.com (Expedia Group Travel Creator Program) | creator.expediagroup.com | `hotels.baglantilar['Kasaba']`: her kasaba için panelde "Links → Create link" ile üretilen bağlantı |
| GetYourGuide Partner Program | partner.getyourguide.com | `getyourguide.partner_id` |
| Viator Affiliate Program | partnerresources.viator.com | `viator.pid` ve `viator.mcid` |
| Sesli rehber bekleme listesi | Tally, Google Forms ya da Mailchimp'te ücretsiz bir form | `sesliRehber.kayit` (formun adresi) |

Bir sağlayıcıyı tamamen gizlemek için `goster: false` yap.

### Google Analytics 4 (tek ayar yeri: `analitik.js`)

Ölçüm kimliği (`G-…`) `analitik.js` içindeki `olcum` alanında. Tüm sayfalar bu dosyayı Vercel Web Analytics satırının ardından yükler; üreteçler (`scripts/*.mjs`, `scripts/rehber-sayfalari.py`) satırı kendiliğinden ekler. AEA, Birleşik Krallık ve İsviçre için Consent Mode varsayılanı "reddedildi"dir; onay AdSense'in Google onay penceresinden gelir.

### Reklamlar (Google AdSense, tek ayar yeri: `reklam.js`)

Reklamlar yalnızca mekân sayfalarında (`/places/...`) ve rehber yazılarında (`/guides/...`) yüklenir. Ana sayfa küresi, `/turkey`, ülke sayfaları, `/efes`, `/walk` ve `/passport` reklamsızdır; küre ve kaydırma/klavye gezintisi etkilenmez. `reklam.js` içinde `yayinci` boşken hiçbir şey yüklenmez.

1. adsense.google.com → hesap aç → site olarak `antikyol.com` ekle.
2. **Yayıncı kimliğini** (ca-pub-…) `reklam.js` içindeki `yayinci` alanına yaz.
3. Kök klasöre `ads.txt` dosyası ekle, içinde tek satır: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` (numara ca-pub- olmadan).
4. `node scripts/sayfalar.mjs` ve `python3 scripts/rehber-sayfalari.py` çalıştır (sayfalardaki `reklam.js?v=` sürümü yenilenir), sonra yayınla.
5. AdSense'te siteyi **incelemeye gönder**. Onay birkaç gün ile birkaç hafta sürebilir.
6. **Çerez onayı:** AdSense → **Gizlilik ve mesajlaşma** → **Avrupa düzenlemeleri** mesajını oluşturup yayınla. AEA, Birleşik Krallık ve İsviçre ziyaretçileri için Google'ın sertifikalı onay penceresidir; ayrıca kod gerekmez, `adsbygoogle.js` ile kendiliğinden gelir. Bu mesaj olmadan bu ülkelerde reklam gösterimi kısıtlanır.
7. İstersen **Otomatik reklamlar**ı panelden aç (yalnızca reklam kodunun olduğu sayfalarda çalışır), ya da bir "Makale içi" reklam birimi oluşturup `data-ad-slot` numarasını `yaziIci` alanına yaz; reklam yazının ortasına ve sonuna yakın, otel/tur kutularından uzağa konur.

Gizlilik ve çerez politikası `/privacy` (privacy.html) sayfasındadır; mekân ve rehber sayfalarının altından bağlanır. KVKK için veri sorumlusunun adı ve e-postası bu sayfada güncel olmalı.

### Öneri sayfası: `/shop` (biyografi bağlantısı)

`/shop` (shop.html; `/links` de buraya yönlenir), Instagram ve TikTok biyografisine konacak LTK tarzı öneri sayfası: koleksiyon çipleri, iki sütunlu kartlar (telefonda), her kartta ortaklık bağlantısı. Koleksiyonlar: **Turlar ve biletler** (GetYourGuide, Viator), **Felsefe kitapları** (kitapçılar), **Yol çantası** (Amazon). Koleksiyona doğrudan bağlantı verilebilir: `antikyol.com/shop#tours`, `#books`, `#gear`.

Öneri eklemek ya da çıkarmak için `shop.html` içindeki `KOLEKSIYONLAR` listesini düzenle. Kimlikler yine yalnızca `ortaklik.js` içinde. Kitap ve yol çantası kartlarının komisyon getirmesi için `kitap.amazonTr.tag` ve `kitap.amazon.tag` (Amazon Ortaklık kimlikleri) doldurulmalı; boşken bağlantılar çalışır ama komisyon gelmez.

### Rehber yazıları (`guides/`)

İngilizce, arama motoru için yazılmış sayfalar: `/guides/philosophy-trip-turkey`, `/guides/where-to-stay-in-ephesus`, `/guides/ephesus-to-pamukkale-itinerary`, `/guides/where-to-stay-in-pamukkale`, `/guides/where-to-stay-in-istanbul`, `/guides/where-to-stay-in-cappadocia`, `/guides/antalya-ancient-cities-perge-aspendos`, `/guides/lycian-way-xanthos-patara`. Metinler `scripts/rehber-sayfalari.py` içinde; değiştirdikten sonra `python3 scripts/rehber-sayfalari.py` çalıştır. Alan adı belli olunca betikteki `ALAN` değişkenini doldur.

Anahtar kelime hedefli yazılar (her birinde sık sorulan sorular ve FAQ yapısal verisi var): `best-ancient-ruins-in-turkey`, `things-to-do-in-ephesus`, `cappadocia-3-day-itinerary`, `how-to-visit-gobekli-tepe`, `mount-nemrut-sunrise`, `visiting-troy-turkey`, `turkey-history-itinerary-10-days`, `ancient-greek-philosophers-from-turkey`.

### Mekân sayfaları ve pasaport

Her mekânın kendi İngilizce sayfası var: `/places/ephesus`, `/places/troy` … ve dizin `/places/`. Bu sayfalar ve `yer-veri.js`, `turkey.html` içindeki verilerden üretilir: `node scripts/sayfalar.mjs`. Haritada bir mekânı değiştirdikten sonra bu komutu yeniden çalıştır. Sayfa adresleri `turkey.html` içindeki `SLUG` tablosundan gelir.

`/passport` (passport.html): toplanan mühürler, düşünce okulu rozetleri ve tamamlanan rota rozetleri. Mühürler yalnızca tarayıcıda (`fh-muhur`) saklanır.

## Alan adını bağlama (Vercel)

**En kolay yol: alan adını Vercel'den almak.** Vercel'de proje → **Settings → Domains → Buy**. Alınan ad projeye kendiliğinden bağlanır, DNS ayarı gerekmez, HTTPS sertifikası otomatik gelir.

**Başka yerden (Cloudflare, Namecheap) aldıysan:**

1. Vercel'de proje → **Settings → Domains → Add**, alan adını yaz (ör. `antikyol.com`). `www.antikyol.com` için de ekle; birini diğerine yönlendirmeyi Vercel önerir.
2. Vercel o ekranda girilecek kayıtları gösterir. Genelde:
   - kök ad (`@`) için bir **A** kaydı, Vercel'in gösterdiği IP adresine,
   - `www` için bir **CNAME** kaydı, Vercel'in gösterdiği hedefe.
   Değerleri o ekrandan kopyala; Vercel bunları zaman zaman değiştirir.
3. Bu kayıtları alan adını aldığın yerin DNS ayarlarına gir. Cloudflare'de bu iki kaydın bulutunu (proxy) **kapalı (DNS only)** tut.
4. Birkaç dakika ile birkaç saat içinde Vercel'de ad yeşil "Valid Configuration" olur.

Sitenin adresi **https://antikyol.com** (kök ad asıl adres; `www` buna yönlendirilmeli). Tüm sayfalarda `canonical`, `og:url` ve tam adresli paylaşım görseli var; `robots.txt` site haritasını gösterir. Yeni sayfa ekleyince `python3 scripts/sitemap.py` ile `sitemap.xml`'i yenile. Adres `scripts/sayfalar.mjs`, `scripts/rehber-sayfalari.py` ve `scripts/sitemap.py` içindeki `ALAN` değerinden gelir.

Yayına alındıktan sonra Google Search Console'a `antikyol.com` alanını ekle, Vercel'e bir TXT kaydıyla doğrula ve `https://antikyol.com/sitemap.xml` adresini gönder.

## Etkinlikler ve haftanın seçkisi (`/events`)

- Etkinlikler `etkinlik-veri.js` içindeki `ETKINLIKLER` listesindedir. Tarih, mekân, fiyat gibi **olgular** buradan gelir.
- **Haftanın seçkisi** (`SECKILER`) senin kendi sesindir: hangi etkinlikleri seçtiğin, neden seçtiğin, hangisine gerçekten gittiğin.
  - `giris` ve her etkinliğin `yorum` alanına yalnızca kendi sözlerini yaz. Boş alan sitede hiç görünmez.
  - `gittim: true` yalnızca gerçekten gittiğin etkinlikte. `mutlaka: true` olan öne çıkar.
  - `taslak: true` iken seçki sitede gizlidir; `antikyol.com/events?taslak` adresinde nasıl görüneceğini ve hangi alanların boş olduğunu görürsün. Bitince `false` yap.
  - Seçki bölümünün altındaki düğmeler Instagram gönderisi (4:5), hikâye (9:16) ve YouTube kapağı (16:9) için PNG indirir. Görsellerdeki tarih/mekân/fiyat veriden, tırnak içindeki sözler senin yorumlarından gelir.
- Haftalık akış önerisi: pazartesi seçkiyi yayınla ve gönderiyi paylaş, perşembe hikâyede "mutlaka git"i hatırlat, hafta sonu gittiğin etkinlikten kısa video çek, ayda iki kez bunları bir YouTube bölümünde topla.
- YouTube bölüm şablonu (8-12 dk):
  1. Açılış (0:00-0:30): "Bu hafta [ilçe/il]'de [n] etkinlik seçtim, birine mutlaka gitmelisiniz."
  2. Her etkinlik için 1-2 dk: kendi çektiğin görüntü + tarih, mekân, fiyat ekranda yazıyla + senin yorumun.
  3. "Mutlaka git" bölümü: neden.
  4. Kapanış: biletler ve tüm liste antikyol.com/events, açıklamaya etkinlik bağlantıları.
