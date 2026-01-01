const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const { admin } = require("../middleware/admin.middleware");
const { getUsers, deleteUser, toggleBan, verifyUser } = require("../controllers/admin.controller");

const router = express.Router();

// All routes protected & admin-only
router.use(protect);
router.use(admin);

router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);
router.put("/users/:id/ban", toggleBan);
router.put("/users/:id/verify", verifyUser);

module.exports = router;
