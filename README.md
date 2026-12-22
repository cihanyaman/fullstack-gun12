# Express.js Notlar API (Full-Stack Gün 12)

Bu proje, Node.js ve **Express.js** kullanılarak geliştirilmiş temel bir Full-Stack not yönetim uygulamasıdır. Backend tarafında `GET`, `POST` ve `DELETE` endpoint'leri ile RESTful API mantığı kurulmuş, frontend (`index.html`) doğrudan sunucu üzerinden servis edilerek uçtan uca bağlanmıştır.

## Özellikler

- **Not Listeleme (`GET /api/notlar`):** Mevcut tüm notları JSON formatında döndürür.
- **Yeni Not Ekleme (`POST /api/notlar`):** Gönderilen notu doğrular (boş metin kontrolü yapar) ve listeye ekler.
- **Not Güncelleme (`PUT /api/notlar/:id`):** Belirtilen ID'ye sahip notun metnini günceller, boş metin için `400` veya not bulunamazsa `404` durum kodu döndürür.
- **Not Silme (`DELETE /api/notlar/:id`):** Belirtilen ID'ye sahip notu listeden siler, bulunamazsa `404` durum kodu döndürür.
- **Statik Dosya Sunumu:** `express.static` ile frontend arayüzü doğrudan sunucu üzerinden yayınlanır.
- **CORS Desteği:** Farklı kaynaklardan gelen isteklere izin verecek şekilde yapılandırılmıştır.

## Kullanılan Teknolojiler

- **Backend:** Node.js, Express.js, CORS
- **Frontend:** HTML5, Vanilla JavaScript (`fetch`, `async/await`)
- **Araçlar:** Git, GitHub, VS Code

## Kurulum ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için:

1. Depoyu klonlayın:
   ```bash
   git clone [https://github.com/cihanyaman/fullstack-gun12.git](https://github.com/cihanyaman/fullstack-gun12.git)
   cd fullstack-staj-gun12
   ```
