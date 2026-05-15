// server/controllers/reminderController.js
import Reminder from "../models/Reminder.js";

const VALID_REPEAT = ["none", "daily", "weekly", "monthly"];

/* ─── CREATE REMINDER ─────────────────────────────────────────────────────── */
export const createReminder = async (req, res) => {
  try {
    const { message, time, repeat } = req.body;

    // Validation
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: "Reminder message is required." });
    }

    if (message.trim().length > 200) {
      return res.status(400).json({ message: "Message cannot exceed 200 characters." });
    }

    if (!time) {
      return res.status(400).json({ message: "Reminder time is required." });
    }

    const parsedTime = new Date(time);
    if (isNaN(parsedTime.getTime())) {
      return res.status(400).json({ message: "Invalid time format. Use ISO date string." });
    }

    if (repeat && !VALID_REPEAT.includes(repeat)) {
      return res.status(400).json({
        message: `Invalid repeat value. Must be one of: ${VALID_REPEAT.join(", ")}`
      });
    }

    const reminder = await Reminder.create({
      userId: req.user._id,
      message: message.trim(),
      time: parsedTime,
      repeat: repeat || "none",
      isActive: true,
    });

    res.status(201).json({
      message: "Reminder created successfully.",
      reminder,
    });
  } catch (error) {
    console.error("[CREATE REMINDER ERROR]", error.message);
    res.status(500).json({ message: "Failed to create reminder." });
  }
};

/* ─── GET ALL REMINDERS ───────────────────────────────────────────────────── */
export const getReminders = async (req, res) => {
  try {
    const filter = { userId: req.user._id };

    // Filter by active status
    if (req.query.isActive !== undefined) {
      filter.isActive = req.query.isActive === "true";
    }

    // Filter by repeat type
    if (req.query.repeat && VALID_REPEAT.includes(req.query.repeat)) {
      filter.repeat = req.query.repeat;
    }

    const reminders = await Reminder.find(filter).sort({ time: 1 }); // soonest first

    res.json({
      count: reminders.length,
      reminders,
    });
  } catch (error) {
    console.error("[GET REMINDERS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch reminders." });
  }
};

/* ─── GET SINGLE REMINDER ─────────────────────────────────────────────────── */
export const getReminderById = async (req, res) => {
  try {
    const reminder = await Reminder.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!reminder) {
      return res.status(404).json({ message: "Reminder not found." });
    }

    res.json(reminder);
  } catch (error) {
    console.error("[GET REMINDER ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch reminder." });
  }
};

/* ─── UPDATE REMINDER ─────────────────────────────────────────────────────── */
export const updateReminder = async (req, res) => {
  try {
    const { message, time, repeat, isActive } = req.body;

    // Validation
    if (message !== undefined && message.trim().length === 0) {
      return res.status(400).json({ message: "Message cannot be empty." });
    }

    if (message && message.trim().length > 200) {
      return res.status(400).json({ message: "Message cannot exceed 200 characters." });
    }

    if (time !== undefined) {
      const parsedTime = new Date(time);
      if (isNaN(parsedTime.getTime())) {
        return res.status(400).json({ message: "Invalid time format." });
      }
    }

    if (repeat && !VALID_REPEAT.includes(repeat)) {
      return res.status(400).json({
        message: `Invalid repeat value. Must be one of: ${VALID_REPEAT.join(", ")}`
      });
    }

    // Build update with only allowed fields (never update userId)
    const updateData = {};
    if (message !== undefined)   updateData.message = message.trim();
    if (time !== undefined)      updateData.time = new Date(time);
    if (repeat !== undefined)    updateData.repeat = repeat;
    if (isActive !== undefined)  updateData.isActive = Boolean(isActive);

    const updatedReminder = await Reminder.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id }, // ownership check
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedReminder) {
      return res.status(404).json({ message: "Reminder not found." });
    }

    res.json({
      message: "Reminder updated successfully.",
      reminder: updatedReminder,
    });
  } catch (error) {
    console.error("[UPDATE REMINDER ERROR]", error.message);
    res.status(500).json({ message: "Failed to update reminder." });
  }
};

/* ─── DELETE REMINDER ─────────────────────────────────────────────────────── */
export const deleteReminder = async (req, res) => {
  try {
    const deleted = await Reminder.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id, // ownership check
    });

    if (!deleted) {
      return res.status(404).json({ message: "Reminder not found." });
    }

    res.json({ message: "Reminder deleted successfully." });
  } catch (error) {
    console.error("[DELETE REMINDER ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete reminder." });
  }
};

/* ─── TOGGLE ACTIVE STATUS ────────────────────────────────────────────────── */
export const toggleReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!reminder) {
      return res.status(404).json({ message: "Reminder not found." });
    }

    reminder.isActive = !reminder.isActive;
    await reminder.save();

    res.json({
      message: `Reminder ${reminder.isActive ? "activated" : "deactivated"}.`,
      reminder,
    });
  } catch (error) {
    console.error("[TOGGLE REMINDER ERROR]", error.message);
    res.status(500).json({ message: "Failed to toggle reminder." });
  }
};