const express = require("express");
const cors = require("cors");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORT = 3000;

// Veritabanı bağlantısı (dosya yoksa otomatik oluşturur)
const db = new DatabaseSync(path.join(__dirname, "notlar.db"));

// Tablo yoksa oluştur (created_at dahil)
db.exec(`
  CREATE TABLE IF NOT EXISTS notlar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    metin TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT
  )
`);

// Mevcut tabloda created_at sütunu yoksa ekle (eski notlar.db için güvenli geçiş)
const sutunlar = db.prepare("PRAGMA table_info(notlar)").all();
const createdAtVarMi = sutunlar.some((s) => s.name === "created_at");
if (!createdAtVarMi) {
  db.exec(`ALTER TABLE notlar ADD COLUMN created_at TEXT`);
  db.exec(
    `UPDATE notlar SET created_at = CURRENT_TIMESTAMP WHERE created_at IS NULL`,
  );
}

const updatedAtVarMi = sutunlar.some((s) => s.name === "updated_at");
if (!updatedAtVarMi) {
  db.exec(`ALTER TABLE notlar ADD COLUMN updated_at TEXT`);
}

// Eğer tablo tamamen boşsa 2 örnek not ekle
const satirSayisi = db
  .prepare("SELECT COUNT(*) as sayi FROM notlar")
  .get().sayi;
if (satirSayisi === 0) {
  const ornekEkle = db.prepare("INSERT INTO notlar (metin) VALUES (?)");
  ornekEkle.run("SQLite veritabanı bağlantısı tamamlandı");
  ornekEkle.run("CRUD endpoint'leri gerçek veritabanına taşındı");
}

// Middleware'ler
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// 1. Tüm notları listele veya ara (GET /api/notlar?q=...)
app.get("/api/notlar", (req, res) => {
  const arama = (req.query.q || "").trim();

  if (!arama) {
    const notlar = db.prepare("SELECT * FROM notlar ORDER BY id DESC").all();
    return res.json(notlar);
  }

  const notlar = db
    .prepare("SELECT * FROM notlar WHERE metin LIKE ? ORDER BY id DESC")
    .all(`%${arama}%`);

  res.json(notlar);
});

// 2. Yeni not ekle (POST /api/notlar)
app.post("/api/notlar", (req, res) => {
  const { metin } = req.body || {};

  if (!metin || metin.trim() === "") {
    return res.status(400).json({ hata: "Not metni boş olamaz!" });
  }

  const temizMetin = metin.trim();
  const sonuc = db
    .prepare(
      "INSERT INTO notlar (metin, created_at) VALUES (?, CURRENT_TIMESTAMP)",
    )
    .run(temizMetin);

  // Eklenen notu created_at bilgisiyle birlikte geri döndür
  const yeniNot = db
    .prepare("SELECT * FROM notlar WHERE id = ?")
    .get(Number(sonuc.lastInsertRowid));

  res.status(201).json(yeniNot);
});

// 3. Not sil (DELETE /api/notlar/:id)
app.delete("/api/notlar/:id", (req, res) => {
  const silinecekId = Number(req.params.id);
  const silinenNot = db
    .prepare("SELECT * FROM notlar WHERE id = ?")
    .get(silinecekId);

  if (!silinenNot) {
    return res.status(404).json({ hata: "Silinecek not bulunamadı!" });
  }

  db.prepare("DELETE FROM notlar WHERE id = ?").run(silinecekId);
  res.json({ mesaj: "Not silindi", silinenNot });
});

// 4. Not güncelle (PUT /api/notlar/:id)
app.put("/api/notlar/:id", (req, res) => {
  const guncellenecekId = Number(req.params.id);
  const { metin } = req.body || {};

  if (!metin || metin.trim() === "") {
    return res.status(400).json({ hata: "Yeni not metni boş olamaz!" });
  }

  const temizMetin = metin.trim();
  const sonuc = db
    .prepare(
      "UPDATE notlar SET metin = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
    )
    .run(temizMetin, guncellenecekId);

  if (Number(sonuc.changes) === 0) {
    return res.status(404).json({ hata: "Güncellenecek not bulunamadı!" });
  }

  const guncelNot = db
    .prepare("SELECT * FROM notlar WHERE id = ?")
    .get(guncellenecekId);

  res.json(guncelNot);
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`Express + SQLite sunucusu çalışıyor: http://localhost:${PORT}`);
});
