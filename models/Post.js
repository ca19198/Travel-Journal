const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: Date, required: true },
  authorId: { type: Number, required: true }
});

module.exports = mongoose.model('Post', postSchema);