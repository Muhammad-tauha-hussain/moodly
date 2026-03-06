// server/models/Affirmation.js
import mongoose from 'mongoose'
const affirmationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  text: { type: String, required: true },
  category: { type: String, default: "general" },

  isUserCreated: { type: Boolean, default: false }

}, { timestamps: true });

export default mongoose.model("Affirmation", affirmationSchema);
