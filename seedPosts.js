const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./src/models/User");
const Post = require("./src/models/Post");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

async function seed() {
  try {
    // Get first user (or create one)
    let user = await User.findOne();
    if (!user) {
      user = await User.create({ username: "idris", email: "idris@test.com", password: "123456" });
    }

    const posts = [
  { author: user._id, text: "Hello NetLyfe! This is my first post." },
  { author: user._id, text: "Another day, another post!" },
  { author: user._id, text: "React Native + Node.js = ❤️" },
];

    await Post.insertMany(posts);
    console.log("Sample posts created!");
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.disconnect();
  }
}

seed();
