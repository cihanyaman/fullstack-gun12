# Express.js Notlar API (Full-Stack Gün 12–13)

Bu proje, Node.js, **Express.js** ve yerleşik **SQLite (`node:sqlite`)** kullanılarak geliştirilmiş modüler bir Full-Stack not yönetim uygulamasıdır. Backend tarafında `db.js` ve `routes/notlar.js` ayrımıyla temiz bir mimari kurulmuş, tam **CRUD** (Create, Read, Update, Delete) RESTful API endpoint'leri, sunucu taraflı SQL `LIKE` araması (`?q=`), **404 / merkezi hata yönetimi middleware** ve tarih takip sütunları (`created_at`, `updated_at`) eklenmiştir.

## Proje Yapısı

````text
fullstack-staj-gun12/
├── routes/
│   └── notlar.js   # CRUD endpoint'leri (express.Router)
├── db.js           # SQLite (node:sqlite) bağlantısı, tablo oluşturma ve migration
├── server.js       # Express kurulumu, middleware'ler, 404/error handling ve sunucu başlatma
├── index.html      # HTML iskeleti
├── style.css       # Açık/Karanlık mod CSS değişkenleri ve kart tasarımı
├── app.js          # Fetch API, localStorage tema yönetimi ve DOM güncellemeleri
├── package.json    # Proje bağımlılıkları ve npm start script'i
├── .gitignore      # node_modules, notlar.json, notlar.db ve journal dosyaları
└── README.md

## Özellikler

-**Modüler Mimari: Backend katmanı veritabanı (db.js), yönlendirme (routes/notlar.js) ve sunucu (server.js) olarak; frontend katmanı ise index.html, style.css ve app.js olarak ayrılmıştır.
- **Not Listeleme ve Arama (`GET /api/notlar` & `GET /api/notlar?q=...`):** Tüm notları `ORDER BY id DESC` ile en yeniden eskiye listeler. Opsiyonel `q` query parametresi gönderildiğinde doğrudan SQLite üzerinde **`LIKE`** sorgusuyla filtreleme yapar.
- **Yeni Not Ekleme (`POST /api/notlar`):** Gönderilen notu doğrular (boş metin kontrolü yapar), veritabanına ekler ve otomatik artan (`AUTOINCREMENT`) ID ile `created_at` bilgisini döndürür.
- **Not Güncelleme (`PUT /api/notlar/:id`):** Belirtilen ID'ye sahip notun metnini günceller, **`updated_at`** zaman damgasını yeniler, boş metin için `400` veya not bulunamazsa `404` durum kodu döndürür.
- **Not Silme (`DELETE /api/notlar/:id`):** Belirtilen ID'ye sahip notu veritabanından siler, bulunamazsa `404` durum kodu döndürür.
-**404 ve Merkezi Hata Yönetimi (Error Middleware): Bilinmeyen /api/... istekleri için JSON formatında 404 yanıtı döner. Hatalı JSON gövdesi (SyntaxError) ve beklenmedik sunucu hataları 4 parametreli merkezi error middleware tarafından yakalanıp uygun HTTP durum koduyla (400 / 500) istemciye iletilir.
- **Tarih Takibi (`created_at` & `updated_at`):** Her not için SQLite `CURRENT_TIMESTAMP` ile oluşturulma tarihi (`created_at`) otomatik kaydedilir; not düzenlendiğinde güncellenme tarihi (`updated_at`) devreye girer. Frontend tarafında UTC zaman damgaları kullanıcının yerel saatine (`tr-TR`) dönüştürülerek kartlarda gösterilir.
- **SQLite Veritabanı (`node:sqlite` & `notlar.db`):** Dışarıdan native paket derlemeye ihtiyaç duymadan Node.js v22'nin yerleşik **`DatabaseSync`** modülü kullanılır. Uygulama ilk çalıştırıldığında `notlar.db` dosyası ve `notlar` tablosu yoksa otomatik oluşturulur; tablo boşsa örnek notlar eklenir.
- **SQL Injection Koruması:** Tüm SQL sorgularında **Prepared Statement (`?` yer tutucuları)** kullanılır.
- **Karanlık Mod (Dark Mode):** CSS değişkenleri (`:root` / `body.dark`) ile oluşturulan tema geçişi. Seçilen tema **`localStorage`** üzerinde saklanır ve sayfa yenilendiğinde korunur.
- **Modern Arayüz:** Tek sayfalık (`index.html`) kart yapısı, odaklanabilir input alanları, hover efektleri, boş durum mesajları ve işlem bazlı renk kodlu butonlar (**Ekle**, **Düzenle**, **Sil**).
- **Statik Dosya Sunumu & CORS:** `express.static` ile frontend arayüzü doğrudan sunucu üzerinden yayınlanır ve CORS desteği aktif durumdadır.
-**Not Sabitleme (PATCH /api/notlar/:id/pin): Önemli notların is_pinned durumunu (0 / 1) değiştirerek en üstte sabitler veya sabitlemeyi kaldırır. Sabitlenen notlar arayüzde görsel olarak vurgulanır.

## Kullanılan Teknolojiler

- **Backend:** Node.js (v22+), Express.js, `node:sqlite` (`DatabaseSync`), `path`, CORS
- **Frontend:** HTML5, CSS3 (CSS Variables), Vanilla JavaScript (`fetch`, `async/await`, `localStorage`, `encodeURIComponent`, `toLocaleString`)
- **Araçlar:** Git, GitHub, VS Code

## Kurulum ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için:

1. Depoyu klonlayın:
   ```bash
   git clone [https://github.com/cihanyaman/fullstack-gun12.git](https://github.com/cihanyaman/fullstack-gun12.git)
   cd fullstack-staj-gun12
````
