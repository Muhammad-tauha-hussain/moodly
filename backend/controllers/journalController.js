import JournalEntry from "../models/JourneyModel.js";
import mongoose from "mongoose"; // ✅ Fix #7 — needed for ObjectId validation

// ✅ Fix #7 — reusable ObjectId validator
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Helper to count words safely
const countWords = (text) => text.trim().split(/\s+/).filter(Boolean).length;

/* ─── CREATE JOURNAL ──────────────────────────────────────────────────────── */
export const createJournal = async (req, res) => {
  try {
    const { title, content, moodTag, isPrivate } = req.body;

    // Validate title
    if (!title || title.trim().length === 0) {
      return res.status(400).json({ message: "Journal title is required." });
    }

    if (title.trim().length > 150) {
      return res.status(400).json({ message: "Title cannot exceed 150 characters." });
    }

    // Validate content
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: "Journal content is required." });
    }

    if (content.trim().length < 10) {
      return res.status(400).json({ message: "Content must be at least 10 characters." });
    }

    const journal = await JournalEntry.create({
      userId: req.user._id,
      title: title.trim(),
      content: content.trim(),
      wordCount: countWords(content),  // ✅ Fix #3 — now actually saved to DB
      moodTag: moodTag || null,        // ✅ Fix #3 — no enum, any string accepted
      isPrivate: isPrivate ?? true,
    });

    res.status(201).json({
      message: "Journal entry created successfully.",
      journal,
    });
  } catch (error) {
    console.error("[CREATE JOURNAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to create journal entry." });
  }
};

/* ─── GET ALL JOURNALS (with pagination + search) ────────────────────────── */
export const getJournals = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const filter = { userId: req.user._id };

    // Search by title or content
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search.trim(), "i");
      filter.$or = [{ title: searchRegex }, { content: searchRegex }];
    }

    // Filter by moodTag
    if (req.query.moodTag) {
      filter.moodTag = req.query.moodTag;
    }

    // Filter by privacy
    if (req.query.isPrivate !== undefined) {
      filter.isPrivate = req.query.isPrivate === "true";
    }

    // Date range filter
    if (req.query.from || req.query.to) {
      filter.createdAt = {};
      if (req.query.from) filter.createdAt.$gte = new Date(req.query.from);
      if (req.query.to)   filter.createdAt.$lte = new Date(req.query.to);
    }

    const [journals, total] = await Promise.all([
      JournalEntry.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("-__v"),
      JournalEntry.countDocuments(filter),
    ]);

    res.json({
      journals,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error("[GET JOURNALS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch journal entries." });
  }
};

/* ─── GET SINGLE JOURNAL ──────────────────────────────────────────────────── */
export const getJournalById = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const journal = await JournalEntry.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!journal) {
      return res.status(404).json({ message: "Journal entry not found." });
    }

    res.json(journal);
  } catch (error) {
    console.error("[GET JOURNAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch journal entry." });
  }
};

/* ─── UPDATE JOURNAL ──────────────────────────────────────────────────────── */
export const updateJournal = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const { title, content, moodTag, isPrivate } = req.body;

    if (title !== undefined && title.trim().length === 0) {
      return res.status(400).json({ message: "Title cannot be empty." });
    }

    if (content !== undefined && content.trim().length < 10) {
      return res.status(400).json({ message: "Content must be at least 10 characters." });
    }

    const updateData = {};
    if (title !== undefined)     updateData.title = title.trim();
    if (content !== undefined) {
      updateData.content = content.trim();
      updateData.wordCount = countWords(content); // ✅ Fix #3 — recalculate & save
    }
    if (moodTag !== undefined)   updateData.moodTag = moodTag;   // ✅ Fix #3 — no enum clash
    if (isPrivate !== undefined) updateData.isPrivate = Boolean(isPrivate);

    const updatedJournal = await JournalEntry.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedJournal) {
      return res.status(404).json({ message: "Journal entry not found." });
    }

    res.json({
      message: "Journal updated successfully.",
      journal: updatedJournal,
    });
  } catch (error) {
    console.error("[UPDATE JOURNAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to update journal entry." });
  }
};

/* ─── DELETE JOURNAL ──────────────────────────────────────────────────────── */
export const deleteJournal = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const deleted = await JournalEntry.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Journal entry not found." });
    }

    res.json({ message: "Journal entry deleted successfully." });
  } catch (error) {
    console.error("[DELETE JOURNAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete journal entry." });
  }
};