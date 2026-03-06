// server/models/JournalEntry.js
import mongoose from "mongoose";
const journalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  title: { type: String },
  content: { type: String, required: true },

  moodTag: { 
    type: String,
    enum: ["Happy","Sad","Angry","Neutral","Excited","Anxious"],
    default: "Neutral"
  },

  isPrivate: { type: Boolean, default: true }

}, { timestamps: true });

export default mongoose.model("JournalEntry", journalSchema);
