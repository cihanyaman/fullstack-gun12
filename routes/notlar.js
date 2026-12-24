const express = require("express");
const router = express.Router();
const db = require("../db");

// 1. Tüm notları listele veya ara (GET /api/notlar?q=...)
router.get("/", (req, res) => {
  const arama = (req.query.q || "").trim();

  if (!arama) {
    const notlar = db
      .prepare("SELECT * FROM notlar ORDER BY is_pinned DESC,id DESC")
      .all();
    return res.json(notlar);
  }

  const notlar = db
    .prepare(
      "SELECT * FROM notlar WHERE metin LIKE ? ORDER BY is_pinned DESC, id DESC",
    )
    .all(`%${arama}%`);

  res.json(notlar);
});

// 2. Yeni not ekle (POST /api/notlar)
router.post("/", (req, res) => {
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

  const yeniNot = db
    .prepare("SELECT * FROM notlar WHERE id = ?")
    .get(Number(sonuc.lastInsertRowid));

  res.status(201).json(yeniNot);
});

// 3. Not sil (DELETE /api/notlar/:id)
router.delete("/:id", (req, res) => {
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
router.put("/:id", (req, res) => {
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

// 5. Notu sabitle veya sabitlemeyi kaldır (PATCH /api/notlar/:id/pin)
router.patch("/:id/pin", (req, res) => {
  const id = Number(req.params.id);
  const not = db.prepare("SELECT * FROM notlar WHERE id = ?").get(id);

  if (!not) {
    return res.status(404).json({ hata: "Sabitlenecek not bulunamadı!" });
  }

  // 0 ise 1 yap, 1 ise 0 yap
  const yeniDurum = not.is_pinned ? 0 : 1;

  db.prepare("UPDATE notlar SET is_pinned = ? WHERE id = ?").run(yeniDurum, id);

  const guncelNot = db.prepare("SELECT * FROM notlar WHERE id = ?").get(id);
  res.json(guncelNot);
});

module.exports = router;
