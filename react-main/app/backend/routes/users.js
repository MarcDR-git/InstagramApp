const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET todos los usuarios
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET usuario por ID
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST crear usuario
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    const nuevo = await user.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT actualizar usuario
router.put("/:id", async (req, res) => {
  try {
    const actualizado = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE usuario
router.delete("/:id", async (req, res) => {
  try {
    const eliminado = await User.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
