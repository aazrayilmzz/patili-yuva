const durumMesaji = document.getElementById("durumMesaji");
const hayvanDetay = document.getElementById("hayvanDetay");

function idAl() {
  const adresBilgisi = new URLSearchParams(window.location.search);
  return adresBilgisi.get("id");
}

function turAdi(tur) {
  return tur.charAt(0).toLocaleUpperCase("tr") + tur.slice(1);
}

function yasYazisi(yas) {
  return yas === 0 ? "Yavru" : yas + " yaş";
}

function etiketOlustur(yazi, sinif) {
  const li = document.createElement("li");
  li.className = sinif;
  li.textContent = yazi;
  return li;
}

function detayiGoster(hayvan) {
  hayvanDetay.textContent = "";

  const foto = document.createElement("img");
  foto.src = hayvan.foto;
  foto.alt = hayvan.alt;
  foto.className = "detay-foto";

  const icerik = document.createElement("div");
  icerik.className = "detay-icerik";

  const ad = document.createElement("h1");
  ad.textContent = hayvan.ad;

  const bilgi = document.createElement("p");
  bilgi.className = "detay-bilgi";
  bilgi.textContent =
    turAdi(hayvan.tur) +
    " · " +
    hayvan.cins +
    " · " +
    yasYazisi(hayvan.yas) +
    " · " +
    hayvan.sehir;

  const etiketler = document.createElement("ul");
  etiketler.className = "etiketler";

  if (hayvan.asili) {
    etiketler.appendChild(etiketOlustur("Aşıları tam", "etiket etiket-asi"));
  }

  if (Array.isArray(hayvan.etiketler)) {
    hayvan.etiketler.forEach(function (etiket) {
      etiketler.appendChild(etiketOlustur(etiket, "etiket"));
    });
  }

  const aciklama = document.createElement("p");
  aciklama.className = "detay-aciklama";
  aciklama.textContent = hayvan.aciklama;

  const sahiplenLinki = document.createElement("a");
  sahiplenLinki.className = "buton";
  sahiplenLinki.href = "basvuru.html?id=" + hayvan.id;
  sahiplenLinki.textContent = "Sahiplenmek istiyorum";

  icerik.append(ad, bilgi, etiketler, aciklama, sahiplenLinki);
  hayvanDetay.append(foto, icerik);

  document.title = "Patili Yuva | " + hayvan.ad;
}

async function hayvaniGetir() {
  const id = idAl();

  if (!id) {
    durumMesaji.classList.add("hata");
    durumMesaji.textContent = "Görüntülenecek dost seçilmedi.";
    return;
  }

  durumMesaji.textContent = "Dost bilgileri yükleniyor…";
  durumMesaji.classList.add("yukleniyor");

  try {
    const cevap = await fetch("data/hayvanlar.json");

    if (!cevap.ok) {
      throw new Error("Sunucu cevabı: " + cevap.status);
    }

    const hayvanlar = await cevap.json();
    const hayvan = hayvanlar.find(function (kayit) {
      return String(kayit.id) === String(id);
    });

    durumMesaji.textContent = "";
    durumMesaji.classList.remove("yukleniyor");

    if (!hayvan) {
      durumMesaji.classList.add("hata");
      durumMesaji.textContent = "Aradığın dost bulunamadı.";
      return;
    }

    detayiGoster(hayvan);
  } catch (hata) {
    console.error(hata);
    durumMesaji.classList.remove("yukleniyor");
    durumMesaji.classList.add("hata");
    durumMesaji.textContent = "Dost bilgileri yüklenemedi. Sayfayı yenileyip tekrar dene.";
  }
}

hayvaniGetir();