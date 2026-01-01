const User = require("../models/User");

// Get all users
const getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// Delete a user
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  await user.remove();
  res.json({ message: "User deleted" });
};

// Ban / Unban user
const toggleBan = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.isBanned = !user.isBanned;
  await user.save();
  res.json({ userId: user._id, isBanned: user.isBanned });
};

// Verify user
const verifyUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.isVerified = true;
  await user.save();
  res.json({ userId: user._id, isVerified: user.isVerified });
};

module.exports = { getUsers, deleteUser, toggleBan, verifyUser };
