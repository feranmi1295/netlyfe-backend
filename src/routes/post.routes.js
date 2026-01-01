const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const {
  createPost,
  getPosts,
  toggleLike,
  addComment,
  deletePost,
  getExplorerPosts,
  getReels,
} = require("../controllers/post.controller");

const router = express.Router();

// Create a new post
router.post("/", protect, createPost);

// Get all posts (user feed)
router.get("/", protect, getPosts);

// Like / unlike a post
router.put("/:id/like", protect, toggleLike);

// Add comment to a post
router.post("/:id/comment", protect, addComment);

// Delete a post
router.delete("/:id", protect, deletePost);

// Explorer feed (latest posts)
router.get("/explorer", protect, getExplorerPosts);

// Reels feed (short video posts)
router.get("/reels", protect, getReels);

module.exports = router;
