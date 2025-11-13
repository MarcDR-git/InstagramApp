// index.js
import express from "express";
import connectDB from "./db.js";
import dotenv from "dotenv";
import userRoutes from "./routes/users.js";
import postRoutes from "./routes/post.js";

dotenv.config();

const app = express();

// Middleware para JSON
app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// Conectar a MongoDB
connectDB();

// Servir archivos subidos
app.use('/uploads', express.static('uploads')); // o 'public/imatges' si usas Multer así
app.use('/public', express.static('public')); // para servir imágenes desde public

// Rutas
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// Ruta base
app.get("/", (req, res) => res.send("Servidor API funcionando 🚀"));

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Servidor en puerto ${PORT}`));
