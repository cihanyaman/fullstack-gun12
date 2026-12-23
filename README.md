# Express.js Notlar API (Full-Stack Gün 12–13)

Bu proje, Node.js ve **Express.js** kullanılarak geliştirilmiş bir Full-Stack not yönetim uygulamasıdır. Backend tarafında `GET`, `POST`, `PUT` ve `DELETE` endpoint'leri ile tam **CRUD** (Create, Read, Update, Delete) RESTful API mantığı kurulmuş, veriler Node.js'in yerleşik **`fs`** modülü ile **`notlar.json`** dosyasında kalıcı olarak saklanmış ve modern arayüz doğrudan sunucu üzerinden servis edilmiştir.

## Özellikler

- **Not Listeleme (`GET /api/notlar`):** Mevcut tüm notları JSON formatında döndürür.
- **Yeni Not Ekleme (`POST /api/notlar`):** Gönderilen notu doğrular (boş metin kontrolü yapar), listeye ekler ve dosyaya kaydeder.
- **Not Güncelleme (`PUT /api/notlar/:id`):** Belirtilen ID'ye sahip notun metnini günceller, boş metin için `400` veya not bulunamazsa `404` durum kodu döndürür.
- **Not Silme (`DELETE /api/notlar/:id`):** Belirtilen ID'ye sahip notu listeden siler, bulunamazsa `404` durum kodu döndürür.
- **Veri Kalıcılığı (`fs` & `notlar.json`):** Sunucu yeniden başlatılsa bile notlar kaybolmaz. Uygulama ilk çalıştırıldığında `notlar.json` dosyası yoksa otomatik oluşturulur ve `.gitignore` ile sürüm kontrolünden hariç tutulur.
- **Canlı Not Arama ve Filtreleme:** Frontend tarafında `input` olayıyla anlık, büyük/küçük harf duyarsız arama ve eşleşme olmadığında gösterilen boş durum mesajı.
- **Karanlık Mod (Dark Mode):** CSS değişkenleri (`:root` / `body.dark`) ile oluşturulan tema geçişi. Seçilen tema **`localStorage`** üzerinde saklanır ve sayfa yenilendiğinde korunur.
- **Modern Arayüz:** Tek sayfalık (`index.html`) kart yapısı, odaklanabilir input alanları, hover efektleri ve işlem bazlı renk kodlu butonlar (**Ekle**, **Düzenle**, **Sil**).
- **Statik Dosya Sunumu & CORS:** `express.static` ile frontend arayüzü doğrudan sunucu üzerinden yayınlanır ve CORS desteği aktif durumdadır.

## Kullanılan Teknolojiler

- **Backend:** Node.js, Express.js, `fs` (File System), `path`, CORS
- **Frontend:** HTML5, CSS3 (CSS Variables), Vanilla JavaScript (`fetch`, `async/await`, `localStorage`)
- **Araçlar:** Git, GitHub, VS Code

## Kurulum ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için:

1. Depoyu klonlayın:
   ```bash
   git clone [https://github.com/cihanyaman/fullstack-gun12.git](https://github.com/cihanyaman/fullstack-gun12.git)
   cd fullstack-staj-gun12
   ```
