const express = require("express");
const connectDB = require("./db");

const app = express();
app.use(express.json());

// Conectar a MongoDB
connectDB();

// Rutas
const userRoutes = require("./routes/users");
app.use("/api/users", userRoutes);

// Escuchar en todas las interfaces
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`🚀 Servidor en puerto ${PORT}`)
);
