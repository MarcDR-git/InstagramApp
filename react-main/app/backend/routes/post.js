const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// ✅ GET all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET post by id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('user_id', 'username email');
    if (!post) return res.status(404).json({ message: 'Post no encontrado' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET all posts from a specific user
router.get('/user/:userId', async (req, res) => {
  try {
    const posts = await Post.find({ user_id: req.params.userId }).populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener las publicaciones del usuario', error: err.message });
  }
});

// ✅ POST create post (solo con URL de imagen)
router.post('/', async (req, res) => {
  const { titulo, contenido, user_id, url_imagen } = req.body;

  if (!titulo || !contenido || !user_id) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  const post = new Post({
    titulo,
    contenido,
    user_id,
    url_imagen: url_imagen || null
  });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ PUT update post (solo con URL de imagen)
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

// ✅ DELETE post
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
