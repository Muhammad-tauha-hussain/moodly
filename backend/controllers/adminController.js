import User from "../models/User.js";
import MoodLog from "../models/MoodLog.js";
import JournalEntry from "../models/JourneyModel.js";
import Goal from "../models/Goal.js";
import Reminder from "../models/Reminder.js";
import mongoose from "mongoose";

// ✅ Fix — reusable ObjectId validator
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

/* ─── GET ALL USERS (paginated + searchable) ──────────────────────────────── */
export const getAllUsers = async (req, res) => {
  try {
    // ✅ Fix — pagination so we never load entire collection at once
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 20);
    const skip  = (page - 1) * limit;

    const filter = {};

    // ✅ Fix — search by name or email
    if (req.query.search) {
      const regex = new RegExp(req.query.search.trim(), "i");
      filter.$or = [{ name: regex }, { email: regex }];
    }

    // Optional filter by role
    if (req.query.role) {
      filter.role = req.query.role;
    }

    // Optional filter by ban status
    if (req.query.isBanned !== undefined) {
      filter.isBanned = req.query.isBanned === "true";
    }

    const [users, total] = await Promise.all([
      User.find(filter)
        .select("-password")        // never expose password hash
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(filter),
    ]);

    res.json({
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      users,
    });
  } catch (error) {
    console.error("[ADMIN GET USERS ERROR]", error.message);
    // ✅ Fix — safe generic error, no internal details leaked
    res.status(500).json({ message: "Failed to fetch users." });
  }
};

/* ─── GET SINGLE USER ─────────────────────────────────────────────────────── */
export const getUserById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.json({ user });
  } catch (error) {
    console.error("[ADMIN GET USER ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch user." });
  }
};

/* ─── BAN / UNBAN USER ────────────────────────────────────────────────────── */
export const toggleBanUser = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Prevent admin from banning themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot ban your own account." });
    }

    user.isBanned = !user.isBanned;  // ✅ now works — field exists in User model
    await user.save();

    res.json({
      message: user.isBanned
        ? `User "${user.name}" has been banned.`
        : `User "${user.name}" has been unbanned.`,
      isBanned: user.isBanned,
    });
  } catch (error) {
    console.error("[ADMIN BAN USER ERROR]", error.message);
    res.status(500).json({ message: "Failed to update ban status." });
  }
};

/* ─── DELETE USER ─────────────────────────────────────────────────────────── */
export const adminDeleteUser = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format." });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot delete your own account via admin panel." });
    }

    const userId = user._id;

    await Promise.all([
      MoodLog.deleteMany({ userId }),
      JournalEntry.deleteMany({ userId }),
      Goal.deleteMany({ userId }),
      Reminder.deleteMany({ userId }),
      User.findByIdAndDelete(userId),
    ]);

    res.json({ message: `User "${user.name}" and all their data have been deleted.` });
  } catch (error) {
    console.error("[ADMIN DELETE USER ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete user." });
  }
};