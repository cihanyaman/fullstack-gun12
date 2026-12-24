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

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`Express + SQLite sunucusu çalışıyor: http://localhost:${PORT}`);
});
