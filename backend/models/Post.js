// server/models/Post.js
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  content: { type: String, required: true },
  anonymous: { type: Boolean, default: false },

  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]

}, { timestamps: true });

export default mongoose.model("Post", postSchema);
