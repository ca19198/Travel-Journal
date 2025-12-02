const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: { type: String, required: true },
  image: String,
  bio: String
});

module.exports = mongoose.model('Author', authorSchema);