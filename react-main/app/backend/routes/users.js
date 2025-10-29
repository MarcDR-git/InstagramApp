const express = require("express");
const router = express.Router();
const User = require("../models/User");
const crypto = require("crypto");

// ✅ Crear nuevo usuario (registro)
router.post("/", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validar campos
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    // Verificar si el usuario o email ya existen
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: "El usuario o email ya existen" });
    }

    // Generar salt y hash
    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = crypto
      .pbkdf2Sync(password, salt, 100000, 64, "sha512")
      .toString("hex");

    // Crear y guardar usuario
    const newUser = new User({
      username,
      email,
      passwordHash,
      salt,
    });

    await newUser.save();

    res.status(201).json({
      message: "Usuario creado correctamente",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Error al crear el usuario", error: err.message });
  }
});

// ✅ Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Usuario no encontrado" });

    // Verificar contraseña
    const hash = crypto
      .pbkdf2Sync(password, user.salt, 100000, 64, "sha512")
      .toString("hex");

    if (hash !== user.passwordHash) {
      return res.status(400).json({ message: "Contraseña incorrecta" });
    }

    res.json({
      message: "Login exitoso",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Error en el servidor", error: err.message });
  }
});

module.exports = router;
