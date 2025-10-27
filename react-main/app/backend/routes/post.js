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
    if (!post) return res.status(404).json({ message: 'Post no trobat' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ NEW: GET all posts from a specific user
router.get('/user/:userId', async (req, res) => {
  try {
    const posts = await Post.find({ user_id: req.params.userId }).populate('user_id', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtenir les publicacions de l’usuari', error: err.message });
  }
});

// ✅ POST create post
router.post('/', async (req, res) => {
  const { títol, contingut, url_imatge, user_id } = req.body;
  const post = new Post({ títol, contingut, url_imatge, user_id });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ PUT update post
router.put('/:id', async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPost) return res.status(404).json({ message: 'Post no trobat' });
    res.json(updatedPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ DELETE post
router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) return res.status(404).json({ message: 'Post no trobat' });
    res.json({ message: 'Post eliminat correctament' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
