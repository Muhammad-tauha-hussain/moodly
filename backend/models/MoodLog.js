// server/models/MoodLog.js

import mongoose from "mongoose";
const moodLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  mood: { type: Number, min: 1, max: 10, required: true },
  note: { type: String },

  triggers: [String],
  activities: [String]

}, { timestamps: true });

export default mongoose.model("MoodLog", moodLogSchema);
