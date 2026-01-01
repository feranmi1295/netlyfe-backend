const Post = require("../models/Post");

// Create post
const createPost = async (req, res) => {
  const { text, image, type } = req.body;

  if (!text && !image) {
    return res.status(400).json({ message: "Post must have text or image" });
  }

  const post = await Post.create({
    author: req.user._id,
    text: text || "",
    image: image || "",
    type: type || "post",
  });

  res.status(201).json(post);
};

// Get all posts
const getPosts = async (req, res) => {
  const posts = await Post.find()
    .populate("author", "username avatar")
    .populate("comments.user", "username avatar")
    .sort({ createdAt: -1 });

  res.json(posts);
};

// Like / Unlike
const toggleLike = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const userId = req.user._id;

  if (post.likes.includes(userId)) {
    post.likes.pull(userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();
  res.json(post);
};

// Add comment
const addComment = async (req, res) => {
  const { text } = req.body;

  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  post.comments.push({
    user: req.user._id,
    text,
  });

  await post.save();
  res.json(post);
};

// Delete post
const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }

  await post.deleteOne();
  res.json({ message: "Post deleted" });
};

// Explorer posts
const getExplorerPosts = async (req, res) => {
  const posts = await Post.find()
    .populate("author", "username avatar")
    .sort({ createdAt: -1 })
    .limit(50);

  res.json(posts);
};

// Reels
const getReels = async (req, res) => {
  const reels = await Post.find({ type: "reel" })
    .populate("author", "username avatar")
    .sort({ createdAt: -1 })
    .limit(50);

  res.json(reels);
};

// ✅ EXPORT EVERYTHING (THIS IS WHAT YOU MISSED)
module.exports = {
  createPost,
  getPosts,
  toggleLike,
  addComment,
  deletePost,
  getExplorerPosts,
  getReels,
};
