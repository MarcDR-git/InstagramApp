const mongoose = require('mongoose');

const ComentarioSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  texto: { type: String, required: true },
  fecha: { type: Date, default: Date.now }
});

const PostSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  contenido: { type: String, required: true },
  url_imagen: { type: String },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fecha_creacion: { type: Date, default: Date.now },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // N:M
  comentarios: [ComentarioSchema] // array embebido
});

module.exports = mongoose.model('Post', PostSchema);