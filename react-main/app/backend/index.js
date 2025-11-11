const express = require("express");
const connectDB = require("./db");
require("dotenv").config();

const app = express();

// ✅ Middleware para JSON (debe ir antes de las rutas)
app.use(express.json());

// ✅ CORS (opcional)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// ✅ Conectar a MongoDB
connectDB();

// ✅ Servir archivos subidos (antes de las rutas)
app.use('/uploads', express.static('uploads'));

// ✅ Importar rutas
const userRoutes = require("./routes/users");
const postRoutes = require("./routes/post");

// ✅ Usar las rutas
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// ✅ Ruta base
app.get("/", (req, res) => res.send("Servidor API funcionando 🚀"));

// ✅ Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Servidor en puerto ${PORT}`));
