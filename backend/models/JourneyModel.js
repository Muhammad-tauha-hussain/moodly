import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,          // ✅ Fix #10 — fast queries by userId
    },
    title: {
      type: String,
      required: true,       // ✅ Fix — aligned with controller validation
      trim: true,
      maxlength: 150,
    },
    content: {
      type: String,
      required: true,
    },
    wordCount: {            // ✅ Fix #3 — added missing field
      type: Number,
      default: 0,
    },
    moodTag: {
      type: String,
      default: null,        // ✅ Fix #3 — removed broken enum, allow any string
                            //    (emojis, words, whatever frontend sends)
    },
    isPrivate: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("JournalEntry", journalSchema);