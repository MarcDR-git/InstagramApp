const express = require("express");
const router = express.Router();
const User = require("../models/User");
const crypto = require("crypto");

// Registro
router.post("/", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ message: "Faltan campos" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Usuario ya registrado" });

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");

    const newUser = new User({ username, email, passwordHash, salt });
    await newUser.save();

    res.status(201).json({ message: "Usuario creado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Faltan campos" });

  try {
    const user = await User.findOne({ email });
    if (!user || !user.verifyPassword(password))
      return res.status(401).json({ message: "Credenciales incorrectas" });

    res.json({ message: "Login correcto", user: { id: user._id, username: user.username } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
});

module.exports = router;

