import MoodLog from "../models/MoodLog.js";
import mongoose from "mongoose";  // ✅ Fix #7 — needed for ObjectId validation

const VALID_MOODS = ["happy", "sad", "anxious", "angry", "calm", "excited", "depressed", "neutral"];

// ✅ Fix #7 — reusable ObjectId check used in all /:id routes
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

/* ─── CREATE MOOD ─────────────────────────────────────────────────────────── */
export const createMood = async (req, res) => {
  try {
    const { mood, note, triggers, activities, intensity } = req.body; // ✅ Fix #13 — read intensity

    if (!mood) {
      return res.status(400).json({ message: "Mood is required." });
    }

    if (!VALID_MOODS.includes(mood.toLowerCase())) {
      return res.status(400).json({
        message: `Invalid mood. Must be one of: ${VALID_MOODS.join(", ")}`,
      });
    }

    if (note && note.trim().length > 500) {
      return res.status(400).json({ message: "Note cannot exceed 500 characters." });
    }

    // ✅ Fix #13 — validate intensity if provided
    if (intensity !== undefined && (intensity < 1 || intensity > 10)) {
      return res.status(400).json({ message: "Intensity must be between 1 and 10." });
    }

    const moodLog = await MoodLog.create({
      userId: req.user._id,
      mood: mood.toLowerCase(),
      intensity: intensity ?? 5,        // ✅ Fix #13 — save intensity
      note: note?.trim() || "",
      triggers: Array.isArray(triggers) ? triggers : [],
      activities: Array.isArray(activities) ? activities : [],
    });

    res.status(201).json({
      message: "Mood logged successfully.",
      moodLog,
    });
  } catch (error) {
    console.error("[CREATE MOOD ERROR]", error.message);
    res.status(500).json({ message: "Failed to log mood. Please try again." });
  }
};

/* ─── GET ALL MOODS (with pagination + date filter) ──────────────────────── */
export const getMoods = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const filter = { userId: req.user._id };
    if (req.query.from || req.query.to) {
      filter.createdAt = {};
      if (req.query.from) filter.createdAt.$gte = new Date(req.query.from);
      if (req.query.to)   filter.createdAt.$lte = new Date(req.query.to);
    }

    if (req.query.mood && VALID_MOODS.includes(req.query.mood.toLowerCase())) {
      filter.mood = req.query.mood.toLowerCase();
    }

    const [moods, total] = await Promise.all([
      MoodLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      MoodLog.countDocuments(filter),
    ]);

    res.json({
      moods,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error("[GET MOODS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch moods." });
  }
};

/* ─── GET SINGLE MOOD ─────────────────────────────────────────────────────── */
export const getMoodById = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const mood = await MoodLog.findOne({ _id: req.params.id, userId: req.user._id });

    if (!mood) {
      return res.status(404).json({ message: "Mood log not found." });
    }

    res.json(mood);
  } catch (error) {
    console.error("[GET MOOD ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch mood." });
  }
};

/* ─── UPDATE MOOD ─────────────────────────────────────────────────────────── */
export const updateMood = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const { mood, note, triggers, activities, intensity } = req.body; // ✅ Fix #13

    if (mood && !VALID_MOODS.includes(mood.toLowerCase())) {
      return res.status(400).json({
        message: `Invalid mood. Must be one of: ${VALID_MOODS.join(", ")}`,
      });
    }

    if (note && note.trim().length > 500) {
      return res.status(400).json({ message: "Note cannot exceed 500 characters." });
    }

    if (intensity !== undefined && (intensity < 1 || intensity > 10)) {
      return res.status(400).json({ message: "Intensity must be between 1 and 10." });
    }

    const updateData = {};
    if (mood)              updateData.mood = mood.toLowerCase();
    if (note !== undefined) updateData.note = note.trim();
    if (triggers)          updateData.triggers = Array.isArray(triggers) ? triggers : [];
    if (activities)        updateData.activities = Array.isArray(activities) ? activities : [];
    if (intensity !== undefined) updateData.intensity = intensity; // ✅ Fix #13

    const updatedMood = await MoodLog.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedMood) {
      return res.status(404).json({ message: "Mood log not found." });
    }

    res.json({
      message: "Mood updated successfully.",
      moodLog: updatedMood,
    });
  } catch (error) {
    console.error("[UPDATE MOOD ERROR]", error.message);
    res.status(500).json({ message: "Failed to update mood." });
  }
};

/* ─── DELETE MOOD ─────────────────────────────────────────────────────────── */
export const deleteMood = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const deleted = await MoodLog.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Mood log not found." });
    }

    res.json({ message: "Mood deleted successfully." });
  } catch (error) {
    console.error("[DELETE MOOD ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete mood." });
  }
};

/* ─── MOOD STATS ──────────────────────────────────────────────────────────── */
export const getMoodStats = async (req, res) => {
  try {
    const stats = await MoodLog.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: "$mood",
          count: { $sum: 1 },
          lastLogged: { $max: "$createdAt" },
        },
      },
      { $sort: { count: -1 } },
    ]);

    const total = stats.reduce((sum, s) => sum + s.count, 0);
    const mostFrequent = stats[0]?._id || null;

    res.json({ total, mostFrequent, breakdown: stats });
  } catch (error) {
    console.error("[MOOD STATS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch mood stats." });
  }
};