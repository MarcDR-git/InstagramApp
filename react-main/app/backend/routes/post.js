const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === "") return res.json([]);

    const posts = await Post.find({
      $or: [
        { titulo: { $regex: query, $options: "i" } },
        { contenido: { $regex: query, $options: "i" } },
        { hashtags: { $regex: query, $options: "i" } },
        { ubicacion: { $regex: query, $options: "i" } }
      ]
    }).populate('user_id', 'username email');

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al buscar posts', error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('user_id', 'username email');
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/user/:userId', async (req, res) => {
  try {
    const posts = await Post.find({ user_id: req.params.userId }).populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener publicaciones del usuario', error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { titulo, contenido, user_id, url_imagen, ubicacion, hashtags } = req.body;

  if (!titulo || !contenido || !user_id) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  const post = new Post({
    titulo,
    contenido,
    user_id,
    url_imagen: url_imagen || null,
    ubicacion: ubicacion || null,
    hashtags: Array.isArray(hashtags)
      ? hashtags
      : typeof hashtags === "string"
      ? hashtags.split(/[ ,]+/).map((tag) => tag.trim()).filter((t) => t)
      : []
  });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updateData = { ...req.body };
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

router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) return res.status(404).json({ message: 'Post no encontrado' });
    res.json({ message: 'Post eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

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

router.post('/:postId/comentarios', async (req, res) => {
  try {
    const { user_id, texto } = req.body;
    if (!user_id || !texto) {
      return res.status(400).json({ message: 'Faltan campos obligatorios (user_id, texto)' });
    }

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });

    post.comentarios.push({ user_id, texto });
    await post.save();

    res.status(201).json({ message: 'Comentario añadido', comentarios: post.comentarios });
  } catch (err) {
    res.status(500).json({ message: 'Error al añadir comentario', error: err.message });
  }
});

module.exports = router;
