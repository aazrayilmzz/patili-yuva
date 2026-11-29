# Patili Yuva

**Canlı site:** https://aazrayilmzz.github.io/patili-yuva/
**GitHub deposu:** https://github.com/aazrayilmzz/patili-yuva

Azra Yılmaz · 231401023 · CEN303 Web Mobil Programlama Final Projesi

## Sitenin amacı

Patili Yuva, sahiplendirilmeyi bekleyen kedi, köpek, kuş ve tavşanları tanıtan bir hayvan sahiplendirme sitesidir. Ziyaretçi dostları tür, yaş ve şehre göre arayıp filtreleyebilir, beğendiklerini favorilerine ekleyebilir ve tek bir formla sahiplenme başvurusu yapabilir. Site hiçbir çerçeve veya kütüphane kullanılmadan, yalnızca HTML, CSS ve JavaScript ile yazıldı.

Sitedeki hayvanlar ve başvurular örnektir. Gerçek bir başvuru alınmaz.

## Sayfalar

| Sayfa | Dosya | Ne var? |
|---|---|---|
| Ana sayfa | `index.html` | Kapak bölümü, "Nasıl sahiplenirim?" adımları ve sık sorulan sorular |
| Sahiplen | `hayvanlar.html` | JSON'dan gelen hayvan kartları, isim/cins araması, tür, yaş ve şehir filtreleri, favoriler ve favori sayacı |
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
├── js/hayvanlar.js       Kartlar, arama, filtreler, favoriler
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
| En az 3 sayfa ve ortak menü | 4 sayfa: `index.html`, `hayvanlar.html`, `hayvan.html`, `basvuru.html`. Menü: `index.html` 20. satır, diğer üç sayfada 21. satır |
| Anlamsal etiketler | Dört sayfada `header`, `nav`, `main`, `footer`. `section`: `index.html`, `hayvanlar.html`, `basvuru.html`. `article`: `index.html` 50. satır, `hayvan.html` 37. satır ve kartlar (`js/hayvanlar.js` 40. satır). `aside`: `basvuru.html` 128. satır |
| meta viewport | Dört sayfada da 5. satır |
| Doğrulama nitelikli form | `basvuru.html` 38. satır. `required` + `minlength`: 45. satır, `type="email"`: 52. satır, `pattern`: 60. satır |
| Görsellerde alt metni | `index.html` 42. satır. Kart ve detay fotoğraflarının alt metni JSON'daki `alt` alanından geliyor (`js/hayvanlar.js` 51. satır, `js/hayvan.js` 29. satır) |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek harici stil dosyası | `css/style.css`, dört sayfada da 9. satırda bağlı |
| Flexbox | `css/style.css` 118. satır (üst menü `.site-baslik`) |
| CSS Grid | `css/style.css` 255. satır (`.hero`), 517. satır (`.kart-listesi`), 855. satır (`.detay`) |
| En az iki kırılma noktası | Telefon temel stil. 640px tablet: 202, 367, 637, 899. satırlar. 1024px masaüstü: 383, 651, 824. satırlar |
| Mobilde açılıp kapanan menü | `css/style.css` 159 ve 164. satırlar (`.ana-menu.acik`), `js/main.js` 4–11. satırlar |
| CSS değişkenleri (`:root`) | `css/style.css` 6. satır. Karanlık mod aynı değişkenleri 33. satırda değiştiriyor |
| Geçiş ve animasyon | `transition`: 66. satır. `@keyframes`: 169 (menü açılışı), 504 (yükleniyor), 631 (favori kalbi), 794 (başarı mesajı) |
| `:hover` ve `:focus` | `:hover`: 154. satır, `input:focus`: 451. satır, `:focus-visible`: 87. satır |

### JavaScript: DOM ve olaylar

| Gereksinim | Nerede |
|---|---|
| Harici .js, satır içi olay yok | `js/` klasöründeki 4 dosya. HTML'de hiç `onclick` yok |
| En az 3 farklı olay | `click`: `js/main.js` 4. satır, `submit`: `js/basvuru.js` 107. satır, `input`: `js/hayvanlar.js` 206. satır, `change`: `js/hayvanlar.js` 207. satır |
| JSON'dan createElement ile öğe oluşturma | `js/hayvanlar.js` 39–116. satırlar (`kartOlustur`), `js/hayvan.js` 24–75. satırlar (`detayiGoster`), `js/basvuru.js` 27. satır (form seçenekleri) |
| Arama veya filtreleme | `js/hayvanlar.js` 185–204. satırlar (`filtrele`) |
| classList ile görünüm değiştirme | Menü: `js/main.js` 5. satır, karanlık mod: `js/main.js` 18. satır |

### JavaScript: veri

| Gereksinim | Nerede |
|---|---|
| fetch ve async/await | `js/hayvanlar.js` 14–37, `js/hayvan.js` 77–117, `js/basvuru.js` 16–44. satırlar |
| Yükleniyor ve hata durumu | Sahiplen: `js/hayvanlar.js` 15–16 ve 31–35. satırlar. Detay: `js/hayvan.js` 86–87 ve 111–115. satırlar, dost bulunamazsa 104–108. satırlar (görünümü `css/style.css` 496 ve 509. satırlar) |
| localStorage | Favoriler: `js/hayvanlar.js` 11 ve 162. satırlar. Tema: `js/main.js` 15 ve 27. satırlar. Form taslağı: `js/basvuru.js` 73, 77 ve 116. satırlar |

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
| GitHub ve commit'ler | Her adım ayrı commit olarak gönderildi (arama ve filtreler, karanlık mod, favoriler, form kontrolü, fotoğraflar, favori sayacı, form taslağı, detay sayfası…) |
| Klasör yapısı ve adlandırma | `css/`, `js/`, `img/`, `data/`. Değişken ve fonksiyon adları Türkçe ve açıklayıcı (`hayvanlariGetir`, `kartOlustur`, `formuKontrolEt`…) |

## Kullanılan API ve veri

Dış bir API kullanılmadı. Hayvanların bilgileri projedeki `data/hayvanlar.json` dosyasında duruyor (ödevdeki `data.json` dosyasının karşılığı). `js/hayvanlar.js`, `js/hayvan.js` ve `js/basvuru.js` bu dosyayı `fetch` ve `async/await` ile okuyor. Dosyaya yeni bir hayvan eklendiğinde kartı, detay sayfası, filtrelerdeki yeri ve formdaki seçeneği kod değişmeden kendiliğinden geliyor.

Her kayıtta şu alanlar var: `id`, `ad`, `tur`, `cins`, `yas` (0 = yavru), `cinsiyet`, `sehir`, `asili`, `etiketler`, `aciklama`, `foto`, `alt`.

## Ek özellikler

- **Dost detay sayfası:** Kartın adına ya da fotoğrafına tıklayınca `hayvan.html?id=…` açılıyor. id adresten `URLSearchParams` ile okunuyor (`js/hayvan.js` 4–7. satırlar), hayvan `find` ile bulunuyor (97. satır). Yanlış ya da eksik id için ayrı mesaj var.
- **Sadece favorilerim** butonu yalnızca kalbe basılan dostları gösteriyor (`js/hayvanlar.js` 211. satır).
- **Favori sayacı:** "Sadece favorilerim" butonunda kaç favori olduğu görünüyor, kalbe bastıkça güncelleniyor (`sayaciGuncelle`, `js/hayvanlar.js` 170–173. satırlar).
- **Form taslağı:** Yarıda bırakılan form localStorage'a kaydediliyor, sayfaya dönünce geri geliyor, başvuru başarılı olunca siliniyor (`js/basvuru.js` 64–86 ve 116. satırlar).
- Karttaki **Sahiplen** butonu `basvuru.html?id=…` adresine gidiyor. Formda o hayvan seçili açılıyor (`URLSearchParams`, `js/basvuru.js` 33. satır).
- Karanlık mod tercihi, favoriler ve form taslağı sayfa yenilense de hatırlanıyor.
- Arama Türkçe karakterlere duyarlı: "ı/i" doğru eşleşiyor (`toLocaleLowerCase("tr")`, `js/hayvanlar.js` 186. satır).
- Formda hatalı alana otomatik kaydırılıyor, kullanıcı yazmaya başlayınca hata mesajı kalkıyor (`js/basvuru.js` 130. satır).
- Erişilebilirlik:
  - menü ve favori butonlarında `aria-expanded` ve `aria-pressed`
  - sonuç sayısı için `aria-live`
  - hata mesajları `aria-describedby` ve `aria-invalid` ile alana bağlı
  - klavye odağı görünür (`:focus-visible`)
  - hareket azaltma tercihine uyuluyor (`prefers-reduced-motion`, `css/style.css` 102. satır)
- Sık sorulan sorular JavaScript'siz `details` / `summary` ile açılıp kapanıyor.

## Ekran görüntüleri

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Ana sayfa | <img src="ekran-goruntuleri/masaustu-ana-sayfa.jpg" width="460" alt="Ana sayfa masaüstü görünümü"> | <img src="ekran-goruntuleri/telefon-ana-sayfa.jpg" width="170" alt="Ana sayfa telefon görünümü"> |
| Sahiplen | <img src="ekran-goruntuleri/masaustu-sahiplen.jpg" width="460" alt="Sahiplen sayfası masaüstü görünümü"> | <img src="ekran-goruntuleri/telefon-sahiplen.jpg" width="170" alt="Sahiplen sayfası telefon görünümü"> |
| Dost detayı | <img src="ekran-goruntuleri/masaustu-detay.jpg" width="460" alt="Fida'nın detay sayfası masaüstü görünümü"> | <img src="ekran-goruntuleri/telefon-detay.jpg" width="170" alt="Detay sayfasının telefon görünümü"> |
| Başvuru | <img src="ekran-goruntuleri/masaustu-basvuru.jpg" width="460" alt="Başvuru sayfası masaüstü görünümü"> | <img src="ekran-goruntuleri/telefon-basvuru.jpg" width="170" alt="Başvuru sayfası telefon görünümü"> |

| Durum | Görüntü |
|---|---|
| Mobil menü açık | <img src="ekran-goruntuleri/telefon-menu-acik.jpg" width="170" alt="Telefonda açılmış menü"> |
| Formda hata mesajları | <img src="ekran-goruntuleri/telefon-form-hatalari.jpg" width="170" alt="Boş gönderilen formda alanların altındaki hata mesajları"> |
| Karanlık mod ve kedi filtresi | <img src="ekran-goruntuleri/masaustu-karanlik-mod-kedi-filtresi.jpg" width="460" alt="Karanlık modda yalnızca kedilerin listelendiği Sahiplen sayfası"> |
| Başarılı başvuru | <img src="ekran-goruntuleri/masaustu-basvuru-basarili.jpg" width="460" alt="Başvuru gönderildikten sonra görünen teşekkür mesajı"> |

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
- Proje klasörünü VS Code'da kurdum, kodları adım adım dosyalarıma ekledim ve her adımı Live Server'da test ettim.
- GitHub deposunu GitHub Desktop ile oluşturdum, commit'leri attım, siteyi GitHub Pages'te yayına aldım.
- Testte fark ettiğim sorunları bildirip düzelttirdim. Örneğin aramadaki Türkçe "ı/i" sorununu, kartta yüzü kesilen fotoğrafı ve detay sayfasında kayan fotoğrafları.
- Pexels fotoğraflarını indirdim, kendi kedim Fida'yı siteye ekledim.
- Favori sayacını kendim yazdım: `sayaciGuncelle` fonksiyonu (`js/hayvanlar.js` 170–173. satırlar) ve çağrıldığı üç yer (98, 214 ve 219. satırlar).
- Form taslağını kendim yazdım: `taslagiKaydet` ve `taslagiYukle` fonksiyonları (`js/basvuru.js` 64–86. satırlar) ve 116, 137, 141. satırlardaki çağrılar.
- Favori sayacı ve form taslağında Claude yalnızca mantığı ve ipuçlarını anlattı, yazdığım kodu kontrol etti.
- Hayvan detay sayfasını kendim yazdım: `hayvan.html`, `js/hayvan.js`, kartlardaki linkler (`js/hayvanlar.js` 43–67. satırlar) ve CSS'i (`css/style.css` 530–539 ve 836–904. satırlar).

**Claude'un yaptıkları**

- Proje planını ve tasarımı (renkler, yazı tipleri, sayfa düzeni) önerdi.
- Yukarıda kendi yazdığımı belirttiğim kısımlar dışındaki HTML, CSS ve JavaScript kodlarını ve sitedeki metinleri adım adım yazdı, her parçanın ne işe yaradığını açıkladı. Kodu anlamak için hazırladığı açıklama notlarıyla çalıştım.
- Fotoğrafları önerdi.
- Ödev gereksinimlerinin kontrolünü yaptı.
