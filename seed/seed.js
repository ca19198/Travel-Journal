const mongoose = require('mongoose');
require('dotenv').config();

const Author = require('../models/Author');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

const authors = require('../data/authors');
const posts = require('../data/posts');
const comments = require('../data/comments');

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Author.deleteMany({});
        await Post.deleteMany({});
        await Comment.deleteMany({});

        const authorsArray = await Author.insertMany(authors);
        await Post.insertMany(posts);
        await Comment.insertMany(comments);

        console.log("Database seeded successfully!");
    } catch (err) {
        console.error("Seeding error:", err);
    } finally {
        await mongoose.disconnect();
        process.exit();
    }
}

seedDatabase();