// server/models/Reminder.js
import mongoose from "mongoose";
const reminderSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true,
    index: true,  // ✅ Fix #10 — index for fast queries
  },

  message: { type: String, required: true },
  time: { type: Date, required: true },

  repeat: { 
    type: String,
    enum: ["none", "daily", "weekly", "monthly"],  // ✅ Added "monthly"
    default: "none"
  },

  isActive: {  // ✅ Added missing field used by controller
    type: Boolean,
    default: true,
  }

}, { timestamps: true });

export default mongoose.model("Reminder", reminderSchema);