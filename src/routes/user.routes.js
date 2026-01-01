const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const {
  getProfile,
  editProfile,
  toggleFollow,
  getFeed,
} = require("../controllers/user.controller");

const router = express.Router();

// Protected routes
router.get("/me", protect, getProfile);
router.put("/me", protect, editProfile);
router.put("/:id/follow", protect, toggleFollow);
router.get("/feed", protect, getFeed);

module.exports = router;
