const path = require("path");
const { DatabaseSync } = require("node:sqlite");

// Veritabanı bağlantısı (dosya yoksa otomatik oluşturur)
const db = new DatabaseSync(path.join(__dirname, "notlar.db"));

// Tablo yoksa oluştur
db.exec(`
  CREATE TABLE IF NOT EXISTS notlar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    metin TEXT NOT NULL,
    is_pinned INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT
  )
`);

// Mevcut tabloda eksik sütun varsa güvenli geçişle ekle
const sutunlar = db.prepare("PRAGMA table_info(notlar)").all();

if (!sutunlar.some((s) => s.name === "created_at")) {
  db.exec(`ALTER TABLE notlar ADD COLUMN created_at TEXT`);
  db.exec(
    `UPDATE notlar SET created_at = CURRENT_TIMESTAMP WHERE created_at IS NULL`,
  );
}

if (!sutunlar.some((s) => s.name === "updated_at")) {
  db.exec(`ALTER TABLE notlar ADD COLUMN updated_at TEXT`);
}

if (!sutunlar.some((s) => s.name === "is_pinned")) {
  db.exec(`ALTER TABLE notlar ADD COLUMN is_pinned INTEGER DEFAULT 0`);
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

module.exports = db;
