// models/Post.js
import mongoose from 'mongoose';

const ComentarioSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  texto: { type: String, required: true },
  fecha: { type: Date, default: Date.now }
});

const PostSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  contenido: { type: String, required: true },
  imagenes: [{ type: String }], // array de URLs de imágenes
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fecha_creacion: { type: Date, default: Date.now },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comentarios: [ComentarioSchema],
  hashtags: [{ type: String }],
  ubicacion: { type: String },
  etiquetas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // array de usuarios etiquetados
});

const Post = mongoose.model('Post', PostSchema);

export default Post; // ✅ export default para ESM
