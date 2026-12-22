const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware'ler (Rotalardan ÖNCE tanımlanmalı)
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Geçici veritabanımız
let notlar = [
  { id: 1, metin: "Express.js kurulumu tamamlandı" },
  { id: 2, metin: "CORS mantığı öğrenildi" },
];

// 1. Tüm notları listele (GET /api/notlar)
app.get("/api/notlar", (req, res) => {
  res.json(notlar);
});

// 2. Yeni not ekle (POST /api/notlar)
app.post("/api/notlar", (req, res) => {
  const { metin } = req.body || {};

  if (!metin || metin.trim() === "") {
    return res.status(400).json({ hata: "Not metni boş olamaz!" });
  }

  const yeniNot = {
    id: Date.now(),
    metin: metin.trim(),
  };

  notlar.push(yeniNot);
  res.status(201).json(yeniNot);
});

// 3. Not sil (DELETE /api/notlar/:id)
app.delete("/api/notlar/:id", (req, res) => {
  const silinecekId = Number(req.params.id);
  const indeks = notlar.findIndex((not) => not.id === silinecekId);

  if (indeks === -1) {
    return res.status(404).json({ hata: "Silinecek not bulunamadı!" });
  }

  const silinenNot = notlar.splice(indeks, 1)[0];
  res.json({ mesaj: "Not silindi", silinenNot });
});

app.put("/api/notlar/:id", (req, res) => {
  const guncellenecekId = Number(req.params.id);
  const { metin } = req.body || {};

  if (!metin || metin.trim() === "") {
    return res.status(400).json({ hata: "Yeni not metni boş olamaz!" });
  }

  const indeks = notlar.findIndex((not) => not.id === guncellenecekId);

  // Eğer bu ID'ye sahip bir not yoksa (404 Not Found)
  if (indeks === -1) {
    return res.status(404).json({ hata: "Güncellenecek not bulunamadı!" });
  }

  notlar[indeks].metin = metin.trim();
  res.json(notlar[indeks]);
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`Express sunucusu çalışıyor: http://localhost:${PORT}`);
});
