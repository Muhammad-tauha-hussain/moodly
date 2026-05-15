import mongoose from "mongoose";

const goalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,   // ✅ Fix — userId is now required
      index: true,      // ✅ Fix #10 — fast queries by userId
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      default: "",
      maxlength: 500,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    isCompleted: {               // ✅ Fix #2 — renamed from "completed" to "isCompleted"
      type: Boolean,
      default: false,
    },
    targetDate: {                // ✅ Fix — added missing field
      type: Date,
      default: null,
    },
    category: {                  // ✅ Fix — added missing field
      type: String,
      default: "general",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Goal", goalSchema);