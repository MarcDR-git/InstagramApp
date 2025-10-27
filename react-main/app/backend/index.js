const express = require("express");
const connectDB = require("./db");
require("dotenv").config();

const app = express();
app.use(express.json());

const postRoutes = require('./routes/post');
app.use('/api/posts', postRoutes);

// Middleware JSON

// CORS para frontend en otro contenedor
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// Conexión a MongoDB
connectDB();

// Rutas
const userRoutes = require("./routes/users");
app.use("/api/users", userRoutes);

// Ruta raíz
app.get("/", (req, res) => res.send("Servidor API funcionando 🚀"));

// Escuchar puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Servidor en puerto ${PORT}`));
