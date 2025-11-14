const express = require("express");
const router = express.Router();
const User = require("../models/User");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");



// 📍 Registro
router.post("/", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ message: "Faltan campos" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Usuario ya registrado" });

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");

    const newUser = new User({ username, email, passwordHash, salt });
    await newUser.save();

    const token = jwt.sign(
      { id: newUser._id, username: newUser.username, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(201).json({
      message: "Usuario creado correctamente",
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        data_registre: newUser.data_registre,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
});

// 📍 Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Faltan campos" });

  try {
    const user = await User.findOne({ email });
    if (!user || !user.verifyPassword(password))
      return res.status(401).json({ message: "Credenciales incorrectas" });

    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login correcto",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        data_registre: user.data_registre,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
});
// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find({}, 'username email name profileImage'); // solo campos esenciales
    res.json(users);
  } catch (err) {
    console.error("Error al obtener todos los usuarios:", err);
    res.status(500).json({ message: "Error al obtener todos los usuarios" });
  }
});
// ✅ Nueva ruta: Buscar usuarios
router.get("/search", async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim() === "") return res.json([]);

  try {
    const users = await User.find(
      { username: { $regex: query, $options: "i" } },
      { username: 1, email: 1, name: 1, profileImage: 1 } // 🔹 campos extra
    ).limit(10);

    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al buscar usuarios" });
  }
});

// ✅ Nueva ruta alternativa: obtener usuarios que sigue un usuario usando query param
// GET /api/users/following?userId=<id>
router.get("/following", async (req, res) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: "Falta el parámetro userId" });
  }

  try {
    const user = await User.findById(userId).populate("following", "username email");

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // devolvemos la lista 'following' poblada
    res.json(user.following);
  } catch (err) {
    console.error("Error al obtener usuarios seguidos (following):", err);
    res.status(500).json({ message: "Error al obtener usuarios seguidos" });
  }
});

// ✅ Obtener la lista de usuarios que sigue un usuario
router.get("/:id/following", async (req, res) => {
  const { id } = req.params;

  try {
    // populate para traer los datos de los usuarios seguidos
    const user = await User.findById(id).populate("following", "username email");

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json(user.following);
  } catch (err) {
    console.error("Error al obtener usuarios seguidos:", err);
    res.status(500).json({ message: "Error al obtener usuarios seguidos" });
  }
});

// ✅ Seguir / dejar de seguir a un usuario
router.post("/:id/follow", async (req, res) => {
  const { id } = req.params; // usuario a seguir
  const { userId } = req.body; // usuario que realiza la acción

  if (!userId) return res.status(400).json({ message: "Falta el ID del usuario que sigue" });

  try {
    const userToFollow = await User.findById(id);
    const currentUser = await User.findById(userId);

    if (!userToFollow || !currentUser) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const alreadyFollowing = userToFollow.followers.includes(userId);

    if (alreadyFollowing) {
      // 👇 Si ya lo sigue, se elimina de seguidores y seguidos
      userToFollow.followers = userToFollow.followers.filter(
        (followerId) => followerId.toString() !== userId
      );
      currentUser.following = currentUser.following.filter(
        (followingId) => followingId.toString() !== id
      );
      await userToFollow.save();
      await currentUser.save();
      return res.json({ message: "Dejaste de seguir a este usuario", following: false });
    } else {
      // 👇 Si no lo sigue, se agrega a ambos arrays
      userToFollow.followers.push(userId);
      currentUser.following.push(id);
      await userToFollow.save();
      await currentUser.save();
      return res.json({ message: "Ahora sigues a este usuario", following: true });
    }
  } catch (err) {
    console.error("Error al seguir usuario:", err);
    res.status(500).json({ message: "Error al seguir usuario" });
  }
});

// ✅ Obtener perfil de un usuario (para el Perfil.js)
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findById(id)
      .populate("followers", "username email profileImage")
      .populate("following", "username email profileImage");

    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      name: user.name,
      description: user.description,
      profileImage: user.profileImage,
      followersCount: user.followers.length,
      followingCount: user.following.length,
      followers: user.followers,
      following: user.following,
    });
  } catch (err) {
    console.error("Error al obtener usuario:", err);
    res.status(500).json({ message: "Error al obtener usuario" });
  }
});

// ✅ Actualizar perfil del usuario
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, description, profileImage } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      id,
      { name, description, profileImage },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json({
      message: "Perfil actualizado correctamente",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        name: user.name,
        description: user.description,
        profileImage: user.profileImage,
      },
    });
  } catch (err) {
    console.error("Error al actualizar perfil:", err);
    res.status(500).json({ message: "Error al actualizar perfil" });
  }
});



module.exports = router;
