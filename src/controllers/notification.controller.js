const Notification = require("../models/Notification");

// Get notifications for logged-in user
const getNotifications = async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate("referenceId", "username text"); // populate post/user if needed
  res.json(notifications);
};

// Mark a notification as read
const markAsRead = async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) return res.status(404).json({ message: "Notification not found" });
  if (!notification.user.equals(req.user._id))
    return res.status(403).json({ message: "Not authorized" });

  notification.isRead = true;
  await notification.save();
  res.json(notification);
};

// Create notification (used internally)
const createNotification = async ({ user, type, referenceId }) => {
  return await Notification.create({ user, type, referenceId });
};

module.exports = { getNotifications, markAsRead, createNotification };
