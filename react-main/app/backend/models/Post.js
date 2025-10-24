const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  títol: { type: String, required: true },
  contingut: { type: String, required: true },
  url_imatge: { type: String },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  data_creacio: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', PostSchema);
