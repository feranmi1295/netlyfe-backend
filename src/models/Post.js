const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
    image: { type: String, default: "" },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    comments: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        text: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    type: { type: String, enum: ["post", "reel"], default: "post" },
    views: { type: Number, default: 0 },
    video: { type: String, default: "" } // for reels
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
