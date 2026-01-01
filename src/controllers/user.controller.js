const User = require("../models/User");
const Post = require("../models/Post");

// Get own profile
const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id)
    .select("-password")
    .populate("followers", "username avatar")
    .populate("following", "username avatar");
  res.json(user);
};

// Edit profile
const editProfile = async (req, res) => {
  const { username, bio, avatar } = req.body;
  const user = await User.findById(req.user._id);

  if (!user) return res.status(404).json({ message: "User not found" });

  user.username = username || user.username;
  user.bio = bio || user.bio;
  user.avatar = avatar || user.avatar;

  await user.save();
  res.json(user);
};

// Follow / Unfollow user
const toggleFollow = async (req, res) => {
  const userToFollow = await User.findById(req.params.id);
  const currentUser = await User.findById(req.user._id);

  if (!userToFollow) return res.status(404).json({ message: "User not found" });
  if (userToFollow._id.equals(currentUser._id))
    return res.status(400).json({ message: "Cannot follow yourself" });

  if (currentUser.following.includes(userToFollow._id)) {
    // Unfollow
    currentUser.following.pull(userToFollow._id);
    userToFollow.followers.pull(currentUser._id);
  } else {
    // Follow
    currentUser.following.push(userToFollow._id);
    userToFollow.followers.push(currentUser._id);
  }

  await currentUser.save();
  await userToFollow.save();

  res.json({
    following: currentUser.following,
    followers: userToFollow.followers,
  });
};

// Get feed (posts from people you follow)
const getFeed = async (req, res) => {
  const currentUser = await User.findById(req.user._id);

  const posts = await Post.find({
    author: { $in: currentUser.following },
  })
    .populate("author", "username avatar")
    .populate("comments.user", "username avatar")
    .sort({ createdAt: -1 });

  res.json(posts);
};

module.exports = { getProfile, editProfile, toggleFollow, getFeed };
