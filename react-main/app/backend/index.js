const express = require("express");
const connectDB = require("./db");
require("dotenv").config();
const fs = require("fs");
const https = require("https");
const cors = require("cors");

const app = express();

// ✅ Middleware para JSON (debe ir antes de las rutas)
app.use(express.json());

// ✅ CORS seguro para frontend HTTPS
app.use(
  cors({
    origin: ["https://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// ✅ CORS manual (opcional, pero no usar '*' si usas HTTPS)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "https://localhost:3000");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// ✅ Conectar a MongoDB
connectDB();

// ✅ Servir archivos subidos
app.use("/uploads", express.static("uploads"));

// ✅ Rutas
const userRoutes = require("./routes/users");
const postRoutes = require("./routes/post");
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// ✅ Ruta base
app.get("/", (req, res) => res.send("Servidor API funcionando 🚀"));

// ✅ Configurar HTTPS con fallback HTTP
const PORT = process.env.PORT || 5000;
const tlsPath = "/home/appuser/app/tls";

try {
  const key = fs.readFileSync(`${tlsPath}/server.key`);
  const cert = fs.readFileSync(`${tlsPath}/server.crt`);
  const ca = fs.existsSync(`${tlsPath}/ca.crt`)
    ? fs.readFileSync(`${tlsPath}/ca.crt`)
    : undefined;

  const serverOptions = ca ? { key, cert, ca } : { key, cert };

  https.createServer(serverOptions, app).listen(PORT, "0.0.0.0", () => {
    console.log(`🔒 Servidor HTTPS activo en https://localhost:${PORT}`);
  });
} catch (err) {
  console.error("❌ Error al iniciar HTTPS:", err.message);
  console.log("⚠️ Iniciando servidor HTTP de respaldo...");
  app.listen(PORT, "0.0.0.0", () =>
    console.log(`🚀 Servidor HTTP en puerto ${PORT}`)
  );
}

