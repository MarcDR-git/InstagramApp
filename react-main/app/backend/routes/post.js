// routes/post.js
import express from "express";
import multer from "multer";
import Post from "../models/Post.js";

const router = express.Router();

// Configuración Multer para subir imágenes
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/imatges"); // carpeta dentro de public
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// ===================== RUTAS =====================

// Buscar posts por texto
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === "") return res.json([]);

    const posts = await Post.find({
      $or: [
        { titulo: { $regex: query, $options: "i" } },
        { contenido: { $regex: query, $options: "i" } }
      ]
    }).populate('user_id', 'username email');

    res.json(posts);
  } catch (err) {
    console.error("Error al buscar posts:", err);
    res.status(500).json({ message: 'Error al buscar posts', error: err.message });
  }
});

// Buscar posts por hashtag
router.get("/searchByHashtag", async (req, res) => {
  try {
    const { hashtag } = req.query;
    if (!hashtag || hashtag.trim() === "") {
      return res.status(400).json({ message: "Debe proporcionar un hashtag válido." });
    }

    const cleanHashtag = hashtag.replace("#", "").trim();

    const posts = await Post.find({
      hashtags: { $regex: cleanHashtag, $options: "i" },
    }).sort({ fecha_creacion: -1 });

    res.json(posts);
  } catch (error) {
    console.error("Error al buscar por hashtag:", error);
    res.status(500).json({ message: "Error interno del servidor." });
  }
});

// GET posts donde el usuario está etiquetado
router.get("/tagged/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const posts = await Post.find({ etiquetas: userId })
      .populate('user_id', 'username email')
      .sort({ fecha_creacion: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener posts etiquetados', error: err.message });
  }
});

// GET all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user_id', 'username email name profileImage')
      .populate('comentarios.user_id', 'username name profileImage');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET post by id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('user_id', 'username email');
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all posts by user
router.get('/user/:userId', async (req, res) => {
  try {
    const posts = await Post.find({ user_id: req.params.userId })
      .populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener las publicaciones del usuario', error: err.message });
  }
});

// ===================== CREAR POST =====================
// Con subida de imágenes
router.post('/', upload.array("imagenes", 10), async (req, res) => {
  const { titulo, contenido, user_id, hashtags, ubicacion, etiquetas } = req.body;

  if (!titulo || !contenido || !user_id) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  const imagenes = req.files ? req.files.map(file => file.filename) : [];

  const post = new Post({
    titulo,
    contenido,
    user_id,
    imagenes,
    hashtags: Array.isArray(hashtags) ? hashtags : [],
    ubicacion: ubicacion || null,
    etiquetas: Array.isArray(etiquetas) ? etiquetas : []
  });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ===================== UPDATE POST =====================
router.put('/:id', async (req, res) => {
  try {
    const { titulo, contenido, imagenes, hashtags, ubicacion, etiquetas } = req.body;

    const updateData = {
      ...(titulo && { titulo }),
      ...(contenido && { contenido }),
      ...(Array.isArray(imagenes) ? { imagenes } : {}),
      ...(Array.isArray(hashtags) ? { hashtags } : {}),
      ...(ubicacion && { ubicacion }),
      ...(Array.isArray(etiquetas) ? { etiquetas } : {})
    };

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedPost) return res.status(404).json({ message: 'Post no encontrado' });
    res.json(updatedPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ===================== DELETE POST =====================
router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) return res.status(404).json({ message: 'Post no encontrado' });
    res.json({ message: 'Post eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ===================== LIKE / UNLIKE =====================
router.post('/:postId/like', async (req, res) => {
  try {
    const { user_id } = req.body;
    if (!user_id) return res.status(400).json({ message: 'Falta user_id' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });

    const userIndex = post.likes.indexOf(user_id);

    if (userIndex === -1) {
      post.likes.push(user_id);
    } else {
      post.likes.splice(userIndex, 1);
    }

    await post.save();
    res.json({ 
      message: userIndex === -1 ? 'Like añadido' : 'Like eliminado',
      likesCount: post.likes.length
    });
  } catch (err) {
    res.status(500).json({ message: 'Error al gestionar el like', error: err.message });
  }
});

// ===================== AÑADIR COMENTARIO =====================
router.post('/:postId/comentarios', async (req, res) => {
  try {
    const { user_id, texto } = req.body;
    if (!user_id || !texto) return res.status(400).json({ message: 'Faltan campos obligatorios' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });

    post.comentarios.push({ user_id, texto });
    await post.save();

    await post.populate('comentarios.user_id', 'username name profileImage');

    res.status(201).json({ message: 'Comentario añadido', comentarios: post.comentarios });
  } catch (err) {
    res.status(500).json({ message: 'Error al añadir comentario', error: err.message });
  }
});

// ===================== EXPORT =====================
export default router;
