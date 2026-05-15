import mongoose from "mongoose";

const moodLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,              // ✅ Fix #10 — index for fast queries
    },
    mood: {
      type: String,             // ✅ Fix #1 — changed from Number to String
      enum: [
        "happy", "sad", "anxious", "angry",
        "calm", "excited", "depressed", "neutral",
      ],
      required: true,
    },
    intensity: {                // ✅ Fix #13 — added missing intensity field
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },
    note: {
      type: String,
      default: "",
    },
    triggers: [String],
    activities: [String],
  },
  { timestamps: true }
);

export default mongoose.model("MoodLog", moodLogSchema);