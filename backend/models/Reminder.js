// server/models/Reminder.js
import mongoose from "mongoose";
const reminderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  message: { type: String, required: true },
  time: { type: Date, required: true },

  repeat: { 
    type: String,
    enum: ["none","daily","weekly"],
    default: "none"
  }

}, { timestamps: true });

export default mongoose.model("Reminder", reminderSchema);