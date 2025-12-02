require('dotenv').config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const Author = require("./models/Author");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

const app = express();
const PORT = 3000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Home page - list all posts
app.get("/", async (req, res) => {
  const posts = await Post.find({});
  const authors = await Author.find({});
  res.render("index", { posts, authors });
});

// Show form to create new post
app.get("/posts/new", async (req, res) => {
  const authors = await Author.find({});
  res.render("create-post", { authors });
});

// Handle new post submission
app.post("/posts", async (req, res) => {
  const { title, content, date, authorId } = req.body;
  const lastPost = await Post.findOne().sort({ id: -1 });
  const nextId = lastPost ? lastPost.id + 1 : 1;
  await Post.create({
    id: nextId,
    title,
    content,
    date,
    authorId: parseInt(authorId)
  });
  res.redirect("/");
});

// View single post
app.get("/posts/:id", async (req, res) => {
  const post = await Post.findOne({ id: parseInt(req.params.id) });
  if (!post) return res.status(404).render("not-found");
  const author = await Author.findOne({ id: post.authorId });
  const comments = await Comment.find({ postId: post.id });
  res.render("post", { post, author, comments });
});

// Show edit form
app.get("/posts/:id/edit", async (req, res) => {
  const post = await Post.findOne({ id: parseInt(req.params.id) });
  if (!post) return res.status(404).render("not-found");
  const authors = await Author.find({});
  res.render("edit-post", { post, authors });
});

// Handle edit form submission
app.put("/posts/:id", async (req, res) => {
  const { title, content, date, authorId } = req.body;
  const post = await Post.findOneAndUpdate(
    { id: parseInt(req.params.id) },
    { title, content, date, authorId: parseInt(authorId) },
    { new: true }
  );
  if (!post) return res.status(404).render("not-found");
  res.redirect(`/posts/${post.id}`);
});

// Delete post
app.delete('/posts/:id', async (req, res) => {
  await Post.findOneAndDelete({ id: parseInt(req.params.id) });
  res.redirect('/');
});

// List all authors
app.get("/authors", async (req, res) => {
  const authors = await Author.find({});
  res.render("authors", { authors });
});

// Show form to add a new author
app.get("/authors/new", (req, res) => {
  res.render("create-author");
});

// Handle new author submission
app.post("/authors", async (req, res) => {
  const { name, bio, image } = req.body;
  const lastAuthor = await Author.findOne().sort({ id: -1 });
  const nextId = lastAuthor ? lastAuthor.id + 1 : 1;
  await Author.create({ id: nextId, name, bio, image });
  res.redirect("/authors");
});

// View a single author and their posts
app.get("/authors/:id", async (req, res) => {
  const author = await Author.findOne({ id: parseInt(req.params.id) });
  if (!author) return res.status(404).render("not-found");
  const posts = await Post.find({ authorId: author.id });
  res.render("author", { author, posts });
});

// 404 route
app.use((req, res) => {
  res.status(404).render("not-found");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});