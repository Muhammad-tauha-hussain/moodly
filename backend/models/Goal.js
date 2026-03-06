// server/models/Goal.js
import mongoose from "mongoose";

const goalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  title: { type: String, required: true },
  description: String,

  progress: { type: Number, default: 0 },
  completed: { type: Boolean, default: false }

}, { timestamps: true });

export default mongoose.model("Goal", goalSchema);