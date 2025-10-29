const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  contenido: { type: String, required: true },
  url_imagen: { type: String },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fecha_creacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', PostSchema);
