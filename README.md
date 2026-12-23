# Patili Yuva

**Canlı site:** https://aazrayilmzz.github.io/patili-yuva/
**GitHub deposu:** https://github.com/aazrayilmzz/patili-yuva

Azra Yılmaz · 231401023 · CEN303 Web Mobil Programlama Final Projesi

## Sitenin amacı

Patili Yuva, sahiplendirilmeyi bekleyen kedi, köpek, kuş ve tavşanları tanıtan bir hayvan sahiplendirme sitesidir. Ziyaretçi dostları tür, yaş ve şehre göre arayıp filtreleyebilir, isme ya da yaşa göre sıralayabilir, beğendiklerini favorilerine ekleyebilir ve tek bir formla sahiplenme başvurusu yapabilir. Site hiçbir çerçeve veya kütüphane kullanılmadan, yalnızca HTML, CSS ve JavaScript ile yazıldı.

Sitedeki hayvanlar ve başvurular örnektir. Gerçek bir başvuru alınmaz.

## Sayfalar

| Sayfa | Dosya | Ne var? |
|---|---|---|
| Ana sayfa | `index.html` | Kapak bölümü, "Nasıl sahiplenirim?" adımları ve sık sorulan sorular |
| Sahiplen | `hayvanlar.html` | JSON'dan gelen hayvan kartları, isim/cins araması, tür, yaş ve şehir filtreleri, sıralama, favoriler ve favori sayacı |
| Dost detayı | `hayvan.html` | Bir karta tıklanınca açılan sayfa: o dostun büyük fotoğrafı, bütün bilgileri ve başvuru butonu (ör. `hayvan.html?id=13`) |
| Başvuru | `basvuru.html` | JavaScript ile doğrulanan sahiplenme formu, otomatik kaydedilen form taslağı ve başvurudan sonraki adımlar |

Dört sayfada da aynı üst menü, karanlık mod butonu ve alt bilgi var.

## Klasör yapısı

```
patili-yuva/
├── index.html            Ana sayfa
├── hayvanlar.html        Sahiplen sayfası
├── basvuru.html          Başvuru formu
├── hayvan.html           Dost detay sayfası
├── css/style.css         Sitenin tek stil dosyası
├── js/main.js            Mobil menü ve karanlık mod (4 sayfada)
├── js/hayvanlar.js       Kartlar, arama, filtreler, sıralama, favoriler
├── js/basvuru.js         Form doğrulama ve form taslağı
├── js/hayvan.js          Detay sayfası: id okuma, hayvanı bulma
├── data/hayvanlar.json   13 hayvanın bilgileri
├── img/                  Hayvan fotoğrafları
└── ekran-goruntuleri/    README'deki ekran görüntüleri
```

## Gereksinimlerin karşılandığı yerler

### HTML

| Gereksinim | Nerede |
|---|---|
| En az 3 sayfa ve ortak menü | 4 sayfa: `index.html`, `hayvanlar.html`, `hayvan.html`, `basvuru.html`. Menü: `index.html` 20. satır, `hayvan.html` ve `basvuru.html` 21. satır, `hayvanlar.html` 22. satır |
| Anlamsal etiketler | Dört sayfada `header`, `nav`, `main`, `footer`. `section`: `index.html`, `hayvanlar.html`, `basvuru.html`. `article`: `index.html` 50. satır, `hayvan.html` 37. satır ve kartlar (`js/hayvanlar.js` 42. satır). `aside`: `basvuru.html` 128. satır |
| meta viewport | `index.html`, `hayvan.html` ve `basvuru.html` 5. satır, `hayvanlar.html` 6. satır |
| Doğrulama nitelikli form | `basvuru.html` 38. satır. `required` + `minlength`: 45. satır, `type="email"`: 52. satır, `pattern`: 60. satır |
| Görsellerde alt metni | `index.html` 42. satır. Kart ve detay fotoğraflarının alt metni JSON'daki `alt` alanından geliyor (`js/hayvanlar.js` 53. satır, `js/hayvan.js` 29. satır) |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek harici stil dosyası | `css/style.css`. `index.html`, `hayvan.html` ve `basvuru.html` 9. satırda, `hayvanlar.html` 10. satırda bağlı |
| Flexbox | `css/style.css` 117. satır (üst menü `.site-baslik`) |
| CSS Grid | `css/style.css` 253. satır (`.hero`), 405. satır (`.filtreler`), 513. satır (`.kart-listesi`), 851. satır (`.detay`) |
| En az iki kırılma noktası | Telefon temel stil. 640px tablet: 200, 364, 633, 895. satırlar. 1024px masaüstü: 379, 647, 820. satırlar |
| Mobilde açılıp kapanan menü | `css/style.css` 157 ve 162. satırlar (`.ana-menu.acik`), `js/main.js` 4–11. satırlar |
| CSS değişkenleri (`:root`) | `css/style.css` 6. satır. Karanlık mod aynı değişkenleri 33. satırda değiştiriyor |
| Geçiş ve animasyon | `transition`: 65. satır. `@keyframes`: 167 (menü açılışı), 500 (yükleniyor), 627 (favori kalbi), 790 (başarı mesajı) |
| `:hover` ve `:focus` | `:hover`: 152. satır, `input:focus`: 447. satır, `:focus-visible`: 86. satır |

### JavaScript: DOM ve olaylar

| Gereksinim | Nerede |
|---|---|
| Harici .js, satır içi olay yok | `js/` klasöründeki 4 dosya. HTML'de hiç `onclick` yok |
| En az 3 farklı olay | `click`: `js/main.js` 4. satır, `submit`: `js/basvuru.js` 107. satır, `input`: `js/hayvanlar.js` 224. satır, `change`: `js/hayvanlar.js` 225. satır |
| JSON'dan createElement ile öğe oluşturma | `js/hayvanlar.js` 41–118. satırlar (`kartOlustur`), `js/hayvan.js` 24–75. satırlar (`detayiGoster`), `js/basvuru.js` 27. satır (form seçenekleri) |
| Arama veya filtreleme | `js/hayvanlar.js` 187–222. satırlar (`filtrele`, sıralama da burada) |
| classList ile görünüm değiştirme | Menü: `js/main.js` 5. satır, karanlık mod: `js/main.js` 18. satır |

### JavaScript: veri

| Gereksinim | Nerede |
|---|---|
| fetch ve async/await | `js/hayvanlar.js` 16–39, `js/hayvan.js` 77–117, `js/basvuru.js` 16–44. satırlar |
| Yükleniyor ve hata durumu | Sahiplen: `js/hayvanlar.js` 17–18 ve 33–37. satırlar. Detay: `js/hayvan.js` 86–87 ve 111–115. satırlar, dost bulunamazsa 104–108. satırlar (görünümü `css/style.css` 492 ve 505. satırlar) |
| localStorage | Favoriler: `js/hayvanlar.js` 13 ve 164. satırlar. Tema: `js/main.js` 15 ve 27. satırlar. Form taslağı: `js/basvuru.js` 73, 77 ve 116. satırlar |

### JavaScript: form

| Gereksinim | Nerede |
|---|---|
| preventDefault ile doğrulama | `js/basvuru.js` 108. satır, kontroller 88–105. satırlar |
| Hata mesajı alanın yanında | `js/basvuru.js` 46–57. satırlar (`hataYaz`). Her alanın altında bir hata kutusu var (`basvuru.html` 47–119. satırlar) |
| Başarılı gönderimde geri bildirim | `js/basvuru.js` 123–127. satırlar |

### Güvenli kodlama ve kod yönetimi

| Gereksinim | Nerede |
|---|---|
| Ekrana yazarken textContent | Bütün JS dosyalarında `textContent` kullanıldı. Projede hiç `innerHTML` yok |
| API anahtarı | Dış API kullanılmadı, anahtar yok |
| GitHub ve commit'ler | Her adım ayrı commit olarak gönderildi (arama ve filtreler, karanlık mod, favoriler, form kontrolü, fotoğraflar, favori sayacı, form taslağı, detay sayfası, sıralama…) |
| Klasör yapısı ve adlandırma | `css/`, `js/`, `img/`, `data/`. Değişken ve fonksiyon adları Türkçe ve açıklayıcı (`hayvanlariGetir`, `kartOlustur`, `formuKontrolEt`…) |

## Kullanılan API ve veri

Dış bir API kullanılmadı. Hayvanların bilgileri projedeki `data/hayvanlar.json` dosyasında duruyor (ödevdeki `data.json` dosyasının karşılığı). `js/hayvanlar.js`, `js/hayvan.js` ve `js/basvuru.js` bu dosyayı `fetch` ve `async/await` ile okuyor. Dosyaya yeni bir hayvan eklendiğinde kartı, detay sayfası ve formdaki seçeneği kod değişmeden kendiliğinden geliyor. Arama, filtreler ve sıralama da yeni kaydı hemen hesaba katıyor.

Her kayıtta şu alanlar var: `id`, `ad`, `tur`, `cins`, `yas` (0 = yavru), `cinsiyet`, `sehir`, `asili`, `etiketler`, `aciklama`, `foto`, `alt`. Dosyadaki bir kayıt (açıklama kısaltıldı):

```json
{
  "id": 13,
  "ad": "Fida",
  "tur": "kedi",
  "cins": "British Shorthair",
  "yas": 3,
  "cinsiyet": "dişi",
  "sehir": "Rize",
  "asili": true,
  "etiketler": ["sakin", "meraklı"],
  "aciklama": "Yeni bir yere girince önce oturup her şeyi uzun uzun izliyor…",
  "foto": "img/fida.jpg",
  "alt": "Pembe tasmalı, sarı gözlü gri British Shorthair kedi Fida"
}
```

Tür ve şehir filtrelerinin seçenekleri `hayvanlar.html` içinde yazılı (47–75. satırlar). Bu yüzden yeni kayıtta `tur` şu değerlerden biri olmalı: `kedi`, `köpek`, `kuş`, `tavşan`. `sehir` de şunlardan biri olmalı: `Rize`, `Trabzon`, `İstanbul`, `Ankara`, `İzmir`. Başka bir şehirdeki dost listede ve aramada görünür ama şehir filtresinde seçilemez. Bunun için `hayvanlar.html`'deki şehir kutusuna bir `<option>` eklemek yeterli.

## Ek özellikler

- **Dost detay sayfası:** Kartın adına ya da fotoğrafına tıklayınca `hayvan.html?id=…` açılıyor. id adresten `URLSearchParams` ile okunuyor (`js/hayvan.js` 4–7. satırlar), hayvan `find` ile bulunuyor (97. satır). Yanlış ya da eksik id için ayrı mesaj var.
- **Sıralama:** Sahiplen sayfasında dostlar isme göre (A–Z), önce en genç ya da önce en yaşlı olacak şekilde sıralanabiliyor (`js/hayvanlar.js` 205–219. satırlar). İsim sıralamasında `localeCompare(..., "tr")` kullanıldığı için Ç, Ş, İ, ı gibi harfler Türk alfabesindeki yerine geliyor. Sıralama arama ve filtrelerle birlikte çalışıyor. `filter` yeni bir dizi döndürdüğü için "Önerilen" seçilince liste JSON'daki sırasına dönüyor.
- **Sadece favorilerim** butonu yalnızca kalbe basılan dostları gösteriyor (`js/hayvanlar.js` 230. satır).
- **Favori sayacı:** "Sadece favorilerim" butonunda kaç favori olduğu görünüyor, kalbe bastıkça güncelleniyor (`sayaciGuncelle`, `js/hayvanlar.js` 172–175. satırlar).
- **Form taslağı:** Yarıda bırakılan form localStorage'a kaydediliyor, sayfaya dönünce geri geliyor, başvuru başarılı olunca siliniyor (`js/basvuru.js` 64–86 ve 116. satırlar).
- Karttaki **Sahiplen** butonu `basvuru.html?id=…` adresine gidiyor. Formda o hayvan seçili açılıyor (`URLSearchParams`, `js/basvuru.js` 33. satır).
- Karanlık mod tercihi, favoriler ve form taslağı sayfa yenilense de hatırlanıyor.
- Arama Türkçe karakterlere duyarlı: "ı/i" doğru eşleşiyor (`toLocaleLowerCase("tr")`, `js/hayvanlar.js` 188. satır).
- Formda hatalı alana otomatik kaydırılıyor, kullanıcı yazmaya başlayınca hata mesajı kalkıyor (`js/basvuru.js` 130. satır).
- Erişilebilirlik:
  - menü ve favori butonlarında `aria-expanded` ve `aria-pressed`
  - sonuç sayısı için `aria-live`
  - hata mesajları `aria-describedby` ve `aria-invalid` ile alana bağlı
  - klavye odağı görünür (`:focus-visible`)
  - hareket azaltma tercihine uyuluyor (`prefers-reduced-motion`, `css/style.css` 101. satır)
- Sık sorulan sorular JavaScript'siz `details` / `summary` ile açılıp kapanıyor.

## Ekran görüntüleri

Ekran görüntülerini ben aldım. Telefon görüntüleri kendi telefonumda canlı siteden alındı.

### Masaüstü

| | |
|---|---|
| **Ana sayfa**<br><img src="ekran-goruntuleri/masaustu-ana-sayfa.png" width="420" alt="Ana sayfanın kapak bölümü"> | **Ana sayfa: adımlar ve sık sorulan sorular**<br><img src="ekran-goruntuleri/masaustu-ana-sayfa-sss.png" width="420" alt="Nasıl sahiplenirim adımları ve sık sorulan sorular"> |
| **Sahiplen: filtreler, sıralama ve "Sadece favorilerim"**<br><img src="ekran-goruntuleri/masaustu-sahiplen.png" width="420" alt="Sahiplen sayfasında favori filtresi açık, üç dost listeleniyor"> | **Karanlık mod: kedi ve yaş filtresi**<br><img src="ekran-goruntuleri/masaustu-karanlik-mod-kedi-filtresi.png" width="420" alt="Karanlık modda kedi ve genç filtresiyle listelenen dostlar"> |
| **Karanlık modda kartlar ve favoriler**<br><img src="ekran-goruntuleri/masaustu-karanlik-mod-favoriler.png" width="420" alt="Karanlık modda favoriye eklenmiş kartlar"> | **Dost detayı (karanlık mod)**<br><img src="ekran-goruntuleri/masaustu-detay-karanlik-mod.png" width="420" alt="Fida'nın detay sayfası karanlık modda"> |
| **Başvuru formu**<br><img src="ekran-goruntuleri/masaustu-basvuru.png" width="420" alt="Boş başvuru formu"> | **Formun devamı: yaşam koşulları ve onay**<br><img src="ekran-goruntuleri/masaustu-basvuru-detay.png" width="420" alt="Başvuru formunun alt kısmı"> |
| **Hatalı alanın altında hata mesajı**<br><img src="ekran-goruntuleri/masaustu-basvuru-basarisiz.png" width="420" alt="Telefon alanı hatalı girildiğinde çıkan hata mesajı"> | **Başarılı başvuru**<br><img src="ekran-goruntuleri/masaustu-basarili-basvuru.png" width="420" alt="Başvuru gönderildikten sonra görünen teşekkür mesajı"> |

### Telefon

| Ana sayfa (karanlık mod) | Mobil menü açık | Filtreler ve sıralama | Hayvan kartları |
|---|---|---|---|
| <img src="ekran-goruntuleri/telefon-ana-sayfa-karanlik-mod.jpeg" width="180" alt="Telefonda karanlık modda ana sayfa"> | <img src="ekran-goruntuleri/telefon-menu-acik.jpeg" width="180" alt="Telefonda açılmış menü"> | <img src="ekran-goruntuleri/telefon-filtreler.jpeg" width="180" alt="Telefonda arama, filtreler ve sıralama kutusu"> | <img src="ekran-goruntuleri/telefon-sahiplen.jpeg" width="180" alt="Telefonda hayvan kartları"> |

| Dost detayı | Başvuru formu | Formda hata mesajı | Başarılı başvuru |
|---|---|---|---|
| <img src="ekran-goruntuleri/telefon-detay.jpeg" width="180" alt="Telefonda Karamel'in detay sayfası"> | <img src="ekran-goruntuleri/telefon-basvuru.jpeg" width="180" alt="Telefonda başvuru formu"> | <img src="ekran-goruntuleri/telefon-basvuru-basarisiz.jpeg" width="180" alt="Telefonda hatalı telefon numarası için hata mesajı"> | <img src="ekran-goruntuleri/telefon-basarili-basvuru.jpeg" width="180" alt="Telefonda karanlık modda başarılı başvuru mesajı"> |

## Görseller ve kaynaklar

- Kapakta ve Fida'nın kartında benim kedim Fida'nın fotoğrafı var.
- Diğer 12 hayvan fotoğrafı [Pexels](https://www.pexels.com)'tan alındı. Pexels Lisansı ile ücretsiz kullanılabiliyor: https://www.pexels.com/license/
- Fotoğraflar sitenin hızlı açılması için küçültülüp kırpıldı.
- Yazı tipleri Google Fonts'tan: Baloo 2 (başlıklar) ve Atkinson Hyperlegible Next (metin).

## Yerelde çalıştırma

`fetch` ile yerel JSON okunduğu için `index.html` dosyaya çift tıklanarak açılırsa hayvan listesi yüklenmez. Klasörü VS Code'da açıp **Live Server** eklentisiyle ("Go Live") çalıştırmak gerekiyor: http://127.0.0.1:5500/index.html

## Yapay zekâ kullanımı beyanı

Bu projede yapay zekâ aracı olarak **Claude** (Anthropic) kullandım. Ödev kurallarına uygun olarak nerede ve nasıl kullandığımı aşağıda yazıyorum.

**Benim yaptıklarım**

- Konuyu ve site adını seçtim, sitenin hangi sayfalardan oluşacağına karar verdim.
- Proje klasörünü VS Code'da kurdum. İlk aşamada Claude'un hazırlayıp açıkladığı kodları okuyarak kendi dosyalarıma adım adım kendim yazıp ekledim ve her adımı Live Server'da test ettim.
- GitHub deposunu GitHub Desktop ile oluşturdum, commit'leri attım, siteyi GitHub Pages'te yayına aldım.
- Pexels fotoğraflarını indirdim, kendi kedim Fida'yı siteye ekledim.
- Testte fark ettiğim sorunları düzelttim ya da düzelttirdim (ör. detay sayfasında kayan fotoğrafları `aspect-ratio: 1 / 1` ile düzeltmek; ilk testlerde fark edilen Türkçe "ı/i" ve fotoğraf kırpma sorunlarını gidermek).
- Konuyu öğrendikten sonraki ek özellikleri kendim yazdım: favori sayacı (`sayaciGuncelle`), form taslağı (`taslagiKaydet`, `taslagiYukle`), hayvan detay sayfası ve sıralama entegrasyonu. Bu kısımlarda Claude önce mantığı ve ipuçlarını anlattı, yazdığım kodu kontrol etti.
- Bütün ekran görüntülerini kendim aldım, sitenin telefonda çalıştığını kendi telefonumda test ettim.

**Claude'un yaptıkları**

- Proje planını ve tasarımı (renkler, yazı tipleri, sayfa düzeni) önerdi.
- Projenin ilk aşamasındaki temel HTML, CSS ve JavaScript kodları ile sitedeki metinleri hazırlayıp her parçanın ne işe yaradığını açıklayarak anlattı; bu kodları dosyalarıma kendim yazarak ekledim. Kodu anlamak için çalışma PDF'i hazırladı.
- Fotoğraf sitesi önerdi, fotoğrafları siteye uygun boyuta küçültüp kırptı.
- Sonradan benim yazdığım detay sayfasında yanlışlıkla `hayvanlar.html`'e yazdığım içeriği `hayvan.html`'e taşıdı ve iki küçük düzeltme yaptı (gereksiz `stopPropagation` satırını kaldırdı, 768px kırılma noktasını 640px yaptı). Kayan detay fotoğraflarının sebebini buldu.
- Sıralama için `hayvanlar.html`'deki "Sırala" kutusunun HTML'ini (78–86. satırlar) verdi; filtrelerin geniş ekranda iki satıra geçmesini (`css/style.css` 649 ve 653. satırlar) ve sayfa açılırken `filtrele()` çağrılmasını (`js/hayvanlar.js` 31. satır) önerdi.
- Ödev gereksinimlerinin kontrolünü yaptı, bu README'yi hazırlamama yardım etti.