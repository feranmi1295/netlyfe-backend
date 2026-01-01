const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const { getNotifications, markAsRead } = require("../controllers/notification.controller");

const router = express.Router();

// Protected routes
router.get("/", protect, getNotifications);
router.put("/:id/read", protect, markAsRead);

module.exports = router;
