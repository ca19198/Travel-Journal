const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  postId: { type: Number, required: true },
  authorName: { type: String, required: true },
  content: { type: String, required: true }
});

module.exports = mongoose.model('Comment', commentSchema);