const API_URL = "/api/notlar";
const notForm = document.getElementById("notForm");
const notInput = document.getElementById("notInput");
const aramaInput = document.getElementById("aramaInput");
const notListesi = document.getElementById("notListesi");
const hataP = document.getElementById("hata");
const themeToggle = document.getElementById("themeToggle");

// Tema Ayarı (localStorage ile hatırla)
function temaUygula(karanlikMi) {
  document.body.classList.toggle("dark", karanlikMi);
  themeToggle.textContent = karanlikMi ? "☀️ Aydınlık Mod" : "🌙 Karanlık Mod";
}

const kayitliTema = localStorage.getItem("tema");
temaUygula(kayitliTema === "dark");

themeToggle.addEventListener("click", () => {
  const karanlikMi = !document.body.classList.contains("dark");
  temaUygula(karanlikMi);
  localStorage.setItem("tema", karanlikMi ? "dark" : "light");
});

// SQLite UTC tarihini Türkiye saatine göre okunaklı formata çevir
function tarihFormatla(tarihStr) {
  if (!tarihStr) return "";
  const tarih = new Date(tarihStr.replace(" ", "T") + "Z");
  if (isNaN(tarih)) return tarihStr;
  return tarih.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Listeyi doğrudan ekrana basar (filtreleme backend'de SQL LIKE ile yapılır)
function notlariEkranaBas(notlar, aranan = "") {
  if (notlar.length === 0) {
    notListesi.innerHTML = `<li class="bos-durum">${
      aranan ? "Aramayla eşleşen not bulunamadı." : "Henüz hiç not eklenmemiş."
    }</li>`;
    return;
  }

  notListesi.innerHTML = notlar
    .map(
      (not) => `
        <li class="${not.is_pinned ? "pinned" : ""}">
          <div class="not-icerik">
            <span class="not-metin">${not.is_pinned ? "📌 " : ""}${not.metin}</span>
            ${
              not.created_at
                ? `<span class="not-tarih">🕒 ${tarihFormatla(not.created_at)}${
                    not.updated_at
                      ? ` • ✏️ ${tarihFormatla(not.updated_at)}`
                      : ""
                  }</span>`
                : ""
            }
          </div>
          <div class="butonlar">
            <button class="btn-pin" onclick="notSabitle(${not.id})" title="${
              not.is_pinned ? "Sabitlemeyi kaldır" : "Sabitle"
            }">${not.is_pinned ? "📍" : "📌"}</button>
            <button class="btn-duzenle" onclick="notDuzenle(${not.id}, '${not.metin.replace(/'/g, "\\'")}')">Düzenle</button>
            <button class="btn-sil" onclick="notSil(${not.id})">Sil</button>
          </div>
        </li>
      `,
    )
    .join("");
}

// 1. Notları Backend'den çek (varsa ?q= parametresi ile)
async function notlariGetir() {
  try {
    hataP.textContent = "";
    const aranan = aramaInput.value.trim();
    const url = aranan ? `${API_URL}?q=${encodeURIComponent(aranan)}` : API_URL;

    const cevap = await fetch(url);
    if (!cevap.ok) {
      throw new Error("Notlar alınamadı!");
    }

    const notlar = await cevap.json();
    notlariEkranaBas(notlar, aranan);
  } catch (hata) {
    hataP.textContent = hata.message;
  }
}

// Bir fonksiyonu, çağrılar arasında belirli bir süre geçtikten sonra çalıştırır
function debounce(fn, beklemeMs = 300) {
  let zamanlayici;
  return (...args) => {
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(() => fn(...args), beklemeMs);
  };
}

// Arama kutusuna yazmayı bıraktıktan 300ms sonra backend'e sor
aramaInput.addEventListener("input", debounce(notlariGetir, 300));

// 2. Form gönderilince Backend'e yeni not ekle (POST)
notForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hataP.textContent = "";

  const metin = notInput.value.trim();
  if (!metin) return;

  try {
    const cevap = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ metin }),
    });

    if (!cevap.ok) {
      const hataVeri = await cevap.json();
      throw new Error(hataVeri.hata || "Not eklenemedi!");
    }

    notInput.value = "";
    notlariGetir();
  } catch (hata) {
    hataP.textContent = hata.message;
  }
});

// 3. Notu ID'sine göre Backend'den sil (DELETE)
async function notSil(id) {
  hataP.textContent = "";

  try {
    const cevap = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!cevap.ok) {
      const hataVeri = await cevap.json();
      throw new Error(hataVeri.hata || "Not silinemedi!");
    }

    notlariGetir();
  } catch (hata) {
    hataP.textContent = hata.message;
  }
}

// 4. Notu ID'sine göre Backend'de güncelle (PUT)
async function notDuzenle(id, eskiMetin) {
  hataP.textContent = "";

  const yeniMetin = prompt("Notu düzenle:", eskiMetin);
  if (yeniMetin === null || yeniMetin.trim() === "") return;

  try {
    const cevap = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ metin: yeniMetin.trim() }),
    });

    if (!cevap.ok) {
      const hataVeri = await cevap.json();
      throw new Error(hataVeri.hata || "Not güncellenemedi!");
    }

    notlariGetir();
  } catch (hata) {
    hataP.textContent = hata.message;
  }
}

// 5. Notu sabitle veya sabitlemeyi kaldır (PATCH)
async function notSabitle(id) {
  hataP.textContent = "";

  try {
    const cevap = await fetch(`${API_URL}/${id}/pin`, {
      method: "PATCH",
    });

    if (!cevap.ok) {
      const hataVeri = await cevap.json();
      throw new Error(hataVeri.hata || "Sabitleme işlemi başarısız!");
    }

    notlariGetir();
  } catch (hata) {
    hataP.textContent = hata.message;
  }
}

// Sayfa ilk açıldığında notları getir
notlariGetir();
