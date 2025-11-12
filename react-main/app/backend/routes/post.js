const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Buscar posts por texto
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === "") {
      return res.json([]);
    }

    // Buscar por título o contenido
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

// 🔹 Buscar posts por hashtag específico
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
      .populate('user_id', 'username email name profileImage') // info del dueño del post
      .populate('comentarios.user_id', 'username name profileImage') // info de los que comentan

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

// GET all posts
router.get('/user/:userId', async (req, res) => {
  try {
    const posts = await Post.find({ user_id: req.params.userId }).populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener las publicaciones del usuario', error: err.message });
  }
});


// Create post
router.post('/', async (req, res) => {
  const { titulo, contenido, user_id, imagenes, hashtags, ubicacion, etiquetas } = req.body;

  if (!titulo || !contenido || !user_id) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  const post = new Post({
    titulo,
    contenido,
    user_id,
    imagenes: Array.isArray(imagenes) ? imagenes : [], // aseguramos array
    hashtags: Array.isArray(hashtags) ? hashtags : [],
    ubicacion: ubicacion || null,
    etiquetas: Array.isArray(etiquetas) ? etiquetas : [] // aseguramos array
  });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update post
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


// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) return res.status(404).json({ message: 'Post no encontrado' });
    res.json({ message: 'Post eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

//Like/unlike
router.post('/:postId/like', async (req, res) => {
  try {
    const { user_id } = req.body;
    if (!user_id) return res.status(400).json({ message: 'Falta user_id' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });

    const userIndex = post.likes.indexOf(user_id);

    if (userIndex === -1) {
      post.likes.push(user_id); // añadir like
    } else {
      post.likes.splice(userIndex, 1); // quitar like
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

// Añadir comentario
router.post('/:postId/comentarios', async (req, res) => {
  try {
    const { user_id, texto } = req.body;
    if (!user_id || !texto) return res.status(400).json({ message: 'Faltan campos obligatorios' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });

    post.comentarios.push({ user_id, texto });
    await post.save();

    // Populate los comentarios para devolverlos ya con nombre real
    await post.populate('comentarios.user_id', 'username name profileImage');

    res.status(201).json({ message: 'Comentario añadido', comentarios: post.comentarios });
  } catch (err) {
    res.status(500).json({ message: 'Error al añadir comentario', error: err.message });
  }
});

