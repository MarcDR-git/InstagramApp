const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

/**
 * ✅ Registro de usuario nuevo (POST /api/users)
 */
router.post("/", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validación básica
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    // Comprobar si ya existe el usuario
    const userExistente = await User.findOne({ email });
    if (userExistente) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    // Generar hash y salt
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Crear y guardar usuario
    const nuevoUsuario = new User({
      username,
      email,
      passwordHash,
      salt
    });

    const usuarioGuardado = await nuevoUsuario.save();
    res.status(201).json({
      id: usuarioGuardado._id,
      username: usuarioGuardado.username,
      email: usuarioGuardado.email
    });
  } catch (err) {
    res.status(500).json({ message: "Error al crear usuario", error: err.message });
  }
});

/**
 * ✅ Login de usuario (POST /api/users/login)
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario por email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Usuario no encontrado" });

    // Comparar contraseñas
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: "Contraseña incorrecta" });

    // Responder con datos del usuario
    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Error en el servidor", error: err.message });
  }
});

module.exports = router;

