import Goal from "../models/Goal.js";
import mongoose from "mongoose"; // ✅ Fix #7 — needed for ObjectId validation

// ✅ Fix #7 — reusable ObjectId validator
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

/* ─── CREATE GOAL ─────────────────────────────────────────────────────────── */
export const createGoal = async (req, res) => {
  try {
    const { title, description, targetDate, category } = req.body;

    if (!title || title.trim().length === 0) {
      return res.status(400).json({ message: "Goal title is required." });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({ message: "Title cannot exceed 100 characters." });
    }

    if (description && description.trim().length > 500) {
      return res.status(400).json({ message: "Description cannot exceed 500 characters." });
    }

    if (targetDate && isNaN(new Date(targetDate).getTime())) {
      return res.status(400).json({ message: "Invalid target date." });
    }

    const goal = await Goal.create({
      userId: req.user._id,
      title: title.trim(),
      description: description?.trim() || "",
      targetDate: targetDate || null,       // ✅ now saved — field exists in model
      category: category || "general",      // ✅ now saved — field exists in model
      progress: 0,
      isCompleted: false,                   // ✅ Fix #2 — matches model field name
    });

    res.status(201).json({
      message: "Goal created successfully.",
      goal,
    });
  } catch (error) {
    console.error("[CREATE GOAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to create goal. Please try again." });
  }
};

/* ─── GET ALL GOALS ───────────────────────────────────────────────────────── */
export const getGoals = async (req, res) => {
  try {
    const filter = { userId: req.user._id };

    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === "true"; // ✅ Fix #2 — correct field name
    }

    if (req.query.category) {
      filter.category = req.query.category;
    }

    const goals = await Goal.find(filter).sort({ createdAt: -1 });

    res.json({
      count: goals.length,
      goals,
    });
  } catch (error) {
    console.error("[GET GOALS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch goals." });
  }
};

/* ─── GET SINGLE GOAL ─────────────────────────────────────────────────────── */
export const getGoalById = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const goal = await Goal.findOne({ _id: req.params.id, userId: req.user._id });

    if (!goal) {
      return res.status(404).json({ message: "Goal not found." });
    }

    res.json(goal);
  } catch (error) {
    console.error("[GET GOAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch goal." });
  }
};

/* ─── UPDATE GOAL ─────────────────────────────────────────────────────────── */
export const updateGoal = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const { title, description, targetDate, category, progress, isCompleted } = req.body;

    if (title !== undefined && title.trim().length === 0) {
      return res.status(400).json({ message: "Goal title cannot be empty." });
    }

    if (title && title.trim().length > 100) {
      return res.status(400).json({ message: "Title cannot exceed 100 characters." });
    }

    if (progress !== undefined) {
      const p = Number(progress);
      if (isNaN(p) || p < 0 || p > 100) {
        return res.status(400).json({ message: "Progress must be a number between 0 and 100." });
      }
    }

    const updateData = {};
    if (title !== undefined)       updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (targetDate !== undefined)  updateData.targetDate = targetDate;
    if (category !== undefined)    updateData.category = category;
    if (progress !== undefined)    updateData.progress = Number(progress);
    if (isCompleted !== undefined) updateData.isCompleted = Boolean(isCompleted); // ✅ Fix #2

    if (updateData.progress === 100) updateData.isCompleted = true; // ✅ Fix #2

    const updatedGoal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedGoal) {
      return res.status(404).json({ message: "Goal not found." });
    }

    res.json({
      message: "Goal updated successfully.",
      goal: updatedGoal,
    });
  } catch (error) {
    console.error("[UPDATE GOAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to update goal." });
  }
};

/* ─── DELETE GOAL ─────────────────────────────────────────────────────────── */
export const deleteGoal = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const deleted = await Goal.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Goal not found." });
    }

    res.json({ message: "Goal deleted successfully." });
  } catch (error) {
    console.error("[DELETE GOAL ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete goal." });
  }
};

/* ─── UPDATE PROGRESS ONLY ────────────────────────────────────────────────── */
export const updateGoalProgress = async (req, res) => {
  try {
    // ✅ Fix #7 — validate ObjectId before querying
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const { progress } = req.body;

    const p = Number(progress);
    if (isNaN(p) || p < 0 || p > 100) {
      return res.status(400).json({ message: "Progress must be between 0 and 100." });
    }

    const updatedGoal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      {
        progress: p,
        isCompleted: p === 100, // ✅ Fix #2 — correct field name
      },
      { new: true }
    );

    if (!updatedGoal) {
      return res.status(404).json({ message: "Goal not found." });
    }

    res.json({
      message: p === 100 ? "🎉 Goal completed!" : "Progress updated.",
      goal: updatedGoal,
    });
  } catch (error) {
    console.error("[UPDATE PROGRESS ERROR]", error.message);
    res.status(500).json({ message: "Failed to update progress." });
  }
};