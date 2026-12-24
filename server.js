const express = require("express");
const cors = require("cors");
const notlarRouter = require("./routes/notlar");

const app = express();
const PORT = 3000;

// Middleware'ler
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Rotalar
app.use("/api/notlar", notlarRouter);

// Bilinmeyen API rotaları için 404 Middleware
app.use("/api", (req, res) => {
  res.status(404) /
    express.json({
      hata: `İstenen endpoint bulunamadı: ${req.method} ${req.originalUrl}`,
    });
});

// Merkezi Hata Yakalama (Error Handling) Middleware
// (Express bu fonksiyonu 4 parametresinden tanır: err, req, res, next)
app.use((err, req, res, next) => {
  console.error("Sunucu hatası: ", err.message);

  // Eğer hatalı JSON gönderildiyse (SyntaxError) 400 döndür
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ hata: "Geçersiz JSON formatı gönderildi." });
  }

  const statusCode = err.statusCode || 500;
  res
    .status(statusCode)
    .json({ hata: err.message || "Sunucuda beklenmedik bir hata oluştu." });
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`Express + SQLite sunucusu çalışıyor: http://localhost:${PORT}`);
});
